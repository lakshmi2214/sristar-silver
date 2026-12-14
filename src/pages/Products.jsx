import { Link } from 'react-router-dom';
import buyJewelleryImg from '../assets/images/what-we-buy-jewellery.jpg';
import buyCoinsBarsImg from '../assets/images/what-we-buy-coins-bars.jpg';
import buyUtensilsImg from '../assets/images/what-we-buy-utensils.jpg';
import buyScrapImg from '../assets/images/what-we-buy-scrap.jpg';
import './PageStyles.css';

export default function Products() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="page-tag">What We Buy</span>
          <h1>We Buy All Forms of Physical Silver</h1>
          <p>
            From family silverware and traditional ornaments to bullion bars, coins, and broken
            silver scrap — valued purely on verified XRF silver content.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container card-grid-4">
          <article className="info-card">
            <img
              src={buyJewelleryImg}
              alt="Silver Jewellery"
              style={{ height: '160px', width: '100%', objectFit: 'contain', marginBottom: '14px' }}
            />
            <h3>Silver Jewellery</h3>
            <p>
              Anklets (payal), bangles, toe rings, waistbelts (oddhiyanam), chains, and vintage
              ornaments across 800, 925 sterling, and higher purities.
            </p>
          </article>

          <article className="info-card">
            <img
              src={buyCoinsBarsImg}
              alt="Silver Coins and Bars"
              style={{ height: '160px', width: '100%', objectFit: 'contain', marginBottom: '14px' }}
            />
            <h3>Coins & Bullion Bars</h3>
            <p>
              Fine 999 silver bars, minted silver coins, corporate gift coins, and bullion biscuits
              from any refinery or bank.
            </p>
          </article>

          <article className="info-card">
            <img
              src={buyUtensilsImg}
              alt="Silver Utensils"
              style={{ height: '160px', width: '100%', objectFit: 'contain', marginBottom: '14px' }}
            />
            <h3>Utensils & Pooja Items</h3>
            <p>
              Dinnerware plates, tumblers, kamakshi lamps, kalashas, idols, and gift articles
              tested gently and valued transparently.
            </p>
          </article>

          <article className="info-card">
            <img
              src={buyScrapImg}
              alt="Scrap Silver"
              style={{ height: '160px', width: '100%', objectFit: 'contain', marginBottom: '14px' }}
            />
            <h3>Scrap & Broken Silver</h3>
            <p>
              Tarnished, dented, single-piece, or damaged silver items retain their full silver metal
              weight and purity value.
            </p>
          </article>
        </div>

        <div className="container" style={{ marginTop: '38px' }}>
          <div className="info-card">
            <h2>Ready for an Evaluation?</h2>
            <p style={{ marginBottom: '16px' }}>
              Bring your silver items along with a valid photo ID (Aadhaar / PAN / Driving
              Licence) to any SriStar Silver branch for an on-the-spot check and instant payout.
            </p>
            <div className="page-cta-row">
              <Link to="/silver-rate" className="btn-gold-solid">
                Calculate Silver Value
              </Link>
              <Link to="/branches" className="btn-primary-dark">
                View All 14 Branches
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
