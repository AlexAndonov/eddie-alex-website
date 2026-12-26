// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Сменете с истинския домейн, когато го имате (ползва се и за sitemap, и в robots.txt).
  site: 'https://eddieandalex.com',
  // Английски на /, български на /bg. Адресите са в src/i18n/index.ts.
  i18n: {
    locales: ['en', 'bg'],
    defaultLocale: 'en',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/bg/privacy'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
