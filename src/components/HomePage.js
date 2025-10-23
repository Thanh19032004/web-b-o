import React, { useState, useEffect } from 'react';
import ArticleCard from './ArticleCard';
import LiveStream from './LiveStream';
import { fetchAllArticles } from '../services/mockRSSService';
import './HomePage.css';

const HomePage = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadArticles = async () => {
      try {
        setLoading(true);
        const allArticles = await fetchAllArticles();
        setArticles(allArticles);
      } catch (err) {
        console.error('Error loading articles:', err);
        setError('Không thể tải bài viết. Vui lòng thử lại sau.');
      } finally {
        setLoading(false);
      }
    };

    loadArticles();
  }, []);

  const filteredArticles = articles;

  if (loading) {
    return (
      <div className="homepage">
        <div className="container">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Đang tải bài viết...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="homepage">
        <div className="container">
          <div className="error-container">
            <p className="error-message">{error}</p>
            <button onClick={() => window.location.reload()} className="retry-button">
              Thử lại
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="homepage">
      <div className="container">
        <LiveStream />
        
        {filteredArticles.length > 0 && (
          <section className="featured-section">
            <div className="featured-article">
              <ArticleCard article={filteredArticles[0]} size="large" featured={true} />
            </div>
          </section>
        )}

        <section className="main-content">
          <div className="content-grid">
            <div className="main-column">
              <h2 className="section-title">Tin tức mới nhất</h2>
              <div className="articles-grid">
                {filteredArticles.length > 1 ? filteredArticles.slice(1, 7).map(article => (
                  <ArticleCard key={article.id} article={article} />
                )) : (
                  <p>Không có bài viết nào trong danh mục này.</p>
                )}
              </div>
            </div>

            <div className="sidebar">
              <div className="sidebar-section">
                <h3 className="sidebar-title">Tin hot</h3>
                <div className="hot-articles">
                  {filteredArticles.length > 0 ? filteredArticles.slice(0, 8).map((article, index) => (
                    <div key={article.id} className="hot-article">
                      <span className="hot-number">{index + 1}</span>
                      <div className="hot-content">
                        <h4>
                          <a href={article.link} target="_blank" rel="noopener noreferrer">{article.title}</a>
                        </h4>
                        <div className="hot-meta">
                          <span className="category">{article.category}</span>
                          <span className="date">{new Date(article.publishDate).toLocaleDateString('vi-VN')}</span>
                        </div>
                      </div>
                    </div>
                  )) : (
                    <p>Không có bài viết nào.</p>
                  )}
                </div>
              </div>

              <div className="sidebar-section">
                <h3 className="sidebar-title">Editor's Pick</h3>
                <div className="editor-pick">
                  {filteredArticles[1] && <ArticleCard article={filteredArticles[1]} size="small" />}
                </div>
              </div>
            </div>
          </div>
        </section>

        {filteredArticles.length > 7 && (
          <section className="more-articles">
            <h2 className="section-title">Xem thêm</h2>
            <div className="more-grid">
              {filteredArticles.slice(7, 13).map(article => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default HomePage;
