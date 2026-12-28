// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.andrewreeman.com',
  build: {
    // Keep Jekyll's URL shapes: src/pages/about/index.astro builds about/index.html,
    // and src/pages/notes.astro builds notes.html, never notes/index.html.
    format: 'preserve',
  },
});
