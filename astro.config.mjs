import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
// Domain not finalized: PUBLIC_SITE_URL is set at launch to enable absolute
// canonicals/sitemap/RSS URLs. Custom /sitemap.xml endpoint excludes
// private (/app/) and noindex (/contact/) routes.
export default defineConfig({
  output: 'static',
  site: process.env.PUBLIC_SITE_URL || undefined,
  vite: { plugins: [tailwindcss()] },
});
