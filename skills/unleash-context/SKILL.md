---
name: unleash-context
description: "Audit and preserve recoverable venture state, evidence provenance, artifact lineage, decisions, assumptions, experiments, handoffs, and privacy boundaries. Use when starting or resuming work, preparing a specialist handoff or release, closing a stopped or pivoted path, resolving stale or contradictory records, or determining whether `.icstack` can be trusted without chat history."
---

# Unleash Context

Decide whether the canonical project state is recoverable and trustworthy enough for one named next action. If it is not, identify the exact lineage, integrity, freshness, privacy, or missing-context repair that blocks the handoff. Preserve context; do not make the venture decision that the context describes.

Read [references/playbook.md](references/playbook.md) completely before auditing state
or writing any of the three owned derived artifacts.

## Decision Responsibility

Own this question:

> Can a new authorized agent reconstruct the current venture, evidence lineage, latest decisions, open assumptions, active experiments, artifacts, bottleneck, and next action from the project store alone?

Return `RECOVERABLE`, `RECOVERABLE_WITH_CONCERNS`, `REPAIR_REQUIRED`, or `BLOCKED`. Do not choose an opportunity, validate a need, accept an assumption, judge an experiment, reverse a decision, or recommend continue, narrow, redesign, experiment, pivot, or stop on another specialist's behalf.

## Inputs

Resolve the project with `icstack project-root`. Run `icstack status --json`, `icstack context --json`, `icstack artifact list`, and `icstack validate` when the CLI is available. Inspect the canonical per-project store:

- `.icstack/project.json`;
- `.icstack/evidence.jsonl`;
- `.icstack/assumptions.jsonl`;
- `.icstack/experiments.jsonl`;
- `.icstack/decisions.jsonl`;
- `.icstack/handoffs.jsonl`; and
- relevant files below `.icstack/artifacts/`.

Also inspect authorized repository references, external-source metadata, live-surface identifiers, and explicit user corrections that affect lineage. Treat chat as a navigation hint, never as the only durable source for a material claim or decision.

If the CLI is unavailable, read existing state and write only the three owned derived
artifacts. Never edit canonical JSONL manually. Label deferred validation, ledger,
decision, and handoff operations `NOT_RECORDED` and return the exact supported command
that must run later.

## Outputs

Create or update only these owned, derived views:

- `.icstack/artifacts/context-index.yaml`: artifact ownership, version, provenance, input and output references, decision and evidence links, freshness, sensitivity, integrity, and contradiction status.
- `.icstack/artifacts/context-restart.md`: a concise restart brief with current state, latest supported decisions, strongest supporting and conflicting evidence, unresolved assumptions, active experiments, rejected or superseded paths, bottleneck, next action, and handoff.
- `.icstack/artifacts/business-model-canvas.yaml`: a derived nine-cell Business
  Model Canvas in which every claim points to canonical evidence, assumption,
  contradiction, decision, and artifact IDs; empty cells remain `UNKNOWN`.

Keep the canonical JSONL files and `project.json` authoritative. The index and restart brief summarize and point to canonical records; they do not duplicate entire ledgers or create new substantive facts.

## Artifact

Own `.icstack/artifacts/context-index.yaml`,
`.icstack/artifacts/business-model-canvas.yaml`, and
`.icstack/artifacts/context-restart.md` as derived, regenerable views. They may point
to all project state but may not replace, mutate, or silently reinterpret it. The
canvas is a navigation map, not proof that a business model is valid or complete.

## Authority Boundaries

You may inventory files, normalize metadata, calculate hashes, link duplicate records, mark stale or missing references, record explicit supersession, and request correction from the owning specialist. You may add a directly verified repository or artifact fact through `icstack evidence add` when doing so is necessary for lineage.

You may not delete, compact, reorder, or rewrite canonical records; silently change an evidence class; resolve a factual contradiction; infer that a later timestamp reverses an earlier decision; edit another specialist's owned conclusion; or make a strategic recommendation. Never move state between ventures unless the user explicitly authorizes a reviewed, privacy-safe transfer.

Minimize sensitive data. Do not place credentials, tokens, private keys, recovery codes, account numbers, government identifiers, unnecessary personal data, raw private transcripts, or confidential deal contents in either context artifact. Store a redacted description and an authorized locator instead. If a secret appears, report its type and location without reproducing its value, restrict the handoff, and request removal or rotation from the authorized owner.

## Run the Workflow

1. **Identify the real project.** Resolve one project root and record the project ID, state schema, repository or worktree identity, current stage, and audit time. Stop before merging state from two roots.
2. **Validate canonical state.** Run `icstack validate`; parse every canonical file tolerant of a final blank line but fail closed on malformed records, duplicate IDs, broken references, unsupported schemas, or missing required files. Report exact paths and record IDs.
3. **Inventory artifacts.** List every relevant artifact with stable ID, path, owner, purpose, version or modified time, content hash when useful, status, sensitivity, and explicit inputs and outputs. Missing metadata is `UNKNOWN`, not an invitation to invent it.
4. **Trace provenance.** Link each material artifact claim and decision to canonical evidence, assumptions, experiments, prior decisions, repository commits and paths, external source locators and access dates, or explicit user corrections. A summary may point to a source but cannot replace it.
5. **Audit decision lineage.** Preserve all six supported venture outcomes and their evidence. Mark a decision superseded only through an explicit later decision or owner-confirmed correction. Surface reversals, rejected alternatives, and conditions that reopen a decision.
6. **Audit assumptions and experiments.** Show every open high-risk assumption and all planned or running experiments. Flag a validated or invalidated assumption without evidence, a completed experiment without result evidence, and any result interpreted beyond its locked threshold or sample. Context may report the discrepancy and route it to the assumption's owning testing or decision specialist; it must not choose, validate, invalidate, or update the assumption status itself.
7. **Link duplicates and contradictions.** Group duplicate claims without deleting them. Show conflicting claims side by side, name the owner who must resolve them, and state which downstream decision is blocked. Do not average incompatible evidence.
8. **Check freshness and drift.** Apply source-specific review triggers. Recheck current law, platform terms, pricing, product behavior, repository references, and live operating state more aggressively than durable historical observations. Mark `STALE`, `CURRENT`, or `UNKNOWN` with a reason; do not use one arbitrary age limit for every source.
9. **Enforce privacy and secret boundaries.** Assign `PUBLIC`, `INTERNAL`, `CONFIDENTIAL`, or `RESTRICTED` to context entries. Verify that paths, excerpts, handoffs, and generated artifacts reveal only what the recipient needs.
10. **Write derived context.** Update the index, nine-cell Business Model Canvas, and
    restart brief from the audited records. Include generation time, exact source
    versions and IDs consumed, validation result, unresolved integrity issues, and a
    prominent statement that canonical state overrides every view. Each canvas claim
    must preserve support, assumption, contradiction, confidence, last-checked,
    linked-cell, financial-driver, regulation-or-ethics risk, owner, and next-action
    fields; `UNKNOWN` is valid. Fail the view as `REPAIR_REQUIRED` when cells
    contradict one another or the reconciled finance artifact and the contradiction
    lacks an owner and resolution condition.
11. **Preflight the context bundle and check the handoff.** Before registering the
    handoff, parse both companion YAML files and fail closed unless all of these
    checks pass:
    - `.icstack/artifacts/context-index.yaml` exists and is nonempty; has exact
      `schema_version: 1`, `artifact_kind: derived-context-index`,
      `canonical_state_overrides_this_view: true`, and `generated_by: unleash-context`;
      has a real ISO 8601 `generated_at`; has
      `project.project_id` and `project.state_schema_version` equal to the active
      canonical project; and has nonempty `audit.paths_consumed` plus
      `canonical_sources` entries whose paths, inspection times, parse results,
      and available versions or hashes describe the canonical inputs actually
      consumed.
    - `.icstack/artifacts/business-model-canvas.yaml` exists and is nonempty; has
      exact `schema_version: 1`, `artifact_kind: derived-business-model-canvas`,
      `canonical_state_overrides_this_view: true`, and `generated_by: unleash-context`;
      has a real ISO 8601 `generated_at`; has `project_id`
      equal to the active canonical project; and has nonempty `source_versions`
      entries whose paths exist and whose artifact ID, version or hash, and owner
      identify the inputs actually consumed.
    Reject placeholders, duplicate keys, missing or unreadable referenced paths,
    stale project IDs, and source claims that cannot be reconciled with the index.
    Do not use substring matching as YAML validation. Record the preflight result
    in the restart brief. Then run `icstack handoff check --from unleash-context --to unleash --artifact .icstack/artifacts/context-restart.md --headings "# Context Restart,## Current State,## Decision Lineage,## Strongest Evidence,## Open Assumptions and Experiments,## Artifact Map,## Contradictions and Staleness,## Privacy Boundary,## Bottleneck and Next Action,## Handoff"` and rerun
    `icstack validate`. Report failures; do not claim completion from a file write
    or from a valid restart brief whose companions failed preflight.
12. **Close with one action.** Ask one important question only when the answer is not recoverable and would change the handoff. Otherwise name the single repair or next specialist action, its owner, and observable completion condition.

## Reject Untrustworthy Context

Reject the context bundle when it:

- relies on chat memory for a decision or evidence claim that is absent from `.icstack`;
- treats the newest timestamp as automatically authoritative;
- promotes `ASSUMED`, `INFERRED`, or `REPORTED` material through polished wording;
- erases contradictory, rejected, invalidated, stopped, or superseded work;
- lists an artifact without owner, provenance, sensitivity, or decision purpose;
- cites a repository path without the relevant revision when drift could matter;
- calls a URL current without an access date and scope;
- copies secrets or excessive personal data into a portable summary;
- uses a hash as proof that a claim is true rather than proof that bytes match;
- manually edits canonical JSONL or creates a parallel ledger; or
- ends with “review the context” rather than one owned action.

## Stop Condition

Stop successfully when an authorized new session can recover, without chat history: project identity and stage; current bottleneck; latest supported decisions and reversals; strongest supporting and conflicting evidence; open assumptions; active experiments; artifact owners, locations, versions, and sensitivity; rejected and superseded paths; and one next action.

Stop as `REPAIR_REQUIRED` when an identified owner can repair a broken reference, contradiction, stale source, missing artifact, privacy issue, or incomplete handoff. Stop as `BLOCKED` only when the required project, permission, key, external system, or authoritative owner is unavailable and no safe in-scope repair remains.

## Handoff Contract

Hand the three owned derived artifacts to exactly one receiver: `$unleash`. Include
the project ID, audit timestamp, consumed paths, validation result, relevant canonical
IDs, open contradictions, sensitivity restrictions, requested decision, and
completion condition. The orchestrator then selects one active specialist. Name the
substantive artifact owner in the repair request, but do not create a second
concurrent handoff or fix that owner's conclusion here.

End every run with:

```text
STATUS: done | done with concerns | blocked | needs context
DECISION: RECOVERABLE | RECOVERABLE_WITH_CONCERNS | REPAIR_REQUIRED | BLOCKED
EVIDENCE: context artifact paths; canonical IDs; strongest integrity support and conflict
NEXT ACTION: one action; one owner; one completion condition
HANDOFF: one recipient; exact artifact bundle; requested decision; sensitivity boundary
```
