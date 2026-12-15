import React from 'react';
import { Clock, ArrowRight } from 'lucide-react';
import { CRAA_LABORATORIES } from '../data/craaData';
import { Laboratory } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Card, SectionHeader } from './ui';

interface LaboratoriesSectionProps {
  onSelectLaboratory: (lab: Laboratory) => void;
}

/**
 * Laboratories — 4 cards in a 2×2 grid: title, two-line description,
 * turnaround time and a "Détails" link. No filters, no order CTA
 * (it lives in the detail view) per §4.4.
 */
export const LaboratoriesSection: React.FC<LaboratoriesSectionProps> = ({
  onSelectLaboratory,
}) => {
  const { t } = useLanguage();

  return (
    <section id="laboratoires" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.labs.title}
          description={t.labs.desc}
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CRAA_LABORATORIES.map((lab) => (
            <Card key={lab.id} className="flex flex-col">
              <h3 className="text-h3 text-ink tracking-tight">{lab.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">
                {lab.shortDesc}
              </p>
              <p className="mt-4 flex items-center gap-1.5 text-caption text-muted">
                <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {lab.turnaroundTime}
              </p>
              <button
                onClick={() => onSelectLaboratory(lab)}
                className="mt-4 self-start inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline cursor-pointer"
              >
                {t.labs.detailsBtn}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
