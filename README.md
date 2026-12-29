# ESN Stuff

Websites and small tools made for **ESN Bologna** events.

Each project lives in its own folder and is deployed separately on Vercel.

## Projects

| Folder | What it is | Status |
| --- | --- | --- |
| [`active-member-letter/`](active-member-letter/) | My letter asking to become an active member: a slideshow with ASCII art beside each paragraph | Work in progress: art still to come |
| [`bologna-games/`](bologna-games/) | ESN Bologna Games: public list of every live game with its play link; under each, a folded "For staff" part with the prize check, what to prepare and the posters and QR cards to print | https://esn-bologna-games.vercel.app (not deployed yet) |
| [`crime-night/`](crime-night/) | ESN Mystery Night: detective game web app for the Tandem Night at the Cluricaune Irish Pub | Archived: the event ran on 2026-10-13. Kept as is for reference. |
| [`crime-night-2/`](crime-night-2/) | ESN Mystery Night · Second Edition: same detective game for the International Dinner, new suspects and cases | Live: https://esn-zdaura-detective-night.vercel.app |
| [`filo-invisibile/`](filo-invisibile/) | Il filo invisibile: meet three people, find one specific thing in common with each, three knots for a prize (IT/EN) | https://esn-filo-invisibile.vercel.app |
| [`gala-awards/`](gala-awards/) | The Gala Awards: Oscars-style vote, name and surname for six awards, one ballot per phone sent to Telegram; an agent counts them with [docs/counting-agent.md](gala-awards/docs/counting-agent.md) | https://esn-gala-awards.vercel.app |
| [`staff-awards/`](staff-awards/) | Staff Awards: copy of the gala vote, in Italian, with 11 joke awards for the staff Christmas dinner | https://esn-staff-awards.vercel.app |
| [`limoncello/`](limoncello/) | Need more limoncello: type your name, tap a giant yellow button, a Telegram message tells the organiser you need more limoncello (sound, flash, raining lemons) | https://esn-limoncello.vercel.app |
| [`never-have-i-ever/`](never-have-i-ever/) | Never Have I Ever: the same sentence on every phone, a new one every 2 minutes for everyone at once; tap I HAVE and your screen turns green | https://esn-never-have-i-ever.vercel.app |
| [`side-quest/`](side-quest/) | Side Quest: one random social challenge per person, proof shown to a volunteer for a prize | Live: https://esn-side-quest.vercel.app |
| [`taboo/`](taboo/) | Taboo Night: describe the word without the forbidden ones, guess 5 in 2 minutes for a prize | Live: https://esn-taboo.vercel.app |
| [`tombola/`](tombola/) | Tombola on the bus, two sites with one look: players get a random card on their phone, cross numbers out with an X and get a full-screen flash for ambo… tombola ("first one shouts it"); the staff page draws the numbers with a rolling ball, the number in words and the Smorfia, plus the 1–90 board (IT/EN/ES) | Players https://esn-tombola.vercel.app · staff https://esn-tombola-staff.vercel.app |
| [`tandem-passport/`](tandem-passport/) | Tandem Passport: 6 missions to fill a passport with stickers, finishers sent to Telegram for the draw | Live: https://esn-tandem-passport.vercel.app |
| [`undercover/`](undercover/) | Undercover: secret targets by post-it number, make them say a word or do an action; eliminations sent to Telegram for the draw | https://esn-undercover.vercel.app |

## ESN look

Every game except the letter follows the [ESN Visual Identity Manual 2023](https://issuu.com/esnint/docs/visual_identity_manual_-_2023):
each has an `esn/` folder with the official ESN Bologna logo, the fonts and the ESN colours. `limoncello/` has no ESN logo, name or colour strip on purpose: the manual
doesn't allow ESN material that encourages drinking. Those are copies: the originals
are in [`.claude/skills/making-esn-party-games/assets/`](.claude/skills/making-esn-party-games/assets/), with the rules in
[`vim.md`](.claude/skills/making-esn-party-games/vim.md). Edit there, then run `scripts/add-brand.mjs` for each game.

## Deploying a project on Vercel

This repo is a monorepo, so each project needs **its own Vercel project** pointed at its folder:

1. Vercel dashboard → **Add New… → Project** → import `fri3erg/ESN` from GitHub.
2. Set **Root Directory** to the project folder (e.g. `crime-night`). A project with two sites uses a subfolder for
   each, as `tombola/players` and `tombola/staff` do (see its README).
3. Framework preset: **Other** (unless that project's README says otherwise). Leave the build command empty for static sites.
4. Deploy. Every push to `main` that touches the folder redeploys it.
5. Open the project's **Analytics** tab, press **Enable**, then **Redeploy** the latest deployment (the script route only exists in deployments made after enabling). The pages already load `/_vercel/insights/script.js`
   (visits, countries, devices; no cookies); until Analytics is enabled that request just fails, harmlessly.

Every deployed folder also has a `robots.txt` and a `noindex` meta in its pages: the games are reached from QR codes
at the venue and stay out of search engines and AI crawlers.

Optional: under the project's *Settings → Git → Ignored Build Step*, use
`git diff --quiet HEAD^ HEAD -- .` so a project only rebuilds when its own folder changes.

## Adding a new project

1. Create a new folder at the root with a short kebab-case name.
2. Add a `README.md` inside it (what it is, the event, how to run it, how to deploy it).
3. Add a row to the table above.
4. Create a new Vercel project for it (see above), and type the Project Name `esn-<folder>` by hand: Vercel
   suggests `esnstuff-…`, and the URL comes from that name.
