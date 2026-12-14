import { useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { submitEnquiry } from '../services/api';
import './PageStyles.css';

const initialForm = {
  full_name: '',
  phone_number: '',
  service_required: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};
    const trimmedName = formData.full_name.trim();
    const cleanPhone = formData.phone_number.replace(/[\s\-()]/g, '');

    if (trimmedName.length < 2) {
      nextErrors.full_name = 'Please enter at least 2 characters for your name.';
    }
    if (!/^(\+91)?[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.phone_number = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!formData.service_required) {
      nextErrors.service_required = 'Please select a service.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      await submitEnquiry(formData);
      setStatus({
        type: 'success',
        text: 'Thank you. Our team will contact you shortly.',
      });
      setFormData(initialForm);
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Unable to submit right now. Please call +91 63663 33444.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="page-tag">Contact Us</span>
          <h1>Speak With Our Silver Valuation Team</h1>
          <p>
            Have questions about today&apos;s silver rate, branch timings, or pledged silver
            release? Reach us directly by phone, email, or the callback form below.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container two-col">
          <div className="contact-box">
            <h2 style={{ fontSize: '28px', color: '#131c2b', marginBottom: '18px' }}>
              Request a Callback
            </h2>

            {status?.type === 'success' && (
              <div
                role="status"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 14px',
                  borderRadius: '8px',
                  background: '#ecfdf5',
                  border: '1px solid #a7f3d0',
                  color: '#065f46',
                  marginBottom: '16px',
                }}
              >
                <CheckCircle2 size={18} />
                <span>{status.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="full_name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.full_name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.full_name)}
                />
                {errors.full_name && (
                  <span style={{ color: '#b91c1c', fontSize: '12.5px' }} role="alert">
                    {errors.full_name}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  name="phone_number"
                  type="tel"
                  inputMode="numeric"
                  placeholder="Enter 10-digit mobile number"
                  value={formData.phone_number}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.phone_number)}
                />
                {errors.phone_number && (
                  <span style={{ color: '#b91c1c', fontSize: '12.5px' }} role="alert">
                    {errors.phone_number}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-service">Service Required</label>
                <select
                  id="contact-service"
                  name="service_required"
                  value={formData.service_required}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.service_required)}
                >
                  <option value="">Choose here</option>
                  <option value="Sell Silver">Sell Silver</option>
                  <option value="Release Pledged Silver">Release Pledged Silver</option>
                  <option value="Re-Pledge Your Silver">Re-Pledge Your Silver</option>
                  <option value="Rent Silver">Rent Silver</option>
                </select>
                {errors.service_required && (
                  <span style={{ color: '#b91c1c', fontSize: '12.5px' }} role="alert">
                    {errors.service_required}
                  </span>
                )}
              </div>

              {status?.type === 'error' && (
                <div
                  role="alert"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    background: '#fef2f2',
                    border: '1px solid #fecaca',
                    color: '#991b1b',
                    marginBottom: '14px',
                    fontSize: '13.5px',
                  }}
                >
                  <AlertCircle size={16} />
                  <span>{status.text}</span>
                </div>
              )}

              <button type="submit" className="btn-primary-dark" disabled={submitting} style={{ width: '100%' }}>
                {submitting ? 'Submitting...' : 'Submit Enquiry'}
              </button>
            </form>
          </div>

          <div style={{ display: 'grid', gap: '18px' }}>
            <div className="info-card">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={18} color="#967014" /> Corporate Office (Malleshwaram)
              </h3>
              <p>
                #280/1, Anniamma Arcade, 2nd Floor, Sampige Road, 18th Cross Rd, Malleshwaram,
                Bengaluru, Karnataka - 560003
              </p>
            </div>

            <div className="info-card">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={18} color="#967014" /> Phone & WhatsApp
              </h3>
              <p>
                <a href="tel:+916366333444" style={{ fontWeight: 700, color: '#131c2b' }}>
                  +91 63663 33444
                </a>
                <br />
                Monday to Saturday: 9:30 AM – 7:00 PM
              </p>
            </div>

            <div className="info-card">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={18} color="#967014" /> Email Support
              </h3>
              <p>
                <a href="mailto:support@sristarsilver.com" style={{ fontWeight: 700, color: '#131c2b' }}>
                  support@sristarsilver.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
