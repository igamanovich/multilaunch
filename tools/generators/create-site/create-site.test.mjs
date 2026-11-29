import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createSite, SITE_TYPES } from './create-site.mjs';

let root;
const read = (path) => readFileSync(join(root, path), 'utf8');

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'create-site-'));
  mkdirSync(join(root, 'apps'));
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

describe('createSite', () => {
  for (const type of SITE_TYPES) {
    it(`creates a complete ${type} app with no placeholders left`, () => {
      const site = createSite({ root, slug: 'my-shop', type });

      assert.ok(site.files.includes('apps/site-my-shop/site.config.ts'));
      assert.ok(site.files.includes('apps/site-my-shop/app/page.tsx'));
      for (const file of site.files) assert.doesNotMatch(read(file), /__[A-Z]+__/);

      const config = read('apps/site-my-shop/site.config.ts');
      assert.match(config, /name: 'My Shop'/);
      assert.match(config, /domain: 'my-shop\.example'/);
      assert.match(config, new RegExp(`type: '${type}'`));
      assert.equal(JSON.parse(read('apps/site-my-shop/package.json')).name, '@platform/site-my-shop');
    });
  }

  it('gives each site its own port', () => {
    mkdirSync(join(root, 'apps/site-old'));
    writeFileSync(join(root, 'apps/site-old/package.json'), '{"scripts":{"dev":"next dev --port 3001"}}');

    assert.equal(createSite({ root, slug: 'one', type: 'vpn' }).port, 3002);
    assert.equal(createSite({ root, slug: 'two', type: 'saas' }).port, 3003);
  });

  it('escapes quotes and backslashes in the name', () => {
    createSite({ root, slug: 'bob', type: 'saas', name: "Bob's \\ \"Tools\" __PORT__" });

    assert.ok(read('apps/site-bob/site.config.ts').includes(`name: 'Bob\\'s \\\\ "Tools" __PORT__'`));
  });

  it('never overwrites an existing app', () => {
    createSite({ root, slug: 'shop', type: 'vpn' });
    writeFileSync(join(root, 'apps/site-shop/site.config.ts'), 'edited');

    assert.throws(() => createSite({ root, slug: 'shop', type: 'vpn' }), /already exists/);
    assert.equal(read('apps/site-shop/site.config.ts'), 'edited');
  });

  it('rejects bad input without writing anything', () => {
    for (const options of [
      { slug: '../escape', type: 'vpn' },
      { slug: 'My Site', type: 'vpn' },
      { slug: 'ok', type: 'crypto' },
      { slug: 'ok', type: 'vpn', domain: 'not a domain' },
      { slug: 'ok', type: 'vpn', name: '   ' },
    ]) {
      assert.throws(() => createSite({ root, ...options }));
    }

    assert.deepEqual(readdirSync(join(root, 'apps')), []);
  });
});

describe('templates', () => {
  const repo = fileURLToPath(new URL('../../../', import.meta.url));
  const shared = fileURLToPath(new URL('./files/shared/', import.meta.url));

  // Guards against the demo sites and the templates drifting apart.
  it('match the files of the demo site', () => {
    const demo = join(repo, 'apps/site-vpn');
    assert.ok(existsSync(demo));

    for (const file of ['app/layout.tsx', 'app/page.tsx', 'app/globals.css', 'next.config.mjs', 'postcss.config.mjs', 'tsconfig.json']) {
      assert.equal(readFileSync(join(shared, `${file}.template`), 'utf8'), readFileSync(join(demo, file), 'utf8'), file);
    }

    const template = JSON.parse(readFileSync(join(shared, 'package.json.template'), 'utf8'));
    const manifest = JSON.parse(readFileSync(join(demo, 'package.json'), 'utf8'));
    assert.deepEqual(template.dependencies, manifest.dependencies);
    assert.deepEqual(template.devDependencies, manifest.devDependencies);
  });
});
