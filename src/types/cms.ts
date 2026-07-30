/**
 * HEADLESS CMS CONTENT MODELS & SCHEMAS
 * Relational Data Architecture for Experiential Technology Studios.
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
}

export interface Client {
  id: string;
  slug: string;
  name: string;
  industryId: string;
  logo: string;
  website?: string;
  description: string;
  projectIds: string[];
}

export interface Technology {
  id: string;
  slug: string;
  name: string;
  category: 'Hardware' | 'Software' | 'Optical' | 'Acoustic' | 'Sensory';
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
  coordinates?: { lat: number; lng: number };
  isPrimary?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorTitle: string;
  clientId: string;
  projectId?: string;
  metricImpact: string;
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
  officeId: string;
  year: string;
  duration: string;
  status: 'Completed' | 'Permanent Exhibition' | 'In Development';
  heroMedia: MediaAsset;
  videoMedia?: MediaAsset;
  galleryMedia: MediaAsset[];
  metrics: { label: string; value: string; unit: string }[];
  technologyIds: string[];
  overview: string;
  challenge: string;
  solution: string;
  testimonialId?: string;
  relatedProjectIds: string[];
  featured: boolean;
  bentoSpan?: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
    ogImage: string;
  };
}
