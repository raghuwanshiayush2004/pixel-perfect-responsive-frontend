import React from 'react';
import './Footer.css';

const offices = [
  {
    city: 'London',
    address: 'Linktia Infosystems Ltd – CB7, 26 Main Road Sundridge, TN14 6EP, England, United Kingdom.',
  },
  {
    city: 'Dubai',
    address: 'Linktia Infosystems Ltd – CB7, Jumeirah Business, Center 5 Cluster W, Jumeirah Lakes Towers, Dubai, United Arab Emirates',
  },
  {
    city: 'London',
    address: 'Linktia Infosystems Ltd – CB7, Nirmal, Anand Nagar, Suncity Road, Pune, Maharashtra, 411041, India',
  },
];

const footerLinks = {
  Solutions: [
    'Core Banking CB7',
    'Digital Banking N7',
    'Open Banking',
    'Loan Origination System',
    'Loan Management System',
    'Digital Transformation',
  ],
  'N7 Banking': [
    'About Us',
    'Solutions',
    'Contact',
    'Company',
    'Careers',
    'Insights',
    'Core Team',
    'Brand Center',
  ],
  'Our Socials': ['LinkedIn', 'X'],
};

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        {/* Top: Logo + Offices */}
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-n">N</span>
              <span className="footer__logo-7">7</span>
            </div>
          </div>
          <div className="footer__offices">
            {offices.map((o, i) => (
              <div key={i} className="footer__office">
                <h4 className="footer__office-city">{o.city}</h4>
                <p className="footer__office-addr">{o.address}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="gradient-divider" style={{margin:'40px 0'}} />

        {/* Bottom: Links */}
        <div className="footer__links">
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section} className="footer__link-col">
              <h4 className="footer__link-heading">{section}</h4>
              {links.map((link, i) => (
                <a key={i} href="#" className="footer__link">
                  {link}
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                    <path d="M1 5H13M9 1L13 5L9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="gradient-divider" style={{margin:'40px 0'}} />

        {/* Copyright */}
        <p className="footer__copyright">
          Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as Commercial Brand] —
          [Registered under the Companies Act 2006 in England and Wales | Number of Incorporation 13100992]
        </p>
      </div>
    </footer>
  );
};

export default Footer;
