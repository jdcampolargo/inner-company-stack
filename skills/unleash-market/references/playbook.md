# Market Research Playbook

Use this playbook to execute `$unleash-market`. Keep the core skill's authority boundary: research external market context without claiming customer validation, competitor superiority, founder fit, or opportunity selection.

## Contents

1. Research sequence
2. Source hierarchy and inspection
3. Query and source log
4. Claim and contradiction model
5. Quality and freshness rubric
6. Decision-useful sizing
7. `research/market.md` template
8. `research/sources.yaml` template
9. CLI and portable ledger writes
10. Completion and failure checklist

## 1. Research sequence

1. Read the opportunity record and existing artifacts before searching.
2. Record the downstream decision question the research must inform and 3–6 material questions.
3. Define customer, roles, geography, period, unit, and key terms.
4. Set a freshness expectation per question.
5. Create query families for population, need proxy, structure, roles, segment, trend, constraint, and sizing only when useful.
6. Search broadly enough to locate candidate sources.
7. Open and inspect the strongest primary and authoritative sources.
8. Trace repeated statistics to their origin.
9. Search for disconfirming evidence and alternative definitions.
10. Extract claims with exact scope and stable IDs.
11. Compare methods, units, dates, populations, and conflicts.
12. Perform top-down and bottom-up sizing only if it changes a decision.
13. Close each question as answered, mixed, unknown, or blocked.
14. Write `.icstack/artifacts/market.md` and `.icstack/artifacts/market-sources.yaml`, then append new ledger records.
15. Select one next action, check the handoff, validate state, and prepare the smallest sufficient bundle.

Use ISO 8601 dates. Prefer full timestamps for queries and ledger records and `YYYY-MM-DD` for human-readable access dates. Include timezone or use UTC consistently.

## 2. Source hierarchy and inspection

### Prefer sources in this order

| Rank | Source class | Examples | Main caution |
|---|---|---|---|
| 1 | Primary official | Statistical agencies, regulators, legislation, standards bodies, public filings, original public datasets | Definitions and collection periods may lag current conditions. |
| 2 | Primary research | Peer-reviewed original studies, transparent surveys, original transaction or usage datasets | Sample and external validity may be narrow. |
| 3 | Authoritative secondary | Established research institutes, central banks, multilaterals, method-transparent trade bodies | May transform or harmonize primary data. |
| 4 | First-party market actor | Official product, pricing, documentation, investor, or policy pages | Treat self-interest and selective disclosure explicitly. |
| 5 | Credible secondary | Reputable journalism or analysis with named sources and clear methods | Trace decisive claims to originals. |
| 6 | Discovery-only | Aggregators, listicles, SEO pages, snippets, answer cards, unattributed charts | Do not use as evidence without verifying the original. |

“Primary” describes proximity to the data or policy, not neutrality. Score first-party claims for bias even when they are primary.

### Inspect before citing

For each source used in a conclusion:

- open the canonical page or file;
- confirm the title, publisher, direct URL, publication/update date, and access date;
- inspect the relevant section, table, figure, methodology, notes, and definitions;
- capture geography, population, sample, unit, denominator, collection period, and exclusions;
- record whether inspection covered the full page, named sections, dataset metadata, or exact PDF pages;
- distinguish the source's own result from a statistic it repeats;
- record access limitations, revision notices, and stakeholder bias;
- save only lawful, authorized excerpts; paraphrase claims and link directly.

Do not cite a search-result URL. Do not record `opened_and_inspected: true` for a snippet, abstract-only view, or inaccessible page.

## 3. Query and source log

Log research as it happens, not retrospectively. Include unsuccessful searches because they bound “not found” claims and make refresh work reproducible.

For every query, record:

- stable `query_id`;
- timestamp and tool or database;
- exact query string and filters;
- purpose and research question IDs;
- result pages reviewed, if known;
- source IDs opened;
- outcome: `useful`, `no_material_result`, `blocked`, or `follow_up_needed`;
- notes, including changed terms or definitions.

For every opened source, record:

- stable `source_id`;
- exact title, publisher, canonical direct URL, and source class;
- published, updated, data-period, and accessed dates;
- inspection status and inspected portion;
- associated query and claim IDs;
- authority, directness, method, scope, bias, corroboration, freshness, and limitations;
- disposition: `cited`, `context_only`, `rejected`, `inaccessible`, or `superseded`;
- rejection reason and conflicts with other sources.

## 4. Claim and contradiction model

Give every material claim a stable `claim_id`. Preserve source scope in the wording.

| Kind | Use when | Required support |
|---|---|---|
| `FACT` | An inspected source directly states or measures the scoped claim | Source ID, exact scope, data period, and relevant method or table |
| `ESTIMATE` | A source or calculation approximates a quantity | Formula or source method, range, uncertainty, and input IDs |
| `ANALOGY` | Evidence transfers from another market, population, product, or period | Source IDs, similarity rationale, and transfer limits |
| `INFERENCE` | The conclusion follows from multiple claims | Premise claim IDs, reasoning, alternatives, and confidence |
| `UNKNOWN` | Current evidence does not establish the answer | Search coverage, why unresolved, and exact collection method |

Keep analytical kind separate from ledger eligibility:

- append an inspected `FACT` as `kind: market-source` and tag it `fact`;
- append a source's own scoped `ESTIMATE` as `kind: market-source` and tag it `estimate`; keep a new calculation in the artifact and append only its sourced atomic inputs;
- append the underlying out-of-scope source claim for an `ANALOGY` and tag it `analogy`; keep the transfer reasoning in the artifact;
- keep an `INFERENCE` in the brief with premise claim and evidence IDs; do not append it as source evidence;
- keep an `UNKNOWN` in both artifacts with completed search coverage and an exact collection method; do not append it as evidence;
- add any testable unverified belief to the assumption ledger instead of the evidence ledger.

Do not use a universal numeric confidence score. Use `high`, `medium`, or `low` with a short rationale tied to source quality and scope.

For contradictions, create a record containing:

```yaml
contradiction_id: CON-001
question_id: Q-001
claim_ids: [CLM-001, CLM-004]
conflict: ""
method_or_scope_differences: []
resolution: reconciled | partially_reconciled | unresolved
resolution_reason: ""
decision_effect: ""
next_collection_method: ""
```

Reconcile only when definitional, temporal, geographic, sampling, or unit differences explain the gap. Do not average incompatible figures. Preserve both conflicting source claims in the evidence ledger and preserve the contradiction record in both artifacts.

## 5. Quality and freshness rubric

Assess each source for the claim it supports, not once in the abstract.

| Dimension | High | Medium | Low or unusable |
|---|---|---|---|
| Authority | Originator or responsible public authority | Established interpreter with expertise | Unclear provenance or no accountable publisher |
| Directness | Measures or governs the exact claim | Close proxy | Repeated claim or distant proxy |
| Method | Transparent definitions, sample, denominator, and limitations | Partial method disclosure | Opaque or absent method |
| Scope fit | Matches customer, role, geography, unit, and period | Transferable with bounded adjustment | Material mismatch hidden or unbounded |
| Corroboration | Independent compatible evidence | Single credible source | Circular citation or isolated weak claim |
| Bias | Low or well-controlled | Disclosed stakeholder interest | Material undisclosed or unmitigated interest |
| Accessibility | Relevant content inspected directly | Partial but sufficient inspection | Snippet-only, inaccessible, or unverifiable |

Assign overall quality as `high`, `medium`, `low`, or `rejected`, with a one-sentence rationale. A high-authority source can still be low-fit for a particular claim.

Set freshness from the fact's drift rate:

- use a short refresh interval for prices, product availability, regulation, funding, adoption, and fast-moving technologies;
- use a moderate interval for market structure, workforce counts, and operational practices;
- allow longer intervals for slow-moving demographics or foundational studies, while seeking a newer corroborator;
- label historical evidence as historical and do not project it forward without an explicit estimate or inference.

Record `freshness_status: current | aging | stale | historical | undated`, the rationale, and `refresh_by` date or triggering event. Use the underlying data period, not only the page's recent publication date.

## 6. Decision-useful sizing

### Use the sizing gate

Answer these questions before calculating:

1. Which decision changes if the range is high or low?
2. Is the customer and unit of analysis defined?
3. Are at least the dominant inputs sourced or independently bounded?
4. Can the uncertainty be expressed honestly as a range?

If any answer is no, omit sizing or publish an input model labeled `UNVERIFIED`.

### Top-down pattern

```text
credible total population or category baseline
× geography inclusion rate
× role or organization eligibility rate
× defined use-context rate
= serviceable external-context range
```

Do not apply arbitrary percentages. Link every factor to a source, estimate, or assumption ID. Keep the result separate from an attainable initial segment.

### Bottom-up pattern

Use a model appropriate to the opportunity:

```text
reachable accounts × applicable users per account × annual units or events per user
```

or:

```text
reachable accounts × annual relevant spend per account
```

Use independently supported account counts, frequencies, volumes, or spend. Do not infer willingness to pay from category spend alone.

### Report the range

For each method include:

- decision served;
- formula and unit;
- low/base/high input table;
- source, claim, estimate, and assumption IDs;
- sensitivity drivers;
- exclusions and double-counting controls;
- result range and confidence;
- reason for discrepancy between methods.

Do not average top-down and bottom-up results. Investigate the discrepancy. Report a bounded range or `UNVERIFIED`, not false precision.

## 7. `research/market.md` template

```markdown
# Market research: <opportunity ID and short name>

## Research envelope
- Opportunity ID:
- Downstream decision:
- Customer and roles:
- Geography:
- Time horizon:
- Terms and units:
- Researched at:
- Artifact version:
- Upstream artifacts consumed:

## Market-knowledge decision
- Decision: MARKET_CONTEXT_READY | MARKET_CONTEXT_MIXED | MARKET_PREMISE_CONTRADICTED | UNVERIFIED | NEEDS_CONTEXT
- Decision scope:
- Rationale:
- What this does not prove: customer demand, adoption, willingness to pay, or opportunity selection

## Questions and closure
| ID | Material question | State | Answer or boundary | Claim IDs | Exact next collection method |
|---|---|---|---|---|---|

## Claims
| Claim ID | Kind | Scoped claim | Source or premise IDs | Confidence | Decision relevance |
|---|---|---|---|---|---|

## Customer population and role map

## Segment map
| Segment | Boundary | Reach path | Need-context evidence | Important exclusions | Confidence |
|---|---|---|---|---|---|

## Market structure and current-solution categories

## Need frequency or intensity context

## Trends, timing, and constraints

## Sizing
State why sizing is useful, or write: `Sizing omitted: not decision-useful at this stage.`

## Contradictory evidence
| Conflict ID | Claims in conflict | Method or scope difference | Resolution | Decision effect |
|---|---|---|---|---|

## Source quality and freshness
| Source ID | Direct link | Accessed | Quality | Freshness | Limitation |
|---|---|---|---|---|---|

## Assumptions and unknowns
| Item | State | Why unresolved | Owner | Exact collection method | Completion condition |
|---|---|---|---|---|---|

## Evidence for and against
- Strongest supporting evidence:
- Strongest conflicting evidence:

## Next action
- Action:
- Owner:
- Completion condition:

## Handoff
- Specialist:
- Decision it owns:
- Bundle:
```

Link source titles directly in the source-quality table. Cite source and claim IDs next to every material conclusion.

## 8. `research/sources.yaml` template

```yaml
schema_version: 1
opportunity_id: opp-000
generated_at: "YYYY-MM-DDTHH:MM:SSZ"
artifact_version: 1
research_available: true
research_tools_used: []
scope:
  decision: ""
  customer: ""
  roles: []
  geography: ""
  time_horizon: ""
  units: []
freshness_policy: []
questions:
  - question_id: Q-001
    question: ""
    status: answered # mixed | unknown | blocked
    claim_ids: []
    next_collection_method: ""
queries:
  - query_id: QRY-001
    run_at: "YYYY-MM-DDTHH:MM:SSZ"
    tool: ""
    query: ""
    filters: []
    purpose_question_ids: []
    result_pages_reviewed: null
    opened_source_ids: []
    outcome: useful # no_material_result | blocked | follow_up_needed
    notes: ""
sources:
  - source_id: SRC-001
    title: ""
    publisher: ""
    direct_url: "https://example.invalid/original"
    source_class: primary_official
    published_at: null
    updated_at: null
    data_period: ""
    accessed_at: "YYYY-MM-DD"
    opened_and_inspected: true
    inspected_portion: ""
    query_ids: []
    claim_ids: []
    scope:
      geography: ""
      population: ""
      sample: ""
      unit: ""
      denominator: ""
    methodology: ""
    quality:
      authority: high
      directness: high
      method_transparency: high
      scope_fit: high
      corroboration: medium
      bias: low
      accessibility: high
      overall: high
      rationale: ""
    freshness:
      status: current
      rationale: ""
      refresh_by: null
    limitations: []
    conflicts_with_source_ids: []
    disposition: cited
    rejection_reason: null
claims:
  - claim_id: CLM-001
    kind: FACT
    claim: ""
    source_ids: []
    premise_claim_ids: []
    ledger_kind: market-source
    evidence_ids: []
    scope: ""
    confidence: high
    confidence_rationale: ""
    contradicts_claim_ids: []
    decision_relevance: ""
contradictions: []
assumptions: []
unknowns: []
rejected_sources: []
```

Use real URLs. Never retain `example.invalid` in a completed artifact.

## 9. CLI and portable ledger writes

Use the CLI when available so generated IDs and schemas remain valid:

```text
icstack context --json
icstack evidence add --kind market-source --claim "<atomic scoped source claim>" --source "<direct URL; accessed YYYY-MM-DD>" --strength <weak|moderate|strong> --tags "market,<opportunity-id>,<fact|estimate|analogy>,<supports|conflicts|neutral>"
icstack assumption add --statement "<decision-relevant unverified belief>" --risk <low|medium|high> --test "<smallest disconfirming action>"
icstack handoff check --from unleash-market --to <next-skill> --artifact .icstack/artifacts/market.md --headings "## Research envelope,## Market-knowledge decision,## Questions and closure,## Claims,## Contradictory evidence,## Next action,## Handoff"
icstack validate
```

Use one `evidence add` call per atomic inspected source claim. Preserve the direct URL and access date in `--source`; preserve source ID, method, data period, quality, freshness, and limitations in `market-sources.yaml`. Capture the returned evidence ID in the brief and source log. Tag survey-derived claims as reported or self-report in addition to the required tags.

Do not use `evidence add` for a transfer inference, unsupported estimate, assumption, or unknown. Use `assumption add` for a testable unverified belief and retain its returned ID. Keep unknowns and blocked questions in both artifacts with an exact collection method.

This specialist never writes a canonical six-way venture decision, even when the
orchestrator requests a strategic implication. Put the bounded market verdict and its
evidence in the owned artifacts. If it supports `continue`, `narrow`, `redesign`,
`run-another-experiment`, `pivot`, or `stop`, send exactly one current handoff to
`$unleash-decision`. This specialist must never call `icstack decision add`; the
decision specialist owns that write. Do not send the same implication to another
receiver in parallel.

Do not encode `MARKET_CONTEXT_READY`, `MARKET_CONTEXT_MIXED`,
`MARKET_PREMISE_CONTRADICTED`, `UNVERIFIED`, or `NEEDS_CONTEXT` as a CLI strategic
outcome. Those are this specialist's bounded artifact decisions.

When the CLI is unavailable, do not write `.icstack/evidence.jsonl`, `.icstack/assumptions.jsonl`, `.icstack/decisions.jsonl`, or `.icstack/handoffs.jsonl` directly. Persist only `.icstack/artifacts/market.md` and `.icstack/artifacts/market-sources.yaml`; set the omitted operations to `NOT_APPENDED` or `NOT_CHECKED`; and return the exact canonical commands that remain to be run. This fail-closed path prevents invented IDs and schema drift.

## 10. Completion and failure checklist

Before returning `MARKET_CONTEXT_READY`, verify all of the following:

- [ ] The opportunity and research decision are scoped.
- [ ] Current live research was performed with available tools.
- [ ] Strong primary or authoritative results were opened and inspected.
- [ ] Every material query, including failures, is logged.
- [ ] Every cited source has a canonical direct link and access date.
- [ ] Publication/update and underlying data periods are distinguished.
- [ ] Source quality, freshness, scope, method, and bias are assessed.
- [ ] Facts, estimates, analogies, inferences, assumptions, and unknowns remain distinct.
- [ ] Contradictory evidence is sought, retained, and resolved or marked mixed.
- [ ] Sizing is omitted unless decision-useful; any sizing shows both methods when useful and feasible.
- [ ] Growth and category size are not presented as demand.
- [ ] Desk research is not presented as customer validation.
- [ ] The brief, source log, and ledger append exist or are truthfully marked not written.
- [ ] Exactly one next action has an owner and observable completion condition.
- [ ] Exactly one current handoff names the receiving specialist and decision it owns.
- [ ] Any supported six-way implication has `$unleash-decision` as its sole current receiver.

Fail closed with `UNVERIFIED` when live tools are unavailable, sources cannot be inspected, current authoritative evidence cannot be found, or the decisive claims depend on weak or inaccessible material. Fail with `NEEDS_CONTEXT` when the research scope cannot be derived without inventing it. Preserve partial query and source logs in both cases.
