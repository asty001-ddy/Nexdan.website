// /ai-agents/patient-follow-up/ — reminders, rescheduling, post-visit admin follow-up and call quality review
// ("نيكسدان للمتابعة" / "NEXDAN Follow-up" and "نيكسدان لجودة المكالمات" / "NEXDAN Call Review", proposed names).
// Signature visual: one patient's reminder timeline, including a freed slot offered to the waiting list.
import type {
  Bilingual, PageShell, HeroSection, ReminderTimelineVisual, ProblemSection, FeatureBentoSection,
  ComparisonSection, FaqSection, CtaBandSection,
} from '../types';
import type { PilotProof } from '../types';
import { pilot } from '../proof.ts';

export interface FollowUpPage extends PageShell {
  /** Dr Wisam's pilot (reported summary, with disclosure). Render near the top of the proof area; see proof.ts. */
  pilot: PilotProof;
  productNames: { followUp: string; callReview: string };
  sections: [
    HeroSection,
    ReminderTimelineVisual,
    ProblemSection,
    FeatureBentoSection,
    ComparisonSection,
    FaqSection,
    CtaBandSection,
  ];
}

export const page = {
  ar: {
    meta: {
      title: 'تذكير المرضى بالمواعيد عبر واتساب | نيكسدان',
      description:
        'تذكير المرضى بالمواعيد عبر واتساب والمكالمات، وإعادة جدولة المواعيد الملغاة لقائمة الانتظار، ومتابعة إدارية بعد الزيارة، ومراجعة جودة مكالمات الاستقبال.',
      ogTitle: 'تذكير ومتابعة للمرضى، ومراجعة لكل مكالمة',
    },
    breadcrumb: 'المتابعة والتذكير',
    h1: 'تذكير المرضى بمواعيدهم ومتابعتهم بعد الزيارة، ومراجعة جودة كل مكالمة',
    pilot: pilot.ar,
    productNames: { followUp: 'نيكسدان للمتابعة', callReview: 'نيكسدان لجودة المكالمات' },
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          '«نيكسدان للمتابعة» يرسل رسائل واتساب ويجري مكالمات تذكّر المريض بموعده، وتتيح له التأكيد أو التغيير برد واحد. وحين يُلغى موعد، يُعرض على قائمة الانتظار. وبعد الزيارة متابعة إدارية، ويراجع «نيكسدان لجودة المكالمات» مكالمات الاستقبال وفق معاييركم.',
        primary: { label: 'اطلب عرضاً تجريبياً', to: 'contact', interest: 'follow-up' },
        secondary: { label: 'تعرّف على موظف الاستقبال الذكي', to: 'receptionist' },
      },
      {
        kind: 'visual-aid',
        visual: 'reminder-timeline',
        id: 'timeline',
        heading: 'رحلة موعد واحد، من الحجز إلى المراجعة',
        intro: 'لم يرد المريض على الرسالة الأولى، فاتصل به المساعد. وحين غيّر موعده، ذهب الموعد القديم إلى مريض في قائمة الانتظار.',
        label: 'مثال توضيحي',
        caption: 'أوقات الرسائل وصيغتها أمثلة، وتضبطها كل عيادة حسب سياستها. وتحمل كل مكالمة ورسالة التنبيه نفسه: في الحالات الطارئة اتصل على 997.',
        data: {
          appointment: 'كشف عام · الأحد 10:30 صباحاً · د. فيصل',
          events: [
            { when: 'عند الحجز', channel: 'واتساب', message: 'تم حجز موعدك يوم الأحد 10:30 صباحاً مع د. فيصل. للتعديل رد على هذه الرسالة.', outcome: 'أُرسل التأكيد' },
            { when: 'قبل الموعد بيومين', channel: 'واتساب', message: 'تذكير بموعدك يوم الأحد 10:30 صباحاً. اختر: تأكيد، أو تغيير الموعد، أو إلغاء.', outcome: 'لا رد' },
            { when: 'قبل الموعد بيوم', channel: 'مكالمة', message: 'اتصل المساعد الذكي للتأكيد، فطلب المريض موعداً آخر.', outcome: 'نُقل الموعد إلى الاثنين 4:00 مساءً' },
            { when: 'فور التعديل', channel: 'واتساب', message: 'إلى مريض في قائمة الانتظار: أصبح موعد الأحد 10:30 صباحاً متاحاً. هل تودّ تقديم موعدك؟', outcome: 'حُجز الموعد لمريض من قائمة الانتظار' },
            { when: 'قبل الموعد الجديد بساعتين', channel: 'واتساب', message: 'موعدك اليوم الساعة 4:00 مساءً، وهذا رابط موقع العيادة على الخريطة.', outcome: 'حضر المريض' },
            { when: 'بعد الزيارة بثلاثة أيام', channel: 'واتساب', message: 'حدد لك الطبيب موعد مراجعة بعد أسبوعين. هل نحجزه لك يوم الاثنين 14 ديسمبر؟', outcome: 'حُجزت المراجعة' },
          ],
        },
      },
      {
        kind: 'problem',
        id: 'problem',
        heading: 'الموعد الفائت لا يعود',
        body: [
          'حين لا يحضر المريض ولا يلغي، يبقى وقت الطبيب فارغاً، بينما ينتظر مريض آخر كان يمكن أن يأخذ الموعد.',
          'والاتصال بكل مريض للتأكيد يأخذ من وقت الاستقبال ما لا يملكه في يوم مزدحم.',
        ],
      },
      {
        kind: 'feature-bento',
        id: 'capabilities',
        heading: 'ما يتولاه المساعد',
        items: [
          { title: 'التذكير والتأكيد', text: 'رسائل واتساب ومكالمات في الأوقات التي تحددونها، مع خيار التأكيد أو التغيير أو الإلغاء برد واحد.' },
          { title: 'إعادة الجدولة وقائمة الانتظار', text: 'حين يُلغى موعد، يُعرض على مرضى قائمة الانتظار بالترتيب الذي تعتمدونه.' },
          { title: 'متابعة إدارية بعد الزيارة', text: 'تذكير بموعد المراجعة، وأسئلة رضا قصيرة، وتنبيه بأن نتيجة الفحص جاهزة للاستلام. أي سؤال طبي يُحوَّل إلى فريق العيادة.' },
          { title: 'مراجعة جودة المكالمات', text: 'تقييم مكالمات الاستقبال، من الموظفين ومن موظف الاستقبال الذكي، وفق معايير الخدمة التي تحددونها، مع تقرير أسبوعي للمشرف.' },
        ],
      },
      {
        kind: 'comparison',
        id: 'call-review',
        heading: 'ما تقيسه مراجعة جودة المكالمات',
        intro: 'في «نيكسدان لجودة المكالمات» يحدد المشرف المعايير، وتُطبَّق على كل مكالمة، فلا يقتصر التقييم على عينة صغيرة يستمع إليها المشرف بنفسه.',
        columns: ['المعيار', 'مثال على ما يُرصد'],
        rows: [
          ['الترحيب والتعريف', 'هل عرّف المتحدث بالعيادة وبنفسه في بداية المكالمة؟'],
          ['دقة المعلومات', 'هل طابقت الإجابة عن الدوام والأسعار والتأمين ما اعتمدته العيادة؟'],
          ['إنجاز الطلب', 'هل انتهت المكالمة بحجز أو تعديل أو تحويل واضح؟'],
          ['التحويل في وقته', 'هل وصل السؤال الطبي أو الشكوى إلى الشخص المناسب؟'],
          ['الانتظار', 'كم انتظر المتصل قبل الرد، وكم مرة حُوّل؟'],
          ['أسلوب الحديث', 'هل كانت لغة المكالمة مهذبة وواضحة؟'],
        ],
        caption: 'معايير توضيحية. تحدد كل عيادة معاييرها وأوزانها.',
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'أسئلة عن التذكير والمتابعة',
        items: [
          {
            q: 'كيف أقلل غياب المرضى عن المواعيد؟',
            a: 'ابدأ بتذكير يصل في وقت مناسب ويتيح للمريض التأكيد أو التغيير أو الإلغاء برد واحد، ثم اتصل بمن لم يرد. والموعد الذي يُلغى مبكراً يمكن عرضه على قائمة الانتظار بدل أن يبقى فارغاً. وينفذ المساعد هذه الخطوات تلقائياً في الأوقات التي تحددها.',
          },
          {
            q: 'هل التذكير يكون بالواتساب أو بالمكالمة؟',
            a: 'الاثنان. يبدأ التذكير برسالة واتساب، فإن لم يرد المريض اتصل به المساعد الذكي في الوقت الذي تحددونه. يمكنكم ضبط الترتيب والأوقات لكل نوع موعد، كأن تكون رسالة واحدة كافية للمراجعات، ومكالمة إضافية للإجراءات الطويلة. وتعتمدون صيغة كل رسالة قبل أن تصل إلى المرضى.',
          },
          {
            q: 'هل رسائل المتابعة بعد الزيارة فيها نصائح طبية؟',
            a: 'لا. رسائل المتابعة إدارية: تذكير بموعد المراجعة، وأسئلة رضا قصيرة، وتنبيه بأن نتيجة الفحص جاهزة للاستلام. ولا تفسّر الرسائل النتائج ولا تعدّل الأدوية. وتحمل كل مكالمة ورسالة التنبيه نفسه: في الحالات الطارئة اتصل على 997. ويُحوَّل أي سؤال طبي إلى فريق العيادة دون أن يقيّمه المساعد.',
          },
          {
            q: 'كيف تُقيَّم جودة المكالمات؟ وهل تشمل موظفينا؟',
            a: 'نعم، تشمل مكالمات الموظفين ومكالمات موظف الاستقبال الذكي. يحدد المشرف المعايير، مثل الترحيب ودقة المعلومات وإنجاز الطلب، فتُقيَّم كل مكالمة وفقها، ويصله تقرير أسبوعي بأمثلة من المكالمات. الهدف تدريب الفريق وتحسين الخدمة، والقرار في التقييم للمشرف. ويمكن للمشرف الاستماع إلى أي مكالمة ومراجعة تقييمها.',
          },
          {
            q: 'هل نحتاج إلى رقم واتساب خاص بالعيادة؟',
            a: 'تُرسل الرسائل من رقم واتساب للأعمال باسم عيادتكم، حتى يعرف المريض مصدرها. إن كان لديكم رقم مفعّل نستخدمه، وإن لم يكن نساعدكم في تفعيله ضمن الإعداد، ونجهّز معه قوالب الرسائل المطلوبة. وتبقى محادثات المريض مع العيادة في المكان نفسه الذي يصله منه تأكيد الحجز.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'ابدؤوا بالتذكير على فرع واحد',
        text: 'نضبط أوقات الرسائل وصيغتها معكم، وتعتمدونها قبل أن تصل إلى أي مريض.',
        primary: { label: 'اطلب عرضاً تجريبياً', to: 'contact', interest: 'follow-up' },
        secondary: { label: 'تعرّف على مساعد التوثيق الطبي', to: 'documentation' },
      },
    ],
  },
  en: {
    meta: {
      title: 'Patient Appointment Reminders on WhatsApp | NEXDAN',
      description:
        'Appointment reminders by WhatsApp and phone, freed slots offered to your waiting list, admin follow-up after visits, and call quality review.',
      ogTitle: 'Reminders and follow-up for patients, and a review of every call',
    },
    breadcrumb: 'Follow-up and reminders',
    h1: 'Remind patients of appointments, follow up after the visit, and review the quality of every call',
    pilot: pilot.en,
    productNames: { followUp: 'NEXDAN Follow-up', callReview: 'NEXDAN Call Review' },
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'WhatsApp messages and calls remind patients of their appointment and let them confirm or change it with one reply. When an appointment is cancelled, it is offered to the waiting list. After the visit there is administrative follow-up, and front-desk calls are reviewed against your standards.',
        primary: { label: 'Request a demo', to: 'contact', interest: 'follow-up' },
        secondary: { label: 'See the AI receptionist', to: 'receptionist' },
      },
      {
        kind: 'visual-aid',
        visual: 'reminder-timeline',
        id: 'timeline',
        heading: 'One appointment, from booking to follow-up visit',
        intro: 'The patient did not reply to the first message, so the assistant called. The patient changed the appointment, and the old slot went to a patient on the waiting list.',
        label: 'Illustrative example',
        caption: 'Message timing and wording are examples; each clinic sets its own. Every call and message carries the same notice: in an emergency, call 997.',
        data: {
          appointment: 'General consultation · Sunday 10:30 am · Dr Faisal',
          events: [
            { when: 'At booking', channel: 'WhatsApp', message: 'Your appointment is booked for Sunday at 10:30 am with Dr Faisal. Reply to this message to change it.', outcome: 'Confirmation sent' },
            { when: 'Two days before', channel: 'WhatsApp', message: 'A reminder of your appointment on Sunday at 10:30 am. Choose: confirm, change or cancel.', outcome: 'No reply' },
            { when: 'One day before', channel: 'Phone call', message: 'The AI assistant called to confirm, and the patient asked for another time.', outcome: 'Moved to Monday 4:00 pm' },
            { when: 'Right after the change', channel: 'WhatsApp', message: 'To a patient on the waiting list: the Sunday 10:30 am slot is now free. Would you like to bring your appointment forward?', outcome: 'Slot booked by a waiting-list patient' },
            { when: 'Two hours before the new time', channel: 'WhatsApp', message: 'Your appointment is today at 4:00 pm. Here is the clinic’s location on the map.', outcome: 'Patient attended' },
            { when: 'Three days after the visit', channel: 'WhatsApp', message: 'Your doctor asked to see you again in two weeks. Shall we book Monday 14 December for you?', outcome: 'Follow-up visit booked' },
          ],
        },
      },
      {
        kind: 'problem',
        id: 'problem',
        heading: 'A missed appointment does not come back',
        body: [
          'When a patient neither comes nor cancels, the doctor’s time sits empty while another patient waits who could have taken the slot.',
          'Calling every patient to confirm takes front-desk time that a busy day does not have.',
        ],
      },
      {
        kind: 'feature-bento',
        id: 'capabilities',
        heading: 'What the assistant handles',
        items: [
          { title: 'Reminders and confirmations', text: 'WhatsApp messages and calls at the times you set, with the option to confirm, change or cancel in one reply.' },
          { title: 'Rescheduling and the waiting list', text: 'When an appointment is cancelled, it is offered to waiting-list patients in the order you choose.' },
          { title: 'Administrative follow-up after the visit', text: 'Reminders of the follow-up visit, short satisfaction questions, and a notice that a test result is ready to collect. Any medical question goes to the clinic team.' },
          { title: 'Call quality review', text: 'Front-desk calls, from staff and from the AI receptionist, scored against the service standards you set, with a weekly report for the supervisor.' },
        ],
      },
      {
        kind: 'comparison',
        id: 'call-review',
        heading: 'What call quality review measures',
        intro: 'In NEXDAN Call Review, the supervisor sets the standards and they are applied to every call, so the review is not limited to a small sample listened to by hand.',
        columns: ['Standard', 'Example of what is checked'],
        rows: [
          ['Greeting and introduction', 'Did the speaker name the clinic and themselves at the start of the call?'],
          ['Accurate information', 'Did answers about hours, prices and insurance match what the clinic approved?'],
          ['Request completed', 'Did the call end in a booking, a change or a clear handover?'],
          ['Timely handover', 'Did the medical question or complaint reach the right person?'],
          ['Waiting', 'How long did the caller wait before an answer, and how many times were they transferred?'],
          ['Manner', 'Was the language of the call polite and clear?'],
        ],
        caption: 'Illustrative standards. Each clinic sets its own standards and weights.',
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'Questions about reminders and follow-up',
        items: [
          {
            q: 'How can a clinic reduce patient no-shows?',
            a: 'Start with a reminder that arrives at a sensible time and lets the patient confirm, change or cancel in one reply, then call those who do not answer. An appointment cancelled early can be offered to the waiting list instead of sitting empty. The assistant runs these steps automatically at the times you set.',
          },
          {
            q: 'Are reminders sent by WhatsApp or by phone?',
            a: 'Both. The reminder starts with a WhatsApp message, and if the patient does not reply, the AI assistant calls at the time you choose. You can set the order and timing for each appointment type, for example one message for follow-up visits and an extra call for long procedures. You approve every message before it reaches patients.',
          },
          {
            q: 'Do follow-up messages after the visit include medical advice?',
            a: 'No. Follow-up messages are administrative: a reminder of the follow-up visit, short satisfaction questions, and a notice that a result is ready to collect. They never interpret results or change medication. Every call and message carries the same notice: in an emergency, call 997. Any medical question goes to the clinic team without the assistant assessing it.',
          },
          {
            q: 'How is call quality scored, and does it cover our staff?',
            a: 'Yes, it covers staff calls and the AI receptionist’s calls. The supervisor sets the standards, such as greeting, accurate information and completing the request; every call is scored against them, and a weekly report brings example calls. The aim is training and better service. The supervisor can listen to any call, review its score and has the final say.',
          },
          {
            q: 'Do we need a separate WhatsApp number for the clinic?',
            a: 'Messages are sent from a WhatsApp Business number in your clinic’s name, so patients know who they are from. If you already have one active, we use it; if not, we help you set it up during onboarding, along with the message templates you need. Patients’ conversations with the clinic stay where their booking confirmation arrives.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'Start with reminders on one branch',
        text: 'We set the message timing and wording with you, and you approve them before they reach any patient.',
        primary: { label: 'Request a demo', to: 'contact', interest: 'follow-up' },
        secondary: { label: 'See the documentation assistant', to: 'documentation' },
      },
    ],
  },
} satisfies Bilingual<FollowUpPage>;
