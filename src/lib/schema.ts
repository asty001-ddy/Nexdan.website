// JSON-LD node helpers. Nodes are merged into Base's @graph (Organization, WebSite, WebPage).
// Every node uses stable @ids: https://nexdan.sa/#organization, /#website, <page>#webpage,
// <page>#service, <page>#article, <page>#faq, <page>#breadcrumb. Nothing here is a rating,
// review or award: NEXDAN has none (BRIEF claim rules).
import { routes, type RouteKey } from '../i18n/routes';
import { siteUrl } from '../i18n/site';
import type { Lang } from '../i18n/types';

export const abs = (p: string) => new URL(p, siteUrl).href;
export const orgRef = { '@id': abs('/#organization') };
export const websiteRef = { '@id': abs('/#website') };
/** BCP 47 code used in hreflang, the sitemap and schema inLanguage. */
export const langTag = (lang: Lang) => (lang === 'ar' ? 'ar-SA' : 'en');
export const pageUrl = (lang: Lang, key: RouteKey) => abs(routes[key][lang]);
const saudi = { '@type': 'Country', name: 'Saudi Arabia', alternateName: 'المملكة العربية السعودية' };

const audiences = {
  health: { ar: 'مقدمو الخدمات الصحية في المملكة: العيادات والمجمعات الطبية والمستشفيات', en: 'Healthcare providers in Saudi Arabia: clinics, medical complexes and hospitals' },
  business: { ar: 'المنشآت في المملكة العربية السعودية', en: 'Organisations in Saudi Arabia' },
};

/** A product or service offered by NEXDAN. */
export const serviceLd = (lang: Lang, key: RouteKey, name: string, description: string, serviceType: string, idSuffix = 'service') => ({
  '@type': 'Service',
  '@id': pageUrl(lang, key) + '#' + idSuffix,
  name,
  serviceType,
  description,
  provider: orgRef,
  brand: orgRef,
  areaServed: saudi,
  audience: { '@type': 'BusinessAudience', audienceType: audiences[key === 'solutions' ? 'business' : 'health'][lang] },
  availableLanguage: ['ar', 'en'],
  url: pageUrl(lang, key),
  mainEntityOfPage: { '@id': pageUrl(lang, key) + '#webpage' },
});

/** Several offers on one page (business solutions): a Service with an OfferCatalog of the visible items. */
export const catalogLd = (lang: Lang, key: RouteKey, name: string, description: string, serviceType: string, items: { title: string; text: string }[]) => ({
  ...serviceLd(lang, key, name, description, serviceType),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name,
    itemListElement: items.map((it) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: it.title, description: it.text, provider: orgRef, areaServed: saudi },
    })),
  },
});

/** A hub page that lists other pages (AI agents hub, guides index). */
export const itemListLd = (lang: Lang, key: RouteKey, name: string, items: { name: string; to: RouteKey; description?: string; type?: string }[]) => ({
  '@type': 'ItemList',
  '@id': pageUrl(lang, key) + '#list',
  name,
  numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': it.type ?? 'WebPage',
      name: it.name,
      url: pageUrl(lang, it.to),
      ...(it.description ? { description: it.description } : {}),
      ...(it.type === 'Service' ? { provider: orgRef } : {}),
    },
  })),
});

/** The pillar guide. Author is NEXDAN itself (the visible byline is "The NEXDAN team"). */
export const articleLd = (
  lang: Lang, key: RouteKey, headline: string, description: string, published: string, modified: string,
  opts: { image?: string; citations?: { label: string; url: string }[]; about?: string[] } = {},
) => ({
  '@type': 'Article',
  '@id': pageUrl(lang, key) + '#article',
  headline,
  description,
  datePublished: published,
  dateModified: modified,
  inLanguage: langTag(lang),
  // The visible byline is the NEXDAN team; name it here too so parsers that do not follow @id get it.
  author: { '@type': 'Organization', '@id': orgRef['@id'], name: 'NEXDAN', url: abs('/') },
  publisher: orgRef,
  ...(opts.image ? { image: abs(opts.image) } : {}),
  ...(opts.about ? { about: opts.about.map((name) => ({ '@type': 'Thing', name })) } : {}),
  ...(opts.citations ? { citation: opts.citations.map((c) => ({ '@type': 'CreativeWork', name: c.label, url: c.url })) } : {}),
  mainEntityOfPage: { '@id': pageUrl(lang, key) + '#webpage' },
  isPartOf: websiteRef,
});

/** FAQPage for a visible FAQ only (Google no longer shows FAQ rich results; other engines still parse it). */
export const faqLd = (lang: Lang, key: RouteKey, items: readonly { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  '@id': pageUrl(lang, key) + '#faq',
  url: pageUrl(lang, key),
  inLanguage: langTag(lang),
  isPartOf: websiteRef,
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
});

/** People shown on the About page (names and roles exactly as displayed; no invented credentials). */
export const personLd = (lang: Lang, key: RouteKey, people: { name: string; role: string }[]) =>
  people.map((p, i) => ({
    '@type': 'Person',
    // One @id per person in both languages (the Arabic About URL is the identifier).
    '@id': pageUrl('ar', key) + '#person-' + (i + 1),
    name: p.name,
    jobTitle: p.role,
    worksFor: orgRef,
  }));
