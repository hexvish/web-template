import {
  Project,
  Client,
  Technology,
  Industry,
  Service,
  TeamMember,
  Office,
  Testimonial,
  Article,
  MediaAsset,
} from '@/types/cms';

export type { Project, Client, Technology, Industry, Service, TeamMember, Office, Testimonial, Article, MediaAsset };

// =========================================================================
// 1. MEDIA ASSETS MODEL
// =========================================================================
export const MEDIA_STORE: Record<string, MediaAsset> = {
  'media-hero-01': {
    id: 'media-hero-01',
    url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1600&auto=format&fit=crop',
    title: 'The Kinetic Monolith Main Atrium View',
    altText: 'Kinetic light sculpture in Tokyo atrium',
    photographer: 'Sora Photography',
    copyright: 'Experiential Studio 2026',
    tags: ['Kinetic', 'Light', 'Tokyo'],
  },
  'media-hero-02': {
    id: 'media-hero-02',
    url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
    title: 'Volumetric Optical Matrix Projection',
    altText: 'Volumetric optical matrix in London atrium',
    photographer: 'Elena Vance',
    copyright: 'Experiential Studio 2026',
    tags: ['Volumetric', 'Optical', 'London'],
  },
  'media-hero-03': {
    id: 'media-hero-03',
    url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop',
    title: 'Acoustic Soundfield Pavilion Interior',
    altText: 'Wavefield sound synthesis chamber in New York',
    photographer: 'Marcus Wright',
    copyright: 'Experiential Studio 2025',
    tags: ['Audio', 'Acoustic', 'New York'],
  },
  'media-hero-04': {
    id: 'media-hero-04',
    url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1600&auto=format&fit=crop',
    title: 'Sub-Millisecond Haptic Surface',
    altText: 'Tactile floor plates in Munich mobility pavilion',
    tags: ['Haptic', 'Sensory', 'Munich'],
  },
  'media-hero-05': {
    id: 'media-hero-05',
    url: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1600&auto=format&fit=crop',
    title: 'Reactive Light Canopy Singapore',
    altText: 'Micro-LED light canopy in Singapore tower',
    tags: ['Light', 'Canopy', 'Singapore'],
  },
  'media-hero-06': {
    id: 'media-hero-06',
    url: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=1600&auto=format&fit=crop',
    title: 'Biometric Generative Tunnel Dubai',
    altText: 'Generative interactive architectural tunnel in Dubai',
    tags: ['Biometric', 'Generative', 'Dubai'],
  },
};

// =========================================================================
// 2. OFFICES MODEL
// =========================================================================
export const OFFICES_STORE: Office[] = [
  {
    id: 'off-tokyo',
    slug: 'tokyo',
    city: 'Tokyo',
    country: 'Japan',
    district: 'Minato-ku Spatial Architecture District',
    timezone: 'JST (UTC +9)',
    email: 'tokyo@experiential-studio.com',
    isPrimary: true,
  },
  {
    id: 'off-london',
    slug: 'london',
    city: 'London',
    country: 'United Kingdom',
    district: 'Shoreditch Kinetic Architecture Hub',
    timezone: 'BST (UTC +1)',
    email: 'london@experiential-studio.com',
  },
  {
    id: 'off-ny',
    slug: 'new-york',
    city: 'New York',
    country: 'USA',
    district: 'Brooklyn Spatial Research Facility',
    timezone: 'EDT (UTC -4)',
    email: 'ny@experiential-studio.com',
  },
];

// =========================================================================
// 3. CLIENTS MODEL
// =========================================================================
export const CLIENTS_STORE: Client[] = [
  {
    id: 'client-global-arch',
    slug: 'global-architectural-group',
    name: 'Global Architectural Group',
    industryId: 'ind-arch',
    logo: 'Architectural Group A',
    website: 'https://global-arch.com',
    description: 'Leading international architectural practice designing landmark urban flagships.',
    projectIds: ['proj-01'],
  },
  {
    id: 'client-luxury-retail',
    slug: 'luxury-retail-group',
    name: 'Luxury Retail Group',
    industryId: 'ind-retail',
    logo: 'Luxury Group D',
    website: 'https://luxury-retail.com',
    description: 'Premier luxury fashion & lifestyle conglomerate.',
    projectIds: ['proj-02'],
  },
  {
    id: 'client-cultural-found',
    slug: 'cultural-foundation-c',
    name: 'Cultural Foundation C',
    industryId: 'ind-arch',
    logo: 'Cultural Foundation C',
    description: 'National foundation funding public arts & museum technology.',
    projectIds: ['proj-03'],
  },
];

// =========================================================================
// 4. TECHNOLOGIES MODEL
// =========================================================================
export const TECHNOLOGIES_STORE: Technology[] = [
  {
    id: 'tech-volumetric-light',
    slug: 'volumetric-light',
    name: 'Volumetric Light Arrays',
    category: 'Optical',
    description: 'High-density multi-projection beamforming arrays generating floating light voxels in 3D space.',
    projectIds: ['proj-01', 'proj-02'],
    serviceIds: ['serv-light'],
  },
  {
    id: 'tech-wavefield-audio',
    slug: 'wavefield-synthesis',
    name: 'Wavefield Sound Synthesis',
    category: 'Acoustic',
    description: 'Spatial audio DSP algorithms placing localized virtual sound objects within millimeter precision.',
    projectIds: ['proj-03'],
    serviceIds: ['serv-audio'],
  },
  {
    id: 'tech-kinetic-actuators',
    slug: 'kinetic-actuators',
    name: 'Kinetic Hardware Actuators',
    category: 'Hardware',
    description: 'Quiet aerospace-grade servo motor arrays driving mechanical physical movement in architecture.',
    projectIds: ['proj-01', 'proj-04'],
    serviceIds: ['serv-spatial-arch'],
  },
  {
    id: 'tech-realtime-shaders',
    slug: 'realtime-shaders',
    name: 'Realtime Shader Pipelines',
    category: 'Software',
    description: 'Custom GPU fragment shaders rendering 240 FPS generative visuals synced with physical sensors.',
    projectIds: ['proj-02', 'proj-05', 'proj-06'],
    serviceIds: ['serv-light'],
  },
];

// =========================================================================
// 5. SERVICES MODEL
// =========================================================================
export const SERVICES_STORE: Service[] = [
  {
    id: 'serv-spatial-arch',
    slug: 'spatial-architecture',
    title: 'Spatial Architecture & Hardware Systems',
    description: 'Designing custom physical enclosures, kinetic actuators, and sensor arrays for permanent architectural integration.',
    process: ['Site Feasibility & CAD Modeling', 'Titanium Prototyping', 'Structural Stress Testing', 'On-Site Commissioning'],
    technologyIds: ['tech-kinetic-actuators'],
    industryIds: ['ind-arch', 'ind-retail'],
    projectIds: ['proj-01', 'proj-04'],
  },
  {
    id: 'serv-light',
    slug: 'realtime-light',
    title: 'Real-Time Light & Generative Engines',
    description: 'High-fidelity realtime rendering pipelines optimized for ultra-high pixel counts, multi-display blending, and raytracing.',
    process: ['Shader Shader Architecture', 'Frame-Sync Calibration', 'Optical Filter Testing', '240 FPS Optimization'],
    technologyIds: ['tech-volumetric-light', 'tech-realtime-shaders'],
    industryIds: ['ind-retail', 'ind-mobility'],
    projectIds: ['proj-02', 'proj-05'],
  },
  {
    id: 'serv-audio',
    slug: 'spatial-audio',
    title: 'Spatial Audio & Acoustic Engineering',
    description: 'Immersive multi-channel soundfield synthesis that places audio objects in physical space with millimeter accuracy.',
    process: ['Acoustic Ray Tracing', 'Wavefield Speaker Array Placement', 'DSP Room Tuning', 'Perceptual Calibration'],
    technologyIds: ['tech-wavefield-audio'],
    industryIds: ['ind-arch', 'ind-labs'],
    projectIds: ['proj-03'],
  },
];

// =========================================================================
// 6. INDUSTRIES MODEL
// =========================================================================
export const INDUSTRIES_STORE: Industry[] = [
  {
    id: 'ind-arch',
    slug: 'architecture-museums',
    title: 'Architecture & Museums',
    description: 'Permanent media architecture and interactive narrative installations for global cultural institutions.',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
    useCases: ['Media Architecture Facades', 'Immersive Exhibition Halls', 'Spatial Sound Pavilions'],
    serviceIds: ['serv-spatial-arch', 'serv-audio'],
    projectIds: ['proj-01', 'proj-03'],
  },
  {
    id: 'ind-retail',
    slug: 'luxury-retail',
    title: 'Luxury Flagships & Retail',
    description: 'High-touch sensory environments and responsive kinetic displays elevating physical brand spaces.',
    coverImage: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=800&auto=format&fit=crop',
    useCases: ['Kinetic Product Stages', 'Interactive Light Portals', 'Responsive Brand Sanctuaries'],
    serviceIds: ['serv-spatial-arch', 'serv-light'],
    projectIds: ['proj-01', 'proj-02'],
  },
  {
    id: 'ind-mobility',
    slug: 'automotive-mobility',
    title: 'Automotive & Mobility R&D',
    description: 'High-rate sensor telemetry, physical-digital cockpits, and real-time volumetric display systems.',
    coverImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
    useCases: ['Haptic Testing Rigs', 'Volumetric Wind-Tunnel Lights', 'Spatial Simulator Cockpits'],
    serviceIds: ['serv-light'],
    projectIds: ['proj-04'],
  },
  {
    id: 'ind-labs',
    slug: 'enterprise-labs',
    title: 'Enterprise Innovation Labs',
    description: 'Next-generation command environments, volumetric data visualization, and spatial collaboration spaces.',
    coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
    useCases: ['Telemetry Monoliths', 'Immersive Command Rooms', 'Generative Experience Centers'],
    serviceIds: ['serv-audio', 'serv-light'],
    projectIds: ['proj-02', 'proj-06'],
  },
];

// =========================================================================
// 7. TESTIMONIALS MODEL
// =========================================================================
export const TESTIMONIALS_STORE: Testimonial[] = [
  {
    id: 'test-01',
    quote: '"The physical execution and low-latency light control transformed our atrium into a living sculpture."',
    authorTitle: 'Director of Experiential Design',
    clientId: 'client-global-arch',
    projectId: 'proj-01',
    metricImpact: 'Continuous Operational Permanence',
  },
  {
    id: 'test-02',
    quote: '"Their volumetric shader engine enabled real-time spatial graphics without dropping a single frame."',
    authorTitle: 'Chief Creative Officer',
    clientId: 'client-luxury-retail',
    projectId: 'proj-02',
    metricImpact: '240 FPS Realtime Fidelity',
  },
];

// =========================================================================
// 8. PROJECTS MODEL (PRIMARY RELATIONAL ENTITY)
// =========================================================================
export const PROJECTS_STORE: Project[] = [
  {
    id: 'proj-01',
    slug: 'kinetic-monolith-tokyo',
    title: 'The Kinetic Monolith',
    subtitle: 'Tokyo, Japan',
    clientId: 'client-global-arch',
    industryId: 'ind-arch',
    serviceIds: ['serv-spatial-arch'],
    location: 'Tokyo, Japan',
    officeId: 'off-tokyo',
    year: '2026',
    duration: '14 Months',
    status: 'Permanent Exhibition',
    heroMedia: MEDIA_STORE['media-hero-01'],
    videoMedia: {
      id: 'video-01',
      url: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-fast-lines-of-light-31782-large.mp4',
      title: 'Kinetic Light Motion View',
      altText: 'Abstract kinetic light lines',
    },
    galleryMedia: [MEDIA_STORE['media-hero-01'], MEDIA_STORE['media-hero-02'], MEDIA_STORE['media-hero-03']],
    metrics: [
      { label: 'Spatial Scale', value: '1,450', unit: 'm²' },
      { label: 'Tactile Fidelity', value: 'Seamless', unit: '' },
      { label: 'Visual Motion Rate', value: '240', unit: 'FPS' },
    ],
    technologyIds: ['tech-kinetic-actuators', 'tech-volumetric-light'],
    overview: 'A responsive architectural monolith combining physical kinetic motion with ambient light visualizer projections.',
    challenge: 'Synchronizing physical motor arrays with localized spatial audio across a 1,450 m² exhibition volume without visible mechanical hardware.',
    solution: 'Custom internal frame architecture paired with quiet spatial motion controllers driving high-density light shaders seamlessly.',
    testimonialId: 'test-01',
    relatedProjectIds: ['proj-02', 'proj-03'],
    featured: true,
    bentoSpan: 'col-span-12 lg:col-span-8 row-span-2',
    seo: {
      metaTitle: 'The Kinetic Monolith | Spatial Architecture Tokyo',
      metaDescription: 'Permanent kinetic light installation in Tokyo, Japan.',
      ogImage: MEDIA_STORE['media-hero-01'].url,
    },
  },
  {
    id: 'proj-02',
    slug: 'volumetric-optical-matrix-london',
    title: 'Volumetric Optical Matrix',
    subtitle: 'London, UK',
    clientId: 'client-luxury-retail',
    industryId: 'ind-retail',
    serviceIds: ['serv-light'],
    location: 'London, UK',
    officeId: 'off-london',
    year: '2026',
    duration: '8 Months',
    status: 'Permanent Exhibition',
    heroMedia: MEDIA_STORE['media-hero-02'],
    galleryMedia: [MEDIA_STORE['media-hero-02'], MEDIA_STORE['media-hero-04']],
    metrics: [
      { label: 'Volumetric Density', value: '64.0', unit: 'M Voxels' },
      { label: 'Optical Clarity', value: '99.9', unit: '%' },
    ],
    technologyIds: ['tech-volumetric-light', 'tech-realtime-shaders'],
    overview: 'Multi-layered optical beamforming matrix projecting floating volumetric light sculptures.',
    challenge: 'High ambient sunlight requiring extreme beam brightness while maintaining high spatial color accuracy across multi-angle viewpoints.',
    solution: 'Multi-projector edge blending with active optical filters and environmental sensing feedback loops.',
    testimonialId: 'test-02',
    relatedProjectIds: ['proj-01', 'proj-05'],
    featured: true,
    bentoSpan: 'col-span-12 lg:col-span-4 row-span-1',
    seo: {
      metaTitle: 'Volumetric Optical Matrix | Realtime Light London',
      metaDescription: 'Volumetric beamforming light matrix in London, UK.',
      ogImage: MEDIA_STORE['media-hero-02'].url,
    },
  },
  {
    id: 'proj-03',
    slug: 'acoustic-soundfield-pavilion-ny',
    title: 'Acoustic Soundfield Pavilion',
    subtitle: 'New York, USA',
    clientId: 'client-cultural-found',
    industryId: 'ind-arch',
    serviceIds: ['serv-audio'],
    location: 'New York, USA',
    officeId: 'off-ny',
    year: '2025',
    duration: '10 Months',
    status: 'Permanent Exhibition',
    heroMedia: MEDIA_STORE['media-hero-03'],
    galleryMedia: [MEDIA_STORE['media-hero-03'], MEDIA_STORE['media-hero-01']],
    metrics: [
      { label: 'Acoustic Sound Channels', value: '64', unit: 'Channels' },
      { label: 'Frequency Spectrum', value: '18 - 24k', unit: 'Hz' },
    ],
    technologyIds: ['tech-wavefield-audio'],
    overview: 'Wavefield synthesis acoustic architecture producing sound objects floating in physical space.',
    challenge: 'Isolating multiple simultaneous localized soundscapes within an open-plan acoustic architectural footprint.',
    solution: 'Phased-array speaker arrays with dynamic beamforming audio processing and ceiling micro-perforated acoustic dampening panels.',
    relatedProjectIds: ['proj-01', 'proj-06'],
    featured: true,
    bentoSpan: 'col-span-12 lg:col-span-4 row-span-1',
    seo: {
      metaTitle: 'Acoustic Soundfield Pavilion | Spatial Audio New York',
      metaDescription: 'Wavefield synthesis spatial acoustic pavilion in New York.',
      ogImage: MEDIA_STORE['media-hero-03'].url,
    },
  },
  {
    id: 'proj-04',
    slug: 'sub-millisecond-haptic-surface-munich',
    title: 'Sub-Millisecond Haptic Surface',
    subtitle: 'Munich, Germany',
    clientId: 'client-global-arch',
    industryId: 'ind-mobility',
    serviceIds: ['serv-spatial-arch'],
    location: 'Munich, Germany',
    officeId: 'off-london',
    year: '2025',
    duration: '6 Months',
    status: 'Completed',
    heroMedia: MEDIA_STORE['media-hero-04'],
    galleryMedia: [MEDIA_STORE['media-hero-04']],
    metrics: [
      { label: 'Haptic Surface Panels', value: '320', unit: 'Panels' },
      { label: 'Response Rate', value: 'Instant', unit: '' },
    ],
    technologyIds: ['tech-kinetic-actuators'],
    overview: 'Modular flooring platform delivering tactile haptic waveforms synchronized with ambient lighting.',
    challenge: 'Engineering high-durability floor plates capable of supporting heavy foot traffic while preserving ultra-sensitive tactile fidelity.',
    solution: 'Aerospace-grade titanium composite plates with underlying isolated dampener springs and real-time load monitoring.',
    relatedProjectIds: ['proj-01', 'proj-05'],
    featured: false,
    seo: {
      metaTitle: 'Sub-Millisecond Haptic Surface | Munich Mobility',
      metaDescription: 'Tactile haptic surface installation in Munich.',
      ogImage: MEDIA_STORE['media-hero-04'].url,
    },
  },
  {
    id: 'proj-05',
    slug: 'reactive-light-canopy-singapore',
    title: 'Reactive Light Canopy',
    subtitle: 'Singapore',
    clientId: 'client-luxury-retail',
    industryId: 'ind-retail',
    serviceIds: ['serv-light'],
    location: 'Singapore',
    officeId: 'off-tokyo',
    year: '2025',
    duration: '12 Months',
    status: 'Permanent Exhibition',
    heroMedia: MEDIA_STORE['media-hero-05'],
    galleryMedia: [MEDIA_STORE['media-hero-05']],
    metrics: [
      { label: 'Light Grid Resolution', value: '0.9', unit: 'mm' },
      { label: 'Luminous Output', value: '250k', unit: 'lm' },
    ],
    technologyIds: ['tech-realtime-shaders'],
    overview: 'Ultra-fine light canopy simulating natural atmospheric phenomena in real time.',
    challenge: 'Heat dissipation in a sealed architectural ceiling cavity while maintaining continuous 24/7 operation.',
    solution: 'Liquid-cooled modular aluminum heat sinks integrated with automated secondary fan telemetry loops.',
    relatedProjectIds: ['proj-02', 'proj-06'],
    featured: false,
    seo: {
      metaTitle: 'Reactive Light Canopy | Singapore Architecture',
      metaDescription: 'Micro-LED light canopy installation in Singapore tower.',
      ogImage: MEDIA_STORE['media-hero-05'].url,
    },
  },
  {
    id: 'proj-06',
    slug: 'biometric-generative-tunnel-dubai',
    title: 'Biometric Generative Tunnel',
    subtitle: 'Dubai, UAE',
    clientId: 'client-cultural-found',
    industryId: 'ind-labs',
    serviceIds: ['serv-audio', 'serv-light'],
    location: 'Dubai, UAE',
    officeId: 'off-london',
    year: '2026',
    duration: '9 Months',
    status: 'Permanent Exhibition',
    heroMedia: MEDIA_STORE['media-hero-06'],
    galleryMedia: [MEDIA_STORE['media-hero-06']],
    metrics: [
      { label: 'Daily Visitor Capacity', value: '5,000+', unit: 'Guests' },
      { label: 'Spatial Tracking Points', value: '68', unit: 'Points' },
    ],
    technologyIds: ['tech-realtime-shaders', 'tech-wavefield-audio'],
    overview: 'Generative architectural tunnel creating algorithmic sound and light compositions from visitor movement.',
    challenge: 'Tracking multi-person biometric signals in dense crowd conditions without friction or wearable sensors.',
    solution: 'Non-contact thermal camera arrays and computer vision pulse analysis algorithms embedded seamlessly in wall reveals.',
    relatedProjectIds: ['proj-03', 'proj-05'],
    featured: false,
    seo: {
      metaTitle: 'Biometric Generative Tunnel | Dubai Innovation',
      metaDescription: 'Generative interactive architectural tunnel in Dubai, UAE.',
      ogImage: MEDIA_STORE['media-hero-06'].url,
    },
  },
];

// =========================================================================
// 9. RELATIONAL LOOKUP & ENGINE API FUNCTIONS
// =========================================================================

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS_STORE.find((p) => p.slug === slug || p.id === slug);
}

export function getProjectsByIndustry(industryId: string): Project[] {
  return PROJECTS_STORE.filter((p) => p.industryId === industryId);
}

export function getProjectsByTechnology(techId: string): Project[] {
  return PROJECTS_STORE.filter((p) => p.technologyIds.includes(techId));
}

export function getProjectsByClient(clientId: string): Project[] {
  return PROJECTS_STORE.filter((p) => p.clientId === clientId);
}

export function getRelatedProjects(projectId: string): Project[] {
  const target = PROJECTS_STORE.find((p) => p.id === projectId);
  if (!target) return [];
  return PROJECTS_STORE.filter((p) => target.relatedProjectIds.includes(p.id));
}

export function getClientById(clientId: string): Client | undefined {
  return CLIENTS_STORE.find((c) => c.id === clientId);
}

export function getTechnologyById(techId: string): Technology | undefined {
  return TECHNOLOGIES_STORE.find((t) => t.id === techId);
}

export function getIndustryById(industryId: string): Industry | undefined {
  return INDUSTRIES_STORE.find((i) => i.id === industryId);
}

export function getTestimonialById(testimonialId: string): Testimonial | undefined {
  return TESTIMONIALS_STORE.find((t) => t.id === testimonialId);
}

export function searchAllModels(query: string): {
  projects: Project[];
  technologies: Technology[];
  industries: Industry[];
  clients: Client[];
} {
  const q = query.toLowerCase().trim();
  if (!q) {
    return { projects: [], technologies: [], industries: [], clients: [] };
  }

  const projects = PROJECTS_STORE.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.overview.toLowerCase().includes(q)
  );

  const technologies = TECHNOLOGIES_STORE.filter(
    (t) => t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
  );

  const industries = INDUSTRIES_STORE.filter(
    (i) => i.title.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)
  );

  const clients = CLIENTS_STORE.filter(
    (c) => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
  );

  return { projects, technologies, industries, clients };
}
