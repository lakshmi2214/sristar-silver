import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, ShieldCheck } from 'lucide-react';
import BranchSlider from '../components/BranchSlider';
import OnLoadPopup from '../components/OnLoadPopup';
import logoImg from '../assets/images/sristar-silver-logo.png';
import heroSilverBowlImg from '../assets/images/hero-silver-bowl.jpg';
import aboutShowroomImg from '../assets/images/about-showroom.jpg';
import buyJewelleryImg from '../assets/images/what-we-buy-jewellery.jpg';
import buyCoinsBarsImg from '../assets/images/what-we-buy-coins-bars.jpg';
import buyUtensilsImg from '../assets/images/what-we-buy-utensils.jpg';
import buyScrapImg from '../assets/images/what-we-buy-scrap.jpg';
import rateBannerSilverImg from '../assets/images/rate-banner-silver.jpg';
import './Home.css';

export default function Home() {
  return (
    <div className="home-wrap">
      <section className="hero-sec">
        <div className="hero-arc">
          <svg viewBox="0 0 260 500" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="heroGoldArc" x1="25%" y1="0%" x2="75%" y2="100%">
                <stop offset="0%" stopColor="#d8b45a" stopOpacity="0.95" />
                <stop offset="30%" stopColor="#f5df96" stopOpacity="1" />
                <stop offset="68%" stopColor="#cfa443" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#a77d24" stopOpacity="0.65" />
              </linearGradient>
            </defs>
            <path d="M 0,0 L 222,0 Q 28,245 232,500 L 0,500 Z" fill="rgba(4, 7, 13, 0.78)" />
            <path d="M 222,0 Q 24,245 232,500 Q 34,245 230,0 Z" fill="url(#heroGoldArc)" />
          </svg>
        </div>

        <div className="hero-grid">
          <div className="hero-left">
            <h1>
              <span>Trusted Silver Buyers</span>
              <strong>Across South India</strong>
            </h1>
            <p>Live XRF Purity Testing. Certified Weighing. Instant Payment.</p>
            <div className="hero-btns">
              <Link to="/silver-rate" className="hero-btn btn-gold">
                <span>Check Today’s Silver Rate</span>
                <ArrowRight size={17} />
              </Link>
              <Link to="/contact" className="hero-btn btn-outline">
                <span>Sell Your Silver Now</span>
              </Link>
            </div>
          </div>

          <div className="hero-right">
            <div className="coin-box">
              <img className="hero-coin" src={logoImg} alt="SriStar Silver emblem" />
            </div>
            <img
              className="hero-bowl"
              src={heroSilverBowlImg}
              alt="Ornate antique silver lidded bowl"
            />
          </div>
        </div>
      </section>

      <section className="trust-sec">
        <div className="container trust-row">
          <article className="trust-box featured">
            <span className="trust-icon">
              <svg width="48" height="44" viewBox="0 0 48 44" fill="none">
                <path d="M24 4V37" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
                <path d="M13 38H35" stroke="currentColor" strokeWidth="3.8" strokeLinecap="round" />
                <path d="M10 10H38" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
                <path d="M11 10L5.5 23.5H16.5L11 10Z" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round" />
                <path d="M4.5 23.5C4.5 27.2 7.4 30 11 30C14.6 30 17.5 27.2 17.5 23.5H4.5Z" fill="currentColor" />
                <path d="M37 10L31.5 23.5H42.5L37 10Z" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round" />
                <path d="M30.5 23.5C30.5 27.2 33.4 30 37 30C40.6 30 43.5 27.2 43.5 23.5H30.5Z" fill="currentColor" />
              </svg>
            </span>
            <h2>Transparent Pricing</h2>
            <p>Fair market valuation linked directly to daily online silver rates</p>
          </article>

          <article className="trust-box">
            <span className="trust-icon">
              <svg width="48" height="44" viewBox="0 0 48 44" fill="none">
                <polygon
                  points="24.00,3.00 27.67,8.30 33.50,5.55 34.03,11.97 40.45,12.50 37.70,18.33 43.00,22.00 37.70,25.67 40.45,31.50 34.03,32.03 33.50,38.45 27.67,35.70 24.00,41.00 20.33,35.70 14.50,38.45 13.97,32.03 7.55,31.50 10.30,25.67 5.00,22.00 10.30,18.33 7.55,12.50 13.97,11.97 14.50,5.55 20.33,8.30"
                  fill="currentColor"
                />
              </svg>
            </span>
            <h2>Live XRF Purity Testing</h2>
            <p>Non-destructive silver testing conducted right in front of you</p>
          </article>

          <article className="trust-box">
            <span className="trust-icon">
              <svg width="48" height="44" viewBox="0 0 48 44" fill="none">
                <text
                  x="26"
                  y="20"
                  textAnchor="middle"
                  fill="currentColor"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="19"
                  fontWeight="800"
                >
                  ₹
                </text>
                <path
                  d="M8 29.5C8 28.4 8.9 27.5 10 27.5H13V37.5H10C8.9 37.5 8 36.6 8 35.5V29.5ZM15 27.5H19.8C21.1 27.5 22.3 27.9 23.4 28.7L24.8 29.7H29.4C30.5 29.7 31.4 30.6 31.4 31.7C31.4 32.8 30.5 33.7 29.4 33.7H23.2C22.6 33.7 22.2 34.1 22.2 34.6C22.2 35.1 22.6 35.5 23.1 35.5H27.2L36.8 31.1C37.9 30.6 39.2 31.1 39.7 32.2C40.2 33.3 39.7 34.6 38.6 35.1L27.4 40.2C26.1 40.8 24.6 41 23.2 40.7L15 39.1V27.5Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <h2>Instant Payout</h2>
            <p>Immediate settlement via cash, UPI, NEFT, or IMPS bank transfer</p>
          </article>
        </div>
      </section>

      <section className="about-sec">
        <div className="container about-grid">
          <div className="about-left">
            <div className="about-photo">
              <img
                src={aboutShowroomImg}
                alt="SriStar Silver Malleshwaram Showroom"
                loading="lazy"
              />
              <div className="iso-badge">
                <span className="iso-icon">
                  <ShieldCheck size={18} />
                </span>
                <div>
                  <strong>SriStar Silver · Malleshwaram HQ</strong>
                  <span>14 Branches · Karnataka, TN, AP & Telangana</span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-right">
            <span className="eyebrow">About SriStar Silver</span>
            <h2 className="main-heading">Your silver deserves care, clarity, and a fair value.</h2>
            <p className="lead-text">
              Part of the SriStar group headquartered in Malleshwaram, Bengaluru, we specialize in
              transparent evaluation and instant purchase of household, ancestral, and investment
              silver across 14 South Indian branches.
            </p>
            <ul className="check-list">
              <li>
                <span className="check-icon">
                  <BadgeCheck size={18} />
                </span>
                <span>
                  <strong>In-Front XRF Evaluation</strong>
                  Every item is tested on an XRF spectrometer without melting or damaging your silver.
                </span>
              </li>
              <li>
                <span className="check-icon">
                  <BadgeCheck size={18} />
                </span>
                <span>
                  <strong>No Melting Loss Deductions</strong>
                  Verified weight on calibrated digital scales and clear, item-wise purity receipts.
                </span>
              </li>
              <li>
                <span className="check-icon">
                  <BadgeCheck size={18} />
                </span>
                <span>
                  <strong>Direct Walk-In & Release Support</strong>
                  Visit Monday to Saturday, 9:30 AM – 7:00 PM, or call +91 6366 333 444 for assistance.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="buy-sec" id="what-we-buy">
        <div className="container buy-inner">
          <div className="sec-head">
            <span className="sec-tag">What we buy</span>
            <h2>We buy all kinds of silver</h2>
            <p>
              From heirloom jewellery and pooja items to bullion and scrap silver, every piece is
              tested and valued transparently.
            </p>
          </div>

          <div className="buy-grid">
            <article className="buy-card">
              <div className="buy-img">
                <img src={buyJewelleryImg} alt="Silver Jewellery" loading="lazy" />
              </div>
              <div className="buy-info">
                <h3>Silver Jewellery</h3>
                <p>Old, modern, and heirloom silver ornaments, anklets, and waistbelts.</p>
              </div>
            </article>

            <article className="buy-card">
              <div className="buy-img">
                <img src={buyCoinsBarsImg} alt="Silver Coins & Bars" loading="lazy" />
              </div>
              <div className="buy-info">
                <h3>Silver Coins & Bars</h3>
                <p>Instant market-linked payouts for 999 fine silver coins and bullion bars.</p>
              </div>
            </article>

            <article className="buy-card">
              <div className="buy-img">
                <img src={buyUtensilsImg} alt="Silver Utensils" loading="lazy" />
              </div>
              <div className="buy-info">
                <h3>Silver Utensils</h3>
                <p>Pooja articles, thalis, lamps, tumblers, and household silverware.</p>
              </div>
            </article>

            <article className="buy-card">
              <div className="buy-img">
                <img src={buyScrapImg} alt="Scrap Silver" loading="lazy" />
              </div>
              <div className="buy-info">
                <h3>Scrap Silver</h3>
                <p>Broken, tarnished, or mismatched silver pieces valued on pure silver weight.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="rate-sec">
        <Link to="/silver-rate" className="rate-link">
          <div className="rate-photo">
            <img src={rateBannerSilverImg} alt="" loading="lazy" />
          </div>

          <div className="container rate-inner">
            <div className="rate-copy">
              <p className="rate-kicker">CALCULATE YOUR</p>
              <h2 className="rate-title">SILVER PRICE</h2>
              <p className="rate-sub">@ Today’s Online Rate</p>
            </div>

            <div className="rate-badge">
              <span>Estimate Value</span>
              <strong>Now →</strong>
            </div>
          </div>
        </Link>
      </section>

      <BranchSlider />
      <OnLoadPopup />
    </div>
  );
}
