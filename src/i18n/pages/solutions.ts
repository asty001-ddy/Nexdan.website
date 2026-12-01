// /solutions/ — business solutions: e-invoicing (ZATCA), ERP and accounting, custom AI and automation, apps and IoT.
// Signature visual: the e-invoicing integration flow. The ZATCA Wave 25 deadline is real and sourced (KPMG, July 2026).
import type {
  Bilingual, PageShell, HeroSection, StatSection, EinvoicingFlowVisual, FeatureBentoSection,
  RiskReversalSection, MechanismSection, FaqSection, CtaBandSection,
} from '../types';

export interface SolutionsPage extends PageShell {
  sections: [
    HeroSection,
    StatSection,
    EinvoicingFlowVisual,
    FeatureBentoSection,
    RiskReversalSection,
    MechanismSection,
    FaqSection,
    CtaBandSection,
  ];
}

const KPMG_URL =
  'https://kpmg.com/us/en/taxnewsflash/news/2026/07/saudi-arabia-e-invoicing-mandatory-for-taxpayers-with-revenue-above-sar-187500.html';

export const page = {
  ar: {
    meta: {
      title: 'الفوترة الإلكترونية والربط مع فاتورة، الموجة 25 | نيكسدان',
      description:
        'الربط مع منصة فاتورة في المرحلة الثانية من الفوترة الإلكترونية قبل موعد الموجة 25، وأنظمة ERP ومحاسبة، وأتمتة الأعمال بالذكاء الاصطناعي للمنشآت في المملكة.',
      ogTitle: 'الموجة 25 من الفوترة الإلكترونية: الربط قبل 1 فبراير 2027',
    },
    breadcrumb: 'حلول الأعمال',
    h1: 'الفوترة الإلكترونية وأنظمة الأعمال، جاهزة لمتطلبات هيئة الزكاة والضريبة والجمارك',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'نربط أنظمتكم بمنصة فاتورة في مرحلة الربط والتكامل، ونجهّز أنظمة ERP والمحاسبة، ونؤتمت الإجراءات التي تتكرر بين أنظمتكم، للمنشآت الصحية وغيرها من القطاعات.',
        primary: { label: 'اطلب فحص جاهزية مجانياً', to: 'contact', interest: 'solutions' },
        secondary: { label: 'تعرّف على مسار الفاتورة', to: 'solutions', hash: 'flow' },
      },
      {
        kind: 'stat-with-source',
        id: 'wave-25',
        heading: 'الموجة 25: الربط مطلوب قبل 1 فبراير 2027',
        intro: 'نشرت هيئة الزكاة والضريبة والجمارك معايير الموجة 25 من المرحلة الثانية في 24 يوليو 2026.',
        stats: [
          {
            value: '187,500 ريال',
            label: 'إذا تجاوزت إيرادات المنشأة الخاضعة لضريبة القيمة المضافة هذا الحد في أي سنة من 2022 إلى 2025، فهي مشمولة بالموجة 25',
            source: { label: 'KPMG، يوليو 2026، نقلاً عن هيئة الزكاة والضريبة والجمارك', url: KPMG_URL },
          },
          {
            value: '1 فبراير 2027',
            label: 'آخر موعد لإتمام الربط مع منصة فاتورة للمنشآت المشمولة بالموجة 25',
            source: { label: 'KPMG، يوليو 2026، نقلاً عن هيئة الزكاة والضريبة والجمارك', url: KPMG_URL },
          },
        ],
      },
      {
        kind: 'visual-aid',
        visual: 'einvoicing-flow',
        id: 'flow',
        heading: 'مسار الفاتورة في مرحلة الربط والتكامل',
        intro: 'في المرحلة الثانية لا يكفي إصدار الفاتورة إلكترونياً، بل يجب أن يرتبط نظامكم بمنصة فاتورة، وأن تصدر الفاتورة بالصيغة والحقول التي تحددها الهيئة.',
        label: null,
        caption: 'مخطط مبسّط. تختلف المعالجة بين الفاتورة الضريبية والفاتورة المبسطة، ونضبطها مع فريقكم المالي وفق متطلبات الهيئة.',
        source: { label: 'KPMG، يوليو 2026', url: KPMG_URL },
        data: {
          steps: [
            { title: 'إصدار الفاتورة', actor: 'نظامكم المحاسبي أو ERP', text: 'تُنشأ الفاتورة بالحقول الإضافية المطلوبة في المرحلة الثانية.' },
            { title: 'التجهيز والفحص', actor: 'حل الفوترة الإلكترونية', text: 'تُجهَّز الفاتورة بالصيغة المحددة، وتُفحص حقولها قبل الإرسال.' },
            { title: 'الإرسال إلى فاتورة', actor: 'منصة فاتورة', text: 'تصل الفاتورة إلى منصة فاتورة التابعة للهيئة عبر الربط المباشر.' },
            { title: 'الحالة في نظامكم', actor: 'نظامكم', text: 'تعود حالة الفاتورة إلى نظامكم، وتُعالج أي ملاحظة قبل أن تتراكم.' },
          ],
          note: 'نختبر الربط في بيئة تجريبية قبل التشغيل الفعلي.',
        },
      },
      {
        kind: 'feature-bento',
        id: 'solutions',
        heading: 'حلول الأعمال',
        items: [
          { title: 'الفوترة الإلكترونية', tag: 'ZATCA', text: 'فحص الجاهزية، والربط مع منصة فاتورة، واختبار الفواتير في بيئة تجريبية قبل التشغيل.' },
          { title: 'أنظمة ERP والمحاسبة', text: 'إعداد نظام ERP أو نظام محاسبي يناسب حجم منشأتكم، ونقل بياناتكم إليه، وتدريب فريقكم عليه.' },
          { title: 'أتمتة الإجراءات والذكاء الاصطناعي المخصص', text: 'نربط الأنظمة التي لا تتبادل البيانات، ونبني وكلاء ذكاء اصطناعي لمهام متكررة مثل قراءة الفواتير والعقود والنماذج.' },
          { title: 'التطبيقات وإنترنت الأشياء', text: 'تطبيقات ويب وجوال، ومستشعرات ولوحات متابعة لحظية للمستودعات والأجهزة والمرافق.' },
        ],
      },
      {
        kind: 'risk-reversal',
        id: 'readiness',
        heading: 'فحص جاهزية مجاني للموجة 25',
        body:
          'في جلسة واحدة نراجع معكم: هل منشأتكم مشمولة بالموجة، وهل يستطيع نظامكم الحالي الربط مع فاتورة، وما الذي يلزم قبل 1 فبراير 2027. تحصلون على قائمة خطوات مكتوبة، سواء نفّذتموها معنا أو مع غيرنا.',
        terms: [
          'جلسة عن بُعد مع فريقكم المالي أو التقني.',
          'قائمة خطوات مكتوبة بعد الجلسة.',
          'عرض سعر منفصل بالريال إن احتجتم إلى التنفيذ، دون أي التزام.',
        ],
        cta: { label: 'اطلب فحص جاهزية مجانياً', to: 'contact', interest: 'solutions' },
      },
      {
        kind: 'mechanism',
        id: 'delivery',
        heading: 'كيف ننفذ المشروع',
        steps: [
          { title: 'فحص الجاهزية', text: 'نفهم أنظمتكم الحالية وما تحتاجه المنشأة، ونحدد الفجوات.' },
          { title: 'خطة وعرض سعر بنطاق محدد', text: 'نطاق مكتوب وجدول زمني وسعر بالريال، قبل بدء العمل.' },
          { title: 'التنفيذ والاختبار', text: 'نبني ونربط ونختبر في بيئة تجريبية مع فريقكم، قبل أي تشغيل فعلي.' },
          { title: 'التشغيل والدعم', text: 'ننقل النظام إلى التشغيل، وندرّب فريقكم، ونبقى معكم بعد الإطلاق.' },
        ],
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'أسئلة عن الفوترة الإلكترونية وحلول الأعمال',
        items: [
          {
            q: 'هل منشأتي مشمولة بالموجة 25 من الفوترة الإلكترونية؟',
            a: 'تشمل الموجة 25 المنشآت التي تجاوزت إيراداتها الخاضعة لضريبة القيمة المضافة 187,500 ريال في أي سنة من 2022 أو 2023 أو 2024 أو 2025، وعليها إتمام الربط مع منصة فاتورة قبل 1 فبراير 2027. تحققوا من الإشعار الرسمي الصادر عن الهيئة، أو اطلبوا فحص الجاهزية المجاني.',
          },
          {
            q: 'وش الفرق بين المرحلة الأولى والثانية من الفوترة الإلكترونية؟',
            a: 'المرحلة الأولى، مرحلة الإصدار، بدأت في 4 ديسمبر 2021، وتتطلب إصدار الفواتير إلكترونياً بدل الفواتير اليدوية، مع رمز الاستجابة السريعة. أما المرحلة الثانية، مرحلة الربط والتكامل، فتتطلب ربط حل الفوترة بمنصة فاتورة، وإصدار الفواتير بصيغة محددة وحقول إضافية. ويحدد فحص الجاهزية ما تحتاجه منشأتكم منها.',
          },
          {
            q: 'هل لازم أغيّر نظامي المحاسبي عشان الربط مع فاتورة؟',
            a: 'ليس دائماً. إن كان نظامكم الحالي يدعم الربط مع منصة فاتورة، نهيئه ونختبره. وإن لم يكن، نضيف طبقة ربط بينه وبين المنصة، أو نقترح نظاماً بديلاً إذا كان ذلك أوفر لكم. يحدد فحص الجاهزية الخيار المناسب قبل أي التزام. ونوضح لكم تكلفة كل خيار.',
          },
          {
            q: 'هل تقدّمون حلول الأعمال لغير المنشآت الصحية؟',
            a: 'نعم. الفوترة الإلكترونية وأنظمة ERP والمحاسبة والأتمتة والتطبيقات وإنترنت الأشياء نقدمها للمنشآت في مختلف القطاعات داخل المملكة. وللمنشآت الصحية ميزة إضافية: يمكن أن تعمل هذه الأنظمة مع منصة فحص المطالبات ووكلاء العيادة لدينا. ونبدأ بفحص جاهزية أو جلسة تعارف قصيرة لفهم احتياجكم.',
          },
          {
            q: 'كم يستغرق الربط مع منصة فاتورة؟',
            a: 'يعتمد ذلك على نظامكم الحالي وعدد الفروع وأنواع الفواتير التي تصدرونها. لذلك نبدأ بفحص الجاهزية المجاني، ثم نسلّمكم جدولاً زمنياً مكتوباً يتضمن الاختبار في البيئة التجريبية، ونخطط معكم لإتمام العمل قبل الموعد النظامي. وتعرفون منذ البداية ما يلزم من فريقكم، ومتى.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'اعرفوا اليوم ما يلزمكم قبل 1 فبراير 2027',
        text: 'جلسة واحدة، وقائمة خطوات مكتوبة. نرد على طلبكم خلال يوم عمل واحد.',
        primary: { label: 'اطلب فحص جاهزية مجانياً', to: 'contact', interest: 'solutions' },
        secondary: { label: 'تعرّف على فحص المطالبات', to: 'claims' },
      },
    ],
  },
  en: {
    meta: {
      title: 'ZATCA E-invoicing Integration, Wave 25 | NEXDAN',
      description:
        'Fatoora integration for phase two of ZATCA e-invoicing before the Wave 25 deadline, plus ERP, accounting and AI automation for Saudi organisations.',
      ogTitle: 'ZATCA e-invoicing Wave 25: integrate before 1 February 2027',
    },
    breadcrumb: 'Business solutions',
    h1: 'E-invoicing and business systems ready for ZATCA requirements',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'We connect your systems to ZATCA’s Fatoora platform for the integration phase, set up ERP and accounting systems, and automate the work that repeats between your systems. For healthcare providers and other organisations.',
        primary: { label: 'Request a free readiness check', to: 'contact', interest: 'solutions' },
        secondary: { label: 'See how an invoice moves', to: 'solutions', hash: 'flow' },
      },
      {
        kind: 'stat-with-source',
        id: 'wave-25',
        heading: 'Wave 25: integration due by 1 February 2027',
        intro: 'ZATCA published the criteria for Wave 25 of phase two on 24 July 2026.',
        stats: [
          {
            value: 'SAR 187,500',
            label: 'VAT-subject revenue above this threshold in any year from 2022 to 2025 puts an organisation in Wave 25',
            source: { label: 'KPMG, July 2026, reporting ZATCA', url: KPMG_URL },
          },
          {
            value: '1 February 2027',
            label: 'deadline to complete integration with Fatoora for organisations in Wave 25',
            source: { label: 'KPMG, July 2026, reporting ZATCA', url: KPMG_URL },
          },
        ],
      },
      {
        kind: 'visual-aid',
        visual: 'einvoicing-flow',
        id: 'flow',
        heading: 'How an invoice moves in the integration phase',
        intro: 'In phase two, issuing invoices electronically is not enough. Your system must connect to Fatoora, and invoices must follow the format and fields ZATCA specifies.',
        label: null,
        caption: 'A simplified diagram. Tax invoices and simplified invoices are handled differently; we set this up with your finance team under ZATCA’s requirements.',
        source: { label: 'KPMG, July 2026', url: KPMG_URL },
        data: {
          steps: [
            { title: 'Invoice issued', actor: 'Your accounting system or ERP', text: 'The invoice is created with the additional fields phase two requires.' },
            { title: 'Prepared and checked', actor: 'The e-invoicing solution', text: 'The invoice is prepared in the specified format and its fields are checked before sending.' },
            { title: 'Sent to Fatoora', actor: 'Fatoora platform', text: 'The invoice reaches ZATCA’s Fatoora platform through the direct integration.' },
            { title: 'Status back in your system', actor: 'Your system', text: 'The invoice status returns to your system, and any issue is handled before it builds up.' },
          ],
          note: 'We test the integration in a sandbox environment before going live.',
        },
      },
      {
        kind: 'feature-bento',
        id: 'solutions',
        heading: 'Business solutions',
        items: [
          { title: 'E-invoicing', tag: 'ZATCA', text: 'A readiness check, integration with Fatoora, and invoice testing in a sandbox before go-live.' },
          { title: 'ERP and accounting', text: 'An ERP or accounting system sized for your organisation, with your data migrated and your team trained.' },
          { title: 'Workflow automation and custom AI', text: 'We connect systems that do not share data, and build AI agents for repetitive tasks such as reading invoices, contracts and forms.' },
          { title: 'Apps and IoT', text: 'Web and mobile apps, and sensors with live dashboards for warehouses, equipment and facilities.' },
        ],
      },
      {
        kind: 'risk-reversal',
        id: 'readiness',
        heading: 'A free Wave 25 readiness check',
        body:
          'In one session we review with you whether your organisation is in the wave, whether your current system can connect to Fatoora, and what has to happen before 1 February 2027. You get a written list of steps, whether you carry them out with us or with someone else.',
        terms: [
          'A remote session with your finance or technical team.',
          'A written list of steps after the session.',
          'A separate quote in SAR if you need implementation, with no obligation.',
        ],
        cta: { label: 'Request a free readiness check', to: 'contact', interest: 'solutions' },
      },
      {
        kind: 'mechanism',
        id: 'delivery',
        heading: 'How we deliver a project',
        steps: [
          { title: 'Readiness check', text: 'We learn your current systems and what the organisation needs, and identify the gaps.' },
          { title: 'A plan and a fixed-scope quote', text: 'A written scope, timeline and price in SAR before work starts.' },
          { title: 'Build and test', text: 'We build, connect and test in a sandbox with your team before anything goes live.' },
          { title: 'Go-live and support', text: 'We move the system into production, train your team, and stay with you after launch.' },
        ],
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'Questions about e-invoicing and business solutions',
        items: [
          {
            q: 'Is my organisation in Wave 25 of e-invoicing?',
            a: 'Wave 25 covers organisations whose VAT-subject revenue exceeded SAR 187,500 in any of 2022, 2023, 2024 or 2025. They must complete integration with Fatoora by 1 February 2027. Check for ZATCA’s official notification to your organisation, or request our free readiness check.',
          },
          {
            q: 'What is the difference between phase one and phase two of e-invoicing?',
            a: 'Phase one, the generation phase, began on 4 December 2021 and requires invoices to be generated electronically, with a QR code, instead of by hand. Phase two, the integration phase, requires your e-invoicing solution to connect to Fatoora and invoices to follow a specified format with additional fields. The readiness check shows what your organisation needs.',
          },
          {
            q: 'Do I need to change my accounting system to integrate with Fatoora?',
            a: 'Not always. If your current system supports integration with Fatoora, we configure and test it. If it does not, we add an integration layer between it and the platform, or suggest a replacement where that costs you less. The readiness check settles which option fits before you commit to anything, and we set out the cost of each.',
          },
          {
            q: 'Do you offer business solutions outside healthcare?',
            a: 'Yes. We offer e-invoicing, ERP and accounting, automation, apps and IoT to organisations across sectors in the Kingdom. Healthcare providers get one extra benefit: these systems can work alongside our claims platform and clinic agents. We start with a readiness check or a short introductory call to understand what you need.',
          },
          {
            q: 'How long does Fatoora integration take?',
            a: 'It depends on your current system, the number of branches and the types of invoices you issue. So we start with the free readiness check, then give you a written timeline that includes sandbox testing, and plan with you to finish before the deadline. You know from the start what we need from your team, and when.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'Find out today what you need before 1 February 2027',
        text: 'One session and a written list of steps. We reply to your request within one working day.',
        primary: { label: 'Request a free readiness check', to: 'contact', interest: 'solutions' },
        secondary: { label: 'See the claims check', to: 'claims' },
      },
    ],
  },
} satisfies Bilingual<SolutionsPage>;
