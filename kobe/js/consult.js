// AIアシスタントの「相談する」（#/ai/consult）— 決まったルールで答える相談の窓口（LLM は使わない）
// ・質問の言葉（4言語）から、聞きたいこと（おすすめ・保存した旅程・天気・帰りの最終便・食事・安全情報）と景色を読み取る
// ・答えの材料は、保存した旅程・食事カード・安全情報（気象庁など）・天気予報（Open-Meteo）・景色のデータだけ。
//   時刻は景色の画面と同じ計算（engine.js の buildPlan）なので、画面の表示と食い違わない
// ・おすすめは、見頃・その日の運行・天気予報（屋外か屋内か）を合わせて選ぶ
// ・入力した文は外に送らない。計測（同意した人だけ）には、読み取った聞きたいことの種類だけを記録する
var Consult = (function () {
  function T(ja, en, ko, zh) { return { ja: ja, en: en, ko: ko, zh: zh }; }
  var S = {
    tab: T('相談する', 'Ask', '상담하기', '諮詢'),
    lead: T('質問を入れるか、下のボタンを選んでください。AI（LLM）ではなく決まったルールで答えます。保存した旅程・食事カード・安全情報・天気予報をもとにし、入力は外に送りません。',
      'Type a question or tap a button below. Answers come from fixed rules (no AI model), based on your saved trips, food card, safety information and the weather forecast. Nothing you type is sent out.',
      '질문을 입력하거나 아래 버튼을 고르세요. AI(LLM)가 아니라 정해진 규칙으로 답하며, 저장한 일정·식사 카드·안전 정보·일기예보를 바탕으로 합니다. 입력 내용은 외부로 보내지 않습니다.',
      '請輸入問題或選擇下方按鈕。回答依固定規則產生（不使用AI模型），根據已儲存的行程、飲食卡、安全資訊與天氣預報。輸入內容不會外傳。'),
    placeholder: T('例：おすすめは？ 雨でも行ける？ 帰りの最終は？', 'e.g. Where should I go? Is rain a problem? When is the last ride back?', '예: 추천은? 비가 와도 괜찮아? 막차는?', '例：推薦哪裡？下雨能去嗎？回程末班幾點？'),
    send: T('送る', 'Send', '보내기', '送出'),
    q_rec: T('おすすめの景色は？', 'Which view do you recommend?', '추천 풍경은?', '推薦哪個風景？'),
    q_trips: T('保存した旅程を確かめたい', 'Check my saved trips', '저장한 일정 확인', '確認已儲存的行程'),
    q_wx: T('天気は大丈夫？', 'How is the weather?', '날씨는 괜찮아?', '天氣如何？'),
    q_last: T('帰りの最終便は？', 'When is the last ride back?', '돌아오는 막차는?', '回程末班幾點？'),
    q_food: T('食事やアレルギーは大丈夫？', 'What about food and allergies?', '식사·알레르기는 괜찮아?', '飲食與過敏要注意什麼？'),
    q_safety: T('いまの安全情報は？', 'Current safety information?', '지금 안전 정보는?', '目前的安全資訊？'),
    thinking: T('調べています…', 'Checking…', '확인하는 중…', '查詢中…'),
    unknown: T('うまく読み取れませんでした。次のことに答えられます：おすすめの景色、保存した旅程、天気、帰りの最終便、食事・アレルギー、安全情報。景色の名前（例：掬星台、ハーバーランド）を入れると、その景色について答えます。',
      'Sorry, I did not catch that. I can answer about: recommended views, your saved trips, the weather, the last ride back, food and allergies, and safety information. Add a view’s name (e.g. Kikuseidai, Harborland) to ask about that view.',
      '잘 이해하지 못했습니다. 추천 풍경, 저장한 일정, 날씨, 막차, 식사·알레르기, 안전 정보에 답할 수 있습니다. 풍경 이름(예: 기쿠세이다이, 하버랜드)을 넣으면 그 풍경에 대해 답합니다.',
      '抱歉，無法理解。我可以回答：推薦風景、已儲存的行程、天氣、回程末班、飲食與過敏、安全資訊。輸入風景名稱（例：掬星台、港灣樂園）即可詢問該風景。'),
    noTrips: T('保存した旅程はまだありません（今日以降）。「旅程を一緒に考える」や景色のページで保存できます。', 'You have no saved trips from today on. Save one in “Plan a trip together” or on a view page.', '오늘 이후 저장한 일정이 없습니다. \'함께 일정 짜기\'나 풍경 페이지에서 저장할 수 있습니다.', '目前沒有今天以後的已儲存行程。可在「一起規劃行程」或風景頁儲存。'),
    noTripsFor: T('{name}の保存した旅程はありません。旅行日 {d} で答えます。', 'No saved trip for {name}, so here is {d} (your travel date).', '{name}의 저장한 일정이 없어 여행일 {d} 기준으로 답합니다.', '沒有{name}的已儲存行程，以旅行日 {d} 回答。'),
    tripLine: T('{hotel}を {dep} に出発 → {arr} に展望地点。', 'Leave {hotel} at {dep} → at the viewpoint by {arr}.', '{hotel}에서 {dep} 출발 → {arr} 전망 지점.', '{dep} 從{hotel}出發 → {arr} 抵達觀景點。'),
    lastLine: T('帰りは {t} までに展望地点を出る（{line}の最終便に合わせた時刻）。', 'Leave the viewpoint by {t} to get back ({line} last service).', '돌아가려면 {t}까지 전망 지점을 나서야 합니다({line} 막차 기준).', '回程須在 {t} 前離開觀景點（依{line}末班）。'),
    lastFree: T('帰りの最終便で決まる時刻はありません（徒歩などで帰れる）。', 'No last-service limit on the way back (you can walk back).', '돌아오는 막차 제한이 없습니다(걸어서 돌아올 수 있음).', '回程沒有末班限制（可步行返回）。'),
    recIntro: T('{d} のおすすめ（見頃・その日の運行・天気予報から選びました）：', 'Recommended for {d} (chosen from season, that day’s services and the weather forecast):', '{d} 추천(제철·그날 운행·일기예보로 골랐습니다):', '{d} 的推薦（依觀賞季節、當天營運與天氣預報挑選）：'),
    recNoWx: T('この日の天気予報はまだ無い（16日先まで）ので、見頃と運行だけで選びました。', 'There is no forecast for this day yet (up to 16 days ahead), so these are chosen by season and services only.', '이날 일기예보가 아직 없어(16일 앞까지) 제철과 운행만으로 골랐습니다.', '此日尚無天氣預報（最多16天），僅依觀賞季節與營運挑選。'),
    recNone: T('{d} に行ける景色が見つかりませんでした（運休・休業など）。日付を変えて聞いてください。', 'No view is reachable on {d} (closures etc.). Try another date.', '{d}에 갈 수 있는 풍경이 없습니다(운휴·휴무 등). 날짜를 바꿔 물어보세요.', '{d} 沒有可前往的風景（停駛、休館等），請換個日期。'),
    recPlan: T('「旅程を一緒に考える」で、選んだ景色の旅程を組み立てられます。', 'Use “Plan a trip together” to build a plan for the view you pick.', '\'함께 일정 짜기\'에서 고른 풍경의 일정을 짤 수 있습니다.', '可在「一起規劃行程」為選定的風景排行程。'),
    why_season: T('見頃', 'in season', '제철', '觀賞季節'),
    why_off: T('見頃外', 'off season', '제철 아님', '非觀賞季節'),
    why_good: T('天気が適している', 'good weather for it', '날씨가 적합', '天氣適合'),
    why_caution: T('天気に注意', 'weather: take care', '날씨 주의', '天氣需注意'),
    why_inside: T('屋外は天気が悪いが屋内から見られる', 'bad weather outside, but viewable indoors', '야외는 날씨가 나쁘지만 실내에서 볼 수 있음', '戶外天氣不佳，但可在室內觀賞'),
    why_bad: T('天気が適さない', 'weather not suitable', '날씨가 적합하지 않음', '天氣不適合'),
    why_last: T('帰りの最終便に注意', 'watch the last service back', '막차 주의', '注意回程末班'),
    wxNoTarget: T('保存した旅程が無いので、旅行日 {d} の天気でおすすめを選びました。', 'You have no saved trips, so here are recommendations using the weather on {d} (your travel date).', '저장한 일정이 없어 여행일 {d}의 날씨로 추천을 골랐습니다.', '沒有已儲存的行程，因此依旅行日 {d} 的天氣挑選推薦。'),
    foodNone: T('食事カードはまだ設定されていません。「食事カード」のタブで、食事の決まりやアレルギーを選ぶと、お店で見せる日本語のカードができます。', 'Your food card is not set up yet. In the “Food card” tab, choose your dietary needs and allergies to get a Japanese card to show at restaurants.', '식사 카드가 아직 설정되지 않았습니다. \'식사 카드\' 탭에서 식사 제한과 알레르기를 고르면 가게에서 보여 줄 일본어 카드가 만들어집니다.', '尚未設定飲食卡。在「飲食卡」分頁選擇飲食限制與過敏原，即可產生在餐廳出示的日文卡片。'),
    foodHave: T('食事カードの内容：{list}。お店では食事カードの画面を見せてください（店員がカードを見て答えます）。', 'Your food card: {list}. Show the card screen at restaurants (the staff look at it and answer).', '식사 카드 내용: {list}. 가게에서는 식사 카드 화면을 보여 주세요(직원이 카드를 보고 답합니다).', '飲食卡內容：{list}。在餐廳請出示飲食卡畫面（店員看卡片後回答）。'),
    foodNoData: T('このアプリには各店のメニューの原材料のデータはありません。対応できるかは、カードを見せて店員に確かめてください。アレルギーは調理器具などからの混入にも気をつけてください。', 'This app has no ingredient data for each restaurant’s menu. Show the card and confirm with the staff. For allergies, also watch for cross-contact.', '이 앱에는 각 가게 메뉴의 원재료 데이터가 없습니다. 카드를 보여 주고 직원에게 확인하세요. 알레르기는 조리 기구 등을 통한 혼입에도 주의하세요.', '本App沒有各店菜單的原料資料。請出示卡片向店員確認。過敏者也請留意交叉接觸。'),
    foodPlaces: T('{d} {name} の近くの店（{t} の営業）：', 'Places near {name} on {d} (open at {t}?):', '{d} {name} 근처 가게({t} 영업):', '{d} {name} 附近的店（{t} 營業狀況）：'),
    foodCardLink: T('食事カードを開く', 'Open the food card', '식사 카드 열기', '開啟飲食卡'),
    safetyLink: T('安全情報のタブを開く', 'Open the safety tab', '안전 정보 탭 열기', '開啟安全資訊分頁'),
    safetyAlert: T('神戸市に警報が出ています。安全情報のタブで区と種類を確かめてください。', 'Warnings are in effect in Kobe. Check the wards and types in the safety tab.', '고베시에 경보가 발표 중입니다. 안전 정보 탭에서 구와 종류를 확인하세요.', '神戶市已發布警報，請在安全資訊分頁確認區域與種類。'),
    openView: T('景色のページ', 'View page', '풍경 페이지', '風景頁')
  };
  // 景色の呼び方（4言語）。名前の一部・地名・施設名
  var ALIAS = {
    'kobe-maya': ['掬星台', '摩耶', 'maya', 'kikuseidai', '마야', '기쿠세이다이'],
    'kobe-rokko': ['六甲', 'rokko', '롯코'],
    'kobe-arima': ['有馬', 'arima', '아리마'],
    'kobe-nunobiki-herb': ['ハーブ', 'herb', '허브', '香草'],
    'kobe-nunobiki-falls': ['布引の滝', '滝', 'waterfall', 'falls', '폭포', '瀑布'],
    'kobe-kitano': ['北野', '異人館', 'kitano', 'ijinkan', '기타노', '이진칸'],
    'kobe-meriken': ['メリケン', 'ポートタワー', 'meriken', 'port tower', '메리켄', '포트 타워', '포트타워', '美利堅', '港塔'],
    'kobe-harborland': ['ハーバーランド', '観覧車', 'harborland', 'ferris', 'umie', '하버랜드', '관람차', '港灣', '摩天輪'],
    'kobe-nankinmachi': ['南京町', '中華街', 'nankinmachi', 'chinatown', '난킨마치', '차이나타운'],
    'kobe-sumaura': ['須磨浦', 'sumaura', '스마우라'],
    'kobe-maiko': ['舞子', '明石海峡', 'maiko', 'akashi', '마이코', '아카시', '明石'],
    'kobe-suma-rikyu': ['離宮', 'バラ', 'rikyu', 'rose', '리큐', '장미', '玫瑰']
  };
  // 聞きたいことの言葉（4言語）
  var INTENT = {
    recommend: ['おすすめ', 'オススメ', 'お勧め', 'どこに行', 'どこへ行', 'どこがいい', 'recommend', 'suggest', 'where should', 'best view', '추천', '어디', '推薦', '推荐', '哪裡', '哪里', '去哪'],
    trips: ['旅程', '予定', '保存', 'trip', 'itinerar', 'schedule', 'saved', '일정', '여정', '行程', '計畫', '计划'],
    weather: ['天気', '雨', '雪', '強風', '風が', '風は', '風速', '晴', '曇', '台風', '颳風', '風大', '風很', 'weather', ' rain', 'rainy', 'snow', 'wind', 'forecast', 'sunny', 'cloud', '날씨', '비가', '비 ', '눈이', '바람', '태풍', '天氣', '下雨', '颱風', '晴天'],
    last: ['最終', '終電', '帰り', '何時まで', 'last', 'return', 'get back', 'way back', '막차', '돌아', '末班', '回程'],
    food: ['食', 'ごはん', 'ご飯', 'アレルギー', 'ベジ', 'ハラル', 'レストラン', 'お店', 'food', ' eat ', ' eat?', 'eating', 'restaurant', 'allerg', 'vegetarian', 'vegan', 'halal', 'meal', '음식', '식당', '식사', '알레르기', '먹', '채식', '할랄', '吃', '餐', '過敏', '过敏', '素食', '清真'],
    safety: ['安全', '警報', '注意報', '地震', '津波', '災害', '避難', 'クマ', '熊', 'safety', 'safe', 'warning', 'alert', 'earthquake', 'tsunami', 'bear', 'emergency', '안전', '경보', '지진', '쓰나미', '곰', '피난', '警报', '海嘯', '避難']
  };
  var ORDER = ['safety', 'recommend', 'trips', 'weather', 'last', 'food'];
  var log = [], seq = 0;

  function s(id, vars) {
    var str = L(S[id]);
    if (vars) Object.keys(vars).forEach(function (k) { str = str.split('{' + k + '}').join(vars[k]); });
    return str;
  }
  function has(q, words) { return words.some(function (w) { return q.indexOf(w.toLowerCase()) !== -1; }); }
  function detect(text) {
    var q = ' ' + String(text).toLowerCase() + ' ';
    var intents = ORDER.filter(function (k) { return has(q, INTENT[k]); });
    var spots = Object.keys(ALIAS).filter(function (id) { return has(q, ALIAS[id]); });
    return { intents: intents, spot: spots.length ? findSpot(spots[0]) : null };
  }

  // ---------- 材料 ----------
  function upcomingTrips(spot) {
    var today = todayString();
    return P().trips.filter(function (trip) { return findSpot(trip.spotId) && trip.date >= today && parseDate(trip.date) && (!spot || trip.spotId === spot.id); })
      .sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  }
  // 旅程の対象：保存した旅程（景色の指定があればその景色）。無ければ、景色の指定があれば旅行日のその景色
  function targets(spot) {
    var trips = upcomingTrips(spot);
    if (trips.length) return { list: trips.map(function (trip) { var sp = findSpot(trip.spotId); return { spot: sp, date: parseDate(trip.date), hotel: hotelById(trip.hotel) || hotelById(sp.hotels[0]) }; }) };
    if (spot) return { list: [{ spot: spot, date: curDate(), hotel: spotHotel(spot) }], note: s('noTripsFor', { name: L(spot.name), d: curDate().str }) };
    return { list: [] };
  }
  function head(x) {
    return '<b>' + esc(x.date.str) + ' <a href="#/spot/' + x.spot.id + '/' + x.date.str + '">' + esc(L(x.spot.name)) + '</a></b> ' + dayBadge(x.spot, x.date, x.hotel);
  }
  function visitOf(plan) { return { from: plan.target - 30, to: plan.viewEnd }; }
  function mealTime(spot, plan) {
    return spot.mealAt ? toMin(spot.mealAt) : spot.mealRel !== undefined ? plan.target + spot.mealRel : spot.time === 'evening' ? plan.viewEnd : 12 * 60;
  }
  function wrap(items, extra) {
    return (items.length ? '<ul class="consult-list">' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>' : '') + (extra || '');
  }
  function p(text) { return '<p>' + esc(text) + '</p>'; }

  // ---------- 答え ----------
  function ansTrips(spot) {
    var tg = targets(spot);
    if (!tg.list.length) return Promise.resolve(p(s('noTrips')));
    return Promise.resolve(note(tg) + wrap(tg.list.map(function (x) {
      var plan = buildPlan(x.spot, x.hotel, x.date);
      if (dayStatus(x.spot, x.date, x.hotel) === 'closed') return head(x) + '<br>⚠ ' + esc(closedReasons(x.spot, x.hotel, x.date).join(' '));
      return head(x) + '<br>' + esc(s('tripLine', { hotel: L(x.hotel.short || x.hotel.name), dep: formatMinutes(plan.out.depart), arr: formatMinutes(plan.target) })) + ' ' + lastText(plan);
    })));
  }
  function lastText(plan) {
    if (plan.ret.closed) return esc(t('kBackClosed', { line: L(plan.ret.leg.name) }));
    if (plan.ret.unknown) return esc(t('kBackUnknown', { line: L(plan.ret.leg.name) }));
    if (plan.ret.latest === null || plan.ret.latest === undefined) return esc(s('lastFree'));
    return esc(s('lastLine', { t: formatMinutes(plan.ret.latest), line: plan.ret.limitBy ? L(plan.ret.limitBy.name) : '' })) +
      (plan.missLast ? ' <span class="badge caution">⚠ ' + esc(t('kMissLastWarn')) + '</span>' : '');
  }
  function ansLast(spot) {
    var tg = targets(spot);
    if (!tg.list.length) return Promise.resolve(p(s('noTrips')));
    return Promise.resolve(note(tg) + wrap(tg.list.map(function (x) {
      return head(x) + '<br>' + lastText(buildPlan(x.spot, x.hotel, x.date));
    })));
  }
  function ansWeather(spot) {
    var tg = targets(spot);
    if (!tg.list.length) return ansRecommend(s('wxNoTarget', { d: curDate().str }));
    var pre = note(tg);
    return Promise.all(tg.list.map(function (x) {
      var plan = buildPlan(x.spot, x.hotel, x.date);
      return GearWeather.forSpot(x.spot, x.date.str, visitOf(plan)).then(function (om) { return head(x) + '<br>' + weatherFitHtml(x.spot, om); });
    })).then(function (items) { return pre + wrap(items); });
  }
  // おすすめ：見頃・その日の運行・天気予報（屋外か屋内か）から点数を付けて上位3つ
  function ansRecommend(note) {
    var d = curDate(), kids = hasKids();
    var cands = SPOTS.filter(function (sp) { return !(kids && sp.kids && sp.kids.level === 'avoid') && dayStatus(sp, d) !== 'closed'; });
    if (!cands.length) return Promise.resolve(p(s('recNone', { d: d.str })));
    return Promise.all(cands.map(function (sp) {
      var plan = buildPlan(sp, spotHotel(sp), d);
      return GearWeather.forSpot(sp, d.str, visitOf(plan)).then(function (om) { return { spot: sp, plan: plan, om: om, fit: weatherFit(sp, om) }; });
    })).then(function (rows) {
      var WX = { good: 3, indoor: 2, inside: 1, caution: 1, unknown: 0, bad: -4 };
      rows.forEach(function (r) { r.score = (inSeason(r.spot, d.m) ? 2 : 0) + WX[r.fit.level] + (r.plan.missLast ? -1 : 0); });
      rows.sort(function (a, b) { return b.score - a.score; });
      var noWx = rows.every(function (r) { return r.fit.level === 'unknown'; });
      var top = rows.slice(0, 3);
      return (note ? p(note) : '') + p(s('recIntro', { d: d.str })) + (noWx ? p(s('recNoWx')) : '') + wrap(top.map(function (r) {
        var why = [s(inSeason(r.spot, d.m) ? 'why_season' : 'why_off')];
        if (r.fit.level === 'good' || r.fit.level === 'indoor') why.push(s('why_good'));
        else if (r.fit.level === 'caution') why.push(s('why_caution'));
        else if (r.fit.level === 'inside') why.push(s('why_inside'));
        else if (r.fit.level === 'bad') why.push(s('why_bad'));
        if (r.plan.missLast) why.push(s('why_last'));
        return '<b><a href="#/spot/' + r.spot.id + '/' + d.str + '">' + esc(L(r.spot.name)) + '</a></b> — ' + esc(why.join(' · ')) +
          (noWx ? '' : '<br>' + weatherFitHtml(r.spot, r.om));   // 一部だけ予報が取れなかった景色にも「取得できませんでした」を出す
      }), '<p class="muted small">' + esc(s('recPlan')) + ' <a href="#/ai/plan">' + esc(t('kAiPlanTab')) + '</a></p>');
    });
  }
  function ansFood(spot) {
    var diet = P().diet, allergies = P().allergies;
    var labels = DIET_ITEMS.filter(function (x) { return diet.indexOf(x.id) !== -1; }).map(function (x) { return L(x.label); })
      .concat(allergies.map(function (i) { return L(ALLERGENS[i]); }));
    var out = labels.length ? p(s('foodHave', { list: labels.join(P().lang === 'ja' || P().lang === 'zh' ? '・' : ', ') })) + p(s('foodNoData')) : p(s('foodNone'));
    var tg = targets(spot);
    tg.list.forEach(function (x) {
      if (!x.spot.places.length) return;
      var plan = buildPlan(x.spot, x.hotel, x.date), at = mealTime(x.spot, plan);
      out += '<p><b>' + esc(s('foodPlaces', { d: x.date.str, name: L(x.spot.name), t: formatMinutes(at) })) + '</b></p><ul class="list">' +
        x.spot.places.map(function (pid) { return placeRow(placeById(pid), at, x.date); }).join('') + '</ul>';
    });
    return Promise.resolve(out + '<p><a href="#/ai/food">🍽 ' + esc(s('foodCardLink')) + '</a></p>');
  }
  function ansSafety() {
    return Promise.all([KobeSafety.facts(), KobeSafety.level ? KobeSafety.level() : Promise.resolve(null)]).then(function (r) {
      var facts = r[0], lv = r[1];
      return (lv ? '<p class="safety-fail">⚠ ' + esc(s('safetyAlert')) + '</p>' : '') + wrap(facts.map(esc)) +
        '<p><a href="#/ai/safety">⚠ ' + esc(s('safetyLink')) + '</a></p>';
    });
  }
  // 景色だけが書かれていたとき：その景色の旅程（保存した旅程か旅行日）と天気
  function ansSpot(spot) {
    return Promise.all([ansTrips(spot), ansWeather(spot)]).then(function (r) { return r[0] + r[1]; });
  }

  // 「旅程が無いので旅行日で答えます」の前置きは、1つの答えに1回だけ出す
  var noteShown = false;
  function note(tg) {
    if (!tg.note || noteShown) return '';
    noteShown = true;
    return p(tg.note);
  }
  function answer(text) {
    var dt = detect(text);
    noteShown = false;
    // 保存した旅程も景色の指定も無いとき、天気の答えはおすすめになるので、おすすめと同時に聞かれたら1つにする
    if (dt.intents.indexOf('recommend') !== -1 && dt.intents.indexOf('weather') !== -1 && !targets(dt.spot).list.length) {
      dt.intents = dt.intents.filter(function (k) { return k !== 'weather'; });
    }
    var jobs = dt.intents.map(function (k) {
      return k === 'recommend' ? ansRecommend() : k === 'trips' ? ansTrips(dt.spot) : k === 'weather' ? ansWeather(dt.spot) :
        k === 'last' ? ansLast(dt.spot) : k === 'food' ? ansFood(dt.spot) : ansSafety();
    });
    if (!jobs.length) jobs = [dt.spot ? ansSpot(dt.spot) : Promise.resolve(p(s('unknown')))];
    Analytics.track('consult', { intent: dt.intents.join(',') || (dt.spot ? 'spot' : 'unknown'), spot: dt.spot ? dt.spot.id : undefined });
    return Promise.all(jobs).then(function (parts) { return parts.join('<hr>'); });
  }

  // ---------- 画面 ----------
  function html() {
    var chips = ['q_safety', 'q_rec', 'q_trips', 'q_wx', 'q_last', 'q_food'];
    return '<section class="panel consult">' +
      '<p class="muted small">' + esc(s('lead')) + '</p>' +
      '<div class="settings inline">' + dateField() + '</div>' +
      '<div class="consult-log" aria-live="polite">' + log.map(function (e) {
        return me(e.q) + '<div class="bubble bot consult-a" id="ca-' + e.id + '">' + e.html + '</div>';
      }).join('') + '</div>' +
      '<div class="consult-input"><input type="text" id="consult-q" maxlength="200" autocomplete="off" placeholder="' + esc(s('placeholder')) + '" aria-label="' + esc(s('tab')) + '">' +
      '<button type="button" class="primary" data-action="consult-send">' + esc(s('send')) + '</button></div>' +
      '<div class="choices">' + chips.map(function (k) { return '<button type="button" class="chip" data-action="consult-ask" data-value="' + esc(s(k)) + '">' + esc(s(k)) + '</button>'; }).join('') + '</div>' +
      '</section>';
  }
  function ask(text, rerender) {
    text = String(text || '').trim();
    if (!text) return;
    var e = { id: ++seq, q: text, html: '<span class="muted small">' + esc(s('thinking')) + '</span>' };
    log.push(e);
    if (log.length > 20) log.shift();
    rerender();
    Promise.resolve().then(function () { return answer(text); }).then(function (h) { e.html = h; }   // 途中の例外でも「調べています…」のまま止めない
      , function (err) { console.warn('[Consult]', err); e.html = p(s('unknown')); }).then(function () {
      var el = document.getElementById('ca-' + e.id);
      if (el) { el.innerHTML = e.html; el.scrollIntoView({ block: 'nearest' }); }
    });
  }
  // 入力欄で Enter を押したら送る
  function mount(rerender) {
    var input = document.getElementById('consult-q');
    if (!input) return;
    input.addEventListener('keydown', function (ev) {
      // Safari は変換を確定した Enter で isComposing が false になるので、keyCode 229 も見る
      if (ev.key === 'Enter' && !ev.isComposing && ev.keyCode !== 229) { ev.preventDefault(); ask(input.value, rerender); }
    });
    var last = document.querySelector('.consult-log .consult-a:last-child');
    if (last) last.scrollIntoView({ block: 'nearest' });
  }
  return { html: html, ask: ask, mount: mount, detect: detect, tab: function () { return s('tab'); } };
})();
