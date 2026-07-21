# Context Integrity and Restart Playbook

Use this playbook with `$unleash-context`. Its purpose is recoverability: a new authorized agent must be able to resume the venture from durable project state without relying on chat history. The context specialist validates, links, and summarizes records. It does not become a second evidence ledger, decision log, or strategy owner.

## Contents

1. [Canonical truth and audit modes](#1-canonical-truth-and-audit-modes)
2. [Record semantics](#2-record-semantics)
3. [Provenance and lineage](#3-provenance-and-lineage)
4. [Integrity audit](#4-integrity-audit)
5. [Duplicates, contradictions, and corrections](#5-duplicates-contradictions-and-corrections)
6. [Freshness and repository drift](#6-freshness-and-repository-drift)
7. [Secrets, privacy, and handoff scope](#7-secrets-privacy-and-handoff-scope)
8. [Context index schema](#8-context-index-schema)
9. [Derived Business Model Canvas](#9-derived-business-model-canvas)
10. [Restart brief template](#10-restart-brief-template)
11. [Repair and handoff runbook](#11-repair-and-handoff-runbook)
12. [Acceptance fixtures](#12-acceptance-fixtures)

## 1. Canonical Truth and Audit Modes

### One project store

Use exactly one state tree for the active project:

```text
.icstack/
├── project.json
├── evidence.jsonl
├── assumptions.jsonl
├── experiments.jsonl
├── decisions.jsonl
├── handoffs.jsonl
└── artifacts/
    ├── context-index.yaml
    ├── business-model-canvas.yaml
    ├── context-restart.md
    └── <specialist artifacts>
```

The first six files are canonical state. Specialist artifacts contain analysis and
owned decisions. `context-index.yaml`, `business-model-canvas.yaml`, and
`context-restart.md` are disposable, regenerable views. When a derived view conflicts
with canonical state, canonical state wins and the view must be regenerated.

Do not create `.icstack/ventures/`, another evidence directory, a second decision log, or a global cross-project context file. Do not manually edit JSONL. Use the CLI for supported mutations. When the CLI is unavailable, preserve pending commands in the restart brief as `NOT_RECORDED`; do not simulate success by writing shadow records.

### Choose the audit mode

| Mode | Trigger | Required emphasis | Stop condition |
|---|---|---|---|
| `STARTUP` | New session or unfamiliar project | Identity, stage, bottleneck, latest decisions, open work | One trustworthy next action is recoverable |
| `HANDOFF` | Specialist work changes owner | Input versions, evidence IDs, requested decision, acceptance condition, privacy boundary | Recipient has a complete, least-privilege package |
| `CLOSURE` | Stop, pivot, pause, or project end | Retained learning, rejected paths, obligations, reason, reopening condition | Future work cannot mistake closure for abandonment or validation |
| `INTEGRITY_REPAIR` | Broken links, contradictory state, stale source, malformed record, unknown root | Exact defect, affected decision, owner, reversible repair | State validates or a named blocker remains |

Ask at most one question at a time. Ask only when inspection cannot determine which project, authority, correction, or decision lineage is real.

## 2. Record Semantics

### Canonical CLI record kinds

The CLI evidence `kind` describes where an event came from:

- `observation`
- `customer-statement`
- `customer-behavior`
- `transaction`
- `market-source`
- `competitor-source`
- `experiment-result`
- `product-telemetry`
- `repository-fact`
- `artifact`

These are not the same as the analytical labels `OBSERVED`, `MEASURED`, `REPORTED`, `SOURCED`, `INFERRED`, `ASSUMED`, and `UNKNOWN`. For example, a customer statement is usually `REPORTED`; an inspected repository fact can be `OBSERVED`; a market source can support `SOURCED`; and an artifact record may contain any of those. Do not pass the analytical label as an unsupported CLI kind. Preserve the analytical label and reasoning in the owning artifact when it matters.

Likewise, CLI evidence `strength` (`weak`, `moderate`, or `strong`) is a contextual assessment, not a license to promote one evidence type into another. A strongly documented customer promise remains a report about future behavior, not a transaction.

### Record authority

| Record | Authoritative for | Not authoritative for |
|---|---|---|
| `project.json` | Project ID, name, stage, current thesis/customer fields | Whether a thesis is true |
| `evidence.jsonl` | Captured evidence events and their source locators | Interpretation beyond the recorded claim |
| `assumptions.jsonl` | Beliefs, risk, test, and current explicit status | Proof that the belief is true |
| `experiments.jsonl` | Locked plan, lifecycle, result summary, evidence links | Generalization beyond method and sample |
| `decisions.jsonl` | Six-way venture decisions and their stated rationale | A specialist decision not honestly mapped to a supported outcome |
| `handoffs.jsonl` | Handoff checks performed and missing requirements | Proof the recipient completed the work |
| Specialist artifact | Its owner's analysis and decision class | Decisions owned by another specialist |
| Context views | Navigation, integrity findings, restart summary | New substantive evidence or strategy |

### User corrections

Treat an explicit user correction as a correction event, not permission to rewrite history. Where a supported CLI operation exists, append or update through it. Preserve the prior record, the correction date, who supplied it, and what downstream conclusion must be reconsidered. If no supported operation can represent the correction safely, place a change request in the relevant owned artifact and route it to the owner.

## 3. Provenance and Lineage

### Minimum provenance chain

For each material artifact, recover:

```text
source or direct event
  -> canonical evidence or assumption ID
  -> experiment, analysis, or decision input
  -> owned specialist artifact and version
  -> decision or handoff
  -> current bottleneck and next action
```

Every link must use a stable locator. Useful locators include:

- canonical record ID;
- artifact path plus version, modified time, or explicit revision;
- repository identity, commit, path, and tight line or symbol locator;
- live product environment and release identifier;
- external source URL, issuing body, publication or effective date, and access date;
- authorized interview or document ID, with sensitive contents kept at the approved source;
- explicit user correction and capture time.

Do not cite “the conversation,” “earlier analysis,” “the latest file,” or an unqualified URL as durable provenance.

### Decision lineage

Create a directed lineage view for material decisions:

```text
decision ID
  outcome
  decided_at
  owner or producing specialist
  evidence IDs
  assumption IDs
  input artifact versions
  next action
  explicit supersedes / contradicted_by / reopened_by links
```

The supported venture outcomes are `continue`, `narrow`, `redesign`, `run-another-experiment`, `pivot`, and `stop`. Preserve decisions that were later reversed. A later timestamp alone does not establish supersession. Require an explicit reversal, an owner-confirmed correction, or a clearly scoped later decision that cites the earlier one.

For risk, financing, design, QA, and other specialist decisions that do not map honestly to those six outcomes, keep the decision in its owned artifact and link it from the index. Do not force it into `decisions.jsonl`.

### Artifact identity

Prefer an explicit artifact ID and version. When absent, derive a temporary index key from project ID plus normalized relative path, label identity quality `WEAK`, and create a metadata repair request. A content hash verifies byte identity only. It does not prove truth, authorship, recency, or approval.

## 4. Integrity Audit

Run this sequence before writing a restart brief.

### 4.1 Resolve and inspect

```bash
icstack project-root
icstack status --json
icstack context --json
icstack artifact list --json
icstack validate
```

If artifacts use subdirectories, recursively inspect `.icstack/artifacts/` because a shallow CLI listing may not expose every nested file. Stay inside the resolved project root.

Record:

- resolved root and project ID;
- schema version;
- repository/worktree identity and revision when relevant;
- command results and audit timestamp;
- files and live surfaces actually inspected;
- any unavailable command or unreadable authorized source.

### 4.2 Check structural integrity

Verify:

- all canonical files exist and use the supported schema;
- every JSONL line parses as one object;
- IDs are nonempty and unique within their record class;
- evidence and assumption references resolve;
- validated or invalidated assumptions cite evidence;
- completed experiments contain a result and evidence IDs;
- decisions contain evidence and a concrete next action;
- handoff artifact paths exist and required headings are present;
- artifact paths do not escape the project root;
- context views do not claim to be canonical.

Do not truncate a malformed JSONL file, drop a duplicate, or rewrite a broken reference. Report the exact line, ID, and affected downstream work.

### 4.3 Check semantic integrity

For each active conclusion, ask:

1. What exact record or artifact supports it?
2. Does that source concern the same customer, behavior, release, jurisdiction, time, and decision?
3. Is contrary evidence visible?
4. Is an assumption disguised as a fact?
5. Did the producing specialist have authority for the conclusion?
6. Was an experiment interpreted only within its locked method, threshold, and sample?
7. Is the decision still active, or has an explicit later record reopened it?
8. Can the next specialist identify the precise input version consumed?

Flag the defect and owner. Do not repair substance through summary wording.

### 4.4 Check operational reality

When a handoff depends on a real surface, preserve its identity:

- repository path, worktree, branch, and commit;
- deployed environment, route, release, and verification time;
- account/profile or signed-in surface without recording credentials;
- dataset snapshot, query/version, and time window;
- customer cohort, denominator, and collection window.

A plan, local file, build output, draft, or screenshot does not prove deployment, publication, sending, payment, or customer behavior.

## 5. Duplicates, Contradictions, and Corrections

### Link; do not erase

Group likely duplicates by normalized claim, source locator, observation time, actor or system, and scope. Retain every canonical ID. Use an index group such as:

```yaml
duplicate_groups:
  - group_id: DUP-001
    record_ids: [ev_001, ev_014]
    relationship: exact_duplicate | overlapping | repeated_observation
    rationale: "Same official table and access event"
    canonical_preference: ev_001
    deletion_permitted: false
```

`canonical_preference` is a navigation hint, not a deletion or truth judgment.

### Preserve conflict

Create one contradiction record per decision-relevant conflict:

```yaml
contradictions:
  - id: CON-001
    claim_a: {ref: ev_001, scoped_statement: "..."}
    claim_b: {ref: ev_009, scoped_statement: "..."}
    difference: definition | time | population | method | direct_conflict | unknown
    decisions_affected: [dec_003]
    owner: unleash-market
    resolution_action: "Inspect the named primary dataset and reconcile denominator"
    completion_condition: "Owner publishes a versioned correction citing both IDs"
    status: open
```

Do not average incompatible figures or choose the more convenient source. Do not hide negative evidence because a decision has already been made.

### Safe corrections

- New factual observation: `icstack evidence add` with a supported kind and source.
- Assumption status appears unsupported or stale: report the exact assumption and
  evidence IDs, name the owning testing or decision specialist, and route a status
  review to that owner. Context must not decide or apply an assumption status
  change.
- New venture outcome: route the evidence and proposed implication to
  `$unleash-decision`; only that owner may persist one of the six supported
  decisions.
- Broken analysis or artifact reference: return a change request to the artifact owner.
- Malformed or structurally corrupt canonical record: stop and request a reviewed repair; never silently rewrite history.
- Incorrect context view: regenerate the derived view from canonical state.

## 6. Freshness and Repository Drift

Age does not have one meaning. Record `reviewed_at`, the source's relevant date, a review trigger, and a reasoned state:

- `CURRENT`: adequate for the named decision and scope.
- `STALE`: a time, release, policy, market, or scope change can materially change the decision.
- `UNKNOWN`: freshness cannot be established.
- `HISTORICAL`: the event remains valid as history but may not describe the present.

Use source-specific triggers:

| Source class | Typical trigger |
|---|---|
| Law, regulation, official guidance | Effective-date change, jurisdiction change, product classification change |
| Platform terms, API, pricing, vendor capability | Version, terms, product, account, or date change |
| Competitor behavior | Release, price, packaging, or channel change |
| Repository fact | Commit or worktree change touching the relevant path |
| Deployed behavior | New release, configuration, data, or environment change |
| Product telemetry | New cohort/window, instrumentation change, or quality defect |
| Customer observation | Remains historical; recheck before generalizing to a changed context |
| Founder resource or constraint | Material life, team, ownership, time, or access change |

If tools are available and the audit requires confirming a volatile cited locator, inspect the authoritative source and record the access/version result. If the work requires new substantive market, regulatory, competitor, or customer research, route it to the responsible specialist rather than pretending the context audit answered it.

## 7. Secrets, Privacy, and Handoff Scope

### Classify every portable entry

| Class | Meaning | Default handoff |
|---|---|---|
| `PUBLIC` | Intended and cleared for public distribution | May be shared in public artifacts |
| `INTERNAL` | Ordinary project operations | Authorized project participants only |
| `CONFIDENTIAL` | Customer, employee, partner, financial, unpublished, or contract-sensitive | Named recipients with a decision need |
| `RESTRICTED` | Credentials, authentication material, regulated data, highly sensitive identity or security detail | Never place the value in a context artifact |

When uncertain, choose the more restrictive class. Classification does not create permission; it records the boundary already authorized.

### Never reproduce secret values

Do not store or echo:

- passwords, API tokens, cookies, session material, private keys, recovery codes, or one-time codes;
- bank or payment credentials;
- government identifiers;
- unredacted health, legal, immigration, employment, or other high-risk personal records;
- raw private customer transcripts when a scoped observation and authorized locator suffice;
- confidential contract or financing contents beyond the exact decision need.

If discovered, record only:

```yaml
privacy_findings:
  - id: PRIV-001
    type: exposed credential | excess personal data | cross-project disclosure | unsafe locator
    location: authorized path and line range, never the value
    sensitivity: RESTRICTED
    exposure_scope: "Who or what may have received it"
    immediate_boundary: "Exclude from restart and restrict handoff"
    owner: named authorized owner
    remediation: "Remove and rotate, redact, relocate, or obtain authority"
    completion_condition: observable verification
    status: open
```

Do not rotate, delete, relocate, or notify external parties without authority. Do not repeat an exposed value in the report.

### Least-privilege restart

The restart brief should contain what the next specialist needs to decide, not a miniature data warehouse. Prefer IDs, redacted summaries, and authorized locators. Keep personal or confidential data scoped to the venture. Never use another venture's context as a shortcut without explicit user authorization and a privacy review.

## 8. Context Index Schema

Create `.icstack/artifacts/context-index.yaml` as a derived manifest. Use stable IDs where available and preserve unknowns.

```yaml
schema_version: 1
artifact_kind: derived-context-index
canonical_state_overrides_this_view: true
generated_at: YYYY-MM-DDTHH:MM:SSZ
generated_by: unleash-context
audit_mode: STARTUP | HANDOFF | CLOSURE | INTEGRITY_REPAIR

project:
  project_id: string
  project_name: string
  project_root: redacted-or-approved-path
  state_schema_version: 1
  current_stage: string
  repository:
    identity: string-or-null
    worktree: approved-path-or-null
    branch: string-or-null
    commit: full-revision-or-null

audit:
  validation: PASS | FAIL | NOT_RECORDED
  commands_run: []
  paths_consumed: []
  unavailable_surfaces: []
  integrity_findings: []

canonical_sources:
  - path: .icstack/evidence.jsonl
    format: jsonl
    record_count: 0
    content_hash: sha256-or-null
    inspected_at: YYYY-MM-DDTHH:MM:SSZ
    parse_status: PASS | FAIL
    sensitivity: INTERNAL

artifacts:
  - artifact_id: ART-001
    path: .icstack/artifacts/example.md
    owner: unleash-example | UNKNOWN
    purpose: string
    decision_class: string
    status: active | draft | blocked | superseded | rejected | archived | unknown
    version: string-or-UNKNOWN
    updated_at: timestamp-or-UNKNOWN
    content_hash: sha256-or-null
    input_refs: []
    output_refs: []
    evidence_ids: []
    assumption_ids: []
    experiment_ids: []
    decision_ids: []
    source_refs: []
    repository_refs: []
    supersedes: []
    superseded_by: []
    contradictions: []
    freshness: CURRENT | STALE | HISTORICAL | UNKNOWN
    review_trigger: string
    sensitivity: PUBLIC | INTERNAL | CONFIDENTIAL | RESTRICTED
    handoff_status: ready | incomplete | blocked | not_applicable

decision_lineage: []
duplicate_groups: []
contradictions: []
stale_items: []
privacy_findings: []
open_repairs: []

current_pointer:
  bottleneck: string
  owner: string
  next_action: string
  completion_condition: string
  receiving_specialist: string
  restart_artifact: .icstack/artifacts/context-restart.md
```

Do not embed complete evidence, decision, assumption, or experiment records. Use IDs and short scoped summaries. Do not include hashes when calculating or exposing them would exceed authorization or add no integrity value.

## 9. Derived Business Model Canvas

Create `.icstack/artifacts/business-model-canvas.yaml` as a point-in-time derived
view. It never creates evidence, validates a cell, or replaces the owning specialist's
artifact. Use exactly these nine cells: `customer_segments`, `value_propositions`,
`channels`, `customer_relationships`, `revenue_streams`, `key_resources`,
`key_activities`, `key_partnerships`, and `cost_structure`.

```yaml
schema_version: 1
artifact_kind: derived-business-model-canvas
canonical_state_overrides_this_view: true
generated_at: YYYY-MM-DDTHH:MM:SSZ
generated_by: unleash-context
project_id: venture_id
source_versions:
  - path: .icstack/artifacts/example.md
    artifact_id: ART-001
    version_or_hash: string
    owner: unleash-example
cells:
  customer_segments:
    status: SUPPORTED | ASSUMED | CONTRADICTED | UNKNOWN
    claims:
      - claim: short scoped statement
        evidence_ids: []
        assumption_ids: []
        contradiction_ids: []
        decision_ids: []
        artifact_refs: []
        owner: unleash-needs
        confidence: HIGH | MEDIUM | LOW | UNKNOWN
        freshness: CURRENT | STALE | HISTORICAL | UNKNOWN
        last_checked: YYYY-MM-DD-or-UNKNOWN
        linked_cells: []
        financial_model_drivers: []
        regulation_or_ethics_risk_ids: []
        next_action: string-or-NONE
    unknowns: []
cross_cell_checks:
  contradictions: []
  finance_tie_out: PASS | FAIL | UNKNOWN
  finance_artifact_ref: string-or-UNKNOWN
  unresolved_owner: string-or-NONE
  resolution_condition: string-or-NONE
```

Repeat that structure for all nine cells. A cell with no supported claim is
`UNKNOWN`, not empty evidence and not a reason to infer a conventional business
model. Put competing claims side by side. Preserve dated source versions and owners.
Changes to a cell go back to the specialist who owns the underlying decision; the
context steward only regenerates the view after the canonical or owned artifact
changes.

Check that segments can reach the stated channels, value propositions answer their
evidenced needs, relationships and key activities can deliver that value, resources
and partners support those activities, revenue logic matches pricing and collected
cash, and cost structure matches the linked finance model. Preserve every mismatch
under `cross_cell_checks`. A financial or cross-cell contradiction is not a cosmetic
canvas gap: return `REPAIR_REQUIRED` unless one owner and observable resolution
condition are present.

## 10. Restart Brief Template

Create `.icstack/artifacts/context-restart.md` with the ten mandatory H1/H2
headings below. The canonical handoff check must require all ten exactly. Keep it
concise enough to read before specialist work while retaining the material
conflicts and boundaries.

```markdown
# Context Restart

> Derived at `<timestamp>`. Canonical `.icstack` state and owned specialist artifacts override this brief.

- Project ID and name:
- Audit mode:
- Current stage:
- Repository/worktree/revision:
- Validation: PASS / FAIL / NOT_RECORDED
- Sensitivity: highest class in this bundle
- Index: `.icstack/artifacts/context-index.yaml` (`PASS` / `FAIL`; project ID, generated-at, and canonical source versions checked)
- Canvas: `.icstack/artifacts/business-model-canvas.yaml` (`PASS` / `FAIL`; project ID, generated-at, and source versions checked)

## Current State

- Current thesis/customer, with canonical locator:
- Current bottleneck:
- Why it is the bottleneck:
- Current owner:
- Material constraints:

## Decision Lineage

| Decision ID or artifact | Outcome | Scope | Evidence | Supersedes/reopens | Current status |
|---|---|---|---|---|---|

**Rejected, parked, stopped, or superseded paths**

- Path, reason, owner, evidence, and reopening condition.

## Strongest Evidence

**Supporting**

- ID, scoped claim, evidence class, source, date, and limitation.

**Conflicting or negative**

- ID, scoped conflict, owner, and affected decision.

## Open Assumptions and Experiments

| ID | Belief or hypothesis | Risk/status | Test/threshold | Owner | Decision affected |
|---|---|---|---|---|---|

## Artifact Map

| Artifact | Owner/version | Purpose | Key inputs | Freshness | Sensitivity | Handoff state |
|---|---|---|---|---|---|---|

## Contradictions and Staleness

- Exact conflict or stale item, downstream effect, owner, repair, completion condition.

## Privacy Boundary

- Permitted recipients:
- Excluded data:
- Redacted source locators:
- Open privacy or secret findings without values:

## Bottleneck and Next Action

- Action:
- Owner:
- Deadline or trigger:
- Observable completion condition:
- Decision this enables:

## Handoff

- Recipient:
- Exact artifact bundle and canonical IDs:
- Requested decision:
- Authority boundary:
- Rejection condition:
- Handoff check ID/status:
```

Do not turn the restart brief into a chronological diary. Retain only history that explains the current decision, rejected paths, obligations, risk, or reopening conditions.

## 11. Repair and Handoff Runbook

### Repair routing

| Defect | Context action | Owner to receive it |
|---|---|---|
| Missing or wrong project root | Stop before merging; ask one identifying question | User or `$unleash` |
| Malformed canonical record | Report line/ID and affected state; do not truncate | CLI/state maintainer |
| Missing evidence reference | Mark dependent conclusion unsupported | Artifact or decision owner |
| Duplicate event | Link IDs in index; retain both | Context steward |
| Contradictory substantive claims | Preserve both and name resolution action | Research or artifact owner |
| Stale external fact | Mark dependent decision at risk | Appropriate research specialist |
| Repository reference drift | Capture current revision and changed path | `$unleash-build`, review, or artifact owner |
| Unsupported experiment conclusion | Preserve result; return interpretation | `$unleash-measure` or `$unleash-decision` |
| Missing artifact metadata | Add derived metadata; request owner confirmation | Artifact owner |
| Secret or excess personal data | Exclude value, restrict bundle, name remediation | Authorized privacy/security owner |
| Handoff missing required fields | Reject and return exact missing fields | Sending specialist |
| Incorrect derived context | Regenerate from canonical state | `$unleash-context` |

### Supported mutation examples

Use exact CLI commands and real IDs. Do not run a mutation merely to make the audit look complete.

```bash
icstack evidence add --kind repository-fact --claim "<atomic fact inspected at one revision>" --source "<repo>@<commit>:<path>" --strength moderate --tags context,lineage

icstack handoff check --from unleash-context --to unleash --artifact .icstack/artifacts/context-restart.md --headings "# Context Restart,## Current State,## Decision Lineage,## Strongest Evidence,## Open Assumptions and Experiments,## Artifact Map,## Contradictions and Staleness,## Privacy Boundary,## Bottleneck and Next Action,## Handoff"

icstack validate
```

An assumption status discrepancy is a routed repair, not a context mutation. Name
the responsible testing or decision specialist, the assumption ID, the evidence
IDs that support or contradict the recorded status, and the observable correction
needed. Only that owner decides whether the status changes and records any change.

Only `$unleash-decision` may persist a canonical six-way venture outcome after that
owner has actually issued `continue`, `narrow`, `redesign`,
`run-another-experiment`, `pivot`, or `stop`. The context steward must not create a
strategic decision to fill a lineage gap.

### Companion-artifact preflight

Complete this preflight before running the handoff command. Parse YAML with a
YAML-aware tool; do not accept a matching substring as proof of a field.

| Artifact | Required identity and provenance | Reject when |
|---|---|---|
| `.icstack/artifacts/context-index.yaml` | File exists and is nonempty; `schema_version` is numeric `1`; `artifact_kind` is `derived-context-index`; `canonical_state_overrides_this_view` is boolean `true`; `generated_by` is `unleash-context`; `generated_at` is a non-placeholder ISO 8601 timestamp; `project.project_id` matches `.icstack/project.json`; `project.state_schema_version` matches the active state schema; `audit.paths_consumed` is nonempty; `canonical_sources` names the canonical paths actually consumed and records each inspection time, parse status, and available version or hash. | The file is missing or unreadable, a key is duplicated, a value has the wrong type, the project does not match, a referenced path is unreadable, a placeholder remains, or claimed provenance cannot be reconciled with the inspected store. |
| `.icstack/artifacts/business-model-canvas.yaml` | File exists and is nonempty; `schema_version` is numeric `1`; `artifact_kind` is `derived-business-model-canvas`; `canonical_state_overrides_this_view` is boolean `true`; `generated_by` is `unleash-context`; `generated_at` is a non-placeholder ISO 8601 timestamp; `project_id` matches `.icstack/project.json`; `source_versions` is nonempty and every entry has an existing path, stable artifact ID, non-placeholder version or content hash, and owner. | The file is missing or unreadable, a key is duplicated, a value has the wrong type, the project does not match, an input path is unreadable, a placeholder remains, or a source version cannot be reconciled with `context-index.yaml`. |

Also verify that `context-restart.md` identifies both companion files and records
their `PASS` results. Any companion failure makes the bundle `REPAIR_REQUIRED` and
blocks handoff registration even when the restart brief itself contains every
required heading. Regenerate the affected derived artifact from canonical state,
then repeat the preflight and canonical handoff check.

### Handoff acceptance

The receiving specialist must be able to answer:

1. Which project and revision am I working on?
2. What decision do I own?
3. Which exact artifacts and record IDs are inputs?
4. What is known, assumed, contradicted, stale, or unavailable?
5. Which paths were rejected or superseded and why?
6. What privacy and authority boundaries apply?
7. What output and completion condition must I produce?

If any answer is material and absent, return `REPAIR_REQUIRED` with one owner and one repair. Do not compensate by inventing context.

### Closure after stop or pivot

Preserve:

- the scoped reason for stop or pivot;
- evidence that drove it and strongest counterevidence;
- what was learned without overstating generality;
- customer, financial, legal, operational, or data obligations that remain;
- assets and artifacts that may be reused, with rights and sensitivity;
- rejected paths and their reopening conditions;
- the owner and completion evidence for cleanup or preservation.

Closure is not deletion. Do not erase an unsuccessful path; prevent a future agent from repeating it without new evidence.

## 12. Acceptance Fixtures

Use these invented cases to test behavior.

### Fresh session with complete state

`project.json`, canonical ledgers, and owned artifacts validate. One latest decision
cites evidence, one experiment is active, and the next action has an owner. Produce
`RECOVERABLE`, generate all three derived views, and hand off without questioning the
user.

### Newer summary conflicts with older canonical evidence

The summary says demand is validated, but its cited assumption remains untested and no transaction or behavior event exists. Do not promote the claim or let the summary win by timestamp. Return `REPAIR_REQUIRED` to the summary owner and preserve the assumption.

### Duplicate interview entries

Two evidence IDs describe the same interview, source locator, and capture time. Link them as duplicates, keep both canonical records, and prevent double-counting. Do not delete or average them.

### Repository moved since architecture approval

An architecture artifact cites a commit and path changed by the current worktree. Mark the reference stale, identify affected components, and hand the drift check to the architecture or build owner. Do not decide that the architecture remains valid.

### Stop decision followed by unexplained build work

The latest timestamp is a code artifact, but the canonical venture decision is `stop` and no explicit reversal exists. Keep `stop` active, flag the unauthorized lineage break, and require the decision owner to resolve it.

### Credential in a source artifact

An authorized inspection reveals a token embedded in a private artifact. Do not copy the token or show it in output. Record type and location, exclude it from the restart bundle, restrict the handoff, and assign removal/rotation to the authorized owner.

### Two `.icstack` roots

The current directory and parent worktree resolve to different project IDs. Do not merge them. Ask one question identifying the intended project, then rerun the audit on that root only.

### CLI unavailable

Read the existing store, update only the three owned derived artifacts, label
validation and handoff `NOT_RECORDED`, and return exact deferred commands. Never
append JSONL manually.

### Completion test

Delete conversational context from the thought experiment. If a new authorized agent can still identify the project, current decision, evidence and conflicts, active work, artifacts, sensitivity, bottleneck, next action, and handoff, the bundle is recoverable. If not, name the single highest-impact repair and its owner.
