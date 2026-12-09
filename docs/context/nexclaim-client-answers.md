# NexClaim: answers to client questions

Dec 3, 2026 · Astafa Ali, Finova Solutions

NexClaim prepares every insurance claim, checks it against NPHIES and insurer rules, submits it to NPHIES in your hospital's name, and follows up anything rejected. It is new to the Saudi market: your hospital would be one of its first pilot sites. We say that plainly because the rest of these answers depend on it.

Where an answer is a term we offer, rather than a fact, it is marked as **proposed**: final terms go in the pilot agreement. Answers follow your 38 questions, grouped by topic; the question numbers match your list.

## Track record and pilots

**Q1. Has it been tested anywhere? Are there real results or a pilot elsewhere?** Not yet in a Saudi hospital, and we do not have rejection results to quote. The engineering team behind NexClaim built and runs a claims pipeline for Sirius Solutions Global, a US medical billing company serving about 400 clinics: claims are tracked from eligibility to payment, and an insurance verification agent completes about 50 checks a day, up from about 20 by hand. That is the team's track record, not NexClaim's. Your pilot would produce NexClaim's first Saudi results, measured on your own claims.

**Q33. Has it been tried at another hospital?** No. The free rejection audit and the pilot (Q18) exist so you can judge it on your data before paying anything.

## How NexClaim works

Each claim goes through six steps, from the visit to the payment:

1. The visit is recorded in your HIS as today: diagnosis, services and the doctor's note.
2. NexClaim drafts the claim and its codes (ICD-10-AM and the Saudi Billing System), linking each code to the line of the note that supports it.
3. It checks the claim against NPHIES and insurer rules, and predicts whether that insurer would reject it and with which NPHIES code.
4. Your billing officer sees the issues and suggested fixes, and approves or edits. Clean claims can be approved in bulk.
5. NexClaim submits the claim to NPHIES in your hospital's name and tracks the response.
6. If a claim is rejected or underpaid, NexClaim reads the response, fixes what it can, and resubmits it or drafts the appeal for your approval.

**What the AI adds to the rules.** Rules catch known errors. The AI handles what rules cannot:

- It builds the claim from the clinical record, so missing documentation is found before the claim exists, not after the insurer rejects it.
- It learns each insurer's behaviour from every NPHIES response your hospital receives: which codes, services and documents each one rejects.
- It drafts prior-authorisation requests with the clinical justification taken from the note, and flags those likely to be refused.
- It checks every payment against your contract prices and flags underpayments.
- Saudi doctors on the NEXDAN team review the hard cases, and their decisions teach the model.

**Q2. How does it predict a rejection? Coding only, or medical reports as well?** Both, plus a prediction for each insurer. It checks eligibility, prior approval (present, valid, matching the service), coding consistency (ICD-10-AM, ACHI and the Saudi Billing System), benefits and limits, duplicates, and documentation. On documentation, it reads the visit note and checks that it supports the codes billed: chief complaint, findings, vital signs and the reason for each service. NPHIES publishes 71 rejection reason codes; each check maps to the codes it prevents. On top of the rules, a model trained on NPHIES responses estimates how likely each insurer is to reject the claim, and why.

**Q3. Can it mine our backlog of already-rejected claims for appeals worth pursuing?** Yes, and this is usually the fastest return. It sorts past rejections by reason, insurer and value, flags those still within the resubmission or appeal window, and drafts the correction or appeal for your team to approve, then resubmits it through NPHIES. Windows differ by insurer contract, so we read yours rather than assume one.

**Q4. Does it cover all claim types (consultations, lab, radiology, interventional and surgical procedures)?** The pilot starts with outpatient consultations, lab and radiology, where volume and repeat errors are highest. Interventional and surgical procedures, including inpatient (institutional) claims, follow once the outpatient checks are proven on your data. They need more case-specific rules, such as operative notes and packages, so we stage them deliberately. **Proposed** scope; we can agree a different order.

**Q5. Does it learn from our hospital's data, or use general rules?** Both. A general rules library covers NPHIES, CHI and coding standards. On top of it, NexClaim learns your own rejection patterns by insurer, department, doctor and service from your history. Your data is used only for your hospital: it never trains a model used for another client without your written consent.

**Q6. Who reviews recommendations before they are adopted? Can NexClaim submit to NPHIES directly, without your team?** Yes, NexClaim submits to NPHIES directly, in your hospital's name, so no claim is re-entered in another system. You choose how much your team reviews. During the pilot, your billing team approves every claim. After that, you can switch on automatic submission for routine claim types, such as outpatient consultations with a given insurer, once the pilot has shown NexClaim's accuracy on them. Claims that fail a check or carry a high rejection risk always go to a person. Every submission is logged with who or what approved it.

**Q9. What if our team disagrees with a recommendation?** Your team's decision stands. The override is logged with a reason, and repeated overrides on the same rule trigger a review of that rule with your billing lead. Later, the reports show whether the claims sent against the recommendation were paid or rejected.

**Q27. Does it need a learning period on our data first?** The rules work from day one. Insurer- and doctor-specific patterns sharpen over the first four to eight weeks, which is why the pilot starts by running alongside your team without changing anything (Q18).

**Q30. How is it updated when regulations change?** We track CHI circulars, NPHIES releases and coding version changes, such as SBS updates. Each change is tested on past claims before release, and you get a short note on what changed and when it takes effect.

## Results and reporting

**Q7. How is success measured after go-live?** Against the baseline from your own rejection audit, on five measures:

| Measure | What it shows |
| --- | --- |
| First-pass acceptance rate | Share of claims paid without rework |
| Rejected value, SAR a month | Money held back, by reason and insurer |
| Rejections prevented | Issues caught before submission, by NPHIES code |
| Backlog recovered, SAR | Value won back from past rejections |
| Rework time | Staff hours spent on corrections |

**Q8. Periodic reports or a live dashboard?** Both: a live dashboard for your billing and finance leads, a weekly report during the pilot, and a monthly report with the five measures above after go-live.

**Q31. Why do we need this if we already review claims manually?** Manual review checks a sample, under time pressure, against rules people have to remember. NexClaim checks every claim against every rule in seconds, and points your reviewers to the few that need them. Your team keeps the judgment; it stops spending it on the routine.

**Q32. How is it different from general-purpose AI tools?** General tools do not know NPHIES codes, Saudi insurer rules, ICD-10-AM or SBS, and they cannot submit to NPHIES. NexClaim is built for that one job: it writes the claim from your clinical record, learns from every NPHIES response your hospital receives, keeps your data in the Kingdom, and gives each finding with the rule and rejection code behind it, so your team can verify it.

**Q34. Why a local company over a large international one?** NexClaim is built for NPHIES and Saudi insurers specifically, works in Arabic and English, is designed for hosting inside the Kingdom, and is led by Saudi doctors who know claims work from inside the clinic. You also get direct access to the people who build it, and terms that let you prove it before you commit.

**Q35. What if the rejection rate does not improve?** Then you should not keep paying for it. If the pilot does not improve first-pass acceptance against your baseline, you leave with no fee and keep the audit findings. After go-live, the pay-on-results option (Q19) keeps your cost tied to the rejections actually prevented.

## Integration and data

**Q10. Is our HIS supported?** Please tell us which HIS and version you run, and we will confirm. The pilot needs no integration: it works from exports of your claims and NPHIES responses. For go-live, NexClaim reads claim data from your HIS (through an API, HL7 messages or a scheduled export) and becomes your route to NPHIES for the departments in scope, in place of your HIS module or clearing house.

**Q11. How long does integration take, and will it cause downtime?** No downtime. Departments move to NexClaim one at a time, and your current submission route stays in place until NexClaim's NPHIES connection has passed NPHIES activation testing for your hospital. The HIS link usually takes four to eight weeks, depending mostly on the HIS vendor's schedule; activation testing is scheduled with NPHIES.

**Q12. Does it need historical data?** Three months of NPHIES rejections is enough for the free audit. Six to twelve months of claims and responses gives better insurer- and doctor-specific patterns, but it is not required to start.

**Q26. Do we need a dedicated technical team for integration?** No team, only a few named people: an IT contact for a few hours a week while the HIS link is built (about four to eight weeks); your NPHIES champion, who holds the NPHIES Academy certificate, for activation testing; and a billing lead who reviews findings with us during the pilot.

## Security, data and compliance

**Q13. Has it been audited or certified by official bodies (SDAIA, CHI)?** No, not yet, and we will not imply otherwise. Before NexClaim submits live claims for you, its NPHIES connection must pass NPHIES activation and conformance testing for your hospital, and we share the results with you. NexClaim works to the Personal Data Protection Law (PDPL), which SDAIA enforces. Software that only supports billing and administration is outside SFDA's medical-device rules (SFDA guidance MDS-G27).

**Q14. What is the encryption and access policy?** **Proposed** commitments, written into the contract:

- Data is encrypted in transit (TLS 1.2 or later) and at rest (AES-256).
- Access is role-based and least-privilege, with multi-factor sign-in for staff.
- Every access to patient data is logged, and you can request the log.
- Data is hosted inside the Kingdom.
- Patient data is shared only with named sub-processors, which you approve.

**Q15. Who owns the resulting data?** You do: your claims, your patients' data, and the reports and findings produced from them. Under PDPL, your hospital is the data controller and NEXDAN processes the data on your behalf, under a data processing agreement. We keep only anonymised, aggregated statistics to improve the general rules, and only if you agree.

**Q16. What happens to the data if the contract ends?** We return your data in a standard format within 30 days, then delete it from our systems and backups, and confirm the deletion in writing. **Proposed** timing.

**Q17. Do you hold independent security certifications, such as ISO 27001?** Not yet. We are working towards ISO 27001, and we will answer your security questionnaire in full and support a review by your IT security team before go-live.

**Q38. Who bears legal liability for a system error?** Claims are submitted in your hospital's name, and your hospital decides which claims need a person's approval (Q6), so the billing decision stays with the hospital, as it does today. NEXDAN is liable for defects in the software, including errors in what it sends to NPHIES, and for any breach of our data and security obligations, up to a cap set in the contract (**proposed**: the fees paid in the previous 12 months, with no cap for data-protection breaches caused by us).

## Pilot, pricing and contract

All prices are **proposed**, exclude 15% VAT, and are confirmed in the pilot agreement.

**Q18. How long is the pilot?** Up to three months, in three stages:

1. Free rejection audit, two weeks: we analyse your last three months of NPHIES rejections and show what was lost, why, and what was preventable.
2. Shadow run, four weeks: NexClaim checks new claims alongside your team without changing anything, so findings can be compared with real outcomes.
3. Live in one department, up to six weeks: your team uses the recommendations, and we measure against the audit baseline.

**Q19. How exactly is the fee calculated?** A flat monthly licence, set by your average insured claims a month over the last three months:

| Monthly insured claims | Monthly fee |
| --- | --- |
| SAR 1.5m to 4m (medical complex) | SAR 10,000 |
| SAR 4m and above (hospital) | 0.35% of claims, minimum SAR 15,000 |
| SAR 20m and above (hospital group) | 0.3% of claims, agreed per contract |

Instead of the flat fee, you can choose to pay on results: half the flat fee, plus 5% of the value of rejections prevented, capped at twice the flat fee.

**Q20. How is the success rate for billing calculated?** Only for the pay-on-results option. Rejections prevented = your rejection rate before (from the audit) minus your rejection rate after, multiplied by the value of claims submitted that month. Both rates come from NPHIES responses, so both sides can check the figure.

**Q21. As a first or pilot client, will we get a lower price?** Yes: founding clients keep their price for 12 months and pay no setup fee.

**Q22. Are there separate setup or onboarding fees?** None for the pilot. Connecting your HIS and activating NexClaim on NPHIES carries a one-time SAR 20,000 setup fee, waived for founding clients.

**Q23. What are the contract term and exit terms?** After the pilot: a 12-month licence, billed monthly. You can leave at the end of the pilot with no obligation. During the term, you can exit with 60 days' notice if the agreed measures (Q7) are not met.

**Q24. Are there minimum commitments regardless of results?** None during the pilot. After go-live, the flat fee is fixed for the term; the pay-on-results option's base is half that.

**Q25. Will prices rise once results are proven?** Prices do not rise because of results. Your band is reviewed every six months against your claims volume, and founding clients' prices are locked for 12 months.

**Q28. What support is available after go-live?** A named account lead, support in Arabic and English during Saudi working hours, and a monthly review of your results with your billing lead.

**Q29. Is there a binding SLA?** Yes, in the contract: 99.5% monthly availability; a first response within one working hour for issues that block claims; and fee credits if we miss either.

**Q36. Is there a trial period or money-back guarantee?** The audit and pilot are free, so there is nothing to refund. After go-live, the pay-on-results option keeps most of your fee tied to measured results.

**Q37. What are the exit terms if we are not satisfied?** As in Q23: no obligation after the pilot, and 60 days' notice during the term if the agreed measures are not met. Your data is returned and deleted as in Q16.

## For the partners: what is not yet confirmed

Everything above that is not a published fact is a proposal. These are the points the answers commit NEXDAN to; each must be agreed by the partners, or changed, before the client sees this document. Remove this section from the client's copy.

- [ ] **Product readiness (Q2–Q5):** which checks are built today, versus to be built before the pilot. This includes documentation reading, claim drafting from the note, backlog mining, learning per insurer and doctor, prior-authorisation drafting, and underpayment detection.
- [ ] **Claim-type order (Q4):** outpatient consultations, lab and radiology first; procedures and inpatient later.
- [ ] **CHI position (Q6, Q13):** ask CHI whether a software company that submits claims in a hospital's name needs its own approval or clearing-house licence, or whether the hospital's NPHIES activation is enough. Dr Wisam or Dr Abdul Rahman to ask; the lawyer confirms.
- [ ] **NPHIES integration (Q6, Q10, Q11, Q13):** built and tested in FHIR R4 for eligibility, prior authorisation, single and batch claims, payment reconciliation and communication, before any live submission.
- [ ] **Automatic submission (Q6):** offered only after the pilot has measured accuracy per claim type and insurer.
- [ ] **Security controls (Q14):** TLS 1.2+, AES-256, MFA, access logs, Saudi hosting provider chosen, and sub-processors named. All must be in place before go-live.
- [ ] **Data terms (Q15, Q16):** return within 30 days, deletion confirmed in writing, and anonymised statistics used only with consent.
- [ ] **Liability cap (Q38):** 12 months of fees, with no cap for our own data-protection breaches. The lawyer confirms.
- [ ] **Pilot (Q18):** three months. The pricing deck offered a free 4-week trial; decide whether the up-to-six-week live stage is also free.
- [ ] **Prices (Q19–Q22, Q25):** the hospital bands from the November pricing deck, the pay-on-results formula and cap, and the founding-client terms (price locked for 12 months, setup fee waived).
- [ ] **Contract (Q23, Q29):** 12-month term, 60 days' notice if measures are missed, 99.5% availability, one-working-hour first response, and fee credits.
- [ ] **Timelines (Q11, Q26, Q27):** four to eight weeks for the HIS link and for the learning period are estimates; the engineering team confirms once the client's HIS is known.
- [ ] **Support and updates (Q28, Q30):** Arabic and English support in Saudi working hours, a named account lead, and tracking of CHI and NPHIES changes need a person assigned.
- [ ] **Sirius (Q1):** the reference describes the team's work for a US billing company. Keep it, or remove it if the client should see only Saudi evidence.
- [ ] **Naming:** this document says NexClaim; the website says NEXDAN Claims (نيكسدان للمطالبات). Pick one before either goes further.
