# Unleash Launch Playbook

Use this reference to turn a QA-passed Minimum Viable Solution into one bounded, observable customer launch. Require the product and the surrounding delivery system to work together. Preserve the difference between preparing a launch, releasing something, making it available, and seeing customer acceptance.

## Contents

1. Canonical state and CLI discipline
2. Entry and readiness gates
3. Launch plan contract
4. Complete delivery blueprint
5. Initial-customer selection
6. Message and claim evidence
7. Channel and asset readiness
8. Authorization and execution boundary
9. Readiness checklist
10. Launch event states
11. Rollback and incident plan
12. Measurement and experiment contract
13. Failure and rejection matrix
14. Closure and handoff
15. Final audit

## 1. Canonical state and CLI discipline

Use one project-local state tree:

```text
.icstack/
  project.json
  evidence.jsonl
  assumptions.jsonl
  experiments.jsonl
  decisions.jsonl
  handoffs.jsonl
  artifacts/
    launch-plan.md
    launch-checklist.md
    launch-delivery-blueprint.yaml
    launch-initial-customers.csv
    launch-assets-manifest.md
    launch-activity.jsonl
```

Keep launch artifacts directly under `.icstack/artifacts/`. The current `icstack artifact list` reads direct files only.

Load state before asking or writing:

```text
icstack project-root
icstack context --json
icstack status --json
icstack artifact list
```

Use only supported state commands:

```text
icstack stage set launch
icstack evidence add --kind artifact --claim "<dated readiness fact>" --source "<artifact, URL, provider record, or product surface>" --strength <weak|moderate|strong> --tags launch,<launch-id>,<evidence-label>
icstack assumption add --statement "<unverified launch belief>" --risk <low|medium|high> --test "<specific readiness test>"
icstack experiment start <experiment-id>
icstack handoff check --from unleash-launch --to <skill> --artifact <path> --headings "# Launch Plan,## Launch Contract,## Readiness Decision,## Workflow Close"
icstack validate
```

The start command is permitted only for an experiment already precommitted and registered by `$unleash-experiment`, and only at the first real exposure executed by this workflow. If no matching ID exists, hand off to `$unleash-experiment` before exposure. Launch never registers or terminalizes an experiment. Preserve the raw result evidence and send one handoff to `$unleash-measure`; measurement owns scoring and completion or cancellation.

Use `icstack artifact create <type>` only when an installed matching template exists. Otherwise write the owned portable files directly. Do not invent a command or artifact type.

Do not append the venture's continue, narrow, redesign, experiment, pivot, or stop record. `$unleash-decision` owns that strategic record. Express launch readiness in the owned plan and hand it off.

If the CLI is unavailable, update the same files through the host filesystem. Append JSONL records rather than replacing them. Say that CLI validation was unavailable.

Apply evidence labels exactly:

| Label | Required basis |
|---|---|
| `OBSERVED` | Directly watched behavior with actor, time, environment, and context |
| `MEASURED` | Instrumented or calculated result with method, numerator, denominator, and window |
| `REPORTED` | A named person's statement or provider support statement |
| `SOURCED` | An inspected artifact, record, current primary source, or external surface |
| `INFERRED` | A conclusion with the evidence chain shown |
| `ASSUMED` | A belief required to proceed but not verified |
| `UNKNOWN` | Material information not obtained |

Never rewrite an older label. Add a superseding record and cite both sides.

## 2. Entry and readiness gates

Apply gates in order. Stop at the earliest decisive failure and name the exact clearing action.

### Gate A: launch premise

Require:

- one reachable target customer in a named circumstance;
- a current state, preferable state, and consequential need gap;
- one chosen MVS and one primary advantage relative to a named alternative;
- an approved offer and a single clear call to action;
- evidence IDs for public claims and explicit uncertainty for hypotheses;
- a bounded launch result that can inform a later decision.

Reject when the target is “everyone,” the need is a feature, the message leads with unsupported technology, the offer is not fulfillable, or the result cannot change a decision.

### Gate B: actual product behavior

Require:

- implementation review status;
- actual QA behavior evidence for every critical user path and principal error path;
- re-verification of fixed critical defects;
- the exact tested build, release, commit, configuration, and environment;
- an explicit list of accepted noncritical defects and customer impact.

Reject a mock, build log, unit test suite, demo recording, or developer assertion as a substitute for runnable behavior. Return product defects to `$unleash-build` and missing behavioral verification to `$unleash-qa`.

### Gate C: complete delivery system

Require working and tested paths for:

- discovery or invitation;
- qualification when needed;
- ordering or access request;
- price display and payment when applicable;
- provisioning, fulfillment, installation, or scheduling;
- onboarding, training, and time to first value;
- support, escalation, recovery, cancellation, and refund when applicable;
- consent, privacy, data retention, and deletion where relevant;
- follow-up, feedback, telemetry, and evidence capture.

Block while a critical stage lacks a trigger, owner, capacity, service level, completion evidence, fallback, escalation, or tested behavior.

### Gate D: launch controls

Require:

- named initial cohort and maximum exposure;
- supported message and final assets;
- verified production identity, environment, account, domain, and payment recipient;
- current capacity, cost, and support constraints;
- predeclared acceptance and guardrail thresholds;
- monitoring owner and observation window;
- pause and rollback triggers, executable steps, and recovery check;
- exact authorization state for every external action.

Return one of:

- `NOT_READY_TO_LAUNCH`;
- `READY_AWAITING_AUTHORIZATION`;
- `READY_FOR_AUTHORIZED_EXECUTION`;
- `EXECUTED_AND_VERIFIED`.

Never use “launched” as a readiness verdict without the underlying state evidence.

## 3. Launch plan contract

Use this structure in `.icstack/artifacts/launch-plan.md`:

```markdown
# Launch Plan

## Input Lineage
- launch_id:
- as_of:
- product_release:
- opportunity_id:
- QA_artifact_and_status:
- risk_artifact_and_status:
- pricing_artifact_and_status:
- experiment_id:
- evidence_ids:

## Launch Contract
- target_customer:
- relevant_circumstance:
- current_state:
- preferable_state:
- need_gap:
- named_alternative:
- primary_advantage:
- supported_customer_outcome:
- offer_and_price:
- call_to_action:
- cohort_definition:
- maximum_exposure:
- opening_window:
- decision_informed:

## Message and Claims
| Claim ID | Exact claim | Evidence IDs | Uncertainty | Allowed channel | Owner |
|---|---|---|---|---|---|

## Channel Plan
| Channel | Customer reach | Role | Asset | Cost | Capacity | Reversibility | Measurement | Decision |
|---|---|---|---|---|---|---|---|---|

## Initial Customers
- scorecard_path:
- selected_lead_ids:
- selection_rule:
- support_capacity_check:
- reference_or_testimonial_consent: not_requested | requested | granted | denied

## Delivery System
- blueprint_path:
- dry_run_evidence:
- normal_path_status:
- failure_path_status:
- support_owner:
- service_levels:

## Measurement
- primary_metric:
- numerator_denominator_window:
- success_threshold:
- failure_or_pause_threshold:
- guardrails:
- source_system:
- data_quality_check:

## Authorization
- mode: PREPARE_ONLY | AUTHORIZED_EXECUTION
- authorizer:
- evidence_or_timestamp:
- accounts_and_environments:
- permitted_actions:
- excluded_actions:
- maximum_scope:
- spending_or_charge_limit:
- expiry_or_window:
- final_verification:

## Rollback and Incident Plan
- triggers:
- pause_action:
- rollback_steps:
- irreversible_effects:
- data_and_customer_recovery:
- owner_and_escalation:
- recovery_verification:

## Readiness Decision
- verdict:
- passed_gates:
- earliest_decisive_blocker:
- strongest_support:
- strongest_conflict:
- conditions_to_change_verdict:

## Workflow Close
- status:
- decision:
- evidence:
- next_action_owner:
- next_action:
- completion_condition:
- handoff_specialist:
- handoff_decision_required:
- handoff_completion_condition:
```

Version a material change to cohort, offer, price, claim, channel, product release, threshold, or authorization. Do not silently edit the premise after execution starts.

## 4. Complete delivery blueprint

Use `.icstack/artifacts/launch-delivery-blueprint.yaml`:

```yaml
launch_id: LAUNCH-NNN
release: ""
as_of: ""
capacity_unit: ""
maximum_capacity_per_period: null
stages:
  - id: DL-001
    name: ""
    critical: true
    trigger: ""
    customer_action: ""
    internal_action: ""
    owner: ""
    system_or_tool: ""
    inputs: []
    outputs: []
    expected_time: ""
    service_level: ""
    completion_evidence: ""
    data_created_or_changed: []
    consent_or_terms: ""
    capacity_limit: ""
    failure_modes: []
    fallback: ""
    escalation_to: ""
    handoff_to: ""
    normal_path_test:
      status: PASS | FAIL | BLOCKED | NOT_RUN
      evidence_ids: []
    failure_path_tests: []
support_contact: ""
incident_owner: ""
tested_scenarios: []
untested_blockers: []
```

Test a realistic customer journey end to end. Include real permission boundaries and data state. Use test payment or sandbox modes only when they provide faithful behavior; explicitly identify what production behavior remains unverified.

For manual MVS stages, define a named person, trigger, queue, maximum work, expected time, fallback, and completion evidence. “Founder handles it” is not an operating definition.

Require failure-path tests appropriate to the offer, such as rejected payment, duplicate order, unavailable inventory, missed appointment, provisioning delay, invalid input, cancellation, refund, support escalation, outage, or failed notification.

## 5. Initial-customer selection

Use `.icstack/artifacts/launch-initial-customers.csv` with these columns:

```text
customer_id,source,evidence_date,need_fit,expected_value,learning_value,success_probability,support_load,revenue_value,reference_potential,relationship_risk,permission_state,evidence_ids,total_score,decision,rejection_reason
```

Define weights and hard limits before scoring. Use a transparent scale and evidence note. Set:

- a minimum need fit;
- a minimum success probability;
- a maximum support load;
- a maximum relationship or safety risk;
- a total cohort support and delivery capacity.

Consider reference potential only after hard fit, success, support, and risk gates pass. A well-known but poorly matched customer is a worse initial customer than a less prominent customer likely to receive value and supply useful evidence.

Use `selected`, `hold`, `rejected`, or `suppressed`. Preserve rejected reasons. Hand selected source-backed contacts to `$unleash-outreach`; do not infer contact permission from selection.

Treat a public reference, quote, logo, testimonial, case study, or customer story as a separate consent decision. Record `not_requested` until consent is obtained.

## 6. Message and claim evidence

Write the uncompressed truth before channel copy:

```text
For [specific customer] in [circumstance], who currently [current state]
but needs [preferable state], this MVS [mechanism and bounded outcome].
Unlike [named alternative], it [supported primary advantage].
The current offer is [scope, price, limits, timing], and the next action is [CTA].
Evidence supports [claims]; [uncertainties] remain under test.
```

Build a claim register:

| Field | Requirement |
|---|---|
| `claim_id` | Stable ID used in every asset |
| `exact_claim` | Full claim without marketing compression |
| `evidence_ids` | Inspectable support |
| `evidence_type` | One accepted label |
| `scope` | Customer, release, environment, geography, and period |
| `qualification` | Required limitation or uncertainty |
| `prohibited_wording` | Stronger phrasing evidence does not support |
| `allowed_channels` | Destinations approved for this claim |
| `owner` | Person who can revise or withdraw it |

Reject:

- “best,” “only,” “guaranteed,” “proven,” or broad comparative claims without direct support;
- a prototype capability stated as generally available;
- an internal benchmark stated as a customer outcome;
- a customer name, quote, logo, testimonial, or result without consent;
- false urgency, scarcity, price anchoring, endorsements, or availability;
- a security, privacy, accessibility, health, legal, or financial assertion without appropriate evidence and review.

When a benefit remains hypothetical, phrase it as a bounded invitation to test or evaluate. Do not hide uncertainty in fine print while making a categorical headline.

## 7. Channel and asset readiness

Choose a channel by customer reach and learning quality, not familiarity or audience size.

Score each candidate channel on:

- access to the named initial customer;
- trust and context available;
- speed and quality of feedback;
- targeting precision;
- delivery and support capacity;
- acquisition or placement cost;
- reversibility and control;
- platform and compliance constraints;
- attribution and measurement quality;
- risk of exposing an immature system too broadly.

Prefer direct, bounded channels while fit and delivery are learning-intensive. Use broad media only when customer, message, capacity, and recovery are ready for broad exposure.

Use `.icstack/artifacts/launch-assets-manifest.md`:

| Field | Requirement |
|---|---|
| `asset_id` | Stable versioned ID |
| `asset_type` | Landing page, order page, email, demo, terms, onboarding, help, announcement, internal runbook, etc. |
| `channel_and_destination` | Exact account, URL, audience, or system |
| `source_file_or_locator` | Inspectable path |
| `release` | Product or offer version represented |
| `claim_ids` | Claims included |
| `CTA` | One intended action |
| `owner` | Maintainer and approver |
| `identity_check` | Correct sender, company, domain, and recipient context |
| `link_and_attachment_check` | Actual result |
| `rendering_check` | Desktop, mobile, client, or channel result |
| `accessibility_check` | Applicable result and evidence |
| `analytics_check` | Event, attribution, and data-quality result |
| `approval_state` | draft, approved, staged, scheduled, published, withdrawn |
| `evidence_ids` | Proof of state |

Open and inspect assets at their real destination. A source file alone does not prove rendering, availability, link behavior, or instrumentation.

## 8. Authorization and execution boundary

Use this record for every external action class:

```yaml
action_id: AUTH-NNN
mode: PREPARE_ONLY | AUTHORIZED_EXECUTION
action: deploy | publish | schedule | enable_ordering | change_price | charge | import | announce | send | other
authorizer: ""
authorized_at: ""
account_or_system: ""
identity_or_tenant: ""
environment_or_domain: ""
targets_or_audience: []
asset_or_release_versions: []
maximum_scope: ""
spend_or_charge_limit: ""
time_window: ""
excluded_actions: []
rollback_authority: ""
verification_required: ""
status: valid | missing | expired | mismatched | consumed
```

Classify actions:

| Class | Examples | Default behavior |
|---|---|---|
| Local and reversible | Draft copy, edit local files, create checklists, inspect code | Perform in scope |
| External and reversible | Stage a release, create an unpublished draft, schedule within a reversible window | Require exact authorization and verify |
| External and consequential | Production deploy, public publish, enable ordering, import customer data, send outreach | Require exact authorization, final preflight, monitoring, and rollback |
| Irreversible or difficult to reverse | Charge, spend, delete, sign, disclose private data, make binding terms | Require unambiguous authority and target; stop on uncertainty |

Do not expand authorization by analogy. A deployment does not authorize an announcement. A test customer list does not authorize messaging. A price approval does not authorize charges. A staging approval does not authorize production.

Immediately before execution verify the live account, target, environment, versions, rendered content, audience, price, data, timing, capacity, monitoring, and rollback. Stop on mismatch.

## 9. Readiness checklist

Use `.icstack/artifacts/launch-checklist.md`. Mark every row `PASS`, `FAIL`, `BLOCKED`, or `N/A`; include evidence IDs and owner. Explain every `N/A`.

### Product and release

- [ ] Reviewed implementation matches the selected release.
- [ ] QA exercised the actual critical customer paths and principal failures.
- [ ] Critical defects are resolved and reverified.
- [ ] Accepted noncritical defects and customer effects are disclosed.
- [ ] Production configuration, dependencies, secrets, migrations, backups, and observability are ready.
- [ ] Release, rollback artifact, and recovery steps are versioned.

### Customer, offer, and message

- [ ] One reachable customer and circumstance are explicit.
- [ ] One need, MVS, and primary advantage are traceable to evidence.
- [ ] Scope, exclusions, price, availability, and CTA are unambiguous.
- [ ] Every public claim maps to evidence and appropriate qualification.
- [ ] Initial customers pass fit, success, support, and risk limits.
- [ ] Reference and testimonial consent are separate and truthful.

### Channel and assets

- [ ] Channel reaches the intended cohort and fits capacity.
- [ ] Correct sender, account, domain, audience, and identity are verified.
- [ ] Landing, order, demo, message, terms, onboarding, and help assets use final versions.
- [ ] Links, attachments, forms, rendering, accessibility, and mobile behavior are tested.
- [ ] Tracking events and attribution are verified without exposing prohibited data.

### Ordering through support

- [ ] Ordering or access request works on the real intended path.
- [ ] Payment works, or the non-payment model and evidence objective are explicit.
- [ ] Fulfillment, provisioning, scheduling, installation, or delivery works.
- [ ] Onboarding, training, and first-value path work for representative customers.
- [ ] Support contact, service level, escalation, cancellation, and refund work.
- [ ] Manual stages have owner, trigger, capacity, fallback, and completion evidence.
- [ ] Normal and principal failure paths completed a dry run.

### Measurement and safety

- [ ] Experiment metric and thresholds were fixed before execution.
- [ ] Numerator, denominator, window, source, segmentation, and data-quality check are defined.
- [ ] Capacity, cost, support, defect, incident, refund, complaint, and harm guardrails are set.
- [ ] Consent, privacy, data handling, accessibility, security, platform, and current compliance needs are treated.
- [ ] Monitoring and incident owners know when to pause.

### Execution and recovery

- [ ] Every external action has an exact valid authorization record.
- [ ] Final target and version preflight matches that authorization.
- [ ] Pause and rollback triggers are objective.
- [ ] Rollback and customer/data recovery were tested at appropriate fidelity.
- [ ] Append-only event logging and real-surface verification are ready.

Any `FAIL` or `BLOCKED` critical row prevents execution. A critical `N/A` without a sound reason also fails.

## 10. Launch event states

Append one JSON object per transition to `.icstack/artifacts/launch-activity.jsonl`:

```json
{"event_id":"LE-NNN","occurred_at":"ISO-8601","launch_id":"LAUNCH-NNN","action_id":"AUTH-NNN-or-null","state":"prepared","object_type":"asset|release|offer|order|payment|delivery|customer","object_id":"","account_environment":"","actor":"","evidence_ids":[],"source_locator":"","prior_state":null,"details":"","error":null}
```

Use states precisely:

| State | Minimum proof | Does not prove |
|---|---|---|
| `prepared` | Local artifact passes internal checks | Approval, scheduling, or external existence |
| `approved` | Named approval for exact version and scope | External execution |
| `staged` | Object visible in non-public target environment | Production release or customer access |
| `scheduled` | Provider confirms future action and time | Publication, delivery, or availability |
| `deployed` | Deployment provider confirms exact release | Correct public route or successful use |
| `published` | Public object exists at exact destination | Product availability or demand |
| `available` | Intended customer can independently access, order, or use the bounded offer | Order, payment, or value |
| `ordered` | Order record exists and is attributable | Payment or fulfillment |
| `paid` | Payment system confirms settled state appropriate to model | Delivery or satisfaction |
| `delivered` | Delivery completion evidence exists | Onboarding, use, or value |
| `onboarded` | Defined onboarding completion event occurs | Customer outcome or retention |
| `customer_value_observed` | Directly observed or measured defined outcome | Repeatable demand or scale readiness |
| `paused` | Exposure stopped under a guardrail | Recovery or rollback |
| `rolled_back` | Prior exposure removed or restored and checked | No residual customer/data effect |
| `attempted` | Execution began but success is unconfirmed | Any success state |
| `failed` | Action or verification failed with error evidence | Rollback completion |
| `cancelled` | Planned or scheduled action was cancelled and confirmed | Removal of already-created effects |

Record provider IDs or URLs only when safe. Do not store secrets, credentials, payment data, or unnecessary personal information in the event log.

Reconcile provider state, the public surface, order and payment systems, support, and analytics before closure. Preserve uncertainty as uncertainty.

## 11. Rollback and incident plan

Define rollback before the exposure that may require it.

Use:

```yaml
incident_owner: ""
monitoring_owner: ""
observation_window: ""
triggers:
  - id: RB-001
    metric_or_event: ""
    threshold: ""
    source: ""
    immediate_pause: ""
    customer_action: ""
    rollback_action: ""
    irreversible_or_residual_effects: []
    escalation_to: ""
    recovery_evidence: ""
rollback_sequence:
  - step: 1
    action: ""
    owner: ""
    expected_time: ""
    verification: ""
communications:
  internal: ""
  affected_customer: ""
  public_if_required: ""
post_incident_handoff: ""
```

Set triggers for applicable risks: critical error, data exposure, security event, customer harm, accessibility failure, incorrect price or charge, fulfillment failure, support overload, unacceptable defect or return rate, complaint or opt-out signal, cost overrun, or capacity breach.

Prefer reversible exposure: feature flag, bounded cohort, small inventory, manual approval, rate limit, scheduled window, or narrow geography. Do not call a destructive or stateful change reversible merely because code can be redeployed.

Test rollback at a fidelity proportional to risk. Verify the post-rollback customer route, data state, financial state, monitoring, and residual commitments. If rollback cannot safely undo the material exposure, require stronger authorization and a containment plan before launch.

## 12. Measurement and experiment contract

Treat launch as an evidence-producing test. Define:

- one primary hypothesis;
- one customer or delivery unit;
- one cohort and window;
- one primary outcome;
- funnel events with unambiguous definitions;
- acceptance and failure thresholds fixed before execution;
- customer-outcome, safety, delivery, support, cost, and capacity guardrails;
- source systems, attribution, and data-quality checks;
- the decision that results can inform.

Useful states may include:

```text
eligible -> reached -> visited -> ordered_or_activated -> paid_or_committed -> delivered -> first_value -> repeated_use_or_renewal
```

Choose only states appropriate to the model. Define each numerator and denominator. Do not treat unknown delivery, missing telemetry, or untracked eligibility as zero.

Separate:

- exposure from reach;
- reach from response;
- response from order;
- order from payment;
- payment from delivery;
- delivery from customer value;
- customer value from retention or repeat purchase;
- a bounded launch result from repeatable demand.

Set thresholds from the customer promise, economics, delivery capacity, risk, and decision. Do not borrow a generic conversion benchmark. Do not change thresholds after seeing results; create a new experiment version.

Hand raw and reconciled evidence to `$unleash-measure`. Let `$unleash-decision` interpret continue, narrow, redesign, another experiment, pivot, or stop.

## 13. Failure and rejection matrix

| Condition | Launch decision | Required action | Handoff |
|---|---|---|---|
| Customer or offer is broad, contradictory, or undefined | `NOT_READY_TO_LAUNCH` | Return one exact premise gap | `$unleash-wedge` or `$unleash-prd` |
| Primary claim lacks evidence | `NOT_READY_TO_LAUNCH` | Remove or test the claim | `$unleash-advantage` or `$unleash-experiment` |
| Actual critical behavior was not QA tested | `NOT_READY_TO_LAUNCH` | Exercise the real surface | `$unleash-qa` |
| Reproducible critical product defect | `NOT_READY_TO_LAUNCH` | Fix and reverify | `$unleash-build` |
| Critical delivery stage lacks owner, fallback, capacity, or proof | `NOT_READY_TO_LAUNCH` | Complete and dry-run that stage | appropriate operating owner |
| Unresolved compliance, security, privacy, safety, accessibility, or platform risk | `BLOCKED` or `NOT_READY_TO_LAUNCH` | Obtain current specialist treatment | `$unleash-risk` |
| Assets and delivery are ready but external permission is absent | `READY_AWAITING_AUTHORIZATION` | Present exact action scope and verification | user or authorized operator |
| Live identity, account, target, price, audience, or environment mismatches approval | `BLOCKED` | Stop; resolve identity and authority | authorized operator |
| Execution has no visible success confirmation | preserve `attempted` or `failed` | Inspect provider and real surface | operating owner |
| Guardrail triggers after exposure | `paused` or `rolled_back` | Contain, recover, and verify | `$unleash-measure` or `$unleash-risk` |
| Launch is live but results are not yet interpretable | `EXECUTED_AND_VERIFIED` only for launch state | Continue bounded observation | `$unleash-measure` |
| One customer succeeds | record actual event only | Measure outcome and repeatability | `$unleash-measure` |
| No customer accepts | preserve failure | Measure against predeclared threshold | `$unleash-measure` then `$unleash-decision` |

Do not rescue a failed launch by widening the customer, changing the price, adding features, or relabeling the threshold mid-run. Pause, version the change, and route the changed premise.

## 14. Closure and handoff

Use this closure exactly:

```text
STATUS: done | done with concerns | blocked | needs context
DECISION: NOT_READY_TO_LAUNCH | READY_AWAITING_AUTHORIZATION | READY_FOR_AUTHORIZED_EXECUTION | EXECUTED_AND_VERIFIED, with reason
EVIDENCE: <owned artifacts>; strongest supporting IDs; strongest conflicting IDs or unknown
NEXT ACTION:
  owner: <one owner>
  action: <one concrete action>
  completion condition: <one observable result>
HANDOFF:
  specialist: <exactly one next specialist>
  artifact paths: <exact paths and versions>
  open assumptions: <IDs or none>
  evidence IDs: <supporting and conflicting IDs>
  decision required: <receiver-owned decision>
  completion condition: <observable gate>
```

Valid next actions include:

- “QA owner will execute checkout, failed-payment, refund, and duplicate-order scenarios on release R-17 and attach evidence to the QA report; complete when every critical case passes or one reproducible blocker is recorded.”
- “Authorized operator will publish asset LP-004 to the approved production domain for cohort C-002, verify the public route and order path, and append provider and real-surface evidence; complete when state is `available` or a truthful failure event is recorded.”
- “Measurement owner will reconcile eligible, ordered, paid, delivered, and first-value events for cohort C-002 through the predeclared seven-day window; complete when every metric is marked met, missed, or inconclusive with numerator and denominator.”

Invalid next actions include “launch soon,” “promote it,” “get feedback,” “watch the numbers,” and “keep building.”

Choose one handoff based on the current bottleneck. Do not emit a menu of specialists.

## 15. Final audit

Before closing, confirm:

1. **Ownership:** The skill decided only launch readiness and bounded execution.
2. **Customer:** The initial customer and circumstance are reachable and specific.
3. **Product:** QA exercised actual critical behavior and reverified fixes.
4. **Claim truth:** Every public claim has evidence, scope, and limitations.
5. **Channel:** The selected channel reaches the bounded cohort and fits capacity.
6. **Assets:** Final assets were inspected at their real destinations.
7. **Delivery:** Ordering through support has owners, triggers, capacity, fallbacks, and proof.
8. **Initial cohort:** Fit and success probability outweigh prestige.
9. **Measurement:** Thresholds predate results and states are defined separately.
10. **Recovery:** Pause, rollback, customer, data, and financial recovery are executable.
11. **Authority:** Every external action stayed inside exact authorization.
12. **Truthful states:** Prepared, staged, scheduled, deployed, published, available, ordered, paid, delivered, and customer value were never conflated.
13. **Evidence:** Support, conflict, unknowns, and failures remain visible.
14. **Persistence:** Owned artifacts are direct files under `.icstack/artifacts/`; shared JSONL history is append-only.
15. **Action closure:** One owner, one action, one completion condition, and one handoff remain.
