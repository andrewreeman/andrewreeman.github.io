import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every post: the 68 converted from the Jekyll site in Dec 2026 (see git history),
// plus new ones. Every field is optional: src/lib/posts.ts gives a post with
// no title, date or permalink its defaults. A field that is present must be
// well formed, and an unknown field (a typo such as `composr:`) fails the build.
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.strictObject({
    title: z.string().min(1).optional(),
    date: z.coerce.date().optional(),
    categories: z.array(z.string()).optional(),
    // The post's URL on the Jekyll site: no leading slash, ends in .html.
    permalink: z.string().regex(/^[^/].*\.html$/).optional(),

    // Piano posts
    series: z.number().int().min(1).max(50).optional(), // Yamaha 50 Classics number
    composer: z.string().min(1).optional(),
    recording: z.url().optional(),

    // Spectral Suite release posts
    version: z.string().regex(/^\d+\.\d+\.\d+$/).optional(),
  }),
});

export const collections = { posts };
