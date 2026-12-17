import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://strongnook.com.br',
  integrations: [sitemap()],
  output: 'static'
});