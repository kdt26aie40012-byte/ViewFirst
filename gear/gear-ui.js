// 装備AI の画面：景色の画面に「服装・装備」の欄を出す（全国版・神戸版で共通）
//   全国版 … 旅行日の予報（最低・最高・天気・風）を手で入れる
//   神戸版 … 気象庁の予報・アメダスを自動で取る（kobe/js/weather.js）。取れないときは手で入れる
// 使い方：景色の画面の HTML に GearPanel.html(lang) を入れ、描いたあとで GearPanel.mount(ctx) を呼ぶ
//   GearPanel.html(lang) の lang は en / ko / zh / ja
//   ctx = { spot, lang, date: 'YYYY-MM-DD', today: 'YYYY-MM-DD', kids: boolean, kobe: boolean, track: function(name, data) }
var GearPanel = (function () {
  function T(ja, en, ko, zh) { return { ja: ja, en: en, ko: ko, zh: zh }; }
  // 神戸版の天気表示の文言
  var K = {
    kw_loading: T('予報を取得しています…', 'Getting the forecast…', '예보를 가져오는 중…', '正在取得預報…'),
    kw_head: T('神戸の予報（気象庁）{d}', 'Kobe forecast (JMA) {d}', '고베 예보 (일본 기상청) {d}', '神戶預報（日本氣象廳）{d}'),
    kw_minmax: T('最低 {a}℃ ／ 最高 {b}℃', 'Low {a}°C / High {b}°C', '최저 {a}℃ / 최고 {b}℃', '最低 {a}℃ ／ 最高 {b}℃'),
    kw_range: T('（予想の幅 最低 {a}〜{b}℃・最高 {c}〜{d}℃）', '(range: low {a}–{b}°C, high {c}–{d}°C)', '(예상 범위 최저 {a}~{b}℃·최고 {c}~{d}℃)', '（預測範圍 最低 {a}～{b}℃・最高 {c}～{d}℃）'),
    kw_pop: T('降水確率 {p}%', 'Chance of rain {p}%', '강수 확률 {p}%', '降雨機率 {p}%'),
    kw_rel: T('信頼度 {r}', 'Reliability {r}', '신뢰도 {r}', '可信度 {r}'),
    kw_issued: T('{t} 発表', 'Issued {t}', '{t} 발표', '{t} 發布'),
    kw_now: T('いまの神戸 {t}℃（{at} 観測・アメダス）', 'Kobe now {t}°C (observed {at}, AMeDAS)', '지금 고베 {t}℃ ({at} 관측·AMeDAS)', '神戶目前 {t}℃（{at} 觀測・AMeDAS）'),
    kw_normal: T('予報は7日先まで。この日は神戸の平年値（1991〜2020年の平均）最低 {a}℃・最高 {b}℃ で考えました。天気は分からないので、雨具は直前の予報で決めてください。', 'Forecasts only cover 7 days, so Kobe’s normals (1991–2020 average) of low {a}°C and high {b}°C were used. The weather is unknown, so decide on rain gear from the forecast closer to the day.', '예보는 7일 앞까지입니다. 이날은 고베 평년값(1991~2020년 평균) 최저 {a}℃·최고 {b}℃로 판단했습니다. 날씨는 알 수 없으니 우비는 직전 예보로 정하세요.', '預報僅涵蓋7天，此日以神戶平年值（1991～2020年平均）最低 {a}℃・最高 {b}℃ 判斷。天氣未知，雨具請依出發前的預報決定。'),
    kw_error: T('気象庁のデータを取得できませんでした。旅行日の予報を下に入れてください。', 'Could not get JMA data. Please enter the forecast for your travel day below.', '일본 기상청 데이터를 가져오지 못했습니다. 아래에 여행일 예보를 입력하세요.', '無法取得日本氣象廳資料，請在下方輸入旅行日的預報。'),
    kw_source: T('出典：気象庁ホームページ（天気予報・アメダス・過去の気象データ）。服装の提案は、気象庁の予報をもとに ViewFirst が作ったもので、気象庁が作ったものではありません。', 'Source: Japan Meteorological Agency website (forecasts, AMeDAS, past weather data). The clothing advice is made by ViewFirst from JMA forecasts; it is not made by JMA.', '출처: 일본 기상청 홈페이지 (일기예보·AMeDAS·과거 기상 데이터). 옷차림 제안은 기상청 예보를 바탕으로 ViewFirst가 만든 것이며 기상청이 만든 것이 아닙니다.', '資料來源：日本氣象廳網站（天氣預報、AMeDAS、過去氣象資料）。服裝建議由 ViewFirst 依氣象廳預報製作，並非氣象廳製作。'),
    kw_nomin: T('今日の最低気温の予報はもう発表されないため、夜の冷え込みは神戸の平年の最低気温 {t}℃ で見積もりました。', 'Today’s low is no longer in the forecast, so Kobe’s normal low of {t}°C was used for the cold after dark.', '오늘의 최저 기온 예보는 더 이상 발표되지 않아 밤 추위는 고베 평년 최저 기온 {t}℃로 판단했습니다.', '今天的最低氣溫已不再發布預報，因此夜間低溫以神戶平年最低氣溫 {t}℃ 估算。'),
    om_head: T('景色の場所の予報（Open-Meteo）{d}・見る時間帯 {a}〜{b}時', 'Forecast for the view itself (Open-Meteo) {d}, {a}:00–{b}:00', '풍경 장소의 예보 (Open-Meteo) {d}·보는 시간대 {a}~{b}시', '景點本身的預報（Open-Meteo）{d}・觀賞時段 {a}～{b}時'),
    om_vals: T('{w} · 気温 {air}℃（体感 {feel}℃）· 降水確率 {pop}% · 風 {wind}m/s（瞬間 {gust}m/s）', '{w} · {air}°C (feels {feel}°C) · rain {pop}% · wind {wind} m/s (gusts {gust} m/s)', '{w} · 기온 {air}℃ (체감 {feel}℃) · 강수 확률 {pop}% · 바람 {wind}m/s (순간 {gust}m/s)', '{w} · 氣溫 {air}℃（體感 {feel}℃）· 降雨機率 {pop}% · 風 {wind}公尺/秒（陣風 {gust}公尺/秒）'),
    om_day: T('この日の最低 {a}℃ ／ 最高 {b}℃ · 紫外線指数 最大 {u}{snow}', 'Day low {a}°C / high {b}°C · UV index up to {u}{snow}', '이날 최저 {a}℃ / 최고 {b}℃ · 자외선 지수 최대 {u}{snow}', '當天最低 {a}℃ ／ 最高 {b}℃ · 紫外線指數最高 {u}{snow}'),
    om_snow: T(' · 積雪 約{s}cm', ' · snow on ground ~{s} cm', ' · 적설 약 {s}cm', ' · 積雪約{s}公分'),
    om_meta: T('標高約{e}m の地点で計算 · {t} 取得', 'Calculated for about {e} m above sea level · retrieved {t}', '해발 약 {e}m 지점으로 계산 · {t} 취득', '以海拔約{e}公尺的地點計算 · {t} 取得'),
    om_range: T('景色の場所の予報（Open-Meteo）は16日先までです。この日の予報はまだありません。', 'Forecasts for the view itself (Open-Meteo) cover 16 days. There is no forecast for this date yet.', '풍경 장소의 예보(Open-Meteo)는 16일 앞까지입니다. 이날 예보는 아직 없습니다.', '景點本身的預報（Open-Meteo）僅涵蓋16天，此日尚無預報。'),
    om_error: T('Open-Meteo から予報を取得できませんでした。', 'Could not get the forecast from Open-Meteo.', 'Open-Meteo에서 예보를 가져오지 못했습니다.', '無法從 Open-Meteo 取得預報。'),
    om_jma: T('参考：気象庁の神戸（市街地）の予報 {txt}', 'For reference — JMA forecast for central Kobe: {txt}', '참고: 기상청 고베(시내) 예보 {txt}', '參考：氣象廳神戶（市區）預報 {txt}'),
    om_credit: T('<a href="https://open-meteo.com/" target="_blank" rel="noopener">Weather data by Open-Meteo.com</a>（<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>）。', '<a href="https://open-meteo.com/" target="_blank" rel="noopener">Weather data by Open-Meteo.com</a> (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>).', '<a href="https://open-meteo.com/" target="_blank" rel="noopener">Weather data by Open-Meteo.com</a> (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>).', '<a href="https://open-meteo.com/" target="_blank" rel="noopener">Weather data by Open-Meteo.com</a>（<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>）。'),
    kw_safety: T('安全情報', 'Safety info', '안전 정보', '安全資訊'),
    kw_city: T('山の上の景色でも、気温は神戸の街（標高5m）の予報です。', 'Even for mountain views, the temperature is the forecast for central Kobe (5 m above sea level).', '산 위 풍경이라도 기온은 고베 시내(해발 5m) 예보입니다.', '即使是山上的景點，氣溫也是神戶市區（海拔5公尺）的預報。')
  };
  var MAIN = { '1': T('晴れ', 'Sunny', '맑음', '晴'), '2': T('くもり', 'Cloudy', '흐림', '陰'), '3': T('雨', 'Rain', '비', '雨'), '4': T('雪', 'Snow', '눈', '雪') };
  var TAGW = { rain: T('雨', 'rain', '비', '雨'), snow: T('雪', 'snow', '눈', '雪'), thunder: T('雷', 'thunder', '천둥', '雷'), wind: T('強風', 'strong wind', '강풍', '強風') };
  var memo = {};       // 全国版で手入力した値（景色と日付ごと）
  var PREF_KEY = 'viewfirst.gear.prefs';
  function prefs() { try { return JSON.parse(localStorage.getItem(PREF_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function savePrefs(p) { try { localStorage.setItem(PREF_KEY, JSON.stringify(p)); } catch (e) { /* 保存できない端末でもその場では効く */ } }
  var session = null;   // localStorage が使えない端末用

  var ctx = null;
  function lang() { return ctx.lang || 'en'; }
  function pick(o) { return o[lang()] || o.en || o.ja; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fill(s, vars) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] !== undefined && vars[k] !== null ? vars[k] : m; }); }
  function tx(id, vars) { return fill(pick(GEAR_TEXT[id] || K[id] || { en: id }), vars); }

  function weatherLabel(code, tags) {
    var tel = (window.JMA_TELOPS || {})[code];
    if (tel && lang() === 'ja') return tel[0];
    if (tel && lang() === 'en') return tel[1];
    var main = MAIN[String(code || '').charAt(0)];
    var extra = (tags || []).filter(function (x) { return TAGW[x] && (!main || pick(TAGW[x]) !== pick(main)); }).map(function (x) { return pick(TAGW[x]); });
    return (main ? pick(main) : '') + (extra.length ? ' · ' + extra.join(' · ') : '');
  }

  function html(langCode) {
    var title = GEAR_TEXT.ui_title[langCode] || GEAR_TEXT.ui_title.en;
    return '<section class="panel gear" id="gear-panel"><h2>🧥 ' + esc(title) + '</h2><div class="gear-body"></div></section>';
  }

  // ---------- 全国版の入力欄 ----------
  function form(v) {
    var opts = ['sunny', 'cloudy', 'rain', 'snow', 'thunder'].map(function (w) {
      return '<option value="' + w + '"' + (v.w === w ? ' selected' : '') + '>' + esc(tx('ui_w_' + w)) + '</option>';
    }).join('');
    return '<div class="gear-form">' +
      '<p class="muted small">' + esc(tx('ui_input_hint')) + ' <a href="https://www.jma.go.jp/bosai/forecast/" target="_blank" rel="noopener">' + esc(tx('ui_forecast_link')) + ' ↗</a></p>' +
      '<label>' + esc(tx('ui_tmin')) + '<input type="number" inputmode="decimal" step="1" class="gear-tmin" value="' + (v.tmin === null || v.tmin === undefined ? '' : v.tmin) + '"></label>' +
      '<label>' + esc(tx('ui_tmax')) + '<input type="number" inputmode="decimal" step="1" class="gear-tmax" value="' + (v.tmax === null || v.tmax === undefined ? '' : v.tmax) + '"></label>' +
      '<label>' + esc(tx('ui_weather')) + '<select class="gear-w">' + opts + '</select></label>' +
      '<label class="gear-check"><input type="checkbox" class="gear-windy"' + (v.windy ? ' checked' : '') + '> ' + esc(tx('ui_windy')) + '</label>' +
      '<button type="button" class="chip" data-gear="apply">' + esc(tx('ui_apply')) + '</button></div>';
  }

  function readForm(root) {
    var n = function (sel) { var x = root.querySelector(sel).value; return x === '' ? null : Number(x); };
    return { tmin: n('.gear-tmin'), tmax: n('.gear-tmax'), w: root.querySelector('.gear-w').value, windy: root.querySelector('.gear-windy').checked };
  }

  function tagsOfForm(v) {
    var t = { sunny: ['sunny'], cloudy: [], rain: ['rain'], snow: ['snow'], thunder: ['rain', 'thunder'] }[v.w] || [];
    return v.windy ? t.concat('wind') : t;
  }

  // ---------- 神戸版の天気表示 ----------
  function kobeLines(wx) {
    var d = ctx.date.slice(5).replace('-', '/');
    if (wx.source === 'normal') return ['<p>' + esc(tx('kw_normal', { a: wx.tmin, b: wx.tmax })) + '</p>'];
    if (wx.source === 'error') return ['<p class="gear-err">' + esc(tx('kw_error')) + '</p>'];
    var parts = [lang() === 'ja' && wx.weatherJa ? wx.weatherJa : weatherLabel(wx.code, wx.tags)];
    if (wx.tmin !== null || wx.tmax !== null) parts.push(tx('kw_minmax', { a: wx.tmin === null ? '–' : wx.tmin, b: wx.tmax === null ? '–' : wx.tmax }));
    if (wx.pop !== null && wx.pop !== undefined) parts.push(tx('kw_pop', { p: wx.pop }));
    if (wx.reliability) parts.push(tx('kw_rel', { r: wx.reliability }));
    var lines = ['<p><b>' + esc(tx('kw_head', { d: d })) + '</b><br>' + esc(parts.join(' · ')) + '</p>'];
    var extra = [];
    if (wx.range && wx.range.minLo !== null) extra.push(tx('kw_range', { a: wx.range.minLo, b: wx.range.minHi, c: wx.range.maxLo, d: wx.range.maxHi }));
    if (wx.windJa && lang() === 'ja') extra.push(wx.windJa);
    if (wx.now) extra.push(tx('kw_now', { t: wx.now.temp, at: wx.now.at }));
    if (wx.issued) extra.push(tx('kw_issued', { t: wx.issued.slice(5, 16).replace('T', ' ').replace('-', '/') }));
    lines.push('<p class="muted small">' + extra.map(esc).join(' · ') + '</p>');
    return lines;
  }

  // ---------- 結果 ----------
  function noteText(n) {
    var s = esc(tx(n.id, n.vars));
    if (n.id === 'n_wbgt') s += ' <a href="https://www.wbgt.env.go.jp/' + (lang() === 'ja' ? '' : 'en/') + '" target="_blank" rel="noopener">' + esc(tx('ui_wbgt_link')) + ' ↗</a>';
    if (n.id === 'n_alerts') s += ' <a href="https://www.jma.go.jp/bosai/warning/' + (ctx.kobe ? '#area_type=class20s&area_code=2810000' : '') + '" target="_blank" rel="noopener">' + esc(tx('ui_alert_link')) + ' ↗</a>';
    return s;
  }

  function clothesRows(r) {
    var rows = [];
    if (r.layers) {
      [['ui_base', r.layers.base], ['ui_mid', r.layers.mid], ['ui_outer', r.layers.outer], ['ui_bottom', r.layers.bottom]].forEach(function (x) {
        rows.push([tx(x[0]), x[1] ? tx(x[1]) : tx('ui_none')]);
      });
    }
    rows.push([tx('ui_shoes'), tx(r.shoes)]);
    if (r.layers && r.layers.acc.length) rows.push([tx('ui_acc'), r.layers.acc.map(function (a) { return tx(a); }).join(lang() === 'ja' ? '、' : ', ')]);
    return rows;
  }

  function resultHtml(r, basis) {
    if (!r.known) return '<p class="muted">' + esc(tx('ui_unregistered')) + '</p>';
    var rows = clothesRows(r);
    var list = function (ids) { return ids.length ? '<ul class="gear-items">' + ids.map(function (id) { return '<li>' + esc(tx(id)) + '</li>'; }).join('') + '</ul>' : '<p class="muted small">' + esc(tx('ui_nothing')) + '</p>'; };
    var notes = r.local.map(function (t) { return '<li>' + esc(pick(t)) + '</li>'; }).concat(r.notes.map(function (n) { return '<li>' + noteText(n) + '</li>'; }));
    var used = !r.temp ? tx('ui_no_temp') : r.temp.how === 'feel' ? tx('ui_used_feel', r.temp.vars) : tx(r.temp.how === 'min' ? 'ui_used_min' : r.temp.how === 'avg' ? 'ui_used_avg' : 'ui_used_one', { t: r.temp.t });
    return '<div class="gear-basis">' + basis.join('') + '<p class="muted small">' + esc(used) + '</p></div>' +
      '<h3>' + esc(tx('ui_clothes')) + '</h3><dl class="gear-clothes">' +
      rows.map(function (x) { return '<dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd>'; }).join('') + '</dl>' +
      '<h3>' + esc(tx('ui_must')) + '</h3>' + list(r.must) +
      (r.nice.length ? '<h3>' + esc(tx('ui_nice')) + '</h3>' + list(r.nice) : '') +
      '<h3>' + esc(tx('ui_notes')) + '</h3><ul class="gear-notes">' + notes.join('') + '</ul>' +
      '<div class="gear-ai"><button type="button" class="ghost" data-gear="ai">🤖 ' + esc(tx('ui_ai')) + '</button>' +
      '<p class="muted small">' + esc(tx('ui_ai_note', { size: GearLLM.modelSize() })) + '</p><p class="gear-ai-text" hidden></p></div>' +
      '<p class="muted small">' + esc(tx('ui_research')) + (ctx.om ? ' ' + tx('om_credit') : '') + (ctx.kobe ? ' ' + esc(tx('kw_source')) : '') + '</p>';
  }

  function inputFor(tmin, tmax, tags, pop) {
    var pr = session || prefs();
    return { tmin: tmin, tmax: tmax, tags: tags, pop: pop, time: ctx.spot.time, month: Number(ctx.date.slice(5, 7)), kids: !!ctx.kids,
      feelCold: !!pr.cold, feelHot: !!pr.hot, elderly: !!pr.elderly };
  }

  // 自分に合わせる（寒がり・暑がり・高齢の方と一緒）。押すとその場で考え直す
  function prefRow() {
    var pr = session || prefs();
    return '<div class="gear-prefs"><span class="muted small">' + esc(tx('ui_me')) + '</span>' + ['cold', 'hot', 'elderly'].map(function (k) {
      return '<button type="button" class="chip' + (pr[k] ? ' selected' : '') + '" aria-pressed="' + !!pr[k] + '" data-gear="pref" data-value="' + k + '">' + esc(tx('ui_' + k)) + '</button>';
    }).join('') + '</div>';
  }

  // AI に渡す文（見る人の言語で）
  function aiContext(r, weatherText) {
    var notes = r.local.map(pick).concat(r.notes.filter(function (n) { return n.id !== 'n_guide' && n.id !== 'n_alerts'; }).map(function (n) { return tx(n.id, n.vars); }));
    return {
      lang: lang(),
      place: pick(ctx.spot.name) + ' (' + pick(ctx.spot.area) + ')',
      weather: weatherText + (r.temp ? ' / ' + r.temp.t + '°C' : ''),
      clothes: clothesRows(r).map(function (x) { return x[0] + ': ' + x[1]; }),
      must: r.must.map(function (id) { return tx(id); }),
      nice: r.nice.map(function (id) { return tx(id); }),
      notes: notes.slice(0, 6)
    };
  }

  function draw(root, r, basis, weatherText, extraTop) {
    var body = root.querySelector('.gear-body');
    body.innerHTML = '<p class="muted small">' + esc(tx('ui_lead')) + '</p>' + prefRow() + (extraTop || '') + resultHtml(r, basis);
    root.onclick = function (e) {
      var el = e.target.closest('[data-gear]');
      if (!el) return;
      if (el.getAttribute('data-gear') === 'apply') {
        memo[ctx.spot.id + ctx.date] = readForm(root);
        update(root);
      } else if (el.getAttribute('data-gear') === 'pref') {
        var pr = session || prefs(), k = el.getAttribute('data-value');
        pr[k] = !pr[k];
        if (k === 'cold' && pr.cold) pr.hot = false;
        if (k === 'hot' && pr.hot) pr.cold = false;
        session = pr; savePrefs(pr);
        mount(ctx);
      } else if (el.getAttribute('data-gear') === 'ai') runAI(root, el, r, weatherText);
    };
  }

  function runAI(root, btn, r, weatherText) {
    var out = root.querySelector('.gear-ai-text');
    btn.disabled = true;
    out.hidden = false;
    out.textContent = tx('ui_ai_loading', { p: 0 });
    if (ctx.track) ctx.track('gear_ai', { spot: ctx.spot.id });
    GearLLM.explain(aiContext(r, weatherText), function (text) { out.textContent = text; }, function (p) {
      out.textContent = tx('ui_ai_loading', { p: p });
    }).then(function (text) {
      out.textContent = text + '\n\n' + tx('ui_ai_caution');
    }).catch(function (e) {
      console.warn('[GearLLM]', e);
      out.textContent = tx('ui_ai_fail');
      btn.disabled = false;
    });
  }

  // 全国版の手入力（Open-Meteo の予報が無い日・取れないとき）
  function update(root, note) {
    var v = memo[ctx.spot.id + ctx.date] || { tmin: null, tmax: null, w: 'sunny', windy: false };
    var r = GearEngine.advise(ctx.spot.id, inputFor(v.tmin, v.tmax, tagsOfForm(v), null));
    draw(root, r, (note ? ['<p class="gear-err">' + esc(note) + '</p>'] : []).concat([form(v)]), tx('ui_w_' + v.w) + (v.windy ? ', ' + tx('ui_windy') : ''));
  }

  function num1(x) { return x === null || x === undefined ? '–' : Math.round(x * 10) / 10; }
  function hhmm(ms) { var d = new Date(ms + 9 * 3600 * 1000); return ('0' + d.getUTCHours()).slice(-2) + ':' + ('0' + d.getUTCMinutes()).slice(-2); }

  // Open-Meteo の予報（景色の場所・標高・見る時間帯）で決める
  function fromOpenMeteo(om, extraBasis) {
    var input = inputFor(om.tmin, om.tmax, om.tags, om.pop);
    input.feel = om.feelMin; input.gust = om.gust; input.uv = om.uv; input.snowDepth = om.snowDepth; input.elevAdjusted = true;
    var r = GearEngine.advise(ctx.spot.id, input);
    if (r.temp && r.temp.how === 'feel') r.temp.vars = { t: r.temp.t, a: om.visit.from, b: om.visit.to, air: num1(om.airMin) };
    var w = GearWeather.label(om.code, lang());
    var basis = (extraBasis || []).concat([
      '<p><b>' + esc(tx('om_head', { d: ctx.date.slice(5).replace('-', '/'), a: om.visit.from, b: om.visit.to })) + '</b><br>' +
      esc(tx('om_vals', { w: w, air: num1(om.airMin), feel: num1(om.feelMin), pop: om.pop === null ? '–' : om.pop, wind: num1(om.wind), gust: num1(om.gust) })) + '</p>',
      '<p class="muted small">' + esc(tx('om_day', { a: num1(om.tmin), b: num1(om.tmax), u: num1(om.uv), snow: om.snowDepth > 0 ? tx('om_snow', { s: Math.round(om.snowDepth * 100) }) : '' })) +
      ' · ' + esc(tx('om_meta', { e: Math.round(om.elevation), t: hhmm(om.fetchedAt) })) + '</p>'
    ]);
    var wText = w + ', ' + num1(om.airMin) + '°C (feels ' + num1(om.feelMin) + '°C), rain ' + om.pop + '%, gusts ' + num1(om.gust) + ' m/s';
    return { r: r, basis: basis, wText: wText };
  }

  function mount(c) {
    ctx = c;
    var root = document.getElementById('gear-panel');
    if (!root) return;
    if (!GEAR_SPOTS[ctx.spot.id]) { root.querySelector('.gear-body').innerHTML = '<p class="muted">' + esc(tx('ui_unregistered')) + '</p>'; return; }
    root.querySelector('.gear-body').innerHTML = '<p class="muted small">' + esc(tx('kw_loading')) + '</p>';
    var mine = ctx;
    var gone = function () { return ctx !== mine || !document.body.contains(root); };   // 別の画面に移っていたら描かない
    // 歩く時間の長い景色は、見る時間帯を延ばして予報を見る（登山は約5時間、遊歩道・山道は約2時間半）
    var w = GEAR_SPOTS[ctx.spot.id].w, visit = ctx.visit;
    if (visit && (w === 'hike' || w === 'trail')) visit = { from: visit.from, to: visit.to + (w === 'hike' ? 300 : 150) };
    var omP = GearWeather.forSpot(ctx.spot, ctx.date, visit);

    if (!ctx.kobe) {
      omP.then(function (om) {
        if (gone()) return;
        ctx.om = om.ok;
        if (!om.ok) { update(root, tx(om.reason === 'range' ? 'om_range' : 'om_error')); return; }
        var x = fromOpenMeteo(om);
        draw(root, x.r, x.basis, x.wText);
      });
      return;
    }

    // 神戸版：Open-Meteo（景色ごと）＋ 気象庁の神戸の予報（参考・Open-Meteo が無いときの代わり）＋ 区に発表中の警報・注意報
    var alertP = ctx.date === ctx.today && window.KobeSafety ? KobeSafety.forSpot(ctx.spot.id) : Promise.resolve(null);
    Promise.all([omP, KobeWeather.forDate(ctx.date, ctx.spot.time, ctx.date === ctx.today), alertP]).then(function (all) {
      var om = all[0], wx = all[1], al = all[2];
      if (gone()) return;
      var alertTags = al && al.known ? al.tags || [] : [];
      var alertLine = !al ? '' : '<p class="' + (al.known ? (al.active.length ? 'gear-alert' : 'muted small') : 'gear-err') + '">⚠ ' + esc(al.known ? al.text : KobeSafety.unknownText()) + ' <a href="#/ai/safety">' + esc(tx('kw_safety')) + '</a></p>';
      ctx.om = om.ok;
      if (om.ok) {
        alertTags.forEach(function (x) { if (om.tags.indexOf(x) === -1) om.tags.push(x); });
        var ref = [];
        if (wx.source === 'short' || wx.source === 'weekly') {
          var j = (lang() === 'ja' && wx.weatherJa ? wx.weatherJa : weatherLabel(wx.code, wx.tags)) + ' · ' +
            tx('kw_minmax', { a: wx.tmin === null ? '–' : wx.tmin, b: wx.tmax === null ? '–' : wx.tmax }) + (wx.pop !== null && wx.pop !== undefined ? ' · ' + tx('kw_pop', { p: wx.pop }) : '');
          ref.push('<p class="muted small">' + esc(tx('om_jma', { txt: j })) + (wx.now ? ' · ' + esc(tx('kw_now', { t: wx.now.temp, at: wx.now.at })) : '') + '</p>');
        }
        var x = fromOpenMeteo(om, [alertLine]);
        draw(root, x.r, x.basis.concat(ref), x.wText);
        return;
      }
      // Open-Meteo が無い日（16日より先）・取れないとき：気象庁の神戸の予報（7日先まで）→ 平年値
      var omNote = '<p class="muted small">' + esc(tx(om.reason === 'range' ? 'om_range' : 'om_error')) + '</p>';
      alertTags.forEach(function (x) { if ((wx.tags || []).indexOf(x) === -1) (wx.tags = wx.tags || []).push(x); });
      if (wx.source === 'error') {
        update(root);
        root.querySelector('.gear-basis').insertAdjacentHTML('afterbegin', alertLine + omNote + kobeLines(wx).join(''));
        return;
      }
      // 当日の昼以降は最低気温の予報が出ない。夜明け・夜に見る景色で最高気温を使うと薄着になるので、平年の最低気温を使う
      var tmin = wx.tmin, noMin = false;
      if (tmin === null && wx.source !== 'normal' && ctx.spot.time !== 'day') {
        tmin = KobeWeather.NORMALS[Number(ctx.date.slice(5, 7)) - 1][1];
        noMin = true;
      }
      var r = GearEngine.advise(ctx.spot.id, inputFor(tmin, wx.tmax, wx.tags, wx.pop));
      var basis = [alertLine, omNote].concat(kobeLines(wx)).concat(noMin ? ['<p class="muted small">' + esc(tx('kw_nomin', { t: tmin })) + '</p>'] : [])
        .concat(r.shift > 0 ? ['<p class="muted small">' + esc(tx('kw_city')) + '</p>'] : []);
      var wText = wx.source === 'normal' ? 'Kobe normals (no forecast yet)' : weatherLabel(wx.code, wx.tags) + (wx.pop !== null && wx.pop !== undefined ? ', rain ' + wx.pop + '%' : '');
      draw(root, r, basis, wText);
    });
  }

  return { html: html, mount: mount };
})();
