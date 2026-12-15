import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { CRAA_RESEARCH_POLES } from '../data/craaData';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader, Tabs, TabPanel } from './ui';

/**
 * Research — text tabs for the 4 filières; the active panel shows an
 * image, 3 validated results and the target impact (§4.5).
 */
export const ResearchPolesSection: React.FC = () => {
  const { t } = useLanguage();
  const [activePoleId, setActivePoleId] = useState<string>(CRAA_RESEARCH_POLES[0].id);
  const activePole = CRAA_RESEARCH_POLES.find((p) => p.id === activePoleId) ?? CRAA_RESEARCH_POLES[0];

  return (
    <section id="recherche" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.research.title}
          description={t.research.desc}
          className="mb-10"
        />

        <Tabs
          items={CRAA_RESEARCH_POLES.map((pole) => ({ id: pole.id, label: pole.shortTitle }))}
          activeId={activePoleId}
          onChange={setActivePoleId}
          ariaLabel={t.research.title}
        />

        <TabPanel id={activePole.id} tabId={activePoleId} className="mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            {/* Image + impact */}
            <div className="lg:col-span-2 space-y-4">
              <img
                src={activePole.image}
                alt={`${activePole.title} — ${activePole.subtitle}`}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover rounded-xl border border-line"
                referrerPolicy="no-referrer"
              />
              <div className="border border-line rounded-xl p-4">
                <p className="text-sm font-semibold text-ink">{t.research.impactLabel}</p>
                <p className="mt-1 text-sm text-muted leading-relaxed">{activePole.targetImpact}</p>
              </div>
            </div>

            {/* Text content */}
            <div className="lg:col-span-3 space-y-5">
              <div>
                <p className="text-sm text-muted">{activePole.tag} — {activePole.subtitle}</p>
                <h3 className="mt-1 text-h3 text-ink tracking-tight">{activePole.title}</h3>
              </div>

              <p className="text-body text-muted leading-relaxed">{activePole.description}</p>

              <div>
                <h4 className="text-sm font-semibold text-ink">{t.research.innovationsLabel}</h4>
                <ul className="mt-3 space-y-2.5">
                  {activePole.keyInnovations.map((innov, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-muted">
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                      <span>{innov}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </TabPanel>
      </div>
    </section>
  );
};
