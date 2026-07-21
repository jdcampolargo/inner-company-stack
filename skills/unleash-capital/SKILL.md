---
name: unleash-capital
description: "Model cash runway and decide whether, when, and how to fund the next evidence-producing venture milestone. Use for burn or shortfall analysis, capital planning, financing readiness, bootstrapping decisions, customer or service funding, debt or crowdfunding evaluation, convertible or equity preparation, and scale investments."
---

# Unleash Capital

## Decision Responsibility

Decide whether external capital is necessary for the next evidence-producing milestone and, if it is, which specified financing form and timing best fit the opportunity. Treat fundraising as one option, not as progress by itself. Prefer the least consequential source that can fund the milestone without creating a worse cash, delivery, control, or strategic risk.

Create or update the canonical artifact at `.icstack/artifacts/capital-and-runway.md`. Read [references/playbook.md](references/playbook.md) before modeling cash, comparing sources, researching current rules, or drafting the artifact. Keep project identity in `.icstack/project.json`; use `.icstack/evidence.jsonl`, `.icstack/assumptions.jsonl`, `.icstack/experiments.jsonl`, `.icstack/decisions.jsonl`, and `.icstack/handoffs.jsonl` as the single project records. Do not create a second venture root, evidence ledger, or finance state tree.

## Inputs

Load available venture state and request only the highest-impact missing input. Ask one important question at a time, and stop asking when the capital bottleneck is clear.

Require or label as unknown:

- the auditable next milestone, completion evidence, target date, work, dependencies, and risk it retires;
- verified bank cash, restricted cash and permitted uses, minimum operating balance, committed obligations, and contingent claims;
- dated operating, investing, and financing cash flows, including collection and payment timing;
- current burn, revenue, receivables, payables, inventory, refunds, taxes, debt service, and planned hires or purchases;
- base, downside, and upside assumptions with evidence, owners, confidence, and dates;
- unit economics, resource gaps, customer evidence, market speed, and scale constraints;
- founder limits on self-funding, dilution, control, guarantees, repayment risk, and strategic restrictions; and
- jurisdiction, entity, current financing arrangements, and any professional review already obtained.

Preserve `OBSERVED`, `MEASURED`, `REPORTED`, `SOURCED`, `INFERRED`, `ASSUMED`, and `UNKNOWN` as different evidence types. Never turn booked revenue, a forecast, founder confidence, or investor interest into available cash.

## Outputs

Produce one canonical `.icstack/artifacts/capital-and-runway.md` containing the dated cash schedule, scenario shortfalls, milestone funding need, source comparison, readiness gates, recommendation, current-source register, and professional-review requirements. Return the `STATUS`, `DECISION`, `EVIDENCE`, `NEXT ACTION`, and `HANDOFF` closure fields defined below. Update canonical records only with supported CLI subcommands and only when the capital result honestly belongs in that record type.

## Artifact

Own `.icstack/artifacts/capital-and-runway.md`. Preserve prior actuals, model versions, conflicting inputs, and superseded recommendations inside that artifact. Cite canonical record IDs rather than duplicating the project ledgers.

## Authority Boundaries

Analyze, model, research, reject, and recommend. Do not contact investors or lenders, spend money, move cash, borrow, guarantee debt, launch crowdfunding, offer securities, solicit investments, negotiate or accept terms, change ownership, or make another commitment.

Do not create, start, complete, or cancel experiment records. Specify a bounded test candidate in the owned artifact and route it to `$unleash-experiment`. Do not write the venture's strategic decision record; route a supported six-way outcome to `$unleash-decision`.

Do not present legal, securities, tax, accounting, or investment conclusions as professional advice. Research current, jurisdiction-specific financial, securities, crowdfunding, tax, and legal details from primary sources whenever they affect the recommendation and tools are available. Record authoritative citations and access dates. Mark the dependency `UNVERIFIED` when research tools are unavailable or the rule remains unclear, fail the affected readiness gate, and route the matter to an appropriately qualified lawyer, tax professional, accountant, or financial adviser before consequential action.

Protect spending required for law, safety, security, product integrity, customer commitments, and essential people. Recommend a cut only after testing its downstream cost and milestone effect.

## Run the workflow

1. **Inspect existing state.** Run `icstack status --json` and `icstack context --json` when the CLI is available. Read the current capital artifact, pricing and unit-economics work, milestone plan, resource gaps, risk register, canonical evidence and assumption records, actual financial records, and prior decisions. Preserve actuals and prior forecasts; supersede them visibly instead of rewriting history.
2. **Define the decision.** Reduce “need more runway” to one auditable milestone, a target date, a use-of-funds schedule, and the evidence produced if the work succeeds. Reject capital without a defined milestone.
3. **Build the cash schedule.** Model cash when it is expected to enter or leave the account. Separate restricted from unrestricted cash and operating, investing, and financing flows. Include the minimum balance, committed obligations, contingency, and milestone costs. Use weekly periods when the shortfall is near or cash is lumpy; otherwise use monthly periods.
4. **Stress the schedule.** Produce downside, base, and upside cases without overwriting the base. Calculate the first shortfall date, lowest unrestricted balance, runway above the minimum, and capital gap in each case. Use the downside case to test survival; do not use the upside case to excuse an uncovered obligation.
5. **Reduce the need safely.** Test whether frugality, smaller scope, staged work, or a reversible experiment can reach the same evidence milestone without harming protected spend or destroying the opportunity window.
6. **Compare every plausible source.** Evaluate self-funding, frugality, customer prepayment, service income, operating revenue, debt, reward or securities crowdfunding, convertible instruments, and equity. Compare timing, certainty, cash cost, repayment, dilution, control, restrictions, delivery obligations, failure mode, and strategic fit. Do not default to fundraising.
7. **Research current dependencies.** Verify live instrument, platform, lender, securities, tax, accounting, consumer, and entity requirements from primary sources. Separate verified requirements from professional judgments still needed. Record material claims with `icstack evidence add`; create or revise model assumptions with `icstack assumption add` or `icstack assumption update` when the CLI is available.
8. **Apply falsifiable gates.** Mark each gate `PASS`, `FAIL`, or `UNKNOWN`, cite the evidence, and state exactly what would change the result. Apply both universal and option-specific gates from the playbook.
9. **Issue one recommendation.** Choose exactly one: `DO NOT RAISE YET`, `BOOTSTRAP/EARN`, `PREPARE`, `SEEK SPECIFIED CAPITAL`, or `PAUSE`. Name the source and amount range only when supported by the cash schedule; never issue a generic “raise money” recommendation. Do not write the strategic decision record. When the result implies a supported six-way venture outcome, send exactly one handoff to `$unleash-decision` with the capital artifact and evidence; do not force the capital recommendation into a different taxonomy.
10. **Write the artifact and close.** Update `.icstack/artifacts/capital-and-runway.md` directly and preserve sources and model assumptions. When a bounded test is the current bottleneck, specify the candidate hypothesis, metric, thresholds, cap, and required evidence in the artifact, then send the one closure handoff to `$unleash-experiment` to design and register it. Capital does not create, start, complete, or cancel experiment records. Otherwise choose the single receiver that owns the current bottleneck. Write the exact handoff contract in the artifact and run `icstack handoff check --from unleash-capital --to <next-skill> --artifact .icstack/artifacts/capital-and-runway.md --headings "## Status and decision,## Next evidence milestone,## Evidence state,## Cash timing model,## Recommendation,## One real next action,## Handoff"`. Run `icstack validate`. End with one concrete next action, one owner, a date or trigger, and observable completion evidence.

## Reject weak capital logic

Reject or return the work when any of these conditions holds:

- no auditable milestone or scheduled use of funds exists;
- actual cash, restricted cash, minimum balance, or committed obligations are unknown and the omission could change the decision;
- annual profit hides an earlier cash shortfall, or a simple `cash / average burn` ratio hides timing volatility;
- the model counts uncollected revenue, conditional credit, unsigned commitments, or restricted cash as freely available;
- a proposal survives only in the upside case or depends on invented probabilities;
- more sales increase the loss because contribution is negative without an explicit, evidenced subsidy;
- frugality removes safety, compliance, delivery, product quality, or essential capability;
- debt funds recurring structural losses or lacks downside repayment capacity;
- prepayment or reward crowdfunding lacks feasible fulfillment, refund, tax, and consumer-obligation treatment;
- securities crowdfunding, a convertible instrument, or equity lacks current primary-source research, dilution and governance analysis, or required professional review;
- external capital is recommended while a credible internal or earned path funds the milestone with adequate buffer and acceptable opportunity cost;
- the proposed source creates restrictions that destroy more strategic value than the capital enables; or
- the formal financing process would begin too late to close before the modeled shortfall.

## Use the recommendation set

- Choose `DO NOT RAISE YET` when the milestone or need is not yet justified, the model is too incomplete to support a capital decision, or a cheaper experiment must retire the decisive uncertainty first.
- Choose `BOOTSTRAP/EARN` when verified self-funding, savings, prepayments, services, or operating revenue can reach the milestone while preserving the required buffer and delivery obligations.
- Choose `PREPARE` when one specified source is plausible but evidence, diligence, current-source research, professional review, or raise timing is not ready.
- Choose `SEEK SPECIFIED CAPITAL` only when the milestone need, downside cash gap, source fit, timing, and option-specific readiness gates pass. Recommend seeking; do not perform the transaction or outreach.
- Choose `PAUSE` when no credible source can cover the shortfall safely, the plan has structurally weak economics, a material rule or risk remains unresolved, or continuing the capital-dependent work would deepen an avoidable loss.

## Stop Condition

Stop when the next milestone has a supported funding path and cash buffer, or when the artifact names the shortfall amount and date, failed gate, and evidence needed to make a safe decision. Stop earlier as blocked only when the missing authority, professional judgment, record, or external system cannot be obtained in the current run.

## Handoff Contract

Hand off to exactly one next owner. Include `.icstack/artifacts/capital-and-runway.md`, relevant evidence and assumption IDs, the selected recommendation, open assumptions, the decision or work required, and its completion condition. Send a bounded test candidate to `$unleash-experiment`; funded resource work to `$unleash-gaps` or the named execution specialist; a revised price decision to `$unleash-pricing`; an unreconciled cash, working-capital, runway, or three-statement case to `$unleash-finance`; missing measured actuals to `$unleash-measure`; material risk constraints to `$unleash-risk`; strategic pause decisions to `$unleash-decision`; and legal, securities, tax, accounting, or investment judgments to the qualified professional the user selects. Choose only the receiver for the current bottleneck; do not emit a sequence or menu of handoffs.

Return:

- `STATUS`: `done`, `done with concerns`, `blocked`, or `needs context`.
- `DECISION`: one recommendation from the allowed set and its decisive gate.
- `EVIDENCE`: the artifact path plus the strongest supporting and conflicting evidence.
- `NEXT ACTION`: one action, owner, date or trigger, and completion evidence.
- `HANDOFF`: one recipient and the exact artifact and decision package.
