import { MapPin, Phone, Clock, Navigation, Building2 } from 'lucide-react';
import './BranchCard.css';

export default function BranchCard({ branch }) {
  return (
    <article className={`branch-card ${branch.isHeadOffice ? 'branch-card--hq' : ''}`}>
      {branch.image && <img className="branch-card__image" src={branch.image} alt={`${branch.city} branch`} loading="lazy" />}
      <div className="branch-card__head">
        <div className="branch-card__title-wrap">
          <span className="branch-card__state">{branch.state}</span>
          <h3 className="branch-card__city">{branch.city}</h3>
          <p className="branch-card__area">{branch.area}</p>
        </div>
        {branch.isHeadOffice && (
          <span className="branch-card__hq-badge">
            <Building2 size={13} aria-hidden="true" />
            <span>Head Office</span>
          </span>
        )}
      </div>

      <div className="branch-card__body">
        <div className="branch-card__info">
          <MapPin size={16} aria-hidden="true" />
          <span>{branch.address}</span>
        </div>
        <div className="branch-card__info">
          <Clock size={16} aria-hidden="true" />
          <span>{branch.hours}</span>
        </div>
        <div className="branch-card__info">
          <Phone size={16} aria-hidden="true" />
          <a href={branch.phoneHref}>{branch.phone}</a>
        </div>
      </div>

      <div className="branch-card__actions">
        <a
          href={branch.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--dark btn--sm"
        >
          <Navigation size={14} aria-hidden="true" />
          <span>Get Directions</span>
        </a>
        <a href={branch.phoneHref} className="btn btn--outline-dark btn--sm">
          <Phone size={14} aria-hidden="true" />
          <span>Call Branch</span>
        </a>
      </div>
    </article>
  );
}
