// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://portfolio-web-8ut.pages.dev',
  // CSS를 HTML에 넣어 렌더링을 막는 별도 요청을 없앤다
  build: { format: 'directory', inlineStylesheets: 'always' },
});
