# Never Have I Ever: design

Phone page opened from a QR at the party. Everyone in the room sees the same "Never have I ever…" sentence; it
changes for everyone at the same moment every 2 minutes. Played with your group, your friends or anyone around you.

## Flow

1. **Start**: the title and 4 rules cards (play with your group/friends/anyone · same sentence for everyone, new one every
   2 minutes · done it? tap I HAVE, your screen turns green · spot the other green screens and ask for the story), then **LET'S PLAY**.
   Shown once; after that the page opens straight on the sentence.
2. **Sentence**: countdown bar at the top ("NEXT SENTENCE 1:14", blinks yellow in the last 10 s), the sentence on a
   cream card, a big green **🙋 I HAVE** button, and a Rules link that opens the rules as a sheet.
3. **I HAVE**: green flash, ✓/💚 bits flying out, vibration, a rubber stamp "✓ I HAVE" slams onto the card and the whole
   page turns green until the next sentence ("FIND THE OTHER GREEN SCREENS 👀"). "Oops, I didn't" undoes an accidental tap.
   Nothing is counted or sent anywhere: the green screen is for the people around you.
4. A new sentence slides in when the bar runs out; the screen goes back to terracotta.

## Sync without a server

The sentence depends only on the clock: time is cut into 2-minute slots from 1 Jan 2026 UTC, and the list is shuffled
with a fixed seed per pass (each sentence once before any repeats, never the same twice in a row). Phones with a clock a
few seconds off change a few seconds early or late. Wake Lock keeps the screen on.

## Look

Theme B "Portici" from the mockups: Bologna terracotta `#c4552d` with darker arches along the top, cream card `#fff3dc`,
Georgia serif sentence; green `#2f8f4e` for the button and the I HAVE state (mint card `#e6f7e4`).

## Content

The organiser's 60 sentences in `phrases.js`, without the "Never have I ever…" prefix (shown as a heading) and without
the numbers and category headings (the order is shuffled anyway).
