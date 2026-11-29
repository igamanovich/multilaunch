# Deployment and operations

[← Back to README](../README.md)

This document describes the **planned** infrastructure. No pipelines or deployments exist yet.

## Hosting

Vercel, chosen for its native Next.js support. AWS Amplify and Netlify are the alternatives considered.

- Each `apps/site-*` is a separate Vercel project with its own domain.
- `apps/platform-admin` is a separate project on a subdomain, for example `admin.platform.example`.
- Libraries are built as needed and cached by Nx; there is no global build.

## Environments

| Environment | Where | Trigger |
|-------------|-------|---------|
| **Development** | Local dev server, Storybook for the UI kit | Manual |
| **Preview / staging** | Vercel preview deployments | Pull requests and feature branches |
| **Production** | Vercel production | Merge to `main` after checks pass |

## Pipeline

1. A pull request starts GitHub Actions, which runs checks on affected projects only:

   ```bash
   pnpm nx affected -t lint test build
   ```

2. Vercel creates a preview deployment for each affected app.
3. A merge to `main` deploys to production. Deployments are atomic and can be rolled back instantly.

## Launching a site from a template

Both the CLI and the admin panel use the same generator. From the panel, an API route (`/api/sites/create`) runs this flow:

1. Choose a template: VPN, SaaS or Steam.
2. Generate files and replace placeholders such as `{{siteName}}`.
3. Commit and push through the GitHub API.
4. Create the Vercel project and link the domain through the Vercel API.
5. Register the site in the admin database and set environment variables.

## Routine tasks

### Adding a language

1. Add the locale in `site.config.ts`: `languages: ['en', 'de']`.
2. Extract strings into `messages/<locale>.json` (for example with `next-intl`).
3. Produce a draft translation in a GitHub Action using the DeepL or Google Translate API.
4. Review it in the admin editor with live preview.

### SEO

- Global `title` and `description` come from `site.config.ts` and are applied through the Next.js Metadata API in `layout.tsx`.
- Individual pages override them by exporting `metadata`.
- `sitemap.ts` and `robots.ts` are generated from the routing config.
- The admin panel edits metadata and submits sitemaps through the Search Console API.

### Maintenance

- **Dependency upgrades** – `nx migrate`.
- **Backups** – code in Git; admin data in the database provider (for example Supabase).
- **Quality gates** – lint, format check and tests on every pull request.
