import { jsPDF } from 'jspdf';
import { Laboratory, NewsArticle, AnalysisRequestFormData } from '../types';
import { CRAA_SITE } from '../data/site';

/**
 * Utility functions to generate real, styled, institutional PDF documents for CRAA RDC.
 */

// Helper to draw Congolese national stripe on top of pages
const drawNationalStripe = (doc: jsPDF, pageWidth: number) => {
  const stripeHeight = 3;
  const unitWidth = pageWidth / 3;
  // Sky Blue
  doc.setFillColor(0, 127, 255);
  doc.rect(0, 0, unitWidth, stripeHeight, 'F');
  // Yellow/Gold
  doc.setFillColor(255, 215, 0);
  doc.rect(unitWidth, 0, unitWidth, stripeHeight, 'F');
  // Red
  doc.setFillColor(206, 17, 38);
  doc.rect(unitWidth * 2, 0, unitWidth, stripeHeight, 'F');
};

// Helper to draw CRAA Institutional Header
const drawHeader = (doc: jsPDF, title: string, subtitle: string) => {
  const pageWidth = doc.internal.pageSize.getWidth();

  drawNationalStripe(doc, pageWidth);

  // Emerald green top brand bar
  doc.setFillColor(15, 56, 44); // #0f382c
  doc.rect(0, 3, pageWidth, 28, 'F');

  // Gold accent line
  doc.setFillColor(212, 175, 55); // Gold
  doc.rect(0, 31, pageWidth, 1.5, 'F');

  // Header texts
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('RÉPUBLIQUE DÉMOCRATIQUE DU CONGO — MINISTÈRE DE L’ESURSI', pageWidth / 2, 10, {
    align: 'center',
  });

  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('CENTRE DE RECHERCHE EN AGRO-ALIMENTAIRE (CRAA - RDC)', pageWidth / 2, 17, {
    align: 'center',
  });

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(212, 175, 55);
  doc.text('Établissement Scientifique Public • Siège : Av. du CRAA, Lubumbashi (Haut-Katanga)', pageWidth / 2, 23, {
    align: 'center',
  });
  doc.setTextColor(220, 240, 230);
  doc.text(`Portail Officiel : ${CRAA_SITE.url} • Contact : ${CRAA_SITE.email}`, pageWidth / 2, 28, {
    align: 'center',
  });

  // Document Title Banner below header
  doc.setFillColor(245, 248, 246);
  doc.setDrawColor(200, 220, 210);
  doc.roundedRect(14, 38, pageWidth - 28, 16, 2, 2, 'FD');

  doc.setTextColor(15, 56, 44);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(title.toUpperCase(), pageWidth / 2, 45, { align: 'center' });

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(subtitle, pageWidth / 2, 50, { align: 'center' });
};

// Helper for Footer
const drawFooter = (doc: jsPDF, pageNumber: number, totalPages: number) => {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  doc.setDrawColor(226, 232, 240);
  doc.line(14, pageHeight - 16, pageWidth - 14, pageHeight - 16);

  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.setFont('helvetica', 'normal');
  doc.text(
    'CRAA RDC — Établissement sous tutelle du Ministère de l’ESURSI • Démarche d’accréditation en cours (OCC & ISO 17025)',
    14,
    pageHeight - 10
  );

  doc.text(
    `Page ${pageNumber} sur ${totalPages} • Généré le ${new Date().toLocaleDateString('fr-FR')}`,
    pageWidth - 14,
    pageHeight - 10,
    { align: 'right' }
  );
};

/**
 * 1. Generate and download official CRAA 2026 Institutional Brochure PDF
 */
export const generateBrochurePdf = (): void => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();

  // Page 1: Présentation & Laboratoires
  drawHeader(
    doc,
    'BROCHURE INSTITUTIONNELLE & GUIDE DES SERVICES 2026',
    'Excellence Scientifique, Analyses en Laboratoire & Souveraineté Alimentaire'
  );

  let y = 60;

  // Section 1: Tutelle & Missions
  doc.setFillColor(15, 56, 44);
  doc.rect(14, y, 3.5, 6.5, 'F');
  doc.setTextColor(15, 56, 44);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('1. MISSIONS INSTITUTIONNELLES & TUTELLE ESURSI', 20, y + 5);

  y += 10;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  const introText =
    'Le Centre de Recherche en Agro-Alimentaire (CRAA) est un établissement public scientifique sous la tutelle du Ministère de l’Enseignement Supérieur, Universitaire, Recherche Scientifique et Innovation (ESURSI). Il constitue le centre de référence national pour le contrôle sanitaire des aliments, la recherche appliquée et l’appui aux minoteries, boulangeries et coopératives agricoles de la République Démocratique du Congo.';
  const splitIntro = doc.splitTextToSize(introText, pageWidth - 28);
  doc.text(splitIntro, 14, y);
  y += splitIntro.length * 4.5 + 4;

  // Direction Générale Info box
  doc.setFillColor(240, 249, 245);
  doc.setDrawColor(180, 220, 200);
  doc.roundedRect(14, y, pageWidth - 28, 14, 2, 2, 'FD');
  doc.setTextColor(15, 56, 44);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('Direction Générale : Professeur Olivier BOMOLO', 18, y + 5.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    'Siège Administratif & Laboratoires : Avenue du CRAA, Lubumbashi • Bureau de Liaison : Kinshasa Gombe',
    18,
    y + 10
  );
  y += 20;

  // Section 2: Plateformes Analytiques
  doc.setFillColor(15, 56, 44);
  doc.rect(14, y, 3.5, 6.5, 'F');
  doc.setTextColor(15, 56, 44);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('2. NOS 4 PLATEFORMES ANALYTIQUES & DE RECHERCHE', 20, y + 5);
  y += 10;

  const labs = [
    {
      name: 'A) Laboratoire de Microbiologie Alimentaire',
      details:
        'Détection des pathogènes (Salmonella spp., Listeria, E. coli, Staphylocoques), coliformes totaux, levures, moisissures et validation DLC/DLUO sur denrées solides et liquides.',
    },
    {
      name: 'B) Laboratoire de Physico-Chimie & Minéraux',
      details:
        'Profil nutritionnel (Protéines Kjeldahl, Lipides Soxhlet, Glucides), spectrométrie d’absorption atomique (Plomb, Cadmium, Mercure) et dosage HPLC des mycotoxines/aflatoxines.',
    },
    {
      name: 'C) Pôle Technologie, Formulation & Panification R&D',
      details:
        'Développement de farines panifiables au manioc (HQCF) et maïs local, formulation de farines infantiles fortifiées (CRAA-Nutri+) et séchoirs solaires optimisés.',
    },
    {
      name: 'D) Département Certification & Audit Qualité',
      details:
        'Délivrance de Bulletins Officiels d’Analyse, accompagnement à l’homologation OCC, audits d’usines agroalimentaires et conformité HACCP.',
    },
  ];

  labs.forEach((lab) => {
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(14, y, pageWidth - 28, 15, 1.5, 1.5, 'FD');

    doc.setTextColor(15, 56, 44);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text(lab.name, 18, y + 4.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(71, 85, 105);
    const splitDetails = doc.splitTextToSize(lab.details, pageWidth - 36);
    doc.text(splitDetails, 18, y + 8.5);

    y += 18;
  });

  // Section 3: Protocoles de Dépôt
  doc.setFillColor(15, 56, 44);
  doc.rect(14, y, 3.5, 6.5, 'F');
  doc.setTextColor(15, 56, 44);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('3. CONDITIONS & DÉPÔT DES ÉCHANTILLONS', 20, y + 5);
  y += 9;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(51, 65, 85);
  doc.text('• Solides / Farines : Minimum 500g dans sachet hermétique stérile et scellé.', 16, y);
  y += 4.5;
  doc.text('• Liquides / Eaux : Minimum 1 000 mL en flacon étanche propre.', 16, y);
  y += 4.5;
  doc.text('• Délais d’analyse : Standard (3-5 jours ouvrés) | Option Express 48h disponible.', 16, y);

  drawFooter(doc, 1, 2);

  // ================= PAGE 2 =================
  doc.addPage();
  drawHeader(
    doc,
    'GRILLE TARIFAIRE INDICATIVE & PROTOCOLES OFFICIELS 2026',
    'Prestations d’Analyses de Laboratoire & Pre-requis d’Accréditation'
  );

  y = 60;

  // Table header
  doc.setFillColor(15, 56, 44);
  doc.rect(14, y, pageWidth - 28, 8, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('PRESTATION / PARAMÈTRE', 18, y + 5.5);
  doc.text('MÉTHODE / RÉFÉRENTIEL', 100, y + 5.5);
  doc.text('DÉLAI', 150, y + 5.5);
  doc.text('TARIF ESTIMÉ', pageWidth - 18, y + 5.5, { align: 'right' });
  y += 8;

  const prices = [
    { name: 'Microbiologie Standard (Coliformes, E. Coli, Mésophiles)', ref: 'ISO 4833 / ISO 7251', delay: '3-5 j', price: '45 USD' },
    { name: 'Recherche Pathogènes Spécifiques (Salmonella, Listeria)', ref: 'ISO 6579 / ISO 11290', delay: '4-5 j', price: '60 USD' },
    { name: 'Composition Centésimale (Humidité, Cendres, Protéines, Lipides)', ref: 'Kjeldahl / Soxhlet', delay: '5-7 j', price: '75 USD' },
    { name: 'Dosage Mycotoxines & Aflatoxines Totales', ref: 'Chromatographie HPLC', delay: '5-7 j', price: '80 USD' },
    { name: 'Recherche Métaux Lourds (Plomb, Cadmium, Mercure)', ref: 'Spectrométrie SAA', delay: '5-7 j', price: '90 USD' },
    { name: 'Pack Potabilité Eau Minérale / Boisson Industrielle', ref: 'Normes Nationales OCC', delay: '3-5 j', price: '85 USD' },
    { name: 'Dossier Technique & Bulletin Certifié Homologation OCC', ref: 'Certification Officielle', delay: '7 j', price: '120 USD' },
  ];

  prices.forEach((item, index) => {
    doc.setFillColor(index % 2 === 0 ? 255 : 248, index % 2 === 0 ? 255 : 250, index % 2 === 0 ? 255 : 252);
    doc.rect(14, y, pageWidth - 28, 8, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.line(14, y + 8, pageWidth - 14, y + 8);

    doc.setTextColor(30, 41, 59);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.text(item.name, 18, y + 5.5);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text(item.ref, 100, y + 5.5);
    doc.text(item.delay, 150, y + 5.5);

    doc.setTextColor(15, 56, 44);
    doc.setFont('helvetica', 'bold');
    doc.text(item.price, pageWidth - 18, y + 5.5, { align: 'right' });

    y += 8;
  });

  y += 10;

  // Seal & Authenticity Box
  doc.setFillColor(254, 252, 232);
  doc.setDrawColor(250, 204, 21);
  doc.roundedRect(14, y, pageWidth - 28, 38, 2, 2, 'FD');

  doc.setTextColor(113, 63, 18);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('CERTIFICAT D’AUTHENTICITÉ & CONFORMITÉ LÉGALE', 18, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(133, 77, 14);
  const sealDesc =
    'Tout bulletin d’analyse délivré par le CRAA porte un numéro unique de traçabilité, un filigrane de sécurité et la signature du Directeur Général ainsi que du Chef de Laboratoire. Ces documents font foi auprès des services douaniers, de l’Office Congolais de Contrôle (OCC) et des instances de régulation sanitaire régionales (SADC, ZLECAF).';
  const splitSeal = doc.splitTextToSize(sealDesc, pageWidth - 36);
  doc.text(splitSeal, 18, y + 11);

  // Simulated Official Stamp
  doc.setDrawColor(15, 56, 44);
  doc.roundedRect(pageWidth - 65, y + 20, 48, 14, 1, 1);
  doc.setFontSize(6.5);
  doc.setTextColor(15, 56, 44);
  doc.setFont('helvetica', 'bold');
  doc.text('CRAA RDC — DIRECTION GÉNÉRALE', pageWidth - 41, y + 25, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.text('Cachet de certification officiel', pageWidth - 41, y + 29, { align: 'center' });

  drawFooter(doc, 2, 2);

  // Save to file
  doc.save('Brochure_Officielle_CRAA_RDC_2026.pdf');
};

/**
 * 2. Generate and download official Analysis Pre-Deposit Voucher / Receipt PDF
 */
export const generateAnalysisReceiptPdf = (
  formData: AnalysisRequestFormData,
  refNumber: string
): void => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();

  drawHeader(
    doc,
    'RÉCÉPISSÉ OFFICIEL DE PRÉ-DÉPÔT & DEMANDE D’ANALYSE',
    `Dossier Enregistré sous Référence : ${refNumber}`
  );

  let y = 60;

  // Applicant Card
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(14, y, pageWidth - 28, 32, 2, 2, 'FD');

  doc.setFillColor(15, 56, 44);
  doc.rect(14, y, 3, 32, 'F');

  doc.setTextColor(15, 56, 44);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('1. IDENTIFICATION DU DEMANDEUR', 20, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);

  doc.text(`Entreprise / Demandeur : ${formData.organizationName || 'N/A'}`, 20, y + 13);
  doc.text(`Responsable : ${formData.contactPerson || 'N/A'}`, 20, y + 18);
  doc.text(`Email : ${formData.email || 'N/A'}`, 20, y + 23);
  doc.text(`Téléphone / WhatsApp : ${formData.phone || 'N/A'}`, 115, y + 13);
  doc.text(`Ville de Dépôt : ${formData.city || 'Lubumbashi'}`, 115, y + 18);
  doc.text(`Date d'enregistrement : ${new Date().toLocaleDateString('fr-FR')}`, 115, y + 23);

  y += 38;

  // Matrix Card
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(14, y, pageWidth - 28, 26, 2, 2, 'FD');

  doc.setFillColor(15, 56, 44);
  doc.rect(14, y, 3, 26, 'F');

  doc.setTextColor(15, 56, 44);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('2. CARACTÉRISTIQUES DE L’ÉCHANTILLON', 20, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text(`Catégorie de Denrée : ${formData.productType}`, 20, y + 13);
  doc.text(`Quantité / Lots : ${formData.sampleQuantity}`, 20, y + 18);
  doc.text(`Régime de Traitement : ${formData.urgency === 'express' ? 'EXPRESS 48H (+35%)' : 'STANDARD (3-5 jours)'}`, 115, y + 13);

  y += 32;

  // Selected parameters table
  doc.setFillColor(15, 56, 44);
  doc.rect(14, y, pageWidth - 28, 7, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('3. PARAMÈTRES D’ANALYSES DEMANDÉS', 18, y + 4.5);
  doc.text('STATUT', pageWidth - 18, y + 4.5, { align: 'right' });
  y += 7;

  formData.analysisTypes.forEach((typeId) => {
    doc.setFillColor(255, 255, 255);
    doc.rect(14, y, pageWidth - 28, 6.5, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.line(14, y + 6.5, pageWidth - 14, y + 6.5);

    doc.setTextColor(30, 41, 59);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(`• ${typeId}`, 18, y + 4.5);

    doc.setTextColor(15, 56, 44);
    doc.setFont('helvetica', 'bold');
    doc.text('En attente réception', pageWidth - 18, y + 4.5, { align: 'right' });

    y += 6.5;
  });

  y += 10;

  // Instructions Box
  doc.setFillColor(254, 243, 199);
  doc.setDrawColor(245, 158, 11);
  doc.roundedRect(14, y, pageWidth - 28, 22, 2, 2, 'FD');

  doc.setTextColor(146, 64, 14);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('CONSIGNES POUR LE DÉPÔT PHYSIQUE DES ÉCHANTILLONS :', 18, y + 5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text(
    '1. Imprimez ce récépissé ou présentez la référence CRAA-REC au guichet du laboratoire.',
    18,
    y + 10
  );
  doc.text(
    '2. Veillez à ce que vos échantillons soient hermétiquement scellés et munis d’une étiquette d’origine.',
    18,
    y + 14
  );
  doc.text(
    '3. Adresse de réception : Laboratoire Principal CRAA, Av. du CRAA, Lubumbashi.',
    18,
    y + 18
  );

  y += 30;

  // Signature boxes
  doc.setDrawColor(203, 213, 225);
  doc.rect(14, y, 80, 22);
  doc.rect(pageWidth - 94, y, 80, 22);

  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Signature & Cachet du Déposant :', 18, y + 5);
  doc.text('Visa & Réception Laboratoire CRAA :', pageWidth - 90, y + 5);

  drawFooter(doc, 1, 1);

  doc.save(`Recipisse_Depot_${refNumber}.pdf`);
};

/**
 * 3. Generate and download official Lab Technical Factsheet PDF
 */
export const generateLabFactSheetPdf = (lab: Laboratory): void => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();

  drawHeader(
    doc,
    `FICHE TECHNIQUE & RÉFÉRENTIELS : ${lab.title.toUpperCase()}`,
    `Référentiel Sanitaire & Capacités Analytiques du CRAA Lubumbashi`
  );

  let y = 60;

  // Overview box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(14, y, pageWidth - 28, 28, 2, 2, 'FD');

  doc.setTextColor(15, 56, 44);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('PRÉSENTATION DU DÉPARTEMENT', 18, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(51, 65, 85);
  const splitDesc = doc.splitTextToSize(lab.fullDesc, pageWidth - 36);
  doc.text(splitDesc, 18, y + 12);

  y += 34;

  // Lead researcher & Accreditations
  doc.setFillColor(240, 249, 245);
  doc.setDrawColor(180, 220, 200);
  doc.roundedRect(14, y, pageWidth - 28, 16, 2, 2, 'FD');
  doc.setTextColor(15, 56, 44);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(`Responsable Scientifique : ${lab.leadResearcher}`, 18, y + 5.5);
  doc.text(`Référentiel & Normes : ${lab.accreditation}`, 18, y + 10.5);
  doc.text(`Délai Moyen d'Analyse : ${lab.turnaroundTime}`, 120, y + 5.5);

  y += 22;

  // Capabilities
  doc.setFillColor(15, 56, 44);
  doc.rect(14, y, pageWidth - 28, 7, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('PARAMÈTRES & CAPACITÉS D’ANALYSE', 18, y + 4.5);
  y += 7;

  lab.capabilities.forEach((cap) => {
    doc.setFillColor(255, 255, 255);
    doc.rect(14, y, pageWidth - 28, 6, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.line(14, y + 6, pageWidth - 14, y + 6);

    doc.setTextColor(30, 41, 59);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(`✓  ${cap}`, 18, y + 4.5);
    y += 6;
  });

  y += 6;

  // Equipment
  doc.setFillColor(15, 56, 44);
  doc.rect(14, y, pageWidth - 28, 7, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('ÉQUIPEMENTS SCIENTIFIQUES & TECHNOLOGIES DE POINTE', 18, y + 4.5);
  y += 7;

  lab.equipment.forEach((eq) => {
    doc.setFillColor(255, 255, 255);
    doc.rect(14, y, pageWidth - 28, 6, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.line(14, y + 6, pageWidth - 14, y + 6);

    doc.setTextColor(30, 41, 59);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(`•  ${eq}`, 18, y + 4.5);
    y += 6;
  });

  drawFooter(doc, 1, 1);
  doc.save(`Fiche_Technique_${lab.id}_CRAA.pdf`);
};

/**
 * 4. Generate and download official Scientific Article / Bulletin PDF
 */
export const generateArticlePdf = (article: NewsArticle): void => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();

  drawHeader(
    doc,
    'BULLETIN SCIENTIFIQUE & PUBLICATION DE RECHERCHE',
    `Publication Officielle CRAA RDC • ${article.date}`
  );

  let y = 60;

  // Article Title
  doc.setTextColor(15, 56, 44);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  const splitTitle = doc.splitTextToSize(article.title, pageWidth - 28);
  doc.text(splitTitle, 14, y);
  y += splitTitle.length * 6 + 3;

  // Metadata line
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.text(`Auteur : ${article.author} • Catégorie : ${article.category} • Date : ${article.date}`, 14, y);
  y += 8;

  // Summary box
  doc.setFillColor(240, 249, 245);
  doc.setDrawColor(180, 220, 200);
  doc.roundedRect(14, y, pageWidth - 28, 16, 2, 2, 'FD');
  doc.setTextColor(15, 56, 44);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('RÉSUMÉ EXÉCUTIF :', 18, y + 5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  const splitSummary = doc.splitTextToSize(article.summary, pageWidth - 36);
  doc.text(splitSummary, 18, y + 9.5);
  y += 22;

  // Content paragraphs
  article.content.forEach((paragraph) => {
    doc.setTextColor(30, 41, 59);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    const splitP = doc.splitTextToSize(paragraph, pageWidth - 28);
    doc.text(splitP, 14, y);
    y += splitP.length * 4.5 + 4;
  });

  drawFooter(doc, 1, 1);
  doc.save(`Bulletin_CRAA_${article.id}.pdf`);
};
