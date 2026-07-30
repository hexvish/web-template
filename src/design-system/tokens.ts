/**
 * EXPERIENTIAL TECHNOLOGY DESIGN SYSTEM TOKENS
 * Single Source of Truth for Design System Architecture & Engineering Specs
 */

export const DESIGN_TOKENS = {
  colors: {
    obsidian: '#090A0F', // Primary Dark Background
    deepSlate: '#111319', // Card / Surface Level 1
    mutedTitanium: '#1D212A', // Surface Level 2 / Hover State
    coldSteel: '#2E3440', // Borders & Dividing Lines
    metallicSubtle: '#434C5E', // Secondary Borders
    textPrimary: '#F3F4F6', // High-contrast Off-White
    textSecondary: '#9CA3AF', // Muted Silver
    textTertiary: '#6B7280', // Dark Silver / Labels
    accentCyan: '#00F0FF', // Precision Engineering Accent
    accentGlow: 'rgba(0, 240, 255, 0.12)',
  },
  typography: {
    fonts: {
      display: 'Syne, sans-serif',
      mono: 'Space Grotesk, monospace',
      sans: 'Inter, sans-serif',
    },
    scale: {
      displayHero: 'text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.92]',
      displayTitle: 'text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.02]',
      sectionTitle: 'text-2xl md:text-4xl font-semibold tracking-tight',
      cardTitle: 'text-xl md:text-2xl font-medium tracking-tight',
      bodyLarge: 'text-lg md:text-xl font-normal leading-relaxed text-gray-300',
      bodyBase: 'text-sm md:text-base font-normal leading-relaxed text-gray-400',
      bodySmall: 'text-xs md:text-sm font-normal text-gray-400',
      monoTechnical: 'font-mono-tech text-xs tracking-wider uppercase text-gray-400',
      monoLarge: 'font-mono-tech text-sm md:text-base tracking-wider uppercase',
    },
  },
  spacing: {
    sectionPaddingDesktop: 'py-24 md:py-32 lg:py-40',
    sectionPaddingMobile: 'py-16 md:py-20',
    containerMaxWidth: 'max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12',
    gridGapLarge: 'gap-8 lg:gap-12',
    gridGapBase: 'gap-4 lg:gap-6',
  },
  borderRadius: {
    none: 'rounded-none',
    subtle: 'rounded-sm', // 2px
    base: 'rounded', // 4px
    lg: 'rounded-lg', // 8px
    full: 'rounded-full',
  },
  borders: {
    subtle: 'border border-white/[0.07]',
    titanium: 'border border-[#2E3440]',
    accentHover: 'hover:border-[#00F0FF]/40 transition-colors duration-300',
  },
  elevation: {
    level0: 'shadow-none',
    level1: 'shadow-[0_10px_30px_rgba(0,0,0,0.5)]',
    level2: 'shadow-[0_20px_50px_rgba(0,0,0,0.7)]',
    glowCyan: 'shadow-[0_0_30px_rgba(0,240,255,0.15)]',
  },
  motion: {
    transitionFast: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
    transitionBase: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
    transitionSlow: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    scrollReveal: {
      initial: { opacity: 0, y: 30 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: '-50px' },
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
    staggerContainer: {
      initial: {},
      whileInView: { transition: { staggerChildren: 0.1 } },
    },
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
} as const;

export type DesignTokenConfig = typeof DESIGN_TOKENS;
