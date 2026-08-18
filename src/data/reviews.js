import { imageBank, pick } from "./imageBank";
import { products } from "./products";

const RAW = [
  { name: "소프트 핀턱 블라우스", rating: "4.9", author: "minji***", text: "핏이 예쁘고 소재가 얇지 않아서 비치지 않아요. 출근룩으로 자주 입고 있어요." },
  { name: "클래식 트렌치코트", rating: "4.8", author: "officegirl***", text: "핏이 정말 고급스럽고 어디에나 잘 어울려요. 재구매 의사 100%입니다." },
  { name: "벨티드 미디 원피스", rating: "5.0", author: "jiyoon***", text: "미팅룩으로 구매했는데 라인이 예쁘게 잡혀서 만족스러워요. 다른 색상도 주문했어요." },
  { name: "프렌치 카라 니트", rating: "4.7", author: "dailylook***", text: "부드럽고 따뜻해요. 슬랙스랑 매치하니 딱 오피스룩이네요." },
  { name: "슬림핏 테일러드 자켓", rating: "4.9", author: "workwear***", text: "어깨선이 예쁘게 떨어져서 체형 커버가 잘 돼요. 중요한 미팅 때 입었어요." },
  { name: "페미닌 랩 원피스", rating: "4.8", author: "monday***", text: "여성스럽고 단정해서 퇴근 후 약속에도 그대로 입고 갔어요." },
  { name: "모던 노카라 자켓", rating: "4.6", author: "suzy_office***", text: "가벼운 소재라 사계절 활용도가 높아요. 색감도 화면과 똑같아요." },
  { name: "카라 리본 블라우스", rating: "4.9", author: "hyejin***", text: "리본 디테일이 과하지 않고 딱 여성스러워서 좋아요." },
];

export const reviews = RAW.map((r, i) => {
  const product = products.find((p) => p.name === r.name) || products[i];
  return {
    id: `rv-${i + 1}`,
    ...r,
    productId: product?.id,
    image: pick(imageBank.reviews, i),
  };
});
