import { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import logoImg from '../assets/images/sristar-silver-logo.png';
import './OnLoadPopup.css';

const initialForm = {
  full_name: '',
  phone_number: '',
  service_required: '',
};

export default function OnLoadPopup() {
  const [open, setOpen] = useState(false);
  const [spinner, setSpinner] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', title: string, text: string }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleClose = () => {
    setOpen(false);
    setStatus(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSpinner(true);
    setStatus(null);

    try {
      const backendHost = import.meta.env.VITE_BACKEND_HOST || '';
      const response = await fetch(`${backendHost}/purity/v1/leads/contactus/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({
          type: 'success',
          title: 'Query Submitted',
          text: 'Team will get back to you shortly.',
        });
        setFormData(initialForm);
      } else {
        setStatus({
          type: 'error',
          title: 'Failed!',
          text: 'Please check your details and try again.',
        });
      }
    } catch (error) {
      console.error('Error submitting form data:', error);
      setStatus({
        type: 'error',
        title: 'Network Error',
        text: 'Please try again later.',
      });
    } finally {
      setSpinner(false);
    }
  };

  if (!open) return null;

  return (
    <div className="enquiry-popup" role="presentation">
      <div className="enquiry-popup__backdrop" />
      <section
        className="enquiry-popup__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-popup-title"
      >
        <button
          className="enquiry-popup__close"
          type="button"
          aria-label="Close enquiry form"
          onClick={handleClose}
        >
          <X size={18} />
        </button>

        <div className="enquiry-popup__header">
          <img src={logoImg} alt="" className="enquiry-popup__logo" />
          <div>
            <span className="enquiry-popup__eyebrow">SriStar Silver</span>
            <h2 id="enquiry-popup-title">Enquire Now</h2>
          </div>
        </div>

        {status?.type === 'success' ? (
          <div className="enquiry-popup__success" role="status">
            <span className="enquiry-popup__success-icon" aria-hidden="true">
              <CheckCircle2 size={36} />
            </span>
            <h3>{status.title}</h3>
            <p>{status.text}</p>
            <button type="button" className="enquiry-popup__submit" onClick={handleClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="enquiry-popup__lead">
              Leave your details and our silver valuation specialists will contact you.
            </p>
            <form onSubmit={handleSubmit}>
              <div className="enquiry-popup__field">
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

              <div className="enquiry-popup__field">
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

              <div className="enquiry-popup__field">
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
                <div className="enquiry-popup__error" role="alert">
                  <AlertCircle size={16} aria-hidden="true" />
                  <span>
                    <strong>{status.title}</strong> {status.text}
                  </span>
                </div>
              )}

              <button className="enquiry-popup__submit" type="submit" disabled={spinner}>
                {spinner ? 'Submitting…' : 'Submit'}
              </button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}
