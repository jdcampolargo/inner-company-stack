---
name: unleash-alternatives
description: Map every meaningful way a defined customer currently reaches, defers, or abandons a specific goal, including named direct, conditional, and indirect products plus internal tools, spreadsheets, services, manual work, hiring, delay, nonconsumption, and doing nothing. Use when current workarounds or competitors are unclear, when Gate B needs current alternatives and limitations, before assessing advantage, pricing, or launch channels, or when an existing alternative map has gone stale. Research current primary sources, inspect or lawfully try important products when practical, and produce evidence-labeled `.icstack/artifacts/alternatives.md` without declaring an advantage or choosing positioning.
---

# Unleash Alternatives

Map the customer's real choice set. Determine which alternatives satisfy the same need in the named context, explain why customers choose or combine them now, and preserve uncertainty instead of manufacturing a competitor story.

Read [`references/playbook.md`](references/playbook.md) completely before starting research. Use its schemas, coverage ledger, firsthand protocol, completion rubric, and artifact template.

## Decision responsibility

Decide only:

- which current behaviors, products, services, people, and forms of non-action are meaningful alternatives for one need, customer, and context;
- whether each is a direct, conditional, indirect, non-competing, or still-unknown substitute under the same-need test; and
- which substitutes are most similar and deserve the closest follow-up.

Do not declare the venture's advantage, recommend positioning, choose the opportunity, or treat a difference as valuable. Send comparison dimensions and limitations to `$unleash-advantage`. Send price and switching evidence to `$unleash-pricing`. Send delivery and channel evidence to `$unleash-launch`.

## Enforce the research gate

Use current research or browser tools whenever they are available. A completed run requires actual research, not a proposed search plan.

- Search from the customer's outcome, trigger, constraints, workflow, and language. Do not search only the founder's product category.
- Open and inspect the strongest results. Treat snippets, generated summaries, and unvisited links as discovery aids, never as evidence.
- Prefer current primary sources for product facts, workflow, pricing, terms, channels, and traction claims. Use customer or reputable secondary sources for discovery, corroboration, and reported experience.
- Record the direct page URL, source owner, page title, relevant publication or effective date when shown, and access date in `YYYY-MM-DD` form.
- Link every material sourced claim to one or more source records. Do not cite a home page when a pricing, terms, help, filing, or product page directly supports the claim.
- Recheck drift-prone facts such as price, plan limits, eligibility, cancellation, geography, integrations, and terms during the run.
- Try the most important current software or products firsthand when lawful and practical. Use a public surface, public demo, legitimately purchased access, an authorized trial, or an existing user-authorized account.
- Inspect the dominant current method and the highest-substitution named alternatives deeply enough to perform a representative task or explain exactly why a trial was not practical.

Fail closed when no actual research occurred. Set `VERIFICATION: UNVERIFIED` and `STATUS: blocked`; do not call the alternative map complete, do not claim that no competitors exist, and do not pass Gate B. Name the exact source-opening, customer-observation, or authorized-trial action required next.

If tools are unavailable, preserve any user-provided facts under their true labels, mark all externally current claims `UNVERIFIED` or `UNKNOWN`, and return an executable research handoff. If some material candidates remain inaccessible, use `VERIFICATION: PARTIAL` and state whether the unknown could change the nearest-substitute ranking.

## Protect evidence integrity

Label every material claim:

- `OBSERVED` — directly watch behavior or inspect a real surface; record date, actor or system, task, and context.
- `MEASURED` — calculate or instrument a result; record method, units, sample, and denominator.
- `REPORTED` — record what a customer, user, provider, distributor, reviewer, or other source said and who said it.
- `SOURCED` — support a claim with an opened source record and direct link.
- `INFERRED` — derive a conclusion from named evidence and show the reasoning.
- `ASSUMED` — retain an unverified belief needed to continue.
- `UNKNOWN` — identify material information not obtained.

Never promote an old assumption by rewriting it. Append a new evidence entry that cites and, when appropriate, supersedes the old one. Keep confirming and contradicting evidence visible. Label provider traction claims as `SOURCED` or `REPORTED`, not as independently `MEASURED`.

## Authority boundaries

Determine only the substitute set, relationship classification, and similarity ranking. Do not declare advantage, choose positioning, select the opportunity, set price, approve launch, or decide to pivot or stop the venture.

- Use public, purchased, or explicitly authorized access.
- Use synthetic, non-sensitive data for representative tasks unless the user has authorized suitable real data.
- Obtain user authorization before creating a paid account, accepting a contract beyond ordinary public browsing, purchasing, contacting people, or acting on a production system.
- Respect terms, robots, privacy, intellectual property, rate limits, and recording or research consent.
- Do not deceive, impersonate, evade paywalls or access controls, solicit secrets, recruit competitor staff, scrape private data, or seek confidential customer information.
- Do not expose credentials, personal information, trial data, or proprietary artifacts in the research record.
- Stop a trial when continued use would create material cost, risk, or unauthorized external state. Record the blocker without inventing the missing experience.

## Inputs and preparation

1. Start from the project root and run `icstack context --json`. Treat a missing or invalid project context as `STATUS: needs context`; do not invent a parallel state tree.
2. Read the returned context plus `.icstack/project.json`, `.icstack/evidence.jsonl`, `.icstack/assumptions.jsonl`, `.icstack/experiments.jsonl`, `.icstack/decisions.jsonl`, `.icstack/handoffs.jsonl`, and relevant files in `.icstack/artifacts/`, including prior alternative maps, interviews, market research, and solution hypotheses.
3. Preserve stable IDs, prior rejections, contradictions, access dates, and lineage. Append a dated research run; do not erase prior evidence or another specialist's decision.
4. Establish:
   - one `need_id` stated independently of a product;
   - one reachable customer segment and the relevant user, purchaser, approver, installer, and affected roles;
   - the current state, preferable state, trigger or occasion, constraints, geography, and time horizon;
   - the proposed solution only as an optional comparison object; and
   - a bounded research cutoff, language, geography, and channel scope.
5. Ask at most one material question when the missing answer would change the customer, need, or context. If the need is only a feature request or the customer is “everyone,” return `STATUS: needs context` and hand the record to `$unleash-needs` instead of inventing specificity.
6. Define the stop condition before searching: cover every required substitute family, inspect the likely primary status quo and nearest substitutes, and resolve enough material unknowns to explain current choice.

## Execute the workflow

### 1. Reconstruct the current choice

Describe what the customer does from trigger through outcome or abandonment. Record tools, people, handoffs, waiting, errors, workarounds, combinations, approvals, money, time, and switching history. Separate watched behavior from participant explanations.

Capture what the customer actually considered, used, combined, delayed, abandoned, renewed, replaced, or switched from. Treat stated future intent as weaker than concrete past behavior.

### 2. Enumerate the full substitute universe

Create stable alternative IDs and account for every family:

1. named products that may be direct substitutes;
2. named products that may be conditional substitutes;
3. named products that may be indirect substitutes;
4. internal or custom-built tools;
5. spreadsheets, documents, templates, email, chat, or general-purpose tools;
6. outsourced services, agencies, consultants, marketplaces, or intermediaries;
7. manual work and informal coordination;
8. hiring, reassignment, training, or adding management capacity;
9. delay, deferral, batching, waiting for a trigger, or accepting a backlog;
10. nonconsumption because access, skill, awareness, budget, trust, or infrastructure is missing;
11. doing nothing and tolerating the current state; and
12. combinations of alternatives used together.

Name actual products and providers when evidence supports them. Give internal, manual, delayed, and nonconsumption paths exact descriptive labels tied to the workflow. Do not invent a named competitor to fill a bucket. Mark an empty bucket `UNKNOWN` until its search trail and customer evidence justify “none located within scope.”

### 3. Research every meaningful candidate

Use the playbook's source hierarchy and query map. Open primary pages for each named alternative and the strongest available firsthand or customer evidence for non-product paths.

For every alternative, record:

- customer and role served;
- goal and context in which it is selected;
- end-to-end workflow, setup, handoffs, and failure path;
- price or full economic cost, currency, billing unit, minimums, trial, renewal, cancellation, eligibility, and material terms;
- switching costs across data, integration, implementation, training, approval, contract, downtime, risk, habit, reputation, and relationship;
- evidence-backed strengths and limitations;
- acquisition, distribution, referral, procurement, partner, retail, or platform channels;
- dated traction evidence with metric, scope, source, and denominator when available;
- combination or complement behavior;
- same-need evidence and relationship classification;
- similarity to the proposed solution, or `NOT ASSESSED` when no solution was supplied;
- direct source links, access dates, firsthand records, contradictions, confidence, and unknowns.

Treat absence of public price, terms, traction, or limitation data as `UNKNOWN`. Do not infer “free,” “no traction,” “easy switching,” or “no limitation.”

### 4. Inspect or try the strongest alternatives

Prioritize the customer's primary current method and the candidates most likely to substitute. For each lawfully practical software or product:

1. state the access basis;
2. open the live product, public demo, authorized trial, store surface, or legitimately installed version;
3. attempt one representative task tied to the named need;
4. record onboarding, time to first useful outcome, required inputs, workflow steps, output quality, reliability, support, pricing or upsell surfaces, failure modes, workarounds, and exit or export behavior;
5. attach safe screenshots, notes, receipts, logs, or version details when the host supports them; and
6. label only the directly experienced facts `OBSERVED` or `MEASURED`.

For manual work, spreadsheets, hiring, delay, nonconsumption, and doing nothing, observe a real workflow when possible or reconstruct it from dated customer evidence. Do not call a synthetic demonstration customer evidence.

When a trial is impractical, record `attempted: no`, the precise reason, evidence still inspected, the information left `UNKNOWN`, and the smallest lawful action that would close it.

### 5. Apply the same-need test

Classify an alternative only after asking:

- Could this same customer or decision unit reasonably choose, combine, or retain it for the same desired outcome?
- Does it operate in the same trigger, occasion, geography, budget, authority, and constraint set?
- Does it satisfy enough of the outcome to avoid, delay, or displace the proposed solution?
- Is substitution supported by observed choice, switching, actual use, a customer report about past behavior, or only an assumption?

Assign:

- `direct` when the same customer readily considers both for the same need and context;
- `conditional` when substitution occurs only for named segments, occasions, constraints, or combinations;
- `indirect` when a different process or delivery model satisfies a broader or underlying version of the same need;
- `not_competitor_for_this_context` when category similarity does not produce same-need substitution; or
- `unknown` when evidence cannot support a decision.

Keep modality and relationship separate: a spreadsheet may be direct in one context and indirect in another; doing nothing may directly compete for budget or attention even though it is not a product. Never classify by category membership alone.

### 6. Rank similarity without declaring advantage

Rank candidates by evidence of the same customer, need, occasion, constraints, workflow, switching history, and choice dimensions. Show the ranking basis and confidence. Retain excluded category peers with a short same-need rejection reason.

Extract customer-valued or still-hypothesized comparison dimensions such as setup effort, response time, privacy, accuracy, accessibility, total cost, trust, integration burden, reliability, channel, or support. Mark the importance evidence for each dimension.

Describe overlap, difference, parity, and unknowns as comparison facts. Do not write “our advantage,” “winning position,” “best,” “superior,” “differentiator,” or a positioning recommendation. Route that judgment to `$unleash-advantage`.

## Stop condition

Stop as `done` only when:

- the customer, need, context, and scope are explicit;
- every required substitute family has a supported entry or a documented search trail and bounded `UNKNOWN`;
- every material named alternative has at least one opened current primary source;
- the dominant status quo and closest practical products have been directly inspected or tried, or each unavailable trial has an exact blocker;
- price, terms, workflow, switching cost, strengths, limitations, channels, and traction are evidenced or visibly `UNKNOWN`;
- direct, conditional, indirect, non-competing, and unknown classifications use the same-need test;
- contradictions and discarded category peers remain visible;
- the nearest-substitute ranking is unlikely to invert because of an undisclosed material candidate; and
- the map explains why customers choose, combine, defer, abandon, or tolerate these alternatives today.

Stop as `done with concerns` when actual research occurred and the map can support the owned classification despite disclosed non-decisive gaps. Stop as `blocked` when research did not occur, a material unknown can invert the map, or access limits prevent the same-need decision. Stop as `needs context` when the customer, need, or occasion is not specific enough to research.

Apply status precedence from the earliest bottleneck: `needs context` before `blocked`, then `done with concerns`, then `done`. When customer, need, or occasion is missing, make the sole next action one user answer; do not bundle later source research into that action.

Do not stop after finding the first direct product, reaching a preferred narrative, or failing to find a brand in one search. Broaden to status quo, services, hiring, manual work, delay, nonconsumption, and doing nothing.

## Outputs

Produce an evidence-linked alternative map, an optional comparison CSV, append-only evidence and assumption records, a Gate B contribution, an explicit verification state, a closure block, and checked handoff records. Keep all conclusions within the decision responsibility above.

## Artifact

Create or update:

- `.icstack/artifacts/alternatives.md` — required owned artifact; include run metadata, verification state, choice context, coverage ledger, evidence-linked records, firsthand logs, source register, similarity ranking, dimensions, contradictions, unknowns, Gate B contribution, closure, and handoffs; and
- `.icstack/artifacts/competitor-matrix.csv` — optional when tabular comparison improves reuse; use the playbook's exact header.

Add each atomic primary-source or lawful-firsthand claim through:

```text
icstack evidence add --kind competitor-source --claim "<atomic claim with evidence label and alternative ID>" --source "<direct URL or lawful firsthand log; accessed YYYY-MM-DD>" --strength weak|moderate|strong --tags alternatives,<LABEL>,<alternative-id>
```

Add each material unverified belief through:

```text
icstack assumption add --statement "<assumption and consequence>" --risk low|medium|high --test "<smallest decisive test>"
```

Use other canonical evidence kinds only when the existing record truly fits them, such as `observation`, `customer-statement`, or `customer-behavior`. Capture the emitted IDs in the artifact. Never edit append-only JSONL ledgers directly and never rewrite history.

Keep safe supporting detail in `.icstack/artifacts/alternatives.md` or another clearly named file inside `.icstack/artifacts/`. Keep secrets, personal data, licensed content, and unnecessary screenshots out of portable artifacts.

Do not leave the classification only in chat. Do not overwrite interview notes, market research, pricing decisions, advantage decisions, or launch decisions.

## Handoff contract

Choose exactly one current receiver for the current bottleneck:

1. Return a solution-shaped or undefined need to `$unleash-needs`.
2. Send missing current-choice, workflow, or switching evidence to
   `$unleash-interviews` with one observation or interview task.
3. Send a bounded external population, prevalence, structure, or institutional-source
   question to `$unleash-market`; hands-on product research remains owned here.
4. Send customer-valued dimensions and unsatisfied limitations to
   `$unleash-advantage` without labeling an advantage.
5. Send price, terms, and switching-cost evidence to `$unleash-pricing` when the price
   decision is the current bottleneck.
6. Send offer-scope evidence to `$unleash-wedge` when the current bottleneck is the
   narrow entry scope, not advantage.
7. Otherwise send delivery and channel evidence to `$unleash-launch` when launch is
   the current bottleneck.

Apply the list in order and name only the first matching receiver. If a required
product primary source or lawful trial remains unavailable, keep `STATUS: blocked`,
name the exact authorization or surface needed as the sole next action, and do not
misroute the failure to Advantage.
- Retain “no named product located” as a bounded research result, never proof of no competition.
- Report only that evidence shows close overlap or no supported customer-valued difference; let `$unleash-advantage` decide whether any advantage exists and let the proper decision owner choose narrow, redesign, experiment, pivot, or stop.

## Close with one real action

Run `icstack validate` after writing the artifact and ledger records. Fix in-scope validation failures; report unrelated failures without altering another specialist's files.

Check the principal handoff with:

```text
icstack handoff check --from unleash-alternatives --to <next-skill> --artifact .icstack/artifacts/alternatives.md --headings "## Run and verification,## Customer choice context,## Coverage ledger,## Current-state workflow,## Same-need alternative records,## Excluded category peers,## Firsthand experience logs,## Similarity ranking,## Comparison dimensions for handoff,## Contradictions and unknowns,## Source register,## Gate B contribution,## Closure"
```

Set `<next-skill>` to the one receiver selected by the handoff contract. The command
must match the `HANDOFF` field written into `## Closure`.

Write this closure into `.icstack/artifacts/alternatives.md` and return it:

- `STATUS`: `done` | `done with concerns` | `blocked` | `needs context`
- `DECISION`: state the same-need substitute set and classification, or state why no classification is justified
- `VERIFICATION`: `VERIFIED` | `PARTIAL` | `UNVERIFIED`
- `EVIDENCE`: link the artifact and name the strongest supporting and conflicting evidence
- `NEXT ACTION`: name exactly one owner, one concrete action, its target or artifact, and an observable completion condition
- `HANDOFF`: name the next specialist and the exact artifact sections or evidence IDs it receives

Make the next action capable of changing the next decision. Avoid “do more research,” “keep building,” or multiple bundled actions.

Use one imperative clause. Do not join a second action with “then” or “and then.” If later work depends on the first action, leave it to the next run.
