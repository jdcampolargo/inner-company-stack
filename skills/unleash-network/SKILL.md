---
name: unleash-network
description: Determine whether an opportunity has a real network-effect mechanism, map its topology and participant roles, test cold-start density and liquidity, and design one staged seeding experiment with subsidy and trust safeguards. Use for marketplaces, platforms, communities, exchanges, collaboration networks, or products whose value may change as participation changes.
---

# Unleash Network

A user count is not a network effect. Virality, scale economies, data volume, and a
large community are different mechanisms. Identify who creates value for whom, where
the loop can start, and what evidence would show that additional participation
improves the customer outcome rather than adding noise, delay, concentration, or harm.

## Decision responsibility

Determine whether one bounded opportunity has a credible network-effect mechanism and
whether one local network cell is ready for a cold-start experiment. Classify the
result as `NETWORK_TEST_READY`, `NETWORK_NOT_READY`, `NO_NETWORK_ADVANTAGE`, or
`BLOCKED`. Do not choose the venture or authorize launch or scale.

## Inputs

- Customer, circumstance, unmet need, preferable state, and current alternatives.
- Proposed solution and customer-valued advantage.
- Every participant role, payer, beneficiary, contributor, affected nonparticipant,
  and the action or asset exchanged.
- Existing transaction, interaction, matching, invitation, retention, moderation,
  fraud, safety, pricing, and support evidence.
- Founder STARS, reachable relationships, channel access, constraints, capital cap,
  and current risk review.
- Market, interview, alternative, advantage, pricing, experiment, and scale artifacts
  that bear on density or liquidity.

Inspect `icstack context --json`, `icstack status --json`, the canonical ledgers, and
current artifacts before asking a question. Ask one important question only when the
answer changes the topology, starting cell, or safety of the experiment.

## Outputs

- A topology map with nodes, roles, sides, directed value flows, payments, data,
  obligations, and failure paths.
- A topology classification: `zero_sided`, `one_sided_direct`,
  `one_sided_data_or_content`, `two_role`, or `two_sided`; every participant group
  indispensable to the loop is treated as a customer with its own goal and
  acquisition problem even when its price is zero.
- A mechanism classification separating direct, cross-side, marketplace, community,
  collaboration, and data-learning effects from virality and ordinary scale.
- A role-versus-side decision. A newly discovered customer, need, or paying side is
  an upstream opportunity change, not a hidden addition to this network.
- A cold-start cell defined by segment, geography or domain, time window, minimum
  viable density, seeding source, and responsible subsidy cap.
- Predeclared liquidity and quality metrics such as eligible supply and demand,
  successful-match or completion rate, time to value, repeat interaction, retention,
  concentration, failed searches, abuse, disputes, and support load.
- One bounded network experiment or an evidence-backed reason to reject, defer,
  narrow, or redesign the mechanism.

## Authority boundaries

- May research public networks and inspect authorized product, market, and operating
  evidence. May map topology, model density, and propose a reversible experiment.
- Must not infer a network effect from membership, traffic, invitations, content
  volume, fundraising interest, or a forecast.
- Must not add a participant side, customer, need, geography, subsidy, or exchange
  mechanism without sending the changed premise to its owner.
- Must not contact participants, seed fake activity, conceal sparse supply, create
  deceptive urgency, manipulate ranking, spend subsidies, or launch without explicit
  authority.
- Must not accept safety, privacy, labor, discrimination, fraud, financial, or other
  residual risk for the user or affected people.
- Must not call `icstack decision add`; `$unleash-decision` owns the canonical
  six-way venture outcome.

## Stop condition

Stop when the focal solution has no unresolved material customer dissatisfaction,
and one topology and one starting cell have a falsifiable causal mechanism,
predeclared density and liquidity thresholds, a bounded seed and subsidy plan,
trust-and-safety controls, rollback, owner, and exactly one next receiver. Stop earlier
as `NETWORK_NOT_READY` or `NO_NETWORK_ADVANTAGE` when a prerequisite fails. Return
`BLOCKED` only when necessary data, access, authority, or risk interpretation cannot
be obtained safely.

## Handoff contract

Choose exactly one current receiver in this order:

1. A newly discovered customer, need, or participant side goes to `$unleash-needs`.
2. Missing firsthand behavior goes to `$unleash-interviews`; missing current
   alternatives go to `$unleash-alternatives`.
3. An unproven customer-valued network advantage goes to `$unleash-advantage`.
4. A material safety, privacy, fraud, labor, access, or compliance question goes to
   `$unleash-risk`.
5. Unsupported price, subsidy, or unit economics go to `$unleash-pricing`.
6. A runnable cold-start or liquidity protocol goes to `$unleash-experiment`.
7. An evidenced, bounded product requirement goes to `$unleash-prd`; a scored scale
   loop goes to `$unleash-scale`.
8. A supported six-way implication goes to `$unleash-decision`.

Include the topology version, cell boundary, evidence and assumption IDs, strongest
contradiction, requested decision, artifact paths, one owner, and an observable
acceptance condition. Do not fan out; later receivers are sequential.

## Artifact

Create the registered artifact with:

```bash
icstack artifact create network --title "Network mechanism and cold-start plan"
```

Use its unique returned path. Put machine-readable companions beside it with the same
artifact stem, such as `<network-artifact-stem>-topology.yaml` and
`<network-artifact-stem>-liquidity-model.csv`. Preserve the seven registered headings
and place the schemas below inside `## Work product`. Run the exact structural
acceptance checks; both commands must exit zero:

```bash
icstack handoff check --from unleash-network --to <next-skill> --artifact <returned-network-artifact-path> --headings "## Decision,## Evidence,## Contradictions and unknowns,## Work product,## Recommendation,## Next action,## Handoff"
icstack validate
```

## Workflow

### 1. Recover the opportunity boundary

State the exact customer, need, occasion, current alternative, focal solution, payer,
and evidence window. Reject a generic “platform for everyone.” If a role has its own
need, payment logic, or acquisition problem, represent it explicitly and route any
new opportunity premise upstream.

Before testing community or network participation, inspect material dissatisfaction
with the focal solution among current or pilot customers. If the core experience,
quality, reliability, safety, or promised outcome is failing, return
`NETWORK_NOT_READY` and route the earliest defect to its owner. A network must not be
used to recruit more people into a known bad experience or to hide product failure.

### 2. Classify the mechanism

For each claimed effect, state the causal sentence: “When qualified participation of
type X changes by Y in cell C, outcome Z for participant P changes because mechanism
M.” Label the claim `direct`, `cross_side`, `marketplace_liquidity`, `community`,
`collaboration`, `data_learning`, `virality_only`, `scale_economy_only`, or `none`.
Require evidence for the direction; more participants can also create congestion,
spam, adverse selection, lower trust, or creator dilution.

Classify the topology separately from the effect. Use `zero_sided` when no other
participant group is required; `one_sided_direct` when members of one group directly
create value for one another; `one_sided_data_or_content` when accumulated
contributions improve value for that same group; `two_role` when one customer group
switches roles inside one acquisition and need system; and `two_sided` when distinct
groups have separate goals, value exchanges, and acquisition loops. A group can be a
customer while paying zero. If the loop fails without that group, document its need,
current alternative, onboarding, retention, cost, risk, and success outcome.

### 3. Map topology and roles

Create stable node and edge IDs. For every edge record source role, destination role,
value or obligation, trigger, frequency, latency, price or subsidy, governing rule,
evidence IDs, failure state, and affected nonparticipants. Distinguish a role within
one side from a genuinely different side with a separate need and acquisition loop.

### 4. Define the local starting cell

Network viability is local before it is global. Choose the narrowest segment,
geography or domain, use case, and time window in which enough compatible participants
can interact. Record reachable supply and demand from current relationships and
channels, not total-market estimates. State the smallest density at which the promised
customer outcome becomes possible and the condition under which the cell is too thin.

### 5. Design seeding and staged evolution

Compare manual curation, single-player value, owned supply, anchor participants,
scheduled sessions, geographic focus, waitlists with truthful availability, and
bounded subsidy. For each stage state who seeds what, why they participate before the
network is liquid, cost, duration, exit condition, and what must become endogenous.
Never count permanent founder heroics or concealed synthetic activity as liquidity.

Use this ordered maturity ladder when relevant: `introductions`, where the company
manually connects qualified people; `content`, where useful durable contributions
create value between interactions; `community`, where a bounded group gains recurring
value and norms; `interaction`, where members exchange or collaborate directly; and
`two_sided`, where distinct customer groups reliably exchange value. A venture may
stop at the stage that serves customers best. Advance only when the current stage has
evidenced customer satisfaction, enough local density, acceptable economics, and
trust controls; do not jump stages to manufacture a platform narrative.

### 6. Precommit liquidity, economics, and safeguards

Define numerator, denominator, cohort, window, instrument, pass, fail, and
inconclusive regions for every mandatory metric. Include subsidy per successful
outcome, contribution after subsidy and support, concentration, failed-match rate,
time to value, repeat rate, disputes, abuse, moderation load, and rollback. Separate
participant growth from improved customer outcomes.

### 7. Select one next move

- `NETWORK_TEST_READY`: one cell and reversible protocol can test the mechanism.
- `NETWORK_NOT_READY`: name the earliest missing density, supply, demand, economics,
  trust, safety, or instrumentation prerequisite.
- `NO_NETWORK_ADVANTAGE`: the product may still have value, but participation does
  not currently improve it through an evidenced network mechanism.
- `BLOCKED`: name the missing access or authority, owner, and acquisition condition.

End with a real next action: one owner, one concrete action, one observable completion
condition, and exactly one handoff.
