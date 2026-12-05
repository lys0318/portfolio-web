import { test } from 'node:test';
import assert from 'node:assert/strict';
import { iconFor, TECH_LANE } from '../src/lib/stack.ts';

test('brand color kept', () => assert.equal(iconFor('React').color, '#61DAFB'));

test('too-dark brands become white', () => {
  for (const n of ['Next.js', 'Expo', 'MCP', 'YOLO', 'pandas']) assert.equal(iconFor(n).color, '#FFFFFF', n);
});

test('text-only known names return null', () => assert.equal(iconFor('PaddleOCR'), null));

test('unknown stack name throws', () => assert.throws(() => iconFor('Reactt'), /Unknown stack/));

test('lane has 18 entries: logos have paths, AWS and Codex are wordmarks', () => {
  assert.equal(TECH_LANE.length, 18);
  for (const n of TECH_LANE) {
    if (n === 'AWS' || n === 'Codex') assert.equal(iconFor(n).path, '', n);
    else assert.ok(iconFor(n).path.length > 10, n);
  }
  assert.equal(iconFor('AWS').color, '#FF9900');
});
