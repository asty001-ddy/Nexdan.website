// "The team behind NEXDAN": track record, testimonials and the featured Sirius case (BRIEF-v2 proof rules).
// Everything here is the work of Finova Solutions' team, NEXDAN's technical partner, delivered BEFORE NEXDAN
// was founded. Never present these as NEXDAN's own clients or projects.
//
// Sources checked in /home/claude/finova-website at 9aa8643:
// - Quotes: components/premium/voices.tsx ("Verbatim from the 2026 company profile"). English is verbatim except
//   square brackets replacing "Finova" / "AwaazLabs". Arabic is a faithful translation, marked `translated`.
// - Figures: lib/about.ts ("26 projects across four regions and 7+ AI agents in production"; "founded in March 2025").
// - Sirius: app/customers/sirius-solutions/page.tsx ("around 400 US clinics", "roughly fifty checks a day, up from
//   twenty by hand", "writes every result straight into the record").
// - NOT used: "represented Pakistan's AI ecosystem at LEAP 2026" — not found in the repo at 9aa8643.
// OWNER/CLIENT CONSENT: confirm each client agrees to its quote and name appearing on NEXDAN's site.
// The Telecom Foundation quote is from Atifa Ahsan; the owner decides whether to use it.
import type { Bilingual, TrackRecordSection, Source } from './types';

type ProofCopy = Omit<TrackRecordSection, 'kind' | 'id'>;

const ABOUT_URL = 'https://finovasolutions.tech/about/';
const SIRIUS_URL = 'https://finovasolutions.tech/customers/sirius-solutions/';
const profileAr: Source = { label: 'الملف التعريفي المنشور للشريك التقني', url: ABOUT_URL };
const profileEn: Source = { label: 'The technical partner’s published company profile', url: ABOUT_URL };

export const proof = {
  ar: {
    heading: 'الفريق الذي يقف خلف نيكسدان',
    intro: 'قبل تأسيس نيكسدان، نفّذ فريقنا التقني مشاريع ذكاء اصطناعي في أربع مناطق، منها الرعاية الصحية في الولايات المتحدة.',
    figures: [
      { value: '26', label: 'مشروعاً منفّذاً في الخليج والولايات المتحدة وأفريقيا وباكستان', source: profileAr },
      { value: '7+', label: 'وكلاء ذكاء اصطناعي في بيئات تشغيل فعلية', source: profileAr },
      { value: '4', label: 'مناطق عمل فيها الفريق', source: profileAr },
    ],
    testimonialsHeading: 'بكلمات عملاء الفريق',
    translatedNote: 'مترجم من الإنجليزية',
    testimonials: [
      {
        id: 'sirius',
        quote: '[الوكيل الصوتي الذي بناه الفريق] يتولى التحقق من التأمين لدينا من البداية إلى النهاية. أعفى فريقنا من المكالمات المتكررة ليتفرغ للعمل الأهم. وكانت الجودة والتجربة ممتازتين.',
        name: 'Taimoor Malik',
        company: 'Sirius Solutions Global',
        location: 'الولايات المتحدة',
        translated: true,
      },
      {
        id: 'telecom-foundation',
        quote: 'غيّر [الفريق] طريقة استخدام فرقنا لنظام Odoo كل يوم. تولّى وكلاؤه أكثر أجزاء توزيع المهام إرهاقاً عن كبار موظفينا، ومنحوا المديرين رؤية صادقة ولحظية للأداء، مع بقاء القرار دائماً بيد إنسان. وما لفت انتباهنا عمقهم التقني، ووضوحهم في شرحه.',
        name: 'Atifa Ahsan',
        role: 'نائبة الرئيس التنفيذي للموارد البشرية والشؤون الإدارية',
        company: 'Telecom Foundation',
        translated: true,
      },
      {
        id: 'advanzatech',
        quote: 'أصبح الوكلاء الصوتيون الذين بناهم [الفريق] يقودون تواصلنا مع العملاء وجزءاً كبيراً من عملياتنا اليدوية. الجودة من الطراز الأول، واستعدنا ساعات كنا نخسرها في العمل المتكرر.',
        name: 'Hashir Farhan',
        company: 'AdvanzaTech',
        location: 'الإمارات العربية المتحدة',
        translated: true,
      },
      {
        id: 'kobipal',
        quote: 'بنى [الفريق] منصتنا الاجتماعية، وما زالوا شركاءنا التقنيين. فريق متمكّن وموثوق، والعمل معه متعة حقيقية.',
        name: 'Ayo Owolo',
        company: 'KobiPal',
        translated: true,
      },
    ],
    featured: {
      client: 'Sirius Solutions Global',
      sector: 'فوترة طبية · الولايات المتحدة',
      title: 'خط مطالبات ووكيل صوتي للتحقق من التأمين',
      lines: [
        'شركة فوترة طبية أمريكية تخدم نحو 400 عيادة.',
        'بنى الفريق نظام دورة الإيرادات الذي يُبقي كل مطالبة في مسارها، ووكيلاً صوتياً للتحقق من التأمين يسجّل كل نتيجة في السجل الطبي مباشرة.',
      ],
      metric: { label: 'عمليات التحقق من التأمين يومياً', before: '20', after: '50', unit: 'تقريباً' },
      source: { label: 'قصة العميل المنشورة لدى الشريك التقني', url: SIRIUS_URL },
    },
    pilot: { permission: false },
    attribution: 'مشاريع نفّذها فريق Finova Solutions، الشريك التقني لنيكسدان، قبل تأسيس نيكسدان.',
  },
  en: {
    heading: 'The team behind NEXDAN',
    intro: 'Before NEXDAN was founded, our technical team delivered AI projects in four regions, including US healthcare.',
    figures: [
      { value: '26', label: 'projects delivered across the Gulf, the US, Africa and Pakistan', source: profileEn },
      { value: '7+', label: 'AI agents in production', source: profileEn },
      { value: '4', label: 'regions the team has worked in', source: profileEn },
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
      },
      {
        id: 'telecom-foundation',
        quote: '[The team] reshaped how our teams use Odoo every day. Their agents took the most tedious parts of task assignment off our seniors and gave managers honest, real-time insight into performance, always with a person in control. What stood out was their technical depth, and how plainly they explained it.',
        name: 'Atifa Ahsan',
        role: 'EVP HR and Admin',
        company: 'Telecom Foundation',
      },
      {
        id: 'advanzatech',
        quote: '[The team’s] voice agents now drive our outreach and a large share of our manual operations. The quality has been first class, and we have won back hours we used to lose to repetitive work.',
        name: 'Hashir Farhan',
        company: 'AdvanzaTech',
        location: 'UAE',
      },
      {
        id: 'kobipal',
        quote: '[The team] built our social platform and remain our technical partners. Sharp, reliable and a genuine pleasure to build with.',
        name: 'Ayo Owolo',
        company: 'KobiPal',
      },
    ],
    featured: {
      client: 'Sirius Solutions Global',
      sector: 'Medical billing · United States',
      title: 'A claims pipeline and an insurance verification voice agent',
      lines: [
        'A US medical billing company serving around 400 clinics.',
        'The team built the revenue cycle system that keeps each claim moving, and an insurance verification voice agent that writes every result straight into the record.',
      ],
      metric: { label: 'Insurance verifications a day', before: '20', after: '50', unit: 'about' },
      source: { label: 'Customer story published by the technical partner', url: SIRIUS_URL },
    },
    pilot: { permission: false },
    attribution: 'Projects delivered by the team at Finova Solutions, NEXDAN’s technical partner, before NEXDAN was founded.',
  },
} satisfies Bilingual<ProofCopy>;
