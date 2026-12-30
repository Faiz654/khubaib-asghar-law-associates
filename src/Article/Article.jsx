import React from 'react';
import './Article.css';

const articles = [
  {
    id: 1,
    category: 'FAMILY LAW',
    date: 'May 15, 2025',
    title: 'How to Protect Your Rights in a Divorce Case',
    bgImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 2,
    category: 'BUSINESS LAW',
    date: 'May 8, 2025',
    title: '5 Legal Mistakes Startups Should Avoid',
    bgImage: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 3,
    category: 'PERSONAL INJURY',
    date: 'Apr 28, 2025',
    title: 'Steps to Take After a Car Accident',
    bgImage: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=600',
  },
];

export default function Article() {
  return (
    <section className="articles-section">
      <div className="articles-container">
        
        {/* Header */}
        <div className="articles-header">
          <div>
            <span className="articles-subtitle">LEGAL INSIGHTS</span>
            <h2 className="articles-title">Latest Articles</h2>
          </div>
          <a href="#" className="view-all-link">
            View All Articles <span>→</span>
          </a>
        </div>

        {/* Cards Grid */}
        <div className="articles-grid">
          {articles.map((item) => (
            <div key={item.id} className="article-card">
              <img src={item.bgImage} alt={item.title} className="article-bg-img" />
              <div className="article-overlay"></div>

              <div className="article-content">
                <div className="article-meta">
                  <span className="article-badge">{item.category}</span>
                  <span className="article-date">{item.date}</span>
                </div>
                <h3 className="article-card-title">{item.title}</h3>
                <a href="#" className="read-more-btn">
                  Read More <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}