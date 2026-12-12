import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/images/sristar-silver-logo.png';
import heroSilverBowlImg from '../assets/images/hero-silver-bowl.jpg';

export default function HeroSection() {
  return (
    <section className="reference-hero">
      <div className="reference-hero__arc" aria-hidden="true">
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
          <path
            d="M 222,0 Q 24,245 232,500 Q 34,245 230,0 Z"
            fill="url(#heroGoldArc)"
          />
        </svg>
      </div>

      <div className="container reference-hero__layout">
        <div className="reference-hero__copy">
          <h1><span>South India’s No. 1</span><strong>Silver Buyer</strong></h1>
          <p>Fair Price. Honest Evaluation. Instant Payment.</p>
          <div className="reference-hero__actions">
            <Link to="/silver-rate" className="btn reference-button--gold"><span>Check Today’s Silver Rate</span><ArrowRight size={17} /></Link>
            <Link to="/contact" className="btn reference-button--outline"><span>Sell Your Silver Now</span></Link>
          </div>
        </div>

        <div className="reference-hero__visual" aria-label="SriStar Silver coin and silverware">
          <div className="reference-hero__coin-wrap">
            <img className="reference-hero__coin" src={logoImg} alt="SriStar Silver gold coin" />
            <div className="reference-hero__coin-reflection" aria-hidden="true" />
          </div>
          <img
            className="reference-hero__bowl"
            src={heroSilverBowlImg}
            alt="Ornate antique silver lidded bowl"
          />
        </div>
      </div>
      <div className="reference-hero__dots" aria-hidden="true"><span className="active" /><span /><span /></div>
    </section>
  );
}
