// The games on the page, in the order shown. This is the only file to edit.
//   name, emoji, colour (an ESN colour), what: one line on the game,
//   prize: what a volunteer checks before giving the prize (null = no prize); prize, prep, telegram and print sit in the
//   folded "For staff" part of the card,
//   prep: what to bring or set up (optional), telegram: true if the game sends messages to the organisers' chat,
//   links: the pages to open ({ label, url }), print: files in this repo ({ label, path }), opened from GitHub.

export const REPO = 'https://github.com/fri3erg/ESN';
export const COLOURS = ['cyan', 'magenta', 'green', 'orange', 'blue'];

// The usual print set: A4 poster and A4 sheet of QR cards, colour and black & white.
const prints = (folder, base) => [
  { label: 'Poster', path: `${folder}/print/${base}-banner-A4.pdf` },
  { label: 'Poster B&W', path: `${folder}/print/${base}-banner-A4-bw.pdf` },
  { label: 'QR cards', path: `${folder}/print/${base}-qr-cards-A4.pdf` },
  { label: 'QR cards B&W', path: `${folder}/print/${base}-qr-cards-A4-bw.pdf` },
];

export const GAMES = [
  {
    name: 'Side Quest', emoji: '🎯', colour: 'magenta',
    what: 'One random social challenge each: complete it and show the proof.',
    prize: 'They show you the proof (live, photo, video…).',
    links: [{ label: 'Play', url: 'https://esn-side-quest.vercel.app' }],
    print: [...prints('side-quest', 'side-quest'), { label: 'Quests list for staff', path: 'side-quest/print/side-quest-staff-quests.pdf' }],
  },
  {
    name: 'Taboo Night', emoji: '🎭', colour: 'green',
    what: 'Describe the word without the 4 forbidden ones, 2 minutes a round.',
    prize: '5 or more words guessed on the end screen.',
    links: [{ label: 'Play', url: 'https://esn-taboo.vercel.app' }],
    print: prints('taboo', 'taboo'),
  },
  {
    name: 'Tombola', emoji: '🎱', colour: 'orange',
    what: 'Italian bingo: a card on your phone, numbers drawn and shouted by the staff (IT/EN/ES).',
    prize: 'The "Show this to the staff" screen with the time: check the card against "Numbers out" on the draw page.',
    prep: 'One volunteer opens the draw page on their phone.',
    links: [
      { label: 'Play', url: 'https://esn-tombola.vercel.app' },
      { label: 'Draw (staff)', url: 'https://esn-tombola-staff.vercel.app' },
    ],
    print: prints('tombola', 'tombola'),
  },
  {
    name: 'Tandem Passport', emoji: '🛂', colour: 'cyan',
    what: '6 missions to talk to someone new, a sticker for each one.',
    prize: 'A full passport: it enters the prize draw.',
    telegram: true,
    links: [{ label: 'Play', url: 'https://esn-tandem-passport.vercel.app' }],
    print: prints('tandem-passport', 'tandem-passport'),
  },
  {
    name: 'Undercover', emoji: '🕶️', colour: 'blue',
    what: 'A secret target and a mission: make them say a word or do something without noticing.',
    prize: 'Every elimination is a ticket for the prize draw.',
    prep: 'Post-its numbered 1 to 200, one each.',
    telegram: true,
    links: [{ label: 'Play', url: 'https://esn-undercover.vercel.app' }],
    print: prints('undercover', 'undercover'),
  },
  {
    name: 'Il filo invisibile', emoji: '🧶', colour: 'magenta',
    what: 'Find one specific thing in common with three different people (IT/EN).',
    prize: 'The full ball of yarn (3 knots) with the time: just look, nothing to tap.',
    links: [{ label: 'Play', url: 'https://esn-filo-invisibile.vercel.app' }],
    print: prints('filo-invisibile', 'filo-invisibile'),
  },
  {
    name: 'Never Have I Ever', emoji: '🙋', colour: 'green',
    what: 'The same sentence on every phone, a new one every 2 minutes; tap I HAVE and your screen turns green.',
    prize: null,
    links: [{ label: 'Play', url: 'https://esn-never-have-i-ever.vercel.app' }],
    print: prints('never-have-i-ever', 'never-have-i-ever'),
  },
  {
    name: 'Mystery Night', emoji: '🔍', colour: 'blue',
    what: 'Made-up crimes, the volunteers are the suspects: you need other players’ clues to solve a case.',
    prize: 'They show you their verdict card.',
    links: [{ label: 'Play', url: 'https://esn-zdaura-detective-night.vercel.app' }],
    print: [
      { label: 'Poster', path: 'crime-night-2/print/mystery-night-2-poster-A4.pdf' },
      { label: 'Poster B&W', path: 'crime-night-2/print/mystery-night-2-poster-A4-bw.pdf' },
    ],
  },
  {
    name: 'The Gala Awards', emoji: '🏆', colour: 'orange',
    what: 'Oscars-style vote for the gala: one ballot per phone.',
    prize: 'No prize for voting: the winners are announced on stage.',
    prep: 'At the end, count the Telegram ballots with the guide below.',
    telegram: true,
    links: [{ label: 'Play', url: 'https://esn-gala-awards.vercel.app' }],
    print: [...prints('gala-awards', 'gala-awards'), { label: 'How to count the votes', path: 'gala-awards/docs/counting-agent.md' }],
  },
];

// Where a file of this repo opens: PDFs download straight from GitHub, other files open on GitHub's page.
export const fileUrl = path => `${REPO}/${path.endsWith('.pdf') ? 'raw' : 'blob'}/main/${path}`;
