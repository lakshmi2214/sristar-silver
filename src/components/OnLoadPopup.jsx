import { useState } from 'react';
import { X } from 'lucide-react';
import { companyInfo } from '../data/company';
import './OnLoadPopup.css';

const initialForm = { full_name: '', phone_number: '', service_required: '' };

export default function OnLoadPopup() {
  const [open, setOpen] = useState(true);
  const [formData, setFormData] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage('');

    try {
      const backendHost = import.meta.env.VITE_BACKEND_HOST || '';
      const response = await fetch(`${backendHost}/purity/v1/leads/contactus/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Submission failed');
      setMessage('Thank you. Our team will get back to you shortly.');
      setFormData(initialForm);
    } catch {
      setMessage('We could not send your enquiry right now. Please call us at ' + companyInfo.phoneDisplay + '.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="enquiry-popup" role="presentation">
      <div className="enquiry-popup__backdrop" />
      <section className="enquiry-popup__panel" role="dialog" aria-modal="true" aria-labelledby="enquiry-popup-title">
        <button className="enquiry-popup__close" type="button" aria-label="Close enquiry form" onClick={() => setOpen(false)}>
          <X size={20} />
        </button>
        <span className="enquiry-popup__eyebrow">SriStar Silver</span>
        <h2 id="enquiry-popup-title">Enquire Now</h2>
        <p>Leave your details and our team will contact you.</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="popup-full-name">Your Name</label>
          <input id="popup-full-name" name="full_name" type="text" autoComplete="name" required value={formData.full_name} onChange={handleChange} />

          <label htmlFor="popup-phone">Phone Number</label>
          <input id="popup-phone" name="phone_number" type="tel" inputMode="tel" autoComplete="tel" pattern="[+0-9() -]{7,20}" required value={formData.phone_number} onChange={handleChange} />

          <label htmlFor="popup-service">Select Service</label>
          <select id="popup-service" name="service_required" required value={formData.service_required} onChange={handleChange}>
            <option value="">Choose here</option>
            <option value="Sell Silver">Sell Silver</option>
            <option value="Release Pledged Silver">Release Pledged Silver</option>
            <option value="Re-Pledge Silver">Re-Pledge Silver</option>
            <option value="Rent Silver">Rent Silver</option>
          </select>

          <button className="enquiry-popup__submit" type="submit" disabled={submitting}>
            {submitting ? 'Submitting…' : 'Submit Enquiry'}
          </button>
          {message && <p className="enquiry-popup__message" role="status">{message}</p>}
        </form>
      </section>
    </div>
  );
}
