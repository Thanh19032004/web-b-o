import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Kênh 15</h3>
            <p>Trang tin tức giải trí hàng đầu Việt Nam</p>
            <div className="social-links">
              <a href="https://facebook.com/kenh15.vn" className="social-link" target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href="https://youtube.com/kenh15" className="social-link" target="_blank" rel="noopener noreferrer">YouTube</a>
              <a href="https://instagram.com/kenh15.vn" className="social-link" target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Liên hệ</h4>
            <div className="contact-info">
              <p><strong>Chịu trách nhiệm quản lý nội dung:</strong>Trần Thị Thùy An </p>
              <p><strong>Trụ sở chính:</strong> Tầng 5, Tòa nhà ABC, số 123 Đường XYZ, Quận 1, TP. Hồ Chí Minh</p>
              <p><strong>Email:</strong> contact@kenh15.vn</p>
              <p><strong>Điện thoại:</strong> 0365 875 455</p>
            </div>
          </div>

          <div className="footer-section">
            <h4>Hợp tác</h4>
            <div className="contact-info">
              <p><strong>Hợp tác truyền thông:</strong> 028.12345678 (máy lẻ 123)</p>
              <p><strong>Email:</strong> marketing@kenh15.vn</p>
              <p><strong>Liên hệ quảng cáo:</strong> 028.87654321</p>
              <p><strong>Email:</strong> ads@kenh15.vn</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; Copyright 2025 – Kênh 15 Media</p>
            <p>Giấy phép hoạt động số 0123/GP-TTĐT do Sở Thông tin và Truyền thông TP.HCM cấp ngày 01 tháng 01 năm 2025</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
