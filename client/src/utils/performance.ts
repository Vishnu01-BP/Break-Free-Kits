// Performance utilities for optimizing page load and interactions

// Intersection Observer for lazy animations
export const observeAnimations = () => {
  if (typeof window === 'undefined') return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '50px 0px',
    }
  );

  // Observe all elements with animation classes
  const animatedElements = document.querySelectorAll(
    '.animate-fade-in-up, .animate-fade-in-left, .animate-fade-in-right, .animate-scale-in'
  );
  
  animatedElements.forEach((el) => observer.observe(el));
};

// Preload critical resources
export const preloadCriticalResources = () => {
  if (typeof window === 'undefined') return;

  // Preload WebP image for modern browsers
  const webpLink = document.createElement('link');
  webpLink.rel = 'preload';
  webpLink.href = '/bundle-image.webp';
  webpLink.as = 'image';
  webpLink.type = 'image/webp';
  document.head.appendChild(webpLink);

  // Preload PNG fallback
  const pngLink = document.createElement('link');
  pngLink.rel = 'preload';
  pngLink.href = '/bundle-image-optimized.png';
  pngLink.as = 'image';
  pngLink.type = 'image/png';
  document.head.appendChild(pngLink);

  // Preload Gumroad for faster checkout
  const gumroadLink = document.createElement('link');
  gumroadLink.rel = 'dns-prefetch';
  gumroadLink.href = '//gumroad.com';
  document.head.appendChild(gumroadLink);
};

// Optimize scroll performance
export const optimizeScrolling = () => {
  if (typeof window === 'undefined') return;

  let ticking = false;

  const updateScrollElements = () => {
    // Add any scroll-based optimizations here
    ticking = false;
  };

  const handleScroll = () => {
    if (!ticking) {
      requestAnimationFrame(updateScrollElements);
      ticking = true;
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
};

// Web Vitals optimization
export const optimizeWebVitals = () => {
  if (typeof window === 'undefined') return;

  // Optimize LCP by ensuring critical resources load first
  if ('loading' in HTMLImageElement.prototype) {
    // Browser supports native lazy loading
    const images = document.querySelectorAll('img[data-lazy]');
    images.forEach((img) => {
      img.setAttribute('loading', 'lazy');
    });
  }

  // Optimize CLS by setting image dimensions
  const images = document.querySelectorAll('img:not([width]):not([height])');
  images.forEach((img) => {
    const imageElement = img as HTMLImageElement;
    imageElement.addEventListener('load', () => {
      if (!imageElement.getAttribute('width') && !imageElement.getAttribute('height')) {
        imageElement.setAttribute('width', imageElement.naturalWidth.toString());
        imageElement.setAttribute('height', imageElement.naturalHeight.toString());
      }
    });
  });
};

// Initialize all performance optimizations
export const initPerformanceOptimizations = () => {
  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      preloadCriticalResources();
      optimizeScrolling();
      optimizeWebVitals();
      // Delay animation observer to avoid blocking initial render
      setTimeout(observeAnimations, 100);
    });
  } else {
    preloadCriticalResources();
    optimizeScrolling();
    optimizeWebVitals();
    setTimeout(observeAnimations, 100);
  }
};