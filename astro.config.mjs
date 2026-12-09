// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { site } from './src/config/site.ts';

// `site.url` (from src/config/site.ts) powers canonical URLs, OpenGraph tags
// and the sitemap, so the domain only has to be changed in one place.
// The kit ships with the seller's support address as a placeholder; remind buyers to swap it.
if (site.legal.contactEmail === 'alfin.for.work97@gmail.com') {
  console.warn('\x1b[33m[launchdeck] legal.contactEmail in src/config/site.ts is still the kit seller\'s address. Replace it with your own.\x1b[0m');
}

export default defineConfig({
  site: site.url,
  // Deploying under a subpath (e.g. GitHub Pages project sites)? Build with BASE=/repo-name.
  base: process.env.BASE || '/',
  // Every page is a folder with index.html and every link ends in a slash, so links
  // work on any static host, with or without pretty-URL rewrites. See src/lib/url.ts.
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
