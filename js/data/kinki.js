// 近畿地方の景色（兵庫県 但馬・播磨・神戸）
var HYOGO = { en: 'Hyogo', ko: '효고현', zh: '兵庫縣', ja: '兵庫県' };

SPOTS.push(
  {
    id: 'takeda',
    region: 'kinki',
    pref: HYOGO,
    kids: {
      level: 'avoid',
      note: {
        en: 'The pre-dawn trail to Ritsuunkyo is dark and steep. With small children, visit the castle ruins in the daytime instead.',
        ko: '리츠운쿄로 가는 새벽 산길은 어둡고 가파릅니다. 어린 자녀와 함께라면 낮에 성터를 방문하세요.',
        zh: '前往立雲峽的清晨山路又暗又陡。帶年幼孩子同行時，建議改在白天參觀城跡。',
        ja: '夜明け前の立雲峡への道は暗く急です。小さな子ども連れなら、日中に城跡を訪ねましょう。'
      }
    },
    photo: {"file": "assets/photos/takeda.webp", "title": "20101106Rituunkyo", "author": "abok", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:20101106Rituunkyo.JPG"},
    scene: 'clouds',
    lat: 35.300, lng: 134.829,
    kinds: ['clouds', 'history'],
    time: 'dawn',
    best: [9, 10, 11],
    timing: { ref: 'sunrise', offset: -30 },
    dest: '立雲峡',
    official: { url: 'https://www.city.asago.hyogo.jp/site/takeda/', name: { en: 'Takeda Castle Ruins Official Site (Asago City)', ko: '다케다성터 공식 사이트 (아사고시)', zh: '竹田城跡官方網站（朝來市）', ja: '竹田城跡公式ホームページ（朝来市）' } },
    name: { en: 'Takeda Castle in the Clouds', ko: '구름 위의 다케다성', zh: '雲海中的竹田城', ja: '雲海に浮かぶ竹田城跡' },
    area: { en: 'Asago', ko: '아사고시', zh: '朝來市', ja: '朝来市' },
    summary: {
      en: 'Stone castle walls floating above a sea of clouds at dawn — seen from the Ritsuunkyo viewpoint across the valley.',
      ko: '새벽 운해 위로 떠오르는 성터의 돌담. 계곡 건너편 리츠운쿄 전망대에서 바라봅니다.',
      zh: '黎明時分，城跡石垣彷彿漂浮在雲海之上。從山谷對面的立雲峽觀景台眺望。',
      ja: '夜明けの雲海に石垣が浮かぶ。谷の向かいの立雲峡から眺めます。'
    },
    bestText: {
      en: 'Sep–Nov. Clouds tend to form on clear, windless mornings after a cold night.',
      ko: '9~11월. 추운 밤이 지난 뒤 맑고 바람 없는 아침에 운해가 잘 생깁니다.',
      zh: '9～11月。寒冷夜晚過後、晴朗無風的早晨較容易出現雲海。',
      ja: '9〜11月。冷え込んだ夜の後、晴れて風のない朝に雲海が出やすい。'
    },
    viewpoint: { en: 'Ritsuunkyo viewpoint', ko: '리츠운쿄 전망대', zh: '立雲峽觀景台', ja: '立雲峡' },
    warnings: [
      {
        en: 'The path to the viewpoint is a dark mountain trail before sunrise. Bring a headlamp and wear hiking shoes.',
        ko: '일출 전 전망대까지는 어두운 산길입니다. 헤드램프와 등산화를 준비하세요.',
        zh: '日出前前往觀景台是一段黑暗的山路，請攜帶頭燈並穿登山鞋。',
        ja: '日の出前の立雲峡への道は暗い山道です。ヘッドライトと歩きやすい靴を用意してください。'
      },
      {
        en: 'A sea of clouds is never guaranteed. Have a backup plan for the morning.',
        ko: '운해가 반드시 생기는 것은 아닙니다. 아침 일정의 대안을 준비하세요.',
        zh: '雲海不一定會出現，請準備當天早上的備案。',
        ja: '雲海が必ず出るとは限りません。朝の予定に代わりの案を用意しましょう。'
      },
      {
        en: 'The castle ruins close in mid-winter (around Jan–Feb). Check the official site for opening hours.',
        ko: '성터는 한겨울(1~2월경)에 폐쇄됩니다. 개방 시간은 공식 사이트에서 확인하세요.',
        zh: '城跡在嚴冬（約1～2月）關閉，開放時間請查看官方網站。',
        ja: '城跡は真冬（1〜2月ごろ）は閉山します。開山時間は公式サイトで確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Takeda (near JR Takeda Sta.)', ko: '다케다 (JR 다케다역 주변)', zh: '竹田（JR竹田站周邊）', ja: '竹田（JR竹田駅周辺）' }, mins: 15, mode: 'taxi', query: '竹田駅 宿泊' },
      { name: { en: 'Wadayama', ko: '와다야마', zh: '和田山', ja: '和田山' }, mins: 25, mode: 'taxi', query: '和田山 ホテル' },
      { name: { en: 'Kinosaki Onsen', ko: '기노사키 온천', zh: '城崎溫泉', ja: '城崎温泉' }, mins: 70, mode: 'taxi', query: '城崎温泉 旅館' }
    ],
    foods: [
      { name: { en: 'Tajima beef', ko: '다지마규', zh: '但馬牛', ja: '但馬牛' }, months: ALL_MONTHS, desc: { en: 'The bloodline behind Kobe beef.', ko: '고베규의 원류가 되는 소.', zh: '神戶牛的源頭品種。', ja: '神戸ビーフのもとになる牛。' } },
      { name: { en: 'Iwatsu green onion', ko: '이와쓰 파', zh: '岩津蔥', ja: '岩津ねぎ' }, months: [11, 12, 1, 2, 3], desc: { en: 'A sweet, soft winter onion grown in Asago.', ko: '아사고에서 자라는 달고 부드러운 겨울 파.', zh: '朝來市產、甘甜柔軟的冬季青蔥。', ja: '朝来市特産の甘くやわらかい冬のねぎ。' } }
    ],
    foodArea: '竹田 朝来'
  },
  {
    id: 'amarube',
    region: 'kinki',
    pref: HYOGO,
    kids: {
      level: 'ok',
      note: {
        en: 'The Sky Station is high above the ground. Hold small children\'s hands.',
        ko: '하늘의 역은 지상에서 높은 곳에 있습니다. 어린아이의 손을 잡아 주세요.',
        zh: '天空之站離地面很高，請牽好年幼孩子的手。',
        ja: '空の駅は地上から高い場所にあります。小さな子どもとは手をつなぎましょう。'
      }
    },
    photo: {"file": "assets/photos/amarube.webp", "title": "Amarube bridge-Kiha189", "author": "Rsa", "license": "CC BY-SA 3.0", "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Amarube_bridge-Kiha189.jpg"},
    scene: 'sea',
    lat: 35.650, lng: 134.555,
    kinds: ['sea'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: -30 },
    dest: '余部鉄橋 空の駅',
    official: { url: 'https://sanin-geo.jp/geosites/amarube/', name: { en: 'San\'in Kaigan UNESCO Global Geopark', ko: '산인카이간 유네스코 세계지질공원', zh: '山陰海岸聯合國教科文組織世界地質公園', ja: '山陰海岸ユネスコ世界ジオパーク' } },
    name: { en: 'Amarube Viaduct at Sunset', ko: '아마루베 철교의 석양', zh: '餘部鐵橋的夕陽', ja: '余部橋梁の夕景' },
    area: { en: 'Kami', ko: '가미초', zh: '香美町', ja: '香美町' },
    summary: {
      en: 'A railway bridge high above a fishing village, with the sun setting into the Sea of Japan. The "Sky Station" platform is open to walk on.',
      ko: '어촌 위 높이 놓인 철교와 동해로 지는 해. 플랫폼 \'하늘의 역\'을 걸어 볼 수 있습니다.',
      zh: '高架於漁村上方的鐵道橋，夕陽沉入日本海。可登上「天空之站」月台散步。',
      ja: '漁村の上にかかる鉄道橋と、日本海に沈む夕日。展望施設「空の駅」を歩けます。'
    },
    bestText: {
      en: 'All year. Clear winter days are rarer but dramatic.',
      ko: '연중. 겨울엔 맑은 날이 드물지만 그만큼 인상적입니다.',
      zh: '全年皆可。冬季晴天較少，但景色格外壯觀。',
      ja: '通年。冬は晴れの日が少ないぶん印象的。'
    },
    viewpoint: { en: 'Sora-no-Eki (Sky Station)', ko: '소라노에키 (하늘의 역)', zh: '空之驛（天空之站）', ja: '空の駅' },
    warnings: [
      {
        en: 'Strong winds can stop trains on the San\'in Line. Check service before you go.',
        ko: '강풍으로 산인선 열차가 멈출 수 있습니다. 출발 전 운행 상황을 확인하세요.',
        zh: '強風時山陰本線可能停駛，出發前請確認運行狀況。',
        ja: '強風で山陰本線が止まることがあります。運行状況を確認してください。'
      },
      {
        en: 'Trains are infrequent. Check your return train time after sunset.',
        ko: '열차 편수가 적습니다. 일몰 후 돌아갈 열차 시간을 확인하세요.',
        zh: '班次很少，請先確認日落後的回程班車。',
        ja: '本数が少ないので、日没後の帰りの列車を確認しておきましょう。'
      }
    ],
    stays: [
      { name: { en: 'Kasumi', ko: '가스미', zh: '香住', ja: '香住' }, mins: 15, mode: 'taxi', query: '香住 民宿' },
      { name: { en: 'Kinosaki Onsen', ko: '기노사키 온천', zh: '城崎溫泉', ja: '城崎温泉' }, mins: 45, mode: 'train', query: '城崎温泉 旅館' }
    ],
    foods: [
      { name: { en: 'Kasumi red snow crab', ko: '가스미 홍게', zh: '香住紅楚蟹', ja: '香住ガニ' }, months: [9, 10, 11, 12, 1, 2, 3, 4, 5], desc: { en: 'Sweet red snow crab landed at Kasumi port.', ko: '가스미 항에서 잡히는 달콤한 홍게.', zh: '香住港捕獲、肉質鮮甜的紅楚蟹。', ja: '香住港で水揚げされる甘いベニズワイガニ。' } },
      { name: { en: 'Matsuba snow crab', ko: '마쓰바 대게', zh: '松葉蟹', ja: '松葉ガニ' }, months: [11, 12, 1, 2, 3], desc: { en: 'The star of the winter Sea of Japan.', ko: '겨울 동해의 주인공.', zh: '冬季日本海的主角。', ja: '冬の日本海の主役。' } }
    ],
    foodArea: '香住'
  },
  {
    id: 'kinosaki',
    region: 'kinki',
    pref: HYOGO,
    kids: { level: 'ok' },
    photo: {"file": "assets/photos/kinosaki.webp", "title": "161029 Kinosaki Onsen Toyooka Hyogo pref Japan01s", "author": "663highland", "license": "CC BY 2.5", "licenseUrl": "https://creativecommons.org/licenses/by/2.5", "page": "https://commons.wikimedia.org/wiki/File:161029_Kinosaki_Onsen_Toyooka_Hyogo_pref_Japan01s.jpg"},
    scene: 'onsen',
    lat: 35.626, lng: 134.812,
    kinds: ['onsen', 'history', 'night'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: 30 },
    dest: '城崎温泉',
    official: { url: 'https://kinosaki-spa.gr.jp/', name: { en: 'Kinosaki Onsen Tourism Association', ko: '기노사키 온천 관광협회', zh: '城崎溫泉觀光協會', ja: '城崎温泉観光協会' } },
    name: { en: 'Kinosaki Onsen by Lantern Light', ko: '등불이 켜진 기노사키 온천', zh: '燈火中的城崎溫泉', ja: '灯りがともる城崎温泉' },
    area: { en: 'Toyooka', ko: '도요오카시', zh: '豐岡市', ja: '豊岡市' },
    summary: {
      en: 'Willow-lined canals and seven public baths. After dusk, guests stroll between baths in yukata and geta.',
      ko: '버드나무 늘어선 수로와 7곳의 공중 온천. 해가 지면 유카타 차림으로 온천을 돌아봅니다.',
      zh: '垂柳沿河、七座外湯。黃昏後，旅客穿著浴衣和木屐巡遊溫泉。',
      ja: '柳並木の川沿いと七つの外湯。日暮れ後は浴衣と下駄で外湯めぐり。'
    },
    bestText: {
      en: 'All year. Nov–Mar adds snow and crab season.',
      ko: '연중. 11~3월에는 눈과 대게 철이 더해집니다.',
      zh: '全年皆可。11～3月還有雪景與螃蟹季。',
      ja: '通年。11〜3月は雪景色とカニの季節。'
    },
    viewpoint: { en: 'Otani River promenade', ko: '오타니가와 산책길', zh: '大谿川沿岸', ja: '大谿川沿い' },
    warnings: [
      {
        en: 'Each public bath has its own closing day. Check before you plan your route.',
        ko: '공중 온천마다 휴무일이 다릅니다. 동선을 짜기 전에 확인하세요.',
        zh: '每座外湯的公休日不同，安排路線前請先確認。',
        ja: '外湯ごとに定休日が違います。巡る前に確認してください。'
      },
      {
        en: 'Streets can be icy in winter. Take care walking in geta.',
        ko: '겨울엔 길이 얼 수 있습니다. 게타를 신고 걸을 때 조심하세요.',
        zh: '冬季路面可能結冰，穿木屐行走請小心。',
        ja: '冬は道が凍ることがあります。下駄で歩くときは注意してください。'
      }
    ],
    stays: [
      { name: { en: 'Kinosaki Onsen (ryokan)', ko: '기노사키 온천 (료칸)', zh: '城崎溫泉（旅館）', ja: '城崎温泉（旅館）' }, mins: 5, mode: 'walk', query: '城崎温泉 旅館' },
      { name: { en: 'Toyooka', ko: '도요오카', zh: '豐岡', ja: '豊岡' }, mins: 15, mode: 'train', query: '豊岡駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Matsuba snow crab', ko: '마쓰바 대게', zh: '松葉蟹', ja: '松葉ガニ' }, months: [11, 12, 1, 2, 3], desc: { en: 'Winter crab feasts are a ryokan tradition here.', ko: '겨울 대게 요리는 이곳 료칸의 전통입니다.', zh: '冬季螃蟹全餐是這裡旅館的傳統。', ja: '冬のカニ料理は城崎の宿の定番。' } },
      { name: { en: 'Tajima beef', ko: '다지마규', zh: '但馬牛', ja: '但馬牛' }, months: ALL_MONTHS, desc: { en: 'The bloodline behind Kobe beef.', ko: '고베규의 원류가 되는 소.', zh: '神戶牛的源頭品種。', ja: '神戸ビーフのもとになる牛。' } }
    ],
    foodArea: '城崎温泉'
  },
  {
    id: 'tonomine',
    region: 'kinki',
    pref: HYOGO,
    kids: {
      level: 'caution',
      note: {
        en: 'The highland is unlit and gets cold fast. With children, leave before it gets dark.',
        ko: '고원에는 조명이 없고 금방 추워집니다. 아이와 함께라면 어두워지기 전에 출발하세요.',
        zh: '高原沒有照明且很快變冷。帶孩子時請在天黑前離開。',
        ja: '高原は照明がなく、すぐに冷え込みます。子ども連れは暗くなる前に帰りましょう。'
      }
    },
    photo: {"file": "assets/photos/tonomine.webp", "title": "Tonomine highland Kamikawa Hyogo pref Japan23bs5", "author": "663highland", "license": "CC BY 2.5", "licenseUrl": "https://creativecommons.org/licenses/by/2.5", "page": "https://commons.wikimedia.org/wiki/File:Tonomine_highland_Kamikawa_Hyogo_pref_Japan23bs5.jpg"},
    scene: 'grass',
    lat: 35.090, lng: 134.720,
    kinds: ['nature'],
    time: 'evening',
    best: [10, 11],
    timing: { ref: 'sunset', offset: -60 },
    dest: '砥峰高原',
    official: { url: 'https://www.kamikawa-navi.jp/', name: { en: 'Kamikawa Town Official Tourism Site', ko: '가미카와초 공식 관광 사이트', zh: '神河町官方觀光網站', ja: 'かみかわ観光ナビ（神河町公式観光サイト）' } },
    name: { en: 'Silver Grass of Tonomine', ko: '도노미네 고원의 억새', zh: '砥峰高原的芒草', ja: '砥峰高原のススキ' },
    area: { en: 'Kamikawa', ko: '가미카와초', zh: '神河町', ja: '神河町' },
    summary: {
      en: 'Rolling highlands covered in pampas grass that glows gold in the hour before sunset.',
      ko: '억새로 뒤덮인 고원이 해지기 전 한 시간 동안 금빛으로 빛납니다.',
      zh: '整片高原覆蓋著芒草，在日落前一小時閃耀金光。',
      ja: '高原一面のススキが、日没前の1時間に金色に輝きます。'
    },
    bestText: {
      en: 'Mid-Oct to early Nov.',
      ko: '10월 중순~11월 초.',
      zh: '10月中旬～11月上旬。',
      ja: '10月中旬〜11月上旬。'
    },
    viewpoint: { en: 'Tonomine Highlands', ko: '도노미네 고원', zh: '砥峰高原', ja: '砥峰高原' },
    warnings: [
      {
        en: 'There is almost no public transport. Plan a rental car or taxi both ways.',
        ko: '대중교통이 거의 없습니다. 왕복 렌터카나 택시를 준비하세요.',
        zh: '幾乎沒有大眾運輸，來回請安排租車或計程車。',
        ja: '公共交通はほぼありません。往復のレンタカーかタクシーを手配してください。'
      },
      {
        en: 'It gets dark and cold fast after sunset, and mountain roads are unlit.',
        ko: '해가 지면 빠르게 어두워지고 추워지며, 산길에는 가로등이 없습니다.',
        zh: '日落後會迅速變暗變冷，山路沒有路燈。',
        ja: '日没後はすぐ暗く寒くなり、山道に街灯はありません。'
      }
    ],
    stays: [
      { name: { en: 'Kamikawa town', ko: '가미카와초', zh: '神河町', ja: '神河町' }, mins: 30, mode: 'taxi', query: '神河町 宿泊' },
      { name: { en: 'Himeji', ko: '히메지', zh: '姬路', ja: '姫路' }, mins: 75, mode: 'taxi', query: '姫路駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Harima sake', ko: '하리마 사케', zh: '播磨清酒', ja: '播磨の日本酒' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Harima is a home of Yamada Nishiki sake rice.', ko: '하리마는 사케 쌀 야마다니시키의 산지입니다.', zh: '播磨是酒米「山田錦」的產地。', ja: '播磨は酒米・山田錦の産地。' } }
    ],
    foodArea: '神河町'
  },
  {
    id: 'izushi',
    region: 'kinki',
    pref: HYOGO,
    kids: { level: 'ok' },
    photo: {"file": "assets/photos/izushi.webp", "title": "Izushi Toyooka02nt3200", "author": "663highland", "license": "CC BY 2.5", "licenseUrl": "https://creativecommons.org/licenses/by/2.5", "page": "https://commons.wikimedia.org/wiki/File:Izushi_Toyooka02nt3200.jpg"},
    scene: 'town',
    lat: 35.460, lng: 134.874,
    kinds: ['history'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 540 },
    dest: '出石 辰鼓楼',
    official: { url: 'https://www.izushi.co.jp/', name: { en: 'Tajima Izushi Tourism Association', ko: '다지마 이즈시 관광협회', zh: '但馬國出石觀光協會', ja: '但馬國出石観光協会' } },
    name: { en: 'Izushi Castle Town', ko: '이즈시 성하마을', zh: '出石城下町', ja: '出石の城下町' },
    area: { en: 'Toyooka', ko: '도요오카시', zh: '豐岡市', ja: '豊岡市' },
    summary: {
      en: 'A quiet castle town known as "Little Kyoto of Tajima", with the Shinkoro clock tower at its heart.',
      ko: "'다지마의 작은 교토'로 불리는 조용한 성하마을. 중심에 신코로 시계탑이 있습니다.",
      zh: '被稱為「但馬小京都」的寧靜城下町，中心有辰鼓樓鐘樓。',
      ja: '「但馬の小京都」と呼ばれる城下町。中心に時計台・辰鼓楼。'
    },
    bestText: {
      en: 'All year. Mornings are quiet before tour groups arrive.',
      ko: '연중. 단체 관광객이 오기 전인 아침이 한적합니다.',
      zh: '全年皆可。團體客抵達前的早晨最清靜。',
      ja: '通年。団体客が来る前の朝が静か。'
    },
    viewpoint: { en: 'Shinkoro clock tower', ko: '신코로 시계탑', zh: '辰鼓樓', ja: '辰鼓楼' },
    warnings: [
      {
        en: 'Izushi sara soba is made from buckwheat. If you have a buckwheat allergy, use the food card.',
        ko: '이즈시 사라소바는 메밀로 만듭니다. 메밀 알레르기가 있으면 음식 카드를 사용하세요.',
        zh: '出石皿蕎麥麵以蕎麥製成。若對蕎麥過敏，請使用飲食卡。',
        ja: '出石皿そばはそば粉で作られています。そばアレルギーの方は食事カードを使ってください。'
      }
    ],
    stays: [
      { name: { en: 'Izushi', ko: '이즈시', zh: '出石', ja: '出石' }, mins: 5, mode: 'walk', query: '出石 宿泊' },
      { name: { en: 'Toyooka', ko: '도요오카', zh: '豐岡', ja: '豊岡' }, mins: 25, mode: 'taxi', query: '豊岡駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Izushi sara soba', ko: '이즈시 사라소바', zh: '出石皿蕎麥麵', ja: '出石皿そば' }, months: ALL_MONTHS, desc: { en: 'Buckwheat noodles served on small plates — count your stack.', ko: '작은 접시에 나눠 담은 메밀국수. 몇 접시 먹었는지 세어 보세요.', zh: '分裝在小盤中的蕎麥麵，數數自己吃了幾盤。', ja: '小皿に盛ったそば。何皿食べたか数えるのも楽しみ。' } }
    ],
    foodArea: '出石'
  },
  {
    id: 'genbudo',
    region: 'kinki',
    pref: HYOGO,
    kids: {
      level: 'caution',
      note: {
        en: 'Keep children behind the fences — rocks can fall from the cliffs.',
        ko: '낙석 위험이 있으니 아이들이 울타리 안쪽에 있도록 하세요.',
        zh: '崖壁可能落石，請讓孩子待在柵欄內側。',
        ja: '崖から石が落ちることがあります。子どもは柵の内側にいるようにしてください。'
      }
    },
    photo: {"file": "assets/photos/genbudo.webp", "title": "玄武洞 Genbudo Cave - panoramio", "author": "iloverjoa", "license": "CC BY 3.0", "licenseUrl": "https://creativecommons.org/licenses/by/3.0", "page": "https://commons.wikimedia.org/wiki/File:%E7%8E%84%E6%AD%A6%E6%B4%9E_Genbudo_Cave_-_panoramio.jpg"},
    scene: 'basalt',
    lat: 35.594, lng: 134.812,
    kinds: ['nature'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 600 },
    dest: '玄武洞公園',
    official: { url: 'https://sanin-geo.jp/geosites/genbudo/', name: { en: 'San\'in Kaigan UNESCO Global Geopark', ko: '산인카이간 유네스코 세계지질공원', zh: '山陰海岸聯合國教科文組織世界地質公園', ja: '山陰海岸ユネスコ世界ジオパーク' } },
    name: { en: 'Basalt Columns of Genbudo', ko: '겐부도의 주상절리', zh: '玄武洞的柱狀節理', ja: '玄武洞の柱状節理' },
    area: { en: 'Toyooka', ko: '도요오카시', zh: '豐岡市', ja: '豊岡市' },
    summary: {
      en: 'Walls of hexagonal basalt columns formed by ancient lava — the cave that gave "basalt" its Japanese name.',
      ko: '오래전 용암이 만든 육각형 현무암 기둥 절벽. 일본어 \'현무암\'의 이름이 유래한 곳입니다.',
      zh: '古代熔岩形成的六角形玄武岩柱壁，日文「玄武岩」一詞即源自此地。',
      ja: '太古の溶岩がつくった六角形の石柱。「玄武岩」の名の由来になった場所。'
    },
    bestText: {
      en: 'All year. Fresh green in spring and summer.',
      ko: '연중. 봄·여름엔 신록이 아름답습니다.',
      zh: '全年皆可。春夏綠意盎然。',
      ja: '通年。春〜夏は新緑がきれい。'
    },
    viewpoint: { en: 'Genbudo Park', ko: '겐부도 공원', zh: '玄武洞公園', ja: '玄武洞公園' },
    warnings: [
      {
        en: 'Some areas may close after heavy rain because of falling rocks. Follow the signs on site.',
        ko: '폭우 후에는 낙석으로 일부 구역이 폐쇄될 수 있습니다. 현장 안내를 따르세요.',
        zh: '大雨後部分區域可能因落石而封閉，請遵守現場告示。',
        ja: '大雨の後は落石のため一部立入禁止になることがあります。現地の案内に従ってください。'
      }
    ],
    stays: [
      { name: { en: 'Kinosaki Onsen', ko: '기노사키 온천', zh: '城崎溫泉', ja: '城崎温泉' }, mins: 15, mode: 'taxi', query: '城崎温泉 旅館' },
      { name: { en: 'Toyooka', ko: '도요오카', zh: '豐岡', ja: '豊岡' }, mins: 15, mode: 'taxi', query: '豊岡駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Stork-friendly rice', ko: '황새를 키우는 쌀', zh: '孕育東方白鸛的米', ja: 'コウノトリ育むお米' }, months: ALL_MONTHS, desc: { en: 'Toyooka rice grown in paddies shared with wild storks.', ko: '야생 황새와 함께하는 논에서 기른 도요오카 쌀.', zh: '在野生東方白鸛棲息的稻田中種植的豐岡米。', ja: '野生のコウノトリがすむ田んぼで育てた豊岡の米。' } }
    ],
    foodArea: '豊岡'
  }
);

// ---------- 神戸 ----------
var KOBE_BEEF = { name: { en: 'Kobe beef', ko: '고베 비프', zh: '神戶牛', ja: '神戸ビーフ' }, months: ALL_MONTHS, desc: { en: 'Certified beef from Tajima cattle raised in Hyogo.', ko: '효고현에서 자란 다지마규 중 인증을 받은 소고기.', zh: '在兵庫縣飼育、通過認證的但馬牛。', ja: '兵庫県産の但馬牛のうち、基準を満たした認定牛肉。' } };
var KOBE_SWEETS = { name: { en: 'Kobe sweets', ko: '고베 스위츠', zh: '神戶甜點', ja: '神戸スイーツ' }, months: ALL_MONTHS, desc: { en: 'Kobe has a long history of Western-style cakes and bakeries.', ko: '고베는 양과자와 빵집의 역사가 깊은 도시입니다.', zh: '神戶的西式甜點與麵包店歷史悠久。', ja: '洋菓子とパン屋の歴史が長い街。' } };

SPOTS.push(
  {
    id: 'kikuseidai',
    region: 'kinki',
    pref: HYOGO,
    kids: {
      level: 'ok',
      note: {
        en: 'The summit is dark at night. Keep children close to you near the railings.',
        ko: '밤의 정상은 어둡습니다. 난간 근처에서는 아이를 가까이 두세요.',
        zh: '夜晚山頂很暗，在欄杆附近請讓孩子待在身邊。',
        ja: '夜の山頂は暗いです。柵の近くでは子どもから目を離さないでください。'
      }
    },
    photo: {"file": "assets/photos/kikuseidai.webp", "title": "Kobe Chuo and Suma at night", "author": "Laitr Keiows", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Kobe_Chuo_and_Suma_at_night.jpeg"},
    scene: 'night',
    lat: 34.736, lng: 135.211,
    kinds: ['night'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: 40 },
    dest: '掬星台',
    official: { url: 'https://koberope.jp/maya/', name: { en: 'Maya View Line (Maya Cable & Ropeway)', ko: '마야 뷰 라인 (마야 케이블카·로프웨이)', zh: '摩耶View Line（摩耶纜車・空中纜車）', ja: 'まやビューライン（摩耶ケーブル・ロープウェー）' } },
    name: { en: 'Kobe Night View from Kikuseidai', ko: '기쿠세이다이에서 보는 고베 야경', zh: '掬星台的神戶夜景', ja: '掬星台から見る神戸の夜景' },
    area: { en: 'Kobe · Mt. Maya', ko: '고베 · 마야산', zh: '神戶・摩耶山', ja: '神戸・摩耶山' },
    summary: {
      en: 'A sweeping view over Kobe and Osaka Bay from the top of Mt. Maya — one of Japan\'s best-known night views.',
      ko: '마야산 정상에서 고베와 오사카만까지 한눈에 내려다보는 일본 대표 야경.',
      zh: '從摩耶山頂俯瞰神戶與大阪灣，日本知名的夜景之一。',
      ja: '摩耶山の山頂から神戸の街と大阪湾を一望する、日本有数の夜景。'
    },
    bestText: {
      en: 'All year. Winter air is the clearest.',
      ko: '연중. 겨울 공기가 가장 맑습니다.',
      zh: '全年皆可，冬季空氣最清澈。',
      ja: '通年。冬は空気が澄んでいちばんきれい。'
    },
    viewpoint: { en: 'Kikuseidai', ko: '기쿠세이다이', zh: '掬星台', ja: '掬星台' },
    warnings: [
      {
        en: 'The ropeway\'s hours change by season and day. Check the last ropeway down before you go up.',
        ko: '로프웨이 운행 시간은 계절·요일에 따라 다릅니다. 올라가기 전에 하행 막차 시간을 확인하세요.',
        zh: '空中纜車營運時間依季節與日期而異，上山前請確認下山末班時間。',
        ja: 'ロープウェーの運行時間は季節や曜日で変わります。上る前に下りの最終便を確認してください。'
      },
      {
        en: 'It is much colder and windier at the summit than in the city.',
        ko: '정상은 시내보다 훨씬 춥고 바람이 강합니다.',
        zh: '山頂比市區冷得多，風也很大。',
        ja: '山頂は街なかよりかなり寒く、風も強いです。'
      }
    ],
    stays: [
      { name: { en: 'Sannomiya', ko: '산노미야', zh: '三宮', ja: '三宮' }, mins: 45, mode: 'cable', query: '三宮 ホテル' },
      { name: { en: 'Shin-Kobe', ko: '신고베', zh: '新神戶', ja: '新神戸' }, mins: 50, mode: 'cable', query: '新神戸駅 ホテル' }
    ],
    foods: [
      KOBE_BEEF,
      { name: { en: 'Nada sake', ko: '나다 사케', zh: '灘清酒', ja: '灘の酒' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Nada in Kobe is one of Japan\'s biggest sake-brewing areas.', ko: '고베의 나다는 일본 최대급 사케 양조 지역입니다.', zh: '神戶的灘是日本規模最大的釀酒地區之一。', ja: '神戸の灘は日本有数の酒どころ。' } }
    ],
    foodArea: '三宮'
  },
  {
    id: 'meriken',
    region: 'kinki',
    pref: HYOGO,
    kids: {
      level: 'ok',
      note: {
        en: 'Watch children near the edge of the quay.',
        ko: '부두 가장자리에서는 아이를 잘 지켜보세요.',
        zh: '在碼頭邊緣請注意孩子。',
        ja: '岸壁の近くでは子どもから目を離さないでください。'
      }
    },
    photo: {"file": "assets/photos/meriken.webp", "title": "Meriken Park at night", "author": "Kakidai", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Meriken_Park_at_night.jpg"},
    scene: 'port',
    lat: 34.683, lng: 135.189,
    kinds: ['sea', 'night'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: 20 },
    dest: 'メリケンパーク',
    official: { url: 'https://www.feel-kobe.jp/area-guide/meriken-harbor/', name: { en: 'Feel KOBE (Kobe Official Tourism Site)', ko: 'Feel KOBE (고베 공식 관광 사이트)', zh: 'Feel KOBE（神戶官方觀光網站）', ja: 'Feel KOBE 神戸公式観光サイト' } },
    name: { en: 'Kobe Port at Night', ko: '고베항의 밤', zh: '夜晚的神戶港', ja: '夜のメリケンパーク' },
    area: { en: 'Kobe · Waterfront', ko: '고베 · 항구', zh: '神戶・港區', ja: '神戸・ウォーターフロント' },
    summary: {
      en: 'The red Port Tower and harbor lights reflecting on the water, an easy walk from downtown.',
      ko: '붉은 포트 타워와 바다에 비치는 항구의 불빛. 시내에서 걸어서 갈 수 있습니다.',
      zh: '紅色的神戶港塔與倒映在海面的港灣燈光，從市中心步行即可抵達。',
      ja: '赤いポートタワーと、水面に映る港の灯り。街なかから歩いて行けます。'
    },
    bestText: {
      en: 'All year. Most beautiful in the blue hour just after sunset.',
      ko: '연중. 해가 진 직후의 블루 아워가 가장 아름답습니다.',
      zh: '全年皆可。日落後的藍調時刻最美。',
      ja: '通年。日没直後のブルーアワーがいちばんきれい。'
    },
    viewpoint: { en: 'Meriken Park', ko: '메리켄 파크', zh: '美利堅公園', ja: 'メリケンパーク' },
    warnings: [
      {
        en: 'Weekend evenings get crowded. Keep your belongings with you.',
        ko: '주말 저녁에는 붐빕니다. 소지품을 잘 챙기세요.',
        zh: '週末傍晚人潮眾多，請保管好隨身物品。',
        ja: '週末の夕方は混み合います。持ち物に気をつけましょう。'
      }
    ],
    stays: [
      { name: { en: 'Harborland', ko: '하버랜드', zh: '港灣樂園', ja: 'ハーバーランド' }, mins: 10, mode: 'walk', query: 'ハーバーランド ホテル' },
      { name: { en: 'Sannomiya', ko: '산노미야', zh: '三宮', ja: '三宮' }, mins: 20, mode: 'walk', query: '三宮 ホテル' }
    ],
    foods: [
      { name: { en: 'Nankinmachi pork buns', ko: '난킨마치 돼지고기 만두', zh: '南京町豬肉包', ja: '南京町の豚まん' }, months: ALL_MONTHS, desc: { en: 'Street food from Kobe\'s Chinatown, a short walk away. Contains pork.', ko: '걸어서 금방인 고베 차이나타운의 길거리 음식. 돼지고기가 들어 있습니다.', zh: '步行可達的神戶中華街小吃，內含豬肉。', ja: '歩いてすぐの南京町の食べ歩きグルメ。豚肉を使用。' } },
      { name: { en: 'Sobameshi', ko: '소바메시', zh: '炒麵飯', ja: 'そばめし' }, months: ALL_MONTHS, desc: { en: 'Kobe soul food: chopped noodles fried with rice.', ko: '잘게 썬 면과 밥을 함께 볶은 고베의 소울 푸드.', zh: '把切碎的麵和白飯一起炒的神戶家常美食。', ja: '刻んだ焼きそばとご飯を一緒に炒めた神戸のソウルフード。' } }
    ],
    foodArea: '元町 南京町'
  },
  {
    id: 'nunobiki',
    region: 'kinki',
    pref: HYOGO,
    kids: {
      level: 'caution',
      note: {
        en: 'Steep stone steps that get slippery after rain. Hold small children\'s hands.',
        ko: '가파른 돌계단이 있고 비 온 뒤에는 미끄럽습니다. 어린아이의 손을 잡아 주세요.',
        zh: '石階陡峭，雨後濕滑，請牽好年幼孩子的手。',
        ja: '急な石段があり、雨の後は滑りやすいです。小さな子どもとは手をつなぎましょう。'
      }
    },
    photo: {"file": "assets/photos/nunobiki.webp", "title": "Odaki, from the Nunobiki Falls", "author": "Laitr Keiows", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Odaki,_from_the_Nunobiki_Falls.jpg"},
    scene: 'falls',
    lat: 34.711, lng: 135.196,
    kinds: ['nature'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 600 },
    dest: '布引の滝 雄滝',
    official: { url: 'https://www.feel-kobe.jp/area-guide/kitano-shinkobe/', name: { en: 'Feel KOBE (Kobe Official Tourism Site)', ko: 'Feel KOBE (고베 공식 관광 사이트)', zh: 'Feel KOBE（神戶官方觀光網站）', ja: 'Feel KOBE 神戸公式観光サイト' } },
    name: { en: 'Nunobiki Falls', ko: '누노비키 폭포', zh: '布引瀑布', ja: '布引の滝' },
    area: { en: 'Kobe · Shin-Kobe', ko: '고베 · 신고베', zh: '神戶・新神戶', ja: '神戸・新神戸' },
    summary: {
      en: 'Waterfalls in the forest, a short uphill walk from the bullet-train station.',
      ko: '신칸센 역에서 오르막길을 조금 걸으면 나오는 숲속의 폭포.',
      zh: '從新幹線車站往上走一小段，就能看到森林中的瀑布。',
      ja: '新幹線の駅から少し坂を上るだけで出会える、森の中の滝。'
    },
    bestText: {
      en: 'All year. Fresh green in May, autumn leaves in late November.',
      ko: '연중. 5월에는 신록, 11월 하순에는 단풍.',
      zh: '全年皆可。5月新綠，11月下旬紅葉。',
      ja: '通年。5月は新緑、11月下旬は紅葉。'
    },
    viewpoint: { en: 'Ondaki (Male Falls)', ko: '온다키 (수폭포)', zh: '雄瀑', ja: '雄滝' },
    warnings: [
      {
        en: 'The path has stone steps and gets slippery after rain. Wear shoes with good grip.',
        ko: '돌계단이 있고 비가 온 뒤에는 미끄럽습니다. 미끄럽지 않은 신발을 신으세요.',
        zh: '步道有石階，雨後濕滑，請穿防滑的鞋子。',
        ja: '石段があり、雨の後は滑りやすいです。滑りにくい靴で行きましょう。'
      }
    ],
    stays: [
      { name: { en: 'Shin-Kobe', ko: '신고베', zh: '新神戶', ja: '新神戸' }, mins: 15, mode: 'walk', query: '新神戸駅 ホテル' },
      { name: { en: 'Sannomiya', ko: '산노미야', zh: '三宮', ja: '三宮' }, mins: 25, mode: 'train', query: '三宮 ホテル' }
    ],
    foods: [KOBE_SWEETS, KOBE_BEEF],
    foodArea: '新神戸'
  },
  {
    id: 'kitano',
    region: 'kinki',
    pref: HYOGO,
    kids: { level: 'ok' },
    photo: {"file": "assets/photos/kitano.webp", "title": "Weathercock House Kobe Kitano Ijinkan 風見鶏の館（旧トーマス住宅）", "author": "Manish Prabhune", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0", "page": "https://commons.wikimedia.org/wiki/File:Weathercock_House_Kobe_Kitano_Ijinkan_%E9%A2%A8%E8%A6%8B%E9%B6%8F%E3%81%AE%E9%A4%A8%EF%BC%88%E6%97%A7%E3%83%88%E3%83%BC%E3%83%9E%E3%82%B9%E4%BD%8F%E5%AE%85%EF%BC%89.jpg"},
    scene: 'ijinkan',
    lat: 34.701, lng: 135.190,
    kinds: ['history'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 600 },
    dest: '風見鶏の館',
    official: { url: 'https://www.feel-kobe.jp/area-guide/kitano-shinkobe/', name: { en: 'Feel KOBE (Kobe Official Tourism Site)', ko: 'Feel KOBE (고베 공식 관광 사이트)', zh: 'Feel KOBE（神戶官方觀光網站）', ja: 'Feel KOBE 神戸公式観光サイト' } },
    name: { en: 'Kitano Western Houses', ko: '기타노 이진칸 거리', zh: '北野異人館街', ja: '北野異人館街' },
    area: { en: 'Kobe · Kitano', ko: '고베 · 기타노', zh: '神戶・北野', ja: '神戸・北野' },
    summary: {
      en: 'Hillside lanes lined with houses built by foreign merchants after the port opened in 1868.',
      ko: '1868년 개항 이후 외국 상인들이 지은 저택이 늘어선 언덕길.',
      zh: '1868年開港後，外國商人建造的洋館林立的坡道街區。',
      ja: '1868年の開港後、外国人商人が建てた洋館が並ぶ坂の町。'
    },
    bestText: {
      en: 'All year. Mornings are quieter.',
      ko: '연중. 아침이 한적합니다.',
      zh: '全年皆可，早上較清靜。',
      ja: '通年。朝のほうが静か。'
    },
    viewpoint: { en: 'Weathercock House', ko: '풍향계의 집', zh: '風見雞館', ja: '風見鶏の館' },
    warnings: [
      {
        en: 'The streets are steep hills, and each house charges its own admission.',
        ko: '거리는 가파른 언덕이며, 저택마다 입장료가 따로 있습니다.',
        zh: '街道坡度很陡，各洋館需另外購票。',
        ja: '急な坂道が続き、洋館ごとに入館料がかかります。'
      }
    ],
    stays: [
      { name: { en: 'Shin-Kobe', ko: '신고베', zh: '新神戶', ja: '新神戸' }, mins: 10, mode: 'walk', query: '新神戸駅 ホテル' },
      { name: { en: 'Sannomiya', ko: '산노미야', zh: '三宮', ja: '三宮' }, mins: 15, mode: 'walk', query: '三宮 ホテル' }
    ],
    foods: [KOBE_SWEETS, KOBE_BEEF],
    foodArea: '北野 三宮'
  },
  {
    id: 'arima',
    region: 'kinki',
    pref: HYOGO,
    kids: {
      level: 'ok',
      note: {
        en: 'Lanes are narrow, steep and shared with cars. Some ryokan have rules for small children — check when booking.',
        ko: '골목이 좁고 가파르며 차도 다닙니다. 일부 료칸은 어린아이 관련 규정이 있으니 예약 시 확인하세요.',
        zh: '巷弄狹窄陡峭且有車輛通行。部分旅館對年幼兒童有規定，預訂時請確認。',
        ja: '路地は狭く坂が多く、車も通ります。小さな子どもの宿泊に条件がある旅館もあるので予約時に確認を。'
      }
    },
    photo: {"file": "assets/photos/arima.webp", "title": "Arima Onsen Yumotozaka01s3200", "author": "663highland", "license": "CC BY 2.5", "licenseUrl": "https://creativecommons.org/licenses/by/2.5", "page": "https://commons.wikimedia.org/wiki/File:Arima_Onsen_Yumotozaka01s3200.jpg"},
    scene: 'onsen',
    lat: 34.797, lng: 135.248,
    kinds: ['onsen', 'history'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: 20 },
    dest: '有馬温泉 金の湯',
    official: { url: 'https://www.arima-onsen.com/', name: { en: 'Arima Hot Springs Tourism Association', ko: '아리마 온천 관광협회', zh: '有馬溫泉觀光協會', ja: '有馬温泉観光協会' } },
    name: { en: 'Arima Onsen at Dusk', ko: '해질녘의 아리마 온천', zh: '黃昏的有馬溫泉', ja: '夕暮れの有馬温泉' },
    area: { en: 'Kobe · Arima', ko: '고베 · 아리마', zh: '神戶・有馬', ja: '神戸・有馬' },
    summary: {
      en: 'One of Japan\'s oldest hot springs, known for its rust-colored "gold" water and clear "silver" water.',
      ko: '일본에서 가장 오래된 온천 중 하나. 적갈색의 \'금천\'과 투명한 \'은천\'으로 유명합니다.',
      zh: '日本最古老的溫泉之一，以赤褐色的「金泉」與透明的「銀泉」聞名。',
      ja: '日本最古級の温泉。赤褐色の「金泉」と透明な「銀泉」で知られます。'
    },
    bestText: {
      en: 'All year. Autumn leaves in November.',
      ko: '연중. 11월에는 단풍.',
      zh: '全年皆可，11月有紅葉。',
      ja: '通年。11月は紅葉。'
    },
    viewpoint: { en: 'Around Kin-no-yu bathhouse', ko: '긴노유 주변', zh: '金之湯周邊', ja: '金の湯周辺' },
    warnings: [
      {
        en: 'The "gold" water is mineral-rich and hot. Take breaks and drink water.',
        ko: '금천은 미네랄이 풍부하고 뜨겁습니다. 쉬어 가며 물을 마시세요.',
        zh: '金泉礦物質豐富且溫度高，請適時休息並補充水分。',
        ja: '金泉は成分が濃く熱めです。休憩と水分補給を忘れずに。'
      }
    ],
    stays: [
      { name: { en: 'Arima Onsen (ryokan)', ko: '아리마 온천 (료칸)', zh: '有馬溫泉（旅館）', ja: '有馬温泉（旅館）' }, mins: 5, mode: 'walk', query: '有馬温泉 旅館' },
      { name: { en: 'Sannomiya', ko: '산노미야', zh: '三宮', ja: '三宮' }, mins: 35, mode: 'bus', query: '三宮 ホテル' }
    ],
    foods: [
      { name: { en: 'Tansan senbei', ko: '탄산 센베이', zh: '碳酸煎餅', ja: '炭酸せんべい' }, months: ALL_MONTHS, desc: { en: 'Thin, crisp crackers made with Arima\'s carbonated spring water.', ko: '아리마의 탄산 샘물로 만든 얇고 바삭한 과자.', zh: '使用有馬碳酸泉水製作的薄脆煎餅。', ja: '有馬の炭酸泉を使った薄くて軽いせんべい。' } },
      KOBE_BEEF
    ],
    foodArea: '有馬温泉'
  }
);

// ---------- 大阪・奈良 ----------
var OSAKA_PREF = { en: 'Osaka', ko: '오사카부', zh: '大阪府', ja: '大阪府' };
var NARA_PREF = { en: 'Nara', ko: '나라현', zh: '奈良縣', ja: '奈良県' };

SPOTS.push(
  {
    id: 'dotonbori-night',
    region: 'kinki',
    pref: OSAKA_PREF,
    kids: {
      level: 'ok',
      note: {
        en: 'The bridge and canal walkways get packed in the evening. Hold small children\'s hands and keep them away from the water\'s edge.',
        ko: '저녁에는 다리와 운하 산책로가 매우 붐빕니다. 어린아이의 손을 잡고 물가에서 떨어지게 하세요.',
        zh: '傍晚時橋上和運河步道非常擁擠，請牽好年幼孩子的手，並遠離水邊。',
        ja: '夕方以降は橋や川沿いの遊歩道がとても混み合います。小さな子どもとは手をつなぎ、水辺から離れて歩きましょう。'
      }
    },
    photo: {"file": "assets/photos/dotonbori-night.webp", "title": "Glico Man Neon Sign and Ebisubashi Bridge at night", "author": "そらみみ", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Glico_Man_Neon_Sign_and_Ebisubashi_Bridge_at_night.jpg"},
    scene: 'night',
    lat: 34.669, lng: 135.501,
    kinds: ['night'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: 30 },
    dest: '戎橋',
    official: { url: 'https://www.dotonbori.or.jp/ja/', name: { en: 'Dotonbori Shopping Street Association', ko: '도톤보리 상점회', zh: '道頓堀商店會', ja: '道頓堀商店会' } },
    name: { en: 'Dotonbori Neon at Night', ko: '밤의 도톤보리 네온', zh: '夜晚的道頓堀霓虹', ja: '夜の道頓堀のネオン' },
    area: { en: 'Osaka · Namba', ko: '오사카 · 난바', zh: '大阪・難波', ja: '大阪・なんば' },
    summary: {
      en: 'Giant neon signs, including the famous Glico running man, glow over the Dotonbori canal. Ebisubashi Bridge is the classic place to take it all in.',
      ko: '유명한 글리코 러닝맨을 비롯한 거대한 네온사인이 도톤보리 운하 위로 빛납니다. 에비스바시 다리에서 보는 풍경이 대표적입니다.',
      zh: '以著名的固力果跑跑人為首的巨大霓虹招牌，在道頓堀運河上閃耀。戎橋是欣賞這片景色的經典地點。',
      ja: '有名なグリコの看板をはじめ、巨大なネオンが道頓堀川を照らします。戎橋からの眺めが定番です。'
    },
    bestText: {
      en: 'All year. Come just after sunset, when the sky is still deep blue behind the lights.',
      ko: '연중. 하늘이 아직 짙은 파란색일 때인 해 질 직후가 좋습니다.',
      zh: '全年皆可。日落後不久，天空仍是深藍色時最美。',
      ja: '通年。空がまだ青く残る日没直後がおすすめ。'
    },
    viewpoint: { en: 'Ebisubashi Bridge', ko: '에비스바시 다리', zh: '戎橋', ja: '戎橋' },
    warnings: [
      {
        en: 'Ebisubashi is one of Osaka\'s busiest spots at night. Watch your bag and phone, and don\'t block the bridge while taking photos.',
        ko: '에비스바시는 밤에 오사카에서 가장 붐비는 곳 중 하나입니다. 가방과 휴대폰을 조심하고, 사진을 찍을 때 다리 통행을 막지 마세요.',
        zh: '戎橋是大阪夜晚最熱鬧的地方之一。請注意包包和手機，拍照時不要擋住橋上的通行。',
        ja: '戎橋は夜の大阪でも特に混雑する場所です。荷物やスマートフォンに注意し、撮影で橋の通行をふさがないようにしましょう。'
      },
      {
        en: 'Never jump into the canal — it is dangerous and not allowed.',
        ko: '운하에 절대 뛰어들지 마세요. 위험하며 금지되어 있습니다.',
        zh: '絕對不要跳進運河，既危險也被禁止。',
        ja: '川への飛び込みは危険で、禁止されています。'
      }
    ],
    stays: [
      { name: { en: 'Namba', ko: '난바', zh: '難波', ja: 'なんば' }, mins: 5, mode: 'walk', query: 'なんば ホテル' },
      { name: { en: 'Shinsaibashi', ko: '신사이바시', zh: '心齋橋', ja: '心斎橋' }, mins: 10, mode: 'walk', query: '心斎橋 ホテル' },
      { name: { en: 'Umeda / Osaka Station', ko: '우메다 / 오사카역', zh: '梅田／大阪站', ja: '梅田・大阪駅' }, mins: 15, mode: 'train', query: '梅田 ホテル' }
    ],
    foods: [
      { name: { en: 'Takoyaki', ko: '다코야키', zh: '章魚燒', ja: 'たこ焼き' }, months: ALL_MONTHS, desc: { en: 'Batter balls with octopus, cooked in special pans — Osaka\'s best-known street food. Very hot inside!', ko: '문어를 넣어 전용 틀에 구운 동그란 반죽. 오사카의 대표 길거리 음식이며 속이 아주 뜨겁습니다.', zh: '放入章魚、用專用烤盤烤成的麵糊球，是大阪最具代表性的小吃。裡面非常燙！', ja: 'タコを入れて専用の鉄板で焼く大阪名物。中はとても熱いので気をつけて。' } },
      { name: { en: 'Kushikatsu', ko: '구시카쓰', zh: '炸串', ja: '串カツ' }, months: ALL_MONTHS, desc: { en: 'Deep-fried skewers of meat and vegetables. In shared sauce pots, dip only once.', ko: '고기와 채소를 꼬치에 꿰어 튀긴 요리. 공용 소스 통에는 한 번만 찍으세요.', zh: '把肉和蔬菜串起來油炸的料理。共用的醬汁只能沾一次。', ja: '肉や野菜を串に刺して揚げた料理。共用のソースは「二度づけ禁止」。' } }
    ],
    foodArea: '道頓堀'
  },
  {
    id: 'yoshino-sakura',
    region: 'kinki',
    pref: NARA_PREF,
    kids: {
      level: 'caution',
      note: {
        en: 'The village road climbs steeply for several kilometers, and strollers are hard to use. Small children may need to be carried on the upper slopes.',
        ko: '마을 길이 몇 킬로미터에 걸쳐 가파르게 이어져 유모차는 쓰기 어렵습니다. 위쪽 비탈에서는 어린아이를 안아야 할 수도 있습니다.',
        zh: '村中道路連續數公里陡坡，嬰兒車不好推。到了上方的山坡，年幼孩子可能需要抱著走。',
        ja: '集落の道は数キロにわたって急な上り坂が続き、ベビーカーは使いにくいです。上の方では小さな子どもを抱っこする場面もあります。'
      }
    },
    photo: {"file": "assets/photos/yoshino-sakura.webp", "title": "吉野山 上千本からの眺め 2013.4.09 - panoramio", "author": "Nankou Oronain (as365n2)", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:%E5%90%89%E9%87%8E%E5%B1%B1_%E4%B8%8A%E5%8D%83%E6%9C%AC%E3%81%8B%E3%82%89%E3%81%AE%E7%9C%BA%E3%82%81_2013.4.09_-_panoramio.jpg"},
    scene: 'grass',
    lat: 34.356, lng: 135.869,
    kinds: ['flowers', 'history'],
    time: 'day',
    best: [4],
    timing: { ref: 'fixed', at: 600 },
    dest: '吉野山 花矢倉展望台',
    official: { url: 'https://yoshinoyama-kankou.com/sakura/', name: { en: 'Yoshinoyama Tourism Association', ko: '요시노야마 관광협회', zh: '吉野山觀光協會', ja: '吉野山観光協会' } },
    name: { en: 'Cherry Blossoms of Mt. Yoshino', ko: '요시노산의 벚꽃', zh: '吉野山的千本櫻', ja: '吉野山の千本桜' },
    area: { en: 'Yoshino', ko: '요시노초', zh: '吉野町', ja: '吉野町' },
    summary: {
      en: 'Tens of thousands of cherry trees cover a sacred mountain that is part of a World Heritage site. From Hanayagura you look down over the blossoms to Kinpusen-ji temple.',
      ko: '세계유산의 일부인 신성한 산을 수만 그루의 벚나무가 뒤덮습니다. 하나야구라에서는 벚꽃 너머로 긴푸센지 절이 내려다보입니다.',
      zh: '數萬棵櫻花樹覆蓋這座列入世界遺產的靈山。從花矢倉可以越過花海俯瞰金峯山寺。',
      ja: '世界遺産の霊山を、数万本の桜が埋めつくします。花矢倉からは、桜越しに金峯山寺の蔵王堂を見下ろせます。'
    },
    bestText: {
      en: 'Usually early to late April. The bloom moves uphill from Shimo-senbon to Naka-, Kami- and Oku-senbon over about two weeks.',
      ko: '보통 4월 초~하순. 시모센본에서 나카·가미·오쿠센본으로 약 2주에 걸쳐 산 위로 피어 올라갑니다.',
      zh: '通常在4月上旬～下旬。花期從下千本往中千本、上千本、奧千本，約兩週間逐漸往山上推移。',
      ja: '例年4月上旬〜下旬。下千本から中千本・上千本・奥千本へと、約2週間かけて山を上るように咲き進みます。'
    },
    viewpoint: { en: 'Hanayagura Observatory (Kami-senbon)', ko: '하나야구라 전망대 (가미센본)', zh: '花矢倉展望台（上千本）', ja: '花矢倉展望台（上千本）' },
    warnings: [
      {
        en: 'Bloom dates change every year. Check the official cherry blossom report before you go.',
        ko: '개화 시기는 해마다 다릅니다. 출발 전에 공식 벚꽃 정보를 확인하세요.',
        zh: '每年花期都不同，出發前請查看官方的櫻花資訊。',
        ja: '開花時期は毎年変わります。出かける前に公式の桜情報を確認してください。'
      },
      {
        en: 'In peak season, private cars are restricted and the mountain is very crowded. Come by train and shuttle bus, and allow about an hour uphill on foot to Hanayagura.',
        ko: '절정기에는 일반 차량 통행이 제한되고 매우 붐빕니다. 열차와 셔틀버스를 이용하고, 하나야구라까지는 오르막을 1시간 정도 걷는다고 생각하세요.',
        zh: '旺季期間一般車輛會受到交通管制，而且非常擁擠。請搭電車和接駁巴士前往，到花矢倉需步行上坡約1小時。',
        ja: '見ごろの時期は一般車の交通規制があり、たいへん混雑します。電車とシャトルバスを使い、花矢倉までは上り坂を1時間ほど歩くつもりで。'
      }
    ],
    stays: [
      { name: { en: 'Yoshinoyama (ryokan / temple lodging)', ko: '요시노야마 (료칸 / 슈쿠보)', zh: '吉野山（旅館／宿坊）', ja: '吉野山（旅館・宿坊）' }, mins: 30, mode: 'walk', query: '吉野山 旅館' },
      { name: { en: 'Kashihara (Kashiharajingu-mae Sta.)', ko: '가시하라 (가시하라진구마에역)', zh: '橿原（橿原神宮前站）', ja: '橿原（橿原神宮前駅）' }, mins: 75, mode: 'train', query: '橿原神宮前 ホテル' },
      { name: { en: 'Osaka Abeno / Tennoji', ko: '오사카 아베노 / 덴노지', zh: '大阪阿倍野／天王寺', ja: '大阪・阿倍野／天王寺' }, mins: 120, mode: 'train', query: '天王寺 ホテル' }
    ],
    foods: [
      { name: { en: 'Kakinoha-zushi', ko: '가키노하즈시', zh: '柿葉壽司', ja: '柿の葉寿司' }, months: ALL_MONTHS, desc: { en: 'Bite-size pressed sushi with mackerel or salmon, wrapped in persimmon leaves — a Nara specialty. Don\'t eat the leaf.', ko: '고등어나 연어를 올린 한입 크기 누름초밥을 감잎으로 싼 나라의 명물. 잎은 먹지 않습니다.', zh: '以鯖魚或鮭魚製成的一口大小押壽司，用柿葉包起來，是奈良名產。葉子不要吃。', ja: 'サバやサケの一口大の押し寿司を柿の葉で包んだ奈良名物。葉は食べずにはがします。' } },
      { name: { en: 'Yoshino kuzu sweets', ko: '요시노 구즈 디저트', zh: '吉野葛甜點', ja: '吉野葛の菓子' }, months: ALL_MONTHS, desc: { en: 'Smooth, jelly-like kuzumochi and kuzukiri made from the famous kudzu starch of Yoshino.', ko: '요시노의 유명한 칡 전분으로 만든 매끄러운 구즈모치와 구즈키리.', zh: '用吉野著名的葛粉製成、口感滑順的葛餅和葛切。', ja: '吉野名産の葛粉で作る、つるりとした葛餅や葛切り。' } }
    ],
    foodArea: '吉野山'
  }
);