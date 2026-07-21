---
name: unleash-experiment
description: Design the fastest credible, precommitted test of a venture's highest-risk assumption and route its execution to the right specialist. Use for concierge, prototype, smoke, pricing, pre-sale, usability, A/B, technical-feasibility, channel, or delivery experiments; for making a Minimum Viable Solution testable; or whenever a team must turn an assumption into a bounded evidence-producing action before building, launching, or deciding.
---

# Unleash Experiment

Design one experiment that can change a real decision. Fix its interpretation before anyone sees results. Do not reward motion, compliments, or a polished prototype when the disputed assumption concerns behavior, payment, delivery, or another harder signal.

Read [references/playbook.md](references/playbook.md) before selecting a test, writing thresholds, or handing off execution. Use its protocol schema, test-selection matrix, maturity gates, trace requirements, and worked examples.

## Decision responsibility

Decide which runnable test will resolve the highest-risk assumption fastest and credibly enough to inform the named venture decision. Own the experiment design and precommitment, not the downstream measurement or strategic decision.

## Inputs

- The decision this test must inform.
- The latest approved wedge: one reachable customer set, one need, one key advantage, required acceptance enablers, and explicit non-goals.
- Critical assumptions with current status, supporting and conflicting evidence, and evidence labels.
- Current alternatives, price or commitment hypothesis, customer access, budget, time, safety, privacy, legal, and operational constraints.
- The available prototype or product, its maturity, the repository or live surface when relevant, and known confounds.
- Canonical project state in `.icstack/project.json`, the JSONL evidence, assumption, experiment, decision, and handoff logs, plus relevant files in `.icstack/artifacts/`.

## Outputs

- One versioned experiment plan with hypothesis, assumption type, decision enabled, participants, eligibility, exposure, comparison where useful, procedure, instrumentation, primary metric, numerator, denominator, sample boundary, observation window, pass threshold, fail threshold, inconclusive range, guardrails, cost cap, stop rules, privacy constraints, and outcome routing.
- A precommitment record created before the first participant, exposure, query against result data, or execution of the tested behavior.
- A tool-trace ledger for every repository, product, research, state, or execution claim made during this workflow.
- A handoff to the specialist authorized and equipped to execute the test.

## Authority boundaries

- May inspect venture artifacts, a repository, instrumentation, a runnable surface, and lawful current evidence; may create or update the experiment plan; is the sole specialist permitted to register the planned experiment in `icstack` when available.
- May choose the cheapest faithful experiment and the minimum prototype fidelity needed to expose the disputed behavior.
- Must not widen the customer, need, key advantage, MVS, or strategic scope. Return contradictions to `$unleash-wedge`, `$unleash-needs`, or the relevant owner.
- Must not move thresholds after results or exposure, label a survey as a behavior test, treat praise as willingness to pay, or declare the experiment successful.
- Must not expose participants to material risk, collect unnecessary personal data, deceive prospects, spend money, publish, send outreach, or run another consequential external action beyond granted authority.
- Must not claim research, execution, exposure, payment, telemetry, or test completion without a matching successful tool trace and a durable evidence locator.
- Must not start or complete the experiment record and must never cancel a running
  record. The accepted execution specialist may start the existing ID exactly at first
  real exposure. Before any exposure, this specialist may cancel its own still-planned
  record only when the locked protocol is unsafe, unlawful, infeasible, or superseded;
  preserve a nonempty reason and any available evidence. `$unleash-measure` alone
  scores raw results and terminalizes a running record.

## Stop condition

Stop when exactly one high-risk assumption has a runnable, versioned test with a precommitted decision rule and an accepted execution handoff. Alternatively, stop and route elsewhere when direct observation or research is cheaper, the wedge is contradictory, representative exposure is unavailable, safety or consent is unresolved, instrumentation cannot support the metric, or the available fidelity cannot isolate the disputed value.

## Handoff contract

Choose exactly one execution receiver for the current run:

- Send technical-feasibility tests to `$unleash-build` with the exact repository target, command or workload, expected measurement, environment, threshold, and artifact path.
- Send moderated customer, prototype, concierge, or usability tests to `$unleash-interviews` or `$unleash-qa` with participant criteria, script, consent rules, observation protocol, and stop rules.
- Send live acquisition, smoke, pre-sale, pricing, channel, or outreach tests to `$unleash-launch` or `$unleash-outreach` with the approved audience, promise, channel, spend cap, exposure denominator, and external-action authority.
- Require the executor to preserve the locked plan, append raw execution traces, and report deviations without changing the original protocol.
- Require the executor to send raw results and deviations to `$unleash-measure`, which owns calculation against the locked rules and terminal experiment state. Measurement decides its own single next handoff after scoring; this workflow does not emit a second receiver.

The recipient accepts only when the artifact exists, its inputs are current, thresholds are exhaustive and locked, instrumentation can produce the denominator, constraints are feasible, authority is explicit, and one named owner accepts the next action. Record acceptance with `icstack handoff check` when available.

## Artifact

Create or update the canonical project artifact:

```text
.icstack/artifacts/experiment-<experiment-id>-plan.md
```

Store raw traces and later results beside the plan without rewriting it:

```text
.icstack/artifacts/experiment-<experiment-id>-protocol-snapshot.*
.icstack/artifacts/experiment-<experiment-id>-traces.jsonl
.icstack/artifacts/experiment-<experiment-id>-result.*
```

Make the plan self-contained and portable. Include the machine-readable envelope and protocol fields from the playbook. Record every consumed artifact with version, timestamp, and digest or stable revision when available. No core decision may exist only in chat.

## Workflow

### 1. Discover state and tools

1. Locate the project root and repository without assuming a host-specific path. Prefer `icstack project-root`, `icstack context --json`, `icstack status --json`, and `icstack artifact list` when the CLI exists. Otherwise inspect `.icstack/project.json`, `.icstack/evidence.jsonl`, `.icstack/assumptions.jsonl`, `.icstack/experiments.jsonl`, `.icstack/decisions.jsonl`, `.icstack/handoffs.jsonl`, and `.icstack/artifacts/` directly, then report anything unavailable.
2. Read the newest approved wedge, assumption records, evidence ledger, price hypothesis, prior experiments, and relevant product or repository state. Reject stale or contradictory inputs; do not silently combine versions.
3. Inspect the tools actually available for files, shell, repository, browser, telemetry, research, and external actions. Use appropriate tools when the workflow depends on current or repository facts.
4. Start the tool-trace table immediately. Record the tool or command, timestamp, target, result or exit status, durable output locator, and the exact claim supported. A proposed command is not a trace.
5. If one missing fact blocks experiment design, ask one important question. Stop asking once the bottleneck is clear.

### 2. Select one highest-risk assumption

1. List only assumptions whose failure could change the wedge, product, channel, economics, delivery, or decision.
2. Label each claim `OBSERVED`, `MEASURED`, `REPORTED`, `SOURCED`, `INFERRED`, `ASSUMED`, or `UNKNOWN`. Preserve conflicting evidence.
3. Select the assumption whose failure would force the largest near-term change and for which a credible test is presently possible. Do not select the easiest metric merely because it is available.
4. Write a falsifiable hypothesis naming the customer, condition, behavior or outcome, comparison where needed, observation window, and decision it enables.
5. If desk research or direct observation can settle the unknown more cheaply and faithfully, route to `$unleash-market`, `$unleash-alternatives`, or `$unleash-interviews` instead of manufacturing an experiment.

### 3. Choose the cheapest faithful test

1. Match the signal to the disputed assumption. Demand needs costly behavior; willingness to pay needs a real price or commitment; usability needs observed task behavior; technical feasibility needs a representative workload; channel and delivery claims need the actual path.
2. Prefer a manual or tool-enabled service, mock-up, or bounded prototype when it can expose the real decision without building the full system.
3. Change one material variable where possible. Add a comparison only when it reduces a specific causal ambiguity.
4. Choose enough fidelity to prevent presentation defects from corrupting the test, but do not polish untested scope.
5. For MVS work, identify the maturity gate: mock-up, alpha, beta, or business-system test. A product demo cannot stand in for price, channel, message, ordering, payment, delivery, onboarding, support, or measurement.

### 4. Precommit the complete protocol

Before any exposure or result access, write all fields below:

- One primary metric with an event definition, numerator, denominator, unit of analysis, eligibility rule, exposure rule, exclusion rule, data source, and calculation.
- A bounded sample with recruitment source, allocation if any, target count, minimum analyzable count, sample rationale, and explicit stopping rule. Do not use a universal sample-size superstition.
- An observation window with start condition, end condition, duration, timezone, and late-event treatment.
- Non-overlapping, collectively exhaustive pass, fail, and inconclusive rules. State every boundary and which rule owns equality.
- Guardrail metrics with hard-stop thresholds; maximum cost, time, contacts, and exposure; and participant safety, consent, privacy, and legal constraints.
- Known confounds, fidelity requirements, procedure, instrumentation check, raw-evidence locations, deviation log, and exact candidate routes for each result.

Write the plan, mark it `precommitted`, capture its timestamp and stable revision or content digest, and register the same metric and threshold summary with `icstack experiment add` when available. Leave it planned. The accepted execution specialist starts the existing ID only at first real exposure; `$unleash-measure` alone records completion or cancellation after a run begins and raw results exist.

If any protocol field changes before exposure, create a new version and supersede the old draft. If it changes after exposure or result access, preserve the locked plan, log the deviation, treat the changed analysis as exploratory, and create a new experiment for confirmatory use. Never relabel the original threshold.

### 5. Verify runnability

Run a dry check of every dependency that can be checked without consuming the test:

- Confirm that participant eligibility and recruiting access are real.
- Confirm that the tested surface or workload can run at the required maturity.
- Confirm that the primary event and denominator can be captured and reconciled.
- Confirm that payments, message delivery, ordering, support, and other business-system paths are testable when they are part of the claim.
- Confirm that consent, privacy, safety, cost, and external-action authority are explicit.
- Confirm that the executor can write raw results without modifying the locked plan.

Use tools to perform these checks. Record successful and failed traces. If a required
dependency cannot yet be verified, leave the experiment `planned` and mark the plan
blocked; do not claim readiness. If a pre-exposure check establishes that the locked
protocol cannot safely, lawfully, or feasibly run, or that a newer plan supersedes it,
cancel the still-planned record with `icstack experiment cancel <id> --result
"<durable reason>"` and optional evidence. Never use planned cancellation to rewrite
a threshold, hide a weak design, or terminalize a record after exposure.

### 6. Register and hand off

1. Create the durable plan before reporting completion.
2. If `icstack` is available, add the experiment with the complete threshold summary and deadline, use the returned ID in the canonical artifact filename, and preserve the command output in the trace. Do not compress away the denominator or the inconclusive rule.
3. Name one execution owner and one destination skill based on the test type. Send exactly one current handoff to that executor.
4. Define acceptance criteria, the raw-evidence path, the executor's completion condition, and the downstream contract requiring the executor to send raw results to `$unleash-measure`. The downstream contract is not a second current handoff.
5. Record the handoff with `icstack handoff check --from unleash-experiment --to <executor> --artifact <plan-path> --headings "experiment:,thresholds:,instrumentation_check:,handoff:,next_action:"` and run `icstack validate`. Preserve command outputs and exit statuses. A failed handoff or validation is a blocker; never edit `.icstack/*.jsonl` directly.
6. Do not start or complete the record and do not execute consequential external
   steps. A ready plan is `PLANNED`, not `RAN`. Planned cancellation is permitted only
   under the pre-exposure rule above; after start, route every terminal result to
   `$unleash-measure`.

## Closure

End every run with this exact structure:

```text
STATUS: done | done with concerns | blocked | needs context
DECISION: <the one experiment selected and why, or why no experiment is justified>
EVIDENCE:
- <artifact or evidence ID, label, locator, strongest support>
- <artifact or evidence ID, label, locator, strongest conflict>
- TOOL TRACE: <successful tool call or command and output locator, or NOT EXECUTED>
NEXT ACTION:
- Owner: <one person or specialist>
- Action: <one concrete action>
- Artifact: <path that will be created or updated>
- Completion condition: <observable threshold or state>
- Due or cadence: <date, window, or trigger>
HANDOFF:
- To: <$unleash-build | $unleash-interviews | $unleash-qa | $unleash-launch | $unleash-outreach | another owner>
- Artifact: <exact plan path and locked revision>
- Acceptance criteria: <what the recipient must verify>
```

Use `done` only when the plan is durable, locked, runnable, and accepted for execution. Use `done with concerns` when nonblocking limitations are explicit. Use `blocked` when the test cannot safely or credibly run. Use `needs context` only when one missing user fact prevents the design. Make the next action executable; never end with “do more research,” “keep testing,” or “think about it.”
