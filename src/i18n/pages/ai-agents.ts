// /ai-agents/ (v2) — "AI for healthcare" hub: claims review plus the three administrative agents.
// Replaces pages/ai-agents.ts once views/Agents.astro renders the `solution-tiles` kind.
// Signature visual: the escalation flow (what the agent does, and when it hands over to staff).
import type {
  Bilingual, PageShell, HeroSection, SolutionTilesSection, EscalationFlowVisual, ComparisonSection, FaqSection,
  CtaBandSection,
} from '../types';
import type { PilotProof } from '../types';
import { pilot } from '../proof.ts';

export interface AiHubPage extends PageShell {
  /** Dr Wisam's pilot (reported summary, with disclosure). Render near the top of the proof area; see proof.ts. */
  pilot: PilotProof;
  sections: [HeroSection, SolutionTilesSection, EscalationFlowVisual, ComparisonSection, FaqSection, CtaBandSection];
}

const SFDA_URL = 'https://sfda.gov.sa/sites/default/files/2026-08/MDS-G027.pdf';

export const page = {
  ar: {
    meta: {
      title: 'الذكاء الاصطناعي في الرعاية الصحية بالسعودية | نيكسدان',
      description:
        'حلول ذكاء اصطناعي للمنشآت الصحية في السعودية: مراجعة المطالبات وفق قواعد نفيس، وموظف استقبال ذكي، وتوثيق طبي، ومتابعة للمرضى، للعمل الإداري فقط.',
      ogTitle: 'الذكاء الاصطناعي للرعاية الصحية في المملكة',
    },
    breadcrumb: 'الذكاء الاصطناعي',
    h1: 'الذكاء الاصطناعي للرعاية الصحية: يتولى العمل الإداري، ويترك الطب للأطباء',
    pilot: pilot.ar,
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'مطالبات تُراجع قبل رفعها، ومكالمات يُرد عليها، وملاحظات جاهزة للطبيب، ومرضى يصلهم التذكير. لكل حل نطاق إداري مكتوب، وكل ما يخرج عنه يُحوَّل إلى موظف.',
        primary: { label: 'اطلب عرضاً تجريبياً', to: 'contact' },
        secondary: { label: 'اطّلع على الأمان والامتثال', to: 'trust' },
        note: 'ابدؤوا بوكيل واحد في فرع واحد، ويمكنكم إيقافه في أي وقت لتعود المكالمات إلى فريقكم.',
      },
      {
        kind: 'solution-tiles',
        id: 'solutions',
        heading: 'حلول الذكاء الاصطناعي',
        label: 'مثال توضيحي',
        tiles: [
          { to: 'claims', title: 'مراجعة المطالبات', text: 'فحص كل مطالبة وفق قواعد نفيس قبل رفعها، مع رمز الرفض المتوقع وطريقة التصحيح.', preview: 'claims-mini', uiLines: ['رنين مغناطيسي · 1,450 ريال', 'BE-1-4 · تم التصحيح'], linkLabel: 'نيكسدان للمطالبات' },
          { to: 'receptionist', title: 'موظف الاستقبال الذكي', text: 'يرد على المكالمات وواتساب، ويحجز المواعيد في نظام العيادة.', preview: 'receptionist-mini', uiLines: ['مكالمة واردة', 'الأربعاء 4:30 م · محجوز'], linkLabel: 'نيكسدان للاستقبال' },
          { to: 'documentation', title: 'التوثيق الطبي', text: 'مسودة ملاحظة الزيارة من الحوار، يراجعها الطبيب ويعتمدها.', preview: 'documentation-mini', uiLines: ['الشكوى · الفحص · الخطة', 'العلامات الحيوية: ناقصة'], linkLabel: 'نيكسدان للتوثيق' },
          { to: 'followUp', title: 'متابعة المرضى', text: 'تذكير بالمواعيد وإعادة جدولة، ومراجعة لجودة المكالمات.', preview: 'follow-up-mini', uiLines: ['تذكير بموعد الأحد', 'تأكيد · تغيير'], linkLabel: 'نيكسدان للمتابعة' },
        ],
      },
      {
        kind: 'visual-aid',
        visual: 'escalation-flow',
        id: 'escalation',
        heading: 'متى يحوّل الوكيل المحادثة إلى فريقكم',
        intro: 'يتولى الوكيل الطلبات الإدارية الواضحة فقط، ويصل كل ما سواها إلى موظف مع ملخص مكتوب.',
        label: null,
        data: {
          nodes: [
            { id: 'in', title: 'يصل الطلب', text: 'مكالمة أو رسالة واتساب', tone: 'agent' },
            { id: 'check', title: 'هل الطلب إداري وواضح؟', text: 'حجز، أو تعديل موعد، أو سؤال عن الدوام أو الموقع أو التأمين', tone: 'decision' },
            { id: 'agent', title: 'نعم: ينجزه الوكيل', text: 'يحجز ويؤكد ويسجّل في نظام العيادة', tone: 'agent' },
            { id: 'staff', title: 'لا، أو غير واضح: يُحوَّل إلى موظف', text: 'سؤال طبي، أو ذكر لأعراض، أو شكوى، أو طلب لم يُجهَّز له الوكيل، أو طلب التحدث مع شخص', tone: 'staff' },
          ],
          rules: [
            'أي ذكر لأعراض أو أدوية أو نتائج فحوص يُحوَّل إلى موظف، ولا يجيب عنه الوكيل.',
            'إذا طلب المريض التحدث مع موظف، يُحوَّل فوراً.',
            'تبدأ كل مكالمة بالتنبيه نفسه للجميع: في الحالات الطارئة اتصل على 997 أو توجّه إلى أقرب قسم طوارئ. ولا يقيّم الوكيل ما يصفه المتصل.',
            'بعد الدوام، يسجّل الوكيل الطلب ويخبر المريض متى سيتصل به الفريق.',
            'تعتمد العيادة نصوص الوكيل وقواعد التحويل كتابياً قبل التشغيل.',
          ],
        },
      },
      {
        kind: 'comparison',
        id: 'scope',
        heading: 'ما يتولاه كل وكيل، وما لا يتولاه',
        columns: ['الوكيل', 'يتولى', 'لا يتولى'],
        rows: [
          ['موظف الاستقبال الذكي', 'الرد على المكالمات وواتساب، وحجز المواعيد وتعديلها، والإجابة عن الدوام والموقع والتأمين المقبول', 'تقييم الأعراض، أو تحديد أولوية الحالة، أو تقديم نصيحة طبية'],
          ['مساعد التوثيق الطبي', 'كتابة مسودة الملاحظة مما قيل في الزيارة، والتنبيه إلى الحقول الناقصة', 'اقتراح تشخيص أو علاج، أو اعتماد الملاحظة بدلاً من الطبيب'],
          ['المتابعة والتذكير', 'التذكير بالمواعيد وتأكيدها وإعادة جدولتها، ورسائل متابعة إدارية بعد الزيارة', 'تفسير نتائج الفحوص، أو تعديل الأدوية'],
          ['مراجعة جودة المكالمات', 'تقييم المكالمات وفق معايير الخدمة التي تحددها العيادة', 'تقييم القرارات السريرية للأطباء'],
        ],
        caption:
          'هذا النطاق مقصود. تستثني إرشادات الهيئة العامة للغذاء والدواء من تعريف الجهاز الطبي أنظمة المعلومات الصحية المخصصة للدعم الإداري والتواصل فقط، مثل جدولة المواعيد ومعالجة الفوترة والمراسلة.',
        source: { label: 'الهيئة العامة للغذاء والدواء، إرشادات منتجات الصحة الرقمية MDS-G27، البند 1.2.4', url: SFDA_URL },
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'أسئلة عن الذكاء الاصطناعي في العيادات',
        items: [
          {
            q: 'هل يُعد الذكاء الاصطناعي في العيادة جهازاً طبياً يحتاج إلى ترخيص من هيئة الغذاء والدواء؟',
            a: 'يعتمد ذلك على الغرض من البرنامج. تستثني إرشادات الهيئة MDS-G27 الأنظمة المخصصة للدعم الإداري والتواصل فقط، مثل جدولة المواعيد ومعالجة الفوترة والمراسلة. نصمم وكلاءنا ليبقوا داخل هذا النطاق، دون تشخيص أو توصية علاجية، ونوثّق نطاق كل وكيل كتابياً. ويبقى على كل منشأة أن تراجع متطلباتها النظامية.',
          },
          {
            q: 'هل يحل الوكيل محل موظفي الاستقبال؟',
            a: 'لا. يتولى الوكيل المكالمات الكثيرة والمتكررة، والمكالمات بعد الدوام، ورسائل واتساب المتراكمة. ويبقى موظفوكم للمرضى الحاضرين، وللحالات التي يحوّلها الوكيل إليهم، وللقرارات التي تحتاج حكماً بشرياً. ويمكنكم البدء بمكالمات ما بعد الدوام فقط، ثم توسيع النطاق حين ترون النتائج في تقاريرنا الأسبوعية.',
          },
          {
            q: 'وش يصير إذا ما فهم الوكيل كلام المريض؟',
            a: 'يطلب الوكيل من المريض التوضيح مرة واحدة. فإن لم يتضح الطلب، يحوّل المكالمة إلى موظف خلال الدوام، أو يسجّل طلب اتصال بعد الدوام ويخبر المريض متى سيتصل به الفريق. وصُمم الوكيل ليحفظ تسجيلاً ونصاً مكتوباً لكل محادثة، نستخدمهما مع فريقكم لتحسين نصوصه.',
          },
          {
            q: 'هل يفهم الوكيل اللهجة السعودية؟',
            a: 'بُني الوكيل ليفهم اللهجة السعودية ويرد بها في المكالمات، وليكتب بالفصحى في الرسائل إن رغبتم. ولأن اللهجات تختلف بين المناطق، يجري العرض التجريبي على قائمة خدماتكم وأسئلة مرضاكم المتكررة، فتسمعون أداءه بأنفسكم قبل أي اتفاق، ونعدّل النصوص حسب ملاحظاتكم قبل التشغيل.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'اسمعوا الوكيل يتحدث عن عيادتكم أنتم',
        text: 'نجهّز عرضاً تجريبياً على قائمة خدماتكم وأطبائكم ودوامكم، قبل أي اتفاق.',
        primary: { label: 'اطلب عرضاً تجريبياً', to: 'contact' },
        secondary: { label: 'اطّلع على مثال لمكالمة حجز', to: 'receptionist', hash: 'call' },
      },
    ],
  },
  en: {
    meta: {
      title: 'AI for Healthcare in Saudi Arabia | NEXDAN',
      description:
        'AI for healthcare providers in Saudi Arabia: NPHIES claims review, an AI receptionist, clinical documentation and patient follow-up. Administrative only.',
      ogTitle: 'AI for healthcare in the Kingdom',
    },
    breadcrumb: 'AI',
    h1: 'AI for healthcare that handles the admin and leaves medicine to doctors',
    pilot: pilot.en,
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'Claims reviewed before submission, calls answered, notes ready for the doctor, and reminders that reach patients. Each solution has a written administrative scope, and anything outside it goes to a member of staff.',
        primary: { label: 'Request a demo', to: 'contact' },
        secondary: { label: 'See security and compliance', to: 'trust' },
        note: 'Start with one agent on one branch. You can switch it off at any time and calls go back to your team.',
      },
      {
        kind: 'solution-tiles',
        id: 'solutions',
        heading: 'AI solutions',
        label: 'Illustrative example',
        tiles: [
          { to: 'claims', title: 'Claims review', text: 'Every claim checked against NPHIES rules before submission, with the expected rejection code and the fix.', preview: 'claims-mini', uiLines: ['MRI · SAR 1,450', 'BE-1-4 · fixed'], linkLabel: 'NEXDAN Claims' },
          { to: 'receptionist', title: 'AI receptionist', text: 'Answers calls and WhatsApp, and books appointments in the clinic system.', preview: 'receptionist-mini', uiLines: ['Incoming call', 'Wed 4:30 pm · Booked'], linkLabel: 'NEXDAN Reception' },
          { to: 'documentation', title: 'Clinical documentation', text: 'A draft visit note from the conversation, which the doctor reviews and approves.', preview: 'documentation-mini', uiLines: ['Complaint · Exam · Plan', 'Vital signs: missing'], linkLabel: 'NEXDAN Notes' },
          { to: 'followUp', title: 'Patient follow-up', text: 'Appointment reminders, rescheduling and call quality review.', preview: 'follow-up-mini', uiLines: ['Reminder for Sunday', 'Confirm · Change'], linkLabel: 'NEXDAN Follow-up' },
        ],
      },
      {
        kind: 'visual-aid',
        visual: 'escalation-flow',
        id: 'escalation',
        heading: 'When the agent hands the conversation to your team',
        intro: 'The agent only handles clear administrative requests. Everything else reaches a member of staff, with a written summary.',
        label: null,
        data: {
          nodes: [
            { id: 'in', title: 'A request arrives', text: 'A call or a WhatsApp message', tone: 'agent' },
            { id: 'check', title: 'Is it administrative and clear?', text: 'A booking, a change of appointment, or a question about hours, location or insurance', tone: 'decision' },
            { id: 'agent', title: 'Yes: the agent completes it', text: 'Books, confirms and records it in the clinic system', tone: 'agent' },
            { id: 'staff', title: 'No, or unclear: passed to staff', text: 'A medical question, any mention of symptoms, a complaint, a request it is not set up for, or a request to speak to a person', tone: 'staff' },
          ],
          rules: [
            'Any mention of symptoms, medicines or test results goes to staff, and the agent does not answer it.',
            'If the patient asks to speak to a person, the call is transferred at once.',
            'Every call opens with the same notice for everyone: in an emergency, call 997 or go to the nearest emergency department. The agent does not assess what the caller describes.',
            'After hours, the agent records the request and tells the patient when the team will call back.',
            'The clinic approves the agent’s scripts and handover rules in writing before go-live.',
          ],
        },
      },
      {
        kind: 'comparison',
        id: 'scope',
        heading: 'What each agent handles, and what it does not',
        columns: ['Agent', 'Handles', 'Does not handle'],
        rows: [
          ['AI receptionist', 'Answering calls and WhatsApp, booking and changing appointments, questions about hours, location and accepted insurance', 'Assessing symptoms, prioritising cases, or giving medical advice'],
          ['Documentation assistant', 'Drafting the note from what was said in the visit, and flagging missing fields', 'Suggesting a diagnosis or treatment, or approving the note in place of the doctor'],
          ['Follow-up and reminders', 'Reminding, confirming and rescheduling appointments, and administrative messages after the visit', 'Interpreting test results or changing medication'],
          ['Call quality review', 'Scoring calls against the service standards the clinic sets', 'Assessing doctors’ clinical decisions'],
        ],
        caption:
          'This scope is deliberate. Saudi FDA guidance excludes from the medical device definition health IT intended solely for administrative or communication support, such as appointment scheduling, billing processing and messaging.',
        source: { label: 'Saudi FDA, Guidance on Digital Health Products MDS-G27, section 1.2.4', url: SFDA_URL },
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'Questions about AI in clinics',
        items: [
          {
            q: 'Is clinic AI a medical device that needs Saudi FDA approval?',
            a: 'It depends on the software’s intended use. Saudi FDA guidance MDS-G27 excludes systems intended solely for administrative or communication support, such as appointment scheduling, billing processing and messaging. We design our agents to stay inside that scope, with no diagnosis or treatment recommendations, and set each agent’s scope in writing. Every provider should still check its own regulatory requirements.',
          },
          {
            q: 'Does the agent replace receptionists?',
            a: 'No. The agent takes the high volume of repetitive calls, the after-hours calls and the WhatsApp backlog. Your staff stay with the patients in front of them, the cases the agent passes to them, and the decisions that need human judgement. You can start with after-hours calls only, then widen the scope once our weekly reports show results.',
          },
          {
            q: 'What happens if the agent does not understand the patient?',
            a: 'The agent asks the patient to clarify once. If the request is still unclear, it transfers the call to staff during working hours, or records a callback request after hours and tells the patient when the team will call. The agent is designed to keep a recording and transcript of every conversation, used with your team to improve its scripts.',
          },
          {
            q: 'Does the agent understand Saudi dialect?',
            a: 'The agent is built to understand Saudi dialect and reply in it on calls, and to use Modern Standard Arabic in written messages if you prefer. Because dialects vary between regions, the demo runs on your own services and your patients’ common questions, so you hear it before you agree, and we adjust the scripts to your feedback before go-live.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'Hear the agent talk about your own clinic',
        text: 'We prepare a demo on your services, doctors and opening hours, before you agree to anything.',
        primary: { label: 'Request a demo', to: 'contact' },
        secondary: { label: 'Read a sample booking call', to: 'receptionist', hash: 'call' },
      },
    ],
  },
} satisfies Bilingual<AiHubPage>;
