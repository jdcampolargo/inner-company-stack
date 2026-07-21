# Experiment Design Playbook

Use this playbook to turn one risky venture assumption into a precommitted, auditable test. Keep evidence labels, thresholds, and raw observations intact so later specialists can measure and decide without rewriting history.

## Contents

- [Operating tests](#operating-tests)
- [Selecting the highest-risk assumption](#selecting-the-highest-risk-assumption)
- [Experiment selection matrix](#experiment-selection-matrix)
- [MVS maturity and business-system coverage](#mvs-maturity-and-business-system-coverage)
- [Precommitment rules](#precommitment-rules)
- [Artifact schema](#artifact-schema)
- [Tool-trace contract](#tool-trace-contract)
- [Runnability and integrity checks](#runnability-and-integrity-checks)
- [Interpreting common experiment structures](#interpreting-common-experiment-structures)
- [Worked experiment card](#worked-experiment-card)
- [Failure patterns](#failure-patterns)

## Operating tests

An experiment is worth running only when all are true:

1. **Decision:** Name the specific choice the result can change.
2. **Risk:** Failure of the chosen assumption would materially change the wedge, build, channel, economics, delivery model, or continuation decision.
3. **Signal:** Observe the behavior or system property at issue, not an easier proxy that cannot settle it.
4. **Interpretability:** Isolate one meaningful uncertainty or record why a bundled system test is necessary.
5. **Precommitment:** Lock metrics, denominators, thresholds, sample boundary, observation window, guardrails, cost cap, and result routing before exposure.
6. **Runnability:** Verify access, surface, instrumentation, authority, safety, and evidence storage with actual tool traces.
7. **Consequence:** Define what pass, fail, and inconclusive will cause next. The experiment is invalid if every result leads to the same action.

Route to direct observation or current-source research when it can answer the question more cheaply. Route to product, wedge, or need owners when the proposed test depends on contradictory strategy rather than an empirical unknown.

## Selecting the highest-risk assumption

### Assumption families

Use these families to find the risk; do not test them all at once.

| Family | Question whose failure matters | Stronger observable signal |
|---|---|---|
| Need | Does the defined customer repeatedly experience the gap? | Past behavior, observed workaround, costly delay, switching action |
| Advantage | Does the one claimed difference change the customer outcome relative to the named alternative? | Comparative task outcome, adoption, retention, substitution |
| Demand | Will reachable customers take a meaningful step now? | Deposit, order, scheduled onboarding, qualified commitment |
| Price | Will the intended customer accept the defined terms? | Payment, deposit, signed purchase commitment at a stated price |
| Usability | Can a representative user obtain the promised value? | Observed task success, time, error, assistance, abandonment |
| Technical | Can the system meet the critical property under representative conditions? | Repeated workload result with environment and limits recorded |
| Channel | Can the channel reach and convert the intended customer economically? | Eligible exposure through the real channel, conversion and cost |
| Delivery | Can the complete promise be fulfilled safely and repeatedly? | End-to-end order, provision, onboarding, support, and outcome trace |
| Message | Does the exact audience understand and act on the supportable promise? | Qualified behavior after real exposure, not stated preference alone |

### Selection rule

For each material assumption, record:

- what fails if it is false;
- current evidence for and against it;
- whether that evidence is independent and behavioral;
- the cheapest faithful test available now;
- expected time, cost, and access burden;
- whether another specialist owns a cheaper research action.

Select one assumption by judgment: choose the falsehood that would waste the most near-term effort or invalidate the current path and that can be tested credibly now. Do not average arbitrary scores into false precision. State why each apparently riskier assumption cannot yet be tested or is already sufficiently resolved.

Write the hypothesis as:

> Among `<eligible customer or system units>`, under `<realistic condition>`, `<exposure or intervention>` will produce `<observable primary outcome>` relative to `<comparison, if needed>` within `<window>`, enabling `<named decision>`.

If the statement contains two independent outcomes joined by “and,” split it unless both are required parts of one end-to-end delivery claim.

## Experiment selection matrix

| Test | Use when | Primary signal | Essential denominator | Common invalid substitute | Execution owner |
|---|---|---|---|---|---|
| Concierge or manual service | The outcome can be delivered manually before automation | Completed customer outcome, repeat use, payment, support burden | Eligible customers who began the agreed service | Enjoyment, gratitude, or founder effort | `$unleash-interviews` or service operator |
| Prototype | Core value or workflow can be made concrete without a full build | Task outcome, comprehension, choice, assistance, commitment | Eligible participants exposed under valid conditions | Feature preference or generic rating | `$unleash-interviews` or `$unleash-qa` |
| Smoke test | Demand for a truthful, bounded offer is disputed | Qualified CTA, deposit, scheduled onboarding, or order | Valid eligible exposures, not raw page views | Clicks from untargeted traffic or a deceptive purchase button | `$unleash-launch` or `$unleash-outreach` |
| Pricing or pre-sale | Willingness to pay is the disputed assumption | Payment, deposit, accepted commercial term, costly commitment | Qualified prospects who received the exact price and terms | “I would pay,” compliments, or a free waitlist | `$unleash-outreach` or authorized seller |
| Usability | The solution exists but customer value may be blocked by interaction | Unassisted task success, time, error, recovery, abandonment | Eligible participants who attempted the defined task | A guided demo or internal team use | `$unleash-qa` or `$unleash-interviews` |
| A/B | One material difference can be randomized across comparable units | Predefined behavioral conversion or outcome difference | Eligible randomized units analyzed by assigned exposure | Comparing unrelated cohorts or changing several variables | `$unleash-build` plus `$unleash-measure` |
| Technical feasibility | A critical property may fail under real conditions | Correctness, latency, throughput, reliability, cost, safety | Representative trials, requests, data sets, or operating periods | Build success or a toy input | `$unleash-build` |
| Channel | Reach, credibility, conversion, or economics of a real route is unknown | Qualified reach, response, conversion, acquisition cost | Eligible contacts or impressions actually delivered | Audience size or partner enthusiasm | `$unleash-launch` or channel owner |
| Delivery | The feature works but the complete promise may not | Successful end-to-end deliveries, incidents, time, cost, support | Orders or customers entering the defined delivery path | Product demo or isolated happy path | `$unleash-qa` or operations owner |

### Comparison guidance

- Add a control or comparison when natural variation could plausibly explain the result and allocation is feasible.
- Randomize before exposure and analyze assigned groups when an A/B test is used. Record allocation, exclusions, contamination, and sample ratio.
- Use comparable customer sets for prototype comparisons. Keep task, context, recruiting source, and observation method constant.
- When a comparison would add more cost than clarity, use a bounded single-arm test with a strong precommitted absolute threshold and record the causal limitation.
- Do not compare a polished incumbent flow with a visibly broken prototype and call the result a test of the core advantage.

## MVS maturity and business-system coverage

### Maturity gates

| Gate | What must be true before the test | Failure route |
|---|---|---|
| Mock-up | A representative customer can understand and experience the core outcome without irrelevant presentation defects dominating | Raise only the fidelity needed to remove the confound, then retest |
| Alpha | Team members can execute the intended workflow as users; critical paths run; severe defects are tracked | Repair behavior before customer exposure |
| Beta | Selected customers can obtain meaningful value; observed use, outcome, payment behavior, support burden, and feedback can be captured | Isolate, narrow, redesign, or revisit the need or advantage |
| Business-system | Price, channel, message, ordering, payment, delivery, onboarding, support, measurement, and owner handoffs are testable | Test the missing operational path; do not label a demo launch-ready |

Choose the lowest maturity that faithfully exposes the disputed assumption. A manual output can test value before automation. A physical or interface prototype needs enough design fidelity to prevent avoidable defects from overwhelming the signal. When design itself is the advantage, representative design is part of the test rather than decoration.

### Five coupled prelaunch surfaces

For an experiment claiming MVS or launch readiness, explicitly mark each surface `in scope`, `previously evidenced`, or `not tested`:

1. MVS behavior and customer outcome.
2. Price and actual willingness to pay.
3. Sales-channel capability and commitment.
4. Marketing message and medium.
5. End-to-end delivery, including order, payment, provisioning, onboarding, support, renewal or reorder, and incident handling where applicable.

One experiment rarely resolves all five. Record which later tests remain. Never infer business-system readiness from product behavior alone.

## Precommitment rules

### Lock boundary

The protocol becomes locked before the earliest of:

- first participant contact or exposure governed by the test;
- first run of the tested workload;
- first campaign send, live page exposure, offer, order, or payment request;
- first query or inspection of result-bearing data.

Write a timestamped plan and capture a stable content digest or version-control revision when tooling permits. Mark the matching `icstack` record `planned`; mark it `running` only when execution starts.

### Primary metric contract

Define every primary metric with:

```yaml
name: string
decision_link: string
event: string
unit_of_analysis: person|account|session|order|request|other
numerator: string
denominator: string
eligibility: string
valid_exposure: string
exclusions_predeclared: [string]
calculation: string
data_source: string
deduplication: string
timezone: string
late_event_rule: string
```

Do not use `conversion`, `retention`, `success rate`, `error rate`, or another ratio without defining both numerator and denominator. Missing observations are not automatically failures or zeros; predeclare how they affect eligibility and analysis.

### Sample and window contract

Record:

- recruitment source and inclusion/exclusion criteria;
- unit of assignment and unit of analysis;
- target count and minimum analyzable count;
- rationale tied to decision risk, expected signal, cost, and customer heterogeneity;
- allocation method for comparisons;
- start trigger, end trigger, calendar window, timezone, and stopping rule;
- no optional stopping after a promising partial result unless sequential rules were precommitted.

A small sample may settle a severe usability or technical failure. It rarely establishes a stable conversion rate. State the strength and limits of the evidence instead of hiding them behind a generic sample-size rule.

### Exhaustive result rules

Pass, fail, and inconclusive rules must be mutually exclusive and cover every valid result, including missing minimum sample or a breached guardrail. Example:

```yaml
pass: "minimum_analyzable >= 20 and paid_accounts / valid_offers >= 0.30 and no hard guardrail breached"
fail: "minimum_analyzable >= 20 and paid_accounts / valid_offers <= 0.10, or any hard safety guardrail breached"
inconclusive: "all other outcomes, including 0.10 < rate < 0.30 or minimum_analyzable < 20"
boundary_note: "0.30 belongs to pass; 0.10 belongs to fail"
```

Map each rule to a candidate route, but leave the strategic outcome to `$unleash-decision`. A candidate pass route is not an automatic `continue` if conflicting evidence or a broken guardrail exists.

### Guardrails and caps

Include:

- participant-safety and consent stops;
- privacy and data-minimization constraints;
- deception and promise-integrity limits;
- financial spend and refund exposure;
- support and operator-time caps;
- reliability, security, legal, or brand-risk stops;
- maximum contacts, impressions, orders, runs, or operating time.

A hard guardrail breach stops exposure. It does not become “inconclusive” merely to avoid a failure classification.

### Protocol changes

- Before lock: revise the draft, increment its version, and preserve lineage.
- After lock but before exposure: create a new locked version, record why the old one was superseded, and ensure the executor receives only the current accepted plan.
- After exposure or result access: retain the original as authoritative, append a dated deviation, analyze the original rule first, label any changed analysis `EXPLORATORY`, and create a new experiment ID for confirmation.
- Never delete an unfavorable result, redefine eligibility after seeing who converted, move a boundary, extend a window selectively, or exchange the primary metric for one that passed.

## Artifact schema

Use this complete structure in `.icstack/artifacts/experiment-<experiment-id>-plan.md`. YAML frontmatter or a fenced YAML envelope is acceptable if the host preserves it exactly.

```yaml
schema_version: 1
artifact_id: experiment-plan-<id>-v<version>
artifact_type: experiment-plan
project_id: string
workflow_id: string
stage: experiment
status: draft|precommitted|superseded|blocked
created_at: datetime
updated_at: datetime
owner: string
source_skill: unleash-experiment
inputs:
  - artifact_id: string
    version_or_revision: string
    locator: string
    consumed_at: datetime
evidence:
  - id: string
    label: OBSERVED|MEASURED|REPORTED|SOURCED|INFERRED|ASSUMED|UNKNOWN
    claim: string
    locator: string
assumptions:
  - id: string
    statement: string
    risk: high
unknowns: [string]
decision: null
experiment:
  id: string
  plan_version: integer
  precommitted_at: datetime|null
  protocol_digest_or_revision: string|null
  decision_enabled: string
  highest_risk_assumption_id: string
  assumption_type: need|advantage|demand|price|usability|technical|channel|delivery|message|other
  hypothesis: string
  experiment_type: concierge|prototype|smoke|pricing|pre-sale|usability|a-b|technical|channel|delivery|other
  prototype_maturity: none|mock-up|alpha|beta|business-system
  primary_advantage_count: integer
  target_participants: string
  eligibility: string
  recruitment_source: string
  sample:
    unit: string
    target: integer
    minimum_analyzable: integer
    rationale: string
    allocation: string|null
  exposure: string
  comparison: string|null
  window:
    start_condition: string
    end_condition: string
    duration: string
    timezone: string
    late_event_rule: string
  primary_metric:
    name: string
    event: string
    unit_of_analysis: string
    numerator: string
    denominator: string
    exclusions_predeclared: [string]
    calculation: string
    data_source: string
  thresholds:
    pass: string
    fail: string
    inconclusive: string
    boundary_note: string
  guardrails:
    - metric: string
      hard_stop: string
      response: string
  caps:
    money: string
    operator_time: string
    contacts_or_exposures: string
  ethics_privacy_legal: [string]
  fidelity_required:
    core_value: string
    presentation: string
    delivery: string
  known_confounds: [string]
  procedure: [string]
  instrumentation_check: [string]
  raw_evidence_paths: [string]
  deviation_log_path: string
  business_system_surfaces:
    behavior_and_outcome: in-scope|previously-evidenced|not-tested
    price_and_payment: in-scope|previously-evidenced|not-tested
    channel: in-scope|previously-evidenced|not-tested
    message_and_medium: in-scope|previously-evidenced|not-tested
    delivery_and_support: in-scope|previously-evidenced|not-tested
  candidate_routes:
    pass: string
    fail: string
    inconclusive: string
handoff:
  to: string
  artifact: string
  acceptance_criteria: [string]
  result_to: unleash-measure
next_action:
  owner: string
  action: string
  artifact: string
  success_threshold: string
  due_or_cadence: string
```

After completing the protocol fields, register its summary when `icstack` is available, then use the returned experiment ID in the canonical artifact filename:

```text
icstack experiment add --name <name> --hypothesis <hypothesis> --metric <metric-with-numerator-and-denominator> --threshold <pass-fail-inconclusive-summary> --deadline <ISO-date>
```

Do not invent an `icstack` experiment ID before observing the CLI output. Record that output as a tool trace and write the plan to `.icstack/artifacts/experiment-<returned-id>-plan.md` before any exposure. If no CLI exists, use a stable locally generated ID in the artifact and say the `.icstack/experiments.jsonl` registry update was not performed.

Lifecycle authority is strict. `$unleash-experiment` alone registers the planned record and leaves it planned. The accepted execution specialist may start that existing ID exactly at first real exposure. Executors preserve raw traces and deviations but never complete or cancel the record. `$unleash-measure` alone scores the result against the locked protocol and records completion or cancellation. A guardrail stop ends exposure immediately; it does not transfer terminal lifecycle authority to the executor.

After the plan is written, run `icstack artifact list`, record the routed handoff with `icstack handoff check --from unleash-experiment --to <executor> --artifact <plan-path> --headings "experiment:,thresholds:,instrumentation_check:,handoff:,next_action:"`, and run `icstack validate`. Capture output and exit status for all three. Do not claim a durable, accepted plan when the artifact is undiscoverable, the handoff is rejected, or validation fails.

## Tool-trace contract

Every claim that depends on a repository, external source, product state, instrumentation, execution, exposure, payment, or result needs a matching trace. Store traces without secrets or unnecessary participant data.

Minimum trace record:

```yaml
- trace_id: string
  at: datetime
  actor: string
  tool_or_command: string
  target_or_input: string
  result: success|failed|partial
  exit_code_or_status: string|null
  output_locator: string
  claims_supported: [string]
  limitations: [string]
```

Apply these rules:

- Record the real tool call or command result, not a prose claim that a check was done.
- Preserve failed traces when they explain a blocker or protocol risk.
- A successful file read supports only what was read. It does not prove a live service ran.
- A successful build supports compilation, not user behavior or launch readiness.
- A browser screenshot supports the rendered state shown, not hidden analytics or successful payment unless the trace includes them.
- A campaign draft, preview, or queued request is not a delivered exposure.
- Payment requires a transaction, receipt, processor event, or equally strong durable record.
- When tools are unavailable, mark the dependent claim `UNVERIFIED`, keep the plan unexecuted, and name the exact tool-backed action required.

## Runnability and integrity checks

Before handoff, verify each applicable item and link its trace:

### Strategy integrity

- One customer, need, and primary advantage match the approved wedge.
- The hypothesis tests one assumption and can be false.
- Current supporting and conflicting evidence remains visible.
- Every included prototype element instantiates the advantage or enables acceptance, safety, legal compliance, delivery, or reliable use.

### Metric integrity

- The primary metric names a numerator and denominator or a non-ratio measurement unit.
- Eligibility and valid exposure can be reproduced from raw data.
- Pass, fail, and inconclusive are exhaustive and non-overlapping.
- Sample and window stopping rules are fixed.
- Guardrail failure cannot be hidden by primary-metric success.

### Operational integrity

- The execution owner can reach the bounded sample or workload.
- The tested surface is at the declared maturity.
- Instrumentation captures both success events and denominator events.
- Raw evidence has a writable, privacy-appropriate location.
- Cost, contact, time, safety, and support caps can halt the run.
- External-action authority is explicit.

### Handoff integrity

- The recipient has the exact locked artifact and digest or revision.
- The recipient accepts the procedure and stop rules.
- Deviations append to a separate log.
- Results route to `$unleash-measure`; the executor does not reinterpret thresholds.
- The next action has one owner, artifact, completion condition, and due date or trigger.

## Interpreting common experiment structures

These diagnostics shape the experiment, not the final strategic verdict.

| Package | Observed traction | What the test can establish | Next experiment-design implication |
|---|---|---|---|
| Multiple advantages or major changes | No | The bundle failed; the cause remains ambiguous | Narrow or isolate variables before claiming the need or advantage failed |
| Multiple advantages or major changes | Yes | The bundle may be sufficient; necessity is unknown | Subtract or isolate costly elements before scaling |
| One advantage plus required enablers | No | The clean advantage, need, segment, fidelity, or delivery assumption may be wrong | Check confounds, then route for narrow, redesign, another test, pivot, or stop |
| One advantage plus required enablers | Yes | A cleaner signal supports the advantage under tested conditions | Test missing payment, channel, and delivery surfaces before broad continuation |

Free praise is not purchase behavior. A waitlist without a stated price is not willingness to pay. A paid result under a steep discount does not prove the intended launch price. A successful feature test does not prove the channel or delivery system. Record exactly what the tested conditions support.

## Worked experiment card

Scenario: a chosen wedge claims that independent dental offices will pay for same-day insurance-verification exception handling. Existing evidence consists of repeated staff reports and observed manual rework, but no payment evidence.

```yaml
decision_enabled: "Whether to invest in automating the exception-handling workflow for the chosen office segment"
highest_risk_assumption: "Office managers will pay the proposed weekly price for verified exceptions, not merely describe the problem as painful"
assumption_type: price
hypothesis: "Among owner-operated dental practices that handle at least 30 verifications weekly and currently rework exceptions manually, a truthful two-week concierge offer at $250 will be purchased by at least 4 of 12 valid offers within ten calendar days."
experiment_type: pre-sale
prototype_maturity: mock-up
sample:
  unit: practice
  target: 12
  minimum_analyzable: 10
  rationale: "A bounded founder-led test can disconfirm weak willingness to pay before automation; it is not intended to estimate a stable market-wide conversion rate."
exposure: "A live 20-minute workflow review followed by the same written service scope, price, start date, refund terms, and payment link"
primary_metric:
  name: paid_offer_conversion
  numerator: "Eligible practices with a cleared $250 payment before the deadline"
  denominator: "Eligible practices that completed the workflow review and received the exact offer and functioning payment link"
  exclusions_predeclared:
    - "Duplicate organization"
    - "Practice below the stated weekly-volume criterion"
    - "Payment link unavailable for more than 24 hours after offer"
  calculation: "numerator / denominator"
  data_source: "offer log reconciled to payment-processor events"
thresholds:
  pass: "minimum analyzable >= 10 and conversion >= 0.33 and no hard guardrail breach"
  fail: "minimum analyzable >= 10 and conversion <= 0.10, or a hard consent or promise-integrity guardrail is breached"
  inconclusive: "all other outcomes, including 0.10 < conversion < 0.33 or denominator < 10"
  boundary_note: "0.33 belongs to pass; 0.10 belongs to fail"
caps:
  money: "$200 in refunds or processor costs"
  operator_time: "30 total hours including two weeks of delivery"
  contacts_or_exposures: "12 valid offers and no more than 25 recruitment contacts"
guardrails:
  - metric: service_scope_fulfillment
    hard_stop: "Any accepted customer cannot receive the stated service by the promised date"
    response: "Stop new offers, notify affected customer, and provide the promised remedy"
candidate_routes:
  pass: "Send measured result and delivery burden to $unleash-decision; test automation and repeatability next"
  fail: "Send the locked result to $unleash-decision; revisit price, customer, advantage, or stop rather than adding features"
  inconclusive: "Diagnose the specific denominator, range, or instrumentation cause and consider a new precommitted test"
```

The executor must still obtain the required authority to contact prospects, make the offer, collect payment, and deliver the service. Until traces show those actions, this remains a planned experiment.

## Failure patterns

Reject or repair an experiment exhibiting any of these patterns:

- **Easy proxy:** Testing survey enthusiasm when the decision depends on payment or switching.
- **No denominator:** Reporting clicks, successes, errors, or customers without the eligible and exposed population.
- **Post-hoc victory:** Choosing a metric, segment, exclusion, or threshold because it passed after results were visible.
- **Gray-zone erasure:** Defining pass but treating every non-pass as failure, or defining fail but treating every non-fail as success.
- **Optional stopping:** Ending when a favorable result appears or extending only when the result is unfavorable.
- **Bundle ambiguity:** Changing several major variables and then attributing the result to one advantage.
- **Fidelity confound:** Letting avoidable ugliness, broken controls, or excessive facilitation dominate a test of value.
- **Demo substitution:** Claiming the business system works because the feature works.
- **Free-praise substitution:** Treating compliments, signups, or future-intent answers as payment evidence.
- **Sample laundering:** Recruiting convenient noncustomers and generalizing to the chosen segment.
- **Missing hard stop:** Continuing after safety, consent, privacy, spend, promise, or support limits are breached.
- **Tool theater:** Saying the product, analytics, campaign, payment, or test was checked without a successful trace.
- **Authority drift:** Sending, publishing, charging, or exposing people when only experiment design was authorized.
- **Decision capture:** Letting the experiment designer or executor declare `continue`, `pivot`, or `stop` instead of handing measured evidence to `$unleash-decision`.
- **Questionnaire drift:** Asking multiple exploratory questions after the missing input or dominant bottleneck is already known.
- **Actionless close:** Ending with a recommendation rather than one owner, one action, one artifact, one completion condition, and one due date or trigger.
