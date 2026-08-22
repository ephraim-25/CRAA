export interface SlideItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  primaryBtnText: string;
  primaryBtnAction: string;
  secondaryBtnText: string;
  secondaryBtnAction: string;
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
