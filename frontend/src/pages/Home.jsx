import React from 'react';
import { Link } from 'react-router-dom';

const services = [
  {
    num: '01',
    title: 'Website Development',
    desc: 'Modern, fast, and responsive websites tailored for businesses, creators, and brands.',
  },
  {
    num: '02',
    title: 'MERN Stack Development',
    desc: 'Full-stack web applications built with MongoDB, Express.js, React, and Node.js.',
  },
  {
    num: '03',
    title: 'AI Integration',
    desc: 'Smart workflows, chatbots, and AI-powered features integrated cleanly into web apps.',
  },
  {
    num: '04',
    title: 'Custom Web Applications',
    desc: 'Scalable dashboards, portals, and tailored web solutions built for growth.',
  },
];

const reasons = [
  {
    num: '01',
    title: 'Lightning Fast Delivery',
    desc: 'Clean modular structure and practical execution to ship reliable builds on time.',
  },
  {
    num: '02',
    title: 'Responsive Across Devices',
    desc: 'Tested layouts that adapt smoothly to mobile, tablet, laptop, and desktop screens.',
  },
  {
    num: '03',
    title: 'Direct & Transparent Support',
    desc: 'Clear communication, practical pricing packages, and dedicated project follow-up.',
  },
];

export default function Home() {
  return (
    <main className="rv-home-page">
      <style>{`
        .rv-home-page,
        .rv-home-page * {
          box-sizing: border-box;
        }
        .rv-home-page {
          min-height: calc(100vh - 68px);
          background-color: #050811;
          background-image:
            radial-gradient(ellipse 80% 45% at 50% -8%, rgba(99, 102, 241, 0.22), transparent 65%),
            linear-gradient(rgba(148, 163, 184, 0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.035) 1px, transparent 1px);
          background-size: 100% 100%, 48px 48px, 48px 48px;
          color: #f8fafc;
        }
        .rv-home-container {
          max-width: 1160px;
          margin: 0 auto;
          padding: 0 16px;
        }
        @media (min-width: 640px) {
          .rv-home-container {
            padding: 0 24px;
          }
        }

        /* Hero Section */
        .rv-hero {
          padding: 68px 0 60px;
          text-align: center;
          border-bottom: 1px solid rgba(148, 163, 184, 0.14);
        }
        @media (min-width: 768px) {
          .rv-hero {
            padding: 88px 0 76px;
          }
        }
        .rv-hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #c7d2fe;
          margin-bottom: 18px;
        }
        .rv-hero-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: #818cf8;
        }
        .rv-hero-title {
          margin: 0 auto 18px;
          max-width: 820px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(34px, 5.2vw, 56px);
          font-weight: 800;
          line-height: 1.12;
          letter-spacing: -0.03em;
          color: #ffffff;
        }
        .rv-hero-accent {
          color: #818cf8;
        }
        .rv-hero-sub {
          margin: 0 auto 30px;
          max-width: 600px;
          font-size: clamp(15px, 1.8vw, 16.5px);
          line-height: 1.68;
          color: #94a3b8;
        }
        .rv-hero-actions {
          display: flex;
          flex-direction: column;
          gap: 12px;
          justify-content: center;
          align-items: center;
        }
        @media (min-width: 480px) {
          .rv-hero-actions {
            flex-direction: row;
            gap: 14px;
          }
        }
        .rv-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          max-width: 240px;
          padding: 12px 22px;
          border-radius: 10px;
          background: linear-gradient(135deg, #4f46e5, #6366f1);
          color: #ffffff;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          box-shadow: 0 10px 24px rgba(79, 70, 229, 0.32);
          transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
        }
        .rv-btn-primary:hover {
          filter: brightness(1.06);
          transform: translateY(-2px);
          box-shadow: 0 14px 30px rgba(99, 102, 241, 0.42);
        }
        .rv-btn-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          max-width: 240px;
          padding: 12px 22px;
          border-radius: 10px;
          background: rgba(15, 23, 42, 0.75);
          border: 1px solid rgba(148, 163, 184, 0.22);
          color: #e2e8f0;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          transition: transform 0.2s ease, border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
        }
        .rv-btn-secondary:hover {
          border-color: rgba(129, 140, 248, 0.55);
          background: rgba(15, 23, 42, 0.95);
          color: #ffffff;
          transform: translateY(-2px);
        }
        @media (min-width: 480px) {
          .rv-btn-primary,
          .rv-btn-secondary {
            width: auto;
          }
        }

        /* Sections */
        .rv-section {
          padding: 60px 0;
        }
        .rv-section-head {
          text-align: center;
          margin-bottom: 36px;
        }
        .rv-section-title {
          margin: 0 0 10px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(26px, 3.6vw, 34px);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: #ffffff;
        }
        .rv-section-sub {
          margin: 0 auto;
          max-width: 560px;
          font-size: 14.5px;
          line-height: 1.65;
          color: #94a3b8;
        }

        /* Services Grid */
        .rv-grid-services {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }
        @media (min-width: 640px) {
          .rv-grid-services {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .rv-grid-services {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        /* Why Choose Grid */
        .rv-grid-why {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }
        @media (min-width: 768px) {
          .rv-grid-why {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .rv-card {
          background: linear-gradient(165deg, rgba(17, 24, 46, 0.88) 0%, rgba(9, 13, 26, 0.96) 100%);
          border: 1px solid rgba(148, 163, 184, 0.15);
          border-radius: 18px;
          padding: 24px 22px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 14px;
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.25s ease,
                      box-shadow 0.25s ease;
        }
        .rv-card:hover {
          border-color: rgba(129, 140, 248, 0.48);
          transform: translateY(-4px);
          box-shadow: 0 16px 32px -12px rgba(79, 70, 229, 0.22);
        }
        .rv-card-num {
          display: inline-block;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #818cf8;
          margin-bottom: 10px;
        }
        .rv-card-title {
          margin: 0 0 8px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 18px;
          font-weight: 700;
          line-height: 1.3;
          color: #ffffff;
        }
        .rv-card-desc {
          margin: 0;
          font-size: 14px;
          line-height: 1.62;
          color: #94a3b8;
        }
      `}</style>

      <div className="rv-home-container">
        <section className="rv-hero">
          <div className="rv-hero-eyebrow">
            <span className="rv-hero-dot" />
            <span>Dream • Develop • Deliver</span>
          </div>
          <h1 className="rv-hero-title">
            Building Ideas Into <span className="rv-hero-accent">Digital Reality</span>
          </h1>
          <p className="rv-hero-sub">
            RV Tech Studio builds responsive MERN stack web applications, modern websites, and
            custom digital solutions tailored for growing businesses.
          </p>
          <div className="rv-hero-actions">
            <Link to="/contact" className="rv-btn-primary">
              Get Started →
            </Link>
            <Link to="/projects" className="rv-btn-secondary">
              Explore Our Work
            </Link>
          </div>
        </section>

        <section className="rv-section">
          <div className="rv-section-head">
            <h2 className="rv-section-title">What We Do</h2>
            <p className="rv-section-sub">
              High-impact digital solutions engineered for usability, speed, and growth.
            </p>
          </div>

          <div className="rv-grid-services">
            {services.map((item) => (
              <div key={item.title} className="rv-card">
                <div>
                  <span className="rv-card-num">{item.num}</span>
                  <h3 className="rv-card-title">{item.title}</h3>
                  <p className="rv-card-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rv-section" style={{ paddingTop: '8px', paddingBottom: '36px' }}>
          <div className="rv-section-head">
            <h2 className="rv-section-title">Why Choose RV Tech Studio</h2>
            <p className="rv-section-sub">
              Practical engineering paired with clean design and clear delivery.
            </p>
          </div>

          <div className="rv-grid-why">
            {reasons.map((item) => (
              <div key={item.title} className="rv-card">
                <div>
                  <span className="rv-card-num">{item.num}</span>
                  <h3 className="rv-card-title">{item.title}</h3>
                  <p className="rv-card-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}