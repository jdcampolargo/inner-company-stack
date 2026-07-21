# STARS Intersection Playbook

Use this playbook to turn a broad founder-resource inventory into a bounded search for
candidate customer needs. Use it as a generation and screening method, not as proof of
demand or competitive advantage.

## Contents

1. Select specialized resources
2. Build the combination search
3. Map resources to customer needs
4. Apply the candidate gate
5. Detect duplicates and stale rejections
6. Guard against a technology in search of a problem
7. Handle evidence and research
8. Decide dispositions and failures
9. Write the artifact
10. Review a fictional example

## 1. Select specialized resources

Treat STARS as five coverage lenses, not a ranking:

- `skill`: a repeatedly demonstrated ability;
- `technology`: firsthand knowledge at system, subsystem, or component level;
- `asset_accomplishment`: controlled knowledge, information, prototype, equipment,
  financial capacity, or a completed result that demonstrates execution;
- `relationship_reputation`: realistic access, trust, distribution, or standing that
  another person has not merely been assumed to provide;
- `inner_strength`: a behavior-backed capacity that affects sustained execution.

Score only to prioritize the search. Do not turn this score into founder fit, demand,
or advantage.

| Search factor | 0 | 1 | 2 |
|---|---|---|---|
| Evidence depth | unsupported | self-reported or indirect | observed, documented, or repeatedly demonstrated |
| Specificity | generic label | bounded domain | narrow capability with constraints |
| Scarcity | common | uncommon in context | rare in the reachable context |
| Access | unavailable or disputed | permission-dependent | controlled or confirmed |
| Transfer potential | no adjacent use named | one plausible transfer | several mechanism-based transfers |
| Recency | stale or unknown | still usable with refresh | current and recently exercised |

Use the total only to select which intersections to inspect first. Keep the component
ratings visible. Exclude a high-scoring resource if its use would violate consent,
confidentiality, intellectual-property ownership, law, or another explicit boundary.

Treat new technology as a search flag rather than a score bonus. Explore it early, then
increase the validation burden because novelty makes projection easier.

## 2. Build the combination search

Canonicalize every resource ID before enumerating:

```text
canonical pair:   sort([r-003, r-001]) -> r-001+r-003
canonical triple: sort([r-007, r-002, r-004]) -> r-002+r-004+r-007
```

For a selected pool of `n` resources, verify:

```text
pairs   = n(n-1)/2
triples = n(n-1)(n-2)/6
```

Do not include `A+A`. Do not include both `A+B` and `B+A`. If the selected pool is
partitioned, calculate and disclose counts per partition and list cross-partition
combinations not inspected.

Use pairs first. Add a third resource only when it performs a distinct role. Useful
role patterns include:

- domain skill + enabling technology;
- knowledge asset + customer access;
- technical capability + trusted distribution;
- controlled asset + operating skill;
- demonstrated accomplishment + permissioned relationship;
- two capabilities + a third resource that enables delivery, interpretation, trust,
  compliance, or reach.

Apply a subtraction test to every ingredient:

```text
Remove resource R.
Does the specific customer outcome or credible route to test change?
If no, remove R from the combination.
```

Do not keep a triple because it sounds more distinctive than a pair.

## 3. Map resources to customer needs

Use this record for each resource or combination:

```yaml
combination_key: r-001+r-004
resource_ids: [r-001, r-004]
combined_capability: null
ingredient_contributions:
  r-001: null
  r-004: null
prospective_customer: null
circumstance: null
current_state:
  behavior: null
  consequence: null
  evidence_status: UNKNOWN
preferable_state: null
need_gap_hypothesis: null
current_alternatives: []
why_founder_may_see_or_reach_early: null
solution_hypotheses: []
```

Name the current behavior before describing a product. Describe the customer's goal
without the selected technology. Separate a need from a solution:

- Need hypothesis: a clinic coordinator needs to prevent late temperature-sensitive
  deliveries when routes change during the day.
- Solution hypothesis: a route-planning service with temperature alerts.

Keep solution possibilities plural and provisional. A single resource combination may
support several solution families, and a need may be served without using the original
technology.

## 4. Apply the candidate gate

Use the following as a generation-quality gate. Passing it permits validation only.

| Gate | Required result | Failure disposition |
|---|---|---|
| Resource reality | Owner, evidence, access, recency, and constraints exist | exclude resource or hand to `$unleash-stars` |
| Customer specificity | Name a reachable person or organization and circumstance | narrow or drop |
| Current state | State an observable behavior or mark it honestly unknown | retain only with high-risk assumption |
| Preferable state | State progress the customer seeks without naming the technology | rewrite or drop |
| Mechanism | Explain what the combination changes | recombine or drop |
| Ingredient necessity | Give every resource distinct work | simplify combination |
| Duplicate integrity | Reconcile needs and prior rejection history | merge or leave rejected |
| Falsifiability | State a result that would disconfirm the need | do not hand off until written |

Never interpret passage of this gate as evidence that the need exists.

## 5. Detect duplicates and stale rejections

Compare records in this order:

1. customer identity and reachability;
2. circumstance or trigger;
3. current state and observed behavior;
4. preferable state;
5. need gap;
6. current alternatives;
7. solution mechanism;
8. resource combination.

Apply these normalization rules:

- Same customer, circumstance, and need gap: merge as one need candidate.
- Same need, different resources: preserve several resource variants below one need.
- Same resources, materially different customer or circumstance: keep separate.
- Same product idea, different stated need without behavioral distinction: flag likely
  reframing and do not multiply candidates.
- Same rejected premise with no new evidence: preserve `rejected`.
- Changed customer, current state, mechanism, access, or new evidence that answers the
  old rejection: create a linked revision and state the material change.

Never erase contrary evidence during a merge.

## 6. Guard against a technology in search of a problem

Raise a warning when any of these are true:

- The candidate begins with a product or technology and never reaches a current
  customer behavior.
- The customer is described as everyone, businesses, creators, consumers, or another
  unreachable abstraction.
- The founder can explain the technology but not the customer's current alternative.
- Evidence consists of novelty, technical feasibility, compliments, waitlist signups,
  or founder enthusiasm.
- The need disappears when the technology name is removed.
- A major current provider already addresses the same customer and need, while the
  thesis offers only a modest familiar-axis improvement.
- One or more ingredients add no customer-relevant function.
- The founder assumes a relationship, reputation, license, dataset, or asset can be
  used without confirmed access.

Use these repairs in order:

1. Name a narrower customer and circumstance.
2. Restate the current and preferable states without the technology.
3. Remove unnecessary ingredients.
4. Test a complementary role beside an established platform or workflow.
5. Recombine with a resource that creates access, domain insight, or a genuinely
   different mechanism.
6. Drop the candidate when no coherent need remains.

## 7. Handle evidence and research

Use these epistemic labels in the artifact:

- `OBSERVED`: directly witnessed behavior with date and context.
- `MEASURED`: calculated or instrumented result with method and denominator.
- `REPORTED`: a named participant or source reported it.
- `SOURCED`: a current external source supports the claim.
- `INFERRED`: reasoning from cited evidence, with the reasoning shown.
- `ASSUMED`: an unverified proposition required to proceed.
- `UNKNOWN`: information not obtained.

Map current external research into the CLI as `market-source` or
`competitor-source`. Map direct customer material only to the supported kind such as
`customer-statement` or `customer-behavior`. Never record an inference as a source.

For every candidate retained after generation:

1. Search the exact combination plus the customer task or circumstance.
2. Search the customer goal and current workaround without the proposed technology.
3. Inspect current alternatives, including manual work, delay, and doing nothing.
4. Open the strongest primary sources and record their URLs and access dates.
5. Search for contrary evidence and prior failed approaches.
6. Record what remains unknown and the exact customer observation or interview needed.

Treat a missing search result as a search limitation. Never label it proof of novelty or
an unmet need.

Apply a higher burden to every resource-first hypothesis. Require independent need
validation and at least one direct customer research path before founder fit. Do not
count proof that the technology works as proof that anyone needs it.

## 8. Decide dispositions and failures

Use only these local dispositions:

- `send_to_needs`: coherent enough for formal need review;
- `recombine`: useful resources, weak mechanism or missing ingredient;
- `merge`: duplicate need with additional resource lineage;
- `park`: coherent but currently blocked by access or research;
- `drop`: incoherent, impermissible, unnecessary, or unchanged rejected premise.

Use `no useful intersection found` when all disclosed combinations have been processed
and none meet the generation-quality gate. Do not create filler. Route based on cause:

- weak, generic, or unsupported resources -> `$unleash-stars`;
- sound resources but no coherent intersection -> `$unleash-needs` for observation-led
  discovery;
- coherent candidates with unknown demand -> `$unleash-needs`, then
  `$unleash-market` or `$unleash-interviews`;
- generic head-on candidate -> narrow or test a complementary role before
  `$unleash-advantage`;
- disputed access, IP, confidentiality, or consent -> exclude and escalate the
  specific boundary.

## 9. Write the artifact

Use these headings so the handoff can be checked:

```markdown
# STARS Intersections

## Run Metadata
## Input Lineage
## Specialized Resource Pool
## Resource-to-Need Map
## Pair Matrix
## Triple Matrix
## Decision
## Candidates
## Rejections and Warnings
## Evidence and Assumptions
## Next Action
## Handoff
```

Use this candidate schema inside `## Candidates`:

```yaml
- id: star-opp-001
  status: candidate
  disposition: send_to_needs
  resource_ids: []
  combination_key: null
  combined_capability: null
  ingredient_contributions: {}
  customer: null
  circumstance: null
  current_state: null
  preferable_state: null
  need_gap_hypothesis: null
  intensity_or_frequency: UNKNOWN
  current_alternatives: []
  why_unsatisfied: UNKNOWN
  why_founder_may_see_or_reach_early: null
  solution_hypotheses: []
  evidence_for: []
  evidence_against: []
  critical_assumption_ids: []
  validation_burden: extra
  duplicate_of: null
  prior_rejection_ids: []
  technology_in_search_warning: false
  hard_validation_question: null
  disconfirming_result: null
  next_test:
    owner: null
    action: null
    completion_evidence: null
```

Record matrix completeness explicitly:

```yaml
combination_scope:
  selected_resource_count: 0
  selected_resource_ids: []
  pair_expected: 0
  pair_generated: 0
  triple_resource_ids: []
  triple_expected: 0
  triple_generated: 0
  unenumerated_scope: []
```

## 10. Review a fictional example

Assume a founder has documented cold-chain operations skill, firsthand route-planning
technology knowledge, and confirmed relationships with several independent pharmacy
operators.

- Pairing operations skill with route planning suggests a capability to change routes
  while preserving temperature constraints.
- Adding pharmacy access may provide a lawful path to observe the workflow and recruit
  interviews. It does not prove demand and should not be described as distribution
  unless those operators have agreed.
- A candidate need can be stated as: independent pharmacy dispatchers may need to
  recover same-day temperature-sensitive deliveries when route disruptions occur.
- The current behavior, disruption frequency, consequences, and alternatives remain
  `UNKNOWN` until researched.
- A hard validation question can be: during the last ten disrupted deliveries, how
  often did staff use a manual workaround that caused a late, spoiled, or abandoned
  delivery?
- A disconfirming result can be: recent dispatch records show disruptions are rare and
  existing tools resolve them without material delay, loss, or staff effort.
- The next action can be: with permission, observe three dispatchers resolve one real
  disruption each and record timestamps, workaround steps, outcome, and alternative
  tools, then return the evidence to `$unleash-needs`.

Keep the example fictional. Do not copy its customer, need, or thresholds into a real
venture without evidence.
