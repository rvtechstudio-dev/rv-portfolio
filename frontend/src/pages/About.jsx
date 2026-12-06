import React from 'react';
import { Link } from 'react-router-dom';

const pillars = [
  {
    num: '01',
    label: 'ARCHITECTURE',
    title: 'Modern Full-Stack Engineering',
    desc: 'We build fast, maintainable applications using MongoDB, Express.js, React, and Node.js with clean UI architecture.',
  },
  {
    num: '02',
    label: 'EXECUTION',
    title: 'Practical & Business-Focused',
    desc: 'Every website, dashboard, or workflow is designed around real user conversion, speed, and clarity.',
  },
  {
    num: '03',
    label: 'PARTNERSHIP',
    title: 'Direct Collaboration',
    desc: 'Transparent milestones, quick iterations, and reliable support from initial concept to deployment.',
  },
];

export default function About() {
  return (
    <section className="rv-about-page">
      <style>{`
        .rv-about-page,
        .rv-about-page * {
          box-sizing: border-box;
        }
        .rv-about-page {
          flex: 1 0 auto;
          width: 100%;
          max-width: 100%;
          overflow-x: clip;
          margin: 0;
          background-color: #050811;
          background-image:
            radial-gradient(ellipse 80% 45% at 50% -8%, rgba(99, 102, 241, 0.22), transparent 65%),
            linear-gradient(rgba(148, 163, 184, 0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.035) 1px, transparent 1px);
          background-size: 100% 100%, 48px 48px, 48px 48px;
          color: #f8fafc;
          padding: clamp(56px, 7vw, 88px) clamp(16px, 3vw, 28px);
        }
        .rv-about-container {
          max-width: 1160px;
          margin: 0 auto;
          min-width: 0;
        }
        .rv-about-hero {
          text-align: center;
          margin-bottom: clamp(38px, 5vw, 56px);
          min-width: 0;
        }
        .rv-about-eyebrow {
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
        .rv-about-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: #818cf8;
        }
        .rv-about-title {
          margin: 0 0 14px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(32px, 4.5vw, 48px);
          font-weight: 800;
          line-height: 1.12;
          letter-spacing: -0.03em;
          color: #ffffff;
          overflow-wrap: anywhere;
        }
        .rv-about-sub {
          margin: 0 auto;
          max-width: 640px;
          font-size: clamp(14.5px, 1.7vw, 16px);
          line-height: 1.68;
          color: #94a3b8;
          overflow-wrap: anywhere;
        }
        .rv-about-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 20px;
          margin-bottom: clamp(28px, 4vw, 40px);
        }
        @media (min-width: 768px) {
          .rv-about-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 24px;
          }
        }
        .rv-about-card {
          min-width: 0;
          background: linear-gradient(165deg, rgba(17, 24, 46, 0.88) 0%, rgba(9, 13, 26, 0.96) 100%);
          border: 1px solid rgba(148, 163, 184, 0.15);
          border-radius: 18px;
          padding: clamp(22px, 2.8vw, 28px);
          box-shadow: 0 14px 32px -14px rgba(0, 0, 0, 0.65);
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.25s ease,
                      box-shadow 0.25s ease;
        }
        @media (hover: hover) {
          .rv-about-card:hover {
            transform: translateY(-4px);
            border-color: rgba(129, 140, 248, 0.48);
            box-shadow: 0 18px 38px -12px rgba(79, 70, 229, 0.24);
          }
        }
        .rv-about-meta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #818cf8;
          margin-bottom: 12px;
          overflow-wrap: anywhere;
        }
        .rv-about-card h2 {
          margin: 0 0 10px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(18px, 2vw, 21px);
          font-weight: 700;
          line-height: 1.3;
          color: #ffffff;
          overflow-wrap: anywhere;
        }
        .rv-about-card p {
          margin: 0;
          font-size: 14px;
          line-height: 1.65;
          color: #94a3b8;
          overflow-wrap: anywhere;
        }
        .rv-about-cta {
          background: linear-gradient(165deg, rgba(17, 24, 46, 0.9) 0%, rgba(9, 13, 26, 0.97) 100%);
          border: 1px solid rgba(148, 163, 184, 0.16);
          border-radius: 18px;
          padding: clamp(22px, 3vw, 30px);
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          box-shadow: 0 14px 32px -14px rgba(0, 0, 0, 0.65);
        }
        .rv-about-cta > div {
          min-width: 0;
          flex: 1 1 280px;
        }
        .rv-about-cta h3 {
          margin: 0 0 6px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(19px, 2.2vw, 23px);
          font-weight: 700;
          color: #ffffff;
          overflow-wrap: anywhere;
        }
        .rv-about-cta p {
          margin: 0;
          font-size: 14px;
          line-height: 1.6;
          color: #94a3b8;
          overflow-wrap: anywhere;
        }
        .rv-about-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          max-width: 100%;
          padding: 12px 20px;
          border-radius: 10px;
          background: linear-gradient(135deg, #4f46e5, #6366f1);
          color: #ffffff;
          text-decoration: none;
          font-size: 13.5px;
          font-weight: 600;
          white-space: nowrap;
          box-shadow: 0 10px 22px -6px rgba(79, 70, 229, 0.42);
          transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease;
        }
        .rv-about-btn:hover {
          filter: brightness(1.06);
          transform: translateY(-2px);
          box-shadow: 0 14px 28px -6px rgba(99, 102, 241, 0.52);
        }
      `}</style>

      <div className="rv-about-container">
        <div className="rv-about-hero">
          <div className="rv-about-eyebrow">
            <span className="rv-about-dot" />
            <span>About RV Tech Studio</span>
          </div>
          <h1 className="rv-about-title">Dream • Develop • Deliver</h1>
          <p className="rv-about-sub">
            RV Tech Studio helps businesses, founders, and creators turn ideas into responsive
            websites, MERN stack applications, and custom digital tools built for real growth.
          </p>
        </div>

        <div className="rv-about-grid">
          {pillars.map((item) => (
            <div key={item.num} className="rv-about-card">
              <div className="rv-about-meta">
                <span>{item.num}</span>
                <span>•</span>
                <span>{item.label}</span>
              </div>
              <h2>{item.title}</h2>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="rv-about-cta">
          <div>
            <h3>Ready to start your next project?</h3>
            <p>Share your requirements and get a clear plan within 24 hours.</p>
          </div>
          <Link to="/contact" className="rv-about-btn">
            Contact Us →
          </Link>
        </div>
      </div>
    </section>
  );
}