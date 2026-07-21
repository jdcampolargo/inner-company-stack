---
schema_version: 1
artifact_id: {{ARTIFACT_ID}}
project_id: {{PROJECT_ID}}
owner: unleash-scale
created_at: {{DATE}}
status: draft
---

# {{TITLE}}

## Decision

- Scale unit, segment, period, and evidence window:
- Scale-readiness verdict: `NOT_READY_TO_SCALE` / `READY_FOR_BOUNDED_OPERATIONAL_EXPERIMENT` / `READY_FOR_BOUNDED_MODEL_EXPERIMENT` / `READY_FOR_NEXT_BOUNDED_INCREMENT`
- Proposed trajectory: `CONTINUE` / `NARROW` / `REDESIGN` / `RUN_ANOTHER_EXPERIMENT` / `PIVOT` / `STOP` / `RESULT_PENDING_MEASUREMENT` / `BLOCKED_NO_RECOMMENDATION`
- Route: `readiness_validation` / `operational_improvement` / `model_change` / `none`
- Decision owner: `$unleash-decision` for a six-way outcome; `$unleash-measure` for pending results
- Exact prerequisite when not ready:

## Evidence

- Supporting evidence IDs, classification tags, sources, methods, denominators, and windows:
- Conflicting evidence IDs:
- Actuals-only cutoff:
- Forecasts used, if any, and why they are not treated as actuals:

## Contradictions and unknowns

- Founder heroics, one-off channels, hidden subsidies, weak repeat use, quality decline, cash constraints, or unresolved current risk:
- Missing or corrupt telemetry:
- Assumption IDs and falsifiers:

## Work product

### Readiness gates

| Gate | Threshold IDs | Result | Supporting evidence IDs | Conflicting evidence IDs | Exact gap |
|---|---|---|---|---|---|
| Repeatable customer acceptance | | | | | |
| Credible unit economics | | | | | |
| Delivery reliability | | | | | |
| Cash and runway | | | | | |
| Critical risk | | | | | |
| Advantage preservation | | | | | |

### Customer acceptance

- Behavior and repeatability unit:
- Cohorts or periods, numerator, denominator, and derived rate:
- Price or costly commitment:

### Unit economics and cash

- Actual contribution and contribution margin:
- Forecast-versus-actual result:
- Reachable-volume, downside, working-capital, runway, and payback result:

### Delivery reliability

- End-to-end path and repeated realistic deliveries:
- Reliability, failure, recovery, and customer-value results:
- Current safe capacity in the declared unit and period:

### Process and bottleneck

- Process-map path:
- Measured bottleneck and causal evidence:
- Current throughput, safe capacity, reachable demand, feasible served volume, and constraint-shift risk:

### Route and option decision

- Why `readiness_validation`, `operational_improvement`, `model_change`, or `none`:
- Selected candidate and rejected options:
- Strategic resources retained and premises requiring revalidation:

### Investment and risk

- Reproducible investment-model path and check command:
- Break-even type, volume, horizon, and reachable-demand evidence:
- Leverage metric with numerator, denominator, units, horizon, and threshold:
- Guardrails, accepted scope and authority, stop-loss, rollback, and residual risk:

### Bounded experiment or increment

- Candidate experiment path and canonical `xp_` ID after `$unleash-experiment` registration:
- Owner, authorization record, budget cap, and irreversible-exposure cap:
- Success, failure, inconclusive, and guardrail thresholds:
- Observation window, instrumentation, rollback, and all six result branches:

### Post-increment feedback loop

- State: `NOT_RUN` / `CAPTURED`
- Customer outcome and behavior changes, with evidence IDs:
- Actual-versus-plan finance and material variance explanations:
- Delivery, process, quality, support, capacity, and risk learning:
- Network density, liquidity, concentration, and safety changes, if applicable:
- Founder engagement and perseverance evidence:
- STARS gained, strengthened, weakened, or lost:
- New or resolved resource gaps:
- Current market and technology changes:
- Earliest changed premise, owner, and update completion condition:

## Recommendation

- Proposed six-way outcome, or exact pending/blocked state:
- Rationale and strongest contradiction:
- Scope and reversal condition:
- State explicitly that `$unleash-decision` owns the final strategic outcome and that no increment is authorized without a decision record and named authority.

## Next action

- Owner:
- Action:
- Completion condition:

## Handoff

- Exactly one next specialist:
- Input and output artifact paths:
- Evidence IDs and open assumption IDs:
- Decision requested from the receiver:
- Completion condition:
