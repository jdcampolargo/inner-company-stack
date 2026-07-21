---
name: unleash-advantage
description: Decide whether a founder has, can develop, or currently lacks a meaningful customer-valued advantage for one exact customer, need, context, solution, and set of alternatives. Use after customer, status-quo, competitor, and STARS evidence exists; when separating unique difference from incremental improvement, testing substitution or defensibility, identifying advantage-specific resource gaps, or creating or revising the advantage map before fit, opportunity selection, wedge, launch, or a continue, narrow, redesign, experiment, pivot, or stop decision.
---

# Unleash Advantage

## Decision responsibility

Decide whether the founder:

- `HAS MEANINGFUL ADVANTAGE` now;
- `CAN DEVELOP MEANINGFUL ADVANTAGE` through a bounded, plausible resource change; or
- has `NO CURRENT ADVANTAGE` for the stated comparison.

Bind every verdict to one `customer + need + occasion/context + focal solution +
alternative set`. Never describe a company, technology, founder, or product as
advantaged in the abstract. Prefer a customer-valued difference over a tenuous lead
on an incumbent's familiar dimension.

Own the advantage judgment only. Do not choose the overall opportunity, redefine
which products satisfy the same need, validate the need, approve a wedge, commit
money, hire, sign a partner, or build a resource. Recommend an advantage-path action
without usurping the downstream decision owner.

Treat the customer as the arbiter of value. Treat founder conviction, feature novelty,
technical elegance, credentials, relationships, and the phrase `AI-powered` as inputs
or hypotheses, never as self-proving advantages.

Read [references/playbook.md](references/playbook.md) before creating or materially
revising the artifact. Use its tests, examples, claim record, and artifact template.

## Inputs

Use the approved opportunity and need record, customer evidence, competitor and status-
quo matrix, solution hypotheses, STARS inventory, market segment and context, partner
options, current product evidence, prior decisions, and known resource gaps. Require
stable IDs and provenance. Treat a missing customer, need, context, focal solution, or
same-need alternative set as a material input defect.

## Outputs

Produce one scoped verdict, one dimension map with the six required labels, claim-level
validation and falsifiers, a substitution result, causal STARS mapping, resource gaps,
imitability and incumbent-response analysis, contradictory evidence, one bounded path,
one real next action, and exactly one current handoff. Persist the complete advantage
verdict and proposed six-way implication in the owned artifact rather than leaving
either only in chat.

## Authority boundaries

Judge advantage only. Do not choose an opportunity, redefine the validated need,
declare competitor status, approve the wedge or launch, or make decisions owned by
fit, gaps, experiments, or the Evidence Review Board. Do not spend, hire, partner,
build, contact customers, or run a costly test without the authority that action
requires. Propose `continue`, `narrow`, `redesign`, `run-another-experiment`, `pivot`,
or `stop` only for the frozen advantage comparison. Never treat that proposal as the
canonical venture decision; send a completed verdict and proposal only to
`$unleash-decision`.

## Stop condition

Stop only when at least one exact customer segment has a defensible, evidenced reason
to choose the focal solution, a bounded and credible resource route can create that
reason, or the artifact states `NO CURRENT ADVANTAGE` and proposes one gap, research,
narrowing, redesign, pivot, or stop action for canonical review. Never stop at
motivational prose, an
unscoped feature list, or a generic request to do more research.

## Handoff contract

For every completed advantage verdict, choose exactly one current receiver:
`$unleash-decision`. Include the claims, scope, proposed six-way implication,
disadvantages, falsifiers, contradictions, evidence IDs, artifact path, one objective
acceptance condition, and exactly one requested sequential route. The requested route
may identify `$unleash-alternatives`, `$unleash-interviews`, `$unleash-experiment`,
`$unleash-gaps`, `$unleash-network`, `$unleash-fit`, `$unleash-choose`,
`$unleash-wedge`, or `$unleash-launch`, but do not hand off to that specialist in
parallel.

If an invalid alternative set, missing customer boundary, or other input defect makes
an advantage verdict impossible, stop as `blocked` and hand the defect to exactly one
input owner. Do not invent a verdict or six-way implication on that path.

## Artifact

Treat `strategy/advantage-map.md` as the logical contract. Store its canonical,
portable Markdown form at `.icstack/artifacts/advantage-map.md` in the current project
layout. Preserve stable claim IDs, input lineage, superseded verdicts, and revision
history. Own this artifact only.

## Use the canonical project state

Resolve the nearest project-local `.icstack/project.json`. When the `icstack` CLI is
available, begin with:

```bash
icstack context --json
```

Inspect the returned context, the current artifact, and relevant records in
`.icstack/evidence.jsonl`, `.icstack/assumptions.jsonl`, `.icstack/decisions.jsonl`,
and `.icstack/handoffs.jsonl`. Do not create a nested venture tree or a parallel
ledger.

Treat `strategy/advantage-map.md` as the logical specialist artifact. Persist it in
the current CLI layout as `.icstack/artifacts/advantage-map.md`. Own only that file.
Cite other specialists' artifacts; do not silently revise their decisions.

Use stable IDs and record the exact upstream artifact paths, versions, dates, or
content hashes consumed. Preserve prior verdicts in a revision log and state what
new evidence supersedes them.

If the CLI is unavailable, inspect the same project-local files and still write the
portable Markdown artifact. Never hand-edit canonical JSONL ledgers. Mark unrecorded
evidence, assumptions, the canonical-decision handoff, validation, and handoffs as
`NOT_RECORDED`, and return the exact deferred operation rather than claiming it
succeeded.

## Prepare a decisionable comparison

Locate these inputs before asking the user:

- stable opportunity, need, customer-segment, context, and solution IDs;
- one reachable customer set, including exclusions;
- the solution-independent need, current state, and preferable state;
- the occasion, workflow, constraints, geography, channel, and other context that
  changes the choice;
- the focal solution at a testable level of specificity;
- the current alternative matrix and similarity ranking, including named products or
  services, manual work, delay, nonconsumption, and doing nothing when applicable;
- customer evidence about past choice, behavior, tradeoffs, switching, use, and
  valued outcomes;
- the STARS inventory and proof behind applicable resources;
- current product measurements, partner access, dependencies, and known gaps.

Reject a global competitor list or a demographic abstraction as insufficient. Ask at
most one material question when one answer can unlock the comparison. Otherwise
proceed as far as evidence permits, label the gap `UNKNOWN`, and issue one exact
change request:

- route an absent or invalid same-need alternative set to `$unleash-alternatives`;
- route missing customer-value evidence to `$unleash-interviews` or a bounded
  `$unleash-experiment`;
- route an attainable missing resource to `$unleash-gaps`.

Do not award a validated advantage while the customer, need, context, or relevant
substitutes remain undefined. Use `NO CURRENT ADVANTAGE` to mean that no meaningful
advantage is justified now, not that future advantage is impossible.

## Preserve evidence type and provenance

Keep each claim labeled as `OBSERVED`, `MEASURED`, `REPORTED`, `SOURCED`, `INFERRED`,
`ASSUMED`, or `UNKNOWN`. For every cited item, retain its evidence or assumption ID,
source or participant, date, context, method and denominator when applicable, source
locator, and whether it supports, conflicts with, or is neutral to the claim.

Separate four evidentiary questions for every proposed advantage:

1. Does the customer value this dimension enough for it to affect choice?
2. Does the focal solution outperform or differ from each relevant alternative?
3. Can the founder deliver the position reliably with controlled resources?
4. Can the position survive imitation or incumbent response long enough to matter?

Prefer payment, repeat use, expansion, switching, costly action, observed workarounds,
and precommitted behavioral tests. Treat prospective statements, desk research, and
founder beliefs as weaker evidence. Never turn a weak evidence type into a strong one
through confident prose.

Retain the strongest contradiction next to the supporting case. State what would
falsify every material claim. Record newly inspected facts only through a valid
`icstack evidence add` kind when the CLI is available; use the closest installed kind
and preserve the epistemic label in tags. Record unverified decision-relevant beliefs
with `icstack assumption add`. Capture returned IDs; never invent them.

## Build the advantage map

### 1. Freeze the comparison unit

Write one sentence naming the exact customer, need, occasion and constraints, focal
solution, and alternatives. Split materially different customers or contexts into
separate records. Do not average away conditional competition.

Use the approved same-need alternatives. Give the closest substitutes the deepest
comparison and response analysis. If the matrix omitted a credible workaround,
delay, or doing-nothing option, stop classification and send a change request rather
than doing the Alternatives Analyst's job silently.

### 2. Derive customer-choice dimensions

Extract three or four observed or reported reasons the target customer chooses among
alternatives. Add another dimension only when evidence makes it decision-relevant.
Express each dimension as one observable or testable outcome, constraint, access
property, delivery property, or total-cost effect.

Reject compound or generic labels such as `quality`, `innovation`, `seamless`,
`personalized`, `AI`, `better experience`, or `best in class`. Translate each into a
measurable customer consequence or leave it `UNKNOWN`. Mark a dimension `core` when
it directly satisfies the need and `supporting` when it changes access, delivery,
coordination, measurement, trust, or another part of how the need is satisfied.

### 3. Establish customer value before uniqueness

Link each dimension to evidence that it changes actual choice, use, commitment,
switching, willingness to incur cost, retention, or referral for this customer set.
Do not infer value merely because the feature is unusual or technically difficult.

- Label a proven difference that customers do not use in choosing
  `non-valued difference`.
- Label a dimension with insufficient or irreconcilable value evidence `unknown`.
- Keep a plausible but untested distinct dimension as a hypothesis; do not call it a
  validated unique difference.

### 4. Compare consistently and classify conservatively

Evaluate the focal solution and every material alternative using the same definition,
unit, task, context, and time window. Do not use competitors' marketing claims as
independent proof. Do not collapse offsetting rows into an unsupported overall score.
Use qualitative analysis first; escalate to a quantitative model only when substantial
investment depends on the result, an external audience requires it, or close options
cannot otherwise be separated.

Assign exactly one relative label to each dimension:

| Label | Apply only when |
|---|---|
| `unique difference` | The customer values the dimension, the focal solution delivers it, relevant alternatives do not deliver an acceptable substitute in this context, and the uniqueness claim has evidence. |
| `quantitative improvement` | The focal solution performs better on an existing shared dimension. Apply this label whenever uniqueness is ambiguous. |
| `parity` | The focal solution and relevant alternatives are materially equivalent within the evidence and customer tolerance. |
| `disadvantage` | A relevant alternative is materially better, or the focal solution imposes a customer-valued penalty. |
| `unknown` | Evidence cannot support a relative judgment or the material alternatives have not been compared. |
| `non-valued difference` | The focal solution differs, but evidence shows the target customer does not value the difference in choosing or using a solution. |

Keep `classification` separate from `validation_status: hypothesis | validated |
rejected`. A claim may be a hypothesized unique difference without being validated.

Classify `10% faster` as `quantitative improvement`. Keep it there unless evidence
shows that the magnitude enables a new behavior the customer values and alternatives
cannot support. If it does, retain the speed row as an improvement and add the enabled
behavior as a separately tested candidate dimension. Do not rename a large number
`different` merely to strengthen the story.

### 5. Run the substitution test

Ask the behavioral counterfactual: if the focal solution were unavailable, would this
customer readily replace it with a named alternative for this need and context?
Inspect past switching, paired tasks, prototype choice, paid pilots, repeat use, or
another observable choice whenever available.

Record `readily substitutable`, `mixed`, `resistant`, or `not tested`, the exact test,
and evidence IDs. Easy substitution weakens or defeats the supposed meaningful
advantage. Count resistance only when evidence ties it to the claimed valued dimension;
do not misattribute inertia, contractual lock-in, subsidies, or lack of awareness.

### 6. Map STARS and resource gaps causally

Map every retained claim to specific resource IDs in Skills, Technologies, Assets and
Accomplishments, Relationships and Reputation, or inner Strengths. For each resource,
state whether it creates, delivers, or protects the position; cite proof of access and
ability; record control, dependency, transferability, capacity, and durability.

Do not call a STAR an advantage by itself. Require the causal chain:

```text
specific resource -> repeatable delivery mechanism -> customer-valued relative position
```

Use `CAN DEVELOP MEANINGFUL ADVANTAGE` only when customer value and the desired
relative position have credible support, the missing resource is exact and plausibly
attainable, and a bounded return proof can establish delivery. Record uncertain or
missing resources as assumptions. Put the exact customer/context, alternative and
dimension, current deficit, value evidence, required resource, acceptable time/cost
boundary, dependency risk, and proof threshold in the package to
`$unleash-decision`, requesting `$unleash-gaps` as the one sequential route. Do not
send a parallel handoff or choose the acquisition method for that specialist.

### 7. Test defensibility and incumbent response

Evaluate the closest substitute's ability and incentive to copy, bundle, price against,
neutralize, distribute around, partner for, or otherwise answer each claim. Record:

- imitation time, cost, skills, data, access, integration, and organizational change;
- protection through exclusive rights, hard-won know-how, learning, controlled access,
  relationships, accumulated data, workflow integration, network effects, or a
  business-model tradeoff, only when evidenced;
- the likely incumbent response and its trigger;
- any evidenced conflict with incumbent customers, margins, channels, product lines,
  or routines;
- the runway before response and the milestone the founder can reach during it;
- partner, platform, supplier, regulation, or key-person dependencies that could erase
  the position.

Treat incumbent nonresponse as temporary runway, not protection. Treat patents,
relationships, data, switching costs, and network effects as hypotheses until their
scope, control, and practical effect are supported. Never claim `no one can copy us`
merely because no one has yet done so.

### 8. Issue the verdict and bounded path

Use these verdict gates:

- Issue `HAS MEANINGFUL ADVANTAGE` when at least one dimension gives this customer a
  supported reason to choose, is currently deliverable, passes or credibly resists the
  substitution test, and has enough durability or response runway to matter. Allow a
  quantitative improvement to qualify only with strong behavioral, magnitude,
  reliability, and durability evidence; never relabel it unique.
- Issue `CAN DEVELOP MEANINGFUL ADVANTAGE` when the valued relative position is
  supported but a bounded, attainable resource gap prevents reliable delivery today.
- Issue `NO CURRENT ADVANTAGE` when the evidence shows only parity, disadvantage,
  non-valued difference, unknowns, easy substitution, fragile superiority, generic
  claims, unbounded gaps, or an indefensible direct contest.

Choose exactly one proposed advantage-path recommendation for
`$unleash-decision` to evaluate:

- `continue`: propose carrying a supported current advantage into exactly one named
  downstream review after `$unleash-decision` accepts it;
- `narrow`: propose restricting the claim to the segment or context that actually
  values and resists substituting the difference;
- `redesign`: propose preserving the supported need while changing the solution or
  basis of competition;
- `run-another-experiment`: propose resolving one decision-changing uncertainty with
  a precommitted threshold and sample or time limit;
- `pivot`: propose returning to a materially different need, customer, or mechanism
  suggested by evidence, without selecting that opportunity here;
- `stop`: propose stopping this advantage claim or need-solution position when no
  valued, defensible route is credible within constraints.

Do not recommend another experiment unless its possible results change the verdict or
recommendation. Do not use sunk time, code, novelty, or enthusiasm to avoid `NO CURRENT
ADVANTAGE` or `stop`.

## Persist, validate, and hand off

Write `.icstack/artifacts/advantage-map.md` with these exact headings:

```text
# Advantage Map
## Input Lineage
## Comparison Unit
## Alternatives and Similarity
## Customer-Valued Dimensions
## Advantage Claims
## Substitution Test
## STARS and Resource Gaps
## Defensibility and Response
## Contradictions and Unknowns
## Decision
## Next Action
## Handoff
```

Include the full comparison matrix, claim records, falsifiers, contradictory evidence,
and revision history described in the playbook. Do not keep the owned decision only in
chat.

Do not call `icstack decision add`; this specialist owns the advantage verdict, not
the canonical six-way venture decision. When the result implies a strategic outcome,
send exactly one handoff to `$unleash-decision` with the bounded path and evidence.

Run one handoff check to the single current receiver, using the owned artifact and
required headings, then validate the project:

```bash
icstack handoff check --from unleash-advantage --to unleash-decision --artifact .icstack/artifacts/advantage-map.md --headings "# Advantage Map,## Input Lineage,## Comparison Unit,## Alternatives and Similarity,## Customer-Valued Dimensions,## Advantage Claims,## Substitution Test,## STARS and Resource Gaps,## Defensibility and Response,## Contradictions and Unknowns,## Decision,## Next Action,## Handoff"
icstack validate
```

Fix failures in the owned artifact. Report unrelated state or upstream failures without
editing another specialist's artifact or claiming the handoff passed.

For a completed verdict, send only to `$unleash-decision`. Include context needed by
later fit, selection, wedge, launch, experiment, network, or gap work in the artifact;
`$unleash-decision` carries exactly one accepted package forward sequentially. On the
blocked no-verdict path only, send invalid alternatives or missing customer evidence
to exactly one input owner instead of concealing the deficiency.

Check the installed specialist registry before recording a direct CLI handoff. If a
contract-required recipient is not an authorized direct target, do not force or fake
acceptance; leave the routed package in the artifact, report the registry mismatch,
and ask `$unleash` to route it or repair the contract. A failed or unauthorized
handoff is `blocked`, not `done`.

## Close every run

Stop when one exact comparison has a current meaningful advantage, a credibly
developable advantage, or an explicit `NO CURRENT ADVANTAGE` with a bounded gap,
research, narrowing, redesign, pivot, or stop path. End with:

```text
STATUS: done | done with concerns | blocked | needs context
DECISION: <HAS MEANINGFUL ADVANTAGE | CAN DEVELOP MEANINGFUL ADVANTAGE | NO CURRENT ADVANTAGE> for <customer + need + context + alternatives>; recommendation: <one allowed path>
EVIDENCE: <artifact path; strongest supporting IDs; strongest conflicting IDs; material unknowns>
NEXT ACTION: <one owner> will <one observable action> by <date or trigger>; complete when <objective condition>
HANDOFF: unleash-decision receives <exact artifact path, claim IDs, evidence IDs, assumptions, proposed implication, requested sequential route, and acceptance condition>
```

Make `NEXT ACTION` real and singular. Never write `research more`, `keep building`, or
`think about it`. If several gaps exist, choose the one most likely to reverse the
advantage verdict and make the others visible in the artifact.
