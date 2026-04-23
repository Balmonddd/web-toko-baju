import React, { useEffect, useRef } from 'react';
import './About.css';

const stats = [
  { value: '12+', label: 'Years of Craft' },
  { value: '80K+', label: 'Happy Customers' },
  { value: '500+', label: 'Curated Styles' },
  { value: '40+', label: 'Countries Shipped' },
];

const values = [
  {
    icon: 'diamond',
    title: 'Timeless Quality',
    desc: 'Every piece is crafted from premium, sustainably-sourced materials that are built to last well beyond trends.',
  },
  {
    icon: 'eco',
    title: 'Sustainable Fashion',
    desc: 'We partner with ethical manufacturers who share our commitment to a cleaner, fairer planet.',
  },
  {
    icon: 'palette',
    title: 'Distinct Aesthetic',
    desc: 'Our designs sit at the intersection of minimalist elegance and bold self-expression.',
  },
  {
    icon: 'favorite',
    title: 'Made for Everyone',
    desc: 'Inclusive sizing and styles across Men, Women, and Children — fashion belongs to all.',
  },
];

const team = [
  { name: 'Aria Lumina', role: 'Founder & Creative Director', initial: 'A' },
  { name: 'Marco Velden', role: 'Head of Design', initial: 'M' },
  { name: 'Seona Park', role: 'Sustainability Lead', initial: 'S' },
  { name: 'Dev Rathore', role: 'Brand Strategist', initial: 'D' },
];

function About() {
  const heroRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const el = heroRef.current;
    if (el) {
      setTimeout(() => el.classList.add('hero-visible'), 50);
    }
  }, []);

  return (
    <main className="about-page">
      {/* ── HERO ── */}
      <section className="about-hero" ref={heroRef}>
        <div className="about-hero-bg" aria-hidden="true" />
        <div className="about-hero-content">
          <span className="about-eyebrow">Our Story</span>
          <h1 className="about-title">
            Dressed in <em>Purpose</em>,<br />Designed for Life.
          </h1>
          <p className="about-subtitle">
            LUMVO began as a quiet idea in a small studio: clothing that doesn't
            compromise — on style, on quality, or on the world we share.
          </p>
        </div>
        <div className="about-hero-scroll-hint" aria-hidden="true">
          <span className="icon">keyboard_arrow_down</span>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="about-stats">
        {stats.map((s) => (
          <div className="stat-card" key={s.label}>
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* ── MISSION ── */}
      <section className="about-mission">
        <div className="mission-text">
          <span className="about-eyebrow">Our Mission</span>
          <h2>Fashion as a force<br />for good.</h2>
          <p>
            We believe that what you wear is an extension of who you are. LUMVO
            exists to give that expression meaning — through thoughtful design,
            responsible sourcing, and a genuine respect for the people who wear
            our clothes and the people who make them.
          </p>
          <p>
            From the first sketch to the final stitch, every decision is guided
            by one question: <strong>"Does this serve the person wearing it?"</strong>
          </p>
        </div>
        <div className="mission-visual">
          <div className="mission-card mission-card-1">
            <span className="icon mission-icon">apparel</span>
            <span>Ethically Made</span>
          </div>
          <div className="mission-card mission-card-2">
            <span className="icon mission-icon">local_shipping</span>
            <span>Worldwide Delivery</span>
          </div>
          <div className="mission-card mission-card-3">
            <span className="icon mission-icon">verified</span>
            <span>Quality Certified</span>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="about-values">
        <div className="section-header">
          <span className="about-eyebrow">What We Stand For</span>
          <h2>Our Core Values</h2>
        </div>
        <div className="values-grid">
          {values.map((v) => (
            <div className="value-card" key={v.title}>
              <div className="value-icon-wrap">
                <span className="icon">{v.icon}</span>
              </div>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="about-team">
        <div className="section-header">
          <span className="about-eyebrow">The Minds Behind LUMVO</span>
          <h2>Meet the Team</h2>
        </div>
        <div className="team-grid">
          {team.map((member) => (
            <div className="team-card" key={member.name}>
              <div className="team-avatar">{member.initial}</div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="about-cta">
        <h2>Ready to find your style?</h2>
        <p>Explore our latest collections, curated just for you.</p>
        <a href="/" className="cta-btn">Shop Now</a>
      </section>
    </main>
  );
}

export default About;
