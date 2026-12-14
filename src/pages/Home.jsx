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
              <pattern id="heroArcMesh" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
                <line x1="0" y1="0" x2="0" y2="12" stroke="rgba(255,255,255,0.045)" strokeWidth="1.2" />
                <line x1="0" y1="0" x2="12" y2="0" stroke="rgba(0,0,0,0.28)" strokeWidth="1" />
              </pattern>
              <linearGradient id="heroGoldArc" x1="25%" y1="0%" x2="75%" y2="100%">
                <stop offset="0%" stopColor="#d8b45a" stopOpacity="0.95" />
                <stop offset="30%" stopColor="#f5df96" stopOpacity="1" />
                <stop offset="68%" stopColor="#cfa443" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#a77d24" stopOpacity="0.65" />
              </linearGradient>
            </defs>
            <path d="M 0,0 L 222,0 Q 28,245 232,500 L 0,500 Z" fill="rgba(4, 7, 13, 0.78)" />
            <path d="M 0,0 L 222,0 Q 28,245 232,500 L 0,500 Z" fill="url(#heroArcMesh)" />
            <path d="M 222,0 Q 24,245 232,500 Q 34,245 230,0 Z" fill="url(#heroGoldArc)" />
          </svg>
        </div>

        <div className="hero-grid">
          <div className="hero-left">
            <h1>
              <span>South India’s No. 1</span>
              <strong>Silver Buyer</strong>
            </h1>
            <p>Fair Price. Honest Evaluation. Instant Payment.</p>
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
              <img className="hero-coin" src={logoImg} alt="SriStar Silver gold coin" />
              <div className="coin-glow" />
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
            <p>Fair market prices based on daily silver rates</p>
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
            <h2>Certified Weighing</h2>
            <p>Accurate digital weighing with certified equipment</p>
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
                  $
                </text>
                <path
                  d="M8 29.5C8 28.4 8.9 27.5 10 27.5H13V37.5H10C8.9 37.5 8 36.6 8 35.5V29.5ZM15 27.5H19.8C21.1 27.5 22.3 27.9 23.4 28.7L24.8 29.7H29.4C30.5 29.7 31.4 30.6 31.4 31.7C31.4 32.8 30.5 33.7 29.4 33.7H23.2C22.6 33.7 22.2 34.1 22.2 34.6C22.2 35.1 22.6 35.5 23.1 35.5H27.2L36.8 31.1C37.9 30.6 39.2 31.1 39.7 32.2C40.2 33.3 39.7 34.6 38.6 35.1L27.4 40.2C26.1 40.8 24.6 41 23.2 40.7L15 39.1V27.5Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <h2>Instant Payment</h2>
            <p>Immediate cash or bank transfer options</p>
          </article>
        </div>
      </section>

      <section className="about-sec">
        <div className="container about-grid">
          <div className="about-left">
            <div className="about-photo">
              <img
                src="https://www.sristarsilver.com/assets/Sristar%20Silver%20Shop%20Image.png"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = aboutShowroomImg;
                }}
                alt="SriStar Silver shop"
                loading="lazy"
              />
              <div className="iso-badge">
                <span className="iso-icon">
                  <ShieldCheck size={18} />
                </span>
                <div>
                  <strong>ISO-Certified Precious Metals Enterprise</strong>
                  <span>Est. 2019 · Live XRF Transparency</span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-right">
            <span className="eyebrow">About SriStar Silver</span>
            <h2 className="main-heading">Your silver deserves care, clarity, and a fair value.</h2>
            <p className="lead-text">
              We understand the cultural and family value silver holds. Our team combines respectful
              service with modern XRF testing and clear, market-linked pricing.
            </p>
            <ul className="check-list">
              <li>
                <span className="check-icon">
                  <BadgeCheck size={18} />
                </span>
                <span>
                  <strong>Integrity in Evaluation</strong>
                  Non-destructive XRF purity analysis and precision weighing conducted live in front of you.
                </span>
              </li>
              <li>
                <span className="check-icon">
                  <BadgeCheck size={18} />
                </span>
                <span>
                  <strong>Cultural Respect</strong>
                  Thoughtful handling of ancestral heirlooms, temple articles, and family pooja silverware.
                </span>
              </li>
              <li>
                <span className="check-icon">
                  <BadgeCheck size={18} />
                </span>
                <span>
                  <strong>Long-Term Trust</strong>
                  Clear documentation, zero hidden deductions, and straightforward online-rate pricing.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="buy-sec" id="what-we-buy">
        <div className="buy-curves">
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

        <div className="container buy-inner">
          <div className="sec-head">
            <span className="sec-tag">What we buy</span>
            <h2>We buy all kinds of silver</h2>
            <p>
              From heirloom jewellery to broken silver, every item is tested and valued transparently.
            </p>
            <span className="heading-line" />
          </div>

          <div className="buy-grid">
            <article className="buy-card">
              <div className="buy-img">
                <img src={buyJewelleryImg} alt="Silver Jewellery" loading="lazy" />
              </div>
              <div className="buy-info">
                <h3>Silver Jewellery</h3>
                <p>We buy old, modern, and heirloom silver ornaments.</p>
              </div>
            </article>

            <article className="buy-card">
              <div className="buy-img">
                <img src={buyCoinsBarsImg} alt="Silver Coins & Bars" loading="lazy" />
              </div>
              <div className="buy-info">
                <h3>Silver Coins & Bars</h3>
                <p>Instant market-linked payouts for investment-grade bullion.</p>
              </div>
            </article>

            <article className="buy-card">
              <div className="buy-img">
                <img src={buyUtensilsImg} alt="Silver Utensils" loading="lazy" />
              </div>
              <div className="buy-info">
                <h3>Silver Utensils</h3>
                <p>Respectful evaluation for household silver dinnerware.</p>
              </div>
            </article>

            <article className="buy-card">
              <div className="buy-img">
                <img src={buyScrapImg} alt="Scrap Silver" loading="lazy" />
              </div>
              <div className="buy-info">
                <h3>Scrap Silver</h3>
                <p>Even broken pieces retain full intrinsic value.</p>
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

          <svg className="rate-svg" viewBox="0 0 1440 420" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="bannerArcGold" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#d9b355" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#f2dc94" stopOpacity="0.95" />
                <stop offset="85%" stopColor="#c79a35" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#c79a35" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="leafGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f4de94" />
                <stop offset="55%" stopColor="#cfa341" />
                <stop offset="100%" stopColor="#9c711c" />
              </linearGradient>
            </defs>

            <path d="M 945,0 Q 755,165 670,420 L 678,420 Q 765,168 956,0 Z" fill="url(#bannerArcGold)" />

            <g opacity="0.9">
              <path d="M -10,125 Q 75,78 195,12" fill="none" stroke="url(#leafGold)" strokeWidth="2.4" />
              <path d="M 38,98 C 32,68 58,46 82,62 C 68,85 52,95 38,98 Z" fill="url(#leafGold)" />
              <path d="M 88,71 C 84,38 112,18 134,34 C 120,58 104,68 88,71 Z" fill="url(#leafGold)" />
              <path d="M 136,44 C 134,16 158,2 178,16 C 164,34 150,42 136,44 Z" fill="url(#leafGold)" />
              <path d="M 65,84 C 88,92 104,114 82,126 C 68,112 64,98 65,84 Z" fill="url(#leafGold)" />
              <path d="M 116,56 C 140,62 156,82 136,96 C 122,82 116,68 116,56 Z" fill="url(#leafGold)" />
            </g>

            <g opacity="0.88">
              <path d="M -8,325 Q 52,368 108,425" fill="none" stroke="url(#leafGold)" strokeWidth="2.2" />
              <path d="M 24,352 C 48,334 72,344 68,366 C 50,368 34,362 24,352 Z" fill="url(#leafGold)" />
              <path d="M 60,382 C 86,368 106,382 98,402 C 80,402 68,394 60,382 Z" fill="url(#leafGold)" />
              <path d="M 36,364 C 24,388 38,408 58,400 C 54,384 46,372 36,364 Z" fill="url(#leafGold)" />
            </g>

            <g opacity="0.9">
              <path d="M 1450,15 Q 1365,58 1280,104" fill="none" stroke="url(#leafGold)" strokeWidth="2.4" />
              <path d="M 1390,46 C 1384,18 1358,8 1344,28 C 1358,44 1374,50 1390,46 Z" fill="url(#leafGold)" />
              <path d="M 1342,72 C 1336,44 1310,36 1296,56 C 1310,72 1326,76 1342,72 Z" fill="url(#leafGold)" />
              <path d="M 1372,56 C 1396,68 1404,94 1382,102 C 1370,86 1368,70 1372,56 Z" fill="url(#leafGold)" />
              <path d="M 1324,82 C 1346,94 1352,118 1332,126 C 1320,110 1318,96 1324,82 Z" fill="url(#leafGold)" />
            </g>
          </svg>

          <div className="container rate-inner">
            <div className="rate-copy">
              <p className="rate-kicker">CALCULATE YOUR</p>
              <h2 className="rate-title">SILVER PRICE</h2>
              <p className="rate-sub">@ Today’s Online Rate</p>
              <div className="rate-ornament">
                <span />
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
                </svg>
                <span />
              </div>
            </div>

            <div className="rate-badge">
              <span>Get Instant</span>
              <strong>Rates</strong>
              <svg width="112" height="14" viewBox="0 0 112 14" fill="none">
                <path d="M4 11C34 3 76 2 108 7" stroke="#c89e3a" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </Link>
      </section>

      <BranchSlider />
      <OnLoadPopup />
    </div>
  );
}
