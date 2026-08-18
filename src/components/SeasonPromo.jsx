import { Link } from "react-router-dom";
import { imageBank, pick } from "../data/imageBank";
import useScrollReveal from "../hooks/useScrollReveal";
import "./SeasonPromo.css";

export default function SeasonPromo() {
  const ref = useScrollReveal();

  return (
    <section className="season-promo fade-in-up" ref={ref}>
      <div className="season-image">
        <img src={pick(imageBank.season, 0)} alt="가을 오피스룩 기획전" />
        <div className="season-overlay" />
      </div>
      <div className="season-text">
        <h2>가을 오피스룩 기획전</h2>
        <p>
          캐멀과 베이지 톤으로 완성한 이 계절의 오피스룩.
          <br />
          코트 한 벌로 완성되는 단정한 무드를 만나보세요.
        </p>
        <Link to="/category/outer" className="btn btn-primary">
          상품 보러가기
        </Link>
      </div>
    </section>
  );
}
