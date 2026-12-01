// Shared copy for the whole site: nav, footer, CTAs, form, 404 and small labels.
// Arabic is written first; English is adapted from it. Both have identical keys
// (enforced by `satisfies Bilingual<SiteCopy>`).
//
// The technical partner is deliberately not named here, footer included (see CLAUDE.md for where it may appear).
import type { Bilingual, Interest, Company, CompanyLabels, MenuGroup } from './types';
import type { RouteKey } from './routes';

/**
 * Offer terms used in copy across pages. These are PROPOSALS awaiting owner confirmation
 * (see /home/claude/nexdan-work/content-notes.md). Change them here and every page follows.
 */
export const terms = {
  /** Maximum number of recently rejected claims in the free review sample. */
  reviewSampleMax: 100,
  /** Working days from receiving a complete de-identified file to the findings call. */
  reviewTurnaroundDays: 5,
  /** Reply to a website request. */
  responseWorkingDays: 1,
  /** Length of the first call. */
  firstCallMinutes: 30,
  /** Months a single-branch pilot runs. */
  pilotMonths: 3,
} as const;

export const contactEmail = 'info@nexdan.sa';
/** Public origin, no trailing slash. Comes from `site` in astro.config.mjs (env SITE_URL, default https://nexdan.sa). */
export const siteUrl: string = (import.meta.env.SITE ?? 'https://nexdan.sa').replace(/\/+$/, '');

/**
 * Local company details (BRIEF-v2). All empty until the owner sends them.
 * Footer, contact page, Organization schema and the floating WhatsApp button render only the fields that are set.
 */
export const company: Company = {
  legalNameAr: '', // TODO(owner): registered Arabic name
  legalNameEn: '', // TODO(owner): registered English name
  cr: '', // TODO(owner): Commercial Registration number
  city: { ar: '', en: '' }, // TODO(owner): e.g. { ar: 'جدة', en: 'Jeddah' }
  address: { ar: '', en: '' }, // TODO(owner)
  phone: '', // TODO(owner): E.164, e.g. +9665XXXXXXXX
  whatsapp: '', // TODO(owner): digits only for wa.me, e.g. 9665XXXXXXXX
  whatsappMessage: {
    ar: 'السلام عليكم، أود معرفة المزيد عن حلول نيكسدان.',
    en: 'Hello, I would like to know more about NEXDAN’s solutions.',
  },
};

export interface NavLink {
  key: RouteKey;
  label: string;
  text?: string;
}

export interface SiteCopy {
  brand: string;
  brandLatin: string;
  fullName: string;
  /** The single entity description. Reuse verbatim in footer, Organization schema, llms.txt, About and directories. */
  orgDescription: string;
  tagline: string;
  skip: string;
  nav: {
    label: string;
    menu: string;
    close: string;
    claims: NavLink;
    agents: NavLink & { overview: string; items: NavLink[] };
    solutions: NavLink;
    why: NavLink;
    about: NavLink;
  };
  /** v2 nav: AI mega-menu, Solutions and About dropdowns. The old `nav` stays until the new Header ships. */
  menus: {
    ai: MenuGroup;
    solutions: MenuGroup;
    about: MenuGroup;
    why: NavLink;
  };
  companyLabels: CompanyLabels;
  cta: {
    primary: string;
    claims: string;
    guide: string;
    contact: string;
    /** Quiet text link beside the header's primary button (wide screens only). */
    headerSecondary: string;
  };
  langSwitch: { label: string; title: string; lang: 'ar' | 'en'; hreflang: string };
  breadcrumb: { label: string; home: string };
  footer: {
    columns: { title: string; links: NavLink[] }[];
    contactTitle: string;
    email: string;
    emailNote: string;
    rights: string;
    jurisdiction: string;
  };
  labels: {
    illustrative: string;
    illustrativeScreen: string;
    exampleValue: string;
    source: string;
    sources: string;
    lastReviewed: string;
    officialText: string;
    currency: string;
    perMonth: string;
    perYear: string;
    externalLink: string;
  };
  form: {
    name: { label: string; placeholder: string; autocomplete: string };
    org: { label: string; placeholder: string; autocomplete: string };
    role: { label: string; placeholder: string; autocomplete: string };
    email: { label: string; placeholder: string; autocomplete: string; hint: string };
    phone: { label: string; placeholder: string; autocomplete: string; hint: string };
    interest: { label: string; placeholder: string; options: { value: string; label: string }[] };
    message: { label: string; placeholder: string };
    optional: string;
    required: string;
    honeypot: string;
    privacyLine: string;
    privacyLinkLabel: string;
    sending: string;
    success: string;
    errors: {
      summary: string;
      required: string;
      email: string;
      phone: string;
      tooLong: string;
      network: string;
      nameRequired: string;
      orgRequired: string;
      emailRequired: string;
      interestRequired: string;
    };
    /** Submit label per chosen interest, so the button repeats the CTA the visitor clicked. */
    submitBy: Record<Interest, string>;
    /** Microcopy under the submit button: what happens next and the response time. */
    next: string;
    /** Prefilled message when the visitor arrives from the claims calculator; {n} = their figure. */
    calculatorMessage: string;
    mailtoLead: string;
    mailtoSubject: string;
  };
  notFound: {
    title: string;
    h1: string;
    text: string;
    links: NavLink[];
  };
}

export const site = {
  ar: {
    brand: 'نيكسدان',
    brandLatin: 'NEXDAN',
    fullName: 'Next Digital Advancement Network',
    orgDescription:
      'نيكسدان شركة سعودية بقيادة أطباء سعوديين، تبني ذكاءً اصطناعياً يراجع مطالبات التأمين الطبي وفق قواعد نفيس قبل رفعها، ووكلاء أذكياء للمهام الإدارية في العيادات، وحلول أعمال متوافقة مع متطلبات زاتكا.',
    tagline: 'ذكاء اصطناعي سعودي للمنشآت الصحية والأعمال',
    skip: 'انتقل إلى المحتوى الرئيسي',
    nav: {
      label: 'القائمة الرئيسية',
      menu: 'القائمة',
      close: 'إغلاق القائمة',
      claims: { key: 'claims', label: 'المطالبات' },
      agents: {
        key: 'agents',
        label: 'الوكلاء الأذكياء',
        overview: 'كل الوكلاء الأذكياء',
        items: [
          { key: 'receptionist', label: 'موظف الاستقبال الذكي', text: 'يرد على المكالمات وواتساب ويحجز المواعيد' },
          { key: 'documentation', label: 'مساعد التوثيق الطبي', text: 'يكتب مسودة ملاحظة الزيارة ليراجعها الطبيب' },
          { key: 'followUp', label: 'المتابعة والتذكير', text: 'يذكّر المرضى بمواعيدهم ويراجع جودة المكالمات' },
        ],
      },
      solutions: { key: 'solutions', label: 'حلول الأعمال' },
      why: { key: 'saudiAi', label: 'لماذا نيكسدان' },
      about: { key: 'about', label: 'من نحن' },
    },
    menus: {
      ai: {
        label: 'الذكاء الاصطناعي',
        key: 'agents',
        items: [
          { key: 'claims', label: 'مراجعة المطالبات', text: 'فحص كل مطالبة وفق قواعد نفيس قبل رفعها', preview: 'claims-mini' },
          { key: 'receptionist', label: 'موظف الاستقبال الذكي', text: 'يرد على المكالمات وواتساب ويحجز المواعيد', preview: 'receptionist-mini' },
          { key: 'documentation', label: 'التوثيق الطبي', text: 'مسودة ملاحظة الزيارة يعتمدها الطبيب', preview: 'documentation-mini' },
          { key: 'followUp', label: 'متابعة المرضى', text: 'تذكير بالمواعيد ومراجعة جودة المكالمات', preview: 'follow-up-mini' },
        ],
        overview: { key: 'agents', label: 'كل حلول الذكاء الاصطناعي', text: 'الذكاء الاصطناعي للرعاية الصحية', preview: 'hub-mini' },
      },
      solutions: {
        label: 'الحلول',
        key: 'solutions',
        items: [
          { key: 'software', label: 'البرمجيات والفوترة الإلكترونية', text: 'أنظمة مخصصة وERP وربط مع منصة فاتورة', preview: 'software-mini' },
          { key: 'it', label: 'حلول تقنية المعلومات', text: 'الحوسبة السحابية وربط الأنظمة والأمن والدعم', preview: 'it-mini' },
          { key: 'iot', label: 'إنترنت الأشياء', text: 'مراقبة الأجهزة وسلسلة التبريد والمرافق', preview: 'iot-mini' },
        ],
        overview: { key: 'solutions', label: 'كل الحلول', preview: 'hub-mini' },
      },
      about: {
        label: 'من نحن',
        key: 'about',
        items: [
          { key: 'about', label: 'عن نيكسدان', text: 'قصتنا ورسالتنا وشريكنا التقني' },
          { key: 'about', hash: 'founders', label: 'المؤسسون', text: 'أطباء سعوديون وشريك تقني' },
          { key: 'founderWisam', label: 'د. وسام' },
          { key: 'founderAbdulRahman', label: 'د. عبدالرحمن' },
          { key: 'founderAstafa', label: 'Astafa Ali' },
        ],
        overview: { key: 'trust', label: 'الأمان والامتثال' },
      },
      why: { key: 'saudiAi', label: 'لماذا نيكسدان' },
    },
    companyLabels: {
      legalName: 'الاسم النظامي',
      cr: 'رقم السجل التجاري',
      city: 'المدينة',
      address: 'العنوان',
      phone: 'الهاتف',
      whatsapp: 'واتساب',
      whatsappButton: 'تواصل معنا عبر واتساب',
    },
    cta: {
      primary: 'اطلب عرضاً تجريبياً',
      claims: 'اطلب مراجعة مجانية لمطالباتك',
      guide: 'اقرأ دليل أسباب رفض المطالبات',
      contact: 'تواصل معنا',
      headerSecondary: 'مراجعة مجانية للمطالبات',
    },
    langSwitch: { label: 'EN', title: 'English', lang: 'en', hreflang: 'en' },
    breadcrumb: { label: 'مسار التصفح', home: 'الرئيسية' },
    footer: {
      columns: [
        {
          title: 'الذكاء الاصطناعي',
          links: [
            { key: 'claims', label: 'مراجعة المطالبات' },
            { key: 'receptionist', label: 'موظف الاستقبال الذكي' },
            { key: 'documentation', label: 'التوثيق الطبي' },
            { key: 'followUp', label: 'متابعة المرضى' },
            { key: 'agents', label: 'كل حلول الذكاء الاصطناعي' },
          ],
        },
        {
          title: 'الحلول',
          links: [
            { key: 'software', label: 'البرمجيات والفوترة الإلكترونية' },
            { key: 'it', label: 'حلول تقنية المعلومات' },
            { key: 'iot', label: 'إنترنت الأشياء' },
            { key: 'solutions', label: 'كل الحلول' },
          ],
        },
        {
          title: 'الشركة',
          links: [
            { key: 'saudiAi', label: 'لماذا نيكسدان' },
            { key: 'trust', label: 'الأمان والامتثال' },
            { key: 'about', label: 'من نحن' },
            { key: 'contact', label: 'اطلب عرضاً تجريبياً' },
          ],
        },
        {
          title: 'الأدلة',
          links: [
            { key: 'guideRejections', label: 'لماذا تُرفض مطالبات نفيس' },
            { key: 'guides', label: 'كل الأدلة' },
          ],
        },
        {
          title: 'السياسات',
          links: [{ key: 'privacy', label: 'إشعار الخصوصية' }],
        },
      ],
      contactTitle: 'راسلنا',
      email: contactEmail,
      emailNote: 'نرد على الرسائل خلال يوم عمل واحد.',
      rights: '© {year} نيكسدان. جميع الحقوق محفوظة.',
      jurisdiction: 'شركة سعودية تخدم المنشآت في المملكة العربية السعودية.',
    },
    labels: {
      illustrative: 'مثال توضيحي',
      illustrativeScreen: 'شاشة توضيحية',
      exampleValue: 'قيمة على سبيل المثال',
      source: 'المصدر',
      sources: 'المصادر',
      lastReviewed: 'آخر مراجعة',
      officialText: 'النص الرسمي',
      currency: 'ريال',
      perMonth: 'شهرياً',
      perYear: 'سنوياً',
      externalLink: 'يفتح في نافذة جديدة',
    },
    form: {
      name: { label: 'الاسم', placeholder: 'مثال: نورة العتيبي', autocomplete: 'name' },
      org: { label: 'اسم المنشأة', placeholder: 'مثال: مجمع طبي في الرياض', autocomplete: 'organization' },
      role: { label: 'المسمى الوظيفي', placeholder: 'مثال: مدير دورة الإيرادات', autocomplete: 'organization-title' },
      email: {
        label: 'البريد الإلكتروني للعمل',
        placeholder: 'name@clinic.sa',
        autocomplete: 'email',
        hint: 'نرسل الرد على هذا البريد.',
      },
      phone: {
        label: 'رقم الجوال',
        placeholder: '05XXXXXXXX',
        autocomplete: 'tel',
        hint: 'لا نتصل إلا إذا أخبرتنا أن الاتصال أنسب لك.',
      },
      interest: {
        label: 'بماذا تودّ أن نبدأ؟',
        placeholder: 'اختر واحداً',
        options: [
          { value: 'claims-review', label: 'مراجعة مجانية للمطالبات المرفوضة' },
          { value: 'receptionist', label: 'موظف الاستقبال الذكي' },
          { value: 'documentation', label: 'مساعد التوثيق الطبي' },
          { value: 'follow-up', label: 'المتابعة والتذكير ومراجعة المكالمات' },
          { value: 'solutions', label: 'البرمجيات أو تقنية المعلومات أو إنترنت الأشياء' },
          { value: 'other', label: 'أمر آخر' },
        ],
      },
      message: {
        label: 'رسالتك',
        placeholder: 'مثال: لدينا 3 فروع، وأغلب المطالبات المرفوضة عندنا سببها الموافقة المسبقة.',
      },
      optional: 'اختياري',
      required: 'مطلوب',
      honeypot: 'اترك هذا الحقل فارغاً',
      privacyLine: 'نستخدم بياناتك للرد على طلبك فقط، ولا نشاركها لأغراض تسويقية. لا ترسل بيانات مرضى عبر هذا النموذج.',
      privacyLinkLabel: 'اقرأ إشعار الخصوصية',
      sending: 'جارٍ الإرسال',
      success: 'استلمنا طلبك، وسنرد على بريدك خلال يوم عمل واحد.',
      errors: {
        summary: 'راجع الحقول المحددة ثم أرسل الطلب مرة أخرى.',
        required: 'هذا الحقل مطلوب.',
        email: 'اكتب بريداً إلكترونياً صحيحاً، مثل name@clinic.sa',
        phone: 'اكتب رقم جوال سعودي بصيغة صحيحة، مثل 05XXXXXXXX أو ‎+9665XXXXXXXX',
        tooLong: 'النص أطول من الحد المسموح، فاختصره قليلاً.',
        network: 'تعذّر إرسال الطلب بسبب مشكلة في الاتصال. بياناتك محفوظة في النموذج، فأعد المحاولة أو راسلنا على info@nexdan.sa',
        nameRequired: 'اكتب اسمك.',
        orgRequired: 'اكتب اسم المنشأة.',
        emailRequired: 'اكتب بريدك الإلكتروني للعمل لنرسل إليه الرد.',
        interestRequired: 'اختر ما تودّ أن نبدأ به.',
      },
      submitBy: {
        'claims-review': 'اطلب المراجعة المجانية',
        receptionist: 'اطلب العرض التجريبي',
        documentation: 'اطلب العرض التجريبي',
        'follow-up': 'اطلب العرض التجريبي',
        solutions: 'اطلب فحص الجاهزية المجاني',
        other: 'أرسل الطلب',
      },
      next: `بعد الإرسال نرد على بريدك خلال يوم عمل واحد لنحدد معك مكالمة مدتها ${terms.firstCallMinutes} دقيقة. لا يترتب على الطلب أي التزام.`,
      calculatorMessage: 'لدينا نحو {n} من المطالبات المرفوضة شهرياً، بحسب الأرقام التي أدخلناها في حاسبة الموقع.',
      mailtoLead: 'إن كنت تفضّل البريد الإلكتروني، راسلنا على',
      mailtoSubject: 'طلب عرض تجريبي من موقع نيكسدان',
    },
    notFound: {
      title: 'الصفحة غير موجودة | نيكسدان',
      h1: 'لم نجد هذه الصفحة',
      text: 'ربما تغيّر الرابط أو حُذفت الصفحة. قد تجد ما تبحث عنه هنا:',
      links: [
        { key: 'home', label: 'الرئيسية' },
        { key: 'claims', label: 'فحص المطالبات قبل الرفع' },
        { key: 'agents', label: 'الذكاء الاصطناعي' },
        { key: 'contact', label: 'اطلب عرضاً تجريبياً' },
      ],
    },
  },
  en: {
    brand: 'NEXDAN',
    brandLatin: 'NEXDAN',
    fullName: 'Next Digital Advancement Network',
    orgDescription:
      'NEXDAN is a Saudi company led by Saudi doctors that builds AI to check medical insurance claims against NPHIES rules before submission, administrative AI agents for clinics, and ZATCA-aligned business solutions.',
    tagline: 'Saudi AI for healthcare providers and business',
    skip: 'Skip to content',
    nav: {
      label: 'Main navigation',
      menu: 'Menu',
      close: 'Close menu',
      claims: { key: 'claims', label: 'Claims' },
      agents: {
        key: 'agents',
        label: 'AI agents',
        overview: 'All AI agents',
        items: [
          { key: 'receptionist', label: 'AI receptionist', text: 'Answers calls and WhatsApp, and books appointments' },
          { key: 'documentation', label: 'Documentation assistant', text: 'Drafts the visit note for the doctor to review' },
          { key: 'followUp', label: 'Follow-up and reminders', text: 'Reminds patients and reviews call quality' },
        ],
      },
      solutions: { key: 'solutions', label: 'Business solutions' },
      why: { key: 'saudiAi', label: 'Why NEXDAN' },
      about: { key: 'about', label: 'About' },
    },
    menus: {
      ai: {
        label: 'AI',
        key: 'agents',
        items: [
          { key: 'claims', label: 'Claims review', text: 'Every claim checked against NPHIES rules before submission', preview: 'claims-mini' },
          { key: 'receptionist', label: 'AI receptionist', text: 'Answers calls and WhatsApp, and books appointments', preview: 'receptionist-mini' },
          { key: 'documentation', label: 'Clinical documentation', text: 'A draft visit note the doctor approves', preview: 'documentation-mini' },
          { key: 'followUp', label: 'Patient follow-up', text: 'Appointment reminders and call quality review', preview: 'follow-up-mini' },
        ],
        overview: { key: 'agents', label: 'All AI solutions', text: 'AI for healthcare', preview: 'hub-mini' },
      },
      solutions: {
        label: 'Solutions',
        key: 'solutions',
        items: [
          { key: 'software', label: 'Software and e-invoicing', text: 'Custom systems, ERP and Fatoora integration', preview: 'software-mini' },
          { key: 'it', label: 'IT solutions', text: 'Cloud, systems integration, security and support', preview: 'it-mini' },
          { key: 'iot', label: 'IoT', text: 'Equipment, cold chain and facility monitoring', preview: 'iot-mini' },
        ],
        overview: { key: 'solutions', label: 'All solutions', preview: 'hub-mini' },
      },
      about: {
        label: 'About',
        key: 'about',
        items: [
          { key: 'about', label: 'About NEXDAN', text: 'Our story, mission and technical partner' },
          { key: 'about', hash: 'founders', label: 'Founders', text: 'Saudi doctors and a technical partner' },
          { key: 'founderWisam', label: 'Dr Wisam' },
          { key: 'founderAbdulRahman', label: 'Dr Abdul Rahman' },
          { key: 'founderAstafa', label: 'Astafa Ali' },
        ],
        overview: { key: 'trust', label: 'Security and compliance' },
      },
      why: { key: 'saudiAi', label: 'Why NEXDAN' },
    },
    companyLabels: {
      legalName: 'Registered name',
      cr: 'Commercial Registration',
      city: 'City',
      address: 'Address',
      phone: 'Phone',
      whatsapp: 'WhatsApp',
      whatsappButton: 'Message us on WhatsApp',
    },
    cta: {
      primary: 'Request a demo',
      claims: 'Request a free claims review',
      guide: 'Read the claim rejections guide',
      contact: 'Contact us',
      headerSecondary: 'Free claims review',
    },
    langSwitch: { label: 'ع', title: 'العربية', lang: 'ar', hreflang: 'ar-SA' },
    breadcrumb: { label: 'Breadcrumb', home: 'Home' },
    footer: {
      columns: [
        {
          title: 'AI',
          links: [
            { key: 'claims', label: 'Claims review' },
            { key: 'receptionist', label: 'AI receptionist' },
            { key: 'documentation', label: 'Clinical documentation' },
            { key: 'followUp', label: 'Patient follow-up' },
            { key: 'agents', label: 'All AI solutions' },
          ],
        },
        {
          title: 'Solutions',
          links: [
            { key: 'software', label: 'Software and e-invoicing' },
            { key: 'it', label: 'IT solutions' },
            { key: 'iot', label: 'IoT' },
            { key: 'solutions', label: 'All solutions' },
          ],
        },
        {
          title: 'Company',
          links: [
            { key: 'saudiAi', label: 'Why NEXDAN' },
            { key: 'trust', label: 'Security and compliance' },
            { key: 'about', label: 'About' },
            { key: 'contact', label: 'Request a demo' },
          ],
        },
        {
          title: 'Resources',
          links: [
            { key: 'guideRejections', label: 'Why NPHIES claims are rejected' },
            { key: 'guides', label: 'All guides' },
          ],
        },
        {
          title: 'Legal',
          links: [{ key: 'privacy', label: 'Privacy notice' }],
        },
      ],
      contactTitle: 'Email us',
      email: contactEmail,
      emailNote: 'We reply within one working day.',
      rights: '© {year} NEXDAN. All rights reserved.',
      jurisdiction: 'A Saudi company serving organisations in the Kingdom of Saudi Arabia.',
    },
    labels: {
      illustrative: 'Illustrative example',
      illustrativeScreen: 'Illustrative screen',
      exampleValue: 'Example value',
      source: 'Source',
      sources: 'Sources',
      lastReviewed: 'Last reviewed',
      officialText: 'Official wording',
      currency: 'SAR',
      perMonth: 'per month',
      perYear: 'per year',
      externalLink: 'opens in a new tab',
    },
    form: {
      name: { label: 'Name', placeholder: 'e.g. Noura Al-Otaibi', autocomplete: 'name' },
      org: { label: 'Clinic or company', placeholder: 'e.g. a medical complex in Riyadh', autocomplete: 'organization' },
      role: { label: 'Job title', placeholder: 'e.g. Revenue cycle manager', autocomplete: 'organization-title' },
      email: {
        label: 'Work email',
        placeholder: 'name@clinic.sa',
        autocomplete: 'email',
        hint: 'We reply to this address.',
      },
      phone: {
        label: 'Mobile number',
        placeholder: '05XXXXXXXX',
        autocomplete: 'tel',
        hint: 'We only call if you tell us a call suits you better.',
      },
      interest: {
        label: 'What would you like to start with?',
        placeholder: 'Choose one',
        options: [
          { value: 'claims-review', label: 'Free review of rejected claims' },
          { value: 'receptionist', label: 'AI receptionist' },
          { value: 'documentation', label: 'Documentation assistant' },
          { value: 'follow-up', label: 'Follow-up, reminders and call review' },
          { value: 'solutions', label: 'Software, IT or IoT' },
          { value: 'other', label: 'Something else' },
        ],
      },
      message: {
        label: 'Message',
        placeholder: 'e.g. We have 3 branches, and most of our rejections are about prior authorisation.',
      },
      optional: 'optional',
      required: 'required',
      honeypot: 'Leave this field empty',
      privacyLine: 'We use your details only to reply to your request and never share them for marketing. Please do not send patient data through this form.',
      privacyLinkLabel: 'Read the privacy notice',
      sending: 'Sending',
      success: 'Your request has arrived. We will reply to your email within one working day.',
      errors: {
        summary: 'Check the highlighted fields and send again.',
        required: 'This field is required.',
        email: 'Enter a valid email address, such as name@clinic.sa',
        phone: 'Enter a Saudi mobile number, such as 05XXXXXXXX or +9665XXXXXXXX',
        tooLong: 'This is longer than allowed. Please shorten it.',
        network: 'Your request did not arrive because of a connection problem. Your details are still in the form; try again or email info@nexdan.sa',
        nameRequired: 'Enter your name.',
        orgRequired: 'Enter your clinic or company name.',
        emailRequired: 'Enter your work email so we can reply.',
        interestRequired: 'Choose what you would like to start with.',
      },
      submitBy: {
        'claims-review': 'Request the free review',
        receptionist: 'Request the demo',
        documentation: 'Request the demo',
        'follow-up': 'Request the demo',
        solutions: 'Request the free readiness check',
        other: 'Send request',
      },
      next: `After you send it, we reply to your email within one working day to arrange a ${terms.firstCallMinutes}-minute call. The request commits you to nothing.`,
      calculatorMessage: 'We have about {n} rejected claims a month, from the figures we entered in the site calculator.',
      mailtoLead: 'Prefer email? Write to',
      mailtoSubject: 'Demo request from the NEXDAN website',
    },
    notFound: {
      title: 'Page not found | NEXDAN',
      h1: 'We could not find this page',
      text: 'The link may have changed or the page may have been removed. You may find what you are looking for here:',
      links: [
        { key: 'home', label: 'Home' },
        { key: 'claims', label: 'Pre-submission claims check' },
        { key: 'agents', label: 'AI for healthcare' },
        { key: 'contact', label: 'Request a demo' },
      ],
    },
  },
} satisfies Bilingual<SiteCopy>;

export type Site = SiteCopy;
