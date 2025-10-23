import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { articles } from '../data/articles';
import { fetchAllArticles } from '../services/mockRSSService';
import './ArticleDetail.css';

const ArticleDetail = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    const loadArticle = async () => {
      try {
        setLoading(true);
        
        const allArticles = await fetchAllArticles();
        let foundArticle = allArticles.find(article => article.id === id);
        
        if (!foundArticle) {
          foundArticle = articles.find(article => article.id === parseInt(id));
        }
        
        setArticle(foundArticle);
        
        const related = allArticles
          .filter(relatedArticle => 
            relatedArticle.id !== id && 
            relatedArticle.category === foundArticle?.category
          )
          .slice(0, 6);
        
        setRelatedArticles(related);
      } catch (error) {
        console.error('Error loading article:', error);
        const foundArticle = articles.find(article => article.id === parseInt(id));
        setArticle(foundArticle);
        setRelatedArticles(articles.filter(relatedArticle => 
          relatedArticle.id !== parseInt(id) && 
          relatedArticle.category === foundArticle?.category
        ).slice(0, 6));
      } finally {
        setLoading(false);
      }
    };

    loadArticle();
  }, [id]);

  if (loading) {
    return (
      <div className="article-detail">
        <div className="container">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Đang tải bài viết...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="article-detail">
        <div className="container">
          <div className="not-found">
            <h2>Không tìm thấy bài viết</h2>
            <p>Bài viết bạn đang tìm kiếm không tồn tại.</p>
            <Link to="/" className="btn btn-primary">Về trang chủ</Link>
          </div>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="article-detail">
      <div className="container">
        <div className="article-layout">
          <div className="article-main">
            <div className="breadcrumb">
              <Link to="/">Trang chủ</Link>
              <span> / </span>
              <Link to={`/${article.category.toLowerCase().replace(/\s+/g, '-')}`}>
                {article.category}
              </Link>
            </div>

            <div className="article-header">
              <h1 className="article-title">{article.title}</h1>
              
              <div className="article-meta">
                <div className="meta-left">
                  <span className="author">{article.author}</span>
                  <span className="separator">•</span>
                  <span className="date">{formatDate(article.publishDate)}</span>
                  <span className="separator">•</span>
                  <span className="time">{formatTime(article.publishDate)}</span>
                </div>
                <div className="meta-right">
                  <button className="share-btn">
                    <span>Chia sẻ</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="article-image-wrapper">
              <img src={article.image} alt={article.title} />
            </div>

            <div className="article-body">
              <div 
                className="article-content"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </div>

            <div className="article-footer">
              <div className="tags">
                <span className="tag-label">Tags:</span>
                <span className="tag">{article.category}</span>
                <span className="tag">Tin tức</span>
              </div>
              
              <div className="social-share">
                <span>Chia sẻ:</span>
                <button className="share-btn facebook">Facebook</button>
                <button className="share-btn twitter">Twitter</button>
                <button className="share-btn copy">Copy Link</button>
              </div>
            </div>

            {relatedArticles.length > 0 && (
              <div className="related-articles">
                <h3>Bài viết liên quan</h3>
                <div className="related-grid">
                  {relatedArticles.map(relatedArticle => (
                    <Link 
                      key={relatedArticle.id} 
                      to={`/article/${relatedArticle.id}`}
                      className="related-article"
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    >
                      <div className="related-image">
                        <img src={relatedArticle.image} alt={relatedArticle.title} />
                      </div>
                      <div className="related-content">
                        <h4>{relatedArticle.title}</h4>
                        <div className="related-meta">
                          <span>{relatedArticle.author}</span>
                          <span>•</span>
                          <span>{relatedArticle.readTime}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="article-sidebar">
            <div className="sidebar-section">
              <h4>Tin nổi bật</h4>
              <div className="trending-list">
                {relatedArticles.slice(0, 5).map((trendingArticle, index) => (
                  <Link 
                    key={trendingArticle.id} 
                    to={`/article/${trendingArticle.id}`}
                    className="trending-item"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  >
                    <div className="trending-number">{index + 1}</div>
                    <div className="trending-content">
                      <h5>{trendingArticle.title}</h5>
                      <span className="trending-meta">{trendingArticle.author}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetail;
