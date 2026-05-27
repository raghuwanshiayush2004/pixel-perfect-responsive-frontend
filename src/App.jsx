import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import Insights from './components/Insights';
import CaseStudies from './components/CaseStudies';
import CTA from './components/CTA';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <div className="gradient-divider" />
        <Solutions />
        <div className="gradient-divider" />
        <Insights />
        <div className="gradient-divider" />
        <CaseStudies />
        <div className="gradient-divider" />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
