import { href } from '../i18n/routes';
import type { Cta, Lang } from '../i18n/types';
/** Resolve a copy CTA ({ to, hash }) to a path in the given language. */
export const ctaHref = (lang: Lang, c: Cta) => href(lang, c.to) + (c.hash ? `#${c.hash}` : '');
