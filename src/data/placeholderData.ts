import {
  PROJECTS_STORE,
  SERVICES_STORE,
  INDUSTRIES_STORE,
  TESTIMONIALS_STORE,
  Project,
  Service,
  Industry,
  Testimonial,
} from '@/content/cmsEngine';

export type AcemetricsProject = Project & {
  category: string;
  heroImage: string;
  videoPlaceholder?: string;
  galleryImages: string[];
  description: string;
  fullStory?: string;
  challengePlaceholder: string;
  solutionPlaceholder: string;
  code: string;
  technicalStack: string[];
};

export type AcemetricsCapability = Service & {
  code: string;
  summary: string;
  features: string[];
  metricsSpec: string;
  iconName: string;
};

export type AcemetricsIndustry = Industry & {
  code: string;
  imagePlaceholder: string;
};

export type AcemetricsTestimonial = Testimonial & {
  quotePlaceholder: string;
  sectorGroup: string;
};

// Production Acemetrics Model Mappings
export const ACEMETRICS_PROJECTS: AcemetricsProject[] = PROJECTS_STORE.map((p, idx) => ({
  ...p,
  code: `0${idx + 1}`,
  category: p.title.includes('Water') || p.title.includes('Monolith') || p.title.includes('Stage')
    ? 'Spatial Architecture'
    : p.title.includes('Light') || p.title.includes('Matrix') || p.title.includes('Shaders') || p.title.includes('Tunnel')
    ? 'Real-Time Light'
    : p.title.includes('Audio') || p.title.includes('Soundfield') || p.title.includes('Healing') || p.title.includes('Spa')
    ? 'Spatial Audio Architecture'
    : p.title.includes('Floor') || p.title.includes('Haptic') || p.title.includes('Kids') || p.title.includes('Surface')
    ? 'Sensory Materials'
    : 'Interactive Environments',
  heroImage: p.heroMedia.url,
  videoPlaceholder: p.videoMedia?.url,
  galleryImages: p.galleryMedia.map((m) => m.url),
  description: p.overview,
  fullStory: p.overview,
  challengePlaceholder: p.challenge,
  solutionPlaceholder: p.solution,
  technicalStack: (p.hardwareUsed || []).slice(0, 3).concat((p.softwareUsed || []).slice(0, 2)),
}));

export const ACEMETRICS_CAPABILITIES: AcemetricsCapability[] = SERVICES_STORE.map((s, idx) => ({
  ...s,
  code: `0${idx + 1}`,
  summary: s.description,
  features: s.process,
  metricsSpec: idx === 0 ? 'Sub-millisecond Precision Standard' : idx === 1 ? '240 FPS Latency Benchmark' : '64+ Discrete Soundfields',
  iconName: idx === 0 ? 'Box' : idx === 1 ? 'Cpu' : 'Waves',
}));

export const ACEMETRICS_INDUSTRIES: AcemetricsIndustry[] = INDUSTRIES_STORE.map((i, idx) => ({
  ...i,
  code: `0${idx + 1}`,
  imagePlaceholder: i.coverImage,
}));

export const ACEMETRICS_TESTIMONIALS: AcemetricsTestimonial[] = TESTIMONIALS_STORE.map((t) => ({
  ...t,
  quotePlaceholder: t.quote,
  sectorGroup: 'Acemetrics Client Partner',
}));

export const ACEMETRICS_CLIENT_LOGOS = [
  { id: 'logo-1', name: 'Lulu Retail Group' },
  { id: 'logo-2', name: 'National Heritage Trust' },
  { id: 'logo-3', name: 'Apex Tech Parks' },
  { id: 'logo-4', name: 'Lumina Luxury Group' },
  { id: 'logo-5', name: 'AeroTransit Global' },
  { id: 'logo-6', name: 'Horizon Health Systems' },
];

export const STUDIO_METRICS = [
  { label: 'Global Permanent Sites', value: '30+', unit: 'Sites' },
  { label: 'Response Latency', value: '< 0.4', unit: 'ms' },
  { label: 'Operational Permanence', value: '99.99', unit: '%' },
  { label: 'Custom Precision Systems', value: '100', unit: '%' },
];

// Backwards-Compatible Export Aliases
export type ProjectPlaceholder = AcemetricsProject;
export type CapabilityPlaceholder = AcemetricsCapability;
export type IndustryPlaceholder = AcemetricsIndustry;
export type TestimonialPlaceholder = AcemetricsTestimonial;

export const PLACEHOLDER_PROJECTS = ACEMETRICS_PROJECTS;
export const PLACEHOLDER_CAPABILITIES = ACEMETRICS_CAPABILITIES;
export const PLACEHOLDER_INDUSTRIES = ACEMETRICS_INDUSTRIES;
export const PLACEHOLDER_TESTIMONIALS = ACEMETRICS_TESTIMONIALS;
export const LOGO_PLACEHOLDERS = ACEMETRICS_CLIENT_LOGOS;
