import { site } from '@/config/site';

/**
 * One link policy for the whole site: every page is a folder with an
 * index.html (`build.format: 'directory'`) and every page URL ends in a slash
 * (`trailingSlash: 'always'`), so links work on hosts without pretty-URL
 * rewrites. `base` (the BASE env var at build time) is prepended for
 * deployments under a subpath such as GitHub Pages project sites.
 *
 * Write internal paths root-relative in config and markup ('/pricing',
 * '/#palettes', '/rss.xml') and render them through `withBase`. External URLs,
 * `mailto:` and in-page `#hash` links pass through unchanged.
 */
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const match = /^([^?#]*)(.*)$/.exec(path);
  let pathname = match?.[1] ?? path;
  const suffix = match?.[2] ?? '';
  // Page paths get a trailing slash; files such as /rss.xml or /og-default.png do not.
  const lastSegment = pathname.slice(pathname.lastIndexOf('/') + 1);
  if (!pathname.endsWith('/') && !lastSegment.includes('.')) pathname += '/';
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return `${base}${pathname}${suffix}`;
}

/** Absolute URL on the production origin, base included. For canonical, OpenGraph, JSON-LD and feeds. */
export function absoluteUrl(path: string): string {
  return new URL(withBase(path), import.meta.env.SITE ?? site.url).href;
}
