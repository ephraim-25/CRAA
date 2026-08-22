import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
  Tag,
  Share2,
  X,
  CheckCircle2,
  Building2,
  Filter,
  Microscope,
  FileCheck,
  ChevronRight,
  Download,
  Printer,
} from 'lucide-react';
import { NewsArticle } from '../types';
import { CRAA_NEWS } from '../data/craaData';
import { useLanguage } from '../context/LanguageContext';
import { Breadcrumbs } from './Breadcrumbs';
import { useSeo } from '../hooks/useSeo';
import { useToast } from '../context/ToastContext';
import { generateArticlePdf } from '../utils/pdfGenerator';

interface NewsSectionProps {
  onOpenAnalysisModal?: () => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({ onOpenAnalysisModal }) => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Dynamic SEO meta tags for current reading article
  useSeo({
    title: selectedArticle
      ? `${language === 'en' ? selectedArticle.titleEn : selectedArticle.title} | Actualités CRAA RDC`
      : undefined,
    description: selectedArticle
      ? language === 'en'
        ? selectedArticle.summaryEn
        : selectedArticle.summary
      : undefined,
    canonical: selectedArticle ? `https://craa.cd/#article-${selectedArticle.id}` : undefined,
    keywords: selectedArticle
      ? `${selectedArticle.tags.join(', ')}, CRAA actualités, recherche agroalimentaire Katanga`
      : undefined,
    ogImage: selectedArticle?.image,
    ogType: 'article',
  });

  const categories = [
    { id: 'all', label: t.news.filterAll },
    { id: 'rd', label: t.news.filterRD, match: ['R&D & Panification', 'R&D & Baking'] },
    { id: 'equipment', label: t.news.filterEquipment, match: ['Laboratoires & Équipements', 'Labs & Instrumentation'] },
    { id: 'partnership', label: t.news.filterPartnership, match: ['Tutelle & Académie', 'Oversight & Academia'] },
    { id: 'safety', label: t.news.filterSafety, match: ['Sécurité Sanitaire & Normes', 'Food Safety & Standards'] },
  ];

  const filteredNews = CRAA_NEWS.filter((item) => {
    if (selectedCategory === 'all') return true;
    const cat = categories.find((c) => c.id === selectedCategory);
    if (!cat || !cat.match) return true;
    return cat.match.includes(item.category) || cat.match.includes(item.categoryEn);
  });

  const handleShare = (article: NewsArticle) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.origin}#news-${article.id}`);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  return (
    <section id="news" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/40 dark:bg-emerald-950/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-100/30 dark:bg-amber-950/15 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3.5 mb-12">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-900 dark:text-amber-400 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-emerald-200 dark:border-emerald-800">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{t.news.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            {t.news.title}
          </h2>

          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            {t.news.desc}
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-xs px-3.5 py-2 rounded-full font-medium transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-emerald-900 text-white dark:bg-amber-400 dark:text-emerald-950 shadow-md font-semibold'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8">
          {filteredNews.map((article, index) => {
            const title = language === 'en' ? article.titleEn : article.title;
            const summary = language === 'en' ? article.summaryEn : article.summary;
            const category = language === 'en' ? article.categoryEn : article.category;
            const date = language === 'en' ? article.dateEn : article.date;
            const readTime = language === 'en' ? article.readTimeEn : article.readTime;
            const tags = language === 'en' ? article.tagsEn : article.tags;

            return (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200/90 dark:border-slate-800/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Article Image Banner */}
                <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <img
                    src={article.image}
                    alt={`Actualité CRAA RDC : ${title}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Category Pill on Image */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-950/80 backdrop-blur-md text-amber-300 border border-emerald-700/50 shadow-sm">
                      {category}
                    </span>
                  </div>

                  {/* Date & Read Time */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      {date}
                    </span>
                    <span className="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded">
                      <Clock className="w-3.5 h-3.5 text-slate-300" />
                      {readTime}
                    </span>
                  </div>
                </div>

                {/* Article Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-800 dark:group-hover:text-amber-400 transition-colors leading-snug">
                      {title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                      {summary}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium truncate max-w-[55%]">
                      {article.author}
                    </span>

                    <button
                      onClick={() => setSelectedArticle(article)}
                      className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-900 dark:text-amber-400 hover:text-emerald-700 dark:hover:text-amber-300 transition-colors cursor-pointer group/btn"
                    >
                      <span>{t.news.readMore}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Full Article Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10 flex flex-col max-h-[90vh]"
            >
              {/* Header Image */}
              <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-slate-900">
                <img
                  src={selectedArticle.image}
                  alt={language === 'en' ? selectedArticle.titleEn : selectedArticle.title}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                <button
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-sm transition-colors cursor-pointer"
                  aria-label="Fermer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-5 right-5 space-y-2">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-400 text-emerald-950 shadow">
                    {language === 'en' ? selectedArticle.categoryEn : selectedArticle.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                    {language === 'en' ? selectedArticle.titleEn : selectedArticle.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      {language === 'en' ? selectedArticle.dateEn : selectedArticle.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {language === 'en' ? selectedArticle.readTimeEn : selectedArticle.readTime}
                    </span>
                    <span>•</span>
                    <span>{selectedArticle.author}</span>
                  </div>
                </div>
              </div>

              {/* Breadcrumbs inside modal */}
              <div className="px-6 py-2.5 bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800">
                <Breadcrumbs
                  items={[
                    { label: language === 'en' ? 'News & Publications' : 'Actualités & R&D', href: '#news' },
                    { label: language === 'en' ? selectedArticle.titleEn : selectedArticle.title, isCurrent: true },
                  ]}
                />
              </div>

              {/* Body Content */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-4 text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                <div className="bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800/60 font-medium text-emerald-950 dark:text-emerald-200">
                  {language === 'en' ? selectedArticle.summaryEn : selectedArticle.summary}
                </div>

                <div className="space-y-3 pt-2">
                  {(language === 'en' ? selectedArticle.contentEn : selectedArticle.content).map((paragraph, pIdx) => (
                    <p key={pIdx} className="text-slate-700 dark:text-slate-300">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                  <h4 className="font-bold text-xs uppercase text-slate-500 dark:text-slate-400 mb-2">Mots-clés associés :</h4>
                  <div className="flex flex-wrap gap-2">
                    {(language === 'en' ? selectedArticle.tagsEn : selectedArticle.tags).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Modal Actions */}
              <div className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleShare(selectedArticle)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-emerald-900 dark:hover:text-amber-400 transition-colors cursor-pointer px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{copiedLink ? t.news.copied : t.news.shareBtn}</span>
                  </button>

                  <button
                    id="news-pdf-btn"
                    onClick={() => {
                      generateArticlePdf(selectedArticle);
                      toast.download(
                        selectedArticle.title,
                        language === 'en'
                          ? 'Scientific publication downloaded in official PDF format.'
                          : 'L’article a été généré et téléchargé en PDF institutionnel.'
                      );
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-emerald-900 dark:hover:text-amber-400 transition-colors cursor-pointer px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
                    title="Télécharger l'article au format PDF"
                  >
                    <Download className="w-3.5 h-3.5 text-emerald-700 dark:text-amber-400" />
                    <span>PDF</span>
                  </button>

                  <button
                    id="news-print-btn"
                    onClick={() => {
                      toast.info('Impression', 'Préparation de l’article pour impression...');
                      setTimeout(() => window.print(), 200);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-emerald-900 dark:hover:text-amber-400 transition-colors cursor-pointer px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
                    title="Imprimer l'article"
                  >
                    <Printer className="w-3.5 h-3.5 text-slate-500" />
                    <span>Imprimer</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {onOpenAnalysisModal && (
                    <button
                      onClick={() => {
                        setSelectedArticle(null);
                        onOpenAnalysisModal();
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-300 text-emerald-950 transition-colors cursor-pointer"
                    >
                      {t.nav.requestAnalysis}
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedArticle(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
                  >
                    {t.news.closeBtn}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
