/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { HeroSlider } from './components/HeroSlider';
import { StatsBanner } from './components/StatsBanner';
import { DirectorWord } from './components/DirectorWord';
import { LaboratoriesSection } from './components/LaboratoriesSection';
import { ResearchPolesSection } from './components/ResearchPolesSection';
import { MediaSection } from './components/MediaSection';
import { QuotesSection } from './components/QuotesSection';
import { AIAssistantWidget } from './components/AIAssistantWidget';
import { AnalysisRequestModal } from './components/AnalysisRequestModal';
import { LaboratoryDetailModal } from './components/LaboratoryDetailModal';
import { MediaModal } from './components/MediaModal';
import { PricingModal } from './components/PricingModal';
import { Footer } from './components/Footer';
import { LanguageProvider } from './context/LanguageContext';
import { Laboratory, MediaItem } from './types';

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

function AppContent() {
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);
  const [selectedLab, setSelectedLab] = useState<Laboratory | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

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
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased">
      {/* 1. Top Bar & Sticky Navbar */}
      <TopBar />
      <Navbar onOpenAnalysisModal={handleOpenAnalysisModal} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 2. Hero Section (Carrousel / Slider Immersif) */}
        <HeroSlider
          onOpenAnalysisModal={handleOpenAnalysisModal}
          onOpenPricingModal={handleOpenPricingModal}
        />

        {/* 3. Bandeau des Chiffres Clés (Stats Banner) */}
        <StatsBanner />

        {/* 4. Section Mot du Directeur Général (Professeur Olivier BOMOLO) */}
        <DirectorWord
          onOpenPublications={() => {
            const el = document.querySelector('#medias');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 5. Grille des Laboratoires & Services (Cards Interactives) */}
        <LaboratoriesSection
          onSelectLaboratory={handleSelectLaboratory}
          onOpenAnalysisModal={handleOpenAnalysisModal}
        />

        {/* 6. Section Pôles de Recherche & Innovations Filières */}
        <ResearchPolesSection />

        {/* 7. Section Médias & Chaîne YouTube (Style FSPEEJ) */}
        <MediaSection onSelectMedia={handleSelectMedia} />

        {/* 8. Section Citations & Vision Agroalimentaire */}
        <QuotesSection />
      </main>

      {/* 9. Widget / Bulle d'Assistant IA Flottant */}
      <AIAssistantWidget onOpenAnalysisModal={handleOpenAnalysisModal} />

      {/* 10. Footer Institutionnel */}
      <Footer onOpenAnalysisModal={handleOpenAnalysisModal} />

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
    </div>
  );
}
