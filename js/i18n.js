// UI文言（英語・韓国語・繁体字・日本語）
var LANGS = [
  { code: 'en', label: 'English', short: 'EN', html: 'en' },
  { code: 'ko', label: '한국어', short: '한국어', html: 'ko' },
  { code: 'zh', label: '繁體中文', short: '中文', html: 'zh-Hant' },
  { code: 'ja', label: '日本語', short: '日本語', html: 'ja' }
];

var STRINGS = {
  appName: { en: 'ViewFirst', ko: 'ViewFirst', zh: 'ViewFirst', ja: 'ViewFirst' },
  appSub: {
    en: 'Scenery-first travel in Japan',
    ko: '풍경에서 시작하는 일본 여행',
    zh: '從風景出發的日本旅行',
    ja: '景色から始める日本旅'
  },
  chooseLang: {
    en: 'Choose your language',
    ko: '언어를 선택하세요',
    zh: '請選擇語言',
    ja: '言語を選択してください'
  },
  langButton: { en: 'Language', ko: '언어', zh: '語言', ja: '言語' },
  // デモ広告
  adLabel: { en: 'Ad · Demo', ko: '광고 · 데모', zh: '廣告・示範', ja: '広告（デモ）' },
  adDemoNote: {
    en: 'Demo ad slot. This organization is not an advertiser.',
    ko: '데모 광고 자리입니다. 이 단체는 광고주가 아닙니다.',
    zh: '示範用廣告欄位，此單位並非廣告主。',
    ja: 'デモ用の広告枠です。この団体は広告主ではありません。'
  },
  adHeadline: {
    en: 'Start your trip from the view you want to see.',
    ko: '보고 싶은 풍경에서 여행을 시작하세요.',
    zh: '從想看的風景，開始你的旅程。',
    ja: '見たい景色から、旅をはじめよう。'
  },
  adLead: {
    en: 'Pick a view, and we plan your stay, food and timing backwards from it.',
    ko: '풍경만 고르면 숙소·식사·시간 배분까지 거꾸로 계획합니다.',
    zh: '只要選風景，住宿、餐食與時間分配都幫你倒推規劃。',
    ja: '景色を選ぶだけで、泊まる場所・食事・時間配分まで逆算してプランニング。'
  },
  adCta: { en: 'Pick a view', ko: '풍경 고르기', zh: '選選看風景', ja: '景色を選んでみる' },
  adSiteHeadline: {
    en: 'Plan your visit to {name}',
    ko: '{name} 여행 정보',
    zh: '{name}的旅遊資訊',
    ja: '{name}の旅の情報'
  },
  adSiteLead: {
    en: 'Latest seasons, events and access on the official site.',
    ko: '최신 볼거리·행사·교통 정보는 공식 사이트에서.',
    zh: '最新花期、活動與交通資訊，請見官方網站。',
    ja: '見頃・イベント・アクセスの最新情報は公式サイトで。'
  },
  adSiteCta: { en: 'Visit official site', ko: '공식 사이트 보기', zh: '前往官方網站', ja: '公式サイトを見る' },
  adTripExpHeadline: {
    en: 'Book experiences near your view',
    ko: '풍경 근처 체험 예약',
    zh: '預約風景附近的體驗',
    ja: '景色の近くで体験を予約'
  },
  adTripExpLead: {
    en: 'Tea ceremony, kimono, cooking classes and local tours, ready for today or tomorrow.',
    ko: '다도·기모노·요리 교실·현지 투어를 오늘이나 내일로 바로.',
    zh: '茶道、和服、料理教室與在地導覽，今天明天都能訂。',
    ja: '茶道・着物・料理教室・現地ツアーを、今日や明日の予定に。'
  },
  adTripExpCta: { en: 'Find experiences', ko: '체험 찾기', zh: '尋找體驗', ja: '体験を探す' },
  adTripPassHeadline: {
    en: 'Save on trains with a rail pass',
    ko: '철도 패스로 교통비 절약',
    zh: '用鐵路周遊券省下車資',
    ja: '鉄道パスで移動をおトクに'
  },
  adTripPassLead: {
    en: 'Unlimited JR rides, including most shinkansen, for visitors to Japan.',
    ko: '방일 여행자용, 신칸센을 포함한 JR 열차 무제한 이용.',
    zh: '訪日旅客專用，可無限次搭乘含新幹線的JR列車。',
    ja: '訪日旅行者向け。新幹線を含むJR線が乗り放題。'
  },
  adTripPassCta: { en: 'See rail passes', ko: '패스 보기', zh: '查看周遊券', ja: 'パスを見る' },
  adQr: { en: 'QR code to the site', ko: '사이트 QR 코드', zh: '網站 QR 碼', ja: 'サイトへのQRコード' },
  tagline: {
    en: 'Pick the view you want to see. We work back from it to plan your stay, food and timing.',
    ko: '보고 싶은 풍경을 고르세요. 숙소·음식·시간은 풍경에서 거꾸로 계산해 드립니다.',
    zh: '先選想看的風景，住宿、美食與時間由我們從風景倒推安排。',
    ja: '見たい景色を選ぶだけ。宿・食・時間を景色から逆算します。'
  },
  region: {
    en: 'Demo region: Tajima & Harima, Hyogo',
    ko: '데모 지역: 효고현 다지마·하리마',
    zh: '示範地區：兵庫縣但馬・播磨',
    ja: 'デモ地域：兵庫県 但馬・播磨'
  },
  startChat: {
    en: 'Find a view by chatting',
    ko: '대화로 풍경 찾기',
    zh: '用對話尋找風景',
    ja: '対話で景色を探す'
  },
  browse: { en: 'All views', ko: '모든 풍경', zh: '所有風景', ja: 'すべての景色' },
  travelDate: { en: 'Travel date', ko: '여행 날짜', zh: '旅行日期', ja: '旅行日' },
  inSeason: { en: 'In season', ko: '제철', zh: '當季', ja: '見頃' },
  offSeason: { en: 'Off season', ko: '비수기', zh: '非當季', ja: '見頃外' },
  bestSeason: { en: 'Best season', ko: '추천 시기', zh: '最佳季節', ja: '見頃' },
  yearRound: { en: 'All year', ko: '연중', zh: '全年', ja: '通年' },
  back: { en: '← Back', ko: '← 뒤로', zh: '← 返回', ja: '← 戻る' },
  planTitle: { en: 'Your timing', ko: '시간 계획', zh: '時間安排', ja: '時間の計画' },
  sunrise: { en: 'Sunrise', ko: '일출', zh: '日出', ja: '日の出' },
  sunset: { en: 'Sunset', ko: '일몰', zh: '日落', ja: '日の入り' },
  beThere: {
    en: 'Be at the viewpoint by',
    ko: '전망 지점 도착 목표',
    zh: '請在此時間前抵達觀景點',
    ja: 'ビューポイント到着目標'
  },
  viewpoint: { en: 'Viewpoint', ko: '전망 지점', zh: '觀景點', ja: 'ビューポイント' },
  staysTitle: {
    en: 'Where to stay — worked back from the view',
    ko: '숙소 — 풍경에서 거꾸로 계산',
    zh: '住宿 — 從風景倒推',
    ja: '宿 — 景色から逆算'
  },
  leaveAt: { en: 'Leave at', ko: '출발', zh: '出發', ja: '出発' },
  approx: {
    en: 'approx. {n} min by {mode}',
    ko: '{mode}(으)로 약 {n}분',
    zh: '{mode}約 {n} 分鐘',
    ja: '{mode}で約{n}分'
  },
  mode_taxi: { en: 'taxi / car', ko: '택시·자동차', zh: '計程車／開車', ja: 'タクシー・車' },
  mode_train: { en: 'train', ko: '전철', zh: '電車', ja: '電車' },
  mode_walk: { en: 'walking', ko: '도보', zh: '步行', ja: '徒歩' },
  searchStays: { en: 'Search stays on the map', ko: '지도에서 숙소 찾기', zh: '在地圖上找住宿', ja: '地図で宿を探す' },
  foodTitle: { en: 'Local specialties', ko: '지역 명물', zh: '在地名產', ja: '地域の名物' },
  findFood: {
    en: 'Find restaurants on the map',
    ko: '지도에서 식당 찾기',
    zh: '在地圖上找餐廳',
    ja: '地図で飲食店を探す'
  },
  openNote: {
    en: 'Opening hours change by day and season. Check them on the map before you go.',
    ko: '영업시간은 요일·계절에 따라 달라집니다. 가기 전에 지도에서 확인하세요.',
    zh: '營業時間依日期與季節而異，出發前請在地圖上確認。',
    ja: '営業時間は曜日や季節で変わります。出かける前に地図で確認してください。'
  },
  directions: {
    en: 'Directions in Google Maps',
    ko: 'Google 지도로 길 안내',
    zh: '用 Google 地圖導航',
    ja: 'Googleマップで道案内'
  },
  safety: { en: 'Safety & notes', ko: '안전·주의 사항', zh: '安全與注意事項', ja: '安全・注意事項' },
  earlyWarn: {
    en: 'Very early start. Book a taxi the night before — trains and buses may not be running yet.',
    ko: '매우 이른 출발입니다. 전날 밤에 택시를 예약하세요. 전철·버스가 아직 운행하지 않을 수 있습니다.',
    zh: '出發時間非常早。請在前一晚預約計程車，電車與公車可能尚未發車。',
    ja: '非常に早い出発です。前夜にタクシーを予約してください。電車・バスはまだ動いていない場合があります。'
  },
  offSeasonWarn: {
    en: 'Your date is outside the best season, so the view may look different.',
    ko: '선택한 날짜는 추천 시기가 아니므로 풍경이 다르게 보일 수 있습니다.',
    zh: '您選的日期不在最佳季節，風景可能與介紹不同。',
    ja: '選んだ日は見頃の時期ではないため、景色が異なる場合があります。'
  },
  dietTitle: { en: 'Food card for staff', ko: '직원에게 보여줄 음식 카드', zh: '給店員看的飲食卡', ja: '店員さんに見せる食事カード' },
  dietNav: { en: 'Food card', ko: '음식 카드', zh: '飲食卡', ja: '食事カード' },
  dietNote: {
    en: 'This app only shows halal or allergy information that a shop or certifier has confirmed. Until then, show this card and ask.',
    ko: '이 앱은 가게나 인증 기관이 확인한 할랄·알레르기 정보만 표시합니다. 그 전까지는 이 카드를 보여 주고 물어보세요.',
    zh: '本應用只顯示店家或認證機構確認過的清真與過敏資訊。在此之前，請出示此卡詢問。',
    ja: 'このアプリは、店舗や認証機関が確認したハラル・アレルギー情報だけを表示します。それまではこのカードを見せて確認してください。'
  },
  dietPick: { en: 'What applies to you?', ko: '해당하는 항목을 고르세요', zh: '請選擇適用項目', ja: '当てはまるものを選んでください' },
  allergyPick: { en: 'Allergies', ko: '알레르기', zh: '過敏原', ja: 'アレルギー' },
  showStaff: { en: 'Show this to staff', ko: '직원에게 보여 주세요', zh: '請出示給店員', ja: '店員さんに見せてください' },
  meaning: { en: 'Meaning', ko: '의미', zh: '意思', ja: '意味' },
  noneSelected: {
    en: 'Select at least one item above.',
    ko: '위에서 한 가지 이상 선택하세요.',
    zh: '請在上方至少選擇一項。',
    ja: '上で1つ以上選んでください。'
  },
  demoNote: {
    en: 'Prototype with demo data. Travel times and seasons are estimates — check official information before you travel.',
    ko: '데모 데이터를 사용한 시제품입니다. 이동 시간과 시기는 추정치이므로 여행 전에 공식 정보를 확인하세요.',
    zh: '此為使用示範資料的原型。交通時間與季節皆為估計值，出發前請確認官方資訊。',
    ja: 'デモデータを使った試作版です。所要時間や見頃は目安なので、旅行前に公式情報を確認してください。'
  },
  adKobeHeadline: {
    en: 'Kobe, timed to the last ride home.',
    ko: '고베: 돌아오는 막차 케이블카까지 거꾸로 계산.',
    zh: '神戶：連回程末班纜車都幫你倒推。',
    ja: '神戸の夜景も温泉も、帰りの最終便まで逆算。'
  },
  adKobeCta: { en: 'Open Kobe edition', ko: '고베판 열기', zh: '開啟神戶版', ja: '神戸版を開く' },
  kobePlanTitle: { en: 'Plan this view in detail', ko: '이 풍경을 자세히 계획하기', zh: '詳細規劃這個風景', ja: 'この景色をくわしく計画する' },
  kobePlanBody: {
    en: 'The Kobe edition works back from real bus, cable car and ropeway timetables — first and last services, closures, and real hotels and restaurants.',
    ko: '고베판은 실제 버스·케이블카·로프웨이 시간표(첫차·막차·운휴)와 실제 숙소·음식점으로 거꾸로 계산합니다.',
    zh: '神戶版依據真實的公車、纜車與空中纜車時刻（首班、末班、停駛）及真實住宿與餐廳來倒推。',
    ja: '神戸版では、実際のバス・ケーブル・ロープウェーの始発と最終便、運休日、実在の宿と店まで使って逆算します。'
  },
  kobePlanCta: { en: 'Open in Kobe edition', ko: '고베판에서 열기', zh: '在神戶版開啟', ja: '神戸版で開く' },
  kobeEdition: { en: 'Kobe edition (in-depth demo)', ko: '고베판 (심층 데모)', zh: '神戶版（深度示範）', ja: '神戸版（1地域を深く作り込んだデモ）' },
  // 対話
  chatHello: {
    en: 'Hi! What kind of view would you like to see?',
    ko: '안녕하세요! 어떤 풍경을 보고 싶으세요?',
    zh: '您好！想看什麼樣的風景呢？',
    ja: 'こんにちは！どんな景色を見たいですか？'
  },
  chatWhen: { en: 'When are you traveling?', ko: '언제 여행하세요?', zh: '什麼時候出發呢？', ja: 'いつ旅行しますか？' },
  chatTime: {
    en: 'What time of day do you prefer?',
    ko: '어느 시간대가 좋으세요?',
    zh: '喜歡哪個時段呢？',
    ja: 'どの時間帯が好きですか？'
  },
  chatResult: {
    en: 'Here are the views that fit you best:',
    ko: '가장 잘 맞는 풍경입니다:',
    zh: '最適合您的風景如下：',
    ja: 'あなたに合う景色はこちらです：'
  },
  useDate: { en: 'Use this date', ko: '이 날짜로', zh: '使用這個日期', ja: 'この日にする' },
  restart: { en: 'Start over', ko: '처음부터', zh: '重新開始', ja: '最初から' },
  reasonKind: { en: 'Matches your taste', ko: '취향에 맞음', zh: '符合喜好', ja: '好みに合う' },
  reasonSeason: { en: 'In season on your date', ko: '여행일이 제철', zh: '旅行日正值當季', ja: '旅行日が見頃' },
  reasonTime: { en: 'Best at your preferred time', ko: '원하는 시간대에 최적', zh: '最適合您偏好的時段', ja: '希望の時間帯に合う' },
  kind_clouds: { en: 'Sea of clouds & mountains', ko: '운해·산', zh: '雲海與山景', ja: '雲海・山' },
  kind_sea: { en: 'Coast & sea', ko: '해안·바다', zh: '海岸與大海', ja: '海・海岸' },
  kind_onsen: { en: 'Hot-spring town', ko: '온천 마을', zh: '溫泉街', ja: '温泉街' },
  kind_nature: { en: 'Unique nature', ko: '독특한 자연', zh: '特殊自然景觀', ja: 'めずらしい自然' },
  kind_history: { en: 'Historic town', ko: '역사 마을', zh: '歷史街區', ja: '歴史の町並み' },
  time_dawn: { en: 'Dawn', ko: '새벽', zh: '清晨', ja: '早朝' },
  time_day: { en: 'Daytime', ko: '낮', zh: '白天', ja: '日中' },
  time_evening: { en: 'Sunset & evening', ko: '해질녘·저녁', zh: '黃昏與夜晚', ja: '夕方・夜' },
  time_any: { en: 'Any time', ko: '상관없음', zh: '都可以', ja: 'いつでも' },
  // 地域
  regionTitle: { en: 'Views across Japan', ko: '일본 전국의 풍경', zh: '日本全國的絕景', ja: '日本全国の景色' },
  browseSeason: { en: 'By season', ko: '계절별', zh: '依季節', ja: '季節で探す' },
  browseKind: { en: 'By type of view', ko: '풍경 종류별', zh: '依景色類型', ja: '景色の種類で探す' },
  browseTime: { en: 'By time of day', ko: '시간대별', zh: '依時段', ja: '時間帯で探す' },
  allViews: { en: 'All', ko: '전체', zh: '全部', ja: 'すべて' },
  season_spring: { en: 'Spring', ko: '봄', zh: '春', ja: '春' },
  season_summer: { en: 'Summer', ko: '여름', zh: '夏', ja: '夏' },
  season_autumn: { en: 'Autumn', ko: '가을', zh: '秋', ja: '秋' },
  season_winter: { en: 'Winter', ko: '겨울', zh: '冬', ja: '冬' },
  season_allyear: { en: 'All year', ko: '연중', zh: '全年', ja: '通年' },
  inSeasonOnly: { en: 'Only views in season on my travel date', ko: '여행일에 제철인 풍경만', zh: '只顯示旅行日當季的景色', ja: '旅行日に見頃の景色だけ' },
  nowOnly: { en: 'Match the time now', ko: '지금 시간에 맞추기', zh: '配合現在時間', ja: '今の時間に合わせる' },
  aiNav: { en: 'AI assistant', ko: 'AI 어시스턴트', zh: 'AI助理', ja: 'AIアシスタント' },
  aiLead: { en: 'Your saved trips and food card in one place (nothing you enter is sent out). Trips and the Japanese card sentences are shown as they are, without AI explanations, because the AI still made mistakes in our tests.', ko: '저장한 일정과 식사 카드를 한곳에 모았습니다 (입력 내용은 외부로 보내지 않습니다). 일정과 카드의 일본어 문장은 그대로 보여 줍니다. 시험에서 AI가 여전히 틀린 내용을 써서 AI 설명은 붙이지 않습니다.', zh: '已儲存的行程與飲食卡集中在此（輸入內容不會外傳）。行程與卡片上的日文句子照原樣顯示。由於測試中AI仍會寫錯，因此不附AI說明。', ja: '保存した旅程と食事カードをまとめています（入力は外に送りません）。旅程とカードの日本語の文はそのまま表示します。試験でAIの説明にまちがいが残ったため、AIの説明は付けていません。' },
  aiTrips: { en: 'Ask the AI for tips on my trips', ko: 'AI에게 일정 팁 듣기', zh: '請AI提供行程提醒', ja: 'AIに旅程の注意やコツを聞く' },
  aiFood: { en: 'Ask the AI how to use the food card', ko: 'AI에게 식사 카드 사용법 듣기', zh: '請AI說明飲食卡用法', ja: 'AIに食事カードの使い方を説明してもらう' },
  aiModel: { en: 'The AI model downloads once ({size}).', ko: 'AI 모델은 처음 한 번만 내려받습니다 ({size}).', zh: '首次需下載AI模型（{size}）。', ja: '初回だけAIのモデルをダウンロードします（{size}）。' },
  aiLoading: { en: 'Preparing the AI… {p}%', ko: 'AI 준비 중… {p}%', zh: 'AI準備中… {p}%', ja: 'AIを準備しています… {p}%' },
  aiFail: { en: 'The AI could not start. Everything shown on this page is still valid without it.', ko: 'AI를 시작하지 못했습니다. 이 페이지의 표시는 AI 없이도 그대로 유효합니다.', zh: 'AI無法啟動。本頁顯示的內容不依賴AI，仍可照常使用。', ja: 'AIを準備できませんでした。この画面の表示はAIを使わずに出しているので、そのまま使えます。' },
  aiCaution: { en: 'The AI can make mistakes. Treat what is shown on the page as the reference.', ko: 'AI 설명은 틀릴 수 있습니다. 화면의 표시를 기준으로 하세요.', zh: 'AI的說明可能有誤，請以畫面上的內容為準。', ja: 'AIの説明はまちがうことがあります。画面の表示を正としてください。' },
  nowNote: { en: 'As of {t} Japan time today ({d}): only views you can reach in their best time if you leave the nearest stay area now. Travel times are estimates; check transport yourself.', ko: '오늘({d}) 일본 시간 {t} 기준: 가장 가까운 숙소 지역에서 지금 출발해 제때 볼 수 있는 풍경만 보여 줍니다. 이동 시간은 기준이며 교통편은 직접 확인하세요.', zh: '以今天（{d}）日本時間 {t} 為準：只顯示從最近的住宿區現在出發、來得及在最佳時段觀賞的景色。交通時間為參考，班次請自行確認。', ja: '今日（{d}）の日本時間 {t} 時点。いちばん近い宿エリアから今出て、見ごろの時間帯に間に合う景色だけを出しています。移動時間は目安なので、交通機関の運行は確かめてください。' },
  nowBadge: { en: 'Leave now: arrive ~{a}, until ~{e}', ko: '지금 출발: {a}경 도착 · {e}경까지', zh: '現在出發：約 {a} 抵達・約到 {e}', ja: '今出れば {a}ごろ着・{e}ごろまで' },
  nowWait: { en: 'Leave now: arrive ~{a}, best from ~{s}', ko: '지금 출발: {a}경 도착 · {s}경부터', zh: '現在出發：約 {a} 抵達・約 {s} 起最佳', ja: '今出れば {a}ごろ着・{s}ごろから' },
  nowNone: { en: 'No views can be reached in their best time if you leave now. Turn off “Match the time now” to plan for later.', ko: '지금 출발해서 제때 볼 수 있는 풍경이 없습니다. 나중 일정을 짜려면 “지금 시간에 맞추기”를 끄세요.', zh: '現在出發已沒有來得及在最佳時段觀賞的景色。若要規劃之後的行程，請關閉「配合現在時間」。', ja: 'いまから出て見ごろに間に合う景色はありません。あとの予定を立てるなら「今の時間に合わせる」を外してください。' },
  noMatches: {
    en: 'No views match. Try another category or turn off the in-season filter.',
    ko: '맞는 풍경이 없습니다. 다른 분류를 고르거나 제철 필터를 끄세요.',
    zh: '沒有符合的景色。請換個分類，或關閉「只顯示當季」。',
    ja: '条件に合う景色がありません。別の分類を選ぶか、「見頃だけ」をオフにしてください。'
  },
  kind_flowers: { en: 'Flower fields', ko: '꽃밭', zh: '花海', ja: '花畑' },
  kind_snow: { en: 'Snow scenes', ko: '설경', zh: '雪景', ja: '雪景色' },
  chatWhere: { en: 'Which part of Japan?', ko: '일본의 어느 지방인가요?', zh: '想去日本哪個地區呢？', ja: '日本のどの地方ですか？' },
  anywhere: { en: 'Anywhere in Japan', ko: '어디든 좋아요', zh: '哪裡都可以', ja: 'どこでも' },
  chatNoMatch: {
    en: 'Nothing in that region fits, so here are the best matches from all of Japan:',
    ko: '해당 지방에는 맞는 곳이 없어 일본 전국에서 골랐습니다:',
    zh: '該地區沒有符合的地點，以下是全日本最適合的選擇：',
    ja: 'その地方には合う景色がないため、全国から選びました：'
  },
  saveImage: { en: 'Save as image', ko: '이미지로 저장', zh: '儲存為圖片', ja: '画像として保存' },
  saveImageHint: {
    en: 'If saving didn\'t start, press and hold the image below (or right-click it) to save it.',
    ko: '저장이 시작되지 않으면 아래 이미지를 길게 누르거나 마우스 오른쪽 버튼으로 눌러 저장하세요.',
    zh: '若沒有開始儲存，請長按下方圖片（或按滑鼠右鍵）來儲存。',
    ja: '保存が始まらない場合は、下の画像を長押し（または右クリック）して保存してください。'
  },
  photoBy: { en: 'Photo', ko: '사진', zh: '照片', ja: '写真' },
  creditsTitle: { en: 'Photo credits', ko: '사진 출처', zh: '照片來源', ja: '写真の出典' },
  creditsNote: {
    en: 'All photos are from Wikimedia Commons and are used under the licenses shown. Some are resized.',
    ko: '모든 사진은 Wikimedia Commons에서 가져왔으며 표시된 라이선스에 따라 사용합니다. 일부는 크기를 줄였습니다.',
    zh: '所有照片皆來自 Wikimedia Commons，並依標示的授權條款使用。部分照片已縮小尺寸。',
    ja: '写真はすべて Wikimedia Commons のもので、表示のライセンスに従って使用しています。一部は縮小しています。'
  },
  kind_night: { en: 'Night views', ko: '야경', zh: '夜景', ja: '夜景' },
  mode_bus: { en: 'bus', ko: '버스', zh: '公車', ja: 'バス' },
  mode_cable: { en: 'bus, cable car & ropeway', ko: '버스·케이블카·로프웨이', zh: '公車＋纜車＋空中纜車', ja: 'バス・ケーブル・ロープウェー' },
  // 人数・子連れ
  partyTitle: { en: 'Who\'s traveling?', ko: '누구와 여행하세요?', zh: '幾位旅客？', ja: '旅行の人数' },
  adults: { en: 'Adults', ko: '성인', zh: '大人', ja: '大人' },
  children: { en: 'Children', ko: '어린이', zh: '兒童', ja: '子ども' },
  partyOk: { en: 'OK', ko: '확인', zh: '確定', ja: '決定' },
  partySummary: { en: 'Adults {a} · Children {c}', ko: '성인 {a} · 어린이 {c}', zh: '大人 {a}・兒童 {c}', ja: '大人{a}・子ども{c}' },
  decrease: { en: 'Decrease', ko: '줄이기', zh: '減少', ja: '減らす' },
  increase: { en: 'Increase', ko: '늘리기', zh: '增加', ja: '増やす' },
  kidsAvoid: { en: 'Not recommended with children', ko: '어린이 동반 비추천', zh: '不建議攜帶兒童', ja: '子連れには不向き' },
  kidsCaution: { en: 'Take care with children', ko: '어린이 동반 시 주의', zh: '攜帶兒童請注意', ja: '子連れは注意' },
  reasonKids: { en: 'Good with children', ko: '어린이 동반 추천', zh: '適合親子', ja: '子連れ向き' },
  kidsFoodNote: {
    en: 'Traveling with children: izakaya (pubs) and drinks-focused places are left out, and the map search looks for family-friendly restaurants.',
    ko: '어린이 동반: 이자카야(선술집)와 술 중심의 가게는 제외하고, 지도에서 가족 친화 식당을 찾습니다.',
    zh: '攜帶兒童：已排除居酒屋與以酒類為主的店家，地圖將搜尋適合親子的餐廳。',
    ja: '子連れのため、居酒屋やお酒が中心の店は除き、地図では子連れ向けの飲食店を探します。'
  },
  kidsEarly: {
    en: 'An early start is hard on children. Choose a stay close to the viewpoint.',
    ko: '이른 출발은 아이에게 부담이 됩니다. 전망 지점과 가까운 숙소를 고르세요.',
    zh: '清晨出發對孩子負擔較大，建議選擇離觀景點近的住宿。',
    ja: '早い出発は子どもに負担です。ビューポイントに近い宿を選びましょう。'
  },
  bigGroup: {
    en: 'Regular taxis seat up to 4. For {n} people, book a jumbo taxi or split into two cars.',
    ko: '일반 택시는 최대 4명까지 탈 수 있습니다. {n}명이면 점보 택시를 예약하거나 두 대로 나눠 타세요.',
    zh: '一般計程車最多坐4人。{n}人請預約大型計程車或分乘兩輛。',
    ja: '一般的なタクシーは4人までです。{n}人ならジャンボタクシーを予約するか、2台に分かれてください。'
  },
  // アカウント・記録
  localOnly: {
    en: 'Your records are saved on this device.',
    ko: '기록은 이 기기에 저장됩니다.',
    zh: '記錄會儲存在此裝置上。',
    ja: '記録はこの端末に保存されます。'
  },
  myTrips: { en: 'My trips', ko: '내 여행', zh: '我的行程', ja: '保存した旅程' },
  saveTrip: { en: '☆ Save this plan', ko: '☆ 이 일정 저장', zh: '☆ 儲存此行程', ja: '☆ この旅程を保存' },
  savedTrip: { en: '★ Saved', ko: '★ 저장됨', zh: '★ 已儲存', ja: '★ 保存済み' },
  noTrips: {
    en: 'No saved trips yet. Open a view and tap “Save this plan”.',
    ko: '저장한 여행이 아직 없습니다. 풍경을 열고 \'이 일정 저장\'을 누르세요.',
    zh: '尚未儲存任何行程。打開風景頁面並點選「儲存此行程」。',
    ja: 'まだ保存した旅程はありません。景色を開いて「この旅程を保存」を押してください。'
  },
  remove: { en: 'Remove', ko: '삭제', zh: '刪除', ja: '削除' },
  photoCredit: { en: 'Background photo', ko: '배경 사진', zh: '背景照片', ja: '背景写真' }
};
