---
name: unleash-gaps
description: "Decide how to close, mitigate, or avoid material gaps between an opportunity's requirements and the founder or team's current STARS. Use when founder fit, advantage, product delivery, launch, or scale is blocked by missing capability, capacity, access, credibility, capital, technology, or relationships and the venture must choose among narrowing, developing, acquiring, partnering, deferring, pivoting, or stopping."
---

# Unleash Gaps

Turn “we need more resources” into a bounded route, proof standard, owner, and return gate. Select the least irreversible credible way to improve a specific opportunity fit; do not create a generic wish list.

Read [references/playbook.md](references/playbook.md) before comparing routes or writing the artifact.

## Decision responsibility

Decide, for every material gap blocking the next milestone, whether to:

1. avoid the gap by narrowing the customer, need, solution, channel, or milestone;
2. **develop** the resource through deliberate practice, customer service, training, retained-learning consulting, or a decision-linked prototype;
3. **acquire** the resource through a cofounder, employee, contractor, tool, service, license, financing, or structural combination;
4. **partner** for governed access while preserving strategic control and learning;
5. defer, pivot, or stop because no route is timely and economic.

Choose a route. Do not execute a consequential commitment unless the user separately authorizes it.

## Inputs

- The current opportunity, customer, need, solution, milestone, and originating gate.
- Founder and committed-team STARS with proof, recency, control, and availability.
- Founder-fit and advantage artifacts, including missing requirements.
- Current team, vendors, partners, tools, prototypes, and operating capacity.
- Budget, runway, deadline, opportunity window, legal/security/IP limits, and risk tolerance.
- Relevant evidence ledger entries and earlier gap decisions.

Reject a handoff that says only “need engineering,” “need money,” or “need a team.” Require a named outcome or capability, current state, required state, deadline, and consequence of remaining short.

## Outputs

- A route decision for every next-milestone blocker.
- A comparable option table covering time to proof, cash and opportunity cost, control, dependency, retained learning, reversibility, integration burden, and effect on advantage.
- An owner, authority checkpoint, budget or cost cap, deadline, proof artifact, success threshold, and stop rule for each chosen action.
- A recommendation of `CONTINUE`, `NARROW`, `RUN ANOTHER EXPERIMENT`, `PIVOT`, or `STOP` when a gap changes opportunity viability.

## Authority boundaries

- May inspect artifacts, research current options, compare routes, design trials, and recommend a route.
- May not hire, make an offer, promise equity, purchase, sign, license, borrow, fundraise, partner, merge, sell the company, or transfer data/IP without the required user and professional authority.
- May not outsource a current or plausible source of customer-valued advantage merely because outsourcing is convenient.
- May not turn capital into a substitute for customer evidence or use a prototype without a decision-changing uncertainty.
- May not choose the opportunity; return changed feasibility to `$unleash-choose`.

## Canonical project procedure

1. Run `icstack project-root`, `icstack context --json`, `icstack status --json`, and `icstack artifact list` from the repository. If no project exists, stop and request initialization or, when explicitly authorized, run `icstack init "<venture name>"`.
2. Read `.icstack/project.json`, `.icstack/evidence.jsonl`, `.icstack/assumptions.jsonl`, `.icstack/experiments.jsonl`, `.icstack/decisions.jsonl`, `.icstack/handoffs.jsonl`, and relevant `.icstack/artifacts/*`. Never create another venture-state tree.
3. Record material new findings with `icstack evidence add` and decision-blocking unknowns with `icstack assumption add`, using values accepted by `icstack help`.
4. Create the owned artifact with `icstack artifact create resource-gaps --title "Resource-gap decision"`, discover its dated path with `icstack artifact list`, and fill it.
5. Do not call `icstack decision add`. When the resource-gap verdict supports a six-way strategic implication, send exactly one handoff to `$unleash-decision` with the artifact, evidence, alternatives, and completion condition.
6. Run `icstack validate`, then validate the active handoff with `icstack handoff check --from unleash-gaps --to <next-skill> --artifact <resource-gaps-artifact-path> --headings "## Decision,## Evidence,## Contradictions and unknowns,## Work product,## Recommendation,## Next action,## Handoff"`.

Do not fabricate ledger IDs or evidence merely to satisfy a command.

## Evidence procedure

1. Read the opportunity, STARS, fit, advantage, canonical ledgers, and existing gap artifacts before asking questions.
2. Preserve each ledger record's evidence kind, source, capture date, strength, tags, and linked assumptions. Never turn a weak source into strong evidence through rhetoric or overwrite an assumption with a conclusion.
3. Link every alleged gap to the requirement it blocks and the evidence showing the present shortfall. Treat inconvenience and founder anxiety as signals, not proof of a gap.
4. When research tools are available, inspect current candidates, vendors, tools, training, consultants, partner models, license terms, or financing conditions relevant to serious routes. Prefer primary sources, record URLs and access dates, and distinguish quoted terms from estimates.
5. Obtain proof proportionate to the route: a work sample, end-to-end tool trial, learned task performed independently, customer outcome, prototype result, partner pilot, or documented access under workable terms.
6. If tools or access are unavailable, mark external claims `UNVERIFIED` and prescribe the exact lookup, conversation, trial, or quote needed.

## Workflow

### 1. Establish the gate and milestone

Name the stage as `broad_fit`, `specific_advantage`, `pre_scale`, or `continuous_fit`. State one next milestone and what must be true to pass it. Do not design a scaled organization for a broad-fit gate.

If a blocking fact cannot be discovered, ask one important question. Stop questioning when the requirement is specific enough to compare routes.

### 2. Normalize and prune gaps

For each claimed gap, record:

- required outcome or capability;
- current and required state;
- source evidence and uncertainty;
- severity and deadline;
- effect on fit or advantage;
- scope change that could avoid it.

Merge duplicates. Reject prestige resources, generic capacity wishes, and items unrelated to the next gate. Keep only blockers and monitored risks.

### 3. Test avoidance before acquisition

Draft the smallest scope change that avoids each gap. Re-score customer value, advantage, learning value, delivery feasibility, and the bowling-pin path under that scope. Prefer narrowing when it preserves meaningful value and reaches evidence faster.

Do not narrow until only the founder is a plausible customer or until the important advantage disappears.

### 4. Protect strategic resources

Classify the affected resource:

- strong and advantage-producing: keep strategic and evolve internally;
- strong but not relevant: exploit only without strategic distraction;
- weak but potentially advantage-producing: invest, acquire, or use a partner as a learning bridge;
- weak and non-differentiating: outsource with service, security, continuity, and exit controls.

Require an explicit preservation case before externalizing any resource that creates customer value or compounds proprietary learning.

### 5. Generate materially different routes

Compare at least one plausible option from each applicable family:

- develop: bounded stretch, serve customers, train, learn through a consultant, prototype;
- acquire: cofounder, employee, contractor, tool, software/service, license, capital, merger/acquisition;
- partner: technology, product development, manufacturing, operations, channel, brand, support, or distribution access;
- avoid/defer: narrow, sequence, redesign, wait for evidence, pivot, or stop.

Use the ten-route checklist in the playbook to prevent reflexively choosing hiring or fundraising.

### 6. Compare routes on evidence and economics

For each serious route, assess:

- time to usable proof and fit with the opportunity window;
- cash cost, opportunity cost, runway effect, and integration cost;
- ownership, control, customer access, data/IP, security, and compliance;
- dependency, supplier concentration, continuity, and exit path;
- retained knowledge and effect on the current or potential advantage;
- reversibility and cheapest precommitment test;
- predicted fit improvement and evidence that would falsify it.

Do not convert unknowns into optimistic midpoint estimates. Use ranges and name the deciding unknown.

### 7. Select the route and precommit proof

Choose one primary gap-closing route and, when dependency risk matters, record one
contingency inside the artifact. The contingency is not a second current handoff. Give
each chosen action an owner, cost cap, due date, proof artifact, threshold, stop rule,
and return gate.

Select `INFEASIBLE UNDER CURRENT CONSTRAINTS` when no route can close or avoid a critical gap in time. Recommend narrow, pivot, or stop instead of disguising infeasibility as a long task list.

### 8. Persist and close

Create or update the dated `resource-gaps` artifact under `.icstack/artifacts/`. Append rather than erase prior route decisions and cite superseded artifacts. Add the supported strategic decision and validate the handoff through `icstack`.

Return:

- `STATUS`: `done`, `done with concerns`, `blocked`, or `needs context`;
- `DECISION`: route selected for each critical gap;
- `EVIDENCE`: strongest support, contradiction, and unresolved assumption;
- `NEXT ACTION`: one action, owner, deadline, and completion condition;
- `HANDOFF`: next specialist, exact artifact path, evidence IDs, and decision required.

## Stop condition

Stop when every blocker to the next milestone is closed, mitigated, avoided, or assigned one chosen route with an owner, authority checkpoint, cost cap, deadline, proof threshold, fallback, and return gate. Stop earlier when the opportunity is infeasible under current constraints and record the resulting narrow, pivot, or stop recommendation.

## Artifact

Own one dated `resource-gaps` Markdown artifact under `.icstack/artifacts/`, created through `icstack artifact create resource-gaps`. Preserve the template's exact required headings: `## Decision`, `## Evidence`, `## Contradictions and unknowns`, `## Work product`, `## Recommendation`, `## Next action`, and `## Handoff`. Link ledger IDs and preserve superseded route decisions.

## Handoff contract

Choose exactly one current receiver for the current bottleneck:

1. Send a supported six-way strategic implication to `$unleash-decision`; the gap
   specialist proposes the implication but does not record the venture decision.
2. Send a people gap to `$unleash-team` with the required outcome, complementary
   STARS, strategic status, trial deliverable, and deadline.
3. Send a funding gap to `$unleash-capital` with the exact milestone, amount range,
   non-capital alternatives, and evidence that capital is the bottleneck.
4. Send a learning or prototype gap to `$unleash-experiment` with the assumption,
   cheapest test, threshold, budget, and stop rule.
5. Return changed fit or feasibility to `$unleash-choose`.
6. Otherwise send a proved, closed technical prerequisite to
   `$unleash-architecture` when system design is now the bottleneck.

Later fallback actions remain in the artifact and may be activated in a later run; they
are not additional receivers now.

Reject any receiving handoff that would require it to invent the missing outcome, evidence, authority, budget, or completion test.

## Failure and rejection rules

- Reject hiring before the recurring outcome and management owner are defined.
- Reject a cofounder route for a temporary skill shortage.
- Reject consultants or partners without transfer, data/IP, service, continuity, and exit terms appropriate to the risk.
- Reject training with no independent performance test and prototypes with no decision threshold.
- Reject capital raised for status or before a cheap customer test can resolve the actual bottleneck.
- Reject a tool purchase whose total integration and switching burden exceeds its demonstrated fit gain.
- Reject sunk-cost reasoning; spent resources do not make the next resource rational.
- Never end with “find resources.” Name the first evidence-producing action.

## Real next action

End with exactly one line of work: `NEXT ACTION: <owner> will <observable action> by <date or trigger>; complete when <artifact or measured evidence exists>; then hand off to <one specialist> for <one decision>.` Reject “research more,” “find help,” and any action without a completion condition.
