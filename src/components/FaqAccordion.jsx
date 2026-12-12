import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './FaqAccordion.css';

export default function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="faq-list">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
            <button
              type="button"
              className="faq-item__trigger"
              aria-expanded={isOpen}
              onClick={() => toggleItem(idx)}
            >
              <span>{item.question}</span>
              <ChevronDown size={18} className="faq-item__icon" aria-hidden="true" />
            </button>
            <div className="faq-item__panel" hidden={!isOpen}>
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
