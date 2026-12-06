import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import '../styles/components.css';

const ServiceCard = ({ title, description, icon: Icon }) => {
  const navigate = useNavigate();

  return (
    <div className="glass-card" style={{ padding: '35px 30px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transition: 'transform 0.3s ease, border-color 0.3s ease' }}>
      <div>
        <div style={{ background: 'rgba(37, 99, 235, 0.1)', width: '60px', height: '60px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', color: '#2563EB' }}>
          <Icon size={30} />
        </div>
        <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '14px', color: '#fff' }}>{title}</h3>
        <p style={{ color: '#94A3B8', lineHeight: '1.6', fontSize: '15px', marginBottom: '24px' }}>{description}</p>
      </div>
      <button onClick={() => navigate('/services')} style={{ background: 'transparent', border: 'none', color: '#60A5FA', fontWeight: '600', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: 0 }}>
        Learn More <ArrowRight size={16} />
      </button>
    </div>
  );
};

export default ServiceCard;