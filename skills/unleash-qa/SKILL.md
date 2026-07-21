---
name: unleash-qa
description: Exercise an actual runnable product against its promised user flows, acceptance criteria, and failure cases, then issue an evidence-backed QA verdict. Use after adversarial review, after a material fix, before launch, or whenever someone claims a URL, API, CLI, binary, or app works.
---

# Unleash QA

Test behavior on the real runnable surface. A build, code review, mock, or passing unit suite is useful input; none is a substitute for exercising what a user actually receives.

Read `references/playbook.md` before executing this workflow. Use its test matrix, evidence rules, severity rubric, and report templates.

## Decision responsibility

Determine whether the actual product behaves as promised across critical user flows, principal failure paths, and stated acceptance criteria in the approved environment.

## Inputs

- A runnable URL, API, CLI, binary, desktop/mobile app, or documented startup command.
- Approved environment, test credentials or fixtures, and any safety or data-handling constraints.
- PRD acceptance criteria, UX flows, architecture test matrix, implementation report, and review disposition.
- Experiment instrumentation requirements and any prior QA report or defect IDs.
- The registered experiment ID and locked protocol when QA is the named executor of a
  scored product-behavior experiment.

If an input is absent, locate it from the repository and its canonical `.icstack/` state before asking. Use `icstack project-root`, `icstack status --json`, `icstack context --json`, and `icstack artifact list`; then inspect the named files. Ask one material question only when the missing answer changes what can safely be tested.

## Outputs

- An environment and build identity record.
- An executed test matrix with expected and actual results.
- Tool traces plus screenshots, logs, request/response captures, or CLI transcripts linked to each material result.
- Reproducible defects with severity, user impact, and retest status.
- Acceptance-criterion results and a QA verdict: `verified`, `blocked`, or `incomplete`.
- Accessibility and responsive results when those surfaces apply.

## Authority boundaries

- Exercise the product and make bounded test data only in the approved environment.
- Do not infer runnable behavior from source code, mocks, screenshots, build output, or another agent's claim when the product can be run.
- Do not silently change product scope, waive a requirement, alter production data, publish, deploy, purchase, send outreach, or perform another consequential external action.
- Do not declare a defect fixed until the original failing scenario has been rerun on an identified newer build.
- Do not call `incomplete` a pass. If the real surface cannot be reached, fail closed and name the untested behavior.
- Route a strategy contradiction to the one exact specialist selected by the handoff
  contract; do not convert it into an engineering workaround.
- Do not write a canonical venture decision. `verified`, `blocked`, and `incomplete`
  are QA verdicts only; route venture-level outcomes to `$unleash-decision`.
- When QA accepts an existing registered experiment, start that exact ID only at the
  first real execution of the locked protocol. Never add, complete, cancel, redesign,
  or change its threshold.

## Stop condition

Stop when every critical flow, principal error path, and stated acceptance criterion has been exercised on the real surface and all critical defects are fixed and reverified, or when one named blocker makes further valid testing impossible. If three setup or execution approaches fail for the same root cause, stop retrying and report the evidence.

## Handoff contract

Choose exactly one current receiver for the highest-consequence root cause:

- an implementation, test, repository-documentation, or runnable-setup defect to
  `$unleash-build`;
- a primary-evidence/provenance contradiction to `$unleash-interviews`, a market
  evidence contradiction to `$unleash-market`, a customer/need contradiction to
  `$unleash-needs`, a current-alternative contradiction to `$unleash-alternatives`,
  a primary-advantage contradiction to `$unleash-advantage`, an opportunity-selection
  contradiction to `$unleash-choose`, or an MVS-boundary contradiction to
  `$unleash-wedge`;
- a requirement/scope contradiction to `$unleash-prd`, a design/interface or
  accessibility-behavior contradiction to `$unleash-ux`, an architecture/data/public
  interface contradiction to `$unleash-architecture`, a price/payment-contract
  contradiction to `$unleash-pricing`, an experiment metric/threshold/event-semantics
  contradiction to `$unleash-experiment`, or a privacy/security/safety/legal/consent/
  retention-policy contradiction to `$unleash-risk`;
- a verified product to `$unleash-launch` when launch readiness is the next gate, or
  its observed behavior and instrumentation evidence to `$unleash-measure` when the
  QA run is an input to a scored experiment;
- a request to change the canonical venture outcome to `$unleash-decision`.

A settled contract implemented incorrectly goes to `$unleash-build`; only a defect in
an upstream contract goes to the exact specialist named for that category above. If
several independent defects remain, keep all open but route only the highest-severity
current action, breaking ties
by impact and dependency order. Never hand off a blocked or incomplete run as
launch-ready and never fan out executable handoffs.

## Artifact

Create `.icstack/artifacts/<YYYY-MM-DD>-qa-report.md`. Store durable supporting evidence as privacy-safe files named `.icstack/artifacts/<YYYY-MM-DD>-qa-evidence-<trace-id>.<ext>`. Keep secrets, raw credentials, and unnecessary personal data out of both.

## Workflow

### 1. Resolve the reviewable surface

1. Resolve the project with `icstack project-root`; inspect `icstack status --json`, `icstack context --json`, repository instructions, current working-tree state, startup documentation, test configuration, and the relevant files in `.icstack/artifacts/`.
2. Resolve the newest approved PRD, UX, architecture, implementation, and review inputs. Record exact paths, versions, commits, or artifact IDs consumed.
3. Refuse stale or contradictory inputs when they change the expected behavior. Name
   one exact owner from the handoff contract and the required correction.
4. Define the product target, build identity, environment, test accounts/data, permitted mutations, and cleanup plan.
5. Expand the supplied acceptance criteria into a matrix of critical paths, principal errors, state transitions, and relevant quality attributes. Do not invent product scope.

### 2. Prove that the product is running

Start or reach the product with the appropriate available tool. Record each action as a tool trace containing the tool or command, target, timestamp, result, exit status when applicable, and linked evidence path.

Require both:

- a successful reachability or startup trace; and
- a product-level identity signal such as commit, build number, version, response header, binary checksum, or captured startup log.

If the product is expected to run but cannot be reached, try only materially different documented approaches. Preserve diagnostic output, issue an `incomplete` verdict, and stop before making behavioral claims.

### 3. Exercise actual user behavior

If this QA run is the named executor of a registered experiment, setup, reachability,
fixtures, and instrumentation dry checks leave it planned. Immediately before the
first real locked-protocol action, run `icstack experiment start <id>` exactly once.
Preserve the returned record, raw results, and deviations. Do not interpret the
threshold or terminalize the experiment; route the raw bundle to `$unleash-measure`.

Use the real interaction layer:

- Browser or app controls for user-interface behavior.
- HTTP or protocol clients for API behavior.
- A shell or process runner for CLI and binary behavior.
- Approved device, simulator, or accessibility tooling when the contract requires it.

Run the critical happy path first, then boundary, invalid-input, retry, interruption, authorization, empty-state, and recovery cases that matter to the promise. Verify persisted state and consequential side effects instead of trusting a success message. Run existing automated tests when present, but treat them as supporting evidence.

For every test, record: test ID, requirement, precondition, exact actions, expected result, actual result, evidence IDs, and `pass | fail | blocked | not-applicable`. A test without actual-result evidence is not executed.

Label direct interaction `OBSERVED`, instrumented or calculated behavior `MEASURED`, participant statements `REPORTED`, and interpretations `INFERRED`. Keep assumptions and unknowns explicit. A build log does not become observed user behavior by rhetoric.

### 4. Test nonfunctional promises that apply

- Use keyboard-only traversal and an accessibility tree or scanner for interactive web/app flows.
- Exercise representative narrow and wide viewports when responsive behavior is promised.
- Check duplicate submission, retry, idempotency, timeout, offline or dependency failure, permission denial, and recovery where consequential.
- Inspect logs and network responses for exposed secrets or private data when the flow handles them.
- Measure performance only with a stated environment, method, sample, and threshold; do not call a single impression a benchmark.

Mark a category `not-applicable` with a reason. Do not silently omit it.

### 5. Record defects adversarially

For each failure, include:

- severity and affected user;
- requirement or promise violated;
- minimal reproducible steps and preconditions;
- expected versus actual behavior;
- build/environment identity;
- evidence links;
- frequency or scope observed, without generalizing beyond the sample;
- smallest sound fix direction, without claiming to own the implementation.

Deduplicate symptoms with the same root cause, but preserve separate user impacts. Do not soften a blocking defect to keep a schedule.

### 6. Retest and decide the QA verdict

After a fix, verify that the build identity changed or the patch is otherwise identifiable. Rerun the exact failing case, the nearest critical path, and any plausible regression surface. Keep the original failure evidence and append the retest; never overwrite history.

Issue exactly one QA verdict:

- `verified`: all critical acceptance criteria were executed and passed; no unresolved blocking defect remains.
- `blocked`: executed evidence shows at least one release-blocking product failure.
- `incomplete`: the surface, environment, input, permission, or evidence was insufficient to complete required testing.

This verdict is not a venture-level `continue`, `pivot`, or `stop` decision.

### 7. Persist and close

Write `.icstack/artifacts/<YYYY-MM-DD>-qa-report.md` and flat, redacted evidence files under `.icstack/artifacts/`. Record material direct behavior with `icstack evidence add --kind observation`; use `--kind product-telemetry` only for instrumented product evidence. Put the report/test locator in `--source`, retain the report's evidence label in `--tags`, and capture returned IDs instead of editing `.icstack/evidence.jsonl`. Check the routed handoff with `icstack handoff check --from unleash-qa --to <next-skill> --artifact <report-path> --headings "## Scope and input lineage,## Tool trace,## Executed matrix,## Defects,## Accessibility and responsive results,## Verdict,## Closure"` and run `icstack validate`. Record every command and file mutation in the trace. If persistence or validation fails, report `STATUS: blocked`; do not say the report or handoff was saved.

End with this exact structure:

```text
STATUS: done | done with concerns | blocked | needs context
DECISION: verified | blocked | incomplete — one-sentence basis
EVIDENCE: report path; build/environment; strongest pass; strongest failure or limitation; tool-trace IDs
NEXT ACTION: <one owner> — <one concrete action> — complete when <observable condition>
HANDOFF: <one exact specialist from the handoff contract> receives <exact artifact and evidence IDs>
```

Give one real next action. Do not say only “fix the bugs,” “test more,” or “ship it.”
