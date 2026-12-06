import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import '../styles/components.css';

const ContactForm = () => {
  const location = useLocation();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    serviceRequired: '',
    budget: '',
    projectDescription: ''
  });

  useEffect(() => {
    const incomingService = location.state?.selectedService;
    const incomingPlan = location.state?.selectedPlan;

    if (incomingService || incomingPlan) {
      setFormData((prev) => ({
        ...prev,
        serviceRequired: incomingService || prev.serviceRequired,
        projectDescription:
          incomingPlan && !prev.projectDescription
            ? `Selected Plan: ${incomingPlan}\n`
            : prev.projectDescription
      }));
    }
  }, [location.state]);

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'phone') {
      const numericValue = value.replace(/\D/g, '').slice(0, 10);
      setFormData((prev) => ({ ...prev, phone: numericValue }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.fullName.trim()) {
      return 'Full Name is required.';
    }

    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/i;
    if (!gmailRegex.test(formData.email.trim())) {
      return 'Please enter a valid @gmail.com email address.';
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      return 'Phone Number must be exactly 10 digits.';
    }

    if (!formData.serviceRequired) {
      return 'Please select a service required.';
    }

    if (!formData.budget) {
      return 'Please select an estimated budget.';
    }

    if (!formData.projectDescription.trim()) {
      return 'Project Description is compulsory. Please describe your requirements.';
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');

    const validationError = validateForm();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setLoading(true);

    try {
      await axiosInstance.post('/contact', {
        ...formData,
        fullName: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        projectDescription: formData.projectDescription.trim()
      });

      setSuccessMessage('Thank you! Your enquiry has been submitted successfully.');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        serviceRequired: '',
        budget: '',
        projectDescription: ''
      });
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Failed to submit enquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rv-cf-wrapper">
      <style>{`
        .rv-cf-wrapper,
        .rv-cf-wrapper * {
          box-sizing: border-box;
        }
        .rv-cf-card {
          background: linear-gradient(180deg, rgba(15, 23, 42, 0.92) 0%, rgba(9, 12, 22, 0.98) 100%);
          border: 1px solid rgba(148, 163, 184, 0.18);
          border-radius: 20px;
          padding: clamp(22px, 3.5vw, 38px);
          max-width: 720px;
          margin: 0 auto;
          box-shadow: 0 20px 44px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(99, 102, 241, 0.08);
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .rv-cf-card:hover {
          border-color: rgba(129, 140, 248, 0.45);
          box-shadow: 0 24px 50px rgba(79, 70, 229, 0.16);
        }
        .rv-cf-title {
          margin: 0 0 8px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(22px, 3vw, 28px);
          font-weight: 800;
          letter-spacing: -0.025em;
          color: #ffffff;
        }
        .rv-cf-sub {
          margin: 0 0 24px;
          font-size: 14px;
          line-height: 1.6;
          color: #94a3b8;
        }
        .rv-cf-alert {
          padding: 12px 15px;
          border-radius: 10px;
          margin-bottom: 20px;
          font-size: 13.5px;
          font-weight: 500;
        }
        .rv-cf-alert.success {
          background: rgba(16, 185, 129, 0.14);
          border: 1px solid rgba(52, 211, 153, 0.4);
          color: #6ee7b7;
        }
        .rv-cf-alert.error {
          background: rgba(239, 68, 68, 0.14);
          border: 1px solid rgba(248, 113, 113, 0.4);
          color: #fca5a5;
        }
        .rv-cf-grid-2 {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
          margin-bottom: 16px;
        }
        @media (min-width: 640px) {
          .rv-cf-grid-2 {
            grid-template-columns: repeat(2, 1fr);
            gap: 18px;
          }
        }
        .rv-cf-group {
          margin-bottom: 16px;
        }
        .rv-cf-group.last {
          margin-bottom: 22px;
        }
        .rv-cf-label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 7px;
          color: #cbd5e1;
        }
        .rv-cf-count {
          color: #a5b4fc;
          font-size: 12px;
          font-weight: 600;
          font-variant-numeric: tabular-nums;
        }
        .rv-cf-input,
        .rv-cf-select,
        .rv-cf-textarea {
          width: 100%;
          padding: 12px 14px;
          background-color: rgba(3, 5, 10, 0.88);
          border: 1px solid rgba(148, 163, 184, 0.22);
          border-radius: 10px;
          color: #f8fafc;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
        }
        .rv-cf-input::placeholder,
        .rv-cf-textarea::placeholder {
          color: #64748b;
        }
        .rv-cf-input:focus,
        .rv-cf-select:focus,
        .rv-cf-textarea:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
          background-color: #050811;
        }
        .rv-cf-select.empty {
          color: #94a3b8;
        }
        .rv-cf-select option {
          background-color: #090d16;
          color: #f8fafc;
        }
        .rv-cf-textarea {
          resize: vertical;
          min-height: 112px;
        }
        .rv-cf-submit {
          width: 100%;
          padding: 13px 20px;
          border-radius: 11px;
          border: none;
          background: linear-gradient(135deg, #4f46e5, #6366f1);
          color: #ffffff;
          font-size: 14.5px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 10px 24px rgba(79, 70, 229, 0.34);
          transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
        }
        .rv-cf-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 14px 28px rgba(99, 102, 241, 0.44);
        }
        .rv-cf-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>

      <form onSubmit={handleSubmit} className="rv-cf-card glass-card" noValidate>
        <h2 className="rv-cf-title">Let&apos;s Build Something Great</h2>
        <p className="rv-cf-sub">
          Fill out the form below and our team will get back to you within 24 hours.
        </p>

        {successMessage && (
          <div className="rv-cf-alert success">{successMessage}</div>
        )}
        {errorMessage && (
          <div className="rv-cf-alert error">{errorMessage}</div>
        )}

        {/* Row 1: Full Name & Email */}
        <div className="rv-cf-grid-2">
          <div>
            <label htmlFor="cf-fullName" className="rv-cf-label">
              Full Name *
            </label>
            <input
              id="cf-fullName"
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="rv-cf-input"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label htmlFor="cf-email" className="rv-cf-label">
              Email (@gmail.com) *
            </label>
            <input
              id="cf-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="rv-cf-input"
              placeholder="example@gmail.com"
            />
          </div>
        </div>

        {/* Row 2: Phone Number & Service Required */}
        <div className="rv-cf-grid-2">
          <div>
            <label htmlFor="cf-phone" className="rv-cf-label">
              Phone Number (10 Digits) *{' '}
              <span className="rv-cf-count">({formData.phone.length}/10)</span>
            </label>
            <input
              id="cf-phone"
              type="tel"
              name="phone"
              inputMode="numeric"
              maxLength={10}
              value={formData.phone}
              onChange={handleChange}
              required
              className="rv-cf-input"
              placeholder="9876543210"
            />
          </div>

          <div>
            <label htmlFor="cf-service" className="rv-cf-label">
              Service Required *
            </label>
            <select
              id="cf-service"
              name="serviceRequired"
              value={formData.serviceRequired}
              onChange={handleChange}
              className={`rv-cf-select ${!formData.serviceRequired ? 'empty' : ''}`}
            >
              <option value="" disabled>
                Select required service
              </option>
              <option value="Website Development">Website Development</option>
              <option value="MERN Stack Development">MERN Stack Development</option>
              <option value="AI Integration">AI Integration</option>
              <option value="Custom Web Applications">Custom Web Applications</option>
            </select>
          </div>
        </div>

        {/* Estimated Budget */}
        <div className="rv-cf-group">
          <label htmlFor="cf-budget" className="rv-cf-label">
            Estimated Budget *
          </label>
          <select
            id="cf-budget"
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            className={`rv-cf-select ${!formData.budget ? 'empty' : ''}`}
          >
            <option value="" disabled>
              Select your estimated budget
            </option>
            <option value="₹2,999 - ₹5,000">₹2,999 - ₹5,000</option>
            <option value="₹5,000 - ₹15,000">₹5,000 - ₹15,000</option>
            <option value="₹15,000+">₹15,000+</option>
          </select>
        </div>

        {/* Project Description */}
        <div className="rv-cf-group last">
          <label htmlFor="cf-description" className="rv-cf-label">
            Project Description *
          </label>
          <textarea
            id="cf-description"
            name="projectDescription"
            value={formData.projectDescription}
            onChange={handleChange}
            required
            rows={4}
            className="rv-cf-textarea"
            placeholder="Describe your project vision and requirements..."
          />
        </div>

        <button
          type="submit"
          className="rv-cf-submit gradient-btn"
          disabled={loading}
        >
          {loading ? 'Submitting Enquiry...' : 'Submit Enquiry →'}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;