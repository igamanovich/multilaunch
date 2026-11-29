import type { SiteConfig } from '@platform/config-schema';
import { presets, type Theme } from './presets';

/** The preset named in the config, with the site's color overrides applied. */
export function resolveTheme({ preset, customColors }: SiteConfig['theme']): Theme {
  const base = presets[preset];

  return { ...base, colors: { ...base.colors, ...customColors } };
}

const kebabCase = (value: string) => value.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/**
 * Style object for the root element. Rendering it on the server means the page
 * is themed on first paint, without client-side JavaScript.
 */
export function themeToStyle(theme: Theme): Record<string, string> {
  const colors = Object.entries(theme.colors).map(([name, value]) => [
    `--theme-${kebabCase(name)}`,
    value,
  ]);

  return {
    ...Object.fromEntries(colors),
    '--theme-font': theme.fontFamily,
    '--theme-radius': theme.radius,
    colorScheme: theme.colorScheme,
  };
}
