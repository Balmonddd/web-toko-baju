import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Checkout.css';

function Checkout() {
  const { cartItems, updateQuantity, removeFromCart, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Form state
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'Indonesia',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: ''
  });

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Calculations
  const shipping = cartItems.length > 0 ? 15 : 0;
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + shipping - discount;

  const handleApplyPromo = () => {
    if (promoCode.toLowerCase() === 'lumvo10') {
      setPromoApplied(true);
    }
  };

  const submitOrder = async () => {
    setIsSubmitting(true);
    try {
      // Try backend first
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customer: {
            name: `${form.firstName} ${form.lastName}`.trim(),
            email: form.email,
            address: `${form.address}, ${form.city}, ${form.state} ${form.zip}, ${form.country}`
          },
          items: cartItems,
          payment: {
            method: paymentMethod
          },
          summary: {
            subtotal,
            shipping,
            discount,
            total
          }
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to place order');
      }

      clearCart();
      navigate('/success');
    } catch (error) {
      console.warn('Backend not available, saving order locally:', error.message);
      
      // Fallback: save order to localStorage
      const order = {
        id: Date.now(),
        customer: {
          name: `${form.firstName} ${form.lastName}`.trim() || 'Guest',
          email: form.email,
          address: `${form.address}, ${form.city}, ${form.state} ${form.zip}, ${form.country}`
        },
        items: cartItems,
        payment: { method: paymentMethod },
        summary: { subtotal, shipping, discount, total },
        createdAt: new Date().toISOString()
      };

      const existingOrders = JSON.parse(localStorage.getItem('lumvo_orders') || '[]');
      existingOrders.push(order);
      localStorage.setItem('lumvo_orders', JSON.stringify(existingOrders));

      clearCart();
      navigate('/success');
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    { num: 1, label: 'Shipping' },
    { num: 2, label: 'Payment' },
    { num: 3, label: 'Review' }
  ];

  return (
    <div className="checkout-page">
      {/* Breadcrumb */}
      <div className="checkout-breadcrumb">
        <Link to="/">Home</Link>
        <span className="separator">›</span>
        <span className="current">Checkout</span>
      </div>

      <h1 className="checkout-title">Checkout</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart-state" style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: '#f9f9f9', borderRadius: '12px' }}>
          <span className="icon" style={{ fontSize: '64px', color: '#ccc', marginBottom: '16px' }}>shopping_cart</span>
          <h2 style={{ fontSize: '24px', marginBottom: '12px' }}>Your cart is empty</h2>
          <p style={{ color: '#666', marginBottom: '24px' }}>Looks like you haven't added any items to your cart yet.</p>
          <button className="place-order-btn" style={{ maxWidth: '250px', margin: '0 auto' }} onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
      ) : (
      <div className="checkout-layout">
        {/* Left Column - Form */}
        <div className="checkout-left">
          {/* Step Indicator */}
          <div className="checkout-steps">
            {steps.map((s) => (
              <div
                key={s.num}
                className={`checkout-step ${step === s.num ? 'active' : ''} ${step > s.num ? 'completed' : ''}`}
                onClick={() => s.num <= step && setStep(s.num)}
              >
                <div className="step-circle">
                  {step > s.num ? <span className="icon" style={{fontSize: '16px'}}>check</span> : s.num}
                </div>
                <span className="step-label">{s.label}</span>
              </div>
            ))}
          </div>

          {/* Step 1: Shipping */}
          {step === 1 && (
            <div className="checkout-form-section">
              <h3 className="form-section-title">
                <span className="icon">local_shipping</span>
                Shipping Information
              </h3>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input type="text" name="firstName" value={form.firstName} onChange={handleInput} placeholder="John" />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input type="text" name="lastName" value={form.lastName} onChange={handleInput} placeholder="Doe" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" name="email" value={form.email} onChange={handleInput} placeholder="john@example.com" />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleInput} placeholder="+62 812 3456 7890" />
                </div>
              </div>
              <div className="form-row single">
                <div className="form-group">
                  <label>Street Address</label>
                  <input type="text" name="address" value={form.address} onChange={handleInput} placeholder="Jl. Sudirman No. 123" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input type="text" name="city" value={form.city} onChange={handleInput} placeholder="Jakarta" />
                </div>
                <div className="form-group">
                  <label>State / Province</label>
                  <input type="text" name="state" value={form.state} onChange={handleInput} placeholder="DKI Jakarta" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Zip / Postal Code</label>
                  <input type="text" name="zip" value={form.zip} onChange={handleInput} placeholder="12345" />
                </div>
                <div className="form-group">
                  <label>Country</label>
                  <select name="country" value={form.country} onChange={handleInput}>
                    <option value="Indonesia">Indonesia</option>
                    <option value="Malaysia">Malaysia</option>
                    <option value="Singapore">Singapore</option>
                    <option value="Thailand">Thailand</option>
                  </select>
                </div>
              </div>
              <button className="place-order-btn" style={{marginTop: '16px'}} onClick={() => setStep(2)}>
                Continue to Payment <span className="icon">arrow_forward</span>
              </button>
            </div>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <div className="checkout-form-section">
              <h3 className="form-section-title">
                <span className="icon">payment</span>
                Payment Method
              </h3>
              <div className="payment-methods">
                <div className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`} onClick={() => setPaymentMethod('card')}>
                  <div className="payment-radio"><div className="payment-radio-inner"></div></div>
                  <div className="payment-info">
                    <span className="payment-name">Credit / Debit Card</span>
                    <span className="payment-desc">Visa, Mastercard, JCB</span>
                  </div>
                  <span className="icon payment-icon">credit_card</span>
                </div>

                <div className={`payment-option ${paymentMethod === 'bank' ? 'selected' : ''}`} onClick={() => setPaymentMethod('bank')}>
                  <div className="payment-radio"><div className="payment-radio-inner"></div></div>
                  <div className="payment-info">
                    <span className="payment-name">Bank Transfer</span>
                    <span className="payment-desc">BCA, Mandiri, BNI, BRI</span>
                  </div>
                  <span className="icon payment-icon">account_balance</span>
                </div>

                <div className={`payment-option ${paymentMethod === 'ewallet' ? 'selected' : ''}`} onClick={() => setPaymentMethod('ewallet')}>
                  <div className="payment-radio"><div className="payment-radio-inner"></div></div>
                  <div className="payment-info">
                    <span className="payment-name">E-Wallet</span>
                    <span className="payment-desc">GoPay, OVO, DANA, ShopeePay</span>
                  </div>
                  <span className="icon payment-icon">wallet</span>
                </div>

                <div className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`} onClick={() => setPaymentMethod('cod')}>
                  <div className="payment-radio"><div className="payment-radio-inner"></div></div>
                  <div className="payment-info">
                    <span className="payment-name">Cash on Delivery</span>
                    <span className="payment-desc">Pay when you receive</span>
                  </div>
                  <span className="icon payment-icon">payments</span>
                </div>
              </div>

              {paymentMethod === 'card' && (
                <div className="card-details">
                  <div className="form-row single">
                    <div className="form-group">
                      <label>Card Number</label>
                      <input type="text" name="cardNumber" value={form.cardNumber} onChange={handleInput} placeholder="1234 5678 9012 3456" />
                    </div>
                  </div>
                  <div className="form-row single">
                    <div className="form-group">
                      <label>Name on Card</label>
                      <input type="text" name="cardName" value={form.cardName} onChange={handleInput} placeholder="John Doe" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Expiry Date</label>
                      <input type="text" name="expiry" value={form.expiry} onChange={handleInput} placeholder="MM/YY" />
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input type="text" name="cvv" value={form.cvv} onChange={handleInput} placeholder="•••" />
                    </div>
                  </div>
                </div>
              )}

              <div style={{display: 'flex', gap: '12px', marginTop: '24px'}}>
                <button className="place-order-btn" style={{background: '#f0f0f0', color: '#111', flex: '0 0 auto', padding: '0 24px'}} onClick={() => setStep(1)}>
                  <span className="icon" style={{fontSize: '18px'}}>arrow_back</span> Back
                </button>
                <button className="place-order-btn" onClick={() => setStep(3)}>
                  Review Order <span className="icon">arrow_forward</span>
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="checkout-form-section">
              <h3 className="form-section-title">
                <span className="icon">fact_check</span>
                Review Your Order
              </h3>

              {/* Shipping Review */}
              <div style={{marginBottom: '24px', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: 'var(--radius-sm)'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px'}}>
                  <h4 style={{fontSize: '14px', fontWeight: 600}}>Shipping Address</h4>
                  <button style={{fontSize: '13px', color: '#555', fontWeight: 500}} onClick={() => setStep(1)}>Edit</button>
                </div>
                <p style={{fontSize: '13px', color: '#666', lineHeight: 1.6}}>
                  {form.firstName || 'John'} {form.lastName || 'Doe'}<br />
                  {form.address || 'Jl. Sudirman No. 123'}<br />
                  {form.city || 'Jakarta'}, {form.state || 'DKI Jakarta'} {form.zip || '12345'}<br />
                  {form.country}
                </p>
              </div>

              {/* Payment Review */}
              <div style={{marginBottom: '24px', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: 'var(--radius-sm)'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px'}}>
                  <h4 style={{fontSize: '14px', fontWeight: 600}}>Payment Method</h4>
                  <button style={{fontSize: '13px', color: '#555', fontWeight: 500}} onClick={() => setStep(2)}>Edit</button>
                </div>
                <p style={{fontSize: '13px', color: '#666'}}>
                  {paymentMethod === 'card' && '💳 Credit / Debit Card'}
                  {paymentMethod === 'bank' && '🏦 Bank Transfer'}
                  {paymentMethod === 'ewallet' && '📱 E-Wallet'}
                  {paymentMethod === 'cod' && '💵 Cash on Delivery'}
                  {paymentMethod === 'card' && form.cardNumber && (
                    <span style={{display: 'block', marginTop: '4px'}}>•••• •••• •••• {form.cardNumber.slice(-4)}</span>
                  )}
                </p>
              </div>

              {/* Items Review */}
              <div style={{marginBottom: '24px'}}>
                <h4 style={{fontSize: '14px', fontWeight: 600, marginBottom: '16px'}}>Items ({cartItems.reduce((s, i) => s + i.qty, 0)})</h4>
                {cartItems.map(item => (
                  <div key={item.id} className="summary-item" style={{marginBottom: '12px'}}>
                    <div className="summary-item-img">
                      <img src={item.img} alt={item.name} />
                    </div>
                    <div className="summary-item-info">
                      <span className="summary-item-name">{item.name}</span>
                      <span className="summary-item-variant">{item.variant}</span>
                      <span className="summary-item-qty">Qty: {item.qty}</span>
                    </div>
                    <span className="summary-item-price">${item.price * item.qty}</span>
                  </div>
                ))}
              </div>

              <div style={{display: 'flex', gap: '12px'}}>
                <button className="place-order-btn" style={{background: '#f0f0f0', color: '#111', flex: '0 0 auto', padding: '0 24px'}} onClick={() => setStep(2)}>
                  <span className="icon" style={{fontSize: '18px'}}>arrow_back</span> Back
                </button>
                <button className="place-order-btn" disabled={isSubmitting} onClick={submitOrder}>
                  <span className="icon">lock</span> {isSubmitting ? 'Processing...' : `Place Order — $${total}`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Order Summary */}
        <div className="order-summary">
          <h3 className="summary-title">
            <span className="icon">shopping_bag</span>
            Order Summary
          </h3>

          <div className="summary-items">
            {cartItems.map(item => (
              <div key={item.id} className="summary-item">
                <div className="summary-item-img">
                  <img src={item.img} alt={item.name} />
                </div>
                <div className="summary-item-info">
                  <span className="summary-item-name">{item.name}</span>
                  <span className="summary-item-variant">{item.variant}</span>
                  <div className="qty-controls" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                    <button style={{ width: '24px', height: '24px', borderRadius: '50%', border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: '#fff' }} onClick={() => updateQuantity(item.id, -1)}>-</button>
                    <span style={{ fontSize: '12px', fontWeight: '600' }}>{item.qty}</span>
                    <button style={{ width: '24px', height: '24px', borderRadius: '50%', border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: '#fff' }} onClick={() => updateQuantity(item.id, 1)}>+</button>
                    <button style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#e44', fontSize: '12px', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                </div>
                <span className="summary-item-price">${item.price * item.qty}</span>
              </div>
            ))}
          </div>

          <div className="promo-code-row">
            <input
              type="text"
              placeholder="Promo code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
            />
            <button className="promo-apply-btn" onClick={handleApplyPromo}>
              {promoApplied ? '✓ Applied' : 'Apply'}
            </button>
          </div>

          <div className="summary-line">
            <span className="label">Subtotal</span>
            <span className="value">${subtotal}</span>
          </div>
          <div className="summary-line">
            <span className="label">Shipping</span>
            <span className="value">${shipping}</span>
          </div>
          {promoApplied && (
            <div className="summary-line discount">
              <span className="label">Discount (10%)</span>
              <span className="value">-${discount}</span>
            </div>
          )}
          <div className="summary-line total">
            <span className="label">Total</span>
            <span className="value">${total}</span>
          </div>

          <button className="place-order-btn" disabled={isSubmitting} onClick={() => {
            if (step < 3) {
              setStep(step + 1);
            } else {
              submitOrder();
            }
          }}>
            {step < 3 ? (
              <>Continue <span className="icon">arrow_forward</span></>
            ) : (
              <><span className="icon">lock</span> {isSubmitting ? 'Processing...' : 'Place Order'}</>
            )}
          </button>

          <div className="secure-badge">
            <span className="icon">verified_user</span>
            Secure SSL Encrypted Payment
          </div>
        </div>
      </div>
      )}
    </div>
  );
}

export default Checkout;
