// "The team behind NEXDAN": track record, testimonials and the featured Sirius case (BRIEF-v2 proof rules).
// Everything here is the work of Finova Solutions' team, NEXDAN's technical partner, delivered BEFORE NEXDAN
// was founded. Never present these as NEXDAN's own clients or projects.
//
// Sources checked in /home/claude/finova-website at 9aa8643:
// - Quotes: components/premium/voices.tsx ("Verbatim from the 2026 company profile"). English is verbatim except
//   square brackets replacing the partner and product brand names. Arabic is a faithful translation, marked `translated`.
// - Figures: lib/about.ts ("26 projects across four regions and 7+ AI agents in production"; "founded in March 2025").
// - Sirius: app/customers/sirius-solutions/page.tsx ("around 400 US clinics", "roughly fifty checks a day, up from
//   twenty by hand", "writes every result straight into the record").
// - LEAP 2026: lib/about.ts timeline ("LEAP: Partnership with Address of Technology, Jeddah, and an MoU with Al Diwan"),
//   so the figure says only that partnership MoUs were signed at LEAP 2026 in Riyadh (QA v2 H4).
// CONSENT: confirmed by the owner on 1 Dec 2026 for all four clients (Telecom Foundation, Sirius Solutions,
// AdvanzaTech, KobiPal), including the Telecom Foundation quote.
import type { Bilingual, TrackRecordSection, Source, PilotProof } from './types';

/**
 * Dr Wisam's pilot. Permission granted by the owner (1 Dec 2026). The wording is the OWNER'S PARAPHRASE, so it is
 * presented as a reported summary, never in quotation marks. Replace with a verbatim quote once Dr Wisam approves one.
 * Shown on home (track record), the patient follow-up page and the AI hub.
 */
export const pilot = {
  ar: {
    permission: true,
    heading: 'تجربة في عيادة أحد مؤسسينا',
    summary: 'جرّبت عيادة د. وسام «سارة»، منسّقة المرضى الذكية. ويقول د. وسام إنها سهّلت عمله، وإن المرضى أحبّوها.',
    result: 'تولّت سارة عنه المتابعات والرسائل المتكررة، فوفّرت عليه ساعات كل يوم، بحسب قوله.',
    person: 'د. وسام',
    role: 'شريك مؤسس في نيكسدان',
    disclosure: 'د. وسام شريك مؤسس في نيكسدان، وجرت هذه التجربة في عيادته.',
  },
  en: {
    permission: true,
    heading: 'A pilot at one of our founders’ clinics',
    summary: 'Dr Wisam’s clinic piloted Sara, an AI patient coordinator. Dr Wisam reports that she has made his work easier and that patients love her.',
    result: 'Sara took the repetitive follow-ups and messages off him, saving him hours each day, he says.',
    person: 'Dr Wisam',
    role: 'NEXDAN co-founder',
    disclosure: 'Dr Wisam is a NEXDAN co-founder, and this pilot ran at his own clinic.',
  },
} satisfies Bilingual<PilotProof>;

type ProofCopy = Omit<TrackRecordSection, 'kind' | 'id'>;

const ABOUT_URL = 'https://finovasolutions.tech/about/';
const SIRIUS_URL = 'https://finovasolutions.tech/customers/sirius-solutions/';
const profileAr: Source = { label: 'الملف التعريفي المنشور للشريك التقني', url: ABOUT_URL };
const profileEn: Source = { label: 'The technical partner’s published company profile', url: ABOUT_URL };
const leapAr: Source = { label: 'الموقع الرسمي للشريك التقني', url: 'https://finovasolutions.tech' };
const leapEn: Source = { label: 'Technical partner’s website', url: 'https://finovasolutions.tech' };

export const proof = {
  ar: {
    heading: 'الفريق الذي يقف خلف نيكسدان',
    intro: 'قبل تأسيس نيكسدان، نفّذ فريقنا التقني مشاريع ذكاء اصطناعي، منها مشاريع في القطاع الصحي الأمريكي.',
    figures: [
      { value: '26', label: 'مشروعاً في أربع مناطق', source: profileAr },
      { value: '7+', label: 'وكلاء ذكاء اصطناعي في التشغيل الفعلي', source: profileAr },
      { value: 'LEAP 2026', label: 'مذكرات تفاهم وشراكات وُقّعت في الرياض', source: leapAr },
    ],
    testimonialsHeading: 'ماذا قال عملاء الفريق',
    translatedNote: 'ترجمة عن الإنجليزية',
    testimonials: [
      {
        id: 'sirius',
        quote: '[الوكيل الصوتي الذي بناه الفريق] يتولى التحقق من التأمين لدينا من البداية إلى النهاية. وأعفى فريقنا من المكالمات المتكررة ليتفرغ للعمل الأهم. وكانت الجودة والتجربة ممتازتين.',
        name: 'Taimoor Malik',
        company: 'Sirius Solutions Global',
        location: 'الولايات المتحدة',
        translated: true,
      },
      {
        id: 'telecom-foundation',
        quote: 'غيّر [الفريق] طريقة استخدام فرقنا لنظام Odoo في عملها اليومي. تولّى وكلاؤه أكثر أجزاء توزيع المهام إرهاقاً عن كبار موظفينا، ومنحوا المديرين رؤية صادقة ولحظية للأداء، مع بقاء القرار دائماً بيد إنسان. وما لفت انتباهنا عمقهم التقني، ووضوحهم في شرحه.',
        name: 'Atifa Ahsan',
        role: 'النائبة التنفيذية للرئيس للموارد البشرية والشؤون الإدارية',
        company: 'Telecom Foundation',
        translated: true,
      },
      {
        id: 'advanzatech',
        quote: 'أصبح الوكلاء الصوتيون الذين بناهم [الفريق] يقودون تواصلنا مع العملاء، ويتولّون جزءاً كبيراً من عملياتنا اليدوية. الجودة من الطراز الأول، واستعدنا ساعات كنا نخسرها في العمل المتكرر.',
        name: 'Hashir Farhan',
        company: 'AdvanzaTech',
        location: 'الإمارات العربية المتحدة',
        translated: true,
      },
      {
        id: 'kobipal',
        quote: 'بنى [الفريق] منصتنا الاجتماعية، وما زال شريكنا التقني. فريق متمكّن وموثوق، والعمل معه متعة حقيقية.',
        name: 'Ayo Owolo',
        company: 'KobiPal',
        translated: true,
      },
    ],
    featured: {
      client: 'Sirius Solutions Global',
      sector: 'فوترة طبية · الولايات المتحدة',
      title: 'مسار آلي لمعالجة المطالبات، ووكيل صوتي للتحقق من التأمين',
      lines: ['شركة فوترة طبية أمريكية تخدم نحو 400 عيادة: بنى الفريق مسار معالجة مطالباتها، ووكيلاً صوتياً للتحقق من التأمين.'],
      metric: { label: 'عمليات التحقق من التأمين يومياً', before: '20', after: '50', unit: 'تقريباً', beforeLabel: 'يدوياً: نحو 20 عملية تحقق يومياً', afterLabel: 'مع الوكيل: نحو 50' },
      source: { label: 'قصة العميل المنشورة لدى الشريك التقني', url: SIRIUS_URL },
    },
    pilot: pilot.ar,
    attribution: 'مشاريع نفّذها فريق Finova Solutions، الشريك التقني لنيكسدان، قبل تأسيس نيكسدان.',
  },
  en: {
    heading: 'The team behind NEXDAN',
    intro: 'Before NEXDAN was founded, our technical team delivered AI projects, including in US healthcare.',
    figures: [
      { value: '26', label: 'projects in four regions', source: profileEn },
      { value: '7+', label: 'AI agents in production', source: profileEn },
      { value: 'LEAP 2026', label: 'Partnership MoUs signed in Riyadh', source: leapEn },
    ],
    testimonialsHeading: 'In the words of the team’s clients',
    translatedNote: 'Translated from English',
    testimonials: [
      {
        id: 'sirius',
        quote: '[The team’s voice agent] runs our insurance verification end to end. It freed our team from the repetitive calls to focus on the work that matters. The quality and the experience have been excellent.',
        name: 'Taimoor Malik',
        company: 'Sirius Solutions Global',
        location: 'United States',
        translated: false,
      },
      {
        id: 'telecom-foundation',
        quote: '[The team] reshaped how our teams use Odoo every day. Their agents took the most tedious parts of task assignment off our seniors and gave managers honest, real-time insight into performance, always with a person in control. What stood out was their technical depth, and how plainly they explained it.',
        name: 'Atifa Ahsan',
        role: 'EVP HR and Admin',
        company: 'Telecom Foundation',
        translated: false,
      },
      {
        id: 'advanzatech',
        quote: '[The team’s] voice agents now drive our outreach and a large share of our manual operations. The quality has been first class, and we have won back hours we used to lose to repetitive work.',
        name: 'Hashir Farhan',
        company: 'AdvanzaTech',
        location: 'UAE',
        translated: false,
      },
      {
        id: 'kobipal',
        quote: '[The team] built our social platform and remain our technical partners. Sharp, reliable and a genuine pleasure to build with.',
        name: 'Ayo Owolo',
        company: 'KobiPal',
        translated: false,
      },
    ],
    featured: {
      client: 'Sirius Solutions Global',
      sector: 'Medical billing · United States',
      title: 'A claims pipeline and an insurance verification voice agent',
      lines: ['A US medical billing company serving around 400 clinics: the team built its claims pipeline and an insurance verification voice agent.'],
      metric: { label: 'Insurance verifications a day', before: '20', after: '50', unit: 'about', beforeLabel: 'By hand: about 20 checks a day', afterLabel: 'With the agent: about 50' },
      source: { label: 'Customer story published by the technical partner', url: SIRIUS_URL },
    },
    pilot: pilot.en,
    attribution: 'Projects delivered by the team at Finova Solutions, NEXDAN’s technical partner, before NEXDAN was founded.',
  },
} satisfies Bilingual<ProofCopy>;
