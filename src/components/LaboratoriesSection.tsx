import React, { useState } from 'react';
import { Microscope, TestTube2, Sparkles, ShieldCheck, ArrowRight, CheckCircle, Clock, Award, Info, FlaskConical, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CRAA_LABORATORIES } from '../data/craaData';
import { Laboratory } from '../types';
import { useLanguage } from '../context/LanguageContext';

const labIcons: Record<string, React.ReactNode> = {
  Microscope: <Microscope className="w-6 h-6 text-emerald-800 dark:text-emerald-400" />,
  TestTube2: <TestTube2 className="w-6 h-6 text-emerald-800 dark:text-emerald-400" />,
  Sparkles: <Sparkles className="w-6 h-6 text-emerald-800 dark:text-emerald-400" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-emerald-800 dark:text-emerald-400" />,
};

interface LaboratoriesSectionProps {
  onSelectLaboratory: (lab: Laboratory) => void;
  onOpenAnalysisModal: () => void;
}

export const LaboratoriesSection: React.FC<LaboratoriesSectionProps> = ({
  onSelectLaboratory,
  onOpenAnalysisModal,
}) => {
  const { t, language } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'analyses' | 'rd'>('all');

  const filteredLabs = CRAA_LABORATORIES.filter((lab) => {
    if (filter === 'analyses') return lab.id === 'microbiologie' || lab.id === 'physico-chimie';
    if (filter === 'rd') return lab.id === 'rd-formulations' || lab.id === 'certification-audit';
    return true;
  });

  return (
    <motion.section
      id="laboratoires"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="py-16 lg:py-24 bg-slate-50 dark:bg-slate-900/60 relative transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16 space-y-3.5">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-amber-400 border border-emerald-200 dark:border-emerald-800/80 shadow-xs">
            <FlaskConical className="w-3.5 h-3.5 text-emerald-700 dark:text-amber-400" />
            <span>{t.labs.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.labs.title}
          </h2>

          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            {t.labs.desc}
          </p>

          {/* Quick Filter Tabs */}
          <div className="pt-4 flex flex-wrap justify-center items-center gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-300 cursor-pointer ${
                filter === 'all'
                  ? 'bg-emerald-900 text-white dark:bg-amber-400 dark:text-emerald-950 shadow-md font-bold'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700/80'
              }`}
            >
              {t.labs.filterAll} (4)
            </button>
            <button
              onClick={() => setFilter('analyses')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-300 cursor-pointer ${
                filter === 'analyses'
                  ? 'bg-emerald-900 text-white dark:bg-amber-400 dark:text-emerald-950 shadow-md font-bold'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700/80'
              }`}
            >
              {t.labs.filterMicrobio} & {t.labs.filterPhysico} (2)
            </button>
            <button
              onClick={() => setFilter('rd')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-300 cursor-pointer ${
                filter === 'rd'
                  ? 'bg-emerald-900 text-white dark:bg-amber-400 dark:text-emerald-950 shadow-md font-bold'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700/80'
              }`}
            >
              {t.labs.filterTech} (2)
            </button>
          </div>
        </div>

        {/* 4 Cards Grid - Enhanced Hover Transitions & Opacity */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredLabs.map((lab, index) => (
            <motion.div
              key={lab.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group relative bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-xl hover:border-emerald-600/50 dark:hover:border-amber-400/50 transition-all duration-300 flex flex-col overflow-hidden transform hover:-translate-y-1"
            >
              {/* Card Image Header with Badge & Hover Overlay Effects */}
              <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={lab.image}
                  alt={`Laboratoire d'analyses et de recherche CRAA : ${lab.title}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-108 transition-all duration-500 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent group-hover:from-slate-950/90 transition-opacity duration-300" />
                
                {/* Lab Badge */}
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-950/80 dark:bg-emerald-900/90 text-amber-300 backdrop-blur-md border border-emerald-700/50 shadow-xs">
                    {lab.badge}
                  </span>
                </div>

                {/* Turnaround Time Pill */}
                <div className="absolute bottom-2.5 right-3 flex items-center space-x-1.5 text-[11px] font-semibold text-amber-300 bg-black/60 px-2.5 py-1 rounded-md backdrop-blur-sm">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>{lab.turnaroundTime}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  {/* Icon & Title */}
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-100 dark:border-emerald-800/60 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900 transition-colors">
                      {labIcons[lab.iconName]}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-emerald-800 dark:group-hover:text-amber-400 transition-colors">
                      {lab.title}
                    </h3>
                  </div>

                  {/* Short Description */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {lab.shortDesc}
                  </p>

                  {/* Highlight Capabilities list */}
                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    {lab.capabilities.slice(0, 2).map((cap, i) => (
                      <div key={i} className="flex items-start space-x-2 text-xs text-slate-600 dark:text-slate-300">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                        <span className="line-clamp-1">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action CTA */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <button
                    onClick={() => onSelectLaboratory(lab)}
                    className="text-xs font-bold text-emerald-900 dark:text-amber-400 hover:text-emerald-700 dark:hover:text-amber-300 inline-flex items-center space-x-1.5 transition-colors cursor-pointer group/btn"
                  >
                    <span>{t.labs.detailsBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-500 group-hover/btn:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={onOpenAnalysisModal}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800 transition-colors cursor-pointer"
                  >
                    {t.labs.orderBtn}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Fast Track Banner */}
        <div className="mt-12 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 transition-colors">
          <div className="flex items-center space-x-4">
            <div className="p-3.5 bg-amber-50 dark:bg-amber-950/40 rounded-xl text-amber-500 border border-amber-200/70 dark:border-amber-800/50 flex-shrink-0">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                {t.labs.bannerTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {t.labs.bannerDesc}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto">
            <button
              onClick={onOpenAnalysisModal}
              className="w-full md:w-auto bg-emerald-900 hover:bg-emerald-950 dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-emerald-950 font-bold px-6 py-3 rounded-xl transition-all shadow-sm text-sm cursor-pointer whitespace-nowrap"
            >
              {t.labs.bannerBtn}
            </button>
          </div>
        </div>

      </div>
    </motion.section>
  );
};

