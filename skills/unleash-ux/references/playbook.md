# UX Specification Playbook

Use this reference to build `.icstack/artifacts/design-ux-spec.md`,
`.icstack/artifacts/design-flows.mmd`, mockups under
`.icstack/artifacts/design-mockups/`, and the design handoff. Keep claims linked
to upstream requirement, evidence, or assumption IDs.

## Contents

1. Input audit
2. Role and task model
3. Flow notation
4. Screen specification
5. State matrix
6. Responsive and accessibility decisions
7. Content and trust
8. Usability test plan
9. Change request
10. Artifact skeleton
11. Quality gate

## 1. Input audit

Start the artifact with this table. Reject the handoff when a required row cannot be resolved.

| Input | Version/path | Decision owner | Evidence or assumption IDs | Status | Conflict or gap |
|---|---|---|---|---|---|
| Chosen opportunity | | `$unleash-choose` | | approved/blocked | |
| MVS wedge and non-goals | | `$unleash-wedge` | | approved/blocked | |
| PRD | | `$unleash-prd` | | approved/blocked | |
| Primary advantage | | `$unleash-advantage` | | supported/assumed | |
| Experiment card | | `$unleash-experiment` | | approved/none | |
| Risk constraints | | `$unleash-risk` | | approved/blocked | |
| Existing design system | | repository | | inspected/missing | |
| Actual runnable surface | | repository | | inspected/unavailable | |

Use evidence labels exactly: `OBSERVED`, `MEASURED`, `REPORTED`, `SOURCED`, `INFERRED`, `ASSUMED`, `UNKNOWN`.

## 2. Role and task model

Do not create fictional biographies. Use a role card:

```yaml
role_id: ROLE-01
name: Dispatch coordinator
evidence_ids: [EV-014, EV-021]
context: Handles late-delivery exceptions during an active shift
responsibilities: [assess exception, choose response, notify affected party]
permissions: [view assigned deliveries, contact assigned driver]
constraints: [time pressure, shared workstation, intermittent connectivity]
primary_job: Resolve an exception without losing the audit trail
success_evidence: Exception reaches a valid resolved state and customer is notified
assumptions_to_test: [AS-009]
```

For every task record:

| Task ID | Role | Trigger | Current path | Desired outcome | Requirement IDs | Success evidence |
|---|---|---|---|---|---|---|
| TASK-01 | | | | | | |

## 3. Flow notation

Create `.icstack/artifacts/design-flows.mmd` using explicit states and labeled
branches:

```mermaid
flowchart TD
    A["Trigger: exception assigned"] --> B["Review current facts"]
    B --> C{"Required data complete?"}
    C -- "No" --> D["Request missing data"]
    D --> E["Pending with owner and expiry"]
    C -- "Yes" --> F["Choose allowed response"]
    F --> G{"Externally visible action?"}
    G -- "Yes" --> H["Preview consequence and confirm"]
    G -- "No" --> I["Apply response"]
    H --> I
    I --> J{"Succeeded?"}
    J -- "No" --> K["Preserve input; show retry and escalation"]
    J -- "Yes" --> L["Resolved; display completion evidence"]
```

Accompany the diagram with a step table:

| Step | Surface | Role action | System action | Data read/written | Failure path | Completion evidence |
|---|---|---|---|---|---|---|

Mark waits, timeouts, cross-role handoffs, external systems, and irreversible steps. A line without an owner or outcome is not a complete flow.

## 4. Screen specification

Use one block per surface:

```markdown
### UX-S01 — Exception review

- Route/entry: `/exceptions/:id`; opened from assigned-work queue.
- Roles/permissions: ROLE-01 with `exception:read`; edit controls require `exception:resolve`.
- Purpose: Present the minimum facts needed for FR-04 and AC-08.
- Evidence: EV-014; workflow order is ASSUMED under AS-009.
- Regions in reading order:
  1. Page title, status, owner, last-updated timestamp.
  2. Impact summary and missing-information alert.
  3. Evidence timeline.
  4. Allowed responses.
  5. Primary action and escalation link.
- Fields: exact label, input type, required/optional, default, limits, validation timing, and error copy.
- Actions: primary, secondary, destructive, disabled conditions, keyboard shortcut if any.
- Focus: initial target, modal return target, error-summary behavior.
- Data freshness: show timestamp; warn before submitting against a stale version.
- Events: `exception_review_viewed`, `response_selected`, `resolution_submitted`.
- Requirements: FR-04, FR-06, NFR-03; acceptance AC-08 through AC-12.
```

For layout, specify behavior rather than taste:

| Region | Wide layout | Narrow layout | Priority | Overflow/wrap | Hidden conditions |
|---|---|---|---|---|---|

## 5. State matrix

Every in-scope surface must address every applicable state.

| State | Trigger | Visible message/content | Available actions | Data preserved | Focus/announcement | Telemetry | Recovery |
|---|---|---|---|---|---|---|---|
| Initial | | | | | | | |
| Loading | | | | | | | |
| Empty | | | | | | | |
| Partial | | | | | | | |
| Stale/conflict | | | | | | | |
| Validation error | | | | | | | |
| System error | | | | | | | |
| Permission denied | | | | | | | |
| Offline/degraded | | | | | | | |
| Success | | | | | | | |
| Recovery/resume | | | | | | | |

Do not write “show an error.” Specify what happened, whether the user’s work is safe, what they can do, and where support/escalation begins.

## 6. Responsive and accessibility decisions

Record supported classes rather than copying arbitrary framework defaults:

| Class | Width/input assumption | Navigation | Region order | Columns | Table/chart alternative | Action placement |
|---|---|---|---|---|---|---|

Accessibility checklist:

- semantic landmarks and heading order;
- accessible name, role, value, description, and error for every control;
- keyboard reachability and logical focus order;
- visible focus and focus restoration;
- programmatic status/error announcements;
- 200% zoom and reflow without loss of task capability;
- non-color indicators and sufficient contrast;
- reduced-motion behavior and no required precision gesture;
- accessible alternative for drag/drop, charts, maps, tables, and timeouts;
- touch targets and spacing appropriate to the supported device;
- authentication, session expiry, and recovery usable with assistive technology.

## 7. Content and trust

Use a content table for consequential UI:

| Content ID | Surface/state | Exact text or rule | Source of truth | Localization variables | Legal/trust review |
|---|---|---|---|---|---|

For confirmation copy, state the action, object, consequence, timing, reversibility, and next state. Do not use generic “Are you sure?” text.

For AI-assisted or probabilistic output, specify:

- provenance and confidence display;
- user review/edit path;
- prohibited automatic actions;
- stale or missing context behavior;
- appeal/correction path;
- audit record and privacy boundary.

## 8. Usability test plan

Write goal-based tasks:

```yaml
task_id: UT-01
role: ROLE-01
starting_context: A late delivery has just been assigned
prompt: Resolve the exception while preserving a record of why you chose the response
requirements_observed: [FR-04, FR-06]
success_event: resolution_submitted with a valid rationale
critical_errors: [wrong customer notified, unresolved state shown as complete]
assistance_threshold: no moderator intervention before first submission
time_measure: from assignment view to valid completion
evidence_to_capture: [screen recording, interaction log, observer notes]
decision_threshold: 4 of 5 complete; zero critical errors
```

Separate:

- participant statement: `REPORTED`;
- directly watched behavior: `OBSERVED`;
- instrumentation: `MEASURED`;
- design conclusion: `INFERRED`.

## 9. Change request

When design exposes a product contradiction, write:

```markdown
## CR-UX-### — Short title

- Owner requested: `$unleash-prd` | `$unleash-pricing` | `$unleash-experiment` | `$unleash-risk` | `$unleash-architecture` | `$unleash-decision`
- Conflicting requirements: FR-__, FR-__
- Flow/surface affected: TASK-__, UX-S__
- Evidence: EV-__; counterevidence: EV-__
- Why design cannot resolve it: ...
- Options and consequences: ...
- Recommendation: ...
- Decision needed by: ...
- Work paused: ...
```

Do not smuggle the recommended option into the spec as settled behavior.

Select exactly one owner: product scope/behavior/outcome goes to `$unleash-prd`;
price or payment terms to `$unleash-pricing`; experiment metrics or thresholds to
`$unleash-experiment`; privacy/security/safety/legal/consent/retention policy to
`$unleash-risk`; a technical/interface boundary to `$unleash-architecture`; and a
canonical venture outcome to `$unleash-decision`.
When several gaps exist, route the highest-consequence root cause and queue the rest.

## 10. Artifact skeleton

```markdown
# UX Specification

## Metadata and Status
## Input Audit
## Customer Roles and Jobs
## Current-State Workflow
## Design Principles Derived from Evidence
## Requirement Traceability
## Task Flows
## Screen Inventory
## Screen Specifications
## Component and Interaction Contracts
## Content and Validation Rules
## State Matrix
## Responsive Behavior
## Accessibility
## Analytics and Experiment Events
## Prototype Fidelity and Mockups
## Usability Test Tasks
## Change Requests
## Open Issues and Assumptions
## Rejected Alternatives
## Next Action
## Handoff
```

Requirement traceability table:

| Requirement | Task | Surface/state | Test task | Evidence/assumption | Status |
|---|---|---|---|---|---|

No requirement may disappear between the PRD and UX spec. Mark `not applicable`, `blocked`, or `change requested` explicitly.

## 11. Quality gate

Reject completion if any answer is “the engineer can decide later” for user-visible behavior.

- Every task has a start, success, failure, and recovery path.
- Every screen has states, data, actions, validation, focus, and events.
- Every UI decision traces to a requirement, evidence item, constraint, or labeled assumption.
- Every requirement traces to at least one task/surface or an explicit change request.
- Responsive behavior is specified for all supported classes.
- Accessibility decisions cover semantics, keyboard, focus, announcements, reflow, contrast, motion, and complex controls.
- Destructive and externally visible actions expose consequences and recovery.
- Prototype fidelity isolates the tested value.
- Usability tasks have precommitted observable thresholds.
- Non-goals remain absent.
- The final next action names one owner and observable completion condition.
