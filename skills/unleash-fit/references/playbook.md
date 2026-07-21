# Founder Fit Playbook

Use this playbook to compare specific customer-need and possible-solution pairs on
founder resources and sustained interest. It restates the source method in original,
operational language. It does not reproduce or imitate the book's prose.

## Contents

1. [Model](#model)
2. [Resource applicability filter](#resource-applicability-filter)
3. [Resource-fit anchors](#resource-fit-anchors)
4. [Passion anchors](#passion-anchors)
5. [Combined-fit matrix](#combined-fit-matrix)
6. [Uncertainty and gap rules](#uncertainty-and-gap-rules)
7. [Artifact template](#artifact-template)
8. [Structured schema](#structured-schema)
9. [Worked comparison](#worked-comparison)
10. [Acceptance fixtures](#acceptance-fixtures)

## Model

Evaluate a pair, not a field, company category, or founder identity:

```text
reachable customer + unmet need + bounded solution + focused starting scope
```

Founder fit has two inputs:

1. **Resource fit:** how much of the near-term work the founder or team can perform,
   access, or credibly control now.
2. **Passion fit:** whether each essential founder has demonstrated enough durable
   interest to persist in the actual work after novelty and praise fade.

Keep these inputs separate before forming an overall judgment. A founder can care
deeply and still be missing a technical bridge, customer access, or credibility. A
founder can possess excellent resources and still be unwilling to spend years doing
the work.

Treat fit as time-dependent. Resources, access, skills, and motivation change. Date
the assessment and define the evidence event that should reopen it.

Fit is not customer demand, product viability, competitive advantage, or final
opportunity quality. A good fit can still be a bad opportunity. A weak current fit
can point to a useful gap inquiry without deserving selection.

## Resource applicability filter

Start with the complete STARS inventory:

- **Skills:** practiced abilities with evidence of use.
- **Technologies:** firsthand knowledge of relevant systems, components, tools, or
  methods.
- **Assets and accomplishments:** controlled knowledge, information, data,
  prototypes, physical or financial capacity, and completed difficult work.
- **Relationships and reputation:** legitimate access, willing professional ties,
  customer or channel reach, and credibility with evidence.
- **Inner strengths:** behavior-backed qualities such as persistence, judgment, or
  discipline.

For each candidate, pass every resource through all five tests:

| Test | Required question | Failure treatment |
|---|---|---|
| Possession | What evidence shows the founder owns, controls, or can access it? | Mark `UNPROVEN`; give no weight. |
| Causality | Which near-term requirement or task does it change, and how? | Mark `IRRELEVANT`; give no weight. |
| Usability | Is it current, available at the needed capacity, and free of blocking permission? | Discount or record a gap. |
| Selectivity | Does it help this candidate substantially more than the others? | Mark `BASELINE`; preserve but exclude from ranking. |
| Timing | Is it useful in the focused first scope rather than only at scale? | Defer it; do not inflate current fit. |

Classify surviving resources:

| Class | Meaning | Comparative treatment |
|---|---|---|
| `PIVOTAL` | Covers a blocking requirement or makes the next valid test possible. | Give the strongest qualitative weight. |
| `MATERIAL` | Meaningfully shortens learning, delivery, or legitimate access. | Give meaningful qualitative weight. |
| `BASELINE` | Helps broadly or applies about equally to the candidate set. | Record; exclude from relative rank. |
| `IRRELEVANT` | Has no causal near-term application to this pair. | Do not count. |
| `UNPROVEN` | Possession, access, recency, or application is unsupported. | Do not count; create a verification action. |

### Generic-resource inflation check

Usually treat these as baseline until a candidate-specific mechanism is proven:

- general intelligence, optimism, work ethic, or perseverance;
- cash without an opportunity-specific use and verified availability;
- a laptop, common office tools, or generic AI access;
- an unspecified “network” or audience;
- supportive friends or family;
- a broad degree without recent applicable work;
- generic leadership, communication, or project-management claims.

The same resource may be baseline for one portfolio and material for another. For
example, fluent use of a common spreadsheet is baseline among analytics candidates
but may be material when the first solution must integrate a specialized model that
the founder has repeatedly implemented. Explain the mechanism; never promote it by
label alone.

### Combination check

Assess a two- or three-resource combination only when the joint application is more
useful than the entries separately. Record:

- the resource IDs;
- the combined task or access path;
- evidence that each component is usable;
- why the combination changes this candidate more than the others;
- the missing bridge, if any.

Do not call the combination a competitive advantage. That decision requires a
specific customer-valued dimension and competitor evidence.

## Resource-fit anchors

Rate with qualitative anchors. Preserve raw requirements and evidence so another
reviewer can reproduce the judgment.

### `GOOD`

Assign only when:

- all blocking near-term requirements have current usable coverage;
- important requirements are mostly covered;
- at least one `PIVOTAL` or several coherent `MATERIAL` resources are specific to the
  candidate relative to the portfolio; and
- no hidden permission, capacity, recency, or dependency issue is likely to stop the
  first meaningful test.

### `FAIR`

Assign when:

- the team has meaningful usable coverage and can begin credible work;
- one blocking or several important gaps remain, but their obtainability is
  plausibly testable within a stated window; or
- coverage relies mainly on transferable baseline resources with limited
  candidate-specific head start.

Name the controlling gap and route it. `FAIR` without a gap-assessment action is an
incomplete result.

### `WEAK`

Assign when:

- most blocking requirements lack usable coverage;
- the only positive resources are baseline, adjacent, stale, permission-dependent,
  or speculative;
- capability building is likely to consume the relevant window; or
- no credible first test can be run with controlled or plausibly obtainable
  resources.

Do not upgrade weak fit because the founder is enthusiastic.

### `UNKNOWN`

Assign when the inventory, ownership, requirements, or access evidence is too
incomplete for a responsible judgment. Name the single missing proof most likely to
change the rating.

## Passion anchors

Rate each founder separately for the work they must own. Record evidence, time span,
contradictions, and confidence.

### `HIGH`

Require repeated behavior over time, such as voluntary field learning, completed
projects, recurring customer contact, return after failure, or sustained attention
to the underlying need. Confirm willingness to perform unglamorous core work, not
only to lead, fundraise, or talk about the vision.

### `MEDIUM`

Use when prior engagement or current commitment is meaningful but persistence
evidence is short, indirect, or limited to adjacent work. State what behavior would
raise or lower confidence.

### `LOW`

Use when evidence shows aversion to essential work, repeated abandonment once
novelty fades, interest driven mainly by status or a hoped-for payout, or an explicit
preference for another field. Do not turn low passion into a character judgment.

### `UNKNOWN`

Use when interest is asserted but behavioral evidence is absent or the role is
unclear. Do not silently treat unknown as medium.

### Team rule

Never average founder ratings. Record a team pattern:

- `ALIGNED`: essential owners show compatible medium or high persistence.
- `MIXED`: an essential owner is low, unknown, or materially less committed.
- `ROLE_UNCLEAR`: the work owner is not yet assigned.

A highly motivated nonessential advisor does not offset low passion from the person
who must perform the core work.

## Combined-fit matrix

Use this as an anchor, then explain the exact evidence. “Conditional” means the
rating depends on the named rule; never hide the condition.

| Current resource fit | Essential-founder passion | Default combined fit | Condition |
|---|---|---|---|
| `GOOD` | `HIGH` or aligned `MEDIUM/HIGH` | `GOOD` | Preserve any nonblocking gaps. |
| `GOOD` | `MEDIUM` | `FAIR` or `GOOD` | Use `GOOD` only with sustained relevant behavior and clear role ownership. |
| `GOOD` | `LOW` or team `MIXED` | `FAIR` at best | Route the motivation or role gap; do not auto-advance. |
| `FAIR` | `HIGH` | `GOOD` conditionally or `FAIR` | Use `GOOD` only if the gap is specific, plausible, and cannot block the first test. |
| `FAIR` | `MEDIUM` | `FAIR` | Require a gap action and persistence checkpoint. |
| `FAIR` | `LOW` or team `MIXED` | `WEAK` | Both practical and motivational friction compound. |
| `WEAK` | `HIGH` | `FAIR` conditionally or `WEAK` | Use `FAIR` only with a concrete, time-bounded route to usable capability. |
| `WEAK` | `MEDIUM` or `LOW` | `WEAK` | Do not retain for encouragement. |
| Any | `UNKNOWN` or role `ROLE_UNCLEAR` | `UNKNOWN` or one level lower | Obtain evidence before comparison. |
| `UNKNOWN` | Any | `UNKNOWN` | Verify the resource state first. |

When multiple founders own essential work, let the weakest controlling owner limit
the team assessment unless roles can actually be reassigned. Do not assume a role
change; hand it to the team specialist if needed.

## Uncertainty and gap rules

### Confidence

Rate confidence separately from fit:

- `HIGH`: requirements, resource control, and passion behavior are directly
  evidenced and current; contradictions are resolved or bounded.
- `MEDIUM`: the judgment rests on credible but partial, older, or self-reported
  evidence, with no hidden high-risk unknown.
- `LOW`: one or more rating-driving claims are assumed, access is indirect, or the
  focused requirements are incomplete.

A `GOOD` fit with low confidence is not stronger than a `FAIR` fit with high
confidence merely because the adjective is more positive. Show both.

### Gap record

For every uncovered blocking or important requirement, record:

```yaml
gap_id: gap-###
candidate_id: opp-###
requirement: specific capability, access, asset, relationship, or credibility
severity: blocking | important | helpful
current_evidence_ids: []
why_it_changes_fit: direct causal explanation
obtainability: plausible | unlikely | unknown
time_to_usable: duration or unknown
time_basis: evidence ID, source, inference, or unknown
cost_or_access_uncertainty: explicit
dependencies: []
scope_option: narrower pair that may avoid the gap, or none
rating_if_closed: good | fair | weak | unknown
owner_for_assessment: unleash-gaps
```

Identify gaps; do not select hiring, training, tooling, partnership, capital, or
scope reduction as the solution. The resource-gap specialist owns that comparison.

### Sensitivity check

For each candidate, complete:

```text
Current rating: <rating and confidence>
Rating-changing claim: <one claim>
Current state: <evidence or assumption ID>
Upgrade threshold: <observable proof>
Downgrade threshold: <observable contradiction>
Next review trigger: <event or date>
```

Use this check to expose close or provisional comparisons. Do not create spurious
decimal precision.

## Artifact template

Use these headings in `.icstack/artifacts/founder-fit-matrix.md`:

```markdown
# Founder Fit Matrix

## Scope and candidate set
## Inputs inspected
## Evidence and assumptions
## Rating rubric
## Comparison matrix
## Candidate fit cards
## Baseline resources excluded from weight
## Resource gaps and uncertainty
## Fit-only dispositions
## Revision history
## Next action and handoff
```

Minimum comparison columns:

| Candidate ID | Focused need-solution pair | Resource fit | Passion by founder | Team pattern | Combined fit | Confidence | Controlling gap | Rating-changing unknown | Fit-only disposition |
|---|---|---|---|---|---|---|---|---|---|

For every candidate fit card, include:

1. Exact customer, need, solution, and focused scope.
2. Near-term requirements with severity.
3. Applicable resources with owner, evidence, causal application, usability, and
   classification.
4. Baseline, irrelevant, and unproven resources considered.
5. Resource-fit rating and rationale.
6. Passion rating for every founder and the team pattern.
7. Combined-fit rating, confidence, and rationale.
8. Missing resources and rough time to usable capability.
9. Supporting, conflicting, assumed, and unknown evidence.
10. Sensitivity check and fit-only disposition.

## Structured schema

Use this shape in YAML or JSON when a machine-readable representation is useful:

```yaml
schema_version: 1
artifact: founder_fit_matrix
venture_id: venture-###
as_of: YYYY-MM-DD
rubric_version: "1"
source_artifacts: []
candidates:
  - candidate_id: opp-###
    customer_need:
      customer: reachable person or organization
      current_state: concrete current behavior
      preferable_state: desired outcome
      gap: difference between states
      evidence_ids: []
      evidence_status: observed | measured | reported | sourced | inferred | assumed | unknown
    possible_solution:
      solution_id: sol-###
      statement: bounded mechanism
      focused_scope: first evidence-producing scope
      evidence_ids: []
    requirements:
      - requirement_id: req-###
        statement: specific requirement
        severity: blocking | important | helpful
        needed_when: now | later
    applicable_resources:
      - resource_id: star-###
        owner: founder-id
        category: skill | technology | asset_accomplishment | relationship_reputation | inner_strength
        requirement_ids: []
        causal_application: why this resource changes the work
        evidence_ids: []
        access: controlled | permission_required | indirect | unavailable | unknown
        recency: current | dated | unknown
        classification: pivotal | material | baseline | irrelevant | unproven
    useful_combinations:
      - resource_ids: []
        joint_application: specific mechanism
        evidence_ids: []
        classification: pivotal | material | baseline | unproven
    resource_fit:
      rating: good | fair | weak | unknown
      confidence: high | medium | low
      rationale: evidence-bound explanation
    passion:
      - founder_id: founder-###
        required_role: concrete work owned
        rating: high | medium | low | unknown
        confidence: high | medium | low
        evidence_ids: []
        conflicting_evidence_ids: []
    team_pattern: aligned | mixed | role_unclear
    combined_fit:
      rating: good | fair | weak | unknown
      confidence: high | medium | low
      rationale: preserves resource and passion reasoning
    resource_gaps: []
    rating_changing_uncertainty:
      claim: one controlling uncertainty
      assumption_or_evidence_ids: []
      upgrade_threshold: observable proof
      downgrade_threshold: observable contradiction
      next_review_trigger: event or date
    fit_only_disposition: fit_supported | gap_assessment_required | weak_fit | insufficient_evidence
    next_action:
      owner: one person or specialist
      action: concrete verb and object
      completion_condition: observable threshold
portfolio_comparison:
  discriminating_resource_ids: []
  baseline_resource_ids_excluded_from_weight: []
  founder_disagreements: []
  evidence_quality_differences: []
  possible_reordering_unknown: one uncertainty or none
handoff:
  to: one specialist
  requested_decision: exact owned question
  artifact_paths: []
  evidence_ids: []
  assumption_ids: []
  completion_condition: observable result
```

## Worked comparison

This fictional example illustrates the filter without claiming market demand or
advantage.

### Candidate A: clinic intake translation assistant

- The founder has recent clinical-operations work, has repeatedly shipped bilingual
  workflow tools, and has permission to observe two clinics.
- General savings and persistence help all candidates and remain baseline.
- Clinical workflow knowledge is `PIVOTAL`; bilingual implementation work and clinic
  access are `MATERIAL`.
- Reliable handling of specialist terminology is a blocking unknown.
- Resource fit is `FAIR`, not `GOOD`, until that technical requirement is tested.
- The founder has returned to this field through several difficult projects, so
  passion is `HIGH` with medium confidence.
- Combined fit is `FAIR`; disposition is `GAP_ASSESSMENT_REQUIRED`.

### Candidate B: generalized consumer social assistant

- The founder has common web-development ability and uses several social products.
- Those resources do not distinguish this candidate and provide little evidence of
  distribution, safety expertise, or the specialized interaction capability
  required.
- Resource fit is `WEAK` despite a polished prototype.
- Stated excitement began recently and no persistence behavior exists, so passion is
  `UNKNOWN`.
- Combined fit is `UNKNOWN` with low confidence; disposition is
  `INSUFFICIENT_EVIDENCE`, not a final rejection.

The fit specialist reports Candidate A as better supported on founder fit. It does
not call A the best opportunity, claim customers want it, or claim an advantage over
alternatives.

## Acceptance fixtures

Use these as reviewer tests:

1. **Same money and laptop across all candidates:** record both as baseline and give
   neither candidate extra comparative weight.
2. **High passion, no usable resources:** rate resources weak; assign fair overall
   only when a specific capability path is plausibly time-bounded.
3. **Good resources, low passion:** cap overall fit at fair and flag the essential
   owner's motivation or role gap.
4. **Two founders disagree:** show both ratings and team `MIXED`; never average them.
5. **Prestigious credential, no recent use:** record dated evidence and discount
   usability rather than assuming proficiency.
6. **Named investor relationship without confirmed access:** mark permission required
   or unproven; do not count funds or introductions.
7. **Unusual resource irrelevant to the first scope:** exclude it from current fit
   even if it may matter after expansion.
8. **Prototype exists:** count only the evidenced capability and learning it proves;
   do not infer demand, maintainability, or advantage.
9. **Every candidate scores good:** re-run possession, causality, selectivity, and
   timing filters; the portfolio is likely inflated.
10. **Fair candidate has a gap:** require gap ID, time uncertainty, and one handoff to
    `$unleash-gaps`.
11. **Market report says category is growing:** leave founder fit unchanged unless
    the report changes a specific resource-timing fact; route market claims away.
12. **Candidate appears different from competitors:** do not score that claim here;
    send it to `$unleash-advantage`.
13. **One candidate leads the fit matrix:** do not select it; send the full matrix to
    `$unleash-choose`.
14. **Weak upstream need statement:** reject the handoff instead of inventing a more
    convenient customer or need.
15. **No CLI:** still create the portable Markdown artifact and return a complete
    handoff.
