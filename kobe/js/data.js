// 神戸版のデータ：景色・交通の区間・実在の宿・実在の店と施設
// ・すべて 2026-12-10 に公式サイト（運行会社・施設・神戸市・観光協会）で確認した値。出典URLを各項目に持つ。
// ・公式に書かれていない値は入れないか、est: true（目安）を付けて計算の根拠をコメントに書く。
// ・時刻の 24:05 は翌0:05 のこと（深夜の最終便を日付をまたがずに比べるため）。
// ・運行・営業ルールの形は engine.js の ruleFor を参照。
var VERIFIED = '2026-12-10';

// 停留所・駅名：中国語の訳がないときは、現地の案内表示と照合しやすい日本語表記（漢字）を出す
function N(ja, en, ko, zh) { return { ja: ja, en: en, ko: ko || en, zh: zh || ja }; }
function WALK(mins, from, to, est) { return { mode: 'walk', ride: mins, est: !!est, from: from, to: to }; }

var BG_PHOTO = {
  page: 'https://commons.wikimedia.org/wiki/File:Kobe_Chuo_and_Suma_at_night.jpeg',
  author: 'Laitr Keiows',
  license: 'CC BY-SA 3.0'
};

// ---------- 地名 ----------
var P_SANNOMIYA = N('三宮', 'Sannomiya', '산노미야', '三宮');
var P_SHINKOBE = N('新神戸駅', 'Shin-Kobe Sta.', '신고베역', '新神戶站');

// ---------- 交通の区間 ----------
// 神戸市営地下鉄 西神・山手線（三宮⇔新神戸）
// 出典：所要時間 https://kotsu.city.kobe.lg.jp/subway/timerequired/ ・運賃 s03.pdf ・時刻表（三宮・新神戸）
var SUBWAY_SAN_SHIN = {
  mode: 'subway', name: N('神戸市営地下鉄 西神・山手線', 'Kobe Subway Seishin-Yamate Line', '고베 시영 지하철 세이신·야마테선', '神戶市營地下鐵 西神・山手線'),
  from: P_SANNOMIYA, to: P_SHINKOBE, ride: 2, every: 8, fare: 210,
  // 三宮発 谷上方面（新神戸経由）の最終 0:05。新神戸発 三宮方面の最終は平日0:32・土休日0:03
  service: [
    { days: 'weekday', first: '05:42', last: '24:05', backLast: '24:32' },
    { days: 'weekend', first: '05:42', last: '24:05', backLast: '24:03' }
  ],
  src: 'https://kotsu.city.kobe.lg.jp/subway/timetable1/shinkobe/'
};
var SUBWAY_SHIN_SAN = {
  mode: 'subway', name: SUBWAY_SAN_SHIN.name, from: P_SHINKOBE, to: P_SANNOMIYA, ride: 2, every: 8, fare: 210,
  service: [
    { days: 'weekday', first: '05:26', last: '24:32', backLast: '24:05' },
    { days: 'weekend', first: '05:26', last: '24:03', backLast: '24:05' }
  ],
  src: SUBWAY_SAN_SHIN.src
};

// 神戸市バス18系統（三宮駅ターミナル前 → 新神戸駅前 → 摩耶ケーブル下）
// 所要：公式は「三宮 約10分 → 新神戸 約15分 → 摩耶ケーブル下」。三宮からは合計25分を目安とする
// 三宮発：平日 9:20〜21:03（日中は毎時1本、夕方以降30分ごと）、土休日 7:36〜21:10（おおむね30分ごと）
// 摩耶ケーブル下発 三宮方面の最終：平日21:33、土休日21:37
var BUS18 = {
  mode: 'bus', name: N('神戸市バス 18系統', 'Kobe City Bus Route 18', '고베 시버스 18계통', '神戶市巴士 18系統'),
  from: N('三宮駅ターミナル前', 'Sannomiya Sta. Terminal', '산노미야역 터미널 앞', '三宮站巴士總站前'),
  to: N('摩耶ケーブル下', 'Maya Cable-shita', '마야 케이블 시타', '摩耶纜車下'),
  ride: 25, est: true, fare: 230,
  service: [
    { days: 'weekday', first: '09:20', last: '21:03', backLast: '21:33', every: 60 },
    { days: 'weekend', first: '07:36', last: '21:10', backLast: '21:37', every: 30 }
  ],
  src: 'https://kotsu.city.kobe.lg.jp/bus/bus-stop-list/bus-266/'
};
// 新神戸駅前から乗る場合（新神戸発の始発・最終は未確認。帰りは三宮方面行きが新神戸を通る）
var BUS18_SHIN = {
  mode: 'bus', name: BUS18.name, from: N('新神戸駅前', 'Shin-Kobe Sta.', '신고베역 앞', '新神戶站前'), to: BUS18.to,
  ride: 15, fare: 230,
  service: [{ days: 'weekday', backLast: '21:33', every: 60 }, { days: 'weekend', backLast: '21:37', every: 30 }],
  src: 'https://koberope.jp/maya/guide/'
};

// まやビューライン（摩耶ケーブル＋摩耶ロープウェー、ケーブル駅 → 星の駅）
// 公式の往復の例：ケーブル駅16:40発 → 星の駅17:05着（乗り換えを含め25分）。運行間隔20分。通し運賃900円
// last＝星の駅まで行ける最終のケーブル駅発、backLast＝星の駅発の最終。火曜定休（祝日は運行）
var MAYA_VIEWLINE = {
  mode: 'ropeway', name: N('まやビューライン（摩耶ケーブル＋摩耶ロープウェー）', 'Maya View Line (cable car + ropeway)', '마야 뷰 라인 (케이블카+로프웨이)', '摩耶View Line（纜車＋空中纜車）'),
  from: N('摩耶ケーブル駅', 'Maya Cable Sta.', '마야 케이블역', '摩耶纜車站'),
  to: N('星の駅（掬星台）', 'Hoshi-no-eki (Kikuseidai)', '호시노에키 (기쿠세이다이)', '星之站（掬星台）'),
  ride: 25, every: 20, fare: 900,
  closedRanges: [['2027-01-12', '2027-03-19']], // 年次検査などで全面運休
  service: [
    // 年末年始の特別運行：12/29・12/30・1/2・1/3 は星の駅の最終19:50。元日は公式の表記が食い違うため未確認
    { from: '12-29', to: '12-30', first: '10:00', backLast: '19:50' },
    { from: '01-01', to: '01-01', unknown: true },
    { from: '01-02', to: '01-03', first: '10:00', backLast: '19:50' },
    { from: '11-01', to: '03-19', days: ['mon', 'wed', 'thu'], first: '10:00', last: '17:20', backLast: '17:30' },
    { from: '11-01', to: '03-19', days: ['fri', 'sat', 'sun', 'hol'], first: '10:00', last: '19:40', backLast: '19:50' },
    { from: '03-20', to: '07-19', days: ['mon', 'wed', 'thu'], first: '10:00', last: '17:20', backLast: '17:30' },
    { from: '03-20', to: '07-19', days: ['fri', 'sat', 'sun', 'hol'], first: '10:00', last: '20:40', backLast: '20:50' },
    { from: '07-20', to: '08-31', days: ['mon', 'wed', 'thu', 'fri', 'sat', 'sun', 'hol'], first: '10:00', last: '20:40', backLast: '20:50' },
    { from: '09-01', to: '10-31', days: ['mon', 'wed', 'thu'], first: '10:00', last: '17:20', backLast: '17:30' },
    { from: '09-01', to: '10-31', days: ['fri', 'sat', 'sun', 'hol'], first: '10:00', last: '20:40', backLast: '20:50' }
  ],
  src: 'https://koberope.jp/maya/price/'
};

// 阪急神戸線（神戸三宮 → 六甲）
var HANKYU_ROKKO = {
  mode: 'train', name: N('阪急神戸線', 'Hankyu Kobe Line', '한큐 고베선', '阪急神戶線'),
  from: N('神戸三宮（阪急）', 'Kobe-sannomiya (Hankyu)', '고베산노미야 (한큐)', '神戶三宮（阪急）'),
  to: N('六甲（阪急）', 'Rokko (Hankyu)', '롯코 (한큐)', '六甲（阪急）'),
  ride: 7, every: 10, fare: 200, // 普通で7分（公式時刻表の時刻差）、日中10分ごと
  service: [{ backLast: '24:15' }], // 六甲発 神戸三宮方面の最終 0:15（平日・土休日とも）
  src: 'https://www.hankyu.co.jp/station/html/HK-16_ko_1_w.html'
};
// 神戸市バス16系統（阪急六甲 → 六甲ケーブル下）。約14分、日中おおむね8分ごと
// 六甲ケーブル下発の最終：平日22:41、土休日22:32（阪神御影方面。○印は六甲道止まり）
var BUS16 = {
  mode: 'bus', name: N('神戸市バス 16系統', 'Kobe City Bus Route 16', '고베 시버스 16계통', '神戶市巴士 16系統'),
  from: N('阪急六甲', 'Hankyu Rokko', '한큐 롯코', '阪急六甲'), to: N('六甲ケーブル下', 'Rokko Cable-shita', '롯코 케이블 시타', '六甲纜車下'),
  ride: 14, every: 8, fare: 230,
  service: [{ days: 'weekday', backLast: '22:41' }, { days: 'weekend', backLast: '22:32' }],
  src: 'https://www.rokkocable.com/access/'
};
// 六甲ケーブル（ケーブル下 → 六甲山上）。上り下り同じ時刻、毎日 7:10〜21:10、日中20分ごと、約10分
var ROKKO_CABLE = {
  mode: 'cable', name: N('六甲ケーブル', 'Rokko Cable Car', '롯코 케이블카', '六甲纜車'),
  from: N('六甲ケーブル下駅', 'Rokko Cable-shita Sta.', '롯코 케이블 시타역', '六甲纜車下站'),
  to: N('六甲山上駅', 'Rokko Sanjo Sta.', '롯코 산조역', '六甲山上站'),
  ride: 10, every: 20, fare: 800,
  service: [{ first: '07:10', last: '21:10', backLast: '21:10' }],
  src: 'https://www.rokkocable.com/information/'
};
// 六甲山上バス①系統（六甲ケーブル山上駅 → 六甲ガーデンテラス）。約11分、おおむね30分ごと、370円
// 冬ダイヤ：A（12/5〜1/11）平日 最終18:15発・帰り18:35発、土休日 最終20:35発・帰り20:45発
//          B（1/12〜3/7）毎日 最終18:15発・帰り18:35発。元日はガーデンテラスに入らない。それ以外の時期は未確認
var ROKKO_BUS1 = {
  mode: 'bus', name: N('六甲山上バス ①系統', 'Rokko Sanjo Bus Route 1', '롯코 산조 버스 1계통', '六甲山上巴士 ①系統'),
  from: N('六甲ケーブル山上駅', 'Rokko Cable Sanjo Sta.', '롯코 케이블 산조역', '六甲纜車山上站'),
  to: N('六甲ガーデンテラス', 'Rokko Garden Terrace', '롯코 가든 테라스', '六甲花園露台'),
  ride: 11, every: 30, fare: 370,
  closedDates: ['01-01'],
  service: [
    // 12/25・12/28〜30・1/4〜6 は休日ダイヤ、12/31 は平日ダイヤ
    { from: '12-25', to: '12-25', first: '08:15', last: '20:35', backLast: '20:45' },
    { from: '12-28', to: '12-30', first: '08:15', last: '20:35', backLast: '20:45' },
    { from: '01-04', to: '01-06', first: '08:15', last: '20:35', backLast: '20:45' },
    { from: '12-05', to: '01-11', days: 'weekday', first: '08:15', last: '18:15', backLast: '18:35' },
    { from: '12-05', to: '01-11', days: 'weekend', first: '08:15', last: '20:35', backLast: '20:45' },
    { from: '01-12', to: '03-07', last: '18:15', backLast: '18:35' },
    { from: '03-08', to: '12-04', unknown: true }
  ],
  src: 'https://www.rokkocable.com/wp-content/uploads/2026/12/1bus20261209.pdf'
};

// 地下鉄（三宮 → 谷上）と神戸電鉄（谷上 → 有馬口乗り換え → 有馬温泉）
// 有馬温泉観光協会「三宮から地下鉄で谷上、神戸電鉄で有馬口乗換、約30分」。地下鉄が10分なので神鉄は約20分を目安とする
// 神鉄の運賃は公式で確認できず、有馬ロイヤルホテルの案内「電車 約35分・680円」から地下鉄280円を引いた400円を目安とする
var SUBWAY_TANIGAMI = {
  mode: 'subway', name: N('神戸市営地下鉄 北神線', 'Kobe Subway Hokushin Line', '고베 시영 지하철 호쿠신선', '神戶市營地下鐵 北神線'),
  from: P_SANNOMIYA, to: N('谷上', 'Tanigami', '다니가미', '谷上'),
  ride: 10, every: 15, fare: 280,
  service: [{ first: '05:42', last: '24:05', backLast: '23:55' }],
  src: 'https://kotsu.city.kobe.lg.jp/subway/timetable1/tanigami/'
};
var SHINTETSU_ARIMA = {
  mode: 'train', name: N('神戸電鉄 有馬線（有馬口で乗り換え）', 'Kobe Electric Railway Arima Line (change at Arimaguchi)', '고베 전철 아리마선 (아리마구치 환승)', '神戶電鐵有馬線（於有馬口轉車）'),
  from: N('谷上', 'Tanigami', '다니가미', '谷上'), to: N('有馬温泉駅', 'Arima Onsen Sta.', '아리마온센역', '有馬溫泉站'),
  ride: 20, est: true, every: 15, fare: 400, fareEst: true,
  // 有馬温泉発の帰り：23:29発なら有馬口・谷上で乗り継いで地下鉄の最終（谷上23:55発）に間に合う（3つの公式時刻表から組み立て）
  service: [{ first: '05:18', backLast: '23:29' }],
  src: 'https://www.shintetsu.co.jp/cms/wp-content/uploads/station-docs/20250315/arima_onsen-timetable.pdf'
};
// 有馬グランドホテルの無料送迎（ホテル発 毎時00・20・40分、8:00〜21:00）
var ARIMA_GH_SHUTTLE = {
  mode: 'bus', name: N('有馬グランドホテル 無料送迎', 'Arima Grand Hotel free shuttle', '아리마 그랜드 호텔 무료 셔틀', '有馬Grand Hotel 免費接駁'),
  from: N('有馬グランドホテル', 'Arima Grand Hotel'), to: N('有馬温泉駅', 'Arima Onsen Sta.', '아리마온센역', '有馬溫泉站'),
  ride: 5, est: true, every: 20,
  service: [{ first: '08:00', last: '21:00', backLast: '21:00' }],
  src: 'https://www.arima-gh.jp/etc/access'
};

// 神戸布引ロープウェイ（山麓駅 → 山頂駅）。約10分、約30秒ごと。運賃はハーブ園の入園料込み
var NUNOBIKI_ROPEWAY = {
  mode: 'ropeway', name: N('神戸布引ロープウェイ', 'Shin-Kobe Ropeway', '고베 누노비키 로프웨이', '神戶布引空中纜車'),
  from: N('ハーブ園山麓駅', 'Sanroku Sta.', '산로쿠역', '山麓站'), to: N('ハーブ園山頂駅', 'Sancho Sta.', '산초역', '山頂站'),
  ride: 10, every: 1, fare: 1900, fares: [{ from: '11-07', to: '12-28', fare: 2700 }],
  closedRanges: [['2027-01-22', '2027-02-19']], // 設備点検
  service: [
    { from: '11-07', to: '12-10', days: ['mon', 'tue', 'wed', 'thu'], first: '09:30', last: '16:45', backLast: '17:15' },
    { from: '11-07', to: '12-10', days: ['fri', 'sat', 'sun', 'hol'], first: '09:30', last: '20:15', backLast: '21:00' },
    { from: '12-11', to: '12-28', first: '09:30', last: '20:15', backLast: '21:00' },
    { from: '12-29', to: '03-12', first: '09:30', last: '16:45', backLast: '17:15' },
    { from: '03-13', to: '11-06', unknown: true }
  ],
  src: 'https://www.kobeherb.com/infomation/hours_fare/'
};

// シティー・ループ（地下鉄三宮駅前〈北行〉→ 北野異人館）。約10分、約15分ごと、300円
// 北野異人館の始発 平日9:02・土日祝8:45、最終 平日18:14・土日祝19:06
var CITYLOOP_KITANO = {
  mode: 'loop', name: N('シティー・ループ（神姫バス）', 'City Loop bus (Shinki Bus)', '시티 루프 (신키 버스)', 'City Loop 觀光巴士（神姬巴士）'),
  from: N('地下鉄三宮駅前（北行）', 'Subway Sannomiya Sta. (northbound)', '지하철 산노미야역 앞 (북행)', '地下鐵三宮站前（北行）'),
  to: N('北野異人館', 'Kitano Ijinkan', '기타노 이진칸', '北野異人館'),
  ride: 10, every: 15, fare: 300,
  service: [
    { days: 'weekday', first: '08:52', last: '18:04', backLast: '18:14' },
    { days: 'weekend', first: '08:35', last: '18:56', backLast: '19:06' }
  ],
  src: 'https://www.shinkibus.co.jp/bus/cityloop/wp-content/uploads/2026/03/202604_weekday.pdf'
};

// ポートループ（三宮駅前 → メリケンパーク／ハーバーランド）。230円
// 三宮駅前発 平日9:40〜20:25・土日祝9:25〜20:40、日中おおむね20分ごと
// 乗車時間は公式時刻表の時刻差から計算：メリケンパーク約13分、ハーバーランド（モザイク前）約25分
// 帰り：平日はポートタワー前21:00発が最終。土日祝は臨時の帰りバスがポートタワー前21:35・22:15発
var PORTLOOP_MERIKEN = {
  mode: 'bus', name: N('ポートループ（神姫バス）', 'Port Loop bus (Shinki Bus)', '포트 루프 (신키 버스)', 'Port Loop 巴士（神姬巴士）'),
  from: N('三宮駅前（神戸阪急前）', 'Sannomiya Sta. (Kobe Hankyu)', '산노미야역 앞 (고베 한큐 앞)', '三宮站前（神戶阪急前）'),
  to: N('メリケンパーク', 'Meriken Park', '메리켄 파크', '美利堅公園'),
  ride: 13, est: true, every: 20, fare: 230,
  service: [
    { days: 'weekday', first: '09:40', last: '20:25', backLast: '21:00' },
    { days: 'weekend', first: '09:25', last: '20:40', backLast: '22:15' }
  ],
  src: 'https://www.city.kobe.lg.jp/a80014/shise/kekaku/jutakutoshikyoku/sogokotsu/lrtbrt.html'
};
var PORTLOOP_HARBOR = {
  mode: 'bus', name: PORTLOOP_MERIKEN.name, from: PORTLOOP_MERIKEN.from,
  to: N('ハーバーランド（モザイク前）', 'Harborland (Mosaic)', '하버랜드 (모자이크 앞)', '港灣樂園（Mosaic前）'),
  ride: 25, est: true, every: 20, fare: 230,
  // ハーバーランド発の最終は時刻表から読み取れていないため未確認
  service: [{ days: 'weekday', first: '09:40', last: '20:25' }, { days: 'weekend', first: '09:25', last: '20:40' }],
  src: PORTLOOP_MERIKEN.src
};

// 阪神・山陽（直通）神戸三宮 → 須磨浦公園／月見山／舞子公園
// 神戸三宮（阪神）→ 須磨浦公園：400円。乗り換えなしは特急（須磨浦公園ゆき）だけで30分ごと。
// 阪神のダイヤ検索では乗り換えを含め23〜28分のため、28分を目安とする。直通特急は通過
// 須磨浦公園発 三宮へ直通の最終：平日22:51、土休日21:49
var SANYO_SUMAURA = {
  mode: 'train', name: N('阪神・山陽電車（直通）', 'Hanshin / Sanyo Railway (through service)', '한신·산요 전철 (직통)', '阪神・山陽電車（直通）'),
  from: N('神戸三宮（阪神）', 'Kobe-sannomiya (Hanshin)', '고베산노미야 (한신)', '神戶三宮（阪神）'),
  to: N('須磨浦公園', 'Sumaurakoen', '스마우라코엔', '須磨浦公園'),
  ride: 28, est: true, every: 30, fare: 400,
  service: [{ days: 'weekday', backLast: '22:51' }, { days: 'weekend', backLast: '21:49' }],
  src: 'https://www.hanshin.co.jp/search/sannomiya_h1.pdf'
};
// 神戸三宮（阪神）→ 月見山：350円。直通特急15〜20分・特急18分、日中は乗り換えなしが毎時6本
// 月見山発の最終は未確認
var SANYO_TSUKIMIYAMA = {
  mode: 'train', name: SANYO_SUMAURA.name, from: SANYO_SUMAURA.from,
  to: N('月見山', 'Tsukimiyama', '쓰키미야마', '月見山'),
  ride: 20, every: 10, fare: 350,
  service: [{}],
  src: 'https://www.hanshin.co.jp/search/sannomiya_h1.pdf'
};
// 神戸三宮（阪神）→ 舞子公園：540円。直通特急で26〜32分、毎時4本（10分・20分間隔が交互）
// 舞子公園発 三宮を通る最終：23:05（平日・土休日とも）
var SANYO_MAIKO = {
  mode: 'train', name: SANYO_SUMAURA.name, from: SANYO_SUMAURA.from,
  to: N('舞子公園', 'Maikokoen', '마이코코엔', '舞子公園'),
  ride: 32, every: 20, fare: 540,
  service: [{ backLast: '23:05' }],
  src: 'https://www.sanyo-railway.co.jp/tt/index.php?code_station_from=334-12&code_direction=1&weekend=0'
};

// ---------- 実在の宿 ----------
// hub：その宿から景色へ向かう経路の起点。toHub：宿から起点までの徒歩（公式に分数がないものは est）
var HOTELS = {
  'tokyu-rei': {
    id: 'tokyu-rei', hub: 'sannomiya',
    name: N('神戸三宮東急REIホテル', 'Kobe Sannomiya Tokyu REI Hotel', '고베 산노미야 도큐 REI 호텔', '神戶三宮東急REI飯店'),
    short: N('三宮（東急REI）', 'Sannomiya (Tokyu REI)', '산노미야 (도큐 REI)', '三宮（東急REI）'),
    toHub: { mins: 5, est: true },
    access: N('JR三ノ宮駅東口から徒歩2分', '2 min walk from JR Sannomiya Sta. east exit', 'JR 산노미야역 동쪽 출구에서 도보 2분', '距JR三之宮站東口步行2分鐘'),
    note: N('周辺はバスターミナル工事で通行規制あり（夜間のデッキ工事は12/18まで）', 'Road works for the new bus terminal nearby (night works on the deck until Dec 18).', '주변 버스 터미널 공사로 통행 제한 있음 (데크 야간 공사 12/18까지)', '周邊因巴士總站工程有交通管制（天橋夜間工程至12/18）'),
    url: 'https://www.tokyuhotels.co.jp/kobesannomiya-r/'
  },
  'shin-kobe-hotel': {
    id: 'shin-kobe-hotel', hub: 'shinkobe',
    name: N('SHIN KOBE HOTEL（旧ANAクラウンプラザホテル神戸）', 'SHIN KOBE HOTEL (formerly ANA Crowne Plaza Kobe)', 'SHIN KOBE HOTEL (구 ANA 크라운 플라자 고베)', 'SHIN KOBE HOTEL（原ANA皇冠假日酒店神戶）'),
    short: N('新神戸（SHIN KOBE HOTEL）', 'Shin-Kobe (SHIN KOBE HOTEL)', '신고베 (SHIN KOBE HOTEL)', '新神戶（SHIN KOBE HOTEL）'),
    access: N('新神戸駅直結。三宮へ地下鉄で約2分', 'Connected to Shin-Kobe Sta.; 2 min to Sannomiya by subway', '신고베역 직결. 산노미야까지 지하철로 약 2분', '與新神戶站直通，搭地下鐵到三宮約2分鐘'),
    note: N('2026年12月1日に名称変更。2027年2月8日は全館停電の予定', 'Renamed on 1 Dec 2026. Building-wide power outage planned on 8 Feb 2027.', '2026년 12월 1일 명칭 변경. 2027년 2월 8일 전관 정전 예정', '2026年12月1日更名。2027年2月8日預定全館停電'),
    url: 'https://shinkobehotel.com/'
  },
  'kitano-hotel': {
    id: 'kitano-hotel', hub: 'shinkobe',
    name: N('神戸北野ホテル', 'Kobe Kitano Hotel', '고베 기타노 호텔', '神戶北野飯店'),
    short: N('北野（神戸北野ホテル）', 'Kitano (Kobe Kitano Hotel)', '기타노 (고베 기타노 호텔)', '北野（神戶北野飯店）'),
    toHub: { mins: 15 },
    access: N('三宮駅・新神戸駅から徒歩15分（トアロード沿い）', '15 min walk from Sannomiya or Shin-Kobe Sta. (on Tor Road)', '산노미야역·신고베역에서 도보 15분 (토어 로드)', '距三宮站、新神戶站步行15分鐘（Tor Road沿線）'),
    url: 'https://www.kobe-kitanohotel.co.jp/'
  },
  'okura': {
    id: 'okura', hub: 'here',
    name: N('ホテルオークラ神戸', 'Hotel Okura Kobe', '호텔 오쿠라 고베', '神戶大倉飯店'),
    short: N('メリケンパーク（オークラ）', 'Meriken Park (Okura)', '메리켄 파크 (오쿠라)', '美利堅公園（大倉）'),
    toHub: { mins: 5, est: true },
    access: N('メリケンパーク内。三宮バスターミナル8番のりばから無料シャトルバス（日中20分ごと）', 'Inside Meriken Park. Free shuttle from Sannomiya Bus Terminal stop 8 (every 20 min in the daytime).', '메리켄 파크 안. 산노미야 버스 터미널 8번 승강장에서 무료 셔틀 (낮 20분 간격)', '位於美利堅公園內。三宮巴士總站8號乘車處有免費接駁車（白天每20分鐘一班）'),
    note: N('公式FAQ：メリケンパーク・umie モザイク・南京町まで5〜10分', 'Official FAQ: 5–10 min to Meriken Park, umie Mosaic and Nankinmachi.', '공식 FAQ: 메리켄 파크·umie 모자이크·난킨마치까지 5~10분', '官方FAQ：到美利堅公園、umie Mosaic、南京町5～10分鐘'),
    url: 'https://www.kobe.hotelokura.co.jp/'
  },
  'oriental': {
    id: 'oriental', hub: 'here',
    name: N('神戸メリケンパークオリエンタルホテル', 'Kobe Meriken Park Oriental Hotel', '고베 메리켄 파크 오리엔탈 호텔', '神戶美利堅公園東方酒店'),
    short: N('中突堤（オリエンタル）', 'Naka Pier (Oriental)', '나카톳테이 (오리엔탈)', '中突堤（東方酒店）'),
    toHub: { mins: 5, est: true },
    access: N('神戸港中突堤の先。JR・阪神元町駅、JR神戸駅から徒歩約15分', 'At the end of Naka Pier. About 15 min walk from Motomachi or Kobe Sta.', '고베항 나카톳테이 끝. JR·한신 모토마치역, JR 고베역에서 도보 약 15분', '位於神戶港中突堤前端。距JR・阪神元町站、JR神戶站步行約15分鐘'),
    url: 'https://www.kobe-orientalhotel.co.jp/'
  },
  'la-suite': {
    id: 'la-suite', hub: 'here',
    name: N('ホテル ラ・スイート神戸ハーバーランド', 'Hotel La Suite Kobe Harborland', '호텔 라 스위트 고베 하버랜드', 'Hotel La Suite 神戶港灣樂園'),
    short: N('ハーバーランド（ラ・スイート）', 'Harborland (La Suite)', '하버랜드 (라 스위트)', '港灣樂園（La Suite）'),
    toHub: { mins: 5, est: true },
    access: N('地下鉄みなと元町駅から徒歩約4分、JR神戸駅から約10分。全室オーシャンビューテラス', '4 min walk from Minato-Motomachi subway Sta., 10 min from JR Kobe Sta. Every room has a sea-view terrace.', '지하철 미나토모토마치역에서 도보 약 4분, JR 고베역에서 약 10분. 전 객실 오션뷰 테라스', '距地下鐵湊元町站步行約4分鐘、JR神戶站約10分鐘。全客房皆有海景露台'),
    url: 'https://www.l-s.jp/'
  },
  'arima-royal': {
    id: 'arima-royal', hub: 'arima',
    name: N('有馬ロイヤルホテル', 'Arima Royal Hotel', '아리마 로열 호텔', '有馬Royal Hotel'),
    short: N('有馬（ロイヤル）', 'Arima (Royal)', '아리마 (로열)', '有馬（Royal）'),
    toHub: { mins: 5, est: true },
    access: N('有馬温泉駅からほど近い。三宮から電車で約35分', 'Close to Arima Onsen Sta.; about 35 min from Sannomiya by train', '아리마온센역에서 가까움. 산노미야에서 전철로 약 35분', '距有馬溫泉站不遠，從三宮搭電車約35分鐘'),
    url: 'https://arima-royal.jp/'
  },
  'goshoboh': {
    id: 'goshoboh', hub: 'arima',
    name: N('有馬温泉 陶泉 御所坊', 'Arima Onsen Tosen Goshoboh', '아리마 온천 도센 고쇼보', '有馬溫泉 陶泉 御所坊'),
    short: N('有馬（御所坊）', 'Arima (Goshoboh)', '아리마 (고쇼보)', '有馬（御所坊）'),
    toHub: { mins: 3, est: true },
    access: N('有馬の中心街。駅から連絡すれば迎えあり', 'In the center of Arima. Pick-up from the station on request.', '아리마 중심가. 역에서 연락하면 픽업', '位於有馬中心街，從車站聯絡可接送'),
    url: 'https://goshoboh.com/'
  },
  'arima-gh': {
    id: 'arima-gh', hub: 'arima-gh',
    name: N('有馬グランドホテル', 'Arima Grand Hotel', '아리마 그랜드 호텔', '有馬Grand Hotel'),
    short: N('有馬（グランド）', 'Arima (Grand)', '아리마 (그랜드)', '有馬（Grand）'),
    access: N('高台にあり坂が急。無料送迎 8:00〜21:00（ホテル発 毎時00・20・40分）', 'On a steep hill. Free shuttle 8:00–21:00 (from the hotel at :00, :20, :40).', '언덕 위, 경사가 가파름. 무료 셔틀 8:00~21:00 (호텔 출발 매시 00·20·40분)', '位於高台、坡度陡。免費接駁8:00～21:00（每小時00、20、40分從飯店出發）'),
    url: 'https://www.arima-gh.jp/'
  },
  'maiko-villa': {
    id: 'maiko-villa', hub: 'here',
    name: N('シーサイドホテル舞子ビラ神戸', 'Seaside Hotel Maiko Villa Kobe', '시사이드 호텔 마이코 빌라 고베', 'Seaside Hotel 舞子Villa神戶'),
    short: N('舞子（舞子ビラ）', 'Maiko (Maiko Villa)', '마이코 (마이코 빌라)', '舞子（舞子Villa）'),
    toHub: { mins: 7 },
    access: N('JR舞子駅・山陽舞子公園駅・霞ヶ丘駅から徒歩約7分', 'About 7 min walk from JR Maiko, Sanyo Maiko-koen or Kasumigaoka Sta.', 'JR 마이코역·산요 마이코코엔역·가스미가오카역에서 도보 약 7분', '距JR舞子站、山陽舞子公園站、霞丘站步行約7分鐘'),
    url: 'https://www.maikovilla.co.jp/'
  },
  'suma-seaworld': {
    id: 'suma-seaworld', hub: 'tsukimiyama',
    name: N('神戸須磨シーワールドホテル', 'Kobe Suma Sea World Hotel', '고베 스마 시월드 호텔', '神戶須磨海洋世界飯店'),
    short: N('須磨（シーワールドホテル）', 'Suma (Sea World Hotel)', '스마 (시월드 호텔)', '須磨（海洋世界飯店）'),
    toHub: { mins: 10 },
    access: N('JR須磨海浜公園駅から徒歩約5分、山陽月見山駅から徒歩約10分', '5 min walk from JR Sumakaihinkoen Sta., 10 min from Sanyo Tsukimiyama Sta.', 'JR 스마카이힌코엔역에서 도보 약 5분, 산요 쓰키미야마역에서 도보 약 10분', '距JR須磨海濱公園站步行約5分鐘、山陽月見山站約10分鐘'),
    url: 'https://www.kobesuma-seaworld.jp/hotel/'
  }
};

// ---------- 実在の店・立ち寄り先 ----------
// hours：営業ルール（open・close・lo＝ラストオーダー）。公式で確認できないものは書かない（未確認と表示する）
var PLACES = {
  'cafe702': {
    id: 'cafe702', name: N('摩耶ビューテラス702「CAFE702」', 'Maya View Terrace 702 “CAFE702”', '마야 뷰 테라스 702 “CAFE702”', '摩耶View Terrace 702「CAFE702」'),
    what: N('掬星台のすぐそば。コーヒーと軽食、テラスでBBQ', 'Next to Kikuseidai. Coffee, light meals and BBQ on the terrace.', '기쿠세이다이 바로 옆. 커피·가벼운 식사, 테라스 BBQ', '就在掬星台旁。咖啡、輕食與露台烤肉'),
    where: N('星の駅', 'Hoshi-no-eki'),
    closedText: N('公式ページの情報が古く、営業時間は未確認', 'Official page looks outdated; hours not confirmed', '공식 페이지가 오래되어 영업시간 미확인', '官方網頁資訊較舊，營業時間未確認'),
    url: 'http://www.mayasan.jp/mayaviewterace/'
  },
  'granite-cafe': {
    id: 'granite-cafe', name: N('グラニットカフェ（六甲ガーデンテラス）', 'Granite Cafe (Rokko Garden Terrace)', '그라니트 카페 (롯코 가든 테라스)', 'Granite Cafe（六甲花園露台）'),
    what: N('六甲山やまみつオムカレー 1,900円（ドリンクバー付き）', 'Rokko honey omelet curry ¥1,900 (with drink bar)', '롯코산 꿀 오므카레 1,900엔 (드링크바 포함)', '六甲山蜂蜜蛋包咖哩 1,900日圓（附飲料吧）'),
    where: N('六甲ガーデンテラス', 'Rokko Garden Terrace'),
    closedText: N('水曜定休（12/30は営業、1/1・3/8〜12は休業）', 'Closed Wednesdays (open Dec 30; closed Jan 1 and Mar 8–12)', '수요일 휴무 (12/30 영업, 1/1·3/8~12 휴업)', '週三公休（12/30營業，1/1、3/8～12休業）'),
    closedDates: ['01-01'], closedRanges: [['2027-03-08', '2027-03-12']],
    hours: [
      { from: '12-30', to: '12-30', open: '11:00', close: '19:00' },
      { from: '11-30', to: '01-11', days: ['mon', 'tue', 'thu', 'fri'], open: '11:00', close: '17:00' },
      { from: '11-30', to: '01-11', days: ['sat', 'sun', 'hol'], open: '11:00', close: '19:00' },
      { from: '01-12', to: '03-19', days: ['mon', 'tue', 'thu', 'fri', 'sat', 'sun', 'hol'], open: '11:00', close: '17:00' },
      { from: '03-20', to: '11-29', unknown: true }
    ],
    url: 'https://www.rokkosan.com/gt/eat/granitecafe/'
  },
  'view-palace': {
    id: 'view-palace', name: N('六甲ビューパレス（フードコート）', 'Rokko View Palace (food court)', '롯코 뷰 팰리스 (푸드코트)', '六甲View Palace（美食街）'),
    what: N('三田ポークの中華そば 1,200円、熟成ポークカツカレー 1,800円', 'Sanda pork ramen ¥1,200, aged pork cutlet curry ¥1,800', '산다 포크 중화소바 1,200엔, 숙성 포크카츠 카레 1,800엔', '三田豬肉中華麵 1,200日圓、熟成豬排咖哩 1,800日圓'),
    where: N('六甲ガーデンテラス', 'Rokko Garden Terrace'),
    closedText: N('火曜定休（12/29は営業、1/1・3/8〜12は休業）', 'Closed Tuesdays (open Dec 29; closed Jan 1 and Mar 8–12)', '화요일 휴무 (12/29 영업, 1/1·3/8~12 휴업)', '週二公休（12/29營業，1/1、3/8～12休業）'),
    closedDates: ['01-01'], closedRanges: [['2027-03-08', '2027-03-12']],
    hours: [
      { from: '12-29', to: '12-29', open: '10:00', close: '19:00' },
      { from: '11-30', to: '01-11', days: ['mon', 'wed', 'thu', 'fri'], open: '10:00', close: '17:00' },
      { from: '11-30', to: '01-11', days: ['sat', 'sun', 'hol'], open: '10:00', close: '19:00' },
      { from: '01-12', to: '03-19', days: ['mon', 'wed', 'thu', 'fri', 'sat', 'sun', 'hol'], open: '10:00', close: '17:00' },
      { from: '03-20', to: '11-29', unknown: true }
    ],
    url: 'https://www.rokkosan.com/gt/eat/palacerestaurant/'
  },
  'mitsumori': {
    id: 'mitsumori', name: N('三津森本舗', 'Mitsumori Honpo', '미쓰모리 혼포', '三津森本舖'),
    what: N('有馬名物の炭酸せんべいを店内で手焼き', 'Hand-baked tansan senbei, Arima\'s carbonated-spring crackers', '아리마 명물 탄산 센베이를 가게에서 직접 구움', '店內手工烘烤有馬名產碳酸煎餅'),
    where: N('有馬町809', 'Arima-cho 809'),
    closedText: N('定休日は未確認', 'Closing days not confirmed', '휴무일 미확인', '公休日未確認'),
    hours: [{ open: '09:00', close: '18:00' }],
    url: 'https://tansan.co.jp/', src: 'https://www.arima-onsen.com/pickup/40/1427/'
  },
  'houkyuan': {
    id: 'houkyuan', name: N('天ぷら ほうきゅうあん', 'Tempura Houkyuan', '덴푸라 호큐안', '天婦羅 Houkyuan'),
    what: N('石臼ですった衣の天ぷら（タコしそ、じゃがバター、チーズなど）', 'Tempura in stone-ground batter (octopus & shiso, potato & butter, cheese…)', '맷돌로 간 반죽의 튀김 (문어 시소, 감자 버터, 치즈 등)', '石臼研磨麵衣的天婦羅（章魚紫蘇、奶油馬鈴薯、起司等）'),
    where: N('有馬町1645', 'Arima-cho 1645'),
    closedText: N('定休日なし', 'Open every day', '연중무휴', '全年無休'),
    hours: [{ open: '10:00', close: '17:30' }],
    url: 'https://www.arima-onsen.com/pickup/24/1174/'
  },
  'ginnoyu': {
    id: 'ginnoyu', name: N('銀の湯', 'Gin-no-yu (silver spring bathhouse)', '긴노유', '銀之湯'),
    what: N('透明な「銀泉」の外湯。大人700円（平日550円）', 'Public bath with clear “silver” water. Adults ¥700 (weekdays ¥550)', '투명한 \'은천\' 외탕. 성인 700엔 (평일 550엔)', '透明「銀泉」的外湯。成人700日圓（平日550日圓）'),
    where: N('有馬町1039-1', 'Arima-cho 1039-1'),
    closedText: N('第1・第3火曜（祝日は営業し翌日休）、1月1日休み', 'Closed 1st & 3rd Tuesdays (open on holidays, closed the next day) and Jan 1', '첫째·셋째 화요일 휴무 (공휴일은 영업, 다음 날 휴무), 1월 1일 휴무', '第1、第3個週二公休（逢假日營業、隔天休），1月1日休'),
    closedNth: [{ dow: 2, nth: [1, 3] }], closedDates: ['01-01'],
    hours: [{ from: '01-02', to: '01-02', open: '11:00', close: '21:00', lo: '20:30' }, { open: '09:00', close: '21:00', lo: '20:30' }],
    url: 'https://arimaspa-kingin.jp/gin-01.htm'
  },
  'kinchan': {
    id: 'kinchan', name: N('お好み焼き きんちゃん', 'Okonomiyaki Kinchan', '오코노미야키 긴짱', '大阪燒 Kinchan'),
    what: N('有馬で夜まで開いているお好み焼きの店', 'Okonomiyaki restaurant open into the evening in Arima', '아리마에서 밤까지 여는 오코노미야키 가게', '有馬營業到晚上的大阪燒店'),
    where: N('有馬温泉', 'Arima Onsen'),
    closedText: N('日曜定休', 'Closed Sundays', '일요일 휴무', '週日公休'),
    hours: [{ days: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'hol'], open: '17:00', close: '22:00' }],
    url: 'https://www.arima-onsen.com/pickup/52/1164/'
  },
  'herb-cafe': {
    id: 'herb-cafe', name: N('ハーバルカフェ（布引ハーブ園）', 'Herbal Cafe (Nunobiki Herb Gardens)', '허벌 카페 (누노비키 허브원)', 'Herbal Cafe（布引香草園）'),
    what: N('12種類から選べるハーブティー', 'Herbal tea — choose from 12 blends', '12종류 중에서 고르는 허브티', '可從12種中挑選的香草茶'),
    where: N('ハーブ園の中（ロープウェイの券が必要）', 'Inside the gardens (ropeway ticket needed)', '허브원 안 (로프웨이 티켓 필요)', '香草園內（需空中纜車票）'),
    closedText: N('クリスマス期（11/7〜12/28）の営業時間。それ以外の時期は未確認', 'Christmas-season hours (Nov 7–Dec 28). Other periods not confirmed.', '크리스마스 시즌 (11/7~12/28) 영업시간. 그 외 시기는 미확인', '聖誕季（11/7～12/28）營業時間，其他時期未確認'),
    hours: [{ from: '11-07', to: '12-28', open: '10:30', close: '16:30', lo: '16:00' }, { from: '12-29', to: '11-06', unknown: true }],
    url: 'https://www.kobeherb.com/topics/40537'
  },
  'veranda': {
    id: 'veranda', name: N('ザ・ヴェランダ神戸（布引ハーブ園）', 'The Veranda Kobe (Nunobiki Herb Gardens)', '더 베란다 고베 (누노비키 허브원)', 'The Veranda Kobe（布引香草園）'),
    what: N('グラスハウスの1階。オリジナルバーガー、ソフトクリーム', 'Glasshouse ground floor: original burgers and soft-serve ice cream', '글라스하우스 1층. 오리지널 버거, 소프트아이스크림', '玻璃屋1樓。原創漢堡、霜淇淋'),
    where: N('ハーブ園の中（ロープウェイの券が必要）', 'Inside the gardens (ropeway ticket needed)', '허브원 안 (로프웨이 티켓 필요)', '香草園內（需空中纜車票）'),
    closedText: N('夜間営業の日は20:30まで', 'Until 20:30 on night-opening days', '야간 영업일은 20:30까지', '夜間營業日營業至20:30'),
    hours: [
      { from: '12-11', to: '12-28', open: '10:00', close: '20:30' },
      { from: '11-07', to: '12-10', days: ['fri', 'sat', 'sun', 'hol'], open: '10:00', close: '20:30' },
      { from: '11-07', to: '12-10', days: ['mon', 'tue', 'wed', 'thu'], open: '10:00', close: '17:00' },
      { from: '12-29', to: '03-12', open: '10:00', close: '17:00' },
      { from: '03-13', to: '11-06', unknown: true }
    ],
    closedRanges: [['2027-01-22', '2027-02-19']],
    url: 'https://www.kobeherb.com/tips/veranda/'
  },
  'starbucks-kitano': {
    id: 'starbucks-kitano', name: N('スターバックス コーヒー 神戸北野異人館店', 'Starbucks Coffee Kobe Kitano Ijinkan', '스타벅스 고베 기타노 이진칸점', '星巴克 神戶北野異人館店'),
    what: N('1907年築の洋館（登録有形文化財）の中のカフェ', 'A café inside a 1907 Western-style house (registered cultural property)', '1907년에 지어진 서양식 건물 (등록 유형문화재) 안의 카페', '位於1907年建造洋館（登錄有形文化財）內的咖啡館'),
    where: N('北野町3-1-31 北野物語館', 'Kitano Monogatari-kan, Kitano-cho 3-1-31'),
    closedText: N('不定休。12/21は19:00まで', 'Irregular closing days. Until 19:00 on Dec 21.', '부정기 휴무. 12/21은 19:00까지', '不定期公休。12/21營業至19:00'),
    hours: [{ from: '12-21', to: '12-21', open: '08:00', close: '19:00' }, { open: '08:00', close: '22:00' }],
    url: 'https://store.starbucks.co.jp/detail-940/'
  },
  'dining-y': {
    id: 'dining-y', name: N('神戸北野ホテル ダイニングイグレック', 'Kobe Kitano Hotel Dining Y', '고베 기타노 호텔 다이닝 이그렉', '神戶北野飯店 Dining Y'),
    what: N('「世界一の朝食」を期間限定でランチにも提供（2027年3月末まで）', '“World\'s best breakfast,” also served at lunch for a limited time (until end of March 2027)', '\'세계 최고의 아침 식사\'를 기간 한정으로 점심에도 제공 (2027년 3월 말까지)', '「世界第一的早餐」期間限定午餐也供應（至2027年3月底）'),
    where: N('神戸北野ホテル', 'Kobe Kitano Hotel'),
    closedText: N('無休。ランチ 12:00〜14:00（L.O.）、ディナー 17:30〜（最終入店19:30）', 'Open daily. Lunch 12:00–14:00 (last order), dinner from 17:30 (last entry 19:30)', '연중무휴. 점심 12:00~14:00 (L.O.), 저녁 17:30~ (최종 입장 19:30)', '全年無休。午餐12:00～14:00（最後點餐），晚餐17:30起（最後入店19:30）'),
    hours: [{ open: '12:00', close: '14:00', lo: '14:00' }],
    url: 'https://www.kobe-kitanohotel.co.jp/?men=15'
  },
  'ready-go-round': {
    id: 'ready-go-round', name: N('Ready go round（神戸ポートタワー 回転カフェ＆バー）', 'Ready go round (Kobe Port Tower revolving café & bar)', 'Ready go round (고베 포트 타워 회전 카페&바)', 'Ready go round（神戶港塔旋轉咖啡酒吧）'),
    what: N('約30分で360度回る展望3階の店。夜はポートタワーバーガー 1,200円', 'Turns 360° in about 30 min on the 3rd observation floor. Port Tower burger ¥1,200 at night.', '약 30분에 360도 회전하는 전망 3층 가게. 밤에는 포트 타워 버거 1,200엔', '約30分鐘旋轉360度的展望3樓店家。晚上供應港塔漢堡1,200日圓'),
    where: N('神戸ポートタワー 展望3階', 'Kobe Port Tower, observation floor 3'),
    closedText: N('タワーは年中無休（メンテナンス・貸切の休みあり）。席だけの予約は不可', 'The tower is open every day (except maintenance or private events). Table-only reservations not accepted.', '타워는 연중무휴 (점검·대관 휴무 있음). 좌석만 예약 불가', '港塔全年無休（維修、包場時休）。無法只預約座位'),
    hours: [{ open: '09:00', close: '23:00', lo: '22:00' }],
    url: 'https://www.kobe-port-tower.com/shop/ready-go-round/'
  },
  'mouriya': {
    id: 'mouriya', name: N('神戸ステーキレストラン モーリヤ本店', 'Kobe Steak Restaurant Mouriya Honten', '고베 스테이크 레스토랑 모리야 본점', '神戶牛排餐廳 Mouriya本店'),
    what: N('神戸ビーフのステーキ。地下鉄三宮駅西1出口の正面', 'Kobe beef steak. Right outside Sannomiya subway exit West 1.', '고베 비프 스테이크. 지하철 산노미야역 서1 출구 정면', '神戶牛排。就在地下鐵三宮站西1出口正對面'),
    where: N('中央区下山手通2-1-17', 'Shimoyamate-dori 2-1-17, Chuo-ku'),
    closedText: N('定休日は未確認（営業カレンダーを確認）', 'Closing days not confirmed (check the calendar on the site)', '휴무일 미확인 (영업 캘린더 확인)', '公休日未確認（請查看營業行事曆）'),
    hours: [{ open: '11:00', close: '22:00', lo: '21:00' }],
    url: 'https://www.mouriya.co.jp/head'
  },
  'roushouki': {
    id: 'roushouki', name: N('老祥記', 'Roushouki', '로쇼키', '老祥記'),
    what: N('南京町の豚まんの元祖。売り切れ次第終了', 'The original Nankinmachi pork bun shop. Closes when sold out.', '난킨마치 돼지고기 만두의 원조. 매진 시 종료', '南京町豬肉包創始店，售完即打烊'),
    where: N('中央区元町通1-3-7（南京町）', 'Motomachi-dori 1-3-7 (Nankinmachi)'),
    closedText: N('月曜定休（祝日なら翌日）。建て替えで仮店舗の情報もあるため、行く前に電話で確認を（078-331-7726）', 'Closed Mondays (next day if a holiday). Reports of a temporary shop during rebuilding — call before you go (078-331-7726).', '월요일 휴무 (공휴일이면 다음 날). 재건축으로 임시 매장 정보도 있으니 가기 전에 전화로 확인 (078-331-7726)', '週一公休（逢假日順延隔天）。因改建有臨時店鋪的消息，前往前請先致電確認（078-331-7726）'),
    hours: [{ days: ['tue', 'wed', 'thu', 'fri', 'sat', 'sun', 'hol'], open: '10:00', close: '18:30' }],
    url: 'https://www.nankinmachi.or.jp/shopguide/detail/13'
  },
  'umie-mosaic': {
    id: 'umie-mosaic', name: N('umie MOSAIC の飲食店', 'umie MOSAIC restaurants', 'umie MOSAIC 음식점', 'umie MOSAIC 餐廳'),
    what: N('海に面したモール。飲食店は11:00〜22:00（一部店舗は異なる）', 'Waterfront mall. Restaurants 11:00–22:00 (some differ).', '바다에 면한 쇼핑몰. 음식점 11:00~22:00 (일부 매장 다름)', '面海購物中心。餐廳11:00～22:00（部分店鋪不同）'),
    where: N('神戸ハーバーランド', 'Kobe Harborland'),
    closedText: N('休館日は公式に記載なし', 'Closing days not listed officially', '휴관일은 공식 기재 없음', '官方未載明休館日'),
    hours: [{ open: '11:00', close: '22:00' }],
    url: 'https://umie.jp/'
  },
  'cafe-cosmos': {
    id: 'cafe-cosmos', name: N('喫茶コスモス（回転展望閣3階）', 'Cafe Cosmos (Revolving Observatory, 3F)', '깃사 코스모스 (회전 전망각 3층)', '咖啡廳 Cosmos（旋轉展望閣3樓）'),
    what: N('回転しながら須磨の海を見下ろす喫茶。入場料 大人200円', 'A revolving café over the Suma sea. Entry ¥200 for adults.', '회전하며 스마 바다를 내려다보는 찻집. 입장료 성인 200엔', '邊旋轉邊俯瞰須磨海景的咖啡廳。入場費成人200日圓'),
    where: N('須磨浦山上遊園', 'Sumaura Sanjo Yuen'),
    closedText: N('園の休園日（火曜）に準じるかは未確認', 'Not confirmed whether it closes with the park on Tuesdays', '공원 휴원일(화요일)에 준하는지 미확인', '是否與園區公休日（週二）相同未確認'),
    hours: [{ days: ['mon', 'wed', 'thu', 'fri', 'sat', 'sun', 'hol'], open: '10:10', close: '16:30', lo: '15:30' }],
    url: 'https://www.sumaura-yuen.jp/time_price.html'
  },
  'arisugawa': {
    id: 'arisugawa', name: N('日本料理 有栖川（舞子ビラ）', 'Japanese restaurant Arisugawa (Maiko Villa)', '일본 요리 아리스가와 (마이코 빌라)', '日本料理 有栖川（舞子Villa）'),
    what: N('懐石。明石鯛の釜炊き・穴子重など。ランチ 11:30〜14:00', 'Kaiseki. Akashi sea bream rice, conger eel on rice. Lunch 11:30–14:00.', '가이세키. 아카시 도미 가마솥밥·붕장어 덮밥 등. 점심 11:30~14:00', '懷石料理。明石鯛魚釜飯、星鰻重等。午餐11:30～14:00'),
    where: N('シーサイドホテル舞子ビラ神戸', 'Seaside Hotel Maiko Villa Kobe'),
    closedText: N('定休日の記載なし。ディナーのL.O.は20:30（土曜21:00）', 'No closing days listed. Dinner last order 20:30 (Sat 21:00).', '휴무일 기재 없음. 저녁 L.O. 20:30 (토요일 21:00)', '未載明公休日。晚餐最後點餐20:30（週六21:00）'),
    hours: [{ days: ['sat'], open: '17:00', close: '21:00', lo: '21:00' }, { open: '17:00', close: '21:00', lo: '20:30' }],
    url: 'https://www.maikovilla.co.jp/restaurants/arisugawa/'
  },
  'maiko-promenade': {
    id: 'maiko-promenade', name: N('舞子海上プロムナード', 'Maiko Marine Promenade', '마이코 해상 프롬나드', '舞子海上步道'),
    what: N('明石海峡大橋の中の遊歩道。入館料 平日250円・土日祝300円（高校生以下無料）', 'A walkway inside the Akashi Kaikyo Bridge. ¥250 weekdays, ¥300 weekends & holidays (free for high-school age and under).', '아카시 해협 대교 안의 산책로. 입관료 평일 250엔·주말 공휴일 300엔 (고교생 이하 무료)', '明石海峽大橋內的步道。入館費平日250日圓、週末假日300日圓（高中生以下免費）'),
    where: N('舞子公園', 'Maiko Park'),
    closedText: N('10〜3月は第2月曜（祝日なら翌日）、12/29〜31休み。最終入館は閉館30分前。GW・夏休みは19:00まで', 'Closed 2nd Monday Oct–Mar (next day if a holiday) and Dec 29–31. Last entry 30 min before closing. Open until 19:00 in Golden Week and summer holidays.', '10~3월 둘째 월요일 (공휴일이면 다음 날), 12/29~31 휴관. 최종 입관은 폐관 30분 전. GW·여름방학은 19:00까지', '10～3月第2個週一（逢假日順延）、12/29～31休館。最後入館為閉館前30分鐘。黃金週、暑假營業至19:00'),
    closedNth: [{ dow: 1, nth: [2], months: [10, 11, 12, 1, 2, 3] }], closedDates: ['12-29', '12-30', '12-31'],
    hours: [{ open: '09:00', close: '18:00', lo: '17:30' }], loLabel: N('最終入館', 'last entry', '최종 입관', '最後入館'),
    url: 'https://hyogo-maikopark.jp/facility/f01/'
  },
  'garden-partage': {
    id: 'garden-partage', name: N('GARDEN PARTAGE 須磨離宮', 'GARDEN PARTAGE Suma Rikyu', 'GARDEN PARTAGE 스마 리큐', 'GARDEN PARTAGE 須磨離宮'),
    what: N('須磨離宮公園の中のレストラン（入園料が別に必要）', 'Restaurant inside Suma Rikyu Park (park admission required)', '스마 리큐 공원 안의 레스토랑 (입원료 별도)', '須磨離宮公園內的餐廳（需另付入園費）'),
    where: N('須磨離宮公園', 'Suma Rikyu Park'),
    closedText: N('木曜定休。営業時間は公式に記載なし', 'Closed Thursdays. Hours not listed officially.', '목요일 휴무. 영업시간은 공식 기재 없음', '週四公休。官方未載明營業時間'),
    url: 'https://www.kobe-park.or.jp/rikyu/about/restaurant/'
  },
  'seto-harbor': {
    id: 'seto-harbor', name: N('せとうちハーバーレストラン（須磨シーワールドホテル）', 'Setouchi Harbor Restaurant (Suma Sea World Hotel)', '세토우치 하버 레스토랑 (스마 시월드 호텔)', '瀨戶內Harbor餐廳（須磨海洋世界飯店）'),
    what: N('ブッフェ。ライブキッチンの握り寿司・天ぷら（朝食・夕食は宿泊者限定）', 'Buffet with sushi and tempura made to order (breakfast and dinner for hotel guests only)', '뷔페. 라이브 키친의 초밥·튀김 (조식·석식은 투숙객 한정)', '自助餐。現場製作握壽司、天婦羅（早餐與晚餐限住宿旅客）'),
    where: N('神戸須磨シーワールドホテル', 'Kobe Suma Sea World Hotel'),
    closedText: N('定休日の記載なし', 'No closing days listed', '휴무일 기재 없음', '未載明公休日'),
    hours: [{ open: '11:30', close: '15:00', lo: '14:30' }],
    url: 'https://www.kobesuma-seaworld.jp/hotel/restaurant/'
  }
};

// ---------- 名物 ----------
var KOBE_BEEF = {
  name: N('神戸ビーフ', 'Kobe beef', '고베 비프', '神戶牛'),
  desc: N('兵庫県産の但馬牛のうち、基準を満たしたものだけが名乗れるブランド牛。', 'Only Tajima cattle from Hyogo that meet strict standards may be called Kobe beef.', '효고현산 다지마규 중 기준을 충족한 것만 쓸 수 있는 브랜드.', '只有符合標準的兵庫縣產但馬牛才能冠上此名。')
};
var NADA_SAKE = {
  name: N('灘の酒', 'Nada sake', '나다 사케', '灘之酒'), alcohol: true,
  desc: N('神戸の灘は日本有数の酒どころ。', 'Nada in Kobe is one of Japan\'s great sake-brewing districts.', '고베의 나다는 일본 유수의 사케 산지.', '神戶的灘是日本數一數二的釀酒地。')
};

// ---------- 広告枠（デモ） ----------
// 中身は神戸市・DMO の公式観光情報。実在の事業者が出稿しているように見せない
// Feel KOBE・おでかけKOBE は情報源として使わない方針（資料「API調査.md」2026-12-14）なので載せない
var DMO_SLOTS = [
  { id: 'luminarie', url: 'https://www.kobe-luminarie.jp/',
    title: N('神戸ルミナリエ 2027（1/29〜2/7）', 'Kobe Luminarie 2027 (Jan 29–Feb 7)', '고베 루미나리에 2027 (1/29~2/7)', '神戶光之祭典 2027（1/29～2/7）'),
    lead: N('メリケンパーク会場は日時指定の有料エリアあり', 'The Meriken Park venue has a timed paid area', '메리켄 파크 회장은 일시 지정 유료 구역 있음', '美利堅公園會場設有指定時段的付費區') },
  { id: 'cityloop', url: 'https://www.shinkibus.co.jp/bus/cityloop/bus-ticket/',
    title: N('シティー・ループ 1日乗車券 800円', 'City Loop 1-day pass ¥800', '시티 루프 1일 승차권 800엔', 'City Loop 一日券 800日圓'),
    lead: N('ポートループなど9路線でも使える。バス車内でも買える', 'Also valid on 9 routes including Port Loop. Sold on board.', '포트 루프 등 9개 노선에서도 사용 가능. 버스 안에서도 구매 가능', '也可搭乘Port Loop等9條路線，車上即可購買') }
];

// ---------- 景色 ----------
// setting：見る場所が屋外か屋内か（天気が景色に適しているかの判定に使う）
//   'outdoor' 屋外 / 'indoor' 屋内 / 'both' 屋外と屋内の両方（indoorView に屋内で見られる場所）
//   メリケンパーク：ポートタワーの屋上デッキは雨・強風で閉鎖、展望フロアは屋内（公式）。須磨浦：回転展望閣は屋内
function R(hub, hubName, legs) { return { hub: hub, hubName: hubName, legs: legs }; }

SPOTS.push(
  {
    id: 'kobe-maya',
    name: N('掬星台から見る神戸の夜景', 'Kobe at Night from Kikuseidai', '기쿠세이다이에서 보는 고베 야경', '從掬星台看神戶夜景'),
    area: N('摩耶山', 'Mt. Maya', '마야산', '摩耶山'),
    photo: { file: '../assets/photos/kikuseidai.webp', title: 'Kobe Chuo and Suma at night', author: 'Laitr Keiows', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0', page: 'https://commons.wikimedia.org/wiki/File:Kobe_Chuo_and_Suma_at_night.jpeg' },
    scene: 'night', lat: 34.7339, lng: 135.2067,
    kinds: ['night'], time: 'evening',
    setting: 'outdoor',
    best: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1],
    bestText: N('1/12〜3/19 はケーブル・ロープウェーが運休。冬の月・水・木は最終が17:30と早く、掬星台にいられるのは日没前後の短い時間だけ。', 'The cable car and ropeway are closed Jan 12–Mar 19. On winter Mon/Wed/Thu the last ride down is 17:30, so you only get a short time around sunset.', '1/12~3/19는 케이블카·로프웨이 운휴. 겨울 월·수·목은 막차가 17:30으로 일러 일몰 전후 잠깐만 머물 수 있습니다.', '1/12～3/19纜車與空中纜車停駛。冬季週一、三、四末班為17:30，只能在日落前後短暫停留。'),
    summary: N('六甲山系でもっとも眺めがよいとされる掬星台から、大阪湾から神戸の街まで見渡す夜景。', 'From Kikuseidai, said to have the best view in the Rokko mountains, the lights stretch from Osaka Bay to central Kobe.', '롯코산계에서 가장 전망이 좋다는 기쿠세이다이에서 오사카만부터 고베 시내까지 내려다보는 야경.', '從被譽為六甲山系景色最佳的掬星台，眺望大阪灣到神戶市區的夜景。'),
    viewpoint: N('掬星台（星の駅から徒歩1〜2分）', 'Kikuseidai (1–2 min walk from Hoshi-no-eki)', '기쿠세이다이 (호시노에키에서 도보 1~2분)', '掬星台（從星之站步行1～2分鐘）'),
    dest: '掬星台',
    timing: { ref: 'sunset', offset: 15 }, stayMins: 30,
    kids: { level: 'ok', note: N('夜の山頂は暗く寒いです。柵の近くでは子どもから目を離さないでください。', 'The summit is dark and cold at night. Keep children close near the railings.', '밤의 정상은 어둡고 춥습니다. 난간 근처에서는 아이를 가까이 두세요.', '夜晚山頂又暗又冷，在欄杆附近請讓孩子待在身邊。') },
    routes: [
      R('sannomiya', P_SANNOMIYA, [BUS18, WALK(1, BUS18.to, MAYA_VIEWLINE.from, true), MAYA_VIEWLINE, WALK(2, MAYA_VIEWLINE.to, N('掬星台', 'Kikuseidai'))]),
      R('shinkobe', P_SHINKOBE, [BUS18_SHIN, WALK(1, BUS18.to, MAYA_VIEWLINE.from, true), MAYA_VIEWLINE, WALK(2, MAYA_VIEWLINE.to, N('掬星台', 'Kikuseidai'))])
    ],
    hotels: ['tokyu-rei', 'shin-kobe-hotel'],
    places: ['cafe702'],
    foods: [KOBE_BEEF, NADA_SAKE],
    warnings: [
      N('まやビューラインは毎週火曜が定休（祝日は運行し、翌平日が休み）。強風でも運休します。', 'The Maya View Line is closed on Tuesdays (open on holidays, closed the next weekday instead) and stops in strong wind.', '마야 뷰 라인은 매주 화요일 정기 휴무 (공휴일은 운행, 다음 평일 휴무). 강풍 시에도 운휴합니다.', '摩耶View Line每週二公休（逢假日照常營運、改休隔天平日），強風時也會停駛。'),
      N('最終便の時刻に駅で並んでいれば臨時便で乗れますが、列が駅舎に入った時点で駅を閉めます。乗り遅れると夜道を歩いて下りるしかなく、非常に危険です。', 'If you are queuing at the station at the last departure time, an extra run will take you down — but the station closes once the queue is inside. Missing it means walking down a dark mountain path, which is very dangerous.', '막차 시각에 역에서 줄을 서 있으면 임시편으로 탈 수 있지만, 줄이 역사 안으로 들어가면 역을 닫습니다. 놓치면 밤길을 걸어 내려가야 해 매우 위험합니다.', '末班時間在車站排隊可搭臨時班次，但隊伍進入站內後即關站。錯過就只能走夜路下山，非常危險。'),
      N('山頂は街なかよりかなり寒く、風も強いです。', 'The summit is much colder and windier than the city.', '정상은 시내보다 훨씬 춥고 바람이 강합니다.', '山頂比市區冷得多，風也很強。')
    ],
    sources: [
      { label: 'まやビューライン 営業時間・料金', url: 'https://koberope.jp/maya/price/' },
      { label: 'まやビューライン 運休のお知らせ（1/12〜3/19）', url: 'https://koberope.jp/news/post-6339' },
      { label: '神戸市バス 摩耶ケーブル下 時刻表', url: 'https://kotsu.city.kobe.lg.jp/bus/bus-stop-list/bus-112/' }
    ]
  },
  {
    id: 'kobe-rokko',
    name: N('六甲ガーデンテラスの夜景', 'Night View from Rokko Garden Terrace', '롯코 가든 테라스 야경', '六甲花園露台夜景'),
    area: N('六甲山', 'Mt. Rokko', '롯코산', '六甲山'),
    photo: { file: 'assets/photos/rokko-night.webp', title: 'Night View from Mount Rokko 2008-02', author: 'Mugu-shisai', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0', page: 'https://commons.wikimedia.org/wiki/File:Night_View_from_Mount_Rokko_2008-02.JPG' },
    scene: 'night', lat: 34.7636, lng: 135.2460,
    kinds: ['night'], time: 'evening',
    setting: 'outdoor',
    best: [12, 1],
    bestText: N('12/5〜1/11 の土休日は、山上バスが20:45まで、ガーデンテラスが20時まで開き、六甲枝垂れの光のアート「オーロラ」（17〜20時、1,000円）も見られる。', 'On weekends and holidays from Dec 5 to Jan 11 the mountain bus runs until 20:45 and the Garden Terrace stays open until 20:00, with the “Aurora” light art at Rokko Shidare (17:00–20:00, ¥1,000).', '12/5~1/11 주말·공휴일에는 산조 버스가 20:45까지, 가든 테라스가 20시까지 운영하며 롯코 시다레의 빛 아트 \'오로라\'(17~20시, 1,000엔)도 볼 수 있습니다.', '12/5～1/11的週末假日，山上巴士營運至20:45、花園露台開放至20:00，還能欣賞六甲枝垂的光藝術「極光」（17～20時，1,000日圓）。'),
    summary: N('「1000万ドルの夜景」と呼ばれる六甲山から、明石海峡から大阪平野まで続く街の灯りを一望。', 'The “ten-million-dollar night view” from Mt. Rokko, with city lights running from the Akashi Strait to the Osaka plain.', '\'1000만 달러의 야경\'으로 불리는 롯코산에서 아카시 해협부터 오사카 평야까지 이어지는 불빛을 한눈에.', '從被稱為「千萬美元夜景」的六甲山，一覽明石海峽到大阪平原的燈火。'),
    viewpoint: N('見晴らしの塔・見晴らしのテラス（六甲ガーデンテラス）', 'Miharashi Tower & Terrace (Rokko Garden Terrace)', '미하라시 탑·테라스 (롯코 가든 테라스)', '展望塔・展望露台（六甲花園露台）'),
    dest: '六甲ガーデンテラス',
    timing: { ref: 'sunset', offset: 20 }, stayMins: 40, mealRel: -60,
    venue: {
      name: N('六甲ガーデンテラス', 'Rokko Garden Terrace', '롯코 가든 테라스', '六甲花園露台'),
      closedDates: ['01-01'],
      hours: [
        { from: '12-05', to: '01-11', days: 'weekday', open: '09:30', close: '18:00' },
        { from: '12-05', to: '01-11', days: 'weekend', open: '09:30', close: '20:00' },
        { from: '01-12', to: '03-07', open: '09:30', close: '18:00' },
        { from: '03-08', to: '12-04', unknown: true }
      ]
    },
    kids: { level: 'ok', note: N('冬は六甲枝垂れのウッドデッキが凍結することがあります。足元に気をつけてください。', 'In winter the wooden deck at Rokko Shidare can freeze. Watch your step.', '겨울에는 롯코 시다레의 나무 데크가 얼 수 있습니다. 발밑을 조심하세요.', '冬季六甲枝垂的木棧道可能結冰，請注意腳步。') },
    routes: [
      R('sannomiya', P_SANNOMIYA, [HANKYU_ROKKO, WALK(2, N('六甲（阪急）', 'Rokko (Hankyu)'), N('阪急六甲バス停（駅南側）', 'Hankyu Rokko bus stop (south side)'), true), BUS16, ROKKO_CABLE, ROKKO_BUS1]),
      R('shinkobe', P_SHINKOBE, [SUBWAY_SHIN_SAN, WALK(5, P_SANNOMIYA, HANKYU_ROKKO.from, true), HANKYU_ROKKO, WALK(2, N('六甲（阪急）', 'Rokko (Hankyu)'), N('阪急六甲バス停（駅南側）', 'Hankyu Rokko bus stop (south side)'), true), BUS16, ROKKO_CABLE, ROKKO_BUS1])
    ],
    hotels: ['tokyu-rei', 'shin-kobe-hotel'],
    places: ['granite-cafe', 'view-palace'],
    foods: [KOBE_BEEF],
    warnings: [
      N('六甲山天覧台は工事のため 2026/12/10 から 2027年7月上旬（予定）まで閉鎖。夜景はガーデンテラスで見てください。', 'Rokkosan Tenrandai is closed for works from Dec 10, 2026 until early July 2027 (planned). Use the Garden Terrace instead.', '롯코산 덴란다이는 공사로 2026/12/10부터 2027년 7월 초(예정)까지 폐쇄. 야경은 가든 테라스에서 보세요.', '六甲山天覽台因工程自2026/12/10起封閉至2027年7月上旬（預定），請改在花園露台觀賞夜景。'),
      N('六甲ケーブルは現金とクレジットカードだけ（ICOCAなどの交通系ICは使えません）。', 'Rokko Cable Car accepts cash and credit cards only (no ICOCA or other transit IC cards).', '롯코 케이블카는 현금과 신용카드만 가능 (ICOCA 등 교통 IC 카드 불가).', '六甲纜車僅收現金與信用卡（不能使用ICOCA等交通IC卡）。'),
      N('六甲越有馬片道きっぷ（2,450円）で、ケーブル・山上バス①・六甲有馬ロープウェーを通しで使えます。', 'The Rokko-goe Arima one-way ticket (¥2,450) covers the cable car, mountain bus 1 and the Rokko-Arima Ropeway.', '롯코고에 아리마 편도 승차권(2,450엔)으로 케이블카·산조 버스①·롯코 아리마 로프웨이를 이어서 이용할 수 있습니다.', '六甲越有馬單程票（2,450日圓）可連續搭乘纜車、山上巴士①與六甲有馬空中纜車。')
    ],
    sources: [
      { label: '六甲山天覧台 閉鎖のお知らせ', url: 'https://www.rokkosan.com/top/news/%e5%a4%a9%e8%a6%a7%e5%8f%b0/27146/' },
      { label: '六甲山上バス 運賃表', url: 'https://www.rokkocable.com/wp-content/uploads/2026/12/busfare20261209.pdf' },
      { label: '六甲枝垂れ 光のアート「オーロラ」', url: 'https://www.rokkosan.com/top/season_event/art/27149/' },
      { label: '神戸市バス 六甲ケーブル下 時刻表', url: 'https://kotsu.city.kobe.lg.jp/bus/bus-stop-list/bus-131/' }
    ]
  },
  {
    id: 'kobe-arima',
    name: N('夕暮れの有馬温泉・金の湯', 'Arima Onsen at Dusk (Kin-no-yu)', '해질녘의 아리마 온천·긴노유', '黃昏的有馬溫泉・金之湯'),
    area: N('有馬温泉', 'Arima Onsen', '아리마 온천', '有馬溫泉'),
    photo: { file: '../assets/photos/arima.webp', title: 'Arima Onsen Yumotozaka01s3200', author: '663highland', license: 'CC BY 2.5', licenseUrl: 'https://creativecommons.org/licenses/by/2.5', page: 'https://commons.wikimedia.org/wiki/File:Arima_Onsen_Yumotozaka01s3200.jpg' },
    scene: 'onsen', lat: 34.797, lng: 135.248,
    kinds: ['onsen', 'history'], time: 'evening',
    setting: 'outdoor',
    best: [11, 12],
    bestText: N('11月は瑞宝寺公園の紅葉。11/28〜12/25 は金の湯の前にクリスマスツリーが毎晩ともる。', 'November brings autumn leaves at Zuihoji Park. From Nov 28 to Dec 25 a Christmas tree is lit every night in front of Kin-no-yu.', '11월은 즈이호지 공원의 단풍. 11/28~12/25에는 긴노유 앞에 크리스마스트리가 매일 밤 켜집니다.', '11月是瑞寶寺公園的紅葉。11/28～12/25金之湯前每晚點亮聖誕樹。'),
    summary: N('日本最古級の温泉街。赤褐色の「金泉」の外湯・金の湯のまわりで、湯けむりと夕暮れの路地を歩く。', 'One of Japan\'s oldest hot-spring towns. Stroll the dusky lanes around Kin-no-yu, the public bath with rust-colored “gold” water.', '일본 최고(最古)급 온천 마을. 적갈색 \'금천\'의 외탕 긴노유 주변의 해질녘 골목을 걷습니다.', '日本最古老等級的溫泉街。在赤褐色「金泉」外湯金之湯周邊，漫步黃昏的巷弄。'),
    viewpoint: N('金の湯の前（足湯あり）', 'In front of Kin-no-yu (free footbath)', '긴노유 앞 (족욕 있음)', '金之湯前（有足湯）'),
    dest: '有馬温泉 金の湯',
    timing: { ref: 'sunset', offset: -20 }, stayMins: 120, mealRel: -60,
    venue: {
      name: N('金の湯', 'Kin-no-yu', '긴노유', '金之湯'),
      fee: N('大人800円（平日650円）', 'Adults ¥800 (weekdays ¥650)', '성인 800엔 (평일 650엔)', '成人800日圓（平日650日圓）'),
      closedNth: [{ dow: 2, nth: [2, 4] }], closedDates: ['01-01'],
      hours: [{ from: '01-02', to: '01-02', open: '11:00', close: '22:00', lastEntry: '21:30' }, { open: '08:00', close: '22:00', lastEntry: '21:30' }]
    },
    kids: { level: 'ok', note: N('路地は狭く坂が多く、車も通ります。金泉は熱めなので、子どもはこまめに休ませてください。', 'Lanes are narrow, steep and shared with cars. The gold water is hot — let children rest often.', '골목이 좁고 경사가 많으며 차도 다닙니다. 금천은 뜨거우니 아이는 자주 쉬게 하세요.', '巷弄狹窄、坡多且有車輛通行。金泉溫度較高，請讓孩子適時休息。') },
    routes: [
      R('sannomiya', P_SANNOMIYA, [SUBWAY_TANIGAMI, SHINTETSU_ARIMA, WALK(5, N('有馬温泉駅', 'Arima Onsen Sta.'), N('金の湯', 'Kin-no-yu'), true)]),
      R('shinkobe', P_SHINKOBE, [{ mode: 'subway', name: SUBWAY_TANIGAMI.name, from: P_SHINKOBE, to: SUBWAY_TANIGAMI.to, ride: 8, est: true, every: 15, fare: 280, fareEst: true, service: [{ backLast: '23:55' }], src: SUBWAY_TANIGAMI.src }, SHINTETSU_ARIMA, WALK(5, N('有馬温泉駅', 'Arima Onsen Sta.'), N('金の湯', 'Kin-no-yu'), true)]),
      R('arima', N('金の湯', 'Kin-no-yu', '긴노유', '金之湯'), []),
      R('arima-gh', N('有馬グランドホテル', 'Arima Grand Hotel'), [ARIMA_GH_SHUTTLE, WALK(5, N('有馬温泉駅', 'Arima Onsen Sta.'), N('金の湯', 'Kin-no-yu'), true)])
    ],
    hotels: ['goshoboh', 'arima-royal', 'arima-gh', 'tokyu-rei'],
    places: ['mitsumori', 'houkyuan', 'ginnoyu', 'kinchan'],
    foods: [
      { name: N('炭酸せんべい', 'Tansan senbei', '탄산 센베이', '碳酸煎餅'), desc: N('有馬の炭酸泉を使った薄くて軽いせんべい。', 'Thin, light crackers made with Arima\'s carbonated spring water.', '아리마의 탄산천으로 만든 얇고 가벼운 센베이.', '使用有馬碳酸泉製作的輕薄煎餅。') },
      KOBE_BEEF
    ],
    warnings: [
      N('金の湯は第2・第4火曜（祝日は営業し翌日休）と1月1日が休み。混雑時は入場制限があります。', 'Kin-no-yu is closed on the 2nd and 4th Tuesdays (open on holidays, closed the next day) and on Jan 1. Entry may be limited when crowded.', '긴노유는 둘째·넷째 화요일 (공휴일은 영업, 다음 날 휴무)과 1월 1일 휴무. 혼잡 시 입장 제한이 있습니다.', '金之湯第2、第4個週二（逢假日營業、隔天休）與1月1日公休。人多時會限制入場。'),
      N('三宮BTから西日本JRバス「有馬エクスプレス号」（全席指定・30分・780円）もあります。ただし有馬温泉発の最終は16:55と早いです。', 'West JR Bus “Arima Express” runs from Sannomiya Bus Terminal (reserved seats, 30 min, ¥780), but the last bus back leaves Arima at 16:55.', '산노미야 BT에서 니시니혼 JR 버스 \'아리마 익스프레스호\'(전석 지정·30분·780엔)도 있습니다. 단, 아리마 온천 출발 막차는 16:55로 이릅니다.', '三宮巴士總站也有西日本JR巴士「有馬Express號」（全車對號・30分鐘・780日圓），但有馬溫泉發車的末班為16:55，相當早。'),
      N('帰りの電車は有馬口・谷上で乗り継ぎます。有馬温泉23:29発より後の列車は、谷上で地下鉄の最終に間に合いません。', 'The train home changes at Arimaguchi and Tanigami. Trains leaving Arima Onsen after 23:29 miss the last subway at Tanigami.', '돌아가는 전철은 아리마구치·다니가미에서 환승합니다. 아리마온센 23:29 이후 열차는 다니가미에서 지하철 막차에 맞추지 못합니다.', '回程電車需在有馬口、谷上轉車。23:29以後從有馬溫泉發車的列車，趕不上谷上的地下鐵末班。')
    ],
    sources: [
      { label: '金の湯（営業時間・料金・定休日）', url: 'https://arimaspa-kingin.jp/kin-01.htm' },
      { label: '有馬温泉観光協会 アクセス', url: 'https://www.arima-onsen.com/access/hyogo' },
      { label: '有馬温泉 クリスマスツリー点灯', url: 'https://www.arima-onsen.com/25/2810/' },
      { label: '西日本JRバス 有馬エクスプレス号 時刻表', url: 'https://timetable.nishinihonjrbus.co.jp/timeline/5-4-D-2Kobe.html' }
    ]
  },
  {
    id: 'kobe-nunobiki-herb',
    name: N('布引ハーブ園の夜景とイルミネーション', 'Nunobiki Herb Gardens: Night View & Lights', '누노비키 허브원 야경과 일루미네이션', '布引香草園夜景與燈飾'),
    area: N('新神戸・布引', 'Shin-Kobe · Nunobiki', '신고베·누노비키', '新神戶・布引'),
    photo: { file: 'assets/photos/herb-garden-night.webp', title: 'Kobe Night View from Nunobiki Herb Garden', author: 'Tim Vickerman', license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain', page: 'https://commons.wikimedia.org/wiki/File:Kobe_Night_View_from_Nunobiki_Herb_Garden.jpg' },
    scene: 'night', lat: 34.7172, lng: 135.1912,   // 山頂駅横の展望プラザ（標高約397m。2026-12-16 国土地理院の標高で確認）
    kinds: ['night', 'flowers'], time: 'evening',
    setting: 'outdoor',
    best: [5, 6, 7, 11, 12],
    bestText: N('12/11〜12/28 は毎日20:30までナイター営業。ローズは5月中旬〜6月下旬、ラベンダーは5月下旬〜7月上旬。', 'Open every night until 20:30 from Dec 11 to 28. Roses mid-May to late June, lavender late May to early July.', '12/11~12/28은 매일 20:30까지 야간 영업. 장미는 5월 중순~6월 하순, 라벤더는 5월 하순~7월 상순.', '12/11～12/28每天夜間營業至20:30。玫瑰5月中旬～6月下旬，薰衣草5月下旬～7月上旬。'),
    summary: N('新幹線の駅から5分のロープウェイで山上のハーブ園へ。光の回廊と、眼下に広がる神戸の街の灯り。', 'A ropeway 5 minutes from the bullet-train station climbs to hilltop herb gardens, with a corridor of lights and Kobe glittering below.', '신칸센 역에서 5분 거리의 로프웨이로 산 위 허브원으로. 빛의 회랑과 발아래 펼쳐지는 고베의 불빛.', '從新幹線車站步行5分鐘搭空中纜車上山到香草園，欣賞光之迴廊與腳下的神戶燈火。'),
    viewpoint: N('ハーブ園山頂の展望エリア', 'Observation area at the top of the gardens', '허브원 산정 전망 구역', '香草園山頂展望區'),
    dest: '神戸布引ハーブ園',
    timing: { ref: 'sunset', offset: 30 }, stayMins: 60,
    venue: {
      name: N('神戸布引ハーブ園', 'Kobe Nunobiki Herb Gardens', '고베 누노비키 허브원', '神戶布引香草園'),
      fee: N('ロープウェイ往復＋入園 3,300円（クリスマス期）', 'Round-trip ropeway + entry ¥3,300 (Christmas season)', '로프웨이 왕복+입원 3,300엔 (크리스마스 시즌)', '空中纜車來回＋入園3,300日圓（聖誕季）'),
      closedRanges: [['2027-01-22', '2027-02-19']],
      hours: [
        { from: '11-07', to: '12-10', days: ['mon', 'tue', 'wed', 'thu'], open: '10:00', close: '17:00' },
        { from: '11-07', to: '12-10', days: ['fri', 'sat', 'sun', 'hol'], open: '10:00', close: '20:30', lastEntry: '20:00' },
        { from: '12-11', to: '12-28', open: '10:00', close: '20:30', lastEntry: '20:00' },
        { from: '12-29', to: '03-12', open: '10:00', close: '17:00' },
        { from: '03-13', to: '11-06', unknown: true }
      ]
    },
    kids: { level: 'ok', note: N('園内は全体が下り坂で、急なところもあります。ベビーカーは下りに注意。', 'The gardens slope downhill throughout, steeply in places. Take care with strollers.', '원내는 전체가 내리막이며 가파른 곳도 있습니다. 유모차는 내리막에 주의하세요.', '園內整體是下坡，部分路段較陡，推嬰兒車請注意。') },
    routes: [
      R('shinkobe', P_SHINKOBE, [WALK(5, P_SHINKOBE, NUNOBIKI_ROPEWAY.from), NUNOBIKI_ROPEWAY]),
      R('sannomiya', P_SANNOMIYA, [SUBWAY_SAN_SHIN, WALK(5, P_SHINKOBE, NUNOBIKI_ROPEWAY.from), NUNOBIKI_ROPEWAY])
    ],
    hotels: ['shin-kobe-hotel', 'kitano-hotel', 'tokyu-rei'],
    places: ['herb-cafe', 'veranda'],
    foods: [KOBE_BEEF],
    warnings: [
      N('ロープウェイは 2027/1/22〜2/19 に設備点検で運休。強風や雷でも止まります。', 'The ropeway is closed for inspection from Jan 22 to Feb 19, 2027, and stops in strong wind or lightning.', '로프웨이는 2027/1/22~2/19 설비 점검으로 운휴. 강풍이나 천둥 시에도 멈춥니다.', '空中纜車2027/1/22～2/19設備檢修停駛，強風或打雷時也會停駛。'),
      N('クリスマス期（11/7〜12/28）は17時以降も往復券だけの販売で、ナイター料金はありません。', 'During the Christmas season (Nov 7–Dec 28) only round-trip tickets are sold after 17:00, with no night discount.', '크리스마스 시즌(11/7~12/28)은 17시 이후에도 왕복권만 판매하며 야간 요금이 없습니다.', '聖誕季（11/7～12/28）17點後只售來回票，沒有夜間票價。'),
      N('ペットは入れません。周辺の駐車場は金土日に満車になります。', 'No pets. Nearby parking fills up Friday to Sunday.', '반려동물 불가. 주변 주차장은 금·토·일에 만차가 됩니다.', '寵物不可入園。周邊停車場週五至週日常客滿。')
    ],
    sources: [
      { label: '神戸布引ハーブ園 クリスマス期の営業', url: 'https://www.kobeherb.com/topics/40537' },
      { label: '神戸布引ハーブ園 アクセス', url: 'https://www.kobeherb.com/access/' },
      { label: '神戸布引ハーブ園 よくある質問', url: 'https://www.kobeherb.com/faq/' }
    ]
  },
  {
    id: 'kobe-nunobiki-falls',
    name: N('布引の滝（雄滝）', 'Nunobiki Falls (Ondaki)', '누노비키 폭포 (온다키)', '布引瀑布（雄瀑）'),
    area: N('新神戸・布引', 'Shin-Kobe · Nunobiki', '신고베·누노비키', '新神戶・布引'),
    photo: { file: '../assets/photos/nunobiki.webp', title: 'Odaki, from the Nunobiki Falls', author: 'Laitr Keiows', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0', page: 'https://commons.wikimedia.org/wiki/File:Odaki,_from_the_Nunobiki_Falls.jpg' },
    scene: 'falls', lat: 34.7094, lng: 135.1939,
    kinds: ['nature'], time: 'day',
    setting: 'outdoor',
    best: [11, 12],
    bestText: N('布引の紅葉は11月上旬〜12月上旬。', 'Autumn leaves at Nunobiki from early November to early December.', '누노비키의 단풍은 11월 상순~12월 상순.', '布引紅葉期為11月上旬～12月上旬。'),
    summary: N('新幹線の駅から歩いて15分。高さ約43mの雄滝は市内で最も高く、日本三大神滝の一つとされる。', 'Fifteen minutes on foot from the bullet-train station. Ondaki, about 43 m tall, is the highest waterfall in the city and one of Japan\'s three “sacred falls.”', '신칸센 역에서 걸어서 15분. 높이 약 43m의 온다키는 시내에서 가장 높으며 일본 3대 신폭포 중 하나로 꼽힙니다.', '從新幹線車站步行15分鐘。高約43公尺的雄瀑是市內最高的瀑布，被列為日本三大神瀑之一。'),
    viewpoint: N('雄滝（数分先に「みはらし展望台」）', 'Ondaki (the Miharashi lookout is a few minutes further)', '온다키 (몇 분 더 가면 \'미하라시 전망대\')', '雄瀑（再往前幾分鐘有「展望台」）'),
    dest: '布引の滝 雄滝',
    timing: { ref: 'fixed', at: '10:00' }, stayMins: 45,
    kids: { level: 'caution', note: N('石段があり、雨の後は滑りやすいです。小さな子どもとは手をつなぎましょう。', 'Stone steps get slippery after rain. Hold small children\'s hands.', '돌계단이 있고 비 온 뒤에는 미끄럽습니다. 어린아이와는 손을 잡으세요.', '有石階，雨後濕滑，請牽好年幼孩子的手。') },
    routes: [
      R('shinkobe', P_SHINKOBE, [WALK(15, P_SHINKOBE, N('雄滝', 'Ondaki'))]),
      R('sannomiya', P_SANNOMIYA, [SUBWAY_SAN_SHIN, WALK(15, P_SHINKOBE, N('雄滝', 'Ondaki'))])
    ],
    hotels: ['shin-kobe-hotel', 'kitano-hotel', 'tokyu-rei'],
    places: [],
    foods: [KOBE_BEEF],
    warnings: [
      N('新神戸駅の観光案内所から「山麓リボンの道」を通り、雌滝・鼓ヶ滝を経て雄滝へ。滑りにくい靴で。', 'From the Shin-Kobe Sta. tourist information center, follow the “Sanroku Ribbon Path” past Mendaki and Tsutsumigadaki to Ondaki. Wear shoes with good grip.', '신고베역 관광 안내소에서 \'산로쿠 리본의 길\'을 따라 멘다키·쓰즈미가다키를 지나 온다키로. 미끄럽지 않은 신발을 신으세요.', '從新神戶站觀光服務處沿「山麓緞帶之路」，經雌瀑、鼓之瀑抵達雄瀑。請穿防滑的鞋子。')
    ],
    sources: [
      { label: '神戸市 布引の滝ハイキング', url: 'https://www.city.kobe.lg.jp/d49614/kuyakusho/chuoku/shoukai/nunoichi/nunobikihiking.html' },
      { label: '神戸市 布引の滝（PDF）', url: 'https://www.city.kobe.lg.jp/documents/4259/03nunobikih24.pdf' },
      { label: '布引の紅葉', url: 'https://www.kobeherb.com/topics/43870' }
    ]
  },
  {
    id: 'kobe-kitano',
    name: N('北野異人館街と風見鶏の館', 'Kitano Ijinkan Houses & the Weathercock House', '기타노 이진칸 거리와 풍향계의 집', '北野異人館街與風見雞館'),
    area: N('北野', 'Kitano', '기타노', '北野'),
    photo: { file: '../assets/photos/kitano.webp', title: 'Weathercock House Kobe Kitano Ijinkan 風見鶏の館（旧トーマス住宅）', author: 'Manish Prabhune', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0', page: 'https://commons.wikimedia.org/wiki/File:Weathercock_House_Kobe_Kitano_Ijinkan_%E9%A2%A8%E8%A6%8B%E9%B6%8F%E3%81%AE%E9%A4%A8%EF%BC%88%E6%97%A7%E3%83%88%E3%83%BC%E3%83%9E%E3%82%B9%E4%BD%8F%E5%AE%85%EF%BC%89.jpg' },
    scene: 'ijinkan', lat: 34.701, lng: 135.190,
    kinds: ['history'], time: 'day',
    setting: 'outdoor',
    best: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    bestText: N('通年（公式に季節の見頃の記載はなし）。開館は9時なので、朝いちばんが静か。', 'All year (no official best season). Houses open at 9:00 — early morning is quietest.', '연중 (공식적인 계절 추천 시기 없음). 9시 개관이라 아침 일찍이 한적합니다.', '全年（官方未載明最佳季節）。9點開館，一早最清靜。'),
    summary: N('1868年の開港後、外国人が住んだ洋館が坂道に並ぶ。緑の外壁と風見鶏の館は北野のシンボル。', 'Western-style houses built for foreign residents after the port opened in 1868 line the hillside lanes. The Weathercock House is Kitano\'s symbol.', '1868년 개항 후 외국인이 살던 서양식 건물이 언덕길에 늘어서 있습니다. 풍향계의 집은 기타노의 상징.', '1868年開港後外國人居住的洋館沿坡道林立，風見雞館是北野的象徵。'),
    viewpoint: N('風見鶏の館（旧トーマス住宅）', 'Weathercock House (former Thomas residence)', '풍향계의 집 (구 토머스 주택)', '風見雞館（舊托瑪斯住宅）'),
    dest: '風見鶏の館',
    timing: { ref: 'fixed', at: '09:30' }, stayMins: 90,
    venue: {
      name: N('風見鶏の館', 'Weathercock House', '풍향계의 집', '風見雞館'),
      fee: N('大人500円（萌黄の館との2館券800円）', 'Adults ¥500 (2-house ticket with Moegi House ¥800)', '성인 500엔 (모에기관과 2관 공통권 800엔)', '成人500日圓（與萌黃館的2館券800日圓）'),
      closedNth: [{ dow: 2, nth: [3] }],
      hours: [{ open: '09:00', close: '17:00', lastEntry: '16:45' }]
    },
    kids: { level: 'ok', note: N('急な坂道が続きます。ベビーカーは押し上げが大変です。', 'The streets are steep. Pushing a stroller uphill is hard work.', '가파른 언덕길이 이어집니다. 유모차를 밀고 오르기 힘듭니다.', '陡坡連綿，推嬰兒車上坡很吃力。') },
    routes: [
      R('sannomiya', P_SANNOMIYA, [CITYLOOP_KITANO, WALK(5, CITYLOOP_KITANO.to, N('風見鶏の館', 'Weathercock House'))]),
      R('shinkobe', P_SHINKOBE, [WALK(15, P_SHINKOBE, N('風見鶏の館', 'Weathercock House'))])
    ],
    hotels: ['tokyu-rei', 'shin-kobe-hotel'],
    places: ['starbucks-kitano', 'dining-y'],
    foods: [KOBE_BEEF],
    warnings: [
      N('風見鶏の館は毎月第3火曜が休館（祝日なら開館し翌日休館）。洋館ごとに休館日と入館料が違います。', 'The Weathercock House is closed on the 3rd Tuesday of each month (open on holidays, closed the next day). Each house has its own closing days and fees.', '풍향계의 집은 매월 셋째 화요일 휴관 (공휴일은 개관, 다음 날 휴관). 저택마다 휴관일과 입관료가 다릅니다.', '風見雞館每月第3個週二休館（逢假日開館、隔天休館）。各洋館休館日與門票皆不同。'),
      N('三宮駅からは北へ徒歩約15分でも行けます。', 'You can also walk north from Sannomiya Sta. in about 15 minutes.', '산노미야역에서 북쪽으로 도보 약 15분으로도 갈 수 있습니다.', '也可從三宮站往北步行約15分鐘。')
    ],
    sources: [
      { label: '神戸市 風見鶏の館', url: 'https://www.city.kobe.lg.jp/a21651/kanko/bunka/bunkashisetsu/foreigner/sub2.html' },
      { label: '北野異人館 風見鶏の館（アクセス）', url: 'https://www.kobeijinkan.com/ijinkan_list/kazamidori' },
      { label: 'シティー・ループ 乗車券', url: 'https://www.shinkibus.co.jp/bus/cityloop/bus-ticket/' }
    ]
  },
  {
    id: 'kobe-meriken',
    name: N('メリケンパークとポートタワーの夜', 'Meriken Park & Port Tower at Night', '메리켄 파크와 포트 타워의 밤', '美利堅公園與神戶港塔之夜'),
    area: N('ウォーターフロント', 'Waterfront', '워터프런트', '濱海區'),
    photo: { file: '../assets/photos/meriken.webp', title: 'Meriken Park at night', author: 'Kakidai', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', page: 'https://commons.wikimedia.org/wiki/File:Meriken_Park_at_night.jpg' },
    scene: 'port', lat: 34.6826, lng: 135.1867,
    kinds: ['night', 'sea'], time: 'evening',
    setting: 'both', indoorView: N('ポートタワーの展望フロア（屋内）', 'the Port Tower\'s indoor observation floors', '포트 타워 전망 플로어(실내)', '神戶港塔的室內展望樓層'),
    best: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    bestText: N('通年。毎晩18:15〜21:45の毎時15分・45分に光と音の演出「KOBE Night Mirage」。神戸ルミナリエは 2027/1/29〜2/7。', 'All year. “KOBE Night Mirage” light-and-sound shows at :15 and :45 every evening from 18:15 to 21:45. Kobe Luminarie runs Jan 29–Feb 7, 2027.', '연중. 매일 밤 18:15~21:45 매시 15분·45분에 빛과 소리의 연출 \'KOBE Night Mirage\'. 고베 루미나리에는 2027/1/29~2/7.', '全年。每晚18:15～21:45每小時15分、45分有光與聲音的演出「KOBE Night Mirage」。神戶光之祭典為2027/1/29～2/7。'),
    summary: N('2024年にリニューアルした赤いポートタワーの屋上デッキから、港と街の夜景を360度。', 'From the open-air rooftop deck of the red Port Tower, renovated in 2024, see the harbor and city lights all around.', '2024년에 리뉴얼한 붉은 포트 타워의 옥상 데크에서 항구와 도시의 야경을 360도로.', '從2024年翻新的紅色神戶港塔屋頂露台，360度欣賞港口與城市夜景。'),
    viewpoint: N('神戸ポートタワー屋上デッキ／メリケンパーク', 'Kobe Port Tower rooftop deck / Meriken Park', '고베 포트 타워 옥상 데크/메리켄 파크', '神戶港塔屋頂露台／美利堅公園'),
    dest: '神戸ポートタワー',
    timing: { ref: 'sunset', offset: 15 }, stayMins: 60,
    venue: {
      name: N('神戸ポートタワー', 'Kobe Port Tower', '고베 포트 타워', '神戶港塔'),
      fee: N('展望フロア＋屋上デッキ 大人1,200円（日時指定制）', 'Observation floors + rooftop deck ¥1,200 for adults (timed entry)', '전망 플로어+옥상 데크 성인 1,200엔 (일시 지정제)', '展望樓層＋屋頂露台成人1,200日圓（指定時段）'),
      hours: [{ open: '09:00', close: '23:00', lastEntry: '22:30' }]
    },
    kids: { level: 'ok', note: N('屋上デッキは階段で上がり、車椅子では入れません。岸壁の近くでは子どもから目を離さないでください。', 'The rooftop deck is reached by stairs and is not wheelchair accessible. Watch children near the quay.', '옥상 데크는 계단으로 올라가며 휠체어로는 들어갈 수 없습니다. 부두 근처에서는 아이를 잘 지켜보세요.', '屋頂露台需走樓梯，輪椅無法進入。在碼頭邊請看好孩子。') },
    routes: [
      R('sannomiya', P_SANNOMIYA, [PORTLOOP_MERIKEN, WALK(3, PORTLOOP_MERIKEN.to, N('神戸ポートタワー', 'Kobe Port Tower'), true)]),
      R('shinkobe', P_SHINKOBE, [SUBWAY_SHIN_SAN, WALK(3, P_SANNOMIYA, PORTLOOP_MERIKEN.from, true), PORTLOOP_MERIKEN, WALK(3, PORTLOOP_MERIKEN.to, N('神戸ポートタワー', 'Kobe Port Tower'), true)]),
      R('here', N('ポートタワー', 'Port Tower'), [])
    ],
    hotels: ['okura', 'oriental', 'tokyu-rei', 'shin-kobe-hotel'],
    places: ['ready-go-round', 'mouriya', 'roushouki'],
    foods: [KOBE_BEEF, { name: N('南京町の豚まん', 'Nankinmachi pork buns', '난킨마치 돼지고기 만두', '南京町豬肉包'), desc: N('歩いてすぐの中華街の名物。豚肉を使用。', 'A specialty of the nearby Chinatown. Contains pork.', '걸어서 금방인 차이나타운의 명물. 돼지고기 사용.', '步行可達的中華街名產，內含豬肉。') }],
    warnings: [
      N('屋上デッキは雨・強風のとき予告なく閉鎖。三脚・自撮り棒・傘・飲食は禁止です。', 'The rooftop deck closes without notice in rain or strong wind. Tripods, selfie sticks, umbrellas and food are not allowed.', '옥상 데크는 비·강풍 시 예고 없이 폐쇄. 삼각대·셀카봉·우산·음식물 금지.', '屋頂露台遇雨或強風會無預警關閉，禁止腳架、自拍棒、雨傘與飲食。'),
      N('ポートループは 12/19〜20・12/24〜25 の夕方以降、新神戸駅止めか運休になります。', 'Port Loop buses terminate at Shin-Kobe or do not run after evening on Dec 19–20 and 24–25.', '포트 루프는 12/19~20·12/24~25 저녁 이후 신고베역 종점 또는 운휴입니다.', 'Port Loop在12/19～20、12/24～25傍晚以後只開到新神戶站或停駛。')
    ],
    sources: [
      { label: '神戸ポートタワー', url: 'https://www.kobe-port-tower.com/' },
      { label: 'KOBE Night Mirage（神戸市 記者資料）', url: 'https://www.city.kobe.lg.jp/a44800/083786391692.html' },
      { label: 'ポートループ 時刻表（平日）', url: 'https://www.city.kobe.lg.jp/documents/40157/20260401heizitu.pdf' },
      { label: 'ポートループ 時刻表（土日祝）', url: 'https://www.city.kobe.lg.jp/documents/40157/20260401kyuuzitu.pdf' },
      { label: '神戸ルミナリエ', url: 'https://www.kobe-luminarie.jp/' }
    ]
  },
  {
    id: 'kobe-harborland',
    name: N('ハーバーランドの夜景と観覧車', 'Harborland Night View & Ferris Wheel', '하버랜드의 야경과 관람차', '港灣樂園夜景與摩天輪'),
    area: N('ハーバーランド', 'Harborland', '하버랜드', '港灣樂園'),
    photo: { file: 'assets/photos/harborland.webp', title: 'Kobe\'s Harborland, Hyogo, Japan -- Night View of Mosaic Ferris Wheel', author: 'Brett Fagan', license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en', page: 'https://commons.wikimedia.org/wiki/File:Kobe%27s_Harborland,_Hyogo,_Japan_--_Night_View_of_Mosaic_Ferris_Wheel.jpg' },
    scene: 'port', lat: 34.6796, lng: 135.1846,
    kinds: ['sea', 'night'], time: 'evening',
    setting: 'outdoor',
    best: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    bestText: N('通年（公式に見頃の記載はなし）。日没後、モザイク大観覧車が約12万個のLEDで光る。旅程は、空が暗くなって明かりが映える日没の約30分後に着くように組んでいる。', 'All year (no official best season). After sunset the Mosaic Ferris wheel lights up with about 120,000 LEDs. The plan has you arrive about 30 minutes after sunset, once the sky is dark and the lights stand out.', '연중 (공식 추천 시기 없음). 일몰 후 모자이크 대관람차가 약 12만 개의 LED로 빛납니다. 일정은 하늘이 어두워져 불빛이 돋보이는 일몰 약 30분 후에 도착하도록 짰습니다.', '全年（官方未載明最佳季節）。日落後Mosaic大摩天輪以約12萬顆LED點亮。行程安排在天色變暗、燈光最醒目的日落約30分鐘後抵達。'),
    summary: N('海に面したモール umie MOSAIC のデッキから、光るモザイク大観覧車とポートタワー、水面に映る港の明かりを見る。観覧車は約10分で一周し、乗れば上から港の夜景も見渡せる。', 'From the waterfront deck of umie MOSAIC, see the glowing Mosaic Ferris wheel, Port Tower and the harbor lights reflected on the water. The wheel takes about 10 minutes per turn — ride it for a view over the night harbor.', '바다에 면한 umie MOSAIC의 데크에서 빛나는 모자이크 대관람차와 포트 타워, 수면에 비치는 항구의 불빛을 봅니다. 관람차는 약 10분에 한 바퀴로, 타면 위에서 항구의 야경도 내려다볼 수 있습니다.', '從面海的umie MOSAIC露台，欣賞發光的Mosaic大摩天輪、神戶塔與倒映在水面的港口燈光。摩天輪轉一圈約10分鐘，搭乘還能從高處俯瞰港口夜景。'),
    viewpoint: N('umie MOSAIC のデッキ／モザイク大観覧車', 'umie MOSAIC deck / Mosaic Ferris wheel', 'umie MOSAIC 데크/모자이크 대관람차', 'umie MOSAIC露台／Mosaic大摩天輪'),
    dest: 'umie モザイク',
    timing: { ref: 'sunset', offset: 30 }, stayMins: 60,   // 夜景：空が暗くなる日没の約30分後に着く
    venue: {
      name: N('モザイク大観覧車', 'Mosaic Ferris wheel', '모자이크 대관람차', 'Mosaic大摩天輪'),
      fee: N('800円（3歳以上）', '¥800 (age 3 and over)', '800엔 (3세 이상)', '800日圓（3歲以上）'),
      hours: [{ open: '10:00', close: '22:00' }]
    },
    kids: { level: 'ok' },
    routes: [
      R('sannomiya', P_SANNOMIYA, [PORTLOOP_HARBOR]),
      R('shinkobe', P_SHINKOBE, [SUBWAY_SHIN_SAN, WALK(3, P_SANNOMIYA, PORTLOOP_MERIKEN.from, true), PORTLOOP_HARBOR]),
      R('here', N('ハーバーランド', 'Harborland'), [])
    ],
    hotels: ['la-suite', 'okura', 'tokyu-rei'],
    places: ['umie-mosaic', 'ready-go-round'],
    foods: [KOBE_BEEF],
    warnings: [
      N('帰りは JR神戸駅（umie から徒歩約5分）から電車でも帰れます。', 'You can also head back by train from JR Kobe Sta., about 5 minutes\' walk from umie.', '돌아갈 때는 JR 고베역(umie에서 도보 약 5분)에서 전철로도 갈 수 있습니다.', '回程也可從JR神戶站（距umie步行約5分鐘）搭電車。')
    ],
    sources: [
      { label: 'umie（営業時間・アクセス）', url: 'https://umie.jp/static-pages/access' },
      { label: 'モザイク大観覧車', url: 'https://umie.jp/features/mosaickanransya' },
      { label: 'ポートループ 時刻表（平日）', url: 'https://www.city.kobe.lg.jp/documents/40157/20260401heizitu.pdf' }
    ]
  },
  {
    id: 'kobe-nankinmachi',
    name: N('南京町のランターン', 'Nankinmachi Lanterns', '난킨마치의 랜턴', '南京町燈籠'),
    area: N('元町・南京町', 'Motomachi · Nankinmachi', '모토마치·난킨마치', '元町・南京町'),
    photo: { file: 'assets/photos/nankinmachi.webp', title: 'Kobe Nankinmachi at night', author: 'Laitr Keiows', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0', page: 'https://commons.wikimedia.org/wiki/File:Kobe_Nankinmachi_at_night.jpg' },
    scene: 'port', lat: 34.688, lng: 135.188,
    kinds: ['history', 'night'], time: 'evening',
    setting: 'outdoor',
    best: [11, 12],
    bestText: N('ランターンフェア 2026/11/28〜12/25、16時ごろ〜22時ごろ点灯。中国提灯400個以上。', 'Lantern Fair Nov 28–Dec 25, 2026, lit from about 16:00 to 22:00, with more than 400 Chinese lanterns.', '랜턴 페어 2026/11/28~12/25, 16시경~22시경 점등. 중국 등롱 400개 이상.', '燈籠節2026/11/28～12/25，約16點至22點點燈，中國燈籠400個以上。'),
    summary: N('横浜・長崎と並ぶ日本三大中華街。冬は提灯の灯りの下で食べ歩き。', 'One of Japan\'s three great Chinatowns, alongside Yokohama and Nagasaki. In winter, eat your way along streets lit by lanterns.', '요코하마·나가사키와 함께 일본 3대 차이나타운. 겨울에는 등롱 불빛 아래에서 먹거리 산책.', '與橫濱、長崎並列日本三大中華街。冬天在燈籠下邊走邊吃。'),
    viewpoint: N('南京町広場（あずまや）', 'Nankinmachi Square (pavilion)', '난킨마치 광장 (정자)', '南京町廣場（涼亭）'),
    dest: '南京町広場',
    timing: { ref: 'sunset', offset: 30 }, stayMins: 60, mealRel: 0,
    kids: { level: 'ok', note: N('週末の夕方はとても混み合います。手をつないで歩きましょう。', 'Weekend evenings are very crowded. Hold hands as you walk.', '주말 저녁은 매우 붐빕니다. 손을 잡고 걸으세요.', '週末傍晚人潮擁擠，請牽手同行。') },
    routes: [
      R('sannomiya', P_SANNOMIYA, [WALK(10, N('阪急 神戸三宮駅 西口', 'Hankyu Kobe-sannomiya Sta. west exit'), N('南京町', 'Nankinmachi'))]),
      R('shinkobe', P_SHINKOBE, [SUBWAY_SHIN_SAN, WALK(10, N('阪急 神戸三宮駅 西口', 'Hankyu Kobe-sannomiya Sta. west exit'), N('南京町', 'Nankinmachi'))]),
      R('here', N('メリケンパーク周辺', 'Meriken Park area'), [WALK(10, N('メリケンパーク', 'Meriken Park'), N('南京町', 'Nankinmachi'), true)])
    ],
    hotels: ['tokyu-rei', 'okura', 'shin-kobe-hotel'],
    places: ['roushouki', 'mouriya'],
    foods: [{ name: N('豚まん', 'Pork buns', '돼지고기 만두', '豬肉包'), desc: N('南京町の名物。豚肉を使用。', 'Nankinmachi\'s signature snack. Contains pork.', '난킨마치의 명물. 돼지고기 사용.', '南京町名產，內含豬肉。') }, KOBE_BEEF],
    warnings: [
      N('店ごとに営業時間が違い、南京町としての定休日はありません。専用の駐車場もありません。', 'Each shop has its own hours; Nankinmachi as a whole has no closing day and no dedicated parking.', '가게마다 영업시간이 다르며 난킨마치 전체의 정기 휴일은 없습니다. 전용 주차장도 없습니다.', '各店營業時間不同，南京町沒有統一公休日，也沒有專用停車場。')
    ],
    sources: [
      { label: '南京町 アクセス', url: 'https://www.nankinmachi.or.jp/access' },
      { label: '南京町 ランターンフェア', url: 'https://www.nankinmachi.or.jp/news/detail/172' }
    ]
  },
  {
    id: 'kobe-sumaura',
    name: N('須磨浦山上遊園から見る海', 'The Sea from Sumaura Sanjo Yuen', '스마우라 산조 유엔에서 보는 바다', '從須磨浦山上遊園看海'),
    area: N('須磨', 'Suma', '스마', '須磨'),
    photo: { file: 'assets/photos/sumaura-view.webp', title: 'Sumaura sanjo amusement park05 1920', author: '663highland', license: 'CC BY 2.5', licenseUrl: 'https://creativecommons.org/licenses/by/2.5', page: 'https://commons.wikimedia.org/wiki/File:Sumaura_sanjo_amusement_park05_1920.jpg' },
    scene: 'coast', lat: 34.6409, lng: 135.0957,   // 回転展望閣（鉢伏山の上、標高約240m。2026-12-16 国土地理院の標高で確認）
    kinds: ['sea'], time: 'evening',
    setting: 'both', indoorView: N('回転展望閣の中（3階の喫茶室）', 'inside the revolving observatory (3F café)', '회전 전망각 안(3층 찻집)', '旋轉展望閣內（3樓咖啡廳）'),
    best: [11, 12, 1],
    bestText: N('営業は17時まで。夕日を見られるのは、日没が早い11〜1月ごろだけ（営業時間と日没時刻から計算）。', 'Open until 17:00, so you can only catch the sunset around November to January, when the sun sets early (worked out from opening hours and sunset times).', '영업은 17시까지. 석양을 볼 수 있는 것은 일몰이 이른 11~1월경뿐입니다 (영업시간과 일몰 시각으로 계산).', '營業至17點，只有日落較早的11～1月左右才看得到夕陽（依營業時間與日落時間推算）。'),
    summary: N('ロープウェイと、ベルトコンベアで上る「カーレーター」で山上へ。回転展望閣から明石海峡と須磨の海を見渡す。', 'Ride a ropeway and the “Carator” conveyor-belt car up the hill, then look over the Akashi Strait and Suma\'s sea from the revolving observatory.', '로프웨이와 벨트 컨베이어로 오르는 \'카레이터\'로 산 위로. 회전 전망각에서 아카시 해협과 스마 바다를 내려다봅니다.', '搭空中纜車與輸送帶式的「Carator」上山，從旋轉展望閣眺望明石海峽與須磨海。'),
    viewpoint: N('回転展望閣', 'Revolving observatory', '회전 전망각', '旋轉展望閣'),
    dest: '須磨浦山上遊園',
    timing: { ref: 'sunset', offset: -30 }, stayMins: 30, mealRel: -30,
    venue: {
      name: N('須磨浦山上遊園（ロープウェイ）', 'Sumaura Sanjo Yuen (ropeway)', '스마우라 산조 유엔 (로프웨이)', '須磨浦山上遊園（空中纜車）'),
      fee: N('ロープウェイ往復 大人920円（ロープウェイ・カーレーター・展望閣のBコース 1,500円）', 'Ropeway round trip ¥920 for adults (Course B with Carator and observatory ¥1,500)', '로프웨이 왕복 성인 920엔 (로프웨이·카레이터·전망각 B코스 1,500엔)', '空中纜車來回成人920日圓（含Carator與展望閣的B套票1,500日圓）'),
      hours: [{ days: ['mon', 'wed', 'thu', 'fri', 'sat', 'sun', 'hol'], open: '10:00', close: '17:00', lastEntry: '16:20' }]
    },
    kids: { level: 'ok' },
    routes: [
      R('sannomiya', P_SANNOMIYA, [SANYO_SUMAURA, WALK(1, N('須磨浦公園駅', 'Sumaurakoen Sta.'), N('ロープウェイ山麓駅', 'Ropeway base station'), true)]),
      R('shinkobe', P_SHINKOBE, [SUBWAY_SHIN_SAN, WALK(5, P_SANNOMIYA, SANYO_SUMAURA.from, true), SANYO_SUMAURA, WALK(1, N('須磨浦公園駅', 'Sumaurakoen Sta.'), N('ロープウェイ山麓駅', 'Ropeway base station'), true)])
    ],
    hotels: ['tokyu-rei', 'shin-kobe-hotel'],
    places: ['cafe-cosmos'],
    foods: [{ name: N('明石の鯛', 'Akashi sea bream', '아카시 도미', '明石鯛魚'), desc: N('明石海峡の速い潮で育つ鯛。', 'Sea bream raised in the fast currents of the Akashi Strait.', '아카시 해협의 빠른 조류에서 자란 도미.', '在明石海峽湍急潮流中成長的鯛魚。') }],
    warnings: [
      N('火曜は休園（祝日は営業）。屋上は16:20まで。元日や桜の時期は予告なく時間が変わることがあります。', 'Closed Tuesdays (open on holidays). The rooftop closes at 16:20. Hours may change without notice on New Year\'s Day and in cherry-blossom season.', '화요일 휴원 (공휴일은 영업). 옥상은 16:20까지. 설날·벚꽃 시기에는 예고 없이 시간이 바뀔 수 있습니다.', '週二休園（逢假日營業）。屋頂開放至16:20。元旦與櫻花季時間可能無預警變動。'),
      N('キャッシュレスで払うときは山麓のきっぷうりば窓口で。', 'To pay cashless, use the ticket window at the base station.', '캐시리스 결제는 산기슭 매표소 창구에서.', '使用無現金支付請到山麓售票窗口。')
    ],
    sources: [
      { label: '須磨浦山上遊園 営業時間・料金', url: 'https://www.sumaura-yuen.jp/time_price.html' },
      { label: '須磨浦山上遊園 アクセス', url: 'https://www.sumaura-yuen.jp/access.html' },
      { label: '山陽電車 須磨浦公園駅 時刻表（平日）', url: 'https://www.sanyo-railway.co.jp/tt/index.php?code_station_from=334-6&code_direction=1&weekend=0' }
    ]
  },
  {
    id: 'kobe-maiko',
    name: N('明石海峡大橋の夕暮れとライトアップ', 'Akashi Kaikyo Bridge at Dusk & Lit Up', '아카시 해협 대교의 해질녘과 라이트업', '明石海峽大橋黃昏與點燈'),
    area: N('舞子', 'Maiko', '마이코', '舞子'),
    photo: { file: 'assets/photos/maiko-bridge-night.webp', title: 'Akashi Kaikyo Bridge Maiko Hyogo Japan (19175872663)', author: 'Stingy Scoundrel from Osaka, Japan', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', page: 'https://commons.wikimedia.org/wiki/File:Akashi_Kaikyo_Bridge_Maiko_Hyogo_Japan_(19175872663).jpg' },
    scene: 'coast', lat: 34.6317, lng: 135.0356,
    kinds: ['sea', 'night'], time: 'evening',
    setting: 'outdoor',
    best: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    bestText: N('通年。ライトアップは日没〜23時（土日祝は24時）、毎正時に虹、毎時30分に宝石のパターン。12/19〜25はクリスマス用のプログラム。', 'All year. Lit from sunset to 23:00 (24:00 on weekends and holidays), with a rainbow pattern on the hour and a jewel pattern at half past. Christmas program Dec 19–25.', '연중. 라이트업은 일몰~23시 (주말·공휴일 24시), 매 정시 무지개, 매시 30분 보석 패턴. 12/19~25는 크리스마스 프로그램.', '全年。點燈為日落～23點（週末假日至24點），整點彩虹、半點寶石圖案。12/19～25為聖誕節目。'),
    summary: N('世界有数のつり橋のたもとから、淡路島に沈む夕日と、色を変えて光る橋を見る。', 'From the foot of one of the world\'s longest suspension bridges, watch the sun set behind Awaji Island and the bridge light up in changing colors.', '세계 유수의 현수교 기슭에서 아와지섬으로 지는 석양과 색을 바꾸며 빛나는 다리를 봅니다.', '在世界級吊橋橋墩旁，欣賞沉入淡路島的夕陽與變換色彩的大橋。'),
    viewpoint: N('舞子公園（橋のたもと）', 'Maiko Park (at the foot of the bridge)', '마이코 공원 (다리 기슭)', '舞子公園（橋墩旁）'),
    dest: '舞子公園',
    timing: { ref: 'sunset', offset: 20 }, stayMins: 45,
    kids: { level: 'ok', note: N('海沿いは夜風が冷たくなります。上着を一枚多めに。', 'The seafront gets chilly in the evening breeze. Bring an extra layer.', '바닷가는 밤바람이 차가워집니다. 겉옷을 한 벌 더 챙기세요.', '海邊晚風較冷，請多帶一件外套。') },
    routes: [
      R('sannomiya', P_SANNOMIYA, [SANYO_MAIKO, WALK(5, N('舞子公園駅', 'Maikokoen Sta.'), N('舞子公園', 'Maiko Park'), true)]),
      R('shinkobe', P_SHINKOBE, [SUBWAY_SHIN_SAN, WALK(5, P_SANNOMIYA, SANYO_MAIKO.from, true), SANYO_MAIKO, WALK(5, N('舞子公園駅', 'Maikokoen Sta.'), N('舞子公園', 'Maiko Park'), true)]),
      R('here', N('舞子ビラ', 'Maiko Villa'), [])
    ],
    hotels: ['maiko-villa', 'tokyu-rei'],
    places: ['arisugawa', 'maiko-promenade'],
    foods: [{ name: N('明石の鯛', 'Akashi sea bream', '아카시 도미', '明石鯛魚'), desc: N('明石海峡の速い潮で育つ鯛。', 'Sea bream raised in the fast currents of the Akashi Strait.', '아카시 해협의 빠른 조류에서 자란 도미.', '在明石海峽湍急潮流中成長的鯛魚。') }],
    warnings: [
      N('毎月第1日曜（神戸プロポーズの日）は 19:59〜20:00 に橋の明かりが消えます。', 'On the first Sunday of each month (Kobe Proposal Day) the bridge lights go out from 19:59 to 20:00.', '매월 첫째 일요일 (고베 프러포즈의 날)은 19:59~20:00에 다리 조명이 꺼집니다.', '每月第1個週日（神戶求婚日）19:59～20:00大橋會熄燈。'),
      N('舞子海上プロムナードは18時に閉館（最終入館17:30）。ライトアップは外からも見られます。', 'Maiko Marine Promenade closes at 18:00 (last entry 17:30). You can see the lights from outside.', '마이코 해상 프롬나드는 18시 폐관 (최종 입관 17:30). 라이트업은 밖에서도 볼 수 있습니다.', '舞子海上步道18點閉館（最後入館17:30），點燈從外面也看得到。')
    ],
    sources: [
      { label: '明石海峡大橋ライトアップ（JB本四高速）', url: 'https://www.jb-honshi.co.jp/customer_index/kanko_event/lightup/lightup-akashi.html' },
      { label: '舞子海上プロムナード', url: 'https://hyogo-maikopark.jp/facility/f01/' },
      { label: '山陽電車 舞子公園駅 時刻表（平日）', url: 'https://www.sanyo-railway.co.jp/tt/index.php?code_station_from=334-12&code_direction=1&weekend=0' }
    ]
  },
  {
    id: 'kobe-suma-rikyu',
    name: N('須磨離宮公園のバラ', 'Roses at Suma Rikyu Park', '스마 리큐 공원의 장미', '須磨離宮公園玫瑰'),
    area: N('須磨', 'Suma', '스마', '須磨'),
    photo: { file: 'assets/photos/suma-rikyu-garden.webp', title: 'Kobe Suma Rikyu Park20n4592', author: '663highland', license: 'CC BY 2.5', licenseUrl: 'https://creativecommons.org/licenses/by/2.5', page: 'https://commons.wikimedia.org/wiki/File:Kobe_Suma_Rikyu_Park20n4592.jpg' },
    scene: 'flowers', lat: 34.659, lng: 135.122,
    kinds: ['flowers'], time: 'day',
    setting: 'outdoor',
    best: [5, 6, 10, 11],
    bestText: N('春は5月初旬〜6月上旬、秋は10月下旬〜12月上旬。最大約300種・4,000株。', 'Spring: early May to early June. Autumn: late October to early December. Up to about 300 varieties and 4,000 bushes.', '봄은 5월 초순~6월 상순, 가을은 10월 하순~12월 상순. 최대 약 300종·4,000그루.', '春季5月初～6月上旬，秋季10月下旬～12月上旬。最多約300種、4,000株。'),
    summary: N('皇室の別荘の跡につくられた公園の「王侯貴族のバラ園」。噴水と幾何学模様の庭にバラが咲く。', 'The “Royal Rose Garden” in a park built on the site of a former imperial villa, with fountains and geometric beds of roses.', '황실 별장 터에 만든 공원의 \'왕후 귀족의 장미원\'. 분수와 기하학 무늬 정원에 장미가 핍니다.', '建於皇室別墅舊址的公園「王侯貴族玫瑰園」，噴泉與幾何圖形的庭園中玫瑰盛開。'),
    viewpoint: N('王侯貴族のバラ園', 'Royal Rose Garden', '왕후 귀족의 장미원', '王侯貴族玫瑰園'),
    dest: '須磨離宮公園',
    timing: { ref: 'fixed', at: '10:00' }, stayMins: 90,
    venue: {
      name: N('須磨離宮公園', 'Suma Rikyu Park', '스마 리큐 공원', '須磨離宮公園'),
      fee: N('大人400円、小中学生200円', 'Adults ¥400, elementary & junior-high students ¥200', '성인 400엔, 초중학생 200엔', '成人400日圓，國中小學生200日圓'),
      closedDates: ['12-29', '12-30', '12-31', '01-01', '01-02', '01-03'],
      hours: [{ days: ['mon', 'tue', 'wed', 'fri', 'sat', 'sun', 'hol'], open: '09:00', close: '17:00', lastEntry: '16:30' }]
    },
    kids: { level: 'ok' },
    routes: [
      R('sannomiya', P_SANNOMIYA, [SANYO_TSUKIMIYAMA, WALK(10, N('月見山駅', 'Tsukimiyama Sta.'), N('須磨離宮公園 正門', 'Suma Rikyu Park main gate'))]),
      R('shinkobe', P_SHINKOBE, [SUBWAY_SHIN_SAN, WALK(5, P_SANNOMIYA, SANYO_TSUKIMIYAMA.from, true), SANYO_TSUKIMIYAMA, WALK(10, N('月見山駅', 'Tsukimiyama Sta.'), N('須磨離宮公園 正門', 'Suma Rikyu Park main gate'))]),
      R('tsukimiyama', N('月見山駅', 'Tsukimiyama Sta.'), [WALK(10, N('月見山駅', 'Tsukimiyama Sta.'), N('須磨離宮公園 正門', 'Suma Rikyu Park main gate'))])
    ],
    hotels: ['suma-seaworld', 'tokyu-rei'],
    places: ['garden-partage', 'seto-harbor'],
    foods: [{ name: N('明石の鯛', 'Akashi sea bream', '아카시 도미', '明石鯛魚'), desc: N('明石海峡の速い潮で育つ鯛。', 'Sea bream raised in the fast currents of the Akashi Strait.', '아카시 해협의 빠른 조류에서 자란 도미.', '在明石海峽湍急潮流中成長的鯛魚。') }],
    warnings: [
      N('木曜休園（祝日は開園）、12/29〜1/3 休み。ペット不可、ゴミ箱なし、全園禁煙。', 'Closed Thursdays (open on holidays) and Dec 29–Jan 3. No pets, no trash bins, no smoking anywhere in the park.', '목요일 휴원 (공휴일은 개원), 12/29~1/3 휴원. 반려동물 불가, 쓰레기통 없음, 전 구역 금연.', '週四休園（逢假日開園）、12/29～1/3休園。寵物不可入園、沒有垃圾桶、全園禁菸。'),
      N('JR・山陽の須磨駅から市バス75系統（約6分）でも行けます。', 'You can also take city bus route 75 (about 6 min) from JR or Sanyo Suma Sta.', 'JR·산요 스마역에서 시버스 75계통 (약 6분)으로도 갈 수 있습니다.', '也可從JR或山陽須磨站搭市巴士75系統（約6分鐘）。'),
      N('2027年5月1日に開園60周年。', 'The park turns 60 on May 1, 2027.', '2027년 5월 1일 개원 60주년.', '2027年5月1日開園60週年。')
    ],
    sources: [
      { label: '須磨離宮公園 バラ園', url: 'https://www.kobe-park.or.jp/rikyu/about/rose/' },
      { label: '須磨離宮公園 利用案内', url: 'https://www.kobe-park.or.jp/rikyu/summary/' },
      { label: '須磨離宮公園 電車・バスでのアクセス', url: 'https://www.kobe-park.or.jp/rikyu/access/train-bus/' }
    ]
  }
);
