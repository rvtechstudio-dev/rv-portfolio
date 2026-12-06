import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import rvLogo from '../assets/rv-logo.png';

const INSTAGRAM_URL = 'https://www.instagram.com/rv_techstudio/';
const LINKEDIN_URL =
  'https://www.linkedin.com/in/rvtechstudio?utm_source=share_via&utm_content=profile&utm_medium=member_android';

const phases = [
  {
    word: 'Dream',
    sub: 'Turning raw ideas into clear digital blueprints.',
  },
  {
    word: 'Develop',
    sub: 'Engineering fast, responsive MERN & AI solutions.',
  },
  {
    word: 'Deliver',
    sub: 'Launching reliable products built for real growth.',
  },
];

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
];

const offerings = [
  { label: 'Website Development', to: '/services' },
  { label: 'MERN Stack Apps', to: '/services' },
  { label: 'AI & Workflow Automation', to: '/services' },
  { label: 'Starter – Pro Packages', to: '/pricing' },
];

function InstagramLogo() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedInLogo() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.76C8 9.76 8.48 9.25 8.48 8.61C8.47 7.96 8 7.46 7.24 7.46C6.48 7.46 6 7.96 6 8.61C6 9.25 6.47 9.76 7.21 9.76H7.23ZM17.88 17.34V13.59C17.88 11.58 16.81 10.65 15.38 10.65C14.23 10.65 13.71 11.28 13.42 11.73V10.67H11.2C11.23 11.28 11.2 17.34 11.2 17.34H13.42V13.62C13.42 13.42 13.43 13.22 13.49 13.08C13.65 12.68 14.02 12.27 14.64 12.27C15.44 12.27 15.66 12.88 15.66 13.77V17.34H17.88Z" />
    </svg>
  );
}

export default function Footer() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % phases.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="rv-footer">
      <style>{`
        .rv-footer,
        .rv-footer * {
          box-sizing: border-box;
        }
        .rv-footer {
          position: relative;
          width: 100%;
          max-width: 100%;
          overflow-x: clip;
          margin: 0;
          background-color: #050811;
          background-image:
            radial-gradient(ellipse 75% 45% at 50% 0%, rgba(99, 102, 241, 0.2), transparent 62%),
            linear-gradient(rgba(148, 163, 184, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.03) 1px, transparent 1px);
          background-size: 100% 100%, 48px 48px, 48px 48px;
          color: #cbd5e1;
          border-top: 1px solid rgba(148, 163, 184, 0.16);
          padding: 56px 16px 26px;
        }
        .rv-footer::before {
          content: "";
          position: absolute;
          top: -1px;
          left: 50%;
          transform: translateX(-50%);
          width: min(640px, 85%);
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(129, 140, 248, 0.9), transparent);
        }
        @media (min-width: 640px) {
          .rv-footer {
            padding: 64px 28px 30px;
          }
        }
        .rv-footer-container {
          max-width: 1180px;
          margin: 0 auto;
          min-width: 0;
        }
        .rv-footer-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 32px;
          padding-bottom: 40px;
          border-bottom: 1px solid rgba(148, 163, 184, 0.14);
        }
        @media (min-width: 640px) {
          .rv-footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (min-width: 1024px) {
          .rv-footer-grid {
            grid-template-columns: 1.5fr 0.85fr 1fr 1.15fr;
            gap: 36px;
            align-items: start;
          }
        }
        .rv-footer-grid > div {
          min-width: 0;
        }
        .rv-footer-brand {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 20px;
          font-weight: 800;
          letter-spacing: -0.025em;
          color: #ffffff;
          margin-bottom: 14px;
        }
        .rv-footer-logo {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          object-fit: cover;
          border: 1.5px solid rgba(129, 140, 248, 0.65);
          box-shadow: 0 0 20px rgba(99, 102, 241, 0.35);
          flex-shrink: 0;
        }
        .rv-footer-accent {
          background: linear-gradient(90deg, #93c5fd, #818cf8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .rv-tagline-main {
          margin: 0 0 12px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 16px;
          font-weight: 700;
          background: linear-gradient(90deg, #ffffff 0%, #c7d2fe 50%, #818cf8 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: rvShimmer 4s linear infinite;
        }
        @keyframes rvShimmer {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        .rv-phase-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 7px;
          margin-bottom: 9px;
        }
        .rv-phase-pill {
          padding: 4px 11px;
          border-radius: 999px;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.04em;
          border: 1px solid rgba(148, 163, 184, 0.2);
          background-color: rgba(15, 23, 42, 0.88);
          color: #94a3b8;
          cursor: pointer;
          transition: all 0.25s ease;
        }
        .rv-phase-pill:hover {
          border-color: rgba(129, 140, 248, 0.5);
          color: #e2e8f0;
        }
        .rv-phase-pill.active {
          border-color: #6366f1;
          background: rgba(99, 102, 241, 0.22);
          color: #c7d2fe;
          box-shadow: 0 0 16px rgba(99, 102, 241, 0.34);
          transform: translateY(-1px);
        }
        .rv-phase-sub {
          margin: 0 0 16px;
          font-size: 13px;
          line-height: 1.55;
          color: #94a3b8;
          min-height: 20px;
        }
        .rv-social-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .rv-social-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 12px;
          border-radius: 10px;
          text-decoration: none;
          font-size: 12.5px;
          font-weight: 600;
          color: #e2e8f0;
          background: rgba(15, 23, 42, 0.9);
          border: 1px solid rgba(148, 163, 184, 0.2);
          transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease, color 0.2s ease;
        }
        .rv-social-btn.ig:hover {
          transform: translateY(-2px);
          border-color: rgba(236, 72, 153, 0.65);
          background: rgba(236, 72, 153, 0.14);
          color: #f9a8d4;
        }
        .rv-social-btn.li:hover {
          transform: translateY(-2px);
          border-color: rgba(129, 140, 248, 0.7);
          background: rgba(99, 102, 241, 0.16);
          color: #c7d2fe;
        }
        .rv-footer-heading {
          margin: 0 0 14px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 15px;
          font-weight: 700;
          color: #ffffff;
        }
        .rv-link-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }
        .rv-link-list a {
          text-decoration: none;
          font-size: 13.5px;
          color: #94a3b8;
          transition: color 0.2s ease, transform 0.2s ease;
          display: inline-block;
        }
        .rv-link-list a:hover {
          color: #e0e7ff;
          transform: translateX(3px);
        }
        .rv-contact-card {
          background: linear-gradient(165deg, rgba(17, 24, 46, 0.9) 0%, rgba(9, 13, 26, 0.97) 100%);
          border: 1px solid rgba(148, 163, 184, 0.16);
          border-radius: 16px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 11px;
          font-size: 13.5px;
          min-width: 0;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
        }
        .rv-contact-item {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #cbd5e1;
          overflow-wrap: anywhere;
          min-width: 0;
        }
        .rv-contact-item a {
          color: #cbd5e1;
          text-decoration: none;
          transition: color 0.2s ease;
          overflow-wrap: anywhere;
        }
        .rv-contact-item a:hover {
          color: #a5b4fc;
        }
        .rv-footer-cta {
          margin-top: 4px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 10px 14px;
          border-radius: 10px;
          text-decoration: none;
          font-size: 12.5px;
          font-weight: 700;
          color: #ffffff;
          background: linear-gradient(135deg, #4f46e5, #6366f1);
          box-shadow: 0 8px 20px -6px rgba(79, 70, 229, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.18);
          transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease;
        }
        .rv-footer-cta:hover {
          filter: brightness(1.07);
          transform: translateY(-2px);
          box-shadow: 0 12px 24px -6px rgba(99, 102, 241, 0.55);
        }
        .rv-footer-bottom {
          padding-top: 22px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          font-size: 12.5px;
          color: #64748b;
        }
      `}</style>

      <div className="rv-footer-container">
        <div className="rv-footer-grid">
          {/* Brand + Dynamic Tagline */}
          <div>
            <div className="rv-footer-brand">
              <img src={rvLogo} alt="RV Tech Studio Logo" className="rv-footer-logo" />
              <span>
                RV <span className="rv-footer-accent">Tech Studio</span>
              </span>
            </div>

            <p className="rv-tagline-main">Building Ideas Into Digital Reality.</p>

            <div className="rv-phase-row">
              {phases.map((item, idx) => (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`rv-phase-pill ${activeIndex === idx ? 'active' : ''}`}
                >
                  ✦ {item.word}
                </button>
              ))}
            </div>

            <p className="rv-phase-sub">{phases[activeIndex].sub}</p>

            <div className="rv-social-row">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="rv-social-btn ig"
              >
                <InstagramLogo />
                <span>@rv_techstudio</span>
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="rv-social-btn li"
              >
                <LinkedInLogo />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="rv-footer-heading">Navigation</h3>
            <ul className="rv-link-list">
              {quickLinks.map((lnk) => (
                <li key={lnk.to}>
                  <Link to={lnk.to}>{lnk.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* What We Build */}
          <div>
            <h3 className="rv-footer-heading">What We Build</h3>
            <ul className="rv-link-list">
              {offerings.map((off) => (
                <li key={off.label}>
                  <Link to={off.to}>{off.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Card */}
          <div>
            <h3 className="rv-footer-heading">Contact Info</h3>
            <div className="rv-contact-card">
              <div className="rv-contact-item">
                <span>📍</span>
                <span>Maharashtra, India</span>
              </div>
              <div className="rv-contact-item">
                <span>📞</span>
                <a href="tel:+917045564148">+91 7045564148</a>
              </div>
              <div className="rv-contact-item">
                <span>✉️</span>
                <a href="mailto:rvtechstudio.in@gmail.com">rvtechstudio.in@gmail.com</a>
              </div>
              <Link to="/contact" className="rv-footer-cta">
                Start a Project →
              </Link>
            </div>
          </div>
        </div>

        <div className="rv-footer-bottom">
          <span>© {new Date().getFullYear()} RV Tech Studio. All rights reserved.</span>
          <span>Dream • Develop • Deliver</span>
        </div>
      </div>
    </footer>
  );
}