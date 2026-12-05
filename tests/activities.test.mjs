import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { activities, timeline, education } from '../src/data/activities.ts';

const slugs = readdirSync('src/content/projects').map((f) => f.replace('.md', ''));

test('14 project files', () => assert.equal(slugs.length, 14));

test('education fixed copy', () => {
  assert.equal(education.school, '수원대학교');
  assert.match(education.major, /컴퓨터SW · 클라우드융복합전공/);
  assert.match(education.detail, /2022 입학 · 3학년 재학 · 2028년 3월 졸업 예정/);
});

test('contest results', () => {
  const by = Object.fromEntries(activities.map((a) => [a.id, a]));
  assert.equal(by['sk-hynix'].result, '2차 예선 진출');
  assert.deepEqual(by['sk-hynix'].months, [10, 11]);
  assert.equal(by['lotte-ax'].result, '참가');
  assert.deepEqual(by['lotte-ax'].months, [11]);
  assert.match(by['ibk'].title, /IBK 기업은행 장학생/);
  assert.equal(by['ibk'].months, undefined);
});

test('timeline sorted, no IBK', () => {
  const t = timeline();
  const starts = t.map((a) => a.months[0]);
  assert.deepEqual(starts, [...starts].sort((a, b) => a - b));
  assert.ok(!t.some((a) => a.id === 'ibk'));
});

test('activity project links exist', () => {
  for (const a of activities) if (a.project) assert.ok(slugs.includes(a.project), a.id);
});
