import React from 'react';
import { CRAA_STATS } from '../data/craaData';
import { useLanguage } from '../context/LanguageContext';

/**
 * Key figures — one line of 4 values on the page background,
 * separated by hairlines. No card, no color block (§4.3).
 */
export const StatsBanner: React.FC = () => {
  const { t, language } = useLanguage();

  const localizedStats = [
    { ...CRAA_STATS[0], label: t.stats.stat1Label },
    { ...CRAA_STATS[1], label: t.stats.stat2Label },
    { ...CRAA_STATS[2], label: t.stats.stat3Label },
    { ...CRAA_STATS[3], label: t.stats.stat4Label },
  ];

  return (
    <section
      id="chiffres-cles"
      aria-label={language === 'en' ? 'Key figures' : 'Chiffres clés'}
      className="py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-xl overflow-hidden">
          {localizedStats.map((stat) => (
            <div
              key={stat.id}
              className="bg-bg px-4 py-8 sm:py-10 flex flex-col items-center text-center gap-1"
            >
              <dt className="order-2 text-sm text-muted font-medium">
                {stat.label}
              </dt>
              <dd className="order-1 text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
