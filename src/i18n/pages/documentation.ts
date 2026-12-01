// /ai-agents/documentation/ — clinical documentation assistant ("نيكسدان للتوثيق" / "NEXDAN Notes", proposed name).
// Signature visual: conversation excerpt → structured draft note with a missing-field flag tied to SE-1-1.
import type {
  Bilingual, PageShell, HeroSection, ProblemSection, DocumentationDraftVisual, MechanismSection,
  ComparisonSection, StatSection, FaqSection, CtaBandSection,
} from '../types';

export interface DocumentationPage extends PageShell {
  productName: string;
  sections: [
    HeroSection,
    ProblemSection,
    DocumentationDraftVisual,
    MechanismSection,
    ComparisonSection,
    StatSection,
    FaqSection,
    CtaBandSection,
  ];
}

const NPHIES_CODES_URL = 'https://portal.nphies.sa/ig/CodeSystem-adjudication-reason.html';
const STUDY_URL =
  'https://www.dovepress.com/optimizing-health-insurance-claims-processing-the-role-of-clinical-doc-peer-reviewed-fulltext-article-RMHP';

export const page = {
  ar: {
    meta: {
      title: 'توثيق طبي بالذكاء الاصطناعي يعتمده الطبيب | نيكسدان',
      description:
        'مساعد توثيق طبي بالذكاء الاصطناعي يكتب مسودة ملاحظة الزيارة من حوار الطبيب والمريض، وينبّه إلى الحقول الناقصة قبل أن تصبح سبب رفض. الطبيب يراجع ويعتمد.',
      ogTitle: 'مسودة الملاحظة جاهزة، والقرار للطبيب',
    },
    breadcrumb: 'مساعد التوثيق الطبي',
    h1: 'مساعد توثيق طبي بالذكاء الاصطناعي يكتب مسودة الزيارة، والطبيب يعتمدها',
    productName: 'نيكسدان للتوثيق',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          '«نيكسدان للتوثيق» يستمع إلى الزيارة بموافقة المريض، ويكتب مسودة منظمة: الشكوى الرئيسية، وتاريخ المرض الحالي، والفحص، والخطة كما قالها الطبيب. وينبّه إلى ما لم يُذكر، مثل العلامات الحيوية، قبل أن يصبح سبب رفض.',
        primary: { label: 'اطلب عرضاً تجريبياً', to: 'contact', interest: 'documentation' },
        secondary: { label: 'كيف يرتبط التوثيق برفض المطالبات', to: 'claims' },
      },
      {
        kind: 'problem',
        id: 'problem',
        heading: 'ملاحظة آخر اليوم تُكتب من الذاكرة',
        body: [
          'حين يؤجل الطبيب ملاحظات الزيارات إلى ما بعد آخر مريض، يكتبها من الذاكرة. وما يسقط منها، كالعلامات الحيوية أو خطة العلاج، يعود لاحقاً إلى العيادة برمز رفض من مجموعة التوثيق في نفيس.',
          'والطبيب الذي يكتب أثناء الزيارة ينظر إلى الشاشة أكثر مما ينظر إلى مريضه.',
        ],
      },
      {
        kind: 'visual-aid',
        visual: 'documentation-draft',
        id: 'draft',
        heading: 'من حوار الزيارة إلى مسودة منظمة',
        intro: 'يكتب المساعد ما قيل في الزيارة بصياغة طبية. وما لم يُذكر يظهر حقلاً ناقصاً، ومعه رمز الرفض الذي يقابله.',
        label: 'مثال توضيحي',
        caption: 'زيارة افتراضية للتوضيح. التشخيص والخطة كما قالهما الطبيب في المثال.',
        data: {
          conversationTitle: 'مقتطف من الزيارة',
          speakers: { doctor: 'الطبيب', patient: 'المريض' },
          conversation: [
            { speaker: 'doctor', text: 'سلامات، وش اللي تاعبك اليوم؟' },
            { speaker: 'patient', text: 'حلقي يوجعني من ثلاثة أيام، وصعب علي البلع، وجتني حرارة أمس بالليل.' },
            { speaker: 'doctor', text: 'فيه كحة أو زكام؟' },
            { speaker: 'patient', text: 'كحة خفيفة بس.' },
            { speaker: 'doctor', text: 'اللوزتين ملتهبة ومتضخمة شوي، وما فيه صديد، والغدد تحت الفك منتفخة بسيط. عندك التهاب بلعوم حاد. بكتب لك مسكن وخافض حرارة، وإذا ما تحسنت راجعنا بعد أسبوع.' },
          ],
          draftTitle: 'مسودة ملاحظة الزيارة',
          status: 'بانتظار مراجعة الطبيب',
          stateLabels: { drafted: 'من الحوار', missing: 'لم يُذكر', doctor: 'يحدده الطبيب' },
          fields: [
            { label: 'الشكوى الرئيسية', value: 'ألم في الحلق منذ 3 أيام مع صعوبة في البلع.', state: 'drafted' },
            { label: 'تاريخ المرض الحالي', value: 'بدأ الألم قبل 3 أيام، وارتفعت الحرارة مساء أمس. سعال خفيف، دون زكام.', state: 'drafted' },
            {
              label: 'العلامات الحيوية',
              value: 'لم تُذكر في الزيارة',
              state: 'missing',
              note: 'أضفها قبل التوقيع. غيابها يقابل رمز الرفض SE-1-1 في نفيس.',
            },
            { label: 'الفحص السريري', value: 'اللوزتان ملتهبتان ومتضخمتان قليلاً، دون صديد. تضخم بسيط في العقد اللمفاوية تحت الفك.', state: 'drafted' },
            {
              label: 'التشخيص',
              value: 'التهاب البلعوم الحاد، كما ذكره الطبيب',
              state: 'doctor',
              note: 'يُنقل كما قاله الطبيب. المساعد لا يقترح تشخيصاً.',
            },
            {
              label: 'الخطة',
              value: 'مسكن وخافض حرارة. مراجعة بعد أسبوع إذا لم تتحسن الأعراض.',
              state: 'doctor',
              note: 'الدواء والجرعة يحددهما الطبيب عند المراجعة والتوقيع.',
            },
          ],
          footer: 'لا تُحفظ الملاحظة في الملف الطبي قبل أن يراجعها الطبيب ويوقّعها.',
        },
      },
      {
        kind: 'mechanism',
        id: 'how-it-works',
        heading: 'من الزيارة إلى الملف الطبي',
        steps: [
          { title: 'موافقة المريض', text: 'يُبلَّغ المريض بأن الزيارة تُسجَّل لكتابة الملاحظة، ولا يبدأ التسجيل إلا بموافقته.' },
          { title: 'مسودة منظمة', text: 'بعد الزيارة تظهر المسودة موزعة على الحقول التي تعتمدها عيادتكم، مع تمييز الحقول الناقصة.' },
          { title: 'الطبيب يراجع ويعدّل ويوقّع', text: 'يغيّر الطبيب ما يشاء، ويكمل الناقص، ثم يعتمد الملاحظة باسمه.' },
          { title: 'تُحفظ في نظامكم', text: 'تنتقل الملاحظة المعتمدة إلى السجل الطبي في نظامكم، ويُحذف التسجيل الصوتي وفق السياسة التي تتفقون عليها معنا.' },
        ],
      },
      {
        kind: 'comparison',
        id: 'roles',
        heading: 'ما يكتبه المساعد، وما يبقى للطبيب',
        columns: ['المهمة', 'من يتولاها'],
        rows: [
          ['تفريغ الحوار وترتيبه في حقول الملاحظة', 'المساعد'],
          ['التنبيه إلى الحقول الناقصة قبل التوقيع', 'المساعد'],
          ['التشخيص', 'الطبيب وحده'],
          ['الأدوية والجرعات وخطة العلاج', 'الطبيب وحده'],
          ['اعتماد الملاحظة وحفظها في الملف الطبي', 'الطبيب وحده'],
          ['فحص المطالبة قبل رفعها على نفيس', 'فريق المطالبات، مع منصة نيكسدان للمطالبات'],
        ],
      },
      {
        kind: 'stat-with-source',
        id: 'evidence',
        heading: 'لماذا يهم اكتمال الملاحظة',
        stats: [
          {
            value: '10',
            label: 'رموز رفض في نفيس تخص كفاية التوثيق',
            context: 'منها العلامات الحيوية، والشكوى الرئيسية، والفحص السريري، وخطة العلاج (SE-1-1 إلى SE-1-10).',
            source: { label: 'دليل تنفيذ نفيس: رموز أسباب القرار', url: NPHIES_CODES_URL },
          },
          {
            value: '86.2%',
            label: 'من المطالبات المرفوضة كان سببها التوثيق، في مستشفى حكومي لا يملك وحدة لتحسين التوثيق السريري',
            context: 'من دراسة شملت 203 مطالبات مرفوضة في مستشفيين حكوميين في شرق المملكة.',
            source: { label: 'العمران وآخرون، مجلة Risk Management and Healthcare Policy، أبريل 2026', url: STUDY_URL },
          },
        ],
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'أسئلة عن التوثيق الطبي بالذكاء الاصطناعي',
        items: [
          {
            q: 'هل يشخّص مساعد التوثيق الطبي المريض أو يقترح علاجاً؟',
            a: 'لا. يكتب المساعد ما قاله الطبيب والمريض في الزيارة، ويرتبه في حقول الملاحظة، وينبّه إلى الحقول الناقصة، وتبقى مُعلَّمة حتى يكملها الطبيب. التشخيص والعلاج والجرعات يحددها الطبيب وحده، ولا تُحفظ الملاحظة في الملف الطبي قبل أن يراجعها الطبيب ويعدّلها ويوقّعها باسمه.',
          },
          {
            q: 'هل يفهم المساعد حوار الطبيب والمريض باللهجة؟',
            a: 'بُني المساعد ليفهم الحوار بالعربية، بما فيه اللهجة السعودية، ويكتب الملاحظة بالفصحى أو بالإنجليزية حسب ما تعتمده عيادتكم. ولأن المصطلحات تختلف بين التخصصات، نجرّبه في العرض التجريبي على زيارات نموذجية من تخصصكم قبل أي اتفاق، ويقيّم أطباؤكم المسودات بأنفسهم، ونعدّل حقول الملاحظة حسب آرائهم.',
          },
          {
            q: 'هل يُسجَّل صوت المريض؟ وأين يُحفظ التسجيل؟',
            a: 'يُسجَّل صوت الزيارة بعد موافقة المريض فقط، لغرض كتابة المسودة. المنصة مصممة للاستضافة داخل المملكة، والوصول إلى التسجيل محصور في من تحددونهم. ويُحذف التسجيل بعد اعتماد الملاحظة أو وفق المدة التي تتفقون عليها معنا، كما يقتضي نظام حماية البيانات الشخصية.',
          },
          {
            q: 'هل يعمل مع نظام السجل الطبي عندنا؟',
            a: 'نعم، الهدف أن تنتقل الملاحظة المعتمدة تلقائياً إلى السجل الطبي في نظامكم الحالي، دون إعادة كتابتها. نرتّب الربط، ونحدد موعد بدئه، بالتنسيق مع فريقكم التقني ومزوّد النظام. وإلى أن يكتمل الربط، يمكن للطبيب نسخ الملاحظة المعتمدة إلى النظام بخطوة واحدة.',
          },
          {
            q: 'هل يناسب كل التخصصات؟',
            a: 'نبدأ عادةً بالعيادات الخارجية، ونضبط حقول الملاحظة لكل تخصص مع أطبائكم، لأن ملاحظة طب الأسنان تختلف عن ملاحظة الطب العام. وتشمل التجربة تخصصاً واحداً وعدداً محدوداً من الأطباء، مع مقياس لجودة المسودة نتفق عليه مسبقاً، ثم نوسّع بعد أن يعتمد الأطباء جودة المسودات.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'جرّبوا المساعد على زيارة من تخصصكم',
        text: 'نجهّز عرضاً على حقول الملاحظة التي يستخدمها أطباؤكم، ويقيّمون المسودة بأنفسهم.',
        primary: { label: 'اطلب عرضاً تجريبياً', to: 'contact', interest: 'documentation' },
        secondary: { label: 'تعرّف على فحص المطالبات', to: 'claims' },
      },
    ],
  },
  en: {
    meta: {
      title: 'AI Clinical Documentation, Approved by the Doctor | NEXDAN',
      description:
        'An AI documentation assistant that drafts the visit note from the doctor–patient conversation and flags missing fields before they become a rejection.',
      ogTitle: 'The draft note is ready. The decision stays with the doctor.',
    },
    breadcrumb: 'Documentation assistant',
    h1: 'An AI documentation assistant that drafts the visit note for the doctor to approve',
    productName: 'NEXDAN Notes',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'NEXDAN Notes listens to the visit with the patient’s consent and writes a structured draft: chief complaint, history of present illness, examination, and the plan as the doctor stated it. It flags what was not said, such as vital signs, before it becomes a rejection.',
        primary: { label: 'Request a demo', to: 'contact', interest: 'documentation' },
        secondary: { label: 'How documentation affects claim rejections', to: 'claims' },
      },
      {
        kind: 'problem',
        id: 'problem',
        heading: 'A note written after clinic is written from memory',
        body: [
          'When doctors leave visit notes until after the last patient, they write them from memory. What slips at that moment, such as vital signs or the treatment plan, comes back to the clinic later as a rejection code from the NPHIES documentation group.',
          'And a doctor who types during the visit looks at the screen more than at the patient.',
        ],
      },
      {
        kind: 'visual-aid',
        visual: 'documentation-draft',
        id: 'draft',
        heading: 'From the visit conversation to a structured draft',
        intro: 'The assistant writes what was said, in clinical wording. Anything not said shows as a missing field, with the rejection code it corresponds to.',
        label: 'Illustrative example',
        caption: 'A made-up visit, translated from Saudi Arabic. The diagnosis and plan are as the doctor stated them in the example.',
        data: {
          conversationTitle: 'Excerpt from the visit',
          speakers: { doctor: 'Doctor', patient: 'Patient' },
          conversation: [
            { speaker: 'doctor', text: 'What brings you in today?' },
            { speaker: 'patient', text: 'My throat has been sore for three days, it’s hard to swallow, and I had a fever last night.' },
            { speaker: 'doctor', text: 'Any cough or runny nose?' },
            { speaker: 'patient', text: 'Just a slight cough.' },
            { speaker: 'doctor', text: 'Your tonsils are inflamed and a little enlarged, no pus, and the glands under the jaw are slightly enlarged. You have acute pharyngitis. I’ll prescribe a painkiller and something for the fever; come back in a week if it hasn’t improved.' },
          ],
          draftTitle: 'Draft visit note',
          status: 'Awaiting doctor review',
          stateLabels: { drafted: 'From the conversation', missing: 'Not stated', doctor: 'Doctor decides' },
          fields: [
            { label: 'Chief complaint', value: 'Sore throat for 3 days with difficulty swallowing.', state: 'drafted' },
            { label: 'History of present illness', value: 'Pain began 3 days ago; fever last night. Slight cough, no runny nose.', state: 'drafted' },
            {
              label: 'Vital signs',
              value: 'Not stated in the visit',
              state: 'missing',
              note: 'Add them before signing. Missing vital signs correspond to NPHIES rejection code SE-1-1.',
            },
            { label: 'Examination', value: 'Tonsils inflamed and slightly enlarged, no exudate. Mild submandibular lymphadenopathy.', state: 'drafted' },
            {
              label: 'Diagnosis',
              value: 'Acute pharyngitis, as stated by the doctor',
              state: 'doctor',
              note: 'Recorded as the doctor said it. The assistant does not suggest a diagnosis.',
            },
            {
              label: 'Plan',
              value: 'Painkiller and antipyretic. Review in one week if symptoms do not improve.',
              state: 'doctor',
              note: 'Medicine and dose are set by the doctor when reviewing and signing.',
            },
          ],
          footer: 'The note is not saved to the medical record until the doctor reviews and signs it.',
        },
      },
      {
        kind: 'mechanism',
        id: 'how-it-works',
        heading: 'From the visit to the medical record',
        steps: [
          { title: 'Patient consent', text: 'The patient is told the visit is recorded to write the note, and recording starts only with their consent.' },
          { title: 'A structured draft', text: 'After the visit, the draft appears in the fields your clinic uses, with missing fields marked.' },
          { title: 'The doctor reviews, edits and signs', text: 'The doctor changes anything, completes what is missing, and approves the note under their own name.' },
          { title: 'Saved to your system', text: 'The approved note moves to the medical record in your system, and the audio is deleted under the policy you agree with us.' },
        ],
      },
      {
        kind: 'comparison',
        id: 'roles',
        heading: 'What the assistant writes, and what stays with the doctor',
        columns: ['Task', 'Who does it'],
        rows: [
          ['Transcribing the conversation and arranging it in note fields', 'The assistant'],
          ['Flagging missing fields before signing', 'The assistant'],
          ['Diagnosis', 'The doctor only'],
          ['Medicines, doses and the treatment plan', 'The doctor only'],
          ['Approving the note and saving it to the medical record', 'The doctor only'],
          ['Checking the claim before it goes to NPHIES', 'The claims team, with NEXDAN Claims'],
        ],
      },
      {
        kind: 'stat-with-source',
        id: 'evidence',
        heading: 'Why a complete note matters',
        stats: [
          {
            value: '10',
            label: 'NPHIES rejection codes concern documentation adequacy',
            context: 'Including vital signs, chief complaint, physical examination and treatment plan (SE-1-1 to SE-1-10).',
            source: { label: 'NPHIES Implementation Guide: Adjudication Reason code system', url: NPHIES_CODES_URL },
          },
          {
            value: '86.2%',
            label: 'of rejected claims were documentation-related at a public hospital without a clinical documentation improvement unit',
            context: 'From a study of 203 rejected claims at two public hospitals in eastern Saudi Arabia.',
            source: { label: 'Alumran et al., Risk Management and Healthcare Policy, April 2026', url: STUDY_URL },
          },
        ],
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'Questions about AI clinical documentation',
        items: [
          {
            q: 'Does the documentation assistant diagnose patients or suggest treatment?',
            a: 'No. The assistant writes down what the doctor and patient said in the visit, arranges it in note fields and flags missing ones, which stay marked until the doctor completes them. Diagnosis, treatment and doses are decided by the doctor alone, and the note is not saved to the medical record until the doctor reviews, edits and signs it.',
          },
          {
            q: 'Does it understand doctor–patient conversations in dialect?',
            a: 'The assistant is built to understand conversations in Arabic, including Saudi dialect, and to write the note in Modern Standard Arabic or English as your clinic prefers. Because terminology differs between specialties, the demo runs on sample visits from your specialty before you agree to anything; your doctors judge the drafts, and we adjust the note fields to their feedback.',
          },
          {
            q: 'Is the patient’s voice recorded, and where is the recording kept?',
            a: 'The visit audio is recorded only with the patient’s consent, and only to write the draft. The platform is designed for hosting inside the Kingdom, and access to recordings is limited to people you name. Recordings are deleted after the note is approved, or after a period you agree with us, as the Personal Data Protection Law requires.',
          },
          {
            q: 'Does it work with our medical record system?',
            a: 'Yes. The aim is for the approved note to move into the medical record in your current system automatically, without retyping. We arrange the connection, and when it starts, with your technical team and your system vendor. Until it is in place, the doctor can copy the approved note into the system in one step.',
          },
          {
            q: 'Does it suit every specialty?',
            a: 'We usually start with outpatient clinics and set up the note fields for each specialty with your doctors, because a dental note differs from a general practice note. The pilot covers one specialty and a few doctors, with a draft-quality measure agreed in advance, and expands once the doctors are satisfied with the drafts.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'Try the assistant on a visit from your specialty',
        text: 'We prepare a demo on the note fields your doctors use, and they judge the draft themselves.',
        primary: { label: 'Request a demo', to: 'contact', interest: 'documentation' },
        secondary: { label: 'See the claims check', to: 'claims' },
      },
    ],
  },
} satisfies Bilingual<DocumentationPage>;
