import React, { useState } from 'react';
import { Wheat, Layers, HeartPulse, Apple, Check, ArrowRight, Lightbulb, Users, Target } from 'lucide-react';
import { motion } from 'motion/react';
import { CRAA_RESEARCH_POLES } from '../data/craaData';
import { ResearchPole } from '../types';
import { useLanguage } from '../context/LanguageContext';

const poleIcons: Record<string, React.ReactNode> = {
  'pole-mais': <Wheat className="w-5 h-5" />,
  'pole-manioc': <Layers className="w-5 h-5" />,
  'pole-soja': <HeartPulse className="w-5 h-5" />,
  'pole-fruits': <Apple className="w-5 h-5" />,
};

export const ResearchPolesSection: React.FC = () => {
  const { t } = useLanguage();
  const [activePoleId, setActivePoleId] = useState<string>(CRAA_RESEARCH_POLES[0].id);

  const activePole = CRAA_RESEARCH_POLES.find((p) => p.id === activePoleId) || CRAA_RESEARCH_POLES[0];

  return (
    <motion.section
      id="recherche"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="py-16 lg:py-24 bg-white relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-900 border border-emerald-200 shadow-xs">
            <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
            <span>{t.research.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.research.title}
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {t.research.desc}
          </p>
        </div>

        {/* Tab Navigation for 4 Priority Poles */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {CRAA_RESEARCH_POLES.map((pole) => {
            const isSelected = pole.id === activePoleId;
            return (
              <button
                key={pole.id}
                onClick={() => setActivePoleId(pole.id)}
                className={`p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-emerald-950 text-white border-emerald-950 shadow-md ring-2 ring-amber-400/40'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <div className={`p-2 rounded-lg ${isSelected ? 'bg-emerald-800 text-amber-300' : 'bg-white text-emerald-800 border border-slate-200'}`}>
                    {poleIcons[pole.id]}
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                    isSelected ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {pole.tag}
                  </span>
                </div>
                <div className="font-bold text-sm leading-snug line-clamp-2 mt-1">
                  {pole.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Showcase of Active Pole */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm transition-all">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Image and Impact card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative rounded-xl overflow-hidden shadow-md aspect-[4/3] bg-slate-200">
                <img
                  src={activePole.image}
                  alt={activePole.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-xs font-semibold text-amber-300 uppercase tracking-wider block">
                    {activePole.tag}
                  </span>
                  <span className="text-sm font-bold block truncate">
                    {activePole.subtitle}
                  </span>
                </div>
              </div>

              {/* Impact Target Callout */}
              <div className="bg-white p-4 rounded-xl border border-emerald-100 shadow-xs flex items-start space-x-3">
                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-800 flex-shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-emerald-900 uppercase tracking-wide block">
                    {t.research.impactLabel}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 mt-0.5 font-medium">
                    {activePole.targetImpact}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Full description, Innovations and Partners */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">
                  Programme R&D CRAA
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                  {activePole.title}
                </h3>
                <p className="text-sm text-emerald-800 font-medium mt-0.5">
                  {activePole.subtitle}
                </p>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {activePole.description}
              </p>

              {/* Key Innovations */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  {t.research.innovationsLabel}
                </h4>
                <div className="space-y-2">
                  {activePole.keyInnovations.map((innov, i) => (
                    <div key={i} className="flex items-start space-x-2.5 bg-white p-3 rounded-lg border border-slate-200/80">
                      <div className="p-1 rounded bg-emerald-50 text-emerald-800 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-slate-800">
                        {innov}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Partners and Stakeholders */}
              <div className="pt-3 border-t border-slate-200">
                <div className="flex items-center space-x-2 text-xs text-slate-500 mb-2">
                  <Users className="w-3.5 h-3.5 text-emerald-700" />
                  <span className="font-semibold uppercase tracking-wider">{t.research.partnersLabel}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activePole.partners.map((partner, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-900 border border-emerald-200"
                    >
                      {partner}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </motion.section>
  );
};
