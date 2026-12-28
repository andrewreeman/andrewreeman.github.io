// Toys and experiments. An entry with no url isn't shown on the site.
// The /experiments/<name>/ pages are copies, in public/experiments/, of
// finished experiments from the claude-playground repo. Each copied page
// loads /experiments/back-link.js (add it before </head>) for a link back here.

export type Kind = 'Explainer' | 'Sound' | 'Simulation' | 'Puzzle' | 'Story';

export interface Experiment {
  name: string;
  kind: Kind;
  description: string;
  url?: string;
  /** Set to false for one made without Claude; the page's subtitle follows. */
  withClaude?: boolean;
  parts?: { name: string; url: string }[];
}

export const experiments: Experiment[] = [
  {
    name: 'SQL Server storage engine',
    kind: 'Explainer',
    description: 'Interactive pages about B+ tree indexes on disk: pages, key lookups, the lock manager and a game where you execute statements by hand.',
    url: '/sql-engine/',
    parts: [
      { name: 'Inside an 8 KB page', url: '/sql-engine/inside-an-8kb-page.html' },
      { name: 'Key lookup walkthrough', url: '/sql-engine/key-lookup-walkthrough.html' },
      { name: 'Lock manager walkthrough', url: '/sql-engine/lock-walkthrough.html' },
      { name: 'Storage engine drill', url: '/sql-engine/storage-engine-drill.html' },
      { name: 'Page runner', url: '/sql-engine/page-runner.html' },
    ],
  },
  { name: 'Automaton music box', kind: 'Sound', description: 'A music box whose paper roll is punched by a cellular automaton.', url: '/experiments/automaton-music-box/' },
  { name: 'String garden', kind: 'Sound', description: 'Twelve plucked strings grow out of the soil at dusk, and the wind plays them.', url: '/experiments/string-garden/' },
  { name: 'Comma lattice', kind: 'Sound', description: 'A just-intonation lattice: step by pure fifths and thirds and hear them.', url: '/experiments/comma-lattice/' },
  { name: "Euclid's drum machine", kind: 'Sound', description: 'A percussion track where every part is a Euclidean rhythm.', url: '/experiments/euclid-drums/' },
  { name: 'Slime mould', kind: 'Simulation', description: 'Drop oat flakes in a petri dish and watch the mould link them up.', url: '/experiments/slime-mould/' },
  { name: 'Frost', kind: 'Simulation', description: 'Click a dark window pane to seed ice crystals and watch them grow.', url: '/experiments/frost/' },
  { name: 'Gray–Scott atlas', kind: 'Simulation', description: 'A map of the patterns a reaction–diffusion system can make.', url: '/experiments/gray-scott-atlas/' },
  { name: 'Honeycomb proofs', kind: 'Puzzle', description: 'Light the right hexagons and a snowflake appears.', url: '/experiments/honeycomb-proofs/' },
  { name: 'Backbiters', kind: 'Puzzle', description: 'A new genre of logic puzzle, with a set of easy ones to start.', url: '/experiments/backbiters/' },
  { name: 'Marginalia', kind: 'Story', description: 'A short story told only in notes written in the margins of a library book.', url: '/experiments/marginalia/' },
  { name: 'The bothy book', kind: 'Story', description: 'A year of guestbook entries from a Highland bothy, written by a relay of Claude agents.', url: '/experiments/bothy-book/' },
];

/** The experiments that can be shown: those with a public URL. */
export const publicExperiments = experiments.filter((e) => e.url);

/** True when every shown experiment was made with Claude. */
export const allWithClaude = publicExperiments.every((e) => e.withClaude !== false);
