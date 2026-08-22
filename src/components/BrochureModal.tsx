import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Download,
  FileText,
  CheckCircle2,
  Building,
  Microscope,
  ShieldCheck,
  Award,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  Sparkles,
  Printer
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAnalysisModal?: () => void;
}

export const BrochureModal: React.FC<BrochureModalProps> = ({
  isOpen,
  onClose,
  onOpenAnalysisModal,
}) => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'overview' | 'labs' | 'pricing' | 'protocol'>('overview');
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const handleDownloadPDF = () => {
    setIsDownloading(true);

    // Build institutional brochure summary text as a downloadable structured PDF / text blob
    const brochureContent = `
================================================================================
                    RÉPUBLIQUE DÉMOCRATIQUE DU CONGO
                      MINISTÈRE DE L'ESURSI
       CENTRE DE RECHERCHE EN AGRO-ALIMENTAIRE (CRAA - RDC)
================================================================================

DOCUMENT OFFICIEL : BROCHURE INSTITUTIONNELLE & GUIDE DES SERVICES 2026
Site web : https://craa-rdc.org | Contact : contact@craa-rdc.org
Siège : Avenue du CRAA, Lubumbashi (Haut-Katanga) / Bureau de liaison : Kinshasa
Téléphone : +243 81 234 5678 / +243 99 700 0000

--------------------------------------------------------------------------------
1. MISSION INSTITUTIONNELLE & TUTELLE
--------------------------------------------------------------------------------
Établissement public scientifique sous la tutelle du Ministère de l'ESURSI
(Enseignement Supérieur, Universitaire, Recherche Scientifique et Innovation).

Le CRAA est le centre national de référence pour :
- Le contrôle de la qualité sanitaire et nutritionnelle des aliments
- L'appui technique et la certification des PME, minoteries et coopératives
- La recherche appliquée pour la substitution des importations (Manioc HQCF, Maïs, Soja)
- La valorisation de la recherche universitaire et le transfert technologique

Directeur Général : Professeur Olivier BOMOLO

--------------------------------------------------------------------------------
2. NOS 4 PLATEFORMES ANALYTIQUES DE POINTE
--------------------------------------------------------------------------------
A) LABORATOIRE DE MICROBIOLOGIE ALIMENTAIRE
   - Détection des pathogènes (Salmonella spp., Listeria, E. coli, Staphylocoques)
   - Dénombrement flore totale, levures et moisissures
   - Contrôle de stérilité des conserves et jus
   - Validation DLC / DLUO

B) LABORATOIRE DE PHYSICO-CHIMIE & NUTRITION
   - Profil nutritionnel (Protéines Kjeldahl, Matières grasses Soxhlet, Glucides)
   - Humidité, cendres totales, acidité titrable, pH
   - Dosage des métaux lourds par Spectrométrie d'Absorption Atomique (Pb, Cd, As, Hg)
   - Détection des mycotoxines et aflatoxines par HPLC

C) PÔLE R&D & FORMULATION ALIMENTAIRE
   - Formulation de farines panifiables au manioc (HQCF) et céréales locales
   - Conception de farines infantiles fortifiées (CRAA-Nutri+)
   - Unité pilote de panification et analyse sensorielle normalisée

D) DÉPARTEMENT CERTIFICATION & AUDIT QUALITÉ
   - Délivrance de Bulletins Officiels d'Analyse CRAA
   - Audit d'usines et mise en place des protocoles HACCP
   - Accompagnement à l'homologation OCC et labels d'exportation SADC

--------------------------------------------------------------------------------
3. PROTOCOLE DE SOUMISSION DES ÉCHANTILLONS
--------------------------------------------------------------------------------
- Quantité minimale : 500g pour les solides / farines, 1L pour les liquides / eaux
- Conditionnement : Récipients hermétiques, étanches et étiquetés avec date et lot
- Délais standards : 3 à 5 jours ouvrés (Microbiologie), 5 à 7 jours (Physico-chimie)
- Option Express disponible : Traitement prioritaire en 48h

--------------------------------------------------------------------------------
© 2026 CRAA RDC — Établissement sous tutelle du Ministère de l'ESURSI.
Tous droits réservés.
================================================================================
`;

    // Trigger download
    setTimeout(() => {
      const blob = new Blob([brochureContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Brochure_Institutionnelle_CRAA_RDC_2026.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setIsDownloading(false);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    }, 900);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10 flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="bg-emerald-950 text-white p-5 sm:p-6 relative border-b border-emerald-900">
            <div className="flex justify-between items-start">
              <div className="space-y-1.5 pr-8">
                <div className="inline-flex items-center space-x-2 bg-emerald-900/80 text-amber-300 px-3 py-1 rounded-full text-xs font-bold border border-emerald-700/50">
                  <FileText className="w-3.5 h-3.5" />
                  <span>{t.brochure.badge}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {t.brochure.modalTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  {t.brochure.summary}
                </p>
              </div>

              <button
                onClick={onClose}
                aria-label="Fermer"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Meta Stats Banner */}
            <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-emerald-900/60 text-xs">
              <div className="bg-emerald-900/40 p-2 rounded-lg border border-emerald-800/40 text-center">
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Volume</span>
                <span className="text-white font-bold">{t.brochure.pages}</span>
              </div>
              <div className="bg-emerald-900/40 p-2 rounded-lg border border-emerald-800/40 text-center">
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Taille</span>
                <span className="text-white font-bold">{t.brochure.size}</span>
              </div>
              <div className="bg-emerald-900/40 p-2 rounded-lg border border-emerald-800/40 text-center">
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Statut</span>
                <span className="text-amber-300 font-bold">{t.brochure.format}</span>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 px-4 sm:px-6 overflow-x-auto text-xs font-semibold scrollbar-none">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-3 px-3.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'overview'
                  ? 'border-emerald-800 dark:border-amber-400 text-emerald-950 dark:text-amber-400 font-bold'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              1. Présentation & Tutelle ESURSI
            </button>
            <button
              onClick={() => setActiveTab('labs')}
              className={`py-3 px-3.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'labs'
                  ? 'border-emerald-800 dark:border-amber-400 text-emerald-950 dark:text-amber-400 font-bold'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              2. Nos 4 Laboratoires de Pointe
            </button>
            <button
              onClick={() => setActiveTab('pricing')}
              className={`py-3 px-3.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'pricing'
                  ? 'border-emerald-800 dark:border-amber-400 text-emerald-950 dark:text-amber-400 font-bold'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              3. Tarifs & Prestations
            </button>
            <button
              onClick={() => setActiveTab('protocol')}
              className={`py-3 px-3.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'protocol'
                  ? 'border-emerald-800 dark:border-amber-400 text-emerald-950 dark:text-amber-400 font-bold'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              4. Prélèvement & Échantillonnage
            </button>
          </div>

          {/* Tab Content (Scrollable) */}
          <div className="p-5 sm:p-6 overflow-y-auto flex-1 text-slate-700 dark:text-slate-300 text-sm space-y-4">
            {activeTab === 'overview' && (
              <div className="space-y-4">
                <div className="bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800/60">
                  <h4 className="font-bold text-emerald-950 dark:text-emerald-300 text-base mb-1">
                    Établissement Public de Recherche Scientifique
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Le Centre de Recherche en Agro-Alimentaire (CRAA) est placé sous la tutelle directe du <strong>Ministère de l'ESURSI</strong> (Enseignement Supérieur, Universitaire, Recherche Scientifique et Innovation) de la République Démocratique du Congo.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60">
                    <h5 className="font-bold text-xs uppercase text-emerald-900 dark:text-amber-400 mb-1">Missions Clés</h5>
                    <ul className="text-xs space-y-1.5">
                      <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-amber-400" /> Contrôle sanitaire microbiologique et chimique</li>
                      <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-amber-400" /> Certification pour l'OCC et l'exportation SADC</li>
                      <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-amber-400" /> R&D farines panifiables locales (Manioc HQCF, Maïs, Soja)</li>
                    </ul>
                  </div>

                  <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60">
                    <h5 className="font-bold text-xs uppercase text-emerald-900 dark:text-amber-400 mb-1">Gouvernance & Siège</h5>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      <strong>Direction Générale :</strong> Prof. Olivier BOMOLO<br />
                      <strong>Siège :</strong> Lubumbashi, Province du Haut-Katanga<br />
                      <strong>Accréditations :</strong> Conformité ISO 17025 / Partenariat OCC
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'labs' && (
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60">
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-300 mb-1.5">Laboratoire 1</span>
                  <h5 className="font-bold text-sm text-slate-900 dark:text-white">Microbiologie Alimentaire</h5>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Recherche de Salmonella, Listeria, E. coli, coliformes fécaux, staphylocoques et validation DLC/DLUO.</p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60">
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-300 mb-1.5">Laboratoire 2</span>
                  <h5 className="font-bold text-sm text-slate-900 dark:text-white">Physico-Chimie & Minéraux</h5>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Spectrométrie d'absorption atomique pour métaux lourds (Pb, Cd, As), dosage HPLC mycotoxines et profil nutritionnel.</p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60">
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-300 mb-1.5">Pôle 3</span>
                  <h5 className="font-bold text-sm text-slate-900 dark:text-white">Technologie & Formulation R&D</h5>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Farines composées, panification pilote, farines infantiles fortifiées et séchoirs solaires hybrides.</p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60">
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-300 mb-1.5">Département 4</span>
                  <h5 className="font-bold text-sm text-slate-900 dark:text-white">Certification & Audit Qualité</h5>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Audit HACCP sur site, étiquetage nutritionnel conforme aux normes RDC et formation des techniciens.</p>
                </div>
              </div>
            )}

            {activeTab === 'pricing' && (
              <div className="space-y-3">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-700">
                        <th className="p-2.5">Pack d'Analyse</th>
                        <th className="p-2.5">Paramètres Inclus</th>
                        <th className="p-2.5">Tarif Indicatif</th>
                        <th className="p-2.5">Délai</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      <tr>
                        <td className="p-2.5 font-semibold text-emerald-950 dark:text-emerald-300">Pack Microbiologie Essentiel</td>
                        <td className="p-2.5">Salmonelles, E. coli, Coliformes totaux, Staphylocoques</td>
                        <td className="p-2.5 font-bold text-slate-900 dark:text-white">À partir de 45 USD</td>
                        <td className="p-2.5">3-5 j ouvrés</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-semibold text-emerald-950 dark:text-emerald-300">Pack Physico-Chimie Nutritionnel</td>
                        <td className="p-2.5">Protéines, Lipides, Humidité, Cendres, Glucides, Énergie</td>
                        <td className="p-2.5 font-bold text-slate-900 dark:text-white">À partir de 80 USD</td>
                        <td className="p-2.5">5-7 j ouvrés</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-semibold text-emerald-950 dark:text-emerald-300">Pack Homologation Complète OCC</td>
                        <td className="p-2.5">Microbiologie + Physico-Chimie + Mycotoxines + Métaux lourds</td>
                        <td className="p-2.5 font-bold text-slate-900 dark:text-white">À partir de 150 USD</td>
                        <td className="p-2.5">7 j ouvrés</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-[11px] text-slate-500 italic">
                  * Tarifs préférentiels accordés aux coopératives agricoles, chercheurs universitaires et étudiants sur présentation d'une attestation.
                </p>
              </div>
            )}

            {activeTab === 'protocol' && (
              <div className="space-y-3">
                <div className="p-3.5 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-800/60 text-xs">
                  <h5 className="font-bold text-amber-900 dark:text-amber-300 mb-1">Directives de Dépôt d'Échantillons</h5>
                  <p className="text-slate-700 dark:text-slate-300">
                    Pour garantir l'exactitude des résultats, tout échantillon doit être acheminé dans un conditionnement stérile, scellé et étiqueté (nom du produit, numéro de lot, date de fabrication, conditions de stockage requises).
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-800/60">
                    <strong className="block text-slate-900 dark:text-white font-bold mb-1">Produits Solides / Farines / Céréales</strong>
                    <span className="text-slate-600 dark:text-slate-400">Quantité minimale : 500g dans sachet hermétique stérile.</span>
                  </div>
                  <div className="p-3 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-800/60">
                    <strong className="block text-slate-900 dark:text-white font-bold mb-1">Boissons / Huiles / Eaux de boisson</strong>
                    <span className="text-slate-600 dark:text-slate-400">Volume minimal : 1 000 mL en flacon hermétique étanche.</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-slate-500 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>{downloadSuccess ? t.brochure.successMsg : t.brochure.size}</span>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              {onOpenAnalysisModal && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenAnalysisModal();
                  }}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {t.nav.requestAnalysis}
                </button>
              )}

              <button
                onClick={handleDownloadPDF}
                disabled={isDownloading}
                className="flex-1 sm:flex-none flex items-center justify-center space-x-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow-md hover:shadow-lg cursor-pointer disabled:opacity-75"
              >
                {isDownloading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-emerald-950 border-t-transparent rounded-full animate-spin" />
                    <span>Téléchargement en cours...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>{t.brochure.downloadBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
