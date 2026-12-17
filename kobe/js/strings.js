// 神戸版の文言（全国版の ../js/i18n.js に追加・上書きする）
(function () {
  var K = {
    kCity: { en: 'Kobe', ko: '고베', zh: '神戶', ja: '神戸' },
    kCityFull: { en: 'Kobe, Hyogo', ko: '효고현 고베시', zh: '兵庫縣神戶市', ja: '兵庫県神戸市' },
    kSub: {
      en: 'Kobe, worked back from the view you want',
      ko: '보고 싶은 풍경에서 거꾸로 짜는 고베 여행',
      zh: '從想看的風景倒推的神戶旅行',
      ja: '見たい景色から逆算する神戸旅'
    },
    kRegion: {
      en: 'Kobe edition · mountains, harbor and hot springs in one city',
      ko: '고베판 · 산과 항구와 온천이 한 도시에',
      zh: '神戶版・山、港口與溫泉都在同一座城市',
      ja: '神戸版 ・ 山と港と温泉がひとつの街に'
    },
    kTagline: {
      en: 'Pick a view in Kobe. We work back to the exact bus, cable car and ropeway you need — and check you can get home.',
      ko: '고베의 풍경을 고르세요. 타야 할 버스·케이블카·로프웨이와 돌아오는 막차까지 거꾸로 계산합니다.',
      zh: '選一處神戶的風景，我們倒推出該搭的公車、纜車與空中纜車，也確認回程末班車。',
      ja: '神戸の見たい景色を選ぶだけ。乗るバス・ケーブル・ロープウェーと、帰りの最終便まで逆算します。'
    },
    kStats: {
      en: '{s} views · {h} real hotels · {p} real shops & facilities · {l} transit lines',
      ko: '풍경 {s}곳 · 실제 숙소 {h}곳 · 실제 가게·시설 {p}곳 · 교통 {l}개 노선',
      zh: '風景 {s} 處・真實住宿 {h} 間・真實店家與設施 {p} 處・交通 {l} 條路線',
      ja: '景色{s}か所 ・ 実在の宿{h}軒 ・ 実在の店・施設{p}か所 ・ 交通{l}路線'
    },
    kAiNav: { en: 'AI assistant', ko: 'AI 어시스턴트', zh: 'AI助理', ja: 'AIアシスタント' },
    kAiLead: {
      en: 'Your saved trips, food card and safety information in one place (nothing you enter is sent out). Trip times, the Japanese card sentences and safety information are shown as calculated by fixed rules or as published officially. They come without AI explanations, because the AI still made mistakes in our tests.',
      ko: '저장한 일정·식사 카드·안전 정보를 한곳에 모았습니다 (입력 내용은 외부로 보내지 않습니다). 일정의 시각·카드의 일본어 문장·안전 정보는 정해진 계산과 공식 정보를 그대로 보여 줍니다. 시험에서 AI가 여전히 틀린 내용을 써서 AI 설명은 붙이지 않습니다.',
      zh: '已儲存的行程、飲食卡與安全資訊集中在此（輸入內容不會外傳）。行程時刻、卡片上的日文句子與安全資訊，照固定規則的計算與官方資訊原樣顯示。由於測試中AI仍會寫錯，因此不附AI說明。',
      ja: '保存した旅程・食事カード・安全情報をまとめています（入力は外に送りません）。旅程の時刻・カードの日本語の文・安全情報は、決まった計算と公式の情報をそのまま表示します。試験でAIの説明にまちがいが残ったため、AIの説明は付けていません。'
    },
    kAskBubble: { en: 'Ask me!', ko: '상담해요!', zh: '問我吧！', ja: '相談してね！' },
    kToday: { en: 'Today', ko: '오늘', zh: '今天', ja: '今日' },
    kTomorrow: { en: 'Tomorrow', ko: '내일', zh: '明天', ja: '明日' },
    kWeekend: { en: 'This weekend', ko: '이번 주말', zh: '這個週末', ja: '今週末' },
    kOnLabel: { en: 'On', ko: '켜짐', zh: '已開啟', ja: 'オン' },
    kStaysSub: { en: '{n} places · leave {a}–{b}', ko: '{n}곳 · 출발 {a}~{b}', zh: '{n}間 · {a}～{b} 出發', ja: '{n}軒・出発 {a}〜{b}' },
    kPlacesSub: { en: 'Open at {t}: {k} of {n}', ko: '{t} 영업 중 {k}/{n}', zh: '{t} 營業中 {k}/{n}', ja: '{t} に営業中 {k}/{n}' },
    kGearTitle: { en: 'Clothing & gear', ko: '복장·장비', zh: '服裝・裝備', ja: '服装・装備' },
    kGearSub: { en: 'What to wear and bring for the forecast', ko: '예보에 맞춘 옷과 준비물', zh: '依天氣預報建議服裝與攜帶物品', ja: '予報に合わせた服装と持ち物' },
    kSourcesSub: { en: '{n} official sources', ko: '공식 출처 {n}건', zh: '官方來源 {n} 件', ja: '公式の出典 {n}件' },
    kPastTrips: { en: 'Past trips', ko: '지난 일정', zh: '已結束的行程', ja: '終わった旅程' },
    kNowShort: { en: 'Now', ko: '지금 시간', zh: '現在時間', ja: '今の時間' },
    kBfShort: { en: 'Accessibility', ko: '배리어프리', zh: '無障礙', ja: 'バリアフリー' },
    kMoreToggle: { en: 'Times & accessibility', ko: '시간·배리어프리', zh: '時間・無障礙', ja: '時間・バリアフリー' },
    kViewWindow: { en: 'Viewing time: {a}–{b} ({time})', ko: '보는 시간: {a}~{b} ({time})', zh: '觀賞時間：{a}～{b}（{time}）', ja: '見る時間：{a}〜{b}（{time}）' },
    kNoVenueHours: { en: 'No admission hours for the viewpoint itself. Check the plan below for ride operating hours.', ko: '전망 지점 자체의 입장 시간은 없습니다. 탈것의 운행 시간은 아래 일정에서 확인하세요.', zh: '觀景點本身沒有入場時間，交通工具的營運時間請見下方行程。', ja: '見る場所そのものに入場の時間の決まりはありません。乗り物の運行時間は下の旅程で確かめてください。' },
    kAiConsultTab: { en: 'Ask', ko: '상담하기', zh: '諮詢', ja: '相談する' },
    kAiPlanTab: { en: 'Plan a trip together', ko: '함께 일정 짜기', zh: '一起規劃行程', ja: '旅程を一緒に考える' },
    kPlanLead: {
      en: 'Answer a few questions to find a view and build its plan. This works by fixed rules (no AI): times are calculated from official timetables and opening hours, the same as on each view page.',
      ko: '몇 가지 질문에 답하면 풍경을 찾고 일정을 짭니다. AI가 아니라 정해진 규칙으로 동작하며, 시각은 각 풍경 페이지와 같이 공식 시간표·영업시간으로 계산합니다.',
      zh: '回答幾個問題，找出風景並排好行程。此功能依固定規則運作（不使用AI），時間與各風景頁相同，依官方時刻表與營業時間計算。',
      ja: 'いくつかの質問に答えると、景色を選んで旅程を組み立てます。AI ではなく決まったルールで動き、時刻は景色のページと同じく公式の時刻表・営業時間から計算します。'
    },
    kPlanWhich: { en: 'Which view shall we plan?', ko: '어느 풍경으로 일정을 짤까요?', zh: '要用哪個風景排行程呢？', ja: 'どの景色で旅程を作りますか？' },
    kPlanPick: { en: 'Plan: {name}', ko: '{name}(으)로 일정 짜기', zh: '用「{name}」排行程', ja: '{name}で旅程を作る' },
    kPlanIntro: {
      en: 'Here is a plan for {name} on {d}. Pick where you stay and the times change.',
      ko: '{d} {name} 일정입니다. 숙소를 고르면 시각이 바뀝니다.',
      zh: '這是{d}前往{name}的行程。選擇住宿後時間會跟著改變。',
      ja: '{d} に{name}へ行く旅程です。宿を選ぶと時刻が変わります。'
    },
    kPlanDetail: { en: 'See the view page', ko: '풍경 페이지에서 자세히 보기', zh: '到風景頁查看詳情', ja: '景色のページで詳しく見る' },
    kPlanOther: { en: 'Choose another view', ko: '다른 풍경 고르기', zh: '選其他風景', ja: '別の景色にする' },
    kAlertOn: { en: 'Warnings are in effect in Kobe', ko: '고베시에 경보가 발표 중입니다', zh: '神戶市發布了警報', ja: '神戸市に警報が出ています' },
    kAlertSpecial: { en: 'Emergency warning in effect in Kobe', ko: '고베시에 특별경보가 발표 중입니다', zh: '神戶市發布了特別警報', ja: '神戸市に特別警報が出ています' },
    kAiTrips: { en: 'Ask the AI to sum up my trips', ko: 'AI에게 일정 정리 부탁하기', zh: '請AI整理我的行程', ja: 'AIに旅程をまとめてもらう' },
    kAiFood: { en: 'Ask the AI how to use the food card', ko: 'AI에게 식사 카드 사용법 듣기', zh: '請AI說明飲食卡用法', ja: 'AIに食事カードの使い方を説明してもらう' },
    kAiSafety: { en: 'Ask the AI to summarise the safety information', ko: 'AI에게 안전 정보 요약 부탁하기', zh: '請AI摘要安全資訊', ja: 'AIに安全情報を要約してもらう' },
    kAiModel: { en: 'The AI model downloads once ({size}).', ko: 'AI 모델은 처음 한 번만 내려받습니다 ({size}).', zh: '首次需下載AI模型（{size}）。', ja: '初回だけAIのモデルをダウンロードします（{size}）。' },
    kAiLoading: { en: 'Preparing the AI… {p}%', ko: 'AI 준비 중… {p}%', zh: 'AI準備中… {p}%', ja: 'AIを準備しています… {p}%' },
    kAiFail: { en: 'The AI could not start. Everything shown on this page is still valid without it.', ko: 'AI를 시작하지 못했습니다. 이 페이지의 표시는 AI 없이도 그대로 유효합니다.', zh: 'AI無法啟動。本頁顯示的內容不依賴AI，仍可照常使用。', ja: 'AIを準備できませんでした。この画面の表示はAIを使わずに出しているので、そのまま使えます。' },
    kAiCaution: { en: 'The AI can make mistakes. Treat what is shown on the page (plans, card sentences, official information) as the reference.', ko: 'AI 설명은 틀릴 수 있습니다. 화면의 표시(일정·카드 문장·공식 정보)를 기준으로 하세요.', zh: 'AI的說明可能有誤，請以畫面上的內容（行程、卡片句子、官方資訊）為準。', ja: 'AIの説明はまちがうことがあります。画面の表示（旅程・カードの文・公式の情報）を正としてください。' },
    kSafetyNav: { en: 'Safety', ko: '안전', zh: '安全', ja: '安全情報' },
    kReportNav: { en: 'Data', ko: '데이터', zh: '數據', ja: '計測' },
    kNationwide: { en: 'Nationwide edition', ko: '전국판', zh: '全國版', ja: '全国版' },
    kDemoNote: {
      en: 'Demo for Kobe tourism partners. Hours, fares and timetables were checked on official sites on {date}; they change, so check again before you travel.',
      ko: '고베 관광 관계자용 데모입니다. 영업시간·요금·운행 시간은 {date}에 공식 사이트에서 확인했으며, 바뀔 수 있으니 여행 전에 다시 확인하세요.',
      zh: '此為提供神戶觀光相關單位的示範版。營業時間、票價與班次已於 {date} 在官方網站確認，可能變動，出發前請再次確認。',
      ja: '神戸の観光関係者向けのデモです。営業時間・運賃・運行時間は {date} に公式サイトで確認しました。変わることがあるので、旅行前にもう一度確認してください。'
    },
    // 同意・プライバシー
    kConsentTitle: { en: 'Help improve Kobe travel', ko: '고베 여행 개선에 협조해 주세요', zh: '協助改善神戶旅遊', ja: '神戸の旅づくりへのご協力のお願い' },
    kConsentBody: {
      en: 'May we record which views and buttons you use, without your name or location? It helps Kobe improve transport and information for visitors.',
      ko: '이름이나 위치 없이, 어떤 풍경과 버튼을 사용했는지 기록해도 될까요? 고베가 여행자를 위한 교통과 안내를 개선하는 데 쓰입니다.',
      zh: '可以在不含姓名與位置的情況下，記錄您看了哪些風景、按了哪些按鈕嗎？這將協助神戶改善交通與旅遊資訊。',
      ja: '名前や位置情報は含めずに、どの景色やボタンを使ったかを記録してもよいですか？神戸の交通や案内の改善に使います。'
    },
    kConsentYes: { en: 'Agree', ko: '동의', zh: '同意', ja: '同意する' },
    kConsentNo: { en: 'No thanks', ko: '동의하지 않음', zh: '不同意', ja: '同意しない' },
    kConsentWithdraw: { en: 'Stop recording and delete my data', ko: '기록 중지 및 데이터 삭제', zh: '停止記錄並刪除我的資料', ja: '記録をやめてデータを消す' },
    kPrivacyTitle: { en: 'Privacy policy', ko: '개인정보 처리방침', zh: '隱私權政策', ja: 'プライバシーポリシー' },
    kPv1h: { en: 'What we record', ko: '기록하는 내용', zh: '記錄的內容', ja: '記録する内容' },
    kPv1: {
      en: 'Only if you agree: the screens and buttons you use (views opened, plans saved, hotel and shop links opened, map directions, ad slots tapped), your app language, and where you came from (for example, the name of an ad campaign in the link).',
      ko: '동의한 경우에만: 사용한 화면과 버튼(연 풍경, 저장한 일정, 연 숙소·가게 링크, 지도 길 안내, 누른 광고 자리), 앱 언어, 유입 경로(링크에 포함된 광고 캠페인 이름 등).',
      zh: '僅在您同意時記錄：使用的畫面與按鈕（開啟的風景、儲存的行程、開啟的住宿與店家連結、地圖導航、點擊的廣告欄位）、應用程式語言，以及來源（例如連結中的廣告活動名稱）。',
      ja: '同意した場合だけ、使った画面とボタン（開いた景色、保存した旅程、開いた宿・店のリンク、地図の道案内、押した広告枠）、アプリの言語、どこから来たか（リンクに含まれる広告キャンペーン名など）を記録します。'
    },
    kPv2h: { en: 'What we never record', ko: '기록하지 않는 내용', zh: '絕不記錄的內容', ja: '記録しないもの' },
    kPv2: {
      en: 'Your name, email, phone number, precise location or IP address. The device ID is a random string that is not linked to you.',
      ko: '이름, 이메일, 전화번호, 정확한 위치, IP 주소. 기기 ID는 본인과 연결되지 않는 무작위 문자열입니다.',
      zh: '姓名、電子郵件、電話號碼、精確位置或 IP 位址。裝置 ID 是與您本人無關的隨機字串。',
      ja: '名前・メールアドレス・電話番号・正確な位置情報・IPアドレスは記録しません。端末の識別子はランダムな文字列で、あなた個人とは結びつきません。'
    },
    kPv3h: { en: 'How it is used', ko: '이용 목적', zh: '使用目的', ja: '使い道' },
    kPv3: {
      en: 'Totals only — for example, how many visitors looked at a night view and how many could not get home by the last ropeway — to improve transport, signs and information in Kobe.',
      ko: '집계로만 사용합니다. 예: 야경을 본 방문자 수, 로프웨이 막차에 맞추지 못한 수 등. 고베의 교통·안내 개선에 씁니다.',
      zh: '僅以統計形式使用，例如有多少旅客查看夜景、多少人趕不上空中纜車末班，用於改善神戶的交通與導覽資訊。',
      ja: '集計した数字だけを使います（例：夜景を見た人の数、ロープウェーの最終便に間に合わない計画の数）。神戸の交通・案内の改善に役立てます。'
    },
    kPv4h: { en: 'Where it is stored', ko: '보관 장소', zh: '儲存位置', ja: '保存場所' },
    kPv4: {
      en: 'In this demo, records stay on this device only. In service, they would be sent to a server managed by the tourism organization, kept for up to 13 months, and never sold.',
      ko: '이 데모에서는 기록이 이 기기에만 남습니다. 실제 서비스에서는 관광 단체가 관리하는 서버로 보내 최대 13개월 보관하며, 판매하지 않습니다.',
      zh: '在此示範版中，記錄只保存在本裝置。正式服務時，將傳送至觀光單位管理的伺服器，最多保存13個月，且絕不出售。',
      ja: 'このデモでは、記録はこの端末の中にだけ残ります。本番では観光団体が管理するサーバーに送り、最長13か月保存します。販売はしません。'
    },
    kPv5h: { en: 'Changing your mind', ko: '동의 철회', zh: '撤回同意', ja: '同意の取り消し' },
    kPv5: {
      en: 'You can stop recording at any time with the button below. Records on this device are deleted at the same time.',
      ko: '아래 버튼으로 언제든지 기록을 중지할 수 있습니다. 이 기기의 기록도 함께 삭제됩니다.',
      zh: '您可隨時以下方按鈕停止記錄，本裝置上的記錄也會一併刪除。',
      ja: '下のボタンでいつでも記録をやめられます。同時に、この端末の記録も消えます。'
    },
    // 日付・見つからない
    kBadDate: {
      en: '“{d}” is not a valid travel date, so today is shown instead.',
      ko: '“{d}”은(는) 올바른 여행 날짜가 아니어서 오늘 날짜로 표시합니다.',
      zh: '「{d}」不是有效的旅行日期，因此改為顯示今天。',
      ja: '「{d}」は旅行日として使えない日付のため、今日の日付で表示しています。'
    },
    kNotFound: { en: 'View not found', ko: '풍경을 찾을 수 없습니다', zh: '找不到這個風景', ja: '景色が見つかりません' },
    kNotFoundBody: {
      en: 'There is no view called “{id}”. The link may be old.',
      ko: '“{id}”라는 풍경이 없습니다. 오래된 링크일 수 있습니다.',
      zh: '沒有名為「{id}」的風景，連結可能已過期。',
      ja: '「{id}」という景色はありません。古いリンクかもしれません。'
    },
    kToList: { en: 'See all views', ko: '모든 풍경 보기', zh: '查看所有風景', ja: '景色の一覧へ' },
    // 一覧
    kFromHub: { en: 'From {hub}: {modes} {n} min + waiting', ko: '{hub}에서 {modes} 이동 {n}분 + 대기', zh: '從{hub}：{modes} 乘車與步行 {n} 分鐘＋候車', ja: '{hub}から {modes} 乗車・徒歩{n}分＋待ち時間' },
    kAdDemo: { en: 'Ad slot · Demo', ko: '광고 자리 · 데모', zh: '廣告欄位・示範', ja: '広告枠（デモ）' },
    kAdCta: { en: 'Open', ko: '열기', zh: '開啟', ja: '開く' },
    kAdSlotNote: {
      en: 'Demo: a local business ad would go here. Shown now: official Kobe tourism information.',
      ko: '데모: 이곳에 지역 사업자의 광고가 들어갑니다. 현재는 고베 공식 관광 정보를 표시합니다.',
      zh: '示範：此處將放置在地業者的廣告，目前顯示神戶官方觀光資訊。',
      ja: 'デモ：ここに地域の事業者の広告が入ります。今は神戸の公式観光情報を表示しています。'
    },
    // 計画
    kStayPick: { en: 'Where are you staying?', ko: '어디에 묵으세요?', zh: '住在哪裡？', ja: 'どこに泊まりますか？' },
    kDayType: { en: '{d} is a {type} — timetables for that day are used.', ko: '{d}은(는) {type}입니다. 그날의 운행 시간으로 계산합니다.', zh: '{d} 是{type}，依當天的營運時間計算。', ja: '{d} は{type}です。その日の運行時間で計算しています。' },
    kDay_mon: { en: 'Monday', ko: '월요일', zh: '週一', ja: '月曜日' },
    kDay_tue: { en: 'Tuesday', ko: '화요일', zh: '週二', ja: '火曜日' },
    kDay_wed: { en: 'Wednesday', ko: '수요일', zh: '週三', ja: '水曜日' },
    kDay_thu: { en: 'Thursday', ko: '목요일', zh: '週四', ja: '木曜日' },
    kDay_fri: { en: 'Friday', ko: '금요일', zh: '週五', ja: '金曜日' },
    kDay_sat: { en: 'Saturday', ko: '토요일', zh: '週六', ja: '土曜日' },
    kDay_sun: { en: 'Sunday', ko: '일요일', zh: '週日', ja: '日曜日' },
    kDay_hol: { en: 'national holiday', ko: '공휴일', zh: '國定假日', ja: '祝日' },
    kWalk: { en: 'Walk', ko: '도보', zh: '步行', ja: '徒歩' },
    kRide: { en: '{n} min', ko: '{n}분', zh: '{n} 分鐘', ja: '約{n}分' },
    kEvery: { en: 'every {n} min', ko: '{n}분 간격', zh: '每 {n} 分鐘一班', ja: '{n}分ごと' },
    kWaitNote: { en: 'allow up to {n} min to wait', ko: '대기 최대 {n}분 포함', zh: '已預留最多 {n} 分鐘候車', ja: '待ち時間を最大{n}分見込む' },
    kWaitExplain: {
      en: 'Waiting time is allowed for in full, so you will arrive on time whichever service you catch.',
      ko: '대기 시간을 최대로 잡았기 때문에 어느 편을 타도 늦지 않습니다.',
      zh: '候車時間以最長計算，無論搭哪一班都能準時抵達。',
      ja: '待ち時間は運行間隔いっぱいに見込んでいるので、どの便に乗っても間に合います。'
    },
    kFareTotal: { en: 'Total fare, one way (1 adult)', ko: '편도 요금 합계 (성인 1명)', zh: '單程票價合計（成人1位）', ja: '道のりの運賃の合計（片道・大人1人）' },
    kFareNote: {
      en: 'Some rides sell discounted round-trip tickets, so a round trip is not always twice this. Check round-trip and child fares on the official sites.',
      ko: '왕복 할인권이 있는 교통편도 있어 왕복이 두 배가 되지는 않을 수 있습니다. 왕복·어린이 요금은 공식 사이트에서 확인하세요.',
      zh: '部分交通有來回優惠票，來回不一定是兩倍。來回與兒童票價請至官方網站確認。',
      ja: '往復割引のある乗り物もあるので、往復は2倍になるとは限りません。往復・子どもの運賃は公式サイトで確かめてください。'
    },
    kNoServiceDay: { en: 'Not running on this day.', ko: '이날은 운행하지 않습니다.', zh: '當天停駛。', ja: 'この日は運休です。' },
    kBeforeFirst: {
      en: 'No service yet — the first one leaves at {first}.',
      ko: '아직 운행 전입니다. 첫차는 {first}입니다.',
      zh: '尚未發車，首班為 {first}。',
      ja: 'まだ動いていません（始発 {first}）。'
    },
    kAfterLast: { en: 'The last service ({last}) has already left.', ko: '막차({last})가 이미 떠났습니다.', zh: '末班（{last}）已經開走。', ja: '最終便（{last}）が出た後です。' },
    kViewEnd: { en: 'Enjoy the view (about {n} min)', ko: '풍경 감상 (약 {n}분)', zh: '欣賞風景（約 {n} 分鐘）', ja: '景色を楽しむ（約{n}分）' },
    kLatestBack: { en: 'Leave the viewpoint by this time to get back', ko: '돌아가려면 이 시각까지 전망 지점 출발', zh: '最晚此時離開觀景點才能回去', ja: '帰りに間に合う、展望地点を出る最終時刻' },
    kLimitBy: { en: 'Set by the last {line}', ko: '{line} 막차 기준', zh: '以{line}末班為準', ja: '{line}の最終便に合わせた時刻' },
    kMissLast: {
      en: 'If you stay for the whole time above, you will miss the last service.',
      ko: '위 일정대로 머물면 막차를 놓칩니다.',
      zh: '若照上述時間停留，將趕不上末班。',
      ja: '上の時間まで景色を見ていると、最終便に間に合いません。'
    },
    kCardClosed: { en: 'Service or venue closed this day', ko: '이날 운휴·휴무 있음', zh: '當天有停駛或休館', ja: 'この日は運休・休業あり' },
    kNowOnly: { en: 'Match the time now', ko: '지금 시간에 맞추기', zh: '配合現在時間', ja: '今の時間に合わせる' },
    kNowNote: {
      en: 'As of {t} Japan time today ({d}): only views you can still reach and see if you leave your chosen stay now, and still get back.',
      ko: '오늘({d}) 일본 시간 {t} 기준: 고른 숙소에서 지금 출발해 볼 수 있고 돌아올 수도 있는 풍경만 보여 줍니다.',
      zh: '以今天（{d}）日本時間 {t} 為準：只顯示從所選住宿現在出發，還來得及觀賞並能回程的景色。',
      ja: '今日（{d}）の日本時間 {t} 時点。選んだ宿から今出て、間に合って見られ、帰りの最終便にも間に合う景色だけを出しています。'
    },
    kNowBadge: { en: 'Leave now: arrive {a}, see until {e}', ko: '지금 출발: {a} 도착 · {e}까지', zh: '現在出發：{a} 抵達・可看到 {e}', ja: '今出れば {a} 着・{e} まで' },
    kNowWait: { en: 'Leave now: arrive {a}, best from {s}', ko: '지금 출발: {a} 도착 · {s}부터', zh: '現在出發：{a} 抵達・{s} 起最佳', ja: '今出れば {a} 着・{s} から' },
    kNowNone: {
      en: 'No views can be reached in time if you leave now. Turn off “Match the time now” to plan for later.',
      ko: '지금 출발해서 제시간에 볼 수 있는 풍경이 없습니다. 나중 일정을 짜려면 “지금 시간에 맞추기”를 끄세요.',
      zh: '現在出發已沒有來得及觀賞的景色。若要規劃之後的行程，請關閉「配合現在時間」。',
      ja: 'いまから出て間に合う景色はありません。あとの予定を立てるなら「今の時間に合わせる」を外してください。'
    },
    kCardLast: { en: 'Watch the last service back', ko: '돌아오는 막차 주의', zh: '注意回程末班', ja: '帰りの最終便に注意' },
    kStayFit: {
      en: 'To catch the last service, you can stay at the view for about {n} min.',
      ko: '막차에 맞추면 풍경을 볼 수 있는 시간은 약 {n}분입니다.',
      zh: '若要趕上末班，可欣賞風景的時間約 {n} 分鐘。',
      ja: '最終便に合わせると、景色を見られるのは約{n}分です。'
    },
    kStayNone: {
      en: 'Even leaving right after you arrive, you would miss the last service back.',
      ko: '도착하자마자 출발해도 돌아오는 막차를 놓칩니다.',
      zh: '即使抵達後立刻離開，也趕不上回程末班。',
      ja: '着いてすぐ戻っても、帰りの最終便に間に合いません。'
    },
    kMissLastWarn: {
      en: 'Shorten your stay at the viewpoint, or arrange a taxi for the way back.',
      ko: '전망 지점 체류 시간을 줄이거나 돌아올 때 택시를 이용하세요.',
      zh: '請縮短在觀景點停留的時間，或回程改搭計程車。',
      ja: '展望地点にいる時間を短くするか、帰りはタクシーを手配してください。'
    },
    kTransitWarn: {
      en: 'Part of this route has no public transport at the planned time. {taxi}',
      ko: '계획한 시각에 대중교통이 없는 구간이 있습니다. {taxi}',
      zh: '部分路段在預定時間沒有大眾運輸。{taxi}',
      ja: '計画した時刻に公共交通が動いていない区間があります。{taxi}'
    },
    kTaxiAlt: { en: 'By taxi from {from}: about {n} min.', ko: '{from}에서 택시로 약 {n}분.', zh: '從{from}搭計程車約 {n} 分鐘。', ja: '{from}からタクシーで約{n}分です。' },
    kVenueHours: { en: '{name}: open {open}–{close} on this day.', ko: '{name}: 이날 {open}–{close} 영업.', zh: '{name}：當天營業 {open}–{close}。', ja: '{name}：この日は {open}〜{close} 営業。' },
    kLastEntry: { en: '(last entry {t})', ko: '(입장 마감 {t})', zh: '（最後入場 {t}）', ja: '（最終入場 {t}）' },
    kVenueOutside: { en: 'your arrival time is outside these hours', ko: '도착 시각이 영업시간 밖입니다', zh: '抵達時間不在營業時間內', ja: '到着時刻が営業時間外です' },
    kVenueClosed: { en: '{name} is closed on this day.', ko: '{name}은(는) 이날 휴무입니다.', zh: '{name}當天休館。', ja: '{name}はこの日は休みです。' },
    kStaysTitle: { en: 'Real places to stay — departure time from each', ko: '실제 숙소 — 숙소별 출발 시각', zh: '真實住宿 — 各住宿的出發時間', ja: '実在の宿 — 宿ごとの出発時刻' },
    kNoPrices: {
      en: 'Room prices change daily, so check them on each hotel\'s official site.',
      ko: '객실 요금은 날마다 바뀌므로 각 숙소의 공식 사이트에서 확인하세요.',
      zh: '房價每天變動，請至各住宿官方網站確認。',
      ja: '宿泊料金は日によって変わるため、各宿の公式サイトで確認してください。'
    },
    kPlacesTitle: { en: 'Real places to eat & stop by', ko: '실제 식당·들를 곳', zh: '真實的餐廳與景點設施', ja: '実在の店・立ち寄り先' },
    kPlacesAt: {
      en: 'Checked against the time you will be nearby ({t}) on your travel date.',
      ko: '여행 당일 근처에 있을 시각({t})에 영업하는지 확인했습니다.',
      zh: '已依旅行當天您在附近的時間（{t}）確認是否營業。',
      ja: '旅行日の、近くにいる時刻（{t}）に開いているかを判定しています。'
    },
    kOpenAt: { en: 'Open at {t}', ko: '{t} 영업 중', zh: '{t} 營業中', ja: '{t} 営業中' },
    kNotYet: { en: 'Not open yet at {t}', ko: '{t}에는 영업 전', zh: '{t} 尚未營業', ja: '{t} は開店前' },
    kClosedAt: { en: 'Closed at {t}', ko: '{t}에는 영업 종료', zh: '{t} 已打烊', ja: '{t} は営業時間外' },
    kClosedDay: { en: 'Closed that day', ko: '이날 휴무', zh: '當天公休', ja: 'この日は定休日' },
    kLO: { en: 'last order', ko: '라스트 오더', zh: '最後點餐', ja: 'L.O.' },
    kOfficial: { en: 'Official site', ko: '공식 사이트', zh: '官方網站', ja: '公式サイト' },
    kSources: { en: 'Sources', ko: '출처', zh: '資料來源', ja: '出典' },
    kSourcesNote: {
      en: 'Checked on official sites on {date}.',
      ko: '{date}에 공식 사이트에서 확인했습니다.',
      zh: '已於 {date} 在官方網站確認。',
      ja: '{date} に公式サイトで確認しました。'
    },
    kEst: { en: '(estimate)', ko: '(추정)', zh: '（估計）', ja: '（目安）' },
    kEstExplain: {
      en: 'Times marked “estimate” are not stated on official sites and were worked out from official timetables or guides.',
      ko: '“추정” 표시는 공식 사이트에 명시되지 않아 공식 시간표·안내에서 계산한 값입니다.',
      zh: '標示「估計」的時間未見於官方網站，是依官方時刻表或指南推算。',
      ja: '「目安」は公式に書かれていない値で、公式の時刻表や案内から計算したものです。'
    },
    kUnknownService: {
      en: 'Timetable for this period not confirmed on the official site yet.',
      ko: '이 시기의 운행 시간은 공식 사이트에서 아직 확인되지 않았습니다.',
      zh: '此期間的班次尚未在官方網站確認。',
      ja: 'この時期の運行時間は、公式でまだ確認できていません。'
    },
    kUnknownWarn: {
      en: 'Some timetables for your date are not confirmed yet. Check the operator\'s official site.',
      ko: '여행일의 일부 운행 시간이 아직 확인되지 않았습니다. 운영사 공식 사이트를 확인하세요.',
      zh: '旅行日的部分班次尚未確認，請至營運單位官方網站確認。',
      ja: '旅行日の運行時間に、まだ確認できていないものがあります。運行会社の公式サイトで確認してください。'
    },
    kBackUnknown: {
      en: 'The last {line} back is not confirmed on the official site, so no time is shown.',
      ko: '돌아오는 {line} 막차가 공식 사이트에서 확인되지 않아 시각을 표시하지 않습니다.',
      zh: '回程{line}末班未能在官方網站確認，因此不顯示時間。',
      ja: '帰りの{line}の最終便が公式で確認できないため、時刻は出していません。'
    },
    kBackClosed: {
      en: '{line} is not running on this day.',
      ko: '{line}은(는) 이날 운행하지 않습니다.',
      zh: '{line}當天停駛。',
      ja: '{line}はこの日は運休です。'
    },
    kVenueUnknown: {
      en: '{name}: hours for this day are not confirmed on the official site.',
      ko: '{name}: 이날의 영업시간은 공식 사이트에서 확인되지 않았습니다.',
      zh: '{name}：當天營業時間未能在官方網站確認。',
      ja: '{name}：この日の営業時間は公式で確認できていません。'
    },
    kHoursUnknown: { en: 'Hours not confirmed', ko: '영업시간 미확인', zh: '營業時間未確認', ja: '営業時間は未確認' },
    kNoPlaces: {
      en: 'No shops near this view could be confirmed on official sites.',
      ko: '이 풍경 근처에서 공식 사이트로 확인된 가게가 없습니다.',
      zh: '此風景附近沒有能在官方網站確認的店家。',
      ja: 'この景色の近くで、公式に営業時間を確認できた店はありません。'
    },
    kidsFoodNote: {
      en: 'Traveling with children: specialties that are mainly alcohol are not shown.',
      ko: '어린이 동반: 술이 중심인 명물은 표시하지 않습니다.',
      zh: '攜帶兒童：不顯示以酒類為主的名產。',
      ja: '子連れのため、お酒が中心の名物は表示していません。'
    },
    // 対話
    kChatHello: {
      en: 'Hi! What kind of Kobe view would you like to see?',
      ko: '안녕하세요! 고베에서 어떤 풍경을 보고 싶으세요?',
      zh: '您好！想看神戶的什麼樣的風景呢？',
      ja: 'こんにちは！神戸でどんな景色を見たいですか？'
    },
    kChatNone: {
      en: 'Honestly, no Kobe view matches “{kind}” in month {month} at that time of day.',
      ko: '솔직히 말씀드리면 {month}월, 그 시간대에 “{kind}”에 맞는 고베의 풍경은 없습니다.',
      zh: '老實說，{month} 月的該時段，神戶沒有符合「{kind}」的風景。',
      ja: '正直に言うと、{month}月のその時間帯に「{kind}」に合う神戸の景色はありません。'
    },
    kChatNear: {
      en: 'These match part of what you asked for:',
      ko: '조건의 일부에 맞는 곳은 다음과 같습니다:',
      zh: '以下符合部分條件：',
      ja: '条件の一部に合う景色はこちらです：'
    },
    // 計測レポート
    kReportTitle: { en: 'Visitor data (demo for tourism partners)', ko: '방문자 데이터 (관광 관계자용 데모)', zh: '旅客數據（觀光單位示範）', ja: '計測レポート（観光関係者向けデモ）' },
    kReportLead: {
      en: 'What visitors looked at and where they went next. In this demo only the records on this device are shown; in service, all consenting visitors would be totaled.',
      ko: '방문자가 무엇을 보고 다음에 어디로 갔는지 보여 줍니다. 이 데모에서는 이 기기의 기록만 표시하며, 실제 서비스에서는 동의한 모든 방문자를 집계합니다.',
      zh: '顯示旅客看了什麼、接著去了哪裡。此示範版只顯示本裝置的記錄；正式服務時將統計所有同意的旅客。',
      ja: '旅行者が何を見て、次にどこへ進んだかを示します。このデモではこの端末の記録だけを表示します。本番では、同意したすべての利用者を集計します。'
    },
    kConsentOn: { en: 'Recording: on', ko: '기록: 켜짐', zh: '記錄：開啟', ja: '記録：オン' },
    kConsentOff: { en: 'Recording: off (declined)', ko: '기록: 꺼짐 (거부)', zh: '記錄：關閉（已拒絕）', ja: '記録：オフ（同意なし）' },
    kConsentUnset: { en: 'Recording: not asked yet', ko: '기록: 아직 묻지 않음', zh: '記錄：尚未詢問', ja: '記録：未回答' },
    kEndpointOn: { en: 'sending to the server', ko: '서버로 전송 중', zh: '傳送至伺服器', ja: 'サーバーに送信中' },
    kEndpointOff: { en: 'kept on this device only', ko: '이 기기에만 보관', zh: '僅保存在本裝置', ja: 'この端末の中だけに保存' },
    kClear: { en: 'Clear records', ko: '기록 지우기', zh: '清除記錄', ja: '記録を消す' },
    kReportEmpty: { en: 'No records yet.', ko: '아직 기록이 없습니다.', zh: '尚無記錄。', ja: 'まだ記録がありません。' },
    kFunnel: { en: 'From looking to going', ko: '보기에서 방문까지', zh: '從瀏覽到出發', ja: '見てから出かけるまで' },
    kEv_view_spot: { en: 'views opened', ko: '풍경 열람', zh: '瀏覽風景', ja: '景色の閲覧' },
    kEv_save_plan: { en: 'plans saved', ko: '일정 저장', zh: '儲存行程', ja: '旅程の保存' },
    kEv_open_directions: { en: 'map directions', ko: '지도 길 안내', zh: '地圖導航', ja: '地図の道案内' },
    kEv_open_hotel: { en: 'hotel sites', ko: '숙소 사이트', zh: '住宿網站', ja: '宿の公式サイト' },
    kEv_open_place: { en: 'shop sites', ko: '가게 사이트', zh: '店家網站', ja: '店・施設の公式サイト' },
    kEv_ad_click: { en: 'ad slot taps', ko: '광고 자리 클릭', zh: '廣告欄位點擊', ja: '広告枠のクリック' },
    kDevices: { en: 'devices', ko: '기기 수', zh: '裝置數', ja: '端末数' },
    kBySpot: { en: 'Views opened, by view', ko: '풍경별 열람 수', zh: '各風景瀏覽次數', ja: '景色ごとの閲覧数' },
    kBySource: { en: 'Where visitors came from', ko: '유입 경로', zh: '流量來源', ja: '流入元' },
    kUtmHelp: {
      en: 'Add ?utm_source=…&utm_campaign=… to ad and QR links to see which campaign brought visitors. “(direct)” means no tag.',
      ko: '광고·QR 링크에 ?utm_source=…&utm_campaign=…를 붙이면 어떤 캠페인으로 왔는지 알 수 있습니다. “(direct)”는 표시가 없는 경우입니다.',
      zh: '在廣告或 QR 連結加上 ?utm_source=…&utm_campaign=…，即可得知旅客來自哪個活動。「(direct)」表示沒有標記。',
      ja: '広告やQRコードのURLに ?utm_source=…&utm_campaign=… を付けると、どのキャンペーンから来たか分かります。「(direct)」は印なしです。'
    },
    kByHotel: { en: 'Hotel sites opened', ko: '숙소 사이트 열람', zh: '開啟的住宿網站', ja: '開かれた宿の公式サイト' },
    kByLang: { en: 'By language', ko: '언어별', zh: '依語言', ja: '言語別' },
    // 天気がその景色に適しているか（Open-Meteo の、見る時間帯の予報）
    kWxTitle: { en: 'Weather for this view', ko: '이 풍경에 맞는 날씨인가', zh: '天氣是否適合這片風景', ja: 'この景色に天気は' },
    kWxLoading: { en: 'Checking the forecast…', ko: '예보를 확인하는 중…', zh: '正在確認預報…', ja: '予報を確かめています…' },
    kWxGood: { en: 'Good for this view', ko: '이 풍경에 적합', zh: '適合觀賞', ja: '適している' },
    kWxBad: { en: 'Not good for this view ({why})', ko: '이 풍경에 적합하지 않음 ({why})', zh: '不適合觀賞（{why}）', ja: '適さない（{why}）' },
    kWxBoth: { en: 'Not good outdoors ({why}) — you can still see it from {inside}', ko: '야외는 적합하지 않음 ({why}). {inside}에서는 볼 수 있습니다', zh: '不適合在戶外觀賞（{why}），但可從{inside}觀賞', ja: '屋外は適さない（{why}）。{inside}からは見られる' },
    kWxIndoor: { en: 'Seen from indoors, so the weather does not matter', ko: '실내에서 보므로 날씨는 상관없습니다', zh: '在室內觀賞，不受天氣影響', ja: '屋内なので天気を気にしなくてよい' },
    kWxPop: { en: 'Chance of rain {p}%.', ko: '강수 확률 {p}%.', zh: '降雨機率{p}%。', ja: '降水確率{p}%。' },
    kWxFog: { en: 'Fog may hide the view.', ko: '안개로 잘 보이지 않을 수 있습니다.', zh: '可能因霧看不清楚。', ja: '霧で見えにくいかもしれない。' },
    kWxCloud: { en: 'Overcast: the sunset may not show.', ko: '흐려서 석양이 보이지 않을 수 있습니다.', zh: '陰天，可能看不到夕陽。', ja: 'くもりで夕日が見えにくいかもしれない。' },
    kWx_rain: { en: 'rain', ko: '비', zh: '雨', ja: '雨' },
    kWx_snow: { en: 'snow', ko: '눈', zh: '雪', ja: '雪' },
    kWx_thunder: { en: 'thunder', ko: '뇌우', zh: '雷', ja: '雷' },
    kWx_wind: { en: 'strong wind', ko: '강풍', zh: '強風', ja: '強風' },
    kWxWindRide: { en: 'Cable cars and ropeways may stop in strong wind.', ko: '강풍 시 케이블카·로프웨이가 멈출 수 있습니다.', zh: '強風時纜車可能停駛。', ja: '強風でケーブル・ロープウェーが止まることがある。' },
    kWxDetail: {
      en: 'Forecast {a}:00–{b}:00: {w}, rain chance up to {p}%, gusts up to {g} m/s (Open-Meteo)',
      ko: '{a}시~{b}시 예보: {w}, 강수 확률 최고 {p}%, 순간 풍속 최대 {g}m/s (Open-Meteo)',
      zh: '{a}點～{b}點預報：{w}，降雨機率最高{p}%，最大陣風{g}m/s（Open-Meteo）',
      ja: '{a}時〜{b}時の予報：{w}、降水確率 最高{p}%、最大瞬間風速 {g}m/s（Open-Meteo）'
    },
    kWxRange: { en: 'No forecast yet (available up to 16 days ahead). Check again closer to the day.', ko: '아직 예보가 없습니다 (16일 앞까지). 가까워지면 다시 확인하세요.', zh: '尚無預報（最多16天內）。接近出發日時請再確認。', ja: '予報はまだ出ていません（16日先まで）。近くなったら確かめてください。' },
    kWxError: { en: 'Could not get the forecast. Check the weather before you go.', ko: '예보를 가져오지 못했습니다. 출발 전에 날씨를 확인하세요.', zh: '無法取得預報，出發前請確認天氣。', ja: '予報を取得できませんでした。出かける前に天気を確かめてください。' },
    // 種類（神戸版で使う分類）
    kind_flowers: { en: 'Flowers & gardens', ko: '꽃·정원', zh: '花與庭園', ja: '花・庭園' },
    kind_history: { en: 'Historic streets', ko: '역사 거리', zh: '歷史街區', ja: '歴史の町並み' },
    kind_nature: { en: 'Waterfalls & forest', ko: '폭포·숲', zh: '瀑布與森林', ja: '滝・森' }
  };
  Object.keys(K).forEach(function (k) { STRINGS[k] = K[k]; });
})();
