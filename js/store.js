// 記録の保存
// 未ログイン: localStorage に保存。ログイン中: Firestore の users/{uid} にも保存し、端末間で同期する。
var Store = (function () {
  var KEY = 'zekkei.profile';
  var SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  var profile = load();
  var user = null, db = null, auth = null;
  var status = 'unavailable'; // unavailable | loading | ready
  // ログインが使えない理由: no-config（設定が空）/ file（ファイルを直接開いている）/ load-failed（Firebase を読み込めない）
  var reason = null;
  var listeners = [];

  function defaults() {
    return { lang: null, region: 'kinki', party: { adults: 2, children: 0 }, diet: [], allergies: [], trips: [] };
  }

  function load() {
    var p = defaults();
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) assign(p, JSON.parse(raw));
      else p.lang = localStorage.getItem('zekkei.lang'); // 旧バージョンの言語設定を引き継ぐ
    } catch (e) { /* 読めなければ初期値 */ }
    return p;
  }

  function assign(target, src) {
    Object.keys(src || {}).forEach(function (k) { if (src[k] !== undefined && src[k] !== null) target[k] = src[k]; });
    return target;
  }

  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(profile)); } catch (e) { /* 保存できなくても動作は続ける */ }
    if (user && db) {
      db.collection('users').doc(user.uid).set(JSON.parse(JSON.stringify(profile)))
        .catch(function (e) { console.warn('sync failed', e); });
    }
  }

  function notify() { listeners.forEach(function (fn) { fn(); }); }

  // 同じ景色・同じ日の旅程は1つにまとめる
  function mergeTrips(a, b) {
    var seen = {}, out = [];
    a.concat(b).forEach(function (trip) {
      var key = trip.spotId + '|' + trip.date;
      if (!seen[key]) { seen[key] = true; out.push(trip); }
    });
    return out;
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function init() {
    // Firebase のログインは http(s) で配信したときだけ動く（file:// では不可）
    if (typeof FIREBASE_CONFIG === 'undefined' || !FIREBASE_CONFIG || !FIREBASE_CONFIG.apiKey) { reason = 'no-config'; return; }
    if (!/^https?:$/.test(location.protocol)) { reason = 'file'; return; }
    status = 'loading';
    loadScript(SDK + 'firebase-app-compat.js')
      .then(function () { return Promise.all([loadScript(SDK + 'firebase-auth-compat.js'), loadScript(SDK + 'firebase-firestore-compat.js')]); })
      .then(function () {
        firebase.initializeApp(FIREBASE_CONFIG);
        auth = firebase.auth();
        db = firebase.firestore();
        status = 'ready';
        auth.onAuthStateChanged(function (u) {
          user = u;
          if (u) pull(); else notify();
        });
      })
      .catch(function (e) { console.warn('Firebase could not load', e); status = 'unavailable'; reason = 'load-failed'; notify(); });
  }

  // ログイン時: クラウドの記録とこの端末の記録をまとめる
  function pull() {
    db.collection('users').doc(user.uid).get().then(function (snap) {
      if (snap.exists) {
        var remote = snap.data();
        var lang = profile.lang || remote.lang;
        var trips = mergeTrips(remote.trips || [], profile.trips);
        profile = assign(assign(defaults(), remote), { lang: lang, trips: trips });
      }
      persist();
      notify();
    }).catch(function (e) { console.warn('load failed', e); notify(); });
  }

  return {
    init: init,
    get: function () { return profile; },
    update: function (fn) { fn(profile); persist(); },
    onChange: function (fn) { listeners.push(fn); },
    canSignIn: function () { return status === 'ready'; },
    isLoading: function () { return status === 'loading'; },
    unavailableReason: function () { return reason; },
    user: function () { return user; },
    signIn: function () {
      var provider = new firebase.auth.GoogleAuthProvider();
      // ホーム画面から起動したアプリ（PWA）ではポップアップが開けないので、画面遷移でログインする
      var standalone = window.navigator.standalone === true ||
        (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
      if (standalone) return auth.signInWithRedirect(provider);
      return auth.signInWithPopup(provider).catch(function (e) {
        // ポップアップが使えない環境ではリダイレクトで再試行
        if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') {
          return auth.signInWithRedirect(provider);
        }
        throw e;
      });
    },
    // 共有端末を考えて、ログアウト時はこの端末の記録を消す（言語設定だけ残す）
    signOut: function () {
      return auth.signOut().then(function () {
        var lang = profile.lang;
        profile = defaults();
        profile.lang = lang;
        persist();
        notify();
      });
    }
  };
})();
