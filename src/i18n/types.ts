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

/** Stable values of the contact form's interest choice (also the values contact.php accepts). */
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
  | 'reason-code-table'
  | 'integration-map'
  | 'sensor-dashboard';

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

/** IT page: the clinic's systems around one integration layer. */
export interface IntegrationMapData {
  hub: { title: string; text: string };
  nodes: { id: string; title: string; text: string; external?: boolean }[];
  flows: { to: string; label: string }[];
  note: string;
}

/** IoT page: a live sensor panel (illustrative). `series` are recent readings, oldest first. */
export interface SensorDashboardData {
  title: string;
  sensors: { id: string; name: string; place: string; value: string; unit: string; range: string; state: 'ok' | 'warn'; series: number[] }[];
  alert: { title: string; text: string; time: string };
}

export type IntegrationMapVisual = VisualBase<'integration-map', IntegrationMapData>;
export type SensorDashboardVisual = VisualBase<'sensor-dashboard', SensorDashboardData>;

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
  | ReasonCodeTableVisual
  | IntegrationMapVisual
  | SensorDashboardVisual;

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
  | LinkListSection
  // v2 home and hub kinds
  | HeroMapSection
  | OutcomesSection
  | FlagshipClaimsSection
  | FlagshipAssistantSection
  | JourneySection
  | MoatSection
  | TrackRecordSection
  | SolutionsBandSection
  | FoundersStripSection
  | SolutionTilesSection;

export type SectionKind = Section['kind'];


/* ================================================================== */
/* v2 shapes (BRIEF-v2). Documented in nexdan-work/content-notes.md.   */
/* ================================================================== */

/** Names of the tiny live UI previews the design agent draws in menus and tiles (no icons). */
export type MenuPreview =
  | 'claims-mini'        // a claim line turning from flagged BE-1-4 to cleared
  | 'receptionist-mini'  // waveform → booked slot
  | 'documentation-mini' // two note fields filling, one "missing" tag
  | 'follow-up-mini'     // WhatsApp bubble with confirm / reschedule chips
  | 'software-mini'      // invoice with ZATCA QR and "cleared" stamp
  | 'it-mini'            // status panel: three services, green dots
  | 'iot-mini'           // sparkline of a temperature sensor inside its band
  | 'hub-mini';          // small grid hinting at "all"

export interface MenuItem {
  key: RouteKey;
  hash?: string;
  label: string;
  /** One short line under the label. */
  text?: string;
  preview?: MenuPreview;
}

/** A nav dropdown. `overview` is the "All …" link at the end of the menu. */
export interface MenuGroup {
  label: string;
  key: RouteKey;
  items: MenuItem[];
  overview: MenuItem;
}

/** Labels for the company block (values live in `company` in site.ts, shared by both languages). */
export interface CompanyLabels {
  legalName: string;
  cr: string;
  city: string;
  address: string;
  phone: string;
  whatsapp: string;
  /** Accessible label and visible text for the floating WhatsApp button. */
  whatsappButton: string;
}

/** Local company details. Every field is empty until the owner sends them; UI renders only what is set. */
export interface Company {
  legalNameAr: string;
  legalNameEn: string;
  /** Commercial Registration number, digits only. */
  cr: string;
  city: Bilingual<string>;
  address: Bilingual<string>;
  /** E.164 without spaces, e.g. "+9665XXXXXXXX". Empty = no phone shown. */
  phone: string;
  /** E.164 digits for wa.me, e.g. "9665XXXXXXXX". Empty = no WhatsApp button anywhere. */
  whatsapp: string;
  /** Prefilled wa.me message per language. */
  whatsappMessage: Bilingual<string>;
}

/* ---------- People (founders) ---------- */

export type PersonLinkKind = 'linkedin' | 'researchgate' | 'orcid' | 'x' | 'website' | 'other';

export interface PersonLink {
  kind: PersonLinkKind;
  url: string;
  /** Visible label per language; falls back to a generic label for the kind. */
  label?: Bilingual<string>;
}

/** A founder. Every field except slug and name is optional; the UI hides what is missing. */
export interface PersonProfile {
  slug: string;
  name: Bilingual<string>;
  /** Route of the person's page (see routes.ts). */
  route?: RouteKey;
  /** Initials for the avatar until a photo exists. */
  initials?: Bilingual<string>;
  /** Role at NEXDAN, e.g. "Co-founder". */
  title?: Bilingual<string>;
  specialty?: Bilingual<string>;
  /** Saudi Commission for Health Specialties registration number. */
  scfhsNumber?: string;
  /** SCFHS professional classification, e.g. consultant / specialist. */
  scfhsClassification?: Bilingual<string>;
  photo?: { src: string; width: number; height: number; alt: Bilingual<string> };
  linkedin?: string;
  links?: PersonLink[];
  shortBio?: Bilingual<string>;
  bio?: Bilingual<string[]>;
  focus?: Bilingual<string[]>;
  education?: Bilingual<string[]>;
  experience?: Bilingual<{ role: string; org: string; years?: string }[]>;
  /** Only Astafa's entry uses this: the technical partner he leads. */
  organisation?: { name: string; url: string; role: Bilingual<string> };
}

/* ---------- Proof ---------- */

export interface Testimonial {
  id: string;
  /** Verbatim quote; "[the team]" brackets replace partner brand names. Arabic is a translation. */
  quote: string;
  name: string;
  /** Job title as published; omitted when the source gives none. */
  role?: string;
  company: string;
  /** Country as published, e.g. "United States". */
  location?: string;
  /** True on Arabic entries: translated from the English original. */
  translated?: boolean;
}

export interface TrackFigure {
  /** Printed as given, Western digits, e.g. "26". */
  value: string;
  label: string;
  source: Source;
}

export interface CaseSummary {
  /** e.g. "Sirius Solutions Global". */
  client: string;
  sector: string;
  title: string;
  /** 2–3 short lines. */
  lines: string[];
  /** Before/after pair for a micro-visual, e.g. ~20 → ~50 checks a day. */
  metric?: {
    label: string;
    before: string;
    after: string;
    unit: string;
    /** Visible/accessible text for each bar, e.g. "By hand: about 20 checks a day". */
    beforeLabel: string;
    afterLabel: string;
  };
  source: Source;
}

/**
 * Pilot proof (Dr Wisam's pilot). Renders only when `permission` is true and `quote`, `summary` or `result` is set.
 * `summary` and `result` are REPORTED (paraphrase): never render them inside quotation marks.
 * `quote` is for a verbatim, approved quote only (empty until supplied). Always render `disclosure` when set.
 */
export interface PilotProof {
  permission: boolean;
  heading?: string;
  /** Verbatim quote approved by the person. */
  quote?: string;
  /** Reported summary, e.g. "Dr Wisam reports that…". */
  summary?: string;
  result?: string;
  person?: string;
  role?: string;
  /** Plain conflict-of-interest disclosure (co-founder, own clinic). */
  disclosure?: string;
}

/* ---------- v2 section kinds ---------- */

export type MapChipKind = 'claim' | 'booking' | 'note' | 'iot' | 'invoice';

export interface MapChip {
  id: string;
  /** City id from src/components/sa-map.ts CITIES (riyadh, jeddah, dammam, ...). */
  city: string;
  kind: MapChipKind;
  title: string;
  detail: string;
  /** Short status tag, e.g. "BE-1-4 caught" / "Booked". */
  status: string;
  tone: 'ok' | 'warn' | 'info';
}

/** Home hero with the living Saudi map. page.h1 is the headline. */
export interface HeroMapSection extends SectionBase {
  kind: 'hero-map';
  lead: string;
  primary: Cta;
  secondary?: Cta;
  /** One small illustrative caption under the map. */
  caption: string;
  mapLabel: string;
  chips: MapChip[];
}

export type OutcomeVisual =
  | { type: 'claim-ticker'; rows: { code: string; text: string; state: 'caught' | 'clear' }[] }
  | { type: 'calendar-fill'; day: string; slots: { time: string; filled: boolean; label?: string }[] }
  | { type: 'mini-note'; fields: { label: string; value: string; missing?: boolean }[] };

export interface OutcomeItem {
  id: 'revenue' | 'time' | 'experience';
  title: string;
  text: string;
  visual: OutcomeVisual;
  stat?: Stat;
}

export interface OutcomesSection extends SectionBase {
  kind: 'outcomes';
  heading: string;
  items: OutcomeItem[];
  /** Illustrative tag for the micro-visuals. */
  label: string;
}

/** Flagship 1: the claim scanned line by line, then fixed. */
export interface FlagshipClaimsSection extends SectionBase {
  kind: 'flagship-claims';
  heading: string;
  text: string;
  link: Cta;
  label: string;
  moment: {
    claimId: string;
    payer: string;
    lines: { item: string; amount: string; state: 'ok' | 'flag'; code?: string; issue?: string; fix?: string }[];
    before: string;
    after: string;
  };
}

/** Flagship 2: voice waveform turning into a WhatsApp booking confirmation. */
export interface FlagshipAssistantSection extends SectionBase {
  kind: 'flagship-assistant';
  heading: string;
  text: string;
  link: Cta;
  label: string;
  conversation: {
    callLabel: string;
    lines: { speaker: 'patient' | 'agent'; text: string }[];
    whatsapp: { title: string; body: string; actions: string[] };
    notice: string;
  };
}

export interface JourneySection extends SectionBase {
  kind: 'journey';
  heading: string;
  intro?: string;
  label: string;
  /** `text` is optional: the card UI carries the step (home omits it to stay short). */
  steps: { title: string; text?: string; to: RouteKey; ui: { title: string; lines: string[]; status: string } }[];
}

export interface MoatSection extends SectionBase {
  kind: 'moat';
  heading: string;
  text: string;
  /** Bottom-up stack: foundation first. */
  layers: { title: string; text: string; tag?: string }[];
  stat?: Stat;
}

export interface TrackRecordSection extends SectionBase {
  kind: 'track-record';
  heading: string;
  intro: string;
  figures: TrackFigure[];
  testimonialsHeading: string;
  testimonials: Testimonial[];
  /** Shown on Arabic quotes, e.g. «مترجم من الإنجليزية». */
  translatedNote: string;
  featured: CaseSummary;
  pilot: PilotProof;
  /** The one attribution line naming the technical partner. */
  attribution: string;
}

export type SolutionTileUi = 'invoice-qr' | 'server-status' | 'sensor-graph';

export interface SolutionTile {
  to: RouteKey;
  title: string;
  text: string;
  ui: SolutionTileUi;
  /** Tiny strings the mini UI shows (illustrative). */
  uiLines: string[];
  linkLabel: string;
}

export interface SolutionsBandSection extends SectionBase {
  kind: 'solutions-band';
  heading: string;
  text?: string;
  label: string;
  tiles: SolutionTile[];
}

/** Founder cards; the people themselves come from people.ts. */
export interface FoundersStripSection extends SectionBase {
  kind: 'founders-strip';
  heading: string;
  text?: string;
  /** Slugs from people.ts, in display order. */
  people: string[];
  cardLabels: { scfhs: string; specialty: string; linkedin: string; profile: string };
  cta?: Cta;
}

/** Hub tiles linking to child pages (solutions hub, AI hub). */
export interface SolutionTilesSection extends SectionBase {
  kind: 'solution-tiles';
  heading: string;
  intro?: string;
  label: string;
  tiles: HubTile[];
}

export interface HubTile {
  to: RouteKey;
  hash?: string;
  title: string;
  text: string;
  preview: MenuPreview;
  /** Tiny illustrative strings for the preview UI. */
  uiLines?: string[];
  linkLabel: string;
}
