import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { submitEnquiry } from '../services/api';
import logoImg from '../assets/images/sristar-silver-logo.png';
import './OnLoadPopup.css';

const initialForm = {
  full_name: '',
  phone_number: '',
  service_required: '',
};

export default function OnLoadPopup() {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleClose() {
    setOpen(false);
    setStatus(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      await submitEnquiry(formData);
      setStatus({
        type: 'success',
        title: 'Query Submitted',
        text: 'Team will get back to you shortly.',
      });
      setFormData(initialForm);
    } catch (err) {
      const isNetworkError = err && err.name === 'TypeError';
      setStatus({
        type: 'error',
        title: isNetworkError ? 'Network Error' : 'Failed!',
        text: isNetworkError
          ? 'Please try again later.'
          : 'Please check your details and try again.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (!open) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-dim" />
      <section className="popup-card" role="dialog" aria-modal="true" aria-labelledby="enquiry-title">
        <button
          className="popup-close"
          type="button"
          aria-label="Close enquiry form"
          onClick={handleClose}
        >
          <X size={18} />
        </button>

        <div className="popup-top">
          <img src={logoImg} alt="SriStar Silver" className="popup-logo" />
          <div>
            <span className="popup-tag">SriStar Silver</span>
            <h2 id="enquiry-title">Enquire Now</h2>
          </div>
        </div>

        {status?.type === 'success' ? (
          <div className="popup-done" role="status">
            <span className="done-icon">
              <CheckCircle2 size={36} />
            </span>
            <h3>{status.title}</h3>
            <p>{status.text}</p>
            <button type="button" className="popup-btn" onClick={handleClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="popup-lead">
              Leave your details and our silver valuation specialists will contact you.
            </p>
            <form onSubmit={handleSubmit}>
              <div className="field-box">
                <label htmlFor="popup-full-name">Your Name</label>
                <input
                  id="popup-full-name"
                  name="full_name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  value={formData.full_name}
                  onChange={handleChange}
                />
              </div>

              <div className="field-box">
                <label htmlFor="popup-phone">Phone Number</label>
                <input
                  id="popup-phone"
                  name="phone_number"
                  type="tel"
                  inputMode="numeric"
                  placeholder="Enter your 10-digit mobile number"
                  autoComplete="tel"
                  pattern="[0-9+\-\s]{7,15}"
                  required
                  value={formData.phone_number}
                  onChange={handleChange}
                />
              </div>

              <div className="field-box">
                <label htmlFor="popup-service">Select Services</label>
                <select
                  id="popup-service"
                  name="service_required"
                  required
                  value={formData.service_required}
                  onChange={handleChange}
                >
                  <option value="">Choose here</option>
                  <option value="Sell Silver">Sell Silver</option>
                  <option value="Release Pledged Silver">Release Pledged Silver</option>
                  <option value="Re-Pledge Your Silver">Re-Pledge Your Silver</option>
                  <option value="Rent Silver">Rent Silver</option>
                </select>
              </div>

              {status?.type === 'error' && (
                <div className="popup-error" role="alert">
                  <AlertCircle size={16} />
                  <span>
                    <strong>{status.title}</strong> {status.text}
                  </span>
                </div>
              )}

              <button className="popup-btn" type="submit" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit'}
              </button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}
