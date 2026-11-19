import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../data/site';

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

// Atom 1.0 at the legacy URL (/f.atom) so existing subscribers don't break.
export const GET: APIRoute = async () => {
  const posts = (await getCollection('posts', ({ data }) => data.status === 'published')).sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf()
  );
  const updated = posts[0]?.data.updatedAt ?? new Date();

  const entries = posts
    .map(
      (post) => `  <entry>
    <title>${escapeXml(post.data.title)}</title>
    <link href="${site.url}/blog/${post.id}/" />
    <id>${site.url}/blog/${post.id}/</id>
    <updated>${post.data.updatedAt.toISOString()}</updated>
    <published>${post.data.publishedAt.toISOString()}</published>
    <summary>${escapeXml(post.data.description)}</summary>
    <author><name>${escapeXml(post.data.author)}</name></author>
  </entry>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${escapeXml(site.name)}</title>
  <link href="${site.url}/f.atom" rel="self" />
  <link href="${site.url}/" />
  <id>${site.url}/</id>
  <updated>${updated.toISOString()}</updated>
  <subtitle>${escapeXml(site.description)}</subtitle>
${entries}
</feed>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
};
