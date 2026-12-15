import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CRAA_SITE } from '../data/site';

interface FooterProps {
  onOpenAnalysisModal: () => void;
  onOpenBrochureModal?: () => void;
  onOpenSitemapModal?: () => void;
}

/**
 * Footer — 3 columns: identity, links, unique contacts.
 * Brochure is a plain link; no banner, no newsletter (§4.9).
 */
export const Footer: React.FC<FooterProps> = ({
  onOpenAnalysisModal,
  onOpenBrochureModal,
  onOpenSitemapModal,
}) => {
  const { t, language } = useLanguage();

  const sectionLinks = [
    { label: t.nav.about, href: '#mot-dg' },
    { label: t.nav.labs, href: '#laboratoires' },
    { label: t.nav.research, href: '#recherche' },
    { label: t.nav.news, href: '#news' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <footer id="contact" className="bg-surface border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Col 1 — identity */}
          <div className="space-y-4">
            <span className="text-xl font-semibold tracking-tight text-ink">
              CRAA<span className="text-gold">.</span>
            </span>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              {t.footer.aboutDesc}
            </p>
            <p className="text-caption text-muted">{t.footer.tutelage}</p>
          </div>

          {/* Col 2 — links */}
          <nav aria-label="Liens de pied de page">
            <h3 className="text-sm font-semibold text-ink mb-4">{t.footer.linksTitle}</h3>
            <ul className="space-y-2.5">
              {sectionLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted hover:text-ink transition-colors duration-150 inline-flex items-center gap-1"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  onClick={onOpenAnalysisModal}
                  className="text-sm text-accent font-medium hover:underline cursor-pointer"
                >
                  {t.nav.requestAnalysis}
                </button>
              </li>
              {onOpenBrochureModal && (
                <li>
                  <button
                    onClick={onOpenBrochureModal}
                    className="text-sm text-muted hover:text-ink transition-colors duration-150 cursor-pointer"
                  >
                    {t.nav.downloadBrochure}
                  </button>
                </li>
              )}
            </ul>
          </nav>

          {/* Col 3 — unique contacts */}
          <div>
            <h3 className="text-sm font-semibold text-ink mb-4">{t.footer.contactTitle}</h3>
            <ul className="space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-muted" aria-hidden="true" />
                <span>{CRAA_SITE.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-muted" aria-hidden="true" />
                <span>{CRAA_SITE.kinshasaOffice}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0 text-muted" aria-hidden="true" />
                <a href={`tel:${CRAA_SITE.phone.replace(/\s/g, '')}`} className="hover:text-ink transition-colors duration-150">
                  {CRAA_SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 shrink-0 text-muted" aria-hidden="true" />
                <a href={`mailto:${CRAA_SITE.email}`} className="hover:text-ink transition-colors duration-150">
                  {CRAA_SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-caption text-muted">
          <span>© 2026 CRAA RDC — {t.footer.copyright}</span>
          <div className="flex items-center gap-4">
            {onOpenSitemapModal && (
              <button
                onClick={onOpenSitemapModal}
                className="hover:text-ink transition-colors duration-150 cursor-pointer underline underline-offset-2"
              >
                {language === 'en' ? 'Sitemap' : 'Plan du site'}
              </button>
            )}
            <span>{t.footer.rights}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
