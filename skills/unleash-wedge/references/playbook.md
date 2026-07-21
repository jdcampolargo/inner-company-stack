# Wedge and bowling-pin playbook

Use this reference to run the subtraction test and write the `wedge-and-bowling-pins` artifact under `.icstack/artifacts/`.

## Wedge statement

```text
For [reachable first customer] in [specific circumstance], satisfy [bounded need]
so they achieve [observable outcome], using [solution mechanism]. They choose it
over [current alternative] because [one customer-valued advantage], enabled by
[specific controlled STARS].
```

Every bracket needs evidence or a linked assumption. The customer must be recruitable; the outcome must be observable; the advantage must be relative to a real substitute.

## Two-axis scope ladder

```yaml
customer_set_axis:
  one_step_down: {customer: string, qualifiers: []}
  original: {customer: string, qualifiers: []}
  upsized: {customer: string, qualifier_removed: string}
  supersized: {customer: string, qualifier_removed: string}
need_axis:
  one_step_down: {need: string, qualifiers: []}
  original: {need: string, qualifiers: []}
  upsized: {need: string, qualifier_removed: string}
  supersized: {need: string, qualifier_removed: string}
vision:
  customer_set: string
  enduring_need: string
  excluded_solution_commitments: []
```

Generate each axis separately before combining them. Do not call an upsized row evidence of a market.

## Scope comparison

| Dimension | Question |
|---|---|
| Need | Is the consequence meaningful and evidenced? |
| Reach | Can the team recruit and serve this customer now? |
| Alternative | What must the customer stop, replace, or change? |
| Advantage | Is the valued difference stronger at this scope? |
| STARS | Which controlled resources causally help? |
| Gaps | Can blockers close before the opportunity window? |
| Delivery | Can the full order-to-value and recovery flow run? |
| Safeguards | Are safety, legal, privacy, security, accessibility, and ethics covered? |
| Economics | Can a real price or costly-commitment test be run? |
| Learning | Will success or failure change a decision and create transferable knowledge? |

Choose the smallest row that passes all columns.

## Recursive subtraction card

```yaml
component: string
classification: advantage | customer_acceptance | channel_acceptance | delivery | safeguard | deferred | excluded
evidence_or_basis: string
if_removed: string
customer_outcome_survives: yes | no | unknown
acceptance_survives: yes | no | unknown
test_interpretability_survives: yes | no | unknown
decision: keep | remove | test
```

Repeat at solution, feature, workflow, and implementation levels. An `unknown` inclusion needs a test; it is not automatically kept.

## Serviceability gate

Pass only if:

- one customer, circumstance, need, alternative, and advantage are explicit;
- a real need and repeatable logic survive narrowing;
- the customer is reachable;
- resources can deliver the test in time;
- acceptance, delivery, and safeguards are complete;
- price or costly commitment can be tested when relevant;
- another subtraction would destroy value, acceptance, safety, or learning;
- the highest-risk assumption and kill criterion are named.

## Bowling-pin edge

```yaml
from_pin: pin-###
to_pin: pin-###
customer_set_change: string
need_change: string
adjacency_reason: string
prerequisite_evidence: []
resources_required: []
resources_created_by_prior_pin:
  customer_knowledge: []
  operating_knowledge: []
  technology: []
  distribution: []
  credibility_and_references: []
  relationships: []
  revenue_or_cash: []
  data: []
  delivery_skill: []
advantage_at_transition: string
success_signal: string
failure_or_narrow_signal: string
confidence: low | medium | high
review_trigger: string
```

Reject an edge when the prior pin does not materially reduce the next pin's uncertainty, cost, or delivery burden. Shared branding or an imagined platform does not prove adjacency.

## Backward-from-vision check

```yaml
need_directness:
  actual_customer_context: string
  current_approach_reaches_context: yes | no | unknown
  failures: []
scalability:
  capital_constraints: []
  labor_constraints: []
  channel_constraints: []
  regulatory_constraints: []
  operating_constraints: []
credible_path_exists: yes | no | unknown
redesigned_start_if_no:
  customer: string
  need: string
  mechanism: string
  different_resources_required: []
```

## Artifact outline

```markdown
# Wedge and Bowling-Pin Path

## Decision Context
- Opportunity ID, artifact versions, proposed six-way implication, review date

## Opportunity Invariants
- Customer, circumstance, current/preferable states, alternative, advantage, STARS

## Wedge
- Wedge statement and first-customer recruiting boundary

## Scope Ladders
- Separate customer-set and need ladders

## One-Step-Down Test
- Candidate, evidence, result, and why subtraction stopped

## Minimum Acceptance Package
- Advantage, acceptance, channel, delivery, safeguard, deferred, excluded

## Resource and Delivery Feasibility
- Available resources, gaps, end-to-end test, highest-risk assumption

## Need-Centered Vision
- Enduring customer need without product lock-in

## Bowling-Pin Path
- One active sequence and resource-compounding edges

## Backward-from-Vision Check
- Need directness, scalability, and redesign if needed

## Risks and Kill Criteria
- Contradictions, assumptions, review triggers

## Decision
- Owned wedge verdict only: WEDGE_SERVICEABLE | WEDGE_NEEDS_REWORK | NO_SERVICEABLE_WEDGE

## Recommendation
- Proposed six-way implication only: CONTINUE | NARROW | REDESIGN | RUN ANOTHER EXPERIMENT | PIVOT | STOP
- `$unleash-decision` accepts, rejects, or supersedes it in the canonical ledger

## Next Action
- Owner, action, timebox, completion evidence

## Handoff
- `$unleash-decision` only, artifact, ledger IDs, proposed implication, requested
  canonical decision, requested sequential route, acceptance condition
```

## Special cases

- **Broad platform:** reduce to one participant, one circumstance, one workflow, one alternative, and one advantage. Treat a materially different second side as a later candidate.
- **Existing overbuilt product:** inspect the real surface and find the smallest observed value path; propose isolation or removal tests rather than editing code here.
- **No product:** use the lowest-fidelity faithful test: concierge delivery, manually produced output, linked screens, model, sample, or actual service.
- **Capital-intensive scope:** downsize first; then consider partners only for non-strategic capacity with full dependency cost.
- **Strong local STARS:** a local wedge is valid when its next pin shows how earned knowledge, reputation, or relationships transfer.
- **No adjacent pin:** do not invent one. A focused company may still be viable;
  otherwise propose redesign backward from the vision and give that implication only
  to `$unleash-decision`.

## Final audit

Reject the artifact unless the wedge is narrower than the chosen opportunity,
one-step-down logic explains where subtraction stopped, every inclusion has a
value/acceptance/delivery/safeguard basis, future pins compound resources, one path is
active, the wedge verdict is separate from the proposed six-way implication, and one
real next action plus exactly one current handoff to `$unleash-decision` are recorded.
Reject any claim that this specialist wrote the canonical decision ledger.
