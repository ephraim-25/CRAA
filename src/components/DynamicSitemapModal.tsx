import React, { useState } from 'react';
import {
  ExternalLink,
  Download,
  Copy,
  Check,
  Search,
  Layers,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getDynamicSitemapEntries, generateDynamicSitemapXml } from '../utils/sitemapGenerator';
import { CRAA_SITE } from '../data/site';
import { Modal, fieldInputClass, Button } from './ui';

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
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={language === 'en' ? 'Live Dynamic XML Sitemap' : 'Plan du Site & Sitemap XML Dynamique'}
      maxWidth="max-w-4xl"
    >
      <div className="flex flex-col">
        {/* Toolbar */}
        <div className="px-6 py-4 border-b border-line bg-bg flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('visual')}
              className={`px-3 h-9 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'visual'
                  ? 'bg-accent text-on-accent'
                  : 'bg-surface text-muted border border-line hover:text-ink'
              }`}
            >
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>{language === 'en' ? 'Interactive Index' : 'Index Interactif'}</span>
            </button>
            <button
              onClick={() => setViewMode('xml')}
              className={`px-3 h-9 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'xml'
                  ? 'bg-accent text-on-accent'
                  : 'bg-surface text-muted border border-line hover:text-ink'
              }`}
            >
              <span className="font-mono font-bold text-xs">XML</span>
              <span>{language === 'en' ? 'Raw Schema' : 'Code XML'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {viewMode === 'visual' && (
              <div className="relative flex-1 sm:w-56">
                <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  type="text"
                  placeholder={language === 'en' ? 'Search URL, lab...' : 'Rechercher une section...'}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className={`${fieldInputClass()} pl-9 h-9 text-sm`}
                />
              </div>
            )}

            <Button variant="secondary" size="sm" onClick={handleCopyXml} icon={copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} iconPosition="start">
              {copied ? 'Copié !' : 'Copier XML'}
            </Button>

            <Button size="sm" onClick={handleDownloadXml} icon={<Download className="w-4 h-4" />} iconPosition="start">
              Sitemap.xml
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {viewMode === 'visual' ? (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-1.5 pb-3 border-b border-line">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-sm px-3 h-8 rounded-md font-medium transition-colors cursor-pointer ${
                      activeCategory === cat
                        ? 'bg-accent/10 text-accent font-semibold'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    {cat === 'all' ? (language === 'en' ? 'All' : 'Toutes') : cat}
                  </button>
                ))}
              </div>

              <ul className="space-y-2">
                {filteredEntries.map((item, idx) => (
                  <li
                    key={idx}
                    className="p-3 rounded-xl border border-line bg-bg flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-semibold text-ink">{item.title}</span>
                        <span className="text-caption font-medium bg-surface text-muted px-1.5 py-0.5 rounded border border-line">
                          {item.category}
                        </span>
                      </div>
                      <span className="text-caption text-accent font-mono break-all">{item.url}</span>
                    </div>

                    <div className="flex items-center gap-3 text-caption text-muted shrink-0">
                      <span className="font-mono bg-surface px-2 py-0.5 rounded border border-line">
                        {item.priority.toFixed(2)}
                      </span>
                      <span className="capitalize">{item.changeFreq}</span>
                      <a
                        href={item.url.replace(CRAA_SITE.url, '')}
                        onClick={onClose}
                        className="p-1.5 rounded-md text-muted hover:text-accent transition-colors"
                        title="Visiter"
                        aria-label={`Visiter ${item.title}`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>

              {filteredEntries.length === 0 && (
                <p className="text-sm text-muted text-center py-8">
                  {language === 'en' ? 'No URL matches your search.' : 'Aucune URL ne correspond à votre recherche.'}
                </p>
              )}
            </div>
          ) : (
            <pre className="p-4 rounded-xl bg-ink text-green-300 font-mono text-xs overflow-x-auto leading-relaxed select-all">
              {xmlString}
            </pre>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-line bg-bg flex items-center justify-between text-caption text-muted">
          <span>{entries.length} URLs indexées</span>
          <Button variant="secondary" size="sm" onClick={onClose}>
            {language === 'en' ? 'Close' : 'Fermer'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
