import React, { useState, useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

function Navbar() {
  const { totalItems } = useCart();
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsCategoryOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      <div className="top-bar">
        <div className="hamburger">
          <span></span>
          <span></span>
          <span></span>
        </div>
        
        <NavLink to="/" className="logo" style={{ textDecoration: 'none' }}>
          <div className="logo-icon">L</div>
          LUMVO
        </NavLink>
        
        <div className="top-right">
          <NavLink to="/about">About</NavLink>
          <NavLink to="/faqs">FAQs</NavLink>
          <NavLink to="/checkout" className="bag-btn">
            <span className="icon">shopping_bag</span>
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </NavLink>
        </div>
      </div>
      
      <div className="bottom-bar">
        <div className="bottom-left">
          <div className="filter-pill-wrapper" ref={dropdownRef} style={{ position: 'relative' }}>
            <div className="filter-pill" onClick={() => setIsCategoryOpen(!isCategoryOpen)}>
              <span>Categories</span> 
              <div className="dropdown-icon" style={{ transform: isCategoryOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }}>
                <span className="icon">keyboard_arrow_down</span>
              </div>
            </div>
            {isCategoryOpen && (
              <div className="category-dropdown" style={{
                position: 'absolute', top: '100%', left: 0, marginTop: '8px', backgroundColor: '#fff', 
                borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', padding: '8px 0',
                minWidth: '200px', zIndex: 100, border: '1px solid #eee', display: 'flex', flexDirection: 'column'
              }}>
                <NavLink to="/category/shirts" className="dropdown-item" onClick={() => setIsCategoryOpen(false)} style={{ padding: '12px 20px', textDecoration: 'none', color: '#333', fontSize: '14px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="icon" style={{ fontSize: '18px', color: '#555' }}>apparel</span> Shirts
                </NavLink>
                <NavLink to="/category/pants" className="dropdown-item" onClick={() => setIsCategoryOpen(false)} style={{ padding: '12px 20px', textDecoration: 'none', color: '#333', fontSize: '14px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="icon" style={{ fontSize: '18px', color: '#555' }}>dry_cleaning</span> Pants
                </NavLink>
                <NavLink to="/category/shoes" className="dropdown-item" onClick={() => setIsCategoryOpen(false)} style={{ padding: '12px 20px', textDecoration: 'none', color: '#333', fontSize: '14px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="icon" style={{ fontSize: '18px', color: '#555' }}>steps</span> Shoes
                </NavLink>
                <NavLink to="/category/bags" className="dropdown-item" onClick={() => setIsCategoryOpen(false)} style={{ padding: '12px 20px', textDecoration: 'none', color: '#333', fontSize: '14px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="icon" style={{ fontSize: '18px', color: '#555' }}>shopping_bag</span> Bags
                </NavLink>
              </div>
            )}
          </div>
          <div className="filter-pill">
            <span>New Product</span> 
            <div className="dropdown-icon"><span className="icon">keyboard_arrow_down</span></div>
          </div>
          
          <div className="search-pill">
            <input type="text" placeholder="Search" />
            <div className="search-icon-btn"><span className="icon">search</span></div>
          </div>
        </div>
        
        <div className="tags">
          <NavLink to="/category/men" className="animated-tag-link">
            <button className="animated-tag" alt="MEN">
              <i>M</i><i>E</i><i>N</i>
            </button>
          </NavLink>
          <NavLink to="/category/women" className="animated-tag-link">
            <button className="animated-tag pink" alt="WOMEN">
              <i>W</i><i>O</i><i>M</i><i>E</i><i>N</i>
            </button>
          </NavLink>
          <NavLink to="/category/children" className="animated-tag-link">
            <button className="animated-tag yellow" alt="CHILDREN">
              <i>C</i><i>H</i><i>I</i><i>L</i><i>D</i><i>R</i><i>E</i><i>N</i>
            </button>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
