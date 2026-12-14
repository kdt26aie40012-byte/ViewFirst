// 北海道の景色（美瑛・富良野・小樽）
var HOKKAIDO_PREF = { en: 'Hokkaido', ko: '홋카이도', zh: '北海道', ja: '北海道' };

SPOTS.push(
  {
    id: 'aoiike',
    region: 'hokkaido',
    pref: HOKKAIDO_PREF,
    kids: {
      level: 'ok',
      note: {
        en: 'Stay on the path around the pond and keep small children away from the water\'s edge.',
        ko: '연못 주변 산책로를 벗어나지 말고, 어린아이가 물가에 가까이 가지 않도록 해 주세요.',
        zh: '請走在池畔步道上，別讓年幼孩子靠近水邊。',
        ja: '池のまわりの遊歩道から外れず、小さな子どもは水辺に近づけないようにしましょう。'
      }
    },
    photo: {"file": "assets/photos/aoiike.webp", "title": "Aoi-ike 20230712 01", "author": "LR0725", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Aoi-ike_20230712_01.jpg"},
    scene: 'falls',
    lat: 43.494, lng: 142.614,
    kinds: ['nature'],
    time: 'day',
    best: [5, 6, 7, 8, 9, 10],
    timing: { ref: 'fixed', at: 600 },
    dest: '白金青い池',
    official: { url: 'https://www.biei-hokkaido.jp/ja/shirogane-blue-pond', name: { en: 'Biei Tourism Association', ko: '비에이초 관광협회', zh: '美瑛町觀光協會', ja: '美瑛町観光協会' } },
    name: { en: 'Shirogane Blue Pond', ko: '시로가네 푸른 연못', zh: '白金青池', ja: '白金青い池' },
    area: { en: 'Biei', ko: '비에이초', zh: '美瑛町', ja: '美瑛町' },
    summary: {
      en: 'Bare larch trunks standing in milky turquoise water at the foot of the Tokachi volcanoes. The colour shifts with the light and weather.',
      ko: '도카치 화산 기슭, 우윳빛 청록색 물속에 메마른 낙엽송 줄기가 서 있습니다. 빛과 날씨에 따라 물빛이 달라집니다.',
      zh: '十勝火山群山腳下，枯立的落葉松矗立在乳白色的青綠池水中。池水顏色會隨光線與天氣變化。',
      ja: '十勝岳のふもと、乳白色がかった青い水に枯れたカラマツが立ち並ぶ。光や天気で色が変わります。'
    },
    bestText: {
      en: 'May–Oct. The blue is most vivid on calm, sunny mornings. In winter the pond freezes and is lit up in the evenings.',
      ko: '5~10월. 바람 없고 맑은 아침에 푸른빛이 가장 선명합니다. 겨울에는 연못이 얼고 저녁에 라이트업을 합니다.',
      zh: '5～10月。無風晴朗的早晨，藍色最鮮明。冬季池面結冰，晚上會有點燈活動。',
      ja: '5〜10月。風がなく晴れた午前中は青がいちばん鮮やか。冬は池が凍り、夜にライトアップされます。'
    },
    viewpoint: { en: 'Pond-side walking path', ko: '연못가 산책로', zh: '池畔步道', ja: '池沿いの遊歩道' },
    warnings: [
      {
        en: 'Buses from Biei Station are infrequent. Check the timetable for your return trip.',
        ko: '비에이역에서 출발하는 버스는 편수가 적습니다. 돌아오는 버스 시간을 확인하세요.',
        zh: '從美瑛站出發的巴士班次不多，請先確認回程時刻。',
        ja: '美瑛駅からのバスは本数が少ないので、帰りの時刻を確認しておきましょう。'
      },
      {
        en: 'The winter light-up runs only on set dates and hours. Check the official information before you go.',
        ko: '겨울 라이트업은 정해진 기간과 시간에만 진행됩니다. 출발 전 공식 정보를 확인하세요.',
        zh: '冬季點燈只在特定期間與時段舉行，出發前請查看官方資訊。',
        ja: '冬のライトアップは期間・時間が決まっています。公式情報で確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Shirogane Onsen', ko: '시로가네 온천', zh: '白金溫泉', ja: '白金温泉' }, mins: 10, mode: 'bus', query: '白金温泉 宿泊' },
      { name: { en: 'Biei (near JR Biei Sta.)', ko: '비에이 (JR 비에이역 주변)', zh: '美瑛（JR美瑛站周邊）', ja: '美瑛（JR美瑛駅周辺）' }, mins: 20, mode: 'bus', query: '美瑛駅 宿泊' },
      { name: { en: 'Asahikawa', ko: '아사히카와', zh: '旭川', ja: '旭川' }, mins: 60, mode: 'taxi', query: '旭川駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Biei curry udon', ko: '비에이 카레 우동', zh: '美瑛咖哩烏龍麵', ja: '美瑛カレーうどん' }, months: ALL_MONTHS, desc: { en: 'Thick udon with curry dipping sauce, made with local wheat.', ko: '지역산 밀로 만든 굵은 우동을 카레에 찍어 먹습니다.', zh: '用當地小麥製作的粗烏龍麵，搭配咖哩沾醬。', ja: '地元産小麦のうどんをカレーにつけて食べるご当地グルメ。' } },
      { name: { en: 'Biei sweet corn', ko: '비에이 옥수수', zh: '美瑛玉米', ja: '美瑛のとうもろこし' }, months: [8, 9], desc: { en: 'Sweet summer corn from the hill farms.', ko: '언덕 농장에서 자란 달콤한 여름 옥수수.', zh: '丘陵農田種出的香甜夏季玉米。', ja: '丘の畑で育つ甘い夏のとうもろこし。' } }
    ],
    foodArea: '美瑛'
  },
  {
    id: 'furano-lavender',
    region: 'hokkaido',
    pref: HOKKAIDO_PREF,
    kids: { level: 'ok' },
    photo: {"file": "assets/photos/furano-lavender.webp", "title": "Tomita Farm and Mt Tokachi in the morning (52278216684)", "author": "Big Ben in Japan from Kawasaki, Japan", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "page": "https://commons.wikimedia.org/wiki/File:Tomita_Farm_and_Mt_Tokachi_in_the_morning_(52278216684).jpg"},
    scene: 'grass',
    lat: 43.418, lng: 142.427,
    kinds: ['flowers'],
    time: 'day',
    best: [7],
    timing: { ref: 'fixed', at: 510 },
    dest: 'ファーム富田',
    official: { url: 'https://www.farm-tomita.co.jp/', name: { en: 'Farm Tomita', ko: '팜 도미타', zh: '富田農場', ja: 'ファーム富田' } },
    name: { en: 'Lavender Fields of Farm Tomita', ko: '팜 도미타의 라벤더 밭', zh: '富田農場的薰衣草田', ja: 'ファーム富田のラベンダー畑' },
    area: { en: 'Nakafurano', ko: '나카후라노초', zh: '中富良野町', ja: '中富良野町' },
    summary: {
      en: 'Hillside rows of purple lavender and striped flower beds, with the Tokachi mountain range on the horizon.',
      ko: '언덕을 물들인 보랏빛 라벤더와 줄무늬 꽃밭, 그 너머로 도카치 연봉이 펼쳐집니다.',
      zh: '山坡上整排紫色薰衣草與彩虹般的條紋花田，遠方是十勝連峰。',
      ja: '丘を染める紫のラベンダーと縞模様の花畑。遠くに十勝岳連峰が見えます。'
    },
    bestText: {
      en: 'July, usually peaking mid-month. Come in the morning, before the tour buses arrive.',
      ko: '7월, 보통 중순이 절정입니다. 단체 버스가 오기 전 아침에 방문하세요.',
      zh: '7月，通常中旬最盛。建議趁旅遊團巴士抵達前的早上前往。',
      ja: '7月、見頃のピークは例年中旬ごろ。団体バスが来る前の朝がおすすめ。'
    },
    viewpoint: { en: 'Hillside lavender fields', ko: '언덕 위 라벤더 밭', zh: '山坡上的薰衣草田', ja: '丘のラベンダー畑' },
    warnings: [
      {
        en: 'July is very crowded and parking fills up. Consider the summer-only trains to the farm\'s nearest station.',
        ko: '7월에는 매우 붐비고 주차장이 금방 찹니다. 여름에만 운행하는 열차로 가까운 역까지 가는 방법도 고려하세요.',
        zh: '7月人潮眾多，停車場很快就滿。可考慮搭乘夏季限定列車前往最近的車站。',
        ja: '7月は非常に混み、駐車場もすぐ満車になります。夏季限定の列車で最寄り駅へ行く方法も検討しましょう。'
      },
      {
        en: 'Bloom timing changes every year. Check the farm\'s flower updates before you go.',
        ko: '개화 시기는 해마다 다릅니다. 출발 전 농장의 개화 정보를 확인하세요.',
        zh: '花期每年不同，出發前請查看農場的花況資訊。',
        ja: '開花時期は年によって違います。農場の開花情報を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Nakafurano', ko: '나카후라노', zh: '中富良野', ja: '中富良野' }, mins: 5, mode: 'taxi', query: '中富良野 宿泊' },
      { name: { en: 'Furano', ko: '후라노', zh: '富良野', ja: '富良野' }, mins: 20, mode: 'taxi', query: '富良野駅 ホテル' },
      { name: { en: 'Asahikawa', ko: '아사히카와', zh: '旭川', ja: '旭川' }, mins: 75, mode: 'train', query: '旭川駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Lavender soft-serve', ko: '라벤더 소프트아이스크림', zh: '薰衣草霜淇淋', ja: 'ラベンダーソフトクリーム' }, months: [6, 7, 8, 9], desc: { en: 'A pale purple ice cream that is a Furano summer classic.', ko: '연보라색의 후라노 여름 명물 아이스크림.', zh: '淡紫色的霜淇淋，富良野夏天的經典滋味。', ja: '淡い紫色の、富良野の夏の定番。' } },
      { name: { en: 'Furano melon', ko: '후라노 멜론', zh: '富良野哈密瓜', ja: '富良野メロン' }, months: [6, 7, 8], desc: { en: 'Juicy orange-fleshed melon grown in the Furano basin.', ko: '후라노 분지에서 자란 과즙 많은 주황빛 멜론.', zh: '富良野盆地種植、果肉橙紅多汁的哈密瓜。', ja: '富良野盆地で育つ、果汁たっぷりの赤肉メロン。' } },
      { name: { en: 'Furano wine', ko: '후라노 와인', zh: '富良野葡萄酒', ja: 'ふらのワイン' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Wine made from grapes grown around Furano.', ko: '후라노 일대에서 자란 포도로 만든 와인.', zh: '以富良野一帶栽種的葡萄釀造。', ja: '富良野周辺で育ったぶどうのワイン。' } }
    ],
    foodArea: '中富良野 富良野'
  },
  {
    id: 'otaru-canal',
    region: 'hokkaido',
    pref: HOKKAIDO_PREF,
    kids: {
      level: 'ok',
      note: {
        en: 'The canal-side path is close to the water. Hold small children\'s hands.',
        ko: '운하 옆 산책로는 물과 가깝습니다. 어린아이의 손을 잡아 주세요.',
        zh: '運河旁的步道離水面很近，請牽好年幼孩子的手。',
        ja: '運河沿いの散策路は水面に近いので、小さな子どもとは手をつなぎましょう。'
      }
    },
    photo: {"file": "assets/photos/otaru-canal.webp", "title": "Otaru-Unga", "author": "Sh1019", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Otaru-Unga.jpg"},
    scene: 'night',
    lat: 43.1978, lng: 141.0033,
    kinds: ['night', 'history'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: 20 },
    dest: '小樽運河 浅草橋',
    official: { url: 'https://otaru.gr.jp/shop/otarucanal', name: { en: 'Otaru Tourism Association', ko: '오타루 관광협회', zh: '小樽觀光協會', ja: '小樽観光協会' } },
    name: { en: 'Otaru Canal at Dusk', ko: '해 질 녘의 오타루 운하', zh: '黃昏的小樽運河', ja: '夕暮れの小樽運河' },
    area: { en: 'Otaru', ko: '오타루시', zh: '小樽市', ja: '小樽市' },
    summary: {
      en: 'Old stone warehouses line the canal, and the gas lamps along the promenade come on as the sky turns deep blue.',
      ko: '운하를 따라 오래된 석조 창고가 늘어서 있고, 하늘이 짙푸르게 물들 무렵 산책로의 가스등이 켜집니다.',
      zh: '運河沿岸排列著古老的石造倉庫，天色轉為深藍時，步道上的煤氣燈一盞盞亮起。',
      ja: '運河沿いに古い石造倉庫が並び、空が深い青に変わるころ散策路のガス灯がともります。'
    },
    bestText: {
      en: 'All year. Winter adds snow, and in February the Otaru Snow Light Path festival fills the canal with candles.',
      ko: '연중. 겨울에는 눈이 더해지고, 2월 \'오타루 유키아카리노미치\' 축제 때는 운하가 촛불로 가득합니다.',
      zh: '全年皆可。冬季有雪景，2月的「小樽雪燈之路」期間，運河會點滿燭光。',
      ja: '通年。冬は雪景色、2月の「小樽雪あかりの路」では運河がろうそくの灯りに包まれます。'
    },
    viewpoint: { en: 'Asakusa Bridge', ko: '아사쿠사바시 다리', zh: '淺草橋', ja: '浅草橋' },
    warnings: [
      {
        en: 'Sidewalks are often icy from December to March. Wear shoes with good grip.',
        ko: '12~3월에는 보도가 자주 얼어 있습니다. 미끄럼 방지가 되는 신발을 신으세요.',
        zh: '12～3月人行道經常結冰，請穿防滑的鞋子。',
        ja: '12〜3月は歩道が凍っていることが多いので、滑りにくい靴で歩きましょう。'
      },
      {
        en: 'Festival dates change every year. Check the official information if you plan around the Snow Light Path.',
        ko: '축제 일정은 해마다 바뀝니다. 유키아카리노미치에 맞춰 일정을 짠다면 공식 정보를 확인하세요.',
        zh: '活動日期每年不同，若想配合雪燈之路安排行程，請查看官方資訊。',
        ja: '祭りの日程は毎年変わります。雪あかりの路に合わせるなら公式情報を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Otaru (near the canal)', ko: '오타루 (운하 주변)', zh: '小樽（運河周邊）', ja: '小樽（運河周辺）' }, mins: 5, mode: 'walk', query: '小樽運河 ホテル' },
      { name: { en: 'Otaru Station area', ko: '오타루역 주변', zh: '小樽站周邊', ja: '小樽駅周辺' }, mins: 10, mode: 'walk', query: '小樽駅 ホテル' },
      { name: { en: 'Sapporo', ko: '삿포로', zh: '札幌', ja: '札幌' }, mins: 45, mode: 'train', query: '札幌駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Otaru sushi', ko: '오타루 스시', zh: '小樽壽司', ja: '小樽の寿司' }, months: ALL_MONTHS, desc: { en: 'A port town famous for sushi made with fresh Hokkaido seafood.', ko: '홋카이도의 신선한 해산물로 만든 스시로 유명한 항구 도시.', zh: '以北海道新鮮海產製作的壽司聞名的港町。', ja: '北海道の新鮮な魚介を使った寿司で知られる港町。' } },
      { name: { en: 'Ankake yakisoba', ko: '앙카케 야키소바', zh: '勾芡炒麵', ja: 'あんかけ焼きそば' }, months: ALL_MONTHS, desc: { en: 'Crispy fried noodles under a thick, savoury sauce — an Otaru comfort food.', ko: '바삭하게 구운 면 위에 걸쭉한 소스를 얹은 오타루의 소울 푸드.', zh: '香脆的炒麵淋上濃稠勾芡醬汁，是小樽人的家常美食。', ja: '焼いた麺にとろみのある餡をかけた、小樽のソウルフード。' } }
    ],
    foodArea: '小樽'
  }
);

// 北海道の景色（道東・道南・道央を追加）
SPOTS.push(
  {
    id: 'mashu',
    region: 'hokkaido',
    pref: HOKKAIDO_PREF,
    kids: {
      level: 'ok',
      note: {
        en: 'The observatories are on a high crater rim. Keep children behind the railings and bring warm layers — it can be cold and windy even in summer.',
        ko: '전망대는 높은 칼데라 가장자리에 있습니다. 아이가 난간 안쪽에 있도록 하고, 여름에도 춥고 바람이 불 수 있으니 겉옷을 챙기세요.',
        zh: '展望台位於高處的火口緣，請讓孩子待在欄杆內側。即使夏天也可能又冷又有風，請準備保暖衣物。',
        ja: '展望台は高い外輪山の上にあります。子どもは柵の内側で。夏でも寒く風が強いことがあるので、上着を用意しましょう。'
      }
    },
    photo: {"file": "assets/photos/mashu.webp", "title": "Hokkaido, Japan, Lake Mashū, 2008", "author": "Miya.m", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Hokkaido,_Japan,_Lake_Mash%C5%AB,_2008.jpg"},
    scene: 'sea',
    lat: 43.5570, lng: 144.5074,
    kinds: ['nature', 'clouds'],
    time: 'day',
    best: [5, 6, 7, 8, 9, 10],
    timing: { ref: 'fixed', at: 540 },
    dest: '摩周湖第一展望台',
    official: { url: 'https://www.masyuko.or.jp/', name: { en: 'Lake Mashu Tourism Association', ko: '마슈호 관광협회', zh: '摩周湖觀光協會', ja: '摩周湖観光協会' } },
    name: { en: 'Lake Mashu', ko: '마슈호', zh: '摩周湖', ja: '摩周湖' },
    area: { en: 'Teshikaga', ko: '데시카가초', zh: '弟子屈町', ja: '弟子屈町' },
    summary: {
      en: 'A deep caldera lake ringed by steep cliffs, famous for its intense "Mashu blue" water and a small islet in the middle. It is often wrapped in fog.',
      ko: '가파른 절벽에 둘러싸인 깊은 칼데라호로, 짙은 \'마슈 블루\' 물빛과 호수 한가운데의 작은 섬으로 유명합니다. 안개에 잠기는 날이 많습니다.',
      zh: '被陡峭斷崖環繞的深邃火口湖，以濃郁的「摩周藍」湖水和湖中小島聞名，經常籠罩在霧中。',
      ja: '切り立った崖に囲まれた深いカルデラ湖。「摩周ブルー」と呼ばれる濃い青と湖に浮かぶ小島で知られ、霧に包まれる日も多い湖です。'
    },
    bestText: {
      en: 'May–Oct, on a clear morning. Summer is often foggy; autumn tends to be clearer. The lake can also be seen in winter, with snow on the rim.',
      ko: '5~10월, 맑은 아침. 여름에는 안개가 잦고 가을이 비교적 맑은 편입니다. 겨울에도 눈 덮인 호수를 볼 수 있습니다.',
      zh: '5～10月晴朗的早晨。夏季常起霧，秋季相對晴朗。冬天也能看到白雪覆蓋的湖景。',
      ja: '5〜10月の晴れた午前。夏は霧が多く、秋のほうが晴れやすい傾向。冬は雪に覆われた湖も見られます。'
    },
    viewpoint: { en: 'Lake Mashu No. 1 Observatory', ko: '마슈호 제1전망대', zh: '摩周湖第一展望台', ja: '摩周湖第一展望台' },
    warnings: [
      {
        en: 'Fog can hide the lake completely, sometimes for days. Check the weather (or a live camera) before making the trip.',
        ko: '안개로 호수가 전혀 보이지 않는 날도 있습니다. 출발 전 날씨나 라이브 카메라를 확인하세요.',
        zh: '有時濃霧會讓湖面完全看不見，甚至持續數天。出發前請先確認天氣或即時影像。',
        ja: '霧で湖がまったく見えない日もあります。出かける前に天気やライブカメラを確認しましょう。'
      },
      {
        en: 'Public transport is limited and some roads to the other observatories close in winter. Check bus times and road information.',
        ko: '대중교통이 적고, 다른 전망대로 가는 일부 도로는 겨울에 통행이 막힙니다. 버스 시간과 도로 정보를 확인하세요.',
        zh: '大眾運輸班次有限，通往其他展望台的部分道路冬季會封閉。請確認巴士時刻與道路資訊。',
        ja: '公共交通は少なく、ほかの展望台への道路は冬に閉鎖される区間もあります。バスの時刻や道路情報を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Kawayu Onsen', ko: '가와유 온천', zh: '川湯溫泉', ja: '川湯温泉' }, mins: 25, mode: 'taxi', query: '川湯温泉 宿泊' },
      { name: { en: 'Teshikaga (near JR Mashu Sta.)', ko: '데시카가 (JR 마슈역 주변)', zh: '弟子屈（JR摩周站周邊）', ja: '弟子屈（JR摩周駅周辺）' }, mins: 20, mode: 'taxi', query: '摩周駅 宿泊' },
      { name: { en: 'Lake Kussharo', ko: '굿샤로호', zh: '屈斜路湖', ja: '屈斜路湖' }, mins: 35, mode: 'taxi', query: '屈斜路湖 宿泊' }
    ],
    foods: [
      { name: { en: 'Mashu soba', ko: '마슈 소바', zh: '摩周蕎麥麵', ja: '摩周そば' }, months: ALL_MONTHS, desc: { en: 'Buckwheat noodles made from soba grown in Teshikaga.', ko: '데시카가에서 재배한 메밀로 만든 소바.', zh: '使用弟子屈產蕎麥製作的蕎麥麵。', ja: '弟子屈で育ったそばの実を使ったそば。' } },
      { name: { en: 'Mashu melon', ko: '마슈 멜론', zh: '摩周哈密瓜', ja: '摩周メロン' }, months: [7, 8], desc: { en: 'Sweet melon grown in the cool Teshikaga highlands.', ko: '서늘한 데시카가 고원에서 자란 달콤한 멜론.', zh: '在涼爽的弟子屈高原栽種的香甜哈密瓜。', ja: '冷涼な弟子屈の大地で育つ甘いメロン。' } }
    ],
    foodArea: '弟子屈'
  },
  {
    id: 'shiretoko-goko',
    region: 'hokkaido',
    pref: HOKKAIDO_PREF,
    kids: {
      level: 'caution',
      note: {
        en: 'This is brown bear country. Stay on the elevated boardwalk with small children; the ground trails have seasonal rules and may require a guide.',
        ko: '불곰이 사는 지역입니다. 어린아이와는 고가 목도만 이용하세요. 지상 산책로는 계절별 규칙이 있고 가이드 동행이 필요할 수 있습니다.',
        zh: '這裡是棕熊的棲息地。帶年幼孩子時請走高架木棧道；地面步道依季節有不同規定，可能需要導覽同行。',
        ja: 'ヒグマの生息地です。小さな子ども連れは高架木道を利用しましょう。地上遊歩道は季節ごとにルールがあり、ガイド同行が必要な時期もあります。'
      }
    },
    photo: {"file": "assets/photos/shiretoko-goko.webp", "title": "140829 Ichiko of Shiretoko Goko Lakes Hokkaido Japan01s5", "author": "663highland", "license": "CC BY 2.5", "licenseUrl": "https://creativecommons.org/licenses/by/2.5", "page": "https://commons.wikimedia.org/wiki/File:140829_Ichiko_of_Shiretoko_Goko_Lakes_Hokkaido_Japan01s5.jpg"},
    scene: 'grass',
    lat: 44.1222, lng: 145.0806,
    kinds: ['nature', 'clouds'],
    time: 'day',
    best: [6, 7, 8, 9, 10],
    timing: { ref: 'fixed', at: 540 },
    dest: '知床五湖フィールドハウス',
    official: { url: 'https://www.goko.go.jp/', name: { en: 'Shiretoko Five Lakes (Ministry of the Environment)', ko: '시레토코 고코 (환경성)', zh: '知床五湖（環境省）', ja: '知床五湖（環境省）' } },
    name: { en: 'Shiretoko Five Lakes', ko: '시레토코 고코 (다섯 호수)', zh: '知床五湖', ja: '知床五湖' },
    area: { en: 'Shari', ko: '샤리초', zh: '斜里町', ja: '斜里町' },
    summary: {
      en: 'Five small forest lakes inside the Shiretoko World Heritage area. On a calm day the Shiretoko mountain range is mirrored in the water.',
      ko: '시레토코 세계자연유산 안의 숲속에 있는 다섯 개의 작은 호수. 바람 없는 날에는 시레토코 연산이 수면에 비칩니다.',
      zh: '位於知床世界自然遺產區內、森林中的五座小湖。無風的日子，知床連山會倒映在湖面上。',
      ja: '世界自然遺産・知床の森に点在する5つの小さな湖。風のない日は知床連山が湖面に映ります。'
    },
    bestText: {
      en: 'June–Oct. Summer brings fresh green; early-to-mid October adds autumn colours. Calm mornings give the best reflections.',
      ko: '6~10월. 여름에는 신록, 10월 상중순에는 단풍이 더해집니다. 바람 없는 아침에 반영이 가장 아름답습니다.',
      zh: '6～10月。夏季滿眼新綠，10月上中旬還有紅葉。無風的早晨倒影最美。',
      ja: '6〜10月。夏は新緑、10月上〜中旬は紅葉も。風のない朝は湖面の映り込みがきれいです。'
    },
    viewpoint: { en: 'Elevated boardwalk to the First Lake', ko: '첫 번째 호수(이치코)로 가는 고가 목도', zh: '通往一湖的高架木棧道', ja: '一湖へ続く高架木道' },
    warnings: [
      {
        en: 'Brown bears live here. Ground-trail rules change by season (guided tours only in some periods, a short lecture in others). Check the official Shiretoko Five Lakes information before you go.',
        ko: '이곳에는 불곰이 삽니다. 지상 산책로 이용 규칙은 계절마다 다릅니다(가이드 투어만 가능한 기간, 사전 강의를 듣는 기간 등). 출발 전 시레토코 고코 공식 정보를 확인하세요.',
        zh: '這裡有棕熊出沒。地面步道的規定依季節而異（某些期間只能參加導覽團，某些期間需先聽講解）。出發前請查看知床五湖的官方資訊。',
        ja: 'ヒグマが生息しています。地上遊歩道のルールは時期によって変わります（ガイドツアー限定の期間、レクチャー受講が必要な期間など）。知床五湖の公式情報を必ず確認してください。'
      },
      {
        en: 'The area is closed in winter and the access road may close too. Check the opening period and bus times from Utoro.',
        ko: '겨울에는 폐쇄되며 진입 도로도 통행이 막힐 수 있습니다. 개방 기간과 우토로발 버스 시간을 확인하세요.',
        zh: '冬季園區關閉，聯外道路也可能封閉。請確認開放期間及從宇登呂出發的巴士時刻。',
        ja: '冬期は閉鎖され、道路も通行止めになることがあります。開園期間とウトロからのバスの時刻を確認しましょう。'
      }
    ],
    stays: [
      { name: { en: 'Utoro Onsen', ko: '우토로 온천', zh: '宇登呂溫泉', ja: 'ウトロ温泉' }, mins: 20, mode: 'bus', query: 'ウトロ温泉 宿泊' },
      { name: { en: 'Shari (near JR Shiretoko-Shari Sta.)', ko: '샤리 (JR 시레토코샤리역 주변)', zh: '斜里（JR知床斜里站周邊）', ja: '斜里（JR知床斜里駅周辺）' }, mins: 75, mode: 'bus', query: '知床斜里駅 宿泊' }
    ],
    foods: [
      { name: { en: 'Salmon roe rice bowl (ikura-don)', ko: '연어알 덮밥 (이쿠라동)', zh: '鮭魚卵丼', ja: 'いくら丼' }, months: [9, 10, 11], desc: { en: 'Glistening salmon roe over rice — autumn is salmon season on the Shiretoko coast.', ko: '반짝이는 연어알을 밥 위에 듬뿍. 가을은 시레토코 연안의 연어 철입니다.', zh: '晶瑩的鮭魚卵鋪滿白飯，秋天正是知床沿岸的鮭魚季。', ja: '秋は知床沿岸の鮭のシーズン。つやつやのいくらをご飯にのせて。' } },
      { name: { en: 'Okhotsk scallops', ko: '오호츠크 가리비', zh: '鄂霍次克海扇貝', ja: 'オホーツクのホタテ' }, months: ALL_MONTHS, desc: { en: 'Thick, sweet scallops from the Sea of Okhotsk, raw or grilled.', ko: '오호츠크해에서 나는 두툼하고 달콤한 가리비. 회나 구이로.', zh: '鄂霍次克海產的肥厚香甜扇貝，生吃或炙烤皆宜。', ja: 'オホーツク海の肉厚で甘いホタテ。刺身や焼きで。' } }
    ],
    foodArea: 'ウトロ 斜里'
  },
  {
    id: 'hakodate-night',
    region: 'hokkaido',
    pref: HOKKAIDO_PREF,
    kids: {
      level: 'ok',
      note: {
        en: 'The summit is crowded around sunset and the wind can be cold. Keep children close and bring a warm layer.',
        ko: '해 질 무렵 정상은 매우 붐비고 바람이 찹니다. 아이가 곁을 떠나지 않도록 하고 겉옷을 챙기세요.',
        zh: '日落前後山頂人潮擁擠，風也很冷。請讓孩子待在身邊，並準備保暖衣物。',
        ja: '日没前後の山頂は混み合い、風も冷たくなります。子どもから目を離さず、上着を用意しましょう。'
      }
    },
    photo: {"file": "assets/photos/hakodate-night.webp", "title": "Hokkaido Hakodate night view xl", "author": "洞内定晴", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0", "page": "https://commons.wikimedia.org/wiki/File:Hokkaido_Hakodate_night_view_xl.jpg"},
    scene: 'night',
    lat: 41.759, lng: 140.704,
    kinds: ['night', 'sea'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: 20 },
    dest: '函館山山頂展望台',
    official: { url: 'https://334.co.jp/', name: { en: 'Mt. Hakodate Ropeway', ko: '하코다테산 로프웨이', zh: '函館山纜車', ja: '函館山ロープウェイ' } },
    name: { en: 'Hakodate Night View from Mt. Hakodate', ko: '하코다테산에서 본 하코다테 야경', zh: '函館山夜景', ja: '函館山からの夜景' },
    area: { en: 'Hakodate', ko: '하코다테시', zh: '函館市', ja: '函館市' },
    summary: {
      en: 'From the summit, the city lights fill a narrow strip of land pinched between two curving bays — one of Japan\'s most famous night views.',
      ko: '정상에서 내려다보면 두 개의 만 사이 잘록한 땅을 도시의 불빛이 가득 채웁니다. 일본을 대표하는 야경 중 하나입니다.',
      zh: '從山頂俯瞰，城市燈火填滿兩道弧形海灣之間的狹長陸地，是日本最具代表性的夜景之一。',
      ja: '山頂から、ふたつの湾にくびれた陸地を街の灯りが埋め尽くす。日本を代表する夜景のひとつです。'
    },
    bestText: {
      en: 'All year. Arrive before sunset and stay into the blue hour, when the sea is still visible. Winter adds snow-covered rooftops.',
      ko: '연중. 해 지기 전에 도착해 바다가 아직 보이는 블루아워까지 머무세요. 겨울에는 눈 덮인 지붕이 더해집니다.',
      zh: '全年皆可。建議日落前抵達，待到還看得見海面的藍調時刻。冬天還能看到積雪的屋頂。',
      ja: '通年。日没前に着いて、海がまだ見えるブルーアワーまで待つのがおすすめ。冬は雪の屋根も加わります。'
    },
    viewpoint: { en: 'Mt. Hakodate summit observatory', ko: '하코다테산 정상 전망대', zh: '函館山山頂展望台', ja: '函館山山頂展望台' },
    warnings: [
      {
        en: 'The ropeway and summit get very crowded around sunset, and private cars are restricted on the summit road at night and in winter. Check ropeway hours and access rules.',
        ko: '해 질 무렵 로프웨이와 정상은 매우 붐비며, 정상 도로는 야간과 겨울에 자가용 통행이 제한됩니다. 로프웨이 운행 시간과 교통 규제를 확인하세요.',
        zh: '日落前後纜車與山頂非常擁擠，登頂道路在夜間與冬季會限制自用車通行。請確認纜車營運時間與交通規定。',
        ja: '日没前後はロープウェイも山頂も大混雑します。登山道路は夜間や冬期にマイカー規制があります。ロープウェイの営業時間と交通規制を確認しましょう。'
      },
      {
        en: 'Fog or low cloud can hide the view. Check the summit live camera or weather before going up.',
        ko: '안개나 낮은 구름으로 야경이 보이지 않을 때가 있습니다. 올라가기 전 정상 라이브 카메라나 날씨를 확인하세요.',
        zh: '起霧或雲層低時可能看不到夜景，上山前請先確認山頂即時影像或天氣。',
        ja: '霧や低い雲で夜景が見えないこともあります。山頂のライブカメラや天気を確認してから向かいましょう。'
      }
    ],
    stays: [
      { name: { en: 'Motomachi & Bay Area', ko: '모토마치·베이 에어리어', zh: '元町・港灣區', ja: '元町・ベイエリア' }, mins: 10, mode: 'walk', query: '函館 ベイエリア ホテル' },
      { name: { en: 'Hakodate Station area', ko: '하코다테역 주변', zh: '函館站周邊', ja: '函館駅周辺' }, mins: 10, mode: 'taxi', query: '函館駅 ホテル' },
      { name: { en: 'Yunokawa Onsen', ko: '유노카와 온천', zh: '湯之川溫泉', ja: '湯の川温泉' }, mins: 25, mode: 'taxi', query: '湯の川温泉 宿泊' }
    ],
    foods: [
      { name: { en: 'Hakodate shio ramen', ko: '하코다테 시오 라멘', zh: '函館鹽味拉麵', ja: '函館塩ラーメン' }, months: ALL_MONTHS, desc: { en: 'Light, clear salt-based ramen — Hakodate\'s signature bowl.', ko: '맑고 담백한 소금 육수 라멘. 하코다테의 대표 라멘입니다.', zh: '湯頭清澈爽口的鹽味拉麵，是函館的招牌。', ja: '澄んだあっさりスープの塩ラーメン。函館の定番です。' } },
      { name: { en: 'Squid sashimi (ika)', ko: '오징어회', zh: '烏賊生魚片', ja: 'イカ刺し' }, months: [6, 7, 8, 9, 10, 11, 12], desc: { en: 'Fresh, translucent squid — Hakodate\'s best-known catch.', ko: '투명할 만큼 싱싱한 오징어. 하코다테를 대표하는 해산물입니다.', zh: '鮮度十足、近乎透明的烏賊，是函館最具代表性的漁獲。', ja: '透き通るほど新鮮なイカ。函館を代表する味覚です。' } },
      { name: { en: 'Morning market seafood bowl', ko: '아침시장 해산물 덮밥', zh: '朝市海鮮丼', ja: '朝市の海鮮丼' }, months: ALL_MONTHS, desc: { en: 'Rice topped with crab, salmon roe and sea urchin at the market near the station.', ko: '역 근처 아침시장에서 게, 연어알, 성게를 듬뿍 올린 덮밥.', zh: '在車站附近的朝市，品嚐鋪滿螃蟹、鮭魚卵與海膽的海鮮丼。', ja: '駅近くの朝市で、カニやいくら、ウニをのせた丼を。' } }
    ],
    foodArea: '函館'
  },
  {
    id: 'shikisai-no-oka',
    region: 'hokkaido',
    pref: HOKKAIDO_PREF,
    kids: { level: 'ok' },
    photo: {"file": "assets/photos/shikisai-no-oka.webp", "title": "展望花畑 四季彩の丘", "author": "T-konno", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:%E5%B1%95%E6%9C%9B%E8%8A%B1%E7%95%91_%E5%9B%9B%E5%AD%A3%E5%BD%A9%E3%81%AE%E4%B8%98.jpg"},
    scene: 'grass',
    lat: 43.523, lng: 142.479,
    kinds: ['flowers'],
    time: 'day',
    best: [6, 7, 8, 9],
    timing: { ref: 'fixed', at: 540 },
    dest: '展望花畑 四季彩の丘',
    official: { url: 'https://shikisainooka.jp/', name: { en: 'Shikisai-no-oka', ko: '시키사이노오카', zh: '四季彩之丘', ja: '展望花畑 四季彩の丘' } },
    name: { en: 'Shikisai-no-oka Flower Fields', ko: '시키사이노오카 꽃밭', zh: '四季彩之丘花田', ja: '四季彩の丘' },
    area: { en: 'Biei', ko: '비에이초', zh: '美瑛町', ja: '美瑛町' },
    summary: {
      en: 'Wide stripes of red, white, purple and yellow flowers roll over the hills, with the Tokachi mountains behind.',
      ko: '빨강, 하양, 보라, 노랑 꽃이 넓은 줄무늬를 이루며 언덕을 덮고, 그 뒤로 도카치 연봉이 펼쳐집니다.',
      zh: '紅、白、紫、黃的花帶在丘陵上綿延起伏，後方是十勝連峰。',
      ja: '赤・白・紫・黄色の花が帯のように丘をおおい、その奥に十勝岳連峰が連なります。'
    },
    bestText: {
      en: 'June–Sept, with the most colour usually in July and August. Morning light and clear skies show the mountains best.',
      ko: '6~9월, 색이 가장 화려한 시기는 보통 7~8월입니다. 맑은 아침에 산이 가장 잘 보입니다.',
      zh: '6～9月，通常7、8月花色最豐富。晴朗的早晨最能看清遠山。',
      ja: '6〜9月、いちばん色鮮やかなのは例年7〜8月。晴れた朝は山がよく見えます。'
    },
    viewpoint: { en: 'Hilltop flower fields', ko: '언덕 위 꽃밭', zh: '丘頂花田', ja: '丘の上の花畑' },
    warnings: [
      {
        en: 'Flower timing and the entry or cooperation fee vary by season. Check the official information before you go.',
        ko: '개화 시기와 입장료(협력금)는 시기에 따라 다릅니다. 출발 전 공식 정보를 확인하세요.',
        zh: '花期與入園費（協力金）依季節而異，出發前請查看官方資訊。',
        ja: '花の見頃や入園料（協力金）は時期によって異なります。公式情報を確認してください。'
      },
      {
        en: 'Do not walk into the flower beds or the private farm fields around Biei — stay on paths and roadsides.',
        ko: '꽃밭이나 비에이 주변의 사유 농지에 들어가지 마세요. 산책로와 길가에서만 감상하세요.',
        zh: '請勿踏入花田或美瑛周邊的私人農田，請在步道與路邊欣賞。',
        ja: '花畑や美瑛周辺の私有の畑には入らず、通路や道ばたから眺めましょう。'
      }
    ],
    stays: [
      { name: { en: 'Biei (near JR Biei Sta.)', ko: '비에이 (JR 비에이역 주변)', zh: '美瑛（JR美瑛站周邊）', ja: '美瑛（JR美瑛駅周辺）' }, mins: 15, mode: 'taxi', query: '美瑛駅 宿泊' },
      { name: { en: 'Furano', ko: '후라노', zh: '富良野', ja: '富良野' }, mins: 40, mode: 'taxi', query: '富良野駅 ホテル' },
      { name: { en: 'Asahikawa', ko: '아사히카와', zh: '旭川', ja: '旭川' }, mins: 45, mode: 'train', query: '旭川駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Biei curry udon', ko: '비에이 카레 우동', zh: '美瑛咖哩烏龍麵', ja: '美瑛カレーうどん' }, months: ALL_MONTHS, desc: { en: 'Thick udon with curry dipping sauce, made with local wheat.', ko: '지역산 밀로 만든 굵은 우동을 카레에 찍어 먹습니다.', zh: '用當地小麥製作的粗烏龍麵，搭配咖哩沾醬。', ja: '地元産小麦のうどんをカレーにつけて食べるご当地グルメ。' } },
      { name: { en: 'Jaga-butter (potato with butter)', ko: '자가버터 (버터 감자)', zh: '奶油馬鈴薯', ja: 'じゃがバター' }, months: [8, 9, 10], desc: { en: 'Steamed Hokkaido potatoes topped with melting butter.', ko: '찐 홋카이도 감자 위에 버터를 녹여 올립니다.', zh: '蒸熟的北海道馬鈴薯，放上融化的奶油。', ja: 'ふかした北海道のじゃがいもにバターをのせて。' } }
    ],
    foodArea: '美瑛'
  },
  {
    id: 'toya',
    region: 'hokkaido',
    pref: HOKKAIDO_PREF,
    kids: {
      level: 'ok',
      note: {
        en: 'The lakeside promenade has no fence in places. Hold small children\'s hands near the water.',
        ko: '호숫가 산책로에는 난간이 없는 곳이 있습니다. 물가에서는 어린아이의 손을 잡아 주세요.',
        zh: '湖畔步道有些地方沒有圍欄，在水邊請牽好年幼孩子的手。',
        ja: '湖畔の遊歩道には柵のない場所もあります。水辺では小さな子どもと手をつなぎましょう。'
      }
    },
    photo: {"file": "assets/photos/toya.webp", "title": "Hokkaido-Toya Lake-xl", "author": "洞爺湖町", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0", "page": "https://commons.wikimedia.org/wiki/File:Hokkaido-Toya_Lake-xl.jpg"},
    scene: 'sea',
    lat: 42.566, lng: 140.818,
    kinds: ['nature', 'onsen'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 600 },
    dest: '洞爺湖温泉',
    official: { url: 'https://www.laketoya.com/', name: { en: 'Toyako Onsen Tourism Association', ko: '도야코 온천 관광협회', zh: '洞爺湖溫泉觀光協會', ja: '洞爺湖温泉観光協会' } },
    name: { en: 'Lake Toya', ko: '도야호', zh: '洞爺湖', ja: '洞爺湖' },
    area: { en: 'Toyako', ko: '도야코초', zh: '洞爺湖町', ja: '洞爺湖町' },
    summary: {
      en: 'A round caldera lake with forested islands in the middle and the cone of Mt. Yotei on the horizon. Hot-spring hotels line the southern shore.',
      ko: '한가운데 숲이 우거진 섬들이 떠 있는 둥근 칼데라호로, 수평선 너머로 요테이산의 원뿔형 봉우리가 보입니다. 남쪽 호숫가에는 온천 호텔이 늘어서 있습니다.',
      zh: '圓形的火口湖中央浮著林木蓊鬱的島嶼，遠方可見羊蹄山的圓錐山形。南岸溫泉飯店林立。',
      ja: '森におおわれた中島が浮かぶ丸いカルデラ湖。遠くに羊蹄山の円すい形の姿が見え、南岸には温泉宿が並びます。'
    },
    bestText: {
      en: 'All year. Winter brings snowy shores and a white Mt. Yotei; from spring to autumn, fireworks are launched over the lake on many evenings.',
      ko: '연중. 겨울에는 눈 덮인 호숫가와 하얀 요테이산을, 봄부터 가을까지는 많은 날 저녁 호수 위로 쏘아 올리는 불꽃놀이를 볼 수 있습니다.',
      zh: '全年皆可。冬天有雪白的湖岸與羊蹄山；春季到秋季的許多夜晚，湖上會施放煙火。',
      ja: '通年。冬は雪の湖畔と白い羊蹄山、春から秋にかけては多くの夜に湖上で花火が上がります。'
    },
    viewpoint: { en: 'Toyako Onsen lakeside promenade', ko: '도야코 온천 호숫가 산책로', zh: '洞爺湖溫泉湖畔步道', ja: '洞爺湖温泉の湖畔遊歩道' },
    warnings: [
      {
        en: 'The fireworks run only during a set season and can be cancelled in bad weather. Check the official schedule if you plan around them.',
        ko: '불꽃놀이는 정해진 기간에만 열리며 날씨가 나쁘면 취소될 수 있습니다. 일정에 맞추려면 공식 정보를 확인하세요.',
        zh: '煙火只在特定期間施放，天候不佳時可能取消。若想配合觀賞，請查看官方日程。',
        ja: '花火は期間限定で、悪天候では中止になることもあります。合わせて行くなら公式の日程を確認してください。'
      },
      {
        en: 'Buses from JR Toya Station are limited, and roads are icy in winter. Check bus times before you travel.',
        ko: 'JR 도야역에서 출발하는 버스는 편수가 적고, 겨울에는 도로가 얼어 있습니다. 미리 버스 시간을 확인하세요.',
        zh: '從JR洞爺站出發的巴士班次有限，冬季路面結冰。請事先確認巴士時刻。',
        ja: 'JR洞爺駅からのバスは本数が限られ、冬は路面が凍結します。バスの時刻を確認しておきましょう。'
      }
    ],
    stays: [
      { name: { en: 'Toyako Onsen', ko: '도야코 온천', zh: '洞爺湖溫泉', ja: '洞爺湖温泉' }, mins: 5, mode: 'walk', query: '洞爺湖温泉 宿泊' },
      { name: { en: 'Near JR Toya Sta.', ko: 'JR 도야역 주변', zh: 'JR洞爺站周邊', ja: 'JR洞爺駅周辺' }, mins: 20, mode: 'bus', query: '洞爺駅 宿泊' },
      { name: { en: 'Noboribetsu Onsen', ko: '노보리베쓰 온천', zh: '登別溫泉', ja: '登別温泉' }, mins: 60, mode: 'taxi', query: '登別温泉 宿泊' }
    ],
    foods: [
      { name: { en: 'Funka Bay scallops', ko: '분카만 가리비', zh: '噴火灣扇貝', ja: '噴火湾のホタテ' }, months: ALL_MONTHS, desc: { en: 'Scallops farmed in the nearby Funka Bay, often grilled in the shell.', ko: '가까운 분카만에서 양식한 가리비. 껍데기째 구워 먹는 경우가 많습니다.', zh: '在鄰近的噴火灣養殖的扇貝，常連殼一起炙烤。', ja: '近くの噴火湾で育つホタテ。殻ごと焼くのが定番。' } },
      { name: { en: 'Jingisukan (grilled lamb)', ko: '징기스칸 (양고기 구이)', zh: '成吉思汗烤羊肉', ja: 'ジンギスカン' }, months: ALL_MONTHS, desc: { en: 'Lamb and vegetables grilled on a domed pan — Hokkaido\'s classic barbecue.', ko: '볼록한 철판에 양고기와 채소를 구워 먹는 홋카이도의 대표 요리.', zh: '在中間隆起的鐵鍋上烤羊肉與蔬菜，是北海道的經典燒烤。', ja: '山型の鍋でラム肉と野菜を焼く、北海道の定番料理。' } }
    ],
    foodArea: '洞爺湖温泉'
  },
  {
    id: 'noboribetsu',
    region: 'hokkaido',
    pref: HOKKAIDO_PREF,
    kids: {
      level: 'caution',
      note: {
        en: 'Steam vents and boiling water are right beside the path, and the sulphur smell is strong. Keep children on the walkway and hold their hands.',
        ko: '산책로 바로 옆에 증기 분출구와 끓는 물이 있고 유황 냄새가 강합니다. 아이가 산책로를 벗어나지 않도록 손을 잡아 주세요.',
        zh: '步道旁就是噴氣孔與滾燙的熱水，硫磺味也很重。請牽好孩子，別讓他們離開步道。',
        ja: '遊歩道のすぐそばに噴気や熱湯があり、硫黄のにおいも強めです。子どもとは手をつなぎ、遊歩道から出ないようにしましょう。'
      }
    },
    photo: {"file": "assets/photos/noboribetsu.webp", "title": "Jigokudani (Hell Valley), Noboribetsu Onsen, Hokkaido, April 2023 05", "author": "Calistemon", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Jigokudani_(Hell_Valley),_Noboribetsu_Onsen,_Hokkaido,_April_2023_05.jpg"},
    scene: 'onsen',
    lat: 42.4975, lng: 141.1469,
    kinds: ['onsen', 'nature'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 600 },
    dest: '登別地獄谷',
    official: { url: 'https://noboribetsu-spa.jp/', name: { en: 'Noboribetsu International Tourism and Convention Association', ko: '노보리베쓰 국제관광컨벤션협회', zh: '登別國際觀光會議協會', ja: '登別国際観光コンベンション協会' } },
    name: { en: 'Noboribetsu Jigokudani (Hell Valley)', ko: '노보리베쓰 지옥계곡 (지고쿠다니)', zh: '登別地獄谷', ja: '登別地獄谷' },
    area: { en: 'Noboribetsu', ko: '노보리베쓰시', zh: '登別市', ja: '登別市' },
    summary: {
      en: 'A volcanic crater valley of orange, grey and white rock, with steam rising from vents all around. It feeds the hot springs of Noboribetsu Onsen.',
      ko: '주황·회색·흰색 바위로 이루어진 화산 분화구 계곡 곳곳에서 증기가 피어오릅니다. 노보리베쓰 온천의 원천이기도 합니다.',
      zh: '由橘、灰、白色岩石構成的火山爆裂口谷地，四處冒著白色蒸氣，也是登別溫泉的源頭。',
      ja: 'オレンジや灰色、白い岩肌の爆裂火口跡。あちこちから噴気が立ちのぼる、登別温泉の源泉地です。'
    },
    bestText: {
      en: 'All year. Steam looks thickest on cold days; autumn leaves frame the valley in October, and in winter it lies under snow.',
      ko: '연중. 추운 날일수록 증기가 짙게 보입니다. 10월에는 단풍이 계곡을 감싸고, 겨울에는 눈에 덮입니다.',
      zh: '全年皆可。天氣越冷蒸氣越濃。10月有紅葉環繞谷地，冬天則覆蓋白雪。',
      ja: '通年。寒い日ほど湯気が濃く見えます。10月は紅葉が谷を彩り、冬は雪景色に。'
    },
    viewpoint: { en: 'Jigokudani Observatory and boardwalk', ko: '지고쿠다니 전망대와 산책로', zh: '地獄谷展望台與木棧步道', ja: '地獄谷展望台と遊歩道' },
    warnings: [
      {
        en: 'Volcanic gas is present. Stay on marked paths, and take extra care if you have asthma or heart or lung conditions.',
        ko: '화산 가스가 있습니다. 정해진 산책로만 이용하고, 천식이나 심장·폐 질환이 있다면 특히 주의하세요.',
        zh: '這裡有火山氣體。請走在指定步道上，有氣喘或心肺疾病者請特別注意。',
        ja: '火山ガスが出ています。決められた遊歩道を歩き、ぜんそくや心臓・肺に持病のある人は特に注意してください。'
      },
      {
        en: 'Boardwalks and steps can be icy in winter. Wear shoes with good grip.',
        ko: '겨울에는 산책로와 계단이 얼어 있을 수 있습니다. 미끄럼 방지가 되는 신발을 신으세요.',
        zh: '冬季木棧道與階梯可能結冰，請穿防滑的鞋子。',
        ja: '冬は遊歩道や階段が凍ることがあります。滑りにくい靴で歩きましょう。'
      }
    ],
    stays: [
      { name: { en: 'Noboribetsu Onsen', ko: '노보리베쓰 온천', zh: '登別溫泉', ja: '登別温泉' }, mins: 10, mode: 'walk', query: '登別温泉 宿泊' },
      { name: { en: 'Near JR Noboribetsu Sta.', ko: 'JR 노보리베쓰역 주변', zh: 'JR登別站周邊', ja: 'JR登別駅周辺' }, mins: 20, mode: 'bus', query: '登別駅 宿泊' },
      { name: { en: 'Sapporo', ko: '삿포로', zh: '札幌', ja: '札幌' }, mins: 100, mode: 'bus', query: '札幌駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Onsen tamago (hot-spring eggs)', ko: '온센 타마고 (온천 달걀)', zh: '溫泉蛋', ja: '温泉卵' }, months: ALL_MONTHS, desc: { en: 'Soft, slow-cooked eggs — a classic hot-spring town snack.', ko: '천천히 익혀 부드러운 달걀. 온천 마을의 대표 간식입니다.', zh: '慢慢加熱、口感滑嫩的蛋，是溫泉街的經典小吃。', ja: 'じっくり加熱したとろりとした卵。温泉街の定番。' } },
      { name: { en: 'Muroran yakitori', ko: '무로란 야키토리', zh: '室蘭烤雞串', ja: '室蘭やきとり' }, months: ALL_MONTHS, desc: { en: 'Pork and onion skewers with mustard, from the neighbouring city of Muroran.', ko: '이웃 도시 무로란의 명물. 돼지고기와 양파 꼬치에 겨자를 곁들입니다.', zh: '鄰近室蘭市的名物，豬肉與洋蔥串燒，搭配黃芥末享用。', ja: '隣の室蘭名物。豚肉と玉ねぎの串に洋からしを添えて。' } }
    ],
    foodArea: '登別温泉'
  },
  {
    id: 'tomamu-unkai',
    region: 'hokkaido',
    pref: HOKKAIDO_PREF,
    kids: {
      level: 'ok',
      note: {
        en: 'It is chilly on the mountain at dawn, even in summer. Bring warm clothes and keep children behind the railings on the decks.',
        ko: '여름에도 새벽 산 위는 쌀쌀합니다. 따뜻한 옷을 챙기고, 전망 데크에서는 아이가 난간 안쪽에 있도록 해 주세요.',
        zh: '即使是夏天，清晨的山上也很涼。請帶保暖衣物，並讓孩子待在觀景台欄杆內側。',
        ja: '夏でも早朝の山の上は肌寒いので、暖かい服を。展望デッキでは子どもを柵の内側に。'
      }
    },
    photo: {"file": "assets/photos/tomamu-unkai.webp", "title": "UNKAI TERRACE", "author": "Kentaro Ohno", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:UNKAI_TERRACE.jpg"},
    scene: 'clouds',
    lat: 43.0771, lng: 142.5989,
    kinds: ['clouds'],
    time: 'dawn',
    best: [5, 6, 7, 8, 9, 10],
    timing: { ref: 'sunrise', offset: 30 },
    dest: '雲海テラス トマム',
    official: { url: 'https://www.snowtomamu.jp/summer/unkai/', name: { en: 'Hoshino Resorts Tomamu', ko: '호시노 리조트 토마무', zh: '星野度假村TOMAMU', ja: '星野リゾート トマム' } },
    name: { en: 'Unkai Terrace, Tomamu', ko: '도마무 운카이 테라스', zh: '星野TOMAMU雲海平台', ja: 'トマムの雲海テラス' },
    area: { en: 'Shimukappu', ko: '시무캇푸무라', zh: '占冠村', ja: '占冠村' },
    summary: {
      en: 'A mountain-top deck reached by gondola at Hoshino Resorts Tomamu. On lucky mornings, a sea of clouds fills the valley below and the resort towers poke through.',
      ko: '호시노 리조트 토마무에서 곤돌라로 오르는 산 위 전망 데크. 운이 좋은 아침에는 발아래 계곡을 운해가 가득 채우고 리조트 타워가 구름 위로 솟아 보입니다.',
      zh: '搭乘纜車登上星野度假村TOMAMU山頂的觀景台。幸運的早晨，雲海會填滿腳下的山谷，度假村的高塔從雲中探出頭來。',
      ja: '星野リゾート トマムからゴンドラで上がる山頂のデッキ。運がよい朝は、眼下の谷を雲海が埋め、リゾートのタワーが雲の上に顔を出します。'
    },
    bestText: {
      en: 'Roughly May–Oct, early morning only. Clouds form best on calm mornings after a clear, cool night — but they are never guaranteed.',
      ko: '대략 5~10월, 이른 아침에만. 맑고 서늘한 밤이 지난 바람 없는 아침에 운해가 생기기 쉽지만, 반드시 볼 수 있는 것은 아닙니다.',
      zh: '大約5～10月，僅限清晨。前一晚晴朗涼爽、隔天無風的早晨較容易出現雲海，但無法保證一定看得到。',
      ja: 'おおむね5〜10月の早朝のみ。晴れて冷えた夜が明けた風のない朝に出やすいものの、必ず見られるとは限りません。'
    },
    viewpoint: { en: 'Unkai Terrace deck at the top of the gondola', ko: '곤돌라 정상의 운카이 테라스 데크', zh: '纜車山頂的雲海平台', ja: 'ゴンドラ山頂駅の雲海テラス' },
    warnings: [
      {
        en: 'The terrace is open only in its season and only in the early morning; the gondola may stop in bad weather. Check the official operating dates, hours and the sea-of-clouds forecast before you go.',
        ko: '운카이 테라스는 운영 기간의 이른 아침에만 열리며, 날씨가 나쁘면 곤돌라가 운휴할 수 있습니다. 출발 전 공식 운영 기간·시간과 운해 예보를 확인하세요.',
        zh: '雲海平台只在營運期間的清晨開放，天候不佳時纜車可能停駛。出發前請查看官方營運日期、時間與雲海預報。',
        ja: '雲海テラスは営業期間中の早朝のみ。悪天候ではゴンドラが運休することもあります。公式の営業期間・時間と雲海予報を確認してください。'
      },
      {
        en: 'A sea of clouds appears only on some mornings. Plan more than one morning if seeing it matters to you.',
        ko: '운해는 일부 아침에만 나타납니다. 꼭 보고 싶다면 여러 날 아침을 일정에 넣으세요.',
        zh: '雲海只在部分早晨出現。若很想看到，建議多安排幾個早晨。',
        ja: '雲海が出るのは一部の朝だけ。どうしても見たいなら、複数の朝を予定に入れましょう。'
      }
    ],
    stays: [
      { name: { en: 'Hoshino Resorts Tomamu', ko: '호시노 리조트 토마무', zh: '星野度假村TOMAMU', ja: '星野リゾート トマム' }, mins: 10, mode: 'bus', query: '星野リゾート トマム' },
      { name: { en: 'Furano', ko: '후라노', zh: '富良野', ja: '富良野' }, mins: 60, mode: 'taxi', query: '富良野駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Hokkaido soft-serve', ko: '홋카이도 소프트아이스크림', zh: '北海道霜淇淋', ja: '北海道のソフトクリーム' }, months: [5, 6, 7, 8, 9, 10], desc: { en: 'Rich soft-serve made with Hokkaido milk.', ko: '홋카이도 우유로 만든 진한 소프트아이스크림.', zh: '用北海道牛奶製作、口感濃郁的霜淇淋。', ja: '北海道の牛乳を使った濃厚なソフトクリーム。' } },
      { name: { en: 'Jingisukan (grilled lamb)', ko: '징기스칸 (양고기 구이)', zh: '成吉思汗烤羊肉', ja: 'ジンギスカン' }, months: ALL_MONTHS, desc: { en: 'Lamb and vegetables grilled on a domed pan — Hokkaido\'s classic barbecue.', ko: '볼록한 철판에 양고기와 채소를 구워 먹는 홋카이도의 대표 요리.', zh: '在中間隆起的鐵鍋上烤羊肉與蔬菜，是北海道的經典燒烤。', ja: '山型の鍋でラム肉と野菜を焼く、北海道の定番料理。' } }
    ],
    foodArea: 'トマム'
  },
  {
    id: 'sapporo-snow-festival',
    region: 'hokkaido',
    pref: HOKKAIDO_PREF,
    kids: {
      level: 'ok',
      note: {
        en: 'The park gets very crowded in the evening and the paths are icy. Hold small children\'s hands, dress them warmly and take breaks indoors.',
        ko: '저녁에는 공원이 매우 붐비고 길이 얼어 있습니다. 어린아이의 손을 잡고 따뜻하게 입힌 뒤, 중간중간 실내에서 쉬어 가세요.',
        zh: '傍晚公園人潮擁擠，路面結冰。請牽好年幼孩子的手，穿得暖和，並不時到室內休息。',
        ja: '夕方以降は会場がとても混み、足元も凍っています。小さな子どもとは手をつなぎ、しっかり防寒して、ときどき屋内で休みましょう。'
      }
    },
    photo: {"file": "assets/photos/sapporo-snow-festival.webp", "title": "SapporoFestival8", "author": "Materialscientist", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:SapporoFestival8.JPG"},
    scene: 'night',
    lat: 43.0599, lng: 141.3475,
    kinds: ['snow', 'night'],
    time: 'evening',
    best: [2],
    timing: { ref: 'sunset', offset: 30 },
    dest: '大通公園',
    official: { url: 'https://www.snowfes.com/sites/odori/', name: { en: 'Sapporo Snow Festival Executive Committee', ko: '삿포로 눈축제 실행위원회', zh: '札幌雪祭執行委員會', ja: 'さっぽろ雪まつり実行委員会' } },
    name: { en: 'Sapporo Snow Festival (Odori Site)', ko: '삿포로 눈축제 (오도리 회장)', zh: '札幌雪祭（大通會場）', ja: 'さっぽろ雪まつり 大通会場' },
    area: { en: 'Sapporo', ko: '삿포로시', zh: '札幌市', ja: '札幌市' },
    summary: {
      en: 'Giant snow sculptures and clear ice carvings line the long Odori Park in central Sapporo, with the lit-up TV Tower at the east end.',
      ko: '삿포로 도심의 길게 뻗은 오도리 공원에 거대한 눈 조각과 투명한 얼음 조각이 늘어서고, 동쪽 끝에는 불을 밝힌 TV 타워가 서 있습니다.',
      zh: '札幌市中心狹長的大通公園裡，巨大的雪雕與晶瑩的冰雕一字排開，東端是點燈的電視塔。',
      ja: '札幌の街なかに細長く続く大通公園に、巨大な雪像や透きとおった氷像が並びます。東の端にはライトアップされたテレビ塔。'
    },
    bestText: {
      en: 'Usually for about a week in early February. Come after dark, when the sculptures are lit up and some have projection-mapping shows.',
      ko: '보통 2월 초순 약 일주일간. 조각에 조명이 들어오고 프로젝션 매핑 쇼도 열리는 해 진 뒤가 좋습니다.',
      zh: '通常在2月上旬舉辦約一週。建議天黑後前往，雪雕點燈，部分還有光雕投影秀。',
      ja: '例年2月上旬の約1週間。雪像がライトアップされ、プロジェクションマッピングも行われる日没後がおすすめ。'
    },
    viewpoint: { en: 'Sapporo TV Tower observation deck and the park paths', ko: '삿포로 TV 타워 전망대와 공원 산책로', zh: '札幌電視塔展望台與公園步道', ja: 'さっぽろテレビ塔の展望台と会場内の通路' },
    warnings: [
      {
        en: 'Festival dates change every year. Check the official site, and book hotels in Sapporo early — they fill up fast for the festival week.',
        ko: '축제 일정은 해마다 바뀝니다. 공식 사이트를 확인하고, 축제 기간에는 삿포로 숙소가 금방 차니 일찍 예약하세요.',
        zh: '活動日期每年不同，請查看官方網站。雪祭期間札幌住宿很快就滿，請提早預訂。',
        ja: '開催日程は毎年変わります。公式サイトを確認し、期間中は札幌の宿がすぐ埋まるので早めに予約しましょう。'
      },
      {
        en: 'Evenings are often well below freezing and the ground is icy. Wear warm layers, gloves and shoes with good grip.',
        ko: '저녁에는 영하로 크게 떨어지는 날이 많고 바닥이 얼어 있습니다. 옷을 여러 겹 입고 장갑과 미끄럼 방지 신발을 준비하세요.',
        zh: '傍晚氣溫常遠低於零度，地面結冰。請多層保暖，戴手套並穿防滑鞋。',
        ja: '夜は氷点下を大きく下回る日も多く、路面は凍結しています。重ね着と手袋、滑りにくい靴で出かけましょう。'
      }
    ],
    stays: [
      { name: { en: 'Odori & Susukino', ko: '오도리·스스키노', zh: '大通・薄野', ja: '大通・すすきの' }, mins: 5, mode: 'walk', query: '大通 すすきの ホテル' },
      { name: { en: 'Sapporo Station area', ko: '삿포로역 주변', zh: '札幌站周邊', ja: '札幌駅周辺' }, mins: 15, mode: 'walk', query: '札幌駅 ホテル' },
      { name: { en: 'Jozankei Onsen', ko: '조잔케이 온천', zh: '定山溪溫泉', ja: '定山渓温泉' }, mins: 60, mode: 'bus', query: '定山渓温泉 宿泊' }
    ],
    foods: [
      { name: { en: 'Sapporo miso ramen', ko: '삿포로 미소 라멘', zh: '札幌味噌拉麵', ja: '札幌味噌ラーメン' }, months: ALL_MONTHS, desc: { en: 'Rich miso broth with curly noodles — the warm-up of choice on a snowy night.', ko: '진한 된장 육수에 꼬불꼬불한 면. 눈 내리는 밤에 몸을 녹이기 좋습니다.', zh: '濃郁的味噌湯頭配上捲曲麵條，是下雪夜晚暖身的首選。', ja: '濃厚な味噌スープに縮れ麺。雪の夜に体が温まる一杯。' } },
      { name: { en: 'Sapporo beer', ko: '삿포로 맥주', zh: '札幌啤酒', ja: 'サッポロビール' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Beer from the city that gave it its name, often paired with jingisukan grilled lamb.', ko: '이름의 유래가 된 도시에서 마시는 맥주. 징기스칸(양고기 구이)과 함께 즐기곤 합니다.', zh: '在啤酒名稱由來的城市暢飲，常搭配成吉思汗烤羊肉。', ja: '名前の由来の街で飲むビール。ジンギスカンと合わせるのが定番。' } }
    ],
    foodArea: '大通 すすきの'
  },
  {
    id: 'shikotsu-hyoto',
    region: 'hokkaido',
    pref: HOKKAIDO_PREF,
    kids: {
      level: 'ok',
      note: {
        en: 'It is very cold by the lake after dark and the paths are slippery. Dress children warmly and hold their hands on the ice slides and stairs.',
        ko: '해가 지면 호숫가는 매우 춥고 길이 미끄럽습니다. 아이에게 따뜻한 옷을 입히고, 얼음 미끄럼틀과 계단에서는 손을 잡아 주세요.',
        zh: '入夜後湖畔非常寒冷，步道濕滑。請讓孩子穿得暖和，在冰滑梯與階梯處牽好手。',
        ja: '日が暮れると湖畔はとても寒く、足元も滑ります。子どもはしっかり防寒し、氷のすべり台や階段では手をつなぎましょう。'
      }
    },
    photo: {"file": "assets/photos/shikotsu-hyoto.webp", "title": "千歳・支笏湖氷濤まつり2015（Lake Shikotsu Ice Festival 2015） - panoramio (3)", "author": "t-konno", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:%E5%8D%83%E6%AD%B3%E3%83%BB%E6%94%AF%E7%AC%8F%E6%B9%96%E6%B0%B7%E6%BF%A4%E3%81%BE%E3%81%A4%E3%82%8A2015%EF%BC%88Lake_Shikotsu_Ice_Festival_2015%EF%BC%89_-_panoramio_(3).jpg"},
    scene: 'night',
    lat: 42.775, lng: 141.404,
    kinds: ['snow', 'night', 'nature'],
    time: 'evening',
    best: [1, 2],
    timing: { ref: 'sunset', offset: 30 },
    dest: '支笏湖温泉',
    official: { url: 'https://hyoutou-special.asia/', name: { en: 'Chitose-Lake Shikotsu Ice Festival (official site)', ko: '지토세·시코쓰호 효토 축제 공식 사이트', zh: '千歲・支笏湖冰濤祭官方網站', ja: '千歳・支笏湖氷濤まつり 公式サイト' } },
    name: { en: 'Lake Shikotsu Ice Festival', ko: '시코쓰호 효토 축제 (얼음 축제)', zh: '支笏湖冰濤祭', ja: '支笏湖氷濤まつり' },
    area: { en: 'Chitose', ko: '지토세시', zh: '千歲市', ja: '千歳市' },
    summary: {
      en: 'Towers and caves of ice, made by spraying lake water onto frames all winter. The ice has a natural "Shikotsu blue" tint by day and glows in colour after dark.',
      ko: '겨울 내내 호수 물을 뿌려 만든 얼음 탑과 동굴. 낮에는 자연스러운 \'시코쓰 블루\' 빛을 띠고, 해가 지면 형형색색으로 빛납니다.',
      zh: '整個冬天把湖水噴灑在骨架上凍結而成的冰塔與冰洞。白天透出天然的「支笏湖藍」，入夜後則亮起繽紛燈光。',
      ja: '湖の水をひと冬かけて吹きつけて作る氷の塔や洞窟。昼は天然の「支笏湖ブルー」に、夜は色とりどりの光に輝きます。'
    },
    bestText: {
      en: 'Usually from late January to mid or late February. Arrive before sunset to see the blue ice, then stay for the evening light-up.',
      ko: '보통 1월 하순부터 2월 중하순까지. 해 지기 전에 도착해 푸른 얼음을 보고, 저녁 라이트업까지 머무세요.',
      zh: '通常從1月下旬到2月中下旬。建議日落前抵達欣賞藍色冰柱，再留下來看傍晚的點燈。',
      ja: '例年1月下旬〜2月中・下旬。日没前に着いて青い氷を見てから、夕方のライトアップまで楽しむのがおすすめ。'
    },
    viewpoint: { en: 'Festival grounds by the lakeshore at Shikotsu Kohan', ko: '시코쓰코한 호숫가의 축제 회장', zh: '支笏湖畔的祭典會場', ja: '支笏湖畔の会場' },
    warnings: [
      {
        en: 'Dates, hours and admission (higher on weekends) change every year, and a warm spell can close parts of the site. Check the official site before you go.',
        ko: '일정·시간·입장료(주말은 더 비쌈)는 해마다 바뀌며, 날씨가 따뜻하면 일부 구역이 닫힐 수 있습니다. 출발 전 공식 사이트를 확인하세요.',
        zh: '日期、時間與門票（週末較貴）每年不同，氣溫回暖時部分區域可能關閉。出發前請查看官方網站。',
        ja: '日程・時間・入場料（週末は高め）は毎年変わり、暖かい日が続くと一部が閉鎖されることもあります。公式サイトを確認してください。'
      },
      {
        en: 'Buses from JR Chitose Station take about 45 minutes and the last one back leaves early in the evening. Check the timetable, and expect temperatures well below freezing.',
        ko: 'JR 지토세역에서 버스로 약 45분이며, 돌아오는 막차가 저녁 일찍 끊깁니다. 시간표를 확인하고 영하의 추위에 대비하세요.',
        zh: '從JR千歲站搭巴士約45分鐘，回程末班車在傍晚就發車。請確認時刻表，並做好零度以下的防寒準備。',
        ja: 'JR千歳駅からバスで約45分。帰りの最終便は夕方早めです。時刻表を確認し、氷点下の寒さに備えましょう。'
      }
    ],
    stays: [
      { name: { en: 'Shikotsu Kohan (lakeside onsen)', ko: '시코쓰코한 (호숫가 온천)', zh: '支笏湖畔（湖畔溫泉）', ja: '支笏湖畔（支笏湖温泉）' }, mins: 5, mode: 'walk', query: '支笏湖温泉 宿泊' },
      { name: { en: 'Chitose (near JR Chitose Sta.)', ko: '지토세 (JR 지토세역 주변)', zh: '千歲（JR千歲站周邊）', ja: '千歳（JR千歳駅周辺）' }, mins: 45, mode: 'bus', query: '千歳駅 ホテル' },
      { name: { en: 'Sapporo', ko: '삿포로', zh: '札幌', ja: '札幌' }, mins: 80, mode: 'taxi', query: '札幌駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Himemasu (Lake Shikotsu kokanee)', ko: '히메마스 (시코쓰호 홍송어)', zh: '姬鱒（支笏湖紅鮭）', ja: '支笏湖のチップ（ヒメマス）' }, months: [6, 7, 8], desc: { en: 'Lake Shikotsu\'s prized landlocked salmon, eaten as sashimi or grilled in summer.', ko: '시코쓰호의 귀한 육봉형 연어. 여름에 회나 구이로 먹습니다.', zh: '支笏湖珍貴的陸封型鮭魚，夏季做成生魚片或鹽烤。', ja: '支笏湖名物の陸封型サケ「チップ」。夏に刺身や塩焼きで。' } },
      { name: { en: 'Jingisukan (grilled lamb)', ko: '징기스칸 (양고기 구이)', zh: '成吉思汗烤羊肉', ja: 'ジンギスカン' }, months: ALL_MONTHS, desc: { en: 'Lamb and vegetables grilled on a domed pan — Hokkaido\'s classic barbecue.', ko: '볼록한 철판에 양고기와 채소를 구워 먹는 홋카이도의 대표 요리.', zh: '在中間隆起的鐵鍋上烤羊肉與蔬菜，是北海道的經典燒烤。', ja: '山型の鍋でラム肉と野菜を焼く、北海道の定番料理。' } }
    ],
    foodArea: '支笏湖 千歳'
  }
);
