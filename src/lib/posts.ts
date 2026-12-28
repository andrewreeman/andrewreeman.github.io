// Title, date and URL for a post, with defaults for the fields a new post
// can leave out. Old posts carry all three in their frontmatter.
import { getCollection, type CollectionEntry } from 'astro:content';

type Post = CollectionEntry<'posts'>;

// Entry ids are the file name without .md, such as "2026-12-26-spectral-suite-version-2-3-1".
const DATED_ID = /^(\d{4}-\d{2}-\d{2})-(.+)$/;

/** The id without its date prefix: "spectral-suite-version-2-3-1". */
export function postSlug(post: Post): string {
  return post.id.match(DATED_ID)?.[2] ?? post.id;
}

/** The frontmatter title, else the slug in words: "first-light" -> "First light". */
export function postTitle(post: Post): string {
  if (post.data.title) return post.data.title;
  const words = postSlug(post).replace(/-/g, ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** The frontmatter date, else the date in the file name, at midnight UTC. */
export function postDate(post: Post): Date {
  if (post.data.date) return post.data.date;
  const day = post.id.match(DATED_ID)?.[1];
  if (!day) {
    throw new Error(`Post "${post.id}" needs a date: add one to its frontmatter or start its file name with YYYY-MM-DD-.`);
  }
  return new Date(`${day}T00:00:00Z`);
}

/**
 * The post's path in the build, without a leading slash or extension, as the
 * [...permalink] route's parameter. Old posts keep their Jekyll URL; new ones
 * build posts/<slug>.html, which GitHub Pages also serves without the
 * extension, so "2027-01-05-first-light.md" is at /posts/first-light.
 */
export function postRoute(post: Post): string {
  if (post.data.permalink) return post.data.permalink.replace(/\.html$/, '');
  return `posts/${postSlug(post)}`;
}

/** The URL to link to: /posts/first-light or /piano/2025/09/02/yam-50-49-satie.html. */
export function postUrl(post: Post): string {
  const route = postRoute(post);
  return post.data.permalink ? `/${route}.html` : `/${route}`;
}

export type Section = 'spectral' | 'piano' | 'notes';

export const SECTION_NAMES: Record<Section, string> = {
  spectral: 'Spectral Suite',
  piano: 'Piano',
  notes: 'Notes',
};

/** Which part of the site a post belongs to, from its categories. */
export function postSection(post: Post): Section {
  const categories = post.data.categories ?? [];
  if (categories.includes('piano')) return 'piano';
  if (categories.includes('vst')) return 'spectral';
  return 'notes';
}

/** Posts newest first, optionally only one section's. */
export async function getPosts(section?: Section): Promise<Post[]> {
  const posts = await getCollection('posts');
  return posts
    .filter((post) => !section || postSection(post) === section)
    .sort((a, b) => postDate(b).getTime() - postDate(a).getTime());
}
