import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import buyJewelleryImg from '../assets/images/what-we-buy-jewellery.jpg';
import buyCoinsBarsImg from '../assets/images/what-we-buy-coins-bars.jpg';
import buyUtensilsImg from '../assets/images/what-we-buy-utensils.jpg';
import buyScrapImg from '../assets/images/what-we-buy-scrap.jpg';

const buyCards = [
  {
    id: 'jewellery',
    title: 'Silver Jewellery',
    summary: 'We buy old, modern, and heirloom silver ornaments.',
    image: buyJewelleryImg,
  },
  {
    id: 'coins-bars',
    title: 'Silver Coins & Bars',
    summary: 'Instant market-linked payouts for investment-grade bullion.',
    image: buyCoinsBarsImg,
  },
  {
    id: 'utensils',
    title: 'Silver Utensils',
    summary: 'Respectful evaluation for household silver dinnerware.',
    image: buyUtensilsImg,
  },
  {
    id: 'scrap',
    title: 'Scrap Silver',
    summary: 'Even broken pieces retain full intrinsic value.',
    image: buyScrapImg,
  },
];

export default function ProductsSection() {
  return (
    <section className="section reference-buy" id="what-we-buy">
      <div className="reference-buy__curves" aria-hidden="true">
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="buyGoldRibbonL" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.65" />
              <stop offset="65%" stopColor="#ebd38a" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#ebd38a" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="buyGoldRibbonR" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ebd38a" stopOpacity="0" />
              <stop offset="45%" stopColor="#ebd38a" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#d4af37" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <path d="M-20,175 Q95,35 390,10 Q135,55 -20,210 Z" fill="url(#buyGoldRibbonL)" />
          <path d="M-20,120 Q120,15 440,0" fill="none" stroke="rgba(212,175,55,0.28)" strokeWidth="1.5" />
          <path d="M1040,0 Q1310,20 1460,165 Q1345,55 1015,8 Z" fill="url(#buyGoldRibbonR)" />
          <path d="M990,0 Q1295,12 1460,125" fill="none" stroke="rgba(212,175,55,0.24)" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="container reference-buy__inner">
        <div className="reference-buy__header">
          <span className="reference-buy__eyebrow">What we buy</span>
          <h2 className="section__title">We buy all kinds of silver</h2>
          <p className="section__subtitle">From heirloom jewellery to broken silver, every item is tested and valued transparently.</p>
          <span className="reference-buy__divider" aria-hidden="true" />
        </div>

        <div className="reference-services">
          {buyCards.map((item) => (
            <article className="reference-service" key={item.id}>
              <div className="reference-service__media">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
              <div className="reference-service__body">
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <Link to="/what-we-buy">Learn more <ArrowRight size={15} /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
