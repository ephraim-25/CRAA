import React, { useState } from 'react';
import {
  MessageSquare,
  Repeat2,
  Heart,
  Share2,
  CheckCircle2,
  ExternalLink,
  Radio,
  Search,
  Filter,
  Sparkles,
  Check,
  ShieldCheck,
  Send,
  Building,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CRAA_SOCIAL_POSTS } from '../data/craaData';
import { SocialPost } from '../types';
import { useLanguage } from '../context/LanguageContext';

export const SocialFeedSection: React.FC = () => {
  const { language } = useLanguage();
  const [activePlatform, setActivePlatform] = useState<'all' | 'twitter' | 'linkedin' | 'communique'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [likesState, setLikesState] = useState<Record<string, { count: number; liked: boolean }>>({
    'post-1': { count: 142, liked: false },
    'post-2': { count: 289, liked: false },
    'post-3': { count: 198, liked: false },
    'post-4': { count: 356, liked: false },
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleLike = (id: string) => {
    setLikesState((prev) => {
      const current = prev[id] || { count: 100, liked: false };
      return {
        ...prev,
        [id]: {
          count: current.liked ? current.count - 1 : current.count + 1,
          liked: !current.liked,
        },
      };
    });
  };

  const handleShare = (id: string) => {
    navigator.clipboard?.writeText(`${window.location.origin}#social-feed`);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredPosts = CRAA_SOCIAL_POSTS.filter((post) => {
    if (activePlatform !== 'all' && post.platform !== activePlatform) return false;
    if (!searchQuery.trim()) return true;

    const query = searchQuery.toLowerCase();
    const content = language === 'en' ? post.contentEn : post.content;
    const author = post.authorName.toLowerCase();
    const handle = post.handle.toLowerCase();
    const tags = post.tags.join(' ').toLowerCase();

    return content.toLowerCase().includes(query) || author.includes(query) || handle.includes(query) || tags.includes(query);
  });

  return (
    <section
      id="flux-social"
      className="py-16 lg:py-24 bg-white dark:bg-slate-900 border-t border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-300 relative overflow-hidden"
    >
      {/* Subtle ambient backdrop */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl -z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header with Live Signal */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950/80 text-emerald-900 dark:text-amber-400 border border-emerald-200 dark:border-emerald-800 shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-amber-400" />
              </span>
              <span>
                {language === 'en' ? 'Live Official Feed • Lubumbashi HQ' : 'Flux Officiel en Direct • Siège Lubumbashi'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {language === 'en' ? 'Official CRAA Institutional Stream' : 'Communications & Déclarations Officielles'}
            </h2>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {language === 'en'
                ? 'Follow real-time scientific updates, field inspections, partnership announcements, and official communiqués from the CRAA Directorate.'
                : 'Suivez en direct les avancées analytiques de nos laboratoires, missions de terrain, accords d’homologation et communiqués de la Direction Générale.'}
            </p>
          </div>

          {/* Quick Search & Filters */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={language === 'en' ? 'Filter posts, hashtags...' : 'Filtrer les annonces, #tags...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 pl-9 pr-3.5 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-600 dark:focus:border-amber-400"
              />
            </div>
          </div>
        </div>

        {/* Platform Selector Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-slate-200 dark:border-slate-800 pb-4">
          <button
            onClick={() => setActivePlatform('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activePlatform === 'all'
                ? 'bg-emerald-950 dark:bg-amber-400 text-white dark:text-emerald-950 shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {language === 'en' ? 'All Feeds' : 'Tous les Flux'} ({CRAA_SOCIAL_POSTS.length})
          </button>

          <button
            onClick={() => setActivePlatform('twitter')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
              activePlatform === 'twitter'
                ? 'bg-black text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <span>X / Twitter</span>
            <span className="text-[10px] opacity-75 font-mono">@CRAA_RDC</span>
          </button>

          <button
            onClick={() => setActivePlatform('linkedin')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
              activePlatform === 'linkedin'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <span>LinkedIn CRAA</span>
          </button>

          <button
            onClick={() => setActivePlatform('communique')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
              activePlatform === 'communique'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <span>{language === 'en' ? 'Official Communiqués' : 'Communiqués Officiels'}</span>
          </button>
        </div>

        {/* Social Feed Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPosts.map((post) => {
            const isLiked = likesState[post.id]?.liked || false;
            const currentLikes = likesState[post.id]?.count || post.likes;
            const content = language === 'en' ? post.contentEn : post.content;
            const date = language === 'en' ? post.dateEn : post.date;

            return (
              <article
                key={post.id}
                className="bg-slate-50 dark:bg-slate-800/90 rounded-2xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-700/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4 relative group"
              >
                {/* Top Author Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <img
                      src={post.avatar}
                      alt={`Avatar officiel : ${post.authorName}`}
                      loading="lazy"
                      decoding="async"
                      className="w-11 h-11 rounded-full object-cover border-2 border-emerald-700 dark:border-amber-400 shadow-xs"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight">
                          {post.authorName}
                        </span>
                        {post.badgeOfficial && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-amber-400 fill-emerald-100 dark:fill-emerald-950" />
                        )}
                      </div>
                      <div className="flex items-center space-x-2 text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        <span className="font-mono">{post.handle}</span>
                        <span>•</span>
                        <span>{date}</span>
                      </div>
                    </div>
                  </div>

                  {/* Platform Badge */}
                  <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${
                    post.platform === 'twitter'
                      ? 'bg-black text-white'
                      : post.platform === 'linkedin'
                      ? 'bg-blue-600 text-white'
                      : 'bg-amber-400 text-emerald-950'
                  }`}>
                    {post.platform === 'twitter' ? 'X Feed' : post.platform === 'linkedin' ? 'LinkedIn' : 'Communiqué'}
                  </span>
                </div>

                {/* Post Content */}
                <div className="space-y-3 flex-1">
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {content}
                  </p>

                  {/* Optional Image */}
                  {post.image && (
                    <div className="relative rounded-xl overflow-hidden aspect-video bg-slate-900 border border-slate-200 dark:border-slate-700">
                      <img
                        src={post.image}
                        alt={`Média de la publication officielle : ${post.authorName}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  {/* Hashtags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {post.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-semibold text-emerald-800 dark:text-amber-400 hover:underline cursor-pointer"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Interactions & Official Reference */}
                <div className="pt-3 border-t border-slate-200 dark:border-slate-700/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center space-x-4">
                    {/* Like button */}
                    <button
                      onClick={() => toggleLike(post.id)}
                      className={`flex items-center space-x-1.5 transition-colors cursor-pointer ${
                        isLiked ? 'text-red-600 font-bold' : 'hover:text-red-500'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isLiked ? 'fill-current text-red-500' : ''}`} />
                      <span>{currentLikes}</span>
                    </button>

                    {/* Repost button */}
                    <div className="flex items-center space-x-1 hover:text-emerald-700 dark:hover:text-amber-400 transition-colors">
                      <Repeat2 className="w-4 h-4" />
                      <span>{post.reposts}</span>
                    </div>

                    {/* Comment count */}
                    <div className="flex items-center space-x-1">
                      <MessageSquare className="w-4 h-4" />
                      <span>{post.comments}</span>
                    </div>
                  </div>

                  {/* Share & External Link */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleShare(post.id)}
                      className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 transition-colors cursor-pointer"
                      title={language === 'en' ? 'Copy post reference' : 'Copier la référence'}
                    >
                      {copiedId === post.id ? (
                        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Share2 className="w-4 h-4" />
                      )}
                    </button>

                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 transition-colors"
                      title={language === 'en' ? 'Open on official platform' : 'Ouvrir sur le canal officiel'}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

              </article>
            );
          })}
        </div>

        {/* Bottom Institutional Disclaimer & Channel Links */}
        <div className="mt-10 p-4 rounded-2xl bg-emerald-950 text-white flex flex-col sm:flex-row items-center justify-between gap-4 border border-emerald-800 shadow-md">
          <div className="flex items-center space-x-3">
            <ShieldCheck className="w-6 h-6 text-amber-400 flex-shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-amber-400 uppercase tracking-wider block">
                {language === 'en' ? 'Official Government Verification' : 'Authenticité & Source Certifiée'}
              </span>
              <span className="text-slate-300">
                {language === 'en'
                  ? 'All communications posted here originate directly from verified CRAA scientific and administrative divisions.'
                  : 'Toutes les publications de ce flux proviennent des départements accrédités du CRAA sous le contrôle du Ministère de l’ESURSI.'}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3 flex-shrink-0">
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors inline-flex items-center space-x-1.5 border border-white/10"
            >
              <span>Suivre @CRAA_RDC</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
