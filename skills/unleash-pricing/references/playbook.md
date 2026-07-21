# Pricing and unit-economics playbook

Use this reference to build the model and write the `pricing-and-unit-economics` artifact under `.icstack/artifacts/`.

## Evidence separation

| Object | What it means | What it does not mean |
|---|---|---|
| Alternative cost | What the customer pays, spends, risks, delays, or gives up now | The price the venture should charge |
| Estimated customer value | Hypothesized net difference versus an alternative | Demonstrated willingness to pay |
| Willingness-to-pay behavior | Response to a real, explicit, fulfillable offer or transaction | A complete demand curve |
| Unit economics | Revenue retained and cost incurred for one more unit | Demand or customer value |

If these are blended, reject the model.

## Willingness-to-pay ladder

1. Completed payment, repeat purchase, renewal, or expansion at known terms.
2. Signed order, deposit, funded pilot, or costly commitment at explicit terms.
3. Acceptance or rejection of a real fulfillable offer at explicit terms.
4. Observed switching from an alternative with known cost and effort.
5. Historical spend or budget control for the same need.
6. Prospective statement about future payment.
7. Survey range, founder guess, analogy, or generated estimate.

Levels 6–7 remain reported signals. Without levels 1–4, write `UNKNOWN`; never create a confident range.

## Alternative and value record

```yaml
alternative_id: alt-###
customer_segment: string
need_and_circumstance: string
name: string
type: product | service | internal | manual | hire | delay | nonconsumption
price_basis: invoice | transaction | quote | official_list | unknown
cash_cost: number | unknown
implementation_cost: number | unknown
switching_cost: number | unknown
operating_cost: number | unknown
time_and_delay_cost: number | unknown
risk_cost: number | unknown
total_customer_cost: number | unknown
our_advantages:
  - claim: string
    customer_confirmed: yes | no | unknown
    amount: number | unknown
    evidence_ids: []
alternative_advantages:
  - claim: string
    customer_confirmed: yes | no | unknown
    amount: number | unknown
    evidence_ids: []
estimated_solution_value: number | unknown
source_and_access_date: string
```

Do not force unknown dimensions into money and do not omit the alternative's strengths.

## Unit-economics record

```yaml
unit: string
currency: string
period: string
gross_price: number
deductions:
  - {name: string, amount_per_unit: number, evidence_id: string, status: observed | sourced | assumed}
net_sales_per_unit: number
variable_costs:
  - {name: string, amount_per_unit: number, evidence_id: string, status: observed | sourced | assumed}
variable_cost_per_unit: number
contribution_per_unit: number
gross_margin: number
fixed_costs:
  - {name: string, amount_per_period: number, evidence_id: string, status: observed | sourced | assumed}
fixed_cost_total: number
breakeven_units: number | not_applicable
breakeven_revenue: number | not_applicable
expected_units: number | unknown
operating_profit: number | unknown
warnings:
  negative_contribution: boolean
  unreachable_breakeven: boolean
  missing_cost_basis: boolean
  cash_shortfall: boolean
```

Recompute every derived field. Keep full precision in calculations and round only for display.

## Scenario CSV

Use these columns for a formula-backed companion file:

```text
scenario,segment,unit,period,currency,gross_price,customer_discount,channel_discount,commission,expected_refunds,net_sales_per_unit,variable_cost_per_unit,contribution_per_unit,gross_margin,expected_units,total_contribution,fixed_costs,operating_profit,minimum_cash,evidence_ids,confidence
```

At minimum include base, downside, and severe-downside. Leave `expected_units` blank or `unknown` when no evidence supports it.

## Revenue-model gates

### Subscription

Require recurring customer value, cadence, service obligation, cancellation path, renewal disclosure, delivery capacity, and a retention test. A one-time need does not justify recurring billing.

### Freemium

Require a conversion or subsidy mechanism, marginal free-user cost, support cost, conversion window, cannibalization risk, abuse controls, and a measured or precommitted test. Free use is not a business model by itself.

### Marketplace or network

Define every side, who pays, who is subsidized, the causal value loop, transaction/support/trust costs, liquidity metric, and proof that one active participant increases value for others. Registration totals do not qualify.

### Usage

Define the billable and cost-driving unit, cost distribution, included usage, overage, rate limits, bill-shock controls, and whether the metric tracks customer value.

### Outcome

Require attribution, measurement, contractibility, safety, guardrails against gaming, and a dispute process.

## Paid-test card

```yaml
decision_enabled: string
hypothesis: string
customer_and_buyer: string
qualified_cohort: string
offer_and_scope: string
price_metric: string
price_points: []
standard_price_hypothesis: string
discounts_and_reasons: []
primary_metric: string
qualified_offer_denominator: string
success_threshold: string
failure_threshold: string
inconclusive_range: string
duration: string
cost_cap: string
delivery_capacity: string
refund_and_cancellation_terms: string
fairness_legal_privacy_controls: []
confounds: []
invalid_test_conditions: []
branches:
  supported: string
  rejected: string
  inconclusive: string
  invalid: string
```

Count every qualified offer response, including non-price objections. Do not change audience, offer, or thresholds after results without versioning a new test.

## Artifact outline

```markdown
# Pricing and Unit Economics

## Pricing Context
- Customer, user/buyer, need, wedge, unit, metric, currency, period, channel

## Current Alternatives
- Current terms, total customer costs, switching and counter-advantages

## Customer-Value Ledger
- Defensible value hypotheses and explicit unknowns

## Willingness-to-Pay Evidence
- Behavioral events separate from reported signals

## Revenue Architecture
- Model, recurring value, paying/subsidized sides, cancellation, freemium logic

## Unit Economics
- Inputs, formulas, contribution, margin, breakeven, warnings

## Scenario and Cash Sensitivity
- Base, downside, severe downside, actual-versus-forecast practice

## Candidate Test Range
- Contribution, sustainability, and value-hypothesis boundaries

## Paid Test
- Offer, cohort, price points, thresholds, capacity, controls, branches

## Pricing Decision
- READY_FOR_PAID_TEST | PROVISIONAL_WITH_GAPS | NONVIABLE_CONFIGURATION | NEEDS_CONTEXT
- Willingness-to-pay status and strongest counterevidence

## Next Action
- Owner, action, deadline/timebox, completion evidence

## Handoff
- Specialist, exact artifact, ledger IDs, requested decision, acceptance condition
```

## Archetype cautions

- **B2B software:** include buyer, procurement, implementation, security review, receivables, onboarding, support, and renewal; a budget conversation is not payment.
- **Consumer subscription:** prove recurring value and paid renewal; include refunds, payment failure, cancellation, support, and churn as unknown until measured.
- **Service:** define case/project/capacity unit and include labor, revisions, communication, review, and idle capacity; avoid labor-heavy free tiers.
- **Physical product:** include landed cost, packaging, freight, inventory, defects, returns, warranty, fulfillment, and working capital; test before irreversible inventory.
- **Marketplace:** model each side, incentives, payments, refunds, fraud, moderation, trust, and support; identify an evidenced paying side.
- **API/infrastructure:** model cost distributions and extreme use, not just averages; avoid unlimited plans without safeguards.
- **Open source:** separate user, contributor, admin, and payer; price hosted operation, support, compliance, collaboration, or reliability only when they create distinct value; keep data portable.
- **Channel-led:** verify discount, commission, training, returns, data access, customer ownership, and exclusivity; price every channel function displaced by going direct.

## Final audit

Reject the artifact unless current alternatives are sourced, value and willingness to pay remain separate, every economic output traces to inputs, negative contribution and cash shortfalls are exposed, unknown demand stays unknown, a paid test has fixed thresholds and safeguards, and one next action and handoff are explicit.
