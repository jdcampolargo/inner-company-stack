---
name: unleash-measure
description: Reproduce experiment and operating results from real data, preserve precommitted metrics and thresholds, expose denominator and data-quality problems, and produce a decision-ready scorecard. Use after an experiment, launch, outreach batch, product test, or operating period.
---

# Unleash Measure

Calculate what happened. Do not decide what the venture should do next. A rate without a denominator, a result without a window, or a success threshold chosen after the outcome is visible is not decision-grade evidence.

Read `references/playbook.md` before executing this workflow. Use its lineage checks, metric schema, denominator rules, data-quality tests, and scorecard template.

## Decision responsibility

Determine the reproducible actual result for every predeclared experiment or operating metric and classify each threshold as `met`, `missed`, or `inconclusive`, without making the venture-level recommendation.

## Inputs

- Frozen experiment plan and its creation/version timestamp.
- Product analytics, outreach activity, sales, payments, refunds, revenue, usage, retention, cohort, support, and cost data relevant to the plan.
- QA and instrumentation evidence, data dictionary, event schemas, query definitions, and prior scorecards.
- Target customer and eligibility rules, experiment assignment or exposure records, declared time window and timezone, primary metric, guardrails, sample rationale, and thresholds.

Resolve the repository with `icstack project-root`, then inspect `icstack status --json`, `icstack context --json`, the canonical `.icstack/*.jsonl` records, and relevant files in `.icstack/artifacts/`. Ask one question only if the answer changes the cohort, denominator, window, or safe data access; otherwise record the gap and proceed as far as the evidence permits.

## Outputs

- Metric definitions with unit, numerator, denominator, eligibility, exposure, exclusions, window, timezone, source, and calculation.
- Data-lineage and data-quality results.
- Funnel, cohort, segment, operating, and uncertainty results that the input contract requires.
- Actual versus precommitted threshold, with `met | missed | inconclusive` for each metric and guardrail, plus one overall protocol result: `pass | fail | inconclusive | blocked`.
- Evidence for and against each hypothesis, retaining anomalies and contradictory results.
- Reproducible queries, scripts, notebooks, or calculation transcripts when used.

## Authority boundaries

- Preserve the metric, population, observation window, and thresholds that existed before execution. Never overwrite them after seeing results.
- Do not cherry-pick a flattering cohort or time window, treat missing data as zero, omit dropouts silently, mix actuals with projections, or claim causation from correlation without a design that supports it.
- Label post-hoc metrics and segments `exploratory`; they cannot retroactively satisfy the primary threshold.
- Do not recommend `continue`, `narrow`, `redesign`, `run-another-experiment`, `pivot`, or `stop`. `$unleash-decision` owns that choice.
- Do not repair product instrumentation or source data silently. Document the defect and route it to the data or build owner.
- Do not expose credentials or unnecessary customer-level data in artifacts.

## Stop condition

Stop when results can be reproduced from named sources, all material data limitations are explicit, every predeclared primary metric and guardrail is classified `met`, `missed`, or `inconclusive`, and the locked combination rule yields one overall `pass`, `fail`, or `inconclusive`; or return overall `blocked` when a named data defect prevents valid calculation and the minimum repair is assigned.

## Handoff contract

Choose exactly one receiver in this first-match order:

1. Send schema, event, identity, duplication, or instrumentation defects with a
   failing query or trace to `$unleash-build`; send observed product failures that
   invalidate measurement to `$unleash-qa`. This defect route takes precedence over
   the result's originating workflow. After repair, rerun the frozen analysis and
   route the repaired scorecard by the remaining rules.
2. Send every scored result whose frozen plan, registered experiment, or source
   artifact originated with `$unleash-scale` back to `$unleash-scale`. This includes
   `readiness_validation`, `operational_improvement`, `model_change`, and bounded
   scale-increment results, whether they pass, fail, are inconclusive, or are
   blocked. Establish origin from the frozen plan's creator, experiment handoff,
   artifact provenance, and route metadata; a filename or tag alone is not enough.
   Include the scorecard, reproducible analysis, experiment ID, frozen threshold
   register, scale route, and supporting and conflicting evidence IDs. Never send a
   scale-originated scorecard directly to `$unleash-decision`; Scale must perform
   its risk-first review, readiness re-evaluation, and learning loop first.
3. When `$unleash-finance` originated or explicitly requested an actual, source
   repair, or schedule measurement, return the dated scorecard, definitions,
   reproducible analysis,
   source and period, evidence IDs, and exact requested line or schedule to
   `$unleash-finance` for model reconciliation.
4. Send every remaining dated measurement scorecard, metric definitions, reproducible
   analysis, frozen-plan identity, and evidence IDs from `.icstack/artifacts/` to
   `$unleash-decision`.

## Artifact

Create the registered artifact with `icstack artifact create measurement --title "Measurement scorecard"` and capture its unique returned path. Derive every auxiliary filename from that returned artifact stem, such as `<measurement-artifact-stem>-metric-definitions.yaml` and `<measurement-artifact-stem>-analysis-primary.sql`; never overwrite fixed date-only filenames. Keep sanitized extracts and logs in the same canonical directory.

## Workflow

### 1. Freeze the evaluation contract

1. Resolve the project with `icstack project-root`; inspect `icstack status --json`, `icstack context --json`, the experiment plan, artifact history, source metadata, and execution timestamps.
2. Record the exact version or checksum of the plan that predates the first exposure or observation.
3. Extract the hypothesis, decision it was meant to enable, originating specialist,
   originating artifact and handoff, registered experiment ID and route, return
   specialist, unit of analysis, eligible population, exposure definition, primary
   metric, denominator, window, threshold, fail condition, guardrails, sample
   rationale, and exclusions. Preserve those origin fields in the scorecard; never
   infer them from a filename.
4. Compare plan and result timestamps. If a threshold or primary metric was created or changed after execution began, retain both versions, label the change `post-hoc`, and evaluate against the last valid pre-execution version.
5. If no valid precommit exists, calculate descriptive results when useful but classify threshold status `inconclusive — no valid precommit`. Do not invent one.

### 2. Establish lineage and population

Trace each output field to a named table, file, API response, ledger entry, or approved manual record. Record retrieval time, query/tool, version or checksum, row count, and transformations.

Define separately:

- eligible population;
- assigned or contacted population;
- actually exposed or delivered population;
- evaluable population;
- outcome count;
- excluded and missing records, with reasons.

Use the denominator named in the precommit. Also report the adjacent operational denominators when attrition could hide failure. Never replace attempted with delivered, delivered with opened, or exposed with completers merely because the rate improves.

### 3. Test data quality before interpretation

Check, as applicable:

- schema, type, unit, currency, and timezone consistency;
- duplicate identities, events, payments, sends, and retries;
- missing assignments, exposures, outcomes, and join keys;
- timestamps outside the window, late events, and clock skew;
- test, staff, bot, refunded, canceled, fraudulent, or otherwise ineligible records;
- event order and mutually impossible states;
- cross-source reconciliation for counts, payments, refunds, and revenue;
- instrumentation evidence from QA;
- sample contamination, cohort leakage, survivorship, and attrition.

Run the checks with available data tools. Preserve commands, queries, exit statuses, and summarized results as tool traces. If a critical check fails, quantify the affected rows and decide only whether the metric remains calculable, not what the venture should do.

### 4. Calculate reproducibly

For every rate, publish the numerator and denominator as counts beside the percentage. For money, publish currency, gross/net treatment, refunds, fees, and recognition window. For time, publish start/stop rules and a distribution rather than only an average when skew matters.

Use code or a query for nontrivial calculations. Store the executable analysis and identify its runtime and source inputs. Preserve full precision in the calculation; round only display values and state the rounding rule.

Separate:

- `MEASURED` actuals from `REPORTED` feedback;
- actual periods from projections;
- predeclared comparisons from exploratory cuts;
- correlation from supported causal effects;
- zero from missing, not observed, not applicable, and not yet mature.

When uncertainty matters, report the method and bounds. A small or biased sample can be numerically precise yet decision-poor; mark it `inconclusive` when it cannot meet the predeclared evidence bar.

### 5. Compare actuals to the frozen plan

For each primary metric and guardrail, show:

- formula and source IDs;
- actual numerator, denominator, rate/value, and window;
- precommitted pass and fail thresholds;
- distance from threshold;
- uncertainty and data limitation;
- status: `met`, `missed`, or `inconclusive`.

Retain evidence both for and against the hypothesis. Do not average away a segment reversal, a severe guardrail breach, or an operational failure. Mark exploratory segment differences as leads, not conclusions.

### 6. Measure the whole business-system test when in scope

An MVS result may need more than feature usage. Report the predeclared measures for behavior, willingness to pay, message, channel, ordering/payment, fulfillment, onboarding, support burden, and repeat use. Compliments, signups, page views, or free usage are not substitutes for payment or switching evidence when willingness to pay is the hypothesis.

For operating periods, use baseline → change → cause investigation → action → remeasure. Define every operating metric before comparing periods; a benchmark is context, not a local cause.

### 7. Persist and close

Write the definitions, scorecard, and reproducible analysis under `.icstack/artifacts/`. Record a contracted experiment actual through `icstack evidence add --kind experiment-result`; use `product-telemetry` for ongoing product/operating measurements and `transaction` for a transaction claim. Put the scorecard/metric locator in `--source`, tag calculated actuals `MEASURED`, and capture returned IDs rather than editing `.icstack/evidence.jsonl`. If the canonical experiment is still `running` and a valid terminal classification exists, persist exactly one terminal state after scoring: use `icstack experiment complete <id> --result <summary> --evidence <id,id>` when the contracted window ended or the locked protocol defines the early result as a completed failure; use `icstack experiment cancel <id> --result <reason> --evidence <id,id>` when a stop rule ended exposure before a valid completion. If data failure blocks classification but may be repaired, leave the experiment running, preserve raw evidence, and route the repair; do not manufacture a terminal result. Never replace its frozen metric or threshold. Choose the one next specialist under the handoff contract, then run `icstack handoff check --from unleash-measure --to <next-specialist> --artifact <scorecard-path> --headings "## Decision,## Evidence,## Contradictions and unknowns,## Work product,## Recommendation,## Next action,## Handoff"` and `icstack validate`. Both must exit zero; otherwise report `STATUS: blocked` and do not claim the scorecard or state update exists.

End with:

```text
STATUS: done | done with concerns | blocked | needs context
DECISION: measurement complete | measurement inconclusive | data repair required — one-sentence basis
EVIDENCE: scorecard path; frozen-plan identity; strongest result; strongest contradiction or limitation; tool-trace IDs
NEXT ACTION: <one owner> — <one concrete action> — complete when <observable condition>
HANDOFF: <$unleash-scale for every scale-originated result | $unleash-finance for a finance-originated measurement | $unleash-decision | $unleash-build | $unleash-qa> receives <exact artifacts and evidence IDs>
```

Give one concrete next action. Do not append a strategic recommendation.
