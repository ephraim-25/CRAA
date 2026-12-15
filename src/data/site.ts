/**
 * Coordonnées et identité en ligne du CRAA.
 * Source unique de vérité : tout le site doit importer depuis ce fichier.
 * En attente de confirmation officielle (domaine, numéros, emails).
 */
export const CRAA_SITE = {
  name: 'CRAA — Centre de Recherche en Agro-Alimentaire',
  shortName: 'CRAA',
  domain: 'craa.cd',
  url: 'https://craa.cd',
  email: 'contact@craa.cd',
  directionEmail: 'direction@craa.cd',
  phone: '+243 81 234 5678',
  phoneSecondary: '+243 99 700 0000',
  phoneDisplay: '+243 81 234 5678 / +243 99 700 0000',
  address: 'Avenue du CRAA, Lubumbashi, Haut-Katanga, RDC',
  kinshasaOffice: 'Gombe, Kinshasa, RDC',
} as const;
