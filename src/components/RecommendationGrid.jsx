import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './RecommendationGrid.css';

function RecommendationGrid() {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const products = [
    { id: "r1", name: "Polo with Contras Trims", price: "$32", old: "$40", disc: "-20%", rating: "4.8", img: "https://images.unsplash.com/photo-1578681994506-b8f463449011?q=80&w=600&auto=format&fit=crop" },
    { id: "r2", name: "Washed Graphic T-Shirt", price: "$18", rating: "4.5", img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop" },
    { id: "r3", name: "Polo with Fraying Details", price: "$60", rating: "4.9", img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=600&auto=format&fit=crop" },
    { id: "r4", name: "Striped Jacket", price: "$120", old: "$150", disc: "-20%", rating: "5.0", img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop" }
  ];

  return (
    <div className="recommendation-section">
      <h2>You might also like</h2>
      <div className="rec-grid">
        {products.map((p, i) => (
          <div className="rec-card" key={i} onClick={() => {
            addToCart(p);
            navigate('/checkout');
          }} style={{ cursor: 'pointer' }}>
            <div className="rec-image-box" style={{ position: 'relative' }}>
               <img src={p.img} alt={p.name} />
               <div className="rec-overlay" style={{
                 position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.2)', opacity: 0, transition: 'opacity 0.3s', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '16px', gap: '8px'
               }} onMouseEnter={(e) => e.currentTarget.style.opacity = 1} onMouseLeave={(e) => e.currentTarget.style.opacity = 0}>
                 <button style={{ width: '100%', padding: '10px', backgroundColor: '#fff', border: 'none', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer', textTransform: 'uppercase' }} onClick={(e) => {
                   e.stopPropagation();
                   addToCart(p);
                 }}>Add to Cart</button>
                 <button style={{ width: '100%', padding: '10px', backgroundColor: '#111', color: '#fff', border: 'none', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer', textTransform: 'uppercase' }} onClick={(e) => {
                   e.stopPropagation();
                   addToCart(p);
                   navigate('/checkout');
                 }}>Buy Now</button>
               </div>
            </div>
            <div className="rec-details">
              <h4>{p.name}</h4>
              <div className="rec-rating">
                <span className="icon">star</span>
                <span className="icon">star</span>
                <span className="icon">star</span>
                <span className="icon">star</span>
                <span className="icon">star_half</span>
                {p.rating}
              </div>
              <div className="rec-price">
                <span className="current">{p.price}</span>
                {p.old && <span className="old">{p.old}</span>}
                {p.disc && <span className="discount">{p.disc}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecommendationGrid;
