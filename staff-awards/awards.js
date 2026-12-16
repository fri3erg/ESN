// Staff Awards (copy of gala-awards): the small rules shared by the page and the Telegram function.
import { CATEGORIES } from './categories.js';

export const MAX_NAME = 40;
export const KEY = 'staff.v1';

// Trimmed, one space between words, no control characters or brackets, at most MAX_NAME characters. '' = nothing.
// Brackets go so a nominee can't be written as "(skipped)" and look like a skipped category in the message.
export function cleanName(v) {
  if (typeof v !== 'string') return '';
  const s = v.replace(/[\u0000-\u001f\u007f()[\]{}]+/g, ' ').replace(/\s+/g, ' ').trim();
  return [...s].slice(0, MAX_NAME).join('').trim();
}

// Name and surname: at least two words of two or more letters ("Marco R." is not enough).
export const isFullName = v => (cleanName(v).match(/\p{L}[\p{L}'’-]+/gu) || []).length >= 2;

// Random id for this phone's ballot, so the counting agent can tell a phone that sent twice.
export function newId() {
  const b = new Uint8Array(4);
  globalThis.crypto.getRandomValues(b);
  return [...b].map(x => x.toString(16).padStart(2, '0')).join('');
}

// Cleaned ballot, or null if it can't be sent: needs a voter, an id and at least one vote.
export function checkBallot(b) {
  if (!b || typeof b !== 'object' || !Array.isArray(b.votes) || b.votes.length !== CATEGORIES.length) return null;
  const voter = cleanName(b.voter);
  const id = typeof b.id === 'string' && /^[0-9a-f]{8}$/.test(b.id) ? b.id : '';
  const votes = b.votes.map(cleanName);
  if (!voter || !id || votes.every(v => !v)) return null;
  return { voter, id, votes };
}

// The Telegram text. The format is fixed: docs/counting-agent.md reads it line by line.
export function message(b, time) {
  return [
    '🏆 STAFF AWARDS BALLOT',
    `Voter: ${b.voter}`,
    `Ballot: ${b.id}`,
    `Sent: ${time}`,
    ...CATEGORIES.map((c, i) => `${i + 1}. ${c.name}: ${b.votes[i] || '(skipped)'}`),
  ].join('\n');
}

// What the phone keeps in localStorage; anything else is dropped and the phone starts over.
// step: 'start' | 0..N-1 (category) | 'review' | 'sent'
export function isState(s) {
  if (!s || s.v !== 2 || typeof s.id !== 'string' || !/^[0-9a-f]{8}$/.test(s.id) || typeof s.voter !== 'string') return false;
  if (!Array.isArray(s.votes) || s.votes.length !== CATEGORIES.length || !s.votes.every(v => typeof v === 'string')) return false;
  const stepOk = s.step === 'start' || s.step === 'review' || s.step === 'sent' || (Number.isInteger(s.step) && s.step >= 0 && s.step < CATEGORIES.length);
  return stepOk && (s.step !== 'sent' || typeof s.sentAt === 'string');
}

// v: raise it whenever the awards change order or name, so votes saved on a phone never land under another award
export const freshState = () => ({ v: 2, id: newId(), voter: '', votes: CATEGORIES.map(() => ''), step: 'start', sentAt: null });
