import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solutions = [
    { name: 'Core Banking CB7', desc: 'Complete banking infrastructure' },
    { name: 'Digital Banking N7', desc: 'Full digital banking suite' },
    { name: 'Open Banking', desc: 'API-powered banking' },
    { name: 'Loan Origination System', desc: 'NBFC lending solution' },
    { name: 'Loan Management System', desc: 'End-to-end loan management' },
    { name: 'Digital Transformation', desc: 'Modernize your bank' },
  ];

  const resources = [
    { name: 'Insights', desc: 'Latest fintech articles' },
    { name: 'Case Studies', desc: 'Real client success stories' },
    { name: 'Documentation', desc: 'Technical resources' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#" className="navbar__logo">
          <span className="navbar__logo-text">N7</span>
        </a>

        <div className="navbar__links">
          <div
            className="navbar__dropdown"
            onMouseEnter={() => setSolutionsOpen(true)}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <button className="navbar__link">
              SOLUTIONS
              <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
                <path d="M1 1L7 7L13 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
            {solutionsOpen && (
              <div className="navbar__dropdown-menu">
                {solutions.map((s, i) => (
                  <a key={i} href="#solutions" className="navbar__dropdown-item">
                    <span className="navbar__dropdown-name">{s.name}</span>
                    <span className="navbar__dropdown-desc">{s.desc}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <div
            className="navbar__dropdown"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <button className="navbar__link">
              RESOURCES
              <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
                <path d="M1 1L7 7L13 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
            {resourcesOpen && (
              <div className="navbar__dropdown-menu">
                {resources.map((r, i) => (
                  <a key={i} href="#insights" className="navbar__dropdown-item">
                    <span className="navbar__dropdown-name">{r.name}</span>
                    <span className="navbar__dropdown-desc">{r.desc}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="#about" className="navbar__link">ABOUT US</a>
        </div>

        <a href="#demo" className="navbar__cta btn-outline">REQUEST DEMO</a>

        <button
          className={`navbar__hamburger ${mobileOpen ? 'open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile ${mobileOpen ? 'navbar__mobile--open' : ''}`}>
        <a href="#solutions" className="navbar__mobile-link" onClick={() => setMobileOpen(false)}>Solutions</a>
        <a href="#insights" className="navbar__mobile-link" onClick={() => setMobileOpen(false)}>Resources</a>
        <a href="#about" className="navbar__mobile-link" onClick={() => setMobileOpen(false)}>About Us</a>
        <a href="#demo" className="btn-primary" style={{marginTop:'16px',textAlign:'center'}} onClick={() => setMobileOpen(false)}>REQUEST DEMO</a>
      </div>
    </nav>
  );
};

export default Navbar;
