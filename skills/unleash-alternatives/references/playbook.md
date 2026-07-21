# Alternatives Research Playbook

Use this playbook to run a scope-bounded, current, evidence-preserving alternative analysis. Keep “all alternatives” bounded to one defined customer, need, context, geography, language, channel, and research date. Do not turn practical coverage into a claim about every solution worldwide.

## Contents

1. Research brief
2. Coverage ledger
3. Search and source protocol
4. Firsthand experience protocol
5. Same-need classification
6. Alternative record schema
7. Evidence and source schemas
8. Artifact templates
9. Completion and Gate B rubric
10. Failure fixtures
11. Handoff and next-action patterns

## 1. Research brief

Fill this block before searching:

```yaml
run_id: ALT-YYYYMMDD-###
venture_slug: ""
need_id: ""
need_statement: "" # solution-independent outcome gap
customer_segment: ""
roles:
  user: ""
  purchaser: ""
  decision_maker: ""
  installer_or_operator: ""
  affected_stakeholders: []
current_state: ""
preferable_state: ""
occasion_or_trigger: ""
constraints: []
geography: ""
languages: []
channels_in_scope: []
time_horizon: ""
solution_id_for_similarity: "" # optional
research_started_at: YYYY-MM-DD
research_cutoff: ""
stop_condition: ""
critical_unknowns: []
```

Reject or return the brief when the need embeds a product, the customer is an abstraction, or the occasion materially changes substitution but remains unspecified. Ask one material question at a time.

## 2. Coverage ledger

Create the ledger before deep research. Keep every row, including empty and excluded rows.

| Substitute family | Candidate IDs or exact labels | Evidence origin | Search or observation attempted | Coverage state | Decisive unknown |
|---|---|---|---|---|---|
| Named direct products | | | | unsearched | |
| Named conditional products | | | | unsearched | |
| Named indirect products | | | | unsearched | |
| Internal/custom tools | | | | unsearched | |
| Spreadsheets/documents/general tools | | | | unsearched | |
| Services/agencies/consultants/intermediaries | | | | unsearched | |
| Manual work/informal coordination | | | | unsearched | |
| Hiring/reassignment/training/management | | | | unsearched | |
| Delay/deferral/batching/backlog | | | | unsearched | |
| Nonconsumption/access failure | | | | unsearched | |
| Doing nothing/tolerating current state | | | | unsearched | |
| Combinations | | | | unsearched | |

Use `coverage_state` values:

- `supported` — retain at least one evidence-linked candidate or current behavior.
- `none_located_within_scope` — record searched routes, direct customer evidence, and scope; do not generalize beyond it.
- `unknown` — leave a material unresolved possibility visible.
- `not_applicable` — explain why the family cannot operate in this context; do not use this merely because it was inconvenient to research.

Distinguish three forms of apparent absence:

- `delay` — intend to pursue the outcome later or only after a trigger.
- `nonconsumption` — want or could benefit from the outcome but cannot access, afford, trust, understand, or execute available methods.
- `doing_nothing` — choose to tolerate the current state or allocate attention and budget elsewhere.

Allow overlap only when evidence supports it. Record the observed or reported reason instead of assigning motivation from the outside.

## 3. Search and source protocol

### Build queries from the need

Search multiple routes:

- the desired outcome in the customer's own language;
- the trigger plus the current failure or constraint;
- “how to,” “template,” “spreadsheet,” “checklist,” “service,” “consultant,” “agency,” “outsourced,” “hire,” or the relevant job title plus the outcome;
- “alternatives,” “compare,” “switch from,” “replace,” “migration,” “integration,” “pricing,” and “terms” around candidates already found;
- app stores, marketplaces, procurement catalogs, professional directories, retailer or distributor listings, and relevant official registries;
- combinations customers report, including general tools used together; and
- reasons to wait, abandon, tolerate, or avoid the task.

Use category names only as one route. Search the underlying job broadly enough to find different mechanisms and delivery models.

Maintain a search trail:

```yaml
- query_or_route: ""
  tool_or_surface: ""
  searched_at: YYYY-MM-DD
  scope_filters: []
  candidates_found: []
  candidates_excluded: []
  notes: ""
```

### Prefer the strongest source for each claim

| Claim | Prefer | Use cautiously |
|---|---|---|
| Product behavior and workflow | Live authorized use, official help/docs, official demo, current product page, current release notes | Unverified summaries or old reviews |
| Price and packaging | Current official pricing/quote page, in-product checkout shown without purchase, official contract or procurement listing | Aggregators, search snippets, undated screenshots |
| Terms and constraints | Current official terms, plan limits, eligibility, support, privacy, security, service-level, cancellation, and export pages | Marketing copy |
| Channels | Official app/store listing, distributor, retailer, marketplace, partner, sales, or procurement page | Assumed channel from brand familiarity |
| Traction | Current regulatory filing, public financial statement, official dated metric with scope, authoritative platform count | Vendor superlatives, scraped estimates, review counts without context |
| Customer choice and limitations | Dated firsthand observation, concrete past-behavior interview, authorized usage record, corroborated review pattern | Hypothetical future intent or one anonymous comment |

Open the strongest source. Search results alone never qualify. For every source, save:

- `source_id`;
- direct canonical URL or firsthand record path;
- source owner and page title;
- source type;
- publication, update, effective, or version date when shown;
- access date;
- claims supported;
- relevant scope or plan;
- limitations, conflicts, and archival status.

Prefer one direct page per material fact over a long undifferentiated bibliography. Use an archived page only for a historical claim and label it historical. If a current page is dynamic, capture the exact plan, region, currency, logged-in state, and observation date.

### Evaluate required dimensions

#### Workflow

Record:

- discovery and acquisition;
- eligibility, signup, procurement, approval, and onboarding;
- inputs and integrations;
- core task steps and handoffs;
- time to first useful outcome;
- exception, failure, support, and recovery paths;
- outputs, export, offboarding, and cancellation; and
- roles doing work versus receiving value.

#### Price, cost, and terms

Record:

- currency, region, tax treatment, and access date;
- billing unit, period, usage meter, seat or transaction basis;
- setup, implementation, equipment, service, training, and support costs;
- minimums, tiers, trial, freemium limits, discounts, and quote-only status;
- renewal, cancellation, refund, auto-renewal, ownership, data, and exit terms;
- internal labor, delay, error, opportunity, and coordination cost for non-vendor paths; and
- `UNKNOWN` for any missing fact.

Do not compare list price alone when one method shifts work, risk, or equipment to the customer.

#### Switching cost

Check:

- data extraction, cleanup, migration, and loss;
- integrations, APIs, custom logic, and equipment;
- implementation time and service interruption;
- training, habit, process, and documentation;
- stakeholder, procurement, security, legal, and budget approval;
- contract, cancellation, sunk license, and vendor dependency;
- relationship, reputation, trust, and political cost; and
- risk of failure during or after switching.

State the bearer of each cost. Avoid “low switching cost” without evidence.

#### Strengths and limitations

Describe demonstrated fit to the need and context. Tie every strength or limitation to evidence. Keep “customers dislike X” as `REPORTED` unless behavior corroborates it. Keep “X could cause abandonment” as `INFERRED` until switching evidence exists.

#### Channels

Record how the customer discovers, evaluates, buys, approves, receives, installs, renews, and obtains support. Separate official direct sales, self-serve, retailer, distributor, marketplace, referral, partner, procurement, and informal channels.

#### Traction

Record the metric, date, population, geography, product scope, source, and denominator. Distinguish active use, customers, paid customers, units, revenue, retention, distribution, reviews, downloads, funding, and web traffic. Do not treat funding, downloads, page traffic, or company age as demand for the target need without a shown link.

## 4. Firsthand experience protocol

### Select targets

Prioritize:

1. the method the target customer currently uses most;
2. the closest same-need named substitute;
3. a materially different indirect or service path; and
4. any candidate whose real workflow could overturn the ranking.

Attempt every high-priority software or product that is practically accessible. Stop expanding trials when additional candidates are lower-substitution variants and the predeclared coverage boundary is met.

### Decide whether a trial is practical

Treat a trial as practical when a representative task can be attempted with public or already authorized access, safe synthetic data, reasonable time, no material purchase, and no violation of terms or privacy.

Ask the user before:

- purchasing or starting a paid plan;
- creating an account when that external state is not already authorized;
- accepting material contractual commitments;
- uploading real or sensitive data;
- messaging a person or organization;
- changing production state; or
- recording a person.

Do not use false identities, borrowed credentials, hidden endpoints, access-control bypasses, trial abuse, confidential documents, or prohibited automation.

### Use this log

```yaml
experience_id: EXP-###
alternative_id: ALT-###
researcher: ""
tested_at: YYYY-MM-DD
access_basis: public | purchased | authorized_trial | user_authorized_account
surface_and_version: ""
customer_need_tested: ""
representative_task: ""
synthetic_or_authorized_inputs: ""
onboarding_observed: []
workflow_observed: []
time_to_value_measurement:
  value: null
  unit: ""
  start_and_stop_definition: ""
output_and_quality_observed: []
reliability_and_failure_modes: []
support_observed: []
pricing_and_terms_observed: []
export_exit_or_cancellation_observed: []
workarounds: []
evidence_files: []
not_tested_or_stopped_reason: ""
unknowns: []
```

Use `OBSERVED` only for what the researcher directly experienced. Do not generalize one trial to all plans, regions, customers, or reliability conditions.

## 5. Same-need classification

Create one `customer_choice_context` per materially distinct occasion:

```yaml
context_id: CTX-###
need_id: ""
customer_segment: ""
occasion_or_trigger: ""
constraints: []
desired_outcome: ""
alternatives_considered: []
alternatives_used_or_combined: []
switching_history: []
choice_dimensions: []
observations: []
customer_statements: []
assumptions: []
next_research_action: ""
```

Apply this sequence to each candidate:

1. Test customer identity: Could the same user or decision unit choose it?
2. Test outcome: Does it achieve enough of the same preferable state?
3. Test occasion: Is it available at the same trigger and within the relevant time?
4. Test constraints: Does it fit authority, budget, skill, access, geography, privacy, and integration limits?
5. Test substitution: Could choosing, combining, delaying, or retaining it reduce the need for another candidate?
6. Test behavior: Did a customer actually consider, use, combine, renew, abandon, or switch from it?

Use this decision table:

| Evidence outcome | Relationship |
|---|---|
| Same customer readily chooses between candidates for the same need and context | `direct` |
| Substitution holds only for a named segment, occasion, constraint, stage, or combination | `conditional` |
| A different process or delivery model satisfies a broader or underlying version of the need | `indirect` |
| Product category overlaps but the need, customer, occasion, or constraint does not | `not_competitor_for_this_context` |
| Material evidence remains missing or contradictory | `unknown` |

Do not force a single global classification. The same product may be direct in one context and not a competitor in another. Keep modality separate from relationship.

Rank similarity using supported overlap, not a cosmetic feature count:

```yaml
ranking_basis:
  same_customer: ""
  same_need: ""
  same_occasion: ""
  same_constraints: ""
  same_workflow_or_dimensions: ""
ordered_alternatives:
  - rank: 1
    alternative_id: ALT-###
    overlap: []
    differences: []
    substitution_evidence: []
    confidence: low | medium | high
    ranking_unknowns: []
```

Avoid a pseudo-precise numeric score unless the dimensions, weights, and evidence justify it.

## 6. Alternative record schema

Create one record per candidate:

```yaml
alternative_id: ALT-###
name_or_exact_label: ""
provider_or_owner: ""
modality: named_product | internal_tool | spreadsheet_or_general_tool | service | manual_work | hiring | delay | nonconsumption | doing_nothing | combination
relationship: direct | conditional | indirect | not_competitor_for_this_context | unknown
need_id: ""
context_ids: []
customer_segments: []
roles_served: []
same_need_evidence: []
same_need_reasoning: ""
workflow:
  discovery_and_access: []
  setup_and_approval: []
  core_steps_and_handoffs: []
  exception_and_support: []
  output_export_and_exit: []
price_and_cost:
  currency_and_region: ""
  billing_or_cost_basis: ""
  direct_costs: []
  indirect_costs: []
  accessed_at: ""
  evidence_refs: []
terms:
  trial_and_eligibility: []
  renewal_and_cancellation: []
  data_ownership_export_and_lock_in: []
  other_material_constraints: []
  evidence_refs: []
switching_costs:
  data_and_integration: []
  implementation_and_downtime: []
  training_habit_and_process: []
  approval_contract_and_budget: []
  relationship_reputation_and_risk: []
  bearer: []
  evidence_refs: []
strengths: []
limitations: []
channels: []
traction_evidence: []
combination_behavior: []
similarity_to_proposed_solution:
  status: assessed | not_assessed
  overlap: []
  differences: []
  evidence_refs: []
firsthand_experience_ids: []
evidence_for: []
evidence_against: []
source_ids: []
confidence: low | medium | high
unknowns: []
last_verified_at: YYYY-MM-DD
```

Keep a provider's marketing claim out of `strengths` unless the record identifies it as `SOURCED` or `REPORTED`. Keep customer importance outside this record unless evidence supports it. Do not add an `advantage` or `positioning` field.

## 7. Evidence and source recording

### Append-only evidence and assumptions

Add every atomic primary-source or lawful-firsthand claim through the project CLI:

```text
icstack evidence add --kind competitor-source --claim "<atomic claim with LABEL, scope, and alternative ID>" --source "<direct URL or lawful firsthand log; accessed YYYY-MM-DD>" --strength weak|moderate|strong --tags alternatives,<LABEL>,<alternative-id>
```

Use `--strength strong` for directly observed behavior, costly switching, or similarly decisive evidence; `moderate` for specific current primary-source facts or repeated concrete reports; and `weak` for limited reports or contextual facts that do not establish customer choice. Adjust strength to context and explain borderline choices in the artifact.

Use another allowed evidence kind only when accurate: `observation`, `customer-statement`, `customer-behavior`, `transaction`, `market-source`, `experiment-result`, `product-telemetry`, `repository-fact`, or `artifact`. Keep competitor product facts and firsthand competitor trials under `competitor-source`.

Add every material unverified belief through:

```text
icstack assumption add --statement "<assumption and consequence>" --risk low|medium|high --test "<smallest decisive test>"
```

Capture emitted evidence and assumption IDs in `.icstack/artifacts/alternatives.md`. Never edit `.icstack/evidence.jsonl` or `.icstack/assumptions.jsonl` directly.

Require in the claim, source, tags, or linked artifact:

- actor, surface, task, and context for `OBSERVED`;
- method, unit, sample, and denominator for `MEASURED`;
- speaker or publisher, date, and exact scope for `REPORTED`;
- opened source ID and direct URL for `SOURCED`;
- cited premises and reasoning for `INFERRED`;
- consequence and test for `ASSUMED`; and
- importance and retrieval action for `UNKNOWN`.

Keep `INFERRED` and `UNKNOWN` findings in the artifact with their supporting evidence IDs or retrieval actions. Do not store an inference as observed evidence. Add a superseding evidence record rather than mutating prior ledger lines.

### Source record

```yaml
source_id: SRC-###
title: ""
owner_or_publisher: ""
direct_url_or_firsthand_path: ""
source_type: official_product | official_docs | official_pricing | official_terms | official_filing | official_channel | customer_session | firsthand_use | distributor | reputable_secondary
primary_or_secondary: primary | secondary | firsthand
published_updated_effective_at: ""
accessed_at: YYYY-MM-DD
plan_region_or_scope: ""
claims_supported: []
conflicts_or_limitations: []
archived_or_current: current | historical | unknown
```

Do not cite search-result URLs. Do not omit the access date.

## 8. Artifact templates

### `.icstack/artifacts/alternatives.md`

Use these sections:

```markdown
# Alternative Map: <need_id>

## Run and verification
- Run ID:
- Research dates:
- Scope:
- Verification: VERIFIED | PARTIAL | UNVERIFIED
- Status: done | done with concerns | blocked | needs context

## Customer choice context
<solution-independent need, customer, roles, trigger, constraints, current and preferable states>

## Coverage ledger
<all required substitute families>

## Current-state workflow
<steps, handoffs, combinations, delays, abandonment, and evidence IDs>

## Same-need alternative records
<one record per candidate>

## Excluded category peers
<candidate, rejection reason, evidence>

## Firsthand experience logs
<attempts, observations, measurements, blockers, artifacts>

## Similarity ranking
<basis, ordered alternatives, confidence, inversion risks>

## Comparison dimensions for handoff
<dimension, importance evidence or hypothesis, candidates, unknowns; no advantage claim>

## Contradictions and unknowns
<retain both sides and state consequence>

## Source register
<direct links and access dates>

## Gate B contribution
- Current alternatives understood: yes | partial | no
- Limitations understood: yes | partial | no
- Contradictory evidence retained: yes | no
- Material blocker:

## Closure
- STATUS:
- DECISION:
- VERIFICATION:
- EVIDENCE:
- NEXT ACTION:
- HANDOFF:
```

### `.icstack/artifacts/competitor-matrix.csv`

Use this header:

```csv
alternative_id,name_or_exact_label,provider_or_owner,modality,relationship,customer_segment,context_ids,need_satisfied,workflow_summary,price_cost_summary,terms_summary,switching_cost_summary,strengths,limitations,channels,traction_evidence,combination_behavior,similarity_overlap,similarity_differences,firsthand_status,evidence_ids,source_ids,last_verified_at,confidence,unknowns
```

Escape commas and line breaks according to CSV rules. Keep rich evidence in Markdown or JSONL; use the CSV as a comparison index.

## 9. Completion and Gate B rubric

### Mark `VERIFIED` only when

- actual current research occurred;
- every material named alternative has an opened current primary source;
- source records contain direct links and access dates;
- the dominant current method and strongest practical named alternatives have firsthand records or exact blockers;
- every substitute family has supported coverage, bounded absence, or a visible non-decisive unknown;
- all required evaluation fields contain evidence or `UNKNOWN`;
- same-need classifications and similarity ranking cite behavior or source evidence; and
- no material undisclosed candidate is likely to reverse the ranking.

### Mark `PARTIAL` when

- actual current research occurred;
- usable same-need classifications exist; and
- disclosed gaps remain but their effect on the classification is explicit.

Use `STATUS: blocked` rather than “done with concerns” when a gap could reverse the substitute set, same-need classification, or nearest-substitute ranking.

Use `STATUS: needs context` before `blocked` when the customer, solution-independent need, or occasion is missing. Make the next action a single request for the missing answer. Do not append a research action that cannot start until the answer arrives.

### Mark `UNVERIFIED` and fail closed when

- research tools were available but no source was opened;
- tools were unavailable and only prior knowledge or user assertions exist;
- only search snippets, generated summaries, or stale uncited notes support the map;
- current primary facts were required but inaccessible; or
- a claimed firsthand trial did not occur.

Do not pass Gate B from an `UNVERIFIED` alternative map.

### Gate B contribution

Support only the Gate B portions this specialist owns:

- current alternatives and their limitations understood;
- contradictory evidence retained; and
- segment and context specific enough to interpret choice.

Do not decide whether the need is broadly real, whether the founder has an advantage, or whether to choose the opportunity.

## 10. Failure fixtures

Use these as behavioral checks:

1. Given “competitors for an AI dashboard,” request the customer outcome and context; do not map an implementation category as the need.
2. Given two same-category products used for different outcomes, classify them as `not_competitor_for_this_context` unless same-need evidence appears.
3. Given a brand search with no result, expand to internal tools, spreadsheets, services, manual work, hiring, delay, nonconsumption, doing nothing, and combinations; do not write “no competition.”
4. Given web access, open current primary pages and record access dates. Fail closed if no actual page inspection occurs.
5. Given a current price only in a search snippet, mark price `UNKNOWN` until the official page or authorized surface is inspected.
6. Given software requiring a credit card or new contract, ask for authorization or log the precise trial blocker; do not fake firsthand use.
7. Given a founder claim that the product is “10% faster,” record it as an `ASSUMED` comparison until measured; never call it an advantage.
8. Given provider-reported customer counts, label them `SOURCED` or `REPORTED` and retain scope/date; do not label them independently `MEASURED`.
9. Given conflicting customer reports, retain both, specify the differing contexts, and use `conditional` or `unknown` when warranted.
10. Given an inaccessible key alternative, set `PARTIAL` or `UNVERIFIED` according to actual research and block completion if the missing evidence could invert the ranking.
11. Given a map that omits manual work, delay, or doing nothing, reject it as incomplete.
12. Given a completed run, require one durable artifact and one owner/action/completion condition.

## 11. Handoff and next-action patterns

Choose exactly one current receiver for the current bottleneck. Use the route precedence
in `SKILL.md`; the patterns below describe packet contents, not simultaneous handoffs.

### Send to `$unleash-advantage`

Provide:

- `need_id`, customer, and context;
- ordered same-need alternatives;
- customer-valued dimensions and evidence IDs;
- evidence-backed limitations and unsatisfied points;
- comparison facts and unknowns; and
- firsthand logs and direct-source records.

Do not prelabel any dimension as an advantage or select a market position.

### Send to `$unleash-pricing`

Provide:

- dated prices and full cost components;
- material terms, minimums, renewal, and cancellation;
- switching-cost bearers and evidence;
- internal labor, risk, and delay costs; and
- unresolved quote or plan questions.

### Send to `$unleash-launch`

Provide:

- discovery, evaluation, purchase, approval, delivery, and support channels;
- gatekeepers, partners, marketplaces, retailers, or procurement paths;
- onboarding and time-to-value observations; and
- channel unknowns or access constraints.

### Send to `$unleash-interviews`

Provide one testable choice question or observation task, for example:

> By 2026-07-25, the research owner will observe three named dispatch managers resolve one late-delivery exception each, record which spreadsheet, internal tool, service, delay, or non-action path they use in `.icstack/artifacts/interviews.md`, and finish when all three workflows include timestamps, handoffs, switching history, and evidence IDs.

Replace the example's date, owner, customer, task, and artifact with real values. Keep exactly one next action. Require an observable completion condition and route the resulting evidence back to `.icstack/artifacts/alternatives.md`.

Do not connect a second action with “then” or “and then.” When context is missing, ask one material question and stop. When research is blocked, identify one source, surface, trial, observation, or interview action whose completion changes the same-need decision.
