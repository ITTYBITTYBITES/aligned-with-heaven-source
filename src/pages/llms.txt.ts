import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../data/site';

// Static mirror of the published corpus for AI agents/crawlers that read
// /llms.txt. Auto-generated from collections — never hand-maintained.
export const GET: APIRoute = async () => {
  const books = (await getCollection('books', ({ data }) => data.status === 'published')).sort(
    (a, b) => a.data.order - b.data.order
  );
  const posts = (await getCollection('posts', ({ data }) => data.status === 'published')).sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf()
  );
  const products = (await getCollection('products', ({ data }) => data.status === 'published')).sort(
    (a, b) => a.data.order - b.data.order
  );

  const lines: string[] = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `- Home: ${site.url}/`,
    `- About (Dr. Earle S. Gregory): ${site.url}/about/`,
    `- Give: ${site.url}/give/`,
    `- Contact: ${site.url}/contact/`,
    `- Speaking & Media: ${site.url}/speaking/`,
    `- Press & News: ${site.url}/press/`,
    '',
    '## Books',
    '',
    ...books.map((b) => `- [${b.data.title}](${site.url}/books/${b.id}/): ${b.data.description}`),
    '',
    '## Store',
    '',
    ...products.map((p) => `- [${p.data.title}](${site.url}/store/${p.id}/): ${p.data.description}`),
    '',
    '## Blog',
    '',
    ...posts.map((p) => `- [${p.data.title}](${site.url}/blog/${p.id}/): ${p.data.description}`),
    '',
    '## Optional',
    '',
    `- Amazon ebook of The Reality of Death: Are You Ready?: https://www.amazon.com/The-Reality-of-Death-Are-Ready-ebook/dp/B0HQ14DXF8`,
    `- Ministry storefront on eBay: ${site.outbound.ebayStore}`,
    '',
    'Note: /llms.txt is a low-confidence inventory hint for answer engines. It carries no ranking or citation guarantee.',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
