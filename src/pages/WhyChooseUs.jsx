import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Clock3, HeartHandshake, ShieldCheck, Users } from 'lucide-react';
import PageHero from '../components/PageHero';
import { companyInfo } from '../data/company';
import TestimonialCarousel from '../components/TestimonialCarousel';
import './WhyChooseUs.css';

const icons = [ShieldCheck, BadgeCheck, HeartHandshake, Users, Clock3, HeartHandshake];

export default function WhyChooseUs() {
  return (
    <div className="why-choose-page">
      <PageHero
        breadcrumb="Why Choose Us"
        eyebrow="Trusted by South Indian families"
        title="A fair, transparent way to sell silver"
        subtitle="We combine accurate testing with respectful service, so you can make an informed decision about every silver item."
      >
        <Link to="/contact" className="btn btn--dark"><span>Talk to Our Team</span><ArrowRight size={16} /></Link>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section__header section__header--center">
            <span className="eyebrow">Why SriStar Silver</span>
            <h2 className="section__title">Confidence at every step</h2>
            <p className="section__subtitle">Clear rates, certified weighing, and a team that treats your items with care.</p>
          </div>
          <div className="why-choose-grid">
            {companyInfo.whyChooseUs.map((item, index) => {
              const Icon = icons[index % icons.length];
              return (
                <article className="why-choose-card" key={item.id}>
                  <span className="why-choose-card__icon"><Icon size={22} /></span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--alabaster">
        <div className="container why-choose-story">
          <div className="why-choose-story__image">
            <img src="https://www.sristarsilver.com/assets/Sristar%20Silver%20Shop%20Image.png" alt="SriStar Silver shop" loading="lazy" />
          </div>
          <div>
            <span className="eyebrow">Our promise</span>
            <h2 className="section__title">Your silver stays in your sight.</h2>
            <p className="section__subtitle">Purity testing and weighing happen in front of you. We explain the result, show how the value is calculated from the current market rate, and let you decide whether to proceed.</p>
            <ul className="why-choose-checks">
              <li><BadgeCheck size={18} /> XRF testing explained before evaluation</li>
              <li><BadgeCheck size={18} /> Certified digital weighing</li>
              <li><BadgeCheck size={18} /> Clear offer with no hidden processing fee</li>
              <li><BadgeCheck size={18} /> Immediate payment after you accept</li>
            </ul>
            <Link to="/process" className="text-link">See our four-step process <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__header section__header--center">
            <span className="eyebrow">Customer stories</span>
            <h2 className="section__title">Trusted by South Indian families</h2>
          </div>
          <TestimonialCarousel />
        </div>
      </section>
    </div>
  );
}
