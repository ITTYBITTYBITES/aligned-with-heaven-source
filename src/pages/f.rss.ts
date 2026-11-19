import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../data/site';

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export async function getPublishedPosts() {
  return (await getCollection('posts', ({ data }) => data.status === 'published')).sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf()
  );
}

// RSS 2.0 at the legacy URL (/f.rss) so existing subscribers don't break.
export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const items = posts
    .map(
      (post) => `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${site.url}/blog/${post.id}/</link>
      <guid isPermaLink="true">${site.url}/blog/${post.id}/</guid>
      <description>${escapeXml(post.data.description)}</description>
      <pubDate>${post.data.publishedAt.toUTCString()}</pubDate>
    </item>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.name)}</title>
    <link>${site.url}/</link>
    <atom:link href="${site.url}/f.rss" rel="self" type="application/rss+xml" />
    <description>${escapeXml(site.description)}</description>
    <language>en-US</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
