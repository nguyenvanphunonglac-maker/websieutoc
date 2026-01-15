import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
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
    priceMax: 5000000
  });
  const [sortBy, setSortBy] = useState('newest');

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

    // Sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        default:
          return 0;
      }
    });

    setFilteredCodes(filtered);
  };

  const allTechs = [...new Set(codes.flatMap(code => code.techStack || []))];
  const maxPrice = Math.max(...codes.map(c => c.price), 5000000);

  return (
    <div>
      <Navbar />
      <HeroSection />

      <div className="home-container">
        {/* Filter Sidebar */}
        <FilterSidebar 
          onFilterChange={setFilters}
          technologies={allTechs}
          maxPrice={maxPrice}
        />

        {/* Main Content */}
        <main className="home-content">
          {/* Top Bar */}
          <div className="content-header">
            <div className="results-info">
              {filteredCodes.length} kết quả
            </div>

            <div className="sort-controls">
              <label>Sắp xếp:</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="newest">Mới nhất</option>
                <option value="price-low">Giá: Thấp đến Cao</option>
                <option value="price-high">Giá: Cao đến Thấp</option>
              </select>
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="loading">Đang tải...</div>
          )}

          {/* No Results */}
          {!loading && filteredCodes.length === 0 && (
            <div className="no-results">
              <h3>Không tìm thấy kết quả</h3>
              <p>Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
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
