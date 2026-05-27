import React, { useEffect, useRef } from 'react';
import './Insights.css';

const articles = [
  {
    category: 'GETTING STARTED',
    title: 'How to transition from a traditional to a digital bank',
    author: 'David Grohl',
    date: '17/08/24',
    featured: true,
  },
  {
    category: 'GETTING STARTED',
    title: 'How to transition from a traditional to a digital bank',
    author: 'David Grohl',
    date: '17/08/24',
  },
  {
    category: 'GETTING STARTED',
    title: 'How to transition from a traditional to a digital bank',
    author: 'David Grohl',
    date: '17/08/24',
  },
];

const N7PatternIcon = () => (
  <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%'}}>
    {[0,1,2,3].map(row =>
      [0,1].map(col => (
        <g key={`${row}-${col}`} transform={`translate(${col*100+10}, ${Math.floor(row/2)*100+10})`}>
          <path
            d="M40 0 L80 0 L80 20 L60 40 L80 60 L80 80 L40 80 L40 60 L60 40 L40 20 Z"
            fill="#1a6ef5"
            opacity="0.9"
          />
          <path
            d="M0 40 L20 60 L0 80 Z"
            fill="#0d4dc4"
          />
        </g>
      ))
    )}
  </svg>
);

const Insights = () => {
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
    <section className="insights" id="insights" ref={sectionRef}>
      <div className="container insights__container">
        {/* Header */}
        <div className="insights__header">
          <div className="insights__header-left">
            <h2 className="insights__title reveal">
              Get yourself up-to-speed on<br />all the things happening in<br />fintech
            </h2>
            <a href="#" className="btn-outline reveal" style={{animationDelay:'0.15s', alignSelf:'flex-start'}}>
              INSIGHTS
            </a>
          </div>

          {/* Featured article */}
          <div className="insights__featured reveal" style={{animationDelay:'0.2s'}}>
            <div className="insights__featured-img">
              <N7PatternIcon />
            </div>
            <div className="insights__featured-content">
              <span className="insights__category">{articles[0].category}</span>
              <h3 className="insights__featured-title">{articles[0].title}</h3>
              <div className="insights__meta">
                <span>{articles[0].author}</span>
                <span>{articles[0].date}</span>
              </div>
              <a href="#" className="btn-outline insights__read-btn">READ MORE</a>
            </div>
          </div>
        </div>

        {/* Cards row */}
        <div className="insights__cards">
          {articles.slice(1).map((article, i) => (
            <div
              className="insights__card reveal"
              key={i}
              style={{ animationDelay: `${0.15 * (i + 1)}s` }}
            >
              <div className="insights__card-img">
                <N7PatternIcon />
              </div>
              <div className="insights__card-body">
                <span className="insights__category">{article.category}</span>
                <h3 className="insights__card-title">{article.title}</h3>
                <div className="insights__meta">
                  <span>{article.author}</span>
                  <span>{article.date}</span>
                </div>
                <a href="#" className="btn-outline insights__read-btn">READ MORE</a>
              </div>
            </div>
          ))}
        </div>

        <div className="insights__read-all reveal">
          <a href="#" className="insights__read-all-link">
            READ ALL INSIGHTS
            <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
              <path d="M1 6H17M12 1L17 6L12 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Insights;
