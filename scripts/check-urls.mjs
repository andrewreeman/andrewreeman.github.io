// Fails if the Astro build stops serving a URL the Jekyll site served.
//
// scripts/legacy-urls.txt lists every file in the last Jekyll build (_site/),
// one path per line. scripts/legacy-urls-dropped.txt lists the ones we stop
// serving on purpose. Everything else must still be served from dist/.
//
// Usage: npm run build && npm run check-urls

import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const dist = join(root, "dist");

function readList(file) {
  return readFileSync(join(root, "scripts", file), "utf8")
    .split("\n")
    .map((line) => line.replace(/#.*/, "").trim())
    .filter(Boolean);
}

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [relative(dist, path)];
  });
}

/**
 * Whether GitHub Pages would still answer the old URL for `legacyPath`
 * from the files in the new build.
 *
 * @param {string} legacyPath A file path from the Jekyll build, such as
 *   "piano/2025/09/02/yam-50-49-satie.html" or "about/index.html".
 * @param {Set<string>} built Every file path in dist/, in the same form.
 * @returns {boolean}
 */
function isServed(legacyPath, built) {
  return built.has(legacyPath);
}

const legacy = readList("legacy-urls.txt");
const dropped = new Set(readList("legacy-urls-dropped.txt"));
const built = new Set(walk(dist));

const unknownDrops = [...dropped].filter((path) => !legacy.includes(path));
const missing = legacy.filter(
  (path) => !dropped.has(path) && !isServed(path, built),
);

for (const path of unknownDrops)
  console.warn(
    `legacy-urls-dropped.txt names a path Jekyll never served: ${path}`,
  );
for (const path of missing) console.error(`missing: /${path}`);

const kept = legacy.length - dropped.size;
console.log(
  `${kept - missing.length} of ${kept} legacy URLs served (${dropped.size} dropped on purpose).`,
);
process.exit(missing.length ? 1 : 0);
