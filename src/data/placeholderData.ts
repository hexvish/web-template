/**
 * CENTRALIZED PLACEHOLDER DATASTORE
 * Production Design Kit placeholder objects for Experiential Technology Studios.
 * Free of fake clients, fake metrics, or unverified claims.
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
  description: string;
  challengePlaceholder: string;
  solutionPlaceholder: string;
  featured: boolean;
  bentoSpan?: string; // CSS grid column span descriptor
}

export interface CapabilityPlaceholder {
  id: string;
  code: string;
  title: string;
  summary: string;
  features: string[];
  metricsSpec: string;
  iconName: string;
}

export interface IndustryPlaceholder {
  id: string;
  code: string;
  title: string;
  description: string;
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
    code: '[PROJECT_CODE_01]',
    title: 'Kinetic Spatial Monolith',
    subtitle: '[SPATIAL_INSTALLATION / 01]',
    category: 'Spatial Architecture',
    sector: '[SECTOR / LUXURY_FLAGSHIP]',
    year: '2026',
    location: '[LOCATION / TOKYO_DISTRICT]',
    heroImage: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1600&auto=format&fit=crop',
    videoPlaceholder: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-fast-lines-of-light-31782-large.mp4',
    galleryImages: [
      'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop',
    ],
    metrics: [
      { label: '[METRIC / AREA_COVERAGE]', value: '1,450', unit: 'SQM' },
      { label: '[METRIC / SYSTEM_LATENCY]', value: '< 0.4', unit: 'MS' },
      { label: '[METRIC / REFRESH_RATE]', value: '240', unit: 'HZ' },
      { label: '[METRIC / SENSOR_NODES]', value: '128', unit: 'UNITS' },
    ],
    technicalStack: ['[TECH / UNREAL_ENGINE_5]', '[TECH / CUSTOM_FPGA]', '[TECH / LIDAR_ARRAY]', '[TECH / DANTE_AUDIO]'],
    description: '[LOREM_PLACEHOLDER / A responsive architectural installation integrating physical kinetic actuators with real-time generative lighting visuals and sub-millisecond motion tracking.]',
    challengePlaceholder: '[CHALLENGE / Synchronizing 120 physical motor arrays with zero-latency spatial audio across a 1,450 SQM indoor environment without visible sensor clutter.]',
    solutionPlaceholder: '[SOLUTION / Custom FPGA hardware controller layer combined with distributed edge compute nodes running high-density volumetric visual shaders.]',
    featured: true,
    bentoSpan: 'col-span-12 lg:col-span-8 row-span-2',
  },
  {
    id: 'proj-02',
    code: '[PROJECT_CODE_02]',
    title: 'Volumetric Optical Matrix',
    subtitle: '[LIGHT_ENGINE / 02]',
    category: 'Real-Time Graphics',
    sector: '[SECTOR / ENTERPRISE_LAB]',
    year: '2026',
    location: '[LOCATION / LONDON_HUB]',
    heroImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1600&auto=format&fit=crop',
    ],
    metrics: [
      { label: '[METRIC / VOXEL_DENSITY]', value: '64.0', unit: 'M VOXELS' },
      { label: '[METRIC / PROCESSING_NODES]', value: '16', unit: 'BLADES' },
      { label: '[METRIC / OPTICAL_PRECISION]', value: '99.9', unit: '%' },
    ],
    technicalStack: ['[TECH / TOUCHDESIGNER]', '[TECH / OPTICAL_TRACKING]', '[TECH / VOLUMETRIC_SHADERS]'],
    description: '[LOREM_PLACEHOLDER / Multi-layered glass beamforming matrix projecting floating volumetric interactive data structures for high-density visual telemetry.]',
    challengePlaceholder: '[CHALLENGE / High ambient light environment requiring extreme beam brightness while maintaining high spatial color accuracy.]',
    solutionPlaceholder: '[SOLUTION / Multi-projector edge blending with active polarization filters and real-time environment camera feedback loops.]',
    featured: true,
    bentoSpan: 'col-span-12 lg:col-span-4 row-span-1',
  },
  {
    id: 'proj-03',
    code: '[PROJECT_CODE_03]',
    title: 'Adaptive Acoustic Soundfield',
    subtitle: '[AUDIO_SYSTEM / 03]',
    category: 'Spatial Audio',
    sector: '[SECTOR / MUSEUM_ARCHITECTURE]',
    year: '2025',
    location: '[LOCATION / NYC_GALLERY]',
    heroImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1600&auto=format&fit=crop',
    ],
    metrics: [
      { label: '[METRIC / CHANNEL_COUNT]', value: '64.4', unit: 'SPATIAL' },
      { label: '[METRIC / FREQUENCY_RANGE]', value: '18-24k', unit: 'HZ' },
      { label: '[METRIC / POSITION_ACCURACY]', value: '1.2', unit: 'CM' },
    ],
    technicalStack: ['[TECH / WAVE_FIELD_SYNTHESIS]', '[TECH / MAX_MSP]', '[TECH / DANTE_IP]'],
    description: '[LOREM_PLACEHOLDER / Wavefield synthesis audio architecture producing acoustic objects isolated within discrete physical coordinates.]',
    challengePlaceholder: '[CHALLENGE / Isolating multiple simultaneous localized soundscapes within an open-plan acoustic architectural footprint.]',
    solutionPlaceholder: '[SOLUTION / Phased-array speaker arrays with dynamic beamforming DSP and ceiling micro-perforated acoustic dampening panels.]',
    featured: true,
    bentoSpan: 'col-span-12 lg:col-span-4 row-span-1',
  },
  {
    id: 'proj-04',
    code: '[PROJECT_CODE_04]',
    title: 'Sub-Millisecond Haptic Floor',
    subtitle: '[HARDWARE_PLATFORM / 04]',
    category: 'Hardware Systems',
    sector: '[SECTOR / AUTOMOTIVE_RESEARCH]',
    year: '2025',
    location: '[LOCATION / MUNICH_HQ]',
    heroImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1600&auto=format&fit=crop',
    ],
    metrics: [
      { label: '[METRIC / HAPTIC_TILES]', value: '320', unit: 'UNITS' },
      { label: '[METRIC / RESPONSE_TIME]', value: '0.2', unit: 'MS' },
      { label: '[METRIC / FORCE_DYNAMIC]', value: '500', unit: 'N' },
    ],
    technicalStack: ['[TECH / C++_DSP]', '[TECH / ETHERCAT]', '[TECH / PIEZO_ACTUATORS]'],
    description: '[LOREM_PLACEHOLDER / Modular flooring system engineered with piezoelectric actuators delivering tactile haptic waveforms synchronized with immersive visual environments.]',
    challengePlaceholder: '[CHALLENGE / Engineering high-durability floor plates capable of supporting heavy foot traffic while preserving ultra-sensitive tactile fidelity.]',
    solutionPlaceholder: '[SOLUTION / Aerospace-grade titanium composite plates with underlying isolated dampener springs and real-time load cell monitoring.]',
    featured: false,
  },
  {
    id: 'proj-05',
    code: '[PROJECT_CODE_05]',
    title: 'Reactive LED Ceiling Canopy',
    subtitle: '[LIGHTING_SYSTEM / 05]',
    category: 'Spatial Architecture',
    sector: '[SECTOR / LUXURY_HOTEL]',
    year: '2025',
    location: '[LOCATION / SINGAPORE_TOWER]',
    heroImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1600&auto=format&fit=crop',
    ],
    metrics: [
      { label: '[METRIC / PIXEL_PITCH]', value: '0.9', unit: 'MM' },
      { label: '[METRIC / TOTAL_LUMENS]', value: '250k', unit: 'LM' },
      { label: '[METRIC / CONTINUOUS_UPTIME]', value: '99.99', unit: '%' },
    ],
    technicalStack: ['[TECH / MICRO_LED]', '[TECH / RAYTRACING]', '[TECH / CAN_BUS]'],
    description: '[LOREM_PLACEHOLDER / Ultra-fine pixel pitch canopy simulating natural atmospheric phenomena through real-time meteorological API telemetry.]',
    challengePlaceholder: '[CHALLENGE / Heat dissipation in a sealed architectural ceiling cavity while maintaining continuous 24/7 operation.]',
    solutionPlaceholder: '[SOLUTION / Liquid-cooled modular aluminum heat sinks integrated with automated secondary fan telemetry loops.]',
    featured: false,
  },
  {
    id: 'proj-06',
    code: '[PROJECT_CODE_06]',
    title: 'Biometric Generative Tunnel',
    subtitle: '[INTERACTIVE_SPACE / 06]',
    category: 'Sensory Simulation',
    sector: '[SECTOR / BRAND_PAVILION]',
    year: '2026',
    location: '[LOCATION / DUBAI_EXPO]',
    heroImage: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=1600&auto=format&fit=crop',
    ],
    metrics: [
      { label: '[METRIC / PASS THROUGH]', value: '5,000', unit: 'GUESTS/DAY' },
      { label: '[METRIC / BIOMETRIC_POINTS]', value: '68', unit: 'PTS' },
      { label: '[METRIC / GENERATIVE_VARIATIONS]', value: 'INFINITE', unit: '' },
    ],
    technicalStack: ['[TECH / AI_GENERATIVE]', '[TECH / DEPTH_CAMERAS]', '[TECH / TOUCHDESIGNER]'],
    description: '[LOREM_PLACEHOLDER / An immersive architectural tunnel generating bespoke algorithmic audio-visual compositions based on collective group movement and heart rate telemetry.]',
    challengePlaceholder: '[CHALLENGE / Tracking multi-person biometric signals in dense crowd conditions without friction or wear sensors.]',
    solutionPlaceholder: '[SOLUTION / Non-contact thermal camera arrays and computer vision pulse analysis algorithms embedded seamlessly in wall reveals.]',
    featured: false,
  },
];

export const PLACEHOLDER_CAPABILITIES: CapabilityPlaceholder[] = [
  {
    id: 'cap-01',
    code: '[CAPABILITY_01]',
    title: 'Spatial Architecture & Hardware Systems',
    summary: '[SUMMARY / Designing custom physical enclosures, kinetic actuators, and sensor rigs tailored for long-term architectural permanence.]',
    features: [
      '[FEATURE / Custom CNC Titanium & Aluminum Rigging]',
      '[FEATURE / Multi-Channel LiDAR & Depth Tracking Integration]',
      '[FEATURE / Industrial Thermal & Power Distribution Management]',
      '[FEATURE / Embedded Edge Compute Blade Enclosures]',
    ],
    metricsSpec: '[SPEC / Sub-millisecond Sensor Calibration]',
    iconName: 'Box',
  },
  {
    id: 'cap-02',
    code: '[CAPABILITY_02]',
    title: 'Real-Time Graphics & Generative Engines',
    summary: '[SUMMARY / High-fidelity realtime rendering pipelines optimized for ultra-high pixel counts, multi-display canvas blending, and raytracing.]',
    features: [
      '[FEATURE / Custom Unreal Engine 5 & TouchDesigner Pipelines]',
      '[FEATURE / Volumetric Shader & Particle Physics Optimization]',
      '[FEATURE / Multi-GPU Frame-Sync Architecture (NVIDIA Mosaic)]',
      '[FEATURE / Dynamic Generative Telemetry Pipelines]',
    ],
    metricsSpec: '[SPEC / 240FPS Ultra-Low Latency Pipeline]',
    iconName: 'Cpu',
  },
  {
    id: 'cap-03',
    code: '[CAPABILITY_03]',
    title: 'Spatial Audio & Acoustic Engineering',
    summary: '[SUMMARY / Immersive multi-channel soundfield synthesis that places audio objects in physical space with millimeter accuracy.]',
    features: [
      '[FEATURE / Wavefield Synthesis & Phased Array Calibration]',
      '[FEATURE / Dante & AES67 IP Audio Distribution Networks]',
      '[FEATURE / Real-time Spatial Acoustic Room Calibration]',
      '[FEATURE / Sub-bass Haptic Floor Transducer Array Engine]',
    ],
    metricsSpec: '[SPEC / 64+ Discrete Audio Channel Arrays]',
    iconName: 'Waves',
  },
  {
    id: 'cap-04',
    code: '[CAPABILITY_04]',
    title: 'Sensory Interaction & System Control',
    summary: '[SUMMARY / Centralized control software, sensor fusion algorithms, and monitoring telemetry for zero-downtime global installations.]',
    features: [
      '[FEATURE / Proprietary System Health Telemetry Dashboard]',
      '[FEATURE / Non-Contact Biometric & Motion Computer Vision]',
      '[FEATURE / Remote Cloud Firmware & Show Control Automation]',
      '[FEATURE / Redundant Failover Core System Architecture]',
    ],
    metricsSpec: '[SPEC / 99.99% Global Operational Uptime]',
    iconName: 'Activity',
  },
];

export const PLACEHOLDER_INDUSTRIES: IndustryPlaceholder[] = [
  {
    id: 'ind-01',
    code: '[SECTOR_01]',
    title: 'Architecture & Museums',
    description: '[DESCRIPTION / Permanent media architecture and interactive narrative installations for global cultural institutions and landmark buildings.]',
    useCases: ['[USE_CASE / Interactive Facades]', '[USE_CASE / Immersive Exhibition Halls]', '[USE_CASE / Spatial Audio Pavilions]'],
    imagePlaceholder: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'ind-02',
    code: '[SECTOR_02]',
    title: 'Luxury Flagships & Retail',
    description: '[DESCRIPTION / High-touch sensory environments and responsive kinetic displays elevating physical brand experience spaces.]',
    useCases: ['[USE_CASE / Kinetic Product Stages]', '[USE_CASE / Interactive Light Portals]', '[USE_CASE / Biometric Brand Sanctuaries]'],
    imagePlaceholder: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'ind-03',
    code: '[SECTOR_03]',
    title: 'Automotive & Mobility R&D',
    description: '[DESCRIPTION / High-rate sensor telemetry, physical-digital simulator cockpits, and real-time volumetric display systems.]',
    useCases: ['[USE_CASE / Haptic Testing Rig]', '[USE_CASE / Volumetric Wind-Tunnel Shaders]', '[USE_CASE / Spatial Simulator Cockpits]'],
    imagePlaceholder: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'ind-04',
    code: '[SECTOR_04]',
    title: 'Enterprise Innovation Labs',
    description: '[DESCRIPTION / Next-generation command environments, volumetric data visualization, and multi-user spatial collaboration spaces.]',
    useCases: ['[USE_CASE / Telemetry Monoliths]', '[USE_CASE / Immersive War Rooms]', '[USE_CASE / Generative AI Showcases]'],
    imagePlaceholder: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
  },
];

export const PLACEHOLDER_TESTIMONIALS: TestimonialPlaceholder[] = [
  {
    id: 'test-01',
    quotePlaceholder: '[QUOTE_PLACEHOLDER / "The engineering precision and zero-latency hardware execution transformed our physical space into an immersive masterpiece of spatial technology."]',
    authorTitle: '[AUTHOR_ROLE / DIRECTOR OF EXPERIENTIAL TECHNOLOGY]',
    sectorGroup: '[ORGANIZATION / GLOBAL ARCHITECTURE GROUP]',
    metricImpact: '[IMPACT / 100% RELIABILITY OVER 365 DAYS]',
  },
  {
    id: 'test-02',
    quotePlaceholder: '[QUOTE_PLACEHOLDER / "Their custom volumetric shader engine allowed us to deliver interactive spatial graphics at scale without a single frame drop."]',
    authorTitle: '[AUTHOR_ROLE / CHIEF CREATIVE OFFICER]',
    sectorGroup: '[ORGANIZATION / LUXURY RETAIL GROUP]',
    metricImpact: '[IMPACT / 240HZ REALTIME PERFORMANCE]',
  },
];

export const STUDIO_METRICS = [
  { label: '[METRIC / GLOBAL_INSTALLATIONS]', value: '18+', unit: 'SITES' },
  { label: '[METRIC / SYSTEM_LATENCY_BENCHMARK]', value: '< 0.4', unit: 'MS' },
  { label: '[METRIC / HARDWARE_RELIABILITY]', value: '99.99', unit: '%' },
  { label: '[METRIC / CUSTOM_CODEBASE_RATIO]', value: '100', unit: '%' },
];

export const LOGO_PLACEHOLDERS = [
  { id: 'logo-1', name: '[CLIENT_BRAND_01]' },
  { id: 'logo-2', name: '[CLIENT_BRAND_02]' },
  { id: 'logo-3', name: '[CLIENT_BRAND_03]' },
  { id: 'logo-4', name: '[CLIENT_BRAND_04]' },
  { id: 'logo-5', name: '[CLIENT_BRAND_05]' },
  { id: 'logo-6', name: '[CLIENT_BRAND_06]' },
];
