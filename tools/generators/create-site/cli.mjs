import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { createSite, SITE_TYPES } from './create-site.mjs';

const USAGE = `Usage: pnpm create-site <id> --type=<${SITE_TYPES.join('|')}> [--name="My Site"] [--domain=my-site.com]`;

try {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      type: { type: 'string' },
      name: { type: 'string' },
      domain: { type: 'string' },
      help: { type: 'boolean', short: 'h' },
    },
  });

  if (values.help) {
    console.log(USAGE);
  } else {
    if (positionals.length !== 1) throw new Error('Provide exactly one site id.');

    const root = fileURLToPath(new URL('../../../', import.meta.url));
    const site = createSite({ root: join(root), slug: positionals[0], ...values });

    console.log(`Created ${site.dir}:\n${site.files.map((file) => `  ${file}`).join('\n')}`);
    console.log(`\nNext steps:
  pnpm install
  pnpm --filter @platform/site-${site.slug} dev    # http://localhost:${site.port}
  Edit ${site.dir}/site.config.ts`);
  }
} catch (error) {
  console.error(`${error.message}\n\n${USAGE}`);
  process.exitCode = 1;
}
