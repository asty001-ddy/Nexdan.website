// Strings for the site shell (header, footer, breadcrumbs, forms, shared component labels).
// Kept apart from content.ts so the page copy can be rewritten without touching the shell.
// Every key exists in both languages. The content agent may move these into content.ts.
import type { Lang } from './content';
import type { RouteKey } from './routes';

type NavItem = { key: RouteKey; label: string; text?: string };

export const shell = {
  ar: {
    brand: 'نيكسدان',
    orgDescription:
      'نيكسدان شركة سعودية تبني ذكاءً اصطناعياً لمراجعة مطالبات التأمين الطبي قبل رفعها على نفيس، ووكلاء إداريين للعيادات، وحلول أعمال متوافقة مع زاتكا.',
    skip: 'تخطَّ إلى المحتوى',
    navLabel: 'القائمة الرئيسية',
    menu: 'القائمة',
    close: 'إغلاق',
    nav: {
      claims: { key: 'claims', label: 'المطالبات' } as NavItem,
      agents: {
        key: 'agents',
        label: 'الوكلاء الأذكياء',
        overview: 'نظرة عامة على الوكلاء',
        items: [
          { key: 'receptionist', label: 'موظف الاستقبال الذكي', text: 'يرد على المكالمات ويحجز المواعيد' },
          { key: 'documentation', label: 'مساعد التوثيق الطبي', text: 'مسودة ملاحظة الزيارة لمراجعة الطبيب' },
          { key: 'followUp', label: 'المتابعة والتذكير', text: 'تذكير المرضى ومراجعة جودة المكالمات' },
        ] as NavItem[],
      },
      solutions: { key: 'solutions', label: 'حلول الأعمال' } as NavItem,
      why: { key: 'saudiAi', label: 'لماذا نيكسدان' } as NavItem,
      about: { key: 'about', label: 'من نحن' } as NavItem,
    },
    cta: 'اطلب عرضاً تجريبياً',
    langSwitch: { label: 'EN', title: 'English', lang: 'en' as Lang },
    breadcrumb: 'مسار التصفح',
    home: 'الرئيسية',
    footer: {
      tagline: 'ذكاء اصطناعي سعودي للصحة والتأمين والأعمال.',
      products: 'المنتجات',
      company: 'الشركة',
      contact: 'تواصل',
      email: 'info@nexdan.sa',
      rights: 'جميع الحقوق محفوظة لنيكسدان.',
      privacy: 'سياسة الخصوصية',
      links: {
        products: ['claims', 'agents', 'receptionist', 'documentation', 'followUp', 'solutions'] as RouteKey[],
        company: ['saudiAi', 'trust', 'about', 'guides'] as RouteKey[],
      },
      credit: 'الشريك التقني: Finova Solutions',
    },
    pageNames: {
      home: 'الرئيسية', claims: 'مراجعة المطالبات', agents: 'الوكلاء الأذكياء', receptionist: 'موظف الاستقبال الذكي',
      documentation: 'مساعد التوثيق الطبي', followUp: 'المتابعة والتذكير', solutions: 'حلول الأعمال', saudiAi: 'لماذا نيكسدان',
      trust: 'الأمان والامتثال', about: 'من نحن', contact: 'اطلب عرضاً تجريبياً', thanks: 'شكراً لك', guides: 'الأدلة',
      guideRejections: 'لماذا تُرفض مطالبات نفيس', privacy: 'سياسة الخصوصية',
    } as Record<RouteKey, string>,
    illustrative: 'مثال توضيحي',
    source: 'المصدر',
    form: {
      name: 'الاسم الكامل',
      org: 'اسم المنشأة',
      role: 'المسمى الوظيفي',
      email: 'البريد الإلكتروني للعمل',
      phone: 'رقم الجوال',
      interest: 'ما الذي يهمك؟',
      interests: ['مراجعة المطالبات', 'موظف الاستقبال الذكي', 'التوثيق الطبي', 'المتابعة والتذكير', 'حلول الأعمال'],
      message: 'رسالتك',
      optional: 'اختياري',
      consent: 'أوافق على أن تتواصل معي نيكسدان بخصوص طلبي، وفق سياسة الخصوصية.',
      submit: 'أرسل الطلب',
      honeypot: 'لا تملأ هذا الحقل',
      mailto: 'أو راسلنا مباشرة على',
      required: 'مطلوب',
    },
  },
  en: {
    brand: 'NEXDAN',
    orgDescription:
      'NEXDAN is a Saudi company building AI that reviews medical insurance claims before they are submitted to NPHIES, administrative AI agents for clinics, and ZATCA-aligned business solutions.',
    skip: 'Skip to content',
    navLabel: 'Main navigation',
    menu: 'Menu',
    close: 'Close',
    nav: {
      claims: { key: 'claims', label: 'Claims' } as NavItem,
      agents: {
        key: 'agents',
        label: 'AI agents',
        overview: 'All AI agents',
        items: [
          { key: 'receptionist', label: 'AI receptionist', text: 'Answers calls and books appointments' },
          { key: 'documentation', label: 'Documentation assistant', text: 'Drafts visit notes for the doctor to review' },
          { key: 'followUp', label: 'Follow-up and reminders', text: 'Reminds patients and reviews call quality' },
        ] as NavItem[],
      },
      solutions: { key: 'solutions', label: 'Solutions' } as NavItem,
      why: { key: 'saudiAi', label: 'Why NEXDAN' } as NavItem,
      about: { key: 'about', label: 'About' } as NavItem,
    },
    cta: 'Request a demo',
    langSwitch: { label: 'ع', title: 'العربية', lang: 'ar' as Lang },
    breadcrumb: 'Breadcrumb',
    home: 'Home',
    footer: {
      tagline: 'Saudi AI for healthcare, insurance and business.',
      products: 'Products',
      company: 'Company',
      contact: 'Contact',
      email: 'info@nexdan.sa',
      rights: 'All rights reserved.',
      privacy: 'Privacy notice',
      links: {
        products: ['claims', 'agents', 'receptionist', 'documentation', 'followUp', 'solutions'] as RouteKey[],
        company: ['saudiAi', 'trust', 'about', 'guides'] as RouteKey[],
      },
      credit: 'Technical partner: Finova Solutions',
    },
    pageNames: {
      home: 'Home', claims: 'Claims review', agents: 'AI agents', receptionist: 'AI receptionist',
      documentation: 'Documentation assistant', followUp: 'Follow-up and reminders', solutions: 'Business solutions', saudiAi: 'Why NEXDAN',
      trust: 'Security and compliance', about: 'About', contact: 'Request a demo', thanks: 'Thank you', guides: 'Guides',
      guideRejections: 'Why NPHIES claims are rejected', privacy: 'Privacy notice',
    } as Record<RouteKey, string>,
    illustrative: 'Illustrative example',
    source: 'Source',
    form: {
      name: 'Full name',
      org: 'Organisation',
      role: 'Job title',
      email: 'Work email',
      phone: 'Mobile number',
      interest: 'What are you interested in?',
      interests: ['Claims review', 'AI receptionist', 'Clinical documentation', 'Follow-up and reminders', 'Business solutions'],
      message: 'Message',
      optional: 'optional',
      consent: 'I agree that NEXDAN may contact me about this request, as set out in the privacy notice.',
      submit: 'Send request',
      honeypot: 'Leave this field empty',
      mailto: 'Or email us at',
      required: 'required',
    },
  },
};

export type Shell = (typeof shell)['ar'];
