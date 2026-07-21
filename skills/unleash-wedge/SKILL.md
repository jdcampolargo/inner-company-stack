---
name: unleash-wedge
description: "Define the narrowest valuable first customer, circumstance, need, and solution boundary after one opportunity has been chosen, then map an evidence-gated bowling-pin path toward a need-centered vision. Use when a selected opportunity, platform idea, launch scope, product, or feature set remains too broad; when an MVS must preserve one advantage plus acceptance and safety requirements; or when expansion must be sequenced by resources earned from earlier customers."
---

# Unleash Wedge

Choose the smallest serviceable scope that preserves a real need and one customer-valued advantage. Separate the first wedge from the Minimum Viable Solution boundary and from distant expansion hypotheses.

Read [references/playbook.md](references/playbook.md) before narrowing scope or drawing the bowling-pin path.

## Decision responsibility

Own only these wedge-scope decisions in the wedge artifact:

- the first reachable customer and circumstance;
- the narrow need and measurable outcome to serve;
- the smallest solution boundary containing one key advantage, necessary acceptance/delivery enablers, and non-negotiable safeguards;
- the point at which further subtraction would destroy value, acceptance, or useful learning;
- one provisional path of adjacent customer/need scopes where each prior pin creates resources required by the next.

The wedge is the customer-and-need boundary. The MVS boundary is the solution sufficient for that wedge. The bowling-pin path is a conditional learning sequence, not a forecast.

## Inputs

- One approved opportunity decision and stable candidate ID.
- Specific customer, circumstance, current state, preferable state, and need evidence.
- Customer workflow, current alternatives, switching burden, and dissatisfaction evidence.
- One customer-valued advantage hypothesis with supporting STARS.
- Solution hypotheses, constraints, resource gaps, delivery and support limits, and runway.
- Need-centered scale vision when one exists.
- Safety, legal, privacy, security, accessibility, reliability, ethical, channel, and regulatory requirements.
- Existing product, repository, analytics, support evidence, or prior tests when a runnable surface exists.

Reject the handoff if no opportunity was chosen, the need is solution-shaped or unsupported, or the claimed advantage lacks a named alternative and customer value evidence. Route upstream rather than inventing these decisions.

## Outputs

- One wedge statement and first-customer recruiting boundary.
- Separate customer-set and need-scope ladders, including a one-step-down candidate.
- A minimum acceptance package classified as advantage, acceptance, channel, delivery, safeguard, deferred, or excluded.
- Explicit non-goals, resource feasibility, highest-risk assumption, and kill criteria.
- One need-centered vision and one active bowling-pin path with transition prerequisites and resources earned.
- One proposed six-way implication: `CONTINUE`, `NARROW`, `REDESIGN`, `RUN ANOTHER
  EXPERIMENT`, `PIVOT`, or `STOP`, for `$unleash-decision` to accept, reject, or
  supersede as the canonical venture decision.

## Authority boundaries

- May narrow customer set, circumstance, geography, channel, workflow, need breadth, and initial solution boundary within the chosen opportunity.
- May remove or defer components, define non-goals, and reject an overbroad build handoff.
- May not choose the opportunity, validate the need, invent or inflate an advantage, set price, select architecture, choose a technology stack, design detailed interfaces, or implement code.
- May not remove safety, legal, privacy, security, accessibility, reliability, delivery, or ethical safeguards in the name of minimalism.
- May not present distant pins as commitments, widen the opportunity without rechecking upstream gates, or outsource the resource that creates the advantage.
- May not contact customers, spend, partner, build, deploy, or launch without separate authority.

## Canonical project procedure

1. Run `icstack project-root`, `icstack context --json`, `icstack status --json`, and `icstack artifact list`. Read the canonical `.icstack/` ledgers and relevant artifacts; never create a second state tree.
2. Record new evidence through `icstack evidence add` and decision-blocking unknowns through `icstack assumption add`, using values accepted by `icstack help`.
3. Create the owned artifact with `icstack artifact create wedge --title "Wedge and bowling-pin path"`, discover its dated path with `icstack artifact list`, and fill it.
4. Do not call `icstack decision add`. Record the owned wedge verdict and proposed
   six-way implication in the artifact, then send exactly one current handoff to
   `$unleash-decision` with real evidence, assumption IDs, and one next action.
5. Run `icstack validate`, then validate that single handoff with `icstack handoff check --from unleash-wedge --to unleash-decision --artifact <path> --headings "## Decision,## Evidence,## Contradictions and unknowns,## Work product,## Recommendation,## Next action,## Handoff"`.

If the repository lacks `.icstack/project.json`, stop and request initialization or, when initialization is explicitly authorized, run `icstack init "<venture name>"`.

## Evidence procedure

1. Preserve the actual evidence kind, source, date, strength, tags, and linked assumptions from the canonical ledgers.
2. Separate evidence for the need, current-alternative failure, customer-valued advantage, customer reachability, resource availability, acceptance requirements, and future-pin assumptions.
3. Inspect an existing product, repository, analytics, support records, and real user flow before recommending subtraction when they are available.
4. When current facts affect scope and research tools exist, inspect primary or authoritative sources for alternative behavior, pricing, channel access, procurement, compliance, or segment reachability. Date and source findings.
5. Record unavailable or unsupported claims as assumptions and name the exact research, interview, prototype, or behavior test needed. Do not silently validate another specialist's claim.

## Workflow

### 1. Fix the opportunity invariants

Restate:

> For `[specific customer]` in `[specific circumstance]`, who currently `[current state]` but needs `[preferable state]`, test whether `[solution mechanism]` is chosen over `[current alternative]` because `[one customer-valued advantage]`, enabled by `[specific STARS]`.

Tag every clause with evidence IDs, assumption IDs, contradictions, and unknowns. Reject “businesses,” “creators,” “consumers,” or “everyone” as recruitable first customers.

If one fact cannot be discovered and blocks scope, ask one important question. Stop questioning when the bottleneck is clear.

### 2. Separate the two scope axes

Build a customer-set ladder by varying one meaningful qualifier at a time: geography, organization type, role, payer/user relationship, channel, circumstance, urgency, or existing access.

Build a need ladder separately by varying immediate outcome, workflow span, use cases, jobs, service completeness, or adjacent outcomes.

Include at least one-step-down, original, one customer-upsized, one need-upsized, one both-axes, and a need-centered long-range vision. Treat these as relative scopes, not market-size evidence.

### 3. Find the founder-fit starting scope

Compare serious scopes on need intensity, reachability, advantage strength, current alternative, switching burden, applicable STARS, gap-closing time, delivery/support complexity, channel access, safeguards, economic plausibility, and speed to decisive behavior.

Choose the smallest scope that remains meaningful, recruitable, serviceable, and able to produce observed value, payment, switching, repeat use, or another costly commitment signal. Do not choose the largest market and do not narrow to a bespoke founder-only case.

### 4. Run the one-step-down test recursively

Make the leading wedge one meaningful level narrower. Ask:

- Does a consequential need remain?
- Is the customer still identifiable and reachable?
- Does the key advantage strengthen, survive, or vanish?
- Can the smaller scope test behavior, value, delivery, and economic intent?
- Does success produce transferable learning or resources?

If yes, adopt the narrower wedge and repeat. Stop only when another reduction would erase meaningful need, advantage, customer acceptance, safeguard compliance, or interpretable learning.

### 5. Select one inherited advantage

Use one advantage from the approved advantage artifact. Confirm that it matters to this customer, differs from the actual alternative, traces to specific controlled STARS, becomes clearer at the chosen scope, and can produce an observable choice or outcome.

Route back to `$unleash-advantage` if “AI,” automation, novelty, or a modest improvement is the only distinction and no new customer behavior follows.

### 6. Define the minimum acceptance package

Classify every proposed component:

- `ADVANTAGE`: directly instantiates the key difference;
- `CUSTOMER_ACCEPTANCE`: required to trust, understand, receive, or use it;
- `CHANNEL_ACCEPTANCE`: required by the chosen route to market;
- `DELIVERY`: required for the complete order-to-value and recovery flow;
- `SAFEGUARD`: required for safety, law, privacy, security, accessibility, reliability, or ethics;
- `DEFERRED`: useful later but unnecessary for this test;
- `EXCLUDED`: outside the wedge or harmful to interpretation.

For each included item, require evidence or an explicit safeguard basis. Ask whether removing it still lets the customer receive the promised outcome. Prefer a faithful concierge, manual, or tool-enabled service when it reaches evidence faster than self-service software.

### 7. Confirm serviceability

Pass only when customer, circumstance, need, alternative, advantage, resource availability, end-to-end test, acceptance package, and highest-risk assumption are explicit; no safeguard is deferred; and further removal breaks value, acceptance, or learning.

If resources cannot arrive within the opportunity window, identify `$unleash-gaps`
as the corrective owner and propose `REDESIGN`, `NARROW`, or `STOP` as supported. Do
not hand off to both. Send the completed wedge verdict and its one supported six-way
implication to `$unleash-decision`, which sequences any gap work. Do not use a future
partner as a placeholder.

### 8. Build the bowling-pin path

State a need-centered vision without freezing a product. For every candidate pin, record its customer and need, provisional solution, prerequisite evidence, resources required, resources created by the prior pin, advantage at the transition, success signal, failure signal, confidence, and review trigger.

Count customer knowledge, operating knowledge, technology, distribution, references, credibility, relationships, revenue, data, and delivery skill only when the prior pin can actually create them. A pin is adjacent only when earned resources materially reduce the next pin's cost or uncertainty.

Prefer one active path. Allow two only when both are adjacent, independently advantaged, separately testable, and fully resourced without diluting the wedge. Keep distant pins low-confidence and revisable.

### 9. Work backward when no path exists

Test need directness and scalability separately. If the proposed sequence misses the
real context or requires implausible capital, labor, channel, regulatory, or operating
steps, do not invent a growth story. Start at the vision's need, generate a different
initial mechanism, identify required resources, and name exactly one corrective owner
among `$unleash-solutions`, `$unleash-gaps`, or `$unleash-choose`. Put that requested
sequential route in the artifact; send the completed verdict only to
`$unleash-decision`.

### 10. Persist the owned verdict and propose the venture implication

Write one owned wedge verdict (`WEDGE_SERVICEABLE`, `WEDGE_NEEDS_REWORK`, or
`NO_SERVICEABLE_WEDGE`) and one proposed six-way implication in the artifact. Never
write the canonical six-way ledger. A passing wedge can request a later route to
`$unleash-experiment`, `$unleash-pricing`, or `$unleash-prd`, but the one current
receiver is `$unleash-decision`, which alone accepts the implication and selects the
next specialist.

Return:

- `STATUS`: `done`, `done with concerns`, `blocked`, or `needs context`;
- `DECISION`: one owned wedge verdict plus one clearly labeled proposed six-way implication;
- `EVIDENCE`: decisive support, contradiction, and assumption;
- `NEXT ACTION`: one owner, action, due date/timebox, and completion evidence;
- `HANDOFF`: `$unleash-decision`, exact artifact path, evidence/assumption IDs,
  proposed implication, requested canonical decision, requested sequential route, and
  acceptance condition.

## Stop condition

Stop when exactly one first customer, circumstance, need, alternative, and key advantage are explicit; the wedge is testable or deliverable with available or readily acquired resources; included items are only the advantage, acceptance/delivery enablers, and safeguards; another subtraction would destroy value or learning; one plausible next pin is tied to resources the wedge can create; and one real next action and handoff are recorded.

Stop upstream when no chosen opportunity, adequate need evidence, valued advantage, available resource path, safe test, or credible path to the vision exists.

## Artifact

Own one dated `wedge` Markdown artifact under `.icstack/artifacts/`, created through
`icstack artifact create wedge`. Preserve the template's exact required headings:
`## Decision`, `## Evidence`, `## Contradictions and unknowns`, `## Work product`,
`## Recommendation`, `## Next action`, and `## Handoff`. Put only the owned wedge
verdict under `## Decision`, the proposed six-way implication under
`## Recommendation`, and the wedge, acceptance package, and bowling-pin path inside
`## Work product`.

## Handoff contract

Send every completed wedge verdict to exactly one current receiver:
`$unleash-decision`. Include the proposed six-way implication and, as a requested
sequential route only:

- the experiment package when `$unleash-experiment` should test the wedge;
- the value, delivery, volume, support, and cost-driver package when
  `$unleash-pricing` should test economics;
- the inclusion, exclusion, workflow, acceptance, constraint, and evidence package
  when `$unleash-prd` should specify the product;
- exactly one corrective-owner package for weak need, unclear alternatives, collapsed
  advantage, a dominating gap, failed mechanism, or materially changed opportunity.

Do not send that package to the requested sequential owner in parallel.
`$unleash-decision` owns the canonical record and the next handoff. It may clarify but
must reject any request to silently widen the wedge or invent missing evidence.

## Failure and rejection rules

- Reject a feature subset presented as a wedge without a customer-and-need boundary.
- Reject broad demographics, TAM, or market growth as a first customer.
- Reject every desired feature relabeled as an acceptance requirement.
- Reject minimalism used to excuse unsafe, inaccessible, deceptive, unreliable, or unlawful behavior.
- Reject a founder-only bespoke case with no repeatable customer logic or transferable learning.
- Reject future pins with no resource-compounding edge and parallel paths without independent advantage and capacity.
- Reject a partner that controls the strategic resource or appears only as an unevidenced placeholder.
- Reject a full platform build when a faithful manual test can produce the same decision evidence.
- Reject an experiment that cannot change scope or an output that lacks one owned next action.

## Real next action

End with exactly one scope-learning action: `NEXT ACTION: <owner> will expose <the
wedge or one decisive assumption> to <qualified customer or test> by <date or
trigger>; complete when <behavior, outcome, or artifact exists>; then hand off to
$unleash-decision for the canonical six-way decision.`
