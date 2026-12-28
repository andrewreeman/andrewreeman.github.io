// One-off: converts Jekyll's _posts/*.md into Astro content entries in
// src/content/posts/, keeping each post's body as it is.
//
// The frontmatter gains:
// - permalink: the post's URL path in the Jekyll build, read from
//   scripts/legacy-urls.txt. Not rebuilt from the date, because Jekyll takes
//   the URL date from the frontmatter date, and for two posts that differs
//   from the date in the file name.
// - series, composer, recording: for piano posts, from the file name and
//   the <audio> source.
// - version: for Spectral Suite release posts, from the title or file name.
//
// Usage: node scripts/convert-posts.mjs

import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const from = join(root, '_posts');
const to = join(root, 'src', 'content', 'posts');
const legacy = readFileSync(join(root, 'scripts', 'legacy-urls.txt'), 'utf8').split('\n').filter(Boolean);

const COMPOSERS = {
  pach: 'Pachelbel', bach: 'Bach', beethoven: 'Beethoven', schubert: 'Schubert', chopin: 'Chopin',
  liszt: 'Liszt', elgar: 'Elgar', dvorak: 'Dvořák', faure: 'Fauré', debussy: 'Debussy', holst: 'Holst',
  mozart: 'Mozart', mendelssohn: 'Mendelssohn', schumann: 'Schumann', tchai: 'Tchaikovsky',
  grieg: 'Grieg', albeniz: 'Albéniz', joplin: 'Joplin', satie: 'Satie',
};

function parse(text) {
  // One post has Windows line endings.
  const match = text.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error('no frontmatter');
  const data = {};
  for (const line of match[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) data[kv[1]] = kv[2].trim();
  }
  return { data, body: match[2] };
}

// "2024-02-14 19:06 +0100" or "2016-04-27 21:46:14 +0100" -> ISO 8601
function isoDate(value) {
  const m = value.match(/^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2})(:\d{2})? ([+-]\d{2})(\d{2})$/);
  if (!m) throw new Error(`unexpected date: ${value}`);
  return `${m[1]}T${m[2]}${m[3] ?? ':00'}${m[4]}:${m[5]}`;
}

const yamlString = (s) => JSON.stringify(s);

mkdirSync(to, { recursive: true });
const files = readdirSync(from).filter((f) => f.endsWith('.md'));
const report = [];

for (const file of files) {
  const { data, body } = parse(readFileSync(join(from, file), 'utf8'));
  const slug = file.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, '');
  const urls = legacy.filter((p) => p.endsWith(`/${slug}.html`));
  if (urls.length !== 1) throw new Error(`${file}: ${urls.length} legacy URLs match`);

  const categories = data.categories.split(/\s+/);
  const out = [
    `title: ${yamlString(data.title)}`,
    `date: ${isoDate(data.date)}`,
    `categories: [${categories.join(', ')}]`,
    `permalink: ${urls[0]}`,
  ];

  if (categories.includes('piano')) {
    const yam = slug.match(/^yam-50-(\d+)-([a-z]+)$/);
    if (yam) out.push(`series: ${Number(yam[1])}`);
    const composer = yam ? COMPOSERS[yam[2]] : /rach/.test(slug) ? 'Rachmaninoff' : undefined;
    if (composer) out.push(`composer: ${yamlString(composer)}`);
    const recording = body.match(/<source src="([^"]+)"/)?.[1];
    if (recording) out.push(`recording: ${recording}`);
    report.push(`${slug}: series=${yam?.[1] ?? '-'} composer=${composer ?? '-'} recording=${recording ? 'yes' : 'NO'}`);
  }

  if (categories.includes('specrelease')) {
    const version = data.title.match(/(\d+\.\d+\.\d+)/)?.[1] ?? slug.match(/(\d+)-(\d+)-(\d+)$/)?.slice(1).join('.');
    if (version) out.push(`version: ${yamlString(version)}`);
    report.push(`${slug}: version=${version ?? 'NONE'}`);
  }

  writeFileSync(join(to, file), `---\n${out.join('\n')}\n---\n${body}`);
}

console.log(report.join('\n'));
console.log(`Converted ${files.length} posts into src/content/posts/.`);
