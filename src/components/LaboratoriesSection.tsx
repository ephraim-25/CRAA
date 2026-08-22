import React, { useState } from 'react';
import { Microscope, TestTube2, Sparkles, ShieldCheck, ArrowRight, CheckCircle, Clock, Award, Info, FlaskConical } from 'lucide-react';
import { motion } from 'motion/react';
import { CRAA_LABORATORIES } from '../data/craaData';
import { Laboratory } from '../types';
import { useLanguage } from '../context/LanguageContext';

const labIcons: Record<string, React.ReactNode> = {
  Microscope: <Microscope className="w-6 h-6 text-emerald-800" />,
  TestTube2: <TestTube2 className="w-6 h-6 text-emerald-800" />,
  Sparkles: <Sparkles className="w-6 h-6 text-emerald-800" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-emerald-800" />,
};

interface LaboratoriesSectionProps {
  onSelectLaboratory: (lab: Laboratory) => void;
  onOpenAnalysisModal: () => void;
}

export const LaboratoriesSection: React.FC<LaboratoriesSectionProps> = ({
  onSelectLaboratory,
  onOpenAnalysisModal,
}) => {
  const { t } = useLanguage();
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
      className="py-16 lg:py-24 bg-slate-50 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-900 border border-emerald-200 shadow-xs">
            <FlaskConical className="w-3.5 h-3.5 text-emerald-700" />
            <span>{t.labs.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.labs.title}
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {t.labs.desc}
          </p>

          {/* Quick Filter Tabs */}
          <div className="pt-4 flex justify-center items-center gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-full transition-colors ${
                filter === 'all'
                  ? 'bg-emerald-800 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {t.labs.filterAll} (4)
            </button>
            <button
              onClick={() => setFilter('analyses')}
              className={`px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-full transition-colors ${
                filter === 'analyses'
                  ? 'bg-emerald-800 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {t.labs.filterMicrobio} & {t.labs.filterPhysico} (2)
            </button>
            <button
              onClick={() => setFilter('rd')}
              className={`px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-full transition-colors ${
                filter === 'rd'
                  ? 'bg-emerald-800 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {t.labs.filterTech} (2)
            </button>
          </div>
        </div>

        {/* 4 Cards Grid - Strict design style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredLabs.map((lab) => (
            <div
              key={lab.id}
              className="bg-white border border-slate-200/80 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden group hover:border-emerald-700/50"
            >
              {/* Card Image Header with Badge */}
              <div className="relative h-44 overflow-hidden bg-slate-100">
                <img
                  src={lab.image}
                  alt={lab.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Lab Badge */}
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-900 border border-emerald-200 shadow-sm">
                    {lab.badge}
                  </span>
                </div>

                {/* Turnaround Time Pill */}
                <div className="absolute bottom-2 right-3 flex items-center space-x-1 text-[11px] font-medium text-amber-300 bg-slate-900/80 px-2 py-0.5 rounded backdrop-blur-xs">
                  <Clock className="w-3 h-3 text-amber-400" />
                  <span>{lab.turnaroundTime}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  {/* Icon & Title */}
                  <div className="flex items-center space-x-2.5 mb-2">
                    <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-100 group-hover:bg-emerald-100 transition-colors">
                      {labIcons[lab.iconName]}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-emerald-800 transition-colors">
                      {lab.title}
                    </h3>
                  </div>

                  {/* Short Description */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {lab.shortDesc}
                  </p>

                  {/* Highlight Capabilities list */}
                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                    {lab.capabilities.slice(0, 2).map((cap, i) => (
                      <div key={i} className="flex items-start space-x-1.5 text-xs text-slate-600">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span className="line-clamp-1">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action CTA */}
                <div className="pt-2 flex items-center justify-between">
                  <button
                    onClick={() => onSelectLaboratory(lab)}
                    className="text-xs font-bold text-emerald-800 hover:text-emerald-950 inline-flex items-center space-x-1.5 group-hover:underline cursor-pointer"
                  >
                    <span>{t.labs.detailsBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-400 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={onOpenAnalysisModal}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 transition-colors cursor-pointer"
                  >
                    {t.labs.orderBtn}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Fast Track Banner */}
        <div className="mt-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="p-3.5 bg-amber-50 rounded-xl text-amber-500 border border-amber-200/70">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                {t.labs.bannerTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t.labs.bannerDesc}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto">
            <button
              onClick={onOpenAnalysisModal}
              className="w-full md:w-auto bg-emerald-900 hover:bg-emerald-950 text-white font-medium px-6 py-3 rounded-xl transition-all shadow-sm text-sm cursor-pointer whitespace-nowrap"
            >
              {t.labs.bannerBtn}
            </button>
          </div>
        </div>

      </div>
    </motion.section>
  );
};
