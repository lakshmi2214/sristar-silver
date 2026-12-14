import { Link } from 'react-router-dom';
import { ExternalLink, Globe, Mail, MessageCircle } from 'lucide-react';
import logoImg from '../assets/images/sristar-silver-logo.png';
import './Footer.css';

const mapEmbedUrl =
  'https://maps.google.com/maps?q=280/1,+Anniamma+Arcade,+Sampige+Road,+18th+Cross+Rd,+Malleshwaram,+Bengaluru,+Karnataka+560003&t=&z=15&ie=UTF8&iwloc=&output=embed';

const headOfficeMapUrl =
  'https://www.google.com/maps/search/?api=1&query=280%2F1+Anniamma+Arcade+Sampige+Road+18th+Cross+Malleshwaram+Bengaluru+560003';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo-link" aria-label="SriStar Silver home">
            <img src={logoImg} alt="SriStar Silver logo" />
            <span className="footer-logo-text">
              <strong>SRISTAR</strong>
              <span>SILVER</span>
            </span>
          </Link>

          <p className="footer-address">
            <strong>Corp. Off:</strong> #280/1, Anniamma Arcade, 2nd Floor,
            <br />
            Sampige Road, 18th Cross Rd, Malleshwaram,
            <br />
            Bengaluru, Karnataka - 560003
          </p>

          <p className="footer-phone">
            <strong>Phone:</strong> <a href="tel:+916366333444">+91 63663 33444</a>
          </p>
          <p className="footer-phone">
            <strong>Email:</strong>{' '}
            <a href="mailto:support@sristarsilver.com">support@sristarsilver.com</a>
          </p>
          <p className="footer-hours">Mon – Sat: 9:30 AM – 7:00 PM</p>
        </div>

        <div className="footer-col">
          <h3>MENU</h3>
          <nav className="footer-links" aria-label="Footer navigation">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/what-we-buy">What We Buy</Link>
            <Link to="/why-choose-us">Why Choose Us</Link>
            <Link to="/silver-rate">Silver Rate</Link>
            <Link to="/branches">Branches</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>

        <div className="footer-socials">
          <h3>CONNECT</h3>
          <div className="social-list">
            <a
              href="https://www.instagram.com/sristargold/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram (@sristargold)"
              title="Instagram (@sristargold)"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@sristargoldcompany"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube (SriStar Gold Company)"
              title="YouTube (SriStar Gold Company)"
            >
              <svg width="17" height="15" viewBox="0 0 24 18" fill="currentColor">
                <path d="M23.5 2.8A3 3 0 0 0 21.4.7C19.5.2 12 .2 12 .2s-7.5 0-9.4.5A3 3 0 0 0 .5 2.8C0 4.7 0 9 0 9s0 4.3.5 6.2a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 13.3 24 9 24 9s0-4.3-.5-6.2zM9.6 12.8V5.2L15.9 9l-6.3 3.8z" />
              </svg>
            </a>
            <a
              href="https://wa.me/916366333444"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp (+91 63663 33444)"
              title="WhatsApp (+91 63663 33444)"
            >
              <MessageCircle size={15} />
            </a>
            <a
              href="mailto:support@sristarsilver.com"
              aria-label="Email support@sristarsilver.com"
              title="Email support@sristarsilver.com"
            >
              <Mail size={15} />
            </a>
            <a
              href="https://www.sristarsilver.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Official Website"
              title="Official Website"
            >
              <Globe size={15} />
            </a>
          </div>
        </div>

        <div className="footer-map">
          <a
            href={headOfficeMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="map-btn"
          >
            <span>Open in Maps</span>
            <ExternalLink size={13} />
          </a>
          <iframe
            title="SriStar Silver Malleshwaram Head Office Map"
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} SriStar Silver. All rights reserved.
      </div>
    </footer>
  );
}
