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
        .filter(p => 
          p.id !== currentId && 
          p.techStack?.some(t => techStack.includes(t))
        )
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

  if (products.length === 0) return null;

  return (
    <section className="related-products">
      <h2>Sản phẩm liên quan</h2>
      <div className="carousel-container">
        {products.length > 3 && (
          <button 
            className="carousel-btn carousel-btn-left" 
            onClick={() => scroll('left')}
          >
            <FaChevronLeft />
          </button>
        )}
        <div className="related-carousel">
          {products.map(product => (
            <div key={product.id} className="carousel-item">
              <CodeCard code={product} />
            </div>
          ))}
        </div>
        {products.length > 3 && (
          <button 
            className="carousel-btn carousel-btn-right" 
            onClick={() => scroll('right')}
          >
            <FaChevronRight />
          </button>
        )}
      </div>
    </section>
  );
};

export default RelatedProducts;
