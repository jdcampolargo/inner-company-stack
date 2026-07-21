# Capital and Runway Playbook

Use this playbook to build a cash-timing model, compare funding paths, test readiness, and write `.icstack/artifacts/capital-and-runway.md`. Keep the output educational and decision-oriented. Do not execute a financing transaction or replace qualified legal, tax, accounting, or financial advice.

Use `.icstack/project.json` for project identity and the existing `.icstack/evidence.jsonl`, `.icstack/assumptions.jsonl`, `.icstack/experiments.jsonl`, `.icstack/decisions.jsonl`, and `.icstack/handoffs.jsonl` files for canonical state. Inspect with `icstack status --json` and `icstack context --json`. Use supported evidence, assumption, handoff, and validation commands only as their records require. Capital never creates or changes experiment lifecycle state and never writes the strategic decision record. Route a bounded test candidate to `$unleash-experiment`; route a supported venture outcome to `$unleash-decision`. Do not force a capital recommendation into the CLI's venture-decision outcomes when no honest mapping exists. Prefer the CLI over direct JSONL editing. Keep tables in the artifact as readable views that cite canonical record IDs; do not create a parallel ledger.

## Contents

1. [Operating stance](#1-operating-stance)
2. [Input and evidence schema](#2-input-and-evidence-schema)
3. [Runway and shortfall model](#3-runway-and-shortfall-model)
4. [Milestone and capital-need model](#4-milestone-and-capital-need-model)
5. [Funding-source comparison](#5-funding-source-comparison)
6. [Readiness gates and recommendations](#6-readiness-gates-and-recommendations)
7. [Current-research protocol](#7-current-research-protocol)
8. [Failure modes](#8-failure-modes)
9. [Worked examples](#9-worked-examples)
10. [Artifact template](#10-artifact-template)

## 1. Operating stance

Finance the next evidence-producing milestone, not an indefinite company story. Connect every dollar to dated work, an observable completion condition, and a risk reduced or upside made more credible.

Start with existing resources and earned cash. Test self-funding, safe frugality, customer prepayment, services, and operating revenue before assuming that a financing process is necessary. Do not force that order when waiting would destroy a supported opportunity; compare speed, certainty, strategic option value, and downside explicitly.

Treat cash as the survival constraint. Distinguish:

- recognized revenue from collected cash;
- accounting profit from cash available on a due date;
- bank cash from unrestricted cash;
- an available, drawable facility from a conditional possibility;
- a signed commitment from an expression of interest; and
- an output calculated by the model from evidence that validates demand.

Preserve actuals, approved forecasts, and scenario assumptions as separate records. Version the model instead of changing the past to improve the present decision.

## 2. Input and evidence schema

### 2.1 Minimum model record

Use the following logical schema in the artifact. Store its claims, assumptions, experiments, decisions, and handoffs in the corresponding canonical `.icstack/*.jsonl` records and cite their IDs. Leave missing fields `UNKNOWN`; do not fill them with plausible values or create another state file.

```yaml
model:
  as_of: YYYY-MM-DD
  venture: venture-slug
  entity: legal entity or UNKNOWN
  jurisdiction: country/state/province or UNKNOWN
  currency: ISO-4217 code
  timezone: IANA timezone
  period_granularity: daily | weekly | monthly
  forecast_horizon_end: YYYY-MM-DD
  model_version: string
  prior_version_ref: path-or-null

cash_position:
  bank_cash:
    amount: 0
    balance_date: YYYY-MM-DD
    source_ref: canonical-evidence-id-or-bank-record
  restricted_cash:
    - amount: 0
      restriction: contractual | legal | lender | customer | other
      permitted_use: string
      release_condition: string
      source_ref: string
  minimum_unrestricted_balance:
    amount: 0
    basis: payroll | supplier | covenant | operating_buffer | other
    source_or_rationale: string

cash_events:
  - id: cash-001
    scenario: all | downside | base | upside
    cash_date: YYYY-MM-DD
    recognition_date: YYYY-MM-DD | null
    type: operating_inflow | operating_outflow | investing_outflow | investing_inflow | financing_inflow | financing_outflow | restriction_addition | restriction_release
    category: string
    amount: 0
    status: actual | binding_committed | forecast
    evidence_type: OBSERVED | MEASURED | REPORTED | SOURCED | INFERRED | ASSUMED | UNKNOWN
    source_ref: string | null
    confidence: high | medium | low
    owner: string

obligations:
  - id: obligation-001
    due_date: YYYY-MM-DD
    amount: 0
    category: payroll | tax | supplier | refund | debt_service | lease | customer_delivery | other
    status: binding | expected | contingent
    deferrable: false
    consequence_if_unpaid: string
    restricted_cash_eligible: false
    source_ref: string

milestone:
  definition: one observable result
  completion_evidence: []
  target_date:
    downside: YYYY-MM-DD
    base: YYYY-MM-DD
    upside: YYYY-MM-DD
  risks_reduced: []
  upside_unlocked: []
  work_packages: []
  cash_cost_by_period: []

founder_constraints:
  maximum_self_funding: amount-or-UNKNOWN
  control_preferences: string
  dilution_limit: string-or-UNKNOWN
  guarantee_policy: string-or-UNKNOWN
  strategic_restrictions_rejected: []
  professional_advisers: []
```

### 2.2 Evidence register

Record every material input in this table:

| ID | Claim or input | Value | Type | As of | Source | Owner | Confidence | Contrary evidence | Review trigger |
|---|---|---:|---|---|---|---|---|---|---|
| `ev-...` | What the model relies on | Amount or statement | Evidence label | Date | File, record, or URL | Named owner | High/medium/low | Reference or none | Date or event |

Apply these controls:

- Trace actual cash to a dated bank or accounting record.
- Trace recognized revenue to the accounting record and cash collection to a separate bank event.
- Show invoice due dates, expected collection dates, collection probability rationale, and receivables aging separately.
- Treat an unsigned order, verbal commitment, pipeline total, or possible facility as a forecast, never as cash.
- Record refunds, returns, chargebacks, discounts, platform holds, and payment-processing delay before treating sales as available cash.
- Record taxes and customer-delivery obligations associated with prepayments and crowdfunding proceeds.
- Lock actual periods and append corrections with an audit note.

### 2.3 Input quality states

Assign each required input one state:

| State | Meaning | Permitted use |
|---|---|---|
| `VERIFIED` | Reconciled to a dated source | Use in actuals and readiness gates |
| `SUPPORTED FORECAST` | Forecast with named evidence and owner | Use in the appropriate scenario |
| `ASSUMED` | Needed to model but not validated | Use visibly; stress in downside |
| `UNKNOWN` | Material value absent | Do not replace; fail or hold the affected gate |
| `CONFLICTED` | Sources disagree | Preserve both; resolve before a dependent commitment |

## 3. Runway and shortfall model

### 3.1 Choose the time resolution

Use a rolling 13-week cash schedule whenever near-term liquidity risk is material, collections or payments are lumpy, payroll or taxes create hard dates, or a modeled shortfall lies within six months. Show exact dates for the first four weeks when timing within a week could change the result. Extend the view monthly for at least the milestone horizon and any plausible financing lead time.

Use monthly periods only when the business has adequate buffer and no within-month timing event can reverse the decision. Increase resolution rather than smoothing a cash trough away.

### 3.2 Calculate cash by period

Use cash dates, not recognition dates, in the cash schedule.

```text
ending_bank_cash[t]
  = opening_bank_cash[t]
  + collected_operating_inflows[t]
  - paid_operating_outflows[t]
  + investing_inflows[t]
  - investing_outflows[t]
  + financing_inflows[t]
  - financing_outflows[t]

ending_restricted_cash[t]
  = opening_restricted_cash[t]
  + new_restrictions[t]
  - valid_releases[t]

ending_unrestricted_cash[t]
  = ending_bank_cash[t] - ending_restricted_cash[t]

cash_headroom[t]
  = ending_unrestricted_cash[t] - minimum_unrestricted_balance[t]
```

Apply restricted cash only to an obligation that its restriction permits. Show that application as a separate event and retain every other restriction. Never subtract restricted cash once from available cash and again as an outflow.

Separate flow classes:

- Record customer collections and normal delivery cash as operating flows.
- Record equipment and other long-lived asset purchases as investing flows unless the applicable accounting policy requires a documented alternative.
- Record debt proceeds, repayments, equity proceeds, distributions, and related financing cash as financing flows.
- Route disputed classifications to a qualified accountant; do not make a schedule balance with an unexplained plug.

### 3.3 Measure burn without hiding timing

Calculate supporting burn metrics, but let the dated cash schedule determine survival.

```text
gross_operating_burn[t] = paid_operating_outflows[t]

operating_net_burn[t]
  = paid_operating_outflows[t] - collected_operating_inflows[t]

pre_new_financing_cash_change[t]
  = collected_operating_inflows[t]
  - paid_operating_outflows[t]
  + investing_inflows[t]
  - investing_outflows[t]
  - financing_outflows[t]
```

Use the following rough ratio only when burn is positive and stable:

```text
rough_runway_periods
  = max(0, opening_unrestricted_cash - minimum_unrestricted_balance)
    / average_positive_pre_financing_net_burn
```

Label the ratio `NOT MEANINGFUL` when cash generation is positive, cash flows are lumpy, the milestone has a large one-time cost, the horizon contains seasonal troughs, or the denominator changes materially. Report the first shortfall date from the schedule instead.

### 3.4 Detect the shortfall

Define the first shortfall as the earliest date on which either condition is true:

1. unrestricted cash cannot meet a due obligation not eligible for restricted funds; or
2. ending unrestricted cash falls below the required minimum balance.

Report the exact date when daily data exist. Otherwise report the first affected week or month and mark timing resolution as a limitation.

Calculate the pre-new-financing gap by scenario:

```text
period_gap[t, scenario]
  = max(0, minimum_unrestricted_balance[t]
           - ending_unrestricted_cash_before_new_financing[t, scenario])

peak_funding_gap[scenario]
  = max(period_gap[t, scenario] for all t through the milestone and stabilization period)
```

Do not count conditional credit, a proposed raise, or the proceeds being evaluated in the pre-financing schedule. Add a second post-source schedule only after specifying source, amount, draw or close date, costs, restrictions, and failure case.

### 3.5 Build three independent scenarios

Preserve one immutable base case and change only named assumptions.

| Scenario | Construct it from | Decision use |
|---|---|---|
| Downside | Slower collections, lower volume, greater refunds, cost or delivery overruns, milestone delay, unavailable optional credit, and other venture-specific risks | Test survival, repayment, and buffer |
| Base | Best-supported current operating and milestone assumptions | Plan work and expected funding need |
| Upside | Evidence-supported acceleration or stronger economics | Test capacity and optionality; never justify survival |

Do not create the downside by applying one arbitrary percentage to every line. Identify causal risks and change their timing and cash effect separately. Do not probability-weight scenarios unless probabilities have defensible sources; even then, retain the unweighted downside.

For each scenario, report:

- lowest unrestricted cash and its date;
- first shortfall date or `none within horizon`;
- peak funding gap;
- milestone completion date and cost;
- ending cash at milestone and at horizon;
- the top three sensitivities; and
- the assumption whose failure most changes the decision.

## 4. Milestone and capital-need model

### 4.1 Specify the milestone

Require one milestone that another person can audit. Reject “grow,” “get runway,” “finish the product,” or “raise a round” as completion conditions.

Use this table:

| Field | Required content |
|---|---|
| Milestone | Observable business or product state |
| Completion evidence | Records that prove completion |
| Customer uncertainty reduced | Need, use, payment, retention, delivery, or another named uncertainty |
| Technical uncertainty reduced | Specific feasibility or reliability claim |
| Economic uncertainty reduced | Price, contribution, collection, capacity, or another named driver |
| Work packages | Owner, dependency, start, finish, and cash dates |
| Base/downside/upside completion | Separate dates and reasons |
| Stop-loss | Condition that ends or narrows spending before the full commitment |
| Post-milestone decision | Continue, narrow, redesign, experiment, pivot, or stop |

### 4.2 Link unit economics

Import rather than reinvent approved unit-economics assumptions. At minimum, reconcile:

```text
net_sales_per_unit
  = list_price - discounts - channel_deductions - expected_refunds_and_returns

contribution_per_unit
  = net_sales_per_unit - variable_cash_cost_per_unit

gross_margin
  = contribution_per_unit / net_sales_per_unit

breakeven_units
  = fixed_cash_costs / contribution_per_unit

required_incremental_units
  = incremental_fixed_spend / contribution_per_unit
```

Fail the economics gate when contribution is negative and no explicit, evidenced subsidy pays for the loss. Stress the collection timing, not merely the recognized sale. Hand changed price, demand, return, channel, or cost assumptions to `$unleash-pricing`.

### 4.3 Build the use-of-funds schedule

| Work package | Owner | Start | Cash date(s) | Base cost | Downside cost | Evidence produced | Reversible first step | Dependency |
|---|---|---|---|---:|---:|---|---|---|

Include transaction, issuance, platform, lender, legal, tax, accounting, diligence, and compliance costs only after current research or a supported estimate. Label unknown costs rather than hiding them in a general line.

### 4.4 Add contingency once

Create a contingency register:

| Risk | Trigger | Cash impact | Timing impact | Scenario already modeled? | Reserve added | Owner | Mitigation |
|---|---|---:|---|---|---:|---|---|

Set contingency from named risks. Do not add a generic reserve and also embed the same overruns in the downside. Explain whether contingency sits inside the minimum balance, within scenario costs, or on top of the modeled gap.

Calculate a supported gross need:

```text
supported_gross_need[scenario]
  = peak_funding_gap[scenario]
  + explicit_contingency_not_already_modeled
  + source_transaction_costs
  - verified_nonfinancing_cash_actions_not_already_in_schedule
```

Report an amount range only when the lower and upper bounds map to named scenarios or staged work. Do not round a precise-looking raise target out of uncertain inputs.

## 5. Funding-source comparison

Compare all plausible paths in the same decision table. Treat “no new money; narrow or pause” as a valid option.

| Source | Appropriate job | Readiness evidence | Cash and timing effects | Control or ownership effects | Main failure mode | Required current checks |
|---|---|---|---|---|---|---|
| Self-funding | Bridge a bounded milestone within a founder-approved loss limit | Verified liquid amount after protected personal obligations; explicit cap and stop-loss | Immediate if actually available; no company repayment unless documented | May concentrate personal risk | Founder finances become unsafe or sunk-cost pressure grows | Entity, tax, documentation, and qualified personal-finance review where consequential |
| Frugality or deferral | Remove spend that does not produce the milestone or protect obligations | Line-item savings, implementation cost, protected-spend review | Extends runway only after the saving begins | No dilution; may reduce capability | Underinvestment damages safety, people, quality, delivery, or revenue | Contracts, employment, tax, safety, and compliance effects |
| Customer prepayment | Fund delivery when customers accept an earlier cash date | Specific customer demand, terms, delivery plan, refund reserve, and capacity | Cash arrives before recognition; creates a delivery liability | No equity dilution; may constrain scope and timing | Non-delivery, refunds, chargebacks, tax or consumer claims | Current contract, consumer, tax, revenue-recognition, payment, and data rules |
| Services income | Convert existing expertise into near-term cash and learning | Reachable buyer, priced scope, delivery capacity, contribution, and collection terms | Depends on selling and collection; often labor-heavy | No dilution; consumes founder time | Service work delays the core milestone or creates unprofitable custom obligations | Contract, worker, insurance, tax, and collection details |
| Operating revenue | Fund work from repeatable product or business cash generation | Collected revenue history, positive contribution, retention or repeat demand, and working-capital schedule | Most aligned when collection precedes or matches spend | Preserves ownership | Growth consumes more working capital than it creates | Tax, payment, refund, channel, receivable, and accounting treatment |
| Debt | Bridge a temporary cash cycle or finance an asset with downside repayment capacity | Specific use, repayment source, downside cash coverage, eligibility, collateral/covenant analysis | Provides cash, then mandatory interest and principal dates | Usually no dilution; may add guarantees, liens, covenants, or default remedies | Structural losses or missed collections make payments impossible | Current lender disclosures, terms, laws, guarantees, tax/accounting treatment, and professional review |
| Reward or preorder crowdfunding | Test and fund a deliverable offer with an addressable supporter/customer base | Audience evidence, campaign budget, production and fulfillment plan, refund/contingency reserve | Cash may be held, delayed, fee-reduced, taxed, or consumed by delivery | No securities ownership; public delivery obligations | Demand fails or successful demand exceeds delivery capacity | Current platform, consumer, marketing, privacy, tax, fulfillment, and cross-border rules |
| Securities crowdfunding | Raise regulated debt or equity from many investors | All underlying instrument gates plus eligible entity, compliant process, disclosures, records, and counsel | Timing and net proceeds depend on live rules and platform process | Debt or equity consequences plus reporting burden | Noncompliance, incomplete offering, dilution, default, or ongoing obligations | Current regulator and platform primary sources; securities and tax counsel |
| Convertible instrument | Defer some pricing decisions while accepting debt- or security-like terms | Equity-scale case, later financing logic, conversion and maturity scenarios, governance analysis, and counsel | Proceeds now; conversion, interest, maturity, or repayment effects later | Future dilution and possible control or seniority consequences | Instrument is treated as “simple” while maturity, default, cap, discount, or conversion creates risk | Current securities, entity, tax, accounting, and instrument review by qualified professionals |
| Equity | Fund a large, speed-sensitive opportunity whose milestone cannot be reached safely with less consequential sources | Demand and advantage evidence, credible scale, use of funds, scenario model, diligence readiness, dilution and governance tolerance | No scheduled principal repayment; financing may take substantial time and cost | Ownership, votes, board or consent rights, reporting, and strategic restrictions | Premature process wastes time or terms remove essential option value | Current securities/entity/tax rules, offering process, valuation support, cap table, and counsel |

For each candidate, record:

```yaml
source_option:
  name: string
  jurisdiction_and_as_of: string
  amount_range: {lower: 0, upper: 0, basis: string}
  earliest_cash_date: YYYY-MM-DD | UNKNOWN
  confidence_in_timing: high | medium | low
  eligibility_evidence: []
  use_of_funds_refs: []
  repayment_schedule: []
  dilution_scenarios: []
  governance_and_control: []
  strategic_restrictions: []
  delivery_or_refund_obligations: []
  transaction_costs: []
  downside_failure_mode: string
  current_primary_sources: []
  professional_reviews_required: []
  gate_status: PASS | FAIL | UNKNOWN
  fit: candidate | not_ready | poor_fit | rejected
```

## 6. Readiness gates and recommendations

### 6.1 Universal gates

Make every gate falsifiable. Mark `PASS`, `FAIL`, or `UNKNOWN`; never use “mostly ready.”

| Gate | Pass only when | Fail or unknown when | Evidence |
|---|---|---|---|
| `MILESTONE` | One auditable result, target date, work, cost, and risk retired are named | Funds buy undifferentiated runway or broad activity | Milestone table and work schedule |
| `ACTUALS` | Cash, restrictions, obligations, and actual collections reconcile to dated records | A material balance or obligation is guessed | Bank/accounting references |
| `CASH_TIMING` | A 13-week schedule exists when risk is near term, plus a milestone-horizon view | Annual or average figures can hide a trough | Cash schedule |
| `SCENARIOS` | Downside, base, and upside have named causal assumptions | One forecast or arbitrary haircut drives the result | Scenario register |
| `BUFFER` | The selected path preserves the minimum balance and due obligations in the required case | Any protected obligation is uncovered | Headroom and shortfall output |
| `ECONOMICS` | Unit contribution and milestone economics are credible, or the explicit experiment tests them within a capped loss | More volume deepens an unbounded loss | Pricing artifact and model |
| `NECESSITY` | The external amount equals a modeled gap after safe internal, earned, staged, and narrower paths are tested | A less consequential path reaches the same evidence milestone | Option comparison |
| `TIMING` | Supported cash-availability timing precedes the shortfall with a contingency for delay | The source would arrive after the business needs it | Current timing evidence and schedule |
| `STRATEGIC_FIT` | Repayment, dilution, control, delivery, and restrictions preserve the venture's essential advantage and founder limits | Terms or obligations destroy more option value than the funds create | Constraint and scenario analysis |
| `CURRENT_RULES` | Material live claims have current primary sources for the correct jurisdiction and date | The analysis relies on historical, secondary, or wrong-jurisdiction facts | Source register |
| `PROFESSIONAL_REVIEW` | Named qualified reviewers have reviewed or are explicitly required before the next consequential step | The recommendation depends on unresolved legal, tax, accounting, securities, or personal-finance judgment | Review register |

### 6.2 Option-specific gates

Apply the universal gates plus these tests:

- **Self-funding:** Pass only after the founder states a maximum exposure and the source is verified liquid without counting restricted or essential personal funds. Route consequential personal-finance effects to a qualified adviser.
- **Frugality:** Pass only after each cut has a start date, net saving, implementation cost, and protected-spend review.
- **Customer prepayment:** Pass only after terms, permitted use, delivery capacity, cost-to-fulfill, cash timing, refund/chargeback reserve, and current obligations are understood.
- **Services income:** Pass only after delivery capacity, collection timing, contribution, and the maximum diversion from the product milestone are explicit. Treat pipeline as a scenario until contracted and collected.
- **Operating revenue:** Pass only when collections, contribution, repeatability, and working-capital effects cover the milestone schedule in the required scenario.
- **Debt:** Pass only when the intended use matches the debt duration, all mandatory payments fit the downside schedule, collateral/covenants/guarantees are surfaced, and current terms and professional review are complete. Reject debt used only to prolong structural losses.
- **Reward or preorder crowdfunding:** Pass only when demand access, campaign economics, cash-hold timing, production, fulfillment, support, refund exposure, and current consumer/tax/platform rules are ready.
- **Securities crowdfunding:** Apply all debt or equity gates for the underlying instrument and require current regulator/platform research and securities counsel.
- **Convertible instrument:** Pass only when conversion, dilution, maturity, interest, default, priority, later-round, and no-later-round cases are modeled and reviewed. Do not treat deferring valuation as eliminating valuation risk.
- **Equity:** Pass only when serving the opportunity at the supported speed genuinely requires capital, credible customer and advantage evidence exists, the upside can support investor economics, dilution/control scenarios fit founder constraints, diligence is ready, and current legal/tax review is complete.

### 6.3 Map gates to one recommendation

| Recommendation | Issue it when | Required specificity |
|---|---|---|
| `DO NOT RAISE YET` | The capital purpose is premature, decisive evidence is cheaper to obtain first, or the model cannot support a safe financing choice | Name the failed gate and smallest evidence action |
| `BOOTSTRAP/EARN` | Verified internal savings or earned cash reaches the milestone and preserves buffer and obligations | Name sources, amounts, timing, and stop-loss |
| `PREPARE` | One source is plausible but readiness, current research, diligence, professional review, or timing work remains | Name the source, failed gates, preparation checklist, and latest safe decision date |
| `SEEK SPECIFIED CAPITAL` | Universal and option-specific gates pass and a modeled amount and timing are necessary | Name instrument/source class, amount range, cash-needed-by date, milestone, and constraints; do not contact or commit |
| `PAUSE` | No credible path covers the shortfall safely, economics are structurally weak, or an unresolved material risk makes more spending irresponsible | Name what pauses, protected obligations, preservation action, and condition for reconsideration |

Never substitute `raise now`, `talk to investors`, or `keep options open` for a recommendation.

## 7. Current-research protocol

Research whenever a live financing, financial, securities, crowdfunding, tax, legal, accounting, lender, platform, or entity fact could change eligibility, amount, timing, obligations, or risk.

1. **Set scope.** Record jurisdiction, entity type, source option, proposed use, amount range, user status, and as-of date. Do not research a generic U.S. answer for a state- or country-specific question.
2. **Use available tools.** Search when tools are available; do not finish with an unresearched live dependency. Open and inspect the strongest results instead of citing search snippets.
3. **Prefer primary sources.** Use statutes, regulator and tax-agency pages, official rules or filings, official accounting standards where accessible, official lender or platform terms and disclosures, and the user's executed governing documents. Use secondary commentary only to locate or explain a primary source and label it secondary.
4. **Check currency.** Confirm publication or update date, effective date, jurisdiction, version, thresholds, eligibility, exceptions, and whether proposed changes are final. Treat an archived or undated page as insufficient when recency matters.
5. **Capture support.** Record title, issuing body, direct URL or document path, relevant section, access date, claim supported, and limitations. Paraphrase; do not copy lengthy source text.
6. **Separate rule from judgment.** Mark what the source says, what is inferred, and what requires interpretation by a qualified professional.
7. **Resolve conflicts.** Prefer the controlling official source; preserve conflicts and mark the gate `UNKNOWN` when authority or applicability remains unclear.
8. **Require review before consequence.** Route securities offers, borrowing, guarantees, binding financing terms, ownership changes, material tax positions, accounting classifications, and consequential personal funding to qualified professionals before action.
9. **Protect data.** Store only the minimum financial detail needed for the decision. Do not place bank credentials, tax identifiers, personal account numbers, private keys, or unredacted sensitive deal documents in the artifact.
10. **Stop at analysis.** Do not contact a funder, submit an application, open a campaign, circulate an offering, sign, accept, spend, borrow, or commit.

Use this source register:

| Claim ID | Claim | Jurisdiction | Primary source and section | Issuer | Effective/updated | Accessed | Status | Professional review |
|---|---|---|---|---|---|---|---|---|
| `src-...` | Narrow live fact | Location | Direct URL/path | Authority | Date or unknown | Date | `VERIFIED`/`UNVERIFIED`/`CONFLICTED` | Reviewer/status |

If tools are unavailable, write `UNVERIFIED: current primary-source research required`, list the exact source authority and question, fail the dependent gate, and keep the recommendation at `DO NOT RAISE YET`, `PREPARE`, or `PAUSE` as the evidence warrants.

## 8. Failure modes

| Failure | Why it fails | Correct it by |
|---|---|---|
| Divide total cash by average burn | Ignore restrictions, minimum balance, seasonality, and exact due dates | Build the dated schedule and report the cash trough |
| Use annual profit as proof of survival | Ignore collection delay, inventory, capex, taxes, and early obligations | Separate recognition from cash and model working capital |
| Count all bank cash as available | Spend money restricted to taxes, customers, lenders, or another purpose | Schedule restrictions and allowed releases |
| Count pipeline, bookings, or an unsigned facility | Convert uncertain events into fake liquidity | Keep them in supported or assumed scenarios until binding and collected/drawable |
| Smooth lumpy cash into a month | Hide a payroll, tax, inventory, or debt default inside an average | Use a rolling 13-week or daily view |
| Make downside a cosmetic haircut | Miss the causal event that changes timing or cost | Stress named drivers independently |
| Probability-weight away failure | Let a favorable average conceal an unacceptable shortfall | Retain and decide against the unweighted downside |
| Add contingency twice | Inflate the need and obscure which risk is covered | Maintain the contingency register and one inclusion point |
| Use financing proceeds to prove financing need is safe | Make the model circular | Calculate the pre-new-financing gap first, then add a post-source case |
| Raise for “runway” | Detach money from evidence and spending discipline | Define milestone, work, evidence, and stop-loss |
| Cut the largest expense automatically | Harm critical people, quality, safety, compliance, or delivery | Protect required spend and test total consequence |
| Use debt for structural losses | Create mandatory payments without a repayment engine | Redesign, earn, raise risk-bearing capital only if justified, or pause |
| Treat prepayment as free cash | Ignore delivery liability, refund risk, taxes, and restrictions | Model cost-to-fulfill and protected reserves |
| Treat a successful campaign as pure demand validation | Confuse promotion, novelty, and backer interest with repeatable economics | Measure delivery, refunds, repeat behavior, and contribution |
| Call a convertible instrument simple | Hide maturity, default, conversion, dilution, and later-round outcomes | Model every path and require counsel |
| Prefer equity because no payment is scheduled | Ignore dilution, governance, reporting, process cost, and strategic restrictions | Compare total consequences with earned and debt paths |
| Start the process at the cash-out date | Assume money closes instantly | Research lead time and preserve a delay buffer |
| Reuse historical financing rules or amounts | Apply stale or wrong-jurisdiction facts | Research current primary sources and record as-of dates |
| Ask for every possible financial detail | Delay the decision after the controlling uncertainty is known | Ask one question at a time and stop when the gate is decidable |
| End with “explore funding” | Leave no executable action or owner | Name one action, owner, deadline/trigger, and completion evidence |

## 9. Worked examples

Use these invented patterns to test reasoning. Do not treat their amounts, industries, or decisions as defaults.

### Example A: profitable year, earlier cash failure

Assume bank cash of `$140k`, restricted cash of `$20k`, and a minimum unrestricted balance of `$35k`. Start with `$120k` unrestricted and only `$85k` above the minimum. Assume weekly collected inflows of `$5k`, paid operating outflows of `$15k`, a `$25k` milestone payment in week 4, and a supported `$60k` customer collection in week 8.

Calculate the pre-collection unrestricted path: `$110k`, `$100k`, `$90k`, `$55k`, `$45k`, `$35k`, then `$25k`. Record week 7 as the first shortfall because cash drops below the minimum before the week-8 collection. Do not let expected annual profit erase that date.

If a proposed `$30k` customer prepayment would arrive in week 5, model it only in the appropriate scenario until terms, delivery costs, restrictions, and collection are supported. Choose `PREPARE` for that specified prepayment path when those gates remain open. Set the next action to verify the customer terms and append the cash date, delivery reserve, and source evidence; do not send the request or accept money.

### Example B: services fund the learning milestone

Assume a small software team needs a bounded usability and payment experiment, not a full self-service platform. A founder can deliver a tool-assisted service using existing skills, and two current customers have paid for comparable work. Model service delivery time, collection dates, contribution, and the maximum product-work diversion.

Choose `BOOTSTRAP/EARN` when the downside schedule shows that collected service cash funds the experiment and preserves the minimum balance. Reject the path if bespoke work consumes the same people needed for the milestone or if pipeline, rather than collected or well-supported contracted cash, is doing the funding work.

### Example C: debt does not repair structural loss

Assume every additional order has negative contribution and the base and downside cases both consume cash before debt service. A loan increases opening cash but adds mandatory payments without changing the loss engine.

Reject debt. Choose `DO NOT RAISE YET` if a capped price, scope, or delivery experiment can test a credible correction. Choose `PAUSE` if no configuration has a credible positive contribution or safe experiment. Do not recommend credit merely because the shortfall is close.

### Example D: equity case is plausible but not ready

Assume customer and technical evidence support a large, time-sensitive opportunity, and internal or earned paths cannot fund the required regulated production milestone quickly enough. The downside gap and amount range are modeled, but current securities research, dilution cases, governance limits, diligence files, and counsel review are incomplete.

Choose `PREPARE`, not `SEEK SPECIFIED CAPITAL`. Name equity as the candidate, list the failed gates, and set the latest safe decision date from the cash schedule. Advance to `SEEK SPECIFIED CAPITAL` only after the gates pass; never contact investors from this skill.

## 10. Artifact template

Create or update `.icstack/artifacts/capital-and-runway.md` with this structure. Adapt table length, but retain every decision field. Keep the evidence, assumption, experiment, decision, and handoff logs canonical; summarize and cite them here.

```markdown
# Capital and runway

## Record

- Venture:
- Entity and jurisdiction:
- As of:
- Currency / timezone:
- Model version / prior version:
- Forecast horizon:
- Cash resolution: daily / rolling 13-week / monthly
- Owner:

## Status and decision

- STATUS: done / done with concerns / blocked / needs context
- DECISION: DO NOT RAISE YET / BOOTSTRAP/EARN / PREPARE / SEEK SPECIFIED CAPITAL / PAUSE
- Specified source, if any:
- Decisive gate:
- One-sentence rationale:
- Condition that would change the decision:

## Next evidence milestone

- Definition:
- Completion evidence:
- Target date: downside / base / upside
- Customer, technical, and economic uncertainties reduced:
- Opportunity or strategic option unlocked:
- Stop-loss:
- Post-milestone decision owner:

### Work and use of funds

| Work package | Owner | Cash date | Base cost | Downside cost | Evidence produced | Reversible first step | Dependency |
|---|---|---|---:|---:|---|---|---|

## Evidence state

### Strongest supporting evidence

- Evidence ID — type — claim — source/date

### Strongest conflicting evidence

- Evidence ID — type — claim — source/date

### Unknowns that can reverse the decision

| Unknown | Affected model line or gate | Resolution action | Owner | Needed by |
|---|---|---|---|---|

## Current cash position

| Item | Amount | As of | Restriction or basis | Source |
|---|---:|---|---|---|
| Bank cash | | | | |
| Restricted cash | | | Permitted use and release | |
| Unrestricted cash | | | `bank - restricted` | |
| Minimum unrestricted balance | | | Payroll/supplier/covenant/buffer | |
| Usable headroom | | | `unrestricted - minimum` | |

### Committed and contingent obligations

| Obligation | Due date | Amount | Binding/expected/contingent | Deferrable? | Restricted cash eligible? | Consequence/source |
|---|---|---:|---|---|---|---|

## Cash timing model

### Recognition-to-cash bridge

| Revenue or cost item | Recognition date | Invoice/payment date | Expected cash date | Amount | Actual/committed/forecast | Collection/payment evidence |
|---|---|---|---|---:|---|---|

### Rolling 13-week schedule when near-term risk is material

| Week ending | Opening bank cash | Operating inflows collected | Operating outflows paid | Investing flows | Financing flows | Ending bank cash | Ending restricted | Ending unrestricted | Minimum | Headroom | Milestone event |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|

### Scenario summary

| Output | Downside | Base | Upside |
|---|---:|---:|---:|
| Lowest unrestricted cash | | | |
| Cash-trough date | | | |
| First shortfall date | | | |
| Peak pre-financing gap | | | |
| Milestone date | | | |
| Milestone cash cost | | | |
| Ending cash at milestone | | | |
| Ending cash at horizon | | | |
| Rough runway ratio, if meaningful | | | |

### Scenario assumptions and sensitivities

| Assumption | Downside | Base | Upside | Evidence/owner/as-of | Confidence | Decision sensitivity |
|---|---|---|---|---|---|---|

## Contingency

| Risk | Trigger | Cash/timing impact | Already in scenario? | Reserve added | Mitigation | Owner |
|---|---|---|---|---:|---|---|

- Where contingency is included:
- Double-count check:

## Capital need

- Peak gap, base:
- Peak gap, downside:
- Contingency not already modeled:
- Current-source transaction costs:
- Verified nonfinancing actions:
- Supported amount range and basis:
- Cash-needed-by date:
- Latest safe process-start date and evidence:
- Post-source downside cash trough:

## Funding-source comparison

| Source | Amount/timing | Eligibility evidence | Cash cost/repayment | Ownership/control | Delivery/restrictions | Downside failure | Current research | Gate/fit |
|---|---|---|---|---|---|---|---|---|
| Self-funding | | | | | | | | |
| Frugality/deferral | | | | | | | | |
| Customer prepayment | | | | | | | | |
| Services income | | | | | | | | |
| Operating revenue | | | | | | | | |
| Debt | | | | | | | | |
| Reward/preorder crowdfunding | | | | | | | | |
| Securities crowdfunding | | | | | | | | |
| Convertible instrument | | | | | | | | |
| Equity | | | | | | | | |

## Readiness gates

| Gate | PASS/FAIL/UNKNOWN | Falsifiable test | Evidence | What changes the result | Owner |
|---|---|---|---|---|---|
| MILESTONE | | | | | |
| ACTUALS | | | | | |
| CASH_TIMING | | | | | |
| SCENARIOS | | | | | |
| BUFFER | | | | | |
| ECONOMICS | | | | | |
| NECESSITY | | | | | |
| TIMING | | | | | |
| STRATEGIC_FIT | | | | | |
| CURRENT_RULES | | | | | |
| PROFESSIONAL_REVIEW | | | | | |
| OPTION-SPECIFIC | | | | | |

## Current primary-source research

| Claim | Jurisdiction | Primary source/section | Issuer | Effective or updated | Accessed | Status | Limitation |
|---|---|---|---|---|---|---|---|

## Professional review

| Question | Qualified reviewer needed | Status | Must be completed before | Artifact or response reference |
|---|---|---|---|---|

> This artifact supports planning. It is not legal, securities, tax, accounting, investment, or personalized financial advice. Do not offer securities, borrow, guarantee, change ownership, accept binding terms, or take another consequential action without the required current research, user authority, and qualified review.

## Rejected paths

| Path | Rejection rule | Evidence | Reconsider only if |
|---|---|---|---|

## Recommendation

- Recommendation:
- Specified path:
- Amount range and cash date, if supported:
- Why this path fits the milestone:
- Strongest contrary evidence:
- Reversal condition:

## One real next action

- Action:
- Owner:
- Date or trigger:
- Completion evidence:
- Explicitly out of scope: contacting, spending, borrowing, offering, signing, accepting, or committing

## Handoff

- Recipient: exactly one specialist, execution owner, user, or qualified professional
- Artifact: `.icstack/artifacts/capital-and-runway.md`
- Evidence IDs:
- Open assumptions:
- Decision/work required:
- Completion condition:

## Change log

| Date | Model version | What changed | New evidence | Decision impact | Author |
|---|---|---|---|---|---|
```
