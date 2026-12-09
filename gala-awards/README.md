# The Gala Awards 🏆

Oscars-style vote for the ESN Bologna gala. Guests scan the QR, type their name and surname, then for each of the six
awards write who should win (name **and** surname) or skip it. One tap sends the ballot to the organiser's Telegram;
each phone votes once. At the end an agent counts the Telegram messages and the winners are called on stage.

Live: https://esn-gala-awards.vercel.app (not deployed yet)

- Design decisions: [docs/specs/2026-12-09-gala-awards-design.md](docs/specs/2026-12-09-gala-awards-design.md)
- Theme mockups (we picked A, Red carpet): [docs/mockups/gala-awards-themes.html](docs/mockups/gala-awards-themes.html)

## Editing the awards

The six awards are in [`categories.js`](categories.js) (name and emoji), nothing else to change. **They are placeholders
for now.** Don't change them during the night: the agent groups votes by award number.

## Counting the votes

1. Telegram Desktop → the chat with the bot → ⋮ → **Export chat history** → untick photos/videos → Format
   **Machine-readable JSON** → Export.
2. Give an agent (Claude) the `result.json` together with [docs/counting-agent.md](docs/counting-agent.md) and ask it to
   follow those instructions.
3. It replies with the winners for the stage, the detail per award (merges like "Marco R" → "Marco Rossi"), discarded
   duplicate ballots and a short list of things for you to decide (ties, unclear names).

Each ballot in Telegram looks like this:

    🏆 GALA AWARDS BALLOT
    Voter: Sofia Lindqvist
    Ballot: a1b2c3d4
    Sent: 22:41
    1. Best Dressed: Marco Rossi
    2. Craziest: (skipped)
    ...

`Ballot` is a random id per phone, so the agent can spot a phone that sent twice.

## Files

- `index.html` – the page (texts, look, animations)
- `categories.js` – the six awards
- `awards.js` – name cleaning, the name-and-surname check, ballot check, the Telegram message format
- `api/vote.js` – the Vercel function that sends the ballot (plain text, so a name can't add links or formatting)

## Print

[`print/`](print/) has A4 PDFs ready to print at 100%, each in colour and black & white:

- `gala-awards-banner-A4` – poster with the big QR code and the 3 steps
- `gala-awards-qr-cards-A4` – 20 small QR cards (4 × 5) to cut along the dashed lines and put on the tables

## Run locally and test

    node --test "tests/*.test.mjs"

The page needs the function to send, so try it on a Vercel preview (or `vercel dev`). Add `?reset=1` to the URL to vote
again on the same phone (for testing only).

## Deploy

Vercel project **`esn-gala-awards`** (type the name by hand), Root Directory `gala-awards`, Framework preset Other, no
build command. Environment variables, the same bot as Limoncello, Tandem Passport and Undercover:

- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

Then the Analytics tab → **Enable**, and Redeploy. `package.json` is deployed on purpose: it makes the function an ES module.
`tests/`, `docs/`, `print/` and this README are kept off the site by [`.vercelignore`](.vercelignore).
