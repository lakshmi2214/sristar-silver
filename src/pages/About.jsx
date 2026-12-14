import { Link } from 'react-router-dom';
import aboutShowroomImg from '../assets/images/about-showroom.jpg';
import './PageStyles.css';

export default function About() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="page-tag">About Us</span>
          <h1>Transparent Silver Valuation Across South India</h1>
          <p>
            Headquartered in Malleshwaram, Bengaluru, SriStar Silver provides honest silver
            purity testing, certified weighing, and instant settlements across 14 branches.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container two-col">
          <div>
            <img
              src={aboutShowroomImg}
              alt="SriStar Silver Malleshwaram Showroom"
              style={{ borderRadius: '12px', width: '100%', objectFit: 'cover' }}
            />
          </div>
          <div>
            <h2 style={{ fontSize: '34px', color: '#131c2b', marginBottom: '14px' }}>
              Every Gram Tested Live In Front of You
            </h2>
            <p style={{ color: '#4f5b6b', marginBottom: '16px', lineHeight: 1.7 }}>
              Selling household silver, pooja items, or ancestral ornaments requires clarity. At
              every SriStar Silver branch, silver purity is checked on a non-destructive XRF machine
              while you watch, alongside calibrated digital scale weighing.
            </p>
            <p style={{ color: '#4f5b6b', marginBottom: '22px', lineHeight: 1.7 }}>
              Once the purity and weight are verified, you receive an itemized quote linked to the
              day&apos;s market silver rate with instant payout via cash, UPI, NEFT, or IMPS.
            </p>
            <div className="page-cta-row">
              <Link to="/branches" className="btn-primary-dark">
                Find Nearest Branch
              </Link>
              <Link to="/contact" className="btn-gold-solid">
                Request Callback
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section alt">
        <div className="container card-grid-3">
          <article className="info-card">
            <h3>14 South India Branches</h3>
            <p>
              Walk-in centers across Bengaluru, Mysuru, Mangaluru, Hubballi, Davanagere,
              Shivamogga, Tumakuru, Hassan, Haveri, Raichur, Chennai, Hyderabad, and Visakhapatnam.
            </p>
          </article>
          <article className="info-card">
            <h3>Non-Destructive XRF Check</h3>
            <p>
              Accurate purity verification without cutting, melting, or altering your jewellery,
              coins, or silverware prior to settlement.
            </p>
          </article>
          <article className="info-card">
            <h3>Monday to Saturday</h3>
            <p>
              Open 9:30 AM – 7:00 PM. Speak directly with our Malleshwaram corporate desk on +91
              63663 33444 or email support@sristarsilver.com.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
