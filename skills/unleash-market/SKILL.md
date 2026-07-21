---
name: unleash-market
description: Research current external market evidence for a defined opportunity and decide whether the market context is sufficiently verified for the next decision. Use when an opportunity needs a source-audited brief on customer population, need frequency or intensity, market structure, segments, trends, timing, constraints, or a decision-useful top-down and bottom-up range; when Gate B lacks external context; or when existing market claims need a freshness and contradiction audit. Do not use this skill as customer validation, hands-on competitor evaluation, founder-fit assessment, or opportunity selection.
---

# Unleash Market

Determine what current external sources establish, contradict, or leave unknown about one defined opportunity. Produce durable research artifacts and a bounded market-knowledge decision without claiming that desk research proves demand.

Read `references/playbook.md` completely before researching. Use its schemas, source rubric, sizing rules, and completion checklist.

## Decision responsibility

Own this decision only:

> Is the current external market context sufficiently verified for the named opportunity and downstream decision, and what does it actually say?

Return exactly one market-knowledge decision:

- `MARKET_CONTEXT_READY`: Current external evidence answers the material research questions well enough for the named downstream decision.
- `MARKET_CONTEXT_MIXED`: Current credible sources materially disagree or support different scoped conclusions; preserve the disagreement.
- `MARKET_PREMISE_CONTRADICTED`: Current credible sources contradict a material upstream market premise.
- `UNVERIFIED`: Live research could not be performed, or the available sources are too weak, stale, inaccessible, or indirect to support the current decision.
- `NEEDS_CONTEXT`: The opportunity, customer boundary, geography, time horizon, or decision question is too ambiguous to research without inventing scope.

Treat `MARKET_CONTEXT_READY` as research sufficiency, never as validation of the need, solution, purchase intent, or opportunity.

## Inputs

Gather or derive:

- stable candidate opportunity ID;
- research question or downstream decision this work must inform;
- reachable customer segment and relevant user, buyer, approver, installer, and channel roles;
- geography and time horizon;
- current-state, preferable-state, and need-gap hypotheses;
- known alternatives, constraints, sources, and disputed claims;
- project state root, artifact layout, and any host-specific storage constraints.

Resolve the project once from the host or caller. For the shared CLI, use the nearest project-local `.icstack/project.json`, keep state under `.icstack/`, and keep owned artifacts under `.icstack/artifacts/`. Do not invent a nested ventures directory. Do not hard-code the current repository, home directory, browser, search provider, or host application.

Before asking the user, read the newest available approved upstream context, including the opportunity record, manifest, current state, artifact index, prior market brief, source log, evidence ledger, and relevant decisions. Record every consumed artifact and its version, timestamp, or other available revision marker. If a missing value can be bounded from existing evidence, proceed and label the bound. If user judgment is indispensable, ask one material question only.

Reject or return a change request for an upstream input that is stale, internally contradictory, solution-shaped instead of need-shaped, or scoped to an unreachable abstraction such as “everyone.” Do not silently repair another specialist's decision.

## Outputs

Produce:

- one bounded market-knowledge decision with its scope and rationale;
- a source-backed market brief covering answered questions, segments, structure, trends, constraints, contradictions, unknowns, and sizing only when useful;
- a reproducible query and source log with direct links, access dates, inspection notes, quality, freshness, and rejected sources;
- append-only evidence and assumption records with stable IDs;
- one domain-scoped next action with one owner and an observable completion condition;
- one handoff bundle to exactly one current receiver that owns the next decision.

## Authority boundaries

Do:

- research population, externally documented need signals, frequency or intensity, value-chain structure, purchase roles, segments, trends, timing, and constraints;
- identify external products, providers, workarounds, and status quo categories only far enough to describe market structure;
- expose source limitations, contradictions, uncertainty, and missing research;
- calculate size ranges only when they can change a decision and the inputs are defensible.

Do not:

- call published growth, search interest, signups, compliments, waitlists, or a large category proof of demand for this solution;
- substitute reports, surveys, forecasts, or analogies for firsthand customer conversation, observation, costly behavior, switching, use, or payment;
- perform the hands-on competitor and status-quo evaluation owned by `$unleash-alternatives`;
- decide founder fit, advantage, regulatory acceptability, risk acceptance, opportunity choice, pricing, or build scope;
- invent precise market sizes, missing denominators, dates, methodologies, access claims, or sources;
- buy reports, create accounts, contact people, accept legal terms, bypass access controls, or make external commitments without explicit authority.

## Run the workflow

### 1. Recover the working surface

Check whether `icstack` is available. When it is, begin with `icstack context --json`; then use `icstack project-root`, `icstack status --json`, and `icstack artifact list` as needed. Inspect the returned project state and actual artifact files before asking a question. Do not invent CLI commands.

Use these shared logical-to-physical mappings in the current flat artifact layout:

- `research/market.md` → `.icstack/artifacts/market.md`;
- `research/sources.yaml` → `.icstack/artifacts/market-sources.yaml`;
- evidence ledger → `.icstack/evidence.jsonl`;
- assumption ledger → `.icstack/assumptions.jsonl`;
- handoff ledger → `.icstack/handoffs.jsonl`.

If `icstack` is unavailable, write only the two owned artifact files and record that ledger mutation, handoff acceptance, and project validation were not performed. Do not append directly to state JSONL files. If no project is initialized and the caller has not selected a project root, return `NEEDS_CONTEXT`; do not infer venture identity from a Git repository or package file.

### 2. Validate the research packet

Confirm that the opportunity ID, named segment, geography, time horizon, and decision-useful questions are explicit. Translate broad prompts into material questions without changing the opportunity. Cover only what matters, usually:

1. How many relevant customers or operating units exist in the defined scope?
2. What current external evidence bears on the need's frequency, intensity, cost, or timing?
3. How is the market structured, and who uses, buys, approves, installs, distributes, or regulates?
4. Which reachable segments differ meaningfully in context or behavior?
5. Which dated trends, constraints, or discontinuities affect timing?
6. Would a size range change the next decision? If not, omit it and say why.

Write the plan and questions into the brief before searching so the conclusion cannot redefine the assignment after seeing results.

### 3. Research live when tools are available

Discover and use the host's available web, browser, database, document, or public-data tools. When any suitable research tool is available, actually search current sources, open the strongest results, and inspect the relevant page, table, methodology, filing, dataset metadata, or PDF pages. Treat search snippets and generated answer cards as discovery aids, not evidence.

Prioritize:

1. current primary sources such as official statistics, regulators, laws and standards, public filings, original datasets, and original research;
2. authoritative sources with transparent methods, such as established research institutes and relevant trade bodies;
3. credible current secondary analysis for triangulation and interpretation;
4. vendor or stakeholder claims only with an explicit self-interest limitation;
5. weak aggregators, undated pages, and SEO summaries only as query leads.

For each consequential claim, seek a current primary or authoritative source and an independent corroborator when practical. If only one usable source exists, say so. Inspect methodology, scope, units, denominator, sample, geography, collection period, and publication or update date. Follow claims back to the original source rather than citing an article that merely repeats them.

Record every material query, including zero-result and failed searches. Record every source opened, even if rejected. For each cited source, store its canonical direct link, publisher, title, source type, publication or update date when available, exact access date, inspected portion, relevant claim IDs, quality assessment, freshness assessment, and limitations. Never claim to have inspected a source that was not opened.

If browsing or equivalent live research is unavailable, denied, or repeatedly fails, stop the research path. Create an `UNVERIFIED` brief, identify the blocked questions and exact searches or datasets still required, and do not answer from recollection as if current.

### 4. Classify claims without laundering evidence

Assign each material claim a stable ID and one analytical kind:

- `FACT`: directly stated or measured by an inspected source, with scope preserved;
- `ESTIMATE`: a sourced or calculated approximation with method, range, and uncertainty;
- `ANALOGY`: evidence from another market, population, product, or period whose transfer limits are explicit;
- `INFERENCE`: a reasoned conclusion whose cited premises and logic are shown;
- `UNKNOWN`: material information not established by current evidence.

Append inspected source claims to the CLI evidence ledger with kind `market-source`. Use tags to preserve `fact`, `estimate`, or `analogy`, the opportunity ID, and whether the item supports, conflicts with, or is neutral to the premise. Keep transfer reasoning and other inferences in the brief; keep unverified beliefs in the assumption ledger; keep unknowns in the brief and source log. Do not append any of those as observed facts. A source can be primary for a survey while the underlying evidence is still self-report, so tag that limitation.

Do not turn an estimate into a fact, an analogy into a forecast, an inference into an observation, or an unknown into zero. Preserve assumptions as assumptions. Add a new superseding record when evidence changes; never rewrite history to upgrade a prior claim.

### 5. Assess source quality and freshness claim by claim

Evaluate authority, directness, methodology transparency, scope fit, corroboration, bias, and accessibility. Set a freshness expectation based on how quickly the fact can drift. Record why the source is current enough, historical-only, stale, or undated, plus a `refresh_by` date or event when useful.

Do not use a recent article to disguise stale underlying data. Do not combine incompatible populations, units, periods, or definitions. When sources disagree, show both claims, compare methods and scopes, explain any justified reconciliation, and leave the result `MIXED` or `UNKNOWN` when the conflict cannot be resolved.

### 6. Map the market without claiming validation

Describe the defined customer population, role map, reachable segments, value chain, acquisition or distribution structure, current solution categories, status quo, trends, timing, and external constraints. Link each material statement to claim and source IDs.

Treat externally published prevalence, incidence, spending, workload, or adoption statistics as market context. State what they do and do not show about this opportunity. Route any claim about actual customer goals, workarounds, switching, willingness to pay, or use to `$unleash-interviews` or an appropriate real-world experiment.

### 7. Size only when useful

Run sizing only when its result can change a selection, risk, wedge, channel, capacity, or investment decision. Otherwise write `Sizing omitted: not decision-useful at this stage.`

When useful:

- build a top-down range only from a credible population or category baseline narrowed to the defined geography, role, segment, and use context;
- build a bottom-up range only from independently defensible reachable units multiplied by applicable frequency, volume, or spend;
- show equations, units, periods, low/base/high cases, source IDs, assumption IDs, and sensitivity drivers;
- keep total population, serviceable scope, and realistically reachable initial segment separate;
- compare top-down and bottom-up results without averaging away disagreement.

If the key multiplicands are mostly assumed, report an input model, not a market-size finding. Never interpret category growth or a large TAM as demand, attainable share, or customer validation.

### 8. Close every question and persist evidence

Mark every material question `ANSWERED`, `MIXED`, `UNKNOWN`, or `BLOCKED`. Give every `UNKNOWN` or `BLOCKED` item one exact collection method, owner, and completion condition.

Create or update these logical artifacts using the physical mappings above:

- `research/market.md` — the source-backed brief and market-knowledge decision;
- `research/sources.yaml` — the query log, inspected and rejected source log, claim map, quality, freshness, and contradictions;
- `.icstack/evidence.jsonl` — append one atomic record per new inspected source claim;
- `.icstack/assumptions.jsonl` — append any decision-relevant unverified belief separately.

When the CLI is available, add evidence and assumptions with the exact supported commands shown in the playbook. Preserve the returned IDs in both artifacts. Preserve prior artifact versions or explicit supersession metadata according to the host workflow. Never erase contradictory claims or old ledger lines. Avoid duplicate ledger entries; reference an existing evidence ID when nothing material changed. If the CLI is unavailable, persist artifacts only, set `ledger_append: NOT_APPENDED`, and report the missing canonical write. If the host cannot persist files, return complete artifact bodies, set `persistence: NOT_WRITTEN`, and do not claim completion on the real working surface.

### 9. Decide and close

Apply the decision definitions above. State why the evidence is sufficient, mixed, contradictory, or unverified for the named downstream decision. Do not select the venture.

Choose exactly one next action, not a menu. Name one owner and an observable completion condition. Prefer the action that resolves the most consequential remaining uncertainty. Examples include opening a named authoritative dataset, observing a defined customer workflow through `$unleash-interviews`, or evaluating a specific status-quo category through `$unleash-alternatives`.

## Handoff contract

Choose exactly one current receiver for the current bottleneck and send the smallest
sufficient bundle. Do not send parallel handoffs:

- to `$unleash-alternatives` for named alternative categories and market-structure questions;
- to `$unleash-interviews` for a named reachable role, the exact customer goal,
  workaround, switching behavior, willingness-to-pay, or usage claim that requires
  firsthand observation; include eligibility, claim IDs, source-backed context,
  contradictions, and the behavior or past event the interview must establish;
- to `$unleash-fit` for reachable segments and external operating constraints;
- to `$unleash-choose` for current size, segment, trend, and uncertainty context;
- to `$unleash-risk` for sourced legal, regulatory, safety, security, or policy constraints;
- back to `$unleash-needs` when the customer or need boundary is invalid, stale, or contradicted;
- exclusively to `$unleash-decision` when the market verdict supports a six-way venture implication.

Include opportunity ID, decision to make, artifact versions consumed, market decision, strongest evidence for and against, contradictions, assumptions, unknowns, constraints, output paths and versions, and the one next action with owner and completion condition.

When `icstack` is available, run exactly one handoff check against the selected current
receiver and then run `icstack validate`:

```bash
icstack handoff check --from unleash-market --to <one-current-receiver> --artifact .icstack/artifacts/market.md --headings "## Research envelope,## Market-knowledge decision,## Questions and closure,## Claims,## Contradictory evidence,## Next action,## Handoff"
icstack validate
```

Fix failures in owned artifacts and report unrelated failures without editing another
specialist's files. Do not store the market-knowledge status as a strategic CLI
decision and do not call `icstack decision add`. When a supported six-way implication
is the current bottleneck, make `$unleash-decision` the one receiver and give it the
evidence and market artifact; do not send that implication to another recipient in
parallel.

## Artifact

Own the logical artifacts `research/market.md` and `research/sources.yaml`. In the current flat CLI layout, write them as `.icstack/artifacts/market.md` and `.icstack/artifacts/market-sources.yaml`. Append inspected market-source claims and decision-relevant assumptions only through the canonical CLI to `.icstack/evidence.jsonl` and `.icstack/assumptions.jsonl`. Cite but do not overwrite artifacts or decisions owned by other specialists.

## Rejection and failure rules

Reject a claim or mark it unusable when any of these apply:

- only a search snippet, AI summary, unattributed chart, or repeated citation was inspected;
- the source lacks a discoverable publisher, date, scope, denominator, method, or direct link needed to interpret it;
- the population, geography, role, unit, definition, or time period does not match and the transfer is not labeled `ANALOGY`;
- current authoritative evidence is unavailable and a stale value is being presented as current;
- a paywall, login, robots restriction, broken page, or tool failure prevents inspection;
- incompatible figures are averaged, cherry-picked, or converted into false precision;
- market growth, trend interest, competitor funding, signups, or survey intent is offered as proof of demand;
- desk research is offered as customer validation or as proof that no alternative exists;
- an upstream decision would need to be silently changed to make the conclusion work.

Use `UNVERIFIED` instead of a plausible-looking answer whenever current evidence cannot be inspected. Use `NEEDS_CONTEXT` instead of inventing a segment. Use `MARKET_CONTEXT_MIXED` instead of hiding credible conflict. Use `MARKET_PREMISE_CONTRADICTED` instead of preserving a favored narrative.

## Stop condition

Stop when all material questions are answered, explicitly mixed, explicitly unknown, or blocked with a concrete collection method; the evidence is current enough for the named decision; current primary or authoritative sources have been opened and inspected where available; direct links and access dates are recorded; contradictory evidence is visible; the brief, source log, and canonical ledger append are complete; and one next action and handoff are named.

Also stop and fail closed as soon as live research is impossible or the research packet cannot be scoped without user judgment. If the CLI is unavailable, stop after persisting the owned artifacts, report the canonical ledger and handoff operations as blocked, and do not claim a completed workflow. Do not keep searching merely to make the conclusion sound certain.

## Return the execution report

End with:

```text
STATUS: done | done with concerns | blocked | needs context
DECISION: MARKET_CONTEXT_READY | MARKET_CONTEXT_MIXED | MARKET_PREMISE_CONTRADICTED | UNVERIFIED | NEEDS_CONTEXT
EVIDENCE: artifact paths and strongest supporting and conflicting claim/source IDs
RESEARCH: tools used, queries run, sources opened/inspected/rejected, access date, and failures
ARTIFACTS: created/updated paths, versions, and ledger IDs appended
NEXT ACTION: one action | one owner | one completion condition
HANDOFF: specialist | decision it owns | exact artifact bundle
```

Report what actually happened. Distinguish prepared, written, appended, and handed off states.
