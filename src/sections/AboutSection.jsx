import { BadgeCheck, ShieldCheck } from 'lucide-react';
import aboutShowroomImg from '../assets/images/about-showroom.jpg';

const aboutValues = [
  {
    title: 'Integrity in Evaluation',
    description:
      'Non-destructive XRF purity analysis and precision weighing conducted live in front of you.',
  },
  {
    title: 'Cultural Respect',
    description:
      'Thoughtful handling of ancestral heirlooms, temple articles, and family pooja silverware.',
  },
  {
    title: 'Long-Term Trust',
    description:
      'Clear documentation, zero hidden deductions, and straightforward online-rate pricing.',
  },
];

export default function AboutSection() {
  return (
    <section className="section reference-about">
      <div className="container reference-about__grid">
        <div className="reference-about__media">
          <div className="reference-about__photo">
            <img
              src="https://www.sristarsilver.com/assets/Sristar%20Silver%20Shop%20Image.png"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = aboutShowroomImg;
              }}
              alt="SriStar Silver shop"
              loading="lazy"
            />
            <div className="reference-about__badge">
              <span className="reference-about__badge-icon" aria-hidden="true">
                <ShieldCheck size={18} />
              </span>
              <div>
                <strong>ISO-Certified Precious Metals Enterprise</strong>
                <span>Est. 2019 · Live XRF Transparency</span>
              </div>
            </div>
          </div>
        </div>

        <div className="reference-about__content">
          <span className="eyebrow">About SriStar Silver</span>
          <h2 className="section__title">Your silver deserves care, clarity, and a fair value.</h2>
          <p className="section__subtitle">We understand the cultural and family value silver holds. Our team combines respectful service with modern XRF testing and clear, market-linked pricing.</p>
          <ul className="reference-about__values">
            {aboutValues.map((value) => (
              <li key={value.title}>
                <span className="reference-about__value-icon" aria-hidden="true">
                  <BadgeCheck size={18} />
                </span>
                <span>
                  <strong>{value.title}</strong>
                  {value.description}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
