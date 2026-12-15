import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  Clock,
  ArrowRight,
  Share2,
  X,
  Download,
  Printer,
} from 'lucide-react';
import { NewsArticle, MediaItem } from '../types';
import { CRAA_NEWS, CRAA_MEDIA } from '../data/craaData';
import { useLanguage } from '../context/LanguageContext';
import { Breadcrumbs } from './Breadcrumbs';
import { useSeo } from '../hooks/useSeo';
import { useToast } from '../context/ToastContext';
import { generateArticlePdf } from '../utils/pdfGenerator';
import { CRAA_SITE } from '../data/site';
import { SectionHeader, Card, Button } from './ui';

interface NewsSectionProps {
  onOpenAnalysisModal?: () => void;
  onSelectMedia?: (item: MediaItem) => void;
}

type Publication =
  | { kind: 'news'; article: NewsArticle }
  | { kind: 'media'; item: MediaItem };

const PUBLICATIONS: Publication[] = [
  ...CRAA_NEWS.map((article): Publication => ({ kind: 'news', article })),
  ...CRAA_MEDIA.filter((item) => item.type === 'article').map(
    (item): Publication => ({ kind: 'media', item })
  ),
];

/**
 * Actualités & Publications — merged news/media feed: 3 entries
 * (image, date, title) with a "Tout voir" expander (§4.6).
 */
export const NewsSection: React.FC<NewsSectionProps> = ({
  onOpenAnalysisModal,
  onSelectMedia,
}) => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [expanded, setExpanded] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const visiblePublications = expanded ? PUBLICATIONS : PUBLICATIONS.slice(0, 3);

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
    canonical: selectedArticle ? `${CRAA_SITE.url}/#article-${selectedArticle.id}` : undefined,
    keywords: selectedArticle
      ? `${selectedArticle.tags.join(', ')}, CRAA actualités, recherche agroalimentaire Katanga`
      : undefined,
    ogImage: selectedArticle?.image,
    ogType: 'article',
  });

  const handleShare = (article: NewsArticle) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.origin}#news-${article.id}`);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  const openPublication = (pub: Publication) => {
    if (pub.kind === 'news') {
      setSelectedArticle(pub.article);
    } else {
      onSelectMedia?.(pub.item);
    }
  };

  return (
    <section id="news" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.news.title}
          description={t.news.desc}
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visiblePublications.map((pub) => {
            const isNews = pub.kind === 'news';
            const title = isNews
              ? language === 'en' ? pub.article.titleEn : pub.article.title
              : pub.item.title;
            const date = isNews
              ? language === 'en' ? pub.article.dateEn : pub.article.date
              : pub.item.date;
            const category = isNews
              ? language === 'en' ? pub.article.categoryEn : pub.article.category
              : pub.item.category;
            const image = isNews ? pub.article.image : pub.item.thumbnail;

            return (
              <Card
                key={isNews ? pub.article.id : pub.item.id}
                bare
                onClick={() => openPublication(pub)}
                className="overflow-hidden flex flex-col cursor-pointer group hover:border-muted transition-colors duration-150"
              >
                <div className="relative aspect-[16/10] bg-line overflow-hidden">
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <p className="text-caption text-muted flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    {date}
                    <span aria-hidden="true">·</span>
                    {category}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-ink leading-snug group-hover:text-accent transition-colors duration-150">
                    {title}
                  </h3>
                  <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                    {t.news.readMore}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </Card>
            );
          })}
        </div>

        {PUBLICATIONS.length > 3 && (
          <div className="mt-10 flex justify-center">
            <Button variant="secondary" onClick={() => setExpanded(!expanded)}>
              {expanded ? t.news.viewLess : t.news.viewAll}
            </Button>
          </div>
        )}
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
              className="relative w-full max-w-3xl bg-surface rounded-xl shadow-2xl border border-line overflow-hidden z-10 flex flex-col max-h-[90vh]"
            >
              {/* Header Image */}
              <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-ink">
                <img
                  src={selectedArticle.image}
                  alt={language === 'en' ? selectedArticle.titleEn : selectedArticle.title}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                <button
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-sm transition-colors cursor-pointer"
                  aria-label="Fermer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-5 right-5 space-y-2">
                  <span className="inline-block px-3 py-1 rounded-full text-caption font-semibold bg-accent text-on-accent">
                    {language === 'en' ? selectedArticle.categoryEn : selectedArticle.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white leading-tight">
                    {language === 'en' ? selectedArticle.titleEn : selectedArticle.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-white/80">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {language === 'en' ? selectedArticle.dateEn : selectedArticle.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {language === 'en' ? selectedArticle.readTimeEn : selectedArticle.readTime}
                    </span>
                    <span>•</span>
                    <span>{selectedArticle.author}</span>
                  </div>
                </div>
              </div>

              {/* Breadcrumbs inside modal */}
              <div className="px-6 py-2.5 bg-bg border-b border-line">
                <Breadcrumbs
                  items={[
                    { label: language === 'en' ? 'News & Publications' : 'Actualités & Publications', href: '#news' },
                    { label: language === 'en' ? selectedArticle.titleEn : selectedArticle.title, isCurrent: true },
                  ]}
                />
              </div>

              {/* Body Content */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-4 text-sm leading-relaxed text-muted">
                <div className="bg-bg p-4 rounded-xl border border-line font-medium text-ink">
                  {language === 'en' ? selectedArticle.summaryEn : selectedArticle.summary}
                </div>

                <div className="space-y-3 pt-2">
                  {(language === 'en' ? selectedArticle.contentEn : selectedArticle.content).map((paragraph, pIdx) => (
                    <p key={pIdx} className="text-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="pt-4 border-t border-line">
                  <h4 className="font-semibold text-xs text-muted mb-2">Mots-clés associés :</h4>
                  <div className="flex flex-wrap gap-2">
                    {(language === 'en' ? selectedArticle.tagsEn : selectedArticle.tags).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-xs px-2.5 py-1 rounded-md bg-bg text-muted font-medium border border-line"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Modal Actions */}
              <div className="p-4 sm:p-5 bg-bg border-t border-line flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleShare(selectedArticle)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-ink transition-colors cursor-pointer px-2.5 py-1.5 rounded-lg border border-line"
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
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-ink transition-colors cursor-pointer px-2.5 py-1.5 rounded-lg border border-line hover:bg-surface"
                    title="Télécharger l'article au format PDF"
                  >
                    <Download className="w-3.5 h-3.5 text-accent" />
                    <span>PDF</span>
                  </button>

                  <button
                    id="news-print-btn"
                    onClick={() => {
                      toast.info('Impression', 'Préparation de l’article pour impression...');
                      setTimeout(() => window.print(), 200);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-ink transition-colors cursor-pointer px-2.5 py-1.5 rounded-lg border border-line hover:bg-surface"
                    title="Imprimer l'article"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Imprimer</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {onOpenAnalysisModal && (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        setSelectedArticle(null);
                        onOpenAnalysisModal();
                      }}
                    >
                      {t.nav.requestAnalysis}
                    </Button>
                  )}
                  <Button variant="secondary" size="sm" onClick={() => setSelectedArticle(null)}>
                    {t.news.closeBtn}
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
