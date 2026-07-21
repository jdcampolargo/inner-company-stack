# Unleash Measure playbook

Use this playbook to produce an auditable measurement packet. The output should let a different analyst reproduce the number and let the contracted receiving specialist reason without reopening raw customer data.

## Evidence and lineage contract

Use the shared labels precisely:

- `OBSERVED`: directly watched behavior with context and date.
- `MEASURED`: instrumented or calculated behavior with method and denominator.
- `REPORTED`: what a participant said.
- `SOURCED`: a claim supported by a named external source.
- `INFERRED`: a conclusion with visible reasoning.
- `ASSUMED`: an unverified premise.
- `UNKNOWN`: material information not obtained.

Measurement adds evidence; it does not rewrite an older assumption into an observation. Append a new entry that cites the superseded claim.

For each source, record:

```yaml
source_id: src-analytics-001
kind: database | file | api | ledger | manual-record
location: "privacy-safe table, path, or artifact ID"
version_or_checksum: "..."
retrieved_at: 2026-01-01T12:00:00Z
tool_or_query: .icstack/artifacts/2026-01-08-measurement-analysis-primary.sql
rows_read: 0
window_start: 2026-01-01T00:00:00Z
window_end: 2026-01-08T00:00:00Z
timezone: UTC
limitations: []
```

Do not publish secrets, raw tokens, full customer exports, or unnecessary personal data.

## Precommit integrity check

Build a chronology before calculating:

| Event | Required identity |
|---|---|
| Plan written | timestamp, artifact version/checksum |
| First assignment/contact/exposure | timestamp and source |
| Metric or threshold revision | timestamp, author, reason |
| Window close | timestamp and maturity rule |
| Analysis run | timestamp, code/query version |

The valid evaluation contract is the last approved version before first execution. Preserve later changes as a separate exploratory contract. If timestamps or versions cannot establish order, mark precommit integrity `unknown` and do not claim the original threshold was predeclared.

## Metric definition schema

Use one record per metric in `.icstack/artifacts/<measurement-artifact-stem>-metric-definitions.yaml`, where the stem comes from the unique path returned by `icstack artifact create measurement`:

```yaml
- metric_id: activation_rate
  purpose: "Test whether eligible exposed target users reach the core outcome"
  role: primary | secondary | guardrail | operational | exploratory
  evidence_label: MEASURED
  unit_of_analysis: unique_user
  eligible_population: "Users matching screen S-01 before assignment"
  exposure: "Successful delivery of treatment and one opportunity to act"
  numerator: "Eligible exposed unique users completing core outcome within 7 days"
  denominator: "All eligible exposed unique users"
  exclusions:
    - "Predeclared test and staff accounts"
  source_ids: [src-analytics-001]
  formula: "numerator / denominator"
  window: "7 days from first exposure"
  timezone: UTC
  maturity_rule: "Only exposures at least 7 days old"
  pass_threshold: ">= 0.35"
  fail_threshold: "< 0.20"
  uncertainty_method: "Wilson 95% interval"
  precommit_version: "sha256:..."
```

If the plan defines only a pass threshold, do not invent a fail boundary. A result below pass is `missed` unless the plan reserves an inconclusive band or data quality prevents classification.

## Denominator discipline

Funnel stages are different populations. Show counts and rates for each transition:

```text
eligible -> assigned/contacted -> delivered/exposed -> acted -> achieved outcome -> paid -> retained
```

Examples of invalid substitutions:

- replies divided by delivered when the precommit said replies divided by attempted;
- purchases divided by landing-page visitors while excluding qualified people who received a broken link;
- retention among active survivors while omitting eligible churned accounts;
- support success among resolved tickets while excluding abandoned tickets;
- conversion among survey completers while ignoring nonrespondents.

When delivery failure is operationally important, report both intention-to-treat and exposed-population views if the design supports them. Label the primary view exactly as precommitted.

## Missing, zero, and maturity states

Keep these distinct:

| State | Meaning |
|---|---|
| `0` | Observed and counted; no events/outcomes occurred |
| `missing` | Expected value absent or unjoinable |
| `not-observed` | No instrument or observation existed |
| `not-mature` | Outcome window has not elapsed |
| `not-applicable` | Metric legitimately does not apply |
| `excluded` | Record removed by a predeclared rule |

Publish the count in each state. Do not coerce them all to zero.

## Data-quality suite

Run and preserve checks appropriate to the sources:

```text
schema/types     required fields, enums, units, currencies
uniqueness       identity, assignment, transaction, event id
completeness     assignments, exposures, outcomes, join keys
validity         impossible values, timestamps, state order
reconciliation   analytics vs ledger/payments/CRM counts
eligibility      test/staff/bot/refund/fraud/cancel rules
window           timezone, late arrivals, maturity, clock skew
contamination    cross-cohort exposure, repeat identity, leakage
instrumentation  event fires once at the promised user outcome
privacy          exported fields minimized and redacted
```

Record query/tool, rows examined, failures, and affected percentage. A check that was not run is `not-run`, not `pass`.

## Calculation trace

```yaml
trace_id: measure-trace-001
timestamp: 2026-01-08T12:00:00Z
tool: sql | python | spreadsheet | shell | analytics-api
input_source_ids: [src-analytics-001]
analysis_path: .icstack/artifacts/2026-01-08-measurement-analysis-primary.sql
runtime_or_version: "..."
command_or_query_summary: "Deduplicate eligible exposures and join mature outcomes"
exit_code: 0
rows_in: 120
rows_out: 1
result_checksum: "..."
result: success | failure | blocked
limitations: []
```

For spreadsheet calculations, record workbook, sheet, range, formula, and source version. For small manual calculations, show the full arithmetic and have a calculation tool verify it.

## Rate and value presentation

Never write only `conversion was 40%`. Write:

```text
8 / 20 eligible exposed users purchased within 7 days = 40.0%
Frozen pass threshold: >= 35%; status: met
Window: 2026-01-01 through 2026-01-08 UTC
Uncertainty: method and interval
Exclusions: 2 staff fixtures, predeclared
Missing/not mature: 1 / 23 otherwise eligible records
```

For revenue or margin, state:

- currency and tax treatment;
- gross versus net revenue;
- discounts, refunds, chargebacks, variable costs, and fees;
- cash received versus accrued/reported revenue;
- time window and customer/unit denominator.

For time, report sample count and percentiles or distribution when the average hides skew. For satisfaction, preserve question wording, scale, response denominator, and nonresponse.

## Threshold classification

Use:

- `met`: that metric's valid actual result satisfies its frozen pass rule.
- `missed`: valid actual result fails the frozen rule after the maturity/window requirement is met.
- `inconclusive`: classification is prevented by a predeclared indifference band, insufficient matured sample under the plan, failed data-quality gate, missing precommit, contaminated execution, or uncertainty rule specified by the plan.

Do not use `inconclusive` merely because the outcome is disappointing. A primary metric can be `met` while a blocking guardrail is `missed`; show both truthfully, then mark the overall frozen protocol result according to its precommitted guardrail rule. Never call the experiment successful by hiding the guardrail.

## Segment and cohort analysis

Honor predeclared segments first. For each, show eligibility, numerator, denominator, sample, window, and uncertainty. Mark all unplanned cuts `exploratory`. Avoid selecting the best of many cuts without disclosing how many were tried.

A segment reversal is important contradictory evidence. Do not average a strong target segment and a failing broad segment into a reassuring middle value. The decision skill will determine whether the evidence calls for narrowing.

## Causal-claim gate

Use causal language only when assignment, counterfactual design, execution integrity, and analysis support it. Otherwise use direct descriptions such as “purchasers exposed to A had a higher observed rate than purchasers exposed to B.” Name selection, seasonality, novelty, regression-to-mean, and instrumentation changes when plausible.

## MVS business-system scorecard

When the experiment tests an MVS, include the contracted dimensions:

| Dimension | Possible actual evidence |
|---|---|
| Core behavior | Target user completes the promised job |
| Willingness to pay | Payment, deposit, signed commitment, renewal, or switching cost |
| Message | Qualified target understands the need and promised difference |
| Channel | Reach, delivery, response, and acquisition cost using explicit denominators |
| Ordering/payment | Completion, failures, refunds, and time to cash |
| Delivery/onboarding | Time to value, completion, failure, and support demand |
| Support | Incidents or time per customer and resolution outcomes |
| Repeat value | Reuse, retention, renewal, expansion, or referral within the planned window |

Free praise is `REPORTED`, not purchase evidence. A working feature is not a tested delivery system.

## Operating metrics

Define rather than assume each formula. Common examples include:

- gross margin: `(net sales - variable costs) / net sales`;
- operating margin: `(net sales - variable costs - fixed costs) / net sales`;
- customer acquisition cost: included acquisition spend / newly acquired customers in the matching period;
- return rate: returned units / eligible shipped units;
- burn rate: cash consumed per declared period;
- runway: usable cash / comparable average cash consumption;
- sales productivity, receivables delay, inventory turnover, support load, and satisfaction by segment.

Definitions vary by business. State inclusions, period alignment, unit, and source. Treat a changed metric as a new version. Metric improvement is not automatically business improvement; preserve guardrails such as quality, refunds, retention, staff load, and safety.

## Scorecard template

```markdown
# Measurement scorecard

## Decision
- Measurement verdict: complete | inconclusive | data repair required
- Overall frozen protocol result: pass | fail | inconclusive | blocked

## Evidence

### Evaluation contract
- Hypothesis and decision enabled:
- Originating specialist, artifact, and handoff ID:
- Registered experiment ID, route, and return specialist:
- Frozen plan identity and chronology:
- Unit, eligibility, exposure, window, timezone:
- Precommit integrity: valid | unknown | invalid-post-hoc

### Source lineage and tool traces
| Source/trace | Version | Rows/window | Transformation | Result/limitation |
|---|---|---|---|---|

### Data-quality checks
| Check | Method | Affected records | Result | Consequence |
|---|---|---:|---|---|

### Frozen-threshold results
| Metric | Numerator | Denominator | Actual | Pass/fail rule | Status | Uncertainty |
|---|---:|---:|---:|---|---|---|

### Funnel, cohorts, and segments
Show every stage count, denominator, planned segment, and exploratory label.

### Evidence for and against the hypothesis
Use evidence IDs and preserve contradictions, anomalies, support load, and guardrails.

## Contradictions and unknowns
List missing, not-mature, contaminated, excluded, and unobserved data separately.

## Work product
- Unique measurement artifact and auxiliary paths:
- Reproducible query, script, notebook, or calculation trace:
- Metric-definition version:
- Terminal experiment update and command trace, when valid:

## Recommendation
State only `measurement complete`, `measurement inconclusive`, or `data repair required` with the measured basis. Do not give a strategic six-way recommendation.

## Next action
Name one owner, one concrete action, and one observable completion condition.

## Handoff
Name exactly one recipient selected by the first-match gates, plus exact artifact and evidence IDs.
```

## Handoff gates

Choose one receiver by first match:

1. When a critical schema, instrumentation, identity, duplication, or observed-product defect prevents valid calculation, hand the failing query, affected sources, and repair acceptance condition to `$unleash-build` or `$unleash-qa`. After repair, rerun the same frozen analysis before any other handoff.
2. When the frozen plan, registered experiment, or source artifact originated with `$unleash-scale`, return every scored result to `$unleash-scale`, including `readiness_validation`, `operational_improvement`, `model_change`, and bounded-increment results. Include origin provenance, route, experiment ID, frozen thresholds, scorecard, analysis, and supporting and conflicting evidence. Never shortcut a scale-originated result to `$unleash-decision`.
3. When `$unleash-finance` originated or explicitly requested the measurement, return the requested actual or schedule, period and source definitions, scorecard, analysis, and evidence IDs to `$unleash-finance`.
4. Hand every remaining scorecard to `$unleash-decision` only when it identifies the frozen plan and classifies each primary metric and guardrail.

If more than one rule appears to apply, the earlier rule wins and the artifact names exactly one receiver. In particular, a scale-originated result that contains financial metrics still returns to `$unleash-scale`; Scale may route a later reconciliation to Finance after its risk-first review.

## Canonical persistence

Use only the repository-local `.icstack/` tree. Save the scorecard, metric definitions, queries, scripts, and sanitized logs as flat, dated files under `.icstack/artifacts/`.

1. Resolve current state with `icstack project-root`, `icstack status --json`, `icstack context --json`, and `icstack artifact list`.
2. Create the measurement artifact, capture its unique returned path, and write every linked purpose-named file from that artifact stem. Record the parent artifact, originating specialist and handoff, registered experiment ID and route, return specialist, generation time, input versions or checksums, and generating specialist; never reuse a date-only or fixed shared filename.
3. Add a contracted experiment actual with `icstack evidence add --kind experiment-result --claim <actual-with-denominator-and-window> --source <scorecard-metric-locator> --strength <strength> --tags measurement,MEASURED,<experiment-id>`. Use `product-telemetry` or `transaction` for those distinct evidence types.
4. After scoring, persist exactly one valid terminal state: use `icstack experiment complete <id> --result <summary> --evidence <id,id>` when the frozen window or valid early-failure rule completes, or `icstack experiment cancel <id> --result <reason> --evidence <id,id>` when a stop rule ended exposure before valid completion. Leave a repairable data-blocked experiment running rather than inventing a terminal result.
5. Select `<next-specialist>` with the handoff gates above, then run `icstack handoff check --from unleash-measure --to <next-specialist> --artifact <scorecard-path> --headings "## Decision,## Evidence,## Contradictions and unknowns,## Work product,## Recommendation,## Next action,## Handoff"`.
6. Run `icstack validate`.
7. Preserve command outputs and exit statuses. Never edit `.icstack/*.jsonl` directly or claim a write succeeded without its trace.
