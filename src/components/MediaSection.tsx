import React, { useState } from 'react';
import { Play, FileText, Download, Calendar, Clock, Video, ArrowRight, Sparkles, ExternalLink, Maximize2 } from 'lucide-react';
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
      className="py-16 lg:py-24 bg-slate-50 dark:bg-slate-950 relative transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 lg:mb-12 gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-amber-400 border border-emerald-200 dark:border-emerald-800 shadow-xs">
              <Video className="w-3.5 h-3.5 text-emerald-700 dark:text-amber-400" />
              <span>{t.media.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t.media.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              {t.media.desc}
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs self-start md:self-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'all' ? 'bg-emerald-900 dark:bg-amber-400 text-white dark:text-emerald-950 shadow-xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {t.media.tabAll}
            </button>
            <button
              onClick={() => setActiveTab('video')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'video' ? 'bg-emerald-900 dark:bg-amber-400 text-white dark:text-emerald-950 shadow-xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {t.media.tabVideo}
            </button>
            <button
              onClick={() => setActiveTab('bulletin')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'bulletin' ? 'bg-emerald-900 dark:bg-amber-400 text-white dark:text-emerald-950 shadow-xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {t.media.tabBulletin}
            </button>
            <button
              onClick={() => setActiveTab('article')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'article' ? 'bg-emerald-900 dark:bg-amber-400 text-white dark:text-emerald-950 shadow-xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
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
              className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col cursor-pointer group hover:border-emerald-700/60 dark:hover:border-amber-400/60"
            >
              {/* Thumbnail Container */}
              <div className="relative h-44 bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <img
                  src={item.thumbnail}
                  alt={`Média & Publication CRAA : ${item.title}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* Badge Category */}
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/80 text-emerald-900 dark:text-amber-300 border border-emerald-200 dark:border-emerald-800 shadow-xs">
                    {item.category}
                  </span>
                </div>

                {/* Video Play overlay or Bulletin icon */}
                {item.type === 'video' ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-800/90 text-amber-300 flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-700 transition-all shadow-lg border border-amber-400/50">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/70 text-white p-1.5 rounded-lg backdrop-blur-xs">
                      <Maximize2 className="w-3.5 h-3.5" />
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
                  <div className="flex items-center space-x-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-emerald-700 dark:text-amber-400" />
                    <span>{item.date}</span>
                    {item.readTime && (
                      <>
                        <span>•</span>
                        <span>{item.readTime}</span>
                      </>
                    )}
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-800 dark:group-hover:text-amber-400 transition-colors leading-snug line-clamp-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-800 dark:text-amber-400 group-hover:text-emerald-950 dark:group-hover:text-amber-300">
                  <span>{item.type === 'video' ? t.media.watchVideo : item.type === 'bulletin' ? t.media.downloadPdf : t.media.readArticle}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-amber-400" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* YouTube Channel Banner - Institutional Style */}
        <div className="mt-12 bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 dark:from-slate-900 dark:via-emerald-950 dark:to-slate-900 rounded-2xl p-6 sm:p-8 text-white border border-emerald-800/80 dark:border-slate-800 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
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
            className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold px-6 py-3 rounded-xl transition-all text-sm flex items-center space-x-2 flex-shrink-0 cursor-pointer shadow-md"
          >
            <span>{t.media.youtubeBtn}</span>
            <ExternalLink className="w-4 h-4 text-emerald-950" />
          </a>
        </div>

      </div>
    </motion.section>
  );
};
