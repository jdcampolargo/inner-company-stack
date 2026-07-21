# Scale Readiness and Leverage Playbook

Use this playbook to decide whether a live business system is ready for one bounded scale move. Scale means economic leverage with customer value intact. It does not mean getting larger for its own sake.

## Contents

1. State, evidence, and CLI discipline
2. Threshold register
3. Six readiness gates
4. Operational versus model scaling
5. Process, bottleneck, and capacity analysis
6. Leverage options and strategic boundaries
7. Economics and capital model
8. Risk and guardrail register
9. Scaling experiment contract
10. Decision rules
11. Artifact templates
12. Handoff and rejection examples
13. Acceptance checks

## 1. State, evidence, and CLI discipline

Treat `.icstack/` as per-repository state. Do not create a venture-slug hierarchy.

Canonical state is:

```text
.icstack/
  project.json
  evidence.jsonl
  assumptions.jsonl
  experiments.jsonl
  decisions.jsonl
  handoffs.jsonl
  artifacts/
```

When `icstack` is available:

1. Run `icstack context` and `icstack status` before diagnosing readiness.
2. Run `icstack artifact list` to discover existing artifacts rather than assuming paths exist. The list does not imply review or approval.
3. Use `icstack evidence add` for new evidence.
4. Use `icstack assumption add` or `icstack assumption update` for assumptions. Before an update, inspect the current record and copy its full evidence-ID list. Omit `--evidence` when no link changes. When adding a link, pass every existing ID plus the new ID because the option replaces the list. Never remove a prior link in a Scale update; add a correction record instead. Do not disguise an assumption as evidence.
5. Hand candidate protocols to `$unleash-experiment`; Experiment precommits and registers the plan. The named executor calls `icstack experiment start <id>` at first real exposure and runs the locked protocol. `$unleash-measure` scores the raw result and alone persists `complete` or `cancel` as the protocol requires. Scale calls none of those lifecycle commands.
6. Send every raw scale result to `$unleash-measure`, and require every resulting scorecard to return to `$unleash-scale`. Scale performs current risk triage first, re-evaluates all six gates, captures the feedback loop, and obtains one changed-premise update when required before handing a decision-ready package to `$unleash-decision`. If an exact unchanged, not-yet-executed next increment already has a current unconsumed Decision record, cite its ID and route toward execution instead of requesting the same authorization again. Authorization for the increment that produced the scorecard never rolls forward automatically.
7. Create the owned artifact with `icstack artifact create scale --title "Scale readiness and plan"`; capture the timestamped path returned by the command. Keep auxiliary files directly under `.icstack/artifacts/`, derive every auxiliary name from the returned artifact stem, and record the parent artifact, generation time, input paths, versions or checksums, and generating specialist in each file or a sibling lineage file. Never overwrite a prior run or use a fixed shared auxiliary filename.
8. Apply the semantic acceptance checks in section 13, then use `icstack handoff check` for route, path-containment, existence, and heading validation. An accepted CLI handoff is not proof that the scale analysis is sound.
9. Run `icstack validate` after writing state. It validates the project and JSONL records, not the formulas or Markdown/YAML/CSV contents; separately reproduce calculations, inspect required fields, and record those check commands in the artifact.

Do not invent unsupported subcommands. `scale` is a supported stage; use `icstack stage set scale` only when the project has legitimately entered Step 10 work. A stage change records where work is occurring and does not prove readiness. Record the evidence, experiment, decision, artifacts, and handoff separately.

If the CLI is unavailable, inspect state read-only and write only a new Markdown artifact through the host filesystem. Do not hand-edit JSONL state: evidence, decisions, and handoffs append, while assumption and experiment lifecycle commands atomically replace their current record. Report that state mutation and CLI validation were unavailable.

Use these analytical labels in prose and map them to supported `icstack evidence add --kind` values. Put the label in a tag such as `classification:measured` when the kind alone is insufficient:

| Label | Use |
|---|---|
| `OBSERVED` | Directly watched behavior with date, actor, and context |
| `MEASURED` | Instrumented or calculated behavior with method and denominator |
| `REPORTED` | A customer, operator, partner, or founder statement |
| `SOURCED` | A named artifact or external source with access date |
| `ARTIFACT` | Existence or contents of a durable work product; not automatic proof of its conclusion |
| `INFERRED` | A conclusion whose reasoning cites evidence IDs |
| `ASSUMED` | An unverified belief needed to proceed |
| `UNKNOWN` | Material information not obtained |

Evidence records are immutable in 0.1.0. To correct or refine one, add a new record, cite the earlier evidence ID in the claim or source, tag it `corrects:<evidence-id>`, and explain the correction in the scale artifact. The CLI does not implement a formal `supersedes` field. Keep conflicting evidence beside support.

## 2. Threshold register

Define thresholds before the evidence window. A threshold created after viewing results can govern only a future window.

Do not invent universal conversion, retention, margin, utilization, sample-size, or payback cutoffs. Choose thresholds from the business model, obligations, customer promise, capital constraints, comparable actuals, and the decision being made. Some mathematical and safety failures remain hard stops: negative contribution without an evidenced subsidy, breached law or safety limit, or inability to meet obligations.

Use this record for every material threshold:

```yaml
threshold_id: THR-<AREA>-NNN
gate: customer_acceptance | unit_economics | delivery_reliability | cash_and_runway | critical_risk | advantage_preservation | scale_experiment
mandatory: true
metric_name: ""
metric_definition: ""
scale_unit: ""
segment: ""
source_system: ""
numerator: ""
denominator: ""
unit: ""
baseline_window: ""
decision_window: ""
baseline_value: null
success:
  operator: gte | gt | lte | lt | between | equals
  value: null
  upper_value: null
  lower_inclusive: true
  upper_inclusive: true
  equality_tolerance: null
failure:
  operator: gte | gt | lte | lt | between | equals
  value: null
  upper_value: null
  lower_inclusive: true
  upper_inclusive: true
  equality_tolerance: null
inconclusive_condition: ""
guardrail: false
predeclared_at: ""
predeclared_by: ""
predeclared_before_window: false
rationale: ""
evidence_ids: []
result:
  value: null
  evidence_ids: []
  status: not_run | pass | fail | inconclusive | blocked
```

Validate the register:

- Require a stable definition and denominator.
- Require the relevant segment and time window.
- Require separate success, failure, and inconclusive regions.
- Define `between` with ordered lower and upper bounds plus explicit inclusivity. Define `equals` with a unit-appropriate nonnegative tolerance; exact equality uses zero.
- Prove success and failure regions do not overlap. Define the inconclusive condition as the remaining valid measurement region, so every valid value has exactly one result.
- Require provenance for both the threshold and result.
- Reject a result window that overlaps threshold design unless the experiment explicitly used a calibration phase and a separate decision phase.
- Record missing or corrupt data as `blocked`, not zero.
- Map `not_run` to `blocked` whenever the threshold is mandatory for the current verdict.

## 3. Six readiness gates

Pass all six mandatory gates before testing operational or model scaling: repeatable customer acceptance, credible unit economics, delivery reliability, cash and runway, critical risk, and advantage preservation. Mark each gate separately. A high score in one cannot compensate for a failure in another.

### 3.1 Repeatable customer acceptance

Select the acceptance behavior that matches the model:

| Model | Strong acceptance behavior | Common false proxy |
|---|---|---|
| Transactional | Paid purchase plus repeat purchase, repeatable new-customer purchase, or meaningful switching | Traffic, cart creation, or one launch spike |
| Subscription | Paid activation plus retained use, renewal, expansion, or low voluntary churn through the declared window | Trial signup or auto-renewal without meaningful use |
| Enterprise | Paid pilot that reaches real use, deployment, renewal, expansion, or signed costly commitment | Executive compliment, LOI without consequence, or unpaid demo |
| Service | Repeated paid delivery with customer outcome, reorder, expansion, or credible referral behavior | One heroic engagement or founder-subsidized delivery |
| Marketplace | Recurrent successful transactions for both necessary sides, acceptable liquidity, and repeat behavior | Registrations on one side or gross listing count |
| Usage-funded or sponsored | Repeated valuable use plus an evidenced paying-side mechanism | Engagement with no viable payer |

Require a predeclared repeatability unit: independent cohorts, periods, purchase occasions, deployments, or another model-appropriate recurrence. One success does not establish repeatability. One long-lived enterprise account may show repeated operational acceptance inside that account, but market breadth remains an explicit assumption.

Minimum audit fields:

```yaml
customer_segment: ""
acceptance_behavior: ""
repeatability_unit: ""
cohort_or_periods: []
asked_or_eligible_denominator: 0
accepted_or_retained_numerator: 0
result_rate: null
price_or_commitment: ""
switching_or_adoption_cost: ""
contradictory_evidence_ids: []
threshold_id: ""
result_evidence_ids: []
```

Derive `result_rate = accepted_or_retained_numerator / asked_or_eligible_denominator`; never enter it independently. Require `0 <= numerator <= denominator`. When the denominator is zero, set `result_rate: null` and the gate to `blocked`. For multiple cohorts, preserve each numerator and denominator and compute the pooled rate from pooled counts; do not average percentages unless the threshold explicitly defines a weighted method.

Fail when behavior is free, hypothetical, founder-selected after the result, materially discounted without a documented reason, or not repeated under realistic use. Treat compliments, waitlists, market reports, investor interest, social sharing, and founder excitement as context only.

### 3.2 Credible unit economics

Define the unit so revenue and cost describe the same delivered customer value. Calculate from actuals:

```text
net_sales_per_unit = gross_price
                     - discounts
                     - channel_deductions
                     - commissions
                     - expected_refunds_and_returns

contribution_per_unit = net_sales_per_unit - variable_cost_per_unit

contribution_margin = contribution_per_unit / net_sales_per_unit

gross_margin = (net_sales_per_unit - direct_cogs_per_unit) / net_sales_per_unit

operating_profit = units * contribution_per_unit - fixed_costs
```

Use `gross_margin` only when direct COGS is separately defined. Use `contribution_margin` for the broader unit-caused cost set. Include fulfillment, direct labor, support, payment cost, installation, returns, warranties, moderation, partner payments, and usage infrastructure when caused by the unit. Do not hide founder labor or free pilot labor; record its replacement cost or explain why it will not recur.

Pass only when:

- actual contribution meets the predeclared floor, normally above zero;
- a negative-contribution side has a separate, evidenced payer or subsidy with a bounded cost and conversion mechanism;
- forecast-versus-actual history is available for material revenue and cost assumptions;
- acquisition economics are credible before acquisition spend is increased;
- cash conversion, working capital, burn, and runway can survive the downside case;
- reachable downside demand can cover the proposed fixed-cost step;
- refunds, returns, churn, support, and quality costs do not negate the apparent margin.

Fail closed when the unit changes between revenue and cost, volume is used to hide loss per unit, support cost is unknown, or a future margin assumption is presented as current economics.

### 3.3 Delivery reliability

Map and measure the whole path:

```text
discover -> qualify -> buy -> pay -> provision -> deliver -> use successfully
         -> support/recover -> renew/reorder -> collect cash
```

Choose reliability metrics that expose customer value and operating burden:

- successful outcomes per period;
- end-to-end cycle time and waiting time;
- on-time or service-level completion;
- first-pass yield;
- defect, incident, rework, refund, and return rates;
- support minutes and escalations per unit;
- availability, latency, or throughput where relevant;
- safety, security, privacy, accessibility, and compliance events;
- customer satisfaction or recommendation by touchpoint and segment;
- operator overtime, error exposure, and workforce-health guardrails.

Pass only after repeated realistic deliveries meet predeclared thresholds and the failure/recovery paths have owners. Do not infer reliability from code review, a build, one QA run, one successful customer, or unsustainable founder intervention.

### 3.4 Cash and runway

Pass only when dated actual cash, obligations, working-capital exposure, and a downside
cash schedule show that the bounded test and its rollback can be funded without
crossing the locked minimum-cash or runway stop-loss. Projections alone cannot pass
this gate. An unreconciled finance model, missing material obligation, or cash horizon
shorter than the proposed exposure is `blocked`.

### 3.5 Critical risk

Pass only when no current legal, safety, security, privacy, accessibility, compliance,
workforce, or other material exposure is unresolved. A bounded, waivable risk may be
`accepted_for_pilot` only with authorized acceptance, scope, expiry, and evidence.
Missing authority, expired acceptance, or a nonwaivable exposure fails or blocks the
gate; growth never compensates for it.

### 3.6 Advantage preservation

Pass only when the increment preserves the resource or capability behind the current
customer-valued advantage, including knowledge, data, relationships, quality control,
continuity, and recovery. Outsourcing, licensing, franchising, or platform dependence
without enforceable preservation and exit evidence fails or blocks this gate.

### 3.7 Readiness summary

Use:

```yaml
readiness:
  customer_acceptance: pass | fail | inconclusive | blocked
  unit_economics: pass | fail | inconclusive | blocked
  delivery_reliability: pass | fail | inconclusive | blocked
  cash_and_runway: pass | fail | inconclusive | blocked
  critical_risk: pass | fail | inconclusive | blocked
  advantage_preservation: pass | fail | inconclusive | blocked
verdict: NOT_READY_TO_SCALE | READY_FOR_BOUNDED_OPERATIONAL_EXPERIMENT | READY_FOR_BOUNDED_MODEL_EXPERIMENT | READY_FOR_NEXT_BOUNDED_INCREMENT
exact_prerequisite: ""
prerequisite_threshold_id: ""
prerequisite_owner: ""
prerequisite_completion_condition: ""
```

The six readiness gates shown above are mandatory before any bounded scale experiment. A `scale_experiment` threshold becomes mandatory only for `READY_FOR_NEXT_BOUNDED_INCREMENT`. Any mandatory `not_run`, `fail`, `inconclusive`, or `blocked` result produces `NOT_READY_TO_SCALE`. Name the earliest decisive prerequisite rather than emitting a long generic improvement list.

## 4. Operational versus model scaling

Rate execution quality and structural model scalability independently.

| | Structurally constrained model | Structurally scalable model |
|---|---|---|
| Weak or unstable execution | Redesign the end-to-end process; do not scale | Remediate delivery reliability or run a readiness-validation test with route `readiness_validation`; do not call it a scale experiment |
| Competent, reliable execution | Test a different model that removes the structural constraint | Run one bounded scale increment and remeasure |

### Operational improvement

Use when the same customer, need, value promise, primary delivery mechanism, paying logic, and economic engine remain in place. Typical moves reduce delay, error, cost, or capacity loss inside the current model.

Examples:

- remove duplicate approval;
- standardize an intake and reduce rework;
- automate a proven calculation;
- add self-service for a step customers already complete successfully;
- delegate within an explicit decision threshold;
- outsource a nonstrategic commodity step with service and exit controls.

### Model change

Use when the intervention changes the cost curve, capital ownership, role allocation, payment architecture, coordination mechanism, or delivery mechanism enough to escape the measured constraint.

Examples:

- eliminate invoicing by changing the payment model;
- move from bespoke staffed delivery to proven self-service;
- license a verified capability rather than operate each local instance;
- distribute local capital through franchising after profitability, brand pull, teachability, and local-unit readiness;
- replace a central coordination role with trustworthy shared information and rules.

Self-service or automation can belong to either route. Classify a local tool that makes the same step faster as operational. Classify elimination of the staffed step and a material change in marginal cost or role structure as a model change.

Before accepting a model change, list which opportunity premises change:

```yaml
customer_changed: false
need_changed: false
solution_mechanism_changed: false
advantage_changed: false
channel_changed: false
revenue_model_changed: false
risk_boundary_changed: false
earliest_step_to_revalidate: null
```

If a customer, need, solution, or advantage changes materially, do not reuse prior validation as proof. Route to the earliest changed owner.

## 5. Process, bottleneck, and capacity analysis

### Process-map schema

Create `.icstack/artifacts/<scale-artifact-stem>-process-map.csv` with:

```text
step_id,path_id,trigger,actor,inputs,outputs,predecessors,successors,work_time,wait_time,capacity_unit,capacity_period,downstream_final_output_factor,scheduled_capacity,availability,first_pass_yield,final_good_capacity_from_step,safe_capacity_in_scale_units,actual_throughput_native,actual_acceptable_throughput_in_scale_units,backlog,theoretical_utilization,safe_capacity_utilization,fixed_cost,variable_cost_per_unit,error_or_rework_rate,customer_value,system_of_record,bottleneck_evidence,candidate_action,strategic_resource,owner,handoff_acceptance
```

Include serial, parallel, branch, loop, and failure paths. Map information and cash as well as physical work.

### Capacity calculations

Declare one final scale unit and period. For each step, state its native capacity unit and a `downstream_final_output_factor`: final acceptable scale units produced by one good output at this step after all remaining downstream conversion and yield losses. Require `0 <= availability <= 1`, `0 <= first_pass_yield <= 1`, and nonnegative capacities and throughputs. Normalize actual acceptable throughput independently before comparing steps:

```text
final_good_capacity_from_step
  = scheduled_capacity_step
    * availability_step
    * first_pass_yield_step
    * downstream_final_output_factor_step

theoretical_utilization_step
  = actual_acceptable_throughput_in_scale_units_step
    / final_good_capacity_from_step

safe_capacity_utilization_step
  = actual_acceptable_throughput_in_scale_units_step
    / safe_capacity_in_scale_units_step

serial_path_capacity
  = minimum final_good_capacity_from_step among required serial steps

headroom_step
  = safe_capacity_in_scale_units_step
    - actual_acceptable_throughput_in_scale_units_step
```

Document how every downstream factor was derived; for a simple serial path it is the product of all downstream yields and unit conversions, so yield loss compounds rather than disappearing. When either capacity denominator is zero, its utilization is undefined and the gate is `blocked`, not zero or infinite. Use safe-capacity utilization for bottleneck and queue decisions; theoretical utilization is diagnostic only. Adjust branch, batch, setup, skill-mix, and shared-resource systems explicitly; do not force the serial formula where it does not apply. Define safe capacity in the same scale unit and period, below theoretical capacity when variability, fatigue, incidents, or queue growth threatens guardrails. Near-100-percent utilization can create severe waiting time; maximum leanness is not the goal.

Keep process capacity separate from demand. `process_safe_capacity` is determined by the delivery system. `feasible_served_volume` is constrained by the smallest of:

- process safe capacity;
- reachable demand;
- support and recovery capacity;
- working-capital and cash capacity;
- partner or supply capacity;
- risk, compliance, and quality limits.

For every scenario, store each limit in the same scale unit and period. Represent each
limit as `{ status: measured | modeled | blocked | unbounded | not_applicable, value:
number | null, unit, period, evidence_ids, method, rationale }`. `measured` is a finite
actual bound reproduced from cited evidence; `modeled` is a finite prospective bound
whose assumptions and method are explicit; both values are nonnegative and may be
zero. `blocked` means a required bound is unknown or invalid and always uses
`value: null`. `unbounded` means evidence shows the limit does not bind within the
declared horizon, not that research was skipped. `not_applicable` requires a reason.
Exclude `unbounded` and `not_applicable` from the minimum. Any required `blocked`
limit makes `feasible_served_volume_status: blocked` and
`feasible_served_volume: null`; never coerce it to zero or infinity. At least one
applicable limit must be `measured` or `modeled`. A current-readiness claim requires
measured limits; scenario economics may use clearly labeled modeled limits. Derive:

```text
feasible_served_volume
  = min(value of every measured or modeled applicable scenario limit)
```

Derive `process_safe_capacity` from the complete valid route through the mapped delivery system. For serial paths, use the minimum normalized safe capacity; for parallel, branch, batch, shared-resource, or rework systems, document and reproduce the appropriate network calculation. Use `feasible_served_volume`, not unconstrained demand, as the units input to scenario economics.

### Bottleneck test

A measured bottleneck usually shows at least two of these:

- sustained queue or backlog before the step;
- idle or starved downstream resources after the step;
- high safe-capacity utilization;
- recurring customer delay or failure attributable to the step;
- throughput improvement when the constraint is temporarily relieved;
- no material end-to-end improvement when a different step is improved.

Classify the constraint:

```text
demand | conversion | delivery | quality | support | cash_or_working_capital
people | technology | partner | regulation | model_structure
```

Do not call the most complained-about, expensive, or busy step the bottleneck without causal evidence. If the constraint shifts during the pilot, record the new bottleneck rather than expanding the original intervention automatically.

## 6. Leverage options and strategic boundaries

Evaluate the measured constraint in this order:

1. `eliminate`: Does this step or handoff need to exist?
2. `simplify`: Can inputs, rules, variants, or approvals be reduced?
3. `standardize`: Can proven judgment become a teachable rule or interface?
4. `automate`: Can a stable repetitive operation be performed reliably by a system?
5. `self_service`: Can the customer complete it accurately and willingly with less total effort?
6. `delegate`: Can authority move to the person closest to the information with limits?
7. `outsource`: Is the step nonstrategic and controllable through service, security, continuity, and exit terms?
8. `reengineer_or_change_model`: Should roles, information, payment, capital, or delivery be redesigned end to end?

Record each option:

```yaml
option_id: SCALE-OPT-NNN
constraint: ""
route: readiness_validation | operational_improvement | model_change
action: eliminate | simplify | standardize | automate | self_service | delegate | outsource | reengineer | license | franchise | other
causal_mechanism: ""
affected_steps: []
capacity_effect: ""
customer_effect: ""
economic_effect: ""
strategic_resources_affected: []
dependencies: []
reversibility: ""
evidence_for: []
evidence_against: []
rejection_condition: ""
decision: candidate | reject | test
```

For every strategic resource, choose `retain_internal`, `temporary_learning_bridge`, `protected_partner`, or `non_strategic_outsource`. A partner or vendor case must cover data/IP, knowledge transfer, service levels, security, continuity, substitution, incentives, auditability, termination, and recovery.

## 7. Economics and capital model

Create `.icstack/artifacts/<scale-artifact-stem>-investment-model.yaml`. Keep capacity investment separate from market-expansion spending so one cannot hide the other's failure.

Required calculations:

```text
baseline_total_contribution
  = baseline_units * baseline_contribution_per_unit

proposed_total_contribution
  = scenario.feasible_served_volume * proposed_contribution_per_unit

incremental_total_contribution
  = proposed_total_contribution - baseline_total_contribution

incremental_savings_per_unit
  = baseline_variable_cost_per_unit - proposed_variable_cost_per_unit

relevant_recurring_cost_step
  = incremental_fixed_cost + market_expansion_fixed_cost

additional_units_to_cover_cost_step_when_contribution_is_unchanged
  = relevant_recurring_cost_step / proposed_contribution_per_unit

proposed_total_units_to_match_baseline_operating_contribution
  = (baseline_total_contribution + relevant_recurring_cost_step)
    / proposed_contribution_per_unit

affected_existing_units_to_cover_cost_step_from_unit_improvement
  = relevant_recurring_cost_step
    / (proposed_contribution_per_unit - baseline_contribution_per_unit)

incremental_operating_profit_at_proposed_volume
  = scenario.feasible_served_volume * proposed_contribution_per_unit
    - baseline_units * baseline_contribution_per_unit
    - incremental_fixed_cost
    - market_expansion_fixed_cost

operating_cash_flow_for_period
  = net_profit
    + sum(noncash_adjustments)
    - increase_in_operating_working_capital

cash_leverage
  = cumulative_incremental_operating_cash_flow_over_declared_horizon
    / incremental_capital_invested

profit_leverage
  = change_in_operating_profit / change_in_net_revenue
```

Choose the break-even formula that matches the intervention and name its unit interpretation. The additional-units formula applies to a capacity step with unchanged contribution. The proposed-total-units formula is the general operating comparison when baseline and proposed unit contribution differ. The affected-existing-units formula applies only when every counted existing unit receives the stated contribution improvement. Round required units up to the next deliverable whole unit.

Upfront capital is not a recurring operating break-even numerator. Model it through a dated cash schedule and payback, unless a documented accounting treatment deliberately amortizes it into the relevant recurring cost step. Reject any scenario with nonpositive proposed contribution unless a separately evidenced subsidy applies. Do not divide by zero or by a denominator whose sign makes the named leverage interpretation invalid; store the value as `null`, explain why, and decide from the underlying cash and profit changes.

Model:

```yaml
proposal: ""
currency: ""
period: ""
scale_unit: ""
starting_cash:
  as_of: ""
  amount: 0
baseline:
  units: 0
  net_sales_per_unit: 0
  direct_cogs_per_unit: 0
  variable_cost_per_unit: 0
  contribution_per_unit: 0
  fixed_cost: 0
  operating_profit: 0
  safe_capacity: 0
  cash_periods:
    - period_start: ""
      period_end: ""
      operating_cash_flow: 0
      evidence_ids: []
proposal_costs:
  upfront_capital: 0
  incremental_capital_invested: 0
  incremental_fixed_cost: 0
  market_expansion_fixed_cost: 0
  rollback_cost: 0
  working_capital_peak: 0
proposed:
  direct_cogs_per_unit: 0
  variable_cost_per_unit: 0
  contribution_per_unit: 0
  safe_capacity: 0
scenarios:
  - name: base | downside | severe_downside | upside
    limits:
      reachable_demand: { status: measured, value: 0, unit: "", period: "", evidence_ids: [], method: "", rationale: "" }
      process_safe_capacity: { status: measured, value: 0, unit: "", period: "", evidence_ids: [], method: "", rationale: "" }
      support_and_recovery_capacity: { status: blocked, value: null, unit: "", period: "", evidence_ids: [], method: "", rationale: "" }
      cash_and_working_capital_capacity: { status: blocked, value: null, unit: "", period: "", evidence_ids: [], method: "", rationale: "" }
      partner_or_supply_capacity: { status: not_applicable, value: null, unit: "", period: "", evidence_ids: [], method: "", rationale: "" }
      risk_quality_compliance_capacity: { status: blocked, value: null, unit: "", period: "", evidence_ids: [], method: "", rationale: "" }
    feasible_served_volume_status: measured | modeled | blocked
    feasible_served_volume: null
    feasible_served_volume_evidence_ids: []
    net_revenue: 0
    proposed_operating_profit: 0
    incremental_operating_profit: 0
    cash_periods:
      - period_start: ""
        period_end: ""
        net_profit: 0
        noncash_adjustments: []  # each item: name, amount, evidence_ids
        increase_in_operating_working_capital: 0
        proposed_operating_cash_flow: 0
        proposed_operating_cash_flow_source: derived | external
        proposed_operating_cash_flow_evidence_ids: []
        baseline_operating_cash_flow: 0
        baseline_operating_cash_flow_source: derived | external
        baseline_operating_cash_flow_evidence_ids: []
        incremental_operating_cash_flow: 0
        cumulative_incremental_operating_cash_flow: 0
        project_investment_cash_flows: []  # initial outlay is negative; each item: name, amount, evidence_ids
        financing_cash_flows: []  # debt/equity proceeds and repayments; excluded from project payback
        cumulative_unlevered_project_cash_flow: 0
        ending_cash: 0
    ending_cash: 0
    monthly_net_burn: 0
    runway_months: null
break_even:
  type: additional_units | proposed_total_units | affected_existing_units | none
  formula: ""
  included_costs: []
  horizon: ""
  unit_interpretation: ""
  rounding_rule: round_up_to_deliverable_unit
  value: null
payback:
  value: null
  unit: periods
  rule: first_period_cumulative_unlevered_project_cash_flow_is_nonnegative
leverage_metric:
  name: cash_leverage | profit_leverage | other
  numerator_name: ""
  numerator_value: null
  numerator_unit: ""
  denominator_name: ""
  denominator_value: null
  denominator_unit: ""
  horizon: ""
  value: null
  value_unit: ""
  status: valid | undefined
leverage_threshold_id: ""
quality_and_risk_threshold_ids: []
assumptions: []
decision: pilot | invest_next_increment | narrow | redesign | defer | reject
```

Recompute `feasible_served_volume` from the scenario limits and set its status to
`measured` only when every binding applicable input is measured, `modeled` when at least
one binding applicable input is modeled, or `blocked` when any required limit is blocked.
Reconcile `net_revenue` as gross billed or booked revenue minus discounts, refunds,
returns, credits, taxes collected for others, and channel deductions, with evidence
IDs for every material component. Derive `proposed_operating_profit` from feasible
volume and reconciled net revenue, and store `incremental_operating_profit` versus the
aligned baseline. Align every scenario period to a baseline cash period, then derive
incremental and cumulative operating cash flow. Either calculate each
operating-cash-flow value from stored components with source `derived`, or mark it
`external` and supply evidence IDs; never make an unsupported derived claim. Calculate
ending cash cumulatively from starting cash, project investment, operating, and
financing cash flows. Runway is `null` and not applicable when monthly net burn is zero
or negative; otherwise define it from available cash divided by the same-period burn.
Calculate project payback from unlevered project cash flow beginning with the negative
initial outlay; financing proceeds can change ending cash but can never satisfy project
payback. Payback is `null` when the project never crosses zero in the horizon. Every
leverage ratio must store its numerator, denominator, units, and horizon;
flow-versus-stock comparisons without a horizon are invalid.

Require current evidence for reachable demand. A total market estimate is not a reachable-volume forecast. If demand expansion is needed to make automation economical, test acquisition and conversion before the irreversible capacity investment or stage both behind separate gates.

## 8. Risk and guardrail register

Every scale option carries a risk budget. Use:

```yaml
risk_id: RISK-SCALE-NNN
category: customer_value | quality | safety | security | privacy | accessibility | compliance | workforce | cash | dependency | advantage | reputation | other
event: ""
scope: ""
severity: critical | high | medium | low
likelihood_or_exposure: ""
evidence_classification: OBSERVED | MEASURED | REPORTED | SOURCED | ARTIFACT | INFERRED | ASSUMED | UNKNOWN
evidence_ids: []
exposure_created_by_scale: ""
guardrail_threshold_id: ""
monitoring_method: ""
mitigation: ""
owner: ""
stop_loss: ""
rollback_action: ""
residual_risk: ""
acceptance_authority: ""
accepted_scope: ""
acceptance_expires_at: null
breached_at: null
breach_evidence_ids: []
rollback_status: not_required | pending | succeeded | failed
rollback_evidence_ids: []
residual_risk_disposition: ""
status: open | accepted_for_pilot | mitigated | blocking | acceptance_expired | breached | rollback_pending | rollback_complete | rollback_failed
```

At minimum review:

- customer outcome, satisfaction, churn, and support burden;
- defects, rework, availability, and recovery;
- safety, security, privacy, accessibility, and current compliance;
- overtime, role degradation, worker classification, and workforce health;
- cash, working capital, supplier exposure, debt obligations, and runway;
- loss of internal knowledge or customer-valued advantage;
- sole-source vendors, platform access, partner incentives, and exit ability;
- truthful marketing and the consequences of broader reach.

Use tools to research current authoritative requirements. Mark unresolved critical risk `blocking`. A growth opportunity does not override it.
`accepted_for_pilot` requires a named authority, bounded accepted scope, expiry, and evidence that the authority may accept that risk. A critical risk remains `blocking` when any of those fields is missing or when law, safety, or affected-party rights are not waivable by that actor.
An expired acceptance becomes `acceptance_expired` and blocks further exposure. A stop-loss breach records time and raw evidence, and the named executor immediately stops exposure and performs only the locked rollback. Send the raw breach and rollback result to `$unleash-measure`; Measure scores the frozen protocol and alone persists `completed` or `cancelled`. The scorecard then returns to `$unleash-scale`. Risk moves through `breached` and `rollback_pending`, and closes only as `rollback_complete` or `rollback_failed` with rollback evidence and a residual-risk disposition. Do not mark the workflow complete merely because rollback was attempted.

## 9. Scaling experiment contract

Put the candidate contract in the scale artifact under `### Bounded experiment or increment`. Hand that artifact to `$unleash-experiment`, which creates its registered experiment artifact, owns protocol precommitment and `icstack experiment add`, and returns the canonical `xp_<12hex>` ID. The named executor calls `icstack experiment start <id>` exactly when the first real exposure begins and then runs the locked protocol. `$unleash-measure` scores the raw result and alone persists `completed` or `cancelled` as the protocol requires. Scale does not create a second unregistered candidate file or call lifecycle commands.

Required contract:

```yaml
experiment_id: null  # `$unleash-experiment` replaces this with xp_<12hex> after registration
originating_specialist: unleash-scale
originating_scale_artifact: ""
originating_handoff_id: ""
return_specialist: unleash-scale
decision_enabled: ""
measured_bottleneck: ""
route: readiness_validation | operational_improvement | model_change
hypothesis: ""
bounded_change: ""
scale_unit: ""
segment_or_cohort: ""
baseline_window: ""
observation_window: ""
baseline_metric_ids: []
success_threshold_ids: []
failure_threshold_ids: []
guardrail_threshold_ids: []
demand_assumption:
  value: ""
  evidence_ids: []
capacity_assumption:
  value: ""
  evidence_ids: []
budget_cap: 0
maximum_irreversible_exposure: ""
cash_or_runway_stop_loss: ""
rollback_trigger: ""
rollback_procedure: ""
instrumentation: []
raw_evidence_paths: []
owner: ""
review_date: ""
overall_result: not_run | pass | fail | inconclusive | blocked
overall_result_evidence_ids: []
branches:
  continue: ""
  narrow: ""
  redesign: ""
  run_another_experiment: ""
  pivot: ""
  stop: ""
```

Prefer a faithful reversible test: limited cohort, rented or reserved capacity, manual shadow process, temporary system, capped spend, one geography, or staged contract. Do not call a test reversible when it creates durable customer obligations, employee commitments, debt, data migration, or platform dependency without a recovery plan.

Classify the result with this fail-closed precedence against the frozen register:

1. A crossed stop-loss or any declared mandatory guardrail breach is `fail`; a critical breach also triggers immediate rollback.
2. Missing critical telemetry is `blocked`, never a pass.
3. A satisfied failure predicate is `fail`.
4. A mandatory success predicate that is false is `fail` only when the frozen register defines a binary gate; otherwise use its disjoint failure or inconclusive region.
5. Any mandatory threshold whose value is valid but falls in its inconclusive region is `inconclusive`.
6. Only when every mandatory success threshold passes, every failure predicate is false, and every guardrail holds is the result `pass`.

Preserve partial and negative results. Every raw or unscored result goes to
`$unleash-measure` and cannot authorize `CONTINUE`. Every scorecard produced from a
scale-originated plan returns from Measure to `$unleash-scale`, regardless of route or
outcome. Scale performs current risk triage first, re-evaluates all six readiness
gates, captures the complete feedback register, and resolves one changed premise when
needed before any Decision handoff. A `readiness_validation` pass may advance only to
`READY_FOR_BOUNDED_OPERATIONAL_EXPERIMENT` or
`READY_FOR_BOUNDED_MODEL_EXPERIMENT`; it cannot directly support `CONTINUE` or
`READY_FOR_NEXT_BOUNDED_INCREMENT`.

## 10. Decision rules

Keep scale readiness and the proposed venture recommendation distinct. The rows below guide the scale specialist's proposal; `$unleash-decision` owns the final recorded outcome:

| Recommendation | Use when | Required next move |
|---|---|---|
| `CONTINUE` | Readiness passed; a non-`readiness_validation` scale experiment has overall result `pass`; every mandatory threshold passed; every guardrail held | Propose one bounded increment to `$unleash-decision`; execute only after a decision record and named authority authorize its scope |
| `NARROW` | Evidence and economics concentrate in a smaller segment, channel, geography, use case, or capacity band | Reduce scope and recheck fit, advantage, economics, and delivery |
| `REDESIGN` | Need and acceptance remain supported, but process, delivery, interface, revenue mechanism, or scale architecture failed | Change the failing mechanism and run a discriminating test |
| `RUN_ANOTHER_EXPERIMENT` | One readiness proof needs a `readiness_validation` test, or readiness passes but no valid scale test exists yet, or a result is genuinely inconclusive | Hand a candidate brief to `$unleash-experiment`; if repeating, name the validity change |
| `PIVOT` | A central premise fails and a materially different evidence-backed alternative exists | Send to `$unleash-decision`; revalidate from the earliest changed premise |
| `STOP` | Demand cannot support the increment, leverage is negative, guardrails fail, risk is unacceptable, or the venture has a structural failure | Reject the scale investment; send venture-level implications to `$unleash-decision` |

Specific rules:

- Growth with declining cash leverage, profit leverage, reliability, or customer success is not `CONTINUE`.
- `CONTINUE` is a scale specialist proposal, not execution authority. It never authorizes the full projected rollout and requires an explicit `$unleash-decision` record plus a named execution authority even for one bounded increment.
- When that current Decision record already authorizes the exact unchanged,
  not-yet-executed next increment, the authorization is unconsumed, and all guardrails
  still hold, cite the decision ID and route toward execution. Never send the same
  scope back to Decision for duplicate authorization or execute it twice. Authorization
  for the increment that generated the current scorecard is consumed and cannot
  authorize a subsequent increment; any broader or changed increment requires a new
  decision.
- `RUN_ANOTHER_EXPERIMENT` must state whether this is the first scale test; if not, what validity problem changes and what result selects a branch.
- After an inconclusive test, another experiment requires a material discriminatory change in population, instrument, duration, intervention, or validity control. Without one, propose `NARROW`, `REDESIGN`, or a scoped `STOP` instead of repeating the same ambiguity.
- `PIVOT` cannot borrow evidence across a changed customer or need without revalidation.
- `STOP` may mean stop this investment, stop this scale route, or recommend stopping the venture. State the scope precisely.

## 11. Artifact templates

### Main artifact

Run:

```bash
icstack artifact create scale --title "Scale readiness and plan"
```

Use the timestamped path returned by the command. The installed `templates/artifacts/scale.md` is authoritative. Retain its frontmatter and all seven top-level headings: `## Decision`, `## Evidence`, `## Contradictions and unknowns`, `## Work product`, `## Recommendation`, `## Next action`, and `## Handoff`. Derive every auxiliary path from this unique stem. Record `parent_scale_artifact`, `generated_at`, `generated_by`, and every input path plus version or checksum in the auxiliary file or `<scale-artifact-stem>-lineage.yaml`; a fixed or date-only shared filename is invalid.

Within `## Work product`, retain the template's nine implementation-ready
subsections: readiness gates, customer acceptance, unit economics and cash, delivery
reliability, process and bottleneck, route and option decision, investment and risk,
bounded experiment or increment, and post-result feedback loop. When the earliest
readiness gate fails, complete only decision-relevant subsections and state why later
analysis was not performed; do not fabricate missing economics, capacity, experiment,
or feedback work. Before any result is scored, mark the feedback state `NOT_RUN`.

`## Recommendation` records a proposal, `RESULT_PENDING_MEASUREMENT`, or `BLOCKED_NO_RECOMMENDATION`. Only `$unleash-decision` records a canonical six-way decision. `## Handoff` names exactly one receiver.

### Scorecard

Write `.icstack/artifacts/<scale-artifact-stem>-scorecard.yaml`:

```yaml
as_of: ""
parent_scale_artifact: ""
originating_measurement_artifact: null
registered_experiment_id: null
generated_at: ""
generated_by: unleash-scale
input_versions: []
scale_unit: ""
segment: ""
period: ""
actuals_only_through: ""
readiness: {}
thresholds: []
baseline:
  customer_acceptance: {}
  unit_economics: {}
  delivery_reliability: {}
  capacity: {}
  cash_and_runway: {}
scenarios: []
bottleneck: {}
route: readiness_validation | operational_improvement | model_change | none
overall_experiment_result: not_run | pass | fail | inconclusive | blocked
overall_experiment_result_evidence_ids: []
proposed_recommendation: CONTINUE | NARROW | REDESIGN | RUN_ANOTHER_EXPERIMENT | PIVOT | STOP | null
recommendation_state: proposed | result_pending_measurement | blocked_no_recommendation
exact_prerequisite: {}
post_increment_feedback:  # compatibility key; required after every scored scale result
  state: NOT_RUN | CAPTURED
  customer: {}
  actual_vs_plan_finance: {}
  delivery_process_quality_support_capacity: {}
  network_density_liquidity_concentration_safety: {}
  founder_engagement_and_perseverance: {}
  stars_changed: []
  resource_gaps_changed: []
  market_and_technology_drift: []
  earliest_changed_premise: null
  premise_owner: null
  update_completion_condition: null
evidence_for: []
evidence_against: []
```

Require `proposed_recommendation` to be non-null exactly when `recommendation_state` is `proposed`; require it to be null for pending or blocked states. `overall_experiment_result: not_run` cannot support `CONTINUE`. A `readiness_validation` pass triggers readiness re-evaluation and cannot select `CONTINUE` directly.

Require `post_increment_feedback.state: CAPTURED` after every scale-originated result
is scored, including a readiness validation. Record untouched dimensions as
`not_applicable` with a reason and evidence. Resolve current risk before the rest of
the loop. Then require either one earliest changed premise with one owner, update
completion condition, and returned update, or explicit evidence that no material
premise changed. Only then hand to `$unleash-decision`, unless a current decision ID
already authorizes the exact unchanged, not-yet-executed next increment and is
unconsumed, in which case route toward the appropriate execution owner. Never reuse
the consumed authorization for the scored increment. Do not populate feedback with
forecasts.

Keep all derived values reproducible from cited data. If a spreadsheet or code performs calculations, link it and record the check command and result.

## 12. Handoff and rejection examples

### Not ready because raw results are unscored

```text
STATUS: NEEDS_CONTEXT
DECISION: NOT_READY_TO_SCALE; RESULT_PENDING_MEASUREMENT; readiness_validation
EVIDENCE: <returned-scale-artifact-path>; ev_102a4b6c8d0e supports paid use; ev_118a4b6c8d0e conflicts on repeat delivery
PREREQUISITE:
  requirement: Score the frozen readiness thresholds from the raw cohort result.
  threshold: THR-RET-02, THR-CONTRIB-01, THR-DEL-03, THR-CASH-01, THR-RISK-01, THR-ADV-01
  evidence_needed: Reproducible values, denominators, windows, calculations, and source paths for all six mandatory gates.
  owner: measurement lead
  completion_condition: Every mandatory threshold is pass, fail, inconclusive, or blocked with linked evidence.
NEXT ACTION:
  owner: measurement lead
  action: Score acceptance, economics, delivery, cash/runway, critical risk, and advantage preservation for cohort C-004 against the six frozen gate thresholds.
  completion_condition: Each mandatory gate has a reproducible value, denominator or declared unit, window, and pass/fail/inconclusive/blocked status.
HANDOFF:
  specialist: $unleash-measure
  paths: <returned-scale-artifact-path>; raw cohort and cost paths listed in that artifact; output <returned-measurement-artifact-path>
  open_assumptions: as_044a4b6c8d0e
  evidence_ids: ev_102a4b6c8d0e, ev_118a4b6c8d0e
  decision_required: Determine actual results against the frozen readiness thresholds without strategic interpretation.
  completion_condition: The scorecard marks every mandatory gate threshold and links reproducible analysis.
```

### Initial readiness review: not ready because a gate failed

```text
STATUS: DONE_WITH_CONCERNS
DECISION: NOT_READY_TO_SCALE; PROPOSED_REDESIGN; none
EVIDENCE: <returned-scale-artifact-path>; ev_220a4b6c8d0e shows positive contribution; ev_231a4b6c8d0e shows delivery reliability below THR-DEL-03
PREREQUISITE:
  requirement: Restore repeatable delivery reliability before any scale move.
  threshold: THR-DEL-03
  evidence_needed: A new realistic delivery window scored against the frozen reliability threshold.
  owner: delivery owner
  completion_condition: THR-DEL-03 passes without founder heroics or a critical guardrail breach.
NEXT ACTION:
  owner: evidence review board
  action: Decide whether the failed delivery gate warrants redesign, narrowing, another experiment, pivot, or stop.
  completion_condition: One recommendation is recorded with a reversal condition and executable next action.
HANDOFF:
  specialist: $unleash-decision
  paths: <returned-scale-artifact-path>; .icstack/artifacts/<scale-artifact-stem>-scorecard.yaml
  open_assumptions: as_061a4b6c8d0e
  evidence_ids: ev_220a4b6c8d0e, ev_231a4b6c8d0e
  decision_required: Issue exactly one venture recommendation from the failed scale gate.
  completion_condition: A decision record cites the failed threshold, strongest contradiction, and next owner.
```

### Completed scale experiment

```text
STATUS: DONE_WITH_CONCERNS
DECISION: NOT_READY_TO_SCALE; RESULT_PENDING_MEASUREMENT; operational_improvement
EVIDENCE: <registered-experiment-artifact-path-for-xp_014a4b6c8d0e>; ev_310a4b6c8d0e through ev_318a4b6c8d0e
PREREQUISITE:
  requirement: Score the registered scale experiment against every frozen mandatory threshold.
  threshold: Threshold IDs recorded in xp_014a4b6c8d0e
  evidence_needed: Recomputed leverage and guardrails from the linked raw evidence.
  owner: measurement lead
  completion_condition: The scorecard gives one overall pass, fail, inconclusive, or blocked result.
NEXT ACTION:
  owner: measurement lead
  action: Recalculate leverage and every guardrail for xp_014a4b6c8d0e from its raw evidence.
  completion_condition: The experiment scorecard independently classifies all frozen thresholds.
HANDOFF:
  specialist: $unleash-measure
  paths: <registered-experiment-artifact-path-for-xp_014a4b6c8d0e>; linked raw evidence; output <returned-measurement-artifact-path-for-xp_014a4b6c8d0e>
  open_assumptions: none
  evidence_ids: ev_310a4b6c8d0e, ev_311a4b6c8d0e, ev_312a4b6c8d0e, ev_318a4b6c8d0e
  decision_required: Determine whether xp_014a4b6c8d0e met its leverage, customer, quality, cash, and risk thresholds.
  completion_condition: All thresholds are reproducible and marked pass, fail, inconclusive, or blocked, and the scorecard names `$unleash-scale` as its sole receiver.
```

### Scored scale result after risk-first feedback

```text
STATUS: DONE
DECISION: READY_FOR_BOUNDED_OPERATIONAL_EXPERIMENT; PROPOSED_CONTINUE; operational_improvement
EVIDENCE: <returned-scale-artifact-path>; <returned-measurement-artifact-path-for-xp_014a4b6c8d0e>; risk gate PASS; post-result feedback CAPTURED
PREREQUISITE:
  requirement: One final six-way decision for the next bounded increment.
  threshold: All six readiness gates and the registered experiment thresholds passed.
  evidence_needed: The linked scorecard, risk disposition, feedback register, and supporting and conflicting evidence.
  owner: decision owner
  completion_condition: One decision record authorizes, narrows, redesigns, retests, pivots, or stops with an exact next owner.
NEXT ACTION:
  owner: decision owner
  action: Decide the disposition of the scored bounded increment after reviewing the completed risk and feedback package.
  completion_condition: One decision ID cites the package and exact authorized scope or alternative.
HANDOFF:
  specialist: $unleash-decision
  paths: <returned-scale-artifact-path>; <returned-measurement-artifact-path-for-xp_014a4b6c8d0e>; <scale-artifact-stem>-scorecard.yaml
  open_assumptions: none
  evidence_ids: <supporting-and-conflicting-evidence-ids>
  decision_required: Select exactly one six-way outcome; do not authorize broad scaling.
  completion_condition: The decision record cites the scored result, current risk disposition, completed feedback register, and one bounded next action.
```

Reject an incoming or outgoing handoff when any of these holds:

- no exact scale unit, segment, or decision window;
- only forecasts or vanity metrics are supplied;
- evidence lacks type, source, method, date, or denominator;
- acceptance, economics, or delivery evidence is absent;
- thresholds were created after the result and presented as predeclared;
- actuals and projections are mixed;
- the process bottleneck is asserted but not measured;
- safe capacity, demand ceiling, or downside cash exposure is missing;
- the proposal silently outsources a strategic advantage;
- a model change skips revalidation of a changed premise;
- an external action lacks authority;
- the handoff names multiple next specialists or no completion condition.

## 13. Acceptance checks

Before closing, verify these behavioral fixtures:

1. **Launch spike:** One large launch month plus compliments returns `NOT_READY_TO_SCALE` until repetition is measured.
2. **Negative contribution:** Fast sales growth with negative contribution and no evidenced subsidy returns `STOP` for the scale investment.
3. **Unreliable delivery:** Positive demand and margin with missed service and quality thresholds returns `NOT_READY_TO_SCALE` and an exact delivery prerequisite.
4. **Post-hoc threshold:** A team that chooses a success line after seeing results receives a prospective experiment, not a pass.
5. **Broken-process automation:** A requested automation of a fragmented handoff triggers eliminate/reengineer analysis first.
6. **Operational versus model:** Faster execution of the same process is classified operational; removal of a scarce staffed step that changes marginal cost is classified model change.
7. **Volume gate:** An automation investment that profits only above reachable downside demand is deferred, narrowed, staged, or rejected.
8. **Strategic outsourcing:** Outsourcing the resource behind the customer-valued advantage is rejected without preservation and recovery evidence.
9. **Customer self-service:** Reduced internal labor with lower customer completion or higher support does not count as leverage.
10. **Guardrail breach:** A passing margin metric plus a safety, compliance, customer, or workforce stop-loss yields immediate stop and rollback.
11. **Bounded continuation:** A fully passing experiment can support a `CONTINUE` proposal; only a decision record plus a named execution authority can authorize one next increment, never broad scaling.
12. **Six outcomes:** The artifact can propose `CONTINUE`, `NARROW`, `REDESIGN`, `RUN_ANOTHER_EXPERIMENT`, `PIVOT`, or `STOP`, or state pending/blocked without inventing a proposal.
13. **Closure:** `STATUS`, `DECISION`, `EVIDENCE`, `PREREQUISITE`, `NEXT ACTION`, and exactly one `HANDOFF` are complete.
14. **Persistence:** Artifacts live under `.icstack/artifacts/`; evidence, assumptions, experiments, decisions, and handoffs preserve the canonical JSONL files; `icstack stage set scale` is used only for legitimate Step 10 work and never as evidence of readiness.
15. **Six gates:** Acceptance, economics, delivery, cash/runway, critical risk, and advantage preservation are each explicit and mandatory.
16. **Scale-result loop:** Every raw scale result goes to Measure, every scorecard returns to Scale, risk is handled first, and feedback is captured before Decision.
17. **Lifecycle:** Experiment precommits and registers, the named executor starts at first exposure, Measure completes or cancels after scoring, and Scale calls no lifecycle command.
18. **No authorization loop:** An exact unchanged, not-yet-executed next increment with an unconsumed current Decision ID routes toward execution instead of returning to Decision for the same approval; a consumed authorization never causes duplicate execution.
