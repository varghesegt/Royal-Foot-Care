import React, { useState, useEffect } from 'react';
import { FaArrowUp } from 'react-icons/fa';

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 left-6 z-50 p-3.5 bg-[#121922]/90 hover:bg-teal-500 text-teal-300 hover:text-slate-950 border border-white/15 rounded-full shadow-luxury backdrop-blur-md hover:scale-105 transition-all duration-200"
      aria-label="Scroll back to top"
    >
      <FaArrowUp className="text-base" />
    </button>
  );
}
