import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import RelatedProducts from '../components/RelatedProducts';
import { getSourceCodeById } from '../firebase/services';
import {
  FaArrowLeft,
  FaExternalLinkAlt,
  FaWhatsapp,
  FaShare,
  FaCheck,
  FaLock,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa';
import './CodeDetail.css';

const CodeDetail = () => {
  const { id } = useParams();
  const [code, setCode] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    loadCode();
  }, [id]);

  const loadCode = async () => {
    try {
      const data = await getSourceCodeById(id);
      setCode(data);
    } catch (error) {
      console.error('Lỗi tải chi tiết:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleContactAdmin = () => {
    const message = `Xin chào! Tôi muốn mua source code: ${code.title} (${formatPrice(code.price)})`;
    const whatsappUrl = `https://wa.me/84123456789?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: code.title,
          text: code.description,
          url: window.location.href
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link đã được copy!');
    }
  };

  const handlePrevImage = () => {
    setSelectedImage(prev => 
      prev === 0 ? code.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setSelectedImage(prev => 
      prev === code.images.length - 1 ? 0 : prev + 1
    );
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="loading">Đang tải...</div>
      </div>
    );
  }

  if (!code) {
    return (
      <div>
        <Navbar />
        <div className="loading">Không tìm thấy source code</div>
      </div>
    );
  }

  const description = code.description || '';
  const descriptionPreview = description.length > 300 
    ? description.substring(0, 300) + '...' 
    : description;

  return (
    <div>
      <Navbar />

      <div className="container detail-container">
        {/* Header */}
        <div className="detail-header">
          <Link to="/" className="back-btn">
            <FaArrowLeft /> Quay lại
          </Link>
          <h1 className="detail-title">{code.title}</h1>
          <button className="share-btn" onClick={handleShare}>
            <FaShare /> Chia sẻ
          </button>
        </div>

        {/* Main Content */}
        <div className="detail-content">
          {/* Image Gallery */}
          <div className="detail-gallery">
            <div className="main-image">
              <img
                src={code.images?.[selectedImage]}
                alt={code.title}
              />
              {code.images?.length > 1 && (
                <>
                  <button className="image-nav image-prev" onClick={handlePrevImage}>
                    <FaChevronLeft />
                  </button>
                  <button className="image-nav image-next" onClick={handleNextImage}>
                    <FaChevronRight />
                  </button>
                  <div className="image-counter">
                    {selectedImage + 1}/{code.images.length}
                  </div>
                </>
              )}
            </div>

            {code.images?.length > 1 && (
              <div className="thumbnails">
                {code.images.map((img, idx) => (
                  <button
                    key={idx}
                    className={`thumbnail ${selectedImage === idx ? 'active' : ''}`}
                    onClick={() => setSelectedImage(idx)}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="detail-info">
            {/* Price Section */}
            <div className="price-section">
              <div className="price-main">{formatPrice(code.price)}</div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button
                className="btn btn-primary btn-large"
                onClick={handleContactAdmin}
              >
                <FaWhatsapp /> Liên hệ mua ngay
              </button>
              {code.demoLink && (
                <a
                  href={code.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-large"
                >
                  <FaExternalLinkAlt /> Xem Demo
                </a>
              )}
            </div>

            {/* Trust Badges */}
            <div className="trust-badges">
              <div className="badge-item">
                <FaLock /> Giao dịch an toàn
              </div>
              <div className="badge-item">
                <FaCheck /> 100% Xác thực
              </div>
              <div className="badge-item">
                <FaCheck /> Hỗ trợ 24/7
              </div>
            </div>

            {/* Tech Stack */}
            <div className="tech-section">
              <h3>Công nghệ sử dụng</h3>
              <div className="tech-tags">
                {code.techStack?.map((tech, idx) => (
                  <span key={idx} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="description-section">
          <h2>Mô tả chi tiết</h2>
          <div className={`description ${showMore ? 'expanded' : ''}`}>
            <p>{showMore ? description : descriptionPreview}</p>
          </div>
          {description.length > 300 && (
            <button
              className="show-more-btn"
              onClick={() => setShowMore(!showMore)}
            >
              {showMore ? 'Ẩn bớt' : 'Xem thêm'}
            </button>
          )}
        </div>

        {/* Related Products */}
        <RelatedProducts
          currentId={id}
          techStack={code.techStack}
        />
      </div>
    </div>
  );
};

export default CodeDetail;
