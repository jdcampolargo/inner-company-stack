# Specialist routing and handoffs

Route to the smallest specialist that owns the next decision. A specialist may read
other artifacts but must not absorb another specialist's authority.

## Discovery and founder fit

| Skill | Decision it owns | Artifact |
|---|---|---|
| `$unleash-passions` | Which fields merit sustained exploration now | `.icstack/artifacts/founder-passions.md` |
| `$unleash-needs` | Which candidate customer needs are researchable | `.icstack/artifacts/needs-tree.md` |
| `$unleash-solutions` | Which distinct solution mechanisms deserve comparison | `.icstack/artifacts/solution-hypotheses.md` |
| `$unleash-stars` | Which evidenced STARS resources are usable now | `.icstack/artifacts/founder-stars.md` and `.yaml` |
| `$unleash-star-opportunities` | Which resource intersections suggest unique candidates | `.icstack/artifacts/stars-intersections.md` |
| `$unleash-fit` | How well each need fits the founder's resources and persistence | `.icstack/artifacts/founder-fit-matrix.md` |
| `$unleash-gaps` | How to develop, acquire, partner for, or avoid missing resources | dated `resource-gaps` artifact |
| `$unleash-team` | Which complementary roles and working contracts are required | dated `team` artifact |
| `$unleash-choose` | Which evidence-backed opportunity receives focus | dated `opportunity-decision` artifact |

## Research, alternatives, and advantage

| Skill | Decision it owns | Artifact |
|---|---|---|
| `$unleash-market` | What current sourced market facts support or contradict the need | `.icstack/artifacts/market.md` |
| `$unleash-interviews` | What firsthand behavior and observation show | `.icstack/artifacts/interview-synthesis.md` |
| `$unleash-alternatives` | What customers actually use instead and why | `.icstack/artifacts/alternatives.md` |
| `$unleash-advantage` | Which customer-valued differences qualify as advantage hypotheses | `.icstack/artifacts/advantage-map.md` |
| `$unleash-network` | Whether a network mechanism has a viable local cell and testable liquidity threshold | dated `network` artifact plus topology and liquidity companions |
| `$unleash-risk` | Which regulatory, security, safety, and ethical constraints change the path | `.icstack/artifacts/risk-register.md` |

## Wedge and economics

| Skill | Decision it owns | Artifact |
|---|---|---|
| `$unleash-wedge` | The narrowest complete value loop and first bowling pin | dated `wedge` artifact |
| `$unleash-experiment` | The cheapest decisive test and precommitted threshold | `.icstack/artifacts/experiment-<id>-plan.md` |
| `$unleash-pricing` | The price hypothesis and willingness-to-pay test | dated `pricing` artifact |
| `$unleash-finance` | Whether the linked statements, unit economics, cash, and runway reconcile | dated `finance` artifact plus model companions |
| `$unleash-capital` | The least constraining resource and financing plan | `.icstack/artifacts/capital-and-runway.md` |

## Product and engineering

| Skill | Decision it owns | Artifact |
|---|---|---|
| `$unleash-prd` | Evidence-traceable product requirements and exclusions | `.icstack/artifacts/product-prd.md` |
| `$unleash-ux` | Implementable flows, states, interactions, and accessibility | `.icstack/artifacts/design-ux-spec.md` |
| `$unleash-architecture` | Technical boundaries, data/control flows, failures, and tests | `.icstack/artifacts/engineering-architecture.md` |
| `$unleash-build` | The tested implementation of approved scope | code, tests, and `.icstack/artifacts/engineering-implementation-report.md` |
| `$unleash-review` | Which defects, contradictions, and completeness gaps must be fixed | dated `.icstack/artifacts/*-code-review.md` |
| `$unleash-qa` | Whether actual behavior meets acceptance criteria | dated `.icstack/artifacts/*-qa-report.md` |

## Launch, learning, and scale

| Skill | Decision it owns | Artifact |
|---|---|---|
| `$unleash-launch` | Whether the solution is operationally ready to release | `.icstack/artifacts/launch-plan.md` |
| `$unleash-outreach` | Which direct messages/actions reach the first customers | `.icstack/artifacts/sales-outreach-plan.md` |
| `$unleash-measure` | What results occurred, with method and denominator | dated measurement scorecard |
| `$unleash-decision` | Continue, narrow, redesign, experiment, pivot, or stop | dated venture decision memo |
| `$unleash-scale` | Whether and how to scale an earned, repeatable loop | `.icstack/artifacts/scale-readiness-and-plan.md` |
| `$unleash-context` | Whether the evidence, lineage, and handoff record is trustworthy | `.icstack/artifacts/context-restart.md` |

After every bounded scale increment, `$unleash-scale` must capture the changed
customer, economics, delivery, founder-engagement, STARS, gap, market, technology,
network, and risk evidence. It then routes exactly one earliest changed premise back
to its owner or sends a scored strategic implication to `$unleash-decision`.

## Minimum handoff

Reject a handoff unless it includes:

1. The stable venture or opportunity ID.
2. The exact decision requested from the receiver.
3. Input artifact paths and evidence IDs.
4. Supporting and contradictory evidence.
5. Open assumptions and the riskiest unknown.
6. The receiver's output artifact path.
7. A completion condition and authority boundary.

When a receiver finds weak upstream work, create a change request and return it to the
owner. Do not silently invent the missing evidence.
