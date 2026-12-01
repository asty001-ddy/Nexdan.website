import { href, type RouteKey } from '../i18n/routes';
import type { Cta, Interest, Lang } from '../i18n/types';

/** The contact page with the form's interest pre-selected (and optional extra query values). */
export const contactHref = (lang: Lang, interest?: Interest, hash?: string) =>
  href(lang, 'contact') + (interest ? `?interest=${interest}` : '') + (hash ? `#${hash}` : '');

/** Resolve a copy CTA ({ to, hash, interest }) to a path in the given language. */
export const ctaHref = (lang: Lang, c: Cta) =>
  c.to === 'contact' ? contactHref(lang, c.interest, c.hash) : href(lang, c.to) + (c.hash ? `#${c.hash}` : '');

/** Which form choice a page's generic "Request a demo" link should pre-select (header CTA). */
export const pageInterest: Partial<Record<RouteKey, Interest>> = {
  claims: 'claims-review',
  guideRejections: 'claims-review',
  receptionist: 'receptionist',
  documentation: 'documentation',
  followUp: 'follow-up',
  solutions: 'solutions',
  software: 'solutions',
  it: 'solutions',
  iot: 'solutions',
};
