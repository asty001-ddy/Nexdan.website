// /trust/ — security, privacy and compliance, for enterprise due diligence.
// Signature visual: the data residency diagram (design target, confirmed per client in writing).
// No certification claims. The ISO 27001 roadmap line needs owner confirmation before launch.
import type {
  Bilingual, PageShell, HeroSection, DataResidencyVisual, ProseSection, ComparisonSection,
  FaqSection, CtaBandSection,
} from '../types';

export interface TrustPage extends PageShell {
  sections: [
    HeroSection,
    DataResidencyVisual,
    ProseSection,
    ProseSection,
    ProseSection,
    ProseSection,
    ComparisonSection,
    FaqSection,
    CtaBandSection,
  ];
}

const PDPL_TEXT_URL = 'https://misa.gov.sa/app/uploads/2025/08/PersonalDataProtectionLaw.pdf';
const PDPL_DATES_URL = 'https://www.clydeco.com/en/insights/2024/09/saudi-arabia-s-personal-data-protection-law-become';
const SFDA_URL = 'https://sfda.gov.sa/sites/default/files/2026-08/MDS-G027.pdf';
const NPHIES_INTRO_URL = 'https://portal.nphies.sa/ig/introduction.html';
const NPHIES_CODES_URL = 'https://portal.nphies.sa/ig/CodeSystem-adjudication-reason.html';
const CODING_URL = 'https://tamimi.com/news/saudi-billing-system-coding-standards-updates-from-chi';

export const page = {
  ar: {
    meta: {
      title: 'الأمان والامتثال وحماية بيانات المرضى | نيكسدان',
      description:
        'كيف تحمي نيكسدان بيانات المرضى وفق نظام حماية البيانات الشخصية: استضافة مصممة داخل المملكة، ومراجعة بشرية، ووكلاء بنطاق إداري، وقواعد نفيس مبنية في المنصة.',
      ogTitle: 'الأمان والامتثال في نيكسدان',
    },
    breadcrumb: 'الأمان والامتثال',
    h1: 'الأمان والامتثال: ما نلتزم به في حماية بيانات منشأتكم ومرضاكم',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'هذه الصفحة لفرق المشتريات وتقنية المعلومات والامتثال. نشرح فيها أين تُستضاف البيانات، ومن يصل إليها، وما حدود الذكاء الاصطناعي في منتجاتنا، وما نعمل عليه ولم نصل إليه بعد.',
        primary: { label: 'تواصل مع فريقنا', to: 'contact' },
        secondary: { label: 'اقرأ إشعار الخصوصية', to: 'privacy' },
      },
      {
        kind: 'visual-aid',
        visual: 'data-residency',
        id: 'residency',
        heading: 'أين تُستضاف البيانات',
        intro: 'هذا هو التصميم الذي نبني عليه. ونؤكد لكل عميل موقع الاستضافة ومزودها كتابياً قبل التشغيل.',
        label: null,
        caption: 'مخطط التصميم المستهدف للمنصة، وليس وصفاً لموقع الويب العام.',
        data: {
          zones: [
            { id: 'clinic', title: 'منشأتكم', inKingdom: true, items: ['نظام المعلومات الصحية (HIS)', 'جدول المواعيد', 'الموظفون المخوّلون'] },
            { id: 'platform', title: 'منصة نيكسدان', inKingdom: true, items: ['بيانات المطالبات والمواعيد', 'التسجيلات والنصوص المكتوبة', 'سجل لكل وصول إلى البيانات'] },
            { id: 'outside', title: 'خارج المملكة', inKingdom: false, items: ['أي معالجة خارج المملكة تُذكر في العقد، ولا تتم إلا بموافقتكم وبالضمانات التي يشترطها النظام'] },
          ],
          flows: [
            { from: 'clinic', to: 'platform', label: 'اتصال مشفّر' },
            { from: 'platform', to: 'clinic', label: 'نتائج الفحص والمسودات والتقارير' },
          ],
          note: 'تبقى بيانات منشأتكم ملكاً لكم، وتُحذف عند انتهاء العقد وفق ما نتفق عليه.',
        },
      },
      {
        kind: 'prose',
        id: 'pdpl',
        heading: 'كيف نتعامل مع البيانات الصحية وفق نظام حماية البيانات الشخصية؟',
        answer:
          'يصنّف نظام حماية البيانات الشخصية في المملكة البيانات الصحية ضمن البيانات الحساسة، وتشرف على تطبيقه الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا). لذلك نجمع أقل قدر ممكن من البيانات، ونحصر الوصول إليها فيمن يحتاجه، ونحذفها حين ينتهي الغرض منها.',
        blocks: [
          {
            type: 'p',
            text: 'دخل النظام حيز النفاذ في 14 سبتمبر 2023، وأصبح ملزماً بالكامل بعد انتهاء فترة السماح في 14 سبتمبر 2024. ويشترط ضمانات مناسبة عند نقل البيانات إلى دول لا يُعترف بكفاية مستوى الحماية فيها.',
            cite: [{ label: 'Clyde & Co، سبتمبر 2024', url: PDPL_DATES_URL }],
          },
          {
            type: 'list',
            ordered: false,
            items: [
              'نطلب من البيانات ما تحتاجه الخدمة فقط، وتبدأ المراجعة المجانية للمطالبات من ملف دون أسماء المرضى أو أرقام هوياتهم.',
              'صُممت المنصة لتمنح الوصول إلى البيانات حسب الدور الوظيفي، وتسجّل كل وصول.',
              'تُحفظ تسجيلات المكالمات والزيارات للمدة التي تتفقون عليها معنا، ثم تُحذف.',
              'نوقّع مع كل عميل اتفاقية معالجة بيانات تحدد الأدوار والمسؤوليات.',
            ],
            cite: [{ label: 'نظام حماية البيانات الشخصية، المادة 1 (التعريفات) والمادة 4 (الحقوق)', url: PDPL_TEXT_URL }],
          },
        ],
      },
      {
        kind: 'prose',
        id: 'scope',
        heading: 'لماذا يبقى وكلاؤنا ضمن العمل الإداري؟',
        answer:
          'تستثني إرشادات الهيئة العامة للغذاء والدواء من تعريف الجهاز الطبي أنظمة المعلومات الصحية المخصصة للدعم الإداري أو التواصل فقط، مثل جدولة المواعيد وقبول المرضى ومعالجة الفوترة والمراسلة الآمنة. صممنا وكلاءنا ليبقوا داخل هذا النطاق: لا تشخيص، ولا فرز للحالات، ولا توصية علاجية.',
        blocks: [
          {
            type: 'p',
            text: 'يعتمد تصنيف البرنامج على الغرض المقصود منه. البرنامج الذي يحلل المعلومات الطبية ليقترح تشخيصاً أو علاجاً قد يُعد جهازاً طبياً، ولهذا نرسم حدود كل وكيل كتابياً، ونعتمد قواعد التحويل إلى الموظفين مع كل عيادة قبل التشغيل.',
            cite: [{ label: 'الهيئة العامة للغذاء والدواء، إرشادات منتجات الصحة الرقمية MDS-G27، الإصدار 1.0، البند 1.2.4', url: SFDA_URL }],
          },
          {
            type: 'callout',
            text: 'يعرّف كل وكيل بنفسه بوصفه مساعداً ذكياً، ويُحوَّل كل سؤال طبي إلى موظف من فريق العيادة.',
            cta: { label: 'اطّلع على نطاق كل وكيل', to: 'agents', hash: 'scope' },
          },
        ],
      },
      {
        kind: 'prose',
        id: 'human-review',
        heading: 'من يراجع ما يكتبه الذكاء الاصطناعي؟',
        answer:
          'لا يصل أي ناتج من الذكاء الاصطناعي إلى ملف المريض أو إلى شركة التأمين دون أن يراجعه إنسان. الطبيب يعتمد مسودة الملاحظة ويوقّعها، وفريق المطالبات يقرر ما يُرفع بعد الفحص، والمشرف يراجع تقارير جودة المكالمات.',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'فحص المطالبات يعرض الملاحظة ورمزها وسببها، والقرار للموظف.',
              'مسودة التوثيق لا تُحفظ في الملف الطبي قبل توقيع الطبيب.',
              'موظف الاستقبال الذكي يحجز ويؤكد فقط، ويحوّل ما سوى ذلك.',
              'صُممت المنصة لتحفظ سجلاً لكل محادثة وكل فحص، يمكن الرجوع إليه.',
            ],
          },
        ],
      },
      {
        kind: 'prose',
        id: 'nphies',
        heading: 'هل منصة المطالبات معتمدة من نفيس؟',
        answer:
          'لا ندّعي اعتماداً لا نملكه. منصة المطالبات مبنية حول القواعد المنشورة في دليل تنفيذ نفيس، بما فيها رموز أسباب الرفض الرسمية، وحول معايير الترميز المعتمدة في المملكة. ونفيس نفسها منصة تتحقق من صحة الرسائل وترفض غير الصالح منها، ولا تبتّ في المطالبات.',
        blocks: [
          {
            type: 'p',
            text: 'تعتمد المملكة ICD-10-AM وACHI وACS بإصدارها العاشر منذ 1 يناير 2020، والنظام السعودي للفوترة SBS بإصداره الثاني منذ 1 يونيو 2023. وتُحدَّث قواعد المنصة كلما صدر تحديث رسمي.',
            cite: [
              { label: 'التميمي ومشاركوه، أغسطس 2024', url: CODING_URL },
              { label: 'دليل تنفيذ نفيس: رموز أسباب القرار', url: NPHIES_CODES_URL },
              { label: 'دليل تنفيذ نفيس: المقدمة', url: NPHIES_INTRO_URL },
            ],
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'commitments',
        heading: 'كيف نبني المنصة ونشغّلها، وما نعمل عليه',
        intro: 'هذه التزاماتنا في تصميم المنصة وتشغيلها، ونثبتها لكل عميل في العقد قبل التشغيل. ونفصلها بوضوح عما لم نصل إليه بعد.',
        columns: ['المجال', 'كيف نبنيها ونشغّلها', 'ما نعمل عليه'],
        rows: [
          ['حماية البيانات', 'نلتزم بمتطلبات نظام حماية البيانات الشخصية، ونوقّع اتفاقية معالجة بيانات مع كل عميل قبل التشغيل', 'تعيين مسؤول حماية بيانات وتوثيق سجل المعالجة'],
          ['الاستضافة', 'المنصة مصممة للاستضافة داخل المملكة، ويُؤكَّد الموقع كتابياً لكل عميل', 'نشر قائمة مزودي الاستضافة والمعالجة الفرعيين'],
          ['أمن المعلومات', 'صُممت المنصة لتشفير الاتصال، ومنح الصلاحيات حسب الدور، وتسجيل كل وصول', 'السعي للحصول على شهادة ISO 27001'],
          ['الذكاء الاصطناعي', 'نطاق إداري مكتوب لكل وكيل، ومراجعة بشرية لكل ناتج قبل أن يصل إلى ملف المريض أو شركة التأمين', 'نشر سياسة استخدام الذكاء الاصطناعي في منتجاتنا'],
          ['قواعد التأمين الصحي', 'مبنية حول دليل تنفيذ نفيس ومعايير الترميز المعتمدة', 'تحديث القواعد مع كل إصدار رسمي جديد'],
        ],
        caption: 'لا نحمل حالياً أي شهادة أو اعتماد من جهة تنظيمية. سنحدّث هذا الجدول عند حصولنا على أي منها.',
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'أسئلة فرق المشتريات والامتثال',
        items: [
          {
            q: 'هل توقّعون اتفاقية عدم إفصاح واتفاقية معالجة بيانات؟',
            a: 'نعم. نوقّع اتفاقية عدم إفصاح قبل استلام أي ملف إن طلبتم ذلك، حتى في المراجعة المجانية. وعند التعاقد نوقّع اتفاقية معالجة بيانات تحدد نوع البيانات، والغرض، ومدة الحفظ، وطريقة الحذف، ومسؤوليات كل طرف وفق نظام حماية البيانات الشخصية. ونرسل لكم نموذج الاتفاقية لمراجعته.',
          },
          {
            q: 'وين تُستضاف بيانات المرضى؟',
            a: 'المنصة مصممة للاستضافة داخل المملكة، ونؤكد لكل عميل موقع الاستضافة ومزودها كتابياً قبل التشغيل. وأي معالجة خارج المملكة، إن وُجدت، نذكرها صراحة في العقد وفي اتفاقية معالجة البيانات، ولا تتم إلا بموافقتكم وبالضمانات التي يشترطها نظام حماية البيانات الشخصية في المملكة.',
          },
          {
            q: 'هل تستخدمون بياناتنا لتدريب نماذج الذكاء الاصطناعي؟',
            a: 'لا نستخدم بيانات منشأتكم أو مرضاكم لتدريب نماذج تخدم عملاء آخرين. تُستخدم البيانات لتقديم الخدمة لكم فقط، وفق اتفاقية معالجة البيانات. وإن رغبتم في تحسين أداء الوكيل على حالاتكم أنتم، نتفق على ذلك كتابياً ونحدد البيانات المستخدمة. ويحق لكم إلغاء هذه الموافقة متى شئتم.',
          },
          {
            q: 'ماذا يحدث لبياناتنا عند انتهاء العقد؟',
            a: 'نسلّمكم بياناتكم بصيغة قابلة للقراءة إن طلبتم، ثم نحذفها من المنصة خلال المدة المتفق عليها في العقد، ونؤكد الحذف كتابياً. ويبقى من حق كل مريض أن يطلب الاطلاع على بياناته أو تصحيحها أو حذفها، وفق نظام حماية البيانات الشخصية. ونساعد المنشأة في الرد على هذه الطلبات.',
          },
          {
            q: 'هل لديكم شهادة ISO 27001؟',
            a: 'ليس بعد، ونعمل للحصول عليها. لا نحمل اليوم أي شهادة أو اعتماد من جهة تنظيمية، ولا ندّعي ما لا نملكه. صُممت المنصة لتشفير الاتصال، ومنح الصلاحيات حسب الدور، وتسجيل كل وصول إلى البيانات. ونجيب عن استبيانات الأمان لدى فرقكم بالتفصيل، ونحدّث هذه الصفحة عند أي تغيير.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'أرسلوا استبيان الأمان لديكم',
        text: 'نجيب عن أسئلة فرق تقنية المعلومات والامتثال كتابياً، قبل أي تجربة.',
        primary: { label: 'تواصل مع فريقنا', to: 'contact' },
        secondary: { label: 'تعرّف على الوكلاء الأذكياء', to: 'agents' },
      },
    ],
  },
  en: {
    meta: {
      title: 'Security, Privacy and Compliance | NEXDAN',
      description:
        'How NEXDAN protects patient data under the PDPL: hosting designed for the Kingdom, human review, administrative-only agents and NPHIES rules built in.',
      ogTitle: 'Security and compliance at NEXDAN',
    },
    breadcrumb: 'Security and compliance',
    h1: 'Security and compliance: how we protect your organisation’s and patients’ data',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'This page is for procurement, IT and compliance teams. It explains where data is hosted, who can reach it, the limits of AI in our products, and what we are working towards but have not reached yet.',
        primary: { label: 'Talk to our team', to: 'contact' },
        secondary: { label: 'Read the privacy notice', to: 'privacy' },
      },
      {
        kind: 'visual-aid',
        visual: 'data-residency',
        id: 'residency',
        heading: 'Where data is hosted',
        intro: 'This is the design we build on. We confirm the hosting location and provider to every client in writing before go-live.',
        label: null,
        caption: 'The platform’s target design, not a description of the public website.',
        data: {
          zones: [
            { id: 'clinic', title: 'Your organisation', inKingdom: true, items: ['Hospital information system (HIS)', 'Appointment schedule', 'Authorised staff'] },
            { id: 'platform', title: 'NEXDAN platform', inKingdom: true, items: ['Claims and appointment data', 'Recordings and transcripts', 'A log of every access to data'] },
            { id: 'outside', title: 'Outside the Kingdom', inKingdom: false, items: ['Any processing outside the Kingdom is stated in the contract, and happens only with your consent and the safeguards the law requires'] },
          ],
          flows: [
            { from: 'clinic', to: 'platform', label: 'Encrypted connection' },
            { from: 'platform', to: 'clinic', label: 'Check results, drafts and reports' },
          ],
          note: 'Your organisation’s data remains yours, and is deleted when the contract ends as we agree.',
        },
      },
      {
        kind: 'prose',
        id: 'pdpl',
        heading: 'How do you handle health data under the Personal Data Protection Law?',
        answer:
          'Saudi Arabia’s Personal Data Protection Law classifies health data as sensitive data, and the Saudi Data and AI Authority (SDAIA) enforces it. So we collect as little data as possible, limit access to the people who need it, and delete data once its purpose is served.',
        blocks: [
          {
            type: 'p',
            text: 'The law came into force on 14 September 2023 and became fully enforceable when the grace period ended on 14 September 2024. It requires appropriate safeguards when data is transferred to countries not deemed adequate.',
            cite: [{ label: 'Clyde & Co, September 2024', url: PDPL_DATES_URL }],
          },
          {
            type: 'list',
            ordered: false,
            items: [
              'We ask only for the data the service needs. The free claims review starts from a file without patient names or ID numbers.',
              'The platform is designed to grant access by role and to log every access.',
              'Call and visit recordings are kept for the period you agree with us, then deleted.',
              'We sign a data processing agreement with every client that sets out roles and responsibilities.',
            ],
            cite: [{ label: 'Personal Data Protection Law, Article 1 (definitions) and Article 4 (rights)', url: PDPL_TEXT_URL }],
          },
        ],
      },
      {
        kind: 'prose',
        id: 'scope',
        heading: 'Why do your agents stay within administrative work?',
        answer:
          'Saudi FDA guidance excludes from the medical device definition health IT intended solely for administrative or communication support, such as appointment scheduling, patient admission, billing processing and secure messaging. We designed our agents to stay inside that scope: no diagnosis, no triage and no treatment recommendations.',
        blocks: [
          {
            type: 'p',
            text: 'How software is classified depends on its intended use. Software that analyses medical information to suggest a diagnosis or treatment may be a medical device, which is why we set each agent’s limits in writing and agree the rules for handing over to staff with every clinic before go-live.',
            cite: [{ label: 'Saudi FDA, Guidance on Digital Health Products MDS-G27, version 1.0, section 1.2.4', url: SFDA_URL }],
          },
          {
            type: 'callout',
            text: 'Every agent is designed to introduce itself as an AI assistant, and every medical question is passed to a member of the clinic team.',
            cta: { label: 'See each agent’s scope', to: 'agents', hash: 'scope' },
          },
        ],
      },
      {
        kind: 'prose',
        id: 'human-review',
        heading: 'Who reviews what the AI writes?',
        answer:
          'No AI output reaches a patient’s record or an insurer without a person reviewing it. The doctor approves and signs the draft note, the claims team decides what is submitted after the check, and the supervisor reviews call quality reports.',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'The claims check shows the finding, its code and its cause; the decision is the staff member’s.',
              'A draft note is not saved to the medical record before the doctor signs it.',
              'The AI receptionist only books and confirms, and passes everything else on.',
              'The platform is designed to keep a record of every conversation and every check, which you can go back to.',
            ],
          },
        ],
      },
      {
        kind: 'prose',
        id: 'nphies',
        heading: 'Is the claims platform certified by NPHIES?',
        answer:
          'We do not claim certification we do not hold. The claims platform is built around the rules published in the NPHIES implementation guide, including the official rejection reason codes, and around the coding standards used in the Kingdom. NPHIES itself validates messages and rejects invalid ones; it does not adjudicate claims.',
        blocks: [
          {
            type: 'p',
            text: 'The Kingdom has used ICD-10-AM, ACHI and ACS 10th edition since 1 January 2020, and version 2 of the Saudi Billing System (SBS) since 1 June 2023. The platform’s rules are updated whenever an official update is published.',
            cite: [
              { label: 'Al Tamimi & Company, August 2024', url: CODING_URL },
              { label: 'NPHIES Implementation Guide: Adjudication Reason code system', url: NPHIES_CODES_URL },
              { label: 'NPHIES Implementation Guide: introduction', url: NPHIES_INTRO_URL },
            ],
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'commitments',
        heading: 'How we build and run the platform, and what we are working towards',
        intro: 'These are our commitments in how the platform is designed and run, set out for each client in the contract before go-live. We keep them separate from what we have not reached yet.',
        columns: ['Area', 'How we build and run it', 'Working towards'],
        rows: [
          ['Data protection', 'We follow the Personal Data Protection Law and sign a data processing agreement with every client before go-live', 'Appointing a data protection officer and documenting the record of processing'],
          ['Hosting', 'The platform is designed for hosting inside the Kingdom, and the location is confirmed to each client in writing', 'Publishing our list of hosting providers and sub-processors'],
          ['Information security', 'Designed for encrypted connections, role-based access and a log of every access', 'Working towards ISO 27001 certification'],
          ['AI', 'A written administrative scope for every agent, and human review of every output before it reaches a patient record or an insurer', 'Publishing our AI use policy'],
          ['Health insurance rules', 'Built around the NPHIES implementation guide and the Kingdom’s coding standards', 'Updating the rules with every new official release'],
        ],
        caption: 'We currently hold no certification or accreditation from any regulator. We will update this table when that changes.',
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'Questions from procurement and compliance teams',
        items: [
          {
            q: 'Do you sign NDAs and data processing agreements?',
            a: 'Yes. We sign a non-disclosure agreement before receiving any file if you ask, including for the free review. When we contract, we sign a data processing agreement that sets out the data, the purpose, the retention period, how it is deleted, and each party’s responsibilities under the Personal Data Protection Law. We send you the draft to review.',
          },
          {
            q: 'Where is patient data hosted?',
            a: 'The platform is designed for hosting inside the Kingdom, and we confirm the hosting location and provider to each client in writing before go-live. Any processing outside the Kingdom, if there is any, is stated in the contract and the data processing agreement, and happens only with your consent and the safeguards the Saudi Personal Data Protection Law requires.',
          },
          {
            q: 'Do you use our data to train AI models?',
            a: 'We do not use your organisation’s or patients’ data to train models that serve other clients. Data is used only to provide the service to you, under the data processing agreement. If you want the agent tuned to your own cases, we agree that in writing and define which data is used. You can withdraw that agreement at any time.',
          },
          {
            q: 'What happens to our data when the contract ends?',
            a: 'We hand your data back in a readable format if you ask, then delete it from the platform within the period agreed in the contract and confirm the deletion in writing. Each patient keeps the right to access, correct or request deletion of their data under the Personal Data Protection Law, and we help you respond to those requests.',
          },
          {
            q: 'Are you ISO 27001 certified?',
            a: 'Not yet; we are working towards it. Today we hold no certification or accreditation from any regulator, and we do not claim what we do not have. The platform is designed for encrypted connections, role-based access and a log of every access to data. We answer your security questionnaires in detail and update this page when anything changes.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'Send us your security questionnaire',
        text: 'We answer your IT and compliance teams’ questions in writing, before any pilot.',
        primary: { label: 'Talk to our team', to: 'contact' },
        secondary: { label: 'See the AI agents', to: 'agents' },
      },
    ],
  },
} satisfies Bilingual<TrustPage>;
