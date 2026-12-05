// @ts-check
import { defineConfig } from 'astro/config';

// shortcut: site is a placeholder for absolute OG URLs, replace with the real domain at deploy
export default defineConfig({
  site: 'https://example.pages.dev',
  // CSS를 HTML에 넣어 렌더링을 막는 별도 요청을 없앤다 (폰트 @font-face 목록 포함 약 20KB)
  build: { format: 'directory', inlineStylesheets: 'always' },
});
