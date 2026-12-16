// オフライン対応のサービスワーカー（神戸版。全国版の sw.js と同じ仕組みで、保存の名前と対象のファイルだけが違う）
// 同じサイトのファイルはネット優先で取得し、つながらないときだけ保存済みのものを返す
// （更新がすぐ反映され、圏外の山間部でも一度開いた画面は表示できる）
// 景色の写真は数が多いので最初には保存せず、一度表示したものだけ保存する
// GitHub Pages はファイルを10分間ブラウザに残させるので、取得のたびにサーバーへ更新を確認する（cache: 'no-cache'）
// 公開するたびに CACHE の番号を上げると、開いている画面も新しい版に自動で切り替わる
var CACHE = 'viewfirst-kobe-v15';
var SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/kobe.css',
  'js/strings.js',
  'js/data.js',
  'js/engine.js',
  'js/analytics.js',
  'js/app.js',
  'js/jma-telops.js',
  'js/weather.js',
  'js/safety.js',
  'js/barrierfree-data.js',
  'js/barrierfree.js',
  'js/consult.js',
  '../gear/gear.css',
  '../gear/gear-data.js',
  '../gear/gear-engine.js',
  '../gear/gear-weather.js',
  '../gear/gear-llm.js',
  '../gear/gear-ui.js',
  '../css/style.css',
  '../assets/icon-512.png',
  '../assets/icon.svg',
  '../assets/photos/kikuseidai.webp',
  '../js/i18n.js',
  '../js/data/common.js',
  '../js/sun.js',
  '../js/scenes.js',
  '../js/store.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    return cache.addAll(SHELL.map(function (url) { return new Request(url, { cache: 'reload' }); }));
  }));
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE && k.indexOf('viewfirst-kobe-') === 0; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  // 他サイト（Googleフォント、地図）には手を出さない
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    // 写真は変わらないのでブラウザに残っているものを使い、それ以外は毎回サーバーに更新を確認する
    // （画面の読み込み（navigate）の要求にはオプションを付けられないので URL から取り直す）
    fetch(req.mode === 'navigate' ? req.url : req, { cache: /\/assets\/photos\//.test(req.url) ? 'default' : 'no-cache' }).then(function (res) {
      // 404 などのエラー応答は保存しない
      if (res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) { return hit || caches.match('./index.html'); });
    })
  );
});
