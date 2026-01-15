# 📄 DETAIL PAGE IMPROVEMENTS - CHI TIẾT KỸ THUẬT

## 🎯 Mục tiêu
Nâng cấp detail page từ cơ bản sang rich, comprehensive, và trust-building

---

## 📐 PAGE LAYOUT STRUCTURE

```
┌────────────────────────────────────────────────────────────┐
│  ← Back  │   Product Title                  │ Share Buttons  │
├────────────────────────────────────────────────────────────┤
│                                                              │
│  Image Gallery (left)  │  Product Info (right)              │
│  ┌────────────────┐   │  ┌──────────────────────────────┐  │
│  │  Main Image    │   │  │  ⭐ 4.5 (24 reviews)        │  │
│  │  (large)       │   │  │  Sold: 150                    │  │
│  │                │   │  │                              │  │
│  │                │   │  │  By @seller                   │  │
│  │                │   │  │  Follow                       │  │
│  │                │   │  │                              │  │
│  │  ◀ 1/5 ▶      │   │  │  💰 100,000 VND              │  │
│  │  [●][○][○]... │   │  │  [💛] [📱] [➕ Add Cart]     │  │
│  │                │   │  │                              │  │
│  │ Thumbnails:    │   │  │  🔒 Secure Purchase          │  │
│  │ [img] [img]... │   │  │  💯 Money Back Guarantee     │  │
│  └────────────────┘   │  │  ✅ Verified Product         │  │
│                       │  └──────────────────────────────┘  │
├────────────────────────────────────────────────────────────┤
│                                                              │
│  Features Section        │  Tech Stack                      │
│  • Feature 1             │  React, Firebase, NodeJS, ...    │
│  • Feature 2             │                                  │
│  • Feature 3             │  Requirements                    │
│                          │  - Nodejs 14+                    │
├────────────────────────────────────────────────────────────┤
│                                                              │
│  Description (Full Width)                                   │
│  ───────────────────────────────────────────────────────    │
│  Lorem ipsum dolor sit amet...                              │
│  [Show More]                                                │
│                                                              │
├────────────────────────────────────────────────────────────┤
│                                                              │
│  Reviews Section                                            │
│  ⭐ 4.5/5 (24 reviews)  [Sort: Newest ▼]                  │
│  ────────────────────────────────────────                   │
│  ⭐⭐⭐⭐⭐ (5): ███ 10  ⭐⭐⭐⭐ (4): ██ 8                │
│                                                              │
│  [Review Item 1] [Review Item 2] ...                        │
│                                                              │
├────────────────────────────────────────────────────────────┤
│                                                              │
│  Related Products (Carousel)                                │
│  [Product 1] [Product 2] [Product 3] [Product 4]           │
│                                                              │
└────────────────────────────────────────────────────────────┘
```

---

## 🎨 DESIGN SPECIFICATIONS

### Page Structure
```css
max-width: 1200px
margin: 0 auto
padding: 40px 24px (desktop), 24px 16px (mobile)
```

### Image Gallery (Left Panel)
```css
/* Main Image */
width: 100% / max: 500px
aspect-ratio: 4/5
border-radius: 12px
object-fit: cover
background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)
box-shadow: 0 8px 25px rgba(0,0,0,0.1)

/* Thumbnails Container */
display: flex
gap: 12px
margin-top: 16px
overflow-x: auto

/* Each Thumbnail */
width: 80px
height: 80px
border-radius: 8px
border: 2px solid transparent
cursor: pointer
transition: all 0.3s ease

/* Active & Hover */
border-color: #6366F1
transform: scale(1.05)
```

### Product Info (Right Panel)
```css
display: flex
flex-direction: column
gap: 20px

/* Mobile: Stack vertically */
@media (max-width: 768px) {
  display: flex
  order: -1 /* Show above image */
}
```

---

## 📝 COMPONENT IMPLEMENTATION

### Updated: `src/pages/CodeDetail.jsx`

```jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import RelatedProducts from '../components/RelatedProducts';
import ReviewsSection from '../components/ReviewsSection';
import {
  getSourceCodeById,
  deleteImage,
  updateSourceCode
} from '../firebase/services';
import {
  FaArrowLeft,
  FaExternalLinkAlt,
  FaShoppingCart,
  FaHeart,
  FaShare2,
  FaCheck,
  FaShield
} from 'react-icons/fa';
import './CodeDetail.css';

const CodeDetail = () => {
  const { id } = useParams();
  const [code, setCode] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [quantity, setQuantity] = useState(1);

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

  const handleDownload = () => {
    alert('Tính năng download sẽ được cập nhật');
    // TODO: Implement download
  };

  const handleAddToCart = () => {
    alert('Tính năng giỏ hàng sẽ được cập nhật');
    // TODO: Implement add to cart
  };

  const handleToggleFavorite = () => {
    setIsFavorited(!isFavorited);
    // TODO: Save to backend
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
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (loading) return <div className="loading">Đang tải...</div>;
  if (!code) return <div className="loading">Không tìm thấy source code</div>;

  const rating = code.rating || 4.5;
  const reviewCount = code.reviewCount || 0;
  const purchaseCount = code.purchaseCount || 0;
  const features = code.features || [];
  const description = code.description || '';
  const descriptionPreview = description.substring(0, 200) + '...';

  return (
    <div>
      <Navbar user={null} />

      <div className="container detail-container">
        {/* Header with Back & Share */}
        <div className="detail-header">
          <Link to="/" className="back-btn">
            <FaArrowLeft /> Quay lại
          </Link>
          <h1 className="detail-title">{code.title}</h1>
          <button className="share-btn" onClick={handleShare}>
            <FaShare2 /> Chia sẻ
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
                <div className="image-counter">
                  {selectedImage + 1}/{code.images.length}
                </div>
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
            {/* Rating & Reviews */}
            <div className="rating-section">
              <div className="rating-display">
                <span className="stars">⭐</span>
                <span className="rating-value">{rating}</span>
                <a href="#reviews" className="review-link">
                  {reviewCount} reviews
                </a>
              </div>
              <div className="purchase-info">
                📦 Đã bán {purchaseCount} bản
              </div>
            </div>

            {/* Seller Info */}
            {code.seller && (
              <div className="seller-section">
                <img
                  src={code.seller.avatar}
                  alt={code.seller.name}
                  className="seller-avatar"
                />
                <div className="seller-details">
                  <div className="seller-name">By {code.seller.name}</div>
                  <div className="seller-rating">⭐ {code.seller.rating}</div>
                </div>
                <button className="follow-btn">Follow</button>
              </div>
            )}

            {/* Price Section */}
            <div className="price-section">
              <div className="price-main">{formatPrice(code.price)}</div>
              {code.originalPrice && (
                <div className="price-original">
                  {formatPrice(code.originalPrice)}
                  <span className="discount">
                    -
                    {Math.round(
                      ((code.originalPrice - code.price) / code.originalPrice) *
                        100
                    )}
                    %
                  </span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button
                className="btn btn-primary btn-large"
                onClick={handleAddToCart}
              >
                <FaShoppingCart /> Mua ngay
              </button>
              <button
                className={`btn btn-secondary btn-large ${
                  isFavorited ? 'favorited' : ''
                }`}
                onClick={handleToggleFavorite}
              >
                <FaHeart /> {isFavorited ? 'Đã lưu' : 'Lưu'}
              </button>
            </div>

            {/* Trust Badges */}
            <div className="trust-badges">
              <div className="badge-item">
                <FaShield /> Giao dịch an toàn
              </div>
              <div className="badge-item">
                <FaCheck /> 100% Xác thực
              </div>
              <div className="badge-item">
                <FaCheck /> Bảo hành hoàn tiền
              </div>
            </div>

            {/* Download Info */}
            {code.downloadSize && (
              <div className="download-info">
                <div className="info-row">
                  <span>Kích thước:</span>
                  <span>{code.downloadSize}</span>
                </div>
                <div className="info-row">
                  <span>Định dạng:</span>
                  <span>{code.downloadFormat || 'ZIP'}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Features & Tech Stack */}
        <div className="details-section">
          <div className="features-section">
            <h2>Tính năng chính</h2>
            <ul className="features-list">
              {features.map((feature, idx) => (
                <li key={idx}>
                  <FaCheck /> {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="tech-section">
            <h2>Công nghệ sử dụng</h2>
            <div className="tech-tags">
              {code.techStack?.map((tech, idx) => (
                <span key={idx} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>

            {code.requirements && (
              <div className="requirements">
                <h3>Yêu cầu hệ thống</h3>
                <ul>
                  {code.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="description-section">
          <h2>Mô tả chi tiết</h2>
          <div className={`description ${showMore ? 'expanded' : ''}`}>
            {description}
          </div>
          {description.length > 200 && (
            <button
              className="show-more-btn"
              onClick={() => setShowMore(!showMore)}
            >
              {showMore ? 'Ẩn bớt' : 'Xem thêm'}
            </button>
          )}
        </div>

        {/* Reviews Section */}
        <ReviewsSection codeId={id} reviews={code.reviews || []} />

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
```

### New Component: `src/components/ReviewsSection.jsx`

```jsx
import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import './ReviewsSection.css';

const ReviewsSection = ({ codeId, reviews = [] }) => {
  const [sortBy, setSortBy] = useState('helpful');
  const [filterRating, setFilterRating] = useState(null);

  const rating = 4.5;
  const ratings = {
    5: 10,
    4: 8,
    3: 4,
    2: 2,
    1: 0
  };

  const filteredReviews = filterRating
    ? reviews.filter(r => Math.floor(r.rating) === filterRating)
    : reviews;

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.date) - new Date(a.date);
      case 'helpful':
        return (b.helpful || 0) - (a.helpful || 0);
      case 'highest':
        return (b.rating || 0) - (a.rating || 0);
      case 'lowest':
        return (a.rating || 0) - (b.rating || 0);
      default:
        return 0;
    }
  });

  return (
    <section id="reviews" className="reviews-section">
      <h2>Đánh giá & Nhận xét</h2>

      {/* Rating Summary */}
      <div className="rating-summary">
        <div className="rating-score">
          <div className="score-value">{rating}</div>
          <div className="score-stars">⭐⭐⭐⭐⭐</div>
          <div className="score-count">({reviews.length} reviews)</div>
        </div>

        <div className="rating-distribution">
          {[5, 4, 3, 2, 1].map(star => (
            <div key={star} className="rating-row">
              <button
                className={`rating-label ${filterRating === star ? 'active' : ''}`}
                onClick={() => setFilterRating(filterRating === star ? null : star)}
              >
                {Array(star).fill('⭐').join('')}
              </button>
              <div className="rating-bar">
                <div
                  className="rating-fill"
                  style={{
                    width: `${(ratings[star] / 10) * 100}%`
                  }}
                ></div>
              </div>
              <span className="rating-count">{ratings[star]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Sort & Filter */}
      <div className="reviews-controls">
        <div className="filter-active">
          {filterRating && (
            <button
              className="filter-badge"
              onClick={() => setFilterRating(null)}
            >
              {filterRating}⭐ ✕
            </button>
          )}
        </div>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="helpful">Hữu ích nhất</option>
          <option value="newest">Mới nhất</option>
          <option value="highest">Đánh giá cao nhất</option>
          <option value="lowest">Đánh giá thấp nhất</option>
        </select>
      </div>

      {/* Review List */}
      <div className="review-list">
        {sortedReviews.length === 0 ? (
          <div className="no-reviews">Chưa có đánh giá nào</div>
        ) : (
          sortedReviews.map((review, idx) => (
            <div key={idx} className="review-item">
              <div className="review-header">
                <img
                  src={review.userAvatar}
                  alt={review.userName}
                  className="review-avatar"
                />
                <div className="review-user-info">
                  <div className="user-name">{review.userName}</div>
                  <div className="review-rating">
                    {Array(review.rating).fill('⭐').join('')}
                  </div>
                  <div className="review-date">
                    {new Date(review.date).toLocaleDateString('vi-VN')}
                  </div>
                </div>
              </div>
              <div className="review-content">
                <h4>{review.title}</h4>
                <p>{review.content}</p>
              </div>
              <div className="review-footer">
                <button className="helpful-btn">
                  👍 Hữu ích ({review.helpful || 0})
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default ReviewsSection;
```

### New Component: `src/components/RelatedProducts.jsx`

```jsx
import React, { useState, useEffect } from 'react';
import { getAllSourceCodes } from '../firebase/services';
import CodeCard from './CodeCard';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './RelatedProducts.css';

const RelatedProducts = ({ currentId, techStack = [] }) => {
  const [products, setProducts] = useState([]);
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    loadRelatedProducts();
  }, [currentId, techStack]);

  const loadRelatedProducts = async () => {
    try {
      const allProducts = await getAllSourceCodes();
      const related = allProducts
        .filter(p => p.id !== currentId && p.techStack?.some(t => techStack.includes(t)))
        .slice(0, 8);
      setProducts(related);
    } catch (error) {
      console.error('Lỗi tải sản phẩm liên quan:', error);
    }
  };

  const scroll = (direction) => {
    const container = document.querySelector('.related-carousel');
    const scrollAmount = 350;
    const newPosition = direction === 'left'
      ? scrollPosition - scrollAmount
      : scrollPosition + scrollAmount;
    setScrollPosition(newPosition);
    container?.scrollTo({
      left: newPosition,
      behavior: 'smooth'
    });
  };

  return (
    <section className="related-products">
      <h2>Sản phẩm liên quan</h2>
      <div className="carousel-container">
        <button className="carousel-btn carousel-btn-left" onClick={() => scroll('left')}>
          <FaChevronLeft />
        </button>
        <div className="related-carousel">
          {products.map(product => (
            <div key={product.id} className="carousel-item">
              <CodeCard code={product} />
            </div>
          ))}
        </div>
        <button className="carousel-btn carousel-btn-right" onClick={() => scroll('right')}>
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
};

export default RelatedProducts;
```

---

## 🎨 CSS IMPLEMENTATION

### File: `src/pages/CodeDetail.css`

```css
.detail-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px;
}

@media (max-width: 768px) {
  .detail-container {
    padding: 24px 16px;
  }
}

/* Header */
.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  gap: 20px;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: white;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  color: #6B7280;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
}

.back-btn:hover {
  border-color: #6366F1;
  color: #6366F1;
  background: #F0F4FF;
}

.detail-title {
  flex: 1;
  font-size: 32px;
  font-weight: 700;
  color: #1F2937;
  margin: 0;
  line-height: 1.3;
}

.share-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: white;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  color: #6B7280;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
  font-weight: 500;
}

.share-btn:hover {
  border-color: #6366F1;
  color: #6366F1;
  background: #F0F4FF;
}

@media (max-width: 768px) {
  .detail-header {
    flex-direction: column;
    margin-bottom: 24px;
  }

  .detail-title {
    font-size: 24px;
    order: 2;
  }

  .back-btn,
  .share-btn {
    flex: 1;
    order: 1;
  }
}

/* Main Content */
.detail-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  margin-bottom: 60px;
}

@media (max-width: 1024px) {
  .detail-content {
    gap: 40px;
  }
}

@media (max-width: 768px) {
  .detail-content {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

/* Gallery */
.detail-gallery {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.main-image {
  position: relative;
  width: 100%;
  aspect-ratio: 4/5;
  border-radius: 12px;
  overflow: hidden;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
}

.main-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-counter {
  position: absolute;
  bottom: 12px;
  right: 12px;
  background: rgba(0,0,0,0.7);
  color: white;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
}

.thumbnails {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 8px;
}

.thumbnail {
  flex-shrink: 0;
  width: 80px;
  height: 80px;
  border-radius: 8px;
  border: 2px solid transparent;
  padding: 0;
  cursor: pointer;
  overflow: hidden;
  transition: all 0.3s ease;
  background: white;
}

.thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.thumbnail:hover {
  border-color: #D1D5DB;
  transform: scale(1.05);
}

.thumbnail.active {
  border-color: #6366F1;
}

/* Product Info */
.detail-info {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* Rating Section */
.rating-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 20px;
  border-bottom: 1px solid #E5E7EB;
}

.rating-display {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stars {
  font-size: 20px;
}

.rating-value {
  font-size: 18px;
  font-weight: 700;
  color: #1F2937;
}

.review-link {
  color: #6366F1;
  text-decoration: none;
  cursor: pointer;
  font-weight: 500;
}

.review-link:hover {
  text-decoration: underline;
}

.purchase-info {
  font-size: 14px;
  color: #6B7280;
  font-weight: 500;
}

/* Seller Section */
.seller-section {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: #F9FAFB;
  border-radius: 12px;
}

.seller-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.seller-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.seller-name {
  font-weight: 600;
  color: #1F2937;
  font-size: 15px;
}

.seller-rating {
  font-size: 13px;
  color: #6B7280;
}

.follow-btn {
  padding: 8px 16px;
  background: white;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  color: #6366F1;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.follow-btn:hover {
  background: #6366F1;
  color: white;
  border-color: #6366F1;
}

/* Price Section */
.price-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px;
  background: linear-gradient(135deg, #6366F1 0%, #7C3AED 100%);
  border-radius: 12px;
  color: white;
}

.price-main {
  font-size: 32px;
  font-weight: 700;
}

.price-original {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  opacity: 0.9;
  text-decoration: line-through;
}

.discount {
  background: rgba(255,255,255,0.3);
  padding: 4px 8px;
  border-radius: 4px;
  font-weight: 600;
  text-decoration: none;
}

/* Action Buttons */
.action-buttons {
  display: flex;
  gap: 12px;
}

.btn-large {
  flex: 1;
  padding: 14px 24px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 10px;
}

.btn-primary {
  background: linear-gradient(135deg, #6366F1 0%, #7C3AED 100%);
  color: white;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(99, 102, 241, 0.3);
}

.btn-secondary {
  background: white;
  border: 2px solid #E5E7EB;
  color: #6B7280;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  border-color: #6366F1;
  color: #6366F1;
}

.btn-secondary.favorited {
  background: #FEE2E2;
  border-color: #EC4899;
  color: #EC4899;
}

/* Trust Badges */
.trust-badges {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  background: #F0FDF4;
  border-radius: 12px;
  border: 1px solid #D1FAE5;
}

.badge-item {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #065F46;
  font-size: 14px;
  font-weight: 500;
}

/* Download Info */
.download-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  background: white;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #6B7280;
}

.info-row span:last-child {
  font-weight: 600;
  color: #1F2937;
}

/* Details Section */
.details-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  margin-bottom: 60px;
  padding: 40px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

@media (max-width: 768px) {
  .details-section {
    grid-template-columns: 1fr;
    gap: 24px;
    padding: 24px;
  }
}

.features-section h2,
.tech-section h2 {
  font-size: 20px;
  font-weight: 700;
  color: #1F2937;
  margin-bottom: 16px;
}

.features-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.features-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #374151;
  font-size: 14px;
}

.features-list svg {
  color: #10B981;
  flex-shrink: 0;
}

.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.tech-badge {
  padding: 8px 16px;
  background: #F0F4FF;
  color: #6366F1;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
}

.requirements {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #E5E7EB;
}

.requirements h3 {
  font-size: 15px;
  font-weight: 600;
  color: #1F2937;
  margin-bottom: 12px;
}

.requirements ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.requirements li {
  color: #6B7280;
  font-size: 14px;
  padding-left: 20px;
  position: relative;
}

.requirements li:before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #10B981;
  font-weight: 600;
}

/* Description Section */
.description-section {
  margin-bottom: 60px;
  padding: 40px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.description-section h2 {
  font-size: 20px;
  font-weight: 700;
  color: #1F2937;
  margin-bottom: 20px;
}

.description {
  color: #6B7280;
  line-height: 1.8;
  font-size: 15px;
  margin-bottom: 16px;
  max-height: 200px;
  overflow: hidden;
  transition: max-height 0.3s ease;
}

.description.expanded {
  max-height: none;
}

.show-more-btn {
  color: #6366F1;
  background: none;
  border: none;
  cursor: pointer;
  font-weight: 600;
  padding: 0;
  transition: color 0.3s ease;
}

.show-more-btn:hover {
  color: #7C3AED;
}
```

---

## 📋 FILES TO CREATE

| File | Purpose |
|------|---------|
| `src/components/ReviewsSection.jsx` | Reviews display & rating distribution |
| `src/components/ReviewsSection.css` | Review styling |
| `src/components/RelatedProducts.jsx` | Related products carousel |
| `src/components/RelatedProducts.css` | Carousel styling |
| `src/pages/CodeDetail.css` | Detail page layout & styling |

---

## ✨ NEW FEATURES

1. **Image Gallery** - Large main image with thumbnails
2. **Rating Display** - Stars + review count
3. **Purchase Count** - Shows how many sold
4. **Seller Info** - Avatar, name, rating, follow button
5. **Trust Badges** - Security seals, guarantees
6. **Features Section** - List of main features
7. **Tech Stack Display** - Technology badges
8. **Requirements** - System requirements
9. **Expandable Description** - Show more/less toggle
10. **Reviews Section** - Rating distribution, review list, sorting, filtering
11. **Related Products** - Horizontal carousel of similar products
12. **Share Button** - Native share or copy link
13. **Download Info** - File size, format
14. **Add to Cart** - Purchase functionality placeholder

---

## ⏱️ TIMELINE & EFFORT

| Task | Hours | Status |
|------|-------|--------|
| Update CodeDetail component | 2 | 📋 TODO |
| Create ReviewsSection component | 2 | 📋 TODO |
| Create RelatedProducts component | 1.5 | 📋 TODO |
| CSS styling (detail, reviews, carousel) | 3 | 📋 TODO |
| Image gallery interactions | 1 | 📋 TODO |
| Testing & refinements | 1.5 | 📋 TODO |
| **Total** | **11 hours** | |

**Estimated completion:** 1.5-2 days

---

## 📋 IMPLEMENTATION CHECKLIST

- [ ] Update CodeDetail.jsx with new structure
- [ ] Create ReviewsSection component
- [ ] Create RelatedProducts component
- [ ] Implement image gallery
- [ ] Add rating & purchase info
- [ ] Add seller section
- [ ] Add trust badges
- [ ] Add features section
- [ ] Add tech stack display
- [ ] Implement expandable description
- [ ] Style all sections
- [ ] Test responsive design
- [ ] Test all interactions
- [ ] Performance optimization

---

## 🎯 BEFORE & AFTER

**Before:**
- Simple 2-column layout
- Basic image gallery
- No reviews
- No related products
- No trust signals

**After:**
- Rich, comprehensive layout
- Interactive image gallery
- Full reviews section with filtering
- Related products carousel
- Trust badges
- Seller info
- Features & requirements
- Better mobile responsiveness
