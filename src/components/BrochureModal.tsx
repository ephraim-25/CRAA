import React, { useState } from 'react';
import {
  Download,
  FileText,
  CheckCircle2,
  Printer
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { generateBrochurePdf } from '../utils/pdfGenerator';
import { Modal, Tabs, TabPanel, Button } from './ui';

interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAnalysisModal?: () => void;
}

type BrochureTab = 'overview' | 'labs' | 'pricing' | 'protocol';

const BROCHURE_TABS: { id: BrochureTab; label: string }[] = [
  { id: 'overview', label: '1. Présentation & Tutelle ESURSI' },
  { id: 'labs', label: '2. Nos 4 Laboratoires de Pointe' },
  { id: 'pricing', label: '3. Tarifs & Prestations' },
  { id: 'protocol', label: '4. Prélèvement & Échantillonnage' },
];

const LABS = [
  {
    badge: 'Laboratoire 1',
    title: 'Microbiologie Alimentaire',
    desc: 'Recherche de Salmonella, Listeria, E. coli, coliformes fécaux, staphylocoques et validation DLC/DLUO.',
  },
  {
    badge: 'Laboratoire 2',
    title: 'Physico-Chimie & Minéraux',
    desc: "Spectrométrie d'absorption atomique pour métaux lourds (Pb, Cd, As), dosage HPLC mycotoxines et profil nutritionnel.",
  },
  {
    badge: 'Pôle 3',
    title: 'Technologie & Formulation R&D',
    desc: 'Farines composées, panification pilote, farines infantiles fortifiées et séchoirs solaires hybrides.',
  },
  {
    badge: 'Département 4',
    title: 'Certification & Audit Qualité',
    desc: 'Audit HACCP sur site, étiquetage nutritionnel conforme aux normes RDC et formation des techniciens.',
  },
];

export const BrochureModal: React.FC<BrochureModalProps> = ({
  isOpen,
  onClose,
  onOpenAnalysisModal,
}) => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<BrochureTab>('overview');
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadPDF = () => {
    setIsDownloading(true);

    try {
      setTimeout(() => {
        generateBrochurePdf();
        setIsDownloading(false);
        setDownloadSuccess(true);

        toast.download(
          language === 'en' ? 'Official CRAA Brochure (PDF)' : 'Brochure Officielle CRAA (PDF)',
          language === 'en'
            ? 'The 2026 Institutional Service Guide PDF has been generated and downloaded successfully.'
            : 'Le guide officiel des services et tarifs 2026 a été téléchargé avec succès au format PDF.'
        );

        setTimeout(() => setDownloadSuccess(false), 4000);
      }, 600);
    } catch (err) {
      console.error('PDF generation error:', err);
      setIsDownloading(false);
      toast.error(
        language === 'en' ? 'Download Error' : 'Erreur de téléchargement',
        language === 'en' ? 'Unable to generate PDF document.' : 'Impossible de générer le document PDF.'
      );
    }
  };

  const handlePrint = () => {
    toast.info(
      language === 'en' ? 'Preparing Print Layout' : 'Impression en cours',
      language === 'en' ? 'Formatting document for official print layout...' : 'Mise en page optimisée pour document officiel...'
    );
    setTimeout(() => {
      window.print();
    }, 200);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t.brochure.modalTitle}
      maxWidth="max-w-4xl"
    >
      <div className="flex flex-col">
        {/* Summary strip */}
        <div className="px-6 pt-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">{t.brochure.title}</p>
              <p className="mt-1 text-sm text-muted leading-relaxed">{t.brochure.summary}</p>
              <p className="mt-2 text-caption text-muted">
                {t.brochure.pages} · {t.brochure.size} · {t.brochure.format}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs
          items={BROCHURE_TABS}
          activeId={activeTab}
          onChange={(id) => setActiveTab(id as BrochureTab)}
          ariaLabel={t.brochure.modalTitle}
          className="mt-5 px-6"
        />

        {/* Tab content */}
        <div className="p-6 text-sm text-muted space-y-4">
          {activeTab === 'overview' && (
            <TabPanel id="overview" tabId={activeTab} className="space-y-4">
              <div className="bg-bg p-4 rounded-xl border border-line">
                <h4 className="font-semibold text-ink text-base mb-1">
                  Établissement Public de Recherche Scientifique
                </h4>
                <p className="text-sm leading-relaxed">
                  Le Centre de Recherche en Agro-Alimentaire (CRAA) est placé sous la tutelle directe du <strong>Ministère de l'ESURSI</strong> (Enseignement Supérieur, Universitaire, Recherche Scientifique et Innovation) de la République Démocratique du Congo.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl border border-line bg-bg">
                  <h5 className="font-semibold text-xs text-ink mb-2">Missions Clés</h5>
                  <ul className="text-sm space-y-1.5">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-accent shrink-0" /> Contrôle sanitaire microbiologique et chimique</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-accent shrink-0" /> Certification pour l'OCC et l'exportation SADC</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-accent shrink-0" /> R&D farines panifiables locales (Manioc HQCF, Maïs, Soja)</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-line bg-bg">
                  <h5 className="font-semibold text-xs text-ink mb-2">Gouvernance & Siège</h5>
                  <p className="text-sm">
                    <strong className="text-ink">Direction Générale :</strong> Prof. Olivier BOMOLO<br />
                    <strong className="text-ink">Siège :</strong> Lubumbashi, Province du Haut-Katanga<br />
                    <strong className="text-ink">Accréditation :</strong> Démarche en cours (ISO 17025 / OCC)
                  </p>
                </div>
              </div>
            </TabPanel>
          )}

          {activeTab === 'labs' && (
            <TabPanel id="labs" tabId={activeTab}>
              <div className="grid sm:grid-cols-2 gap-3">
                {LABS.map((lab) => (
                  <div key={lab.badge} className="p-4 rounded-xl border border-line bg-bg">
                    <span className="inline-block px-2 py-0.5 rounded text-caption font-semibold bg-accent/10 text-accent mb-1.5">
                      {lab.badge}
                    </span>
                    <h5 className="font-semibold text-sm text-ink">{lab.title}</h5>
                    <p className="text-sm text-muted mt-1">{lab.desc}</p>
                  </div>
                ))}
              </div>
            </TabPanel>
          )}

          {activeTab === 'pricing' && (
            <TabPanel id="pricing" tabId={activeTab} className="space-y-3">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="border-b border-line text-ink font-semibold">
                      <th className="p-2.5">Pack d'Analyse</th>
                      <th className="p-2.5">Paramètres Inclus</th>
                      <th className="p-2.5">Tarif Indicatif</th>
                      <th className="p-2.5">Délai</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    <tr>
                      <td className="p-2.5 font-semibold text-ink">Pack Microbiologie Essentiel</td>
                      <td className="p-2.5">Salmonelles, E. coli, Coliformes totaux, Staphylocoques</td>
                      <td className="p-2.5 font-semibold text-ink">À partir de 45 USD</td>
                      <td className="p-2.5">3-5 j ouvrés</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-semibold text-ink">Pack Physico-Chimie Nutritionnel</td>
                      <td className="p-2.5">Protéines, Lipides, Humidité, Cendres, Glucides, Énergie</td>
                      <td className="p-2.5 font-semibold text-ink">À partir de 80 USD</td>
                      <td className="p-2.5">5-7 j ouvrés</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-semibold text-ink">Pack Homologation Complète OCC</td>
                      <td className="p-2.5">Microbiologie + Physico-Chimie + Mycotoxines + Métaux lourds</td>
                      <td className="p-2.5 font-semibold text-ink">À partir de 150 USD</td>
                      <td className="p-2.5">7 j ouvrés</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-caption text-muted">
                * Tarifs préférentiels accordés aux coopératives agricoles, chercheurs universitaires et étudiants sur présentation d'une attestation.
              </p>
            </TabPanel>
          )}

          {activeTab === 'protocol' && (
            <TabPanel id="protocol" tabId={activeTab} className="space-y-3">
              <div className="p-4 rounded-xl border border-line bg-bg text-sm">
                <h5 className="font-semibold text-ink mb-1">Directives de Dépôt d'Échantillons</h5>
                <p>
                  Pour garantir l'exactitude des résultats, tout échantillon doit être acheminé dans un conditionnement stérile, scellé et étiqueté (nom du produit, numéro de lot, date de fabrication, conditions de stockage requises).
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div className="p-4 border border-line rounded-xl bg-bg">
                  <strong className="block text-ink font-semibold mb-1">Produits Solides / Farines / Céréales</strong>
                  <span>Quantité minimale : 500g dans sachet hermétique stérile.</span>
                </div>
                <div className="p-4 border border-line rounded-xl bg-bg">
                  <strong className="block text-ink font-semibold mb-1">Boissons / Huiles / Eaux de boisson</strong>
                  <span>Volume minimal : 1 000 mL en flacon hermétique étanche.</span>
                </div>
              </div>
            </TabPanel>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 border-t border-line bg-bg flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-caption text-muted flex items-center gap-1.5">
            {downloadSuccess ? t.brochure.successMsg : `${t.brochure.pages} · ${t.brochure.size}`}
          </p>
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <Button
              id="brochure-print-btn"
              variant="secondary"
              size="sm"
              onClick={handlePrint}
              icon={<Printer className="w-4 h-4" />}
              iconPosition="start"
            >
              Imprimer
            </Button>
            {onOpenAnalysisModal && (
              <Button variant="secondary" size="sm" onClick={() => { onClose(); onOpenAnalysisModal(); }}>
                {t.nav.requestAnalysis}
              </Button>
            )}
            <Button
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              icon={isDownloading ? undefined : <Download className="w-4 h-4" />}
              iconPosition="start"
            >
              {isDownloading ? 'Téléchargement en cours...' : t.brochure.downloadBtn}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
