# NEXDAN clinic agreements: structure and drafts

Dec 7, 2026 · Astafa Ali, Finova Solutions

Draft for review by a Saudi-licensed lawyer before use; it is not legal advice.

## Which documents, and when

Sign the data processing agreement (DPA) as its own document, on the same day as a short Pilot and Onboarding Agreement, before any patient data reaches NEXDAN. At go-live, a Services Agreement with an Order Form replaces the pilot agreement, and the same DPA carries on with its annex updated for claim submission.

&#91;embedded content: signing timeline · pilot to go-live\]

The DPA is signed first because the free audit already uses health data; the Services Agreement waits until the Facility has seen its own results.

Why the DPA stands on its own:

- **The law asks for it.** The PDPL makes the facility choose only processors that give the necessary guarantees ([PDPL Art. 8](https://misa.gov.sa/app/uploads/2025/08/PersonalDataProtectionLaw.pdf)), and the Implementing Regulation requires a written controller–processor agreement with set contents ([Implementing Regulation Art. 17, secondary summary](https://governancedocs.com/saudi-pdpl-implementing-regulations/)).
- **It must exist before the free audit.** The audit uses NPHIES rejection data, which is health data, and health data is sensitive data under the PDPL ([DLA Piper](https://www.dlapiperdataprotection.com/index.html?c=SA&t=law)).
- **Different people approve it.** The facility's data protection officer and IT security review the DPA; management and finance review fees and terms.
- **It outlives the commercial deal.** Deletion and confidentiality duties continue after the contract ends.

| Document | When it is signed | What it covers | Who reviews it at the facility |
| --- | --- | --- | --- |
| Mutual NDA (optional) | First meeting, before samples or contracts are shared | Confidentiality only | Legal |
| Pilot and Onboarding Agreement | Onboarding | Free audit, shadow run, live department, success measures, exit | Management, revenue cycle lead |
| Data Processing Agreement, with 3 annexes | Onboarding, same day | Patient data: roles, security, hosting, sub-processors, breaches, deletion | Data protection officer, IT security |
| Services Agreement, with Order Form and SLA | Go-live | Fees, service levels, term, liability | Management, finance, legal |
| NPHIES submission authorisation (schedule to the Services Agreement) | Go-live | The facility authorises NEXDAN to submit NPHIES transactions in its name | Revenue cycle lead, IT |

The alternative is one master agreement signed at onboarding, with the pilot as phase 1 and fees switching on at go-live. It means fewer signatures, but it asks a hospital to approve 12-month fee terms before it has seen any results, which procurement teams usually resist for a free pilot.

## Draft 1: Pilot and Onboarding Agreement

**Parties.** NEXDAN \[legal name\], CR \[number\], \[address\] ("NEXDAN"); and \[facility legal name\], CR \[number\], Ministry of Health licence \[number\], \[address\] ("the Facility").

1. **Purpose.** The Facility will test NexClaim on its own claims before deciding whether to use it. Nothing in this agreement obliges the Facility to buy anything.
2. **Pilot stages.**
   1. Free rejection audit, 2 weeks: NEXDAN analyses the Facility's last 3 months of NPHIES rejections and reports what was lost, why, and what was preventable.
   2. Shadow run, 4 weeks: NexClaim checks new claims alongside the Facility's team. No claim is changed or submitted by NEXDAN.
   3. Live in one department, up to 6 weeks: the Facility's team uses NexClaim's recommendations, and results are measured against the audit baseline.
   4. The parties may agree in writing to shorten, extend or skip a stage.
3. **Scope.** The departments and claim types are listed in the Schedule. They are chosen from the audit's findings, where the Facility's losses are largest (for example, outpatient claims, or inpatient stay extensions and prior authorisations).
4. **What the Facility provides.**
   1. Exports of its claims, NPHIES responses and, where agreed, the clinical notes needed for the scope, as set out in the DPA.
   2. Named contacts: a revenue cycle lead, an IT contact for a few hours a week, and its NPHIES champion.
   3. Its price lists and payment terms with each insurer in scope, if underpayment checks are included.
5. **What NEXDAN provides.** The audit report, a weekly pilot report, a live dashboard, and a final report against the success measures in clause 9.
6. **Fees.** No fees are charged for any pilot stage. \[Partners to confirm that the live stage is free.\]
7. **Patient data.** All personal data is handled under the Data Processing Agreement signed with this agreement. For the audit, the Facility removes patient names, national ID or Iqama numbers and file numbers from exports wherever the analysis does not need them.
8. **Decisions stay with the Facility.**
   1. Clinical decisions belong to the Facility's practitioners. Billing and coding decisions belong to the Facility's staff, who approve every claim during the pilot.
   2. NexClaim is administrative software. It does not diagnose, recommend treatment or decide whether a patient needs care.
   3. NEXDAN will never suggest a code, service, quantity or justification that the medical record does not support, and may refuse any request to do so.
9. **Success measures.** First-pass acceptance rate, rejected value a month, rejections prevented, value recovered from the backlog, and staff rework time. Rates are measured by value, on first submission to NPHIES, for claims with a first NPHIES response within 30 days, over the same departments and claim types as the baseline.
10. **Confidentiality.** Each party keeps the other's confidential information secret and uses it only for the pilot. Patient information is also protected by the DPA and by the confidentiality duties of healthcare practitioners.
11. **Ownership.** The Facility owns its data and the reports made from it. NEXDAN owns NexClaim, its software and its general rules library. NEXDAN may use anonymised, aggregated statistics to improve its general rules only with the Facility's written consent.
12. **Ending the pilot.** Either party may end the pilot at any time with 7 days' written notice. At the end, the Facility decides whether to go live. If it does not, it owes nothing, keeps the audit findings, and its data is returned and deleted under the DPA.
13. **Liability.** Each party's total liability under this agreement is capped at SAR \[amount\]. The cap does not apply to fraud, wilful misconduct or gross negligence, or to NEXDAN's breach of the DPA. \[Proposed; the lawyer sets the amount.\]
14. **General.** Saudi law governs. Disputes go to \[the competent Saudi courts / arbitration under the Saudi Center for Commercial Arbitration rules, seated in Riyadh, in Arabic\]. The agreement is signed in Arabic and English; if they differ, the Arabic text prevails. It may be signed electronically.

**Schedule:** departments and claim types in scope; named contacts; stage start dates; data to be exported.

## Draft 2: Data Processing Agreement

Between the Facility ("the Controller") and NEXDAN ("the Processor"), under the Personal Data Protection Law (PDPL) and its Implementing Regulation.

1. **Roles.** The Facility is the controller of all patient and staff personal data processed for NexClaim. NEXDAN is its processor and processes that data only for the Facility.
2. **Details of processing.** The purpose, the categories of data and data subjects, and the duration are set out in Annex 1.
3. **Instructions.** NEXDAN processes personal data only on the Facility's documented instructions: this agreement, the Pilot or Services Agreement, and written instructions from the Facility's named contacts. NEXDAN does not use the data for any other purpose. If NEXDAN believes an instruction breaks the law, it tells the Facility and may pause that processing.
4. **Minimum data and minimum access.** NEXDAN processes only the data needed for the agreed scope. Access is limited to the fewest NEXDAN personnel needed, each named in an access list, trained, and bound by written confidentiality that continues after their role ends.
5. **Security.** NEXDAN applies the organisational, administrative and technical measures in Annex 2, and keeps them aligned with the National Cybersecurity Authority's controls for private-sector entities that apply to it.
6. **Location of data.** All personal data is stored and processed inside the Kingdom, on a cloud provider registered with the Communications, Space and Technology Commission (CST). No personal data is transferred outside the Kingdom, or accessed from outside it, without the Facility's prior written consent and full compliance with the Regulation on Personal Data Transfer Outside the Kingdom, including any required safeguards and risk assessment.
7. **Sub-processors.** The sub-processors in Annex 3 are approved on signature. NEXDAN gives the Facility at least 30 days' written notice before adding or replacing a sub-processor, and the Facility may object on reasonable grounds. Each sub-processor is bound by written terms that protect the data at least as well as this agreement, and NEXDAN remains responsible for them.
8. **Breaches.**
   1. NEXDAN tells the Facility without undue delay, and within 24 hours of becoming aware, of any breach, damage or unlawful access affecting the Facility's personal data.
   2. The notice gives what the Facility needs for its own 72-hour notice to SDAIA: what happened and when; the categories and approximate numbers of data subjects and records; likely effects; measures taken or planned; and a contact person. Missing details follow as soon as they are known.
   3. NEXDAN does not notify SDAIA or patients itself unless the law requires it or the Facility asks it to.
9. **Helping the Facility meet its duties.** NEXDAN forwards any request from a patient or other data subject within 3 business days and helps the Facility answer it within the legal period. It also helps with impact assessments, records of processing, and requests from SDAIA or other authorities.
10. **AI and model training.** NEXDAN does not use the Facility's personal data to train or improve any model used for another client. It may create anonymised, aggregated statistics only with the Facility's written consent; anonymisation must make re-identification impossible.
11. **Records and checks.** NEXDAN keeps records of the processing it carries out for the Facility. Once a year, with 30 days' notice, the Facility may check NEXDAN's compliance itself or through an independent assessor, or accept an independent security report instead.
12. **End of processing.** Within 30 days of the agreement ending, NEXDAN returns the Facility's personal data in a standard, commonly used format, then destroys all copies, including backups, and confirms the destruction in writing. Data the law requires NEXDAN to keep is kept only for that purpose and period.
13. **Liability and precedence.** Liability is governed by the Pilot or Services Agreement. On any matter of personal data, this agreement prevails over the others.
14. **Term.** This agreement lasts as long as NEXDAN processes the Facility's personal data, and clauses 4, 8, 12 and 13 survive its end.

**Annex 1: details of processing**

|  | Pilot | Go-live |
| --- | --- | --- |
| Purpose | Rejection audit, shadow checks and live checks of claims in scope | Preparing, checking and submitting NPHIES transactions; rejection and payment follow-up; reporting |
| Data subjects | Patients and insured members; Facility practitioners and staff | Same |
| Patient data | Claim lines, ICD-10-AM and service codes, amounts, insurer, NPHIES responses; patient identifiers removed wherever the analysis allows | Identifiers needed for submission (name, national ID or Iqama, file number, insurer membership); diagnoses, services, relevant clinical notes, prior authorisations, NPHIES responses, payments |
| Staff data | Names, roles, work email of users | Same |
| Sensitive data | Health data | Health data |
| Duration | The pilot, plus the return and deletion period | The Services Agreement term, plus the return and deletion period |

**Annex 2: security measures.** Encryption in transit (TLS 1.2 or later) and at rest (AES-256); role-based, least-privilege access with multi-factor sign-in; a log of every access to patient data, available to the Facility on request; hosting inside the Kingdom; tested backups and recovery; regular vulnerability scanning and patching; staff confidentiality and data protection training; a written incident response plan.

**Annex 3: approved sub-processors.**

| Sub-processor | Service | Location of data | Access to identifiable patient data |
| --- | --- | --- | --- |
| \[Cloud provider, CST-registered\] | Hosting | \[KSA region\] | Infrastructure only |
| Finova Solutions (technical partner) | Software development and support | No data stored | \[None, or anonymised data only, or approved remote access: to decide\] |

## Draft 3: Services Agreement (go-live)

Signed with an Order Form (modules, departments, fees) and an SLA schedule. The DPA continues, with Annex 1 moved to its go-live column.

1. **Services.** NEXDAN provides the NexClaim modules, departments and claim types listed in the Order Form.
2. **Authority to submit to NPHIES.**
   1. The Facility authorises NEXDAN to prepare and submit NPHIES transactions in the Facility's name, under the Facility's NPHIES provider registration and security certificate, for the scope in the Order Form.
   2. The Facility remains the provider of record and is responsible for its claims. NEXDAN submits only claims approved by the Facility's staff, or claims that meet automatic-submission rules the Facility has set in writing for named claim types and insurers.
   3. The Facility keeps an NPHIES champion and its own NPHIES access, and may withdraw this authority at any time with written notice.
   4. NEXDAN keeps the security certificate in encrypted storage, uses it only for the Facility's transactions, and returns or destroys it when the authority ends.
3. **Claim integrity.** NEXDAN prepares claims only from the Facility's medical and billing records. It will not add, change or justify a code, service or quantity the record does not support, and may refuse any instruction to do so.
4. **Facility responsibilities.** Accurate and complete medical records; its contracts and price lists with each insurer in scope; timely approvals; named contacts; and its own licences and NPHIES registration.
5. **Fees.**
   1. As in the Order Form, either a flat monthly fee or the pay-on-results option.
   2. Pay-on-results: half the flat fee plus 5% of rejections prevented, capped at twice the flat fee. Rejections prevented = (baseline first-submission rejection rate minus the month's first-submission rejection rate) × the value of claims submitted that month, measured as in Draft 1, clause 9, from NPHIES responses both parties can check.
   3. Prices exclude VAT, which is added at the applicable rate (currently 15%). NEXDAN issues ZATCA-compliant electronic tax invoices monthly, payable within 30 days.
6. **Service levels.** 99.5% monthly availability, excluding announced maintenance and outages of NPHIES itself; a first response within one working hour for issues that stop claims; fee credits for missed levels, capped at \[x\]% of the month's fee.
7. **Term and exit.** 12 months from go-live, renewing for 12 months unless either party gives 60 days' notice. The Facility may also exit with 60 days' notice if the agreed measures are not met for \[two\] consecutive months. Either party may end the agreement for a material breach not fixed within 30 days of notice. On exit, NEXDAN helps move submission back to the Facility or its chosen provider, and data is returned and deleted under the DPA.
8. **Liability.**
   1. Each party's total liability is capped at the fees paid in the 12 months before the claim.
   2. Neither party is liable for lost profit or indirect loss.
   3. The cap and exclusions do not apply to fraud, wilful misconduct or gross negligence, or to NEXDAN's breach of the DPA. \[Proposed; the lawyer confirms.\]
   4. NEXDAN is not responsible for an insurer's medical or coverage decision, only for errors caused by its software or its staff. If NPHIES or an insurer rejects a claim because of a NexClaim error, NEXDAN fixes it within one working day.
9. **Ownership and confidentiality.** As in Draft 1, clauses 10 and 11.
10. **Compliance.** Each party complies with the PDPL, the cybersecurity controls that apply to it, and the Facility's NPHIES and insurer obligations. NexClaim remains administrative software and is not used to diagnose or recommend treatment.
11. **AI governance.** For the AI features in NexClaim, NEXDAN:
    1. Assesses the risks of each AI feature before release, in line with SDAIA's AI Risk Assessment Framework, and gives the Facility a summary.
    2. Follows SDAIA's AI Ethics Principles. Every AI finding shows the rule, code or line of the note behind it, so staff can check it.
    3. Keeps people in charge: claims go out only as set in clause 2.
    4. Monitors accuracy after release, alerts both parties if it falls below the threshold in the Order Form, and keeps model versions so any result can be traced to the model that produced it.
    5. Keeps automated logs of AI recommendations, approvals and overrides, available to the Facility.
    6. Reports AI performance against the indicators in the Order Form at least quarterly.
    7. Tracks the licences of third-party models and tools it uses, and lists any model provider that receives the Facility's data as a sub-processor in DPA Annex 3.
12. **General.** Saudi law; disputes to \[the competent Saudi courts / Saudi Center for Commercial Arbitration, Riyadh, in Arabic\]; Arabic text prevails; electronic signature allowed; on personal data the DPA prevails, otherwise the Order Form prevails over these terms.

## What each clause rests on

Every data clause traces to the PDPL or its regulations; the commercial clauses follow Saudi contract, tax and arbitration law. Where a source is a law firm's summary rather than the official text, the table says so; the official Implementing Regulation PDF on sdaia.gov.sa could not be opened from here, so the lawyer should check those article numbers against it.

| Clause | What the law or rule says | Source |
| --- | --- | --- |
| DPA 1 to 3: roles and instructions | The controller "shall only select Processors providing the necessary guarantees" (PDPL Art. 8). A processor that goes beyond the controller's instructions is treated as a controller | [PDPL text (MISA)](https://misa.gov.sa/app/uploads/2025/08/PersonalDataProtectionLaw.pdf); [Baker McKenzie](https://resourcehub.bakermckenzie.com/en/resources/global-data-and-cyber-handbook/emea/saudi-arabia/topics/data-processors) |
| DPA 2, 7, 11: written agreement, sub-processors, checks | Implementing Regulation Art. 17: the agreement states purpose, data categories and duration; sub-processors need the controller's prior acceptance; the controller assesses the processor periodically | [GovernanceDocs summary (secondary)](https://governancedocs.com/saudi-pdpl-implementing-regulations/) |
| DPA 4 and Pilot 7: minimum data and access | Data limited "to the minimum amount necessary" (Art. 11); access to health data restricted "to the minimum number of employees" (Art. 23); confidentiality continues after a person's role ends (Art. 41) | [PDPL text (MISA)](https://misa.gov.sa/app/uploads/2025/08/PersonalDataProtectionLaw.pdf) |
| DPA 5 and Annex 2: security | Controllers must apply "all the necessary organizational, administrative and technical measures" (Art. 19). NCA's controls for private entities that are not critical infrastructure (NCNICC-1:2025) are mandatory for organisations with 6 or more staff or SAR 3M+ revenue | [PDPL text (MISA)](https://misa.gov.sa/app/uploads/2025/08/PersonalDataProtectionLaw.pdf); [CMS on NCNICC-1:2025](https://cms.law/en/are/legal-updates/kingdom-of-saudi-arabia-issues-new-cybersecurity-controls-for-the-private-sector) |
| DPA 6: data stays in the Kingdom | Transfers abroad need a permitted purpose and, outside SDAIA-approved countries, safeguards such as SDAIA's standard contractual clauses; sensitive data sent abroad on a continuous basis needs a risk assessment. Access from abroad to data stored in KSA can count as a transfer. SDAIA's October 2026 draft amendments would require controllers to store personal data in KSA | [PwC on the Transfer Regulation](https://www.pwc.com/m1/en/media-centre/2024/documents/PDPL-Part-3-EN-2nd-Edition.pdf); [Mayer Brown on the SCCs](https://www.mayerbrown.com/en/insights/publications/2024/10/updates-to-saudi-arabias-personal-data-protection-regulations-sccs-guidelines-and-more); [Clyde & Co, draft amendments](https://www.clydeco.com/en/insights/2026/10/sdaia-publishes-draft-amendments-to-the-pdpl) |
| DPA 6: CST-registered cloud | Cloud providers serving Saudi customers must register with the regulator; customers must be told in advance if data leaves KSA; providers cannot exclude liability for losing customer data through their own negligence | [Simmons & Simmons on the Cloud Computing Regulatory Framework](https://www.simmons-simmons.com/en/publications/ckoa7fjnm7xwt0985ocg0u0jy/cloud-computing-regulatory-framework-ccrf-in-saudi-arabia) |
| DPA 8: breach notice | The controller notifies SDAIA within 72 hours of becoming aware, with set contents, and notifies patients without undue delay where harm is likely. Our 24-hour notice to the Facility leaves it time to meet that | [DLA Piper](https://www.dlapiperdataprotection.com/index.html?c=SA&t=law); [GovernanceDocs (Art. 24, secondary)](https://governancedocs.com/saudi-pdpl-implementing-regulations/) |
| DPA 9: patient requests, impact assessments | Requests answered within 30 days, extendable once; an impact assessment is required when processing sensitive data, and a copy goes to processors | [GovernanceDocs (Arts. 3 and 25, secondary)](https://governancedocs.com/saudi-pdpl-implementing-regulations/) |
| DPA 10: AI training and anonymisation | Anonymisation must be irreversible to take data outside the PDPL; the PDPL applies when AI systems are trained on personal data; SDAIA's AI Ethics Principles apply to anyone developing or deploying AI | [GovernanceDocs (Art. 9, secondary)](https://governancedocs.com/saudi-pdpl-implementing-regulations/); [Chambers 2026](https://chambers.com/practice-guides/guides/data-protection-privacy-2026/saudi-arabia/law-and-practice) |
| DPA 11: records | Records of processing are kept during processing and for five years after | [GovernanceDocs (Art. 33, secondary)](https://governancedocs.com/saudi-pdpl-implementing-regulations/) |
| DPA 12: return and destruction | Data is destroyed when no longer needed for its purpose (PDPL Art. 18), including backups; cloud providers must return customer data in a common format on request | [PDPL text (MISA)](https://misa.gov.sa/app/uploads/2025/08/PersonalDataProtectionLaw.pdf); [Simmons & Simmons](https://www.simmons-simmons.com/en/publications/ckoa7fjnm7xwt0985ocg0u0jy/cloud-computing-regulatory-framework-ccrf-in-saudi-arabia) |
| Why the DPA matters | Breaches can bring fines up to SAR 5M; disclosing sensitive data to harm someone or for gain carries up to 2 years' prison or SAR 3M | [PDPL Arts. 35 and 36 (MISA)](https://misa.gov.sa/app/uploads/2025/08/PersonalDataProtectionLaw.pdf) |
| Pilot 8 and Services 10: administrative software only | Software "intended solely for administrative or communication support", such as scheduling and billing, is generally not a medical device; a clinical decision support system that generates alerts for intervention is | [SFDA MDS-G27, Aug 2025](https://sfda.gov.sa/sites/default/files/2026-08/MDS-G027.pdf) |
| Pilot 10: patient confidentiality | Practitioners must keep information from their practice confidential, with listed exceptions such as the patient's written consent or a court order | [Law of Practicing Healthcare Professions, Art. 21](https://www.moh.gov.sa/en/Ministry/Rules/Documents/Law-of-Practicing-Healthcare-Professions.pdf) |
| Services 2: NPHIES authority | Each facility connects with its own NPHIES facility ID and security certificate and names an NPHIES champion; claims flow through NPHIES to the insurer or its administrator | [Bonami NPHIES checklist](https://www.bonamisoftware.com/blog-nphies-checklist); [Al Tamimi on CHI claims procedures](https://turtl.tamimi.com/story/chi-claims-procedures-in-ksa) |
| Pilot 8.3 and Services 3: claim integrity | The Insurance Authority is building legislative measures against health insurance fraud with criminal investigation agencies (Aug 2025) | [Middle East Insurance Review](https://meinsurancereview.com/News/ViewNewsLetterArticle/id/92480/Type/MiddleEast/Saudi-Arabia-Regulator-plans-legislative-measures-to-combat-health-insurance-fraud) |
| Services 5: VAT and invoices | Standard VAT rate 15%; tax invoices to VAT-registered businesses carry set fields, a QR code and Arabic; e-invoices through a ZATCA-compliant solution | [ZATCA invoicing guideline](https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Tax-Invoicing-and-Records-under-VAT-Provisions.pdf); [ZATCA e-invoicing](https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/What-is-e-invoicing.aspx) |
| Pilot 13 and Services 8: liability caps | Saudi courts generally enforce caps and exclusions between businesses under the Civil Transactions Law, but not for fraud, wilful misconduct or gross negligence; lost-profit exclusions are common | [CMS on liability limits](https://cms.law/en/int/expert-guides/limitations-and-exclusions-of-liability-in-b2b-contracts/saudi-arabia) |
| General: arbitration and language | Arbitration Law (Royal Decree M/34, 2012): agreements must be in writing; proceedings are in Arabic unless agreed otherwise; SCCA Rules updated May 2023 | [CMS arbitration guide](https://cms.law/en/int/expert-guides/cms-expert-guide-to-international-arbitration/saudi-arabia) |
| General: electronic signature | Electronic signatures are valid for commercial contracts under the Electronic Transactions Law (Royal Decree M/18, 2007); certificate-backed signatures carry the most weight | [Latham & Watkins](https://www.lw.com/people/admin/upload/SiteAttachments/Understanding-the-Enforceability-and-Admissibility-of-Electronic-Signatures-in-Saudi-Arabias-Evolving-Legal-System.pdf) |
| Services 11: AI governance | SDAIA's AI Adoption Framework (2025) recommends contracts with clear clauses on intellectual property, privacy and liability for AI systems (s. 3.2.1); risk assessments aligned with SDAIA's AI Risk Assessment Framework (s. 3.2.2); documented PDPL compliance checks (s. 3.2.3); automated audit logs (s. 4.1.3); monitoring for accuracy drops and drift after deployment (s. 5.1.1); and KPIs with quarterly reviews (s. 3.1.2). It is guidance, not binding regulation, but hospitals adopting AI will be asked to show it | [SDAIA AI Adoption Framework](https://sdaia.gov.sa/en/SDAIA/about/Files/AIAdoptionFramework.pdf) |

Commercial choices that no law sets, and that the partners decide: the 2-, 4- and 6-week pilot stages, the 24-hour breach notice to the Facility, 30 days for return and deletion, 3 business days to forward patient requests, the fees and pay-on-results formula, 99.5% availability, the 12-month term and 60-day exit.

## Open questions for the partners and the lawyer

- [ ] **NPHIES submission in the Facility's name:** does a software company submitting for a facility need its own approval from CHI or NPHIES, or is the facility's registration and written authority enough? Dr Wisam or Dr Abdul Rahman to ask CHI before Draft 3 is used.
- [ ] **Finova's access to patient data:** if the Pakistan team can open identifiable patient data, that is a transfer outside the Kingdom and needs SDAIA's safeguards and a risk assessment. Decide between no access, anonymised data only, or approved remote access, and fill in Annex 3.
- [ ] **Hosting provider:** choose a CST-registered cloud provider with a KSA region and name it in Annex 3.
- [ ] **Draft PDPL amendments:** SDAIA's consultation closed on 5 November 2026. Recheck the final text for data localisation, the 72-hour notice and registration before signing the first client.
- [ ] **NEXDAN's own compliance:** register NEXDAN on SDAIA's national register if required, name a person responsible for data protection, and confirm which NCA category NEXDAN falls into.
- [ ] **Liability:** set the pilot cap amount, and decide whether NEXDAN can accept uncapped liability for its own data breaches. If yes, get cyber and professional indemnity insurance first.
- [ ] **Free live stage:** confirm that all three pilot stages are free.
- [ ] **Disputes:** choose Saudi courts or SCCA arbitration.
- [ ] **Arabic text:** have the Arabic version drafted by the lawyer, since it prevails.
- [ ] **Electronic signature:** choose a certificate-backed signing platform.
- [ ] **Official article numbers:** check the Implementing Regulation articles cited from secondary summaries (Arts. 3, 9, 17, 24, 25, 33) against SDAIA's official text.
- [ ] **Outside AI models:** if NexClaim sends patient data to an AI model hosted outside the Kingdom (for example, a commercial language model API), that is a transfer abroad of health data. Use a model hosted in KSA, send only de-identified text, or meet the transfer rules, and list the provider in DPA Annex 3.
- [ ] **SDAIA AI documents:** obtain SDAIA's AI Risk Assessment Framework and AI Ethics Principles and Controls, which the Adoption Framework points to, and run NexClaim's first risk assessment before the pilot.

## Sources

Official texts:

- [Personal Data Protection Law, English text (MISA)](https://misa.gov.sa/app/uploads/2025/08/PersonalDataProtectionLaw.pdf)
- [SFDA Guidance on Digital Health Products, MDS-G27 (Aug 2025)](https://sfda.gov.sa/sites/default/files/2026-08/MDS-G027.pdf)
- [Law of Practicing Healthcare Professions (Ministry of Health)](https://www.moh.gov.sa/en/Ministry/Rules/Documents/Law-of-Practicing-Healthcare-Professions.pdf)
- [ZATCA Guideline for Tax Invoicing and Records](https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Tax-Invoicing-and-Records-under-VAT-Provisions.pdf)
- [ZATCA: what is e-invoicing](https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/What-is-e-invoicing.aspx)
- [SDAIA: Artificial Intelligence Adoption Framework (2025)](https://sdaia.gov.sa/en/SDAIA/about/Files/AIAdoptionFramework.pdf)

Law firm and expert summaries:

- [GovernanceDocs: PDPL Implementing Regulation, article by article](https://governancedocs.com/saudi-pdpl-implementing-regulations/)
- [DLA Piper: data protection in Saudi Arabia](https://www.dlapiperdataprotection.com/index.html?c=SA&t=law)
- [Baker McKenzie: data processors in Saudi Arabia](https://resourcehub.bakermckenzie.com/en/resources/global-data-and-cyber-handbook/emea/saudi-arabia/topics/data-processors)
- [Clyde & Co: SDAIA draft amendments to the Implementing Regulation (Oct 2026)](https://www.clydeco.com/en/insights/2026/10/sdaia-publishes-draft-amendments-to-the-pdpl)
- [PwC: PDPL series part 3, transfers outside the Kingdom](https://www.pwc.com/m1/en/media-centre/2024/documents/PDPL-Part-3-EN-2nd-Edition.pdf)
- [Mayer Brown: transfer regulation and standard contractual clauses](https://www.mayerbrown.com/en/insights/publications/2024/10/updates-to-saudi-arabias-personal-data-protection-regulations-sccs-guidelines-and-more)
- [Chambers: Data Protection & Privacy 2026, Saudi Arabia](https://chambers.com/practice-guides/guides/data-protection-privacy-2026/saudi-arabia/law-and-practice)
- [CMS: NCA cybersecurity controls for the private sector](https://cms.law/en/are/legal-updates/kingdom-of-saudi-arabia-issues-new-cybersecurity-controls-for-the-private-sector)
- [Simmons & Simmons: Cloud Computing Regulatory Framework](https://www.simmons-simmons.com/en/publications/ckoa7fjnm7xwt0985ocg0u0jy/cloud-computing-regulatory-framework-ccrf-in-saudi-arabia)
- [CMS: limitation and exclusion of liability in Saudi B2B contracts](https://cms.law/en/int/expert-guides/limitations-and-exclusions-of-liability-in-b2b-contracts/saudi-arabia)
- [CMS: international arbitration in Saudi Arabia](https://cms.law/en/int/expert-guides/cms-expert-guide-to-international-arbitration/saudi-arabia)
- [Latham & Watkins: electronic signatures in Saudi Arabia](https://www.lw.com/people/admin/upload/SiteAttachments/Understanding-the-Enforceability-and-Admissibility-of-Electronic-Signatures-in-Saudi-Arabias-Evolving-Legal-System.pdf)
- [Al Tamimi: CHI claims procedures](https://turtl.tamimi.com/story/chi-claims-procedures-in-ksa)
- [Bonami Software: NPHIES checklist](https://www.bonamisoftware.com/blog-nphies-checklist)
- [Middle East Insurance Review: regulator plans measures against health insurance fraud (Aug 2025)](https://meinsurancereview.com/News/ViewNewsLetterArticle/id/92480/Type/MiddleEast/Saudi-Arabia-Regulator-plans-legislative-measures-to-combat-health-insurance-fraud)
