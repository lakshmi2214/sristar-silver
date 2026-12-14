import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import logoImg from '../assets/images/sristar-silver-logo.png';
import './Footer.css';

const mapEmbedUrl =
  'https://maps.google.com/maps?q=280/1,+Anniamma+Arcade,+Sampige+Road,+18th+Cross+Rd,+Malleshwaram,+Bengaluru,+Karnataka+560003&t=&z=15&ie=UTF8&iwloc=&output=embed';

const headOfficeMapUrl =
  'https://www.google.com/maps/search/?api=1&query=Anniamma+Arcade+Sampige+Road+18th+Cross+Malleshwaram+Bengaluru+560003';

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
            <strong>Corp. Off:</strong> 280/1, Anniamma Arcade,
            <br />
            Sampige Road, 18th Cross Rd, Malleshwaram,
            <br />
            Bengaluru, Karnataka 560003
          </p>

          <p className="footer-phone">
            <strong>Contact:</strong> <a href="tel:+916366333444">6366333444</a>
          </p>
        </div>

        <div className="footer-col">
          <h3>MENU</h3>
          <nav className="footer-links" aria-label="Footer navigation">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/why-choose-us">Why Choose Us</Link>
            <Link to="/branches">Branches</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>

        <div className="footer-socials">
          <h3>SOCIALS</h3>
          <div className="social-list">
            <a href="#facebook" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>
            <a href="#instagram" aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="#linkedin" aria-label="LinkedIn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a href="#youtube" aria-label="YouTube">
              <svg width="17" height="15" viewBox="0 0 24 18" fill="currentColor">
                <path d="M23.5 2.8A3 3 0 0 0 21.4.7C19.5.2 12 .2 12 .2s-7.5 0-9.4.5A3 3 0 0 0 .5 2.8C0 4.7 0 9 0 9s0 4.3.5 6.2a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 13.3 24 9 24 9s0-4.3-.5-6.2zM9.6 12.8V5.2L15.9 9l-6.3 3.8z" />
              </svg>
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
