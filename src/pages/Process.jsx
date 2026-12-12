import { Link } from 'react-router-dom';
import { CheckCircle2, FileText, Landmark, ArrowRight, ShieldCheck, Phone } from 'lucide-react';
import { companyInfo } from '../data/company';
import PageHero from '../components/PageHero';
import FaqAccordion from '../components/FaqAccordion';
import './Process.css';

export default function Process() {
  return (
    <div className="process-page">
      <PageHero
        breadcrumb="Our Process"
        eyebrow="4-Step Evaluation Journey"
        title="Transparent XRF Testing & Instant Settlement"
        subtitle="Walk in with your silver and walk out with immediate payment in roughly 30 minutes. Every reading, weight, and calculation is shared openly in front of you."
      >
        <Link to="/branches" className="btn btn--silver">
          <span>Visit a Branch</span>
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
        <a href={companyInfo.phoneHref} className="btn btn--outline-light">
          <Phone size={17} aria-hidden="true" />
          <span>Call {companyInfo.phoneDisplay}</span>
        </a>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="process-timeline">
            {companyInfo.processSteps.map((step) => (
              <article key={step.step} className="timeline-card">
                <div className="timeline-card__marker">
                  <span className="timeline-card__num">{step.step}</span>
                  <span className="timeline-card__duration">{step.duration}</span>
                </div>
                <div className="timeline-card__content">
                  <h2>{step.title}</h2>
                  <p className="timeline-card__desc">{step.description}</p>
                  <ul className="timeline-card__list">
                    {step.highlights.map((pt) => (
                      <li key={pt}>
                        <CheckCircle2 size={16} aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container formula-split">
          <div>
            <span className="eyebrow">Scientific Valuation</span>
            <h2 className="section__title">Clear Pricing Formula — Zero Hidden Cuts</h2>
            <p className="section__subtitle">
              We determine the true silver content of every item right before your eyes using
              calibrated digital weighing scales and X-Ray Fluorescence (XRF) spectroscopy.
            </p>
            <div className="formula-box">
              <span className="formula-box__label">Valuation Formula</span>
              <div className="formula-box__eq">
                Net Silver Weight (g) × XRF Purity (%) × Today’s Market Rate
              </div>
              <p className="formula-box__note">
                Non-metallic dust, wax, or foreign attachments are separated transparently before
                final calculation.
              </p>
            </div>
          </div>

          <div className="formula-media">
            <img
              src={companyInfo.images.xrfTesting}
              alt="SriStar Silver XRF purity testing counter"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="section section--alabaster">
        <div className="container checklist-grid">
          <div className="checklist-card">
            <div className="checklist-card__icon" aria-hidden="true">
              <FileText size={22} />
            </div>
            <h3>Documents to Carry</h3>
            <p>
              To maintain regulatory compliance and protect every seller, please bring one valid
              Government-issued ID proof:
            </p>
            <ul>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Aadhaar Card / PAN Card / Passport / Driving Licence</span>
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Original purchase invoice (helpful if available, not mandatory)</span>
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Bank account details (for instant RTGS / IMPS transfer)</span>
              </li>
            </ul>
          </div>

          <div className="checklist-card">
            <div className="checklist-card__icon" aria-hidden="true">
              <Landmark size={22} />
            </div>
            <h3>Instant Payout Options</h3>
            <p>
              Once you accept our transparent offer, funds are released immediately via your
              preferred settlement channel:
            </p>
            <ul>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Instant RTGS / IMPS bank transfer directly to your account</span>
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Cash payout within statutory transaction guidelines</span>
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Official itemised purchase receipt for your records</span>
              </li>
            </ul>
          </div>

          <div className="checklist-card">
            <div className="checklist-card__icon" aria-hidden="true">
              <ShieldCheck size={22} />
            </div>
            <h3>No-Obligation Guarantee</h3>
            <p>
              You are always in complete control throughout the evaluation at every SriStar Silver
              branch:
            </p>
            <ul>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>100% live visibility during weighing and XRF scanning</span>
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>No pressure if you choose to decline the quote</span>
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Private family-friendly consultation seating</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container process-faq">
          <div className="section__header section__header--center">
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2 className="section__title">Process &amp; Valuation FAQs</h2>
          </div>
          <FaqAccordion items={companyInfo.faqs} />
        </div>
      </section>
    </div>
  );
}
