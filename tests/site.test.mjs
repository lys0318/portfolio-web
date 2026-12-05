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

test('tech lane has 18 icons duplicated for loop', () => {
  assert.equal(count(read('dist/index.html'), /class="tech-tile"/g), 36);
});

test('project lane links 11 covered projects', () => {
  const html = read('dist/index.html');
  assert.equal(count(html, /class="lane-card"/g), 22);
  assert.match(html, /class="lane-card"[^>]*href="\/projects\/omokboard\/"/);
});

test('duplicated lane copies are hidden from screen readers', () => {
  assert.equal(count(read('dist/index.html'), /aria-hidden="true" class="lane-copy"/g), 2);
});

test('reduced motion rules exist', () => {
  assert.match(readAllCss(), /prefers-reduced-motion:\s*reduce/);
});

test('headline copy is exact', () => {
  assert.match(read('dist/index.html'), /끝까지 배포합니다\./);
});
