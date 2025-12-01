declare global {
  interface Window {
    fbq: any;
  }
}

// Initialize Facebook Pixel if not already done
export const initFacebookPixel = () => {
  if (typeof window !== 'undefined' && !window.fbq) {
    console.warn('Facebook Pixel not loaded yet');
    return false;
  }
  return true;
};

// Track various events
export const trackEvent = (eventName: string, parameters?: any) => {
  if (typeof window !== 'undefined' && window.fbq) {
    try {
      window.fbq('track', eventName, parameters);
      console.log(`Facebook Pixel: Tracked ${eventName}`, parameters);
    } catch (error) {
      console.error('Facebook Pixel tracking error:', error);
    }
  } else {
    console.warn('Facebook Pixel not available for tracking:', eventName);
  }
};

// Track purchase intent (when user clicks CTA)
export const trackPurchaseIntent = () => {
  trackEvent('InitiateCheckout', {
    value: 29.00,
    currency: 'USD',
    content_name: 'Anxious Attachment Healing Kit',
    content_category: 'Digital Product',
    content_type: 'product'
  });
};

// Track actual purchase completion (call this from Gumroad webhook if needed)
export const trackPurchase = () => {
  trackEvent('Purchase', {
    value: 29.00,
    currency: 'USD',
    content_name: 'Anxious Attachment Healing Kit',
    content_category: 'Digital Product',
    content_type: 'product'
  });
};

// Track page view events
export const trackPageView = (pageName?: string) => {
  trackEvent('PageView', pageName ? { page_name: pageName } : undefined);
};

// Track when user shows interest (scroll, time on page, etc.)
export const trackViewContent = () => {
  trackEvent('ViewContent', {
    content_name: 'Anxious Attachment Healing Kit',
    content_category: 'Digital Product',
    value: 29.00,
    currency: 'USD'
  });
};

// Main CTA click handler
export const handleCTAClick = () => {
  // Track purchase intent when user clicks
  trackPurchaseIntent();
  
  // Add a small delay to ensure pixel fires
  setTimeout(() => {
    window.open('https://kdptycoon.gumroad.com/l/anxious-attachment-healing-kit?wanted=true', '_blank');
  }, 100);
};
