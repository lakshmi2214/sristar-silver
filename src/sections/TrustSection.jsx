import { TrustScaleIcon, TrustSealIcon, TrustPaymentIcon } from '../assets/icons/TrustIcons';

const trustPoints = [
  {
    Icon: TrustScaleIcon,
    title: 'Transparent Pricing',
    text: 'Fair market prices based on daily silver rates',
    featured: true,
  },
  {
    Icon: TrustSealIcon,
    title: 'Certified Weighing',
    text: 'Accurate digital weighing with certified equipment',
  },
  {
    Icon: TrustPaymentIcon,
    title: 'Instant Payment',
    text: 'Immediate cash or bank transfer options',
  },
];

export default function TrustSection() {
  return (
    <section className="trust-strip" aria-label="Our service promises">
      <div className="container trust-strip__grid">
        {trustPoints.map(({ Icon, title, text, featured }) => (
          <article className={`trust-card ${featured ? 'trust-card--featured' : ''}`} key={title}>
            <span className="trust-card__icon">
              <Icon />
            </span>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
