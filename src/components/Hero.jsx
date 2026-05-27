import React, { useEffect, useRef } from 'react';
import './Hero.css';

const BankingCard = () => (
  <div className="hero__card hero__card--main animate-float">
    <div className="hero__card-header">
      <div className="hero__card-avatar">
        <div className="hero__card-avatar-img">TK</div>
      </div>
      <div className="hero__card-user">
        <span className="hero__card-name">Toni Kross</span>
        <span className="hero__card-greeting">Good Morning</span>
      </div>
      <div className="hero__card-bell">
        <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
          <path d="M8 0C8 0 3 3 3 9V13L1 15V16H15V15L13 13V9C13 3 8 0 8 0Z" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/>
          <path d="M6 16C6 17.1 6.9 18 8 18C9.1 18 10 17.1 10 16" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/>
        </svg>
      </div>
    </div>
    <div className="hero__card-balance-label">Total balance</div>
    <div className="hero__card-balance">$42,295.00 USD</div>
    <div className="hero__card-actions">
      <div className="hero__card-action">
        <div className="hero__card-action-icon">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M9 1V17M1 9H17" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        <span>Fund Transfer</span>
      </div>
      <div className="hero__card-action">
        <div className="hero__card-action-icon">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="8" stroke="white" strokeWidth="1.5"/>
            <path d="M9 5V9L12 12" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        <span>Add Money</span>
      </div>
      <div className="hero__card-action">
        <div className="hero__card-action-icon">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <rect x="1" y="1" width="6" height="6" rx="1.5" stroke="white" strokeWidth="1.5"/>
            <rect x="11" y="1" width="6" height="6" rx="1.5" stroke="white" strokeWidth="1.5"/>
            <rect x="1" y="11" width="6" height="6" rx="1.5" stroke="white" strokeWidth="1.5"/>
            <rect x="11" y="11" width="6" height="6" rx="1.5" stroke="white" strokeWidth="1.5"/>
          </svg>
        </div>
        <span>More</span>
      </div>
    </div>
  </div>
);

const ActivityCard = () => (
  <div className="hero__card hero__card--activity">
    <div className="hero__activity-title">Recent activity</div>
    <div className="hero__activity-tabs">
      <button className="hero__tab">This Day</button>
      <button className="hero__tab hero__tab--active">This Week</button>
      <button className="hero__tab">This Month</button>
      <button className="hero__tab">6 Month</button>
    </div>
    <div className="hero__activity-item">
      <div className="hero__activity-icon hero__activity-icon--out">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 12L12 2M12 2H5M12 2V9" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>
      <div className="hero__activity-info">
        <span className="hero__activity-name">To Jin · Work</span>
        <span className="hero__activity-date">12 Jun 2022</span>
      </div>
      <span className="hero__activity-amount hero__activity-amount--neg">-$59</span>
    </div>
  </div>
);

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.1 }
    );
    const el = heroRef.current;
    if (el) el.querySelectorAll('.reveal').forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const trustedBrands = ['SHELLS', 'SmartFinder', 'Zoomerr', 'ArtVenue', 'kontrastr', 'WAVESMARATHON'];

  return (
    <section className="hero" id="home" ref={heroRef}>
      {/* Background glow */}
      <div className="hero__bg-glow hero__bg-glow--1" />
      <div className="hero__bg-glow hero__bg-glow--2" />

      <div className="container hero__container">
        {/* Left */}
        <div className="hero__content">
          <h1 className="hero__headline reveal">
            The new foundation<br />of modern banking
          </h1>
          <p className="hero__subtext reveal" style={{animationDelay:'0.15s'}}>
            We drive innovation and growth, provide seamless<br />
            customer experience and operational excellence
          </p>
          <div className="hero__ctas reveal" style={{animationDelay:'0.3s'}}>
            <a href="#demo" className="btn-primary">REQUEST DEMO</a>
            <a href="#contact" className="btn-outline">CONTACT US</a>
          </div>
        </div>

        {/* Right – floating UI cards */}
        <div className="hero__visual reveal" style={{animationDelay:'0.2s'}}>
          {/* Background photo placeholder */}
          <div className="hero__photo-bg">
            <div className="hero__photo-overlay" />
            <div className="hero__photo-person" />
          </div>
          <BankingCard />
          <ActivityCard />
        </div>
      </div>

      {/* Trusted By */}
      <div className="hero__trusted">
        <div className="container">
          <p className="hero__trusted-label">Trusted By:</p>
          <div className="hero__trusted-logos">
            {trustedBrands.map((brand, i) => (
              <span key={i} className="hero__trusted-logo">{brand}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
