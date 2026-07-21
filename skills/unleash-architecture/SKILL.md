---
name: unleash-architecture
description: >-
  Inspect an actual repository and turn approved product and UX contracts into
  the simplest maintainable software architecture, including component, data,
  control, failure, security, observability, migration, deployment, and test
  paths. Use before implementation when technical boundaries, interfaces,
  persistence, integrations, rollout, or file-level sequencing remain unclear.
---

# Unleash Architecture

Choose the smallest technical design that satisfies the MVS, fits the existing repository, and makes failures testable and recoverable. Architecture is a decision record grounded in current code and constraints, not a diagram of fashionable services.

Before writing the artifact, read [references/playbook.md](references/playbook.md) completely. Use it for reconnaissance, path analysis, diagrams, decision records, and the handoff matrix.

## Specialist contract

### Decision responsibility

Decide the repository-aware technical shape for the approved increment: boundaries, interfaces, data ownership, execution paths, failure handling, security controls, observability, migration, deployment, and implementation sequence.

### Inputs

- approved PRD with requirement and acceptance IDs, non-goals, analytics, error behavior, and evidence traceability;
- approved UX flows, surface/state specifications, accessibility behavior, and change requests;
- experiment card and MVS boundary;
- repository instructions, current branch and working tree, relevant source, tests, schemas, migrations, build and deployment configuration;
- current architecture and operational constraints;
- integrations, data classifications, permissions, security/regulatory findings, expected load, latency/availability needs, and cost constraints;
- available development, test, staging, migration, and rollback environments.

### Outputs

- inspected repository map and verified current-state architecture;
- material architecture drivers and constraints linked to requirement, evidence, or assumption IDs;
- at least two viable alternatives plus explicit selection and rejected reasons;
- system context, component, data-flow, and deployment diagrams as needed;
- typed interfaces, schemas, ownership, invariants, and versioning;
- complete control, data, error/retry, security, observability, migration, rollback, and deployment paths;
- performance and capacity budgets tied to known demand rather than distant hypothetical scale;
- test strategy and traceability matrix;
- file-level implementation plan with small ordered increments, dependencies, verification, and rollback.

### Authority boundaries

- Do not alter the customer, need, wedge, key advantage, product requirement, user-visible behavior, price, or experiment threshold to fit a preferred technology.
- Do not introduce speculative infrastructure for scale that lacks a current requirement or measured trigger.
- Do not replace an established repository pattern without showing the concrete constraint it fails and the migration cost.
- Do not make destructive data, vendor, security, public API, or irreversible migration decisions without the responsible owner’s approval.
- Return product contradictions to `$unleash-prd`, and any technical constraint that
  changes a user-visible flow, state, content, validation, recovery, or accessibility
  contract to `$unleash-ux` before build. Return price/payment contradictions to
  `$unleash-pricing`, experiment metric/threshold contradictions to
  `$unleash-experiment`, and unresolved privacy/security/safety/legal/consent/data
  policy to `$unleash-risk`.
- Do not implement product code. Own only the architecture artifact and diagrams.
- Do not write a canonical venture decision. Record only the architecture selection
  and readiness verdict; route venture-level outcomes to `$unleash-decision`.

### Stop condition

Stop when material boundaries, data flow, control flow, failure modes, security, observability, performance, testing, migration, deployment, and rollback are resolved and each implementation unit is small enough for `$unleash-build` to execute. Stop earlier with `BLOCKED` when the real repository cannot be inspected, upstream contracts conflict, a binding safety/security/data decision lacks an owner, or no safe migration/rollback path exists.

### Artifact

Own `.icstack/artifacts/engineering-architecture.md` and diagrams under
`.icstack/artifacts/engineering-diagrams/` in the canonical per-repository state
tree.

### Handoff contract

Choose exactly one current receiver. Route a product-requirement contradiction to
`$unleash-prd`; a proposed technical change to any user-visible interface contract to
`$unleash-ux`; a price/payment contradiction to `$unleash-pricing`; an experiment
metric/threshold contradiction to `$unleash-experiment`; and a privacy, security,
safety, legal, consent, or data-policy contradiction to `$unleash-risk`. Normally
hand approved architecture, file-level sequence, requirement-path test matrix, and
environment needs to `$unleash-build`; after implementation and review, QA is a later
sequential handoff. Send directly to `$unleash-qa` only when preimplementation
testability or environment validation is the current blocker. If several gaps exist,
route only the highest-consequence root cause and queue the rest in the artifact. A
request to change the canonical venture outcome goes to `$unleash-decision`.

## Operating rules

1. Inspect the repository before proposing architecture. Do not ask the user for facts available in code, configuration, tests, history, or the runnable surface.
2. Preserve unrelated working-tree changes. Architecture work is read-only except for its owned artifacts.
3. Load venture state with `icstack context --json` and inventory artifacts with `icstack artifact list` when available. If unavailable, inspect `.icstack` directly and report the limitation.
4. Label facts and claims `OBSERVED`, `MEASURED`, `REPORTED`, `SOURCED`, `INFERRED`, `ASSUMED`, or `UNKNOWN` and retain their IDs or file/line sources.
5. Ask one material question at a time only after inspection. Stop questioning when the blocking decision is identified.
6. Prefer repository-native libraries, patterns, infrastructure, and operational capabilities when they satisfy the contract.
7. Choose build-versus-buy from need, risk, ownership, reversibility, cost, and team capability—not novelty.
8. Research current official documentation for a new or unstable external dependency when tools are available. Otherwise mark the claim `UNVERIFIED` and block decisions that depend on it.
9. Make every user-visible failure traceable from cause to handling, message, recovery, telemetry, and test.

## Workflow

### 1. Establish repository and venture context

- Resolve the repository root, venture root, branch, and applicable instruction files.
- Inspect `git status --short --branch` and relevant diff without discarding or rewriting user work.
- Read manifests, lockfiles, compiler/linter config, build scripts, test config, runtime/deploy config, environment examples, schemas, migrations, and architecture docs.
- Map source roots, entry points, modules, package boundaries, generated code, test layers, and existing adapters.
- Trace at least one representative request or command end to end in current code.
- Inspect recent changes around the target area when they explain current conventions.
- Run only safe, read-only discovery or existing checks needed to verify architectural facts.

Record every important observation with a path and line or command result. “The app probably uses…” is not repository inspection.

### 2. Validate the build-ready inputs

Build a contract ledger for PRD requirements, UX surfaces/states, non-goals, risk constraints, experiment events, and operational requirements.

Reject the handoff when:

- no approved PRD or UX specification exists for user-visible work;
- a requirement lacks acceptance criteria or evidence/assumption traceability;
- PRD and UX define incompatible behavior, roles, permissions, or state;
- the requested design crosses an explicit non-goal or unapproved data boundary;
- expected load, data sensitivity, retention, availability, or environment constraints are material but ownerless;
- an external integration cannot be verified enough to design safely;
- the proposed migration is destructive without backup, compatibility, rollback, and approval;
- the increment is too broad to implement and verify independently.

Write one change request to the exact owner of the highest-consequence root cause,
with conflicting IDs, evidence, options, recommendation, paused work, and exact
decision needed. Keep other gaps queued; do not fan out executable handoffs.

### 3. Define architecture drivers

Separate hard constraints from preferences. Record:

- functional paths and user-visible state requirements;
- data sensitivity, tenancy, ownership, lifecycle, residency, retention, and deletion;
- permission and trust boundaries;
- latency, throughput, concurrency, availability, durability, and offline/degraded budgets;
- audit, analytics, observability, and support needs;
- delivery deadline, team skills, existing systems, and cost ceiling;
- migration, backward compatibility, rollout, and reversibility;
- high-risk assumptions and the test that will settle each one.

Do not turn an unsupported traffic forecast into infrastructure scope.

### 4. Generate and compare alternatives

Describe at least:

1. the smallest extension of the current architecture;
2. one materially different credible alternative.

Add a third only when it changes a real tradeoff. Compare requirement fit, operational burden, failure isolation, security, migration, reversibility, cost, team fit, testability, and time to evidence. Select one and state why the rejected options lose now and what trigger would reopen them.

### 5. Define boundaries and interfaces

- Draw context and component boundaries only where they clarify ownership or execution.
- Name each component’s responsibility, input, output, dependencies, owned data, invariants, and prohibited dependencies.
- Define typed request, response, event, command, configuration, and persistence contracts.
- Specify versioning and compatibility for public or independently deployed interfaces.
- Keep domain decisions separate from transport, storage, and vendor adapters where change or testing warrants it.
- Identify synchronous and asynchronous boundaries, ordering, idempotency, deduplication, and consistency guarantees.

### 6. Trace the data path

For each critical datum, trace:

`origin -> validation -> authorization -> transformation -> persistence/cache -> downstream use -> telemetry/audit -> retention/deletion`

Specify owner, schema, identifiers, uniqueness, nullability, defaults, invariants, encryption, access, redaction, serialization, versioning, and migration. Distinguish source of truth from derived view and cache. Define stale, missing, conflicting, duplicate, out-of-order, and partial data behavior.

### 7. Trace the control path

For every PRD/UX critical path, trace:

`trigger -> client/CLI -> boundary -> authorization -> domain operation -> side effects -> response/event -> UI state -> measurement`

State transaction boundaries, concurrency behavior, timeouts, cancellation, retry ownership, idempotency keys, async acknowledgement, and completion evidence. Identify external handoffs and how the system detects that they completed.

### 8. Trace the error path

Build a failure matrix covering invalid input, authentication, authorization, conflict, stale state, dependency timeout, dependency rejection, rate limit, partial write, duplicate request, queue delay, process crash, migration failure, resource exhaustion, bad configuration, and operator error where applicable.

For each failure specify:

- detection and classification;
- retryability, backoff, timeout, and attempt budget;
- idempotency or compensation;
- transaction/consistency effect;
- user-visible state and recovery;
- operator alert, log, metric, and correlation identifier;
- test or fault-injection method;
- escalation and rollback.

Never write “handle errors gracefully.”

### 9. Define security, observability, performance, and operations

- Draw trust boundaries and enforce authentication and authorization at the owning boundary.
- Minimize sensitive collection and permissions; specify secret handling, encryption, audit, retention, deletion, and abuse controls.
- Define structured logs, metrics, traces, audit events, dashboards, and alerts tied to user outcomes and failure paths.
- Set measured budgets for latency, capacity, payload, storage, and cost. State the evidence and load-test method.
- Define configuration ownership, environment parity, health/readiness, deployment, rollback, backup/restore, and support runbook needs.

### 10. Define migrations and rollout

- Separate expand, backfill, dual-read/write if needed, cutover, verify, and contract phases.
- Define old/new compatibility, data validation, reconciliation, pause/abort triggers, backup, rollback, and irreversible points.
- Use feature flags or staged cohorts only when ownership, removal, and failure behavior are explicit.
- Connect rollout events to the PRD analytics and experiment thresholds.

### 11. Build the test and implementation sequence

Create a matrix linking requirement and UX state IDs to unit, contract, integration, migration, end-to-end, accessibility, security, performance, and operational tests. Include negative and recovery behavior.

Then divide work into ordered increments. Each increment must name:

- exact files/modules to add or change;
- interfaces or schemas affected;
- dependency and migration order;
- tests and fixtures to add;
- commands or behavior that verify completion;
- rollout and rollback;
- upstream requirement and evidence IDs.

Do not use “implement backend” or “add frontend” as an increment.

### 12. Review and hand off

Use the playbook’s artifact skeleton and challenge it:

- Does each requirement and UX state have a complete data/control/error/test path?
- Is every new component necessary now?
- Are sources of truth, transaction boundaries, and consistency explicit?
- Can the design survive dependency failure and retry without corruption?
- Can deployment and migration stop or roll back safely?
- Can a new engineer locate the first file and verify the first increment?
- Are assumptions and rejected alternatives visible?

Revise owned clarity. Do not resolve product or UX contradictions inside architecture.

When the CLI is available, validate and record the handoff:

```bash
icstack validate
icstack handoff check \
  --from unleash-architecture \
  --to <next-skill> \
  --artifact .icstack/artifacts/engineering-architecture.md \
  --headings "# Software Architecture,## Repository Findings,## Architecture Drivers,## Selected Design,## Data Paths,## Control Paths,## Error Paths,## Test Strategy,## File-level Implementation Plan,## Next Action"
```

Report truthfully if the command or equivalent inspection fails.

## Completion response

End with exactly these fields:

- `STATUS`: `DONE`, `DONE_WITH_CONCERNS`, `BLOCKED`, or `NEEDS_CONTEXT`.
- `DECISION`: the selected architecture, or why no safe decision is justified.
- `EVIDENCE`: artifact/diagram paths and the strongest supporting and conflicting facts or assumptions.
- `NEXT ACTION`: one implementation increment, one owner, and an observable completion condition.
- `HANDOFF`: one next specialist and the exact artifact/version supplied.

“Start coding” is not a next action. “Implement Increment 1 in the named modules, add the listed contract and recovery tests, and finish when the specified commands pass” is valid.
