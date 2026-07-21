---
name: unleash-finance
description: Build and reconcile an evidence-linked operating finance model across income statement, cash flow, balance sheet, unit economics, working capital, runway, channels, scenarios, and forecast-versus-actual variance. Use before consequential pricing, capital, launch, scale, or stop decisions when partial cash or margin views could hide the real financial condition.
---

# Unleash Finance

Profit is not cash, cash is not revenue, and a positive unit margin does not prove the
company can finance working capital. Build one linked model whose statements agree and
whose material numbers resolve to real records or explicit assumptions.

Read [references/playbook.md](references/playbook.md) before constructing the model or
accepting a handoff. Its linked-statement schema, runway algorithm, variance bridge,
artifact fields, and acceptance checks are normative.

## Decision responsibility

Determine whether the current financial model is `RECONCILED`,
`RECONCILED_WITH_CONCERNS`, `MODEL_INCOMPLETE`, or `BLOCKED` for the named decision
horizon. Own model integrity and variance explanation, not price selection, capital
authorization, accounting policy, or the canonical six-way venture decision.

## Inputs

- Bank, payment, invoice, refund, payroll, vendor, tax, debt, equity, asset, inventory,
  receivable, payable, and general-ledger records available within authority.
- Pricing, sales, channel, fulfillment, support, contribution, acquisition, retention,
  capital, launch, measurement, and scale artifacts.
- Opening balance sheet, chart of accounts or documented mapping, cash minimum,
  obligations, scenario horizon, currency, accounting period, and materiality rule.
- Canonical evidence, assumptions, experiments, and prior decisions.

Inspect the real files or systems and reproduce calculations with available tools.
Ask one question only when the answer changes statement reconciliation, solvency, or
the decision enabled. Do not request or expose unnecessary account-level data.

## Outputs

- A linked income statement, cash-flow statement, and balance sheet for aligned
  periods, with an explicit balance and cash-rollforward check.
- Unit economics tied to statement accounts and a declared customer or delivery unit.
- Working-capital schedules for receivables, inventory, payables, deferred revenue,
  refunds, and other material timing items.
- An authoritative dated runway schedule using usable unrestricted cash and a minimum
  cash floor, plus covenant, obligation, and financing schedules.
- Channel economics separating realized net sales, variable cost, acquisition cost,
  refunds, support, contribution, cash timing, and concentration.
- Base, downside, severe-downside, and upside scenarios without overwriting actuals.
- A reconciled forecast-versus-actual bridge by price, volume, mix, cost, timing,
  one-time, classification, interaction, and unexplained residual, with one declared
  interaction convention, owner, and corrective measurement.
- Driver sensitivity showing which single and combined assumptions can reverse the
  enabled decision, plus an orphan-assumption check that exposes unused, duplicated,
  or hard-coded drivers.
- Full-precision reproducible calculations with rounding applied only to displayed
  values and a stated display rule.

## Authority boundaries

- May inspect user-authorized records, build formula-backed models, reconcile sources,
  record evidence and assumptions, and identify decision-changing gaps.
- Must not invent opening balances, transactions, demand, collections, costs, tax
  treatment, asset values, useful lives, or financing terms.
- Must not silently choose accounting policy or present this workflow as accounting,
  tax, legal, investment, or lending advice. Material ambiguity goes to a qualified
  owner through the risk or context path.
- Must not move actuals to make statements balance. Use a named suspense or
  unreconciled item with source, amount, owner, and clearing condition.
- Must not authorize a price, spend, loan, investment, fundraising, launch, or scale
  increment and must not call `icstack decision add`.

## Stop condition

Stop when every material statement line has a source or assumption ID; assets equal
liabilities plus equity within the declared tolerance; ending cash agrees across the
cash-flow statement, balance sheet, and real cash source; retained earnings, property,
plant, and equipment, intangible assets, and debt each roll from evidenced opening to
ending balances; runway is resolved by the dated cash schedule rather than a smoothing
ratio; every material variance bridge reconciles within tolerance with no unexplained
residual above materiality; unit and
channel economics tie to statement totals; working-capital schedules pass the
applicable aging, collection, sell-through, return-right, and obsolescence checks;
scenarios retain actuals; sensitivities and orphan assumptions are reported;
variances are explained; and one next receiver owns the decision. Stop as
`MODEL_INCOMPLETE` at the earliest
decision-changing missing schedule. Return `BLOCKED` only when required access,
authority, or professional interpretation is unavailable.

## Handoff contract

Choose exactly one current receiver:

1. Missing or unreliable source data goes to `$unleash-measure` or a named data repair
   through `$unleash-build` when software/instrumentation is the defect.
2. A price, contribution, or channel-unit decision goes to `$unleash-pricing`.
3. A runway, funding-source, covenant, or financing-timing decision goes to
   `$unleash-capital`.
4. A material accounting, tax, legal, or financial-control ambiguity goes to
   `$unleash-risk`.
5. A reconciled scale case goes to `$unleash-scale`.
6. A supported six-way implication goes to `$unleash-decision`.

Include exact model paths, period, currency, tolerance, source and assumption IDs,
unreconciled items, strongest downside result, requested decision, owner, and
observable acceptance condition.

## Artifact

Create the registered artifact with:

```bash
icstack artifact create finance --title "Linked operating financial model"
```

Use its unique returned path. Derive companions from its stem:

```text
<finance-artifact-stem>-model.csv
<finance-artifact-stem>-statements.yaml
<finance-artifact-stem>-variance.csv
<finance-artifact-stem>-checks.txt
```

Keep formulas or reproducible calculation code, source locators, units, periods, and
checks beside the memo. Preserve the seven registered headings. Run the exact
structural acceptance checks; both commands must exit zero:

```bash
icstack handoff check --from unleash-finance --to <next-skill> --artifact <returned-finance-artifact-path> --headings "## Decision,## Evidence,## Contradictions and unknowns,## Work product,## Recommendation,## Next action,## Handoff"
icstack validate
```

Inside `## Work product`, use the required artifact fields and model acceptance checks
in [references/playbook.md](references/playbook.md). A structurally valid memo does not
make an unreconciled model acceptable.

## Workflow

### 1. Define scope and source ledger

Set entity or operation boundary, currency, accounting basis used by the source,
periods, decision horizon, materiality, balance tolerance, minimum cash, and actuals
cutoff. Inventory every source with retrieval time, owner, access boundary, checksum
or stable locator, row count, and whether it is actual, forecast, or assumption.

### 2. Build the income statement

Reconcile gross billings or sales to net sales by showing discounts, refunds,
returns, credits, taxes collected for others, and channel deductions. Map direct
costs to cost of goods or service, then calculate gross profit. Separate variable and
fixed operating expenses, acquisition, support, payroll, depreciation or amortization
when applicable, interest, taxes, and one-time items. Keep depreciation and amortization
as distinct model drivers and statement lines whenever both tangible and intangible
assets are material. Do not treat financing proceeds
as revenue or capital purchases as immediate operating expense without a documented
basis.

### 3. Build balance-sheet schedules

Start from evidenced opening balances. Roll cash, receivables, inventory, prepaid
items, fixed and intangible assets, payables, accrued obligations, deferred revenue,
debt, other liabilities, contributed capital, and retained earnings. Require:

```text
assets = liabilities + equity
ending_retained_earnings = opening_retained_earnings + net_income - distributions + documented_adjustments
ending_net_ppe = opening_net_ppe + capital_expenditures - depreciation - net_book_value_of_ppe_disposals + documented_ppe_adjustments
ending_net_intangibles = opening_net_intangibles + capitalized_intangible_costs - amortization - net_book_value_of_intangible_disposals_or_impairment + documented_intangible_adjustments
ending_debt = opening_debt + borrowings + documented_non_cash_changes - principal_repayments
```

Never subtract amortization from the property, plant, and equipment rollforward or
depreciation from the intangible rollforward. Tie depreciation and amortization
separately to the income statement and noncash cash-flow adjustments. Document the
source and accounting basis for every adjustment or non-cash change. Every difference
is a named unresolved item; zero is not a plug.

### 4. Build the cash-flow statement

Show operating, investing, and financing cash separately. Reconcile profit to
operating cash through noncash items and working-capital changes. Roll cash:

```text
ending_cash = opening_cash + operating_cash_flow + investing_cash_flow + financing_cash_flow
```

Ending cash must agree with the balance sheet and the authorized cash source for the
same cutoff. Separate restricted, inaccessible or held, and usable unrestricted cash.

### 5. Tie unit, channel, and working-capital economics

Define the unit and period. Reconcile unit counts times per-unit values to statement
totals, explaining mix and rounding. Show net sales, variable cost, contribution,
support, refunds, acquisition, retention or repeat behavior, cash collection, and
channel deductions. Calculate receivable, inventory, payable, and deferred-revenue
timing only when source definitions and denominators are valid.

For receivables, preserve invoice date, due date, collection status, aging bucket,
concentration, disputes, write-offs, and subsequent collections. For inventory,
reconcile units and cost, purchases, consumption or sales, returns and return rights,
sell-through, shrinkage, and obsolete or impaired stock. For payables and accrued
obligations, preserve due dates and payment terms. For deferred revenue, tie cash
received to the remaining delivery obligation. Do not turn an unknown recovery or
sell-through rate into zero or one.

### 6. Model scenarios and runway

Keep actuals immutable. For each scenario state price, volume, mix, cost, collection,
payment, headcount, investment, financing, and risk assumptions with IDs. Recalculate
all three statements, minimum cash, working-capital peak, runway, obligations, and
break-even. A scenario that does not balance or violates a hard obligation is blocked,
not optimistic.

Vary each decision-driving assumption separately across an evidenced range, then run
the declared combined downside. Report the first driver and boundary that changes
minimum cash, solvency, runway, contribution, break-even, or the downstream decision.
Trace every material formula input to a source or assumption ID. List any assumption
that is unused, duplicated, shadowed by a hard-coded value, or consumed by a formula
without a link. Keep calculation precision until presentation; state the rounding
rule and never use rounded display values as later model inputs.

Let the dated cash schedule determine runway. For each period calculate usable
unrestricted cash after restrictions and unavailable balances, then compare it with the
dated minimum cash floor after posting all dated operating, investing, financing, and
one-time cash events. The first breach is the earliest date or period on which usable
unrestricted cash falls below the floor or a due obligation cannot be paid. Runway is
the duration from the actuals cutoff to that breach. If no breach occurs within the
modeled horizon, report `beyond_modeled_horizon` and the horizon end; never report
infinite runway.

Use the simple shortcut only when representative net burn is positive and stable under
a predeclared window and stability rule:

```text
simple_runway_periods = max(0, usable_unrestricted_cash_at_cutoff
  - minimum_cash_floor_at_cutoff - near_term_dated_one_time_outflows)
  / representative_positive_net_burn
```

State the window, stability threshold, and treatment of one-time items. When burn is
nonpositive, unstable, seasonal, or lumpy, mark the shortcut `not_applicable` and use
the full cash schedule. The shortcut is a diagnostic only and cannot override the first
breach in the dated schedule.

### 7. Explain forecast versus actual

For every material line and total, record original forecast version, actual source,
amount, percentage when meaningful, whether it is recurring, owner, action, and the
next period that will test the explanation. Use the sign convention
`total_variance = actual - forecast` and require:

```text
actual - forecast = price + volume + mix + cost + timing + one_time
  + classification + interaction + unexplained_residual
bridge_difference = (actual - forecast) - sum(all declared components)
abs(bridge_difference) <= declared_bridge_tolerance
```

Declare one interaction method before calculating the bridge, such as a fixed
sequential substitution order or Shapley allocation, so price-volume-mix interactions
are counted exactly once. Do not change the convention between periods to improve the
story. Preserve unfavorable variance. If the bridge does not close within tolerance or
the absolute unexplained residual exceeds materiality, return `MODEL_INCOMPLETE` and
route the missing source, classification, or formula to its owner.

### 8. Close with one integrity disposition

- `RECONCILED`: all mandatory checks pass with no decision-changing open item.
- `RECONCILED_WITH_CONCERNS`: checks pass, but named sensitivity or source limitation
  constrains the downstream decision.
- `MODEL_INCOMPLETE`: the earliest missing schedule or source can change the result.
- `BLOCKED`: access, authority, or interpretation cannot be obtained safely.

End with a real next action: one owner, one concrete action, one observable completion
condition, and exactly one handoff.
