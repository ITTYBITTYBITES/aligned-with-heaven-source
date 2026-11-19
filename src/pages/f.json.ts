import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../data/site';

// JSON Feed 1.0 at the legacy URL (/f.json) so existing subscribers don't break.
export const GET: APIRoute = async () => {
  const posts = (await getCollection('posts', ({ data }) => data.status === 'published')).sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf()
  );

  const feed = {
    version: 'https://jsonfeed.org/version/1',
    title: site.name,
    home_page_url: site.url,
    description: site.description,
    authors: [{ name: site.name }],
    items: posts.map((post) => ({
      id: `${site.url}/blog/${post.id}/`,
      url: `${site.url}/blog/${post.id}/`,
      title: post.data.title,
      summary: post.data.description,
      date_published: post.data.publishedAt.toISOString(),
      date_modified: post.data.updatedAt.toISOString(),
      tags: post.data.tags,
    })),
  };

  return new Response(JSON.stringify(feed, null, 2), {
    headers: { 'Content-Type': 'application/feed+json; charset=utf-8' },
  });
};
