import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, TrendingUp } from 'lucide-react';
import { silverRatesData, formatInr } from '../data/silverRates';
import { companyInfo } from '../data/company';
import PageHero from '../components/PageHero';
import SilverRateCalculator from '../components/SilverRateCalculator';
import './SilverRate.css';

export default function SilverRate() {
  const maxTrend = Math.max(...silverRatesData.weightHistoryDemo.map((d) => d.ratePerKg));
  const minTrend = Math.min(...silverRatesData.weightHistoryDemo.map((d) => d.ratePerKg)) - 1500;

  return (
    <div className="silver-rate-page">
      <PageHero
        breadcrumb="Today's Silver Rate"
        eyebrow="Indicative Demo Market Schedule"
        title="Today’s Silver Rate & Value Calculator"
        subtitle="Check indicative per-gram, per-10g, and per-kilogram demo silver rates across South India cities, and estimate your silver payout before visiting a branch."
      >
        <a href={companyInfo.phoneHref} className="btn btn--silver">
          <Phone size={17} aria-hidden="true" />
          <span>Call for Live Counter Rate</span>
        </a>
        <a
          href={companyInfo.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--whatsapp"
        >
          <MessageCircle size={17} aria-hidden="true" />
          <span>Confirm on WhatsApp</span>
        </a>
      </PageHero>

      <section className="section section--platinum">
        <div className="container">
          <SilverRateCalculator />
        </div>
      </section>

      <section className="section">
        <div className="container rate-tables-grid">
          <div className="rate-table-card">
            <div className="rate-table-card__head">
              <div>
                <span className="badge badge--demo-light">Demo Rates</span>
                <h2>City-Wise Indicative Silver Rates</h2>
              </div>
              <p>Sample benchmarks for 999 Fine &amp; 925 Sterling silver</p>
            </div>

            <div className="table-scroll">
              <table className="rate-table">
                <thead>
                  <tr>
                    <th>City</th>
                    <th>State</th>
                    <th>999 Fine (1g)</th>
                    <th>925 Sterling (1g)</th>
                    <th>999 Fine (1kg)</th>
                  </tr>
                </thead>
                <tbody>
                  {silverRatesData.cityBenchmarks.map((row) => (
                    <tr key={row.city}>
                      <td>
                        <strong>{row.city}</strong>
                      </td>
                      <td>{row.state}</td>
                      <td className="tabular-nums">{formatInr(row.rate999PerGram)}</td>
                      <td className="tabular-nums">{formatInr(row.rate925PerGram)}</td>
                      <td className="tabular-nums">{formatInr(row.rate999PerKg)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="trend-card">
            <div className="trend-card__head">
              <div>
                <span className="badge badge--demo-light">Demo 6-Day Trend</span>
                <h2>Indicative 1kg Silver Movement</h2>
              </div>
              <TrendingUp size={20} aria-hidden="true" />
            </div>

            <div className="trend-bars" role="img" aria-label="6-day indicative demo silver trend">
              {silverRatesData.weightHistoryDemo.map((point) => {
                const pct = Math.max(
                  24,
                  Math.round(((point.ratePerKg - minTrend) / (maxTrend - minTrend)) * 100)
                );
                return (
                  <div key={point.day} className="trend-bar-col">
                    <span className="trend-bar-val tabular-nums">
                      ₹{(point.ratePerKg / 1000).toFixed(1)}k
                    </span>
                    <div className="trend-bar-track">
                      <div className="trend-bar-fill" style={{ height: `${pct}%` }} />
                    </div>
                    <span className="trend-bar-day">{point.day}</span>
                  </div>
                );
              })}
            </div>

            <p className="trend-card__note">
              Actual branch payout rates are aligned with live online bullion market rates at the
              exact time of your counter visit.
            </p>
            <Link to="/branches" className="btn btn--dark btn--sm">
              <MapPin size={15} aria-hidden="true" />
              <span>Locate Nearest Branch</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
