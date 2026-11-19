/**
 * Central site/identity data — the single place the org name, nav, hours,
 * and outbound identity links live. Everything else imports from here.
 */

// The legacy footer shows "(772) 772 678 8993", which is not a valid US number
// (duplicate area code). Kept visible for fidelity, flagged in README as
// UNVERIFIED — do not treat as confirmed or re-publish without sign-off.
export const site = {
  name: 'Aligned With Heaven Inc.',
  shortName: 'Aligned With Heaven',
  legalForm: '501(c)(3) nonprofit',
  tagline: 'Christian equipment outreach and evangelistic tools',
  description:
    'Christian equipment nonprofit supporting outreach and spiritual warfare tools. Books, the "Golfing With The King" devotional, teaching resources and outbound store links.',
  // Build-time public base. Overridden by SITE_URL (e.g. the GitHub Pages demo:
  // SITE_URL=https://ittybittybites.github.io/ — see .github/workflows/pages.yml).
  url: (import.meta.env.SITE_URL ?? 'https://alignedwithheaven.net').replace(/\/+$/, ''),
  logo: '/images/legacy/awh-logo.jpg',
  hours: { weekdays: 'Monday - Friday: 9:00 AM - 5:00 PM', weekends: 'Saturday - Sunday: Closed' },
  /** Unverified — see README "Data that must be confirmed". */
  phoneDisplay: '(772) 772 678 8993',
  /** Media contact published in the book-launch press release. */
  mediaEmail: 'earle@alignedwithheaven.net',
  socials: [] as { label: string; url: string }[],
  outbound: {
    /** HTTPS version of the link printed on the legacy site. */
    ebayStore: 'https://www.ebay.com/usr/alignedwithheaveninc',
  },
} as const;

/**
 * SITE B — the dedicated website for a single book (currently The Reality of
 * Death). This is the brand that will live at its own domain (therealityofdeath.com)
 * once the funnel goes live; until then these routes are served under
 * /books/the-reality-of-death-are-you-ready/ as a preview of that site.
 *
 * Only verified facts belong here. The publisher (Redemption Press) and the
 * 2026 release are stated in the author's press release; everything else is
 * drawn from the legacy site's own copy.
 */
export const siteB = {
  name: 'The Reality of Death: Are You Ready?',
  shortName: 'The Reality of Death',
  tagline: 'A new book by Dr. Earle S. Gregory',
  author: 'Dr. Earle S. Gregory',
  publisher: 'Redemption Press',
  year: 2026,
  wordmark: '/images/legacy/rod-wordmark-banner.png',
  monogram: '/images/legacy/rod-book.webp',
  /** Public domain this site is destined for (not live yet). */
  futureDomain: 'https://therealityofdeath.com',
  mediaEmail: 'earle@alignedwithheaven.net',
  /** Parent organization — always credited, never presented as the brand. */
  parentName: 'Aligned With Heaven Inc.',
  parentUrl: '/',
} as const;

/** Site B navigation — mirrors the legacy site's own menu structure. */
export const navB = [
  { label: 'Home', href: '/books/the-reality-of-death-are-you-ready/' },
  { label: 'The Book', href: '/books/the-reality-of-death-are-you-ready/the-book/' },
  { label: 'The Audience', href: '/books/the-reality-of-death-are-you-ready/audience/' },
  { label: 'The Author', href: '/books/the-reality-of-death-are-you-ready/the-author/' },
  { label: 'Free Guide', href: '/books/the-reality-of-death-are-you-ready/free-resource/' },
  { label: 'Speaking & Media', href: '/books/the-reality-of-death-are-you-ready/speaking-and-media/' },
  { label: 'Press', href: '/press/reality-of-death-book-launch/' },
  { label: 'Contact', href: '/books/the-reality-of-death-are-you-ready/contact/' },
] as const;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Books', href: '/books/' },
  { label: 'Store', href: '/store/' },
  { label: 'About', href: '/about/' },
  { label: 'Speaking', href: '/speaking/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
] as const;
