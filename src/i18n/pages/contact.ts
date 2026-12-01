// /contact/ — demo / free claims review request. Form labels, placeholders and errors are in site.ts (site[lang].form).
// Response time ("one working day") is a PROPOSAL awaiting owner confirmation.
import type { Bilingual, PageShell, HeroSection, FormSection, MechanismSection, FaqSection } from '../types';
import { contactEmail, terms } from '../site.ts';

export interface ContactPage extends PageShell {
  sections: [HeroSection, FormSection, MechanismSection, FaqSection];
}

export const page = {
  ar: {
    meta: {
      title: 'اطلب عرضاً تجريبياً أو مراجعة مجانية للمطالبات | نيكسدان',
      description:
        'اطلب عرضاً تجريبياً لموظف الاستقبال الذكي أو مراجعة مجانية لمطالباتك المرفوضة وفق قواعد نفيس. نرد خلال يوم عمل واحد، أو راسلنا على info@nexdan.sa',
      ogTitle: 'اطلب عرضاً تجريبياً أو مراجعة مجانية لمطالباتك',
    },
    breadcrumb: 'اطلب عرضاً تجريبياً',
    h1: 'اطلب عرضاً تجريبياً أو مراجعة مجانية لمطالباتك',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead: 'أخبرنا عن منشأتك وبماذا تريد أن تبدأ، ونرتّب معك الخطوة التالية.',
        primary: { label: 'املأ النموذج', to: 'contact', hash: 'form' },
      },
      {
        kind: 'form',
        id: 'form',
        heading: 'بيانات الطلب',
        intro: 'المطلوب أربعة حقول فقط، والباقي اختياري. لا ترسل بيانات مرضى عبر هذا النموذج.',
        submit: 'أرسل الطلب',
        aside: {
          responseTime: 'نرد على كل طلب خلال يوم عمل واحد.',
          emailLead: 'إن كنت تفضّل البريد الإلكتروني، راسلنا على',
          email: contactEmail,
        },
      },
      {
        kind: 'mechanism',
        id: 'next',
        heading: 'ماذا يحدث بعد الإرسال',
        steps: [
          { title: 'نرد خلال يوم عمل واحد', text: 'يصلك بريد من فريقنا لتحديد موعد مناسب للمكالمة.' },
          { title: `مكالمة مدتها ${terms.firstCallMinutes} دقيقة`, text: 'نفهم منشأتك والمشكلة التي تريد البدء بها، ونجيب عن أسئلتك.' },
          {
            title: 'المراجعة أو العرض التجريبي',
            text: 'للمراجعة المجانية نرسل قالب ملف التصدير وطريقة الإرسال الآمنة. وللوكلاء الأذكياء نجهّز عرضاً على خدماتك ومواعيدك.',
          },
        ],
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'قبل أن ترسل',
        items: [
          {
            q: 'هل مراجعة المطالبات مجانية فعلاً؟',
            a: `نعم. نراجع عينة من مطالباتكم المرفوضة مؤخراً، حتى ${terms.reviewSampleMax} مطالبة، ونعيدها مصنّفة حسب رمز الرفض في نفيس مع الفحص الذي كان سيمنع كل رفض. لا رسوم على المراجعة، ولا يترتب عليها أي التزام بالاشتراك بعدها. ونوقّع اتفاقية عدم إفصاح قبل استلام الملف إن طلبتم.`,
          },
          {
            q: 'هل نرسل ملف المطالبات من خلال هذا النموذج؟',
            a: 'لا. هذا النموذج لطلب المراجعة أو العرض فقط، ولا يقبل الملفات. بعد المكالمة نرسل لكم قالب ملف التصدير دون بيانات المرضى، ونتفق على قناة إرسال آمنة، ونوقّع اتفاقية عدم إفصاح قبل استلام أي ملف إن طلبتم. ونحذف الملف بعد تسليم النتائج.',
          },
          {
            q: 'هل يلزم أن أكون مسؤولاً في المنشأة لأطلب عرضاً؟',
            a: 'لا. يكفي أن تكون من فريق المنشأة، طبيباً أو مديراً أو من فريق المطالبات أو تقنية المعلومات. نسألك عن المسمى الوظيفي لنجهّز المكالمة المناسبة، فمدير دورة الإيرادات يحتاج تفاصيل مختلفة عن مدير العيادة أو مدير تقنية المعلومات. ونرحب بانضمام زملائك إلى المكالمة.',
          },
        ],
      },
    ],
  },
  en: {
    meta: {
      title: 'Request a Demo or a Free Claims Review | NEXDAN',
      description:
        'Request an AI receptionist demo or a free review of your rejected NPHIES claims. We reply within one working day, or email us at info@nexdan.sa',
      ogTitle: 'Request a demo or a free review of your claims',
    },
    breadcrumb: 'Request a demo',
    h1: 'Request a demo or a free review of your claims',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead: 'Tell us about your organisation and what you would like to start with, and we will arrange the next step with you.',
        primary: { label: 'Fill in the form', to: 'contact', hash: 'form' },
      },
      {
        kind: 'form',
        id: 'form',
        heading: 'Your request',
        intro: 'Only four fields are required; the rest are optional. Please do not send patient data through this form.',
        submit: 'Send request',
        aside: {
          responseTime: 'We reply to every request within one working day.',
          emailLead: 'Prefer email? Write to',
          email: contactEmail,
        },
      },
      {
        kind: 'mechanism',
        id: 'next',
        heading: 'What happens after you send it',
        steps: [
          { title: 'We reply within one working day', text: 'Our team emails you to arrange a convenient time for a call.' },
          { title: `A ${terms.firstCallMinutes}-minute call`, text: 'We learn about your organisation and the problem you want to start with, and answer your questions.' },
          {
            title: 'The review or the demo',
            text: 'For the free review, we send the export template and a secure way to send it. For the AI agents, we prepare a demo on your services and schedule.',
          },
        ],
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'Before you send',
        items: [
          {
            q: 'Is the free claims review really free?',
            a: `Yes. We review a sample of your recently rejected claims, up to ${terms.reviewSampleMax}, and return them sorted by NPHIES rejection code with the check that would have prevented each rejection. There is no fee for the review, and it does not commit you to subscribe afterwards. We sign a non-disclosure agreement before receiving the file if you ask.`,
          },
          {
            q: 'Do we send the claims file through this form?',
            a: 'No. This form is only for requesting a review or a demo, and it does not accept files. After the call we send you an export template without patient data, agree a secure channel, and sign a non-disclosure agreement before receiving any file if you ask. We delete the file after delivering the findings.',
          },
          {
            q: 'Do I need to be a senior manager to request a demo?',
            a: 'No. Anyone on the organisation’s team can ask: a doctor, a manager, or someone in claims or IT. We ask for your job title so we can prepare the right call, because a revenue cycle manager needs different detail from a clinic manager or an IT manager. Colleagues are welcome to join the call.',
          },
        ],
      },
    ],
  },
} satisfies Bilingual<ContactPage>;
