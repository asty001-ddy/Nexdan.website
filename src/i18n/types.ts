// Shared shapes for every page's copy. Each page file in ./pages exports
// `page = { ar, en }` that satisfies Bilingual<ThatPage>, so both languages
// carry the same keys, the same section order and the same section kinds.
// Section order in `sections` is the intended render order.
import type { RouteKey } from './routes';

export type Lang = 'ar' | 'en';
export type Bilingual<T> = { ar: T; en: T };

/** An external reference shown as a visible link under a figure or paragraph. */
export interface Source {
  label: string;
  url: string;
}

/** An internal link. `to` is a route key; the builder resolves it per language with href(). */
export interface Cta {
  label: string;
  to: RouteKey;
  hash?: string;
  /** Contact links only: pre-selects the form's "what to start with" choice (?interest=). */
  interest?: Interest;
}

/** Stable values of the contact form's interest choice (also the Netlify field values). */
export type Interest = 'claims-review' | 'receptionist' | 'documentation' | 'follow-up' | 'solutions' | 'other';

export interface ExternalLink {
  label: string;
  url: string;
}

export interface Meta {
  /** ≤ 60 characters including the brand. */
  title: string;
  /** 120–155 characters. */
  description: string;
  ogTitle: string;
  noindex?: boolean;
}

export interface PageShell {
  meta: Meta;
  breadcrumb: string;
  h1: string;
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

interface SectionBase {
  /** Stable anchor id, identical in both languages. */
  id: string;
}

export interface HeroSection extends SectionBase {
  kind: 'hero';
  /** The page h1 is page.h1; the hero renders it. */
  lead: string;
  primary: Cta;
  secondary?: Cta;
  /** Short factual line under the CTAs (e.g. what happens next). */
  note?: string;
}

export interface ProblemSection extends SectionBase {
  kind: 'problem';
  heading: string;
  body: string[];
  points?: { title: string; text: string }[];
}

/** A true sequence only. Steps render in order. */
export interface MechanismSection extends SectionBase {
  kind: 'mechanism';
  heading: string;
  intro?: string;
  steps: { title: string; text: string }[];
}

export interface FeatureItem {
  title: string;
  text: string;
  /** If set, the whole item is a link (only then may it have hover styles). */
  to?: RouteKey;
  /** Optional anchor on the target page, appended as #hash (e.g. 'call-review'). */
  hash?: string;
  linkLabel?: string;
  /** Small code-style tag, e.g. "BE-1-4" or "ZATCA". */
  tag?: string;
  /** A two-line illustrative snippet of the product (home doors). Always shown with the illustrative label. */
  preview?: { label: string; lines: string[] };
}

export interface FeatureBentoSection extends SectionBase {
  kind: 'feature-bento';
  heading: string;
  intro?: string;
  items: FeatureItem[];
  cta?: Cta;
}

export interface Stat {
  /** Display value exactly as printed, Western digits. */
  value: string;
  /** Optional words printed small before the figure, e.g. «أكثر من» / "Over" (Stat renders them
   *  outside the number's LTR isolate). A word prefix inside `value` works the same way. */
  prefix?: string;
  label: string;
  context?: string;
  source: Source;
}

export interface StatSection extends SectionBase {
  kind: 'stat-with-source';
  heading: string;
  intro?: string;
  stats: Stat[];
}

export interface ComparisonSection extends SectionBase {
  kind: 'comparison';
  heading: string;
  intro?: string;
  columns: string[];
  /** Each row has one cell per column. */
  rows: string[][];
  caption?: string;
  source?: Source;
}

export interface OfferStackSection extends SectionBase {
  kind: 'offer-stack';
  heading: string;
  intro?: string;
  items: { title: string; text: string; deliveredBy: string }[];
  pricingNote?: string;
  cta?: Cta;
}

export interface RiskReversalSection extends SectionBase {
  kind: 'risk-reversal';
  heading: string;
  body: string;
  terms: string[];
  cta?: Cta;
}

export interface FounderNoteSection extends SectionBase {
  kind: 'founder-note';
  heading: string;
  body: string[];
  signature: string;
}

export interface FaqItem {
  q: string;
  /** 40–60 words, answer first, self-contained. */
  a: string;
}

export interface FaqSection extends SectionBase {
  kind: 'faq';
  heading: string;
  items: FaqItem[];
}

export interface CtaBandSection extends SectionBase {
  kind: 'cta-band';
  heading: string;
  text: string;
  primary: Cta;
  secondary?: Cta;
  note?: string;
}

/* Extra kinds beyond the brief's list (documented in content-notes.md). */

export type ProseBlock =
  | { type: 'p'; text: string; cite?: Source[] }
  | { type: 'h3'; text: string }
  | { type: 'list'; ordered: boolean; items: string[]; cite?: Source[] }
  | { type: 'table'; columns: string[]; rows: string[][]; caption?: string; cite?: Source[] }
  | { type: 'callout'; text: string; cta?: Cta };

/** Long-form text section. `answer` is the 40–60 word direct answer under a question-shaped heading. */
export interface ProseSection extends SectionBase {
  kind: 'prose';
  heading: string;
  answer?: string;
  blocks: ProseBlock[];
}

export interface Person {
  name: string;
  initials: string;
  role: string;
}

export interface TeamSection extends SectionBase {
  kind: 'team';
  heading: string;
  intro?: string;
  people: Person[];
}

export interface NameMeaningSection extends SectionBase {
  kind: 'name-meaning';
  heading: string;
  fullName: string;
  parts: { letters: string; word: string; meaning: string }[];
  text: string;
}

export interface PartnerSection extends SectionBase {
  kind: 'partner';
  heading: string;
  text: string;
  link: ExternalLink;
}

export interface FormSection extends SectionBase {
  kind: 'form';
  heading: string;
  intro: string;
  /** Labels, placeholders and errors live in site.ts (site[lang].form). */
  submit: string;
  aside: {
    responseTime: string;
    emailLead: string;
    email: string;
  };
}

export interface LinkListSection extends SectionBase {
  kind: 'link-list';
  heading: string;
  intro?: string;
  items: { title: string; text: string; to: RouteKey; meta?: string }[];
}

/* ------------------------------------------------------------------ */
/* Visual aids                                                         */
/* ------------------------------------------------------------------ */

export type VisualName =
  | 'claims-audit-screen'
  | 'claim-journey'
  | 'call-transcript'
  | 'documentation-draft'
  | 'reminder-timeline'
  | 'roi-calculator'
  | 'saudi-map'
  | 'data-residency'
  | 'einvoicing-flow'
  | 'escalation-flow'
  | 'reason-code-table';

interface VisualBase<V extends VisualName, D> extends SectionBase {
  kind: 'visual-aid';
  visual: V;
  heading: string;
  intro?: string;
  /** "مثال توضيحي" / "Illustrative example" where the content is a made-up example; null for factual diagrams. */
  label: string | null;
  caption?: string;
  source?: Source;
  data: D;
}

export interface ClaimFlag {
  /** Official NPHIES adjudication reason code. */
  code: string;
  /** Official wording of the code, in this language. */
  title: string;
  /** What the platform tells the team to do. */
  fix: string;
}

export interface ClaimsAuditData {
  screenTitle: string;
  claimId: string;
  status: string;
  header: { label: string; value: string }[];
  diagnosesLabel: string;
  diagnoses: { code: string; text: string }[];
  columns: { item: string; dx: string; amount: string; result: string };
  lines: { item: string; dx: string; amount: string; ok: boolean; okText?: string; flag?: ClaimFlag }[];
  claimFlagsLabel: string;
  claimFlags: ClaimFlag[];
  summary: { label: string; value: string }[];
  action: string;
}

export interface ClaimJourneyData {
  stages: {
    name: string;
    actor: string;
    text: string;
    /** True on the stage where NEXDAN's check runs. */
    nexdan?: boolean;
    /** Optional rejected branch shown off this stage. */
    branch?: { label: string; code: string; text: string };
  }[];
}

export interface CallTranscriptData {
  title: string;
  context: { label: string; value: string }[];
  speakers: { patient: string; agent: string; event: string };
  lines: { speaker: 'patient' | 'agent' | 'event'; text: string }[];
  outcome: string;
  scopeNote: string;
}

export interface DocumentationDraftData {
  conversationTitle: string;
  speakers: { doctor: string; patient: string };
  conversation: { speaker: 'doctor' | 'patient'; text: string }[];
  draftTitle: string;
  status: string;
  stateLabels: { drafted: string; missing: string; doctor: string };
  fields: {
    label: string;
    value: string;
    /** drafted = written from the conversation; missing = not said, needs the doctor; doctor = only the doctor fills it. */
    state: 'drafted' | 'missing' | 'doctor';
    note?: string;
  }[];
  footer: string;
}

export interface ReminderTimelineData {
  appointment: string;
  events: { when: string; channel: string; message: string; outcome: string }[];
}

export interface CalculatorInput {
  id: string;
  label: string;
  unit: string;
  default: number;
  min: number;
  max: number;
  step: number;
}

export interface CalculatorOutput {
  id: string;
  label: string;
  unit: string;
  /** Arithmetic over input ids, for the builder to implement in public/js/site.js. */
  formula: string;
}

export interface RoiCalculatorData {
  inputsHeading: string;
  outputsHeading: string;
  inputs: CalculatorInput[];
  outputs: CalculatorOutput[];
  exampleNote: string;
  disclaimer: string;
  /**
   * Optional next step under the result, built from the visitor's own figure only.
   * `lead` contains `{n}`, replaced live with the value of output `countFrom`.
   * The link goes to `cta.to` with ?interest and ?n so the form can carry the figure.
   */
  next?: { lead: string; countFrom: string; cta: Cta; note?: string };
  /**
   * Optional one-line hint shown under a number field when it is empty or outside its range
   * (the value is clamped on blur). `{min}` and `{max}` are replaced with the field's limits.
   * Without it the hint shows the range alone, e.g. "50 – 200,000 claims".
   */
  rangeHint?: string;
}

export interface SaudiMapData {
  /** City ids match the builder's map file (src/components/sa-map.ts) where possible. */
  cities: { id: string; name: string }[];
  points: { title: string; text: string }[];
}

export interface DataResidencyData {
  zones: { id: string; title: string; inKingdom: boolean; items: string[] }[];
  flows: { from: string; to: string; label: string }[];
  note: string;
}

export interface EinvoicingFlowData {
  steps: { title: string; actor: string; text: string }[];
  note: string;
}

export interface EscalationFlowData {
  nodes: { id: string; title: string; text: string; tone: 'agent' | 'decision' | 'staff' }[];
  rules: string[];
}

export interface ReasonCodeTableData {
  groups: { code: 'BE' | 'CV' | 'AD' | 'SE' | 'MN'; name: string; count: number; prevention: string }[];
  columns: { code: string; text: string; group: string };
  rows: { code: string; group: 'BE' | 'CV' | 'AD' | 'SE' | 'MN'; text: string }[];
  searchLabel: string;
  searchPlaceholder: string;
  allGroups: string;
  noResults: string;
  countLabel: string;
}

export type ClaimsAuditVisual = VisualBase<'claims-audit-screen', ClaimsAuditData>;
export type ClaimJourneyVisual = VisualBase<'claim-journey', ClaimJourneyData>;
export type CallTranscriptVisual = VisualBase<'call-transcript', CallTranscriptData>;
export type DocumentationDraftVisual = VisualBase<'documentation-draft', DocumentationDraftData>;
export type ReminderTimelineVisual = VisualBase<'reminder-timeline', ReminderTimelineData>;
export type RoiCalculatorVisual = VisualBase<'roi-calculator', RoiCalculatorData>;
export type SaudiMapVisual = VisualBase<'saudi-map', SaudiMapData>;
export type DataResidencyVisual = VisualBase<'data-residency', DataResidencyData>;
export type EinvoicingFlowVisual = VisualBase<'einvoicing-flow', EinvoicingFlowData>;
export type EscalationFlowVisual = VisualBase<'escalation-flow', EscalationFlowData>;
export type ReasonCodeTableVisual = VisualBase<'reason-code-table', ReasonCodeTableData>;

export type VisualAidSection =
  | ClaimsAuditVisual
  | ClaimJourneyVisual
  | CallTranscriptVisual
  | DocumentationDraftVisual
  | ReminderTimelineVisual
  | RoiCalculatorVisual
  | SaudiMapVisual
  | DataResidencyVisual
  | EinvoicingFlowVisual
  | EscalationFlowVisual
  | ReasonCodeTableVisual;

export type Section =
  | HeroSection
  | ProblemSection
  | MechanismSection
  | FeatureBentoSection
  | VisualAidSection
  | StatSection
  | ComparisonSection
  | OfferStackSection
  | RiskReversalSection
  | FounderNoteSection
  | FaqSection
  | CtaBandSection
  | ProseSection
  | TeamSection
  | NameMeaningSection
  | PartnerSection
  | FormSection
  | LinkListSection;

export type SectionKind = Section['kind'];
