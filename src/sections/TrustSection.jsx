import { TrustScaleIcon, TrustSealIcon, TrustPaymentIcon } from '../assets/icons/TrustIcons';

const trustPoints = [
  { Icon: TrustScaleIcon, title: 'Transparent Pricing', text: 'Fair market prices based on daily silver rates', featured: true },
  { Icon: TrustSealIcon, title: 'Certified Weighing', text: 'Accurate digital weighing with certified equipment' },
  { Icon: TrustPaymentIcon, title: 'Instant Payment', text: 'Immediate cash or bank transfer options' },
];

export default function TrustSection() {
  return (
    <section className="reference-trust" aria-label="Our service promises">
      <div className="container reference-trust__grid">
        {trustPoints.map(({ Icon, title, text, featured }) => (
          <article className={`reference-trust__item ${featured ? 'reference-trust__item--featured' : ''}`} key={title}>
            <span className="reference-icon"><Icon /></span>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
