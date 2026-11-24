// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Сменете с истинския домейн, когато го имате.
  site: 'https://eddieandalex.com',
  vite: {
    plugins: [tailwindcss()],
  },
});
