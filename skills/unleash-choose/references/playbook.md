# Opportunity-selection playbook

Use this reference to compare candidates, audit the ranking, and write the `opportunity-decision` artifact under `.icstack/artifacts/`.

## Candidate completeness card

```yaml
candidate_id: opp-###
customer_and_context: string
current_state: string
preferable_state: string
need_gap: string
need_evidence_ids: []
contrary_evidence_ids: []
current_alternatives: []
solution_hypothesis: string
solution_boundary: []
definition_contradictions: []
initial_scope:
  customer: string
  need: string
  geography: string
  product: string
  channel: string
advantage:
  claim: string
  customer_valued_dimension: string
  evidence_ids: []
  falsifier: string
applicable_stars: []
baseline_resources: []
critical_gaps: []
partners_and_access_evidence: []
passion_by_founder: []
economics_hypothesis: string
risks: []
time_to_decisive_evidence: string
runway: string
```

Do not score an incomplete row. Name its corrective owner or eliminate it when the
gap cannot be resolved responsibly. Do not create candidate-by-candidate handoffs;
the completed portfolio disposition has one current receiver, `$unleash-decision`.

## Hard-gate card

| Gate | Pass requires | Corrective owner reported to `$unleash-decision` |
|---|---|---|
| Defined customer and need | Reachable person/organization, circumstance, current and preferable states | `$unleash-needs` |
| Need evidence | Meaningful behavior, consequence, or repeated specific reports | `$unleash-interviews` or `$unleash-market` |
| Alternatives | Status quo and closest substitutes understood | `$unleash-alternatives` |
| Valued difference | Customer-valued reason to choose relative to an alternative | `$unleash-advantage` |
| Resources | Critical capability available or timely credible path | `$unleash-gaps` |
| Runway | Decisive next test fits cash and time | `$unleash-risk` or `$unleash-capital` |
| Coherent model | Customer, payer, channel, delivery, cost, and partner assumptions agree | Owning artifact specialist |
| Responsible operation | No unmitigable legal, safety, privacy, ethical, or IP blocker | `$unleash-risk` |
| Founder alignment | Founders commit to the same company for this cycle | `$unleash-team` |

## Common rubric

Use a bounded scale and freeze it. A useful default is:

```yaml
scale:
  0: absent, contradicted, or unsupported
  1: weak
  2: mixed or materially uncertain
  3: supported
  4: unusually strong
```

Suggested criteria:

| Criterion | Direction | Audit question |
|---|---|---|
| Customer-need evidence | Positive | What costly or repeated behavior supports the gap? |
| Reachable opportunity | Positive | How many initial customers can this team actually reach and serve? |
| Valued advantage | Positive | Why would this customer choose it over the next-best alternative? |
| STARS and fit | Positive | Which specific controlled resources causally help? |
| Passion | Positive, separate | What sustained behavior supports commitment? |
| Speed/cost of learning | Positive | How quickly and cheaply can the decisive assumption be tested? |
| Economics/runway | Positive or negative | Can a credible configuration survive long enough to learn? |
| Technical/channel/operating burden | Negative | Which execution condition can kill it? |
| Capital/partner dependency | Negative | What resource is outside the team's control? |
| Legal/safety/privacy/ethical exposure | Negative/hard gate | Is mitigation real and owned? |
| Uncertainty/freshness | Negative | Which downside is unknown or stale? |

For every rating include raw score, weight, evidence IDs, rationale, contrary evidence, unknowns, and falsifier. If using confidence factors, state that they are audit aids rather than book formulas.

## Four reduction operations

### Eliminate

Remove candidates that fail a gate, lack meaningful evidence, have no valued difference, or cannot reach decisive evidence within constraints. Preserve reason, evidence, date, owner, and reopening condition.

### Combine

Combine only if customer, need, journey, payer/channel, capability, operating model, and safeguards substantially overlap. Otherwise keep separate. Combining in the matrix does not authorize building every feature.

### Mind the gaps

Reopen a candidate only for a gap that is specific, attainable, costed, owned, time-boxed, and paired with proof and a stop condition. A possible partner, hire, or investor is not a resource until access is evidenced.

### Refine or resize

Narrow customer, need, use case, geography, feature boundary, channel, or delivery model when breadth dilutes value or advantage. Preserve the larger vision as conditional future pins.

## Sensitivity audit

Before selection, test:

- reachable customers and conversion lower than expected;
- acquisition, support, delivery, or compliance cost higher;
- advantage weaker or easier to copy;
- partner late or unavailable;
- resource gap slower or more expensive to close;
- customer segment narrower;
- founder time or runway reduced.

Record whether the leader remains `stable`, becomes `unstable`, or loses. Identify the strongest plausible scenario in which the runner-up wins.

## Deciding-experiment card

```yaml
candidate_ids: [opp-a, opp-b]
unresolved_discriminator: string
method: string
qualified_cohorts: string
common_offer_or_exposure: string
common_metric: string
success_and_failure_thresholds: string
budget_limit: string
start_date: string
decision_deadline: string
winner_rule: string
tie_breaker: string
parallel_work_stops_on: string
invalid_test_conditions: []
```

Do not operate two open-ended ventures. Choose the cheapest behavior or commitment test that can change the decision.

## Artifact outline

```markdown
# Opportunity Decision

## Decision Context
- Decision date, runway, rubric version, artifacts consumed

## Candidate Definitions
- One complete record per customer-need/solution pair

## Hard Gates
- PASS / FAIL / UNRESOLVED with evidence and proposed corrective owner

## Portfolio Reductions
- Eliminated, combined, gap-flagged, and resized candidates; no candidate-level handoff

## Comparison Matrix
- Common scores with evidence, contradictions, assumptions, and unknowns

## Sensitivity and Counterargument
- Rank stability and strongest case against the leader

## Decision
- Owned opportunity disposition only: CHOSEN | DECIDING_EXPERIMENT | NO_CHOICE_YET | STOPPED
- Why, most dangerous weakness, reversal evidence, review and kill criteria

## Rejected and Parked Candidates
- Reason and reopening condition

## Next Action
- Owner, verb/object, due/trigger, scope limit, completion evidence

## Handoff
- `$unleash-decision` only, artifact path, ledger IDs, proposed six-way implication,
  requested canonical decision, acceptance condition
```

## Selection record

```yaml
status: chosen | deciding_experiment | no_choice_yet | stopped
selected_candidate_id: string | null
finalist_ids: []
proposed_venture_outcome: continue | narrow | redesign | run-another-experiment | pivot | stop
passion_led_choice: boolean
selected_because: []
decisive_evidence_ids: []
strongest_counterargument: string
most_dangerous_weakness: string
assumption_ids: []
reversal_evidence: string
review_date: string
kill_criteria: []
next_action:
  owner: string
  action: string
  due_or_trigger: string
  completion_condition: string
handoff:
  to: unleash-decision
  canonical_decision_requested: string
  acceptance_condition: string
```

## Special cases

- **One candidate:** compare it with the status quo, a manual/service approach, a narrower version, and returning to discovery. One row does not equal a pass.
- **Founder favorite:** permit a clearly labeled passion-led choice only after hard gates pass; expose extra resource work, time, cost, and reversal condition.
- **STARS-derived candidate:** apply a higher need-validation burden. Resource possession creates a hypothesis, not demand.
- **Partner-dependent candidate:** audit usable access, customer ownership, sole-source risk, future competition, control, and exit.
- **All weak:** select `NO_CHOICE_YET` or `STOPPED`; preserve evidence and reopening conditions.

## Final audit

Reject the artifact unless it uses one rubric, shows every hard gate, preserves
contrary and rejected evidence, ends with one owned opportunity disposition, defines
reversal and kill criteria, proposes one evidence-backed six-way implication, and
names one real next action plus exactly one current handoff to `$unleash-decision`.
Reject any claim that this specialist wrote the canonical decision ledger.
