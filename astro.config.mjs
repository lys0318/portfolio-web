// @ts-check
import { defineConfig } from 'astro/config';

// shortcut: site is a placeholder for absolute OG URLs, replace with the real domain at deploy
export default defineConfig({
  site: 'https://example.pages.dev',
  build: { format: 'directory' },
});
