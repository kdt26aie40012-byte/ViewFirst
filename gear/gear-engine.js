// 装備AI の判定：景色の表（gear-data.js）と、その日の気温・天気から服装と持ち物を決める
// ・AI は使わない（同じ入力なら必ず同じ答え）。安全に関わる「必ず持っていくもの」はここだけで決める
// ・判定の順番は調査資料 8.2：危険 → 暑さ → 濡れ・風 → 気温 → 活動 → 環境 → 予備
// ・標高で気温を計算して表示することはしない（予報の補正にあたるため）。服装を暖かくする段階だけを変える
var GearEngine = (function () {
  var EVENING = { dawn: 1, evening: 1, night: 1 };

  // 気温 → 段階（0: 30℃以上 … 7: 0℃未満）
  function bandOf(temp) {
    for (var i = 0; i < GEAR_BANDS.length; i++) if (temp >= GEAR_BANDS[i].min) return i;
    return GEAR_BANDS.length - 1;
  }

  // 標高による段階のずれ（約0.6℃/100m を、5℃ごとの段階に置きかえる。気温の値としては出さない）
  // 600m 前後で1段、1500m 前後で2段、2500m 前後で3段
  function elevShift(e) { return Math.max(0, Math.floor((e * 0.006 + 1.5) / 5)); }

  // 服の段階を決める気温：夜明け・夕方〜夜は最低気温、日中は最低と最高の間
  function pickTemp(tmin, tmax, time) {
    var hasMin = typeof tmin === 'number' && !isNaN(tmin), hasMax = typeof tmax === 'number' && !isNaN(tmax);
    if (!hasMin && !hasMax) return null;
    if (EVENING[time]) return hasMin ? { t: tmin, how: 'min' } : { t: tmax, how: 'one' };
    if (hasMin && hasMax) return { t: Math.round((tmin + tmax) / 2), how: 'avg' };
    return { t: hasMax ? tmax : tmin, how: 'one' };
  }

  // 子どもには大変な山登りか（登山道、または景色の表で climb を付けた「山や長い石段を歩いて登る」景色）
  function kidsMountain(spotId) {
    var p = GEAR_SPOTS[spotId];
    return !!p && (p.w === 'hike' || p.f.indexOf('climb') !== -1);
  }

  function List() { this.must = []; this.nice = []; }
  List.prototype.add = function (id, must) {
    var inMust = this.must.indexOf(id) !== -1, inNice = this.nice.indexOf(id) !== -1;
    if (must) {
      if (inNice) this.nice.splice(this.nice.indexOf(id), 1);
      if (!inMust) this.must.push(id);
    } else if (!inMust && !inNice) this.nice.push(id);
  };

  /**
   * @param {string} spotId
   * @param {{tmin:number|null, tmax:number|null, tags:string[], pop:number|null, time:string, month:number, kids:boolean}} input
   *   Open-Meteo のとき追加：feel（見る時間帯の体感温度の最低）, gust（最大瞬間風速 m/s）, uv（紫外線指数の最大）,
   *   snowDepth（積雪 m）, elevAdjusted: true（景色の標高での予報なので、服装の段階を標高でずらさない）
   *   見る人の設定：feelCold（寒がり＝服を1段暖かく）, feelHot（暑がり＝服を1段軽く。暑さの注意は弱めない）, elderly（高齢の方と一緒＝暑さの注意を1段強める）
   */
  function advise(spotId, input) {
    var p = GEAR_SPOTS[spotId];
    if (!p) return { known: false };
    var tags = input.tags || [];
    var has = function (x) { return tags.indexOf(x) !== -1; };
    var flag = function (x) { return p.f.indexOf(x) !== -1; };
    var late = !!EVENING[input.time];
    var snowSeason = p.s.indexOf(input.month) !== -1 || has('snow') || (typeof input.snowDepth === 'number' && input.snowDepth > 0);
    var pop = typeof input.pop === 'number' ? input.pop : null;
    // 雨：予報の文に「雨」があっても降水確率が低ければ「あるとよい」にとどめる。雪だけの予報は雨具ではなく雪の装備で考える
    var tagRain = has('rain');
    var rain = (tagRain && (pop === null || pop >= 50)) || (pop !== null && pop >= 50 && (tagRain || !has('snow'))) || flag('wet');
    var maybeRain = !rain && (tagRain || (pop !== null && pop >= 30 && !has('snow')));
    var exposed = flag('summit') || flag('sea') || flag('lake');
    // 山の上・海辺・ロープウェーは風で傘が使いにくいので、雨具はレインコートにする
    var rainGear = p.w === 'trail' || p.w === 'hike' || flag('wet') ? 'g_rainwear' : exposed || flag('ropeway') ? 'g_raincoat' : null;
    var onFoot = p.w === 'trail' || p.w === 'hike';

    var items = new List(), notes = [];
    var note = function (id, vars) { if (!notes.some(function (n) { return n.id === id; })) notes.push({ id: id, vars: vars || {} }); };

    // 1. 危険
    if (has('thunder')) note('n_thunder');
    note('n_alerts');

    // 気温と服の段階
    // 服の段階を決める気温：Open-Meteo なら見る時間帯の体感温度の最低（風の冷たさも入っている）
    var used = typeof input.feel === 'number' ? { t: Math.round(input.feel), how: 'feel' } : pickTemp(input.tmin, input.tmax, input.time);
    var shift = input.elevAdjusted ? 0 : elevShift(p.e);
    var personal = (input.feelCold ? 1 : 0) - (input.feelHot ? 1 : 0);   // 調査資料 3章「暑さ寒さに弱い人は慎重に」
    var band = used ? Math.max(0, Math.min(GEAR_BANDS.length - 1, bandOf(used.t) + shift + personal)) : null;
    if (band === null && snowSeason) band = 6;       // 気温が無くても、雪の時期の場所なら冬の服装にしておく

    // 2. 暑さ（最高気温で判定。山の上は段階のずれぶん弱める。WBGT は推測しない）
    var heat = 0;
    if (typeof input.tmax === 'number') {
      heat = input.tmax >= 31 ? 3 : input.tmax >= 28 ? 2 : input.tmax >= 25 ? 1 : 0;
      heat = Math.max(0, heat - shift);
      if (input.elderly && heat >= 1) heat = Math.min(3, heat + 1);   // 高齢の方は暑さの影響を受けやすい
    }
    if (heat >= 1) { items.add('g_water', true); note('n_wbgt'); }
    if (heat >= 2) {
      items.add('g_water_more', true); items.add('g_salt', true); items.add('g_cooling', false);
      note('n_heat'); note('n_heat_help');
    }
    if (heat >= 3) note('n_heat_strong');

    // 3. 濡れ・風
    if (rain) {
      items.add(rainGear || 'g_umbrella', true);
      items.add('g_change', onFoot || flag('wet'));
      note('n_wet');
      if (flag('river')) note('n_river');
    } else if (maybeRain) {
      items.add(rainGear || 'g_folding', false);
    }
    if (flag('wet')) note('n_wetland');
    if (has('wind')) {
      items.add('g_windbreaker', exposed || flag('ropeway'));
      if (typeof input.gust === 'number' && input.gust >= 15) note('n_gust', { g: Math.round(input.gust) }); else note('n_wind');
    }
    else if (exposed && (late || (band !== null && band >= 3))) { items.add('g_windbreaker', false); note('n_exposed'); }
    if (flag('ropeway')) note('n_ropeway');

    // 4. 気温 → 服装
    var layers = null;
    if (band !== null) {
      var b = GEAR_BANDS[band];
      layers = { base: b.base, mid: b.mid, outer: b.outer, bottom: b.bottom, shoes: null, acc: b.acc.slice() };
      if (shift > 0) note('n_elev', { e: p.e, n: shift });
      else if (input.elevAdjusted && p.e >= 300) note('n_elev_om', { e: p.e });
      if (band >= 7 && (exposed || has('wind'))) note('n_frost');
      if (band >= 6) items.add('g_kairo', false);
      if (late && band <= 4) note('n_evening');
    }

    // 5. 活動（足元）
    var shoes = p.w === 'hike' ? 's_hiking' : p.w === 'trail' || p.w === 'slope' ? 's_grip' : 's_walk';
    if (band !== null && band >= 6 && shoes === 's_walk') shoes = 's_warm';
    if (p.w === 'hike') {
      if (layers) { layers.base = 'b_dry'; layers.bottom = 'p_hike'; }
      ['g_rainwear', 'g_restlayer', 'g_map', 'g_light', 'g_water', 'g_food', 'g_firstaid', 'g_battery', 'g_plan', 'g_contact']
        .forEach(function (id) { items.add(id, true); });
      if (layers && rain) layers.outer = 'o_shell';
      note('n_hike');
      if (snowSeason) note('n_snow_mountain');
    } else if (p.w === 'trail') {
      items.add('g_water', true);
      if (p.e >= 500 || late) items.add('g_restlayer', false);
      if (input.month >= 5 && input.month <= 9) items.add('g_insect', false);
      note('n_trail');
    } else if (p.w === 'slope' && heat === 0) {
      items.add('g_water', false);
    }

    // 6. 環境
    if (snowSeason) {
      shoes = p.w === 'hike' ? 's_hiking' : 's_winter';
      items.add('g_cleats', onFoot || p.w === 'slope');
      items.add('g_spare', onFoot || has('snow'));
      items.add('g_wetbag', false);
      if (layers && layers.acc.indexOf('a_gloves') === -1) layers.acc.push('a_gloves');
      note('n_ice');
      if (!onFoot && !flag('summit') && band !== null && band >= 5) note('n_indoor');
    }
    if (flag('dark') && late) { items.add('g_light', true); note('n_dark'); }
    if (flag('bear')) { items.add('g_bell', true); note('n_bear'); }
    if (flag('volcano')) note('n_volcano');
    if (flag('ash')) { items.add('g_mask', true); items.add('g_glasses', true); note('n_ash'); }
    if (flag('noshade') && !late) {
      items.add('g_sunscreen', heat >= 1); note('n_noshade');
      if (layers && layers.acc.indexOf('a_hat') === -1) layers.acc.unshift('a_hat');
    } else if (has('sunny') && !late && (flag('sea') || heat >= 1)) items.add('g_sunscreen', false);
    // 紫外線（Open-Meteo の紫外線指数の最大。6以上は強い、3以上は中程度）
    if (typeof input.uv === 'number' && !late) {
      if (input.uv >= 6) {
        items.add('g_sunscreen', true); note('n_uv', { u: Math.round(input.uv) });
        if (layers && layers.acc.indexOf('a_hat') === -1) layers.acc.unshift('a_hat');
        if (layers && layers.acc.indexOf('a_sunglasses') === -1) layers.acc.push('a_sunglasses');
      } else if (input.uv >= 3) items.add('g_sunscreen', false);
    }
    if (flag('snowfield')) {
      items.add('g_sunscreen', true); note('n_snowfield');
      if (layers && layers.acc.indexOf('a_sunglasses') === -1) layers.acc.push('a_sunglasses');
    }
    if (flag('onsen')) { items.add('g_towel', false); if (band !== null && band >= 4) note('n_onsen'); }
    if (flag('shoesoff')) { shoes = 's_off'; note('n_shoesoff'); if (layers && band >= 5 && layers.acc.indexOf('a_socks') === -1) layers.acc.push('a_socks'); }

    // 7. 予備
    if (late && (exposed || p.e >= 300)) items.add('g_restlayer', false);
    if (late || onFoot) items.add('g_battery', p.w === 'hike');
    if (input.kids) note('n_kids');
    if (input.kids && kidsMountain(spotId)) note('n_kids_mountain');
    if (input.elderly) note('n_elderly');
    if (personal !== 0 && band !== null) note(personal > 0 ? 'n_feel_cold' : 'n_feel_hot');
    note('n_guide');

    if (layers) layers.shoes = shoes;
    // 神戸版の景色に風のときの注意（運休など）があれば、一般のロープウェーの注意は重ねて出さない
    var localNotes = (window.GEAR_KOBE_NOTES || {})[spotId] || [];
    if (localNotes.some(function (k) { return /wind/.test(k.when); })) notes = notes.filter(function (n) { return n.id !== 'n_ropeway'; });
    // 神戸版の景色ごとの注意（天気と結びつけたもの）
    var local = ((window.GEAR_KOBE_NOTES || {})[spotId] || []).filter(function (k) {
      return k.when.split(' ').some(function (w) {
        return w === 'always' || (w === 'cold' && (snowSeason || (band !== null && band >= 5))) ||
          (w === 'heat' && heat >= 1) || (w === 'rain' && rain) || has(w);
      });
    }).map(function (k) { return k.text; });

    return {
      known: true, profile: p, temp: used, band: band, shift: shift, heat: heat, rain: rain,
      layers: layers, shoes: shoes, must: items.must, nice: items.nice, notes: notes, local: local
    };
  }

  return { advise: advise, bandOf: bandOf, elevShift: elevShift, pickTemp: pickTemp, kidsMountain: kidsMountain };
})();
