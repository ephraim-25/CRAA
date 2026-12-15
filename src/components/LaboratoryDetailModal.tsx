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

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 max-w-3xl w-full overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200">
        
        {/* Header with image */}
        <div className="relative h-48 sm:h-56 bg-slate-900 overflow-hidden">
          <img
            src={laboratory.image}
            alt={`Laboratoire CRAA : ${laboratory.title}`}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/70 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors cursor-pointer"
            aria-label="Fermer la vue détaillée"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 text-white">
            <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-amber-500 text-slate-900 mb-1.5">
              {laboratory.badge}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold">{laboratory.title}</h3>
          </div>
        </div>

        {/* Modal Breadcrumbs Navigation */}
        <div className="px-6 py-2.5 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800">
          <Breadcrumbs
            items={[
              { label: 'Laboratoires & Services', href: '#laboratoires' },
              { label: laboratory.title, isCurrent: true },
            ]}
          />
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 text-slate-800 dark:text-slate-200 space-y-6">
          {/* Overview text */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
              Description & Missions du Pôle
            </h4>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {laboratory.fullDesc}
            </p>
          </div>

          {/* Capabilities Grid */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Analyses & Paramètres Maîtrisés
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {laboratory.capabilities.map((cap, i) => (
                <div key={i} className="flex items-start space-x-2 bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700">
                  <CheckCircle className="w-4 h-4 text-emerald-700 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                  <span className="text-xs font-medium text-slate-800 dark:text-slate-200">{cap}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Equipments & Technical Specs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-emerald-50/70 dark:bg-emerald-950/40 p-4 rounded-xl border border-emerald-100 dark:border-emerald-900/60 space-y-2">
              <h5 className="text-xs font-bold text-emerald-900 dark:text-amber-300 uppercase tracking-wider flex items-center space-x-1.5">
                <Microscope className="w-4 h-4 text-emerald-700 dark:text-amber-400" />
                <span>Plateau Technique & Équipements</span>
              </h5>
              <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-1">
                {laboratory.equipment.map((eq, i) => (
                  <li key={i}>• {eq}</li>
                ))}
              </ul>
            </div>

            <div className="bg-amber-50/70 dark:bg-amber-950/30 p-4 rounded-xl border border-amber-100 dark:border-amber-900/50 space-y-2">
              <h5 className="text-xs font-bold text-amber-900 dark:text-amber-300 uppercase tracking-wider flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                <span>Conformité & Normes</span>
              </h5>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                <strong>Référentiel :</strong> {laboratory.accreditation}
              </p>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                <strong>Responsable :</strong> {laboratory.leadResearcher}
              </p>
              <div className="flex items-center space-x-1 text-xs font-bold text-emerald-900 dark:text-amber-300 mt-1">
                <Clock className="w-3.5 h-3.5" />
                <span>Délai standard : {laboratory.turnaroundTime}</span>
              </div>
            </div>
          </div>

          {/* Bottom Action */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2">
              <button
                id="lab-download-pdf-btn"
                onClick={handleDownloadFactSheet}
                className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center space-x-1.5 cursor-pointer transition-colors"
                title="Télécharger la fiche technique au format PDF"
              >
                <Download className="w-3.5 h-3.5 text-emerald-700 dark:text-amber-400" />
                <span>Fiche PDF</span>
              </button>

              <button
                id="lab-print-btn"
                onClick={handlePrint}
                className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center space-x-1.5 cursor-pointer transition-colors"
                title="Imprimer cette fiche"
              >
                <Printer className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
                <span>Imprimer</span>
              </button>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                Fermer
              </button>
              <button
                onClick={() => {
                  onClose();
                  onOpenAnalysisModal();
                }}
                className="bg-emerald-800 hover:bg-emerald-900 dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-emerald-950 text-white text-xs sm:text-sm font-semibold px-5 py-2 rounded-lg transition-colors shadow-sm inline-flex items-center space-x-2 cursor-pointer"
              >
                <FlaskConical className="w-4 h-4 text-amber-400 dark:text-emerald-950" />
                <span>Demander une Analyse dans ce Lab</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

