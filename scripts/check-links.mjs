#!/usr/bin/env node
/**
 * Crawls the built site in dist/ and fails if any internal link points at a
 * file that does not exist. Run it after `npm run build`, with the same BASE
 * the build used:
 *
 *   npm run build && npm run check:links
 *   BASE=/launchdeck-astro npm run build && BASE=/launchdeck-astro npm run check:links
 *
 * A link counts as internal when it is root-relative, relative, or absolute on
 * the `url` from src/config/site.ts. It must start with the base path, and it
 * must resolve to a real file without help from server rewrites: a path ending
 * in "/" needs <path>/index.html, any other path needs that exact file. In-page
 * "#id" links must match an id on the target page. Links with rel="external"
 * are skipped.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const base = `/${(process.env.BASE ?? '').replace(/^\/+|\/+$/g, '')}/`.replace(/^\/\/$/, '/');

const siteConfig = readFileSync(join(root, 'src/config/site.ts'), 'utf8');
const origin = process.env.SITE_URL?.replace(/\/+$/, '') ?? /^\s*url:\s*'([^']+)'/m.exec(siteConfig)?.[1]?.replace(/\/+$/, '');
if (!origin) fail(['Could not read `url` from src/config/site.ts']);
if (!existsSync(dist)) fail(['dist/ does not exist. Run `npm run build` first.']);

function fail(lines) {
  for (const line of lines) console.error(line);
  process.exit(1);
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

/** URL path of a dist file, base included: dist/pricing/index.html -> /base/pricing/index.html */
function urlPathOf(file) {
  return base + relative(dist, file).split(sep).join('/');
}

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x2F;/gi, '/').replace(/&quot;/g, '"');

const files = walk(dist);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const xmlFiles = files.filter((f) => f.endsWith('.xml'));
const idCache = new Map();

function idsOf(file) {
  if (!idCache.has(file)) {
    const html = readFileSync(file, 'utf8');
    idCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idCache.get(file);
}

/** Returns an error message, or null when the link resolves. */
function check(href, fromFile) {
  let url;
  try {
    url = new URL(decode(href), origin + urlPathOf(fromFile));
  } catch {
    return 'is not a valid URL';
  }
  if (url.origin !== origin || !/^https?:$/.test(url.protocol)) return null; // external
  const path = decodeURIComponent(url.pathname);
  if (!path.startsWith(base)) return `does not start with the base path ${base}`;
  const rel = path.slice(base.length);
  const target = rel === '' || rel.endsWith('/') ? join(dist, rel, 'index.html') : join(dist, rel);
  if (!existsSync(target) || statSync(target).isDirectory()) {
    return existsSync(join(dist, rel, 'index.html')) ? 'needs a trailing slash (works only with server rewrites)' : 'points at a file that does not exist';
  }
  const hash = url.hash.slice(1);
  if (hash && target.endsWith('.html') && !idsOf(target).has(decodeURIComponent(hash))) return `has no element with id="${hash}"`;
  return null;
}

const errors = [];
let checked = 0;
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  // Tags marked rel="external" point at another site that happens to share the
  // demo origin (the Lite "Upgrade to Pro" link), so they are not checked here.
  const tags = [...html.matchAll(/<[a-z][^>]*>/gi)].map((m) => m[0]).filter((tag) => !/\srel="[^"]*\bexternal\b/.test(tag));
  const attrs = tags.flatMap((tag) => [...tag.matchAll(/\s(?:href|src)="([^"]*)"/g)].map((m) => m[1]));
  // JSON-LD and OpenGraph carry absolute URLs too.
  const metas = [...html.matchAll(/<meta property="og:(?:url|image)" content="([^"]+)"/g)].map((m) => m[1]);
  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => [
    ...m[1].matchAll(/"(?:url|image)":"([^"]+)"/g),
  ]).map((m) => m[1]);
  for (const href of [...attrs, ...metas, ...jsonLd]) {
    if (/^(mailto:|tel:|javascript:|data:)/i.test(href)) continue;
    checked++;
    const error = check(href, file);
    if (error) errors.push(`${relative(dist, file)}: ${href} ${error}`);
  }
}
for (const file of xmlFiles) {
  const xml = readFileSync(file, 'utf8');
  for (const m of xml.matchAll(/<(?:loc|link)>([^<]+)<\/(?:loc|link)>/g)) {
    checked++;
    const error = check(m[1].trim(), file);
    if (error) errors.push(`${relative(dist, file)}: ${m[1]} ${error}`);
  }
}

if (errors.length > 0) fail([`check:links: ${errors.length} broken internal link(s) (base ${base}):`, ...errors.map((e) => `  ${e}`)]);
console.log(`check:links: ${checked} links in ${htmlFiles.length} pages and ${xmlFiles.length} feeds resolve (base ${base}).`);
