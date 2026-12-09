# LaunchDeck Astro Lite

A single coming-soon page with an Early Access form, built on Astro 7, Tailwind CSS v4 and strict TypeScript. It builds to static HTML with no tracking scripts, and you rebrand it from one config file.

Lite is MIT licensed. See `LICENSE.txt`.

![LaunchDeck Astro Lite preview](./preview.png)

- **Live demo (Lite):** https://doyzfin.github.io/launchdeck-astro-demo/waitlist/
- **Full demo (Pro):** https://doyzfin.github.io/launchdeck-astro-demo/
- **Lite on Gumroad (pay what you want):** https://doyzfin.gumroad.com/l/launchdeck-lite
- **Upgrade to Pro ($29) or Agency ($49):** https://doyzfin.gumroad.com/l/launchdeck-astro

## Start

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Customize

1. **`src/config/site.ts`.** Set `name`, `tagline`, `description` and `url` (your domain, no trailing slash). Pick `theme.palette`: `'ember'`, `'fjord'` or `'moss'`.
2. **Connect the form.** Set `waitlist.endpoint` to the URL that should receive signups, such as a Formspree or Basin form, or a Zapier, Make or Cloudflare Worker webhook. The form POSTs JSON: `{ "email", "project", "source" }`. Until it is set, the form validates and then tells visitors signups are not connected, so no address is lost silently.
3. **`src/pages/index.astro`.** Edit the `coming` list so it names what your first release will really include.
4. **Turn off the demo.** Set `theme.showPaletteSwitcher` to `false`. That also removes the "Upgrade to Pro" panel.
5. **Brand assets.** Replace `src/components/Logo.astro`, `public/favicon.svg` and `public/og-default.png` (1200×630).

Run `npm run check` (types) and `npm run check:contrast` (WCAG AA for every palette) before you deploy. After `npm run build`, `npm run check:links` confirms every internal link in `dist/` points at a real file. If the site lives under a subpath such as `username.github.io/repo-name`, build and check with `BASE=/repo-name` in front of both commands.

## Deploy

Run `npm run build` and upload `dist/` to any static host.

- **Cloudflare Pages, Netlify or Vercel:** connect the repository, set the build command to `npm run build`, the output directory to `dist` and Node.js to 22.
- **GitHub Pages (project site):** build with `BASE=/your-repo-name npm run build` and publish `dist/`, for example with the official `actions/deploy-pages` workflow.

Set `url` in `src/config/site.ts` to your production domain first, so canonical URLs, OpenGraph tags and the sitemap are correct.

## Upgrade to Pro

When the waitlist has done its job, LaunchDeck Astro Pro ($29, one-time, 30-day refund) adds home, features and pricing pages, an MDX blog with RSS, docs, a changelog, privacy and terms pages, and a step-by-step deployment guide for Cloudflare Pages, GitHub Pages, Vercel and Netlify. Your `site.ts` carries over.

Agency ($49) adds everything in Pro plus two extra hero layouts, a social card kit and a license for unlimited client projects.

- Buy Pro or Agency: https://doyzfin.gumroad.com/l/launchdeck-astro
- See the full demo: https://doyzfin.github.io/launchdeck-astro-demo/

## Support

Questions about installing, configuring or deploying the kit: email alfin.for.work97@gmail.com.
