import React from 'react';
import './LiveStream.css';

const LiveStream = () => {
  return (
    <div className="live-stream">
      <div className="live-indicator">
        <span className="live-dot"></span>
        <span className="live-text">LIVE</span>
      </div>
      <div className="live-content">
        <h3 className="live-title">
          Trực tiếp đám cưới Đỗ Hà tại Quảng Trị: Trao nhẫn giữa mưa, thiếu gia Viết Vương dặn dò vợ 1 chuyện!
        </h3>
        <p className="live-description">
          Team ăn cưới "online" sẵn sàng chung vui với Đỗ Hà - Viết Vương.
        </p>
      </div>
    </div>
  );
};

export default LiveStream;
