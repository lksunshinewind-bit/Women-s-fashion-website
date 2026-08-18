import { Link } from "react-router-dom";
import { imageBank, pick } from "../data/imageBank";
import useScrollReveal from "../hooks/useScrollReveal";
import "./MondayToFriday.css";

const COORDS = [
  { key: "commute", title: "출근", image: pick(imageBank.lifestyle, 0) },
  { key: "meeting", title: "미팅", image: pick(imageBank.lifestyle, 1) },
  { key: "afterwork", title: "퇴근 후 약속", image: pick(imageBank.lifestyle, 2) },
];

export default function MondayToFriday() {
  const ref = useScrollReveal();

  return (
    <section className="mtf fade-in-up" ref={ref}>
      <div className="container">
        <h2 className="section-title">월요일부터 금요일까지</h2>
        <p className="section-sub">하루의 시작부터 끝까지, 자연스럽게 이어지는 코디</p>
        <div className="mtf-grid">
          {COORDS.map((c) => (
            <Link to={`/coord/${c.key}`} className="mtf-card" key={c.key}>
              <div className="mtf-image">
                <img src={c.image} alt={c.title} />
              </div>
              <span className="mtf-title">{c.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
