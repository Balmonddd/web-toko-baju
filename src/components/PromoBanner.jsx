import React from 'react';
import { useNavigate } from 'react-router-dom';
import './PromoBanner.css';

function PromoBanner() {
  const navigate = useNavigate();

  return (
    <div className="promo-section">
      <div className="promo-box">
        <div style={{color: '#999', fontSize: '24px', position: 'absolute', top: '20px'}}>• —</div>
        <h2>EXCLUSIVE FASHION OFFERS AWAIT FOR YOUR</h2>
        <button className="promo-btn" onClick={() => navigate('/category/women')}>
          SHOP NOW 
          <div className="icon-bg">
            <span className="icon">arrow_forward</span>
          </div>
        </button>
      </div>
    </div>
  );
}

export default PromoBanner;
