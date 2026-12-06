import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import '../styles/components.css';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center', padding: '100px 20px 60px', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(37, 99, 235, 0.1)', border: '1px solid rgba(37, 99, 235, 0.3)', padding: '6px 16px', borderRadius: '50px', marginBottom: '20px', color: '#60A5FA', fontSize: '14px', fontWeight: '500' }}>
        <Sparkles size={16} /> Dream • Develop • Deliver
      </div>
      <h1 style={{ fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: '800', lineHeight: '1.2', marginBottom: '24px', background: 'linear-gradient(135deg, #FFFFFF 30%, #94A3B8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Building Ideas Into Digital Reality
      </h1>
      <p style={{ fontSize: '18px', color: '#94A3B8', marginBottom: '40px', lineHeight: '1.6' }}>
        RV Tech Studio is a premier software agency delivering high-performance MERN stack applications, custom web solutions, and AI integrations for global clients.
      </p>
      <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button className="gradient-btn" onClick={() => navigate('/contact')}>
          Get Started <ArrowRight size={18} />
        </button>
        <button className="outline-btn" onClick={() => navigate('/projects')}>
          Explore Our Work
        </button>
      </div>
    </div>
  );
};

export default Hero;