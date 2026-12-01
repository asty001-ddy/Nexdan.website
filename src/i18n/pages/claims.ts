// /claims/ — flagship. Pre-submission claims check ("نيكسدان للمطالبات" / "NEXDAN Claims", proposed name).
// Signature visual: the claims audit screen. Richest page: problem, sourced stats, audit screen,
// mechanism, code-mapping table, claim journey, calculator, offer stack, risk reversal, FAQ.
import type {
  Bilingual, PageShell, HeroSection, ProblemSection, StatSection, ClaimsAuditVisual, MechanismSection,
  ComparisonSection, ClaimJourneyVisual, RoiCalculatorVisual, OfferStackSection, RiskReversalSection,
  FaqSection, CtaBandSection, Source,
} from '../types';
import { terms } from '../site.ts';

export interface ClaimsPage extends PageShell {
  productName: string;
  sections: [
    HeroSection,
    ProblemSection,
    StatSection,
    ClaimsAuditVisual,
    MechanismSection,
    ComparisonSection,
    ClaimJourneyVisual,
    RoiCalculatorVisual,
    OfferStackSection,
    RiskReversalSection,
    FaqSection,
    CtaBandSection,
  ];
}

const NPHIES_CODES_URL = 'https://portal.nphies.sa/ig/CodeSystem-adjudication-reason.html';
const NPHIES_USECASES_URL = 'https://portal.nphies.sa/ig/usecases.html';
const STUDY_URL =
  'https://www.dovepress.com/optimizing-health-insurance-claims-processing-the-role-of-clinical-doc-peer-reviewed-fulltext-article-RMHP';

const src = {
  codesAr: { label: 'دليل تنفيذ نفيس: رموز أسباب القرار (Adjudication Reason)', url: NPHIES_CODES_URL } as Source,
  codesEn: { label: 'NPHIES Implementation Guide: Adjudication Reason code system', url: NPHIES_CODES_URL } as Source,
  studyAr: { label: 'العمران وآخرون، مجلة Risk Management and Healthcare Policy، أبريل 2026', url: STUDY_URL } as Source,
  studyEn: { label: 'Alumran et al., Risk Management and Healthcare Policy, April 2026', url: STUDY_URL } as Source,
  usecasesAr: { label: 'دليل تنفيذ نفيس: حالات الاستخدام', url: NPHIES_USECASES_URL } as Source,
  usecasesEn: { label: 'NPHIES Implementation Guide: use cases', url: NPHIES_USECASES_URL } as Source,
};

export const page = {
  ar: {
    meta: {
      title: 'تقليل رفض المطالبات الطبية قبل الرفع على نفيس | نيكسدان',
      description:
        'منصة سعودية تفحص كل مطالبة تأمين طبي وفق قواعد نفيس قبل رفعها: الأهلية والموافقة المسبقة والترميز والتوثيق. اطلب مراجعة مجانية لمطالباتك المرفوضة.',
      ogTitle: 'افحص كل مطالبة وفق قواعد نفيس قبل أن تصل إلى شركة التأمين',
    },
    breadcrumb: 'فحص المطالبات',
    h1: 'قلّل رفض المطالبات الطبية بفحص كل مطالبة قبل رفعها على نفيس',
    productName: 'نيكسدان للمطالبات',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'تراجع «نيكسدان للمطالبات» كل مطالبة قبل رفعها: أهلية المستفيد، والموافقة المسبقة، واتساق الترميز، واكتمال التوثيق. وتظهر كل ملاحظة مع رمز الرفض المتوقع في منصة نفيس (NPHIES)، وما يلزم لتصحيحها.',
        primary: { label: 'اطلب مراجعة مجانية لمطالباتك', to: 'contact', interest: 'claims-review' },
        secondary: { label: 'اقرأ دليل أسباب رفض المطالبات', to: 'guideRejections' },
        note: 'المراجعة الأولى مجانية، وتبدأ من ملف تصدير دون أي ربط تقني مع نظامكم.',
      },
      {
        kind: 'problem',
        id: 'problem',
        heading: 'المطالبة المرفوضة دخلٌ تحقق ولم يُحصَّل',
        body: [
          'قدّمت العيادة الخدمة، ودفعت الرواتب، واستهلكت المواد. ثم تعود المطالبة برمز رفض، فيعيد فريق المطالبات العمل عليها، وينتظر الدخل دورة أخرى.',
          'أغلب أسباب الرفض معلنة مسبقاً في دليل نفيس: موافقة مسبقة لم يُحصل عليها، وتشخيص لا يتسق مع الإجراء، وعلامات حيوية لم تُسجَّل، ومهلة رفع انتهت. وكلها يمكن اكتشافها في المطالبة قبل رفعها، إذا فُحصت وفق القواعد نفسها.',
        ],
      },
      {
        kind: 'stat-with-source',
        id: 'evidence',
        heading: 'ما تقوله المصادر المنشورة',
        intro:
          'لا توجد نسبة رسمية منشورة لرفض المطالبات على مستوى المملكة، لذلك لا نذكر رقماً عاماً. وهذا ما يمكن الاستناد إليه:',
        stats: [
          {
            value: '71',
            label: 'رمزاً رسمياً لأسباب الرفض في نفيس، في خمس مجموعات',
            context: 'لكل رفض رمز معلن، وهذا ما يجعل اكتشافه قبل الرفع ممكناً.',
            source: src.codesAr,
          },
          {
            value: '47.3%',
            label: 'من المطالبات المرفوضة كان سببها التوثيق، في دراسة شملت مستشفيين حكوميين في شرق المملكة',
            context: 'وبلغت النسبة 86.2% في المستشفى الذي لا يملك وحدة لتحسين التوثيق السريري.',
            source: src.studyAr,
          },
        ],
      },
      {
        kind: 'visual-aid',
        visual: 'claims-audit-screen',
        id: 'audit',
        heading: 'هكذا تبدو المطالبة قبل أن تُرفع',
        intro:
          'مطالبة عيادة خارجية فيها أربعة بنود. ثلاث ملاحظات كانت ستنتهي برفض، ومع كل ملاحظة رمزها في نفيس وما يلزم لتصحيحها.',
        label: 'مثال توضيحي',
        caption: 'شاشة توضيحية ببيانات افتراضية. الرموز وصياغتها من قائمة نفيس الرسمية.',
        source: src.codesAr,
        data: {
          screenTitle: 'فحص ما قبل الرفع',
          claimId: 'CLM-2026-04817',
          status: '3 ملاحظات قبل الرفع',
          header: [
            { label: 'نوع الزيارة', value: 'عيادة خارجية، عظام' },
            { label: 'المستفيد', value: 'ذكر، 34 سنة (البيانات مُخفاة)' },
            { label: 'شركة التأمين', value: 'شركة تأمين (مثال)' },
            { label: 'تاريخ الخدمة', value: '2026-11-18' },
            { label: 'الأهلية', value: 'التغطية سارية' },
          ],
          diagnosesLabel: 'التشخيصات المسجلة',
          diagnoses: [
            { code: 'M25.56', text: 'ألم في مفصل الساق (الركبة)' },
            { code: 'J02.9', text: 'التهاب البلعوم الحاد، غير محدد' },
          ],
          columns: { item: 'البند', dx: 'التشخيص المرتبط', amount: 'المبلغ', result: 'نتيجة الفحص' },
          lines: [
            { item: 'استشارة أخصائي عظام', dx: 'M25.56', amount: '300 ريال', ok: true, okText: 'سليم' },
            { item: 'أشعة سينية للركبة', dx: 'M25.56', amount: '180 ريال', ok: true, okText: 'سليم' },
            {
              item: 'رنين مغناطيسي للركبة',
              dx: 'M25.56',
              amount: '1,450 ريال',
              ok: false,
              flag: {
                code: 'BE-1-4',
                title: 'الخدمة تتطلب الموافقة المسبقة ولم يتم الحصول عليها',
                fix: 'لا يوجد رقم موافقة مسبقة لهذا البند. اطلب الموافقة من شركة التأمين قبل الرفع، أو أجّل البند حتى تصل.',
              },
            },
            {
              item: 'حقن مفصل الركبة',
              dx: 'J02.9',
              amount: '420 ريال',
              ok: false,
              flag: {
                code: 'AD-1-4',
                title: 'التشخيص غير متسق مع الخدمة/الإجراء',
                fix: 'البند مربوط بتشخيص التهاب البلعوم. راجع الربط مع الطبيب المعالج، فملف الزيارة يتضمن تشخيصاً للركبة (M25.56).',
              },
            },
          ],
          claimFlagsLabel: 'ملاحظات على مستوى المطالبة',
          claimFlags: [
            {
              code: 'SE-1-1',
              title: 'العلامات الحيوية غير كافية أو مفقودة',
              fix: 'لم تُسجَّل العلامات الحيوية في ملف الزيارة. أضفها من السجل الطبي قبل الرفع.',
            },
          ],
          summary: [
            { label: 'إجمالي المطالبة', value: '2,350 ريال' },
            { label: 'مبالغ معرّضة للرفض', value: '1,870 ريال' },
            { label: 'بنود سليمة', value: '2 من 4' },
          ],
          action: 'أعد الفحص بعد التصحيح',
        },
      },
      {
        kind: 'mechanism',
        id: 'how-it-works',
        heading: 'كيف يعمل الفحص',
        steps: [
          {
            title: 'تصل المطالبة من نظامكم',
            text: 'نبدأ بملف تصدير من نظام المعلومات الصحية (HIS) لديكم، ثم نربط المنصة به مباشرة حين تكونون جاهزين. يواصل فريقكم العمل على نظامه الحالي.',
          },
          {
            title: 'تُفحص وفق أربع مجموعات من القواعد',
            text: 'الأهلية والتغطية، والموافقة المسبقة، واتساق الترميز مع العمر والجنس ونوع الزيارة، واكتمال التوثيق. القواعد مبنية على رموز نفيس الرسمية ومعايير الترميز المعتمدة في المملكة.',
          },
          {
            title: 'تظهر كل ملاحظة مع رمزها وطريقة تصحيحها',
            text: 'لا يحتاج فريقكم إلى حفظ 71 رمزاً. تعرض المنصة الرمز الذي كانت المطالبة ستُرفض به، والبيان الناقص، ومن يتولى تصحيحه.',
          },
          {
            title: 'يصحح فريقكم ويرفع',
            text: 'القرار لموظفيكم في ما يُرفع ومتى. وصُممت المنصة لتحفظ سجلاً لكل فحص وكل تصحيح، فتعرفون لاحقاً أين تتكرر الأخطاء.',
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'checks',
        heading: 'الفحص الذي يقابل كل مجموعة من رموز الرفض',
        intro: 'كل فحص في المنصة يستهدف رموزاً بعينها من قائمة نفيس. هذه أبرزها:',
        columns: ['الفحص قبل الرفع', 'رموز الرفض التي يستهدفها', 'ما يظهر لفريقكم'],
        rows: [
          ['الأهلية والشبكة والتغطية', 'CV-2-1، CV-1-1، CV-1-3، CV-1-4', 'تغطية غير سارية، أو مقدم خدمة خارج شبكة المستفيد، أو تشخيص أو خدمة غير مغطاة'],
          ['حدود المنافع وتكرار الخدمة', 'CV-1-8، CV-3-1، CV-3-2، CV-1-9', 'تجاوز الحد السنوي، أو تكرار الخدمة، أو استشارة داخل فترة المتابعة البالغة 14 يوماً'],
          ['الموافقة المسبقة', 'BE-1-4، BE-1-5، AD-2-6', 'بند يحتاج موافقة لم يُحصل عليها، أو لا يطابق الموافقة الصادرة، أو نُفّذ خارج مدة صلاحيتها'],
          ['اتساق الترميز', 'AD-1-4، AD-1-2، AD-3-5 إلى AD-3-8', 'تشخيص لا يتسق مع الإجراء، أو مع تخصص الطبيب، أو مع عمر المريض وجنسه'],
          ['التجميع والتكرار', 'AD-3-2، CV-4-9، AD-2-4', 'بند مشمول في خدمة أخرى، أو رمز خدمة مكرر في التاريخ نفسه'],
          ['اكتمال التوثيق', 'SE-1-1 إلى SE-1-9', 'علامات حيوية أو شكوى رئيسية أو فحص سريري أو خطة علاج غير مسجلة'],
          ['المهل وتسجيل الممارسين', 'AD-2-5، AD-1-8', 'مطالبة تقترب من نهاية مهلة الرفع، أو تسجيل ممارس غير سارٍ'],
        ],
        caption: 'تُضبط قائمة الفحوص لكل منشأة حسب عقودها مع شركات التأمين.',
        source: src.codesAr,
      },
      {
        kind: 'visual-aid',
        visual: 'claim-journey',
        id: 'journey',
        heading: 'أين يقع الفحص في رحلة المطالبة',
        intro:
          'تمر المطالبة بمراحل محددة في نفيس. ويجري الفحص قبل الرفع مباشرة، ما دام تصحيح المطالبة ممكناً قبل أن تُحتسب رفضاً.',
        label: null,
        caption: 'المراحل كما وردت في دليل حالات الاستخدام في نفيس. رمز الرفض في المسار الفرعي مثال.',
        source: src.usecasesAr,
        data: {
          stages: [
            { name: 'التحقق من الأهلية', actor: 'مقدم الخدمة وشركة التأمين', text: 'التأكد من أن تغطية المستفيد سارية قبل تقديم الخدمة.' },
            { name: 'الموافقة المسبقة', actor: 'مقدم الخدمة وشركة التأمين', text: 'طلب الموافقة على الخدمات التي تحتاجها قبل تنفيذها.' },
            { name: 'الزيارة والتوثيق', actor: 'الطبيب وفريق العيادة', text: 'تقديم الخدمة وتسجيل التشخيص والإجراءات والعلامات الحيوية.' },
            { name: 'فحص ما قبل الرفع', actor: 'نيكسدان وفريق المطالبات', text: 'فحص المطالبة وفق القواعد وتصحيح الملاحظات قبل رفعها.', nexdan: true },
            { name: 'الرفع على نفيس', actor: 'منصة نفيس', text: 'تتحقق نفيس من صحة الرسالة وترفض غير الصالح منها، ولا تبتّ في المطالبة نفسها.' },
            {
              name: 'قرار شركة التأمين',
              actor: 'شركة التأمين',
              text: 'قبول كامل أو جزئي، أو رفض مع رمز السبب.',
              branch: { label: 'مرفوضة', code: 'BE-1-4', text: 'الخدمة تتطلب الموافقة المسبقة ولم يتم الحصول عليها' },
            },
            { name: 'التسوية والدفع', actor: 'شركة التأمين ومقدم الخدمة', text: 'إشعار الدفع وتوزيعه على المطالبات المسددة.' },
          ],
        },
      },
      {
        kind: 'visual-aid',
        visual: 'roi-calculator',
        id: 'calculator',
        heading: 'احسب قيمة المطالبات المرفوضة لديكم',
        intro: 'أدخل أرقام منشأتك. القيم الظاهرة أمثلة للتجربة، وليست متوسطات للسوق.',
        label: 'مثال توضيحي',
        data: {
          inputsHeading: 'أرقام منشأتك',
          outputsHeading: 'النتيجة',
          inputs: [
            { id: 'claimsPerMonth', label: 'عدد المطالبات شهرياً', unit: 'مطالبة', default: 1500, min: 50, max: 200000, step: 50 },
            { id: 'avgClaim', label: 'متوسط قيمة المطالبة', unit: 'ريال', default: 400, min: 50, max: 50000, step: 10 },
            { id: 'rejectionRate', label: 'نسبة المطالبات المرفوضة', unit: '%', default: 10, min: 0, max: 60, step: 0.5 },
            { id: 'recoveredShare', label: 'نسبة ما يُسترد بعد إعادة الرفع', unit: '%', default: 40, min: 0, max: 100, step: 5 },
          ],
          outputs: [
            { id: 'reworkClaims', label: 'مطالبات تعود إلى فريقكم شهرياً', unit: 'مطالبة', formula: 'claimsPerMonth * rejectionRate / 100' },
            { id: 'rejectedValue', label: 'قيمة المطالبات المرفوضة شهرياً', unit: 'ريال', formula: 'claimsPerMonth * avgClaim * rejectionRate / 100' },
            { id: 'lostMonth', label: 'قيمة لا تُسترد شهرياً', unit: 'ريال', formula: 'claimsPerMonth * avgClaim * rejectionRate / 100 * (1 - recoveredShare / 100)' },
            { id: 'lostYear', label: 'قيمة لا تُسترد سنوياً', unit: 'ريال', formula: 'claimsPerMonth * avgClaim * rejectionRate / 100 * (1 - recoveredShare / 100) * 12' },
          ],
          exampleNote: 'القيم الافتراضية أمثلة. استبدلها بأرقام منشأتك.',
          disclaimer:
            'تحسب الحاسبة النتيجة من الأرقام التي تدخلها فقط، ولا تتوقع أثر استخدام المنصة. ولا نعد بنسبة انخفاض محددة في الرفض.',
          rangeHint: 'أدخل رقماً بين {min} و{max}.',
          next: {
            lead: 'بحسب أرقامك، يعود إلى فريقك نحو {n} من المطالبات المرفوضة كل شهر. أرسل لنا عينة منها، ونبيّن لك أيّها كان يمكن اكتشافه قبل الرفع، وبأي فحص.',
            countFrom: 'reworkClaims',
            cta: { label: 'اطلب مراجعة مجانية لمطالباتك', to: 'contact', interest: 'claims-review' },
            note: `مراجعة مجانية لعينة حتى ${terms.reviewSampleMax} مطالبة، دون أي التزام بعدها.`,
          },
        },
      },
      {
        kind: 'offer-stack',
        id: 'offer',
        heading: 'ما تحصلون عليه',
        intro: 'نبدأ نحن بالعمل على بياناتكم، ثم تتولى المنصة الفحص اليومي.',
        items: [
          {
            title: 'خريطة الرفض لديكم',
            text: 'نصنّف عينة من مطالباتكم المرفوضة مؤخراً حسب رمز الرفض في نفيس، ونبيّن الفحص الذي كان سيمنع كل واحدة.',
            deliveredBy: 'ننفذها نحن، مجاناً',
          },
          {
            title: 'فحص كل مطالبة قبل الرفع',
            text: 'الأهلية والموافقة المسبقة واتساق الترميز واكتمال التوثيق، لكل مطالبة قبل رفعها.',
            deliveredBy: 'المنصة',
          },
          {
            title: 'متابعة مهل الرفع',
            text: 'قائمة بالمطالبات القريبة من نهاية مهلة الرفع، حتى لا تُرفض بالرمز AD-2-5.',
            deliveredBy: 'المنصة',
          },
          {
            title: 'تقرير شهري حسب مجموعات الرفض',
            text: 'أي الرموز تتكرر، وفي أي قسم أو عند أي طبيب، وما تغيّر عن الشهر السابق.',
            deliveredBy: 'المنصة',
          },
          {
            title: 'جلسة تدريب لفريق المطالبات',
            text: 'جلسة قصيرة عن أكثر الرموز تكراراً في بياناتكم أنتم، لا عن أمثلة عامة.',
            deliveredBy: 'معاً',
          },
          {
            title: 'البدء دون تغيير نظامكم',
            text: 'نبدأ من ملف تصدير، ونرتّب الربط مع نظام المعلومات الصحية لاحقاً بالتنسيق مع فريقكم التقني.',
            deliveredBy: 'ننفذه نحن',
          },
        ],
        pricingNote:
          'نسعّر حسب حجم المطالبات الشهري أو عدد الفروع، ونقدّم عرض السعر بالريال بعد المراجعة المجانية، حين نعرف حجم العمل.',
        cta: { label: 'اطلب مراجعة مجانية لمطالباتك', to: 'contact', interest: 'claims-review' },
      },
      {
        kind: 'risk-reversal',
        id: 'free-review',
        heading: 'ابدؤوا بمراجعة مجانية لمطالباتكم أنتم',
        body: `أرسلوا لنا عينة من مطالباتكم المرفوضة مؤخراً، حتى ${terms.reviewSampleMax} مطالبة. خلال ${terms.reviewTurnaroundDays} أيام عمل من استلام ملف مكتمل نعيدها إليكم مصنّفة حسب رمز الرفض في نفيس، مع الفحص الذي كان سيمنع كل رفض. وتبقى خريطة الرفض لكم مهما قررتم، دون أي التزام.`,
        terms: [
          'ملف تصدير دون أسماء المرضى أو أرقام هوياتهم. نرسل لكم قالباً يوضح الأعمدة المطلوبة.',
          'نوقّع اتفاقية عدم إفصاح قبل استلام أي ملف، إن طلبتم ذلك.',
          'نحذف الملف بعد تسليم النتائج، ونؤكد الحذف كتابياً.',
          `إن قررتم المتابعة، نبدأ بتجربة على فرع واحد لمدة ${terms.pilotMonths} أشهر ومؤشر نتفق عليه مسبقاً، فإن لم يتحقق المؤشر لا يُجدَّد الاشتراك.`,
        ],
        cta: { label: 'اطلب مراجعة مجانية لمطالباتك', to: 'contact', interest: 'claims-review' },
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'أسئلة يطرحها مديرو المطالبات',
        items: [
          {
            q: 'وش أكثر أسباب رفض المطالبات الطبية في نفيس؟',
            a: 'تنشر نفيس 71 رمزاً رسمياً لأسباب الرفض في خمس مجموعات: الفوترة والعقود، والتغطية والمنافع، واتساق البيانات والتواريخ، وكفاية التوثيق، والضرورة الطبية. أي الرموز يتكرر عندكم يختلف من منشأة إلى أخرى، لذلك تبدأ المراجعة المجانية بتصنيف مطالباتكم المرفوضة فعلاً حسب هذه الرموز.',
          },
          {
            q: 'هل نحتاج ربطاً مع نظام العيادة (HIS) حتى نبدأ؟',
            a: 'لا. المراجعة الأولى تبدأ من ملف تصدير Excel أو CSV للمطالبات المرفوضة، دون أي ربط تقني. وعند تشغيل الفحص اليومي نرتّب الربط مع نظام المعلومات الصحية لديكم بالتنسيق مع فريقكم التقني ومزوّد النظام، ويستمر موظفوكم في العمل على النظام الذي يعرفونه.',
          },
          {
            q: 'هل تضمنون نسبة معينة لتقليل الرفض؟',
            a: 'لا نضمن نسبة، لأن الرفض يعتمد على عقودكم مع شركات التأمين وعلى جودة التوثيق لديكم. ما نلتزم به هو الآلية: كل مطالبة تُفحص قبل الرفع، وكل ملاحظة تظهر مع رمزها. وفي التجربة على فرع واحد نتفق على مؤشر قابل للقياس، فإن لم يتحقق لا يُجدَّد الاشتراك.',
          },
          {
            q: 'كيف نرسل المطالبات للمراجعة المجانية بدون بيانات المرضى؟',
            a: 'نرسل لكم قالباً يحدد الأعمدة المطلوبة: رمز الرفض، والتشخيصات والإجراءات، والمبالغ، والتواريخ، ونوع الزيارة. تُحذف منه الأسماء وأرقام الهوية والجوال قبل الإرسال. ويصلنا الملف عبر قناة آمنة نتفق عليها، لا عبر نموذج الموقع، ونحذفه بعد تسليم النتائج ونؤكد الحذف كتابياً.',
          },
          {
            q: 'ما الفرق بين خطأ نفيس ورفض شركة التأمين؟',
            a: 'خطأ نفيس يعني أن الرسالة لم تجتز التحقق، فلم تصل إلى شركة التأمين أصلاً، وتُصحَّح ثم يعاد إرسالها. أما الرفض فقرار من شركة التأمين بعد دراسة المطالبة، ويأتي مع رمز سبب مثل BE-1-4. وتفحص المنصة المطالبة تحسباً للنوعين قبل الرفع، والتفصيل في دليل أسباب الرفض.',
          },
          {
            q: 'هل المنصة معتمدة من نفيس أو مجلس الضمان الصحي؟',
            a: 'لا ندّعي اعتماداً لا نملكه. المنصة مبنية حول القواعد المنشورة في دليل تنفيذ نفيس، وحول معايير الترميز المعتمدة في المملكة: ICD-10-AM وACHI والنظام السعودي للفوترة SBS. وفي صفحة الأمان والامتثال نوضح ما نلتزم به اليوم، وما نعمل عليه، وإن تغيّر ذلك فسنذكره فيها.',
          },
          {
            q: 'كم تكلفة منصة فحص المطالبات؟',
            a: 'تعتمد التكلفة على عدد المطالبات الشهرية أو عدد الفروع. لذلك نبدأ بالمراجعة المجانية: نتعرف على حجم العمل وأنواع الرفض لديكم، ثم نقدّم عرض سعر مكتوباً بالريال يوضح ما يشمله السعر وما لا يشمله. والمراجعة نفسها بلا رسوم، ولا يترتب عليها أي التزام.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'اعرفوا لماذا تُرفض مطالباتكم، من مطالباتكم أنتم',
        text: 'أرسلوا الطلب، وخلال يوم عمل واحد نرسل لكم قالب الملف وطريقة الإرسال الآمنة.',
        primary: { label: 'اطلب مراجعة مجانية لمطالباتك', to: 'contact', interest: 'claims-review' },
        secondary: { label: 'اقرأ دليل أسباب رفض المطالبات', to: 'guideRejections' },
      },
    ],
  },
  en: {
    meta: {
      title: 'Reduce NPHIES Claim Rejections Before Submission | NEXDAN',
      description:
        'A Saudi platform that checks every medical claim against NPHIES rules before submission: eligibility, prior authorisation, coding and documentation.',
      ogTitle: 'Every claim checked against NPHIES rules before the insurer sees it',
    },
    breadcrumb: 'Claims check',
    h1: 'Reduce medical claim rejections by checking every claim before it goes to NPHIES',
    productName: 'NEXDAN Claims',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'NEXDAN Claims reviews every claim before submission: beneficiary eligibility, prior authorisation, coding consistency and documentation. Each finding shows the NPHIES rejection code it would have caused, and what to fix.',
        primary: { label: 'Request a free claims review', to: 'contact', interest: 'claims-review' },
        secondary: { label: 'Read the claim rejections guide', to: 'guideRejections' },
        note: 'The first review is free and starts from an export file, with no technical integration.',
      },
      {
        kind: 'problem',
        id: 'problem',
        heading: 'A rejected claim is revenue you earned and have not collected',
        body: [
          'The clinic delivered the service, paid the salaries and used the supplies. Then the claim comes back with a rejection code, the claims team works it again, and the money waits another cycle.',
          'Most rejection reasons are published in advance in the NPHIES guide: prior authorisation not obtained, a diagnosis that does not match the procedure, vital signs not recorded, a submission window that has closed. All of them are visible in the claim before it is sent, if someone checks it against the same rules.',
        ],
      },
      {
        kind: 'stat-with-source',
        id: 'evidence',
        heading: 'What the published sources say',
        intro:
          'There is no official, published claim rejection rate for Saudi Arabia, so we do not quote one. This is what the evidence supports:',
        stats: [
          {
            value: '71',
            label: 'official NPHIES rejection reason codes, in five groups',
            context: 'Every rejection has a published code, which is what makes it possible to catch before submission.',
            source: src.codesEn,
          },
          {
            value: '47.3%',
            label: 'of rejected claims were documentation-related, in a study of two public hospitals in eastern Saudi Arabia',
            context: 'At the hospital without a clinical documentation improvement unit, the share was 86.2%.',
            source: src.studyEn,
          },
        ],
      },
      {
        kind: 'visual-aid',
        visual: 'claims-audit-screen',
        id: 'audit',
        heading: 'What a claim looks like before it is submitted',
        intro:
          'An outpatient claim with four line items. Three findings would have ended in rejection, and each one comes with its NPHIES code and the fix.',
        label: 'Illustrative example',
        caption: 'Illustrative screen with made-up data. Codes and their wording are from the official NPHIES list.',
        source: src.codesEn,
        data: {
          screenTitle: 'Pre-submission check',
          claimId: 'CLM-2026-04817',
          status: '3 findings before submission',
          header: [
            { label: 'Encounter', value: 'Outpatient, orthopaedics' },
            { label: 'Beneficiary', value: 'Male, 34 (details hidden)' },
            { label: 'Insurer', value: 'An insurer (example)' },
            { label: 'Service date', value: '2026-11-18' },
            { label: 'Eligibility', value: 'Coverage active' },
          ],
          diagnosesLabel: 'Recorded diagnoses',
          diagnoses: [
            { code: 'M25.56', text: 'Pain in joint, lower leg (knee)' },
            { code: 'J02.9', text: 'Acute pharyngitis, unspecified' },
          ],
          columns: { item: 'Line item', dx: 'Linked diagnosis', amount: 'Amount', result: 'Check result' },
          lines: [
            { item: 'Orthopaedic specialist consultation', dx: 'M25.56', amount: 'SAR 300', ok: true, okText: 'Clear' },
            { item: 'Knee X-ray', dx: 'M25.56', amount: 'SAR 180', ok: true, okText: 'Clear' },
            {
              item: 'Knee MRI',
              dx: 'M25.56',
              amount: 'SAR 1,450',
              ok: false,
              flag: {
                code: 'BE-1-4',
                title: 'Preauthorization is required and was not obtained',
                fix: 'There is no prior authorisation number for this item. Request it from the insurer before submitting, or hold the item until it arrives.',
              },
            },
            {
              item: 'Knee joint injection',
              dx: 'J02.9',
              amount: 'SAR 420',
              ok: false,
              flag: {
                code: 'AD-1-4',
                title: 'Diagnosis is inconsistent with service/procedure',
                fix: 'This item is linked to the pharyngitis diagnosis. Check the link with the treating doctor; the file has a knee diagnosis (M25.56).',
              },
            },
          ],
          claimFlagsLabel: 'Claim-level findings',
          claimFlags: [
            {
              code: 'SE-1-1',
              title: 'Vital signs are inadequate or missing',
              fix: 'No vital signs were recorded for this visit. Add them from the medical record before submitting.',
            },
          ],
          summary: [
            { label: 'Claim total', value: 'SAR 2,350' },
            { label: 'Amount at risk of rejection', value: 'SAR 1,870' },
            { label: 'Clear line items', value: '2 of 4' },
          ],
          action: 'Re-check after corrections',
        },
      },
      {
        kind: 'mechanism',
        id: 'how-it-works',
        heading: 'How the check works',
        steps: [
          {
            title: 'The claim arrives from your system',
            text: 'We start with an export from your hospital information system (HIS), then connect to it directly when you are ready. Your team keeps working in the system it already uses.',
          },
          {
            title: 'It is checked against four groups of rules',
            text: 'Eligibility and coverage, prior authorisation, coding consistency with age, gender and encounter type, and documentation completeness. The rules are built on the official NPHIES codes and the coding standards used in the Kingdom.',
          },
          {
            title: 'Each finding shows its code and the fix',
            text: 'Your team does not need to memorise 71 codes. The platform names the code the claim would have been rejected with, the missing information, and who needs to correct it.',
          },
          {
            title: 'Your team corrects and submits',
            text: 'Your staff decide what is submitted and when. The platform is designed to keep a record of every check and every correction, so you can see later where errors repeat.',
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'checks',
        heading: 'The check behind each group of rejection codes',
        intro: 'Every check in the platform targets specific codes from the NPHIES list. The main ones:',
        columns: ['Pre-submission check', 'Rejection codes it targets', 'What your team sees'],
        rows: [
          ['Eligibility, network and coverage', 'CV-2-1, CV-1-1, CV-1-3, CV-1-4', 'Coverage not active, a provider outside the beneficiary network, or a diagnosis or service not covered'],
          ['Benefit limits and frequency', 'CV-1-8, CV-3-1, CV-3-2, CV-1-9', 'Annual limit exceeded, a service repeated too often, or a consultation within the 14-day follow-up period'],
          ['Prior authorisation', 'BE-1-4, BE-1-5, AD-2-6', 'An item that needs authorisation without one, an item that differs from what was authorised, or a service outside the authorisation dates'],
          ['Coding consistency', 'AD-1-4, AD-1-2, AD-3-5 to AD-3-8', 'A diagnosis inconsistent with the procedure, the clinician specialty, or the patient’s age or gender'],
          ['Bundling and duplicates', 'AD-3-2, CV-4-9, AD-2-4', 'An item included within another service, or the same service code twice on one date'],
          ['Documentation completeness', 'SE-1-1 to SE-1-9', 'Vital signs, chief complaint, physical examination or treatment plan not recorded'],
          ['Deadlines and clinician registration', 'AD-2-5, AD-1-8', 'A claim close to the end of its submission window, or a clinician registration that is not valid'],
        ],
        caption: 'The check list is configured for each provider according to its insurer contracts.',
        source: src.codesEn,
      },
      {
        kind: 'visual-aid',
        visual: 'claim-journey',
        id: 'journey',
        heading: 'Where the check sits in the claim journey',
        intro:
          'A claim passes through defined stages in NPHIES. The check runs just before submission, while the claim can still be corrected before it counts as a rejection.',
        label: null,
        caption: 'Stages as described in the NPHIES use cases guide. The rejection code on the branch is an example.',
        source: src.usecasesEn,
        data: {
          stages: [
            { name: 'Eligibility check', actor: 'Provider and insurer', text: 'Confirm the beneficiary’s coverage is active before the service.' },
            { name: 'Prior authorisation', actor: 'Provider and insurer', text: 'Request approval for services that need it before they are performed.' },
            { name: 'Visit and documentation', actor: 'Doctor and clinic team', text: 'Deliver the service and record diagnoses, procedures and vital signs.' },
            { name: 'Pre-submission check', actor: 'NEXDAN and the claims team', text: 'Check the claim against the rules and correct findings before it is sent.', nexdan: true },
            { name: 'Submission to NPHIES', actor: 'NPHIES', text: 'NPHIES validates the message and rejects invalid submissions. It does not adjudicate the claim.' },
            {
              name: 'Insurer decision',
              actor: 'Insurer',
              text: 'Approved in full or in part, or rejected with a reason code.',
              branch: { label: 'Rejected', code: 'BE-1-4', text: 'Preauthorization is required and was not obtained' },
            },
            { name: 'Reconciliation and payment', actor: 'Insurer and provider', text: 'Payment notice and allocation of the payment to the settled claims.' },
          ],
        },
      },
      {
        kind: 'visual-aid',
        visual: 'roi-calculator',
        id: 'calculator',
        heading: 'Work out the value of your rejected claims',
        intro: 'Enter your own figures. The values shown are examples to try, not market averages.',
        label: 'Illustrative example',
        data: {
          inputsHeading: 'Your figures',
          outputsHeading: 'Result',
          inputs: [
            { id: 'claimsPerMonth', label: 'Claims per month', unit: 'claims', default: 1500, min: 50, max: 200000, step: 50 },
            { id: 'avgClaim', label: 'Average claim value', unit: 'SAR', default: 400, min: 50, max: 50000, step: 10 },
            { id: 'rejectionRate', label: 'Share of claims rejected', unit: '%', default: 10, min: 0, max: 60, step: 0.5 },
            { id: 'recoveredShare', label: 'Share recovered after resubmission', unit: '%', default: 40, min: 0, max: 100, step: 5 },
          ],
          outputs: [
            { id: 'reworkClaims', label: 'Claims returned to your team each month', unit: 'claims', formula: 'claimsPerMonth * rejectionRate / 100' },
            { id: 'rejectedValue', label: 'Value of rejected claims per month', unit: 'SAR', formula: 'claimsPerMonth * avgClaim * rejectionRate / 100' },
            { id: 'lostMonth', label: 'Value not recovered per month', unit: 'SAR', formula: 'claimsPerMonth * avgClaim * rejectionRate / 100 * (1 - recoveredShare / 100)' },
            { id: 'lostYear', label: 'Value not recovered per year', unit: 'SAR', formula: 'claimsPerMonth * avgClaim * rejectionRate / 100 * (1 - recoveredShare / 100) * 12' },
          ],
          exampleNote: 'Default values are examples. Replace them with your own figures.',
          disclaimer:
            'The calculator only multiplies the figures you enter. It does not predict the result of using the platform, and we do not promise a specific fall in rejections.',
          rangeHint: 'Enter a number between {min} and {max}.',
          next: {
            lead: 'By your figures, about {n} rejected claims come back to your team each month. Send us a sample and we will show which of them could have been caught before submission, and by which check.',
            countFrom: 'reworkClaims',
            cta: { label: 'Request a free claims review', to: 'contact', interest: 'claims-review' },
            note: `A free review of a sample of up to ${terms.reviewSampleMax} claims, with no commitment afterwards.`,
          },
        },
      },
      {
        kind: 'offer-stack',
        id: 'offer',
        heading: 'What you get',
        intro: 'We start by working on your data ourselves. Then the platform takes over the daily check.',
        items: [
          {
            title: 'Your rejection map',
            text: 'We sort a sample of your recently rejected claims by NPHIES rejection code and show the check that would have prevented each one.',
            deliveredBy: 'Done by us, free',
          },
          {
            title: 'Every claim checked before submission',
            text: 'Eligibility, prior authorisation, coding consistency and documentation completeness, on every claim before it is sent.',
            deliveredBy: 'Platform',
          },
          {
            title: 'Submission deadline tracking',
            text: 'A list of claims close to the end of their submission window, so none is rejected with code AD-2-5.',
            deliveredBy: 'Platform',
          },
          {
            title: 'Monthly report by rejection group',
            text: 'Which codes repeat, in which department or with which doctor, and what changed since last month.',
            deliveredBy: 'Platform',
          },
          {
            title: 'A training session for the claims team',
            text: 'A short session on the codes that appear most often in your own data, not generic examples.',
            deliveredBy: 'Together',
          },
          {
            title: 'Start without changing your system',
            text: 'We start from an export file and arrange the HIS connection later, with your technical team.',
            deliveredBy: 'Done by us',
          },
        ],
        pricingNote:
          'Pricing depends on monthly claim volume or number of branches. We quote in SAR after the free review, once we know the size of the work.',
        cta: { label: 'Request a free claims review', to: 'contact', interest: 'claims-review' },
      },
      {
        kind: 'risk-reversal',
        id: 'free-review',
        heading: 'Start with a free review built on your own claims',
        body: `Send us a sample of your recently rejected claims, up to ${terms.reviewSampleMax}. Within ${terms.reviewTurnaroundDays} working days of receiving a complete file, we return them sorted by NPHIES rejection code, with the check that would have prevented each rejection. You keep the rejection map whatever you decide, with no commitment.`,
        terms: [
          'An export file without patient names or ID numbers. We send you a template that lists the columns we need.',
          'We sign a non-disclosure agreement before receiving any file, if you ask.',
          'We delete the file after delivering the findings and confirm the deletion in writing.',
          `If you decide to continue, we start with a ${terms.pilotMonths}-month pilot on one branch and a measure agreed in advance. If the measure is not met, the subscription is not renewed.`,
        ],
        cta: { label: 'Request a free claims review', to: 'contact', interest: 'claims-review' },
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'Questions claims managers ask',
        items: [
          {
            q: 'What are the most common reasons NPHIES claims are rejected?',
            a: 'NPHIES publishes 71 official rejection reason codes in five groups: billing and contracts, coverage and benefits, data consistency and dates, documentation adequacy, and medical necessity. Which codes repeat varies from one provider to another, so the free review starts by sorting the claims you actually had rejected against these codes.',
          },
          {
            q: 'Do we need to integrate with our HIS to start?',
            a: 'No. The first review starts from an Excel or CSV export of rejected claims, with no technical integration. When the daily check goes live, we arrange the connection to your hospital information system with your technical team and your system vendor, and your staff keep working in the system they know.',
          },
          {
            q: 'Do you guarantee a specific reduction in rejections?',
            a: 'We do not guarantee a percentage, because rejections depend on your insurer contracts and on the quality of your documentation. What we commit to is the mechanism: every claim is checked before submission and every finding shows its code. In a one-branch pilot we agree a measurable target, and if it is not met the subscription is not renewed.',
          },
          {
            q: 'How do we send claims for the free review without patient data?',
            a: 'We send you a template listing the columns we need: rejection code, diagnoses and procedures, amounts, dates and encounter type. Names, ID numbers and mobile numbers are removed before sending. The file reaches us through a secure channel we agree on, never the website form, and we delete it after delivering the findings.',
          },
          {
            q: 'What is the difference between an NPHIES error and an insurer rejection?',
            a: 'An NPHIES error means the message failed validation and never reached the insurer; you correct it and send it again. A rejection is the insurer’s decision after assessing the claim, and it comes with a reason code such as BE-1-4. The platform checks for both before sending, and the rejections guide explains the difference in detail.',
          },
          {
            q: 'Is the platform certified by NPHIES or the Council of Health Insurance?',
            a: 'We do not claim certification we do not hold. The platform is built around the rules published in the NPHIES implementation guide and the coding standards used in the Kingdom: ICD-10-AM, ACHI and the Saudi Billing System (SBS). Our security and compliance page sets out what we commit to and what we are working towards, and notes any change.',
          },
          {
            q: 'How much does the claims platform cost?',
            a: 'Cost depends on monthly claim volume or the number of branches. So we start with the free review: we learn the size of the work and your rejection patterns, then send a written quote in SAR that sets out what the price includes and what it does not. The review itself has no fee and no commitment.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'Find out why your claims are rejected, from your own claims',
        text: 'Send a request and we reply within one working day with the file template and how to send it securely.',
        primary: { label: 'Request a free claims review', to: 'contact', interest: 'claims-review' },
        secondary: { label: 'Read the claim rejections guide', to: 'guideRejections' },
      },
    ],
  },
} satisfies Bilingual<ClaimsPage>;
