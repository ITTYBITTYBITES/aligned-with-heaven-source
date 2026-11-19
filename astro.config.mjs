import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// lastmod values come from the legacy sites' own sitemap.xml <lastmod> entries
// (2026-11-08 / 2026-04-13 / 2026-03-19), not from build time.
const legacyLastmod = {
  '/': '2026-11-08',
  '/store': '2026-11-08',
  '/privacy-policy': '2026-11-08',
  '/terms-and-conditions': '2026-11-08',
  '/blog/what-to-think-about-the-results-of-the-2026-elections': '2026-11-08',
  '/books/365-days-to-becoming-a-supernatural-teacher': '2026-03-19',
  '/store/texting-with-the-king-phone-size': '2026-04-13',
  '/store/texting-with-the-king-computer-size': '2026-04-13',
  '/store/365-days-to-becoming-a-supernatural-teacher': '2026-03-19',
};

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://alignedwithheaven.net',
  integrations: [
    sitemap({
      // 404 and anything flagged noindex stay out of the sitemap.
      filter: (page) => !['/404', '/admin-demo'].some((path) => new URL(page).pathname.startsWith(path)),
      serialize(item) {
        const path = new URL(item.url).pathname.replace(/\/$/, '') || '/';
        if (legacyLastmod[path]) item.lastmod = legacyLastmod[path];
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
