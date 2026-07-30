/**
 * SPATIAL EXHIBITION DESIGN SYSTEM TOKENS
 * Museum-Grade Architectural Design Tokens & Exhibition Lighting Architecture
 */

export const DESIGN_TOKENS = {
  colors: {
    obsidian: '#070709', // Deep Ambient Gallery Wall Black
    deepSlate: '#0E0E12', // Surface Level 1 / Dark Titanium
    mutedTitanium: '#181820', // Surface Level 2 / Subtle Surface
    coldSteel: '#262632', // Divider & Boundary Lines
    metallicSubtle: '#3A3A4A', // Secondary Line Accents
    textPrimary: '#F7F6F4', // High-contrast Warm Alabaster White
    textSecondary: '#C5C2BD', // Muted Gallery Silver
    textTertiary: '#7E7C77', // Deep Warm Shadow Text
    accentLight: '#E2DFD8', // Soft Pearl Light Accent
    accentGold: '#D4C5A9', // Warm Champagne Lighting Accent
    glowPearl: 'rgba(226, 223, 216, 0.08)',
  },
  typography: {
    fonts: {
      display: 'Syne, sans-serif',
      mono: 'Space Grotesk, monospace',
      sans: 'Inter, sans-serif',
    },
    scale: {
      displayHero: 'text-5xl md:text-8xl lg:text-[100px] font-bold tracking-tight leading-[0.92]',
      displayTitle: 'text-3xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.98]',
      sectionTitle: 'text-2xl md:text-5xl font-bold tracking-tight',
      cardTitle: 'text-xl md:text-3xl font-semibold tracking-tight',
      bodyLarge: 'text-lg md:text-2xl font-light leading-relaxed text-[#C5C2BD]',
      bodyBase: 'text-sm md:text-base font-normal leading-relaxed text-[#9C9890]',
      bodySmall: 'text-xs md:text-sm font-normal text-[#7E7C77]',
      monoPlacard: 'font-mono-tech text-xs tracking-widest uppercase text-[#C5C2BD]',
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
    subtle: 'rounded-sm', // 2px
    base: 'rounded', // 4px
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
    glowPearl: 'shadow-[0_0_40px_rgba(247,246,244,0.08)]',
  },
  motion: {
    transitionFast: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
    transitionBase: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    transitionSlow: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
  },
} as const;

export type DesignTokenConfig = typeof DESIGN_TOKENS;
