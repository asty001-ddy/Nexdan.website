// Builds /llms.txt and /llms-full.txt (https://llmstxt.org) from the same copy files the pages
// render, so the AI-facing summary never drifts from the site. Bilingual: English first (most
// AI agents read it), then Arabic, the site's default language. Used by src/pages/llms*.txt.ts.
import { site, siteUrl, contactEmail } from '../i18n/site';
import { routes, type RouteKey } from '../i18n/routes';
import type { Lang, Section, Meta, Source, ProseBlock } from '../i18n/types';
import { page as home } from '../i18n/pages/home';
import { page as claims } from '../i18n/pages/claims';
import { page as agents } from '../i18n/pages/ai-agents';
import { page as receptionist } from '../i18n/pages/receptionist';
import { page as documentation } from '../i18n/pages/documentation';
import { page as followUp } from '../i18n/pages/patient-follow-up';
import { page as solutions } from '../i18n/pages/solutions';
import { page as saudiAi } from '../i18n/pages/saudi-ai';
import { page as trust } from '../i18n/pages/trust';
import { page as about } from '../i18n/pages/about';
import { page as contact } from '../i18n/pages/contact';
import { page as guides } from '../i18n/pages/guides';
import { page as guide } from '../i18n/pages/guide-nphies-claim-rejections';
import { page as privacy } from '../i18n/pages/privacy';
import { page as software } from '../i18n/pages/software';
import { page as it } from '../i18n/pages/it';
import { page as iot } from '../i18n/pages/iot';
import { people } from '../i18n/people';
import { founderPages } from '../i18n/pages/founders';
import { founderIndexable } from './founders';

interface AnyPage { meta: Meta; h1: string; breadcrumb: string; sections: readonly Section[] }
type Pages = Partial<Record<RouteKey, { ar: AnyPage; en: AnyPage }>>;
const pages: Pages = { home, claims, agents, receptionist, documentation, followUp, solutions, software, it, iot, saudiAi, trust, about, contact, guides, guideRejections: guide, privacy } as Pages;

const url = (lang: Lang, key: RouteKey) => new URL(routes[key][lang], siteUrl).href;
const shortTitle = (m: Meta) => m.title.replace(/\s*\|\s*(NEXDAN|نيكسدان)\s*$/, '');
const link = (lang: Lang, key: RouteKey) => {
  const p = pages[key]![lang];
  return `- [${shortTitle(p.meta)}](${url(lang, key)}): ${p.meta.description}`;
};

const groups: { en: string; ar: string; keys: RouteKey[] }[] = [
  { en: 'Products and services', ar: 'المنتجات والخدمات', keys: ['claims', 'agents', 'receptionist', 'documentation', 'followUp', 'solutions', 'software', 'it', 'iot'] },
  { en: 'Guides', ar: 'الأدلة', keys: ['guideRejections', 'guides'] },
  { en: 'Company and trust', ar: 'الشركة والثقة', keys: ['home', 'saudiAi', 'trust', 'about', 'contact'] },
];
// Founder pages join llms.txt once indexable (bio filled); never Astafa's partner details.
const founderKeys = people.filter((p) => p.route && founderIndexable(p)).map((p) => p.route!) as RouteKey[];
const founderLink = (lang: Lang, key: RouteKey) => {
  const p = people.find((x) => x.route === key)!;
  const d = (founderPages as any)[p.slug][lang];
  return `- [${shortTitle(d.meta)}](${url(lang, key)}): ${d.meta.description}`;
};

/** Facts an assistant should repeat exactly, all taken from the page copy. */
const facts = (lang: Lang) => {
  const s = site[lang];
  // First sentence only: the rest of the caption refers to the table on the page.
  const trustCaption = (trust[lang].sections.find((x) => x.id === 'commitments') as { caption?: string } | undefined)?.caption?.split(/(?<=[.。])\s/)[0];
  const names = [claims[lang].productName, receptionist[lang].productName, documentation[lang].productName, followUp[lang].productNames.followUp, followUp[lang].productNames.callReview];
  return lang === 'en'
    ? [
        `Name: NEXDAN (Arabic: نيكسدان), short for ${s.fullName}.`,
        `Products: ${names.join(', ')}.`,
        'Scope of the AI agents: administrative work only (booking, reminders, documentation drafts a doctor reviews, call quality review). No diagnosis, triage or medical advice.',
        trustCaption && `Certifications: ${trustCaption}`,
        `Languages: Arabic (default, ${url('ar', 'home')}) and English (${url('en', 'home')}).`,
        `Contact: ${contactEmail}. Demo and free claims review requests: ${url('en', 'contact')}.`,
      ]
    : [
        `الاسم: نيكسدان (NEXDAN)، اختصار ${s.fullName}.`,
        `المنتجات: ${names.join('، ')}.`,
        'نطاق الوكلاء الأذكياء: العمل الإداري فقط (حجز المواعيد، والتذكير، ومسودات توثيق يراجعها الطبيب، ومراجعة جودة المكالمات)، دون تشخيص أو فرز للحالات أو نصيحة طبية.',
        trustCaption && `الشهادات: ${trustCaption}`,
        `اللغات: العربية (الافتراضية، ${url('ar', 'home')}) والإنجليزية (${url('en', 'home')}).`,
        `التواصل: ${contactEmail}. طلب عرض تجريبي أو مراجعة مجانية للمطالبات: ${url('ar', 'contact')}.`,
      ];
};

export function llmsTxt(): string {
  const out: string[] = [];
  out.push(`# NEXDAN (نيكسدان)`, '');
  out.push(`> ${site.en.orgDescription}`, '');
  out.push(site.ar.orgDescription, '');
  out.push(...facts('en').filter(Boolean).map((f) => `- ${f}`), '');
  out.push(...facts('ar').filter(Boolean).map((f) => `- ${f}`), '');
  out.push(`A fuller text version of the main pages, in both languages, is at ${new URL('/llms-full.txt', siteUrl).href}.`, '');
  for (const g of groups) {
    out.push(`## ${g.en} / ${g.ar}`, '');
    for (const k of g.keys) out.push(link('en', k), link('ar', k));
    out.push('');
  }
  if (founderKeys.length) {
    out.push('## Founders / المؤسسون', '');
    for (const k of founderKeys) out.push(founderLink('en', k), founderLink('ar', k));
    out.push('');
  }
  out.push('## Optional', '', link('en', 'privacy'), link('ar', 'privacy'), '');
  return out.join('\n');
}

/* ------------------------------------------------------------------ */
/* llms-full.txt: the main pages as plain Markdown                     */
/* ------------------------------------------------------------------ */

const cite = (c?: Source | Source[]) => {
  const list = c ? (Array.isArray(c) ? c : [c]) : [];
  return list.length ? ` (${list.map((x) => `[${x.label}](${x.url})`).join('; ')})` : '';
};
const table = (columns: string[], rows: string[][]) =>
  [`| ${columns.join(' | ')} |`, `| ${columns.map(() => '---').join(' | ')} |`, ...rows.map((r) => `| ${r.map((c) => c.replace(/\|/g, '/')).join(' | ')} |`)].join('\n');
const block = (b: ProseBlock) => {
  switch (b.type) {
    case 'p': return b.text + cite(b.cite);
    case 'h3': return `#### ${b.text}`;
    case 'list': return b.items.map((it, i) => (b.ordered ? `${i + 1}. ` : '- ') + it).join('\n') + cite(b.cite);
    case 'table': return table(b.columns, b.rows) + (b.caption ? `\n\n${b.caption}` : '') + cite(b.cite);
    case 'callout': return b.text;
  }
};

function section(s: Section): string | null {
  const h = 'heading' in s && s.heading ? `### ${s.heading}\n\n` : '';
  switch (s.kind) {
    case 'hero': return s.lead + (s.note ? `\n\n${s.note}` : '');
    case 'problem': return h + [...s.body, ...(s.points ?? []).map((p) => `- ${p.title}: ${p.text}`)].join('\n\n');
    case 'mechanism': return h + [s.intro, s.steps.map((x, i) => `${i + 1}. ${x.title}: ${x.text}`).join('\n')].filter(Boolean).join('\n\n');
    case 'feature-bento': return h + [s.intro, s.items.map((x) => `- ${x.title}: ${x.text}`).join('\n')].filter(Boolean).join('\n\n');
    case 'stat-with-source': return h + [s.intro, s.stats.map((x) => `- ${x.value}: ${x.label}${x.context ? ` (${x.context})` : ''}${cite(x.source)}`).join('\n')].filter(Boolean).join('\n\n');
    case 'comparison': return h + [s.intro, table(s.columns, s.rows), s.caption, s.source && cite(s.source).trim()].filter(Boolean).join('\n\n');
    case 'offer-stack': return h + [s.intro, s.items.map((x) => `- ${x.title}: ${x.text}`).join('\n'), s.pricingNote].filter(Boolean).join('\n\n');
    case 'risk-reversal': return h + [s.body, s.terms.map((t) => `- ${t}`).join('\n')].join('\n\n');
    case 'founder-note': return h + [...s.body, s.signature].join('\n\n');
    case 'faq': return h + s.items.map((x) => `**${x.q}**\n${x.a}`).join('\n\n');
    case 'prose': return h + [s.answer, ...s.blocks.map(block)].filter(Boolean).join('\n\n');
    case 'name-meaning': return h + s.text;
    // v2 kinds (the track record is left out: it names the technical partner)
    case 'hero-map': return s.lead;
    case 'outcomes': return h + s.items.map((x) => `- ${x.title}: ${x.text}${x.stat ? ` (${x.stat.value} ${x.stat.label}${cite(x.stat.source)})` : ''}`).join('\n');
    case 'flagship-claims': case 'flagship-assistant': return h + s.text;
    case 'journey': return h + s.steps.map((x, i) => `${i + 1}. ${x.title}: ${x.text}`).join('\n');
    case 'moat': return h + [s.text, s.layers.map((x) => `- ${x.title}: ${x.text}`).join('\n'), s.stat && `- ${s.stat.value}: ${s.stat.label}${cite(s.stat.source)}`].filter(Boolean).join('\n\n');
    case 'solutions-band': return h + s.tiles.map((x) => `- ${x.title}: ${x.text}`).join('\n');
    case 'solution-tiles': return h + [s.intro, s.tiles.map((x) => `- ${x.title}: ${x.text}`).join('\n')].filter(Boolean).join('\n\n');
    case 'visual-aid':
      if (s.visual === 'reason-code-table') {
        const d = s.data;
        return h + [s.intro, d.groups.map((g) => `- ${g.code} (${g.name}, ${g.count}): ${g.prevention}`).join('\n'),
          table([d.columns.code, d.columns.text], d.rows.map((r) => [r.code, r.text])), s.caption, cite(s.source).trim()].filter(Boolean).join('\n\n');
      }
      return null; // product screens are illustrative; not repeated as text
    // Not repeated: CTAs, the form, link lists, the team and partner blocks (the partner is named on the About page only).
    default: return null;
  }
}

const fullOrder: RouteKey[] = ['home', 'claims', 'guideRejections', 'agents', 'receptionist', 'documentation', 'followUp', 'solutions', 'software', 'it', 'iot', 'saudiAi', 'trust', 'about'];

export function llmsFullTxt(): string {
  const out: string[] = [`# NEXDAN (نيكسدان)`, '', `> ${site.en.orgDescription}`, '', site.ar.orgDescription, ''];
  for (const lang of ['en', 'ar'] as Lang[]) {
    out.push(lang === 'en' ? '## English pages' : '## الصفحات العربية', '');
    for (const k of fullOrder) {
      const p = pages[k]![lang];
      out.push(`## ${p.h1}`, '', `URL: ${url(lang, k)}`, '', p.meta.description, '');
      if (k === 'guideRejections') {
        const a = guide[lang].article;
        out.push(a.lead, '', `${a.publishedLabel}: ${a.published} · ${a.lastReviewedLabel}: ${a.lastReviewed} · ${a.authorLabel}: ${a.author}`, '');
        out.push(`### ${a.takeawaysHeading}`, '', ...a.takeaways.map((t) => `- ${t.text}${cite(t.cite)}`), '');
      }
      for (const s of p.sections) {
        const md = section(s);
        if (md) out.push(md, '');
      }
    }
  }
  return out.join('\n');
}
