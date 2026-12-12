import { useState, useMemo } from 'react';
import { Calculator, MessageCircle, Phone } from 'lucide-react';
import { silverRatesData, formatInr } from '../data/silverRates';
import { companyInfo } from '../data/company';
import './HeroSilverCalculator.css';

export default function HeroSilverCalculator() {
  const [city, setCity] = useState(silverRatesData.cityBenchmarks[0].city);
  const [weightGrams, setWeightGrams] = useState('100');
  const [gradeId, setGradeId] = useState('925');

  const cityData = useMemo(
    () =>
      silverRatesData.cityBenchmarks.find((item) => item.city === city) ||
      silverRatesData.cityBenchmarks[0],
    [city]
  );

  const selectedGrade = useMemo(
    () => silverRatesData.grades.find((g) => g.id === gradeId) || silverRatesData.grades[1],
    [gradeId]
  );

  const grams = Math.max(0, parseFloat(weightGrams) || 0);
  const perGram = cityData.rate999PerGram * (selectedGrade.purityPercent / 99.9);
  const estimate = grams * perGram;

  const waHref = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(
    `Hello SriStar Silver, I used the quick calculator for ${grams}g of ${selectedGrade.code} (${selectedGrade.purityPercent}%) in ${city} (Demo estimate: ${formatInr(
      estimate
    )}). Please share today's exact branch counter rate.`
  )}`;

  return (
    <aside className="hero-calc" aria-label="Quick Silver Price Calculator">
      <div className="hero-calc__header">
        <div className="hero-calc__title-row">
          <span className="hero-calc__icon" aria-hidden="true">
            <Calculator size={18} />
          </span>
          <div>
            <h2>Instant Silver Value Calculator</h2>
            <p>Check indicative payout in seconds</p>
          </div>
        </div>
        <span className="badge badge--demo-light">Demo Rate</span>
      </div>

      <div className="hero-calc__body">
        <div className="hero-calc__row">
          <div className="hero-calc__field">
            <label htmlFor="hero-city">Select City Hub</label>
            <select id="hero-city" value={city} onChange={(e) => setCity(e.target.value)}>
              {silverRatesData.cityBenchmarks.map((item) => (
                <option key={item.city} value={item.city}>
                  {item.city}
                </option>
              ))}
            </select>
          </div>

          <div className="hero-calc__field">
            <label htmlFor="hero-weight">Weight (Grams)</label>
            <input
              id="hero-weight"
              type="number"
              min="1"
              value={weightGrams}
              onChange={(e) => setWeightGrams(e.target.value)}
              placeholder="e.g. 100"
            />
          </div>
        </div>

        <div className="hero-calc__field">
          <span className="hero-calc__label">Select Purity Grade</span>
          <div className="hero-calc__grades">
            {silverRatesData.grades.map((g) => (
              <button
                key={g.id}
                type="button"
                className={`hero-grade-btn ${gradeId === g.id ? 'active' : ''}`}
                onClick={() => setGradeId(g.id)}
              >
                <strong>{g.id}</strong>
                <span>{g.purityPercent}%</span>
              </button>
            ))}
          </div>
        </div>

        <div className="hero-calc__output">
          <div className="hero-calc__output-meta">
            <span>Indicative Demo Payout</span>
            <span className="tabular-nums">{formatInr(perGram)}/g</span>
          </div>
          <div className="hero-calc__price tabular-nums">{formatInr(estimate)}</div>
          <p className="hero-calc__note">
            Demo rate preview only. Call {companyInfo.phoneDisplay} for live branch counter rate.
          </p>
        </div>

        <div className="hero-calc__actions">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>Lock Live Rate on WhatsApp</span>
          </a>
          <a href={companyInfo.phoneHref} className="btn btn--dark">
            <Phone size={16} aria-hidden="true" />
            <span>Call Now</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
