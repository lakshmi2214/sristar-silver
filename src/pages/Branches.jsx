import { useState, useMemo } from 'react';
import { Search, Phone, MessageCircle, MapPin, Navigation } from 'lucide-react';
import { branchesData, branchStates } from '../data/branches';
import { companyInfo } from '../data/company';
import PageHero from '../components/PageHero';
import BranchCard from '../components/BranchCard';
import './Branches.css';

export default function Branches() {
  const [selectedState, setSelectedState] = useState('All');
  const [query, setQuery] = useState('');

  const filteredBranches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return branchesData.filter((branch) => {
      const matchesState = selectedState === 'All' || branch.state === selectedState;
      const matchesQuery =
        !q ||
        branch.city.toLowerCase().includes(q) ||
        branch.area.toLowerCase().includes(q) ||
        branch.address.toLowerCase().includes(q) ||
        branch.state.toLowerCase().includes(q);
      return matchesState && matchesQuery;
    });
  }, [selectedState, query]);

  return (
    <div className="branches-page">
      <PageHero
        breadcrumb="Our Branches"
        eyebrow="South India Branch Network"
        title="Visit a SriStar Silver Branch Near You"
        subtitle="Walk into our Malleshwaram Head Office in Bengaluru or any of our trusted branches across Karnataka, Tamil Nadu, and Telangana."
      >
        <a href={companyInfo.headOffice.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn--silver">
          <Navigation size={17} aria-hidden="true" />
          <span>Bengaluru Head Office Directions</span>
        </a>
        <a href={companyInfo.phoneHref} className="btn btn--outline-light">
          <Phone size={17} aria-hidden="true" />
          <span>Call {companyInfo.phoneDisplay}</span>
        </a>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="branches-toolbar">
            <div className="state-pills" role="tablist" aria-label="Filter branches by state">
              {branchStates.map((state) => (
                <button
                  key={state}
                  type="button"
                  role="tab"
                  aria-selected={selectedState === state}
                  className={`state-pill ${selectedState === state ? 'active' : ''}`}
                  onClick={() => setSelectedState(state)}
                >
                  {state}
                </button>
              ))}
            </div>

            <div className="branch-search">
              <Search size={17} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by city, area, or pincode..."
                aria-label="Search branches"
              />
            </div>
          </div>

          <p className="branches-count">
            Showing <strong>{filteredBranches.length}</strong> of {branchesData.length} official
            SriStar Silver branches
          </p>

          {filteredBranches.length > 0 ? (
            <div className="branches-directory-grid">
              {filteredBranches.map((branch) => (
                <BranchCard key={branch.id} branch={branch} />
              ))}
            </div>
          ) : (
            <div className="branches-empty">
              <MapPin size={28} aria-hidden="true" />
              <h3>No matching branches found</h3>
              <p>
                Try clearing your search or call our helpline at{' '}
                <a href={companyInfo.phoneHref}>{companyInfo.phoneDisplay}</a> to locate the closest
                branch.
              </p>
              <button
                type="button"
                className="btn btn--dark btn--sm"
                onClick={() => {
                  setSelectedState('All');
                  setQuery('');
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="section section--dark">
        <div className="container branch-support-box">
          <div>
            <span className="eyebrow">Need Assistance Finding Us?</span>
            <h2 className="section__title">Speak Directly with Our Branch Coordinator</h2>
            <p className="section__subtitle">
              Our team can share live landmarks, confirm XRF counter availability, or assist with
              bulk household / trustee silver evaluations.
            </p>
          </div>
          <div className="branch-support-box__actions">
            <a href={companyInfo.phoneHref} className="btn btn--silver">
              <Phone size={16} aria-hidden="true" />
              <span>Call {companyInfo.phoneDisplay}</span>
            </a>
            <a
              href={companyInfo.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp Location Pin</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
