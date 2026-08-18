import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { imageBank, pick } from "../data/imageBank";
import { ArrowIcon } from "./Icons";
import "./MainSlider.css";

const SLIDES = [
  {
    tag: "NEW ARRIVAL",
    title: "이번 주, 새로 도착한\n오피스룩",
    desc: "부드러운 블라우스와 아이보리 슬랙스로 완성한\n담백한 출근 코디를 만나보세요.",
    href: "/new",
  },
  {
    tag: "BEST OFFICE LOOK",
    title: "가장 사랑받은\n오피스 셋업",
    desc: "더스티 로즈 톤의 자켓과 스커트로\n단정하면서도 여성스러운 인상을 더했습니다.",
    href: "/best",
  },
  {
    tag: "MONDAY TO FRIDAY",
    title: "월요일부터 금요일까지\n이어지는 코디",
    desc: "니트와 자켓, 슬랙스의 조합으로\n한 주를 편안하고 단정하게.",
    href: "/coord/commute",
  },
  {
    tag: "SEASON COLLECTION",
    title: "가을을 담은\n캐멀 컬렉션",
    desc: "캐멀 코트와 미디 스커트로 완성하는\n이 계절의 오피스룩.",
    href: "/category/outer",
  },
];

function delta(index, current, len) {
  let d = index - current;
  if (d > len / 2) d -= len;
  if (d < -len / 2) d += len;
  return d;
}

export default function MainSlider() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);
  const len = SLIDES.length;

  const goTo = useCallback(
    (index) => {
      setCurrent(((index % len) + len) % len);
    },
    [len]
  );

  const restartTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % len);
    }, 5000);
  }, [len]);

  useEffect(() => {
    restartTimer();
    return () => clearInterval(timerRef.current);
  }, [restartTimer]);

  function handleNav(fn) {
    fn();
    restartTimer();
  }

  return (
    <section className="main-slider">
      <div className="slider-viewport">
        {SLIDES.map((slide, i) => {
          const d = delta(i, current, len);
          const isCenter = d === 0;
          const visible = Math.abs(d) <= 1;
          const style = {
            transform: `translate(calc(-50% + ${d * 640}px), -50%) scale(${isCenter ? 1 : 0.86})`,
            zIndex: isCenter ? 3 : 2 - Math.abs(d),
            opacity: visible ? 1 : 0,
          };
          return (
            <article
              className={`slide ${isCenter ? "is-center" : "is-side"}`}
              key={slide.tag}
              style={style}
              aria-hidden={!isCenter}
            >
              <div className="slide-image">
                <img src={pick(imageBank.hero, i)} alt="" />
                <div className="slide-shade" />
              </div>
              {isCenter && (
                <div className="slide-text">
                  <span className="slide-tag">{slide.tag}</span>
                  <h2>
                    {slide.title.split("\n").map((line, idx) => (
                      <span key={idx}>{line}</span>
                    ))}
                  </h2>
                  <p>
                    {slide.desc.split("\n").map((line, idx) => (
                      <span key={idx}>{line}</span>
                    ))}
                  </p>
                  <Link to={slide.href} className="btn btn-outline slide-cta">
                    상품 보러가기
                  </Link>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <button className="slider-arrow prev" onClick={() => handleNav(() => goTo(current - 1))} aria-label="이전 슬라이드">
        <ArrowIcon direction="left" />
      </button>
      <button className="slider-arrow next" onClick={() => handleNav(() => goTo(current + 1))} aria-label="다음 슬라이드">
        <ArrowIcon direction="right" />
      </button>

      <div className="slider-indicator">
        <span className="current">{String(current + 1).padStart(2, "0")}</span>
        <span className="sep"> / </span>
        <span className="total">{String(len).padStart(2, "0")}</span>
      </div>
    </section>
  );
}
