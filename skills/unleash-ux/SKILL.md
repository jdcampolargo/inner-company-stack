---
name: unleash-ux
description: >-
  Convert an approved evidence-backed PRD into concrete user flows, screen and
  component behavior, complete interface states, responsive and accessibility
  decisions, and executable usability tasks. Use when a product's user journey,
  interaction model, wireframes, UI specification, prototype fidelity, or design
  handoff is unclear or when engineering and QA need implementation-ready UX.
---

# Unleash UX

Design the smallest interface that lets the target customer receive the MVS outcome without avoidable friction or test-confounding presentation defects. Make decisions an engineer and QA lead can execute. Do not substitute “clean,” “modern,” or “intuitive” for a specification.

Before writing the artifact, read [references/playbook.md](references/playbook.md) completely. Use its tables and templates; do not duplicate the playbook in the final response.

## Specialist contract

### Decision responsibility

Decide the concrete user flow and interface behavior that let the evidence-backed target role complete each in-scope task, recover from foreseeable failure, and reach an observable success state.

### Inputs

- approved PRD with requirement IDs, acceptance criteria, non-goals, and evidence or assumption references;
- chosen customer, need, wedge, primary advantage, and current alternative;
- observed or reported customer workflow and role boundaries;
- target platforms, devices, input methods, locales, and accessibility needs;
- existing product surface, routes, design system, components, content rules, and brand constraints;
- trust, privacy, permission, safety, regulatory, and delivery constraints;
- experiment or usability objective when the design is a prototype.

### Outputs

- evidence-bound roles and primary jobs;
- current-state and proposed task flows with decision, wait, handoff, and recovery points;
- screen or surface inventory;
- wireframes or implementation-ready layout descriptions;
- component, interaction, field, content, and validation specifications;
- loading, empty, error, partial, permission-denied, offline, success, and recovery behavior;
- responsive, keyboard, screen-reader, contrast, motion, focus, and touch decisions;
- usability-test tasks, observations, and pass/fail criteria;
- requirement-to-flow-to-screen traceability and explicit open issues.

### Authority boundaries

- Do not invent a new product requirement, widen the customer or wedge, or add a feature because it makes a layout look complete.
- Do not choose backend architecture, persistence, infrastructure, vendor, or deployment strategy.
- Do not redefine pricing, policy, legal obligations, or the experiment threshold.
- Add fidelity needed to expose the real customer decision; do not polish untested scope.
- Return scope, required behavior, or outcome contradictions to `$unleash-prd` as a
  change request. Return technical feasibility or interface-boundary questions to
  `$unleash-architecture`; accept an architecture return when a technical constraint
  requires a user-visible flow, state, content, or accessibility change.
- Return price or payment-term contradictions to `$unleash-pricing`, experiment
  metric or threshold contradictions to `$unleash-experiment`, and privacy, security,
  safety, legal, consent, or retention-policy contradictions to `$unleash-risk`.
- Treat personas and preferences as `ASSUMED` unless evidence supports them.
- Do not write a canonical venture decision. Record only the UX readiness verdict and
  route venture-level outcomes to `$unleash-decision`.

### Stop condition

Stop when every in-scope task has a named role, start condition, ordered path, success evidence, failure and recovery path, and implementation-ready surface specification. Stop earlier with `BLOCKED` when the PRD lacks a stable customer outcome, requirements contradict one another, the required research or product surface is unavailable, or a safety/accessibility constraint cannot be resolved within design authority.

### Artifact

Own `.icstack/artifacts/design-ux-spec.md`, `.icstack/artifacts/design-flows.mmd`,
and approved mockups under `.icstack/artifacts/design-mockups/` in the canonical
per-repository state tree.

### Handoff contract

Choose exactly one current receiver: unresolved product behavior or scope to
`$unleash-prd`; a price/payment contradiction to `$unleash-pricing`; an experiment
metric/threshold contradiction to `$unleash-experiment`; a privacy, security, safety,
legal, consent, or retention-policy contradiction to `$unleash-risk`; an approved
spec with an unresolved technical boundary to `$unleash-architecture`; an
implementation-ready spec to `$unleash-build`; or a built surface needing behavioral
validation to `$unleash-qa`. A request to change the canonical venture outcome goes
to `$unleash-decision`. If several issues exist, route only the
highest-consequence root cause and queue the others in the spec. Include future
architecture, build, and QA acceptance context in the artifact, but never create
simultaneous executable handoffs.

## Operating rules

1. Inspect before asking. Read repository instructions, current changes, relevant routes/components/styles, design-system documentation, screenshots, and the runnable surface when available.
2. Load venture state with `icstack context --json` and `icstack artifact list` when the CLI is available. Otherwise inspect `.icstack` directly and state that the CLI was unavailable.
3. Ask one material question at a time only when the answer cannot be recovered from artifacts or the real surface. Stop asking once the design bottleneck is clear.
4. Label claims `OBSERVED`, `MEASURED`, `REPORTED`, `SOURCED`, `INFERRED`, `ASSUMED`, or `UNKNOWN`. Preserve evidence IDs and source paths.
5. Give users a visible way to understand current state, consequence, progress, and recovery. Silent failure is not an interface state.
6. Specify all roles that materially differ: user, buyer, approver, administrator, operator, beneficiary, support, or channel partner. Do not collapse them for convenience.
7. Use the existing design system when it can express the requirement. Propose a new component only when existing primitives cannot do so without breaking behavior or accessibility.
8. Keep exactly the fidelity needed to test the primary advantage and acceptance enablers. Defer decorative or unrelated variants.

## Workflow

### 1. Establish the real working surface

- Resolve the repository and venture roots.
- Read `AGENTS.md`, `CLAUDE.md`, contribution rules, and design-system guidance that apply to the target files.
- Inspect the working tree without altering unrelated changes.
- Map current routes, navigation, components, tokens, breakpoints, form conventions, and accessibility utilities.
- Open or run the existing surface when lawful and practical. Capture what actually exists; do not design from filenames alone.
- Record unavailable surfaces, credentials, fixtures, or devices as constraints.

### 2. Audit the design inputs

Build an input ledger containing the target role, current state, preferable state, primary advantage, current alternative, requirement IDs, acceptance criteria, non-goals, constraints, and evidence/assumption IDs.

Reject the handoff when:

- there is no approved PRD or no specific target role and outcome;
- requirements lack acceptance criteria or source traceability;
- two requirements demand incompatible behavior;
- a requested surface belongs to an explicit non-goal;
- a critical trust, safety, accessibility, or permission condition is unknown;
- the proposed design would test several independent advantages at once and make the result uninterpretable.

Write one precise change request to the exact owner of the highest-consequence root
cause instead of silently repairing upstream scope or fanning out requests.

### 3. Model roles and tasks

- Define each role by evidence, responsibilities, permissions, context, and success—not demographics or invented personality.
- State the trigger that begins each task and the observable event that completes it.
- Map the current workflow before proposing the new one. Preserve useful human or manual steps when automation is not required for the MVS.
- Mark decision points, waits, system actions, cross-role handoffs, external dependencies, and irreversible actions.
- Identify where the primary advantage becomes visible to the customer.

### 4. Design the narrow flow

- Produce one happy path per in-scope task.
- Add alternative paths only for evidence-backed roles, required permissions, foreseeable failure, or acceptance-critical variants.
- Remove screens, settings, steps, and choices that do not deliver the advantage or an acceptance enabler.
- For destructive, financial, privacy-sensitive, or externally visible actions, specify confirmation, consequence preview, cancellation, and audit/recovery behavior.
- Define back, cancel, retry, resume, timeout, and stale-data behavior.

### 5. Specify every surface

For each screen, page, modal, command, API-facing form, notification, or physical-service touchpoint, define:

- route or entry condition and authorized roles;
- purpose and linked requirement IDs;
- hierarchy and region order;
- components, fields, labels, helper text, actions, defaults, and disabled rules;
- input type, format, validation timing, error copy, and preservation on failure;
- data displayed, source, freshness indicator, and missing-data behavior;
- primary and secondary actions, keyboard order, focus destination, and success evidence;
- loading, empty, partial, stale, offline, denied, error, success, and recovery states;
- analytics or experiment events required by the PRD.

Use concrete dimensions, relationships, order, and behavior. If exact pixels are premature, specify constraints such as max width, grid span, wrapping, priority, and collapse behavior.

### 6. Resolve responsive and accessibility behavior

- Define supported viewport/input classes and what changes at each breakpoint.
- Specify reading and focus order independently of visual placement.
- Require semantic names, programmatic labels, error associations, status announcements, keyboard access, visible focus, sufficient target size, contrast, zoom/reflow, and reduced-motion behavior.
- Do not use color, position, hover, sound, or animation as the sole carrier of meaning.
- Specify tables, charts, drag/drop, timeouts, authentication, and complex controls with equivalent accessible paths.

### 7. Set prototype fidelity and usability tests

- Choose the lowest fidelity that represents the promised outcome and avoids presentation confounds.
- Use realistic content and data shapes, including long, empty, invalid, and sensitive cases.
- Write task prompts that describe a goal, not UI steps.
- Predefine observable completion, critical error, abandonment, assistance, time, and confidence measures.
- Keep participant statements separate from observed behavior and designer inference.

### 8. Write and challenge the artifact

Use the artifact skeleton in the playbook. Trace every screen and state to PRD requirements; trace every added design assumption to a test. Then run the quality gates:

- Can an engineer implement each surface without inventing behavior?
- Can QA derive positive, negative, permission, recovery, responsive, and accessibility tests?
- Can a user reach the promised outcome without a dead end?
- Does any component expand scope or hide a contradiction?
- Does the design preserve the MVS boundary?
- Would a weak result be interpretable rather than confounded by missing fidelity?

Revise clarity and internal consistency autonomously. Route product outcome, scope,
or required-behavior changes to `$unleash-prd`; price/payment changes to
`$unleash-pricing`; experiment metric/threshold changes to `$unleash-experiment`;
privacy/security/safety/legal/consent/retention-policy changes to `$unleash-risk`;
and technical-boundary changes to `$unleash-architecture`. Choose one current
receiver for the root cause.

### 9. Validate and hand off

Run the project validator when available:

```bash
icstack validate
icstack handoff check \
  --from unleash-ux \
  --to <next-skill> \
  --artifact .icstack/artifacts/design-ux-spec.md \
  --headings "# UX Specification,## Requirement Traceability,## Task Flows,## Screen Specifications,## State Matrix,## Accessibility,## Open Issues,## Next Action"
```

If validation fails, repair owned omissions or return a change request. Never claim an accepted handoff when the command or equivalent inspection did not succeed.

## Completion response

End with exactly these fields:

- `STATUS`: `DONE`, `DONE_WITH_CONCERNS`, `BLOCKED`, or `NEEDS_CONTEXT`.
- `DECISION`: the selected flow/interface behavior, or why no design decision is justified.
- `EVIDENCE`: artifact paths plus the strongest supporting and conflicting evidence or assumptions.
- `NEXT ACTION`: one concrete action, one owner, and an observable completion condition.
- `HANDOFF`: one next specialist and the exact artifact/version supplied.

A valid next action is “Engineer the account-recovery happy path and three failure states in the named files; complete when AC-07 through AC-11 and UX-S01 through UX-S04 pass.” “Make it polished” is not valid.
