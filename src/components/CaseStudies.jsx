import React, { useState, useEffect, useRef } from 'react';
import './CaseStudies.css';

const caseStudies = [
  {
    category: 'GETTING STARTED',
    title: 'How we help brand reach out to more people',
    client: 'Zoomerr',
  },
  {
    category: 'DIGITAL TRANSFORMATION',
    title: 'Building a complete digital banking experience from scratch',
    client: 'SmartFinder',
  },
  {
    category: 'CORE BANKING',
    title: 'Modernizing legacy infrastructure for a leading financial institution',
    client: 'SHELLS',
  },
  {
    category: 'OPEN BANKING',
    title: 'Seamless API integration enabling new revenue streams',
    client: 'kontrastr',
  },
];

const N7Icon = () => (
  <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%'}}>
    <rect width="200" height="200" rx="12" fill="#0d2040"/>
    {[
      [10, 10], [110, 10], [10, 110], [110, 110]
    ].map(([x, y], i) => (
      <g key={i} transform={`translate(${x}, ${y})`}>
        <path
          d="M40 0 Q50 10 40 20 Q50 30 40 40 Q50 50 40 60 Q50 70 40 80"
          stroke="#1a6ef5" strokeWidth="0" fill="none"
        />
        <path
          d="M80 40 L60 20 L40 0 L20 20 L0 40 L20 60 L40 80 L60 60 Z"
          fill="#1a6ef5"
          opacity="0.9"
        />
        <circle cx="40" cy="40" r="14" fill="#0d2040"/>
        <path d="M28 40 L40 28 L52 40 L40 52 Z" fill="#1a6ef5" opacity="0.6"/>
      </g>
    ))}
  </svg>
);

const CaseStudies = () => {
  const [current, setCurrent] = useState(0);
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

  const prev = () => setCurrent(c => (c - 1 + caseStudies.length) % caseStudies.length);
  const next = () => setCurrent(c => (c + 1) % caseStudies.length);

  const cs = caseStudies[current];

  return (
    <section className="casestudies" id="case-studies" ref={sectionRef}>
      <div className="container">
        <h2 className="casestudies__title reveal">Our Case Studies</h2>

        <div className="casestudies__slider reveal" style={{animationDelay:'0.1s'}}>
          {/* Image */}
          <div className="casestudies__img">
            <N7Icon />
          </div>

          {/* Content */}
          <div className="casestudies__content">
            <span className="casestudies__category">{cs.category}</span>
            <h3 className="casestudies__case-title">{cs.title}</h3>
            <div className="casestudies__client">
              <div className="casestudies__client-icon">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M5 8L7 10L11 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <span>{cs.client}</span>
            </div>
            <a href="#" className="btn-outline casestudies__read-btn">READ MORE</a>
          </div>
        </div>

        {/* Controls */}
        <div className="casestudies__controls reveal" style={{animationDelay:'0.2s'}}>
          <div className="casestudies__nav">
            <button className="casestudies__nav-btn" onClick={prev} aria-label="Previous">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M12 4L6 10L12 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <div className="casestudies__dots">
              {caseStudies.map((_, i) => (
                <button
                  key={i}
                  className={`casestudies__dot ${i === current ? 'casestudies__dot--active' : ''}`}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button className="casestudies__nav-btn" onClick={next} aria-label="Next">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M8 4L14 10L8 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          <a href="#" className="casestudies__view-all">
            VIEW ALL
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
              <path d="M1 5H15M10 1L15 5L10 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
