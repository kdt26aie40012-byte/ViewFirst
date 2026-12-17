// 画面の描画とルーティング（神戸版）
// 全国版（../js/app.js）をもとに、1地域を深く作り込んだ版。
// ・時間の逆算は区間ごと（engine.js）。宿・店・交通は実在のもので、出典と確認日を持つ（data.js）。
// ・計測は同意を得た人だけ（analytics.js）。集計は関係者向けの別ページ report.html で見る（一般の画面には出さない）。
// ・右上は「AIアシスタント」（保存した旅程・食事カード・安全情報）と言語選択だけ。
var ALLERGY_SENTENCE = {
  ja: '私は{list}のアレルギーがあります。この料理に入っていますか？',
  meaning: {
    en: 'I am allergic to {list}. Is it in this dish?',
    ko: '저는 {list} 알레르기가 있습니다. 이 요리에 들어 있나요?',
    zh: '我對{list}過敏。這道菜裡有嗎？',
    ja: '私は{list}のアレルギーがあります。この料理に入っていますか？'
  }
};

var KINDS = ['night', 'sea', 'nature', 'onsen', 'history', 'flowers'];
var MODE_ICON = { walk: '🚶', bus: '🚌', subway: '🚇', train: '🚃', cable: '🚞', ropeway: '🚡', loop: '🚌', ferry: '⛴' };
var AD_EVERY = 4;

var state = {
  date: todayString(),
  dateError: null,
  hotel: {}, // 景色ごとに選んだ宿
  chat: { step: 0, kind: null, time: null },
  returnTo: '#/'
};

var app = document.getElementById('app');

// ---------- 共通 ----------
function P() { return Store.get(); }
function todayString() { return nowJST().str; }   // 日本時間の今日（端末が海外の時刻でも、天気予報・旅程と同じ日付にそろえる）
function pad(n) { return (n < 10 ? '0' : '') + n; }
function L(obj) { return typeof obj === 'string' ? obj : (obj[P().lang] || obj.en || obj.ja); }
function t(key, vars) {
  var s = L(STRINGS[key]);
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
  return s;
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function mapsSearch(query) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query); }
function mapsDirections(origin, dest) {
  return 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(origin) + '&destination=' + encodeURIComponent(dest) + '&travelmode=transit';
}
function findSpot(id) { return SPOTS.filter(function (s) { return s.id === id; })[0]; }
function currentLang() { return LANGS.filter(function (l) { return l.code === P().lang; })[0]; }
function curDate() { return parseDate(state.date) || parseDate(todayString()); }
function inSeason(spot, month) { return spot.best.indexOf(month) !== -1; }
function hasKids() { return P().party.children > 0; }
function tripId(spotId, date) { return spotId + '_' + date; }
function isSaved(spotId, date) { return P().trips.some(function (trip) { return trip.id === tripId(spotId, date); }); }
function hotelById(id) { return HOTELS[id]; }
function placeById(id) { return PLACES[id]; }
function yen(n) { return '¥' + n.toLocaleString('ja-JP'); }
function hostOf(url) { return url.replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/^www\./, ''); }

function spotHotel(spot) {
  var id = state.hotel[spot.id];
  return hotelById(spot.hotels.indexOf(id) !== -1 ? id : spot.hotels[0]);
}

function kidsBadge(spot) {
  if (!hasKids() || !spot.kids || spot.kids.level === 'ok') return '';
  var avoid = spot.kids.level === 'avoid';
  return '<span class="badge ' + (avoid ? 'danger' : 'caution') + '">' + t(avoid ? 'kidsAvoid' : 'kidsCaution') + '</span>';
}

// ---------- 部品 ----------
function header(showBack) {
  return (
    '<header class="bar">' +
    (showBack ? '<a class="back" href="' + (window.VF_REPORT_ONLY ? './' : '#/') + '">' + t('back') + '</a>'
      : '<a class="brand" href="#/"><span class="logo">ViewFirst <span class="logo-city">' + esc(t('kCity')) + '</span></span><span class="sub">' + esc(t('kSub')) + '</span></a>') +
    '<nav>' +
    // AIアシスタントの左に「相談してね！」の吹き出し（押すと相談するを開く。相談するを開いているときは出さない）
    (window.VF_REPORT_ONLY || /^#\/ai\/consult/.test(location.hash) ? '' : '<a class="ai-bubble" href="#/ai/consult">' + esc(t('kAskBubble')) + '</a>') +
    (window.VF_REPORT_ONLY ? '' : navLink('#/ai/safety', '🤖', t('kAiNav'), ' data-safety-nav')) +
    '<button class="langbtn" type="button" data-action="lang" aria-label="' + t('langButton') + '">🌐 ' + esc(currentLang().short) + '</button>' +
    '</nav></header>'
  );
}
function navLink(href, icon, label, attrs) {
  return '<a class="navbtn" href="' + href + '"' + (attrs || '') + ' aria-label="' + esc(label) + '"><span class="ic" aria-hidden="true">' + icon + '</span><span class="lbl">' + esc(label) + '</span></a>';
}

function footer() {
  return (
    '<footer class="foot"><p>' + esc(t('kDemoNote', { date: VERIFIED })) + '</p>' +
    '<p><a href="#/privacy">' + t('kPrivacyTitle') + '</a> · <a href="#/credits">' + t('creditsTitle') + '</a> · <a href="../">' + t('kNationwide') + '</a></p></footer>'
  );
}

// 計測の同意バナー（同意か拒否を選ぶまで画面下に出す）
function consentBanner() {
  if (Analytics.consent() !== null) return '';
  return (
    '<div class="consent" role="dialog" aria-live="polite" aria-label="' + esc(t('kConsentTitle')) + '">' +
    '<p><b>' + t('kConsentTitle') + '</b><br>' + t('kConsentBody') + ' <a href="#/privacy">' + t('kPrivacyTitle') + '</a></p>' +
    '<div class="consent-actions">' +
    '<button type="button" class="ghost" data-action="consent" data-value="no">' + t('kConsentNo') + '</button>' +
    '<button type="button" class="primary" data-action="consent" data-value="yes">' + t('kConsentYes') + '</button>' +
    '</div></div>'
  );
}

function dateField() {
  return (
    '<span class="datewrap"><label class="datefield">' + t('travelDate') +
    '<input type="date" id="date" value="' + curDate().str + '" min="' + todayString() + '"></label>' + quickDates() + '</span>'
  );
}
// 旅行日をすぐ選べるボタン（日本時間）：今日・明日・今週末（土曜。今日が土日なら今日）
function addDays(str, n) {
  var p = str.split('-').map(Number), d = new Date(Date.UTC(p[0], p[1] - 1, p[2] + n));
  return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate());
}
function quickDates() {
  var today = todayString(), p = today.split('-').map(Number);
  var dow = new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay();
  var weekend = dow === 6 || dow === 0 ? today : addDays(today, 6 - dow);
  return '<span class="quick-dates">' + [['kToday', today], ['kTomorrow', addDays(today, 1)], ['kWeekend', weekend]].map(function (x) {
    var on = curDate().str === x[1];
    return '<button type="button" class="qd' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-action="quick-date" data-value="' + x[1] + '">' + t(x[0]) + '</button>';
  }).join('') + '</span>';
}
function partyField() {
  var party = P().party;
  return '<div class="party" role="group" aria-label="' + esc(t('partyTitle')) + '">' + stepper('adults', party.adults) + stepper('children', party.children) + '</div>';
}
function stepper(key, value) {
  return (
    '<div class="stepper"><span>' + t(key) + '</span>' +
    '<button type="button" data-action="party" data-value="' + key + ':-1" aria-label="' + esc(t(key) + ' ' + t('decrease')) + '">−</button>' +
    '<b aria-live="polite">' + value + '</b>' +
    '<button type="button" data-action="party" data-value="' + key + ':1" aria-label="' + esc(t(key) + ' ' + t('increase')) + '">+</button></div>'
  );
}
function dateNotice() {
  return state.dateError ? '<p class="panel notice">⚠ ' + esc(t('kBadDate', { d: state.dateError })) + '</p>' : '';
}

function spotImage(spot) {
  var label = esc(L(spot.name));
  return sceneSvg(spot.scene, label) +
    (spot.photo ? '<img class="photo" src="' + esc(spot.photo.file) + '" alt="' + label + '" loading="lazy" decoding="async" onerror="this.remove()">' : '');
}
function photoCredit(photo) {
  return '<a href="' + esc(photo.page) + '" target="_blank" rel="noopener">' + esc(photo.author) + '</a>, ' +
    '<a href="' + esc(photo.licenseUrl) + '" target="_blank" rel="noopener">' + esc(photo.license) + '</a> / Wikimedia Commons';
}

// 一覧のカードに、その日の運休・休業や最終便の注意を出す（詳細を開かなくても分かるように）
function dayStatus(spot, date, hotel) {
  var plan = buildPlan(spot, hotel || spotHotel(spot), date);
  if (plan.transitProblem || plan.ret.closed || (spot.venue && plan.venue && plan.venue.closed)) return 'closed';
  return plan.missLast ? 'last' : '';
}
function dayBadge(spot, date, hotel) {
  var st = dayStatus(spot, date, hotel);
  if (st === 'closed') return '<span class="badge danger">⚠ ' + t('kCardClosed') + '</span>';
  if (st === 'last') return '<span class="badge caution">⚠ ' + t('kCardLast') + '</span>';
  return '';
}
// 並び順：見頃でその日に行ける景色 → 見頃だが運休などあり → 見頃外
function spotRank(spot, date) {
  var ok = inSeason(spot, date.m);
  return (ok ? 2 : 0) + (dayStatus(spot, date) === 'closed' ? 0 : 1);
}

// 「今の時間に合わせる」のとき、カードに「今出れば○:○○着・○:○○まで」を出す
function nowBadge(spot) {
  var r = state.now && state.now.res[spot.id];
  if (!r || !r.ok) return '';
  return '<span class="badge now">🕒 ' + esc(t(r.wait > 0 ? 'kNowWait' : 'kNowBadge', { a: formatMinutes(r.arrive), s: formatMinutes(r.start), e: formatMinutes(r.end) })) + (r.unknown ? ' ⚠' : '') + '</span>';
}

function spotCard(spot, reasons) {
  var date = curDate();
  var ok = inSeason(spot, date.m);
  return (
    '<a class="card" href="#/spot/' + spot.id + '">' +
    '<div class="art">' + spotImage(spot) +
    '<div class="badges"><span class="badge ' + (ok ? 'on' : 'off') + '">' + t(ok ? 'inSeason' : 'offSeason') + '</span>' + (P().bfNeed ? Barrierfree.badge(spot.id, true) : '') + kidsBadge(spot) + dayBadge(spot, date) + nowBadge(spot) + '</div></div>' +
    '<div class="card-body"><p class="area">' + esc(L(spot.area)) + ' · ' + t('time_' + spot.time) + '</p>' +
    '<h3>' + esc(L(spot.name)) + '</h3>' +
    '<p class="card-route">' + esc(routeSummary(spot)) + '</p>' +
    (reasons && reasons.length ? '<ul class="reasons">' + reasons.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul>' : '') +
    '</div></a>'
  );
}

// 一覧のカードに出す「三宮から バス→ケーブル→ロープウェー 約45分」
function routeSummary(spot) {
  var r = spot.routes[0];
  var mins = r.legs.reduce(function (sum, l) { return sum + l.ride; }, 0); // 乗車と徒歩の合計（待ち時間は含めない）
  return t('kFromHub', { hub: L(r.hubName), modes: r.legs.map(function (l) { return MODE_ICON[l.mode]; }).join(' '), n: mins });
}

// 地域の事業者向けの広告枠（デモ）。実在の事業者が出稿しているように見せないため、中身は DMO の観光案内にする
function dmoSlot(i) {
  var slot = DMO_SLOTS[i % DMO_SLOTS.length];
  return (
    '<a class="card ad-card dmo-slot" href="' + esc(slot.url) + '" target="_blank" rel="noopener sponsored" data-track="ad_click" data-slot="' + slot.id + '">' +
    '<div class="card-body ad-body"><div class="ad-copy">' +
    '<span class="badge ad-badge">' + t('kAdDemo') + '</span>' +
    '<h3>' + esc(L(slot.title)) + '</h3>' +
    '<p class="ad-lead">' + esc(L(slot.lead)) + '</p>' +
    '<span class="ad-cta">' + esc(t('kAdCta')) + ' ↗</span>' +
    '<p class="ad-host">' + esc(hostOf(slot.url)) + '</p>' +
    '<p class="ad-host">' + esc(t('kAdSlotNote')) + '</p></div></div></a>'
  );
}
function withSlots(spots, render) {
  var out = [];
  spots.forEach(function (s, i) {
    out.push(render(s, i));
    if ((i + 1) % AD_EVERY === 0) out.push(dmoSlot((i + 1) / AD_EVERY - 1));
  });
  return out.join('');
}

// ---------- 言語選択 ----------
function renderLanguage() {
  app.innerHTML =
    '<div class="lang-screen">' +
    '<h1 class="lang-title">ViewFirst<span class="lang-sub">Kobe</span></h1>' +
    '<p class="lang-prompt">Choose your language · 언어 선택 · 選擇語言 · 言語を選択</p>' +
    '<div class="lang-list">' +
    LANGS.map(function (l) {
      return '<button type="button" class="lang-option' + (l.code === P().lang ? ' current' : '') + '" data-lang="' + l.code + '" lang="' + l.html + '">' + l.label + '</button>';
    }).join('') +
    '</div>' +
    '<p class="lang-credit">Photo: <a href="' + BG_PHOTO.page + '" target="_blank" rel="noopener">' + BG_PHOTO.author + '</a>, ' + BG_PHOTO.license + '</p>' +
    '</div>';
}

// ---------- 一覧 ----------
var SEASONS = [
  { id: 'spring', months: [3, 4, 5] },
  { id: 'summer', months: [6, 7, 8] },
  { id: 'autumn', months: [9, 10, 11] },
  { id: 'winter', months: [12, 1, 2] }
];
function spotSeasons(spot) {
  if (spot.best.length === 12) return SEASONS.map(function (se) { return se.id; });
  return SEASONS.filter(function (se) { return se.months.some(function (m) { return spot.best.indexOf(m) !== -1; }); }).map(function (se) { return se.id; });
}
// 時間帯で分けるときは、収録している景色にある時間帯だけを出す（神戸版に夜明けの景色は無い）
var TIMES = ['dawn', 'day', 'evening'];
var BROWSE_MODES = ['season', 'kind', 'time'];
function browseState() {
  var p = P();
  var mode = BROWSE_MODES.indexOf(p.browse) !== -1 ? p.browse : 'season';
  var ids = mode === 'kind' ? KINDS : mode === 'time' ? TIMES.filter(function (x) { return SPOTS.some(function (s) { return s.time === x; }); }) : SEASONS.map(function (se) { return se.id; });
  return { mode: mode, category: ids.indexOf(p.category) !== -1 ? p.category : 'all', ids: ids, inSeasonOnly: !!p.inSeasonOnly, nowOnly: !!p.nowOnly };
}
function inCategory(spot, b) {
  if (b.category === 'all') return true;
  if (b.mode === 'kind') return spot.kinds.indexOf(b.category) !== -1;
  if (b.mode === 'time') return spot.time === b.category;
  return spotSeasons(spot).indexOf(b.category) !== -1;
}

// 「今の時間に合わせる」：日本時間のいま、選んだ宿（拠点）から出て見られる景色だけにする（engine.js の nowPlan）
// 日付は今日に合わせる。結果は景色ごとに state.now に入れ、カードの「今出れば○:○○着」に使う
function nowFilter() {
  var now = nowJST();
  if (state.date !== now.str) setDate(now.str);
  var d = curDate(), res = {};
  SPOTS.forEach(function (s) { res[s.id] = nowPlan(s, spotHotel(s), d, now.min); });
  state.now = { at: now.min, res: res };
  return res;
}

function homeDropdown(b) {
  var open = !!(state.more && state.more.home);
  // オンのものは見出しに小さな印だけで出す（🕒 今の時間・♿ バリアフリー）
  var on = '';
  if (b.nowOnly) on += '<span class="dd-on" title="' + esc(t('kNowShort')) + '">🕒</span>';
  if (P().bfNeed) on += '<span class="dd-on" title="' + esc(t('kBfShort')) + '">♿</span>';
  return '<div class="dd dd-settings dd-small' + (open ? ' open' : '') + '">' +
    '<button type="button" class="dd-toggle" data-action="toggle-more" data-value="home" aria-expanded="' + open + '" aria-controls="home-more">' +
    '<span>' + t('kMoreToggle') + (on ? ' <span class="dd-ons" aria-label="' + esc(t('kOnLabel')) + '">' + on + '</span>' : '') + '</span>' +
    '<span class="dd-chev" aria-hidden="true">▾</span></button>' +
    '<div class="dd-panel" id="home-more"' + (open ? '' : ' hidden') + '>' +
    '<label class="switch"><input type="checkbox" id="now-only"' + (b.nowOnly ? ' checked' : '') + '><span>' + t('kNowOnly') + '</span></label>' +
    '<label class="switch"><input type="checkbox" id="bf-need"' + (P().bfNeed ? ' checked' : '') + '><span>♿ ' + esc(Barrierfree.toggleLabel()) + '</span></label>' +
    '</div></div>';
}

function renderHome() {
  var b = browseState();
  var nowRes = b.nowOnly ? nowFilter() : null;
  if (!b.nowOnly) state.now = null;
  var month = curDate().m;
  var pool = SPOTS.filter(function (s) { return (!b.inSeasonOnly || inSeason(s, month)) && (!nowRes || nowRes[s.id].ok); });
  var d0 = curDate();
  var list = pool.filter(function (s) { return inCategory(s, b); }).sort(function (x, y) {
    // 今の時間に合わせるときは、すぐ見られる景色 → 見られる時間が早く終わる景色の順
    if (nowRes) return (nowRes[x.id].wait - nowRes[y.id].wait) || (nowRes[x.id].end - nowRes[y.id].end);
    return spotRank(y, d0) - spotRank(x, d0);
  });
  var label = function (id) { return id === 'all' ? t('allViews') : t({ kind: 'kind_', time: 'time_', season: 'season_' }[b.mode] + id); };
  var lines = {};
  SPOTS.forEach(function (s) { s.routes.forEach(function (r) { r.legs.forEach(function (l) { if (l.mode !== 'walk') lines[L(l.name)] = 1; }); }); });
  app.innerHTML =
    header(false) +
    '<main class="wrap">' +
    '<section class="hero"><p class="region">' + t('kRegion') + '</p>' +
    '<h1>' + esc(t('kTagline')) + '</h1>' +
    '<p class="hero-stats">' + t('kStats', { s: SPOTS.length, h: Object.keys(HOTELS).length, p: Object.keys(PLACES).length, l: Object.keys(lines).length }) + '</p>' +
    '<a class="primary" href="#/ai/plan">💬 ' + t('kAiPlanTab') + '</a></section>' +   // 開くのは「旅程を一緒に考える」なので名前をそろえる
    dateNotice() +
    '<section class="panel settings">' + dateField() + partyField() +
    '<label class="switch"><input type="checkbox" id="in-season-only"' + (b.inSeasonOnly ? ' checked' : '') + '><span>' + t('inSeasonOnly') + '</span></label>' +
    // 「今の時間に合わせる」「バリアフリーが必要」は、景色のページと同じ「時間・バリアフリー」のプルダウンにまとめる
    // 閉じていても、オンになっているものを見出しに出す
    homeDropdown(b) +
    (b.nowOnly ? '<p class="muted small now-note">🕒 ' + esc(t('kNowNote', { t: formatMinutes(state.now.at), d: state.date.slice(5).replace('-', '/') })) + '</p>' : '') +
    '</section>' +
    '<div class="segmented" role="group">' +
    BROWSE_MODES.map(function (m) {
      return '<button type="button" class="seg' + (m === b.mode ? ' active' : '') + '" aria-pressed="' + (m === b.mode) + '" data-action="browse" data-value="' + m + '">' + t({ kind: 'browseKind', time: 'browseTime', season: 'browseSeason' }[m]) + '</button>';
    }).join('') + '</div>' +
    '<div class="tabs" role="tablist">' +
    ['all'].concat(b.ids).map(function (id) {
      var count = pool.filter(function (s) { return inCategory(s, { mode: b.mode, category: id }); }).length;
      var on = id === b.category;
      return '<button type="button" role="tab" aria-selected="' + on + '" class="tab' + (on ? ' active' : '') + '" data-action="category" data-value="' + id + '">' + esc(label(id)) + ' <span class="count">' + count + '</span></button>';
    }).join('') + '</div>' +
    (list.length ? '<div class="grid">' + withSlots(list, function (s) { return spotCard(s); }) + '</div>' : '<p class="panel muted">' + t(b.nowOnly ? 'kNowNone' : 'noMatches') + '</p>') +
    footer() +
    '</main>';
}

// ---------- 景色の計画 ----------
function legLine(leg) {
  var name = leg.mode === 'walk' ? t('kWalk') : L(leg.name);
  return MODE_ICON[leg.mode] + ' ' + esc(name) + ' <span class="leg-path">' + esc(L(leg.from)) + ' → ' + esc(L(leg.to)) + '</span>';
}
function legMeta(step) {
  var leg = step.leg;
  var parts = [t('kRide', { n: leg.ride }) + (leg.est ? ' ' + t('kEst') : '')];
  var every = (step.rule && step.rule.every) || leg.every;
  if (every) parts.push(t('kEvery', { n: every }));
  return parts.join(' · ');   // 運賃は区間ごとに出さず、道のりの合計だけを fareBox に出す
}
// 道のりの運賃は合計だけを目立たせて出す。データの運賃はすべて片道・大人1人
// 往復は割引のある乗り物（布引ロープウェイ：片道1,900円・往復2,500円、2026-12-16 公式で確認）があり片道の2倍とは限らないので、合計は片道だけにして公式で確かめるよう書く
function fareBox(plan) {
  if (!plan.fare) return '';
  var est = plan.out.steps.some(function (s) { return s.fare && s.leg.fareEst; });
  return '<div class="fare-total"><span class="fare-label">' + t('kFareTotal') + '</span>' +
    '<b class="fare-yen">' + yen(plan.fare) + (est ? ' <small>' + t('kEst') + '</small>' : '') + '</b>' +
    '<p class="muted small">' + t('kFareNote') + '</p></div>';
}
function problemText(step) {
  if (step.problem === 'closed') return t('kNoServiceDay');
  if (step.problem === 'beforeFirst') return t('kBeforeFirst', { first: step.rule.first });
  if (step.problem === 'afterLast') return t('kAfterLast', { last: step.rule.last });
  if (step.problem === 'unknown') return t('kUnknownService');
  return '';
}

// 出発・各区間・到着・日の出/日没・見終わり・帰りの期限を、すべて時刻順に並べる
function timeline(spot, plan, hotel) {
  var items = [];
  items.push({ at: plan.out.depart, order: 0, cls: 'tl-depart', html: '<b>' + t('leaveAt') + ' — ' + esc(L(hotel.name)) + '</b>' });
  plan.out.steps.forEach(function (s, i) {
    if (s.leg.mode === 'walk' && i === 0 && hotel.toHub) {
      items.push({ at: s.board, order: 1, html: '<b>' + legLine(s.leg) + '</b><p class="muted">' + legMeta(s) + '</p>' });
      return;
    }
    items.push({
      at: s.board, order: 1, cls: s.problem === 'unknown' ? 'tl-unknown' : s.problem ? 'tl-problem' : '',
      html: '<b>' + legLine(s.leg) + '</b><p class="muted">' + legMeta(s) +
        (s.wait ? ' · ' + t('kWaitNote', { n: s.wait }) : '') + '</p>' +
        (s.problem ? '<p class="leg-problem' + (s.problem === 'unknown' ? ' soft' : '') + '">⚠ ' + esc(problemText(s)) + '</p>' : '')
    });
  });
  if (plan.refKey) items.push({ at: plan.sunRef, order: 2, cls: 'tl-sun', html: '<b>' + (plan.refKey === 'sunrise' ? '☀ ' : '🌇 ') + t(plan.refKey) + '</b>' });
  items.push({ at: plan.target, order: 3, cls: 'tl-target', html: '<b>' + t('beThere') + '</b><p class="muted">' + t('viewpoint') + ': ' + esc(L(spot.viewpoint)) + '</p>' });
  items.push({ at: plan.viewEnd, order: 4, html: '<b>' + t('kViewEnd', { n: spot.stayMins || 60 }) + '</b>' });
  if (plan.ret.latest !== null && plan.ret.latest !== undefined) {
    items.push({
      at: plan.ret.latest, order: 5, cls: plan.missLast ? 'tl-problem' : 'tl-last',
      html: '<b>' + t('kLatestBack') + '</b><p class="muted">' + (plan.ret.limitBy ? t('kLimitBy', { line: L(plan.ret.limitBy.name) }) : '') + '</p>' +
        (plan.missLast ? '<p class="leg-problem">⚠ ' + t('kMissLast') + (/^(ja|zh)$/.test(P().lang) ? '' : ' ') + (plan.ret.latest > plan.target ? t('kStayFit', { n: plan.ret.latest - plan.target }) : t('kStayNone')) + '</p>' : '')
    });
  }
  var html = items.sort(function (a, b) { return a.at - b.at || a.order - b.order; }).map(function (i) {
    return '<li class="' + (i.cls || '') + '"><span class="time">' + formatMinutes(i.at) + '</span><div>' + i.html + '</div></li>';
  }).join('');
  // 帰りの最終便が公式で確認できない・運休のときは、時刻を出さずにそのことを最後に書く
  if (plan.ret.closed) html += '<li class="tl-problem"><span class="time">—</span><div><b>' + t('kLatestBack') + '</b><p class="leg-problem">⚠ ' + esc(t('kBackClosed', { line: L(plan.ret.leg.name) })) + '</p></div></li>';
  else if (plan.ret.unknown) html += '<li class="tl-unknown"><span class="time">—</span><div><b>' + t('kLatestBack') + '</b><p class="leg-problem soft">' + esc(t('kBackUnknown', { line: L(plan.ret.leg.name) })) + '</p></div></li>';
  return html;
}

function venueLine(spot, plan) {
  if (!spot.venue) return '';
  var v = plan.venue;
  if (!v || v.closed) return '<p class="venue closed">⚠ ' + esc(t('kVenueClosed', { name: L(spot.venue.name) })) + '</p>';
  if (v.unknown || !v.open) return '<p class="venue unknown">' + esc(t('kVenueUnknown', { name: L(spot.venue.name) })) + '</p>';
  var ok = plan.target >= toMin(v.open) && plan.target <= toMin(v.lastEntry || v.close);
  return '<p class="venue' + (ok ? '' : ' closed') + '">' + (ok ? '🕘 ' : '⚠ ') +
    esc(t('kVenueHours', { name: L(spot.venue.name), open: v.open, close: v.close })) +
    (v.lastEntry ? ' ' + esc(t('kLastEntry', { t: v.lastEntry })) : '') +
    (spot.venue.fee ? ' · ' + esc(L(spot.venue.fee)) : '') +
    (ok ? '' : ' — ' + esc(t('kVenueOutside'))) + '</p>';
}

// その景色に天気が適しているか（見頃の説明と一緒に出す）
// 天気は Open-Meteo の、景色の場所・見る時間帯（着く30分前〜見終わり）の予報。服装・装備の欄と同じ取得を使い回す（gear/gear-weather.js）
//  屋外：雨・雪・雷・強風なら「適さない」、降水確率50%以上・霧・夕日の景色でくもりなら「注意」、それ以外は「適している」
//  屋外と屋内の両方：屋外に適さない天気なら、屋内で見られる場所を案内する
//  屋内：天気を気にしなくてよい
//  予報が無い（16日より先）・取れないときは、適しているとは言わない
var WX_RAIN_POP = 50;
// 天気がその景色に適しているかの判定（表示は weatherFitHtml、相談する AI のおすすめの点数にも使う）
//  level：'indoor' 屋内 / 'unknown' 予報なし・取れない / 'bad' 適さない / 'inside' 屋外は適さないが屋内から見られる / 'caution' 注意 / 'good' 適している
function weatherFit(spot, om) {
  var setting = spot.setting || 'outdoor';
  if (setting === 'indoor') return { level: 'indoor', bad: [], cautions: [] };
  if (!om || !om.ok) return { level: 'unknown', bad: [], cautions: [], range: !!om && om.reason === 'range' };
  var tags = om.tags || [];
  var bad = ['thunder', 'snow', 'rain', 'wind'].filter(function (x) { return tags.indexOf(x) !== -1; });
  var cautions = [];
  // 降水確率が高いときは、強風など別の理由で「適さない」ときも添える（雨そのものが理由のときは重ねない）
  if (bad.indexOf('rain') === -1 && om.pop !== null && om.pop >= WX_RAIN_POP) cautions.push(t('kWxPop', { p: om.pop }));
  if (tags.indexOf('fog') !== -1) cautions.push(t('kWxFog'));
  // くもりで夕日が見えにくい：日没より前に着いて夕日を見る景色（有馬温泉・須磨浦）だけ。日没後の夜景には出さない
  if (spot.timing.ref === 'sunset' && spot.timing.offset <= 0 && !bad.length && om.code === 3) cautions.push(t('kWxCloud'));
  var level = bad.length ? (setting === 'both' ? 'inside' : 'bad') : cautions.length ? 'caution' : 'good';
  return { level: level, bad: bad, cautions: cautions };
}
function weatherFitHtml(spot, om) {
  var fit = weatherFit(spot, om);
  if (fit.level === 'indoor') return '<span class="badge on">◯ ' + t('kWxIndoor') + '</span>';
  if (fit.level === 'unknown') return '<span class="badge off">' + t(fit.range ? 'kWxRange' : 'kWxError') + '</span>';
  var bad = fit.bad, cautions = fit.cautions, setting = spot.setting || 'outdoor';
  var cable = spot.routes.some(function (r) { return r.legs.some(function (l) { return l.mode === 'cable' || l.mode === 'ropeway'; }); });
  var why = bad.map(function (x) { return t('kWx_' + x); }).join(P().lang === 'ja' || P().lang === 'zh' ? '・' : ', ');
  var head;
  var extra = cautions.length ? ' ' + cautions.join(' ') : '';
  if (bad.length && setting === 'both') head = '<span class="badge caution">△ ' + t('kWxBoth', { why: why, inside: L(spot.indoorView) }) + extra + '</span>';
  else if (bad.length) head = '<span class="badge danger">✕ ' + t('kWxBad', { why: why }) + extra + '</span>';
  else if (cautions.length) head = '<span class="badge caution">△ ' + cautions.join(' ') + '</span>';
  else head = '<span class="badge on">◯ ' + t('kWxGood') + '</span>';
  var detail = t('kWxDetail', { a: om.visit.from, b: om.visit.to, w: GearWeather.label(om.code, P().lang), p: om.pop === null ? '–' : om.pop, g: om.gust === null ? '–' : Math.round(om.gust) });
  return head + (bad.indexOf('wind') !== -1 && cable ? ' <span class="muted small">' + t('kWxWindRide') + '</span>' : '') +
    '<br><span class="muted small">' + esc(detail) + '</span>';
}
function mountWeatherFit(spot, date, visit) {
  var el = document.getElementById('wx-fit');
  if (!el) return;
  if ((spot.setting || 'outdoor') === 'indoor') { el.innerHTML = t('kWxTitle') + ': ' + weatherFitHtml(spot, null); return; }
  GearWeather.forSpot(spot, date, visit).then(function (om) {
    if (document.getElementById('wx-fit') === el) el.innerHTML = t('kWxTitle') + ': ' + weatherFitHtml(spot, om);
  });
}

function placeRow(place, at, date) {
  var st = openStatus(place, at, date);
  var badge = { open: ['on', 'kOpenAt'], notYet: ['off', 'kNotYet'], closed: ['off', 'kClosedAt'], closedDay: ['off', 'kClosedDay'], unknown: ['off', 'kHoursUnknown'] }[st.state];
  var hours = st.rule && st.rule.open ? st.rule.open + '–' + st.rule.close + (st.rule.lo ? ' (' + (place.loLabel ? L(place.loLabel) : t('kLO')) + ' ' + st.rule.lo + ')' : '') : '';
  return (
    '<li><div><b>' + esc(L(place.name)) + '</b> <span class="badge ' + badge[0] + '">' + esc(t(badge[1], { t: formatMinutes(at) })) + '</span>' +
    '<p class="muted">' + esc(L(place.what)) + '</p>' +
    '<p class="muted small">' + (hours ? '🕘 ' + esc(hours) + ' · ' : '') + esc(L(place.closedText)) + ' · ' + esc(L(place.where)) + '</p></div>' +
    '<a class="ghost" href="' + esc(place.url) + '" target="_blank" rel="noopener" data-track="open_place" data-place="' + place.id + '">' + t('kOfficial') + ' ↗</a></li>'
  );
}

function renderSpot(id, date) {
  var spot = findSpot(id);
  if (!spot) { renderNotFound(id); return; }
  if (date) setDate(date);
  var d = curDate();
  var hotel = spotHotel(spot);
  var plan = buildPlan(spot, hotel, d);
  var ok = inSeason(spot, d.m);
  var kids = hasKids();
  // 同じ景色・同じ日を開き直したとき（宿の切り替えなど）は数えない
  if (state.lastViewed !== spot.id + d.str) {
    state.lastViewed = spot.id + d.str;
    Analytics.track('view_spot', { spot: spot.id, hotel: hotel.id });
  }

  var warnings = [];
  if (plan.transitProblem) warnings.push(t('kTransitWarn', { taxi: spot.taxi ? t('kTaxiAlt', { n: spot.taxi.mins, from: L(spot.taxi.from) }) : '' }));
  if (plan.missLast) warnings.push(t('kMissLastWarn'));
  if (plan.transitUnknown) warnings.push(t('kUnknownWarn'));
  if (kids && spot.kids && spot.kids.note && spot.kids.level !== 'avoid') warnings.push(L(spot.kids.note));
  if (kids && GearEngine.kidsMountain(spot.id)) warnings.push(L(GEAR_TEXT.n_kids_mountain));
  if (!ok) warnings.push(t('offSeasonWarn'));
  warnings = warnings.concat(spot.warnings.map(L));

  var foods = spot.foods.filter(function (f) { return !(kids && f.alcohol); });
  var saved = isSaved(spot.id, d.str);
  // 見頃の横の「時間・バリアフリー」を開いているか。景色ごとに覚える。バリアフリーが必要な人には最初から開く
  var moreOpen = state.more && spot.id in state.more ? state.more[spot.id] : !!P().bfNeed;
  var venueWarn = !!spot.venue && venueLine(spot, plan).indexOf('class="venue closed"') !== -1;
  var departs = spot.hotels.map(function (hid) { return buildPlan(spot, hotelById(hid), d).out.depart; });
  // 店の営業を判定する時刻：景色ごとに「着く前」「見終わった後」などを決めておく
  var mealAt = spot.mealAt ? toMin(spot.mealAt) : spot.mealRel !== undefined ? plan.target + spot.mealRel : spot.time === 'evening' ? plan.viewEnd : 12 * 60;
  var openCount = spot.places.filter(function (pid) { return openStatus(placeById(pid), mealAt, d).state === 'open'; }).length;

  app.innerHTML =
    header(true) +
    '<main class="wrap narrow">' +
    dateNotice() +
    '<section class="panel intro">' +
    '<figure class="detail-art">' + spotImage(spot) + '</figure>' +
    (spot.photo ? '<p class="credit">' + t('photoBy') + ': ' + photoCredit(spot.photo) + '</p>' : '') +
    '<p class="area">' + esc(t('kCityFull')) + ' · ' + esc(L(spot.area)) + '</p>' +
    '<h1 class="detail-title">' + esc(L(spot.name)) + '</h1>' +
    '<p class="lead">' + esc(L(spot.summary)) + '</p>' +
    // 見頃の横のプルダウン：押すとすぐ下に「見る時間・施設の営業時間・バリアフリーの詳しい説明」が開く（ふだんは閉じて画面を短くする）
    '<div class="season-row"><span class="badge ' + (ok ? 'on' : 'off') + '">' + t(ok ? 'inSeason' : 'offSeason') + '</span>' +
    (P().bfNeed ? Barrierfree.badge(spot.id) : '') +
    '<div class="dd' + (moreOpen ? ' open' : '') + '">' +
    '<button type="button" class="dd-toggle" data-action="toggle-more" data-value="' + spot.id + '" aria-expanded="' + moreOpen + '" aria-controls="spot-more">' +
    '<span>🕒 ' + t('kMoreToggle') + '</span><span class="dd-chev" aria-hidden="true">▾</span></button>' +
    '<div class="dd-panel" id="spot-more"' + (moreOpen ? '' : ' hidden') + '>' +
    '<p class="venue">🕒 ' + esc(t('kViewWindow', { a: formatMinutes(plan.target), b: formatMinutes(plan.viewEnd), time: t('time_' + spot.time) })) + '</p>' +
    (spot.venue ? (venueWarn ? '' : venueLine(spot, plan)) : '<p class="venue">' + esc(t('kNoVenueHours')) + '</p>') +
    Barrierfree.detail(spot.id) +
    '</div></div></div>' +
    '<p class="season">' + t('bestSeason') + ': ' + esc(L(spot.bestText)) + '</p>' +
    (venueWarn ? venueLine(spot, plan) : '') +   // 休み・営業時間外の注意は、閉じていても見えるところに出す
    '<p class="season wx-fit" id="wx-fit" aria-live="polite">' + t('kWxTitle') + ': <span class="muted small">' + t('kWxLoading') + '</span></p>' +
    '</section>' +

    (kids && spot.kids && spot.kids.level === 'avoid' ? '<section class="panel danger"><h2>⚠ ' + t('kidsAvoid') + '</h2><p>' + esc(L(spot.kids.note)) + '</p></section>' : '') +

    '<section class="panel">' +
    '<h2>' + t('planTitle') + '</h2>' +
    '<div class="settings inline">' + dateField() + partyField() + '</div>' +
    '<p class="field-label">' + t('kStayPick') + '</p>' +
    '<div class="choices hotel-pick">' + spot.hotels.map(function (hid) {
      var h = hotelById(hid), on = h === hotel;
      return '<button type="button" class="chip' + (on ? ' selected' : '') + '" aria-pressed="' + on + '" data-action="hotel" data-value="' + spot.id + ':' + hid + '">' + esc(L(h.short || h.name)) + '</button>';
    }).join('') + '</div>' +
    '<p class="muted small">' + t('kDayType', { d: d.str, type: t('kDay_' + dayCode(d)) }) + '</p>' +
    '<ol class="timeline">' + timeline(spot, plan, hotel) + '</ol>' +
    fareBox(plan) +
    '<p class="muted small">' + t('kWaitExplain') + (plan.legs.some(function (l) { return l.est; }) ? ' ' + t('kEstExplain') : '') + '</p>' +
    '<div class="actions">' +
    '<a class="primary" href="' + mapsDirections(hotel.maps, spot.dest) + '" target="_blank" rel="noopener" data-track="open_directions" data-spot="' + spot.id + '">🧭 ' + t('directions') + '</a>' +
    '<button type="button" class="ghost' + (saved ? ' saved' : '') + '" data-action="save" data-value="' + spot.id + '" aria-pressed="' + saved + '">' + t(saved ? 'savedTrip' : 'saveTrip') + '</button>' +
    '</div></section>' +

    // 宿・店・服装・装備・出典は、見頃の横と同じプルダウンにして、ふだんは閉じる（見出しに要点を出す）。安全・注意事項は開いたまま
    ddSection('stays', t('kStaysTitle'), t('kStaysSub', { n: spot.hotels.length, a: formatMinutes(Math.min.apply(null, departs)), b: formatMinutes(Math.max.apply(null, departs)) }),
      '<ul class="list">' +
      spot.hotels.map(function (hid) {
        var h = hotelById(hid);
        var p = buildPlan(spot, h, d);
        return '<li><div><b>' + esc(L(h.name)) + '</b>' +
          '<p class="muted">' + esc(L(h.access)) + '</p>' +
          '<p class="muted small">' + t('leaveAt') + ' ' + formatMinutes(p.out.depart) + (p.transitProblem || p.missLast ? ' ⚠' : '') + (h.note ? ' · ' + esc(L(h.note)) : '') + '</p></div>' +
          '<a class="ghost" href="' + esc(h.url) + '" target="_blank" rel="noopener" data-track="open_hotel" data-hotel="' + h.id + '">' + t('kOfficial') + ' ↗</a></li>';
      }).join('') +
      '</ul><p class="muted small">' + t('kNoPrices') + '</p>') +

    ddSection('places', t('kPlacesTitle'), spot.places.length ? t('kPlacesSub', { t: formatMinutes(mealAt), k: openCount, n: spot.places.length }) : t('kNoPlaces'),
      (spot.places.length
        ? '<p class="muted small">' + t('kPlacesAt', { t: formatMinutes(mealAt) }) + '</p><ul class="list">' +
          spot.places.map(function (pid) { return placeRow(placeById(pid), mealAt, d); }).join('') + '</ul>'
        : '<p class="muted small">' + t('kNoPlaces') + '</p>') +
      '<h3>' + t('foodTitle') + '</h3><ul class="list">' +
      foods.map(function (f) { return '<li><div><b>' + esc(L(f.name)) + '</b><p class="muted">' + esc(L(f.desc)) + '</p></div></li>'; }).join('') +
      '</ul>' +
      (kids ? '<p class="note kids">👨‍👩‍👧 ' + t('kidsFoodNote') + '</p>' : '') +
      '<div class="actions"><a class="ghost" href="#/ai/food">🪪 ' + t('dietTitle') + '</a></div>') +

    ddSection('gear', '🧥 ' + t('kGearTitle'), t('kGearSub'), GearPanel.html(P().lang)) +

    '<section class="panel warn"><h2>⚠ ' + t('safety') + '</h2><ul>' +
    warnings.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') +
    '</ul></section>' +

    ddSection('sources', t('kSources'), t('kSourcesSub', { n: sourcesFor(spot).length }),
      '<p class="muted small">' + t('kSourcesNote', { date: VERIFIED }) + '</p><ul>' +
      sourcesFor(spot).map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + '</a> <span class="muted small">' + esc(hostOf(s.url)) + '</span></li>'; }).join('') +
      '</ul>', 'sources') +
    footer() +
    // 2. スマホでは「道案内」「保存」を画面の下に固定で出す（旅程の途中まで戻らなくてよいように）
    '<div class="sticky-actions" role="group" aria-label="' + esc(t('planTitle')) + '">' +
    '<a class="primary" href="' + mapsDirections(hotel.maps, spot.dest) + '" target="_blank" rel="noopener" data-track="open_directions" data-spot="' + spot.id + '">🧭 ' + t('directions') + '</a>' +
    '<button type="button" class="ghost' + (saved ? ' saved' : '') + '" data-action="save" data-value="' + spot.id + '" aria-pressed="' + saved + '">' + t(saved ? 'savedTrip' : 'saveTrip') + '</button>' +
    '</div>' +
    '</main>';
  // 服装・装備の欄（../gear/）。神戸の予報は気象庁から自動で取る（js/weather.js）
  var visit = { from: plan.target - 30, to: plan.viewEnd };   // 見る時間帯（着く30分前〜見終わり）の予報で考える
  mountWeatherFit(spot, d.str, visit);
  GearPanel.mount({ spot: spot, lang: P().lang, date: d.str, today: todayString(), kids: kids, kobe: true, track: Analytics.track, visit: visit });
}

// 景色・交通・宿・店の出典をまとめる（同じURLは1回だけ）
function sourcesFor(spot) {
  var seen = {}, out = [];
  function add(label, url) { if (url && !seen[url]) { seen[url] = 1; out.push({ label: label, url: url }); } }
  (spot.sources || []).forEach(function (s) { add(s.label, s.url); });
  spot.routes.forEach(function (r) { r.legs.forEach(function (l) { if (l.src) add(L(l.name), l.src); }); });
  spot.hotels.forEach(function (h) { add(L(hotelById(h).name), hotelById(h).url); });
  spot.places.forEach(function (p) { add(L(placeById(p).name), placeById(p).src || placeById(p).url); });
  return out;
}

// 景色のページの、開け閉めする欄（見頃の横の「時間・バリアフリー」と同じ形）。開いているかは欄ごとに覚える
function ddSection(key, title, sub, body, cls) {
  var open = !!(state.more && state.more[key]);
  return '<section class="panel dd-sec' + (cls ? ' ' + cls : '') + '"><div class="dd' + (open ? ' open' : '') + '">' +
    '<button type="button" class="dd-toggle dd-head" data-action="toggle-more" data-value="' + key + '" aria-expanded="' + open + '" aria-controls="dd-' + key + '">' +
    '<span class="dd-title">' + title + (sub ? '<span class="dd-sub">' + esc(sub) + '</span>' : '') + '</span>' +
    '<span class="dd-chev" aria-hidden="true">▾</span></button>' +
    '<div class="dd-panel" id="dd-' + key + '"' + (open ? '' : ' hidden') + '>' + body + '</div></div></section>';
}

function renderNotFound(id) {
  app.innerHTML = header(true) + '<main class="wrap narrow"><section class="panel"><h1 class="detail-title">' + t('kNotFound') + '</h1>' +
    '<p>' + esc(t('kNotFoundBody', { id: id || '' })) + '</p><div class="actions"><a class="primary" href="#/">' + t('kToList') + '</a></div></section></main>';
}

// ---------- 対話 ----------
// 好み → 旅行日 → 時間帯 → 人数 → 結果。条件に合う景色がないときは、そう伝えたうえで条件を緩めた候補を出す
// 「旅程を一緒に考える」（AIアシスタントのタブ）。AI（LLM）は使わず、決まったルールで動く
// 好み → 旅行日 → 時間帯 → 人数 → 候補 → 選んだ景色の旅程（景色の画面と同じ計算：engine.js の buildPlan）
function renderChat() {
  var c = state.chat;
  var html = header(true) + '<main class="wrap narrow chat">' + aiTabs('plan') +
    '<p class="muted small plan-note">' + t('kPlanLead') + '</p>';
  var steps = [
    {
      ask: t('kChatHello'),
      input: function () { return choices(KINDS.map(function (k) { return { value: k, label: t('kind_' + k), action: 'kind' }; })); },
      answer: function () { return t('kind_' + c.kind); }
    },
    {
      ask: t('chatWhen'),
      input: function () { return '<div class="choices">' + dateField() + '<button type="button" class="chip" data-action="date-ok">' + t('useDate') + '</button></div>'; },
      answer: function () { return curDate().str; }
    },
    {
      ask: t('chatTime'),
      input: function () { return choices(['dawn', 'day', 'evening', 'any'].map(function (k) { return { value: k, label: t('time_' + k), action: 'time' }; })); },
      answer: function () { return t('time_' + c.time); }
    },
    {
      ask: t('partyTitle'),
      input: function () { return '<div class="choices">' + partyField() + '<button type="button" class="chip" data-action="party-ok">' + t('partyOk') + '</button></div>'; },
      answer: function () { return t('partySummary', { a: P().party.adults, c: P().party.children }); }
    }
  ];
  for (var i = 0; i < steps.length && i <= c.step; i++) {
    html += bot(steps[i].ask);
    html += i < c.step ? me(steps[i].answer()) : steps[i].input();
  }
  if (c.step >= steps.length) {
    var result = rankSpots();
    var shown = result.exact.length ? result.exact : result.near;
    if (result.exact.length) {
      html += bot(t('chatResult'));
    } else {
      html += bot(t('kChatNone', { kind: t('kind_' + c.kind), month: curDate().m }));
      if (result.near.length) html += bot(t('kChatNear'));
    }
    if (shown.length) {
      html += '<div class="grid">' + shown.map(function (r) { return spotCard(r.spot, r.reasons); }).join('') + '</div>';
      var picked = c.pick && findSpot(c.pick);
      if (!picked) {
        html += bot(t('kPlanWhich'));
        html += choices(shown.map(function (r) { return { value: r.spot.id, label: t('kPlanPick', { name: L(r.spot.name) }), action: 'plan-pick' }; }));
      } else {
        html += me(t('kPlanPick', { name: L(picked.name) }));
        html += chatPlan(picked);
      }
    }
    html += '<div class="actions">' + (c.pick ? '<button type="button" class="ghost" data-action="plan-other">' + t('kPlanOther') + '</button>' : '') +
      '<button type="button" class="ghost" data-action="restart">↺ ' + t('restart') + '</button></div>';
  }
  app.innerHTML = html + '</main>';
  window.scrollTo(0, document.body.scrollHeight);
  var ps = c.step >= 4 && c.pick && findSpot(c.pick);
  if (ps) { var pp = buildPlan(ps, spotHotel(ps), curDate()); mountWeatherFit(ps, curDate().str, { from: pp.target - 30, to: pp.viewEnd }); }
}

// 選んだ景色の旅程（景色の画面と同じルールで計算し、時刻の並び・運賃の合計・天気の適否・その日の注意を出す）
function chatPlan(spot) {
  var d = curDate(), hotel = spotHotel(spot), plan = buildPlan(spot, hotel, d), kids = hasKids();
  var notes = [];
  if (plan.transitProblem) notes.push(t('kTransitWarn', { taxi: spot.taxi ? t('kTaxiAlt', { n: spot.taxi.mins, from: L(spot.taxi.from) }) : '' }));
  if (plan.missLast) notes.push(t('kMissLastWarn'));
  if (plan.transitUnknown) notes.push(t('kUnknownWarn'));
  if (!inSeason(spot, d.m)) notes.push(t('offSeasonWarn'));
  if (kids && spot.kids && spot.kids.note) notes.push(L(spot.kids.note));
  var saved = isSaved(spot.id, d.str);
  return bot(t('kPlanIntro', { name: L(spot.name), d: d.str })) +
    '<section class="panel chat-plan">' +
    '<p class="field-label">' + t('kStayPick') + '</p>' +
    '<div class="choices hotel-pick">' + spot.hotels.map(function (hid) {
      var h = hotelById(hid), on = h === hotel;
      return '<button type="button" class="chip' + (on ? ' selected' : '') + '" aria-pressed="' + on + '" data-action="hotel" data-value="' + spot.id + ':' + hid + '">' + esc(L(h.short || h.name)) + '</button>';
    }).join('') + '</div>' +
    '<p class="muted small">' + t('kDayType', { d: d.str, type: t('kDay_' + dayCode(d)) }) + ' ' + dayBadge(spot, d, hotel) + '</p>' +
    '<ol class="timeline">' + timeline(spot, plan, hotel) + '</ol>' +
    fareBox(plan) +
    '<p class="season wx-fit" id="wx-fit" aria-live="polite">' + t('kWxTitle') + ': <span class="muted small">' + t('kWxLoading') + '</span></p>' +
    (notes.length ? '<ul class="plan-notes">' + notes.map(function (n) { return '<li>⚠ ' + esc(n) + '</li>'; }).join('') + '</ul>' : '') +
    '<div class="actions">' +
    '<button type="button" class="primary' + (saved ? ' saved' : '') + '" data-action="save" data-value="' + spot.id + '" aria-pressed="' + saved + '">' + t(saved ? 'savedTrip' : 'saveTrip') + '</button>' +
    '<a class="ghost" href="#/spot/' + spot.id + '/' + d.str + '">' + t('kPlanDetail') + '</a>' +
    '</div></section>';
}
function bot(text) { return '<p class="bubble bot">' + esc(text) + '</p>'; }
function me(text) { return '<p class="bubble me">' + esc(text) + '</p>'; }
function choices(items) {
  return '<div class="choices">' + items.map(function (i) {
    return '<button type="button" class="chip" data-action="' + i.action + '" data-value="' + i.value + '">' + esc(i.label) + '</button>';
  }).join('') + '</div>';
}

// 「好みの種類」と「見頃」の両方に合うものだけを「合う景色」とする
// 合うものがなければ、種類か見頃のどちらかに合うものを「条件を緩めた候補」として出す
function rankSpots() {
  var c = state.chat, month = curDate().m, kids = hasKids();
  var pool = SPOTS.filter(function (s) { return !(kids && s.kids && s.kids.level === 'avoid'); });
  var scored = pool.map(function (spot) {
    var kind = spot.kinds.indexOf(c.kind) !== -1, season = inSeason(spot, month);
    var time = c.time === 'any' || spot.time === c.time;
    var open = dayStatus(spot, curDate()) !== 'closed';
    var reasons = [];
    if (kind) reasons.push(t('reasonKind'));
    if (season) reasons.push(t('reasonSeason'));
    if (time && c.time !== 'any') reasons.push(t('reasonTime'));
    if (kids && (!spot.kids || spot.kids.level === 'ok')) reasons.push(t('reasonKids'));
    return { spot: spot, kind: kind, season: season, time: time, reasons: reasons, open: open, score: (kind ? 3 : 0) + (season ? 2 : 0) + (time ? 1 : 0) + (open ? 2 : 0) };
  }).sort(function (a, b) { return b.score - a.score; });
  var exact = scored.filter(function (r) { return r.kind && r.season && r.time && r.open; }).slice(0, 3);
  var near = exact.length ? [] : scored.filter(function (r) { return r.kind || r.season; }).slice(0, 3);
  return { exact: exact, near: near };
}

// ---------- 食事カード ----------
function staffCards() {
  var diet = P().diet, allergies = P().allergies;
  var langNames = allergies.map(function (i) { return L(ALLERGENS[i]); });
  var jaNames = allergies.map(function (i) { return ALLERGENS[i].ja; });
  var cards = DIET_ITEMS.filter(function (d) { return diet.indexOf(d.id) !== -1; }).map(function (d) { return { ja: d.ja, meaning: L(d.meaning) }; });
  var sep = { ja: '・', zh: '、' }[P().lang] || ', ';   // 日本語・中国語はその言語の区切りにする
  if (jaNames.length) cards.push({ ja: ALLERGY_SENTENCE.ja.replace('{list}', jaNames.join('・')), meaning: L(ALLERGY_SENTENCE.meaning).replace('{list}', langNames.join(sep)) });
  return cards;
}
function renderFood() {
  var diet = P().diet, allergies = P().allergies;
  var cards = staffCards();
  app.innerHTML =
    header(true) +
    '<main class="wrap narrow">' + aiTabs('food') +
    '<section class="panel"><h2>' + t('dietTitle') + '</h2>' +
    '<p class="lead">' + t('dietNote') + '</p></section>' +
    '<section class="panel"><h2>' + t('dietPick') + '</h2><div class="choices">' +
    DIET_ITEMS.map(function (d) {
      var on = diet.indexOf(d.id) !== -1;
      return '<button type="button" class="chip' + (on ? ' selected' : '') + '" aria-pressed="' + on + '" data-action="diet" data-value="' + d.id + '">' + esc(L(d.label)) + '</button>';
    }).join('') +
    '</div><h3>' + t('allergyPick') + '</h3><div class="choices">' +
    ALLERGENS.map(function (a, i) {
      var on = allergies.indexOf(i) !== -1;
      return '<button type="button" class="chip' + (on ? ' selected' : '') + '" aria-pressed="' + on + '" data-action="allergy" data-value="' + i + '">' + esc(L(a)) + '</button>';
    }).join('') +
    '</div></section>' +
    (cards.length
      ? '<section class="staff-card"><p class="staff-label">' + t('showStaff') + '</p>' +
        cards.map(function (c) {
          return '<p class="ja" lang="ja">' + esc(c.ja) + '</p>' + (P().lang === 'ja' ? '' : '<p class="meaning">' + t('meaning') + ': ' + esc(c.meaning) + '</p>');
        }).join('<hr>') + '</section>'
      : '<p class="panel muted">' + t('noneSelected') + '</p>') +
    '</main>';
}

// ---------- AIアシスタント（保存した旅程・食事カード・安全情報） ----------
// 中身（旅程の計算・食事カードの決まった日本語の文・公式の安全情報）はルールと公式情報で出す。
// AI（../gear/gear-llm.js。この端末の中で動く）の説明は、どのタブにも出さない（安全情報は 2026-12-16、旅程・食事カードは 2026-12-17）：
// 端末の中の小さい AI で試したところ、決まりを足しても韓国語の旅程で運休の無い布引ハーブ園を「運営していない」、
// 中国語の食事カードで「読み上げる」と書いたため。aiPanel・aiFacts・AI_ROLE・runAi は、より確かな AI にしたときのために残す
var AI_TABS = [['safety', '⚠', 'kSafetyNav'], ['consult', '🙋', 'kAiConsultTab'], ['plan', '💬', 'kAiPlanTab'], ['trips', '★', 'myTrips'], ['food', '🍽', 'dietNav']];
function aiTabs(active) {
  return '<section class="panel intro ai-hub"><h1 class="detail-title">🤖 ' + t('kAiNav') + '</h1>' +
    '<p class="muted small">' + t('kAiLead') + '</p>' +
    '<div class="tabs" role="tablist">' + AI_TABS.map(function (x) {
      var on = x[0] === active;
      return '<a role="tab" aria-selected="' + on + '" class="tab' + (on ? ' active' : '') + '" href="#/ai/' + x[0] + '"' + (x[0] === 'safety' ? ' data-safety-nav' : '') + '>' + x[1] + ' ' + esc(t(x[2])) + '</a>';
    }).join('') + '</div></section>';
}
function aiPanel(kind) {
  var label = { trips: 'kAiTrips', food: 'kAiFood', safety: 'kAiSafety' }[kind];
  return '<section class="panel ai-panel"><button type="button" class="primary" data-action="ai-run" data-value="' + kind + '">🤖 ' + t(label) + '</button>' +
    '<p class="muted small">' + t('kAiModel', { size: GearLLM.modelSize() }) + '</p><p class="ai-out" id="ai-out" hidden></p></section>';
}
// AI に渡す事実（見る人の言語）と、守らせること
function aiFacts(kind) {
  if (kind === 'trips') {
    var trips = P().trips.filter(function (trip) { return findSpot(trip.spotId); }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    if (!trips.length) return Promise.resolve([t('noTrips')]);
    return Promise.resolve(trips.map(function (trip) {
      var spot = findSpot(trip.spotId), h = hotelById(trip.hotel) || hotelById(spot.hotels[0]), td = parseDate(trip.date);
      if (!td) return trip.date + ': ' + L(spot.name);
      var st = dayStatus(spot, td, h);
      // 時刻・宿は AI に渡さない（小さい AI が時刻や場所を言い直して取り違えたため）。時刻は画面の一覧（ルールで計算）を正とする
      // 運休・休業の日は、その日に止まっている路線・施設の名前を渡す（景色の一般的な注意「火曜定休」などを渡すと、
      // 1/12〜3/19 の全面運休の日に AI が「火曜定休のため」と取り違えるおそれがあるため。2026-12-16）
      if (st === 'closed') return trip.date + ': ' + L(spot.name) + ' / ' + t('kCardClosed') + ' / ' + closedReasons(spot, h, td).join(' ');
      // 景色の一般的な注意（点検運休の期間など）は渡さない。「この日に限らない」と印を付けても、小さい AI が別の時期の点検運休を
      // その日の運休と書いたため（2026-12-16）。その日の運休・最終便の注意だけを渡す。注意の中身は画面の景色のページを正とする
      return trip.date + ': ' + L(spot.name) + (st === 'last' ? ' / ' + t('kCardLast') : '');
    }));
  }
  if (kind === 'food') {
    var cards = staffCards();
    if (!cards.length) return Promise.resolve([t('noneSelected')]);
    return Promise.resolve(cards.map(function (c) { return t('meaning') + ': ' + c.meaning; }));
  }
  return KobeSafety.facts();
}
// その日に止まっている路線・施設（dayStatus が closed のときの中身）
function closedReasons(spot, hotel, date) {
  var plan = buildPlan(spot, hotel, date), out = [];
  plan.out.steps.forEach(function (s) { if (s.problem && s.problem !== 'unknown') out.push(L(s.leg.name) + ': ' + problemText(s)); });
  if (spot.venue && plan.venue && plan.venue.closed) out.push(t('kVenueClosed', { name: L(spot.venue.name) }));
  if (plan.ret.closed && !out.length) out.push(t('kBackClosed', { line: L(plan.ret.leg.name) }));
  if (!out.length) out.push(t('kCardClosed'));
  return out.filter(function (x, i) { return out.indexOf(x) === i; });
}
var AI_ROLE = {
  trips: ['You help a traveller in Kobe get ready for their saved trips.', ['The times and places are already shown on the page above. Do not repeat, calculate or change any time or place.', 'For each trip, mention the view by name. If the fact says something about that day (closed, or the last service back), explain it simply (for example, the last service: keep an eye on the time and leave the viewpoint early).', 'If a fact says a service or venue is closed that day, say plainly that it is closed on that date. Do not soften it with may or might.', 'If a trip has nothing about that day, do not invent closures or problems for it. Just remind them to check the weather and the view page for notes.', 'Remind them to check operating days and the last service back on the official sites.']],
  food: ['You help a traveller with dietary needs use a card that they show to restaurant staff in Japan.', ['The traveller does not need to speak Japanese: they only show the card on their phone, the staff read it themselves and answer (for example yes or no, or by pointing). Nobody reads the card aloud to the traveller. Describe it only as: show the card, the staff look at it and answer you. Never use words meaning read aloud or read out. Do not tell the traveller to say or ask anything in Japanese.', 'The Japanese sentences on the card are fixed and are shown on the screen. Never quote, write, change or translate Japanese sentences for the card.', 'Each fact is the meaning of one sentence on the card, written from the traveller to the staff.', 'Explain what the card asks the staff and how to show it.', 'Never say that a dish or restaurant is safe. Tell them to confirm with the staff, and for allergies to be careful about cross-contact.']],
  safety: ['You summarise official safety information for a traveller in Kobe.', ['If a fact says the information may be out of date or could not be retrieved, say that first.', 'Each warnings fact lists the warnings, then the wards they apply to. Name only those wards for those warnings; do not apply a warning to other wards.', 'Each fact stands alone. Do not attach a date or time from one fact to another fact.', 'Never judge or estimate how dangerous things are. Never say it is safe, that the risk is low, or that there is no problem.', 'Do not add warnings that are not in the facts. Never say there is no danger when information could not be retrieved or may be out of date.', 'End by telling them to follow official announcements and to call 119 or 110 in an emergency.']]
};
function runAi(kind, btn) {
  var out = document.getElementById('ai-out');
  if (!out) return;
  btn.disabled = true;
  out.hidden = false;
  out.textContent = t('kAiLoading', { p: 0 });
  Analytics.track('ai_run', { kind: kind });
  var lead = '';
  aiFacts(kind).then(function (facts) {
    lead = facts.lead || '';
    return GearLLM.ask(P().lang, AI_ROLE[kind][0], AI_ROLE[kind][1], facts, function (text) { out.textContent = text; }, function (p) {
      out.textContent = t('kAiLoading', { p: p });
    });
  }).then(function (text) {
    // 「情報が古い可能性」「取得できない」は、AI が後回しにしたり言いかえたりしたので、コードで先頭に必ず出す（2026-12-16）
    if (lead) text = lead + '\n\n' + text;
    out.textContent = text + '\n\n' + t('kAiCaution');
    btn.disabled = false;
  }).catch(function (e) {
    console.warn('[AI]', e);
    out.textContent = t('kAiFail');
    btn.disabled = false;
  });
}

// ---------- 保存した旅程 ----------
function tripItem(trip, past) {
  var spot = findSpot(trip.spotId);
  var h = hotelById(trip.hotel) || hotelById(spot.hotels[0]);
  var td = parseDate(trip.date);
  var leave = td ? t('leaveAt') + ' ' + formatMinutes(buildPlan(spot, h, td).out.depart) + ' · ' : '';
  return '<li class="trip' + (past ? ' past' : '') + '"><a class="trip-art" href="#/spot/' + spot.id + (past ? '' : '/' + trip.date) + '">' + spotImage(spot) + '</a>' +
    '<a class="trip-body" href="#/spot/' + spot.id + (past ? '' : '/' + trip.date) + '"><span class="trip-date">' + trip.date + '</span>' +
    '<b>' + esc(L(spot.name)) + '</b><span class="muted">' + leave + esc(L(h.short || h.name)) + '</span>' +
    (td && !past ? '<span class="trip-badges">' + dayBadge(spot, td, h) + '</span>' : '') + '</a>' +
    '<button type="button" class="ghost" data-action="remove-trip" data-value="' + trip.id + '">' + t('remove') + '</button></li>';
}
function renderTrips() {
  var all = P().trips.filter(function (trip) { return findSpot(trip.spotId); }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  var today = todayString();
  var trips = all.filter(function (trip) { return trip.date >= today; });
  var past = all.filter(function (trip) { return trip.date < today; }).reverse();   // 終わった旅程（新しい順）
  app.innerHTML =
    header(true) +
    '<main class="wrap narrow">' + aiTabs('trips') +
    '<section class="panel"><h2>' + t('myTrips') + '</h2>' +
    '<p class="muted">' + t('localOnly') + '</p></section>' +
    (trips.length
      ? '<ul class="trips">' + trips.map(function (trip) { return tripItem(trip, false); }).join('') + '</ul>'
      : '<p class="panel muted">' + t('noTrips') + '</p>') +
    (past.length ? '<h3 class="trips-past-title">' + t('kPastTrips') + '</h3><ul class="trips">' + past.map(function (trip) { return tripItem(trip, true); }).join('') + '</ul>' : '') +
    '<div class="grid trip-slots">' + dmoSlot(1) + dmoSlot(2) + '</div>' +
    '</main>';
}

// ---------- 計測レポート（DMO 向けのデモ） ----------
function countBy(events, key) {
  var out = {};
  events.forEach(function (e) { var k = e[key] || '—'; out[k] = (out[k] || 0) + 1; });
  return Object.keys(out).map(function (k) { return { key: k, n: out[k] }; }).sort(function (a, b) { return b.n - a.n; });
}
function table(rows, label) {
  if (!rows.length) return '<p class="muted small">' + t('kReportEmpty') + '</p>';
  var max = rows[0].n;
  return '<table class="rtable"><tbody>' + rows.map(function (r) {
    return '<tr><th>' + esc(label ? label(r.key) : r.key) + '</th><td><span class="rbar" style="width:' + Math.max(4, Math.round(r.n / max * 100)) + '%"></span></td><td class="rn">' + r.n + '</td></tr>';
  }).join('') + '</tbody></table>';
}
function renderReport() {
  var ev = Analytics.events();
  var users = {};
  ev.forEach(function (e) { users[e.uid] = 1; });
  var funnel = ['view_spot', 'save_plan', 'open_directions', 'open_hotel', 'open_place', 'ad_click'];
  var byName = {};
  countBy(ev, 'name').forEach(function (r) { byName[r.key] = r.n; });
  var spotName = function (id) { var s = findSpot(id); return s ? L(s.name) : id; };
  var consent = Analytics.consent();
  app.innerHTML =
    header(true) +
    '<main class="wrap narrow">' +
    '<section class="panel intro"><h1 class="detail-title">' + t('kReportTitle') + '</h1>' +
    '<p class="lead">' + t('kReportLead') + '</p>' +
    '<p class="muted small">' + t(consent === true ? 'kConsentOn' : consent === false ? 'kConsentOff' : 'kConsentUnset') +
    ' · ' + t(Analytics.hasEndpoint() ? 'kEndpointOn' : 'kEndpointOff') + '</p>' +
    '<div class="actions">' +
    (consent === true ? '<button type="button" class="ghost" data-action="consent" data-value="no">' + t('kConsentWithdraw') + '</button>' : '<button type="button" class="ghost" data-action="consent" data-value="yes">' + t('kConsentYes') + '</button>') +
    '<button type="button" class="ghost" data-action="csv">⬇ CSV</button>' +
    '<button type="button" class="ghost" data-action="clear-events">' + t('kClear') + '</button></div></section>' +
    '<section class="panel"><h2>' + t('kFunnel') + '</h2>' +
    '<div class="kpis">' + funnel.map(function (k) { return '<div class="kpi"><b>' + (byName[k] || 0) + '</b><span>' + t('kEv_' + k) + '</span></div>'; }).join('') +
    '<div class="kpi"><b>' + Object.keys(users).length + '</b><span>' + t('kDevices') + '</span></div></div></section>' +
    '<section class="panel"><h2>' + t('kBySpot') + '</h2>' + table(countBy(ev.filter(function (e) { return e.name === 'view_spot'; }), 'spot'), spotName) + '</section>' +
    '<section class="panel"><h2>' + t('kBySource') + '</h2>' +
    '<p class="muted small">' + t('kUtmHelp') + '</p>' + table(countBy(ev, 'src')) + '</section>' +
    '<section class="panel"><h2>' + t('kByHotel') + '</h2>' + table(countBy(ev.filter(function (e) { return e.name === 'open_hotel'; }), 'hotel'), function (id) { return hotelById(id) ? L(hotelById(id).name) : id; }) + '</section>' +
    '<section class="panel"><h2>' + t('kByLang') + '</h2>' + table(countBy(ev, 'lang'), function (code) { var l = LANGS.filter(function (x) { return x.code === code; })[0]; return l ? l.label : code; }) + '</section>' +
    '</main>';
}

function downloadCsv() {
  var blob = new Blob(['﻿' + Analytics.toCsv()], { type: 'text/csv' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'viewfirst-kobe-events.csv';
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

// ---------- プライバシーポリシー・出典 ----------
// 安全情報（気象警報・注意報、地震、暑さ指数、クマ、避難情報）。中身は js/safety.js
// AI の説明は出さない（2026-12-16）：端末の中の小さい AI で試したところ、決まりで禁じても「地震による被害の心配はない」と書いたため。
// 安全情報は公式の情報をそのまま見せる。AI に渡す事実（KobeSafety.facts）と AI_ROLE.safety は、より確かな AI にしたときのために残す
function renderSafety() {
  app.innerHTML = header(true) + '<main class="wrap narrow">' + aiTabs('safety') + '<div id="safety-root"></div>' + footer() + '</main>';
  KobeSafety.render(document.getElementById('safety-root'));
}

// 相談する（決まったルールで答える。中身は js/consult.js）
function renderConsult() {
  app.innerHTML = header(true) + '<main class="wrap narrow chat">' + aiTabs('consult') + Consult.html() + '</main>';
  Consult.mount(render);
}

function renderPrivacy() {
  app.innerHTML = header(true) + '<main class="wrap narrow"><section class="panel intro"><h1 class="detail-title">' + t('kPrivacyTitle') + '</h1>' +
    ['kPv1', 'kPv2', 'kPv3', 'kPv4', 'kPv5'].map(function (k) { return '<h3>' + t(k + 'h') + '</h3><p>' + t(k) + '</p>'; }).join('') +
    '<div class="actions"><button type="button" class="ghost" data-action="consent" data-value="no">' + t('kConsentWithdraw') + '</button></div>' +
    '</section></main>';
}
function renderCredits() {
  var rows = SPOTS.filter(function (s) { return s.photo; }).map(function (s) {
    return '<li><a class="credit-thumb" href="#/spot/' + s.id + '">' + spotImage(s) + '</a><div><b>' + esc(L(s.name)) + '</b>' +
      '<p class="muted">“' + esc(s.photo.title) + '” — ' + photoCredit(s.photo) + '</p></div></li>';
  });
  app.innerHTML = header(true) + '<main class="wrap narrow"><section class="panel intro"><h1 class="detail-title">' + t('creditsTitle') + '</h1>' +
    '<p class="muted">' + t('creditsNote') + '</p><ul class="credits">' + rows.join('') + '</ul></section></main>';
}

// ---------- ルーティング・イベント ----------
// URL の日付が存在しない（2/30 など）・過去のときは今日に戻し、そのことを画面に出す
function setDate(str) {
  var d = parseDate(str);
  if (d && str >= todayString()) { state.date = str; state.dateError = null; }
  else { state.dateError = str; state.date = todayString(); }
}

// 神戸市に警報・特別警報が出ているあいだは、右上の AIアシスタントのボタンと安全情報のタブを赤くする（注意報では赤くしない）
// 情報が取れない・古いときは赤くしない（「警報なし」とも出さない。安全情報のタブに「取得できません」「古い可能性」が出る）
function markSafetyAlert() {
  if (!KobeSafety.level) return;
  KobeSafety.level().then(function (lv) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-safety-nav]'), function (el) {
      el.classList.toggle('alert', !!lv);
      el.classList.toggle('special', lv === 'special');
      if (lv) el.setAttribute('title', t(lv === 'special' ? 'kAlertSpecial' : 'kAlertOn')); else el.removeAttribute('title');
    });
  });
}

function render() {
  if (!P().lang || location.hash === '#/language') { renderLanguage(); return; }
  document.documentElement.lang = currentLang().html;
  document.title = 'ViewFirst ' + t('kCity') + ' — ' + t('kSub');
  var parts = (location.hash.replace(/^#/, '') || '/').split('/');
  if (window.VF_REPORT_ONLY) { renderReport(); return; }   // 関係者向けの計測ページ（report.html）
  if (parts[1] === 'trips' || parts[1] === 'food' || parts[1] === 'safety') { location.replace('#/ai/' + parts[1]); return; }   // 前の URL
  if (parts[1] === 'chat') { location.replace('#/ai/plan'); return; }   // 前の URL
  if (parts[1] === 'ai') {
    var tab = ['consult', 'plan', 'trips', 'food'].indexOf(parts[2]) !== -1 ? parts[2] : 'safety';   // 最初に出すのは安全情報
    if (tab === 'food') renderFood(); else if (tab === 'plan') renderChat(); else if (tab === 'trips') renderTrips(); else if (tab === 'consult') renderConsult(); else renderSafety();
    markSafetyAlert();
    app.insertAdjacentHTML('beforeend', consentBanner());
    if (KobeSafety.notify) KobeSafety.notify(app, tab === 'safety');
    return;
  }
  if (parts[1] === 'spot') renderSpot(decodeURIComponent(parts[2] || ''), parts[3]);
  else if (parts[1] === 'privacy') renderPrivacy();
  else if (parts[1] === 'credits') renderCredits();
  else if (!parts[1]) renderHome();
  else renderNotFound(parts[1]);
  app.insertAdjacentHTML('beforeend', consentBanner());
  if (KobeSafety.notify) KobeSafety.notify(app, false);   // 神戸市に警報が出ていたら画面上部に知らせる（同じ内容は2回知らせない）
  markSafetyAlert();
}

window.addEventListener('hashchange', function () { state.dateError = null; state.lastViewed = null; render(); window.scrollTo(0, 0); });

app.addEventListener('click', function (e) {
  var langBtn = e.target.closest('[data-lang]');
  if (langBtn) {
    Store.update(function (p) { p.lang = langBtn.getAttribute('data-lang'); });
    if (location.hash === '#/language') location.replace(state.returnTo); else render();
    return;
  }
  // 外へ出るリンク（公式サイト・地図・広告枠）の計測
  var tracked = e.target.closest('[data-track]');
  if (tracked) {
    var props = {};
    ['spot', 'hotel', 'place', 'slot'].forEach(function (k) { if (tracked.getAttribute('data-' + k)) props[k] = tracked.getAttribute('data-' + k); });
    var m = location.hash.match(/^#\/spot\/([^/]+)/);
    if (m && !props.spot) props.spot = m[1];
    Analytics.track(tracked.getAttribute('data-track'), props);
    return;
  }
  var el = e.target.closest('[data-action]');
  if (!el) return;
  var action = el.getAttribute('data-action'), value = el.getAttribute('data-value');
  switch (action) {
    case 'lang':
      state.returnTo = location.hash && location.hash !== '#/language' ? location.hash : '#/';
      location.hash = '#/language';
      return;
    case 'consent': Analytics.setConsent(value === 'yes'); break;
    case 'ai-run': runAi(value, el); return;
    case 'quick-date':
      setDate(value);
      var qm = location.hash.match(/^#\/spot\/([^/]+)/);
      if (qm) history.replaceState(null, '', '#/spot/' + qm[1] + '/' + curDate().str);
      Analytics.track('quick_date', {});
      break;
    case 'toggle-more':
      // 描き直さずに開け閉めだけする（予報の欄などを取り直さない）
      var box = document.getElementById(el.getAttribute('aria-controls'));
      if (!box) return;
      box.hidden = !box.hidden;
      el.setAttribute('aria-expanded', String(!box.hidden));
      el.parentNode.classList.toggle('open', !box.hidden);
      (state.more = state.more || {})[value] = !box.hidden;
      return;
    case 'consult-send': Consult.ask((document.getElementById('consult-q') || {}).value, render); return;
    case 'consult-ask': Consult.ask(value, render); return;
    case 'safety-dismiss': KobeSafety.dismiss(app); Analytics.track('safety_alert_close'); return;
    case 'csv': downloadCsv(); return;
    case 'clear-events': Analytics.clear(); break;
    case 'kind': state.chat.kind = value; state.chat.step = 1; break;
    case 'date-ok': state.chat.step = 2; break;
    case 'time': state.chat.time = value; state.chat.step = 3; break;
    case 'party-ok': state.chat.step = 4; Analytics.track('chat_done', { kind: state.chat.kind }); break;
    case 'restart': state.chat = { step: 0, kind: null, time: null, pick: null }; break;
    case 'plan-pick': state.chat.pick = value; Analytics.track('plan_pick', { spot: value }); break;
    case 'plan-other': state.chat.pick = null; break;
    case 'browse': Store.update(function (p) { p.browse = value; p.category = 'all'; }); break;
    case 'category': Store.update(function (p) { p.category = value; }); break;
    case 'hotel':
      var hv = value.split(':');
      state.hotel[hv[0]] = hv[1];
      Analytics.track('pick_hotel', { spot: hv[0], hotel: hv[1] });
      break;
    case 'party':
      var kv = value.split(':');
      Store.update(function (p) {
        var min = kv[0] === 'adults' ? 1 : 0;
        p.party[kv[0]] = Math.max(min, Math.min(20, p.party[kv[0]] + Number(kv[1])));
      });
      break;
    case 'diet': Store.update(function (p) { toggle(p.diet, value); }); break;
    case 'allergy': Store.update(function (p) { toggle(p.allergies, +value); }); break;
    case 'save':
      var d = curDate().str, id = tripId(value, d);
      var spot = findSpot(value);
      if (isSaved(value, d)) {
        Store.update(function (p) { p.trips = p.trips.filter(function (trip) { return trip.id !== id; }); });
      } else {
        Store.update(function (p) { p.trips.push({ id: id, spotId: value, date: d, hotel: spotHotel(spot).id, savedAt: new Date().toISOString() }); });
        Analytics.track('save_plan', { spot: value, hotel: spotHotel(spot).id });
      }
      break;
    case 'remove-trip': Store.update(function (p) { p.trips = p.trips.filter(function (trip) { return trip.id !== value; }); }); break;
  }
  render();
});

app.addEventListener('change', function (e) {
  if (e.target.id === 'in-season-only') {
    Store.update(function (p) { p.inSeasonOnly = e.target.checked; });
    render();
    return;
  }
  if (e.target.id === 'bf-need') {
    Store.update(function (p) { p.bfNeed = e.target.checked; });
    Analytics.track('bf_toggle', { on: e.target.checked });
    render();
    return;
  }
  if (e.target.id === 'now-only') {
    Store.update(function (p) { p.nowOnly = e.target.checked; });
    Analytics.track('now_filter', { on: e.target.checked });
    render();
    return;
  }
  if (e.target.id === 'date' && e.target.value) {
    setDate(e.target.value);
    var m = location.hash.match(/^#\/spot\/([^/]+)/);
    if (m) history.replaceState(null, '', '#/spot/' + m[1] + '/' + curDate().str);
    if (!location.hash.match(/ai\/plan/)) render();
  }
});

function toggle(list, value) {
  var i = list.indexOf(value);
  if (i === -1) list.push(value); else list.splice(i, 1);
}

render();

// 「今の時間に合わせる」をオンにして一覧を開いているあいだは、1分ごとに時刻を確かめ、見られる景色が変わったら描き直す
setInterval(function () {
  if (!P().nowOnly || !state.now || document.visibilityState !== 'visible') return;
  var parts = (location.hash.replace(/^#/, '') || '/').split('/');
  if (parts[1] && parts[1] !== '') return;
  var before = JSON.stringify(state.now.res);
  var y = window.scrollY;
  nowFilter();
  if (JSON.stringify(state.now.res) !== before) { render(); window.scrollTo(0, y); }
}, 60 * 1000);

// 開いているあいだは10分ごとに安全情報を読み直し、新しい警報が出たら画面上部に知らせる（定期実行が data/safety.json を書く間隔に合わせる）
setInterval(function () {
  if (window.VF_REPORT_ONLY || !P().lang || !KobeSafety.notify || document.visibilityState !== 'visible') return;
  KobeSafety.notify(app, /^#\/ai\/safety/.test(location.hash));
  markSafetyAlert();
}, 10 * 60 * 1000);
