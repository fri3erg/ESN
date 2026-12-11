# Gala Awards: design

**Date change:** the awards were not given at the gala (10 December 2026). They moved to the tandem night of 12 January 2027.

Oscars-style vote for the ESN Bologna gala. Six awards with real statuettes; guests vote from their phone, each ballot
goes to the organiser's Telegram, an agent counts them (docs/counting-agent.md) and the winners are called on stage.

## Flow

1. **Start**: official ESN Bologna logo, gold statuette, THE GALA AWARDS, the 4 rules (name and surname · for each award
   write who should win, **name AND surname** · nobody to vote for in a category? skip it · send your ballot, winners announced on stage),
   then *Your name and surname* + START VOTING.
2. **One award per screen** (`AWARD 2 / 6`, progress dashes, RULES button): statuette, "AND THE AWARD FOR", the award
   and its emoji, "goes to…", a *Name and surname* field, NEXT →, ← BACK, SKIP THIS ONE.
   A one-word name (or "Marco R.") gets a nudge and a shake: "Add the surname too 😉 (or tap NEXT again)". A second tap keeps it as written. Same nudge for the voter's own name.
3. **Your ballot**: the voter and the six lines (skipped ones in grey); tap a line to change it. SEND MY VOTE 🏆
   (disabled if everything is skipped).
4. **Vote cast**: the button turns green "✓ SENT IN!", then: glowing statuette, VOTE CAST with a moving shine, "✓ Your
   ballot was sent in. Thank you, Sofia!", a summary of the six votes, SENT AT HH:MM, gold sparks falling. Stays forever on that phone (no re-votes; `?reset=1` is only for testing).

If sending fails: "Couldn't send it. Check your connection and try again." and nothing is locked.

## Data

The phone keeps `{ v, id, voter, votes[6], step, sentAt }` in localStorage, so a reload resumes where it was.
`id` is 8 random hex characters made once per phone: it lets the counting agent spot a phone that sent twice.
`api/vote.js` checks the ballot again and sends one plain-text message (format in `awards.js`, fixed, read by the agent).

Self-votes allowed, blank awards allowed (at least one vote), no closing time.

## Look

Theme A "Red carpet": black night with a warm gold glow at the top, Didot/Bodoni-style serif in gold, a soft red glow
rising from the bottom (no hard band behind the buttons), gold gradient buttons. Gold `#d4af37`, champagne `#f3e6c4`, red `#c3172e`.

## Content

`categories.js`: six awards (Best Dressed, Drunkest, Best Italian Vibes, Best Dance Moves, Best Smile, Mr / Ms Erasmus)
until the organiser sends the final names.
