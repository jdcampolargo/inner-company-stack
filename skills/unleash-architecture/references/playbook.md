# Software Architecture Playbook

Use this reference to write `.icstack/artifacts/engineering-architecture.md`,
diagrams under `.icstack/artifacts/engineering-diagrams/`, the test matrix, and
the file-level implementation handoff.

## Contents

1. Repository reconnaissance
2. Input and driver ledger
3. Alternative comparison
4. Boundary and interface records
5. Data-path template
6. Control-path template
7. Error-path template
8. Security and operations
9. Migration and rollout
10. Test matrix
11. Implementation increments
12. Change request
13. Artifact skeleton
14. Architecture quality gate

## 1. Repository reconnaissance

Adapt commands to the host and repository. Keep them read-only unless the user separately authorizes implementation.

```bash
pwd
git status --short --branch
git diff --stat
rg --files -g 'AGENTS.md' -g 'CLAUDE.md' -g 'README*' -g 'CONTRIBUTING*'
rg --files -g 'package.json' -g 'bun.lock*' -g 'pnpm-lock.yaml' -g 'Cargo.toml' -g 'go.mod' -g 'pyproject.toml'
rg --files -g '*schema*' -g '*migration*' -g '*test*' -g '*spec*' -g 'Dockerfile*' -g '*.yml' -g '*.yaml'
```

Record findings rather than pasting a file inventory:

| Area | Observed path/command | Current pattern | Constraint for this design | Confidence |
|---|---|---|---|---|
| Entry point | | | | |
| Domain boundary | | | | |
| UI/client | | | | |
| API/CLI boundary | | | | |
| Persistence | | | | |
| Integrations | | | | |
| Tests | | | | |
| Build/deploy | | | | |
| Observability | | | | |

Inspect exact files behind the target behavior and cite line numbers. Trace one existing adjacent feature through request, domain, persistence, response, and tests. It is usually the strongest evidence for repository-native design.

## 2. Input and driver ledger

### Contract audit

| Input | Version/path | Owner | Required IDs | Status | Conflict/gap |
|---|---|---|---|---|---|
| PRD | | `$unleash-prd` | FR/NFR/AC/EV/AS | | |
| UX spec | | `$unleash-ux` | TASK/UX-S/state | | |
| Experiment | | `$unleash-experiment` | XP/metric/threshold | | |
| Risk review | | `$unleash-risk` | controls/blockers | | |
| Repository state | commit + dirty files | repository | file/line | | |

### Driver record

```yaml
driver_id: ADRV-01
statement: Resolution writes must not be duplicated across client retries
kind: functional|security|data|performance|availability|operations|delivery
source_ids: [FR-06, AC-12, EV-014]
classification: OBSERVED|MEASURED|REPORTED|SOURCED|INFERRED|ASSUMED|UNKNOWN
hard_constraint: true
budget_or_invariant: One externally visible effect per idempotency key
validation_method: integration test with lost response and repeated request
owner: architecture
```

Preferences must not masquerade as hard drivers.

## 3. Alternative comparison

At minimum compare an in-place extension with a materially different credible approach.

| Criterion | Weight/rationale | Alternative A | Alternative B | Evidence/assumption |
|---|---|---|---|---|
| Requirement/UX fit | | | | |
| Repository fit | | | | |
| Delivery time | | | | |
| Failure isolation | | | | |
| Security/privacy | | | | |
| Data migration | | | | |
| Testability | | | | |
| Operational burden | | | | |
| Reversibility | | | | |
| Cost | | | | |
| Team capability | | | | |

For the selection state:

- selected alternative and decisive reasons;
- liabilities accepted now;
- rejected alternatives and why they lose now;
- evidence or assumption IDs;
- trigger that would reopen each rejection.

## 4. Boundary and interface records

Component record:

```yaml
component_id: CMP-01
name: Resolution service
responsibility: Apply one authorized exception resolution atomically
inputs: [ResolveExceptionCommand]
outputs: [ResolutionResult, ExceptionResolvedEvent]
owned_data: [exception resolution state]
dependencies: [ExceptionRepository, NotificationPort, AuditPort]
invariants: [one terminal resolution, idempotent repeated command]
prohibited_dependencies: [web framework types in domain layer]
requirements: [FR-06, NFR-03]
```

Interface record:

```ts
type ResolveExceptionCommand = {
  exceptionId: string;
  expectedVersion: number;
  responseCode: AllowedResponseCode;
  rationale: string;
  idempotencyKey: string;
};

type ResolutionResult =
  | { kind: "resolved"; version: number; auditId: string }
  | { kind: "conflict"; currentVersion: number }
  | { kind: "rejected"; reason: RejectionReason };
```

Show validation, authentication, authorization, and domain rejection separately. Do not collapse every failure into an exception string.

## 5. Data-path template

Use one table per critical data family:

| Stage | Owner/component | Shape/schema | Validation/invariant | Security | Failure/stale behavior | Evidence/test |
|---|---|---|---|---|---|---|
| Origin | | | | | | |
| Boundary input | | | | | | |
| Domain transformation | | | | | | |
| Source-of-truth write | | | | | | |
| Derived view/cache | | | | | | |
| Downstream/event | | | | | | |
| UI/output | | | | | | |
| Audit/telemetry | | | | | | |
| Retention/deletion | | | | | | |

Answer explicitly:

- stable identifier and tenant boundary;
- source of truth and all replicas/derivations;
- null, default, uniqueness, order, and version semantics;
- validation ownership;
- at-rest/in-transit protections and field redaction;
- stale, duplicate, partial, out-of-order, and conflicting data behavior;
- retention, export, deletion, backup, and restore.

## 6. Control-path template

```mermaid
sequenceDiagram
    actor User
    participant UI
    participant API
    participant Domain
    participant Store
    participant Worker
    participant External
    User->>UI: Submit resolution
    UI->>API: Command + expected version + idempotency key
    API->>Domain: Validate identity, permission, command
    Domain->>Store: Atomic compare-and-write
    Store-->>Domain: New version or conflict
    Domain-->>API: Resolution result
    API-->>UI: Success/conflict/rejection
    Domain-->>Worker: Durable outbox event
    Worker->>External: Notify with retry budget
    Worker-->>Store: Record delivery outcome
```

For every arrow state:

- sync/async;
- timeout and cancellation;
- transaction boundary;
- retry owner and budget;
- idempotency/deduplication;
- acknowledgement meaning;
- completion evidence;
- observable metric or trace.

## 7. Error-path template

| Failure ID | Cause | Detection | Retry/timeout | Consistency/side effect | User state/recovery | Operator signal | Test | Rollback/escalation |
|---|---|---|---|---|---|---|---|---|

Minimum applicable classes:

- invalid input;
- unauthenticated and unauthorized;
- stale version/concurrent conflict;
- duplicate request/lost response;
- dependency timeout, rejection, rate limit, and partial success;
- persistence or transaction failure;
- queue delay/poison item;
- process restart;
- bad configuration/secret;
- resource exhaustion;
- migration/backfill failure;
- downstream notification failure.

Use bounded retries with jitter only for retryable operations. Identify permanent errors. Define dead-letter or operator action only when someone owns it.

## 8. Security and operations

### Trust boundary record

| Boundary | Data/actions crossing | Identity | Authorization owner | Validation | Encryption/secrets | Audit | Abuse control |
|---|---|---|---|---|---|---|---|

### Observability record

| Signal | Type | Fields/dimensions | User outcome linked | Threshold | Owner response | Retention/redaction |
|---|---|---|---|---|---|---|

Never log secrets, full sensitive payloads, or user content by default. Use correlation IDs that do not expose protected data.

### Budget record

| Budget | Target | Evidence | Measurement | Guardrail | Scale trigger |
|---|---|---|---|---|---|
| p95 latency | | | | | |
| throughput/concurrency | | | | | |
| availability/recovery | | | | | |
| payload/storage | | | | | |
| infrastructure cost | | | | | |

## 9. Migration and rollout

| Phase | Change | Old/new compatibility | Validation | Abort trigger | Rollback | Owner |
|---|---|---|---|---|---|---|
| Expand | | | | | | |
| Backfill | | | | | | |
| Dual operation | | | | | | |
| Cutover | | | | | | |
| Verify | | | | | | |
| Contract/remove | | | | | | |

Name the irreversible point. If no safe rollback exists, state the backup/restore drill and required approval.

## 10. Test matrix

| Requirement/state/path | Unit | Contract | Integration | Migration | E2E/behavior | Security | Performance | Operational/fault | Fixture/environment |
|---|---|---|---|---|---|---|---|---|---|

Required coverage includes happy path, boundary validation, authorization, concurrency, stale state, duplicate request, timeout/retry, partial failure, rollback, telemetry, and each UX recovery state.

## 11. Implementation increments

```markdown
### INC-01 — Establish the typed domain operation

- Delivers: FR-06; UX-S01 submit and conflict states.
- Files/modules: `src/domain/...`, `src/ports/...`, `test/domain/...`.
- Changes: command/result types, invariant, repository port.
- Dependencies: none.
- Tests: named cases and fixtures.
- Verification: exact commands and observable result.
- Migration/rollout: none or named step.
- Rollback: revert isolated module; no stored-data change.
- Done when: tests pass and no framework/vendor type enters the domain API.
```

Keep increments independently reviewable. Sequence schema compatibility before callers, core behavior before optional polish, and observability before risky rollout.

## 12. Change request

```markdown
## CR-ARCH-### — Decision needed

- Owner requested: `$unleash-prd` | `$unleash-ux` | `$unleash-pricing` | `$unleash-experiment` | `$unleash-risk` | `$unleash-decision`
- Conflicting input IDs: ...
- Repository evidence: file:line, command result
- Why architecture cannot decide it: ...
- Options and consequences: ...
- Recommendation: ...
- Work paused: ...
- Completion condition: ...
```

Use exactly one current owner: requirements to `$unleash-prd`; any architecture
constraint that changes user-visible flow/state/content/validation/recovery or
accessibility to `$unleash-ux`; price/payment terms to `$unleash-pricing`; experiment
metrics/thresholds to `$unleash-experiment`; and privacy/security/safety/legal/consent
or data policy to `$unleash-risk`; and a canonical venture outcome to
`$unleash-decision`. Route the highest-consequence root cause first and queue other
requests.

## 13. Artifact skeleton

```markdown
# Software Architecture

## Metadata and Status
## Input Contract Audit
## Repository Findings
## Current-State Architecture
## Architecture Drivers and Assumptions
## Alternatives Considered
## Selected Design
## System Context and Boundaries
## Components and Responsibilities
## Interfaces and Typed Contracts
## Data Paths
## Control Paths
## Error Paths and Recovery
## Security and Privacy Boundaries
## Observability and Operations
## Performance and Capacity Budgets
## Persistence and Migrations
## Deployment, Rollout, and Rollback
## Test Strategy and Traceability
## File-level Implementation Plan
## Rejected Work and Non-goals
## Change Requests and Open Decisions
## Risks
## Next Action
## Handoff
```

## 14. Architecture quality gate

- Repository facts cite paths/lines or command output.
- Every architecture driver cites a requirement, evidence item, constraint, or labeled assumption.
- At least two credible alternatives were compared.
- Every new component owns one coherent responsibility and is necessary now.
- Sources of truth, identifiers, invariants, and consistency are explicit.
- Every critical requirement has complete data, control, error, and test paths.
- Trust boundaries and authorization owners are explicit.
- Retries are bounded and safe through idempotency or compensation.
- Observability identifies user impact and an owner response.
- Budgets have evidence and measurement methods.
- Migrations preserve compatibility and define abort/rollback.
- File-level increments name exact modules, tests, verification, and rollback.
- Product/UX contradictions are change requests, not technical workarounds.
- The final next action has one owner and observable completion condition.
