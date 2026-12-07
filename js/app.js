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

// 端末をまたいで残す記録は Store、画面の一時的な状態は state に置く
var state = {
  date: todayString(),
  chat: { step: 0, kind: null, time: null },
  authMessage: null,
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
  var user = Store.user();
  var accountIcon = user && user.photoURL
    ? '<img class="avatar" src="' + esc(user.photoURL) + '" alt="" referrerpolicy="no-referrer">'
    : '<span class="ic" aria-hidden="true">👤</span>';
  return (
    '<header class="bar">' +
    (showBack ? '<a class="back" href="#/">' + t('back') + '</a>'
      : '<a class="brand" href="#/"><span class="logo">' + esc(t('appName')) + '</span><span class="sub">' + esc(t('appSub')) + '</span></a>') +
    '<nav>' +
    navLink('#/trips', '★', t('myTrips')) +
    navLink('#/food', '🍽', t('dietNav')) +
    '<a class="navbtn" href="#/account">' + accountIcon + '<span class="lbl">' + (user ? esc(user.displayName || t('accountTitle')) : t('signIn')) + '</span></a>' +
    '<button class="langbtn" type="button" data-action="lang" aria-label="' + t('langButton') + '">🌐 ' + esc(currentLang().short) + '</button>' +
    '</nav></header>'
  );
}

function navLink(href, icon, label) {
  return '<a class="navbtn" href="' + href + '" aria-label="' + esc(label) + '"><span class="ic" aria-hidden="true">' + icon + '</span><span class="lbl">' + esc(label) + '</span></a>';
}

function footer() {
  return (
    '<footer class="foot"><p>' + t('demoNote') + '</p>' +
    '<p>' + t('photoCredit') + ': <a href="' + PHOTO_CREDIT.page + '" target="_blank" rel="noopener">“' + PHOTO_CREDIT.title + '”</a> by ' +
    PHOTO_CREDIT.author + ', <a href="' + PHOTO_CREDIT.licenseUrl + '" target="_blank" rel="noopener">' + PHOTO_CREDIT.license + '</a></p></footer>'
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

function spotCard(spot, reasons) {
  var month = dateParts(state.date).m;
  var ok = inSeason(spot, month);
  return (
    '<a class="card" href="#/spot/' + spot.id + '">' +
    '<div class="art">' + sceneSvg(spot.scene, esc(L(spot.name))) +
    '<div class="badges"><span class="badge ' + (ok ? 'on' : 'off') + '">' + t(ok ? 'inSeason' : 'offSeason') + '</span>' + kidsBadge(spot) + '</div></div>' +
    '<div class="card-body"><p class="area">' + esc(L(spot.area)) + ' · ' + t('time_' + spot.time) + '</p>' +
    '<h3>' + esc(L(spot.name)) + '</h3>' +
    (reasons && reasons.length ? '<ul class="reasons">' + reasons.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul>' : '') +
    '</div></a>'
  );
}

// ---------- 画面 ----------
function renderLanguage() {
  app.innerHTML =
    '<div class="lang-screen">' +
    '<h1 class="lang-title">Zekkei <span>絶景</span></h1>' +
    '<p class="lang-prompt">Choose your language · 언어 선택 · 選擇語言 · 言語を選択</p>' +
    '<div class="lang-list">' +
    LANGS.map(function (l) {
      return '<button type="button" class="lang-option' + (l.code === P().lang ? ' current' : '') + '" data-lang="' + l.code + '" lang="' + l.html + '">' + l.label + '</button>';
    }).join('') +
    '</div>' +
    '<p class="lang-credit">Photo: <a href="' + PHOTO_CREDIT.page + '" target="_blank" rel="noopener">' + PHOTO_CREDIT.author + '</a>, ' + PHOTO_CREDIT.license + '</p>' +
    '</div>';
}

function renderHome() {
  var region = P().region;
  app.innerHTML =
    header(false) +
    '<main class="wrap">' +
    '<section class="hero"><p class="region">' + t('regionTitle') + '</p>' +
    '<h1>' + esc(t('tagline')) + '</h1>' +
    '<a class="primary" href="#/chat">💬 ' + t('startChat') + '</a></section>' +
    '<section class="panel settings">' + dateField() + partyField() + '</section>' +
    '<div class="tabs" role="tablist">' +
    REGIONS.map(function (r) {
      return '<button type="button" role="tab" aria-selected="' + (r.id === region) + '" class="tab' + (r.id === region ? ' active' : '') + '" data-action="region" data-value="' + r.id + '">' + esc(L(r.name)) + '</button>';
    }).join('') + '</div>' +
    '<div class="grid">' + SPOTS.filter(function (s) { return s.region === region; }).map(function (s) { return spotCard(s); }).join('') + '</div>' +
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
    '<div class="detail-art">' + sceneSvg(spot.scene, esc(L(spot.name))) + '</div>' +
    '<p class="area">' + esc(L(spot.area)) + '</p>' +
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
    '<ol class="timeline">' +
    plan.stays.slice().sort(function (a, b) { return a.depart - b.depart; }).map(function (s) {
      return '<li><span class="time">' + formatMinutes(s.depart) + '</span>' +
        '<div><b>' + t('leaveAt') + ' — ' + esc(L(s.stay.name)) + '</b>' +
        '<p class="muted">' + t('approx', { n: s.stay.mins, mode: t('mode_' + s.stay.mode) }) + '</p></div></li>';
    }).join('') +
    '<li class="tl-target"><span class="time">' + formatMinutes(plan.target) + '</span>' +
    '<div><b>' + t('beThere') + '</b><p class="muted">' + t('viewpoint') + ': ' + esc(L(spot.viewpoint)) + '</p></div></li>' +
    (plan.refKey ? '<li class="tl-sun"><span class="time">' + formatMinutes(plan.ref) + '</span><div><b>' +
      (plan.refKey === 'sunrise' ? '☀ ' : '🌇 ') + t(plan.refKey) + '</b></div></li>' : '') +
    '</ol>' +
    '<div class="actions">' +
    '<a class="primary" href="' + mapsDirections(spot.dest) + '" target="_blank" rel="noopener">🧭 ' + t('directions') + '</a>' +
    '<button type="button" class="ghost' + (saved ? ' saved' : '') + '" data-action="save" data-value="' + spot.id + '" aria-pressed="' + saved + '">' + t(saved ? 'savedTrip' : 'saveTrip') + '</button>' +
    '</div></section>' +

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
    '<a class="ghost" href="#/food">🪪 ' + t('dietTitle') + '</a></div>' +
    '</section>' +

    '<section class="panel warn"><h2>⚠ ' + t('safety') + '</h2><ul>' +
    warnings.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') +
    '</ul></section>' +
    footer() +
    '</main>';
}

function renderChat() {
  var c = state.chat;
  var html = header(true) + '<main class="wrap narrow chat">';
  html += bot(t('chatHello'));
  if (c.step === 0) {
    html += choices(['clouds', 'sea', 'night', 'onsen', 'nature', 'history'].map(function (k) {
      return { value: k, label: t('kind_' + k), action: 'kind' };
    }));
  } else {
    html += me(t('kind_' + c.kind));
    html += bot(t('chatWhen'));
    if (c.step === 1) {
      html += '<div class="choices">' + dateField() + '<button type="button" class="chip" data-action="date-ok">' + t('useDate') + '</button></div>';
    } else {
      html += me(state.date);
      html += bot(t('chatTime'));
      if (c.step === 2) {
        html += choices(['dawn', 'day', 'evening', 'any'].map(function (k) {
          return { value: k, label: t('time_' + k), action: 'time' };
        }));
      } else {
        html += me(t('time_' + c.time));
        html += bot(t('partyTitle'));
        if (c.step === 3) {
          html += '<div class="choices">' + partyField() + '<button type="button" class="chip" data-action="party-ok">' + t('partyOk') + '</button></div>';
        } else {
          html += me(t('partySummary', { a: P().party.adults, c: P().party.children }));
          html += bot(t('chatResult'));
          html += '<div class="grid">' + rankSpots().map(function (r) { return spotCard(r.spot, r.reasons); }).join('') + '</div>';
          html += '<button type="button" class="ghost" data-action="restart">↺ ' + t('restart') + '</button>';
        }
      }
    }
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
function rankSpots() {
  var c = state.chat, month = dateParts(state.date).m, kids = hasKids();
  return SPOTS.filter(function (spot) {
    return !(kids && spot.kids && spot.kids.level === 'avoid');
  }).map(function (spot) {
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
}

function renderFood() {
  var diet = P().diet, allergies = P().allergies;
  var langNames = allergies.map(function (i) { return L(ALLERGENS[i]); });
  var jaNames = allergies.map(function (i) { return ALLERGENS[i].ja; });
  var cards = DIET_ITEMS.filter(function (d) { return diet.indexOf(d.id) !== -1; }).map(function (d) {
    return { ja: d.ja, meaning: L(d.meaning) };
  });
  if (jaNames.length) {
    cards.push({
      ja: ALLERGY_SENTENCE.ja.replace('{list}', jaNames.join('・')),
      meaning: L(ALLERGY_SENTENCE.meaning).replace('{list}', langNames.join(', '))
    });
  }

  app.innerHTML =
    header(true) +
    '<main class="wrap narrow">' +
    '<section class="panel intro"><h1 class="detail-title">' + t('dietTitle') + '</h1>' +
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
        }).join('<hr>') + '</section>'
      : '<p class="panel muted">' + t('noneSelected') + '</p>') +
    '</main>';
}

function renderTrips() {
  var trips = P().trips.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  app.innerHTML =
    header(true) +
    '<main class="wrap narrow">' +
    '<section class="panel intro"><h1 class="detail-title">' + t('myTrips') + '</h1>' +
    '<p class="muted">' + (Store.user() ? t('syncedNote') : t('localOnly')) + '</p></section>' +
    (trips.length
      ? '<ul class="trips">' + trips.map(function (trip) {
          var spot = findSpot(trip.spotId);
          if (!spot) return '';
          return '<li class="trip"><a class="trip-art" href="#/spot/' + spot.id + '/' + trip.date + '">' + sceneSvg(spot.scene, esc(L(spot.name))) + '</a>' +
            '<a class="trip-body" href="#/spot/' + spot.id + '/' + trip.date + '"><span class="trip-date">' + trip.date + '</span>' +
            '<b>' + esc(L(spot.name)) + '</b><span class="muted">' + esc(L(spot.area)) + '</span></a>' +
            '<button type="button" class="ghost" data-action="remove-trip" data-value="' + trip.id + '">' + t('remove') + '</button></li>';
        }).join('') + '</ul>'
      : '<p class="panel muted">' + t('noTrips') + '</p>') +
    '</main>';
}

function renderAccount() {
  var user = Store.user();
  var body;
  if (user) {
    body =
      '<p>' + esc(t('signedInAs', { name: user.displayName || user.email || '' })) + '</p>' +
      '<p class="muted">' + t('syncedNote') + '</p>' +
      '<div class="actions"><a class="ghost" href="#/trips">★ ' + t('myTrips') + '</a>' +
      '<button type="button" class="ghost" data-action="sign-out">' + t('signOut') + '</button></div>';
  } else if (Store.canSignIn()) {
    body =
      '<p>' + t('accountWhy') + '</p><p class="muted">' + t('localOnly') + '</p>' +
      '<button type="button" class="google" data-action="sign-in"><span class="g" aria-hidden="true">G</span>' + t('googleSignIn') + '</button>' +
      (state.authMessage ? '<p class="error" role="alert">' + state.authMessage + '</p>' : '');
  } else {
    body = '<p>' + t('accountWhy') + '</p><p class="muted">' + t('authUnavailable') + '</p>';
  }
  app.innerHTML =
    header(true) +
    '<main class="wrap narrow"><section class="panel intro"><h1 class="detail-title">' + t('accountTitle') + '</h1>' + body + '</section></main>';
}

// ---------- ルーティング・イベント ----------
function render() {
  if (!P().lang || location.hash === '#/language') { renderLanguage(); return; }
  document.documentElement.lang = currentLang().html;
  document.title = t('appName') + ' — ' + t('appSub');

  var parts = (location.hash.replace(/^#/, '') || '/').split('/');
  if (parts[1] === 'spot') renderSpot(parts[2], parts[3]);
  else if (parts[1] === 'chat') renderChat();
  else if (parts[1] === 'food') renderFood();
  else if (parts[1] === 'trips') renderTrips();
  else if (parts[1] === 'account') renderAccount();
  else renderHome();
}

window.addEventListener('hashchange', function () { state.authMessage = null; render(); window.scrollTo(0, 0); });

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
    case 'date-ok': state.chat.step = 2; break;
    case 'time': state.chat.time = value; state.chat.step = 3; break;
    case 'party-ok': state.chat.step = 4; break;
    case 'restart': state.chat = { step: 0, kind: null, time: null }; break;
    case 'region': Store.update(function (p) { p.region = value; }); break;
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
    case 'sign-in':
      state.authMessage = null;
      Store.signIn().catch(function (err) {
        if (err && err.code === 'auth/popup-closed-by-user') return;
        state.authMessage = t('authError');
        render();
      });
      return;
    case 'sign-out': Store.signOut(); return;
  }
  render();
});

app.addEventListener('change', function (e) {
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

Store.onChange(render);
Store.init();
render();
