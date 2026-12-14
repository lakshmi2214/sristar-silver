import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { submitEnquiry } from '../services/api';
import logoImg from '../assets/images/sristar-silver-logo.png';
import './OnLoadPopup.css';

const POPUP_DISMISSED_KEY = 'sristar_enquiry_dismissed';

const initialForm = {
  full_name: '',
  phone_number: '',
  service_required: '',
};

function validateForm(values) {
  const errors = {};
  const trimmedName = values.full_name.trim();
  const cleanPhone = values.phone_number.replace(/[\s\-()]/g, '');

  if (trimmedName.length < 2) {
    errors.full_name = 'Please enter at least 2 characters for your name.';
  }

  if (!/^(\+91)?[6-9]\d{9}$/.test(cleanPhone)) {
    errors.phone_number = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (!values.service_required) {
    errors.service_required = 'Please select a service.';
  }

  return errors;
}

export default function OnLoadPopup() {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState(null);
  const nameInputRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (sessionStorage.getItem(POPUP_DISMISSED_KEY)) return undefined;
    const timer = setTimeout(() => setOpen(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    previousFocusRef.current = document.activeElement;
    nameInputRef.current?.focus();

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        handleClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function handleClose() {
    sessionStorage.setItem(POPUP_DISMISSED_KEY, '1');
    setOpen(false);
    setStatus(null);
    setFieldErrors({});
    if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
      previousFocusRef.current.focus();
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      await submitEnquiry(formData);
      sessionStorage.setItem(POPUP_DISMISSED_KEY, '1');
      setStatus({
        type: 'success',
        title: 'Query Submitted',
        text: 'Our team will reach out to you shortly.',
      });
      setFormData(initialForm);
    } catch (err) {
      setStatus({
        type: 'error',
        title: 'Unable to submit:',
        text: err.message || 'Please check your details or call +91 6366 333 444.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (!open) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-dim" onClick={handleClose} aria-hidden="true" />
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
            <form onSubmit={handleSubmit} noValidate>
              <div className="field-box">
                <label htmlFor="popup-full-name">Your Name</label>
                <input
                  ref={nameInputRef}
                  id="popup-full-name"
                  name="full_name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  aria-invalid={Boolean(fieldErrors.full_name)}
                  aria-describedby={fieldErrors.full_name ? 'popup-name-err' : undefined}
                  value={formData.full_name}
                  onChange={handleChange}
                />
                {fieldErrors.full_name && (
                  <span id="popup-name-err" className="field-err" role="alert">
                    {fieldErrors.full_name}
                  </span>
                )}
              </div>

              <div className="field-box">
                <label htmlFor="popup-phone">Phone Number</label>
                <input
                  id="popup-phone"
                  name="phone_number"
                  type="tel"
                  inputMode="numeric"
                  placeholder="Enter 10-digit mobile number"
                  autoComplete="tel"
                  aria-invalid={Boolean(fieldErrors.phone_number)}
                  aria-describedby={fieldErrors.phone_number ? 'popup-phone-err' : undefined}
                  value={formData.phone_number}
                  onChange={handleChange}
                />
                {fieldErrors.phone_number && (
                  <span id="popup-phone-err" className="field-err" role="alert">
                    {fieldErrors.phone_number}
                  </span>
                )}
              </div>

              <div className="field-box">
                <label htmlFor="popup-service">Select Services</label>
                <select
                  id="popup-service"
                  name="service_required"
                  aria-invalid={Boolean(fieldErrors.service_required)}
                  aria-describedby={fieldErrors.service_required ? 'popup-service-err' : undefined}
                  value={formData.service_required}
                  onChange={handleChange}
                >
                  <option value="">Choose here</option>
                  <option value="Sell Silver">Sell Silver</option>
                  <option value="Release Pledged Silver">Release Pledged Silver</option>
                  <option value="Re-Pledge Your Silver">Re-Pledge Your Silver</option>
                  <option value="Rent Silver">Rent Silver</option>
                </select>
                {fieldErrors.service_required && (
                  <span id="popup-service-err" className="field-err" role="alert">
                    {fieldErrors.service_required}
                  </span>
                )}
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
