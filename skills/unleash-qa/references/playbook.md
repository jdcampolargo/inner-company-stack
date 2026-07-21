# Unleash QA playbook

Use this playbook to turn an approved product contract into direct behavioral evidence. Preserve the distinction between review, automated checking, and QA:

- Review asks whether implementation and upstream artifacts are coherent.
- Automated checks supply repeatable coverage at selected layers.
- QA asks whether the actual delivered surface behaves as promised.

## Activation checklist

Before testing, resolve:

- product target and expected startup or access path;
- repository and venture roots;
- commit, version, build, or checksum;
- approved environment and mutation boundaries;
- test account and safe fixture data;
- PRD acceptance criteria and UX flow identifiers;
- implementation and review status;
- instrumentation obligations;
- cleanup or rollback steps.

Record missing items. Ask one question only if it changes permission, safety, or the correct target. Otherwise inspect the available project state and proceed.

## Tool-trace contract

Every claim that the product was reached, executed, tested, or reverified needs a successful trace. Store traces in the report or a redacted, flat evidence file under `.icstack/artifacts/`.

```yaml
trace_id: qa-trace-001
timestamp: 2026-01-01T12:00:00Z
tool: browser | shell | http | simulator | accessibility | test-runner
target: "http://127.0.0.1:3000/interviews"
action: "Submit valid interview through visible form"
input_summary: "privacy-safe fixture qa-user-01"
result: success | failure | blocked
exit_code: 0
evidence_paths:
  - .icstack/artifacts/2026-01-01-qa-evidence-qa-trace-001-before.png
  - .icstack/artifacts/2026-01-01-qa-evidence-qa-trace-001-after.png
redactions: []
```

Never include passwords, session cookies, API tokens, private keys, or unnecessary participant data. A prose statement such as “I tested it” is not a trace.

## Surface-specific execution

| Surface | Direct evidence | Common false substitute |
|---|---|---|
| Web UI | Browser actions, visible state, accessibility tree, network/log evidence | Reading components or taking a static screenshot |
| API | Real request, response, status/headers, persisted side effect | Reading route handlers or generated examples |
| CLI | Actual invocation, stdout/stderr, exit code, file/state effect | Reading help text or source |
| Desktop/mobile | Device/simulator actions, screen/state evidence, platform logs | Build success alone |
| Worker/job | Trigger, observed lifecycle, durable output, retry/failure trace | Unit test alone |
| Library | Executable consumer fixture at the public interface | Type-check alone |

Prefer the highest user-facing layer that is runnable. Use lower-layer probes to diagnose, not to replace the promised surface.

## Minimum test matrix

For every critical flow, cover applicable rows:

| Class | Question |
|---|---|
| Critical happy path | Can the intended customer achieve the promised outcome end to end? |
| Validation | Are invalid, missing, oversized, malformed, and boundary inputs handled safely? |
| State | Do save, refresh, reopen, and concurrent or repeated actions preserve correct state? |
| Error handling | Does dependency failure produce an honest, recoverable state? |
| Retry/idempotency | Can double click, back/forward, refresh, timeout, or retry duplicate a consequential action? |
| Access control | Are anonymous, wrong-role, expired-session, and cross-account attempts rejected? |
| Empty/loading | Are first-use, zero-result, loading, partial, and failure states usable and truthful? |
| Keyboard/accessibility | Can a keyboard user reach, operate, understand, and recover from every critical control? |
| Responsive | Does the flow remain usable at representative narrow and wide dimensions? |
| Privacy/security | Do UI, response, URL, log, export, and error paths avoid unnecessary sensitive disclosure? |
| Instrumentation | Do required events fire once, with correct identity, timestamp, cohort, and outcome? |
| Recovery | Can the user resume safely after interruption without hidden loss or duplication? |

Include destructive or costly cases only inside an explicitly approved, recoverable test environment.

## Test-case record

```yaml
test_id: qa-flow-001
requirement_id: PRD-AC-04
title: "Create an interview once after a retry"
criticality: critical | high | normal
preconditions:
  - "Test account qa-user-01 is signed in"
actions:
  - "Open /interviews/new"
  - "Enter valid fixture data"
  - "Double-activate Submit"
expected: "One interview is created and one confirmation is shown"
actual: "Two interview records were created"
result: fail
environment: "local, commit abc123"
evidence_ids: [qa-trace-007, qa-trace-008]
defect_id: QA-003
```

Use `blocked` only when the test could not execute. Use `not-applicable` only with a reason tied to the product contract.

## Severity rubric

| Severity | Meaning | Default release effect |
|---|---|---|
| P0 critical | Data loss/corruption, material security/privacy breach, unsafe behavior, irreversible unauthorized action, or total unavailability of the core promise | Block |
| P1 high | Critical customer flow cannot complete, wrong consequential result, access-control failure, or reliable duplication of a purchase/send/write | Block |
| P2 medium | Important noncritical flow fails or workaround materially degrades value, accessibility, or trust | Usually block bounded launch until disposition |
| P3 low | Limited defect with a safe obvious workaround and no meaningful promise, safety, data, or access impact | May proceed only if contract owner accepts residual risk |

Severity follows user impact and reproducibility, not implementation effort or schedule pressure.

## Defect record

```yaml
defect_id: QA-003
severity: P1
title: "Retry creates duplicate interview"
affected_customer: "signed-in interviewer"
violated_requirement: PRD-AC-04
environment: "local, commit abc123"
preconditions: ["qa-user-01 signed in"]
steps:
  - "Open /interviews/new"
  - "Enter valid fixture data"
  - "Double-activate Submit"
expected: "One record"
actual: "Two records"
frequency_observed: "3 of 3 attempts in this environment"
evidence_ids: [qa-trace-007, qa-trace-008]
status: open | fixed-unverified | reverified | accepted-risk
retest:
  build: null
  result: null
  evidence_ids: []
```

Keep the original actual result when a fix arrives. Append retest information.

## Accessibility and responsive checks

For an interactive UI, test at minimum:

- logical focus order and visible focus;
- keyboard access to every critical control;
- labels, names, roles, values, and error associations;
- status and error announcement where needed;
- modal focus containment and return;
- zoom/reflow or representative narrow viewport;
- touch target and pointer-independent operation when mobile use is expected;
- content order and action availability across widths.

Automated scanners can find a subset of failures. Pair them with interaction. Record both the tool result and the manual behavior observed.

## Retest protocol

1. Record the original defect and failing build.
2. Require an identifiable change or newer build.
3. Repeat the same preconditions and exact reproduction steps.
4. Capture actual behavior on the new build.
5. Test the closest valid flow and one plausible regression path.
6. Mark `reverified` only when all required reruns pass.

Do not close a defect from a developer's description or a source diff.

## Verdict rules

`verified` requires all of the following:

- the real surface was reached and its identity recorded;
- every critical acceptance criterion has executed evidence and passed;
- principal error/recovery paths were exercised;
- no unresolved P0 or P1 remains;
- any P2/P3 residual risk is explicit and owned;
- required instrumentation was observed;
- the report and evidence were persisted successfully.

Use `blocked` when executed evidence proves a release-blocking failure. Use `incomplete` when setup, access, data, tools, permissions, or evidence prevents required execution. A product with only automated-test evidence is `incomplete`, not `verified`.

## Report template

```markdown
# QA test report

## Scope and input lineage
- Product/build:
- Environment:
- Acceptance artifacts consumed:
- Review disposition:
- Excluded scope and reason:

## Tool trace
| ID | Time | Tool | Target/action | Result | Evidence |
|---|---|---|---|---|---|

## Executed matrix
| Test | Requirement | Expected | Actual | Result | Evidence/defect |
|---|---|---|---|---|---|

## Defects
List each P0-P3 defect with reproduction, impact, evidence, owner, and retest state.

## Accessibility and responsive results
State the direct interactions, automated checks, viewports/devices, failures, and not-applicable reasons.

## Automated checks
List exact commands, exit codes, and relevance. Do not substitute them for live behavior.

## Verdict
- QA verdict: verified | blocked | incomplete
- Blocking basis:
- Untested behavior:
- Residual risk:

## Closure
- STATUS:
- DECISION:
- EVIDENCE:
- NEXT ACTION: owner, action, observable completion condition
- HANDOFF: recipient and exact artifact/evidence IDs
```

## Canonical persistence

Use the repository-local state only:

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

1. Save the report as `.icstack/artifacts/<YYYY-MM-DD>-qa-report.md` and supporting files with flat `qa-evidence` names in the same directory.
2. Add material direct results with `icstack evidence add --kind observation --claim <claim> --source <report-and-test-locator> --strength <strength> --tags qa,OBSERVED,<build>`. Use `--kind product-telemetry` and tag `MEASURED` only for instrumented behavior.
3. Select exactly one current receiver using the root-cause rules below, then run
   `icstack handoff check --from unleash-qa --to <recipient> --artifact <report-path> --headings "# QA test report,## Verdict,## Closure"`.
4. Run `icstack validate`.
5. Capture returned evidence/handoff IDs and exit results. Never edit a JSONL file directly or claim persistence after a failed command.

## Failure-path examples

Root-cause routing is single-owner: settled behavior implemented incorrectly goes to
`$unleash-build`; primary evidence/provenance to `$unleash-interviews`; market
evidence to `$unleash-market`; customer/need to `$unleash-needs`; current alternative
to `$unleash-alternatives`; primary advantage to `$unleash-advantage`; opportunity
selection to `$unleash-choose`; MVS boundary to `$unleash-wedge`; requirements/scope
to `$unleash-prd`; interface/accessibility behavior to `$unleash-ux`;
architecture/data/public interfaces to `$unleash-architecture`; price/payment terms
to `$unleash-pricing`; experiment metric/threshold/event semantics to
`$unleash-experiment`; and privacy/security/safety/legal/consent/retention policy to
`$unleash-risk`. Keep secondary failures in the report, but route only the
highest-severity current action.

- Port unavailable after documented startup attempts: preserve process and network
  diagnostics; verdict `incomplete`; route one runnable-setup repair to
  `$unleash-build`, complete when the identified product answers the documented probe.
- Authentication unavailable: do not bypass production; route one safe-fixture request
  to `$unleash-build`, complete when the approved test account can reach the named
  flow.
- Core submit duplicates records: record P1 evidence; verdict `blocked`; hand the
  reproduction to `$unleash-build`.
- Fix claimed but no new build exists: leave `fixed-unverified`; route one request to
  `$unleash-build` to provide an identified runnable build, not to close the defect.
- Critical flows pass but required measurement events do not: if the settled event
  contract was implemented incorrectly, route the current defect to `$unleash-build`;
  after it is fixed and reverified, a later handoff may send scored evidence to
  `$unleash-measure`. If event semantics conflict upstream, route only to
  `$unleash-experiment` now.
