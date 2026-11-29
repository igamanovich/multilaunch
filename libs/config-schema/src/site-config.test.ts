import { describe, expect, it } from 'vitest';
import { defineConfig, type SiteConfigInput } from './site-config';

const valid: SiteConfigInput = {
  meta: { name: 'Acme', domain: 'acme.example', title: 'Acme', description: 'Acme site' },
  theme: { preset: 'saas-light' },
  business: { type: 'saas' },
  content: {
    nav: [],
    hero: { title: 'Hi', subtitle: 'There', primaryAction: { label: 'Go', href: '#' } },
    features: { title: 'Features', items: [{ title: 'Fast', description: 'Very' }] },
    pricing: {
      title: 'Pricing',
      plans: [{ name: 'Free', price: '$0', features: ['One'], action: { label: 'Go', href: '#' } }],
    },
  },
};

describe('defineConfig', () => {
  it('fills in defaults', () => {
    const config = defineConfig(valid);

    expect(config.meta.language).toBe('en');
    expect(config.content.pricing?.plans[0]?.highlighted).toBe(false);
  });

  it('requires a catalog for a game key store and pricing for other sites', () => {
    const { pricing, ...content } = valid.content;

    expect(() => defineConfig({ ...valid, business: { type: 'steam' } })).toThrow(/content\.catalog/);
    expect(() => defineConfig({ ...valid, content })).toThrow(/content\.pricing/);
    expect(
      defineConfig({
        ...valid,
        business: { type: 'steam' },
        content: {
          ...content,
          catalog: { title: 'Games', games: [{ title: 'A', platform: 'GOG', price: '$1' }] },
        },
      }).content.catalog?.games[0],
    ).toMatchObject({ region: 'Global', inStock: true });
  });

  it('rejects a color that is not hex', () => {
    expect(() =>
      defineConfig({
        ...valid,
        theme: { preset: 'saas-light', customColors: { primary: 'red; }' } },
      }),
    ).toThrow(/theme\.customColors\.primary/);
  });

  it('rejects unknown keys, so typos do not pass silently', () => {
    const typo = { ...valid, theme: { preset: 'saas-light', customColor: {} } };

    expect(() => defineConfig(typo as SiteConfigInput)).toThrow(/customColor/);
  });
});
