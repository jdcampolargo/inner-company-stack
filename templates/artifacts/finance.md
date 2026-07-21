---
schema_version: 1
artifact_id: {{ARTIFACT_ID}}
project_id: {{PROJECT_ID}}
owner: unleash-finance
created_at: {{DATE}}
status: draft
---

# {{TITLE}}

## Decision

- Model disposition: `RECONCILED` / `RECONCILED_WITH_CONCERNS` / `MODEL_INCOMPLETE` / `BLOCKED`
- Entity or operating boundary, currency, basis, periods, actuals cutoff, horizon, materiality, and tolerance:
- Decision enabled and owner:

## Evidence

- Source ledger with locators, retrieval times, versions, row counts, and evidence IDs:
- Assumption IDs and source-to-line mapping:

## Contradictions and unknowns

- Unreconciled balances, missing schedules, policy ambiguity, stale sources, downside exposure, and contradictory records:

## Work product

### Model control

- Model, source-ledger, formula/code, statements, variance, and checks paths:
- Entity or operating boundary, currency, source accounting basis, actuals cutoff,
  forecast horizon, and period granularity:
- Materiality, balance tolerance, cash-tie tolerance, bridge tolerance, and
  display-only rounding rule:

### Linked statements and checks

- Income statement path and net-sales reconciliation:
- Cash-flow statement path and cash rollforward:
- Balance-sheet path and assets-versus-liabilities-plus-equity check:
- Retained-earnings rollforward check:
- Property, plant, and equipment rollforward with separate depreciation tie:
- Intangible-asset rollforward with separate amortization tie:
- Debt rollforward check:

### Unit, channel, and working-capital economics

- Unit definition and tie to statement totals:
- Receivable aging, collections, concentration, disputes, and write-off checks:
- Inventory unit/cost reconciliation, sell-through, returns/return rights, shrinkage, and obsolescence checks:
- Payable, accrued-obligation, deferred-revenue, refund, support, acquisition, and channel schedules:

### Scenarios, runway, and obligations

- Base, downside, severe-downside, and upside paths:
- Usable unrestricted cash definition and source tie:
- Dated minimum cash floor and basis:
- Dated one-time outflows:
- First breach and runway duration from the actuals cutoff, or
  `beyond_modeled_horizon` with the horizon end:
- Stable-burn shortcut status, declared window and stability rule, result, and
  difference from the dated schedule:
- Working-capital peak, break-even, financing, covenants, and hard obligations:
- One-driver and combined-downside sensitivity boundaries:
- Orphan, duplicate, shadowed, or unlinked assumption results:
- Full-precision calculation path and display-only rounding rule:

### Forecast-versus-actual bridge

- Locked forecast version, actual source, and `actual - forecast` sign convention:
- Declared sequential, Shapley, or explicit-cross-term interaction convention:
- Price, volume, mix, cost, timing, one-time, classification, interaction, and
  unexplained-residual components with formulas and owners:
- Bridge-difference check against tolerance:
- Unexplained-residual check against materiality:

### Acceptance checks

- Source/assumption coverage, statement balance, cash tie, retained earnings, separate
  property-plant-equipment and intangible rollforwards, debt, working capital, scenario
  immutability, authoritative runway, one-time-outflow completeness, stable-burn
  shortcut eligibility, variance reconciliation, residual materiality, sensitivities,
  orphan assumptions, precision, next action, and single-receiver results as `PASS`,
  `FAIL`, or `UNKNOWN` with evidence and clearing owner:

## Recommendation

State one model-integrity disposition, strongest downside result, unresolved sensitivity, and scope. Do not make the price, capital, or six-way venture decision.

## Next action

- Owner:
- Action:
- Completion condition:

## Handoff

Choose exactly one registered receiver.

- Receiver:
- Exact model and check paths:
- Evidence and assumption IDs:
- Decision requested:
- Acceptance condition:
