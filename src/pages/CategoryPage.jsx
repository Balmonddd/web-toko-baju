import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ScrollReveal from '../components/ScrollReveal';
import './CategoryPage.css';

const MOCK_DATA = {
  men: [
    { name: "Casual Denim Shirt", price: "$85", img: "https://images.unsplash.com/photo-1596755094514-f87e32f85e23?q=80&w=600&auto=format&fit=crop" },
    { name: "Wool Blend Overcoat", price: "$295", img: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=600&auto=format&fit=crop" },
    { name: "Classic Formal Shoes", price: "$150", img: "https://images.unsplash.com/photo-1614252339460-e1f15783459f?q=80&w=600&auto=format&fit=crop" },
    { name: "Vintage Leather Jacket", price: "$320", img: "https://images.unsplash.com/photo-1520975954732-57dd22299614?q=80&w=600&auto=format&fit=crop" },
    { name: "Urban Street Hoodie", price: "$110", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop" }
  ],
  women: [
    { name: "Silk Wrap Dress", price: "$180", img: "https://images.unsplash.com/photo-1515347619152-16b7e640d216?q=80&w=600&auto=format&fit=crop" },
    { name: "Elegant Leather Tote", price: "$125", img: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=600&auto=format&fit=crop" },
    { name: "Cashmere Sweater", price: "$210", img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=600&auto=format&fit=crop" },
    { name: "Statement Sunglasses", price: "$95", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop" },
    { name: "Summer Floral Blouse", price: "$75", img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop" }
  ],
  children: [
    { name: "Playful Cotton Tee", price: "$25", img: "https://images.unsplash.com/photo-1519238263530-99abad674e40?q=80&w=600&auto=format&fit=crop" },
    { name: "Cozy Knit Cardigan", price: "$45", img: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=600&auto=format&fit=crop" },
    { name: "Tiny Denim Overalls", price: "$55", img: "https://images.unsplash.com/photo-1519689680058-324335877eba?q=80&w=600&auto=format&fit=crop" },
    { name: "Soft Sneakers", price: "$40", img: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=600&auto=format&fit=crop" }
  ],
  shirts: [
    { name: "Casual Denim Shirt", price: "$85", img: "https://images.unsplash.com/photo-1596755094514-f87e32f85e23?q=80&w=600&auto=format&fit=crop" },
    { name: "Playful Cotton Tee", price: "$25", img: "https://images.unsplash.com/photo-1519238263530-99abad674e40?q=80&w=600&auto=format&fit=crop" },
    { name: "Summer Floral Blouse", price: "$75", img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop" },
    { name: "Silk Wrap Dress", price: "$180", img: "https://images.unsplash.com/photo-1515347619152-16b7e640d216?q=80&w=600&auto=format&fit=crop" }
  ],
  pants: [
    { name: "Tiny Denim Overalls", price: "$55", img: "https://images.unsplash.com/photo-1519689680058-324335877eba?q=80&w=600&auto=format&fit=crop" },
    { name: "Classic Chinos", price: "$65", img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600&auto=format&fit=crop" },
    { name: "Slim Fit Jeans", price: "$75", img: "https://images.unsplash.com/photo-1542272604-78021b0e5170?q=80&w=600&auto=format&fit=crop" }
  ],
  shoes: [
    { name: "Classic Formal Shoes", price: "$150", img: "https://images.unsplash.com/photo-1614252339460-e1f15783459f?q=80&w=600&auto=format&fit=crop" },
    { name: "Soft Sneakers", price: "$40", img: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=600&auto=format&fit=crop" },
    { name: "Leather Boots", price: "$120", img: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop" }
  ],
  bags: [
    { name: "Elegant Leather Tote", price: "$125", img: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=600&auto=format&fit=crop" },
    { name: "Canvas Backpack", price: "$45", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop" }
  ]
};

function CategoryPage() {
  const { id } = useParams();
  const categoryId = id?.toLowerCase() || 'men';
  const [dbProducts, setDbProducts] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();
  const { addToCart } = useCart();

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        setDbProducts(data.categorized);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch products:", err);
        setLoading(false);
      });
  }, []);

  // Scroll to top when category changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [categoryId]);

  const products = (dbProducts && dbProducts[categoryId]) || MOCK_DATA[categoryId] || [];

  if (loading) {
    return <div style={{ padding: '100px 20px', textAlign: 'center' }}>Loading products...</div>;
  }

  return (
    <div className="category-page">
      <ScrollReveal animation="reveal-scale" threshold={0.1}>
        <div className="category-header">
          <h1 style={{ textTransform: 'capitalize' }}>{categoryId}'s Collection</h1>
          <p>Discover the finest selection of premium {categoryId} crafted meticulously for the modern individual.</p>
        </div>
      </ScrollReveal>

      <div className="category-grid">
        {products.map((product, idx) => (
          <ScrollReveal key={`${categoryId}-${idx}`} animation="reveal-up" threshold={0.05}>
            <div className="cat-product-card" onClick={() => {
              addToCart(product);
              navigate('/checkout');
            }} style={{ cursor: 'pointer' }}>
              <div className="cat-img-box" style={{ position: 'relative' }}>
                <img src={product.img} alt={product.name} />
                <div className="cat-overlay" style={{
                  position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.2)', opacity: 0, transition: 'opacity 0.3s', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '16px', gap: '8px'
                }} onMouseEnter={(e) => e.currentTarget.style.opacity = 1} onMouseLeave={(e) => e.currentTarget.style.opacity = 0}>
                  <button style={{ width: '100%', padding: '10px', backgroundColor: '#fff', border: 'none', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer', textTransform: 'uppercase' }} onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product);
                  }}>Add to Cart</button>
                  <button style={{ width: '100%', padding: '10px', backgroundColor: '#111', color: '#fff', border: 'none', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer', textTransform: 'uppercase' }} onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product);
                    navigate('/checkout');
                  }}>Buy Now</button>
                </div>
              </div>
              <div className="cat-details">
                <h3>{product.name}</h3>
                <span className="price">{product.price}</span>
              </div>
            </div>
          </ScrollReveal>
        ))}
        {products.length === 0 && <p className="no-products">Belum ada produk di kategori ini.</p>}
      </div>
    </div>
  );
}

export default CategoryPage;
