import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as A from '../awards.js';
import { CATEGORIES } from '../categories.js';

test('eighteen categories with a name and an emoji, all different', () => {
  assert.equal(CATEGORIES.length, 18);
  for (const c of CATEGORIES) { assert.ok(c.name.trim()); assert.ok(c.emoji); }
  assert.equal(new Set(CATEGORIES.map(c => c.name.toLowerCase())).size, 18);
});

test('names are trimmed, squashed and cut; junk is empty', () => {
  assert.equal(A.cleanName('  Maria   José  Pérez '), 'Maria José Pérez');
  assert.equal(A.cleanName('Tom\u0000\n\tmy Lee'), 'Tom my Lee');
  assert.equal(A.cleanName('a'.repeat(99)).length, A.MAX_NAME);
  assert.equal(A.cleanName('   '), '');
  assert.equal(A.cleanName(7), '');
});

test('a full name has at least two words of two letters', () => {
  assert.equal(A.isFullName('Marco Rossi'), true);
  assert.equal(A.isFullName('Anna Maria De Luca'), true);
  assert.equal(A.isFullName("Lucía O'Neill"), true);
  assert.equal(A.isFullName('Marco'), false);
  assert.equal(A.isFullName('Marco R.'), false);
  assert.equal(A.isFullName('Marco R'), false);
  assert.equal(A.isFullName(''), false);
});

test('a ballot id is 8 hex characters', () => {
  const id = A.newId();
  assert.match(id, /^[0-9a-f]{8}$/);
  assert.notEqual(id, A.newId());
});

test('the Telegram message: one line per category, skipped ones marked, fixed format for the counting agent', () => {
  const votes = CATEGORIES.map(() => '');
  votes[0] = 'Marco Rossi'; votes[2] = 'Giulia Bianchi'; votes[17] = 'Ana Pérez';
  const lines = A.message({ voter: 'Sara Rossi', id: 'a1b2c3d4', votes }, '22:41').split('\n');
  assert.deepEqual(lines.slice(0, 7), ['🏆 STAFF AWARDS BALLOT', 'Voter: Sara Rossi', 'Ballot: a1b2c3d4', 'Sent: 22:41',
    '1. Miglior outfit: Marco Rossi', '2. Più elegante: (skipped)', '3. Più ubriaco/a: Giulia Bianchi']);
  assert.equal(lines.length, 4 + 18);
  assert.equal(lines.at(-1), '18. Miglior fotografo/a: Ana Pérez');
});

test('a ballot is checked and cleaned before sending', () => {
  const ok = { voter: ' Sofia  Lindqvist ', id: 'a1b2c3d4', votes: ['Marco Rossi', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''] };
  assert.deepEqual(A.checkBallot(ok), { voter: 'Sofia Lindqvist', id: 'a1b2c3d4', votes: ['Marco Rossi', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''] });
  assert.equal(A.checkBallot({ ...ok, voter: '  ' }), null, 'no voter name');
  assert.equal(A.checkBallot({ ...ok, votes: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''] }), null, 'everything skipped');
  assert.equal(A.checkBallot({ ...ok, votes: ['Marco Rossi'] }), null, 'wrong number of categories');
  assert.equal(A.checkBallot({ ...ok, votes: 'Marco Rossi' }), null);
  assert.equal(A.checkBallot({ ...ok, id: 'nope' }), null);
  assert.equal(A.checkBallot(null), null);
  assert.equal(A.checkBallot({ ...ok, votes: [42, '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''] }), null, 'only text counts, and nothing is left');
});

test('a nominee called "(skipped)" cannot fake a skipped line', () => {
  const b = A.checkBallot({ voter: 'Sofia Lindqvist', id: 'a1b2c3d4', votes: ['(skipped)', 'Marco Rossi', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''] });
  assert.equal(b.votes[0], 'skipped');
});

test('saved state: a fresh one is valid, broken or outdated ones are not', () => {
  const s = A.freshState();
  assert.equal(A.isState(s), true);
  assert.equal(A.isState({ ...s, step: 3 }), true);
  assert.equal(A.isState({ ...s, step: 'review' }), true);
  assert.equal(A.isState({ ...s, step: 'sent', sentAt: '22:41' }), true);
  assert.equal(A.isState({ ...s, step: 'sent' }), false);
  assert.equal(A.isState({ ...s, step: 18 }), false);
  assert.equal(A.isState({ ...s, votes: ['', ''] }), false);
  assert.equal(A.isState({ ...s, v: 0 }), false);
  assert.equal(A.isState({ ...s, id: 'x' }), false);
  assert.equal(A.isState(null), false);
});
