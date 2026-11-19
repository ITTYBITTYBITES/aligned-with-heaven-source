#!/usr/bin/env node
/**
 * Post-build sanity checks:
 *  1. every internal href/src in dist/*.html resolves to a real file
 *     (directory routes resolve to <dir>/index.html),
 *  2. sitemap-index.xml exists,
 *  3. llms.txt was emitted.
 * Exits non-zero on any failure.
 */
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = new URL('../dist', import.meta.url).pathname;
const failures = [];

function* walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) yield* walk(full);
    else if (full.endsWith('.html')) yield full;
  }
}

const attrRe = /(?:href|src)="([^"#][^"]*)"/g;
const existsFor = (pathname) => {
  if (/\.(png|jpe?g|webp|gif|svg|ico|css|js|json|xml|txt|webmanifest|pdf)$/i.test(pathname)) {
    return existsSync(join(dist, pathname));
  }
  return (
    existsSync(join(dist, pathname, 'index.html')) ||
    existsSync(join(dist, pathname.replace(/\/$/, '') + '.html')) ||
    existsSync(join(dist, pathname))
  );
};

let pageCount = 0;
for (const file of walk(dist)) {
  pageCount++;
  const html = readFileSync(file, 'utf8');
  for (const [, target] of html.matchAll(attrRe)) {
    if (!target.startsWith('/')) continue;
    const pathname = new URL(target, 'https://example.invalid').pathname;
    if (!existsFor(pathname)) {
      failures.push(`${relative(dist, file)} -> ${target}`);
    }
  }
}

for (const required of ['sitemap-index.xml', 'llms.txt', 'f.rss', 'f.json', 'robots.txt', '_headers', '_redirects']) {
  if (!existsSync(join(dist, required))) failures.push(`missing dist artifact: ${required}`);
}

console.log(`verify-build: checked ${pageCount} HTML pages`);
if (failures.length) {
  console.error(`verify-build FAILED (${failures.length} problem(s)):`);
  for (const f of failures) console.error(' -', f);
  process.exit(1);
}
console.log('verify-build: all internal references resolve; required artifacts present.');
