import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const TEMPLATES = join(dirname(fileURLToPath(import.meta.url)), 'files');

export const SITE_TYPES = ['vpn', 'saas', 'steam'];

// Lowercase words joined by single hyphens. This also rules out path traversal.
const SLUG = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;
const HOSTNAME = /^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;

const titleCase = (slug) =>
  slug
    .split('-')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ');

/** A single-quoted TypeScript string literal. */
const quote = (value) => `'${JSON.stringify(value).slice(1, -1).replace(/\\"/g, '"').replace(/'/g, "\\'")}'`;

/** The lowest port above the admin panel (3000) that no app uses. */
function nextPort(appsDir) {
  const used = new Set();

  for (const app of readdirSync(appsDir)) {
    const manifest = join(appsDir, app, 'package.json');
    if (!existsSync(manifest)) continue;

    const port = JSON.parse(readFileSync(manifest, 'utf8')).scripts?.dev?.match(/--port (\d+)/)?.[1];
    if (port) used.add(Number(port));
  }

  let port = 3001;
  while (used.has(port)) port += 1;
  return port;
}

/**
 * Creates apps/site-<slug> from the templates. Everything is validated before
 * the first file is written, and an existing app is never overwritten.
 */
export function createSite({ root, slug, type, name, domain }) {
  if (!slug || !SLUG.test(slug)) {
    throw new Error(`Invalid site id "${slug ?? ''}". Use lowercase words and hyphens, like "my-vpn".`);
  }
  if (!SITE_TYPES.includes(type)) {
    throw new Error(`Unknown type "${type ?? ''}". Available types: ${SITE_TYPES.join(', ')}.`);
  }

  const siteName = (name ?? titleCase(slug)).trim();
  const siteDomain = domain ?? `${slug}.example`;

  if (!siteName) throw new Error('The site name must not be empty.');
  if (!HOSTNAME.test(siteDomain)) throw new Error(`Invalid domain "${siteDomain}".`);

  const appsDir = join(root, 'apps');
  const target = join(appsDir, `site-${slug}`);
  if (existsSync(target)) throw new Error(`${relative(root, target)} already exists.`);

  const port = nextPort(appsDir);
  const values = {
    __SLUG__: slug,
    __PORT__: String(port),
    __NAME__: quote(siteName),
    __DOMAIN__: quote(siteDomain),
  };
  // One pass, so a value that looks like a placeholder is not replaced again.
  const render = (text) => text.replace(/__(SLUG|PORT|NAME|DOMAIN)__/g, (key) => values[key]);

  const files = [];
  for (const source of [join(TEMPLATES, 'shared'), join(TEMPLATES, type)]) {
    for (const entry of readdirSync(source, { recursive: true, withFileTypes: true })) {
      if (!entry.isFile() || !entry.name.endsWith('.template')) continue;

      const from = join(entry.parentPath, entry.name);
      const to = join(target, relative(source, from).replace(/\.template$/, ''));

      mkdirSync(dirname(to), { recursive: true });
      writeFileSync(to, render(readFileSync(from, 'utf8')));
      files.push(relative(root, to));
    }
  }

  return { slug, port, dir: relative(root, target), files: files.sort() };
}
