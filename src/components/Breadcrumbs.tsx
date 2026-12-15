import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CRAA_SITE } from '../data/site';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  isCurrent?: boolean;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

/**
 * Accessible Breadcrumbs component supporting Schema.org BreadcrumbList microdata
 * to enhance search engine crawlability and visual user navigation hierarchy.
 */
export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = '' }) => {
  const { language } = useLanguage();

  const allItems: BreadcrumbItem[] = [
    {
      label: language === 'en' ? 'Home' : 'Accueil',
      href: '#',
    },
    ...items,
  ];

  // Schema.org BreadcrumbList JSON-LD structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: allItems.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: item.href ? `${CRAA_SITE.url}/${item.href}` : `${CRAA_SITE.url}/`,
    })),
  };

  return (
    <nav
      aria-label={language === 'en' ? 'Breadcrumb Navigation' : 'Fil d’Ariane'}
      className={`flex items-center text-xs text-slate-500 dark:text-slate-400 ${className}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <ol className="flex flex-wrap items-center space-x-1.5 sm:space-x-2">
        {allItems.map((item, index) => {
          const isLast = index === allItems.length - 1 || item.isCurrent;

          return (
            <li key={index} className="flex items-center">
              {index > 0 && (
                <ChevronRight className="w-3.5 h-3.5 mx-1 text-slate-400 dark:text-slate-500 shrink-0" aria-hidden="true" />
              )}
              {index === 0 ? (
                <a
                  href={item.href || '#'}
                  className="inline-flex items-center space-x-1 text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-amber-400 font-medium transition-colors"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span className="sr-only sm:not-sr-only sm:inline-block">{item.label}</span>
                </a>
              ) : isLast ? (
                <span
                  aria-current="page"
                  className="font-semibold text-emerald-800 dark:text-amber-300 truncate max-w-[200px] sm:max-w-xs md:max-w-md"
                  title={item.label}
                >
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href || '#'}
                  className="text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-amber-400 font-medium transition-colors truncate max-w-[150px] sm:max-w-xs"
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
