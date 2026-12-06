import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const SERVICE_OPTIONS = [
  'Website Development',
  'MERN Stack Development',
  'AI Integration',
  'Custom Web Application',
];

const BUDGET_OPTIONS = [
  '₹2,999 – ₹4,999',
  '₹5,999 – ₹11,999',
  '₹12,999 – ₹24,999+',
];

const INSTAGRAM_URL = 'https://www.instagram.com/rv_techstudio/';
const LINKEDIN_URL =
  'https://www.linkedin.com/in/rvtechstudio?utm_source=share_via&utm_content=profile&utm_medium=member_android';

const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

function getInitialFormState(selectedPlan) {
  const matchedBudget =
    BUDGET_OPTIONS.find((b) => selectedPlan && selectedPlan.includes(b)) || '';

  return {
    fullName: '',
    email: '',
    phone: '',
    service: '',
    budget: matchedBudget,
    projectDescription: selectedPlan ? `Interested in package: ${selectedPlan}` : '',
  };
}

export default function Contact() {
  const location = useLocation();
  const selectedPlan = location.state?.selectedPlan || '';

  const [formData, setFormData] = useState(() => getInitialFormState(selectedPlan));
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    if (selectedPlan) {
      const matchedBudget =
        BUDGET_OPTIONS.find((b) => selectedPlan.includes(b)) || '';
      setFormData((prev) => ({
        ...prev,
        budget: matchedBudget || prev.budget,
        projectDescription:
          prev.projectDescription && prev.projectDescription.includes(selectedPlan)
            ? prev.projectDescription
            : `Interested in package: ${selectedPlan}`,
      }));
    }
  }, [selectedPlan]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'fullName') {
      const cleaned = value.replace(/[^A-Za-z\s.'-]/g, '');
      setFormData((prev) => ({ ...prev, fullName: cleaned }));
      setErrors((prev) => ({ ...prev, fullName: undefined }));
      return;
    }

    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
      setFormData((prev) => ({ ...prev, phone: digitsOnly }));
      setErrors((prev) => ({ ...prev, phone: undefined }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSelectChip = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field] === value ? '' : value,
    }));
  };

  const handleCopy = async (label, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedName = formData.fullName.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedDesc = formData.projectDescription.trim();

    if (!trimmedName) {
      nextErrors.fullName = 'Full name is required.';
    } else if (!/^[A-Za-z\s.'-]+$/.test(trimmedName)) {
      nextErrors.fullName = 'Please enter letters only (no numbers or symbols).';
    } else if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter at least 2 characters.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!trimmedPhone) {
      nextErrors.phone = 'Phone / WhatsApp number is required.';
    } else if (!/^\d{10}$/.test(trimmedPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    if (!trimmedDesc) {
      nextErrors.projectDescription = 'Please briefly describe your project requirements.';
    } else if (trimmedDesc.length < 10) {
      nextErrors.projectDescription = 'Please share a bit more detail (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        service: formData.service || 'Not specified',
        budget: formData.budget || 'Not specified',
        projectDescription: formData.projectDescription.trim(),
      };

      const res = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatusMessage({
          type: 'error',
          text: data.message || 'Could not submit enquiry. Please try again.',
        });
        return;
      }

      setStatusMessage({
        type: 'success',
        text: 'Thank you! Your project enquiry has been received. We will contact you shortly.',
      });
      setFormData(getInitialFormState(''));
      setErrors({});
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Network error while sending enquiry. Please check your connection and try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="rv-contact-page">
      <style>{`
        .rv-contact-page,
        .rv-contact-page * {
          box-sizing: border-box;
        }
        .rv-contact-page {
          flex: 1 0 auto;
          width: 100%;
          max-width: 100%;
          overflow-x: clip;
          background-color: #050811;
          background-image:
            radial-gradient(ellipse 80% 45% at 50% -8%, rgba(99, 102, 241, 0.22), transparent 65%),
            linear-gradient(rgba(148, 163, 184, 0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.035) 1px, transparent 1px);
          background-size: 100% 100%, 48px 48px, 48px 48px;
          color: #f8fafc;
          padding: clamp(56px, 7vw, 88px) clamp(16px, 3vw, 28px);
        }
        .rv-contact-container {
          width: 100%;
          max-width: 1160px;
          margin: 0 auto;
          min-width: 0;
        }
        .rv-contact-header {
          text-align: center;
          margin-bottom: clamp(38px, 5vw, 56px);
          min-width: 0;
        }
        .rv-contact-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #c7d2fe;
          margin-bottom: 14px;
        }
        .rv-contact-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: #818cf8;
        }
        .rv-contact-header h1 {
          margin: 0 0 12px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(32px, 4.5vw, 48px);
          font-weight: 800;
          line-height: 1.12;
          letter-spacing: -0.03em;
          color: #ffffff;
          overflow-wrap: anywhere;
        }
        .rv-contact-header p {
          margin: 0 auto;
          max-width: 600px;
          color: #94a3b8;
          font-size: clamp(14.5px, 1.7vw, 16px);
          line-height: 1.68;
          overflow-wrap: anywhere;
        }
        .rv-contact-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 24px;
          width: 100%;
          align-items: start;
        }
        @media (min-width: 900px) {
          .rv-contact-grid {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
            gap: 28px;
          }
        }
        .rv-info-stack {
          display: flex;
          flex-direction: column;
          gap: 16px;
          min-width: 0;
        }
        .rv-info-card {
          width: 100%;
          min-width: 0;
          background: linear-gradient(165deg, rgba(17, 24, 46, 0.88) 0%, rgba(9, 13, 26, 0.96) 100%);
          border: 1px solid rgba(148, 163, 184, 0.15);
          border-radius: 16px;
          padding: 18px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          box-shadow: 0 14px 32px -14px rgba(0, 0, 0, 0.65);
          transition: border-color 0.22s ease, transform 0.22s ease;
        }
        .rv-info-card:hover {
          border-color: rgba(129, 140, 248, 0.42);
        }
        .rv-info-left {
          display: flex;
          align-items: center;
          gap: 14px;
          min-width: 0;
          flex: 1 1 auto;
        }
        .rv-info-icon {
          width: 40px;
          height: 40px;
          border-radius: 11px;
          display: grid;
          place-items: center;
          background: rgba(99, 102, 241, 0.14);
          border: 1px solid rgba(129, 140, 248, 0.26);
          font-size: 17px;
          flex-shrink: 0;
        }
        .rv-info-text {
          min-width: 0;
        }
        .rv-info-label {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #94a3b8;
          margin-bottom: 3px;
        }
        .rv-info-value {
          font-size: 14px;
          font-weight: 600;
          color: #ffffff;
          overflow-wrap: anywhere;
        }
        .rv-copy-btn {
          padding: 6px 12px;
          border-radius: 8px;
          border: 1px solid rgba(148, 163, 184, 0.24);
          background: rgba(15, 23, 42, 0.85);
          color: #e2e8f0;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          flex-shrink: 0;
          white-space: nowrap;
          transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }
        .rv-copy-btn:hover {
          background: rgba(99, 102, 241, 0.2);
          border-color: #818cf8;
          color: #ffffff;
        }
        .rv-social-card {
          background: linear-gradient(165deg, rgba(17, 24, 46, 0.88) 0%, rgba(9, 13, 26, 0.96) 100%);
          border: 1px solid rgba(148, 163, 184, 0.15);
          border-radius: 16px;
          padding: 18px 20px;
          box-shadow: 0 14px 32px -14px rgba(0, 0, 0, 0.65);
        }
        .rv-social-links {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 10px;
        }
        .rv-social-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 13px;
          border-radius: 9px;
          background: rgba(15, 23, 42, 0.85);
          border: 1px solid rgba(148, 163, 184, 0.22);
          color: #e2e8f0;
          text-decoration: none;
          font-size: 12.5px;
          font-weight: 600;
          transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }
        .rv-social-link:hover {
          border-color: #818cf8;
          color: #ffffff;
          transform: translateY(-1px);
        }
        .rv-form-card {
          width: 100%;
          min-width: 0;
          background: linear-gradient(165deg, rgba(17, 24, 46, 0.9) 0%, rgba(9, 13, 26, 0.97) 100%);
          border: 1px solid rgba(148, 163, 184, 0.16);
          border-radius: 18px;
          padding: clamp(22px, 3vw, 32px);
          box-shadow: 0 18px 40px -14px rgba(0, 0, 0, 0.72);
        }
        .rv-form-title {
          margin: 0 0 6px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(20px, 2.3vw, 24px);
          font-weight: 700;
          color: #ffffff;
        }
        .rv-form-sub {
          margin: 0 0 22px;
          font-size: 13.5px;
          line-height: 1.55;
          color: #94a3b8;
        }
        .rv-form-row-2 {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 16px;
        }
        @media (min-width: 600px) {
          .rv-form-row-2 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        .rv-field {
          margin-bottom: 16px;
          min-width: 0;
        }
        .rv-label {
          display: block;
          font-size: 12.5px;
          font-weight: 600;
          color: #e2e8f0;
          margin-bottom: 7px;
        }
        .rv-input,
        .rv-textarea {
          width: 100%;
          max-width: 100%;
          min-width: 0;
          border-radius: 10px;
          border: 1px solid rgba(148, 163, 184, 0.22);
          background: rgba(7, 11, 22, 0.85);
          color: #f8fafc;
          font-family: inherit;
          font-size: 14px;
          padding: 11px 13px;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .rv-input:focus,
        .rv-textarea:focus {
          border-color: #818cf8;
          box-shadow: 0 0 0 3px rgba(129, 140, 248, 0.16);
        }
        .rv-textarea {
          min-height: 115px;
          resize: vertical;
        }
        .rv-error-text {
          margin-top: 6px;
          font-size: 12px;
          color: #fda4af;
        }
        .rv-chip-group {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .rv-chip {
          padding: 8px 13px;
          border-radius: 9px;
          border: 1px solid rgba(148, 163, 184, 0.22);
          background: rgba(15, 23, 42, 0.8);
          color: #cbd5e1;
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .rv-chip:hover {
          border-color: rgba(129, 140, 248, 0.5);
          color: #ffffff;
        }
        .rv-chip.active {
          border-color: #818cf8;
          background: rgba(99, 102, 241, 0.22);
          color: #ffffff;
          box-shadow: 0 0 0 1px rgba(129, 140, 248, 0.35);
        }
        .rv-submit-btn {
          width: 100%;
          padding: 13px 20px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(135deg, #4f46e5, #6366f1);
          color: #ffffff;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 10px 24px -6px rgba(79, 70, 229, 0.45);
          transition: transform 0.2s ease, filter 0.2s ease, opacity 0.2s ease;
        }
        .rv-submit-btn:hover:not(:disabled) {
          filter: brightness(1.06);
          transform: translateY(-2px);
        }
        .rv-submit-btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }
        .rv-status-box {
          margin-bottom: 18px;
          padding: 12px 14px;
          border-radius: 10px;
          font-size: 13.5px;
          line-height: 1.5;
        }
        .rv-status-box.success {
          background: rgba(16, 185, 129, 0.14);
          border: 1px solid rgba(52, 211, 153, 0.4);
          color: #a7f3d0;
        }
        .rv-status-box.error {
          background: rgba(244, 63, 94, 0.14);
          border: 1px solid rgba(251, 113, 133, 0.4);
          color: #fecdd3;
        }
      `}</style>

      <div className="rv-contact-container">
        <div className="rv-contact-header">
          <div className="rv-contact-eyebrow">
            <span className="rv-contact-dot" />
            <span>Start a Conversation</span>
          </div>
          <h1>Get In Touch</h1>
          <p>
            Have a project in mind? Reach out directly or fill out the form below and we&apos;ll
            get back to you with a clear plan.
          </p>
        </div>

        <div className="rv-contact-grid">
          <div className="rv-info-stack">
            <div className="rv-info-card">
              <div className="rv-info-left">
                <div className="rv-info-icon">📍</div>
                <div className="rv-info-text">
                  <div className="rv-info-label">Location</div>
                  <div className="rv-info-value">Maharashtra, India</div>
                </div>
              </div>
            </div>

            <div className="rv-info-card">
              <div className="rv-info-left">
                <div className="rv-info-icon">📞</div>
                <div className="rv-info-text">
                  <div className="rv-info-label">Phone</div>
                  <div className="rv-info-value">+91 7045564148</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('phone', '+91 7045564148')}
                className="rv-copy-btn"
              >
                {copiedField === 'phone' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="rv-info-card">
              <div className="rv-info-left">
                <div className="rv-info-icon">✉️</div>
                <div className="rv-info-text">
                  <div className="rv-info-label">Email</div>
                  <div className="rv-info-value">rvtechstudio.in@gmail.com</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('email', 'rvtechstudio.in@gmail.com')}
                className="rv-copy-btn"
              >
                {copiedField === 'email' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="rv-social-card">
              <div className="rv-info-label">Socials</div>
              <div className="rv-social-links">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="rv-social-link"
                >
                  <span>Instagram (@rv_techstudio)</span>
                  <span>↗</span>
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="rv-social-link"
                >
                  <span>LinkedIn (RV Tech Studio)</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>

          <div className="rv-form-card">
            <h2 className="rv-form-title">Send a Project Enquiry</h2>
            <p className="rv-form-sub">
              Pick a service and budget range below or describe what you want to build.
            </p>

            {statusMessage && (
              <div className={`rv-status-box ${statusMessage.type}`}>
                {statusMessage.text}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="rv-form-row-2">
                <div className="rv-field">
                  <label htmlFor="fullName" className="rv-label">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Enter your name (letters only)"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="rv-input"
                  />
                  {errors.fullName && <div className="rv-error-text">{errors.fullName}</div>}
                </div>

                <div className="rv-field">
                  <label htmlFor="email" className="rv-label">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="rv-input"
                  />
                  {errors.email && <div className="rv-error-text">{errors.email}</div>}
                </div>
              </div>

              <div className="rv-field">
                <label htmlFor="phone" className="rv-label">
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="rv-input"
                />
                {errors.phone && <div className="rv-error-text">{errors.phone}</div>}
              </div>

              <div className="rv-field">
                <span className="rv-label">Service Required</span>
                <div className="rv-chip-group">
                  {SERVICE_OPTIONS.map((srv) => (
                    <button
                      key={srv}
                      type="button"
                      onClick={() => handleSelectChip('service', srv)}
                      className={`rv-chip ${formData.service === srv ? 'active' : ''}`}
                    >
                      {srv}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rv-field">
                <span className="rv-label">Estimated Budget</span>
                <div className="rv-chip-group">
                  {BUDGET_OPTIONS.map((bdg) => (
                    <button
                      key={bdg}
                      type="button"
                      onClick={() => handleSelectChip('budget', bdg)}
                      className={`rv-chip ${formData.budget === bdg ? 'active' : ''}`}
                    >
                      {bdg}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rv-field">
                <label htmlFor="projectDescription" className="rv-label">
                  Project Details *
                </label>
                <textarea
                  id="projectDescription"
                  name="projectDescription"
                  placeholder="Tell us about your website, app, features, or automation goals..."
                  value={formData.projectDescription}
                  onChange={handleChange}
                  className="rv-textarea"
                />
                {errors.projectDescription && (
                  <div className="rv-error-text">{errors.projectDescription}</div>
                )}
              </div>

              <button type="submit" disabled={isSubmitting} className="rv-submit-btn">
                {isSubmitting ? 'Sending Enquiry...' : 'Submit Enquiry →'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}