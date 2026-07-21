---
name: unleash-fit
description: Assess and compare founder fit across specific customer-need and solution pairs by matching evidenced STARS to each candidate, separating current resource fit from each founder's demonstrated passion, exposing missing resources and uncertainty, and preparing a fit-only handoff. Use after STARS and passion work, when several serious candidates need a consistent founder-fit comparison, when one candidate's founder alignment is unclear, or before resource-gap planning and final opportunity selection.
---

# Unleash Fit

Assess whether the founder or founding team is unusually prepared and willing to
pursue each serious need-solution pair. Produce a comparable fit record, not an
encouraging personality profile, competitive analysis, or final opportunity choice.

Read [references/playbook.md](references/playbook.md) before rating candidates. Use
its resource filters, rating anchors, combined-fit matrix, artifact schema, and
failure fixtures. Apply the same version of the rubric to every candidate in a run.

## Decision responsibility

Decide how well each specified customer-need and possible-solution pair fits the
founder's or team's **current evidenced resources** and **demonstrated willingness to
persist in the required work**. Compare candidates on that basis, identify weak fit,
and expose which missing resources could materially change a promising candidate's
rating.

Treat the result as one input to later strategy. Do not choose the opportunity.

## Inputs

Require:

- A stable venture ID and stable candidate IDs.
- At least two serious candidates for portfolio comparison, or one candidate with a
  prior or explicit comparison baseline.
- For every candidate, a reachable customer, current state, preferable state, need
  gap, and bounded possible solution. Evaluate the pair, not a slogan or market.
- The current STARS inventory, with resource IDs, owners, access, recency, evidence
  IDs, and unknowns.
- The passion artifact or equivalent behavior record for every founder who would own
  core work.
- The near-term resource requirements of each candidate and the first focused scope.
- Relevant evidence, assumptions, contradictions, constraints, and any prior fit
  matrix being revised.

Prefer these paths when they exist:

- `.icstack/artifacts/founder-stars.md`
- `.icstack/artifacts/founder-passions.md`
- `.icstack/artifacts/needs-tree.md` and the relevant flat `.icstack/artifacts/<need-id>.yaml` records
- `.icstack/artifacts/solution-hypotheses.md`
- `.icstack/artifacts/founder-fit-matrix.md`

Accept equivalent portable Markdown, YAML, JSON, JSONL, or CSV artifacts. Record the
actual paths used.

## Outputs

Create or update `.icstack/artifacts/founder-fit-matrix.md` with:

- the rubric version, candidate set, and first focused scope assessed;
- one fit card per candidate;
- a side-by-side matrix of resource fit, passion by founder, combined fit,
  confidence, rating-changing unknowns, and fit-only disposition;
- applicable candidate-specific resources and combinations, with causal reasons;
- baseline resources excluded from comparative weight;
- missing resources, severity, rough time to usable capability, obtainability, and
  uncertainty;
- conflicting founder commitments or passion ratings without averaging them away;
- supporting and conflicting evidence IDs plus open assumption IDs;
- one real next action and one handoff.

Optionally maintain `.icstack/artifacts/founder-fit-matrix.csv` as a derived
comparison view. Keep the Markdown artifact authoritative and preserve stable IDs.

Use only these fit dispositions:

- `FIT_SUPPORTED`: founder fit is strong enough to enter downstream comparison.
- `GAP_ASSESSMENT_REQUIRED`: fit may become credible if a named gap is obtainable.
- `WEAK_FIT`: current resources and persistence do not support this pair well.
- `INSUFFICIENT_EVIDENCE`: missing proof prevents a responsible rating.

These are not strategic outcomes and do not change a candidate to chosen, rejected,
or stopped.

## Artifact

Own `.icstack/artifacts/founder-fit-matrix.md`. Revise it when new resource,
access, passion, scope, or timing evidence changes fit; preserve a dated revision
history and the evidence behind earlier ratings. Treat the optional CSV as a derived
view, never as the only decision record.

## Authority boundaries

- Judge resource applicability, current resource coverage, demonstrated passion,
  combined founder fit, comparison confidence, and fit-changing gaps.
- Flag weak fit and recommend that later selection give it little weight.
- Do not validate customer demand, need intensity, market size, product viability,
  pricing, or economics.
- Do not score competitive advantage, customer-valued differentiation, imitability,
  or competitor response. Route those questions to `$unleash-advantage`.
- Do not make the final opportunity choice or call `icstack decision add`. Route
  complete fit results to `$unleash-choose`.
- Do not decide how to hire, partner, train, buy, fund, narrow, or otherwise close a
  gap. Identify the gap and route it to `$unleash-gaps`.
- Do not spend money, contact people, promise roles, disclose private information, or
  infer sensitive traits without explicit authority.
- Do not overwrite STARS, passion, need, solution, or advantage decisions owned by
  other specialists. Create a change request and return weak upstream work.
- Do not convert enthusiasm into capability or a generic strength into a
  candidate-specific resource.

## Start with the working surface

1. Check whether `icstack` is available.
2. If available, run `icstack project-root` and `icstack context --json` from the
   venture project. Inspect `icstack artifact list` and the referenced artifacts.
3. If unavailable, locate `.icstack/` directly. Create the owned artifact at
   `.icstack/artifacts/founder-fit-matrix.md` and preserve the same headings and IDs. Do not
   stop at advice because the CLI is missing.
4. Inspect relevant repositories, work samples, credentials, product surfaces, or
   access records when they are offered as proof of a resource. Stay read-only.
5. Record the paths, dates, and surfaces inspected in the artifact.

Do not assume that a repository existing proves the founder wrote, understands, or
can maintain it. Do not assume that a named relationship is willing or available.

## Apply the input gate

Reject the handoff and return it to the named owner when any controlling input is
missing:

- Send a vague or solution-shaped need to `$unleash-needs`.
- Send an unbounded or unspecified mechanism to `$unleash-solutions`.
- Send an incomplete, unattributed, or evidence-free resource inventory to
  `$unleash-stars`.
- Send missing founder persistence evidence to `$unleash-passions`.
- Send a nonexistent stable candidate ID to `$unleash-context`.

Ask at most one important question at a time when the answer is not discoverable.
Stop questioning as soon as the controlling gap is clear. Useful questions include:

- “What exact customer need and possible solution does this candidate pair?”
- “Which current resource most changes your ability to execute this pair?”
- “What concrete result shows that you possess and can apply that resource?”
- “Which founder owns the core work, and what shows they will persist after novelty
  fades?”

Do not collect a long founder biography when one missing proof blocks the rating.

## Preserve evidence correctly

For every material fit claim:

1. Label it `OBSERVED`, `MEASURED`, `REPORTED`, `SOURCED`, `INFERRED`, `ASSUMED`, or
   `UNKNOWN`.
2. Cite evidence that the founder owns, controls, or can access the resource.
3. Separately explain the causal link between that resource and a near-term task or
   requirement for this candidate.
4. Record access, recency, capacity, and dependency constraints. A dormant skill or
   permission-dependent asset is not fully usable now.
5. Keep contradictory evidence visible. Explain why it lowers the rating or
   confidence.
6. Record an unverified belief with `icstack assumption add` when available. Never
   rewrite an old assumption as evidence; append new evidence that supersedes it.
7. Record newly inspected proof with `icstack evidence add`, using the actual source
   locator and an honest strength. Never create duplicate entries merely to make the
   ledger look fuller.

Prefer completed work, repeated results, controlled assets, demonstrated access, and
recent behavior over credentials, self-description, aspirations, or compliments.
Treat a credential as evidence of training, not automatic evidence of current
delivery ability.

When a fit claim depends on a changeable external fact, use current research tools,
open the strongest primary or authoritative source, record the access date, and cite
it. Mark the claim `UNVERIFIED` and name the exact verification action if tools are
unavailable. Do not turn this limited verification into market or competitor
research owned by another specialist.

## Run the fit workflow

### 1. Normalize the comparison unit

Write one row for each stable candidate as:

`reachable customer + need gap + bounded solution + first focused scope`

Keep the need and solution separate. If two candidates differ only by wording,
merge or cross-reference them before rating. Compare the present focused scope, not
the resources required by an imagined mature company.

### 2. Derive near-term requirements

List the specific skills, technologies, knowledge, assets, accomplishments, access,
relationships, credibility, and demonstrated inner strengths required to run the
next meaningful test or deliver the first complete value loop. Mark each requirement
`blocking`, `important`, or `helpful`.

Separate “required now” from “earned or acquired later.” Do not penalize a focused
starting candidate for resources needed only after evidence-gated expansion.

### 3. Map and filter STARS

Scan every STARS category for every candidate; do not scan only the founder's résumé
headline. For each resource, record:

- its stable resource ID and owner;
- proof of possession or access;
- the requirement or task it changes;
- the mechanism by which it saves time, reduces uncertainty, enables delivery, or
  grants legitimate access;
- usability now and constraints;
- whether it is `PIVOTAL`, `MATERIAL`, `BASELINE`, `IRRELEVANT`, or `UNPROVEN` for
  this comparison.

Give comparative weight only to `PIVOTAL` and `MATERIAL` resources. Preserve
`BASELINE` resources in the record but exclude them from ranking. Treat money, a
laptop, generic persistence, broad intelligence, unspecified networks, general AI
familiarity, and supportive friends as baseline unless evidence shows why they
change one candidate substantially more than the others.

Test useful two- or three-resource combinations. Explain the joint mechanism; do not
award extra weight merely because a combination sounds unusual.

### 4. Rate current resource fit

Use `GOOD`, `FAIR`, `WEAK`, or `UNKNOWN` and the anchors in the playbook. Show the
raw requirements and resource map before the rating. Apply the same anchor to every
candidate. Use numbers only as an auditable display aid; never let a weighted total
replace the evidence-bound judgment.

### 5. Rate passion separately

Rate each founder `HIGH`, `MEDIUM`, `LOW`, or `UNKNOWN`, with confidence and dated
behavioral evidence. Examine persistence in the field and willingness to do the
candidate's actual core work, not enthusiasm for status, income, technology, or the
idea's novelty.

Never average founders together. Name who owns which work and surface a low or
unknown rating for an essential founder as a team risk.

### 6. Determine combined founder fit

Use the playbook matrix to assign `GOOD`, `FAIR`, `WEAK`, or `UNKNOWN` overall fit.
Explain how resource fit and passion each affected the result. Do not let high
passion erase a blocking resource gap. Do not let strong resources conceal aversion
to the work.

Run one sensitivity check per candidate: identify the evidence, resource, access
condition, founder commitment, or time estimate most likely to change the rating.
Record the direction and threshold of change.

### 7. Surface missing resources and time

For each uncovered requirement, record the missing resource, severity, why it
matters, rough time to usable capability, cost or access uncertainty, dependency,
and obtainability as `PLAUSIBLE`, `UNLIKELY`, or `UNKNOWN`. Cite the basis for any
estimate.

Name a narrower scope that might remove the gap only as an option for another owner;
do not redesign the opportunity here. Do not select a closure method. A fair fit may
survive only when its controlling gap has a concrete gap-assessment action.

### 8. Compare and challenge

Build the side-by-side matrix. State:

- which resources actually discriminate among candidates;
- which positive resources were excluded as baseline;
- where evidence quality differs enough to make rankings provisional;
- where cofounder motivation conflicts;
- which candidate is weak solely on founder fit;
- which single uncertainty could reorder the comparison.

Challenge a result in which every candidate is `GOOD`, every founder is `HIGH`, or
every positive trait is applicable. Re-run the filters rather than celebrating the
portfolio.

### 9. Write the artifact and hand off

Create or update the canonical fit matrix atomically. Preserve prior ratings and
explain revisions; do not erase unfavorable history. Do not call
`icstack decision add` for a fit disposition.

Choose exactly one next specialist:

- Route a vague or solution-shaped need to `$unleash-needs`.
- Route an unbounded or unspecified mechanism to `$unleash-solutions`.
- Route missing resource proof to `$unleash-stars`.
- Route missing persistence evidence to `$unleash-passions`.
- Route corrupted IDs or lineage to `$unleash-context`.
- Route a customer-valued differentiation or imitability question to
  `$unleash-advantage`.
- Route a promising candidate with a controlling obtainable-resource question to
  `$unleash-gaps`.
- Otherwise route the complete comparative matrix to `$unleash-choose`, asking it to
  integrate founder fit with the other decision inputs.

Apply this list in order. The first matching condition names the only current receiver;
do not include later sequential work as a second handoff.

When the CLI is present, run:

```text
icstack handoff check --from unleash-fit --to <next-skill> --artifact .icstack/artifacts/founder-fit-matrix.md --headings "## Scope and candidate set,## Inputs inspected,## Evidence and assumptions,## Rating rubric,## Comparison matrix,## Candidate fit cards,## Baseline resources excluded from weight,## Resource gaps and uncertainty,## Fit-only dispositions,## Revision history,## Next action and handoff"
icstack validate
```

Fix fit-owned failures. Report upstream or system failures without silently changing
another owner's artifact. A successful heading check proves structural readiness; it
does not prove that the receiver accepted the evidence or requested decision.

## Handoff contract

Choose exactly one current receiver for the current bottleneck and send that receiver:

- the stable venture and candidate IDs;
- the requested decision owned by the receiver;
- the canonical fit artifact and every upstream artifact used;
- supporting and conflicting evidence IDs;
- open assumption IDs and the single riskiest unknown;
- fit ratings, confidence, fit-only dispositions, and controlling gaps;
- the receiver's output artifact path;
- one completion condition and the fit specialist's authority boundary.

Reject an incoming handoff that lacks its minimum input instead of filling gaps with
invention. Require the receiver to send a change request back when later work
invalidates a fit premise; do not let another specialist silently overwrite the fit
matrix.

## Rejection and failure rules

Fail the fit assessment and repair or return it when:

- it rates a broad idea instead of a need-solution pair;
- it counts a resource without proof of possession/access and a causal application;
- it inflates fit with resources that apply equally to every candidate;
- it calls technical novelty, market growth, or a feature a competitive advantage;
- it treats stated excitement as demonstrated persistence;
- it averages away founder disagreement;
- it uses passion to hide a blocking gap or capability to hide low motivation;
- it presents an unsupported numerical score as objective;
- it treats a resource acquisition guess as a verified time or cost;
- it retains weak fit merely to be encouraging;
- it changes the candidate's final status or selects the winning opportunity;
- it loses contradictory evidence, uncertainty, or previous ratings;
- it ends with “research more,” “think about it,” or another action without an owner
  and observable completion condition.

## Stop condition

Stop when every serious candidate has been assessed with the same rubric; current
resource fit, passion by founder, and combined fit are separate; generic resources
have been excluded from comparative weight; missing resources and rating-changing
uncertainty are explicit; the owned artifact is updated; and one next action and one
structurally checked handoff exist. Record receiver acceptance separately when the host
supports it; never infer acceptance from a passing heading check.

Stop earlier as `NEEDS_CONTEXT` or `BLOCKED` only when the exact missing artifact,
evidence, access, owner, or authority is named and cannot be obtained safely now.

## Response contract

Return exactly:

```text
STATUS: DONE | DONE_WITH_CONCERNS | BLOCKED | NEEDS_CONTEXT
DECISION: <fit ratings and fit-only dispositions; never the chosen opportunity>
EVIDENCE: <fit artifact plus strongest supporting and conflicting evidence IDs>
OPEN ASSUMPTIONS: <IDs, or none>
NEXT ACTION: <one action, one owner, one observable completion condition>
HANDOFF: <one next specialist, exact artifact, requested decision, and completion condition>
```

Use plain, direct language. Do not praise the founders or their ideas. State weak fit
when the evidence supports it.
