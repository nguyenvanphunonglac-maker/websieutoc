import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight, FaRocket } from 'react-icons/fa';
import './HeroSection.css';

const HeroSection = () => {
  const navigate = useNavigate();

  const stats = [
    { label: 'Source Codes', value: '1.5K+' },
    { label: 'Active Users', value: '5K+' },
    { label: 'Avg Rating', value: '4.8⭐' }
  ];

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-gradient"></div>
        <div className="hero-particles">
          <div className="particle particle-1"></div>
          <div className="particle particle-2"></div>
          <div className="particle particle-3"></div>
        </div>
      </div>

      <div className="container hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            WebSieure
          </h1>
          
          <p className="hero-subtitle">
            Nền tảng mua bán source code chuyên nghiệp
            <br />
            Hàng nghìn mã nguồn chất lượng cao từ các developer hàng đầu
          </p>

          <div className="hero-buttons">
            <button 
              className="btn btn-hero-primary"
              onClick={() => navigate('/')}
            >
              <FaArrowRight /> Khám phá ngay
            </button>
            <button 
              className="btn btn-hero-secondary"
              onClick={() => navigate('/admin/add')}
            >
              <FaRocket /> Bán source code
            </button>
          </div>

          <div className="hero-stats">
            {stats.map((stat, idx) => (
              <div key={idx} className="stat-item">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-shape shape-1"></div>
          <div className="visual-shape shape-2"></div>
          <div className="visual-shape shape-3"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
