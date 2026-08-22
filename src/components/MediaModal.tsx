import React from 'react';
import { X, Play, Download, Calendar, Share2, Check, ExternalLink } from 'lucide-react';
import { MediaItem } from '../types';

interface MediaModalProps {
  media: MediaItem | null;
  onClose: () => void;
}

export const MediaModal: React.FC<MediaModalProps> = ({ media, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  if (!media) return null;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
        
        {/* Media Preview / Video Player Container */}
        <div className="relative bg-slate-950 aspect-video flex items-center justify-center overflow-hidden">
          <img
            src={media.thumbnail}
            alt={media.title}
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors z-20"
            aria-label="Fermer la vue média"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Player controls overlay */}
          {media.type === 'video' ? (
            <div className="relative z-10 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xl mx-auto ring-4 ring-white/20 hover:scale-105 transition-transform cursor-pointer">
                <Play className="w-7 h-7 fill-current ml-1" />
              </div>
              <p className="text-xs font-semibold text-white/90 bg-black/50 px-3 py-1 rounded-full backdrop-blur-xs inline-block">
                Lecteur Vidéo Officiel CRAA ({media.duration || 'Reportage'})
              </p>
            </div>
          ) : (
            <div className="relative z-10 text-center text-white space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-amber-500 text-slate-900 flex items-center justify-center shadow-lg mx-auto font-bold text-xl">
                PDF
              </div>
              <p className="text-xs font-semibold text-amber-200">
                Document Scientifique Téléchargeable
              </p>
            </div>
          )}
        </div>

        {/* Content Details */}
        <div className="p-6 space-y-4 text-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded">
              {media.category}
            </span>
            <div className="flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{media.date}</span>
            </div>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {media.title}
          </h3>

          <p className="text-sm text-slate-600 leading-relaxed">
            {media.description}
          </p>

          {/* Action Row */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
            <button
              onClick={handleShare}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 inline-flex items-center space-x-1.5 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Lien copié !' : 'Partager'}</span>
            </button>

            <div className="flex items-center space-x-2">
              {media.type === 'bulletin' ? (
                <a
                  href="#download"
                  onClick={(e) => {
                    e.preventDefault();
                    alert(`Téléchargement de "${media.title}" en cours...`);
                  }}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-900 text-xs sm:text-sm font-semibold px-5 py-2 rounded-lg transition-colors inline-flex items-center space-x-2 shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>Télécharger le PDF ({media.fileSize})</span>
                </a>
              ) : (
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-semibold px-5 py-2 rounded-lg transition-colors inline-flex items-center space-x-2 shadow-sm"
                >
                  <span>Ouvrir sur YouTube</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
