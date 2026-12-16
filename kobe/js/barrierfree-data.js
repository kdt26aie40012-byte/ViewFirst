// 神戸版のバリアフリー評価の中身（評価の決め方は barrierfree.js）
// 2026-12-14 に運行会社・施設・神戸市・兵庫県の公式の情報で確かめた。公式に書かれていないことは null（未確認）にした。
// 2026-12-16 に出典と1つずつ照合し直し、出典に無い記述を消した（README の「バリアフリー（神戸版）」）
// 点数：0 問題なし / 1 介助・条件つき・一部 / 2 難しい / null 未確認
// 共通：神戸市バス（16・18・75系統を含む）は運転士がスロープを出し、車いすを固定する。ハンドル型電動車いすは乗れない
//       （https://kotsu.city.kobe.lg.jp/bus/how-to-ride/for-wheelchair-users）。神姫バスのシティー・ループ／ポートループは公式の記載がなく未確認
// 市の「KOBEどこでも車いす」：市内の拠点で車いすを無料で借りられる（予約不要。https://www.city.kobe.lg.jp/a64051/kanko/leisure/universal.html）
(function () {
  function T(ja, en, ko, zh) { return { ja: ja, en: en, ko: ko, zh: zh }; }
  var CHECKED = '2026-12-16';
  var CITY_BUS = { label: '神戸市バス 車いすでのご利用', url: 'https://kotsu.city.kobe.lg.jp/bus/how-to-ride/for-wheelchair-users' };
  var KOBE_CHAIR = { label: '神戸市 KOBEどこでも車いす', url: 'https://www.city.kobe.lg.jp/a64051/kanko/leisure/universal.html' };

  window.BF_DATA = {
    'kobe-maya': {
      checked: CHECKED,
      score: { step: 1, slope: null, ride: 1, view: null, toilet: 1 },
      short: T('乗り場に急な階段（係員が介助）・電動車いすは不可', 'Steep stairs at the stations (staff help) · no power chairs', '승강장에 가파른 계단(직원 도움)·전동 휠체어 불가', '乘車處有陡梯（員工協助）・電動輪椅不可'),
      items: {
        step: T('ケーブルとロープウェーの乗り場に急な階段があり、係員ができる範囲で乗り降りを手伝う。運営会社は「すべての駅はバリアフリーに対応していない」としている', 'The cable car and ropeway stations have steep stairs; staff help where they can. The operator states that none of its stations are barrier-free.', '케이블카와 로프웨이 승강장에 가파른 계단이 있어 직원이 가능한 범위에서 승하차를 돕습니다. 운영사는 \'모든 역이 배리어프리에 대응하지 않는다\'고 안내합니다.', '纜車與空中纜車乘車處有陡梯，員工會在能力範圍內協助上下車。營運公司表示「所有車站都未對應無障礙」。'),
        ride: T('市バス18系統はスロープで乗れる。ケーブル・ロープウェーは係員の介助で乗れるが、危ないときは乗れないことがあり、重い電動車いすは乗れない（乗降口の幅 ケーブル75cm・ロープウェー94cm）', 'City Bus 18 has a ramp. The cable car and ropeway take wheelchairs with staff help, but may refuse when unsafe, and heavy power chairs cannot board (door width: cable car 75 cm, ropeway 94 cm).', '시버스 18계통은 경사판으로 탈 수 있습니다. 케이블카·로프웨이는 직원 도움으로 탈 수 있지만 위험할 때는 탈 수 없고, 무거운 전동 휠체어는 불가(출입구 폭 케이블카 75cm·로프웨이 94cm).', '市巴士18系統可用斜板上車。纜車與空中纜車可在員工協助下搭乘，但危險時可能無法搭乘，重型電動輪椅不可（出入口寬度：纜車75公分、空中纜車94公分）。'),
        toilet: T('ロープウェー星の駅の2階（摩耶ビューテラス702の横）に多目的トイレがある（公式の構内図）。2階までの車いすでの行き方は公式の記載がない', 'There is an accessible toilet on the 2nd floor of the ropeway’s Hoshi-no-eki station, next to Maya View Terrace 702 (official station map). There is no official information on reaching the 2nd floor by wheelchair.', '로프웨이 호시노에키 2층(마야 뷰 테라스 702 옆)에 다목적 화장실이 있습니다(공식 구내도). 2층까지 휠체어로 가는 방법은 공식 기재가 없습니다.', '空中纜車星之站2樓（摩耶View Terrace 702旁）設有多功能廁所（官方站內圖）。坐輪椅前往2樓的方式無官方說明。')
      },
      notes: [T('星の駅から掬星台までの道は公式の記載がない。行く前に星の駅（078-861-2998）へ問い合わせを。', 'There is no official information on the path from Hoshi-no-eki to Kikuseidai. Call Hoshi-no-eki (078-861-2998) before you go.', '호시노에키에서 기쿠세이다이까지의 길은 공식 기재가 없습니다. 가기 전에 호시노에키(078-861-2998)에 문의하세요.', '從星之站到掬星台的路況沒有官方說明。出發前請洽詢星之站（078-861-2998）。')],
      sources: [{ label: 'まやビューライン よくある質問', url: 'https://koberope.jp/faq/' }, { label: 'まやビューライン ご利用案内', url: 'https://koberope.jp/maya/guide/' }, CITY_BUS]
    },
    'kobe-rokko': {
      checked: CHECKED,
      score: { step: 1, slope: 1, ride: 1, view: 0, toilet: null },
      short: T('ケーブルのホームは階段（事前連絡で係員が介助）・テラスに起伏', 'Cable car platforms are stairs (staff help if you call ahead) · uneven terrace', '케이블카 승강장은 계단(사전 연락 시 직원 도움)·테라스에 기복', '纜車月台為樓梯（事先聯絡可由員工協助）・露台有起伏'),
      items: {
        step: T('六甲ケーブルはエレベーターがなく、ホームは階段。係員が手伝うので、事前に 078-861-5288 へ連絡する', 'The Rokko Cable Car has no elevator and the platforms are stairs. Staff will help — call 078-861-5288 in advance.', '롯코 케이블카는 엘리베이터가 없고 승강장은 계단입니다. 직원이 도우므로 사전에 078-861-5288로 연락하세요.', '六甲纜車沒有電梯，月台為樓梯。員工會協助，請事先撥打 078-861-5288 聯絡。'),
        slope: T('ガーデンテラスは通れるが多少の起伏があり、付き添いの人と一緒にと案内されている', 'You can get around Garden Terrace, but it is a little uneven; the operator recommends going with a companion.', '가든 테라스는 지나갈 수 있지만 다소 기복이 있어 동행자와 함께하도록 안내합니다.', '花園露台可以通行，但有些起伏，官方建議與陪同者一起前往。'),
        ride: T('市バス16系統はスロープで乗れる。六甲ケーブルは係員の介助で乗れる。六甲山上バスは公式の記載がなく未確認', 'City Bus 16 has a ramp. The cable car takes wheelchairs with staff help. The mountain-top bus is not confirmed (no official information).', '시버스 16계통은 경사판으로 탈 수 있습니다. 롯코 케이블카는 직원 도움으로 탈 수 있습니다. 롯코산조 버스는 공식 기재가 없어 미확인.', '市巴士16系統可用斜板上車。六甲纜車可在員工協助下搭乘。六甲山上巴士無官方說明，未確認。'),
        view: T('ガーデンテラスは車いすで散策できる（起伏あり）。見晴らしの塔の上に上がれるかは未確認', 'You can get around Garden Terrace by wheelchair (it is uneven). Whether you can go up the Miharashi Tower is not confirmed.', '가든 테라스는 휠체어로 산책할 수 있습니다(기복 있음). 미하라시 탑 위로 올라갈 수 있는지는 미확인.', '花園露台可坐輪椅散步（有起伏）。能否登上展望塔未確認。')
      },
      notes: [],
      sources: [{ label: '六甲山ポータル よくある質問（ガーデンテラス・六甲ケーブル）', url: 'https://www.rokkosan.com/faq/' }, CITY_BUS]
    },
    'kobe-arima': {
      checked: CHECKED,
      score: { step: null, slope: null, ride: null, view: 0, toilet: 0 },
      short: T('駅から金の湯までの坂道の情報は公式になし（金の湯は段差なし）', 'No official info on the slope from the station (Kin-no-yu itself is step-free)', '역에서 긴노유까지의 비탈길 정보는 공식에 없음(긴노유는 단차 없음)', '車站到金之湯的坡道無官方資訊（金之湯本身無高低差）'),
      items: {
        view: T('金の湯の入口は平らで、スロープと車いす対応エレベーターがある', 'Kin-no-yu has a level entrance, a ramp and a wheelchair-accessible elevator.', '긴노유 입구는 평평하고 경사로와 휠체어 대응 엘리베이터가 있습니다.', '金之湯入口平坦，設有斜坡與輪椅可用的電梯。'),
        toilet: T('金の湯に障害者対応トイレがある。車いすの貸し出しもある', 'Kin-no-yu has an accessible toilet and lends wheelchairs.', '긴노유에 장애인 대응 화장실이 있고 휠체어도 빌려줍니다.', '金之湯設有無障礙廁所，也出借輪椅。')
      },
      notes: [T('温泉街の路地は狭く坂が多く、車も通る（アプリの注意書き）。坂の勾配の公式な情報はないので、介助者と一緒に。近くに体の不自由な人のための乗り降り場所がある。', 'The lanes are narrow and hilly, with cars passing (from this app’s notes). There is no official information on how steep they are, so go with a helper. There is a drop-off point nearby for people with disabilities.', '온천가 골목은 좁고 비탈이 많으며 차도 다닙니다(앱의 주의 사항). 경사도에 대한 공식 정보는 없으니 도우미와 함께하세요. 근처에 장애인을 위한 승하차 장소가 있습니다.', '溫泉街巷弄狹窄、坡多，也有車輛通行（本App的注意事項）。坡度無官方資訊，請與協助者同行。附近設有身障者上下車處。')],
      sources: [{ label: '神戸市 バリアフリー情報 金の湯', url: 'https://www.city.kobe.lg.jp/a64051/kenko/handicap/syakaikatdudou/barrierfree/shurui/bunka/03-30.html' }]
    },
    'kobe-nunobiki-herb': {
      checked: CHECKED,
      score: { step: 0, slope: 1, ride: 1, view: 0, toilet: 0 },
      short: T('ロープウェイは車いすのまま乗れる・園内に急な下り坂', 'Ropeway takes wheelchairs as they are · steep downhill paths in the garden', '로프웨이는 휠체어 그대로 탑승·원내에 가파른 내리막', '空中纜車可坐輪椅搭乘・園內有陡下坡'),
      items: {
        step: T('園内は段差なく歩ける', 'The garden is step-free.', '원내는 단차 없이 다닐 수 있습니다.', '園內無高低差。'),
        slope: T('園は全体が下り坂で、一部急。乗り場と園内に基準に合わない急なスロープがある', 'The whole garden slopes downhill and is steep in places; there are ramps steeper than the standard at the station and in the garden.', '원 전체가 내리막이고 일부 가파릅니다. 승강장과 원내에 기준에 맞지 않는 가파른 경사로가 있습니다.', '整個園區為下坡，部分路段很陡。乘車處與園內有不符合標準的陡斜坡。'),
        ride: T('車いすに座ったまま乗れる（1台に車いす1名と付き添い3名まで）。乗るときは係員が手伝う。秋・冬に点検で運休する', 'You can ride seated in your wheelchair (one wheelchair and up to three companions per gondola), with staff help. Closed for inspections in autumn and winter.', '휠체어에 앉은 채 탈 수 있습니다(곤돌라 1대에 휠체어 1명·동행 3명까지). 탈 때 직원이 돕습니다. 가을·겨울에 점검으로 운휴.', '可坐在輪椅上搭乘（每台車廂限輪椅1名與陪同者3名），搭乘時由員工協助。秋冬會因檢修停駛。'),
        view: T('山頂の展望エリアから見られる', 'You can see the view from the top-station viewing area.', '정상의 전망 구역에서 볼 수 있습니다.', '可從山頂展望區觀賞。'),
        toilet: T('障害者対応トイレと車いす対応エレベーターがある。電動アシスト付き車いすを4台貸し出している', 'Accessible toilets and a wheelchair elevator; four power-assisted wheelchairs for loan.', '장애인 대응 화장실과 휠체어 대응 엘리베이터가 있습니다. 전동 보조 휠체어 4대를 빌려줍니다.', '設有無障礙廁所與輪椅可用電梯，並出借4台電動輔助輪椅。')
      },
      notes: [T('山麓駅前に車いす専用駐車場が2台分ある（先着順）。', 'Two wheelchair parking spaces in front of the base station (first come).', '산기슭 역 앞에 휠체어 전용 주차장 2대분(선착순).', '山麓站前有2個輪椅專用車位（先到先停）。')],
      sources: [{ label: '神戸布引ハーブ園 よくある質問', url: 'https://www.kobeherb.com/faq/' }, { label: '神戸市 バリアフリー情報 布引ハーブ園', url: 'https://www.city.kobe.lg.jp/a53249/kenko/handicap/syakaikatdudou/barrierfree/shurui/bunka/03-17.html' }]
    },
    'kobe-nunobiki-falls': {
      checked: CHECKED,
      score: { step: null, slope: null, ride: 0, view: null, toilet: 1 },
      short: T('車いすの公式情報なし・市の地図ではハイキングコース', 'No official wheelchair info · listed by the city as a hiking course', '휠체어 공식 정보 없음·시 지도에서는 하이킹 코스', '無輪椅官方資訊・市府地圖列為健行路線'),
      items: {
        ride: T('乗り物は使わない（新神戸駅から歩く）', 'No transport needed (walk from Shin-Kobe Station).', '교통수단은 이용하지 않음(신고베역에서 걷기).', '不需搭乘交通工具（從新神戶站步行）。'),
        toilet: T('起点の新神戸駅に障害者用トイレとエレベーターがある。駅の観光案内所で車いすを貸し出している', 'Shin-Kobe Station (the starting point) has accessible toilets and elevators; the tourist information center there lends wheelchairs.', '출발점인 신고베역에 장애인용 화장실과 엘리베이터가 있고, 역 관광안내소에서 휠체어를 빌려줍니다.', '起點新神戶站設有身障者廁所與電梯，車站觀光服務處出借輪椅。')
      },
      notes: [T('市が載せている地図では、新神戸駅から往復約1km・40分のハイキングコースとして紹介されている。アプリの注意書きのとおり石段があり、雨の後は滑りやすい。車いすで行けるという公式の情報はない。', 'The map published by the city presents it as a hiking course (about 1 km round trip, 40 minutes from Shin-Kobe Station). As this app notes, there are stone steps that get slippery after rain. There is no official information saying it is wheelchair accessible.', '시가 게재한 지도에서는 신고베역에서 왕복 약 1km·40분의 하이킹 코스로 소개합니다. 앱의 주의 사항처럼 돌계단이 있고 비 온 뒤에는 미끄럽습니다. 휠체어로 갈 수 있다는 공식 정보는 없습니다.', '市府刊登的地圖將其介紹為從新神戶站往返約1公里、40分鐘的健行路線。如本App注意事項所述有石階，雨後濕滑。沒有可坐輪椅前往的官方資訊。')],
      sources: [{ label: '布引の滝周辺マップ（神戸市掲載）', url: 'https://www.city.kobe.lg.jp/documents/21618/nunobikitakimappuomotenew.pdf' }, { label: '神戸市 バリアフリー情報 新神戸駅観光案内所', url: 'https://www.city.kobe.lg.jp/a64051/kenko/handicap/syakaikatdudou/barrierfree/shurui/bunka/03094.html' }]
    },
    'kobe-kitano': {
      checked: CHECKED,
      score: { step: 1, slope: 1, ride: null, view: 1, toilet: 1 },
      short: T('館の前に段差・階段・急な坂道・館にトイレなし', 'Steps in front of the house · steep streets · no toilet at the house', '관 앞에 단차·계단·가파른 비탈길·관에 화장실 없음', '館前有高低差與階梯・陡坡道・館內無廁所'),
      items: {
        step: T('風見鶏の館の建物の前の通路に段差・階段がある。館の中（2階など）の公式情報はない', 'There are steps on the path in front of the Weathercock House. No official information about inside the house (upper floor, etc.).', '풍향계의 집 건물 앞 통로에 단차·계단이 있습니다. 관 내부(2층 등)의 공식 정보는 없습니다.', '風見雞館建築前的通道有高低差與階梯。館內（2樓等）無官方資訊。'),
        slope: T('北野は坂の街。観光案内所のトイレへは「階段または急勾配の公道」を通ると市が案内している', 'Kitano is hilly. The city notes that the tourist information center toilet is reached by “stairs or a steep public road”.', '기타노는 비탈의 거리입니다. 관광안내소 화장실은 \'계단 또는 급경사의 공도\'로 간다고 시가 안내합니다.', '北野是坡道之城。市府說明前往觀光服務處廁所需經「樓梯或陡坡公有道路」。'),
        ride: T('シティー・ループ（神姫バス）の車いす対応は公式の記載がなく未確認', 'Wheelchair access on the City Loop bus is not confirmed (no official information).', '시티 루프(신키 버스)의 휠체어 대응은 공식 기재가 없어 미확인.', 'City Loop（神姬巴士）的輪椅對應無官方說明，未確認。'),
        view: T('洋館は外の通りから眺められるが、中に入れるかは確かめられない', 'You can see the house from the street, but entering it is not confirmed.', '양관은 바깥 길에서 바라볼 수 있지만 안에 들어갈 수 있는지는 확인할 수 없습니다.', '可從外面街道觀賞洋館，但能否入內無法確認。'),
        toilet: T('風見鶏の館には来館者用トイレがない。北野観光案内所に障害者対応トイレがあるが、地下1階で、階段か急な坂を通る', 'There is no visitor toilet at the house. The Kitano tourist information center has an accessible toilet, but it is in the basement, reached by stairs or a steep slope.', '풍향계의 집에는 방문객용 화장실이 없습니다. 기타노 관광안내소에 장애인 대응 화장실이 있지만 지하 1층으로 계단이나 가파른 비탈을 지납니다.', '風見雞館沒有訪客廁所。北野觀光服務處有無障礙廁所，但位於地下1樓，須經樓梯或陡坡。')
      },
      notes: [],
      sources: [{ label: '神戸市 バリアフリー情報 風見鶏の館', url: 'https://www.city.kobe.lg.jp/a21651/kenko/handicap/syakaikatdudou/barrierfree/shurui/bunka/03089.html' }, { label: '神戸市 バリアフリー情報 北野観光案内所', url: 'https://www.city.kobe.lg.jp/a64051/kenko/handicap/syakaikatdudou/barrierfree/shurui/bunka/03093.html' }]
    },
    'kobe-meriken': {
      checked: CHECKED,
      score: { step: 0, slope: 0, ride: 1, view: 1, toilet: 0 },
      short: T('屋上デッキは階段のため車いす不可（公園と展望階は可）', 'Rooftop deck is stairs only — no wheelchairs (park and indoor floors OK)', '옥상 데크는 계단이라 휠체어 불가(공원·전망층은 가능)', '頂樓甲板僅有樓梯，輪椅不可（公園與室內展望樓層可）'),
      items: {
        step: T('メリケンパークとタワーの前は平らで、入口は自動ドア', 'Meriken Park and the area in front of the tower are level; the entrance has automatic doors.', '메리켄 파크와 타워 앞은 평평하고 입구는 자동문입니다.', '美利堅公園與塔前地面平坦，入口為自動門。'),
        slope: T('タワーの前は平らと市が案内している', 'The city describes the area in front of the tower as level.', '시는 타워 앞이 평평하다고 안내합니다.', '市府說明塔前地面平坦。'),
        ride: T('ポートタワーのエレベーターは、係員が付き添って手動運転に切り替える。上がる前に地上階で係員に伝える', 'At Port Tower, a staff member rides with you and switches the elevator to manual. Tell staff on the ground floor before going up.', '포트 타워 엘리베이터는 직원이 동행해 수동 운전으로 바꿉니다. 올라가기 전에 지상층에서 직원에게 알리세요.', '神戶塔電梯由員工陪同並切換為手動運轉。上樓前請在地面樓層告知員工。'),
        view: T('展望1〜5階の屋内には車いすで入れる（通路が狭く、大きさによっては入れない）。展望階どうしを移るときも係員がエレベーターを動かす。屋上デッキには車いすでは入れない。公園からはタワーの夜景を見られる', 'Indoor observation floors 1–5 are wheelchair accessible (narrow aisles; large chairs may not fit). Staff operate the elevator each time you move between floors. Wheelchairs cannot enter the rooftop deck. The night view of the tower can be enjoyed from the park.', '전망 1~5층 실내는 휠체어로 들어갈 수 있습니다(통로가 좁아 크기에 따라 불가). 전망층 사이를 이동할 때도 직원이 엘리베이터를 조작합니다. 옥상 데크에는 휠체어로 들어갈 수 없습니다. 공원에서 타워 야경을 볼 수 있습니다.', '室內展望1～5樓可坐輪椅進入（通道狹窄，視輪椅大小可能無法進入）。在展望樓層間移動時也由員工操作電梯。輪椅無法進入頂樓甲板。可從公園欣賞神戶塔夜景。'),
        toilet: T('低層1階にバリアフリートイレ（オストメイト対応）。車いすを3台用意している', 'Accessible toilet (with ostomate facilities) on the lower 1st floor; three wheelchairs available to borrow.', '저층 1층에 배리어프리 화장실(오스토메이트 대응). 휠체어 3대 준비.', '低層1樓設有無障礙廁所（含人工肛門設備），備有3台輪椅。')
      },
      notes: [T('ベビーカーは展望フロアに持ち込めない（通路が非常に狭いため）。', 'Strollers are not allowed on the observation floors (the aisles are very narrow).', '유모차는 전망 플로어에 가지고 갈 수 없습니다(통로가 매우 좁아서).', '嬰兒車不能帶入展望樓層（通道非常狹窄）。')],
      sources: [{ label: '神戸ポートタワー よくある質問', url: 'https://www.kobe-port-tower.com/faq/' }, { label: '神戸市 バリアフリー情報 神戸ポートタワー', url: 'https://www.city.kobe.lg.jp/a02564/kenko/handicap/syakaikatdudou/barrierfree/shurui/bunka/03-15.html' }]
    },
    'kobe-harborland': {
      checked: CHECKED,
      score: { step: null, slope: null, ride: null, view: null, toilet: null },
      short: T('デッキ・観覧車の車いす情報は公式になし', 'No official wheelchair info for the deck or Ferris wheel', '데크·관람차의 휠체어 정보는 공식에 없음', '露台與摩天輪無輪椅官方資訊'),
      items: {},
      notes: [T('神戸ハーバーランド総合インフォメーションで車いすを無料で借りられる（10:00〜17:30、身分証が必要。KOBEどこでも車いす）。観覧車の乗り場の段差やトイレは公式の情報がない。車いすで乗れるかは観覧車（078-382-7100）へ問い合わせを。', 'Kobe Harborland Information lends wheelchairs free of charge (10:00–17:30, ID required; Kobe city scheme). There is no official information on steps at the Ferris wheel boarding area or on toilets. Ask the Ferris wheel (078-382-7100) whether wheelchairs can board.', '고베 하버랜드 종합 인포메이션에서 휠체어를 무료로 빌릴 수 있습니다(10:00~17:30, 신분증 필요. 고베 어디서나 휠체어). 관람차 승강장의 단차나 화장실은 공식 정보가 없습니다. 휠체어 탑승 가능 여부는 관람차(078-382-7100)에 문의하세요.', '神戶Harborland綜合服務處可免費借輪椅（10:00～17:30，需身分證。KOBE到處都有輪椅）。摩天輪乘車處的高低差與廁所沒有官方資訊。能否坐輪椅搭乘請洽摩天輪（078-382-7100）。')],
      sources: [{ label: 'umie モザイク大観覧車', url: 'https://umie.jp/features/mosaickanransya' }, KOBE_CHAIR]
    },
    'kobe-nankinmachi': {
      checked: CHECKED,
      score: { step: null, slope: null, ride: 0, view: null, toilet: 0 },
      short: T('広場までの道の車いす情報は公式になし（多目的トイレあり）', 'No official wheelchair info on the way to the square (accessible toilet nearby)', '광장까지의 길 휠체어 정보는 공식에 없음(다목적 화장실 있음)', '前往廣場路線無輪椅官方資訊（有無障礙廁所）'),
      items: {
        ride: T('乗り物は使わない（元町駅から歩く）', 'No transport needed (walk from Motomachi Station).', '교통수단은 이용하지 않음(모토마치역에서 걷기).', '不需搭乘交通工具（從元町站步行）。'),
        toilet: T('南京町広場から南へ下り、最初の角を東に曲がった「臥龍殿」1階に多目的トイレ（オストメイトあり）。10:00〜18:00頃（土日祝は〜19:00頃）', 'Accessible toilet (with ostomate facilities) on the 1st floor of Garyuden, just south-east of the square. About 10:00–18:00 (to about 19:00 on weekends and holidays).', '난킨마치 광장에서 남쪽으로 내려가 첫 모퉁이를 동쪽으로 돈 \'가류덴\' 1층에 다목적 화장실(오스토메이트 있음). 10:00~18:00경(주말·공휴일 ~19:00경).', '從南京町廣場往南走，第一個轉角往東的「臥龍殿」1樓設有無障礙廁所（含人工肛門設備），約10:00～18:00（週末假日至約19:00）。')
      },
      notes: [T('週末の夕方はとても混み合う（アプリの注意書き）。元町の「神戸プラザホテル」で車いすを無料で借りられる（KOBEどこでも車いす）。', 'Very crowded on weekend evenings (from this app’s notes). Wheelchairs can be borrowed free at Kobe Plaza Hotel in Motomachi (Kobe city scheme).', '주말 저녁에는 매우 붐빕니다(앱의 주의 사항). 모토마치의 \'고베 플라자 호텔\'에서 휠체어를 무료로 빌릴 수 있습니다.', '週末傍晚非常擁擠（本App的注意事項）。可在元町的「神戶廣場飯店」免費借輪椅（KOBE到處都有輪椅）。')],
      sources: [{ label: '南京町 南京町について', url: 'https://www.nankinmachi.or.jp/about' }, KOBE_CHAIR]
    },
    'kobe-sumaura': {
      checked: CHECKED,
      score: { step: 2, slope: 2, ride: 1, view: 2, toilet: null },
      short: T('乗り場まで約70段の階段・山上も階段が多く車いすは難しい', 'About 70 steps to the ropeway and many stairs at the top — difficult by wheelchair', '로프웨이까지 약 70계단·산 위도 계단이 많아 휠체어는 어려움', '到空中纜車約70階、山上階梯也多，輪椅難以前往'),
      items: {
        step: T('ロープウェイ乗り場まで約70段の階段がある', 'About 70 steps up to the ropeway station.', '로프웨이 승강장까지 약 70계단이 있습니다.', '到空中纜車乘車處約有70階。'),
        slope: T('山上は傾斜がきつく、階段が多い', 'The hilltop is steep with many stairs.', '산 위는 경사가 심하고 계단이 많습니다.', '山上坡度陡且階梯多。'),
        ride: T('ロープウェイは車いすを折りたためば載せられる。カーレーターは公式の記載がなく未確認', 'Folded wheelchairs can go on the ropeway. The carelator is not confirmed.', '로프웨이는 휠체어를 접으면 실을 수 있습니다. 카레이터는 공식 기재가 없어 미확인.', '輪椅折疊後可帶上空中纜車。Carelator無官方說明，未確認。'),
        view: T('運営会社は「山上も階段が多くスロープ等の設備がないので、車いすの利用は難しい」としている', 'The operator says that with many stairs and no ramps at the top, wheelchair use is difficult.', '운영사는 \'산 위도 계단이 많고 경사로 등의 설비가 없어 휠체어 이용은 어렵다\'고 안내합니다.', '營運公司表示「山上階梯多且無斜坡等設備，輪椅使用困難」。')
      },
      notes: [],
      sources: [{ label: '須磨浦山上遊園 よくある質問', url: 'https://www.sumaura-yuen.jp/faq.html' }]
    },
    'kobe-maiko': {
      checked: CHECKED,
      score: { step: 1, slope: null, ride: 0, view: 0, toilet: 0 },
      short: T('公園に車いすで回れる区域あり（公式の地図）・海上プロムナードは未確認', 'Parts of the park are wheelchair friendly (official map) · Marine Promenade not confirmed', '공원에 휠체어로 돌 수 있는 구역 있음(공식 지도)·해상 프롬나드는 미확인', '公園有輪椅可通行區域（官方地圖）・海上步道未確認'),
      items: {
        step: T('公園の公式のバリアフリー地図に、車いすで自分で進める区域・手伝いが要る区域・行けない区域が色分けされている。出入口には平らな所・段差・スロープがある', 'The park’s official accessibility map colour-codes areas you can go alone, with help, or not at all. Entrances include level, stepped and ramped ones.', '공원 공식 배리어프리 지도에 혼자 갈 수 있는 구역·도움이 필요한 구역·갈 수 없는 구역이 색으로 구분되어 있습니다. 출입구에는 평평한 곳·단차·경사로가 있습니다.', '公園官方無障礙地圖以顏色區分可自行通行、需協助、無法前往的區域。出入口有平坦、有高低差及斜坡等。'),
        ride: T('山陽 舞子公園駅のエレベーターを使う経路が公式に案内されている', 'The park’s official access guide shows a route using the elevator at Sanyo Maiko-koen Station.', '산요 마이코코엔역의 엘리베이터를 이용하는 경로가 공식 안내되어 있습니다.', '官方交通指南介紹使用山陽舞子公園站電梯的路線。'),
        view: T('公園（橋のたもと）から明石海峡大橋のライトアップを見られる。海上プロムナードの中は未確認', 'You can see the lit-up Akashi Kaikyo Bridge from the park by the bridge. Inside the Marine Promenade is not confirmed.', '공원(다리 근처)에서 아카시 해협 대교 라이트업을 볼 수 있습니다. 해상 프롬나드 내부는 미확인.', '可從公園（橋邊）觀賞明石海峽大橋點燈。海上步道內部未確認。'),
        toilet: T('障害者対応トイレ（オストメイト対応）があり、車いすの貸し出しもある', 'Accessible toilets (with ostomate facilities) and wheelchair loans.', '장애인 대응 화장실(오스토메이트 대응)이 있고 휠체어 대여도 있습니다.', '設有無障礙廁所（含人工肛門設備），也出借輪椅。')
      },
      notes: [T('海沿いは夜風が冷たい。問い合わせは舞子公園管理事務所（078-785-5090）。', 'The shore gets cold in the night wind. Enquiries: Maiko Park office (078-785-5090).', '해안은 밤바람이 차갑습니다. 문의는 마이코 공원 관리사무소(078-785-5090).', '海邊夜風寒冷。洽詢：舞子公園管理事務所（078-785-5090）。')],
      sources: [{ label: '舞子公園 バリアフリー情報', url: 'https://hyogo-maikopark.jp/info/?id=barierfree' }, { label: '兵庫県 舞子公園のバリアフリー', url: 'https://web.pref.hyogo.lg.jp/kf10/universal/baria/tarumi/m-park.html' }, { label: '舞子公園 アクセス', url: 'https://hyogo-maikopark.jp/access/' }]
    },
    'kobe-suma-rikyu': {
      checked: CHECKED,
      score: { step: 1, slope: 1, ride: 0, view: null, toilet: 0 },
      short: T('急な坂と段差あり・介助者と一緒に（アシスト車いす無料）', 'Steep slopes and steps — go with a helper (free power-assisted wheelchairs)', '가파른 비탈과 단차·도우미와 함께(보조 휠체어 무료)', '有陡坡與高低差・請與協助者同行（免費電動輔助輪椅）'),
      items: {
        step: T('園内の所々に段差がある', 'There are steps here and there in the park.', '원내 곳곳에 단차가 있습니다.', '園內各處有高低差。'),
        slope: T('山の斜面にあり、所々に急な坂。公式に「介助者なしでお一人での利用は難しい場合がある」とある', 'The park is on a hillside with steep slopes in places; the park says using it alone without a helper may be difficult.', '산 경사면에 있어 곳곳이 가파릅니다. 공식적으로 \'도우미 없이 혼자 이용하기는 어려울 수 있다\'고 안내합니다.', '公園位於山坡，部分路段很陡。官方表示「沒有協助者獨自使用可能會有困難」。'),
        ride: T('市バス75系統はスロープで乗れる', 'City Bus 75 has a ramp.', '시버스 75계통은 경사판으로 탈 수 있습니다.', '市巴士75系統可用斜板上車。'),
        toilet: T('車いすで使えるトイレが本園に4か所・植物園に1か所。各入口にアシスト付き車いすが無料で用意されている（当日先着順）', 'Wheelchair-accessible toilets: four in the main park, one in the botanical garden. Free power-assisted wheelchairs at each entrance (first come, same day).', '휠체어로 쓸 수 있는 화장실이 본원에 4곳·식물원에 1곳. 각 입구에 보조 휠체어가 무료로 준비되어 있습니다(당일 선착순).', '本園有4處、植物園有1處輪椅可用廁所。各入口免費提供電動輔助輪椅（當日先到先借）。')
      },
      notes: [T('公式サイトに「ベビーカー・車いすが園内通行可能なルート」の地図がある。バラ園までその道で行けるかは地図で確かめて。', 'The official site has a map of routes passable by strollers and wheelchairs. Check on the map whether you can reach the rose garden that way.', '공식 사이트에 \'유모차·휠체어로 원내 통행 가능한 루트\' 지도가 있습니다. 장미원까지 그 길로 갈 수 있는지 지도에서 확인하세요.', '官網有「嬰兒車與輪椅可通行路線」地圖，請以地圖確認能否沿該路線到玫瑰園。')],
      sources: [{ label: '須磨離宮公園 よくある質問', url: 'https://www.kobe-park.or.jp/rikyu/qa/' }, { label: '須磨離宮公園 園内マップ', url: 'https://www.kobe-park.or.jp/rikyu/map/' }, CITY_BUS]
    }
  };
})();
