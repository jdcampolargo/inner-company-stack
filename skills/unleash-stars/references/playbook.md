# STARS Inventory Playbook

Use this playbook to turn a founder's history into an inspectable resource map. Treat STARS as a living baseline: work, experiments, relationships, and results can add, weaken, or restrict resources over time.

This is an original operational adaptation of the STARS method. Preserve the framework names where they add precision. Do not imitate an author's voice, reproduce book passages, or turn the exercise into motivational praise.

## Contents

1. Inventory logic
2. Category tests and prompts
3. Evidence and privacy controls
4. Ranking anchors
5. Combination and constraint tests
6. Machine-readable schema
7. Readable artifact template
8. Handoff and audit checks

## 1. Inventory logic

Use five categories:

| Letter | Category | Decision-useful meaning |
|---|---|---|
| S | Skills | Abilities acquired through study, practice, exposure, or application |
| T | Technologies | Tools, methods, systems, subsystems, or components known firsthand |
| A | Assets and Accomplishments | Usable knowledge, information, prototypes, data, physical or financial capacity, and completed results |
| R | Relationships and Reputation | Permission-sensitive access to people or channels, plus evidenced beliefs others hold about the founder |
| S | Inner Strengths | Recurring behavior that supports action, judgment, relationships, or endurance |

Treat the mnemonic order as memory support, not importance. Permit cross-category tags. Keep one canonical record per underlying resource and make the most operational category canonical.

Build breadth before ranking. Aim for six to eight specific entries in each category when evidence supports them. If a category does not yield that breadth, record the gap honestly. The target exists to counter omission, not to license invention.

Separate two uses:

- Mark `broad_enabler` for resources that support execution across many needs.
- Mark `need_specific` only when a named candidate need plausibly uses the resource.
- Mark `not_assessed` when no need link has been examined.

Neither classification proves advantage or founder–need fit.

## 2. Category tests and prompts

Ask prompts one at a time. Stop when the next verification action is clear.

### Skills

Accept an entry when it names:

1. an action the person can perform;
2. the object or problem acted upon;
3. the context or constraints in which it was performed;
4. a result, work product, assessment, repeated practice, or informed witness;
5. recency and present availability.

Prefer “facilitates bilingual intake interviews and produced complete case notes in 18 observed sessions” to “good communicator.” Treat a credential as supporting evidence only; ask where the capability was applied.

Prompts:

- What did you repeatedly do that another person relied on?
- Which result would let a reviewer inspect the skill rather than accept a title?
- Under what conditions does the skill weaken or require support?
- Which part transfers to another domain, and what evidence supports the transfer?

### Technologies

Classify firsthand depth:

| Level | Anchor |
|---|---|
| `familiarity` | Used as an ordinary consumer or observed others use it |
| `working` | Configured, operated, analyzed, or applied it to a real task |
| `builder` | Built, integrated, tested, maintained, or debugged it |
| `deep` | Repeatedly designed, taught, evaluated, or solved non-routine failures |
| `unknown` | Claim lacks enough detail or evidence |

Record meaningful knowledge at system, subsystem, and component levels. A person may have deep component knowledge without system-wide mastery. Record current maturity or market status only after current research; examples from an old source are historical prompts, not present facts.

Prompts:

- What did you build, operate, integrate, test, maintain, or teach?
- Which component do you understand better than the whole system?
- When did you last use it, and what changed since then?
- Is this expected infrastructure, a need-specific tool, or merely a learning candidate?

Do not label a website, generic automation, analytics, or an AI wrapper an advantage because it uses technology.

### Assets

Use these subtypes:

- `knowledge_information`: uncommon practical knowledge, local knowledge, data, designs, prototypes, process knowledge, or learning from a prior attempt;
- `physical`: equipment, space, inventory, machinery, devices, or other usable property;
- `financial_capacity`: user-chosen bands for investable funds, income runway, service funding, borrowing capacity, or cost tolerance;
- `intellectual_property`: only when ownership and use rights are sufficiently clear;
- `other_controlled`: another resource whose owner and use conditions are explicit.

Record `owner`, `access`, `availability`, `restrictions`, `use_window`, and `verification_date`. “My employer has a lab” is not a controlled founder asset. “A partner has offered four supervised lab sessions under a written agreement” is permission-dependent access.

For finances, prefer a functional band such as “can self-fund a two-week prototype up to the agreed cap” over account balances. Never request account identifiers, tax records, or exact net worth unless the user explicitly requires them for a legitimate decision.

### Accomplishments

Describe each accomplishment as:

`completed result + constraints + founder contribution + date + inspectable evidence`

Use accomplishments as evidence about execution, reliability, learning, or handled complexity. Do not treat prestige as a universal capability. A failed effort qualifies only when the work was completed enough to produce specific learning, a reusable asset, an honest boundary, or durable stakeholder trust.

Prompts:

- What difficult result did you finish, and what constraint made it diagnostic?
- Which part did you personally own?
- What did a success or failure make possible or knowable afterward?
- Would an authorized stakeholder trust you with similar work again?

### Relationships

Use relationship subtypes such as `personal`, `professional`, `customer`, `partner`, `supplier`, `mentor`, `investor`, `community`, `recruiting`, and `distribution`.

For each relationship, record:

- a privacy-safe person or organization ID;
- context and last meaningful interaction;
- mutual value rather than one-way extraction;
- a specific appropriate request;
- permission state: `not_requested`, `permission_required`, `consented`, `declined`, or `unknown`;
- expected reach and limits;
- whether disclosure or introduction is authorized.

Knowing someone does not create an obligation. A social connection, contact list, or famous acquaintance is not usable access without relationship evidence and an appropriate ask.

### Reputation

Treat reputation as what relevant others appear willing to trust, repeat, refer, or communicate. Possible evidence includes:

- repeat collaboration or rehire behavior;
- entrusted responsibility;
- customer renewal, referral, or willingness to serve as a reference;
- public work with attributable responses;
- documented reliability under constraint;
- contrary signals such as unresolved commitments or stakeholders unwilling to return.

Record the audience and scope. A strong reputation in one community does not automatically transfer to another. Treat follower counts, awards, testimonials, and self-promotion as context, not proof of trust by themselves.

### Inner Strengths

Use a behavior chain:

`difficult context -> observed choice or repeated action -> consequence -> recurrence -> contrary evidence`

An inner-strength record may name perseverance, integrity, courage, calm, empathy, humility, loyalty, thoughtfulness, confidence, friendliness, health-supported stamina, judgment, or another relevant quality, but only as a behavior-backed hypothesis.

Avoid these errors:

- Do not infer a strength from ancestry, identity, disability, hardship, health, or protected status.
- Do not transform trauma or scarcity into a gift without the founder's voluntary, evidenced causal account.
- Do not diagnose a permanent trait from one low-stakes example.
- Do not use affirmation to conceal a correctable skill gap.

When a founder supplies a fixed constraint, ask what specific perception, access, discipline, or operating behavior it produced and where that helped. When the issue is changeable, create a skill-gap action instead of an identity story.

## 3. Evidence and privacy controls

### Epistemic labels

| Label | Use |
|---|---|
| `OBSERVED` | Behavior directly watched, with date and context |
| `MEASURED` | Instrumented or calculated result, with method and denominator |
| `REPORTED` | Founder or another person stated it |
| `SOURCED` | Named artifact, repository, credential, or external source supports it |
| `INFERRED` | Reasoned conclusion that cites its premises |
| `ASSUMED` | Unverified belief required to proceed |
| `UNKNOWN` | Material information has not been obtained |

Never change an old record's type to make a claim look stronger. Add a superseding record and cite the earlier assumption.

### CLI evidence mapping

Use a supported CLI kind and retain the epistemic label in tags. Examples:

```bash
icstack evidence add --kind artifact --claim "Founder delivered the named prototype under the recorded constraints" --source "portfolio:prototype-03" --strength strong --tags sourced,res-skill-003,supports
icstack evidence add --kind repository-fact --claim "Founder authored and tested the integration module" --source "repo:src/integration.ts@commit" --strength moderate --tags sourced,res-tech-002,supports
icstack assumption add --statement "The founder's workflow knowledge transfers to hospital intake" --risk high --test "Observe two hospital intake sessions and compare workflow decisions"
```

Choose `observation`, `customer-statement`, `customer-behavior`, `transaction`, `market-source`, `competitor-source`, `experiment-result`, `product-telemetry`, `repository-fact`, or `artifact` according to the actual source. Do not misuse `customer-statement` for founder self-report; use `artifact` only when a supplied record is the source and tag it `reported`.

### Evidence record minimum

Record:

- stable evidence ID;
- epistemic label and CLI kind;
- claim;
- source locator and capture date;
- actor or owner ID;
- context and relevant constraints;
- direction: `supports`, `conflicts`, or `neutral`;
- strength: `weak`, `moderate`, or `strong`;
- what the record proves and what it does not prove;
- privacy classification.

### Privacy classification

| Class | Treatment |
|---|---|
| `public` | Retain source and ordinary detail |
| `internal` | Keep in project state; avoid unnecessary reproduction |
| `sensitive` | Minimize, summarize, and restrict identifiers |
| `private_reference_only` | Retain only a locator or anonymized assertion |
| `excluded` | Do not record or use |

Apply least disclosure. Give people stable aliases such as `rel-mentor-01`. Record “regional logistics buyer, permission required” when the name adds no decision value.

## 4. Ranking anchors

Rank dimensions separately. Do not add the labels into a pseudo-scientific total.

### Evidence strength

| Rating | Anchor |
|---|---|
| `strong` | Repeated relevant results, direct observation, controlled outcome, or multiple consistent inspectable sources |
| `moderate` | One relevant result or credible source with limited repetition or transfer evidence |
| `weak` | Self-report, indirect proxy, old credential, or evidence from a materially different context |
| `unknown` | No usable evidence |

### Current strength

| Rating | Anchor |
|---|---|
| `demonstrated_current` | Recent relevant use with successful or interpretable results |
| `demonstrated_stale` | Previously evidenced, but currency or readiness is uncertain |
| `emerging` | Practice or learning exists; independent performance is not yet evidenced |
| `claimed` | Self-description only |
| `unknown` | Claim is too vague to classify |

### Access

| Rating | Anchor |
|---|---|
| `controlled` | Owner can use it within known restrictions |
| `shared_control` | Use requires a named co-owner decision |
| `permission_required` | A specific third party must consent |
| `indirect` | Access depends on another relationship or intermediary |
| `unavailable` | Cannot presently be used |
| `unknown` | Control has not been established |

### Distinctiveness or rarity

| Rating | Anchor |
|---|---|
| `rare_in_basis` | Current evidence shows few members of the named comparison set have it |
| `uncommon_in_basis` | Less prevalent or unusually deep in the named comparison set |
| `common_in_basis` | Routinely expected in the named comparison set |
| `unknown` | No defensible comparison basis or current source |

Always record `comparison_basis` and `basis_source`. Prefer a relevant reachable founder or competitor set over the general population. Do not infer global rarity from personal surprise.

### Transferability

| Rating | Anchor |
|---|---|
| `demonstrated` | The resource has produced results in the destination or a close analogue |
| `plausible` | A mechanism and analogy exist, but no destination result has been observed |
| `narrow` | The resource depends heavily on its original environment |
| `unknown` | Destination or mechanism is unspecified |

Always name the destination context. “Highly transferable” without a destination is empty.

### Reach

Use `self`, `team`, `organization`, `customer_set`, `channel`, or `unknown`. State the mechanism and permission boundary. Reach estimates do not establish response, trust, or demand.

### Relevance

| Rating | Anchor |
|---|---|
| `need_specific_supported` | Evidence shows the resource directly assists a named need or current workflow |
| `need_specific_hypothesis` | A plausible mechanism links it to a named need, but evidence is incomplete |
| `broad_enabler` | It supports general execution rather than a particular need |
| `not_assessed` | No relevance review has occurred |
| `irrelevant_currently` | Current review found no useful application, without claiming permanent irrelevance |

Rank each category by decision usefulness: prefer evidenced and accessible resources, then show distinctiveness, transferability, and relevance as independent reasons. A rare but inaccessible asset may rank below a common, controlled capability for present use. Preserve the raw dimensions so another specialist can rerank for a different decision.

## 5. Combination and constraint tests

### Resource combinations

Evaluate pairs before triples. For each candidate combination:

1. Name two specific resource IDs.
2. State the distinct contribution of each.
3. Remove any component that does no work.
4. State a possible application or customer-research question.
5. Record whether the combination is merely novel, plausibly useful, duplicated, or blocked.
6. Name the evidence needed before any need or advantage claim.

Use this record:

```yaml
id: combo-001
resource_ids: [res-001, res-014]
component_contributions:
  res-001: null
  res-014: null
possible_application: null
usefulness_status: unknown
novelty_status: unknown
evidence_ids: []
critical_assumptions: []
ingredient_to_remove: null
privacy_constraints: []
downstream_question: null
status: hypothesis
```

Do not call it an opportunity until a specific customer's current and preferable states are defined and researched. Do not call it an advantage until alternatives and customer-valued differences are known.

### Constraints and scarcity

Represent a constraint with:

- the actual limit;
- the discipline or behavior it may cause;
- evidence that the behavior occurs;
- the threshold at which the limit blocks responsible progress;
- a monitoring signal;
- the next safe action.

Scarcity is not inherently beneficial. Keep “forces a smaller test” separate from “creates competitive advantage.”

### Learned failures

Represent a failed effort with:

- objective, resource set, design, and conditions;
- observed result;
- what failed under those conditions;
- reusable knowledge or asset produced;
- known feasible boundary, tested failure point, and uncertain band when relevant;
- what must materially differ in another attempt.

Do not generalize “this attempt failed” into “nobody can do this.” Do not label repetition perseverance when the next attempt changes nothing.

## 6. Machine-readable schema

Write `.icstack/artifacts/founder-stars.yaml` with this structure:

```yaml
schema_version: 1
artifact_type: founder_stars
inventory_id: stars-<venture>-<date>
inventory_version: 1
as_of: YYYY-MM-DD
venture_id: null
purpose: null
privacy_boundary:
  excluded_categories: []
  redaction_rules: []
  named_people_allowed: false
founders:
  - id: founder-01
    display_label: Founder 1
    consent_scope: null
resources:
  - id: res-001
    owner_ids: [founder-01]
    canonical_category: skill
    tags: []
    subtype: null
    title: null
    description: null
    evidence_ids: []
    epistemic_status: UNKNOWN
    evidence_strength: unknown
    current_strength: unknown
    recency: null
    last_verified: null
    ownership: null
    access: unknown
    availability_constraints: []
    use_restrictions: []
    distinctiveness: unknown
    comparison_basis: null
    basis_source: null
    reach:
      level: unknown
      mechanism: null
      permission_boundary: null
    transferability: unknown
    transfer_destination: null
    relevance: not_assessed
    candidate_need_ids: []
    possible_applications: []
    contrary_evidence_ids: []
    limitations: []
    privacy_class: internal
    redacted_fields: []
    verification_action: null
rankings:
  skills: []
  technologies: []
  assets_and_accomplishments: []
  relationships_and_reputation: []
  inner_strengths: []
cross_category_shortlist:
  - resource_id: res-001
    rank: 1
    reason: null
    uncertainty: null
combinations: []
constraints: []
unknowns:
  - id: unknown-001
    statement: null
    consequence: null
    verification_action: null
refresh_triggers: []
decision:
  completeness: complete | complete_with_unknowns | needs_context | blocked
  ranked_resource_ids: []
  no_unusual_resource_found: false
  rationale: null
next_action:
  owner: null
  action: null
  due_condition: null
  completion_condition: null
handoff:
  to: unleash-advantage | unleash-star-opportunities | unleash-fit | unleash-gaps | unleash-team
  artifact_version: 1
  resource_ids: []
  evidence_ids: []
  open_assumptions: []
  requested_decision: null
  completion_condition: null
```

Use canonical categories `skill`, `technology`, `asset`, `accomplishment`, `relationship`, `reputation`, and `inner_strength`. Group them into the five display categories without erasing the distinction between each member.

## 7. Readable artifact template

Write `.icstack/artifacts/founder-stars.md` with these headings:

```markdown
# Founder STARS

Inventory ID, version, as-of date, venture, included founders, and purpose.

## Scope and Privacy

Sources inspected, consent scope, excluded topics, redaction rules, and known limitations.

## Category Inventories

### Skills
### Technologies
### Assets and Accomplishments
#### Assets
#### Accomplishments
### Relationships and Reputation
#### Relationships
#### Reputation
### Inner Strengths

For each item: ID, owner, specific resource, evidence, current strength, access, recency, distinctiveness basis, reach, transferability, relevance, limits, privacy, and verification action.

## Ranked Resources

Rank within each category. Then show the cross-category shortlist, reasons, contrary evidence, and uncertainty. State explicitly when no unusual resource is supported.

## Resource Combinations

List only pairwise or necessary three-way hypotheses. Name each component's contribution, possible application, assumptions, and downstream validation question.

## Unknowns and Constraints

List high-consequence unknowns, unavailable or permission-dependent resources, useful constraints, blocking thresholds, learned failures, and refresh triggers.

## Decision

State whether the inventory is complete, complete with unknowns, needs context, or blocked. Name the most decision-useful resources without calling them advantages.

## Next Action

Give one action, one owner, a due condition, and observable completion condition.

## Handoff

Name exactly one next specialist, both artifact paths, version, resource IDs, evidence IDs, open assumptions, requested decision, and completion condition.
```

Keep prose direct. Do not praise the founder for having a long list. Show evidence and missing work.

## 8. Handoff and audit checks

Choose one receiver:

| Bottleneck | Receiver | Requested decision |
|---|---|---|
| A specific need and current alternatives exist, and customer-valued advantage is the bottleneck | `$unleash-advantage` | Do any named resources contribute to a customer-valued, defensible advantage in this context? |
| Resource-led opportunity search | `$unleash-star-opportunities` | Which resource intersections justify need hypotheses for validation? |
| Existing candidate needs | `$unleash-fit` | Which resources are relevant to each need, and with what confidence? |
| Critical capability missing or inaccessible | `$unleash-gaps` | Which gap should be developed, acquired, partnered for, narrowed around, or left unresolved? |
| Cofounder or team complementarity | `$unleash-team` | Does the owner-separated inventory show useful complementarity for the mission? |

Before handoff, verify:

1. Do both artifacts share inventory ID, version, rankings, and resource IDs?
2. Does every ranked resource cite evidence and show contrary evidence?
3. Are owner, access, permission, recency, privacy, and restrictions explicit?
4. Is every rarity claim tied to a comparison basis and source?
5. Does every transferability rating name a destination?
6. Are broad enablers separate from need-specific resources?
7. Are relationships permission-sensitive and reputation claims audience-specific?
8. Are inner strengths tied to repeated behavior rather than identity inference?
9. Are failures conditioned on resources and circumstances?
10. Are combinations hypotheses with ingredient contributions and a validation question?
11. Is there no advantage, demand, opportunity, hiring, or fit decision hidden in the inventory?
12. Does the next action produce evidence or resolve access, with an owner and completion condition?
13. Does exactly one handoff name the requested downstream decision?
14. Did `icstack handoff check` and `icstack validate` pass when available, or does the completion report include their exact failures?
