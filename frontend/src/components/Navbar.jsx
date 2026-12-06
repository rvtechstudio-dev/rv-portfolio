import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import rvLogo from '../assets/rv-logo.png';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="rv-navbar">
      <style>{`
        .rv-navbar,
        .rv-navbar * {
          box-sizing: border-box;
        }
        .rv-navbar {
          background-color: rgba(5, 8, 17, 0.86);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          color: #f8fafc;
          border-bottom: 1px solid rgba(148, 163, 184, 0.16);
          position: sticky;
          top: 0;
          z-index: 50;
          width: 100%;
          max-width: 100%;
          box-shadow: 0 10px 30px -15px rgba(0, 0, 0, 0.75);
        }
        .rv-nav-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          min-width: 0;
        }
        @media (min-width: 640px) {
          .rv-nav-inner {
            padding: 12px 28px;
          }
        }
        .rv-brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-weight: 800;
          font-size: 18px;
          letter-spacing: -0.025em;
          color: #ffffff;
          min-width: 0;
          transition: color 0.2s ease;
        }
        .rv-brand:hover {
          color: #e0e7ff;
        }
        .rv-brand-logo {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          object-fit: cover;
          border: 1.5px solid rgba(129, 140, 248, 0.68);
          box-shadow: 0 0 16px rgba(99, 102, 241, 0.35);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          flex-shrink: 0;
        }
        .rv-brand:hover .rv-brand-logo {
          transform: scale(1.05);
          box-shadow: 0 0 20px rgba(129, 140, 248, 0.55);
        }
        .rv-brand-accent {
          background: linear-gradient(90deg, #93c5fd 0%, #818cf8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* 3-Line Hamburger Button (Mobile Only) */
        .rv-hamburger {
          display: inline-flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 5px;
          width: 40px;
          height: 38px;
          border-radius: 10px;
          border: 1px solid rgba(148, 163, 184, 0.22);
          background-color: rgba(15, 23, 42, 0.9);
          cursor: pointer;
          padding: 0;
          flex-shrink: 0;
          transition: border-color 0.2s ease, background-color 0.2s ease;
        }
        .rv-hamburger:hover {
          border-color: #818cf8;
          background-color: rgba(99, 102, 241, 0.18);
        }
        .rv-hamburger-line {
          width: 20px;
          height: 2px;
          background-color: #f8fafc;
          border-radius: 2px;
          transition: transform 0.25s ease, opacity 0.25s ease, background-color 0.2s ease;
        }
        .rv-hamburger:hover .rv-hamburger-line {
          background-color: #c7d2fe;
        }
        .rv-hamburger.open .rv-hamburger-line:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
        }
        .rv-hamburger.open .rv-hamburger-line:nth-child(2) {
          opacity: 0;
        }
        .rv-hamburger.open .rv-hamburger-line:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
        }

        /* Desktop Links & Actions */
        .rv-nav-desktop-links {
          display: none;
          align-items: center;
          gap: 6px;
        }
        .rv-nav-desktop-actions {
          display: none;
          align-items: center;
          gap: 10px;
        }

        @media (min-width: 768px) {
          .rv-hamburger {
            display: none;
          }
          .rv-nav-desktop-links {
            display: flex;
          }
          .rv-nav-desktop-actions {
            display: flex;
          }
          .rv-mobile-drawer {
            display: none !important;
          }
        }

        .rv-nav-link {
          position: relative;
          text-decoration: none;
          font-size: 13.5px;
          font-weight: 500;
          color: #94a3b8;
          padding: 7px 12px;
          border-radius: 9px;
          white-space: nowrap;
          transition: color 0.2s ease, background-color 0.2s ease;
        }
        .rv-nav-link:hover {
          color: #f8fafc;
          background-color: rgba(148, 163, 184, 0.09);
        }
        .rv-nav-link.active {
          color: #ffffff;
          font-weight: 600;
          background-color: rgba(99, 102, 241, 0.18);
        }
        .rv-nav-link.active::after {
          content: "";
          position: absolute;
          left: 12px;
          right: 12px;
          bottom: 2px;
          height: 2px;
          border-radius: 999px;
          background: linear-gradient(90deg, #93c5fd, #818cf8);
        }

        /* Mobile Dropdown Drawer */
        .rv-mobile-drawer {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding: 12px 16px 18px;
          background-color: rgba(5, 8, 17, 0.98);
          border-top: 1px solid rgba(148, 163, 184, 0.14);
        }
        .rv-mobile-link {
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          color: #cbd5e1;
          padding: 10px 12px;
          border-radius: 9px;
          transition: background-color 0.2s ease, color 0.2s ease;
        }
        .rv-mobile-link:hover,
        .rv-mobile-link.active {
          background-color: rgba(99, 102, 241, 0.18);
          color: #ffffff;
          font-weight: 600;
        }
        .rv-mobile-actions {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 8px;
          padding-top: 12px;
          border-top: 1px solid rgba(148, 163, 184, 0.14);
        }

        /* Primary Button */
        .rv-nav-btn-primary {
          padding: 9px 17px;
          border-radius: 10px;
          text-decoration: none;
          font-size: 13px;
          font-weight: 600;
          text-align: center;
          white-space: nowrap;
          background: linear-gradient(135deg, #4f46e5, #6366f1);
          color: #ffffff;
          box-shadow: 0 8px 20px -6px rgba(79, 70, 229, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.18);
          transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease;
        }
        .rv-nav-btn-primary:hover {
          filter: brightness(1.07);
          transform: translateY(-1.5px);
          box-shadow: 0 12px 24px -6px rgba(99, 102, 241, 0.56);
        }
      `}</style>

      <div className="rv-nav-inner">
        <Link to="/" className="rv-brand" onClick={closeMenu}>
          <img src={rvLogo} alt="RV Tech Studio Logo" className="rv-brand-logo" />
          <span>
            RV <span className="rv-brand-accent">Tech Studio</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="rv-nav-desktop-links">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `rv-nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="rv-nav-desktop-actions">
          <Link to="/contact" className="rv-nav-btn-primary">
            Get Started
          </Link>
        </div>

        {/* 3-Line Toggle Button for Small Screens */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`rv-hamburger ${menuOpen ? 'open' : ''}`}
        >
          <span className="rv-hamburger-line" />
          <span className="rv-hamburger-line" />
          <span className="rv-hamburger-line" />
        </button>
      </div>

      {/* Collapsible Mobile Menu */}
      {menuOpen && (
        <div className="rv-mobile-drawer">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={closeMenu}
              className={({ isActive }) => `rv-mobile-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}

          <div className="rv-mobile-actions">
            <Link to="/contact" onClick={closeMenu} className="rv-nav-btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}