import React, { useEffect, useRef, useState } from 'react';

function ScrollReveal({ children, animation = 'reveal-up', threshold = 0.15 }) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Hentikan pemantauan setelah elemen muncul agar animasi terjadi 1x saja
          observer.unobserve(entry.target); 
        }
      });
    }, { 
      threshold: threshold,
      rootMargin: "0px 0px -50px 0px"
    });

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }
    
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [threshold]);

  return (
    <div
      ref={domRef}
      className={`reveal ${animation} ${isVisible ? 'is-visible' : ''}`}
    >
      {children}
    </div>
  );
}

export default ScrollReveal;
