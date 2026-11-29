# 🚀 Multilaunch

**One codebase, many brands.** A front-end platform designed to launch 15+ branded websites per month.

![Status](https://img.shields.io/badge/status-early%20development-orange)
![Monorepo](https://img.shields.io/badge/monorepo-Nx-143055)
![Framework](https://img.shields.io/badge/framework-Next.js%2016-black)
![Language](https://img.shields.io/badge/language-TypeScript-3178c6)

Three sites, the same components. The only difference is one configuration file each.

| SecureVPN | ProTools | CloudKeys |
|-----------|----------|-----------|
| ![Dark VPN landing page](docs/images/site-vpn.jpg) | ![Light SaaS landing page](docs/images/site-saas.jpg) | ![Game key store landing page](docs/images/site-steam.jpg) |

> [!NOTE]
> The project is in **early development**. The core works: validated site configs, theming, a small UI kit, a game catalog block, three demo sites and a site generator. Admin panel features and deployment automation are still [planned](#roadmap). The brands and prices are fictional.

## Quick start

Requires Node.js 22.12+ and pnpm.

```bash
pnpm install
```

```bash
pnpm dev
```

| App | URL |
|-----|-----|
| SecureVPN demo | http://localhost:3001 |
| ProTools demo | http://localhost:3002 |
| CloudKeys demo | http://localhost:3003 |
| Admin panel (placeholders) | http://localhost:3000 |

| Command | Does |
|---------|------|
| `pnpm test` | Runs unit tests |
| `pnpm typecheck` | Type-checks all projects |
| `pnpm build` | Builds all apps |

## Create a new site

```bash
pnpm create-site my-vpn --type=vpn
```

```bash
pnpm install
```

```bash
pnpm dev
```

This creates `apps/site-my-vpn` from a template and gives it the next free port, which the command prints. Types: `vpn`, `saas` and `steam`. The texts and prices are placeholders to edit. See [Configuration](docs/configuration.md#creating-a-site).

## How a site is made

A site is a typed config. An excerpt from [`apps/site-vpn/site.config.ts`](apps/site-vpn/site.config.ts):

```typescript
export default defineConfig({
  meta: { name: 'SecureVPN', domain: 'securevpn.example', /* ... */ },
  theme: { preset: 'vpn-dark' },
  business: { type: 'vpn' },
  content: { nav: [/* ... */], hero: {/* ... */}, features: {/* ... */}, pricing: {/* ... */} },
});
```

An invalid color, a missing field or a misspelled key fails the build.

## The problem

Launching a new marketing or product site usually means copying the last one. After a dozen copies, every fix has to be repeated a dozen times and the sites drift apart.

Multilaunch treats a site as **configuration on top of shared building blocks**:

- **Shared once** – UI components, layouts and forms live in a single library.
- **Branded per site** – a theme preset and a few overrides change colors and typography without touching components.
- **Isolated in production** – each site is its own Next.js app with its own domain, environment and deployment.
- **Generated, not copied** – a new site comes from a template, via CLI or admin panel.

The target verticals are **VPN**, **SaaS** and **game key (Steam)** stores.

## Architecture

```mermaid
flowchart TD
    schema["libs/config-schema<br/>validation"] --> theme["libs/theme-engine<br/>theming"]
    schema --> vpn["apps/site-vpn"]
    schema --> saas["apps/site-saas"]
    schema --> steam["apps/site-steam"]
    theme --> vpn
    theme --> saas
    theme --> steam
    ui["libs/ui-kit<br/>components"] --> blocks["libs/business-blocks<br/>game catalog"]
    ui --> vpn
    ui --> saas
    ui --> steam
    blocks --> vpn
    blocks --> saas
    blocks --> steam
```

Arrows point from a library to the code that uses it.

### Key decisions

| Decision | Why |
|----------|-----|
| **Monorepo** (Nx + pnpm workspaces) | One commit updates a component for every site; only affected projects are rebuilt; no version drift. |
| **One Next.js app per site** | Independent deploys; a failure on one site does not affect the others. |
| **CSS variables for theming** | Unique branding from one component set, with no component forks. |
| **Own UI kit** on Tailwind CSS | Full control over styles without the overhead of a large component framework. |
| **Typed, validated site config** | Mistakes in a site's setup fail the build instead of reaching production. |

A polyrepo was rejected: 15 repositories would mean 15 dependency upgrades and 15 pull requests for a single component change.

## Stack

| Technology | Version | Role |
|------------|---------|------|
| [Nx](https://nx.dev) | 24 | Task orchestration, build cache, dependency graph |
| [pnpm](https://pnpm.io) | 11 | Package management and workspaces |
| [Next.js](https://nextjs.org) | 16 | App Router, static generation |
| [React](https://react.dev) | 19 | UI |
| [TypeScript](https://www.typescriptlang.org) | 5.9 | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Styling |
| [Zod](https://zod.dev) | 4 | Config validation |
| [Vitest](https://vitest.dev) | 5 | Unit tests |

## Repository layout

```
multilaunch/
├── apps/
│   ├── site-vpn/                    # Demo site, dark theme
│   ├── site-saas/                   # Demo site, light theme
│   ├── site-steam/                  # Demo game key store
│   └── platform-admin/              # Admin panel route skeleton
├── libs/
│   ├── config-schema/               # Site config schema and validation
│   ├── theme-engine/                # Presets and CSS variables
│   ├── ui-kit/                      # Shared components
│   └── business-blocks/             # Vertical-specific blocks
├── tools/generators/create-site/    # Site generator and templates
└── docs/                            # Documentation
```

## Documentation

| Document | Contents |
|----------|----------|
| [Architecture](docs/architecture.md) | Current and target structure, libraries, site isolation |
| [Configuration](docs/configuration.md) | `site.config.ts`, feature flags, routing, creating a site |
| [UI kit and theming](docs/ui-kit.md) | Theme engine, component inventory, quality standards |
| [Deployment and operations](docs/operations.md) | Environments, CI/CD, automation of routine tasks |

## Roadmap

- [x] Architecture design
- [x] Nx and pnpm workspace
- [x] `config-schema` and `theme-engine`
- [x] First `ui-kit` components
- [x] Demo sites: VPN, SaaS and game keys
- [x] `create-site` generator
- [x] Steam keys template and game catalog
- [ ] More vertical-specific blocks
- [ ] Admin panel: site management and theme editor
- [ ] Visual page builder
- [ ] CI/CD, deployment and payments

## License

[MIT](LICENSE) © 2026 Ivan Gamanovich
