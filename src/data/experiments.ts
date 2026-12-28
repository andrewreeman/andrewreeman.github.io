// Toys and experiments. An entry with no url isn't shown on the site yet:
// most of the claude-playground ones are private claude.ai artifacts. Give
// one a url once it is public (or copied into public/experiments/<name>/).

export type Kind = 'Explainer' | 'Sound' | 'Simulation' | 'Puzzle' | 'Story';

export interface Experiment {
  name: string;
  kind: Kind;
  description: string;
  url?: string;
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
  { name: 'Automaton music box', kind: 'Sound', description: 'A music box whose paper roll is punched by a cellular automaton.' },
  { name: 'String garden', kind: 'Sound', description: 'Twelve plucked strings grow out of the soil at dusk, and the wind plays them.' },
  { name: 'Comma lattice', kind: 'Sound', description: 'A just-intonation lattice: step by pure fifths and thirds and hear them.' },
  { name: "Euclid's drum machine", kind: 'Sound', description: 'A percussion track where every part is a Euclidean rhythm.' },
  { name: 'Slime mould', kind: 'Simulation', description: 'Drop oat flakes in a petri dish and watch the mould link them up.' },
  { name: 'Frost', kind: 'Simulation', description: 'Click a dark window pane to seed ice crystals and watch them grow.' },
  { name: 'Gray–Scott atlas', kind: 'Simulation', description: 'A map of the patterns a reaction–diffusion system can make.' },
  { name: 'Honeycomb proofs', kind: 'Puzzle', description: 'Light the right hexagons and a snowflake appears.' },
  { name: 'Backbiters', kind: 'Puzzle', description: 'A new genre of logic puzzle, with a set of easy ones to start.' },
  { name: 'Marginalia', kind: 'Story', description: 'A short story told only in notes written in the margins of a library book.' },
];

/** The experiments that can be shown: those with a public URL. */
export const publicExperiments = experiments.filter((e) => e.url);
