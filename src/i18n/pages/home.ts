// / — the hub. Three doors (claims first), the Saudi AI moat, how we start, FAQ, CTA.
// Signature visual: the three doors, each with a two-line illustrative preview of its product.
import type {
  Bilingual, PageShell, HeroSection, FeatureBentoSection, MechanismSection, FaqSection, CtaBandSection,
} from '../types';
import { terms } from '../site.ts';

export interface HomePage extends PageShell {
  sections: [HeroSection, FeatureBentoSection, FeatureBentoSection, MechanismSection, FaqSection, CtaBandSection];
}

export const page = {
  ar: {
    meta: {
      title: 'نيكسدان | ذكاء اصطناعي سعودي للمنشآت الصحية',
      description:
        'نيكسدان شركة سعودية بقيادة أطباء: فحص مطالبات التأمين وفق قواعد نفيس قبل رفعها، وموظف استقبال ذكي بُني للهجة السعودية، وتوثيق طبي، وفوترة إلكترونية.',
      ogTitle: 'نيكسدان: ذكاء اصطناعي سعودي يفحص المطالبات ويرد على المرضى',
    },
    breadcrumb: 'الرئيسية',
    h1: 'ذكاء اصطناعي سعودي يفحص مطالباتكم قبل رفعها، ويرد على مرضاكم',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'نيكسدان شركة سعودية بقيادة أطباء. نبني للمنشآت الصحية منصة تفحص مطالبات التأمين وفق قواعد نفيس قبل رفعها، ووكلاء أذكياء يتولون المهام الإدارية: يردون على المكالمات، ويكتبون مسودات التوثيق، ويذكّرون المرضى بمواعيدهم.',
        primary: { label: 'اطلب عرضاً تجريبياً', to: 'contact' },
        secondary: { label: 'ابدأ بمراجعة مجانية لمطالباتك', to: 'claims' },
      },
      {
        kind: 'feature-bento',
        id: 'doors',
        heading: 'من أين تبدأ منشأتكم؟',
        items: [
          {
            title: 'فحص المطالبات قبل الرفع',
            text: 'نفحص كل مطالبة وفق قواعد نفيس قبل رفعها، وتظهر كل ملاحظة مع رمز الرفض المتوقع وطريقة تصحيحها.',
            to: 'claims',
            linkLabel: 'تعرّف على فحص المطالبات',
            tag: 'BE-1-4',
            preview: {
              label: 'مثال توضيحي',
              lines: ['رنين مغناطيسي للركبة · 1,450 ريال', 'BE-1-4 · لم يتم الحصول على الموافقة المسبقة'],
            },
          },
          {
            title: 'وكلاء أذكياء للعيادات',
            text: 'موظف استقبال يرد على المكالمات وواتساب ويحجز المواعيد، ومساعد يكتب مسودة ملاحظة الزيارة ليراجعها الطبيب، وتذكير يصل المريض قبل موعده.',
            to: 'agents',
            linkLabel: 'تعرّف على الوكلاء الأذكياء',
            preview: {
              label: 'مثال توضيحي',
              lines: ['المريض: أبغى موعد تنظيف أسنان الأربعاء', 'تم الحجز: الأربعاء 4:30 م، وأُرسل التأكيد على واتساب'],
            },
          },
          {
            title: 'حلول الأعمال',
            text: 'الربط مع منصة فاتورة للفوترة الإلكترونية، وأنظمة ERP والمحاسبة، وأتمتة الإجراءات بين أنظمتكم، والتطبيقات وإنترنت الأشياء.',
            to: 'solutions',
            linkLabel: 'تعرّف على حلول الأعمال',
            tag: 'ZATCA',
            preview: {
              label: 'مثال توضيحي',
              lines: ['فاتورة ضريبية INV-2026-0192 · 11,500 ريال', 'أُرسلت إلى فاتورة وعادت معتمدة'],
            },
          },
        ],
      },
      {
        kind: 'feature-bento',
        id: 'saudi-ai',
        heading: 'ذكاء اصطناعي صُمم في المملكة، للمملكة',
        intro: 'نماذج الذكاء الاصطناعي العامة متاحة للجميع، والفرق فيما نبنيه عليها لمنشآت المملكة وأنظمتها.',
        items: [
          {
            title: 'عربي أولاً',
            text: 'بُني ليفهم اللهجة السعودية في المكالمات، ويكتب المستندات بعربية فصيحة واضحة.',
          },
          {
            title: 'أنظمة المملكة في صلب المنتج',
            text: 'رموز الرفض في نفيس، ومعايير الترميز المعتمدة، ومتطلبات زاتكا، ونظام حماية البيانات الشخصية.',
          },
          {
            title: 'مصمم للاستضافة داخل المملكة',
            text: 'صُممت البنية لتُستضاف بيانات منشأتكم داخل المملكة، بما يتوافق مع نظام حماية البيانات الشخصية.',
          },
          {
            title: 'بقيادة أطباء سعوديين',
            text: 'شركاؤنا المؤسسون أطباء عايشوا رفض المطالبات وضغط مكاتب الاستقبال من داخل العيادة.',
          },
        ],
        cta: { label: 'لماذا نيكسدان', to: 'saudiAi' },
      },
      {
        kind: 'mechanism',
        id: 'how-we-start',
        heading: 'كيف نبدأ معكم',
        steps: [
          {
            title: 'مكالمة تعارف',
            text: `مكالمة مدتها ${terms.firstCallMinutes} دقيقة نفهم فيها منشأتكم والمشكلة التي تريدون البدء بها.`,
          },
          {
            title: 'مراجعة أو عرض على بياناتكم',
            text: 'مراجعة مجانية لعينة من مطالباتكم المرفوضة، أو عرض لموظف الاستقبال الذكي على قائمة خدماتكم ومواعيدكم.',
          },
          {
            title: 'تجربة على فرع واحد',
            text: 'نتولى الإعداد بأنفسنا، ونتفق معكم على مؤشر واضح قبل البدء.',
          },
          {
            title: 'التوسع بعد النتيجة',
            text: 'ننتقل إلى بقية الفروع بعد أن تروا النتيجة في أرقامكم.',
          },
        ],
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'أسئلة شائعة',
        items: [
          {
            q: 'وش تقدم نيكسدان للمستشفيات والعيادات؟',
            a: 'نقدم ثلاثة حلول: منصة تفحص مطالبات التأمين الطبي وفق قواعد نفيس قبل رفعها، ووكلاء ذكاء اصطناعي للأعمال الإدارية مثل الرد على المكالمات وحجز المواعيد ومسودات التوثيق والتذكير، وحلول أعمال تشمل الفوترة الإلكترونية وأنظمة ERP. أغلب المنشآت تبدأ بالمراجعة المجانية للمطالبات المرفوضة.',
          },
          {
            q: 'هل نيكسدان شركة سعودية؟',
            a: 'نعم. نيكسدان شركة سعودية أسسها طبيبان سعوديان مع شريك تقني، وتخدم المنشآت داخل المملكة. منتجاتنا عربية أولاً، ومبنية حول أنظمة المملكة: قواعد نفيس، ومعايير الترميز المعتمدة، ومتطلبات زاتكا، ونظام حماية البيانات الشخصية، ومصممة للاستضافة داخل المملكة. والطبيبان الشريكان يحددان ما تحتاجه المنشآت الصحية في كل منتج.',
          },
          {
            q: 'هل يقدّم الوكلاء الأذكياء استشارات طبية؟',
            a: 'لا. وكلاؤنا للعمل الإداري فقط: يحجزون المواعيد، ويذكّرون المرضى، ويكتبون مسودة ملاحظة يراجعها الطبيب ويعتمدها، ويراجعون جودة المكالمات. لا يشخّصون، ولا يفرزون الحالات، ولا يقدمون نصيحة طبية. أي سؤال طبي أو حالة عاجلة يُحوَّل فوراً إلى موظف من فريق العيادة. ويعرّف كل وكيل بنفسه بوصفه مساعداً ذكياً.',
          },
          {
            q: 'هل نحتاج إلى تغيير نظام العيادة الحالي؟',
            a: 'لا. نعمل مع نظام المعلومات الصحية الذي تستخدمونه اليوم كما هو. يبدأ فحص المطالبات من ملف تصدير، ونربط موظف الاستقبال بجدول مواعيدكم. نتولى الإعداد بأنفسنا، ويستمر فريقكم في العمل على الأنظمة التي يعرفها. وإذا تعذّر الربط المباشر في البداية، نبدأ بملفات التصدير.',
          },
          {
            q: 'أين تُحفظ بيانات منشأتنا؟',
            a: 'منصتنا مصممة للاستضافة داخل المملكة، وتتبع متطلبات نظام حماية البيانات الشخصية الذي يعامل البيانات الصحية بوصفها بيانات حساسة. نشرح في صفحة الأمان والامتثال أين تُحفظ البيانات، ومن يصل إليها، وكيف تُحذف، وما نعمل عليه من معايير. ونؤكد موقع الاستضافة لكل عميل كتابياً قبل التشغيل.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'ابدؤوا بمشكلة واحدة، في فرع واحد',
        text: 'أخبرونا بما يشغلكم أكثر: المطالبات المرفوضة، أو المكالمات الفائتة، أو الفوترة، وسنرد عليكم خلال يوم عمل واحد.',
        primary: { label: 'اطلب عرضاً تجريبياً', to: 'contact' },
        secondary: { label: 'اقرأ دليل أسباب رفض المطالبات', to: 'guideRejections' },
      },
    ],
  },
  en: {
    meta: {
      title: 'NEXDAN | Saudi AI for Healthcare Providers',
      description:
        'A Saudi company led by doctors: NPHIES claim checks before submission, an AI receptionist built for Saudi dialect, clinical notes and e-invoicing.',
      ogTitle: 'NEXDAN: Saudi AI that checks claims and answers patients',
    },
    breadcrumb: 'Home',
    h1: 'Saudi AI that checks your claims before submission and answers your patients',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'NEXDAN is a Saudi company led by doctors. We build a platform that checks insurance claims against NPHIES rules before submission, and administrative AI agents that answer calls, draft visit notes and remind patients of their appointments.',
        primary: { label: 'Request a demo', to: 'contact' },
        secondary: { label: 'Start with a free claims review', to: 'claims' },
      },
      {
        kind: 'feature-bento',
        id: 'doors',
        heading: 'Where your organisation can start',
        items: [
          {
            title: 'Claims checked before submission',
            text: 'Every claim is checked against NPHIES rules before it is sent, and every finding shows the rejection code it would have caused and how to fix it.',
            to: 'claims',
            linkLabel: 'See the claims check',
            tag: 'BE-1-4',
            preview: {
              label: 'Illustrative example',
              lines: ['Knee MRI · SAR 1,450', 'BE-1-4 · Prior authorisation not obtained'],
            },
          },
          {
            title: 'Administrative agents for clinics',
            text: 'A receptionist that answers calls and WhatsApp and books appointments, an assistant that drafts the visit note for the doctor to review, and reminders that reach patients before their visit.',
            to: 'agents',
            linkLabel: 'See the AI agents',
            preview: {
              label: 'Illustrative example',
              lines: ['Patient: I need a cleaning on Wednesday', 'Booked: Wednesday 4:30 pm, confirmation sent on WhatsApp'],
            },
          },
          {
            title: 'Business solutions',
            text: 'Integration with ZATCA’s Fatoora platform, ERP and accounting systems, workflow automation between your systems, apps and IoT.',
            to: 'solutions',
            linkLabel: 'See business solutions',
            tag: 'ZATCA',
            preview: {
              label: 'Illustrative example',
              lines: ['Tax invoice INV-2026-0192 · SAR 11,500', 'Sent to Fatoora and returned cleared'],
            },
          },
        ],
      },
      {
        kind: 'feature-bento',
        id: 'saudi-ai',
        heading: 'AI designed in the Kingdom, for the Kingdom',
        intro: 'General AI models are available to everyone. The difference is what we build on top of them for Saudi providers and Saudi rules.',
        items: [
          {
            title: 'Arabic first',
            text: 'Built to understand Saudi dialect on calls, and to write documents in clear Modern Standard Arabic.',
          },
          {
            title: 'Saudi rules at the core',
            text: 'NPHIES rejection codes, the Kingdom’s coding standards, ZATCA requirements and the Personal Data Protection Law.',
          },
          {
            title: 'Designed for hosting in the Kingdom',
            text: 'The architecture is designed to host your organisation’s data inside Saudi Arabia, in line with the Personal Data Protection Law.',
          },
          {
            title: 'Led by Saudi doctors',
            text: 'Our co-founders are doctors who saw claim rejections and front-desk pressure from inside the clinic.',
          },
        ],
        cta: { label: 'Why NEXDAN', to: 'saudiAi' },
      },
      {
        kind: 'mechanism',
        id: 'how-we-start',
        heading: 'How we start with you',
        steps: [
          {
            title: 'An introductory call',
            text: `A ${terms.firstCallMinutes}-minute call to understand your organisation and the problem you want to start with.`,
          },
          {
            title: 'A review or demo on your data',
            text: 'A free review of a sample of your rejected claims, or an AI receptionist demo on your own service list and schedule.',
          },
          {
            title: 'A pilot on one branch',
            text: 'We do the setup ourselves and agree a clear measure with you before we start.',
          },
          {
            title: 'Roll out once you see the result',
            text: 'We move to your other branches when the result shows in your own numbers.',
          },
        ],
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'Common questions',
        items: [
          {
            q: 'What does NEXDAN offer hospitals and clinics?',
            a: 'Three things: a platform that checks medical insurance claims against NPHIES rules before submission, AI agents for administrative work such as answering calls, booking appointments, drafting notes and sending reminders, and business solutions including e-invoicing and ERP. Most providers start with the free review of their rejected claims.',
          },
          {
            q: 'Is NEXDAN a Saudi company?',
            a: 'Yes. NEXDAN is a Saudi company founded by two Saudi doctors with a technical partner, serving organisations in the Kingdom. Our products are Arabic first and built around Saudi rules: NPHIES, the Kingdom’s coding standards, ZATCA requirements and the Personal Data Protection Law, and they are designed for hosting inside the Kingdom.',
          },
          {
            q: 'Do the AI agents give medical advice?',
            a: 'No. Our agents are administrative only: they book appointments, remind patients, draft a note that the doctor reviews and approves, and review call quality. They do not diagnose, triage or give medical advice. Any medical question or urgent situation is passed straight to a member of the clinic team.',
          },
          {
            q: 'Do we have to change our current clinic system?',
            a: 'No. We work alongside the hospital information system you use today. The claims check starts from an export file, and the receptionist connects to your appointment schedule. We do the setup ourselves, and your team keeps working in the systems it knows.',
          },
          {
            q: 'Where is our organisation’s data kept?',
            a: 'Our platform is designed for hosting inside the Kingdom and follows the requirements of the Personal Data Protection Law, which treats health data as sensitive data. Our security and compliance page explains where data is kept, who can access it, how it is deleted, and which standards we are working towards.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'Start with one problem, on one branch',
        text: 'Tell us what costs you most today: rejected claims, unanswered calls or invoicing. We reply within one working day.',
        primary: { label: 'Request a demo', to: 'contact' },
        secondary: { label: 'Read the claim rejections guide', to: 'guideRejections' },
      },
    ],
  },
} satisfies Bilingual<HomePage>;
