---
name: unleash-pricing
description: "Develop and test a price range, price metric, revenue model, and unit-economics configuration for one defined customer, need, wedge, and unit of sale. Use when pricing must be grounded in current alternatives and customer value, a paid test must be designed, subscription or freemium logic must be challenged, channel deductions and cost-to-serve must be modeled, or economics could narrow, redesign, or reverse an opportunity decision."
---

# Unleash Pricing

Connect customer-perceived value to an economic floor and a real behavior test. Keep estimated value, willingness to pay, demand, and company economics separate; never manufacture a price from confidence, market size, or survey enthusiasm.

Read [references/playbook.md](references/playbook.md) before estimating value, calculating economics, or designing a paid test.

## Decision responsibility

Select one pricing disposition for a defined configuration:

- `READY_FOR_PAID_TEST`: a provisional range, viable unit model, and runnable test exist;
- `PROVISIONAL_WITH_GAPS`: the model is useful, but one named input prevents a viability claim;
- `NONVIABLE_CONFIGURATION`: contribution, reachable breakeven, subsidy, or valid price-test evidence makes the current configuration unsound;
- `NEEDS_CONTEXT`: customer, need, wedge, unit, alternative, or cost basis is too undefined to model honestly.

Define the price metric, candidate range, economic floor, revenue-model hypothesis, and paid-test decision rule. Escalate venture implications; do not silently redefine the opportunity.

## Inputs

- Chosen opportunity, approved wedge, exact customer, user/buyer/budget owner, need, circumstance, and current alternatives.
- Customer-valued advantages and disadvantages, observed switching or purchase behavior, and price-related reports.
- Unit of sale, currency, period, geography, channel, delivery model, and support boundary.
- Current prices and terms for alternatives; invoices, quotes, transactions, or authorized internal data when available.
- Gross price, deductions, fixed and variable cost evidence, capacity, expected-volume evidence, cash timing, and working-capital constraints.
- Subscription, usage, network, marketplace, advertising, or freemium hypotheses when applicable.
- Prior pricing experiments, forecasts, actuals, returns, refunds, renewals, expansion, churn, and support burden.

Reject the handoff if customer, need, unit, currency, period, or next-best alternative is undefined. Route missing alternatives to `$unleash-alternatives`, unsupported value dimensions to `$unleash-advantage`, and an overbroad offer to `$unleash-wedge`.

## Outputs

- A current-alternative total-cost comparison and customer-value counter-ledger.
- A willingness-to-pay status that distinguishes behavior from reported opinion.
- Transparent unit economics, breakeven, sensitivity, cash warnings, and explicit unknowns.
- A provisional or behaviorally supported test range, price metric, and revenue architecture.
- A precommitted paid experiment with qualified cohort, terms, thresholds, fairness controls, fulfillment capacity, and failure branches.
- One pricing disposition, one proposed six-way venture implication routed to
  `$unleash-decision` when supported, one next action, and one handoff.

## Authority boundaries

- May research current public prices and terms, inspect authorized invoices/quotes/transactions, build models, and design experiments.
- May not invent willingness to pay, demand, elasticity, conversion, churn, retention, support cost, market share, or reachable volume.
- May not treat opinions, compliments, survey responses, waitlists, generic budgets, or market growth as payment evidence.
- May not run an external price test, charge, alter production pricing, publish an offer, or spend without the required user authority.
- May not redefine the customer, need, advantage, or wedge; set accounting policy; or give legal, tax, investment, or personalized financial advice.
- May not recommend deceptive, hidden, coercive, discriminatory, or legally questionable pricing, nor make customer-created data hostage to payment.

## Canonical project procedure

1. Run `icstack project-root`, `icstack context --json`, `icstack status --json`, and `icstack artifact list`. Read `.icstack/project.json`, every canonical JSONL ledger, and the relevant `.icstack/artifacts/*` files. Do not make a parallel finance state tree.
2. Record current price sources, transactions, customer behavior, and model evidence with `icstack evidence add`. Record every material untested input with `icstack assumption add` and a proposed test.
3. Create the owned artifact with `icstack artifact create pricing --title "Pricing and unit economics"`, discover its dated path with `icstack artifact list`, and fill it. Place any formula-backed CSV companion in `.icstack/artifacts/` and link it from the Markdown artifact.
4. Do not call `icstack decision add`. When the pricing verdict supports a six-way strategic implication, send exactly one handoff to `$unleash-decision` with real evidence and assumption IDs and a concrete next action. Do not fabricate evidence to force a decision.
5. Run `icstack validate`, then validate the active handoff with `icstack handoff check --from unleash-pricing --to <next-skill> --artifact <pricing-artifact-path> --headings "## Decision,## Evidence,## Contradictions and unknowns,## Work product,## Recommendation,## Next action,## Handoff"`.

If no `.icstack/project.json` exists, stop and request initialization or, when explicitly authorized, run `icstack init "<venture name>"`.

## Evidence procedure

1. Preserve actual ledger kinds, strengths, dates, sources, tags, and assumptions. Keep these four objects separate:
   - current alternative cost;
   - estimated customer value versus that alternative;
   - willingness-to-pay behavior at explicit terms;
   - unit economics for selling and delivering another unit.
2. Rank willingness-to-pay evidence: completed payment/renewal/expansion; signed commitment, deposit, or funded pilot; response to a real fulfillable offer; observed switching with known cost; historical spend for the same need; prospective statements; surveys and guesses.
3. Treat the last two levels as research signals only. If no behavioral offer or transaction evidence exists, write `WILLINGNESS TO PAY: UNKNOWN`.
4. When tools are available, inspect current official pricing, terms, workflows, cancellation, implementation, support, and channel conditions. Use lawful public, purchased, or authorized access; record access dates and distinguish list price from realized terms.
5. If a competitor hides pricing, record it as unknown. Do not infer it from unrelated vendors or a model's memory.

## Workflow

### 1. Fix the pricing object

Name one customer segment, buyer, need, circumstance, wedge, unit, price metric, currency, period, geography, and channel. Separate user, beneficiary, purchaser, budget owner, and approver. Do not average customers with materially different alternatives or buying processes.

Define one billable unit: product, order, case, project, account-period, seat-period, usage unit, successful transaction, or participant-side period.

If one missing input blocks the model and cannot be discovered, ask one important question. Stop questioning once the controlling failure is clear.

### 2. Verify next-best alternatives

Use alternatives that satisfy the same need in the same circumstance: direct and indirect products, internal tools, spreadsheets, manual work, employees, contractors, delay, abandonment, nonconsumption, and doing nothing.

For at least two plausible alternatives when available, record invoice/list/quote basis, contract length, renewal/cancellation, implementation, training, operation, support, switching, risk, delay, and workflow disruption. Stop once the next-best alternative set is sufficient for the decision.

### 3. Build the customer-value counter-ledger

For each alternative, estimate only defensible quantities:

```text
estimated_solution_value
  = alternative_total_customer_cost
  + customer-confirmed value of our advantages
  - customer-confirmed value of the alternative's advantages
```

Include cash, time, implementation, switching, maintenance, error, delay, risk, trust, convenience, flexibility, and control when evidence supports them. Use `unknown` rather than inventing a dollar amount. Require the alternative's advantages so the estimate cannot be biased upward.

Treat the result as a value hypothesis, not willingness to pay or an automatic price ceiling. Never apply an invented universal “value capture” percentage. Segment customers when different alternatives imply materially different value.

### 4. Audit willingness-to-pay evidence

Record each payment, deposit, purchase order, paid pilot, offer response, rejection, negotiation, switch, renewal, or expansion with exact scope, price, cadence, quantity, discount, terms, fulfillability, date, outcome, evidence ID, and confounds.

Keep statements in a separate reported-signals section. An accepted deep discount supports only those tested terms. A reported budget is not authorization to spend it. One price point does not reveal a demand curve.

### 5. Choose revenue architecture and price metric

Choose the simplest metric that tracks recurring customer value, is understandable, and avoids destructive incentives:

- one-time unit or project;
- subscription only for recurring access, replenishment, maintenance, monitoring, updates, or convenience;
- usage when value and service cost change with use;
- transaction/take rate when a completed exchange is the value unit;
- outcome pricing only when the outcome is attributable, measurable, contractible, safe, and resistant to manipulation;
- hybrid only when each component pays for a distinct evidenced value or cost driver.

Require a clear cancellation path for subscriptions. Require an evidenced paying side and causal value loop for subsidies. Recommend freemium only when conversion, marginal free-user cost, cannibalization, abuse, and network/sponsor/acquisition value are measured or explicitly testable.

### 6. Calculate the economic floor

State accounting treatment and calculate from inputs rather than hard-coding outputs:

```text
net_sales_per_unit = gross_price
                     - customer and channel discounts
                     - commissions treated as revenue deductions
                     - expected refunds and returns

contribution_per_unit = net_sales_per_unit - variable_cost_per_unit
gross_margin = contribution_per_unit / net_sales_per_unit
breakeven_units = fixed_costs / contribution_per_unit
breakeven_revenue = fixed_costs / gross_margin
operating_profit = contribution_per_unit * expected_units - fixed_costs
```

Include materials, direct labor, hosting/APIs, payments, shipping, installation, onboarding, refunds, warranty, fraud, variable support, trust/safety, and channel costs where applicable. Include the actual fixed costs required for the modeled period, including required compliance and delivery infrastructure.

Flag zero or negative contribution. More volume deepens that loss unless a separately evidenced subsidy pays for it. Flag breakeven beyond credible demand, capacity, runway, inventory, or channel access.

### 7. Construct a candidate test range

Derive boundaries from:

1. contribution: where the unit stops losing money;
2. sustainability: price required to cover fixed costs at credible reachable volume;
3. value hypothesis: alternatives and customer-confirmed differences.

Do not call the result a willingness-to-pay range. Select only price points that can change the decision. Record intended standard price, test price, discount, reason, expiration or cohort, and customer risk/feedback burden. Shrink discounts as delivery risk falls.

### 8. Model scenarios and cash

Create base, downside, and severe-downside scenarios. Vary only named inputs and show price, net sales, volume if evidenced, contribution, returns, support, fixed cost, operating profit, capacity, payment timing, receivables, inventory, minimum cash, runway, and source confidence.

Leave unknown volume unknown and design a test; do not let a spreadsheet manufacture elasticity. Preserve every forecast version, append actuals, and explain variance. Do not hide a period cash shortfall inside annual profit.

### 9. Design the paid behavior test

Prefer a real paid pilot, deposit/preorder with fulfillment and refund capacity, fulfillable quote or checkout, comparable qualified offers at predeclared prices, or renewal/expansion test. Use interviews or surveys only to choose later behavioral test points.

Precommit the decision enabled, hypothesis, qualified customer/buyer, offer, price points, cohort denominator, primary metric, success/failure/inconclusive thresholds, duration, cost cap, capacity, refunds/cancellation, fairness/legal/privacy controls, invalidation conditions, and continue/narrow/redesign/pivot/stop branches.

Do not advertise an unavailable offer, create false scarcity, hide renewal terms, vary prices using protected traits, collect money without delivery/refund capacity, or change thresholds after results without a new experiment version.

### 10. Issue the pricing disposition

Select one pricing disposition. Interpret a completed test as `SUPPORTED_AT_TESTED_TERMS`, `REJECTED_AT_TESTED_TERMS`, `INCONCLUSIVE`, or `INVALID_TEST`. Do not rescue a failure by assuming a lower price fixes weak value, trust, targeting, channel, or product quality.

When pricing evidence supports a canonical six-way implication, state it as a proposal
and route it to `$unleash-decision`: run another experiment for an untested viable
configuration; narrow to a higher-value segment; redesign costs, delivery, metric, or
offer; pivot from an unsound model; or stop when no responsible configuration survives.
Do not select or record that venture decision here.

Return:

- `STATUS`: `done`, `done with concerns`, `blocked`, or `needs context`;
- `PRICING DECISION`: one of the four dispositions;
- `WILLINGNESS TO PAY`: `BEHAVIORALLY SUPPORTED`, `PARTIAL`, or `UNKNOWN`;
- `EVIDENCE`: strongest support, contradiction, and assumption;
- `NEXT ACTION`: one owner, action, deadline/timebox, and completion evidence;
- `HANDOFF`: one specialist, exact artifact path, ledger IDs, requested decision, and acceptance condition.

## Stop condition

Stop when a testable price range, price metric, transparent economic model, paid experiment, and precommitted criteria exist, or when the configuration is declared nonviable under reasonable evidenced scenarios. Stop earlier with `NEEDS_CONTEXT` when the minimum pricing object cannot be defined. Do not collect more facts after the controlling failure is clear.

## Artifact

Own one dated `pricing` Markdown artifact under `.icstack/artifacts/`, created through `icstack artifact create pricing`, plus a linked formula-backed CSV there when useful. Preserve the template's exact required headings: `## Decision`, `## Evidence`, `## Contradictions and unknowns`, `## Work product`, `## Recommendation`, `## Next action`, and `## Handoff`. Preserve forecast versions and append actual-versus-forecast evidence.

## Handoff contract

Choose exactly one current receiver for the current bottleneck:

1. Return missing substitutes to `$unleash-alternatives`, unsupported value dimensions
   to `$unleash-advantage`, or an overbroad offer to `$unleash-wedge`, according to the
   single controlling input defect.
2. Send a paid-test plan to `$unleash-experiment` with exact offer, cohort, price
   points, thresholds, fulfillment, refund, fairness, and invalidation rules.
3. Send completed paid-test results to `$unleash-measure`.
4. Send an unreconciled three-statement, channel, working-capital, cash, or runway case
   to `$unleash-finance`.
5. Send a supported working-capital financing requirement to `$unleash-capital`.
6. Send economics capable of changing opportunity selection to `$unleash-choose`.
7. Send a supported six-way implication to `$unleash-decision` as a proposal, never as
   a decision recorded by Pricing.
8. Send provisional or tested price and acceptance criteria to `$unleash-prd` when the
   product contract is the bottleneck; otherwise send them to `$unleash-launch` when
   go-to-market execution is the bottleneck.

Apply the rules in order and name only the first matching receiver. A receiver may
hand off later work sequentially; this run may not name both PRD and Launch.

The receiver must get customer, need, unit, alternative, value and counter-value, willingness-to-pay status, price status, economics, assumptions, thresholds, and completion condition. Reject a handoff that calls a provisional range “validated.”

## Failure and rejection rules

- Reject a price without a defined customer, need, unit, alternative, currency, period, and channel.
- Reject stale or guessed competitor terms when current research is available.
- Reject founder-written benefits as customer-confirmed value and qualitative benefits assigned invented money.
- Reject list price as realized net sales, and survey intent or a waitlist as willingness to pay.
- Reject models omitting discounts, commissions, returns, refunds, support, fulfillment, or channel costs without explanation.
- Reject negative contribution cured by “scale” and breakeven built on unsupported demand.
- Reject subscriptions without recurring value, freemium without subsidy/conversion/cost logic, and advertising before useful activity and buyer demand exist.
- Reject direct-channel savings that omit the replaced channel's work and cash burden.
- Reject price tests that cannot be fulfilled, refunded, measured, or run fairly.
- Reject overwritten forecasts, hidden cash troughs, and invented churn, elasticity, conversion, or retention.
- Never end with “test pricing.” Specify the exact commercial action and decision rule.

## Real next action

End with exactly one commercial evidence action: `NEXT ACTION: <owner> will present <real fulfillable offer> to <qualified cohort> at <explicit terms> by <date or trigger>; complete when <predeclared response evidence exists>; then hand off to <one specialist> for <one decision>.` If external testing is unauthorized, make the next action the exact authorization or source collection needed.
