// 神戸版の安全情報（資料「API調査.md」2026-12-14 の 危険・防災情報）
// ・気象警報・注意報と暑さ指数：GitHub Actions が10分ごとに公式から取って書く data/safety.json を読む（tools/fetch_kobe_safety.py）
// ・地震：気象庁の地震情報一覧（CORS が許可されているのでブラウザから直接）
// ・クマ・避難情報：自動で取れる公式のデータ提供が確認できないので、公式ページへ案内する（ページの自動読み取りはしない）
// 守ること：取得に失敗したとき・古いときに「警報なし」「危険なし」と表示しない。発表日時と取得日時を分けて出す
var KobeSafety = (function () {
  function T(ja, en, ko, zh) { return { ja: ja, en: en, ko: ko, zh: zh }; }
  var STALE_MIN = 90;   // 定期実行は1時間ごとに生存確認を書く。90分より古ければ止まっている可能性がある
  var QUAKES = 'https://www.jma.go.jp/bosai/quake/data/list.json';
  var WARD = {
    '2810100': T('東灘区', 'Higashinada Ward', '히가시나다구', '東灘區'), '2810200': T('灘区', 'Nada Ward', '나다구', '灘區'),
    '2810500': T('兵庫区', 'Hyogo Ward', '효고구', '兵庫區'), '2810600': T('長田区', 'Nagata Ward', '나가타구', '長田區'),
    '2810700': T('須磨区', 'Suma Ward', '스마구', '須磨區'), '2810800': T('垂水区', 'Tarumi Ward', '다루미구', '垂水區'),
    '2810900': T('北区', 'Kita Ward', '기타구', '北區'), '2811000': T('中央区', 'Chuo Ward', '주오구', '中央區'), '2811100': T('西区', 'Nishi Ward', '니시구', '西區')
  };
  // 景色の見る場所がある区
  var SPOT_WARD = {
    'kobe-maya': '2810200', 'kobe-rokko': '2810200', 'kobe-arima': '2810900', 'kobe-nunobiki-herb': '2811000',
    'kobe-nunobiki-falls': '2811000', 'kobe-kitano': '2811000', 'kobe-meriken': '2811000', 'kobe-harborland': '2811000',
    'kobe-nankinmachi': '2811000', 'kobe-sumaura': '2810700', 'kobe-maiko': '2810800', 'kobe-suma-rikyu': '2810700'
  };
  // 警報・注意報の名前（よく出るもの。無いものは日本語のまま出す）
  var KIND = {
    '大雨': T('大雨', 'Heavy rain', '호우', '大雨'), '洪水': T('洪水', 'Flood', '홍수', '洪水'), '強風': T('強風', 'Gale', '강풍', '強風'),
    '暴風': T('暴風', 'Storm', '폭풍', '暴風'), '暴風雪': T('暴風雪', 'Snowstorm', '폭풍설', '暴風雪'), '風雪': T('風雪', 'Wind and snow', '풍설', '風雪'),
    '大雪': T('大雪', 'Heavy snow', '대설', '大雪'), '波浪': T('波浪', 'High waves', '파랑', '波浪'), '高潮': T('高潮', 'Storm surge', '해일', '暴潮'),
    '雷': T('雷', 'Thunderstorm', '뇌우', '雷'), '濃霧': T('濃霧', 'Dense fog', '짙은 안개', '濃霧'), '乾燥': T('乾燥', 'Dry air', '건조', '乾燥'),
    '低温': T('低温', 'Low temperature', '저온', '低溫'), '霜': T('霜', 'Frost', '서리', '霜'), '着氷': T('着氷', 'Icing', '착빙', '積冰'),
    '着雪': T('着雪', 'Snow accretion', '착설', '積雪附著'), 'なだれ': T('なだれ', 'Avalanche', '눈사태', '雪崩'), '融雪': T('融雪', 'Snowmelt', '융설', '融雪')
  };
  var LEVEL = { '特別警報': T('特別警報', 'emergency warning', '특별경보', '特別警報'), '警報': T('警報', 'warning', '경보', '警報'), '注意報': T('注意報', 'advisory', '주의보', '注意報') };
  var S = {
    title: T('安全情報（神戸市）', 'Safety information (Kobe City)', '안전 정보 (고베시)', '安全資訊（神戶市）'),
    lead: T('公式機関の発表を集めて表示しています。緊急のときは、気象庁・神戸市の発表を直接確かめてください。', 'This page collects announcements from official bodies. In an emergency, check the Japan Meteorological Agency and Kobe City directly.', '공식 기관의 발표를 모아 보여 줍니다. 긴급할 때는 기상청·고베시 발표를 직접 확인하세요.', '本頁彙整官方機關的公告。緊急時請直接確認日本氣象廳與神戶市的公告。'),
    emergency: T('救急・火事は 119、事件・事故は 110（日本国内・無料）', 'Ambulance or fire: 119. Police: 110 (free, in Japan).', '구급·화재 119, 사건·사고 110 (일본 국내·무료)', '救護車與火警請撥 119，警察請撥 110（日本國內・免費）'),
    warnTitle: T('気象警報・注意報', 'Weather warnings & advisories', '기상 경보·주의보', '氣象警報・注意報'),
    warnNone: T('神戸市に発表中の警報・注意報はありません。', 'No warnings or advisories are in effect for Kobe City.', '고베시에 발표 중인 경보·주의보는 없습니다.', '神戶市目前沒有發布中的警報或注意報。'),
    lifted: T('解除', 'lifted', '해제', '解除'),
    issued: T('{t} 発表（気象庁）', 'Issued {t} (JMA)', '{t} 발표 (기상청)', '{t} 發布（氣象廳）'),
    checked: T('最終確認 {t}', 'Last checked {t}', '최종 확인 {t}', '最後確認 {t}'),
    stale: T('情報が古い可能性があります（最終確認 {t}）。下のリンクから気象庁の最新の発表を確かめてください。', 'This may be out of date (last checked {t}). Check the latest from JMA using the link below.', '정보가 오래되었을 수 있습니다 (최종 확인 {t}). 아래 링크에서 기상청 최신 발표를 확인하세요.', '資訊可能已過時（最後確認 {t}）。請由下方連結確認氣象廳的最新公告。'),
    fail: T('情報を取得できません。警報・注意報が出ていないという意味ではありません。', 'Could not get the information. This does not mean there are no warnings.', '정보를 가져올 수 없습니다. 경보·주의보가 없다는 뜻이 아닙니다.', '無法取得資訊，這並不代表沒有警報或注意報。'),
    failAny: T('情報を取得できません。危険がないという意味ではありません。', 'Could not get the information. This does not mean there is no risk.', '정보를 가져올 수 없습니다. 위험이 없다는 뜻이 아닙니다.', '無法取得資訊，這並不代表沒有危險。'),
    lastGood: T('最後に正常に取得できた発表：{t}', 'Last successfully retrieved: issued {t}', '마지막으로 정상 수신한 발표: {t}', '最後一次成功取得的公告：{t}'),
    jmaLink: T('気象庁 警報・注意報（神戸市）', 'JMA warnings (Kobe City)', '기상청 경보·주의보 (고베시)', '氣象廳 警報・注意報（神戶市）'),
    quakeTitle: T('地震（過去7日・神戸市で震度1以上）', 'Earthquakes (past 7 days, intensity 1+ in Kobe)', '지진 (최근 7일·고베시 진도 1 이상)', '地震（近7天・神戶市震度1以上）'),
    quakeNone: T('過去7日間、神戸市で震度1以上を観測した地震はありません（{t} 取得）。', 'No earthquakes of intensity 1 or more were observed in Kobe in the past 7 days (checked {t}).', '최근 7일간 고베시에서 진도 1 이상을 관측한 지진은 없습니다 ({t} 확인).', '近7天神戶市未觀測到震度1以上的地震（{t} 取得）。'),
    quakeRow: T('{at}　{place}　M{mag}　神戸市の最大震度 {i}', '{at}  {place}  M{mag}  max intensity in Kobe {i}', '{at}  {place}  M{mag}  고베시 최대 진도 {i}', '{at}　{place}　M{mag}　神戶市最大震度 {i}'),
    quakeLink: T('気象庁 地震情報', 'JMA earthquake information', '기상청 지진 정보', '氣象廳 地震資訊'),
    tsunamiLink: T('気象庁 津波警報・注意報', 'JMA tsunami warnings', '기상청 쓰나미 경보·주의보', '氣象廳 海嘯警報・注意報'),
    heatTitle: T('熱中症（暑さ指数 WBGT・環境省）', 'Heatstroke (WBGT heat index, Ministry of the Environment)', '열사병 (더위 지수 WBGT·환경성)', '中暑（暑熱指數 WBGT・環境省）'),
    heatOut: T('暑さ指数の提供期間外です（例年4月下旬〜10月下旬）。危険がないという意味ではありません。', 'Outside the WBGT service period (usually late April to late October). This does not mean there is no risk.', '더위 지수 제공 기간이 아닙니다 (예년 4월 하순~10월 하순). 위험이 없다는 뜻이 아닙니다.', '目前不在暑熱指數提供期間（往年4月下旬至10月下旬），並不代表沒有危險。'),
    heatToday: T('神戸の今日の暑さ指数（予測）の最高 {v}：{lv}（{t} 発表）', 'Today’s highest forecast WBGT in Kobe: {v} — {lv} (issued {t})', '고베 오늘의 더위 지수(예측) 최고 {v}: {lv} ({t} 발표)', '神戶今天暑熱指數（預測）最高 {v}：{lv}（{t} 發布）'),
    heatLink: T('環境省 熱中症予防情報サイト', 'MOE heatstroke prevention site', '환경성 열사병 예방 정보 사이트', '環境省 中暑預防資訊網站'),
    bearTitle: T('クマの出没', 'Bear sightings', '곰 출몰', '熊出沒'),
    bearBody: T('神戸市内でもツキノワグマが確認されています。目撃情報は自動では取得していないので、神戸市の公式ページで最新の情報を確かめてください。', 'Asian black bears have been confirmed in Kobe. This page does not collect sightings automatically, so check Kobe City’s official page for the latest.', '고베시 안에서도 반달가슴곰이 확인되었습니다. 목격 정보는 자동으로 가져오지 않으니 고베시 공식 페이지에서 최신 정보를 확인하세요.', '神戶市內也已確認有亞洲黑熊出沒。本頁不會自動取得目擊資訊，請至神戶市官方網頁確認最新消息。'),
    bearLink: T('神戸市 ツキノワグマについて', 'Kobe City: Asian black bears', '고베시 반달가슴곰 안내', '神戶市 關於亞洲黑熊'),
    evacTitle: T('避難情報・地域の防災', 'Evacuation & local disaster info', '피난 정보·지역 방재', '避難資訊・地方防災'),
    evacBody: T('避難指示などの避難情報は神戸市が出します（気象庁の警報とは別の情報です）。', 'Evacuation orders are issued by Kobe City (separately from JMA weather warnings).', '피난 지시 등 피난 정보는 고베시가 발표합니다 (기상청 경보와는 별개의 정보입니다).', '避難指示等避難資訊由神戶市發布（與氣象廳警報是不同的資訊）。'),
    kobeRt: T('神戸市 リアルタイム防災情報', 'Kobe City real-time disaster info', '고베시 실시간 방재 정보', '神戶市 即時防災資訊'),
    kobeEvac: T('神戸市 災害時の避難', 'Kobe City: evacuating in a disaster', '고베시 재해 시 피난', '神戶市 災害時的避難'),
    hyogoNet: T('ひょうご防災ネット（兵庫県）', 'Hyogo Bosai Net (Hyogo Prefecture)', '효고 방재 넷 (효고현)', '兵庫防災網（兵庫縣）'),
    police: T('兵庫県警 安心安全マップ（参考）', 'Hyogo Police safety map (reference)', '효고현 경찰 안심안전 맵 (참고)', '兵庫縣警 安心安全地圖（參考）'),
    spotNow: T('{ward}に発表中：{list}（{t} 気象庁発表）', 'In effect for {ward}: {list} (JMA, issued {t})', '{ward}에 발표 중: {list} (기상청 {t} 발표)', '{ward}發布中：{list}（氣象廳 {t} 發布）'),
    spotNone: T('{ward}に発表中の警報・注意報はありません（{t} 気象庁発表）。', 'No warnings or advisories for {ward} (JMA, issued {t}).', '{ward}에 발표 중인 경보·주의보는 없습니다 (기상청 {t} 발표).', '{ward}目前沒有警報或注意報（氣象廳 {t} 發布）。'),
    alertHead: T('神戸市に警報が出ています', 'Warnings are in effect in Kobe', '고베시에 경보가 발표 중입니다', '神戶市發布了警報'),
    alertOpen: T('安全情報を見る', 'See safety information', '안전 정보 보기', '查看安全資訊'),
    alertClose: T('閉じる', 'Close', '닫기', '關閉'),
    spotUnknown: T('いまの警報・注意報を取得できませんでした。出発前に気象庁の発表を確かめてください。', 'Could not get the current warnings. Check JMA before you leave.', '현재 경보·주의보를 가져오지 못했습니다. 출발 전에 기상청 발표를 확인하세요.', '無法取得目前的警報與注意報，出發前請確認氣象廳的公告。')
  };
  var URL_JMA_WARN = 'https://www.jma.go.jp/bosai/warning/#area_type=class20s&area_code=2810000';
  var cache = null;

  function lang() { return (window.Store && Store.get().lang) || 'en'; }
  function pick(o) { return o[lang()] || o.en || o.ja; }
  function fill(s, v) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return v && v[k] !== undefined ? v[k] : m; }); }
  function s(id, v) { return fill(pick(S[id]), v); }
  function esc(x) { return String(x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hm(iso) { return iso ? iso.slice(5, 16).replace('T', ' ').replace('-', '/') : '–'; }
  function link(url, label) { return '<a href="' + url + '" target="_blank" rel="noopener">' + esc(label) + ' ↗</a>'; }

  // 「強風注意報」→ 見る人の言語の名前
  function kindName(name) {
    if (lang() === 'ja') return name;
    var lv = /特別警報$/.test(name) ? '特別警報' : /警報$/.test(name) ? '警報' : /注意報$/.test(name) ? '注意報' : null;
    var base = lv ? name.slice(0, -lv.length) : name;
    if (!KIND[base] || !lv) return name;
    return pick(KIND[base]) + ' ' + pick(LEVEL[lv]);
  }
  function kindClass(name) { return /特別警報/.test(name) ? 'danger' : /警報/.test(name) ? 'danger' : 'caution'; }

  function load() {
    if (cache && Date.now() - cache.at < 60 * 1000) return Promise.resolve(cache.data);
    return fetch('data/safety.json', { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (d) {
      d.stale = !d.fetchedAt || (Date.now() - new Date(d.fetchedAt).getTime()) / 60000 > STALE_MIN;
      cache = { at: Date.now(), data: d };
      return d;
    }).catch(function (e) {
      console.warn('[KobeSafety]', e);
      return { error: String(e), warnings: { ok: false }, wbgt: { ok: false }, stale: true };
    });
  }

  // ---------- 通知（資料「API調査.md」第5段階） ----------
  // 神戸市のどこかに警報・特別警報が出ていたら、画面上部に帯で知らせる（注意報では出さない）
  // 同じ内容（警報の種類と区の組み合わせ）は2回知らせない：閉じたとき・安全情報の画面を開いたときに「知らせ済み」として端末に残す
  // 内容が変わったら（区が増える・特別警報になる など）もう一度知らせる。発表日時だけが変わった「継続」の発表では知らせ直さない
  // 取得できない・古いときは帯を出さない（安全情報の画面には「取得できません」「古い可能性」を出す）
  var SEEN_KEY = 'vf-kobe-alert-seen';
  function seenKeys() { try { return JSON.parse(localStorage.getItem(SEEN_KEY) || '[]') || []; } catch (e) { return []; } }
  function markSeen(key) {
    if (!key) return;
    var list = seenKeys();
    if (list.indexOf(key) !== -1) return;
    list.push(key);
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(list.slice(-50))); } catch (e) { /* 保存できない端末では、その画面のあいだだけ閉じる */ }
    dismissed[key] = 1;
  }
  var dismissed = {};
  // いま知らせるべき警報（無ければ null）
  function currentAlert() {
    return load().then(function (d) {
      var w = d.warnings;
      if (d.error || d.stale || !w || !w.ok) return null;
      var groups = {}, order = [];
      (w.wards || []).forEach(function (x) {
        x.kinds.filter(function (k) { return k.active && /警報$/.test(k.name); }).forEach(function (k) {
          if (!groups[k.name]) { groups[k.name] = []; order.push(k.name); }
          groups[k.name].push(x.code);
        });
      });
      if (!order.length) {
        // 警報が出ていない（解除された）ときは「知らせ済み」を消す。次に同じ種類・同じ区の警報が出たときも、また知らせる
        dismissed = {};
        try { localStorage.removeItem(SEEN_KEY); } catch (e) { /* 保存できない端末では何もしない */ }
        return null;
      }
      order.sort();
      var key = order.map(function (n) { return n + ':' + groups[n].sort().join(','); }).join('|');
      if (dismissed[key] || seenKeys().indexOf(key) !== -1) return null;
      var cjk = lang() === 'ja' || lang() === 'zh', sep = cjk ? '、' : ', ';
      var lines = order.map(function (n) { return kindName(n) + (cjk ? '（' : ' (') + groups[n].map(function (c) { return pick(WARD[c]); }).join(sep) + (cjk ? '）' : ')'); });
      return { key: key, special: order.some(function (n) { return /特別警報$/.test(n); }), lines: lines, t: hm(w.reportDatetime) };
    });
  }
  // 画面上部（ヘッダーの下）に帯を出す。安全情報の画面を開いているときは、見たものとして知らせ済みにする
  var current = null, announced = null;
  function notify(root, onSafetyPage) {
    return currentAlert().then(function (a) {
      var old = root.querySelector('.safety-alert');
      if (old) old.remove();
      current = a;
      if (!a) return;
      if (onSafetyPage) { markSeen(a.key); return; }
      var bar = root.querySelector('.bar');
      var first = announced !== a.key;
      announced = a.key;
      var html = '<div class="safety-alert' + (a.special ? ' special' : '') + '"' + (first ? ' role="alert"' : '') + '>' +
        '<p><b>⚠ ' + esc(s('alertHead')) + '</b><br>' + a.lines.map(esc).join('<br>') + '<br><span class="small">' + esc(s('issued', { t: a.t })) + '</span></p>' +
        '<div class="safety-alert-actions"><a class="primary" href="#/ai/safety">' + esc(s('alertOpen')) + '</a>' +
        '<button type="button" class="ghost" data-action="safety-dismiss">' + esc(s('alertClose')) + '</button></div></div>';
      var y = window.scrollY;
      if (bar) bar.insertAdjacentHTML('afterend', html); else root.insertAdjacentHTML('afterbegin', html);
      // 下までスクロールしている画面（対話など）で、上に帯が入って見ている位置がずれないようにする
      var el = root.querySelector('.safety-alert');
      if (y > 0 && el) window.scrollTo(0, y + el.offsetHeight);
    });
  }
  // いま神戸市に出ている中でいちばん重いもの：'special'（特別警報）/ 'warning'（警報）/ null（注意報だけ・なし・取れない・古い）
  function level() {
    return load().then(function (d) {
      var w = d.warnings;
      if (d.error || d.stale || !w || !w.ok) return null;
      var names = [];
      (w.wards || []).forEach(function (x) { x.kinds.forEach(function (k) { if (k.active) names.push(k.name); }); });
      if (names.some(function (n) { return /特別警報$/.test(n); })) return 'special';
      if (names.some(function (n) { return /警報$/.test(n); })) return 'warning';
      return null;
    });
  }
  function dismiss(root) {
    if (current) markSeen(current.key);
    var el = root.querySelector('.safety-alert');
    if (el) el.remove();
  }

  // 景色の区に発表中の警報・注意報（服装・装備の欄で使う）。分からないときは known: false
  function forSpot(spotId) {
    return load().then(function (d) {
      var code = SPOT_WARD[spotId], w = d.warnings;
      if (!code || !w || !w.ok || d.stale) return { known: false };
      var ward = (w.wards || []).filter(function (x) { return x.code === code; })[0];
      if (!ward) return { known: false };
      var active = ward.kinds.filter(function (k) { return k.active; }).map(function (k) { return k.name; });
      var tags = [];
      active.forEach(function (n) {
        if (/大雨|洪水/.test(n)) tags.push('rain');
        if (/強風|暴風|風雪/.test(n)) tags.push('wind');
        if (/雷/.test(n)) tags.push('thunder');
        if (/大雪|暴風雪|風雪/.test(n)) tags.push('snow');
      });
      var vars = { ward: pick(WARD[code]), list: active.map(kindName).join(lang() === 'ja' ? '、' : ', '), t: hm(w.reportDatetime) };
      return { known: true, active: active, tags: tags, text: active.length ? s('spotNow', vars) : s('spotNone', vars), warning: active.some(function (n) { return /警報/.test(n); }) };
    });
  }
  function unknownText() { return s('spotUnknown'); }

  function quakes() {
    return fetch(QUAKES, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(function (list) {
      var since = Date.now() - 7 * 24 * 3600 * 1000, seen = {}, out = [];
      list.forEach(function (q) {
        if (!q.at || new Date(q.at).getTime() < since || seen[q.eid]) return;
        var kobe = [];
        (q.int || []).forEach(function (p) { (p.city || []).forEach(function (c) { if (WARD[c.code]) kobe.push(c.maxi); }); });
        if (!kobe.length) return;
        seen[q.eid] = 1;
        out.push({ at: q.at, place: lang() === 'ja' ? q.anm : (q.en_anm || q.anm), mag: q.mag, maxi: kobe.sort().pop() });
      });
      return { ok: true, list: out, at: new Date() };
    }).catch(function (e) { console.warn('[KobeSafety] quake', e); return { ok: false }; });
  }

  // 暑さ指数の段階（調査資料 6.1：21未満 注意 / 25 警戒 / 28 厳重警戒 / 31 危険）
  function wbgtLevel(v) {
    var L = [[31, T('危険', 'Danger', '위험', '危險')], [28, T('厳重警戒', 'Severe warning', '엄중 경계', '嚴重警戒')], [25, T('警戒', 'Warning', '경계', '警戒')], [21, T('注意', 'Caution', '주의', '注意')], [-99, T('注意（比較的低い）', 'Caution (relatively low)', '주의 (비교적 낮음)', '注意（相對較低）')]];
    for (var i = 0; i < L.length; i++) if (v >= L[i][0]) return pick(L[i][1]);
  }

  function warnSection(d) {
    var w = d.warnings || {};
    var h = '<section class="panel"><h2>⛈ ' + esc(s('warnTitle')) + '</h2>';
    if (d.error || !w.ok) {
      h += '<p class="safety-fail">' + esc(s('fail')) + '</p>';
      if (w.lastGood) h += '<p class="muted small">' + esc(s('lastGood', { t: hm(w.lastGood.reportDatetime) })) + '</p>';
    } else {
      if (d.stale) h += '<p class="safety-fail">' + esc(s('stale', { t: hm(d.fetchedAt) })) + '</p>';
      var rows = w.wards.map(function (x) {
        var act = x.kinds.filter(function (k) { return k.active; }), lifted = x.kinds.filter(function (k) { return !k.active; });
        if (!act.length && !lifted.length) return '';
        return '<li><b>' + esc(pick(WARD[x.code])) + '</b> ' + act.map(function (k) { return '<span class="badge ' + kindClass(k.name) + '">' + esc(kindName(k.name)) + '</span>'; }).join(' ') +
          lifted.map(function (k) { return ' <span class="badge off">' + esc(kindName(k.name)) + ' ' + esc(s('lifted')) + '</span>'; }).join('') + '</li>';
      }).join('');
      if (lang() === 'ja' && w.headline) h += '<p>' + esc(w.headline) + '</p>';
      h += rows ? '<ul class="list safety-wards">' + rows + '</ul>' : (d.stale ? '' : '<p>' + esc(s('warnNone')) + '</p>');
      h += '<p class="muted small">' + esc(s('issued', { t: hm(w.reportDatetime) })) + ' · ' + esc(s('checked', { t: hm(d.fetchedAt) })) + '</p>';
    }
    return h + '<p class="small">' + link(URL_JMA_WARN, s('jmaLink')) + '</p></section>';
  }

  // 日本時間の「時:分」（端末の時刻帯に左右されない）
  function jstTime(date) { return new Date(date.getTime() + 9 * 3600 * 1000).toISOString().slice(11, 16); }
  // 今日（日本時間）の暑さ指数の最高の文。値が無ければ null
  function heatToday(b) {
    var today = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
    var vals = (b.series || []).filter(function (x) { return x.at.slice(0, 10) === today; }).map(function (x) { return x.wbgt; });
    if (!vals.length) return null;
    var v = Math.max.apply(null, vals);
    return s('heatToday', { v: v.toFixed(1), lv: wbgtLevel(v), t: hm(b.issued) });
  }
  function heatSection(d) {
    var b = d.wbgt || {}, h = '<section class="panel"><h2>🌡 ' + esc(s('heatTitle')) + '</h2>';
    if (!b.ok || d.stale) h += '<p class="safety-fail">' + esc(s('failAny')) + '</p>';
    else if (b.status !== 'in_period') h += '<p>' + esc(s('heatOut')) + '</p>';
    else {
      var line = heatToday(b);
      h += line ? '<p><b>' + esc(line) + '</b></p>' : '<p class="safety-fail">' + esc(s('failAny')) + '</p>';
    }
    return h + '<p class="small">' + link('https://www.wbgt.env.go.jp/' + (lang() === 'ja' ? '' : 'en/'), s('heatLink')) + '</p></section>';
  }

  function quakeSection(q) {
    var h = '<section class="panel"><h2>🌐 ' + esc(s('quakeTitle')) + '</h2>';
    if (!q.ok) h += '<p class="safety-fail">' + esc(s('failAny')) + '</p>';
    else if (!q.list.length) h += '<p>' + esc(s('quakeNone', { t: jstTime(q.at) })) + '</p>';
    else h += '<ul class="list">' + q.list.map(function (x) { return '<li>' + esc(s('quakeRow', { at: hm(x.at), place: x.place, mag: x.mag, i: x.maxi })) + '</li>'; }).join('') + '</ul>';
    return h + '<p class="small">' + link('https://www.jma.go.jp/bosai/map.html#contents=earthquake_map', s('quakeLink')) + ' · ' + link('https://www.jma.go.jp/bosai/map.html#contents=tsunami', s('tsunamiLink')) + '</p></section>';
  }

  function staticSections() {
    return '<section class="panel"><h2>🐻 ' + esc(s('bearTitle')) + '</h2><p>' + esc(s('bearBody')) + '</p><p class="small">' + link('https://www.city.kobe.lg.jp/a99375/tukinowaguma.html', s('bearLink')) + '</p></section>' +
      '<section class="panel"><h2>🏠 ' + esc(s('evacTitle')) + '</h2><p>' + esc(s('evacBody')) + '</p><ul class="list">' +
      ['<li>' + link('https://www.city.kobe.lg.jp/a46152/bosai/emergency/index.html', s('kobeRt')) + '</li>',
        '<li>' + link('https://www.city.kobe.lg.jp/a46152/bosai/emergency/hinanjouhouhaturei.html', s('kobeEvac')) + '</li>',
        '<li>' + link('https://bosai.net/', s('hyogoNet')) + '</li>',
        '<li>' + link('https://map.police.hyogo.dsvc.jp/', s('police')) + '</li>'].join('') + '</ul></section>';
  }

  // 安全情報の画面（#/safety）。root に描く
  function render(root) {
    root.innerHTML = '<section class="panel intro"><h1 class="detail-title">⚠ ' + esc(s('title')) + '</h1><p class="lead">' + esc(s('lead')) + '</p>' +
      '<p class="note safety-emergency">📞 ' + esc(s('emergency')) + '</p></section><div class="safety-live"><p class="panel muted">…</p></div>' + staticSections();
    Promise.all([load(), quakes()]).then(function (r) {
      var live = root.querySelector('.safety-live');
      if (live) live.innerHTML = warnSection(r[0]) + quakeSection(r[1]) + heatSection(r[0]);
    });
  }

  // AI に渡す事実（見る人の言語の文）。取得できなかったこと・古いことも、そのまま事実として渡す（「危険なし」と言わせない）
  function facts() {
    return Promise.all([load(), quakes()]).then(function (r) {
      var d = r[0], q = r[1], w = d.warnings || {}, out = [];
      // 取れない・古いことは out.lead にも入れ、画面では AI の説明の先頭にコードで出す（AI に任せると後回しにしたため）
      if (d.error || !w.ok) { out.push(s('fail')); out.lead = s('fail'); }
      else {
        if (d.stale) { out.push(s('stale', { t: hm(d.fetchedAt) })); out.lead = s('stale', { t: hm(d.fetchedAt) }); }
        // 同じ警報・注意報が出ている区をまとめる（小さい AI が区ごとの長い一覧を取り違えないように）
        var groups = {}, order = [];
        (w.wards || []).forEach(function (x) {
          var act = x.kinds.filter(function (k) { return k.active; }).map(function (k) { return kindName(k.name); });
          if (!act.length) return;
          var key = act.join(', ');
          if (!groups[key]) { groups[key] = []; order.push(key); }
          groups[key].push(pick(WARD[x.code]));
        });
        order.forEach(function (key) { out.push(key + ' — ' + groups[key].join(', ') + ' (' + groups[key].length + ')'); });
        if (!order.length && !d.stale) out.push(s('warnNone'));
        out.push(s('issued', { t: hm(w.reportDatetime) }));
      }
      if (!q.ok) out.push(s('quakeTitle') + ': ' + s('failAny'));
      else if (!q.list.length) out.push(s('quakeNone', { t: jstTime(q.at) }));
      else q.list.forEach(function (x) { out.push(s('quakeRow', { at: hm(x.at), place: x.place, mag: x.mag, i: x.maxi })); });
      var b = d.wbgt || {};
      // 暑さ指数：提供期間外かどうかは古さに関係なく分かる。期間中で古い・取れないときだけ「取得できない」
      // 提供期間外のときは AI に渡さない（「危険がないという意味ではない」を AI が逆の意味に言いかえたため。画面には出す）
      if (!b.ok || (b.status === 'in_period' && d.stale)) out.push(s('heatTitle') + ': ' + s('failAny'));
      else if (b.status === 'in_period') out.push(s('heatTitle') + ': ' + (heatToday(b) || s('failAny')));
      out.push(s('bearBody'), s('evacBody'), s('emergency'));
      return out;
    });
  }

  return { load: load, notify: notify, dismiss: dismiss, level: level, forSpot: forSpot, unknownText: unknownText, render: render, facts: facts, title: function () { return s('title'); } };
})();
