import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const PRICING_PLANS = [
  {
    id: 'starter-portfolio',
    name: 'Starter',
    badge: 'Portfolio / Basic',
    price: '₹2,999 – ₹4,999',
    subtitle: 'Personal portfolios, single-page landing pages, and basic business presence.',
    features: [
      '1–3 responsive pages',
      'Contact / enquiry form',
      'WhatsApp & social links',
      '3–5 days delivery',
    ],
    ctaLabel: 'Choose Plan →',
  },
  {
    id: 'growth-medium',
    name: 'Growth',
    badge: 'Popular • Medium Site',
    price: '₹5,999 – ₹11,999',
    subtitle: 'Multi-page business sites, coaching/gym/service sites with dynamic sections.',
    features: [
      '5–8 custom pages',
      'Enquiry & email alerts',
      'SEO-ready structure',
      '7–10 days delivery',
    ],
    ctaLabel: 'Choose Plan →',
  },
  {
    id: 'pro-fullstack',
    name: 'Pro / Full-Stack',
    badge: 'Full-Stack Web App',
    price: '₹12,999 – ₹24,999+',
    subtitle: 'Custom dashboards, database, authentication, APIs, booking/automation.',
    features: [
      'Custom frontend + backend & database',
      'Admin dashboard',
      'API / payment / automation setup',
      'Priority support',
    ],
    ctaLabel: 'Choose Plan →',
  },
];

export default function Pricing() {
  const [activeCardId, setActiveCardId] = useState(null);

  return (
    <section className="rv-pricing-page">
      <style>{`
        .rv-pricing-page,
        .rv-pricing-page * {
          box-sizing: border-box;
        }
        .rv-pricing-page {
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
        .rv-pricing-container {
          width: 100%;
          max-width: 1160px;
          margin: 0 auto;
          min-width: 0;
        }
        .rv-pricing-header {
          text-align: center;
          margin-bottom: clamp(38px, 5vw, 56px);
          min-width: 0;
        }
        .rv-pricing-eyebrow {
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
        .rv-pricing-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: #818cf8;
        }
        .rv-pricing-header h1 {
          margin: 0 0 12px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(32px, 4.5vw, 48px);
          font-weight: 800;
          line-height: 1.12;
          letter-spacing: -0.03em;
          color: #ffffff;
          overflow-wrap: anywhere;
        }
        .rv-pricing-header p {
          margin: 0 auto;
          max-width: 580px;
          color: #94a3b8;
          font-size: clamp(14.5px, 1.7vw, 16px);
          line-height: 1.68;
          overflow-wrap: anywhere;
        }
        .rv-pricing-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 20px;
          width: 100%;
          align-items: stretch;
        }
        @media (min-width: 680px) {
          .rv-pricing-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 22px;
          }
        }
        @media (min-width: 1024px) {
          .rv-pricing-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 24px;
          }
        }
        .rv-pricing-card {
          width: 100%;
          min-width: 0;
          max-width: 100%;
          background: linear-gradient(165deg, rgba(17, 24, 46, 0.88) 0%, rgba(9, 13, 26, 0.96) 100%);
          border: 1px solid rgba(148, 163, 184, 0.15);
          border-radius: 18px;
          padding: clamp(22px, 2.6vw, 28px) clamp(20px, 2.3vw, 24px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 24px;
          overflow: hidden;
          box-shadow: 0 14px 32px -14px rgba(0, 0, 0, 0.65);
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.25s ease,
                      box-shadow 0.25s ease;
        }
        .rv-pricing-card > div {
          min-width: 0;
        }
        @media (hover: hover) {
          .rv-pricing-card:hover {
            transform: translateY(-4px);
            border-color: rgba(129, 140, 248, 0.48);
            box-shadow: 0 18px 38px -12px rgba(79, 70, 229, 0.25);
          }
        }
        .rv-pricing-card.is-selected {
          border-color: rgba(129, 140, 248, 0.72);
          box-shadow: 0 18px 40px -12px rgba(79, 70, 229, 0.3);
        }
        @keyframes rvCardPulse {
          0% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
          100% { transform: translateY(0); }
        }
        .rv-pricing-card.is-selected {
          animation: rvCardPulse 0.32s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .rv-pricing-top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 8px 10px;
          margin-bottom: 14px;
          min-width: 0;
        }
        .rv-pricing-title {
          margin: 0;
          min-width: 0;
          flex: 1 1 auto;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(19px, 2.1vw, 21px);
          font-weight: 700;
          color: #ffffff;
          overflow-wrap: anywhere;
        }
        .rv-pricing-badge {
          display: inline-block;
          max-width: 100%;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.03em;
          padding: 4px 10px;
          border-radius: 6px;
          background-color: rgba(99, 102, 241, 0.12);
          color: #c7d2fe;
          border: 1px solid rgba(129, 140, 248, 0.25);
          white-space: nowrap;
        }
        .rv-pricing-amount {
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(22px, 2.4vw, 26px);
          font-weight: 800;
          color: #ffffff;
          font-variant-numeric: tabular-nums;
          padding-bottom: 14px;
          margin-bottom: 14px;
          border-bottom: 1px solid rgba(148, 163, 184, 0.12);
          overflow-wrap: anywhere;
        }
        .rv-pricing-subtitle {
          margin: 0 0 18px;
          font-size: 13.5px;
          line-height: 1.62;
          color: #94a3b8;
          overflow-wrap: anywhere;
        }
        .rv-pricing-features {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .rv-pricing-features li {
          font-size: 13.5px;
          line-height: 1.5;
          color: #cbd5e1;
          display: flex;
          align-items: flex-start;
          gap: 9px;
          min-width: 0;
          overflow-wrap: anywhere;
        }
        .rv-pricing-features li::before {
          content: "✓";
          color: #818cf8;
          font-weight: 700;
          flex-shrink: 0;
          line-height: 1.5;
        }
        .rv-pricing-btn {
          display: block;
          width: 100%;
          max-width: 100%;
          text-align: center;
          padding: 12px 16px;
          border-radius: 10px;
          background: linear-gradient(135deg, #4f46e5, #6366f1);
          color: #ffffff;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          box-shadow: 0 10px 22px -6px rgba(79, 70, 229, 0.4);
          transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease;
        }
        .rv-pricing-btn:hover {
          filter: brightness(1.06);
          transform: translateY(-2px);
          box-shadow: 0 14px 28px -6px rgba(99, 102, 241, 0.5);
        }
        @media (prefers-reduced-motion: reduce) {
          .rv-pricing-card,
          .rv-pricing-card.is-selected,
          .rv-pricing-btn {
            animation: none;
            transition: none;
          }
        }
      `}</style>

      <div className="rv-pricing-container">
        <div className="rv-pricing-header">
          <div className="rv-pricing-eyebrow">
            <span className="rv-pricing-dot" />
            <span>Packages</span>
          </div>
          <h1>Transparent Pricing</h1>
          <p>Flexible packages based on scope and features—clear scope before development starts.</p>
        </div>

        <div className="rv-pricing-grid">
          {PRICING_PLANS.map((plan) => {
            const isSelected = activeCardId === plan.id;
            return (
              <article
                key={plan.id}
                onMouseEnter={() => setActiveCardId(plan.id)}
                onMouseLeave={() => setActiveCardId(null)}
                onClick={() => setActiveCardId(plan.id)}
                className={`rv-pricing-card ${isSelected ? 'is-selected' : ''}`}
              >
                <div>
                  <div className="rv-pricing-top">
                    <h2 className="rv-pricing-title">{plan.name}</h2>
                    <span className="rv-pricing-badge">{plan.badge}</span>
                  </div>

                  <div className="rv-pricing-amount">{plan.price}</div>
                  <p className="rv-pricing-subtitle">{plan.subtitle}</p>

                  <ul className="rv-pricing-features">
                    {plan.features.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/contact"
                  state={{ selectedPlan: `${plan.name} (${plan.price})` }}
                  className="rv-pricing-btn"
                >
                  {plan.ctaLabel}
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}