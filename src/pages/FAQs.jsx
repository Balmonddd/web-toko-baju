import React, { useState, useEffect } from 'react';
import './FAQs.css';

const categories = ['All', 'Orders', 'Shipping', 'Returns', 'Payments', 'Products'];

const faqs = [
  // Orders
  {
    category: 'Orders',
    q: 'How do I place an order?',
    a: 'Browse our collections, select your size and color, then click "Add to Cart". When you\'re ready, head to the cart and click "Checkout" to complete your purchase securely.',
  },
  {
    category: 'Orders',
    q: 'Can I modify or cancel my order after placing it?',
    a: 'Orders can be modified or cancelled within 1 hour of placement. After that, they are processed for fulfillment. Please contact our support team immediately if you need to make changes.',
  },
  {
    category: 'Orders',
    q: 'How do I track my order?',
    a: 'Once your order ships, you\'ll receive an email with a tracking number. You can use this to monitor your delivery on the carrier\'s website in real time.',
  },

  // Shipping
  {
    category: 'Shipping',
    q: 'Which countries do you ship to?',
    a: 'We ship to over 40 countries worldwide. During checkout, enter your address to confirm availability and see estimated delivery times for your location.',
  },
  {
    category: 'Shipping',
    q: 'How long does delivery take?',
    a: 'Standard delivery takes 5–10 business days. Express delivery (2–3 business days) is available at checkout for most regions. International orders may take up to 15 business days.',
  },
  {
    category: 'Shipping',
    q: 'Is free shipping available?',
    a: 'Yes! Orders over Rp 500.000 qualify for free standard shipping within Indonesia. For international orders, free shipping applies on orders above $75 USD.',
  },

  // Returns
  {
    category: 'Returns',
    q: 'What is your return policy?',
    a: 'We accept returns within 30 days of delivery. Items must be unworn, unwashed, and have original tags attached. Sale items are final sale and cannot be returned.',
  },
  {
    category: 'Returns',
    q: 'How do I initiate a return?',
    a: 'Email our support team at support@lumvo.com with your order number and reason for return. We\'ll send you a prepaid shipping label within 24 hours.',
  },
  {
    category: 'Returns',
    q: 'How long does a refund take?',
    a: 'Once we receive and inspect your return, refunds are processed within 3–5 business days. The funds typically appear in your account within 7–10 business days depending on your bank.',
  },

  // Payments
  {
    category: 'Payments',
    q: 'What payment methods do you accept?',
    a: 'We accept Visa, Mastercard, PayPal, Apple Pay, Google Pay, and bank transfers. All transactions are encrypted and secured with industry-standard SSL technology.',
  },
  {
    category: 'Payments',
    q: 'Is my payment information safe?',
    a: 'Absolutely. We never store your full card details. All payment processing is handled by PCI-DSS compliant providers, and your data is encrypted end-to-end.',
  },
  {
    category: 'Payments',
    q: 'Do you offer installment payments?',
    a: 'Yes, we partner with select Buy Now Pay Later services. During checkout, eligible customers will see installment options available based on their region.',
  },

  // Products
  {
    category: 'Products',
    q: 'How do I find the right size?',
    a: 'Each product page includes a detailed size guide. We recommend measuring your chest, waist, and hips and comparing to the chart. When in doubt, size up for a relaxed fit.',
  },
  {
    category: 'Products',
    q: 'Are your products ethically made?',
    a: 'Yes. Every LUMVO piece is manufactured in certified ethical facilities. We audit all our partners regularly to ensure fair wages, safe conditions, and sustainable practices.',
  },
  {
    category: 'Products',
    q: 'How should I care for my LUMVO garments?',
    a: 'Care instructions are printed on each garment label. As a general rule, wash at 30°C, avoid tumble drying, and iron on a low setting. This extends the life of every piece.',
  },
];

function FAQItem({ faq }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? 'faq-open' : ''}`}>
      <button
        className="faq-question"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span>{faq.q}</span>
        <span className="faq-icon icon">{open ? 'remove' : 'add'}</span>
      </button>
      <div className="faq-answer-wrap" style={{ maxHeight: open ? '400px' : '0' }}>
        <p className="faq-answer">{faq.a}</p>
      </div>
    </div>
  );
}

function FAQs() {
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filtered =
    activeCategory === 'All'
      ? faqs
      : faqs.filter((f) => f.category === activeCategory);

  return (
    <main className="faqs-page">
      {/* ── HERO ── */}
      <section className="faqs-hero">
        <span className="about-eyebrow">Support</span>
        <h1>Frequently Asked<br /><em>Questions</em></h1>
        <p>Everything you need to know about LUMVO — from orders to returns.</p>
      </section>

      {/* ── CATEGORIES ── */}
      <div className="faqs-categories">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`faq-cat-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ── FAQ LIST ── */}
      <section className="faqs-list">
        {filtered.length === 0 ? (
          <p className="faqs-empty">No questions in this category.</p>
        ) : (
          filtered.map((faq, i) => <FAQItem key={i} faq={faq} />)
        )}
      </section>

      {/* ── CONTACT CTA ── */}
      <section className="faqs-contact">
        <div className="faqs-contact-card">
          <span className="icon faqs-contact-icon">support_agent</span>
          <h2>Still have questions?</h2>
          <p>Our support team is available Monday–Friday, 9am–6pm WIB.</p>
          <div className="faqs-contact-actions">
            <a href="mailto:support@lumvo.com" className="faqs-contact-btn primary">
              <span className="icon">mail</span> Email Us
            </a>
            <a href="tel:+6281234567890" className="faqs-contact-btn secondary">
              <span className="icon">call</span> Call Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default FAQs;
