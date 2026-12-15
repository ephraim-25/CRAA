import React, { useState, useMemo } from 'react';
import {
  FlaskConical,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Send,
  Building,
  Mail,
  Package,
  Calendar,
  Download,
  Printer,
} from 'lucide-react';
import { AnalysisRequestFormData } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { generateAnalysisReceiptPdf } from '../utils/pdfGenerator';
import { CRAA_SITE } from '../data/site';
import { Modal, Field, fieldInputClass, Button } from './ui';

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

const fieldState = (touchedFlag: boolean | undefined, hasError: string | undefined, hasValue: boolean) => ({
  error: !!(touchedFlag && hasError),
  valid: !!(touchedFlag && !hasError && hasValue),
});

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

    if (!formData.organizationName.trim()) {
      errs.organizationName = language === 'en' ? 'Company or organization name is required.' : 'Le nom de l’entreprise ou de la coopérative est obligatoire.';
    } else if (formData.organizationName.trim().length < 3) {
      errs.organizationName = language === 'en' ? 'Must be at least 3 characters long.' : 'Doit contenir au moins 3 caractères.';
    }

    if (!formData.contactPerson.trim()) {
      errs.contactPerson = language === 'en' ? 'Contact person name is required.' : 'Le nom du responsable ou demandeur est obligatoire.';
    } else if (formData.contactPerson.trim().length < 3) {
      errs.contactPerson = language === 'en' ? 'Must be at least 3 characters long.' : 'Doit contenir au moins 3 caractères.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errs.email = language === 'en' ? 'Work email address is required.' : 'L’adresse email professionnelle est obligatoire.';
    } else if (!emailRegex.test(formData.email.trim())) {
      errs.email = language === 'en' ? 'Please provide a valid email format (e.g. contact@domain.cd).' : 'Format d’email invalide (ex: qualite@entreprise.cd).';
    }

    const cleanPhone = formData.phone.replace(/[\s().-]/g, '');
    const phoneRegex = /^(\+?\d{8,15})$/;
    if (!formData.phone.trim()) {
      errs.phone = language === 'en' ? 'Phone number / WhatsApp is required.' : 'Le numéro de téléphone / WhatsApp est obligatoire.';
    } else if (!phoneRegex.test(cleanPhone)) {
      errs.phone = language === 'en' ? 'Invalid phone format (e.g. +243 81 234 5678).' : 'Numéro invalide (ex: +243 81 234 5678 ou 0997000000).';
    }

    if (!formData.sampleQuantity.trim()) {
      errs.sampleQuantity = language === 'en' ? 'Sample quantity is required.' : 'Précisez le volume ou nombre de lots d’échantillons.';
    } else if (formData.sampleQuantity.trim().length < 2) {
      errs.sampleQuantity = language === 'en' ? 'Please provide specific quantity info.' : 'Veuillez préciser la quantité (ex: 2 pots de 500g).';
    }

    if (formData.analysisTypes.length === 0) {
      errs.analysisTypes = language === 'en' ? 'Please select at least one analysis parameter.' : 'Veuillez sélectionner au moins un paramètre d’analyse.';
    }

    return errs;
  }, [formData, language]);

  const isValid = Object.keys(errors).length === 0;
  const showError = (field: string) => !!(touched[field] || submitAttempted) && !!errors[field];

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

  const modalTitle = language === 'en'
    ? 'Official Analysis & Quotation Request'
    : 'Demande Officielle d’Analyse & Devis';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={modalTitle}
      maxWidth="max-w-3xl"
    >
      <div className="p-6">
        <p className="text-sm text-muted mb-4">
          {language === 'en'
            ? 'Agro-Food Research Center (CRAA - Lubumbashi / Kinshasa). This form prepares a request sheet with real-time validation — you then download the PDF or send it by email to the CRAA.'
            : 'Centre de Recherche en Agro-Alimentaire (CRAA - Lubumbashi / Kinshasa). Ce formulaire prépare une fiche de demande avec validation instantanée — vous pourrez ensuite télécharger le PDF ou l’envoyer par email au CRAA.'}
        </p>

        {!isSubmitted && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-bg px-4 py-2.5">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium text-ink">
                {language === 'en' ? 'Form validation:' : 'Validation du dossier :'}
              </span>
              <span className={`text-caption font-semibold px-2 py-0.5 rounded-full border ${
                isValid
                  ? 'border-accent/30 bg-accent/10 text-accent'
                  : 'border-line bg-surface text-muted'
              }`}>
                {completedFields} / {totalRequiredFields} {language === 'en' ? 'fields complete' : 'critères validés'}
              </span>
            </div>
            <div className="flex items-center gap-2 w-32 sm:w-48">
              <div className="flex-1 h-1.5 rounded-full bg-line overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${isValid ? 'bg-accent' : 'bg-muted'}`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-caption text-muted font-mono">{progressPercent}%</span>
            </div>
          </div>
        )}

        {isSubmitted ? (
          <div className="py-8 text-center space-y-4 max-w-md mx-auto">
            <div className="w-14 h-14 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-h3 text-ink">
              {language === 'en' ? 'Your request sheet is ready' : 'Votre fiche est prête'}
            </h4>
            <p className="text-sm text-muted leading-relaxed">
              {language === 'en'
                ? 'This sheet summarizes your analysis request under reference '
                : 'Cette fiche récapitule votre demande d’analyse sous la référence '}
              <strong className="text-ink font-mono text-base block mt-1">
                {generatedRef || 'CRAA-REC-2026-042'}
              </strong>
              <span className="block mt-1">
                {language === 'en'
                  ? 'No request has been sent yet: download the PDF or send it by email to the CRAA secretariat to finalize it.'
                  : 'Aucune demande n’a encore été envoyée : téléchargez le PDF ou envoyez-la par email au secrétariat du CRAA pour la finaliser.'}
              </span>
            </p>

            <div className="bg-bg p-4 rounded-xl border border-line text-sm text-left space-y-2">
              <div className="font-semibold text-ink flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-accent" />
                <span>{language === 'en' ? 'Sample Packaging Guidelines:' : 'Consignes de conditionnement :'}</span>
              </div>
              <p className="text-muted">
                • {language === 'en' ? 'Solid samples: min. 500g in sealed sterile bag.' : 'Échantillons solides : min. 500g sous sachet stérile fermé.'}
              </p>
              <p className="text-muted">
                • {language === 'en' ? 'Liquid samples: min. 1L in leak-proof bottle.' : 'Échantillons liquides : min. 1L sous flaconnage étanche.'}
              </p>
              <p className="text-muted">
                • {language === 'en' ? 'Drop-off location: CRAA Headquarters, Av. du CRAA, Lubumbashi.' : 'Adresse de dépôt : Siège CRAA, Av. du CRAA, Lubumbashi.'}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                id="download-receipt-pdf-btn"
                onClick={handleDownloadReceipt}
                icon={<Download className="w-4 h-4" />}
                iconPosition="start"
              >
                {language === 'en' ? 'Download PDF Receipt' : 'Télécharger le Récépissé (PDF)'}
              </Button>

              <Button
                id="send-request-email-btn"
                href={buildMailtoLink()}
                variant="secondary"
                icon={<Mail className="w-4 h-4" />}
                iconPosition="start"
              >
                {language === 'en' ? 'Send by Email' : 'Envoyer par email'}
              </Button>

              <Button
                id="print-receipt-btn"
                variant="secondary"
                onClick={handlePrint}
                icon={<Printer className="w-4 h-4" />}
                iconPosition="start"
              >
                {language === 'en' ? 'Print' : 'Imprimer'}
              </Button>

              <Button
                id="close-success-btn"
                variant="link"
                onClick={() => {
                  setIsSubmitted(false);
                  setSubmitAttempted(false);
                  onClose();
                }}
              >
                {language === 'en' ? 'Close' : 'Fermer'}
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>

            {submitAttempted && !isValid && (
              <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-lg p-3 flex items-center gap-2 text-sm text-red-700 dark:text-red-300">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>
                  {language === 'en'
                    ? 'Please correct the highlighted fields before submitting your analysis request.'
                    : 'Veuillez corriger les champs surlignés avant de soumettre votre demande.'}
                </span>
              </div>
            )}

            {/* Section 1: Identification */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-ink border-b border-line pb-2 flex items-center gap-2">
                <Building className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>{language === 'en' ? '1. Applicant & Company Details' : '1. Identification du Demandeur'}</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field
                  label={language === 'en' ? 'Organization / Company / Coop' : 'Entreprise / Coopérative / Demandeur'}
                  required
                  error={showError('organizationName') ? errors.organizationName : undefined}
                >
                  {(fieldProps) => (
                    <input
                      {...fieldProps}
                      type="text"
                      placeholder="Ex: Minoterie du Katanga SARL"
                      value={formData.organizationName}
                      onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
                      onBlur={() => markTouched('organizationName')}
                      className={fieldInputClass(fieldState(touched.organizationName, errors.organizationName, !!formData.organizationName.trim()))}
                    />
                  )}
                </Field>

                <Field
                  label={language === 'en' ? 'Quality Manager / Contact' : 'Nom du Contact / Responsable Qualité'}
                  required
                  error={showError('contactPerson') ? errors.contactPerson : undefined}
                >
                  {(fieldProps) => (
                    <input
                      {...fieldProps}
                      type="text"
                      placeholder="Ex: Ir. Marc Mukendi"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      onBlur={() => markTouched('contactPerson')}
                      className={fieldInputClass(fieldState(touched.contactPerson, errors.contactPerson, !!formData.contactPerson.trim()))}
                    />
                  )}
                </Field>

                <Field
                  label={language === 'en' ? 'Professional Email' : 'Email Professionnel'}
                  required
                  error={showError('email') ? errors.email : undefined}
                  hint={errors.email ? undefined : (language === 'en' ? 'We will send the analytical report to this address.' : 'Le bulletin d’analyse certifié sera transmis à cette adresse.')}
                >
                  {(fieldProps) => (
                    <input
                      {...fieldProps}
                      type="email"
                      placeholder="qualite@entreprise.cd"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      onBlur={() => markTouched('email')}
                      className={fieldInputClass(fieldState(touched.email, errors.email, !!formData.email.trim()))}
                    />
                  )}
                </Field>

                <Field
                  label={language === 'en' ? 'Phone / WhatsApp' : 'Téléphone / WhatsApp'}
                  required
                  error={showError('phone') ? errors.phone : undefined}
                  hint={errors.phone ? undefined : (language === 'en' ? 'Used for urgent sample confirmation & notifications.' : 'Pour le suivi direct de la réception au laboratoire.')}
                >
                  {(fieldProps) => (
                    <input
                      {...fieldProps}
                      type="tel"
                      placeholder="+243 81 234 5678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      onBlur={() => markTouched('phone')}
                      className={fieldInputClass(fieldState(touched.phone, errors.phone, !!formData.phone.trim()))}
                    />
                  )}
                </Field>
              </div>
            </div>

            {/* Section 2: Matrix / Sample Details */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-ink border-b border-line pb-2 flex items-center gap-2">
                <Package className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>{language === 'en' ? '2. Food Matrix & Sample Logistics' : '2. Matrice & Type de Produit'}</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Field label={language === 'en' ? 'Product Category' : 'Catégorie de Denrée'}>
                  {(fieldProps) => (
                    <select
                      {...fieldProps}
                      value={formData.productType}
                      onChange={(e) => setFormData({ ...formData, productType: e.target.value })}
                      className={fieldInputClass()}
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
                  )}
                </Field>

                <Field
                  label={language === 'en' ? 'Quantity & Batches' : 'Quantité & Nombre de lots'}
                  required
                  error={showError('sampleQuantity') ? errors.sampleQuantity : undefined}
                >
                  {(fieldProps) => (
                    <input
                      {...fieldProps}
                      type="text"
                      value={formData.sampleQuantity}
                      onChange={(e) => setFormData({ ...formData, sampleQuantity: e.target.value })}
                      onBlur={() => markTouched('sampleQuantity')}
                      placeholder="Ex: 3 échantillons de 500g"
                      className={fieldInputClass(fieldState(touched.sampleQuantity, errors.sampleQuantity, !!formData.sampleQuantity.trim()))}
                    />
                  )}
                </Field>

                <Field label={language === 'en' ? 'Deposit Location' : 'Ville de Dépôt'}>
                  {(fieldProps) => (
                    <select
                      {...fieldProps}
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className={fieldInputClass()}
                    >
                      <option>Lubumbashi (Laboratoire Principal)</option>
                      <option>Kinshasa (Antenne de Liaison CRAA)</option>
                      <option>Kolwezi / Likasi (Point Relais)</option>
                    </select>
                  )}
                </Field>
              </div>
            </div>

            {/* Section 3: Analysis Selection & Calculator */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-line pb-2">
                <h4 className="text-sm font-semibold text-ink flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span>{language === 'en' ? '3. Required Parameters & Testing Packages' : '3. Paramètres & Analyses Requises'}</span>
                </h4>
                <span className="text-sm text-muted">
                  {formData.analysisTypes.length} {language === 'en' ? 'selected' : 'sélectionné(s)'}
                </span>
              </div>

              {showError('analysisTypes') && (
                <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-sm text-red-700 dark:text-red-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errors.analysisTypes}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {AVAILABLE_ANALYSES.map((analysis) => {
                  const isChecked = formData.analysisTypes.includes(analysis.id);
                  return (
                    <label
                      key={analysis.id}
                      className={`p-3 rounded-lg border text-sm flex items-start gap-2.5 cursor-pointer transition-colors duration-150 ${
                        isChecked
                          ? 'border-accent bg-accent/5 text-ink'
                          : 'border-line bg-surface text-muted hover:border-muted'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleAnalysis(analysis.id)}
                        className="mt-0.5 accent-[var(--color-accent)]"
                      />
                      <span className="flex-1">
                        <span className="block leading-snug">
                          {language === 'en' ? analysis.labelEn : analysis.label}
                        </span>
                        <span className="flex justify-between items-center mt-1 text-caption text-muted">
                          <span>{analysis.lab}</span>
                          <span className="font-semibold text-accent">{analysis.price} USD</span>
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Urgency & Total */}
            <div className="rounded-xl border border-line bg-surface p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-ink flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span>{language === 'en' ? 'Processing Time' : 'Délai de Traitement'}</span>
                </div>
                <div className="flex flex-wrap items-center gap-5 mt-2 text-sm">
                  <label className="flex items-center gap-2 text-muted cursor-pointer">
                    <input
                      type="radio"
                      name="urgency"
                      checked={formData.urgency === 'standard'}
                      onChange={() => setFormData({ ...formData, urgency: 'standard' })}
                      className="accent-[var(--color-accent)]"
                    />
                    <span>{language === 'en' ? 'Standard (3-5 days)' : 'Standard (3 - 5 jours)'}</span>
                  </label>
                  <label className="flex items-center gap-2 text-ink font-medium cursor-pointer">
                    <input
                      type="radio"
                      name="urgency"
                      checked={formData.urgency === 'express'}
                      onChange={() => setFormData({ ...formData, urgency: 'express' })}
                      className="accent-[var(--color-accent)]"
                    />
                    <span>{language === 'en' ? 'Express 48h (+35%)' : 'Express 48h (+35%)'}</span>
                  </label>
                </div>
              </div>

              <div className="sm:text-right">
                <div className="text-caption text-muted">
                  {language === 'en' ? 'Indicative fee estimate:' : 'Estimation devis indicatif :'}
                </div>
                <div className="text-2xl font-bold text-ink">
                  ~ {estimatedTotal} USD{' '}
                  <span className="text-sm font-normal text-muted">
                    {language === 'en' ? '/ sample' : '/ échantillon'}
                  </span>
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
              <div className="text-caption text-muted flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>
                  {language === 'en' ? 'Protocols aligned with ISO & Codex Alimentarius' : 'Protocoles conformes aux normes ISO & Codex'}
                </span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                <Button type="button" variant="secondary" onClick={onClose}>
                  {language === 'en' ? 'Cancel' : 'Annuler'}
                </Button>
                <Button
                  id="submit-analysis-btn"
                  type="submit"
                  icon={<Send className="w-4 h-4" />}
                  iconPosition="start"
                >
                  {language === 'en' ? 'Prepare My Request Sheet' : 'Préparer ma fiche de demande'}
                </Button>
              </div>
            </div>
          </form>
        )}
      </div>
    </Modal>
  );
};
