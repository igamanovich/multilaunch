# Architecture

[← Back to README](../README.md)

This document describes the **target** design. Today the repository has `config-schema`, `theme-engine`, a first part of `ui-kit` and `business-blocks` (the game catalog), three demo sites, the `create-site` generator and the admin route skeleton.

## Target structure

```
multilaunch/
├── apps/
│   ├── platform-admin/        # Management panel for all sites
│   ├── site-vpn/
│   ├── site-saas/
│   └── site-steam/
├── libs/
│   ├── ui-kit/                # Design system
│   ├── theme-engine/          # Theming
│   ├── business-blocks/       # Vertical-specific blocks
│   ├── config-schema/         # Zod schemas for configuration
│   ├── feature-flags/         # Gradual rollout
│   └── shared-utils/          # Hooks, helpers, types
└── tools/
    └── generators/create-site/  # Site generator and templates
```

## Why a monorepo

- **Atomic changes** – one commit updates a UI component across all sites.
- **Dependency graph** – Nx knows what to rebuild when a library changes.
- **Caching** – unchanged code is not rebuilt.
- **Single codebase** – no version drift between sites.
- **Affected builds** – a pull request builds only what it changed.

Rejected alternative: **polyrepo**. Fifteen repositories require fifteen dependency synchronizations, and one component change becomes fifteen pull requests.

## Code reuse

1. Each library is a workspace package, for example `@platform/ui-kit`.
2. Apps declare it as a dependency (`"workspace:*"`) and import it: `import { Hero } from '@platform/ui-kit'`.
3. Libraries ship TypeScript source; Next.js compiles it through `transpilePackages`.
4. Nx follows these dependencies, so changing a library invalidates the builds of the apps that use it.

## Admin panel (`apps/platform-admin`)

A single place to manage all sites.

```
apps/platform-admin/src/app/
├── (auth)/                    # login, register                 (planned)
├── dashboard/
│   ├── layout.tsx
│   ├── page.tsx               # Overview
│   └── sites/
│       ├── page.tsx           # All sites
│       ├── new/               # Create a site                   (planned)
│       └── [id]/
│           ├── page.tsx       # Site details
│           └── edit/          # Site settings                   (planned)
├── editor/[siteId]/           # Visual page builder
│   └── components/            # BlockPalette, PropertyPanel, PreviewMode (planned)
├── templates/                 # VPN / SaaS / Steam templates
├── themes/                    # Color and font customizer
├── settings/                  # Global settings                 (planned)
└── api/                       # Route Handlers                  (planned)
```

Entries without a "planned" mark exist as placeholder pages.

**Key features:** drag-and-drop page editor, live preview, cloning sites from templates, theme and component management, publish and unpublish.

## Libraries

### `ui-kit`

The shared design system. See [UI kit and theming](ui-kit.md). Target file layout per component:

```
libs/ui-kit/src/
├── primitives/                # Button/, Input/, Card/, ...
│   └── Button/
│       ├── Button.tsx
│       ├── Button.stories.tsx
│       ├── Button.test.tsx
│       └── index.ts
├── compositions/              # Hero/, Pricing/, ...
├── layouts/                   # Header/, Footer/, ...
├── forms/
└── styles/
    ├── globals.css
    └── tokens.css             # CSS variables
```

### `theme-engine`

Theming without changing component code.

```
libs/theme-engine/src/
├── presets.ts                 # vpn-dark, saas-light, gaming-neon
└── theme.ts                   # resolveTheme, themeToStyle
```

### `config-schema`

```
libs/config-schema/src/
└── site-config.ts             # Zod schema and defineConfig
```

### `business-blocks`

Implemented so far: `GameCatalog` and `GameKeyCard`, which show platform, price, region and availability. The tables below are the target set.

Vertical-specific blocks built on `ui-kit` and `theme-engine`.

**VPN** (`src/vpn/`)

| Block | Purpose |
|-------|---------|
| `ServerSelector` | Interactive server map with ping |
| `SpeedTest` | Connection speed widget |
| `ProtocolInfo` | OpenVPN / WireGuard / IKEv2 comparison |
| `EncryptionBadge` | Encryption level indicator |
| `ConnectionStatus` | Real-time connection status |
| `DeviceCompatibility` | Supported platforms |

**SaaS** (`src/saas/`)

| Block | Purpose |
|-------|---------|
| `FeatureComparison` | Free / Pro / Enterprise plan table |
| `IntegrationsList` | Searchable grid of integrations |
| `UsageMetrics` | Dashboard preview with charts |
| `APIDocumentation` | Interactive API docs |
| `StatusPage` | Uptime widget |
| `TrialCounter` | Trial period countdown |

**Steam keys** (`src/steam/`)

| Block | Purpose |
|-------|---------|
| `GameKeyCard` | Game card with platform, price, availability |
| `PlatformBadges` | Steam / Epic / EA / GOG icons |
| `InstantDelivery` | Key delivery timer (1–5 minutes) |
| `RegionLock` | Regional restriction indicator |
| `KeyActivation` | Step-by-step activation guide |
| `GameGallery` | Screenshot slider |

### `shared-utils` (planned)

```
libs/shared-utils/src/
├── hooks/                     # useMediaQuery, useLocalStorage
├── helpers/                   # cn, formatDate
└── types/common.types.ts
```

## Site isolation

| Level | Isolation |
|-------|-----------|
| **Code** | Each site is a separate Next.js app with its own routing and dependencies. |
| **Configuration** | Each site has its own `site.config.ts`. |
| **Deployment** | One Vercel project per site; a failure stays local. |
| **Data** | Separate environment variables: API keys, database URLs, analytics tokens. |

Example domain mapping:

```
securevpn.example  → apps/site-vpn
cloudkeys.example  → apps/site-steam
protools.example   → apps/site-saas
```
