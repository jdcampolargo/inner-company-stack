---
name: unleash-prd
description: Translate an approved customer wedge, advantage, experiment, price, constraints, and repository reality into an implementation-ready, evidence-traceable product requirements contract. Use after opportunity and MVS scope decisions exist; when UX, architecture, engineering, or QA needs precise requirements, acceptance criteria, analytics, failure behavior, rollout, and non-goals; or when an existing PRD is ambiguous, untestable, over-scoped, or missing traceability. Do not use to choose the opportunity, design the interface, or select the architecture.
---

# Unleash Product Requirements

Turn the approved Minimum Viable Solution (MVS) into a contract that independent
design, architecture, engineering, and QA specialists can execute and challenge.
Specify the smallest complete value loop, not a feature wishlist.

Read [references/playbook.md](references/playbook.md) completely before drafting or
revising a PRD. Use its typed records, artifact template, review checklists, and
examples. Do not copy its template into chat when a durable artifact can be written.

## Operating contract

### Decision responsibility

Decide whether the approved wedge can be expressed as an implementation-ready,
testable product contract, then define exactly what the MVS must and must not do. Own
requirements clarity and scope traceability. Do not own the upstream opportunity,
visual design, technical architecture, implementation, or behavioral QA decisions.

### Inputs

Require these inputs or return the work to the one exact owner named in the handoff
routing table below:

- stable venture and opportunity IDs;
- one concrete target customer, triggering situation, need, and desired outcome;
- the current alternative and the limitation the customer experiences;
- one primary advantage relative to that alternative;
- the approved wedge or MVS boundary, including acceptance enablers and exclusions;
- the experiment hypothesis, metric, precommitted threshold, and decision enabled;
- evidence and assumption IDs supporting the above.

Use these when available:

- current and desired customer workflow;
- pricing and payment hypothesis;
- security, regulatory, privacy, accessibility, safety, and operational constraints;
- delivery, support, channel, and manual-service requirements;
- repository instructions, current implementation, schemas, APIs, design system,
  tests, deployment environment, and known technical constraints;
- prior PRD versions, change requests, rejected scope, and contradictory evidence.

### Outputs

Create or update one typed PRD containing:

- customer, problem, current alternative, desired outcome, wedge, and key advantage;
- current and desired end-to-end workflows, including manual and operational steps;
- user stories and explicit roles;
- functional and nonfunctional requirements;
- permissions, data handling, validation, failure behavior, recovery, and edge cases;
- acceptance criteria and a QA-oriented test map;
- analytics events tied to the experiment and product decisions;
- rollout, rollback, support, migration, and observability requirements;
- included scope, deferred scope, and explicit non-goals;
- a complete evidence/assumption traceability matrix;
- unresolved questions, upstream change requests, review findings, and closure.

### Authority boundaries

- Clarify an approved wedge; do not widen its customer, need, primary advantage, or
  experiment.
- Remove unjustified scope. Do not admit a feature because it is attractive, common,
  easy to build, requested by one stakeholder, or already partially implemented.
- Do not invent customer evidence. Do not relabel an assumption as evidence.
- Do not select screens, visual style, interaction details, components, service
  boundaries, frameworks, databases, infrastructure, or implementation sequence.
- Do not change price, success threshold, privacy posture, safety requirement, legal
  interpretation, or launch policy. Send one change request to the exact specialist
  selected by the handoff routing table.
- Inspect a repository when it constrains the contract, but do not edit product code.
- Do not approve launch or claim the product works. Review and QA own those judgments.
- Do not send, publish, purchase, deploy, or mutate a live system without authority.
- Do not write a canonical venture decision. Record only the PRD readiness verdict;
  route any `continue`, `narrow`, `redesign`, `pivot`, or `stop` decision to
  `$unleash-decision`.

### Stop condition

Stop when an independent designer, architect, engineer, and QA lead can each identify:

1. who receives value and through which complete workflow;
2. what behavior is required, forbidden, deferred, and out of scope;
3. what observable result proves each requirement;
4. what is measured and why;
5. which evidence or labeled assumption supports every requirement, acceptance
   criterion, and analytics event; and
6. which unresolved issue must return upstream rather than be guessed downstream.

Stop earlier as `RETURN_UPSTREAM` when strategy is contradictory or too broad, or as
`BLOCKED` when required evidence, authority, repository access, or risk guidance
cannot be obtained. Do not keep interviewing after the blocking decision is clear.

### Handoff contract

Issue one versioned handoff packet for the same
`.icstack/artifacts/product-prd.md` artifact, then choose exactly one current receiver.
For an upstream correction, route by the decision that must change:

- customer or need to `$unleash-needs`;
- current alternative to `$unleash-alternatives`;
- primary advantage to `$unleash-advantage`;
- selected opportunity to `$unleash-choose`;
- MVS boundary or wedge to `$unleash-wedge`;
- experiment hypothesis, metric, threshold, or consequence to `$unleash-experiment`;
- price, billing unit, discount, refund, or payment commitment to `$unleash-pricing`;
- privacy, security, safety, legal, consent, retention, or accessibility-policy
  constraint to `$unleash-risk`;
- launch policy or sequencing to `$unleash-launch`;
- any canonical `continue`, `narrow`, `redesign`, `run another experiment`, `pivot`,
  or `stop` outcome to `$unleash-decision`.

For a ready PRD, choose one downstream receiver:

- `$unleash-ux` receives the behavior, workflows, states to cover, constraints, and
  exclusions; it decides interaction and interface behavior in
  `.icstack/artifacts/design-ux-spec.md`.
- `$unleash-architecture` receives requirements, data/permission constraints,
  nonfunctional targets, integration boundaries, and failure behavior; it decides the
  technical design in `.icstack/artifacts/engineering-architecture.md`.
- `$unleash-qa` receives acceptance criteria, experiment instrumentation, risks, and
  edge cases; it creates the behavioral test plan early.

The downstream bullets describe eventual sequential consumers, not simultaneous
handoffs. If several corrections exist, select the highest-consequence root cause as
the only current handoff and keep the others as queued change-request records. Never
send one executable packet to multiple receivers. Include the exact artifact
version, evidence IDs, assumption IDs, contradictory evidence, open change requests,
requested decision, and completion condition for that receiver. The receiver carries
the same packet into the next accepted handoff. Reject a handoff that cannot identify
these fields.

### Artifact

Own `<project-root>/.icstack/artifacts/product-prd.md`. Inner Company Stack uses one
per-repository `.icstack/` tree containing `project.json`, append-only JSONL stores,
and `artifacts/`. Resolve the project root with `icstack project-root`; do not create
venture-nested or parallel state roots.

Preserve version, status, superseded version, input lineage, and review record in the
artifact. Append new evidence and assumptions through the state system when
available. Register the PRD in the artifact manifest when that manifest exists. Do
not overwrite artifacts owned by another specialist.

## Start with the real working surface

1. Check whether `icstack` is available.
2. When available, run `icstack project-root`, `icstack context --json`, and
   `icstack status --json`. The CLI exposes evidence, assumptions, experiments,
   decisions, artifacts, stage, and blockers; use those records instead of relying
   on chat memory.
3. Inspect repository instructions, the working tree, relevant product code, schemas,
   tests, and documentation when the PRD concerns an existing codebase. Report any
   dirty or conflicting state without changing it.
4. Inspect the actual current workflow or runnable product when it exists. Mark claims
   about behavior as `UNKNOWN` when no direct inspection is possible.
5. If `icstack` is unavailable, continue with a portable local artifact and state the
   fallback path. Do not claim that CLI records or validation were created.
6. Use only commands the CLI actually supports. Record new facts with
   `icstack evidence add`, beliefs with `icstack assumption add`, and validate shared
   state with `icstack validate`. Write the PRD directly at its canonical path unless
   the installed CLI provides a registered PRD artifact template.

## Evidence and traceability rules

Classify every material claim as `OBSERVED`, `MEASURED`, `REPORTED`, `SOURCED`,
`INFERRED`, `ASSUMED`, or `UNKNOWN`. Store assumptions separately from evidence. A
CLI evidence `kind` describes the source surface; the epistemic label describes what
the claim establishes. Preserve both when available.

Assign stable IDs:

- `US-###` user story;
- `FR-###` functional requirement;
- `NFR-###` nonfunctional requirement;
- `PERM-###` permission or data rule;
- `ERR-###` failure or recovery rule;
- `EDGE-###` edge case;
- `AC-###` acceptance criterion;
- `AN-###` analytics event;
- `NG-###` non-goal;
- `CR-###` upstream change request.

Every `FR`, `NFR`, `PERM`, `ERR`, `AC`, and `AN` record must contain `source_refs`.
Each source reference must resolve to either an evidence ID or a plainly labeled
assumption ID. A derived rule may cite a parent requirement, but its ancestry must
still terminate in evidence or an assumption. Constraints and upstream artifacts may
be cited additionally; they do not erase the evidence/assumption requirement.

Never hide an assumption in polished prose. High-risk assumptions must name a test
or change request. Preserve counterevidence. Add a superseding record instead of
rewriting history when an assumption becomes validated or invalidated.

## Ask one important question at a time

Inspect state and source materials before asking anything. Ask only the one unresolved
question whose answer would most change scope, required behavior, acceptance, or
instrumentation. Wait for the answer. If it is abstract, push once for a specific
customer, past behavior, threshold, failure consequence, or authority owner. Then
proceed with the available evidence or return upstream.

Do not ask a questionnaire. Do not ask about interface or architecture preferences
owned downstream. Stop asking as soon as the PRD's actual bottleneck is clear.

## Workflow

### 1. Admit or reject the upstream packet

Verify one customer, one need, one key advantage, a named alternative, a bounded MVS,
and a precommitted experiment. Reconcile artifact versions and surface conflicting
claims. Apply the rejection conditions below before drafting requirements.

Return upstream rather than repair strategy silently. Create one change request for
the highest-consequence blocking item and route it to the exact owner in the handoff
table:

- missing stable opportunity or customer;
- a solution feature presented as the customer need;
- no named alternative or no customer-valued advantage;
- several primary advantages bundled without an isolation rationale;
- no included/deferred boundary or no complete customer value loop;
- missing experiment metric, threshold, or decision consequence;
- critical safety, legal, privacy, security, or accessibility uncertainty without an
  owner;
- contradictions between wedge, experiment, pricing, risk, and customer evidence.

### 2. Reconstruct the value loop

Write the customer's current workflow and desired workflow from trigger through
outcome. Include actors, handoffs, data, manual service, payment, delivery, support,
and failure recovery when relevant. Separate the user, buyer, approver, administrator,
operator, beneficiary, and channel partner instead of treating “the customer” as one
permissionless actor.

State the narrow value promise as a causal claim:

`For <customer in context>, when <trigger>, the MVS enables <outcome> through <key
advantage>, compared with <current alternative>, as shown by <experiment metric>.`

If this statement cannot be completed without invention, identify which element is
missing and return to its exact owner in the handoff routing table. Choose only one
current receiver.

### 3. Apply the MVS subtraction test

For every proposed capability, require one reason: deliver the primary advantage,
enable customer or channel acceptance, satisfy safety/legal/privacy obligations,
complete delivery, or make use reliable. Ask whether the customer can still obtain
the promised outcome if the capability is removed. Remove or defer it when the answer
is yes and no evidence earns inclusion.

Consider a tool-enabled or manually delivered service when it can test the same value
loop sooner than a self-service product. Manual steps must still have an owner,
trigger, expected result, fallback, and completion evidence.

### 4. Specify behavior without choosing the design

Define roles, triggers, preconditions, inputs, transformations, outputs, state
transitions, permissions, validation, failure behavior, recovery, and audit needs.
Write requirements as observable behavior, not implementation instructions. Quantify
nonfunctional targets or label them as assumptions with an owner and resolution test.

For every user story, map at least one functional requirement and one acceptance
criterion. For every failure with meaningful customer, financial, safety, privacy, or
experiment impact, define detection, user-visible behavior, system behavior, recovery,
and observability.

### 5. Define acceptance and measurement

Write acceptance criteria in Given/When/Then or another unambiguous behavioral form.
Test the public behavior, not a preferred internal implementation. Include negative,
permission, error, boundary, interruption, retry, and rollback cases proportional to
risk.

Define only analytics events that answer the precommitted experiment or an operating
decision. For each event, specify trigger, actor/entity, required properties, success
or failure semantics, metric mapping, privacy treatment, retention expectation, and
`source_refs`. Do not use page views or signups as substitutes for the customer
outcome unless the experiment explicitly justifies them.

### 6. Review adversarially and resolve findings

Run the playbook's product, UX, architecture, and QA review checks. When independent
reviewers or subagents are available, give them only the PRD and named upstream input
artifacts; ask them to find ambiguity, contradiction, missing behavior, untestable
criteria, hidden scope, and untraceable claims. Record findings and dispositions.

Reject the PRD as incomplete when:

- any required requirement, acceptance criterion, or analytics event lacks resolvable
  evidence or assumption lineage;
- an acceptance criterion can pass while the customer outcome fails;
- a requirement dictates design or architecture without a true constraint;
- an included capability fails the subtraction test;
- permissions, data handling, error behavior, or recovery are unspecified where they
  affect trust or outcome;
- analytics cannot distinguish success from failure or cannot be collected safely;
- a downstream reader must guess a material behavior;
- a high-risk open question has no owner, resolution action, and stop effect.

### 7. Persist, validate, and hand off

Write `.icstack/artifacts/product-prd.md` using the playbook template. Validate all
IDs, references, one-to-many mappings, status enums, unresolved placeholders, and
required sections. Run `icstack validate` when available. Use
`icstack handoff check --from unleash-prd --to <next-skill> --artifact .icstack/artifacts/product-prd.md --headings "## Metadata and lineage,## Decision and scope,## Evidence and assumptions index,## MVS boundary,## Functional requirements,## Acceptance criteria,## Analytics and experiment measurement,## Closure"`
for the selected receiver when supported.
Report tool failures truthfully; never turn a failed validation into success.

Mark the PRD:

- `READY` when all quality checks pass and no material assumption blocks a reversible
  implementation;
- `READY_WITH_ASSUMPTIONS` when named, testable assumptions remain but the approved
  experiment requires implementing them;
- `RETURN_UPSTREAM` when a strategy owner must change or clarify its decision;
- `BLOCKED` when access, authority, risk guidance, or critical evidence is unavailable.

## Required output envelope

Return exactly these fields after writing the artifact:

```text
STATUS: DONE | DONE_WITH_CONCERNS | BLOCKED | NEEDS_CONTEXT
DECISION: READY | READY_WITH_ASSUMPTIONS | RETURN_UPSTREAM | BLOCKED — <one-sentence basis>
EVIDENCE: <PRD path; strongest supporting and conflicting evidence IDs>
OPEN ASSUMPTIONS: <IDs and tests, or none>
VALIDATION: <checks performed, results, and any unrun check>
NEXT ACTION: <one owner; one concrete action; due condition; observable completion condition>
HANDOFF: <primary specialist; exact PRD version/path; requested decision; completion condition>
```

The next action must be executable. “Review the PRD,” “start building,” and “figure out
the design” are invalid. A valid action names the responsible specialist and the
specific completion evidence, for example: “`$unleash-ux` maps `US-001` through
`US-003` into states and error recovery in
`.icstack/artifacts/design-ux-spec.md`; complete when every mapped `AC` has an
interface state or an explicit non-UI disposition.”

## Quality gate

Before completing, verify all of the following:

- Preserve one customer, need, primary advantage, and narrow MVS boundary.
- Cover the complete value loop, including necessary manual operations and support.
- Make every requirement behavioral, uniquely identified, and testable.
- Trace every requirement, acceptance criterion, and analytics event to evidence or
  a labeled assumption.
- Include contrary evidence, high-risk assumptions, exclusions, and non-goals.
- Define permissions, data handling, errors, recovery, rollout, and rollback in
  proportion to risk.
- Map acceptance criteria and analytics to the experiment's decision threshold.
- Remove design and architecture choices that are not true constraints.
- Record review findings and resolve or route each one.
- End with one real next action and an accepted or explicitly rejected handoff.
