import React, { useState, useEffect } from 'react';
import {
  X,
  Play,
  Pause,
  Download,
  Calendar,
  Share2,
  Check,
  ExternalLink,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  Tv,
  Printer,
} from 'lucide-react';
import { MediaItem } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useSeo } from '../hooks/useSeo';
import { useToast } from '../context/ToastContext';
import { generateArticlePdf } from '../utils/pdfGenerator';
import { CRAA_SITE } from '../data/site';

interface MediaModalProps {
  media: MediaItem | null;
  onClose: () => void;
}

export const MediaModal: React.FC<MediaModalProps> = ({ media, onClose }) => {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(24);
  const [quality, setQuality] = useState<'1080p HD' | '4K UHD' | '720p'>('1080p HD');

  // Dynamic SEO meta tags for media modal
  useSeo({
    title: media ? `${media.title} | Vidéothèque & Médias CRAA RDC` : undefined,
    description: media ? media.description : undefined,
    canonical: media ? `${CRAA_SITE.url}/#media-${media.id}` : undefined,
    ogImage: media?.thumbnail,
    ogType: 'video.other',
  });

  // Handle keyboard shortcuts (F for fullscreen, Space for play/pause, Esc handled by browser / close)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!media) return;
      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        setIsFullscreen((prev) => !prev);
      } else if (e.key === ' ' && media.type === 'video') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      } else if (e.key === 'Escape' && isFullscreen) {
        e.preventDefault();
        setIsFullscreen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [media, isFullscreen]);

  // Video progress animation when playing
  useEffect(() => {
    if (!isPlaying || !media || media.type !== 'video') return;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
    }, 400);
    return () => clearInterval(interval);
  }, [isPlaying, media]);

  if (!media) return null;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleFullscreen = () => {
    setIsFullscreen((prev) => !prev);
  };

  return (
    <div className={`fixed inset-0 z-50 overflow-y-auto bg-slate-950/90 backdrop-blur-md flex items-center justify-center transition-all duration-300 ${
      isFullscreen ? 'p-0' : 'p-3 sm:p-6'
    }`}>
      <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full overflow-hidden flex flex-col transition-all duration-300 ${
        isFullscreen
          ? 'h-screen max-h-screen rounded-none border-none'
          : 'rounded-2xl shadow-2xl max-w-4xl max-h-[92vh] animate-in zoom-in-95'
      }`}>
        
        {/* Media Preview / High-Definition Video Player Container */}
        <div className={`relative bg-slate-950 flex items-center justify-center overflow-hidden select-none ${
          isFullscreen ? 'flex-1 min-h-[60vh]' : 'aspect-video'
        }`}>
          <img
            src={media.thumbnail}
            alt={`Média CRAA : ${media.title}`}
            loading="eager"
            decoding="async"
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              isPlaying ? 'opacity-90' : 'opacity-60'
            }`}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/60 pointer-events-none" />

          {/* Top Floating Control Bar */}
          <div className="absolute top-4 inset-x-4 flex items-center justify-between z-20 pointer-events-auto">
            <div className="flex items-center space-x-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-xs text-white">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="font-bold tracking-wider uppercase text-[11px] text-amber-400">
                {media.type === 'video' ? 'CRAA Media HD Player' : 'CRAA Document Reader'}
              </span>
              <span className="text-white/40">|</span>
              <span className="text-slate-300 text-[11px]">{media.duration || media.fileSize || 'Publication'}</span>
            </div>

            <div className="flex items-center space-x-2">
              {/* Fullscreen Toggle Button */}
              <button
                id="media-fullscreen-btn"
                onClick={toggleFullscreen}
                className="p-2 rounded-full bg-black/60 hover:bg-black/90 text-white hover:text-amber-400 backdrop-blur-md border border-white/10 transition-all cursor-pointer hover:scale-105"
                title={isFullscreen ? 'Quitter le plein écran (Échap / F)' : 'Mode Plein Écran Immersif (F)'}
                aria-label="Basculer en plein écran"
              >
                {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
              </button>

              {/* Close Button */}
              <button
                id="close-media-modal-btn"
                onClick={onClose}
                className="p-2 rounded-full bg-black/60 hover:bg-red-600 text-white backdrop-blur-md border border-white/10 transition-all cursor-pointer hover:scale-105"
                aria-label="Fermer la vue média"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Center Play/Pause Overlay Button */}
          {media.type === 'video' ? (
            <div className="relative z-10 text-center space-y-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-amber-400 hover:bg-amber-300 text-emerald-950 flex items-center justify-center shadow-2xl mx-auto ring-8 ring-amber-400/20 hover:scale-110 active:scale-95 transition-all cursor-pointer"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? (
                  <Pause className="w-8 h-8 fill-current" />
                ) : (
                  <Play className="w-8 h-8 fill-current ml-1" />
                )}
              </button>
              <div className="inline-block bg-black/70 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-semibold text-white/90 border border-white/10">
                {isPlaying ? (language === 'en' ? 'Playing • Press Space to Pause' : 'En lecture • Espace pour Pause') : (language === 'en' ? 'Paused • Press Space to Play' : 'En pause • Cliquez pour reprendre')}
              </div>
            </div>
          ) : (
            <div className="relative z-10 text-center text-white space-y-2">
              <div className="w-16 h-16 rounded-2xl bg-amber-400 text-emerald-950 flex items-center justify-center shadow-lg mx-auto font-bold text-xl">
                PDF
              </div>
              <p className="text-xs font-semibold text-amber-200 bg-black/60 px-3 py-1 rounded-full backdrop-blur-xs inline-block">
                {language === 'en' ? 'Official Scientific Document' : 'Document Scientifique Officiel CRAA'}
              </p>
            </div>
          )}

          {/* Bottom Interactive Video Scrubbing & Toolbar (for video type) */}
          {media.type === 'video' && (
            <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent z-20 space-y-2">
              {/* Progress Scrub Bar */}
              <div
                className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden cursor-pointer hover:h-2.5 transition-all relative group"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  const newProgress = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
                  setProgress(newProgress);
                }}
              >
                <div
                  className="bg-amber-400 h-full rounded-full transition-all relative"
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow" />
                </div>
              </div>

              {/* Bottom Controls Row */}
              <div className="flex items-center justify-between text-xs text-white pt-1">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
                  </button>

                  <span className="font-mono text-[11px] text-slate-300">
                    {Math.floor((progress / 100) * 12)}:{String(Math.floor(((progress / 100) * 720) % 60)).padStart(2, '0')} / {media.duration || '12:00'}
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => {
                      setQuality((q) => (q === '1080p HD' ? '4K UHD' : q === '4K UHD' ? '720p' : '1080p HD'));
                    }}
                    className="bg-white/10 hover:bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold text-amber-400 border border-amber-400/30 cursor-pointer"
                  >
                    {quality}
                  </button>

                  <button
                    onClick={toggleFullscreen}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                    title={isFullscreen ? 'Quitter Plein Écran (F)' : 'Mode Plein Écran (F)'}
                  >
                    {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Content Details & Actions */}
        <div className={`p-6 space-y-4 text-slate-800 dark:text-slate-200 overflow-y-auto ${
          isFullscreen ? 'max-w-4xl mx-auto w-full' : ''
        }`}>
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="font-bold text-emerald-800 dark:text-amber-300 bg-emerald-100 dark:bg-emerald-950/80 px-2.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
              {media.category}
            </span>
            <div className="flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{media.date}</span>
            </div>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
            {media.title}
          </h3>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {media.description}
          </p>

          {/* Action Row */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2">
              <button
                id="media-share-btn"
                onClick={handleShare}
                className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white inline-flex items-center space-x-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copied ? (language === 'en' ? 'Link copied!' : 'Lien copié !') : (language === 'en' ? 'Share' : 'Partager')}</span>
              </button>

              <button
                id="media-print-btn"
                onClick={() => {
                  toast.info(language === 'en' ? 'Print Sheet' : 'Fiche Média', language === 'en' ? 'Preparing print layout...' : 'Préparation de la mise en page...');
                  setTimeout(() => window.print(), 200);
                }}
                className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white inline-flex items-center space-x-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{language === 'en' ? 'Print' : 'Imprimer'}</span>
              </button>

              <button
                onClick={toggleFullscreen}
                className="text-xs font-semibold text-emerald-800 dark:text-amber-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 inline-flex items-center space-x-1.5 px-3 py-2 rounded-lg border border-emerald-200 dark:border-emerald-800 cursor-pointer transition-colors"
              >
                <Tv className="w-3.5 h-3.5" />
                <span>{isFullscreen ? (language === 'en' ? 'Exit Theater' : 'Mode Réduit') : (language === 'en' ? 'Theater Mode' : 'Mode Plein Écran')}</span>
              </button>
            </div>

            <div className="flex items-center space-x-2">
              {media.type === 'bulletin' ? (
                <button
                  id="download-media-pdf-btn"
                  onClick={() => {
                    generateArticlePdf({
                      id: media.id,
                      title: media.title,
                      titleEn: media.title,
                      summary: media.description,
                      summaryEn: media.description,
                      date: media.date,
                      dateEn: media.date,
                      category: media.category,
                      categoryEn: media.category,
                      readTime: '4 min',
                      readTimeEn: '4 min',
                      image: media.thumbnail,
                      author: 'Direction Scientifique CRAA',
                      tags: ['Recherche', 'Normes', 'RDC'],
                      tagsEn: ['Research', 'Standards', 'DRC'],
                      content: [media.description, 'Ce document officiel du Centre de Recherche en Agro-Alimentaire (CRAA) résume les conclusions scientifiques et recommandations techniques relatives aux essais menés.'],
                      contentEn: [media.description, 'This official document from CRAA summarizes scientific conclusions and technical guidelines regarding tests conducted.'],
                    });
                    toast.download(
                      media.title,
                      language === 'en' ? 'PDF publication successfully downloaded.' : 'La publication a été téléchargée avec succès au format PDF.'
                    );
                  }}
                  className="bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs sm:text-sm font-bold px-5 py-2 rounded-xl transition-all inline-flex items-center space-x-2 shadow-sm cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{language === 'en' ? 'Download PDF' : 'Télécharger le PDF'} ({media.fileSize})</span>
                </button>
              ) : media.type === 'video' && media.videoUrl ? (
                <a
                  href={media.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-semibold px-5 py-2 rounded-xl transition-colors inline-flex items-center space-x-2 shadow-sm cursor-pointer"
                >
                  <span>{language === 'en' ? 'Watch on YouTube' : 'Ouvrir sur YouTube'}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : null}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
