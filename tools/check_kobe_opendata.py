"""
神戸市オープンデータ（CKAN API）の「ビューポイント一覧」「夜景スポット一覧」を取り、神戸版の景色と照合する
**ファクトチェックと内容の食い違いを調べるための道具**（2026-12-14 の持ち主の方針）。続けて使う情報源ではないので、
定期実行もしないし、アプリの画面からも読まない。確かめたいときに手で動かす。

使い方（例：景色の名前・座標・説明が神戸市の選定と食い違っていないかを確かめる）:
  python tools/check_kobe_opendata.py --print   … 照合の結果を表示するだけ
  python tools/check_kobe_opendata.py           … 結果を tools/opendata_check.json に残す（前回との差分つき）

照合のしかた:
  ・同じ見る場所は名前の対応表（SAME）で決め、350m 以内にある別の場所は near（近く）として分ける
  ・アプリの景色（kobe/js/data.js）は書きかえない。食い違いが見つかったら、人が公式の情報で確かめてから直す
  ・データセットの更新日・ライセンス（どちらも CC BY）も結果に残す
"""

import csv
import io
import json
import math
import re
import sys
import urllib.parse
import urllib.request
import zipfile
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "tools" / "opendata_check.json"
SPOTS_JS = ROOT / "kobe" / "js" / "data.js"
JST = timezone(timedelta(hours=9))
API = "https://catalog.city.kobe.lg.jp/api/3/action/package_search?rows=10&q="
UA = {"User-Agent": "ViewFirst-Kobe-opendata (+https://github.com/kdt26aie40012-byte/ViewFirst)"}
MATCH_M = 350
# 神戸版の景色と「同じ見る場所」（名前で確かめた対応。座標が近いだけの別の場所は near に入れる）
SAME = {
    "viewpoints": {"六甲ガーデンテラス": "kobe-rokko", "掬星台": "kobe-maya", "神戸布引ハーブ園・展望プラザ": "kobe-nunobiki-herb",
                   "神戸ポートタワー": "kobe-meriken", "モザイク": "kobe-harborland", "須磨浦山上遊園 回転展望閣（鉢伏山）": "kobe-sumaura",
                   "舞子海上プロムナード": "kobe-maiko"},
    "nightviews": {"神戸ポートタワー": "kobe-meriken", "掬星台": "kobe-maya", "六甲ガーデンテラス": "kobe-rokko",
                   "神戸布引ハーブ園": "kobe-nunobiki-herb", "有馬温泉": "kobe-arima", "南京町": "kobe-nankinmachi",
                   "神戸ハーバーランド": "kobe-harborland", "明石海峡大橋": "kobe-maiko"},
}
DATASETS = {"viewpoints": "ビューポイント一覧", "nightviews": "夜景スポット一覧"}


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return r.read()


def meters(a, b, c, d):
    r = math.pi / 180
    return 6371000 * math.hypot((d - b) * r * math.cos((a + c) / 2 * r), (c - a) * r)


def app_spots():
    t = SPOTS_JS.read_text(encoding="utf-8")
    out = []
    for m in re.finditer(r"\n\s+id: '(kobe-[a-z0-9-]+)',", t):
        seg = t[m.end():m.end() + 3000]
        ll = re.search(r"lat: ([\d.]+), lng: ([\d.]+)", seg)
        if ll:
            out.append((m.group(1), float(ll.group(1)), float(ll.group(2))))
    return out


def find_dataset(title):
    """データセットを名前で探し、メタデータ（更新日・ライセンス・ファイル）を返す"""
    res = json.loads(get(API + urllib.parse.quote(title)))["result"]["results"]
    for p in res:
        if p["title"] == title:
            r = p["resources"][0]
            return {"title": p["title"], "id": p["name"], "modified": p.get("metadata_modified", "")[:10],
                    "license": p.get("license_title"), "page": "https://catalog.city.kobe.lg.jp/dataset/" + p["name"],
                    "file": r["url"], "format": r.get("format")}
    raise ValueError(f"データセット「{title}」が見つかりません")


def read_viewpoints(meta):
    raw = get(meta["file"])
    text = raw.decode("cp932") if not raw.startswith(b"\xef\xbb\xbf") else raw.decode("utf-8-sig")
    rows = list(csv.DictReader(io.StringIO(text)))
    if not rows or not {"名前", "経度", "緯度", "説明"} <= set(rows[0]):
        raise ValueError("ビューポイント一覧の列が想定と違います")
    out = []
    for r in rows:
        m = re.match(r"(\d+)_(.*)", r["名前"].strip())
        name = m.group(2) if m else r["名前"].strip()
        top10 = "１０選" in name or "10選" in name
        name = re.sub(r"（[１1]０選）|\(10選\)", "", name).strip()
        out.append({"no": int(m.group(1)) if m else None, "name": name, "top10": top10,
                    "lat": float(r["緯度"]), "lng": float(r["経度"]), "desc": r["説明"].strip()})
    return out


def read_nightviews(meta):
    z = zipfile.ZipFile(io.BytesIO(get(meta["file"])))
    kml = z.read([n for n in z.namelist() if n.endswith(".kml")][0]).decode("utf-8")
    out = []
    for pm in re.findall(r"<Placemark>(.*?)</Placemark>", kml, re.S):
        nm = re.search(r"<name>(.*?)</name>", pm, re.S)
        co = re.search(r"<coordinates>\s*([-\d.]+),([-\d.]+)", pm)
        if nm and co:
            out.append({"name": re.sub(r"<!\[CDATA\[|\]\]>", "", nm.group(1)).strip(), "lat": float(co.group(2)), "lng": float(co.group(1))})
    if not out:
        raise ValueError("夜景スポット一覧に地点がありません")
    return out


def match(items, spots, key):
    """spot＝同じ見る場所の景色（対応表）、near＝350m 以内にある別の景色"""
    for it in items:
        it["spot"] = SAME[key].get(it["name"])
        best = min(((meters(it["lat"], it["lng"], la, lo), sid) for sid, la, lo in spots), default=(None, None))
        it["near"] = best[1] if best[0] is not None and best[0] <= MATCH_M and best[1] != it["spot"] else None
        it["dist"] = round(best[0]) if best[0] is not None else None
    return items


def diff(old, new, key):
    o = {x["name"]: x for x in old.get(key, [])}
    n = {x["name"]: x for x in new.get(key, [])}
    ch = []
    for k in n.keys() - o.keys():
        ch.append({"kind": "added", "list": key, "name": k})
    for k in o.keys() - n.keys():
        ch.append({"kind": "removed", "list": key, "name": k})
    for k in n.keys() & o.keys():
        a, b = o[k], n[k]
        if (round(a["lat"], 5), round(a["lng"], 5), a.get("desc")) != (round(b["lat"], 5), round(b["lng"], 5), b.get("desc")):
            ch.append({"kind": "changed", "list": key, "name": k})
    return ch


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    old = json.loads(OUT.read_text(encoding="utf-8")) if OUT.exists() else {}
    spots = app_spots()
    new = {"checkedAt": datetime.now(JST).isoformat(timespec="seconds"), "datasets": {}, "errors": []}
    for key, title in DATASETS.items():
        try:
            meta = find_dataset(title)
            items = read_viewpoints(meta) if key == "viewpoints" else read_nightviews(meta)
            new["datasets"][key] = meta
            new[key] = match(items, spots, key)
        except Exception as e:  # 取れないときは前回の値を残し、エラーを記録する
            new["errors"].append(f"{title}: {type(e).__name__}: {e}"[:300])
            if key in old:
                new[key] = old[key]
                new["datasets"][key] = old.get("datasets", {}).get(key)
    changes = [c for k in DATASETS for c in diff(old, new, k)] if old else []
    new["history"] = (([{"at": new["checkedAt"][:10], "changes": changes}] if changes else []) + old.get("history", []))[:20]
    if "--print" in sys.argv:
        for k in DATASETS:
            for it in new.get(k, []):
                if it["spot"] or it["near"]:
                    print(f"{k:10s} {it['name']:24s} 同じ={it['spot']} 近く={it['near']} ({it['dist']}m)")
        print("errors:", new["errors"], "changes:", changes)
        return
    strip = lambda d: {k: v for k, v in d.items() if k != "checkedAt"}
    if strip(new) != strip(old):
        OUT.parent.mkdir(parents=True, exist_ok=True)
        OUT.write_text(json.dumps(new, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print("updated", len(changes), "changes")
    else:
        print("no change")


if __name__ == "__main__":
    main()
