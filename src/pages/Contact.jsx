import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  Navigation,
} from 'lucide-react';
import { companyInfo } from '../data/company';
import { branchesData } from '../data/branches';
import PageHero from '../components/PageHero';
import FaqAccordion from '../components/FaqAccordion';
import './Contact.css';

const initialForm = {
  fullName: '',
  phone: '',
  branch: branchesData[0].city + ' — ' + branchesData[0].area,
  category: 'Silver Jewellery',
  approxWeight: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    window.open(whatsappPrefill, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const whatsappPrefill = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(
    `Hello SriStar Silver, my name is ${formData.fullName || 'a customer'}. I would like to enquire about selling ${formData.category} (${
      formData.approxWeight ? `${formData.approxWeight}g` : 'weight to be checked'
    }) at ${formData.branch}. ${formData.message}`
  )}`;

  return (
    <div className="contact-page">
      <PageHero
        breadcrumb="Contact Us"
        eyebrow="Valuation & Support Desk"
        title="Connect with SriStar Silver"
        subtitle="Call our central helpline, message us on WhatsApp, or book a branch appointment for live XRF silver evaluation."
      >
        <a href={companyInfo.phoneHref} className="btn btn--silver">
          <Phone size={17} aria-hidden="true" />
          <span>Call {companyInfo.phoneDisplay}</span>
        </a>
        <a
          href={companyInfo.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--whatsapp"
        >
          <MessageCircle size={17} aria-hidden="true" />
          <span>Chat on WhatsApp</span>
        </a>
      </PageHero>

      <section className="section">
        <div className="container contact-grid">
          {/* Left: Direct Contact Info */}
          <div className="contact-info">
            <span className="eyebrow">Reach Us Directly</span>
            <h2 className="section__title">Head Office &amp; Central Desk</h2>
            <p className="contact-info__lead">
              Speak directly with our silver appraisal support team for today’s counter rates,
              branch directions, or estate/trustee silver enquiries.
            </p>

            <div className="contact-cards">
              <div className="contact-card">
                <Phone size={20} aria-hidden="true" />
                <div>
                  <strong>Phone &amp; WhatsApp Helpline</strong>
                  <a href={companyInfo.phoneHref}>{companyInfo.phoneDisplay}</a>
                </div>
              </div>

              <div className="contact-card">
                <Mail size={20} aria-hidden="true" />
                <div>
                  <strong>Email Support</strong>
                  <a href={companyInfo.emailHref}>{companyInfo.email}</a>
                </div>
              </div>

              <div className="contact-card">
                <Clock size={20} aria-hidden="true" />
                <div>
                  <strong>Business Hours</strong>
                  <span>
                    {companyInfo.hours.weekdays}
                    <br />
                    {companyInfo.hours.sunday}
                  </span>
                </div>
              </div>

              <div className="contact-card">
                <MapPin size={20} aria-hidden="true" />
                <div>
                  <strong>{companyInfo.headOffice.title}</strong>
                  <span>{companyInfo.headOffice.address}</span>
                  <a
                    href={companyInfo.headOffice.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-card__map"
                  >
                    <Navigation size={14} aria-hidden="true" />
                    <span>Open in Google Maps</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            {submitted ? (
              <div className="form-success" role="status">
                <div className="form-success__icon" aria-hidden="true">
                  <CheckCircle2 size={32} />
                </div>
                <h3>Enquiry Recorded</h3>
                <p>
                  Thank you, <strong>{formData.fullName}</strong>. Your visit preference for{' '}
                  <strong>{formData.branch}</strong> ({formData.category}) is ready. For immediate
                  confirmation or today’s live branch rate, send this directly on WhatsApp or call{' '}
                  {companyInfo.phoneDisplay}.
                </p>
                <div className="form-success__actions">
                  <a
                    href={whatsappPrefill}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--whatsapp"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>Send Details via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn--outline-dark"
                    onClick={() => {
                      setFormData(initialForm);
                      setSubmitted(false);
                    }}
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__head">
                  <h3>Book a Branch Evaluation / Callback</h3>
                  <p>No backend needed — preview your booking or launch straight into WhatsApp.</p>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="fullName">Full Name *</label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your name"
                    />
                    {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone / WhatsApp Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 98765 43210"
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="branch">Preferred Branch</label>
                    <select
                      id="branch"
                      name="branch"
                      value={formData.branch}
                      onChange={handleChange}
                    >
                      {branchesData.map((b) => {
                        const label = `${b.city} — ${b.area}`;
                        return (
                          <option key={b.id} value={label}>
                            {label}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="category">Silver Category</label>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                    >
                      <option value="Silver Jewellery">Silver Jewellery</option>
                      <option value="Silver Coins & Bars">Silver Coins &amp; Bars</option>
                      <option value="Silver Utensils & Pooja Items">
                        Silver Utensils &amp; Pooja Items
                      </option>
                      <option value="Scrap Silver">Scrap Silver</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="approxWeight">Approximate Weight (Grams — Optional)</label>
                  <input
                    id="approxWeight"
                    name="approxWeight"
                    type="number"
                    min="0"
                    value={formData.approxWeight}
                    onChange={handleChange}
                    placeholder="e.g. 250"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Notes or Questions (Optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Preferred visit time, item description, or callback request..."
                  />
                </div>

                <div className="contact-form__actions">
                  <button type="submit" className="btn btn--dark">
                    <Send size={16} aria-hidden="true" />
                    <span>Request Callback / Visit</span>
                  </button>
                  <a
                    href={whatsappPrefill}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--whatsapp"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="section section--alabaster">
        <div className="container contact-faq">
          <div className="section__header section__header--center">
            <span className="eyebrow">Quick Answers</span>
            <h2 className="section__title">Before You Visit Our Counter</h2>
          </div>
          <FaqAccordion items={companyInfo.faqs} />
        </div>
      </section>
    </div>
  );
}
