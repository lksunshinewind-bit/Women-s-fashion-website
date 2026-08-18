import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { imageBank, pick } from "../data/imageBank";
import { getByCategory } from "../data/products";
import "./CoordCollection.css";

const COORD_MAP = {
  commute: { title: "출근", desc: "부드러운 블라우스와 슬랙스로 완성한 단정한 출근룩", image: pick(imageBank.lifestyle, 0), categories: ["blouse", "bottom"] },
  meeting: { title: "미팅", desc: "자켓과 스커트, 혹은 셋업으로 완성한 신뢰감 있는 미팅룩", image: pick(imageBank.lifestyle, 1), categories: ["outer", "bottom"] },
  afterwork: { title: "퇴근 후 약속", desc: "미디 원피스와 니트로 완성하는 여성스러운 애프터룩", image: pick(imageBank.lifestyle, 2), categories: ["dress", "knit"] },
};

export default function CoordCollection() {
  const { key } = useParams();
  const coord = COORD_MAP[key] || COORD_MAP.commute;
  const items = coord.categories.flatMap((c) => getByCategory(c)).slice(0, 8);

  return (
    <div className="coord-page">
      <div className="coord-hero">
        <img src={coord.image} alt={coord.title} />
        <div className="coord-hero-overlay">
          <span className="slide-tag">MONDAY TO FRIDAY</span>
          <h1>{coord.title}</h1>
          <p>{coord.desc}</p>
        </div>
      </div>
      <div className="container coord-products">
        <div className="product-grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
