// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import { careerItems } from './src/data/career.ts';
import { certifications } from './src/data/certifications.ts';

const siteUrl =
  process.env.SITE_URL || process.env.PUBLIC_SITE_URL || 'https://hilliardscott.com';

// Job and certification pages are rendered on request, so the sitemap cannot find them itself.
const entryPages = [...careerItems, ...certifications].map(({ path }) => new URL(path, siteUrl).href);

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  integrations: [
    sitemap({
      customPages: entryPages,
      // Match the site's own links and canonical addresses, which have no trailing slash.
      serialize: (item) => ({ ...item, url: item.url.replace(/(?<=[^/]\/.+)\/$/, '') }),
    }),
  ],
  output: 'server',
  adapter: node({
    mode: 'standalone',
  }),
  security: {
    checkOrigin: false,
  },
  devToolbar: {
    enabled: false,
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: true,
    },
  },
});
