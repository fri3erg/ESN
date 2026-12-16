# Staff Awards 🏆

A copy of [gala-awards](../gala-awards/) for the ESN Bologna staff Christmas dinner (16 December 2026): the same vote,
in Italian, with the 11 joke awards chosen in the "Team building" group. No prizes, just the names called out.

Live: https://esn-staff-awards.vercel.app (once the Vercel project exists, see Deploy)

## Change the awards

Edit `categories.js` only (name + emoji, in voting order), then raise `v` in `awards.js` if anyone has already opened
the page, so votes saved on a phone never land under another award. Run `npm test`.

## Counting

Each ballot reaches the Telegram chat as `🏆 STAFF AWARDS BALLOT` with one line per award. Export the chat and give it
to an agent with [docs/counting-agent.md](docs/counting-agent.md).

## Deploy

Vercel project **`esn-staff-awards`** (type the name by hand), Root Directory `staff-awards`, Framework preset Other,
no build command. Environment variables `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`, the same as the gala.

## Run locally

    npx serve .     # the page; /api/vote only runs on Vercel
    npm test
