// 빌드 결과(dist/)를 검사한다. `npm test`가 빌드 후 실행한다.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';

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

test('grid shows 14 cards linking to detail pages', () => {
  const html = read('dist/index.html');
  assert.equal(count(html, /class="project-card"/g), 14);
  for (const s of SLUGS) assert.match(html, new RegExp(`class="project-card"[^>]*href="/projects/${s}/"`));
});

test('every card has a known category', () => {
  const cats = [...read('dist/index.html').matchAll(/class="project-card"[^>]*data-cat="([a-z]+)"/g)].map((m) => m[1]);
  assert.equal(cats.length, 14);
  assert.ok(cats.every((c) => ['web', 'ai', 'tool'].includes(c)));
});

test('stats show final values in html', () => {
  const html = read('dist/index.html');
  for (const v of ['14', '6', '670+', '64%']) assert.ok(html.includes(`data-to="${v}"`), v);
});

test('all images have alt', () => {
  for (const tag of read('dist/index.html').match(/<img[^>]*>/g)) assert.match(tag, /\salt(="|[\s>])/, tag); // 빈 alt는 Astro가 값 없는 `alt`로 출력
});

test('every activity trigger has a template', () => {
  const html = read('dist/index.html');
  const ids = [...html.matchAll(/data-activity="([a-z0-9-]+)"/g)].map((m) => m[1]);
  assert.ok(ids.length >= 9);
  for (const id of new Set(ids)) assert.ok(html.includes(`<template id="act-${id}"`), id);
});

test('education and new contests are on the page', () => {
  const html = read('dist/index.html');
  for (const s of ['수원대학교', '2028년 3월 졸업 예정', 'IBK 기업은행 장학생', 'SK하이닉스 AI 해커톤', '2차 예선 진출', '롯데 AX 챌린지']) assert.ok(html.includes(s), s);
});

test('activity panel is a dialog', () => assert.match(read('dist/index.html'), /<dialog[^>]*class="act-panel"/));

test('contact has mailto, github, pdf and no phone', () => {
  const html = read('dist/index.html');
  assert.match(html, /href="mailto:tosca0318@gmail\.com"/);
  assert.match(html, /href="https:\/\/github\.com\/lys0318"/);
  assert.doesNotMatch(html, /01[016789]-?\d{3,4}-?\d{4}/);
});

test('live links open in new tab safely', () => {
  const tags = read('dist/index.html').match(/<a[^>]*target="_blank"[^>]*>/g) || [];
  assert.ok(tags.length >= 7, `expected >= 7 external links, got ${tags.length}`);
  for (const tag of tags) assert.match(tag, /rel="noopener/, tag);
});

test('14 detail pages exist with og meta', () => {
  for (const s of SLUGS) {
    const html = read(`dist/projects/${s}/index.html`);
    assert.match(html, /<meta property="og:title"/);
    assert.match(html, /<meta property="og:image" content="https?:\/\//);
  }
});

test('detail pages stand alone', () => {
  for (const s of SLUGS) {
    const html = read(`dist/projects/${s}/index.html`);
    assert.match(html, /href="\/#projects"/);
    assert.match(html, /class="nav"/);
  }
});

test('prev/next chain covers all projects', () => {
  for (const s of SLUGS) assert.equal(count(read(`dist/projects/${s}/index.html`), /class="pn-link"/g), 2, s);
});

test('private repos are labeled', () => {
  assert.match(read('dist/projects/bankis-bot/index.html'), /비공개 저장소/);
  assert.match(read('dist/projects/omokboard/index.html'), /github\.com\/lys0318\/Omokboard/);
});

test('team projects link live site and every repo', () => {
  const hw = read('dist/projects/hwaseong/index.html');
  assert.match(hw, /href="https:\/\/hwaseong-dashboard\.pages\.dev"/);
  assert.match(hw, /href="https:\/\/github\.com\/2026-AIHwaseong-project\/hwaseong-dashboard"[^>]*>프론트엔드 GitHub/);
  assert.match(hw, /href="https:\/\/github\.com\/2026-AIHwaseong-project\/hwaseong-dashboard-backend"[^>]*>백엔드 GitHub/);
  assert.doesNotMatch(hw, /비공개 저장소/);
  const pl = read('dist/projects/privacy-lens/index.html');
  assert.match(pl, /href="https:\/\/privacy-lens\.2jang\.dev"/);
  assert.match(pl, /href="https:\/\/github\.com\/2026-usw-project\/privacy-lens"/);
  assert.doesNotMatch(pl, /비공개 저장소/);
});

test('og default image exists', () => assert.ok(statSync('dist/og-default.png').size > 10_000));

test('no eyebrow kickers above section headings', () => {
  assert.doesNotMatch(read('dist/index.html'), /class="eyebrow-label"/);
});

test('detail pages do not skip heading levels', () => {
  for (const s of SLUGS) {
    const html = read(`dist/projects/${s}/index.html`);
    const h3 = html.indexOf('<h3'), h2 = html.indexOf('<h2');
    assert.ok(h3 === -1 || (h2 !== -1 && h2 < h3), s);
  }
});

test('site font is one subset that covers every character the pages use', () => {
  assert.equal(count(read('dist/index.html'), /@font-face/g), 1);
  assert.ok(existsSync('dist/fonts/pretendard-subset.woff2'));
  const chars = new Set(read('scripts/font-chars.txt'));
  const missing = new Set();
  for (const f of readdirSync('dist', { recursive: true }).filter((f) => /\.(html|js)$/.test(f)))
    for (const ch of read(`dist/${f}`)) if (ch.codePointAt(0) > 0x7e && !chars.has(ch)) missing.add(ch);
  assert.deepEqual([...missing], [], '글자가 늘었으면 `npm run font`로 폰트를 다시 만드세요');
});

test('absolute URLs use the deployed domain', () => {
  const html = read('dist/projects/omokboard/index.html');
  assert.match(html, /<link rel="canonical" href="https:\/\/portfolio-web-8ut\.pages\.dev\/projects\/omokboard\/"/);
  assert.match(html, /<meta property="og:image" content="https:\/\/portfolio-web-8ut\.pages\.dev\//);
});

test('deep links switch off section render-skipping (else /#contact stops short on phones)', () => {
  const css = readAllCss();
  assert.match(css, /\.section\{[^}]*content-visibility:auto/);
  assert.match(css, /\.cv-off \.section\{content-visibility:visible\}/);
  const head = read('dist/index.html').split('</head>')[0];
  const js = (head.match(/<script>[\s\S]*?<\/script>/g) || []).join('');
  assert.ok(js.includes('location.hash') && js.includes('cv-off'), 'head script must add cv-off for hash loads');
});

test('unknown paths get a real 404 page', () => {
  const html = read('dist/404.html');
  assert.match(html, /href="\/"/);
  assert.match(html, /<meta name="robots" content="noindex"/);
});
