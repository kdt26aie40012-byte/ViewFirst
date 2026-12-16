// 装備AI のデータ：景色ごとの装備の表（全国版101か所＋神戸版12か所）と、服装・持ち物・注意の文言（4言語）
//
// 考え方は資料「日本の気候・登山環境に応じた服装、防寒装備、熱中症対策 調査資料」（2026-12-14）による。
//   ・気温別の服装の目安（街歩き）… 3章の表
//   ・雪国の服装と追加装備 … 4章
//   ・登山のレイヤリングと基本装備 … 5章（雪山は通常の登山と別扱い）
//   ・熱中症 … 6章（WBGT は推測しない。環境省のサイトで確かめるよう案内する）
//   ・判定の優先順位 … 8.2（危険 → 暑さ → 濡れ・風 → 気温 → 活動 → 環境 → 予備）
//
// 行先（景色）の判別は AI の推測ではなく、この表で決める（公開中の景色はすべて人が確認して登録した）。
// 景色を増やしたら、GEAR_SPOTS にも必ず1行足す（足さないと装備の欄に「未登録」と出る）。
(function () {
  function T(ja, en, ko, zh) { return { ja: ja, en: en, ko: ko, zh: zh }; }

  // ---------- 景色ごとの装備の表 ----------
  // e: 見る場所の標高の目安（m。地形図などからのおおよその値。気温の計算には使わず、服装を暖かくする段階だけに使う）
  // w: 足元 flat（平らな道）/ slope（坂・石段が多い）/ trail（未舗装の遊歩道・山道・砂地）/ hike（登山道を歩く）
  // f: 環境 sea（海辺）lake（湖畔）river（川・滝・渓谷）summit（山上・高台で風を受ける）ropeway（ロープウェー・ケーブル等で上る）
  //         dark（明かりのない道を暗い時間に歩く）noshade（日陰がない）snowfield（雪の上を歩く）volcano（火山ガス・熱湯）
  //         ash（火山灰）bear（クマ）onsen（温泉）shoesoff（靴を脱いで上がる）wet（雨がとても多い）
//         climb（山や長い石段を歩いて登る。子ども連れに「大変」の注意を出す）
  // s: 雪や路面の凍結が起きやすい月
  function S(e, w, f, s) { return { e: e, w: w, f: f ? f.split(' ') : [], s: s || [] }; }
  var HOK = [11, 12, 1, 2, 3, 4], WIN = [12, 1, 2, 3], MID = [12, 1, 2], COLD = [1, 2];

  var GEAR_SPOTS = {
    // 北海道
    'aoiike': S(500, 'flat', 'lake', HOK),
    'furano-lavender': S(200, 'flat', 'noshade'),
    'otaru-canal': S(5, 'flat', 'sea', WIN),
    'mashu': S(550, 'flat', 'summit lake', HOK),
    'shiretoko-goko': S(250, 'trail', 'lake bear', HOK),
    'hakodate-night': S(334, 'flat', 'summit ropeway sea', WIN),
    'shikisai-no-oka': S(300, 'flat', 'noshade', HOK),
    'toya': S(90, 'flat', 'lake onsen', WIN),
    'noboribetsu': S(200, 'slope', 'volcano onsen', WIN),
    'tomamu-unkai': S(1088, 'flat', 'summit ropeway', HOK),
    'sapporo-snow-festival': S(20, 'flat', '', WIN),
    'shikotsu-hyoto': S(250, 'flat', 'lake', WIN),
    // 東北
    'ginzan-onsen': S(400, 'flat', 'onsen river', WIN),
    'oirase': S(400, 'trail', 'river bear', [12, 1, 2, 3, 4]),
    'zao-juhyo': S(1661, 'flat', 'summit ropeway snowfield', WIN),
    'matsushima': S(50, 'slope', 'sea', COLD),
    'kakunodate': S(50, 'flat', 'river', WIN),
    'hirosaki-sakura': S(50, 'flat', '', WIN),
    'yamadera': S(400, 'slope', 'climb', WIN),
    'goshikinuma': S(800, 'trail', 'lake bear', [12, 1, 2, 3, 4]),
    'chusonji': S(130, 'slope', '', WIN),
    'nyuto-onsen': S(600, 'flat', 'onsen', [12, 1, 2, 3, 4]),
    'ouchi-juku-snow': S(650, 'slope', '', WIN),
    'yokote-kamakura': S(60, 'flat', '', WIN),
    // 関東
    'hitachi-nemophila': S(30, 'flat', 'noshade'),
    'nikko-toshogu': S(640, 'slope', '', WIN),
    'hakone-ashi': S(725, 'flat', 'lake', COLD),
    'kamakura-daibutsu': S(20, 'flat', ''),
    'sensoji': S(5, 'flat', ''),
    'takao': S(599, 'trail', 'summit ropeway climb', COLD),
    'kawagoe': S(20, 'flat', ''),
    'ashikaga-wisteria': S(30, 'flat', ''),
    'kegon-falls': S(1260, 'flat', 'river', [12, 1, 2, 3, 4]),
    'kusatsu': S(1200, 'flat', 'onsen volcano', WIN),
    'yokohama-minatomirai': S(5, 'flat', 'sea'),
    'hitsujiyama-shibazakura': S(300, 'slope', 'noshade', COLD),
    'ikaho-ishidan': S(700, 'slope', 'onsen', WIN),
    'yunishigawa-kamakura': S(700, 'flat', 'onsen river', WIN),
    // 中部
    'chureito': S(850, 'slope', 'dark climb', WIN),
    'shirakawago': S(550, 'slope', '', WIN),
    'kamikochi': S(1500, 'trail', 'river bear', [4, 5, 11]),
    'tateyama-snow-wall': S(2450, 'flat', 'summit snowfield', [4, 5, 6, 10, 11]),
    'kenrokuen': S(50, 'flat', '', MID),
    'matsumoto-castle': S(590, 'flat', 'shoesoff', MID),
    'snow-monkeys': S(850, 'trail', 'onsen', WIN),
    'takayama': S(570, 'flat', '', WIN),
    'kawaguchiko': S(830, 'flat', 'lake', MID),
    'miho-matsubara': S(5, 'flat', 'sea'),
    'gokayama-ainokura': S(420, 'slope', '', WIN),
    'shibu-onsen': S(700, 'flat', 'onsen', WIN),
    'kawazu-sakura': S(10, 'flat', 'river'),
    // 近畿
    'takeda': S(300, 'trail', 'summit dark climb', MID),
    'amarube': S(40, 'flat', 'sea', COLD),
    'kinosaki': S(20, 'flat', 'onsen', MID),
    'tonomine': S(850, 'trail', 'summit dark noshade', WIN),
    'izushi': S(20, 'flat', '', MID),
    'genbudo': S(10, 'flat', '', COLD),
    'kikuseidai': S(690, 'flat', 'summit ropeway', COLD),
    'meriken': S(5, 'flat', 'sea'),
    'nunobiki': S(150, 'trail', 'river climb'),
    'kitano': S(70, 'slope', ''),
    'arima': S(360, 'slope', 'onsen', COLD),
    'dotonbori-night': S(5, 'flat', ''),
    'yoshino-sakura': S(600, 'slope', 'climb'),
    'fushimi-inari': S(50, 'trail', ''),   // 景色の千本鳥居はふもと近くで歩きやすい（山頂まで登る注意は景色の kids.note にある）。2026-12-16 climb を外した
    'arashiyama': S(40, 'flat', ''),
    // 中国
    'itsukushima': S(5, 'flat', 'sea'),
    'tottori-dunes': S(47, 'trail', 'sea noshade', COLD),
    'motonosumi': S(20, 'flat', 'sea'),
    'kurashiki': S(5, 'flat', ''),
    'korakuen': S(5, 'flat', ''),
    'izumo-taisha': S(10, 'flat', '', COLD),
    'adachi-garden': S(50, 'flat', '', COLD),
    'akiyoshidai': S(240, 'trail', 'summit noshade', COLD),
    'kintaikyo': S(10, 'flat', 'river'),
    'bitchu-matsuyama': S(450, 'flat', 'summit dark', MID),
    'sera-kogen-flowers': S(500, 'flat', 'noshade'),
    'hinoyama-kanmon-night': S(268, 'flat', 'summit sea'),
    // 四国
    'naruto': S(45, 'flat', 'sea'),
    'iya-kazurabashi': S(300, 'flat', 'river', MID),
    'chichibugahama': S(0, 'flat', 'sea noshade'),
    'dogo-onsen': S(30, 'flat', 'onsen'),
    'shimanami': S(307, 'slope', 'summit sea'),
    'katsurahama': S(5, 'flat', 'sea'),
    'shimanto': S(20, 'flat', 'river'),
    'ritsurin': S(10, 'flat', ''),
    'naoshima': S(5, 'flat', 'sea noshade'),
    'kotohira': S(250, 'slope', 'climb'),
    'shiudeyama': S(340, 'slope', 'summit sea'),   // 山頂の駐車場まで車・乗り合いタクシーで行ける（歩いて登るのは選べる道の1つ）。2026-12-16 climb を外した
    // 九州・沖縄
    'takachiho': S(250, 'trail', 'river', COLD),
    'daikanbo': S(935, 'flat', 'summit dark', WIN),
    'kinrinko': S(450, 'flat', 'lake onsen', COLD),
    'kabira': S(30, 'flat', 'sea noshade'),
    'beppu-jigoku': S(200, 'flat', 'volcano onsen'),
    'inasayama': S(333, 'flat', 'summit ropeway'),
    'yakushima': S(900, 'hike', 'river wet climb', COLD),
    'sakurajima': S(107, 'flat', 'ash'),
    'dazaifu': S(40, 'flat', ''),
    'kouri-bridge': S(5, 'flat', 'sea noshade'),
    'sarakurayama': S(622, 'flat', 'summit ropeway', COLD),
    'kurokawa-onsen': S(700, 'flat', 'onsen river', WIN),
    // 神戸版（kobe/）
    'kobe-maya': S(690, 'flat', 'summit ropeway', COLD),
    'kobe-rokko': S(880, 'flat', 'summit ropeway', WIN),
    'kobe-arima': S(360, 'slope', 'onsen', COLD),
    'kobe-nunobiki-herb': S(400, 'slope', 'summit ropeway'),
    'kobe-nunobiki-falls': S(150, 'trail', 'river climb'),
    'kobe-kitano': S(70, 'slope', ''),
    'kobe-meriken': S(5, 'flat', 'sea'),
    'kobe-harborland': S(5, 'flat', 'sea'),
    'kobe-nankinmachi': S(5, 'flat', ''),
    'kobe-sumaura': S(240, 'flat', 'summit ropeway sea'),
    'kobe-maiko': S(5, 'flat', 'sea'),
    'kobe-suma-rikyu': S(50, 'slope', '')
  };

  // 神戸版だけの、天気と結びつけた景色ごとの注意（kobe/js/data.js の注意書きと公式情報に合わせる）
  // when: wind（風が強い予報）/ rain（雨）/ thunder（雷）/ cold（雪・凍結の時期か、寒い服装の段階）/ heat（暑い）/ always
  var KOBE_NOTES = {
    'kobe-maya': [
      { when: 'wind thunder', text: T('まやビューライン（ケーブル・ロープウェー）は強風で運休します。上る前に運行を確かめ、下りの最終便を逃さないでください。', 'The Maya View Line (cable car and ropeway) stops in strong wind. Check it is running before you go up, and do not miss the last ride down.', '마야 뷰 라인(케이블카·로프웨이)은 강풍 시 운휴합니다. 올라가기 전에 운행을 확인하고 하행 막차를 놓치지 마세요.', '摩耶View Line（纜車・空中纜車）遇強風會停駛。上山前請確認營運狀況，別錯過下山末班。') },
      { when: 'always', text: T('掬星台は夜、風をさえぎるものが少なく、街なかよりかなり冷えます。', 'Kikuseidai has little shelter from the wind at night and is much colder than the city.', '기쿠세이다이는 밤에 바람을 막아 줄 것이 적어 시내보다 훨씬 춥습니다.', '掬星台夜晚幾乎沒有擋風之處，比市區冷得多。') }
    ],
    'kobe-rokko': [
      { when: 'cold', text: T('冬は六甲枝垂れのウッドデッキや山上の道が凍ることがあります。滑りにくい靴で歩いてください。', 'In winter the wooden deck at Rokko Shidare and paths on the mountain can freeze. Wear shoes with good grip.', '겨울에는 롯코 시다레의 나무 데크와 산 위의 길이 얼 수 있습니다. 미끄럽지 않은 신발을 신으세요.', '冬季六甲枝垂的木棧道與山上道路可能結冰，請穿防滑的鞋。') },
      { when: 'wind snow', text: T('六甲ケーブル・山上バスは強風や積雪で運休・遅れることがあります。帰りの便を早めに確かめてください。', 'The Rokko Cable Car and mountain bus can stop or run late in strong wind or snow. Check your ride back early.', '롯코 케이블카·산조 버스는 강풍이나 적설로 운휴·지연될 수 있습니다. 돌아오는 편을 일찍 확인하세요.', '六甲纜車與山上巴士可能因強風或積雪停駛、延誤，請提早確認回程班次。') }
    ],
    'kobe-arima': [
      { when: 'cold', text: T('湯上がりに外の坂道を歩くと湯冷めしやすいです。上着をすぐ着られるようにしておきましょう。', 'Walking the outdoor slopes after a bath chills you quickly. Keep a jacket handy.', '목욕 후 바깥 비탈길을 걸으면 쉽게 몸이 식습니다. 겉옷을 바로 입을 수 있게 준비하세요.', '泡完湯走在戶外坡道容易著涼，外套請放在隨手可穿的地方。') },
      { when: 'always', text: T('金泉は成分が濃く熱めです。入浴の前後に水分をとりましょう。', 'The “gold” spring water is strong and hot. Drink water before and after bathing.', '금천은 성분이 진하고 뜨거운 편입니다. 입욕 전후로 수분을 섭취하세요.', '金泉成分濃且偏熱，泡湯前後請補充水分。') }
    ],
    'kobe-nunobiki-herb': [
      { when: 'wind thunder', text: T('布引ハーブ園のロープウェイは強風や雷で止まります。乗る前に運行を確かめてください。', 'The Nunobiki Herb Gardens ropeway stops in strong wind or thunder. Check it is running before you ride.', '누노비키 허브원 로프웨이는 강풍이나 천둥 시 멈춥니다. 타기 전에 운행을 확인하세요.', '布引香草園空中纜車遇強風或打雷會停駛，搭乘前請確認營運狀況。') }
    ],
    'kobe-nunobiki-falls': [
      { when: 'rain', text: T('雨の日や雨の後は、滝までの石段がとても滑りやすくなります。', 'On rainy days and after rain, the stone steps to the falls become very slippery.', '비 오는 날이나 비가 온 뒤에는 폭포까지의 돌계단이 매우 미끄러워집니다.', '雨天或雨後，通往瀑布的石階會非常濕滑。') }
    ],
    'kobe-meriken': [
      { when: 'rain wind', text: T('ポートタワーの屋上デッキは雨・強風のとき予告なく閉まります。屋上デッキには傘を持ち込めないので、雨なら上着はレインコートが便利です。', 'The Port Tower rooftop deck closes without notice in rain or strong wind. Umbrellas are not allowed on the deck, so a raincoat is handier on rainy days.', '포트 타워 옥상 데크는 비·강풍 시 예고 없이 닫힙니다. 옥상 데크에는 우산을 가지고 갈 수 없으니 비 오는 날에는 우비가 편리합니다.', '神戶塔頂樓甲板遇雨或強風會無預警關閉。甲板禁止攜帶雨傘，雨天穿雨衣較方便。') }
    ],
    'kobe-harborland': [
      { when: 'always', text: T('海沿いのデッキは、夕方から海風で冷えます。', 'The waterfront decks get chilly in the sea breeze from evening.', '바닷가 데크는 저녁부터 바닷바람으로 쌀쌀해집니다.', '海邊的露台從傍晚起會因海風而變冷。') }
    ],
    'kobe-maiko': [
      { when: 'always', text: T('橋のたもとの海沿いは、夜風が冷たくなります。上着を一枚多めに。', 'By the bridge on the shore, the night wind turns cold. Bring an extra layer.', '다리 근처 해안은 밤바람이 차가워집니다. 겉옷을 한 벌 더 챙기세요.', '橋邊海岸的夜風會變冷，請多帶一件外套。') }
    ],
    'kobe-sumaura': [
      { when: 'wind thunder', text: T('須磨浦山上遊園のロープウェイやカーレーターは、強風などで止まることがあります。', 'The Sumaura ropeway and “carelator” can stop in strong wind and other bad weather.', '스마우라 산조 유원의 로프웨이와 카레이터는 강풍 등으로 멈출 수 있습니다.', '須磨浦山上遊園的空中纜車與Carelator可能因強風等原因停駛。') },
      { when: 'always', text: T('回転展望閣のある山上は、海からの風が強く、街なかより冷えます。', 'The hilltop with the Revolving Observatory is windy from the sea and colder than the city.', '회전 전망각이 있는 산 위는 바닷바람이 강해 시내보다 춥습니다.', '旋轉展望閣所在的山上海風強，比市區冷。') }
    ]
  };

  // ---------- 気温の段階（調査資料 3章の表） ----------
  // 0: 30℃以上 / 1: 25〜30 / 2: 20〜25 / 3: 15〜20 / 4: 10〜15 / 5: 5〜10 / 6: 0〜5 / 7: 0℃未満
  var BANDS = [
    { min: 30, base: 'b_tee', mid: null, outer: 'o_sun', bottom: 'p_air', acc: ['a_hat', 'a_parasol'] },
    { min: 25, base: 'b_tee_long', mid: null, outer: null, bottom: 'p_air', acc: ['a_hat'] },
    { min: 20, base: 'b_shirt', mid: null, outer: 'o_carry', bottom: 'p_long', acc: [] },
    { min: 15, base: 'b_long', mid: 'm_cardigan', outer: 'o_light', bottom: 'p_long', acc: [] },
    { min: 10, base: 'b_long', mid: 'm_sweater', outer: 'o_jacket', bottom: 'p_long', acc: ['a_scarf'] },
    { min: 5, base: 'b_thermal', mid: 'm_knit', outer: 'o_coat', bottom: 'p_long', acc: ['a_gloves', 'a_beanie'] },
    { min: 0, base: 'b_thermal', mid: 'm_thick', outer: 'o_thick', bottom: 'p_warm', acc: ['a_gloves', 'a_beanie', 'a_scarf'] },
    { min: -99, base: 'b_thermal', mid: 'm_down', outer: 'o_winter', bottom: 'p_warm_wind', acc: ['a_gloves', 'a_beanie', 'a_scarf', 'a_socks'] }
  ];

  // ---------- 文言 ----------
  var TEXT = {
    // 服装（肌着）
    b_tee: T('通気性がよく乾きやすい半袖', 'Breathable, quick-drying short sleeves', '통기성 좋고 빨리 마르는 반소매', '透氣、快乾的短袖'),
    b_tee_long: T('半袖か薄手の長袖', 'Short sleeves or a thin long-sleeve top', '반소매 또는 얇은 긴소매', '短袖或薄長袖'),
    b_shirt: T('長袖シャツ', 'Long-sleeve shirt', '긴소매 셔츠', '長袖襯衫'),
    b_long: T('長袖', 'Long sleeves', '긴소매', '長袖'),
    b_thermal: T('保温インナー', 'Thermal base layer', '보온 내의', '保暖內衣'),
    b_dry: T('汗が乾きやすい化繊かウールの肌着（綿は避ける）', 'Quick-drying synthetic or wool base layer (avoid cotton)', '땀이 잘 마르는 화학섬유나 울 내의 (면은 피하기)', '易排汗的化纖或羊毛內衣（避免棉質）'),
    // 中間着
    m_cardigan: T('カーディガンか薄手のフリース', 'Cardigan or light fleece', '카디건이나 얇은 플리스', '開襟衫或薄刷毛衣'),
    m_sweater: T('セーターかフリース', 'Sweater or fleece', '스웨터나 플리스', '毛衣或刷毛衣'),
    m_knit: T('ニットかフリース', 'Knit sweater or fleece', '니트나 플리스', '針織衫或刷毛衣'),
    m_thick: T('厚手のフリースかニット', 'Thick fleece or knit', '두꺼운 플리스나 니트', '厚刷毛衣或針織衫'),
    m_down: T('厚手のフリース・中綿・ダウン', 'Thick fleece, insulated or down layer', '두꺼운 플리스·솜·다운', '厚刷毛衣、鋪棉或羽絨'),
    // 外側
    o_sun: T('日よけの薄い羽織り（あると便利）', 'A thin layer for sun (handy)', '햇빛 가리는 얇은 겉옷 (있으면 편리)', '防曬薄外套（有更方便）'),
    o_carry: T('薄手の上着を持ち歩く', 'Carry a light jacket', '얇은 겉옷을 챙기기', '隨身帶件薄外套'),
    o_light: T('薄手のジャケット', 'Light jacket', '얇은 재킷', '薄夾克'),
    o_jacket: T('ジャケット', 'Jacket', '재킷', '夾克'),
    o_coat: T('冬用のコート', 'Winter coat', '겨울용 코트', '冬季大衣'),
    o_thick: T('風を通さない厚手のコート', 'Thick, windproof coat', '바람이 통하지 않는 두꺼운 코트', '防風的厚大衣'),
    o_winter: T('冬用の防寒着（風と水を通さないもの）', 'Winter jacket that is windproof and waterproof', '바람과 물이 통하지 않는 겨울용 방한복', '防風防水的冬季禦寒外套'),
    o_shell: T('防水透湿のレインウェア（上着として着る）', 'Waterproof, breathable rain jacket (worn as the outer layer)', '방수 투습 레인웨어 (겉옷으로 착용)', '防水透氣雨衣（當外套穿）'),
    // 下半身
    p_air: T('通気性のよいパンツ', 'Breathable trousers', '통기성 좋은 바지', '透氣的長褲'),
    p_long: T('長ズボン', 'Long trousers', '긴바지', '長褲'),
    p_warm: T('保温性のあるパンツ', 'Warm trousers', '보온성 있는 바지', '保暖長褲'),
    p_warm_wind: T('保温性があり風を通さないパンツ', 'Warm, windproof trousers', '보온성 있고 바람이 통하지 않는 바지', '保暖防風的長褲'),
    p_hike: T('動きやすく乾きやすい長ズボン', 'Stretchy, quick-drying long trousers', '움직이기 편하고 빨리 마르는 긴바지', '好活動、快乾的長褲'),
    // 靴
    s_walk: T('歩きやすい靴', 'Comfortable walking shoes', '걷기 편한 신발', '好走的鞋'),
    s_grip: T('滑りにくく歩きやすい靴', 'Comfortable shoes with good grip', '미끄럽지 않고 걷기 편한 신발', '防滑好走的鞋'),
    s_hiking: T('登山靴', 'Hiking boots', '등산화', '登山鞋'),
    s_winter: T('滑りにくい冬用の靴（防水）', 'Waterproof winter shoes with good grip', '미끄럽지 않은 겨울용 신발 (방수)', '防滑防水的冬季鞋'),
    s_warm: T('保温性のある靴', 'Warm shoes', '보온성 있는 신발', '保暖的鞋'),
    s_off: T('脱ぎはきしやすい靴', 'Shoes that slip on and off easily', '신고 벗기 쉬운 신발', '方便穿脫的鞋'),
    // 小物
    a_hat: T('つばのある帽子', 'Wide-brimmed hat', '챙 있는 모자', '有帽簷的帽子'),
    a_parasol: T('日傘', 'Sun umbrella', '양산', '陽傘'),
    a_gloves: T('手袋', 'Gloves', '장갑', '手套'),
    a_beanie: T('耳まで隠れる帽子', 'Hat that covers your ears', '귀까지 덮는 모자', '能蓋住耳朵的帽子'),
    a_scarf: T('マフラーかネックウォーマー', 'Scarf or neck warmer', '목도리나 넥워머', '圍巾或脖圍'),
    a_socks: T('厚手の靴下', 'Thick socks', '두꺼운 양말', '厚襪子'),
    a_sunglasses: T('サングラス', 'Sunglasses', '선글라스', '太陽眼鏡'),

    // 持ち物
    g_umbrella: T('傘', 'Umbrella', '우산', '雨傘'),
    g_folding: T('折りたたみ傘', 'Folding umbrella', '접이식 우산', '折疊傘'),
    g_rainwear: T('レインウェア（上下）', 'Rain jacket and rain trousers', '레인웨어 (상하)', '雨衣（上下兩件）'),
    g_raincoat: T('レインコート', 'Raincoat', '우비', '雨衣'),
    g_change: T('濡れたときの着替え', 'Change of clothes in case you get wet', '젖었을 때 갈아입을 옷', '淋濕時的替換衣物'),
    g_spare: T('替えの靴下・手袋', 'Spare socks and gloves', '여분의 양말·장갑', '備用襪子與手套'),
    g_wetbag: T('濡れた衣類を入れる袋', 'Bag for wet clothes', '젖은 옷을 넣을 봉투', '裝濕衣物的袋子'),
    g_kairo: T('使い捨てカイロ（肌に直接貼らない）', 'Disposable heat packs (not directly on skin)', '일회용 핫팩 (피부에 직접 붙이지 않기)', '暖暖包（不要直接貼在皮膚上）'),
    g_cleats: T('靴に付ける滑り止め', 'Slip-on ice grips for your shoes', '신발에 끼우는 미끄럼 방지구', '鞋用防滑冰爪'),
    g_water: T('飲み物', 'Drinking water', '마실 물', '飲用水'),
    g_water_more: T('多めの飲み物', 'Plenty of drinking water', '넉넉한 마실 물', '充足的飲用水'),
    g_salt: T('塩分（塩あめ・経口補水液など）', 'Salt (salt candy, oral rehydration drink, etc.)', '염분 (소금 사탕·경구 수분 보충액 등)', '鹽分（鹽糖、口服補水液等）'),
    g_sunscreen: T('日焼け止め', 'Sunscreen', '선크림', '防曬乳'),
    g_cooling: T('冷感タオルなどの冷やすもの', 'Cooling towel or similar', '쿨링 타월 등 열을 식히는 물건', '涼感毛巾等降溫用品'),
    g_towel: T('タオル', 'Towel', '수건', '毛巾'),
    g_light: T('ライト（ヘッドランプ）と予備電池', 'Headlamp and spare batteries', '헤드램프와 여분 배터리', '頭燈與備用電池'),
    g_battery: T('モバイルバッテリー', 'Power bank', '보조 배터리', '行動電源'),
    g_restlayer: T('休憩のときにすぐ羽織れる防寒着', 'Warm layer you can put on quickly when you stop', '쉴 때 바로 걸칠 수 있는 방한복', '休息時能馬上披上的保暖衣物'),
    g_windbreaker: T('風を通さない上着', 'Windproof jacket', '바람이 통하지 않는 겉옷', '防風外套'),
    g_map: T('地図とコンパス（スマホの地図だけに頼らない）', 'Map and compass (do not rely on your phone alone)', '지도와 나침반 (스마트폰 지도에만 의지하지 않기)', '地圖與指南針（不要只依賴手機地圖）'),
    g_food: T('行動食・非常食', 'Trail snacks and emergency food', '행동식·비상식', '行動糧與緊急糧食'),
    g_firstaid: T('救急用品・常備薬', 'First-aid kit and your usual medicine', '구급용품·상비약', '急救用品與常備藥'),
    g_plan: T('登山計画と下山予定時刻を決め、登山届を出す', 'Make a route plan with a return time and submit a hiking plan', '등산 계획과 하산 예정 시각을 정하고 등산 신고서 제출', '擬定登山計畫與下山預定時間，並提交登山申請書'),
    g_contact: T('緊急時の連絡手段（充電した携帯電話など）', 'A way to call for help (a charged phone, etc.)', '비상시 연락 수단 (충전된 휴대폰 등)', '緊急聯絡方式（充好電的手機等）'),
    g_bell: T('クマよけの鈴', 'Bear bell', '곰 퇴치 방울', '防熊鈴'),
    g_mask: T('マスク', 'Face mask', '마스크', '口罩'),
    g_glasses: T('メガネかゴーグル（灰が目に入るのを防ぐ）', 'Glasses or goggles (keep ash out of your eyes)', '안경이나 고글 (재가 눈에 들어가지 않게)', '眼鏡或護目鏡（防止火山灰進入眼睛）'),
    g_insect: T('虫よけ', 'Insect repellent', '벌레 퇴치제', '防蚊液'),

    // 注意（順番は判定の優先順位どおり）
    n_thunder: T('雷の予報です。山の上・海辺・開けた場所の予定は、延期や中止も考えてください。雷が聞こえたら、すぐ建物や車の中へ。', 'Thunder is forecast. Consider postponing or cancelling plans on mountains, beaches or open ground. If you hear thunder, get inside a building or car at once.', '천둥 예보가 있습니다. 산 위·해변·탁 트인 곳의 일정은 연기나 취소도 고려하세요. 천둥이 들리면 바로 건물이나 차 안으로.', '預報有雷。山上、海邊或空曠處的行程請考慮延期或取消。聽到雷聲請立刻進入建築物或車內。'),
    n_alerts: T('出発前に、気象庁の警報・注意報を確かめてください。警報が出ているときは、服装より安全を優先し、予定を見直してください。', 'Before you leave, check the warnings and advisories from the Japan Meteorological Agency. If a warning is in effect, put safety before clothing and rethink your plan.', '출발 전에 기상청(일본)의 경보·주의보를 확인하세요. 경보가 발령되면 옷차림보다 안전을 우선해 일정을 다시 검토하세요.', '出發前請確認日本氣象廳的警報與注意報。發布警報時，請以安全優先，重新考慮行程。'),
    n_heat_strong: T('とても暑い予報です。日中の屋外の活動は控えめにし、涼しい場所でこまめに休んでください。', 'Very hot weather is forecast. Keep outdoor activity light in the daytime and rest often somewhere cool.', '매우 더운 예보입니다. 낮 시간 야외 활동은 줄이고 시원한 곳에서 자주 쉬세요.', '預報非常炎熱。白天請減少戶外活動，並經常在涼爽處休息。'),
    n_heat: T('のどが渇く前に水分をとり、汗をたくさんかいたら塩分も。日陰や冷房のある場所で休みましょう。', 'Drink before you feel thirsty, and take salt if you sweat a lot. Rest in the shade or somewhere air-conditioned.', '목마르기 전에 수분을 섭취하고, 땀을 많이 흘리면 염분도. 그늘이나 냉방이 되는 곳에서 쉬세요.', '口渴前就補充水分，大量流汗時也要補充鹽分。請在陰涼或有冷氣的地方休息。'),
    n_heat_help: T('めまい・吐き気などがあれば、すぐ活動をやめて涼しい所へ。首・わきの下・足の付け根を冷やします。意識がおかしい、自分で飲めないときは迷わず119番へ。', 'If you feel dizzy or sick, stop at once and get somewhere cool. Cool the neck, armpits and groin. If someone is confused or cannot drink by themselves, call 119 right away.', '어지럼증·메스꺼움이 있으면 바로 활동을 멈추고 시원한 곳으로. 목·겨드랑이·사타구니를 식히세요. 의식이 이상하거나 스스로 마실 수 없으면 바로 119에 전화하세요.', '若感到頭暈、噁心，請立刻停止活動並移到涼爽處，冷敷頸部、腋下與鼠蹊部。意識不清或無法自行喝水時，請立刻撥打119。'),
    n_wbgt: T('暑さの危険度は気温だけでは分かりません。環境省の「熱中症予防情報サイト」で、暑さ指数（WBGT）と熱中症警戒アラートを確かめてください（このアプリでは暑さ指数を推測しません）。', 'Temperature alone does not tell you the heat risk. Check the heat index (WBGT) and heatstroke alerts on the Ministry of the Environment’s heatstroke site. (This app does not estimate WBGT.)', '더위의 위험도는 기온만으로는 알 수 없습니다. 환경성 \'열사병 예방 정보 사이트\'에서 더위 지수(WBGT)와 열사병 경계 알림을 확인하세요 (이 앱은 더위 지수를 추측하지 않습니다).', '光看氣溫無法判斷炎熱的危險程度。請在環境省「中暑預防資訊網站」確認暑熱指數（WBGT）與中暑警戒警報（本App不推測暑熱指數）。'),
    n_wet: T('雨や汗で服が濡れると、体温を一気に奪われます。濡れたら早めに着替えてください。', 'Clothes soaked by rain or sweat drain your body heat fast. Change into dry clothes early.', '비나 땀으로 옷이 젖으면 체온을 급격히 빼앗깁니다. 젖으면 빨리 갈아입으세요.', '衣服被雨或汗弄濕會迅速帶走體溫，濕了請盡早更換。'),
    n_river: T('大雨のあとは川や滝の水が急に増えます。河原や水辺に下りないでください。', 'After heavy rain, rivers and falls rise suddenly. Stay away from riverbanks and the water’s edge.', '큰비가 온 뒤에는 강과 폭포의 물이 갑자기 불어납니다. 강가나 물가로 내려가지 마세요.', '大雨過後河川與瀑布水量會突然上升，請勿走到河灘或水邊。'),
    n_wind: T('風が強い予報です。体感温度が大きく下がるので、気温だけで服を決めず、風を通さない上着を足してください。', 'Strong wind is forecast. It feels much colder than the temperature, so add a windproof layer.', '바람이 강한 예보입니다. 체감 온도가 크게 내려가니 기온만 보고 옷을 정하지 말고 바람막이를 더하세요.', '預報有強風，體感溫度會大幅下降，請別只看氣溫穿衣，加一件防風外套。'),
    n_ropeway: T('ロープウェー・ケーブルカーは、強風や雷で止まることがあります。乗る前に運行を確かめ、下りの最終便を逃さないでください。', 'Ropeways and cable cars can stop in strong wind or thunder. Check they are running before you go up, and do not miss the last ride down.', '로프웨이·케이블카는 강풍이나 천둥으로 멈출 수 있습니다. 타기 전에 운행을 확인하고 하행 막차를 놓치지 마세요.', '空中纜車與纜車可能因強風或打雷停駛。搭乘前請確認營運狀況，別錯過下山末班。'),
    n_elev: T('見る場所は標高約{e}mです。ふもとの街より気温が低いので、服装を{n}段階暖かくしています。', 'The viewpoint is about {e} m above sea level. It is colder than the town below, so the clothing here is {n} step(s) warmer.', '보는 장소는 해발 약 {e}m입니다. 아래 마을보다 기온이 낮아 옷차림을 {n}단계 따뜻하게 했습니다.', '觀景處海拔約{e}公尺，比山下城鎮冷，因此服裝已調暖{n}級。'),
    n_gust: T('見る時間帯に最大瞬間風速 約{g}m/s の予報です。傘は使いにくく、体感温度も大きく下がります。風を通さない上着を着て、ロープウェーなどの運行も確かめてください。', 'Gusts of about {g} m/s are forecast while you are there. Umbrellas are hard to use and it feels much colder. Wear a windproof layer and check that ropeways are running.', '보는 시간대에 최대 순간풍속 약 {g}m/s 예보입니다. 우산은 쓰기 어렵고 체감 온도도 크게 내려갑니다. 바람막이를 입고 로프웨이 등의 운행도 확인하세요.', '觀賞時段預報最大陣風約{g}公尺/秒，雨傘難以使用，體感溫度也會大幅下降。請穿防風外套，並確認空中纜車等是否營運。'),
    n_elev_om: T('見る場所（標高約{e}m）の予報で考えています。ふもとの街より寒いことが多いので、街の予報だけで服を決めないでください。', 'This uses the forecast for the viewpoint itself (about {e} m up). It is often colder than the town below, so do not dress by the town forecast alone.', '보는 장소(해발 약 {e}m)의 예보로 판단했습니다. 아래 마을보다 추운 경우가 많으니 마을 예보만 보고 옷을 정하지 마세요.', '以觀景處（海拔約{e}公尺）的預報判斷。通常比山下城鎮冷，請別只看城鎮的預報決定穿著。'),
    n_uv: T('紫外線が強い予報です（紫外線指数 最大{u}）。帽子・日焼け止め・サングラスで肌と目を守ってください。', 'Strong UV is forecast (UV index up to {u}). Protect your skin and eyes with a hat, sunscreen and sunglasses.', '자외선이 강한 예보입니다 (자외선 지수 최대 {u}). 모자·선크림·선글라스로 피부와 눈을 보호하세요.', '預報紫外線強烈（紫外線指數最高{u}），請用帽子、防曬乳與太陽眼鏡保護皮膚與眼睛。'),
    n_exposed: T('山の上や海辺は、風をさえぎるものがなく冷えやすい場所です。', 'Mountain tops and the seaside are exposed to the wind and get cold easily.', '산 위나 바닷가는 바람을 막아 줄 것이 없어 쉽게 추워지는 곳입니다.', '山頂與海邊沒有遮蔽，容易受風變冷。'),
    n_evening: T('日が暮れると気温が下がります。昼の服装のままにせず、羽織るものを持っていきましょう。', 'It gets colder after dark. Do not stay in daytime clothes; bring a layer.', '해가 지면 기온이 내려갑니다. 낮 옷차림 그대로 있지 말고 걸칠 것을 챙기세요.', '天黑後氣溫會下降，別只穿白天的衣服，請帶件外套。'),
    n_ice: T('雪や路面の凍結が起きやすい時期です。小さな歩幅で、靴の裏全体を地面につけて歩いてください。', 'Snow and icy paths are likely at this time of year. Take small steps and put your whole sole on the ground.', '눈이나 노면 결빙이 생기기 쉬운 시기입니다. 보폭을 작게 하고 신발 바닥 전체를 땅에 대고 걸으세요.', '這段時期容易下雪或路面結冰。請小步走，整個鞋底貼地行走。'),
    n_indoor: T('屋内は暖房で暑いことが多いので、脱ぎ着しやすい重ね着にしましょう。', 'Indoors is often hot with heating, so wear layers you can take off easily.', '실내는 난방으로 더운 경우가 많으니 벗고 입기 쉬운 겹쳐 입기를 하세요.', '室內常因暖氣而很熱，請採用方便穿脫的多層穿搭。'),
    n_frost: T('氷点下で風があると、指先や耳が凍傷になることがあります。肌を出さないようにしてください。', 'Below freezing with wind, fingers and ears can get frostbite. Keep your skin covered.', '영하에 바람까지 불면 손끝과 귀가 동상에 걸릴 수 있습니다. 피부를 드러내지 마세요.', '零下又有風時，手指與耳朵可能凍傷，請避免皮膚外露。'),
    n_hike: T('登山では汗をかきすぎないよう脱ぎ着して調整し、休む前に一枚羽織って汗冷えを防いでください。綿の肌着は乾きにくく、体を冷やします。', 'On a hike, adjust your layers so you do not sweat too much, and put on a layer before you rest to avoid getting chilled. Cotton stays wet and makes you cold.', '등산에서는 땀을 너무 흘리지 않도록 옷을 벗고 입으며 조절하고, 쉬기 전에 한 벌 걸쳐 땀으로 인한 체온 저하를 막으세요. 면 내의는 잘 마르지 않아 몸을 차게 합니다.', '登山時請穿脫衣物調整，避免大量流汗；休息前先披上一件，防止汗水讓身體變冷。棉質內衣不易乾，會使身體變冷。'),
    n_snow_mountain: T('雪の山は、ふつうの登山とは別の装備と技術が必要です。経験がなければ、経験者やガイドと一緒に行くか、計画を見直してください。', 'Snowy mountains need different gear and skills from ordinary hiking. Without experience, go with an experienced person or guide, or change your plan.', '눈 덮인 산은 일반 등산과 다른 장비와 기술이 필요합니다. 경험이 없다면 경험자나 가이드와 함께 가거나 계획을 다시 검토하세요.', '雪山需要與一般登山不同的裝備與技術。沒有經驗時，請與有經驗者或嚮導同行，或重新考慮計畫。'),
    n_trail: T('未舗装の道や石段を歩きます。雨の後は特に滑りやすくなります。', 'You will walk on unpaved paths or stone steps, which are especially slippery after rain.', '포장되지 않은 길이나 돌계단을 걷습니다. 비가 온 뒤에는 특히 미끄럽습니다.', '會走在未鋪裝的路或石階上，雨後特別濕滑。'),
    n_dark: T('暗い時間に、明かりの少ない道を歩きます。ライトを持ち、足元を照らして歩いてください。', 'You will walk a path with few lights in the dark. Bring a light and watch your step.', '어두운 시간에 불빛이 적은 길을 걷습니다. 라이트를 가지고 발밑을 비추며 걸으세요.', '會在天暗時走照明很少的路，請帶照明並照亮腳邊行走。'),
    n_bear: T('クマが出る地域です。鈴や話し声で音を出しながら歩き、現地の案内に従ってください。', 'Bears live here. Make noise with a bell or by talking as you walk, and follow local guidance.', '곰이 나오는 지역입니다. 방울이나 말소리로 소리를 내며 걷고 현지 안내를 따르세요.', '這裡有熊出沒，請用鈴鐺或說話聲發出聲音行走，並遵守當地指示。'),
    n_volcano: T('火山ガスや熱い湯気が出ています。決められた道から出ないでください。', 'Volcanic gas and hot steam are present. Stay on the marked paths.', '화산 가스와 뜨거운 증기가 나옵니다. 정해진 길에서 벗어나지 마세요.', '有火山氣體與高溫蒸氣，請勿離開規定的步道。'),
    n_ash: T('風向きによっては火山灰が降ります。マスクとメガネがあると安心です。', 'Volcanic ash may fall depending on the wind. A mask and glasses help.', '바람 방향에 따라 화산재가 내립니다. 마스크와 안경이 있으면 안심입니다.', '視風向可能會降火山灰，帶口罩與眼鏡比較安心。'),
    n_noshade: T('日陰がほとんどない場所です。帽子と日焼け止めを忘れずに。', 'There is almost no shade. Do not forget a hat and sunscreen.', '그늘이 거의 없는 곳입니다. 모자와 선크림을 잊지 마세요.', '幾乎沒有遮蔭的地方，別忘了帽子與防曬乳。'),
    n_snowfield: T('雪の照り返しで日焼けや目の痛み（雪目）が起きます。サングラスと日焼け止めを。', 'Glare off the snow causes sunburn and snow blindness. Wear sunglasses and sunscreen.', '눈의 반사로 햇볕 화상이나 설맹이 생깁니다. 선글라스와 선크림을 준비하세요.', '雪地反光會造成曬傷與雪盲，請戴太陽眼鏡並擦防曬乳。'),
    n_onsen: T('湯上がりは体が冷えやすいです。外を歩く前に、髪を乾かし上着を着てください。', 'You chill easily after a hot bath. Dry your hair and put on a jacket before walking outside.', '목욕 후에는 몸이 쉽게 식습니다. 밖을 걷기 전에 머리를 말리고 겉옷을 입으세요.', '泡完溫泉身體容易著涼。到戶外走動前請吹乾頭髮並穿上外套。'),
    n_shoesoff: T('靴を脱いで上がる場所があります。冬は床が冷えるので、靴下をはいていきましょう。', 'You take off your shoes inside. Floors are cold in winter, so wear socks.', '신발을 벗고 들어가는 곳이 있습니다. 겨울에는 바닥이 차가우니 양말을 신으세요.', '有需要脫鞋進入的地方，冬天地板冰冷，請穿襪子。'),
    n_wetland: T('雨がとても多い場所です。晴れの予報でも、雨具を必ず持っていきましょう。', 'It rains a lot here. Always bring rain gear, even if the forecast is sunny.', '비가 매우 많은 곳입니다. 맑은 예보라도 우비를 꼭 챙기세요.', '這裡雨量非常多，即使預報晴天也一定要帶雨具。'),
    n_kids: T('子どもは大人より暑さ・寒さの影響を受けやすいです。目安より少し慎重に服装を選び、こまめに様子を見てください。', 'Children feel heat and cold more than adults. Dress them a little more carefully than this guide and check on them often.', '아이는 어른보다 더위·추위의 영향을 받기 쉽습니다. 기준보다 조금 더 신중하게 옷을 고르고 자주 살펴보세요.', '孩子比大人更容易受冷熱影響，請比參考值更謹慎地選擇衣物，並經常留意狀況。'),
    n_kids_mountain: T('小さな子どもには、山道や長い石段の上り下りは大変なことがあります。休憩を多めにとり、疲れたら途中で引き返せる計画にしておきましょう。', 'Mountain paths and long stone stairs can be hard work for small children. Plan plenty of breaks and a point where you can turn back if they get tired.', '산길이나 긴 돌계단을 오르내리는 것은 어린아이에게 힘들 수 있습니다. 휴식을 넉넉히 하고, 지치면 도중에 돌아올 수 있게 계획하세요.', '山路或長長的石階上下，對年幼孩子來說可能很吃力。請多安排休息，並規劃累了能中途折返的行程。'),
    n_elderly: T('高齢の方は、暑さ・寒さを感じにくく、体温の調整もしにくいことがあります。こまめに水分をとり、休憩を多めにしてください。', 'Older people may not notice heat or cold as easily and can find it harder to regulate body temperature. Drink often and take extra breaks.', '고령자는 더위·추위를 잘 느끼지 못하고 체온 조절도 어려울 수 있습니다. 자주 수분을 섭취하고 휴식을 넉넉히 하세요.', '年長者可能較不易察覺冷熱，也較難調節體溫。請經常補充水分，並多安排休息。'),
    n_feel_cold: T('寒がりの設定なので、服装を1段階暖かくしています。', 'You chose “I feel the cold”, so the clothing is one step warmer.', '추위를 많이 탄다고 설정해 옷차림을 1단계 따뜻하게 했습니다.', '因設定為怕冷，服裝已調暖1級。'),
    n_feel_hot: T('暑がりの設定なので、服装を1段階軽くしています（暑さの注意は弱めていません）。', 'You chose “I feel the heat”, so the clothing is one step lighter (heat warnings are not reduced).', '더위를 많이 탄다고 설정해 옷차림을 1단계 가볍게 했습니다 (더위 주의는 줄이지 않았습니다).', '因設定為怕熱，服裝已調輕1級（中暑提醒並未減弱）。'),
    n_guide: T('この提案は目安です。風・湿度・日差し・体質で感じ方は変わります。気温だけで安全と判断せず、現地の最新情報を優先してください。', 'This is only a guide. How it feels depends on wind, humidity, sun and your body. Do not judge safety by temperature alone; local, up-to-date information comes first.', '이 제안은 기준입니다. 바람·습도·햇빛·체질에 따라 느낌이 달라집니다. 기온만으로 안전하다고 판단하지 말고 현지 최신 정보를 우선하세요.', '此建議僅供參考，體感會因風、濕度、日照與體質而異。請勿僅憑氣溫判斷安全，以當地最新資訊為優先。'),

    // 画面
    ui_title: T('服装・装備', 'What to wear & bring', '옷차림·준비물', '服裝與裝備'),
    ui_lead: T('景色の場所（標高・足元・海辺など）と、その日の気温・天気から考えます。', 'Based on the place (altitude, footing, seaside, etc.) and the day’s temperature and weather.', '장소(고도·발밑·바닷가 등)와 그날의 기온·날씨를 바탕으로 생각합니다.', '依據地點（海拔、路況、海邊等）與當天的氣溫和天氣來建議。'),
    ui_tmin: T('最低気温（℃）', 'Low (°C)', '최저 기온(℃)', '最低氣溫（℃）'),
    ui_tmax: T('最高気温（℃）', 'High (°C)', '최고 기온(℃)', '最高氣溫（℃）'),
    ui_weather: T('天気', 'Weather', '날씨', '天氣'),
    ui_windy: T('風が強い', 'Strong wind', '바람이 강함', '風很大'),
    ui_apply: T('この条件で考える', 'Suggest', '이 조건으로 보기', '依此條件建議'),
    ui_input_hint: T('旅行日の、目的地に近い街の予報を入れてください。山の上の景色でも、ふもとの街の予報で大丈夫です（山の上の寒さはこちらで足します）。', 'Enter the forecast for the town nearest to the view on your travel day. For mountain views, use the town at the foot of the mountain — the extra cold up top is added for you.', '여행일에 목적지와 가까운 마을의 예보를 입력하세요. 산 위 풍경이라도 산기슭 마을의 예보면 됩니다 (산 위의 추위는 여기서 더합니다).', '請輸入旅行日當天、離景點最近城鎮的天氣預報。山上的景點也請輸入山腳城鎮的預報（山上的寒冷會由這裡加上）。'),
    ui_forecast_link: T('気象庁の天気予報', 'JMA weather forecast', '일본 기상청 일기예보', '日本氣象廳天氣預報'),
    ui_no_temp: T('気温を入れると、服装まで考えます。いまは場所から決まる持ち物だけを出しています。', 'Add a temperature to get clothing advice. For now, only the items the place itself needs are shown.', '기온을 입력하면 옷차림까지 제안합니다. 지금은 장소에 따라 필요한 준비물만 보여 줍니다.', '輸入氣溫後也會建議服裝。目前只顯示依地點所需的物品。'),
    ui_w_sunny: T('晴れ', 'Sunny', '맑음', '晴'),
    ui_w_cloudy: T('くもり', 'Cloudy', '흐림', '陰'),
    ui_w_rain: T('雨', 'Rain', '비', '雨'),
    ui_w_snow: T('雪', 'Snow', '눈', '雪'),
    ui_w_thunder: T('雷雨', 'Thunderstorm', '뇌우', '雷雨'),
    ui_clothes: T('服装', 'Clothing', '옷차림', '服裝'),
    ui_base: T('肌着', 'Base', '내의', '內層'),
    ui_mid: T('中間着', 'Mid layer', '중간층', '中層'),
    ui_outer: T('外側', 'Outer', '겉옷', '外層'),
    ui_bottom: T('下', 'Bottoms', '하의', '下身'),
    ui_shoes: T('靴', 'Shoes', '신발', '鞋'),
    ui_acc: T('小物', 'Extras', '소품', '配件'),
    ui_nothing: T('特になし（この下の注意を確かめてください）', 'Nothing special (see the notes below)', '특별히 없음 (아래 주의를 확인하세요)', '沒有特別需要的（請看下方注意事項）'),
    ui_me: T('自分に合わせる', 'Adjust for me', '나에게 맞추기', '依我調整'),
    ui_cold: T('寒がり', 'I feel the cold', '추위를 탐', '怕冷'),
    ui_hot: T('暑がり', 'I feel the heat', '더위를 탐', '怕熱'),
    ui_elderly: T('高齢の方と一緒', 'Travelling with older people', '고령자와 함께', '與年長者同行'),
    ui_none: T('なし', 'None needed', '없음', '不需要'),
    ui_must: T('必ず持っていくもの', 'Must bring', '꼭 챙길 것', '一定要帶'),
    ui_nice: T('あるとよいもの', 'Good to have', '있으면 좋은 것', '最好帶上'),
    ui_notes: T('注意', 'Take care', '주의', '注意'),
    ui_basis: T('考えた条件', 'Based on', '판단 조건', '判斷依據'),
    ui_used_min: T('夜明け・夕方〜夜に見る景色なので、最低気温 {t}℃ で考えました。', 'This view is at dawn or in the evening, so the low of {t}°C was used.', '새벽·저녁~밤에 보는 풍경이라 최저 기온 {t}℃로 판단했습니다.', '此景點在清晨或傍晚至夜晚觀賞，因此以最低氣溫{t}℃判斷。'),
    ui_used_avg: T('日中に見る景色なので、最低・最高の間の {t}℃ で考えました。', 'This view is in the daytime, so {t}°C (between the low and high) was used.', '낮에 보는 풍경이라 최저·최고 사이의 {t}℃로 판단했습니다.', '此景點在白天觀賞，因此以最低與最高之間的{t}℃判斷。'),
    ui_used_feel: T('見る時間帯（{a}〜{b}時）の体感温度の最低 {t}℃ で考えました（気温 {air}℃・風を含む）。', 'Based on the lowest feels-like temperature while you are there ({a}:00–{b}:00): {t}°C (air {air}°C, including wind).', '보는 시간대({a}~{b}시)의 체감 온도 최저 {t}℃로 판단했습니다 (기온 {air}℃·바람 포함).', '以觀賞時段（{a}～{b}時）的最低體感溫度 {t}℃ 判斷（氣溫 {air}℃，已含風的影響）。'),
    ui_used_one: T('気温 {t}℃ で考えました。', 'A temperature of {t}°C was used.', '기온 {t}℃로 판단했습니다.', '以氣溫{t}℃判斷。'),
    ui_unregistered: T('この景色は装備の表に未登録です。', 'This view is not yet in the gear table.', '이 풍경은 준비물 표에 아직 등록되지 않았습니다.', '此景點尚未登錄於裝備表。'),
    ui_ai: T('AIに説明してもらう', 'Ask the AI to explain', 'AI에게 설명 듣기', '請AI說明'),
    ui_ai_note: T('AIはこの端末の中で動きます（入力は外に送りません）。初回だけモデルをダウンロードします（{size}）。', 'The AI runs on this device (nothing you enter is sent out). The model downloads once ({size}).', 'AI는 이 기기 안에서 작동합니다 (입력 내용은 외부로 보내지 않습니다). 처음 한 번만 모델을 내려받습니다 ({size}).', 'AI在此裝置內執行（輸入內容不會外傳）。首次需下載模型（{size}）。'),
    ui_ai_loading: T('AIを準備しています… {p}%', 'Preparing the AI… {p}%', 'AI 준비 중… {p}%', 'AI準備中… {p}%'),
    ui_ai_thinking: T('考えています…', 'Thinking…', '생각하는 중…', '思考中…'),
    ui_ai_fail: T('AIを準備できませんでした。上の一覧はAIを使わずに決めているので、そのまま使えます。', 'The AI could not start. The lists above are decided without AI, so you can still use them.', 'AI를 준비하지 못했습니다. 위 목록은 AI 없이 정한 것이므로 그대로 사용할 수 있습니다.', 'AI無法啟動。上方清單不依賴AI決定，仍可照常使用。'),
    ui_ai_caution: T('AIの説明はまちがうことがあります。持ち物は上の一覧を正としてください。', 'The AI can make mistakes. Treat the lists above as the reference.', 'AI 설명은 틀릴 수 있습니다. 준비물은 위 목록을 기준으로 하세요.', 'AI的說明可能有誤，物品請以上方清單為準。'),
    ui_wbgt_link: T('環境省 熱中症予防情報サイト', 'MOE heatstroke prevention site', '환경성 열사병 예방 정보 사이트', '環境省 中暑預防資訊網站'),
    ui_alert_link: T('気象庁 警報・注意報', 'JMA warnings & advisories', '일본 기상청 경보·주의보', '日本氣象廳 警報・注意報'),
    ui_research: T('服装の目安は、公的機関の資料（政府広報オンライン・首相官邸・環境省）と登山の解説をもとにまとめたものです。', 'The clothing guide is compiled from public sources (Government of Japan, Prime Minister’s Office, Ministry of the Environment) and hiking guides.', '옷차림 기준은 공적 기관 자료(일본 정부 홍보·총리 관저·환경성)와 등산 해설을 바탕으로 정리했습니다.', '服裝參考依據公家機關資料（日本政府宣傳、首相官邸、環境省）與登山解說整理而成。')
  };

  window.GEAR_SPOTS = GEAR_SPOTS;
  window.GEAR_KOBE_NOTES = KOBE_NOTES;
  window.GEAR_BANDS = BANDS;
  window.GEAR_TEXT = TEXT;
})();
