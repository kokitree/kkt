/**
 * LaunchDeck Astro Lite: site configuration.
 *
 * This is the only file you need to edit to rebrand the kit: name, domain,
 * navigation, calls to action, pricing, social links and color palette all
 * live here. Every field is typed, so `npm run check` flags a missing or
 * misspelled value before it reaches production.
 */

/** Palette presets shipped with the kit. Tokens live in src/styles/palettes.css. */
export const PALETTES = ['kokitree'] as const;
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
  name: 'Kokitree',
  tagline: 'Start your Astro site with a theme',
  description: 'Free, open-source Astro themes and plain-language guides to help you pick a theme, launch your site and grow it.',
  url: 'https://kokitree.com',
  locale: 'en_US',
  ogImage: '/og-default.png',
  theme: { palette: 'kokitree', defaultMode: 'system', showPaletteSwitcher: false, hero: 'default' },
  nav: [
    { label: 'Start here', href: '/start-here' },
    { label: 'Themes', href: '/themes' },
    { label: 'Blog', href: '/blog' },
    { label: 'About', href: '/about' },
  ],
  footerLinks: [
    { label: 'Support us?', href: '/support' },
    { label: 'RSS', href: '/rss.xml' },
  ],
  cta: {
    primary: { label: 'Browse themes', href: '/themes' },
    secondary: { label: 'Start here', href: '/start-here' },
  },
  pricing: [],
  waitlist: { endpoint: null, promise: '' },
  social: [
    { platform: 'github', label: 'GitHub', href: 'https://github.com/kokitree' },
    { platform: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/kokitree/' },
    { platform: 'email', label: 'Email', href: 'mailto:hello@kokitree.com' },
  ],
  legal: { owner: 'Kokitree', contactEmail: 'hello@kokitree.com', lastUpdated: '2026-12-21' },
  footer: { note: 'Made in Phnom Penh, Cambodia.' },
};
