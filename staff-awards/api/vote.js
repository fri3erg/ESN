// Vercel function: one ballot → one message to the organiser's Telegram chat.
// Same bot as Tandem Passport, Undercover and Limoncello. Settings (Vercel → Project → Settings → Environment Variables):
// TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID.
import { checkBallot, message } from '../awards.js';

export default async function handler(req, res, deps = { env: process.env, fetch: globalThis.fetch }) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const body = req.body && typeof req.body === 'object' ? req.body : null;
  const ballot = checkBallot(body);
  if (!ballot) return res.status(400).json({ ok: false });

  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = deps.env;
  if (!token || !chat) return res.status(500).json({ ok: false, error: 'not configured' });

  const at = Date.parse(body.at);
  const time = Number.isNaN(at) ? '' : new Date(at).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Rome' });
  try {
    // Plain text (no parse_mode), so a name can't add links or formatting.
    const r = await deps.fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text: message(ballot, time) }),
    });
    if (!r.ok) return res.status(502).json({ ok: false });
  } catch {
    return res.status(502).json({ ok: false });
  }
  return res.status(200).json({ ok: true });
}
