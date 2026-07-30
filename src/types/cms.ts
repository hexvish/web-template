/**
 * ACEMETRICS HEADLESS CMS SCHEMAS
 * Live Production Relational Content Platform.
 */

export interface MediaAsset {
  id: string;
  url: string;
  title: string;
  altText: string;
  caption?: string;
  photographer?: string;
  copyright?: string;
  dimensions?: { width: number; height: number };
  tags?: string[];
  assetType?: 'image' | 'video';
}

export interface Client {
  id: string;
  slug: string;
  name: string;
  industryId: string;
  logo: string;
  website?: string;
  description: string;
  headquarters: string;
  projectIds: string[];
}

export interface Technology {
  id: string;
  slug: string;
  name: string;
  category: 'Hardware' | 'Software' | 'Optical' | 'Acoustic' | 'Sensory' | 'AI / Sensing';
  description: string;
  iconName?: string;
  projectIds: string[];
  serviceIds: string[];
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  description: string;
  process: string[];
  technologyIds: string[];
  industryIds: string[];
  projectIds: string[];
}

export interface Industry {
  id: string;
  slug: string;
  title: string;
  description: string;
  coverImage: string;
  useCases: string[];
  serviceIds: string[];
  projectIds: string[];
}

export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  role: string;
  photo: string;
  biography: string;
  expertise: string[];
  officeId: string;
  socials?: { twitter?: string; linkedin?: string; github?: string };
}

export interface Office {
  id: string;
  slug: string;
  city: string;
  country: string;
  district: string;
  timezone: string;
  email: string;
  isPrimary?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  authorTitle: string;
  clientId: string;
  projectId?: string;
  metricImpact: string;
}

export interface Award {
  id: string;
  title: string;
  organization: string;
  year: string;
  category: string;
  projectId: string;
}

export interface CareerRole {
  id: string;
  slug: string;
  title: string;
  department: string;
  officeId: string;
  type: 'Full-Time' | 'Contract';
  description: string;
  requirements: string[];
}

export interface DownloadItem {
  id: string;
  title: string;
  category: 'Whitepaper' | 'Technical Specs' | 'Case Study' | 'Studio Profile';
  fileSize: string;
  fileFormat: string;
  url: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  authorId: string;
  coverImage: string;
  content: string;
  tags: string[];
  relatedProjectIds?: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  clientId: string;
  industryId: string;
  serviceIds: string[];
  location: string;
  country: string;
  officeId: string;
  year: string;
  duration: string;
  status: 'Completed' | 'Permanent Exhibition' | 'In Development';
  heroMedia: MediaAsset;
  videoMedia?: MediaAsset;
  galleryMedia: MediaAsset[];
  metrics: { label: string; value: string; unit: string }[];
  technologyIds: string[];
  hardwareUsed?: string[];
  softwareUsed?: string[];
  overview: string;
  challenge: string;
  solution: string;
  experienceHighlights?: string[];
  testimonialId?: string;
  awardIds?: string[];
  relatedProjectIds: string[];
  featured: boolean;
  bentoSpan?: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
    ogImage: string;
  };
}
