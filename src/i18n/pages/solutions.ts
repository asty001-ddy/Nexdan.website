// /solutions/ (v2) — short hub pointing to software, IT and IoT. Replaces pages/solutions.ts once
// views/Solutions.astro renders the `solution-tiles` kind. Services, not existing deployments.
import type { Bilingual, PageShell, HeroSection, SolutionTilesSection, CtaBandSection } from '../types';

export interface SolutionsHubPage extends PageShell {
  sections: [HeroSection, SolutionTilesSection, CtaBandSection];
}

export const page = {
  ar: {
    meta: {
      title: 'حلول البرمجيات وتقنية المعلومات وإنترنت الأشياء | نيكسدان',
      description:
        'حلول تقنية للمنشآت في المملكة: برمجيات مخصصة وERP وربط مع فاتورة، وحوسبة سحابية وربط للأنظمة وأمن ودعم، وإنترنت أشياء لمراقبة الأجهزة وسلسلة التبريد.',
      ogTitle: 'حلول نيكسدان: البرمجيات وتقنية المعلومات وإنترنت الأشياء',
    },
    breadcrumb: 'الحلول',
    h1: 'حلول تقنية تكمل الذكاء الاصطناعي في منشأتك',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead: 'إلى جانب الذكاء الاصطناعي للرعاية الصحية، نبني البرمجيات والبنية التقنية وحلول إنترنت الأشياء للمنشآت الصحية والأعمال في المملكة.',
        primary: { label: 'اطلب جلسة تعارف', to: 'contact', interest: 'solutions' },
        secondary: { label: 'الذكاء الاصطناعي للرعاية الصحية', to: 'agents' },
      },
      {
        kind: 'solution-tiles',
        id: 'solutions',
        heading: 'اختر ما يناسب منشأتك',
        label: 'مثال توضيحي',
        tiles: [
          { to: 'software', title: 'البرمجيات والفوترة الإلكترونية', text: 'برمجيات مخصصة وأنظمة ERP ومحاسبة، وربط مع منصة فاتورة قبل موعد الموجة 25.', preview: 'software-mini', uiLines: ['فاتورة ضريبية INV-0192', '11,500 ريال', 'معتمدة'], linkLabel: 'البرمجيات والفوترة' },
          { to: 'it', title: 'حلول تقنية المعلومات', text: 'الحوسبة السحابية، وربط نظام المعلومات الصحية والسجل الطبي الإلكتروني ونفيس وERP، وأمن المعلومات والدعم الفني.', preview: 'it-mini', uiLines: ['ربط نظام المعلومات الصحية', 'اتصال نفيس', 'النسخ الاحتياطي'], linkLabel: 'تقنية المعلومات' },
          { to: 'iot', title: 'إنترنت الأشياء', text: 'مراقبة سلسلة التبريد والأجهزة والمرافق، ومراقبة المعدات الصناعية بتقنيات تعلّم الآلة.', preview: 'iot-mini', uiLines: ['ثلاجة اللقاحات', '4.2°م', 'ضمن النطاق'], linkLabel: 'إنترنت الأشياء' },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'لا تعرف من أين تبدأ؟',
        text: 'جلسة تعارف قصيرة نفهم فيها أنظمتك وما تحتاجه، ثم نقترح الخطوة الأولى.',
        primary: { label: 'اطلب جلسة تعارف', to: 'contact', interest: 'solutions' },
        secondary: { label: 'لماذا نيكسدان', to: 'saudiAi' },
      },
    ],
  },
  en: {
    meta: {
      title: 'Software, IT and IoT Solutions in Saudi Arabia | NEXDAN',
      description:
        'Technology for Saudi organisations: custom software, ERP and Fatoora e-invoicing; cloud, integration, security and support; and IoT monitoring.',
      ogTitle: 'NEXDAN solutions: software, IT and IoT',
    },
    breadcrumb: 'Solutions',
    h1: 'Technology that completes the AI in your organisation',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead: 'Alongside AI for healthcare, we build software, technology infrastructure and IoT solutions for healthcare providers and businesses in the Kingdom.',
        primary: { label: 'Request an introductory call', to: 'contact', interest: 'solutions' },
        secondary: { label: 'AI for healthcare', to: 'agents' },
      },
      {
        kind: 'solution-tiles',
        id: 'solutions',
        heading: 'Choose what fits your organisation',
        label: 'Illustrative example',
        tiles: [
          { to: 'software', title: 'Software and e-invoicing', text: 'Custom software, ERP and accounting, and Fatoora integration before the Wave 25 deadline.', preview: 'software-mini', uiLines: ['Tax invoice INV-0192', 'SAR 11,500', 'Cleared'], linkLabel: 'Software and e-invoicing' },
          { to: 'it', title: 'IT solutions', text: 'Cloud, HIS, medical record, NPHIES and ERP integration, security and support.', preview: 'it-mini', uiLines: ['HIS integration', 'NPHIES connection', 'Backups'], linkLabel: 'IT solutions' },
          { to: 'iot', title: 'IoT', text: 'Cold-chain, equipment and facility monitoring, and machinery monitoring with ML.', preview: 'iot-mini', uiLines: ['Vaccine fridge', '4.2°C', 'In range'], linkLabel: 'IoT' },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'Not sure where to start?',
        text: 'A short introductory call to understand your systems and needs, then we suggest the first step.',
        primary: { label: 'Request an introductory call', to: 'contact', interest: 'solutions' },
        secondary: { label: 'Why NEXDAN', to: 'saudiAi' },
      },
    ],
  },
} satisfies Bilingual<SolutionsHubPage>;
