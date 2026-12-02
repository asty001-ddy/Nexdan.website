// / (v2) — AI for healthcare in the Kingdom. Short copy; the UI visuals carry the story.
// Replaces pages/home.ts once views/Home.astro renders the v2 section kinds (see content-notes.md "v2 shapes").
// Finova appears here only in the track-record `attribution` line (BRIEF-v2 proof rules).
import type {
  Bilingual, PageShell, HeroMapSection, OutcomesSection, FlagshipClaimsSection, FlagshipAssistantSection,
  JourneySection, MoatSection, TrackRecordSection, SolutionsBandSection, FoundersStripSection, FaqSection,
  CtaBandSection, Source,
} from '../types';
import { proof } from '../proof.ts';
import { routes } from '../routes.ts';

/**
 * Home keeps the partner's domain off the page (BRIEF-v2): every track-record source links to the section on
 * Astafa Ali's founder page that lists the external sources. Anchor id: `track-record` (design agent sets it).
 */
const ANCHOR = 'track-record';
const homeSource = {
  ar: { label: 'الملف التعريفي المنشور للشريك التقني (التفاصيل والمصادر)', url: `${routes.founderAstafa.ar}#${ANCHOR}` },
  en: { label: 'The technical partner’s published profile (details and sources)', url: `${routes.founderAstafa.en}#${ANCHOR}` },
};
const homeProof = (lang: 'ar' | 'en') => ({
  ...proof[lang],
  figures: proof[lang].figures.map((f) => ({ ...f, source: homeSource[lang] })),
  featured: { ...proof[lang].featured, source: homeSource[lang] },
});

export interface HomeV2Page extends PageShell {
  sections: [
    HeroMapSection,
    OutcomesSection,
    FlagshipClaimsSection,
    FlagshipAssistantSection,
    JourneySection,
    MoatSection,
    TrackRecordSection,
    SolutionsBandSection,
    FoundersStripSection,
    FaqSection,
    CtaBandSection,
  ];
}

const NPHIES_CODES_URL = 'https://portal.nphies.sa/ig/CodeSystem-adjudication-reason.html';
const VISION_URL = 'https://www.vision2030.gov.sa/en/explore/programs/health-sector-transformation-program';
const codesAr: Source = { label: 'دليل تنفيذ نفيس: رموز أسباب القرار', url: NPHIES_CODES_URL };
const codesEn: Source = { label: 'NPHIES Implementation Guide: Adjudication Reason code system', url: NPHIES_CODES_URL };
const FOUNDERS = ['dr-wisam', 'dr-abdul-rahman', 'astafa-ali'];

export const page = {
  ar: {
    meta: {
      title: 'نيكسدان | ذكاء اصطناعي سعودي للرعاية الصحية',
      description:
        'نيكسدان شركة سعودية للذكاء الاصطناعي في الرعاية الصحية: مراجعة المطالبات وفق قواعد نفيس قبل رفعها، وموظف استقبال ذكي، وتوثيق طبي، وحلول تقنية.',
      ogTitle: 'نيكسدان: رعاية صحية أذكى في المملكة',
    },
    breadcrumb: 'الرئيسية',
    h1: 'رعاية صحية أذكى في المملكة',
    sections: [
      {
        kind: 'hero-map',
        id: 'top',
        lead: 'للعيادات والمستشفيات: مطالبات مرفوضة أقل ووقت أقل في الأعمال الإدارية. ذكاء اصطناعي سعودي يدقق المطالبات قبل رفعها، ويرد على اتصالات المرضى، ويكتب مسودات التوثيق.',
        primary: { label: 'اطلب عرضاً تجريبياً', to: 'contact' },
        secondary: { label: 'ابدأ بمراجعة مجانية للمطالبات', to: 'contact', interest: 'claims-review' },
        caption: 'توضيحي: رؤيتنا لشبكة رعاية صحية ذكية في المملكة',
        mapLabel: 'خريطة المملكة مع أمثلة توضيحية لعمل نيكسدان في المدن',
        chips: [
          { id: 'claim', city: 'riyadh', kind: 'claim', title: 'مطالبة قبل الرفع على نفيس', detail: 'رنين مغناطيسي · 1,450 ريال', status: 'رُصد BE-1-4', tone: 'warn' },
          { id: 'booking', city: 'jeddah', kind: 'booking', title: 'موعد حجزه موظف الاستقبال الذكي', detail: 'الأربعاء 4:30 م · أسنان', status: 'تم الحجز', tone: 'ok' },
          { id: 'note', city: 'dammam', kind: 'note', title: 'مسودة ملاحظة زيارة', detail: 'بانتظار توقيع الطبيب', status: 'جاهزة', tone: 'info' },
          { id: 'iot', city: 'madinah', kind: 'iot', title: 'مستشعر سلسلة التبريد', detail: 'ثلاجة اللقاحات · 4.2°م', status: 'ضمن النطاق', tone: 'ok' },
          { id: 'invoice', city: 'abha', kind: 'invoice', title: 'فاتورة مرسلة إلى منصة فاتورة', detail: 'INV-0192 · 11,500 ريال', status: 'معتمدة', tone: 'ok' },
        ],
      },
      {
        kind: 'outcomes',
        id: 'outcomes',
        heading: 'ما يغيّره الذكاء الاصطناعي في منشأتك',
        label: 'مثال توضيحي',
        items: [
          {
            id: 'revenue',
            title: 'إيرادات محفوظة',
            text: 'يُكتشف سبب الرفض قبل رفع المطالبة.',
            visual: {
              type: 'claim-ticker',
              rows: [
                { code: 'BE-1-4', text: 'موافقة مسبقة مفقودة', state: 'caught' },
                { code: 'SE-1-1', text: 'علامات حيوية غير مسجلة', state: 'caught' },
                { code: 'AD-1-4', text: 'التشخيص متسق مع الإجراء', state: 'clear' },
              ],
            },
            stat: { value: '71', label: 'رمزاً رسمياً لأسباب الرفض في نفيس', source: codesAr },
          },
          {
            id: 'time',
            title: 'وقت يعود إلى فريقك',
            text: 'المسودة جاهزة، والاعتماد للطبيب.',
            visual: {
              type: 'mini-note',
              fields: [
                { label: 'الشكوى الرئيسية', value: 'ألم في الحلق منذ 3 أيام' },
                { label: 'الفحص', value: 'التهاب اللوزتين' },
                { label: 'العلامات الحيوية', value: 'لم تُذكر', missing: true },
              ],
            },
          },
          {
            id: 'experience',
            title: 'مرضى يجدون من يرد',
            text: 'رد فوري، وتذكير قبل الموعد.',
            visual: {
              type: 'calendar-fill',
              day: 'الأحد',
              slots: [
                { time: '9:00', filled: true, label: 'تأكيد' },
                { time: '10:30', filled: true, label: 'حجز جديد' },
                { time: '12:00', filled: true, label: 'إعادة جدولة' },
                { time: '16:00', filled: false },
              ],
            },
          },
        ],
      },
      {
        kind: 'flagship-claims',
        id: 'claims',
        heading: 'مراجعة المطالبات قبل الرفع',
        text: 'نفحص كل مطالبة وفق قواعد نفيس، ونبيّن رمز الرفض المتوقع وطريقة التصحيح.',
        link: { label: 'تعرّف على نيكسدان للمطالبات', to: 'claims' },
        label: 'مثال توضيحي',
        moment: {
          claimId: 'CLM-2026-04817',
          payer: 'شركة تأمين (مثال)',
          lines: [
            { item: 'استشارة أخصائي', amount: '300 ريال', state: 'ok' },
            { item: 'أشعة سينية', amount: '180 ريال', state: 'ok' },
            { item: 'رنين مغناطيسي', amount: '1,450 ريال', state: 'flag', code: 'BE-1-4', issue: 'الموافقة المسبقة مفقودة', fix: 'أُضيف رقم الموافقة' },
          ],
          before: 'ملاحظة واحدة قبل الرفع',
          after: 'جاهزة للرفع',
        },
      },
      {
        kind: 'flagship-assistant',
        id: 'assistant',
        heading: 'مساعد العيادة الذكي',
        text: 'بُني ليفهم اللهجة السعودية: يرد ويحجز ويرسل التأكيد على واتساب.',
        link: { label: 'تعرّف على نيكسدان للاستقبال', to: 'receptionist' },
        label: 'مثال توضيحي',
        conversation: {
          callLabel: 'مكالمة واردة',
          lines: [
            { speaker: 'patient', text: 'أبغى موعد تنظيف أسنان يوم الأربعاء.' },
            { speaker: 'agent', text: 'أبشر، الأربعاء 4:30 العصر مع د. هند. يناسبك؟' },
            { speaker: 'patient', text: 'إيه، زين.' },
          ],
          whatsapp: { title: 'عيادة الأسنان (مثال)', body: 'تم حجز موعدك الأربعاء 4:30 م مع د. هند.', actions: ['تأكيد', 'تغيير الموعد'] },
          notice: 'تبدأ كل مكالمة بتنبيه: للحالات الطارئة اتصل على 997.',
        },
      },
      {
        kind: 'journey',
        id: 'journey',
        heading: 'رحلة المريض بالذكاء الاصطناعي',
        label: 'مثال توضيحي',
        steps: [
          { title: 'الحجز', to: 'receptionist', ui: { title: 'موعد جديد', lines: ['الأربعاء 4:30 م', 'د. هند · أسنان'], status: 'محجوز' } },
          { title: 'الزيارة', to: 'documentation', ui: { title: 'ملاحظة الزيارة', lines: ['الشكوى · الفحص · الخطة', 'العلامات الحيوية: ناقصة'], status: 'للمراجعة' } },
          { title: 'المطالبة', to: 'claims', ui: { title: 'CLM-04817', lines: ['بندان سليمان', 'BE-1-4: تم التصحيح'], status: 'جاهزة' } },
          { title: 'المتابعة', to: 'followUp', ui: { title: 'تذكير', lines: ['المراجعة بعد أسبوعين', 'تأكيد · تغيير'], status: 'أُرسل' } },
        ],
      },
      {
        kind: 'moat',
        id: 'saudi-ai',
        heading: 'صُمم في المملكة، للمملكة',
        text: 'عربي أولاً، ومبني حول أنظمة المملكة، ويخدم تحوّل القطاع الصحي في رؤية 2030.',
        layers: [
          { title: 'استضافة مصممة داخل المملكة', text: 'وفق نظام حماية البيانات الشخصية', tag: 'PDPL' },
          { title: 'أنظمة المملكة في صلب المنتج', text: 'نفيس ومعايير الترميز وزاتكا', tag: 'NPHIES' },
          { title: 'عربي أولاً', text: 'بُني ليفهم اللهجة السعودية' },
          { title: 'بقيادة أطباء سعوديين', text: 'خبرة من داخل العيادة' },
        ],
        stat: {
          value: '100%',
          label: 'من السكان هو المستهدف لتغطيتهم بسجل طبي رقمي موحد في رؤية 2030',
          source: { label: 'رؤية 2030: برنامج تحول القطاع الصحي', url: VISION_URL },
        },
      },
      { kind: 'track-record', id: 'track-record', ...homeProof('ar') },
      {
        kind: 'solutions-band',
        id: 'solutions',
        heading: 'وحلول تقنية تكمل الصورة',
        label: 'مثال توضيحي',
        tiles: [
          { to: 'software', title: 'البرمجيات والفوترة الإلكترونية', text: 'أنظمة مخصصة، وERP، والربط مع فاتورة.', ui: 'invoice-qr', uiLines: ['فاتورة ضريبية INV-0192', '11,500 ريال', 'معتمدة'], linkLabel: 'البرمجيات' },
          { to: 'it', title: 'تقنية المعلومات', text: 'الحوسبة السحابية، وربط الأنظمة، وأمن المعلومات.', ui: 'server-status', uiLines: ['ربط نظام المعلومات الصحية', 'اتصال نفيس', 'النسخ الاحتياطي'], linkLabel: 'تقنية المعلومات' },
          { to: 'iot', title: 'إنترنت الأشياء', text: 'مراقبة الأجهزة لحظياً.', ui: 'sensor-graph', uiLines: ['ثلاجة اللقاحات', '4.2°م', 'النطاق 2 إلى 8°م'], linkLabel: 'إنترنت الأشياء' },
        ],
      },
      {
        kind: 'founders-strip',
        id: 'founders',
        heading: 'المؤسسون',
        text: 'أطباء سعوديون وشريك تقني.',
        people: FOUNDERS,
        cardLabels: { scfhs: 'رقم التسجيل في الهيئة السعودية للتخصصات الصحية', specialty: 'التخصص', linkedin: 'لينكدإن', profile: 'الملف الشخصي' },
        cta: { label: 'تعرّف على نيكسدان', to: 'about' },
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'أسئلة شائعة عن نيكسدان',
        items: [
          {
            q: 'وش تقدم نيكسدان للمستشفيات والعيادات؟',
            a: 'نركز على الذكاء الاصطناعي للرعاية الصحية: منصة تراجع مطالبات التأمين وفق قواعد نفيس قبل رفعها، ووكلاء أذكياء للمهام الإدارية مثل الرد على المكالمات وحجز المواعيد ومسودات التوثيق والتذكير. ونقدّم أيضاً حلول برمجيات وتقنية معلومات وإنترنت أشياء. ويمكنكم البدء بمراجعة مجانية للمطالبات المرفوضة.',
          },
          {
            q: 'هل نيكسدان شركة سعودية؟',
            a: 'نعم. نيكسدان شركة سعودية أسسها طبيبان سعوديان مع شريك تقني، وتخدم المنشآت داخل المملكة. منتجاتنا عربية أولاً، ومبنية حول أنظمة المملكة: قواعد نفيس، ومعايير الترميز المعتمدة، ومتطلبات زاتكا، ونظام حماية البيانات الشخصية، ومصممة للاستضافة داخل المملكة. والطبيبان الشريكان يحددان ما يجب أن يقدمه كل منتج للمنشآت الصحية.',
          },
          {
            q: 'هل يقدّم الوكلاء الأذكياء استشارات طبية؟',
            a: 'لا. وكلاؤنا للعمل الإداري فقط: يحجزون المواعيد، ويذكّرون المرضى، ويكتبون مسودة ملاحظة يراجعها الطبيب ويعتمدها، ويراجعون جودة المكالمات. لا يشخّصون، ولا يفرزون الحالات، ولا يقدمون نصيحة طبية. وأي سؤال طبي أو ذكر لأعراض يُحوَّل مباشرة إلى موظف من فريق العيادة. وصُمم كل وكيل ليعرّف بنفسه بوصفه مساعداً ذكياً.',
          },
          {
            q: 'أين تُحفظ بيانات منشأتنا؟',
            a: 'منصتنا مصممة للاستضافة داخل المملكة، وتتبع متطلبات نظام حماية البيانات الشخصية الذي يعامل البيانات الصحية بوصفها بيانات حساسة. ونؤكد موقع الاستضافة لكل عميل كتابياً قبل التشغيل. وتشرح صفحة الأمان والامتثال من يصل إلى البيانات، وكيف تُحذف، وما نعمل عليه من معايير.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'ابدأ بمشكلة واحدة في فرع واحد',
        text: 'مراجعة مجانية لمطالباتك المرفوضة، أو عرض لموظف الاستقبال الذكي على خدماتك.',
        primary: { label: 'اطلب عرضاً تجريبياً', to: 'contact' },
        secondary: { label: 'اقرأ دليل أسباب رفض المطالبات', to: 'guideRejections' },
      },
    ],
  },
  en: {
    meta: {
      title: 'NEXDAN | Saudi AI for Healthcare',
      description:
        'NEXDAN is a Saudi healthcare AI company: NPHIES claims review before submission, an AI receptionist, clinical notes, plus software, IT and IoT solutions.',
      ogTitle: 'NEXDAN: smarter healthcare across the Kingdom',
    },
    breadcrumb: 'Home',
    h1: 'Smarter healthcare across the Kingdom',
    sections: [
      {
        kind: 'hero-map',
        id: 'top',
        lead: 'For clinics and hospitals: fewer rejected claims and less time lost to admin. Saudi AI that checks claims before submission, answers patient calls and drafts visit notes.',
        primary: { label: 'Request a demo', to: 'contact' },
        secondary: { label: 'Start with a free claims review', to: 'contact', interest: 'claims-review' },
        caption: 'Illustrative: our vision of a connected, intelligent healthcare network across the Kingdom',
        mapLabel: 'Map of Saudi Arabia with illustrative examples of NEXDAN at work in its cities',
        chips: [
          { id: 'claim', city: 'riyadh', kind: 'claim', title: 'Claim before NPHIES submission', detail: 'MRI · SAR 1,450', status: 'BE-1-4 caught', tone: 'warn' },
          { id: 'booking', city: 'jeddah', kind: 'booking', title: 'Booked by the AI receptionist', detail: 'Wed 4:30 pm · Dental', status: 'Booked', tone: 'ok' },
          { id: 'note', city: 'dammam', kind: 'note', title: 'Visit note drafted', detail: 'Awaiting the doctor’s signature', status: 'Ready', tone: 'info' },
          { id: 'iot', city: 'madinah', kind: 'iot', title: 'Cold-chain sensor', detail: 'Vaccine fridge · 4.2°C', status: 'In range', tone: 'ok' },
          { id: 'invoice', city: 'abha', kind: 'invoice', title: 'Invoice to Fatoora', detail: 'INV-0192 · SAR 11,500', status: 'Cleared', tone: 'ok' },
        ],
      },
      {
        kind: 'outcomes',
        id: 'outcomes',
        heading: 'What AI changes for your organisation',
        label: 'Illustrative example',
        items: [
          {
            id: 'revenue',
            title: 'Revenue protected',
            text: 'Rejections caught before submission.',
            visual: {
              type: 'claim-ticker',
              rows: [
                { code: 'BE-1-4', text: 'Prior auth missing', state: 'caught' },
                { code: 'SE-1-1', text: 'Vital signs not recorded', state: 'caught' },
                { code: 'AD-1-4', text: 'Diagnosis consistent with procedure', state: 'clear' },
              ],
            },
            stat: { value: '71', label: 'official NPHIES rejection reason codes', source: codesEn },
          },
          {
            id: 'time',
            title: 'Time back for your team',
            text: 'The note is drafted; the doctor approves.',
            visual: {
              type: 'mini-note',
              fields: [
                { label: 'Chief complaint', value: 'Sore throat for 3 days' },
                { label: 'Examination', value: 'Inflamed tonsils' },
                { label: 'Vital signs', value: 'Not stated', missing: true },
              ],
            },
          },
          {
            id: 'experience',
            title: 'Patients who get an answer',
            text: 'Instant replies, and a reminder before every visit.',
            visual: {
              type: 'calendar-fill',
              day: 'Sunday',
              slots: [
                { time: '9:00', filled: true, label: 'Confirmed' },
                { time: '10:30', filled: true, label: 'New booking' },
                { time: '12:00', filled: true, label: 'Rescheduled' },
                { time: '16:00', filled: false },
              ],
            },
          },
        ],
      },
      {
        kind: 'flagship-claims',
        id: 'claims',
        heading: 'Claims reviewed before submission',
        text: 'Every claim checked against NPHIES rules, with the expected rejection code and the fix.',
        link: { label: 'See NEXDAN Claims', to: 'claims' },
        label: 'Illustrative example',
        moment: {
          claimId: 'CLM-2026-04817',
          payer: 'An insurer (example)',
          lines: [
            { item: 'Specialist consultation', amount: 'SAR 300', state: 'ok' },
            { item: 'X-ray', amount: 'SAR 180', state: 'ok' },
            { item: 'MRI', amount: 'SAR 1,450', state: 'flag', code: 'BE-1-4', issue: 'Prior authorisation missing', fix: 'Authorisation number added' },
          ],
          before: '1 finding before submission',
          after: 'Ready to submit',
        },
      },
      {
        kind: 'flagship-assistant',
        id: 'assistant',
        heading: 'The clinic’s AI assistant',
        text: 'Built to understand Saudi dialect: it answers, books, and confirms on WhatsApp.',
        link: { label: 'See NEXDAN Reception', to: 'receptionist' },
        label: 'Illustrative example',
        conversation: {
          callLabel: 'Incoming call',
          lines: [
            { speaker: 'patient', text: 'I’d like a teeth cleaning on Wednesday.' },
            { speaker: 'agent', text: 'Of course: Wednesday at 4:30 pm with Dr Hind. Does that suit you?' },
            { speaker: 'patient', text: 'Yes, that’s fine.' },
          ],
          whatsapp: { title: 'Dental clinic (example)', body: 'Your appointment is booked for Wednesday 4:30 pm with Dr Hind.', actions: ['Confirm', 'Change time'] },
          notice: 'Every call opens with a notice: in an emergency, call 997.',
        },
      },
      {
        kind: 'journey',
        id: 'journey',
        heading: 'AI across the patient journey',
        label: 'Illustrative example',
        steps: [
          { title: 'Booking', to: 'receptionist', ui: { title: 'New appointment', lines: ['Wednesday 4:30 pm', 'Dr Hind · Dental'], status: 'Booked' } },
          { title: 'Visit', to: 'documentation', ui: { title: 'Visit note', lines: ['Complaint · Exam · Plan', 'Vital signs: missing'], status: 'To review' } },
          { title: 'Claim', to: 'claims', ui: { title: 'CLM-04817', lines: ['2 items clear', 'BE-1-4: fixed'], status: 'Ready' } },
          { title: 'Follow-up', to: 'followUp', ui: { title: 'Reminder', lines: ['Follow-up in two weeks', 'Confirm · Change'], status: 'Sent' } },
        ],
      },
      {
        kind: 'moat',
        id: 'saudi-ai',
        heading: 'Designed in the Kingdom, for the Kingdom',
        text: 'Arabic first, built around Saudi rules, serving the health sector’s transformation.',
        layers: [
          { title: 'Designed for hosting in the Kingdom', text: 'Under the PDPL', tag: 'PDPL' },
          { title: 'Saudi rules at the core', text: 'NPHIES, coding standards and ZATCA', tag: 'NPHIES' },
          { title: 'Arabic first', text: 'Built to understand Saudi dialect' },
          { title: 'Led by Saudi doctors', text: 'Experience from inside the clinic' },
        ],
        stat: {
          value: '100%',
          label: 'of the population targeted to have a unified digital medical record under Vision 2030',
          source: { label: 'Vision 2030: Health Sector Transformation Program', url: VISION_URL },
        },
      },
      { kind: 'track-record', id: 'track-record', ...homeProof('en') },
      {
        kind: 'solutions-band',
        id: 'solutions',
        heading: 'And technology that completes the picture',
        label: 'Illustrative example',
        tiles: [
          { to: 'software', title: 'Software and e-invoicing', text: 'Custom systems, ERP and Fatoora.', ui: 'invoice-qr', uiLines: ['Tax invoice INV-0192', 'SAR 11,500', 'Cleared'], linkLabel: 'Software' },
          { to: 'it', title: 'IT solutions', text: 'Cloud, integration and security.', ui: 'server-status', uiLines: ['HIS integration', 'NPHIES connection', 'Backups'], linkLabel: 'IT solutions' },
          { to: 'iot', title: 'IoT', text: 'Live equipment monitoring.', ui: 'sensor-graph', uiLines: ['Vaccine fridge', '4.2°C', 'Range 2 to 8°C'], linkLabel: 'IoT' },
        ],
      },
      {
        kind: 'founders-strip',
        id: 'founders',
        heading: 'Founders',
        text: 'Saudi doctors and a technical partner.',
        people: FOUNDERS,
        cardLabels: { scfhs: 'SCFHS registration no.', specialty: 'Specialty', linkedin: 'LinkedIn', profile: 'Profile' },
        cta: { label: 'About NEXDAN', to: 'about' },
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'Common questions about NEXDAN',
        items: [
          {
            q: 'What does NEXDAN offer hospitals and clinics?',
            a: 'Our focus is AI for healthcare: a platform that checks insurance claims against NPHIES rules before submission, and AI agents for administrative work such as answering calls, booking appointments, drafting notes and sending reminders. We also deliver software, IT and IoT solutions. You can start with a free review of your rejected claims.',
          },
          {
            q: 'Is NEXDAN a Saudi company?',
            a: 'Yes. NEXDAN is a Saudi company founded by two Saudi doctors with a technical partner, serving organisations in the Kingdom. Our products are Arabic first, built around Saudi rules (NPHIES, the Kingdom’s coding standards, ZATCA and the Personal Data Protection Law) and designed for hosting inside the Kingdom. The two doctors decide what each product must do for healthcare providers.',
          },
          {
            q: 'Do the AI agents give medical advice?',
            a: 'No. Our agents are administrative only: they book appointments, remind patients, draft a note that the doctor reviews and approves, and review call quality. They do not diagnose, triage or give medical advice. Any medical question, or any mention of symptoms, goes straight to the clinic team. Every agent is designed to introduce itself as an AI assistant.',
          },
          {
            q: 'Where is our organisation’s data kept?',
            a: 'Our platform is designed for hosting inside the Kingdom and follows the Personal Data Protection Law, which treats health data as sensitive data. We confirm the hosting location to each client in writing before go-live. Our security and compliance page explains who can access data, how it is deleted, and which standards we are working towards.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'Start with one problem, on one branch',
        text: 'A free review of your rejected claims, or an AI receptionist demo on your own services.',
        primary: { label: 'Request a demo', to: 'contact' },
        secondary: { label: 'Read the claim rejections guide', to: 'guideRejections' },
      },
    ],
  },
} satisfies Bilingual<HomeV2Page>;
