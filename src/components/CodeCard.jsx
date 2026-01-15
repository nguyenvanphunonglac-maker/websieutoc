import React from 'react';
import { Link } from 'react-router-dom';
import { FaEye, FaWhatsapp } from 'react-icons/fa';
import './CodeCard.css';

const CodeCard = ({ code }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { 
      style: 'currency', 
      currency: 'VND' 
    }).format(price);
  };

  const handleContactAdmin = (e) => {
    e.stopPropagation();
    const message = `Xin chào! Tôi quan tâm đến source code: ${code.title} (${formatPrice(code.price)})`;
    const whatsappUrl = `https://wa.me/84123456789?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="code-card">
      <div className="code-image">
        <img src={code.images?.[0] || '/placeholder.png'} alt={code.title} />
        <div className="code-overlay">
          <Link to={`/code/${code.id}`} className="view-btn">
            <FaEye /> Xem chi tiết
          </Link>
        </div>
      </div>
      <div className="code-info">
        <h3>{code.title}</h3>
        <div className="tech-stack">
          {code.techStack?.slice(0, 3).map((tech, index) => (
            <span key={index} className="tech-tag">{tech}</span>
          ))}
          {code.techStack?.length > 3 && (
            <span className="tech-tag tech-more">+{code.techStack.length - 3}</span>
          )}
        </div>
        <div className="code-footer">
          <span className="price">{formatPrice(code.price)}</span>
          <button className="contact-btn" onClick={handleContactAdmin}>
            <FaWhatsapp /> Liên hệ
          </button>
        </div>
      </div>
    </div>
  );
};

export default CodeCard;
