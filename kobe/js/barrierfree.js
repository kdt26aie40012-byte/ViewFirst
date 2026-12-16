// 神戸版のバリアフリー評価（車いす・ベビーカーなど、段差や坂が負担になる人向け）
// ・景色の一覧の「バリアフリーが必要」をオンにすると、見頃の隣に評価と大変な点を出し、景色の画面では見頃の説明の下に詳しい説明を出す
// ・評価は公式の情報（運行会社・施設・神戸市）で確かめたことだけで付ける。確かめられないことは「未確認」とし、評価を上げない
// ・評価の中身は BF_SPOTS（下）。調べた日と出典を景色ごとに持つ
var Barrierfree = (function () {
  function T(ja, en, ko, zh) { return { ja: ja, en: en, ko: ko, zh: zh }; }

  // ---------- 評価指数 ----------
  // 5つの項目を 0（問題なし）〜2（難しい）で付ける。null は未確認
  //   step    … 駅・バス停から見る場所までの段差（0 段差なし・エレベーターあり / 1 介助で越えられる段差 / 2 階段だけ）
  //   slope   … 坂（0 ゆるい / 1 急な所がある・介助があると安心 / 2 長く急で自走も介助も難しい）
  //   ride    … 途中の乗り物（0 車いすのまま乗れる・乗り物なし / 1 係員の介助・条件つき / 2 乗れない）
  //   view    … 見る場所（0 車いすで見られる / 1 一部だけ・別の場所から見る / 2 見られない）
  //   toilet  … 多目的トイレ（0 見る場所かその近くにある / 1 少し離れた所にある / 2 ない）
  var ITEMS = ['step', 'slope', 'ride', 'view', 'toilet'];
  var ITEM_NAME = {
    step: T('段差', 'Steps', '단차', '高低差'), slope: T('坂', 'Slopes', '경사', '坡道'), ride: T('乗り物', 'Transport', '교통수단', '交通工具'),
    view: T('見る場所', 'Viewpoint', '보는 장소', '觀景處'), toilet: T('多目的トイレ', 'Accessible toilet', '다목적 화장실', '無障礙廁所')
  };
  var LEVELS = {
    A: { cls: 'on', name: T('A 車いすで行ける', 'A — Wheelchair accessible', 'A 휠체어로 갈 수 있음', 'A 輪椅可到達') },
    B: { cls: 'caution', name: T('B 介助があれば行ける', 'B — Accessible with help', 'B 도움이 있으면 갈 수 있음', 'B 有人協助可到達') },
    C: { cls: 'caution', name: T('C 一部だけ', 'C — Partly accessible', 'C 일부만 가능', 'C 僅部分可到達') },
    D: { cls: 'danger', name: T('D 難しい', 'D — Difficult', 'D 어려움', 'D 困難') },
    U: { cls: 'off', name: T('？ 公式の情報が少ない', '? Little official information', '? 공식 정보 부족', '？ 官方資訊不足') }
  };
  var S = {
    toggle: T('バリアフリーが必要', 'Need step-free access', '배리어프리 필요', '需要無障礙'),
    title: T('バリアフリー評価', 'Accessibility rating', '배리어프리 평가', '無障礙評價'),
    unknown: T('未確認', 'Not confirmed', '미확인', '未確認'),
    howTo: T('評価の決め方：段差・坂・乗り物・見る場所・多目的トイレの5項目を、公式の情報で確かめて付けています（{date} 確認）。確かめられなかった項目は「未確認」で、評価を良くはしません。出かける前に施設へ問い合わせてください。', 'How this is rated: steps, slopes, transport, viewpoint and accessible toilets, each checked against official information ({date}). Items we could not confirm are marked “not confirmed” and never improve the rating. Please contact the facilities before you go.', '평가 방법: 단차·경사·교통수단·보는 장소·다목적 화장실 5개 항목을 공식 정보로 확인해 매겼습니다 ({date} 확인). 확인하지 못한 항목은 \'미확인\'이며 평가를 좋게 하지 않습니다. 출발 전에 시설에 문의하세요.', '評價方式：以官方資訊確認高低差、坡道、交通工具、觀景處、無障礙廁所5個項目（{date} 確認）。無法確認的項目標示為「未確認」，不會提高評價。出發前請向設施洽詢。'),
    sources: T('出典', 'Sources', '출처', '資料來源'),
    none: T('この景色はまだ評価していません。', 'This view has not been rated yet.', '이 풍경은 아직 평가하지 않았습니다.', '此景點尚未評價。')
  };

  // 項目の点数 → 評価
  //   段差・坂・乗り物・見る場所のどれかが 2 → D
  //   未確認が3項目以上 → U（公式の情報が少なく評価できない。良い評価に見せない）
  //   見る場所が 1（一部だけ）か、確かめた点数の合計が5以上 → C
  //   合計が2以上か、未確認が1つでもある → B（未確認があるときは A にしない）
  //   それ以外 → A
  function levelOf(sc) {
    var vals = ITEMS.map(function (k) { return sc[k]; });
    var known = vals.filter(function (v) { return v !== null && v !== undefined; });
    var sum = known.reduce(function (a, b) { return a + b; }, 0);
    if (sc.step === 2 || sc.ride === 2 || sc.view === 2 || sc.slope === 2) return 'D';
    if (vals.length - known.length >= 3) return 'U';
    if (sc.view === 1 || sum >= 5) return 'C';
    if (sum >= 2 || known.length < vals.length) return 'B';
    return 'A';
  }

  // ---------- 景色ごとの評価（BF_DATA は kobe/js/barrierfree-data.js） ----------
  function entry(spotId) { return (window.BF_DATA || {})[spotId] || null; }

  var lang = function () { return (window.Store && Store.get().lang) || 'en'; };
  var pick = function (o) { return o ? (o[lang()] || o.en || o.ja) : ''; };
  var esc = function (x) { return String(x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fill = function (s, v) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return v && v[k] !== undefined ? v[k] : m; }); };

  // 一覧のカード・景色の画面の見頃の隣に出す（評価と、いちばん大変な点を短く）
  // compact：一覧のカード用。評価の記号（A〜D・？）だけを出し、説明文は出さない（写真の上が見にくくなるため）
  function badge(spotId, compact) {
    var e = entry(spotId);
    if (!e) return '<span class="badge off">♿ ' + esc(pick(S.unknown)) + '</span>';
    var lv = levelOf(e.score);
    if (compact) return '<span class="badge bf ' + LEVELS[lv].cls + '" title="' + esc(pick(LEVELS[lv].name)) + '">♿ ' + esc(pick(LEVELS[lv].name).split(' ')[0]) + '</span>';
    return '<span class="badge bf ' + LEVELS[lv].cls + '">♿ ' + esc(pick(LEVELS[lv].name)) + '</span>' +
      (e.short ? ' <span class="bf-short">' + esc(pick(e.short)) + '</span>' : '');
  }

  // 景色の画面：見頃の説明の下に出す詳しい説明
  function detail(spotId) {
    var e = entry(spotId);
    if (!e) return '<div class="bf-detail"><p class="muted small">' + esc(pick(S.none)) + '</p></div>';
    var lv = levelOf(e.score);
    var dots = function (v) { return v === null || v === undefined ? '<span class="bf-dot u">?</span>' : '<span class="bf-dot s' + v + '">' + ['○', '△', '×'][v] + '</span>'; };
    return '<div class="bf-detail"><h3>♿ ' + esc(pick(S.title)) + '：' + esc(pick(LEVELS[lv].name)) + '</h3>' +
      '<ul class="bf-items">' + ITEMS.map(function (k) {
        var d = e.items && e.items[k];
        return '<li>' + dots(e.score[k]) + ' <b>' + esc(pick(ITEM_NAME[k])) + '</b> ' + (d ? esc(pick(d)) : esc(pick(S.unknown))) + '</li>';
      }).join('') + '</ul>' +
      (e.notes || []).map(function (n) { return '<p class="small">' + esc(pick(n)) + '</p>'; }).join('') +
      '<p class="muted small">' + esc(fill(pick(S.howTo), { date: e.checked || '' })) + '</p>' +
      (e.sources && e.sources.length ? '<p class="muted small">' + esc(pick(S.sources)) + '：' + e.sources.map(function (s) {
        return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + '</a>';
      }).join(' · ') + '</p>' : '') + '</div>';
  }

  return { badge: badge, detail: detail, levelOf: levelOf, entry: entry, toggleLabel: function () { return pick(S.toggle); }, ITEMS: ITEMS };
})();
