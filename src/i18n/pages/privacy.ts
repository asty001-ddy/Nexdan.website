// /privacy/ — plain-language PDPL privacy notice for the website and its form.
// DRAFT FOR LAWYER REVIEW (see content-notes.md). Items marked in the notes need legal and owner input,
// in particular the legal entity name and CR number, the legal basis wording, retention, and the hosting/transfer line.
import type { Bilingual, PageShell, ProseSection } from '../types';
import { contactEmail } from '../site.ts';

export interface PrivacyPage extends PageShell {
  lastUpdated: string;
  lastUpdatedLabel: string;
  sections: [
    ProseSection,
    ProseSection,
    ProseSection,
    ProseSection,
    ProseSection,
    ProseSection,
    ProseSection,
    ProseSection,
    ProseSection,
  ];
}

const PDPL_TEXT_URL = 'https://misa.gov.sa/app/uploads/2025/08/PersonalDataProtectionLaw.pdf';

export const page = {
  ar: {
    meta: {
      title: 'إشعار الخصوصية | نيكسدان',
      description:
        'كيف تجمع نيكسدان بياناتك الشخصية عبر هذا الموقع ونموذج الطلب، ولماذا، ومدة حفظها، وحقوقك وفق نظام حماية البيانات الشخصية في المملكة وكيف تمارسها.',
      ogTitle: 'إشعار الخصوصية لموقع نيكسدان',
    },
    breadcrumb: 'إشعار الخصوصية',
    h1: 'إشعار الخصوصية',
    lastUpdated: '2026-11-30',
    lastUpdatedLabel: 'آخر تحديث',
    sections: [
      {
        kind: 'prose',
        id: 'scope',
        heading: 'ما الذي يغطيه هذا الإشعار',
        blocks: [
          {
            type: 'p',
            text: `يشرح هذا الإشعار كيف تتعامل نيكسدان (NEXDAN) مع بياناتك الشخصية حين تزور هذا الموقع أو ترسل طلباً عبر نموذج التواصل. للتواصل بشأن بياناتك: ${contactEmail}`,
          },
          {
            type: 'p',
            text: 'لا يغطي هذا الإشعار البيانات التي تعالجها منتجاتنا لصالح المنشآت الصحية، مثل بيانات المطالبات والمواعيد، فهذه البيانات تحكمها اتفاقية معالجة البيانات الموقعة مع كل منشأة.',
          },
        ],
      },
      {
        kind: 'prose',
        id: 'collect',
        heading: 'البيانات التي نجمعها',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'ما تكتبه في نموذج الطلب: الاسم، واسم المنشأة، والمسمى الوظيفي، والبريد الإلكتروني للعمل، ورقم الجوال إن أضفته، واهتمامك، ورسالتك إن كتبتها.',
              'ما ترسله إلينا بالبريد الإلكتروني.',
              'بيانات تقنية يسجلها خادم الموقع تلقائياً لحمايته، مثل عنوان IP ونوع المتصفح والصفحات المطلوبة ووقت الطلب.',
            ],
          },
          {
            type: 'p',
            text: 'لا نستخدم ملفات تعريف الارتباط الإعلانية، ولا أدوات تتبّع لأطراف ثالثة على هذا الموقع.',
          },
          {
            type: 'callout',
            text: 'لا ترسل بيانات مرضى عبر نموذج الموقع أو البريد الإلكتروني. للمراجعة المجانية للمطالبات نتفق معك على ملف دون بيانات تعريفية للمرضى، وعلى قناة إرسال آمنة.',
          },
        ],
      },
      {
        kind: 'prose',
        id: 'why',
        heading: 'لماذا نستخدمها',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'للرد على طلبك، وترتيب المكالمة أو العرض التجريبي أو المراجعة المجانية.',
              'للاحتفاظ بسجل لمراسلاتنا معك.',
              'لحماية الموقع من إساءة الاستخدام والرسائل المزعجة.',
            ],
          },
          {
            type: 'p',
            text: 'نعالج بيانات النموذج بناءً على طلبك وموافقتك حين ترسله. لا نبيع بياناتك، ولا نستخدمها لإرسال رسائل تسويقية دون موافقة منفصلة منك.',
          },
        ],
      },
      {
        kind: 'prose',
        id: 'share',
        heading: 'من يطّلع عليها',
        blocks: [
          {
            type: 'p',
            text: 'يطّلع على طلبك فريق نيكسدان المعني بالرد عليه فقط. ونستعين بمزودي خدمات يعملون لصالحنا ووفق تعليماتنا، مثل مزود استضافة الموقع ومعالجة النموذج ومزود البريد الإلكتروني، ويلتزمون بحماية البيانات وعدم استخدامها لأغراضهم.',
          },
          {
            type: 'p',
            text: 'قد نفصح عن البيانات إذا ألزمنا بذلك نظام أو أمر من جهة مختصة في المملكة.',
          },
        ],
      },
      {
        kind: 'prose',
        id: 'transfer',
        heading: 'نقل البيانات خارج المملكة',
        blocks: [
          {
            type: 'p',
            text: 'قد تكون خوادم مزود استضافة هذا الموقع ومعالجة نموذجه خارج المملكة. في هذه الحالة نطبّق الضمانات التي يشترطها نظام حماية البيانات الشخصية عند نقل البيانات، ونقصر ما يُنقل على بيانات النموذج المذكورة أعلاه.',
            cite: [{ label: 'نظام حماية البيانات الشخصية', url: PDPL_TEXT_URL }],
          },
        ],
      },
      {
        kind: 'prose',
        id: 'retention',
        heading: 'مدة الحفظ',
        blocks: [
          {
            type: 'p',
            text: 'نحتفظ ببيانات الطلب مدة 12 شهراً من آخر تواصل بيننا، ثم نحذفها، ما لم تصبح عميلاً لدينا فتحكمها شروط العقد. وتُحذف السجلات التقنية للموقع دورياً.',
          },
        ],
      },
      {
        kind: 'prose',
        id: 'rights',
        heading: 'حقوقك',
        blocks: [
          {
            type: 'p',
            text: 'يمنحك نظام حماية البيانات الشخصية حقوقاً على بياناتك، منها:',
            cite: [{ label: 'نظام حماية البيانات الشخصية، المادة 4', url: PDPL_TEXT_URL }],
          },
          {
            type: 'list',
            ordered: false,
            items: [
              'أن تُبلَّغ بالغرض من جمع بياناتك وأساسه النظامي.',
              'أن تطّلع على بياناتك لدينا.',
              'أن تحصل على نسخة منها بصيغة واضحة ومقروءة.',
              'أن تطلب تصحيحها أو إكمالها أو تحديثها.',
              'أن تطلب إتلافها حين لا تعود هناك حاجة إليها.',
              'أن تسحب موافقتك في أي وقت.',
            ],
          },
          {
            type: 'p',
            text: `لممارسة أي من هذه الحقوق راسلنا على ${contactEmail}، وسنرد خلال المدة التي يحددها النظام. وقد نطلب ما يثبت هويتك قبل تنفيذ الطلب.`,
          },
        ],
      },
      {
        kind: 'prose',
        id: 'security',
        heading: 'كيف نحمي بياناتك',
        blocks: [
          {
            type: 'p',
            text: 'يعمل الموقع عبر اتصال مشفّر (HTTPS)، ويقتصر الوصول إلى الطلبات على الفريق المعني بالرد عليها. وإذا وقعت حادثة تمس بياناتك، نتعامل معها ونبلّغ عنها وفق ما يشترطه النظام.',
          },
        ],
      },
      {
        kind: 'prose',
        id: 'complaints',
        heading: 'الشكاوى والتحديثات',
        blocks: [
          {
            type: 'p',
            text: `إن كان لديك أي ملاحظة على طريقة تعاملنا مع بياناتك، راسلنا أولاً على ${contactEmail}. ويحق لك أيضاً تقديم شكوى إلى الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)، الجهة المشرفة على تطبيق النظام.`,
          },
          {
            type: 'p',
            text: 'قد نحدّث هذا الإشعار، وسيظهر تاريخ آخر تحديث أعلى الصفحة.',
          },
        ],
      },
    ],
  },
  en: {
    meta: {
      title: 'Privacy Notice | NEXDAN',
      description:
        'How NEXDAN collects personal data through this website and its form, why, how long we keep it, and your rights under Saudi Arabia’s data protection law.',
      ogTitle: 'NEXDAN website privacy notice',
    },
    breadcrumb: 'Privacy notice',
    h1: 'Privacy notice',
    lastUpdated: '2026-11-30',
    lastUpdatedLabel: 'Last updated',
    sections: [
      {
        kind: 'prose',
        id: 'scope',
        heading: 'What this notice covers',
        blocks: [
          {
            type: 'p',
            text: `This notice explains how NEXDAN handles your personal data when you visit this website or send a request through the contact form. To contact us about your data: ${contactEmail}`,
          },
          {
            type: 'p',
            text: 'It does not cover data our products process on behalf of healthcare providers, such as claims and appointment data. That data is governed by the data processing agreement signed with each provider.',
          },
        ],
      },
      {
        kind: 'prose',
        id: 'collect',
        heading: 'The data we collect',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'What you enter in the request form: name, organisation, job title, work email, mobile number if you add it, your interest, and your message if you write one.',
              'What you send us by email.',
              'Technical data the website server records automatically to protect it, such as IP address, browser type, the pages requested and the time of the request.',
            ],
          },
          {
            type: 'p',
            text: 'We do not use advertising cookies or third-party tracking tools on this website.',
          },
          {
            type: 'callout',
            text: 'Please do not send patient data through the website form or by email. For the free claims review, we agree with you a file without patient identifiers and a secure way to send it.',
          },
        ],
      },
      {
        kind: 'prose',
        id: 'why',
        heading: 'Why we use it',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'To reply to your request and arrange the call, demo or free review.',
              'To keep a record of our correspondence with you.',
              'To protect the website from misuse and spam.',
            ],
          },
          {
            type: 'p',
            text: 'We process form data at your request and with your consent when you send it. We do not sell your data or use it for marketing messages without your separate consent.',
          },
        ],
      },
      {
        kind: 'prose',
        id: 'share',
        heading: 'Who sees it',
        blocks: [
          {
            type: 'p',
            text: 'Your request is seen only by the NEXDAN team responsible for replying. We use service providers who act for us and on our instructions, such as the website hosting and form provider and our email provider, and who are bound to protect the data and not use it for their own purposes.',
          },
          {
            type: 'p',
            text: 'We may disclose data where a law or an order from a competent authority in the Kingdom requires it.',
          },
        ],
      },
      {
        kind: 'prose',
        id: 'transfer',
        heading: 'Transfers outside the Kingdom',
        blocks: [
          {
            type: 'p',
            text: 'The servers of this website’s hosting and form provider may be outside the Kingdom. Where they are, we apply the safeguards the Personal Data Protection Law requires for transfers, and limit what is transferred to the form data described above.',
            cite: [{ label: 'Personal Data Protection Law', url: PDPL_TEXT_URL }],
          },
        ],
      },
      {
        kind: 'prose',
        id: 'retention',
        heading: 'How long we keep it',
        blocks: [
          {
            type: 'p',
            text: 'We keep request data for 12 months from our last contact and then delete it, unless you become a client, in which case the contract terms apply. Website technical logs are deleted periodically.',
          },
        ],
      },
      {
        kind: 'prose',
        id: 'rights',
        heading: 'Your rights',
        blocks: [
          {
            type: 'p',
            text: 'The Personal Data Protection Law gives you rights over your data, including the right:',
            cite: [{ label: 'Personal Data Protection Law, Article 4', url: PDPL_TEXT_URL }],
          },
          {
            type: 'list',
            ordered: false,
            items: [
              'to be told the purpose and legal basis for collecting your data;',
              'to access the data we hold about you;',
              'to obtain a copy in a clear, readable format;',
              'to ask us to correct, complete or update it;',
              'to ask us to destroy it when it is no longer needed;',
              'to withdraw your consent at any time.',
            ],
          },
          {
            type: 'p',
            text: `To use any of these rights, email ${contactEmail} and we will reply within the period the law sets. We may ask you to confirm your identity before acting on the request.`,
          },
        ],
      },
      {
        kind: 'prose',
        id: 'security',
        heading: 'How we protect your data',
        blocks: [
          {
            type: 'p',
            text: 'The website runs over an encrypted connection (HTTPS), and access to requests is limited to the team responsible for replying. If an incident affects your data, we handle and report it as the law requires.',
          },
        ],
      },
      {
        kind: 'prose',
        id: 'complaints',
        heading: 'Complaints and updates',
        blocks: [
          {
            type: 'p',
            text: `If you have a concern about how we handle your data, please write to us first at ${contactEmail}. You also have the right to complain to the Saudi Data and AI Authority (SDAIA), which enforces the law.`,
          },
          {
            type: 'p',
            text: 'We may update this notice; the date of the last update appears at the top of the page.',
          },
        ],
      },
    ],
  },
} satisfies Bilingual<PrivacyPage>;
