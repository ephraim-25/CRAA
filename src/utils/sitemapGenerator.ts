import {
  CRAA_LABORATORIES,
  CRAA_RESEARCH_POLES,
  CRAA_NEWS,
  CRAA_MEDIA,
} from '../data/craaData';

export interface SitemapEntry {
  url: string;
  lastMod: string;
  changeFreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
  title: string;
  category: string;
}

/**
 * Generates structured list of all canonical URLs and hash routes dynamically
 * from the live dataset (laboratories, research poles, articles, media, sections).
 */
export function getDynamicSitemapEntries(): SitemapEntry[] {
  const baseUrl = 'https://craa.cd';
  const today = new Date().toISOString().split('T')[0];

  const staticSections: SitemapEntry[] = [
    {
      url: `${baseUrl}/`,
      lastMod: today,
      changeFreq: 'daily',
      priority: 1.0,
      title: 'Accueil & Direction Générale du CRAA',
      category: 'Général',
    },
    {
      url: `${baseUrl}/#laboratoires`,
      lastMod: today,
      changeFreq: 'weekly',
      priority: 0.9,
      title: 'Laboratoires & Services d’Analyse',
      category: 'Laboratoires',
    },
    {
      url: `${baseUrl}/#recherche`,
      lastMod: today,
      changeFreq: 'weekly',
      priority: 0.85,
      title: 'Pôles de Recherche & R&D',
      category: 'Recherche',
    },
    {
      url: `${baseUrl}/#news`,
      lastMod: today,
      changeFreq: 'daily',
      priority: 0.8,
      title: 'Actualités & Publications Scientifiques',
      category: 'Actualités',
    },
    {
      url: `${baseUrl}/#medias`,
      lastMod: today,
      changeFreq: 'weekly',
      priority: 0.75,
      title: 'Vidéothèque & Bulletins CRAA',
      category: 'Médias',
    },
    {
      url: `${baseUrl}/#partenaires`,
      lastMod: today,
      changeFreq: 'monthly',
      priority: 0.75,
      title: 'Partenaires Institutionnels, Tutelle ESURSI & OCC',
      category: 'Partenariats',
    },
    {
      url: `${baseUrl}/#flux-social`,
      lastMod: today,
      changeFreq: 'daily',
      priority: 0.7,
      title: 'Flux Social & Déclarations Officielles',
      category: 'Communication',
    },
    {
      url: `${baseUrl}/#citations`,
      lastMod: today,
      changeFreq: 'monthly',
      priority: 0.65,
      title: 'Vision Stratégique & Citations',
      category: 'Institutionnel',
    },
    {
      url: `${baseUrl}/#contact`,
      lastMod: today,
      changeFreq: 'monthly',
      priority: 0.8,
      title: 'Contact, Accès & Localisation Lubumbashi',
      category: 'Contact',
    },
  ];

  // Dynamic Laboratory pages
  const labEntries: SitemapEntry[] = CRAA_LABORATORIES.map((lab) => ({
    url: `${baseUrl}/#lab-${lab.id}`,
    lastMod: today,
    changeFreq: 'weekly',
    priority: 0.85,
    title: `Laboratoire : ${lab.title}`,
    category: 'Laboratoire Spécialisé',
  }));

  // Dynamic Research Poles
  const poleEntries: SitemapEntry[] = CRAA_RESEARCH_POLES.map((pole) => ({
    url: `${baseUrl}/#pole-${pole.id}`,
    lastMod: today,
    changeFreq: 'monthly',
    priority: 0.8,
    title: `Pôle R&D : ${pole.title}`,
    category: 'Pôle de Recherche',
  }));

  // Dynamic News Articles
  const newsEntries: SitemapEntry[] = CRAA_NEWS.map((article) => ({
    url: `${baseUrl}/#article-${article.id}`,
    lastMod: today,
    changeFreq: 'monthly',
    priority: 0.75,
    title: `Article : ${article.title}`,
    category: 'Publication Scientifique',
  }));

  // Dynamic Media Items
  const mediaEntries: SitemapEntry[] = CRAA_MEDIA.map((item) => ({
    url: `${baseUrl}/#media-${item.id}`,
    lastMod: today,
    changeFreq: 'monthly',
    priority: 0.7,
    title: `Média : ${item.title}`,
    category: 'Média & Document',
  }));

  return [
    ...staticSections,
    ...labEntries,
    ...poleEntries,
    ...newsEntries,
    ...mediaEntries,
  ];
}

/**
 * Generates XML string representation of the sitemap
 */
export function generateDynamicSitemapXml(): string {
  const entries = getDynamicSitemapEntries();

  const xmlUrls = entries
    .map(
      (entry) => `  <url>
    <loc>${entry.url}</loc>
    <lastmod>${entry.lastMod}</lastmod>
    <changefreq>${entry.changeFreq}</changefreq>
    <priority>${entry.priority.toFixed(2)}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${xmlUrls}
</urlset>`;
}
