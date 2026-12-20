// @ts-check
import { defineConfig } from 'astro/config';

// SITE is the public URL; BASE_PATH is only needed while the site is served
// from username.github.io/catiecreglow. Once a custom domain is pointed at
// GitHub Pages, drop BASE_PATH from the deploy workflow.
export default defineConfig({
  site: process.env.SITE ?? 'https://diaryofthevelvetfox.com',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
});
