import React, { useState, useEffect } from 'react';
import { FaFilter, FaChevronDown } from 'react-icons/fa';
import './FilterSidebar.css';

const FilterSidebar = ({ 
  onFilterChange, 
  technologies = [],
  maxPrice = 5000000
}) => {
  const [selectedTechs, setSelectedTechs] = useState([]);
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(maxPrice);
  const [expandedSections, setExpandedSections] = useState({
    tech: true,
    price: true
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      notifyFilterChange();
    }, 300);
    return () => clearTimeout(timer);
  }, [priceMin, priceMax, selectedTechs]);

  const notifyFilterChange = () => {
    onFilterChange?.({
      technologies: selectedTechs,
      priceMin,
      priceMax
    });
  };

  const toggleTech = (tech) => {
    setSelectedTechs(prev => 
      prev.includes(tech) 
        ? prev.filter(t => t !== tech)
        : [...prev, tech]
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
    setPriceMax(maxPrice);
  };

  const activeFiltersCount = 
    selectedTechs.length + 
    (priceMin !== 0 || priceMax !== maxPrice ? 1 : 0);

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
    <aside className="filter-sidebar">
      {/* Header */}
      <div className="filter-header">
        <h3><FaFilter /> Bộ lọc</h3>
        {activeFiltersCount > 0 && (
          <button className="reset-btn" onClick={resetFilters}>
            Xóa ({activeFiltersCount})
          </button>
        )}
      </div>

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

          <div className="range-slider-container">
            <input
              type="range"
              min="0"
              max={maxPrice}
              step="100000"
              value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              className="slider"
            />
          </div>

          <div className="price-display">
            {(priceMin/1000).toFixed(0)}k - {(priceMax/1000).toFixed(0)}k VND
          </div>
        </div>
      </FilterSection>
    </aside>
  );
};

export default FilterSidebar;
