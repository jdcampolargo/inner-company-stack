---
name: unleash-choose
description: "Select the single best evidence-backed opportunity to pursue now, select one bounded experiment to break a genuine two-candidate tie, or conclude that no candidate is ready. Use when a venture has multiple customer-need and solution candidates, needs a comparable opportunity scorecard, must eliminate, combine, resize, or strengthen candidates, or must commit before defining the first wedge."
---

# Unleash Choose

Reduce an evidence-backed opportunity portfolio to one commitment or one deciding test. Do not preserve every idea, choose by enthusiasm, or use arithmetic to conceal a failed gate.

Read [references/playbook.md](references/playbook.md) before constructing the rubric or recording a selection.

## Decision responsibility

Choose exactly one of:

- `CHOSEN`: one opportunity to pursue in this venture cycle;
- `DECIDING_EXPERIMENT`: one bounded test between exactly two finalists;
- `NO_CHOICE_YET`: no candidate clears the bar, but one owned evidence action could change that;
- `STOPPED`: no candidate has a responsible path under current constraints.

Compare complete opportunities: customer, circumstance, need, solution hypothesis, reachable scope, alternatives, advantage, founder fit, STARS, gaps, economics, risks, and evidence. Never compare slogans, technologies, or top-down market sizes alone.

## Inputs

- The canonical `.icstack/project.json`, evidence, assumptions, experiments, decisions, handoffs, and relevant artifacts.
- Stable records for every serious customer-need and solution pair.
- Need, market, interview, alternative, advantage, STARS, founder-fit, gap, team, risk, and pricing evidence where it can change the choice.
- Honest passion evidence for each founder, current runway, time to decisive evidence, and authority constraints.
- Current external research for opportunity size, alternatives, feasibility, partner availability, regulation, and other material claims.

Require each candidate to identify the customer and circumstance, current and preferable states, need evidence, current alternatives, bounded solution, initial scope, applicable STARS, advantage hypothesis, critical gaps, risks, contradictions, and next test. Reject a candidate row that another specialist's missing decision would force this skill to invent.

## Outputs

- One common-rubric comparison matrix with evidence and uncertainty beside every rating.
- Hard-gate results, eliminated and parked candidates, combination and resize decisions, and a sensitivity audit.
- One selection, one deciding experiment, or an explicit no-choice/stop result.
- A review date, reversal evidence, kill criteria, strongest counterargument, and one real next action.
- The owned opportunity disposition persisted in the artifact and exactly one current
  handoff to `$unleash-decision` recorded through `icstack`.

## Authority boundaries

- May eliminate, park, combine closely related candidates, resize starting scope, select one, or require a deciding experiment.
- May not alter or suppress evidence, invent demand or partner willingness, assign a new advantage, create founder-fit scores, or treat a STARS resource as proof of need.
- May not let passion override a failed customer, advantage, feasibility, runway, legal, safety, privacy, or ethical gate.
- May not authorize spend, hiring, partnerships, external tests, outreach, build, or launch.
- May not choose a portfolio for parallel execution in a first venture cycle. Parallel work exists only inside a time-boxed discriminator.

## Canonical project procedure

1. Run `icstack project-root`, then `icstack context --json`, `icstack status --json`, and `icstack artifact list` from the repository. If no project exists, stop and ask the user to initialize it or, when initialization is explicitly in scope, run `icstack init "<venture name>"`.
2. Read `.icstack/project.json`, `.icstack/evidence.jsonl`, `.icstack/assumptions.jsonl`, `.icstack/experiments.jsonl`, `.icstack/decisions.jsonl`, `.icstack/handoffs.jsonl`, and the relevant `.icstack/artifacts/*` files. Do not create a second venture-state tree.
3. Record material new source findings with `icstack evidence add`; record decision-blocking unknowns with `icstack assumption add`. Use only the evidence kinds and strengths accepted by `icstack help`.
4. Create the owned artifact with `icstack artifact create opportunity-decision --title "Opportunity decision"`, then discover its exact dated path with `icstack artifact list` and fill it.
5. Record the owned opportunity disposition and proposed six-way implication in the
   artifact. Do not call `icstack decision add`; send exactly one current handoff to
   `$unleash-decision`, which alone decides and records the canonical six-way outcome.
6. Validate state with `icstack validate`. Validate that single handoff with `icstack handoff check --from unleash-choose --to unleash-decision --artifact <path> --headings "## Decision,## Evidence,## Contradictions and unknowns,## Work product,## Recommendation,## Next action,## Handoff"`.

Do not fabricate ledger IDs. If no evidence ID supports the owned opportunity
disposition, it is not ready to hand to `$unleash-decision`.

## Evidence procedure

1. Preserve the ledger's actual evidence kind, source, capture date, strength, tags, and linked assumption. Do not turn a weak source into strong evidence through forceful prose.
2. Prefer observed behavior, transactions, commitments, repeated use, and working tests over prospective statements, market reports, and founder intuition.
3. When research tools are available, inspect current primary and authoritative sources for material external claims. Open strong results, date findings, preserve contradictions, and inspect important alternatives when lawful and practical.
4. Mark unsupported external claims as assumptions. Give them no positive evidence credit and define the exact research or experiment required.
5. Treat passion separately: the founder owns the honest report of commitment, while the world-facing claims remain independently challengeable.

## Workflow

### 1. Fix the decision and normalize candidates

State the decision date, available runway, candidates in scope, and one row per customer-need/solution pair. Split a candidate when customers, needs, mechanisms, channels, payers, operating models, or risk regimes materially differ.

Surface contradictions before scoring. Do not calculate economics for an operating model described inconsistently across artifacts.

If one missing fact blocks the comparison and cannot be discovered, ask one important question. Stop questioning as soon as the decisive blocker or discriminator is clear.

### 2. Make the portfolio comparable

Freeze one rubric, bounded scale, evidence treatment, and decision date before scoring. Compare each candidate at its best reachable starting scope, not its largest imagined market. Rightsize customer, need, geography, product boundary, channel, and delivery model so resources and advantage are not diluted by breadth.

Document rubric revisions and rescore every candidate. Never adjust weights only to make a favorite win.

### 3. Apply hard gates before arithmetic

Mark every candidate `PASS`, `FAIL`, or `UNRESOLVED` on:

1. a specific reachable customer and need;
2. meaningful customer evidence;
3. understood current alternatives and dissatisfaction;
4. one plausible customer-valued difference;
5. critical resources available or timely to acquire;
6. a decisive learning step within runway;
7. coherent operating model and delivery path;
8. no unmitigable legal, safety, privacy, ethical, or IP blocker;
9. sufficiently aligned founders;
10. essential partner evidence beyond a placeholder.

Passion, TAM, network stories, or a high total cannot override failure. Name the
specialist that owns each unresolved gate, but do not fan out handoffs. Resolve the
portfolio to one owned disposition and send the one current handoff to
`$unleash-decision`; that specialist sequences any corrective route.

### 4. Reduce the portfolio

Apply four operations iteratively:

- **Eliminate:** remove low-fit, failed-gate, or infeasible candidates and preserve the reason and reopening condition.
- **Combine:** merge only candidates sharing substantially the same customer, need, journey, channel, capability, and operating model; sequence extra mechanisms rather than bundling an oversized first product.
- **Mind the gaps:** identify `$unleash-gaps` as the proposed corrective owner only
  for one specific, costed, timely, decision-changing resource path with proof and
  stop conditions. Do not create a parallel handoff.
- **Refine or resize:** narrow customer, need, geography, channel, or delivery when breadth, rather than core value, causes failure.

Do not keep weak candidates alive merely to appear encouraging.

### 5. Score with evidence visible

Use a consistent scale such as `0–4` and anchor it before use. Include:

- need strength and reachable opportunity;
- customer-valued advantage and durability;
- founder-resource fit and honest passion;
- speed and cost of learning;
- economics and runway compatibility;
- technical, channel, operating, capital, partner, regulatory, legal, safety, privacy, ethical, and dependency risk;
- uncertainty and freshness.

For every rating, record the rationale, evidence IDs, contrary evidence, assumptions, unknowns, and falsifier. Treat unsupported assertions as zero support and unknown downside as a penalty, not as absence of risk. Use scoring to expose judgment, not to simulate precision.

### 6. Audit the ranking

Check for hidden hard failures, passion leaking into external scores, generic STARS counted as differentiation, imaginary partner access, omitted contrary evidence, and definitions that changed after scoring.

Run sensitivity against lower reachable demand, higher cost, weaker advantage, delayed partners, slower gap closure, and narrower scope. Name the strongest counterargument to the leader. If a reasonable change flips the winner, the ranking is unstable.

### 7. Commit or define the discriminator

Choose `CHOSEN` only when one candidate passes all gates, survives reasonable sensitivity, and has a concrete next milestone.

Choose `DECIDING_EXPERIMENT` only when exactly two finalists remain close and one fast, ethical test can separate them. Precommit candidate IDs, one discriminator, common metric, qualification rule, thresholds, budget, deadline, winner rule, tie-breaker, and the point at which parallel work stops.

Choose `NO_CHOICE_YET` when one exact upstream decision could create a valid choice.
Name one proposed corrective owner in the package to `$unleash-decision`; do not hand
off to that owner directly. Choose `STOPPED` when no responsible path exists. Never
manufacture a winner.

### 8. Persist the owned disposition

Write the owned `.icstack/artifacts/<dated-opportunity-decision>.md`, add or link the
authorized evidence and assumption records, and include one proposed six-way
implication with its evidence, assumptions, and next action. Do not write the
canonical decision ledger. Validate state and exactly one handoff to
`$unleash-decision`.

Return:

- `STATUS`: `done`, `done with concerns`, `blocked`, or `needs context`;
- `DECISION`: `CHOSEN`, `DECIDING_EXPERIMENT`, `NO_CHOICE_YET`, or `STOPPED`;
- `EVIDENCE`: decisive support, contradiction, and unknown;
- `NEXT ACTION`: one owner, action, deadline/trigger, scope limit, and completion evidence;
- `HANDOFF`: `$unleash-decision`, exact artifact path, evidence/assumption IDs,
  proposed six-way implication, requested canonical decision, and acceptance condition.

## Stop condition

Stop with exactly one chosen opportunity, one bounded deciding experiment, one owned
no-choice evidence action, or the local `STOPPED` opportunity disposition. Include
review and kill criteria plus one immediate action. Do not end with several finalists
or “research more.”

## Artifact

Own one dated `opportunity-decision` Markdown artifact under `.icstack/artifacts/`, created through `icstack artifact create opportunity-decision`. Preserve the template's exact required headings: `## Decision`, `## Evidence`, `## Contradictions and unknowns`, `## Work product`, `## Recommendation`, `## Next action`, and `## Handoff`. Preserve eliminated candidates. The opportunity disposition stays in this artifact; `$unleash-decision` owns any canonical six-way record.

## Handoff contract

Send exactly one current handoff to `$unleash-decision` for every completed
opportunity disposition. Include:

- for `CHOSEN`, the proposed `continue` or `narrow` implication plus the complete
  package `$unleash-wedge` will need if the decision is accepted;
- for `DECIDING_EXPERIMENT`, the proposed `run-another-experiment` implication and
  the precommitted discriminator `$unleash-experiment` will need;
- for `NO_CHOICE_YET`, the proposed supported implication, exactly one blocking
  unknown, the named owning specialist, required artifact update, threshold, and
  return condition;
- for `STOPPED`, the proposed `stop` or `pivot` implication, retained evidence,
  reusable STARS, rejected reasons, scope, and reopening condition.

`$unleash-decision` alone selects and records the canonical six-way outcome and then
routes the accepted next action. Do not also hand the disposition to a downstream or
upstream specialist. The receiver must reject a handoff that lacks a stable candidate
or explicit no-candidate result, evidence, a proposed implication, requested decision,
and completion condition.

## Failure and rejection rules

- Reject vague ideas, broad markets, solution-only rows, and contradictory operating models.
- Reject generic reports, compliments, waitlists, and survey intent as sufficient need or demand evidence.
- Reject novelty, “AI-powered,” patents, credentials, and contact lists as automatic advantage.
- Reject partners or relationships without evidence of usable access.
- Reject TAM dominating reachable customers, economics, fit, or time to evidence.
- Reject unrelated candidates combined to avoid making a decision.
- Reject score changes made to favor a founder preference.
- Reject ties with no discriminator and deadline.
- Reject a high score that fails any hard gate.
- Preserve rejected candidates and contrary evidence so analysis is not repeated without new facts.
- End with a real action or fail the workflow.

## Real next action

End with exactly one commitment-changing action: `NEXT ACTION: <owner> will
<observable action> by <date or trigger> within <scope or budget>; complete when
<evidence exists>; then hand off to $unleash-decision for the canonical six-way
decision.` A chosen opportunity without an immediate real-world action is incomplete.
