import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL || 'https://paowper.site',
  output: 'static',
  integrations: [sitemap()],
  build: {
    assets: '_astro',
  },
});
