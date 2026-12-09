/**
 * LaunchDeck Astro Lite: site configuration.
 *
 * This is the only file you need to edit to rebrand the kit: name, domain,
 * navigation, calls to action, pricing, social links and color palette all
 * live here. Every field is typed, so `npm run check` flags a missing or
 * misspelled value before it reaches production.
 */

/** Palette presets shipped with the kit. Tokens live in src/styles/palettes.css. */
export const PALETTES = ['ember', 'fjord', 'moss'] as const;
export type PaletteId = (typeof PALETTES)[number];

export type ColorMode = 'light' | 'dark' | 'system';

export interface NavLink {
  label: string;
  href: string;
}

export interface CallToAction {
  label: string;
  href: string;
  /** Short line shown next to or under the button, e.g. a reassurance. */
  note?: string;
}

export interface PricingTier {
  id: string;
  name: string;
  /** Display price, e.g. "$29" or "$0+". */
  price: string;
  /** Qualifier under the price, e.g. "one-time payment". */
  priceNote: string;
  summary: string;
  features: readonly string[];
  /** Checkout URL. Leave `null` until the product page exists; the button then says so. */
  href: string | null;
  ctaLabel: string;
  /** Highlight at most one tier, and only when you can say why. */
  highlight?: { reason: string };
}

export type SocialPlatform = 'github' | 'x' | 'bluesky' | 'mastodon' | 'linkedin' | 'youtube' | 'email';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

/** Home hero layouts. "split" and "statement" ship with the Agency tier. */
export const HERO_VARIANTS = ['default', 'split', 'statement'] as const;
export type HeroVariant = (typeof HERO_VARIANTS)[number];

export interface WaitlistConfig {
  /**
   * URL the Early Access form POSTs JSON to, e.g. a Formspree, Basin, Zapier,
   * Make or Cloudflare Worker endpoint. While `null`, the form validates and
   * then tells the visitor that signups are not connected yet.
   */
  endpoint: string | null;
  /** Shown under the form. Say exactly what you will send and how often. */
  promise: string;
}

export interface SiteConfig {
  name: string;
  /** Short tagline used in the footer and as the default title suffix. */
  tagline: string;
  /** Default meta description, 120–160 characters works best. */
  description: string;
  /** Production origin without a trailing slash. Used for canonical and OG URLs. */
  url: string;
  locale: string;
  /** Path under /public for the default social card (1200×630). */
  ogImage: string;
  theme: {
    palette: PaletteId;
    /** Mode used on a first visit. "system" follows the visitor's OS setting. */
    defaultMode: ColorMode;
    /** Show the palette switcher on the demo page. Turn off for a client site. */
    showPaletteSwitcher: boolean;
    /** Layout of the Home hero. Preview all of them at /heroes. */
    hero: HeroVariant;
  };
  nav: readonly NavLink[];
  /** Second footer column: legal pages, feeds, anything not in the main nav. */
  footerLinks: readonly NavLink[];
  cta: {
    primary: CallToAction;
    secondary: CallToAction;
  };
  pricing: readonly PricingTier[];
  waitlist: WaitlistConfig;
  social: readonly SocialLink[];
  /** Legal identity used on /privacy and /terms. */
  legal: {
    /** Person or company that sells the product. */
    owner: string;
    contactEmail: string;
    /** ISO date, e.g. "2026-12-09". */
    lastUpdated: string;
  };
  footer: {
    note: string;
  };
}

export const site: SiteConfig = {
  name: 'LaunchDeck Astro',
  tagline: 'A coming-soon page for your next product',
  description:
    'LaunchDeck Astro is an Astro 7 and Tailwind CSS v4 starter for indie SaaS and micro-products: landing page, pricing, waitlist and blog, rebranded from one config file.',
  // Your production domain. Replace before you deploy: it feeds canonical URLs, OpenGraph, the sitemap and RSS.
  url: 'https://example.com',
  locale: 'en_US',
  ogImage: '/og-default.png',

  theme: {
    palette: 'ember',
    defaultMode: 'system',
    showPaletteSwitcher: true,
    hero: 'default',
  },

  // Lite is a single page, so there is nothing to link to yet.
  nav: [],

  footerLinks: [],

  cta: {
    primary: {
      label: 'Request Early Access',
      href: '#early-access',
      note: 'One email when checkout opens. Nothing before it.',
    },
    secondary: {
      label: 'See what is coming',
      href: '#whats-coming',
    },
  },

  // Checkout links below are the LaunchDeck Astro seller's Gumroad pages, kept so the demo works.
  // Replace every `href` with your own checkout URL (or set it to null to show "Checkout opens at launch").
  pricing: [
    {
      id: 'lite',
      name: 'Lite',
      price: '$0+',
      priceNote: 'pay what you want',
      summary: 'A single waitlist page to test demand before you build.',
      features: [
        'Waitlist and coming-soon page',
        'All three palettes, light and dark',
        'Central config file',
        'MIT license',
      ],
      href: 'https://doyzfin.gumroad.com/l/launchdeck-lite',
      ctaLabel: 'Get Lite',
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$29',
      priceNote: 'one-time, free updates for this version',
      summary: 'The full launch site for one product you sell.',
      features: [
        'Home, features, pricing and waitlist pages',
        'MDX blog with RSS and social cards',
        'Docs, changelog, privacy and terms pages',
        'Deployment guide for Cloudflare Pages, GitHub Pages, Vercel and Netlify',
        'Commercial license for one product',
      ],
      href: 'https://doyzfin.gumroad.com/l/launchdeck-astro',
      ctaLabel: 'Get Pro',
      highlight: { reason: 'Covers everything a single product needs to launch and take payments.' },
    },
    {
      id: 'agency',
      name: 'Agency',
      price: '$49',
      priceNote: 'one-time, free updates for this version',
      summary: 'Everything in Pro, licensed for client work.',
      features: [
        'Everything in Pro',
        'Two extra hero and layout variants',
        'Social card and OG image kit',
        'Unlimited client projects',
      ],
      href: 'https://doyzfin.gumroad.com/l/launchdeck-astro',
      ctaLabel: 'Get Agency',
    },
  ],

  waitlist: {
    endpoint: null,
    promise: 'One email when checkout opens. Nothing before it.',
  },

  social: [],

  legal: {
    owner: 'LaunchDeck Astro',
    // REPLACE THIS with your own address before you deploy. It is the kit seller's
    // support address, and the build prints a warning while it is still here.
    contactEmail: 'alfin.for.work97@gmail.com',
    lastUpdated: '2026-12-09',
  },

  footer: {
    note: 'Static HTML, no tracking scripts, one config file to rebrand.',
  },
};
