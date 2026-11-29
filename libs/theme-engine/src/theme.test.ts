import { describe, expect, it } from 'vitest';
import { presets } from './presets';
import { resolveTheme, themeToStyle } from './theme';

describe('resolveTheme', () => {
  it('overrides only the given colors and leaves the preset intact', () => {
    const theme = resolveTheme({ preset: 'vpn-dark', customColors: { primary: '#000000' } });

    expect(theme.colors.primary).toBe('#000000');
    expect(theme.colors.accent).toBe(presets['vpn-dark'].colors.accent);
    expect(presets['vpn-dark'].colors.primary).not.toBe('#000000');
  });
});

describe('themeToStyle', () => {
  it('produces kebab-case CSS variables', () => {
    const style = themeToStyle(presets['saas-light']);

    expect(style['--theme-on-primary']).toBe('#ffffff');
    expect(style.colorScheme).toBe('light');
  });
});

/** WCAG relative luminance contrast ratio. */
function contrast(a: string, b: string) {
  const luminance = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r! + 0.7152 * g! + 0.0722 * bl!;
  };
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
}

describe.each(Object.entries(presets))('%s preset', (_, { colors }) => {
  it.each([
    ['foreground', 'background'],
    ['muted', 'background'],
    ['muted', 'surface'],
    ['accent', 'background'],
    ['onPrimary', 'primary'],
  ] as const)('keeps %s readable on %s (WCAG AA)', (text, bg) => {
    expect(contrast(colors[text], colors[bg])).toBeGreaterThanOrEqual(4.5);
  });
});
