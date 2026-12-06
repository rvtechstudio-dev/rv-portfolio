import React from 'react';
import { Link } from 'react-router-dom';

const projects = [
  {
    num: '01',
    title: 'GymFlow Automation',
    desc: 'Gym membership and renewal reminder automation dashboard designed to streamline client follow-ups and recurring operations.',
    demoUrl: 'https://gymflow-automation-demo.onrender.com',
  },
  {
    num: '02',
    title: 'RV Flow SaaS',
    desc: 'Full-stack MERN web application and agency workflow showcase hosted across Vercel, Render, and MongoDB Atlas.',
    demoUrl: 'https://rv-flow-saas.vercel.app',
  },
  {
    num: '03',
    title: 'RV Tech Studio Showcase',
    desc: 'Agency portfolio, service packages, and client enquiry platform built with modern React UI and scalable backend integration.',
    demoUrl: 'https://rv-portfolio-zeta.vercel.app',
  },
];

export default function Projects() {
  return (
    <section className="rv-projects-page">
      <style>{`
        .rv-projects-page,
        .rv-projects-page * {
          box-sizing: border-box;
        }
        .rv-projects-page {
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
        .rv-projects-container {
          max-width: 1160px;
          margin: 0 auto;
          min-width: 0;
        }
        .rv-projects-head {
          text-align: center;
          margin-bottom: clamp(38px, 5vw, 56px);
          min-width: 0;
        }
        .rv-projects-eyebrow {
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
        .rv-projects-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: #818cf8;
        }
        .rv-projects-title {
          margin: 0 0 12px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(32px, 4.5vw, 48px);
          font-weight: 800;
          line-height: 1.12;
          letter-spacing: -0.03em;
          color: #ffffff;
          overflow-wrap: anywhere;
        }
        .rv-projects-sub {
          margin: 0 auto;
          max-width: 580px;
          font-size: clamp(14.5px, 1.7vw, 16px);
          line-height: 1.68;
          color: #94a3b8;
          overflow-wrap: anywhere;
        }
        .rv-projects-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 20px;
        }
        @media (min-width: 720px) {
          .rv-projects-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (min-width: 1024px) {
          .rv-projects-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 24px;
          }
        }
        .rv-project-card {
          min-width: 0;
          background: linear-gradient(165deg, rgba(17, 24, 46, 0.88) 0%, rgba(9, 13, 26, 0.96) 100%);
          border: 1px solid rgba(148, 163, 184, 0.15);
          border-radius: 18px;
          padding: clamp(22px, 2.8vw, 28px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 22px;
          box-shadow: 0 14px 32px -14px rgba(0, 0, 0, 0.65);
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.25s ease,
                      box-shadow 0.25s ease;
        }
        @media (hover: hover) {
          .rv-project-card:hover {
            transform: translateY(-4px);
            border-color: rgba(129, 140, 248, 0.48);
            box-shadow: 0 18px 38px -12px rgba(79, 70, 229, 0.24);
          }
        }
        .rv-project-num {
          display: inline-block;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #818cf8;
          margin-bottom: 10px;
        }
        .rv-project-card h2 {
          margin: 0 0 10px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(19px, 2.1vw, 22px);
          font-weight: 700;
          line-height: 1.3;
          color: #ffffff;
          overflow-wrap: anywhere;
        }
        .rv-project-card p {
          margin: 0;
          font-size: 14px;
          line-height: 1.65;
          color: #94a3b8;
          overflow-wrap: anywhere;
        }
        .rv-project-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding-top: 14px;
          border-top: 1px solid rgba(148, 163, 184, 0.12);
        }
        .rv-project-link {
          text-decoration: none;
          font-size: 13px;
          font-weight: 600;
          color: #e2e8f0;
          transition: color 0.2s ease, transform 0.2s ease;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        .rv-project-link:hover {
          color: #818cf8;
          transform: translateX(2px);
        }
        .rv-project-demo {
          text-decoration: none;
          font-size: 12px;
          font-weight: 600;
          color: #c7d2fe;
          padding: 6px 12px;
          border-radius: 8px;
          border: 1px solid rgba(129, 140, 248, 0.3);
          background: rgba(99, 102, 241, 0.12);
          transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }
        .rv-project-demo:hover {
          background: rgba(99, 102, 241, 0.24);
          border-color: rgba(129, 140, 248, 0.6);
          color: #ffffff;
        }
      `}</style>

      <div className="rv-projects-container">
        <div className="rv-projects-head">
          <div className="rv-projects-eyebrow">
            <span className="rv-projects-dot" />
            <span>Selected Work</span>
          </div>
          <h1 className="rv-projects-title">Selected Projects</h1>
          <p className="rv-projects-sub">
            Examples of full-stack web apps, dashboards, and responsive builds crafted at RV Tech
            Studio.
          </p>
        </div>

        <div className="rv-projects-grid">
          {projects.map((prj) => (
            <div key={prj.title} className="rv-project-card">
              <div>
                <span className="rv-project-num">{prj.num}</span>
                <h2>{prj.title}</h2>
                <p>{prj.desc}</p>
              </div>

              <div className="rv-project-actions">
                <Link to="/contact" className="rv-project-link">
                  Build Something Similar →
                </Link>
                <a
                  href={prj.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rv-project-demo"
                >
                  Live Demo ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}