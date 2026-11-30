# Never Have I Ever 🙋

Party page for ESN Bologna: everyone scans the QR and sees the **same** "Never have I ever…" sentence on their phone,
a new one every 2 minutes for everybody at once (a bar at the top counts down). Done it? Tap **I HAVE**: an animation,
and your screen stays green until the next sentence so the people around you can see it. Then go and ask the other
green screens for the story. Play with your group, your friends or anyone.

Live: https://esn-never-have-i-ever.vercel.app

- Design decisions: [docs/specs/2026-11-30-never-have-i-ever-design.md](docs/specs/2026-11-30-never-have-i-ever-design.md)
- Theme mockups sent around to choose the look (we picked B, Portici): [docs/mockups/never-have-i-ever-themes.html](docs/mockups/never-have-i-ever-themes.html)

## Editing the sentences

All the sentences are in [`phrases.js`](phrases.js), written without "Never have I ever…" (the page adds it).
Change them there, nothing else. Changing the list changes the order on every phone at once, so it stays in sync.

The 2 minutes is `SLOT_MS` in [`game.js`](game.js) (the rules and print text say "2 minutes" by hand).

## How the sync works

No server: the sentence is picked from the phone's clock (2-minute slots, shuffled with a fixed seed), so every phone
with the right time shows the same one. A phone whose clock is a few seconds off switches a few seconds early or late.

## Print

[`print/`](print/) has A4 PDFs ready to print at 100%, each in colour and black & white:

- `never-have-i-ever-banner-A4` – poster with the big QR code and the 3 steps
- `never-have-i-ever-qr-cards-A4` – 20 small QR cards (4 × 5) to cut along the dashed lines and hand out

All the QR codes point to https://esn-never-have-i-ever.vercel.app.

## Run locally

    npx serve -l 5175 .

Open http://localhost:5175. Add `?reset=1` to the URL to see the rules screen again.

## Tests

    node --test "tests/*.test.mjs"

## Deploy

Vercel project **esn-never-have-i-ever** (type the Project Name by hand at import), Root Directory `never-have-i-ever`,
framework preset Other, no build command. Then press **Enable** in the project's Analytics tab and Redeploy.
`tests/`, `docs/`, `print/` and this README are kept off the site by [`.vercelignore`](.vercelignore).
