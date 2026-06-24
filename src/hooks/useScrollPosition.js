import { useState, useEffect } from 'react';

export function useScrollPosition() {
  const [scrollState, setScrollState] = useState({
    x: 0,
    y: 0,
    isScrolled: false,
    scrollDirection: null,
  });

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const direction = currentY > lastY ? 'down' : currentY < lastY ? 'up' : null;
      
      setScrollState({
        x: window.scrollX,
        y: currentY,
        isScrolled: currentY > 50,
        scrollDirection: direction,
      });
      
      lastY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrollState;
}
