// 装備AI の天気：Open-Meteo（https://open-meteo.com/）から、景色の場所・標高・見る時間帯の予報を取る
// 資料「無料で利用できる天気情報API調査（神戸重点）」（2026-12-14）の推奨どおり Open-Meteo を使う
// ・APIキー不要。ブラウザから直接取れる（Access-Control-Allow-Origin: *）
// ・景色ごとに緯度・経度と「見る場所の標高」（gear-data.js の e）を渡すので、山の上の気温は Open-Meteo が標高に合わせて出す
//   → こちらで気温を補正しない（標高による服装の段階のずれは使わない）
// ・見る時間帯（到着〜見終わり）の1時間ごとの値から、体感温度の最低・降水確率の最高・最大瞬間風速などを出す
// ・予報は16日先まで。それより先や取得に失敗したときは ok: false（「晴れ」などの代わりの値は出さない）
// ・出典「Weather data by Open-Meteo.com」（CC BY 4.0）を画面に出す。無料の API は非商用向け（商用で公開するなら有料プランを確認）
var GearWeather = (function () {
  var API = 'https://api.open-meteo.com/v1/forecast';
  var KEEP_MS = 30 * 60 * 1000;
  var HOURLY = 'temperature_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,wind_speed_10m,wind_gusts_10m,snow_depth,uv_index';
  var DAILY = 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,wind_gusts_10m_max,sunrise,sunset';
  var WIND_STRONG = 10, GUST_STRONG = 15;   // m/s。平均10m/s・瞬間15m/s 以上を「風が強い」とする（傘が使いにくく、ロープウェーが止まりやすい目安）

  // WMO 天気コード → 印（https://open-meteo.com/en/docs の表）
  function tagsOfCode(c) {
    var t = [];
    if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82)) t.push('rain');
    if ((c >= 71 && c <= 77) || c === 85 || c === 86) t.push('snow');
    if (c >= 95) t.push('thunder', 'rain');
    if (c === 45 || c === 48) t.push('fog');
    if (c <= 1) t.push('sunny');
    return t;
  }
  // 天気コードの表示（4言語）
  function T(ja, en, ko, zh) { return { ja: ja, en: en, ko: ko, zh: zh }; }
  var LABEL = [
    [0, T('快晴', 'Clear', '맑음', '晴朗')], [1, T('晴れ', 'Mostly clear', '대체로 맑음', '晴')], [2, T('晴れ時々くもり', 'Partly cloudy', '구름 조금', '晴時多雲')],
    [3, T('くもり', 'Overcast', '흐림', '陰')], [48, T('霧', 'Fog', '안개', '霧')], [57, T('霧雨', 'Drizzle', '이슬비', '毛毛雨')],
    [67, T('雨', 'Rain', '비', '雨')], [77, T('雪', 'Snow', '눈', '雪')], [82, T('にわか雨', 'Rain showers', '소나기', '陣雨')],
    [86, T('にわか雪', 'Snow showers', '소낙눈', '陣雪')], [99, T('雷雨', 'Thunderstorm', '뇌우', '雷雨')]
  ];
  function label(code, lang) {
    for (var i = 0; i < LABEL.length; i++) if (code <= LABEL[i][0]) return LABEL[i][1][lang] || LABEL[i][1].en;
    return '';
  }

  function cacheGet(key) {
    try { var v = JSON.parse(sessionStorage.getItem(key) || 'null'); return v && Date.now() - v.at < KEEP_MS ? v : null; } catch (e) { return null; }
  }
  function cacheSet(key, v) { try { sessionStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* 保存できない端末でも動く */ } }

  var inflight = {};   // 取得中の予報（景色のページで天気の欄と服装・装備の欄が同時に呼んでも1回だけ取る）
  function fetchDay(spot, elev, date) {
    var key = 'vf-om-' + spot.lat + ',' + spot.lng + ',' + elev + ',' + date;
    var kept = cacheGet(key);
    if (kept) return Promise.resolve(kept);
    if (inflight[key]) return inflight[key];
    var url = API + '?latitude=' + spot.lat + '&longitude=' + spot.lng + (elev !== null ? '&elevation=' + elev : '') +
      '&hourly=' + HOURLY + '&daily=' + DAILY + '&wind_speed_unit=ms&timezone=Asia%2FTokyo&start_date=' + date + '&end_date=' + date;
    var req = fetch(url).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok || j.error) throw new Error(j.reason || ('HTTP ' + r.status));
        if (!j.hourly || !j.daily || !j.hourly.time || j.hourly.time.length < 24) throw new Error('unexpected format');
        var v = { at: Date.now(), data: j };
        cacheSet(key, v);
        return v;
      });
    });
    inflight[key] = req;
    var done = function () { delete inflight[key]; };
    req.then(done, done);
    return req;
  }

  /**
   * @param spot  景色（lat, lng）
   * @param date  YYYY-MM-DD（日本時間）
   * @param visit { from, to }（その日の0時からの分。見る時間帯）。無ければ日中 9〜17時
   */
  function forSpot(spot, date, visit) {
    var prof = (window.GEAR_SPOTS || {})[spot.id];
    var elev = prof ? prof.e : null;
    var today = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
    var limit = new Date(Date.now() + (9 + 15 * 24) * 3600 * 1000).toISOString().slice(0, 10);
    if (date < today || date > limit) return Promise.resolve({ ok: false, reason: 'range' });
    return fetchDay(spot, elev, date).then(function (got) {
      var j = got.data, h = j.hourly, d = j.daily;
      var from = visit ? Math.max(0, Math.floor(visit.from / 60)) : 9, to = visit ? Math.min(23, Math.ceil(visit.to / 60)) : 17;
      if (to < from) to = from;
      var idx = []; for (var i = from; i <= to; i++) idx.push(i);
      var vals = function (k) { return idx.map(function (i) { return h[k][i]; }).filter(function (x) { return typeof x === 'number'; }); };
      var min = function (a) { return a.length ? Math.min.apply(null, a) : null; };
      var max = function (a) { return a.length ? Math.max.apply(null, a) : null; };
      var codes = vals('weather_code'), tags = [];
      codes.forEach(function (c) { tagsOfCode(c).forEach(function (x) { if (tags.indexOf(x) === -1) tags.push(x); }); });
      var wind = max(vals('wind_speed_10m')), gust = max(vals('wind_gusts_10m'));
      if ((wind !== null && wind >= WIND_STRONG) || (gust !== null && gust >= GUST_STRONG)) tags.push('wind');
      var snowDepth = max(vals('snow_depth'));
      var worst = codes.length ? max(codes) : d.weather_code[0];
      return {
        ok: true, source: 'open-meteo', fetchedAt: got.at, elevation: j.elevation, gridLat: j.latitude, gridLng: j.longitude,
        visit: { from: from, to: to },
        tmin: d.temperature_2m_min[0], tmax: d.temperature_2m_max[0],
        airMin: min(vals('temperature_2m')), feelMin: min(vals('apparent_temperature')), feelMax: max(vals('apparent_temperature')),
        pop: max(vals('precipitation_probability')), rainMm: vals('precipitation').reduce(function (a, b) { return a + b; }, 0),
        wind: wind, gust: gust, uv: d.uv_index_max[0], snowDepth: snowDepth, code: worst, tags: tags,
        sunrise: d.sunrise[0], sunset: d.sunset[0]
      };
    }).catch(function (e) {
      console.warn('[GearWeather]', e);
      return { ok: false, reason: 'error', error: String(e && e.message || e) };
    });
  }

  return { forSpot: forSpot, label: label, tagsOfCode: tagsOfCode, WIND_STRONG: WIND_STRONG, GUST_STRONG: GUST_STRONG };
})();
