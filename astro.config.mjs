import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
// No `site` URL yet: domain not finalized (Phase 1 decision). Set it before launch for canonicals/sitemap.
export default defineConfig({
  output: 'static',
  integrations: [sitemap({ filter: (page) => !page.includes('/app') })],
  vite: { plugins: [tailwindcss()] },
});
