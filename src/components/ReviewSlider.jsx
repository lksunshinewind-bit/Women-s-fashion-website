import { useState } from "react";
import { reviews } from "../data/reviews";
import { ArrowIcon, StarIcon } from "./Icons";
import useScrollReveal from "../hooks/useScrollReveal";
import "./ReviewSlider.css";

const PER_PAGE = 4;

export default function ReviewSlider() {
  const [page, setPage] = useState(0);
  const ref = useScrollReveal();
  const totalPages = Math.ceil(reviews.length / PER_PAGE);

  return (
    <section className="review-slider fade-in-up" ref={ref}>
      <div className="container">
        <h2 className="section-title">고객 리뷰</h2>
        <div className="review-slider-head">
          <button
            className="review-arrow"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            aria-label="이전 리뷰"
          >
            <ArrowIcon direction="left" />
          </button>
          <button
            className="review-arrow"
            disabled={page === totalPages - 1}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            aria-label="다음 리뷰"
          >
            <ArrowIcon direction="right" />
          </button>
        </div>
        <div className="review-viewport">
          <div className="review-track" style={{ transform: `translateX(-${page * 100}%)` }}>
            {reviews.map((r) => (
              <div className="review-card" key={r.id}>
                <div className="review-image">
                  <img src={r.image} alt={r.name} />
                </div>
                <p className="review-product">{r.name}</p>
                <div className="review-rating">
                  <StarIcon filled />
                  <span>{r.rating} / 5.0</span>
                </div>
                <p className="review-text">{r.text}</p>
                <span className="review-author">{r.author}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
