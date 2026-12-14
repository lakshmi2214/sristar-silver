import { Link } from 'react-router-dom';
import './PageStyles.css';

export default function WhyChooseUs() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="page-tag">Why Choose Us</span>
          <h1>Clear Steps, Honest Rates, Zero Guesswork</h1>
          <p>
            Every silver transaction at SriStar Silver follows a transparent process witnessed
            step-by-step by the customer.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container card-grid-3">
          <article className="info-card">
            <h3>1. Bring Your Silver Items</h3>
            <p>
              Visit any of our 14 walk-in branches Monday to Saturday between 9:30 AM and 7:00 PM
              with your silver articles and standard photo ID.
            </p>
          </article>
          <article className="info-card">
            <h3>2. Witness Digital Weighing & XRF</h3>
            <p>
              Items are cleaned if required, weighed on calibrated digital scales, and tested on an
              XRF analyzer live in front of you without destructive melting.
            </p>
          </article>
          <article className="info-card">
            <h3>3. Receive Instant Payment</h3>
            <p>
              Review the calculation based on the day&apos;s silver rate. Once you approve, collect
              payment immediately via UPI, IMPS/NEFT, or cash (as per norms).
            </p>
          </article>
        </div>

        <div className="container" style={{ marginTop: '36px' }}>
          <div className="info-card">
            <h2>Pledged Silver Release Assistance</h2>
            <p style={{ marginBottom: '16px' }}>
              Have pledged silver with a financier or bank? Speak with our team before visiting to
              understand release settlement support and documentation.
            </p>
            <div className="page-cta-row">
              <Link to="/contact" className="btn-gold-solid">
                Enquire About Release
              </Link>
              <a href="tel:+916366333444" className="btn-primary-dark">
                Call +91 63663 33444
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
