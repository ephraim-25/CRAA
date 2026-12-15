import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, ShieldCheck, Sparkles, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CRAA_SLIDES } from '../data/craaData';
import { useLanguage } from '../context/LanguageContext';

interface HeroSliderProps {
  onOpenAnalysisModal: () => void;
  onOpenPricingModal: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({
  onOpenAnalysisModal,
  onOpenPricingModal,
}) => {
  const { t, language } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % CRAA_SLIDES.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % CRAA_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + CRAA_SLIDES.length) % CRAA_SLIDES.length);
  };

  const handleAction = (action: string) => {
    if (action === 'open-modal') {
      onOpenAnalysisModal();
    } else if (action === 'open-pricing') {
      onOpenPricingModal();
    } else if (action.startsWith('#')) {
      const el = document.querySelector(action);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Label and action are defined together here so they can never drift apart.
  // 'open-modal' opens the analysis request form, 'open-pricing' the price grid,
  // '#anchor' scrolls to a page section.
  const localizedSlides = [
    {
      ...CRAA_SLIDES[0],
      tag: t.hero.slide1Tag,
      title: t.hero.slide1Title,
      subtitle: t.hero.slide1Subtitle,
      description: t.hero.slide1Desc,
      primaryBtnText: t.hero.primaryBtn1, // "Demander une Analyse"
      primaryBtnAction: 'open-modal',
      secondaryBtnText: t.hero.secondaryBtn1, // "Explorer nos Laboratoires"
      secondaryBtnAction: '#laboratoires',
    },
    {
      ...CRAA_SLIDES[1],
      tag: t.hero.slide2Tag,
      title: t.hero.slide2Title,
      subtitle: t.hero.slide2Subtitle,
      description: t.hero.slide2Desc,
      primaryBtnText: t.hero.primaryBtn2, // "Découvrir nos Pôles R&D"
      primaryBtnAction: '#recherche',
      secondaryBtnText: t.hero.secondaryBtn2, // "Grille Tarifaire Indicative"
      secondaryBtnAction: 'open-pricing',
    },
    {
      ...CRAA_SLIDES[2],
      tag: t.hero.slide3Tag,
      title: t.hero.slide3Title,
      subtitle: t.hero.slide3Subtitle,
      description: t.hero.slide3Desc,
      primaryBtnText: t.hero.primaryBtn3, // "Soumettre un Échantillon"
      primaryBtnAction: 'open-modal',
      secondaryBtnText: t.hero.secondaryBtn3, // "Consulter nos Publications"
      secondaryBtnAction: '#medias',
    },
  ];

  const slide = localizedSlides[currentSlide];

  return (
    <section id="accueil" className="relative bg-emerald-950 text-white overflow-hidden min-h-[620px] lg:min-h-[700px] flex items-center">
      {/* Background Image Carousel with Transition */}
      {CRAA_SLIDES.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 pointer-events-none scale-105'
          } transition-transform duration-10000`}
        >
          <img
            src={item.image}
            alt={`CRAA Lubumbashi - ${item.title}`}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          {/* Subtle multi-layer gradient with soft radial lighting instead of solid block */}
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-950/80 to-emerald-950/45" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.12),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(15,56,44,0.85),transparent_70%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-transparent to-black/25" />
        </div>
      ))}

      {/* Very subtle noise/fine grain texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      {/* Content Container with elevated spacing */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 lg:pt-32 pb-24 sm:pb-28 lg:pb-32 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentSlide}-${language}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-3xl space-y-6"
          >
            {/* Category / Super Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-amber-400/15 text-amber-300 border border-amber-400/30 rounded-full text-[11px] font-semibold tracking-wider uppercase mb-1 backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{slide.tag}</span>
            </div>

            {/* Main Title with Luxurious Amber-400 Gold accent */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.12] tracking-tight text-balance">
              {slide.title}
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl font-medium text-amber-200/90 tracking-normal">
              {slide.subtitle}
            </p>

            {/* Description with relaxed leading and soft readable emerald tint */}
            <p className="text-emerald-100/80 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl font-normal">
              {slide.description}
            </p>

            {/* Action Buttons - Refined CTA styling */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                id={`hero-primary-btn-${currentSlide}`}
                onClick={() => handleAction(slide.primaryBtnAction)}
                className="inline-flex items-center space-x-2.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold px-7 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-black/20 hover:shadow-amber-400/10 hover:-translate-y-0.5 cursor-pointer text-sm"
              >
                <span>{slide.primaryBtnText}</span>
                <ArrowRight className="w-4 h-4 text-emerald-950" />
              </button>

              <button
                id={`hero-secondary-btn-${currentSlide}`}
                onClick={() => handleAction(slide.secondaryBtnAction)}
                className="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 cursor-pointer text-sm"
              >
                <ShieldCheck className="w-4 h-4 text-amber-300" />
                <span>{slide.secondaryBtnText}</span>
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slider Controls: Arrows & Indicators (Bottom with clean clearance) */}
      <div className="absolute bottom-8 right-6 sm:right-12 z-20 flex items-center space-x-4">
        {/* Play / Pause Toggle */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          aria-label={isPlaying ? 'Mettre en pause le défilement' : 'Activer le défilement'}
          className="p-2 rounded-full bg-emerald-900/60 text-slate-300 hover:text-white hover:bg-emerald-800/80 backdrop-blur-sm border border-emerald-700/50 transition-colors cursor-pointer"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>

        {/* Prev / Next Arrows */}
        <div className="flex items-center space-x-1 bg-emerald-900/60 backdrop-blur-sm p-1 rounded-lg border border-emerald-700/50">
          <button
            onClick={prevSlide}
            aria-label="Diapositive précédente"
            className="p-2 text-slate-300 hover:text-white hover:bg-emerald-800 rounded transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="text-xs font-bold text-amber-400 px-2 select-none">
            0{currentSlide + 1} / 0{CRAA_SLIDES.length}
          </div>
          <button
            onClick={nextSlide}
            aria-label="Diapositive suivante"
            className="p-2 text-slate-300 hover:text-white hover:bg-emerald-800 rounded transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Slide Dots on Left / Bottom with clearance */}
      <div className="absolute bottom-8 left-6 sm:left-12 z-20 flex items-center space-x-2">
        {CRAA_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            aria-label={`Aller à la diapositive ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              i === currentSlide ? 'w-8 bg-amber-400' : 'w-2.5 bg-slate-500/60 hover:bg-slate-400'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

