// /contact/thanks/ — noindex. Peak-end rule: confirm, say exactly what happens next, offer one useful thing to read.
import type { Bilingual, PageShell, HeroSection, MechanismSection, LinkListSection } from '../types';
import { contactEmail, terms } from '../site.ts';

export interface ThanksPage extends PageShell {
  sections: [HeroSection, MechanismSection, LinkListSection];
}

export const page = {
  ar: {
    meta: {
      title: 'استلمنا طلبك | نيكسدان',
      description:
        'شكراً لتواصلك مع نيكسدان. استلمنا طلبك، وسنرد على بريدك الإلكتروني خلال يوم عمل واحد لتحديد موعد المكالمة. هذه الصفحة تشرح ما يحدث بعد ذلك خطوة بخطوة.',
      ogTitle: 'استلمنا طلبك',
      noindex: true,
    },
    breadcrumb: 'استلمنا طلبك',
    h1: 'استلمنا طلبك، شكراً لك',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead: `سنرد على بريدك الإلكتروني خلال يوم عمل واحد. إن لم يصلك ردنا، تحقق من مجلد الرسائل غير المرغوبة، أو راسلنا على ${contactEmail}`,
        primary: { label: 'اقرأ دليل أسباب رفض المطالبات', to: 'guideRejections' },
        secondary: { label: 'العودة إلى الرئيسية', to: 'home' },
      },
      {
        kind: 'mechanism',
        id: 'next',
        heading: 'ما يحدث الآن',
        steps: [
          { title: 'نراجع طلبك', text: 'يقرأ فريقنا طلبك ويحدد الشخص المناسب للرد عليه.' },
          { title: 'نرد خلال يوم عمل واحد', text: 'يصلك بريد منا لتحديد موعد المكالمة.' },
          { title: `مكالمة مدتها ${terms.firstCallMinutes} دقيقة`, text: 'نتفق فيها على الخطوة التالية: المراجعة المجانية أو العرض التجريبي.' },
        ],
      },
      {
        kind: 'link-list',
        id: 'read',
        heading: 'إلى أن نتحدث',
        items: [
          {
            title: 'لماذا تُرفض مطالبات نفيس وكيف تمنعها',
            text: 'دليل مفصّل بالرموز الرسمية الـ71 لأسباب الرفض، والفحص الذي يمنع كل مجموعة منها.',
            to: 'guideRejections',
          },
          {
            title: 'الأمان والامتثال',
            text: 'أين تُستضاف البيانات، ومن يصل إليها، وما حدود الذكاء الاصطناعي في منتجاتنا.',
            to: 'trust',
          },
        ],
      },
    ],
  },
  en: {
    meta: {
      title: 'Your request has arrived | NEXDAN',
      description:
        'Thank you for contacting NEXDAN. We have your request and will reply to your email within one working day to arrange a call. This page explains what happens next.',
      ogTitle: 'Your request has arrived',
      noindex: true,
    },
    breadcrumb: 'Request received',
    h1: 'Your request has arrived. Thank you.',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead: `We will reply to your email within one working day. If you do not see our reply, check your spam folder or write to ${contactEmail}`,
        primary: { label: 'Read the claim rejections guide', to: 'guideRejections' },
        secondary: { label: 'Back to the home page', to: 'home' },
      },
      {
        kind: 'mechanism',
        id: 'next',
        heading: 'What happens now',
        steps: [
          { title: 'We read your request', text: 'Our team reads it and decides who is best placed to reply.' },
          { title: 'We reply within one working day', text: 'You receive an email from us to arrange the call.' },
          { title: `A ${terms.firstCallMinutes}-minute call`, text: 'We agree the next step together: the free review or the demo.' },
        ],
      },
      {
        kind: 'link-list',
        id: 'read',
        heading: 'Until we speak',
        items: [
          {
            title: 'Why NPHIES claims are rejected, and how to prevent it',
            text: 'A detailed guide to the 71 official rejection reason codes and the check that prevents each group.',
            to: 'guideRejections',
          },
          {
            title: 'Security and compliance',
            text: 'Where data is hosted, who can reach it, and the limits of AI in our products.',
            to: 'trust',
          },
        ],
      },
    ],
  },
} satisfies Bilingual<ThanksPage>;
