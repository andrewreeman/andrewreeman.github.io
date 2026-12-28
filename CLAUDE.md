# andrewreeman.com

Andrew Reeman's personal site, served at https://www.andrewreeman.com from GitHub
Pages. It is an Astro site; until Dec 2026 it was Jekyll, and every URL the Jekyll
site served must keep working (see "URLs that must not break").

Sections: Spectral Suite (audio plugins), Piano (recordings), Experiments (toys and
interactive explainers), Notes (everything else), About.

## Commands

Node comes from fnm, which switches to the version in `.node-version` (26) on `cd`;
CI reads the same file.

```bash
npm run dev          # http://localhost:4321, live reload (or ./start.sh)
npm run build        # static site into dist/
npm run check        # astro check: types and the content schema
npm run check-urls   # after a build: every legacy URL is still served
```

Astro 7's `dev` and `preview` servers run in the background; stop them with
`npx astro dev stop` / `npx astro preview stop`.

## Layout

- `src/content/posts/*.md`: every post. Schema in `src/content.config.ts`.
- `src/pages/`: Home, `spectralsuite/`, `piano/`, `experiments/`, `notes/`,
  `about/`, `404`, `feed.xml.ts`, and `[...permalink].astro`, which builds every post.
- `src/lib/posts.ts`: a post's title, date, URL and section, with defaults. Pages
  use these helpers, never `post.data.title` or `post.data.date` directly.
- `src/data/plugins.ts`: the Spectral Suite plugins and their demo videos.
- `src/data/experiments.ts`: toys and experiments. Only entries with a `url` are shown.
- `src/layouts/`, `src/components/`, `src/styles/global.css`: design tokens are the
  CSS variables at the top of `global.css`.
- `public/`: served as is. `sql-engine/` (interactive explainers), `experiments/`
  (copies of finished claude-playground experiments, see below), `selin*.html`
  (an old game, frozen as Jekyll's built HTML), `media/` (download zips),
  `spectral_suite_publish.json`, `CNAME`.

## Experiments

The `/experiments/` page lists `src/data/experiments.ts`. To publish another
experiment from the claude-playground repo:

1. Copy its page (and any files it loads) into `public/experiments/<name>/`,
   served at `/experiments/<name>/`. A page with outside dependencies beyond
   Google Fonts, or that needs claude.ai to work, needs changing first.
2. Add `<script src="/experiments/back-link.js" defer></script>` before its
   `</head>`: the bar with a link back to `/experiments/`.
3. Give its entry in `experiments.ts` the `url`, and `withClaude: false` if it
   wasn't made with Claude (the page's subtitle follows).

`npm run dev` doesn't serve a folder's `index.html` from `public/`; try these with
`npm run build` then `npm run preview`.

## Posts

Every frontmatter field is optional. A field that is present is validated, and an
unknown field fails the build (`strictObject`), so add new fields to the schema first.

- File name `YYYY-MM-DD-some-slug.md`. Without `title` the slug becomes the title;
  without `date` the file name's date is used.
- `categories` decide the section: `piano` → Piano, `vst` → Spectral Suite,
  anything else → Notes.
- New posts have no `permalink` and are served at `/posts/<slug>`. Only the posts
  converted from Jekyll carry a `permalink` (their old URL); never change or remove one.
- Piano posts: `series` (Yamaha 50 Classics number, 1–50), `composer`, `recording`
  (the MP3's URL; recordings live in Azure blob storage, not this repo).
- Spectral Suite release posts: `categories: [vst, fft, specrelease]` and
  `version: "X.Y.Z"`. The release list on `/spectralsuite/` is built from these.
- Bodies are HTML or Markdown. Astro publishes future-dated posts straight away
  (Jekyll skipped them), so date a post no later than its deploy.

## Spectral Suite releases

This section is how a release reaches the site; the release skill in the
SpectralSuite repo (`.agents/skills/spectral-suite-release/SKILL.md`, step 7)
follows it.

The plugins' update check fetches `/spectral_suite_publish.json`, served from
`public/spectral_suite_publish.json`; it must stay at that URL. The `/spectralsuite/`
page reads its download button, current version and "New in" notes from the same
file. A release is one PR from a `spectral-suite-X.Y.Z` branch off `master` with:

- `public/spectral_suite_publish.json`, replaced with the output of the SpectralSuite
  repo's `release_tool.py publish-json X.Y.Z`. Keep `release_url` as
  `https://www.andrewreeman.com/spectralsuite` unless told otherwise.
- A post `src/content/posts/YYYY-MM-DD-spectral-suite-version-X-Y-Z.md` in the style
  of the previous `spectral-suite-version-*` post: frontmatter `title`, `date`,
  `categories: [vst, fft, specrelease]` and `version: "X.Y.Z"` (no `permalink`; it is
  served at `/posts/spectral-suite-version-X-Y-Z`), then a short summary of the
  changes, the macOS "Open Anyway" note, and a "Windows, Mac and Linux downloads
  here" link to the GitHub release.

The PR checks validate the JSON (`code` increases, the `vX.Y.Z` GitHub release
exists and matches) and build the site. After merging, wait for the
`Deploy site to Pages` run, then confirm:

```bash
curl -sS https://www.andrewreeman.com/spectral_suite_publish.json   # new version and code
curl -sS https://www.andrewreeman.com/spectralsuite/ | grep "Download vX.Y.Z"
```

## URLs that must not break

`scripts/legacy-urls.txt` lists every file the last Jekyll build served.
`npm run check-urls` fails if the build stops serving any of them, except those in
`scripts/legacy-urls-dropped.txt` (each with a reason). `build.format: 'preserve'` in
`astro.config.mjs` is what keeps `.html` post URLs; don't change it. The RSS feed
keeps old posts' `http://andrewreeman.com/...` item ids so readers don't re-show them.

## Checks and deploy

- PR checks (`.github/workflows/pr-checks.yml`): the update-check JSON
  (`.github/scripts/check_publish_json.py`: types, `code` increases, a matching
  GitHub release exists) and `npm ci`, `check`, `build`, `check-urls`.
- Merging to `master` deploys (`.github/workflows/deploy.yml`), which runs the URL
  check again before uploading `dist/`.
- Branch from `master` and open a PR; don't push to `master` unless asked.
