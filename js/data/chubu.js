// 中部地方の景色（山梨・岐阜・長野）
var CHUBU_YAMANASHI = { en: 'Yamanashi', ko: '야마나시현', zh: '山梨縣', ja: '山梨県' };
var CHUBU_GIFU = { en: 'Gifu', ko: '기후현', zh: '岐阜縣', ja: '岐阜県' };
var CHUBU_NAGANO = { en: 'Nagano', ko: '나가노현', zh: '長野縣', ja: '長野県' };

SPOTS.push(
  {
    id: 'chureito',
    region: 'chubu',
    pref: CHUBU_YAMANASHI,
    kids: {
      level: 'caution',
      note: {
        en: 'About 400 steps lead up to the pagoda, and they get icy in winter. Allow time for small legs, or take the gentler sloped path.',
        ko: '탑까지 약 400개의 계단이 있으며 겨울에는 얼 수 있습니다. 아이와 함께라면 여유 있게 오르거나 완만한 경사로를 이용하세요.',
        zh: '通往五重塔約有400級石階，冬季可能結冰。帶孩子請預留時間，或改走較平緩的坡道。',
        ja: '五重塔までは約400段の階段があり、冬は凍ることもあります。子ども連れは時間に余裕をもつか、緩やかな坂道を使いましょう。'
      }
    },
    photo: {"file": "assets/photos/chureito.webp", "title": "12-Chureito-pagoda-and-Mount-Fuji-Japan (29677439878)", "author": "Dang Son", "license": "CC0", "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:12-Chureito-pagoda-and-Mount-Fuji-Japan_(29677439878).jpg"},
    scene: 'town',
    lat: 35.501, lng: 138.801,
    kinds: ['clouds', 'history', 'flowers'],
    time: 'dawn',
    best: [11, 12, 1, 2, 3, 4],
    timing: { ref: 'sunrise', offset: 30 },
    dest: '新倉山浅間公園 忠霊塔',
    official: { url: 'https://fujiyoshida.net/spot/index.php?p=12', name: { en: 'Fujiyoshida Official Tourism Guide', ko: '후지요시다 공식 관광 가이드', zh: '富士吉田官方觀光指南', ja: '富士吉田観光ガイド（公式）' } },
    name: { en: 'Chureito Pagoda and Mt. Fuji', ko: '주레이토 오층탑과 후지산', zh: '忠靈塔與富士山', ja: '忠霊塔と富士山' },
    area: { en: 'Fujiyoshida', ko: '후지요시다시', zh: '富士吉田市', ja: '富士吉田市' },
    summary: {
      en: 'A red five-story pagoda on the hillside, with the town below and Mt. Fuji rising behind — one of Japan\'s most iconic views.',
      ko: '언덕 위의 붉은 오층탑과 그 아래 마을, 뒤로 솟은 후지산. 일본을 대표하는 풍경 중 하나입니다.',
      zh: '山坡上的紅色五重塔、腳下的城鎮與後方聳立的富士山，是最具代表性的日本風景之一。',
      ja: '山腹の赤い五重塔と眼下の街、その背後にそびえる富士山。日本を代表する風景のひとつ。'
    },
    bestText: {
      en: 'Cherry blossoms around early-mid April, autumn leaves in November, clearest skies in winter. Fuji is more often visible in the morning.',
      ko: '벚꽃은 4월 초~중순, 단풍은 11월, 하늘이 가장 맑은 때는 겨울입니다. 후지산은 아침에 보일 확률이 높습니다.',
      zh: '櫻花約在4月上中旬，紅葉在11月，冬季天空最清澈。富士山在早晨較容易看見。',
      ja: '桜は4月上〜中旬、紅葉は11月、空気が最も澄むのは冬。富士山は朝のほうが見えやすい。'
    },
    viewpoint: { en: 'Pagoda viewing deck, Arakurayama Sengen Park', ko: '아라쿠라야마 센겐 공원 전망 데크', zh: '新倉山淺間公園觀景台', ja: '新倉山浅間公園の展望デッキ' },
    warnings: [
      {
        en: 'The park sits in a quiet residential area. Do not block roads or private property for photos, and take your trash home.',
        ko: '공원은 조용한 주택가에 있습니다. 사진을 찍으려고 도로나 사유지를 막지 말고, 쓰레기는 가져가세요.',
        zh: '公園位於安靜的住宅區，請勿為了拍照占用道路或私人土地，垃圾請自行帶走。',
        ja: '公園は静かな住宅地にあります。撮影のために道路や私有地をふさがず、ごみは持ち帰りましょう。'
      },
      {
        en: 'Mt. Fuji is often hidden by clouds, and cherry-blossom season is extremely crowded. Have a backup plan.',
        ko: '후지산은 구름에 가려지는 날이 많고, 벚꽃 철에는 매우 붐빕니다. 대안 일정을 준비하세요.',
        zh: '富士山常被雲遮住，櫻花季更是人潮擁擠，請準備備案。',
        ja: '富士山は雲で見えない日も多く、桜の時期は大変混雑します。代わりの予定も考えておきましょう。'
      }
    ],
    stays: [
      { name: { en: 'Fujiyoshida (near Shimoyoshida Sta.)', ko: '후지요시다 (시모요시다역 주변)', zh: '富士吉田（下吉田站周邊）', ja: '富士吉田（下吉田駅周辺）' }, mins: 15, mode: 'walk', query: '富士吉田 ホテル' },
      { name: { en: 'Lake Kawaguchiko', ko: '가와구치코', zh: '河口湖', ja: '河口湖' }, mins: 25, mode: 'train', query: '河口湖 旅館' }
    ],
    foods: [
      { name: { en: 'Yoshida udon', ko: '요시다 우동', zh: '吉田烏龍麵', ja: '吉田のうどん' }, months: ALL_MONTHS, desc: { en: 'Famously thick, firm udon — Fujiyoshida\'s everyday lunch.', ko: '굵고 탄력 있기로 유명한 우동. 후지요시다의 일상적인 점심입니다.', zh: '以粗又有嚼勁聞名的烏龍麵，是富士吉田人的日常午餐。', ja: '太くてコシの強い、富士吉田の定番の昼ごはん。' } },
      { name: { en: 'Hoto noodle stew', ko: '호토', zh: '餺飥麵', ja: 'ほうとう' }, months: ALL_MONTHS, desc: { en: 'Flat noodles simmered with pumpkin and vegetables in miso — Yamanashi comfort food.', ko: '넓적한 면을 호박, 채소와 함께 된장 국물에 끓인 야마나시 향토 요리.', zh: '寬麵與南瓜、蔬菜一起用味噌燉煮的山梨鄉土料理。', ja: '平たい麺をかぼちゃや野菜と味噌で煮込んだ山梨の郷土料理。' } }
    ],
    foodArea: '富士吉田'
  },
  {
    id: 'shirakawago',
    region: 'chubu',
    pref: CHUBU_GIFU,
    kids: {
      level: 'ok',
      note: {
        en: 'Village lanes are flat, but snow and ice cover them in winter. Dress children warmly and watch for cars and buses.',
        ko: '마을 길은 평탄하지만 겨울에는 눈과 얼음으로 덮입니다. 아이에게 따뜻한 옷을 입히고 차량과 버스에 주의하세요.',
        zh: '村內道路平坦，但冬季會覆蓋冰雪。請讓孩子穿暖，並留意來往車輛與巴士。',
        ja: '村の道は平らですが、冬は雪と氷に覆われます。子どもは暖かい服装で、車やバスに気をつけましょう。'
      }
    },
    photo: {"file": "assets/photos/shirakawago.webp", "title": "Shirakawa-go Full view", "author": "MaedaAkihiko", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Shirakawa-go_Full_view.jpg"},
    scene: 'town',
    lat: 36.2629, lng: 136.9080,
    kinds: ['history', 'snow'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 600 },
    dest: '白川郷 荻町城跡展望台',
    official: { url: 'https://shirakawa-go.gr.jp/', name: { en: 'Shirakawa-go Tourist Association', ko: '시라카와고 관광협회', zh: '白川鄉觀光協會', ja: '白川郷観光協会' } },
    name: { en: 'Shirakawa-go Gassho Village', ko: '시라카와고 갓쇼 마을', zh: '白川鄉合掌村', ja: '白川郷の合掌造り集落' },
    area: { en: 'Shirakawa', ko: '시라카와무라', zh: '白川村', ja: '白川村' },
    summary: {
      en: 'Steep thatched-roof farmhouses clustered in a mountain valley — a World Heritage village where people still live.',
      ko: '산골짜기에 모여 있는 가파른 초가지붕 농가. 지금도 사람들이 살고 있는 세계유산 마을입니다.',
      zh: '陡峭茅草屋頂的農舍聚集在山谷中，是至今仍有居民生活的世界遺產村落。',
      ja: '山あいの谷に急な茅葺き屋根の家が集まる、今も人が暮らす世界遺産の集落。'
    },
    bestText: {
      en: 'All year. Snow-covered roofs from about January to February, fresh green in May, autumn colors in late October.',
      ko: '연중. 1~2월경에는 눈 덮인 지붕, 5월에는 신록, 10월 하순에는 단풍.',
      zh: '全年皆可。約1～2月屋頂覆雪，5月新綠，10月下旬紅葉。',
      ja: '通年。1〜2月ごろは雪の屋根、5月は新緑、10月下旬は紅葉。'
    },
    viewpoint: { en: 'Ogimachi Castle Site Observatory', ko: '오기마치 성터 전망대', zh: '荻町城跡展望台', ja: '荻町城跡展望台' },
    warnings: [
      {
        en: 'Most houses are private homes. Do not enter yards or fields, and only go inside houses open to visitors.',
        ko: '대부분의 집은 실제 주민이 사는 민가입니다. 마당이나 논밭에 들어가지 말고, 공개된 집에만 들어가세요.',
        zh: '大部分房屋是居民的住家。請勿進入庭院或田地，只參觀對外開放的房屋。',
        ja: 'ほとんどの家は住民の住まいです。庭や田畑に入らず、公開されている家だけを見学しましょう。'
      },
      {
        en: 'The winter illumination is held on only a few days and requires advance reservations. Check the official site well ahead.',
        ko: '겨울 라이트업은 며칠만 열리며 사전 예약이 필요합니다. 공식 사이트를 미리 확인하세요.',
        zh: '冬季點燈只在少數幾天舉行，需事先預約，請提早查看官方網站。',
        ja: '冬のライトアップは開催日が少なく、事前予約が必要です。早めに公式サイトを確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Gassho farmhouse inn (Shirakawa-go)', ko: '갓쇼즈쿠리 민박 (시라카와고)', zh: '合掌屋民宿（白川鄉）', ja: '合掌造りの民宿（白川郷）' }, mins: 10, mode: 'walk', query: '白川郷 民宿' },
      { name: { en: 'Takayama', ko: '다카야마', zh: '高山', ja: '高山' }, mins: 50, mode: 'bus', query: '高山駅 ホテル' },
      { name: { en: 'Kanazawa', ko: '가나자와', zh: '金澤', ja: '金沢' }, mins: 75, mode: 'bus', query: '金沢駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Hida beef', ko: '히다규', zh: '飛驒牛', ja: '飛騨牛' }, months: ALL_MONTHS, desc: { en: 'Richly marbled wagyu from the Hida region of Gifu.', ko: '기후현 히다 지방의 마블링이 풍부한 와규.', zh: '岐阜縣飛驒地區油花豐富的和牛。', ja: '岐阜県飛騨地方の霜降りの和牛。' } },
      { name: { en: 'Hoba miso', ko: '호바 미소', zh: '朴葉味噌', ja: '朴葉味噌' }, months: ALL_MONTHS, desc: { en: 'Miso grilled on a large dried magnolia leaf — a Hida home-style dish.', ko: '커다란 말린 목련잎 위에 된장을 올려 구운 히다의 가정 요리.', zh: '把味噌放在乾燥朴樹葉上烤的飛驒家常菜。', ja: '大きな朴の葉に味噌をのせて焼く、飛騨の家庭の味。' } },
      { name: { en: 'Doburoku (cloudy sake)', ko: '도부로쿠 (탁주)', zh: '濁酒', ja: 'どぶろく' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Unfiltered rice sake, celebrated at the village\'s autumn Doburoku Festival.', ko: '거르지 않은 쌀술. 마을의 가을 도부로쿠 축제에서 즐깁니다.', zh: '未經過濾的米酒，村裡秋天的濁酒祭會用來慶祝。', ja: 'こさない米の酒。秋のどぶろく祭で知られます。' } }
    ],
    foodArea: '白川郷'
  },
  {
    id: 'kamikochi',
    region: 'chubu',
    pref: CHUBU_NAGANO,
    kids: {
      level: 'caution',
      note: {
        en: 'The Azusa River is cold and fast. Keep children away from the water\'s edge. Paths near Kappa Bridge are mostly flat.',
        ko: '아즈사강은 차갑고 물살이 빠릅니다. 아이가 물가에 가까이 가지 않게 하세요. 갓파바시 주변 길은 대부분 평탄합니다.',
        zh: '梓川水冷流急，請讓孩子遠離水邊。河童橋附近的步道大多平坦。',
        ja: '梓川は冷たく流れが速いです。子どもを水際に近づけないでください。河童橋周辺の道はほぼ平らです。'
      }
    },
    photo: {"file": "assets/photos/kamikochi.webp", "title": "Kamikochi - Kamikochi6538", "author": "lumoplank", "license": "CC0", "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:Kamikochi_-_Kamikochi6538.jpg"},
    scene: 'grass',
    lat: 36.2488, lng: 137.6378,
    kinds: ['clouds', 'nature'],
    time: 'day',
    best: [5, 6, 7, 8, 9, 10],
    timing: { ref: 'fixed', at: 480 },
    dest: '上高地 河童橋',
    official: { url: 'https://www.kamikochi.or.jp/', name: { en: 'Kamikochi Official Website (Kamikochi Inn Association)', ko: '가미코치 공식 웹사이트 (가미코치 관광여관조합)', zh: '上高地官方網站（上高地觀光旅館組合）', ja: '上高地公式ウェブサイト（上高地観光旅館組合）' } },
    name: { en: 'Kamikochi and Kappa Bridge', ko: '가미코치와 갓파바시', zh: '上高地與河童橋', ja: '上高地と河童橋' },
    area: { en: 'Matsumoto · Kamikochi', ko: '마쓰모토 · 가미코치', zh: '松本・上高地', ja: '松本・上高地' },
    summary: {
      en: 'A wooden suspension bridge over the crystal-clear Azusa River, with the jagged Hotaka peaks of the Northern Alps behind.',
      ko: '맑디맑은 아즈사강 위의 나무 현수교, 그 뒤로 북알프스 호타카 연봉의 험준한 봉우리가 펼쳐집니다.',
      zh: '清澈見底的梓川上架著木造吊橋，後方是北阿爾卑斯山穗高連峰的嶙峋山稜。',
      ja: '澄みきった梓川にかかる木の吊り橋と、その奥にそびえる北アルプス・穂高連峰。'
    },
    bestText: {
      en: 'Late April to mid-November only. Fresh green in May–June, golden larches in mid–late October.',
      ko: '4월 하순~11월 중순에만 갈 수 있습니다. 5~6월은 신록, 10월 중·하순은 황금빛 낙엽송.',
      zh: '僅限4月下旬～11月中旬開放。5～6月新綠，10月中下旬落葉松一片金黃。',
      ja: '4月下旬〜11月中旬のみ。5〜6月は新緑、10月中〜下旬はカラマツの黄葉。'
    },
    viewpoint: { en: 'Kappa Bridge', ko: '갓파바시 (갓파 다리)', zh: '河童橋', ja: '河童橋' },
    warnings: [
      {
        en: 'Private cars are banned. Park at Sawando (Nagano side) or Hirayu (Gifu side) and take a shuttle bus or taxi. The area closes in winter — check official opening dates.',
        ko: '자가용은 진입할 수 없습니다. 사와도(나가노 쪽)나 히라유(기후 쪽)에 주차한 뒤 셔틀버스나 택시를 타세요. 겨울에는 폐쇄되니 공식 개방 기간을 확인하세요.',
        zh: '禁止自用車進入，請將車停在澤渡（長野側）或平湯（岐阜側），再轉乘接駁巴士或計程車。冬季封閉，請確認官方開放期間。',
        ja: 'マイカーは乗り入れできません。沢渡（長野側）か平湯（岐阜側）に駐車し、シャトルバスかタクシーで向かいます。冬は閉山するので公式の開山期間を確認してください。'
      },
      {
        en: 'This is mountain country: mornings are cold even in summer, and wild monkeys and bears live here. Bring layers and follow posted notices.',
        ko: '이곳은 산악 지대입니다. 여름에도 아침은 춥고, 야생 원숭이와 곰이 서식합니다. 겹쳐 입을 옷을 챙기고 현장 안내를 따르세요.',
        zh: '這裡是高山地帶，夏天早晨也很冷，且有野生猴子和熊出沒。請多帶衣物並遵守現場告示。',
        ja: '山岳地帯なので夏でも朝は冷え込み、野生のサルやクマもいます。重ね着を用意し、現地の案内に従ってください。'
      }
    ],
    stays: [
      { name: { en: 'Kamikochi (hotels near the bridge)', ko: '가미코치 (다리 주변 숙소)', zh: '上高地（河童橋周邊住宿）', ja: '上高地（河童橋周辺の宿）' }, mins: 5, mode: 'walk', query: '上高地 ホテル' },
      { name: { en: 'Hirayu Onsen', ko: '히라유 온천', zh: '平湯溫泉', ja: '平湯温泉' }, mins: 30, mode: 'bus', query: '平湯温泉 旅館' },
      { name: { en: 'Matsumoto', ko: '마쓰모토', zh: '松本', ja: '松本' }, mins: 105, mode: 'bus', query: '松本駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Shinshu soba', ko: '신슈 소바', zh: '信州蕎麥麵', ja: '信州そば' }, months: ALL_MONTHS, desc: { en: 'Nagano\'s famous buckwheat noodles from cool highland farms.', ko: '서늘한 고원에서 자란 메밀로 만든 나가노의 명물 메밀국수.', zh: '以涼爽高原栽種的蕎麥製成、長野著名的蕎麥麵。', ja: '冷涼な高原で育ったそばで作る、長野名物のそば。' } },
      { name: { en: 'Salt-grilled iwana char', ko: '이와나 소금구이', zh: '鹽烤岩魚', ja: '岩魚の塩焼き' }, months: [5, 6, 7, 8, 9, 10], desc: { en: 'A mountain-stream fish grilled whole on a skewer.', ko: '산골 계류의 물고기를 꼬치에 꿰어 통째로 구운 요리.', zh: '把山澗溪魚整條串起來烤的料理。', ja: '渓流の魚を串に刺して丸ごと焼いた一品。' } }
    ],
    foodArea: '上高地'
  }
);

// 富山・石川・静岡（追加分）
var CHUBU_TOYAMA = { en: 'Toyama', ko: '도야마현', zh: '富山縣', ja: '富山県' };
var CHUBU_ISHIKAWA = { en: 'Ishikawa', ko: '이시카와현', zh: '石川縣', ja: '石川県' };
var CHUBU_SHIZUOKA = { en: 'Shizuoka', ko: '시즈오카현', zh: '靜岡縣', ja: '静岡県' };

SPOTS.push(
  {
    id: 'tateyama-snow-wall',
    region: 'chubu',
    pref: CHUBU_TOYAMA,
    kids: {
      level: 'caution',
      note: {
        en: 'Murodo is about 2,450 m up: it is cold, windy and the snow glare is strong even on sunny days. Bring warm layers, sunglasses and sunscreen for children.',
        ko: '무로도는 해발 약 2,450m로, 맑은 날에도 춥고 바람이 강하며 눈에 반사되는 햇빛이 강합니다. 아이를 위해 따뜻한 옷, 선글라스, 자외선 차단제를 챙기세요.',
        zh: '室堂海拔約2,450公尺，即使晴天也寒冷多風，雪地反光很強。請為孩子準備保暖衣物、太陽眼鏡和防曬用品。',
        ja: '室堂は標高約2,450m。晴れていても寒く風が強く、雪の照り返しも強烈です。子どもには防寒着、サングラス、日焼け止めを用意しましょう。'
      }
    },
    photo: {"file": "assets/photos/tateyama-snow-wall.webp", "title": "室堂雪の大谷01", "author": "くろふね", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:%E5%AE%A4%E5%A0%82%E9%9B%AA%E3%81%AE%E5%A4%A7%E8%B0%B701.jpg"},
    scene: 'clouds',
    lat: 36.5772, lng: 137.5958,
    kinds: ['snow', 'clouds', 'nature'],
    time: 'day',
    best: [4, 5, 6],
    timing: { ref: 'fixed', at: 600 },
    dest: '立山黒部アルペンルート 室堂ターミナル',
    official: { url: 'https://www.alpen-route.com/index.php', name: { en: 'Tateyama Kurobe Alpine Route Official Site', ko: '다테야마 구로베 알펜루트 공식 사이트', zh: '立山黑部阿爾卑斯山脈路線官方網站', ja: '立山黒部アルペンルート公式サイト' } },
    name: { en: 'Tateyama Snow Corridor (Yuki-no-Otani)', ko: '다테야마 눈의 회랑 (유키노오타니)', zh: '立山雪之大谷', ja: '立山・雪の大谷' },
    area: { en: 'Tateyama · Murodo', ko: '다테야마 · 무로도', zh: '立山町・室堂', ja: '立山町・室堂' },
    summary: {
      en: 'A road cut through the deep mountain snowpack, leaving towering white walls on both sides — you walk between them under a deep-blue alpine sky.',
      ko: '깊이 쌓인 산의 눈을 깎아 낸 도로 양옆으로 거대한 눈벽이 솟아 있습니다. 짙푸른 고산의 하늘 아래 그 사이를 걸어 볼 수 있습니다.',
      zh: '在厚厚的高山積雪中開出一條道路，兩側留下高聳的雪牆，可以在湛藍的高山晴空下漫步其間。',
      ja: '山の深い積雪を切り開いた道の両側に、そびえ立つ雪の壁。濃い青空の下、その間を歩くことができます。'
    },
    bestText: {
      en: 'Only in spring, roughly mid-April to June, when the route reopens. The walls are tallest right after opening and shrink as the season goes on.',
      ko: '노선이 개통되는 봄, 대략 4월 중순~6월에만 볼 수 있습니다. 개통 직후 눈벽이 가장 높고 시간이 지날수록 낮아집니다.',
      zh: '只有在路線開通的春季，約4月中旬～6月才看得到。剛開通時雪牆最高，之後會逐漸變矮。',
      ja: 'ルートが開通する春、おおむね4月中旬〜6月のみ。開通直後が最も高く、季節が進むにつれて低くなります。'
    },
    viewpoint: { en: 'Snow-wall walkway near Murodo Terminal', ko: '무로도 터미널 인근 눈벽 산책로', zh: '室堂巴士總站附近的雪牆步道', ja: '室堂ターミナル近くの雪の大谷ウォーク' },
    warnings: [
      {
        en: 'The route is closed in winter, and the opening dates and the snow-wall walk period change every year. Check the official Alpine Route site before you plan.',
        ko: '이 노선은 겨울에 폐쇄되며, 개통일과 눈벽 걷기 기간은 매년 달라집니다. 계획 전에 알펜루트 공식 사이트를 확인하세요.',
        zh: '此路線冬季封閉，開通日期與雪牆步道開放期間每年都不同，規劃前請先查看立山黑部阿爾卑斯山脈路線官方網站。',
        ja: 'ルートは冬季閉鎖され、開通日や雪の大谷ウォークの期間は毎年変わります。計画前に公式サイトを確認してください。'
      },
      {
        en: 'Private cars cannot drive up; you change between trains, cable cars and buses. Mountain weather turns quickly, and the walk can close in bad weather.',
        ko: '자가용으로는 올라갈 수 없고 열차, 케이블카, 버스를 갈아타야 합니다. 산 날씨는 급변하며, 악천후에는 산책로가 폐쇄될 수 있습니다.',
        zh: '自用車無法開上山，需轉乘電車、纜車和巴士。山上天氣變化快，天候不佳時步道可能關閉。',
        ja: 'マイカーでは上がれず、電車・ケーブルカー・バスを乗り継ぎます。山の天気は急変し、悪天候時はウォークが中止になることもあります。'
      }
    ],
    stays: [
      { name: { en: 'Murodo (mountain hotels)', ko: '무로도 (산악 호텔)', zh: '室堂（山上飯店）', ja: '室堂（山上のホテル）' }, mins: 5, mode: 'walk', query: '室堂 ホテル' },
      { name: { en: 'Toyama', ko: '도야마', zh: '富山', ja: '富山' }, mins: 120, mode: 'train', query: '富山駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Masu-zushi (trout sushi)', ko: '마스즈시 (송어 초밥)', zh: '鱒魚壽司', ja: 'ますのすし' }, months: ALL_MONTHS, desc: { en: 'Pressed sushi of trout on rice, wrapped in bamboo leaves — Toyama\'s classic travel bento.', ko: '대나무 잎으로 싼 밥 위에 송어를 얹어 눌러 만든 초밥. 도야마의 대표 에키벤입니다.', zh: '用竹葉包裹、把鱒魚壓在醋飯上的押壽司，是富山經典的鐵路便當。', ja: '笹の葉で包んだ酢飯に鱒をのせて押した、富山の定番駅弁。' } },
      { name: { en: 'Shiro-ebi (white shrimp)', ko: '시로에비 (흰새우)', zh: '白蝦', ja: '白えび' }, months: [4, 5, 6, 7, 8, 9, 10, 11], desc: { en: 'Delicate, translucent little shrimp from Toyama Bay, eaten raw or as crisp tempura.', ko: '도야마만에서 잡히는 작고 투명한 새우. 회나 바삭한 튀김으로 즐깁니다.', zh: '富山灣特產的半透明小蝦，可生吃或做成酥脆的天婦羅。', ja: '富山湾でとれる透き通った小さなえび。刺身やかき揚げで味わいます。' } }
    ],
    foodArea: '富山駅'
  },
  {
    id: 'kenrokuen',
    region: 'chubu',
    pref: CHUBU_ISHIKAWA,
    kids: {
      level: 'ok',
      note: {
        en: 'Paths are wide and mostly gentle, but ponds have no fences. Hold small children\'s hands near the water.',
        ko: '길은 넓고 대체로 완만하지만 연못에는 울타리가 없습니다. 물가에서는 어린아이의 손을 잡아 주세요.',
        zh: '園路寬敞且大多平緩，但池塘沒有圍欄，在水邊請牽好小孩的手。',
        ja: '園路は広くおおむね緩やかですが、池に柵はありません。水辺では小さな子と手をつなぎましょう。'
      }
    },
    photo: {"file": "assets/photos/kenrokuen.webp", "title": "Kenroku-en-winter-lantern", "author": "tab2_dawa", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:Kenroku-en-winter-lantern.jpg"},
    scene: 'grass',
    lat: 36.562, lng: 136.662,
    kinds: ['history', 'flowers', 'snow'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 480 },
    dest: '兼六園 徽軫灯籠',
    official: { url: 'https://shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/', name: { en: 'Ishikawa Pref. Kanazawa Castle & Kenrokuen Management Office', ko: '이시카와현 가나자와성·겐로쿠엔 관리사무소', zh: '石川縣金澤城・兼六園管理事務所', ja: '石川県金沢城・兼六園管理事務所' } },
    name: { en: 'Kenrokuen Garden', ko: '겐로쿠엔 정원', zh: '兼六園', ja: '兼六園' },
    area: { en: 'Kanazawa', ko: '가나자와시', zh: '金澤市', ja: '金沢市' },
    summary: {
      en: 'A grand strolling garden of the Edo-era Maeda lords, where a two-legged stone lantern stands at the edge of a calm pond — counted among Japan\'s three great gardens.',
      ko: '에도 시대 마에다 가문의 회유식 정원. 잔잔한 연못가에 다리가 둘인 석등이 서 있으며, 일본 3대 정원 중 하나로 꼽힙니다.',
      zh: '江戶時代加賀藩主前田家的迴遊式庭園，平靜的池畔立著一座雙腳石燈籠，被譽為日本三名園之一。',
      ja: '江戸時代の加賀藩主・前田家の回遊式庭園。静かな池のほとりに二本脚の石灯籠が立つ、日本三名園のひとつ。'
    },
    bestText: {
      en: 'Lovely all year. Plum blossoms in February–March, cherry blossoms in early April, autumn leaves in November, and rope "yukitsuri" protecting the pines in winter.',
      ko: '연중 아름답습니다. 2~3월은 매화, 4월 초는 벚꽃, 11월은 단풍, 겨울에는 소나무를 지탱하는 밧줄 \'유키쓰리\'가 볼거리입니다.',
      zh: '全年皆美。2～3月梅花、4月上旬櫻花、11月紅葉，冬季還能看到保護松樹的「雪吊」。',
      ja: '一年中美しい庭。2〜3月は梅、4月上旬は桜、11月は紅葉、冬は松を雪から守る雪吊りが見どころ。'
    },
    viewpoint: { en: 'Kotoji Lantern by Kasumigaike Pond', ko: '가스미가이케 연못의 고토지 석등', zh: '霞之池畔的徽軫燈籠', ja: '霞ヶ池の徽軫灯籠' },
    warnings: [
      {
        en: 'Opening hours change with the season, and there is an entry fee. Check the official site; arrive at opening time to avoid tour-group crowds.',
        ko: '개원 시간은 계절에 따라 바뀌며 입장료가 있습니다. 공식 사이트를 확인하고, 단체 관광객을 피하려면 개원 시간에 맞춰 가세요.',
        zh: '開園時間依季節而異，需購買門票，請查看官方網站。想避開旅行團人潮，建議開園時就入園。',
        ja: '開園時間は季節で変わり、入園料が必要です。公式サイトを確認し、団体客を避けるなら開園直後がおすすめ。'
      },
      {
        en: 'In winter, paths can be snowy and slippery. Wear shoes with good grip.',
        ko: '겨울에는 길이 눈으로 덮여 미끄러울 수 있습니다. 미끄럼에 강한 신발을 신으세요.',
        zh: '冬季園路可能積雪濕滑，請穿防滑的鞋子。',
        ja: '冬は園路が雪で滑りやすくなります。滑りにくい靴で出かけましょう。'
      }
    ],
    stays: [
      { name: { en: 'Korinbo / Katamachi', ko: '고린보 · 가타마치', zh: '香林坊・片町', ja: '香林坊・片町' }, mins: 10, mode: 'walk', query: '香林坊 ホテル' },
      { name: { en: 'Kanazawa Station', ko: '가나자와역', zh: '金澤站', ja: '金沢駅' }, mins: 15, mode: 'bus', query: '金沢駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Jibuni', ko: '지부니', zh: '治部煮', ja: '治部煮' }, months: ALL_MONTHS, desc: { en: 'Duck or chicken simmered in a thickened soy broth with wheat gluten — a classic of Kaga cuisine.', ko: '오리나 닭고기를 밀기울과 함께 걸쭉한 간장 국물에 조린 가가 요리의 대표 메뉴.', zh: '將鴨肉或雞肉與麵麩一起用勾芡醬油湯汁燉煮，是加賀料理的代表菜。', ja: '鴨や鶏肉を麩とともにとろみのある醤油味で煮た、加賀料理の代表格。' } },
      { name: { en: 'Kanazawa oden', ko: '가나자와 오뎅', zh: '金澤關東煮', ja: '金沢おでん' }, months: ALL_MONTHS, desc: { en: 'Light dashi oden with local touches like wheel-shaped gluten and, in winter, crab.', ko: '가벼운 국물의 오뎅으로, 바퀴 모양 밀기울이나 겨울철 게 등 지역만의 재료가 들어갑니다.', zh: '清爽高湯的關東煮，加入車輪麩或冬季螃蟹等在地食材。', ja: '澄んだだしのおでん。車麩や冬の蟹など、金沢ならではの具が楽しめます。' } }
    ],
    foodArea: '金沢 片町'
  },
  {
    id: 'matsumoto-castle',
    region: 'chubu',
    pref: CHUBU_NAGANO,
    kids: {
      level: 'caution',
      note: {
        en: 'Inside the keep, the wooden stairs are extremely steep, almost like ladders. Small children need close help; the grounds outside are flat and easy.',
        ko: '천수각 내부의 나무 계단은 사다리처럼 매우 가파릅니다. 어린아이는 곁에서 도와주세요. 바깥 경내는 평탄해 걷기 쉽습니다.',
        zh: '天守內的木樓梯非常陡，幾乎像梯子一樣，小孩需要大人在旁協助。城外園區平坦好走。',
        ja: '天守内の木の階段は、はしごのように急です。小さな子にはそばで手を貸しましょう。外の城内は平らで歩きやすいです。'
      }
    },
    photo: {"file": "assets/photos/matsumoto-castle.webp", "title": "130608 Matsumoto Castle Matsumoto Nagano pref Japan01bs5", "author": "663highland", "license": "CC BY 2.5", "licenseUrl": "https://creativecommons.org/licenses/by/2.5", "page": "https://commons.wikimedia.org/wiki/File:130608_Matsumoto_Castle_Matsumoto_Nagano_pref_Japan01bs5.jpg"},
    scene: 'town',
    lat: 36.239, lng: 137.969,
    kinds: ['history'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 540 },
    dest: '松本城',
    official: { url: 'https://www.matsumoto-castle.jp/', name: { en: 'National Treasure Matsumoto Castle Official Site', ko: '국보 마쓰모토성 공식 사이트', zh: '國寶松本城官方網站', ja: '国宝松本城 公式ホームページ' } },
    name: { en: 'Matsumoto Castle', ko: '마쓰모토성', zh: '松本城', ja: '松本城' },
    area: { en: 'Matsumoto', ko: '마쓰모토시', zh: '松本市', ja: '松本市' },
    summary: {
      en: 'A black-walled castle keep reflected in its moat, with a red bridge in front and the Northern Alps behind — one of Japan\'s few original keeps and a National Treasure.',
      ko: '해자에 비치는 검은 천수각, 앞쪽의 붉은 다리, 뒤로 펼쳐진 북알프스. 일본에 몇 남지 않은 원형 천수 중 하나로 국보입니다.',
      zh: '黑色天守倒映在護城河上，前方是紅色木橋，後方是北阿爾卑斯山。是日本少數保存原貌的天守之一，也是國寶。',
      ja: '堀に映る黒い天守と赤い橋、背後の北アルプス。日本に数少ない現存天守のひとつで、国宝です。'
    },
    bestText: {
      en: 'Good all year. Cherry blossoms around mid-April, and on clear winter days the snowy Alps stand out behind the keep.',
      ko: '연중 좋습니다. 벚꽃은 4월 중순경이며, 맑은 겨울날에는 천수각 뒤로 눈 덮인 알프스가 선명하게 보입니다.',
      zh: '全年皆宜。櫻花約在4月中旬；冬季晴天時，天守後方的雪白阿爾卑斯山格外清晰。',
      ja: '通年。桜は4月中旬ごろ。晴れた冬の日には天守の背後に雪のアルプスがくっきり見えます。'
    },
    viewpoint: { en: 'Inner moat by the red Uzumi Bridge', ko: '붉은 우즈미바시 다리 옆 내호', zh: '紅色埋橋旁的內護城河', ja: '赤い埋橋のある内堀' },
    warnings: [
      {
        en: 'On busy days, entry to the keep can mean long waits. Check the official site for hours and fees, and go early.',
        ko: '붐비는 날에는 천수각 입장에 오래 기다려야 할 수 있습니다. 공식 사이트에서 개관 시간과 요금을 확인하고 일찍 가세요.',
        zh: '人多的日子進入天守可能要排很久，請先在官方網站確認開放時間與門票，並盡早前往。',
        ja: '混雑日は天守に入るまで長く待つことがあります。開館時間や料金は公式サイトで確認し、早めに行きましょう。'
      },
      {
        en: 'You take your shoes off inside the keep, and the old floors can be cold in winter. Wear socks and easy-to-remove shoes.',
        ko: '천수각 안에서는 신발을 벗으며, 겨울에는 오래된 마루가 차갑습니다. 양말을 신고 벗기 쉬운 신발을 신으세요.',
        zh: '進入天守需脫鞋，冬季古老的木地板很冰冷，請穿襪子和方便穿脫的鞋。',
        ja: '天守内は靴を脱いで上がり、冬は古い床が冷えます。靴下をはき、脱ぎやすい靴で行きましょう。'
      }
    ],
    stays: [
      { name: { en: 'Matsumoto Station area', ko: '마쓰모토역 주변', zh: '松本站周邊', ja: '松本駅周辺' }, mins: 20, mode: 'walk', query: '松本駅 ホテル' },
      { name: { en: 'Asama Onsen', ko: '아사마 온천', zh: '淺間溫泉', ja: '浅間温泉' }, mins: 20, mode: 'bus', query: '浅間温泉 旅館' },
      { name: { en: 'Utsukushigahara Onsen', ko: '우쓰쿠시가하라 온천', zh: '美之原溫泉', ja: '美ヶ原温泉' }, mins: 25, mode: 'bus', query: '美ヶ原温泉 旅館' }
    ],
    foods: [
      { name: { en: 'Shinshu soba', ko: '신슈 소바', zh: '信州蕎麥麵', ja: '信州そば' }, months: ALL_MONTHS, desc: { en: 'Nagano\'s famous buckwheat noodles, served cold with a dipping sauce.', ko: '차갑게 쓰유에 찍어 먹는 나가노의 명물 메밀국수.', zh: '長野著名的蕎麥麵，冷麵沾醬汁享用。', ja: '冷たいつゆにつけて味わう、長野名物のそば。' } },
      { name: { en: 'Sanzoku-yaki', ko: '산조쿠야키', zh: '山賊燒', ja: '山賊焼' }, months: ALL_MONTHS, desc: { en: 'A whole chicken thigh marinated in garlic and soy, then deep-fried — Matsumoto\'s hearty local dish.', ko: '닭다리살 한 장을 마늘 간장에 재워 통째로 튀긴 마쓰모토의 향토 요리.', zh: '整片雞腿肉用大蒜醬油醃過後油炸，是松本份量十足的在地料理。', ja: '鶏もも肉一枚をにんにく醤油に漬けて揚げた、松本のご当地料理。' } }
    ],
    foodArea: '松本 中町'
  },
  {
    id: 'snow-monkeys',
    region: 'chubu',
    pref: CHUBU_NAGANO,
    kids: {
      level: 'caution',
      note: {
        en: 'The forest trail (about 30 minutes) is snowy and icy in winter. The monkeys are wild: keep children from touching, feeding or staring at them, and keep food out of sight.',
        ko: '숲길(약 30분)은 겨울에 눈과 얼음으로 덮입니다. 원숭이는 야생이므로 아이가 만지거나 먹이를 주거나 눈을 빤히 쳐다보지 않게 하고, 음식은 보이지 않게 넣어 두세요.',
        zh: '森林步道（約30分鐘）冬季會積雪結冰。猴子是野生的，請別讓孩子觸摸、餵食或直盯著牠們看，食物也要收好。',
        ja: '森の遊歩道（約30分）は冬は雪と氷に覆われます。サルは野生なので、子どもが触ったり餌をあげたり目を合わせたりしないよう注意し、食べ物はしまっておきましょう。'
      }
    },
    photo: {"file": "assets/photos/snow-monkeys.webp", "title": "Onsen Macaque", "author": "Asteiner", "license": "CC BY 3.0", "licenseUrl": "https://creativecommons.org/licenses/by/3.0", "page": "https://commons.wikimedia.org/wiki/File:Onsen_Macaque.JPG"},
    scene: 'onsen',
    lat: 36.733, lng: 138.463,
    kinds: ['snow', 'onsen', 'nature'],
    time: 'day',
    best: [12, 1, 2],
    timing: { ref: 'fixed', at: 600 },
    dest: '地獄谷野猿公苑',
    official: { url: 'https://jigokudani-yaenkoen.co.jp/', name: { en: 'Jigokudani Yaen-koen (Snow Monkey Park)', ko: '지고쿠다니 야생 원숭이 공원', zh: '地獄谷野猿公苑', ja: '地獄谷野猿公苑' } },
    name: { en: 'Jigokudani Snow Monkeys', ko: '지고쿠다니 원숭이 공원', zh: '地獄谷野猿公苑', ja: '地獄谷野猿公苑のスノーモンキー' },
    area: { en: 'Yamanouchi', ko: '야마노우치마치', zh: '山之內町', ja: '山ノ内町' },
    summary: {
      en: 'Wild Japanese macaques soaking in a steaming hot spring in a snowy mountain valley, their fur dusted with snow.',
      ko: '눈 덮인 산골짜기에서 김이 오르는 온천에 몸을 담근 야생 일본원숭이. 털 위에 눈이 소복이 내려앉습니다.',
      zh: '在白雪覆蓋的山谷中，野生日本獼猴泡在冒著熱氣的溫泉裡，毛上還沾著雪花。',
      ja: '雪深い山あいの谷で、湯気の立つ温泉につかる野生のニホンザル。毛に雪が積もる姿も見られます。'
    },
    bestText: {
      en: 'December to February, when snow lies all around and the monkeys bathe most often. The park is open year-round, but they rarely bathe in summer.',
      ko: '눈이 쌓이고 원숭이가 가장 자주 온천에 들어가는 12~2월. 공원은 연중 열지만 여름에는 거의 목욕하지 않습니다.',
      zh: '12～2月積雪最深，猴子也最常泡湯。公園全年開放，但夏天猴子幾乎不泡溫泉。',
      ja: '雪が積もり、サルが最もよく入浴する12〜2月。公苑は通年開いていますが、夏はほとんど入浴しません。'
    },
    viewpoint: { en: 'Monkeys\' hot-spring pool, Jigokudani Monkey Park', ko: '지고쿠다니 야생 원숭이 공원의 원숭이 온천', zh: '地獄谷野猿公苑的猴子溫泉池', ja: '地獄谷野猿公苑の猿の露天風呂' },
    warnings: [
      {
        en: 'The monkeys come and go freely, so there are days when few appear. Check the park\'s official site for hours, fees and conditions.',
        ko: '원숭이는 자유롭게 오가기 때문에 거의 나타나지 않는 날도 있습니다. 개원 시간, 요금, 현장 상황은 공식 사이트에서 확인하세요.',
        zh: '猴子來去自如，有些日子幾乎看不到。開放時間、門票與現場狀況請查看官方網站。',
        ja: 'サルは自由に行き来するため、ほとんど現れない日もあります。開苑時間や料金、現地の状況は公式サイトで確認してください。'
      },
      {
        en: 'In winter, wear waterproof boots with good grip (or slip-on crampons) for the snowy trail. Keep selfie sticks and drones away from the monkeys.',
        ko: '겨울에는 눈길을 위해 방수 기능이 있고 미끄럼에 강한 신발(또는 간이 아이젠)을 신으세요. 원숭이 근처에서 셀카봉이나 드론 사용은 삼가세요.',
        zh: '冬季步道積雪，請穿防水防滑的靴子（或簡易冰爪）。在猴子附近請勿使用自拍棒或無人機。',
        ja: '冬は雪道に備えて、防水で滑りにくい靴（または簡易アイゼン）を。サルの近くでの自撮り棒やドローンは控えましょう。'
      }
    ],
    stays: [
      { name: { en: 'Kanbayashi Onsen', ko: '간바야시 온천', zh: '上林溫泉', ja: '上林温泉' }, mins: 35, mode: 'walk', query: '上林温泉 旅館' },
      { name: { en: 'Yudanaka & Shibu Onsen', ko: '유다나카 · 시부 온천', zh: '湯田中・澀溫泉', ja: '湯田中・渋温泉' }, mins: 50, mode: 'bus', query: '渋温泉 旅館' },
      { name: { en: 'Nagano', ko: '나가노', zh: '長野', ja: '長野' }, mins: 85, mode: 'bus', query: '長野駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Oyaki', ko: '오야키', zh: '信州烤餅（御燒）', ja: 'おやき' }, months: ALL_MONTHS, desc: { en: 'Nagano\'s dumplings of wheat dough stuffed with vegetables or sweet bean paste, grilled or steamed.', ko: '밀가루 반죽에 채소나 팥소를 넣어 굽거나 찐 나가노의 만두.', zh: '用麵皮包入蔬菜或紅豆餡，再烤或蒸成的長野鄉土點心。', ja: '小麦粉の生地に野菜やあんを包んで焼いたり蒸したりした、長野の郷土食。' } },
      { name: { en: 'Shinshu sake', ko: '신슈 사케', zh: '信州日本酒', ja: '信州の地酒' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Clean, crisp sake brewed with snowmelt water in the cold Nagano mountains.', ko: '추운 나가노 산간의 눈 녹은 물로 빚은 깔끔한 사케.', zh: '以長野寒冷山區的融雪水釀造、口感清爽的日本酒。', ja: '寒冷な信州の山の雪解け水で仕込む、すっきりとした地酒。' } }
    ],
    foodArea: '湯田中渋温泉'
  },
  {
    id: 'takayama',
    region: 'chubu',
    pref: CHUBU_GIFU,
    kids: {
      level: 'ok',
      note: {
        en: 'The old streets are flat and walkable, but cars use the narrow lanes, and there are open gutters along the edges.',
        ko: '옛 거리는 평탄해 걷기 좋지만, 좁은 길에도 차가 다니고 길가에 뚜껑 없는 수로가 있습니다.',
        zh: '老街平坦好走，但狹窄巷道仍有車輛通行，路邊也有沒加蓋的水溝。',
        ja: '古い町並みは平らで歩きやすいですが、狭い道にも車が通り、道の端にはふたのない側溝があります。'
      }
    },
    photo: {"file": "assets/photos/takayama.webp", "title": "Sanmachi Takayama02ds3872", "author": "663highland", "license": "CC BY 2.5", "licenseUrl": "https://creativecommons.org/licenses/by/2.5", "page": "https://commons.wikimedia.org/wiki/File:Sanmachi_Takayama02ds3872.jpg"},
    scene: 'town',
    lat: 36.1422, lng: 137.2594,
    kinds: ['history'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 480 },
    dest: '飛騨高山 さんまち通り',
    official: { url: 'https://www.hidatakayama.or.jp/', name: { en: 'Hida-Takayama Tourism & Convention Association', ko: '히다·다카야마 관광컨벤션협회', zh: '飛驒高山觀光會議協會', ja: '飛騨・高山観光コンベンション協会' } },
    name: { en: 'Takayama Old Town', ko: '다카야마 옛 거리', zh: '高山古街', ja: '飛騨高山の古い町並み' },
    area: { en: 'Takayama', ko: '다카야마시', zh: '高山市', ja: '高山市' },
    summary: {
      en: 'Rows of dark wooden merchant houses from the Edo period, with latticed fronts, cedar balls hanging at sake breweries and morning markets by the river.',
      ko: '격자창이 달린 에도 시대의 짙은 목조 상가가 늘어선 거리. 양조장의 삼나무 공과 강변의 아침 시장도 볼거리입니다.',
      zh: '江戶時代的深色木造商家沿街林立，格子窗、酒廠門前的杉玉，以及河邊的早市都別具風情。',
      ja: '格子戸のある江戸時代の黒い木造の商家が並ぶ町並み。造り酒屋の杉玉や川沿いの朝市も見どころ。'
    },
    bestText: {
      en: 'All year. Go early in the morning for quiet streets and the riverside morning markets. The famous Takayama Festival is held in mid-April and early October.',
      ko: '연중. 이른 아침에는 한적한 거리와 강변 아침 시장을 즐길 수 있습니다. 유명한 다카야마 마쓰리는 4월 중순과 10월 초에 열립니다.',
      zh: '全年皆可。清晨街道安靜，還能逛河邊的早市。著名的高山祭在4月中旬和10月上旬舉行。',
      ja: '通年。朝早くなら静かな町並みと川沿いの朝市を楽しめます。高山祭は4月中旬と10月上旬に行われます。'
    },
    viewpoint: { en: 'Sanmachi-suji (Kami-sannomachi street)', ko: '산마치스지 (가미산노마치 거리)', zh: '三町筋（上三之町）', ja: '三町筋（上三之町）' },
    warnings: [
      {
        en: 'Midday is crowded with tour groups, and many shops close in the late afternoon. Plan to explore in the morning.',
        ko: '한낮에는 단체 관광객으로 붐비고, 많은 가게가 늦은 오후에 문을 닫습니다. 오전 중에 둘러보세요.',
        zh: '中午時段旅行團很多，許多店家傍晚就打烊，建議上午前往。',
        ja: '昼間は団体客で混み合い、夕方早くに閉まる店も多いです。午前中に歩くのがおすすめ。'
      },
      {
        en: 'Rooms book out fast during the Takayama Festival. Check the festival dates and reserve early.',
        ko: '다카야마 마쓰리 기간에는 숙소가 빨리 찹니다. 축제 일정을 확인하고 일찍 예약하세요.',
        zh: '高山祭期間住宿很快就會客滿，請確認祭典日期並提早預訂。',
        ja: '高山祭の時期は宿がすぐ埋まります。日程を確認して早めに予約しましょう。'
      }
    ],
    stays: [
      { name: { en: 'Takayama Station area', ko: '다카야마역 주변', zh: '高山站周邊', ja: '高山駅周辺' }, mins: 10, mode: 'walk', query: '高山駅 ホテル' },
      { name: { en: 'Okuhida Onsen', ko: '오쿠히다 온천', zh: '奧飛驒溫泉鄉', ja: '奥飛騨温泉郷' }, mins: 60, mode: 'bus', query: '奥飛騨温泉郷 旅館' }
    ],
    foods: [
      { name: { en: 'Takayama ramen', ko: '다카야마 라멘', zh: '高山拉麵', ja: '高山ラーメン' }, months: ALL_MONTHS, desc: { en: 'Thin curly noodles in a clear soy-sauce broth — locals call it "chuka soba".', ko: '맑은 간장 국물에 가늘고 꼬불꼬불한 면. 현지에서는 \'주카소바\'라고 부릅니다.', zh: '清澈醬油湯頭配上細捲麵，當地人稱為「中華蕎麥麵」。', ja: '澄んだ醤油スープに細いちぢれ麺。地元では「中華そば」と呼ばれます。' } },
      { name: { en: 'Mitarashi dango', ko: '미타라시 당고', zh: '御手洗糰子', ja: 'みだらし団子' }, months: ALL_MONTHS, desc: { en: 'Grilled rice dumplings brushed with soy sauce — Hida style is savory rather than sweet.', ko: '간장을 발라 구운 경단. 히다식은 달지 않고 짭조름합니다.', zh: '刷上醬油烤的糰子，飛驒風味是鹹香而非甜味。', ja: '醤油をつけて焼いた団子。飛騨のものは甘くない醤油味です。' } },
      { name: { en: 'Hida sake', ko: '히다 사케', zh: '飛驒日本酒', ja: '飛騨の地酒' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Old breweries in the town offer tastings; look for the cedar ball hanging at the door.', ko: '마을의 오래된 양조장에서 시음할 수 있습니다. 문 앞에 걸린 삼나무 공을 찾아보세요.', zh: '鎮上的老酒廠提供試飲，認明門口懸掛的杉玉就對了。', ja: '町の古い造り酒屋で試飲ができます。軒先の杉玉が目印です。' } }
    ],
    foodArea: '高山 古い町並'
  },
  {
    id: 'kawaguchiko',
    region: 'chubu',
    pref: CHUBU_YAMANASHI,
    kids: {
      level: 'ok',
      note: {
        en: 'The lakeside paths are flat, but the shore has no fences and mornings are cold. Keep an eye on children near the water.',
        ko: '호숫가 길은 평탄하지만 물가에 울타리가 없고 아침은 춥습니다. 물가에서는 아이를 잘 지켜보세요.',
        zh: '湖畔步道平坦，但岸邊沒有圍欄，早晨也很冷，在水邊請留意孩子。',
        ja: '湖畔の道は平らですが、岸に柵はなく朝は冷え込みます。水辺では子どもから目を離さないでください。'
      }
    },
    photo: {"file": "assets/photos/kawaguchiko.webp", "title": "Autumn leaf color and Mount Fuji from Lake Kawaguchi", "author": "Alpsdake", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Autumn_leaf_color_and_Mount_Fuji_from_Lake_Kawaguchi.jpg"},
    scene: 'grass',
    lat: 35.5256, lng: 138.7624,
    kinds: ['clouds', 'nature', 'flowers'],
    time: 'dawn',
    best: [11, 12, 1, 2, 4],
    timing: { ref: 'sunrise', offset: 0 },
    dest: '河口湖 もみじ回廊',
    official: { url: 'https://fujisan.ne.jp/', name: { en: 'Fujikawaguchiko Tourism Federation', ko: '후지카와구치코마치 관광연맹', zh: '富士河口湖町觀光聯盟', ja: '富士河口湖町観光連盟' } },
    name: { en: 'Lake Kawaguchi and Mt. Fuji', ko: '가와구치코와 후지산', zh: '河口湖與富士山', ja: '河口湖と富士山' },
    area: { en: 'Fujikawaguchiko', ko: '후지카와구치코마치', zh: '富士河口湖町', ja: '富士河口湖町' },
    summary: {
      en: 'Mt. Fuji rising across the water from the lake\'s north shore, framed by maple leaves in autumn and mirrored on calm mornings.',
      ko: '호수 북쪽 기슭에서 물 건너편으로 솟은 후지산. 가을에는 단풍이 액자처럼 감싸고, 바람 없는 아침에는 수면에 비칩니다.',
      zh: '從湖的北岸隔水眺望富士山，秋天有楓葉點綴，無風的早晨還能看到湖面倒影。',
      ja: '湖の北岸から湖越しに望む富士山。秋は紅葉に彩られ、風のない朝には湖面に映り込みます。'
    },
    bestText: {
      en: 'Autumn leaves in early-mid November, clear snowy Fuji in winter, cherry blossoms in mid-April. Fuji is most often visible early in the morning.',
      ko: '단풍은 11월 초~중순, 겨울에는 맑은 하늘에 눈 덮인 후지산, 4월 중순에는 벚꽃. 후지산은 이른 아침에 가장 잘 보입니다.',
      zh: '11月上中旬紅葉，冬季可見晴空下的雪白富士山，4月中旬則有櫻花。富士山在清晨最容易看見。',
      ja: '紅葉は11月上〜中旬、冬は雪をかぶった富士山がくっきり、桜は4月中旬。富士山は早朝が最も見えやすい。'
    },
    viewpoint: { en: 'North shore of the lake (Momiji Corridor, Oishi Park)', ko: '호수 북쪽 기슭 (모미지 회랑, 오이시 공원)', zh: '湖北岸（楓葉迴廊、大石公園）', ja: '湖の北岸（もみじ回廊・大石公園）' },
    warnings: [
      {
        en: 'Mt. Fuji is often hidden by clouds, especially in summer. Check the weather and have a backup plan.',
        ko: '후지산은 특히 여름에 구름에 가려지는 날이 많습니다. 날씨를 확인하고 대안 일정을 준비하세요.',
        zh: '富士山常被雲遮住，夏季尤其如此。請確認天氣並準備備案。',
        ja: '富士山は特に夏、雲に隠れる日が多いです。天気を確認し、代わりの予定も考えておきましょう。'
      },
      {
        en: 'Roads around the lake jam badly during the autumn-leaf season. Use the sightseeing buses, and don\'t stop on roads or private land for photos.',
        ko: '단풍철에는 호수 주변 도로가 심하게 막힙니다. 관광 버스를 이용하고, 사진을 위해 도로나 사유지에 멈추지 마세요.',
        zh: '紅葉季湖邊道路嚴重塞車，請搭乘觀光巴士，也不要為了拍照停在道路或私人土地上。',
        ja: '紅葉の時期は湖周辺の道路がひどく渋滞します。周遊バスを使い、撮影のために道路や私有地に立ち止まらないでください。'
      }
    ],
    stays: [
      { name: { en: 'Kawaguchiko Onsen (lakeside inns)', ko: '가와구치코 온천 (호숫가 료칸)', zh: '河口湖溫泉（湖畔旅館）', ja: '河口湖温泉（湖畔の宿）' }, mins: 20, mode: 'bus', query: '河口湖温泉 旅館' },
      { name: { en: 'Kawaguchiko Station area', ko: '가와구치코역 주변', zh: '河口湖站周邊', ja: '河口湖駅周辺' }, mins: 25, mode: 'bus', query: '河口湖駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Hoto noodle stew', ko: '호토', zh: '餺飥麵', ja: 'ほうとう' }, months: ALL_MONTHS, desc: { en: 'Flat noodles simmered with pumpkin and vegetables in miso — perfect after a cold lakeside morning.', ko: '넓적한 면을 호박, 채소와 함께 된장 국물에 끓인 요리. 추운 호숫가 아침 뒤에 제격입니다.', zh: '寬麵與南瓜、蔬菜一起用味噌燉煮，最適合在寒冷的湖畔早晨後來一碗。', ja: '平たい麺をかぼちゃや野菜と味噌で煮込んだ一品。冷えた湖畔の朝のあとにぴったり。' } },
      { name: { en: 'Shingen mochi', ko: '신겐 모치', zh: '信玄餅', ja: '信玄餅' }, months: ALL_MONTHS, desc: { en: 'Soft rice cakes dusted with roasted soybean flour, eaten with brown-sugar syrup.', ko: '볶은 콩가루를 묻힌 부드러운 떡에 흑당 시럽을 뿌려 먹는 야마나시 과자.', zh: '裹上黃豆粉的軟Q麻糬，淋上黑糖蜜享用的山梨名產。', ja: 'きな粉をまぶしたやわらかい餅に、黒蜜をかけて食べる山梨の銘菓。' } },
      { name: { en: 'Yamanashi wine', ko: '야마나시 와인', zh: '山梨葡萄酒', ja: '山梨ワイン' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Japan\'s leading wine region; try a crisp white from the local Koshu grape.', ko: '일본 최대의 와인 산지. 현지 고슈 품종의 상큼한 화이트 와인을 맛보세요.', zh: '日本首屈一指的葡萄酒產地，推薦在地甲州葡萄釀的清爽白酒。', ja: '日本を代表するワイン産地。地元の甲州種の爽やかな白をぜひ。' } }
    ],
    foodArea: '河口湖'
  },
  {
    id: 'miho-matsubara',
    region: 'chubu',
    pref: CHUBU_SHIZUOKA,
    kids: {
      level: 'caution',
      note: {
        en: 'The pebble beach drops off steeply and waves can be strong. Keep children well back from the water\'s edge.',
        ko: '자갈 해변은 물속으로 급격히 깊어지고 파도가 강할 수 있습니다. 아이가 물가에 가까이 가지 않게 하세요.',
        zh: '礫石海灘入水後很快就變深，浪也可能很大，請讓孩子遠離水邊。',
        ja: '砂利の浜は急に深くなり、波が強いこともあります。子どもを波打ち際に近づけないでください。'
      }
    },
    photo: {"file": "assets/photos/miho-matsubara.webp", "title": "Miho no Matsubara and Mount Fuji", "author": "Alpsdake", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Miho_no_Matsubara_and_Mount_Fuji.JPG"},
    scene: 'sea',
    lat: 34.999, lng: 138.524,
    kinds: ['clouds', 'sea', 'nature'],
    time: 'dawn',
    best: [11, 12, 1, 2, 3],
    timing: { ref: 'sunrise', offset: 30 },
    dest: '三保の松原 羽衣の松',
    official: { url: 'https://miho-no-matsubara.jp/', name: { en: 'Miho no Matsubara Cultural Center "Mihoshirube" (Shizuoka City)', ko: '미호노마쓰바라 문화창조센터 ‘미호시루베’ (시즈오카시)', zh: '三保松原文化創造中心「Mihoshirube」（靜岡市）', ja: '静岡市三保松原文化創造センター みほしるべ' } },
    name: { en: 'Miho no Matsubara and Mt. Fuji', ko: '미호노마쓰바라와 후지산', zh: '三保松原與富士山', ja: '三保の松原と富士山' },
    area: { en: 'Shimizu, Shizuoka City', ko: '시즈오카시 시미즈구', zh: '靜岡市清水區', ja: '静岡市清水区' },
    summary: {
      en: 'A long pine-lined beach where Mt. Fuji rises across Suruga Bay — a scene painted for centuries and now part of the Fujisan World Heritage site.',
      ko: '소나무 숲이 이어진 긴 해변 너머 스루가만 건너편으로 후지산이 솟아 있습니다. 수백 년 동안 그림에 담겨 온 풍경으로, 후지산 세계유산의 일부입니다.',
      zh: '綿延的松林海灘隔著駿河灣遙望富士山，是數百年來入畫的名景，也是富士山世界遺產的一部分。',
      ja: '松林が続く長い浜から、駿河湾越しに富士山を望む。古くから絵に描かれてきた景色で、富士山の世界遺産の構成資産です。'
    },
    bestText: {
      en: 'Late autumn to early spring, when the air is clear and Fuji wears snow. Mornings give the best chance of a clear view; summer haze often hides the mountain.',
      ko: '공기가 맑고 후지산에 눈이 덮이는 늦가을~초봄. 아침에 맑게 볼 확률이 가장 높고, 여름에는 연무로 잘 보이지 않는 날이 많습니다.',
      zh: '晚秋到初春空氣清澈，富士山也覆著白雪。早晨最容易看清楚，夏季常因霧靄而看不見。',
      ja: '空気が澄み、富士山が雪をかぶる晩秋〜早春。朝がいちばん見えやすく、夏はかすみで隠れがちです。'
    },
    viewpoint: { en: 'Beach near the Hagoromo Pine', ko: '하고로모노마쓰(날개옷 소나무) 앞 해변', zh: '羽衣之松附近的海灘', ja: '羽衣の松近くの浜' },
    warnings: [
      {
        en: 'Swimming here is dangerous because of the steep drop-off and strong waves. Stay on the beach and follow posted signs.',
        ko: '급격히 깊어지는 바닥과 강한 파도 때문에 이곳에서의 수영은 위험합니다. 해변에만 머물고 현장 안내를 따르세요.',
        zh: '這裡海底陡降且浪大，游泳很危險。請待在沙灘上並遵守現場告示。',
        ja: '急に深くなる海底と強い波のため、ここでの遊泳は危険です。浜にとどまり、現地の表示に従ってください。'
      },
      {
        en: 'Mt. Fuji is often hidden by clouds or haze. Check the weather the day before and have a backup plan.',
        ko: '후지산은 구름이나 연무에 가려지는 날이 많습니다. 전날 날씨를 확인하고 대안 일정을 준비하세요.',
        zh: '富士山常被雲或霧靄遮住，請前一天確認天氣並準備備案。',
        ja: '富士山は雲やかすみで見えない日も多いです。前日に天気を確認し、代わりの予定も考えておきましょう。'
      }
    ],
    stays: [
      { name: { en: 'Shimizu', ko: '시미즈', zh: '清水', ja: '清水' }, mins: 25, mode: 'bus', query: '清水駅 ホテル' },
      { name: { en: 'Shizuoka', ko: '시즈오카', zh: '靜岡', ja: '静岡' }, mins: 50, mode: 'bus', query: '静岡駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Sakura shrimp', ko: '사쿠라에비 (벚꽃새우)', zh: '櫻花蝦', ja: '桜えび' }, months: [4, 5, 6, 10, 11, 12], desc: { en: 'Tiny pink shrimp landed in Japan only from Suruga Bay, best as crunchy kakiage tempura.', ko: '일본에서는 스루가만에서만 잡히는 작은 분홍 새우. 바삭한 가키아게 튀김이 별미입니다.', zh: '在日本只有駿河灣捕得到的粉紅小蝦，做成酥脆的炸什錦最美味。', ja: '国内では駿河湾だけで水揚げされる小さな桜色のえび。サクサクのかき揚げが絶品。' } },
      { name: { en: 'Shimizu tuna', ko: '시미즈 참치', zh: '清水鮪魚', ja: '清水のまぐろ' }, months: ALL_MONTHS, desc: { en: 'Shimizu is one of Japan\'s great tuna ports; enjoy it as sashimi or a rice bowl near the harbor.', ko: '시미즈는 일본 유수의 참치 항구입니다. 항구 근처에서 회나 덮밥으로 즐겨 보세요.', zh: '清水是日本數一數二的鮪魚港，可在港邊品嘗生魚片或丼飯。', ja: '清水は日本有数のまぐろの港。港の近くで刺身や丼で味わえます。' } },
      { name: { en: 'Shizuoka oden', ko: '시즈오카 오뎅', zh: '靜岡關東煮', ja: '静岡おでん' }, months: ALL_MONTHS, desc: { en: 'Dark-broth oden on skewers, topped with dried fish powder and seaweed flakes.', ko: '진한 국물에 꼬치로 꽂은 오뎅에 생선 가루와 파래 가루를 뿌려 먹습니다.', zh: '用深色湯頭燉煮的串式關東煮，撒上魚粉和青海苔享用。', ja: '黒いだしで煮た串刺しのおでんに、だし粉と青のりをかけて食べます。' } }
    ],
    foodArea: '清水港'
  },
  {
    id: 'gokayama-ainokura',
    region: 'chubu',
    pref: CHUBU_TOYAMA,
    kids: {
      level: 'ok',
      note: {
        en: 'The village is small and mostly flat, but lanes are packed with snow and ice in winter. Dress children warmly and keep them off the deep snowbanks.',
        ko: '마을은 작고 대체로 평탄하지만 겨울에는 길이 눈과 얼음으로 덮입니다. 아이에게 따뜻한 옷을 입히고 깊이 쌓인 눈더미에 올라가지 않게 하세요.',
        zh: '村落不大且大多平坦，但冬季道路覆蓋積雪與冰。請讓孩子穿暖，並別讓他們爬上深厚的雪堆。',
        ja: '集落は小さくほぼ平らですが、冬は道が雪と氷で覆われます。子どもは暖かい服装にし、深い雪だまりに入らないよう気をつけましょう。'
      }
    },
    photo: {"file": "assets/photos/gokayama-ainokura.webp", "title": "View of Ainokura, Gokayama, Nanto, Toyama in a snowy day 1", "author": "そらみみ", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:View_of_Ainokura,_Gokayama,_Nanto,_Toyama_in_a_snowy_day_1.JPG"},
    scene: 'town',
    lat: 36.428, lng: 136.933,
    kinds: ['snow', 'history'],
    time: 'day',
    best: [12, 1, 2],
    timing: { ref: 'fixed', at: 600 },
    dest: '五箇山 相倉合掌造り集落',
    official: { url: 'https://gokayama-info.jp/', name: { en: 'Gokayama Official Tourism Site (Gokayama General Information Center)', ko: '고카야마 공식 관광 사이트 (고카야마 종합안내소)', zh: '五箇山官方觀光網站（五箇山綜合服務處）', ja: '世界遺産五箇山 観光情報サイト（五箇山総合案内所）' } },
    name: { en: 'Gokayama Ainokura in Snow', ko: '눈 덮인 고카야마 아이노쿠라 마을', zh: '雪中的五箇山相倉合掌村', ja: '雪の五箇山・相倉合掌造り集落' },
    area: { en: 'Nanto · Gokayama', ko: '난토시 · 고카야마', zh: '南礪市・五箇山', ja: '南砺市・五箇山' },
    summary: {
      en: 'About twenty steep thatched farmhouses buried in deep snow on a quiet mountain terrace — a World Heritage village that feels calmer and more lived-in than nearby Shirakawa-go.',
      ko: '조용한 산간 대지에 약 20채의 가파른 초가집이 깊은 눈에 파묻혀 있습니다. 가까운 시라카와고보다 한적하고 생활의 정취가 느껴지는 세계유산 마을입니다.',
      zh: '約二十棟陡峭的茅草屋靜靜埋在山間台地的深雪中，是比鄰近的白川鄉更寧靜、更有生活氣息的世界遺產村落。',
      ja: '山あいの静かな台地に、約20棟の急な茅葺き屋根の家が深い雪に埋もれる世界遺産の集落。近くの白川郷より落ち着いた、暮らしの気配が残る里です。'
    },
    bestText: {
      en: 'Snow usually covers the roofs from about late December to February. On a few winter evenings (usually in January–February) the village is lit up, sometimes with advance booking required.',
      ko: '보통 12월 하순~2월경 지붕이 눈으로 덮입니다. 겨울의 며칠 저녁(보통 1~2월)에는 마을 라이트업이 열리며, 사전 예약이 필요한 경우도 있습니다.',
      zh: '屋頂通常在12月下旬～2月左右覆雪。冬季有幾個晚上（通常在1～2月）會舉辦點燈，有時需事先預約。',
      ja: '屋根が雪に覆われるのは例年12月下旬〜2月ごろ。冬の数日間（例年1〜2月）は夜のライトアップがあり、事前予約が必要な年もあります。'
    },
    viewpoint: { en: 'Hillside viewpoint above the village (Zenkei Spot)', ko: '마을 위쪽 언덕의 전망 포인트 (전경 포인트)', zh: '村落上方山坡的全景觀景點', ja: '集落上手の全景撮影ポイント' },
    warnings: [
      {
        en: 'This is one of Japan\'s snowiest areas: roads can close or buses run late in heavy snow. Check road and bus information, and don\'t drive without winter tires and experience.',
        ko: '일본에서도 손꼽히는 폭설 지대로, 큰 눈이 오면 도로가 통제되거나 버스가 늦을 수 있습니다. 도로와 버스 정보를 확인하고, 겨울용 타이어와 경험 없이 운전하지 마세요.',
        zh: '這裡是日本數一數二的豪雪地帶，大雪時道路可能封閉或巴士誤點。請確認路況與巴士資訊，沒有雪胎與雪地駕駛經驗請勿開車前往。',
        ja: '日本有数の豪雪地帯で、大雪の日は道路の通行止めやバスの遅れがあります。道路・バス情報を確認し、冬用タイヤと雪道の経験なしに車で行くのはやめましょう。'
      },
      {
        en: 'Light-up dates and booking rules change every year, and the houses are private homes. Check the official site, and stay off private yards and fields.',
        ko: '라이트업 일정과 예약 방법은 매년 달라지며, 집들은 실제 주민이 사는 민가입니다. 공식 사이트를 확인하고 마당이나 논밭에 들어가지 마세요.',
        zh: '點燈日期與預約方式每年不同，房屋也都是居民的住家。請查看官方網站，不要進入私人庭院或田地。',
        ja: 'ライトアップの日程や予約方法は毎年変わり、家々は住民の住まいです。公式サイトを確認し、庭や田畑には入らないでください。'
      }
    ],
    stays: [
      { name: { en: 'Gassho farmhouse inn (Ainokura)', ko: '갓쇼즈쿠리 민박 (아이노쿠라)', zh: '合掌屋民宿（相倉）', ja: '合掌造りの民宿（相倉）' }, mins: 5, mode: 'walk', query: '五箇山 相倉 民宿' },
      { name: { en: 'Shirakawa-go', ko: '시라카와고', zh: '白川鄉', ja: '白川郷' }, mins: 45, mode: 'bus', query: '白川郷 民宿' },
      { name: { en: 'Takaoka', ko: '다카오카', zh: '高岡', ja: '高岡' }, mins: 90, mode: 'bus', query: '高岡駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Gokayama tofu', ko: '고카야마 두부', zh: '五箇山豆腐', ja: '五箇山豆腐' }, months: ALL_MONTHS, desc: { en: 'Extra-firm tofu so dense it is said you can tie it with rope — grilled, simmered or eaten as sashimi.', ko: '밧줄로 묶을 수 있다고 할 만큼 단단한 두부. 굽거나 조리거나 회처럼 먹습니다.', zh: '據說硬到可以用繩子綁起來的結實豆腐，可烤、可燉，也能像生魚片一樣吃。', ja: '縄で縛っても崩れないといわれる固い豆腐。焼いても煮ても、刺身でも味わえます。' } },
      { name: { en: 'Gokayama sake', ko: '고카야마 사케', zh: '五箇山日本酒', ja: '五箇山の地酒' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Sake brewed in the snowy valley with clear mountain water — a warming cup on a winter night.', ko: '눈 많은 골짜기에서 맑은 산의 물로 빚은 사케. 겨울밤 몸을 데워 주는 한 잔입니다.', zh: '在雪國山谷中以清澈山泉水釀造的日本酒，是冬夜暖身的一杯。', ja: '雪深い谷で清らかな山の水を使って仕込む地酒。冬の夜に体が温まる一杯。' } }
    ],
    foodArea: '五箇山'
  },
  {
    id: 'shibu-onsen',
    region: 'chubu',
    pref: CHUBU_NAGANO,
    kids: {
      level: 'caution',
      note: {
        en: 'The public baths are small and the water is very hot — test it first and cool it down for children. The stone lanes are narrow, slope gently and get icy in winter.',
        ko: '공동탕은 작고 물이 매우 뜨겁습니다. 먼저 온도를 확인하고 아이를 위해 물을 식혀 주세요. 돌길은 좁고 완만한 경사가 있으며 겨울에는 얼 수 있습니다.',
        zh: '公共浴池很小，泉水非常燙，請先試水溫並為孩子調涼。石板巷道狹窄、略有坡度，冬季可能結冰。',
        ja: '共同浴場は小さく、お湯がとても熱いです。先に湯温を確かめ、子どもには水でうめてあげましょう。石畳の路地は狭く緩い坂で、冬は凍ることもあります。'
      }
    },
    photo: {"file": "assets/photos/shibu-onsen.webp", "title": "Japan A Night in Shibu Onsen (14012826572)", "author": "Yiannis Theologos Michellis", "license": "CC0", "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:Japan_A_Night_in_Shibu_Onsen_(14012826572).jpg"},
    scene: 'onsen',
    lat: 36.735, lng: 138.425,
    kinds: ['onsen', 'night', 'history'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: 30 },
    dest: '渋温泉',
    official: { url: 'https://www.info-yamanouchi.net/area/yuda/', name: { en: 'Yamanouchi Town Official Tourism Site (Yudanaka-Shibu Onsen)', ko: '야마노우치마치 공식 관광 사이트 (유다나카·시부 온천)', zh: '山之內町官方觀光網站（湯田中澀溫泉鄉）', ja: '山ノ内町オフィシャルサイト（湯田中渋温泉郷）' } },
    name: { en: 'Shibu Onsen', ko: '시부 온천', zh: '澀溫泉', ja: '渋温泉' },
    area: { en: 'Yamanouchi', ko: '야마노우치마치', zh: '山之內町', ja: '山ノ内町' },
    summary: {
      en: 'A narrow stone-paved lane lined with old wooden inns, glowing under lanterns at night as guests in yukata stroll between nine little public bathhouses.',
      ko: '오래된 목조 료칸이 늘어선 좁은 돌길. 밤이면 등불이 켜지고, 유카타 차림의 손님들이 아홉 곳의 작은 공동탕을 돌아다닙니다.',
      zh: '狹窄的石板路兩旁是古老的木造旅館，夜晚燈籠亮起，穿著浴衣的旅客在九座小巧的公共浴場間漫步。',
      ja: '古い木造の旅館が並ぶ細い石畳の路地。夜は灯りがともり、浴衣姿の客が九つの小さな外湯をめぐり歩きます。'
    },
    bestText: {
      en: 'All year; the lanes look best after dark. Winter adds snow on the roofs and pairs well with a morning trip to the snow monkeys nearby.',
      ko: '연중. 거리는 해가 진 뒤가 가장 아름답습니다. 겨울에는 지붕에 눈이 쌓이고, 아침에 근처 원숭이 온천을 함께 둘러보기 좋습니다.',
      zh: '全年皆宜，天黑後的街景最美。冬季屋頂積雪，還能隔天早上順道去附近看泡湯的雪猴。',
      ja: '通年。路地は日が暮れてからが最も風情があります。冬は屋根に雪が積もり、近くのスノーモンキーと組み合わせるのもおすすめ。'
    },
    viewpoint: { en: 'Main stone-paved lane of the onsen town', ko: '온천 마을의 돌길 중심가', zh: '溫泉街的石板主巷', ja: '温泉街の石畳の通り' },
    warnings: [
      {
        en: 'The nine public baths are mainly for guests staying at Shibu Onsen inns, who borrow a key from their inn. Day visitors have very limited access, so stay the night to go bath-hopping.',
        ko: '아홉 곳의 공동탕은 주로 시부 온천 숙소에 묵는 손님이 숙소에서 열쇠를 빌려 이용합니다. 당일 방문객은 이용이 매우 제한되니, 온천 순례를 하려면 숙박하세요.',
        zh: '九座公共浴場主要供入住澀溫泉旅館的客人使用，需向旅館借鑰匙。當日來回的遊客幾乎無法使用，想泡湯巡禮請住一晚。',
        ja: '九つの外湯は主に渋温泉の宿泊客向けで、宿で鍵を借りて入ります。日帰り客が入れる場所はごく限られるので、外湯めぐりは泊まって楽しみましょう。'
      },
      {
        en: 'Most of the lane is a quiet residential area at night. Keep voices down, and don\'t photograph other bathers or step inside inns uninvited.',
        ko: '밤의 골목은 대부분 조용한 생활 공간입니다. 목소리를 낮추고, 다른 입욕객을 촬영하거나 허락 없이 료칸에 들어가지 마세요.',
        zh: '夜晚的巷弄大多是安靜的生活區域，請放低音量，不要拍攝其他泡湯客，也別擅自進入旅館。',
        ja: '夜の路地は静かな生活の場でもあります。大声を控え、ほかの入浴客を撮影したり、無断で旅館に入ったりしないでください。'
      }
    ],
    stays: [
      { name: { en: 'Shibu Onsen inns', ko: '시부 온천 료칸', zh: '澀溫泉旅館', ja: '渋温泉の旅館' }, mins: 3, mode: 'walk', query: '渋温泉 旅館' },
      { name: { en: 'Yudanaka Onsen', ko: '유다나카 온천', zh: '湯田中溫泉', ja: '湯田中温泉' }, mins: 10, mode: 'bus', query: '湯田中温泉 旅館' },
      { name: { en: 'Nagano', ko: '나가노', zh: '長野', ja: '長野' }, mins: 60, mode: 'train', query: '長野駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Shinshu apples', ko: '신슈 사과', zh: '信州蘋果', ja: '信州りんご' }, months: [9, 10, 11, 12], desc: { en: 'Crisp, sweet apples from the orchards around Yamanouchi, fresh from the autumn harvest.', ko: '야마노우치 주변 과수원에서 가을에 갓 수확한 아삭하고 달콤한 사과.', zh: '山之內町周邊果園秋季現採、清脆香甜的蘋果。', ja: '山ノ内町周辺の果樹園でとれる、秋の収穫したての甘くて歯ごたえのあるりんご。' } },
      { name: { en: 'Shiga Kogen craft beer', ko: '시가코겐 크래프트 맥주', zh: '志賀高原精釀啤酒', ja: '志賀高原ビール' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Craft beer from an old sake brewery in the onsen town — a good match after a hot bath.', ko: '온천 마을의 오래된 양조장에서 만드는 크래프트 맥주. 뜨거운 온천 뒤에 잘 어울립니다.', zh: '溫泉街老字號酒廠釀造的精釀啤酒，泡完溫泉後來一杯正好。', ja: '温泉街の老舗酒蔵がつくるクラフトビール。湯上がりの一杯にぴったり。' } }
    ],
    foodArea: '渋温泉'
  },
  {
    id: 'kawazu-sakura',
    region: 'chubu',
    pref: CHUBU_SHIZUOKA,
    kids: {
      level: 'ok',
      note: {
        en: 'The riverside path is flat and easy, but it gets very crowded at festival time and the riverbank has no fences. Hold small children\'s hands.',
        ko: '강변 산책로는 평탄해 걷기 쉽지만 축제 기간에는 매우 붐비고 강둑에 울타리가 없습니다. 어린아이의 손을 잡아 주세요.',
        zh: '河畔步道平坦好走，但祭典期間非常擁擠，河岸也沒有圍欄，請牽好小孩的手。',
        ja: '川沿いの道は平らで歩きやすいですが、まつりの時期は大変混雑し、河原に柵はありません。小さな子とは手をつなぎましょう。'
      }
    },
    photo: {"file": "assets/photos/kawazu-sakura.webp", "title": "Kawazu river with its famous cherry blossoms - Flickr - odako1", "author": "Koichi Oda", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "page": "https://commons.wikimedia.org/wiki/File:Kawazu_river_with_its_famous_cherry_blossoms_-_Flickr_-_odako1.jpg"},
    scene: 'grass',
    lat: 34.758, lng: 138.985,
    kinds: ['flowers'],
    time: 'day',
    best: [2, 3],
    timing: { ref: 'fixed', at: 540 },
    dest: '河津桜並木 河津川',
    official: { url: 'https://www.kawazu-onsen.com/sakura/', name: { en: 'Kawazu Town Tourist Association', ko: '가와즈초 관광협회', zh: '河津町觀光協會', ja: '伊豆・河津町観光協会' } },
    name: { en: 'Kawazu Cherry Blossoms', ko: '가와즈 벚꽃', zh: '河津櫻', ja: '河津桜' },
    area: { en: 'Kawazu, Izu', ko: '이즈 · 가와즈초', zh: '伊豆・河津町', ja: '伊豆・河津町' },
    summary: {
      en: 'Deep-pink early cherry blossoms lining the Kawazu River for about 4 km, with yellow rapeseed flowers below — spring arrives here weeks before the rest of Japan.',
      ko: '가와즈강을 따라 약 4km에 걸쳐 진분홍 이른 벚꽃이 이어지고, 그 아래로 노란 유채꽃이 핍니다. 일본 다른 곳보다 몇 주 먼저 봄이 찾아옵니다.',
      zh: '濃粉色的早開櫻花沿著河津川綿延約4公里，樹下開滿黃色油菜花，春天比日本其他地方早了好幾週。',
      ja: '河津川沿い約4kmに濃いピンクの早咲きの桜が続き、足元には黄色い菜の花。日本のほかの地より数週間早く春が訪れます。'
    },
    bestText: {
      en: 'Usually early February to early March, peaking around mid-to-late February. The Kawazu Cherry Blossom Festival is usually held in February, with evening light-ups along the river.',
      ko: '보통 2월 초~3월 초, 절정은 2월 중·하순경입니다. 가와즈 벚꽃 축제는 보통 2월에 열리며, 강변에서 야간 라이트업도 진행됩니다.',
      zh: '通常為2月上旬～3月上旬，2月中下旬最盛。河津櫻祭通常在2月舉行，河畔還有夜間點燈。',
      ja: '例年2月上旬〜3月上旬で、見ごろは2月中〜下旬ごろ。河津桜まつりは例年2月に開かれ、川沿いの夜桜ライトアップもあります。'
    },
    viewpoint: { en: 'Riverside path from Kawazu Station toward the river mouth', ko: '가와즈역에서 하구 쪽으로 이어지는 강변 산책로', zh: '從河津站往河口方向的河畔步道', ja: '河津駅から河口方面へ続く川沿いの遊歩道' },
    warnings: [
      {
        en: 'Bloom timing shifts with the weather each year, and festival dates change too. Check the official bloom report before you go.',
        ko: '개화 시기는 해마다 날씨에 따라 달라지고 축제 일정도 바뀝니다. 출발 전 공식 개화 정보를 확인하세요.',
        zh: '花期每年會隨天氣變動，祭典日期也不固定，出發前請查看官方開花資訊。',
        ja: '開花時期はその年の天候で前後し、まつりの日程も変わります。出かける前に公式の開花情報を確認してください。'
      },
      {
        en: 'Roads to Kawazu jam badly on festival weekends. Take the train (Izukyu Line to Kawazu Station) and go on a weekday morning if you can.',
        ko: '축제 기간 주말에는 가와즈로 가는 도로가 심하게 막힙니다. 열차(이즈큐선 가와즈역)를 이용하고, 가능하면 평일 오전에 가세요.',
        zh: '祭典期間的週末，前往河津的道路嚴重塞車。請搭電車（伊豆急行線河津站），盡量選平日上午前往。',
        ja: 'まつり期間の週末は河津へ向かう道路がひどく渋滞します。電車（伊豆急行線・河津駅）を使い、できれば平日の午前中に行きましょう。'
      }
    ],
    stays: [
      { name: { en: 'Kawazu & Imaihama Onsen', ko: '가와즈 · 이마이하마 온천', zh: '河津・今井濱溫泉', ja: '河津・今井浜温泉' }, mins: 10, mode: 'walk', query: '河津 旅館' },
      { name: { en: 'Atagawa Onsen', ko: '아타가와 온천', zh: '熱川溫泉', ja: '熱川温泉' }, mins: 15, mode: 'train', query: '熱川温泉 旅館' },
      { name: { en: 'Shimoda', ko: '시모다', zh: '下田', ja: '下田' }, mins: 25, mode: 'train', query: '伊豆急下田駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Kinmedai (golden-eye snapper)', ko: '긴메다이 (금눈돔)', zh: '金目鯛', ja: '金目鯛' }, months: ALL_MONTHS, desc: { en: 'A red deep-sea fish landed on the Izu coast, best simmered sweet-savory in soy sauce.', ko: '이즈 연안에서 잡히는 붉은 심해어. 달짝지근한 간장 조림이 별미입니다.', zh: '伊豆沿岸捕獲的紅色深海魚，用醬油甜鹹燉煮最美味。', ja: '伊豆の沿岸で水揚げされる赤い深海魚。甘辛い煮付けが絶品。' } },
      { name: { en: 'Wasabi rice bowl', ko: '와사비 덮밥', zh: '山葵蓋飯', ja: 'わさび丼' }, months: ALL_MONTHS, desc: { en: 'Hot rice with bonito flakes and freshly grated local wasabi — simple, fragrant and not as fiery as you\'d think.', ko: '따뜻한 밥에 가쓰오부시를 얹고 갓 간 현지 와사비를 올린 덮밥. 단순하고 향긋하며 생각보다 맵지 않습니다.', zh: '熱白飯鋪上柴魚片，再放上現磨的在地山葵，簡單清香，辣度比想像中溫和。', ja: '温かいごはんにかつお節と、すりおろしたての地元のわさびをのせた丼。香りがよく、意外と辛くありません。' } }
    ],
    foodArea: '河津'
  }
);
