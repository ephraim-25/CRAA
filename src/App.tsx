/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { HeroSlider } from './components/HeroSlider';
import { StatsBanner } from './components/StatsBanner';
import { DirectorWord } from './components/DirectorWord';
import { LaboratoriesSection } from './components/LaboratoriesSection';
import { ResearchPolesSection } from './components/ResearchPolesSection';
import { NewsSection } from './components/NewsSection';
import { MediaSection } from './components/MediaSection';
import { SocialFeedSection } from './components/SocialFeedSection';
import { QuotesSection } from './components/QuotesSection';
import { AIAssistantWidget } from './components/AIAssistantWidget';
import { AnalysisRequestModal } from './components/AnalysisRequestModal';
import { LaboratoryDetailModal } from './components/LaboratoryDetailModal';
import { MediaModal } from './components/MediaModal';
import { PricingModal } from './components/PricingModal';
import { BrochureModal } from './components/BrochureModal';
import { DynamicSitemapModal } from './components/DynamicSitemapModal';
import { PartnersSection } from './components/PartnersSection';
import { Footer } from './components/Footer';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { Laboratory, MediaItem } from './types';
import { useSeo } from './hooks/useSeo';

// Fade-in-up animation preset for smooth scroll reveals
const fadeInUpVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ToastProvider>
          <AppContent />
        </ToastProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

function AppContent() {
  const { language } = useLanguage();
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);
  const [isBrochureModalOpen, setIsBrochureModalOpen] = useState(false);
  const [isSitemapModalOpen, setIsSitemapModalOpen] = useState(false);
  const [selectedLab, setSelectedLab] = useState<Laboratory | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  // Global Primary SEO meta tags
  useSeo({
    title: language === 'en'
      ? 'CRAA RDC - Centre de Recherche en Agro-Alimentaire | Lubumbashi'
      : 'CRAA RDC - Centre de Recherche en Agro-Alimentaire | Lubumbashi',
    description: language === 'en'
      ? 'Official portal of CRAA RDC: Scientific research, quality control, microbiological & physico-chemical laboratory analyses for the agri-food industry in DR Congo.'
      : 'Portail officiel du CRAA RDC : Recherche scientifique appliquée, contrôle qualité, analyses en laboratoire microbiologique et physico-chimique pour l’industrie agroalimentaire en RD Congo.',
    canonical: 'https://craa.cd/',
    ogImage: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=80&fm=webp',
  });

  const handleOpenAnalysisModal = () => {
    setIsAnalysisModalOpen(true);
  };

  const handleCloseAnalysisModal = () => {
    setIsAnalysisModalOpen(false);
  };

  const handleOpenPricingModal = () => {
    setIsPricingModalOpen(true);
  };

  const handleClosePricingModal = () => {
    setIsPricingModalOpen(false);
  };

  const handleOpenBrochureModal = () => {
    setIsBrochureModalOpen(true);
  };

  const handleCloseBrochureModal = () => {
    setIsBrochureModalOpen(false);
  };

  const handleOpenSitemapModal = () => {
    setIsSitemapModalOpen(true);
  };

  const handleCloseSitemapModal = () => {
    setIsSitemapModalOpen(false);
  };

  const handleSelectLaboratory = (lab: Laboratory) => {
    setSelectedLab(lab);
  };

  const handleCloseLabModal = () => {
    setSelectedLab(null);
  };

  const handleSelectMedia = (media: MediaItem) => {
    setSelectedMedia(media);
  };

  const handleCloseMediaModal = () => {
    setSelectedMedia(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 antialiased transition-colors duration-300">
      {/* 1. Top Bar & Sticky Navbar with Theme Switcher and Brochure link */}
      <TopBar />
      <Navbar
        onOpenAnalysisModal={handleOpenAnalysisModal}
        onOpenBrochureModal={handleOpenBrochureModal}
      />

      {/* Main Content Sections with Framer Motion scroll animations */}
      <main className="flex-1 overflow-hidden">
        
        {/* 2. Hero Section (Carrousel / Slider Immersif) */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUpVariants}
        >
          <HeroSlider
            onOpenAnalysisModal={handleOpenAnalysisModal}
            onOpenPricingModal={handleOpenPricingModal}
          />
        </motion.div>

        {/* 3. Bandeau des Chiffres Clés (Stats Banner) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUpVariants}
        >
          <StatsBanner />
        </motion.div>

        {/* 4. Section Mot du Directeur Général (Professeur Olivier BOMOLO) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeInUpVariants}
        >
          <DirectorWord
            onOpenPublications={() => {
              const el = document.querySelector('#medias');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </motion.div>

        {/* 5. Grille des Laboratoires & Services (Cards Interactives) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInUpVariants}
        >
          <LaboratoriesSection
            onSelectLaboratory={handleSelectLaboratory}
            onOpenAnalysisModal={handleOpenAnalysisModal}
          />
        </motion.div>

        {/* 6. Section Pôles de Recherche & Innovations Filières */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeInUpVariants}
        >
          <ResearchPolesSection />
        </motion.div>

        {/* 7. Actualités du CRAA (Avancées de la recherche, publications, missions de terrain) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeInUpVariants}
        >
          <NewsSection />
        </motion.div>

        {/* 8. Section Médias & Chaîne YouTube (avec mode Plein Écran) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeInUpVariants}
        >
          <MediaSection onSelectMedia={handleSelectMedia} />
        </motion.div>

        {/* 9. Section Nos Partenaires Institutionnels (Carrousel de logos, niveaux de gris au repos, couleur au survol) */}
        <PartnersSection />

        {/* 10. Widget Flux Social Officiel CRAA (En direct du Siège de Lubumbashi) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeInUpVariants}
        >
          <SocialFeedSection />
        </motion.div>

        {/* 10. Section Citations & Vision Agroalimentaire */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUpVariants}
        >
          <QuotesSection />
        </motion.div>
      </main>

      {/* 11. Widget / Bulle d'Assistant IA Flottant */}
      <AIAssistantWidget onOpenAnalysisModal={handleOpenAnalysisModal} />

      {/* 12. Footer Institutionnel with PDF Brochure Download button and Dynamic Sitemap */}
      <Footer
        onOpenAnalysisModal={handleOpenAnalysisModal}
        onOpenBrochureModal={handleOpenBrochureModal}
        onOpenSitemapModal={handleOpenSitemapModal}
      />

      {/* Interactive Modals */}
      <AnalysisRequestModal
        isOpen={isAnalysisModalOpen}
        onClose={handleCloseAnalysisModal}
      />

      <LaboratoryDetailModal
        laboratory={selectedLab}
        onClose={handleCloseLabModal}
        onOpenAnalysisModal={handleOpenAnalysisModal}
      />

      <MediaModal
        media={selectedMedia}
        onClose={handleCloseMediaModal}
      />

      <PricingModal
        isOpen={isPricingModalOpen}
        onClose={handleClosePricingModal}
        onOpenAnalysisModal={handleOpenAnalysisModal}
      />

      <BrochureModal
        isOpen={isBrochureModalOpen}
        onClose={handleCloseBrochureModal}
      />

      <DynamicSitemapModal
        isOpen={isSitemapModalOpen}
        onClose={handleCloseSitemapModal}
      />
    </div>
  );
}
