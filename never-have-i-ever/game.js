// Never Have I Ever: the sentence on screen depends only on the clock, so every phone shows the same one
// without a server. Time is cut into 2-minute slots counted from EPOCH; the list is shuffled with a fixed
// seed per pass, so each sentence comes once before any repeats.
// Local state (localStorage) only remembers that you saw the rules and on which slot you tapped I HAVE.

export const KEY = 'nhie.v1';
export const SLOT_MS = 120000;
export const EPOCH = Date.UTC(2026, 0, 1);
const SEED = 0x5eed;

export const slotAt = (now = Date.now()) => Math.floor((now - EPOCH) / SLOT_MS);
export const timeLeft = (now = Date.now()) => SLOT_MS - (((now - EPOCH) % SLOT_MS) + SLOT_MS) % SLOT_MS;

// mulberry32: small seeded PRNG, the same numbers on every phone.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rawOrder(n, pass) {
  const r = rng(SEED ^ Math.imul(pass + 1, 0x9e3779b1));
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Order of the list in a given pass; a pass never opens with the sentence the previous one ended on.
function order(n, pass) {
  const a = rawOrder(n, pass);
  if (n > 1 && a[0] === rawOrder(n, pass - 1)[n - 1]) [a[0], a[1]] = [a[1], a[0]];
  return a;
}

export function phraseAt(now, list) {
  const s = slotAt(now);
  const n = list.length;
  const pass = Math.floor(s / n);
  return list[order(n, pass)[s - pass * n]];
}

export const fresh = () => ({ v: 1, started: false, iHave: null });
export const iHave = (state, slot) => ({ ...state, iHave: slot });
export const hasDone = (state, slot) => state.iHave === slot;

function isValid(s) {
  return !!s && s.v === 1 && typeof s.started === 'boolean' && (s.iHave === null || Number.isInteger(s.iHave));
}

function memoryStorage() {
  const m = new Map();
  return { getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k) };
}

export function safeStorage(ls = globalThis.localStorage) {
  try {
    ls.setItem('__nhie_test', '1');
    ls.removeItem('__nhie_test');
    return ls;
  } catch {
    return memoryStorage();
  }
}

export function load(storage) {
  try {
    const raw = storage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    return isValid(s) ? s : null;
  } catch {
    return null;
  }
}

export const save = (storage, state) => { try { storage.setItem(KEY, JSON.stringify(state)); } catch {} };
export const clear = storage => { try { storage.removeItem(KEY); } catch {} };
