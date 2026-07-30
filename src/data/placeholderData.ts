/**
 * CENTRALIZED PLACEHOLDER DATASTORE
 * Museum-Grade Editorial Content for Experiential Technology Studios.
 * Visual-first, concise one-sentence teasers for the homepage, full specs for detail pages.
 */

export interface ProjectPlaceholder {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: string;
  sector: string;
  year: string;
  location: string;
  heroImage: string;
  videoPlaceholder?: string;
  galleryImages: string[];
  metrics: {
    label: string;
    value: string;
    unit: string;
  }[];
  technicalStack: string[];
  description: string; // One concise sentence for teaser
  fullStory?: string;  // Detailed narrative for project page
  challengePlaceholder: string;
  solutionPlaceholder: string;
  featured: boolean;
  bentoSpan?: string;
}

export interface CapabilityPlaceholder {
  id: string;
  code: string;
  title: string;
  summary: string; // One concise sentence for teaser
  fullDescription?: string;
  features: string[];
  metricsSpec: string;
  iconName: string;
}

export interface IndustryPlaceholder {
  id: string;
  code: string;
  title: string;
  description: string; // One concise sentence
  useCases: string[];
  imagePlaceholder: string;
}

export interface TestimonialPlaceholder {
  id: string;
  quotePlaceholder: string;
  authorTitle: string;
  sectorGroup: string;
  metricImpact: string;
}

export const PLACEHOLDER_PROJECTS: ProjectPlaceholder[] = [
  {
    id: 'proj-01',
    code: '01',
    title: 'The Kinetic Monolith',
    subtitle: 'Tokyo, Japan',
    category: 'Spatial Architecture',
    sector: 'Luxury Flagship Landmark',
    year: '2026',
    location: 'Tokyo, Japan',
    heroImage: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1600&auto=format&fit=crop',
    videoPlaceholder: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-fast-lines-of-light-31782-large.mp4',
    galleryImages: [
      'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop',
    ],
    metrics: [
      { label: 'Spatial Coverage', value: '1,450', unit: 'm²' },
      { label: 'Response Precision', value: '< 0.4', unit: 'ms' },
      { label: 'Refresh Fidelity', value: '240', unit: 'Hz' },
      { label: 'Sensor Array Nodes', value: '128', unit: 'Units' },
    ],
    technicalStack: ['Volumetric Shaders', 'Kinetic Actuators', 'LiDAR Tracking', 'Spatial Soundfields'],
    description: 'A responsive architectural monolith integrating physical kinetic movement with generative light projections.',
    fullStory: 'A responsive architectural monolith integrating physical kinetic movement with generative light projections, dissolving the boundary between physical space and digital volume across a 1,450 m² flagship atrium in Tokyo.',
    challengePlaceholder: 'Synchronizing 120 physical motor arrays with localized spatial audio across a 1,450 m² exhibition volume without visible mechanical hardware.',
    solutionPlaceholder: 'Custom internal frame architecture paired with distributed edge compute nodes driving high-density volumetric visual shaders silently.',
    featured: true,
    bentoSpan: 'col-span-12 lg:col-span-8 row-span-2',
  },
  {
    id: 'proj-02',
    code: '02',
    title: 'Volumetric Optical Matrix',
    subtitle: 'London, UK',
    category: 'Real-Time Light Systems',
    sector: 'Enterprise Innovation Lab',
    year: '2026',
    location: 'London, UK',
    heroImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1600&auto=format&fit=crop',
    ],
    metrics: [
      { label: 'Voxel Density', value: '64.0', unit: 'M Voxels' },
      { label: 'Optical Calibration', value: '99.9', unit: '%' },
      { label: 'Light Engine Blades', value: '16', unit: 'Units' },
    ],
    technicalStack: ['Optical Beamforming', 'Multi-Layer Glass', 'Realtime Raytracing'],
    description: 'Multi-layered optical beamforming matrix projecting floating volumetric light structures.',
    fullStory: 'Multi-layered optical beamforming matrix projecting floating volumetric light structures across an open-air architectural glass atrium.',
    challengePlaceholder: 'High ambient sunlight requiring extreme beam brightness while maintaining high spatial color accuracy across multi-angle viewpoints.',
    solutionPlaceholder: 'Multi-projector edge blending with active polarization filters and real-time environment camera feedback loops.',
    featured: true,
    bentoSpan: 'col-span-12 lg:col-span-4 row-span-1',
  },
  {
    id: 'proj-03',
    code: '03',
    title: 'Acoustic Soundfield Pavilion',
    subtitle: 'New York, USA',
    category: 'Spatial Audio Architecture',
    sector: 'Museum & Cultural Gallery',
    year: '2025',
    location: 'New York, USA',
    heroImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1600&auto=format&fit=crop',
    ],
    metrics: [
      { label: 'Discrete Sound Channels', value: '64', unit: 'Spatial' },
      { label: 'Frequency Spectrum', value: '18 - 24k', unit: 'Hz' },
      { label: 'Position Precision', value: '1.2', unit: 'cm' },
    ],
    technicalStack: ['Wavefield Synthesis', 'Phased Sound Arrays', 'Dante Audio over IP'],
    description: 'Wavefield synthesis audio architecture producing acoustic objects isolated within physical space.',
    fullStory: 'Wavefield synthesis audio architecture producing acoustic objects isolated within precise physical coordinates across an exhibition hall.',
    challengePlaceholder: 'Isolating multiple simultaneous localized soundscapes within an open-plan acoustic architectural footprint.',
    solutionPlaceholder: 'Phased-array speaker arrays with dynamic beamforming DSP and ceiling micro-perforated acoustic dampening panels.',
    featured: true,
    bentoSpan: 'col-span-12 lg:col-span-4 row-span-1',
  },
  {
    id: 'proj-04',
    code: '04',
    title: 'Sub-Millisecond Haptic Surface',
    subtitle: 'Munich, Germany',
    category: 'Sensory Hardware R&D',
    sector: 'Automotive Research Center',
    year: '2025',
    location: 'Munich, Germany',
    heroImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1600&auto=format&fit=crop',
    ],
    metrics: [
      { label: 'Haptic Surface Tiles', value: '320', unit: 'Units' },
      { label: 'Response Latency', value: '0.2', unit: 'ms' },
      { label: 'Dynamic Force', value: '500', unit: 'N' },
    ],
    technicalStack: ['Piezoelectric Actuators', 'Composite Floor Panels', 'Tactile Waveforms'],
    description: 'Modular flooring platform delivering tactile haptic waveforms synchronized with ambient light.',
    fullStory: 'Modular flooring platform engineered with piezoelectric actuators delivering tactile haptic waveforms synchronized with ambient light environments.',
    challengePlaceholder: 'Engineering high-durability floor plates capable of supporting heavy foot traffic while preserving ultra-sensitive tactile fidelity.',
    solutionPlaceholder: 'Aerospace-grade titanium composite plates with underlying isolated dampener springs and real-time load cell monitoring.',
    featured: false,
  },
  {
    id: 'proj-05',
    code: '05',
    title: 'Reactive LED Canopy',
    subtitle: 'Singapore',
    category: 'Spatial Light Architecture',
    sector: 'Landmark Tower Atrium',
    year: '2025',
    location: 'Singapore',
    heroImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1600&auto=format&fit=crop',
    ],
    metrics: [
      { label: 'Micro-LED Pitch', value: '0.9', unit: 'mm' },
      { label: 'Luminous Output', value: '250,000', unit: 'lm' },
      { label: 'Operational Permanence', value: '99.99', unit: '%' },
    ],
    technicalStack: ['Micro-LED Panels', 'Atmospheric Telemetry', 'Liquid Cooling'],
    description: 'Ultra-fine pixel pitch canopy simulating natural atmospheric phenomena in real time.',
    fullStory: 'Ultra-fine pixel pitch canopy simulating natural atmospheric phenomena through real-time solar position and cloud density telemetry.',
    challengePlaceholder: 'Heat dissipation in a sealed architectural ceiling cavity while maintaining continuous 24/7 operation.',
    solutionPlaceholder: 'Liquid-cooled modular aluminum heat sinks integrated with automated secondary fan telemetry loops.',
    featured: false,
  },
  {
    id: 'proj-06',
    code: '06',
    title: 'Biometric Generative Tunnel',
    subtitle: 'Dubai, UAE',
    category: 'Interactive Environments',
    sector: 'International Pavilion',
    year: '2026',
    location: 'Dubai, UAE',
    heroImage: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=1600&auto=format&fit=crop',
    ],
    metrics: [
      { label: 'Daily Visitor Capacity', value: '5,000+', unit: 'Guests' },
      { label: 'Tracking Geometry', value: '68', unit: 'Points' },
      { label: 'Generative Variations', value: 'Infinite', unit: 'States' },
    ],
    technicalStack: ['Computer Vision', 'Thermal Depth Array', 'Generative Acoustics'],
    description: 'Generative architectural tunnel creating algorithmic compositions from visitor movement.',
    fullStory: 'An immersive architectural tunnel generating bespoke algorithmic audio-visual compositions based on collective visitor movement.',
    challengePlaceholder: 'Tracking multi-person biometric signals in dense crowd conditions without friction or wearable sensors.',
    solutionPlaceholder: 'Non-contact thermal camera arrays and computer vision pulse analysis algorithms embedded seamlessly in wall reveals.',
    featured: false,
  },
];

export const PLACEHOLDER_CAPABILITIES: CapabilityPlaceholder[] = [
  {
    id: 'cap-01',
    code: '01',
    title: 'Spatial Architecture & Hardware Systems',
    summary: 'Designing custom physical enclosures, kinetic actuators, and sensor arrays for permanent architectural integration.',
    features: [
      'Precision CNC Titanium & Aluminum Rigging',
      'Multi-Channel Depth & LiDAR Sensor Arrays',
      'Architectural Thermal & Power Management',
      'Seamless Embedded Hardware Enclosures',
    ],
    metricsSpec: 'Sub-millisecond Calibration Standard',
    iconName: 'Box',
  },
  {
    id: 'cap-02',
    code: '02',
    title: 'Real-Time Light & Generative Engines',
    summary: 'High-fidelity realtime rendering pipelines optimized for ultra-high pixel counts, multi-display blending, and raytracing.',
    features: [
      'Custom Volumetric Shader & Physics Engines',
      'Multi-Display Frame-Sync Canvas Architecture',
      'Dynamic Generative Telemetry Pipelines',
      'Ultra-Low Latency Raytracing Pipelines',
    ],
    metricsSpec: '240 FPS Ultra-Low Latency Benchmark',
    iconName: 'Cpu',
  },
  {
    id: 'cap-03',
    code: '03',
    title: 'Spatial Audio & Acoustic Engineering',
    summary: 'Immersive multi-channel soundfield synthesis that places audio objects in physical space with millimeter accuracy.',
    features: [
      'Wavefield Synthesis & Acoustic Calibration',
      'Dante Audio over IP Distribution Networks',
      'Realtime Room Acoustic Tuning & DSP',
      'Sub-Bass Haptic Surface Integration',
    ],
    metricsSpec: '64+ Discrete Audio Channel Soundfields',
    iconName: 'Waves',
  },
  {
    id: 'cap-04',
    code: '04',
    title: 'Sensory Control & Operational Permanence',
    summary: 'Centralized show control software, non-contact sensing, and remote monitoring for zero-downtime permanent installations.',
    features: [
      'Proprietary System Health & Monitoring Suite',
      'Non-Contact Biometric & Motion Computer Vision',
      'Automated Show Control & Lighting Automation',
      'Redundant Failover Architecture',
    ],
    metricsSpec: '99.99% Global Operational Permanence',
    iconName: 'Activity',
  },
];

export const PLACEHOLDER_INDUSTRIES: IndustryPlaceholder[] = [
  {
    id: 'ind-01',
    code: '01',
    title: 'Architecture & Museums',
    description: 'Permanent media architecture and interactive narrative installations for global cultural institutions.',
    useCases: ['Media Architecture Facades', 'Immersive Exhibition Halls', 'Spatial Sound Pavilions'],
    imagePlaceholder: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'ind-02',
    code: '02',
    title: 'Luxury Flagships & Retail',
    description: 'High-touch sensory environments and responsive kinetic displays elevating physical brand spaces.',
    useCases: ['Kinetic Product Stages', 'Interactive Light Portals', 'Responsive Brand Sanctuaries'],
    imagePlaceholder: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'ind-03',
    code: '03',
    title: 'Automotive & Mobility R&D',
    description: 'High-rate sensor telemetry, physical-digital cockpits, and real-time volumetric display systems.',
    useCases: ['Haptic Testing Rigs', 'Volumetric Wind-Tunnel Lights', 'Spatial Simulator Cockpits'],
    imagePlaceholder: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'ind-04',
    code: '04',
    title: 'Enterprise Innovation Labs',
    description: 'Next-generation command environments, volumetric data visualization, and spatial collaboration spaces.',
    useCases: ['Telemetry Monoliths', 'Immersive Command Rooms', 'Generative Experience Centers'],
    imagePlaceholder: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
  },
];

export const PLACEHOLDER_TESTIMONIALS: TestimonialPlaceholder[] = [
  {
    id: 'test-01',
    quotePlaceholder: '"The physical execution and low-latency light control transformed our atrium into a living sculpture."',
    authorTitle: 'Director of Experiential Design',
    sectorGroup: 'Global Architectural Group',
    metricImpact: '100% Operational Permanence',
  },
  {
    id: 'test-02',
    quotePlaceholder: '"Their volumetric shader engine enabled real-time spatial graphics without dropping a single frame."',
    authorTitle: 'Chief Creative Officer',
    sectorGroup: 'Luxury Retail Group',
    metricImpact: '240 FPS Realtime Fidelity',
  },
];

export const STUDIO_METRICS = [
  { label: 'Global Installations', value: '18+', unit: 'Sites' },
  { label: 'Response Benchmark', value: '< 0.4', unit: 'ms' },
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
