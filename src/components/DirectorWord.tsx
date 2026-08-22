import React from 'react';
import { Quote, Award, CheckCircle2, FileText, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface DirectorWordProps {
  onOpenPublications: () => void;
}

export const DirectorWord: React.FC<DirectorWordProps> = ({ onOpenPublications }) => {
  const { t } = useLanguage();

  return (
    <motion.section
      id="mot-dg"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="py-16 lg:py-24 bg-white relative overflow-hidden"
    >
      {/* Decorative background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-50 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-50 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Vision & Speech (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Top Badge matching Professional Polish */}
            <div className="mb-2">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest flex items-center gap-2">
                <span className="w-6 h-[2px] bg-amber-400"></span>
                {t.director.badge}
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-emerald-950 tracking-tight leading-[1.18]">
              {t.director.title}
            </h2>

            {/* Quote / Highlight */}
            <div className="py-2">
              <p className="text-base sm:text-lg text-slate-600 italic leading-relaxed border-l-2 border-amber-400 pl-4">
                « {t.director.quote} »
              </p>
            </div>

            {/* Discourse Content */}
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>{t.director.p1}</p>
              <p>{t.director.p2}</p>
              <p>{t.director.p3}</p>
            </div>

            {/* 3 Pillars bullet points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center space-x-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                <span>Analyses accréditées & Contrôle OCC</span>
              </div>
              <div className="flex items-center space-x-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                <span>Transfert technologique vers les PME</span>
              </div>
              <div className="flex items-center space-x-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                <span>Valorisation des cultures locales</span>
              </div>
              <div className="flex items-center space-x-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                <span>Formation continue des cadres techniques</span>
              </div>
            </div>

            {/* Signature & Role Block */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                  Professeur Olivier BOMOLO
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-emerald-800">
                  {t.director.role}
                </p>
                <p className="text-xs text-slate-500">
                  Centre de Recherche en Agro-Alimentaire (CRAA - RDC)
                </p>
              </div>

              <a
                href="#medias"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 hover:underline cursor-pointer"
              >
                <FileText className="w-4 h-4 text-amber-400" />
                <span>{t.director.btnPublications}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Official Portrait Frame with Gold Standard border (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative max-w-md w-full">
              {/* Corner accent border from Professional Polish theme */}
              <div className="absolute -top-3 -left-3 w-20 h-20 border-t-4 border-l-4 border-amber-400 rounded-tl-xl z-20 pointer-events-none" />
              
              <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xl overflow-hidden relative">
                <div className="relative rounded-xl overflow-hidden bg-slate-100 aspect-[4/5]">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
                    alt="Professeur Olivier BOMOLO - Directeur Général du CRAA"
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Overlay gradient at bottom of portrait */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-emerald-950 via-emerald-950/70 to-transparent p-5 text-white">
                    <div className="inline-block px-2.5 py-0.5 rounded bg-amber-400 text-emerald-950 text-[10px] font-bold uppercase tracking-wider mb-1">
                      Directeur Général du CRAA
                    </div>
                    <div className="text-base sm:text-lg font-bold text-white leading-tight tracking-tight">
                      Prof. Olivier BOMOLO
                    </div>
                    <div className="text-xs text-amber-200">
                      Leadership Scientifique & Innovation Agro-Industrielle
                    </div>
                  </div>
                </div>

                {/* Bottom official seal stamp */}
                <div className="mt-3 py-2 px-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Award className="w-5 h-5 text-amber-400 flex-shrink-0" />
                    <span className="text-xs font-semibold text-slate-700">
                      Cabinet du Directeur Général
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-900 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                    Lubumbashi (RDC)
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </motion.section>
  );
};
