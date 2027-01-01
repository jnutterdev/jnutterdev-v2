import { getCollection, type CollectionEntry } from 'astro:content';

/** Every project, except that drafts only appear in local dev. */
export async function getVisibleProjects(): Promise<CollectionEntry<'projects'>[]> {
  return getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
}
