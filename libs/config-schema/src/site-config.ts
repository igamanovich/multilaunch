import { z } from 'zod';

/** Hex only: theme values end up in CSS, so arbitrary strings are rejected. */
const hexColor = z.string().regex(/^#[0-9a-f]{6}$/i, 'Expected a color like #6366f1');

const text = z.string().trim().min(1);
const link = z.strictObject({ label: text, href: text });

export const themeColorsSchema = z.strictObject({
  primary: hexColor,
  onPrimary: hexColor,
  accent: hexColor,
  background: hexColor,
  surface: hexColor,
  foreground: hexColor,
  muted: hexColor,
});

const gameSchema = z.strictObject({
  title: text,
  platform: z.enum(['Steam', 'Epic', 'GOG']),
  price: text,
  region: text.default('Global'),
  inStock: z.boolean().default(true),
});

const siteShape = z.strictObject({
  meta: z.strictObject({
    name: text,
    domain: z.hostname(),
    language: z.string().min(2).default('en'),
    title: text,
    description: text,
  }),
  theme: z.strictObject({
    preset: z.enum(['vpn-dark', 'saas-light', 'gaming-neon']),
    customColors: themeColorsSchema.partial().optional(),
  }),
  business: z.strictObject({
    type: z.enum(['vpn', 'saas', 'steam']),
  }),
  content: z.strictObject({
    nav: z.array(link),
    hero: z.strictObject({
      eyebrow: text.optional(),
      title: text,
      subtitle: text,
      primaryAction: link,
      secondaryAction: link.optional(),
    }),
    features: z.strictObject({
      title: text,
      items: z.array(z.strictObject({ title: text, description: text })).min(1),
    }),
    catalog: z
      .strictObject({ title: text, games: z.array(gameSchema).min(1) })
      .optional(),
    pricing: z
      .strictObject({
        title: text,
        plans: z
          .array(
            z.strictObject({
              name: text,
              price: text,
              period: text.optional(),
              features: z.array(text).min(1),
              action: link,
              highlighted: z.boolean().default(false),
            }),
          )
          .min(1),
      })
      .optional(),
  }),
});

export const siteConfigSchema = siteShape.superRefine(({ business, content }, context) => {
  // Each vertical needs the section that sells its product.
  const section = business.type === 'steam' ? 'catalog' : 'pricing';

  if (!content[section]) {
    context.addIssue({
      code: 'custom',
      path: ['content', section],
      message: `Required for a ${business.type} site`,
    });
  }
});

export type SiteConfig = z.output<typeof siteConfigSchema>;
export type SiteConfigInput = z.input<typeof siteConfigSchema>;
export type ThemeColors = z.output<typeof themeColorsSchema>;

/** Validates a site config. Throws, and so fails the build, when it is invalid. */
export function defineConfig(config: SiteConfigInput): SiteConfig {
  const result = siteConfigSchema.safeParse(config);

  if (!result.success) {
    throw new Error(`Invalid site config:\n${z.prettifyError(result.error)}`);
  }

  return result.data;
}
