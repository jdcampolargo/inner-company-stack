# Evidence policy and stage gates

## Keep epistemic types separate

- `OBSERVED`: directly watched behavior with person or system, date, and context.
- `MEASURED`: calculated or instrumented behavior with method and denominator.
- `REPORTED`: what a named participant said about a specific event or behavior.
- `SOURCED`: a current external claim tied to a primary or authoritative source.
- `INFERRED`: a conclusion whose reasoning and supporting evidence IDs are visible.
- `ASSUMED`: an unverified belief needed to proceed.
- `UNKNOWN`: material information not yet obtained.

Use the evidence ledger for the first four. Put inference in the relevant artifact and
cite evidence IDs. Put assumptions in the assumption ledger. Never relabel an old
record; append a new record that supersedes it.

## Practical evidence strength

Strongest to weakest, subject to context:

1. Payment, renewal, expansion, signed commitment, repeated use, or costly switching.
2. Directly observed pain, an entrenched workaround, or abandonment of an alternative.
3. A precommitted experiment with a meaningful cost and unambiguous result.
4. Repeated independent reports about specific past behavior.
5. Statements about future intent.
6. Market reports, trend data, analogies, and expert opinion.
7. Founder intuition and agent-generated claims.

Waitlists, compliments, broad survey agreement, total-market numbers, and investor
interest are not substitutes for customer behavior.

## Gates

### A. Research-worthy need

Require a reachable customer, current state, preferable state, need gap, current
alternative, and at least one falsifiable question. Otherwise return to
`$unleash-needs`.

### B. Real and meaningfully unsatisfied

Require firsthand past behavior or observation, evidence that the limitation matters,
and current-source context. Record conflicting interviews. Otherwise return to
research or stop the branch.

### C. Founder-opportunity fit

Require an evidenced STARS inventory, applicable resource combination, sustainable
interest, and an explicit plan for fatal gaps. Resource fit alone cannot pass this
gate without a real need.

### D. Opportunity chosen

Require at least two candidates or a written reason only one survived; score need,
fit, advantage, reachability, economics, risk, and learning speed. Preserve why the
others were paused or rejected.

### E. Testable Minimum Viable Solution

Require one customer, trigger, outcome, complete value loop, exclusions, riskiest
assumption, success threshold, and cheapest decisive test. A list of features is not
enough.

### F. Build-ready

Require an approved PRD, concrete user flows and states, technical architecture,
acceptance criteria, failure behavior, test plan, and traceability to evidence.

### G. Launch-ready

Require passing actual-behavior QA, delivery and rollback, support ownership, honest
launch claims, outreach targets, instrumentation, and a learning deadline.

### H. Learning decision

Require a complete measurement window, method and denominator, threshold comparison,
contradictory evidence, changed assumptions, and one of six decisions:

- `continue`: the core hypothesis passed and the next bottleneck is downstream;
- `narrow`: a smaller customer, need, or use case has stronger evidence;
- `redesign`: the need remains but the value loop or interaction failed;
- `run-another-experiment`: evidence is inconclusive and a sharper cheap test exists;
- `pivot`: a materially different need, customer, solution, or model has stronger pull;
- `stop`: the need, advantage, economics, ethics, or founder commitment fails and no
  proportionate next test is justified.

### I. Scale-ready

Require repeatable acceptance, viable unit economics, operational quality, known
bottleneck, risk capacity, and a specific scale mechanism. Do not scale vanity demand
or a founder-dependent manual process without acknowledging the constraint.
