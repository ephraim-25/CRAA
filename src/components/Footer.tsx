import React, { useState } from 'react';
import { Wheat, MapPin, Mail, Phone, ArrowRight, ExternalLink, Shield, CheckCircle2, AlertCircle, Loader2, FileDown, Download, FileText, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onOpenAnalysisModal: () => void;
  onOpenBrochureModal?: () => void;
  onOpenSitemapModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAnalysisModal, onOpenBrochureModal, onOpenSitemapModal }) => {
  const { t } = useLanguage();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [isQuickDownloading, setIsQuickDownloading] = useState(false);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  };

  const handleQuickDownloadPDF = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onOpenBrochureModal) {
      onOpenBrochureModal();
      return;
    }
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) {
      setStatus('error');
      setErrorMessage(t.footer.newsletterError);
      return;
    }

    if (!validateEmail(newsletterEmail)) {
      setStatus('error');
      setErrorMessage(t.footer.newsletterError);
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    // Simulate reliable API call
    setTimeout(() => {
      setStatus('success');
      setNewsletterEmail('');
      setTimeout(() => {
        setStatus('idle');
      }, 5000);
    }, 600);
  };

  return (
    <motion.footer
      id="contact"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="bg-[#0b2b22] dark:bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-emerald-900 dark:border-slate-800 relative transition-colors duration-300"
    >
      {/* Decorative Gold Top Accent Bar */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-500 via-emerald-600 to-amber-400" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Quick Brochure Download Banner Card */}
        <div className="mb-12 bg-gradient-to-r from-emerald-900/90 to-emerald-950/90 dark:from-slate-900 dark:to-slate-900/90 rounded-2xl p-6 sm:p-7 border border-amber-400/30 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center flex-shrink-0 shadow-md">
              <FileDown className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center space-x-1.5 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.footer.brochureCtaTitle}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                {t.brochure.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                {t.footer.brochureCtaDesc}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <button
              id="footer-quick-brochure-download"
              onClick={handleQuickDownloadPDF}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all shadow-md hover:shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>{t.footer.brochureCtaBtn}</span>
            </button>
          </div>
        </div>

        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-emerald-900/80 dark:border-slate-800">
          
          {/* Col 1: About CRAA (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-900 text-amber-400 flex items-center justify-center border border-amber-500/40 shadow-sm">
                <Wheat className="w-6 h-6" />
              </div>
              <div>
                <span className="font-extrabold text-2xl tracking-tight text-white">
                  CRAA<span className="text-amber-400">.</span>
                </span>
                <span className="block text-[10px] font-bold text-amber-300 uppercase tracking-widest">
                  République Démocratique du Congo
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t.footer.aboutDesc}
            </p>

            <div className="pt-2 flex items-center space-x-2 text-xs text-emerald-200">
              <Shield className="w-4 h-4 text-amber-400" />
              <span>{t.footer.tutelage}</span>
            </div>
          </div>

          {/* Col 2: Tutelles Ministérielles & Liens Utiles (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-emerald-800 dark:border-slate-800 pb-2">
              {t.footer.partnersTitle}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://esursi.gouv.cd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-300 transition-colors flex items-center justify-between group"
                >
                  <span>Ministère de l'ESURSI (Enseignement Supérieur, Universitaire, Recherche Scientifique & Innovation)</span>
                  <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 text-amber-400 flex-shrink-0 ml-1" />
                </a>
              </li>
              <li>
                <a
                  href="https://industrie.gouv.cd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-300 transition-colors flex items-center justify-between group"
                >
                  <span>Ministère de l'Industrie (RDC)</span>
                  <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 text-amber-400 flex-shrink-0 ml-1" />
                </a>
              </li>
              <li>
                <a
                  href="https://occ.cd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-300 transition-colors flex items-center justify-between group"
                >
                  <span>Office Congolais de Contrôle (OCC)</span>
                  <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 text-amber-400 flex-shrink-0 ml-1" />
                </a>
              </li>
              <li>
                <a
                  href="https://unilu.ac.cd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-300 transition-colors flex items-center justify-between group"
                >
                  <span>Université de Lubumbashi (UNILU)</span>
                  <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 text-amber-400 flex-shrink-0 ml-1" />
                </a>
              </li>
              <li>
                <a
                  href="https://fpi-rdc.cd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-300 transition-colors flex items-center justify-between group"
                >
                  <span>Fonds de Promotion de l'Industrie (FPI)</span>
                  <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 text-amber-400 flex-shrink-0 ml-1" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Services & Laboratoires (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-emerald-800 dark:border-slate-800 pb-2">
              {t.footer.labsTitle}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#laboratoires" className="hover:text-amber-300 transition-colors">
                  Microbiologie Alimentaire
                </a>
              </li>
              <li>
                <a href="#laboratoires" className="hover:text-amber-300 transition-colors">
                  Physico-Chimie & Minéraux
                </a>
              </li>
              <li>
                <a href="#recherche" className="hover:text-amber-300 transition-colors">
                  Farine de Manioc (HQCF)
                </a>
              </li>
              <li>
                <a href="#news" className="hover:text-amber-300 transition-colors">
                  {t.nav.news} & R&D
                </a>
              </li>
              <li>
                <a href="#laboratoires" className="hover:text-amber-300 transition-colors">
                  Audit HACCP & BPH
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenAnalysisModal}
                  className="text-amber-400 font-bold hover:underline mt-1 text-left cursor-pointer"
                >
                  {t.nav.requestAnalysis} →
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contacts du Siège (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-emerald-800 dark:border-slate-800 pb-2">
              {t.footer.contactTitle}
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Siège Principal (Lubumbashi) :</strong>
                  <span>Avenue du CRAA, Lubumbashi, Haut-Katanga, RD Congo</span>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Antenne de Kinshasa :</strong>
                  <span>Gombe, Kinshasa, RD Congo</span>
                </div>
              </div>

              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>+243 (0) 997 000 000 / +243 (0) 812 345 678</span>
              </div>

              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <a href="mailto:contact@craa-rdc.org" className="hover:underline text-amber-300">
                  contact@craa-rdc.org / direction@craa-rdc.org
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Newsletter Section */}
        <div className="py-10 border-b border-emerald-900/80 dark:border-slate-800">
          <div className="bg-emerald-950/80 dark:bg-slate-900/80 rounded-2xl border border-emerald-800/80 dark:border-slate-800 p-6 sm:p-8 backdrop-blur-sm max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
                  Veille & Publications CRAA
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {t.footer.newsletterTitle}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {t.footer.newsletterDesc}
                </p>
              </div>

              <div className="md:col-span-7">
                <form onSubmit={handleNewsletter} className="space-y-2">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-1">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        value={newsletterEmail}
                        onChange={(e) => {
                          setNewsletterEmail(e.target.value);
                          if (status === 'error') setStatus('idle');
                        }}
                        placeholder={t.footer.newsletterPlaceholder}
                        className={`w-full text-xs sm:text-sm pl-9 pr-3 py-3 rounded-xl bg-emerald-900/50 dark:bg-slate-800/60 border text-white placeholder-slate-400 focus:outline-none transition-all ${
                          status === 'error'
                            ? 'border-red-400 focus:border-red-400 ring-2 ring-red-400/20'
                            : 'border-emerald-700/60 dark:border-slate-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20'
                        }`}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="bg-amber-400 hover:bg-amber-300 text-emerald-950 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-md flex items-center justify-center space-x-2 flex-shrink-0 cursor-pointer disabled:opacity-75"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-emerald-950" />
                          <span>Validation...</span>
                        </>
                      ) : (
                        <>
                          <span>{t.footer.newsletterBtn}</span>
                          <ArrowRight className="w-4 h-4 text-emerald-950" />
                        </>
                      )}
                    </button>
                  </div>

                  {status === 'error' && (
                    <div className="text-xs text-red-300 flex items-center space-x-1.5 pt-1">
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 text-red-400" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {status === 'success' && (
                    <div className="text-xs text-amber-300 bg-emerald-900/90 border border-amber-400/30 p-2.5 rounded-lg flex items-center space-x-2 pt-1 animate-in fade-in">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                      <span>{t.footer.newsletterSuccess}</span>
                    </div>
                  )}

                  <p className="text-[11px] text-slate-400 pt-0.5">
                    {t.footer.newsletterConsent}
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Mentions */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-300/80 gap-3 border-t border-emerald-900/60 dark:border-slate-800 font-medium">
          <div className="text-center md:text-left">
            <span>© 2026 CRAA RDC — Centre de Recherche en Agro-Alimentaire</span>
            <span className="hidden sm:inline mx-2 text-emerald-600">|</span>
            <span className="text-amber-300 font-semibold block sm:inline mt-1 sm:mt-0">
              Établissement Scientifique sous tutelle du Ministère de l'ESURSI
            </span>
          </div>
          <div className="flex items-center gap-4 text-slate-400 text-[11px] text-center md:text-right">
            {onOpenSitemapModal && (
              <button
                id="footer-open-sitemap-btn"
                onClick={onOpenSitemapModal}
                className="hover:text-amber-300 transition-colors flex items-center gap-1.5 cursor-pointer underline underline-offset-2"
              >
                <span>Plan du site (sitemap.xml)</span>
              </button>
            )}
            <span>•</span>
            <span>République Démocratique du Congo</span>
          </div>
        </div>

      </div>
    </motion.footer>
  );
};

