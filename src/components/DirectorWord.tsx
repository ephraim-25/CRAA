import React from 'react';
import { CheckCircle2, FileText, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export const DirectorWord: React.FC = () => {
  const { t } = useLanguage();

  return (
    <motion.section
      id="mot-dg"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="py-16 lg:py-24 bg-white dark:bg-slate-950 relative overflow-hidden transition-colors duration-300"
    >
      {/* Decorative background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-50 dark:bg-emerald-950/20 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-6">
          
            {/* Top Badge matching Professional Polish */}
            <div className="mb-2">
              <span className="text-xs font-bold text-emerald-800 dark:text-amber-400 uppercase tracking-widest flex items-center gap-2">
                <span className="w-6 h-[2px] bg-amber-400"></span>
                {t.director.badge}
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-emerald-950 dark:text-white tracking-tight leading-[1.18]">
              {t.director.title}
            </h2>

            {/* Quote / Highlight */}
            <div className="py-2">
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 italic leading-relaxed border-l-2 border-amber-400 pl-4">
                « {t.director.quote} »
              </p>
            </div>

            {/* Discourse Content */}
            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>{t.director.p1}</p>
              <p>{t.director.p2}</p>
              <p>{t.director.p3}</p>
            </div>

            {/* 3 Pillars bullet points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center space-x-2.5 text-sm text-slate-700 dark:text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-amber-400 flex-shrink-0" />
                <span>{t.director.pillar1}</span>
              </div>
              <div className="flex items-center space-x-2.5 text-sm text-slate-700 dark:text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-amber-400 flex-shrink-0" />
                <span>{t.director.pillar2}</span>
              </div>
              <div className="flex items-center space-x-2.5 text-sm text-slate-700 dark:text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-amber-400 flex-shrink-0" />
                <span>{t.director.pillar3}</span>
              </div>
              <div className="flex items-center space-x-2.5 text-sm text-slate-700 dark:text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-amber-400 flex-shrink-0" />
                <span>{t.director.pillar4}</span>
              </div>
            </div>

            {/* Signature & Role Block */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                  Professeur Olivier BOMOLO
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-emerald-800 dark:text-amber-400">
                  {t.director.role}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Centre de Recherche en Agro-Alimentaire (CRAA - RDC)
                </p>
              </div>

              <a
                href="#medias"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-900 dark:text-amber-400 hover:text-emerald-700 dark:hover:text-amber-300 hover:underline cursor-pointer"
              >
                <FileText className="w-4 h-4 text-amber-500" />
                <span>{t.director.btnPublications}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
      </div>
    </motion.section>
  );
};

