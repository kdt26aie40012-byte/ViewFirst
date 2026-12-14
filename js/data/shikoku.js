// 四国地方の景色（徳島・香川）
var SHIKOKU_TOKUSHIMA = { en: 'Tokushima', ko: '도쿠시마현', zh: '德島縣', ja: '徳島県' };
var SHIKOKU_KAGAWA = { en: 'Kagawa', ko: '가가와현', zh: '香川縣', ja: '香川県' };

SPOTS.push(
  {
    id: 'naruto',
    region: 'shikoku',
    pref: SHIKOKU_TOKUSHIMA,
    kids: {
      level: 'ok',
      note: {
        en: 'Sightseeing boats rock in the currents. Keep children seated or holding a rail on deck.',
        ko: '관광선은 조류 때문에 흔들립니다. 갑판에서는 아이가 앉아 있거나 난간을 잡도록 하세요.',
        zh: '觀潮船會隨海流搖晃，在甲板上請讓孩子坐好或扶著欄杆。',
        ja: '観潮船は潮流で揺れます。甲板では子どもを座らせるか、手すりを持たせてください。'
      }
    },
    photo: {"file": "assets/photos/naruto.webp", "title": "Naruto whirlpools 20170609-2", "author": "Suicasmo", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Naruto_whirlpools_20170609-2.jpg"},
    scene: 'sea',
    lat: 34.2362, lng: 134.6421,
    kinds: ['sea', 'nature'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 600 },
    dest: '渦の道',
    official: { url: 'https://www.uzunomichi.jp/', name: { en: 'Uzu-no-Michi (Onaruto Bridge Walkway)', ko: '우즈노미치 (오나루토 대교 산책로)', zh: '渦之道（大鳴門橋步道）', ja: '大鳴門橋遊歩道 渦の道' } },
    name: { en: 'Naruto Whirlpools', ko: '나루토 소용돌이', zh: '鳴門漩渦', ja: '鳴門の渦潮' },
    area: { en: 'Naruto', ko: '나루토시', zh: '鳴門市', ja: '鳴門市' },
    summary: {
      en: 'Tidal currents race through the narrow strait under the Onaruto Bridge, spinning up whirlpools you can watch from a boat or a glass-floored walkway.',
      ko: '오나루토 대교 아래 좁은 해협을 조류가 세차게 흐르며 소용돌이를 만듭니다. 배를 타거나 유리 바닥 산책로에서 내려다볼 수 있습니다.',
      zh: '潮流在大鳴門橋下的狹窄海峽中奔騰，捲起一個個漩渦。可搭觀潮船近看，或從玻璃地板步道俯瞰。',
      ja: '大鳴門橋の下の狭い海峡を潮が激しく流れ、渦を巻きます。観潮船からも、ガラス床の遊歩道からも見られます。'
    },
    bestText: {
      en: 'All year, around the peak of the tidal flow. Spring tides around the new and full moon make the biggest whirlpools, especially in spring and autumn.',
      ko: '연중. 조류가 가장 센 시간대에 맞춰 가세요. 보름·그믐 무렵의 사리 때, 특히 봄과 가을에 소용돌이가 가장 커집니다.',
      zh: '全年皆可，請配合潮流最強的時段。新月與滿月前後的大潮期，尤其春秋兩季，漩渦最大。',
      ja: '通年。潮の流れが最も速い時間帯に合わせて。新月・満月前後の大潮、特に春と秋は渦が大きくなります。'
    },
    viewpoint: { en: 'Uzu-no-Michi walkway (Onaruto Bridge)', ko: '우즈노미치 (오나루토 대교 산책로)', zh: '渦之道（大鳴門橋步道）', ja: '渦の道（大鳴門橋）' },
    warnings: [
      {
        en: 'Whirlpools only appear around certain tide times. Check the tide table (published by Naruto city and the boat operators) and plan around it.',
        ko: '소용돌이는 특정 조석 시간대에만 생깁니다. 나루토시나 관광선 회사가 발표하는 조석표를 확인하고 일정을 짜세요.',
        zh: '漩渦只在特定潮汐時段出現。請先查看鳴門市或觀潮船業者公布的潮汐表，再安排行程。',
        ja: '渦が見られるのは潮の時間帯に限られます。鳴門市や観潮船会社が出す潮見表を確認して予定を立ててください。'
      },
      {
        en: 'Boats can be cancelled in rough weather, and walkway hours change by season. Check official info before you go.',
        ko: '날씨가 나쁘면 관광선이 결항될 수 있고, 산책로 개관 시간은 계절마다 다릅니다. 출발 전 공식 정보를 확인하세요.',
        zh: '天候不佳時觀潮船可能停駛，步道開放時間也依季節而異。出發前請確認官方資訊。',
        ja: '荒天時は観潮船が欠航することがあり、渦の道の営業時間も季節で変わります。公式情報を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Naruto', ko: '나루토', zh: '鳴門', ja: '鳴門' }, mins: 25, mode: 'bus', query: '鳴門 ホテル' },
      { name: { en: 'Tokushima city', ko: '도쿠시마 시내', zh: '德島市區', ja: '徳島市内' }, mins: 70, mode: 'bus', query: '徳島駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Naruto wakame', ko: '나루토 미역', zh: '鳴門海帶芽', ja: '鳴門わかめ' }, months: ALL_MONTHS, desc: { en: 'Firm, springy seaweed grown in the strait\'s fast currents. Fresh wakame is a late-winter to spring treat.', ko: '해협의 빠른 조류에서 자라 쫄깃한 미역. 생미역은 늦겨울부터 봄까지 맛볼 수 있습니다.', zh: '在海峽急流中生長、口感Q彈的海帶芽。新鮮海帶芽是冬末到春天的時令美味。', ja: '速い潮流にもまれて育つ、歯ごたえのよいわかめ。生わかめは冬の終わりから春の味。' } },
      { name: { en: 'Naruto kintoki sweet potato', ko: '나루토 긴토키 고구마', zh: '鳴門金時地瓜', ja: '鳴門金時' }, months: ALL_MONTHS, desc: { en: 'A sweet, fluffy sweet potato grown in sandy seaside fields.', ko: '바닷가 모래밭에서 자란 달콤하고 포슬포슬한 고구마.', zh: '在海邊沙地種植、香甜鬆軟的地瓜。', ja: '海辺の砂地で育つ、甘くほくほくのさつまいも。' } },
      { name: { en: 'Naruto sea bream', ko: '나루토 도미', zh: '鳴門鯛', ja: '鳴門鯛' }, months: [3, 4, 5], desc: { en: 'Sea bream with firm flesh from the strong currents, at its best in spring.', ko: '거센 조류 덕에 살이 탱탱한 도미. 봄이 제철입니다.', zh: '在湍急潮流中長大、肉質緊實的鯛魚，春季最肥美。', ja: '激しい潮流で身が締まった鯛。春が旬。' } }
    ],
    foodArea: '鳴門'
  },
  {
    id: 'iya-kazurabashi',
    region: 'shikoku',
    pref: SHIKOKU_TOKUSHIMA,
    kids: {
      level: 'caution',
      note: {
        en: 'There are wide gaps between the planks with the river far below, and the bridge sways. Hold small children firmly; some may find it too scary.',
        ko: '발판 사이 틈이 넓어 아래로 강이 내려다보이고, 다리가 흔들립니다. 어린아이를 꼭 붙잡아 주세요. 무서워하는 아이도 있습니다.',
        zh: '踏板之間縫隙很寬，可直接看到下方的溪流，橋身也會晃動。請牢牢牽好年幼孩子，有些孩子可能會害怕。',
        ja: '踏み板の間は大きくすき間があいていて、はるか下に川が見え、橋も揺れます。小さな子どもはしっかり支えてください。怖がる子もいます。'
      }
    },
    photo: {"file": "assets/photos/iya-kazurabashi.webp", "title": "紅葉とかずら橋 (Kazurabashi (Iya) in autumn) 22 Nov, 2011 - panoramio", "author": "Hiroaki Kaneko", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:%E7%B4%85%E8%91%89%E3%81%A8%E3%81%8B%E3%81%9A%E3%82%89%E6%A9%8B_(Kazurabashi_(Iya)_in_autumn)_22_Nov,_2011_-_panoramio.jpg"},
    scene: 'falls',
    lat: 33.8751, lng: 133.8354,
    kinds: ['nature', 'history'],
    time: 'day',
    best: [4, 5, 10, 11],
    timing: { ref: 'fixed', at: 600 },
    dest: '祖谷のかずら橋',
    official: { url: 'https://miyoshi-tourism.jp/spot/46/', name: { en: 'Oboke Iya Navi (Miyoshi City Official Tourism Site)', ko: '오보케 이야 내비 (미요시시 공식 관광 사이트)', zh: '大步危祖谷導覽（三好市官方觀光網站）', ja: '大歩危祖谷ナビ（三好市公式観光サイト）' } },
    name: { en: 'Iya Valley Vine Bridge', ko: '이야 계곡의 덩굴 다리 가즈라바시', zh: '祖谷溪谷的藤蔓橋', ja: '祖谷のかずら橋' },
    area: { en: 'Miyoshi · Iya', ko: '미요시 · 이야', zh: '三好市・祖谷', ja: '三好市・西祖谷' },
    summary: {
      en: 'A suspension bridge woven from mountain vines, hanging over a clear river deep in one of Japan\'s most remote valleys. It is rebuilt every three years.',
      ko: '일본에서 손꼽히는 오지 계곡, 맑은 강 위에 걸린 산덩굴로 엮은 현수교. 3년마다 새로 엮어 놓습니다.',
      zh: '在日本數一數二的祕境溪谷中，以山藤蔓編成的吊橋橫跨清澈溪流，每三年重新架設一次。',
      ja: '日本有数の秘境の谷、澄んだ川の上にかかる山のかずらで編んだつり橋。3年ごとに架け替えられます。'
    },
    bestText: {
      en: 'Fresh green in Apr–May; autumn colors from early to mid November.',
      ko: '4~5월에는 신록, 11월 상순~중순에는 단풍.',
      zh: '4～5月新綠，11月上旬至中旬紅葉。',
      ja: '4〜5月は新緑、11月上旬〜中旬は紅葉。'
    },
    viewpoint: { en: 'Riverbank below the bridge', ko: '다리 아래 강변', zh: '橋下的河岸', ja: '橋の下の河原' },
    warnings: [
      {
        en: 'Crossing is one-way and there is a fee. Hours and closures for rebuilding vary — check official info before you go.',
        ko: '건너는 방향은 일방통행이며 요금이 있습니다. 운영 시간과 재가설 기간의 통행 중지는 달라지므로 공식 정보를 확인하세요.',
        zh: '過橋為單向通行並需付費。開放時間及重建期間的封閉安排會變動，出發前請確認官方資訊。',
        ja: '渡るのは一方通行で、渡橋料がかかります。開いている時間や架け替え時の通行止めは変わるので、公式情報を確認してください。'
      },
      {
        en: 'Buses into the valley are infrequent and the roads are narrow and winding. Check return times before you set off.',
        ko: '계곡으로 가는 버스는 편수가 적고, 길이 좁고 구불구불합니다. 출발 전에 돌아오는 시간을 확인하세요.',
        zh: '進入溪谷的公車班次很少，道路狹窄彎曲。出發前請先確認回程時間。',
        ja: '谷へのバスは本数が少なく、道は狭く曲がりくねっています。出発前に帰りの便を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Nishi-Iya (near the bridge)', ko: '니시이야 (다리 주변)', zh: '西祖谷（橋邊）', ja: '西祖谷（かずら橋周辺）' }, mins: 5, mode: 'walk', query: 'かずら橋 宿泊' },
      { name: { en: 'Oboke Gorge', ko: '오보케 협곡', zh: '大步危峽谷', ja: '大歩危' }, mins: 25, mode: 'taxi', query: '大歩危 ホテル' },
      { name: { en: 'Awa-Ikeda', ko: '아와이케다', zh: '阿波池田', ja: '阿波池田' }, mins: 70, mode: 'bus', query: '阿波池田駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Iya soba', ko: '이야 소바', zh: '祖谷蕎麥麵', ja: '祖谷そば' }, months: ALL_MONTHS, desc: { en: 'Short, thick, rustic buckwheat noodles from the mountains. Contains buckwheat.', ko: '산골에서 만든 짧고 굵은 투박한 메밀국수. 메밀이 들어 있습니다.', zh: '山村裡粗短樸實的蕎麥麵，含蕎麥。', ja: '太く短い、素朴な山里のそば。そばを使用。' } },
      { name: { en: 'Dekomawashi', ko: '데코마와시', zh: '祖谷味噌烤串', ja: 'でこまわし' }, months: ALL_MONTHS, desc: { en: 'Skewered potato, tofu and konnyaku grilled with miso over a fire.', ko: '감자·두부·곤약을 꼬치에 꽂아 된장을 발라 불에 구운 음식.', zh: '把馬鈴薯、豆腐和蒟蒻串起，塗上味噌用炭火燒烤。', ja: 'じゃがいも・豆腐・こんにゃくを串に刺し、味噌を塗って焼いた郷土料理。' } },
      { name: { en: 'Grilled amago trout', ko: '아마고 소금구이', zh: '鹽烤石川鮭', ja: 'あめごの塩焼き' }, months: [3, 4, 5, 6, 7, 8, 9], desc: { en: 'A small river trout, salted and grilled whole by the fire.', ko: '작은 계곡 송어를 통째로 소금 뿌려 불에 구운 요리.', zh: '溪流中的小型鱒魚，整尾抹鹽以炭火烤熟。', ja: '川魚あめご（アマゴ）を丸ごと塩焼きに。' } }
    ],
    foodArea: '西祖谷 かずら橋'
  },
  {
    id: 'chichibugahama',
    region: 'shikoku',
    pref: SHIKOKU_KAGAWA,
    kids: {
      level: 'ok',
      note: {
        en: 'The beach is shallow and flat, but the tide comes back in. Keep children close near the water.',
        ko: '해변은 얕고 평평하지만 물이 다시 차오릅니다. 물가에서는 아이를 가까이 두세요.',
        zh: '海灘淺而平坦，但潮水會再漲回來。在水邊請讓孩子待在身邊。',
        ja: '浜は遠浅で平らですが、潮は満ちてきます。水辺では子どもから目を離さないでください。'
      }
    },
    photo: {"file": "assets/photos/chichibugahama.webp", "title": "Chichibugahama sunset 31", "author": "Photos of Japan", "license": "CC0", "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:Chichibugahama_sunset_31.jpg"},
    scene: 'sea',
    lat: 34.1883, lng: 133.6468,
    kinds: ['sea'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: -30 },
    dest: '父母ヶ浜',
    official: { url: 'https://www.mitoyo-kanko.com/chichibugahama/', name: { en: 'Mitoyo City Tourism Bureau', ko: '미토요시 관광교류국', zh: '三豐市觀光交流局', ja: '三豊市観光交流局' } },
    name: { en: 'Sunset Mirror of Chichibugahama', ko: '지치부가하마의 석양 거울', zh: '父母濱的夕陽天空之鏡', ja: '父母ヶ浜の夕景リフレクション' },
    area: { en: 'Mitoyo', ko: '미토요시', zh: '三豐市', ja: '三豊市' },
    summary: {
      en: 'At low tide, pools left on the wide, flat beach mirror the sky and the setting sun over the Seto Inland Sea.',
      ko: '썰물 때 넓고 평평한 모래사장에 남은 물웅덩이가 세토 내해로 지는 해와 하늘을 거울처럼 비춥니다.',
      zh: '退潮時，寬廣平坦的沙灘上留下一窪窪潮水，如鏡子般映出瀨戶內海的天空與夕陽。',
      ja: '干潮時、遠浅の砂浜に残った潮だまりが、瀬戸内海に沈む夕日と空を鏡のように映します。'
    },
    bestText: {
      en: 'All year, on calm days when low tide falls close to sunset.',
      ko: '연중. 바람이 없고 썰물이 일몰 무렵과 겹치는 날.',
      zh: '全年皆可，挑選無風、且退潮接近日落時間的日子。',
      ja: '通年。風がなく、干潮が日没の時間に近い日。'
    },
    viewpoint: { en: 'Tidal pools on the beach', ko: '해변의 물웅덩이', zh: '沙灘上的潮池', ja: '浜の潮だまり' },
    warnings: [
      {
        en: 'The mirror effect needs low tide near sunset and no wind. Check the tide table for your date before you go.',
        ko: '거울 같은 반영은 일몰 무렵의 썰물과 무풍이 필요합니다. 출발 전 방문일의 조석표를 확인하세요.',
        zh: '要看到天空之鏡，需要日落前後退潮且無風。出發前請確認當天的潮汐表。',
        ja: '鏡のような景色には、日没前後の干潮と無風が必要です。訪れる日の潮見表を確認してください。'
      },
      {
        en: 'Public transport is limited and the beach gets busy on good evenings. Arrange a taxi or rental car for the trip back.',
        ko: '대중교통이 적고, 조건이 좋은 날 저녁에는 붐빕니다. 돌아갈 택시나 렌터카를 준비하세요.',
        zh: '大眾運輸有限，條件好的傍晚人潮眾多。回程請安排計程車或租車。',
        ja: '公共交通は少なく、条件のよい夕方は混み合います。帰りのタクシーかレンタカーを手配しておきましょう。'
      }
    ],
    stays: [
      { name: { en: 'Takuma', ko: '다쿠마', zh: '詫間', ja: '詫間' }, mins: 15, mode: 'taxi', query: '詫間 宿泊' },
      { name: { en: 'Kan-onji', ko: '간온지', zh: '觀音寺', ja: '観音寺' }, mins: 30, mode: 'taxi', query: '観音寺駅 ホテル' },
      { name: { en: 'Takamatsu', ko: '다카마쓰', zh: '高松', ja: '高松' }, mins: 70, mode: 'train', query: '高松駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Sanuki udon', ko: '사누키 우동', zh: '讚岐烏龍麵', ja: '讃岐うどん' }, months: ALL_MONTHS, desc: { en: 'Kagawa\'s famously firm, chewy wheat noodles. Contains wheat.', ko: '쫄깃한 식감으로 유명한 가가와의 밀가루 국수. 밀이 들어 있습니다.', zh: '以Q彈嚼勁聞名的香川烏龍麵，含小麥。', ja: 'コシの強さで知られる香川のうどん。小麦を使用。' } },
      { name: { en: 'Honetsuki-dori', ko: '호네쓰키도리', zh: '帶骨雞腿', ja: '骨付鳥' }, months: ALL_MONTHS, desc: { en: 'A whole chicken leg roasted on the bone with garlic and spices.', ko: '뼈째 구운 닭다리. 마늘과 향신료로 맛을 냅니다.', zh: '整隻帶骨雞腿以大蒜和香料烤製。', ja: 'にんにくとスパイスで焼き上げる骨付きの鶏もも肉。' } }
    ],
    foodArea: '三豊市'
  }
);

// 四国地方の景色（愛媛・高知・香川の追加分）
var SHIKOKU_EHIME = { en: 'Ehime', ko: '에히메현', zh: '愛媛縣', ja: '愛媛県' };
var SHIKOKU_KOCHI = { en: 'Kochi', ko: '고치현', zh: '高知縣', ja: '高知県' };

SPOTS.push(
  {
    id: 'dogo-onsen',
    region: 'shikoku',
    pref: SHIKOKU_EHIME,
    kids: {
      level: 'ok',
      note: {
        en: 'The bath water is hot. Keep small children\'s soaks short and give them water afterwards.',
        ko: '탕의 물이 뜨겁습니다. 어린아이는 짧게 몸을 담그게 하고, 목욕 후에는 물을 마시게 하세요.',
        zh: '泉水溫度偏高，年幼孩子請縮短泡湯時間，泡完記得補充水分。',
        ja: 'お湯は熱めです。小さな子どもは短めに入り、入浴後は水分をとらせてください。'
      }
    },
    photo: {"file": "assets/photos/dogo-onsen.webp", "title": "Dogo onsen honkan long exposure", "author": "Japanexperterna.se", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Dogo_onsen_honkan_long_exposure.jpg"},
    scene: 'onsen',
    lat: 33.852, lng: 132.786,
    kinds: ['onsen', 'history', 'night'],
    time: 'evening',
    best: ALL_MONTHS,
    timing: { ref: 'sunset', offset: 30 },
    dest: '道後温泉本館',
    official: { url: 'https://dogo.jp/onsen/honkan', name: { en: 'Dogo Onsen Official Site (Dogo Onsen Ryokan Association)', ko: '도고 온천 공식 사이트 (도고 온천 료칸 협동조합)', zh: '道後溫泉官方網站（道後溫泉旅館協同組合）', ja: '道後温泉公式サイト（道後温泉旅館協同組合）' } },
    name: { en: 'Dogo Onsen Honkan at Dusk', ko: '해 질 녘의 도고 온천 본관', zh: '黃昏的道後溫泉本館', ja: '夕暮れの道後温泉本館' },
    area: { en: 'Matsuyama · Dogo', ko: '마쓰야마시 · 도고', zh: '松山市・道後', ja: '松山市・道後' },
    summary: {
      en: 'One of Japan\'s oldest hot springs, crowned by a grand wooden bathhouse from the Meiji era. After dark its paper windows glow warmly over the street.',
      ko: '일본에서 가장 오래된 온천 중 하나로, 메이지 시대에 지은 웅장한 목조 공중목욕탕이 상징입니다. 해가 지면 창호지 창문이 거리 위로 따뜻하게 빛납니다.',
      zh: '日本最古老的溫泉之一，地標是明治時代建造的木造大浴場。入夜後，紙窗透出溫暖燈光，映照整條街道。',
      ja: '日本最古級の温泉。明治時代に建てられた木造の本館が象徴です。日が暮れると障子窓が温かく灯り、通りを照らします。'
    },
    bestText: {
      en: 'All year, from dusk into the evening when the building is lit up. Cool autumn and winter nights are especially cozy.',
      ko: '연중. 건물에 불이 켜지는 해 질 녘부터 저녁까지. 선선한 가을과 겨울밤이 특히 운치 있습니다.',
      zh: '全年皆可，建議在黃昏到夜晚、建築亮燈時前往。涼爽的秋冬夜晚格外有氣氛。',
      ja: '通年。建物に明かりがともる夕暮れから夜。涼しい秋冬の夜はとくに風情があります。'
    },
    viewpoint: { en: 'The square in front of the main building', ko: '본관 앞 광장', zh: '本館前的廣場', ja: '本館前の広場' },
    warnings: [
      {
        en: 'The main building has gone through years of conservation work, and its operating status, bathing options and hours have changed. Check official info before you go.',
        ko: '본관은 수년간 보존 수리 공사를 거쳤고, 영업 상황과 입욕 코스, 영업 시간이 바뀌어 왔습니다. 출발 전 공식 정보를 확인하세요.',
        zh: '本館歷經多年保存修繕工程，營業狀況、入浴方案與營業時間都曾變動。出發前請確認官方資訊。',
        ja: '本館は数年にわたる保存修理工事を経ており、営業状況や入浴コース、営業時間が変わってきました。公式情報を確認してください。'
      },
      {
        en: 'Evenings and weekends get crowded, and there can be a wait to get in. Arrive early or try a weekday.',
        ko: '저녁과 주말에는 붐벼 입장까지 기다릴 수 있습니다. 일찍 가거나 평일을 노리세요.',
        zh: '傍晚與週末人潮眾多，入場可能需要排隊。建議早點到或選擇平日。',
        ja: '夕方や週末は混み合い、入館まで待つことがあります。早めに行くか平日がおすすめです。'
      }
    ],
    stays: [
      { name: { en: 'Dogo Onsen (ryokan)', ko: '도고 온천 (료칸)', zh: '道後溫泉（旅館）', ja: '道後温泉（旅館）' }, mins: 5, mode: 'walk', query: '道後温泉 旅館' },
      { name: { en: 'Central Matsuyama (Okaido)', ko: '마쓰야마 시내 (오카이도)', zh: '松山市中心（大街道）', ja: '松山市中心部（大街道）' }, mins: 15, mode: 'train', query: '大街道 ホテル' },
      { name: { en: 'Matsuyama Station area', ko: '마쓰야마역 주변', zh: '松山站周邊', ja: '松山駅周辺' }, mins: 25, mode: 'train', query: '松山駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Tai-meshi (sea bream rice)', ko: '다이메시 (도미밥)', zh: '鯛魚飯', ja: '鯛めし' }, months: ALL_MONTHS, desc: { en: 'Ehime\'s signature dish of sea bream with rice, either cooked together or served raw over rice with a sauce.', ko: '에히메를 대표하는 도미밥. 도미를 쌀과 함께 짓거나, 회를 양념과 함께 밥에 얹어 먹습니다.', zh: '愛媛的招牌料理。有把鯛魚和米一起炊煮的，也有將生魚片拌醬汁鋪在飯上的吃法。', ja: '愛媛を代表する料理。鯛を米と一緒に炊き込むものと、刺身をたれとともにご飯にのせるものがあります。' } },
      { name: { en: 'Ehime mikan oranges', ko: '에히메 귤', zh: '愛媛蜜柑', ja: '愛媛みかん' }, months: [11, 12, 1, 2], desc: { en: 'Sweet, easy-peel citrus that Ehime is famous for. Fresh fruit in winter; juice all year.', ko: '에히메의 명물인 달고 껍질이 잘 벗겨지는 귤. 생과는 겨울, 주스는 연중 즐길 수 있습니다.', zh: '愛媛名產，香甜又好剝的柑橘。冬季吃鮮果，果汁則全年都喝得到。', ja: '愛媛名産の甘くむきやすいみかん。生の実は冬、ジュースは一年中楽しめます。' } },
      { name: { en: 'Botchan dango', ko: '봇짱 당고', zh: '少爺糰子', ja: '坊っちゃん団子' }, months: ALL_MONTHS, desc: { en: 'Three-colored sweet dumplings on a stick, named after the novel set in Matsuyama.', ko: '마쓰야마가 무대인 소설에서 이름을 딴 삼색 경단 꼬치.', zh: '以松山為舞台的小說命名的三色糰子串。', ja: '松山が舞台の小説にちなんだ、三色の串団子。' } }
    ],
    foodArea: '道後温泉'
  },
  {
    id: 'shimanami',
    region: 'shikoku',
    pref: SHIKOKU_EHIME,
    kids: {
      level: 'caution',
      note: {
        en: 'The full route is long, with climbs up to each bridge and strong crosswinds. For children, pick a short section and take breaks.',
        ko: '전체 코스는 길고, 다리마다 오르막이 있으며 옆바람이 강합니다. 아이와 함께라면 짧은 구간만 골라 쉬면서 달리세요.',
        zh: '全程很長，每座橋前都有上坡，側風也很強。帶孩子的話，請只挑一小段並多休息。',
        ja: '全線は長く、橋ごとに上り坂があり、横風も強く吹きます。子ども連れは短い区間を選び、休みながら走りましょう。'
      }
    },
    photo: {"file": "assets/photos/shimanami.webp", "title": "Kurushima-Kaikyo Bridge, Seto Inland Sea, Japan", "author": "OKJaguar", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Kurushima-Kaikyo_Bridge,_Seto_Inland_Sea,_Japan.jpg"},
    scene: 'sea',
    lat: 34.1199, lng: 133.0335,
    kinds: ['sea', 'nature'],
    time: 'day',
    best: [3, 4, 5, 10, 11],
    timing: { ref: 'fixed', at: 600 },
    dest: '亀老山展望公園',
    official: { url: 'https://shimanami-cycle.or.jp/', name: { en: 'Shimanami Japan', ko: '시마나미 재팬', zh: '島波日本（SHIMANAMI JAPAN）', ja: 'しまなみジャパン' } },
    name: { en: 'Cycling the Shimanami Kaido Bridges', ko: '자전거로 달리는 시마나미 해도', zh: '騎單車橫越島波海道', ja: '自転車で渡るしまなみ海道' },
    area: { en: 'Imabari · Oshima', ko: '이마바리시 · 오시마', zh: '今治市・大島', ja: '今治市・大島' },
    summary: {
      en: 'A chain of bridges hops across the islands of the Seto Inland Sea, with a cycle path running the whole way. From the hilltop on Oshima, the long Kurushima-Kaikyo Bridge strides over a sea dotted with islets.',
      ko: '세토 내해의 섬들을 다리로 이어 가는 길로, 전 구간에 자전거길이 나 있습니다. 오시마의 산 위에서는 긴 구루시마 해협 대교가 작은 섬들이 흩어진 바다를 가로지르는 모습이 보입니다.',
      zh: '一座座大橋串起瀨戶內海的島嶼，全程都有自行車道。從大島山頂望去，長長的來島海峽大橋跨越點綴著小島的海面。',
      ja: '瀬戸内海の島々を橋でつなぐ道で、全線に自転車道が整備されています。大島の山頂からは、小島が点在する海を長い来島海峡大橋がまたぐ姿が見渡せます。'
    },
    bestText: {
      en: 'Spring (Mar–May) and autumn (Oct–Nov) for mild weather and clear views. Summer is hot with little shade.',
      ko: '날씨가 온화하고 시야가 맑은 봄(3~5월)과 가을(10~11월). 여름은 덥고 그늘이 거의 없습니다.',
      zh: '氣候宜人、視野清晰的春季（3～5月）與秋季（10～11月）。夏季炎熱且幾乎沒有遮蔭。',
      ja: '気候が穏やかで見通しのよい春（3〜5月）と秋（10〜11月）。夏は暑く、日陰がほとんどありません。'
    },
    viewpoint: { en: 'Mt. Kiro Observatory Park (Oshima)', ko: '기로산 전망공원 (오시마)', zh: '龜老山展望公園（大島）', ja: '亀老山展望公園（大島）' },
    warnings: [
      {
        en: 'Rental bike terminals have set hours and return rules, and bridges can close to bikes in strong wind. Check official info and plan your return before you set off.',
        ko: '대여 자전거 터미널은 영업 시간과 반납 규칙이 정해져 있고, 강풍 때는 다리의 자전거 통행이 막힐 수 있습니다. 출발 전 공식 정보를 확인하고 돌아올 방법을 정해 두세요.',
        zh: '租車站有營業時間與還車規定，強風時橋上也可能禁止自行車通行。出發前請確認官方資訊並安排好回程。',
        ja: 'レンタサイクルのターミナルには営業時間や返却のルールがあり、強風時は橋の自転車通行が止まることもあります。公式情報を確認し、帰り方を決めてから出発してください。'
      },
      {
        en: 'The road up to the observatory is very steep. Many people go up by taxi or car instead of cycling.',
        ko: '전망대로 오르는 길은 매우 가파릅니다. 자전거 대신 택시나 차로 올라가는 사람이 많습니다.',
        zh: '通往展望台的坡道非常陡，不少人改搭計程車或開車上山。',
        ja: '展望台への道はかなりの急坂です。自転車ではなくタクシーや車で上る人も多くいます。'
      }
    ],
    stays: [
      { name: { en: 'Oshima (island inns)', ko: '오시마 (섬 숙소)', zh: '大島（島上民宿）', ja: '大島（島の宿）' }, mins: 15, mode: 'taxi', query: '今治市 大島 宿泊' },
      { name: { en: 'Imabari', ko: '이마바리', zh: '今治', ja: '今治' }, mins: 40, mode: 'bus', query: '今治駅 ホテル' },
      { name: { en: 'Onomichi', ko: '오노미치', zh: '尾道', ja: '尾道' }, mins: 80, mode: 'bus', query: '尾道駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Imabari yakitori', ko: '이마바리 야키토리', zh: '今治烤雞', ja: '今治焼き鳥' }, months: ALL_MONTHS, desc: { en: 'Chicken pressed and cooked crisp on a hot iron plate rather than grilled on skewers.', ko: '꼬치에 꿰어 굽는 대신 뜨거운 철판에 눌러 바삭하게 구운 닭고기.', zh: '不用竹籤炭烤，而是在熱鐵板上壓煎得香脆的雞肉。', ja: '串で焼くのではなく、熱い鉄板で押さえつけてカリッと焼く鶏料理。' } },
      { name: { en: 'Seto Inland Sea bream', ko: '세토 내해 도미', zh: '瀨戶內海鯛魚', ja: '瀬戸内の鯛' }, months: [3, 4, 5], desc: { en: 'Sea bream from the fast currents between the islands, at its best in spring as sashimi or grilled.', ko: '섬 사이의 빠른 조류에서 자란 도미. 봄이 제철로, 회나 구이로 즐깁니다.', zh: '在島嶼間急流中長大的鯛魚，春季最美味，可做生魚片或烤魚。', ja: '島々の間の速い潮で育つ鯛。春が旬で、刺身や塩焼きで。' } }
    ],
    foodArea: '今治市'
  },
  {
    id: 'katsurahama',
    region: 'shikoku',
    pref: SHIKOKU_KOCHI,
    kids: {
      level: 'caution',
      note: {
        en: 'Swimming is prohibited. Waves are strong and the beach drops off steeply, so keep children well back from the water\'s edge.',
        ko: '수영은 금지되어 있습니다. 파도가 세고 해변이 급격히 깊어지니 아이를 물가에서 멀리 떨어뜨려 두세요.',
        zh: '這裡禁止游泳。浪大且海底陡降，請讓孩子遠離水邊。',
        ja: '遊泳は禁止です。波が強く、浜は急に深くなるので、子どもを波打ち際から十分離してください。'
      }
    },
    photo: {"file": "assets/photos/katsurahama.webp", "title": "Kochi Katsurahama Daytime 1", "author": "京浜にけ", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Kochi_Katsurahama_Daytime_1.JPG"},
    scene: 'sea',
    lat: 33.497, lng: 133.574,
    kinds: ['sea', 'history'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 600 },
    dest: '桂浜',
    official: { url: 'https://katsurahama-park.com/', name: { en: 'Katsurahama Park (official site)', ko: '가쓰라하마 공원 (공식 사이트)', zh: '桂濱公園（官方網站）', ja: '桂浜公園 公式サイト' } },
    name: { en: 'Katsurahama Beach and the Pacific', ko: '태평양을 마주한 가쓰라하마', zh: '面向太平洋的桂濱', ja: '太平洋を望む桂浜' },
    area: { en: 'Kochi', ko: '고치시', zh: '高知市', ja: '高知市' },
    summary: {
      en: 'A graceful arc of sand and pebbles between two pine-covered headlands, facing the open Pacific. A small shrine perches on the rocks, and a statue of Sakamoto Ryoma looks out to sea from the hill above.',
      ko: '소나무가 우거진 두 곶 사이로 모래와 자갈이 활처럼 휘어진 해변이 탁 트인 태평양을 마주합니다. 바위 위에는 작은 신사가 있고, 언덕 위에서는 사카모토 료마 동상이 바다를 바라봅니다.',
      zh: '兩座長滿松樹的岬角之間，沙礫海灘劃出優美弧線，面向遼闊的太平洋。岩石上有座小神社，山丘上的坂本龍馬像眺望著大海。',
      ja: '松に覆われた二つの岬の間に、砂浜が弓なりに広がり、太平洋に向かって開けています。岩の上には小さな祠があり、丘の上からは坂本龍馬像が海を見つめています。'
    },
    bestText: {
      en: 'All year, on a clear day when the sea turns deep blue. The beach is also a famous spot for moon viewing.',
      ko: '연중. 바다가 짙푸르게 빛나는 맑은 날. 달맞이 명소로도 유명합니다.',
      zh: '全年皆可，挑選海水呈深藍色的晴天。這裡也是著名的賞月勝地。',
      ja: '通年。海が深い青に染まる晴れた日に。月の名所としても知られます。'
    },
    viewpoint: { en: 'The beach toward Ryuozaki Cape', ko: '류오자키곶을 바라보는 해변', zh: '望向龍王岬的海灘', ja: '龍王岬を望む浜' },
    warnings: [
      {
        en: 'Swimming is prohibited because of high waves and strong currents. Do not wade in, even on calm-looking days.',
        ko: '높은 파도와 강한 조류 때문에 수영이 금지되어 있습니다. 잔잔해 보이는 날에도 물에 들어가지 마세요.',
        zh: '因浪高流急，這裡禁止游泳。即使看似風平浪靜，也請勿下水。',
        ja: '高波と強い流れのため遊泳禁止です。穏やかに見える日でも海に入らないでください。'
      },
      {
        en: 'Buses from central Kochi are not frequent. Check the return times before you go.',
        ko: '고치 시내에서 가는 버스는 편수가 많지 않습니다. 출발 전 돌아오는 시간을 확인하세요.',
        zh: '從高知市區出發的公車班次不多，出發前請確認回程時間。',
        ja: '高知市中心部からのバスは本数が多くありません。帰りの時刻を確認してから出かけましょう。'
      }
    ],
    stays: [
      { name: { en: 'Central Kochi (Harimayabashi)', ko: '고치 시내 (하리마야바시)', zh: '高知市中心（播磨屋橋）', ja: '高知市中心部（はりまや橋）' }, mins: 30, mode: 'bus', query: 'はりまや橋 ホテル' },
      { name: { en: 'Kochi Station area', ko: '고치역 주변', zh: '高知站周邊', ja: '高知駅周辺' }, mins: 35, mode: 'bus', query: '高知駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Katsuo no tataki', ko: '가쓰오 다타키', zh: '炙燒鰹魚', ja: 'カツオのたたき' }, months: ALL_MONTHS, desc: { en: 'Bonito seared over a straw fire, sliced thick and eaten with garlic and salt or ponzu. Best in spring and autumn.', ko: '짚불에 겉만 구운 가다랑어를 두툼하게 썰어 마늘과 소금, 또는 폰즈와 함께 먹습니다. 봄과 가을이 제철입니다.', zh: '用稻草火炙燒表面的鰹魚，切成厚片，搭配大蒜和鹽或柚子醋。春秋兩季最好吃。', ja: '藁焼きで表面をあぶったカツオを厚切りにし、にんにくと塩やポン酢で。春と秋が旬。' } },
      { name: { en: 'Tosa sake', ko: '도사 사케', zh: '土佐日本酒', ja: '土佐の地酒' }, months: ALL_MONTHS, alcohol: true, desc: { en: 'Kochi is known for crisp, dry sake that pairs well with seafood.', ko: '고치는 해산물과 잘 어울리는 깔끔한 드라이 사케로 유명합니다.', zh: '高知以清爽辛口、適合搭配海鮮的日本酒聞名。', ja: '高知は魚料理に合う、すっきりした辛口の酒で知られます。' } }
    ],
    foodArea: '高知市'
  },
  {
    id: 'shimanto',
    region: 'shikoku',
    pref: SHIKOKU_KOCHI,
    kids: {
      level: 'caution',
      note: {
        en: 'The low bridges have no railings, and cars use them too. Hold children\'s hands while crossing and keep them away from the edge.',
        ko: '잠수교에는 난간이 없고 차도 지나갑니다. 건널 때는 아이의 손을 꼭 잡고 가장자리에서 떨어지게 하세요.',
        zh: '沉下橋沒有欄杆，汽車也會通行。過橋時請牽好孩子，遠離橋邊。',
        ja: '沈下橋には欄干がなく、車も通ります。渡るときは子どもと手をつなぎ、端に近づけないでください。'
      }
    },
    photo: {"file": "assets/photos/shimanto.webp", "title": "Shimanto sada chinkabashi", "author": "四万十人", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Shimanto_sada_chinkabashi.jpg"},
    scene: 'falls',
    lat: 33.0154, lng: 132.8859,
    kinds: ['nature'],
    time: 'day',
    best: [4, 5, 6, 7, 8, 9, 10],
    timing: { ref: 'fixed', at: 600 },
    dest: '佐田沈下橋',
    official: { url: 'https://www.shimanto-kankou.com/kanko/shimanto-river/shimantoriver.html', name: { en: 'Shimanto City Tourism Association', ko: '시만토시 관광협회', zh: '四萬十市觀光協會', ja: '四万十市観光協会' } },
    name: { en: 'Shimanto River\'s Low-Water Bridges', ko: '시만토강의 잠수교', zh: '四萬十川的沉下橋', ja: '四万十川の沈下橋' },
    area: { en: 'Shimanto', ko: '시만토시', zh: '四萬十市', ja: '四万十市' },
    summary: {
      en: 'Often called Japan\'s last clear stream, the Shimanto winds through green hills. Its simple "chinkabashi" bridges have no railings, so floods can pass over them without washing them away.',
      ko: '일본 최후의 청류로 불리는 시만토강이 푸른 산 사이를 굽이쳐 흐릅니다. 소박한 잠수교 \'친카바시\'는 난간이 없어, 홍수 때 물이 다리 위로 넘쳐도 떠내려가지 않습니다.',
      zh: '有「日本最後的清流」之稱的四萬十川，在青翠山間蜿蜒流淌。樸素的沉下橋沒有欄杆，洪水來時河水漫過橋面也不會把橋沖走。',
      ja: '「日本最後の清流」と呼ばれる四万十川が、緑の山あいを蛇行して流れます。素朴な沈下橋には欄干がなく、増水時は水が橋の上を越えても流されないつくりです。'
    },
    bestText: {
      en: 'Spring through autumn, on a sunny day after a spell of dry weather when the water is clearest.',
      ko: '봄부터 가을까지. 맑은 날이 이어져 물이 가장 투명한 날.',
      zh: '春季到秋季，挑選連續幾天放晴、河水最清澈的日子。',
      ja: '春から秋。晴れが続き、水がいちばん澄んでいる日に。'
    },
    viewpoint: { en: 'Riverbank by Sada Chinkabashi', ko: '사다 잠수교 옆 강변', zh: '佐田沉下橋旁的河岸', ja: '佐田沈下橋のたもとの河原' },
    warnings: [
      {
        en: 'After heavy rain the bridges can be submerged and closed. Check the weather and river conditions before you go.',
        ko: '큰비가 내린 뒤에는 다리가 물에 잠겨 통행이 막힐 수 있습니다. 출발 전 날씨와 강 상황을 확인하세요.',
        zh: '大雨過後橋面可能被淹沒而封閉，出發前請確認天氣與河川狀況。',
        ja: '大雨の後は橋が水に沈み、通行止めになることがあります。天気と川の状況を確認してください。'
      },
      {
        en: 'Public transport along the river is very limited. Rent a bicycle or car, or use a taxi from Nakamura.',
        ko: '강을 따라가는 대중교통은 매우 적습니다. 자전거나 렌터카를 빌리거나 나카무라에서 택시를 이용하세요.',
        zh: '沿河的大眾運輸非常少，建議租自行車或租車，或從中村搭計程車。',
        ja: '川沿いの公共交通はごく限られます。レンタサイクルやレンタカー、中村からのタクシーを利用しましょう。'
      }
    ],
    stays: [
      { name: { en: 'Nakamura (central Shimanto)', ko: '나카무라 (시만토 시내)', zh: '中村（四萬十市區）', ja: '中村（四万十市中心部）' }, mins: 20, mode: 'taxi', query: '中村駅 ホテル' },
      { name: { en: 'Kochi city', ko: '고치 시내', zh: '高知市區', ja: '高知市内' }, mins: 120, mode: 'train', query: '高知駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Grilled ayu sweetfish', ko: '은어 소금구이', zh: '鹽烤香魚', ja: '鮎の塩焼き' }, months: [6, 7, 8, 9], desc: { en: 'A delicate river fish with a fresh, melon-like aroma, salted and grilled whole.', ko: '수박 같은 은은한 향이 나는 민물고기를 통째로 소금구이한 요리.', zh: '帶有淡淡瓜果清香的溪魚，整尾抹鹽烤熟。', ja: '瓜のような爽やかな香りの川魚を、丸ごと塩焼きに。' } },
      { name: { en: 'Aonori tempura', ko: '파래 튀김', zh: '青海苔天婦羅', ja: '青のりの天ぷら' }, months: ALL_MONTHS, desc: { en: 'Fragrant green river laver from the brackish lower Shimanto, fried in a light batter. Contains wheat.', ko: '시만토강 하류의 기수역에서 나는 향긋한 파래를 가볍게 튀긴 것. 밀이 들어 있습니다.', zh: '以四萬十川下游河海交界處採收的青海苔，裹上薄麵衣油炸，香氣十足，含小麥。', ja: '四万十川河口の汽水域でとれる香り高い青のりを、軽い衣で揚げたもの。小麦を使用。' } }
    ],
    foodArea: '四万十市'
  },
  {
    id: 'ritsurin',
    region: 'shikoku',
    pref: SHIKOKU_KAGAWA,
    kids: {
      level: 'ok',
      note: {
        en: 'Paths are flat and easy, but many ponds have no fences. Keep small children close by the water.',
        ko: '길은 평평하고 걷기 쉽지만 연못 대부분에 울타리가 없습니다. 물가에서는 어린아이를 가까이 두세요.',
        zh: '步道平坦好走，但多數池塘沒有圍欄。在水邊請讓年幼孩子待在身邊。',
        ja: '園路は平らで歩きやすいですが、池の多くに柵がありません。水辺では小さな子どもから目を離さないでください。'
      }
    },
    photo: {"file": "assets/photos/ritsurin.webp", "title": "Ritsurin Garden 20170610-3", "author": "Suicasmo", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Ritsurin_Garden_20170610-3.jpg"},
    scene: 'grass',
    lat: 34.3295, lng: 134.0439,
    kinds: ['history', 'nature'],
    time: 'day',
    best: ALL_MONTHS,
    timing: { ref: 'fixed', at: 540 },
    dest: '栗林公園',
    official: { url: 'https://www.my-kagawa.jp/ritsuringarden/', name: { en: 'Kagawa Prefecture Tourism Association', ko: '가가와현 관광협회', zh: '香川縣觀光協會', ja: '香川県観光協会' } },
    name: { en: 'Ritsurin Garden', ko: '리쓰린 공원', zh: '栗林公園', ja: '栗林公園' },
    area: { en: 'Takamatsu', ko: '다카마쓰시', zh: '高松市', ja: '高松市' },
    summary: {
      en: 'A vast strolling garden built by the feudal lords of Takamatsu, with ponds, arched bridges and carefully shaped pines set against the wooded slopes of Mt. Shiun.',
      ko: '다카마쓰의 영주들이 만든 넓은 회유식 정원. 연못과 아치형 다리, 정성껏 다듬은 소나무가 숲이 우거진 시운산을 배경으로 펼쳐집니다.',
      zh: '由高松歷代藩主打造的大型迴遊式庭園。池塘、拱橋與精心修剪的松樹，以林木蒼翠的紫雲山為背景。',
      ja: '高松藩の歴代藩主が築いた広大な回遊式大名庭園。池や反り橋、手入れの行き届いた松が、紫雲山の緑を背に広がります。'
    },
    bestText: {
      en: 'Beautiful all year: plum blossoms in late winter, cherry blossoms in spring, fresh green in early summer and autumn colors from late November.',
      ko: '연중 아름답습니다. 늦겨울 매화, 봄 벚꽃, 초여름 신록, 11월 하순부터 단풍.',
      zh: '四季皆美：冬末梅花、春季櫻花、初夏新綠，11月下旬起賞楓。',
      ja: '一年を通して美しい庭園。冬の終わりは梅、春は桜、初夏は新緑、11月下旬からは紅葉。'
    },
    viewpoint: { en: 'Hiraiho hill, looking down on Engetsu-kyo Bridge', ko: '히라이호 언덕에서 내려다보는 엔게쓰쿄', zh: '從飛來峰俯瞰偃月橋', ja: '飛来峰から望む偃月橋' },
    warnings: [
      {
        en: 'Opening hours change through the year, and seasonal evening illuminations are held on set dates. Check official info before you go.',
        ko: '개원 시간은 시기에 따라 바뀌며, 계절 야간 라이트업은 정해진 기간에만 열립니다. 출발 전 공식 정보를 확인하세요.',
        zh: '開園時間依季節調整，季節性夜間點燈只在特定期間舉行。出發前請確認官方資訊。',
        ja: '開園時間は時期によって変わり、季節のライトアップは期間限定です。公式情報を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Central Takamatsu (Kawaramachi)', ko: '다카마쓰 시내 (가와라마치)', zh: '高松市中心（瓦町）', ja: '高松市中心部（瓦町）' }, mins: 20, mode: 'walk', query: '瓦町 ホテル' },
      { name: { en: 'Takamatsu Station area', ko: '다카마쓰역 주변', zh: '高松站周邊', ja: '高松駅周辺' }, mins: 15, mode: 'train', query: '高松駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Sanuki udon', ko: '사누키 우동', zh: '讚岐烏龍麵', ja: '讃岐うどん' }, months: ALL_MONTHS, desc: { en: 'Kagawa\'s famously firm, chewy wheat noodles. Contains wheat.', ko: '쫄깃한 식감으로 유명한 가가와의 밀가루 국수. 밀이 들어 있습니다.', zh: '以Q彈嚼勁聞名的香川烏龍麵，含小麥。', ja: 'コシの強さで知られる香川のうどん。小麦を使用。' } },
      { name: { en: 'Wasanbon sugar sweets', ko: '와삼본 화과자', zh: '和三盆糖點心', ja: '和三盆の干菓子' }, months: ALL_MONTHS, desc: { en: 'Tiny, delicate sweets pressed from fine local sugar that melts on the tongue. Lovely with matcha.', ko: '입에서 사르르 녹는 고운 지역 설탕을 틀에 찍어 만든 작은 과자. 말차와 잘 어울립니다.', zh: '用入口即化的在地細砂糖壓製而成的小巧點心，很適合配抹茶。', ja: '口どけのよい讃岐特産の砂糖を型で押し固めた、小さく上品なお菓子。抹茶とともに。' } }
    ],
    foodArea: '高松市 栗林公園'
  },
  {
    id: 'naoshima',
    region: 'shikoku',
    pref: SHIKOKU_KAGAWA,
    kids: {
      level: 'ok',
      note: {
        en: 'The island is hilly and summers are hot. Bring water and hats, and plan rest stops for children.',
        ko: '섬은 언덕이 많고 여름이 덥습니다. 물과 모자를 챙기고 아이를 위해 쉬는 시간을 계획하세요.',
        zh: '島上坡道多，夏季炎熱。請帶水和帽子，並為孩子安排休息時間。',
        ja: '島は坂が多く、夏は暑くなります。水と帽子を持ち、子どもの休憩を予定に入れましょう。'
      }
    },
    photo: {"file": "assets/photos/naoshima.webp", "title": "View west from Naoshima, -15 Aug. 2010 a", "author": "shoyanishikawa from Japan", "license": "CC BY 2.1 jp", "licenseUrl": "https://creativecommons.org/licenses/by/2.1/jp/deed.en", "page": "https://commons.wikimedia.org/wiki/File:View_west_from_Naoshima,_-15_Aug._2010_a.jpg"},
    scene: 'sea',
    lat: 34.4464, lng: 133.9956,
    kinds: ['sea'],
    time: 'day',
    best: [3, 4, 5, 6, 9, 10, 11],
    timing: { ref: 'fixed', at: 600 },
    dest: '直島 南瓜',
    official: { url: 'https://naoshima.net/ja/', name: { en: 'Naoshima Tourism Association', ko: '나오시마정 관광협회', zh: '直島町觀光協會', ja: '直島町観光協会' } },
    name: { en: 'Naoshima Art Island and the Yellow Pumpkin', ko: '예술의 섬 나오시마와 노란 호박', zh: '藝術之島直島與黃南瓜', ja: 'アートの島・直島と黄色いかぼちゃ' },
    area: { en: 'Naoshima', ko: '나오시마정', zh: '直島町', ja: '直島町' },
    summary: {
      en: 'A small island in the Seto Inland Sea turned into a world-famous art destination, with museums by Tadao Ando and Yayoi Kusama\'s polka-dotted yellow pumpkin sitting on a pier by the calm sea.',
      ko: '세토 내해의 작은 섬이 세계적인 예술 명소가 되었습니다. 안도 다다오가 설계한 미술관들, 그리고 잔잔한 바다 옆 부두 위에 놓인 구사마 야요이의 물방울무늬 노란 호박이 있습니다.',
      zh: '瀨戶內海的小島搖身一變成為世界知名的藝術勝地，有安藤忠雄設計的美術館，以及靜靜坐在海邊棧橋上的草間彌生圓點黃南瓜。',
      ja: '瀬戸内海の小さな島が、世界に知られるアートの島に。安藤忠雄設計の美術館が点在し、穏やかな海辺の桟橋には草間彌生の水玉の黄色いかぼちゃが置かれています。'
    },
    bestText: {
      en: 'Spring and autumn for comfortable walking and cycling between sites. Calm, sunny days make the sea and the pumpkin shine.',
      ko: '작품 사이를 걷거나 자전거로 다니기 좋은 봄과 가을. 바람 없고 맑은 날에는 바다와 호박이 더욱 빛납니다.',
      zh: '春秋兩季最適合步行或騎車往返各景點。無風的晴天，大海與南瓜更加耀眼。',
      ja: '作品の間を歩いたり自転車で回ったりしやすい春と秋。穏やかな晴れの日は海もかぼちゃも映えます。'
    },
    viewpoint: { en: 'The beach near the pumpkin pier (south coast)', ko: '호박이 있는 부두 근처 해변 (남쪽 해안)', zh: '南瓜棧橋旁的海灘（南岸）', ja: 'かぼちゃの桟橋近くの浜（島の南側）' },
    warnings: [
      {
        en: 'Museums close on set days of the week and some need advance reservations. Outdoor artworks can be removed for maintenance or bad weather. Check official info before you go.',
        ko: '미술관은 정기 휴관일이 있고 일부는 사전 예약이 필요합니다. 야외 작품은 보수나 악천후로 철거될 수 있습니다. 출발 전 공식 정보를 확인하세요.',
        zh: '美術館有固定休館日，部分需事先預約。戶外作品也可能因維修或天候而暫時撤下。出發前請確認官方資訊。',
        ja: '美術館には定休日があり、事前予約が必要な館もあります。屋外作品は修理や荒天で撤去されることもあります。公式情報を確認してください。'
      },
      {
        en: 'The island is reached by ferry from Takamatsu or Uno (Okayama). Check the ferry timetable and the last boat back.',
        ko: '섬에는 다카마쓰나 우노(오카야마)에서 페리로 갑니다. 페리 시간표와 돌아오는 마지막 배를 확인하세요.',
        zh: '前往直島需從高松或宇野（岡山）搭渡輪。請確認渡輪時刻表與回程末班船。',
        ja: '島へは高松港か宇野港（岡山）からフェリーで渡ります。時刻表と帰りの最終便を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Miyanoura (Naoshima port)', ko: '미야노우라 (나오시마 항구)', zh: '宮浦（直島港口）', ja: '宮浦（直島の港）' }, mins: 15, mode: 'bus', query: '直島 宮浦 宿泊' },
      { name: { en: 'Honmura (old village)', ko: '혼무라 (옛 마을)', zh: '本村（老街區）', ja: '本村' }, mins: 10, mode: 'bus', query: '直島 本村 宿泊' }
    ],
    foods: [
      { name: { en: 'Seto Inland Sea fish', ko: '세토 내해의 생선', zh: '瀨戶內海鮮魚', ja: '瀬戸内の魚' }, months: ALL_MONTHS, desc: { en: 'Fresh local catch such as sea bream and octopus, simply served on the island.', ko: '도미와 문어 등 갓 잡은 지역 생선을 섬에서 담백하게 즐깁니다.', zh: '鯛魚、章魚等新鮮在地漁獲，在島上以簡單方式料理。', ja: '鯛やタコなど、地元でとれた新鮮な魚をシンプルに味わえます。' } },
      { name: { en: 'Sanuki udon', ko: '사누키 우동', zh: '讚岐烏龍麵', ja: '讃岐うどん' }, months: ALL_MONTHS, desc: { en: 'Kagawa\'s famously firm, chewy wheat noodles. Contains wheat.', ko: '쫄깃한 식감으로 유명한 가가와의 밀가루 국수. 밀이 들어 있습니다.', zh: '以Q彈嚼勁聞名的香川烏龍麵，含小麥。', ja: 'コシの強さで知られる香川のうどん。小麦を使用。' } }
    ],
    foodArea: '直島'
  },
  {
    id: 'kotohira',
    region: 'shikoku',
    pref: SHIKOKU_KAGAWA,
    kids: {
      level: 'caution',
      note: {
        en: 'It is 785 stone steps to the main shrine, some of them steep. Young children may need carrying; bring water in summer.',
        ko: '본궁까지 785개의 돌계단이 있고 일부는 가파릅니다. 어린아이는 안고 올라가야 할 수 있으니, 여름에는 물을 챙기세요.',
        zh: '到本宮共有785級石階，部分相當陡。年幼孩子可能需要抱著走，夏季請帶水。',
        ja: '御本宮まで785段の石段があり、急な所もあります。小さな子どもは抱っこが必要になることも。夏は水を持参してください。'
      }
    },
    photo: {"file": "assets/photos/kotohira.webp", "title": "Kotohira-gu07n4500", "author": "663highland", "license": "CC BY 2.5", "licenseUrl": "https://creativecommons.org/licenses/by/2.5", "page": "https://commons.wikimedia.org/wiki/File:Kotohira-gu07n4500.jpg"},
    scene: 'town',
    lat: 34.184, lng: 133.809,
    kinds: ['history'],
    time: 'day',
    best: [3, 4, 5, 10, 11],
    timing: { ref: 'fixed', at: 540 },
    dest: '金刀比羅宮',
    official: { url: 'https://www.konpira.or.jp/', name: { en: 'Kotohira-gu Shrine', ko: '고토히라구', zh: '金刀比羅宮', ja: '金刀比羅宮' } },
    name: { en: 'Kotohira-gu (Konpira-san)', ko: '고토히라구 (곤피라상)', zh: '金刀比羅宮（金毘羅山）', ja: '金刀比羅宮（こんぴらさん）' },
    area: { en: 'Kotohira', ko: '고토히라정', zh: '琴平町', ja: '琴平町' },
    summary: {
      en: 'A long stone stairway climbs past shops and through forest to the main shrine of the guardian of seafarers. From its terrace, the Sanuki plain spreads out to the cone of Mt. Iino, "Sanuki Fuji".',
      ko: '상점가와 숲을 지나 긴 돌계단을 오르면 뱃사람의 수호신을 모신 본궁에 닿습니다. 본궁 옆 전망대에서는 사누키 평야와 원뿔 모양의 \'사누키 후지\' 이이노야마가 내려다보입니다.',
      zh: '長長的石階穿過商店街與森林，通往守護航海者的神社本宮。從本宮旁的觀景台，可眺望讚岐平原與圓錐形的「讚岐富士」飯野山。',
      ja: '参道の店並みと森を抜けて長い石段を上ると、海の守り神をまつる御本宮へ。展望台からは讃岐平野と、「讃岐富士」と呼ばれる飯野山が見渡せます。'
    },
    bestText: {
      en: 'Spring and autumn, when the climb is cool and the plain looks clear. Go early in the morning to avoid crowds and heat.',
      ko: '오르기 선선하고 평야가 맑게 보이는 봄과 가을. 붐빔과 더위를 피하려면 아침 일찍 가세요.',
      zh: '春秋兩季爬起來涼爽，平原景色也清晰。想避開人潮和炎熱，建議一早出發。',
      ja: '上りやすく平野が見通せる春と秋。混雑と暑さを避けるなら朝早くに。'
    },
    viewpoint: { en: 'Terrace beside the main shrine (785 steps up)', ko: '본궁 옆 전망대 (785계단 위)', zh: '本宮旁的觀景台（785級石階上）', ja: '御本宮横の展望台（785段）' },
    warnings: [
      {
        en: 'The climb to the main shrine takes most people 30–60 minutes each way on steep stone steps. Wear good shoes and take breaks.',
        ko: '본궁까지 가파른 돌계단을 편도 30~60분 정도 올라가야 합니다. 편한 신발을 신고 쉬어 가며 오르세요.',
        zh: '到本宮需沿陡峭石階攀登，單程約30～60分鐘。請穿好走的鞋並適時休息。',
        ja: '御本宮までは急な石段を片道30〜60分ほど上ります。歩きやすい靴で、休みながら上りましょう。'
      },
      {
        en: 'Steps can be slippery after rain. Shrine hours and events vary — check official info for your date.',
        ko: '비가 온 뒤에는 계단이 미끄러울 수 있습니다. 참배 시간과 행사 일정은 달라지므로 방문일의 공식 정보를 확인하세요.',
        zh: '雨後石階容易濕滑。參拜時間與祭典安排會變動，請確認當天的官方資訊。',
        ja: '雨の後は石段が滑りやすくなります。参拝時間や祭事は変わるので、訪れる日の公式情報を確認してください。'
      }
    ],
    stays: [
      { name: { en: 'Kotohira (Konpira Onsen)', ko: '고토히라 (곤피라 온천)', zh: '琴平（金毘羅溫泉）', ja: '琴平（こんぴら温泉）' }, mins: 10, mode: 'walk', query: 'こんぴら温泉 旅館' },
      { name: { en: 'Marugame', ko: '마루가메', zh: '丸龜', ja: '丸亀' }, mins: 25, mode: 'train', query: '丸亀駅 ホテル' },
      { name: { en: 'Takamatsu', ko: '다카마쓰', zh: '高松', ja: '高松' }, mins: 60, mode: 'train', query: '高松駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Sanuki udon', ko: '사누키 우동', zh: '讚岐烏龍麵', ja: '讃岐うどん' }, months: ALL_MONTHS, desc: { en: 'Kagawa\'s famously firm, chewy wheat noodles. Contains wheat.', ko: '쫄깃한 식감으로 유명한 가가와의 밀가루 국수. 밀이 들어 있습니다.', zh: '以Q彈嚼勁聞名的香川烏龍麵，含小麥。', ja: 'コシの強さで知られる香川のうどん。小麦を使用。' } },
      { name: { en: 'Wasanbon sugar sweets', ko: '와삼본 화과자', zh: '和三盆糖點心', ja: '和三盆の干菓子' }, months: ALL_MONTHS, desc: { en: 'Tiny, delicate sweets pressed from fine local sugar that melts on the tongue.', ko: '입에서 사르르 녹는 고운 지역 설탕을 틀에 찍어 만든 작은 과자.', zh: '用入口即化的在地細砂糖壓製而成的小巧點心。', ja: '口どけのよい讃岐特産の砂糖を型で押し固めた、小さく上品なお菓子。' } },
      { name: { en: 'Honetsuki-dori', ko: '호네쓰키도리', zh: '帶骨雞腿', ja: '骨付鳥' }, months: ALL_MONTHS, desc: { en: 'A whole chicken leg roasted on the bone with garlic and spices. Born in nearby Marugame.', ko: '뼈째 구운 닭다리. 마늘과 향신료로 맛을 내며, 가까운 마루가메가 원조입니다.', zh: '整隻帶骨雞腿以大蒜和香料烤製，發源於鄰近的丸龜。', ja: 'にんにくとスパイスで焼き上げる骨付きの鶏もも肉。近くの丸亀が発祥。' } }
    ],
    foodArea: '琴平町'
  },
  {
    id: 'shiudeyama',
    region: 'shikoku',
    pref: SHIKOKU_KAGAWA,
    kids: {
      level: 'ok',
      note: {
        en: 'The summit paths are short, but there are few toilets on the mountain and slots are timed in cherry season. Go to the toilet before heading up.',
        ko: '산꼭대기 산책로는 짧지만 산에는 화장실이 적고, 벚꽃 철에는 체류 시간이 정해져 있습니다. 올라가기 전에 화장실을 다녀오세요.',
        zh: '山頂步道不長，但山上廁所很少，賞櫻期間停留時間也有限制。上山前請先上好廁所。',
        ja: '山頂の遊歩道は短いですが、山の上はトイレが少なく、桜の時期は滞在時間も決まっています。登る前にトイレを済ませておきましょう。'
      }
    },
    photo: {"file": "assets/photos/shiudeyama.webp", "title": "Siundeyama 20200407 01", "author": "Dokudami", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Siundeyama_20200407_01.jpg"},
    scene: 'sea',
    lat: 34.2437, lng: 133.5958,
    kinds: ['flowers', 'sea'],
    time: 'day',
    best: [4],
    timing: { ref: 'fixed', at: 540 },
    dest: '紫雲出山',
    official: { url: 'https://www.mitoyo-kanko.com/mt-shiude/', name: { en: 'Mitoyo City Tourism Bureau', ko: '미토요시 관광교류국', zh: '三豐市觀光交流局', ja: '三豊市観光交流局' } },
    name: { en: 'Cherry Blossoms of Mt. Shiude over the Seto Inland Sea', ko: '세토 내해를 내려다보는 시우데산의 벚꽃', zh: '俯瞰瀨戶內海的紫雲出山櫻花', ja: '紫雲出山の桜と瀬戸内海' },
    area: { en: 'Mitoyo · Shonai Peninsula', ko: '미토요시 · 쇼나이 반도', zh: '三豐市・莊內半島', ja: '三豊市・荘内半島' },
    summary: {
      en: 'A 352 m peak at the tip of the Shonai Peninsula, where a thousand cherry trees bloom around the summit and frame a calm sea dotted with islands. In June, hydrangeas take over.',
      ko: '쇼나이 반도 끝자락에 솟은 해발 352m의 산. 정상 주변에 약 1,000그루의 벚꽃이 피어, 섬들이 떠 있는 잔잔한 바다를 액자처럼 감쌉니다. 6월에는 수국이 뒤를 잇습니다.',
      zh: '位於莊內半島前端、海拔352公尺的山。山頂周圍約有千棵櫻花樹，花團錦簇地框住點綴著島嶼的平靜海面。到了6月則換繡球花登場。',
      ja: '荘内半島の先にそびえる標高352mの山。山頂一帯に約1000本の桜が咲き、島々が浮かぶ穏やかな海を花が縁取ります。6月にはアジサイが山を彩ります。'
    },
    bestText: {
      en: 'Usually late March to mid-April, with full bloom often in early April. Hydrangeas usually bloom in June.',
      ko: '보통 3월 하순~4월 중순, 만개는 4월 초순인 경우가 많습니다. 수국은 보통 6월에 핍니다.',
      zh: '通常為3月下旬至4月中旬，滿開多在4月上旬。繡球花通常在6月盛開。',
      ja: '例年3月下旬〜4月中旬で、満開は4月上旬になることが多いです。アジサイは例年6月。'
    },
    viewpoint: { en: 'No. 3 Observatory near the summit', ko: '정상 부근 제3전망대', zh: '山頂附近的第3展望台', ja: '山頂近くの第3展望台' },
    warnings: [
      {
        en: 'In cherry season, cars (including rental cars and taxis) can usually drive up only with an advance-booked, timed ticket, and large buses are banned. Dates, prices and rules change yearly — check official info before you go.',
        ko: '벚꽃 철에는 보통 사전 예약한 시간제 티켓이 있어야 차(렌터카·택시 포함)로 올라갈 수 있고, 대형 버스는 통행이 금지됩니다. 기간과 요금, 규칙은 해마다 바뀌니 공식 정보를 확인하세요.',
        zh: '賞櫻期間，汽車（含租車與計程車）通常須事先預約分時段票券才能上山，大型巴士禁止通行。期間、費用與規定每年不同，出發前請確認官方資訊。',
        ja: '桜の時期は、車（レンタカー・タクシーを含む）は事前予約制の時間指定チケットがないと山頂へ上れないのが通例で、大型バスは通行できません。期間や料金、ルールは年ごとに変わるので公式情報を確認してください。'
      },
      {
        en: 'The mountain road is narrow, and buses are few. Walking up from Ohama port takes about 90 minutes; seasonal shuttles run from JR Takuma Station.',
        ko: '산길은 좁고 버스는 편수가 적습니다. 오하마 어항에서 걸어 오르면 약 90분 걸리며, 시즌 한정 셔틀이 JR 다쿠마역에서 운행됩니다.',
        zh: '山路狹窄，公車班次也很少。從大濱漁港步行上山約需90分鐘，季節限定接駁車由JR詫間站發車。',
        ja: '山道は狭く、バスの本数も少なめです。大浜漁港から歩いて登ると片道約90分。季節限定のシャトルがJR詫間駅から運行されます。'
      }
    ],
    stays: [
      { name: { en: 'Takuma', ko: '다쿠마', zh: '詫間', ja: '詫間' }, mins: 25, mode: 'taxi', query: '詫間 宿泊' },
      { name: { en: 'Kan-onji', ko: '간온지', zh: '觀音寺', ja: '観音寺' }, mins: 45, mode: 'taxi', query: '観音寺駅 ホテル' },
      { name: { en: 'Takamatsu', ko: '다카마쓰', zh: '高松', ja: '高松' }, mins: 100, mode: 'train', query: '高松駅 ホテル' }
    ],
    foods: [
      { name: { en: 'Sanuki udon', ko: '사누키 우동', zh: '讚岐烏龍麵', ja: '讃岐うどん' }, months: ALL_MONTHS, desc: { en: 'Kagawa\'s famously firm, chewy wheat noodles. Contains wheat.', ko: '쫄깃한 식감으로 유명한 가가와의 밀가루 국수. 밀이 들어 있습니다.', zh: '以Q彈嚼勁聞名的香川烏龍麵，含小麥。', ja: 'コシの強さで知られる香川のうどん。小麦を使用。' } },
      { name: { en: 'Sawara (Spanish mackerel)', ko: '삼치', zh: '土魠魚（鰆魚）', ja: '鰆（さわら）' }, months: [4, 5], desc: { en: 'Kagawa\'s herald of spring from the Seto Inland Sea, eaten as sashimi or in pressed sushi.', ko: '세토 내해에서 봄을 알리는 가가와의 생선. 회나 눌러 만든 초밥으로 즐깁니다.', zh: '來自瀨戶內海、宣告香川春天到來的魚，可做生魚片或押壽司。', ja: '瀬戸内海で春を告げる香川の魚。刺身や押し抜きずしで味わいます。' } }
    ],
    foodArea: '三豊市 詫間'
  }
);
