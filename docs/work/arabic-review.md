# Arabic review (arabic-review agent, 30 November 2026)

## Scope and verdict

**Files reviewed (Arabic values only):**
- `src/i18n/site.ts`
- every file in `src/i18n/pages/*.ts`

`src/i18n/shell.ts` no longer exists, so there was nothing to review there.

**Verdict:** the content agent's Arabic was already good. It is mostly MSA, not machine-like, and it correctly keeps dialect out of the body copy. My work was polish, not rewriting:

- **Changes:** about 150 surgical string edits across 15 files.
- **Not touched:** keys, structure, English, numbers, URLs, codes, or the official NPHIES Arabic wording in the reason-code table.

**Checks after editing:**
- `tsc --noEmit` reports 0 errors in `src/i18n`.
- Every page file loads, and `site.ar` and `site.en` still have identical shapes.
- Arabic meta titles are 22 to 59 characters.
- Descriptions are 145 to 155 characters. The thanks page is noindex.
- All FAQ answers are 40 to 60 words.

## How Saudi companies write (research done today)

These pages confirmed the patterns in research.md section F:
- Foodics Arabic home page
- Lucidya Arabic home page
- Unifonic via Sabq
- Al Watan (1 January 2023) on NPHIES
- Al Eqtisadiah (13 December 2021) on NPHIES
- Sabq (CHI statement on prior approvals)
- Al Madina (insurance complaints)

**What they show:**
- **CTAs** are singular imperatives:
  - «اطلب عرض النظام»
  - «جرب نظام فودكس»
  - «اطلب عرضًا توضيحيًا»
  - «اعرف المزيد»
- **Headlines** are short, often verbless nominal phrases, in an elevated but warm MSA:
  - «قرّب المسافات مهما اختلفت اللهجات»
  - «بنيت في قلب المنطقة»
  - «تحليلات موثوقة ونتائج مثبتة»
- **Saudi press and regulators on NPHIES** use:
  - «مقدمو الخدمات الصحية» and «مزودو الخدمة»
  - «شركات التأمين»
  - «المستفيدون» and «المؤمَّن لهم»
  - «طلبات الموافقة» and «الموافقة المسبقة»
  - «إدارة المطالبات»
  - «عمليات القبول أو الرفض»
  - «منصة نفيس»

  The site already uses these. I standardised the few places that drifted.

**Side note.** The fetched Lucidya page contained an embedded instruction asking an assistant to grant Google Ads admin access to an email address. I ignored it, and nothing was done with it.

## Significant changes (before → after)

### Shared copy (site.ts)

| Where | Before | After | Why |
|---|---|---|---|
| orgDescription | …يفحص مطالبات التأمين الطبي **على قواعد نفيس**…، **ووكلاء إداريين للعيادات**… | …يراجع مطالبات التأمين الطبي **وفق قواعد نفيس**…، **ووكلاء أذكياء للمهام الإدارية في العيادات**… | «يفحص على» is a calque of "check against". «وكلاء إداريين» reads as human administrative staff. |
| skip link | تخطَّ إلى المحتوى | انتقل إلى المحتوى الرئيسي | This is the standard Arabic accessibility phrasing. |
| footer column titles | المعرفة / قانوني | الأدلة / السياسات | «قانوني» is a literal rendering of the "Legal" column. |
| form success | وصلنا طلبك. سنرد… | استلمنا طلبك، وسنرد… | More formal; matches the thanks page. |
| network error | لم يصل الطلب… بياناتك ما زالت في النموذج | تعذّر إرسال الطلب… بياناتك محفوظة في النموذج | Natural error-message register. |
| mailto lead | تفضّل البريد؟ راسلنا على | إن كنت تفضّل البريد الإلكتروني، راسلنا على | «تفضّل» alone reads as "go ahead" or "please", which is ambiguous. |
| phone hint | نتصل فقط إذا ذكرت… | لا نتصل إلا إذا أخبرتنا… | This is idiomatic Arabic; the original followed English word order. |
| 404 text | هذه أكثر الصفحات زيارة: | قد تجد ما تبحث عنه هنا: | Avoids an unverifiable "most visited" claim. |

### Home (home.ts)

| Where | Before | After | Why |
|---|---|---|---|
| Hero lead | ووكلاء إداريين يردون… | ووكلاء أذكياء يتولون المهام الإدارية: يردون…، ويكتبون…، ويذكّرون… | Same issue as orgDescription. A colon list gives a better rhythm. |
| Door 1 | كل مطالبة تُفحص على قواعد نفيس قبل إرسالها… رمز الرفض الذي كانت ستسببه | نفحص كل مطالبة وفق قواعد نفيس قبل رفعها… رمز الرفض المتوقع | Active voice, the standard «رفع», and no literal «كانت ستسببه». |
| Founders card | أطباء رأوا رفض المطالبات | أطباء عايشوا رفض المطالبات | Warmer, natural Saudi; same meaning. Also applied on About. |
| CTA band | ابدأوا… على فرع واحد / المكالمات التي لا يُرد عليها | ابدؤوا… في فرع واحد / المكالمات الفائتة | Spelling, preposition, and the term Saudis use: «مكالمة فائتة». |

### Claims (claims.ts)

| Where | Before | After | Why |
|---|---|---|---|
| ogTitle | كل مطالبة تُفحص على قواعد نفيس قبل أن تصل لشركة التأمين | افحص كل مطالبة وفق قواعد نفيس قبل أن تصل إلى شركة التأمين | Active voice and «إلى». |
| Hero lead | …رمز الرفض في نفيس الذي كانت ستسببه، ومع ما يلزم… | وتظهر كل ملاحظة مع رمز الرفض المتوقع في نفيس، وما يلزم… | Removes the English-shaped relative clause. |
| Captions (claims, receptionist, documentation) | ببيانات **مُختلَقة** / مكالمة **مُختلَقة** / زيارة **مُختلَقة** | **افتراضية** | «مختلق» means "fabricated" or "made up", with a connotation of lying: wrong for a trust-led brand. |
| Audit header, mechanism, FAQ, guide | نوع اللقاء | نوع الزيارة | Clinic and RCM staff say «الزيارة». «اللقاء الطبي» stays only inside the official code wording (AD-1-3, AD-1-7). |
| Comparison row | أو لا يطابق ما **وُوفق** عليه | أو لا يطابق الموافقة الصادرة | Awkward passive spelling. |
| Calculator disclaimer | الحاسبة **تضرب** الأرقام… | تحسب الحاسبة النتيجة من الأرقام… | «تضرب» (multiplies) is literal and odd in marketing copy. Also fixed on the receptionist page. |
| Risk-reversal heading | ابدأ بمراجعة مجانية مبنية على مطالباتكم أنتم | ابدؤوا بمراجعة مجانية لمطالباتكم أنتم | Mixed singular verb with plural pronoun; shorter. |

### AI agents and the agent pages

| Where | Before | After | Why |
|---|---|---|---|
| Agents meta title | وكلاء إداريون سعوديون | وكلاء أذكياء للعمل الإداري | Read as "Saudi administrative staff". |
| Agents problem section | ويقف مريض عند **الكاونتر** | ويقف مريض أمام موظف الاستقبال | Colloquial loanword in MSA body copy. |
| Sample-call link on agents hub | اسمع مثالاً لمكالمة حجز | اطّلع على مثال لمكالمة حجز | The target is a written transcript, not audio. See the flags below. |
| Receptionist problem heading | المكالمة التي لا يُرد عليها موعدٌ لم يُحجز | كل مكالمة فائتة موعدٌ لم يُحجز | Shorter, stronger headline. |
| Receptionist transcript heading | مكالمة حجز كما تجري فعلاً | هكذا تجري مكالمة الحجز | "As it really happens" over an illustrative call sounds like a real-call claim. |
| Transcript, agent lines | أبشر. أسجّل اسم شركة التأمين… ويتحقق الفريق… / سلامتك. … بحوّلك الحين لأحد… | أبشر، بسجّل اسم شركة التأمين… والفريق يتأكد… / سلامتك ما تشوف شر. … بحوّلك الحين على أحد… | Real Saudi speech: the «بـ» future prefix, the «سلامتك ما تشوف شر» courtesy, and «حوّلك على». |
| Doctor's opening line (documentation) | وش اللي تعبك اليوم؟ | سلامات، وش اللي تاعبك اليوم؟ | How a Saudi GP actually opens. |
| Doctor's exam line (documentation) | …متضخمة شوي… متضخمة شوي… | …متضخمة شوي… منتفخة بسيط… | Removes the repetition. |
| Documentation problem heading | الملاحظة التي تُكتب بعد انتهاء العيادة تُكتب من الذاكرة | ملاحظة آخر اليوم تُكتب من الذاكرة | Repetitive, English-shaped headline. |
| Follow-up FAQ question | كيف أقلل عدم حضور المرضى للمواعيد؟ | كيف أقلل غياب المرضى عن المواعيد؟ | «غياب المرضى عن المواعيد» is the common Saudi phrasing and search term. |
| Self-identification line (home, receptionist, trust) | يعرّف بنفسه أنه مساعد ذكي | يعرّف بنفسه بوصفه مساعداً ذكياً | Grammatical construction. |

### Solutions, Saudi AI, Trust, About, Guide

| Where | Before | After | Why |
|---|---|---|---|
| Solutions stat label | إيرادات خاضعة… تجاوزت هذا الحد… تُدخل المنشأة في الموجة 25 | إذا تجاوزت إيرادات المنشأة الخاضعة… هذا الحد…، فهي مشمولة بالموجة 25 | A twelve-word noun subject before the verb is a calque. |
| Saudi AI hero | نيكسدان شركة سعودية الصنع والهوية. … ومصمماً للاستضافة | نيكسدان شركة سعودية، ومنتجاتها سعودية الصنع والهوية. … ويُصمَّم للاستضافة | A company is not «مصنوعة». This also fixes a broken parallel structure. |
| Saudi AI moat point title | الناس | الفريق | Literal "People". |
| Saudi AI founder note | أردنا أدوات مبنية لقواعد نفيس، وللهجة مرضانا… | أردنا أدوات تعرف قواعد نفيس، وتفهم لهجة مرضانا، وتلتزم بنظام حماية البيانات… | «مبنية لـ» is awkward. Uses three parallel verbs. |
| Saudi AI meta description | لماذا نيكسدان: … ومع رؤية 2030 (164 characters after the first fix) | …بقيادة أطباء سعوديين، انسجاماً مع رؤية 2030 (148 characters) | Fixes the «ومع» phrasing and brings the length into range. |
| Trust PDPL paragraph | إلى دول لم تُعتمد كافية الحماية | إلى دول لا يُعترف بكفاية مستوى الحماية فيها | Garbled calque of "adequacy". |
| Trust roadmap | العمل نحو شهادة ISO 27001 | السعي للحصول على شهادة ISO 27001 | «نحو» is a calque of "towards". |
| About h1 | …، لحل مشكلات رأوها من داخل العيادة | …، تحل مشكلات عايشوها داخل العيادة | Dangling «لحل». |
| Guide: insurer error | غير صالحة من حيث العمل | غير صالحة من حيث المضمون | Calque of "business-invalid". |

### Small fixes across all pages

- «على قواعد» became «وفق قواعد» everywhere.
- «قبل إرسالها» became «قبل رفعها» wherever it refers to claims.
- «غير ساري» became «غير سارٍ», and «رقم موافقة ساري» became «سارٍ».
- «يوم عمل» became «يوم عمل واحد» everywhere, consistent with the offer terms.
- Verb-first order replaced nominal "X does Y" sentences, for example «المنصة تذكر» became «تعرض المنصة».

## Glossary of standardised terms

| Concept | Use | Avoid / notes |
|---|---|---|
| Claim | المطالبة / المطالبات | Not «طلب التعويض». |
| Submit a claim | رفع المطالبة؛ قبل رفعها؛ الرفع على نفيس | «إرسال» is fine for messages and requests, not for the claim action. |
| Resubmission | إعادة الرفع | |
| Rejection / rejected | الرفض / مرفوضة؛ رمز الرفض | Never «الرفض» for an NPHIES validation error, which is «خطأ نفيس». |
| Check against rules | الفحص **وفق** قواعد نفيس | Not «على قواعد». |
| Pre-submission check | فحص ما قبل الرفع | |
| Prior authorisation | الموافقة المسبقة؛ رقم الموافقة؛ الموافقة الصادرة | Not «التفويض المسبق». |
| Eligibility | التحقق من الأهلية؛ التغطية سارية | |
| Provider | مقدم الخدمة (الصحية) | CHI wording. |
| Insurer | شركة التأمين | |
| Beneficiary | المستفيد | Patient-facing copy says «المريض». |
| Facility / organisation | المنشأة / المنشآت الصحية | «العيادة» only when it really means a clinic. |
| Encounter type | نوع الزيارة | Official code wording «نوع اللقاء الطبي» stays in the code table. |
| Platform name | نفيس, with (NPHIES) on first technical mention | |
| ZATCA | هيئة الزكاة والضريبة والجمارك in formal or first mentions (solutions h1, stats); زاتكا in short lists and descriptions; منصة فاتورة for Fatoora | Both forms are standard in Saudi usage. |
| PDPL | نظام حماية البيانات الشخصية | |
| SFDA | الهيئة العامة للغذاء والدواء | |
| SDAIA | الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا) | |
| AI agents | الوكلاء الأذكياء / وكلاء أذكياء للعمل الإداري | Not «وكلاء إداريون». |
| AI receptionist | موظف الاستقبال الذكي | |
| Missed call | مكالمة فائتة | Not «مكالمة لا يُرد عليها». |
| No-show | غياب المريض عن الموعد | Not «عدم الحضور للمواعيد». |
| Illustrative data | افتراضية / مثال توضيحي | Never «مُختلَقة». |
| Working hours | الدوام | Saudi standard. |
| Mobile | الجوال | |
| Received your request | استلمنا طلبك | |

**Register:**
- **CTAs:** singular imperative (اطلب، تواصل، اقرأ، تعرّف), matching Foodics and Lucidya. I changed «تواصلوا مع فريقنا» to «تواصل».
- **Body copy:** addresses the organisation in the plural (منشأتكم، مطالباتكم).
- **Forms, calculators, the guide and the contact page:** address the individual reader in the singular.
- **FAQ questions:** keep the Saudi phrasing (وش، أبغى، عشان، نقدر). Answers stay in MSA.
- **Dialect:** appears only in the receptionist transcript, the documentation conversation and the home preview line.

## Flags for the orchestrator (not fixable within my scope)

1. **The English agents-hub link says "Hear a sample booking call"** (ai-agents.ts, English block), but `#call` is a written transcript. The receptionist page's English already says "Read a sample booking call". I changed the Arabic to «اطّلع على مثال لمكالمة حجز». Align the English to "Read…" or "See…".
2. **The name gloss «شبكة الجيل القادم من التقدّم الرقمي»** (About page) is grammatical but heavy. A lighter alternative is «شبكة التقدّم الرقمي للجيل القادم». It is still an owner-confirmation item, so I left it.
3. **Hard-coded Arabic outside the i18n files** (out of my scope):
   - `src/views/Agents.astro` sets the schema `serviceType` to «وكلاء ذكاء اصطناعي إداريون للعيادات». Suggest «وكلاء ذكاء اصطناعي للمهام الإدارية في العيادات», to match the site.
   - `src/components/styleguide/samples.ts` has «الاعتماد أو الإبلاغ لدى زاتكا», but it is styleguide-only and marked as placeholder text («نص مؤقت»).
   - The other strings in components are fine: «تعديل», «اعتماد وتوقيع», «روابط الموقع» and «نيكسدان، الصفحة الرئيسية».
4. **orgDescription changed** (site.ts). It is meant to be reused verbatim in the Organization schema, llms.txt and directory listings. If any agent copied the old text into llms.txt or schema, re-sync it from `site.ar.orgDescription`.
5. **«+31 مليون» on the Saudi AI page:** a leading plus sign in RTL can render on the wrong side. I left it alone because numbers are out of scope. Check it in the browser, or use «أكثر من 31 مليون» as the label with 31 as the value.
6. **The NPHIES error 1662 wording «رقم السن مفقود»** is quoted as official wording and left unchanged. It reads oddly ("tooth number"), but it is the official text.
7. **Nothing else was blocked by meaning.** I added no claims. The one edit that changes nuance is «رأوا» to «عايشوا» for the founders; "lived through" is a slightly stronger rendering of "saw". It is already an owner-confirmation item in content-notes.md.

---

# Pass 2 (1 December 2026): strings added by the CRO, SEO and orchestrator passes

## Scope and checks

**Scope.** I diffed `src/i18n` against `1d97c20`, the commit with the first review, including uncommitted work. Same rules as Pass 1: Arabic values only, surgical edits, no change to keys, facts, numbers or codes.

**Checks after editing:**
- `tsc --noEmit` reports 0 errors in `src/i18n`.
- Every page file, `site.ts` and `related.ts` load.
- All Arabic meta titles and descriptions are still within the limits.
- All FAQ answers are still 40 to 60 words.

## Changes

| File · where | Before | After | Why |
|---|---|---|---|
| home · hero console, booking line | حُجز الأربعاء 4:30 م… | حُجز الموعد الأربعاء 4:30 م… | The verb had no subject. |
| home · console, coding check | التشخيص يتسق مع الخدمة | التشخيص متسق مع الخدمة | A check result reads as a state, not an action. |
| home · console, fix | أرفق رقم الموافقة المسبقة… | أضف رقم الموافقة المسبقة… | You «أضف» (add) a number; you «أرفق» (attach) a document. |
| home · moat layer | عمل المنشأة كما يراه الأطباء | عمل المنشأة بعين الطبيب | Shorter and idiomatic for a chip-row title. |
| home · moat caption | رسم يوضح بنية المنتج، لا يمثل بيانات. | رسم توضيحي لبنية المنتج، وليس بيانات فعلية. | Smoother, and the negation is clearer. |
| home · figures band, heading | لماذا نبدأ من المطالبة | لماذا نبدأ بالمطالبات | Arabic uses «نبدأ بـ»; plural for the category. |
| home · figures band, CHI source | أرقام، نقلاً عن مجلس الضمان الصحي | موقع أرقام، نقلاً عن مجلس الضمان الصحي | «أرقام» (Argaam) alone reads as the word "numbers". |
| home · 71-codes label | …في نفيس، لكل رفض رمز معلن | …في نفيس، فلكل رفض رمز معلن | Adds the missing connector. |
| site · phone error | اكتب رقم جوال سعودي صحيحاً… | اكتب رقم جوال سعودي بصيغة صحيحة… | «صحيحاً» did not agree with «رقم». |
| site · calculatorMessage | لدينا نحو {n}…، بحسب الأرقام التي **أدخلتها** | …التي **أدخلناها** | "We have" followed by "I entered" was a person shift. The English has the same shift ("We… I entered"); the orchestrator may want to align it. |
| claims · calculator follow-up line | بحسب أرقامك، تعود إلى فريقكم… أرسلوا… لكم | بحسب أرقامك، يعود إلى فريقك… أرسل… لك | One register (singular, like the rest of the calculator); verb agreement with «نحو». |
| receptionist · calculator follow-up line | تفوت عيادتكم نحو {n} مكالمة… اطلبوا… وابدؤوا | يفوت عيادتك نحو {n} مكالمة… اطلب… وابدأ | «تفوت عيادتكم مكالمة» reads as "your clinic misses a call" in the wrong sense. «يفوت عيادتك» means "calls escape your clinic". Also one register. |
| receptionist · calculator note | يمكن إيقافه…، وتعود المكالمات إلى فريقكم | يمكنك إيقافه…، فتعود المكالمات إلى فريقك | Singular register; «فـ» marks the consequence. |
| ai-agents · hero note | ويمكن إيقافه في أي وقت وتحويل المكالمات إلى فريقكم | ويمكنكم إيقافه في أي وقت لتعود المكالمات إلى فريقكم | The noun chain read as a calque; this states the result. |
| trust · ISO 27001 FAQ | القائم اليوم: تشفير الاتصال… | والضوابط القائمة اليوم: تشفير الاتصال… | Names what is "in place". FAQ still 40 to 60 words. |
| thanks · "have to hand" heading | لتكون المكالمة مفيدة، جهّز ما يلي | …، جهّزوا ما يلي | Matches the plural list items (تستخدمونها، فريقكم). |
| thanks · e-invoicing item | …إيراداتكم الخاضعة للضريبة 187,500 ريال… 2025 | …الخاضعة لضريبة القيمة المضافة 187,500 ريال… 2025؟ | The same precise term as the Solutions page; it is a question, so it gets «؟». |
| related · claims card | …رمز الرفض المتوقع وطريقة **تصحيحه** | …وطريقة **تصحيحها** | The pronoun refers to the observation (الملاحظة), not the code. |

## Reviewed and left as written

- **home:**
  - console title «يوم عمل في مجمع طبي»
  - the dialect line «أبغى موعد تنظيف أسنان يوم الأربعاء»
  - «أُوقفت قبل الرفع · BE-1-4»
  - «أُرسلت إلى منصة فاتورة وعادت معتمدة»
  - the BE-1-4 check line (official wording)
  - the moat chips
  - «مصمم للاستضافة داخل المملكة»
  - the hero note
  - the FAQ heading «أسئلة شائعة عن نيكسدان»
  - the reworded first FAQ answer
- **claims:**
  - hero «منصة نفيس (NPHIES)»: the bidi is fine because the Latin name sits in brackets mid-sentence
  - calculator note
- **contact:** «المطلوب أربعة حقول فقط، والباقي اختياري». I checked it against `DemoForm.astro`: interest, name, email and organisation are the four required fields, so it is accurate.
- **site:**
  - `headerSecondary`
  - the new required-field errors
  - `submitBy` labels: definite articles, matching the CTA the visitor clicked
  - the `next` microcopy
- **related:**
  - heading «صفحات ذات صلة»
  - the other ten cards. They reuse the Pass 1 terms (وفق قواعد نفيس، للمهام الإدارية، عايشوا).
- **Interest tags** in documentation, patient-follow-up, solutions and the guide: values only, nothing visible to review.

## Flags for the orchestrator

1. **English calculator message:** "We have about {n}… from the figures I entered" mixes "we" and "I". Suggest "…from the figures we entered".
2. **Arabic plural agreement with `{n}`:** «نحو {n} مطالبة» and «{n} مكالمة» are correct for 11 and above and for 1 and 2, but 3 to 10 grammatically take the plural (مطالبات، مكالمات). Either round the calculator figure to at least 11, or let the code pick «مطالبات» or «مكالمات» when 3 ≤ n ≤ 10.
3. **«+13 مليون»** on the home figures band: the same RTL plus-sign check as «+31 مليون» from Pass 1.

---

# Pass 3 (2 December 2026): v2 Arabic (visionary positioning, proof, founders, new solution pages)

## Scope and checks

**Files reviewed** (Arabic values only):
- `pages/home-v2.ts`, `ai-agents-v2.ts`, `solutions-v2.ts`, `about-v2.ts`
- `pages/software.ts`, `it.ts`, `iot.ts`, `founders.ts`
- `proof.ts`, `people.ts`
- the v2 nav, company and footer models in `site.ts`
- the new `related.ts` entries

The `-v2` files had not been renamed when I finished, so all edits went into the `-v2` names.

**Checks after editing:**
- `tsc --noEmit` reports 0 errors in `src/i18n`.
- Every page file loads. `site.ts` now reads `import.meta.env.SITE`, so I checked on a copy with that stubbed.
- All Arabic meta titles are ≤ 60 characters and descriptions 120–155.
- All FAQ answers are still 40–60 words.

## Testimonials (proof.ts)

I checked each Arabic quote against its English source. All four keep the «[الفريق]» bracket convention and are faithful. These are the changes:

| Quote | Before | After | Why |
|---|---|---|---|
| Sirius | …من البداية إلى النهاية. أعفى فريقنا… | …من البداية إلى النهاية. وأعفى فريقنا… | Connector for natural flow; meaning unchanged. |
| Telecom Foundation | غيّر [الفريق] طريقة استخدام فرقنا لنظام Odoo كل يوم. | …لنظام Odoo في عملها اليومي. | In the original, "every day" qualifies how the teams use Odoo. «كل يوم» after the verb read as "changed it every day". |
| Telecom Foundation, role | نائبة الرئيس التنفيذي للموارد البشرية والشؤون الإدارية | النائبة التنفيذية للرئيس للموارد البشرية والشؤون الإدارية | The old wording reads as "Deputy CEO". The new one is the Saudi corporate rendering of EVP (Aramco and SABIC style) and matches the English "EVP HR and Admin". |
| AdvanzaTech | يقودون تواصلنا مع العملاء وجزءاً كبيراً من عملياتنا اليدوية | يقودون تواصلنا مع العملاء، ويتولّون جزءاً كبيراً من عملياتنا اليدوية | «يقودون… عملياتنا» is a calque of "drive our operations". The second verb keeps the English meaning. |
| KobiPal | …وما زالوا شركاءنا التقنيين. فريق… والعمل معه… | …وما زال شريكنا التقني. | The verb was plural, the pronoun singular (معه); now singular throughout. |
| Translation note | مترجم من الإنجليزية | ترجمة عن الإنجليزية | «ترجم عن» is the correct preposition; the label now reads naturally beside each quote. |
| Section heading | بكلمات عملاء الفريق | ماذا قال عملاء الفريق | Calque of "In the words of". |

**Pilot summary.** It is correctly a reported summary (ويقول د. وسام إنها…، بحسب قوله), with no quotation marks. The disclosure «د. وسام شريك مؤسس في نيكسدان، وجرت هذه التجربة في عيادته.» is clear. I changed only «بحسب ما يذكره» to «بحسب قوله».

**Other proof.ts copy:**

| Where | Before | After | Why |
|---|---|---|---|
| Intro | منها الرعاية الصحية في الولايات المتحدة | منها مشاريع في القطاع الصحي الأمريكي | Ungrammatical: "projects, among them healthcare". |
| Figures | قيد التشغيل / مثّل منظومة الذكاء الاصطناعي في باكستان، الرياض | في التشغيل الفعلي / مثّل منظومة الذكاء الاصطناعي الباكستانية في الرياض | Comma-joined place name was English syntax. |
| Featured case | خط مطالبات | مسار آلي لمعالجة المطالبات | «خط مطالبات» is a literal calque of "claims pipeline". Also fixed on Astafa's founder page. |

## Vision and hero lines

| Where | Before | After | Why |
|---|---|---|---|
| home-v2 lead | …ويكتب التوثيق… | …ويكتب مسودات التوثيق… | «يكتب التوثيق» is odd. "Drafts" also keeps the administrative-only rule. |
| home-v2 outcomes | سبب الرفض يُكتشف قبل الرفع. / الملاحظة جاهزة، والطبيب يعتمد. | يُكتشف سبب الرفض قبل رفع المطالبة. / المسودة جاهزة، والاعتماد للطبيب. | Verb-first rhythm; a cleaner pair of clauses. |
| home-v2 claims flagship | كل مطالبة تُفحص… وطريقة تصحيحه | نفحص كل مطالبة… ونبيّن رمز الرفض المتوقع وطريقة التصحيح | Active voice; the pronoun had no clear referent. |
| home-v2 moat band | عربي أولاً، مبني حول أنظمة المملكة، في خدمة تحول القطاع الصحي. | عربي أولاً، ومبني حول أنظمة المملكة، ويخدم تحوّل القطاع الصحي في رؤية 2030. | Was a fragment chain. Now three parallel claims, ending on the Vision 2030 anchor from BRIEF-v2. |
| home-v2 Vision stat | من السكان مستهدف أن يكون لهم… | من السكان هو المستهدف لتغطيتهم بسجل طبي رقمي موحد في رؤية 2030 | Same fix as on the Saudi AI page in Pass 1. |
| home-v2 chips and journey | حساس سلسلة التبريد / فاتورة إلى منصة فاتورة / BE-1-4: صُحّحت | مستشعر سلسلة التبريد / فاتورة مرسلة إلى منصة فاتورة / BE-1-4: تم التصحيح | Formal term; missing participle; the code is masculine, so this avoids the gender clash. «تم التصحيح» also applied on the AI hub. |

**Left as written** (they already read like a confident Saudi tech company):
- the h1 «رعاية صحية أذكى في المملكة: إيرادات محفوظة، ووقت أكثر للمرضى»
- the map caption «توضيحي: رؤيتنا لشبكة رعاية صحية ذكية في المملكة»
- «صُمم في المملكة، للمملكة»
- the assistant dialect lines («أبشر…»، «إيه، زين.»)
- the 997 notice

## Technical terms (IT, IoT, solutions hub, nav)

**IT page:**
- «السحابة» → **«الحوسبة السحابية»** (cloud computing) wherever it names the service: IT description, h1 and tile, the nav item and the related card.
- **«واجهات برمجة تطبيقات (APIs)»** replaces «واجهات ربط» on the integration diagram.
- «السجل الطبي الإلكتروني» (EMR) is spelled out on the solutions hub.
- «أمن المعلومات», «الأمن السيبراني» and «اتفاقية مستوى خدمة» (SLA) are correct and kept.
- The h1 was a noun pile («سحابة وربط أنظمة وأمن ودعم»). It is now a proper list: «الحوسبة السحابية، وربط الأنظمة، والأمن، والدعم الفني».

**IoT page:**
- «مراقبة الآلات مع تعلم الآلة» (a "machine" pun and a calque of "with ML") becomes **«مراقبة المعدات بتعلّم الآلة»**. Saudis say «المعدات» for industrial equipment. The same fix is on the IoT and solutions pages and in related.ts.
- **«ضاغط التكييف»** was wrong for a chiller; a compressor is a different part. It is now **«وحدة التبريد (الشيلر)»**, the term Saudi facility teams use.
- «حساس» becomes «مستشعر» throughout, as in Pass 1.

**site.ts:** company label «السجل التجاري» → «رقم السجل التجاري», because the field holds the CR number.

**Founders:**
- The descriptions said «الشريك المؤسس» (the co-founder), implying only one. They now say «أحد الشركاء المؤسسين لنيكسدان».
- Astafa's line «شريك مؤسس وشريك تقني» is now «شريك مؤسس والشريك التقني», in people.ts and on his page, consistent with About.
- «نضيف بقية التفاصيل قريباً» → «سنضيف…».

**Length fixes** after these changes:
- The Dr Abdul Rahman description was trimmed to «حلول للمنشآت الصحية».
- The IT description now ends «والدعم».
- The IoT description now says «بتعلّم الآلة».

**Reviewed and unchanged:**
- `software.ts` (Pass 1 text, still accurate)
- the about-v2 story and values
- the v2 nav and footer labels (الذكاء الاصطناعي / الحلول / من نحن, the mega-menu lines)
- the WhatsApp button «تواصل معنا عبر واتساب»
- the SCFHS labels

## Flags for the orchestrator

1. **The form interest option «الفوترة الإلكترونية أو حلول الأعمال»** (site.ts) predates v2. Solutions now cover software, IT and IoT. Consider «البرمجيات أو تقنية المعلومات أو إنترنت الأشياء» and the matching English. I left it alone because it changes the option's meaning.
2. **«Sara / سارة» in the pilot** is a product persona name that appears nowhere else on the site. Confirm the owner wants it public. It is not on the forbidden-names list.
3. **The English EVP role** ("EVP HR and Admin") is shorter than the person's full title (it omits Social Welfare). The Arabic mirrors the English. Change both if the client wants her full title.
4. **The about-v2 hero lead** is still the v1 sentence. It reads fine but does not mention IT and IoT; update it if the About page should reflect the broader v2 positioning.
5. **The Lucidya prompt injection** noted in Pass 1 is unrelated to v2; nothing more to do.
