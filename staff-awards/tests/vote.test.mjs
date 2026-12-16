import { test } from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/vote.js';

const ballot = { voter: 'Sofia Lindqvist', id: 'a1b2c3d4', votes: ['Marco Rossi', ...Array(10).fill('')], at: '2026-12-12T21:41:00Z' };

function call(body, { env = { TELEGRAM_BOT_TOKEN: 'tok', TELEGRAM_CHAT_ID: '7' }, ok = true, method = 'POST' } = {}) {
  const sent = [];
  const res = { code: 0, status(c) { this.code = c; return this; }, json(j) { this.body = j; return this; } };
  const fetch = async (url, init) => { sent.push({ url, body: JSON.parse(init.body) }); if (ok === 'throw') throw new Error('down'); return { ok }; };
  return handler({ method, body }, res, { env, fetch }).then(() => ({ res, sent }));
}

test('a ballot becomes one plain-text Telegram message', async () => {
  const { res, sent } = await call(ballot);
  assert.equal(res.code, 200);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].url, 'https://api.telegram.org/bottok/sendMessage');
  assert.equal(sent[0].body.chat_id, '7');
  assert.equal(sent[0].body.parse_mode, undefined);
  assert.match(sent[0].body.text, /^🏆 STAFF AWARDS BALLOT\nVoter: Sofia Lindqvist\nBallot: a1b2c3d4\nSent: 22:41\n1\. Miglior outfit: Marco Rossi\n2\. Più elegante: \(skipped\)/);
});

test('bad requests are refused, Telegram problems reported', async () => {
  assert.equal((await call(ballot, { method: 'GET' })).res.code, 405);
  assert.equal((await call({ ...ballot, voter: '' })).res.code, 400);
  assert.equal((await call({ ...ballot, votes: Array(11).fill('') })).res.code, 400);
  assert.equal((await call(null)).res.code, 400);
  assert.equal((await call(ballot, { env: {} })).res.code, 500);
  assert.equal((await call(ballot, { ok: false })).res.code, 502);
  assert.equal((await call(ballot, { ok: 'throw' })).res.code, 502);
});

test('a missing or broken time still sends, without the time', async () => {
  const { sent } = await call({ ...ballot, at: 'x' });
  assert.match(sent[0].body.text, /\nSent: ?\n/);
});
