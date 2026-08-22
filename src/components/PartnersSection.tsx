import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Handshake,
  Building,
  GraduationCap,
  Globe2,
  Factory,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Award,
  Sparkles,
  Info,
} from 'lucide-react';
import { CRAA_PARTNERS } from '../data/craaData';
import { Partner } from '../types';
import { useLanguage } from '../context/LanguageContext';

export const PartnersSection: React.FC = () => {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'all' | 'tutelle' | 'international' | 'academic' | 'industry'>('all');
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const filteredPartners = CRAA_PARTNERS.filter((partner) => {
    if (activeCategory === 'all') return true;
    return partner.category === activeCategory;
  });

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollContainerRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'tutelle':
        return <Building className="w-3.5 h-3.5" />;
      case 'international':
        return <Globe2 className="w-3.5 h-3.5" />;
      case 'academic':
        return <GraduationCap className="w-3.5 h-3.5" />;
      case 'industry':
        return <Factory className="w-3.5 h-3.5" />;
      default:
        return <Handshake className="w-3.5 h-3.5" />;
    }
  };

  return (
    <motion.section
      id="partenaires"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="py-16 lg:py-24 bg-white dark:bg-slate-900/90 relative border-t border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 lg:mb-12 gap-6">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950/80 text-emerald-900 dark:text-amber-400 border border-emerald-200 dark:border-emerald-800 shadow-xs">
              <Handshake className="w-3.5 h-3.5 text-emerald-700 dark:text-amber-400" />
              <span>
                {language === 'en' ? 'Institutional Credibility & Alliances' : 'Partenariats Stratégiques & Tutelle'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {language === 'en' ? 'Our Institutional Partners' : 'Nos Partenaires Institutionnels'}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
              {language === 'en'
                ? 'Under the aegis of the Ministry of ESURSI, CRAA collaborates with regulatory agencies, international organizations, universities and agribusinesses to ensure food safety in the DRC.'
                : 'Sous la tutelle du Ministère de l’ESURSI, le CRAA coopère avec les agences de régulation, les organismes des Nations Unies, les universités et le secteur privé pour garantir la souveraineté alimentaire.'}
            </p>
          </div>

          {/* Navigation Controls and Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold">
              <button
                id="partner-tab-all"
                onClick={() => setActiveCategory('all')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  activeCategory === 'all'
                    ? 'bg-emerald-900 dark:bg-amber-400 text-white dark:text-emerald-950 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {language === 'en' ? 'All' : 'Tous'} ({CRAA_PARTNERS.length})
              </button>
              <button
                id="partner-tab-tutelle"
                onClick={() => setActiveCategory('tutelle')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  activeCategory === 'tutelle'
                    ? 'bg-emerald-900 dark:bg-amber-400 text-white dark:text-emerald-950 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {language === 'en' ? 'Governance & OCC' : 'Tutelle & OCC'}
              </button>
              <button
                id="partner-tab-international"
                onClick={() => setActiveCategory('international')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  activeCategory === 'international'
                    ? 'bg-emerald-900 dark:bg-amber-400 text-white dark:text-emerald-950 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {language === 'en' ? 'UN & Global' : 'ONU & International'}
              </button>
              <button
                id="partner-tab-academic"
                onClick={() => setActiveCategory('academic')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  activeCategory === 'academic'
                    ? 'bg-emerald-900 dark:bg-amber-400 text-white dark:text-emerald-950 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {language === 'en' ? 'Universities' : 'Universités & Recherche'}
              </button>
              <button
                id="partner-tab-industry"
                onClick={() => setActiveCategory('industry')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  activeCategory === 'industry'
                    ? 'bg-emerald-900 dark:bg-amber-400 text-white dark:text-emerald-950 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {language === 'en' ? 'Industries' : 'Industries (FEC)'}
              </button>
            </div>

            {/* Arrows for sliding */}
            <div className="flex items-center space-x-1.5 pl-2">
              <button
                id="partner-scroll-prev"
                onClick={() => scroll('left')}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer border border-slate-200 dark:border-slate-700"
                aria-label="Faire défiler vers la gauche"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                id="partner-scroll-next"
                onClick={() => scroll('right')}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer border border-slate-200 dark:border-slate-700"
                aria-label="Faire défiler vers la droite"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Continuous Interactive Logo Carousel (Grayscale at rest, full color on hover) */}
        <div
          className="relative group/carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Subtle gradient fades at the edges for smooth carouselling */}
          <div className="absolute left-0 inset-y-0 w-12 bg-gradient-to-r from-white dark:from-slate-900 to-transparent pointer-events-none z-10 hidden sm:block" />
          <div className="absolute right-0 inset-y-0 w-12 bg-gradient-to-l from-white dark:from-slate-900 to-transparent pointer-events-none z-10 hidden sm:block" />

          <div
            ref={scrollContainerRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 pt-2 scroll-smooth scrollbar-none snap-x"
          >
            {filteredPartners.map((partner) => {
              const isSelected = selectedPartner?.id === partner.id;

              return (
                <div
                  key={partner.id}
                  onClick={() => setSelectedPartner(isSelected ? null : partner)}
                  className={`snap-start shrink-0 w-64 sm:w-72 bg-slate-50 dark:bg-slate-950/60 rounded-2xl p-5 border transition-all duration-300 cursor-pointer flex flex-col justify-between group relative overflow-hidden ${
                    isSelected
                      ? 'border-emerald-600 dark:border-amber-400 shadow-lg ring-2 ring-emerald-500/20 bg-white dark:bg-slate-800/90'
                      : 'border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 dark:hover:border-amber-400/50 hover:bg-white dark:hover:bg-slate-800/80 hover:shadow-md'
                  }`}
                >
                  {/* Top Category Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:bg-emerald-100 group-hover:text-emerald-950 dark:group-hover:bg-emerald-950 dark:group-hover:text-amber-300 transition-colors">
                      {getCategoryIcon(partner.category)}
                      <span>{language === 'en' ? partner.categoryLabelEn : partner.categoryLabel}</span>
                    </span>

                    <span className="text-[11px] font-bold text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-amber-400 transition-colors">
                      {partner.acronym}
                    </span>
                  </div>

                  {/* Logo Container with Grayscale-to-Color Transition */}
                  <div className="h-28 w-full bg-white dark:bg-slate-900 rounded-xl border border-slate-200/60 dark:border-slate-800/80 flex items-center justify-center p-3 overflow-hidden relative shadow-inner">
                    <img
                      src={partner.logo}
                      alt={`Logo institutionnel partenaire : ${partner.name}`}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full max-w-full object-cover rounded-lg filter grayscale contrast-125 opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                      referrerPolicy="no-referrer"
                    />

                    {/* Hover Glow Border Effect */}
                    <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-emerald-600/30 dark:group-hover:border-amber-400/30 transition-colors pointer-events-none" />
                  </div>

                  {/* Partner Name & Scope */}
                  <div className="mt-4 space-y-1.5">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 leading-snug group-hover:text-emerald-800 dark:group-hover:text-amber-400 transition-colors">
                      {partner.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {language === 'en' ? partner.partnershipScopeEn : partner.partnershipScope}
                    </p>
                  </div>

                  {/* Action Link Footer */}
                  <div className="mt-3.5 pt-3 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-[11px] font-bold text-emerald-800 dark:text-amber-400">
                    <span className="flex items-center gap-1">
                      <Info className="w-3 h-3" />
                      <span>{isSelected ? (language === 'en' ? 'Hide details' : 'Masquer détails') : (language === 'en' ? 'View scope' : 'Périmètre de coopération')}</span>
                    </span>
                    {partner.website && (
                      <span className="text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-amber-400">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Partner Detailed Callout Drawer */}
        <AnimatePresence>
          {selectedPartner && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-6 bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 text-white rounded-2xl p-6 sm:p-8 border border-emerald-800 shadow-xl overflow-hidden"
            >
              <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
                <div className="space-y-3 max-w-3xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900 text-amber-300 text-xs font-bold border border-emerald-700">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>Protocole de Partenariat Officiel CRAA</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    {selectedPartner.name} ({selectedPartner.acronym})
                  </h3>

                  <p className="text-sm text-slate-200 leading-relaxed">
                    {language === 'en' ? selectedPartner.descriptionEn : selectedPartner.description}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
                    <div className="bg-emerald-900/80 px-3.5 py-2 rounded-xl border border-emerald-700/60">
                      <span className="text-amber-300 font-bold block mb-0.5">Axe de Coopération :</span>
                      <span className="text-slate-200">
                        {language === 'en' ? selectedPartner.partnershipScopeEn : selectedPartner.partnershipScope}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full lg:w-auto">
                  {selectedPartner.website && (
                    <a
                      href={selectedPartner.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                    >
                      <span>{language === 'en' ? 'Visit Official Portal' : 'Portail Officiel du Partenaire'}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-emerald-950" />
                    </a>
                  )}

                  <button
                    onClick={() => setSelectedPartner(null)}
                    className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-colors cursor-pointer text-center"
                  >
                    {language === 'en' ? 'Close Card' : 'Fermer la fiche'}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Institutional Trust Badges Banner */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <Award className="w-5 h-5 text-emerald-700 dark:text-amber-400 mx-auto mb-1.5" />
            <div className="text-xs font-bold text-slate-900 dark:text-white">Tutelle ESURSI</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Établissement Public Scientifique</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <ShieldCheck className="w-5 h-5 text-emerald-700 dark:text-amber-400 mx-auto mb-1.5" />
            <div className="text-xs font-bold text-slate-900 dark:text-white">Référentiel OCC</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Conformité Marché & Export SADC</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <GraduationCap className="w-5 h-5 text-emerald-700 dark:text-amber-400 mx-auto mb-1.5" />
            <div className="text-xs font-bold text-slate-900 dark:text-white">Pôle UNILU & INERA</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Recherche & Essais Agronomiques</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <Globe2 className="w-5 h-5 text-emerald-700 dark:text-amber-400 mx-auto mb-1.5" />
            <div className="text-xs font-bold text-slate-900 dark:text-white">FAO & PAM RDC</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Surveillance & Nutrition</div>
          </div>
        </div>

      </div>
    </motion.section>
  );
};
