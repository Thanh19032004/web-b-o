import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [activeCategory, setActiveCategory] = useState('home');
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { 
      id: 'home', 
      name: 'TRANG CHỦ', 
      url: '/'
    },
    { 
      id: 'star', 
      name: 'Star', 
      url: '/star'
    },
    { 
      id: 'cine', 
      name: 'Ciné', 
      url: '/cine'
    },
    { 
      id: 'musik', 
      name: 'Musik', 
      url: '/musik'
    },
    { 
      id: 'beauty', 
      name: 'Beauty & Fashion', 
      url: '/beauty-fashion'
    },
    { 
      id: 'doi-song', 
      name: 'Đời sống', 
      url: '/doi-song'
    },
    { 
      id: 'money', 
      name: 'Money-Z', 
      url: '/money-z'
    },
    { 
      id: 'xa-hoi', 
      name: 'Xã hội', 
      url: '/xa-hoi'
    },
    { 
      id: 'suc-khoe', 
      name: 'Sức khỏe', 
      url: '/suc-khoe'
    },
    { 
      id: 'tek-life', 
      name: 'Tek-life', 
      url: '/tek-life'
    },
    { 
      id: 'hoc-duong', 
      name: 'Học đường', 
      url: '/hoc-duong'
    },
    { 
      id: 'xem-mua-luon', 
      name: 'Xem Mua Luôn', 
      url: '/xem-mua-luon'
    },
    { 
      id: 'video', 
      name: 'Video', 
      url: '/video'
    }
  ];

  const megaMenuData = [
    {
      title: 'Đời sống',
      items: ['Nhân vật', 'Xem-Ăn-Chơi', 'House n Home']
    },
    {
      title: 'Star',
      items: ['Sao Việt', 'Hội bạn thân showbiz', 'TV Show']
    },
    {
      title: 'Xem mua luôn',
      items: ['Thời trang', 'Đẹp', 'Mommy mua di']
    },
    {
      title: 'Xã hội',
      items: ['Pháp luật', 'Nóng trên mạng', 'Sống xanh']
    },
    {
      title: 'Sport',
      items: ['Bóng đá', 'Hậu trường', 'Pickleball', 'Esports']
    },
    {
      title: 'Musik',
      items: ['Âu-Mỹ', 'Châu Á', 'Việt Nam', 'Hip-hop neva die']
    },
    {
      title: 'Học đường',
      items: ['Nhân vật', 'Du học', 'Bản tin 46\'']
    },
    {
      title: 'Thế giới đó đây',
      items: ['Chùm ảnh', 'Khám phá', 'Dị']
    },
    {
      title: 'Ciné',
      items: ['Phim chiếu rạp', 'Phim Việt Nam', 'Series truyền hình', 'Hoa ngữ - Hàn Quốc']
    },
    {
      title: 'Tek-Life',
      items: ['Metaverse', 'How-To', 'Wow', '2-Mall']
    },
    {
      title: 'Sức khỏe',
      items: ['Tin tức', 'Dinh dưỡng', 'Khỏe đẹp', 'Giới tính', 'Các bệnh']
    }
  ];

  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <div className="header-top-content">
            <div className="header-links">
              <a href="#emagazine">eMagazine</a>
              <a href="#genz">Genz Area</a>
              <a href="#xanh">XANH chưa - check!!!</a>
              <a href="#showlive">ShowLive</a>
            </div>
            <div className="header-search">
              <div className="search-container">
                <input 
                  type="text" 
                  placeholder="Tìm kiếm..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
                <button className="search-button">
                  <span className="search-icon">🔍</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="header-main">
        <div className="container">
          <div className="header-main-content">
            <div className="logo">
              <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <h1>Kênh 15</h1>
              </Link>
            </div>
            <div className="header-nav-container">
              <div className="header-nav">
                {categories.map(category => (
                  <Link 
                    key={category.id}
                    to={category.url} 
                    className={`nav-link ${activeCategory === category.id ? 'active' : ''}`}
                    onClick={() => {
                      setActiveCategory(category.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    {category.name}
                  </Link>
                ))}
                
                <button 
                  className="nav-dots-button"
                  onClick={() => setShowMegaMenu(!showMegaMenu)}
                >
                  <span className="nav-dots">⋯</span>
                </button>
              </div>
              
              {showMegaMenu && (
                <div 
                  className="mega-menu-overlay"
                  onClick={() => setShowMegaMenu(false)}
                >
                <div 
                  className="mega-menu-content"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="mega-menu-grid">
                    {megaMenuData.map((section, index) => (
                      <div key={index} className="mega-menu-column">
                        <h3 className="mega-menu-title">
                          <span className="title-bar"></span>
                          {section.title}
                        </h3>
                        <ul className="mega-menu-list">
                          {section.items.map((item, itemIndex) => (
                            <li key={itemIndex}>
                              <Link 
                                to="/" 
                                className="mega-menu-item"
                                onClick={() => {
                                  setShowMegaMenu(false);
                                  window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                              >
                                {item}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
