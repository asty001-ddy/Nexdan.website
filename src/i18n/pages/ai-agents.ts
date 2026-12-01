// /ai-agents/ — hub for the four administrative agents.
// Signature visual: the escalation flow (what the agent does, and when it hands over to staff).
import type {
  Bilingual, PageShell, HeroSection, ProblemSection, FeatureBentoSection, EscalationFlowVisual,
  ComparisonSection, MechanismSection, FaqSection, CtaBandSection,
} from '../types';

export interface AgentsPage extends PageShell {
  sections: [
    HeroSection,
    ProblemSection,
    FeatureBentoSection,
    EscalationFlowVisual,
    ComparisonSection,
    MechanismSection,
    FaqSection,
    CtaBandSection,
  ];
}

const SFDA_URL = 'https://sfda.gov.sa/sites/default/files/2026-08/MDS-G027.pdf';

export const page = {
  ar: {
    meta: {
      title: 'ذكاء اصطناعي للعيادات: وكلاء أذكياء للعمل الإداري | نيكسدان',
      description:
        'وكلاء ذكاء اصطناعي للعيادات في السعودية: موظف استقبال يحجز المواعيد، ومساعد توثيق، وتذكير للمرضى، ومراجعة جودة المكالمات. للعمل الإداري فقط، والطب للأطباء.',
      ogTitle: 'ذكاء اصطناعي للعيادات يتولى العمل الإداري',
    },
    breadcrumb: 'الوكلاء الأذكياء',
    h1: 'ذكاء اصطناعي للعيادات يتولى العمل الإداري، ويترك الطب للأطباء',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'أربعة وكلاء يعملون مع فريقكم: موظف استقبال يرد ويحجز، ومساعد يكتب مسودة التوثيق، وتذكير ومتابعة للمرضى، ومراجعة لجودة المكالمات. لكل وكيل نطاق مكتوب، وكل ما يخرج عنه يُحوَّل إلى موظف.',
        primary: { label: 'اطلب عرضاً تجريبياً', to: 'contact' },
        secondary: { label: 'اطّلع على الأمان والامتثال', to: 'trust' },
        note: 'ابدؤوا بوكيل واحد في فرع واحد، ويمكنكم إيقافه في أي وقت لتعود المكالمات إلى فريقكم.',
      },
      {
        kind: 'problem',
        id: 'problem',
        heading: 'مكتب الاستقبال يحمل أكثر مما يحتمل',
        body: [
          'في ساعة الذروة يرن الهاتف، ويقف مريض أمام موظف الاستقبال، وتنتظر رسائل واتساب منذ الصباح. وبعد آخر مريض، يجلس الطبيب ليكمل ملاحظات اليوم.',
          'أغلب هذا عمل إداري متكرر، ويمكن أن يتولاه وكيل ذكي بنطاق واضح، ليتفرغ فريقكم للمريض الذي أمامه وللقرارات التي تحتاج إلى إنسان.',
        ],
      },
      {
        kind: 'feature-bento',
        id: 'agents',
        heading: 'الوكلاء الأربعة',
        items: [
          {
            title: 'موظف الاستقبال الذكي',
            text: 'يرد على المكالمات ورسائل واتساب، ويحجز المواعيد ويعدّلها في نظام العيادة، ويجيب عن أسئلة الدوام والموقع والتأمين.',
            to: 'receptionist',
            linkLabel: 'تفاصيل موظف الاستقبال',
          },
          {
            title: 'مساعد التوثيق الطبي',
            text: 'يكتب مسودة ملاحظة الزيارة من حوار الطبيب والمريض، وينبّه إلى الحقول الناقصة، ثم يراجعها الطبيب ويعتمدها.',
            to: 'documentation',
            linkLabel: 'تفاصيل مساعد التوثيق',
          },
          {
            title: 'المتابعة والتذكير',
            text: 'يذكّر المرضى بمواعيدهم عبر واتساب والمكالمات، ويعيد جدولة ما يُلغى، ويتابع إدارياً بعد الزيارة.',
            to: 'followUp',
            linkLabel: 'تفاصيل المتابعة والتذكير',
          },
          {
            title: 'مراجعة جودة المكالمات',
            text: 'يقيّم مكالمات الاستقبال وفق معايير الخدمة التي تحددونها، ويرسل إلى المشرف تقريراً أسبوعياً.',
            to: 'followUp',
            hash: 'call-review',
            linkLabel: 'تفاصيل مراجعة المكالمات',
          },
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
          'هذا النطاق مقصود. إرشادات الهيئة العامة للغذاء والدواء تستثني من تعريف الجهاز الطبي أنظمة المعلومات الصحية المخصصة للدعم الإداري والتواصل فقط، مثل جدولة المواعيد ومعالجة الفوترة والمراسلة.',
        source: { label: 'الهيئة العامة للغذاء والدواء، إرشادات منتجات الصحة الرقمية MDS-G27، البند 1.2.4', url: SFDA_URL },
      },
      {
        kind: 'mechanism',
        id: 'pilot',
        heading: 'كيف تبدأ التجربة',
        steps: [
          { title: 'اختاروا وكيلاً واحداً', text: 'ابدؤوا بما يضغط عليكم أكثر، مثل مكالمات ما بعد الدوام أو التذكير بالمواعيد.' },
          { title: 'نجهّزه على بيانات عيادتكم', text: 'نُدخل قائمة الخدمات والأطباء والدوام والأسئلة المتكررة، ونربطه بجدول المواعيد لديكم.' },
          { title: 'تراجعون النصوص وتعتمدونها', text: 'لا يعمل الوكيل قبل أن يعتمد فريقكم ما سيقوله، ومتى يحوّل إلى موظف.' },
          { title: 'يبدأ على فرع واحد', text: 'نراجع معكم النتائج أسبوعياً. ويمكن إيقافه في أي وقت، فتعود المكالمات إلى فريقكم.' },
        ],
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
            q: 'هل نقدر نوقف الوكيل في أي وقت؟',
            a: 'نعم. يمكن للعيادة إيقاف أي وكيل في أي وقت، فتعود المكالمات والرسائل إلى فريقكم كما كانت. ونتفق معكم مسبقاً على طريقة الإيقاف ومن يملك صلاحيته. ولهذا نبدأ بتجربة على فرع واحد ونطاق واحد، مثل مكالمات ما بعد الدوام، حتى تروا النتائج قبل أي توسع.',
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
      title: 'AI for Clinics: Administrative AI Agents | NEXDAN',
      description:
        'AI agents for clinics in Saudi Arabia: a receptionist that books appointments, a documentation assistant, patient reminders and call quality review.',
      ogTitle: 'AI for clinics that handles the admin work',
    },
    breadcrumb: 'AI agents',
    h1: 'AI for clinics that handles the admin and leaves medicine to doctors',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'Four agents that work with your team: a receptionist that answers and books, an assistant that drafts documentation, reminders and follow-up for patients, and call quality review. Each agent has a written scope, and anything outside it goes to a member of staff.',
        primary: { label: 'Request a demo', to: 'contact' },
        secondary: { label: 'See security and compliance', to: 'trust' },
        note: 'Start with one agent on one branch. You can switch it off at any time and calls go back to your team.',
      },
      {
        kind: 'problem',
        id: 'problem',
        heading: 'The front desk carries more than it can',
        body: [
          'At peak hour the phone rings, a patient is waiting at the counter, and WhatsApp messages have been waiting since the morning. After the last patient, the doctor sits down to finish the day’s notes.',
          'Most of this is repetitive administrative work. An AI agent with a clear scope can take it on, and your team stays with the patient in front of them and the decisions that need a person.',
        ],
      },
      {
        kind: 'feature-bento',
        id: 'agents',
        heading: 'The four agents',
        items: [
          {
            title: 'AI receptionist',
            text: 'Answers calls and WhatsApp messages, books and changes appointments in the clinic system, and answers questions about opening hours, location and insurance.',
            to: 'receptionist',
            linkLabel: 'About the receptionist',
          },
          {
            title: 'Documentation assistant',
            text: 'Drafts the visit note from the doctor–patient conversation and flags missing fields. The doctor reviews and approves it.',
            to: 'documentation',
            linkLabel: 'About the documentation assistant',
          },
          {
            title: 'Follow-up and reminders',
            text: 'Reminds patients of appointments by WhatsApp and phone, reschedules cancellations, and follows up administratively after the visit.',
            to: 'followUp',
            linkLabel: 'About follow-up and reminders',
          },
          {
            title: 'Call quality review',
            text: 'Scores front-desk calls against the service standards you set and sends the supervisor a weekly report.',
            to: 'followUp',
            hash: 'call-review',
            linkLabel: 'About call review',
          },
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
        kind: 'mechanism',
        id: 'pilot',
        heading: 'How a pilot starts',
        steps: [
          { title: 'Choose one agent', text: 'Start with what puts most pressure on you, such as after-hours calls or appointment reminders.' },
          { title: 'We set it up on your clinic’s data', text: 'We load your services, doctors, hours and common questions, and connect it to your appointment schedule.' },
          { title: 'You review and approve the scripts', text: 'The agent does not go live until your team approves what it will say and when it hands over to staff.' },
          { title: 'It starts on one branch', text: 'We review results with you every week. You can switch it off at any time and calls return to your team.' },
        ],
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
            q: 'Can we switch the agent off at any time?',
            a: 'Yes. The clinic can switch off any agent at any time, and calls and messages go back to your team as before. We agree with you in advance how it is switched off and who can do it. That is why we start with a pilot on one branch and one scope, such as after-hours calls, before rolling out further.',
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
} satisfies Bilingual<AgentsPage>;
