import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './ui';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1920&q=80&fm=webp';

interface HeroProps {
  onOpenAnalysisModal: () => void;
  onOpenPricingModal: () => void;
}

/**
 * Static hero — one image, one H1, one sentence, one primary action
 * and a pricing link. No carousel (§4.2).
 */
export const Hero: React.FC<HeroProps> = ({
  onOpenAnalysisModal,
  onOpenPricingModal,
}) => {
  const { t } = useLanguage();
  const image = HERO_IMAGE;

  return (
    <section
      id="accueil"
      className="relative bg-ink text-white overflow-hidden min-h-[480px] sm:min-h-[560px] lg:h-[640px] lg:max-h-[640px] flex items-center"
    >
      <img
        src={image}
        alt=""
        loading="eager"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center"
        referrerPolicy="no-referrer"
      />
      {/* Uniform light veil for legibility — no gradients (§3.1) */}
      <div className="absolute inset-0 bg-black/50" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 sm:py-20">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-[2.125rem] leading-[2.5rem] sm:text-h1 text-white tracking-tight">
            {t.hero.title}
          </h1>
          <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
            {t.hero.description}
          </p>
          <div className="flex flex-wrap items-center gap-5 pt-2">
            <Button variant="primary" onClick={onOpenAnalysisModal}>
              {t.hero.ctaPrimary}
            </Button>
            <button
              onClick={onOpenPricingModal}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white underline-offset-4 hover:underline cursor-pointer"
            >
              {t.hero.ctaSecondary}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
