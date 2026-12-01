// /ai-agents/receptionist/ — AI voice receptionist ("نيكسدان للاستقبال" / "NEXDAN Reception", proposed name).
// Signature visual: a Saudi-dialect booking call transcript (administrative only), shown early.
import type {
  Bilingual, PageShell, HeroSection, CallTranscriptVisual, ProblemSection, FeatureBentoSection,
  RoiCalculatorVisual, RiskReversalSection, FaqSection, CtaBandSection,
} from '../types';

export interface ReceptionistPage extends PageShell {
  productName: string;
  sections: [
    HeroSection,
    CallTranscriptVisual,
    ProblemSection,
    FeatureBentoSection,
    RoiCalculatorVisual,
    RiskReversalSection,
    FaqSection,
    CtaBandSection,
  ];
}

export const page = {
  ar: {
    meta: {
      title: 'موظف استقبال ذكي للعيادات يحجز المواعيد | نيكسدان',
      description:
        'موظف استقبال ذكي بُني ليفهم اللهجة السعودية: يرد على مكالمات العيادة وواتساب، ويحجز المواعيد في نظامكم، ويحوّل كل سؤال طبي إلى فريقكم. اطلب عرضاً تجريبياً.',
      ogTitle: 'موظف استقبال ذكي يرد على مكالمات عيادتكم ويحجز المواعيد',
    },
    breadcrumb: 'موظف الاستقبال الذكي',
    h1: 'موظف استقبال ذكي للعيادات يرد على المكالمات ويحجز المواعيد',
    productName: 'نيكسدان للاستقبال',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'صُمم «نيكسدان للاستقبال» ليرد على المكالمات ورسائل واتساب، وبُني ليفهم اللهجة السعودية. يحجز المواعيد ويعدّلها في نظام العيادة، ويحوّل إلى فريقكم كل سؤال طبي، وكل طلب لم يُجهَّز له.',
        primary: { label: 'اطلب عرضاً تجريبياً', to: 'contact', interest: 'receptionist' },
        secondary: { label: 'اقرأ مثالاً لمكالمة حجز', to: 'receptionist', hash: 'call' },
        note: 'يمكنكم البدء بمكالمات ما بعد الدوام على فرع واحد، وإيقافه في أي وقت.',
      },
      {
        kind: 'visual-aid',
        visual: 'call-transcript',
        id: 'call',
        heading: 'هكذا تجري مكالمة الحجز',
        intro: 'يتحدث المريض بلهجته، فيحجز الوكيل الموعد ويؤكده. وحين يُطرح سؤال طبي، يحوّله إلى موظف.',
        label: 'مثال توضيحي',
        caption: 'مكالمة افتراضية للتوضيح. أسماء العيادة والطبيب والمواعيد أمثلة.',
        data: {
          title: 'مكالمة حجز موعد',
          context: [
            { label: 'العيادة', value: 'عيادة أسنان (مثال)' },
            { label: 'الوقت', value: '12:15 ظهراً، والخطوط مشغولة' },
            { label: 'القناة', value: 'مكالمة هاتفية' },
          ],
          speakers: { patient: 'المريض', agent: 'موظف الاستقبال الذكي', event: 'النظام' },
          lines: [
            { speaker: 'patient', text: 'السلام عليكم، أبغى أحجز موعد تنظيف أسنان.' },
            { speaker: 'agent', text: 'وعليكم السلام، حيّاك الله. معك المساعد الذكي للعيادة، وللحالات الطارئة اتصل على 997. عندنا موعد الأربعاء الساعة 4:30 العصر مع د. هند، أو الخميس الساعة 10 الصبح. وش يناسبك؟' },
            { speaker: 'patient', text: 'الأربعاء زين. وتقبلون التأمين حقي؟ هو من الشغل.' },
            { speaker: 'agent', text: 'أبشر، بسجّل اسم شركة التأمين في الحجز، والفريق يتأكد من التغطية قبل موعدك.' },
            { speaker: 'patient', text: 'تمام، برسل لكم صورة البطاقة على الواتساب.' },
            { speaker: 'agent', text: 'تم، حجزت لك الأربعاء 4:30 العصر مع د. هند. بيوصلك التأكيد على الواتساب، وأرسل صورة البطاقة في نفس المحادثة.' },
            { speaker: 'event', text: 'موعد جديد في نظام العيادة · الأربعاء 4:30 م · د. هند · تنظيف أسنان' },
            { speaker: 'patient', text: 'الله يعطيك العافية. سؤال أخير: عندي ألم في ضرسي من أمس، آخذ مسكّن؟' },
            { speaker: 'agent', text: 'سلامتك ما تشوف شر. هذا سؤال طبي وما أقدر أجاوب عليه، بحوّلك الحين على أحد من فريق العيادة.' },
            { speaker: 'event', text: 'تحويل إلى موظف الاستقبال مع ملخص المكالمة' },
          ],
          outcome: 'حُجز الموعد، وأُرسل التأكيد، وحُوّل السؤال الطبي إلى موظف.',
          scopeNote: 'صُمم الوكيل ليعرّف بنفسه بوصفه مساعداً ذكياً، ويذكر رقم الطوارئ 997 في بداية كل مكالمة دون أن يقيّم حالة المتصل. ولا يجيب عن الأسئلة الطبية، بل يحوّلها إلى فريق العيادة مع ملخص مكتوب للمكالمة.',
        },
      },
      {
        kind: 'problem',
        id: 'problem',
        heading: 'كل مكالمة فائتة موعدٌ لم يُحجز',
        body: [
          'يتصل المريض في وقت الذروة أو بعد إغلاق العيادة، فلا يجد من يرد. بعضهم يعاود الاتصال، وبعضهم يحجز في مكان آخر. وتتراكم رسائل واتساب حتى صباح اليوم التالي.',
          'ولا يستطيع موظف الاستقبال أن يرد على الهاتف ويخدم المريض الواقف أمامه في اللحظة نفسها.',
        ],
      },
      {
        kind: 'feature-bento',
        id: 'capabilities',
        heading: 'ما يتولاه موظف الاستقبال الذكي',
        items: [
          { title: 'الرد على المكالمات وواتساب', text: 'صُمم ليرد على مدار الساعة، بالعربية والإنجليزية، على الرقم الذي يعرفه مرضاكم.' },
          { title: 'حجز المواعيد وتعديلها وإلغاؤها', text: 'صُمم ليحجز مباشرة في جدول المواعيد لديكم، حسب الطبيب والخدمة والفرع.' },
          { title: 'الإجابة عن الأسئلة المتكررة', text: 'الدوام، والموقع، والأسعار المعلنة، وشركات التأمين التي تتعاملون معها، بالصيغة التي تعتمدونها أنتم.' },
          { title: 'التحويل إلى فريقكم', text: 'أي سؤال طبي أو شكوى أو طلب للتحدث مع موظف يصل إلى فريقكم، ومعه ملخص مكتوب للمكالمة.' },
          { title: 'سجل لكل محادثة', text: 'صُمم ليحفظ تسجيلاً صوتياً ونصاً مكتوباً لكل مكالمة ورسالة، يراجعهما المشرف متى شاء.' },
        ],
      },
      {
        kind: 'visual-aid',
        visual: 'roi-calculator',
        id: 'calculator',
        heading: 'كم موعداً يضيع بسبب المكالمات الفائتة؟',
        intro: 'أدخل أرقام عيادتك. القيم الظاهرة أمثلة للتجربة، وليست متوسطات للسوق.',
        label: 'مثال توضيحي',
        data: {
          inputsHeading: 'أرقام عيادتك',
          outputsHeading: 'النتيجة',
          inputs: [
            { id: 'callsPerDay', label: 'عدد المكالمات يومياً', unit: 'مكالمة', default: 80, min: 5, max: 3000, step: 5 },
            { id: 'unansweredPct', label: 'نسبة المكالمات الفائتة', unit: '%', default: 15, min: 0, max: 80, step: 1 },
            { id: 'bookingPct', label: 'نسبة المكالمات التي تنتهي بحجز عادةً', unit: '%', default: 40, min: 0, max: 100, step: 5 },
            { id: 'visitValue', label: 'متوسط قيمة الزيارة', unit: 'ريال', default: 350, min: 50, max: 20000, step: 10 },
            { id: 'workingDays', label: 'أيام العمل في الشهر', unit: 'يوم', default: 26, min: 1, max: 31, step: 1 },
          ],
          outputs: [
            { id: 'missedCalls', label: 'مكالمات فائتة شهرياً', unit: 'مكالمة', formula: 'callsPerDay * unansweredPct / 100 * workingDays' },
            { id: 'missedBookings', label: 'حجوزات محتملة ضائعة شهرياً', unit: 'موعد', formula: 'callsPerDay * unansweredPct / 100 * workingDays * bookingPct / 100' },
            { id: 'missedValue', label: 'قيمتها التقديرية شهرياً', unit: 'ريال', formula: 'callsPerDay * unansweredPct / 100 * workingDays * bookingPct / 100 * visitValue' },
          ],
          exampleNote: 'القيم الافتراضية أمثلة. استبدلها بأرقام عيادتك من سجل المكالمات.',
          disclaimer:
            'تحسب الحاسبة النتيجة من الأرقام التي تدخلها فقط. ولأن بعض المتصلين يعاودون الاتصال، فالنتيجة تقدير أعلى لما قد يضيع، وليست وعداً بعائد.',
          rangeHint: 'أدخل رقماً بين {min} و{max}.',
          next: {
            lead: 'بحسب أرقامك، يفوت عيادتك نحو {n} من المكالمات كل شهر. اطلب عرضاً على خدماتك ومواعيدك، وابدأ بمكالمات ما بعد الدوام في فرع واحد.',
            countFrom: 'missedCalls',
            cta: { label: 'اطلب عرضاً تجريبياً', to: 'contact', interest: 'receptionist' },
            note: 'يمكنك إيقافه في أي وقت، فتعود المكالمات إلى فريقك.',
          },
        },
      },
      {
        kind: 'risk-reversal',
        id: 'pilot',
        heading: 'ابدؤوا بمكالمات ما بعد الدوام',
        body:
          'في التجربة يرد الوكيل على المكالمات التي تصل بعد إغلاق العيادة فقط، على فرع واحد. لا يتغير شيء في عمل الاستقبال نهاراً، وترون كل مكالمة ونتيجتها في تقرير أسبوعي.',
        terms: [
          'عرض تجريبي على قائمة خدماتكم وأطبائكم قبل أي اتفاق.',
          'تعتمدون نصوص الوكيل وقواعد التحويل كتابياً قبل التشغيل.',
          'يمكنكم إيقافه في أي وقت، فتعود المكالمات إلى رقمكم المعتاد.',
          'نتولى الإعداد والربط بجدول المواعيد بأنفسنا.',
        ],
        cta: { label: 'اطلب عرضاً تجريبياً', to: 'contact', interest: 'receptionist' },
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'أسئلة عن موظف الاستقبال الذكي',
        items: [
          {
            q: 'هل يتكلم موظف الاستقبال الذكي باللهجة السعودية؟',
            a: 'بُني الوكيل ليفهم اللهجة السعودية ويرد بها في المكالمات، وليكتب بالعربية الفصحى في الرسائل إن رغبتم، وليتحدث الإنجليزية أيضاً. ولأن اللهجات تختلف بين المناطق، يجري العرض التجريبي على أسئلة مرضاكم المتكررة، فتسمعون أداءه بأنفسكم، ونعدّل النصوص حسب ملاحظاتكم قبل التشغيل.',
          },
          {
            q: 'هل يرتبط بنظام المواعيد عندنا؟',
            a: 'نعم، صُمم الوكيل ليحجز المواعيد ويعدّلها مباشرة في جدول المواعيد لديكم، حسب الطبيب والخدمة والفرع، فيظهر كل حجز لفريقكم في النظام نفسه. نتولى الربط بأنفسنا بالتنسيق مع فريقكم التقني ومزوّد النظام. وإن تعذّر الربط المباشر في البداية، يسجّل الوكيل طلب الحجز ويؤكده فريقكم.',
          },
          {
            q: 'وش يصير إذا سأل المريض سؤالاً طبياً؟',
            a: 'لا يجيب الوكيل عن أي سؤال طبي، ولا يقيّم الأعراض، ولا يحكم على درجة الاستعجال. يخبر المريض بأنه سيحوّله، ثم ينقل المكالمة إلى موظف مع ملخص مكتوب. وتبدأ كل مكالمة بالتنبيه نفسه للجميع: في الحالات الطارئة اتصل على 997 أو توجّه إلى أقرب قسم طوارئ. وبعد الدوام يسجّل طلب اتصال.',
          },
          {
            q: 'هل يرد على رسائل واتساب؟',
            a: 'نعم. يرد الوكيل على رسائل واتساب بالقواعد نفسها التي يتبعها في المكالمات: يحجز ويعدّل ويجيب عن الأسئلة الإدارية، ويحوّل الطبي إلى فريقكم. ويرسل تأكيد الحجز والتذكير على واتساب، فتبقى محادثة المريض مع العيادة في مكان واحد. وتعتمدون صيغة الرسائل قبل التشغيل.',
          },
          {
            q: 'هل يعرف المريض أنه يكلم ذكاءً اصطناعياً؟',
            a: 'نعم. صُمم الوكيل ليعرّف بنفسه في بداية كل مكالمة بأنه المساعد الذكي للعيادة، ويمكن للمريض أن يطلب التحدث مع موظف في أي لحظة فيُحوَّل فوراً. ونعتمد صيغة التعريف مع العيادة قبل التشغيل، لأن الوضوح مع المريض جزء من ثقته بالعيادة.',
          },
          {
            q: 'كم تكلفة موظف الاستقبال الذكي؟',
            a: 'تعتمد التكلفة على عدد الفروع وحجم المكالمات والرسائل. بعد العرض التجريبي، حين نعرف حجم العمل ونطاق التجربة، نقدّم عرض سعر مكتوباً بالريال يوضح ما يشمله، مثل الإعداد والربط بجدول المواعيد والتقارير الأسبوعية. والعرض التجريبي نفسه بلا رسوم، ولا يترتب عليه أي التزام.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'اسمعوا الوكيل يحجز موعداً في عيادتكم',
        text: 'أرسلوا الطلب، ونجهّز عرضاً على قائمة خدماتكم وأطبائكم ودوامكم.',
        primary: { label: 'اطلب عرضاً تجريبياً', to: 'contact', interest: 'receptionist' },
        secondary: { label: 'تعرّف على المتابعة والتذكير', to: 'followUp' },
      },
    ],
  },
  en: {
    meta: {
      title: 'AI Receptionist for Clinics in Saudi Arabia | NEXDAN',
      description:
        'An AI receptionist built for Saudi dialect: answers clinic calls and WhatsApp, books appointments in your system, and passes medical questions to staff.',
      ogTitle: 'An AI receptionist that answers your clinic’s calls and books appointments',
    },
    breadcrumb: 'AI receptionist',
    h1: 'An AI receptionist for clinics that answers calls and books appointments',
    productName: 'NEXDAN Reception',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'NEXDAN Reception is designed to answer calls and WhatsApp messages, and built to understand Saudi dialect. It books and changes appointments in the clinic system, and passes every medical question, and anything it is not set up for, to your team.',
        primary: { label: 'Request a demo', to: 'contact', interest: 'receptionist' },
        secondary: { label: 'Read a sample booking call', to: 'receptionist', hash: 'call' },
        note: 'You can start with after-hours calls on one branch, and switch it off at any time.',
      },
      {
        kind: 'visual-aid',
        visual: 'call-transcript',
        id: 'call',
        heading: 'A booking call as it happens',
        intro: 'The patient speaks in their own dialect, and the agent books and confirms. When a medical question comes up, it passes the call to staff.',
        label: 'Illustrative example',
        caption: 'A made-up call, translated from Saudi Arabic. Clinic, doctor and times are examples.',
        data: {
          title: 'Appointment booking call',
          context: [
            { label: 'Clinic', value: 'A dental clinic (example)' },
            { label: 'Time', value: '12:15 pm, lines busy' },
            { label: 'Channel', value: 'Phone call' },
          ],
          speakers: { patient: 'Patient', agent: 'AI receptionist', event: 'System' },
          lines: [
            { speaker: 'patient', text: 'Hello, I’d like to book a teeth cleaning.' },
            { speaker: 'agent', text: 'Hello and welcome. This is the clinic’s AI assistant; for an emergency, please call 997. We have Wednesday at 4:30 pm with Dr Hind, or Thursday at 10 am. Which suits you?' },
            { speaker: 'patient', text: 'Wednesday is good. Do you take my insurance? It’s through work.' },
            { speaker: 'agent', text: 'Of course. I’ll add your insurer to the booking and the team will check your coverage before the appointment.' },
            { speaker: 'patient', text: 'Fine, I’ll send you a photo of the card on WhatsApp.' },
            { speaker: 'agent', text: 'You’re booked for Wednesday at 4:30 pm with Dr Hind. The confirmation will arrive on WhatsApp, and you can send the card photo in the same chat.' },
            { speaker: 'event', text: 'New appointment in the clinic system · Wednesday 4:30 pm · Dr Hind · Cleaning' },
            { speaker: 'patient', text: 'Thank you. One last thing: I’ve had a toothache since yesterday. Should I take a painkiller?' },
            { speaker: 'agent', text: 'I’m sorry to hear that. That’s a medical question I can’t answer, so I’m transferring you now to a member of the clinic team.' },
            { speaker: 'event', text: 'Transferred to the front desk with a call summary' },
          ],
          outcome: 'Appointment booked, confirmation sent, and the medical question passed to staff.',
          scopeNote: 'The agent is designed to introduce itself as an AI assistant and to state the emergency number, 997, at the start of every call without assessing the caller. It does not answer medical questions; it passes them to the clinic team with a written call summary.',
        },
      },
      {
        kind: 'problem',
        id: 'problem',
        heading: 'An unanswered call is an appointment not booked',
        body: [
          'A patient calls at peak hour or after the clinic closes and nobody answers. Some call again; some book somewhere else. WhatsApp messages pile up until the next morning.',
          'A receptionist cannot answer the phone and serve the patient standing at the desk at the same moment.',
        ],
      },
      {
        kind: 'feature-bento',
        id: 'capabilities',
        heading: 'What the AI receptionist handles',
        items: [
          { title: 'Calls and WhatsApp', text: 'Designed to answer around the clock, in Arabic and English, on the number your patients already know.' },
          { title: 'Booking, changing and cancelling', text: 'Designed to book directly in your appointment schedule, by doctor, service and branch.' },
          { title: 'Common questions', text: 'Opening hours, location, published prices and the insurers you work with, in the wording you approve.' },
          { title: 'Handover to your team', text: 'Any medical question, complaint or request to speak to a person reaches your team with a written call summary.' },
          { title: 'A record of every conversation', text: 'Designed to keep a recording and a transcript of every call and message, for the supervisor to review at any time.' },
        ],
      },
      {
        kind: 'visual-aid',
        visual: 'roi-calculator',
        id: 'calculator',
        heading: 'How many appointments do unanswered calls cost you?',
        intro: 'Enter your clinic’s figures. The values shown are examples to try, not market averages.',
        label: 'Illustrative example',
        data: {
          inputsHeading: 'Your clinic’s figures',
          outputsHeading: 'Result',
          inputs: [
            { id: 'callsPerDay', label: 'Calls per day', unit: 'calls', default: 80, min: 5, max: 3000, step: 5 },
            { id: 'unansweredPct', label: 'Share of calls not answered', unit: '%', default: 15, min: 0, max: 80, step: 1 },
            { id: 'bookingPct', label: 'Share of calls that usually end in a booking', unit: '%', default: 40, min: 0, max: 100, step: 5 },
            { id: 'visitValue', label: 'Average visit value', unit: 'SAR', default: 350, min: 50, max: 20000, step: 10 },
            { id: 'workingDays', label: 'Working days per month', unit: 'days', default: 26, min: 1, max: 31, step: 1 },
          ],
          outputs: [
            { id: 'missedCalls', label: 'Unanswered calls per month', unit: 'calls', formula: 'callsPerDay * unansweredPct / 100 * workingDays' },
            { id: 'missedBookings', label: 'Possible bookings missed per month', unit: 'appointments', formula: 'callsPerDay * unansweredPct / 100 * workingDays * bookingPct / 100' },
            { id: 'missedValue', label: 'Their estimated value per month', unit: 'SAR', formula: 'callsPerDay * unansweredPct / 100 * workingDays * bookingPct / 100 * visitValue' },
          ],
          exampleNote: 'Default values are examples. Replace them with figures from your call log.',
          disclaimer:
            'The calculator only multiplies the figures you enter. Some callers ring back, so the result is an upper estimate of what may be missed, not a promised return.',
          rangeHint: 'Enter a number between {min} and {max}.',
          next: {
            lead: 'By your figures, your clinic misses about {n} calls a month. Request a demo on your own services and schedule, and start with after-hours calls on one branch.',
            countFrom: 'missedCalls',
            cta: { label: 'Request a demo', to: 'contact', interest: 'receptionist' },
            note: 'You can switch it off at any time, and calls go back to your team.',
          },
        },
      },
      {
        kind: 'risk-reversal',
        id: 'pilot',
        heading: 'Start with after-hours calls',
        body:
          'In the pilot, the agent answers only the calls that arrive after the clinic closes, on one branch. Nothing changes at the front desk during the day, and you see every call and its outcome in a weekly report.',
        terms: [
          'A demo on your own services and doctors before any agreement.',
          'You approve the agent’s scripts and handover rules in writing before go-live.',
          'You can switch it off at any time, and calls return to your usual number.',
          'We do the setup and the connection to your appointment schedule ourselves.',
        ],
        cta: { label: 'Request a demo', to: 'contact', interest: 'receptionist' },
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'Questions about the AI receptionist',
        items: [
          {
            q: 'Does the AI receptionist speak Saudi dialect?',
            a: 'The agent is built to understand Saudi dialect and reply in it on calls, to write Modern Standard Arabic in messages if you prefer, and to speak English. Because dialects vary between regions, the demo runs on your patients’ common questions, so you hear how it performs, and we adjust the scripts to your feedback before go-live.',
          },
          {
            q: 'Does it connect to our appointment system?',
            a: 'Yes. The agent is designed to book and change appointments directly in your schedule, by doctor, service and branch, so every booking shows in your team’s system. We build the connection with your technical team and your system vendor. If a direct connection is not possible at first, the agent records the request and your team confirms it.',
          },
          {
            q: 'What happens if a patient asks a medical question?',
            a: 'The agent does not answer medical questions, assess symptoms or judge urgency. It tells the patient it will transfer them, then passes the call to staff with a written summary. Every call opens with the same notice for everyone: in an emergency, call 997 or go to the nearest emergency department. After hours, it records a callback request.',
          },
          {
            q: 'Does it answer WhatsApp messages?',
            a: 'Yes. The agent answers WhatsApp messages with the same rules it follows on calls: it books, changes and answers administrative questions, and passes medical ones to your team. It also sends booking confirmations and reminders on WhatsApp, so the patient’s conversation with the clinic stays in one place. You approve the message wording before go-live.',
          },
          {
            q: 'Do patients know they are talking to AI?',
            a: 'Yes. The agent is designed to introduce itself at the start of every call as the clinic’s AI assistant, and the patient can ask to speak to a person at any moment and is transferred straight away. We agree the wording with the clinic before go-live, because being clear with patients is part of their trust in the clinic.',
          },
          {
            q: 'How much does the AI receptionist cost?',
            a: 'Cost depends on the number of branches and the volume of calls and messages. After the demo, once we know the size of the work and the pilot scope, we send a written quote in SAR that sets out what it includes, such as setup, the schedule connection and weekly reports. The demo has no fee and no commitment.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'Hear the agent book an appointment at your clinic',
        text: 'Send a request and we prepare a demo on your services, doctors and opening hours.',
        primary: { label: 'Request a demo', to: 'contact', interest: 'receptionist' },
        secondary: { label: 'See follow-up and reminders', to: 'followUp' },
      },
    ],
  },
} satisfies Bilingual<ReceptionistPage>;
