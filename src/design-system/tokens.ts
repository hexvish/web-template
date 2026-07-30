/**
 * SPATIAL DESIGN STUDIO DESIGN SYSTEM TOKENS
 * V9 Unified Motion Choreography & Experience Tokens.
 */

export const DESIGN_TOKENS = {
  colors: {
    obsidian: '#070709', // Deep Ambient Dark Space
    deepSlate: '#0E0E12', // Surface Level 1 / Dark Charcoal
    mutedTitanium: '#181820', // Surface Level 2 / Warm Dark Surface
    coldSteel: '#262632', // Divider Lines
    metallicSubtle: '#3A3A4A', // Secondary Line Accents
    textPrimary: '#F7F6F4', // Warm Alabaster White
    textSecondary: '#C5C2BD', // Soft Silver
    textTertiary: '#7E7C77', // Muted Shadow Text
    accentPearl: '#E2DFD8', // Natural Stone Pearl Accent
    accentChampagne: '#D4C5A9', // Soft Champagne Accent
  },
  typography: {
    fonts: {
      primary: 'Inter, sans-serif',
    },
    scale: {
      displayHero: 'font-sans text-5xl md:text-8xl lg:text-[96px] font-bold tracking-tight leading-[0.92]',
      displayTitle: 'font-sans text-3xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.98]',
      sectionTitle: 'font-sans text-2xl md:text-5xl font-bold tracking-tight',
      cardTitle: 'font-sans text-xl md:text-3xl font-semibold tracking-tight',
      bodyLarge: 'font-sans text-lg md:text-2xl font-light leading-relaxed text-[#C5C2BD]',
      bodyBase: 'font-sans text-sm md:text-base font-normal leading-relaxed text-[#9C9890]',
      bodySmall: 'font-sans text-xs md:text-sm font-normal text-[#7E7C77]',
      labelCaps: 'font-sans text-xs tracking-widest uppercase font-medium text-[#C5C2BD]',
    },
  },
  spacing: {
    sectionPaddingDesktop: 'py-28 md:py-44',
    sectionPaddingMobile: 'py-20 md:py-28',
    containerMaxWidth: 'max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16',
    gridGapLarge: 'gap-10 lg:gap-16',
    gridGapBase: 'gap-6 lg:gap-10',
  },
  borderRadius: {
    none: 'rounded-none',
    subtle: 'rounded-sm',
    base: 'rounded',
    full: 'rounded-full',
  },
  borders: {
    subtle: 'border border-white/[0.08]',
    titanium: 'border border-[#262632]',
    pearlHover: 'hover:border-white/30 transition-colors duration-500',
  },
  elevation: {
    level0: 'shadow-none',
    level1: 'shadow-[0_15px_40px_rgba(0,0,0,0.8)]',
    level2: 'shadow-[0_30px_70px_rgba(0,0,0,0.9)]',
  },
  // V9 Unified Motion System Specifications
  motion: {
    easeCustom: [0.16, 1, 0.3, 1] as const,
    durationFast: 0.16,    // 150-180ms micro-interactions
    durationNormal: 0.32,  // 250-350ms component reveals
    durationSlow: 0.65,    // 500-700ms page & large transitions
    transitionFast: { duration: 0.16, ease: [0.16, 1, 0.3, 1] },
    transitionNormal: { duration: 0.32, ease: [0.16, 1, 0.3, 1] },
    transitionSlow: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
} as const;

export type DesignTokenConfig = typeof DESIGN_TOKENS;
