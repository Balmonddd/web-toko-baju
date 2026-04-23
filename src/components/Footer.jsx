import React from 'react';
import { NavLink } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <div className="footer-section">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo">
            <div className="icon-circle">L</div>
            LUMVO
          </div>
          <p>We have clothes that suits your style and which you're proud to wear. From women to men.</p>
          <div className="social-links">
            <a href="#"><span className="icon">mail</span></a>
            <a href="#"><span className="icon">call</span></a>
            <a href="#"><span className="icon">location_on</span></a>
          </div>
        </div>
        
        <div className="footer-links">
          <div className="footer-col">
            <h4>Company</h4>
            <NavLink to="/about">About</NavLink>
            <a href="#">Features</a>
            <a href="#">Works</a>
            <a href="#">Career</a>
          </div>
          <div className="footer-col">
            <h4>Help</h4>
            <a href="#">Customer Support</a>
            <a href="#">Delivery Details</a>
            <a href="#">Terms &amp; Conditions</a>
            <a href="#">Privacy Policy</a>
          </div>
          <div className="footer-col">
            <h4>FAQ</h4>
            <NavLink to="/faqs">All FAQs</NavLink>
            <a href="#">Manage Deliveries</a>
            <a href="#">Orders</a>
            <a href="#">Payments</a>
          </div>
          <div className="footer-col">
            <h4>Resources</h4>
            <a href="#">Free eBook</a>
            <a href="#">Development Tutorial</a>
            <a href="#">How to - Blog</a>
            <a href="#">Youtube Playlist</a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div>LUMVO © 2000-2023, All Right Reserved</div>
        <div className="payments">
          <div className="payment-icon">Visa</div>
          <div className="payment-icon">Master</div>
          <div className="payment-icon">PayPal</div>
          <div className="payment-icon">ApplePay</div>
          <div className="payment-icon">GPay</div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
