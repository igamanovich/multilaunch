import type { SiteConfig, ThemeColors } from '@platform/config-schema';

export interface Theme {
  colorScheme: 'light' | 'dark';
  colors: ThemeColors;
  fontFamily: string;
  radius: string;
}

export const presets: Record<SiteConfig['theme']['preset'], Theme> = {
  'vpn-dark': {
    colorScheme: 'dark',
    colors: {
      primary: '#4f46e5',
      onPrimary: '#ffffff',
      accent: '#22d3ee',
      background: '#0b1020',
      surface: '#151c32',
      foreground: '#f1f5f9',
      muted: '#94a3b8',
    },
    fontFamily: 'ui-sans-serif, system-ui, sans-serif',
    radius: '0.75rem',
  },
  'saas-light': {
    colorScheme: 'light',
    colors: {
      primary: '#047857',
      onPrimary: '#ffffff',
      accent: '#b45309',
      background: '#fbfaf7',
      surface: '#ffffff',
      foreground: '#1c1917',
      muted: '#57534e',
    },
    fontFamily: 'ui-rounded, "Avenir Next", system-ui, sans-serif',
    radius: '1.25rem',
  },
  'gaming-neon': {
    colorScheme: 'dark',
    colors: {
      primary: '#c026d3',
      onPrimary: '#ffffff',
      accent: '#a3e635',
      background: '#0d0a14',
      surface: '#191325',
      foreground: '#f5f3ff',
      muted: '#aaa1c0',
    },
    fontFamily: '"Trebuchet MS", ui-sans-serif, system-ui, sans-serif',
    radius: '0.25rem',
  },
};
