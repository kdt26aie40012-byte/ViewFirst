// 計測（神戸版）
// ・同意を得た人だけ記録する。同意しない人の行動は一切記録しない。
// ・記録するのは「どの画面・どのボタン」だけで、名前・メール・位置情報・IPアドレスは持たない。
// ・端末ごとの識別子はランダムな文字列で、本人とは結びつかない。
// ・送信先（ENDPOINT）を設定すると、同意した人の記録をそこへ送る。空のときはこの端末の中にだけ残す（デモ用）。
//   送信先の例：自治体・DMOが用意する集計サーバー、Google Analytics 4 の Measurement Protocol の中継など。
var Analytics = (function () {
  var ENDPOINT = ''; // 本番では集計サーバーのURLを入れる
  var KEY = 'viewfirst-kobe.analytics';
  var MAX_EVENTS = 2000;

  // 流入元の印（UTM）。広告やQRコードのURLに ?utm_source=instagram&utm_medium=paid&utm_campaign=winter2027 のように付ける
  var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];

  var data = load();
  captureUtm();

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* 読めなければ初期値 */ }
    return { consent: null, uid: null, utm: null, events: [] };
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* 保存できなくても動作は続ける */ }
  }

  // 最初に来たときの流入元を覚えておき、以後の行動に付ける（同意前でも URL からは読むが、保存は同意後）
  var pendingUtm = null;
  function captureUtm() {
    var q = new URLSearchParams(location.search);
    var utm = {};
    UTM_KEYS.forEach(function (k) { if (q.get(k)) utm[k.replace('utm_', '')] = q.get(k).slice(0, 60); });
    if (!Object.keys(utm).length) return;
    pendingUtm = utm;
    if (data.consent === true) { data.utm = utm; save(); }
    // 流入元の印は1回読めば十分なので、URL から消して共有・ブックマークに残さない
    history.replaceState(null, '', location.pathname + location.hash);
  }

  function randomId() {
    var a = new Uint8Array(8);
    (window.crypto || window.msCrypto).getRandomValues(a);
    return Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  }

  function setConsent(yes) {
    data.consent = yes;
    if (yes) {
      data.uid = data.uid || randomId();
      if (pendingUtm) data.utm = pendingUtm;
      track('consent_given');
    } else {
      data.uid = null; data.utm = null; data.events = [];
    }
    save();
  }

  // name: 行動の種類、props: 景色ID・宿ID などの補足（個人を特定する情報は入れない）
  function track(name, props) {
    if (data.consent !== true) return;
    var ev = {
      t: new Date().toISOString(),
      uid: data.uid,
      name: name,
      lang: (Store.get().lang || ''),
      src: data.utm ? data.utm.source || '' : '(direct)',
      medium: data.utm ? data.utm.medium || '' : '',
      campaign: data.utm ? data.utm.campaign || '' : ''
    };
    Object.keys(props || {}).forEach(function (k) { ev[k] = props[k]; });
    data.events.push(ev);
    if (data.events.length > MAX_EVENTS) data.events = data.events.slice(-MAX_EVENTS);
    save();
    if (ENDPOINT && navigator.sendBeacon) {
      try { navigator.sendBeacon(ENDPOINT, JSON.stringify(ev)); } catch (e) { /* 送れなくても動作は続ける */ }
    }
  }

  function toCsv() {
    var cols = ['t', 'uid', 'name', 'spot', 'hotel', 'place', 'slot', 'lang', 'src', 'medium', 'campaign'];
    var rows = [cols.join(',')].concat(data.events.map(function (e) {
      return cols.map(function (c) { return '"' + String(e[c] === undefined ? '' : e[c]).replace(/"/g, '""') + '"'; }).join(',');
    }));
    return rows.join('\n');
  }

  return {
    consent: function () { return data.consent; },
    setConsent: setConsent,
    track: track,
    events: function () { return data.events.slice(); },
    utm: function () { return data.utm; },
    toCsv: toCsv,
    hasEndpoint: function () { return !!ENDPOINT; },
    clear: function () { data.events = []; save(); }
  };
})();
