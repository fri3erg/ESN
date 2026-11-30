import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../game.js';

const list = Array.from({ length: 7 }, (_, i) => `p${i}`);
const at = slot => G.EPOCH + slot * G.SLOT_MS;

test('the slot changes every 2 minutes, on the dot', () => {
  assert.equal(G.SLOT_MS, 120000);
  assert.equal(G.slotAt(at(5)), 5);
  assert.equal(G.slotAt(at(6) - 1), 5);
  assert.equal(G.slotAt(at(6)), 6);
});

test('time left counts down to the next slot', () => {
  assert.equal(G.timeLeft(at(3)), G.SLOT_MS);
  assert.equal(G.timeLeft(at(3) + 1000), G.SLOT_MS - 1000);
  assert.equal(G.timeLeft(at(4) - 1), 1);
});

test('everyone gets the same sentence at the same time (only the clock decides)', () => {
  for (let s = 0; s < 30; s++) assert.equal(G.phraseAt(at(s) + 5000, list), G.phraseAt(at(s) + 90000, list));
});

test('every sentence comes once before any repeats', () => {
  for (const cycle of [0, 1, 2, 50]) {
    const seen = new Set();
    for (let i = 0; i < list.length; i++) seen.add(G.phraseAt(at(cycle * list.length + i), list));
    assert.equal(seen.size, list.length);
  }
});

test('the order is shuffled, and differs between rounds of the list', () => {
  const round = c => list.map((_, i) => G.phraseAt(at(c * list.length + i), list)).join();
  assert.notEqual(round(0), list.join());
  assert.notEqual(round(0), round(1));
});

test('never the same sentence twice in a row, even when the list starts over', () => {
  for (let s = 1; s < list.length * 200; s++) assert.notEqual(G.phraseAt(at(s), list), G.phraseAt(at(s - 1), list), `slot ${s}`);
});

test('I HAVE lasts only for the current sentence', () => {
  let st = G.fresh();
  assert.equal(G.hasDone(st, 10), false);
  st = G.iHave(st, 10);
  assert.equal(G.hasDone(st, 10), true);
  assert.equal(G.hasDone(st, 11), false);
});

test('load keeps a good state and drops a broken one', () => {
  const mem = G.safeStorage(null);
  assert.equal(G.load(mem), null);
  G.save(mem, G.iHave({ ...G.fresh(), started: true }, 4));
  assert.deepEqual(G.load(mem), { v: 1, started: true, iHave: 4 });
  mem.setItem(G.KEY, '{nope');
  assert.equal(G.load(mem), null);
  mem.setItem(G.KEY, JSON.stringify({ v: 1, started: 'yes', iHave: 'x' }));
  assert.equal(G.load(mem), null);
  G.clear(mem);
  assert.equal(G.load(mem), null);
});
