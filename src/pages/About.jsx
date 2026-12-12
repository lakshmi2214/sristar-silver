import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CheckCircle2,
  Compass,
  MapPin,
  Phone,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import { companyInfo } from '../data/company';
import logoImg from '../assets/images/sristar-silver-logo.png';
import './About.css';

const highlights = [
  { value: '2019', label: 'Year Founded' },
  { value: '14+', label: 'South India Branches' },
  { value: '100%', label: 'Live XRF Purity Check' },
  { value: '30 Min', label: 'Evaluation & Payout' },
];

const founders = [
  {
    initials: 'SN',
    name: 'Mr. Srikanth V. Nalige',
    role: 'Co-Founder & Director',
    bio: 'Championing transparent, online-rate silver valuation across South India with scientific XRF assaying and respectful customer care.',
  },
  {
    initials: 'MB',
    name: 'Mr. Manjappa Bidaragaddi',
    role: 'Co-Founder & Director',
    bio: 'Driving branch expansion, operational excellence, and inclusive career opportunities so families everywhere experience trustworthy service.',
  },
];

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container about-hero__inner">
          <div className="about-hero__copy">
            <nav className="about-hero__breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>About Us</span>
            </nav>
            <span className="about-hero__eyebrow">Our Heritage &amp; Integrity</span>
            <h1>
              <span>South India’s Trusted</span>
              <strong>Silver Buyer</strong>
            </h1>
            <p>{companyInfo.aboutStory.lead}</p>
            <div className="about-hero__actions">
              <Link to="/branches" className="btn about-btn--gold">
                <MapPin size={17} aria-hidden="true" />
                <span>Explore Our Branches</span>
              </Link>
              <a href={companyInfo.phoneHref} className="btn about-btn--outline">
                <Phone size={17} aria-hidden="true" />
                <span>Call {companyInfo.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="about-hero__emblem">
            <img src={logoImg} alt="SriStar Silver Seal" />
            <span>ISO-Certified Enterprise · Est. {companyInfo.establishedYear}</span>
          </div>
        </div>
      </section>

      <section className="about-stats" aria-label="Company highlights">
        <div className="container about-stats__grid">
          {highlights.map((item) => (
            <div className="about-stat" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section about-story-section">
        <div className="container about-story">
          <div className="about-story__content">
            <span className="about-eyebrow">Who We Are</span>
            <h2 className="section__title">{companyInfo.aboutStory.headline}</h2>
            <div className="about-story__paragraphs">
              {companyInfo.aboutStory.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="about-facts">
              <div className="about-fact">
                <span className="about-fact__icon" aria-hidden="true">
                  <ShieldCheck size={18} />
                </span>
                <div>
                  <strong>Corporate Entity</strong>
                  <span>{companyInfo.legalEntity}</span>
                </div>
              </div>
              <div className="about-fact">
                <span className="about-fact__icon" aria-hidden="true">
                  <Award size={18} />
                </span>
                <div>
                  <strong>Certification &amp; Founding</strong>
                  <span>
                    {companyInfo.certification} (Est. {companyInfo.establishedYear})
                  </span>
                </div>
              </div>
              <div className="about-fact">
                <span className="about-fact__icon" aria-hidden="true">
                  <Users size={18} />
                </span>
                <div>
                  <strong>Service Footprint</strong>
                  <span>{companyInfo.serviceStates.join(' · ')}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-story__media-wrap">
            <div className="about-story__media">
              <img
                src="https://www.sristarsilver.com/assets/Sristar%20Silver%20Shop%20Image.png"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = companyInfo.images.showroom;
                }}
                alt="SriStar Silver private client showroom"
                loading="lazy"
              />
              <div className="about-story__caption">
                <BadgeCheck size={18} aria-hidden="true" />
                <span>Private &amp; transparent client evaluation cabins across South India</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-purpose">
        <div className="container">
          <div className="section__header section__header--center">
            <span className="about-eyebrow">Purpose &amp; Direction</span>
            <h2 className="section__title">Our Mission &amp; Vision</h2>
            <p className="section__subtitle">
              Guided by transparency and cultural respect, we help families unlock the true market value of silver without uncertainty.
            </p>
          </div>

          <div className="about-purpose__grid">
            <article className="about-purpose__card about-purpose__card--mission">
              <span className="about-purpose__icon" aria-hidden="true">
                <Target size={22} />
              </span>
              <h3>Our Mission</h3>
              <p>
                To provide a seamless, trustworthy, and transparent way for individuals and families to convert silver jewellery, heirloom utensils, bullion, and scrap into immediate liquidity—using certified live XRF testing, clear online-rate pricing, and instant Cash, IMPS, or RTGS payouts.
              </p>
            </article>

            <article className="about-purpose__card about-purpose__card--vision">
              <span className="about-purpose__icon" aria-hidden="true">
                <Compass size={22} />
              </span>
              <h3>Our Vision</h3>
              <p>
                To become India’s most trusted silver-buying partner—standing reliably beside families during important life milestones and setting the industry benchmark for ethical evaluation, zero hidden deductions, and respectful hospitality across every branch.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section about-founders">
        <div className="container">
          <div className="section__header section__header--center">
            <span className="about-eyebrow">Leadership</span>
            <h2 className="section__title">Meet Our Founders</h2>
            <p className="section__subtitle">
              Established in {companyInfo.establishedYear} with a commitment to honest evaluation, strong governance, and inclusive regional employment.
            </p>
          </div>

          <div className="about-founders__grid">
            {founders.map((founder) => (
              <article className="about-founder-card" key={founder.name}>
                <div className="about-founder-card__avatar" aria-hidden="true">
                  {founder.initials}
                </div>
                <div>
                  <span className="about-founder-card__role">{founder.role}</span>
                  <h3>{founder.name}</h3>
                  <p>{founder.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-values-band">
        <div className="container">
          <div className="section__header section__header--center">
            <span className="about-eyebrow about-eyebrow--light">Our Core Values</span>
            <h2 className="section__title">Built on Respect, Science &amp; Trust</h2>
            <p className="section__subtitle">
              Every family visit is guided by clear ethics and modern non-destructive assaying.
            </p>
          </div>

          <div className="values-grid">
            {companyInfo.aboutStory.values.map((val, idx) => (
              <article key={val.title} className="value-card">
                <span className="value-card__num">0{idx + 1}</span>
                <h3>{val.title}</h3>
                <p>{val.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-benefits-section">
        <div className="container">
          <div className="section__header section__header--center">
            <span className="about-eyebrow">Why Choose SriStar Silver</span>
            <h2 className="section__title">A Safe, Family-Friendly Experience</h2>
          </div>

          <div className="about-benefits">
            {companyInfo.whyChooseUs.map((item) => (
              <div key={item.id} className="about-benefit-card">
                <span className="about-benefit-card__icon" aria-hidden="true">
                  <CheckCircle2 size={18} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="about-bottom-cta">
            <Link to="/process" className="btn about-btn--navy">
              <span>See Our 4-Step Evaluation Process</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/what-we-buy" className="btn about-btn--outline-gold">
              <span>View Silver Items We Buy</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
