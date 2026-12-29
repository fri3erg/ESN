---
name: making-esn-party-games
description: Use when building a new ESN Bologna event game or activity web page in the ESN_Stuff repo (Side Quest, Taboo, Tandem Passport style) - a phone page opened from a QR code at a party night, with mockups to choose a theme, posters and cut-out QR cards to print.
---

# Making ESN party games

## Overview

Each event is one folder in this repo (`side-quest/`, `taboo/`, ...), deployed as its own Vercel project at `https://esn-<folder>.vercel.app`. Players scan a QR code at the venue, play on their phone, then show the screen to a volunteer for a prize. Reference builds: `side-quest/` (missions, reveal animation, swap) and `taboo/` (timer game, decks, full-screen feedback).

**The point is always to make strangers talk to each other.** Every quest, card or mission involves another person (ask, teach, find someone who…, get a group to…). Never a solo task.

## Fixed rules from the organiser

| Rule | Detail |
|---|---|
| "Prize", never "candy" | "Show this screen to a volunteer and win a prize 🎁". Prizes vary per night. |
| Never state how many quests/missions exist | No "1 of 23", no totals on screen or posters. Thresholds ("guess 5", "complete 5") are fine. |
| Commit, then push to `main` straight away | No need to ask. Pushes auto-deploy. |
| Follow the ESN visual identity (VIM) | Read [vim.md](vim.md) before the mockups: official logo, exact ESN colours, fonts, forbidden content. |
| Credit the developer | "Developed by Elia Friberg", small and faint, on every game and poster (see Look and feel). |
| Content the organiser sends is used as given | Fix typos, ask about real ambiguities (e.g. "howl" → Owl?), never invent replacements silently. |
| URL is `esn-<folder>.vercel.app` | Vercel suggests `esnstuff-…`; the Project Name must be typed by hand. Hashed deploy URLs are login-protected: never put them in a QR. |

## Workflow

1. **Read the brief** (often an Italian PDF/message). List the mechanics, the content (quests, words…) and open questions; ask only what changes the build. Check the content against the forbidden list in [vim.md](vim.md) (drunkenness is on it): tell the organiser what conflicts and suggest an alternative, never swap it silently. The official ESN Bologna logos are in `assets/logos/`; never draw a substitute.
2. **Theme mockups first.** One standalone HTML in `<folder>/docs/mockups/<folder>-themes.html`, 3 themes side by side as phone frames (260×540), each showing the real main screen with real content, the logo, an exact ESN colour as accent, and the credit. Self-contained (no external requests), no sideways scroll on a phone, a "pick A, B or C" header: the organiser forwards it to friends to vote. Expect "these colours are ugly" → recolour fast.
3. **Spec** in `<folder>/docs/specs/YYYY-MM-DD-<folder>-design.md`: flow screen by screen, look (palette), content. Short.
4. **Build** (no build step): `index.html` (UI + CSS, inline `<script type="module">`), `<content>.js` (the organiser's list, the only file to edit), `game.js`/`quest.js` (pure state functions), `tests/*.test.mjs` (`node --test`), `package.json` (`"type": "module"`), `.vercelignore` (`tests docs package.json README.md print`), `README.md`, and the no-crawlers pair (below). Logic test-first.
   - **ESN brand kit**: `node <this skill>/scripts/add-brand.mjs <folder> <logo>` copies the fonts, `esn.css` and one official logo into `<folder>/esn/` (usage at the top of the script). Link `esn/esn.css` before the page's own `<style>`. It gives the five-colour strip along the top, `--esn-*` colours, `--font-title`, `--font-body`, `.esnlogo` and `.credit`.
   - **No crawlers**: every deployed folder (each Vercel Root Directory, e.g. `tombola/players` and `tombola/staff`) gets a `robots.txt` with `User-agent: *` / `Disallow: /`, and every HTML page Vercel serves (iframe pages included) gets `<meta name="robots" content="noindex, nofollow, noai, noimageai">` right after `<meta charset>`. The games are reached only from the QR at the venue; being in search results only lets people read missions before the night, and bots fill the analytics.
   - **Vercel Analytics**: the main page (not iframe pages) ends its `<head>` with `<script defer src="/_vercel/insights/script.js"></script>`; the organiser presses Enable in the project's Analytics tab and then Redeploys (until then `/_vercel/insights/script.js` 404s on the live site and nothing is counted). Locally, and in the headless walkthrough, that request 404s: it is same-origin, so it is not an "external request", and its failure is expected.
5. **Headless walkthrough** with puppeteer-core on 390×844 and 360×640: every screen, reloads, the logo and credit visible and not overlapping anything, no sideways scroll, main screens fit without scrolling, no external requests, no JS errors. Look at the screenshots yourself.
6. **Print material** (`<folder>/print/`, colour + B&W each): A4 poster with a big QR + 3 steps, and an A4 sheet of 20 cut-out QR cards (4×5, 35 mm QR, dashed cut lines, 8 mm margin). Decode every QR from the PNGs before committing.
7. **README**: what it is, live URL, how to edit the content, print files, run/test/deploy.
8. **Games page**: once the game is built and deployed, add it to `bologna-games/games.js` (https://esn-bologna-games.vercel.app, the public list of all the games, in English): name, emoji, ESN colour, one line on the game, the play link, and for the folded "For staff" part the prize check, what to prepare, Telegram and the print files. Then `node --test` there: it fails if a print file is missing or not committed. A game about drinking stays out (the page carries the ESN logo).

## Look and feel

- Colourful and playful, made for a dark pub: big type (titles 50–90 px), chunky buttons with a 5–6 px bottom shadow that presses down, cards on a coloured background.
- Fonts: `--font-body` (Lato) and `--font-title` (Oswald, standing in for Kelson Sans; Kelson is available for print, see vim.md), both from the brand kit. A themed font is allowed for the game's title art only. No Google Fonts link: pages make no external requests.
- Logo: `.esnlogo` on the start screen only, top left beside the language/sound button or top centre, in place of a typed "ESN BOLOGNA" line. `color-on-light` or `color-on-dark` by background; one colour when the star would clash (yellow → `darkblue`, terracotta → `white`). The file includes its safe zone: nothing may overlap the image box. Keep it at least 110px wide or the descriptor is unreadable.
- Credit: `<p class="credit">Developed by Elia Friberg</p>` on the start screen, about 10px at 45% opacity. `esn.css` pins it to the bottom right corner of the **page** (absolute, not fixed) and gives `.screen` the bottom padding that keeps buttons clear of it. It must never end up mid-screen under a short block: check the screenshot, and if the page does not use `.screen`, add the padding yourself.
- Start screen = rules as 3–4 numbered cards + one big button. A Rules button stays visible on every later screen.
- Animate the moments that matter: reveal, every answer (full-screen flash ~1 s), the win screen (count-up number, confetti).
- Win screen must look alive (drifting background + shine sweep + "FINISHED AT HH:MM") so a screenshot reads as fake; this is a deterrent, not security.
- "Play again" is big; ask for confirmation only when it would erase a prize-winning screen.
- `@media (max-height: 700px)` compaction; `prefers-reduced-motion` turns animations off.

## Implementation patterns (copy from the reference builds)

- State: one JSON object in localStorage via `safeStorage()` (memory fallback), `load()` validates and drops corrupt or outdated data, `?reset=1` clears.
- Randomness: `secureRandomInt` (crypto + rejection sampling); shuffled deck with no repeats until exhausted, carried across rounds.
- Timers: wall-clock `endAt`, not counting ticks, so locking the phone doesn't cheat the clock; Wake Lock while playing.
- `esc()` every piece of content put into HTML.

## Print scripts

`scripts/` here holds `print-qr.mjs` (poster + card sheet from a JSON config), `qr-check.mjs` (decodes the QRs in PNGs) and `contact.mjs` (screenshots side by side for review). Node resolves their imports from the script's folder, so copy them into a scratch folder first:

    npm i puppeteer-core@23 qrcode@1 jsqr pngjs
    node print-qr.mjs config.json        # see the example config at the top of the script
    node qr-check.mjs <folder>/print/*.png

Chrome is at `C:/Program Files/Google/Chrome/Application/chrome.exe`.

## Common mistakes

- Writing "candy", or showing a quest total, anywhere, posters included.
- A hand-drawn or generated ESN star, the star used as decoration, or "almost" ESN colours.
- Forgetting the developer credit on the page or the poster.
- A solo task in the content (it must involve talking to someone).
- Building before the organiser has picked a theme.
- Forgetting the B&W versions or not decoding the QR codes.
- Checking only a big phone: 360×640 is where things overflow.
- Forgetting `robots.txt`, the `noindex` meta or the Analytics script in a new deployed folder.
