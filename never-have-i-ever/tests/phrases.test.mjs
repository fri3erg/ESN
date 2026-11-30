import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PHRASES } from '../phrases.js';

test('there are sentences, all different', () => {
  assert.ok(PHRASES.length > 10);
  assert.equal(new Set(PHRASES.map(p => p.toLowerCase())).size, PHRASES.length);
});

test('each sentence is only the part after "Never have I ever"', () => {
  for (const p of PHRASES) {
    assert.ok(!/never have i ever/i.test(p), p);
    assert.match(p, /^[a-z]/, p);
    assert.match(p, /[.)"]$/, p);
  }
});
