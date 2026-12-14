// 関東地方の景色（茨城・栃木・神奈川）
var KANTO_IBARAKI = { en: 'Ibaraki', ko: '이바라키현', zh: '茨城縣', ja: '茨城県' };
var KANTO_TOCHIGI = { en: 'Tochigi', ko: '도치기현', zh: '栃木縣', ja: '栃木県' };
var KANTO_KANAGAWA = { en: 'Kanagawa', ko: '가나가와현', zh: '神奈川縣', ja: '神奈川県' };

SPOTS.push(
  {
    id: 'hitachi-nemophila',
    region: 'kanto',
    pref: KANTO_IBARAKI,
    kids: {
      level: 'ok',
      note: {
        en: 'The park is huge. Rent a bicycle or ride the park train, and agree on a meeting point in the crowds.',
        ko: '공원이 매우 넓습니다. 자전거나 공원 열차를 이용하고, 붐빌 때를 대비해 만날 장소를 정해 두세요.',
        zh: '園區非常大，可租自行車或搭園內小火車。人潮多，請先和孩子約好集合地點。',
        ja: '園内はとても広いです。レンタサイクルや園内の列車を使い、混雑に備えて待ち合わせ場所を決めておきましょう。'
      }
    },
    photo: {"file": "assets/photos/hitachi-nemophila.webp", "title": "Hitachi Seaside Park 2018", "author": "Kakidai", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Hitachi_Seaside_Park_2018.jpg"},
    scene: 'grass',
    lat: 36.405, lng: 140.595,
    kinds: ['flowers'],
    time: 'day',
    best: [4, 5],
    timing: { ref: 'fixed', at: 570 },
    dest: '国営ひたち海浜公園 みはらしの丘',
    official: { url: 'https://www.hitachikaihin.jp/', name: { en: 'Hitachi Seaside Park', ko: '국영 히타치 해변공원', zh: '國營常陸海濱公園', ja: '国営ひたち海浜公園' } },
    name: { en: 'Blue Nemophila Hill', ko: '파란 네모필라 언덕', zh: '藍色粉蝶花之丘', ja: 'ネモフィラの青い丘' },
    area: { en: 'Hitachinaka', ko: '히타치나카시', zh: '常陸那珂市', ja: 'ひたちなか市' },
    summary: {
      en: 'Millions of tiny blue nemophila flowers cover a whole hill, blending into the sky and the Pacific beyond.',
      ko: '수백만 송이의 작은 파란 네모필라가 언덕 전체를 덮어, 하늘과 태평양으로 이어지는 듯합니다.',
      zh: '數百萬朵藍色粉蝶花覆蓋整座山丘，與天空和遠方的太平洋融為一片。',
      ja: '数百万本の小さな青いネモフィラが丘一面を覆い、空と太平洋に溶け込みます。'
    },
    bestText: {
      en: 'Mid-April to early May. In October the same hill turns red with kochia.',
      ko: '4월 중순~5월 초. 10월에는 같은 언덕이 코키아로 붉게 물듭니다.',
      zh: '4月中旬～5月上旬。10月同一座山丘會被掃帚草染成紅色。',
      ja: '4月中旬〜5月上旬。10月には同じ丘がコキアで赤く染まります。'
    },
    viewpoint: { en: 'Miharashi Hill', ko: '미하라시 언덕', zh: '展望之丘', ja: 'みはらしの丘' },
    warnings: [
      {
        en: 'Peak bloom and the Golden Week holidays (late April–early May) bring very heavy crowds and traffic. Arrive at opening time and use the bus from JR Katsuta Station.',
        ko: '개화 절정기와 골든위크(4월 말~5월 초)에는 매우 붐비고 길이 막힙니다. 개장 시간에 맞춰 JR 가쓰타역에서 버스로 가세요.',
        zh: '花季高峰與黃金週（4月底～5月初）人潮與車潮非常多，建議開園時抵達，並從JR勝田站搭巴士前往。',
        ja: '見頃とゴールデンウィークは大変混雑し、道路も渋滞します。開園時間に合わせ、JR勝田駅からバスで行きましょう。'
      },
      {
        en: 'Bloom timing shifts every year, and the park has regular closing days. Check the official bloom report and calendar before you go.',
        ko: '개화 시기는 해마다 달라지고 정기 휴원일도 있습니다. 출발 전 공식 개화 정보와 일정을 확인하세요.',
        zh: '花期每年不同，園區也有固定休園日。出發前請確認官方花況與營業日。',
        ja: '見頃は年によって変わり、休園日もあります。公式の開花情報と開園日を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Katsuta (near JR Katsuta Sta.)', ko: '가쓰타 (JR 가쓰타역 주변)', zh: '勝田（JR勝田站周邊）', ja: '勝田（JR勝田駅周辺）' }, mins: 20, mode: 'bus', query: '勝田駅 ホテル' },
      { name: { en: 'Mito', ko: '미토', zh: '水戶', ja: '水戸' }, mins: 35, mode: 'train', query: '水戸駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Hoshi-imo (dried sweet potato)', ko: '호시이모 (말린 고구마)', zh: '地瓜乾', ja: 'ほしいも' }, months: ALL_MONTHS, desc: { en: 'Chewy, naturally sweet dried sweet potato — Hitachinaka is Japan\'s top producer.', ko: '쫀득하고 자연스럽게 달콤한 말린 고구마. 히타치나카는 일본 최대 산지입니다.', zh: '口感Q彈、自然香甜的地瓜乾，常陸那珂市是日本最大產地。', ja: 'もっちりと自然な甘さの干しいも。ひたちなかは全国有数の産地。' } },
      { name: { en: 'Anglerfish hot pot', ko: '아귀 전골', zh: '鮟鱇魚火鍋', ja: 'あんこう鍋' }, months: [11, 12, 1, 2, 3], desc: { en: 'A rich winter hot pot, famous along the Ibaraki coast.', ko: '이바라키 해안의 명물인 진한 겨울 전골.', zh: '茨城沿岸聞名的濃郁冬季火鍋。', ja: '茨城の海沿いで知られる冬の濃厚な鍋。' } }
    ],
    foodArea: 'ひたちなか'
  },
  {
    id: 'nikko-toshogu',
    region: 'kanto',
    pref: KANTO_TOCHIGI,
    kids: {
      level: 'caution',
      note: {
        en: 'There are many stone steps, especially the long climb to the inner shrine. Strollers are hard to use here.',
        ko: '돌계단이 많고, 특히 안쪽 사당까지는 긴 계단을 올라야 합니다. 유모차는 사용하기 어렵습니다.',
        zh: '石階很多，前往奧宮更要爬一段長階梯，嬰兒車不太方便使用。',
        ja: '石段が多く、特に奥宮へは長い階段を上ります。ベビーカーは使いにくいです。'
      }
    },
    photo: {"file": "assets/photos/nikko-toshogu.webp", "title": "Nikko toshogu yomeimon gate ver1", "author": "Koichi Sato", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Nikko_toshogu_yomeimon_gate_ver1.jpg"},
    scene: 'town',
    lat: 36.758, lng: 139.599,
    kinds: ['history'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 540 },
    dest: '日光東照宮',
    official: { url: 'https://toshogu.jp/', name: { en: 'Nikko Toshogu Shrine', ko: '닛코 도쇼구', zh: '日光東照宮', ja: '日光東照宮' } },
    name: { en: 'Nikko Toshogu Shrine', ko: '닛코 도쇼구', zh: '日光東照宮', ja: '日光東照宮' },
    area: { en: 'Nikko', ko: '닛코시', zh: '日光市', ja: '日光市' },
    summary: {
      en: 'The lavishly carved and gilded shrine of shogun Tokugawa Ieyasu, set among giant cedars — part of a World Heritage site.',
      ko: '거대한 삼나무 숲에 자리한 쇼군 도쿠가와 이에야스의 사당. 화려한 조각과 금박으로 장식된 세계유산입니다.',
      zh: '供奉將軍德川家康的神社，坐落在參天杉林中，雕刻與金箔極盡華麗，屬於世界遺產。',
      ja: '巨大な杉木立に囲まれた、徳川家康を祀る社。豪華な彫刻と金箔で彩られた世界遺産です。'
    },
    bestText: {
      en: 'All year. Autumn leaves in the Nikko area peak around October to early November.',
      ko: '연중. 닛코 일대의 단풍은 10월~11월 초가 절정입니다.',
      zh: '全年皆可。日光一帶的紅葉約在10月至11月上旬最美。',
      ja: '通年。日光周辺の紅葉は10月〜11月上旬が見頃。'
    },
    viewpoint: { en: 'Yomeimon Gate', ko: '요메이몬', zh: '陽明門', ja: '陽明門' },
    warnings: [
      {
        en: 'Autumn weekends bring heavy traffic and crowds. Go early in the morning and use trains and buses instead of a car.',
        ko: '가을 주말에는 차량 정체와 인파가 심합니다. 아침 일찍 가고, 자동차 대신 열차와 버스를 이용하세요.',
        zh: '秋季週末車潮人潮洶湧，建議一早出發，並搭乘電車與巴士而非開車。',
        ja: '秋の週末は渋滞と混雑が激しくなります。朝早めに、車ではなく電車とバスで行きましょう。'
      },
      {
        en: 'The shrine closes in the late afternoon and hours change by season. Check the official site before you go.',
        ko: '사당은 늦은 오후에 문을 닫으며 계절에 따라 시간이 바뀝니다. 출발 전 공식 사이트를 확인하세요.',
        zh: '神社傍晚前就關門，開放時間依季節而異，出發前請查看官方網站。',
        ja: '拝観は夕方前に終わり、時間は季節で変わります。公式サイトで確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Nikko (near Tobu Nikko Sta.)', ko: '닛코 (도부닛코역 주변)', zh: '日光（東武日光站周邊）', ja: '日光（東武日光駅周辺）' }, mins: 10, mode: 'bus', query: '東武日光駅 ホテル' },
      { name: { en: 'Kinugawa Onsen', ko: '기누가와 온천', zh: '鬼怒川溫泉', ja: '鬼怒川温泉' }, mins: 45, mode: 'train', query: '鬼怒川温泉 旅館' },
      { name: { en: 'Lake Chuzenji (Okunikko)', ko: '주젠지호 (오쿠닛코)', zh: '中禪寺湖（奧日光）', ja: '中禅寺湖（奥日光）' }, mins: 45, mode: 'bus', query: '中禅寺湖 旅館' }
    ],
    foods: [
      { name: { en: 'Nikko yuba', ko: '닛코 유바', zh: '日光豆皮', ja: '日光ゆば' }, months: ALL_MONTHS, desc: { en: 'Delicate tofu skin, a local specialty since the days of temple cuisine.', ko: '사찰 음식 시절부터 이어져 온 섬세한 두부 껍질 요리.', zh: '源自寺院料理、口感細緻的豆皮，是日光名產。', ja: '精進料理の時代から続く、日光名物の湯葉。' } },
      { name: { en: 'Tochigi strawberries', ko: '도치기 딸기', zh: '栃木草莓', ja: '栃木のいちご' }, months: [12, 1, 2, 3, 4, 5], desc: { en: 'Tochigi is Japan\'s leading strawberry-growing prefecture.', ko: '도치기현은 일본 최대의 딸기 산지입니다.', zh: '栃木縣是日本草莓產量最多的縣。', ja: '栃木県はいちごの生産量日本一。' } }
    ],
    foodArea: '日光'
  },
  {
    id: 'hakone-ashi',
    region: 'kanto',
    pref: KANTO_KANAGAWA,
    kids: {
      level: 'caution',
      note: {
        en: 'The torii stands right at the water\'s edge with no railing. Hold small children\'s hands on the steps.',
        ko: '도리이는 난간 없이 물가에 바로 서 있습니다. 계단에서는 어린아이의 손을 꼭 잡아 주세요.',
        zh: '鳥居就立在湖邊，沒有欄杆。在階梯上請牽好年幼孩子的手。',
        ja: '鳥居は柵のない水際に立っています。階段では小さな子どもと手をつなぎましょう。'
      }
    },
    photo: {"file": "assets/photos/hakone-ashi.webp", "title": "Lake Ashi & Mt Fuji & Hakone Shrine", "author": "Charlie fong", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Lake_Ashi_%26_Mt_Fuji_%26_Hakone_Shrine.jpg"},
    scene: 'sea',
    lat: 35.2027, lng: 139.0257,
    kinds: ['history', 'nature'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 480 },
    dest: '箱根神社 平和の鳥居',
    official: { url: 'https://hakonejinja.or.jp/', name: { en: 'Hakone Shrine', ko: '하코네 신사', zh: '箱根神社', ja: '箱根神社' } },
    name: { en: 'Lake Ashi and the Lakeside Torii', ko: '아시노호와 물가의 도리이', zh: '蘆之湖與湖畔鳥居', ja: '芦ノ湖と湖畔の鳥居' },
    area: { en: 'Hakone', ko: '하코네마치', zh: '箱根町', ja: '箱根町' },
    summary: {
      en: 'A vermilion torii gate rising from the lake below Hakone Shrine, with Mt. Fuji across the water on clear days.',
      ko: '하코네 신사 아래 호수에서 솟은 주홍빛 도리이. 맑은 날에는 호수 건너로 후지산이 보입니다.',
      zh: '箱根神社下方，朱紅鳥居矗立在湖中。晴天時可隔湖望見富士山。',
      ja: '箱根神社の下、湖に立つ朱色の鳥居。晴れた日は湖の向こうに富士山が見えます。'
    },
    bestText: {
      en: 'All year. Fuji is clearest on cold, dry winter mornings; May brings fresh green.',
      ko: '연중. 후지산은 춥고 건조한 겨울 아침에 가장 잘 보이고, 5월에는 신록이 아름답습니다.',
      zh: '全年皆可。寒冷乾燥的冬季早晨最容易看清富士山，5月新綠宜人。',
      ja: '通年。富士山は空気の乾いた冬の朝がいちばんよく見え、5月は新緑がきれい。'
    },
    viewpoint: { en: 'Heiwa-no-Torii (Torii of Peace)', ko: '헤이와노토리이 (평화의 도리이)', zh: '平和鳥居', ja: '平和の鳥居' },
    warnings: [
      {
        en: 'There is often a long line to photograph at the torii. Come early in the morning, or view it from a sightseeing boat on the lake.',
        ko: '도리이 앞 사진 촬영 줄이 길게 늘어서는 경우가 많습니다. 아침 일찍 가거나 호수 유람선에서 바라보세요.',
        zh: '鳥居前拍照常需排很久，建議一早前往，或從湖上的觀光船欣賞。',
        ja: '鳥居での撮影は長い行列になることがよくあります。朝早く行くか、湖上の遊覧船から眺めましょう。'
      },
      {
        en: 'Roads into Hakone jam on weekends and holidays. Mt. Fuji is often hidden by haze or clouds, especially in summer.',
        ko: '주말과 공휴일에는 하코네로 가는 길이 막힙니다. 후지산은 특히 여름에 안개나 구름에 가려지는 날이 많습니다.',
        zh: '週末假日進入箱根的道路容易塞車。富士山常被霧氣或雲遮住，夏季尤其如此。',
        ja: '週末や祝日は箱根への道が渋滞します。富士山は特に夏、霞や雲で見えない日が多いです。'
      }
    ],
    stays: [
      { name: { en: 'Moto-Hakone (lakeside)', ko: '모토하코네 (호숫가)', zh: '元箱根（湖畔）', ja: '元箱根（湖畔）' }, mins: 10, mode: 'walk', query: '元箱根 旅館' },
      { name: { en: 'Hakone-Yumoto', ko: '하코네유모토', zh: '箱根湯本', ja: '箱根湯本' }, mins: 40, mode: 'bus', query: '箱根湯本 旅館' }
    ],
    foods: [
      { name: { en: 'Kuro-tamago (black eggs)', ko: '구로타마고 (검은 달걀)', zh: '黑玉子', ja: '黒たまご' }, months: ALL_MONTHS, desc: { en: 'Eggs boiled in Owakudani\'s volcanic springs until the shells turn black.', ko: '오와쿠다니의 화산 온천에서 삶아 껍데기가 검게 변한 달걀.', zh: '在大涌谷火山溫泉中煮到蛋殼變黑的雞蛋。', ja: '大涌谷の温泉池でゆでて殻が黒くなった卵。' } },
      { name: { en: 'Odawara kamaboko', ko: '오다와라 가마보코', zh: '小田原魚板', ja: '小田原かまぼこ' }, months: ALL_MONTHS, desc: { en: 'Springy fish cake from the castle town at the foot of Hakone.', ko: '하코네 기슭 성하마을의 탱글탱글한 어묵.', zh: '箱根山腳下城下町出產的彈牙魚板。', ja: '箱根のふもとの城下町・小田原名物の弾力あるかまぼこ。' } }
    ],
    foodArea: '元箱根'
  }
);

// 関東地方の追加分（東京・埼玉・群馬など）
var KANTO_TOKYO = { en: 'Tokyo', ko: '도쿄도', zh: '東京都', ja: '東京都' };
var KANTO_SAITAMA = { en: 'Saitama', ko: '사이타마현', zh: '埼玉縣', ja: '埼玉県' };
var KANTO_GUNMA = { en: 'Gunma', ko: '군마현', zh: '群馬縣', ja: '群馬県' };

SPOTS.push(
  {
    id: 'kamakura-daibutsu',
    region: 'kanto',
    pref: KANTO_KANAGAWA,
    kids: {
      level: 'ok',
      note: {
        en: 'Flat, easy grounds. The lane from Hase Station is narrow and busy, so keep children close.',
        ko: '경내는 평탄하고 걷기 쉽습니다. 하세역에서 오는 길은 좁고 붐비니 아이를 곁에 두세요.',
        zh: '寺內平坦好走。從長谷站過來的路窄又熱鬧，請讓孩子待在身邊。',
        ja: '境内は平らで歩きやすいです。長谷駅からの道は狭く混み合うので、子どもから目を離さないようにしましょう。'
      }
    },
    photo: {"file": "assets/photos/kamakura-daibutsu.webp", "title": "Kamakura Daibutsu 20170210", "author": "Suicasmo", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Kamakura_Daibutsu_20170210.jpg"},
    scene: 'town',
    lat: 35.317, lng: 139.536,
    kinds: ['history'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 480 },
    dest: '高徳院 鎌倉大仏',
    official: { url: 'https://www.kotoku-in.jp/', name: { en: 'Kotoku-in Temple (Great Buddha of Kamakura)', ko: '고토쿠인 (가마쿠라 대불)', zh: '高德院（鎌倉大佛）', ja: '鎌倉大仏殿高徳院' } },
    name: { en: 'Great Buddha of Kamakura', ko: '가마쿠라 대불', zh: '鎌倉大佛', ja: '鎌倉大仏' },
    area: { en: 'Kamakura', ko: '가마쿠라시', zh: '鎌倉市', ja: '鎌倉市' },
    summary: {
      en: 'A giant bronze Buddha from the 13th century, sitting serenely under the open sky since its hall was lost centuries ago.',
      ko: '13세기에 만들어진 거대한 청동 불상. 수백 년 전 불전이 사라진 뒤로 줄곧 하늘 아래 고요히 앉아 있습니다.',
      zh: '13世紀鑄造的巨大青銅佛像。大殿在數百年前消失後，便一直靜坐在露天之下。',
      ja: '13世紀に造られた巨大な青銅の大仏。数百年前に大仏殿を失って以来、青空の下で静かに座り続けています。'
    },
    bestText: {
      en: 'All year. Clear winter mornings give the bluest skies; June brings hydrangeas to nearby temples in Hase.',
      ko: '연중. 맑은 겨울 아침에 하늘이 가장 푸르고, 6월에는 하세 일대 사찰에 수국이 핍니다.',
      zh: '全年皆可。晴朗的冬季早晨天空最藍；6月長谷一帶的寺院繡球花盛開。',
      ja: '通年。晴れた冬の朝は空がいちばん青く、6月は長谷周辺の寺でアジサイが咲きます。'
    },
    viewpoint: { en: 'Kotoku-in temple grounds', ko: '고토쿠인 경내', zh: '高德院境內', ja: '高徳院 境内' },
    warnings: [
      {
        en: 'Weekends, holidays and the June hydrangea season bring heavy crowds, and the Enoden line gets packed. Arrive soon after opening.',
        ko: '주말·공휴일과 6월 수국 시즌에는 매우 붐비고 에노덴 열차도 만원이 됩니다. 개문 직후에 도착하세요.',
        zh: '週末假日與6月繡球花季人潮洶湧，江之電也會非常擁擠，建議一開門就抵達。',
        ja: '週末や祝日、6月のアジサイの時期は大変混雑し、江ノ電も満員になります。開門直後に着くのがおすすめです。'
      },
      {
        en: 'Opening hours differ by season, and the inside of the statue is open only at certain times. Check the official information before you go.',
        ko: '관람 시간은 계절마다 다르고, 불상 내부는 정해진 시간에만 들어갈 수 있습니다. 출발 전 공식 정보를 확인하세요.',
        zh: '參拜時間依季節而異，佛像內部也只在特定時段開放。出發前請確認官方資訊。',
        ja: '拝観時間は季節で変わり、大仏の胎内に入れる時間も限られます。公式情報を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Kamakura (near JR Kamakura Sta.)', ko: '가마쿠라 (JR 가마쿠라역 주변)', zh: '鎌倉（JR鎌倉站周邊）', ja: '鎌倉（JR鎌倉駅周辺）' }, mins: 15, mode: 'train', query: '鎌倉駅 ホテル' },
      { name: { en: 'Fujisawa / Enoshima', ko: '후지사와 / 에노시마', zh: '藤澤／江之島', ja: '藤沢・江の島' }, mins: 25, mode: 'train', query: '藤沢駅 ホテル' },
      { name: { en: 'Yokohama', ko: '요코하마', zh: '橫濱', ja: '横浜' }, mins: 45, mode: 'train', query: '横浜駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Shirasu-don (whitebait rice bowl)', ko: '시라스동 (잔멸치 덮밥)', zh: '魩仔魚蓋飯', ja: 'しらす丼' }, months: ALL_MONTHS, desc: { en: 'Tiny whitebait from Sagami Bay over rice. Raw shirasu is served outside the winter fishing break.', ko: '사가미만에서 잡은 작은 잔멸치를 밥 위에 올린 덮밥. 날것은 겨울 금어기를 제외하고 맛볼 수 있습니다.', zh: '將相模灣捕撈的魩仔魚鋪在白飯上。生魩仔魚在冬季休漁期以外才吃得到。', ja: '相模湾のしらすをご飯にのせた丼。生しらすは冬の禁漁期以外に味わえます。' } }
    ],
    foodArea: '鎌倉 長谷'
  },
  {
    id: 'sensoji',
    region: 'kanto',
    pref: KANTO_TOKYO,
    kids: {
      level: 'ok',
      note: {
        en: 'Nakamise street is extremely crowded. Hold small children\'s hands and agree on a meeting point.',
        ko: '나카미세 거리는 매우 붐빕니다. 어린아이의 손을 꼭 잡고 만날 장소를 정해 두세요.',
        zh: '仲見世通人潮非常擁擠，請牽好年幼孩子的手，並先約好集合地點。',
        ja: '仲見世通りはとても混雑します。小さな子どもと手をつなぎ、待ち合わせ場所を決めておきましょう。'
      }
    },
    photo: {"file": "assets/photos/sensoji.webp", "title": "Five-storied pagoda and Sensō-ji Hōzōmon at night, Asakusa, Tokyo, 2016", "author": "DimiTalen", "license": "CC0", "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:Five-storied_pagoda_and_Sens%C5%8D-ji_H%C5%8Dz%C5%8Dmon_at_night,_Asakusa,_Tokyo,_2016.jpg"},
    scene: 'night',
    lat: 35.7134, lng: 139.7955,
    kinds: ['history', 'night'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: 30 },
    dest: '浅草寺',
    official: { url: 'https://www.senso-ji.jp/', name: { en: 'Senso-ji Temple', ko: '센소지', zh: '淺草寺', ja: '浅草寺' } },
    name: { en: 'Senso-ji Temple, Asakusa', ko: '아사쿠사 센소지', zh: '淺草寺', ja: '浅草寺' },
    area: { en: 'Asakusa, Taito', ko: '다이토구 아사쿠사', zh: '台東區淺草', ja: '台東区浅草' },
    summary: {
      en: 'Tokyo\'s oldest temple glows red and gold after dark, with its five-story pagoda and Tokyo Skytree rising nearby.',
      ko: '도쿄에서 가장 오래된 사찰이 밤이면 붉고 금빛으로 빛나고, 오층탑과 도쿄 스카이트리가 가까이 솟아 있습니다.',
      zh: '東京最古老的寺院，入夜後閃耀紅金光芒，五重塔與東京晴空塔就聳立在附近。',
      ja: '東京最古の寺が夜になると赤と金に輝き、五重塔や東京スカイツリーがすぐ近くにそびえます。'
    },
    bestText: {
      en: 'All year. Come after sunset for the lit-up gates and pagoda with fewer crowds; spring cherry blossoms line the nearby Sumida River.',
      ko: '연중. 해가 진 뒤에 오면 조명이 켜진 문과 탑을 비교적 한산하게 볼 수 있습니다. 봄에는 근처 스미다강에 벚꽃이 핍니다.',
      zh: '全年皆可。日落後來訪，可在較少人潮中欣賞點燈的山門與佛塔；春天附近的隅田川櫻花盛開。',
      ja: '通年。日没後はライトアップされた門と塔を比較的ゆったり見られます。春は近くの隅田川沿いに桜が咲きます。'
    },
    viewpoint: { en: 'Hozomon Gate and the five-story pagoda', ko: '호조몬과 오층탑', zh: '寶藏門與五重塔', ja: '宝蔵門と五重塔' },
    warnings: [
      {
        en: 'The grounds can be visited at night, but the main hall and most shops on Nakamise close in the early evening. Check the official hours.',
        ko: '경내는 밤에도 둘러볼 수 있지만, 본당과 나카미세 상점 대부분은 이른 저녁에 문을 닫습니다. 공식 시간을 확인하세요.',
        zh: '夜間仍可進入寺院範圍，但本堂與仲見世多數店家傍晚就打烊。請確認官方時間。',
        ja: '境内は夜も歩けますが、本堂や仲見世の多くの店は夕方に閉まります。公式の時間を確認してください。'
      },
      {
        en: 'Daytime crowds are very heavy, especially on weekends and around New Year. Watch your belongings.',
        ko: '낮에는 특히 주말과 새해 무렵에 인파가 매우 많습니다. 소지품에 주의하세요.',
        zh: '白天人潮非常多，週末與新年期間尤其擁擠，請留意隨身物品。',
        ja: '日中、特に週末や正月前後は大変混雑します。持ち物に注意しましょう。'
      }
    ],
    stays: [
      { name: { en: 'Asakusa', ko: '아사쿠사', zh: '淺草', ja: '浅草' }, mins: 5, mode: 'walk', query: '浅草 ホテル' },
      { name: { en: 'Ueno', ko: '우에노', zh: '上野', ja: '上野' }, mins: 10, mode: 'train', query: '上野駅 ホテル' },
      { name: { en: 'Oshiage (Tokyo Skytree area)', ko: '오시아게 (도쿄 스카이트리 주변)', zh: '押上（東京晴空塔周邊）', ja: '押上（東京スカイツリー周辺）' }, mins: 20, mode: 'walk', query: '押上 ホテル' }
    ],
    foods: [
      { name: { en: 'Tendon (tempura rice bowl)', ko: '덴동 (튀김 덮밥)', zh: '天丼（炸天婦羅蓋飯）', ja: '天丼' }, months: ALL_MONTHS, desc: { en: 'Crisp tempura in a sweet-savory sauce over rice — an Asakusa classic.', ko: '바삭한 튀김에 달콤 짭짤한 소스를 뿌린 덮밥. 아사쿠사의 대표 음식입니다.', zh: '酥脆天婦羅淋上甜鹹醬汁蓋在飯上，是淺草的經典美食。', ja: 'からりと揚げた天ぷらに甘辛いタレをかけた、浅草の定番。' } },
      { name: { en: 'Ningyo-yaki', ko: '닌교야키', zh: '人形燒', ja: '人形焼' }, months: ALL_MONTHS, desc: { en: 'Little sponge cakes filled with sweet bean paste, baked in fun shapes.', ko: '팥소를 넣어 여러 모양으로 구운 작은 카스텔라 과자.', zh: '包著紅豆餡、烤成各種可愛造型的小蛋糕。', ja: 'あんこ入りのカステラ生地をいろいろな形に焼いた浅草名物。' } }
    ],
    foodArea: '浅草'
  },
  {
    id: 'takao',
    region: 'kanto',
    pref: KANTO_TOKYO,
    kids: {
      level: 'ok',
      note: {
        en: 'The main trail is paved but steep in places. Use the cable car or chairlift to save little legs.',
        ko: '주요 등산로는 포장되어 있지만 일부 구간은 가파릅니다. 아이와 함께라면 케이블카나 리프트를 이용하세요.',
        zh: '主要步道有鋪面，但部分路段較陡。帶小孩可搭纜車或登山吊椅省些腳力。',
        ja: 'メインの1号路は舗装されていますが、急な所もあります。ケーブルカーやリフトを使うと楽です。'
      }
    },
    photo: {"file": "assets/photos/takao.webp", "title": "Gazing at Mount Fuji from Mount Takao, Minami-Asakawamachi, Hachiōji, Tokyo, Japan, 2024 May", "author": "Ximonic (Simo Räsänen)", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Gazing_at_Mount_Fuji_from_Mount_Takao,_Minami-Asakawamachi,_Hachi%C5%8Dji,_Tokyo,_Japan,_2024_May.jpg"},
    scene: 'grass',
    lat: 35.625, lng: 139.244,
    kinds: ['clouds', 'nature'],
    time: 'day',
    best: [5, 11, 12, 1, 2],
    timing: { ref: 'fixed', at: 600 },
    dest: '高尾山 山頂',
    official: { url: 'https://www.takaosan.or.jp/', name: { en: 'Takaosan Yakuoin Temple', ko: '다카오산 야쿠오인', zh: '高尾山藥王院', ja: '高尾山薬王院' } },
    name: { en: 'Mt. Takao Summit', ko: '다카오산 정상', zh: '高尾山山頂', ja: '高尾山 山頂' },
    area: { en: 'Hachioji', ko: '하치오지시', zh: '八王子市', ja: '八王子市' },
    summary: {
      en: 'An easy forested mountain an hour from central Tokyo, with an old temple on the way and Mt. Fuji beyond the ridges from the top.',
      ko: '도쿄 도심에서 한 시간 거리의 숲이 우거진 쉬운 산. 오르는 길에 오래된 사찰이 있고, 정상에서는 산줄기 너머로 후지산이 보입니다.',
      zh: '距離東京市中心約一小時、林木茂密的親民山岳。途中有古寺，山頂可越過層層山稜望見富士山。',
      ja: '都心から約1時間の緑豊かな山。途中に古刹があり、山頂からは山並みの向こうに富士山が見えます。'
    },
    bestText: {
      en: 'Fuji is clearest on dry days from late autumn to winter; autumn leaves peak around mid to late November, and May brings fresh green.',
      ko: '늦가을부터 겨울의 건조한 날에 후지산이 가장 잘 보입니다. 단풍은 11월 중순~하순, 5월에는 신록이 아름답습니다.',
      zh: '晚秋到冬季空氣乾燥時最容易看到富士山；紅葉約在11月中下旬最美，5月新綠宜人。',
      ja: '富士山は晩秋〜冬の空気の乾いた日がよく見えます。紅葉は11月中旬〜下旬、5月は新緑がきれい。'
    },
    viewpoint: { en: 'Summit observation area', ko: '정상 전망 광장', zh: '山頂展望廣場', ja: '山頂の展望広場' },
    warnings: [
      {
        en: 'Autumn-leaf weekends are very crowded, with long lines for the cable car. Go early on a weekday if you can.',
        ko: '단풍철 주말에는 매우 붐비고 케이블카 대기 줄도 깁니다. 가능하면 평일 아침 일찍 가세요.',
        zh: '紅葉季週末非常擁擠，纜車也要排很久，可以的話平日一早前往。',
        ja: '紅葉シーズンの週末は大変混雑し、ケーブルカーも長い行列になります。できれば平日の朝早くに。'
      },
      {
        en: 'Wear proper shoes and start down well before dark, especially in winter. Check the cable car and lift hours in advance.',
        ko: '걷기 편한 신발을 신고, 특히 겨울에는 해가 지기 전에 여유 있게 하산하세요. 케이블카와 리프트 운행 시간을 미리 확인하세요.',
        zh: '請穿好走的鞋，冬季尤其要在天黑前提早下山。纜車與吊椅的營運時間請事先確認。',
        ja: '歩きやすい靴で、特に冬は暗くなる前に余裕をもって下山しましょう。ケーブルカーとリフトの運行時間は事前に確認を。'
      }
    ],
    stays: [
      { name: { en: 'Takaosanguchi (foot of the mountain)', ko: '다카오산구치 (산기슭)', zh: '高尾山口（山腳）', ja: '高尾山口（ふもと）' }, mins: 60, mode: 'cable', query: '高尾山口 宿' },
      { name: { en: 'Hachioji', ko: '하치오지', zh: '八王子', ja: '八王子' }, mins: 80, mode: 'train', query: '八王子駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Tororo soba', ko: '도로로 소바', zh: '山藥泥蕎麥麵', ja: 'とろろそば' }, months: ALL_MONTHS, desc: { en: 'Buckwheat noodles topped with grated mountain yam — the traditional meal of Mt. Takao.', ko: '간 마를 얹은 메밀국수. 다카오산의 전통 먹거리입니다.', zh: '淋上山藥泥的蕎麥麵，是高尾山的傳統美食。', ja: 'すりおろした山芋をかけた、高尾山名物のそば。' } },
      { name: { en: 'Hachioji ramen', ko: '하치오지 라멘', zh: '八王子拉麵', ja: '八王子ラーメン' }, months: ALL_MONTHS, desc: { en: 'Soy-sauce ramen topped with chopped raw onion.', ko: '잘게 썬 생양파를 올린 간장 라멘.', zh: '鋪上生洋蔥丁的醬油拉麵。', ja: '刻み玉ねぎをのせた醤油ラーメン。' } }
    ],
    foodArea: '高尾山口'
  },
  {
    id: 'kawagoe',
    region: 'kanto',
    pref: KANTO_SAITAMA,
    kids: {
      level: 'ok',
      note: {
        en: 'Cars drive along the warehouse street and the sidewalks are narrow. Hold small children\'s hands.',
        ko: '창고 거리에는 차가 다니고 인도가 좁습니다. 어린아이의 손을 꼭 잡아 주세요.',
        zh: '藏造老街上有車輛通行，人行道也很窄，請牽好年幼孩子的手。',
        ja: '蔵造りの通りは車が通り、歩道も狭いです。小さな子どもと手をつなぎましょう。'
      }
    },
    photo: {"file": "assets/photos/kawagoe.webp", "title": "Japan Kawagoe", "author": "Balabd", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0", "page": "https://commons.wikimedia.org/wiki/File:Japan_Kawagoe.jpg"},
    scene: 'town',
    lat: 35.9235, lng: 139.4833,
    kinds: ['history'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 600 },
    dest: '時の鐘 川越',
    official: { url: 'https://koedo.or.jp/', name: { en: 'Koedo Kawagoe Tourism Association', ko: '고에도 가와고에 관광협회', zh: '小江戶川越觀光協會', ja: '小江戸川越観光協会' } },
    name: { en: 'Kawagoe Warehouse Street and Bell Tower', ko: '가와고에 창고 거리와 종탑', zh: '川越藏造老街與時之鐘', ja: '川越 蔵造りの町並みと時の鐘' },
    area: { en: 'Kawagoe', ko: '가와고에시', zh: '川越市', ja: '川越市' },
    summary: {
      en: '"Little Edo": a street of black clay-walled merchant houses, with a wooden bell tower that still rings over the old town.',
      ko: '\'작은 에도\'라 불리는 거리. 검은 흙벽의 상가 건물이 늘어서고, 목조 종탑의 종소리가 지금도 옛 마을에 울려 퍼집니다.',
      zh: '人稱「小江戶」。黑色土牆的商家老屋櫛比鱗次，木造鐘樓的鐘聲至今仍迴盪在老街上。',
      ja: '「小江戸」と呼ばれる町。黒漆喰の蔵造りの商家が並び、木造の時の鐘が今も町に時を告げます。'
    },
    bestText: {
      en: 'All year. Clear autumn and winter days show off the dark rooftops against blue sky.',
      ko: '연중. 맑은 가을·겨울날에는 검은 지붕이 파란 하늘에 선명하게 돋보입니다.',
      zh: '全年皆可。晴朗的秋冬日子，黑色屋頂在藍天下格外醒目。',
      ja: '通年。晴れた秋や冬の日は、黒い屋根が青空に映えます。'
    },
    viewpoint: { en: 'Ichibangai street, looking toward the bell tower', ko: '이치반가이 거리에서 종탑 방향', zh: '從一番街望向時之鐘', ja: '一番街から時の鐘を望む' },
    warnings: [
      {
        en: 'Weekends and holidays are very crowded. Arrive in the morning, and watch for cars when crossing the street.',
        ko: '주말과 공휴일에는 매우 붐빕니다. 오전에 도착하고, 길을 건널 때 차에 주의하세요.',
        zh: '週末假日人潮洶湧，建議上午抵達，過馬路時請小心來車。',
        ja: '週末や祝日は大変混雑します。午前中に着くようにし、道を渡るときは車に注意しましょう。'
      },
      {
        en: 'Many shops close in the early evening and some have regular closing days. Check before you go.',
        ko: '상점 상당수가 이른 저녁에 문을 닫고 정기 휴일이 있는 곳도 있습니다. 미리 확인하세요.',
        zh: '不少店家傍晚就打烊，也有固定公休日，請事先確認。',
        ja: '多くの店は夕方に閉まり、定休日のある店もあります。事前に確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Kawagoe (near Kawagoe Sta.)', ko: '가와고에 (가와고에역 주변)', zh: '川越（川越站周邊）', ja: '川越（川越駅周辺）' }, mins: 15, mode: 'bus', query: '川越駅 ホテル' },
      { name: { en: 'Ikebukuro', ko: '이케부쿠로', zh: '池袋', ja: '池袋' }, mins: 50, mode: 'train', query: '池袋駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Sweet potato treats', ko: '고구마 디저트', zh: '地瓜甜點', ja: 'さつまいもスイーツ' }, months: ALL_MONTHS, desc: { en: 'Kawagoe has been famous for sweet potatoes since the Edo period — try them as chips, sweets or soft-serve.', ko: '가와고에는 에도 시대부터 고구마로 유명합니다. 칩, 과자, 소프트아이스크림 등으로 즐겨 보세요.', zh: '川越自江戶時代起就以地瓜聞名，可品嚐地瓜片、和菓子或霜淇淋。', ja: '江戸時代からさつまいもの産地として知られ、チップスや菓子、ソフトクリームで楽しめます。' } },
      { name: { en: 'Unagi (grilled eel)', ko: '장어구이', zh: '蒲燒鰻魚', ja: 'うなぎ' }, months: ALL_MONTHS, desc: { en: 'Eel glazed with sweet soy sauce over rice, a long-standing Kawagoe treat.', ko: '달콤한 간장 양념을 발라 구운 장어를 밥에 올린 음식. 가와고에의 오랜 명물입니다.', zh: '刷上甜醬油烤製的鰻魚蓋飯，是川越的老牌名物。', ja: '甘辛いタレで焼いたうなぎ。川越で古くから親しまれる味です。' } }
    ],
    foodArea: '川越 一番街'
  },
  {
    id: 'ashikaga-wisteria',
    region: 'kanto',
    pref: KANTO_TOCHIGI,
    kids: {
      level: 'ok',
      note: {
        en: 'Paths are flat, but evening crowds are dense and it gets dark between the lit areas. Keep children close.',
        ko: '길은 평탄하지만 저녁에는 인파가 많고 조명 사이 구간은 어둡습니다. 아이를 곁에 두세요.',
        zh: '園內道路平坦，但傍晚人潮密集，燈光之間的區域較暗，請讓孩子待在身邊。',
        ja: '道は平らですが、夜は人が多く、ライトの間は暗くなります。子どもから目を離さないようにしましょう。'
      }
    },
    photo: {"file": "assets/photos/ashikaga-wisteria.webp", "title": "Ashikaga Flower Park 03", "author": "Σ64", "license": "CC BY 3.0", "licenseUrl": "https://creativecommons.org/licenses/by/3.0", "page": "https://commons.wikimedia.org/wiki/File:Ashikaga_Flower_Park_03.jpg"},
    scene: 'night',
    lat: 36.3138, lng: 139.5198,
    kinds: ['flowers', 'night'],
    time: 'evening',
    best: [4, 5],
    timing: { ref: 'sunset', offset: 30 },
    dest: 'あしかがフラワーパーク',
    official: { url: 'https://www.ashikaga.co.jp/', name: { en: 'Ashikaga Flower Park', ko: '아시카가 플라워파크', zh: '足利花卉公園', ja: 'あしかがフラワーパーク' } },
    name: { en: 'Great Wisteria of Ashikaga', ko: '아시카가 대등나무', zh: '足利大藤', ja: 'あしかがの大藤' },
    area: { en: 'Ashikaga', ko: '아시카가시', zh: '足利市', ja: '足利市' },
    summary: {
      en: 'A single wisteria well over a century old spreads across a vast trellis, its purple curtains glowing under the evening lights.',
      ko: '백 년이 훌쩍 넘은 등나무 한 그루가 넓은 시렁 가득 가지를 뻗고, 보랏빛 꽃 커튼이 저녁 조명 아래 빛납니다.',
      zh: '樹齡超過百年的一株紫藤，枝條鋪滿寬廣的藤架，紫色花簾在夜間燈光下閃閃發亮。',
      ja: '樹齢百年を優に超える一本の藤が広い藤棚いっぱいに枝を広げ、紫の花房が夜のライトに輝きます。'
    },
    bestText: {
      en: 'Mid-April to early May, when the park is lit up in the evening. White and yellow wisteria follow a little later.',
      ko: '4월 중순~5월 초. 이 시기에는 저녁 조명이 켜집니다. 흰 등나무와 노란 등나무는 조금 뒤에 핍니다.',
      zh: '4月中旬～5月上旬，此時園區傍晚會點燈。白藤與黃藤花期稍晚。',
      ja: '4月中旬〜5月上旬。この時期は夜のライトアップがあります。白藤や黄藤は少し遅れて咲きます。'
    },
    viewpoint: { en: 'Under the great wisteria trellis', ko: '대등나무 시렁 아래', zh: '大藤架下', ja: '大藤棚の下' },
    warnings: [
      {
        en: 'Peak bloom and Golden Week bring huge crowds and road jams. Take the JR Ryomo Line to Ashikaga Flower Park Station instead of driving.',
        ko: '개화 절정기와 골든위크에는 인파와 교통 체증이 엄청납니다. 자동차 대신 JR 료모선을 타고 아시카가 플라워파크역으로 가세요.',
        zh: '花季高峰與黃金週人潮與車潮非常可觀，建議搭JR兩毛線到「足利花卉公園站」，不要開車。',
        ja: '見頃とゴールデンウィークは大混雑し、道路も渋滞します。車ではなくJR両毛線であしかがフラワーパーク駅へ。'
      },
      {
        en: 'Bloom timing, admission fees and illumination hours change every year with the flowers. Check the official bloom report before you go.',
        ko: '개화 시기, 입장료, 조명 시간은 꽃 상태에 따라 매년 달라집니다. 출발 전 공식 개화 정보를 확인하세요.',
        zh: '花期、門票與點燈時間每年都會依花況調整，出發前請確認官方花況。',
        ja: '見頃や入園料、ライトアップの時間は花の状態で毎年変わります。公式の開花情報を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Ashikaga (near JR Ashikaga Sta.)', ko: '아시카가 (JR 아시카가역 주변)', zh: '足利（JR足利站周邊）', ja: '足利（JR足利駅周辺）' }, mins: 10, mode: 'train', query: '足利駅 ホテル' },
      { name: { en: 'Oyama', ko: '오야마', zh: '小山', ja: '小山' }, mins: 45, mode: 'train', query: '小山駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Sano ramen', ko: '사노 라멘', zh: '佐野拉麵', ja: '佐野ラーメン' }, months: ALL_MONTHS, desc: { en: 'Light soy-sauce ramen with springy hand-made noodles from the neighboring city of Sano.', ko: '이웃 도시 사노의 명물. 탱탱한 수타면에 담백한 간장 국물을 곁들입니다.', zh: '鄰近佐野市的名物，清爽醬油湯頭配上彈牙的手打麵。', ja: '隣の佐野市名物。あっさり醤油スープにコシのある手打ち麺。' } },
      { name: { en: 'Potato yakisoba', ko: '감자 야키소바', zh: '馬鈴薯炒麵', ja: 'ポテト入り焼きそば' }, months: ALL_MONTHS, desc: { en: 'A local comfort food: fried noodles mixed with soft chunks of potato.', ko: '부드러운 감자를 듬뿍 넣어 볶은 아시카가의 서민 음식.', zh: '加入鬆軟馬鈴薯塊一起拌炒的足利庶民美食。', ja: 'ほくほくのじゃがいもを入れた、足利のご当地焼きそば。' } }
    ],
    foodArea: '足利'
  },
  {
    id: 'kegon-falls',
    region: 'kanto',
    pref: KANTO_TOCHIGI,
    kids: {
      level: 'ok',
      note: {
        en: 'The viewing deck is fenced, but the spray makes it cold and slippery. Bring a warm layer.',
        ko: '전망대에는 난간이 있지만 물보라로 춥고 미끄럽습니다. 겉옷을 챙기세요.',
        zh: '觀瀑台有圍欄，但水霧讓地面又冷又滑，請多帶一件外套。',
        ja: '観瀑台には柵がありますが、しぶきで寒く滑りやすいです。上着を持っていきましょう。'
      }
    },
    photo: {"file": "assets/photos/kegon-falls.webp", "title": "Kegon Taki", "author": "Jordy Meow", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Kegon_Taki.jpg"},
    scene: 'falls',
    lat: 36.738, lng: 139.502,
    kinds: ['nature'],
    time: 'day',
    best: [5, 6, 10, 11],
    timing: { ref: 'fixed', at: 540 },
    dest: '華厳滝',
    official: { url: 'https://www.kegon.jp/', name: { en: 'Kegon Falls Elevator', ko: '게곤 폭포 엘리베이터', zh: '華嚴瀑布電梯', ja: '華厳滝エレベーター' } },
    name: { en: 'Kegon Falls', ko: '게곤 폭포', zh: '華嚴瀑布', ja: '華厳滝' },
    area: { en: 'Okunikko, Nikko', ko: '닛코시 오쿠닛코', zh: '日光市奧日光', ja: '日光市 奥日光' },
    summary: {
      en: 'Lake Chuzenji pours almost 100 meters down a sheer rock wall — one of Japan\'s most famous waterfalls.',
      ko: '주젠지호의 물이 깎아지른 바위벽을 따라 100m 가까이 떨어지는, 일본에서 손꼽히는 폭포입니다.',
      zh: '中禪寺湖的湖水沿著陡峭岩壁直落近百公尺，是日本最負盛名的瀑布之一。',
      ja: '中禅寺湖の水が切り立った岩壁を100m近く一気に落ちる、日本屈指の名瀑です。'
    },
    bestText: {
      en: 'Fresh green and strong flow in May–June; autumn colors around mid-October to early November. In midwinter the small side falls can freeze.',
      ko: '5~6월은 신록과 풍부한 수량, 단풍은 10월 중순~11월 초가 절정입니다. 한겨울에는 옆의 작은 폭포들이 얼기도 합니다.',
      zh: '5～6月新綠與豐沛水量最迷人；紅葉約在10月中旬至11月上旬。隆冬時周圍的小瀑布有時會結冰。',
      ja: '5〜6月は新緑と豊かな水量、紅葉は10月中旬〜11月上旬。真冬には周りの小さな滝が凍ることもあります。'
    },
    viewpoint: { en: 'Lower viewing deck (by elevator)', ko: '엘리베이터로 내려가는 하부 전망대', zh: '搭電梯下行的觀瀑台', ja: 'エレベーターで下りる観瀑台' },
    warnings: [
      {
        en: 'In autumn the winding Irohazaka road from Nikko jams for hours. Set out early in the morning.',
        ko: '가을에는 닛코에서 올라가는 구불구불한 이로하자카 길이 몇 시간씩 막힙니다. 아침 일찍 출발하세요.',
        zh: '秋季從日光上山的伊呂波坂彎道常塞車數小時，請一早出發。',
        ja: '秋は日光からのいろは坂が何時間も渋滞します。朝早く出発しましょう。'
      },
      {
        en: 'The elevator to the viewing deck charges a fee and its hours change by season. Okunikko is much colder than central Tokyo. Check before you go.',
        ko: '전망대 엘리베이터는 유료이며 운행 시간이 계절마다 다릅니다. 오쿠닛코는 도쿄 도심보다 훨씬 춥습니다. 미리 확인하세요.',
        zh: '觀瀑台電梯需付費，營運時間依季節而異。奧日光比東京市區冷得多，請事先確認。',
        ja: '観瀑台のエレベーターは有料で、運行時間は季節で変わります。奥日光は都心よりずっと寒いです。事前に確認を。'
      }
    ],
    stays: [
      { name: { en: 'Lake Chuzenji (lakeside)', ko: '주젠지호 (호숫가)', zh: '中禪寺湖（湖畔）', ja: '中禅寺湖（湖畔）' }, mins: 5, mode: 'walk', query: '中禅寺湖 旅館' },
      { name: { en: 'Nikko (near Tobu Nikko Sta.)', ko: '닛코 (도부닛코역 주변)', zh: '日光（東武日光站周邊）', ja: '日光（東武日光駅周辺）' }, mins: 45, mode: 'bus', query: '東武日光駅 ホテル' },
      { name: { en: 'Yumoto Onsen (Okunikko)', ko: '유모토 온천 (오쿠닛코)', zh: '湯元溫泉（奧日光）', ja: '奥日光湯元温泉' }, mins: 35, mode: 'bus', query: '奥日光湯元温泉 旅館' }
    ],
    foods: [
      { name: { en: 'Nikko yuba', ko: '닛코 유바', zh: '日光豆皮', ja: '日光ゆば' }, months: ALL_MONTHS, desc: { en: 'Delicate tofu skin, served fresh, simmered or fried around Nikko.', ko: '닛코 일대에서 생으로, 조림으로, 튀김으로 즐기는 섬세한 두부 껍질.', zh: '日光一帶以生食、燉煮或油炸方式品嚐的細緻豆皮。', ja: '刺身、煮物、揚げ物などで味わう日光名物の湯葉。' } },
      { name: { en: 'Himemasu (kokanee trout)', ko: '히메마스 (홍송어)', zh: '姬鱒', ja: 'ひめます' }, months: [5, 6, 7, 8, 9, 10], desc: { en: 'Delicate lake trout from Lake Chuzenji, often simply salt-grilled.', ko: '주젠지호에서 나는 담백한 송어. 소금구이로 즐기는 경우가 많습니다.', zh: '中禪寺湖產的鱒魚，肉質細緻，多以鹽烤品嚐。', ja: '中禅寺湖の上品な味わいのマス。塩焼きが定番。' } }
    ],
    foodArea: '中禅寺湖'
  },
  {
    id: 'kusatsu',
    region: 'kanto',
    pref: KANTO_GUNMA,
    kids: {
      level: 'caution',
      note: {
        en: 'The yubatake water and steam are scalding — stay behind the fence. The spring water is very acidic and stings eyes, and many baths are hot for children.',
        ko: '유바타케의 물과 증기는 매우 뜨겁습니다. 반드시 울타리 밖에 있으세요. 온천수는 산성이 강해 눈에 들어가면 따갑고, 아이에게는 뜨거운 탕이 많습니다.',
        zh: '湯畑的泉水與蒸氣非常燙，請待在圍欄外。泉水酸性很強，進到眼睛會刺痛，許多浴池對小孩來說也太燙。',
        ja: '湯畑の湯と湯けむりは非常に熱いので、柵の外から見ましょう。強い酸性の湯は目に入るとしみ、子どもには熱い湯船も多いです。'
      }
    },
    photo: {"file": "assets/photos/kusatsu.webp", "title": "Yubatake (Kusatsu Onsen)", "author": "おにく", "license": "CC0", "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:Yubatake_(Kusatsu_Onsen).jpg"},
    scene: 'onsen',
    lat: 36.623, lng: 138.596,
    kinds: ['onsen', 'night'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: 30 },
    dest: '草津温泉 湯畑',
    official: { url: 'https://www.kusatsu-onsen.ne.jp/portal/', name: { en: 'Kusatsu Onsen Tourism Association', ko: '구사쓰 온천 관광협회', zh: '草津溫泉觀光協會', ja: '草津温泉観光協会' } },
    name: { en: 'Kusatsu Onsen Yubatake', ko: '구사쓰 온천 유바타케', zh: '草津溫泉湯畑', ja: '草津温泉 湯畑' },
    area: { en: 'Kusatsu', ko: '구사쓰마치', zh: '草津町', ja: '草津町' },
    summary: {
      en: 'Steaming, emerald-green spring water tumbles down wooden channels in the heart of one of Japan\'s great hot-spring towns, lit softly at night.',
      ko: '일본을 대표하는 온천 마을 한가운데, 김이 피어오르는 에메랄드빛 온천수가 나무 수로를 따라 흘러내리고 밤에는 은은한 조명이 켜집니다.',
      zh: '在日本代表性的溫泉鄉中心，冒著蒸氣的翠綠泉水沿木造水道奔流而下，夜晚更點起柔和燈光。',
      ja: '日本有数の温泉街の真ん中で、湯けむりを上げるエメラルド色の湯が木の樋を流れ落ち、夜はやさしくライトアップされます。'
    },
    bestText: {
      en: 'All year, best after dusk when the lights come on. Snowy winter evenings (around December to March) are especially magical.',
      ko: '연중. 조명이 켜지는 해 질 녘 이후가 가장 좋고, 눈 내린 겨울 저녁(대략 12~3월)은 특히 환상적입니다.',
      zh: '全年皆可，傍晚點燈後最美。積雪的冬夜（約12月至3月）尤其如夢似幻。',
      ja: '通年。ライトアップが始まる夕暮れ以降がおすすめで、雪の積もる冬の夜（12月〜3月ごろ）は格別です。'
    },
    viewpoint: { en: 'Railings around the yubatake', ko: '유바타케 둘레 난간', zh: '湯畑周圍的欄杆', ja: '湯畑まわりの柵沿い' },
    warnings: [
      {
        en: 'Kusatsu sits at about 1,200 m. Winter roads are snowy and icy; buses are the easiest way in. Check road and bus information before you go.',
        ko: '구사쓰는 해발 약 1,200m에 있습니다. 겨울에는 도로가 눈과 얼음으로 덮이니 버스 이용이 가장 편합니다. 출발 전 도로·버스 정보를 확인하세요.',
        zh: '草津位於海拔約1,200公尺，冬季道路積雪結冰，搭巴士最方便。出發前請確認道路與巴士資訊。',
        ja: '草津は標高約1,200mにあり、冬は道路が雪と氷に覆われます。バスで行くのが楽です。出発前に道路やバスの情報を確認しましょう。'
      },
      {
        en: 'The water is strongly acidic: take off silver jewelry before bathing and rinse if it gets in your eyes. Volcanic activity on nearby Mt. Kusatsu-Shirane can close roads — check official info.',
        ko: '온천수는 강한 산성입니다. 입욕 전 은 장신구를 빼고, 눈에 들어가면 물로 씻어 내세요. 인근 구사쓰시라네산의 화산 활동으로 도로가 통제될 수 있으니 공식 정보를 확인하세요.',
        zh: '泉水酸性很強，入浴前請取下銀飾，進到眼睛時請用清水沖洗。附近草津白根山的火山活動可能導致道路封閉，請確認官方資訊。',
        ja: '湯は強い酸性です。入浴前に銀のアクセサリーを外し、目に入ったら水で洗い流しましょう。近くの草津白根山の火山活動で道路が規制されることがあるので、公式情報を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Around the Yubatake', ko: '유바타케 주변', zh: '湯畑周邊', ja: '湯畑周辺' }, mins: 5, mode: 'walk', query: '草津温泉 湯畑 旅館' },
      { name: { en: 'Sainokawara side', ko: '사이노카와라 방면', zh: '西之河原一帶', ja: '西の河原周辺' }, mins: 10, mode: 'walk', query: '草津温泉 西の河原 旅館' }
    ],
    foods: [
      { name: { en: 'Onsen manju', ko: '온센 만주', zh: '溫泉饅頭', ja: '温泉まんじゅう' }, months: ALL_MONTHS, desc: { en: 'Soft steamed buns filled with sweet bean paste, sold warm along the hot-spring streets.', ko: '팥소를 넣은 부드러운 찐빵. 온천 거리에서 따끈하게 맛볼 수 있습니다.', zh: '包著紅豆餡的鬆軟蒸饅頭，在溫泉街上就能吃到熱騰騰的。', ja: 'あんこ入りのふっくら蒸しまんじゅう。温泉街で温かいうちに。' } },
      { name: { en: 'Hanamame (sweet runner beans)', ko: '하나마메 (달게 조린 강낭콩)', zh: '甜煮花豆', ja: '花豆' }, months: ALL_MONTHS, desc: { en: 'Large purple beans from the Gunma highlands, simmered sweet.', ko: '군마 고원에서 나는 커다란 보랏빛 콩을 달콤하게 조린 것.', zh: '群馬高原產的大顆紫色豆子，以糖慢煮而成。', ja: '群馬の高原で採れる大粒の豆を甘く煮たもの。' } }
    ],
    foodArea: '草津温泉'
  },
  {
    id: 'yokohama-minatomirai',
    region: 'kanto',
    pref: KANTO_KANAGAWA,
    kids: {
      level: 'ok',
      note: {
        en: 'The pier and waterfront promenades are flat and stroller-friendly, but it gets windy and cold by the water at night. Keep children away from the pier edges.',
        ko: '부두와 해안 산책로는 평탄해 유모차로도 다니기 쉽지만, 밤에는 물가에 바람이 강하고 춥습니다. 아이가 부두 가장자리에 가지 않도록 해 주세요.',
        zh: '碼頭與海濱步道平坦，推嬰兒車也方便，但夜晚海邊風大又冷。請別讓孩子靠近碼頭邊緣。',
        ja: '桟橋や海沿いの遊歩道は平らでベビーカーでも歩きやすいですが、夜の水辺は風が強く冷えます。桟橋の端には近づかないようにしましょう。'
      }
    },
    photo: {"file": "assets/photos/yokohama-minatomirai.webp", "title": "Views of Minato Mirai 21 from Osanbashi Pier at night 20221211", "author": "Suicasmo", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Views_of_Minato_Mirai_21_from_Osanbashi_Pier_at_night_20221211.jpg"},
    scene: 'port',
    lat: 35.452, lng: 139.648,
    kinds: ['night', 'sea'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: 30 },
    dest: '横浜港大さん橋国際客船ターミナル',
    official: { url: 'https://minatomirai21.com/', name: { en: 'Yokohama Minato Mirai 21 (official site)', ko: '요코하마 미나토미라이 21 공식 사이트', zh: '橫濱港未來21官方網站', ja: '横浜みなとみらい21公式ウェブサイト' } },
    name: { en: 'Yokohama Minato Mirai Night View', ko: '요코하마 미나토미라이 야경', zh: '橫濱港未來夜景', ja: '横浜みなとみらいの夜景' },
    area: { en: 'Naka / Nishi, Yokohama', ko: '요코하마시 나카구·니시구', zh: '橫濱市中區・西區', ja: '横浜市 中区・西区' },
    summary: {
      en: 'Across the harbor, the Landmark Tower, the giant Ferris wheel and the sail-shaped hotel light up over the water, with the red brick warehouses glowing in front.',
      ko: '항구 건너편으로 랜드마크 타워와 거대한 관람차, 돛 모양 호텔이 물 위에 빛나고, 그 앞에는 붉은 벽돌 창고가 은은하게 빛납니다.',
      zh: '隔著港灣，地標塔、巨型摩天輪與帆船造型飯店倒映在水面上，前方的紅磚倉庫也亮起溫暖燈光。',
      ja: '港の向こうにランドマークタワーや大観覧車、帆の形のホテルが水面に輝き、手前には赤レンガ倉庫が灯ります。'
    },
    bestText: {
      en: 'All year, from just after sunset. Winter evenings are crisp and clear, and the Red Brick Warehouse hosts a Christmas market around December.',
      ko: '연중. 해 진 직후부터가 좋습니다. 겨울 저녁은 공기가 맑고, 12월 무렵에는 아카렌가 창고에서 크리스마스 마켓이 열립니다.',
      zh: '全年皆可，日落後不久最美。冬季傍晚空氣清澈，12月前後紅磚倉庫還會舉辦聖誕市集。',
      ja: '通年。日没直後からがおすすめ。冬の夕方は空気が澄み、12月ごろは赤レンガ倉庫でクリスマスマーケットが開かれます。'
    },
    viewpoint: { en: 'Osanbashi Pier rooftop deck', ko: '오산바시 부두 옥상 광장', zh: '大棧橋屋頂廣場', ja: '大さん橋 屋上広場' },
    warnings: [
      {
        en: 'The pier rooftop is open at night, but the terminal building has its own hours. Check the official information if you plan to go late.',
        ko: '부두 옥상은 밤에도 개방되지만 터미널 건물은 운영 시간이 따로 있습니다. 늦은 시간에 갈 예정이라면 공식 정보를 확인하세요.',
        zh: '碼頭屋頂夜間也開放，但客運大樓另有營業時間。若打算很晚前往，請先確認官方資訊。',
        ja: '屋上広場は夜も開いていますが、ターミナル館内には営業時間があります。遅い時間に行くなら公式情報を確認してください。'
      },
      {
        en: 'It can be much windier and colder on the waterfront than in town. Bring a warm layer, especially from late autumn to early spring.',
        ko: '해안은 시내보다 바람이 훨씬 강하고 춥습니다. 특히 늦가을부터 초봄까지는 따뜻한 겉옷을 챙기세요.',
        zh: '海邊的風比市區強得多、也更冷，尤其晚秋到初春請多帶一件保暖外套。',
        ja: '海沿いは街中よりずっと風が強く寒くなります。特に晩秋〜早春は暖かい上着を持っていきましょう。'
      }
    ],
    stays: [
      { name: { en: 'Kannai / Yamashita Park', ko: '간나이 / 야마시타 공원', zh: '關內／山下公園', ja: '関内・山下公園周辺' }, mins: 10, mode: 'walk', query: '関内 ホテル' },
      { name: { en: 'Minato Mirai', ko: '미나토미라이', zh: '港未來', ja: 'みなとみらい' }, mins: 20, mode: 'walk', query: 'みなとみらい ホテル' },
      { name: { en: 'Yokohama Station', ko: '요코하마역', zh: '橫濱站', ja: '横浜駅周辺' }, mins: 15, mode: 'train', query: '横浜駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Chinatown nikuman (steamed pork buns)', ko: '차이나타운 니쿠만 (고기 찐빵)', zh: '中華街肉包', ja: '中華街の肉まん' }, months: ALL_MONTHS, desc: { en: 'Big, juicy pork buns sold steaming hot along the streets of Yokohama Chinatown.', ko: '요코하마 차이나타운 거리에서 갓 쪄서 파는 큼직하고 육즙 가득한 고기 찐빵.', zh: '在橫濱中華街街頭現蒸販售、肉汁飽滿的大肉包。', ja: '横浜中華街の店先で蒸したてが買える、大ぶりでジューシーな肉まん。' } },
      { name: { en: 'Sanma-men', ko: '산마멘', zh: '生碼麵', ja: 'サンマーメン' }, months: ALL_MONTHS, desc: { en: 'Yokohama\'s own ramen: a light soup topped with a thick, savory sauce of stir-fried vegetables.', ko: '요코하마에서 탄생한 라멘. 담백한 국물 위에 볶은 채소를 걸쭉하게 얹었습니다.', zh: '橫濱發祥的拉麵，清爽湯頭上淋滿勾芡的炒蔬菜。', ja: '横浜生まれのご当地麺。あっさりスープに野菜炒めのとろみあんをのせます。' } }
    ],
    foodArea: '横浜 中華街'
  },
  {
    id: 'hitsujiyama-shibazakura',
    region: 'kanto',
    pref: KANTO_SAITAMA,
    kids: {
      level: 'ok',
      note: {
        en: 'The hill has gentle slopes and some unpaved paths. Strollers are manageable, but stay on the paths and do not step on the flowers.',
        ko: '언덕은 완만한 경사와 비포장 길이 있습니다. 유모차도 다닐 수 있지만, 길을 벗어나 꽃을 밟지 않도록 해 주세요.',
        zh: '山丘坡度和緩，也有未鋪面的小路。嬰兒車還算可行，但請走在步道上，不要踩到花。',
        ja: '丘はゆるやかな坂で、舗装されていない道もあります。ベビーカーでも回れますが、通路から出て花を踏まないようにしましょう。'
      }
    },
    photo: {"file": "assets/photos/hitsujiyama-shibazakura.webp", "title": "Saitama Chichibu shibazakura m", "author": "9689tatsuya", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0", "page": "https://commons.wikimedia.org/wiki/File:Saitama_Chichibu_shibazakura_m.jpg"},
    scene: 'grass',
    lat: 35.983, lng: 139.089,
    kinds: ['flowers'],
    time: 'day',
    best: [4, 5],
    timing: { ref: 'fixed', at: 510 },
    dest: '羊山公園 芝桜の丘',
    official: { url: 'https://www.chichibuji.gr.jp/event/shibazakura/', name: { en: 'Chichibu Tourism Association', ko: '지치부 관광협회', zh: '秩父觀光協會', ja: '秩父観光協会' } },
    name: { en: 'Hitsujiyama Park Moss Phlox Hill', ko: '히쓰지야마 공원 꽃잔디 언덕', zh: '羊山公園芝櫻之丘', ja: '羊山公園 芝桜の丘' },
    area: { en: 'Chichibu', ko: '지치부시', zh: '秩父市', ja: '秩父市' },
    summary: {
      en: 'Over 400,000 moss phlox plants paint a hillside in stripes of pink, purple and white, with the rugged peak of Mt. Buko rising behind.',
      ko: '40만 주가 넘는 꽃잔디가 언덕을 분홍·보라·흰색 줄무늬로 물들이고, 그 뒤로 바위투성이 부코산이 솟아 있습니다.',
      zh: '超過40萬株芝櫻將山坡染成粉紅、紫與白色的條紋，後方聳立著稜角分明的武甲山。',
      ja: '40万株以上の芝桜が丘をピンク・紫・白の縞模様に染め、背後には武甲山の荒々しい山容がそびえます。'
    },
    bestText: {
      en: 'Usually mid-April to early May, around the Golden Week holidays, during the Shibazakura Festival.',
      ko: '보통 4월 중순~5월 초, 골든위크 전후의 시바자쿠라 축제 기간이 절정입니다.',
      zh: '通常為4月中旬～5月上旬，黃金週前後的芝櫻祭期間最美。',
      ja: '例年4月中旬〜5月上旬、ゴールデンウィーク前後の芝桜まつりの時期が見頃。'
    },
    viewpoint: { en: 'Upper path of the Shibazakura Hill, facing Mt. Buko', ko: '꽃잔디 언덕 위쪽 길에서 부코산 방향', zh: '芝櫻之丘上方步道，面向武甲山', ja: '芝桜の丘の上側から武甲山を望む' },
    warnings: [
      {
        en: 'An admission fee is charged during the festival, and bloom timing changes every year. Check the official bloom report and festival dates before you go.',
        ko: '축제 기간에는 입장료가 있으며, 개화 시기는 해마다 달라집니다. 출발 전 공식 개화 정보와 축제 일정을 확인하세요.',
        zh: '芝櫻祭期間需購票入園，花期每年也不同。出發前請確認官方花況與活動日期。',
        ja: 'まつり期間中は入園料がかかり、見頃は年によって変わります。公式の開花情報と開催期間を確認してください。'
      },
      {
        en: 'Peak weekends and Golden Week bring long traffic jams and full parking lots. Take the Seibu Limited Express to Seibu-Chichibu Station and walk about 20 minutes.',
        ko: '절정기 주말과 골든위크에는 정체가 심하고 주차장이 꽉 찹니다. 세이부 특급으로 세이부치치부역까지 가서 20분 정도 걸어가세요.',
        zh: '花季週末與黃金週塞車嚴重、停車場也會客滿。建議搭西武特急到西武秩父站，再步行約20分鐘。',
        ja: '見頃の週末やゴールデンウィークは渋滞し、駐車場も満車になります。西武線の特急で西武秩父駅へ行き、徒歩約20分です。'
      }
    ],
    stays: [
      { name: { en: 'Chichibu (near Seibu-Chichibu Sta.)', ko: '지치부 (세이부치치부역 주변)', zh: '秩父（西武秩父站周邊）', ja: '秩父（西武秩父駅周辺）' }, mins: 20, mode: 'walk', query: '西武秩父駅 ホテル' },
      { name: { en: 'Nagatoro', ko: '나가토로', zh: '長瀞', ja: '長瀞' }, mins: 40, mode: 'train', query: '長瀞 旅館' }
    ],
    foods: [
      { name: { en: 'Buta-miso-don (miso pork rice bowl)', ko: '부타미소동 (된장 돼지고기 덮밥)', zh: '味噌豬肉蓋飯', ja: '豚みそ丼' }, months: ALL_MONTHS, desc: { en: 'Pork marinated in sweet miso and grilled over charcoal, served over rice — a Chichibu favorite.', ko: '달콤한 된장에 재운 돼지고기를 숯불에 구워 밥에 올린 지치부의 명물.', zh: '以甜味噌醃漬後炭烤的豬肉鋪在白飯上，是秩父的代表美食。', ja: '甘めの味噌に漬けた豚肉を炭火で焼いてご飯にのせた、秩父名物。' } },
      { name: { en: 'Chichibu soba', ko: '지치부 소바', zh: '秩父蕎麥麵', ja: '秩父そば' }, months: ALL_MONTHS, desc: { en: 'Fragrant buckwheat noodles from the cool Chichibu mountains, best eaten cold with dipping sauce.', ko: '서늘한 지치부 산간에서 자란 메밀로 만든 향긋한 국수. 차갑게 쓰유에 찍어 먹는 것이 좋습니다.', zh: '以秩父涼爽山區產的蕎麥製成的香氣蕎麥麵，冷食沾醬最美味。', ja: '冷涼な秩父の山あいで育ったそばを使った香り高いそば。ざるで味わうのがおすすめ。' } }
    ],
    foodArea: '西武秩父'
  },
  {
    id: 'ikaho-ishidan',
    region: 'kanto',
    pref: KANTO_GUNMA,
    kids: {
      level: 'caution',
      note: {
        en: 'The street is a long flight of 365 stone steps with no way to use a stroller. Steps can be slippery in rain or snow.',
        ko: '365개의 돌계단이 길게 이어져 유모차는 사용할 수 없습니다. 비나 눈이 오면 계단이 미끄러울 수 있습니다.',
        zh: '石段街是一整段365級的石階，無法使用嬰兒車。下雨或下雪時石階容易濕滑。',
        ja: '365段の石段が続くため、ベビーカーは使えません。雨や雪の日は段が滑りやすくなります。'
      }
    },
    photo: {"file": "assets/photos/ikaho-ishidan.webp", "title": "Ikaho Onsen Stone Steps", "author": "Qurren", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Ikaho_Onsen_Stone_Steps.jpg"},
    scene: 'onsen',
    lat: 36.495, lng: 138.917,
    kinds: ['onsen', 'history', 'night'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: 30 },
    dest: '伊香保温泉 石段街',
    official: { url: 'https://www.ikaho-kankou.com/', name: { en: 'Shibukawa Ikaho Onsen Tourism Association', ko: '시부카와 이카호 온천 관광협회', zh: '澀川伊香保溫泉觀光協會', ja: '渋川伊香保温泉観光協会' } },
    name: { en: 'Ikaho Onsen Stone Steps', ko: '이카호 온천 돌계단 거리', zh: '伊香保溫泉石段街', ja: '伊香保温泉 石段街' },
    area: { en: 'Shibukawa', ko: '시부카와시', zh: '澀川市', ja: '渋川市' },
    summary: {
      en: 'A 400-year-old hot-spring town built along 365 stone steps, lined with inns, souvenir shops and old game parlors, and softly lit by lanterns after dark.',
      ko: '365개의 돌계단을 따라 들어선 400년 역사의 온천 마을. 료칸과 기념품 가게, 옛 놀이 가게가 늘어서고 밤에는 등불이 은은하게 비춥니다.',
      zh: '沿著365級石階發展的400年溫泉鄉，兩旁旅館、伴手禮店與懷舊遊戲店林立，入夜後燈籠柔和亮起。',
      ja: '365段の石段に沿って開けた約400年の歴史をもつ温泉街。旅館や土産物店、昔ながらの射的屋が並び、夜は灯りがやさしくともります。'
    },
    bestText: {
      en: 'All year, best around dusk when the lanterns come on. Autumn leaves at nearby Kajika Bridge peak around late October to early November.',
      ko: '연중. 등불이 켜지는 해 질 녘이 가장 좋습니다. 근처 가지카바시 다리의 단풍은 10월 하순~11월 초가 절정입니다.',
      zh: '全年皆可，燈籠亮起的傍晚最有氣氛。附近河鹿橋的紅葉約在10月下旬至11月上旬最美。',
      ja: '通年。灯りがともる夕暮れどきがおすすめ。近くの河鹿橋の紅葉は10月下旬〜11月上旬が見頃。'
    },
    viewpoint: { en: 'Looking up the steps toward Ikaho Shrine', ko: '돌계단 아래에서 이카호 신사 방향', zh: '從石階下方仰望伊香保神社', ja: '石段の下から伊香保神社方向を見上げる' },
    warnings: [
      {
        en: 'Many shops along the steps close in the early evening. Come before dark if you want to shop, then stay on for the lantern-lit night view.',
        ko: '돌계단의 상점 상당수는 이른 저녁에 문을 닫습니다. 쇼핑을 하려면 해 지기 전에 와서 등불이 켜진 밤 풍경까지 즐기세요.',
        zh: '石段街上不少店家傍晚就打烊。想逛街請在天黑前抵達，再留下來欣賞燈籠點亮的夜景。',
        ja: '石段沿いの店の多くは夕方に閉まります。買い物をするなら明るいうちに着き、そのまま灯りのともる夜景を楽しみましょう。'
      },
      {
        en: 'Ikaho sits on a mountainside at about 700 m, and winter brings snow and ice on the steps and roads. Wear shoes with good grip.',
        ko: '이카호는 해발 약 700m의 산 중턱에 있어 겨울에는 계단과 도로에 눈과 얼음이 생깁니다. 미끄럼에 강한 신발을 신으세요.',
        zh: '伊香保位於海拔約700公尺的山腰，冬季石階與道路會積雪結冰，請穿防滑的鞋子。',
        ja: '伊香保は標高約700mの山の中腹にあり、冬は石段や道路に雪や氷が残ります。滑りにくい靴で出かけましょう。'
      }
    ],
    stays: [
      { name: { en: 'Ikaho Onsen (along the steps)', ko: '이카호 온천 (돌계단 주변)', zh: '伊香保溫泉（石段街周邊）', ja: '伊香保温泉（石段街周辺）' }, mins: 5, mode: 'walk', query: '伊香保温泉 旅館' },
      { name: { en: 'Shibukawa (near JR Shibukawa Sta.)', ko: '시부카와 (JR 시부카와역 주변)', zh: '澀川（JR澀川站周邊）', ja: '渋川（JR渋川駅周辺）' }, mins: 25, mode: 'bus', query: '渋川駅 ホテル' },
      { name: { en: 'Takasaki', ko: '다카사키', zh: '高崎', ja: '高崎' }, mins: 70, mode: 'bus', query: '高崎駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Mizusawa udon', ko: '미즈사와 우동', zh: '水澤烏龍麵', ja: '水沢うどん' }, months: ALL_MONTHS, desc: { en: 'Thick, glossy, chewy udon from the temple town just below Ikaho, served cold with dipping sauce.', ko: '이카호 바로 아래 사찰 마을의 굵고 윤기 나는 쫄깃한 우동. 차갑게 쓰유에 찍어 먹습니다.', zh: '伊香保下方寺町的名物，粗而晶亮、口感Q彈的烏龍麵，冷食沾醬享用。', ja: '伊香保のふもと、水澤観音の門前で親しまれる、太くてつややかでコシの強いうどん。ざるで味わいます。' } },
      { name: { en: 'Yu-no-hana manju', ko: '유노하나 만주', zh: '湯之花饅頭', ja: '湯乃花まんじゅう' }, months: ALL_MONTHS, desc: { en: 'Brown-sugar buns filled with sweet bean paste, said to be the original onsen manju, colored after Ikaho\'s rust-brown spring water.', ko: '흑설탕 반죽에 팥소를 넣은 만주. 이카호의 갈색 온천수 색을 본뜬, 온천 만주의 원조로 알려져 있습니다.', zh: '以黑糖麵皮包紅豆餡的饅頭，仿照伊香保褐色溫泉的顏色，據說是溫泉饅頭的始祖。', ja: '黒糖の皮であんを包んだまんじゅう。伊香保の茶褐色の湯をかたどった、温泉まんじゅうの元祖といわれます。' } }
    ],
    foodArea: '伊香保温泉'
  },
  {
    id: 'yunishigawa-kamakura',
    region: 'kanto',
    pref: KANTO_TOCHIGI,
    kids: {
      level: 'caution',
      note: {
        en: 'Paths are snowy and icy, and the riverbed is dark between the lights. Dress children very warmly, use snow boots, and keep them away from the candles.',
        ko: '길이 눈과 얼음으로 덮여 있고, 강변은 불빛 사이가 어둡습니다. 아이에게 옷을 아주 따뜻하게 입히고 방한화를 신기며, 촛불 가까이 가지 않게 해 주세요.',
        zh: '道路積雪結冰，河灘在燈光之間很暗。請讓孩子穿得非常保暖、穿上雪靴，並遠離燭火。',
        ja: '道は雪や氷に覆われ、河川敷は灯りの間が暗いです。子どもには暖かい服とスノーブーツを。ろうそくの火に近づかないようにしましょう。'
      }
    },
    photo: {"file": "assets/photos/yunishigawa-kamakura.webp", "title": "Yunishigawa Kamakura Festival 2023, Sawaguchi Riverbed", "author": "Miyuki Meinaka", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Yunishigawa_Kamakura_Festival_2023,_Sawaguchi_Riverbed.jpg"},
    scene: 'night',
    lat: 36.963, lng: 139.589,
    kinds: ['snow', 'onsen', 'night'],
    time: 'evening',
    best: [1, 2],
    timing: { ref: 'fixed', at: 1080 },
    dest: '湯西川温泉 沢口河川敷',
    official: { url: 'https://www.nikko-kankou.org/event/1210', name: { en: 'Nikko City Tourism Association (Nikko Tabi Navi)', ko: '닛코시 관광협회 (닛코 다비나비)', zh: '日光市觀光協會（日光旅遊導覽）', ja: '日光市観光協会（日光旅ナビ）' } },
    name: { en: 'Yunishigawa Onsen Kamakura Festival', ko: '유니시가와 온천 가마쿠라 축제', zh: '湯西川溫泉雪屋祭', ja: '湯西川温泉かまくら祭' },
    area: { en: 'Yunishigawa, Nikko', ko: '닛코시 유니시가와', zh: '日光市湯西川', ja: '日光市 湯西川' },
    summary: {
      en: 'Hundreds of tiny snow huts, each holding a candle, glow along the snowy riverbed of a remote hot-spring village said to be a hideaway of the Heike clan.',
      ko: '헤이케 일족이 숨어 살았다고 전해지는 산골 온천 마을. 눈 덮인 강변에 촛불을 품은 수백 개의 작은 눈집이 빛납니다.',
      zh: '相傳平家落難武士隱居的深山溫泉鄉，雪白河灘上數百座點著燭光的迷你雪屋閃閃發亮。',
      ja: '平家の落人が隠れ住んだと伝わる山あいの温泉郷。雪の河川敷に、ろうそくを灯した数百のミニかまくらが浮かび上がります。'
    },
    bestText: {
      en: 'Usually late January to late February. The riverbed mini-kamakura are lit only on Friday to Sunday evenings; Heike no Sato is lit nightly during the festival.',
      ko: '보통 1월 하순~2월 하순. 강변의 미니 가마쿠라는 금~일요일 저녁에만 불을 밝히고, 헤이케노사토는 축제 기간 매일 밤 조명이 켜집니다.',
      zh: '通常為1月下旬～2月下旬。河灘的迷你雪屋只在週五至週日晚上點燈，平家之里則在活動期間每晚點燈。',
      ja: '例年1月下旬〜2月下旬。沢口河川敷のミニかまくらは金〜日曜の夜のみ点灯、平家の里は期間中毎晩ライトアップされます。'
    },
    viewpoint: { en: 'Sawaguchi riverbed', ko: '사와구치 강변', zh: '澤口河灘', ja: '沢口河川敷' },
    warnings: [
      {
        en: 'Dates, lighting days and hours change every year. Check the official festival information before you go.',
        ko: '개최 기간, 점등 요일과 시간은 매년 바뀝니다. 출발 전 공식 축제 정보를 확인하세요.',
        zh: '活動日期、點燈日與時間每年都會調整，出發前請確認官方活動資訊。',
        ja: '開催期間や点灯日・時間は毎年変わります。出発前に公式の開催情報を確認してください。'
      },
      {
        en: 'The village is deep in the mountains with snowy, icy roads. Use the bus from Yunishigawa-Onsen Station rather than driving, and check the last bus times.',
        ko: '마을은 깊은 산속에 있어 도로가 눈과 얼음으로 덮입니다. 자동차 대신 유니시가와온센역에서 버스를 이용하고, 막차 시간을 확인하세요.',
        zh: '村落位於深山，道路積雪結冰。建議不要開車，從湯西川溫泉站搭巴士前往，並確認末班車時間。',
        ja: '山深い集落で、道路は雪や氷に覆われます。車ではなく湯西川温泉駅からのバスを使い、最終バスの時刻を確認しましょう。'
      }
    ],
    stays: [
      { name: { en: 'Yunishigawa Onsen', ko: '유니시가와 온천', zh: '湯西川溫泉', ja: '湯西川温泉' }, mins: 10, mode: 'walk', query: '湯西川温泉 旅館' },
      { name: { en: 'Kawaji Onsen', ko: '가와지 온천', zh: '川治溫泉', ja: '川治温泉' }, mins: 45, mode: 'bus', query: '川治温泉 旅館' },
      { name: { en: 'Kinugawa Onsen', ko: '기누가와 온천', zh: '鬼怒川溫泉', ja: '鬼怒川温泉' }, mins: 70, mode: 'bus', query: '鬼怒川温泉 旅館' }
    ],
    foods: [
      { name: { en: 'Heike cuisine', ko: '헤이케 요리', zh: '平家料理', ja: '平家料理' }, months: ALL_MONTHS, desc: { en: 'Mountain fare such as river fish, venison and mochi skewered and grilled around an irori hearth, as the hidden Heike warriors are said to have eaten.', ko: '민물고기, 사슴고기, 떡 등을 꼬치에 꽂아 이로리 화로에 굽는 산골 요리. 숨어 살던 헤이케 무사들의 식사로 전해집니다.', zh: '將河魚、鹿肉、年糕等串起，圍著地爐炭火燒烤的山野料理，相傳是隱居的平家武士所吃的飯菜。', ja: '川魚や鹿肉、餅などを串に刺して囲炉裏で焼く山里の料理。落人たちの食事に由来すると伝わります。' } },
      { name: { en: 'Tochigi strawberries', ko: '도치기 딸기', zh: '栃木草莓', ja: '栃木のいちご' }, months: [12, 1, 2, 3, 4, 5], desc: { en: 'Winter is strawberry season in Tochigi, Japan\'s leading strawberry-growing prefecture.', ko: '일본 최대의 딸기 산지 도치기현에서는 겨울이 딸기 제철입니다.', zh: '栃木縣是日本草莓產量最多的縣，冬季正是草莓季節。', ja: 'いちご生産量日本一の栃木県では、冬がいちごの旬です。' } }
    ],
    foodArea: '湯西川温泉'
  }
);
