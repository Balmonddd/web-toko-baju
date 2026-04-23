import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './OrderSuccess.css';

function OrderSuccess() {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="order-success-page">
      <div className="success-container">
        <div className="animation-container">
          <div className="checkmark-circle">
            <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
              <path d="M14.1 27.2l7.1 7.2 16.7-16.8" />
            </svg>
          </div>
        </div>
        
        <h1 className="success-title">Order Placed Successfully!</h1>
        <p className="success-message">
          Thank you for your purchase. We have received your order and will begin processing it shortly. You will receive an email confirmation with your order details.
        </p>
        
        <div className="action-buttons">
          <Link to="/" className="btn-secondary">
            Continue Shopping
          </Link>
          {/* We don't have an order history page yet, but this acts as a placeholder */}
          <Link to="/" className="btn-primary">
            View Orders
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;
