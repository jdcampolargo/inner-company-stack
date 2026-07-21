# Advantage Assessment Playbook

Use this playbook to turn customer, alternative, and STARS evidence into one
auditable advantage decision. Keep the comparison qualitative unless the stakes or
ambiguity justify modeling. Keep the artifact portable and the claims falsifiable.

## Contents

1. [Start from durable state](#1-start-from-durable-state)
2. [Freeze the comparison card](#2-freeze-the-comparison-card)
3. [Build the evidence packet](#3-build-the-evidence-packet)
4. [Construct customer-valued dimensions](#4-construct-customer-valued-dimensions)
5. [Classify each relative position](#5-classify-each-relative-position)
6. [Run the substitution test](#6-run-the-substitution-test)
7. [Connect STARS and resource gaps](#7-connect-stars-and-resource-gaps)
8. [Test defensibility and response](#8-test-defensibility-and-response)
9. [Select the verdict and recommendation](#9-select-the-verdict-and-recommendation)
10. [Write the owned canonical advantage artifact](#10-write-the-owned-canonical-advantage-artifact)
11. [Prepare one exact handoff](#11-prepare-one-exact-handoff)
12. [Run behavioral checks](#12-run-behavioral-checks)

## 1. Start from durable state

Run `icstack context --json` when available. Resolve all paths from the nearest
`.icstack/project.json`; never hard-code a repository or user directory. Inspect:

- `.icstack/artifacts/advantage-map.md`, if it exists;
- the current opportunity, need, interviews, market, alternatives, solution, STARS,
  fit, and gap artifacts;
- `.icstack/evidence.jsonl` for cited evidence IDs;
- `.icstack/assumptions.jsonl` for unresolved beliefs;
- `.icstack/decisions.jsonl` read-only for the last canonical outcome recorded by
  `$unleash-decision`;
- `.icstack/handoffs.jsonl` for pending or rejected inputs.

Use `.icstack/artifacts/advantage-map.md` as the persisted form of the logical
`strategy/advantage-map.md` contract. Do not create a second authoritative map.

Record input lineage before reasoning:

| Input | Path | Stable IDs | Version, date, or hash | Accepted or change requested |
|---|---|---|---|---|
| Opportunity/need |  |  |  |  |
| Customer evidence |  |  |  |  |
| Alternatives matrix |  |  |  |  |
| Solution hypothesis |  |  |  |  |
| STARS |  |  |  |  |
| Product or pilot data |  |  |  |  |

Accept stale evidence only with an explicit freshness caveat and a reason it remains
decision-useful. Issue a change request when the missing or contradictory input blocks
the owned decision. Do not repair another specialist's artifact invisibly.

## 2. Freeze the comparison card

Create one card per materially different customer/context combination:

```yaml
opportunity_id: opp-###
need_id: need-###
solution_id: sol-###
customer_segment:
  description: "reachable customer with the need"
  exclusions: []
current_state: "what happens now"
preferable_state: "the outcome sought"
occasion_or_trigger: "when the choice occurs"
constraints: []
geography_or_channel: "only if choice-relevant"
focal_solution: "testable solution description"
alternatives:
  - alternative_id: alt-###
    name: "named product, service, workaround, delay, or doing nothing"
    relationship: direct | conditional | indirect | workaround | delay | nonconsumption
    context_limit: "when it is substitutable"
comparison_date: YYYY-MM-DD
```

Require each retained alternative to satisfy the same need for this customer in this
context. Do not infer competitor status from category membership. Do not remove manual
work, delay, or doing nothing merely because they are not products.

Use the Alternatives Analyst's similarity order. If a credible substitute is missing,
write a targeted change request containing the customer, need, context, proposed
alternative, and evidence that the customer considers it. Stop the final classification
until the choice set is decisionable.

## 3. Build the evidence packet

Create separate evidence bundles for these propositions:

| Proposition | Minimum useful evidence | Common false positive |
|---|---|---|
| Customer importance | Past choice, payment, switching, repeated use, costly workaround, observed tradeoff, or specific independent reports | Founder says customers should care |
| Relative delivery | Same-task observation or measurement against named alternatives | Focal demo versus competitor marketing copy |
| Repeatable capability | Demonstrated STARS, operating proof, capacity, controlled access | Resume keyword or one lucky result |
| Durability | Copy cost/time, exclusive control, accumulated learning, incumbent conflict, or response runway | Patent application, secrecy, or no current copycat by itself |

For every evidence item, preserve:

- `evidence_id` or `assumption_id`;
- `OBSERVED`, `MEASURED`, `REPORTED`, `SOURCED`, `INFERRED`, `ASSUMED`, or
  `UNKNOWN`;
- source or participant, date, context, and locator;
- method, unit, denominator, and comparison basis when measured;
- `supports`, `conflicts`, or `neutral` direction;
- the precise claim it can support and any scope limit.

Keep evidence atomic. A source showing that a feature exists does not also prove that
customers value it, that the founder can deliver it, or that an incumbent cannot copy
it.

Use the CLI's installed, valid `icstack evidence add` kind for genuinely new factual
evidence. Use `icstack assumption add --statement "<belief>" --risk
<low|medium|high> --test "<disconfirming action>"` for an unverified belief. Capture
the returned ID. Never fabricate an ID or edit a JSONL ledger directly.

Build a contradiction register:

| Claim ID | Conflicting evidence IDs | Scope | Does it defeat, narrow, or merely qualify the claim? | Resolution action |
|---|---|---|---|---|
|  |  |  |  |  |

Do not average contradictions away. Narrow the claim when the evidence differs by
segment or context. Mark it `unknown` when the conflict cannot yet be resolved.

## 4. Construct customer-valued dimensions

Start with the three or four strongest evidence-backed reasons customers choose among
current alternatives. Add a dimension only when it can change the decision.

Use this transformation test:

| Weak feature language | Decisionable customer dimension |
|---|---|
| `AI-powered support` | Minutes to a correct resolution without escalation, under the named case type |
| `better experience` | Steps and elapsed time from trigger to completed outcome |
| `personalized` | Share of required recommendations accepted without manual correction |
| `more private` | Whether nearby people or the provider can access the named information |
| `integrated` | Manual transfers, duplicate entries, and errors across the stated workflow |
| `trusted` | Which evidence source the customer relies on before taking the costly action |

Mark each dimension:

- `core` or `supporting`;
- `shared` or `candidate distinct`;
- evidence IDs showing customer importance;
- a concrete tolerance, threshold, or choice consequence when known;
- the condition that would show the dimension does not matter.

Do not assume universal value. Privacy may matter in one setting and not another;
asynchrony may help one workflow and harm an urgent conversation. Split the comparison
when the occasion reverses value.

## 5. Classify each relative position

Apply this sequence to each dimension:

1. Test customer importance. If evidence shows the dimension does not affect choice or
   use, label `non-valued difference`. If importance is unresolved, label `unknown`.
2. Compare the focal solution and each relevant alternative on the same task, unit,
   context, and time window.
3. Label a material deficit `disadvantage` and material equivalence `parity`.
4. Label superior performance on a familiar shared axis `quantitative improvement`.
5. Label a customer-valued dimension `unique difference` only when the focal solution
   delivers it and no relevant alternative provides an acceptable substitute in the
   scoped context.
6. Resolve ambiguity between unique difference and shared-axis improvement as
   `quantitative improvement`.
7. Keep `validation_status` separate: `hypothesis`, `validated`, or `rejected`.

Use one row per dimension and one comparison cell per material alternative:

| Dimension | Value evidence | Role | Focal position | Alt A | Alt B | Overall label | Validation | Falsifier |
|---|---|---|---|---|---|---|---|---|
|  |  | core/supporting |  |  |  |  |  |  |

Scope the overall label to the full relevant substitute set. If one major alternative
delivers the claimed unique capability, reject global uniqueness. Preserve a narrower
claim only if a customer/context boundary excludes that alternative for an evidenced
reason.

Handle magnitude without rhetorical promotion:

- Keep `10% faster` as `quantitative improvement`.
- Keep even a large speed lead as improvement when it only moves the same familiar
  metric.
- Add a new candidate dimension only when the magnitude enables a distinct behavior,
  such as completing a regulated task before a hard deadline, and customers value that
  enabled behavior.
- Validate that new dimension independently against alternatives. Keep the original
  speed row labeled improvement.

Reject these shortcuts:

- `We use AI and they do not.`
- `Nobody else combines these features.`
- `Our team is smarter.`
- `The market is large.`
- `The user said it was cool.`
- `No one has copied us yet.`

None answers customer importance, relative delivery, substitution, or durability.

## 6. Run the substitution test

Use the exact counterfactual:

> For this customer, need, and occasion, what happens if the focal solution is removed
> and the customer must use a named alternative?

Prefer observed evidence in this order:

1. prior switching, abandonment, repeat use, payment, renewal, or costly workaround;
2. paired completion of the same task with both solutions;
3. prototype choice with a meaningful commitment;
4. paid or otherwise costly pilot with a precommitted threshold;
5. specific past-behavior interview evidence;
6. prospective preference as weak support only.

Record:

```yaml
test_id: sub-###
claim_id: adv-###
customer_context: "exact scoped comparison"
focal_removed_counterfactual: "named replacement action"
method: switching_history | paired_task | prototype_choice | paid_pilot | interview_plus_behavior
precommitted_threshold: "observable choice or performance"
sample_or_time_limit: "explicit stop condition"
result: readily_substitutable | mixed | resistant | not_tested
evidence_ids: []
alternative_explanations: []
interpretation: "why the claimed dimension did or did not cause resistance"
```

Treat easy substitution as evidence against a meaningful advantage. Treat mixed results
as a segment/context boundary or unresolved claim, not as a victory. Discount resistance
caused by unexamined contract lock-in, a temporary subsidy, lack of awareness, migration
friction, or a personal favor. Count one of those only when it is itself an ethical,
durable, customer-valued part of the offering.

## 7. Connect STARS and resource gaps

Create a causal resource map:

| Claim ID | Resource ID and STARS category | Demonstrated evidence | Creates, delivers, or protects | Control and dependency | Capacity and durability | Gap |
|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |

Require a resource to change the customer's relative outcome. A chemistry credential,
model, relationship, patent, reputation, or personality trait remains a resource until
evidence connects it to repeatable delivery or protection in this context.

Use this gate for `CAN DEVELOP MEANINGFUL ADVANTAGE`:

- Require supported customer value.
- Require credible evidence that alternatives underperform or omit the dimension.
- Name one exact resource deficit that blocks delivery.
- Bound acceptable time, cost, control, dependency, and reversibility.
- Define a return proof showing the resource works in an end-to-end customer task.
- Confirm that acquiring the resource would not erase the difference by making the
  venture dependent on a commodity supplier available equally to competitors.

If those conditions do not hold, use `NO CURRENT ADVANTAGE`; do not use `CAN DEVELOP`
as optimistic filler.

Include this record in the single handoff to `$unleash-decision` and request
`$unleash-gaps` as the one sequential route. Do not send it to Gaps in parallel, and
do not choose build, buy, hire, partner, train, prototype, finance, or another
acquisition route:

```yaml
gap_id: gap-adv-###
claim_id: adv-###
customer_need_context: "exact comparison"
alternative_and_dimension: "where the deficit exists"
customer_value_evidence_ids: []
current_relative_deficit: "observable gap"
required_resource: "specific capability or controlled access"
acceptable_time_and_cost_boundary: "known constraint or UNKNOWN"
dependency_and_control_requirement: "minimum acceptable control"
return_proof: "end-to-end threshold"
verdict_if_closed: "what would be reassessed"
```

## 8. Test defensibility and response

Assess protection as a time-bound operating claim, not a permanent moat narrative.

| Test | Questions to answer |
|---|---|
| Imitability | Can the closest substitute reproduce the outcome? What time, money, skills, data, access, integration, and organizational change would it require? |
| Incentive | Would responding protect an important customer or revenue stream? Would response damage an incumbent's current margins, channels, users, or routines? |
| Response | Would the incumbent ignore, copy, bundle, price, distribute around, partner, acquire, litigate, or attack access? What triggers that move? |
| Protection | Which controlled rights, know-how, learning, access, relationships, data, integration, network, or business-model tradeoff slows the response? What evidence proves control? |
| Runway | How long might the position last, and what learning, customer density, integration, or reputation milestone can the founder reach before response? |
| Dependency | Could a partner, platform, supplier, regulation, or key person remove the advantage? |

Treat an incumbent conflict as `ASSUMED` until evidence shows the actual tradeoff.
Treat a patent as scoped legal rights, not proof of customer value or commercial
defensibility. Treat partner access as durable only when availability, terms, control,
termination, customer ownership, data, IP, and talent risks are understood.

Use `unknown` rather than `low risk` when response evidence is absent.

## 9. Select the verdict and recommendation

Apply the verdict before selecting the path:

| Verdict | Required condition |
|---|---|
| `HAS MEANINGFUL ADVANTAGE` | At least one supported customer choice reason is deliverable now, resists ready substitution, and has credible durability or useful response runway. |
| `CAN DEVELOP MEANINGFUL ADVANTAGE` | Customer value and the desired relative position are supported, but one bounded, plausible resource gap prevents current delivery. |
| `NO CURRENT ADVANTAGE` | No claim satisfies the current or developable gate; evidence shows or leaves only parity, disadvantage, non-value, unresolved importance, easy substitution, fragile superiority, or an inaccessible gap. |

Then select exactly one bounded proposed recommendation for `$unleash-decision`:

| Recommendation | Use when | Required next move |
|---|---|---|
| `continue` | A current meaningful advantage survives contradictions | Request one named downstream review after canonical acceptance |
| `narrow` | Evidence supports only a smaller segment, occasion, or constraint | Propose the smaller boundary and rerun condition |
| `redesign` | The need and valued dimension survive, but the mechanism cannot deliver a defensible position | Propose a changed solution hypothesis tied to the dimension |
| `run-another-experiment` | One uncertainty can reverse the verdict | Propose behavior, threshold, sample/time limit, and both decision branches |
| `pivot` | This need-solution context lacks a route, while evidence indicates a materially different need, customer, or mechanism | Propose the signal for one discovery or selection route |
| `stop` | No valued and defensible route is credible within constraints | Propose closure and the reversal condition, if any |

Do not issue a compound `narrow and redesign and test` recommendation. Pick the action
that resolves the current bottleneck. Keep other work in the gap/unknown register.
Do not use `continue` with `NO CURRENT ADVANTAGE`.

Record the advantage verdict and proposed path in the owned artifact. Never call
`icstack decision add` from this specialist. Send the proposed six-way implication,
evidence IDs, assumption IDs, rationale, and one observable next action in exactly one
current handoff to `$unleash-decision`; that specialist alone may persist a new or
superseding canonical path. State explicitly that the proposal applies to the
advantage claim for the frozen comparison.

## 10. Write the owned canonical advantage artifact

Create or revise `.icstack/artifacts/advantage-map.md` with this structure. Replace
every placeholder; use `none`, `UNKNOWN`, or `not tested` honestly rather than deleting
a required field.

```markdown
# Advantage Map

Logical artifact: `strategy/advantage-map.md`
Updated: <ISO date/time>
Owner: `unleash-advantage`
Opportunity / need / solution IDs: <IDs>

## Input Lineage

<Input lineage table, prior verdict, and supersession note>

## Comparison Unit

Customer: <reachable segment and exclusions>
Need: <solution-independent current-to-preferable-state gap>
Context: <occasion, workflow, constraints, geography/channel if relevant>
Focal solution: <testable description>
Comparison sentence: <customer + need + context + solution + alternatives>

## Alternatives and Similarity

<Approved alternatives, relationship, context limit, similarity rank, and evidence IDs>

## Customer-Valued Dimensions

<Full dimension matrix with consistent comparison cells, one required label per row,
validation status, evidence IDs, role, rationale, and falsifier>

Quantitative-model gate: <not required | required>
Trigger and model question: <reason or none>

## Advantage Claims

### <adv-###: short claim>

- Scope: <exact customer/need/context/alternatives>
- Classification: <one required label>
- Validation status: <hypothesis | validated | rejected>
- Core or supporting: <role>
- Customer-value evidence: <IDs and interpretation>
- Relative-position evidence: <IDs and interpretation>
- Competitor-absence evidence: <IDs and interpretation>
- Supporting STARS: <resource IDs and causal mechanism>
- Disconfirming evidence: <IDs>
- Falsifier: <observable condition>
- Confidence basis: <evidence-calibrated prose, not enthusiasm>

## Substitution Test

<Test record, result, evidence IDs, alternative explanations, and interpretation>

## STARS and Resource Gaps

<Causal resource table and exact gap records; state none when no resource is causal>

## Defensibility and Response

<Imitability, protection, incumbent incentive and response, conflict, runway,
dependencies, loyalty mechanism, evidence IDs, and unknowns per claim>

## Contradictions and Unknowns

<Contradiction register, assumptions, unresolved items, and change requests>

## Decision

Verdict: <HAS MEANINGFUL ADVANTAGE | CAN DEVELOP MEANINGFUL ADVANTAGE | NO CURRENT ADVANTAGE>
Scope: <frozen comparison>
Proposed recommendation: <continue | narrow | redesign | run-another-experiment | pivot | stop>
Reason: <evidence-linked reason including the strongest conflict>
Reversal condition: <evidence that would change this decision>
Canonical decision status: <PENDING_UNLEASH_DECISION | existing decision ID>

## Next Action

Owner: <one person or specialist>
Action: <one observable action>
Due or trigger: <date or event>
Complete when: <objective condition>
Artifact to update: <exact path>

## Handoff

Recipient: <$unleash-decision for a completed verdict | one input owner only when blocked before verdict>
Receives: <artifact path, claim IDs, evidence IDs, assumption IDs, proposed implication, requested sequential route, gaps>
Acceptance condition: <objective completeness condition>
Handoff record: <ID | NOT_RECORDED>

Revision history:
- <date, prior verdict, new verdict, superseding evidence IDs, editor>
```

Keep claims in the same artifact rather than creating a competing claim ledger. Use
stable claim IDs so downstream artifacts can cite them.

## 11. Prepare one exact handoff

For a completed advantage verdict, send exactly one current handoff to
`$unleash-decision`. Include one requested sequential route and its package:

- Request `$unleash-alternatives` only when a missing or disputed substitute is the
  next bottleneck; include the frozen comparison and consideration evidence.
- Request `$unleash-interviews` only when a customer-value or substitution question
  is the next bottleneck; include the exact past behavior to retrieve.
- Request `$unleash-experiment` only when one decision-changing claim has a complete
  protocol; include alternatives, method, threshold, sample/time limit, and branches.
- Request `$unleash-gaps` only when a bounded resource deficit is the next bottleneck;
  include the complete `gap-adv-###` record and return proof.
- Request `$unleash-fit` only when comparative founder fit is the next bottleneck;
  include the relevant claims, disadvantages, falsifiers, contradictions, and gaps.
- Request `$unleash-choose` only when portfolio selection is the next bottleneck;
  include the same evidence without telling it which opportunity to select.
- Request `$unleash-wedge` only when a selected opportunity still needs its first
  scoped key advantage carried into wedge design.
- Request `$unleash-launch` only when the wedge is already accepted and launch use of
  the scoped key advantage is the next bottleneck.

Never pair `$unleash-fit` with `$unleash-choose` or `$unleash-wedge` with
`$unleash-launch`; later work is sequential. On the blocked no-verdict path only,
send exactly one input defect directly to its owner and do not invent a six-way
implication.

Check the one current handoff and then validate:

```bash
icstack handoff check --from unleash-advantage --to unleash-decision --artifact .icstack/artifacts/advantage-map.md --headings "# Advantage Map,## Input Lineage,## Comparison Unit,## Alternatives and Similarity,## Customer-Valued Dimensions,## Advantage Claims,## Substitution Test,## STARS and Resource Gaps,## Defensibility and Response,## Contradictions and Unknowns,## Decision,## Next Action,## Handoff"
icstack validate
```

Check the installed specialist registry before choosing the receiver. When a
contract-required recipient is not an authorized direct target, preserve the complete
routed package in the artifact, report the mismatch, and ask `$unleash` to route it or
repair the contract. Do not force an unauthorized handoff or invent an accepted ID.

Report a failed command exactly. Do not claim a persisted canonical decision,
accepted handoff, or valid project when the command failed or the CLI was unavailable.

## 12. Run behavioral checks

Before closing, verify these fixtures against the completed reasoning:

1. Classify `10% faster` as `quantitative improvement` unless a separately evidenced
   enabled behavior creates a new valued dimension.
2. Refuse to validate `AI-powered`, novelty, a credential, or a relationship as an
   advantage without a customer-valued relative outcome.
3. Reject a supposed unique claim shared by any relevant alternative.
4. Label an evidenced but irrelevant difference `non-valued difference`.
5. Resolve ambiguous uniqueness as `quantitative improvement`.
6. Let easy substitution defeat the meaningful-advantage claim for that context.
7. Allow a narrow segment to hold a meaningful unique difference when choice behavior,
   competitor absence, STARS delivery, and response runway support it.
8. Produce separate records when customer context reverses the value or substitute set.
9. Stop and request `$unleash-alternatives` when workarounds, delay, or doing nothing
   are missing from a credible choice set.
10. Use `CAN DEVELOP MEANINGFUL ADVANTAGE` only with a bounded causal resource gap and
    return proof.
11. Produce explicit `NO CURRENT ADVANTAGE` when no claim clears the gate, followed by
    exactly one proposed narrow, redesign, run-another-experiment, pivot, or stop
    implication for `$unleash-decision`.
12. Retain negative evidence, provenance, falsifiers, assumptions, lineage, one owner,
    one completion condition, and one exact current handoff to `$unleash-decision` for
    every completed verdict.
13. Avoid quantitative modeling unless one of the three escalation triggers applies.
14. Reconstruct the current verdict from durable `.icstack` state in a fresh session.

Close only after the artifact itself answers every check or names the exact blocker.
