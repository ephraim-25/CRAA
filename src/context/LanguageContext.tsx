import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'fr' | 'en';

export interface Translations {
  nav: {
    about: string;
    labs: string;
    research: string;
    news: string;
    contact: string;
    requestAnalysis: string;
    downloadBrochure: string;
  };
  hero: {
    title: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  stats: {
    stat1Label: string;
    stat1Desc: string;
    stat2Label: string;
    stat2Desc: string;
    stat3Label: string;
    stat3Desc: string;
    stat4Label: string;
    stat4Desc: string;
  };
  director: {
    title: string;
    role: string;
    quote: string;
    p1: string;
  };
  labs: {
    title: string;
    desc: string;
    detailsBtn: string;
  };
  research: {
    title: string;
    desc: string;
    impactLabel: string;
    innovationsLabel: string;
  };
  news: {
    title: string;
    desc: string;
    readMore: string;
    viewAll: string;
    viewLess: string;
    closeBtn: string;
    shareBtn: string;
    copied: string;
  };
  brochure: {
    badge: string;
    title: string;
    desc: string;
    downloadBtn: string;
    previewBtn: string;
    modalTitle: string;
    pages: string;
    size: string;
    format: string;
    summary: string;
    successMsg: string;
    closeBtn: string;
  };
  footer: {
    aboutDesc: string;
    tutelage: string;
    linksTitle: string;
    contactTitle: string;
    copyright: string;
    rights: string;
  };
}

export const translationsData: Record<Language, Translations> = {
  fr: {
    nav: {
      about: 'Le Centre',
      labs: 'Laboratoires',
      research: 'Recherche',
      news: 'Actualités',
      contact: 'Contact',
      requestAnalysis: 'Demander une analyse',
      downloadBrochure: 'Brochure PDF',
    },
    hero: {
      title: 'L’Excellence Scientifique au Service de la Sécurité Alimentaire',
      description: 'Le CRAA garantit la salubrité des denrées, certifie la conformité des productions locales et accompagne les industriels congolais.',
      ctaPrimary: 'Demander une analyse',
      ctaSecondary: 'Voir les tarifs',
    },
    stats: {
      stat1Label: "Ans d'Expertise",
      stat1Desc: 'Pionnier de la recherche agroalimentaire en RDC',
      stat2Label: 'Analyses Certifiées / An',
      stat2Desc: 'Échantillons testés sous protocoles stricts de contrôle qualité',
      stat3Label: 'Brevets & Formulations',
      stat3Desc: 'Technologies et procédés de panification développés',
      stat4Label: 'PME & Coopératives',
      stat4Desc: 'Entreprises accompagnées vers la certification et la mise en marché',
    },
    director: {
      title: 'Mot du Directeur Général',
      role: 'Directeur Général du CRAA',
      quote: 'Notre mission est de bâtir un pont solide et durable entre l’excellence de la recherche universitaire et la compétitivité de nos industries agroalimentaires nationales.',
      p1: 'Le Centre de Recherche en Agro-Alimentaire (CRAA) s’affirme aujourd’hui comme le pilier scientifique incontournable de la souveraineté alimentaire et de l’innovation agro-industrielle en République Démocratique du Congo.',
    },
    labs: {
      title: 'Nos Laboratoires de Recherche & Services Analytiques',
      desc: 'Découvrez nos 4 unités techniques équipées pour répondre aux exigences des normes internationales et certifier vos denrées alimentaires.',
      detailsBtn: 'Détails',
    },
    research: {
      title: 'Pôles de Recherche & Innovations Stratégiques',
      desc: 'Pour soutenir la politique d’industrialisation de la RD Congo, le CRAA concentre ses travaux sur les cultures vivrières à fort potentiel de substitution des importations.',
      impactLabel: 'Impact Cible & Retombées :',
      innovationsLabel: 'Innovations & Résultats de Recherche Validés :',
    },
    news: {
      title: 'Actualités & Publications',
      desc: 'Communiqués, avancées de la recherche et publications officielles du CRAA.',
      readMore: 'Lire la suite',
      viewAll: 'Tout voir',
      viewLess: 'Réduire',
      closeBtn: 'Fermer',
      shareBtn: 'Partager l’article',
      copied: 'Lien copié dans le presse-papier !',
    },
    brochure: {
      badge: 'Document Officiel Téléchargeable',
      title: 'Brochure Institutionnelle & Guide Analytique CRAA',
      desc: 'Téléchargez le dossier de présentation officiel : nos 4 plateformes d’analyses, équipements de pointe, protocoles d’échantillonnage et grille tarifaire indicative.',
      downloadBtn: 'Télécharger la Brochure PDF',
      previewBtn: 'Consulter la Brochure en Ligne',
      modalTitle: 'Brochure Institutionnelle du CRAA (RDC)',
      pages: '2 pages A4',
      size: 'Format PDF',
      format: 'Édition Officielle 2026',
      summary: 'Dossier complet comprenant le mot du DG, la démarche d’accréditation (ISO 17025 / OCC), les fiches techniques des laboratoires et les procédures de soumission d’échantillons.',
      successMsg: 'Votre téléchargement a débuté avec succès !',
      closeBtn: 'Fermer',
    },
    footer: {
      aboutDesc: 'Le Centre de Recherche en Agro-Alimentaire (CRAA) est l’institution scientifique nationale de référence dédiée au contrôle sanitaire, aux analyses de laboratoire, à l’innovation nutritionnelle et à l’appui aux industries agroalimentaires en RD Congo.',
      tutelage: "Sous la tutelle du Ministère de l'ESURSI",
      linksTitle: 'Liens',
      contactTitle: 'Coordonnées',
      copyright: 'CRAA RDC — Centre de Recherche en Agro-Alimentaire | Établissement Scientifique sous tutelle du Ministère de l’ESURSI',
      rights: 'Sous la tutelle du Ministère de l’ESURSI (Enseignement Supérieur, Universitaire, Recherche Scientifique et Innovation)',
    },
  },
  en: {
    nav: {
      about: 'The Centre',
      labs: 'Laboratories',
      research: 'Research',
      news: 'News',
      contact: 'Contact',
      requestAnalysis: 'Request an analysis',
      downloadBrochure: 'PDF Brochure',
    },
    hero: {
      title: 'Scientific Excellence Dedicated to Food Safety',
      description: 'CRAA certifies local food safety, inspects domestic production compliance, and empowers Congolese agri-food industries.',
      ctaPrimary: 'Request an analysis',
      ctaSecondary: 'View pricing',
    },
    stats: {
      stat1Label: 'Years of Expertise',
      stat1Desc: 'Pioneer of agri-food research in DR Congo',
      stat2Label: 'Certified Analyses / Year',
      stat2Desc: 'Samples tested under strict quality control protocols',
      stat3Label: 'Patents & Formulations',
      stat3Desc: 'Technologies and baking processes developed',
      stat4Label: 'SMEs & Cooperatives',
      stat4Desc: 'Enterprises supported toward certification and market access',
    },
    director: {
      title: 'Message from the Director General',
      role: 'Director General of CRAA',
      quote: 'Our mission is to build a robust and lasting bridge between scientific university research excellence and the competitiveness of our domestic agri-food industries.',
      p1: 'The Food and Agricultural Research Center (CRAA) stands today as a central scientific pillar for food security, research excellence, and agro-industrial innovation across the Democratic Republic of the Congo.',
    },
    labs: {
      title: 'Our Research Laboratories & Testing Services',
      desc: 'Discover our 4 specialized technical units equipped to satisfy stringent international requirements and certify your food products.',
      detailsBtn: 'Details',
    },
    research: {
      title: 'Research Hubs & Strategic Innovations',
      desc: 'To support DR Congo’s industrialization agenda, CRAA concentrates its research on high-impact crops replacing imports and creating added value.',
      impactLabel: 'Targeted Economic Impact:',
      innovationsLabel: 'Validated Innovations & Research Results:',
    },
    news: {
      title: 'News & Publications',
      desc: 'Press releases, research breakthroughs and official CRAA publications.',
      readMore: 'Read more',
      viewAll: 'View all',
      viewLess: 'Show less',
      closeBtn: 'Close',
      shareBtn: 'Share Article',
      copied: 'Link copied to clipboard!',
    },
    brochure: {
      badge: 'Downloadable Official Document',
      title: 'CRAA Institutional Brochure & Analytical Guide',
      desc: 'Download our official presentation dossier: our 4 analytical platforms, state-of-the-art instruments, sampling guidelines, and standard price sheet.',
      downloadBtn: 'Download PDF Brochure',
      previewBtn: 'View Brochure Online',
      modalTitle: 'CRAA Institutional Brochure (DRC)',
      pages: '2 Pages A4',
      size: 'PDF Format',
      format: 'Official 2026 Edition',
      summary: 'Comprehensive guide including DG address, the ISO 17025 / OCC accreditation pathway, laboratory fact sheets, and analytical sample submission guidelines.',
      successMsg: 'Your download has started successfully!',
      closeBtn: 'Close',
    },
    footer: {
      aboutDesc: 'The Food and Agricultural Research Center (CRAA) is the premier national scientific institution dedicated to food safety testing, laboratory analytics, nutritional innovation, and agri-industry development in DR Congo.',
      tutelage: 'Under the Authority of the Ministry of ESURSI',
      linksTitle: 'Links',
      contactTitle: 'Contacts',
      copyright: 'CRAA DRC — Food and Agricultural Research Center | Scientific Institution under the Authority of the Ministry of ESURSI',
      rights: 'Under the Authority of the Ministry of ESURSI (Higher Education, University, Scientific Research and Innovation)',
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('fr');

  React.useEffect(() => {
    document.documentElement.lang = language;
    if (language === 'en') {
      document.title = 'CRAA | Food & Agricultural Research Center - Lubumbashi (DRC)';
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Official Scientific Research Institution in the DRC: accreditation-ready microbiological and physico-chemical analysis, food safety testing, R&D innovation, and tech transfer.'
        );
      }
    } else {
      document.title = 'CRAA | Centre de Recherche en Agro-Alimentaire - Lubumbashi (RDC)';
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Établissement public d\'excellence scientifique en RDC : Analyses microbiologiques et physico-chimiques accréditables, contrôle qualité des denrées, recherche & innovation agroalimentaire, transfert technologique et formation.'
        );
      }
    }
  }, [language]);

  const value = {
    language,
    setLanguage,
    t: translationsData[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
