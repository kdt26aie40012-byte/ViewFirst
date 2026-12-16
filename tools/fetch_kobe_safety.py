"""
神戸版の安全情報を公式の一次情報から取り、kobe/data/safety.json に書く（GitHub Actions で10分ごとに実行）

資料「API調査.md」（2026-12-14）の方針どおり:
  ・気象警報・注意報 … 気象庁 防災情報XML（長期フィード extra_l.xml → 兵庫県の「気象警報・注意報（Ｈ２７）」VPWW54 の最新電文）
                        神戸市の9区（市町村等コード 2810100〜2811100）ごとに、発表中の警報・注意報と状態（発表・継続・解除）を抜き出す
  ・暑さ指数（WBGT）  … 環境省 熱中症予防情報サイトの予測値 CSV（地点 63518 神戸）。提供期間外は「提供期間外」と書く
ブラウザから直接読めない理由: 電文 XML と WBGT の CSV は Access-Control-Allow-Origin を返さないため（2026-12-14 確認）
  ※ 気象庁の bosai/warning/data/warning/280000.json は 2026-05-26 で更新が止まっているので使わない

守ること:
  ・取得に失敗しても「警報なし」と書かない（ok: false と理由を書く。前回の正常な値は lastGood に残す）
  ・発表日時（reportDatetime）と取得日時（fetchedAt）を分けて書く
  ・内容が変わったときと、前回の書き込みから1時間たったとき（生存確認）だけファイルを書きかえる（コミットを増やしすぎない）
  ・アクセスは10分に1回、フィード1つと電文1つ・CSV 1つだけ

  python tools/fetch_kobe_safety.py            … kobe/data/safety.json を更新
  python tools/fetch_kobe_safety.py --print    … 書かずに結果を表示
"""

import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "kobe" / "data" / "safety.json"
JST = timezone(timedelta(hours=9))
FEED = "https://www.data.jma.go.jp/developer/xml/feed/extra_l.xml"
WBGT_CSV = "https://www.wbgt.env.go.jp/prev15WG/dl/yohou_63518.csv"
UA = {"User-Agent": "ViewFirst-Kobe-safety (+https://github.com/kdt26aie40012-byte/ViewFirst)"}
HEARTBEAT = timedelta(minutes=50)   # 画面の「古い可能性」（90分）より十分短くする（10分刻みの実行と Pages の反映待ちを見込む）
ATOM = "{http://www.w3.org/2005/Atom}"
KOBE_WARDS = {"2810100", "2810200", "2810500", "2810600", "2810700", "2810800", "2810900", "2811000", "2811100"}


def now_iso():
    return datetime.now(JST).isoformat(timespec="seconds")


def get(url, timeout=60):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout) as r:
        return r.read()


def local(tag):
    return tag.split("}", 1)[-1]


def child(el, name):
    for c in el:
        if local(c.tag) == name:
            return c
    return None


def children(el, name):
    return [c for c in el if local(c.tag) == name]


def text(el, name, default=""):
    c = child(el, name)
    return (c.text or "").strip() if c is not None and c.text else default


# ---------------------------------------------------------------- 気象警報・注意報
def latest_bulletin_url():
    """長期フィードから、神戸地方気象台の兵庫県「気象警報・注意報（Ｈ２７）」で一番新しい電文の URL"""
    feed = ET.fromstring(get(FEED))
    best = None
    for e in feed.findall(ATOM + "entry"):
        link = e.find(ATOM + "link")
        href = link.get("href") if link is not None else ""
        if "_VPWW54_280000.xml" not in href:
            continue
        updated = e.findtext(ATOM + "updated") or ""
        if best is None or updated > best[0]:
            best = (updated, href)
    return best[1] if best else None


def parse_bulletin(xml_bytes, url):
    root = ET.fromstring(xml_bytes)
    head = child(root, "Head")
    body = child(root, "Body")
    if head is None or body is None:
        raise ValueError("電文の形が想定と違います（Head/Body がない）")
    info_type = text(head, "InfoType")
    headline = text(child(head, "Headline"), "Text") if child(head, "Headline") is not None else ""
    wards = []
    for w in children(body, "Warning"):
        if w.get("type") != "気象警報・注意報（市町村等）":
            continue
        for item in children(w, "Item"):
            area = child(item, "Area")
            code = text(area, "Code") if area is not None else ""
            if code not in KOBE_WARDS:
                continue
            kinds = []
            for k in children(item, "Kind"):
                name, status = text(k, "Name"), text(k, "Status")
                if not name or "なし" in status or "なし" in name:
                    continue
                kinds.append({"name": name, "status": status, "active": status != "解除"})
            wards.append({"code": code, "name": text(area, "Name"), "kinds": kinds})
    if len(wards) != len(KOBE_WARDS):
        raise ValueError(f"神戸市の区が {len(wards)} 件しか見つかりません（想定は {len(KOBE_WARDS)} 件）")
    wards.sort(key=lambda x: x["code"])
    return {
        "ok": info_type != "取消",
        "error": "直前の電文が取り消されました。気象庁のページで確認してください" if info_type == "取消" else None,
        "reportDatetime": text(head, "ReportDateTime"),
        "infoType": info_type,
        "headline": headline,
        "url": url,
        "wards": wards,
    }


def fetch_warnings(previous):
    try:
        url = latest_bulletin_url()
        if url is None:
            # 長期フィード（数日分）に新しい電文が無い＝前回の電文が最新のまま
            if previous and previous.get("ok") and previous.get("url"):
                return dict(previous, note="長期フィードに新しい電文はありません（前回の電文が最新）")
            raise ValueError("長期フィードに兵庫県の気象警報・注意報の電文が見つかりません")
        if previous and previous.get("ok") and previous.get("url") == url:
            return previous
        return parse_bulletin(get(url), url)
    except Exception as e:  # 取得・解析の失敗は「警報なし」ではない
        out = {"ok": False, "error": f"{type(e).__name__}: {e}"[:300]}
        if previous and previous.get("ok"):
            out["lastGood"] = {k: previous[k] for k in ("reportDatetime", "headline", "url", "wards") if k in previous}
        elif previous and previous.get("lastGood"):
            out["lastGood"] = previous["lastGood"]
        return out


# ---------------------------------------------------------------- 暑さ指数（WBGT）
def fetch_wbgt():
    """予測値 CSV: 1行目が予測の時刻（YYYYMMDDHH、24時は翌0時）、2行目が地点・発表時刻・値（10倍の整数）"""
    try:
        rows = [r.split(",") for r in get(WBGT_CSV).decode("utf-8", "replace").strip().splitlines()]
        times = [t.strip() for t in rows[0][2:]]
        issued = rows[1][1].strip()
        values = [v.strip() for v in rows[1][2:]]
        series = []
        for t, v in zip(times, values):
            if not re.fullmatch(r"\d{10}", t) or not v.isdigit():
                continue
            base = datetime(int(t[:4]), int(t[4:6]), int(t[6:8]), tzinfo=JST) + timedelta(hours=int(t[8:10]))
            series.append({"at": base.isoformat(timespec="minutes"), "wbgt": int(v) / 10})
        issued_at = datetime.strptime(issued, "%Y/%m/%d %H:%M").replace(tzinfo=JST)
        # 発表が2日より前なら、提供期間外（例年4月下旬〜10月下旬）として扱う。古い値を今の値として出さない
        if datetime.now(JST) - issued_at > timedelta(days=2):
            return {"ok": True, "status": "out_of_period", "lastIssued": issued_at.isoformat(timespec="minutes")}
        return {"ok": True, "status": "in_period", "point": "神戸", "issued": issued_at.isoformat(timespec="minutes"), "series": series}
    except Exception as e:
        return {"ok": False, "error": f"{type(e).__name__}: {e}"[:300]}


# ---------------------------------------------------------------- まとめ
def main():
    sys.stdout.reconfigure(encoding="utf-8")
    old = {}
    if OUT.exists():
        try:
            old = json.loads(OUT.read_text(encoding="utf-8"))
        except ValueError:
            old = {}
    new = {
        "fetchedAt": now_iso(),
        "warnings": fetch_warnings(old.get("warnings")),
        "wbgt": fetch_wbgt(),
        "sources": {
            "warnings": "気象庁 防災情報XML（https://xml.kishou.go.jp/xmlpull.html）",
            "wbgt": "環境省 熱中症予防情報サイト（https://www.wbgt.env.go.jp/）",
        },
    }
    if "--print" in sys.argv:
        print(json.dumps(new, ensure_ascii=False, indent=2))
        return
    strip = lambda d: {k: v for k, v in d.items() if k != "fetchedAt"}
    changed = strip(new) != strip(old)
    last = datetime.fromisoformat(old["fetchedAt"]) if old.get("fetchedAt") else None
    if changed or last is None or datetime.now(JST) - last >= HEARTBEAT:
        OUT.parent.mkdir(parents=True, exist_ok=True)
        OUT.write_text(json.dumps(new, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print("updated" + (" (changed)" if changed else " (heartbeat)"))
    else:
        print("no change")


if __name__ == "__main__":
    main()
