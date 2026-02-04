/**
 * CYBER-OBSIDIAN THEME TOKENS
 * Type-safe color constants matching CSS variables
 * Usage: Import these for programmatic color access (charts, canvas, etc.)
 * 
 * Design System: Purple-centric with emerald/amber accents
 */

export const cyberColors = {
  // Base Obsidian Palette
  obsidian: {
    950: '#050505',
    900: '#0a0a0f',
    800: '#0f0f1a',
    700: '#151520',
    600: '#1a1a2e',
    500: '#252540',
  },
  
  // Primary: Purple (replaces all cyan accents)
  purple: {
    DEFAULT: '#a855f7',
    light: '#c084fc',
    dark: '#7c3aed',
    glow: 'rgba(168, 85, 247, 0.4)',
    glowStrong: 'rgba(168, 85, 247, 0.6)',
  },
  
  // Secondary: Emerald (success states)
  emerald: {
    DEFAULT: '#10b981',
    light: '#34d399',
    dark: '#059669',
    glow: 'rgba(16, 185, 129, 0.4)',
  },
  
  // Tertiary: Amber (warnings, highlights)
  amber: {
    DEFAULT: '#f59e0b',
    light: '#fbbf24',
    dark: '#d97706',
    glow: 'rgba(245, 158, 11, 0.4)',
  },
  
  // Semantic Colors
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#a855f7', // Purple instead of cyan
  
  // Text Colors
  text: {
    primary: '#f1f5f9',
    secondary: '#94a3b8',
    muted: '#64748b',
    disabled: '#475569',
  },
  
  // Border Colors
  border: {
    subtle: 'rgba(255, 255, 255, 0.05)',
    default: 'rgba(255, 255, 255, 0.1)',
    hover: 'rgba(168, 85, 247, 0.3)',
  },
  
  // Glassmorphism
  glass: {
    background: 'rgba(15, 23, 42, 0.4)',
    backgroundHover: 'rgba(15, 23, 42, 0.6)',
    border: 'rgba(255, 255, 255, 0.05)',
  },
} as const;

// Type helper for color keys
export type CyberColorKey = keyof typeof cyberColors;

// Layout constants
export const layoutTokens = {
  sidebar: {
    width: 280,
    widthCollapsed: 72,
    transitionDuration: 300,
  },
  topbar: {
    height: 64,
  },
  borderRadius: {
    sm: '0.125rem',
    DEFAULT: '0.25rem',
    lg: '0.5rem',
    xl: '0.75rem',
    none: '0',
  },
  zIndex: {
    sidebar: 100,
    modal: 200,
    toast: 300,
    tooltip: 400,
    max: 9999,
  },
} as const;

// Animation constants
export const animationTokens = {
  duration: {
    fast: 0.15,
    DEFAULT: 0.3,
    slow: 0.5,
    slower: 0.8,
  },
  easing: {
    default: [0.4, 0, 0.2, 1],
    bounce: [0.68, -0.55, 0.265, 1.55],
    spring: { type: "spring", stiffness: 400, damping: 30 },
    smooth: [0.25, 0.1, 0.25, 1],
  },
  stagger: {
    fast: 0.05,
    DEFAULT: 0.1,
    slow: 0.15,
  },
} as const;

// Glow shadow utilities
export const glowShadows = {
  purple: '0 0 20px rgba(168, 85, 247, 0.4), 0 0 40px rgba(168, 85, 247, 0.2)',
  purpleStrong: '0 0 30px rgba(168, 85, 247, 0.6), 0 0 60px rgba(168, 85, 247, 0.3)',
  emerald: '0 0 20px rgba(16, 185, 129, 0.4), 0 0 40px rgba(16, 185, 129, 0.2)',
  amber: '0 0 20px rgba(245, 158, 11, 0.4), 0 0 40px rgba(245, 158, 11, 0.2)',
  none: 'none',
} as const;

// Game-specific semantic tokens (based on Sproutly codebase)
export const gameTokens = {
  // XP Progression
  xp: {
    perLevel: 1000,
    perStar: 50,
    perCompletion: 100,
    bonusPerfect: 50,
    bonusOptimal: 25,
  },
  
  // Level thresholds
  levelThresholds: [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500, 5500],
  
  // Sector colors (all purple-based)
  sectors: {
    alpha: cyberColors.purple.DEFAULT,
    beta: cyberColors.purple.light,
    gamma: cyberColors.emerald.DEFAULT,
  },
  
  // Achievement tiers (purple progression)
  tiers: {
    0: { name: 'CADET', color: cyberColors.text.muted, glow: 'none' },
    1: { name: 'OPERATOR', color: cyberColors.purple.light, glow: glowShadows.purple },
    2: { name: 'SPECIALIST', color: cyberColors.amber.DEFAULT, glow: glowShadows.amber },
    3: { name: 'ELITE', color: cyberColors.emerald.DEFAULT, glow: glowShadows.emerald },
  },
} as const;

// Utility function to get tier by level
export function getTierByLevel(level: number): typeof gameTokens.tiers[0 | 1 | 2 | 3] {
  const tier = Math.min(3, Math.floor(level / 5)) as 0 | 1 | 2 | 3;
  return gameTokens.tiers[tier];
}

// Utility to calculate level from XP
export function calculateLevel(xp: number): number {
  const thresholds = gameTokens.levelThresholds;
  for (let i = thresholds.length - 1; i >= 0; i--) {
    if (xp >= thresholds[i]) return i + 1;
  }
  return 1;
}

// Utility to get XP progress within current level
export function getLevelProgress(xp: number): { current: number; next: number; percentage: number } {
  const currentLevel = calculateLevel(xp);
  const prevThreshold = gameTokens.levelThresholds[currentLevel - 1] || 0;
  const nextThreshold = gameTokens.levelThresholds[currentLevel] || 10000;
  const current = xp - prevThreshold;
  const needed = nextThreshold - prevThreshold;
  return {
    current,
    next: needed,
    percentage: Math.min(100, (current / needed) * 100),
  };
}
