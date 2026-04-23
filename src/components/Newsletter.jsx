import React from 'react';
import './Newsletter.css';

function Newsletter() {
  return (
    <div className="newsletter-section">
      <div className="news-box">
        <h2>STAY UPTO DATE ABOUT OUR LATEST OFFERS</h2>
        <div className="news-form">
          <div className="input-group">
            <span className="icon">mail</span>
            <input type="email" placeholder="Enter your email address" />
          </div>
          <button className="news-btn">Subscribe to Newsletter</button>
        </div>
      </div>
    </div>
  );
}

export default Newsletter;
