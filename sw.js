// オフライン対応のサービスワーカー
// 同じサイトのファイルはネット優先で取得し、つながらないときだけ保存済みのものを返す
// （更新がすぐ反映され、圏外の山間部でも一度開いた画面は表示できる）
// 景色の写真は数が多いので最初には保存せず、一度表示したものだけ保存する
var CACHE = 'zekkei-v3';
var SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/style.css',
  'assets/unkai.jpg',
  'assets/icon-512.png',
  'assets/icon.svg',
  'js/firebase-config.js',
  'js/i18n.js',
  'js/data/common.js',
  'js/data/hokkaido.js',
  'js/data/tohoku.js',
  'js/data/kanto.js',
  'js/data/chubu.js',
  'js/data/kinki.js',
  'js/data/kinki-kyoto.js',
  'js/data/chugoku.js',
  'js/data/shikoku.js',
  'js/data/kyushu.js',
  'js/sun.js',
  'js/scenes.js',
  'js/store.js',
  'js/app.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) { return cache.addAll(SHELL); }));
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  // 他サイト（Firebase、Googleフォント、地図）には手を出さない
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(req).then(function (res) {
      // 404 などのエラー応答は保存しない
      if (res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) { return hit || caches.match('index.html'); });
    })
  );
});
