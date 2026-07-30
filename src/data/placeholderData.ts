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

export type ProjectPlaceholder = Project & {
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

export type CapabilityPlaceholder = Service & {
  code: string;
  summary: string;
  features: string[];
  metricsSpec: string;
  iconName: string;
};

export type IndustryPlaceholder = Industry & {
  code: string;
  imagePlaceholder: string;
};

export type TestimonialPlaceholder = Testimonial & {
  quotePlaceholder: string;
  sectorGroup: string;
};

// Map CMS Relational Store to Legacy View Interfaces Seamlessly
export const PLACEHOLDER_PROJECTS: ProjectPlaceholder[] = PROJECTS_STORE.map((p, idx) => ({
  ...p,
  code: `0${idx + 1}`,
  category: p.title.includes('Monolith')
    ? 'Spatial Architecture'
    : p.title.includes('Matrix')
    ? 'Real-Time Light'
    : p.title.includes('Soundfield')
    ? 'Spatial Audio Architecture'
    : p.title.includes('Haptic')
    ? 'Sensory Materials'
    : 'Interactive Environments',
  heroImage: p.heroMedia.url,
  videoPlaceholder: p.videoMedia?.url,
  galleryImages: p.galleryMedia.map((m) => m.url),
  description: p.overview,
  fullStory: p.overview,
  challengePlaceholder: p.challenge,
  solutionPlaceholder: p.solution,
  technicalStack: p.technologyIds.map((t) => (t.includes('kinetic') ? 'Kinetic Hardware' : t.includes('volumetric') ? 'Volumetric Light' : t.includes('wavefield') ? 'Wavefield Audio' : 'Realtime Shaders')),
}));

export const PLACEHOLDER_CAPABILITIES: CapabilityPlaceholder[] = SERVICES_STORE.map((s, idx) => ({
  ...s,
  code: `0${idx + 1}`,
  summary: s.description,
  features: s.process,
  metricsSpec: idx === 0 ? 'Sub-millisecond Precision Standard' : idx === 1 ? '240 FPS Latency Benchmark' : '64+ Discrete Soundfields',
  iconName: idx === 0 ? 'Box' : idx === 1 ? 'Cpu' : 'Waves',
}));

export const PLACEHOLDER_INDUSTRIES: IndustryPlaceholder[] = INDUSTRIES_STORE.map((i, idx) => ({
  ...i,
  code: `0${idx + 1}`,
  imagePlaceholder: i.coverImage,
}));

export const PLACEHOLDER_TESTIMONIALS: TestimonialPlaceholder[] = TESTIMONIALS_STORE.map((t) => ({
  ...t,
  quotePlaceholder: t.quote,
  sectorGroup: t.clientId === 'client-global-arch' ? 'Global Architectural Group' : 'Luxury Retail Group',
}));

export const STUDIO_METRICS = [
  { label: 'Global Installations', value: '18+', unit: 'Sites' },
  { label: 'Response Precision', value: '< 0.4', unit: 'ms' },
  { label: 'Operational Permanence', value: '99.99', unit: '%' },
  { label: 'Custom Systems Engineering', value: '100', unit: '%' },
];

export const LOGO_PLACEHOLDERS = [
  { id: 'logo-1', name: 'Architectural Group A' },
  { id: 'logo-2', name: 'Design Collective B' },
  { id: 'logo-3', name: 'Cultural Foundation C' },
  { id: 'logo-4', name: 'Luxury Group D' },
  { id: 'logo-5', name: 'Mobility Lab E' },
  { id: 'logo-6', name: 'Innovation Studio F' },
];
