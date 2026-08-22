import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { CRAA_QUOTES } from '../data/craaData';
import { useLanguage } from '../context/LanguageContext';

export const QuotesSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % CRAA_QUOTES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const nextQuote = () => {
    setCurrentIndex((prev) => (prev + 1) % CRAA_QUOTES.length);
  };

  const prevQuote = () => {
    setCurrentIndex((prev) => (prev - 1 + CRAA_QUOTES.length) % CRAA_QUOTES.length);
  };

  const currentQuote = CRAA_QUOTES[currentIndex];

  return (
    <motion.section
      id="citations"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="py-16 lg:py-24 bg-amber-50/60 dark:bg-slate-900/70 text-slate-800 dark:text-slate-100 relative overflow-hidden border-y border-amber-200/50 dark:border-slate-800 transition-colors duration-300"
    >
      {/* Background Decorative Accents */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-amber-200/30 dark:bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-emerald-100/40 dark:bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-amber-400 border border-emerald-200 dark:border-emerald-800 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{t.quotes.badge}</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-amber-200/80 dark:border-slate-800 p-8 sm:p-12 shadow-xl relative transition-colors duration-300">
          {/* Big Quote watermark */}
          <Quote className="absolute top-6 left-6 w-16 h-16 text-emerald-900/10 dark:text-amber-400/10 -z-0" />

          <div className="relative z-10 space-y-6">
            <p className="text-xl sm:text-2xl md:text-3xl italic text-emerald-950 dark:text-slate-100 text-center leading-relaxed font-normal">
              « {currentQuote.quote} »
            </p>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <div className="text-base sm:text-lg font-bold text-emerald-950 dark:text-amber-400">
                  {currentQuote.author}
                </div>
                <div className="text-xs sm:text-sm text-emerald-800 dark:text-slate-400 font-medium mt-0.5">
                  {currentQuote.role} — <span className="text-slate-500 dark:text-slate-500 font-normal">{currentQuote.institution}</span>
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={prevQuote}
                  aria-label="Citation précédente"
                  className="p-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-950 dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-emerald-950 transition-colors cursor-pointer shadow-xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-bold text-emerald-900 dark:text-amber-400 px-2 select-none">
                  0{currentIndex + 1} / 0{CRAA_QUOTES.length}
                </span>
                <button
                  onClick={nextQuote}
                  aria-label="Citation suivante"
                  className="p-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-950 dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-emerald-950 transition-colors cursor-pointer shadow-xs"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </motion.section>
  );
};

