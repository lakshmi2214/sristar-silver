import { Link } from 'react-router-dom';
import './PageStyles.css';

export default function NotFound() {
  return (
    <section className="page-section">
      <div className="not-found-wrap">
        <span className="not-found-code">404</span>
        <h1>Page Not Found</h1>
        <p>
          The page you are looking for does not exist or may have moved. You can return home or
          browse our 14 South India branches.
        </p>
        <div className="page-cta-row" style={{ justifyContent: 'center' }}>
          <Link to="/" className="btn-primary-dark">
            Back to Home
          </Link>
          <Link to="/branches" className="btn-gold-solid">
            View Branches
          </Link>
        </div>
      </div>
    </section>
  );
}
