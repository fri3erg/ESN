import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { GAMES, COLOURS, fileUrl } from '../games.js';

const root = new URL('../../', import.meta.url); // the repo, where the print files live

test('every game has what the card shows', () => {
  const names = new Set();
  for (const g of GAMES) {
    assert.ok(g.name && g.emoji && g.what, g.name);
    assert.ok(COLOURS.includes(g.colour), `${g.name}: ${g.colour} is not an ESN colour`);
    assert.ok(g.prize === null || typeof g.prize === 'string', `${g.name}: prize is a sentence or null`);
    assert.ok(g.links.length > 0, `${g.name}: no link`);
    assert.ok(!names.has(g.name), `${g.name} twice`);
    names.add(g.name);
  }
});

test('links go to the live esn-*.vercel.app sites, never a login-protected deploy URL', () => {
  for (const g of GAMES) for (const l of g.links) {
    assert.match(l.url, /^https:\/\/esn-[a-z0-9-]+\.vercel\.app$/, `${g.name}: ${l.url}`);
  }
});

test('every print file exists in the repo, so no link is broken', () => {
  for (const g of GAMES) for (const p of g.print) {
    assert.ok(fs.existsSync(new URL(p.path, root)), `${g.name}: ${p.path} is missing`);
    assert.ok(git(p.path), `${g.name}: ${p.path} is not committed, so GitHub doesn't have it`);
  }
  assert.equal(fileUrl('a/print/x.pdf'), 'https://github.com/fri3erg/ESN/raw/main/a/print/x.pdf');
  assert.equal(fileUrl('a/docs/x.md'), 'https://github.com/fri3erg/ESN/blob/main/a/docs/x.md');
});

test('no limoncello: this page carries the ESN logo, and ESN material must not encourage drinking', () => {
  assert.ok(!GAMES.some(g => /limoncello/i.test(JSON.stringify(g))));
});

import { execFileSync } from 'node:child_process';
function git(path) {
  try { return execFileSync('git', ['ls-files', '--error-unmatch', path], { cwd: root, stdio: 'pipe' }).length > 0; }
  catch { return false; }
}
