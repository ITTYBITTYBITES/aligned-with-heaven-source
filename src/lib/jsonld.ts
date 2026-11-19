/**
 * JSON-LD builders. Every structured-data block on the site is produced here
 * from typed content — never hand-written per page.
 *
 * Rules honored:
 * - No `Offer`/price on Products unless a live source exists (it does not).
 * - No `isbn`/`asin` anywhere (none verified).
 * - FAQPage only for FAQs visibly rendered on the page.
 */
import { site } from '../data/site';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    logo: new URL(site.logo, site.url).href,
    description: site.description,
    nonprofitStatus: 'Nonprofit501c3',
    sameAs: [site.outbound.ebayStore],
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
    inLanguage: 'en-US',
  };
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.path, site.url).href,
    })),
  };
}

interface BookLike {
  title: string;
  description: string;
  author: string;
  cover: string;
  retailers: { label: string; url: string; format: string; availability: string }[];
}

export function bookJsonLd(book: BookLike, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: book.title,
    description: book.description,
    inLanguage: 'en',
    author: { '@type': 'Person', name: book.author },
    image: new URL(book.cover, site.url).href,
    url: new URL(path, site.url).href,
    // Only retailer URLs that are verified appear here; formats carry through.
    workExample: book.retailers.map((r) => ({
      '@type': r.format === 'ebook' ? 'EBook' : 'Book',
      url: r.url,
      name: r.label,
    })),
  };
}

interface ProductLike {
  title: string;
  description: string;
  image: string;
  sku?: string;
}

export function productJsonLd(product: ProductLike, path: string) {
  // NOTE: intentionally NO `offers` — no live Square/Stripe/Amazon-fulfillment
  // source is wired in this demo, and the legacy prices may be stale.
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: new URL(product.image, site.url).href,
    brand: { '@type': 'Brand', name: site.shortName },
    ...(product.sku ? { sku: product.sku } : {}),
    url: new URL(path, site.url).href,
  };
}

interface PostLike {
  title: string;
  description: string;
  author: string;
  publishedAt: Date;
  updatedAt: Date;
}

export function articleJsonLd(post: PostLike, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    author: { '@type': 'Organization', name: post.author },
    datePublished: post.publishedAt.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    mainEntityOfPage: new URL(path, site.url).href,
    inLanguage: 'en-US',
  };
}

export interface NewsArticleLike {
  headline: string;
  description: string;
  image: string;
  datePublished: Date;
  dateModified: Date;
}

export function newsArticleJsonLd(article: NewsArticleLike, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.headline,
    description: article.description,
    image: [new URL(article.image, site.url).href],
    datePublished: article.datePublished.toISOString(),
    dateModified: article.dateModified.toISOString(),
    author: { '@type': 'Organization', name: site.name, url: site.url },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      logo: { '@type': 'ImageObject', url: new URL(site.logo, site.url).href },
    },
    mainEntityOfPage: new URL(path, site.url).href,
    inLanguage: 'en-US',
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function faqJsonLd(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
