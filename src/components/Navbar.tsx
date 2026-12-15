import React, { useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { Button } from './ui';

interface NavbarProps {
  onOpenAnalysisModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAnalysisModal }) => {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: t.nav.about, href: '#mot-dg' },
    { name: t.nav.labs, href: '#laboratoires' },
    { name: t.nav.research, href: '#recherche' },
    { name: t.nav.news, href: '#news' },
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
    <header className="sticky top-0 z-40 h-16 bg-surface/90 backdrop-blur border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full gap-4">
          {/* Brand */}
          <a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#accueil');
            }}
            className="flex items-baseline gap-2 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 rounded"
            aria-label="CRAA — retour à l'accueil"
          >
            <span className="text-xl font-semibold tracking-tight text-ink">
              CRAA<span className="text-gold">.</span>
            </span>
            <span className="hidden xl:inline text-caption text-muted font-medium">
              {language === 'en'
                ? 'Food & Agricultural Research Center'
                : 'Centre de Recherche en Agro-Alimentaire'}
            </span>
          </a>

          {/* Desktop nav — single line from lg (1024px) up */}
          <nav
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-muted"
            aria-label="Menu principal"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="hover:text-ink transition-colors duration-150 py-2"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Controls: language, theme, CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              className="hidden sm:flex items-center rounded-lg border border-line text-caption font-semibold overflow-hidden"
              role="group"
              aria-label="Langue / Language"
            >
              {(['fr', 'en'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  aria-pressed={language === lang}
                  className={`px-2.5 h-11 transition-colors duration-150 cursor-pointer ${
                    language === lang
                      ? 'bg-accent text-on-accent'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? language === 'en' ? 'Switch to light mode' : 'Passer en mode clair'
                  : language === 'en' ? 'Switch to dark mode' : 'Passer en mode sombre'
              }
              className="hidden sm:flex items-center justify-center w-11 h-11 rounded-lg text-muted hover:text-ink hover:bg-bg transition-colors duration-150 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Button
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={onOpenAnalysisModal}
            >
              {t.nav.requestAnalysis}
            </Button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen
                ? (language === 'en' ? 'Close menu' : 'Fermer le menu')
                : (language === 'en' ? 'Open menu' : 'Ouvrir le menu')}
              className="lg:hidden flex items-center justify-center w-11 h-11 rounded-lg text-ink hover:bg-bg transition-colors duration-150 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-line bg-surface px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="block px-3 py-3 rounded-lg text-sm font-medium text-ink hover:bg-bg transition-colors duration-150"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-2 pt-3 border-t border-line mt-2">
            <div className="flex items-center rounded-lg border border-line text-caption font-semibold overflow-hidden">
              {(['fr', 'en'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  aria-pressed={language === lang}
                  className={`px-3 h-11 transition-colors duration-150 cursor-pointer ${
                    language === lang
                      ? 'bg-accent text-on-accent'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
              className="flex items-center justify-center w-11 h-11 rounded-lg border border-line text-ink hover:bg-bg transition-colors duration-150 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Button
              variant="primary"
              size="sm"
              className="flex-1"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAnalysisModal();
              }}
            >
              {t.nav.requestAnalysis}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
