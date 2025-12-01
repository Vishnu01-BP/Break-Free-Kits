import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { handleCTAClick } from './FacebookPixel';

export default function StickyButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrolled = window.pageYOffset;
      const heroHeight = window.innerHeight;
      
      if (scrolled > heroHeight) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden animate-slide-in-up">
      <button 
        onClick={handleCTAClick}
        className="mobile-button w-full bg-red-500 hover:bg-red-600 active:bg-red-700 text-white shadow-lg animate-pulse-subtle"
      >
        <Heart className="w-5 h-5 animate-pulse" />
        Start Healing Now - $29
      </button>
    </div>
  );
}
