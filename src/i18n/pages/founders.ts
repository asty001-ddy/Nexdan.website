// /about/<slug>/ (v2) — one page per founder. Facts come ONLY from people.ts; this file holds the page copy
// scaffolding (labels, headings, role lines) and per-founder meta. Never invent credentials, specialties or bios.
// The UI hides every block whose data is missing in people.ts (specialty, SCFHS, photo, bio, links...).
// Finova may be named only on Astafa Ali's page (BRIEF-v2).
import type { Bilingual, PageShell, Cta, TrackFigure, PilotProof, ExternalLink } from '../types';
import { proof, pilot } from '../proof.ts';

/** Shared labels for every founder page and card. */
export interface FounderLabels {
  role: string;
  specialty: string;
  scfhs: string;
  scfhsNote: string;
  classification: string;
  linkedin: string;
  links: string;
  about: string;
  focus: string;
  education: string;
  experience: string;
  pending: string;
  backToFounders: string;
}

export interface FounderPage extends PageShell {
  /** Must match people.ts and routes.ts. */
  slug: string;
  lead: string;
  roleHeading: string;
  roleText: string;
  /** Astafa only: the technical partner and its track record. Null on the doctors' pages. */
  partner: { heading: string; text: string; link: ExternalLink; figures: TrackFigure[]; attribution: string } | null;
  /** Dr Wisam only: his clinic's pilot, with disclosure. Null elsewhere. */
  pilot: PilotProof | null;
  cta: { heading: string; text: string; primary: Cta };
}

export const labels = {
  ar: {
    role: 'الدور في نيكسدان',
    specialty: 'التخصص',
    scfhs: 'رقم التسجيل في الهيئة السعودية للتخصصات الصحية',
    scfhsNote: 'يمكن التحقق من التسجيل عبر الهيئة السعودية للتخصصات الصحية.',
    classification: 'التصنيف المهني',
    linkedin: 'تواصل عبر لينكدإن',
    links: 'روابط',
    about: 'نبذة',
    focus: 'مجالات التركيز',
    education: 'التعليم',
    experience: 'الخبرات',
    pending: 'سنضيف بقية التفاصيل قريباً.',
    backToFounders: 'كل المؤسسين',
  },
  en: {
    role: 'Role at NEXDAN',
    specialty: 'Specialty',
    scfhs: 'SCFHS registration no.',
    scfhsNote: 'Registration can be verified with the Saudi Commission for Health Specialties.',
    classification: 'Professional classification',
    linkedin: 'Connect on LinkedIn',
    links: 'Links',
    about: 'About',
    focus: 'Focus areas',
    education: 'Education',
    experience: 'Experience',
    pending: 'More details coming soon.',
    backToFounders: 'All founders',
  },
} satisfies Bilingual<FounderLabels>;

const contactAr: Cta = { label: 'اطلب عرضاً تجريبياً', to: 'contact' };
const contactEn: Cta = { label: 'Request a demo', to: 'contact' };

export const founderPages = {
  'dr-wisam': {
    ar: {
      meta: {
        title: 'د. وسام، شريك مؤسس | نيكسدان',
        description:
          'تعرّف على د. وسام، أحد الشركاء المؤسسين لنيكسدان، الشركة السعودية للذكاء الاصطناعي في الرعاية الصحية، ودوره في بناء حلول المطالبات ومساعد العيادة الذكي.',
        ogTitle: 'د. وسام، شريك مؤسس في نيكسدان',
      },
      breadcrumb: 'د. وسام',
      h1: 'د. وسام',
      slug: 'dr-wisam',
      lead: 'شريك مؤسس في نيكسدان.',
      roleHeading: 'دوره في نيكسدان',
      roleText: 'يشارك د. وسام في تحديد ما تحتاجه المنشآت الصحية من منتجات نيكسدان، من منظور الطبيب داخل العيادة.',
      partner: null,
      pilot: pilot.ar,
      cta: { heading: 'تحدث مع فريقنا', text: 'نرد على طلبك خلال يوم عمل واحد.', primary: contactAr },
    },
    en: {
      meta: {
        title: 'Dr Wisam, Co-founder | NEXDAN',
        description:
          'Meet Dr Wisam, co-founder of NEXDAN, the Saudi healthcare AI company, and his role in building its claims review and clinic assistant products.',
        ogTitle: 'Dr Wisam, co-founder of NEXDAN',
      },
      breadcrumb: 'Dr Wisam',
      h1: 'Dr Wisam',
      slug: 'dr-wisam',
      lead: 'Co-founder of NEXDAN.',
      roleHeading: 'His role at NEXDAN',
      roleText: 'Dr Wisam helps decide what healthcare providers need from NEXDAN’s products, from a doctor’s view inside the clinic.',
      partner: null,
      pilot: pilot.en,
      cta: { heading: 'Talk to our team', text: 'We reply to your request within one working day.', primary: contactEn },
    },
  },
  'dr-abdul-rahman': {
    ar: {
      meta: {
        title: 'د. عبدالرحمن، شريك مؤسس | نيكسدان',
        description:
          'تعرّف على د. عبدالرحمن، أحد الشركاء المؤسسين لنيكسدان، الشركة السعودية للذكاء الاصطناعي في الرعاية الصحية، ودوره في بناء حلول للمنشآت الصحية في المملكة.',
        ogTitle: 'د. عبدالرحمن، شريك مؤسس في نيكسدان',
      },
      breadcrumb: 'د. عبدالرحمن',
      h1: 'د. عبدالرحمن',
      slug: 'dr-abdul-rahman',
      lead: 'شريك مؤسس في نيكسدان.',
      roleHeading: 'دوره في نيكسدان',
      roleText: 'يشارك د. عبدالرحمن في تحديد ما تحتاجه المنشآت الصحية من منتجات نيكسدان، من منظور الطبيب داخل العيادة.',
      partner: null,
      pilot: null,
      cta: { heading: 'تحدث مع فريقنا', text: 'نرد على طلبك خلال يوم عمل واحد.', primary: contactAr },
    },
    en: {
      meta: {
        title: 'Dr Abdul Rahman, Co-founder | NEXDAN',
        description:
          'Meet Dr Abdul Rahman, co-founder of NEXDAN, the Saudi healthcare AI company, and his role in building solutions for healthcare providers in the Kingdom.',
        ogTitle: 'Dr Abdul Rahman, co-founder of NEXDAN',
      },
      breadcrumb: 'Dr Abdul Rahman',
      h1: 'Dr Abdul Rahman',
      slug: 'dr-abdul-rahman',
      lead: 'Co-founder of NEXDAN.',
      roleHeading: 'His role at NEXDAN',
      roleText: 'Dr Abdul Rahman helps decide what healthcare providers need from NEXDAN’s products, from a doctor’s view inside the clinic.',
      partner: null,
      pilot: null,
      cta: { heading: 'Talk to our team', text: 'We reply to your request within one working day.', primary: contactEn },
    },
  },
  'astafa-ali': {
    ar: {
      meta: {
        title: 'Astafa Ali، شريك مؤسس والشريك التقني | نيكسدان',
        description:
          'تعرّف على Astafa Ali، الشريك المؤسس والشريك التقني في نيكسدان، والرئيس التنفيذي لشركة Finova Solutions التي يبني فريقها منتجات نيكسدان ويشغّلها.',
        ogTitle: 'Astafa Ali، شريك مؤسس والشريك التقني لنيكسدان',
      },
      breadcrumb: 'Astafa Ali',
      h1: 'Astafa Ali',
      slug: 'astafa-ali',
      lead: 'شريك مؤسس والشريك التقني لنيكسدان، والرئيس التنفيذي لشركة Finova Solutions.',
      roleHeading: 'دوره في نيكسدان',
      roleText: 'يقود Astafa الفريق التقني الذي يبني منتجات نيكسدان ويشغّلها ويطوّرها، بالتعاون مع الشريكين الطبيبين.',
      partner: {
        heading: 'الفريق الذي يقوده',
        text: 'قبل تأسيس نيكسدان، نفّذ فريق Finova Solutions مشاريع ذكاء اصطناعي في أربع مناطق، منها مسار آلي لمعالجة المطالبات ووكيل صوتي للتحقق من التأمين لشركة فوترة طبية أمريكية تخدم نحو 400 عيادة.',
        link: { label: 'زيارة موقع Finova Solutions', url: 'https://finovasolutions.tech' },
        figures: proof.ar.figures,
        attribution: proof.ar.attribution,
      },
      pilot: null,
      cta: { heading: 'تحدث مع فريقنا', text: 'نرد على طلبك خلال يوم عمل واحد.', primary: contactAr },
    },
    en: {
      meta: {
        title: 'Astafa Ali, Co-founder and Technical Partner | NEXDAN',
        description:
          'Meet Astafa Ali, co-founder and technical partner of NEXDAN and CEO of Finova Solutions, whose team builds and runs NEXDAN’s products.',
        ogTitle: 'Astafa Ali, co-founder and technical partner of NEXDAN',
      },
      breadcrumb: 'Astafa Ali',
      h1: 'Astafa Ali',
      slug: 'astafa-ali',
      lead: 'Co-founder and technical partner of NEXDAN, and CEO of Finova Solutions.',
      roleHeading: 'His role at NEXDAN',
      roleText: 'Astafa leads the technical team that builds, runs and improves NEXDAN’s products, working with the two doctor co-founders.',
      partner: {
        heading: 'The team he leads',
        text: 'Before NEXDAN was founded, the Finova Solutions team delivered AI projects in four regions, including a claims pipeline and an insurance verification voice agent for a US medical billing company serving around 400 clinics.',
        link: { label: 'Visit Finova Solutions', url: 'https://finovasolutions.tech' },
        figures: proof.en.figures,
        attribution: proof.en.attribution,
      },
      pilot: null,
      cta: { heading: 'Talk to our team', text: 'We reply to your request within one working day.', primary: contactEn },
    },
  },
} satisfies Record<string, Bilingual<FounderPage>>;
