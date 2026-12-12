import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Phone, Search } from 'lucide-react';
import { companyInfo } from '../data/company';
import logoImg from '../assets/images/sristar-silver-logo.png';
import './Navbar.css';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/what-we-buy', label: 'What We Buy' },
  { to: '/process', label: 'Our Process' },
  { to: '/silver-rate', label: "Today's Rate" },
  { to: '/why-choose-us', label: 'Why Choose Us' },
  { to: '/branches', label: 'Branches' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchTerm.trim().toLowerCase();
    if (!query) { setSearchOpen(false); return; }
    const destination = navLinks.find((item) => item.label.toLowerCase().includes(query));
    if (destination) navigate(destination.to);
    else if (/rate|price|value|today/.test(query)) navigate('/silver-rate');
    else if (/process|test|steps/.test(query)) navigate('/process');
    else if (/branch|location|address/.test(query)) navigate('/branches');
    else if (/contact|call|whatsapp/.test(query)) navigate('/contact');
    else if (query) navigate('/what-we-buy');
    setSearchTerm('');
    setSearchOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" aria-label="SriStar Silver Home">
          <img className="navbar__logo" src={logoImg} alt="" />
          <span className="navbar__brand-name">SriStar Silver</span>
        </Link>

        <nav className="navbar__nav" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'navbar__link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <button type="button" className="navbar__search-btn" aria-label="Open site search" aria-expanded={searchOpen} onClick={() => setSearchOpen((open) => !open)}>
            <Search size={21} />
          </button>
          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <form className="navbar__search-popover" role="search" onSubmit={handleSearch}>
          <label className="sr-only" htmlFor="site-search">Search SriStar Silver</label>
          <input id="site-search" type="search" autoFocus value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search pages…" />
          <button type="submit" aria-label="Search"><Search size={18} /></button>
        </form>
      )}

      {menuOpen && (
        <div className="navbar__mobile">
          <div className="container navbar__mobile-inner">
            <nav className="navbar__mobile-links" aria-label="Mobile Navigation">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="navbar__mobile-cta">
              <a href={companyInfo.phoneHref} className="btn btn--dark">
                <Phone size={16} aria-hidden="true" />
                <span>Call {companyInfo.phoneDisplay}</span>
              </a>
              <a
                href={companyInfo.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp"
              >
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
