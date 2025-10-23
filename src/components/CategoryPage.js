import React, { useState, useEffect } from 'react';
import ArticleCard from './ArticleCard';
import { fetchRSSFeed } from '../services/mockRSSService';
import './CategoryPage.css';

const CategoryPage = ({ category }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [feedInfo, setFeedInfo] = useState(null);

  useEffect(() => {
    const loadCategoryArticles = async () => {
      try {
        setLoading(true);
        const feedData = await fetchRSSFeed(category);
        setArticles(feedData.articles);
        setFeedInfo(feedData);
      } catch (err) {
        console.error('Error loading category articles:', err);
        setError('Không thể tải bài viết. Vui lòng thử lại sau.');
      } finally {
        setLoading(false);
      }
    };

    loadCategoryArticles();
  }, [category]);

  const getCategoryTitle = (categoryKey) => {
    const categoryMap = {
      'star': 'Star',
      'cine': 'Ciné',
      'musik': 'Musik',
      'beauty-fashion': 'Beauty & Fashion',
      'doi-song': 'Đời sống',
      'money-z': 'Money-Z',
      'an-quay-di': 'Ăn - Quẩy - Đi',
      'xa-hoi': 'Xã hội',
      'suc-khoe': 'Sức khỏe',
      'tek-life': 'Tek-life',
      'hoc-duong': 'Học đường',
      'xem-mua-luon': 'Xem Mua Luôn',
      'video': 'Video'
    };
    return categoryMap[categoryKey] || categoryKey;
  };

  if (loading) {
    return (
      <div className="category-page">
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
      <div className="category-page">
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
    <div className="category-page">
      <div className="container">
        {articles.length > 0 && (
          <section className="featured-section">
            <div className="featured-article">
              <ArticleCard article={articles[0]} size="large" featured={true} />
            </div>
          </section>
        )}

        <section className="articles-section">
          <div className="articles-grid">
            {articles.length > 1 ? articles.slice(1).map(article => (
              <ArticleCard key={article.id} article={article} />
            )) : (
              <p className="no-articles">Không có bài viết nào trong danh mục này.</p>
            )}
          </div>
        </section>

        {articles.length > 10 && (
          <div className="load-more-section">
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
