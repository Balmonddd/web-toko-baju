import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  // Load from local storage or empty array
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('lumvo_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    localStorage.setItem('lumvo_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000); // hide after 3 seconds
  };

  const addToCart = (product) => {
    setCartItems(prev => {
      // Clean price string if it has $ sign
      const priceStr = typeof product.price === 'string' ? product.price.replace('$', '').replace(',', '') : product.price;
      const numericPrice = parseFloat(priceStr) || 0;

      const existingItem = prev.find(item => item.id === product.id || item.name === product.name);
      
      if (existingItem) {
        return prev.map(item => 
          (item.id === product.id || item.name === product.name) 
            ? { ...item, qty: item.qty + 1 } 
            : item
        );
      }

      // Generate a simple ID if product doesn't have one
      const newId = product.id || Date.now().toString() + Math.random().toString(36).substring(2, 5);

      return [...prev, {
        id: newId,
        name: product.name,
        price: numericPrice,
        img: product.img || product.image,
        variant: product.variant || "Standard",
        qty: 1
      }];
    });
    
    showToast(`Added ${product.name} to cart`);
  };

  const updateQuantity = (id, delta) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.qty + delta); // minimum 1
        return { ...item, qty: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      totalItems,
      subtotal,
      toastMessage
    }}>
      {children}
      {/* Toast Notification Component */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: '#111',
          color: '#fff',
          padding: '12px 24px',
          borderRadius: '50px',
          fontSize: '14px',
          fontWeight: '500',
          zIndex: 9999,
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          animation: 'slideUp 0.3s ease forwards'
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: '18px', color: '#4caf50' }}>check_circle</span>
          {toastMessage}
        </div>
      )}
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translate(-50%, 20px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
      `}</style>
    </CartContext.Provider>
  );
}
