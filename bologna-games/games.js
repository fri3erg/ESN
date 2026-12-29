// The games on the staff page, in the order shown. This is the only file to edit.
//   name, emoji, colour (an ESN colour), what: one line on the game,
//   prize: what a volunteer checks before giving the prize (null = no prize),
//   prep: what to bring or set up (optional), telegram: true if the game sends messages to the organisers' chat,
//   links: the pages to open ({ label, url }), print: files in this repo ({ label, path }), opened from GitHub.

export const REPO = 'https://github.com/fri3erg/ESN';
export const COLOURS = ['cyan', 'magenta', 'green', 'orange', 'blue'];

// The usual print set: A4 poster and A4 sheet of QR cards, colour and black & white.
const prints = (folder, base) => [
  { label: 'Poster', path: `${folder}/print/${base}-banner-A4.pdf` },
  { label: 'Poster B/N', path: `${folder}/print/${base}-banner-A4-bw.pdf` },
  { label: 'Cartoncini QR', path: `${folder}/print/${base}-qr-cards-A4.pdf` },
  { label: 'QR B/N', path: `${folder}/print/${base}-qr-cards-A4-bw.pdf` },
];

export const GAMES = [
  {
    name: 'Side Quest', emoji: '🎯', colour: 'magenta',
    what: 'Una sfida sociale a caso per persona.',
    prize: 'Mostra la prova della sfida (dal vivo, foto, video…) a un volontario.',
    links: [{ label: 'Apri', url: 'https://esn-side-quest.vercel.app' }],
    print: [...prints('side-quest', 'side-quest'), { label: 'Sfide per lo staff', path: 'side-quest/print/side-quest-staff-quests.pdf' }],
  },
  {
    name: 'Taboo Night', emoji: '🎭', colour: 'green',
    what: 'Descrivi la parola senza dire le 4 vietate: 2 minuti a turno.',
    prize: '5 o più parole indovinate sullo schermo finale.',
    links: [{ label: 'Apri', url: 'https://esn-taboo.vercel.app' }],
    print: prints('taboo', 'taboo'),
  },
  {
    name: 'Tombola', emoji: '🎱', colour: 'orange',
    what: 'Cartella sul telefono dei giocatori, numeri estratti e urlati dallo staff (IT/EN/ES).',
    prize: 'Schermata «Mostrala allo staff» con l’ora: confronta la cartella con «Numeri usciti» nella pagina estrazione.',
    prep: 'Un volontario apre la pagina Estrazione sul suo telefono.',
    links: [
      { label: 'Giocatori', url: 'https://esn-tombola.vercel.app' },
      { label: 'Estrazione', url: 'https://esn-tombola-staff.vercel.app' },
    ],
    print: prints('tombola', 'tombola'),
  },
  {
    name: 'Tandem Passport', emoji: '🛂', colour: 'cyan',
    what: '6 missioni per parlare con qualcuno di nuovo, un adesivo per ognuna.',
    prize: 'Passaporto completo: mostralo a un volontario, entra nell’estrazione dei premi.',
    telegram: true,
    links: [{ label: 'Apri', url: 'https://esn-tandem-passport.vercel.app' }],
    print: prints('tandem-passport', 'tandem-passport'),
  },
  {
    name: 'Undercover', emoji: '🕶️', colour: 'blue',
    what: 'Bersaglio segreto (un numero) e una missione: fagli dire una parola o fare un’azione.',
    prize: 'Ogni eliminazione è un biglietto per l’estrazione dei premi.',
    prep: 'Post-it numerati da 1 a 200, uno a testa.',
    telegram: true,
    links: [{ label: 'Apri', url: 'https://esn-undercover.vercel.app' }],
    print: prints('undercover', 'undercover'),
  },
  {
    name: 'Il filo invisibile', emoji: '🧶', colour: 'magenta',
    what: 'Trova una cosa specifica in comune con tre persone diverse (IT/EN).',
    prize: 'Gomitolo completo (3 nodi) con l’ora: basta guardarlo, niente da toccare.',
    links: [{ label: 'Apri', url: 'https://esn-filo-invisibile.vercel.app' }],
    print: prints('filo-invisibile', 'filo-invisibile'),
  },
  {
    name: 'Never Have I Ever', emoji: '🙋', colour: 'green',
    what: 'La stessa frase su tutti i telefoni, nuova ogni 2 minuti; chi l’ha fatto tocca I HAVE e lo schermo diventa verde.',
    prize: null,
    links: [{ label: 'Apri', url: 'https://esn-never-have-i-ever.vercel.app' }],
    print: prints('never-have-i-ever', 'never-have-i-ever'),
  },
  {
    name: 'Mystery Night', emoji: '🔍', colour: 'blue',
    what: 'Crimini inventati, i sospettati sono i volontari: per risolvere un caso servono gli indizi degli altri.',
    prize: 'Il giocatore mostra la scheda con il verdetto a un volontario.',
    links: [{ label: 'Apri', url: 'https://esn-zdaura-detective-night.vercel.app' }],
    print: [
      { label: 'Poster', path: 'crime-night-2/print/mystery-night-2-poster-A4.pdf' },
      { label: 'Poster B/N', path: 'crime-night-2/print/mystery-night-2-poster-A4-bw.pdf' },
    ],
  },
  {
    name: 'The Gala Awards', emoji: '🏆', colour: 'orange',
    what: 'Voto stile Oscar: nome e cognome per ogni premio, una scheda per telefono.',
    prize: 'Nessun premio per chi vota: i vincitori si annunciano sul palco.',
    prep: 'Alla fine le schede su Telegram si contano con la guida qui sotto.',
    telegram: true,
    links: [{ label: 'Apri', url: 'https://esn-gala-awards.vercel.app' }],
    print: [...prints('gala-awards', 'gala-awards'), { label: 'Come contare i voti', path: 'gala-awards/docs/counting-agent.md' }],
  },
];

// Where a file of this repo opens: PDFs download straight from GitHub, other files open on GitHub's page.
export const fileUrl = path => `${REPO}/${path.endsWith('.pdf') ? 'raw' : 'blob'}/main/${path}`;
