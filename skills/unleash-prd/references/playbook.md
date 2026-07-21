# Product Requirements Playbook

Use this reference to structure, test, and hand off
`.icstack/artifacts/product-prd.md`. Keep the PRD specific to the approved MVS. This
playbook supplies record shapes and checks; the main skill owns sequence, authority,
and stop behavior.

## Contents

1. Type system and identity rules
2. Admission and subtraction records
3. Product requirements artifact template
4. Requirement-writing patterns
5. Acceptance and analytics patterns
6. Traceability audit
7. Review and rejection checks
8. Change-request and handoff packets
9. Worked examples

## 1. Type system and identity rules

Use stable IDs that survive editing. Never renumber a published ID to close a gap.
Mark deleted or replaced records `superseded` and link their replacement.

```text
US-###    user story
FR-###    functional requirement
NFR-###   nonfunctional requirement
PERM-###  permission or data rule
ERR-###   failure and recovery rule
EDGE-###  edge case
AC-###    acceptance criterion
AN-###    analytics event
NG-###    non-goal
CR-###    upstream change request
RV-###    review finding
```

Use these closed enums:

```text
PRD status: DRAFT | READY | READY_WITH_ASSUMPTIONS | RETURN_UPSTREAM | BLOCKED | SUPERSEDED
Record status: proposed | approved | deferred | rejected | superseded
Evidence label: OBSERVED | MEASURED | REPORTED | SOURCED | INFERRED | ASSUMED | UNKNOWN
Priority: must | should | could
Risk: low | medium | high | critical
Review disposition: accepted | revised | returned_upstream | rejected | duplicate
```

### Source references

Every functional requirement, nonfunctional requirement, permission/data rule,
failure rule, acceptance criterion, and analytics event must have `source_refs`.

```yaml
source_refs:
  - ref: ev_123
    label: OBSERVED
    supports: "Dispatchers re-enter delayed orders into a spreadsheet."
  - ref: as_456
    label: ASSUMED
    supports: "One-minute notification latency is sufficient."
    risk: high
    resolution: "Measure tolerance in experiment exp_007."
```

Use real state IDs rather than inventing prettier aliases. Where existing IDs do not
encode an epistemic label, supply the label in the PRD. `INFERRED` items must cite the
evidence they reason from. `UNKNOWN` can appear in the open-questions section but
cannot support an approved requirement; convert it to a labeled assumption with a
test or return upstream.

### Requirement record

```yaml
id: FR-001
status: approved
priority: must
actor: ""
trigger: ""
preconditions: []
behavior: "The solution shall ..."
inputs: []
outputs: []
state_change: ""
failure_refs: [ERR-001]
permission_refs: [PERM-001]
acceptance_refs: [AC-001]
analytics_refs: [AN-001]
source_refs: []
supersedes: null
```

Use the same identity and lineage fields for all typed records. Add only fields that
clarify behavior or verification.

## 2. Admission and subtraction records

Before drafting, record the upstream admission decision:

```yaml
admission:
  opportunity_id: ""
  target_customer: ""
  trigger: ""
  current_state: ""
  desired_outcome: ""
  current_alternative: ""
  primary_advantage: ""
  wedge_artifact: ""
  experiment_id: ""
  experiment_metric: ""
  experiment_threshold: ""
  evidence_ids: []
  assumption_ids: []
  contradictions: []
  verdict: admitted | return_upstream | blocked
```

For every proposed capability, complete a subtraction record:

```yaml
component: ""
candidate_requirement_ids: []
admission_reason: advantage_delivery | customer_acceptance | channel_acceptance | safety | legal | privacy | delivery | reliable_use
source_refs: []
removal_effect: ""
customer_still_gets_promised_outcome: yes | no | unknown
decision: include | defer | remove | return_upstream
revisit_trigger: ""
```

Include only when removal would break the primary advantage, customer or channel
acceptance, a binding obligation, delivery, or reliable use. If the answer is
`unknown`, do not hide it inside scope. Convert it into a decisive assumption/test or
defer it.

## 3. Product requirements artifact template

Write the canonical artifact using this structure. Omit inapplicable subsections only
when the omission is explicit and justified.

```markdown
# Product Requirements Contract

## Metadata and lineage
- Venture ID:
- Opportunity ID:
- PRD version:
- Status: DRAFT | READY | READY_WITH_ASSUMPTIONS | RETURN_UPSTREAM | BLOCKED | SUPERSEDED
- Owner: unleash-prd
- Created:
- Updated:
- Supersedes:
- Input artifacts:
- Repository revision inspected:
- Working surface inspected:

## Decision and scope
- Decision:
- Target customer and roles:
- Triggering context:
- Current state and alternative:
- Desired outcome:
- Primary advantage:
- Narrow value promise:
- Experiment ID, metric, and threshold:
- Price or commitment hypothesis:

## Evidence and assumptions index
| Ref | Label | Claim | Source or test | Strength/risk | Supports | Conflicts with |
|---|---|---|---|---|---|---|

## Current workflow
| Step | Actor | Action/system | Input | Output | Friction/failure | Evidence refs |
|---:|---|---|---|---|---|---|

## Desired workflow
| Step | Actor | Trigger/action | Solution behavior | Output/state | Manual owner | Failure recovery | Source refs |
|---:|---|---|---|---|---|---|---|

## MVS boundary
### Included capabilities
<subtraction records>

### Deferred capabilities
| Item | Why not now | Revisit trigger | Source refs |
|---|---|---|---|

### Non-goals
| ID | Explicitly not promised | Reason | Revisit trigger | Source refs |
|---|---|---|---|---|

## Roles and permissions
<PERM records, including buyer/user/admin/operator/channel distinctions>

## User stories
<US records with actor, trigger, job, outcome, FR refs, AC refs, source refs>

## Functional requirements
<FR records>

## Nonfunctional requirements
<NFR records with metric, target, measurement method, environment, and source refs>

## Data and privacy
- Data inventory and classification:
- Collection purpose:
- Consent or legal basis owner:
- Retention/deletion expectation:
- Access and audit needs:
- Sensitive-data exclusions:
- Open risk review requests:

## Validation, errors, and recovery
<ERR and EDGE records with detection, visible behavior, system behavior, recovery, observability, and source refs>

## Acceptance criteria
<AC records with Given/When/Then, mapped requirement IDs, test level, source refs>

## Analytics and experiment measurement
<AN records with trigger, entity, properties, metric formula, success/failure meaning, privacy, retention, and source refs>

## Rollout and rollback
- Cohort and eligibility:
- Feature exposure/control:
- Preconditions:
- Data migration/backfill:
- Monitoring and alert owner:
- Support owner and escalation:
- Rollback trigger:
- Rollback action and verification:

## Test map
| Requirement | Acceptance criteria | Test level | Environment/data | Risk | Owner |
|---|---|---|---|---|---|

## Traceability matrix
| Record ID | Source refs | Parent scope/story | Acceptance refs | Analytics refs | Status |
|---|---|---|---|---|---|

## Open questions and change requests
<CR records with owner, decision required, evidence gap, due condition, blocking effect>

## Review record
| Finding ID | Reviewer lens | Finding | Severity | Disposition | Evidence/change ref |
|---|---|---|---|---|---|

## Closure
- STATUS:
- DECISION:
- EVIDENCE:
- OPEN ASSUMPTIONS:
- VALIDATION:
- NEXT ACTION:
- HANDOFF:
```

## 4. Requirement-writing patterns

### User story

Use a story to expose actor, context, job, and outcome. Do not use it as the only
specification.

```yaml
id: US-001
actor: "operations dispatcher"
trigger: "a committed delivery is predicted to miss its window"
job: "identify the exception and select a recovery action"
outcome: "the affected customer receives a feasible revised plan"
requirement_refs: [FR-001, FR-002]
acceptance_refs: [AC-001, AC-002]
source_refs: [ev_123]
```

Avoid: “As a user, I want an AI dashboard so I can be productive.” It names a feature,
not a customer job, and supplies no evidence.

### Functional requirement

State externally observable behavior. Include actor, trigger, input, output, state
change, and failure linkage.

Good pattern:

```text
When an authorized dispatcher opens an unresolved exception, the solution shall show
the committed window, predicted delay range, source timestamp, and available recovery
actions for that shipment.
```

Avoid implementation prescriptions such as “Use WebSockets and Redis to stream a
React card.” Put true platform constraints in the constraint index; let architecture
choose the mechanism.

### Nonfunctional requirement

Make the target measurable and name its conditions:

```yaml
id: NFR-001
quality: latency
target: "95% of eligible exceptions become visible within 60 seconds of source receipt"
measurement_method: "server event timestamps; denominator is all eligible source events"
environment: "production-like beta environment"
failure_consequence: "delayed recovery action and corrupted experiment result"
source_refs:
  - {ref: as_456, label: ASSUMED, supports: "60 seconds is acceptable", risk: high}
```

“Fast,” “scalable,” “secure,” “intuitive,” and “enterprise-ready” are not testable
requirements.

### Permissions and data

For every role, state allowed read/write/action scope, denial behavior, audit behavior,
and source refs. Separate customer-facing behavior from operator overrides. Never
assume every authenticated user may view every venture, customer, or record.

For each data element, record collection purpose, source, sensitivity, access,
retention, deletion, export, and prohibited uses. Route legal interpretations to
`$unleash-risk`; preserve them as constraints with provenance.

### Failure and recovery

Use this record:

```yaml
id: ERR-001
condition: "source feed is stale beyond the agreed interval"
detection: "last successful receipt timestamp exceeds the interval"
customer_visible_behavior: "mark estimates stale and suppress unsupported recovery claims"
system_behavior: "retain last known record without treating it as current"
recovery: "resume on verified receipt; re-evaluate affected exceptions"
observability: "emit source_stale and source_recovered events with integration ID"
risk: high
source_refs: [ev_789, as_790]
acceptance_refs: [AC-010, AC-011]
```

Cover timeout, partial data, duplicate input, interruption, retry, permission denial,
concurrent change, stale state, irreversible action, and rollback when relevant. Do
not add generic edge cases unrelated to the actual value loop.

### Non-goal

A non-goal prevents accidental scope growth. State what is not promised, why, and the
evidence-based trigger for reconsideration. “Future enhancement” is not a reason.

```yaml
id: NG-001
not_promised: "automatically renegotiate carrier contracts"
reason: "not required to test exception recovery value"
revisit_trigger: "three beta customers fail to recover because contract terms are unavailable"
source_refs: [ev_123]
```

## 5. Acceptance and analytics patterns

### Acceptance criterion

Each criterion must fail when required customer behavior fails. Map it to one or more
requirements and source refs.

```yaml
id: AC-001
requirement_refs: [FR-001]
given: "an authorized dispatcher and an unresolved eligible exception"
when: "the dispatcher opens the exception"
then:
  - "the committed window and predicted delay range are visible"
  - "the source timestamp is visible"
  - "only currently permitted recovery actions are offered"
negative_case: "an unauthorized user receives no exception details"
test_level: behavioral-integration
source_refs: [ev_123, as_456]
```

Reject criteria such as “API returns 200,” “page looks good,” or “feature works.” Such
checks may exist downstream but cannot replace customer-visible acceptance.

### Analytics event

Analytics must answer a decision. Define denominator and failure semantics, not only
event names.

```yaml
id: AN-001
name: exception_recovery_completed
decision_question: "Do dispatchers resolve eligible exceptions within the experiment window?"
trigger: "recovery action reaches a confirmed terminal state"
actor_or_entity: "dispatcher ID pseudonym and shipment ID pseudonym"
required_properties:
  - experiment_cohort
  - action_type
  - source_received_at
  - recovery_started_at
  - recovery_confirmed_at
  - terminal_result
metric_mapping: "successful confirmations / all eligible exceptions"
success_semantics: "terminal_result=confirmed within threshold"
failure_semantics: "failed, abandoned, timed out, or missing confirmation"
deduplication: "one terminal event per experiment + shipment + recovery attempt"
privacy: "no customer message body or raw address"
retention: "experiment window plus approved analysis period"
source_refs: [ev_123, as_456]
```

Do not create events with no owner or decision use. Do not equate page views, clicks,
waitlist entries, or compliments with the promised outcome unless the experiment
explicitly tests that behavior.

### Metric completeness check

For every experiment metric, define:

- population and eligibility;
- numerator and denominator;
- start and end timestamps;
- inclusion, exclusion, and deduplication rules;
- success, failure, cancellation, timeout, and missing-data treatment;
- cohort assignment;
- guardrail metrics;
- privacy and retention;
- the precommitted threshold and the decision it changes.

## 6. Traceability audit

Audit in both directions.

### Forward audit

For every evidence or assumption reference, list the scope item, requirements,
acceptance criteria, analytics events, and open risks it supports. Flag unused high-risk
assumptions because they may indicate stale strategy or missing scope.

### Backward audit

For every `FR`, `NFR`, `PERM`, `ERR`, `AC`, and `AN`:

1. Resolve every source reference.
2. Require at least one terminal evidence or assumption reference.
3. Verify the cited claim actually supports the behavior or target.
4. Preserve counterevidence.
5. Map requirements to acceptance criteria.
6. Map analytics to a named decision question.
7. Reject circular chains such as `FR-001 -> AC-001 -> FR-001` with no source.

Use a coverage summary:

```yaml
traceability_audit:
  records_checked: 0
  records_with_resolvable_sources: 0
  requirements_with_acceptance: 0
  analytics_with_decision_question: 0
  untraceable_records: []
  orphan_acceptance_criteria: []
  orphan_analytics_events: []
  circular_chains: []
  contradictory_sources: []
  result: pass | fail
```

A PRD cannot be `READY` while this audit fails.

## 7. Review and rejection checks

### Product lens

- Does one target customer receive one promised outcome?
- Does the current alternative appear explicitly?
- Does included scope instantiate the primary advantage or a necessary enabler?
- Can any included item be removed without changing value or acceptance?
- Are price/commitment and experiment threshold reflected in behavior?
- Are non-goals specific enough to prevent platform creep?

### UX lens

- Are actors, triggers, tasks, states, outputs, and recovery defined without dictating
  screens?
- Are empty, loading, partial, stale, success, failure, denied, interrupted, and
  resumed states covered where relevant?
- Are content, trust, accessibility, device, and localization constraints explicit?
- Can UX change the interaction without violating a hidden implementation demand?

### Architecture lens

- Are data, integrations, permissions, volume, latency, reliability, security,
  observability, migration, and rollback targets explicit?
- Are targets measured in named environments?
- Are manual and external-system boundaries visible?
- Has the PRD avoided selecting technologies without a binding constraint?

### QA lens

- Can every acceptance criterion be executed and objectively pass or fail?
- Do negative and recovery cases cover the highest consequence failures?
- Can experiment metrics be reconstructed from specified events and denominators?
- Are test data, roles, environments, and external dependencies identifiable?
- Can QA distinguish a product defect from missing/invalid upstream evidence?

### Automatic rejection triggers

Return the packet upstream or block it when any of these remain material:

- broad or unreachable customer;
- need stated as a requested feature;
- missing current alternative;
- unsupported advantage;
- multi-advantage bundle that prevents causal learning;
- no precommitted experiment decision;
- unsafe or legally indeterminate behavior with no risk owner;
- untraceable requirement, criterion, or analytics event;
- acceptance based only on implementation internals;
- analytics with no decision question or denominator;
- open critical issue with no owner and completion condition.

## 8. Change-request and handoff packets

### Upstream change request

```yaml
id: CR-001
status: open
owner: unleash-needs | unleash-alternatives | unleash-advantage | unleash-choose | unleash-wedge | unleash-experiment | unleash-pricing | unleash-risk | unleash-launch | unleash-decision
decision_required: ""
conflict_or_gap: ""
affected_record_ids: []
evidence_for: []
evidence_against: []
assumption_ids: []
why_prd_cannot_decide: ""
completion_condition: ""
blocking_effect: blocks_all | blocks_records | nonblocking
```

Use `unleash-needs` for the customer/need, `unleash-alternatives` for the current
alternative, `unleash-advantage` for the primary advantage, `unleash-choose` for the
selected opportunity, `unleash-wedge` for the MVS boundary, `unleash-experiment` for
the hypothesis/metric/threshold/consequence, `unleash-pricing` for commercial terms,
and `unleash-risk` for privacy/security/safety/legal/consent/retention policy. Use
`unleash-launch` for launch policy/sequencing and `unleash-decision` for a canonical
venture outcome. Put exactly one owner in each change request. Do not repair another
specialist's decision by changing the PRD quietly.

### Handoff packet

```yaml
venture_id: ""
opportunity_id: ""
from: unleash-prd
primary_receiver: unleash-needs | unleash-alternatives | unleash-advantage | unleash-choose | unleash-wedge | unleash-experiment | unleash-pricing | unleash-risk | unleash-launch | unleash-decision | unleash-ux | unleash-architecture | unleash-qa
prd_path: ".icstack/artifacts/product-prd.md"
prd_version: ""
prd_status: READY | READY_WITH_ASSUMPTIONS
requested_decision: ""
required_output_path: ""
evidence_ids: []
assumption_ids: []
contradictory_evidence_ids: []
open_change_requests: []
authority_boundary: ""
completion_condition: ""
next_action:
  owner: ""
  action: ""
  due_condition: ""
  observable_completion: ""
```

Choose the primary receiver by the next bottleneck:

- use `$unleash-ux` when flow and interaction states are undecided;
- use `$unleash-architecture` when technical feasibility or a high-risk system
  boundary is the next uncertainty;
- use `$unleash-qa` when the main need is early test-plan challenge against a stable
  flow and architecture.

Other specialists may read the durable artifact later, but exactly one receiver owns
the current executable handoff. If several gaps exist, route the highest-consequence
root cause now and leave the rest as queued, non-executable change requests.

## 9. Worked examples

### Reject a fashionable feature request

Input: “Customers want an AI operations dashboard.”

Reject as a requirement because it does not establish customer, trigger, current
workflow, preferred outcome, alternative, or evidence. Return one upstream question:

> Which person's past workflow are we changing, and what did that person do the last
> time the problem occurred?

If the answer cannot be recovered, create one change request to `$unleash-needs`
because customer/need definition is the blocked decision. `$unleash-needs` may later
route a separate evidence-collection request to `$unleash-interviews`; do not fan out
the PRD handoff or polish “AI dashboard” into the PRD.

### Admit a narrow requirement

Upstream evidence shows dispatchers manually check three systems after a delivery
warning, and the experiment tests whether one consolidated exception record reduces
time to a confirmed recovery action.

Admit requirements for an eligible exception record, provenance timestamp, permitted
recovery actions, confirmation, and failure states. Defer carrier-contract
renegotiation, network-wide optimization, and general reporting because none is
necessary to expose the single recovery advantage.

### Trace one chain

```text
ev_123 OBSERVED manual three-system check
  -> US-001 dispatcher resolves a predicted late delivery
  -> FR-001 show one eligible exception with source time and recovery actions
  -> AC-001 authorized dispatcher receives correct actionable record
  -> AN-001 exception_recovery_completed
  -> experiment metric: confirmed recoveries / eligible exceptions within threshold
```

If `AN-001` records only that the screen opened, the chain is invalid: screen opening
does not establish recovery. If the latency target comes only from team preference,
cite a high-risk assumption and define how the beta resolves it.

### Real next action

Weak: “Have design review the PRD.”

Acceptable:

```text
Owner: $unleash-ux
Action: Map US-001 through US-003, AC-001 through AC-014, and ERR-001 through ERR-004
into concrete states and recovery flows in .icstack/artifacts/design-ux-spec.md.
Due condition: Before architecture freezes interface-state boundaries.
Observable completion: Every cited AC and ERR has a named interface state, transition,
or explicit non-UI disposition, and every proposed scope change is logged as a CR.
```
