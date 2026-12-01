// /guides/nphies-claim-rejections/ — sourced pillar guide (AEO/GEO). Last reviewed 2026-11-30.
// Every factual paragraph carries `cite`. The 71 codes are the official NPHIES Adjudication Reason code system
// (v1.0.0, page generated 2025-12-03), English and Arabic wording as published; one Arabic typo corrected
// (BE-1-4 "الخدمه" -> "الخدمة"). Group names are our descriptive labels, not official names.
// Medical reviewer: null until a co-founder confirms (do not render a reviewer line while null).
import type {
  Bilingual, PageShell, ProseSection, ReasonCodeTableVisual, StatSection, FaqSection, CtaBandSection, Source,
} from '../types';

type Group = 'BE' | 'CV' | 'AD' | 'SE' | 'MN';

export interface GuidePage extends PageShell {
  article: {
    lead: string;
    published: string;
    lastReviewed: string;
    publishedLabel: string;
    lastReviewedLabel: string;
    author: string;
    authorLabel: string;
    reviewer: { name: string; role: string } | null;
    reviewerLabel: string;
    takeawaysHeading: string;
    /** Each takeaway; `cite` is shown as a small inline source link where a figure is quoted. */
    takeaways: { text: string; cite?: Source }[];
    tocLabel: string;
  };
  sections: [
    ProseSection,
    ProseSection,
    ProseSection,
    ReasonCodeTableVisual,
    ProseSection,
    ProseSection,
    ProseSection,
    StatSection,
    ProseSection,
    ProseSection,
    FaqSection,
    CtaBandSection,
  ];
  sources: { heading: string; items: Source[] };
}

/* ------------------------------------------------------------------ */
/* Sources                                                             */
/* ------------------------------------------------------------------ */

const URL = {
  intro: 'https://portal.nphies.sa/ig/introduction.html',
  usecases: 'https://portal.nphies.sa/ig/usecases.html',
  codes: 'https://portal.nphies.sa/ig/CodeSystem-adjudication-reason.html',
  errors: 'https://portal.nphies.sa/ig/CodeSystem-adjudication-error.html',
  errorGuideline: 'https://portal.nphies.sa/ig/Error%20received%20by%20HCP-Guideline.pdf',
  coding: 'https://tamimi.com/news/saudi-billing-system-coding-standards-updates-from-chi',
  sbsStudy: 'https://doaj.org/article/2e0c866f90c44054a413c3f577fb04b9',
  mohIcd: 'https://www.moh.gov.sa/en/HICC/ICD10AM/Pages/Introduction.aspx',
  cdiStudy:
    'https://www.dovepress.com/optimizing-health-insurance-claims-processing-the-role-of-clinical-doc-peer-reviewed-fulltext-article-RMHP',
};

const S = {
  ar: {
    intro: { label: 'دليل تنفيذ نفيس: المقدمة', url: URL.intro },
    usecases: { label: 'دليل تنفيذ نفيس: حالات الاستخدام', url: URL.usecases },
    codes: { label: 'دليل تنفيذ نفيس: رموز أسباب القرار (Adjudication Reason)', url: URL.codes },
    errors: { label: 'دليل تنفيذ نفيس: رموز أخطاء شركات التأمين (Adjudication Error)', url: URL.errors },
    errorGuideline: { label: 'نفيس: إرشادات الأخطاء التي تصل مقدم الخدمة', url: URL.errorGuideline },
    coding: { label: 'التميمي ومشاركوه: تحديثات مجلس الضمان الصحي لمعايير الترميز والفوترة، أغسطس 2024', url: URL.coding },
    sbsStudy: { label: 'Reka وآخرون، BMC Health Services Research، أبريل 2025', url: URL.sbsStudy },
    mohIcd: { label: 'وزارة الصحة: مقدمة ICD-10-AM', url: URL.mohIcd },
    cdiStudy: { label: 'العمران وآخرون، Risk Management and Healthcare Policy، أبريل 2026', url: URL.cdiStudy },
  },
  en: {
    intro: { label: 'NPHIES Implementation Guide: introduction', url: URL.intro },
    usecases: { label: 'NPHIES Implementation Guide: use cases', url: URL.usecases },
    codes: { label: 'NPHIES Implementation Guide: Adjudication Reason code system', url: URL.codes },
    errors: { label: 'NPHIES Implementation Guide: Adjudication Error code system', url: URL.errors },
    errorGuideline: { label: 'NPHIES: Error received by HCP guideline', url: URL.errorGuideline },
    coding: { label: 'Al Tamimi & Company: CHI coding and billing standards updates, August 2024', url: URL.coding },
    sbsStudy: { label: 'Reka et al., BMC Health Services Research, April 2025', url: URL.sbsStudy },
    mohIcd: { label: 'Ministry of Health: introduction to ICD-10-AM', url: URL.mohIcd },
    cdiStudy: { label: 'Alumran et al., Risk Management and Healthcare Policy, April 2026', url: URL.cdiStudy },
  },
} satisfies Bilingual<Record<string, Source>>;

/* ------------------------------------------------------------------ */
/* The 71 official NPHIES adjudication reason codes                    */
/* [code, group, official English, official Arabic]                    */
/* ------------------------------------------------------------------ */

const CODES: [string, Group, string, string][] = [
  ['BE-1-1', 'BE', 'Co-pay was not collected from member', 'لم يتم تحصيل المشاركة المالية (التحمل) من العضو'],
  ['BE-1-2', 'BE', 'Service was not performed', 'لم يتم تنفيذ الخدمة'],
  ['BE-1-3', 'BE', 'Submission not compliant with contractual agreement between provider & payer', 'رفع المطالبات غير متوافق مع الاتفاقية التعاقدية بين مقدم الخدمة والدافع'],
  ['BE-1-4', 'BE', 'Preauthorization is required and was not obtained', 'الخدمة تتطلب الموافقة المسبقة ولم يتم الحصول عليها'],
  ['BE-1-5', 'BE', 'Claim information is inconsistent with preauthorized services', 'معلومات المطالبة غير متوافقة مع الخدمات التي تمت الموافقة عليها مسبقًا'],
  ['BE-1-6', 'BE', 'Calculation discrepancy', 'اختلاف في الحساب'],
  ['BE-1-7', 'BE', 'Incorrect billing regime', 'طريقة الفوترة غير صحيحة'],
  ['BE-1-8', 'BE', 'Appeal procedures not followed or time limits not met', 'لم يتم اتباع إجراءات الاستئناف أو لم يتم الوفاء بالحدود الزمنية'],
  ['BE-1-9', 'BE', 'Recovery of Payment', 'استرداد الدفع'],
  ['BE-1-10', 'BE', 'Fraud', 'احتيال'],
  ['CV-1-1', 'CV', 'Provider is out of beneficiary network', 'مقدم الخدمة خارج شبكة التغطية'],
  ['CV-1-2', 'CV', 'Provider is not eligible for the service', 'مقدم الخدمة غير مؤهل للخدمة'],
  ['CV-1-3', 'CV', 'Diagnosis is not covered', 'التشخيص غير مغطى'],
  ['CV-1-4', 'CV', 'Service/procedure is not covered', 'الخدمة/الإجراء غير مغطاة'],
  ['CV-1-5', 'CV', 'Service/procedure does not meet the criteria of urgency criteria', 'الخدمة/الإجراء لا يفي بمعايير الاستعجال'],
  ['CV-1-6', 'CV', 'Pre-existing diagnosis/condition is not covered', 'لا يتم تغطية التشخيص/الحالة الموجودة مسبقًا'],
  ['CV-1-7', 'CV', 'Pre-existing diagnosis/condition was not disclosed', 'لم يتم الكشف عن (المصارحة ب) التشخيص/الحالة الموجودة مسبقًا'],
  ['CV-1-8', 'CV', 'Annual limit/sublimit amount exceeded', 'تم تجاوز الحد/الحد الفرعي السنوي'],
  ['CV-1-9', 'CV', 'Consultation is within 14-day follow up period', 'الاستشارة تكون خلال فترة متابعة مدتها 14 يومًا'],
  ['CV-1-10', 'CV', 'Work related injury is not covered', 'إصابة العمل غير مشمولة بالتأمين'],
  ['CV-2-1', 'CV', 'Patient is not a covered member', 'المريض ليس عضوا مغطى'],
  ['CV-3-1', 'CV', 'Benefit maximum for this time period or occurrence has been reached', 'تم الوصول إلى الحد الأقصى للمنفعة التأمينية لهذه الفترة الزمنية أو الحدث'],
  ['CV-3-2', 'CV', 'Service/procedure may be appropriate, but too frequent', 'قد تكون الخدمة/الإجراء مناسبًا، ولكنه متكرر جدًا'],
  ['CV-3-3', 'CV', 'Service/procedure exceeds number of times per life', 'الخدمة/الإجراء يتجاوز عدد المرات المسموح بها خلال الحياة'],
  ['CV-3-4', 'CV', 'Service/procedure exceeds number of times per policy', 'تتجاوز الخدمة/الإجراء عدد المرات المسموح به لكل وثيقة تأمين'],
  ['CV-3-5', 'CV', 'Service/procedure is above Saudi Riyals threshold per policy', 'الخدمة/الإجراء أعلى من حد الريالات السعودية لكل وثيقة تأمين'],
  ['CV-4-1', 'CV', 'Inappropriate medication dose', 'جرعة الدواء غير مناسبة'],
  ['CV-4-2', 'CV', 'Inappropriate medication duration', 'مدة الدواء غير مناسبة'],
  ['CV-4-3', 'CV', 'Authorization quantity exceeds prescription quantity', 'الكمية المدرجة للموافقة المسبقة تتجاوز الكمية المحددة في الوصفة الطبية'],
  ['CV-4-4', 'CV', 'Prescription out of date', 'وصفة طبية منتهية الصلاحية'],
  ['CV-4-5', 'CV', 'Medication is not listed in formulary', 'الدواء غير مدرج في لائحة الأدوية المعتمدة'],
  ['CV-4-6', 'CV', 'Milk Products do not meet coverage criteria', 'منتجات الألبان لا تلبي معايير التغطية'],
  ['CV-4-7', 'CV', 'Device is not consistent with the service/procedure', 'الجهاز غير متوافق مع الخدمة/الإجراء'],
  ['CV-4-8', 'CV', 'Refill too soon', 'إعادة وصف الأدوية قبل وقتها المحدد'],
  ['CV-4-9', 'CV', 'Service/procedure/device/medication was included within another service/procedure', 'تم تضمين الخدمة/الإجراء/الجهاز/الدواء ضمن خدمة/إجراء آخر'],
  ['CV-4-10', 'CV', 'Device/medications is not approved by the Saudi FDA', 'الجهاز/الأدوية غير معتمدة من قبل هيئة الغذاء والدواء السعودية'],
  ['AD-1-1', 'AD', 'Diagnosis is inconsistent with provider type', 'التشخيص غير متسق مع نوع مقدم الخدمة'],
  ['AD-1-2', 'AD', 'Diagnosis is inconsistent with clinician specialty', 'التشخيص غير متسق مع تخصص الطبيب'],
  ['AD-1-3', 'AD', 'Diagnosis is inconsistent with encounter type', 'التشخيص غير متسق مع نوع اللقاء الطبي'],
  ['AD-1-4', 'AD', 'Diagnosis is inconsistent with service/procedure', 'التشخيص غير متسق مع الخدمة/الإجراء'],
  ['AD-1-5', 'AD', 'Service/procedure is inconsistent with provider type', 'الخدمة/الإجراء غير متسقة مع نوع مقدم الخدمة'],
  ['AD-1-6', 'AD', 'Service/procedure is inconsistent with clinician specialty', 'الخدمة/الإجراء غير متسقة مع تخصص الطبيب'],
  ['AD-1-7', 'AD', 'Service/procedure is inconsistent with encounter type', 'الخدمة/الإجراء غير متسقة مع نوع اللقاء الطبي'],
  ['AD-1-8', 'AD', 'Clinician registration is invalid or expired', 'تسجيل الطبيب غير سار أو منتهي الصلاحية'],
  ['AD-1-9', 'AD', 'Mismatch in member information', 'عدم تطابق في معلومات العضو'],
  ['AD-2-1', 'AD', 'Date of birth follows date of service/procedure', 'تاريخ الولادة يعقب تاريخ الخدمة/الإجراء'],
  ['AD-2-2', 'AD', 'Date of death precedes the date of service/procedure', 'تاريخ الوفاة يسبق تاريخ الخدمة/الإجراء'],
  ['AD-2-3', 'AD', 'Date of service/procedure is prior to coverage effective date', 'تاريخ الخدمة/الإجراء يسبق تاريخ سريان التغطية'],
  ['AD-2-4', 'AD', 'Duplicate service/procedure code based on the date', 'تكرار رمز الخدمة/الإجراء بناءً على التاريخ'],
  ['AD-2-5', 'AD', 'Time limit for submission has expired', 'لقد انتهت المهلة الزمنية للإرسال'],
  ['AD-2-6', 'AD', 'Service was performed outside authorization validity date', 'تم تنفيذ الخدمة خارج تاريخ صلاحية الموافقة المسبقة'],
  ['AD-3-1', 'AD', 'Authorization not required for service/procedure during admitted care', 'الموافقة المسبقة غير مطلوبة للخدمة/الإجراء'],
  ['AD-3-2', 'AD', 'Use bundled code', 'استخدم الكود المجمع'],
  ['AD-3-3', 'AD', 'Room services and food are included in room and board expenses', 'يتم تضمين خدمات الغرف والطعام في نفقات الغرفة والطعام'],
  ['AD-3-4', 'AD', 'Incorrect DRG calculated', 'تم حساب الDRG (المجموعة المتعلقة بالمرض) بطريقة خاطئة'],
  ['AD-3-5', 'AD', "Diagnosis is inconsistent with patient's age", 'التشخيص لا يتوافق مع عمر المريض'],
  ['AD-3-6', 'AD', "Diagnosis is inconsistent with patient's gender", 'التشخيص لا يتوافق مع جنس المريض'],
  ['AD-3-7', 'AD', "Service/procedure is inconsistent with patient's age", 'الخدمة/الإجراء لا يتوافق مع عمر المريض'],
  ['AD-3-8', 'AD', "Service/procedure is inconsistent with patient's gender", 'الخدمة/الإجراء لا يتوافق مع جنس المريض'],
  ['SE-1-1', 'SE', 'Vital signs are inadequate or missing', 'العلامات الحيوية غير كافية أو مفقودة'],
  ['SE-1-2', 'SE', 'History of present illness is inadequate or missing', 'تاريخ المرض الحالي غير كاف أو مفقود'],
  ['SE-1-3', 'SE', 'Chief complaint is inadequate or missing', 'الشكوى الرئيسية غير كافية أو مفقودة'],
  ['SE-1-4', 'SE', 'Physical examination is inadequate or missing', 'الفحص البدني غير كاف أو مفقود'],
  ['SE-1-5', 'SE', 'Past medical history is inadequate or missing', 'التاريخ الطبي السابق غير كاف أو مفقود'],
  ['SE-1-6', 'SE', 'Investigation result is inadequate or missing', 'نتيجة الفحص غير كافية أو مفقودة'],
  ['SE-1-7', 'SE', 'Type of diagnosis is inadequate or missing', 'نوع التشخيص غير كاف أو مفقود'],
  ['SE-1-8', 'SE', 'Treatment plan is inadequate or missing', 'خطة العلاج غير كافية أو مفقودة'],
  ['SE-1-9', 'SE', 'Quantity of service/procedure is inappropriate or missing', 'كمية الخدمة/الإجراء غير مناسبة أو مفقودة'],
  ['SE-1-10', 'SE', 'Patient occupation is inappropriate or missing', 'مهنة المريض غير مناسبة أو مفقودة'],
  ['MN-1-1', 'MN', 'Service is not clinically justified based on clinical practice guideline, without additional supporting diagnosis', 'الخدمة غير مبررة طبياً بناءً على إرشادات «الممارسة الكلينيكية»، دون تشخيص إضافي داعم'],
  ['MN-1-2', 'MN', 'Patient is enrolled in hospice/palliative care', 'المريض مسجل في دار رعاية المسنين/الرعاية التلطيفية'],
];

const rows = (lang: 'ar' | 'en') =>
  CODES.map(([code, group, en, ar]) => ({ code, group, text: lang === 'ar' ? ar : en }));

const count = (g: Group) => CODES.filter(([, group]) => group === g).length;

/* ------------------------------------------------------------------ */

export const page = {
  ar: {
    meta: {
      title: 'أسباب رفض المطالبات في نفيس ورموزها الـ71 | نيكسدان',
      description:
        'دليل مفصّل لأسباب رفض المطالبات الطبية في نفيس: الرموز الرسمية الـ71، والفرق بين خطأ نفيس ورفض شركة التأمين، ومعايير الترميز، وقائمة فحص قبل الرفع.',
      ogTitle: 'لماذا تُرفض مطالبات نفيس، وكيف تمنع الرفض قبل الرفع',
    },
    breadcrumb: 'لماذا تُرفض مطالبات نفيس',
    h1: 'لماذا تُرفض مطالبات نفيس، وكيف تمنع الرفض قبل الرفع',
    article: {
      lead:
        'تُرفض المطالبة الطبية في نفيس لسبب من 71 سبباً رسمياً منشوراً. يشرح هذا الدليل الفرق بين خطأ المنصة ورفض شركة التأمين، ويعرض الرموز كلها بنصها الرسمي، ومعايير الترميز المعتمدة، وقائمة فحص تمنع كل مجموعة من الرفض قبل أن تُرفع المطالبة.',
      published: '2026-11-30',
      lastReviewed: '2026-11-30',
      publishedLabel: 'نُشر في',
      lastReviewedLabel: 'آخر مراجعة',
      author: 'فريق نيكسدان',
      authorLabel: 'إعداد',
      reviewer: null as GuidePage['article']['reviewer'],
      reviewerLabel: 'مراجعة طبية',
      takeawaysHeading: 'الخلاصة',
      takeaways: [
        { text: 'تتحقق نفيس من صحة الرسائل وترفض غير الصالح منها، لكنها لا تبتّ في المطالبات، فالقرار لشركة التأمين.' },
        { text: 'خطأ نفيس وخطأ شركة التأمين يعنيان أن المطالبة لم تُدرس. أما الرفض فقرار بعد الدراسة، ومعه رمز سبب.' },
        { text: 'تضم قائمة أسباب القرار الرسمية 71 رمزاً في خمس مجموعات: BE وCV وAD وSE وMN.', cite: S.ar.codes },
        { text: 'في دراسة شملت مستشفيين حكوميين في شرق المملكة، كان التوثيق سبب 47.3% من المطالبات المرفوضة.', cite: S.ar.cdiStudy },
        { text: 'أغلب الرموز يمكن فحصها قبل الرفع: الأهلية، والموافقة المسبقة، واتساق الترميز، واكتمال التوثيق، والمهل.' },
      ],
      tocLabel: 'محتويات الدليل',
    },
    sections: [
      {
        kind: 'prose',
        id: 'what-is-nphies',
        heading: 'ما هي منصة نفيس، وماذا تفعل بالمطالبة؟',
        answer:
          'نفيس (NPHIES) هي المنصة الوطنية لتبادل معلومات التأمين الصحي في المملكة. يصفها دليل التنفيذ بأنها بوابة مركزية لتبادل المعلومات وفق معايير موحدة، تتحقق من صحة الرسائل بين مقدمي الخدمة وشركات التأمين. وهي ترفض الرسائل غير الصالحة، لكنها لا تعالج المطالبات ولا تبتّ فيها.',
        blocks: [
          {
            type: 'p',
            text: 'تعمل المنصة بمعيار HL7 FHIR بإصداره 4.0.1، ولكل رسالة بنية محددة وحقول إلزامية، وتُرفض الرسالة غير الصالحة قبل أن تصل إلى شركة التأمين.',
            cite: [S.ar.intro],
          },
          {
            type: 'p',
            text: 'أما قبول المطالبة أو رفضها فقرار تتخذه شركة التأمين، ويعود إلى مقدم الخدمة عبر المنصة.',
            cite: [S.ar.intro, S.ar.usecases],
          },
        ],
      },
      {
        kind: 'prose',
        id: 'stages',
        heading: 'ما المراحل التي تمر بها المطالبة في نفيس؟',
        answer:
          'تمر المعاملة عادةً بالتحقق من الأهلية، ثم الموافقة المسبقة عند الحاجة، ثم رفع المطالبة، ثم تبادل المعلومات الإضافية إن طلبتها شركة التأمين، وأخيراً إشعار الدفع وتسويته. ولكل مرحلة رسالة معرّفة في دليل حالات الاستخدام في نفيس.',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              'التحقق من الأهلية: يتأكد مقدم الخدمة من أن تغطية المريض سارية حالياً.',
              'الموافقة المسبقة: يرسل مقدم الخدمة قائمة الخدمات التي ينوي تقديمها. ويمكن لشركة التأمين أن تمنح موافقة دون طلب، وتسمى Advanced Authorization.',
              'رفع المطالبة: قائمة الخدمات التي قُدّمت فعلاً، منفردة أو ضمن دفعة (Batch) لشركة تأمين واحدة.',
              'التواصل: طلب معلومات داعمة من شركة التأمين، أو إرسالها من مقدم الخدمة.',
              'الدفع: إشعار بالدفع، وتقرير تسوية يوزع المبلغ على المطالبات المسددة.',
            ],
            cite: [S.ar.usecases],
          },
          {
            type: 'p',
            text: 'وهناك رسائل مساندة: الاستعلام عن الحالة، والإلغاء، والاستطلاع (Polling) لجلب الرسائل التي لم تُسلَّم. والرد على الدفعة يعكس نتيجة التحقق فقط، أما نتيجة الدراسة فتصل لاحقاً من شركة التأمين.',
            cite: [S.ar.usecases],
          },
        ],
      },
      {
        kind: 'prose',
        id: 'error-vs-rejection',
        heading: 'ما الفرق بين خطأ نفيس، وخطأ شركة التأمين، ورفض المطالبة؟',
        answer:
          'خطأ نفيس يعني أن الرسالة لم تجتز قواعد التحقق في المنصة، فلم تصل إلى شركة التأمين. وخطأ شركة التأمين يعني أنها وصلت لكنها غير صالحة من حيث المضمون، فلم تُدرس. أما الرفض فقرار بعد دراسة كاملة، ويأتي مع رمز سبب رسمي.',
        blocks: [
          {
            type: 'table',
            columns: ['الحالة', 'المُرسِل', 'وصلت إلى شركة التأمين؟', 'دُرست؟', 'الإجراء'],
            rows: [
              ['خطأ من نفيس', 'منصة نفيس (قواعد التحقق)', 'لا', 'لا', 'ابحث عن رمز التحقق، وصحّح الرسالة، وأعد إرسالها'],
              ['خطأ من شركة التأمين', 'شركة التأمين', 'نعم', 'لا', 'رسالة غير صالحة من حيث المضمون، مثل خدمة أمومة لمريض ذكر. صحّحها وأرسل طلباً جديداً'],
              ['مرفوضة', 'شركة التأمين', 'نعم', 'نعم', 'رد كامل بنتيجة «مرفوضة» ورمز سبب. ليس خطأً، بل قرار يُعالج بالتصحيح أو الاعتراض'],
            ],
            caption: 'ملخص من إرشادات نفيس للأخطاء التي تصل مقدم الخدمة.',
            cite: [S.ar.errorGuideline],
          },
          {
            type: 'p',
            text: 'لأخطاء شركات التأمين نظام رموز خاص (Adjudication Error)، منها: 1670 «رمز الخدمة غير متسق مع جنس المريض»، و1672 «خدمات نُفذت خارج فترة سريان التغطية»، و1662 «رقم السن مفقود»، و1199 «عنصر مفقود: تاريخ ميلاد المريض».',
            cite: [S.ar.errors],
          },
        ],
      },
      {
        kind: 'visual-aid',
        visual: 'reason-code-table',
        id: 'codes',
        heading: 'ما هي رموز رفض المطالبات الرسمية في نفيس؟',
        intro:
          'تنشر نفيس 71 رمزاً رسمياً لأسباب القرار في خمس مجموعات. يعرضها الجدول كلها بنصها الرسمي، ويمكنك البحث فيه برمز أو بكلمة، أو تصفيته حسب المجموعة.',
        label: null,
        caption: 'أسماء المجموعات وصفية من إعدادنا. نصوص الرموز كما وردت في دليل نفيس، مع تصحيح إملائي طفيف في الرمز BE-1-4.',
        source: S.ar.codes,
        data: {
          groups: [
            { code: 'BE', name: 'الفوترة والعقود', count: count('BE'), prevention: 'مطابقة البنود للموافقة المسبقة وللعقد مع شركة التأمين، والتحقق من الحسابات قبل الرفع.' },
            { code: 'CV', name: 'التغطية والمنافع', count: count('CV'), prevention: 'التحقق من الأهلية والشبكة وحدود المنافع وقائمة الأدوية المعتمدة قبل تقديم الخدمة وقبل الرفع.' },
            { code: 'AD', name: 'اتساق البيانات والتواريخ والتجميع', count: count('AD'), prevention: 'فحص اتساق التشخيص مع الإجراء والتخصص والعمر والجنس، وصحة التواريخ، والرموز المجمعة، ومهلة الرفع.' },
            { code: 'SE', name: 'كفاية التوثيق', count: count('SE'), prevention: 'التأكد من تسجيل العلامات الحيوية والشكوى وتاريخ المرض والفحص والخطة والكمية في ملف الزيارة.' },
            { code: 'MN', name: 'الضرورة الطبية', count: count('MN'), prevention: 'التأكد من أن التشخيص الداعم موثق ومربوط بالخدمة، ويبقى الحكم السريري للطبيب.' },
          ],
          columns: { code: 'الرمز', text: 'السبب (النص الرسمي)', group: 'المجموعة' },
          rows: rows('ar'),
          searchLabel: 'ابحث في الرموز',
          searchPlaceholder: 'مثال: BE-1-4 أو الموافقة المسبقة',
          allGroups: 'كل المجموعات',
          noResults: 'لا يوجد رمز يطابق بحثك.',
          countLabel: 'الرموز المعروضة',
        },
      },
      {
        kind: 'prose',
        id: 'coding',
        heading: 'ما معايير الترميز المعتمدة للمطالبات في المملكة؟',
        answer:
          'يعتمد مجلس الضمان الصحي التصنيف الدولي للأمراض بنسخته الأسترالية ICD-10-AM، مع تصنيف الإجراءات ACHI ومعايير الترميز ACS، بالإصدار العاشر منذ 1 يناير 2020. وتُرمَّز الخدمات للفوترة بالنظام السعودي للفوترة SBS، المطبق بإصداره الثاني منذ 1 يونيو 2023.',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'ICD-10-AM لترميز التشخيصات، وACHI للإجراءات، وACS لقواعد الترميز، بالإصدار العاشر.',
              'SBS نظام الفوترة الذي اعتمده المجلس، وهو مبني على ACHI. يُستخدم إصداره الثاني مع ACS بإصدارها العاشر، وقد أضاف رموزاً إلزامية غير قابلة للفوترة.',
              'تُرمَّز الأدوية برموز GTIN المعتمدة من الهيئة العامة للغذاء والدواء، والأجهزة الطبية برموز GMDN.',
            ],
            cite: [S.ar.coding, S.ar.mohIcd],
          },
          {
            type: 'p',
            text: 'ويضم SBS بحسب دراسة محكّمة 7,947 رمزاً، منها 1,774 رمزاً أضيفت إلى ACHI بإصداره العاشر.',
            cite: [S.ar.sbsStudy],
          },
          {
            type: 'p',
            text: 'وعدد من رموز مجموعة AD يتعلق بالربط بين هذه المعايير: تشخيص لا يتسق مع الإجراء (AD-1-4)، أو مع تخصص الطبيب (AD-1-2)، أو مع عمر المريض وجنسه (AD-3-5 إلى AD-3-8)، أو بند كان يجب أن يُرمَّز برمز مجمّع (AD-3-2).',
            cite: [S.ar.codes],
          },
        ],
      },
      {
        kind: 'prose',
        id: 'prior-authorisation',
        heading: 'متى تُرفض المطالبة بسبب الموافقة المسبقة؟',
        answer:
          'تُرفض بالرمز BE-1-4 إذا كانت الخدمة تتطلب موافقة مسبقة ولم يُحصل عليها، وبالرمز BE-1-5 إذا اختلفت معلومات المطالبة عن الموافقة الصادرة، وبالرمز AD-2-6 إذا نُفذت الخدمة خارج مدة صلاحية الموافقة. ويمنعها فحص يطابق كل بند في المطالبة مع الموافقة الخاصة به قبل الرفع.',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'يرسل مقدم الخدمة طلب الموافقة بقائمة الخدمات المتوقعة قبل تقديمها.',
              'قد تمنح شركة التأمين موافقة دون طلب، وتسمى في دليل نفيس Advanced Authorization.',
              'في حالات الحوادث، يشترط الدليل تحديد نوع الحادث (حادث عمل WPA أو حادث مركبة MVA) في المطالبة والموافقة المسبقة حين يطابق التشخيص قوائم القيم المحددة.',
              'في مطالبات التنويم المؤسسية، وزن الدخول إلزامي للرضّع الذين تقل أعمارهم عن 365 يوماً.',
            ],
            cite: [S.ar.usecases],
          },
          {
            type: 'p',
            text: 'لم نذكر هنا مهلاً زمنية للرد على طلبات الموافقة، لأننا لم نجد لها مصدراً رسمياً حديثاً. راجع آخر تعاميم مجلس الضمان الصحي وعقودك مع شركات التأمين.',
          },
        ],
      },
      {
        kind: 'prose',
        id: 'eligibility',
        heading: 'كيف يمنع التحقق من الأهلية رفض المطالبة؟',
        answer:
          'يؤكد التحقق من الأهلية في نفيس أن تغطية المريض سارية حالياً قبل تقديم الخدمة. إجراؤه في الاستقبال، ثم مطابقته عند الرفع، يمنع رموزاً مثل CV-2-1 (المريض ليس عضواً مغطى)، وCV-1-1 (مقدم الخدمة خارج الشبكة)، وAD-2-3 (الخدمة قبل سريان التغطية).',
        blocks: [
          {
            type: 'p',
            text: 'للمواليد الجدد امتداد خاص في رسائل الأهلية. ومن أخطاء شركات التأمين المرتبطة بذلك الخطأ 1665 «تجاوز عمر المولود 30 يوماً».',
            cite: [S.ar.usecases, S.ar.errors],
          },
          {
            type: 'p',
            text: 'وتشمل حدود المنافع رموزاً مثل CV-1-8 (تجاوز الحد السنوي)، وCV-3-1 (بلوغ الحد الأقصى للمنفعة)، وCV-1-9 (استشارة داخل فترة متابعة مدتها 14 يوماً). والأجدى التحقق منها قبل تقديم الخدمة، لا عند الرفع فقط.',
            cite: [S.ar.codes],
          },
        ],
      },
      {
        kind: 'stat-with-source',
        id: 'evidence',
        heading: 'ماذا تقول الأبحاث عن أسباب الرفض في المملكة؟',
        intro:
          'لا توجد نسبة رسمية منشورة لرفض المطالبات على مستوى المملكة. وأوضح ما هو منشور دراسة محكّمة على 203 مطالبات مرفوضة في مستشفيين حكوميين في شرق المملكة، وهي عينة محدودة لا تمثل المملكة كلها.',
        stats: [
          {
            value: '47.3%',
            label: 'من المطالبات المرفوضة في الدراسة كان سببها التوثيق',
            source: S.ar.cdiStudy,
          },
          {
            value: '86.2%',
            label: 'نسبة الرفض بسبب التوثيق في المستشفى الذي لا يملك وحدة لتحسين التوثيق السريري',
            source: S.ar.cdiStudy,
          },
        ],
      },
      {
        kind: 'prose',
        id: 'checklist',
        heading: 'قائمة فحص قبل رفع المطالبة',
        answer:
          'افحص كل مطالبة وفق ثماني نقاط قبل رفعها، ولكل نقطة رموز الرفض التي تمنعها. ويمكن تطبيق القائمة يدوياً على عينة من المطالبات، أو آلياً على كل مطالبة قبل رفعها على نفيس.',
        blocks: [
          {
            type: 'table',
            columns: ['الفحص', 'رموز الرفض', 'السؤال الذي تطرحه'],
            rows: [
              ['الأهلية والشبكة', 'CV-2-1، CV-1-1، AD-2-3', 'هل التغطية سارية في تاريخ الخدمة، ومقدم الخدمة ضمن شبكة المستفيد؟'],
              ['حدود المنافع والتكرار', 'CV-1-8، CV-3-1 إلى CV-3-5، CV-1-9', 'هل تتجاوز الخدمة حداً سنوياً أو عدد مرات مسموحاً، أو تقع في فترة المتابعة؟'],
              ['الموافقة المسبقة', 'BE-1-4، BE-1-5، AD-2-6', 'هل لكل بند يحتاج موافقة رقم موافقة، وهل يطابقها ويقع في مدة صلاحيتها؟'],
              ['اتساق الترميز', 'AD-1-1 إلى AD-1-7، AD-3-5 إلى AD-3-8', 'هل التشخيص متسق مع الإجراء ونوع الزيارة وتخصص الطبيب وعمر المريض وجنسه؟'],
              ['التجميع والتكرار', 'AD-3-2، CV-4-9، AD-2-4', 'هل البند مشمول في خدمة أخرى، أو مكرر في التاريخ نفسه؟'],
              ['التوثيق', 'SE-1-1 إلى SE-1-10', 'هل سُجّلت العلامات الحيوية والشكوى وتاريخ المرض والفحص والخطة والكمية؟'],
              ['مهلة الرفع', 'AD-2-5', 'هل ما زالت المطالبة داخل مهلة الرفع المتفق عليها في العقد؟'],
              ['تسجيل الممارس وبيانات العضو', 'AD-1-8، AD-1-9', 'هل تسجيل الطبيب سارٍ، وهل تطابق بيانات المريض بيانات شركة التأمين؟'],
            ],
            cite: [S.ar.codes],
          },
          {
            type: 'callout',
            text: 'تريد تطبيق هذه القائمة على مطالباتك المرفوضة فعلاً؟ نصنّف لك عينة منها حسب رمز الرفض، مجاناً.',
            cta: { label: 'اطلب مراجعة مجانية لمطالباتك', to: 'contact', interest: 'claims-review' },
          },
        ],
      },
      {
        kind: 'prose',
        id: 'after-rejection',
        heading: 'ماذا تفعل بعد رفض المطالبة؟',
        answer:
          'بعد الرفض أو القبول الجزئي، يمكن لمقدم الخدمة أن يرسل معلومات داعمة عبر رسالة تواصل تشير إلى المطالبة، ويمكن لشركة التأمين أن تصدر رداً جديداً. أما مهلة الاعتراض وإعادة الرفع فتحددها العقود وتعاميم مجلس الضمان الصحي، ولم نجد مصدراً رسمياً يحدد مدة واحدة لكل الحالات.',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              'اقرأ رمز السبب، وحدد مجموعته.',
              'صحّح السبب نفسه لا المطالبة وحدها: إن كان توثيقاً ناقصاً فأكمل الملف، وإن كانت موافقة مفقودة فراجع إجراء طلب الموافقات.',
              'أرسل المعلومات الداعمة أو المطالبة المصححة ضمن المهلة المحددة في عقدك، وتجنب الرمز BE-1-8 (عدم اتباع إجراءات الاستئناف أو حدودها الزمنية).',
              'سجّل الرمز وسببه الجذري، لتعرف أين يتكرر الرفض ومن يحتاج إلى تدريب.',
            ],
            cite: [S.ar.usecases, S.ar.codes],
          },
        ],
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'أسئلة شائعة عن رفض المطالبات في نفيس',
        items: [
          {
            q: 'وش معنى رمز الرفض BE-1-4 في نفيس؟',
            a: 'BE-1-4 يعني أن الخدمة تتطلب موافقة مسبقة من شركة التأمين، ولم يُحصل عليها قبل تقديمها. يمنعه فحص يطابق كل بند في المطالبة بقائمة الخدمات التي تحتاج موافقة في عقدك، ويتأكد من وجود رقم موافقة سارٍ قبل الرفع، أو قبل تقديم الخدمة إن أمكن.',
          },
          {
            q: 'كم عدد رموز رفض المطالبات في نفيس؟',
            a: 'ينشر دليل تنفيذ نفيس 71 رمزاً رسمياً لأسباب القرار، في خمس مجموعات: 10 للفوترة والعقود (BE)، و26 للتغطية والمنافع (CV)، و23 لاتساق البيانات والتواريخ (AD)، و10 لكفاية التوثيق (SE)، و2 للضرورة الطبية (MN). ولأخطاء شركات التأمين نظام رموز منفصل. ويعرضها هذا الدليل كلها في جدول قابل للبحث.',
          },
          {
            q: 'هل نفيس هي اللي ترفض المطالبة؟',
            a: 'لا. تتحقق نفيس من صحة الرسالة وترفض غير الصالح منها قبل أن يصل إلى شركة التأمين، وهذا يُسمى خطأً لا رفضاً. أما رفض المطالبة فقرار تتخذه شركة التأمين بعد دراستها، ويعود إلى مقدم الخدمة عبر نفيس مع رمز سبب رسمي من قائمة الرموز الـ71.',
          },
          {
            q: 'هل يمكن إعادة رفع المطالبة المرفوضة؟',
            a: 'يمكن لمقدم الخدمة بعد الرفض أو القبول الجزئي أن يرسل معلومات داعمة عبر رسالة تواصل تشير إلى المطالبة، وقد تصدر شركة التأمين رداً جديداً. وتحدد العقود وتعاميم مجلس الضمان الصحي مهلة الاعتراض وإجراءاته، فراجعها قبل الإرسال لتجنب الرمز BE-1-8. وسجّل سبب الرفض لتمنع تكراره.',
          },
          {
            q: 'وش هو SBS في المطالبات الطبية؟',
            a: 'SBS هو النظام السعودي للفوترة الذي اعتمده مجلس الضمان الصحي لترميز الخدمات في المطالبات، وهو مبني على تصنيف الإجراءات ACHI. طُبّق إصداره الثاني منذ 1 يونيو 2023، ويُستخدم مع معايير الترميز ACS بإصدارها العاشر، وأضاف رموزاً إلزامية غير قابلة للفوترة.',
          },
          {
            q: 'كيف أقلل رفض المطالبات الطبية؟',
            a: 'ابدأ بتصنيف مطالباتك المرفوضة حسب رمز السبب لتعرف المجموعات الأكثر تكراراً عندك. ثم افحص كل مطالبة قبل الرفع على الأهلية والموافقة المسبقة واتساق الترميز واكتمال التوثيق والمهل، وعالج السبب الجذري مع الفريق المسؤول، مثل التوثيق مع الأطباء والموافقات مع الاستقبال.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'اعرف أي الرموز تتكرر في مطالباتك أنت',
        text: 'أرسل لنا عينة من مطالباتك المرفوضة مؤخراً، دون بيانات المرضى، ونعيدها مصنّفة حسب رمز الرفض مع الفحص الذي كان سيمنع كل واحدة.',
        primary: { label: 'اطلب مراجعة مجانية لمطالباتك', to: 'contact', interest: 'claims-review' },
        secondary: { label: 'تعرّف على فحص المطالبات', to: 'claims' },
      },
    ],
    sources: {
      heading: 'المصادر',
      items: [
        S.ar.intro,
        S.ar.usecases,
        S.ar.codes,
        S.ar.errors,
        S.ar.errorGuideline,
        S.ar.coding,
        S.ar.mohIcd,
        S.ar.sbsStudy,
        S.ar.cdiStudy,
      ],
    },
  },
  en: {
    meta: {
      title: 'NPHIES Claim Rejection Codes: All 71 Explained | NEXDAN',
      description:
        'Why NPHIES claims get rejected: the 71 official codes, NPHIES errors versus insurer rejections, Saudi coding standards and a checklist before submission.',
      ogTitle: 'Why NPHIES claims are rejected, and how to prevent it before submission',
    },
    breadcrumb: 'Why NPHIES claims are rejected',
    h1: 'Why NPHIES claims are rejected, and how to prevent rejections before submission',
    article: {
      lead:
        'A medical claim in NPHIES is rejected for one of 71 published, official reasons. This guide explains the difference between a platform error and an insurer rejection, lists every code in its official wording, sets out the coding standards in use, and gives a checklist that prevents each group of rejections before the claim is submitted.',
      published: '2026-11-30',
      lastReviewed: '2026-11-30',
      publishedLabel: 'Published',
      lastReviewedLabel: 'Last reviewed',
      author: 'The NEXDAN team',
      authorLabel: 'Written by',
      reviewer: null as GuidePage['article']['reviewer'],
      reviewerLabel: 'Medical review',
      takeawaysHeading: 'Key points',
      takeaways: [
        { text: 'NPHIES validates messages and rejects invalid ones, but it does not adjudicate claims. The insurer decides.' },
        { text: 'An NPHIES error or an insurer error means the claim was not assessed. A rejection is a decision after assessment, with a reason code.' },
        { text: 'There are 71 official adjudication reason codes in five groups: BE, CV, AD, SE and MN.', cite: S.en.codes },
        { text: 'In a study of two public hospitals in eastern Saudi Arabia, documentation caused 47.3% of rejected claims.', cite: S.en.cdiStudy },
        { text: 'Most codes can be checked before submission: eligibility, prior authorisation, coding consistency, documentation and deadlines.' },
      ],
      tocLabel: 'In this guide',
    },
    sections: [
      {
        kind: 'prose',
        id: 'what-is-nphies',
        heading: 'What is NPHIES, and what does it do with a claim?',
        answer:
          'NPHIES is Saudi Arabia’s national platform for exchanging health insurance information. Its implementation guide describes it as a centralised, standards-based information exchange gateway that validates messages between healthcare providers and insurers. It rejects invalid submissions, but it does not process or adjudicate claims.',
        blocks: [
          {
            type: 'p',
            text: 'The platform is built on HL7 FHIR 4.0.1. Every message has a defined structure and mandatory fields, and an invalid message is rejected before it reaches the insurer.',
            cite: [S.en.intro],
          },
          {
            type: 'p',
            text: 'Accepting or rejecting the claim is the insurer’s decision, and it returns to the provider through the platform.',
            cite: [S.en.intro, S.en.usecases],
          },
        ],
      },
      {
        kind: 'prose',
        id: 'stages',
        heading: 'What stages does a claim go through in NPHIES?',
        answer:
          'A transaction usually goes through an eligibility check, then prior authorisation where needed, then claim submission, then an exchange of supporting information if the insurer asks for it, and finally payment notification and reconciliation. Each stage has a defined message in the NPHIES use cases guide.',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              'Eligibility: the provider checks that the patient’s coverage is currently active.',
              'Prior authorisation: the provider sends the list of services it intends to perform. The insurer can also authorise without a request, called Advanced Authorization.',
              'Claim submission: the list of services actually performed, on its own or in a batch for a single insurer.',
              'Communication: the insurer requests supporting information, or the provider submits it.',
              'Payment: a payment notice, and a reconciliation report that allocates the payment to the settled claims.',
            ],
            cite: [S.en.usecases],
          },
          {
            type: 'p',
            text: 'There are also supporting messages: status check, cancellation, and polling to retrieve undelivered messages. A response to a batch reflects validation only; the adjudicated response comes later from the insurer.',
            cite: [S.en.usecases],
          },
        ],
      },
      {
        kind: 'prose',
        id: 'error-vs-rejection',
        heading: 'What is the difference between an NPHIES error, an insurer error and a rejection?',
        answer:
          'An NPHIES error means the message failed the platform’s validation rules and never reached the insurer. An insurer error means it arrived but was not valid in business terms, so it was not assessed. A rejection is a decision after full assessment, and it comes with an official reason code.',
        blocks: [
          {
            type: 'table',
            columns: ['Case', 'Sent by', 'Reached the insurer?', 'Assessed?', 'What to do'],
            rows: [
              ['NPHIES error', 'NPHIES (validation rules)', 'No', 'No', 'Look up the validation code, correct the message and send it again'],
              ['Insurer error', 'Insurer', 'Yes', 'No', 'A message that is invalid in business terms, such as a maternity service for a male patient. Correct it and send a new request'],
              ['Rejected', 'Insurer', 'Yes', 'Yes', 'A complete response with the outcome “rejected” and a reason code. Not an error but a decision, handled by correction or appeal'],
            ],
            caption: 'Summarised from the NPHIES guideline on errors received by providers.',
            cite: [S.en.errorGuideline],
          },
          {
            type: 'p',
            text: 'Insurer errors have their own code system (Adjudication Error), for example: 1670 “Service code is inconsistent with the patient’s gender”, 1672 “Services performed outside the coverage effective period”, 1662 “Tooth number is missing” and 1199 “Missing element: [patient.birthDate] within the message”.',
            cite: [S.en.errors],
          },
        ],
      },
      {
        kind: 'visual-aid',
        visual: 'reason-code-table',
        id: 'codes',
        heading: 'What are the official NPHIES claim rejection codes?',
        intro:
          'NPHIES publishes 71 official adjudication reason codes in five groups. The table lists them all in their official wording; search it by code or keyword, or filter it by group.',
        label: null,
        caption: 'Group names are our descriptive labels. Code wording is as published in the NPHIES guide.',
        source: S.en.codes,
        data: {
          groups: [
            { code: 'BE', name: 'Billing and contracts', count: count('BE'), prevention: 'Match each item to its prior authorisation and to the insurer contract, and check the calculations before submission.' },
            { code: 'CV', name: 'Coverage and benefits', count: count('CV'), prevention: 'Check eligibility, network, benefit limits and the formulary before the service and before submission.' },
            { code: 'AD', name: 'Data consistency, dates and bundling', count: count('AD'), prevention: 'Check that the diagnosis fits the procedure, specialty, age and gender, that dates are valid, that bundled codes are used, and that the submission window is open.' },
            { code: 'SE', name: 'Documentation adequacy', count: count('SE'), prevention: 'Make sure vital signs, complaint, history, examination, plan and quantity are recorded in the visit file.' },
            { code: 'MN', name: 'Medical necessity', count: count('MN'), prevention: 'Make sure the supporting diagnosis is documented and linked to the service. Clinical judgement stays with the doctor.' },
          ],
          columns: { code: 'Code', text: 'Reason (official wording)', group: 'Group' },
          rows: rows('en'),
          searchLabel: 'Search the codes',
          searchPlaceholder: 'e.g. BE-1-4 or preauthorization',
          allGroups: 'All groups',
          noResults: 'No code matches your search.',
          countLabel: 'Codes shown',
        },
      },
      {
        kind: 'prose',
        id: 'coding',
        heading: 'Which coding standards apply to claims in Saudi Arabia?',
        answer:
          'The Council of Health Insurance uses the Australian modification of the International Classification of Diseases, ICD-10-AM, with the ACHI procedure classification and the ACS coding standards, 10th edition, since 1 January 2020. Services are coded for billing with the Saudi Billing System (SBS), version 2 of which has applied since 1 June 2023.',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'ICD-10-AM for diagnoses, ACHI for procedures and ACS for coding rules, all 10th edition.',
              'SBS is the billing code set adopted by the Council and built on ACHI. Version 2 is used with ACS 10th edition and added mandatory non-billable codes.',
              'Medicines are coded with Saudi FDA GTIN codes, and medical devices with GMDN codes.',
            ],
            cite: [S.en.coding, S.en.mohIcd],
          },
          {
            type: 'p',
            text: 'According to a peer-reviewed study, SBS contains 7,947 codes, including 1,774 added to ACHI 10th edition.',
            cite: [S.en.sbsStudy],
          },
          {
            type: 'p',
            text: 'Several AD-group codes concern the links between these standards: a diagnosis inconsistent with the procedure (AD-1-4), with the clinician specialty (AD-1-2) or with the patient’s age and gender (AD-3-5 to AD-3-8), or an item that should have used a bundled code (AD-3-2).',
            cite: [S.en.codes],
          },
        ],
      },
      {
        kind: 'prose',
        id: 'prior-authorisation',
        heading: 'When is a claim rejected for prior authorisation?',
        answer:
          'A claim is rejected with BE-1-4 when the service required prior authorisation that was not obtained, with BE-1-5 when the claim differs from what was authorised, and with AD-2-6 when the service was performed outside the authorisation’s validity dates. A check that matches each claim item to its authorisation before submission prevents all three.',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'The provider sends the authorisation request with the list of expected services before performing them.',
              'The insurer may authorise without a request; the NPHIES guide calls this Advanced Authorization.',
              'For accidents, the guide requires the accident type (work-related WPA or motor vehicle MVA) on claims and prior authorisations when the diagnosis matches the listed value sets.',
              'On institutional inpatient claims, admission weight is mandatory for infants under 365 days old.',
            ],
            cite: [S.en.usecases],
          },
          {
            type: 'p',
            text: 'We do not quote response times for authorisation requests here, because we found no current official source for them. Check the latest Council of Health Insurance circulars and your insurer contracts.',
          },
        ],
      },
      {
        kind: 'prose',
        id: 'eligibility',
        heading: 'How does an eligibility check prevent rejections?',
        answer:
          'An eligibility check in NPHIES confirms that the patient’s coverage is currently active before the service. Running it at reception, then matching it again at submission, prevents codes such as CV-2-1 (patient is not a covered member), CV-1-1 (provider out of network) and AD-2-3 (service before the coverage start date).',
        blocks: [
          {
            type: 'p',
            text: 'Newborns have a dedicated extension in eligibility messages. A related insurer error is 1665 “New born exceeds 30 days of age”.',
            cite: [S.en.usecases, S.en.errors],
          },
          {
            type: 'p',
            text: 'Benefit limits include codes such as CV-1-8 (annual limit exceeded), CV-3-1 (benefit maximum reached) and CV-1-9 (consultation within the 14-day follow-up period). They are worth checking before the service, not only at submission.',
            cite: [S.en.codes],
          },
        ],
      },
      {
        kind: 'stat-with-source',
        id: 'evidence',
        heading: 'What does research say about why claims are rejected in Saudi Arabia?',
        intro:
          'There is no official, published claim rejection rate for the Kingdom. The clearest published evidence is a peer-reviewed study of 203 rejected claims at two public hospitals in eastern Saudi Arabia, a limited sample that does not represent the whole Kingdom.',
        stats: [
          {
            value: '47.3%',
            label: 'of rejected claims in the study were documentation-related',
            source: S.en.cdiStudy,
          },
          {
            value: '86.2%',
            label: 'documentation-related share at the hospital without a clinical documentation improvement unit',
            source: S.en.cdiStudy,
          },
        ],
      },
      {
        kind: 'prose',
        id: 'checklist',
        heading: 'A checklist before submitting a claim',
        answer:
          'Check every claim against eight points before submission; each point targets specific rejection codes. You can run the checklist by hand on a sample of claims, or automatically on every claim before it is sent to NPHIES.',
        blocks: [
          {
            type: 'table',
            columns: ['Check', 'Rejection codes', 'The question it asks'],
            rows: [
              ['Eligibility and network', 'CV-2-1, CV-1-1, AD-2-3', 'Is coverage active on the service date, and is the provider in the beneficiary’s network?'],
              ['Benefit limits and frequency', 'CV-1-8, CV-3-1 to CV-3-5, CV-1-9', 'Does the service exceed an annual limit or allowed count, or fall in the follow-up period?'],
              ['Prior authorisation', 'BE-1-4, BE-1-5, AD-2-6', 'Does every item that needs authorisation have one, does it match, and is it within its validity dates?'],
              ['Coding consistency', 'AD-1-1 to AD-1-7, AD-3-5 to AD-3-8', 'Is the diagnosis consistent with the procedure, encounter type, clinician specialty, and the patient’s age and gender?'],
              ['Bundling and duplicates', 'AD-3-2, CV-4-9, AD-2-4', 'Is the item included within another service, or repeated on the same date?'],
              ['Documentation', 'SE-1-1 to SE-1-10', 'Are vital signs, complaint, history, examination, plan and quantity recorded?'],
              ['Submission window', 'AD-2-5', 'Is the claim still within the submission window agreed in the contract?'],
              ['Clinician registration and member data', 'AD-1-8, AD-1-9', 'Is the clinician’s registration valid, and does the patient’s data match the insurer’s?'],
            ],
            cite: [S.en.codes],
          },
          {
            type: 'callout',
            text: 'Want to run this checklist on claims that were actually rejected? We sort a sample of yours by rejection code, free.',
            cta: { label: 'Request a free claims review', to: 'contact', interest: 'claims-review' },
          },
        ],
      },
      {
        kind: 'prose',
        id: 'after-rejection',
        heading: 'What should you do after a claim is rejected?',
        answer:
          'After a rejection or partial approval, the provider can send supporting information in a communication message that references the claim, and the insurer can issue a new response. Appeal and resubmission windows are set by contracts and Council of Health Insurance circulars; we found no official source that sets one period for every case.',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              'Read the reason code and identify its group.',
              'Fix the cause, not only the claim: if documentation was missing, complete the file; if authorisation was missing, review how authorisations are requested.',
              'Send the supporting information or corrected claim within the window in your contract, and avoid code BE-1-8 (appeal procedures not followed or time limits not met).',
              'Log the code and its root cause so you can see where rejections repeat and who needs training.',
            ],
            cite: [S.en.usecases, S.en.codes],
          },
        ],
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'Common questions about NPHIES claim rejections',
        items: [
          {
            q: 'What does rejection code BE-1-4 mean in NPHIES?',
            a: 'BE-1-4 means the service required prior authorisation from the insurer and it was not obtained before the service was performed. A check that matches every claim item against the services needing authorisation in your contract, and confirms a valid authorisation number before submission, or before the service where possible, prevents it.',
          },
          {
            q: 'How many claim rejection codes does NPHIES have?',
            a: 'The NPHIES implementation guide publishes 71 official adjudication reason codes in five groups: 10 for billing and contracts (BE), 26 for coverage and benefits (CV), 23 for data consistency and dates (AD), 10 for documentation adequacy (SE) and 2 for medical necessity (MN). Insurer errors use a separate code system. This guide lists them all in a searchable table.',
          },
          {
            q: 'Does NPHIES itself reject claims?',
            a: 'No. NPHIES validates each message and rejects invalid ones before they reach the insurer; that is called an error, not a rejection. Rejecting a claim is the insurer’s decision after assessing it, and it comes back to the provider through NPHIES with an official reason code from the list of 71.',
          },
          {
            q: 'Can a rejected claim be resubmitted?',
            a: 'After a rejection or partial approval, the provider can send supporting information in a communication message that references the claim, and the insurer may issue a new response. Contracts and Council of Health Insurance circulars set the appeal window and procedure, so check them before sending to avoid code BE-1-8. Log the reason so it does not repeat.',
          },
          {
            q: 'What is SBS in medical claims?',
            a: 'SBS is the Saudi Billing System adopted by the Council of Health Insurance for coding services on claims, built on the ACHI procedure classification. Version 2 has applied since 1 June 2023, is used with the ACS coding standards 10th edition, and added mandatory non-billable codes.',
          },
          {
            q: 'How can a provider reduce medical claim rejections?',
            a: 'Start by sorting your rejected claims by reason code to see which groups repeat most. Then check every claim before submission for eligibility, prior authorisation, coding consistency, documentation and deadlines, and fix root causes with the team responsible, such as documentation with doctors and authorisations with reception.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'Find out which codes repeat in your own claims',
        text: 'Send us a sample of your recently rejected claims without patient data, and we return them sorted by rejection code with the check that would have prevented each one.',
        primary: { label: 'Request a free claims review', to: 'contact', interest: 'claims-review' },
        secondary: { label: 'See the claims check', to: 'claims' },
      },
    ],
    sources: {
      heading: 'Sources',
      items: [
        S.en.intro,
        S.en.usecases,
        S.en.codes,
        S.en.errors,
        S.en.errorGuideline,
        S.en.coding,
        S.en.mohIcd,
        S.en.sbsStudy,
        S.en.cdiStudy,
      ],
    },
  },
} satisfies Bilingual<GuidePage>;

/** Exposed for tests and for the builder (e.g. to render counts). */
export const reasonCodeCount = CODES.length;
