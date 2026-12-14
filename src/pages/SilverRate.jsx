import { useState } from 'react';
import { Link } from 'react-router-dom';
import './PageStyles.css';

const purityOptions = [
  { label: '999 Fine Silver (Coins / Bars)', value: 99.9 },
  { label: '925 Sterling Silver (Jewellery)', value: 92.5 },
  { label: '800 Traditional Silver (Utensils / Anklets)', value: 80 },
];

export default function SilverRate() {
  const [weightGrams, setWeightGrams] = useState('100');
  const [purity, setPurity] = useState('92.5');
  const [ratePerGram, setRatePerGram] = useState('95');

  const weight = Math.max(0, Number(weightGrams) || 0);
  const purityPct = Math.min(100, Math.max(0, Number(purity) || 0));
  const rate = Math.max(0, Number(ratePerGram) || 0);

  const fineWeight = weight * (purityPct / 100);
  const estimatedValue = Math.round(fineWeight * rate);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="page-tag">Silver Estimator</span>
          <h1>Estimate Your Silver Value</h1>
          <p>
            Calculate an indicative silver payout based on weight, purity, and current market
            rate per gram. Final value is confirmed after live XRF testing at any branch.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container two-col">
          <div className="calc-box">
            <h2 style={{ fontSize: '26px', color: '#131c2b', marginBottom: '18px' }}>
              Silver Price Calculator
            </h2>

            <div className="calc-grid">
              <div className="form-field">
                <label htmlFor="calc-weight">Weight (grams)</label>
                <input
                  id="calc-weight"
                  type="number"
                  min="0"
                  step="0.1"
                  value={weightGrams}
                  onChange={(e) => setWeightGrams(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="calc-rate">Market Rate (₹ / gram for 999)</label>
                <input
                  id="calc-rate"
                  type="number"
                  min="0"
                  step="0.5"
                  value={ratePerGram}
                  onChange={(e) => setRatePerGram(e.target.value)}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="calc-purity">Purity (%)</label>
              <select
                id="calc-purity"
                value={purity}
                onChange={(e) => setPurity(e.target.value)}
              >
                {purityOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label} ({opt.value}%)
                  </option>
                ))}
              </select>
            </div>

            <div className="calc-result">
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#967014', textTransform: 'uppercase' }}>
                Estimated Payout
              </span>
              <strong>₹ {estimatedValue.toLocaleString('en-IN')}</strong>
              <p style={{ fontSize: '13.5px', color: '#475569' }}>
                Equivalent 999 fine silver weight: {fineWeight.toFixed(2)} g
              </p>
            </div>
          </div>

          <div>
            <div className="info-card" style={{ marginBottom: '20px' }}>
              <h3>Need Today&apos;s Exact Branch Quote?</h3>
              <p style={{ marginBottom: '14px' }}>
                Spot silver rates move during the day. Call our desk for the current per-gram buy
                rate in your city before visiting a branch.
              </p>
              <div className="page-cta-row">
                <a href="tel:+916366333444" className="btn-gold-solid">
                  Call +91 63663 33444
                </a>
                <Link to="/contact" className="btn-primary-dark">
                  Book Walk-In Enquiry
                </Link>
              </div>
            </div>

            <div className="info-card">
              <h3>How Purity Affects Value</h3>
              <p>
                Anklets and traditional silver items typically test between 70% and 85%, while
                hallmarked sterling jewellery tests around 92.5% and minted coins/bars reach 99.9%.
                Live XRF readings ensure you are paid strictly on actual silver content.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
