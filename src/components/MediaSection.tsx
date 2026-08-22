import React, { useState } from 'react';
import { Play, FileText, Download, Calendar, Clock, Video, ArrowRight, Sparkles, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { CRAA_MEDIA } from '../data/craaData';
import { MediaItem } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface MediaSectionProps {
  onSelectMedia: (item: MediaItem) => void;
}

export const MediaSection: React.FC<MediaSectionProps> = ({ onSelectMedia }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'all' | 'video' | 'bulletin' | 'article'>('all');

  const filteredMedia = CRAA_MEDIA.filter((item) => {
    if (activeTab === 'all') return true;
    return item.type === activeTab;
  });

  return (
    <motion.section
      id="medias"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="py-16 lg:py-24 bg-slate-50 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 lg:mb-12 gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-900 border border-emerald-200 shadow-xs">
              <Video className="w-3.5 h-3.5 text-emerald-700" />
              <span>{t.media.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t.media.title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              {t.media.desc}
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200 shadow-xs self-start md:self-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'all' ? 'bg-emerald-800 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.media.tabAll}
            </button>
            <button
              onClick={() => setActiveTab('video')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'video' ? 'bg-emerald-800 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.media.tabVideo}
            </button>
            <button
              onClick={() => setActiveTab('bulletin')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'bulletin' ? 'bg-emerald-800 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.media.tabBulletin}
            </button>
            <button
              onClick={() => setActiveTab('article')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'article' ? 'bg-emerald-800 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.media.tabArticle}
            </button>
          </div>
        </div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredMedia.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectMedia(item)}
              className="bg-white border border-slate-200/80 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col cursor-pointer group hover:border-emerald-700/60"
            >
              {/* Thumbnail Container */}
              <div className="relative h-44 bg-slate-200 overflow-hidden">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Badge Category */}
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-emerald-900 border border-emerald-200 shadow-xs">
                    {item.category}
                  </span>
                </div>

                {/* Video Play overlay or Bulletin icon */}
                {item.type === 'video' ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-800/90 text-amber-300 flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-700 transition-all shadow-lg border border-amber-400/50">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                    {item.duration && (
                      <span className="absolute bottom-2 right-2 text-[10px] font-bold bg-black/75 text-white px-1.5 py-0.5 rounded backdrop-blur-xs">
                        {item.duration}
                      </span>
                    )}
                  </div>
                ) : item.type === 'bulletin' ? (
                  <div className="absolute bottom-2 right-2 text-[10px] font-bold bg-amber-500 text-slate-900 px-2 py-0.5 rounded flex items-center space-x-1 shadow-sm">
                    <Download className="w-3 h-3" />
                    <span>{item.fileSize}</span>
                  </div>
                ) : null}
              </div>

              {/* Content Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-[11px] text-slate-500">
                    <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                    <span>{item.date}</span>
                    {item.readTime && (
                      <>
                        <span>•</span>
                        <span>{item.readTime}</span>
                      </>
                    )}
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-emerald-800 transition-colors leading-snug line-clamp-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-800 group-hover:text-emerald-950">
                  <span>{item.type === 'video' ? t.media.watchVideo : item.type === 'bulletin' ? t.media.downloadPdf : t.media.readArticle}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-amber-400" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* YouTube Channel Banner - Institutional Style */}
        <div className="mt-12 bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 rounded-2xl p-6 sm:p-8 text-white border border-emerald-800 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-2xl bg-red-600 flex items-center justify-center text-white shadow-lg flex-shrink-0">
              <Play className="w-7 h-7 fill-current ml-0.5" />
            </div>
            <div>
              <div className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-400 text-emerald-950 mb-1">
                {t.media.youtubeBadge}
              </div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                {t.media.youtubeTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t.media.youtubeDesc}
              </p>
            </div>
          </div>

          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-semibold px-6 py-3 rounded-xl transition-all text-sm flex items-center space-x-2 flex-shrink-0 cursor-pointer shadow-md"
          >
            <span>{t.media.youtubeBtn}</span>
            <ExternalLink className="w-4 h-4 text-emerald-950" />
          </a>
        </div>

      </div>
    </motion.section>
  );
};
