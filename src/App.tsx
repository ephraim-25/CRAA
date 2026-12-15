/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBanner } from './components/StatsBanner';
import { DirectorWord } from './components/DirectorWord';
import { LaboratoriesSection } from './components/LaboratoriesSection';
import { ResearchPolesSection } from './components/ResearchPolesSection';
import { NewsSection } from './components/NewsSection';
import { AIAssistantWidget } from './components/AIAssistantWidget';
import { AnalysisRequestModal } from './components/AnalysisRequestModal';
import { LaboratoryDetailModal } from './components/LaboratoryDetailModal';
import { MediaModal } from './components/MediaModal';
import { PricingModal } from './components/PricingModal';
import { BrochureModal } from './components/BrochureModal';
import { DynamicSitemapModal } from './components/DynamicSitemapModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PartnersSection } from './components/PartnersSection';
import { Footer } from './components/Footer';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { Laboratory, MediaItem } from './types';
import { useSeo } from './hooks/useSeo';
import { CRAA_SITE } from './data/site';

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
    canonical: `${CRAA_SITE.url}/`,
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
    <div className="min-h-screen flex flex-col bg-bg text-ink antialiased transition-colors duration-300">
      {/* 1. Navbar (64px) with language, theme and analysis CTA */}
      <Navbar onOpenAnalysisModal={handleOpenAnalysisModal} />

      {/* Main Content Sections */}
      <main className="flex-1">

        {/* 2. Hero (static image, single H1) */}
        <Hero
          onOpenAnalysisModal={handleOpenAnalysisModal}
          onOpenPricingModal={handleOpenPricingModal}
        />

        {/* 3. Chiffres clés */}
        <StatsBanner />

        {/* 4. Laboratoires & Services (2×2 cards) */}
        <LaboratoriesSection
          onSelectLaboratory={handleSelectLaboratory}
        />

        {/* 5. Pôles de Recherche & Innovations Filières (tabs) */}
        <ResearchPolesSection />

        {/* 6. Actualités & Publications (news + media merged) */}
        <NewsSection
          onOpenAnalysisModal={handleOpenAnalysisModal}
          onSelectMedia={handleSelectMedia}
        />

        {/* 7. Mot du Directeur Général (citation + paragraph + signature) */}
        <DirectorWord />

        {/* 8. Partenaires institutionnels (static name row) */}
        <PartnersSection />
      </main>

      {/* 11. Widget / Bulle d'Assistant IA Flottant */}
      <AIAssistantWidget onOpenAnalysisModal={handleOpenAnalysisModal} />

      {/* 12. Footer Institutionnel with PDF Brochure Download button and Dynamic Sitemap */}
      <Footer
        onOpenAnalysisModal={handleOpenAnalysisModal}
        onOpenBrochureModal={handleOpenBrochureModal}
        onOpenSitemapModal={handleOpenSitemapModal}
      />

      {/* Interactive Modals (isolated so a modal crash never blanks the page) */}
      <ErrorBoundary>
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
      </ErrorBoundary>
    </div>
  );
}
