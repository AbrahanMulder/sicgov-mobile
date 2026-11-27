export const LIGHT_COLORS = {
  primary: '#0f172a',      // Slate 900
  secondary: '#1e293b',    // Slate 800
  accent: '#d97706',       // Warm Amber 600
  accentLight: '#fef3c7',  // Amber 100
  background: '#f8fafc',   // Slate 50
  surface: '#ffffff',      // Pure White
  surfaceAlt: '#f1f5f9',   // Slate 100
  card: '#ffffff',
  cardBorder: '#e2e8f0',

  // Status colors
  success: '#059669',      // Emerald 600
  successLight: '#d1fae5', // Emerald 100
  warning: '#d97706',      // Amber 600
  warningLight: '#fef3c7',
  danger: '#dc2626',       // Red 600
  dangerLight: '#fee2e2',
  info: '#2563eb',         // Blue 600
  infoLight: '#dbeafe',

  // Text colors
  textPrimary: '#0f172a',  // Deep dark text
  textSecondary: '#475569',// Slate 600
  textMuted: '#64748b',    // Slate 500
  textLight: '#ffffff',

  // Borders & Dividers
  border: '#e2e8f0',
  borderDark: '#cbd5e1',

  // Header & Tab bar
  headerBg: '#0f172a',
  headerText: '#ffffff',
  tabBarBg: '#ffffff',
  tabBarBorder: '#e2e8f0',
  tabBarActive: '#0f172a',
  tabBarInactive: '#64748b',

  isDark: false,
};

export const DARK_COLORS = {
  primary: '#38bdf8',      // Sky 400
  secondary: '#1e293b',    // Slate 800
  accent: '#fbbf24',       // Warm Amber 400
  accentLight: '#78350f',  // Amber 900
  background: '#0b0f19',   // Deep Midnight
  surface: '#161f30',      // Elevated Dark Slate
  surfaceAlt: '#1f293d',   // Slate 800 card
  card: '#161f30',
  cardBorder: '#26354a',

  // Status colors
  success: '#34d399',      // Emerald 400
  successLight: '#064e3b', // Deep Emerald
  warning: '#fbbf24',      // Amber 400
  warningLight: '#78350f',
  danger: '#f87171',       // Red 400
  dangerLight: '#7f1d1d',
  info: '#60a5fa',         // Blue 400
  infoLight: '#1e3a8a',

  // Text colors
  textPrimary: '#f8fafc',  // Crisp White
  textSecondary: '#94a3b8',// Slate 400
  textMuted: '#64748b',    // Slate 500
  textLight: '#ffffff',

  // Borders & Dividers
  border: '#243044',
  borderDark: '#334155',

  // Header & Tab bar
  headerBg: '#0b0f19',
  headerText: '#f8fafc',
  tabBarBg: '#101726',
  tabBarBorder: '#1e293d',
  tabBarActive: '#fbbf24',
  tabBarInactive: '#94a3b8',

  isDark: true,
};

export const getThemeColors = (isDark = false) => {
  return isDark ? DARK_COLORS : LIGHT_COLORS;
};

// Default fallback to LIGHT_COLORS for backward compatibility
export const COLORS = LIGHT_COLORS;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const FONT_SIZE = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 18,
  xl: 22,
  xxl: 26,
};

export const BORDER_RADIUS = {
  xs: 4,
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
  full: 9999,
};
