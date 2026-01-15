# 🔍 FILTERS & SEARCH IMPROVEMENTS - CHI TIẾT KỸ THUẬT

## 🎯 Mục tiêu
Transform filter từ cơ bản (select boxes) sang advanced sidebar với nhiều option, range slider, và real-time search

---

## 📐 LAYOUT STRUCTURE

```
┌─────────────────────────────────────────────────────────────┐
│                        Home Page Layout                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Filter Sidebar (280px)  │  Main Content Area              │
│  ┌────────────────────┐  │  ┌──────────────────────────┐  │
│  │ Active Filters (X) │  │  │     Products Grid        │  │
│  │ ───────────────── │  │  │  ┌──┐ ┌──┐ ┌──┐         │  │
│  │ Công Nghệ         │  │  │  │  │ │  │ │  │         │  │
│  │ ☑ React           │  │  │  └──┘ └──┘ └──┘         │  │
│  │ ☑ Firebase        │  │  │  ┌──┐ ┌──┐ ┌──┐         │  │
│  │ ☑ NodeJS          │  │  │  │  │ │  │ │  │         │  │
│  │ ─────────────────  │  │  │  └──┘ └──┘ └──┘         │  │
│  │ Giá (VND)         │  │  │                          │  │
│  │ [▬▬▬▬─────]       │  │  │                          │  │
│  │ 0 - 500,000       │  │  │                          │  │
│  │ ─────────────────  │  │  │                          │  │
│  │ Đánh giá          │  │  │                          │  │
│  │ ☑ ⭐⭐⭐⭐⭐    │  │  │                          │  │
│  │ ☑ ⭐⭐⭐⭐      │  │  │                          │  │
│  │ ─────────────────  │  │  │                          │  │
│  │ [Reset Filters]   │  │  │                          │  │
│  └────────────────────┘  │  └──────────────────────────┘  │
│                          │                                  │
└─────────────────────────────────────────────────────────────┘

Desktop: sidebar 280px fixed/sticky
Tablet: sidebar collapsible
Mobile: filter modal/bottom sheet
```

---

## 🎨 DESIGN SPECIFICATIONS

### Sidebar
```css
width: 280px (desktop)
background: white
border-right: 1px solid #E5E7EB
padding: 24px 20px
position: sticky (desktop) / fixed (mobile)
top: 70px (after navbar)
max-height: calc(100vh - 70px)
overflow-y: auto

border-radius: 12px (mobile modal)
box-shadow: 0 10px 25px rgba(0,0,0,0.2) (mobile)
```

### Filter Sections
```css
margin-bottom: 24px
border-bottom: 1px solid #E5E7EB
padding-bottom: 20px

/* Last section */
:last-child {
  border-bottom: none;
}
```

### Filter Title
```css
font-size: 15px
font-weight: 700
color: #1F2937
margin-bottom: 12px
display: flex
align-items: center
gap: 8px

/* Icon */
.filter-icon {
  color: #6366F1;
  font-size: 16px;
}
```

### Checkbox Items
```css
padding: 10px 0
margin: 8px 0
font-size: 14px
color: #374151
cursor: pointer

/* Hover state */
background: #F9FAFB
padding: 10px 8px
border-radius: 6px
```

### Range Slider
```css
width: 100%
height: 6px
border-radius: 3px
background: #E5E7EB
outline: none

/* Thumb */
::-webkit-slider-thumb {
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #6366F1;
  cursor: pointer;
}

/* Display value */
color: #6B7280
font-size: 13px
margin-top: 8px
```

---

## 📝 COMPONENT STRUCTURE

### New Component: `src/components/FilterSidebar.jsx`

```jsx
import React, { useState, useEffect } from 'react';
import { FaFilter, FaTimes, FaChevronDown } from 'react-icons/fa';
import './FilterSidebar.css';

const FilterSidebar = ({ 
  onFilterChange, 
  technologies = [],
  priceRange = [0, 1000000],
  ratings = [5, 4, 3, 2, 1],
  isMobile = false
}) => {
  const [selectedTechs, setSelectedTechs] = useState([]);
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(1000000);
  const [selectedRatings, setSelectedRatings] = useState([]);
  const [selectedDates, setSelectedDates] = useState([]);
  const [expandedSections, setExpandedSections] = useState({
    tech: true,
    price: true,
    rating: true,
    date: false
  });

  // Debounce price range changes
  useEffect(() => {
    const timer = setTimeout(() => {
      notifyFilterChange();
    }, 300);
    return () => clearTimeout(timer);
  }, [priceMin, priceMax, selectedTechs, selectedRatings, selectedDates]);

  const notifyFilterChange = () => {
    onFilterChange?.({
      technologies: selectedTechs,
      priceMin,
      priceMax,
      ratings: selectedRatings,
      dates: selectedDates
    });
  };

  const toggleTech = (tech) => {
    setSelectedTechs(prev => 
      prev.includes(tech) 
        ? prev.filter(t => t !== tech)
        : [...prev, tech]
    );
  };

  const toggleRating = (rating) => {
    setSelectedRatings(prev =>
      prev.includes(rating)
        ? prev.filter(r => r !== rating)
        : [...prev, rating]
    );
  };

  const toggleDate = (date) => {
    setSelectedDates(prev =>
      prev.includes(date)
        ? prev.filter(d => d !== date)
        : [...prev, date]
    );
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const resetFilters = () => {
    setSelectedTechs([]);
    setPriceMin(0);
    setPriceMax(1000000);
    setSelectedRatings([]);
    setSelectedDates([]);
  };

  const activeFiltersCount = 
    selectedTechs.length + 
    selectedRatings.length + 
    selectedDates.length +
    (priceMin !== 0 || priceMax !== 1000000 ? 1 : 0);

  const FilterSection = ({ title, icon, section, children }) => (
    <div className="filter-section">
      <button 
        className="filter-title"
        onClick={() => toggleSection(section)}
      >
        <span className="title-content">
          <span className="filter-icon">{icon}</span>
          {title}
        </span>
        <FaChevronDown 
          className={`expand-icon ${expandedSections[section] ? 'expanded' : ''}`}
        />
      </button>
      {expandedSections[section] && (
        <div className="filter-content">
          {children}
        </div>
      )}
    </div>
  );

  return (
    <aside className={`filter-sidebar ${isMobile ? 'mobile' : ''}`}>
      {/* Active Filters Header */}
      {activeFiltersCount > 0 && (
        <div className="active-filters">
          <span className="filter-count">
            {activeFiltersCount} active filter{activeFiltersCount !== 1 ? 's' : ''}
          </span>
          <button className="reset-btn" onClick={resetFilters}>
            Reset
          </button>
        </div>
      )}

      {/* Technology Filter */}
      <FilterSection 
        title="Công Nghệ" 
        icon="💻"
        section="tech"
      >
        <div className="checkbox-group">
          {technologies.map(tech => (
            <label key={tech} className="checkbox-item">
              <input
                type="checkbox"
                checked={selectedTechs.includes(tech)}
                onChange={() => toggleTech(tech)}
              />
              <span className="checkbox-label">{tech}</span>
              <span className="checkbox-count">(12)</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Price Range Filter */}
      <FilterSection 
        title="Giá (VND)" 
        icon="💰"
        section="price"
      >
        <div className="price-filter">
          <div className="price-inputs">
            <input
              type="number"
              placeholder="Min"
              value={priceMin}
              onChange={(e) => setPriceMin(Number(e.target.value))}
              className="price-input"
            />
            <span>-</span>
            <input
              type="number"
              placeholder="Max"
              value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              className="price-input"
            />
          </div>

          <div className="range-sliders">
            <input
              type="range"
              min="0"
              max="1000000"
              step="10000"
              value={priceMin}
              onChange={(e) => setPriceMin(Number(e.target.value))}
              className="slider slider-min"
            />
            <input
              type="range"
              min="0"
              max="1000000"
              step="10000"
              value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              className="slider slider-max"
            />
          </div>

          <div className="price-display">
            {(priceMin/1000).toFixed(0)}k - {(priceMax/1000).toFixed(0)}k VND
          </div>
        </div>
      </FilterSection>

      {/* Rating Filter */}
      <FilterSection 
        title="Đánh Giá" 
        icon="⭐"
        section="rating"
      >
        <div className="checkbox-group">
          {[5, 4, 3, 2, 1].map(rating => (
            <label key={rating} className="checkbox-item">
              <input
                type="checkbox"
                checked={selectedRatings.includes(rating)}
                onChange={() => toggleRating(rating)}
              />
              <span className="rating-display">
                {Array(rating).fill('⭐').join('')}
              </span>
              <span className="checkbox-count">(24)</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Date Filter */}
      <FilterSection 
        title="Ngày Đăng" 
        icon="📅"
        section="date"
      >
        <div className="checkbox-group">
          {['last-week', 'last-month', 'last-quarter'].map(date => {
            const labels = {
              'last-week': 'Tuần này',
              'last-month': 'Tháng này',
              'last-quarter': 'Quý này'
            };
            return (
              <label key={date} className="checkbox-item">
                <input
                  type="checkbox"
                  checked={selectedDates.includes(date)}
                  onChange={() => toggleDate(date)}
                />
                <span className="checkbox-label">{labels[date]}</span>
              </label>
            );
          })}
        </div>
      </FilterSection>
    </aside>
  );
};

export default FilterSidebar;
```

### Updated: `src/pages/Home.jsx`

```jsx
import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import FilterSidebar from '../components/FilterSidebar';
import CodeCard from '../components/CodeCard';
import { getAllSourceCodes } from '../firebase/services';
import './Home.css';

const Home = () => {
  const [codes, setCodes] = useState([]);
  const [filteredCodes, setFilteredCodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    technologies: [],
    priceMin: 0,
    priceMax: 1000000,
    ratings: [],
    dates: [],
    search: ''
  });
  const [sortBy, setSortBy] = useState('newest');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  useEffect(() => {
    loadCodes();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, sortBy, codes]);

  const loadCodes = async () => {
    try {
      const data = await getAllSourceCodes();
      setCodes(data);
    } catch (error) {
      console.error('Lỗi tải dữ liệu:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...codes];

    // Technology filter
    if (filters.technologies.length > 0) {
      filtered = filtered.filter(code =>
        code.techStack?.some(tech => filters.technologies.includes(tech))
      );
    }

    // Price filter
    filtered = filtered.filter(code =>
      code.price >= filters.priceMin && code.price <= filters.priceMax
    );

    // Rating filter
    if (filters.ratings.length > 0) {
      filtered = filtered.filter(code =>
        filters.ratings.includes(Math.floor(code.rating || 4.5))
      );
    }

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(code =>
        code.title.toLowerCase().includes(searchLower) ||
        code.description.toLowerCase().includes(searchLower)
      );
    }

    // Sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'popular':
          return (b.purchaseCount || 0) - (a.purchaseCount || 0);
        default:
          return 0;
      }
    });

    setFilteredCodes(filtered);
  };

  const allTechs = [...new Set(codes.flatMap(code => code.techStack || []))];

  return (
    <div>
      <Navbar />
      
      <div className="home-container">
        {/* Filter Sidebar */}
        <FilterSidebar 
          onFilterChange={setFilters}
          technologies={allTechs}
          isMobile={window.innerWidth <= 768}
        />

        {/* Main Content */}
        <main className="home-content">
          {/* Top Bar with Sort & View Options */}
          <div className="content-header">
            <div className="results-info">
              {filteredCodes.length} results
            </div>

            <div className="sort-controls">
              <label>Sắp xếp:</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="newest">Mới nhất</option>
                <option value="price-low">Giá: Thấp đến Cao</option>
                <option value="price-high">Giá: Cao đến Thấp</option>
                <option value="rating">Đánh giá cao nhất</option>
                <option value="popular">Phổ biến nhất</option>
              </select>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="loading">Đang tải...</div>
          )}

          {/* No Results */}
          {!loading && filteredCodes.length === 0 && (
            <div className="no-results">
              <h3>Không tìm thấy kết quả</h3>
              <p>Thử thay đổi filter hoặc từ khóa tìm kiếm</p>
            </div>
          )}

          {/* Products Grid */}
          {!loading && filteredCodes.length > 0 && (
            <div className="codes-grid">
              {filteredCodes.map(code => (
                <CodeCard key={code.id} code={code} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Home;
```

---

## 🎨 CSS IMPLEMENTATION

### File: `src/components/FilterSidebar.css`

```css
.filter-sidebar {
  width: 280px;
  background: white;
  border-right: 1px solid #E5E7EB;
  padding: 24px 20px;
  position: sticky;
  top: 70px;
  height: calc(100vh - 70px);
  overflow-y: auto;
}

@media (max-width: 1024px) {
  .filter-sidebar {
    width: 240px;
    padding: 20px 16px;
  }
}

@media (max-width: 768px) {
  .filter-sidebar {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    height: 100%;
    z-index: 200;
    border-right: none;
    border-radius: 0;
    animation: slideIn 0.3s ease;
  }

  .filter-sidebar.mobile {
    display: block;
  }
}

@keyframes slideIn {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
}

/* Active Filters Header */
.active-filters {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background: #F0F4FF;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: 13px;
}

.filter-count {
  color: #6366F1;
  font-weight: 600;
}

.reset-btn {
  background: white;
  border: 1px solid #E5E7EB;
  color: #6B7280;
  padding: 4px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
  transition: all 0.3s ease;
}

.reset-btn:hover {
  border-color: #6366F1;
  color: #6366F1;
}

/* Filter Section */
.filter-section {
  margin-bottom: 24px;
  border-bottom: 1px solid #E5E7EB;
  padding-bottom: 20px;
}

.filter-section:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.filter-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  background: none;
  border: none;
  padding: 0;
  font-size: 15px;
  font-weight: 700;
  color: #1F2937;
  cursor: pointer;
  transition: color 0.3s ease;
}

.filter-title:hover {
  color: #6366F1;
}

.title-content {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-icon {
  color: #6366F1;
  font-size: 16px;
}

.expand-icon {
  font-size: 12px;
  transition: transform 0.3s ease;
  color: #9CA3AF;
}

.expand-icon.expanded {
  transform: rotate(180deg);
}

.filter-content {
  margin-top: 12px;
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Checkbox Group */
.checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.checkbox-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 8px;
  cursor: pointer;
  border-radius: 6px;
  transition: background 0.3s ease;
  user-select: none;
}

.checkbox-item:hover {
  background: #F9FAFB;
}

.checkbox-item input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #6366F1;
}

.checkbox-label {
  flex: 1;
  font-size: 14px;
  color: #374151;
  font-weight: 500;
}

.checkbox-count {
  font-size: 12px;
  color: #9CA3AF;
}

.rating-display {
  font-size: 13px;
  letter-spacing: -2px;
}

/* Price Filter */
.price-filter {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.price-inputs {
  display: flex;
  align-items: center;
  gap: 8px;
}

.price-input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  font-size: 13px;
  color: #1F2937;
}

.price-input:focus {
  outline: none;
  border-color: #6366F1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.range-sliders {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.slider {
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: #E5E7EB;
  outline: none;
  -webkit-appearance: none;
  appearance: none;
}

.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #6366F1;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(99, 102, 241, 0.3);
}

.slider::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #6366F1;
  cursor: pointer;
  border: none;
  box-shadow: 0 2px 8px rgba(99, 102, 241, 0.3);
}

.price-display {
  text-align: center;
  font-size: 13px;
  font-weight: 600;
  color: #6366F1;
}

/* Scrollbar styling */
.filter-sidebar::-webkit-scrollbar {
  width: 6px;
}

.filter-sidebar::-webkit-scrollbar-track {
  background: transparent;
}

.filter-sidebar::-webkit-scrollbar-thumb {
  background: #D1D5DB;
  border-radius: 3px;
}

.filter-sidebar::-webkit-scrollbar-thumb:hover {
  background: #9CA3AF;
}
```

### File: `src/pages/Home.css` (Updated)

```css
.home-container {
  display: flex;
  margin-top: 40px;
  min-height: calc(100vh - 70px);
}

.home-content {
  flex: 1;
  padding: 0 24px 40px;
}

@media (max-width: 768px) {
  .home-container {
    flex-direction: column;
  }

  .home-content {
    padding: 0 16px 40px;
  }
}

/* Content Header */
.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: white;
  border-radius: 12px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.results-info {
  font-size: 14px;
  color: #6B7280;
  font-weight: 500;
}

.sort-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sort-controls label {
  font-size: 14px;
  color: #374151;
  font-weight: 500;
}

.sort-controls select {
  padding: 8px 12px;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  font-size: 14px;
  color: #1F2937;
  background: white;
  cursor: pointer;
}

.sort-controls select:hover {
  border-color: #6366F1;
}

.sort-controls select:focus {
  outline: none;
  border-color: #6366F1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

/* Grid */
.codes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
}

@media (max-width: 768px) {
  .codes-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 16px;
  }
}

@media (max-width: 480px) {
  .codes-grid {
    grid-template-columns: 1fr;
  }
}

/* No Results */
.no-results {
  text-align: center;
  padding: 60px 20px;
  background: white;
  border-radius: 12px;
}

.no-results h3 {
  font-size: 18px;
  color: #1F2937;
  margin-bottom: 12px;
}

.no-results p {
  color: #6B7280;
  font-size: 14px;
}
```

---

## 🔧 FILES TO MODIFY/CREATE

| File | Action | Details |
|------|--------|---------|
| `src/components/FilterSidebar.jsx` | **Create** | Complete filter sidebar component |
| `src/components/FilterSidebar.css` | **Create** | Filter styling |
| `src/pages/Home.jsx` | **Modify** | Add FilterSidebar, update filter logic |
| `src/pages/Home.css` | **Modify** | Add layout styles for sidebar |

---

## ✨ NEW FEATURES

1. **Expandable Filter Sections** - Collapse/expand each filter type
2. **Range Slider** - Visual price range selector
3. **Multiple Checkboxes** - Select multiple values
4. **Active Filter Badge** - Shows count of active filters
5. **Reset Button** - Clear all filters instantly
6. **Filter Counts** - Show items count per filter
7. **Sticky Sidebar** - Remains visible while scrolling
8. **Mobile Responsive** - Sidebar becomes modal on mobile
9. **Sort Options** - Multiple sorting criteria
10. **Results Counter** - Shows filtered results count

---

## ⏱️ TIMELINE & EFFORT

| Task | Hours | Status |
|------|-------|--------|
| Create FilterSidebar component | 2 | 📋 TODO |
| Range slider implementation | 1.5 | 📋 TODO |
| CSS styling | 2 | 📋 TODO |
| Update Home.jsx | 1.5 | 📋 TODO |
| Mobile responsiveness | 1 | 📋 TODO |
| Testing & refinements | 1 | 📋 TODO |
| **Total** | **9 hours** | |

**Estimated completion:** 1-1.5 days

---

## 📋 IMPLEMENTATION CHECKLIST

- [ ] Create FilterSidebar.jsx
- [ ] Implement filter sections
- [ ] Add range slider for price
- [ ] Add checkbox functionality
- [ ] Implement reset filters
- [ ] Add active filter badge
- [ ] Update Home.jsx to use sidebar
- [ ] Add sort dropdown
- [ ] Implement responsive design
- [ ] Test all filters
- [ ] Test mobile version
- [ ] Performance optimization

---

## 🎯 BEFORE & AFTER

**Before:**
- 2 simple select dropdowns
- Inline filter layout
- No price range visualization
- No filter count display

**After:**
- Sidebar with multiple expandable filters
- Technology checkboxes
- Price range slider
- Rating filter
- Date filter
- Active filter badge
- Reset button
- Sort dropdown
- Mobile modal filter
