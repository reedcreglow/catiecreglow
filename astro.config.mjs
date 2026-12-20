// @ts-check
import { defineConfig } from 'astro/config';

// Served at the custom domain (public/CNAME), so the base path is the root.
export default defineConfig({
  site: process.env.SITE ?? 'https://catiecreglow.com',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
});
