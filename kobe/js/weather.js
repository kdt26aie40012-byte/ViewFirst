// 神戸の気温・天気を気象庁から取る（資料「神戸の気温データ取得ガイド（気象庁データのみ）」どおり）
// ・予報：https://www.jma.go.jp/bosai/forecast/data/forecast/280000.json
//     配列の1つ目＝短期予報（今日・明日・明後日の天気、6時間ごとの降水確率、神戸 63518 の気温）
//     配列の2つ目＝週間予報（7日分の天気コード・降水確率・信頼度、神戸の最低・最高と予想の幅）
// ・いまの気温：アメダス「神戸」63518（latest_time.txt → 3時間ごとのファイル）
// ・予報の範囲外の日：神戸の平年値（1991〜2020年。気象庁「過去の気象データ検索」から 2026-12-14 に手作業で写した）
// ・気象庁のデータはそのまま表示し、こちらで予報を作ったり補正したりしない（気象業務法 第17条・第23条）
// ・画面表示用の非公式なデータなので、形が変わっていたら「取得できない」として扱い、古いデータを新しいように見せない
// ・ブラウザから直接取る（気象庁は Access-Control-Allow-Origin: * を返す）。同じ端末では10分間使い回す
var KobeWeather = (function () {
  var FORECAST = 'https://www.jma.go.jp/bosai/forecast/data/forecast/280000.json';
  var AMEDAS = 'https://www.jma.go.jp/bosai/amedas/data/';
  var AREA = '280010';      // 兵庫県南部
  var POINT = '63518';      // 神戸（気温の地点・アメダス）
  var KEEP_MS = 10 * 60 * 1000;
  // 平年値（月ごとの日最高・日最低の平均、℃）。統計期間 1991〜2020年、神戸（国際地点番号 47770）
  var NORMALS = [
    [9.4, 3.1], [10.1, 3.4], [13.5, 6.3], [18.9, 11.4], [23.6, 16.5], [26.7, 20.6],
    [30.4, 24.7], [32.2, 26.1], [28.8, 22.6], [23.2, 16.7], [17.5, 10.9], [12.0, 5.7]
  ];
  var memo = { at: 0, data: null };

  function num(v) { return v === '' || v === undefined || v === null || isNaN(Number(v)) ? null : Number(v); }
  function day(iso) { return String(iso).slice(0, 10); }
  function hour(iso) { return Number(String(iso).slice(11, 13)); }
  function areaOf(series, code) {
    var a = (series.areas || []).filter(function (x) { return x.area && x.area.code === code; })[0];
    if (!a) throw new Error('area ' + code + ' not found');
    return a;
  }

  function fetchJSON(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + url);
      return r.json();
    });
  }

  function forecastData() {
    if (memo.data && Date.now() - memo.at < KEEP_MS) return Promise.resolve(memo.data);
    try {
      var kept = JSON.parse(sessionStorage.getItem('vf-jma-280000') || 'null');
      if (kept && Date.now() - kept.at < KEEP_MS) { memo = kept; return Promise.resolve(kept.data); }
    } catch (e) { /* 保存できない端末でも動く */ }
    return fetchJSON(FORECAST).then(function (data) {
      if (!Array.isArray(data) || data.length < 2 || !data[0].timeSeries || !data[1].timeSeries) throw new Error('unexpected forecast format');
      memo = { at: Date.now(), data: data };
      try { sessionStorage.setItem('vf-jma-280000', JSON.stringify(memo)); } catch (e) { /* 容量不足などは無視 */ }
      return data;
    });
  }

  // 景色を見る時間帯に合う6時間ごとの降水確率（なければその日の最大）
  function popFor(ts, date, time) {
    var area = areaOf(ts, AREA);
    var want = time === 'dawn' ? [0, 6] : time === 'evening' ? [12, 18] : [6, 12];
    var all = [], pick = [];
    ts.timeDefines.forEach(function (d, i) {
      if (day(d) !== date) return;
      var v = num(area.pops[i]);
      if (v === null) return;
      all.push(v);
      if (want.indexOf(hour(d)) !== -1) pick.push(v);
    });
    var list = pick.length ? pick : all;
    return list.length ? Math.max.apply(null, list) : null;
  }

  function tagsFrom(code, text, wind) {
    var tags = [];
    var tel = (window.JMA_TELOPS || {})[code];
    if (tel && tel[2]) tags = tel[2].split(' ');
    var t = String(text || '');
    if (/雨|みぞれ/.test(t) && tags.indexOf('rain') === -1) tags.push('rain');
    if (/雪/.test(t) && tags.indexOf('snow') === -1) tags.push('snow');
    if (/雷/.test(t) && tags.indexOf('thunder') === -1) tags.push('thunder');
    if (/強く|暴風/.test(String(wind || '')) && tags.indexOf('wind') === -1) tags.push('wind');
    return tags;
  }

  function fromShort(f, date, time) {
    var ts0 = f.timeSeries[0], i = ts0.timeDefines.map(day).indexOf(date);
    if (i === -1) return null;
    var a = areaOf(ts0, AREA);
    var out = {
      source: 'short', issued: f.reportDatetime, code: a.weatherCodes[i],
      weatherJa: String(a.weathers[i] || '').replace(/　/g, ' '), windJa: String(a.winds[i] || '').replace(/　/g, ' '),
      tmin: null, tmax: null, pop: popFor(f.timeSeries[1], date, time)
    };
    var ts2 = f.timeSeries[2], temps = areaOf(ts2, POINT).temps;
    var issuedLate = day(f.reportDatetime) === date && hour(f.reportDatetime) >= 9;
    ts2.timeDefines.forEach(function (d, k) {
      if (day(d) !== date) return;
      // 00時の欄＝最低気温、09時の欄＝最高気温。当日の11時・17時発表では最低気温の欄は使わない（過ぎた値・空欄の代わり）
      if (hour(d) === 0 && !issuedLate) out.tmin = num(temps[k]);
      if (hour(d) === 9) out.tmax = num(temps[k]);
    });
    out.tags = tagsFrom(out.code, out.weatherJa, out.windJa);
    return out;
  }

  function fromWeekly(f, date) {
    var ts0 = f.timeSeries[0], i = ts0.timeDefines.map(day).indexOf(date);
    if (i === -1) return null;
    var a = areaOf(ts0, AREA), t = areaOf(f.timeSeries[1], POINT);
    var out = {
      source: 'weekly', issued: f.reportDatetime, code: a.weatherCodes[i], pop: num(a.pops[i]),
      reliability: a.reliabilities ? a.reliabilities[i] || '' : '',
      tmin: num(t.tempsMin[i]), tmax: num(t.tempsMax[i]),
      range: { minLo: num((t.tempsMinLower || [])[i]), minHi: num((t.tempsMinUpper || [])[i]), maxLo: num((t.tempsMaxLower || [])[i]), maxHi: num((t.tempsMaxUpper || [])[i]) }
    };
    out.tags = tagsFrom(out.code, '', '');
    return out;
  }

  // いまの神戸の気温（アメダス）。失敗しても予報の表示は続ける
  function now() {
    return fetch(AMEDAS + 'latest_time.txt', { cache: 'no-cache' }).then(function (r) { return r.text(); }).then(function (latest) {
      var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(latest.trim());
      if (!m) throw new Error('unexpected latest_time');
      var block = ('0' + Math.floor(Number(m[4]) / 3) * 3).slice(-2);
      return fetchJSON(AMEDAS + 'point/' + POINT + '/' + m[1] + m[2] + m[3] + '_' + block + '.json').then(function (obs) {
        var keys = Object.keys(obs).sort();
        for (var k = keys.length - 1; k >= 0; k--) {
          var v = obs[keys[k]].temp;
          if (v && v[1] === 0 && typeof v[0] === 'number') return { temp: v[0], at: keys[k].slice(8, 10) + ':' + keys[k].slice(10, 12) };
        }
        return null;
      });
    }).catch(function (e) { console.warn('[KobeWeather] AMeDAS', e); return null; });
  }

  /**
   * 旅行日の神戸の天気（気象庁）を返す
   * @param {string} date YYYY-MM-DD
   * @param {string} time dawn / day / evening（降水確率の時間帯を選ぶ）
   * @param {boolean} isToday 今日なら、アメダスのいまの気温も付ける
   */
  function forDate(date, time, isToday) {
    var month = Number(date.slice(5, 7));
    var normal = { source: 'normal', tmin: NORMALS[month - 1][1], tmax: NORMALS[month - 1][0], tags: [], pop: null };
    return forecastData().then(function (data) {
      var s = fromShort(data[0], date, time);
      var w = fromWeekly(data[1], date);
      var res = s || w;
      // 明後日などは短期予報に気温が無いので、週間予報の気温で補う（どちらも気象庁の予報そのまま）
      if (s && w && s.tmin === null && w.tmin !== null) s.tmin = w.tmin;
      if (s && w && s.tmax === null && w.tmax !== null) s.tmax = w.tmax;
      if (!res) return normal;
      return isToday ? now().then(function (n) { res.now = n; return res; }) : res;
    }).catch(function (e) {
      console.warn('[KobeWeather] forecast', e);
      if (window.Analytics && Analytics.track) Analytics.track('jma_error', { msg: String(e && e.message || e).slice(0, 80) });
      return { source: 'error', error: String(e && e.message || e), tags: [], tmin: null, tmax: null, pop: null };
    });
  }

  return { forDate: forDate, NORMALS: NORMALS };
})();
