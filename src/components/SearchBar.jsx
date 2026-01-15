import React, { useState, useRef, useEffect } from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './SearchBar.css';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [isActive, setIsActive] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/?search=${encodeURIComponent(query)}`);
      setQuery('');
    }
  };

  const handleClear = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSearch} className="search-form">
        <FaSearch className="search-icon-left" />
        <input
          ref={inputRef}
          type="text"
          placeholder="Tìm kiếm source code..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsActive(true)}
          onBlur={() => setTimeout(() => setIsActive(false), 200)}
          className="search-input"
        />
        {query && (
          <button type="button" className="search-clear" onClick={handleClear}>
            <FaTimes />
          </button>
        )}
      </form>
    </div>
  );
};

export default SearchBar;
