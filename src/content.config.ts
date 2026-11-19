import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Single publication lifecycle shared by every collection.
 *
 *   draft     → never routed, never in sitemap/feeds/llms.txt
 *   published → routed and indexable (unless `noindex`)
 *   archived  → never routed; permanent redirects for archived URLs belong in
 *               public/_redirects (301 to successor, or 410 at the edge)
 */
const status = z.enum(['draft', 'published', 'archived']).default('draft');

/**
 * Required SEO/GEO metadata on every web entry.
 *
 * `legacyUrl` is optional only so future, wholly-new content is not forced to
 * carry a legacy origin; every entry migrated from the legacy sites keeps it.
 * It is what the redirect audit keys off (scripts/check-legacy-redirects.mjs).
 */
const base = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(1).max(300),
  status,
  publishedAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  legacyUrl: z.string().url().optional(),
  noindex: z.boolean().default(false),
});

const retailer = z.object({
  label: z.string().min(1),
  url: z.string().url(),
  format: z.enum(['ebook', 'print', 'hardcover', 'audio', 'other']).default('other'),
  availability: z.enum(['available', 'coming-soon']).default('available'),
});

const faq = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});

const books = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/books' }),
  schema: base.extend({
    author: z.string().min(1).default('Dr. Earle S. Gregory'),
    cover: z.string().min(1),
    coverAlt: z.string().min(1),
    /**
     * Outbound purchase paths ONLY with verified URLs. Never invent an ASIN,
     * ISBN, or checkout URL. Empty array = "not yet purchasable / pending".
     */
    retailers: z.array(retailer).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    faq: z.array(faq).default([]),
    /** Optional path to a press-release page — renders a callout on the book page. */
    pressRelease: z.string().optional(),
  }),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: base.extend({
    /**
     * Reference price exactly as shown on the legacy site, in cents.
     * 2700 = $27.00. NEVER used to emit a live Offer/price to search engines —
     * live checkout must come from Square/Stripe — see README "Checkout".
     */
    priceCents: z.number().int().nonnegative().optional(),
    priceNote: z.string().optional(),
    sku: z.string().optional(),
    /**
     * Verified external checkout URL, or null. null renders an honest
     * "order/contact" state instead of a broken button. Do not fill in a
     * guessed Stripe/Square link.
     */
    /** Empty string from a CMS editor becomes null (= "not wired") instead of a build error. */
    checkoutUrl: z.preprocess(
      (value) => (value === '' ? null : value),
      z.string().url().nullable().default(null)
    ),
    availability: z.enum(['active', 'coming-soon', 'retired']).default('active'),
    collection: z.enum(['books', 'evangelism-tools']).default('evangelism-tools'),
    image: z.string().min(1),
    imageAlt: z.string().min(1),
    featured: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: base.extend({
    author: z.string().min(1).default('Aligned With Heaven Inc.'),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { books, products, posts };
