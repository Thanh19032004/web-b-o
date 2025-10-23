import React from 'react';
import { Link } from 'react-router-dom';
import './ArticleCard.css';

const ArticleCard = ({ article, featured = false, size = 'medium' }) => {
  if (!article) {
    return null;
  }

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const ArticleLink = Link;
  const linkProps = { to: `/article/${article.id}`, onClick: handleClick };

  return (
    <article className={`article-card ${featured ? 'featured' : ''} ${size}`}>
      <ArticleLink className="article-link" {...linkProps}>
        <div className="article-image">
          <img 
            src={article.image || '/anhgoc1.jpg'} 
            alt={article.title}
            onError={(e) => {
              e.target.src = '/anhgoc1.jpg';
            }}
          />
          {featured && <div className="featured-badge">Nổi bật</div>}
        </div>
        <div className="article-content">
          <div className="category-tag">{article.category}</div>
          <h3 className="article-title">{article.title}</h3>
          {size !== 'small' && (
            <p className="article-excerpt">{article.excerpt}</p>
          )}
          <div className="article-meta">
            <span className="author">{article.author}</span>
            <span className="separator">•</span>
            <span className="read-time">{article.readTime}</span>
            {article.publishDate && (
              <>
                <span className="separator">•</span>
                <span className="publish-date">{new Date(article.publishDate).toLocaleDateString('vi-VN')}</span>
              </>
            )}
          </div>
        </div>
      </ArticleLink>
    </article>
  );
};

export default ArticleCard;
