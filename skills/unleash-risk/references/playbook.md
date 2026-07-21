# Unleash Risk Playbook

Use this playbook to produce a decision-grade risk review. Keep law, policy, technical risk, ethical judgment, and venture strategy distinct. Treat current high-stakes facts as research tasks, not remembered facts.

## Contents

1. Decision frame
2. Evidence and source hierarchy
3. Research protocol
4. Risk dimensions and rating scales
5. Decision matrix
6. Authority gates
7. Domain checklists
8. Positive-sum stakeholder test
9. Artifact schemas
10. Handoff and stage-gate rules
11. Examples
12. Rejection rules

## 1. Decision Frame

### Decision responsibility

Issue one owned risk verdict for the scoped venture or increment:

- `COMPLY`: satisfy a clear requirement without changing the intended value;
- `PROCEED_WITH_CONTROLS`: proceed after specified controls are implemented and verified;
- `REDESIGN`: change product behavior, data use, claims, delivery, or incentives while preserving the legitimate goal;
- `EXPERT_INTERPRETATION_REQUIRED`: obtain a qualified, jurisdiction-specific interpretation before proceeding;
- `CHANGE_LAWFUL_JURISDICTION_OR_CHANNEL`: operate through a genuinely different lawful location, audience, product category, or channel whose facts and obligations were independently verified;
- `DEFER`: pause exposure until evidence, permission, controls, or authority exists;
- `STOP`: block the increment within risk authority and propose canonical stop review
  when it is prohibited, unacceptably harmful, structurally abusive, or not worth
  making safe.

Default to `COMPLY` when a confirmed requirement applies. Consider another path only when it is lawful, preserves the protected interest, has substantive business validity, and is supported by current evidence. Outsourcing compliance may preserve focus, but it does not automatically transfer accountability.

Do not use a change of label, address, entity, contract form, or interface copy as a jurisdiction or channel change when the regulated or harmful activity remains the same.

### Required inputs

Collect the smallest set that can determine the scoped decision:

- venture and opportunity ID;
- customer, user, purchaser, administrator, and affected non-user;
- target jurisdictions and physical/data operating locations;
- product behavior, model behavior, human roles, delivery and support;
- data categories, subjects, sources, destinations, retention, and deletion paths;
- architecture, integrations, vendors, platforms, permissions, and trust boundaries;
- product, marketing, efficacy, safety, financial, comparative, and endorsement claims;
- contracts, licenses, policies, platform terms, professional duties, and standards;
- failure modes, misuse cases, scale, exposure duration, detectability, reversibility, and remedy;
- prior research, source IDs, expert opinions, decisions, and known contradictions.

If one missing fact controls the decision, ask only for that fact. If it requires research or expert judgment, stop questioning and create that action.

### Required outputs

Produce:

- a risk register divided by confirmed requirements, likely requirements, inferred risks, and unknowns;
- a risk-source artifact linking every material current claim to inspected records in the shared evidence ledger;
- security, privacy, safety, claims, platform/contract, and stakeholder boundaries;
- treatments, owners, acceptance checks, residual risk, and review dates;
- build, experiment, launch, and scale gate status;
- expert-review questions with the exact decision each answer controls;
- one owned risk verdict and one concrete next action.

### Use the canonical project store

Use one per-repository state store only:

```text
.icstack/
├── project.json
├── evidence.jsonl
├── assumptions.jsonl
├── experiments.jsonl
├── decisions.jsonl
├── handoffs.jsonl
└── artifacts/
    ├── risk-register.md
    └── risk-sources.yaml
```

Run `icstack project-root`, `icstack status --json`, and `icstack context --json` before review when available. Add facts with `icstack evidence add`, unverified decision-relevant beliefs with `icstack assumption add`, and the one current transfer with `icstack handoff check`. Do not register an experiment; send a bounded protocol to `$unleash-experiment`, which alone precommits and registers it. Persist the owned risk verdict only in the risk artifacts. When that verdict supports a six-way venture implication, send exactly one current handoff to `$unleash-decision`. This specialist must never call `icstack decision add`; the decision specialist owns that write. Run `icstack validate` after writes. If the CLI is unavailable, update only `.icstack/artifacts/risk-register.md` and `.icstack/artifacts/risk-sources.yaml`; never edit canonical JSONL files manually. Label each deferred ledger, decision-handoff, validation, and handoff operation `NOT_RECORDED`, and return the exact supported commands or record contents needed for later persistence.

## 2. Evidence and Source Hierarchy

### Evidence labels

Use the shared evidence vocabulary where useful:

- `OBSERVED`: behavior directly witnessed in a dated context.
- `MEASURED`: a result calculated with a stated method and denominator.
- `REPORTED`: a statement made by a named person or source.
- `SOURCED`: a claim tied to an inspected external source.
- `INFERRED`: a reasoned conclusion whose premises are cited.
- `ASSUMED`: an unverified premise needed for planning.
- `UNKNOWN`: material information not yet obtained.

Use a separate requirement status:

- `CONFIRMED_REQUIREMENT`: authoritative current text clearly covers the scoped facts, or a qualified expert has issued a documented interpretation within scope.
- `LIKELY_REQUIREMENT`: strong authoritative evidence indicates coverage, but a material definition, exception, fact, or interpretation remains unresolved.
- `INFERRED_RISK`: a plausible harm, duty, or constraint follows from evidence but is not itself established as binding.
- `UNKNOWN`: current coverage, facts, or harm cannot yet be determined.
- `UNVERIFIED`: research that should have been performed was unavailable, incomplete, stale, or failed to reach an authoritative source. Treat this as `UNKNOWN` for gating.

Do not convert one class to another by changing tone. Add a superseding entry that cites the new evidence.

### Source hierarchy

Prefer sources in this order, while recording what each source can actually establish:

| Tier | Source | Permitted use |
|---|---|---|
| 1 | Operative primary authority: enacted statute or regulation in the official repository; controlling court or tribunal decision; issued license, permit, order, or decision; signed contract; current official platform terms; executed license grant | Establish text, jurisdiction, parties, version, effective period, and operative duties within scope; do not infer ambiguous application without interpretation |
| 2 | Official interpretation and administration: regulator guidance, rulemaking materials, enforcement policy, official FAQ, advisory opinion, enforcement action, government technical alert | Establish the authority's stated view, priorities, examples, or observed enforcement; record whether binding, persuasive, limited, withdrawn, or superseded |
| 3 | First-party technical or standards evidence: standard owner publication, vendor security documentation, platform API policy, audit report, system configuration, source code, test result, incident record | Establish technical requirements, product behavior, contractual constraints, or observed control performance within the inspected version |
| 4 | Independent specialist analysis: qualified counsel memo, security assessment, safety analysis, peer-reviewed study, recognized professional commentary | Supply expert interpretation or evidence; record credentials, scope, assumptions, date, and conflicts; prefer the underlying primary material |
| 5 | Secondary summaries: trade press, blogs, compliance vendors, search snippets, aggregators, generated summaries | Use only as leads or corroboration; never use alone for a high-stakes current conclusion |
| 6 | Anecdote, unsourced assertion, remembered rule, old book example, forum post | Treat as a hypothesis or warning signal only |

Official does not automatically mean binding, current, complete, or applicable. A statute may be amended, guidance may be nonbinding, a platform help page may not be contractual, and a standard may be voluntary unless incorporated elsewhere. Record status instead of collapsing these differences.

For internal policies, signed customer commitments, insurance conditions, grant terms, and professional codes, record the instrument and authority separately. They may constrain the venture even when they are not public law.

## 3. Research Protocol

### Research high-stakes current claims

When research tools exist, use them. Do not answer from memory when a claim could affect legality, licensing, claims, health, safety, employment, finance, data rights, security exposure, ownership, or launch permission.

For each claim:

1. Write the precise question: actor, activity, product, data, person, jurisdiction, time, and proposed action.
2. Locate the official text or first-party instrument. Use secondary results only to identify the likely authority or citation.
3. Open and inspect the relevant definitions, scope, duties, exceptions, transition rules, amendments, enforcement provisions, and incorporated materials.
4. Record the issuing body, jurisdiction, authority level, document/version identifier, publication date, effective-from and effective-to dates when present, operative status, and access date.
5. Test factual coverage. State which scoped facts match which textual elements and which do not.
6. Search for superseding, conflicting, stayed, withdrawn, or jurisdictionally different material.
7. Inspect official interpretations or enforcement materials when the operative text is ambiguous. Keep them distinct from the text itself.
8. Capture a short paraphrase and pinpoint locator. Do not paste unnecessary copyrighted text into the artifact.
9. Record supporting and conflicting source IDs.
10. Set `CONFIRMED_REQUIREMENT` only when coverage is clear enough for this decision. Otherwise use `LIKELY_REQUIREMENT`, `UNKNOWN`, or `UNVERIFIED` and identify the qualified reviewer or authority needed.

### Fail closed when research cannot be completed

Write:

```yaml
verification_status: UNVERIFIED
missing_evidence: "Exact official source, scope fact, current version, or interpretation needed"
blocked_decision: "The build, experiment, launch, or scale decision this prevents"
next_research_action:
  owner: "Named person or specialist"
  action: "Open a specified official repository, obtain a specified instrument, or ask a qualified expert the exact question"
  completion_condition: "Source or signed opinion is stored and coverage is mapped to the scoped facts"
```

Do not interpret no search result as permission. Do not call stale, secondary, or out-of-jurisdiction material “good enough” because the project is early.

### Scope an expert question

Send an expert a bounded packet rather than “Is this legal?” Include:

- the proposed behavior and decision deadline;
- relevant jurisdictions and parties;
- data, claims, money, safety, or ownership facts;
- source IDs and ambiguous provisions;
- proposed compliance or redesign options;
- the exact yes/no or branching interpretation needed;
- the build or launch gate it clears;
- requested written assumptions and expiration/review date.

## 4. Risk Dimensions and Rating Scales

Rate each factor separately. Avoid a single blended score.

### Severity

| Level | Meaning | Examples of impact class |
|---|---|---|
| `S1 Limited` | Small, contained inconvenience or recoverable cost | Minor support load, low-value reversible error |
| `S2 Material` | Meaningful loss, disruption, trust damage, or contractual exposure affecting a bounded group | Refunds, service interruption, correctable disclosure failure |
| `S3 Serious` | Significant financial, privacy, security, rights, operational, or reputational harm | Sensitive-data exposure, major customer loss, recurring unfair treatment |
| `S4 Critical` | Severe injury, major legal or financial exposure, systemic compromise, or harm to vulnerable people | Unsafe high-stakes decision, credential compromise, prohibited launch |
| `S5 Catastrophic` | Death, life-altering injury, widespread irreversible rights violation, existential liability, or broad systemic harm | Unbounded physical hazard, mass exploitation, unrecoverable core-system compromise |

Rate credible worst-case harm, not only expected harm. Explain affected parties, scale, duration, and protected interest.

### Likelihood

| Level | Meaning within the stated exposure and time horizon |
|---|---|
| `L1 Rare` | Requires an unusual chain of conditions and has no observed precursor |
| `L2 Unlikely` | Plausible but not expected in ordinary scoped use |
| `L3 Possible` | Credible in ordinary use or misuse; evidence is mixed or incomplete |
| `L4 Likely` | Expected repeatedly without additional controls, or observed in similar/current behavior |
| `L5 Near-certain` | Inherent in the proposed design or already occurring |

State the unit, population, duration, and exposure assumptions. Do not assign low likelihood merely because the product has few users today when scale is part of the decision.

### Evidence quality

| Level | Meaning |
|---|---|
| `E1 Unknown` | No inspected evidence, stale evidence, or only unsupported assertions |
| `E2 Indicative` | Secondary sources, analogies, limited reports, or incomplete tests |
| `E3 Substantial` | Current first-party evidence, repeatable tests, multiple independent observations, or strong official guidance |
| `E4 Authoritative` | Operative primary source clearly mapped to facts, controlling expert interpretation, or direct conclusive system evidence |

Low evidence does not mean low risk. For high-severity risks it increases uncertainty and usually tightens the gate.

### Reversibility

| Level | Meaning |
|---|---|
| `R1 Readily reversible` | Detect quickly and restore affected parties nearly completely at low cost |
| `R2 Recoverable` | Correct with bounded time/cost; some temporary loss or trust damage remains |
| `R3 Difficult` | Recovery is slow, incomplete, expensive, or dependent on third parties |
| `R4 Irreversible` | Cannot restore safety, privacy, rights, ownership, reputation, or life/health after exposure |

Judge reversibility from the affected party's position. A company refund does not reverse a privacy disclosure, discriminatory exclusion, copied secret, physical injury, or public false claim.

### Control status

Use `ABSENT`, `DESIGNED`, `IMPLEMENTED`, `TESTED`, or `MONITORED`. Do not treat a policy statement or planned control as implemented. Link test evidence for `TESTED` and live detection evidence for `MONITORED`.

## 5. Decision Matrix

Use this matrix as a minimum gate, not permission to ignore context.

| Condition | Minimum decision | Gate effect |
|---|---|---|
| Confirmed prohibition or missing mandatory authorization covers the activity | `REDESIGN`, verified `COMPLY`, or `STOP` | Block the affected build behavior and launch |
| High-stakes current requirement is `UNKNOWN` or `UNVERIFIED` | `EXPERT_INTERPRETATION_REQUIRED` or `DEFER` | Block exposure, experiment, and launch; permit only work that cannot prejudge or deepen the risk |
| `S5`, or `S4` with `R4`, regardless of modeled likelihood | `REDESIGN`, qualified review, or `STOP` | Block build of the hazardous path and all external exposure until risk is bounded and controls are tested |
| `S4` with `E1` or `E2` | `DEFER` plus research/testing | Block launch and any experiment that exposes affected people |
| `S3` with control `ABSENT` or only `DESIGNED` | `PROCEED_WITH_CONTROLS` or `REDESIGN` | Allow isolated design work; block launch until implementation and tests pass |
| Platform or contract text clearly prohibits core behavior | `REDESIGN`, choose a verified lawful channel, seek written permission, or `STOP` | Block integration and launch; do not bypass or conceal automation |
| Claim lacks required substantiation or could foreseeably drive a high-stakes decision | Remove/narrow claim, obtain substantiation and review, or `STOP` | Block public use of the claim |
| Positive-sum test fails because value depends on deception, coercion, appropriation, or transferred harm | `REDESIGN` or `STOP` | Block the harmful mechanism even if profitable or technically legal |
| `S1`–`S2`, reversible, current evidence, tested controls, named owner | `PROCEED_WITH_CONTROLS` | Permit within stated bounds and monitor |

Do not multiply ordinal values into a “risk score.” Record the factors and reasoning. One critical unresolved dimension can control the decision.

### Treatment acceptance test

Accept a treatment only when it:

- addresses the causal path, not merely the wording around it;
- preserves the underlying safety, rights, trust, or coordination purpose;
- has an owner, implementation artifact, verification method, due date, and failure response;
- does not depend on secret noncompliance, user confusion, weak enforcement, or inability to detect harm;
- leaves residual risk within the accountable owner's authority to accept;
- includes monitoring and reopening triggers when conditions may change.

## 6. Authority Gates

### Authority levels

| Gate | Who clears it | Examples |
|---|---|---|
| `G0 Research` | Risk specialist within user-authorized scope | Inspect public sources and supplied artifacts; update risk artifacts |
| `G1 Product owner` | Authorized venture owner | Choose among lawful product tradeoffs, approve budget/scope, accept bounded commercial residual risk |
| `G2 Technical or domain specialist` | Named security, privacy, safety, clinical, financial, accessibility, or operations owner | Validate controls and domain acceptance evidence |
| `G3 Qualified independent expert or authority` | Jurisdiction-appropriate counsel, regulator, licensed professional, auditor, insurer, standards body, or contracting counterparty | Resolve binding ambiguity, authorize regulated activity, attest controls, grant permission or waiver |
| `G4 Affected-party safeguard` | Valid consent where applicable plus nonwaivable rights, representation, remedy, and oversight | Human-subject exposure, sensitive data use, worker/community impacts; consent alone never clears prohibited or unbounded harm |

### Gate checklist

Before marking a gate clear, record:

- decision and risk IDs;
- authorized person/organization and role;
- scope and jurisdictions covered;
- materials reviewed;
- assumptions and exclusions;
- written outcome and date;
- expiration, renewal, or reopening trigger;
- controls or conditions imposed;
- evidence that conditions were implemented;
- who may accept remaining risk.

Never invent approval. “Counsel consulted,” “security reviewed,” or “user accepted” is insufficient without scope, date, and outcome.

### Actions requiring separate authorization

Do not, through this skill alone:

- accept a contract, platform term, license, or risk waiver;
- submit a filing, application, notice, response, or claim;
- contact a regulator, counterparty, affected person, or expert;
- run intrusive scans, exploit tests, surveillance, or production data exports;
- collect or repurpose personal data;
- change entity, jurisdiction, worker classification, product category, or customer promise;
- deploy, launch, or expose users to an experiment.

## 7. Domain Checklists

Use each checklist as routing and evidence prompts, not as a universal statement of law.

### Regulation and professional duties

- Identify the activity, actor, product classification, customers, geography, delivery mode, and enforcement authority.
- Map licenses, registrations, approvals, notices, records, reporting, accessibility, employment, tax, sector, and import/export questions that the facts raise.
- Distinguish binding text, official interpretation, enforcement posture, industry standard, contract, and proposed reform.
- State the protected interest: safety, rights, truthful markets, solvency, competition, coordination, access, or another public purpose.
- Examine definitions, exclusions, safe harbors, transition dates, preemption, local overlays, and cross-border effects.
- Treat a sandbox, exemption, waiver, or special jurisdiction as bounded authority with explicit floors, monitoring, remedies, and exit conditions. Never call it “regulation-free.”
- Prefer a lawful pilot only when exposure is bounded, thresholds are precommitted, affected parties have protection and recourse, and rollback is credible.
- Compare jurisdictions only with current evidence across permission and approval path, time and cost, customer and talent access, taxes and incentives, liability and insurance, data/privacy/export/labor/ownership rules, enforcement predictability, relocation complexity, protected-rights floors, spillovers, and direction of change. Do not choose solely for weaker oversight.
- Preserve a written business purpose and legal basis for any classification, channel, or jurisdiction alternative. Require qualified counsel when ambiguity could cause shutdown, major loss, civil liability, criminal exposure, or harm to protected parties.

### Security baseline

- Inventory assets, identities, secrets, entry points, dependencies, trust boundaries, privileged actions, and likely abuse cases.
- Apply least privilege, explicit authorization, secure defaults, separation of duties where warranted, and revocable tool permissions.
- Protect authentication and session state; rate-limit and lock down sensitive actions; prevent confused-deputy behavior.
- Validate inputs and outputs; isolate untrusted content; handle injection, unsafe deserialization, command execution, file access, and network egress risks.
- Protect data in transit and at rest according to sensitivity and threat model; manage keys and secrets outside source and logs.
- Pin and inspect dependencies; track provenance, vulnerabilities, license obligations, builds, artifacts, and update/rollback paths.
- Log security-relevant events without leaking sensitive content; monitor misuse; preserve evidence; define incident triage, containment, notification routing, and recovery.
- Test controls at the real boundary. Use code review, static/dynamic tests, authorization tests, abuse cases, restore tests, and independent assessment in proportion to severity.
- For agentic or AI behavior, constrain tools, data access, memory, autonomy, external actions, and output claims; test prompt injection, data exfiltration, over-permission, unsafe delegation, and fabricated execution.

### Privacy and data governance baseline

- Draw the data flow from collection or generation through use, sharing, storage, model access, logs, backup, retention, deletion, and export.
- Classify data by sensitivity, subject, source, identifiability, inference potential, and consequences of misuse.
- Minimize collection, access, retention, and replication. Define each purpose and reject incompatible reuse until independently reviewed.
- Verify authority, notice, choice, consent where applicable, contract roles, vendor terms, cross-border paths, and special treatment for vulnerable people or sensitive categories.
- Make user-facing explanations accurate to actual behavior. Do not hide material use behind vague language or dark patterns.
- Provide correction, deletion, access, portability, objection, or appeal capabilities when promised or required; test them end to end.
- Separate production, test, analytics, support, and training uses; use synthetic or de-identified data where it materially reduces exposure, and verify re-identification assumptions.
- Set retention and deletion schedules, backup behavior, vendor deletion, incident response, and accountable ownership.
- Treat anonymization, consent, and a privacy policy as controls with limits, not universal permission.

### Safety baseline

- Define foreseeable users, affected non-users, intended use, misuse, environmental conditions, and unsafe states.
- Perform hazard and failure analysis across normal operation, degraded dependencies, human error, abuse, and scale.
- Prefer prevention and safe defaults over warnings. Add limits, interlocks, human review, graceful degradation, shutdown, rollback, and recovery appropriate to harm.
- Validate performance for relevant populations and edge cases. State uncertainty and do not generalize beyond evidence.
- Make overrides, escalation, incident reporting, and redress reachable.
- Do not use an experiment to discover whether catastrophic or irreversible harm occurs. Use simulation, staged testing, expert review, or stop.
- Treat vulnerable populations, physical systems, health, finance, employment, housing, education, and legal outcomes as high-stakes until scoped otherwise.

### Platform, contract, and channel baseline

- Inspect the current official terms, API policies, account permissions, rate limits, automation rules, content/data licenses, security requirements, fees, audit rights, termination rights, and change mechanism.
- Confirm the user controls or is authorized to use each account, dataset, integration, and communication channel.
- Record version and access date; platform rules change. Do not rely on screenshots, remembered behavior, or third-party wrappers alone.
- Model dependency and termination risk. Preserve export, fallback, continuity, and customer obligations.
- Do not evade rate limits, access controls, bot detection, anti-spam rules, geographic controls, payment restrictions, or account enforcement.
- Do not fabricate personalization, identity, permission, delivery, endorsement, results, or customer relationships.

### Claims and intellectual-property baseline

- Inventory every public or product claim: efficacy, safety, comparative performance, savings, earnings, environmental effect, customer count, certification, compliance, affiliation, endorsement, availability, delivery, and roadmap.
- Link each objective claim to current substantiation that matches the exact audience, conditions, metric, comparator, and time period.
- Remove or narrow claims whose evidence does not travel to the proposed wording. A disclaimer cannot cure a false central message.
- Verify ownership and license for code, data, models, media, fonts, brands, customer material, and generated assets. Retain notices, restrictions, provenance, and source boundaries.
- Treat names, likenesses, voices, and “official” association as endorsement risks requiring permission and clearance.
- For this project's public distribution, use independently written operational language; do not ship supplied book files, extracted text, embeddings, images, charts, exercises, or imitative author-voice prompts. Preserve required notices for copied open-source portions, document provenance, audit dependency licenses, and obtain permission before exact branded adaptation.

### Ethics and incentives baseline

- Identify revenue and success metrics, then ask what behavior they reward under pressure.
- Test for deception, manipulation, coercion, lock-in, surveillance, discrimination, exclusion, labor displacement without mitigation, environmental cost, and uncompensated use of property or data.
- Examine power asymmetry, vulnerable parties, ability to refuse, switching cost, appeal, remedy, and who can detect harm.
- Compare benefits and burdens by stakeholder rather than relying on an aggregate “net benefit.”
- Reject value creation that depends on weak enforcement, ignorance, addiction, confusion, or moving losses off the company's books.

## 8. Positive-Sum Stakeholder Test

First name the specific interaction, stakeholders, outcome dimension, system boundary, and time horizon. Classify the activity, not the entire venture. A voluntary transaction is not enough when material facts are hidden, bargaining power is coercive, outsiders absorb the harm, or ordinary rights and safety duties fail. Require clear commitments, communication, credible performance, trust, and remedy.

Complete one row per stakeholder, including affected non-customers:

| Stakeholder | Intended benefit | Evidence of benefit | Cost/risk | Choice and power | Property/data used | Externalities | Recourse | Residual bearer |
|---|---|---|---|---|---|---|---|---|

Then answer:

1. **Real benefit:** Does the product improve a concrete outcome, or only move attention, money, or risk?
2. **Truth and trust:** Are identity, claims, limitations, incentives, and use of data/property represented accurately?
3. **Agency:** Can affected people understand, refuse, leave, appeal, and obtain remedy without disproportionate cost?
4. **Rights floor:** Does the plan preserve nonwaivable safety, privacy, property, labor, accessibility, and nondiscrimination protections relevant to scope?
5. **Externalities:** Who bears effects outside the transaction, at launch and at scale?
6. **Incentives:** What harmful behavior becomes profitable or easier? What prevents metric gaming and abuse?
7. **Distribution:** Are benefits and harms concentrated by power, vulnerability, geography, or time?
8. **Remedy and reversibility:** Can the affected party be restored, not merely compensated on the company's terms?
9. **Alternatives:** Can the same customer value be delivered with less exposure or a fairer distribution?
10. **Scale:** Does a tolerable small trial become harmful when repeated, combined, or normalized?
11. **Mixed outcomes:** Is the interaction positive on one dimension but zero- or negative-sum on another? Preserve the conflict instead of averaging it away.
12. **Human boundary:** Does unresolved moral ambiguity remain after evidence, alternatives, rights, distribution, and reversibility are analyzed? If so, stop for accountable human judgment.

Pass only when benefits are evidenced or explicitly testable, material harms are
bounded and owned, protected interests remain intact, and no less powerful party
silently absorbs the downside. Issue the owned risk verdict `REDESIGN` or `STOP` when
the business mechanism itself fails this test. If that finding supports a six-way
venture implication, make `$unleash-decision` the one current receiver.

## 9. Artifact Schemas

Store both owned artifacts under the canonical `.icstack/artifacts/` directory. Use
the registered `risk-review.md` scaffold when creating a portable record, then add the
playbook's richer risk-register and decision-memo content and validate the exact
headings named by the skill. Put factual source observations in
`.icstack/evidence.jsonl`, unresolved decision-relevant beliefs in
`.icstack/assumptions.jsonl`, authorized test state in `.icstack/experiments.jsonl`,
and transfers in `.icstack/handoffs.jsonl` only through their supported CLI commands.
Treat `.icstack/decisions.jsonl` as read-only here: `$unleash-decision` alone writes a
supported venture outcome after accepting the single handoff. Do not duplicate or
manually edit those ledgers.

### `.icstack/artifacts/risk-register.md`

Use this structure:

```markdown
# Risk Register

Venture: <id and name>
Scope: <release/activity/jurisdictions>
As of: <ISO-8601 timestamp and timezone>
Owner: $unleash-risk
Decision: <enum>

## Gate Summary

| Gate | Status | Blocking risk IDs | Clearing authority | Evidence required |
|---|---|---|---|---|
| Build | open / conditional / blocked | | | |
| Experiment | open / conditional / blocked | | | |
| Launch | open / conditional / blocked | | | |
| Scale | open / conditional / blocked | | | |

## Confirmed Requirements
## Likely Requirements
## Inferred Risks
## Unknown and Unverified

### RISK-###: <short title>

- Domain: regulation / security / privacy / safety / platform-contract / claims-IP / ethics-stakeholder
- Scenario: <cause -> event -> affected party -> harm>
- Scoped facts: <actor, activity, product, data, jurisdiction, stage>
- Protected interest: <right, safety, trust, coordination, property, other>
- Requirement status: CONFIRMED_REQUIREMENT / LIKELY_REQUIREMENT / INFERRED_RISK / UNKNOWN / UNVERIFIED
- Evidence label: OBSERVED / MEASURED / REPORTED / SOURCED / INFERRED / ASSUMED / UNKNOWN
- Risk-source IDs: [SRC-###]
- Shared evidence IDs: [ev_###]
- Shared assumption IDs: [as_###]
- Supporting evidence: <shared IDs and short reasoning>
- Conflicting evidence: <shared IDs and unresolved contradiction>
- Severity: S# <rationale, affected parties, scale, duration>
- Likelihood: L# <unit, population, time horizon, exposure assumptions>
- Evidence quality: E# <rationale>
- Reversibility: R# <rationale from affected party's position>
- Existing controls: <control and ABSENT/DESIGNED/IMPLEMENTED/TESTED/MONITORED>
- Treatment decision: <enum>
- Required controls or redesign: <specific constraints>
- Authority gate: G# <named clearer and scope>
- Expert question: <exact question or none>
- Owner: <named role/person>
- Verification: <test, document, source, acceptance threshold>
- Gate effect: <build/experiment/launch/scale and reason>
- Residual risk and accepter: <bounded remainder and authorized accepter>
- Review trigger/date: <event or ISO date>
- Status: open / treated / accepted / blocked / stopped / superseded
- Supersedes / superseded by: <risk or decision ID>
```

Keep resolved and superseded risks. When a risk verdict implies a supported venture
outcome (`continue`, `narrow`, `redesign`, `run-another-experiment`, `pivot`, or
`stop`), retain the risk verdict in the artifact and make `$unleash-decision` the one
current handoff receiver. That specialist decides whether and how to persist the
canonical outcome. Do not force `COMPLY`, expert review, a jurisdiction/channel
change, or deferral into a false CLI outcome; retain that domain verdict in the
artifact and create the precise next action or handoff.

### `.icstack/artifacts/risk-sources.yaml`

Use this schema:

```yaml
schema_version: 1
project_id: venture-id-from-project-json
as_of: "YYYY-MM-DDTHH:MM:SSZ"
sources:
  - id: SRC-001
    shared_evidence_ids: [ev_001]
    title: "Official instrument or evidence title"
    source_class: operative_primary | official_interpretation | first_party_technical | independent_expert | secondary_lead | anecdote
    evidence_type: law | regulation | decision | license | permit | contract | platform_terms | official_guidance | enforcement | standard | vendor_doc | code | test | incident | expert_opinion | research | other
    issuer_or_owner: "Named authority, party, standards body, vendor, or investigator"
    authority_and_status: "binding / controlling / persuasive / nonbinding / contractual / voluntary / proposed / stayed / withdrawn / superseded / unknown"
    jurisdiction: "Exact country/state/locality/court/contract or n-a"
    covered_actor_activity_product: "Exact scope mapped to venture facts"
    document_id_or_version: "Citation, docket, version, commit, contract date, or test run"
    published_at: "YYYY-MM-DD or unknown"
    effective_from: "YYYY-MM-DD or unknown"
    effective_to: "YYYY-MM-DD, current, or unknown"
    accessed_at: "YYYY-MM-DDTHH:MM:SSZ"
    locator: "Stable official URL, artifact path, section, page, line, or test ID"
    primary_source: true
    inspected_sections: ["definitions", "scope", "relevant duty"]
    short_paraphrase: "Original, minimal summary; no unnecessary copied prose"
    supports_risks: [RISK-001]
    conflicts_with_sources: []
    verification_status: verified_current | verified_limited | stale | contradicted | unverified
    limitations: ["Ambiguity, scope exclusion, missing amendment, test limitation"]
    next_check: "Date or event that requires refresh"
```

For a secondary lead, set `primary_source: false`, do not use it alone to confirm a high-stakes claim, and add the exact primary-source retrieval action to `limitations`.

### Artifact integrity rules

- Use stable IDs and append evidence. Never silently rewrite a past assumption as a fact.
- Link every material current requirement to at least one inspected risk-source record and its canonical `.icstack/evidence.jsonl` ID.
- Record access/effective/version dates even when the result is `unknown`.
- Keep source paraphrases short and original. Do not store large copyrighted excerpts or confidential material outside its authorized location.
- Mark stale evidence and reopen affected decisions when facts, terms, code, jurisdictions, product behavior, or scale change.
- Record negative and conflicting evidence.

### CLI persistence sequence

Use supported commands rather than inventing a parallel store:

```bash
icstack project-root
icstack status --json
icstack context --json
icstack evidence add --kind market-source --claim "<atomic sourced fact>" --source "<official locator>" --strength strong --tags risk,sourced,<risk-id>
icstack assumption add --statement "<unverified coverage or harm belief>" --risk high --test "<exact primary-source, expert, or control check>"
icstack validate
icstack handoff check --from unleash-risk --to <recipient> --artifact .icstack/artifacts/risk-register.md --headings "# Risk Register,## Gate Summary,## Confirmed Requirements,## Likely Requirements,## Inferred Risks,## Unknown and Unverified"
```

Never call `icstack experiment add` from this specialist. Send a bounded protocol,
metric, locked threshold, safeguards, and stop conditions in exactly one handoff to
`$unleash-experiment`, which alone precommits and registers the planned test. Never
call `icstack decision add` from this specialist. If the risk verdict legitimately supports
`continue`, `narrow`, `redesign`, `run-another-experiment`, `pivot`, or `stop`, cite
actual evidence and assumption IDs in one handoff to `$unleash-decision`. Report
command failures and retain the gate.

## 10. Handoff and Stage-Gate Rules

### Handoff packet

If the risk verdict supports a six-way venture implication, select
`$unleash-decision` as the single current receiver. Otherwise choose exactly one
current receiver for the earliest active gate. For that single recipient provide:

```yaml
to: unleash-prd | unleash-architecture | unleash-choose | unleash-experiment | unleash-launch | unleash-decision | unleash-context
decision: COMPLY | PROCEED_WITH_CONTROLS | REDESIGN | EXPERT_INTERPRETATION_REQUIRED | CHANGE_LAWFUL_JURISDICTION_OR_CHANNEL | DEFER | STOP
risk_ids: [RISK-###]
source_ids: [SRC-###]
required_change: "Implementation-ready constraint or exact expert question"
acceptance_check: "Observable evidence that clears the handoff"
authority_gate: "G# and named clearer"
blocked_stage: "build / experiment / launch / scale / none"
reopen_trigger: "Date, source change, scope change, incident, or failed test"
```

Reject “be careful,” “consult a lawyer,” or “improve security” as incomplete handoffs.

Run exactly one `icstack handoff check` for the owned risk register and required
headings. Run `icstack validate` after the owned artifacts, authorized evidence and
assumption records, and current handoff are written. A canonical six-way decision is
complete only after `$unleash-decision` accepts and records it. Fix owned-artifact
failures; report unrelated failures without editing another specialist's state.

### Gate F: build-ready

Mark risk participation in the build gate complete only when:

- relevant jurisdictions, data, claims, trust boundaries, and known hazards are mapped;
- all material current claims have primary-source status or are explicitly blocked;
- requirements and non-goals carry risk constraints and acceptance criteria;
- architecture includes security/privacy boundaries, failure behavior, observability, and rollback;
- critical controls are at least implementation-ready and have a test owner;
- high-severity ambiguity has an expert gate and does not leak into production behavior.

Block build of the affected path when a legal/product classification controls architecture, the only feasible design violates a confirmed constraint, or safe isolation is impossible. Permit unrelated or reversible work only when it cannot deepen lock-in or expose people.

### Gate G: launch-ready

Mark risk participation in the launch gate complete only when:

- confirmed requirements are satisfied and documented;
- likely requirements and inferred serious risks have approved, tested treatments;
- required permissions, licenses, expert opinions, notices, contracts, and platform approvals are current and scoped;
- critical security, privacy, safety, claims, and rollback controls were tested on the real release surface;
- monitoring, incident ownership, support, remedy, and stop thresholds are operational;
- public claims match current evidence;
- no material high-stakes item is `UNKNOWN` or `UNVERIFIED`;
- the positive-sum test passes for the actual launch and plausible scale.

Block launch if any condition fails. A passed build, code review, demo, or disclaimer does not clear the launch gate.

### Scale-ready risk check

Reopen the review before scale when volume, geography, customer type, data sensitivity, automation, autonomy, vendor dependence, staffing, claim scope, or affected-party exposure changes. Recalculate severity and externalities at the intended scale.

## 11. Examples

These examples demonstrate classification and gating. They are not statements of current law.

### Example A: Health-adjacent recommendation feature

**Facts:** A prototype turns user symptoms into ranked actions and plans to advertise that it prevents unnecessary clinical visits. Jurisdiction, intended-use language, performance by population, escalation behavior, and current classification rules have not been researched.

**Review:**

- Record product classification, claims coverage, clinical safety, sensitive data, and vulnerable-user risks separately.
- Mark current legal and claims coverage `UNVERIFIED`, not “probably wellness.”
- Rate potential missed escalation as high severity and difficult or irreversible even if likelihood is unknown.
- Block external experiment and launch. Permit offline evaluation only if data authority and safeguards are separately verified.
- Require current primary-source research, qualified clinical/safety review, claim substantiation, tested escalation, and a redesigned low-risk boundary if those cannot be satisfied.

**Owned risk verdict:** `DEFER` while classification is unresolved; use `REDESIGN`
only when the resulting evidence establishes that treatment. If `REDESIGN` supports a
six-way venture implication, hand it only to `$unleash-decision`; do not write the
canonical record here.

**Next action:** Assign the regulatory owner to map the exact feature, claim, users, and target jurisdiction to current official sources; finish when `.icstack/artifacts/risk-sources.yaml` contains inspected scope/effective-date records linked to shared evidence IDs and counsel or the relevant authority resolves classification.

### Example B: Automated outreach through a third-party platform

**Facts:** The team wants to rotate accounts and slow requests so an outreach bot is less likely to trigger platform controls. Current official terms and account authorization are not in the artifacts.

**Review:**

- Reject rotation and stealth throttling as concealment and control bypass.
- Research current official terms, automation/API policies, account permissions, messaging rules, and applicable communication requirements.
- Compare an approved API, lower authorized volume, manual operation, a different verified lawful channel, or stopping the campaign.
- Preserve opt-outs, truthful identity, real personalization, and deliverability evidence.

**Owned risk verdict:** select one of `REDESIGN`,
`CHANGE_LAWFUL_JURISDICTION_OR_CHANNEL` only if the channel and behavior genuinely
change and are verified, or `STOP`. If the selected verdict supports a six-way venture
implication, hand it only to `$unleash-decision`.

**Next action:** Have the channel owner store the current official terms/version and written account authority; finish when the permitted method and volume are linked to the campaign risk IDs.

### Example C: Public release of this project

**Facts:** A release branch includes independently written skills, but provenance, dependencies, brand clearance, and repository-history leakage have not been checked. A private working directory contains book-derived extraction material.

**Review:**

- Treat working material as excluded from the public repository and release artifacts.
- Scan release history and outputs for book files, extracted prose, images, exercises, imitative voice prompts, or unsupported affiliation claims.
- Classify implementation as independently written or derived from open-source code based on actual files; retain all required upstream notices and document provenance.
- Generate a dependency/license inventory and block unknown or incompatible distribution terms.
- Require permission and clearance for exact branded adaptation, author identity/endorsement, or proprietary framework presentation.

**Owned risk verdict:** `PROCEED_WITH_CONTROLS` only after the release checks pass;
otherwise `DEFER`. This is not a canonical six-way venture record.

**Next action:** Assign the release owner to produce a clean-artifact, provenance, license, and brand audit; finish when every release file has a documented source boundary and no excluded material is present.

### Example D: “Positive-sum” marketplace with shifted losses

**Facts:** Buyers get lower prices because the platform makes suppliers absorb chargebacks they cannot contest and scores them using data they cannot inspect.

**Review:**

- Do not count buyer savings as proof of positive-sum value.
- Map supplier consent, bargaining power, error rate, appeal, remedy, data provenance, and who profits from false positives.
- Test a redesign with transparent rules, evidence access, proportional reserves, independent appeal, and shared fraud costs.
- Stop if the unit economics depend on suppliers being unable to recover wrongful losses.

**Owned risk verdict:** select `REDESIGN` when the transparent model may remain viable;
select `STOP` when the economics require transferred harm. Hand the supported six-way
implication only to `$unleash-decision`; the product owner is a requested sequential
route, not a parallel recipient.

**Next action:** Assign the product owner to model unit economics under full error correction and appeal costs; finish when the model shows whether the product remains viable without transferred harm.

## 12. Rejection Rules

Reject any recommendation that asks the user to:

- evade, conceal, misstate, or split activity to escape a rule, threshold, review, tax, license, safety control, platform restriction, or contractual duty;
- misclassify a worker, product, customer, transaction, claim, data role, regulated activity, or jurisdiction;
- rename the same behavior and call it a lawful redesign;
- bypass access controls, rate limits, monitoring, bot detection, permissions, account security, or geographic restrictions;
- launch first and rely on weak enforcement, forgiveness, cleanup, insurance, disclaimers, or user waivers;
- use consent, contract, terms, or a privacy policy to erase power imbalance, nonwaivable rights, unsafe exposure, or incompatible data use;
- transfer risk to customers, workers, suppliers, communities, or non-users without agency, compensation, safeguards, and meaningful remedy;
- present old, secondary, out-of-jurisdiction, proposed, withdrawn, or book-era material as current authority;
- treat no discovered rule as proof that conduct is allowed;
- make claims beyond substantiation or imply approval, affiliation, certification, endorsement, delivery, security, or results that do not exist;
- copy proprietary expression, assets, confidential information, credentials, identities, or data because access is technically possible;
- downgrade severity because the venture is early, the user is enthusiastic, or detection seems unlikely;
- accept high-severity residual risk on behalf of affected people;
- recommend a pilot whose harms cannot be bounded, detected, reversed, or remedied;
- recommend a jurisdiction or channel change that does not genuinely change operative facts and preserve the protected interest;
- keep asking strategy questions after the decisive research, authority, or expert bottleneck is known.

Recommend only `COMPLY`, `PROCEED_WITH_CONTROLS`, `REDESIGN`, `EXPERT_INTERPRETATION_REQUIRED`, a verified genuine `CHANGE_LAWFUL_JURISDICTION_OR_CHANNEL`, `DEFER`, or `STOP`. End with one action, one owner, and one completion condition.
