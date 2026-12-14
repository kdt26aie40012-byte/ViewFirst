// 東北地方の景色（山形県・青森県）
var TOHOKU_YAMAGATA = { en: 'Yamagata', ko: '야마가타현', zh: '山形縣', ja: '山形県' };
var TOHOKU_AOMORI = { en: 'Aomori', ko: '아오모리현', zh: '青森縣', ja: '青森県' };

SPOTS.push(
  {
    id: 'ginzan-onsen',
    region: 'tohoku',
    pref: TOHOKU_YAMAGATA,
    kids: {
      level: 'caution',
      note: {
        en: 'Snowy streets are slippery and run right beside the river. Keep small children close.',
        ko: '눈 덮인 길은 미끄럽고 바로 옆이 강입니다. 어린아이를 곁에 두세요.',
        zh: '積雪的街道很滑，而且緊鄰河邊。請讓年幼孩子待在身邊。',
        ja: '雪道は滑りやすく、すぐ横が川です。小さな子どもから目を離さないようにしましょう。'
      }
    },
    photo: {"file": "assets/photos/ginzan-onsen.webp", "title": "Ginzan Onsen - Inns (銀山温泉 - 旅館松本, 昭和館, 銀山川, 八木橋商店, 旅籠いとうや, 能登屋旅館, 旅館永澤平八, かじか庵, 旅館藤屋) (2015-03-07 by Eiji Kikuta @Pixabay 1366873)", "author": "Eiji Kikuta (AG2016) from Sendai, Japan", "license": "CC0", "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:Ginzan_Onsen_-_Inns_(%E9%8A%80%E5%B1%B1%E6%B8%A9%E6%B3%89_-_%E6%97%85%E9%A4%A8%E6%9D%BE%E6%9C%AC,_%E6%98%AD%E5%92%8C%E9%A4%A8,_%E9%8A%80%E5%B1%B1%E5%B7%9D,_%E5%85%AB%E6%9C%A8%E6%A9%8B%E5%95%86%E5%BA%97,_%E6%97%85%E7%B1%A0%E3%81%84%E3%81%A8%E3%81%86%E3%82%84,_%E8%83%BD%E7%99%BB%E5%B1%8B%E6%97%85%E9%A4%A8,_%E6%97%85%E9%A4%A8%E6%B0%B8%E6%BE%A4%E5%B9%B3%E5%85%AB,_%E3%81%8B%E3%81%98%E3%81%8B%E5%BA%B5,_%E6%97%85%E9%A4%A8%E8%97%A4%E5%B1%8B)_(2015-03-07_by_Eiji_Kikuta_@Pixabay_1366873).jpg"},
    scene: 'onsen',
    lat: 38.570, lng: 140.530,
    kinds: ['onsen', 'snow', 'history'],
    time: 'evening',
    best: [12, 1, 2],
    timing: { ref: 'sunset', offset: 30 },
    dest: '銀山温泉',
    official: { url: 'https://www.ginzanonsen.jp/', name: { en: 'Ginzan Onsen Official Site', ko: '긴잔 온천 공식 사이트', zh: '銀山溫泉官方網站', ja: '銀山温泉公式サイト' } },
    name: { en: 'Ginzan Onsen on a Snowy Evening', ko: '눈 내리는 저녁의 긴잔 온천', zh: '雪夜的銀山溫泉', ja: '雪の夜の銀山温泉' },
    area: { en: 'Obanazawa', ko: '오바나자와시', zh: '尾花澤市', ja: '尾花沢市' },
    summary: {
      en: 'Multi-storey wooden inns from the early 20th century face each other across a narrow river. At dusk the gas lamps glow against the snow.',
      ko: '좁은 강을 사이에 두고 20세기 초의 여러 층짜리 목조 료칸이 마주 서 있습니다. 해가 지면 가스등 불빛이 눈 위에 번집니다.',
      zh: '大正時代的多層木造旅館隔著窄窄的溪流相對而立。黃昏時分，煤氣燈的光映照在白雪上。',
      ja: '細い川をはさんで大正ロマンの木造多層の旅館が向かい合う。日暮れにはガス灯が雪景色を照らします。'
    },
    bestText: {
      en: 'Dec–Feb for snow. Blue hour, just after sunset, is when the lamps and the snow look best together.',
      ko: '눈 풍경은 12~2월. 해가 진 직후 하늘이 파랗게 물드는 시간에 등불과 눈이 가장 아름답습니다.',
      zh: '雪景在12～2月。日落後天色轉藍的時段，燈光與白雪最為相襯。',
      ja: '雪景色は12〜2月。日没直後、空が青く染まる時間帯が灯りと雪のいちばん美しいとき。'
    },
    viewpoint: { en: 'Bridges over the Ginzan River', ko: '긴잔강 위 다리', zh: '銀山川上的橋', ja: '銀山川にかかる橋' },
    warnings: [
      {
        en: 'In winter, entry for visitors not staying overnight is restricted, especially in the evening. Check the official information before you plan a day trip.',
        ko: '겨울에는 숙박하지 않는 방문객의 출입이, 특히 저녁 시간에 제한됩니다. 당일치기를 계획한다면 공식 정보를 확인하세요.',
        zh: '冬季對非住宿旅客的進入設有限制，晚間尤其嚴格。打算當天來回的話，請先查看官方資訊。',
        ja: '冬は宿泊しない観光客の立ち入りが、特に夕方以降は制限されています。日帰りの場合は公式情報を確認してください。'
      },
      {
        en: 'Heavy snow is common. Wear waterproof boots with good grip, and check the bus from Oishida Station.',
        ko: '폭설이 잦습니다. 미끄럼 방지가 되는 방수 부츠를 신고, 오이시다역에서 출발하는 버스 시간을 확인하세요.',
        zh: '這裡經常下大雪。請穿防水防滑的靴子，並確認從大石田站出發的巴士時刻。',
        ja: '大雪になることが多い地域です。防水で滑りにくい靴を履き、大石田駅からのバスの時刻を確認しましょう。'
      }
    ],
    stays: [
      { name: { en: 'Ginzan Onsen (ryokan)', ko: '긴잔 온천 (료칸)', zh: '銀山溫泉（旅館）', ja: '銀山温泉（旅館）' }, mins: 5, mode: 'walk', query: '銀山温泉 旅館' },
      { name: { en: 'Obanazawa', ko: '오바나자와', zh: '尾花澤', ja: '尾花沢' }, mins: 25, mode: 'taxi', query: '尾花沢 宿泊' },
      { name: { en: 'Oishida (JR Oishida Sta.)', ko: '오이시다 (JR 오이시다역)', zh: '大石田（JR大石田站）', ja: '大石田（JR大石田駅）' }, mins: 40, mode: 'bus', query: '大石田駅 宿泊' }
    ],
    foods: [
      { name: { en: 'Yamagata soba', ko: '야마가타 소바', zh: '山形蕎麥麵', ja: '山形のそば' }, months: ALL_MONTHS, desc: { en: 'Firm, rustic buckwheat noodles — this corner of Yamagata is soba country.', ko: '탄력 있고 투박한 메밀국수. 야마가타의 이 일대는 소바의 고장입니다.', zh: '口感紮實、風味樸實的蕎麥麵，這一帶是山形有名的蕎麥麵之鄉。', ja: 'コシのある田舎そば。このあたりは山形でも有数のそばどころ。' } },
      { name: { en: 'Yamagata beef', ko: '야마가타규', zh: '山形牛', ja: '山形牛' }, months: ALL_MONTHS, desc: { en: 'Richly marbled wagyu raised in the prefecture.', ko: '현 안에서 키운 마블링이 풍부한 와규.', zh: '在山形縣內飼育、油花豐富的和牛。', ja: '県内で育てられた、霜降りの美しい和牛。' } },
      { name: { en: 'Yamagata sake', ko: '야마가타 사케', zh: '山形清酒', ja: '山形の地酒' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Yamagata is one of Japan\'s most respected sake regions.', ko: '야마가타는 일본에서 손꼽히는 사케 산지입니다.', zh: '山形是日本數一數二的清酒產地。', ja: '山形は全国でも評価の高い日本酒どころ。' } }
    ],
    foodArea: '銀山温泉 尾花沢'
  },
  {
    id: 'oirase',
    region: 'tohoku',
    pref: TOHOKU_AOMORI,
    kids: {
      level: 'caution',
      note: {
        en: 'The trail is mostly flat but runs right beside fast water and can be slippery. Hold small children\'s hands.',
        ko: '산책로는 대체로 평탄하지만 물살이 빠른 계류 바로 옆이고 미끄러울 수 있습니다. 어린아이의 손을 잡아 주세요.',
        zh: '步道大致平坦，但緊鄰湍急的溪流且容易濕滑。請牽好年幼孩子的手。',
        ja: '遊歩道はほぼ平坦ですが、流れの速い渓流のすぐ横で滑りやすい所もあります。小さな子どもとは手をつなぎましょう。'
      }
    },
    photo: {"file": "assets/photos/oirase.webp", "title": "Oirase Stream, Towada-Hachimantai National Park, Japan", "author": "OKJaguar", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Oirase_Stream,_Towada-Hachimantai_National_Park,_Japan.jpg"},
    scene: 'falls',
    lat: 40.540, lng: 140.960,
    kinds: ['nature'],
    time: 'day',
    best: [5, 6, 10],
    timing: { ref: 'fixed', at: 540 },
    dest: '奥入瀬渓流 石ヶ戸',
    official: { url: 'https://towadako.or.jp/towadako-oirase/', name: { en: 'Towadako National Park Association', ko: '도와다호 국립공원협회', zh: '十和田湖國立公園協會', ja: '十和田湖国立公園協会' } },
    name: { en: 'Oirase Gorge', ko: '오이라세 계류', zh: '奧入瀨溪流', ja: '奥入瀬渓流' },
    area: { en: 'Towada', ko: '도와다시', zh: '十和田市', ja: '十和田市' },
    summary: {
      en: 'A clear stream flowing out of Lake Towada through mossy rocks, rapids and waterfalls, with a walking trail along much of its length.',
      ko: '도와다호에서 흘러나온 맑은 물이 이끼 낀 바위와 여울, 폭포 사이를 지나갑니다. 물길을 따라 산책로가 이어집니다.',
      zh: '從十和田湖流出的清澈溪水，穿過長滿青苔的岩石、急流與瀑布，沿岸有步道可以一路漫步。',
      ja: '十和田湖から流れ出る清流が、苔むした岩や急流、滝のあいだを流れる。川沿いに遊歩道が続きます。'
    },
    bestText: {
      en: 'Fresh green in May–Jun; autumn colours usually from late Oct.',
      ko: '신록은 5~6월, 단풍은 보통 10월 하순부터입니다.',
      zh: '5～6月新綠；楓紅通常從10月下旬開始。',
      ja: '新緑は5〜6月、紅葉は例年10月下旬ごろから。'
    },
    viewpoint: { en: 'Ashura-no-Nagare rapids', ko: '아수라노나가레 급류', zh: '阿修羅之流', ja: '阿修羅の流れ' },
    warnings: [
      {
        en: 'Buses along the gorge are seasonal and infrequent, especially in winter. Check the timetable before you go.',
        ko: '계류를 따라 운행하는 버스는 계절에 따라 다르고 편수가 적으며, 겨울에는 특히 적습니다. 출발 전 시간표를 확인하세요.',
        zh: '沿溪流行駛的巴士依季節調整且班次少，冬季尤其稀少。出發前請確認時刻表。',
        ja: '渓流沿いのバスは季節運行で本数が少なく、冬は特に限られます。時刻表を確認してください。'
      },
      {
        en: 'Bears live in this forest. Stay on the trail, make noise as you walk and follow any local warnings.',
        ko: '이 숲에는 곰이 서식합니다. 산책로를 벗어나지 말고, 소리를 내며 걷고, 현지 안내에 따르세요.',
        zh: '這片森林有熊出沒。請不要離開步道，行走時發出聲響，並遵守當地的警示。',
        ja: 'この森にはクマが生息しています。遊歩道を外れず、音を出しながら歩き、現地の注意情報に従ってください。'
      }
    ],
    stays: [
      { name: { en: 'Oirase Gorge (hotels along the stream)', ko: '오이라세 계류 (계류 주변 호텔)', zh: '奧入瀨溪流（溪畔飯店）', ja: '奥入瀬渓流（渓流沿いのホテル）' }, mins: 10, mode: 'bus', query: '奥入瀬渓流 ホテル' },
      { name: { en: 'Lake Towada (Yasumiya)', ko: '도와다호 (야스미야)', zh: '十和田湖（休屋）', ja: '十和田湖（休屋）' }, mins: 30, mode: 'bus', query: '十和田湖 休屋 宿泊' }
    ],
    foods: [
      { name: { en: 'Towada barayaki', ko: '도와다 바라야키', zh: '十和田燒肉片', ja: '十和田バラ焼き' }, months: ALL_MONTHS, desc: { en: 'Beef belly and onions grilled in a sweet soy-based sauce.', ko: '소고기 갈빗살과 양파를 달콤한 간장 양념에 구운 요리.', zh: '牛五花和洋蔥以甜鹹醬油醬汁拌炒烤製。', ja: '牛バラ肉と玉ねぎを甘辛いたれで焼くご当地グルメ。' } },
      { name: { en: 'Lake Towada himemasu', ko: '도와다호 히메마스', zh: '十和田湖姬鱒', ja: '十和田湖のヒメマス' }, months: [5, 6, 7, 8, 9, 10], desc: { en: 'A delicate lake salmon, served grilled or as sashimi.', ko: '담백한 호수 송어로, 구이나 회로 즐깁니다.', zh: '肉質細緻的湖產鱒魚，可鹽烤或做成生魚片。', ja: '上品な味わいの湖の鱒。塩焼きや刺身で。' } },
      { name: { en: 'Aomori apples', ko: '아오모리 사과', zh: '青森蘋果', ja: '青森りんご' }, months: [9, 10, 11, 12], desc: { en: 'Aomori grows more apples than anywhere else in Japan.', ko: '아오모리는 일본 최대의 사과 산지입니다.', zh: '青森是日本產量第一的蘋果產地。', ja: '青森は日本一のりんごの産地。' } }
    ],
    foodArea: '奥入瀬 十和田湖'
  },
  {
    id: 'zao-juhyo',
    region: 'tohoku',
    pref: TOHOKU_YAMAGATA,
    kids: {
      level: 'caution',
      note: {
        en: 'The summit is bitterly cold and windy. Dress children in full ski wear and keep visits short.',
        ko: '정상은 매우 춥고 바람이 강합니다. 아이에게 스키복을 제대로 입히고 짧게 머무르세요.',
        zh: '山頂非常寒冷且風大。請讓孩子穿上完整的滑雪裝備，並縮短停留時間。',
        ja: '山頂は非常に寒く風も強いです。子どもにはスキーウェアを着せ、滞在は短めにしましょう。'
      }
    },
    photo: {"file": "assets/photos/zao-juhyo.webp", "title": "Snow Monsters, Zao Onsen Ski Resort", "author": "ZAO Ropeway", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0", "page": "https://commons.wikimedia.org/wiki/File:Snow_Monsters,_Zao_Onsen_Ski_Resort.jpg"},
    scene: 'clouds',
    lat: 38.1547, lng: 140.4311,
    kinds: ['snow', 'clouds', 'nature'],
    time: 'day',
    best: [1, 2],
    timing: { ref: 'fixed', at: 600 },
    dest: '蔵王ロープウェイ 地蔵山頂駅',
    official: { url: 'https://zaoropeway.co.jp/winter/index.php', name: { en: 'Zao Ropeway', ko: '자오 로프웨이', zh: '藏王纜車', ja: '蔵王ロープウェイ' } },
    name: { en: 'Zao Snow Monsters', ko: '자오의 스노 몬스터', zh: '藏王樹冰', ja: '蔵王の樹氷' },
    area: { en: 'Zao Onsen', ko: '자오 온천', zh: '藏王溫泉', ja: '蔵王温泉' },
    summary: {
      en: 'Fir trees buried in wind-blown ice and snow until they look like a crowd of white giants — reached by ropeway from Zao Onsen.',
      ko: '바람에 실린 얼음과 눈에 뒤덮인 전나무들이 하얀 거인 무리처럼 서 있습니다. 자오 온천에서 로프웨이로 올라갑니다.',
      zh: '冷杉被強風吹來的冰雪層層包覆，宛如一群白色巨人。從藏王溫泉搭乘纜車上山。',
      ja: '風に運ばれた氷と雪に覆われたアオモリトドマツが、白い巨人の群れのように並ぶ。蔵王温泉からロープウェイで上がります。'
    },
    bestText: {
      en: 'Jan–Feb, when the ice is thickest. On set winter evenings the trees are lit up — check the dates.',
      ko: '얼음이 가장 두꺼운 1~2월. 겨울철 정해진 날 저녁에는 라이트업도 있으니 일정을 확인하세요.',
      zh: '樹冰最厚實的1～2月。冬季特定日子的晚上會點燈，請確認日期。',
      ja: '樹氷が最も大きく育つ1〜2月。冬の決まった日の夜にはライトアップもあるので日程を確認しましょう。'
    },
    viewpoint: { en: 'Jizo Sancho Station (summit of the ropeway)', ko: '지조산초역 (로프웨이 정상)', zh: '地藏山頂站（纜車山頂）', ja: '地蔵山頂駅' },
    warnings: [
      {
        en: 'Temperatures at the top often fall far below freezing, and blizzards are common. Wear full winter gear, gloves and goggles.',
        ko: '정상은 기온이 영하 한참 아래로 떨어지는 일이 많고 눈보라도 잦습니다. 방한복, 장갑, 고글을 갖추세요.',
        zh: '山頂氣溫常遠低於零度，也經常有暴風雪。請穿戴完整的防寒衣物、手套與護目鏡。',
        ja: '山頂は氷点下を大きく下回ることが多く、吹雪も珍しくありません。防寒着・手袋・ゴーグルを用意してください。'
      },
      {
        en: 'The ropeway can stop in strong wind. Check its operating status on the day.',
        ko: '강풍이 불면 로프웨이가 멈출 수 있습니다. 당일 운행 상황을 확인하세요.',
        zh: '強風時纜車可能停駛，請在當天確認運行狀況。',
        ja: '強風でロープウェイが運休することがあります。当日の運行状況を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Zao Onsen', ko: '자오 온천', zh: '藏王溫泉', ja: '蔵王温泉' }, mins: 30, mode: 'cable', query: '蔵王温泉 旅館' },
      { name: { en: 'Yamagata city', ko: '야마가타 시내', zh: '山形市區', ja: '山形市街' }, mins: 70, mode: 'bus', query: '山形駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Tama konnyaku', ko: '다마콘냐쿠', zh: '玉蒟蒻', ja: '玉こんにゃく' }, months: ALL_MONTHS, desc: { en: 'Round konjac balls simmered in soy sauce and served on a skewer.', ko: '동그란 곤약을 간장에 조려 꼬치에 꽂은 간식.', zh: '把圓球狀的蒟蒻用醬油燉煮後串起來的小吃。', ja: '丸いこんにゃくを醤油で煮て串に刺した山形の名物。' } },
      { name: { en: 'Yamagata soba', ko: '야마가타 소바', zh: '山形蕎麥麵', ja: '山形のそば' }, months: ALL_MONTHS, desc: { en: 'Firm, rustic buckwheat noodles from a soba-loving prefecture.', ko: '소바를 사랑하는 고장의 탄력 있고 투박한 메밀국수.', zh: '來自熱愛蕎麥麵之地，口感紮實的樸實蕎麥麵。', ja: 'そば好きの県ならではの、コシのある田舎そば。' } },
      { name: { en: 'Yamagata sake', ko: '야마가타 사케', zh: '山形清酒', ja: '山形の地酒' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'A warm cup after the cold summit — Yamagata is a top sake region.', ko: '추운 정상에서 내려와 마시는 따뜻한 한 잔. 야마가타는 손꼽히는 사케 산지입니다.', zh: '從寒冷的山頂下來後來一杯溫酒，山形是知名的清酒產地。', ja: '寒い山頂のあとに一杯。山形は名高い日本酒どころ。' } }
    ],
    foodArea: '蔵王温泉'
  }
);

// 東北地方の景色（宮城県・秋田県・岩手県・福島県ほか）
var TOHOKU_MIYAGI = { en: 'Miyagi', ko: '미야기현', zh: '宮城縣', ja: '宮城県' };
var TOHOKU_AKITA = { en: 'Akita', ko: '아키타현', zh: '秋田縣', ja: '秋田県' };
var TOHOKU_IWATE = { en: 'Iwate', ko: '이와테현', zh: '岩手縣', ja: '岩手県' };
var TOHOKU_FUKUSHIMA = { en: 'Fukushima', ko: '후쿠시마현', zh: '福島縣', ja: '福島県' };

SPOTS.push(
  {
    id: 'matsushima',
    region: 'tohoku',
    pref: TOHOKU_MIYAGI,
    kids: {
      level: 'ok',
      note: {
        en: 'Easy for families. Hold hands near the quays and on the red bridges to the islets.',
        ko: '가족 여행으로도 무난합니다. 선착장 주변과 작은 섬으로 이어지는 붉은 다리에서는 아이 손을 잡아 주세요.',
        zh: '適合全家同遊。在碼頭附近和通往小島的紅橋上，請牽好孩子的手。',
        ja: '家族連れでも回りやすい場所です。桟橋付近や島へ渡る赤い橋では子どもと手をつなぎましょう。'
      }
    },
    photo: {"file": "assets/photos/matsushima.webp", "title": "Miyagi-Landscape of cherry blossoms and Matsushima Bay-xl", "author": "Makoto_Lab", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0", "page": "https://commons.wikimedia.org/wiki/File:Miyagi-Landscape_of_cherry_blossoms_and_Matsushima_Bay-xl.jpg"},
    scene: 'sea',
    lat: 38.3673, lng: 141.0529,
    kinds: ['sea', 'nature'],
    time: 'day',
    best: [4, 5, 10, 11],
    timing: { ref: 'fixed', at: 600 },
    dest: '西行戻しの松公園',
    official: { url: 'https://www.matsushima-kanko.com/', name: { en: 'Matsushima Tourism Association', ko: '마쓰시마 관광협회', zh: '松島觀光協會', ja: '松島観光協会' } },
    name: { en: 'Matsushima Bay', ko: '마쓰시마만', zh: '松島灣', ja: '松島湾' },
    area: { en: 'Matsushima', ko: '마쓰시마정', zh: '松島町', ja: '松島町' },
    summary: {
      en: 'Over 200 small pine-topped islands scattered across a calm bay — long counted among Japan\'s three most celebrated views.',
      ko: '잔잔한 만에 소나무를 인 작은 섬 200여 개가 흩어져 있습니다. 예로부터 일본 3대 절경 중 하나로 꼽혀 온 풍경입니다.',
      zh: '平靜的海灣上散布著兩百多座長滿松樹的小島，自古就被譽為「日本三景」之一。',
      ja: '穏やかな湾に、松をいただく大小200余りの島々が浮かぶ。古くから日本三景のひとつに数えられてきた眺めです。'
    },
    bestText: {
      en: 'Beautiful all year. In mid-April the hilltop park above the bay is usually covered in cherry blossom; Oct–Nov brings clear autumn skies.',
      ko: '사계절 내내 아름답습니다. 4월 중순 무렵에는 만을 내려다보는 언덕 공원이 벚꽃으로 덮이고, 10~11월에는 맑은 가을 하늘이 펼쳐집니다.',
      zh: '四季皆美。4月中旬前後，俯瞰海灣的山丘公園通常開滿櫻花；10～11月則有清爽的秋日晴空。',
      ja: '一年中美しい眺め。湾を見下ろす丘の公園は例年4月中旬ごろ桜に包まれ、10〜11月は澄んだ秋空が楽しめます。'
    },
    viewpoint: { en: 'Saigyo Modoshi no Matsu Park', ko: '사이교모도시노마쓰 공원', zh: '西行戾之松公園', ja: '西行戻しの松公園' },
    warnings: [
      {
        en: 'Sightseeing cruises around the islands can be cancelled in bad weather. Check the operating status on the day.',
        ko: '섬을 도는 유람선은 날씨가 나쁘면 결항될 수 있습니다. 당일 운항 상황을 확인하세요.',
        zh: '環島遊覽船遇到天候不佳時可能停航，請在當天確認航行狀況。',
        ja: '島めぐりの遊覧船は悪天候で欠航することがあります。当日の運航状況を確認してください。'
      },
      {
        en: 'The hilltop park is a 20-minute uphill walk from Matsushima-Kaigan Station, and it gets crowded in cherry season.',
        ko: '언덕 위 공원은 마쓰시마카이간역에서 오르막길로 걸어서 20분 정도이며, 벚꽃 철에는 붐빕니다.',
        zh: '山丘上的公園從松島海岸站步行上坡約20分鐘，賞櫻季節人潮擁擠。',
        ja: '丘の上の公園までは松島海岸駅から上り坂を歩いて約20分。桜の時期は混雑します。'
      }
    ],
    stays: [
      { name: { en: 'Matsushima Kaigan', ko: '마쓰시마카이간', zh: '松島海岸', ja: '松島海岸' }, mins: 20, mode: 'walk', query: '松島海岸 ホテル' },
      { name: { en: 'Sendai', ko: '센다이', zh: '仙台', ja: '仙台' }, mins: 40, mode: 'train', query: '仙台駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Matsushima oysters', ko: '마쓰시마 굴', zh: '松島牡蠣', ja: '松島の牡蠣' }, months: [10, 11, 12, 1, 2, 3], desc: { en: 'Plump oysters farmed in the bay, eaten grilled, fried or in a hot pot.', ko: '만에서 양식한 통통한 굴. 구이, 튀김, 전골로 즐깁니다.', zh: '在灣內養殖的肥美牡蠣，可烤、可炸，也能煮成火鍋。', ja: '湾内で育つぷりっとした牡蠣。焼き牡蠣やカキフライ、鍋で。' } },
      { name: { en: 'Sasa-kamaboko', ko: '사사카마보코', zh: '笹蒲鉾', ja: '笹かまぼこ' }, months: ALL_MONTHS, desc: { en: 'Bamboo-leaf-shaped fish cake, often grilled fresh in front of you.', ko: '조릿대 잎 모양의 어묵. 눈앞에서 구워 주는 곳도 많습니다.', zh: '做成竹葉形狀的魚板，很多店會現烤現賣。', ja: '笹の葉の形をした宮城名物のかまぼこ。焼きたてを味わえる店も。' } },
      { name: { en: 'Sendai gyutan', ko: '센다이 규탄', zh: '仙台牛舌', ja: '仙台の牛たん' }, months: ALL_MONTHS, desc: { en: 'Thick-cut grilled beef tongue, Sendai\'s signature dish.', ko: '두툼하게 썰어 구운 소 혀. 센다이를 대표하는 음식입니다.', zh: '切成厚片炭烤的牛舌，是仙台的代表美食。', ja: '厚切りの牛たん焼き。仙台を代表する味です。' } }
    ],
    foodArea: '松島海岸'
  },
  {
    id: 'kakunodate',
    region: 'tohoku',
    pref: TOHOKU_AKITA,
    kids: {
      level: 'ok',
      note: {
        en: 'Flat, easy streets. Cars share some roads, and crowds are heavy at peak bloom.',
        ko: '평탄해서 걷기 쉽습니다. 일부 길은 차도 다니고, 만개 시기에는 사람이 매우 많습니다.',
        zh: '街道平坦好走。部分道路有車輛通行，盛開時節人潮很多。',
        ja: '平坦で歩きやすい通りです。車も通る道があり、満開の時期は大変混雑します。'
      }
    },
    photo: {"file": "assets/photos/kakunodate.webp", "title": "Cherry Trees in Kakunodate - panoramio", "author": "Koichi Shibata", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Cherry_Trees_in_Kakunodate_-_panoramio.jpg"},
    scene: 'town',
    lat: 39.597, lng: 140.563,
    kinds: ['flowers', 'history'],
    time: 'day',
    best: [4, 5],
    timing: { ref: 'fixed', at: 480 },
    dest: '角館武家屋敷通り',
    official: { url: 'https://tazawako-kakunodate.com/spots/5996/', name: { en: 'Tazawako-Kakunodate Tourism Association', ko: '다자와코·가쿠노다테 관광협회', zh: '田澤湖・角館觀光協會', ja: '田沢湖・角館観光協会' } },
    name: { en: 'Kakunodate Weeping Cherries', ko: '가쿠노다테의 수양벚나무', zh: '角館的垂枝櫻', ja: '角館のしだれ桜' },
    area: { en: 'Kakunodate, Semboku', ko: '센보쿠시 가쿠노다테', zh: '仙北市角館', ja: '仙北市角館' },
    summary: {
      en: 'Pale-pink weeping cherries spill over the black wooden fences of a samurai district laid out in the 17th century. Nearby, the riverbank is lined with a long tunnel of blossom.',
      ko: '17세기에 조성된 무가 저택 거리의 검은 판자 담장 위로 연분홍 수양벚나무가 늘어집니다. 근처 강둑에는 길게 이어지는 벚꽃 터널도 있습니다.',
      zh: '淡粉色的垂枝櫻從17世紀規劃的武家屋敷街黑色木板牆上垂落。附近的河堤還有綿延很長的櫻花隧道。',
      ja: '江戸時代初期に町割りされた武家屋敷通りの黒板塀に、淡いピンクのしだれ桜が枝を垂らす。近くの川沿いには長い桜並木も続きます。'
    },
    bestText: {
      en: 'Usually late April into early May. Go early in the morning, before the tour groups arrive.',
      ko: '보통 4월 하순부터 5월 초순까지입니다. 단체 관광객이 오기 전인 이른 아침이 좋습니다.',
      zh: '一般在4月下旬到5月上旬。建議趁旅行團抵達前的清晨前往。',
      ja: '例年4月下旬〜5月上旬。団体客が来る前の朝早い時間がおすすめです。'
    },
    viewpoint: { en: 'Bukeyashiki Street and the Hinokinai River bank', ko: '부케야시키 거리와 히노키나이강 강둑', zh: '武家屋敷街與檜木內川河堤', ja: '武家屋敷通りと檜木内川堤' },
    warnings: [
      {
        en: 'Bloom dates shift from year to year. Check the cherry blossom forecast before you book.',
        ko: '개화 시기는 해마다 달라집니다. 예약 전에 벚꽃 개화 예보를 확인하세요.',
        zh: '每年的花期都不同，訂房前請先查看櫻花開花預測。',
        ja: '開花時期は年によって変わります。予約の前に桜の開花予想を確認してください。'
      },
      {
        en: 'Rooms in Kakunodate fill up fast in cherry season. Book early or stay in Akita or at Lake Tazawa.',
        ko: '벚꽃 철에는 가쿠노다테의 숙소가 빨리 찹니다. 일찍 예약하거나 아키타나 다자와호에 묵으세요.',
        zh: '賞櫻季節角館的住宿很快就會客滿。請提早預訂，或改住秋田市區、田澤湖。',
        ja: '桜の時期は角館の宿がすぐに埋まります。早めに予約するか、秋田市や田沢湖に泊まりましょう。'
      }
    ],
    stays: [
      { name: { en: 'Kakunodate', ko: '가쿠노다테', zh: '角館', ja: '角館' }, mins: 20, mode: 'walk', query: '角館 宿泊' },
      { name: { en: 'Lake Tazawa', ko: '다자와호', zh: '田澤湖', ja: '田沢湖' }, mins: 15, mode: 'train', query: '田沢湖 宿泊' },
      { name: { en: 'Akita city', ko: '아키타 시내', zh: '秋田市區', ja: '秋田市街' }, mins: 45, mode: 'train', query: '秋田駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Inaniwa udon', ko: '이나니와 우동', zh: '稻庭烏龍麵', ja: '稲庭うどん' }, months: ALL_MONTHS, desc: { en: 'Thin, silky hand-stretched udon from southern Akita, often served cold.', ko: '아키타 남부에서 만드는 가늘고 매끄러운 수타 우동. 차갑게 먹는 경우가 많습니다.', zh: '秋田南部手工拉製的細烏龍麵，口感滑順，常做成冷麵。', ja: '秋田県南部の、細くなめらかな手延べうどん。冷たいざるで食べることが多い。' } },
      { name: { en: 'Kiritanpo', ko: '기리탄포', zh: '米棒', ja: 'きりたんぽ' }, months: ALL_MONTHS, desc: { en: 'Pounded rice grilled on cedar sticks, eaten toasted with miso or in a chicken hot pot.', ko: '으깬 밥을 삼나무 꼬치에 감아 구운 것. 미소를 발라 굽거나 닭고기 전골에 넣어 먹습니다.', zh: '把搗過的米飯捲在杉木棒上烤成，可塗味噌烤，或放進雞肉火鍋裡。', ja: 'つぶしたご飯を杉の棒に巻いて焼いた秋田名物。味噌を塗って焼いたり、鶏の鍋に入れたり。' } },
      { name: { en: 'Akita sake', ko: '아키타 사케', zh: '秋田清酒', ja: '秋田の地酒' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Akita is a major rice and sake region with a long brewing tradition.', ko: '아키타는 오랜 양조 전통을 지닌 대표적인 쌀과 사케 산지입니다.', zh: '秋田是重要的稻米與清酒產地，釀酒歷史悠久。', ja: '秋田は米どころ・酒どころとして長い酒造りの伝統があります。' } }
    ],
    foodArea: '角館'
  },
  {
    id: 'hirosaki-sakura',
    region: 'tohoku',
    pref: TOHOKU_AOMORI,
    kids: {
      level: 'ok',
      note: {
        en: 'Wide park paths, but very crowded during the festival and the moats are close by. Keep children within reach after dark.',
        ko: '공원 길은 넓지만 축제 기간에는 매우 붐비고 해자가 가깝습니다. 어두워진 뒤에는 아이를 곁에 두세요.',
        zh: '公園步道寬敞，但祭典期間非常擁擠，護城河也就在旁邊。天黑後請讓孩子待在身邊。',
        ja: '園内の道は広いものの、まつり期間は大変混雑し、すぐそばに堀があります。暗くなってからは子どもから目を離さないで。'
      }
    },
    photo: {"file": "assets/photos/hirosaki-sakura.webp", "title": "Cherry blossoms along the moat of Hirosaki Castle at night 20260420a", "author": "掬茶", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Cherry_blossoms_along_the_moat_of_Hirosaki_Castle_at_night_20260420a.jpg"},
    scene: 'night',
    lat: 40.6080, lng: 140.4637,
    kinds: ['flowers', 'night', 'history'],
    time: 'evening',
    best: [4, 5],
    timing: { ref: 'sunset', offset: 30 },
    dest: '弘前公園',
    official: { url: 'https://www.hirosakipark.jp/sakura/', name: { en: 'Hirosaki Park Official Site (Hirosaki City)', ko: '히로사키 공원 공식 사이트 (히로사키시)', zh: '弘前公園官方網站（弘前市）', ja: '弘前公園総合情報（弘前市）' } },
    name: { en: 'Hirosaki Castle Cherry Blossoms', ko: '히로사키성의 벚꽃', zh: '弘前城櫻花', ja: '弘前城の桜' },
    area: { en: 'Hirosaki', ko: '히로사키시', zh: '弘前市', ja: '弘前市' },
    summary: {
      en: 'Thousands of cherry trees surround an original Edo-period castle keep. In the evening the blossoms over the moats are lit up and reflected in the water.',
      ko: '에도 시대부터 남아 있는 천수각을 수천 그루의 벚나무가 둘러쌉니다. 저녁이 되면 해자 위로 늘어진 벚꽃에 조명이 켜지고 물에 비칩니다.',
      zh: '數千棵櫻花樹環繞著保存至今的江戶時代天守。入夜後，護城河上的櫻花點燈，倒映在水面上。',
      ja: '江戸時代から残る天守を数千本の桜が囲む。夕方からは堀にかかる桜がライトアップされ、水面に映ります。'
    },
    bestText: {
      en: 'Usually late April. After the petals fall, the moats can turn pink with floating blossom. Evenings, just after sunset, are the most magical.',
      ko: '보통 4월 하순입니다. 꽃잎이 지면 해자 수면이 분홍빛 꽃잎으로 뒤덮이기도 합니다. 해 질 녘 직후의 저녁이 가장 환상적입니다.',
      zh: '一般在4月下旬。花瓣飄落後，護城河面有時會鋪滿粉紅色的花筏。日落後不久的傍晚最為夢幻。',
      ja: '例年4月下旬。散り始めると堀の水面が花びらで埋まる「花筏」が見られることも。日没直後の夕景がいちばん幻想的です。'
    },
    viewpoint: { en: 'West moat (Nishibori) cherry tunnel', ko: '서쪽 해자(니시보리)의 벚꽃 터널', zh: '西濠的櫻花隧道', ja: '西濠の桜のトンネル' },
    warnings: [
      {
        en: 'Bloom and festival dates change every year. Check the official Hirosaki Cherry Blossom Festival information and the bloom forecast.',
        ko: '개화 시기와 축제 일정은 해마다 바뀝니다. 히로사키 벚꽃 축제 공식 정보와 개화 예보를 확인하세요.',
        zh: '花期與祭典日期每年都不同，請查看弘前櫻花祭的官方資訊與開花預測。',
        ja: '開花時期やまつりの日程は毎年変わります。弘前さくらまつりの公式情報と開花予想を確認してください。'
      },
      {
        en: 'Hotels in Hirosaki book out early for the festival. Reserve well ahead, or stay in Aomori city.',
        ko: '축제 기간에는 히로사키의 호텔이 일찍 마감됩니다. 넉넉히 미리 예약하거나 아오모리 시내에 묵으세요.',
        zh: '祭典期間弘前的飯店很早就會訂滿。請及早預訂，或改住青森市區。',
        ja: 'まつりの時期は弘前のホテルが早くから満室になります。早めに予約するか、青森市内に泊まりましょう。'
      }
    ],
    stays: [
      { name: { en: 'Central Hirosaki', ko: '히로사키 시내', zh: '弘前市中心', ja: '弘前市中心部' }, mins: 15, mode: 'walk', query: '弘前 ホテル' },
      { name: { en: 'Hirosaki Station area', ko: '히로사키역 주변', zh: '弘前站周邊', ja: '弘前駅周辺' }, mins: 15, mode: 'bus', query: '弘前駅 ホテル' },
      { name: { en: 'Aomori city', ko: '아오모리 시내', zh: '青森市區', ja: '青森市街' }, mins: 45, mode: 'train', query: '青森駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Hirosaki apple pie', ko: '히로사키 애플파이', zh: '弘前蘋果派', ja: '弘前のアップルパイ' }, months: ALL_MONTHS, desc: { en: 'Hirosaki sits in Japan\'s biggest apple-growing area, and many cafes and bakeries bake their own apple pie.', ko: '히로사키는 일본 최대의 사과 산지에 있어, 직접 애플파이를 굽는 카페와 빵집이 많습니다.', zh: '弘前位於日本最大的蘋果產地，許多咖啡館和麵包店都有自家烘焙的蘋果派。', ja: '日本一のりんご産地にある弘前では、多くのカフェやパン屋が自慢のアップルパイを焼いています。' } },
      { name: { en: 'Kaiyaki miso', ko: '가이야키 미소', zh: '貝燒味噌', ja: '貝焼き味噌' }, months: ALL_MONTHS, desc: { en: 'Egg, miso and seafood simmered in a large scallop shell — a Tsugaru home-style dish.', ko: '커다란 가리비 껍데기에 달걀과 미소, 해산물을 넣고 끓인 쓰가루 지방의 가정 요리.', zh: '把蛋、味噌和海鮮放進大扇貝殼中燉煮，是津輕地方的家常菜。', ja: '大きなホタテの貝殻で卵と味噌、魚介を煮る津軽の郷土料理。' } },
      { name: { en: 'Tsugaru sake', ko: '쓰가루 사케', zh: '津輕清酒', ja: '津軽の地酒' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Local sake from the breweries of the Tsugaru plain.', ko: '쓰가루 평야의 양조장에서 빚은 지역 사케.', zh: '津輕平原酒藏釀造的在地清酒。', ja: '津軽平野の酒蔵が醸す地酒。' } }
    ],
    foodArea: '弘前'
  },
  {
    id: 'yamadera',
    region: 'tohoku',
    pref: TOHOKU_YAMAGATA,
    kids: {
      level: 'caution',
      note: {
        en: 'About 1,000 uneven stone steps up a steep mountainside, with drops near the top. Not for strollers; small children may need carrying.',
        ko: '가파른 산비탈에 고르지 않은 돌계단이 약 1,000개 있고, 정상 부근에는 낭떠러지도 있습니다. 유모차는 갈 수 없고 어린아이는 안아야 할 수도 있습니다.',
        zh: '陡峭的山坡上有大約1,000級高低不平的石階，接近山頂處有斷崖。嬰兒車無法上山，年幼孩子可能需要抱著走。',
        ja: '急な山肌に不ぞろいな石段が約1,000段続き、上部には切り立った崖もあります。ベビーカーは不可、小さな子は抱っこが必要になることも。'
      }
    },
    photo: {"file": "assets/photos/yamadera.webp", "title": "Yamadera autumn (51967749247)", "author": "Raita Futo from Tokyo, Japan", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:Yamadera_autumn_(51967749247).jpg"},
    scene: 'basalt',
    lat: 38.3119, lng: 140.4348,
    kinds: ['history', 'nature'],
    time: 'day',
    best: [5, 6, 10, 11],
    timing: { ref: 'fixed', at: 540 },
    dest: '宝珠山立石寺',
    official: { url: 'https://rissyakuji.jp/', name: { en: 'Hojusan Risshakuji Temple', ko: '호주산 릿샤쿠지', zh: '寶珠山立石寺', ja: '宝珠山 立石寺' } },
    name: { en: 'Yamadera Mountain Temple', ko: '야마데라 산사', zh: '山寺（立石寺）', ja: '山寺（立石寺）' },
    area: { en: 'Yamadera, Yamagata city', ko: '야마가타시 야마데라', zh: '山形市山寺', ja: '山形市山寺' },
    summary: {
      en: 'A temple founded over 1,100 years ago, its halls perched on crags of a forested mountain. The poet Basho wrote his famous cicada haiku here.',
      ko: '1,100여 년 전에 세워진 절로, 숲이 우거진 산의 바위 절벽 곳곳에 전각이 자리합니다. 시인 바쇼가 매미를 노래한 유명한 하이쿠를 이곳에서 지었습니다.',
      zh: '創建於一千一百多年前的古寺，殿堂散落在林木蒼鬱的山間岩壁上。俳聖松尾芭蕉就是在這裡寫下著名的蟬之俳句。',
      ja: '1100年以上前に開かれた古刹。木々に覆われた山の岩場に堂が点在します。松尾芭蕉が「閑さや岩にしみ入る蝉の声」と詠んだ地です。'
    },
    bestText: {
      en: 'Fresh green in May–Jun; autumn colours usually late Oct to early Nov. Start the climb in the morning while it is cool and quiet.',
      ko: '신록은 5~6월, 단풍은 보통 10월 하순~11월 초순입니다. 선선하고 한적한 오전에 오르기 시작하세요.',
      zh: '5～6月新綠；楓紅通常在10月下旬到11月上旬。建議趁上午涼爽、人少時開始爬。',
      ja: '新緑は5〜6月、紅葉は例年10月下旬〜11月上旬。涼しく静かな午前中に登り始めるのがおすすめ。'
    },
    viewpoint: { en: 'Godaido hall, overlooking the valley', ko: '계곡을 내려다보는 고다이도', zh: '俯瞰山谷的五大堂', ja: '谷を見下ろす五大堂' },
    warnings: [
      {
        en: 'Allow about 2 hours for the round trip and wear sturdy shoes. In winter the steps can be icy — check conditions before you go.',
        ko: '왕복 2시간 정도를 잡고 튼튼한 신발을 신으세요. 겨울에는 계단이 얼 수 있으니 출발 전에 상황을 확인하세요.',
        zh: '來回請預留約2小時，並穿著好走的鞋子。冬季石階可能結冰，出發前請確認狀況。',
        ja: '往復2時間ほど見ておき、歩きやすい靴で。冬は石段が凍結することがあるので、事前に状況を確認してください。'
      },
      {
        en: 'Opening hours and the entrance fee can change. Check the temple\'s official information.',
        ko: '참배 시간과 입산료는 바뀔 수 있습니다. 절의 공식 정보를 확인하세요.',
        zh: '參拜時間與入山費可能變動，請查看寺方的官方資訊。',
        ja: '参拝時間や入山料は変わることがあります。寺の公式情報を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Yamagata city', ko: '야마가타 시내', zh: '山形市區', ja: '山形市街' }, mins: 20, mode: 'train', query: '山形駅 ホテル' },
      { name: { en: 'Tendo Onsen', ko: '덴도 온천', zh: '天童溫泉', ja: '天童温泉' }, mins: 25, mode: 'taxi', query: '天童温泉 旅館' },
      { name: { en: 'Sendai', ko: '센다이', zh: '仙台', ja: '仙台' }, mins: 60, mode: 'train', query: '仙台駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Tama konnyaku', ko: '다마콘냐쿠', zh: '玉蒟蒻', ja: '玉こんにゃく' }, months: ALL_MONTHS, desc: { en: 'Soy-simmered konjac balls on a skewer — a classic snack at the foot of the steps.', ko: '간장에 조린 곤약 꼬치. 돌계단 아래에서 즐기는 대표 간식입니다.', zh: '用醬油燉煮的蒟蒻丸子串，是石階入口附近的經典小吃。', ja: '醤油で煮たこんにゃくの串。登り口で味わう定番のおやつ。' } },
      { name: { en: 'Imoni', ko: '이모니', zh: '芋煮', ja: '芋煮' }, months: [9, 10, 11], desc: { en: 'A hearty taro and beef stew that Yamagata people cook outdoors in autumn.', ko: '토란과 소고기를 넣은 든든한 국물 요리. 야마가타 사람들은 가을에 야외에서 끓여 먹습니다.', zh: '用芋頭和牛肉燉煮的暖胃湯品，山形人秋天會在戶外一起煮來吃。', ja: '里芋と牛肉の山形の秋の味。河原で鍋を囲む「芋煮会」が風物詩。' } },
      { name: { en: 'Yamagata soba', ko: '야마가타 소바', zh: '山形蕎麥麵', ja: '山形のそば' }, months: ALL_MONTHS, desc: { en: 'Firm, rustic buckwheat noodles — a good reward after the climb.', ko: '탄력 있고 투박한 메밀국수. 등산 후에 먹기 좋습니다.', zh: '口感紮實的樸實蕎麥麵，很適合登山後來一碗。', ja: 'コシのある田舎そば。石段を登ったあとのごほうびに。' } }
    ],
    foodArea: '山寺'
  },
  {
    id: 'goshikinuma',
    region: 'tohoku',
    pref: TOHOKU_FUKUSHIMA,
    kids: {
      level: 'caution',
      note: {
        en: 'The forest trail has roots, gentle slopes and unfenced pond edges. Hold small children\'s hands.',
        ko: '숲길에는 나무뿌리와 완만한 경사가 있고, 연못 가장자리에는 울타리가 없는 곳도 있습니다. 어린아이의 손을 잡아 주세요.',
        zh: '森林步道上有樹根和緩坡，部分池畔沒有圍欄。請牽好年幼孩子的手。',
        ja: '森の遊歩道は木の根や緩い起伏があり、柵のない池の縁もあります。小さな子どもとは手をつなぎましょう。'
      }
    },
    photo: {"file": "assets/photos/goshikinuma.webp", "title": "Autumn colours at Goshikinuma (37146437564)", "author": "Raita Futo from Tokyo, Japan", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:Autumn_colours_at_Goshikinuma_(37146437564).jpg"},
    scene: 'grass',
    lat: 37.6516, lng: 140.0890,
    kinds: ['nature'],
    time: 'day',
    best: [5, 6, 7, 8, 9, 10],
    timing: { ref: 'fixed', at: 600 },
    dest: '五色沼入口',
    official: { url: 'https://www.urabandai-inf.com/', name: { en: 'Urabandai Tourism Association', ko: '우라반다이 관광협회', zh: '裏磐梯觀光協會', ja: '裏磐梯観光協会' } },
    name: { en: 'Goshikinuma Ponds', ko: '고시키누마', zh: '五色沼', ja: '五色沼' },
    area: { en: 'Urabandai, Kitashiobara', ko: '기타시오바라촌 우라반다이', zh: '北鹽原村裏磐梯', ja: '北塩原村裏磐梯' },
    summary: {
      en: 'A chain of ponds formed after Mt Bandai erupted in 1888. Volcanic minerals tint the water cobalt blue, emerald and turquoise.',
      ko: '1888년 반다이산 분화 후 생겨난 연못들입니다. 화산 광물 덕분에 물빛이 코발트블루, 에메랄드, 청록색으로 물듭니다.',
      zh: '1888年磐梯山噴發後形成的一連串池沼。火山礦物把池水染成鈷藍、翡翠綠和湖水綠。',
      ja: '1888年の磐梯山噴火でできた湖沼群。火山由来の成分で、水がコバルトブルーやエメラルドグリーンに色づきます。'
    },
    bestText: {
      en: 'May–Oct. The colours are most vivid around midday on a sunny day; autumn leaves usually peak in late Oct.',
      ko: '5~10월. 맑은 날 한낮 전후에 물빛이 가장 선명하며, 단풍은 보통 10월 하순이 절정입니다.',
      zh: '5～10月。晴天中午前後池水顏色最鮮豔；楓紅通常在10月下旬最美。',
      ja: '5〜10月。晴れた日の昼前後がいちばん色鮮やか。紅葉は例年10月下旬が見ごろです。'
    },
    viewpoint: { en: 'Bishamon-numa, the largest pond', ko: '가장 큰 연못 비샤몬누마', zh: '最大的池沼「毘沙門沼」', ja: '最大の沼・毘沙門沼' },
    warnings: [
      {
        en: 'Bears live in the area. Stay on the trail, make noise as you walk and follow any local warnings.',
        ko: '이 일대에는 곰이 서식합니다. 산책로를 벗어나지 말고, 소리를 내며 걷고, 현지 안내에 따르세요.',
        zh: '這一帶有熊出沒。請不要離開步道，行走時發出聲響，並遵守當地的警示。',
        ja: 'クマが生息する地域です。遊歩道を外れず、音を出しながら歩き、現地の注意情報に従ってください。'
      },
      {
        en: 'The whole trail takes about an hour one way, and buses are infrequent. In winter it is deep in snow — check access and the bus timetable.',
        ko: '산책로 전체는 편도 약 1시간이고 버스는 편수가 적습니다. 겨울에는 눈이 깊이 쌓이니 교통편과 버스 시간표를 확인하세요.',
        zh: '步道全程單程約1小時，巴士班次不多。冬季積雪很深，請確認交通方式與巴士時刻表。',
        ja: '遊歩道は全長を歩くと片道1時間ほどで、バスの本数は多くありません。冬は深い雪に覆われるので、交通手段と時刻表を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Urabandai', ko: '우라반다이', zh: '裏磐梯', ja: '裏磐梯' }, mins: 10, mode: 'walk', query: '裏磐梯 ホテル' },
      { name: { en: 'Inawashiro', ko: '이나와시로', zh: '豬苗代', ja: '猪苗代' }, mins: 30, mode: 'bus', query: '猪苗代 宿泊' },
      { name: { en: 'Aizu-Wakamatsu', ko: '아이즈와카마쓰', zh: '會津若松', ja: '会津若松' }, mins: 70, mode: 'train', query: '会津若松駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Kitakata ramen', ko: '기타카타 라멘', zh: '喜多方拉麵', ja: '喜多方ラーメン' }, months: ALL_MONTHS, desc: { en: 'Flat, wavy noodles in a clear soy-sauce broth, from the nearby town of Kitakata.', ko: '근처 기타카타 마을의 명물로, 넓적하고 꼬불꼬불한 면에 맑은 간장 국물.', zh: '來自附近喜多方的拉麵，寬扁捲曲的麵條搭配清澈的醬油湯頭。', ja: '近くの喜多方の名物。平打ちの縮れ麺に澄んだ醤油スープ。' } },
      { name: { en: 'Aizu sauce katsudon', ko: '아이즈 소스 가쓰동', zh: '會津醬汁豬排丼', ja: '会津ソースカツ丼' }, months: ALL_MONTHS, desc: { en: 'Pork cutlet dipped in a rich sauce and laid on rice and shredded cabbage.', ko: '진한 소스에 적신 돈가스를 채 썬 양배추와 함께 밥 위에 올린 덮밥.', zh: '把炸豬排沾上濃郁醬汁，鋪在高麗菜絲和白飯上。', ja: '濃厚なソースにくぐらせたカツを、千切りキャベツとご飯にのせた会津名物。' } },
      { name: { en: 'Aizu sake', ko: '아이즈 사케', zh: '會津清酒', ja: '会津の地酒' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'The Aizu basin is one of Fukushima\'s best-known sake regions.', ko: '아이즈 분지는 후쿠시마에서 손꼽히는 사케 산지입니다.', zh: '會津盆地是福島最知名的清酒產地之一。', ja: '会津盆地は福島でも名高い酒どころ。' } }
    ],
    foodArea: '裏磐梯'
  },
  {
    id: 'chusonji',
    region: 'tohoku',
    pref: TOHOKU_IWATE,
    kids: {
      level: 'ok',
      note: {
        en: 'The approach, Tsukimizaka, is a long, fairly steep slope. Strollers are hard work.',
        ko: '참배길인 쓰키미자카는 꽤 가파른 긴 언덕길이라 유모차로는 힘듭니다.',
        zh: '參道「月見坂」是一段相當陡的長坡，推嬰兒車會很吃力。',
        ja: '参道の月見坂は長めの急な坂道です。ベビーカーでは大変です。'
      }
    },
    photo: {"file": "assets/photos/chusonji.webp", "title": "230728 Chusonji Hiraizumi Iwate pref Japan01s3", "author": "663highland", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:230728_Chusonji_Hiraizumi_Iwate_pref_Japan01s3.jpg"},
    scene: 'grass',
    lat: 39.001, lng: 141.100,
    kinds: ['history', 'nature'],
    time: 'day',
    best: [5, 6, 10, 11],
    timing: { ref: 'fixed', at: 540 },
    dest: '中尊寺 金色堂',
    official: { url: 'https://www.chusonji.or.jp/', name: { en: 'Chusonji Temple', ko: '주손지', zh: '關山中尊寺', ja: '関山 中尊寺' } },
    name: { en: 'Chusonji and the Golden Hall', ko: '주손지와 곤지키도', zh: '中尊寺與金色堂', ja: '中尊寺と金色堂' },
    area: { en: 'Hiraizumi', ko: '히라이즈미정', zh: '平泉町', ja: '平泉町' },
    summary: {
      en: 'A temple of the 12th-century Oshu Fujiwara lords, reached by a cedar-lined hillside path. Its Golden Hall, covered in gold leaf, is part of the Hiraizumi World Heritage site.',
      ko: '12세기 오슈 후지와라 가문이 세운 절로, 삼나무 늘어선 언덕길을 올라갑니다. 금박으로 덮인 곤지키도는 히라이즈미 세계유산의 일부입니다.',
      zh: '12世紀奧州藤原氏所建的寺院，沿著杉木林立的山坡參道而上。貼滿金箔的金色堂是平泉世界遺產的一部分。',
      ja: '12世紀、奥州藤原氏ゆかりの寺。杉木立の坂道を上っていきます。金箔に覆われた金色堂は世界遺産「平泉」の構成資産です。'
    },
    bestText: {
      en: 'Fresh green in May–Jun; autumn colours usually early to mid Nov. Mornings are quieter on the cedar-lined approach.',
      ko: '신록은 5~6월, 단풍은 보통 11월 초순~중순입니다. 삼나무 참배길은 아침이 한적합니다.',
      zh: '5～6月新綠；楓紅通常在11月上旬到中旬。杉木參道在早上比較清幽。',
      ja: '新緑は5〜6月、紅葉は例年11月上旬〜中旬。杉並木の参道は朝のうちが静かです。'
    },
    viewpoint: { en: 'Konjikido (Golden Hall) inside its protective hall', ko: '보호 건물 안의 곤지키도', zh: '覆堂內的金色堂', ja: '覆堂の中の金色堂' },
    warnings: [
      {
        en: 'The Golden Hall stands inside a modern protective building, and photography is not allowed inside. Check opening hours and fees on the official site.',
        ko: '곤지키도는 현대식 보호 건물 안에 있으며 내부 촬영은 금지입니다. 관람 시간과 요금은 공식 사이트에서 확인하세요.',
        zh: '金色堂位於現代化的保護建築內，內部禁止拍照。開放時間與費用請查看官方網站。',
        ja: '金色堂は現代の覆堂の中にあり、内部は撮影禁止です。拝観時間や料金は公式サイトで確認してください。'
      },
      {
        en: 'The Tsukimizaka slope is steep and can be icy in winter. Wear shoes with good grip.',
        ko: '쓰키미자카 언덕은 가파르고 겨울에는 얼 수 있습니다. 미끄럼 방지가 되는 신발을 신으세요.',
        zh: '月見坂很陡，冬季可能結冰。請穿防滑的鞋子。',
        ja: '月見坂は急で、冬は凍結することがあります。滑りにくい靴で歩きましょう。'
      }
    ],
    stays: [
      { name: { en: 'Hiraizumi', ko: '히라이즈미', zh: '平泉', ja: '平泉' }, mins: 10, mode: 'bus', query: '平泉 宿泊' },
      { name: { en: 'Ichinoseki', ko: '이치노세키', zh: '一關', ja: '一関' }, mins: 30, mode: 'train', query: '一ノ関駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Mochi cuisine', ko: '모치 요리', zh: '麻糬料理', ja: 'もち料理' }, months: ALL_MONTHS, desc: { en: 'The Ichinoseki–Hiraizumi area has a rich rice-cake culture: small bowls of mochi with sweet, savoury and seasonal toppings.', ko: '이치노세키·히라이즈미 일대는 떡 문화가 풍부해, 달고 짭짤한 다양한 고명을 얹은 작은 떡 그릇을 맛볼 수 있습니다.', zh: '一關、平泉一帶有深厚的麻糬文化，可以吃到搭配甜鹹各式配料的小碗麻糬。', ja: '一関・平泉はもち文化の地。甘いものから辛いもの、季節の味まで、いろいろな味のもちを楽しめます。' } },
      { name: { en: 'Wanko soba', ko: '완코 소바', zh: '碗子蕎麥麵', ja: 'わんこそば' }, months: ALL_MONTHS, desc: { en: 'Iwate\'s famous all-you-can-eat soba, served one mouthful at a time into your bowl.', ko: '한 입 분량씩 계속 그릇에 담아 주는 이와테의 명물 소바.', zh: '岩手有名的蕎麥麵，店員會一口一口不斷往碗裡添麵。', ja: 'ひと口ずつ次々とお椀に入れてくれる、岩手名物のそば。' } }
    ],
    foodArea: '平泉'
  },
  {
    id: 'nyuto-onsen',
    region: 'tohoku',
    pref: TOHOKU_AKITA,
    kids: {
      level: 'caution',
      note: {
        en: 'Baths are hot and floors slippery, and paths can be deep in snow. Some outdoor baths are not suited to small children.',
        ko: '탕이 뜨겁고 바닥이 미끄러우며, 길이 깊은 눈에 덮이기도 합니다. 일부 노천탕은 어린아이에게 적합하지 않습니다.',
        zh: '浴池水溫高、地面濕滑，道路也可能積著深雪。部分露天浴池不適合年幼孩子。',
        ja: 'お湯は熱めで床が滑りやすく、道は深い雪に埋もれることもあります。小さな子には向かない露天風呂もあります。'
      }
    },
    photo: {"file": "assets/photos/nyuto-onsen.webp", "title": "Nyuto Onsen - NyutoOnsen7047", "author": "lumoplank", "license": "CC0", "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:Nyuto_Onsen_-_NyutoOnsen7047.jpg"},
    scene: 'onsen',
    lat: 39.805, lng: 140.770,
    kinds: ['onsen', 'snow', 'nature'],
    time: 'day',
    best: [10, 12, 1, 2],
    timing: { ref: 'fixed', at: 600 },
    dest: '乳頭温泉郷',
    official: { url: 'https://tazawako-kakunodate.com/spots/6225/', name: { en: 'Tazawako-Kakunodate Tourism Association', ko: '다자와코·가쿠노다테 관광협회', zh: '田澤湖・角館觀光協會', ja: '田沢湖・角館観光協会' } },
    name: { en: 'Nyuto Onsen', ko: '뉴토 온천', zh: '乳頭溫泉鄉', ja: '乳頭温泉郷' },
    area: { en: 'Tazawako, Semboku', ko: '센보쿠시 다자와코', zh: '仙北市田澤湖', ja: '仙北市田沢湖' },
    summary: {
      en: 'A cluster of small, rustic inns deep in the beech forest below Mt Nyuto. The best known, Tsurunoyu, has a thatched row house and milky-white outdoor baths.',
      ko: '뉴토산 아래 너도밤나무 숲속에 소박한 작은 료칸들이 모여 있습니다. 가장 유명한 쓰루노유에는 초가지붕 나가야와 우윳빛 노천탕이 있습니다.',
      zh: '乳頭山下的山毛櫸林深處，散落著幾間純樸的小旅館。最有名的鶴之湯有茅草屋頂的長屋和乳白色的露天溫泉。',
      ja: '乳頭山麓のブナの森に、素朴な一軒宿が点在する秘湯の里。なかでも鶴の湯は、茅葺きの長屋と乳白色の露天風呂で知られます。'
    },
    bestText: {
      en: 'Dec–Feb for a snow-bound bath; mid to late Oct for autumn colours around the inns.',
      ko: '눈 속의 노천탕은 12~2월, 숙소 주변 단풍은 10월 중순~하순이 좋습니다.',
      zh: '想泡雪見溫泉選12～2月；旅館周邊的楓紅在10月中旬到下旬。',
      ja: '雪見風呂なら12〜2月、宿のまわりの紅葉は10月中旬〜下旬。'
    },
    viewpoint: { en: 'Tsurunoyu\'s thatched row house', ko: '쓰루노유의 초가지붕 나가야', zh: '鶴之湯的茅草長屋', ja: '鶴の湯の茅葺き長屋' },
    warnings: [
      {
        en: 'Day-bathing hours are limited and vary by inn, and some baths are mixed-gender. Check each inn\'s rules and hours before you go.',
        ko: '당일 입욕 시간은 한정되어 있고 숙소마다 다르며, 혼욕탕도 있습니다. 출발 전에 각 숙소의 규칙과 시간을 확인하세요.',
        zh: '不住宿泡湯的時段有限且各家旅館不同，也有男女混浴的浴池。出發前請確認各旅館的規定與時間。',
        ja: '日帰り入浴の時間は限られ、宿ごとに異なります。混浴の湯船もあるので、各宿のルールと時間を事前に確認してください。'
      },
      {
        en: 'Rooms are few and book out early, especially in winter. Roads are snowy — use the bus from Tazawako Station rather than driving.',
        ko: '객실 수가 적어 특히 겨울에는 일찍 마감됩니다. 도로에 눈이 많으니 직접 운전하기보다 다자와코역에서 버스를 이용하세요.',
        zh: '房間數少，冬季尤其很早就會訂滿。道路積雪，建議從田澤湖站搭巴士，不要自行開車。',
        ja: '客室が少なく、特に冬は早く埋まります。道路は雪が多いので、車より田沢湖駅からのバスが安心です。'
      }
    ],
    stays: [
      { name: { en: 'Nyuto Onsen (inns)', ko: '뉴토 온천 (료칸)', zh: '乳頭溫泉鄉（旅館）', ja: '乳頭温泉郷（宿）' }, mins: 5, mode: 'walk', query: '乳頭温泉郷 宿' },
      { name: { en: 'Tazawako', ko: '다자와코', zh: '田澤湖', ja: '田沢湖' }, mins: 50, mode: 'bus', query: '田沢湖駅 宿泊' },
      { name: { en: 'Kakunodate', ko: '가쿠노다테', zh: '角館', ja: '角館' }, mins: 75, mode: 'train', query: '角館 宿泊' }
    ],
    foods: [
      { name: { en: 'Kiritanpo hot pot', ko: '기리탄포 전골', zh: '米棒火鍋', ja: 'きりたんぽ鍋' }, months: [10, 11, 12, 1, 2, 3], desc: { en: 'Toasted rice sticks simmered with chicken, burdock and mushrooms — Akita\'s winter classic.', ko: '구운 밥 꼬치를 닭고기, 우엉, 버섯과 함께 끓인 아키타의 겨울 대표 요리.', zh: '把烤過的米棒和雞肉、牛蒡、菇類一起燉煮，是秋田冬季的經典料理。', ja: '焼いたきりたんぽを鶏肉やごぼう、きのこと煮込む、秋田の冬の定番。' } },
      { name: { en: 'Iburigakko', ko: '이부리갓코', zh: '煙燻醃蘿蔔', ja: 'いぶりがっこ' }, months: ALL_MONTHS, desc: { en: 'Smoked pickled daikon radish, crunchy and savoury.', ko: '훈제한 무 절임으로, 아삭하고 감칠맛이 있습니다.', zh: '煙燻過的醃白蘿蔔，口感清脆、鹹香有味。', ja: '燻した大根の漬物。パリッとした歯ごたえと香ばしさが特徴。' } },
      { name: { en: 'Akita sake', ko: '아키타 사케', zh: '秋田清酒', ja: '秋田の地酒' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'A warm cup of local sake after the bath.', ko: '온천욕 후에 마시는 따뜻한 지역 사케 한 잔.', zh: '泡完溫泉後來一杯溫熱的在地清酒。', ja: '湯上がりに、ぬる燗の地酒を一杯。' } }
    ],
    foodArea: '乳頭温泉 田沢湖'
  },
  {
    id: 'ouchi-juku-snow',
    region: 'tohoku',
    pref: TOHOKU_FUKUSHIMA,
    kids: {
      level: 'caution',
      note: {
        en: 'The packed-snow street is slippery, and the steps up to the lookout are steep and icy. Hold small children\'s hands.',
        ko: '눈이 다져진 길은 미끄럽고, 전망대로 오르는 계단은 가파르고 얼어 있습니다. 어린아이의 손을 잡아 주세요.',
        zh: '積雪壓實的街道很滑，通往觀景台的階梯又陡又結冰。請牽好年幼孩子的手。',
        ja: '踏み固められた雪道は滑りやすく、見晴台への石段は急で凍っています。小さな子どもとは手をつなぎましょう。'
      }
    },
    photo: {"file": "assets/photos/ouchi-juku-snow.webp", "title": "雪の大内宿01", "author": "くろふね", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:%E9%9B%AA%E3%81%AE%E5%A4%A7%E5%86%85%E5%AE%BF01.jpg"},
    scene: 'town',
    lat: 37.334, lng: 139.861,
    kinds: ['snow', 'history'],
    time: 'day',
    best: [1, 2],
    timing: { ref: 'fixed', at: 600 },
    dest: '大内宿',
    official: { url: 'https://ouchi-juku.com/', name: { en: 'Ouchi-juku Tourism Association', ko: '오우치주쿠 관광협회', zh: '大內宿觀光協會', ja: '大内宿観光協会' } },
    name: { en: 'Ouchi-juku in Snow', ko: '눈 덮인 오우치주쿠', zh: '雪中的大內宿', ja: '雪の大内宿' },
    area: { en: 'Shimogo', ko: '시모고정', zh: '下鄉町', ja: '下郷町' },
    summary: {
      en: 'Around 30 thatched-roof houses line the wide street of an Edo-period post town on the old road between Aizu and Nikko. In winter the roofs sit under a thick blanket of snow.',
      ko: '아이즈와 닛코를 잇던 옛길의 에도 시대 역참 마을로, 넓은 길을 따라 초가지붕 집 30여 채가 늘어서 있습니다. 겨울에는 지붕마다 두꺼운 눈이 쌓입니다.',
      zh: '這是連接會津與日光的古道上、江戶時代的驛站聚落，寬闊的街道兩旁排列著三十多棟茅草屋頂民家。冬天屋頂覆蓋著厚厚的白雪。',
      ja: '会津と日光を結ぶ旧街道の江戸時代の宿場町。広い通りの両側に茅葺き屋根の家が30軒ほど並び、冬は屋根が厚い雪に覆われます。'
    },
    bestText: {
      en: 'Jan–Feb for deep snow. The Ouchi-juku Snow Festival, usually on the second weekend of February, lines the street with snow lanterns and ends with fireworks.',
      ko: '눈이 깊이 쌓이는 1~2월. 보통 2월 둘째 주말에 열리는 오우치주쿠 눈 축제에서는 길을 따라 눈 등롱이 늘어서고 불꽃놀이로 마무리됩니다.',
      zh: '積雪深厚的1～2月。通常在2月第二個週末舉行的大內宿雪祭，街道兩旁會擺滿雪燈籠，最後還有煙火。',
      ja: '雪深い1〜2月。例年2月第2週末に開かれる「大内宿雪まつり」では、通りに雪灯籠が並び、花火も上がります。'
    },
    viewpoint: { en: 'Lookout above the Koyasu Kannon hall at the top of the street', ko: '거리 끝 고야스 관음당 위의 전망대', zh: '街道盡頭子安觀音堂上方的觀景台', ja: '通りの奥、子安観音堂そばの見晴台' },
    warnings: [
      {
        en: 'Festival dates are set each year. Check the official information before you go, and expect heavy crowds and full car parks on festival days.',
        ko: '축제 일정은 해마다 정해집니다. 출발 전 공식 정보를 확인하고, 축제 당일에는 인파와 주차장 혼잡을 각오하세요.',
        zh: '祭典日期每年公布，出發前請查看官方資訊。祭典當天人潮眾多，停車場也很擁擠。',
        ja: 'まつりの日程は年ごとに決まります。公式情報を確認し、当日は大変な混雑と駐車場の満車を覚悟しておきましょう。'
      },
      {
        en: 'Buses are limited in winter. Take a taxi from Yunokami-Onsen Station (Aizu Railway), and wear waterproof boots with good grip.',
        ko: '겨울에는 버스가 적습니다. 유노카미온센역(아이즈 철도)에서 택시를 이용하고, 미끄럼 방지가 되는 방수 부츠를 신으세요.',
        zh: '冬季巴士班次有限。建議從湯野上溫泉站（會津鐵道）搭計程車前往，並穿防水防滑的靴子。',
        ja: '冬はバスが限られます。会津鉄道の湯野上温泉駅からタクシーを利用し、防水で滑りにくい靴を履きましょう。'
      }
    ],
    stays: [
      { name: { en: 'Ouchi-juku (minshuku)', ko: '오우치주쿠 (민박)', zh: '大內宿（民宿）', ja: '大内宿（民宿）' }, mins: 5, mode: 'walk', query: '大内宿 民宿' },
      { name: { en: 'Yunokami Onsen', ko: '유노카미 온천', zh: '湯野上溫泉', ja: '湯野上温泉' }, mins: 15, mode: 'taxi', query: '湯野上温泉 旅館' },
      { name: { en: 'Aizu-Wakamatsu', ko: '아이즈와카마쓰', zh: '會津若松', ja: '会津若松' }, mins: 70, mode: 'train', query: '会津若松駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Negi soba', ko: '네기 소바', zh: '大蔥蕎麥麵', ja: 'ねぎそば' }, months: ALL_MONTHS, desc: { en: 'Cold soba eaten with a whole stalk of leek instead of chopsticks, nibbling the leek as you go.', ko: '젓가락 대신 대파 한 줄기로 떠먹는 차가운 소바. 먹으면서 파도 한 입씩 베어 먹습니다.', zh: '不用筷子，而是用一整根大蔥撈起來吃的冷蕎麥麵，邊吃邊咬一口蔥。', ja: '箸の代わりに長ねぎ1本ですくって食べる大内宿名物のそば。ねぎは薬味としてかじりながら。' } },
      { name: { en: 'Grilled iwana char', ko: '이와나 소금구이', zh: '鹽烤岩魚', ja: '岩魚の塩焼き' }, months: ALL_MONTHS, desc: { en: 'Mountain-stream char skewered and salt-grilled over a sunken hearth.', ko: '계곡에서 나는 곤들매기를 꼬치에 꽂아 이로리 불에 소금구이한 것.', zh: '把溪流中的岩魚串起來，在地爐邊用鹽烤熟。', ja: '渓流魚の岩魚を串に刺し、囲炉裏の火で焼いた素朴な味。' } }
    ],
    foodArea: '大内宿'
  },
  {
    id: 'yokote-kamakura',
    region: 'tohoku',
    pref: TOHOKU_AKITA,
    kids: {
      level: 'ok',
      note: {
        en: 'Children are welcomed into the snow huts, but evenings are very cold and paths are icy. Dress them warmly.',
        ko: '아이들도 눈집 안에서 환영받지만, 저녁은 매우 춥고 길이 얼어 있습니다. 따뜻하게 입혀 주세요.',
        zh: '孩子也會被熱情邀請進雪屋，但晚上非常寒冷，道路也會結冰。請讓孩子穿得暖和一點。',
        ja: '子どももかまくらに招き入れてもらえますが、夜はとても寒く道も凍ります。暖かい服装で出かけましょう。'
      }
    },
    photo: {"file": "assets/photos/yokote-kamakura.webp", "title": "Kamakura at Yokote Castle 202402", "author": "Rarisan", "license": "CC0", "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:Kamakura_at_Yokote_Castle_202402.jpg"},
    scene: 'night',
    lat: 39.308, lng: 140.567,
    kinds: ['snow', 'night', 'history'],
    time: 'evening',
    best: [2],
    timing: { ref: 'sunset', offset: 30 },
    dest: '横手公園',
    official: { url: 'https://www.yokotekamakura.com/event/3-5/', name: { en: 'Yokote City Tourism Association', ko: '요코테시 관광협회', zh: '橫手市觀光協會', ja: '横手市観光協会' } },
    name: { en: 'Yokote Kamakura Snow Huts', ko: '요코테의 가마쿠라', zh: '橫手的雪屋祭', ja: '横手のかまくら' },
    area: { en: 'Yokote', ko: '요코테시', zh: '橫手市', ja: '横手市' },
    summary: {
      en: 'A winter festival with a 450-year history: snow huts with small altars to the water god glow with candlelight, and children inside invite passers-by in for amazake and rice cakes.',
      ko: '450년 역사를 지닌 겨울 축제. 물의 신을 모신 작은 제단이 있는 눈집에 촛불이 켜지고, 안에 있는 아이들이 지나가는 사람을 불러 아마자케와 떡을 대접합니다.',
      zh: '擁有450年歷史的冬季祭典。供奉水神小祭壇的雪屋點起燭光，屋裡的孩子會招呼路人進來喝甜酒、吃年糕。',
      ja: '約450年の歴史をもつ小正月行事。水神様を祀ったかまくらに灯がともり、中の子どもたちが「はいってたんせ」と甘酒やお餅でもてなしてくれます。'
    },
    bestText: {
      en: 'Usually 15–16 February. Come after dark, when the huts and the thousands of mini snow lanterns on the riverbank are lit.',
      ko: '보통 2월 15~16일입니다. 눈집과 강변의 수많은 미니 가마쿠라에 불이 켜지는 해 진 뒤에 가세요.',
      zh: '通常在2月15～16日。建議天黑後前往，雪屋和河岸上成千上萬的迷你雪屋都會點起燈火。',
      ja: '例年2月15・16日。かまくらと河川敷の無数のミニかまくらに灯がともる日暮れ後がおすすめです。'
    },
    viewpoint: { en: 'Kamakura below Yokote Castle and the mini kamakura at Janosaki riverbed', ko: '요코테성 아래의 가마쿠라와 자노사키 강변의 미니 가마쿠라', zh: '橫手城下的雪屋與蛇之崎河岸的迷你雪屋', ja: '横手城下のかまくらと蛇の崎川原のミニかまくら' },
    warnings: [
      {
        en: 'The festival runs on set dates only, and the venues and evening hours can change. Check the official information before you book.',
        ko: '축제는 정해진 날에만 열리며, 행사장과 저녁 시간은 바뀔 수 있습니다. 예약 전에 공식 정보를 확인하세요.',
        zh: '祭典只在固定日期舉行，會場與晚間時段也可能變動。訂房前請先查看官方資訊。',
        ja: '開催は決まった日だけで、会場や点灯時間が変わることもあります。予約の前に公式情報を確認してください。'
      },
      {
        en: 'Evenings are well below freezing and the streets are icy. Wear warm layers and boots with good grip, and use the festival shuttle buses.',
        ko: '저녁 기온은 영하로 크게 떨어지고 길이 얼어 있습니다. 옷을 겹쳐 입고 미끄럼 방지 부츠를 신고, 축제 셔틀버스를 이용하세요.',
        zh: '晚上氣溫遠低於零度，街道結冰。請多層保暖並穿防滑靴，並利用祭典接駁巴士。',
        ja: '夜は氷点下まで冷え込み、道は凍結します。重ね着と滑りにくい靴で出かけ、会場間はシャトルバスを利用しましょう。'
      }
    ],
    stays: [
      { name: { en: 'Yokote Station area', ko: '요코테역 주변', zh: '橫手站周邊', ja: '横手駅周辺' }, mins: 10, mode: 'bus', query: '横手駅 ホテル' },
      { name: { en: 'Omagari', ko: '오마가리', zh: '大曲', ja: '大曲' }, mins: 20, mode: 'train', query: '大曲駅 ホテル' },
      { name: { en: 'Akita city', ko: '아키타 시내', zh: '秋田市區', ja: '秋田市街' }, mins: 80, mode: 'train', query: '秋田駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Yokote yakisoba', ko: '요코테 야키소바', zh: '橫手炒麵', ja: '横手やきそば' }, months: ALL_MONTHS, desc: { en: 'Thick, soft noodles fried with minced pork and cabbage, topped with a sunny-side-up egg and pickles.', ko: '굵고 부드러운 면을 다진 돼지고기, 양배추와 볶고 반숙 달걀프라이와 절임을 얹은 야키소바.', zh: '粗而軟的麵條和豬絞肉、高麗菜一起炒，上面放半熟荷包蛋和醬菜。', ja: '太めの茹で麺をひき肉やキャベツと炒め、半熟の目玉焼きと福神漬けをのせたご当地やきそば。' } },
      { name: { en: 'Iburigakko', ko: '이부리갓코', zh: '煙燻醃蘿蔔', ja: 'いぶりがっこ' }, months: ALL_MONTHS, desc: { en: 'Smoked pickled daikon, a speciality of the snowy Yokote area.', ko: '훈제한 무 절임으로, 눈이 많은 요코테 일대의 명물입니다.', zh: '煙燻過的醃白蘿蔔，是多雪的橫手一帶的特產。', ja: '燻した大根の漬物。雪深い横手地域の名物です。' } }
    ],
    foodArea: '横手'
  }
);
