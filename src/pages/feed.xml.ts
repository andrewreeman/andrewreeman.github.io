// /feed.xml: the ten newest posts, at the same URL the Jekyll feed used.
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postDate, postSection, postTitle, postUrl, SECTION_NAMES } from '../lib/posts';

// The Jekyll feed's item ids were http://andrewreeman.com + the post's path.
// Old posts keep that exact id, so feed readers don't show them as new again.
const OLD_SITE = 'http://andrewreeman.com';

export async function GET(context: APIContext) {
  const posts = (await getPosts()).slice(0, 10);
  return rss({
    title: 'Andrew Reeman',
    description: 'Spectral Suite releases, piano recordings, and small experiments made for fun.',
    site: context.site!,
    items: posts.map((post) => {
      const path = postUrl(post);
      const link = new URL(path, context.site).href;
      return {
        title: postTitle(post),
        pubDate: postDate(post),
        link,
        categories: [SECTION_NAMES[postSection(post)]],
        customData: `<guid isPermaLink="${post.data.permalink ? 'true' : 'false'}">${post.data.permalink ? OLD_SITE + path : link}</guid>`,
      };
    }),
  });
}
