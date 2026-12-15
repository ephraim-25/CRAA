export interface SlideItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  description: string;
  iconName: string;
}

export interface Laboratory {
  id: string;
  title: string;
  badge: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  image: string;
  capabilities: string[];
  equipment: string[];
  accreditation: string;
  leadResearcher: string;
  turnaroundTime: string;
}

export interface ResearchPole {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  image: string;
  keyInnovations: string[];
  targetImpact: string;
  partners: string[];
}

export interface MediaItem {
  id: string;
  type: 'video' | 'article' | 'bulletin';
  title: string;
  category: string;
  date: string;
  duration?: string;
  readTime?: string;
  thumbnail: string;
  videoUrl?: string;
  description: string;
  downloadUrl?: string;
  fileSize?: string;
}

export interface QuoteItem {
  id: string;
  author: string;
  role: string;
  quote: string;
  institution: string;
  image?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  titleEn: string;
  category: string;
  categoryEn: string;
  date: string;
  dateEn: string;
  readTime: string;
  readTimeEn: string;
  summary: string;
  summaryEn: string;
  content: string[];
  contentEn: string[];
  image: string;
  author: string;
  tags: string[];
  tagsEn: string[];
  highlight?: boolean;
}

export interface Partner {
  id: string;
  name: string;
  acronym: string;
  category: 'tutelle' | 'international' | 'academic' | 'industry';
  categoryLabel: string;
  categoryLabelEn: string;
  description: string;
  descriptionEn: string;
  logo: string;
  website?: string;
  partnershipScope: string;
  partnershipScopeEn: string;
}

export interface AnalysisRequestFormData {
  organizationName: string;
  contactPerson: string;
  email: string;
  phone: string;
  city: string;
  productType: string;
  sampleQuantity: string;
  analysisTypes: string[];
  urgency: 'standard' | 'express';
  notes: string;
}
