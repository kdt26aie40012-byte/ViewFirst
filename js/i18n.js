// UI文言（英語・韓国語・繁体字・日本語）
var LANGS = [
  { code: 'en', label: 'English', short: 'EN', html: 'en' },
  { code: 'ko', label: '한국어', short: '한국어', html: 'ko' },
  { code: 'zh', label: '繁體中文', short: '中文', html: 'zh-Hant' },
  { code: 'ja', label: '日本語', short: '日本語', html: 'ja' }
];

var STRINGS = {
  appName: { en: 'Zekkei', ko: '젯케이', zh: '絕景', ja: '絶景' },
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
  regionTitle: { en: 'All of Japan, region by region', ko: '일본 전국, 지방별로', zh: '日本全國，依地區探索', ja: '日本全国を地方別に' },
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
  signIn: { en: 'Sign in', ko: '로그인', zh: '登入', ja: 'ログイン' },
  signOut: { en: 'Sign out', ko: '로그아웃', zh: '登出', ja: 'ログアウト' },
  googleSignIn: { en: 'Continue with Google', ko: 'Google로 계속하기', zh: '使用 Google 繼續', ja: 'Googleでログイン' },
  accountTitle: { en: 'Account', ko: '계정', zh: '帳戶', ja: 'アカウント' },
  accountWhy: {
    en: 'Sign in to keep your saved trips, group and food settings on every device.',
    ko: '로그인하면 저장한 여행, 인원, 음식 설정을 모든 기기에서 이용할 수 있습니다.',
    zh: '登入後，可在所有裝置上保留已儲存的行程、人數與飲食設定。',
    ja: 'ログインすると、保存した旅程・人数・食事の設定をどの端末でも使えます。'
  },
  signedInAs: { en: 'Signed in as {name}', ko: '{name}(으)로 로그인됨', zh: '已登入：{name}', ja: '{name} でログイン中' },
  syncedNote: {
    en: 'Your records are synced to your account.',
    ko: '기록이 계정에 동기화됩니다.',
    zh: '您的記錄會同步到帳戶。',
    ja: '記録はアカウントに同期されています。'
  },
  localOnly: {
    en: 'Not signed in. Your records are saved on this device only.',
    ko: '로그인하지 않았습니다. 기록은 이 기기에만 저장됩니다.',
    zh: '尚未登入，記錄只會儲存在此裝置。',
    ja: '未ログインです。記録はこの端末にだけ保存されます。'
  },
  authUnavailable: {
    en: 'Sign-in isn\'t available on this site yet. Your records are saved on this device.',
    ko: '이 사이트에서는 아직 로그인을 사용할 수 없습니다. 기록은 이 기기에 저장됩니다.',
    zh: '本網站目前尚無法登入，記錄會儲存在此裝置。',
    ja: 'このサイトではまだログインを利用できません。記録はこの端末に保存されます。'
  },
  authLoading: { en: 'Connecting to the sign-in service…', ko: '로그인 서비스에 연결하는 중…', zh: '正在連線至登入服務…', ja: 'ログインサービスに接続しています…' },
  authOwnerNote: { en: 'For the site owner', ko: '사이트 관리자용', zh: '給網站管理者', ja: 'サイト管理者の方へ' },
  authReason_noConfig: {
    en: 'Sign-in has not been set up on this site yet: the Firebase settings in js/firebase-config.js are empty. See "Setting up sign-in" in README.md.',
    ko: '이 사이트에는 아직 로그인이 설정되지 않았습니다. js/firebase-config.js의 Firebase 설정이 비어 있습니다. README.md의 \'로그인 설정\'을 참고하세요.',
    zh: '本網站尚未設定登入功能：js/firebase-config.js 中的 Firebase 設定是空的。請參考 README.md 的「登入設定」。',
    ja: 'このサイトではまだログインが設定されていません（js/firebase-config.js の Firebase の設定が空です）。README.md の「ログインの設定」を参照してください。'
  },
  authReason_file: {
    en: 'Sign-in does not work when index.html is opened directly as a file. Start a web server (for example: python -m http.server 8000) and open http://localhost:8000.',
    ko: 'index.html을 파일로 직접 열면 로그인이 작동하지 않습니다. 웹 서버를 실행하고(예: python -m http.server 8000) http://localhost:8000 을 여세요.',
    zh: '直接以檔案開啟 index.html 時無法登入。請啟動網頁伺服器（例如：python -m http.server 8000），再開啟 http://localhost:8000。',
    ja: 'index.html をファイルとして直接開くとログインは動きません。Webサーバーを起動し（例: python -m http.server 8000）、http://localhost:8000 を開いてください。'
  },
  authReason_loadFailed: {
    en: 'Could not reach the sign-in service. Check your internet connection and reload the page.',
    ko: '로그인 서비스에 연결할 수 없습니다. 인터넷 연결을 확인하고 페이지를 새로 고치세요.',
    zh: '無法連線至登入服務。請確認網路連線後重新整理頁面。',
    ja: 'ログインサービスに接続できません。インターネット接続を確認して、ページを再読み込みしてください。'
  },
  authErr_domain: {
    en: 'This site\'s address ({domain}) is not allowed to sign in yet. In the Firebase console, add it under Authentication → Settings → Authorized domains.',
    ko: '이 사이트 주소({domain})는 아직 로그인이 허용되지 않았습니다. Firebase 콘솔의 Authentication → 설정 → 승인된 도메인에 추가하세요.',
    zh: '此網站的網址（{domain}）尚未獲准登入。請在 Firebase 主控台的 Authentication → 設定 → 已授權網域中新增。',
    ja: 'このサイトのアドレス（{domain}）はまだログインが許可されていません。Firebase コンソールの Authentication → 設定 → 承認済みドメインに追加してください。'
  },
  authErr_provider: {
    en: 'Google sign-in is not turned on yet. In the Firebase console, enable Google under Authentication → Sign-in method.',
    ko: 'Google 로그인이 아직 켜져 있지 않습니다. Firebase 콘솔의 Authentication → 로그인 방법에서 Google을 사용 설정하세요.',
    zh: 'Google 登入尚未啟用。請在 Firebase 主控台的 Authentication → 登入方式中啟用 Google。',
    ja: 'Googleログインがまだ有効になっていません。Firebase コンソールの Authentication → ログイン方法で Google を有効にしてください。'
  },
  authErr_network: {
    en: 'The connection failed. Check your internet connection and try again.',
    ko: '연결에 실패했습니다. 인터넷 연결을 확인하고 다시 시도하세요.',
    zh: '連線失敗。請確認網路連線後再試一次。',
    ja: '通信に失敗しました。インターネット接続を確認して、もう一度お試しください。'
  },
  authError: { en: 'Sign-in failed. Please try again.', ko: '로그인에 실패했습니다. 다시 시도해 주세요.', zh: '登入失敗，請再試一次。', ja: 'ログインに失敗しました。もう一度お試しください。' },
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
