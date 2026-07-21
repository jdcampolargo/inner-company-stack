# Team and partner playbook

Use this reference to choose a relationship form, define a candidate-neutral charter, and write the `team-and-partners` artifact under `.icstack/artifacts/`.

## Relationship decision table

| Relationship | Choose when | Must prove | Do not choose when |
|---|---|---|---|
| Cofounder | The gap is core, enduring, ownership-level, and requires shared judgment and risk | Behavioral character, mutual trust, complementary STARS, cocreated mission, substantive collaboration | Temporary labor gap, title signaling, cheap compensation, unknown trust |
| Employee | The outcome recurs, benefits from direct management, and belongs inside the organization | Job-relevant capability and character evidence; viable manager, role, and runway | Outcome is undefined, intermittent, or financially unsupported |
| Contractor | Work is bounded, specialist, and independently acceptable | Deliverable, ownership, acceptance, communication, and exit | Continuous core judgment is being hidden in a statement of work |
| Advisor | Periodic judgment, review, or introductions are valuable but execution is not required | Relevant judgment, access boundaries, conflicts, cadence, concrete contribution | The venture expects an operator or uses the title for credibility only |
| Trainee | Character and trajectory are supported; capability can be learned in time | Learning plan and demonstrated skill progression | The milestone cannot wait or training risk is unsafe |
| Supplier | A defined non-strategic service or capacity can be governed | Service level, security, continuity, quality, pricing, and replacement | Supplier becomes sole owner of a potential advantage |
| Channel partner | Customer access, sales, delivery, or support expands reach around the advantage | Customer access, incentives, training, economics, information flow, quality, exit | Discount/control cost erases value or direct learning is lost |
| Strategic partner | Access beats ownership for a material resource and incentives can align | Pilot, data/IP/control, dependency, service, capability transfer, exit | Partner may appropriate the need or blocks future options |
| Proceed solo | Current resources can reach the next proof point | Milestone plan and explicit deferred gap | Founder is using solo work to avoid a proven, blocking complement |

## Cofounder gates

Do not average these gates:

```yaml
character:
  status: confirmed | mixed | contradicted | unknown
  behavioral_evidence: []
  contrary_evidence: []
fit_with_founder_and_stars:
  trust_status: confirmed | mixed | contradicted | unknown
  commitments: []
  complementary_resources: []
  overlap: []
  new_combinations: []
  remaining_gaps: []
fit_with_mission:
  status: confirmed | mixed | contradicted | unknown
  shared_customer_outcome: string
  founder_contribution: string
  candidate_contribution: string
  motive_or_horizon_conflicts: []
result: proceed | trial | lower_commitment | reject | separate
```

Require all three gates to pass before recommending cofounder status. Repeat the assessment from the candidate's perspective.

## Commitment and trust ledger

For each meaningful commitment, record:

- promise, owner, date, deadline, and definition of done;
- constraints and factors inside or outside the person's control;
- result, timing, and evidence;
- early warning, renegotiation, or concealment;
- judgment used when instructions were incomplete;
- repair behavior and joint retrospective.

Use `met`, `missed_with_early_disclosure`, `missed_without_accountability`, or `unresolved`. Do not infer stable character from one low-stakes result.

## Working-trial card

```yaml
trial_id: team-trial-###
originating_gap: gap-###
relationship_under_test: cofounder | employee | contractor | advisor | partner
real_deliverable: string
customer_or_venture_consequence: string
candidate_responsibility: string
founder_responsibility: string
ambiguous_judgment_expected: string
definition_of_done: string
deadline: string
scope_and_cost_limit: string
compensation_or_authority_checkpoint: string
data_ip_security_boundaries: string
communication_cadence: string
escalation_path: string
evidence_captured: []
retrospective_questions:
  - What happened versus the commitment?
  - What was disclosed early or late?
  - How did each party exercise judgment and repair disagreement?
  - Which complementary resource actually changed the outcome?
  - Would both parties choose the relationship again under stated terms?
decision: proceed | extend_once | change_relationship | reject | separate
```

## Partner resource boundary

| Resource position | Default direction |
|---|---|
| Strong and advantage-producing | Keep strategic; maintain and evolve internally |
| Strong but not relevant | License, lease, codevelop, or divest only without distraction |
| Weak but potentially advantage-producing | Invest or use a partner as a temporary learning bridge |
| Weak and non-differentiating | Outsource with service, security, continuity, and exit controls |

Audit every partner for incentives, price/discount, control, customer access, information flow, data/IP, confidentiality, quality, support, concentration, replacement, termination, and risk of becoming a competitor.

## Artifact outline

```markdown
# Team and Partner Decision

## Gap and milestone
- Required outcome:
- Originating gap and evidence:
- Milestone, duration, deadline, constraints:

## Complementary-STARS charter
| Category | Current team | Required complement | Proof | New combination enabled |

## Relationship Decision
- Selected form:
- Strategic-resource rationale:
- Why other forms lose:
- Proceed-solo alternative:

## Role and decision rights
- Owned outcomes:
- Consulted decisions:
- Reserved decisions:
- Access and information boundaries:
- Escalation and removal conditions:

## Evaluation and trial
- Required evidence:
- Trial card:
- Reciprocal assessment:
- Completion gate:

## Risks and professional-review issues
- Incentives, conflicts, concentration, continuity, data/IP, safety:
- Legal/accounting/tax/employment issues for qualified review:

## Disposition
- COFOUNDER TRIAL | EMPLOYEE | CONTRACTOR | ADVISOR | SUPPLIER | PARTNER | TRAINEE | PROCEED SOLO | SEPARATE | REJECT | NEEDS EVIDENCE
- Strongest support, contradiction, and unknown:

## Next Action
- Owner, action, due date, completion evidence:

## Handoff
- Recipient, artifact, evidence IDs, requested decision:
```

## Candidate-neutral role charter

```yaml
role_id: role-###
originating_gap_id: gap-###
milestone: string
relationship_type: string
outcome_owned: string
definition_of_done: string
duration_and_recurrence: string
decision_responsibility: string
authority_boundary: string
manager_or_counterpart: string
required_stars: []
useful_stars: []
job_relevant_evidence: []
working_trial: string
strategic_resource_access: string
data_ip_security: string
compensation_or_equity_questions_for_review: []
failure_and_exit_conditions: []
residual_gap: string
```

## Final audit

Reject the artifact unless it:

- starts with a gap, outcome, and next milestone rather than a preferred person;
- distinguishes complementary resources from duplicated capacity;
- selects one relationship form and explains rejected alternatives;
- defines decision rights, strategic-resource control, evidence, and exit;
- uses behavioral and job-relevant evidence without protected-trait inference;
- gates cofounder status on character, mutual trust/complementary STARS, and cocreated mission;
- ends with one real, owned action and a return to `$unleash-gaps`.
