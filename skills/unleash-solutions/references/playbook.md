# Solution Possibility Playbook

Use this playbook to expand one customer need into a disciplined portfolio of possible means. Keep generation broad enough to escape the first product idea and selection narrow enough to produce testable work. Do not choose the winner here.

## Contents

1. Working principles
2. Evidence procedure
3. Current-alternative scan
4. Mechanism-generation moves
5. Manual and zero-new-product tests
6. Technology and resource combinations
7. Limitations, removal, and narrowing
8. Distinctness and completeness tests
9. Artifact template and schemas
10. Rejection and failure rules
11. Handoff examples

## 1. Working principles

### Separate the end from the means

Define the need as the gap between a customer's present condition and preferable condition. Treat a requested product, feature, technology, or format as one proposed means. Preserve it as a hypothesis if useful, but reopen the solution space.

Use this sequence:

```text
customer + circumstance
  -> current state
  -> preferable state
  -> consequential gap
  -> current alternatives and limitations
  -> multiple solution mechanisms
```

Do not generate for an abstract customer. The same mechanism can be practical for one segment and unacceptable for another.

### Generate, then challenge

Separate two modes:

- Generate without prematurely optimizing the first idea.
- Challenge mechanisms with alternatives, constraints, evidence, and causal logic.

Keep two to five retained mechanisms. A longer brainstorm may live in the rejection log. Do not keep extra cards merely to appear thorough.

### Prefer difference in means, not decoration

A different color, interface, model provider, channel, price, feature bundle, or performance percentage usually leaves the mechanism unchanged. A genuinely different solution changes what causes the outcome, who performs the work, when intervention occurs, where responsibility sits, or whether the need remains at all.

### Treat every solution as provisional

A plausible mechanism is not a viable business. Customer acceptance, advantage, founder fit, economics, feasibility, product scope, and architecture belong to later specialists. Preserve uncertainty instead of resolving it through polished prose.

## 2. Evidence procedure

### Classify before interpreting

Attach an evidence ID and provenance to every factual claim. Use:

| Label | Required provenance |
|---|---|
| `OBSERVED` | What was watched, who or what was involved, context, and date |
| `MEASURED` | Instrument or calculation, sample and denominator, context, and date |
| `REPORTED` | Speaker or source role, what was said, context, and date |
| `SOURCED` | Named inspected source, link or locator, publisher, and access date |
| `INFERRED` | Premise evidence IDs and explicit reasoning |
| `ASSUMED` | Untested statement, risk, and proposed test |
| `UNKNOWN` | Missing fact and exact collection action |

Use evidence strength separately from type. A directly observed trivial inconvenience may be weak decision evidence; a verified repeat purchase may be strong.

### Preserve provenance and conflict

Never edit an assumption so it appears observed. Add a new evidence record that supersedes it. Keep contradicting evidence beside supporting evidence. Record sample and scope limits.

Use the CLI when installed:

```text
icstack evidence add --kind <kind> --claim <claim> --source <locator> --strength <weak|moderate|strong> --tags solutions,<opportunity-id>
icstack assumption add --statement <statement> --risk <low|medium|high> --test <smallest disconfirming test>
```

Do not add generated hypotheses to the evidence ledger. Add the observed behavior or inspected source, then cite that evidence from the hypothesis.

### Research current claims honestly

When research tools are available, inspect current, strong sources before claiming that a product exists, has a capability, charges a price, or serves a segment. Prefer the alternative's own product documentation for capability and pricing claims; use independent sources for adoption, results, or criticism. Record access dates because markets change.

If tools are unavailable, write `UNKNOWN` or `UNVERIFIED`. Do not transform “I did not find one” into “none exists.”

## 3. Current-alternative scan

Map alternatives before treating a new mechanism as original. Include:

| Alternative family | Diagnostic question |
|---|---|
| Direct product | What purpose-built offer addresses the same outcome? |
| Indirect product | What different category helps the customer reach it? |
| Internal tool | What spreadsheet, script, checklist, or custom workflow exists? |
| Manual work | What does the customer or staff do by hand? |
| Service or hire | Who can be paid to do the work? |
| Partner or channel | Which existing relationship supplies part of the outcome? |
| Delay | What happens when the customer postpones action? |
| Abandonment | When does the customer give up on the goal? |
| Doing nothing | Why is the consequence currently acceptable? |
| Prevention | How is the cause avoided before the gap appears? |

For each known alternative, record the customer, actual workflow, evidence of use, strength, limitation, switching burden, and whether the new hypothesis replaces or complements it. Leave exhaustive comparison to `$unleash-alternatives`.

## 4. Mechanism-generation moves

Use several moves, then combine only when each part contributes.

### Prevent or remove

Act on the source of the gap so the customer no longer needs a remedy. Change an upstream condition, eliminate recurrence, reduce exposure, or make the desired state the default.

Ask:

- What causes this gap?
- Can that cause be removed or intercepted earlier?
- What would make the customer's requested remedy unnecessary?

### Deliver as a manual service

Have a person produce the outcome before building infrastructure. Use a concierge, expert, operator, broker, installer, or field service. Make the labor and response-time limits visible.

Ask:

- Can one capable person deliver the result for one customer this week?
- Which judgment is useful and which work is merely repetitive?
- What would the service teach that a product mockup cannot?

### Change process without creating a product

Modify sequence, timing, instructions, incentives, permissions, training, or ownership. Reuse tools the customer already has. A checklist can be a real solution when the constraint is coordination rather than computation.

Ask:

- Which handoff, rule, or missing information causes the failure?
- Can a current tool support the new process?
- Would training or a decision protocol close the gap?

### Coordinate or partner

Connect existing capabilities rather than reproducing them. Use a referral, managed network, embedded workflow, distribution partner, or complement to a strong incumbent.

Ask:

- Who already owns the hard capability?
- Which coordination failure prevents the outcome?
- Does complementing an established alternative create more value than confronting it?

Do not assume a partner will participate. Record access, incentives, and permission as assumptions.

### Transfer the task

Move work to a better-positioned actor: customer to vendor, frontline to specialist, synchronous to asynchronous, local to remote, individual to group, or reactive team to upstream owner. State the new burden and consent implications.

### Enable with a tool

Give the customer a physical or digital instrument that changes what they can do. Describe the changed behavior, not the feature list. Start with the smallest tool that exposes the mechanism.

### Automate a decisive step

Automate only a step whose removal or acceleration changes the preferable-state outcome. Identify required data, exception handling, human override, and failure consequence. If a human can provide the outcome cheaply enough, keep the service hypothesis alive rather than assuming software must replace it.

### Narrow the fit

Keep a mechanism whose limitation is intolerable broadly but irrelevant for a specific reachable circumstance. Record what excludes other customers and why the remaining segment can still matter.

## 5. Manual and zero-new-product tests

### Manual-first test

For every tool or automation card, ask:

1. Could a person perform the critical step using current tools?
2. What is the minimum promise that person could fulfill?
3. Which customer behavior would show value?
4. What labor, expertise, time, or safety limit appears?

If feasible, record the manual version in the card even when another retained hypothesis is already a service. A manual version reveals hidden operations and provides an inexpensive experiment candidate.

If infeasible, state a specific reason such as response latency, hazardous exposure, regulatory restriction, inaccessible scale, or precision beyond human capability. “We want software” is not a reason.

### Zero-new-product test

Ask whether the need can be:

- prevented;
- resolved by changing a rule or sequence;
- satisfied with training or clearer information;
- routed to an existing service;
- coordinated through a partner;
- served by configuring a tool already owned;
- made irrelevant by narrowing or changing the context.

Include a zero-new-product mechanism when it is coherent. If an existing alternative already satisfies the need adequately, record “adopt the existing alternative” as an honest possibility and route the adequacy judgment to `$unleash-alternatives`.

## 6. Technology and resource combinations

Start from the need for this skill. Use STARS or technology combinations only to expand possible means, not to manufacture a need.

For a proposed combination, complete this table:

| Ingredient | Firsthand access or competence | Necessary contribution | Outcome without it | Keep/remove |
|---|---|---|---|---|
| A | evidence or assumption | causal role | unchanged/degraded/impossible | decision |
| B | evidence or assumption | causal role | unchanged/degraded/impossible | decision |

Remove mirrored duplicates and self-combinations. Try pairs before triples. Adding ingredients grows the search surface and often lowers the useful-hit rate.

Reject the combination when:

- no specific customer situation changes;
- one ingredient contributes nothing;
- novelty is the only reason to retain it;
- it recreates a well-served generic offering;
- the team lacks access and the dependency is not realistically closable;
- no cheap research action could disconfirm the customer need.

When the mechanism depends on a current or emerging technology claim, refresh that claim at run time. Do not treat examples from an older source as current market facts.

## 7. Limitations, removal, and narrowing

### Surface limitations before refinement

For each card, list:

- customer adoption burden;
- time to first value;
- manual or operational load;
- safety, privacy, legal, and reliability exposure;
- dependencies and points of failure;
- switching and integration burden;
- segments excluded;
- likely disadvantage against the status quo;
- failure consequence.

Do not neutralize a limitation with an invented feature. First ask whether it matters to the named customer and whether evidence exists.

### Use the removal ladder

Apply in order:

1. Remove decorative features.
2. Remove integrations that do not cause first value.
3. Remove automation a person can provide during testing.
4. Remove data collection not needed for the outcome or decision.
5. Remove a technology whose absence leaves the causal chain intact.
6. Remove support for customers outside the named segment.
7. Remove the new product if a process, service, or partner can deliver the result.

Record each removal. A small card should still expose the entire mechanism and its tradeoffs.

### Narrow with discipline

Narrow by circumstance, workflow, geography, urgency, role, constraint, or current alternative. Do not narrow only by demographic labels unless the label explains the mechanism.

Accept narrowing only when:

- the limitation matters less for the narrower customer;
- the customer remains reachable;
- the need remains consequential;
- the mechanism retains a plausible reason to be chosen;
- the narrow version can teach something useful about later expansion.

Reject narrowing that leaves an artificial segment constructed solely to protect the idea.

## 8. Distinctness and completeness tests

### Distinctness test

Compare each pair of retained cards. They are meaningfully different when at least one answer differs materially:

1. Which cause does the intervention act on?
2. Who performs the critical work?
3. When and where does intervention occur?
4. Who assumes responsibility for the outcome?
5. Does it prevent, serve, coordinate, transfer, or enable?
6. What does the customer do differently?

Do not count cards as different when only the interface, model, brand, price, packaging, channel, or number of features changes.

### Completeness test

Every retained card must answer:

- Who receives value, in what exact circumstance?
- What changes between current and preferable state?
- Why should the mechanism cause that change?
- What does the customer use now?
- Does this replace, complement, configure, or avoid that alternative?
- What is the simplest manual expression?
- Can the need be removed without a new product?
- What is essential and what was removed?
- What limitation is most likely to matter?
- What evidence supports and conflicts with it?
- What observation would disconfirm it?

A missing answer creates an assumption or rejection, not confident prose.

### Diversity audit

Use a non-ranking table:

| Hypothesis ID | Mechanism family | Critical actor | Intervention point | Manual? | Zero-new-product? | Essential technology | Distinct from each other card because |
|---|---|---|---|---|---|---|---|

If every row differs only in the last technology or feature column, regenerate.

## 9. Artifact template and schemas

Store the canonical artifact at `.icstack/artifacts/solution-hypotheses.md`. Use this structure exactly enough for handoff validation:

```markdown
---
artifact_type: solution-hypotheses
schema_version: 1
venture_id: <stable-id>
opportunity_id: <opp-id>
owner: unleash-solutions
status: draft | complete | blocked | superseded
created_at: <ISO timestamp>
updated_at: <ISO timestamp>
---

# Solution Possibilities

## Input Lineage

## Need Frame

## Current Alternatives

## Solution Hypotheses

### <SOL-001: short mechanism label>

## Cross-Hypothesis Checks

## Rejections and Open Questions

## Workflow Close
```

### Input lineage schema

| Input | Artifact path or evidence ID | Version/date | Status | How used |
|---|---|---|---|---|

Do not consume a stale or contradictory upstream artifact silently. Mark the conflict and return a change request to its owner.

### Need-frame schema

```yaml
customer: reachable person or organization
circumstance: triggering context
current_state: observed, reported, or assumed state
preferable_state: outcome, not implementation
need_gap: difference and consequence
need_status: research-worthy | supported | contradicted | inconclusive
constraints: []
evidence_for: []
evidence_against: []
unknowns: []
```

### Current-alternative row

```yaml
alternative_id: ALT-001
family: direct-product | indirect-product | internal-tool | manual | service | partner | delay | abandonment | doing-nothing | prevention
name_or_description: ""
actual_use_evidence: []
strengths: []
limitations: []
switching_burden: unknown
source_checked_at: YYYY-MM-DD | unknown
scope_note: verified | reported | assumed | unknown
```

### Hypothesis-card schema

```yaml
id: SOL-001
name: short mechanism label
status: retained-for-testing | rejected-during-generation | parked
origin: need-led | limitation-led | stars-assisted | technology-combination
target_customer: ""
circumstance: ""
mechanism_family: prevent-remove | manual-service | process-no-product | coordinate-partner | transfer-task | enabling-tool | focused-automation
mechanism: what intervenes and how
causal_chain:
  intervention: ""
  changed_behavior_or_condition: ""
  preferable_state: ""
customer_action_required: ""
delivery_and_responsible_actor: ""
alternative_relationship:
  alternative_ids: []
  mode: replace | complement | configure | avoid | preserve
expected_advantage_hypothesis: ""
advantage_status: ASSUMED
essential_ingredients:
  - ingredient: ""
    contribution: ""
    evidence_or_assumption: ""
manual_version: ""
zero_new_product_relation: is-zero-new-product | simpler-variant | infeasible
zero_new_product_explanation: ""
dependencies: []
limitations_and_tradeoffs: []
narrowing_option: ""
removals:
  - removed: ""
    reason: ""
evidence_for: []
evidence_against: []
critical_assumptions:
  - assumption_id: ""
    statement: ""
    risk: high | medium | low
disconfirming_evidence: specific observable result
candidate_cheap_test: one test the experiment specialist may consider
```

### Cross-hypothesis checks

Include:

- the diversity audit;
- pairwise distinctions;
- manual-approach presence or infeasibility reason;
- zero-new-product presence or infeasibility reason;
- technology-necessity results;
- confirmation that no ranking or winner selection occurred.

### Workflow close schema

```yaml
status: done | done-with-concerns | blocked | needs-context
decision_owned: number and IDs of distinct hypotheses, or failure reason
winner_selected: false
strongest_support: evidence ID or UNKNOWN
strongest_conflict: evidence ID or UNKNOWN
next_action:
  owner: unleash-alternatives | unleash-experiment | unleash-needs
  action: concrete verb and object
  completion_condition: observable artifact or result
handoff:
  to: unleash-alternatives | unleash-experiment | unleash-needs
  artifact: this artifact path
  hypothesis_ids: []
  questions_or_assumptions: []
```

## 10. Rejection and failure rules

Reject a candidate mechanism when:

- it has no named customer and circumstance;
- it does not produce a credible causal chain;
- it restates a feature request instead of closing the need gap;
- it duplicates another card after nonessential features are removed;
- a required ingredient contributes nothing;
- a known hard constraint makes delivery impossible;
- narrowing eliminates reachability or consequential need;
- its only value claim is novelty, founder enthusiasm, or a fashionable technology;
- it depends on fabricated customer testimony or an unverified absence of alternatives;
- it violates safety, consent, law, or explicit authority boundaries.

Return the whole workflow upstream when:

- the customer, circumstance, or gap is missing;
- the need is contradicted by the available evidence;
- the need remains solution-shaped after one reframing attempt;
- stale or conflicting upstream artifacts make the target need unknowable;
- no coherent mechanism survives.

Finish with concerns when two to five coherent cards exist but alternative coverage or need evidence remains materially incomplete. Name the exact uncertainty; do not imply viability.

Explain rather than pad when only one genuinely different means survives. Record which mechanism families were attempted and the concrete failure of each. Hand back to `$unleash-needs` or forward to `$unleash-alternatives` according to the blocker.

## 11. Handoff examples

### Alternatives is the bottleneck

```text
STATUS: done with concerns
DECISION: Generated SOL-001, SOL-002, and SOL-003; no winner selected.
EVIDENCE: .icstack/artifacts/solution-hypotheses.md; observed workaround ev_123; current provider capability UNKNOWN.
NEXT ACTION: $unleash-alternatives will inspect the three named substitutes and complete replacement/complement analysis until every retained card has a verified nearest alternative.
HANDOFF: $unleash-alternatives receives the artifact, SOL-001..003, and questions Q-ALT-01..03.
```

### A cheap mechanism test is the bottleneck

```text
STATUS: done
DECISION: Generated SOL-011 and SOL-012; no winner selected.
EVIDENCE: .icstack/artifacts/solution-hypotheses.md; alternatives artifact alt-v3; conflicting adoption report ev_908.
NEXT ACTION: $unleash-experiment will precommit a behavioral threshold and test whether five target operators accept the manual workflow before any software scope is written.
HANDOFF: $unleash-experiment receives the artifact, both cards, assumption as_204, and the existing alternatives artifact.
```

These are shape examples, not default evidence counts. Choose the next action that can change the next decision.
