import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './FeaturedProducts.css';

// Custom hook for drag-to-scroll with momentum/inertia
function useDragScroll() {
  const ref = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftPos = useRef(0);
  const hasDragged = useRef(false);
  
  // Momentum tracking
  const velocity = useRef(0);
  const lastX = useRef(0);
  const lastTime = useRef(0);
  const momentumRAF = useRef(null);

  // Cancel any ongoing momentum animation
  const cancelMomentum = useCallback(() => {
    if (momentumRAF.current) {
      cancelAnimationFrame(momentumRAF.current);
      momentumRAF.current = null;
    }
  }, []);

  // Apply momentum after release
  const applyMomentum = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    const friction = 0.95; // Deceleration factor (higher = longer glide)
    const minVelocity = 0.5; // Stop when velocity is negligible

    const step = () => {
      if (Math.abs(velocity.current) < minVelocity) {
        velocity.current = 0;
        return;
      }
      
      el.scrollLeft += velocity.current;
      velocity.current *= friction;
      
      // Stop at boundaries
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft <= 0 || el.scrollLeft >= maxScroll) {
        velocity.current = 0;
        return;
      }
      
      momentumRAF.current = requestAnimationFrame(step);
    };

    momentumRAF.current = requestAnimationFrame(step);
  }, []);

  const onMouseDown = useCallback((e) => {
    cancelMomentum();
    isDragging.current = true;
    hasDragged.current = false;
    startX.current = e.pageX - ref.current.offsetLeft;
    scrollLeftPos.current = ref.current.scrollLeft;
    lastX.current = e.pageX;
    lastTime.current = Date.now();
    velocity.current = 0;
    ref.current.style.cursor = 'grabbing';
    ref.current.style.userSelect = 'none';
  }, [cancelMomentum]);

  const onMouseMove = useCallback((e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    
    const now = Date.now();
    const dt = now - lastTime.current;
    const x = e.pageX - ref.current.offsetLeft;
    const walk = (x - startX.current) * 1.2;
    
    if (Math.abs(walk) > 5) hasDragged.current = true;
    
    // Track velocity (pixels per frame, smoothed)
    if (dt > 0) {
      const dx = e.pageX - lastX.current;
      velocity.current = -dx * (16 / Math.max(dt, 8)) * 0.8; // Normalize to ~60fps
    }
    
    lastX.current = e.pageX;
    lastTime.current = now;
    ref.current.scrollLeft = scrollLeftPos.current - walk;
  }, []);

  const onMouseUp = useCallback(() => {
    isDragging.current = false;
    if (ref.current) {
      ref.current.style.cursor = 'grab';
      ref.current.style.removeProperty('user-select');
    }
    // Apply momentum glide
    if (Math.abs(velocity.current) > 1) {
      applyMomentum();
    }
    setTimeout(() => { hasDragged.current = false; }, 50);
  }, [applyMomentum]);

  const onMouseLeave = useCallback(() => {
    if (isDragging.current) {
      isDragging.current = false;
      if (ref.current) {
        ref.current.style.cursor = 'grab';
        ref.current.style.removeProperty('user-select');
      }
      if (Math.abs(velocity.current) > 1) {
        applyMomentum();
      }
      setTimeout(() => { hasDragged.current = false; }, 50);
    }
  }, [applyMomentum]);

  const onTouchStart = useCallback((e) => {
    cancelMomentum();
    hasDragged.current = false;
    startX.current = e.touches[0].pageX;
  }, [cancelMomentum]);

  const onTouchMove = useCallback((e) => {
    const diff = Math.abs(e.touches[0].pageX - startX.current);
    if (diff > 10) hasDragged.current = true;
  }, []);

  const onTouchEnd = useCallback(() => {
    setTimeout(() => { hasDragged.current = false; }, 50);
  }, []);

  const handlers = {
    onMouseDown,
    onMouseMove,
    onMouseUp,
    onMouseLeave,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  };

  return { ref, hasDragged, handlers };
}

function FeaturedProducts() {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  // Drag scroll for product cards
  const productScroll = useDragScroll();
  // Drag scroll for category tabs
  const tabsScroll = useDragScroll();

  const [dbProducts, setDbProducts] = useState(null);
  
  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => setDbProducts(data.all))
      .catch(err => console.error(err));
  }, []);

  const fallbackProducts = [
    { name: "Casual Shirt", price: "$120", img: "https://images.unsplash.com/photo-1574180566232-aaad1b5b8450?q=80&w=600&auto=format&fit=crop", fav: true, desc: "Premium cotton casual shirt with a relaxed fit for everyday comfort." },
    { name: "Gray - Shirt", price: "$120", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1200&auto=format&fit=crop", fav: false, color: true, desc: "Stylish gray shirt with modern cut, perfect for any occasion." },
    { name: "Leather Shoes", price: "$120", img: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop", fav: false, desc: "Handcrafted genuine leather shoes with premium finish." },
    { name: "Waterproof Jacket", price: "$120", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop", fav: false, desc: "All-weather waterproof jacket with breathable fabric technology." },
    { name: "White Pants", price: "$120", img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600&auto=format&fit=crop", fav: false, desc: "Clean white pants tailored for a sleek, modern silhouette." },
    { name: "Smart Watch", price: "$120", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop", fav: false, desc: "Next-gen smart watch with health tracking and premium design." },
    { name: "Grey T-shirt", price: "$120", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop", fav: false, desc: "Soft-touch grey tee made from organic cotton blend." }
  ];

  const products = dbProducts || fallbackProducts;

  const handleCardClick = (index) => {
    // Don't expand if we just dragged
    if (productScroll.hasDragged.current) return;
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="popular-section">
      <div className="pop-header">
        <h2>Popular products</h2>
        <div
          className="cat-tabs-wrapper"
          ref={tabsScroll.ref}
          {...tabsScroll.handlers}
        >
          <div className="cat-tabs">
            <button className="cat-tab active">All</button>
            <button className="cat-tab">Men's</button>
            <button className="cat-tab">Women's</button>
            <button className="cat-tab">Kids</button>
            <button className="cat-tab">T-shirt</button>
          </div>
        </div>
      </div>
      <div
        className="pop-scroll-wrapper"
        ref={productScroll.ref}
        {...productScroll.handlers}
      >
        <div className="pop-grid">
          {products.map((product, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <div
                className={`pop-card ${isExpanded ? 'expanded' : ''}`}
                key={index}
                onClick={() => handleCardClick(index)}
              >
                <div className="pop-image-box">
                  <img src={product.img} alt={product.name} draggable="false" />
                  <button className={`pop-fav ${product.fav ? 'active' : ''}`} onClick={(e) => e.stopPropagation()}>
                    <span className="icon">favorite</span>
                  </button>
                  {product.color && <div className="color-option"></div>}
                </div>
                <div className="pop-details">
                  <div>
                    <h4>{product.name}</h4>
                    <div className="price">{product.price}</div>
                  </div>
                </div>
                {/* Expanded info panel */}
                <div className="pop-expand-info">
                  <p className="pop-desc">{product.desc}</p>
                  <div className="pop-expand-actions">
                    <button className="pop-add-cart" onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}>
                      <span className="icon">shopping_bag</span> Add to Cart
                    </button>
                    <button className="pop-quick-view" onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                      navigate('/checkout');
                    }}>
                      <span className="icon">shopping_cart_checkout</span> Buy Now
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default FeaturedProducts;

