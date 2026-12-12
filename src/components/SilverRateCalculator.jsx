import { useState, useMemo } from 'react';
import { Calculator, Info, MessageCircle, Phone, TrendingUp } from 'lucide-react';
import { silverRatesData, formatInr } from '../data/silverRates';
import { companyInfo } from '../data/company';
import './SilverRateCalculator.css';

export default function SilverRateCalculator({ compact = false }) {
  const [selectedCity, setSelectedCity] = useState(silverRatesData.cityBenchmarks[0].city);
  const [unit, setUnit] = useState('grams');
  const [weight, setWeight] = useState('100');
  const [selectedGradeId, setSelectedGradeId] = useState('925');
  const [customPurity, setCustomPurity] = useState(92.5);
  const [useCustomPurity, setUseCustomPurity] = useState(false);

  const cityData = useMemo(
    () =>
      silverRatesData.cityBenchmarks.find((item) => item.city === selectedCity) ||
      silverRatesData.cityBenchmarks[0],
    [selectedCity]
  );

  const selectedGrade = useMemo(
    () =>
      silverRatesData.grades.find((g) => g.id === selectedGradeId) || silverRatesData.grades[0],
    [selectedGradeId]
  );

  const effectivePurity = useCustomPurity ? customPurity : selectedGrade.purityPercent;
  const numericWeight = Math.max(0, parseFloat(weight) || 0);
  const weightInGrams = unit === 'kg' ? numericWeight * 1000 : numericWeight;
  const finePerGram = cityData.rate999PerGram;
  const effectivePerGram = finePerGram * (effectivePurity / 100);
  const estimatedPayout = weightInGrams * effectivePerGram;

  const whatsappEstimateHref = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(
    `Hello SriStar Silver, I checked the Demo Calculator for ${numericWeight} ${unit} of ~${effectivePurity}% purity silver in ${selectedCity} (Indicative estimate: ${formatInr(
      estimatedPayout
    )}). Please share today's live counter rate.`
  )}`;

  return (
    <div className={`rate-widget ${compact ? 'rate-widget--compact' : ''}`}>
      <div className="rate-widget__notice" role="note">
        <Info size={16} aria-hidden="true" />
        <span>{silverRatesData.demoNotice}</span>
      </div>

      <div className="rate-widget__grid">
        {/* Left: Live-Style Demo Rate Board */}
        <div className="rate-board">
          <div className="rate-board__head">
            <div>
              <span className="badge badge--demo">Demo Rates</span>
              <h3 className="rate-board__title">Silver Rate Schedule — {selectedCity}</h3>
              <p className="rate-board__meta">{silverRatesData.lastUpdatedLabel}</p>
            </div>
            <div className="rate-board__city">
              <label htmlFor="rate-city-select">City Hub</label>
              <select
                id="rate-city-select"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
              >
                {silverRatesData.cityBenchmarks.map((city) => (
                  <option key={city.city} value={city.city}>
                    {city.city} ({city.state})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="rate-board__cards">
            {silverRatesData.grades.map((grade) => {
              const cityAdjustedPerGram = cityData.rate999PerGram * (grade.purityPercent / 99.9);
              const isSelected = !useCustomPurity && selectedGradeId === grade.id;
              return (
                <button
                  key={grade.id}
                  type="button"
                  onClick={() => {
                    setUseCustomPurity(false);
                    setSelectedGradeId(grade.id);
                    setCustomPurity(grade.purityPercent);
                  }}
                  className={`rate-card ${isSelected ? 'rate-card--active' : ''}`}
                >
                  <div className="rate-card__top">
                    <span className="rate-card__code">{grade.code}</span>
                    <span className="rate-card__delta">
                      <TrendingUp size={12} aria-hidden="true" />
                      {grade.changePercent}
                    </span>
                  </div>
                  <div className="rate-card__price tabular-nums">
                    {formatInr(cityAdjustedPerGram)}
                    <span>/ gram</span>
                  </div>
                  <div className="rate-card__sub tabular-nums">
                    <span>10g: {formatInr(cityAdjustedPerGram * 10)}</span>
                    <span>1kg: {formatInr(cityAdjustedPerGram * 1000)}</span>
                  </div>
                  <p className="rate-card__label">{grade.label}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Interactive Silver Valuation Calculator */}
        <div className="rate-calc">
          <div className="rate-calc__header">
            <div className="rate-calc__icon" aria-hidden="true">
              <Calculator size={20} />
            </div>
            <div>
              <h3 className="rate-calc__title">Instant Silver Value Estimator</h3>
              <p className="rate-calc__sub">
                Net Weight × XRF Purity % × Market Rate (Demo Preview)
              </p>
            </div>
          </div>

          <div className="rate-calc__controls">
            <div className="rate-calc__field">
              <div className="rate-calc__label-row">
                <label htmlFor="calc-weight">Silver Weight</label>
                <div className="unit-toggle" role="group" aria-label="Weight unit">
                  <button
                    type="button"
                    className={unit === 'grams' ? 'active' : ''}
                    onClick={() => setUnit('grams')}
                  >
                    Grams (g)
                  </button>
                  <button
                    type="button"
                    className={unit === 'kg' ? 'active' : ''}
                    onClick={() => setUnit('kg')}
                  >
                    Kilograms (kg)
                  </button>
                </div>
              </div>
              <input
                id="calc-weight"
                type="number"
                min="0"
                step={unit === 'kg' ? '0.01' : '1'}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder={unit === 'kg' ? 'e.g. 0.5' : 'e.g. 100'}
              />
            </div>

            <div className="rate-calc__field">
              <div className="rate-calc__label-row">
                <label htmlFor="calc-purity">Purity Grade ({effectivePurity.toFixed(1)}%)</label>
                <button
                  type="button"
                  className="purity-mode-btn"
                  onClick={() => setUseCustomPurity((prev) => !prev)}
                >
                  {useCustomPurity ? 'Use Standard Grades' : 'Custom XRF %'}
                </button>
              </div>

              {!useCustomPurity ? (
                <div className="purity-pills">
                  {silverRatesData.grades.map((grade) => (
                    <button
                      key={grade.id}
                      type="button"
                      className={`purity-pill ${selectedGradeId === grade.id ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedGradeId(grade.id);
                        setCustomPurity(grade.purityPercent);
                      }}
                    >
                      {grade.id} ({grade.purityPercent}%)
                    </button>
                  ))}
                </div>
              ) : (
                <div className="purity-slider-wrap">
                  <input
                    id="calc-purity"
                    type="range"
                    min="40"
                    max="99.9"
                    step="0.5"
                    value={customPurity}
                    onChange={(e) => setCustomPurity(parseFloat(e.target.value))}
                  />
                  <div className="purity-slider-scale">
                    <span>40%</span>
                    <span>70%</span>
                    <span>92.5%</span>
                    <span>99.9%</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="rate-calc__result">
            <div className="rate-calc__result-row">
              <span>Estimated Indicative Value</span>
              <span className="badge badge--demo">Demo Estimate</span>
            </div>
            <div className="rate-calc__amount tabular-nums">{formatInr(estimatedPayout)}</div>
            <p className="rate-calc__breakdown tabular-nums">
              {weightInGrams.toLocaleString('en-IN')}g × {effectivePurity.toFixed(1)}% purity @{' '}
              {formatInr(effectivePerGram)}/g ({selectedCity})
            </p>
          </div>

          <div className="rate-calc__actions">
            <a
              href={whatsappEstimateHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>Confirm Live Rate on WhatsApp</span>
            </a>
            <a href={companyInfo.phoneHref} className="btn btn--outline-light">
              <Phone size={17} aria-hidden="true" />
              <span>Call {companyInfo.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
