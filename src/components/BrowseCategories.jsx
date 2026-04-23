import React from 'react';
import { useNavigate } from 'react-router-dom';
import './BrowseCategories.css';

function BrowseCategories() {
  const navigate = useNavigate();

  const categories = [
    { name: "Shoes", slug: "shoes", img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop" },
    { name: "Brush", slug: "women", img: "https://images.unsplash.com/photo-1590159763121-7c9bf39cdfb8?q=80&w=600&auto=format&fit=crop" },
    { name: "Bag", slug: "bags", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=600&auto=format&fit=crop" },
    { name: "Shirt", slug: "shirts", img: "https://images.unsplash.com/photo-1596755094514-f87e32f85e23?q=80&w=600&auto=format&fit=crop" }
  ];

  return (
    <div className="categories-section">
      <div className="cat-header">
        <h2>Browse by categories</h2>
        <div className="cat-tabs">
          <button className="cat-tab active" onClick={() => navigate('/category/women')}>All</button>
          <button className="cat-tab" onClick={() => navigate('/category/men')}>Men</button>
          <button className="cat-tab" onClick={() => navigate('/category/women')}>Women</button>
        </div>
      </div>
      <div className="cat-cards">
        {categories.map((cat, index) => (
          <div className="cat-card" key={index} onClick={() => navigate(`/category/${cat.slug}`)} style={{ cursor: 'pointer' }}>
            <img src={cat.img} alt={cat.name} />
            <div className="cat-label">{cat.name} <span className="icon" style={{fontSize: '14px'}}>arrow_forward</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BrowseCategories;
