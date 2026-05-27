import React, { useEffect, useRef } from 'react';
import './Solutions.css';

const solutions = [
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M18 4L32 10V18C32 25.4 25.8 31.4 18 33C10.2 31.4 4 25.4 4 18V10L18 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M12 18L16 22L24 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    name: 'Core Banking CB7',
    description: 'CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.',
    link: '#',
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <circle cx="9" cy="9" r="5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="27" cy="9" r="5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="9" cy="27" r="5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="27" cy="27" r="5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M14 9H22M9 14V22M27 14V22M14 27H22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    name: 'Digital Banking N7',
    description: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients.',
    link: '#',
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="18" r="14" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M18 4C18 4 10 10 10 18C10 26 18 32 18 32" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M18 4C18 4 26 10 26 18C26 26 18 32 18 32" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M4 18H32" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    name: 'Open Banking',
    description: 'Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.',
    link: '#',
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M6 28L14 20L20 26L30 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 8H32V28H4V8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M10 8V5M26 8V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    name: 'Loan Origination System',
    badge: 'NBFC',
    description: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed.',
    link: '#',
  },
];

const Solutions = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.1 }
    );
    const el = sectionRef.current;
    if (el) el.querySelectorAll('.reveal').forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="solutions" id="solutions" ref={sectionRef}>
      <div className="solutions__bg-glow" />
      <div className="container solutions__container">
        {/* Left header */}
        <div className="solutions__header">
          <h2 className="solutions__title reveal">
            All of our solutions are<br />tailor-made to your needs
          </h2>
          <a href="#demo" className="btn-outline reveal" style={{animationDelay:'0.15s', alignSelf:'flex-start'}}>
            REQUEST DEMO
          </a>
        </div>

        {/* Right grid */}
        <div className="solutions__grid">
          {solutions.map((sol, i) => (
            <div
              className="solutions__card reveal"
              key={i}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {sol.badge && <span className="solutions__badge">{sol.badge}</span>}
              <div className="solutions__card-icon">{sol.icon}</div>
              <h3 className="solutions__card-name">{sol.name}</h3>
              <p className="solutions__card-desc">{sol.description}</p>
              <a href={sol.link} className="solutions__card-link">
                LEARN MORE
                <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
                  <path d="M1 5H15M10 1L15 5L10 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
