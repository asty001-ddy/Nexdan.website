// "Related pages" links shown at the end of product, trust and guide pages (SEO agent).
// They join the pages that answer each other's next question: claims ↔ guide, agents ↔ trust,
// each agent ↔ its siblings. The map is language-independent; the labels are per language with
// identical keys (enforced by `satisfies Bilingual<RelatedCopy>`). Change a label here and every
// page that links to that target follows.
import type { Bilingual } from './types';
import type { RouteKey } from './routes';

export type RelatedTarget = 'claims' | 'guideRejections' | 'agents' | 'receptionist' | 'documentation' | 'followUp' | 'solutions' | 'saudiAi' | 'trust' | 'about' | 'contact' | 'software' | 'it' | 'iot';

/** Which pages each page links to, in display order (three at most). */
export const relatedMap: Partial<Record<RouteKey, RelatedTarget[]>> = {
  claims: ['guideRejections', 'documentation', 'trust'],
  agents: ['claims', 'trust', 'saudiAi'],
  receptionist: ['followUp', 'documentation', 'trust'],
  documentation: ['guideRejections', 'receptionist', 'trust'],
  followUp: ['receptionist', 'documentation', 'trust'],
  solutions: ['software', 'it', 'iot'],
  software: ['it', 'iot', 'trust'],
  it: ['software', 'iot', 'trust'],
  iot: ['it', 'software', 'saudiAi'],
  saudiAi: ['claims', 'agents', 'about'],
  trust: ['claims', 'receptionist', 'documentation'],
  about: ['claims', 'agents', 'guideRejections'],
  guides: ['claims', 'documentation'],
  guideRejections: ['claims', 'documentation', 'trust'],
  privacy: ['trust', 'contact'],
};


export interface RelatedCopy {
  heading: string;
  pages: Record<RelatedTarget, { title: string; text: string }>;
}

export const related = {
  ar: {
    heading: 'صفحات ذات صلة',
    pages: {
      claims: { title: 'فحص المطالبات قبل الرفع', text: 'نفحص كل مطالبة وفق قواعد نفيس (NPHIES) قبل رفعها، وتظهر كل ملاحظة مع رمز الرفض المتوقع وطريقة تصحيحها.' },
      guideRejections: { title: 'لماذا تُرفض مطالبات نفيس', text: 'دليل بالرموز الرسمية الـ71 لأسباب الرفض، والفرق بين خطأ نفيس ورفض شركة التأمين، وقائمة فحص قبل الرفع.' },
      agents: { title: 'الذكاء الاصطناعي للرعاية الصحية', text: 'مراجعة المطالبات، وموظف الاستقبال الذكي، والتوثيق الطبي، ومتابعة المرضى، بنطاق إداري مكتوب لكل حل.' },
      receptionist: { title: 'موظف الاستقبال الذكي', text: 'يرد على مكالمات العيادة ورسائل واتساب، ويحجز المواعيد، ويحوّل كل سؤال طبي إلى فريقكم.' },
      documentation: { title: 'مساعد التوثيق الطبي', text: 'يكتب مسودة ملاحظة الزيارة من حوار الطبيب والمريض، وينبّه إلى الحقول الناقصة قبل أن تصبح سبب رفض.' },
      followUp: { title: 'المتابعة والتذكير', text: 'يذكّر المرضى بمواعيدهم عبر واتساب والمكالمات، ويعرض المواعيد الملغاة على قائمة الانتظار.' },
      solutions: { title: 'الحلول', text: 'البرمجيات والفوترة الإلكترونية، وتقنية المعلومات، وإنترنت الأشياء للمنشآت في المملكة.' },
      software: { title: 'البرمجيات والفوترة الإلكترونية', text: 'برمجيات مخصصة وأنظمة ERP ومحاسبة، وربط مع منصة فاتورة قبل موعد الموجة 25.' },
      it: { title: 'حلول تقنية المعلومات', text: 'الحوسبة السحابية، وربط نظام المعلومات الصحية والسجل الطبي مع نفيس وERP، والأمن والدعم.' },
      iot: { title: 'إنترنت الأشياء', text: 'مراقبة سلسلة التبريد والأجهزة والمرافق، ومراقبة المعدات بتقنيات تعلّم الآلة.' },
      saudiAi: { title: 'لماذا نيكسدان', text: 'ذكاء اصطناعي سعودي، عربي أولاً، مبني حول قواعد نفيس وزاتكا، ومصمم للاستضافة داخل المملكة.' },
      trust: { title: 'الأمان والامتثال', text: 'كيف نحمي بيانات المرضى وفق نظام حماية البيانات الشخصية، ولماذا يبقى وكلاؤنا ضمن العمل الإداري.' },
      about: { title: 'من نحن', text: 'شركة سعودية يقودها أطباء عايشوا رفض المطالبات وضغط العمل الإداري داخل العيادة.' },
      contact: { title: 'اطلب عرضاً تجريبياً', text: 'عرض تجريبي أو مراجعة مجانية لمطالباتك المرفوضة. نرد خلال يوم عمل واحد.' },
    },
  },
  en: {
    heading: 'Related pages',
    pages: {
      claims: { title: 'Pre-submission claims check', text: 'Every claim checked against NPHIES rules before submission, with the likely rejection code and the fix for each finding.' },
      guideRejections: { title: 'Why NPHIES claims are rejected', text: 'A guide to the 71 official rejection codes, NPHIES errors versus insurer rejections, and a pre-submission checklist.' },
      agents: { title: 'AI for healthcare', text: 'Claims review, the AI receptionist, clinical documentation and patient follow-up, each with a written administrative scope.' },
      receptionist: { title: 'AI receptionist', text: 'Answers clinic calls and WhatsApp, books appointments, and passes every medical question to your staff.' },
      documentation: { title: 'Documentation assistant', text: 'Drafts the visit note from the doctor–patient conversation and flags missing fields before they cause a rejection.' },
      followUp: { title: 'Follow-up and reminders', text: 'Reminds patients by WhatsApp and phone, and offers cancelled slots to your waiting list.' },
      solutions: { title: 'Solutions', text: 'Software and e-invoicing, IT and IoT for organisations in the Kingdom.' },
      software: { title: 'Software and e-invoicing', text: 'Custom software, ERP and accounting, and Fatoora integration before the Wave 25 deadline.' },
      it: { title: 'IT solutions', text: 'Cloud, HIS and medical record integration with NPHIES and ERP, security and support.' },
      iot: { title: 'IoT', text: 'Cold-chain, equipment and facility monitoring, and machinery monitoring with ML.' },
      saudiAi: { title: 'Why NEXDAN', text: 'Saudi AI, Arabic first, built around NPHIES and ZATCA rules and designed for hosting in the Kingdom.' },
      trust: { title: 'Security and compliance', text: 'How we protect patient data under the PDPL, and why our agents stay within administrative work.' },
      about: { title: 'About NEXDAN', text: 'A Saudi company led by doctors who saw claim rejections and administrative load inside the clinic.' },
      contact: { title: 'Request a demo', text: 'A demo or a free review of your rejected claims. We reply within one working day.' },
    },
  },
} satisfies Bilingual<RelatedCopy>;
