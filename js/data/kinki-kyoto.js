// 近畿地方の景色（京都）
var KYOTO_PREF = { en: 'Kyoto', ko: '교토부', zh: '京都府', ja: '京都府' };

SPOTS.push(
  {
    id: 'fushimi-inari',
    region: 'kinki',
    pref: KYOTO_PREF,
    kids: {
      level: 'ok',
      note: {
        en: 'The famous torii tunnels near the bottom are an easy walk. The full climb to the summit is long, with many stone steps.',
        ko: '유명한 도리이 터널은 아래쪽이라 걷기 쉽습니다. 정상까지 오르는 길은 길고 돌계단이 많습니다.',
        zh: '著名的鳥居隧道位於山腳附近，走起來很輕鬆。登上山頂的路程較長，石階也很多。',
        ja: '有名な鳥居のトンネルはふもと近くで歩きやすいです。山頂までは長く、石段がたくさんあります。'
      }
    },
    photo: {"file": "assets/photos/fushimi-inari.webp", "title": "Double torii path at Fushimi Inari Taisha Shrine, Kyoto, Japan", "author": "Basile Morin", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Double_torii_path_at_Fushimi_Inari_Taisha_Shrine,_Kyoto,_Japan.jpg"},
    scene: 'town',
    lat: 34.9670, lng: 135.7748,
    kinds: ['history'],
    time: 'dawn',
    best: ALL_MONTHS,
    timing: { ref: 'sunrise', offset: 0 },
    dest: '伏見稲荷大社 千本鳥居',
    official: { url: 'https://inari.jp/', name: { en: 'Fushimi Inari Taisha', ko: '후시미 이나리 신사', zh: '伏見稻荷大社', ja: '伏見稲荷大社' } },
    name: { en: 'Fushimi Inari\'s Torii Tunnels at Dawn', ko: '이른 아침의 후시미 이나리 도리이 터널', zh: '清晨的伏見稻荷鳥居隧道', ja: '早朝の伏見稲荷・千本鳥居' },
    area: { en: 'Kyoto · Fushimi', ko: '교토 · 후시미', zh: '京都・伏見', ja: '京都・伏見' },
    summary: {
      en: 'Thousands of vermilion torii gates wind up the sacred Mt. Inari. Come early and you may have the tunnels almost to yourself.',
      ko: '수천 개의 주홍빛 도리이가 신성한 이나리산을 따라 이어집니다. 일찍 오면 거의 혼자서 터널을 걸을 수 있습니다.',
      zh: '數千座朱紅色鳥居沿著神聖的稻荷山蜿蜒而上。一早前來，幾乎可以獨享鳥居隧道。',
      ja: '何千もの朱色の鳥居が、神の山・稲荷山へと続きます。朝早く来れば、ほとんど人のいない鳥居のトンネルを歩けます。'
    },
    bestText: {
      en: 'All year. Go around sunrise, before the crowds arrive from mid-morning.',
      ko: '연중. 오전 중반부터 붐비기 전인 해 뜰 무렵에 가세요.',
      zh: '全年皆可。上午人潮湧入前，日出前後最好。',
      ja: '通年。混み始める午前中より前、日の出のころがおすすめ。'
    },
    viewpoint: { en: 'Senbon Torii', ko: '센본 도리이', zh: '千本鳥居', ja: '千本鳥居' },
    warnings: [
      {
        en: 'The round trip to the summit takes about 2–3 hours. Wear comfortable shoes and bring water.',
        ko: '정상까지 왕복하면 2~3시간 정도 걸립니다. 편한 신발을 신고 물을 챙기세요.',
        zh: '往返山頂約需2～3小時，請穿好走的鞋並帶水。',
        ja: '山頂まで往復すると2〜3時間ほどかかります。歩きやすい靴と飲み物を用意しましょう。'
      },
      {
        en: 'This is an active shrine. Be quiet around worshippers, and don\'t climb on or lean against the torii.',
        ko: '실제 참배가 이루어지는 신사입니다. 참배객 주변에서는 조용히 하고 도리이에 오르거나 기대지 마세요.',
        zh: '這是仍有信眾參拜的神社。請在參拜者附近保持安靜，不要攀爬或倚靠鳥居。',
        ja: '信仰の場です。参拝者のそばでは静かにし、鳥居に登ったり寄りかかったりしないでください。'
      }
    ],
    stays: [
      { name: { en: 'Kyoto Station', ko: '교토역', zh: '京都站', ja: '京都駅' }, mins: 10, mode: 'train', query: '京都駅 ホテル' },
      { name: { en: 'Gion / Kawaramachi', ko: '기온 / 가와라마치', zh: '祇園／河原町', ja: '祇園・河原町' }, mins: 20, mode: 'train', query: '祇園四条 ホテル' }
    ],
    foods: [
      { name: { en: 'Inari sushi', ko: '유부초밥', zh: '豆皮壽司', ja: 'いなり寿司' }, months: ALL_MONTHS, desc: { en: 'Rice in sweet fried tofu pouches — named after Inari, whose fox messengers are said to love fried tofu.', ko: '달콤한 유부 주머니에 밥을 채운 초밥. 유부를 좋아한다는 이나리 신의 사자 여우에서 이름이 왔습니다.', zh: '甜豆皮包著醋飯。據說稻荷神的使者狐狸愛吃油豆腐，因而得名。', ja: '甘く煮た油揚げに酢飯を詰めた寿司。お稲荷さんの使いのキツネの好物が油揚げとされることから。' } },
      { name: { en: 'Fushimi sake', ko: '후시미 사케', zh: '伏見清酒', ja: '伏見の酒' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Fushimi is one of Japan\'s most famous sake-brewing districts, known for its soft spring water.', ko: '후시미는 부드러운 지하수로 알려진 일본의 대표적인 사케 산지입니다.', zh: '伏見以柔和的地下水聞名，是日本最具代表性的釀酒地之一。', ja: '伏見はやわらかな伏流水で知られる、日本有数の酒どころ。' } }
    ],
    foodArea: '伏見稲荷'
  },
  {
    id: 'arashiyama',
    region: 'kinki',
    pref: KYOTO_PREF,
    kids: { level: 'ok' },
    photo: {"file": "assets/photos/arashiyama.webp", "title": "2021 Sagano Bamboo forest in Arashiyama, Kyoto, Japan", "author": "Naokijp", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:2021_Sagano_Bamboo_forest_in_Arashiyama,_Kyoto,_Japan.jpg"},
    scene: 'grass',
    lat: 35.017, lng: 135.672,
    kinds: ['nature', 'history'],
    time: 'dawn',
    best: ALL_MONTHS,
    timing: { ref: 'sunrise', offset: 0 },
    dest: '竹林の小径 嵐山',
    official: { url: 'https://www.arashiyamahoshokai.com/', name: { en: 'Arashiyama Hoshokai (Arashiyama Preservation Society)', ko: '아라시야마 보승회', zh: '嵐山保勝會', ja: '嵐山保勝会' } },
    name: { en: 'Arashiyama Bamboo Grove at Dawn', ko: '새벽의 아라시야마 대나무 숲', zh: '清晨的嵐山竹林', ja: '朝の嵐山・竹林の小径' },
    area: { en: 'Kyoto · Arashiyama', ko: '교토 · 아라시야마', zh: '京都・嵐山', ja: '京都・嵐山' },
    summary: {
      en: 'A path through towering bamboo that sways and creaks in the breeze. At dawn, before the crowds, it is quiet and full of soft green light.',
      ko: '바람에 흔들리며 소리를 내는 높은 대나무 사이로 난 길. 사람이 몰리기 전의 새벽에는 고요하고 부드러운 초록빛으로 가득합니다.',
      zh: '小徑穿過高聳的竹林，竹子隨風搖曳作響。人潮湧入前的清晨，四周寧靜，灑滿柔和的綠光。',
      ja: '風に揺れてさやさやと鳴る竹林の小道。人が増える前の早朝は静かで、やわらかな緑の光に包まれます。'
    },
    bestText: {
      en: 'All year. Early morning is by far the quietest time.',
      ko: '연중. 이른 아침이 단연 가장 한적합니다.',
      zh: '全年皆可。清晨是最清靜的時段。',
      ja: '通年。早朝がいちばん静か。'
    },
    viewpoint: { en: 'Chikurin-no-Komichi (Bamboo Path)', ko: '지쿠린노코미치 (대나무 숲길)', zh: '竹林小徑', ja: '竹林の小径' },
    warnings: [
      {
        en: 'From mid-morning the path gets very crowded. Arrive around sunrise for photos.',
        ko: '오전 중반부터 길이 매우 붐빕니다. 사진을 찍으려면 해 뜰 무렵에 도착하세요.',
        zh: '上午稍晚後小徑會非常擁擠，想拍照請在日出前後抵達。',
        ja: '午前中の遅い時間からとても混み合います。写真を撮るなら日の出のころに着きましょう。'
      },
      {
        en: 'Stay on the path and do not touch, scratch or carve the bamboo.',
        ko: '길 밖으로 나가지 말고 대나무를 만지거나 긁거나 새기지 마세요.',
        zh: '請走在步道上，不要觸摸、刮傷或在竹子上刻字。',
        ja: '道から外れず、竹に触れたり傷をつけたりしないでください。'
      }
    ],
    stays: [
      { name: { en: 'Arashiyama (ryokan)', ko: '아라시야마 (료칸)', zh: '嵐山（旅館）', ja: '嵐山（旅館）' }, mins: 10, mode: 'walk', query: '嵐山 旅館' },
      { name: { en: 'Kyoto Station', ko: '교토역', zh: '京都站', ja: '京都駅' }, mins: 30, mode: 'train', query: '京都駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Yudofu', ko: '유도후', zh: '湯豆腐', ja: '湯豆腐' }, months: ALL_MONTHS, desc: { en: 'Silky tofu simmered in kelp broth — a classic around Saga and Arashiyama. Ask about dashi if you are vegetarian.', ko: '다시마 육수에 데운 부드러운 두부. 사가·아라시야마의 대표 음식입니다. 채식이라면 육수를 확인하세요.', zh: '在昆布高湯中溫煮的滑嫩豆腐，是嵯峨、嵐山一帶的經典料理。吃素者請確認高湯。', ja: '昆布だしで温めたなめらかな豆腐。嵯峨・嵐山の名物。ベジタリアンの方はだしを確認しましょう。' } },
      { name: { en: 'Matcha sweets', ko: '말차 디저트', zh: '抹茶甜點', ja: '抹茶スイーツ' }, months: ALL_MONTHS, desc: { en: 'Green tea ice cream, parfaits and wagashi along the main street.', ko: '큰길을 따라 말차 아이스크림, 파르페, 화과자를 맛볼 수 있습니다.', zh: '大街上可以吃到抹茶冰淇淋、聖代和日式和菓子。', ja: 'メインの通り沿いで抹茶ソフトやパフェ、和菓子を。' } }
    ],
    foodArea: '嵐山'
  }
);
