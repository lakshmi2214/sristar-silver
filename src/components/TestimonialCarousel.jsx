import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, MapPin } from 'lucide-react';
import { testimonialsData } from '../data/testimonials';
import './TestimonialCarousel.css';

export default function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = testimonialsData.length;

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <div className="testimonial-carousel">
      <div className="testimonial-carousel__grid">
        {testimonialsData.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <article
              key={item.id}
              className={`testimonial-card ${isActive ? 'testimonial-card--active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            >
              <div className="testimonial-card__quote-icon" aria-hidden="true">
                <Quote size={20} />
              </div>
              <p className="testimonial-card__text">“{item.quote}”</p>
              <div className="testimonial-card__footer">
                <div>
                  <h3 className="testimonial-card__name">{item.name}</h3>
                  <span className="testimonial-card__cat">{item.category}</span>
                </div>
                <span className="testimonial-card__city">
                  <MapPin size={13} aria-hidden="true" />
                  {item.city}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="testimonial-carousel__controls">
        <button
          type="button"
          className="carousel-btn"
          onClick={handlePrev}
          aria-label="Previous customer review"
        >
          <ChevronLeft size={18} />
        </button>
        <div className="carousel-dots" role="tablist" aria-label="Customer testimonials">
          {testimonialsData.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`View review by ${item.name}`}
              className={`carousel-dot ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
        <button
          type="button"
          className="carousel-btn"
          onClick={handleNext}
          aria-label="Next customer review"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
