// 画面の描画とルーティング
var ALLERGY_SENTENCE = {
  ja: '私は{list}のアレルギーがあります。この料理に入っていますか？',
  meaning: {
    en: 'I am allergic to {list}. Is it in this dish?',
    ko: '저는 {list} 알레르기가 있습니다. 이 요리에 들어 있나요?',
    zh: '我對{list}過敏。這道菜裡有嗎？',
    ja: '私は{list}のアレルギーがあります。この料理に入っていますか？'
  }
};

var PHOTO_CREDIT = {
  title: 'Sea of clouds from Mount Karamstsu',
  page: 'https://commons.wikimedia.org/wiki/File:Sea_of_clouds_from_Mount_Karamstsu.jpg',
  author: 'Alpsdake',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
};

var TAXI_SEATS = 4;

// 景色の種類（一覧の分類と対話の選択肢で使う）
var KINDS = ['clouds', 'sea', 'night', 'onsen', 'nature', 'history', 'flowers', 'snow'];

// 端末をまたいで残す記録は Store、画面の一時的な状態は state に置く
var state = {
  date: todayString(),
  chat: { step: 0, kind: null, region: 'any', time: null },
  returnTo: '#/' // 言語選択の後に戻る画面
};

var app = document.getElementById('app');

// ---------- 共通 ----------
function P() { return Store.get(); }

function todayString() {
  var d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}
function pad(n) { return (n < 10 ? '0' : '') + n; }
function dateParts(str) {
  var p = str.split('-');
  return { y: +p[0], m: +p[1], d: +p[2] };
}

function L(obj) { return obj[P().lang] || obj.en; }
function t(key, vars) {
  var s = L(STRINGS[key]);
  if (vars) Object.keys(vars).forEach(function (k) { s = s.replace('{' + k + '}', vars[k]); });
  return s;
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function mapsSearch(query) {
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
}
function mapsDirections(dest) {
  return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(dest) + '&travelmode=transit';
}
function findSpot(id) { return SPOTS.filter(function (s) { return s.id === id; })[0]; }
function currentLang() { return LANGS.filter(function (l) { return l.code === P().lang; })[0]; }

function inSeason(spot, month) { return spot.best.indexOf(month) !== -1; }
function hasKids() { return P().party.children > 0; }
function partySize() { return P().party.adults + P().party.children; }
function tripId(spotId, date) { return spotId + '_' + date; }
function isSaved(spotId, date) {
  return P().trips.some(function (trip) { return trip.id === tripId(spotId, date); });
}

// ---------- 逆算ロジック ----------
function computePlan(spot, dateStr) {
  var p = dateParts(dateStr);
  var sun = sunTimes(p.y, p.m, p.d, spot.lat, spot.lng);
  var ref = null, refKey = null;
  if (spot.timing.ref === 'sunrise') { ref = sun.rise; refKey = 'sunrise'; }
  else if (spot.timing.ref === 'sunset') { ref = sun.set; refKey = 'sunset'; }
  var target = spot.timing.ref === 'fixed' ? spot.timing.at : ref + spot.timing.offset;
  return {
    month: p.m,
    ref: ref,
    refKey: refKey,
    target: target,
    stays: spot.stays.map(function (s) {
      var depart = target - s.mins;
      return { stay: s, depart: depart, early: depart < 5 * 60 };
    })
  };
}

// 子連れのときの注意（avoid は計画画面の上部、それ以外は注意事項に入れる）
function kidsBadge(spot) {
  if (!hasKids() || !spot.kids || spot.kids.level === 'ok') return '';
  var avoid = spot.kids.level === 'avoid';
  return '<span class="badge ' + (avoid ? 'danger' : 'caution') + '">' + t(avoid ? 'kidsAvoid' : 'kidsCaution') + '</span>';
}

// ---------- 部品 ----------
function header(showBack) {
  return (
    '<header class="bar">' +
    (showBack ? '<a class="back" href="#/">' + t('back') + '</a>'
      : '<a class="brand" href="#/"><span class="logo">' + esc(t('appName')) + '</span><span class="sub">' + esc(t('appSub')) + '</span></a>') +
    headerAd() +
    '<nav>' +
    navLink('#/ai/trips', '🤖', t('aiNav')) +
    '<button class="langbtn" type="button" data-action="lang" aria-label="' + t('langButton') + '">🌐 ' + esc(currentLang().short) + '</button>' +
    '</nav></header>'
  );
}

// ---------- デモ広告 ----------
var AD_URL = 'https://kdt26aie40012-byte.github.io/ViewFirst/';
var KOBE_URL = 'https://kdt26aie40012-byte.github.io/ViewFirst/kobe/'; // ヘッダーの広告は神戸版へ
// 全国版の景色のうち、神戸版でくわしく計画できるもの（全国版の id → 神戸版の id）
var KOBE_SPOTS = { kikuseidai: 'kobe-maya', meriken: 'kobe-meriken', nunobiki: 'kobe-nunobiki-falls', kitano: 'kobe-kitano', arima: 'kobe-arima' };
function kobePanel(spot) {
  var id = KOBE_SPOTS[spot.id];
  if (!id) return '';
  return '<section class="panel kobe-link"><h2>' + esc(t('kobePlanTitle')) + '</h2><p class="muted">' + esc(t('kobePlanBody')) + '</p>' +
    '<div class="actions"><a class="primary" href="kobe/#/spot/' + id + '/' + state.date + '">' + esc(t('kobePlanCta')) + ' →</a></div></section>';
}
var AD_EVERY = 5; // 景色カード5枚ごとに広告を1枚はさむ

// 広告の夕暮れの湖と山のイラスト（ViewFirst 広告.html と同じ絵）
var AD_SCENE =
  '<svg viewBox="0 0 1080 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
  '<defs><linearGradient id="ad-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0F1C28"/><stop offset="0.45" stop-color="#2B3F55"/><stop offset="0.78" stop-color="#C98B5E"/><stop offset="1" stop-color="#F2B872"/></linearGradient>' +
  '<linearGradient id="ad-lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A4C5E"/><stop offset="1" stop-color="#0F1C28"/></linearGradient></defs>' +
  '<rect width="1080" height="560" fill="url(#ad-sky)"/>' +
  '<circle cx="700" cy="470" r="70" fill="#FFE3B3" opacity="0.95"/><circle cx="700" cy="470" r="120" fill="#FFE3B3" opacity="0.15"/>' +
  '<path d="M0 470 L120 400 L230 440 L360 330 L470 420 L560 380 L690 450 L820 360 L940 420 L1080 380 L1080 560 L0 560 Z" fill="#6F7F92" opacity="0.75"/>' +
  '<path d="M0 520 L90 470 L200 500 L300 420 L380 380 L430 400 L520 470 L640 500 L760 450 L880 480 L1000 430 L1080 460 L1080 560 L0 560 Z" fill="#33475B"/>' +
  '<path d="M380 380 L405 395 L392 402 L410 418 L370 400 L355 392 Z" fill="#F4EFE6" opacity="0.85"/>' +
  '<rect y="560" width="1080" height="220" fill="url(#ad-lake)"/>' +
  '<rect x="640" y="580" width="120" height="4" rx="2" fill="#FFE3B3" opacity="0.6"/><rect x="610" y="606" width="180" height="3" rx="1.5" fill="#FFE3B3" opacity="0.35"/>' +
  '<rect x="660" y="632" width="80" height="3" rx="1.5" fill="#FFE3B3" opacity="0.25"/><rect x="590" y="660" width="220" height="2" rx="1" fill="#FFE3B3" opacity="0.15"/>' +
  '</svg>';

// ヘッダー（ロゴと「保存した旅程」の間）に置く横長の広告
function headerAd() {
  return (
    '<a class="ad-bar" href="' + KOBE_URL + '" target="_blank" rel="noopener sponsored" aria-label="' + esc(t('adLabel') + ': ' + t('adKobeHeadline')) + '">' +
    '<span class="ad-thumb">' + AD_SCENE + '</span>' +
    '<span class="ad-tag">' + t('adLabel') + '</span>' +
    '<span class="ad-text">' + esc(t('adKobeHeadline')) + '</span>' +
    '<span class="ad-cta">' + esc(t('adKobeCta')) + ' →</span>' +
    '</a>'
  );
}

// 景色カードと同じ大きさの広告カード
function adCard() {
  return (
    '<a class="card ad-card" href="' + AD_URL + '" target="_blank" rel="noopener sponsored">' +
    '<div class="art">' + AD_SCENE +
    '<div class="badges"><span class="badge ad-badge">' + t('adLabel') + '</span></div>' +
    '<span class="ad-brand">ViewFirst</span></div>' +
    '<div class="card-body ad-body"><div class="ad-copy">' +
    '<h3>' + esc(t('adHeadline')) + '</h3>' +
    '<p class="ad-lead">' + esc(t('adLead')) + '</p>' +
    '<span class="ad-cta">' + esc(t('adCta')) + ' →</span></div>' +
    '<img class="ad-qr" src="assets/ad-qr.png" alt="' + esc(t('adQr')) + '" width="80" height="80" loading="lazy">' +
    '</div></a>'
  );
}

// おすすめした景色の公式サイト（観光協会・施設）の広告カード
function siteAdCard(spot) {
  var o = spot.official;
  var host = o.url.replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/^www\./, '');
  return (
    '<a class="card ad-card site-ad" href="' + esc(o.url) + '" target="_blank" rel="noopener sponsored">' +
    '<div class="art">' + spotImage(spot) +
    '<div class="badges"><span class="badge ad-badge">' + t('adLabel') + '</span></div></div>' +
    '<div class="card-body ad-body"><div class="ad-copy">' +
    '<p class="ad-site">' + esc(L(o.name)) + '</p>' +
    '<h3>' + esc(t('adSiteHeadline', { name: L(spot.name) })) + '</h3>' +
    '<p class="ad-lead">' + esc(t('adSiteLead')) + '</p>' +
    '<span class="ad-cta">' + esc(t('adSiteCta')) + ' ↗</span>' +
    '<p class="ad-host">' + esc(host) + '</p>' +
    '<p class="ad-host">' + esc(t('adDemoNote')) + '</p></div>' +
    '</div></a>'
  );
}

// 保存した旅程の画面の広告（旅行中に開く画面なので、体験予約と交通パス）
var TRIP_ADS = [
  { key: 'Exp', icon: '🎟', url: 'https://www.japan.travel/en/things-to-do/' },
  { key: 'Pass', icon: '🚄', url: 'https://japanrailpass.net/' }
];

function tripAds() {
  return '<section class="trip-ads">' + TRIP_ADS.map(function (o) {
    var host = o.url.replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/^www\./, '');
    return '<a class="trip-ad" href="' + o.url + '" target="_blank" rel="noopener sponsored">' +
      '<span class="trip-ad-icon" aria-hidden="true">' + o.icon + '</span>' +
      '<span class="trip-ad-copy"><span class="ad-tag">' + t('adLabel') + '</span>' +
      '<b>' + esc(t('adTrip' + o.key + 'Headline')) + '</b>' +
      '<span class="ad-lead">' + esc(t('adTrip' + o.key + 'Lead')) + '</span>' +
      '<span class="trip-ad-foot"><span class="ad-cta">' + esc(t('adTrip' + o.key + 'Cta')) + ' ↗</span><span class="ad-host">' + esc(host) + '</span></span>' +
      '<span class="ad-host">' + esc(t('adDemoNote')) + '</span>' +
      '</span></a>';
  }).join('') + '</section>';
}

// 景色の並びに AD_EVERY 枚ごとに広告をはさむ
// 広告には直前の AD_EVERY 枚の景色の公式サイトを使い、同じサイトは一覧の中で繰り返さない
// 公式サイトのある景色がなければ ViewFirst の広告にする
function withAds(spots, render) {
  var out = [];
  var used = {};
  spots.forEach(function (spot, i) {
    out.push(render(spot, i));
    if ((i + 1) % AD_EVERY !== 0) return;
    var nth = (i + 1) / AD_EVERY;
    var recent = spots.slice(i + 1 - AD_EVERY, i + 1).filter(function (s) { return s.official && !used[s.official.url]; });
    var pick = recent.length ? recent[nth % recent.length] : null;
    if (pick) used[pick.official.url] = true;
    out.push(pick ? siteAdCard(pick) : adCard());
  });
  return out.join('');
}

function navLink(href, icon, label) {
  return '<a class="navbtn" href="' + href + '" aria-label="' + esc(label) + '"><span class="ic" aria-hidden="true">' + icon + '</span><span class="lbl">' + esc(label) + '</span></a>';
}

function footer() {
  return (
    '<footer class="foot"><p>' + t('demoNote') + '</p>' +
    '<p><a href="#/credits">' + t('creditsTitle') + '</a> · <a href="kobe/">' + t('kobeEdition') + '</a></p></footer>'
  );
}

function dateField() {
  return (
    '<label class="datefield">' + t('travelDate') +
    '<input type="date" id="date" value="' + state.date + '" min="' + todayString() + '"></label>'
  );
}

function partyField() {
  var party = P().party;
  return (
    '<div class="party" role="group" aria-label="' + esc(t('partyTitle')) + '">' +
    stepper('adults', party.adults) + stepper('children', party.children) + '</div>'
  );
}

function stepper(key, value) {
  return (
    '<div class="stepper"><span>' + t(key) + '</span>' +
    '<button type="button" data-action="party" data-value="' + key + ':-1" aria-label="' + esc(t(key) + ' ' + t('decrease')) + '">−</button>' +
    '<b aria-live="polite">' + value + '</b>' +
    '<button type="button" data-action="party" data-value="' + key + ':1" aria-label="' + esc(t(key) + ' ' + t('increase')) + '">+</button></div>'
  );
}

// 実写の写真。読み込めないときは下に敷いたイラストが見える
function spotImage(spot) {
  var label = esc(L(spot.name));
  return sceneSvg(spot.scene, label) +
    (spot.photo ? '<img class="photo" src="' + esc(spot.photo.file) + '" alt="' + label + '" loading="lazy" decoding="async" onerror="this.remove()">' : '');
}

function photoCredit(photo) {
  return '<a href="' + esc(photo.page) + '" target="_blank" rel="noopener">' + esc(photo.author) + '</a>' +
    (photo.licenseUrl ? ', <a href="' + esc(photo.licenseUrl) + '" target="_blank" rel="noopener">' + esc(photo.license) + '</a>' : ', ' + esc(photo.license)) +
    ' / Wikimedia Commons';
}

function spotPlace(spot) { return esc(L(spot.pref)) + ' · ' + esc(L(spot.area)); }

function spotCard(spot, reasons) {
  var month = dateParts(state.date).m;
  var ok = inSeason(spot, month);
  return (
    '<a class="card" href="#/spot/' + spot.id + '">' +
    '<div class="art">' + spotImage(spot) +
    '<div class="badges"><span class="badge ' + (ok ? 'on' : 'off') + '">' + t(ok ? 'inSeason' : 'offSeason') + '</span>' + kidsBadge(spot) + nowBadge(spot) + '</div></div>' +
    '<div class="card-body"><p class="area">' + spotPlace(spot) + ' · ' + t('time_' + spot.time) + '</p>' +
    '<h3>' + esc(L(spot.name)) + '</h3>' +
    (reasons && reasons.length ? '<ul class="reasons">' + reasons.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul>' : '') +
    '</div></a>'
  );
}

// ---------- 画面 ----------
function renderLanguage() {
  app.innerHTML =
    '<div class="lang-screen">' +
    '<h1 class="lang-title">ViewFirst<span class="lang-sub">Japan</span></h1>' +
    '<p class="lang-prompt">Choose your language · 언어 선택 · 選擇語言 · 言語を選択</p>' +
    '<div class="lang-list">' +
    LANGS.map(function (l) {
      return '<button type="button" class="lang-option' + (l.code === P().lang ? ' current' : '') + '" data-lang="' + l.code + '" lang="' + l.html + '">' + l.label + '</button>';
    }).join('') +
    '</div>' +
    '<p class="lang-credit">Photo: <a href="' + PHOTO_CREDIT.page + '" target="_blank" rel="noopener">' + PHOTO_CREDIT.author + '</a>, ' + PHOTO_CREDIT.license + '</p>' +
    '</div>';
}

// ---------- 一覧の分類（季節・景色の種類） ----------
var SEASONS = [
  { id: 'spring', months: [3, 4, 5] },
  { id: 'summer', months: [6, 7, 8] },
  { id: 'autumn', months: [9, 10, 11] },
  { id: 'winter', months: [12, 1, 2] },
  { id: 'allyear', months: [] }
];

// 見頃の月から季節を決める（一年中楽しめる景色は「通年」）
function spotSeasons(spot) {
  if (spot.best.length === 12) return ['allyear'];
  return SEASONS.filter(function (se) {
    return se.months.some(function (m) { return spot.best.indexOf(m) !== -1; });
  }).map(function (se) { return se.id; });
}

var TIMES = ['dawn', 'day', 'evening'];
var BROWSE_MODES = ['season', 'kind', 'time'];
function browseState() {
  var p = P();
  var mode = BROWSE_MODES.indexOf(p.browse) !== -1 ? p.browse : 'season';
  var ids = mode === 'kind' ? KINDS : mode === 'time' ? TIMES : SEASONS.map(function (se) { return se.id; });
  return { mode: mode, category: ids.indexOf(p.category) !== -1 ? p.category : 'all', ids: ids, inSeasonOnly: !!p.inSeasonOnly, nowOnly: !!p.nowOnly };
}

function inCategory(spot, b) {
  if (b.category === 'all') return true;
  if (b.mode === 'kind') return spot.kinds.indexOf(b.category) !== -1;
  if (b.mode === 'time') return spot.time === b.category;
  return spotSeasons(spot).indexOf(b.category) !== -1;
}

// ---------- 今の時間に合わせる ----------
// 日本時間のいま（旅行者の端末が海外の時刻でも、日本の時刻で考える）
function nowJST() {
  var d = new Date(Date.now() + 9 * 3600 * 1000);
  return { str: d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate()), min: d.getUTCHours() * 60 + d.getUTCMinutes() };
}
function pad2(n) { return (n < 10 ? '0' : '') + n; }

// いちばん近い宿エリアから今出て、その景色の時間帯に間に合うか（全国版は運行時刻のデータが無いので目安）
//  夜明けの景色：日の出の60分前〜90分後 / 日中：日の出（早くても8時）〜日没（遅くても17時。多くの施設が閉まる）
//  夕方〜夜：日没30分前〜（日没か目標の遅いほう）の150分後
//  着いてから20分以上見られ、時間帯が始まるまで60分以上待たず、今月が見頃の月に入っているものを残す
function nowPlanNational(spot, dateStr, now) {
  var p = dateParts(dateStr), sun = sunTimes(p.y, p.m, p.d, spot.lat, spot.lng);
  var plan = computePlan(spot, dateStr);
  var start, end;
  if (spot.time === 'dawn') { start = sun.rise - 60; end = sun.rise + 90; }
  else if (spot.time === 'day') { start = Math.max(sun.rise, 8 * 60); end = Math.min(sun.set, 17 * 60); }
  else { start = sun.set - 30; end = Math.max(sun.set, plan.target) + 150; }
  var mins = Math.min.apply(null, spot.stays.map(function (s) { return s.mins; }));
  var arrive = now + mins;
  // 全国版は運行・営業のデータが無いので、見頃の月でない景色（冬のラベンダー畑・冬期閉鎖の知床五湖など）は「見られない」とする
  var ok = inSeason(spot, p.m) && Math.max(arrive, start) + 20 <= end && start - arrive <= 60;
  return { ok: ok, arrive: arrive, start: start, end: end, wait: Math.max(0, start - arrive) };
}
function nowFilter() {
  var now = nowJST(), res = {};
  state.date = now.str;
  SPOTS.forEach(function (s) { res[s.id] = nowPlanNational(s, now.str, now.min); });
  state.now = { at: now.min, res: res };
  return res;
}
function nowBadge(spot) {
  var r = state.now && state.now.res[spot.id];
  if (!r || !r.ok) return '';
  return '<span class="badge now">🕒 ' + esc(t(r.wait > 0 ? 'nowWait' : 'nowBadge', { a: formatMinutes(r.arrive), s: formatMinutes(r.start), e: formatMinutes(r.end) })) + '</span>';
}

function renderHome() {
  var b = browseState();
  var nowRes = b.nowOnly ? nowFilter() : null;
  if (!b.nowOnly) state.now = null;
  var month = dateParts(state.date).m;
  var pool = SPOTS.filter(function (s) { return (!b.inSeasonOnly || inSeason(s, month)) && (!nowRes || nowRes[s.id].ok); });
  // 見頃の景色を先に並べる（今の時間に合わせるときは、すぐ見られる景色 → 早く終わる景色の順）
  var list = pool.filter(function (s) { return inCategory(s, b); }).sort(function (x, y) {
    if (nowRes) return (nowRes[x.id].wait - nowRes[y.id].wait) || (nowRes[x.id].end - nowRes[y.id].end);
    return (inSeason(y, month) ? 1 : 0) - (inSeason(x, month) ? 1 : 0);
  });
  var label = function (id) { return id === 'all' ? t('allViews') : t({ kind: 'kind_', time: 'time_', season: 'season_' }[b.mode] + id); };
  app.innerHTML =
    header(false) +
    '<main class="wrap">' +
    '<section class="hero"><p class="region">' + t('regionTitle') + '</p>' +
    '<h1>' + esc(t('tagline')) + '</h1>' +
    '<a class="primary" href="#/chat">💬 ' + t('startChat') + '</a></section>' +
    '<section class="panel settings">' + dateField() + partyField() +
    '<label class="switch"><input type="checkbox" id="in-season-only"' + (b.inSeasonOnly ? ' checked' : '') + '><span>' + t('inSeasonOnly') + '</span></label>' +
    '<label class="switch"><input type="checkbox" id="now-only"' + (b.nowOnly ? ' checked' : '') + '><span>' + t('nowOnly') + '</span></label>' +
    (b.nowOnly ? '<p class="muted small now-note">🕒 ' + esc(t('nowNote', { t: formatMinutes(state.now.at), d: state.date.slice(5).replace('-', '/') })) + '</p>' : '') +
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
    (list.length
      ? '<div class="grid">' + withAds(list, function (s) { return spotCard(s); }) + '</div>'
      : '<p class="panel muted">' + t(b.nowOnly ? 'nowNone' : 'noMatches') + '</p>') +
    footer() +
    '</main>';
}

function renderSpot(id, date) {
  var spot = findSpot(id);
  if (!spot) { location.hash = '#/'; return; }
  if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) state.date = date;
  var plan = computePlan(spot, state.date);
  var ok = inSeason(spot, plan.month);
  var kids = hasKids();
  var early = plan.stays.some(function (s) { return s.early; });

  var warnings = [];
  if (kids && spot.kids && spot.kids.note && spot.kids.level !== 'avoid') warnings.push(L(spot.kids.note));
  if (kids && GearEngine.kidsMountain(spot.id)) warnings.push(L(GEAR_TEXT.n_kids_mountain));
  if (early) warnings.push(t(kids ? 'kidsEarly' : 'earlyWarn'));
  if (partySize() > TAXI_SEATS && spot.stays.some(function (s) { return s.mode === 'taxi'; })) warnings.push(t('bigGroup', { n: partySize() }));
  if (!ok) warnings.push(t('offSeasonWarn'));
  warnings = warnings.concat(spot.warnings.map(L));

  var foods = spot.foods.filter(function (f) { return !(kids && f.alcohol); });
  var foodQuery = spot.foodArea + (kids ? ' ファミリーレストラン 子連れ' : ' 飲食店');
  var saved = isSaved(spot.id, state.date);

  app.innerHTML =
    header(true) +
    '<main class="wrap narrow">' +
    '<section class="panel intro">' +
    '<figure class="detail-art">' + spotImage(spot) + '</figure>' +
    (spot.photo ? '<p class="credit">' + t('photoBy') + ': ' + photoCredit(spot.photo) + '</p>' : '') +
    '<p class="area">' + esc(L(REGIONS.filter(function (r) { return r.id === spot.region; })[0].name)) + ' · ' + spotPlace(spot) + '</p>' +
    '<h1 class="detail-title">' + esc(L(spot.name)) + '</h1>' +
    '<p class="lead">' + esc(L(spot.summary)) + '</p>' +
    '<p class="season"><span class="badge ' + (ok ? 'on' : 'off') + '">' + t(ok ? 'inSeason' : 'offSeason') + '</span> ' +
    t('bestSeason') + ': ' + esc(L(spot.bestText)) + '</p>' +
    '</section>' +

    (kids && spot.kids && spot.kids.level === 'avoid'
      ? '<section class="panel danger"><h2>⚠ ' + t('kidsAvoid') + '</h2><p>' + esc(L(spot.kids.note)) + '</p></section>' : '') +

    '<section class="panel">' +
    '<h2>' + t('planTitle') + '</h2>' +
    '<div class="settings inline">' + dateField() + partyField() + '</div>' +
    '<ol class="timeline">' + timelineItems(spot, plan) + '</ol>' +
    '<div class="actions">' +
    '<a class="primary" href="' + mapsDirections(spot.dest) + '" target="_blank" rel="noopener">🧭 ' + t('directions') + '</a>' +
    '<button type="button" class="ghost' + (saved ? ' saved' : '') + '" data-action="save" data-value="' + spot.id + '" aria-pressed="' + saved + '">' + t(saved ? 'savedTrip' : 'saveTrip') + '</button>' +
    '</div></section>' +
    kobePanel(spot) +

    '<section class="panel"><h2>' + t('staysTitle') + '</h2><ul class="list">' +
    plan.stays.map(function (s) {
      return '<li><div><b>' + esc(L(s.stay.name)) + '</b><p class="muted">' +
        t('approx', { n: s.stay.mins, mode: t('mode_' + s.stay.mode) }) + ' · ' + t('leaveAt') + ' ' + formatMinutes(s.depart) + '</p></div>' +
        '<a class="ghost" href="' + mapsSearch(s.stay.query) + '" target="_blank" rel="noopener">' + t('searchStays') + '</a></li>';
    }).join('') +
    '</ul></section>' +

    '<section class="panel"><h2>' + t('foodTitle') + '</h2><ul class="list">' +
    foods.map(function (f) {
      var fresh = f.months.indexOf(plan.month) !== -1;
      return '<li><div><b>' + esc(L(f.name)) + '</b> ' +
        (f.months.length < 12 ? '<span class="badge ' + (fresh ? 'on' : 'off') + '">' + t(fresh ? 'inSeason' : 'offSeason') + '</span>' : '') +
        '<p class="muted">' + esc(L(f.desc)) + '</p></div></li>';
    }).join('') +
    '</ul>' +
    (kids ? '<p class="note kids">👨‍👩‍👧 ' + t('kidsFoodNote') + '</p>' : '') +
    '<p class="muted small">' + t('openNote') + '</p>' +
    '<div class="actions"><a class="ghost" href="' + mapsSearch(foodQuery) + '" target="_blank" rel="noopener">🍽 ' + t('findFood') + '</a>' +
    '<a class="ghost" href="#/ai/food">🪪 ' + t('dietTitle') + '</a></div>' +
    '</section>' +

    GearPanel.html(P().lang) +

    '<section class="panel warn"><h2>⚠ ' + t('safety') + '</h2><ul>' +
    warnings.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') +
    '</ul></section>' +
    footer() +
    '</main>';
  // 服装・装備の欄（gear/）。旅行日の予報は見る人が入れる
  GearPanel.mount({ spot: spot, lang: P().lang, date: state.date, today: todayString(), kids: kids, kobe: false,
    visit: { from: plan.target - 30, to: plan.target + 90 } });   // 見る時間帯（目安）の予報で考える
}

// 出発・到着・日の出/日没を時刻順に並べる（到着が日没の後になる景色でも順番が逆転しない）
// 同じ時刻なら 出発 → 日の出/日没 → 到着 の順
function timelineItems(spot, plan) {
  var items = plan.stays.map(function (s) {
    return { at: s.depart, order: 0, html: '<li><span class="time">' + formatMinutes(s.depart) + '</span>' +
      '<div><b>' + t('leaveAt') + ' — ' + esc(L(s.stay.name)) + '</b>' +
      '<p class="muted">' + t('approx', { n: s.stay.mins, mode: t('mode_' + s.stay.mode) }) + '</p></div></li>' };
  });
  items.push({ at: plan.target, order: 2, html: '<li class="tl-target"><span class="time">' + formatMinutes(plan.target) + '</span>' +
    '<div><b>' + t('beThere') + '</b><p class="muted">' + t('viewpoint') + ': ' + esc(L(spot.viewpoint)) + '</p></div></li>' });
  if (plan.refKey) {
    items.push({ at: plan.ref, order: 1, html: '<li class="tl-sun"><span class="time">' + formatMinutes(plan.ref) + '</span><div><b>' +
      (plan.refKey === 'sunrise' ? '☀ ' : '🌇 ') + t(plan.refKey) + '</b></div></li>' });
  }
  return items.sort(function (a, b) { return a.at - b.at || a.order - b.order; }).map(function (i) { return i.html; }).join('');
}

// 対話は「好み → 地方 → 旅行日 → 時間帯 → 人数 → 結果」の順に進む

function renderChat() {
  var c = state.chat;
  var html = header(true) + '<main class="wrap narrow chat">';
  var steps = [
    {
      ask: t('chatHello'),
      input: function () { return choices(KINDS.map(function (k) { return { value: k, label: t('kind_' + k), action: 'kind' }; })); },
      answer: function () { return t('kind_' + c.kind); }
    },
    {
      ask: t('chatWhere'),
      input: function () {
        return choices([{ value: 'any', label: t('anywhere'), action: 'where' }].concat(REGIONS.map(function (r) {
          return { value: r.id, label: L(r.name), action: 'where' };
        })));
      },
      answer: function () {
        return c.region === 'any' ? t('anywhere') : L(REGIONS.filter(function (r) { return r.id === c.region; })[0].name);
      }
    },
    {
      ask: t('chatWhen'),
      input: function () { return '<div class="choices">' + dateField() + '<button type="button" class="chip" data-action="date-ok">' + t('useDate') + '</button></div>'; },
      answer: function () { return state.date; }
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
    html += bot(t(result.fallback ? 'chatNoMatch' : 'chatResult'));
    html += '<div class="grid">' + withAds(result.items.map(function (r) { return r.spot; }), function (s, i) { return spotCard(s, result.items[i].reasons); }) + '</div>';
    html += '<button type="button" class="ghost" data-action="restart">↺ ' + t('restart') + '</button>';
  }
  app.innerHTML = html + '</main>';
  window.scrollTo(0, document.body.scrollHeight);
}

function bot(text) { return '<p class="bubble bot">' + esc(text) + '</p>'; }
function me(text) { return '<p class="bubble me">' + esc(text) + '</p>'; }
function choices(items) {
  return '<div class="choices">' + items.map(function (i) {
    return '<button type="button" class="chip" data-action="' + i.action + '" data-value="' + i.value + '">' + esc(i.label) + '</button>';
  }).join('') + '</div>';
}

// 好み・見頃・時間帯・子連れの可否で点数をつけ、上位3件を返す
// 子連れのときは「子連れには不向き」の景色を候補から外す
// 地方を選んだときはその地方から選び、合う景色がなければ全国から選ぶ
function rankSpots() {
  var c = state.chat, month = dateParts(state.date).m, kids = hasKids();
  var safe = SPOTS.filter(function (spot) { return !(kids && spot.kids && spot.kids.level === 'avoid'); });
  var pool = c.region === 'any' ? safe : safe.filter(function (spot) { return spot.region === c.region; });
  var fallback = pool.length === 0;
  if (fallback) pool = safe;
  var items = pool.map(function (spot) {
    var reasons = [], score = 0;
    if (spot.kinds.indexOf(c.kind) !== -1) { score += 3; reasons.push(t('reasonKind')); }
    if (inSeason(spot, month)) { score += 2; reasons.push(t('reasonSeason')); }
    if (c.time === 'any' || spot.time === c.time) { score += 1; if (c.time !== 'any') reasons.push(t('reasonTime')); }
    if (kids) {
      if (spot.kids && spot.kids.level === 'caution') score -= 1;
      else reasons.push(t('reasonKids'));
    }
    return { spot: spot, score: score, reasons: reasons };
  }).sort(function (a, b) { return b.score - a.score; }).slice(0, 3);
  return { items: items, fallback: fallback };
}

// 店員さんに見せる文（日本語）と、旅行者の言語での意味
function staffCards() {
  var diet = P().diet, allergies = P().allergies;
  var langNames = allergies.map(function (i) { return L(ALLERGENS[i]); });
  var jaNames = allergies.map(function (i) { return ALLERGENS[i].ja; });
  var cards = DIET_ITEMS.filter(function (d) { return diet.indexOf(d.id) !== -1; }).map(function (d) {
    return { ja: d.ja, meaning: L(d.meaning) };
  });
  if (jaNames.length) {
    cards.push({
      ja: ALLERGY_SENTENCE.ja.replace('{list}', jaNames.join('・')),
      meaning: L(ALLERGY_SENTENCE.meaning).replace('{list}', langNames.join({ ja: '・', zh: '、' }[P().lang] || ', '))   // 日本語・中国語はその言語の区切り
    });
  }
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
          return '<p class="ja" lang="ja">' + esc(c.ja) + '</p>' +
            (P().lang === 'ja' ? '' : '<p class="meaning">' + t('meaning') + ': ' + esc(c.meaning) + '</p>');
        }).join('<hr>') + '</section>' +
        '<div class="actions"><button type="button" class="primary" data-action="save-card">🖼 ' + t('saveImage') + '</button></div>' +
        '<div id="card-image" class="card-image" hidden></div>'
      : '<p class="panel muted">' + t('noneSelected') + '</p>') +
    '</main>';
}

// ---------- 食事カードを画像にする ----------
var CARD_FONT = '"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", "Noto Sans JP", "Noto Sans KR", "Noto Sans TC", "Microsoft JhengHei", "Malgun Gothic", sans-serif';

// 日本語・中国語は1文字ずつ、英語・韓国語は単語ごとに折り返す
function wrapText(ctx, text, maxWidth) {
  var tokens = text.match(/[　-ヿ㐀-鿿＀-￯]|[^\s　-ヿ㐀-鿿＀-￯]+|\s+/g) || [];
  var lines = [], line = '';
  tokens.forEach(function (tok) {
    var next = line + tok;
    if (ctx.measureText(next).width > maxWidth && line.trim()) {
      lines.push(line.trim());
      line = /^\s+$/.test(tok) ? '' : tok;
    } else {
      line = next;
    }
  });
  if (line.trim()) lines.push(line.trim());
  return lines;
}

function drawCardImage(cards) {
  var W = 1080, PAD = 72, inner = W - PAD * 2;
  var canvas = document.createElement('canvas');
  var ctx = canvas.getContext('2d');
  var showMeaning = P().lang !== 'ja';

  // 先に高さを測ってから描く
  function layout(draw) {
    var y = PAD + 40;
    function text(str, size, weight, color, gap) {
      ctx.font = weight + ' ' + size + 'px ' + CARD_FONT;
      wrapText(ctx, str, inner).forEach(function (ln) {
        if (draw) { ctx.fillStyle = color; ctx.fillText(ln, PAD, y + size); }
        y += Math.round(size * 1.5);
      });
      y += gap;
    }
    text('店員さんに見せてください', 34, '700', '#C55F2B', 4);
    if (showMeaning) text(t('showStaff'), 26, '400', '#5B6672', 12);
    cards.forEach(function (c, i) {
      if (i > 0) {
        if (draw) { ctx.fillStyle = '#E2DACB'; ctx.fillRect(PAD, y + 8, inner, 3); }
        y += 40;
      }
      text(c.ja, 54, '700', '#142433', 8);
      if (showMeaning) text(t('meaning') + ': ' + c.meaning, 30, '400', '#5B6672', 0);
    });
    y += 48;
    if (draw) {
      ctx.font = '400 24px ' + CARD_FONT;
      ctx.fillStyle = '#8A939C';
      ctx.fillText('ViewFirst — ' + t('dietTitle'), PAD, y);
    }
    return y + PAD;
  }

  canvas.width = W;
  canvas.height = layout(false);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, canvas.height);
  ctx.strokeStyle = '#142433';
  ctx.lineWidth = 12;
  ctx.strokeRect(24, 24, W - 48, canvas.height - 48);
  layout(true);
  return canvas;
}

function saveCardImage() {
  var canvas = drawCardImage(staffCards());
  var box = document.getElementById('card-image');
  var url = canvas.toDataURL('image/png');
  // 保存がうまくいかない端末でも、長押しで保存できるよう画像を表示する
  box.innerHTML = '<p class="muted">' + t('saveImageHint') + '</p><img src="' + url + '" alt="' + esc(t('dietTitle')) + '">';
  box.hidden = false;
  canvas.toBlob(function (blob) {
    if (!blob) return;
    var file = new File([blob], 'viewfirst-food-card.png', { type: 'image/png' });
    // スマホは共有シートから「画像を保存」できる
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: t('dietTitle') }).catch(function () { /* 閉じられても表示した画像から保存できる */ });
      return;
    }
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'viewfirst-food-card.png';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }, 'image/png');
}

// ---------- AIアシスタント（保存した旅程・食事カード） ----------
// 神戸版（kobe/js/app.js）と同じ作り。中身（旅程・食事カードの決まった日本語の文）はこれまでどおりで、
// AI（gear/gear-llm.js。この端末の中で動く）の説明は出さない（2026-12-17。神戸版の試験で、小さい AI が決まりを足しても
// 運休の無い施設を「運営していない」、食事カードを「読み上げる」と書いたため）。aiPanel・aiFacts・AI_ROLE・runAi は、
// より確かな AI にしたときのために残す。全国版には安全情報のタブは無い
var AI_TABS = [['trips', '★', 'myTrips'], ['food', '🍽', 'dietNav']];
function aiTabs(active) {
  return '<section class="panel intro ai-hub"><h1 class="detail-title">🤖 ' + t('aiNav') + '</h1>' +
    '<p class="muted small">' + t('aiLead') + '</p>' +
    '<div class="tabs" role="tablist">' + AI_TABS.map(function (x) {
      var on = x[0] === active;
      return '<a role="tab" aria-selected="' + on + '" class="tab' + (on ? ' active' : '') + '" href="#/ai/' + x[0] + '">' + x[1] + ' ' + esc(t(x[2])) + '</a>';
    }).join('') + '</div></section>';
}
function aiPanel(kind) {
  return '<section class="panel ai-panel"><button type="button" class="primary" data-action="ai-run" data-value="' + kind + '">🤖 ' + t(kind === 'food' ? 'aiFood' : 'aiTrips') + '</button>' +
    '<p class="muted small">' + t('aiModel', { size: GearLLM.modelSize() }) + '</p><p class="ai-out" id="ai-out" hidden></p></section>';
}
// AI に渡す事実。旅程は日付・景色・注意だけ（時刻は渡さない。神戸版で、小さい AI が時刻を言い直して取り違えたため）
function aiFacts(kind) {
  if (kind === 'food') {
    var cards = staffCards();
    return cards.length ? cards.map(function (c) { return t('meaning') + ': ' + c.meaning; }) : [t('noneSelected')];
  }
  var trips = P().trips.filter(function (trip) { return findSpot(trip.spotId); }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  if (!trips.length) return [t('noTrips')];
  return trips.map(function (trip) {
    var spot = findSpot(trip.spotId), m = Number(trip.date.slice(5, 7));
    return trip.date + ': ' + L(spot.name) + ' (' + L(spot.pref) + ' · ' + L(spot.area) + ') / ' + t(inSeason(spot, m) ? 'inSeason' : 'offSeason') +
      (spot.warnings && spot.warnings.length ? ' / ' + L(spot.warnings[0]) : '');
  });
}
var AI_ROLE = {
  trips: ['You help a traveller in Japan get ready for their saved trips.', ['Times and places are already shown on the page. Do not invent or calculate any time, price or route.', 'For each trip, mention the view by name and give one or two practical reminders based on its season and warning.', 'Remind them to check opening hours, transport and the latest local information on official sites.']],
  food: ['You help a traveller with dietary needs use a card that they show to restaurant staff in Japan.', ['The traveller does not need to speak Japanese: they only show the card on their phone, the staff read it themselves and answer (for example yes or no, or by pointing). Nobody reads the card aloud to the traveller. Describe it only as: show the card, the staff look at it and answer you. Never use words meaning read aloud or read out. Do not tell the traveller to say or ask anything in Japanese.', 'The Japanese sentences on the card are fixed and are shown on the screen. Never quote, write, change or translate Japanese sentences for the card.', 'Each fact is the meaning of one sentence on the card, written from the traveller to the staff.', 'Explain what the card asks the staff and how to show it (they can also save it as an image).', 'Never say that a dish or restaurant is safe. Tell them to confirm with the staff, and for allergies to be careful about cross-contact.']]
};
function runAi(kind, btn) {
  var out = document.getElementById('ai-out');
  if (!out) return;
  btn.disabled = true;
  out.hidden = false;
  out.textContent = t('aiLoading', { p: 0 });
  GearLLM.ask(P().lang, AI_ROLE[kind][0], AI_ROLE[kind][1], aiFacts(kind), function (text) { out.textContent = text; }, function (p) {
    out.textContent = t('aiLoading', { p: p });
  }).then(function (text) {
    out.textContent = text + '\n\n' + t('aiCaution');
    btn.disabled = false;
  }).catch(function (e) {
    console.warn('[AI]', e);
    out.textContent = t('aiFail');
    btn.disabled = false;
  });
}

function renderTrips() {
  var trips = P().trips.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  app.innerHTML =
    header(true) +
    '<main class="wrap narrow">' + aiTabs('trips') +
    '<section class="panel"><h2>' + t('myTrips') + '</h2>' +
    '<p class="muted">' + t('localOnly') + '</p></section>' +
    (trips.length
      ? '<ul class="trips">' + trips.map(function (trip) {
          var spot = findSpot(trip.spotId);
          if (!spot) return '';
          return '<li class="trip"><a class="trip-art" href="#/spot/' + spot.id + '/' + trip.date + '">' + spotImage(spot) + '</a>' +
            '<a class="trip-body" href="#/spot/' + spot.id + '/' + trip.date + '"><span class="trip-date">' + trip.date + '</span>' +
            '<b>' + esc(L(spot.name)) + '</b><span class="muted">' + spotPlace(spot) + '</span></a>' +
            '<button type="button" class="ghost" data-action="remove-trip" data-value="' + trip.id + '">' + t('remove') + '</button></li>';
        }).join('') + '</ul>'
      : '<p class="panel muted">' + t('noTrips') + '</p>') +
    tripAds() +
    '</main>';
}

function renderCredits() {
  var rows = SPOTS.filter(function (s) { return s.photo; }).map(function (s) {
    return '<li><a class="credit-thumb" href="#/spot/' + s.id + '">' + spotImage(s) + '</a><div><b>' + esc(L(s.name)) + '</b>' +
      '<p class="muted">“' + esc(s.photo.title) + '” — ' + photoCredit(s.photo) + '</p></div></li>';
  });
  rows.push('<li><span class="credit-thumb bg"></span><div><b>' + t('photoCredit') + '</b><p class="muted">“' + PHOTO_CREDIT.title + '” — ' +
    '<a href="' + PHOTO_CREDIT.page + '" target="_blank" rel="noopener">' + PHOTO_CREDIT.author + '</a>, <a href="' + PHOTO_CREDIT.licenseUrl + '" target="_blank" rel="noopener">' +
    PHOTO_CREDIT.license + '</a> / Wikimedia Commons</p></div></li>');
  app.innerHTML =
    header(true) +
    '<main class="wrap narrow"><section class="panel intro"><h1 class="detail-title">' + t('creditsTitle') + '</h1>' +
    '<p class="muted">' + t('creditsNote') + '</p><ul class="credits">' + rows.join('') + '</ul></section></main>';
}

// ---------- ルーティング・イベント ----------
function render() {
  if (!P().lang || location.hash === '#/language') { renderLanguage(); return; }
  document.documentElement.lang = currentLang().html;
  document.title = t('appName') + ' — ' + t('appSub');

  var parts = (location.hash.replace(/^#/, '') || '/').split('/');
  if (parts[1] === 'spot') renderSpot(parts[2], parts[3]);
  else if (parts[1] === 'chat') renderChat();
  else if (parts[1] === 'ai') { if (parts[2] === 'food') renderFood(); else renderTrips(); }
  else if (parts[1] === 'food' || parts[1] === 'trips') location.replace('#/ai/' + parts[1]);   // 前の URL
  else if (parts[1] === 'credits') renderCredits();
  else renderHome();
}

window.addEventListener('hashchange', function () { render(); window.scrollTo(0, 0); });

app.addEventListener('click', function (e) {
  var langBtn = e.target.closest('[data-lang]');
  if (langBtn) {
    Store.update(function (p) { p.lang = langBtn.getAttribute('data-lang'); });
    // 履歴に頼らず、言語選択を開く前の画面へ戻す（再読み込み後やホーム画面から起動したときも確実に戻れる）
    if (location.hash === '#/language') location.replace(state.returnTo); else render();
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
    case 'kind': state.chat.kind = value; state.chat.step = 1; break;
    case 'where': state.chat.region = value; state.chat.step = 2; break;
    case 'date-ok': state.chat.step = 3; break;
    case 'time': state.chat.time = value; state.chat.step = 4; break;
    case 'party-ok': state.chat.step = 5; break;
    case 'restart': state.chat = { step: 0, kind: null, region: 'any', time: null }; break;
    case 'browse': Store.update(function (p) { p.browse = value; p.category = 'all'; }); break;
    case 'category': Store.update(function (p) { p.category = value; }); break;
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
      var id = tripId(value, state.date);
      Store.update(function (p) {
        if (isSaved(value, state.date)) p.trips = p.trips.filter(function (trip) { return trip.id !== id; });
        else p.trips.push({ id: id, spotId: value, date: state.date, savedAt: new Date().toISOString() });
      });
      break;
    case 'remove-trip': Store.update(function (p) { p.trips = p.trips.filter(function (trip) { return trip.id !== value; }); }); break;
    case 'save-card': saveCardImage(); return;
    case 'ai-run': runAi(value, el); return;
  }
  render();
});

app.addEventListener('change', function (e) {
  if (e.target.id === 'in-season-only') {
    Store.update(function (p) { p.inSeasonOnly = e.target.checked; });
    render();
    return;
  }
  if (e.target.id === 'now-only') {
    Store.update(function (p) { p.nowOnly = e.target.checked; });
    render();
    return;
  }
  if (e.target.id === 'date' && e.target.value) {
    state.date = e.target.value;
    // 日付つきURLで開いている計画は、変更した日付に合わせる
    var m = location.hash.match(/^#\/spot\/([^/]+)/);
    if (m) history.replaceState(null, '', '#/spot/' + m[1] + '/' + state.date);
    if (!location.hash.match(/chat/)) render();
  }
});

function toggle(list, value) {
  var i = list.indexOf(value);
  if (i === -1) list.push(value); else list.splice(i, 1);
}

render();

// 「今の時間に合わせる」で一覧を開いているあいだは、1分ごとに時刻を確かめ、見られる景色が変わったら描き直す
setInterval(function () {
  if (!P().nowOnly || !state.now || document.visibilityState !== 'visible') return;
  var parts = (location.hash.replace(/^#/, '') || '/').split('/');
  if (parts[1]) return;
  var before = JSON.stringify(state.now.res), y = window.scrollY;
  nowFilter();
  if (JSON.stringify(state.now.res) !== before) { render(); window.scrollTo(0, y); }
}, 60 * 1000);
