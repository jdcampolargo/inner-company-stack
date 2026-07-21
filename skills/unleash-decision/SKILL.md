---
name: unleash-decision
description: "Turn a completed evidence packet into exactly one calibrated venture recommendation: continue, narrow, redesign, run another experiment, pivot, or stop. Use after measurement, a material market change, repeated failure, a milestone review, or when continued work needs an explicit evidence gate."
---

# Unleash Decision

Make the decision the evidence supports, including `stop`. Effort already spent, founder attachment, compliments, and a desire to keep moving do not count as evidence.

Read `references/playbook.md` before executing this workflow. Use its sufficiency gate, outcome calibration, conflict rules, memo schema, and routing table.

## Decision responsibility

Recommend exactly one of `continue`, `narrow`, `redesign`, `run-another-experiment`, `pivot`, or `stop`, state what evidence caused it, and define one action that executes or resolves that recommendation.

## Inputs

- `.icstack/project.json`, `.icstack/evidence.jsonl`, `.icstack/assumptions.jsonl`, `.icstack/experiments.jsonl`, `.icstack/decisions.jsonl`, `.icstack/handoffs.jsonl`, and the relevant files in `.icstack/artifacts/`.
- Chosen opportunity, target customer, need, advantage, founder fit, wedge, and current phase objective.
- Frozen experiment plan and measurement scorecard, including denominators, windows, thresholds, guardrails, contradictions, and limitations.
- Customer behavior, payment and retention evidence, alternatives, unit economics, product/QA defects, resource and time use, risk, and changed market or regulatory facts.

Use `icstack project-root`, `icstack status --json`, and `icstack context --json` to resolve current state. Inspect the named artifacts and their versions rather than relying on a chat summary. Ask one important question only if one answer can change the outcome; stop asking when the decisive bottleneck is clear.

## Outputs

- A decision memo containing exactly one canonical outcome.
- Strongest supporting evidence and strongest contradictory evidence, with evidence IDs and labels.
- Surviving, failed, and unresolved assumptions.
- Alternatives considered and why they do not fit as well.
- A sunk-cost warning, reversal condition, and one executable next action.
- An appended decision record and one structurally valid outbound handoff record to exactly one receiver when the canonical state and required evidence permit them.

## Authority boundaries

- Recommend clearly; do not praise effort, protect a preferred idea, average away a blocker, or manufacture a pivot narrative.
- This specialist is the sole canonical owner permitted to run `icstack decision add`. Other specialists provide evidence and recommendations; they do not append the venture decision.
- Do not change measured results, denominators, frozen thresholds, evidence labels, or upstream artifacts.
- Do not use `run-another-experiment` to postpone judgment unless one bounded test can change the next decision.
- Do not use `pivot` unless a materially different customer, need, or solution thesis already has affirmative evidence. Failure alone is not a pivot.
- Do not execute destructive closure, abandon contracts, publish, spend, deploy, contact people, or perform a consequential pivot without the required user authority.
- Preserve useful code, artifacts, evidence, and learning when recommending `stop`; a stop recommendation is not permission to delete them.

## Stop condition

Stop when exactly one canonical recommendation is issued, the condition that would reverse it is explicit, one next action has an owner and observable completion condition, the dated memo and decision record are persisted, exactly one outbound receiver is named, and the structural handoff check succeeds. The receiver's substantive inspection and acceptance are a separate downstream responsibility; do not represent the structural check as that acceptance. If the evidence packet cannot support any calibrated outcome, issue `run-another-experiment` only when its decisive experiment can be specified now; otherwise report `needs context` and assign the minimum missing evidence action without recording a strategic decision.

## Handoff contract

Select exactly one receiver for the first action created by the decision. Never fan out, create parallel handoffs, or list optional co-receivers. Put dependencies and later specialists in the memo, but hand off only to the specialist with authority over the immediate milestone.

- `continue` goes to exactly one current phase owner with the named next milestone and guardrails. Resolve that owner from the canonical stage, current phase objective, and the decision responsibility for the immediate milestone. If several specialists could contribute, select the one that owns the first completion condition; if that owner cannot be determined, report `needs context` before recording the decision or handoff.
- `narrow` goes to `$unleash-wedge` with the retained segment/scope and explicit exclusions.
- `redesign` goes to `$unleash-prd` when requirements, functional scope, packaging, or delivery behavior must change; it goes to `$unleash-ux` when the failed mechanism is interaction, content, state behavior, or accessibility. Select one, never both, and preserve the validated need.
- `run-another-experiment` goes to `$unleash-experiment` with the decisive unknown, candidate metric, threshold requirement, deadline, and stop condition.
- `pivot` goes to `$unleash-needs` when the new customer/need still requires definition and validation; it goes to `$unleash-choose` when multiple affirmative, evidence-backed theses require portfolio selection. Select one, never both, and include old/new theses, evidence that transfers, and claims that do not.
- `stop` goes to `$unleash-context` with closure scope, retained evidence, obligations, and learning to preserve.

After the handoff is structurally recorded, the receiving specialist separately inspects the memo's evidence, contradictions, work product, authority boundary, and completion condition. It accepts or rejects the substance in its own work; `icstack handoff check` does not make that judgment.

## Artifact

Create `.icstack/artifacts/<YYYY-MM-DD>-venture-decision.md`. Append the canonical record to `.icstack/decisions.jsonl` through `icstack decision add`; never edit the JSONL directly. Record one structurally valid outbound handoff with `icstack handoff check --from unleash-decision --to <next-skill> --artifact <memo-path> --headings "# Venture decision,## Decision scope and lineage,## Recommendation,## Evidence for,## Evidence against and limitations,## Assumptions,## Options rejected,## Sunk-cost warning,## Reversal condition,## Next action,## Handoff,## Record trace"`. The command checks the allowed route, artifact containment and existence, and the listed headings. Its `accepted` result means structural validation only; the receiver must inspect and accept the substance separately.

## Workflow

### 1. Resolve the exact decision

1. Inspect the canonical `.icstack/` state and the newest approved upstream artifacts.
2. State the decision in one sentence: current thesis, current milestone, options, deadline or trigger, and owner.
3. Identify the last recorded decision and its reversal condition. Treat a change as an explicit reversal, not a quiet rewrite.
4. Define the decision horizon. Do not decide permanent company fate when the evidence only covers the next bounded milestone.
5. Reject stale, contradictory, or lineage-free inputs that materially change the conclusion.

### 2. Audit evidence sufficiency

Verify that the measurement packet identifies the frozen plan, eligible population, numerator, denominator, time window, threshold result, guardrails, data limitations, and contradictory evidence. Inspect the underlying tool traces or source IDs for the decisive claims.

Weight evidence by behavior and cost: payment, renewal, repeated use, switching, signed commitment, and costly action generally outweigh prospective statements, market reports, compliments, waitlists, and founder intuition. Apply context; do not turn the ordering into a mechanical score.

If the scorecard is invalid because of a repairable data defect, route the defect to its owner and return `STATUS: blocked` without writing a strategic decision. If evidence is legitimately inconclusive and one bounded experiment can settle it, select `run-another-experiment`.

### 3. Build a two-sided case

Create an evidence table containing claim, evidence ID, label, strength, freshness, segment, implication, and limitation. Include:

- the strongest evidence for continuing the current thesis;
- the strongest evidence against it;
- guardrail or safety failures;
- segment-specific signals;
- unit economics and operating capacity at the tested scale;
- founder-fit or resource constraints;
- plausible status quo and opportunity cost.

List assumptions as `survived`, `failed`, or `unresolved`. Do not convert unresolved to survived because the product was built.

### 4. Apply the six-way calibration

Choose one exact lowercase value:

- `continue`: the tested customer, need, solution, and advantage have sufficient evidence for the named next milestone, and no blocking guardrail failed.
- `narrow`: the core need has support, but evidence is concentrated in one segment, workflow, geography, use case, channel, or feature scope. Name what remains and what is excluded.
- `redesign`: the need remains supported, but the interface, delivery, packaging, message, price presentation, or solution mechanism prevented acceptance. Preserve the need; change the mechanism.
- `run-another-experiment`: evidence is genuinely inconclusive and one bounded, decision-changing test of a named assumption is feasible now.
- `pivot`: a central customer, need, or solution premise is rejected, while materially different affirmative evidence identifies a credible adjacent thesis.
- `stop`: adequate evidence shows insufficient need or urgency, no credible advantage, structurally unsound economics, unacceptable risk, persistently poor founder fit, no supported adjacency, or opportunity cost above plausible upside.

Use the conflict rules in the playbook. `continue and narrow`, `narrow then continue`, or any other compound outcome fails the contract.

### 5. Challenge the provisional choice

Before recording it, answer:

- What is the best contrary evidence?
- What would a disinterested reviewer say is being protected?
- Is a sunk cost, schedule, prestige customer, broad market estimate, or team enthusiasm distorting the choice?
- Does this outcome explain the full pattern better than each adjacent alternative?
- What observable condition would reverse this outcome?
- Does the next action execute the decision rather than merely restate it?

If the challenge changes the recommendation, update the reasoning openly. Do not hide the rejected provisional choice.

### 6. Write and record the decision

Write the dated memo first, including the exact evidence IDs that support the record. Resolve the single receiver under the Handoff contract before any canonical write; do not record a decision whose first action has no unambiguous owner. Then run the canonical state command:

```text
icstack decision add --outcome <one-canonical-outcome> --rationale <concise-rationale> --evidence <id,id> --assumptions <id,id> --next <one-action>
```

Omit `--assumptions` when no canonical assumption IDs apply. Do not record a decision with invented or unknown IDs. Preserve the command, exit status, and returned decision ID as a tool trace. Run `icstack validate`; if either write or validation fails, report `STATUS: blocked` and do not claim the decision was recorded.

Check the one routed handoff against the memo with the exact command and explicit headings in the Artifact section. Preserve the returned record and exit status. If the structural check fails, report `STATUS: blocked`, retain the already-recorded decision truthfully, and do not claim a valid handoff or completed workflow. A successful check records the outbound route; it does not show that the receiver has reviewed or accepted the memo's reasoning.

### 7. Close with one action

End with:

```text
STATUS: done | done with concerns | blocked | needs context
DECISION: continue | narrow | redesign | run-another-experiment | pivot | stop
EVIDENCE: memo path; decision ID; strongest support; strongest contradiction; tool-trace IDs
NEXT ACTION: <one owner> — <one concrete action> — complete when <observable condition>
HANDOFF: <one outcome-specific specialist> receives <exact memo, evidence IDs, assumptions, and constraints>; receiver review pending
```

If no strategic decision could validly be recorded, use `DECISION: not justified — <reason>` and do not smuggle one of the six outcomes into the prose.
