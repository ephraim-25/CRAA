import React from 'react';
import { Award, FlaskConical, Lightbulb, Building2, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { CRAA_STATS } from '../data/craaData';
import { useLanguage } from '../context/LanguageContext';

export const StatsBanner: React.FC = () => {
  const { t } = useLanguage();

  const localizedStats = [
    { ...CRAA_STATS[0], label: t.stats.stat1Label, description: t.stats.stat1Desc },
    { ...CRAA_STATS[1], label: t.stats.stat2Label, description: t.stats.stat2Desc },
    { ...CRAA_STATS[2], label: t.stats.stat3Label, description: t.stats.stat3Desc },
    { ...CRAA_STATS[3], label: t.stats.stat4Label, description: t.stats.stat4Desc },
  ];

  return (
    <motion.section
      id="chiffres-cles"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="py-12 sm:py-16 bg-slate-50 dark:bg-slate-950 relative z-20 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="backdrop-blur-md bg-emerald-950/95 dark:bg-slate-900/95 rounded-2xl border border-emerald-700/40 dark:border-slate-800 shadow-2xl p-6 sm:p-8 text-white">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {localizedStats.map((stat, idx) => {
              const cellBorder =
                idx === 0
                  ? 'border-b lg:border-b-0 border-r border-emerald-800/60 dark:border-slate-800'
                  : idx === 1
                  ? 'border-b lg:border-b-0 border-r-0 lg:border-r border-emerald-800/60 dark:border-slate-800'
                  : idx === 2
                  ? 'border-r border-emerald-800/60 dark:border-slate-800'
                  : '';

              return (
                <div
                  key={stat.id}
                  className={`flex flex-col items-center justify-center text-center p-4 sm:p-5 ${cellBorder} group hover:translate-y-[-2px] transition-transform duration-200`}
                >
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-white dark:text-amber-400 tracking-tight font-display">
                    {stat.value}
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-emerald-300 dark:text-emerald-400 uppercase tracking-widest font-bold mt-2">
                    {stat.label}
                  </span>
                  <p className="text-[11px] text-slate-300/80 dark:text-slate-400 mt-1 max-w-[210px] leading-relaxed hidden sm:block">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
};
