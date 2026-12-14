import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import logoImg from '../assets/images/sristar-silver-logo.png';
import './Navbar.css';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/what-we-buy', label: 'What We Buy' },
  { to: '/why-choose-us', label: 'Why Choose Us' },
  { to: '/silver-rate', label: 'Silver Rate' },
  { to: '/branches', label: 'Branches' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleBtnRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 960) {
        setMenuOpen(false);
      }
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return undefined;
    }

    document.body.style.overflow = 'hidden';

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className={scrolled ? 'top-nav scrolled' : 'top-nav'}>
        <div className="nav-container">
          <Link to="/" className="brand-link" aria-label="SriStar Silver Home">
            <img className="brand-logo" src={logoImg} alt="SriStar Silver" />
            <span className="brand-name">SriStar Silver</span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-toggle-wrap">
            <button
              ref={toggleBtnRef}
              type="button"
              className="menu-toggle-btn"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <>
            <div
              className="mobile-backdrop"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <div id="mobile-nav-drawer" className="mobile-drawer">
              <div className="container mobile-drawer-inner">
                <nav className="mobile-nav-list" aria-label="Mobile navigation">
                  {navLinks.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) => (isActive ? 'mobile-link active' : 'mobile-link')}
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
                <div className="mobile-cta-row">
                  <a href="tel:+916366333444" className="mobile-call-btn">
                    <Phone size={16} />
                    <span>Call +91 6366 333 444</span>
                  </a>
                  <a
                    href="https://wa.me/916366333444?text=Hello%20SriStar%20Silver%2C%20I%20would%20like%20to%20enquire%20about%20selling%20silver."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-wa-btn"
                  >
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
