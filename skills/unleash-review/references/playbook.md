# Unleash Review Playbook

Use this playbook to perform a skeptical, reproducible review of strategy artifacts,
product specifications, experiments, repository changes, and implementation reports.

## Contents

1. Review setup
2. Tool-trace record
3. Traceability matrix
4. Adversarial review passes
5. Severity rubric
6. Finding schema
7. Verdict records
8. Re-review and handoff
9. Calibration examples

## 1. Review setup

Resolve the target before evaluating it. Record:

```yaml
review_id: review-YYYYMMDD-short-name
requested_decision: ready for QA | ready for implementation | artifact is coherent | other
target:
  kind: working-tree | diff | commit | pull-request | artifact-set
  identity: <absolute paths, commit SHA, comparison, or artifact IDs>
  comparison_base: <resolved base or not applicable>
scope:
  included: [changed or claimed surfaces]
  excluded: [explicit exclusions with owner and reason]
upstream_contracts:
  - path_or_id: <artifact or evidence ID>
    version_or_date: <identity>
reviewer_limitations: [missing access, tools, provenance, or environment]
```

Do not accept a convenient scope that excludes the mechanism most likely to fail.
Read repository guidance first. Resolve the actual comparison base rather than using
an arbitrary default branch. Inspect both changed code and the unchanged callers,
schemas, tests, and configuration that define its behavior.

For a venture artifact package, begin at the earliest claim that can invalidate the
rest: exact customer, observed need, current alternative, proposed advantage, founder
fit, chosen wedge, experiment threshold, or launch gate. Check downstream documents
against that claim; polished downstream work does not cure a missing premise.

If the request is ambiguous and tools cannot resolve the target, ask only:

> What exact artifact, diff, or decision should I review?

Wait for the answer. Do not combine this with questions about priority, style, or
desired verdict.

## 2. Tool-trace record

Create one row for every material inspection or verification action:

| Trace | Action | Target / cwd | Result | Exit or source ID |
|---|---|---|---|---|
| T-001 | `git status --short` | `/absolute/repo` | 3 changed paths | exit 0 |
| T-002 | opened file | `.icstack/artifacts/<date>-prd.md` | read acceptance criteria | local path |
| T-003 | `bun test path/to/test` | `/absolute/repo` | 1 failure | exit 1 |

Rules:

- Preserve exact commands and significant failure output. Do not record a planned
  command as executed.
- Record tool failures and inaccessible sources. A failed trace is evidence of a
  limitation, not evidence about the target's quality.
- Link every finding to one or more trace rows and precise locations.
- Record current web sources by direct URL, access date, and inspected claim when
  strategy depends on a changeable external fact. Search snippets alone do not count.
- Redact credentials, tokens, private customer data, and unnecessary raw interview
  content. Do not omit the provenance ID needed to audit the claim.
- Never claim `PASS` if the commands required by the declared scope were not run or
  their failure was hidden.

Suggested repository discovery sequence, adapted to repository instructions:

```text
pwd
git status --short
git branch --show-current
git diff --stat <resolved comparison>
git diff --name-status <resolved comparison>
rg --files <relevant roots>
git diff --check <resolved comparison>
<repository-defined type-check, lint, focused tests, and schema checks>
```

These commands are examples, not a fixed recipe. Use the project's own package
manager and documented scripts. Do not install dependencies, rewrite lockfiles, or
run destructive fixtures merely to complete a review.

## 3. Traceability matrix

Create one row per material requirement:

| Req | Source and location | Requirement | Implementation evidence | Verification evidence | Status | Owner |
|---|---|---|---|---|---|---|
| R-01 | `.icstack/artifacts/<date>-prd.md`, AC-3 | Reject malformed email | `src/form.ts:42` | `form.test.ts:81` | PARTIAL | build |

Use only these statuses:

- `SATISFIED`: implementation and appropriate verification directly support the
  requirement.
- `PARTIAL`: some behavior or condition is missing.
- `MISSING`: no implementation or output exists.
- `CONTRADICTED`: implementation or another artifact conflicts with the requirement.
- `UNVERIFIABLE`: required evidence, provenance, or environment is inaccessible.

Check both directions:

1. **Forward:** every material upstream requirement maps to implementation and a
   credible verification path.
2. **Backward:** every material changed behavior maps to an authorized requirement or
   necessary enabler. Unmapped behavior may be unauthorized scope or needless risk.

A test name is not verification evidence unless its assertions cover the behavior.
A file name is not implementation evidence unless the relevant lines implement it.

## 4. Adversarial review passes

### 4.1 Customer, need, and evidence integrity

- Compare the named customer with every interview, observation, beta participant,
  lead, and measurement cohort. Flag proxies presented as target-customer evidence.
- Separate `OBSERVED`, `MEASURED`, `REPORTED`, `SOURCED`, `INFERRED`, `ASSUMED`, and
  `UNKNOWN`. Flag any category promotion without a new evidence record.
- Verify that need claims describe a desired outcome and costly current behavior, not
  merely the requested feature.
- Include the status quo, manual workaround, delay, and doing nothing among
  alternatives. Verify comparisons use the customer's actual next-best alternative.
- Treat praise, clicks, signups, friends' encouragement, free trials, and global market
  growth as distinct from purchase, repeated use, or other precommitted commitment.
- Open cited raw evidence where authority permits. Flag inaccessible or circular
  citations and evidence created after the decision it supposedly justified.

### 4.2 Advantage, wedge, and experiment logic

- Check that the primary advantage is specific to the chosen need and alternative;
  “AI-powered,” “better,” and “10% faster” are not automatically new dimensions.
- Apply recursive subtraction: every included element must instantiate the advantage
  or enable acceptance, safety, compliance, delivery, or reliable use.
- Compare experiment plan timestamps with execution and result timestamps. Flag
  metrics, denominators, thresholds, samples, windows, or guardrails rewritten after
  results became visible.
- Look for bundled variables that make a positive or negative result uninterpretable.
  Multiple advantages plus traction proves sufficiency, not the necessity of each.
- Check whether the measured behavior can actually decide the stated assumption.
- For a paid model, flag free praise presented as willingness to pay.

### 4.3 Cross-artifact contradiction pass

Compare exact values across artifacts and code:

- customer segment and eligibility;
- need, job, advantage, and named alternative;
- product scope, deferred work, and acceptance criteria;
- price, discount, billing unit, and refund terms;
- metric names, event definitions, numerator, denominator, sample, threshold, and
  observation window;
- privacy, consent, retention, and deletion claims;
- owner, deadline, stage, gate, release identity, and decision outcome.

Report both conflicting locations. Do not choose the preferred value for the owner.

### 4.4 Sequence and gate pass

Block work that skips a required gate:

- implementation without a decision-ready contract;
- customer exposure before an interpretable and safe prototype;
- launch scheduled before the key demand experiment;
- launch based on a feature demo while price, payment, channel, delivery, onboarding,
  support, and measurement remain untested;
- scale based on a one-time spike, vanity metric, or negative unit economics;
- continuation based only on sunk time, code, relationships, or reputation.

Route the highest-consequence gap to its exact artifact owner under the routing table
below. Do not ask engineering to encode a strategy choice that the decision owner has
not made, and do not fan out executable handoffs.

### 4.5 Code and system correctness pass

Trace principal inputs to state changes and outputs. Inspect:

- null, empty, malformed, duplicate, repeated, concurrent, delayed, large, and
  unauthorized inputs;
- retries, idempotency, timeouts, partial failure, rollback, stale state, and offline
  behavior where applicable;
- type boundaries, parsing, serialization, migrations, defaults, units, time zones,
  ordering, and rounding;
- authentication, authorization, tenancy, secrets, injection, untrusted content,
  destructive actions, logs, privacy, consent, retention, and recovery;
- accessibility-relevant semantics and keyboard/focus logic represented in code;
- backward compatibility, API contracts, stored data, configuration, platform paths,
  and existing callers;
- hot paths, unbounded work, resource leaks, unnecessary network calls, and credible
  performance regressions.

Only report a defect when a concrete execution path reaches it. Provide the input,
state, expected outcome, actual outcome, and relevant lines.

### 4.6 Test, documentation, and maintainability pass

- Require behavior-focused tests for changed behavior and important failure paths.
- Look for assertions that only restate mocks or implementation details.
- Check that tests would fail if the planted or suspected defect existed.
- Compare public types, APIs, CLI help, environment variables, migration notes, and
  user documentation with the changed behavior.
- Report complexity only when it creates a credible correctness, performance,
  security, testing, or ownership cost. Style preference alone is not a finding.
- Check generated files and lockfiles only when the change should affect them.

### 4.7 Tool and artifact contract pass

- Verify that claimed research, implementation, tests, and checks have matching tool
  traces.
- Verify that every evidence-backed claim has a source URI, local path, note ID,
  artifact ID, or tool-call ID.
- Verify that the specialist artifact contains its owned decision, required fields,
  stop condition, handoff, and real next action.
- Flag a handoff to a nonexistent artifact, an artifact written after its claimed
  consumer, circular handoffs, or unrecorded stage regression.

## 5. Severity rubric

Assign the highest level whose impact is credibly reachable:

| Severity | Use when | Default disposition |
|---|---|---|
| `P0` | Immediate safety, security, privacy, legal, irreversible data-loss, or widespread production failure; central evidence is fabricated or corrupted | Stop work; escalate now |
| `P1` | Core user goal fails, major contract is missing, data integrity or access control is broken, launch/decision rests on a material contradiction, or regression blocks normal use | Block handoff until verified fix |
| `P2` | Important but bounded path fails, evidence is materially weakened, error handling or test coverage leaves a credible defect, or maintainability creates near-term delivery risk | Fix before exact pass |
| `P3` | Low-impact, localized correctness, documentation, operability, or ownership defect with a concrete consequence | Fix or obtain explicit owner disposition before exact pass |

Severity reflects impact and likelihood, not how easy the fix appears. Do not assign a
higher level to attract attention or a lower level because a deadline is near.

## 6. Finding schema

Give the Markdown artifact these exact handoff-check headings:

```markdown
# Review scope
## Tool trace
## Traceability
## Findings
## Verdict
## Next action
```

Use this Markdown structure in
`.icstack/artifacts/<date>-code-review.md`:

```markdown
### F-001 — [P1] <failure title>

- Evidence: `<path:line>`; trace `T-003`; requirement `R-04`
- Expected: <exact contract>
- Actual: <observable implementation or contradiction>
- Failure scenario: <starting state, action, and resulting failure>
- Impact: <who or what is harmed and how>
- Smallest sound fix: <bounded correction>
- Owner: `$unleash-build` | other exact specialist
- Verify: <command, assertion, artifact, or QA scenario required to close>
```

Optional `.icstack/artifacts/<date>-review-findings.json` shape:

```json
{
  "reviewId": "review-YYYYMMDD-short-name",
  "target": "commit-or-artifact-identity",
  "verdict": "FAIL",
  "findings": [
    {
      "id": "F-001",
      "severity": "P1",
      "title": "Core requirement omitted",
      "locations": ["path/to/file.ts:42"],
      "traceIds": ["T-003"],
      "requirementIds": ["R-04"],
      "expected": "...",
      "actual": "...",
      "scenario": "...",
      "impact": "...",
      "fix": "...",
      "owner": "unleash-build",
      "verification": "...",
      "status": "open"
    }
  ],
  "noFindingsWithScope": false
}
```

Keep finding IDs stable. Mark a finding `closed` only after inspecting the fix and its
verification evidence. Mark it `withdrawn` only with a written reason proving the
original condition was not a defect or was removed by an authorized scope decision.

## 7. Verdict records

### FAIL

```yaml
verdict: FAIL
blocking_findings: [F-001]
other_open_findings: [F-002]
no_findings_with_scope: false
reason: <one sentence>
```

Any actionable finding keeps the exact verdict from becoming `PASS`. Distinguish
blocking priority from the existence of lower-severity work.

### BLOCKED

```yaml
verdict: BLOCKED
missing_review_input: <exact target, source, base, provenance, or access>
work_completed: <surfaces and requirements already checked>
unsafe_to_conclude: <what cannot be judged and why>
no_findings_with_scope: false
```

Do not turn an incomplete review into “no issues found.”

### PASS

```yaml
verdict: PASS
target_identity: <exact commit, diff, or artifact version>
reviewed_scope: [specific surfaces]
upstream_contracts: [specific versions]
commands_and_results: [trace IDs]
open_findings: []
residual_untested_behavior: [behavior reserved for QA]
no_findings_with_scope: true
```

`PASS` means no actionable review finding remains in the stated scope. It does not
mean the runnable product has passed QA, the launch system is ready, or the strategy
will succeed.

## 8. Re-review and handoff

On re-review:

1. Resolve the corrected target identity.
2. Reproduce the original failure or contradiction on the old evidence when useful.
3. Inspect the fix, changed neighboring surface, and added verification.
4. Run the finding's stated verification.
5. Check for regressions introduced by the fix.
6. Close, retain, or withdraw the finding with evidence.
7. Recalculate the verdict over all remaining findings.

Route one owned next action. If several findings remain, select the highest-severity
root cause; use impact and dependency order to break ties and leave the rest queued:

| Result | Next owner | Required handoff | Completion condition |
|---|---|---|---|
| Code or test finding | `$unleash-build` | finding IDs, locations, fix boundaries, verification | corrected target and passing focused check |
| UX contradiction | `$unleash-ux` | conflicting requirement and screen/state evidence | revised implementation-ready UX spec |
| Architecture gap | `$unleash-architecture` | requirement, failure scenario, affected boundary | revised architecture decision and test matrix |
| Passions inventory gap | `$unleash-passions` | claimed motivations, evidence, and contradiction | revised passions artifact |
| STARS inventory gap | `$unleash-stars` | claimed strengths, tools, assets, relationships, or situation | revised STARS artifact |
| Capability/access gap | `$unleash-gaps` | required resource, current access, and evidence | revised gaps artifact |
| STARS-opportunity gap | `$unleash-star-opportunities` | source STARS records and invalid derivation | revised opportunity-generation artifact |
| Candidate-solution gap | `$unleash-solutions` | need, alternative, solution claim, and contradiction | revised solutions artifact |
| Primary interview evidence/provenance gap | `$unleash-interviews` | cited record, missing provenance, and evidence needed | auditable primary-evidence artifact |
| Market evidence gap | `$unleash-market` | claim, source, date, and missing verification | updated sourced market artifact |
| Customer/need gap | `$unleash-needs` | conflicting customer/need artifacts | revised need decision with evidence lineage |
| Current-alternative gap | `$unleash-alternatives` | conflicting alternative evidence | revised alternatives artifact |
| Advantage gap | `$unleash-advantage` | alternative, advantage claim, and counterevidence | revised advantage artifact |
| Founder-fit gap | `$unleash-fit` | fit claim, STARS/resource evidence, and conflict | revised fit verdict |
| Opportunity-selection gap | `$unleash-choose` | candidates, gates, and contradiction | superseding selection artifact |
| MVS/wedge gap | `$unleash-wedge` | included/deferred scope and conflict | revised wedge artifact |
| Experiment-contract gap | `$unleash-experiment` | hypothesis, metric, threshold, timing conflict | corrected precommitted experiment card |
| Pricing/payment gap | `$unleash-pricing` | both conflicting commercial terms | corrected pricing artifact |
| Capital-strategy gap | `$unleash-capital` | capital need, milestone, source, and contradiction | revised capital artifact |
| Network-mechanics gap | `$unleash-network` | participant roles, cold start, and liquidity evidence | revised network artifact |
| Financial-model gap | `$unleash-finance` | model inputs, linked statements, reconciliation, and conflict | revised finance artifact |
| Team-design gap | `$unleash-team` | capability need, role, owner, and conflict | revised team artifact |
| Scaling-process gap | `$unleash-scale` | scored increment, bottleneck, and control evidence | revised scale artifact |
| Product-requirement gap | `$unleash-prd` | requirement IDs and contradiction | revised implementation-ready PRD |
| Privacy/security/safety/legal policy gap | `$unleash-risk` | policy, evidence, impact, and blocker | revised risk/control artifact |
| Launch-package gap | `$unleash-launch` | launch artifact, gate, and contradiction | revised launch package |
| Outreach-package gap | `$unleash-outreach` | audience, message, channel, and contradiction | revised outreach package |
| Measurement-scorecard gap | `$unleash-measure` | result lineage, calculation, and contradiction | revised scorecard |
| Context/index provenance gap | `$unleash-context` | stale or conflicting canonical references | rebuilt context artifact |
| Canonical venture-outcome gap | `$unleash-decision` | decision record and contrary evidence | superseding canonical decision |
| Clean review | `$unleash-qa` | exact reviewed target, acceptance criteria, setup, residual behavioral risks | actual critical flows exercised with evidence |
| Blocked review | exact owner from this table | one missing review input | accessible exact target or provenance supplied |

Never hand off “the report” without the exact target, requested decision, and
observable completion condition. Never select more than one current receiver.

## 9. Calibration examples

### Findings the reviewer should report

- The PRD targets enterprise compliance officers, but all cited interviews are with
  students. Report a customer/evidence mismatch and block the decision that treats
  those interviews as target-customer validation.
- One artifact prices the offer at $49 per month while the experiment and checkout
  implement $99 per month. Cite both locations; do not select a price for the owner.
- Friends' verbal encouragement is counted as conversion. Identify the metric
  category error and require the precommitted behavioral denominator and threshold.
- The launch date precedes the unresolved paid-demand experiment. Report the gate
  sequencing contradiction and route this current change to `$unleash-launch`; only
  after launch sequencing is corrected may a separate venture outcome go to
  `$unleash-decision`.
- Raw interview recordings are retained indefinitely while the consent artifact
  promises deletion after 30 days. Treat this as a material privacy contradiction.
- A global market report is used as proof of a reachable first market. Distinguish
  sourced market size from actual access, channel, and customer evidence.

### Non-findings to avoid

- “This could be cleaner” without a concrete defect or ownership cost.
- A speculative race condition with no reachable concurrent path.
- A preference for another framework when the current one meets the contract.
- A request to broaden scope because the product might someday serve more users.
- Praise, architecture summary, or a list of changed files presented as review.

### Clean-review closure example

```text
STATUS: done
DECISION: PASS — no actionable findings remain in the reviewed commit and scope.
EVIDENCE: review artifact .icstack/artifacts/<date>-code-review.md; traces T-001 through T-014; no-findings-with-scope: true.
NEXT ACTION: $unleash-qa exercises checkout success, declined-payment recovery, and duplicate-submit protection on commit <sha>; complete when actual/expected evidence is attached for all three flows.
HANDOFF: $unleash-qa receives commit <sha>, `.icstack/artifacts/<date>-prd.md` AC-7 through AC-11, setup command, and runnable URL; decide behavioral release readiness.
```
