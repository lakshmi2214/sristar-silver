import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { branches, getMapUrl } from '../components/BranchSlider';
import showroomFallbackImg from '../assets/images/about-showroom.jpg';
import './PageStyles.css';

const stateFilters = ['All', 'Karnataka', 'Tamil Nadu', 'Telangana', 'Andhra Pradesh'];

export default function Branches() {
  const [selectedState, setSelectedState] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = branches.filter((branch) => {
    const matchesState = selectedState === 'All' || branch.state === selectedState;
    const text = `${branch.name} ${branch.locality} ${branch.address} ${branch.state}`.toLowerCase();
    const matchesSearch = !query.trim() || text.includes(query.trim().toLowerCase());
    return matchesState && matchesSearch;
  });

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="page-tag">Our Network</span>
          <h1>SriStar Silver Branches</h1>
          <p>
            Visit any of our 14 branches across Karnataka, Tamil Nadu, Telangana, and Andhra
            Pradesh (Monday to Saturday, 9:30 AM – 7:00 PM).
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="filter-bar">
            <div className="state-pills" role="group" aria-label="Filter branches by state">
              {stateFilters.map((state) => (
                <button
                  key={state}
                  type="button"
                  className={selectedState === state ? 'state-pill active' : 'state-pill'}
                  onClick={() => setSelectedState(state)}
                >
                  {state}
                </button>
              ))}
            </div>

            <input
              type="search"
              className="search-input"
              placeholder="Search city or area..."
              aria-label="Search branch by city or area"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {filtered.length === 0 ? (
            <div className="info-card">
              <h3>No matching branch found</h3>
              <p>Try clearing your filter or call +91 63663 33444 for branch assistance.</p>
            </div>
          ) : (
            <div className="directory-grid">
              {filtered.map((branch) => (
                <article className="directory-card" key={`${branch.name}-${branch.locality}`}>
                  <div className="directory-img">
                    <img
                      src={branch.img}
                      alt={`${branch.name} - ${branch.locality}`}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = showroomFallbackImg;
                      }}
                    />
                  </div>
                  <div className="directory-body">
                    <span className="directory-state">{branch.state}</span>
                    <h2>{branch.name}</h2>
                    <div className="directory-locality">{branch.locality}</div>
                    <p>{branch.address}</p>
                    <a
                      href={getMapUrl(branch)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold-solid"
                    >
                      <MapPin size={15} />
                      <span>Get Directions</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
