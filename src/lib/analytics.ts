// Analytics configuration for SEO and tracking

export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-XXXXXXXXXX';

// Google Analytics
export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_TRACKING_ID, {
      page_location: url,
    });
  }
};

export const event = ({ action, category, label, value }: {
  action: string;
  category: string;
  label: string;
  value?: number;
}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// Lead tracking
export const trackLead = (source: string, formData: Record<string, string>) => {
  event({
    action: 'lead_submitted',
    category: 'engagement',
    label: source,
  });
  
  // You can also send to your CRM or email service
  console.log('Lead tracked:', { source, formData });
};

// Service interaction tracking
export const trackServiceClick = (serviceName: string) => {
  event({
    action: 'service_clicked',
    category: 'engagement',
    label: serviceName,
  });
};

// Contact form tracking
export const trackContactForm = (formType: string) => {
  event({
    action: 'contact_form_submitted',
    category: 'engagement',
    label: formType,
  });
};

// Language change tracking
export const trackLanguageChange = (language: string) => {
  event({
    action: 'language_changed',
    category: 'engagement',
    label: language,
  });
};

// Theme change tracking
export const trackThemeChange = (theme: string) => {
  event({
    action: 'theme_changed',
    category: 'engagement',
    label: theme,
  });
};

// Performance tracking
export const trackPageLoad = (pageName: string, loadTime: number) => {
  event({
    action: 'page_load',
    category: 'performance',
    label: pageName,
    value: Math.round(loadTime),
  });
};

// Error tracking
export const trackError = (error: string, page: string) => {
  event({
    action: 'error',
    category: 'error',
    label: `${page}: ${error}`,
  });
};

// Scroll depth tracking
export const trackScrollDepth = (depth: number) => {
  event({
    action: 'scroll_depth',
    category: 'engagement',
    label: `${depth}%`,
    value: depth,
  });
};

// Time on page tracking
export const trackTimeOnPage = (seconds: number, page: string) => {
  event({
    action: 'time_on_page',
    category: 'engagement',
    label: page,
    value: Math.round(seconds),
  });
};

// Export for global use
declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
  }
} 