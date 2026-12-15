import React, { useState } from 'react';
import {
  X,
  ExternalLink,
  Download,
  Copy,
  Check,
  Search,
  Layers,
  Sparkles,
  Compass,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getDynamicSitemapEntries, generateDynamicSitemapXml } from '../utils/sitemapGenerator';
import { CRAA_SITE } from '../data/site';

interface DynamicSitemapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DynamicSitemapModal: React.FC<DynamicSitemapModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<'visual' | 'xml'>('visual');

  if (!isOpen) return null;

  const entries = getDynamicSitemapEntries();
  const xmlString = generateDynamicSitemapXml();

  const categories = ['all', ...Array.from(new Set(entries.map((e) => e.category)))];

  const filteredEntries = entries.filter((entry) => {
    if (activeCategory !== 'all' && entry.category !== activeCategory) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return entry.title.toLowerCase().includes(q) || entry.url.toLowerCase().includes(q) || entry.category.toLowerCase().includes(q);
  });

  const handleCopyXml = () => {
    navigator.clipboard.writeText(xmlString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadXml = () => {
    const blob = new Blob([xmlString], { type: 'application/xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sitemap.xml';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-slate-800/50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-amber-400 flex items-center justify-center border border-emerald-200 dark:border-emerald-800">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  {language === 'en' ? 'Live Dynamic XML Sitemap' : 'Plan du Site & Sitemap XML Dynamique'}
                </h3>
                <span className="bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                  {entries.length} URLs Indexées
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'en'
                  ? 'Auto-generated crawling index conforming to Google & Bing sitemap standards'
                  : 'Index de navigation et d\'indexation généré en temps réel pour moteurs de recherche'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Fermer le plan du site"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action & Filter Bar */}
        <div className="p-4 bg-slate-50/50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Mode Switcher */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('visual')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center space-x-1.5 ${
                viewMode === 'visual'
                  ? 'bg-emerald-900 dark:bg-amber-400 text-white dark:text-emerald-950 shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{language === 'en' ? 'Interactive Index' : 'Index Interactif'}</span>
            </button>
            <button
              onClick={() => setViewMode('xml')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center space-x-1.5 ${
                viewMode === 'xml'
                  ? 'bg-emerald-900 dark:bg-amber-400 text-white dark:text-emerald-950 shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              <span className="font-mono font-bold text-[10px]">XML</span>
              <span>{language === 'en' ? 'Raw Schema Code' : 'Code XML Brut'}</span>
            </button>
          </div>

          {/* Search & Download Buttons */}
          <div className="flex items-center space-x-2">
            {viewMode === 'visual' ? (
              <div className="relative flex-1 sm:w-56">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder={language === 'en' ? 'Search URL, lab...' : 'Rechercher une section...'}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-600"
                />
              </div>
            ) : null}

            <button
              onClick={handleCopyXml}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 flex items-center space-x-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copié !' : 'Copier XML'}</span>
            </button>

            <button
              onClick={handleDownloadXml}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-800 dark:bg-amber-400 hover:bg-emerald-900 dark:hover:bg-amber-300 text-white dark:text-emerald-950 flex items-center space-x-1.5 shadow-xs transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Sitemap.xml</span>
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {viewMode === 'visual' ? (
            <div className="space-y-4">
              {/* Category pills */}
              <div className="flex flex-wrap gap-1.5 pb-2 border-b border-slate-100 dark:border-slate-800">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-xs px-2.5 py-1 rounded-md font-medium transition-colors ${
                      activeCategory === cat
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-amber-400 font-semibold'
                        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {cat === 'all' ? (language === 'en' ? 'All' : 'Toutes') : cat}
                  </button>
                ))}
              </div>

              {/* Table / List of dynamic URLs */}
              <div className="space-y-2">
                {filteredEntries.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-emerald-600 dark:hover:border-amber-400 bg-slate-50/50 dark:bg-slate-800/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </span>
                        <span className="text-[10px] font-medium bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-1.5 py-0.2 rounded">
                          {item.category}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 text-[11px] text-emerald-700 dark:text-amber-400 font-mono break-all">
                        <span>{item.url}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 text-[11px] text-slate-500 dark:text-slate-400 shrink-0 self-end sm:self-center">
                      <span className="font-mono bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                        Priorité: {item.priority.toFixed(2)}
                      </span>
                      <span className="capitalize">{item.changeFreq}</span>
                      <a
                        href={item.url.replace(CRAA_SITE.url, '')}
                        onClick={onClose}
                        className="p-1 rounded-md text-slate-400 hover:text-emerald-700 dark:hover:text-amber-400 transition-colors"
                        title="Visiter"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <pre className="p-4 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto border border-slate-800 leading-relaxed select-all">
              {xmlString}
            </pre>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Moteur d’exploration prêt pour Googlebot, Bingbot & IndexNow</span>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-white transition-colors"
          >
            {language === 'en' ? 'Close' : 'Fermer'}
          </button>
        </div>

      </div>
    </div>
  );
};
