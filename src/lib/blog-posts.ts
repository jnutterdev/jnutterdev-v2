import { getCollection, type CollectionEntry } from 'astro:content';

/** Every blog post, except that drafts only appear in local dev. */
export async function getVisiblePosts(): Promise<CollectionEntry<'blog'>[]> {
  return getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
}
