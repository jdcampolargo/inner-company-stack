# Unleash Decision playbook

Use this playbook after measurement, not in place of it. The board owns the next strategic recommendation and is the sole specialist permitted to append that recommendation with `icstack decision add`. It does not repair raw data, redesign the product, or reinterpret a founder's effort as traction.

## Canonical state and tool trace

Resolve state through the installed CLI:

```text
icstack project-root
icstack status --json
icstack context --json
icstack artifact list
```

The per-repository state is:

```text
.icstack/
  project.json
  evidence.jsonl
  assumptions.jsonl
  experiments.jsonl
  decisions.jsonl
  handoffs.jsonl
  artifacts/
```

Do not invent nested venture directories or write JSONL by hand. Record each inspection and write as a trace:

```yaml
trace_id: decision-trace-001
timestamp: 2026-01-01T12:00:00Z
tool: shell | filesystem | icstack
target: .icstack/experiments.jsonl
action: "Inspect frozen experiment record xp_..."
result: success | failure | blocked
exit_code: 0
output_summary: "Completed; evidence IDs ev_001, ev_002"
```

A tool trace proves the action occurred. It does not make the underlying claim true; retain source and evidence quality.

## Structural handoff and receiver acceptance

The decision workflow must record one outbound handoff to exactly one receiver. `icstack handoff check` verifies only that the route is allowed, the artifact is inside the project artifact root and exists, and the explicitly listed headings are present. The returned `accepted` field means those structural checks passed. It does not approve the decision's reasoning, evidence quality, authority, completeness, or actionability.

After that record exists, the receiving specialist separately inspects the evidence, strongest contradiction, work product, authority boundary, next action, and completion condition. The receiver then accepts or rejects the substance in its own work. Never treat a successful structural check as receiver acceptance, and never record parallel handoffs as a substitute for selecting the immediate decision owner.

## Decision packet sufficiency gate

Require the relevant subset of:

- current customer, need, preferable state, status quo, and chosen wedge;
- advantage relative to a named alternative;
- founder-fit and material resource gaps;
- frozen experiment identity and chronology;
- primary metric with eligibility, numerator, denominator, window, threshold, and status;
- guardrails, contradictory results, missing data, and uncertainty;
- behavior, payment, repeat use, retention, switching, support load, and delivery evidence;
- unit economics using actual tested values rather than only projections;
- QA defects or instrumentation limitations;
- time, cash, obligations, safety, legal/regulatory, and opportunity-cost constraints;
- prior decision and its reversal condition.

Not every early decision needs every item. Every decisive claim needs provenance, and every absence that could change the choice must be explicit.

Return the packet for repair when:

- a reported success has no matching tool trace or source;
- the rate lacks numerator, denominator, eligibility, or window;
- the threshold was changed after execution;
- contradictory evidence was omitted;
- actuals and projections are blended;
- a data-quality failure could reverse the result;
- the named evidence IDs do not exist in `.icstack/evidence.jsonl`.

If the gap is itself the tested uncertainty and can be resolved by one bounded experiment, `run-another-experiment` may be the correct decision. If the gap is merely broken measurement, block for repair.

## Evidence weighting

Use strength and relevance, not volume of prose. A practical ordering is:

1. Payment, renewal, expansion, repeated use, signed commitment, meaningful switching, or another costly customer action.
2. Observed workaround, repeated failure with the status quo, abandonment of an alternative, or direct pain behavior.
3. A well-designed costly experiment with frozen thresholds.
4. Repeated independent reports tied to past behavior.
5. Prospective statements about future behavior.
6. Current market sources, analogous products, and expert opinion.
7. Founder intuition and assumptions.

Context can change the weight. One high-value enterprise commitment may matter more than many casual consumer interviews. Explain the mechanism. Compliments, broad market growth, waitlist count, press interest, and code completed are not demand evidence by themselves.

## Outcome calibration table

| Outcome | Required pattern | Must name | Common misuse |
|---|---|---|---|
| `continue` | Strong enough evidence for current customer + need + solution + next milestone; guardrails acceptable | Next milestone, retained scope, monitoring threshold | Defaulting to motion because one metric passed |
| `narrow` | Core need supported; signal concentrated in a defined slice | Retained slice and explicit excluded slices | Calling any weak result a niche |
| `redesign` | Need supported; product/interface/delivery/packaging mechanism failed | Preserved need, failed mechanism, design acceptance test | Changing the customer or need while calling it redesign |
| `run-another-experiment` | Decision-critical uncertainty remains; one bounded test can resolve it | Assumption, population, metric, threshold, deadline, cost/guardrail, resulting branches | Indefinite delay or retesting a repeatedly failed premise |
| `pivot` | Central premise rejected; different thesis has affirmative evidence | Old thesis, new thesis, transfer/nontransfer evidence | Relabeling failure without evidence of an adjacency |
| `stop` | Adequate tests show no sufficient need/advantage/economics/fit, unacceptable risk, or superior opportunity cost; no supported adjacency | Work/spend to cease, obligations, retained learning, reversal trigger | Avoiding a clear stop by proposing another weak test |

`continue` does not mean scale. It advances only to a named milestone. Scale requires repeatable acceptance and sound economics.

## Conflict rules

Apply these before narrative judgment:

1. Strong target usage, paid demand, acceptable retention, and no blocking guardrail favor `continue`.
2. Positive evidence only in one clear segment favors `narrow`, even if the aggregate is mediocre.
3. Validated demand plus observed usability or delivery failure favors `redesign`, not `pivot`.
4. A decisive unknown such as willingness to pay, with a cheap bounded test and no repeated adequate failure, favors `run-another-experiment`.
5. Rejection by the original customer plus repeated paid use by a materially different customer can support `pivot`.
6. Several adequate tests showing no demand, no viable economics, and no adjacent signal favor `stop`.
7. A P0/P1 product defect can make demand results uninterpretable. If the need is independently supported, use `redesign` when the mechanism itself failed; use `run-another-experiment` only when a repaired test is still required to decide.
8. A safety, legal, privacy, or fraud guardrail can override a positive primary metric. Choose the outcome that fits whether the issue is remediable design, a central premise, or an unacceptable risk.
9. Bad instrumentation is not customer rejection. Block measurement repair unless a bounded experiment is the actual strategic action.

Never output more than one outcome. Explain near alternatives under “options rejected,” not in the recommendation field.

## Decision tree

```text
Is decisive evidence valid and sufficiently complete?
  no -> Is one bounded strategic experiment capable of resolving the actual unknown?
          yes -> run-another-experiment
          no, data/tool defect -> block for repair; record no strategic outcome
          no, missing authority/context -> needs context; record no strategic outcome
  yes -> Does the current customer + need have support?
          yes -> Does the current mechanism and scope work?
                  yes, sufficient for next milestone -> continue
                  works only in a defined slice -> narrow
                  need supported, mechanism failed -> redesign
                  one decisive unknown remains -> run-another-experiment
          no -> Is a materially different evidence-backed thesis visible?
                  yes -> pivot
                  no -> stop
```

Use the tree as a challenge, not a substitute for the evidence table.

## Assumption disposition

```yaml
- assumption_id: as_...
  statement: "..."
  prior_status: testing
  disposition: survived | failed | unresolved
  evidence_ids: [ev_...]
  implication: "..."
```

“Survived” means the current evidence did not reject the assumption at the contracted bar; it is not universal proof. Update a canonical assumption to `validated` or `invalidated` only through the CLI and only with known evidence IDs when that state matches the actual test.

## Sunk-cost challenge

Every memo must include:

- resources already spent, explicitly labeled unrecoverable;
- remaining future cost and opportunity cost;
- evidence that would justify future cost independent of past work;
- obligations that survive a stop or pivot;
- reusable assets and learning that should be preserved.

Do not use “we have come this far,” morale, schedule pressure, prestige, or quantity of code as a reason to continue.

## Reversal condition

Write one observable trigger that would cause a fresh decision review. It must name:

- evidence or event;
- threshold or qualitative gate;
- time horizon if applicable;
- which current assumption it changes.

Examples:

- Continue reversal: “Reopen if 30-day retained paid use falls below the frozen floor for two mature cohorts.”
- Narrow reversal: “Reopen excluded segments only after a separately precommitted test reaches its own threshold.”
- Stop reversal: “Reopen only if three qualified target customers independently take the named costly action; do not resume from market growth alone.”

## Outcome-specific next actions

| Outcome | Exactly one receiver | Valid next-action shape |
|---|---|---|
| `continue` | The single current phase owner that owns the immediate milestone | Deliver the named milestone while monitoring a guardrail. Resolve the owner from canonical stage, phase objective, and first completion condition; if ambiguous, block for context instead of fanning out. |
| `narrow` | `$unleash-wedge` | Rewrite customer/scope and exclusions, complete when acceptance criteria and recruitment screen match. |
| `redesign` | `$unleash-prd` for requirements, functional scope, packaging, or delivery behavior; otherwise `$unleash-ux` for interaction, content, state behavior, or accessibility | Select one receiver, never both. Change the failed mechanism, complete when the observed failure has a testable acceptance criterion. |
| `run-another-experiment` | `$unleash-experiment` | Freeze metric, denominator, thresholds, window, sample, deadline, cost cap, and guardrails before first exposure. |
| `pivot` | `$unleash-needs` when the new need requires validation; otherwise `$unleash-choose` when multiple affirmative theses require selection | Select one receiver, never both. Validate/select the new thesis and log which old claims are retired, complete at the specified gate. |
| `stop` | `$unleash-context` | Stop named future work/spend, handle obligations, archive artifacts, and write retained learning without deleting evidence. |

“Continue building,” “do more research,” “pivot,” and “close project” are not executable actions.

## Decision memo template

```markdown
# Venture decision

## Decision scope and lineage
- Current thesis and milestone:
- Frozen experiment and scorecard:
- Prior decision and reversal condition:
- Tool traces and artifact versions inspected:

## Recommendation
`continue | narrow | redesign | run-another-experiment | pivot | stop`

Exactly one value. Then state the bounded rationale.

## Evidence for
List evidence IDs, labels, strength, segment, and implication.

## Evidence against and limitations
Lead with the strongest contradiction. Include data/QA/risk limitations.

## Assumptions
| ID | Statement | Survived/failed/unresolved | Evidence | Implication |
|---|---|---|---|---|

## Options rejected
Explain why each adjacent outcome fits the observed pattern less well.

## Sunk-cost warning
Separate spent resources from future cost, obligations, and reusable learning.

## Reversal condition
Name the observable trigger and changed assumption.

## Next action
One owner, action, artifact, completion condition, and due date/cadence.

## Handoff
Exactly one recipient, exact inputs, constraints, receiver inspection condition, and stop condition. List dependencies as context, not additional receivers.

## Record trace
Memo write, `icstack decision add`, `icstack handoff check`, and `icstack validate` results.
```

## Canonical persistence

1. Save the memo under `.icstack/artifacts/<YYYY-MM-DD>-venture-decision.md`.
2. Confirm every cited evidence and assumption ID exists.
3. Resolve exactly one receiver for the first next action. If the current phase owner or outcome route is ambiguous, stop for context; do not fan out.
4. Run `icstack decision add` with exactly one `--outcome`. Only `$unleash-decision` may run this canonical command.
5. Capture the returned `dc_...` ID and exit result.
6. Run `icstack handoff check --from unleash-decision --to <one-recipient> --artifact .icstack/artifacts/<YYYY-MM-DD>-venture-decision.md --headings "# Venture decision,## Decision scope and lineage,## Recommendation,## Evidence for,## Evidence against and limitations,## Assumptions,## Options rejected,## Sunk-cost warning,## Reversal condition,## Next action,## Handoff,## Record trace"`.
7. Capture the handoff record and exit result. Treat `accepted: true` as structural validation only; do not claim receiver acceptance.
8. Run `icstack validate`.
9. If any command fails, report the failure; do not append JSONL manually or claim state is valid. The receiving specialist separately inspects and accepts or rejects the handoff substance before acting.

## Closure template

```text
STATUS: done | done with concerns | blocked | needs context
DECISION: <exactly one canonical outcome, or not justified if no record was valid>
EVIDENCE: <memo>; <decision ID>; <strongest support>; <strongest contradiction>; <trace IDs>
NEXT ACTION: <owner> — <action> — complete when <condition>
HANDOFF: <one outcome-specific specialist> receives <memo, evidence IDs, assumptions, constraints>; receiver review pending
```
