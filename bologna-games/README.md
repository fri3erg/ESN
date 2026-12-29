# Giochi ESN Bologna · staff page

One page for the volunteers, in Italian: every live game with its link, the posters and QR cards to print (colour and
B/N), what to check before giving the prize, what to prepare, and whether it sends messages to the organisers' Telegram
chat. Staff only: it is not linked from the games, and search engines and AI crawlers are kept out (`robots.txt` and
`noindex`).

Live: https://esn-bologna-games.vercel.app (not deployed yet)

- Theme mockups (we picked A, Bacheca): [docs/mockups/bologna-games-themes.html](docs/mockups/bologna-games-themes.html)
- Left out on purpose: `limoncello/` (this page carries the ESN logo, and ESN material must not encourage drinking), the
  archived `crime-night/`, `staff-awards/` and the letter.

## Editing the list

Everything is in [`games.js`](games.js): name, emoji, ESN colour, one line on the game, the prize check, what to prepare,
the links and the print files. Print files are paths in this repo and open from GitHub (PDFs download), so a new
poster only has to be committed. The tests check that every print file exists and is committed, and that every link is
an `esn-*.vercel.app` address.

## Run and test

    npx serve .                # then open http://localhost:3000
    node --test "tests/*.test.mjs"

## Deploy

Vercel project **`esn-bologna-games`** (type the name by hand), Root Directory `bologna-games`, Framework preset Other,
no build command. Then Analytics → Enable, and Redeploy.
