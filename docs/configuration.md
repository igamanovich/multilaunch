# Configuration

[← Back to README](../README.md)

Site generation, `site.config.ts` and its validation work today. Feature flags, config-driven routing and creating sites from the admin panel are **planned**.

## Creating a site

```bash
pnpm create-site my-vpn --type=vpn --name="My VPN" --domain=myvpn.example
```

| Argument | Required | Default |
|----------|----------|---------|
| `<id>` | Yes | – (lowercase words and hyphens) |
| `--type` | Yes | – (`vpn`, `saas` or `steam`) |
| `--name` | No | The id in title case |
| `--domain` | No | `<id>.example` |

The command creates `apps/site-<id>/` and never overwrites an existing app. Then link the new workspace package and start it:

```bash
pnpm install
```

```bash
pnpm --filter @platform/site-my-vpn dev
```

The generator is a Node script with no dependencies:

```
tools/generators/create-site/
├── cli.mjs                    # Command-line arguments
├── create-site.mjs            # Validation and file generation
├── create-site.test.mjs
└── files/
    ├── shared/                # App files common to all sites
    ├── vpn/                   # VPN site.config.ts
    ├── saas/                  # SaaS site.config.ts
    └── steam/                 # Game key store site.config.ts
```

A test keeps the shared templates identical to the `site-vpn` demo.

### From the admin panel (planned)

1. Open **Sites → New Site**.
2. Pick a template: VPN, SaaS or Steam.
3. Set the name, domain, theme (preset or custom) and features.
4. The platform generates the site and deploys it. See [Deployment and operations](operations.md).

## `site.config.ts`

The single source of truth for a site. `defineConfig` validates it and throws on invalid values or unknown keys, which fails the build.

```typescript
import { defineConfig } from '@platform/config-schema';

export default defineConfig({
  meta: {
    name: 'SecureVPN',
    domain: 'securevpn.example',
    language: 'en', // optional, defaults to 'en'
    title: 'SecureVPN - Fast & Private VPN Service',
    description: 'Protect your privacy with strong encryption.',
  },
  theme: {
    preset: 'vpn-dark', // or 'saas-light', 'gaming-neon'
    customColors: { accent: '#f472b6' }, // optional, hex only
  },
  business: { type: 'vpn' }, // 'vpn' | 'saas' | 'steam'
  content: {
    nav: [{ label: 'Pricing', href: '#pricing' }],
    hero: {
      title: 'Private browsing, wherever you connect',
      subtitle: 'Encrypt your traffic with one tap.',
      primaryAction: { label: 'See plans', href: '#pricing' },
    },
    features: {
      title: 'Why SecureVPN',
      items: [{ title: 'Modern protocols', description: 'WireGuard and OpenVPN.' }],
    },
    pricing: {
      title: 'Simple pricing',
      plans: [
        {
          name: 'Monthly',
          price: '$9',
          period: 'month',
          features: ['All locations'],
          action: { label: 'Choose Monthly', href: '#pricing' },
        },
      ],
    },
  },
});
```

`vpn` and `saas` sites require `content.pricing`. A `steam` site requires `content.catalog`:

```typescript
catalog: {
  title: 'Game keys',
  games: [
    // platform: 'Steam' | 'Epic' | 'GOG'; region and inStock are optional
    { title: 'Star Drift', platform: 'Steam', price: '$19', region: 'Europe', inStock: true },
  ],
},
```

Colors you can override: `primary`, `onPrimary`, `accent`, `background`, `surface`, `foreground`, `muted`. Check contrast when overriding them; only the presets are tested.

Planned sections: `features` (analytics, chat, dark mode, cookie consent), payment and integration settings, and `routing`.

## Feature flags (planned)

Flags allow gradual rollout and A/B tests.

```typescript
// apps/site-vpn/feature-flags.ts
export const FEATURE_FLAGS = {
  // New pricing table, shown to 50% of users
  NEW_PRICING_UI: { enabled: true, rollout: 0.5 },

  // Crypto payments, allowlisted users only
  CRYPTO_PAYMENTS: {
    enabled: true,
    rollout: 0,
    allowlist: ['admin@securevpn.example'],
  },

  // AI support chat, everyone
  AI_CHAT: { enabled: true, rollout: 1 },
};
```

```tsx
import { useFeature } from '@platform/feature-flags';

function PricingPage() {
  const showNewUI = useFeature('NEW_PRICING_UI');

  return showNewUI ? <NewPricingTable /> : <OldPricingTable />;
}
```

## Config-driven routing (planned)

Pages listed in a future `routing` section would be generated statically by a catch-all route.

```tsx
// apps/site-vpn/app/[[...slug]]/page.tsx
import { notFound } from 'next/navigation';
import siteConfig from '../../site.config';
import { pageRegistry } from '../../page-registry'; // component name → component

export function generateStaticParams() {
  return siteConfig.routing.pages.map((page) => ({
    slug: page.path.split('/').filter(Boolean),
  }));
}

export default async function DynamicPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug = [] } = await params;
  const path = `/${slug.join('/')}`;
  const route = siteConfig.routing.pages.find((page) => page.path === path);

  if (!route) notFound();

  const Page = pageRegistry[route.component];
  return <Page />;
}
```
