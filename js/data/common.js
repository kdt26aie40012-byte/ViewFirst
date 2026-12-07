// 共通データ：地方区分・食事カード
// 景色のデータは地方ごとのファイル（js/data/<地方>.js）が SPOTS に追加する。
// 所要時間・見頃は目安。公開前に公式情報で確認すること。
var ALL_MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

// 日本の8地方区分（北から順）
var REGIONS = [
  { id: 'hokkaido', name: { en: 'Hokkaido', ko: '홋카이도', zh: '北海道', ja: '北海道' } },
  { id: 'tohoku', name: { en: 'Tohoku', ko: '도호쿠', zh: '東北', ja: '東北' } },
  { id: 'kanto', name: { en: 'Kanto', ko: '간토', zh: '關東', ja: '関東' } },
  { id: 'chubu', name: { en: 'Chubu', ko: '주부', zh: '中部', ja: '中部' } },
  { id: 'kinki', name: { en: 'Kansai', ko: '간사이', zh: '關西', ja: '近畿' } },
  { id: 'chugoku', name: { en: 'Chugoku', ko: '주고쿠', zh: '中國地方', ja: '中国' } },
  { id: 'shikoku', name: { en: 'Shikoku', ko: '시코쿠', zh: '四國', ja: '四国' } },
  { id: 'kyushu', name: { en: 'Kyushu & Okinawa', ko: '규슈·오키나와', zh: '九州・沖繩', ja: '九州・沖縄' } }
];

// 景色1件の形（各地方ファイルで使う）
//   id, region（REGIONS の id）, pref（都道府県名・4言語）, area（市町村など・4言語）
//   photo: { file, title, author, license, licenseUrl, page }  Wikimedia Commons の実写写真と出典
//   scene: 写真が読めないときの代わりのイラスト（js/scenes.js）
//   kids.level: ok（注意書きのみ）/ caution（注意）/ avoid（子連れには不向き）
//   foods[].alcohol: true の名物は子連れのときに表示しない
var SPOTS = [];

// 食事カード（日本語の文は店員向け、意味は旅行者の言語で表示）
var DIET_ITEMS = [
  {
    id: 'vegetarian',
    label: { en: 'Vegetarian', ko: '채식', zh: '素食', ja: 'ベジタリアン' },
    ja: '私はベジタリアンです。肉や魚（だしを含む）は入っていますか？',
    meaning: {
      en: 'I am vegetarian. Does this contain meat or fish (including dashi broth)?',
      ko: '저는 채식주의자입니다. 고기나 생선(다시 국물 포함)이 들어 있나요?',
      zh: '我吃素。這道菜有肉或魚（包含高湯）嗎？',
      ja: '私はベジタリアンです。肉や魚（だしを含む）は入っていますか？'
    }
  },
  {
    id: 'halal',
    label: { en: 'Halal', ko: '할랄', zh: '清真', ja: 'ハラル' },
    ja: 'ハラルの食事をしています。豚肉やアルコール（みりん・料理酒を含む）は入っていますか？',
    meaning: {
      en: 'I eat halal. Does this contain pork or alcohol (including mirin and cooking sake)?',
      ko: '할랄 음식을 먹습니다. 돼지고기나 알코올(미림·요리술 포함)이 들어 있나요?',
      zh: '我只吃清真食物。這道菜有豬肉或酒精（包含味醂、料理酒）嗎？',
      ja: 'ハラルの食事をしています。豚肉やアルコール（みりん・料理酒を含む）は入っていますか？'
    }
  }
];

// 日本で表示が義務づけられている特定原材料8品目
var ALLERGENS = [
  { ja: 'えび', en: 'Shrimp', ko: '새우', zh: '蝦' },
  { ja: 'かに', en: 'Crab', ko: '게', zh: '螃蟹' },
  { ja: 'くるみ', en: 'Walnut', ko: '호두', zh: '核桃' },
  { ja: '小麦', en: 'Wheat', ko: '밀', zh: '小麥' },
  { ja: 'そば', en: 'Buckwheat', ko: '메밀', zh: '蕎麥' },
  { ja: '卵', en: 'Egg', ko: '달걀', zh: '蛋' },
  { ja: '乳', en: 'Milk', ko: '우유', zh: '乳製品' },
  { ja: '落花生', en: 'Peanut', ko: '땅콩', zh: '花生' }
];
