import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, FlaskConical, FileCheck, ArrowRight, Wheat } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onOpenAnalysisModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAnalysisModal }) => {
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
    { name: t.nav.media, href: '#medias' },
    { name: t.nav.quotes, href: '#citations' },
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
          ? 'bg-white/98 backdrop-blur-md shadow-sm py-2.5 border-b border-slate-200'
          : 'bg-white py-3 border-b border-slate-200/80'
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
            <div className="bg-emerald-950 w-10 h-10 rounded-lg flex items-center justify-center font-black text-amber-400 shadow-sm border border-emerald-900 group-hover:scale-105 transition-transform text-sm tracking-tighter">
              CRAA
            </div>

            <div className="flex flex-col">
              <span className="text-emerald-950 font-bold leading-none text-lg tracking-tight">
                C.R.A.A<span className="text-amber-400">.</span>
              </span>
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mt-0.5">
                Centre de Recherche Agro-Alimentaire
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700" aria-label="Menu Principal">
            {navLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`transition-colors py-1 ${
                  idx === 0
                    ? 'text-emerald-900 font-semibold border-b-2 border-emerald-800'
                    : 'text-slate-700 hover:text-emerald-800'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Button & Mobile Toggle */}
          <div className="flex items-center space-x-3">
            <button
              id="cta-demander-analyse"
              onClick={onOpenAnalysisModal}
              className="hidden sm:inline-flex items-center space-x-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-semibold text-xs px-5 py-2.5 rounded-lg transition-colors shadow-sm cursor-pointer"
            >
              <FlaskConical className="w-3.5 h-3.5 text-emerald-950" />
              <span>{t.nav.requestAnalysis}</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
              aria-label="Ouvrir le menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-emerald-950" /> : <Menu className="w-6 h-6 text-emerald-950" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden pt-4 pb-3 border-t border-slate-200 mt-3 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-800 hover:bg-emerald-50 hover:text-emerald-900 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-3">
              <button
                id="cta-mobile-demander-analyse"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAnalysisModal();
                }}
                className="w-full flex items-center justify-center space-x-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-semibold text-xs px-4 py-3 rounded-lg transition-colors shadow-sm"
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
