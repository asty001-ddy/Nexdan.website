// /about/ (v2) — the NEXDAN story, the name, mission and values, the founders (cards from people.ts, linking to
// each founder page) and the technical partner. Finova may be named here (BRIEF-v2).
// Replaces pages/about.ts once views/About.astro renders the `founders-strip` kind.
// The story is written generically on purpose: the founders must confirm it before launch (see content-notes.md).
import type {
  Bilingual, PageShell, HeroSection, ProseSection, NameMeaningSection, FeatureBentoSection, FoundersStripSection,
  PartnerSection, CtaBandSection,
} from '../types';

export interface AboutV2Page extends PageShell {
  sections: [HeroSection, ProseSection, NameMeaningSection, FeatureBentoSection, FoundersStripSection, PartnerSection, CtaBandSection];
}

const FINOVA_URL = 'https://finovasolutions.tech';

export const page = {
  ar: {
    meta: {
      title: 'من نحن: شركة سعودية يقودها أطباء | نيكسدان',
      description:
        'تعرّف على نيكسدان: شركة سعودية يقودها أطباء عايشوا رفض المطالبات وضغط العمل الإداري من داخل العيادة، فبنوا ذكاءً اصطناعياً للمنشآت الصحية في المملكة.',
      ogTitle: 'نيكسدان: شركة سعودية يقودها أطباء',
    },
    breadcrumb: 'من نحن',
    h1: 'نيكسدان شركة سعودية يقودها أطباء، تحل مشكلات عايشوها داخل العيادة',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'نبني ذكاءً اصطناعياً للمنشآت الصحية والأعمال في المملكة: منصة تفحص المطالبات قبل رفعها، ووكلاء يتولون العمل الإداري، وحلول في البرمجيات وتقنية المعلومات وإنترنت الأشياء.',
        primary: { label: 'اطلب عرضاً تجريبياً', to: 'contact' },
        secondary: { label: 'لماذا نيكسدان', to: 'saudiAi' },
      },
      {
        kind: 'prose',
        id: 'story',
        heading: 'قصتنا',
        blocks: [
          {
            type: 'p',
            text: 'بدأت نيكسدان من عمل يومي في العيادة. رأى اثنان من شركائنا المؤسسين، وهما طبيبان سعوديان، مطالبات تعود مرفوضة لأسباب كان يمكن اكتشافها قبل الرفع، ومكاتب استقبال لا تستطيع مجاراة المكالمات، وأطباء يكملون ملاحظاتهم بعد انتهاء الدوام.',
          },
          {
            type: 'p',
            text: 'هذه مشكلات إدارية، لكن أثرها يصل إلى إيرادات المنشأة وإلى تجربة المريض. فقرروا أن يبنوا لها حلولاً هنا في المملكة، عربية أولاً، ومبنية حول قواعد نفيس والأنظمة المحلية، مع شريك تقني متخصص في الذكاء الاصطناعي.',
          },
          {
            type: 'p',
            text: 'ونلتزم في كل منتج بحد واضح: الذكاء الاصطناعي يتولى العمل الإداري، والقرار الطبي يبقى للطبيب.',
          },
        ],
      },
      {
        kind: 'name-meaning',
        id: 'name',
        heading: 'معنى الاسم',
        fullName: 'Next Digital Advancement Network',
        parts: [
          { letters: 'NEX', word: 'Next', meaning: 'الجيل القادم' },
          { letters: 'D', word: 'Digital', meaning: 'الرقمي' },
          { letters: 'A', word: 'Advancement', meaning: 'التقدّم' },
          { letters: 'N', word: 'Network', meaning: 'الشبكة' },
        ],
        text: 'نيكسدان اختصار لعبارة Next Digital Advancement Network، أي «شبكة الجيل القادم من التقدّم الرقمي». والاسم يصف ما نبنيه: أنظمة مترابطة تنقل المنشأة خطوة رقمية إلى الأمام.',
      },
      {
        kind: 'feature-bento',
        id: 'values',
        heading: 'رسالتنا وقيمنا',
        intro: 'رسالتنا أن نبني للمنشآت الصحية والأعمال في المملكة ذكاءً اصطناعياً يوفر وقت فرقها ويحمي إيراداتها، ويعمل وفق أنظمة المملكة ولغتها.',
        items: [
          { title: 'الوضوح قبل الوعود', text: 'لا نذكر رقماً لا نستطيع إثباته، ولا اعتماداً لا نملكه. نبيّن ما يفعله المنتج، وما لا يفعله.' },
          { title: 'الطب للأطباء', text: 'منتجاتنا إدارية بنطاق مكتوب. كل قرار طبي يبقى للطبيب، وكل سؤال طبي يصل إلى إنسان.' },
          { title: 'البيانات أمانة', text: 'نجمع أقل ما نحتاجه، ونصمم للاستضافة داخل المملكة، ونحذف ما انتهى الغرض منه.' },
          { title: 'النتيجة من بياناتكم أنتم', text: 'نبدأ بمراجعة أو تجربة على بيانات منشأتكم، ونتوسع حين ترون النتيجة في أرقامكم.' },
        ],
      },
      {
        kind: 'founders-strip',
        id: 'founders',
        heading: 'المؤسسون',
        text: 'طبيبان سعوديان عايشا عمل العيادة من الداخل، وشريك تقني يقود الفريق الذي يبني منتجاتنا.',
        people: ['dr-wisam', 'dr-abdul-rahman', 'astafa-ali'],
        cardLabels: { scfhs: 'رقم التسجيل في الهيئة السعودية للتخصصات الصحية', specialty: 'التخصص', linkedin: 'لينكدإن', profile: 'الملف الشخصي' },
      },
      {
        kind: 'partner',
        id: 'partner',
        heading: 'بدعم تقني من Finova Solutions',
        text: 'Finova Solutions هي الشريك التقني لنيكسدان. يبني فريقها منتجات نيكسدان ويشغّلها ويطوّرها، بالتعاون مع شركائنا الأطباء الذين يحددون ما تحتاجه المنشآت الصحية في المملكة.',
        link: { label: 'زيارة موقع Finova Solutions', url: FINOVA_URL },
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'تحدثوا مع فريقنا',
        text: 'أخبرونا بما يشغل منشأتكم، ونرد عليكم خلال يوم عمل واحد.',
        primary: { label: 'اطلب عرضاً تجريبياً', to: 'contact' },
        secondary: { label: 'اطّلع على الأمان والامتثال', to: 'trust' },
      },
    ],
  },
  en: {
    meta: {
      title: 'About NEXDAN: a Saudi Company Led by Doctors | NEXDAN',
      description:
        'Meet NEXDAN: a Saudi company led by doctors who saw claim rejections and administrative load inside the clinic, and built AI for the Kingdom’s providers.',
      ogTitle: 'NEXDAN: a Saudi company led by doctors',
    },
    breadcrumb: 'About',
    h1: 'NEXDAN is a Saudi company led by doctors, solving problems they saw inside the clinic',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'We build AI for healthcare providers and businesses in the Kingdom: a platform that checks claims before submission, agents that handle administrative work, and software, IT and IoT solutions.',
        primary: { label: 'Request a demo', to: 'contact' },
        secondary: { label: 'Why NEXDAN', to: 'saudiAi' },
      },
      {
        kind: 'prose',
        id: 'story',
        heading: 'Our story',
        blocks: [
          {
            type: 'p',
            text: 'NEXDAN started from everyday work in the clinic. Two of our co-founders, who are Saudi doctors, saw claims come back rejected for reasons that could have been caught before submission, front desks that could not keep up with calls, and doctors finishing their notes after hours.',
          },
          {
            type: 'p',
            text: 'These are administrative problems, but they reach the provider’s revenue and the patient’s experience. So they decided to build solutions for them in the Kingdom, Arabic first and around NPHIES and Saudi rules, with a technical partner that specialises in AI.',
          },
          {
            type: 'p',
            text: 'Every product keeps one clear line: AI handles the administrative work, and the medical decision stays with the doctor.',
          },
        ],
      },
      {
        kind: 'name-meaning',
        id: 'name',
        heading: 'What the name means',
        fullName: 'Next Digital Advancement Network',
        parts: [
          { letters: 'NEX', word: 'Next', meaning: 'The next generation' },
          { letters: 'D', word: 'Digital', meaning: 'Digital' },
          { letters: 'A', word: 'Advancement', meaning: 'Advancement' },
          { letters: 'N', word: 'Network', meaning: 'Network' },
        ],
        text: 'NEXDAN stands for Next Digital Advancement Network. The name describes what we build: connected systems that move an organisation one digital step forward.',
      },
      {
        kind: 'feature-bento',
        id: 'values',
        heading: 'Our mission and values',
        intro: 'Our mission is to build AI for Saudi healthcare providers and businesses that saves their teams time and protects their revenue, working within the Kingdom’s regulations and in its language.',
        items: [
          { title: 'Clarity before promises', text: 'We do not quote a number we cannot prove, or a certification we do not hold. We say what the product does, and what it does not.' },
          { title: 'Medicine belongs to doctors', text: 'Our products are administrative, with a written scope. Every medical decision stays with the doctor, and every medical question reaches a person.' },
          { title: 'Data is held in trust', text: 'We collect the least we need, design for hosting inside the Kingdom, and delete what is no longer needed.' },
          { title: 'Results on your own data', text: 'We start with a review or a pilot on your organisation’s data, and expand when the result shows in your numbers.' },
        ],
      },
      {
        kind: 'founders-strip',
        id: 'founders',
        heading: 'Founders',
        text: 'Two Saudi doctors who know clinic work from the inside, and a technical partner who leads the team that builds our products.',
        people: ['dr-wisam', 'dr-abdul-rahman', 'astafa-ali'],
        cardLabels: { scfhs: 'SCFHS registration no.', specialty: 'Specialty', linkedin: 'LinkedIn', profile: 'Profile' },
      },
      {
        kind: 'partner',
        id: 'partner',
        heading: 'Powered by Finova Solutions',
        text: 'Finova Solutions is NEXDAN’s technical partner. Its team builds, runs and improves NEXDAN’s products, working with our doctor partners, who decide what Saudi healthcare providers need.',
        link: { label: 'Visit Finova Solutions', url: FINOVA_URL },
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'Talk to our team',
        text: 'Tell us what is on your organisation’s mind, and we reply within one working day.',
        primary: { label: 'Request a demo', to: 'contact' },
        secondary: { label: 'See security and compliance', to: 'trust' },
      },
    ],
  },
} satisfies Bilingual<AboutV2Page>;
