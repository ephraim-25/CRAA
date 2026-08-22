import { useEffect } from 'react';

interface SeoProps {
  title?: string;
  description?: string;
  canonical?: string;
  keywords?: string;
  ogType?: string;
  ogImage?: string;
  locale?: string;
}

/**
 * Custom React hook to dynamically update page Title, Meta Description,
 * Canonical Link, and Open Graph tags based on active modal, lab selection, article, etc.
 */
export function useSeo({
  title,
  description,
  canonical,
  keywords,
  ogType = 'website',
  ogImage,
  locale = 'fr_CD',
}: SeoProps) {
  useEffect(() => {
    // 1. Update Title
    const originalTitle = document.title;
    if (title) {
      document.title = title;
    }

    // 2. Helper to set or create meta tags
    const setMetaTag = (nameAttr: 'name' | 'property', nameValue: string, content: string) => {
      let element = document.querySelector(`meta[${nameAttr}="${nameValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(nameAttr, nameValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 3. Meta Description
    let originalDescription = '';
    const descElem = document.querySelector('meta[name="description"]');
    if (descElem) {
      originalDescription = descElem.getAttribute('content') || '';
    }

    if (description) {
      setMetaTag('name', 'description', description);
      setMetaTag('property', 'og:description', description);
      setMetaTag('name', 'twitter:description', description);
    }

    // 4. Meta Title for Social
    if (title) {
      setMetaTag('property', 'og:title', title);
      setMetaTag('name', 'twitter:title', title);
    }

    // 5. Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    const originalCanonical = canonicalLink ? canonicalLink.getAttribute('href') : null;

    if (canonical) {
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonical);
      setMetaTag('property', 'og:url', canonical);
      setMetaTag('name', 'twitter:url', canonical);
    }

    // 6. Keywords
    if (keywords) {
      setMetaTag('name', 'keywords', keywords);
    }

    // 7. OG Image
    if (ogImage) {
      setMetaTag('property', 'og:image', ogImage);
      setMetaTag('name', 'twitter:image', ogImage);
    }

    // 8. OG Type & Locale
    if (ogType) {
      setMetaTag('property', 'og:type', ogType);
    }
    if (locale) {
      setMetaTag('property', 'og:locale', locale);
    }

    // Cleanup when component unmounts or props change
    return () => {
      if (title && originalTitle) {
        document.title = originalTitle;
      }
      if (description && originalDescription) {
        setMetaTag('name', 'description', originalDescription);
        setMetaTag('property', 'og:description', originalDescription);
        setMetaTag('name', 'twitter:description', originalDescription);
      }
      if (originalCanonical && canonicalLink) {
        canonicalLink.setAttribute('href', originalCanonical);
      }
    };
  }, [title, description, canonical, keywords, ogType, ogImage, locale]);
}
