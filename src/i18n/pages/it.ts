// /solutions/it/ (v2) — cloud, systems integration (HIS/EMR, NPHIES connectivity, ERP), security and support.
// Services, not existing deployments: capability-based copy only. Signature visual: the integration map.
import type {
  Bilingual, PageShell, HeroSection, FeatureBentoSection, IntegrationMapVisual, MechanismSection, FaqSection,
  CtaBandSection,
} from '../types';

export interface ItPage extends PageShell {
  sections: [HeroSection, FeatureBentoSection, IntegrationMapVisual, MechanismSection, FaqSection, CtaBandSection];
}

export const page = {
  ar: {
    meta: {
      title: 'حلول تقنية المعلومات وربط الأنظمة الصحية | نيكسدان',
      description:
        'حلول تقنية معلومات للمنشآت الصحية والأعمال في المملكة: الحوسبة السحابية، وربط نظام المعلومات الصحية والسجل الطبي مع نفيس وERP، والأمن السيبراني، والدعم.',
      ogTitle: 'تقنية المعلومات لمنشأتك: السحابة والربط والأمن والدعم',
    },
    breadcrumb: 'حلول تقنية المعلومات',
    h1: 'حلول تقنية المعلومات لمنشأتك: الحوسبة السحابية، وربط الأنظمة، والأمن، والدعم الفني',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead: 'نصمم البنية التقنية لمنشأتك ونشغّلها: استضافة سحابية بخيارات داخل المملكة، وربط بين أنظمتك، وحماية ودعم مستمر.',
        primary: { label: 'اطلب جلسة تعارف', to: 'contact', interest: 'solutions' },
        secondary: { label: 'كيف نربط الأنظمة', to: 'it', hash: 'integration' },
      },
      {
        kind: 'feature-bento',
        id: 'services',
        heading: 'ما نقدمه',
        items: [
          { title: 'السحابة والاستضافة', text: 'تصميم البنية السحابية ونقل الأنظمة إليها، مع خيارات استضافة داخل المملكة للبيانات الحساسة.' },
          { title: 'ربط الأنظمة', tag: 'HIS · EMR', text: 'ربط نظام المعلومات الصحية والسجل الطبي الإلكتروني بأنظمة ERP والمحاسبة، ودعم الربط مع نفيس بالتنسيق مع مزوّد نظامك.' },
          { title: 'الأمن السيبراني', text: 'صلاحيات حسب الدور، ونسخ احتياطي، ومراقبة للأحداث الأمنية، وفق متطلبات نظام حماية البيانات الشخصية.' },
          { title: 'الدعم والتشغيل', text: 'مراقبة الأنظمة وتحديثها، ودعم فني لفريقك باتفاقية مستوى خدمة مكتوبة.' },
        ],
      },
      {
        kind: 'visual-aid',
        visual: 'integration-map',
        id: 'integration',
        heading: 'أنظمتك تتبادل البيانات عبر طبقة ربط واحدة',
        intro: 'بدلاً من نقل البيانات يدوياً بين الأنظمة، تنتقل عبر واجهات برمجة تطبيقات (APIs) موثقة ومراقَبة.',
        label: 'مثال توضيحي',
        caption: 'مخطط توضيحي. يُحدَّد نطاق الربط لكل منشأة حسب أنظمتها ومزوّديها.',
        data: {
          hub: { title: 'طبقة الربط', text: 'واجهات موثقة، وسجل لكل عملية تبادل' },
          nodes: [
            { id: 'his', title: 'نظام المعلومات الصحية', text: 'المواعيد والزيارات' },
            { id: 'emr', title: 'السجل الطبي الإلكتروني', text: 'الملاحظات المعتمدة' },
            { id: 'erp', title: 'ERP والمحاسبة', text: 'الفوترة والمخزون' },
            { id: 'nphies', title: 'منصة نفيس', text: 'الأهلية والموافقات والمطالبات', external: true },
            { id: 'fatoora', title: 'منصة فاتورة', text: 'الفواتير الإلكترونية', external: true },
          ],
          flows: [
            { to: 'his', label: 'المواعيد' },
            { to: 'emr', label: 'الملاحظات' },
            { to: 'erp', label: 'الفواتير والمدفوعات' },
            { to: 'nphies', label: 'المطالبات' },
            { to: 'fatoora', label: 'الفواتير' },
          ],
          note: 'الربط مع نفيس يمر عادةً عبر نظام المعلومات الصحية لدى المنشأة ومزوّده.',
        },
      },
      {
        kind: 'mechanism',
        id: 'delivery',
        heading: 'كيف نعمل',
        steps: [
          { title: 'تقييم الأنظمة الحالية', text: 'نراجع أنظمتك وبياناتك ونقاط الضعف، ونحدد الأولويات.' },
          { title: 'خطة ونطاق مكتوب', text: 'بنية مقترحة وجدول زمني وسعر بالريال، قبل بدء العمل.' },
          { title: 'التنفيذ والاختبار', text: 'نبني ونربط ونختبر في بيئة تجريبية قبل أي تشغيل فعلي.' },
          { title: 'التشغيل والدعم', text: 'نراقب الأنظمة ونحدّثها، ونرسل تقريراً دورياً بما أُنجز.' },
        ],
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'أسئلة عن حلول تقنية المعلومات',
        items: [
          {
            q: 'هل تربطون نظامنا الصحي مع نفيس؟',
            a: 'ندعم ربط نظام المعلومات الصحية مع نفيس بالتنسيق مع مزوّد نظامكم، لأن الربط يمر عادةً عبر النظام الذي تستخدمونه. نراجع أولاً ما يدعمه نظامكم من رسائل الأهلية والموافقات والمطالبات، ثم نحدد ما يلزم من ربط واختبار قبل التشغيل، ونوثّق ذلك في خطة مكتوبة.',
          },
          {
            q: 'هل الاستضافة السحابية داخل المملكة؟',
            a: 'نصمم البنية التقنية لتُستضاف داخل المملكة حين تتطلب طبيعة البيانات ذلك، مثل بيانات المرضى الصحية التي يصنفها نظام حماية البيانات الشخصية بيانات حساسة. ونحدد مع فريقكم مزوّد الاستضافة وموقعه كتابياً قبل التشغيل، ونذكر في العقد أي معالجة خارج المملكة إن وُجدت.',
          },
          {
            q: 'هل تقدمون دعماً فنياً بعد التشغيل؟',
            a: 'نعم. نتفق معكم على اتفاقية مستوى خدمة تحدد ساعات الدعم، وأوقات الاستجابة لكل مستوى من الأعطال، وطريقة التواصل. ونراقب الأنظمة ونحدّثها، ونرسل لكم تقريراً دورياً بما تم إنجازه. ونسعّر الدعم حسب حجم الأنظمة وساعات التغطية المطلوبة، ونوضح ذلك في العرض المكتوب.',
          },
          {
            q: 'هل تعملون مع منشآت غير صحية؟',
            a: 'نعم. نقدّم حلول السحابة وربط الأنظمة والأمن والدعم للمنشآت في مختلف القطاعات داخل المملكة. ولأننا نبني للرعاية الصحية أولاً، نصمم من البداية لربط السجلات الطبية، ونعمل مع مزوّد نظامكم للربط مع منصة نفيس. ونبدأ دائماً بجلسة تعارف وتقييم للأنظمة الحالية قبل تقديم أي عرض سعر.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'ابدأ بتقييم أنظمتك الحالية',
        text: 'جلسة تعارف نفهم فيها أنظمتك وما تحتاجه، ثم خطة مكتوبة.',
        primary: { label: 'اطلب جلسة تعارف', to: 'contact', interest: 'solutions' },
        secondary: { label: 'كل الحلول', to: 'solutions' },
      },
    ],
  },
  en: {
    meta: {
      title: 'IT Solutions and Healthcare Systems Integration | NEXDAN',
      description:
        'IT solutions for Saudi healthcare providers and businesses: cloud, HIS and EMR integration with NPHIES and ERP, cybersecurity and technical support.',
      ogTitle: 'IT for your organisation: cloud, integration, security and support',
    },
    breadcrumb: 'IT solutions',
    h1: 'IT solutions: cloud, systems integration, security and support for your organisation',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead: 'We design and run your technology base: cloud hosting with in-Kingdom options, integration between your systems, and ongoing protection and support.',
        primary: { label: 'Request an introductory call', to: 'contact', interest: 'solutions' },
        secondary: { label: 'How we connect systems', to: 'it', hash: 'integration' },
      },
      {
        kind: 'feature-bento',
        id: 'services',
        heading: 'What we deliver',
        items: [
          { title: 'Cloud and hosting', text: 'Cloud architecture and migration, with in-Kingdom hosting options for sensitive data.' },
          { title: 'Systems integration', tag: 'HIS · EMR', text: 'Connecting your HIS and electronic medical record to ERP and accounting, and supporting NPHIES connectivity with your system vendor.' },
          { title: 'Cybersecurity', text: 'Role-based access, backups and security event monitoring, in line with the Personal Data Protection Law.' },
          { title: 'Support and operations', text: 'System monitoring and updates, and technical support for your team under a written service-level agreement.' },
        ],
      },
      {
        kind: 'visual-aid',
        visual: 'integration-map',
        id: 'integration',
        heading: 'Your systems exchange data through one integration layer',
        intro: 'Instead of moving data between systems by hand, it passes through documented, monitored interfaces.',
        label: 'Illustrative example',
        caption: 'Illustrative diagram. The integration scope is set for each organisation according to its systems and vendors.',
        data: {
          hub: { title: 'Integration layer', text: 'Documented interfaces, and a log of every exchange' },
          nodes: [
            { id: 'his', title: 'Hospital information system', text: 'Appointments and visits' },
            { id: 'emr', title: 'Electronic medical record', text: 'Approved notes' },
            { id: 'erp', title: 'ERP and accounting', text: 'Billing and inventory' },
            { id: 'nphies', title: 'NPHIES', text: 'Eligibility, authorisations and claims', external: true },
            { id: 'fatoora', title: 'Fatoora', text: 'E-invoices', external: true },
          ],
          flows: [
            { to: 'his', label: 'Appointments' },
            { to: 'emr', label: 'Notes' },
            { to: 'erp', label: 'Invoices and payments' },
            { to: 'nphies', label: 'Claims' },
            { to: 'fatoora', label: 'Invoices' },
          ],
          note: 'NPHIES connectivity usually runs through the organisation’s HIS and its vendor.',
        },
      },
      {
        kind: 'mechanism',
        id: 'delivery',
        heading: 'How we work',
        steps: [
          { title: 'Assess your current systems', text: 'We review your systems, data and weak points, and set priorities.' },
          { title: 'A written plan and scope', text: 'A proposed architecture, timeline and price in SAR before work starts.' },
          { title: 'Build and test', text: 'We build, connect and test in a sandbox before anything goes live.' },
          { title: 'Run and support', text: 'We monitor and update your systems and send a regular report of the work done.' },
        ],
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'Questions about IT solutions',
        items: [
          {
            q: 'Do you connect our healthcare system to NPHIES?',
            a: 'We support HIS connectivity to NPHIES together with your system vendor, because the connection usually runs through the system you use. We first review which eligibility, authorisation and claim messages your system supports, then define the integration and testing needed before go-live, and set it out in a written plan.',
          },
          {
            q: 'Is the cloud hosting inside the Kingdom?',
            a: 'We design the architecture for hosting inside the Kingdom where the data requires it, such as health data, which the Personal Data Protection Law classifies as sensitive. We agree the hosting provider and location with your team in writing before go-live, and state any processing outside the Kingdom in the contract.',
          },
          {
            q: 'Do you provide technical support after go-live?',
            a: 'Yes. We agree a service-level agreement with you that sets support hours, response times for each level of fault, and how to reach us. We monitor and update the systems and send a regular report of the work done. Support is priced by system size and the coverage hours you need, as set out in the quote.',
          },
          {
            q: 'Do you work with organisations outside healthcare?',
            a: 'Yes. We offer cloud, systems integration, security and support to organisations in any sector in the Kingdom. Because we build for healthcare first, we design for medical-record integration from the start and work with your system vendor to connect to NPHIES. We always start with an introductory call and an assessment of your current systems before any quote.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'Start with an assessment of your current systems',
        text: 'An introductory call to understand your systems and what you need, then a written plan.',
        primary: { label: 'Request an introductory call', to: 'contact', interest: 'solutions' },
        secondary: { label: 'All solutions', to: 'solutions' },
      },
    ],
  },
} satisfies Bilingual<ItPage>;
