// /saudi-ai/ — Why NEXDAN: Saudi AI, made in and for the Kingdom, in line with Vision 2030.
// Signature visual: the Kingdom map with four points (language, rules, data, people).
// Never use the official "Saudi Made" programme name or logo.
import type {
  Bilingual, PageShell, HeroSection, SaudiMapVisual, StatSection, ComparisonSection,
  FounderNoteSection, FaqSection, CtaBandSection,
} from '../types';

export interface SaudiAiPage extends PageShell {
  sections: [HeroSection, SaudiMapVisual, StatSection, ComparisonSection, FounderNoteSection, FaqSection, CtaBandSection];
}

const VISION_URL = 'https://www.vision2030.gov.sa/en/explore/programs/health-sector-transformation-program';
const MOH_URL = 'https://www.moh.gov.sa/en/ministry/mediacenter/news/pages/news-2026-06-20-001.aspx';

const cities = (names: Record<string, string>) =>
  ['riyadh', 'jeddah', 'makkah', 'madinah', 'dammam', 'abha', 'tabuk', 'hail', 'qassim', 'jazan'].map((id) => ({
    id,
    name: names[id] ?? id,
  }));

export const page = {
  ar: {
    meta: {
      title: 'ذكاء اصطناعي سعودي للقطاع الصحي والأعمال | نيكسدان',
      description:
        'ذكاء اصطناعي سعودي الصنع والهوية، عربي أولاً، مبني حول قواعد نفيس وزاتكا، ومصمم للاستضافة داخل المملكة، بقيادة أطباء سعوديين، انسجاماً مع رؤية 2030.',
      ogTitle: 'ذكاء اصطناعي سعودي، صُمم في المملكة للمملكة',
    },
    breadcrumb: 'لماذا نيكسدان',
    h1: 'ذكاء اصطناعي سعودي، مبني لمنشآت المملكة وأنظمتها',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'نيكسدان شركة سعودية، ومنتجاتها سعودية الصنع والهوية. نبني ذكاءً اصطناعياً يتحدث بلغة مرضاكم، ويعرف قواعد نفيس وزاتكا، ويُصمَّم للاستضافة داخل المملكة، انسجاماً مع مستهدفات رؤية 2030 في التحول الصحي الرقمي.',
        primary: { label: 'اطلب عرضاً تجريبياً', to: 'contact' },
        secondary: { label: 'اطّلع على الأمان والامتثال', to: 'trust' },
      },
      {
        kind: 'visual-aid',
        visual: 'saudi-map',
        id: 'map',
        heading: 'صُممت في المملكة، للمملكة',
        intro: 'نبني حلولنا لمنشآت المملكة في مناطقها كافة. وما يجعل الحل سعودياً أربعة أمور:',
        label: null,
        caption: 'المدن على الخريطة للتوضيح الجغرافي، وليست مواقع عملاء أو فروعاً لنيكسدان.',
        data: {
          cities: cities({
            riyadh: 'الرياض', jeddah: 'جدة', makkah: 'مكة المكرمة', madinah: 'المدينة المنورة', dammam: 'الدمام',
            abha: 'أبها', tabuk: 'تبوك', hail: 'حائل', qassim: 'القصيم', jazan: 'جازان',
          }),
          points: [
            {
              title: 'اللغة',
              text: 'العربية أولاً في كل منتج. وقد بُني وكلاؤنا ليفهموا اللهجة السعودية في المكالمات، ويكتبوا بفصحى واضحة في المستندات والتقارير.',
            },
            {
              title: 'الأنظمة',
              text: 'رموز الرفض في نفيس، ومعايير الترميز ICD-10-AM وACHI والنظام السعودي للفوترة SBS، ومتطلبات زاتكا، ونظام حماية البيانات الشخصية، كلها في صميم المنتج.',
            },
            {
              title: 'البيانات',
              text: 'منصتنا مصممة للاستضافة داخل المملكة، ونؤكد لكل عميل موقع الاستضافة كتابياً قبل التشغيل.',
            },
            {
              title: 'الفريق',
              text: 'اثنان من شركائنا المؤسسين طبيبان سعوديان، ونقدّم أسعارنا بالريال السعودي.',
            },
          ],
        },
      },
      {
        kind: 'stat-with-source',
        id: 'vision',
        heading: 'إلى أين يتجه القطاع الصحي في المملكة',
        intro: 'التحول الصحي الرقمي هدف معلن في رؤية 2030. هذه بعض أرقامه الرسمية:',
        stats: [
          {
            value: '100%',
            label: 'من السكان هو المستهدف لتغطيتهم بسجل طبي رقمي موحد، ضمن مؤشرات برنامج تحول القطاع الصحي',
            source: { label: 'رؤية 2030: برنامج تحول القطاع الصحي', url: VISION_URL },
          },
          {
            prefix: 'أكثر من',
            value: '31 مليون',
            label: 'مستفيد من تطبيق صحتي، وفق تقرير تحول القطاع الصحي 2025',
            source: { label: 'وزارة الصحة، 20 يونيو 2026', url: MOH_URL },
          },
          {
            value: '241',
            label: 'منشأة صحية مرتبطة بمستشفى صحة الافتراضي، الذي خدم أكثر من 365,000 مستفيد',
            source: { label: 'وزارة الصحة، 20 يونيو 2026', url: MOH_URL },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'questions',
        heading: 'أسئلة اطرحوها على أي مزود ذكاء اصطناعي',
        intro: 'قبل أن تختاروا مزوداً لمنشأتكم، اسألوه هذه الأسئلة. وهذه إجاباتنا:',
        columns: ['السؤال', 'إجابة نيكسدان'],
        rows: [
          ['بأي لغة صُمم المنتج أولاً؟', 'بالعربية، ثم الإنجليزية.'],
          ['هل يعرف رموز نفيس ومعايير الترميز المعتمدة في المملكة؟', 'المنصة مبنية حولها، وتعرض كل ملاحظة برمزها الرسمي.'],
          ['أين تُستضاف بيانات منشأتي؟', 'صُممت المنصة للاستضافة داخل المملكة، ونؤكد الموقع كتابياً قبل التشغيل.'],
          ['ماذا يفعل الوكيل حين يُسأل سؤالاً طبياً؟', 'يحوّله إلى موظف. وكلاؤنا للعمل الإداري فقط، ولا يقدمون نصيحة طبية.'],
          ['بأي عملة تُسعَّر الخدمة؟', 'بالريال السعودي.'],
          ['من يقف خلف المنتج؟', 'شركة سعودية أسّسها طبيبان سعوديان مع شريك تقني.'],
        ],
      },
      {
        kind: 'founder-note',
        id: 'why-here',
        heading: 'لماذا بنينا نيكسدان هنا',
        body: [
          'رأينا من داخل العيادة كيف تعود المطالبة مرفوضة لسبب كان يمكن اكتشافه قبل رفعها، وكيف يرن الهاتف في الاستقبال دون أن يجد من يرد.',
          'أردنا أدوات تعرف قواعد نفيس، وتفهم لهجة مرضانا، وتلتزم بنظام حماية البيانات الشخصية في المملكة. فقررنا أن نبنيها هنا، مع أطباء يعرفون العمل من الداخل، وأن نبقيها إدارية بنطاق واضح يحترم دور الطبيب.',
        ],
        signature: 'د. وسام ود. عبدالرحمن، الشريكان المؤسسان',
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'أسئلة عن الذكاء الاصطناعي السعودي',
        items: [
          {
            q: 'وش يعني ذكاء اصطناعي سعودي للقطاع الصحي؟',
            a: 'نقصد به ذكاءً اصطناعياً صُمم لمنشآت المملكة من البداية: يعمل بالعربية أولاً، ويفهم اللهجة السعودية في المكالمات، ومبني حول قواعد نفيس ومعايير الترميز ومتطلبات زاتكا ونظام حماية البيانات الشخصية، ومصمم للاستضافة داخل المملكة، وتقف خلفه شركة سعودية يقودها أطباء. وتُسعَّر خدماتها بالريال السعودي.',
          },
          {
            q: 'هل تبقى البيانات التي يعالجها الذكاء الاصطناعي داخل المملكة؟',
            a: 'منصتنا مصممة للاستضافة داخل المملكة، ونؤكد لكل عميل موقع الاستضافة ومزودها كتابياً قبل التشغيل. وإن احتاجت أي معالجة إلى الخروج من المملكة، نذكرها صراحة في العقد، ولا تتم إلا بموافقتكم وبالضمانات التي يشترطها نظام حماية البيانات الشخصية. وتشرح صفحة الأمان والامتثال ذلك بالتفصيل.',
          },
          {
            q: 'كيف ينسجم عمل نيكسدان مع رؤية 2030؟',
            a: 'يستهدف برنامج تحول القطاع الصحي في رؤية 2030 سجلاً طبياً رقمياً موحداً لجميع السكان، وخدمات أسهل وصولاً وأعلى قيمة. وتخدم منتجاتنا هذا التوجه من داخل المنشأة: مطالبات أدق قبل الرفع، وتوثيق أكمل، ومرضى يجدون من يرد عليهم ويذكّرهم بمواعيدهم. ونلتزم في ذلك بأنظمة المملكة.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'جرّبوا الفرق على بيانات منشأتكم',
        text: 'مراجعة مجانية لمطالباتكم المرفوضة، أو عرض لموظف الاستقبال الذكي على خدماتكم.',
        primary: { label: 'اطلب عرضاً تجريبياً', to: 'contact' },
        secondary: { label: 'تعرّف على نيكسدان', to: 'about' },
      },
    ],
  },
  en: {
    meta: {
      title: 'Saudi AI for Healthcare and Business | NEXDAN',
      description:
        'Why NEXDAN: Saudi-made AI, Arabic first, built around NPHIES and ZATCA rules, designed for hosting in the Kingdom and led by Saudi doctors.',
      ogTitle: 'Saudi AI, designed in the Kingdom for the Kingdom',
    },
    breadcrumb: 'Why NEXDAN',
    h1: 'Saudi AI, built for the Kingdom’s organisations and its rules',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'NEXDAN is Saudi in origin and identity. We build AI that speaks your patients’ language, knows NPHIES and ZATCA rules, and is designed for hosting inside the Kingdom, in line with Vision 2030’s goals for digital health.',
        primary: { label: 'Request a demo', to: 'contact' },
        secondary: { label: 'See security and compliance', to: 'trust' },
      },
      {
        kind: 'visual-aid',
        visual: 'saudi-map',
        id: 'map',
        heading: 'Designed in the Kingdom, for the Kingdom',
        intro: 'Built for providers and businesses in every region of the Kingdom. Four things make a solution Saudi:',
        label: null,
        caption: 'Cities are shown for orientation only. They are not client sites or NEXDAN offices.',
        data: {
          cities: cities({
            riyadh: 'Riyadh', jeddah: 'Jeddah', makkah: 'Makkah', madinah: 'Madinah', dammam: 'Dammam',
            abha: 'Abha', tabuk: 'Tabuk', hail: 'Hail', qassim: 'Qassim', jazan: 'Jazan',
          }),
          points: [
            {
              title: 'Language',
              text: 'Arabic first in every product. Our agents are built to understand Saudi dialect on calls and to write clear Modern Standard Arabic in documents and reports.',
            },
            {
              title: 'Rules',
              text: 'NPHIES rejection codes, the ICD-10-AM, ACHI and Saudi Billing System (SBS) coding standards, ZATCA requirements and the Personal Data Protection Law are built into the product itself.',
            },
            {
              title: 'Data',
              text: 'Our platform is designed for hosting inside the Kingdom, and we confirm the hosting location to every client in writing before go-live.',
            },
            {
              title: 'People',
              text: 'Two of our co-founders are Saudi doctors, and we quote our prices in Saudi riyals.',
            },
          ],
        },
      },
      {
        kind: 'stat-with-source',
        id: 'vision',
        heading: 'Where Saudi healthcare is heading',
        intro: 'Digital health is a stated goal of Vision 2030. Some of its official figures:',
        stats: [
          {
            value: '100%',
            label: 'of the population targeted to have a unified digital medical record, a Health Sector Transformation Program indicator',
            source: { label: 'Vision 2030: Health Sector Transformation Program', url: VISION_URL },
          },
          {
            prefix: 'More than',
            value: '31 million',
            label: 'people have benefited from the Sehhaty app, according to the Health Sector Transformation Report 2025',
            source: { label: 'Ministry of Health, 20 June 2026', url: MOH_URL },
          },
          {
            value: '241',
            label: 'health facilities linked to SEHA Virtual Hospital, which has served more than 365,000 beneficiaries',
            source: { label: 'Ministry of Health, 20 June 2026', url: MOH_URL },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'questions',
        heading: 'Questions to ask any AI vendor',
        intro: 'Before you choose a vendor for your organisation, ask these questions. Here are our answers:',
        columns: ['Question', 'NEXDAN’s answer'],
        rows: [
          ['Which language was the product designed in first?', 'Arabic, then English.'],
          ['Does it know NPHIES codes and the Kingdom’s coding standards?', 'The platform is built around them and shows every finding with its official code.'],
          ['Where is my organisation’s data hosted?', 'The platform is designed for hosting inside the Kingdom, and we confirm the location in writing before go-live.'],
          ['What does the agent do with a medical question?', 'It passes it to a member of staff. Our agents are administrative and give no medical advice.'],
          ['What currency is it priced in?', 'Saudi riyals.'],
          ['Who stands behind the product?', 'A Saudi company co-founded by two Saudi doctors and a technical partner.'],
        ],
      },
      {
        kind: 'founder-note',
        id: 'why-here',
        heading: 'Why we built NEXDAN here',
        body: [
          'From inside the clinic, we saw claims come back rejected for reasons that could have been caught before submission, and front-desk phones ring with nobody free to answer.',
          'We wanted tools built for NPHIES rules, for our patients’ dialect and for the Kingdom’s data protection law. So we decided to build them here, with doctors who know the work, and to keep them administrative, with a clear scope that respects the doctor’s role.',
        ],
        signature: 'Dr Wisam and Dr Abdul Rahman, co-founders',
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'Questions about Saudi AI',
        items: [
          {
            q: 'What does Saudi AI for healthcare mean?',
            a: 'We mean AI designed for Saudi organisations from the start: Arabic first, built to understand Saudi dialect on calls, built around NPHIES rules, the Kingdom’s coding standards, ZATCA requirements and the Personal Data Protection Law, designed for hosting inside the Kingdom, priced in Saudi riyals, and backed by a Saudi company led by doctors.',
          },
          {
            q: 'Does AI data stay inside the Kingdom?',
            a: 'Our platform is designed for hosting inside the Kingdom, and we confirm the hosting location and provider to each client in writing before go-live. Any processing outside the Kingdom is stated in the contract and happens only with your consent and the safeguards the Personal Data Protection Law requires. Our security and compliance page explains this in full.',
          },
          {
            q: 'How does NEXDAN fit Vision 2030?',
            a: 'Vision 2030’s Health Sector Transformation Program targets a unified digital medical record for the whole population and services that are easier to reach and better value. Our products serve that direction from inside the provider, within the Kingdom’s regulations: more accurate claims before submission, more complete documentation, and patients who get an answer and a reminder.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'See the difference on your own data',
        text: 'A free review of your rejected claims, or an AI receptionist demo on your own services.',
        primary: { label: 'Request a demo', to: 'contact' },
        secondary: { label: 'About NEXDAN', to: 'about' },
      },
    ],
  },
} satisfies Bilingual<SaudiAiPage>;
