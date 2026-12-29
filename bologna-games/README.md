# ESN Bologna Games

The public list of every live ESN Bologna game, in English, linked from the organiser's own page: name, one line on the
game and a Play button. Under each card a folded **For staff** part has what to check before giving the prize, what to
prepare, whether it sends messages to the organisers' Telegram chat, and the posters and QR cards to print (colour and
B&W). Search engines and AI crawlers are still kept out (`robots.txt` and `noindex`): people reach it from the link.

Live: https://esn-bologna-games.vercel.app (not deployed yet)

- Theme mockups, from when it was a staff-only page in Italian (we picked A, Bacheca): [docs/mockups/bologna-games-themes.html](docs/mockups/bologna-games-themes.html)
- Left out on purpose: `limoncello/` (this page carries the ESN logo, and ESN material must not encourage drinking), the
  archived `crime-night/`, `staff-awards/` and the letter.

## Editing the list

Add every new game here once it is built and deployed. Everything is in [`games.js`](games.js): name, emoji, ESN colour, one line on the game, the prize check, what to prepare,
the links and the print files. Print files are paths in this repo and open from GitHub (PDFs download), so a new
poster only has to be committed. The tests check that every print file exists and is committed, and that every link is
an `esn-*.vercel.app` address.

## Run and test

    npx serve .                # then open http://localhost:3000
    node --test "tests/*.test.mjs"

## Deploy

Vercel project **`esn-bologna-games`** (type the name by hand), Root Directory `bologna-games`, Framework preset Other,
no build command. Then Analytics → Enable, and Redeploy.
