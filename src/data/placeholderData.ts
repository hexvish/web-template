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

// Map Relational CMS Engine Store to View Layer Models
export const PLACEHOLDER_PROJECTS: ProjectPlaceholder[] = PROJECTS_STORE.map((p, idx) => ({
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
  sectorGroup: 'Acemetrics Client Partner',
}));

export const STUDIO_METRICS = [
  { label: 'Global Permanent Sites', value: '30+', unit: 'Sites' },
  { label: 'Response Latency', value: '< 0.4', unit: 'ms' },
  { label: 'Operational Permanence', value: '99.99', unit: '%' },
  { label: 'Custom Systems Engineering', value: '100', unit: '%' },
];

export const LOGO_PLACEHOLDERS = [
  { id: 'logo-1', name: 'Lulu Retail Group' },
  { id: 'logo-2', name: 'National Heritage Trust' },
  { id: 'logo-3', name: 'Apex Tech Parks' },
  { id: 'logo-4', name: 'Lumina Luxury Group' },
  { id: 'logo-5', name: 'AeroTransit Global' },
  { id: 'logo-6', name: 'Horizon Health Systems' },
];
