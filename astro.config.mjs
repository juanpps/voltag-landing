import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import keystatic from '@keystatic/astro';

export default defineConfig({
  site: 'https://www.voltaggym.com',
  output: 'static',
  integrations: [
    react(),
    keystatic(),
    sitemap({
      filter: (page) => !page.includes('/keystatic') && !page.includes('/admin'),
    }),
  ],
  adapter: vercel(),
  vite: {
    ssr: {
      noExternal: [],
    },
  },
});
