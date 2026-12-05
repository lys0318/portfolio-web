// 빌드 결과(dist/)를 검사한다. `npm test`가 빌드 후 실행한다.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';

const read = (p) => readFileSync(p, 'utf8');
const count = (s, re) => (s.match(re) || []).length;
const readAllCss = () =>
  readdirSync('dist/_astro').filter((f) => f.endsWith('.css')).map((f) => read(`dist/_astro/${f}`)).join('\n') +
  (read('dist/index.html').match(/<style[^>]*>[\s\S]*?<\/style>/g) || []).join('\n');
export const SLUGS = ['hwaseong', 'stock-lab', 'privacy-lens', 'how-weather-u', 'omokboard', 'classmate', 'skill-lab',
  'lost-item-mcp', 'bankis-bot', 'timetable', 'testier', 'nofreeride', 'hansan', 'learnai'];

test('pdf is downloadable', () => {
  const s = statSync('dist/portfolio.pdf');
  assert.ok(s.size > 1_000_000);
});

test('index has lang ko and section anchors', () => {
  const html = read('dist/index.html');
  assert.match(html, /<html lang="ko"/);
  for (const id of ['about', 'projects', 'activity', 'how', 'contact']) assert.match(html, new RegExp(`id="${id}"`));
  assert.match(html, /href="\/portfolio\.pdf"/);
});
