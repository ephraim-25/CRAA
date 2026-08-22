import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'fr' | 'en';

export interface Translations {
  topBar: {
    tutelage: string;
    phone: string;
    email: string;
    location: string;
    langFr: string;
    langEn: string;
    themeLight: string;
    themeDark: string;
  };
  nav: {
    home: string;
    about: string;
    labs: string;
    research: string;
    news: string;
    media: string;
    social: string;
    quotes: string;
    contact: string;
    requestAnalysis: string;
    downloadBrochure: string;
    searchPlaceholder: string;
  };
  hero: {
    slide1Tag: string;
    slide1Title: string;
    slide1Subtitle: string;
    slide1Desc: string;
    slide2Tag: string;
    slide2Title: string;
    slide2Subtitle: string;
    slide2Desc: string;
    slide3Tag: string;
    slide3Title: string;
    slide3Subtitle: string;
    slide3Desc: string;
    primaryBtn1: string;
    secondaryBtn1: string;
    primaryBtn2: string;
    secondaryBtn2: string;
    primaryBtn3: string;
    secondaryBtn3: string;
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
    badge: string;
    title: string;
    role: string;
    quote: string;
    p1: string;
    p2: string;
    p3: string;
    pillar1: string;
    pillar2: string;
    pillar3: string;
    pillar4: string;
    btnPublications: string;
    btnContact: string;
  };
  labs: {
    badge: string;
    title: string;
    desc: string;
    filterAll: string;
    filterMicrobio: string;
    filterPhysico: string;
    filterTech: string;
    detailsBtn: string;
    orderBtn: string;
    bannerTitle: string;
    bannerDesc: string;
    bannerBtn: string;
    hoverHint: string;
  };
  research: {
    badge: string;
    title: string;
    desc: string;
    impactLabel: string;
    innovationsLabel: string;
    partnersLabel: string;
  };
  news: {
    badge: string;
    title: string;
    desc: string;
    readMore: string;
    publishedOn: string;
    filterAll: string;
    filterRD: string;
    filterEquipment: string;
    filterPartnership: string;
    filterSafety: string;
    modalTitle: string;
    keyPoints: string;
    author: string;
    closeBtn: string;
    shareBtn: string;
    copied: string;
  };
  media: {
    badge: string;
    title: string;
    desc: string;
    tabAll: string;
    tabVideo: string;
    tabBulletin: string;
    tabArticle: string;
    watchVideo: string;
    downloadPdf: string;
    readArticle: string;
    youtubeBadge: string;
    youtubeTitle: string;
    youtubeDesc: string;
    youtubeBtn: string;
  };
  quotes: {
    badge: string;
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
    aboutTitle: string;
    aboutDesc: string;
    tutelage: string;
    brochureCtaTitle: string;
    brochureCtaDesc: string;
    brochureCtaBtn: string;
    newsletterTitle: string;
    newsletterDesc: string;
    newsletterPlaceholder: string;
    newsletterBtn: string;
    newsletterSuccess: string;
    newsletterError: string;
    newsletterConsent: string;
    partnersTitle: string;
    labsTitle: string;
    contactTitle: string;
    copyright: string;
    rights: string;
  };
  assistant: {
    badge: string;
    title: string;
    placeholder: string;
    send: string;
    quickHelp: string;
  };
}

export const translationsData: Record<Language, Translations> = {
  fr: {
    topBar: {
      tutelage: "Sous la tutelle du Ministère de l'ESURSI",
      phone: '+243 81 234 5678 / +243 99 700 0000',
      email: 'contact@craa-rdc.org',
      location: 'Lubumbashi & Kinshasa, RDC',
      langFr: 'FR',
      langEn: 'EN',
      themeLight: 'Mode Clair',
      themeDark: 'Mode Sombre',
    },
    nav: {
      home: 'Accueil',
      about: 'Mot du DG',
      labs: 'Laboratoires & Analyses',
      research: 'Pôles R&D',
      news: 'Actualités',
      media: 'Médias & Publications',
      social: 'Flux Officiel',
      quotes: 'Vision',
      contact: 'Contact',
      requestAnalysis: 'Demande d’Analyse',
      downloadBrochure: 'Brochure PDF',
      searchPlaceholder: 'Rechercher une analyse, paramètre, labo...',
    },
    hero: {
      slide1Tag: 'Centre National de Référence',
      slide1Title: 'L’Excellence Scientifique au Service de la Sécurité Alimentaire',
      slide1Subtitle: 'Analyses de pointe, microbiologie et contrôle qualité aux normes internationales (ISO 17025).',
      slide1Desc: 'Le CRAA garantit la salubrité des denrées, certifie la conformité des productions locales et accompagne les industriels congolais.',
      slide2Tag: 'Valorisation & Substitution des Importations',
      slide2Title: 'Recherche & Innovation pour les PME & Industries',
      slide2Subtitle: 'Formulation de farines composées panifiables (Manioc HQCF, Maïs, Soja) et bioproduits.',
      slide2Desc: 'Des programmes R&D dédiés à la réduction des importations alimentaires et à l’autonomie nutritionnelle de la RDC.',
      slide3Tag: 'Contrôle Sanitaire & Accréditation',
      slide3Title: 'Assistance Technique & Homologation OCC / SADC',
      slide3Subtitle: 'Certification, détection des mycotoxines HPLC et accompagnement HACCP.',
      slide3Desc: 'Une équipe de chercheurs docteurs et ingénieurs équipés d’appareillages modernes au cœur de Lubumbashi.',
      primaryBtn1: 'Demander une Analyse',
      secondaryBtn1: 'Explorer nos Laboratoires',
      primaryBtn2: 'Découvrir nos Pôles R&D',
      secondaryBtn2: 'Grille Tarifaire Indicative',
      primaryBtn3: 'Soumettre un Échantillon',
      secondaryBtn3: 'Consulter nos Publications',
    },
    stats: {
      stat1Label: 'Échantillons Analysés / An',
      stat1Desc: 'Contrôles microbiologiques, physico-chimiques et toxicologiques rigoureux',
      stat2Label: 'Laboratoires Spécialisés',
      stat2Desc: 'Microbiologie, Physico-Chimie, HPLC, Technologie Céréalière & Eaux',
      stat3Label: 'Chercheurs & Ingénieurs',
      stat3Desc: 'Docteurs en sciences agroalimentaires, biochimistes et technologues',
      stat4Label: 'Entreprises & PME Accompagnées',
      stat4Desc: 'Minoteries, boulangeries, brasseries, coopératives et fermes agropastorales',
    },
    director: {
      badge: 'Direction Générale',
      title: 'Mot du Directeur Général',
      role: 'Directeur Général du CRAA',
      quote: 'Notre mission est de bâtir un pont solide et durable entre l’excellence de la recherche universitaire et la compétitivité de nos industries agroalimentaires nationales.',
      p1: 'Le Centre de Recherche en Agro-Alimentaire (CRAA) s’affirme aujourd’hui comme le pilier scientifique incontournable de la souveraineté alimentaire et de l’innovation agro-industrielle en République Démocratique du Congo.',
      p2: 'Pleinement aligné sur les orientations stratégiques du Ministère de l’ESURSI (Enseignement Supérieur, Universitaire, Recherche Scientifique et Innovation) et la vision du Gouvernement, le CRAA mobilise ses laboratoires de pointe et ses chercheurs pour accompagner les minoteries, boulangeries, coopératives agricoles et transformateurs vers la certification et la compétitivité.',
      p3: 'La substitution des importations par des farines locales panifiables (Manioc HQCF, Maïs, Soja), la valorisation des innovations de laboratoire et l’éradication des risques de mycotoxines constituent nos priorités d’action immédiates.',
      pillar1: 'Analyses accréditées & Contrôle OCC',
      pillar2: 'Transfert technologique vers les PME',
      pillar3: 'Valorisation des cultures locales',
      pillar4: 'Formation continue des cadres techniques',
      btnPublications: 'Voir les Travaux & Publications',
      btnContact: 'Contacter la Direction',
    },
    labs: {
      badge: 'Plateformes Analytiques de Haute Précision',
      title: 'Nos Laboratoires de Recherche & Services Analytiques',
      desc: 'Découvrez nos 4 unités techniques accréditables équipées pour répondre aux exigences des normes internationales et certifier vos denrées alimentaires.',
      filterAll: 'Tous les Laboratoires',
      filterMicrobio: 'Microbiologie',
      filterPhysico: 'Physico-Chimie',
      filterTech: 'R&D / Technologie',
      detailsBtn: 'Détails & Équipements',
      orderBtn: 'Commander une analyse',
      bannerTitle: 'Besoin d’un bulletin d’analyse certifié pour l’OCC ou l’Export ?',
      bannerDesc: 'Nos ingénieurs vous accompagnent dans le prélèvement, la préparation et la délivrance de certificats officiels reconnus en RDC et dans l’espace SADC.',
      bannerBtn: 'Estimer le coût de mes analyses',
      hoverHint: 'Cliquez pour explorer les protocoles & équipements',
    },
    research: {
      badge: 'Filières Prioritaires & R&D Appliquée',
      title: 'Pôles de Recherche & Innovations Stratégiques',
      desc: 'Pour soutenir la politique d’industrialisation de la RD Congo, le CRAA concentre ses travaux sur les cultures vivrières à fort potentiel de substitution des importations.',
      impactLabel: 'Impact Cible & Retombées :',
      innovationsLabel: 'Innovations & Résultats de Recherche Validés :',
      partnersLabel: 'Partenaires et Bénéficiaires :',
    },
    news: {
      badge: 'Actualités & Avancées Scientifiques',
      title: 'Dernières Avancées & Nouvelles de la Recherche',
      desc: 'Suivez les percées technologiques de nos chercheurs, les mises en service d’équipements et les partenariats stratégiques du CRAA.',
      readMore: 'Lire le communiqué complet',
      publishedOn: 'Publié le',
      filterAll: 'Toutes les actualités',
      filterRD: 'R&D & Panification',
      filterEquipment: 'Équipements & Labs',
      filterPartnership: 'Tutelle & Partenariats',
      filterSafety: 'Sécurité Sanitaire',
      modalTitle: 'Détail de l’Actualité Scientifique',
      keyPoints: 'Faits saillants & Retombées :',
      author: 'Auteur / Pôle :',
      closeBtn: 'Fermer',
      shareBtn: 'Partager l’article',
      copied: 'Lien copié dans le presse-papier !',
    },
    media: {
      badge: 'Médias, Chaîne Officielle & Publications',
      title: 'Actualités, Vidéos & Bulletins Scientifiques',
      desc: 'Suivez les interventions de la Direction Générale du CRAA, nos reportages d’immersion et téléchargez nos publications scientifiques officielles.',
      tabAll: 'Tous',
      tabVideo: 'Vidéos',
      tabBulletin: 'Bulletins PDF',
      tabArticle: 'Articles',
      watchVideo: 'Regarder l’intervention',
      downloadPdf: 'Télécharger le PDF',
      readArticle: 'Lire l’article',
      youtubeBadge: 'Chaîne Officielle YouTube',
      youtubeTitle: 'CRAA RDC - Recherche & Innovation',
      youtubeDesc: 'Abonnez-vous pour suivre nos documentaires, interventions du DG et tutoriels de transformation agroalimentaire.',
      youtubeBtn: 'Visiter la Chaîne',
    },
    quotes: {
      badge: 'Engagements & Citations Stratégiques',
    },
    brochure: {
      badge: 'Document Officiel Téléchargeable',
      title: 'Brochure Institutionnelle & Guide Analytique CRAA',
      desc: 'Téléchargez le dossier de présentation officiel : nos 4 plateformes d’analyses, équipements de pointe, protocoles d’échantillonnage et grille tarifaire indicative.',
      downloadBtn: 'Télécharger la Brochure PDF (4.8 Mo)',
      previewBtn: 'Consulter la Brochure en Ligne',
      modalTitle: 'Brochure Institutionnelle du CRAA (RDC)',
      pages: '28 Pages A4 couleur',
      size: 'Format PDF • 4.8 Mo',
      format: 'Édition Officielle 2026',
      summary: 'Dossier complet comprenant le mot du DG, les accréditations ISO 17025 / OCC, les fiches techniques des laboratoires et les procédures de soumission d’échantillons.',
      successMsg: 'Votre téléchargement a débuté avec succès !',
      closeBtn: 'Fermer',
    },
    footer: {
      aboutTitle: 'À propos du CRAA',
      aboutDesc: 'Le Centre de Recherche en Agro-Alimentaire (CRAA) est l’institution scientifique nationale de référence dédiée au contrôle sanitaire, aux analyses de laboratoire, à l’innovation nutritionnelle et à l’appui aux industries agroalimentaires en RD Congo.',
      tutelage: "Sous la tutelle du Ministère de l'ESURSI",
      brochureCtaTitle: 'Brochure Institutionnelle 2026',
      brochureCtaDesc: 'Retrouvez toutes nos capacités d’analyses et nos services dans notre brochure officielle imprimable.',
      brochureCtaBtn: 'Télécharger la Brochure (PDF)',
      newsletterTitle: 'Bulletin d’information & Veille Scientifique',
      newsletterDesc: 'Recevez nos rapports de recherche trimestriels, alertes sanitaires agroalimentaires et invitations aux colloques scientifiques du CRAA.',
      newsletterPlaceholder: 'Entrez votre adresse email professionnelle...',
      newsletterBtn: 'S’abonner',
      newsletterSuccess: 'Merci pour votre confiance ! Votre inscription à notre bulletin a été enregistrée avec succès.',
      newsletterError: 'Veuillez saisir une adresse email valide (ex: contact@societe.cd).',
      newsletterConsent: 'Vos données sont protégées. Désinscription possible à tout moment.',
      partnersTitle: 'Tutelles & Partenaires',
      labsTitle: 'Laboratoires & Services',
      contactTitle: 'Coordonnées du Siège',
      copyright: 'CRAA RDC — Centre de Recherche en Agro-Alimentaire | Établissement Scientifique sous tutelle du Ministère de l’ESURSI',
      rights: 'Sous la tutelle du Ministère de l’ESURSI (Enseignement Supérieur, Universitaire, Recherche Scientifique et Innovation)',
    },
    assistant: {
      badge: 'Assistant IA CRAA',
      title: 'Orientation Technique & Devis',
      placeholder: 'Posez votre question sur nos analyses ou normes...',
      send: 'Envoyer',
      quickHelp: 'Questions fréquentes :',
    },
  },
  en: {
    topBar: {
      tutelage: 'Under the Oversight of the Ministry of ESURSI',
      phone: '+243 81 234 5678 / +243 99 700 0000',
      email: 'contact@craa-rdc.org',
      location: 'Lubumbashi & Kinshasa, DR Congo',
      langFr: 'FR',
      langEn: 'EN',
      themeLight: 'Light Mode',
      themeDark: 'Dark Mode',
    },
    nav: {
      home: 'Home',
      about: 'DG’s Address',
      labs: 'Laboratories & Testing',
      research: 'R&D Programs',
      news: 'News',
      media: 'Media & Publications',
      social: 'Official Feed',
      quotes: 'Vision',
      contact: 'Contact',
      requestAnalysis: 'Request an Analysis',
      downloadBrochure: 'PDF Brochure',
      searchPlaceholder: 'Search for analysis, parameter, lab...',
    },
    hero: {
      slide1Tag: 'National Reference Center',
      slide1Title: 'Scientific Excellence Dedicated to Food Safety',
      slide1Subtitle: 'Cutting-edge testing, microbiology, and quality control meeting international standards (ISO 17025).',
      slide1Desc: 'CRAA certifies local food safety, inspects domestic production compliance, and empowers Congolese agri-food industries.',
      slide2Tag: 'Value Creation & Import Substitution',
      slide2Title: 'Research & Innovation for SMEs & Industries',
      slide2Subtitle: 'Formulation of fortified composite flours (HQCF Cassava, Maize, Soy) and bioproducts.',
      slide2Desc: 'Targeted R&D programs focused on reducing food import dependence and boosting nutritional sovereignty in DR Congo.',
      slide3Tag: 'Sanitary Inspection & Certification',
      slide3Title: 'Technical Support & OCC / SADC Accreditation',
      slide3Subtitle: 'Product certification, HPLC mycotoxin screening, and HACCP guidance.',
      slide3Desc: 'A specialized team of Ph.D. researchers and engineers with modern instrumentation in the heart of Lubumbashi.',
      primaryBtn1: 'Request Analysis',
      secondaryBtn1: 'Explore Laboratories',
      primaryBtn2: 'Explore R&D Programs',
      secondaryBtn2: 'View Pricing Guide',
      primaryBtn3: 'Submit a Sample',
      secondaryBtn3: 'Read Publications',
    },
    stats: {
      stat1Label: 'Samples Tested / Year',
      stat1Desc: 'Rigorous microbiological, physico-chemical, and toxicological inspections',
      stat2Label: 'Specialized Laboratories',
      stat2Desc: 'Microbiology, Physico-Chemistry, HPLC, Cereal Processing & Water Testing',
      stat3Label: 'Researchers & Engineers',
      stat3Desc: 'Ph.Ds in food science, bio-chemists, and certified laboratory technologists',
      stat4Label: 'Enterprises & SMEs Supported',
      stat4Desc: 'Flour mills, bakeries, beverage plants, agricultural cooperatives, and agro-farms',
    },
    director: {
      badge: 'Executive Direction',
      title: 'Message from the Director General',
      role: 'Director General of CRAA',
      quote: 'Our mission is to build a robust and lasting bridge between scientific university research excellence and the competitiveness of our domestic agri-food industries.',
      p1: 'The Food and Agricultural Research Center (CRAA) stands today as a central scientific pillar for food security, research excellence, and agro-industrial innovation across the Democratic Republic of the Congo.',
      p2: 'In full strategic alignment with the directives of the Ministry of ESURSI (Higher Education, University, Scientific Research and Innovation) and the Government’s vision, CRAA leverages state-of-the-art laboratories and renowned research fellows to empower flour mills, bakeries, agricultural cooperatives, and food processors toward national certification and regional competitiveness.',
      p3: 'Import substitution through local flour formulations (HQCF Cassava, Maize, Soy), university research valorization, and aflatoxin risk eradication represent our foremost priorities.',
      pillar1: 'Accredited Testing & OCC Compliance',
      pillar2: 'Technology Transfer to SMEs',
      pillar3: 'Local Crop Value Creation',
      pillar4: 'Technical Capacity Building',
      btnPublications: 'View Research & Publications',
      btnContact: 'Contact Executive Office',
    },
    labs: {
      badge: 'High-Precision Analytical Platforms',
      title: 'Our Research Laboratories & Testing Services',
      desc: 'Discover our 4 specialized technical units equipped to satisfy stringent international requirements and certify your food products.',
      filterAll: 'All Laboratories',
      filterMicrobio: 'Microbiology',
      filterPhysico: 'Physico-Chemistry',
      filterTech: 'R&D / Technology',
      detailsBtn: 'Details & Equipment',
      orderBtn: 'Order Testing',
      bannerTitle: 'Need a Certified Laboratory Certificate for OCC or Export?',
      bannerDesc: 'Our engineers guide you through sampling, preparation, and official test certificates recognized across DR Congo and the SADC region.',
      bannerBtn: 'Estimate Testing Cost',
      hoverHint: 'Click to explore test protocols & instrumentation',
    },
    research: {
      badge: 'Priority Sectors & Applied R&D',
      title: 'Research Hubs & Strategic Innovations',
      desc: 'To support DR Congo’s industrialization agenda, CRAA concentrates its research on high-impact crops replacing imports and creating added value.',
      impactLabel: 'Targeted Economic Impact:',
      innovationsLabel: 'Validated Innovations & Research Results:',
      partnersLabel: 'Partners & Beneficiaries:',
    },
    news: {
      badge: 'CRAA News & Scientific Breakthroughs',
      title: 'Latest Advances & Research News',
      desc: 'Follow technological breakthroughs from our scientists, laboratory instrumentation commissioning, and strategic CRAA partnerships.',
      readMore: 'Read Full Press Release',
      publishedOn: 'Published on',
      filterAll: 'All News',
      filterRD: 'R&D & Baking',
      filterEquipment: 'Equipment & Labs',
      filterPartnership: 'Oversight & Academia',
      filterSafety: 'Food Safety',
      modalTitle: 'Scientific News Details',
      keyPoints: 'Key Highlights & Outcomes:',
      author: 'Author / Department:',
      closeBtn: 'Close',
      shareBtn: 'Share Article',
      copied: 'Link copied to clipboard!',
    },
    media: {
      badge: 'Media, Official Channel & Publications',
      title: 'News, Video Reports & Scientific Bulletins',
      desc: 'Follow the CRAA Executive Direction speeches, field documentary reports, and download official scientific bulletins.',
      tabAll: 'All',
      tabVideo: 'Videos',
      tabBulletin: 'PDF Bulletins',
      tabArticle: 'Articles',
      watchVideo: 'Watch Video',
      downloadPdf: 'Download PDF',
      readArticle: 'Read Article',
      youtubeBadge: 'Official YouTube Channel',
      youtubeTitle: 'CRAA DRC - Research & Innovation',
      youtubeDesc: 'Subscribe to watch our documentaries, Director General keynotes, and food processing technical tutorials.',
      youtubeBtn: 'Visit Channel',
    },
    quotes: {
      badge: 'Institutional Commitments & Vision',
    },
    brochure: {
      badge: 'Downloadable Official Document',
      title: 'CRAA Institutional Brochure & Analytical Guide',
      desc: 'Download our official presentation dossier: our 4 analytical platforms, state-of-the-art instruments, sampling guidelines, and standard price sheet.',
      downloadBtn: 'Download PDF Brochure (4.8 MB)',
      previewBtn: 'View Brochure Online',
      modalTitle: 'CRAA Institutional Brochure (DRC)',
      pages: '28 Pages Full Color A4',
      size: 'PDF Format • 4.8 MB',
      format: 'Official 2026 Edition',
      summary: 'Comprehensive guide including DG address, ISO 17025 / OCC certifications, laboratory fact sheets, and analytical sample submission guidelines.',
      successMsg: 'Your download has started successfully!',
      closeBtn: 'Close',
    },
    footer: {
      aboutTitle: 'About CRAA',
      aboutDesc: 'The Food and Agricultural Research Center (CRAA) is the premier national scientific institution dedicated to food safety testing, laboratory analytics, nutritional innovation, and agri-industry development in DR Congo.',
      tutelage: 'Under the Authority of the Ministry of ESURSI',
      brochureCtaTitle: '2026 Institutional Brochure',
      brochureCtaDesc: 'Explore all our testing capabilities, accreditation standards, and services in our printable official brochure.',
      brochureCtaBtn: 'Download Brochure (PDF)',
      newsletterTitle: 'Scientific Newsletter & Regulatory Watch',
      newsletterDesc: 'Receive our quarterly research bulletins, food safety regulatory alerts, and invitations to CRAA scientific symposiums.',
      newsletterPlaceholder: 'Enter your work email address...',
      newsletterBtn: 'Subscribe',
      newsletterSuccess: 'Thank you! Your subscription to the scientific bulletin has been successfully registered.',
      newsletterError: 'Please enter a valid email address (e.g., contact@company.cd).',
      newsletterConsent: 'Your data is secured. Unsubscribe at any time.',
      partnersTitle: 'Ministries & Partners',
      labsTitle: 'Laboratories & Services',
      contactTitle: 'Headquarters Contacts',
      copyright: 'CRAA DRC — Food and Agricultural Research Center | Scientific Institution under the Authority of the Ministry of ESURSI',
      rights: 'Under the Authority of the Ministry of ESURSI (Higher Education, University, Scientific Research and Innovation)',
    },
    assistant: {
      badge: 'CRAA AI Assistant',
      title: 'Technical Orientation & Quote',
      placeholder: 'Ask your question about our laboratory tests or standards...',
      send: 'Send',
      quickHelp: 'Common topics:',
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
          'Official Scientific Research Institution in the DRC: Accredited microbiological and physico-chemical analysis, food safety testing, R&D innovation, and tech transfer.'
        );
      }
    } else {
      document.title = 'CRAA | Centre de Recherche en Agro-Alimentaire - Lubumbashi (RDC)';
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Établissement public d\'excellence scientifique en RDC : Analyses microbiologiques et physico-chimiques accréditées, contrôle qualité des denrées, recherche & innovation agroalimentaire, transfert technologique et formation.'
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
