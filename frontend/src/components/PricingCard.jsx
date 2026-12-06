import React from 'react';
import { Check } from 'lucide-react';
import '../styles/components.css';

const PricingCard = ({ title, price, description, features, isSelected, onClick, onEnquire }) => {
  return (
    <div 
      className="glass-card" 
      onClick={onClick}
      style={{ 
        padding: '35px 30px', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'space-between', 
        position: 'relative', 
        cursor: 'pointer',
        border: isSelected ? '2px solid #2563EB' : '1px solid rgba(255,255,255,0.1)',
        background: isSelected ? 'rgba(30, 41, 59, 0.9)' : 'rgba(30, 41, 59, 0.7)',
        transform: isSelected ? 'translateY(-4px)' : 'none',
        transition: 'all 0.2s ease'
      }}
    >
      {isSelected && (
        <span style={{ 
          position: 'absolute', 
          top: '-14px', 
          right: '30px', 
          background: 'linear-gradient(135deg, #2563EB, #8B5CF6)', 
          color: '#fff', 
          padding: '4px 14px', 
          borderRadius: '20px', 
          fontSize: '12px', 
          fontWeight: '700',
          boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)'
        }}>
          Selected
        </span>
      )}
      <div>
        <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '8px', color: '#fff' }}>{title}</h3>
        <p style={{ color: '#94A3B8', fontSize: '14px', marginBottom: '20px' }}>{description}</p>
        <div style={{ fontSize: '32px', fontWeight: '800', color: '#fff', marginBottom: '24px' }}>
          {price} <span style={{ fontSize: '14px', color: '#94A3B8', fontWeight: '400' }}>/ project</span>
        </div>
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '30px', listStyle: 'none', padding: 0 }}>
          {features.map((feat, idx) => (
            <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#CBD5E1' }}>
              <Check size={16} color="#2563EB" /> {feat}
            </li>
          ))}
        </ul>
      </div>

      <button 
        className={isSelected ? 'gradient-btn' : 'outline-btn'} 
        onClick={(e) => {
          e.stopPropagation(); // Card click event trigger hone se bachane ke liye
          onEnquire();
        }} 
        style={{ width: '100%', justifyContent: 'center' }}
      >
        Enquire Now
      </button>
    </div>
  );
};

export default PricingCard;