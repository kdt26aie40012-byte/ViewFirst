// 中国地方の景色（広島・鳥取・山口）
var CHUGOKU_HIROSHIMA = { en: 'Hiroshima', ko: '히로시마현', zh: '廣島縣', ja: '広島県' };
var CHUGOKU_TOTTORI = { en: 'Tottori', ko: '돗토리현', zh: '鳥取縣', ja: '鳥取県' };
var CHUGOKU_YAMAGUCHI = { en: 'Yamaguchi', ko: '야마구치현', zh: '山口縣', ja: '山口県' };
var CHUGOKU_MATSUBA_CRAB = { name: { en: 'Matsuba snow crab', ko: '마쓰바 대게', zh: '松葉蟹', ja: '松葉ガニ' }, months: [11, 12, 1, 2, 3], desc: { en: 'Tottori is one of Japan\'s top ports for winter snow crab.', ko: '돗토리는 겨울 대게의 일본 대표 산지입니다.', zh: '鳥取是日本冬季松葉蟹的代表產地之一。', ja: '鳥取は冬のズワイガニの一大産地。' } };

SPOTS.push(
  {
    id: 'itsukushima',
    region: 'chugoku',
    pref: CHUGOKU_HIROSHIMA,
    kids: {
      level: 'ok',
      note: {
        en: 'Wild deer roam the island and may snatch food or paper. Keep snacks out of sight, and watch children on the wet sand at low tide.',
        ko: '섬에는 사슴이 자유롭게 다니며 음식이나 종이를 낚아채기도 합니다. 간식은 보이지 않게 넣어 두고, 썰물 때 젖은 모래사장에서는 아이를 잘 지켜보세요.',
        zh: '島上有野鹿自由走動，可能會搶食物或紙張。零食請收好，退潮時在濕滑的沙灘上請看好孩子。',
        ja: '島には野生の鹿がいて、食べ物や紙を取ろうとします。おやつはしまっておき、干潮時のぬれた砂浜では子どもから目を離さないでください。'
      }
    },
    photo: {"file": "assets/photos/itsukushima.webp", "title": "Itsukushima-jinja torii at sunset, Miyajima, Japan, 20240816 1829 4161", "author": "Jakub Hałun", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0", "page": "https://commons.wikimedia.org/wiki/File:Itsukushima-jinja_torii_at_sunset,_Miyajima,_Japan,_20240816_1829_4161.jpg"},
    scene: 'sea',
    lat: 34.2973, lng: 132.3181,
    kinds: ['sea', 'history'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: -30 },
    dest: '厳島神社 大鳥居',
    official: { url: 'https://www.itsukushimajinja.jp/', name: { en: 'Itsukushima Shrine', ko: '이쓰쿠시마 신사', zh: '嚴島神社', ja: '嚴島神社' } },
    name: { en: 'The Floating Torii of Itsukushima', ko: '바다 위에 선 이쓰쿠시마 신사의 도리이', zh: '嚴島神社的海上大鳥居', ja: '海に浮かぶ厳島神社の大鳥居' },
    area: { en: 'Hatsukaichi · Miyajima', ko: '하쓰카이치 · 미야지마', zh: '廿日市・宮島', ja: '廿日市市・宮島' },
    summary: {
      en: 'A vermilion gate standing in the sea in front of a World Heritage shrine. At high tide it seems to float; at sunset it turns into a silhouette.',
      ko: '세계유산 신사 앞바다에 선 주홍빛 도리이. 밀물 때는 바다에 떠 있는 듯하고, 해질녘에는 실루엣으로 떠오릅니다.',
      zh: '矗立在世界遺產神社前方海中的朱紅大鳥居。漲潮時彷彿漂浮在海上，日落時化為剪影。',
      ja: '世界遺産の社殿の沖に立つ朱色の大鳥居。満潮時は海に浮かぶように見え、夕暮れにはシルエットが映えます。'
    },
    bestText: {
      en: 'All year. Come when high tide falls near sunset; at low tide you can walk out to the gate instead.',
      ko: '연중. 밀물과 일몰이 겹치는 날이 가장 좋습니다. 썰물 때는 도리이 앞까지 걸어갈 수 있습니다.',
      zh: '全年皆可。漲潮與日落時間相近的日子最美；退潮時則可走到鳥居腳下。',
      ja: '通年。満潮と日没が重なる日がおすすめ。干潮時は鳥居の足元まで歩いて行けます。'
    },
    viewpoint: { en: 'Shore in front of the shrine', ko: '신사 앞 해변', zh: '神社前的海岸', ja: '厳島神社前の浜' },
    warnings: [
      {
        en: 'Whether the gate stands in water or on sand depends on the tide. Check the tide table for your date before you go.',
        ko: '도리이가 물 위에 서 있을지 모래 위에 서 있을지는 조수에 따라 달라집니다. 출발 전 방문일의 조석표를 확인하세요.',
        zh: '鳥居是立在水中還是沙灘上，取決於潮汐。出發前請確認當天的潮汐表。',
        ja: '鳥居が海の中に立つか砂の上に立つかは潮の満ち引きしだいです。訪れる日の潮見表を確認してください。'
      },
      {
        en: 'If you stay on the mainland, check the last ferry back before staying for the evening.',
        ko: '숙소가 본토 쪽이라면 저녁까지 머물기 전에 돌아가는 마지막 페리 시간을 확인하세요.',
        zh: '若住在對岸本土，傍晚停留前請先確認回程的末班渡輪。',
        ja: '対岸に泊まる場合は、夕方まで残る前に帰りのフェリーの最終便を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Miyajima (ryokan)', ko: '미야지마 (료칸)', zh: '宮島（旅館）', ja: '宮島（旅館）' }, mins: 10, mode: 'walk', query: '宮島 旅館' },
      { name: { en: 'Miyajimaguchi', ko: '미야지마구치', zh: '宮島口', ja: '宮島口' }, mins: 25, mode: 'train', query: '宮島口 ホテル' },
      { name: { en: 'Hiroshima city', ko: '히로시마 시내', zh: '廣島市區', ja: '広島市内' }, mins: 60, mode: 'train', query: '広島駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Hiroshima oysters', ko: '히로시마 굴', zh: '廣島牡蠣', ja: '広島かき' }, months: [11, 12, 1, 2, 3], desc: { en: 'Grilled on the street in Miyajima — Hiroshima grows more oysters than anywhere else in Japan.', ko: '미야지마 거리에서 구워 파는 굴. 히로시마는 일본 최대의 굴 산지입니다.', zh: '宮島街頭現烤的牡蠣。廣島是日本產量最多的牡蠣產地。', ja: '宮島の店先で焼きがきを。広島は日本一のかきの産地。' } },
      { name: { en: 'Anago-meshi', ko: '아나고메시', zh: '星鰻飯', ja: 'あなごめし' }, months: ALL_MONTHS, desc: { en: 'Grilled conger eel over rice, a Miyajima classic.', ko: '구운 붕장어를 밥 위에 올린 미야지마의 명물.', zh: '烤星鰻鋪在白飯上，宮島的經典美食。', ja: '焼いた穴子をご飯にのせた宮島名物。' } },
      { name: { en: 'Momiji manju', ko: '모미지 만주', zh: '紅葉饅頭', ja: 'もみじ饅頭' }, months: ALL_MONTHS, desc: { en: 'Maple-leaf-shaped cakes, usually filled with sweet bean paste.', ko: '단풍잎 모양의 과자. 주로 팥소가 들어 있습니다.', zh: '楓葉造型的小蛋糕，多半包著紅豆餡。', ja: 'もみじの形の焼き菓子。定番はこしあん。' } }
    ],
    foodArea: '宮島 表参道商店街'
  },
  {
    id: 'tottori-dunes',
    region: 'chugoku',
    pref: CHUGOKU_TOTTORI,
    kids: {
      level: 'caution',
      note: {
        en: 'The sand gets very hot on summer days and the big ridge is a tiring climb. Bring water and hats, and head back before it gets dark.',
        ko: '여름에는 모래가 매우 뜨거워지고, 큰 모래 언덕은 오르기 힘듭니다. 물과 모자를 챙기고 어두워지기 전에 돌아오세요.',
        zh: '夏天沙子會變得非常燙，大沙丘爬起來也很吃力。請帶水和帽子，並在天黑前返回。',
        ja: '夏は砂がとても熱くなり、大きな砂の丘を登るのは大変です。水と帽子を用意し、暗くなる前に戻りましょう。'
      }
    },
    photo: {"file": "assets/photos/tottori-dunes.webp", "title": "Tottori Sunset at the Tottori Sand Dunes 1", "author": "Zairon", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0", "page": "https://commons.wikimedia.org/wiki/File:Tottori_Sunset_at_the_Tottori_Sand_Dunes_1.jpg"},
    scene: 'grass',
    lat: 35.5413, lng: 134.2277,
    kinds: ['sea', 'nature'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: -40 },
    dest: '鳥取砂丘',
    official: { url: 'https://www.pref.tottori.lg.jp/item/1147432.htm', name: { en: 'Tottori Prefecture Sand Dunes Office', ko: '돗토리현 사구사무소', zh: '鳥取縣砂丘事務所', ja: '鳥取県 砂丘事務所' } },
    name: { en: 'Tottori Sand Dunes at Sunset', ko: '석양의 돗토리 사구', zh: '夕陽下的鳥取砂丘', ja: '夕暮れの鳥取砂丘' },
    area: { en: 'Tottori', ko: '돗토리시', zh: '鳥取市', ja: '鳥取市' },
    summary: {
      en: 'Rolling dunes beside the Sea of Japan. In the last hour of light, wind ripples and long shadows turn the sand gold.',
      ko: '동해를 따라 펼쳐진 거대한 모래 언덕. 해 지기 전 한 시간, 바람이 그린 물결무늬와 긴 그림자가 모래를 금빛으로 물들입니다.',
      zh: '綿延在日本海畔的大沙丘。日落前一小時，風紋與長長的影子把沙丘染成金黃。',
      ja: '日本海沿いに広がる大きな砂丘。日没前の1時間、風紋と長い影が砂を金色に染めます。'
    },
    bestText: {
      en: 'All year. Spring and autumn are the most comfortable; winter can bring snow on the sand.',
      ko: '연중. 봄과 가을이 가장 쾌적하며, 겨울에는 모래 위에 눈이 쌓이기도 합니다.',
      zh: '全年皆可。春秋最舒適，冬季沙丘上偶爾會積雪。',
      ja: '通年。春と秋が歩きやすく、冬は砂丘に雪が積もることも。'
    },
    viewpoint: { en: 'Uma-no-se ridge', ko: '우마노세 (말등 언덕)', zh: '馬之背', ja: '馬の背' },
    warnings: [
      {
        en: 'There is no shade on the dunes. In summer, avoid midday and bring plenty of water.',
        ko: '사구에는 그늘이 없습니다. 여름에는 한낮을 피하고 물을 넉넉히 챙기세요.',
        zh: '沙丘上沒有遮蔭。夏季請避開正午，並攜帶充足的飲水。',
        ja: '砂丘には日陰がありません。夏は日中を避け、水を多めに持って行きましょう。'
      },
      {
        en: 'Buses back to Tottori Station thin out in the evening. Check the last bus before staying for sunset.',
        ko: '돗토리역으로 돌아가는 버스는 저녁에 줄어듭니다. 일몰까지 머물기 전에 막차 시간을 확인하세요.',
        zh: '返回鳥取站的公車傍晚班次較少，留下來看日落前請先確認末班車。',
        ja: '鳥取駅へ戻るバスは夕方以降少なくなります。夕日まで残る前に最終バスを確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Tottori Station area', ko: '돗토리역 주변', zh: '鳥取站周邊', ja: '鳥取駅周辺' }, mins: 20, mode: 'bus', query: '鳥取駅 ホテル' },
      { name: { en: 'Iwai Onsen', ko: '이와이 온천', zh: '岩井溫泉', ja: '岩井温泉' }, mins: 30, mode: 'taxi', query: '岩井温泉 旅館' }
    ],
    foods: [
      CHUGOKU_MATSUBA_CRAB,
      { name: { en: 'Tottori rakkyo', ko: '돗토리 락교', zh: '鳥取蕗蕎', ja: '鳥取らっきょう' }, months: ALL_MONTHS, desc: { en: 'Crunchy pickled scallions grown in the sandy fields near the dunes.', ko: '사구 근처 모래밭에서 기른 아삭한 락교 절임.', zh: '在砂丘附近沙地種植、口感爽脆的醃蕗蕎。', ja: '砂丘近くの砂地で育つ、シャキッとした食感のらっきょう漬け。' } },
      { name: { en: 'Nijisseiki pear', ko: '니짓세이키 배', zh: '二十世紀梨', ja: '二十世紀梨' }, months: [8, 9], desc: { en: 'A juicy, crisp green pear that Tottori is famous for.', ko: '돗토리를 대표하는 아삭하고 즙이 많은 청배.', zh: '鳥取最具代表性的清脆多汁青梨。', ja: 'みずみずしくシャリッとした鳥取を代表する青梨。' } }
    ],
    foodArea: '鳥取駅'
  },
  {
    id: 'motonosumi',
    region: 'chugoku',
    pref: CHUGOKU_YAMAGUCHI,
    kids: {
      level: 'caution',
      note: {
        en: 'The rocky headland has edges without fences and big waves below. Hold small children\'s hands.',
        ko: '바위 곶에는 울타리 없는 가장자리가 있고 아래로 큰 파도가 칩니다. 어린아이의 손을 꼭 잡아 주세요.',
        zh: '岩岸海角有些地方沒有柵欄，下方浪很大，請牽好年幼孩子的手。',
        ja: '岩場の岬には柵のない場所があり、下は荒波です。小さな子どもとは手をつなぎましょう。'
      }
    },
    photo: {"file": "assets/photos/motonosumi.webp", "title": "Motonosumi-jinja 20190322", "author": "Suicasmo", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Motonosumi-jinja_20190322.jpg"},
    scene: 'sea',
    lat: 34.4195, lng: 131.0627,
    kinds: ['sea', 'history'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 600 },
    dest: '元乃隅神社',
    official: { url: 'https://yamaguchi-tourism.jp/spot/detail_17060.html', name: { en: 'Oidemase Yamaguchi (Yamaguchi Tourism Federation)', ko: '오이데마세 야마구치 (야마구치현 관광연맹)', zh: '歡迎來山口（山口縣觀光聯盟）', ja: 'おいでませ山口へ（山口県観光連盟）' } },
    name: { en: 'Red Torii of Motonosumi Shrine', ko: '모토노스미 신사의 붉은 도리이', zh: '元乃隅神社的紅色鳥居', ja: '元乃隅神社の赤い鳥居' },
    area: { en: 'Nagato', ko: '나가토시', zh: '長門市', ja: '長門市' },
    summary: {
      en: 'More than a hundred red torii gates wind down a green cliff toward the deep-blue Sea of Japan.',
      ko: '100개가 넘는 붉은 도리이가 푸른 절벽을 따라 짙푸른 동해까지 굽이굽이 이어집니다.',
      zh: '一百多座紅色鳥居沿著翠綠的山崖蜿蜒而下，一路延伸到湛藍的日本海。',
      ja: '100基を超える赤い鳥居が、緑の崖を縫って紺碧の日本海へと続きます。'
    },
    bestText: {
      en: 'All year. Sunny days bring out the contrast of red, green and blue.',
      ko: '연중. 맑은 날에 빨강·초록·파랑의 대비가 가장 선명합니다.',
      zh: '全年皆可。晴天時紅、綠、藍三色的對比最鮮明。',
      ja: '通年。晴れた日は赤・緑・青のコントラストが際立ちます。'
    },
    viewpoint: { en: 'Slope above the torii tunnel', ko: '도리이 행렬 위쪽 언덕', zh: '鳥居隧道上方的斜坡', ja: '鳥居の列を見下ろす高台' },
    warnings: [
      {
        en: 'There is almost no public transport. Plan a rental car or taxi both ways.',
        ko: '대중교통이 거의 없습니다. 왕복 렌터카나 택시를 준비하세요.',
        zh: '幾乎沒有大眾運輸，來回請安排租車或計程車。',
        ja: '公共交通はほぼありません。往復のレンタカーかタクシーを手配してください。'
      },
      {
        en: 'The coast is exposed to strong wind and high waves, especially in winter. Stay back from the rock edges.',
        ko: '해안은 특히 겨울에 강풍과 높은 파도에 그대로 노출됩니다. 바위 가장자리에서 떨어져 있으세요.',
        zh: '這段海岸常有強風大浪，冬季尤甚。請遠離岩石邊緣。',
        ja: '海岸は特に冬、強風と高波にさらされます。岩場の縁には近づかないでください。'
      }
    ],
    stays: [
      { name: { en: 'Nagato city (near JR Nagatoshi Sta.)', ko: '나가토 시내 (JR 나가토시역 주변)', zh: '長門市區（JR長門市站周邊）', ja: '長門市（JR長門市駅周辺）' }, mins: 30, mode: 'taxi', query: '長門市駅 ホテル' },
      { name: { en: 'Nagato Yumoto Onsen', ko: '나가토 유모토 온천', zh: '長門湯本溫泉', ja: '長門湯本温泉' }, mins: 50, mode: 'taxi', query: '長門湯本温泉 旅館' }
    ],
    foods: [
      { name: { en: 'Nagato yakitori', ko: '나가토 야키토리', zh: '長門烤雞串', ja: '長門やきとり' }, months: ALL_MONTHS, desc: { en: 'Nagato is known for its yakitori, made with locally raised chicken.', ko: '나가토는 지역에서 기른 닭으로 만드는 야키토리로 유명합니다.', zh: '長門以使用在地雞肉的烤雞串聞名。', ja: '地元の鶏を使った焼き鳥で知られる町。' } },
      { name: { en: 'Fugu (pufferfish)', ko: '복어 (후구)', zh: '河豚', ja: 'ふく（ふぐ）' }, months: [10, 11, 12, 1, 2, 3], desc: { en: 'Yamaguchi\'s winter delicacy — locals call it "fuku", meaning good luck.', ko: '야마구치의 겨울 별미. 현지에서는 \'복\'을 뜻하는 \'후쿠\'라고 부릅니다.', zh: '山口的冬季美味，當地人稱為「fuku」，與「福」同音。', ja: '山口の冬の味覚。「福」に通じる「ふく」と呼ばれます。' } }
    ],
    foodArea: '長門市'
  }
);

// 追加：岡山・島根・山口
var CHUGOKU_OKAYAMA = { en: 'Okayama', ko: '오카야마현', zh: '岡山縣', ja: '岡山県' };
var CHUGOKU_SHIMANE = { en: 'Shimane', ko: '시마네현', zh: '島根縣', ja: '島根県' };
var CHUGOKU_WHITE_PEACH = { name: { en: 'Okayama white peach', ko: '오카야마 백도', zh: '岡山白桃', ja: '岡山白桃' }, months: [7, 8], desc: { en: 'Pale, very juicy summer peaches — Okayama\'s signature fruit.', ko: '하얗고 과즙이 풍부한 여름 복숭아. 오카야마를 대표하는 과일입니다.', zh: '果肉白皙、汁多味甜的夏季水蜜桃，岡山的招牌水果。', ja: '白く果汁たっぷりの夏の桃。岡山を代表する果物です。' } };
var CHUGOKU_KIBI_DANGO = { name: { en: 'Kibi dango', ko: '기비당고', zh: '吉備糰子', ja: 'きびだんご' }, months: ALL_MONTHS, desc: { en: 'Soft little rice-flour sweets, the snack from the Momotaro folk tale.', ko: '모모타로 옛이야기에 나오는 말랑한 경단 과자.', zh: '軟糯的小糰子，桃太郎故事裡的點心。', ja: '桃太郎の昔話でおなじみの、やわらかな餅菓子。' } };
var CHUGOKU_BARAZUSHI = { name: { en: 'Okayama bara-zushi', ko: '오카야마 바라즈시', zh: '岡山散壽司', ja: '岡山ばら寿司' }, months: ALL_MONTHS, desc: { en: 'Festive vinegared rice scattered with seafood and seasonal vegetables.', ko: '초밥 위에 해산물과 제철 채소를 듬뿍 올린 축제 음식.', zh: '醋飯上鋪滿海鮮與當季蔬菜的喜慶料理。', ja: '酢飯に魚介や季節の野菜をたっぷり散らした祝いの寿司。' } };
var CHUGOKU_IZUMO_SOBA = { name: { en: 'Izumo soba', ko: '이즈모 소바', zh: '出雲蕎麥麵', ja: '出雲そば' }, months: ALL_MONTHS, desc: { en: 'Dark, fragrant buckwheat noodles, often served cold in stacked round lacquer dishes (warigo).', ko: '향이 진한 검은빛 메밀국수. 둥근 칠기 그릇을 겹쳐 차갑게 내는 \'와리고\' 스타일이 유명합니다.', zh: '色深香濃的蕎麥麵，常以層層疊起的圓形漆器（割子）盛裝冷食。', ja: '香り高い黒っぽいそば。丸い漆器を重ねた冷たい「割子そば」が定番。' } };
var CHUGOKU_SHIJIMI = { name: { en: 'Lake Shinji shijimi clams', ko: '신지호 재첩', zh: '宍道湖蜆', ja: '宍道湖しじみ' }, months: ALL_MONTHS, desc: { en: 'Small clams from nearby Lake Shinji, best in a simple miso soup.', ko: '가까운 신지호에서 나는 작은 재첩. 담백한 된장국으로 즐겨 보세요.', zh: '產自附近宍道湖的小蜆，煮成味噌湯最對味。', ja: '近くの宍道湖でとれる小粒のしじみ。シンプルなみそ汁で。' } };

SPOTS.push(
  {
    id: 'kurashiki',
    region: 'chugoku',
    pref: CHUGOKU_OKAYAMA,
    kids: {
      level: 'caution',
      note: {
        en: 'The canal has low stone edges and no fence. Hold small children\'s hands along the water and on the boat.',
        ko: '운하 가장자리는 낮은 돌담뿐이고 울타리가 없습니다. 물가와 배 위에서는 어린아이의 손을 꼭 잡아 주세요.',
        zh: '運河邊只有低矮的石岸，沒有柵欄。沿岸行走或搭船時，請牽好年幼孩子的手。',
        ja: '運河の岸は低い石積みで柵がありません。水辺や舟の上では小さな子どもと手をつないでください。'
      }
    },
    photo: {"file": "assets/photos/kurashiki.webp", "title": "Kurashiki Bikan historical quarter 20190324", "author": "Suicasmo", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Kurashiki_Bikan_historical_quarter_20190324.jpg"},
    scene: 'town',
    lat: 34.596, lng: 133.772,
    kinds: ['history'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 540 },
    dest: '倉敷美観地区',
    official: { url: 'https://www.kurashiki-tabi.jp/', name: { en: 'Kurashiki Tourism Web (Kurashiki Convention & Visitors Bureau)', ko: '구라시키 관광 WEB (구라시키 관광컨벤션뷰로)', zh: '倉敷觀光WEB（倉敷觀光會議局）', ja: '倉敷観光WEB（倉敷観光コンベンションビューロー）' } },
    name: { en: 'Kurashiki Canal Quarter', ko: '구라시키 미관지구의 운하', zh: '倉敷美觀地區的運河', ja: '倉敷美観地区の運河' },
    area: { en: 'Kurashiki', ko: '구라시키시', zh: '倉敷市', ja: '倉敷市' },
    summary: {
      en: 'A willow-lined canal flanked by white-walled storehouses from the merchant days of the Edo period, with the still water doubling every roof.',
      ko: '에도 시대 상인 마을의 흰 벽 창고들이 늘어선 버드나무 운하. 잔잔한 물 위에 지붕이 그대로 비칩니다.',
      zh: '江戶時代商人町的白牆倉庫沿著垂柳運河排開，平靜的水面倒映著一排排屋瓦。',
      ja: '江戸時代の商人町の白壁の蔵が並ぶ柳の運河。静かな水面に屋根がそのまま映ります。'
    },
    bestText: {
      en: 'All year. Come early in the morning before the crowds; spring brings fresh green willows, and the quarter is lit up softly after dark.',
      ko: '연중. 붐비기 전 이른 아침이 좋습니다. 봄에는 버드나무가 연둣빛으로 물들고, 해가 지면 거리가 은은하게 불을 밝힙니다.',
      zh: '全年皆可。建議趁人潮湧入前的清晨造訪；春天垂柳新綠，入夜後街區也有柔和的點燈。',
      ja: '通年。人が増える前の朝がおすすめ。春は柳の新緑が美しく、日没後は街並みがやわらかくライトアップされます。'
    },
    viewpoint: { en: 'Nakabashi bridge over the canal', ko: '운하에 놓인 나카바시 다리', zh: '運河上的中橋', ja: '倉敷川に架かる中橋' },
    warnings: [
      {
        en: 'Boat rides on the canal and museum hours vary by season. Check official info before you plan around them.',
        ko: '운하 뱃놀이와 미술관 운영 시간은 계절에 따라 다릅니다. 일정을 짜기 전에 공식 정보를 확인하세요.',
        zh: '運河遊船與美術館的營業時間依季節而異，安排行程前請先確認官方資訊。',
        ja: '川舟流しや美術館の営業時間は季節で変わります。予定を立てる前に公式情報を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Bikan Quarter (ryokan)', ko: '미관지구 (료칸)', zh: '美觀地區（旅館）', ja: '美観地区（旅館）' }, mins: 5, mode: 'walk', query: '倉敷美観地区 旅館' },
      { name: { en: 'Kurashiki Station area', ko: '구라시키역 주변', zh: '倉敷站周邊', ja: '倉敷駅周辺' }, mins: 15, mode: 'walk', query: '倉敷駅 ホテル' },
      { name: { en: 'Okayama city', ko: '오카야마 시내', zh: '岡山市區', ja: '岡山市内' }, mins: 35, mode: 'train', query: '岡山駅 ホテル' }
    ],
    foods: [
      CHUGOKU_BARAZUSHI,
      CHUGOKU_WHITE_PEACH,
      { name: { en: 'Muscat grapes', ko: '머스캣 포도', zh: '麝香葡萄', ja: 'マスカット' }, months: [8, 9, 10], desc: { en: 'Okayama is famous for fragrant green Muscat of Alexandria grapes.', ko: '오카야마는 향긋한 청포도 머스캣 오브 알렉산드리아로 유명합니다.', zh: '岡山以香氣濃郁的亞歷山大麝香葡萄聞名。', ja: '岡山は香り高いマスカット・オブ・アレキサンドリアの産地。' } }
    ],
    foodArea: '倉敷美観地区'
  },
  {
    id: 'korakuen',
    region: 'chugoku',
    pref: CHUGOKU_OKAYAMA,
    kids: { level: 'ok' },
    photo: {"file": "assets/photos/korakuen.webp", "title": "Korakuen (japanese garden) and Okayama castle", "author": "Motokoka", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Korakuen_(japanese_garden)_and_Okayama_castle.jpg"},
    scene: 'grass',
    lat: 34.6663, lng: 133.9374,
    kinds: ['history', 'nature'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 540 },
    dest: '岡山後楽園',
    official: { url: 'https://okayama-korakuen.jp/', name: { en: 'Okayama Korakuen Garden', ko: '오카야마 고라쿠엔', zh: '岡山後樂園', ja: '岡山後楽園' } },
    name: { en: 'Korakuen Garden and the Black Castle', ko: '고라쿠엔 정원과 검은 오카야마성', zh: '後樂園與烏黑的岡山城', ja: '後楽園と烏城（岡山城）' },
    area: { en: 'Okayama', ko: '오카야마시', zh: '岡山市', ja: '岡山市' },
    summary: {
      en: 'One of Japan\'s three great gardens: wide lawns, ponds and a little hill, with black-walled Okayama Castle rising above the trees.',
      ko: '일본 3대 정원 중 하나. 넓은 잔디밭과 연못, 작은 언덕 너머로 검은 벽의 오카야마성이 솟아 있습니다.',
      zh: '日本三大名園之一。寬闊的草坪、池塘與小山丘之上，黑色外牆的岡山城從樹梢間探出身影。',
      ja: '日本三名園のひとつ。広い芝生と池、築山の向こうに黒壁の岡山城がそびえます。'
    },
    bestText: {
      en: 'All year. Plum and cherry blossoms in early spring, lush green lawns in summer, and maple colours in autumn.',
      ko: '연중. 이른 봄에는 매화와 벚꽃, 여름에는 푸른 잔디, 가을에는 단풍이 아름답습니다.',
      zh: '全年皆可。早春有梅花與櫻花，夏天草坪翠綠，秋天則有楓紅。',
      ja: '通年。早春は梅と桜、夏は青々とした芝生、秋は紅葉が見どころ。'
    },
    viewpoint: { en: 'Pond shore facing the Yuishinzan hill', ko: '유이신잔 언덕을 마주한 연못가', zh: '面對唯心山的池畔', ja: '唯心山を望む沢の池のほとり' },
    warnings: [
      {
        en: 'Opening hours change with the season and there is an entry fee. Check official info before you go.',
        ko: '개원 시간은 계절에 따라 바뀌며 입장료가 있습니다. 방문 전 공식 정보를 확인하세요.',
        zh: '開園時間依季節調整，且需購票入園。出發前請確認官方資訊。',
        ja: '開園時間は季節で変わり、入園料が必要です。訪れる前に公式情報を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Okayama Station area', ko: '오카야마역 주변', zh: '岡山站周邊', ja: '岡山駅周辺' }, mins: 20, mode: 'bus', query: '岡山駅 ホテル' },
      { name: { en: 'Kurashiki', ko: '구라시키', zh: '倉敷', ja: '倉敷' }, mins: 45, mode: 'train', query: '倉敷駅 ホテル' }
    ],
    foods: [
      CHUGOKU_KIBI_DANGO,
      CHUGOKU_BARAZUSHI,
      { name: { en: 'Demi-katsudon', ko: '데미카츠동', zh: '多蜜醬豬排飯', ja: 'デミカツ丼' }, months: ALL_MONTHS, desc: { en: 'An Okayama twist on katsudon: a pork cutlet on rice under rich demi-glace sauce.', ko: '돈가스 덮밥에 진한 데미글라스 소스를 얹은 오카야마식 가츠동.', zh: '岡山特有的豬排飯，炸豬排配上濃郁的多蜜醬汁。', ja: 'ご飯にのせたカツに濃厚なデミグラスソースをかけた岡山流のカツ丼。' } }
    ],
    foodArea: '岡山駅'
  },
  {
    id: 'izumo-taisha',
    region: 'chugoku',
    pref: CHUGOKU_SHIMANE,
    kids: { level: 'ok' },
    photo: {"file": "assets/photos/izumo-taisha.webp", "title": "Haiden of Izumo-taisha-1", "author": "Saigen Jiro", "license": "CC0", "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:Haiden_of_Izumo-taisha-1.JPG"},
    scene: 'town',
    lat: 35.3998, lng: 132.6852,
    kinds: ['history'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 540 },
    dest: '出雲大社',
    official: { url: 'https://izumooyashiro.or.jp/', name: { en: 'Izumo Oyashiro (Izumo Taisha)', ko: '이즈모 대사', zh: '出雲大社', ja: '出雲大社' } },
    name: { en: 'Izumo Taisha Grand Shrine', ko: '이즈모 대사', zh: '出雲大社', ja: '出雲大社' },
    area: { en: 'Izumo', ko: '이즈모시', zh: '出雲市', ja: '出雲市' },
    summary: {
      en: 'One of Japan\'s oldest and most revered shrines, famed for matchmaking, its huge twisted-straw shimenawa ropes and a forested mountain backdrop.',
      ko: '일본에서 가장 오래되고 존경받는 신사 중 하나. 인연을 맺어 주는 신으로 유명하며, 거대한 시메나와(금줄)와 숲이 우거진 산이 배경을 이룹니다.',
      zh: '日本最古老、最受崇敬的神社之一，以結緣聞名。巨大的稻草注連繩與背後蓊鬱的山林令人印象深刻。',
      ja: '日本有数の古社で、縁結びの神として知られます。巨大なしめ縄と背後の森の山が圧巻です。'
    },
    bestText: {
      en: 'All year. Mornings are calm; in the old lunar tenth month (around November), gods from all over Japan are said to gather here and special rites are held.',
      ko: '연중. 아침이 조용합니다. 음력 10월(대략 11월경)에는 일본 전국의 신들이 이곳에 모인다고 하며 특별한 제례가 열립니다.',
      zh: '全年皆可，早晨較為清幽。相傳舊曆十月（約在11月）全日本的神明會聚集於此，並舉行特別祭儀。',
      ja: '通年。朝は静かに参拝できます。旧暦10月（11月ごろ）は全国の神々が集まるとされ、特別な神事が行われます。'
    },
    viewpoint: { en: 'Front of the Kaguraden hall with its giant shimenawa', ko: '거대한 시메나와가 걸린 가구라덴 앞', zh: '懸掛巨大注連繩的神樂殿前', ja: '大しめ縄の神楽殿前' },
    warnings: [
      {
        en: 'The shrine has its own way of praying: bow twice, clap four times, bow once. Photos are not allowed inside some buildings.',
        ko: '이곳은 참배 예법이 독특해서 두 번 절하고, 네 번 손뼉 치고, 한 번 절합니다. 일부 건물 안은 촬영이 금지되어 있습니다.',
        zh: '這裡的參拜禮法較特別：二拜、四拍手、一拜。部分建築內禁止拍照。',
        ja: '参拝作法は「二礼四拍手一礼」。一部の建物内は撮影禁止です。'
      },
      {
        en: 'Festival periods bring heavy crowds and traffic. Check official info for event dates.',
        ko: '특별 제례 기간에는 사람과 차량이 크게 붐빕니다. 행사 일정은 공식 정보를 확인하세요.',
        zh: '特別祭典期間人潮與車流眾多，活動日期請確認官方資訊。',
        ja: '祭礼の時期は大変混雑します。行事の日程は公式情報を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Izumo Taisha shrine town (ryokan)', ko: '이즈모 대사 몬젠마치 (료칸)', zh: '出雲大社門前町（旅館）', ja: '出雲大社門前（旅館）' }, mins: 5, mode: 'walk', query: '出雲大社 旅館' },
      { name: { en: 'Izumoshi Station area', ko: '이즈모시역 주변', zh: '出雲市站周邊', ja: '出雲市駅周辺' }, mins: 25, mode: 'bus', query: '出雲市駅 ホテル' },
      { name: { en: 'Matsue Shinjiko Onsen', ko: '마쓰에 신지코 온천', zh: '松江宍道湖溫泉', ja: '松江しんじ湖温泉' }, mins: 65, mode: 'train', query: '松江しんじ湖温泉 旅館' }
    ],
    foods: [
      CHUGOKU_IZUMO_SOBA,
      { name: { en: 'Izumo zenzai', ko: '이즈모 젠자이', zh: '出雲紅豆湯', ja: '出雲ぜんざい' }, months: ALL_MONTHS, desc: { en: 'Sweet red-bean soup with rice cakes; Izumo calls itself the birthplace of zenzai.', ko: '떡을 넣은 달콤한 단팥죽. 이즈모는 젠자이의 발상지라고 알려져 있습니다.', zh: '加了麻糬的甜紅豆湯，出雲自稱是紅豆湯（善哉）的發源地。', ja: '餅入りの甘い小豆汁。出雲はぜんざい発祥の地とされます。' } },
      CHUGOKU_SHIJIMI
    ],
    foodArea: '出雲大社 神門通り'
  },
  {
    id: 'adachi-garden',
    region: 'chugoku',
    pref: CHUGOKU_SHIMANE,
    kids: {
      level: 'ok',
      note: {
        en: 'The garden is viewed from inside the museum, not walked through. Keep children from touching the glass and artworks.',
        ko: '정원은 걸어 들어가는 곳이 아니라 미술관 안에서 바라보는 곳입니다. 아이들이 유리창과 작품을 만지지 않도록 해 주세요.',
        zh: '庭園是從美術館內觀賞，無法入內漫步。請留意孩子不要觸碰玻璃與展品。',
        ja: '庭園は館内から眺める形式で、中は歩けません。子どもがガラスや作品に触れないよう気をつけてください。'
      }
    },
    photo: {"file": "assets/photos/adachi-garden.webp", "title": "Adachi Museum of Art02st3200", "author": "663highland", "license": "CC BY 2.5", "licenseUrl": "https://creativecommons.org/licenses/by/2.5", "page": "https://commons.wikimedia.org/wiki/File:Adachi_Museum_of_Art02st3200.jpg"},
    scene: 'grass',
    lat: 35.3808, lng: 133.1955,
    kinds: ['nature'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 600 },
    dest: '足立美術館',
    official: { url: 'https://www.adachi-museum.or.jp/', name: { en: 'Adachi Museum of Art', ko: '아다치 미술관', zh: '足立美術館', ja: '足立美術館' } },
    name: { en: 'The Garden of the Adachi Museum of Art', ko: '아다치 미술관의 정원', zh: '足立美術館的庭園', ja: '足立美術館の日本庭園' },
    area: { en: 'Yasugi', ko: '야스기시', zh: '安來市', ja: '安来市' },
    summary: {
      en: 'A meticulously kept garden of white gravel, clipped pines and mossy rocks that blends into the real mountains behind it — ranked Japan\'s finest garden year after year by an American garden journal.',
      ko: '흰 자갈과 다듬은 소나무, 이끼 낀 바위가 뒷산과 하나로 이어지는 정원. 미국의 정원 전문지에서 여러 해 연속 일본 최고의 정원으로 꼽혔습니다.',
      zh: '白砂、修剪整齊的松樹與覆苔岩石，與後方真實的山巒融為一體。多年來屢獲美國庭園雜誌評為日本第一名園。',
      ja: '白砂と刈り込まれた松、苔むした岩が背後の山並みと溶け合う庭園。米国の庭園専門誌で長年日本一に選ばれています。'
    },
    bestText: {
      en: 'All year. Autumn colours and, in some winters, snow on the pines are especially beautiful.',
      ko: '연중. 가을 단풍과, 눈이 내리는 겨울 소나무 풍경이 특히 아름답습니다.',
      zh: '全年皆可。秋季紅葉，以及冬天偶爾落雪的松景尤其動人。',
      ja: '通年。秋の紅葉や、雪が積もった冬の松の景色は格別です。'
    },
    viewpoint: { en: 'Window facing the Dry Landscape Garden', ko: '가레산스이 정원을 마주한 창가', zh: '面向枯山水庭的窗前', ja: '枯山水庭を望む窓辺' },
    warnings: [
      {
        en: 'Opening hours, fees and the free shuttle from Yasugi Station can change. Check official info before you go.',
        ko: '개관 시간, 입장료, 야스기역 무료 셔틀버스 운행은 바뀔 수 있습니다. 방문 전 공식 정보를 확인하세요.',
        zh: '開館時間、門票與安來站的免費接駁車可能變動，出發前請確認官方資訊。',
        ja: '開館時間・入館料・安来駅からの無料シャトルバスは変更されることがあります。訪れる前に公式情報を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Yasugi Station area', ko: '야스기역 주변', zh: '安來站周邊', ja: '安来駅周辺' }, mins: 20, mode: 'bus', query: '安来駅 ホテル' },
      { name: { en: 'Kaike Onsen', ko: '가이케 온천', zh: '皆生溫泉', ja: '皆生温泉' }, mins: 35, mode: 'taxi', query: '皆生温泉 旅館' },
      { name: { en: 'Matsue city', ko: '마쓰에 시내', zh: '松江市區', ja: '松江市内' }, mins: 50, mode: 'train', query: '松江駅 ホテル' }
    ],
    foods: [
      CHUGOKU_IZUMO_SOBA,
      { name: { en: 'Matsue wagashi and matcha', ko: '마쓰에 화과자와 말차', zh: '松江和菓子與抹茶', ja: '松江の和菓子と抹茶' }, months: ALL_MONTHS, desc: { en: 'Matsue has a long tea-ceremony culture, and fine Japanese sweets are served with matcha.', ko: '마쓰에는 다도 문화가 깊어 정갈한 화과자를 말차와 함께 즐깁니다.', zh: '松江茶道文化深厚，精緻的和菓子常搭配抹茶享用。', ja: '茶の湯の文化が根づく松江では、上質な和菓子を抹茶とともに。' } },
      CHUGOKU_SHIJIMI
    ],
    foodArea: '安来駅'
  },
  {
    id: 'akiyoshidai',
    region: 'chugoku',
    pref: CHUGOKU_YAMAGUCHI,
    kids: {
      level: 'caution',
      note: {
        en: 'Sharp limestone rocks and sinkholes lie off the paths, and there is little shade. Stay on the trails and bring water and hats.',
        ko: '길 밖에는 날카로운 석회암과 움푹 꺼진 구덩이가 있고 그늘이 거의 없습니다. 산책로를 벗어나지 말고 물과 모자를 챙기세요.',
        zh: '步道外有尖銳的石灰岩與凹陷地形，而且幾乎沒有遮蔭。請走在步道上，並帶水和帽子。',
        ja: '遊歩道の外にはとがった石灰岩やくぼ地があり、日陰もほとんどありません。道を外れず、水と帽子を用意しましょう。'
      }
    },
    photo: {"file": "assets/photos/akiyoshidai.webp", "title": "Akiyoshidai Yamaguchi Japan", "author": "Flickr user: uesakakohei https://www.flickr.com/people/uesakakohei/", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:Akiyoshidai_Yamaguchi_Japan.jpg"},
    scene: 'grass',
    lat: 34.2349, lng: 131.3058,
    kinds: ['nature'],
    time: 'day',
    best: [4, 5, 6, 10, 11],
    timing: { ref: 'fixed', at: 600 },
    dest: '秋吉台展望台',
    official: { url: 'https://karusuto.com/', name: { en: 'Mine City Tourism Association', ko: '미네시 관광협회', zh: '美祢市觀光協會', ja: '美祢市観光協会' } },
    name: { en: 'Akiyoshidai Karst Plateau', ko: '아키요시다이 카르스트 고원', zh: '秋吉台喀斯特台地', ja: '秋吉台のカルスト台地' },
    area: { en: 'Mine · Shuho', ko: '미네시 · 슈호', zh: '美祢市・秋芳', ja: '美祢市・秋芳町' },
    summary: {
      en: 'Japan\'s largest karst plateau: rolling grassland dotted with countless white limestone pillars, like a flock of sheep turned to stone.',
      ko: '일본 최대의 카르스트 고원. 완만한 초원 위에 수많은 흰 석회암 기둥이 양 떼처럼 흩어져 있습니다.',
      zh: '日本最大的喀斯特台地。起伏的草原上散布著無數白色石灰岩柱，宛如化為石頭的羊群。',
      ja: '日本最大級のカルスト台地。なだらかな草原に無数の白い石灰岩が羊の群れのように点在します。'
    },
    bestText: {
      en: 'Fresh green in late spring, silver pampas grass in autumn. In early spring the grass is burned off, leaving the plateau black for a while.',
      ko: '늦봄에는 신록, 가을에는 은빛 억새가 아름답습니다. 이른 봄에는 풀을 태우는 들불 행사 후 한동안 고원이 검게 변합니다.',
      zh: '晚春一片新綠，秋天則有銀白芒草。早春會燒山除草，之後台地會有一段時間呈現焦黑。',
      ja: '晩春は新緑、秋は銀色のススキが見事。早春の山焼き後はしばらく台地が黒くなります。'
    },
    viewpoint: { en: 'Akiyoshidai Observation Deck', ko: '아키요시다이 전망대', zh: '秋吉台展望台', ja: '秋吉台展望台' },
    warnings: [
      {
        en: 'Buses are infrequent. Check timetables in advance, or come by rental car.',
        ko: '버스 편수가 적습니다. 미리 시간표를 확인하거나 렌터카를 이용하세요.',
        zh: '公車班次很少，請事先確認時刻表，或租車前往。',
        ja: 'バスの本数は少なめです。時刻表を事前に確認するか、レンタカーを利用しましょう。'
      },
      {
        en: 'There is little shelter on the plateau. Turn back if you hear thunder or the wind gets strong.',
        ko: '고원에는 피할 곳이 거의 없습니다. 천둥이나 강풍이 다가오면 바로 돌아가세요.',
        zh: '台地上幾乎沒有避難處。若有雷聲或強風，請立即折返。',
        ja: '台地には身を隠す場所がほとんどありません。雷や強風の気配があれば引き返してください。'
      }
    ],
    stays: [
      { name: { en: 'Akiyoshido Cave area', ko: '아키요시도 동굴 주변', zh: '秋芳洞周邊', ja: '秋芳洞周辺' }, mins: 10, mode: 'bus', query: '秋芳洞 宿' },
      { name: { en: 'Nagato Yumoto Onsen', ko: '나가토 유모토 온천', zh: '長門湯本溫泉', ja: '長門湯本温泉' }, mins: 40, mode: 'taxi', query: '長門湯本温泉 旅館' },
      { name: { en: 'Yuda Onsen (Yamaguchi city)', ko: '유다 온천 (야마구치시)', zh: '湯田溫泉（山口市）', ja: '湯田温泉（山口市）' }, mins: 50, mode: 'bus', query: '湯田温泉 旅館' }
    ],
    foods: [
      { name: { en: 'Fugu (pufferfish)', ko: '복어 (후구)', zh: '河豚', ja: 'ふく（ふぐ）' }, months: [10, 11, 12, 1, 2, 3], desc: { en: 'Yamaguchi\'s winter delicacy — locals call it "fuku", meaning good luck.', ko: '야마구치의 겨울 별미. 현지에서는 \'복\'을 뜻하는 \'후쿠\'라고 부릅니다.', zh: '山口的冬季美味，當地人稱為「fuku」，與「福」同音。', ja: '山口の冬の味覚。「福」に通じる「ふく」と呼ばれます。' } },
      { name: { en: 'Shuho pears', ko: '슈호 배', zh: '秋芳梨', ja: '秋芳梨' }, months: [8, 9, 10], desc: { en: 'Crisp pears grown on the slopes around the plateau.', ko: '고원 주변 경사지에서 재배하는 아삭한 배.', zh: '在台地周邊坡地栽種、口感清脆的梨子。', ja: '台地周辺の斜面で育つシャリッとした梨。' } }
    ],
    foodArea: '秋芳洞'
  },
  {
    id: 'kintaikyo',
    region: 'chugoku',
    pref: CHUGOKU_YAMAGUCHI,
    kids: {
      level: 'caution',
      note: {
        en: 'The arches are steep wooden steps with a low railing, and the riverbed below is open. Hold small children\'s hands on the bridge.',
        ko: '아치 위는 경사가 급한 나무 계단이고 난간이 낮으며 아래는 강바닥입니다. 다리 위에서는 어린아이의 손을 꼭 잡아 주세요.',
        zh: '拱橋上是陡峭的木階，欄杆偏低，下方就是河床。過橋時請牽好年幼孩子的手。',
        ja: 'アーチ部分は急な木の段で手すりも低く、下は河原です。橋の上では小さな子どもと手をつないでください。'
      }
    },
    photo: {"file": "assets/photos/kintaikyo.webp", "title": "Tenshu of Iwakuni Castle and Kintaikyo Bridge 2", "author": "そらみみ", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Tenshu_of_Iwakuni_Castle_and_Kintaikyo_Bridge_2.jpg"},
    scene: 'town',
    lat: 34.168, lng: 132.178,
    kinds: ['history', 'flowers'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 540 },
    dest: '錦帯橋',
    official: { url: 'https://kintaikyo.iwakuni-city.net/', name: { en: 'Iwakuni City — Kintaikyo Bridge official site', ko: '이와쿠니시 긴타이교 공식 사이트', zh: '岩國市 錦帶橋官方網站', ja: '岩国市 錦帯橋公式サイト' } },
    name: { en: 'Kintaikyo, the Five-Arch Bridge', ko: '다섯 개의 아치, 긴타이교', zh: '五連拱的錦帶橋', ja: '五連アーチの錦帯橋' },
    area: { en: 'Iwakuni', ko: '이와쿠니시', zh: '岩國市', ja: '岩国市' },
    summary: {
      en: 'Five wooden arches leap across the clear Nishiki River, with Iwakuni Castle watching from the wooded hilltop above.',
      ko: '맑은 니시키강 위로 다섯 개의 나무 아치가 이어지고, 숲이 우거진 산 위에서 이와쿠니성이 내려다봅니다.',
      zh: '五座木造拱橋橫跨清澈的錦川，岩國城則從林木蔥鬱的山頂上俯瞰。',
      ja: '澄んだ錦川に五つの木造アーチが連なり、緑の山頂から岩国城が見下ろします。'
    },
    bestText: {
      en: 'All year. Cherry blossoms line the riverbank in early April; autumn leaves colour the hill in November.',
      ko: '연중. 4월 초에는 강변에 벚꽃이 피고, 11월에는 산이 단풍으로 물듭니다.',
      zh: '全年皆可。四月初河岸櫻花盛開，十一月山頭染上楓紅。',
      ja: '通年。4月上旬は河畔の桜、11月は山の紅葉が見頃。'
    },
    viewpoint: { en: 'Riverbed below the bridge', ko: '다리 아래 강변', zh: '橋下的河灘', ja: '橋のたもとの河原' },
    warnings: [
      {
        en: 'Crossing the bridge requires a ticket. Check official info for fees and for the ropeway up to the castle.',
        ko: '다리를 건너려면 통행권이 필요합니다. 요금과 성으로 가는 로프웨이 정보는 공식 정보를 확인하세요.',
        zh: '過橋需購買通行券。費用與前往岩國城的纜車資訊請確認官方資訊。',
        ja: '橋を渡るには入橋券が必要です。料金や城へのロープウエーは公式情報を確認してください。'
      },
      {
        en: 'After heavy rain the river rises fast. Keep off the riverbed when the water is high.',
        ko: '큰비가 오면 강물이 빠르게 불어납니다. 수위가 높을 때는 강변에 내려가지 마세요.',
        zh: '大雨後河水會迅速上漲，水位高時請勿走下河灘。',
        ja: '大雨の後は川の水位が急に上がります。増水時は河原に下りないでください。'
      }
    ],
    stays: [
      { name: { en: 'Kintaikyo area (ryokan)', ko: '긴타이교 주변 (료칸)', zh: '錦帶橋周邊（旅館）', ja: '錦帯橋周辺（旅館）' }, mins: 5, mode: 'walk', query: '錦帯橋 旅館' },
      { name: { en: 'Iwakuni Station area', ko: '이와쿠니역 주변', zh: '岩國站周邊', ja: '岩国駅周辺' }, mins: 20, mode: 'bus', query: '岩国駅 ホテル' },
      { name: { en: 'Hiroshima city', ko: '히로시마 시내', zh: '廣島市區', ja: '広島市内' }, mins: 70, mode: 'train', query: '広島駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Iwakuni-zushi', ko: '이와쿠니즈시', zh: '岩國壽司', ja: '岩国寿司' }, months: ALL_MONTHS, desc: { en: 'Pressed sushi made in layers, colourful with egg, fish and vegetables.', ko: '달걀, 생선, 채소를 층층이 쌓아 눌러 만든 화사한 상자 초밥.', zh: '以蛋絲、魚肉與蔬菜層層壓製而成的繽紛押壽司。', ja: '錦糸卵や魚、野菜を何段にも重ねて押した華やかな押し寿司。' } },
      { name: { en: 'Iwakuni lotus root', ko: '이와쿠니 연근', zh: '岩國蓮藕', ja: '岩国れんこん' }, months: [10, 11, 12, 1, 2], desc: { en: 'Iwakuni is known for crunchy lotus root, said to have more holes than usual.', ko: '이와쿠니는 아삭한 연근으로 유명하며, 구멍이 보통보다 많다고 합니다.', zh: '岩國以清脆的蓮藕聞名，據說孔洞比一般蓮藕多。', ja: '岩国はシャキッとしたれんこんの産地。穴の数が多いといわれます。' } }
    ],
    foodArea: '錦帯橋'
  },
  {
    id: 'bitchu-matsuyama',
    region: 'chugoku',
    pref: CHUGOKU_OKAYAMA,
    kids: {
      level: 'caution',
      note: {
        en: 'You will be on a dark mountain road before dawn, and autumn and winter mornings are cold. Dress warmly and bring a light; the castle itself is up a steep path.',
        ko: '해 뜨기 전 어두운 산길을 지나야 하고, 가을·겨울 아침은 춥습니다. 따뜻하게 입고 손전등을 챙기세요. 성까지는 경사가 급한 산길입니다.',
        zh: '天亮前要走在昏暗的山路上，秋冬清晨也很冷。請穿暖並帶手電筒；前往城堡本身的山路也相當陡。',
        ja: '夜明け前の暗い山道を通り、秋冬の朝は冷え込みます。防寒着と明かりを用意しましょう。城までは急な山道です。'
      }
    },
    photo: {"file": "assets/photos/bitchu-matsuyama.webp", "title": "Bitchu Matsuyama Casle observatory202111-1", "author": "Jogungagon", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Bitchu_Matsuyama_Casle_observatory202111-1.jpg"},
    scene: 'clouds',
    lat: 34.8135, lng: 133.6331,
    kinds: ['clouds', 'history'],
    time: 'dawn',
    best: [10, 11, 12],
    timing: { ref: 'sunrise', offset: -30 },
    dest: '備中松山城展望台',
    official: { url: 'https://takahasikanko.or.jp/modules/spot/index.php?content_id=1', name: { en: 'Takahashi City Tourism Association', ko: '다카하시시 관광협회', zh: '高梁市觀光協會', ja: '高梁市観光協会' } },
    name: { en: 'Bitchu Matsuyama Castle above a Sea of Clouds', ko: '구름바다 위의 빗추마쓰야마성', zh: '雲海上的備中松山城', ja: '雲海に浮かぶ備中松山城' },
    area: { en: 'Takahashi', ko: '다카하시시', zh: '高梁市', ja: '高梁市' },
    summary: {
      en: 'On cold, clear mornings, mist fills the valley and the hilltop castle seems to float on a sea of clouds — seen from a viewing deck on the facing mountain.',
      ko: '맑고 추운 아침이면 골짜기에 안개가 차올라 산 위의 성이 구름바다에 떠 있는 듯 보입니다. 맞은편 산의 전망대에서 바라봅니다.',
      zh: '在寒冷晴朗的早晨，山谷被霧氣填滿，山頂的城堡彷彿漂浮在雲海之上——要從對面山上的展望台眺望。',
      ja: '冷え込んだ晴れの朝、谷に霧が満ちて山上の城が雲海に浮かびます。向かいの山の展望台から眺めます。'
    },
    bestText: {
      en: 'Clouds appear from about late September to early April, most often from October to early December, from dawn until a little after sunrise.',
      ko: '구름바다는 대략 9월 말부터 4월 초까지 나타나며, 10월~12월 초에 가장 자주 볼 수 있습니다. 새벽부터 해 뜬 직후까지가 좋습니다.',
      zh: '雲海約在九月下旬至四月上旬出現，十月至十二月上旬機率最高。最佳時段是黎明到日出後不久。',
      ja: '雲海はおおむね9月下旬〜4月上旬、特に10月〜12月上旬に出やすく、夜明けから日の出直後が狙い目です。'
    },
    viewpoint: { en: 'Bitchu Matsuyama Castle Observation Deck (cloud viewpoint across the valley)', ko: '빗추마쓰야마성 전망대 (골짜기 건너편 운해 전망 지점)', zh: '備中松山城展望台（山谷對面的雲海觀景點）', ja: '備中松山城展望台（谷向かいの雲海展望地）' },
    warnings: [
      {
        en: 'A sea of clouds is never guaranteed. It forms most often on clear, windless mornings after a cold night.',
        ko: '운해는 항상 볼 수 있는 것이 아닙니다. 밤사이 기온이 크게 떨어진 맑고 바람 없는 아침에 잘 생깁니다.',
        zh: '雲海並非每天都會出現，最常出現在夜間降溫明顯、清晨晴朗無風的日子。',
        ja: '雲海は必ず見られるわけではありません。夜間に冷え込み、晴れて風のない朝に発生しやすくなります。'
      },
      {
        en: 'No buses run to the viewpoint at dawn. Arrange a taxi or rental car, and check official info for parking and the castle\'s opening hours.',
        ko: '새벽에는 전망대로 가는 버스가 없습니다. 택시나 렌터카를 준비하고, 주차장과 성 개방 시간은 공식 정보를 확인하세요.',
        zh: '清晨沒有公車開往展望台，請安排計程車或租車；停車場與城堡開放時間請確認官方資訊。',
        ja: '早朝は展望台へのバスがありません。タクシーかレンタカーを手配し、駐車場や城の公開時間は公式情報を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Bitchu-Takahashi Station area', ko: '빗추타카하시역 주변', zh: '備中高梁站周邊', ja: '備中高梁駅周辺' }, mins: 20, mode: 'taxi', query: '備中高梁駅 ホテル' },
      { name: { en: 'Kurashiki', ko: '구라시키', zh: '倉敷', ja: '倉敷' }, mins: 70, mode: 'train', query: '倉敷駅 ホテル' },
      { name: { en: 'Okayama city', ko: '오카야마 시내', zh: '岡山市區', ja: '岡山市内' }, mins: 75, mode: 'train', query: '岡山駅 ホテル' }
    ],
    foods: [
      CHUGOKU_KIBI_DANGO,
      CHUGOKU_WHITE_PEACH,
      CHUGOKU_BARAZUSHI
    ],
    foodArea: '備中高梁駅'
  },
  {
    id: 'sera-kogen-flowers',
    region: 'chugoku',
    pref: CHUGOKU_HIROSHIMA,
    kids: {
      level: 'ok',
      note: {
        en: 'Wide, flat paths that are easy with a stroller, but there is little shade in summer. Bring hats and water, and keep children from stepping into the flower beds.',
        ko: '넓고 평탄한 길이라 유모차도 다니기 쉽지만, 여름에는 그늘이 거의 없습니다. 모자와 물을 챙기고 아이들이 꽃밭 안으로 들어가지 않도록 해 주세요.',
        zh: '園內步道寬敞平坦，推嬰兒車也很方便，但夏天幾乎沒有遮蔭。請帶帽子和水，並留意孩子不要踩進花田。',
        ja: '道は広く平らでベビーカーでも歩きやすいですが、夏は日陰が少なめです。帽子と水を用意し、子どもが花畑に入らないよう気をつけましょう。'
      }
    },
    photo: {"file": "assets/photos/sera-kogen-flowers.webp", "title": "世羅高原農場のチューリップ", "author": "世羅人", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:世羅高原農場のチューリップ.jpg"},
    scene: 'grass',
    lat: 34.6556, lng: 133.0413,
    kinds: ['flowers'],
    time: 'day',
    best: [4, 5, 8, 9, 10],
    timing: { ref: 'fixed', at: 570 },
    dest: '世羅高原農場',
    official: { url: 'https://sera.ne.jp/sk/', name: { en: 'Sera Kogen Farm', ko: '세라 고원 농장', zh: '世羅高原農場', ja: '世羅高原農場' } },
    name: { en: 'Flower Fields of the Sera Plateau', ko: '세라 고원의 꽃밭', zh: '世羅高原的花田', ja: '世羅高原の花畑' },
    area: { en: 'Sera', ko: '세라정', zh: '世羅町', ja: '世羅町' },
    summary: {
      en: 'On a gentle upland in the middle of Hiroshima, whole hillsides turn into stripes of colour: tulips in spring, sunflowers in summer and dahlias in autumn.',
      ko: '히로시마 한가운데의 완만한 고원에서 언덕 전체가 색색의 줄무늬로 물듭니다. 봄에는 튤립, 여름에는 해바라기, 가을에는 다알리아가 피어납니다.',
      zh: '在廣島中部平緩的高原上，整片山坡化為一道道彩色條紋：春天是鬱金香，夏天是向日葵，秋天則是大理花。',
      ja: '広島のまん中のなだらかな高原で、丘一面が色の縞模様に。春はチューリップ、夏はひまわり、秋はダリアが咲き誇ります。'
    },
    bestText: {
      en: 'Tulips usually peak from mid-April to early May, sunflowers in August, and dahlias from mid-September to early November. Mornings are calmer and the light is softer.',
      ko: '튤립은 보통 4월 중순~5월 초, 해바라기는 8월, 다알리아는 9월 중순~11월 초가 절정입니다. 아침이 한산하고 빛도 부드럽습니다.',
      zh: '鬱金香通常在四月中旬至五月初最盛，向日葵在八月，大理花則在九月中旬至十一月初。早上人較少，光線也較柔和。',
      ja: 'チューリップは例年4月中旬〜5月上旬、ひまわりは8月、ダリアは9月中旬〜11月上旬が見頃。朝のほうが空いていて光もやわらかです。'
    },
    viewpoint: { en: 'Windmill lookout tower in the middle of the fields', ko: '꽃밭 한가운데의 풍차 전망대', zh: '花田中央的風車展望台', ja: '花畑の中の風車展望台' },
    warnings: [
      {
        en: 'The farm only opens during its flower festivals and is closed between seasons. Check official info for this year\'s dates, hours and fees, which change with how the flowers are doing.',
        ko: '농장은 꽃 축제 기간에만 문을 열고, 시즌 사이에는 휴원합니다. 올해의 개원 기간·시간·입장료는 개화 상황에 따라 달라지므로 공식 정보를 확인하세요.',
        zh: '農場只在花祭期間開放，季節之間會休園。今年的開園日期、時間與門票會依花況調整，請確認官方資訊。',
        ja: '農場は花まつりの期間だけ開園し、季節の合間は休園します。開園期間・時間・入園料は花の状況で変わるので、公式情報を確認してください。'
      },
      {
        en: 'There is no regular train or bus to the farm, apart from a seasonal weekend tour bus from Hiroshima. Plan on a rental car or a taxi from the nearest station.',
        ko: '히로시마에서 출발하는 시즌 주말 투어 버스 외에는 농장까지 가는 정기 열차나 버스가 없습니다. 렌터카나 가까운 역에서 택시를 이용하세요.',
        zh: '除了從廣島出發的季節性週末直達巴士外，沒有前往農場的定期電車或公車。請租車，或從最近的車站搭計程車。',
        ja: '広島発の季節限定の週末直行バスを除き、農場へ向かう定期の鉄道・バスはありません。レンタカーか、最寄り駅からタクシーを利用しましょう。'
      }
    ],
    stays: [
      { name: { en: 'Sera town (Kozan area)', ko: '세라 시내 (고잔 주변)', zh: '世羅町中心（甲山周邊）', ja: '世羅町（甲山周辺）' }, mins: 15, mode: 'taxi', query: '世羅町 宿' },
      { name: { en: 'Onomichi', ko: '오노미치', zh: '尾道', ja: '尾道' }, mins: 45, mode: 'taxi', query: '尾道駅 ホテル' },
      { name: { en: 'Mihara Station area', ko: '미하라역 주변', zh: '三原站周邊', ja: '三原駅周辺' }, mins: 50, mode: 'taxi', query: '三原駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Sera pears', ko: '세라 배', zh: '世羅梨', ja: '世羅梨' }, months: [8, 9, 10], desc: { en: 'Sweet, juicy pears from the cool plateau orchards — Sera is one of Hiroshima\'s main pear towns.', ko: '서늘한 고원 과수원에서 자란 달고 즙 많은 배. 세라는 히로시마의 대표적인 배 산지입니다.', zh: '在涼爽高原果園裡長成、甘甜多汁的梨子。世羅是廣島主要的梨產地之一。', ja: '涼しい高原の果樹園で育つ甘くみずみずしい梨。世羅は広島有数の梨の産地。' } },
      { name: { en: 'Sera wine', ko: '세라 와인', zh: '世羅葡萄酒', ja: '世羅ワイン' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Wine made from grapes grown on the plateau, at the local Sera Winery.', ko: '고원에서 기른 포도로 지역 세라 와이너리에서 빚은 와인.', zh: '以高原栽種的葡萄，在當地世羅酒莊釀造的葡萄酒。', ja: '高原で育てたぶどうを地元のせらワイナリーで醸したワイン。' } }
    ],
    foodArea: '世羅町'
  },
  {
    id: 'hinoyama-kanmon-night',
    region: 'chugoku',
    pref: CHUGOKU_YAMAGUCHI,
    kids: {
      level: 'ok',
      note: {
        en: 'The summit has railings and a playground, but it is dark and often windy after sunset. Bring warm layers and keep small children close.',
        ko: '정상에는 난간과 놀이터가 있지만, 해가 지면 어둡고 바람이 강한 날이 많습니다. 따뜻한 옷을 챙기고 어린아이를 곁에 두세요.',
        zh: '山頂有欄杆和遊樂設施，但日落後天色昏暗、常常風大。請帶保暖衣物，並讓年幼孩子待在身邊。',
        ja: '山頂には柵や遊具がありますが、日没後は暗く風も強いことが多いです。上着を用意し、小さな子どもはそばにいさせましょう。'
      }
    },
    photo: {"file": "assets/photos/hinoyama-kanmon-night.webp", "title": "Kanmon-yakei2", "author": "Takasunrise0921", "license": "CC BY 2.5", "licenseUrl": "https://creativecommons.org/licenses/by/2.5", "page": "https://commons.wikimedia.org/wiki/File:Kanmon-yakei2.jpg"},
    scene: 'night',
    lat: 33.973, lng: 130.959,
    kinds: ['night', 'sea'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: 30 },
    dest: '火の山公園',
    official: { url: 'https://yamaguchi-tourism.jp/spot/detail_15277.html', name: { en: 'Oidemase Yamaguchi (Yamaguchi Tourism Federation)', ko: '오이데마세 야마구치 (야마구치현 관광연맹)', zh: '歡迎來山口（山口縣觀光聯盟）', ja: 'おいでませ山口へ（山口県観光連盟）' } },
    name: { en: 'Kanmon Strait by Night from Mt. Hinoyama', ko: '히노야마에서 본 간몬 해협의 야경', zh: '從火之山眺望關門海峽夜景', ja: '火の山公園から望む関門海峡の夜景' },
    area: { en: 'Shimonoseki', ko: '시모노세키시', zh: '下關市', ja: '下関市' },
    summary: {
      en: 'From the top of a 268 m hill, the lit-up Kanmon Bridge arcs across the narrow strait between Honshu and Kyushu, with the lights of Moji and Kitakyushu on the far shore and ships gliding through below.',
      ko: '해발 268m 언덕 위에서 혼슈와 규슈 사이의 좁은 해협을 가로지르는 간몬교의 불빛이 보이고, 건너편에는 모지와 기타큐슈의 야경, 아래로는 배들이 미끄러지듯 지나갑니다.',
      zh: '從海拔268公尺的山頂望去，點燈的關門大橋橫跨本州與九州之間的狹窄海峽，對岸是門司與北九州的燈火，船隻在腳下緩緩穿行。',
      ja: '標高268mの山頂から、本州と九州を隔てる狭い海峡にかかる関門橋の灯りと、対岸の門司・北九州の街明かり、行き交う船の光を一望できます。'
    },
    bestText: {
      en: 'All year. Arrive before sunset to watch the strait turn from dusk blue to city lights; clear winter nights are the sharpest.',
      ko: '연중. 해 지기 전에 도착하면 해협이 푸른 황혼에서 도시의 불빛으로 바뀌는 모습을 볼 수 있습니다. 맑은 겨울밤이 가장 선명합니다.',
      zh: '全年皆可。建議日落前抵達，看海峽從藍色黃昏轉為萬家燈火；晴朗的冬夜最為清晰。',
      ja: '通年。日没前に着けば、海峡が青い夕暮れから街明かりへ移り変わる様子が見られます。空気の澄んだ冬の夜が特にくっきり。'
    },
    viewpoint: { en: 'Hinoyama Ring observation deck at the summit', ko: '정상의 전망대 \'히노야마 링\'', zh: '山頂的「Hinoyama Ring」展望台', ja: '山頂の展望台「ヒノヤマリング」' },
    warnings: [
      {
        en: 'The old ropeway is being replaced, so the summit is reached by car or taxi on the toll-free Hinoyama Parkway, which is usually closed late at night (around 23:30). Check official info for current hours and construction.',
        ko: '기존 로프웨이는 교체 공사 중이어서 정상까지는 무료 도로인 히노야마 파크웨이를 이용해 차나 택시로 올라갑니다. 이 도로는 보통 밤늦게(23:30경) 통행이 막히니, 최신 운영 시간과 공사 정보는 공식 정보를 확인하세요.',
        zh: '舊纜車正在汰換中，前往山頂需開車或搭計程車走免費的火之山公園道路，該道路通常於深夜（約23:30）封閉。最新通行時間與施工資訊請確認官方資訊。',
        ja: '旧ロープウェイは架け替え中のため、山頂へは無料の火の山パークウェイを車かタクシーで上ります。パークウェイは通常深夜（23:30ごろ）に閉鎖されるので、最新の通行時間や工事情報は公式情報を確認してください。'
      },
      {
        en: 'Book or arrange your taxi back in advance; there is no bus from the summit at night.',
        ko: '돌아가는 택시는 미리 예약하거나 대기를 부탁해 두세요. 밤에는 정상에서 출발하는 버스가 없습니다.',
        zh: '回程的計程車請事先預約或安排等候，夜間山頂沒有公車。',
        ja: '帰りのタクシーは事前に予約するか待機を頼んでおきましょう。夜は山頂からのバスがありません。'
      }
    ],
    stays: [
      { name: { en: 'Karato waterfront', ko: '가라토 해안가', zh: '唐戶海濱', ja: '唐戸周辺' }, mins: 10, mode: 'taxi', query: '下関 唐戸 ホテル' },
      { name: { en: 'Shimonoseki Station area', ko: '시모노세키역 주변', zh: '下關站周邊', ja: '下関駅周辺' }, mins: 20, mode: 'taxi', query: '下関駅 ホテル' },
      { name: { en: 'Mojiko Retro (Kitakyushu)', ko: '모지코 레트로 (기타큐슈)', zh: '門司港懷舊區（北九州）', ja: '門司港レトロ（北九州市）' }, mins: 30, mode: 'taxi', query: '門司港 ホテル' }
    ],
    foods: [
      { name: { en: 'Fugu (pufferfish)', ko: '복어 (후구)', zh: '河豚', ja: 'ふく（ふぐ）' }, months: [10, 11, 12, 1, 2, 3], desc: { en: 'Shimonoseki is Japan\'s fugu capital — locals call it "fuku", meaning good luck.', ko: '시모노세키는 일본 복어의 본고장. 현지에서는 \'복\'을 뜻하는 \'후쿠\'라고 부릅니다.', zh: '下關是日本的河豚之都，當地人稱為「fuku」，與「福」同音。', ja: '下関は「ふく」の本場。「福」に通じる名で呼ばれます。' } },
      { name: { en: 'Kawara soba', ko: '가와라 소바', zh: '瓦片蕎麥麵', ja: '瓦そば' }, months: ALL_MONTHS, desc: { en: 'Green tea soba sizzled on a hot roof tile with beef and egg, a Shimonoseki specialty.', ko: '뜨겁게 달군 기와 위에 녹차 소바와 소고기, 달걀을 올린 시모노세키 명물.', zh: '在燒熱的瓦片上鋪上抹茶蕎麥麵、牛肉與蛋絲，下關的名物。', ja: '熱した瓦に茶そばと牛肉、錦糸卵をのせた下関名物。' } }
    ],
    foodArea: '唐戸市場'
  }
);
