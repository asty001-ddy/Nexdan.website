// Founder pages are indexable only once the person's bio exists (QA v2 M7). Until then they are
// noindex, out of the sitemap (astro.config.mjs filter) and out of llms.txt / llms-full.txt.
import { people } from '../i18n/people';
import { routes } from '../i18n/routes';
import type { PersonProfile } from '../i18n/types';

export const founderIndexable = (p: PersonProfile) =>
  !!(p.shortBio || p.bio?.ar?.length || p.bio?.en?.length);

/** Paths (both languages) of founder pages that are still thin, e.g. '/about/dr-wisam/'. */
export const thinFounderPaths = (): string[] =>
  people.filter((p) => p.route && !founderIndexable(p)).flatMap((p) => [routes[p.route!].ar, routes[p.route!].en]);
