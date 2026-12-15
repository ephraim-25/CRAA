import React from 'react';
import { useLanguage } from '../context/LanguageContext';

/**
 * "Le Centre" — Director's word reduced to the quotation, one
 * paragraph and the signature (§4.7).
 */
export const DirectorWord: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="mot-dg" className="py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-h2 text-ink tracking-tight">{t.director.title}</h2>

        <blockquote className="mt-8 border-l-2 border-gold pl-6">
          <p className="text-xl sm:text-2xl font-medium text-ink leading-snug">
            « {t.director.quote} »
          </p>
        </blockquote>

        <p className="mt-6 text-body text-muted leading-relaxed">{t.director.p1}</p>

        <div className="mt-8 pt-6 border-t border-line">
          <p className="text-sm font-semibold text-ink">Professeur Olivier BOMOLO</p>
          <p className="mt-0.5 text-sm text-muted">{t.director.role}</p>
          <p className="mt-0.5 text-xs text-muted">Centre de Recherche en Agro-Alimentaire (CRAA - RDC)</p>
        </div>
      </div>
    </section>
  );
};
