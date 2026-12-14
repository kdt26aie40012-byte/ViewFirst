// 九州・沖縄の景色（宮崎・熊本・大分・沖縄）
var KYUSHU_MIYAZAKI = { en: 'Miyazaki', ko: '미야자키현', zh: '宮崎縣', ja: '宮崎県' };
var KYUSHU_KUMAMOTO = { en: 'Kumamoto', ko: '구마모토현', zh: '熊本縣', ja: '熊本県' };
var KYUSHU_OITA = { en: 'Oita', ko: '오이타현', zh: '大分縣', ja: '大分県' };
var KYUSHU_OKINAWA = { en: 'Okinawa', ko: '오키나와현', zh: '沖繩縣', ja: '沖縄県' };

SPOTS.push(
  {
    id: 'takachiho',
    region: 'kyushu',
    pref: KYUSHU_MIYAZAKI,
    kids: {
      level: 'caution',
      note: {
        en: 'The gorge path has steep steps and the river is deep. Children in rowboats should wear the life jackets provided.',
        ko: '협곡 산책로에는 가파른 계단이 있고 강이 깊습니다. 보트를 탈 때는 아이에게 비치된 구명조끼를 입히세요.',
        zh: '峽谷步道有陡峭的階梯，河水也很深。搭乘手划船時，請讓孩子穿上船上提供的救生衣。',
        ja: '峡谷の遊歩道には急な階段があり、川は深いです。ボートでは子どもに備え付けの救命胴衣を着せましょう。'
      }
    },
    photo: {"file": "assets/photos/takachiho.webp", "title": "Takachiho Gorge by boat", "author": "Max Smith", "license": "Public domain", "licenseUrl": "", "page": "https://commons.wikimedia.org/wiki/File:Takachiho_Gorge_by_boat.jpg"},
    scene: 'falls',
    lat: 32.7030, lng: 131.3009,
    kinds: ['nature'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 540 },
    dest: '高千穂峡 真名井の滝',
    official: { url: 'https://takachiho-kanko.info/sightseeing/18/', name: { en: 'Takachiho Tourism Association', ko: '다카치호초 관광협회', zh: '高千穗町觀光協會', ja: '高千穂町観光協会' } },
    name: { en: 'Takachiho Gorge and Manai Falls', ko: '다카치호 협곡과 마나이 폭포', zh: '高千穗峽與真名井瀑布', ja: '高千穂峡と真名井の滝' },
    area: { en: 'Takachiho', ko: '다카치호초', zh: '高千穗町', ja: '高千穂町' },
    summary: {
      en: 'A narrow gorge of basalt cliffs carved by the Gokase River, where Manai Falls drops straight into emerald water. Row a boat right up to the falls.',
      ko: '고카세강이 깎아 낸 현무암 절벽 사이의 좁은 협곡. 마나이 폭포가 에메랄드빛 수면으로 곧장 떨어지며, 보트를 저어 폭포 가까이 다가갈 수 있습니다.',
      zh: '五瀨川切割出的玄武岩峭壁峽谷，真名井瀑布直落翡翠色的水面。可以划著小船靠近瀑布。',
      ja: '五ヶ瀬川が刻んだ柱状節理の断崖の峡谷。真名井の滝がエメラルド色の水面に落ち、ボートで滝のそばまで近づけます。'
    },
    bestText: {
      en: 'All year. Fresh green in May–Jul, autumn leaves in mid–late November. Mornings are calmer.',
      ko: '연중. 5~7월에는 신록, 11월 중하순에는 단풍. 아침이 한적합니다.',
      zh: '全年皆可。5～7月新綠，11月中下旬紅葉。早上人較少。',
      ja: '通年。5〜7月は新緑、11月中旬〜下旬は紅葉。朝のほうが落ち着いています。'
    },
    viewpoint: { en: 'Gorge promenade / rowboat', ko: '협곡 산책로 / 보트', zh: '峽谷步道／手划船', ja: '遊歩道・貸しボート' },
    warnings: [
      {
        en: 'Rowboats are popular and need booking in advance. They can stop after heavy rain when the river is high — check the official info on the day.',
        ko: '보트는 인기가 많아 사전 예약이 필요합니다. 큰비 뒤 수위가 높으면 운항이 중지될 수 있으니 당일 공식 정보를 확인하세요.',
        zh: '手划船很熱門，需事先預約。大雨後河水上漲時可能停止營業，當天請確認官方資訊。',
        ja: '貸しボートは人気で事前予約が必要です。大雨の後など増水時は中止になることがあるので、当日の公式情報を確認してください。'
      },
      {
        en: 'Public transport is limited. Takachiho is a long bus ride from Kumamoto or Nobeoka, so plan your route ahead.',
        ko: '대중교통이 적습니다. 구마모토나 노베오카에서 버스로 오래 걸리니 미리 경로를 계획하세요.',
        zh: '大眾運輸班次有限，從熊本或延岡搭巴士都要很久，請事先規劃路線。',
        ja: '公共交通は限られています。熊本や延岡からバスで時間がかかるので、行き方を事前に確認しましょう。'
      }
    ],
    stays: [
      { name: { en: 'Takachiho town', ko: '다카치호 시내', zh: '高千穗市區', ja: '高千穂町中心部' }, mins: 20, mode: 'walk', query: '高千穂町 宿泊' },
      { name: { en: 'Nobeoka', ko: '노베오카', zh: '延岡', ja: '延岡' }, mins: 80, mode: 'bus', query: '延岡駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Chicken nanban', ko: '치킨난반', zh: '南蠻雞', ja: 'チキン南蛮' }, months: ALL_MONTHS, desc: { en: 'Miyazaki\'s signature dish: fried chicken dipped in sweet vinegar and topped with tartar sauce.', ko: '미야자키의 대표 요리. 튀긴 닭고기를 단 식초에 적시고 타르타르소스를 얹습니다.', zh: '宮崎代表料理：炸雞浸過甜醋後淋上塔塔醬。', ja: '揚げた鶏を甘酢にくぐらせ、タルタルソースをかけた宮崎の名物。' } },
      { name: { en: 'Takachiho beef', ko: '다카치호 소고기', zh: '高千穗牛', ja: '高千穂牛' }, months: ALL_MONTHS, desc: { en: 'Wagyu raised in the mountains around Takachiho.', ko: '다카치호 주변 산간에서 기른 와규.', zh: '在高千穗周邊山區飼育的和牛。', ja: '高千穂の山あいで育った和牛。' } },
      { name: { en: 'Miyazaki shochu', ko: '미야자키 소주', zh: '宮崎燒酎', ja: '宮崎の焼酎' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Miyazaki is one of Japan\'s great shochu regions.', ko: '미야자키는 일본을 대표하는 소주 산지입니다.', zh: '宮崎是日本代表性的燒酎產地之一。', ja: '宮崎は日本有数の焼酎どころ。' } }
    ],
    foodArea: '高千穂町'
  },
  {
    id: 'daikanbo',
    region: 'kyushu',
    pref: KYUSHU_KUMAMOTO,
    kids: {
      level: 'caution',
      note: {
        en: 'It is dark, cold and windy before dawn, and parts of the lookout are near steep drops. Dress children warmly and hold their hands.',
        ko: '해 뜨기 전에는 어둡고 춥고 바람이 강하며, 전망대 일부는 가파른 낭떠러지 옆입니다. 아이에게 옷을 따뜻하게 입히고 손을 잡아 주세요.',
        zh: '日出前又暗又冷、風也很大，觀景台部分地方緊鄰陡坡。請幫孩子穿暖並牽好手。',
        ja: '夜明け前は暗く寒く、風も強いです。展望所には急な斜面に近い場所もあります。子どもは暖かくして手をつなぎましょう。'
      }
    },
    photo: {"file": "assets/photos/daikanbo.webp", "title": "阿蘇山の雲海", "author": "Truth1974", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:%E9%98%BF%E8%98%87%E5%B1%B1%E3%81%AE%E9%9B%B2%E6%B5%B7.JPG"},
    scene: 'clouds',
    lat: 32.9957, lng: 131.0671,
    kinds: ['clouds', 'nature'],
    time: 'dawn',
    best: [9, 10, 11],
    timing: { ref: 'sunrise', offset: -30 },
    dest: '大観峰',
    official: { url: 'https://www.asocity-kanko.jp/spot/daikanbou/', name: { en: 'Aso City Tourism Association', ko: '아소시 관광협회', zh: '阿蘇市觀光協會', ja: '阿蘇市観光協会' } },
    name: { en: 'Sea of Clouds at Daikanbo', ko: '다이칸보의 운해', zh: '大觀峰的雲海', ja: '大観峰の雲海' },
    area: { en: 'Aso', ko: '아소시', zh: '阿蘇市', ja: '阿蘇市' },
    summary: {
      en: 'From the rim of one of the world\'s largest calderas, watch the basin fill with clouds at dawn while the five peaks of Aso rise above them.',
      ko: '세계 최대급 칼데라의 외륜에서, 새벽 분지를 가득 채운 구름 위로 솟은 아소 오악을 바라봅니다.',
      zh: '站在世界最大級火山口的外輪山上，看黎明時分雲海填滿盆地，阿蘇五岳浮出雲端。',
      ja: '世界有数のカルデラの外輪山から、夜明けに雲で満たされた盆地と、その上に浮かぶ阿蘇五岳を望みます。'
    },
    bestText: {
      en: 'Sep–Nov is the best bet. Clouds form most often on clear, windless mornings after a cold night, especially the day after rain.',
      ko: '9~11월이 가장 확률이 높습니다. 추운 밤이 지난 맑고 바람 없는 아침, 특히 비 온 다음 날 운해가 잘 생깁니다.',
      zh: '9～11月機率最高。寒冷夜晚後晴朗無風的早晨，尤其是下雨隔天，最容易出現雲海。',
      ja: '9〜11月が狙い目。冷え込んだ夜の後の晴れて風のない朝、特に雨の翌日に出やすい。'
    },
    viewpoint: { en: 'Daikanbo lookout', ko: '다이칸보 전망대', zh: '大觀峰觀景台', ja: '大観峰展望所' },
    warnings: [
      {
        en: 'There is no public transport at dawn. Use a rental car or book a taxi the night before, and drive carefully on foggy mountain roads.',
        ko: '새벽에는 대중교통이 없습니다. 렌터카를 이용하거나 전날 밤 택시를 예약하고, 안개 낀 산길은 조심해서 운전하세요.',
        zh: '清晨沒有大眾運輸。請租車或前一晚預約計程車，起霧的山路請小心駕駛。',
        ja: '早朝は公共交通がありません。レンタカーか前夜にタクシーを予約し、霧の山道は慎重に運転してください。'
      },
      {
        en: 'A sea of clouds is never guaranteed, and the lookout is much colder than the town below. Bring warm layers.',
        ko: '운해가 반드시 생기는 것은 아니며, 전망대는 아래 마을보다 훨씬 춥습니다. 따뜻한 옷을 챙기세요.',
        zh: '雲海不一定會出現，觀景台也比山下城鎮冷得多，請帶保暖衣物。',
        ja: '雲海が必ず出るとは限りません。展望所はふもとよりかなり寒いので、防寒着を用意しましょう。'
      }
    ],
    stays: [
      { name: { en: 'Uchinomaki Onsen', ko: '우치노마키 온천', zh: '內牧溫泉', ja: '内牧温泉' }, mins: 15, mode: 'taxi', query: '内牧温泉 旅館' },
      { name: { en: 'Aso Station area', ko: '아소역 주변', zh: '阿蘇站周邊', ja: '阿蘇駅周辺' }, mins: 20, mode: 'taxi', query: '阿蘇駅 宿泊' },
      { name: { en: 'Kurokawa Onsen', ko: '구로카와 온천', zh: '黑川溫泉', ja: '黒川温泉' }, mins: 30, mode: 'taxi', query: '黒川温泉 旅館' }
    ],
    foods: [
      { name: { en: 'Aso akaushi beef', ko: '아소 아카우시', zh: '阿蘇赤牛', ja: '阿蘇のあか牛' }, months: ALL_MONTHS, desc: { en: 'Lean, tender beef from brown cattle grazed on Aso\'s grasslands.', ko: '아소 초원에서 방목한 갈색 소의 담백하고 부드러운 고기.', zh: '在阿蘇草原放牧的褐毛牛，肉質精瘦軟嫩。', ja: '阿蘇の草原で放牧される褐毛の牛。赤身がやわらかい。' } },
      { name: { en: 'Takana rice', ko: '다카나 볶음밥', zh: '高菜飯', ja: '高菜めし' }, months: ALL_MONTHS, desc: { en: 'Rice mixed with Aso\'s pickled mustard greens — simple local comfort food.', ko: '아소의 갓 절임을 섞은 밥. 소박한 향토 음식입니다.', zh: '拌入阿蘇醃高菜的米飯，樸實的家鄉味。', ja: '阿蘇の高菜漬けを混ぜたご飯。素朴な郷土の味。' } }
    ],
    foodArea: '阿蘇 内牧'
  },
  {
    id: 'kinrinko',
    region: 'kyushu',
    pref: KYUSHU_OITA,
    kids: {
      level: 'ok',
      note: {
        en: 'Parts of the lakeshore have no fence. Keep small children close to you.',
        ko: '호숫가 일부에는 울타리가 없습니다. 어린아이를 가까이 두세요.',
        zh: '湖岸部分地方沒有柵欄，請讓年幼孩子待在身邊。',
        ja: '湖のほとりには柵のない場所があります。小さな子どもから目を離さないでください。'
      }
    },
    photo: {"file": "assets/photos/kinrinko.webp", "title": "Lake Kinrin with Morning fog", "author": "Tzu-hsun, Hsu", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Lake_Kinrin_with_Morning_fog.jpg"},
    scene: 'onsen',
    lat: 33.2667, lng: 131.3690,
    kinds: ['clouds', 'onsen', 'nature'],
    time: 'dawn',
    best: [10, 11, 12, 1, 2],
    timing: { ref: 'sunrise', offset: -15 },
    dest: '金鱗湖',
    official: { url: 'https://yufuin.gr.jp/spot/spot-1268/', name: { en: 'YUFUINFO (Yufu City official tourism guide)', ko: 'YUFUINFO (유후시 공식 관광 사이트)', zh: 'YUFUINFO（由布市官方觀光網站）', ja: 'YUFUINFO（由布市公式観光サイト）' } },
    name: { en: 'Morning Mist on Lake Kinrin', ko: '긴린코 호수의 아침 안개', zh: '金鱗湖的晨霧', ja: '金鱗湖の朝霧' },
    area: { en: 'Yufuin', ko: '유후인', zh: '由布院', ja: '由布市湯布院町' },
    summary: {
      en: 'Warm spring water flows into this small lake at the foot of Mt. Yufu, so on cold mornings mist rises from its surface.',
      ko: '유후산 기슭의 작은 호수에 따뜻한 샘물이 흘러들어, 추운 아침이면 수면에서 안개가 피어오릅니다.',
      zh: '由布岳山腳下的小湖有溫暖的泉水注入，寒冷的早晨湖面會升起裊裊霧氣。',
      ja: '由布岳のふもとの小さな湖。温かい湧き水が流れ込むため、冷え込んだ朝は湖面から霧が立ちのぼります。'
    },
    bestText: {
      en: 'Oct–Feb, on cold clear mornings around sunrise. The colder the air, the thicker the mist.',
      ko: '10~2월, 추운 맑은 날 해 뜰 무렵. 공기가 차가울수록 안개가 짙어집니다.',
      zh: '10～2月寒冷晴朗的日出前後。氣溫越低，霧氣越濃。',
      ja: '10〜2月の冷え込んだ晴れの朝、日の出前後。寒いほど霧が濃くなります。'
    },
    viewpoint: { en: 'Lakeside path', ko: '호숫가 산책길', zh: '湖畔步道', ja: '湖畔の遊歩道' },
    warnings: [
      {
        en: 'Mist depends on the temperature and may not appear on mild mornings.',
        ko: '안개는 기온에 따라 달라서 포근한 아침에는 생기지 않을 수 있습니다.',
        zh: '霧氣取決於氣溫，較暖和的早晨可能不會出現。',
        ja: '霧は気温しだいで、暖かい朝は出ないこともあります。'
      },
      {
        en: 'The lake is surrounded by inns and homes. Keep your voice down early in the morning.',
        ko: '호수 주변에는 숙소와 주택이 있습니다. 이른 아침에는 조용히 해 주세요.',
        zh: '湖邊有旅館和民宅，清晨請降低音量。',
        ja: '湖のまわりには宿や民家があります。早朝は静かに過ごしましょう。'
      }
    ],
    stays: [
      { name: { en: 'Yufuin Onsen (ryokan)', ko: '유후인 온천 (료칸)', zh: '由布院溫泉（旅館）', ja: '由布院温泉（旅館）' }, mins: 10, mode: 'walk', query: '由布院温泉 旅館' },
      { name: { en: 'Yufuin Station area', ko: '유후인역 주변', zh: '由布院站周邊', ja: '由布院駅周辺' }, mins: 25, mode: 'walk', query: '由布院駅 宿泊' },
      { name: { en: 'Beppu', ko: '벳푸', zh: '別府', ja: '別府' }, mins: 50, mode: 'bus', query: '別府 ホテル' }
    ],
    foods: [
      { name: { en: 'Bungo beef', ko: '분고규', zh: '豐後牛', ja: '豊後牛' }, months: ALL_MONTHS, desc: { en: 'Oita\'s prized wagyu, often served in Yufuin\'s inns.', ko: '오이타를 대표하는 와규로 유후인 료칸에서 자주 나옵니다.', zh: '大分引以為傲的和牛，由布院的旅館常會端上桌。', ja: '大分を代表する和牛。由布院の宿でもよく出されます。' } },
      { name: { en: 'Toriten', ko: '도리텐', zh: '雞肉天婦羅', ja: 'とり天' }, months: ALL_MONTHS, desc: { en: 'Oita-style chicken tempura, eaten with vinegar-soy and mustard.', ko: '식초 간장과 겨자에 찍어 먹는 오이타식 닭튀김.', zh: '大分風味的雞肉天婦羅，沾醋醬油和黃芥末吃。', ja: '酢醤油とからしで食べる、大分の鶏の天ぷら。' } }
    ],
    foodArea: '由布院'
  },
  {
    id: 'kabira',
    region: 'kyushu',
    pref: KYUSHU_OKINAWA,
    kids: {
      level: 'caution',
      note: {
        en: 'Watch children at the water\'s edge and on glass-bottom boats. The sun is strong, so bring hats and sunscreen.',
        ko: '물가와 유리 바닥 보트에서는 아이를 잘 지켜보세요. 햇볕이 강하니 모자와 자외선 차단제를 챙기세요.',
        zh: '在水邊與玻璃船上請看好孩子。陽光強烈，請準備帽子和防曬乳。',
        ja: '水辺やグラスボートでは子どもから目を離さないでください。日差しが強いので帽子と日焼け止めを。'
      }
    },
    photo: {"file": "assets/photos/kabira.webp", "title": "Kabira Bay Ishigaki Island40bs3s4592", "author": "663highland", "license": "CC BY 2.5", "licenseUrl": "https://creativecommons.org/licenses/by/2.5", "page": "https://commons.wikimedia.org/wiki/File:Kabira_Bay_Ishigaki_Island40bs3s4592.jpg"},
    scene: 'sea',
    lat: 24.4528, lng: 124.1438,
    kinds: ['sea'],
    time: 'day',
    best: [4, 5, 6, 7, 8, 9, 10],
    timing: { ref: 'fixed', at: 660 },
    dest: '川平湾',
    official: { url: 'https://yaeyama.or.jp/', name: { en: 'Ishigaki City Tourism Association', ko: '이시가키시 관광교류협회', zh: '石垣市觀光交流協會', ja: '石垣市観光交流協会' } },
    name: { en: 'Kabira Bay', ko: '가비라만', zh: '川平灣', ja: '川平湾' },
    area: { en: 'Ishigaki Island', ko: '이시가키섬', zh: '石垣島', ja: '石垣島' },
    summary: {
      en: 'White sand, green islets and water in every shade of turquoise. Glass-bottom boats glide over the coral.',
      ko: '하얀 모래와 초록 섬들, 다채로운 청록빛 바다. 유리 바닥 보트를 타고 산호 위를 지나갑니다.',
      zh: '白沙、綠色小島與層層變化的碧藍海水。搭乘玻璃船就能欣賞珊瑚。',
      ja: '白い砂浜と緑の小島、何層にも重なる青い海。グラスボートでサンゴの上を進みます。'
    },
    bestText: {
      en: 'Apr–Oct. The water looks most vivid around midday when the sun is high.',
      ko: '4~10월. 해가 높이 뜨는 한낮에 바다 색이 가장 선명합니다.',
      zh: '4～10月。中午前後陽光高照時，海水顏色最鮮豔。',
      ja: '4〜10月。日が高い昼ごろが、いちばん海の色が鮮やか。'
    },
    viewpoint: { en: 'Kabira Park lookout', ko: '가비라 공원 전망대', zh: '川平公園觀景台', ja: '川平公園展望台' },
    warnings: [
      {
        en: 'Swimming is prohibited in Kabira Bay because of strong currents and boat traffic. Enjoy it from the shore or a glass-bottom boat.',
        ko: '가비라만은 조류가 강하고 배가 많이 다녀 수영이 금지되어 있습니다. 해변이나 유리 바닥 보트에서 즐기세요.',
        zh: '川平灣潮流強勁且船隻往來頻繁，禁止游泳。請在岸邊或搭玻璃船欣賞。',
        ja: '川平湾は潮の流れが速く船も行き交うため、遊泳禁止です。浜辺やグラスボートから楽しみましょう。'
      },
      {
        en: 'Typhoons (mainly Jul–Oct) can cancel flights and boats. Check the forecast and leave spare days.',
        ko: '태풍(주로 7~10월)으로 항공편과 보트가 결항될 수 있습니다. 예보를 확인하고 일정에 여유를 두세요.',
        zh: '颱風（主要在7～10月）可能導致航班與船班停駛，請留意預報並預留彈性天數。',
        ja: '台風（主に7〜10月）で飛行機や船が欠航することがあります。予報を確認し、日程に余裕を持たせましょう。'
      }
    ],
    stays: [
      { name: { en: 'Kabira', ko: '가비라', zh: '川平', ja: '川平' }, mins: 10, mode: 'walk', query: '川平 宿泊' },
      { name: { en: 'Ishigaki town (port area)', ko: '이시가키 시내 (항구 주변)', zh: '石垣市區（港口周邊）', ja: '石垣市街地（離島ターミナル周辺）' }, mins: 45, mode: 'bus', query: '石垣港離島ターミナル ホテル' }
    ],
    foods: [
      { name: { en: 'Yaeyama soba', ko: '야에야마 소바', zh: '八重山蕎麥麵', ja: '八重山そば' }, months: ALL_MONTHS, desc: { en: 'The Ishigaki take on Okinawa soba: thin round wheat noodles in pork-and-bonito broth. Contains pork.', ko: '이시가키식 오키나와 소바. 가늘고 둥근 밀면을 돼지고기·가쓰오 육수에 말아 냅니다. 돼지고기가 들어 있습니다.', zh: '石垣島版的沖繩麵：細圓的小麥麵配上豬骨與柴魚高湯，含豬肉。', ja: '石垣の沖縄そば。細い丸麺に豚とかつおのだし。豚肉を使用。' } },
      { name: { en: 'Ishigaki beef', ko: '이시가키규', zh: '石垣牛', ja: '石垣牛' }, months: ALL_MONTHS, desc: { en: 'Wagyu raised on the island.', ko: '섬에서 기른 와규.', zh: '在島上飼育的和牛。', ja: '島で育った和牛。' } },
      { name: { en: 'Awamori', ko: '아와모리', zh: '泡盛', ja: '泡盛' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Okinawa\'s traditional distilled rice spirit.', ko: '쌀로 빚은 오키나와 전통 증류주.', zh: '以米釀製的沖繩傳統蒸餾酒。', ja: '米からつくる沖縄の伝統的な蒸留酒。' } }
    ],
    foodArea: '川平 石垣島'
  }
);

// 追加分（福岡・長崎・鹿児島・大分・沖縄）
var KYUSHU_FUKUOKA = { en: 'Fukuoka', ko: '후쿠오카현', zh: '福岡縣', ja: '福岡県' };
var KYUSHU_NAGASAKI = { en: 'Nagasaki', ko: '나가사키현', zh: '長崎縣', ja: '長崎県' };
var KYUSHU_KAGOSHIMA = { en: 'Kagoshima', ko: '가고시마현', zh: '鹿兒島縣', ja: '鹿児島県' };

SPOTS.push(
  {
    id: 'beppu-jigoku',
    region: 'kyushu',
    pref: KYUSHU_OITA,
    kids: {
      level: 'caution',
      note: {
        en: 'The ponds are boiling and the steam can scald. Hold children\'s hands and keep them behind the fences at all times.',
        ko: '연못의 물은 끓고 있고 증기에 화상을 입을 수 있습니다. 아이의 손을 잡고 항상 울타리 안쪽에 있게 하세요.',
        zh: '池水正在沸騰，蒸氣也可能造成燙傷。請牽好孩子的手，始終待在柵欄內側。',
        ja: '池の湯は沸騰しており、湯気でもやけどをするおそれがあります。子どもと手をつなぎ、必ず柵の内側にいましょう。'
      }
    },
    photo: {"file": "assets/photos/beppu-jigoku.webp", "title": "Beppu Umi-jigoku04n4272", "author": "663highland", "license": "CC BY 2.5", "licenseUrl": "https://creativecommons.org/licenses/by/2.5", "page": "https://commons.wikimedia.org/wiki/File:Beppu_Umi-jigoku04n4272.jpg"},
    scene: 'onsen',
    lat: 33.3159, lng: 131.4697,
    kinds: ['onsen', 'nature'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 600 },
    dest: '海地獄',
    official: { url: 'https://www.beppu-jigoku.com/', name: { en: 'Beppu Jigoku Meguri official site (Beppu Jigoku Association)', ko: '벳푸 지옥 순례 공식 사이트 (벳푸 지옥 조합)', zh: '別府地獄巡禮官方網站（別府地獄組合）', ja: '別府地獄めぐり公式サイト（別府地獄組合）' } },
    name: { en: 'The "Hells" of Beppu', ko: '벳푸 지옥 순례', zh: '別府地獄巡禮', ja: '別府の地獄めぐり' },
    area: { en: 'Kannawa, Beppu', ko: '벳푸 간나와', zh: '別府鐵輪', ja: '別府市鉄輪' },
    summary: {
      en: 'Boiling hot springs far too hot to bathe in: a cobalt-blue pond wrapped in steam, a blood-red pool and more. Beppu calls them its "hells".',
      ko: '몸을 담글 수 없을 만큼 뜨거운 원천들. 김에 휩싸인 코발트블루 연못, 핏빛처럼 붉은 연못 등을 벳푸에서는 \'지옥\'이라 부릅니다.',
      zh: '燙到無法入浴的沸騰源泉：被蒸氣包圍的鈷藍色水池、血紅色的池子等，別府人稱之為「地獄」。',
      ja: '入浴できないほど熱い源泉。湯けむりに包まれたコバルトブルーの池や真っ赤な池など、別府ではこれを「地獄」と呼びます。'
    },
    bestText: {
      en: 'All year. On cold winter days the steam rises highest and looks most dramatic.',
      ko: '연중. 추운 겨울날에는 김이 높이 피어올라 가장 박력 있습니다.',
      zh: '全年皆可。寒冷的冬日蒸氣升得最高，景象最壯觀。',
      ja: '通年。寒い冬の日は湯けむりが高く上がり、いちばん迫力があります。'
    },
    viewpoint: { en: 'Umi Jigoku (Sea Hell) and the other hells', ko: '우미지고쿠(바다 지옥) 등', zh: '海地獄等各處地獄', ja: '海地獄ほか各地獄' },
    warnings: [
      {
        en: 'Never touch the water or the steam, and stay on the paths — the water is near boiling.',
        ko: '물이나 증기를 절대 만지지 말고 정해진 길로만 다니세요. 물이 거의 끓는 온도입니다.',
        zh: '水溫接近沸點，絕對不要觸碰池水或蒸氣，請走在步道上。',
        ja: '湯は沸騰に近い温度です。湯や湯気には絶対に触れず、通路から外れないでください。'
      },
      {
        en: 'Each hell charges admission and a combined ticket is available. Two of them are a short bus ride away from the rest — check the official info for hours and fees.',
        ko: '각 지옥은 입장료가 있으며 공통권도 있습니다. 그중 두 곳은 나머지와 떨어져 있어 버스로 이동합니다. 운영 시간과 요금은 공식 정보를 확인하세요.',
        zh: '每處地獄都要收費，也有共通券。其中兩處離其他地獄有段距離，需搭巴士移動。營業時間與費用請確認官方資訊。',
        ja: '各地獄は有料で、共通券もあります。うち2か所は離れた場所にありバスで移動します。営業時間や料金は公式情報を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Kannawa Onsen', ko: '간나와 온천', zh: '鐵輪溫泉', ja: '鉄輪温泉' }, mins: 10, mode: 'walk', query: '鉄輪温泉 旅館' },
      { name: { en: 'Beppu Station area', ko: '벳푸역 주변', zh: '別府站周邊', ja: '別府駅周辺' }, mins: 25, mode: 'bus', query: '別府駅 ホテル' },
      { name: { en: 'Yufuin', ko: '유후인', zh: '由布院', ja: '由布院' }, mins: 50, mode: 'bus', query: '由布院温泉 旅館' }
    ],
    foods: [
      { name: { en: 'Jigoku-mushi', ko: '지고쿠무시', zh: '地獄蒸', ja: '地獄蒸し' }, months: ALL_MONTHS, desc: { en: 'Vegetables, seafood and eggs steamed in natural hot-spring steam — a Kannawa specialty.', ko: '채소, 해산물, 달걀을 온천 증기로 쪄 낸 간나와의 명물.', zh: '用溫泉蒸氣蒸熟蔬菜、海鮮和雞蛋，是鐵輪的名產。', ja: '野菜や魚介、卵を温泉の噴気で蒸し上げる、鉄輪名物。' } },
      { name: { en: 'Toriten', ko: '도리텐', zh: '雞肉天婦羅', ja: 'とり天' }, months: ALL_MONTHS, desc: { en: 'Oita-style chicken tempura, eaten with vinegar-soy and mustard.', ko: '식초 간장과 겨자에 찍어 먹는 오이타식 닭튀김.', zh: '大分風味的雞肉天婦羅，沾醋醬油和黃芥末吃。', ja: '酢醤油とからしで食べる、大分の鶏の天ぷら。' } },
      { name: { en: 'Dango-jiru', ko: '단고지루', zh: '糰子湯', ja: 'だんご汁' }, months: ALL_MONTHS, desc: { en: 'Oita\'s hearty miso soup with flat, hand-stretched wheat noodles and vegetables.', ko: '손으로 늘인 납작한 밀가루 반죽과 채소를 넣은 오이타의 된장국.', zh: '放入手拉扁平麵團與蔬菜的大分味噌湯，份量十足。', ja: '手でのばした平たい小麦の団子と野菜を入れた、大分の味噌汁。' } }
    ],
    foodArea: '鉄輪温泉'
  },
  {
    id: 'inasayama',
    region: 'kyushu',
    pref: KYUSHU_NAGASAKI,
    kids: {
      level: 'ok',
      note: {
        en: 'The summit is dark and windy at night. Bring a jacket for children.',
        ko: '밤의 정상은 어둡고 바람이 강합니다. 아이에게 겉옷을 챙기세요.',
        zh: '夜晚的山頂又暗風又大，請幫孩子準備外套。',
        ja: '夜の山頂は暗く、風が強いです。子どもには上着を用意しましょう。'
      }
    },
    photo: {"file": "assets/photos/inasayama.webp", "title": "Nagasaki night view (49658520116)", "author": "Raita Futo from Tokyo, Japan", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:Nagasaki_night_view_(49658520116).jpg"},
    scene: 'night',
    lat: 32.7527, lng: 129.8495,
    kinds: ['night'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: 30 },
    dest: '稲佐山山頂展望台',
    official: { url: 'https://www.at-nagasaki.jp/spot/115', name: { en: 'Nagasaki City official tourism site "travel nagasaki"', ko: '나가사키시 공식 관광 사이트 ‘travel nagasaki’', zh: '長崎市官方觀光網站「travel nagasaki」', ja: '長崎市公式観光サイト「travel nagasaki」' } },
    name: { en: 'Nagasaki Night View from Mt. Inasa', ko: '이나사산에서 본 나가사키 야경', zh: '稻佐山的長崎夜景', ja: '稲佐山から見る長崎の夜景' },
    area: { en: 'Nagasaki City', ko: '나가사키시', zh: '長崎市', ja: '長崎市' },
    summary: {
      en: 'Lights pour down the hillsides on both sides of Nagasaki\'s long, narrow harbor. One of Japan\'s most celebrated night views.',
      ko: '길고 좁은 나가사키 항구를 사이에 두고 양쪽 산비탈을 불빛이 가득 메웁니다. 일본을 대표하는 야경 중 하나입니다.',
      zh: '燈火沿著細長港灣兩側的山坡層層鋪展，是日本最具代表性的夜景之一。',
      ja: '細長い長崎港をはさんで、両側の斜面を街の灯りが埋め尽くします。日本を代表する夜景のひとつ。'
    },
    bestText: {
      en: 'All year. Arrive before sunset to watch the city light up; the air is clearest in winter.',
      ko: '연중. 해 지기 전에 도착하면 도시에 불이 켜지는 모습을 볼 수 있습니다. 겨울에 공기가 가장 맑습니다.',
      zh: '全年皆可。日落前抵達，就能看到城市逐漸亮起燈火。冬季空氣最清澈。',
      ja: '通年。日没前に着けば、街に灯りがともる様子を見られます。空気が澄むのは冬。'
    },
    viewpoint: { en: 'Summit observation deck', ko: '정상 전망대', zh: '山頂展望台', ja: '山頂展望台' },
    warnings: [
      {
        en: 'The Nagasaki Ropeway is the easiest way up. It can stop for maintenance or strong wind — check the official info for hours and the last trip down.',
        ko: '나가사키 로프웨이를 타면 가장 편하게 올라갈 수 있습니다. 점검이나 강풍으로 운휴할 수 있으니 운행 시간과 하행 마지막 편을 공식 정보로 확인하세요.',
        zh: '搭長崎纜車上山最方便。纜車可能因檢修或強風停駛，營運時間與下山末班請確認官方資訊。',
        ja: '長崎ロープウェイで上るのがいちばん手軽です。点検や強風で運休することがあるので、運行時間と下りの最終便を公式情報で確認してください。'
      },
      {
        en: 'It gets cold and windy at the top after dark, even in spring and autumn. Bring an extra layer.',
        ko: '봄가을에도 해가 지면 정상은 춥고 바람이 강합니다. 겉옷을 하나 더 챙기세요.',
        zh: '即使是春秋兩季，入夜後山頂也又冷又有風，請多帶一件外套。',
        ja: '春や秋でも、日が暮れると山頂は冷えて風が強くなります。羽織るものを一枚持っていきましょう。'
      }
    ],
    stays: [
      { name: { en: 'Nagasaki Station area', ko: '나가사키역 주변', zh: '長崎站周邊', ja: '長崎駅周辺' }, mins: 15, mode: 'taxi', query: '長崎駅 ホテル' },
      { name: { en: 'Hamanomachi / Shianbashi', ko: '하마노마치·시안바시', zh: '濱町・思案橋', ja: '浜町・思案橋' }, mins: 20, mode: 'taxi', query: '長崎 浜町 ホテル' }
    ],
    foods: [
      { name: { en: 'Champon', ko: '짬뽕', zh: '強棒麵', ja: 'ちゃんぽん' }, months: ALL_MONTHS, desc: { en: 'Nagasaki\'s thick noodles in a rich pork-and-chicken broth, piled with seafood and vegetables. Contains pork.', ko: '돼지·닭 육수에 굵은 면과 해산물, 채소를 듬뿍 올린 나가사키 명물. 돼지고기가 들어 있습니다.', zh: '長崎名物：粗麵加上大量海鮮與蔬菜，搭配濃郁的豬骨雞骨湯。含豬肉。', ja: '豚骨と鶏がらのスープに太麺、魚介と野菜をたっぷりのせた長崎名物。豚肉を使用。' } },
      { name: { en: 'Sara udon', ko: '사라우동', zh: '皿烏龍麵', ja: '皿うどん' }, months: ALL_MONTHS, desc: { en: 'Crispy fried noodles topped with a thick seafood and vegetable sauce.', ko: '바삭하게 튀긴 면 위에 해산물과 채소를 넣은 걸쭉한 소스를 얹습니다.', zh: '酥脆的炸麵淋上海鮮蔬菜勾芡醬汁。', ja: 'パリパリの揚げ麺に、魚介と野菜のとろみあんをかけたもの。' } },
      { name: { en: 'Castella', ko: '카스텔라', zh: '長崎蛋糕', ja: 'カステラ' }, months: ALL_MONTHS, desc: { en: 'Moist sponge cake introduced by Portuguese traders centuries ago.', ko: '수백 년 전 포르투갈 상인이 전한 촉촉한 카스텔라.', zh: '數百年前由葡萄牙商人傳入的濕潤蜂蜜蛋糕。', ja: '数百年前にポルトガルから伝わった、しっとりした焼き菓子。' } }
    ],
    foodArea: '長崎 浜町'
  },
  {
    id: 'yakushima',
    region: 'kyushu',
    pref: KYUSHU_KAGOSHIMA,
    kids: {
      level: 'caution',
      note: {
        en: 'The trail has slippery rocks, roots, steep sections and stream crossings. Suitable for children used to hiking; hold hands near the water.',
        ko: '산길에는 미끄러운 바위와 나무뿌리, 가파른 구간, 개울 건너기가 있습니다. 산행에 익숙한 아이에게 적합하며, 물가에서는 손을 잡아 주세요.',
        zh: '步道上有濕滑的岩石、樹根、陡坡和需要渡過的溪流，適合習慣健行的孩子。靠近水邊時請牽好手。',
        ja: '山道には滑りやすい岩や木の根、急な所、沢を渡る所があります。山歩きに慣れた子ども向け。水辺では手をつなぎましょう。'
      }
    },
    photo: {"file": "assets/photos/yakushima.webp", "title": "Shiratani Unsui Gorge 18", "author": "Σ64", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0", "page": "https://commons.wikimedia.org/wiki/File:Shiratani_Unsui_Gorge_18.jpg"},
    scene: 'falls',
    lat: 30.384, lng: 130.578,
    kinds: ['nature'],
    time: 'day',
    best: [3, 4, 5, 6, 9, 10, 11],
    timing: { ref: 'fixed', at: 540 },
    dest: '白谷雲水峡',
    official: { url: 'https://yakukan.jp/spot/6985.html', name: { en: 'Yakushima Tourism Association', ko: '야쿠시마 관광협회', zh: '屋久島觀光協會', ja: '屋久島観光協会' } },
    name: { en: 'Moss Forest of Shiratani Unsuikyo', ko: '시라타니운스이쿄의 이끼 숲', zh: '白谷雲水峽的青苔森林', ja: '白谷雲水峡の苔むす森' },
    area: { en: 'Yakushima', ko: '야쿠시마', zh: '屋久島', ja: '屋久島' },
    summary: {
      en: 'An ancient forest where moss covers every rock and root beneath giant cedars. It is often said to have inspired the forest in "Princess Mononoke".',
      ko: '거대한 삼나무 아래 바위와 뿌리가 온통 이끼로 덮인 원시림. 영화 \'원령공주\' 속 숲의 모티브가 되었다고 알려져 있습니다.',
      zh: '巨大杉木之下，岩石與樹根全被青苔覆蓋的古老森林。據說是電影《魔法公主》森林的靈感來源。',
      ja: '巨大な杉の下、岩も木の根も一面の苔に覆われた原生林。映画「もののけ姫」の森のモデルになったといわれます。'
    },
    bestText: {
      en: 'Spring to autumn. The moss is greenest right after rain, and mornings are quieter. Allow around 3 hours round trip to the moss forest.',
      ko: '봄~가을. 비가 그친 직후에 이끼가 가장 푸르고, 아침이 한적합니다. 이끼 숲까지 왕복 약 3시간을 잡으세요.',
      zh: '春季到秋季。雨後青苔最翠綠，早上人較少。往返青苔森林請預留約3小時。',
      ja: '春〜秋。雨上がりは苔がいちばん鮮やかで、朝のほうが静かです。苔むす森まで往復3時間ほどみておきましょう。'
    },
    viewpoint: { en: 'Moss forest (Kokemusu no Mori) trail', ko: '이끼 숲(고케무스 숲) 산책로', zh: '青苔森林（苔蘚之森）步道', ja: '苔むす森の登山道' },
    warnings: [
      {
        en: 'Yakushima is famous for rain. Bring proper rain gear and shoes with grip. Heavy rain can make stream crossings dangerous and close the trail — check the official info.',
        ko: '야쿠시마는 비가 많기로 유명합니다. 제대로 된 우비와 미끄럼 방지 신발을 준비하세요. 큰비가 오면 개울 건너기가 위험해져 산길이 통제될 수 있으니 공식 정보를 확인하세요.',
        zh: '屋久島以多雨聞名，請準備正式雨具與防滑鞋。大雨時渡溪會有危險，步道也可能封閉，請確認官方資訊。',
        ja: '屋久島は雨の多さで有名です。しっかりした雨具と滑りにくい靴を用意しましょう。大雨では沢の渡渉が危険になり、通行止めになることもあるので公式情報を確認してください。'
      },
      {
        en: 'A forest conservation fee is collected at the entrance, and buses to the trailhead are few. Check fees and bus times in advance.',
        ko: '입구에서 숲 보전 협력금을 받으며, 등산로 입구까지 가는 버스는 적습니다. 요금과 버스 시간을 미리 확인하세요.',
        zh: '入口處會收取森林保育協力金，前往登山口的巴士班次也很少。請事先確認費用與巴士時刻。',
        ja: '入口で森林環境整備推進協力金がかかり、登山口へのバスは本数が少ないです。料金とバスの時刻を事前に確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Miyanoura', ko: '미야노우라', zh: '宮之浦', ja: '宮之浦' }, mins: 35, mode: 'bus', query: '屋久島 宮之浦 宿泊' },
      { name: { en: 'Anbo', ko: '안보', zh: '安房', ja: '安房' }, mins: 60, mode: 'taxi', query: '屋久島 安房 宿泊' }
    ],
    foods: [
      { name: { en: 'Flying fish', ko: '날치', zh: '飛魚', ja: 'トビウオ' }, months: ALL_MONTHS, desc: { en: 'Yakushima is known for flying fish, often served deep-fried whole or as sashimi.', ko: '야쿠시마는 날치로 유명하며, 통째로 튀기거나 회로 먹습니다.', zh: '屋久島以飛魚聞名，常整條油炸或做成生魚片。', ja: '屋久島はトビウオの産地。丸ごとの唐揚げや刺身で味わいます。' } },
      { name: { en: 'Kubiore saba', ko: '구비오레 고등어', zh: '折頸鯖魚', ja: '首折れサバ' }, months: ALL_MONTHS, desc: { en: 'Very fresh mackerel, bled on the boat right after the catch and eaten as sashimi.', ko: '잡자마자 배 위에서 피를 뺀 아주 신선한 고등어 회.', zh: '捕獲後立刻在船上放血、極為新鮮的鯖魚生魚片。', ja: '釣ってすぐ船上で血抜きした、鮮度抜群のサバの刺身。' } },
      { name: { en: 'Yakushima shochu', ko: '야쿠시마 소주', zh: '屋久島燒酎', ja: '屋久島の焼酎' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Sweet-potato shochu made on the island with its soft water.', ko: '섬의 부드러운 물로 빚은 고구마 소주.', zh: '用島上的軟水釀製的地瓜燒酎。', ja: '島のやわらかな水でつくる芋焼酎。' } }
    ],
    foodArea: '屋久島 宮之浦'
  },
  {
    id: 'sakurajima',
    region: 'kyushu',
    pref: KYUSHU_KAGOSHIMA,
    kids: {
      level: 'ok',
      note: {
        en: 'If ash is falling, protect children\'s eyes and mouths with glasses and masks.',
        ko: '화산재가 내릴 때는 안경과 마스크로 아이의 눈과 입을 보호하세요.',
        zh: '有火山灰飄落時，請用眼鏡和口罩保護孩子的眼睛和口鼻。',
        ja: '灰が降っているときは、メガネやマスクで子どもの目や口を守りましょう。'
      }
    },
    photo: {"file": "assets/photos/sakurajima.webp", "title": "View of Kagoshima and Sakurajima from Shiroyama", "author": "Christophe95", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:View_of_Kagoshima_and_Sakurajima_from_Shiroyama.jpg"},
    scene: 'town',
    lat: 31.597, lng: 130.552,
    kinds: ['clouds', 'nature'],
    time: 'day',
    best: [10, 11, 12, 1, 2, 3],
    timing: { ref: 'fixed', at: 600 },
    dest: '城山展望所',
    official: { url: 'https://www.kagoshima-yokanavi.jp/spot/10002', name: { en: 'Kagoshima City official tourism site (Kagoshima Convention & Visitors Bureau)', ko: '가고시마시 공식 관광 사이트 (가고시마 컨벤션 뷰로)', zh: '鹿兒島市官方觀光網站（鹿兒島會議觀光局）', ja: 'かごしま市観光ナビ（鹿児島観光コンベンション協会）' } },
    name: { en: 'Sakurajima from Shiroyama', ko: '시로야마에서 본 사쿠라지마', zh: '從城山眺望櫻島', ja: '城山から望む桜島' },
    area: { en: 'Kagoshima City', ko: '가고시마시', zh: '鹿兒島市', ja: '鹿児島市' },
    summary: {
      en: 'An active volcano rising straight out of the bay, right across the water from a city of more than half a million. On many days you can see it puffing smoke.',
      ko: '수십만 명이 사는 도시 바로 건너편, 바다에서 솟아오른 활화산. 연기를 내뿜는 모습을 볼 수 있는 날도 많습니다.',
      zh: '活火山從海灣中拔地而起，就在數十萬人居住的城市對岸。很多日子都能看到它冒著煙。',
      ja: '数十万人が暮らす街の目の前、海から立ち上がる活火山。噴煙を上げる姿が見られる日も少なくありません。'
    },
    bestText: {
      en: 'Oct–Mar. The air is clearer, and the winds usually carry ash away from the city side.',
      ko: '10~3월. 공기가 맑고, 대개 바람이 화산재를 시내 반대쪽으로 날려 보냅니다.',
      zh: '10～3月。空氣較清澈，風向通常也會把火山灰吹離市區。',
      ja: '10〜3月。空気が澄み、風で灰が市街地側に来にくい季節です。'
    },
    viewpoint: { en: 'Shiroyama Observatory', ko: '시로야마 전망대', zh: '城山展望台', ja: '城山展望所' },
    warnings: [
      {
        en: 'Ash fall depends on the wind; in summer it often blows over the city. Check the ash fall forecast and carry a mask or glasses.',
        ko: '화산재는 바람에 따라 내리며, 여름에는 시내 쪽으로 자주 날아옵니다. 강회 예보를 확인하고 마스크나 안경을 챙기세요.',
        zh: '火山灰是否飄落取決於風向，夏季常吹向市區。請確認降灰預報，並攜帶口罩或眼鏡。',
        ja: '降灰は風しだいで、夏は市街地側に来ることが多いです。降灰予報を確認し、マスクやメガネを持っていきましょう。'
      },
      {
        en: 'Sakurajima erupts often. Before visiting the island, check the eruption alert level and any restricted areas in the official info.',
        ko: '사쿠라지마는 자주 분화합니다. 섬에 건너가기 전에 공식 정보로 분화 경계 레벨과 출입 규제 구역을 확인하세요.',
        zh: '櫻島經常噴發。前往島上之前，請透過官方資訊確認噴火警戒等級與管制區域。',
        ja: '桜島はたびたび噴火します。島へ渡る前に、噴火警戒レベルと立入規制の範囲を公式情報で確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Tenmonkan', ko: '덴몬칸', zh: '天文館', ja: '天文館' }, mins: 15, mode: 'bus', query: '天文館 ホテル' },
      { name: { en: 'Kagoshima-Chuo Station area', ko: '가고시마추오역 주변', zh: '鹿兒島中央站周邊', ja: '鹿児島中央駅周辺' }, mins: 20, mode: 'bus', query: '鹿児島中央駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Kurobuta pork', ko: '흑돼지', zh: '黑豬肉', ja: '黒豚' }, months: ALL_MONTHS, desc: { en: 'Kagoshima\'s famous Berkshire pork, often eaten as shabu-shabu or tonkatsu. Contains pork.', ko: '가고시마의 유명한 흑돼지. 샤부샤부나 돈카츠로 많이 먹습니다. 돼지고기입니다.', zh: '鹿兒島著名的黑豬肉，常做成涮涮鍋或炸豬排。含豬肉。', ja: 'しゃぶしゃぶやとんかつで味わう、鹿児島名物の黒豚。豚肉です。' } },
      { name: { en: 'Shirokuma', ko: '시로쿠마', zh: '白熊刨冰', ja: 'しろくま' }, months: ALL_MONTHS, desc: { en: 'Shaved ice with condensed milk and fruit, born in Kagoshima.', ko: '연유와 과일을 얹은 가고시마 태생의 빙수.', zh: '淋上煉乳、擺上水果的刨冰，發源於鹿兒島。', ja: '練乳と果物をのせた、鹿児島生まれのかき氷。' } },
      { name: { en: 'Imo shochu', ko: '고구마 소주', zh: '地瓜燒酎', ja: '芋焼酎' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Kagoshima is Japan\'s heartland of sweet-potato shochu.', ko: '가고시마는 일본 고구마 소주의 본고장입니다.', zh: '鹿兒島是日本地瓜燒酎的大本營。', ja: '鹿児島は芋焼酎の本場。' } }
    ],
    foodArea: '天文館'
  },
  {
    id: 'dazaifu',
    region: 'kyushu',
    pref: KYUSHU_FUKUOKA,
    kids: {
      level: 'ok',
      note: {
        en: 'It gets very crowded in plum season and at New Year. Keep children close.',
        ko: '매화 철과 새해에는 매우 붐빕니다. 아이를 가까이 두세요.',
        zh: '梅花季與新年期間非常擁擠，請讓孩子待在身邊。',
        ja: '梅の季節や正月はとても混みます。子どもから目を離さないでください。'
      }
    },
    photo: {"file": "assets/photos/dazaifu.webp", "title": "Dazaifu-tenmanguu1", "author": "酒呑みおやぢ", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Dazaifu-tenmanguu1.jpg"},
    scene: 'town',
    lat: 33.521, lng: 130.535,
    kinds: ['history', 'flowers'],
    time: 'day',
    best: [2, 3],
    timing: { ref: 'fixed', at: 540 },
    dest: '太宰府天満宮',
    official: { url: 'https://www.dazaifutenmangu.or.jp/', name: { en: 'Dazaifu Tenmangu', ko: '다자이후 덴만구', zh: '太宰府天滿宮', ja: '太宰府天満宮' } },
    name: { en: 'Plum Blossoms at Dazaifu Tenmangu', ko: '다자이후 덴만구의 매화', zh: '太宰府天滿宮的梅花', ja: '太宰府天満宮の梅' },
    area: { en: 'Dazaifu', ko: '다자이후시', zh: '太宰府市', ja: '太宰府市' },
    summary: {
      en: 'The great shrine to Sugawara no Michizane, the god of learning. Thousands of plum trees bloom around its vermilion halls, led by the legendary "flying plum".',
      ko: '학문의 신 스가와라노 미치자네를 모신 큰 신사. 전설의 \'도비우메(날아온 매화)\'를 비롯해 수천 그루의 매화가 붉은 전각을 둘러쌉니다.',
      zh: '供奉學問之神菅原道真的大神社。以傳說中的「飛梅」為首，數千株梅樹環繞著朱紅色的殿宇綻放。',
      ja: '学問の神・菅原道真を祀る大きな神社。伝説の「飛梅」をはじめ、数千本の梅が朱塗りの社殿を彩ります。'
    },
    bestText: {
      en: 'Roughly mid-February to early March for the plums, depending on the year. Come early in the morning to beat the crowds.',
      ko: '매화는 해마다 다르지만 대략 2월 중순~3월 초. 혼잡을 피하려면 아침 일찍 오세요.',
      zh: '梅花大約在2月中旬至3月上旬，每年略有不同。想避開人潮請一早前往。',
      ja: '梅は年によって異なりますが、おおむね2月中旬〜3月上旬。混雑を避けるなら朝早くに。'
    },
    viewpoint: { en: 'Main shrine grounds', ko: '본전 앞 경내', zh: '本殿前境內', ja: '本殿前の境内' },
    warnings: [
      {
        en: 'The main hall has been under a long-term renovation. Check the official info for the current state and for bloom updates before you go.',
        ko: '본전은 장기간 보수 공사를 하고 있습니다. 방문 전에 현재 상황과 개화 정보를 공식 정보로 확인하세요.',
        zh: '本殿正在進行長期整修，出發前請透過官方資訊確認目前狀況與開花情形。',
        ja: '本殿は長期の改修工事が行われています。現在の様子や開花状況は、出かける前に公式情報で確認してください。'
      },
      {
        en: 'Weekends, New Year and the exam season are very busy, and roads jam. Take the Nishitetsu train or a direct bus rather than driving.',
        ko: '주말, 새해, 수험 시즌에는 매우 붐비고 길이 막힙니다. 차보다는 니시테쓰 전철이나 직행버스를 이용하세요.',
        zh: '週末、新年及考季人潮洶湧，道路也會塞車。建議搭西鐵電車或直達巴士，不要開車。',
        ja: '週末や正月、受験シーズンは大変混雑し、道路も渋滞します。車より西鉄電車や直行バスを利用しましょう。'
      }
    ],
    stays: [
      { name: { en: 'Futsukaichi Onsen', ko: '후쓰카이치 온천', zh: '二日市溫泉', ja: '二日市温泉' }, mins: 15, mode: 'train', query: '二日市温泉 旅館' },
      { name: { en: 'Tenjin, Fukuoka', ko: '후쿠오카 덴진', zh: '福岡天神', ja: '福岡・天神' }, mins: 30, mode: 'train', query: '天神 ホテル' },
      { name: { en: 'Hakata Station area', ko: '하카타역 주변', zh: '博多站周邊', ja: '博多駅周辺' }, mins: 40, mode: 'bus', query: '博多駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Umegae mochi', ko: '우메가에모치', zh: '梅枝餅', ja: '梅ヶ枝餅' }, months: ALL_MONTHS, desc: { en: 'Grilled rice cakes filled with sweet red bean paste, sold hot along the approach.', ko: '팥소를 넣어 구운 떡. 참배길에서 갓 구운 것을 팝니다.', zh: '包著紅豆餡的烤麻糬，參道上就能買到現烤的。', ja: 'あんこ入りの焼き餅。参道で焼きたてが買えます。' } },
      { name: { en: 'Hakata ramen', ko: '하카타 라멘', zh: '博多拉麵', ja: '博多ラーメン' }, months: ALL_MONTHS, desc: { en: 'Thin noodles in creamy pork-bone broth. Contains pork.', ko: '진한 돼지 뼈 육수에 가는 면. 돼지고기가 들어 있습니다.', zh: '濃郁豚骨湯配細麵。含豬肉。', ja: '濃厚な豚骨スープに細麺。豚肉を使用。' } },
      { name: { en: 'Mentaiko', ko: '명란젓', zh: '明太子', ja: '明太子' }, months: ALL_MONTHS, desc: { en: 'Spicy marinated pollock roe, Fukuoka\'s best-known souvenir.', ko: '매콤하게 절인 명태알. 후쿠오카의 대표 기념품입니다.', zh: '辣味醃漬鱈魚卵，是福岡最有名的伴手禮。', ja: 'スケトウダラの卵を辛く漬けた、福岡を代表するみやげ。' } }
    ],
    foodArea: '太宰府天満宮 参道'
  },
  {
    id: 'kouri-bridge',
    region: 'kyushu',
    pref: KYUSHU_OKINAWA,
    kids: {
      level: 'caution',
      note: {
        en: 'Watch children at the water\'s edge, and only swim where it is allowed. The sun is strong, so bring hats and sunscreen.',
        ko: '물가에서는 아이를 잘 지켜보고, 수영은 허용된 곳에서만 하세요. 햇볕이 강하니 모자와 자외선 차단제를 챙기세요.',
        zh: '在水邊請看好孩子，只在允許游泳的地方下水。陽光強烈，請準備帽子和防曬乳。',
        ja: '水辺では子どもから目を離さず、泳ぐのは遊泳できる場所だけに。日差しが強いので帽子と日焼け止めを。'
      }
    },
    photo: {"file": "assets/photos/kouri-bridge.webp", "title": "Kouri Bridge (15130568259)", "author": "Takuya ASADA", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:Kouri_Bridge_(15130568259).jpg"},
    scene: 'sea',
    lat: 26.6866, lng: 128.0173,
    kinds: ['sea'],
    time: 'day',
    best: [4, 5, 6, 7, 8, 9, 10],
    timing: { ref: 'fixed', at: 660 },
    dest: '古宇利大橋',
    official: { url: 'https://www.nakijinson.jp/', name: { en: 'Nakijin Village Tourism Association', ko: '나키진손 관광협회', zh: '今歸仁村觀光協會', ja: '今帰仁村観光協会' } },
    name: { en: 'Kouri Bridge and Kouri Island', ko: '고우리 대교와 고우리섬', zh: '古宇利大橋與古宇利島', ja: '古宇利大橋と古宇利島' },
    area: { en: 'Nakijin (northern Okinawa)', ko: '나키진손 (오키나와 북부)', zh: '今歸仁村（沖繩北部）', ja: '今帰仁村（沖縄本島北部）' },
    summary: {
      en: 'A bridge nearly 2 km long runs straight across turquoise shallows to a small island with white-sand beaches.',
      ko: '약 2km 길이의 다리가 에메랄드빛 얕은 바다를 가로질러 하얀 모래 해변이 있는 작은 섬으로 곧게 뻗어 있습니다.',
      zh: '長近2公里的大橋筆直橫越碧綠淺海，通往擁有白沙海灘的小島。',
      ja: '全長約2kmの橋が、エメラルド色の浅い海をまっすぐ渡り、白い砂浜の小さな島へと続きます。'
    },
    bestText: {
      en: 'Apr–Oct. The sea looks most vivid around midday on sunny days.',
      ko: '4~10월. 맑은 날 한낮에 바다 색이 가장 선명합니다.',
      zh: '4～10月。晴天的中午前後，海水顏色最鮮豔。',
      ja: '4〜10月。晴れた日の昼ごろが、いちばん海の色が鮮やか。'
    },
    viewpoint: { en: 'Kouri Beach / bridge walkway', ko: '고우리 비치 / 다리 보도', zh: '古宇利海灘／大橋人行道', ja: '古宇利ビーチ・橋の歩道' },
    warnings: [
      {
        en: 'Do not stop your car on the bridge. Park at either end and walk out on the sidewalk for photos.',
        ko: '다리 위에 차를 세우지 마세요. 양쪽 끝에 주차한 뒤 보도로 걸어가 사진을 찍으세요.',
        zh: '請勿在橋上停車。請將車停在橋的兩端，再走人行道過去拍照。',
        ja: '橋の上で車を止めないでください。橋のたもとに止め、歩道を歩いて撮影しましょう。'
      },
      {
        en: 'Buses are few, so most visitors rent a car. Typhoons (mainly Jul–Oct) can disrupt travel — check the forecast and leave spare days.',
        ko: '버스가 적어 대부분 렌터카를 이용합니다. 태풍(주로 7~10월)으로 교통이 끊길 수 있으니 예보를 확인하고 일정에 여유를 두세요.',
        zh: '巴士班次少，大多數遊客會租車。颱風（主要在7～10月）可能影響交通，請留意預報並預留彈性天數。',
        ja: 'バスは少なく、レンタカーで訪れる人がほとんどです。台風（主に7〜10月）で移動に影響が出ることもあるので、予報を確認し日程に余裕を。'
      }
    ],
    stays: [
      { name: { en: 'Kouri Island', ko: '고우리섬', zh: '古宇利島', ja: '古宇利島' }, mins: 10, mode: 'walk', query: '古宇利島 宿泊' },
      { name: { en: 'Motobu', ko: '모토부', zh: '本部', ja: '本部町' }, mins: 25, mode: 'taxi', query: '本部町 ホテル' },
      { name: { en: 'Nago', ko: '나고', zh: '名護', ja: '名護' }, mins: 40, mode: 'taxi', query: '名護 ホテル' }
    ],
    foods: [
      { name: { en: 'Okinawa soba', ko: '오키나와 소바', zh: '沖繩麵', ja: '沖縄そば' }, months: ALL_MONTHS, desc: { en: 'Thick wheat noodles in pork-and-bonito broth, topped with stewed pork. Contains pork.', ko: '돼지고기·가쓰오 육수에 굵은 밀면과 조린 돼지고기를 얹습니다. 돼지고기가 들어 있습니다.', zh: '粗小麥麵配豬骨柴魚高湯，再放上滷豬肉。含豬肉。', ja: '豚とかつおのだしに太い小麦麺、煮込んだ豚肉をのせて。豚肉を使用。' } },
      { name: { en: 'Sea urchin', ko: '성게', zh: '海膽', ja: 'ウニ' }, months: [6, 7, 8], desc: { en: 'Kouri Island is known for local sea urchin in early summer, often served over rice.', ko: '고우리섬은 초여름 성게로 유명하며, 밥 위에 얹어 먹는 경우가 많습니다.', zh: '古宇利島以初夏的海膽聞名，常做成海膽蓋飯。', ja: '古宇利島は初夏のウニで知られ、丼で味わうことが多いです。' } },
      { name: { en: 'Awamori', ko: '아와모리', zh: '泡盛', ja: '泡盛' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Okinawa\'s traditional distilled rice spirit.', ko: '쌀로 빚은 오키나와 전통 증류주.', zh: '以米釀製的沖繩傳統蒸餾酒。', ja: '米からつくる沖縄の伝統的な蒸留酒。' } }
    ],
    foodArea: '古宇利島'
  },
  {
    id: 'sarakurayama',
    region: 'kyushu',
    pref: KYUSHU_FUKUOKA,
    kids: {
      level: 'ok',
      note: {
        en: 'The summit is dark and windy at night and colder than the city. Bring a jacket for children and hold hands on the deck stairs.',
        ko: '밤의 정상은 어둡고 바람이 강하며 시내보다 춥습니다. 아이에게 겉옷을 챙기고 전망대 계단에서는 손을 잡아 주세요.',
        zh: '夜晚的山頂又暗風又大，也比市區冷。請幫孩子準備外套，在展望台階梯上牽好手。',
        ja: '夜の山頂は暗く風が強く、街より冷えます。子どもには上着を用意し、展望台の階段では手をつなぎましょう。'
      }
    },
    photo: {"file": "assets/photos/sarakurayama.webp", "title": "Night Views from Mount Sarakura 20170527-7", "author": "Suicasmo", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Night_Views_from_Mount_Sarakura_20170527-7.jpg"},
    scene: 'night',
    lat: 33.847, lng: 130.797,
    kinds: ['night'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: 30 },
    dest: '皿倉山展望台',
    official: { url: 'https://www.sarakurayama-cablecar.co.jp/', name: { en: 'Sarakurayama Cable Car (Sarakura Tozan Railway)', ko: '사라쿠라야마 케이블카 (사라쿠라 등산철도)', zh: '皿倉山纜車（皿倉登山鐵道）', ja: '皿倉山ケーブルカー（皿倉登山鉄道）' } },
    name: { en: 'Kitakyushu Night View from Mt. Sarakura', ko: '사라쿠라야마에서 본 기타큐슈 야경', zh: '皿倉山的北九州夜景', ja: '皿倉山から見る北九州の夜景' },
    area: { en: 'Yahatahigashi, Kitakyushu', ko: '기타큐슈시 야하타히가시구', zh: '北九州市八幡東區', ja: '北九州市八幡東区' },
    summary: {
      en: 'From the 622 m summit, the lights of Kitakyushu\'s factories, harbors and Dokai Bay spread out below. Ride a cable car and then a slope car to the top. Counted among the "new three major night views of Japan".',
      ko: '해발 622m 정상에서 기타큐슈의 공장과 항구, 도카이만의 불빛이 발아래 펼쳐집니다. 케이블카와 슬로프카를 갈아타고 올라갑니다. \'신 일본 3대 야경\' 중 하나로 꼽힙니다.',
      zh: '從海拔622公尺的山頂，俯瞰北九州的工廠、港口與洞海灣燈火。搭乘纜車再轉斜坡車即可登頂。名列「新日本三大夜景」。',
      ja: '標高622mの山頂から、北九州の工場や港、洞海湾の灯りが眼下に広がります。ケーブルカーとスロープカーを乗り継いで山頂へ。「新日本三大夜景」のひとつ。'
    },
    bestText: {
      en: 'All year. Arrive before sunset to see the sky fade and the city light up; the air is clearest in winter.',
      ko: '연중. 해 지기 전에 도착하면 하늘이 물들고 도시에 불이 켜지는 모습을 볼 수 있습니다. 겨울에 공기가 가장 맑습니다.',
      zh: '全年皆可。日落前抵達，就能看到天色漸暗、城市亮起燈火。冬季空氣最清澈。',
      ja: '通年。日没前に着けば、空の色の移り変わりと街に灯りがともる様子を見られます。空気が澄むのは冬。'
    },
    viewpoint: { en: 'Summit observation deck', ko: '정상 전망대', zh: '山頂展望台', ja: '山頂展望台' },
    warnings: [
      {
        en: 'The cable car and slope car usually do not run on Tuesdays (except public holidays) and also stop on some maintenance days. The last trip up is usually earlier in Nov–Mar than in Apr–Oct — check the official timetable.',
        ko: '케이블카와 슬로프카는 보통 화요일(공휴일 제외)에 운휴하며, 점검으로 쉬는 날도 있습니다. 상행 마지막 편은 보통 4~10월보다 11~3월이 이르니 공식 시간표를 확인하세요.',
        zh: '纜車與斜坡車通常週二（國定假日除外）停駛，也會因檢修停駛。上山末班車在11～3月通常比4～10月早，請確認官方時刻表。',
        ja: 'ケーブルカーとスロープカーは通常火曜日（祝日を除く）が運休で、点検による運休日もあります。上りの最終便は4〜10月より11〜3月のほうが早いので、公式の時刻表を確認してください。'
      },
      {
        en: 'Clouds or fog can hide the view completely. The operator runs a live camera on its website — check it before you go up.',
        ko: '구름이나 안개로 경치가 전혀 보이지 않을 때도 있습니다. 운영사 웹사이트의 라이브 카메라로 미리 확인하세요.',
        zh: '雲霧有時會完全遮住景色。營運公司官網有即時影像，上山前請先確認。',
        ja: '雲や霧で何も見えないこともあります。運営会社のサイトにライブカメラがあるので、上る前に確認しましょう。'
      }
    ],
    stays: [
      { name: { en: 'Yahata Station area', ko: '야하타역 주변', zh: '八幡站周邊', ja: '八幡駅周辺' }, mins: 25, mode: 'cable', query: '八幡駅 ホテル' },
      { name: { en: 'Kokura', ko: '고쿠라', zh: '小倉', ja: '小倉' }, mins: 45, mode: 'train', query: '小倉駅 ホテル' },
      { name: { en: 'Hakata Station area', ko: '하카타역 주변', zh: '博多站周邊', ja: '博多駅周辺' }, mins: 75, mode: 'train', query: '博多駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Yaki curry', ko: '야키 카레', zh: '焗烤咖哩', ja: '焼きカレー' }, months: ALL_MONTHS, desc: { en: 'Curry rice topped with cheese and egg and baked in the oven — a Kitakyushu favorite born in Mojiko.', ko: '카레라이스에 치즈와 달걀을 얹어 오븐에 구운 요리. 모지코에서 생겨난 기타큐슈의 명물입니다.', zh: '咖哩飯鋪上起司與雞蛋後送進烤箱焗烤，是發源於門司港的北九州名物。', ja: 'カレーライスにチーズや卵をのせてオーブンで焼いた、門司港生まれの北九州名物。' } },
      { name: { en: 'Nukadaki', ko: '누카다키', zh: '米糠燉魚', ja: 'ぬかだき' }, months: ALL_MONTHS, desc: { en: 'Sardines or mackerel simmered with nukamiso (fermented rice bran) — a home-style dish of Kokura.', ko: '정어리나 고등어를 쌀겨 된장(누카미소)과 함께 조린 고쿠라의 가정 요리.', zh: '以米糠醬燉煮沙丁魚或鯖魚，是小倉的家常菜。', ja: 'イワシやサバをぬか床（ぬかみそ）で炊いた、小倉の家庭の味。' } }
    ],
    foodArea: '北九州 小倉'
  },
  {
    id: 'kurokawa-onsen',
    region: 'kyushu',
    pref: KYUSHU_KUMAMOTO,
    kids: {
      level: 'ok',
      note: {
        en: 'Some baths are very hot and the stone paths are slippery. A cheaper children\'s pass is sold; check each inn\'s rules for small children.',
        ko: '일부 탕은 매우 뜨겁고 돌길은 미끄럽습니다. 어린이용 입탕 데가타가 더 저렴하게 판매되며, 어린아이 입욕 규칙은 각 료칸에 확인하세요.',
        zh: '部分浴池水溫很高，石板路也很滑。另有價格較便宜的兒童入湯手形，幼童能否入浴請向各旅館確認。',
        ja: '熱いお湯や滑りやすい石の道があります。こども用の入湯手形もあります。小さな子どもの入浴ルールは各旅館に確認しましょう。'
      }
    },
    photo: {"file": "assets/photos/kurokawa-onsen.webp", "title": "Street in Kurokawa Onsen", "author": "Tzu-hsun, Hsu", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Street_in_Kurokawa_Onsen.jpg"},
    scene: 'onsen',
    lat: 33.0777, lng: 131.1419,
    kinds: ['onsen', 'nature'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 600 },
    dest: '黒川温泉',
    official: { url: 'https://www.kurokawaonsen.or.jp/', name: { en: 'Kurokawa Onsen Ryokan Association', ko: '구로카와 온천 관광여관협동조합', zh: '黑川溫泉觀光旅館協同組合', ja: '黒川温泉観光旅館協同組合' } },
    name: { en: 'Kurokawa Onsen', ko: '구로카와 온천', zh: '黑川溫泉', ja: '黒川温泉' },
    area: { en: 'Minamioguni (Aso area)', ko: '미나미오구니마치 (아소 지역)', zh: '南小國町（阿蘇地區）', ja: '南小国町（阿蘇地域）' },
    summary: {
      en: 'About 30 inns line a small river in a wooded valley. Buy a wooden "nyuto tegata" pass and hop between the outdoor baths of different inns.',
      ko: '숲에 둘러싸인 계곡의 작은 강을 따라 약 30곳의 료칸이 늘어서 있습니다. 나무로 된 \'입탕 데가타\'를 사서 여러 료칸의 노천탕을 돌아봅니다.',
      zh: '約30間旅館沿著森林山谷中的小河而建。買一塊木製的「入湯手形」，就能到不同旅館巡遊露天浴池。',
      ja: '森に囲まれた谷の小さな川沿いに、約30軒の旅館が並びます。木の「入湯手形」を買って、旅館の露天風呂をめぐりましょう。'
    },
    bestText: {
      en: 'All year. Fresh green in May–Jun and autumn leaves in November. In winter the riverside is usually lit with bamboo lanterns in the evenings.',
      ko: '연중. 5~6월에는 신록, 11월에는 단풍. 겨울 저녁에는 보통 강가에 대나무 등불이 밝혀집니다.',
      zh: '全年皆可。5～6月新綠、11月紅葉。冬季傍晚河岸通常會點亮竹燈籠。',
      ja: '通年。5〜6月は新緑、11月は紅葉。冬の夜は例年、川沿いに竹の灯りがともります。'
    },
    viewpoint: { en: 'Riverside streets and the inns\' outdoor baths', ko: '강가 거리와 료칸 노천탕', zh: '河畔街道與各旅館露天浴池', ja: '川沿いの温泉街・旅館の露天風呂' },
    warnings: [
      {
        en: 'The pass (usually 1,500 yen for 3 baths, valid 6 months) is for day visits. Bathing hours differ by inn and some baths close on certain days — check the official day-bath status before you go.',
        ko: '입탕 데가타(보통 1,500엔에 3곳, 6개월 유효)는 당일 입욕용입니다. 입욕 시간은 료칸마다 다르고 쉬는 날이 있는 탕도 있으니, 방문 전에 공식 당일 입욕 정보를 확인하세요.',
        zh: '入湯手形（通常1,500日圓可泡3處，效期6個月）用於純泡湯。入浴時間各旅館不同，部分浴池也有公休日，出發前請確認官方的純泡湯資訊。',
        ja: '入湯手形（通常1,500円で3か所、有効期限6か月）は日帰り入浴用です。入浴時間は旅館ごとに異なり、休みの日がある露天風呂もあるので、出かける前に公式の日帰り入浴状況を確認してください。'
      },
      {
        en: 'Kurokawa is deep in the mountains and buses are few — mainly highway buses from Fukuoka or Kumamoto and the Kyushu Odan bus. Book seats in advance, or rent a car.',
        ko: '구로카와는 깊은 산속에 있어 버스가 적습니다. 주로 후쿠오카나 구마모토에서 오는 고속버스와 규슈 횡단 버스를 이용하니 좌석을 미리 예약하거나 렌터카를 이용하세요.',
        zh: '黑川位於深山之中，巴士班次很少，主要是從福岡或熊本出發的高速巴士及九州橫斷巴士。請事先訂位或租車前往。',
        ja: '黒川は山深く、バスの本数は少ないです。主に福岡や熊本からの高速バスや九州横断バスを利用するので、座席は事前に予約するか、レンタカーで訪れましょう。'
      }
    ],
    stays: [
      { name: { en: 'Kurokawa Onsen (ryokan)', ko: '구로카와 온천 (료칸)', zh: '黑川溫泉（旅館）', ja: '黒川温泉（旅館）' }, mins: 5, mode: 'walk', query: '黒川温泉 旅館' },
      { name: { en: 'Uchinomaki Onsen', ko: '우치노마키 온천', zh: '內牧溫泉', ja: '内牧温泉' }, mins: 40, mode: 'taxi', query: '内牧温泉 旅館' },
      { name: { en: 'Yufuin', ko: '유후인', zh: '由布院', ja: '由布院' }, mins: 100, mode: 'bus', query: '由布院温泉 旅館' }
    ],
    foods: [
      { name: { en: 'Aso akaushi beef', ko: '아소 아카우시', zh: '阿蘇赤牛', ja: '阿蘇のあか牛' }, months: ALL_MONTHS, desc: { en: 'Lean, tender beef from brown cattle grazed on Aso\'s grasslands, often served at Kurokawa\'s inns.', ko: '아소 초원에서 방목한 갈색 소의 담백하고 부드러운 고기. 구로카와의 료칸에서도 자주 나옵니다.', zh: '在阿蘇草原放牧的褐毛牛，肉質精瘦軟嫩，黑川的旅館也常端上桌。', ja: '阿蘇の草原で放牧される褐毛の牛。赤身がやわらかく、黒川の宿でもよく出されます。' } },
      { name: { en: 'Basashi', ko: '바사시', zh: '馬肉生魚片', ja: '馬刺し' }, months: ALL_MONTHS, desc: { en: 'Kumamoto\'s famous raw horse meat, eaten with sweet soy sauce, ginger and garlic.', ko: '단 간장과 생강, 마늘을 곁들여 먹는 구마모토 명물 말고기 회.', zh: '熊本名產生馬肉片，搭配甜醬油、薑和大蒜食用。', ja: '甘口の醤油にしょうがやにんにくを添えて食べる、熊本名物の馬肉の刺身。' } }
    ],
    foodArea: '黒川温泉'
  }
);
