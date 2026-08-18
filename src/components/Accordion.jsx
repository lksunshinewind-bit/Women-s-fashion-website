import { useState } from "react";
import { ChevronDown } from "./Icons";
import "./Accordion.css";

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="accordion">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div className="accordion-item" key={item.title}>
            <button
              className="accordion-head"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <span>{item.title}</span>
              <ChevronDown className={`accordion-chevron ${isOpen ? "is-open" : ""}`} />
            </button>
            <div className={`accordion-body ${isOpen ? "is-open" : ""}`}>
              <div className="accordion-body-inner">{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
