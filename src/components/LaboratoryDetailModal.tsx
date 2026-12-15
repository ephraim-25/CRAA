import React from 'react';
import { X, CheckCircle, Clock, ShieldCheck, Microscope, FlaskConical, Download, Printer } from 'lucide-react';
import { Laboratory } from '../types';
import { Breadcrumbs } from './Breadcrumbs';
import { useSeo } from '../hooks/useSeo';
import { useToast } from '../context/ToastContext';
import { generateLabFactSheetPdf } from '../utils/pdfGenerator';
import { CRAA_SITE } from '../data/site';

interface LaboratoryDetailModalProps {
  laboratory: Laboratory | null;
  onClose: () => void;
  onOpenAnalysisModal: () => void;
}

export const LaboratoryDetailModal: React.FC<LaboratoryDetailModalProps> = ({
  laboratory,
  onClose,
  onOpenAnalysisModal,
}) => {
  const { toast } = useToast();

  // Dynamic SEO meta tags for selected laboratory
  useSeo({
    title: laboratory ? `${laboratory.title} | Laboratoires CRAA Lubumbashi RDC` : undefined,
    description: laboratory ? laboratory.shortDesc : undefined,
    canonical: laboratory ? `${CRAA_SITE.url}/#lab-${laboratory.id}` : undefined,
    keywords: laboratory ? `CRAA, ${laboratory.title}, ${laboratory.badge}, laboratoire Lubumbashi, RDC, analyses agroalimentaires, ${laboratory.capabilities.slice(0, 3).join(', ')}` : undefined,
    ogImage: laboratory?.image,
  });

  if (!laboratory) return null;

  const handleDownloadFactSheet = () => {
    try {
      generateLabFactSheetPdf(laboratory);
      toast.download(
        `Fiche Technique : ${laboratory.title}`,
        'La fiche technique officielle du laboratoire a été téléchargée en PDF.'
      );
    } catch (err) {
      console.error(err);
      toast.error('Erreur', 'Impossible de générer le document PDF.');
    }
  };

  const handlePrint = () => {
    toast.info('Impression', 'Préparation de la fiche technique...');
    setTimeout(() => window.print(), 200);
  };

  const secondaryBtn =
    'px-3.5 py-2 rounded-lg border border-line text-sm font-medium text-ink hover:bg-bg transition-colors cursor-pointer inline-flex items-center gap-1.5';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-3 sm:p-6">
      <div className="bg-surface border border-line rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[92vh]">

        {/* Header with image */}
        <div className="relative h-48 sm:h-56 bg-ink overflow-hidden">
          <img
            src={laboratory.image}
            alt={`Laboratoire CRAA : ${laboratory.title}`}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors cursor-pointer"
            aria-label="Fermer la vue détaillée"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 text-white">
            <span className="inline-block px-2.5 py-0.5 rounded text-caption font-semibold bg-gold text-ink mb-1.5">
              {laboratory.badge}
            </span>
            <h3 className="text-xl sm:text-2xl font-semibold">{laboratory.title}</h3>
          </div>
        </div>

        {/* Modal Breadcrumbs Navigation */}
        <div className="px-6 py-2.5 bg-bg border-b border-line">
          <Breadcrumbs
            items={[
              { label: 'Laboratoires & Services', href: '#laboratoires' },
              { label: laboratory.title, isCurrent: true },
            ]}
          />
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 text-ink space-y-6">
          {/* Overview text */}
          <div>
            <h4 className="text-caption font-semibold text-muted mb-1">
              Description & Missions du Pôle
            </h4>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {laboratory.fullDesc}
            </p>
          </div>

          {/* Capabilities Grid */}
          <div className="space-y-2">
            <h4 className="text-caption font-semibold text-muted">
              Analyses & Paramètres Maîtrisés
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {laboratory.capabilities.map((cap, i) => (
                <div key={i} className="flex items-start gap-2 bg-bg p-2.5 rounded-lg border border-line">
                  <CheckCircle className="w-4 h-4 text-accent mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="text-sm text-ink">{cap}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Equipments & Technical Specs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-bg p-4 rounded-xl border border-line space-y-2">
              <h5 className="text-caption font-semibold text-ink flex items-center gap-1.5">
                <Microscope className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>Plateau Technique & Équipements</span>
              </h5>
              <ul className="text-sm text-muted space-y-1">
                {laboratory.equipment.map((eq, i) => (
                  <li key={i}>• {eq}</li>
                ))}
              </ul>
            </div>

            <div className="bg-bg p-4 rounded-xl border border-line space-y-2">
              <h5 className="text-caption font-semibold text-ink flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>Conformité & Normes</span>
              </h5>
              <p className="text-sm text-muted">
                <strong className="text-ink">Référentiel :</strong> {laboratory.accreditation}
              </p>
              <p className="text-sm text-muted">
                <strong className="text-ink">Responsable :</strong> {laboratory.leadResearcher}
              </p>
              <p className="flex items-center gap-1.5 text-sm font-medium text-ink mt-1">
                <Clock className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>Délai standard : {laboratory.turnaroundTime}</span>
              </p>
            </div>
          </div>

          {/* Bottom Action */}
          <div className="pt-3 border-t border-line flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                id="lab-download-pdf-btn"
                onClick={handleDownloadFactSheet}
                className={secondaryBtn}
                title="Télécharger la fiche technique au format PDF"
              >
                <Download className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>Fiche PDF</span>
              </button>

              <button
                id="lab-print-btn"
                onClick={handlePrint}
                className={secondaryBtn}
                title="Imprimer cette fiche"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Imprimer</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className={secondaryBtn}
              >
                Fermer
              </button>
              <button
                onClick={() => {
                  onClose();
                  onOpenAnalysisModal();
                }}
                className="bg-accent hover:opacity-90 text-on-accent text-sm font-semibold px-5 py-2.5 rounded-lg transition-opacity cursor-pointer inline-flex items-center gap-2"
              >
                <FlaskConical className="w-4 h-4" aria-hidden="true" />
                <span>Demander une Analyse dans ce Lab</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
