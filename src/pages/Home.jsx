import MainSlider from "../components/MainSlider";
import ProductSection from "../components/ProductSection";
import SeasonPromo from "../components/SeasonPromo";
import MondayToFriday from "../components/MondayToFriday";
import CategoryTabs from "../components/CategoryTabs";
import ReviewSlider from "../components/ReviewSlider";
import { getNewArrivals, getBestProducts } from "../data/products";

export default function Home() {
  return (
    <>
      <MainSlider />
      <ProductSection title="신상품" subtitle="이번 주 새로 도착한 오피스룩" products={getNewArrivals()} background="white" viewAllHref="/new" />
      <ProductSection title="베스트 상품" subtitle="가장 많은 사랑을 받은 아이템" products={getBestProducts()} background="ivory" viewAllHref="/best" />
      <SeasonPromo />
      <MondayToFriday />
      <CategoryTabs />
      <ReviewSlider />
    </>
  );
}
