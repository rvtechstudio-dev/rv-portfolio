import React from 'react';
import { Link } from 'react-router-dom';

const serviceList = [
  {
    num: '01',
    title: 'Website Development',
    tag: 'Web & UI',
    desc: 'Responsive business, portfolio, and landing websites with fast loading and clean UI.',
    points: [
      'Mobile-first responsive layout',
      'SEO-friendly structure',
      'Contact & lead capture ready',
    ],
  },
  {
    num: '02',
    title: 'MERN Stack Development',
    tag: 'Full-Stack',
    desc: 'Full-stack web applications using MongoDB, Express.js, React, and Node.js.',
    points: [
      'REST APIs & database integration',
      'Admin dashboards & auth flows',
      'Scalable component architecture',
    ],
  },
  {
    num: '03',
    title: 'AI Integration',
    tag: 'Smart Workflows',
    desc: 'Smart assistants, automated workflows, and AI features integrated into your web apps.',
    points: [
      'Custom chat & prompt workflows',
      'API-driven automation',
      'Clean user experience',
    ],
  },
  {
    num: '04',
    title: 'Custom Web Applications',
    tag: 'Tailored Systems',
    desc: 'Tailored portals, booking systems, and internal tools built around your workflow.',
    points: [
      'Role-based access & filtering',
      'Responsive tables & forms',
      'Ongoing maintenance support',
    ],
  },
];

export default function Services() {
  return (
    <section className="rv-services-page">
      <style>{`
        .rv-services-page,
        .rv-services-page * {
          box-sizing: border-box;
        }
        .rv-services-page {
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
        .rv-services-container {
          width: 100%;
          max-width: 1160px;
          margin: 0 auto;
          min-width: 0;
        }
        .rv-services-head {
          text-align: center;
          margin-bottom: clamp(38px, 5vw, 56px);
          min-width: 0;
        }
        .rv-services-eyebrow {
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
        .rv-services-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: #818cf8;
        }
        .rv-services-title {
          margin: 0 0 12px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(32px, 4.5vw, 48px);
          font-weight: 800;
          line-height: 1.12;
          letter-spacing: -0.03em;
          color: #ffffff;
          overflow-wrap: anywhere;
        }
        .rv-services-sub {
          margin: 0 auto;
          max-width: 580px;
          font-size: clamp(14.5px, 1.7vw, 16px);
          line-height: 1.68;
          color: #94a3b8;
          overflow-wrap: anywhere;
        }
        .rv-services-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 20px;
          width: 100%;
        }
        @media (min-width: 720px) {
          .rv-services-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 24px;
          }
        }
        .rv-service-card {
          position: relative;
          width: 100%;
          min-width: 0;
          max-width: 100%;
          background: linear-gradient(165deg, rgba(17, 24, 46, 0.88) 0%, rgba(9, 13, 26, 0.96) 100%);
          border: 1px solid rgba(148, 163, 184, 0.15);
          border-radius: 18px;
          padding: clamp(22px, 2.8vw, 30px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 22px;
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.25s ease,
                      box-shadow 0.25s ease;
        }
        .rv-service-card > div {
          min-width: 0;
        }
        @media (hover: hover) {
          .rv-service-card:hover {
            transform: translateY(-4px);
            border-color: rgba(129, 140, 248, 0.48);
            box-shadow: 0 16px 32px -12px rgba(79, 70, 229, 0.22);
          }
        }
        .rv-service-top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 14px;
          padding-bottom: 14px;
          border-bottom: 1px solid rgba(148, 163, 184, 0.12);
          min-width: 0;
        }
        .rv-service-meta {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          flex: 1 1 auto;
        }
        .rv-service-num {
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #818cf8;
          flex-shrink: 0;
        }
        .rv-service-tag {
          display: inline-block;
          max-width: 100%;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 6px;
          background: rgba(99, 102, 241, 0.12);
          color: #c7d2fe;
          border: 1px solid rgba(129, 140, 248, 0.25);
          white-space: nowrap;
        }
        .rv-service-card h2 {
          margin: 0;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(19px, 2.1vw, 22px);
          font-weight: 700;
          line-height: 1.3;
          color: #ffffff;
          overflow-wrap: anywhere;
        }
        .rv-service-desc {
          margin: 0 0 16px;
          font-size: 14px;
          line-height: 1.62;
          color: #cbd5e1;
          overflow-wrap: anywhere;
        }
        .rv-service-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
          color: #94a3b8;
          font-size: 13.5px;
          line-height: 1.5;
          overflow-wrap: anywhere;
        }
        .rv-service-list li {
          display: flex;
          align-items: flex-start;
          gap: 9px;
        }
        .rv-service-list li::before {
          content: "•";
          color: #818cf8;
          font-weight: 700;
          font-size: 14px;
          line-height: 1.4;
          flex-shrink: 0;
        }
        .rv-service-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          max-width: 100%;
          align-self: flex-start;
          padding: 10px 16px;
          border-radius: 10px;
          background: rgba(15, 23, 42, 0.85);
          border: 1px solid rgba(148, 163, 184, 0.22);
          color: #f8fafc;
          text-decoration: none;
          font-size: 13px;
          font-weight: 600;
          transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }
        .rv-service-link:hover {
          background: linear-gradient(135deg, #4f46e5, #6366f1);
          border-color: #818cf8;
          color: #ffffff;
          transform: translateY(-2px);
        }
      `}</style>

      <div className="rv-services-container">
        <div className="rv-services-head">
          <div className="rv-services-eyebrow">
            <span className="rv-services-dot" />
            <span>Capabilities</span>
          </div>
          <h1 className="rv-services-title">Our Services</h1>
          <p className="rv-services-sub">
            End-to-end web development, MERN applications, and AI integrations crafted for
            performance and reliability.
          </p>
        </div>

        <div className="rv-services-grid">
          {serviceList.map((srv) => (
            <div key={srv.title} className="rv-service-card">
              <div>
                <div className="rv-service-top">
                  <div className="rv-service-meta">
                    <span className="rv-service-num">{srv.num}</span>
                    <h2>{srv.title}</h2>
                  </div>
                  <span className="rv-service-tag">{srv.tag}</span>
                </div>
                <p className="rv-service-desc">{srv.desc}</p>
                <ul className="rv-service-list">
                  {srv.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
              <Link to="/contact" className="rv-service-link">
                Request Service →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}