# 🎴 CODE CARDS IMPROVEMENTS - CHI TIẾT KỸ THUẬT

## 🎯 Mục tiêu
Nâng cấp code cards từ cơ bản sang rich, interactive, và conversion-focused

---

## 📐 CARD LAYOUT STRUCTURE

```
┌─────────────────────────────────────┐
│  [NEW] [❤️]                         │  ← Badges & favorite
├─────────────────────────────────────┤
│                                     │
│        Product Images               │  ← Image carousel
│    (with auto-slide on hover)       │  ← with indicator dots
│                                     │
│  ◀ 1/3 ▶                            │  ← Image navigation
├─────────────────────────────────────┤
│ Product Title (max 2 lines)         │
│ ⭐ 4.5 (24 reviews)                │  ← Rating & reviews
│                                     │
│ React, Firebase, NodeJS, +2 more    │  ← Tech stack
│                                     │
│ By: @seller_name 👤                │  ← Seller info
│                                     │
│ 💰 100,000 VND  [💛] [👁️] [➕]    │  ← Price & actions
└─────────────────────────────────────┘

Card dimensions: 
  Desktop: 300px width
  Tablet: 280px width
  Mobile: Full width with max-width
```

---

## 🎨 DESIGN SPECIFICATIONS

### Card Container
```css
width: 300px (desktop), 100% (mobile with max-width: 300px)
border-radius: 16px (increased from 12px)
background: white
overflow: hidden
box-shadow: 0 4px 15px rgba(0,0,0,0.1)
transition: all 0.3s ease

/* Hover state */
transform: translateY(-8px) (increased from -5px)
box-shadow: 0 12px 30px rgba(0,0,0,0.15)
border: 2px solid rgba(99, 102, 241, 0.3) (new)
```

### Image Section
```css
height: 220px (increased from 200px)
position: relative
background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)
overflow: hidden
```

### Typography
```css
/* Title */
font-size: 18px
font-weight: 600
line-height: 1.3
color: #1F2937
max-height: 2.6em (2 lines)
overflow: hidden
text-overflow: ellipsis

/* Rating */
font-size: 14px
color: #6B7280
font-weight: 500

/* Price */
font-size: 20px
font-weight: 700
color: #6366F1

/* Tech tags */
font-size: 12px
padding: 4px 12px
background: #F3F4F6
border-radius: 16px
```

---

## 📝 COMPONENT IMPLEMENTATION

### Updated: `src/components/CodeCard.jsx`

```jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaHeart, FaEye, FaShoppingCart, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './CodeCard.css';

const CodeCard = ({ code, onAddToCart, onToggleFavorite, isFavorited = false }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [imageAutoPlay, setImageAutoPlay] = useState(null);
  const navigate = useNavigate();

  // Auto-slide images on hover
  useEffect(() => {
    if (isHovering && code.images?.length > 1) {
      const timer = setInterval(() => {
        setSelectedImage(prev => (prev + 1) % code.images.length);
      }, 3000); // Change image every 3 seconds
      
      setImageAutoPlay(timer);
      return () => clearInterval(timer);
    }
  }, [isHovering, code.images?.length]);

  const handlePrevImage = (e) => {
    e.stopPropagation();
    setSelectedImage(prev => 
      prev === 0 ? code.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    setSelectedImage(prev => 
      prev === code.images.length - 1 ? 0 : prev + 1
    );
  };

  const handleCardClick = () => {
    navigate(`/code/${code.id}`);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const rating = code.rating || 4.5;
  const reviewCount = code.reviewCount || 0;
  const purchaseCount = code.purchaseCount || 0;
  const techTags = code.techStack?.slice(0, 3) || [];
  const moreTechs = (code.techStack?.length || 0) - 3;

  return (
    <div 
      className="code-card"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onClick={handleCardClick}
    >
      {/* Badges */}
      <div className="card-badges">
        {code.isNew && <span className="badge badge-new">NEW</span>}
        {code.isFeatured && <span className="badge badge-featured">⭐ FEATURED</span>}
        {purchaseCount > 100 && <span className="badge badge-hot">🔥 HOT</span>}
      </div>

      {/* Favorite Button */}
      <button 
        className={`card-favorite ${isFavorited ? 'favorited' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite?.(code.id);
        }}
        title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
      >
        <FaHeart />
      </button>

      {/* Image Section */}
      <div className="code-image">
        <img 
          src={code.images?.[selectedImage]} 
          alt={code.title}
          className="image-main"
        />

        {/* Image Overlay with Buttons */}
        <div className="code-overlay">
          <button className="view-btn">
            <FaEye /> View Details
          </button>
        </div>

        {/* Image Navigation */}
        {code.images?.length > 1 && (
          <>
            <button 
              className="image-nav image-prev"
              onClick={handlePrevImage}
            >
              <FaChevronLeft />
            </button>
            <button 
              className="image-nav image-next"
              onClick={handleNextImage}
            >
              <FaChevronRight />
            </button>

            {/* Image Indicators */}
            <div className="image-indicators">
              {code.images.map((_, idx) => (
                <button
                  key={idx}
                  className={`indicator ${selectedImage === idx ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage(idx);
                  }}
                />
              ))}
              <span className="image-counter">{selectedImage + 1}/{code.images.length}</span>
            </div>
          </>
        )}
      </div>

      {/* Card Info */}
      <div className="code-info">
        {/* Title & Rating */}
        <div>
          <h3 className="code-title" title={code.title}>
            {code.title}
          </h3>
          
          <div className="rating-info">
            <div className="rating">
              <span className="stars">⭐</span>
              <span className="rating-value">{rating}</span>
              <span className="review-count">({reviewCount})</span>
            </div>
            {purchaseCount > 0 && (
              <span className="purchase-count">📦 {purchaseCount} sold</span>
            )}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="tech-stack">
          {techTags.map((tech, idx) => (
            <span key={idx} className="tech-tag">{tech}</span>
          ))}
          {moreTechs > 0 && (
            <span className="tech-tag tech-more">+{moreTechs}</span>
          )}
        </div>

        {/* Seller Info */}
        {code.seller && (
          <div className="seller-info">
            <img 
              src={code.seller.avatar} 
              alt={code.seller.name}
              className="seller-avatar"
            />
            <span className="seller-name">By {code.seller.name}</span>
          </div>
        )}

        {/* Footer: Price & Actions */}
        <div className="code-footer">
          <div className="price">{formatPrice(code.price)}</div>
          <div className="card-actions">
            <button 
              className="action-btn action-favorite"
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite?.(code.id);
              }}
              title="Add to wishlist"
            >
              <FaHeart />
            </button>
            <button 
              className="action-btn action-view"
              onClick={handleCardClick}
              title="Quick view"
            >
              <FaEye />
            </button>
            <button 
              className="action-btn action-cart"
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart?.(code.id);
              }}
              title="Add to cart"
            >
              <FaShoppingCart />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeCard;
```

---

## 🎨 CSS IMPLEMENTATION

### File: `src/components/CodeCard.css`

```css
.code-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.code-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 30px rgba(0,0,0,0.15);
  border: 2px solid rgba(99, 102, 241, 0.3);
}

/* Badges */
.card-badges {
  position: absolute;
  top: 12px;
  left: 12px;
  display: flex;
  gap: 8px;
  z-index: 10;
}

.badge {
  padding: 6px 12px;
  background: rgba(0,0,0,0.8);
  color: white;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 700;
  backdrop-filter: blur(10px);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.badge-new {
  background: linear-gradient(135deg, #6366F1 0%, #7C3AED 100%);
}

.badge-featured {
  background: linear-gradient(135deg, #F59E0B 0%, #DC2626 100%);
}

.badge-hot {
  background: linear-gradient(135deg, #EF4444 0%, #DC2626 100%);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.8; }
}

/* Favorite Button (Top Right) */
.card-favorite {
  position: absolute;
  top: 12px;
  right: 12px;
  background: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9CA3AF;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 10;
  font-size: 18px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.card-favorite:hover {
  background: #F9FAFB;
  color: #EC4899;
}

.card-favorite.favorited {
  color: #EC4899;
}

/* Image Section */
.code-image {
  position: relative;
  height: 220px;
  overflow: hidden;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.image-main {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.code-card:hover .image-main {
  transform: scale(1.05);
}

/* Image Overlay */
.code-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.code-card:hover .code-overlay {
  opacity: 1;
}

.view-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: white;
  color: #6366F1;
  text-decoration: none;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
}

.view-btn:hover {
  background: #F9FAFB;
  transform: scale(1.05);
}

/* Image Navigation */
.image-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255,255,255,0.9);
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1F2937;
  cursor: pointer;
  opacity: 0;
  transition: all 0.3s ease;
  z-index: 5;
}

.code-card:hover .image-nav {
  opacity: 1;
}

.image-nav:hover {
  background: white;
  transform: translateY(-50%) scale(1.1);
}

.image-prev {
  left: 12px;
}

.image-next {
  right: 12px;
}

/* Image Indicators */
.image-indicators {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
  align-items: center;
  z-index: 5;
}

.indicator {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255,255,255,0.6);
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.indicator.active {
  background: white;
  width: 12px;
  border-radius: 4px;
}

.image-counter {
  color: white;
  font-size: 11px;
  font-weight: 600;
  margin-left: 8px;
  background: rgba(0,0,0,0.6);
  padding: 4px 8px;
  border-radius: 4px;
}

/* Card Info */
.code-info {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex-grow: 1;
}

/* Title */
.code-title {
  font-size: 18px;
  font-weight: 600;
  color: #1F2937;
  margin: 0;
  line-height: 1.3;
  max-height: 2.6em;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

/* Rating Info */
.rating-info {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
  font-size: 14px;
}

.rating {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #6B7280;
}

.stars {
  font-size: 16px;
}

.rating-value {
  font-weight: 600;
  color: #1F2937;
}

.review-count {
  color: #9CA3AF;
  font-size: 13px;
}

.purchase-count {
  color: #6B7280;
  font-size: 12px;
  padding: 4px 8px;
  background: #F3F4F6;
  border-radius: 4px;
}

/* Tech Stack */
.tech-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tech-tag {
  padding: 6px 12px;
  background: #F3F4F6;
  border-radius: 16px;
  font-size: 12px;
  color: #6B7280;
  font-weight: 500;
  transition: all 0.3s ease;
}

.tech-tag:hover {
  background: #E5E7EB;
  color: #6366F1;
}

.tech-more {
  background: rgba(99, 102, 241, 0.1);
  color: #6366F1;
}

/* Seller Info */
.seller-info {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #6B7280;
}

.seller-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
}

.seller-name {
  font-weight: 500;
  color: #1F2937;
}

/* Footer */
.code-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid #E5E7EB;
  margin-top: auto;
}

.price {
  font-size: 20px;
  font-weight: 700;
  color: #6366F1;
}

/* Action Buttons */
.card-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid #E5E7EB;
  background: white;
  color: #6B7280;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  font-size: 14px;
}

.action-btn:hover {
  border-color: #6366F1;
  background: #F0F4FF;
  color: #6366F1;
}

.action-favorite:hover {
  color: #EC4899;
}

.action-cart {
  background: linear-gradient(135deg, #6366F1 0%, #7C3AED 100%);
  border-color: #6366F1;
  color: white;
}

.action-cart:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
}

/* Responsive Design */
@media (max-width: 768px) {
  .code-card {
    border-radius: 12px;
  }

  .code-image {
    height: 180px;
  }

  .code-info {
    padding: 16px;
    gap: 12px;
  }

  .code-title {
    font-size: 16px;
  }

  .image-nav {
    width: 32px;
    height: 32px;
    font-size: 14px;
  }

  .action-btn {
    width: 32px;
    height: 32px;
    font-size: 12px;
  }
}
```

---

## 🔧 FILES TO MODIFY/CREATE

| File | Action | Details |
|------|--------|---------|
| `src/components/CodeCard.jsx` | **Replace** | New implementation with all features |
| `src/components/CodeCard.css` | **Replace** | Complete redesign with new styling |

---

## ✨ NEW FEATURES

1. **Image Auto-Slide** - Changes on hover (3s interval)
2. **Image Navigation** - Prev/Next buttons
3. **Image Indicators** - Dots showing current image
4. **Rating Display** - Stars + review count
5. **Purchase Count** - Shows how many sold
6. **Tech Stack Badges** - Show up to 3, +N more
7. **Seller Avatar** - Shows seller info
8. **Favorite Toggle** - Heart button to save
9. **Action Buttons** - Heart, Eye, Cart buttons
10. **Badges** - New, Featured, Hot badges

---

## ⏱️ TIMELINE & EFFORT

| Task | Hours | Status |
|------|-------|--------|
| Update CodeCard component | 2 | 📋 TODO |
| CSS redesign & styling | 2 | 📋 TODO |
| Image carousel logic | 1 | 📋 TODO |
| Action buttons & handlers | 1 | 📋 TODO |
| Responsive optimization | 0.5 | 📋 TODO |
| Testing & refinements | 1 | 📋 TODO |
| **Total** | **7.5 hours** | |

**Estimated completion:** 1 day

---

## 📋 IMPLEMENTATION CHECKLIST

- [ ] Create new CodeCard.jsx with all features
- [ ] Implement image carousel with auto-play
- [ ] Add image navigation buttons
- [ ] Add indicator dots
- [ ] Add rating display
- [ ] Add seller info
- [ ] Add favorite button
- [ ] Add action buttons (heart, eye, cart)
- [ ] Add badges (NEW, FEATURED, HOT)
- [ ] Update CSS with all styling
- [ ] Test responsive design
- [ ] Test image carousel
- [ ] Test button interactions
- [ ] Performance optimization

---

## 🎯 BEFORE & AFTER

**Before:**
- Simple image display
- No image carousel
- No rating/reviews
- No seller info
- No purchase count
- Limited actions
- Plain tech tags

**After:**
- Interactive image carousel
- Auto-sliding on hover
- Rating & review count
- Seller avatar & name
- Purchase count
- Multiple action buttons
- Rich tech stack display
- Badges for featured products
