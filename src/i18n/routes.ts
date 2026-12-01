// One table of every page and its Arabic and English path. The header, footer, canonical
// and hreflang tags all read from here, so a page is renamed in one place.
import type { Lang } from './types';

export const routes = {
  home: { ar: '/', en: '/en/' },
  claims: { ar: '/claims/', en: '/en/claims/' },
  agents: { ar: '/ai-agents/', en: '/en/ai-agents/' },
  receptionist: { ar: '/ai-agents/receptionist/', en: '/en/ai-agents/receptionist/' },
  documentation: { ar: '/ai-agents/documentation/', en: '/en/ai-agents/documentation/' },
  followUp: { ar: '/ai-agents/patient-follow-up/', en: '/en/ai-agents/patient-follow-up/' },
  solutions: { ar: '/solutions/', en: '/en/solutions/' },
  saudiAi: { ar: '/saudi-ai/', en: '/en/saudi-ai/' },
  trust: { ar: '/trust/', en: '/en/trust/' },
  about: { ar: '/about/', en: '/en/about/' },
  contact: { ar: '/contact/', en: '/en/contact/' },
  thanks: { ar: '/contact/thanks/', en: '/en/contact/thanks/' },
  guides: { ar: '/guides/', en: '/en/guides/' },
  guideRejections: { ar: '/guides/nphies-claim-rejections/', en: '/en/guides/nphies-claim-rejections/' },
  privacy: { ar: '/privacy/', en: '/en/privacy/' },
  // v2: solution pages
  software: { ar: '/solutions/software/', en: '/en/solutions/software/' },
  it: { ar: '/solutions/it/', en: '/en/solutions/it/' },
  iot: { ar: '/solutions/iot/', en: '/en/solutions/iot/' },
  // v2: founder pages. Slugs live here and in people.ts (`slug`); change both together when real names arrive.
  founderWisam: { ar: '/about/dr-wisam/', en: '/en/about/dr-wisam/' },
  founderAbdulRahman: { ar: '/about/dr-abdul-rahman/', en: '/en/about/dr-abdul-rahman/' },
  founderAstafa: { ar: '/about/astafa-ali/', en: '/en/about/astafa-ali/' },
} as const;

export type RouteKey = keyof typeof routes;

/** The path of a page in one language, e.g. href('en', 'claims') -> '/en/claims/'. */
export const href = (lang: Lang, key: RouteKey) => routes[key][lang];
