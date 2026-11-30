// JSON-LD node helpers. Nodes are merged into Base's @graph (Organization, WebSite, WebPage).
import { routes, type RouteKey } from '../i18n/routes';
import { siteUrl } from '../i18n/site';
import type { Lang } from '../i18n/types';
const abs = (p: string) => new URL(p, siteUrl).href;
const org = { '@id': abs('/#organization') };

/** A product or service offered by NEXDAN. */
export const serviceLd = (lang: Lang, key: RouteKey, name: string, description: string, serviceType: string) => ({
  '@type': 'Service',
  '@id': abs(routes[key][lang]) + '#service',
  name,
  serviceType,
  description,
  provider: org,
  areaServed: { '@type': 'Country', name: 'Saudi Arabia' },
  availableLanguage: ['ar', 'en'],
  url: abs(routes[key][lang]),
  inLanguage: lang,
});

/** The pillar guide. */
export const articleLd = (lang: Lang, key: RouteKey, headline: string, description: string, published: string, modified: string, author: string) => ({
  '@type': 'Article',
  '@id': abs(routes[key][lang]) + '#article',
  headline,
  description,
  datePublished: published,
  dateModified: modified,
  inLanguage: lang,
  author: { '@type': 'Organization', name: author, url: abs('/') },
  publisher: org,
  mainEntityOfPage: { '@id': abs(routes[key][lang]) + '#webpage' },
  isPartOf: { '@id': abs('/#website') },
});
