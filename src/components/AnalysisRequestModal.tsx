import React, { useState, useMemo } from 'react';
import {
  X,
  FlaskConical,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Send,
  Building,
  Mail,
  Package,
  Calendar,
  Check,
  Info,
  Download,
  Printer,
} from 'lucide-react';
import { AnalysisRequestFormData } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { generateAnalysisReceiptPdf } from '../utils/pdfGenerator';
import { CRAA_SITE } from '../data/site';

interface AnalysisRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AVAILABLE_ANALYSES = [
  { id: 'microbio-base', label: 'Microbiologie Standard (Coliformes, E. Coli, Mésophiles)', labelEn: 'Standard Microbiology (Coliforms, E. Coli, Mesophiles)', price: 45, lab: 'Microbiologie' },
  { id: 'microbio-patho', label: 'Recherche Pathogènes Spécifiques (Salmonella, Listeria, Staph)', labelEn: 'Specific Pathogen Testing (Salmonella, Listeria, Staph)', price: 60, lab: 'Microbiologie' },
  { id: 'physico-prox', label: 'Composition Centésimale (Humidité, Cendres, Matières Grasses, Protéines)', labelEn: 'Centensimal Composition (Moisture, Ash, Fats, Protein)', price: 75, lab: 'Physico-Chimie' },
  { id: 'aflatoxines', label: 'Dosage Mycotoxines & Aflatoxines Totales (HPLC)', labelEn: 'Mycotoxins & Total Aflatoxins Assay (HPLC)', price: 80, lab: 'Physico-Chimie' },
  { id: 'metaux-lourds', label: 'Recherche Métaux Lourds (Plomb, Cadmium, Mercure, Fer)', labelEn: 'Heavy Metal Screening (Lead, Cadmium, Mercury, Iron)', price: 90, lab: 'Physico-Chimie' },
  { id: 'eau-potabilite', label: 'Pack Potabilité Eau Industrielle & Boisson (Complet)', labelEn: 'Industrial & Drinking Water Potability Package', price: 85, lab: 'Microbio & Chimie' },
  { id: 'certif-occ', label: 'Dossier Technique & Bulletin Certifié Homologation OCC', labelEn: 'OCC Technical Compliance & Certification Report', price: 120, lab: 'Certification' },
];

export const AnalysisRequestModal: React.FC<AnalysisRequestModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState<AnalysisRequestFormData>({
    organizationName: '',
    contactPerson: '',
    email: '',
    phone: '',
    city: 'Lubumbashi',
    productType: 'Farine de Maïs / Semoule',
    sampleQuantity: '2 échantillons (1 kg)',
    analysisTypes: ['microbio-base', 'physico-prox'],
    urgency: 'standard',
    notes: '',
  });

  // Touched state tracking for live feedback
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [generatedRef, setGeneratedRef] = useState<string>('');

  const markTouched = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  // Real-time validation computation
  const errors = useMemo(() => {
    const errs: Record<string, string> = {};

    // Organization validation
    if (!formData.organizationName.trim()) {
      errs.organizationName = language === 'en' ? 'Company or organization name is required.' : 'Le nom de l’entreprise ou de la coopérative est obligatoire.';
    } else if (formData.organizationName.trim().length < 3) {
      errs.organizationName = language === 'en' ? 'Must be at least 3 characters long.' : 'Doit contenir au moins 3 caractères.';
    }

    // Contact Person validation
    if (!formData.contactPerson.trim()) {
      errs.contactPerson = language === 'en' ? 'Contact person name is required.' : 'Le nom du responsable ou demandeur est obligatoire.';
    } else if (formData.contactPerson.trim().length < 3) {
      errs.contactPerson = language === 'en' ? 'Must be at least 3 characters long.' : 'Doit contenir au moins 3 caractères.';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errs.email = language === 'en' ? 'Work email address is required.' : 'L’adresse email professionnelle est obligatoire.';
    } else if (!emailRegex.test(formData.email.trim())) {
      errs.email = language === 'en' ? 'Please provide a valid email format (e.g. contact@domain.cd).' : 'Format d’email invalide (ex: qualite@entreprise.cd).';
    }

    // Phone validation (accepts DRC formats like +243..., 081..., 099...)
    const cleanPhone = formData.phone.replace(/[\s().-]/g, '');
    const phoneRegex = /^(\+?\d{8,15})$/;
    if (!formData.phone.trim()) {
      errs.phone = language === 'en' ? 'Phone number / WhatsApp is required.' : 'Le numéro de téléphone / WhatsApp est obligatoire.';
    } else if (!phoneRegex.test(cleanPhone)) {
      errs.phone = language === 'en' ? 'Invalid phone format (e.g. +243 81 234 5678).' : 'Numéro invalide (ex: +243 81 234 5678 ou 0997000000).';
    }

    // Sample Quantity validation
    if (!formData.sampleQuantity.trim()) {
      errs.sampleQuantity = language === 'en' ? 'Sample quantity is required.' : 'Précisez le volume ou nombre de lots d’échantillons.';
    } else if (formData.sampleQuantity.trim().length < 2) {
      errs.sampleQuantity = language === 'en' ? 'Please provide specific quantity info.' : 'Veuillez préciser la quantité (ex: 2 pots de 500g).';
    }

    // Analysis selection validation
    if (formData.analysisTypes.length === 0) {
      errs.analysisTypes = language === 'en' ? 'Please select at least one analysis parameter.' : 'Veuillez sélectionner au moins un paramètre d’analyse.';
    }

    return errs;
  }, [formData, language]);

  const isValid = Object.keys(errors).length === 0;

  // Calculate completion percentage
  const totalRequiredFields = 5;
  const completedFields = [
    !errors.organizationName && formData.organizationName,
    !errors.contactPerson && formData.contactPerson,
    !errors.email && formData.email,
    !errors.phone && formData.phone,
    !errors.sampleQuantity && formData.sampleQuantity,
  ].filter(Boolean).length;

  const progressPercent = Math.round((completedFields / totalRequiredFields) * 100);

  const toggleAnalysis = (id: string) => {
    markTouched('analysisTypes');
    setFormData((prev) => {
      const exists = prev.analysisTypes.includes(id);
      return {
        ...prev,
        analysisTypes: exists
          ? prev.analysisTypes.filter((t) => t !== id)
          : [...prev.analysisTypes, id],
      };
    });
  };

  const calculatedBasePrice = formData.analysisTypes.reduce((acc, currentId) => {
    const item = AVAILABLE_ANALYSES.find((a) => a.id === currentId);
    return acc + (item ? item.price : 0);
  }, 0);

  const estimatedTotal = formData.urgency === 'express' ? Math.round(calculatedBasePrice * 1.35) : calculatedBasePrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);

    // Mark all fields as touched to show errors if any
    setTouched({
      organizationName: true,
      contactPerson: true,
      email: true,
      phone: true,
      sampleQuantity: true,
      analysisTypes: true,
    });

    if (isValid) {
      const refNumber = `CRAA-REC-${Math.floor(100000 + Math.random() * 900000)}`;
      setGeneratedRef(refNumber);
      setIsSubmitted(true);

      toast.success(
        language === 'en' ? 'Your request sheet is ready' : 'Votre fiche est prête',
        language === 'en'
          ? `Reference ${refNumber}. Download the PDF or send it by email to finalize your request.`
          : `Référence ${refNumber}. Téléchargez le PDF ou envoyez-la par email pour finaliser votre demande.`
      );
    } else {
      toast.error(
        language === 'en' ? 'Form Incomplete' : 'Formulaire Incomplet',
        language === 'en'
          ? 'Please correct the highlighted fields before submitting.'
          : 'Veuillez renseigner tous les champs obligatoires avant de soumettre.'
      );
    }
  };

  const handleDownloadReceipt = () => {
    try {
      generateAnalysisReceiptPdf(formData, generatedRef || 'CRAA-REC-001');
      toast.download(
        language === 'en' ? 'Deposit Receipt (PDF)' : 'Récépissé de Pré-Dépôt (PDF)',
        language === 'en'
          ? 'Official pre-deposit PDF voucher downloaded.'
          : 'Le bordereau officiel de pré-dépôt a été généré et téléchargé en PDF.'
      );
    } catch (err) {
      console.error(err);
      toast.error(
        language === 'en' ? 'Error Generating Receipt' : 'Erreur de génération',
        language === 'en' ? 'Failed to produce PDF receipt.' : 'Impossible de générer le fichier PDF.'
      );
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // No backend yet: the request is finalized by downloading the PDF
  // or sending it by email to the CRAA secretariat.
  const buildMailtoLink = () => {
    const ref = generatedRef || 'CRAA-REC-DRAFT';
    const analysisLines = formData.analysisTypes
      .map((id) => {
        const item = AVAILABLE_ANALYSES.find((a) => a.id === id);
        return item
          ? `- ${language === 'en' ? item.labelEn : item.label} (${item.price} USD)`
          : `- ${id}`;
      })
      .join('\n');

    const subject = encodeURIComponent(
      language === 'en'
        ? `[CRAA] Analysis request ${ref}`
        : `[CRAA] Demande d'analyse ${ref}`
    );

    const bodyLines = [
      language === 'en'
        ? `Hello CRAA team,\n\nPlease find my analysis request ${ref} below.\n`
        : `Bonjour,\n\nVeuillez trouver ci-dessous ma demande d'analyse ${ref}.\n`,
      '',
      `- ${language === 'en' ? 'Organization' : 'Entreprise'} : ${formData.organizationName}`,
      `- ${language === 'en' ? 'Contact' : 'Contact'} : ${formData.contactPerson}`,
      `- ${language === 'en' ? 'Email' : 'Email'} : ${formData.email}`,
      `- ${language === 'en' ? 'Phone' : 'Téléphone'} : ${formData.phone}`,
      `- ${language === 'en' ? 'Drop-off city' : 'Ville de dépôt'} : ${formData.city}`,
      `- ${language === 'en' ? 'Product' : 'Produit'} : ${formData.productType}`,
      `- ${language === 'en' ? 'Quantity' : 'Quantité / lots'} : ${formData.sampleQuantity}`,
      `- ${language === 'en' ? 'Processing' : 'Traitement'} : ${formData.urgency === 'express' ? 'Express 48h' : 'Standard (3-5 days)'}`,
      `- ${language === 'en' ? 'Estimated total' : 'Total estimé'} : ~ ${estimatedTotal} USD`,
      '',
      language === 'en' ? 'Requested analyses:' : 'Analyses demandées :',
      analysisLines,
    ];

    if (formData.notes.trim()) {
      bodyLines.push('', `${language === 'en' ? 'Notes' : 'Remarques'} : ${formData.notes}`);
    }

    return `mailto:${CRAA_SITE.email}?subject=${subject}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 max-w-3xl w-full overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="bg-emerald-950 px-6 py-4 text-white flex items-center justify-between border-b border-emerald-800">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-emerald-800 text-amber-400 border border-amber-500/30 shadow-inner">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white leading-snug">
                {language === 'en' ? 'Official Analysis & Quotation Request' : 'Demande Officielle d’Analyse & Devis'}
              </h3>
              <p className="text-xs text-emerald-300">
                {language === 'en' ? 'Agro-Food Research Center (CRAA - Lubumbashi / Kinshasa)' : 'Centre de Recherche en Agro-Alimentaire (CRAA - Lubumbashi / Kinshasa)'}
              </p>
            </div>
          </div>

          <button
            id="close-analysis-modal-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-emerald-900 transition-colors cursor-pointer"
            aria-label="Fermer le formulaire"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Real-time Progress Bar */}
        {!isSubmitted && (
          <div className="bg-slate-100 dark:bg-slate-800/80 px-6 py-2 border-b border-slate-200 dark:border-slate-700/60 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {language === 'en' ? 'Form Validation:' : 'Validation du dossier :'}
              </span>
              <span className={`font-bold px-2 py-0.5 rounded text-[11px] ${
                isValid
                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                  : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
              }`}>
                {completedFields} / {totalRequiredFields} {language === 'en' ? 'fields complete' : 'critères validés'}
              </span>
            </div>

            <div className="flex items-center space-x-2 w-32 sm:w-48">
              <div className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    isValid ? 'bg-emerald-500' : progressPercent > 50 ? 'bg-amber-400' : 'bg-slate-400'
                  }`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">{progressPercent}%</span>
            </div>
          </div>
        )}

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto flex-1 text-slate-800 dark:text-slate-200">
          {isSubmitted ? (
            <div className="py-10 text-center space-y-4 max-w-md mx-auto animate-in zoom-in-95">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-amber-400 rounded-full flex items-center justify-center mx-auto shadow-inner ring-4 ring-emerald-500/20">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {language === 'en' ? 'Your request sheet is ready' : 'Votre fiche est prête'}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {language === 'en'
                  ? 'This sheet summarizes your analysis request under reference '
                  : 'Cette fiche récapitule votre demande d’analyse sous la référence '}
                <strong className="text-emerald-700 dark:text-amber-400 font-mono text-base block mt-1">
                  {generatedRef || 'CRAA-REC-2026-042'}
                </strong>
                <span className="block mt-1">
                  {language === 'en'
                    ? 'No request has been sent yet: download the PDF or send it by email to the CRAA secretariat to finalize it.'
                    : 'Aucune demande n’a encore été envoyée : téléchargez le PDF ou envoyez-la par email au secrétariat du CRAA pour la finaliser.'}
                </span>
              </p>
              
              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 text-xs text-left space-y-2">
                <div className="font-bold text-slate-900 dark:text-white flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-amber-400" />
                  <span>{language === 'en' ? 'Sample Packaging Guidelines:' : 'Consignes de conditionnement :'}</span>
                </div>
                <div className="text-slate-600 dark:text-slate-300">
                  • {language === 'en' ? 'Solid samples: min. 500g in sealed sterile bag.' : 'Échantillons solides : min. 500g sous sachet stérile fermé.'}
                </div>
                <div className="text-slate-600 dark:text-slate-300">
                  • {language === 'en' ? 'Liquid samples: min. 1L in leak-proof bottle.' : 'Échantillons liquides : min. 1L sous flaconnage étanche.'}
                </div>
                <div className="text-slate-600 dark:text-slate-300">
                  • {language === 'en' ? 'Drop-off location: CRAA Headquarters, Av. du CRAA, Lubumbashi.' : 'Adresse de dépôt : Siège CRAA, Av. du CRAA, Lubumbashi.'}
                </div>
              </div>

              {/* PDF Voucher Download & Actions */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  id="download-receipt-pdf-btn"
                  onClick={handleDownloadReceipt}
                  className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-emerald-800 hover:bg-emerald-900 dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-emerald-950 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition-all shadow-md cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{language === 'en' ? 'Download PDF Receipt Voucher' : 'Télécharger le Récépissé (PDF)'}</span>
                </button>

                <a
                  id="send-request-email-btn"
                  href={buildMailtoLink()}
                  className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-emerald-800 hover:bg-emerald-900 dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-emerald-950 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition-all shadow-md cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>{language === 'en' ? 'Send by Email' : 'Envoyer par email'}</span>
                </a>

                <button
                  id="print-receipt-btn"
                  onClick={handlePrint}
                  className="w-full sm:w-auto flex items-center justify-center space-x-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold px-4 py-2.5 rounded-xl text-xs transition-colors cursor-pointer border border-slate-300 dark:border-slate-700"
                >
                  <Printer className="w-4 h-4" />
                  <span>{language === 'en' ? 'Print' : 'Imprimer'}</span>
                </button>

                <button
                  id="close-success-btn"
                  onClick={() => {
                    setIsSubmitted(false);
                    setSubmitAttempted(false);
                    onClose();
                  }}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
                >
                  {language === 'en' ? 'Close' : 'Fermer'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              
              {/* Top Banner Notice */}
              <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-xl p-3.5 flex items-start space-x-3 text-xs text-amber-900 dark:text-amber-200">
                <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                <p>
                  {language === 'en'
                    ? 'This form helps food manufacturers, flour mills, bakeries, cooperatives and researchers estimate costs and prepare a request sheet with real-time input verification. You will then download the PDF or send it by email to the CRAA.'
                    : 'Ce formulaire permet aux industriels, minoteries, boulangeries, coopératives et chercheurs d’estimer leurs coûts et de préparer une fiche de demande avec validation instantanée. Vous pourrez ensuite télécharger le PDF ou l’envoyer par email au CRAA.'}
                </p>
              </div>

              {/* Submit Error Summary banner */}
              {submitAttempted && !isValid && (
                <div className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl p-3 flex items-center space-x-2.5 text-xs text-red-700 dark:text-red-300 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-600 dark:text-red-400" />
                  <span>
                    {language === 'en'
                      ? 'Please correct the highlighted fields before submitting your analysis request.'
                      : 'Veuillez corriger les champs surlignés en rouge avant de soumettre votre demande.'}
                  </span>
                </div>
              )}

              {/* Section 1: Identification */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-1.5 flex items-center space-x-2">
                  <Building className="w-4 h-4 text-emerald-700 dark:text-amber-400" />
                  <span>{language === 'en' ? '1. Applicant & Company Details' : '1. Identification du Demandeur'}</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Organization Name */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {language === 'en' ? 'Organization / Company / Coop *' : 'Entreprise / Coopérative / Demandeur *'}
                      </label>
                      {touched.organizationName && !errors.organizationName && (
                        <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center space-x-0.5">
                          <Check className="w-3 h-3" />
                          <span>{language === 'en' ? 'Valid' : 'Valide'}</span>
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <input
                        id="form-org-name"
                        type="text"
                        placeholder="Ex: Minoterie du Katanga SARL"
                        value={formData.organizationName}
                        onChange={(e) => {
                          setFormData({ ...formData, organizationName: e.target.value });
                        }}
                        onBlur={() => markTouched('organizationName')}
                        className={`w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-lg border transition-colors focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white ${
                          touched.organizationName && errors.organizationName
                            ? 'border-red-500 focus:border-red-600 bg-red-50/20'
                            : touched.organizationName && !errors.organizationName
                            ? 'border-emerald-500 focus:border-emerald-600'
                            : 'border-slate-300 dark:border-slate-700 focus:border-emerald-600 dark:focus:border-amber-400'
                        }`}
                      />
                    </div>
                    {touched.organizationName && errors.organizationName && (
                      <p className="mt-1 text-[11px] text-red-600 dark:text-red-400 flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3 flex-shrink-0" />
                        <span>{errors.organizationName}</span>
                      </p>
                    )}
                  </div>

                  {/* Contact Person */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {language === 'en' ? 'Quality Manager / Contact *' : 'Nom du Contact / Responsable Qualité *'}
                      </label>
                      {touched.contactPerson && !errors.contactPerson && (
                        <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center space-x-0.5">
                          <Check className="w-3 h-3" />
                          <span>{language === 'en' ? 'Valid' : 'Valide'}</span>
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <input
                        id="form-contact-person"
                        type="text"
                        placeholder="Ex: Ir. Marc Mukendi"
                        value={formData.contactPerson}
                        onChange={(e) => {
                          setFormData({ ...formData, contactPerson: e.target.value });
                        }}
                        onBlur={() => markTouched('contactPerson')}
                        className={`w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-lg border transition-colors focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white ${
                          touched.contactPerson && errors.contactPerson
                            ? 'border-red-500 focus:border-red-600 bg-red-50/20'
                            : touched.contactPerson && !errors.contactPerson
                            ? 'border-emerald-500 focus:border-emerald-600'
                            : 'border-slate-300 dark:border-slate-700 focus:border-emerald-600 dark:focus:border-amber-400'
                        }`}
                      />
                    </div>
                    {touched.contactPerson && errors.contactPerson && (
                      <p className="mt-1 text-[11px] text-red-600 dark:text-red-400 flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3 flex-shrink-0" />
                        <span>{errors.contactPerson}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {language === 'en' ? 'Professional Email *' : 'Email Professionnel *'}
                      </label>
                      {touched.email && !errors.email && (
                        <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center space-x-0.5">
                          <Check className="w-3 h-3" />
                          <span>{language === 'en' ? 'Valid' : 'Valide'}</span>
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <input
                        id="form-email"
                        type="email"
                        placeholder="qualite@entreprise.cd"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                        }}
                        onBlur={() => markTouched('email')}
                        className={`w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-lg border transition-colors focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white ${
                          touched.email && errors.email
                            ? 'border-red-500 focus:border-red-600 bg-red-50/20'
                            : touched.email && !errors.email
                            ? 'border-emerald-500 focus:border-emerald-600'
                            : 'border-slate-300 dark:border-slate-700 focus:border-emerald-600 dark:focus:border-amber-400'
                        }`}
                      />
                    </div>
                    {touched.email && errors.email ? (
                      <p className="mt-1 text-[11px] text-red-600 dark:text-red-400 flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3 flex-shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    ) : (
                      <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                        {language === 'en' ? 'We will send the analytical report to this address.' : 'Le bulletin d’analyse certifié sera transmis à cette adresse.'}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {language === 'en' ? 'Phone / WhatsApp *' : 'Téléphone / WhatsApp *'}
                      </label>
                      {touched.phone && !errors.phone && (
                        <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center space-x-0.5">
                          <Check className="w-3 h-3" />
                          <span>{language === 'en' ? 'Valid' : 'Valide'}</span>
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <input
                        id="form-phone"
                        type="tel"
                        placeholder="+243 81 234 5678"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                        }}
                        onBlur={() => markTouched('phone')}
                        className={`w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-lg border transition-colors focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white ${
                          touched.phone && errors.phone
                            ? 'border-red-500 focus:border-red-600 bg-red-50/20'
                            : touched.phone && !errors.phone
                            ? 'border-emerald-500 focus:border-emerald-600'
                            : 'border-slate-300 dark:border-slate-700 focus:border-emerald-600 dark:focus:border-amber-400'
                        }`}
                      />
                    </div>
                    {touched.phone && errors.phone ? (
                      <p className="mt-1 text-[11px] text-red-600 dark:text-red-400 flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3 flex-shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    ) : (
                      <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                        {language === 'en' ? 'Used for urgent sample confirmation & notifications.' : 'Pour le suivi direct de la réception au laboratoire.'}
                      </p>
                    )}
                  </div>

                </div>
              </div>

              {/* Section 2: Matrix / Sample Details */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-1.5 flex items-center space-x-2">
                  <Package className="w-4 h-4 text-emerald-700 dark:text-amber-400" />
                  <span>{language === 'en' ? '2. Food Matrix & Sample Logistics' : '2. Matrice & Type de Produit'}</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {language === 'en' ? 'Product Category' : 'Catégorie de Denrée'}
                    </label>
                    <select
                      id="form-product-type"
                      value={formData.productType}
                      onChange={(e) => setFormData({ ...formData, productType: e.target.value })}
                      className="w-full text-xs sm:text-sm px-3.5 py-2.5 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:border-emerald-700 dark:focus:border-amber-400 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    >
                      <option>Farine de Maïs / Semoule</option>
                      <option>Farine de Manioc (HQCF) / Panifiable</option>
                      <option>Soja / Légumineuses / Aliments enrichis</option>
                      <option>Eau de table / Boisson gazeuse / Jus</option>
                      <option>Huile végétale / Corps gras</option>
                      <option>Produits laitiers / Viandes / Poissons</option>
                      <option>Conserves & Produits transformés</option>
                      <option>Autre matrice alimentaire</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {language === 'en' ? 'Quantity & Batches *' : 'Quantité & Nombre de lots *'}
                      </label>
                      {touched.sampleQuantity && !errors.sampleQuantity && (
                        <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center space-x-0.5">
                          <Check className="w-3 h-3" />
                          <span>{language === 'en' ? 'Valid' : 'Valide'}</span>
                        </span>
                      )}
                    </div>
                    <input
                      id="form-sample-quantity"
                      type="text"
                      value={formData.sampleQuantity}
                      onChange={(e) => {
                        setFormData({ ...formData, sampleQuantity: e.target.value });
                      }}
                      onBlur={() => markTouched('sampleQuantity')}
                      placeholder="Ex: 3 échantillons de 500g"
                      className={`w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-lg border transition-colors focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white ${
                        touched.sampleQuantity && errors.sampleQuantity
                          ? 'border-red-500 focus:border-red-600 bg-red-50/20'
                          : touched.sampleQuantity && !errors.sampleQuantity
                          ? 'border-emerald-500 focus:border-emerald-600'
                          : 'border-slate-300 dark:border-slate-700 focus:border-emerald-600 dark:focus:border-amber-400'
                      }`}
                    />
                    {touched.sampleQuantity && errors.sampleQuantity && (
                      <p className="mt-1 text-[11px] text-red-600 dark:text-red-400 flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3 flex-shrink-0" />
                        <span>{errors.sampleQuantity}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {language === 'en' ? 'Deposit Location' : 'Ville de Dépôt'}
                    </label>
                    <select
                      id="form-city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full text-xs sm:text-sm px-3.5 py-2.5 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:border-emerald-700 dark:focus:border-amber-400 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    >
                      <option>Lubumbashi (Laboratoire Principal)</option>
                      <option>Kinshasa (Antenne de Liaison CRAA)</option>
                      <option>Kolwezi / Likasi (Point Relais)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 3: Analysis Selection & Calculator */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-1.5">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider flex items-center space-x-2">
                    <FlaskConical className="w-4 h-4 text-emerald-700 dark:text-amber-400" />
                    <span>{language === 'en' ? '3. Required Parameters & Testing Packages' : '3. Paramètres & Analyses Requises'}</span>
                  </h4>
                  <span className="text-xs text-emerald-800 dark:text-amber-400 font-semibold">
                    {formData.analysisTypes.length} {language === 'en' ? 'selected parameter(s)' : 'paramètre(s) sélectionné(s)'}
                  </span>
                </div>

                {touched.analysisTypes && errors.analysisTypes && (
                  <div className="p-2.5 rounded-lg bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-xs text-red-600 dark:text-red-400 flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errors.analysisTypes}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {AVAILABLE_ANALYSES.map((analysis) => {
                    const isChecked = formData.analysisTypes.includes(analysis.id);
                    return (
                      <label
                        key={analysis.id}
                        className={`p-3 rounded-xl border text-xs flex items-start space-x-2.5 cursor-pointer transition-all ${
                          isChecked
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-600 dark:border-amber-400 text-emerald-950 dark:text-amber-200 font-medium shadow-xs ring-1 ring-emerald-500/30'
                            : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/60'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleAnalysis(analysis.id)}
                          className="mt-0.5 rounded text-emerald-800 focus:ring-emerald-700"
                        />
                        <div className="flex-1">
                          <div className="leading-tight">
                            {language === 'en' ? analysis.labelEn : analysis.label}
                          </div>
                          <div className="flex justify-between items-center mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                            <span>Lab: {analysis.lab}</span>
                            <span className="font-bold text-emerald-800 dark:text-amber-400">{analysis.price} USD</span>
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Urgency & Total Calculator Card */}
              <div className="bg-emerald-950 text-white p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-emerald-800/80 shadow-md">
                <div>
                  <div className="text-xs text-emerald-300 font-semibold uppercase flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    <span>{language === 'en' ? 'Processing Time' : 'Délai de Traitement'}</span>
                  </div>
                  <div className="flex items-center space-x-4 mt-1.5">
                    <label className="flex items-center space-x-1.5 text-xs cursor-pointer">
                      <input
                        type="radio"
                        name="urgency"
                        checked={formData.urgency === 'standard'}
                        onChange={() => setFormData({ ...formData, urgency: 'standard' })}
                      />
                      <span>Standard (3 - 5 jours)</span>
                    </label>
                    <label className="flex items-center space-x-1.5 text-xs cursor-pointer">
                      <input
                        type="radio"
                        name="urgency"
                        checked={formData.urgency === 'express'}
                        onChange={() => setFormData({ ...formData, urgency: 'express' })}
                      />
                      <span className="text-amber-400 font-bold">Express 48h (+35%)</span>
                    </label>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-slate-300">
                    {language === 'en' ? 'Indicative Fee Estimate:' : 'Estimation Devis Indicatif :'}
                  </div>
                  <div className="text-2xl font-extrabold text-amber-400">
                    ~ {estimatedTotal} USD{' '}
                    <span className="text-xs text-slate-300 font-normal">
                      {language === 'en' ? '/ sample' : '/ échantillon'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-amber-400" />
                  <span>
                    {language === 'en' ? 'Protocols aligned with ISO & Codex Alimentarius' : 'Protocoles conformes aux normes ISO & Codex'}
                  </span>
                </div>

                <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    {language === 'en' ? 'Cancel' : 'Annuler'}
                  </button>
                  
                  <button
                    id="submit-analysis-btn"
                    type="submit"
                    className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl transition-all shadow-md inline-flex items-center space-x-2 cursor-pointer hover:shadow-amber-400/20 active:scale-95"
                  >
                    <Send className="w-4 h-4 text-emerald-950" />
                    <span>{language === 'en' ? 'Prepare My Request Sheet' : 'Préparer ma fiche de demande'}</span>
                  </button>
                </div>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
