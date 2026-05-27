import React, { useEffect, useRef } from 'react';
import './CTA.css';

const CTA = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.2 }
    );
    const el = sectionRef.current;
    if (el) el.querySelectorAll('.reveal').forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="cta-section" id="demo" ref={sectionRef}>
      <div className="container cta-section__container">
        <div className="cta-section__content">
          <h2 className="cta-section__title reveal">
            Take the full advantage of<br />going paper-less now.
          </h2>
          <p className="cta-section__sub reveal" style={{animationDelay:'0.1s'}}>
            CB7 helps your financial institution improve the client experience,<br />
            automate and optimize procedures, simplify banking operations
          </p>
        </div>
        <div className="cta-section__actions reveal" style={{animationDelay:'0.2s'}}>
          <a href="#contact" className="btn-outline">CONTACT US</a>
          <a href="#demo" className="btn-primary">REQUEST DEMO</a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
