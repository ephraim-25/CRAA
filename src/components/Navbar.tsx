import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, FlaskConical, FileCheck, ArrowRight, Wheat, Newspaper, FileText } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onOpenAnalysisModal: () => void;
  onOpenBrochureModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAnalysisModal, onOpenBrochureModal }) => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: '#accueil' },
    { name: t.nav.about, href: '#mot-dg' },
    { name: t.nav.labs, href: '#laboratoires' },
    { name: t.nav.research, href: '#recherche' },
    { name: t.nav.news, href: '#news' },
    { name: t.nav.media, href: '#medias' },
    { name: 'Partenaires', href: '#partenaires' },
    { name: t.nav.social, href: '#flux-social' },
    { name: t.nav.contact, href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-sm py-2.5 border-b border-slate-200 dark:border-slate-800'
          : 'bg-white dark:bg-slate-900 py-3 border-b border-slate-200/80 dark:border-slate-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12 sm:h-14">
          {/* Brand Logo & Tagline */}
          <a
            href="#accueil"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="CRAA Accueil"
          >
            {/* Emblem Badge matching theme */}
            <div className="bg-emerald-950 dark:bg-emerald-900 w-10 h-10 rounded-xl flex items-center justify-center font-black text-amber-400 shadow-sm border border-emerald-900 dark:border-emerald-700 group-hover:scale-105 transition-transform text-sm tracking-tighter">
              CRAA
            </div>

            <div className="flex flex-col">
              <span className="text-emerald-950 dark:text-white font-bold leading-none text-lg tracking-tight">
                C.R.A.A<span className="text-amber-400">.</span>
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold mt-0.5">
                Centre de Recherche Agro-Alimentaire
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-xs xl:text-sm font-medium text-slate-700 dark:text-slate-300" aria-label="Menu Principal">
            {navLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`transition-colors py-1 hover:text-emerald-900 dark:hover:text-amber-400 ${
                  idx === 0
                    ? 'text-emerald-950 dark:text-amber-400 font-bold border-b-2 border-emerald-900 dark:border-amber-400'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Buttons & Mobile Toggle */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {onOpenBrochureModal && (
              <button
                onClick={onOpenBrochureModal}
                title={t.nav.downloadBrochure}
                className="hidden xl:inline-flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-emerald-900 dark:text-amber-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900 border border-emerald-200 dark:border-emerald-800 transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{t.nav.downloadBrochure}</span>
              </button>
            )}

            <button
              id="cta-demander-analyse"
              onClick={onOpenAnalysisModal}
              className="hidden sm:inline-flex items-center space-x-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs px-4 sm:px-5 py-2.5 rounded-xl transition-all shadow-sm hover:shadow-md cursor-pointer"
            >
              <FlaskConical className="w-3.5 h-3.5 text-emerald-950" />
              <span>{t.nav.requestAnalysis}</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none transition-colors"
              aria-label="Ouvrir le menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-emerald-950 dark:text-amber-400" /> : <Menu className="w-6 h-6 text-emerald-950 dark:text-white" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden pt-4 pb-4 border-t border-slate-200 dark:border-slate-800 mt-3 space-y-1.5 bg-white dark:bg-slate-900 rounded-b-2xl shadow-lg">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-slate-800 hover:text-emerald-950 dark:hover:text-amber-400 transition-colors"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-3 px-2 space-y-2">
              {onOpenBrochureModal && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBrochureModal();
                  }}
                  className="w-full flex items-center justify-center space-x-2 bg-emerald-50 dark:bg-slate-800 text-emerald-950 dark:text-amber-300 font-bold text-xs px-4 py-3 rounded-xl border border-emerald-200 dark:border-slate-700 transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>{t.nav.downloadBrochure}</span>
                </button>
              )}

              <button
                id="cta-mobile-demander-analyse"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAnalysisModal();
                }}
                className="w-full flex items-center justify-center space-x-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs px-4 py-3 rounded-xl transition-colors shadow-sm cursor-pointer"
              >
                <FlaskConical className="w-4 h-4 text-emerald-950" />
                <span>{t.nav.requestAnalysis}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

