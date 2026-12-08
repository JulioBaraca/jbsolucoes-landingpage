import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHARSET, padCells, flapPath, cellCount } from '../../src/scripts/lib/flap.ts';
import { brasiliaTime } from '../../src/scripts/lib/clock.ts';
import { heroWords } from '../../src/data/site.ts';

test('padCells completa com espaços e coloca em caixa alta', () => {
  assert.deepEqual(padCells('jb', 4), ['J', 'B', ' ', ' ']);
  assert.deepEqual(padCells('ABCDE', 3), ['A', 'B', 'C']);
});

test('flapPath termina no destino e respeita o limite de passos', () => {
  const p = flapPath('A', 'Z', 6);
  assert.equal(p.at(-1), 'Z');
  assert.ok(p.length <= 6);
  assert.deepEqual(flapPath('A', 'A'), []);
});

test('flapPath só gira para frente na ordem do charset', () => {
  const p = flapPath('C', 'B', 50);
  const idx = p.map((c) => CHARSET.indexOf(c));
  const start = CHARSET.indexOf('C');
  const unwrapped = idx.map((i) => (i - start + CHARSET.length) % CHARSET.length);
  for (let i = 1; i < unwrapped.length; i++) assert.ok(unwrapped[i]! > unwrapped[i - 1]!);
});

test('todas as palavras do título cabem no charset', () => {
  for (const w of heroWords) for (const c of w) assert.ok(CHARSET.includes(c), `faltando "${c}"`);
  assert.equal(cellCount(heroWords), 10);
});

test('brasiliaTime usa o fuso de São Paulo', () => {
  assert.equal(brasiliaTime(new Date('2026-12-08T15:04:00Z')), '12:04');
});
