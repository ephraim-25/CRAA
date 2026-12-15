import React from 'react';
import { CRAA_PARTNERS } from '../data/craaData';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from './ui';

/**
 * Partners — a single static row of partner names (§4.8). No
 * carousel, no filters, no trust-badge tiles.
 */
export const PartnersSection: React.FC = () => {
  const { language } = useLanguage();

  const title = language === 'en' ? 'Our Partners' : 'Nos Partenaires';
  const desc = language === 'en'
    ? 'International organizations and national institutions that support CRAA’s research and technical cooperation.'
    : 'Organisations internationales et institutions nationales qui accompagnent la recherche et la coopération technique du CRAA.';

  return (
    <section id="partenaires" className="py-16 lg:py-24 border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={title} description={desc} className="mb-10" />

        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {CRAA_PARTNERS.map((partner) => {
            const name = (
              <>
                <span className="font-semibold text-ink">{partner.acronym}</span>
                <span className="text-muted"> — {partner.name}</span>
              </>
            );
            return (
              <li key={partner.id} className="text-sm whitespace-nowrap">
                {partner.website ? (
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors duration-150"
                  >
                    {name}
                  </a>
                ) : (
                  name
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
