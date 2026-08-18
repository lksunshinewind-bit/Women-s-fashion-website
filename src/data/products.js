import { imageBank, pick } from "./imageBank";

const COLORS = ["Ivory", "Cream", "Beige", "Taupe", "Dusty Rose", "Charcoal", "Soft Brown", "Light Gray", "Navy"];
const SIZES = ["S", "M", "L"];

// name, category(outer/blouse/knit/dress/bottom), subcategory, basePrice, hasSale
const RAW = [
  ["소프트 핀턱 블라우스", "blouse", "Blouse", 59000, true],
  ["클래식 싱글 자켓", "outer", "Jacket", 129000, false],
  ["모던 H라인 스커트", "bottom", "Skirt", 69000, true],
  ["데일리 세미와이드 슬랙스", "bottom", "Pants", 65000, false],
  ["프렌치 카라 니트", "knit", "Knit Top", 79000, true],
  ["레이어드 셔츠 블라우스", "blouse", "Shirt", 62000, false],
  ["벨티드 미디 원피스", "dress", "Midi", 119000, true],
  ["소프트 라운드 니트", "knit", "Knit Top", 69000, false],
  ["클래식 트렌치코트", "outer", "Trench", 159000, true],
  ["모던 노카라 자켓", "outer", "Jacket", 135000, false],
  ["데일리 플리츠 원피스", "dress", "Midi", 99000, true],
  ["베이직 브이넥 니트", "knit", "Knit Top", 59000, false],
  ["슬림핏 테일러드 자켓", "outer", "Jacket", 139000, true],
  ["소프트 셔링 블라우스", "blouse", "Blouse", 55000, false],
  ["울 블렌드 미디 스커트", "bottom", "Skirt", 75000, true],
  ["베이직 스트레이트 팬츠", "bottom", "Pants", 62000, false],
  ["카라 버튼 니트", "knit", "Cardigan", 72000, false],
  ["페미닌 랩 원피스", "dress", "Mini", 89000, true],
  ["클래식 더블 자켓", "outer", "Jacket", 149000, false],
  ["모던 셋업 스커트", "bottom", "Skirt", 119000, true],
  ["브이넥 캐시미어 니트", "knit", "Knit Top", 99000, false],
  ["오버사이즈 울 코트", "outer", "Coat", 159000, true],
  ["스트라이프 코튼 셔츠", "blouse", "Shirt", 49000, false],
  ["카라 리본 블라우스", "blouse", "Feminine", 59000, true],
  ["플리츠 롱 스커트", "bottom", "Skirt", 79000, false],
  ["하이웨이스트 와이드 팬츠", "bottom", "Pants", 69000, true],
  ["니트 베스트", "knit", "Vest", 49000, false],
  ["오프숄더 니트탑", "knit", "Knit Top", 65000, false],
  ["롱 슬리브 셔츠 원피스", "dress", "Long", 109000, true],
  ["미니 랩 원피스", "dress", "Mini", 79000, false],
  ["싱글 트렌치 코트", "outer", "Trench", 149000, false],
  ["더블 브레스티드 코트", "outer", "Coat", 159000, true],
  ["카라리스 자켓", "outer", "Jacket", 119000, false],
  ["스퀘어넥 블라우스", "blouse", "Blouse", 55000, false],
  ["넥타이 블라우스", "blouse", "Feminine", 62000, true],
  ["크롭 카디건", "knit", "Cardigan", 55000, false],
  ["벨티드 트렌치 자켓", "outer", "Trench", 139000, true],
  ["H라인 미니 스커트", "bottom", "Skirt", 55000, false],
  ["셔츠 카라 원피스", "dress", "Long", 99000, false],
  ["롱 니트 원피스", "dress", "Long", 109000, true],
];

function won(n) {
  return n.toLocaleString("ko-KR");
}

export const products = RAW.map((row, i) => {
  const [name, category, subcategory, price, hasSale] = row;
  const salePrice = hasSale ? Math.round((price * 0.82) / 1000) * 1000 : null;
  const isNew = i < 12;
  const isBest = i >= 12 && i < 24;
  const colorPick = [COLORS[i % COLORS.length], COLORS[(i + 3) % COLORS.length]];
  return {
    id: `dm-${String(i + 1).padStart(3, "0")}`,
    name,
    category,
    subcategory,
    price,
    priceLabel: won(price),
    salePrice,
    salePriceLabel: salePrice ? won(salePrice) : null,
    discountRate: salePrice ? Math.round((1 - salePrice / price) * 100) : 0,
    isNew,
    isBest,
    isSale: !!salePrice,
    colors: colorPick,
    sizes: SIZES,
    image: pick(imageBank.products, i),
    description:
      "부드러운 소재감과 단정한 실루엣으로 완성한 데일리 오피스 아이템입니다. 출근부터 미팅, 퇴근 후 약속까지 자연스럽게 이어지는 여성스러운 핏을 제안합니다.",
    rating: (4.5 + (i % 5) * 0.1).toFixed(1),
    reviewCount: 20 + i * 7,
  };
});

export function getProductById(id) {
  return products.find((p) => p.id === id);
}

export function getNewArrivals() {
  return products.filter((p) => p.isNew);
}

export function getBestProducts() {
  return products.filter((p) => p.isBest);
}

export function getByCategory(category) {
  return products.filter((p) => p.category === category);
}

export function getDetailImages(product) {
  const idx = products.findIndex((p) => p.id === product.id);
  const pool = imageBank.detail_extra;
  const extras = pool.length ? [pick(pool, idx), pick(pool, idx + 2), pick(pool, idx + 5)] : [];
  return [product.image, ...extras].filter(Boolean);
}

export function getRelatedProducts(product, count = 4) {
  return products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, count);
}

export const POPULAR_KEYWORDS = ["블라우스", "자켓", "원피스", "니트", "셋업"];
