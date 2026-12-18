import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://iznanka26.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
