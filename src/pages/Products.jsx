import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle, Phone, ArrowRight } from 'lucide-react';
import { companyInfo } from '../data/company';
import PageHero from '../components/PageHero';
import './Products.css';

const filterTabs = [
  { id: 'all', label: 'All Silver Categories' },
  { id: 'jewellery', label: 'Silver Jewellery' },
  { id: 'coins-bars', label: 'Coins & Bars' },
  { id: 'utensils', label: 'Utensils & Pooja' },
  { id: 'scrap', label: 'Scrap Silver' },
];

export default function Products() {
  const [activeTab, setActiveTab] = useState('all');

  const visibleItems =
    activeTab === 'all'
      ? companyInfo.whatWeBuy
      : companyInfo.whatWeBuy.filter((item) => item.id === activeTab);

  return (
    <div className="what-we-buy-page">
      <PageHero
        breadcrumb="What We Buy"
        eyebrow="Accepted Silver Categories"
        title="We Buy All Forms of Silver at Live Market Value"
        subtitle="From heirloom ornaments and pooja silverware to 999 bullion bars and damaged scrap silver — every piece is assayed non-destructively in front of you."
      >
        <Link to="/silver-rate" className="btn btn--silver">
          <span>Estimate Your Silver Value</span>
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
        <a
          href={companyInfo.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--whatsapp"
        >
          <MessageCircle size={17} aria-hidden="true" />
          <span>Send Photos on WhatsApp</span>
        </a>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="buy-filters" role="tablist" aria-label="Filter silver categories">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`buy-filter-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="buy-showcase">
            {visibleItems.map((category) => {
              const waHref = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(
                `Hello SriStar Silver, I would like to sell ${category.title}. Please share today's counter rate and nearest branch details.`
              )}`;
              return (
                <article key={category.id} className="buy-detail-card">
                  <div className="buy-detail-card__media">
                    <img src={category.image} alt={category.title} loading="lazy" />
                    <span className="buy-detail-card__badge">{category.purityRange}</span>
                  </div>
                  <div className="buy-detail-card__body">
                    <span className="buy-detail-card__sub">{category.subtitle}</span>
                    <h2>{category.title}</h2>
                    <p className="buy-detail-card__summary">{category.summary}</p>
                    <h3 className="buy-detail-card__list-title">Examples Accepted</h3>
                    <ul className="buy-detail-card__list">
                      {category.items.map((pt) => (
                        <li key={pt}>
                          <CheckCircle2 size={16} aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="buy-detail-card__actions">
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--whatsapp btn--sm"
                      >
                        <MessageCircle size={15} aria-hidden="true" />
                        <span>Enquire on WhatsApp</span>
                      </a>
                      <a href={companyInfo.phoneHref} className="btn btn--outline-dark btn--sm">
                        <Phone size={15} aria-hidden="true" />
                        <span>Call Desk</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container buy-assurance">
          <div>
            <span className="eyebrow">Non-Destructive Verification</span>
            <h2 className="section__title">Unsure About Your Silver’s Purity?</h2>
            <p className="section__subtitle">
              Many heirloom utensils and regional silver pieces do not carry modern 925 hallmarks.
              Our branch XRF machines verify exact elemental purity within seconds without cutting
              or damaging intact jewellery.
            </p>
          </div>
          <div className="buy-assurance__cta">
            <Link to="/process" className="btn btn--silver">
              <span>Learn How XRF Testing Works</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/branches" className="btn btn--outline-light">
              <span>Find Nearest Branch</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
