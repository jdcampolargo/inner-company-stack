# Build and Verification Playbook

Use this reference to plan and implement one approved increment, preserve the
working tree, and write
`.icstack/artifacts/engineering-implementation-report.md`.

## Contents

1. Preflight record
2. Upstream contract audit
3. Implementation increment card
4. Change-authority gate
5. Typed maintainability checks
6. Data, migration, and configuration checks
7. Test design
8. Verification ledger
9. Diff review
10. Change request and blocker report
11. Implementation report skeleton
12. Completion gate

## 1. Preflight record

Adapt commands to the repository. Do not use destructive commands.

```bash
pwd
git status --short --branch
git diff --stat
git diff --check
rg --files -g 'AGENTS.md' -g 'CLAUDE.md' -g 'CONTRIBUTING*' -g 'README*'
rg --files -g 'package.json' -g 'pyproject.toml' -g 'Cargo.toml' -g 'go.mod' -g 'Makefile' -g 'justfile'
```

Record:

| Item | Observation | Evidence | Implementation consequence |
|---|---|---|---|
| Repository root | | command | |
| Branch/HEAD | | command | |
| User-modified files | | `git status` | preserve/overlap/block |
| Applicable instructions | | path | |
| Package/build system | | path | |
| Target entry point | | file:line | |
| Adjacent feature pattern | | file:line | |
| Baseline tests | | command/result | |
| Generated sources | | path/rule | |
| Runtime surface | | command/URL | |

Never start by editing the first file named in a request. First trace callers, tests, and the owning boundary.

## 2. Upstream contract audit

| Contract | Path/version | IDs consumed | Status | Conflict/gap | Owner if returned |
|---|---|---|---|---|---|
| PRD | | FR/NFR/AC/EV/AS | | | `$unleash-prd` |
| UX | | TASK/UX-S/state | | | `$unleash-ux` |
| Architecture | | component/interface/increment | | | `$unleash-architecture` |
| Experiment | | metric/threshold/event | | | `$unleash-experiment` |
| Risk review | | controls/blockers | | | `$unleash-risk` |

Reject build-ready status if a user-visible requirement has no UX state, a state has no acceptance test, or an architecture increment changes an unapproved boundary.

## 3. Implementation increment card

```yaml
increment_id: ARCH-INC-01
title: Apply one authorized resolution atomically
requirements: [FR-06, NFR-03]
acceptance: [AC-08, AC-09, AC-12]
ux_states: [UX-S01-initial, UX-S01-conflict, UX-S01-success]
evidence_and_assumptions: [EV-014, AS-009]
files:
  add: [src/domain/resolve-exception.ts, test/domain/resolve-exception.test.ts]
  modify: [src/http/exception-routes.ts]
interfaces_or_schemas: [ResolveExceptionCommand, ResolutionResult]
migration: none
instrumentation: [resolution_submitted, resolution_conflict]
documentation: [docs/api.md]
tests:
  - idempotent retry after lost response
  - stale expected version produces typed conflict
  - unauthorized role has no side effect
verification:
  - command: bun test test/domain/resolve-exception.test.ts
    expected: all named cases pass
rollback: revert isolated module and route wiring; no stored-data change
done_when: AC-08, AC-09, and AC-12 pass with no unrelated diff
```

One increment should be reviewable independently and produce observable behavior or a prerequisite contract that the next increment can verify.

## 4. Change-authority gate

Stop and request approval before:

- adding or changing product scope or user-visible behavior;
- changing a public API, event, schema, or persisted meaning not approved by architecture;
- adding a vendor, paid service, runtime dependency, or external network call;
- changing authentication, authorization, encryption, retention, or privacy boundary;
- running a destructive or irreversible migration;
- modifying production, deploying, publishing, pushing, merging, or sending externally;
- overwriting user changes or resolving a merge conflict by assumption.

Route exactly one current change request by ownership: requirements/scope to
`$unleash-prd`; design/user-visible behavior to `$unleash-ux`;
architecture/data/public interfaces to `$unleash-architecture`; price/payment terms
to `$unleash-pricing`; experiment metrics/thresholds to `$unleash-experiment`; and
privacy/security/safety/legal/consent/retention to `$unleash-risk`. If several gaps
exist, route the highest-consequence root cause and queue the others. Route a request
to change the canonical venture outcome to `$unleash-decision`.

Use this request:

```markdown
## CR-BUILD-### — Approval needed

- Decision owner: `$unleash-prd` | `$unleash-ux` | `$unleash-architecture` | `$unleash-pricing` | `$unleash-experiment` | `$unleash-risk` | `$unleash-decision` (choose one)
- Approved increment: ...
- New decision discovered: ...
- Repository evidence: file:line or command result
- Requirements/UX affected: ...
- Options: ...
- Recommendation and consequence: ...
- Work safely completed: ...
- Work paused: ...
- Exact approval needed: ...
```

## 5. Typed maintainability checks

Language conventions differ; the underlying checks do not.

- Public boundaries have explicit input/output/error types.
- Domain invariants are enforced once at their owning layer.
- Optional and absent values are modeled explicitly, not hidden in magic defaults.
- Recoverable outcomes are distinguishable by callers.
- Validation, authentication, authorization, domain rejection, and dependency failure are not one undifferentiated error.
- Names express domain meaning rather than transport or temporary implementation detail.
- Functions/modules have one coherent reason to change.
- New abstraction removes demonstrated duplication or isolates a real boundary; it is not future-proofing theater.
- Side effects are injectable or otherwise controllable in tests.
- Time, randomness, identifiers, environment, and network behavior can be made deterministic.
- Retries are bounded and idempotent or compensating.
- Resource cleanup occurs on success, error, cancellation, and timeout.
- Concurrency and transaction assumptions are encoded and tested.
- Comments explain decisions/invariants, not syntax.
- No broad `any`, unchecked cast, swallowed error, empty catch, or disabled type/lint rule is added without a narrowly documented reason.
- No secret, personal data, debug dump, or unbounded payload enters code, logs, fixtures, or snapshots.

## 6. Data, migration, and configuration checks

### Migration card

| Phase | Code/data change | Compatibility | Verification | Abort trigger | Rollback |
|---|---|---|---|---|---|
| Expand | | | | | |
| Backfill | | | | | |
| Dual operation | | | | | |
| Cutover | | | | | |
| Verify | | | | | |
| Contract | | | | | |

Test empty, legacy, current, partial, malformed, duplicate, and large datasets as applicable. Never infer successful migration from process exit alone; validate counts, invariants, and representative records.

### Configuration card

| Variable/setting | Type | Required/default | Validation | Secret? | Environments | Failure behavior | Documentation |
|---|---|---|---|---|---|---|---|

Fail clearly on unsafe configuration. Do not silently select production endpoints or insecure defaults.

### Instrumentation card

| Event/signal | Trigger at actual transition | Required fields | Prohibited fields | Requirement/experiment | Test |
|---|---|---|---|---|---|

An emitted analytics event is an implementation fact, not evidence of customer success until the real event is measured.

## 7. Test design

Trace every test to behavior:

| Test ID | Requirement/state/path | Level | Setup/fixture | Action | Observable result | Negative/recovery case |
|---|---|---|---|---|---|---|

Use the narrowest level that proves the behavior, plus at least one boundary-crossing test for the vertical slice.

Minimum applicable cases:

- nominal customer outcome;
- boundary and malformed input;
- unauthenticated/unauthorized;
- missing, empty, partial, and stale data;
- duplicate request and lost response;
- concurrency/conflict;
- dependency rejection, timeout, retry, and partial success;
- persistence transaction/rollback;
- migration compatibility;
- UI loading/error/denied/success/recovery;
- keyboard/focus and accessible name/status;
- analytics/audit emission and sensitive-field exclusion;
- feature flag on/off and removal path;
- cleanup after failure/cancellation.

Avoid mocks that merely repeat the implementation. Keep contract fixtures realistic and deterministic.

## 8. Verification ledger

```markdown
| # | Command or behavior | Scope | Exit/result | What it proves | What it does not prove |
|---:|---|---|---|---|---|
| 1 | `bun test test/domain/...` | focused | 12 pass | domain and failure cases | UI works |
| 2 | `bun run check` | package | exit 0 | type contracts compile | customer outcome |
| 3 | local browser task | behavior | completed | one real flow works | production readiness |
```

Record unavailable checks and reason. Separate:

- `BASELINE_FAILURE`: existed before the change;
- `NEW_FAILURE`: introduced or exposed by the change;
- `ENVIRONMENT_BLOCKED`: required dependency/credential/surface unavailable;
- `NOT_RUN`: intentionally outside authorized or proportionate scope.

Never convert a failing result into “mostly passed.”

## 9. Diff review

Inspect:

```bash
git diff --check
git diff --stat
git diff --name-status
git diff -- <scoped paths>
git status --short
```

Review questions:

- Does every changed hunk map to an increment and requirement?
- Are any upstream requirements or UX states still unimplemented?
- Is user work preserved and clearly separated?
- Did generated output change because its canonical source changed?
- Are error, timeout, cancellation, retry, idempotency, and cleanup paths sound?
- Are authorization and data boundaries enforced server-side or at the real owning boundary?
- Are migrations compatible and recoverable?
- Are logs and errors useful without leaking sensitive content?
- Did a dependency, environment variable, public API, or deployment assumption change?
- Are tests capable of failing if the implementation breaks?
- Is documentation updated where future operators and developers will look?
- Are debug files, temporary artifacts, snapshots, credentials, or formatting churn present?

## 10. Change request and blocker report

After three different approaches fail for the same cause, stop and record:

```markdown
## Implementation blocker

- Approved increment: ...
- Blocking cause: ...
- Evidence/log excerpt: ...
- Approach 1 and result: ...
- Approach 2 and result: ...
- Approach 3 and result: ...
- Repository/environment state preserved: ...
- Decision owner needed: one exact specialist from the change-authority routing table
- Options and tradeoffs: ...
- Recommended next action and completion condition: ...
```

Do not continue random edits after the stop condition.

## 11. Implementation report skeleton

```markdown
# Implementation Report

## Metadata and Status
## Scope and Inputs
## Working Tree at Start
## Approved Plan
## Requirements Delivered
## Architecture Increments Completed
## Files Changed
## Types and Interfaces
## Data, Migrations, and Configuration
## UX States and Accessibility
## Instrumentation
## Tests Added or Updated
## Tests and Checks
## Runnable Handoff
## Documentation Updated
## Deviations and Change Requests
## Pre-existing Changes and Failures
## Known Risks and Missing Evidence
## Rollback
## Next Action
## Handoff
```

Requirements table:

| Requirement/AC/UX state | Implementation path | Test path | Result | Evidence/assumption |
|---|---|---|---|---|

Files table:

| File | Added/modified | Exact purpose | Requirement/increment | User-preexisting overlap |
|---|---|---|---|---|

Runnable handoff:

```markdown
- Start command:
- Required safe environment/fixtures:
- Surface/URL/CLI command:
- Test account or role setup without secrets:
- Primary flow:
- Negative/recovery flows:
- Known environment limits:
- Expected completion evidence:
```

## 12. Completion gate

- Edit authorization and exact scope were confirmed.
- Repository instructions and dirty state were inspected.
- User changes were preserved.
- Approved PRD, UX, architecture, and experiment IDs were consumed.
- Work stayed inside non-goals and authority boundaries.
- Typed maintainable code implements every in-scope state.
- Tests cover happy, negative, boundary, permission, and recovery behavior.
- Migrations/config/instrumentation are safe, validated, and documented.
- Focused tests, typecheck/lint/build, and proportionate regressions were run or truthfully marked unavailable.
- Final diff was reviewed after the last edit.
- Implementation report lists exact files, commands, results, risks, rollback, and runnable setup.
- No deployment or external mutation occurred without separate authorization.
- The next action names one owner and observable completion condition.
