import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';

function Hero() {
  const navigate = useNavigate();

  return (
    <div className="hero-section">
      <div className="hero-main">
        {/* Placeholder specific to the summer arrival image */}
        <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1600&auto=format&fit=crop" alt="Summer Arrival" />
        <div className="hero-content">
          <h1>Summer Arrival of Outfit</h1>
          <p>Discover our exclusive summer collection designed to elevate your everyday style.</p>
          <div className="hero-actions">
            <button className="hero-btn" onClick={() => navigate('/category/women')}>Explore More</button>
            <button className="play-btn">
              <span className="icon">play_arrow</span>
            </button>
          </div>
        </div>
      </div>
      
      <div className="hero-sub">
        <div className="sub-banner">
          <img src="https://images.unsplash.com/photo-1550614000-4b95d4ebf08e?q=80&w=800&auto=format&fit=crop" alt="Couture" style={{maskImage: 'linear-gradient(to right, transparent, black 40%)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 40%)'}} />
          <div className="sub-content">
            <h3>Where dreams meet couture</h3>
            <button className="sub-btn" onClick={() => navigate('/category/women')}>Shop Now</button>
          </div>
        </div>
        <div className="sub-banner" style={{backgroundColor: '#e6dedc'}}>
          <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop" alt="Styles" style={{maskImage: 'linear-gradient(to right, transparent, black 40%)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 40%)'}} />
          <div className="sub-content">
            <h3>Enchanting styles for every women</h3>
            <button className="sub-btn" onClick={() => navigate('/category/women')}>Explore</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
