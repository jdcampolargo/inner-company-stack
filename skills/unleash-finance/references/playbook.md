# Linked Operating Finance Playbook

Use this playbook to construct the finance artifact and its model companions. Keep
actuals immutable, cite canonical evidence and assumption IDs, and calculate at full
precision. Own model integrity only. Do not choose price, authorize capital, accept
risk, or call `icstack decision add`; hand the supported implication to exactly one
registered owner.

## Contents

1. [Model control record](#1-model-control-record)
2. [Linked statement controls](#2-linked-statement-controls)
3. [Authoritative runway algorithm](#3-authoritative-runway-algorithm)
4. [Reconciled variance bridge](#4-reconciled-variance-bridge)
5. [Acceptance checks](#5-acceptance-checks)
6. [Artifact work-product template](#6-artifact-work-product-template)

## 1. Model control record

Put this control record in the statements companion. Use `UNKNOWN` for missing values;
never substitute a plausible value.

```yaml
model_control:
  model_version: string
  entity_or_operating_boundary: string
  currency: ISO-4217
  accounting_basis_from_source: string
  actuals_cutoff: YYYY-MM-DD
  forecast_horizon_end: YYYY-MM-DD
  period_granularity: daily | weekly | monthly
  materiality_amount: 0
  balance_tolerance: 0
  cash_tie_tolerance: 0
  bridge_tolerance: 0
  display_rounding_rule: string
  source_ledger_ref: path
  formula_or_code_ref: path
```

For every material input retain its source or assumption ID, as-of date, unit, period,
scenario, and formula consumer. Report orphan assumptions that are unused, duplicated,
shadowed by hard-coded values, or consumed without a link.

## 2. Linked statement controls

Build aligned-period income statement, cash-flow statement, and balance sheet. Reconcile
net income and ending cash across them. Preserve classification disagreements as named
unreconciled items.

### 2.1 Equity and debt

```text
ending_retained_earnings
  = opening_retained_earnings
  + net_income
  - distributions
  + documented_retained_earnings_adjustments

ending_debt
  = opening_debt
  + borrowings
  + documented_non_cash_debt_changes
  - principal_repayments
```

Tie interest to the income statement and principal cash movements to financing cash.
Do not classify financing proceeds as revenue.

### 2.2 Property, plant, and equipment

Maintain a separate property, plant, and equipment schedule:

```text
ending_net_ppe
  = opening_net_ppe
  + capital_expenditures
  - depreciation
  - net_book_value_of_ppe_disposals
  + documented_ppe_adjustments
```

Tie `capital_expenditures` and disposal proceeds to investing cash. Tie `depreciation`
to the income statement and its noncash operating-cash adjustment. Record acquisition
date, cost basis, useful-life or policy source, accumulated depreciation, disposal
date, proceeds, net book value, and evidence IDs when material.

### 2.3 Intangible assets

Maintain a separate intangible-asset schedule:

```text
ending_net_intangibles
  = opening_net_intangibles
  + capitalized_intangible_costs
  - amortization
  - net_book_value_of_intangible_disposals_or_impairment
  + documented_intangible_adjustments
```

Tie eligible capitalized costs and cash proceeds to the applicable cash-flow line. Tie
`amortization` to the income statement and its noncash operating-cash adjustment.
Record the accounting-policy source, useful life, accumulated amortization, impairment
or disposal basis, and evidence IDs when material. Never subtract amortization from the
property, plant, and equipment schedule or depreciation from the intangible schedule.

### 2.4 Cash and working capital

```text
ending_cash
  = opening_cash
  + operating_cash_flow
  + investing_cash_flow
  + financing_cash_flow

assets = liabilities + equity
```

Tie cash to the authorized cash source at the same cutoff. Reconcile receivables,
inventory, payables, accrued obligations, deferred revenue, refunds, and other material
timing schedules to statement accounts. A zero that exists only to balance the model is
an unresolved item, not evidence.

## 3. Authoritative runway algorithm

Use a dated cash schedule as the authority. Treat a simple cash-over-burn ratio only as
a labeled diagnostic.

### 3.1 Define available cash and the floor

At the actuals cutoff and every modeled date calculate:

```text
usable_unrestricted_cash[t]
  = verified_bank_and_equivalent_cash[t]
  - restricted_cash[t]
  - inaccessible_or_held_cash[t]

cash_headroom[t]
  = usable_unrestricted_cash[t]
  - minimum_cash_floor[t]
```

Document each restriction, hold, release condition, permitted use, and source. Define
the minimum cash floor as a dated schedule with its basis, such as payroll, tax,
supplier, covenant, customer-delivery, or operating buffer. Do not assume the floor is
constant when obligations change.

### 3.2 Post dated cash events

List operating, investing, financing, restriction, and release events by expected cash
date. List each material one-time outflow separately with amount, date, scenario,
source or assumption ID, and owner. Do not bury one-time outflows in average burn.

```text
ending_bank_cash[t]
  = opening_bank_cash[t]
  + operating_inflows[t]
  - operating_outflows[t]
  + investing_inflows[t]
  - investing_outflows[t]
  + financing_inflows[t]
  - financing_outflows[t]

ending_usable_unrestricted_cash[t]
  = ending_bank_cash[t]
  - ending_restricted_cash[t]
  - ending_inaccessible_or_held_cash[t]
```

Do not count financing under evaluation in the pre-financing schedule. Use daily or
weekly resolution when within-period timing could change a breach; otherwise record
the coarser period as a limitation.

### 3.3 Find the first breach

Starting at the actuals cutoff, scan the dated schedule in order. Define the first
breach as the earliest date or period when either condition is true:

1. ending usable unrestricted cash is below the dated minimum cash floor; or
2. usable unrestricted cash cannot pay a due obligation that restricted cash cannot
   lawfully or contractually satisfy.

Set runway to zero when a breach exists at the actuals cutoff. Otherwise:

```text
runway_duration = first_breach_date_or_period - actuals_cutoff
```

Report the exact first breach, balance, floor, obligation, and scenario. When no breach
occurs, return:

```yaml
runway_status: beyond_modeled_horizon
runway_horizon_end: YYYY-MM-DD
```

Do not report `infinite`, extrapolate past the horizon, or substitute the shortcut for
the dated result.

### 3.4 Permit the stable-burn shortcut narrowly

Predeclare the historical or supported forecast window, net-burn definition, one-time
item treatment, and stability threshold. Require every included burn period to be
positive, no material seasonal or structural change, no unmodeled lumpy event, and the
chosen dispersion or trend test to pass. Use at least three comparable periods unless
the artifact names the shorter-history limitation.

Exclude dated one-time outflows from representative burn and subtract those due within
the shortcut horizon once from the numerator:

```text
simple_runway_periods
  = max(0,
      usable_unrestricted_cash_at_cutoff
      - minimum_cash_floor_at_cutoff
      - near_term_dated_one_time_outflows)
    / representative_positive_net_burn
```

Record `simple_runway_status: not_applicable` when burn is nonpositive, unstable,
seasonal, trending materially, or lumpy. Record the shortcut result, window, method,
and difference from the dated first-breach result when applicable. The dated result
always controls.

## 4. Reconciled variance bridge

Lock the forecast version before loading actuals. Use the sign convention
`total_variance = actual - forecast` for every material line and subtotal.

```text
actual - forecast
  = price
  + volume
  + mix
  + cost
  + timing
  + one_time
  + classification
  + interaction
  + unexplained_residual

bridge_difference
  = (actual - forecast)
  - (price + volume + mix + cost + timing + one_time
     + classification + interaction + unexplained_residual)

abs(bridge_difference) <= declared_bridge_tolerance
```

Declare one interaction convention before calculating:

- `sequential`: record a fixed substitution order and keep it unchanged; interactions
  are allocated through that order exactly once, with `interaction = 0` when fully
  allocated.
- `shapley`: allocate interactions across declared drivers using the documented Shapley
  calculation, with `interaction = 0` when fully allocated.
- `explicit_cross_term`: put each cross-term in `interaction` once and do not also
  include it in price, volume, or mix.

For every bridge row record forecast version, actual source, line or cohort, amount,
percentage when meaningful, component formulas, recurring status, evidence and
assumption IDs, owner, action, and next measurement period. Preserve unfavorable
variance. Do not change conventions between periods to make the explanation look
better.

`unexplained_residual` is not permission to force closure. If the bridge fails its
arithmetic tolerance or the absolute unexplained residual exceeds model materiality,
set the finance disposition to `MODEL_INCOMPLETE`. Name the source, classification, or
formula needed and hand it to one owner.

## 5. Acceptance checks

Record each result as `PASS`, `FAIL`, or `UNKNOWN` in the checks companion. A `FAIL` or
decision-changing `UNKNOWN` prevents `RECONCILED`.

1. All material statement lines resolve to a source or assumption ID.
2. Assets equal liabilities plus equity within balance tolerance.
3. Ending cash agrees among the cash-flow statement, balance sheet, and authorized cash
   source within cash-tie tolerance.
4. Retained earnings rolls from evidenced opening to ending balance.
5. Property, plant, and equipment rolls separately with depreciation and ties to the
   income statement and cash-flow statement.
6. Intangible assets roll separately with amortization and tie to the income statement
   and cash-flow statement.
7. Debt rolls from opening debt through borrowings, noncash changes, and principal
   repayments.
8. Receivable, inventory, payable, accrued-obligation, deferred-revenue, refund, unit,
   and channel schedules tie to statement totals when material.
9. Actual periods remain unchanged across scenarios.
10. Every modeled period has usable unrestricted cash and a dated minimum cash floor.
11. Every material one-time outflow is dated and appears once in the full schedule.
12. Runway reports the first dated breach, zero at an existing breach, or
    `beyond_modeled_horizon` with the horizon end.
13. The simple runway shortcut is either supported by a declared stable positive-burn
    test or marked `not_applicable`; it never overrides the dated schedule.
14. Every material variance bridge uses `actual - forecast`, a declared interaction
    convention, and closes within bridge tolerance.
15. No unexplained variance residual exceeds materiality.
16. Sensitivity and combined-downside results identify the first reversing boundary.
17. Orphan, duplicate, shadowed, and unlinked assumptions are reported.
18. Calculations retain full precision and apply the stated rounding rule only to
    display values.
19. The memo ends with one next action and exactly one registered receiver.

## 6. Artifact work-product template

Inside the registered memo's `## Work product`, include at minimum:

```markdown
### Model control

- Model, source-ledger, formula/code, statements, variance, and checks paths:
- Boundary, currency, source basis, actuals cutoff, horizon, and granularity:
- Materiality, balance tolerance, cash-tie tolerance, bridge tolerance, and display rule:

### Linked statements and rollforwards

- Income statement and net-sales reconciliation:
- Cash-flow statement and cash rollforward:
- Balance sheet and balance check:
- Retained-earnings rollforward:
- Property, plant, and equipment rollforward with separate depreciation tie:
- Intangible-asset rollforward with separate amortization tie:
- Debt rollforward:

### Unit, channel, and working-capital economics

- Unit definition and statement-total tie:
- Receivable, inventory, payable, accrued-obligation, deferred-revenue, refund,
  support, acquisition, and channel schedules:

### Scenarios, authoritative runway, and obligations

- Base, downside, severe-downside, and upside paths:
- Usable unrestricted cash definition and source tie:
- Dated minimum cash floor and basis:
- Dated one-time outflows:
- First breach and runway result, or `beyond_modeled_horizon` with horizon end:
- Stable-burn shortcut status, window, rule, result, and difference from dated result:
- Working-capital peak, break-even, financing, covenant, and hard obligations:
- One-driver and combined-downside sensitivity boundaries:
- Orphan, duplicate, shadowed, or unlinked assumption results:

### Forecast-versus-actual bridge

- Locked forecast version and actual source:
- `actual - forecast` sign convention:
- Interaction convention and substitution order or allocation method:
- Price, volume, mix, cost, timing, one-time, classification, interaction, and
  unexplained-residual components:
- Bridge-difference check against tolerance:
- Residual-materiality check and owner:

### Acceptance checks

- Checks 1-19 with `PASS`, `FAIL`, or `UNKNOWN`, evidence, and clearing owner:
```

After the model checks pass, run the structural handoff check and `icstack validate` as
specified in `SKILL.md`. A passed Markdown heading check cannot override a failed model
acceptance check. Route the result to exactly one receiver under the skill's handoff
contract.
