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

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Books', href: '/books/' },
  { label: 'Store', href: '/store/' },
  { label: 'About', href: '/about/' },
  { label: 'Speaking', href: '/speaking/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
] as const;
