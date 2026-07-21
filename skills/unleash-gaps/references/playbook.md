# Resource-gap playbook

Use this reference to compare closure routes consistently and write the `resource-gaps` artifact under `.icstack/artifacts/`.

## Route families

| Route | Use when | Required proof | Typical rejection |
|---|---|---|---|
| Narrow or sequence | A smaller customer, need, feature, geography, or milestone preserves value | Re-scored fit and advantage plus a valid next learning step | Narrowing erases the meaningful need or path |
| Cofounder | The gap is core, enduring, judgment-heavy, and ownership-worthy | Substantive work trial plus complementary STARS and mission fit | Temporary shortage, untested trust, equity as cheap pay |
| Employee | Work is recurring, specifiable, and benefits from direct management | Work sample or trial showing the defined outcome | Role is a pile of unrelated founder tasks |
| Contractor or consultant | Work is bounded or specialist; retained ownership or learning is defined | Deliverable, acceptance test, transfer plan, exit | Strategic dependency without capability transfer |
| Deliberate development | The founder or team can learn within the opportunity window | Relevant behavior or independent task performance | Course completion without demonstrated capability |
| Serve customers | Workflow knowledge, proof, economics, or trust is missing | Delivered outcome and recorded learning or commitment | Customer used as unpaid research without real value |
| Tool, software, equipment, or license | Commodity capability exists and buying beats building | End-to-end task passes quality, cost, security, and switching gates | Novelty without fit gain; hidden integration burden |
| Prototype | A technical or acceptance uncertainty blocks the gate | Predeclared test result that changes a decision | Feature construction without a falsifiable question |
| Partner | Access matters more than ownership and incentives can align | Pilot or terms showing usable access, controls, and exit | Core advantage outsourced; sole-source risk unmitigated |
| Capital | Money buys a named, evidence-producing milestone | Use-of-funds, milestone, runway effect, and governance cost | Fundraising substitutes for cheap demand validation |
| Merger or acquisition | Structural combination uniquely unlocks the objective | Diligence and credible integration/access plan | Vague synergy, unacceptable loss of control, no integration owner |
| Defer, pivot, or stop | Timing, economics, authority, or access makes closure irrational | Explicit constraint and reversal condition | Indefinite parking with no review trigger |

## Option comparison

Compare serious routes with the same fields:

```yaml
route_id: route-###
gap_id: gap-###
family: narrow | develop | acquire | partner | defer | pivot | stop
method: string
resource_added_or_avoided: string
current_evidence: []
time_to_proof: string
cash_cost_range: string
opportunity_cost: string
runway_effect: string
integration_cost: string
control_and_ownership: string
data_ip_security: string
dependency_and_concentration: string
retained_learning: string
reversibility: high | medium | low
effect_on_advantage: strengthen | preserve | neutral | weaken | unknown
predicted_fit_change: string
proof_threshold: string
falsifier: string
authority_required: string
recommendation: pursue | fallback | reject
```

Prefer the route that reaches credible proof before the opportunity window closes while preserving value, strategic learning, and adequate control. Lowest cash price alone does not win.

## Artifact outline

Write the dated `resource-gaps` artifact with these sections:

```markdown
# Resource-Gap Decision

## Gate and next milestone
- Stage:
- Opportunity/customer/need:
- Milestone and deadline:
- Constraints:

## Critical gaps
| ID | Required outcome | Current state and evidence | Required state | Severity | Avoid by narrowing? |

## Strategic-resource boundary
| Gap | Resource position | Keep/build/bridge/outsource rationale | Review date |

## Route comparison
| Gap | Route | Time | Cost | Control | Dependency | Learning | Reversibility | Fit effect | Evidence |

## Route Decisions
### gap-###
- Chosen route and fallback:
- Owner and authority checkpoint:
- Budget/cost cap and deadline:
- Proof artifact and threshold:
- Stop rule and return gate:

## Rejected routes
Record why, evidence, and what could reopen each route.

## Venture implication
- Recommendation: CONTINUE | NARROW | RUN ANOTHER EXPERIMENT | PIVOT | STOP
- Strongest counterargument:
- Unresolved assumption:

## Next Action
- Action, owner, due date, completion condition:

## Handoff
- Specialist, artifact, evidence IDs, requested decision:
```

## Gap record

```yaml
gap_id: gap-###
originating_gate: broad_fit | specific_advantage | pre_scale | continuous_fit
opportunity_id: opp-###
customer_and_need: string
required_outcome_or_capability: string
current_state: string
required_state: string
evidence_ids: []
severity: blocker | material | monitor
opportunity_window: string
scope_reduction_alternative: string
strategic_resource_status: strategic | opportunistic | investment_worthy | outsourceable
routes_considered: []
chosen_route: string
fallback_route: string
owner: string
authority_checkpoint: string
cost_cap: string
deadline: string
proof_artifact: string
success_threshold: string
stop_rule: string
status: open | testing | closed | avoided | failed | infeasible
post_action_fit: unknown | weak | fair | good | very_good
return_gate: string
```

## Proof standards

- Capability: perform the real task at the required quality without the trainer or consultant.
- Capacity: sustain target throughput and quality for the declared period.
- Tool: complete an end-to-end representative workflow including integration and recovery.
- Customer knowledge: deliver value and record specific requirement or behavior changes.
- Partner: complete a bounded pilot and review access, incentives, service, data/IP, continuity, and exit.
- Person: complete a work sample or trial tied to the actual role; use `$unleash-team` for relationship choice.
- Capital: show which milestone the money buys and why a cheaper non-capital route does not suffice.

## Final audit

Reject the artifact unless each critical gap has:

- a requirement and evidence-backed current state;
- an avoid-by-narrowing comparison;
- at least two materially different serious routes or a reason only one exists;
- strategic-resource and dependency analysis;
- a chosen route, owner, authority checkpoint, cost cap, deadline, proof, and stop rule;
- one return gate and one next action.
