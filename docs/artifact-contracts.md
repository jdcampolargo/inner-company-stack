# Artifact and record contracts

Inner Company Stack uses two complementary forms of durable state:

- typed JSON or JSONL records for facts, assumptions, experiments, decisions, and
  handoff checks;
- Markdown artifacts for reasoning, work products, contradictions, recommendations,
  and downstream handoffs.

Neither replaces the other. A polished artifact without evidence IDs is weak. A
ledger full of atomic facts without a decision artifact is difficult to act on.

## Flat state contract

All venture state lives under the nearest project root:

```text
.icstack/
  project.json
  evidence.jsonl
  assumptions.jsonl
  experiments.jsonl
  decisions.jsonl
  handoffs.jsonl
  artifacts/*.md
```

`icstack project-root` prints that project root. The CLI walks upward from the
working directory, so commands run in nested source directories use the same state.

Do not hand-edit state while another CLI process is writing it. If manual repair is
unavoidable, back up the entire `.icstack` directory, preserve one JSON object per
JSONL line, and run `icstack validate` afterward.

## Project record

`project.json` contains:

```json
{
  "schema_version": 1,
  "project_id": "venture_0123456789ab",
  "name": "Dispatch Exception Service",
  "created_at": "2026-07-21T12:00:00.000Z",
  "updated_at": "2026-07-21T12:00:00.000Z",
  "current_stage": "orientation",
  "thesis": null,
  "target_customer": null
}
```

`project set` changes only thesis and target customer. `stage set` changes the
operational stage. `init --force` moves the complete prior `.icstack` directory,
including artifacts, to a timestamped `.icstack-backups/` entry before creating a
new identity and empty ledgers. The operation is recoverable, but use it only when a
new venture state is intentional.

## Evidence records

Create evidence with:

```bash
icstack evidence add \
  --kind observation \
  --claim "Three of four dispatchers retyped the same exception" \
  --source "field-notes/2026-07-21.md#sessions-1-4" \
  --captured-at "2026-07-21T17:30:00Z" \
  --strength strong \
  --tags dispatcher,duplicate-entry
```

Required fields are `kind`, `claim`, and `source`. Strength defaults to `moderate`;
capture time defaults to the current time; tags default to an empty list.

Implemented kinds are:

```text
observation
customer-statement
customer-behavior
transaction
market-source
competitor-source
experiment-result
product-telemetry
repository-fact
artifact
```

Contract:

- One record contains one atomic claim.
- `source` is a locator, not a vague label such as "research". Use a file anchor,
  message ID, URL, query, transaction, test run, commit, or other inspectable path.
- `strength` is a stated judgment, not proof calculated by the CLI.
- Evidence is not an assumption. The CLI has no `assumption` evidence kind.
- The current CLI has no evidence update or delete command. Add a new correcting
  record and explain the relationship in the relevant artifact.
- `artifact` evidence proves that a durable file or result exists; it does not by
  itself prove the artifact's conclusion.

## Assumption records

Create an assumption when work depends on an unverified belief:

```bash
icstack assumption add \
  --statement "Dispatch managers can authorize a 100 dollar pilot" \
  --risk high \
  --test "Ask five qualified managers to sign and prepay"
```

Risk is `low`, `medium`, or `high`. New assumptions start `untested`. Status values
are `untested`, `testing`, `validated`, and `invalidated`.

```bash
icstack assumption update as_REPLACE_ME \
  --status testing

icstack assumption update as_REPLACE_ME \
  --status validated \
  --evidence ev_REPLACE_ME
```

Contract:

- `validated` and `invalidated` both require at least one known evidence ID.
- Omitting `--evidence` preserves the assumption's current evidence links. Supplying
  `--evidence` replaces the complete list, so include every link that should remain.
- `testing` and `untested` may have no evidence.
- Validation means supported by the linked evidence in this version of the store. It
  is not timeless truth.

## Experiment records

Precommit the decision rule before execution:

```bash
icstack experiment add \
  --name "Paid concierge pilot" \
  --hypothesis "At least two of five qualified teams prepay" \
  --metric "Prepaid pilots" \
  --threshold ">=2 of 5" \
  --deadline "2026-08-15"
```

New experiments start `planned`. Start, complete, or cancel them with:

```bash
icstack experiment start xp_REPLACE_ME

icstack experiment complete xp_REPLACE_ME \
  --result "Two of five qualified teams prepaid" \
  --evidence ev_REPLACE_ME

icstack experiment cancel xp_REPLACE_ME \
  --result "Recruitment channel was unavailable"
```

Contract:

- Name, hypothesis, metric, and threshold are required at creation.
- Status is `planned`, `running`, `completed`, or `cancelled`.
- Allowed transitions are `planned -> running`, `planned -> cancelled`,
  `running -> completed`, and `running -> cancelled`. Completed and cancelled
  experiments are terminal; create a new experiment for a new protocol or rerun.
- Completion requires nonempty result text and at least one known evidence ID.
- Cancellation requires a nonempty reason in `--result`; linked evidence is optional.
- The CLI stores metric and threshold as strings. The experiment artifact must make
  population, denominator, instrument, validity threats, and branches precise.
- Do not change a threshold after seeing results. The store does not technically
  freeze these strings because it exposes no edit command; preserve the original
  experiment record and create a new experiment for a redesigned test.

Within the skill workflow, `$unleash-experiment` owns protocol design,
precommitment, and creation of the planned record. Before exposure it may cancel its
own still-planned record only when the protocol is unsafe, unlawful, infeasible, or
superseded, with a durable nonempty reason. The authorized executor may mark that
existing record running only when real exposure begins. `$unleash-measure` scores raw
results against the frozen rule and alone persists completed or cancelled state after
a run has started. A human CLI operator may run the same commands directly, but must
preserve that sequence and the underlying evidence.

## Decision records

Record one calibrated venture outcome:

```bash
icstack decision add \
  --outcome narrow \
  --rationale "Prepayment occurred only in teams with overnight operations" \
  --evidence ev_REPLACE_ME \
  --assumptions as_REPLACE_ME \
  --next "Recruit five overnight dispatch teams by 2026-08-22"
```

Outcomes are:

```text
continue
narrow
redesign
run-another-experiment
pivot
stop
```

Contract:

- A decision requires at least one known evidence ID.
- Optional assumption IDs must also exist.
- Rationale and next action must be nonempty.
- The next action should name one owner and observable completion condition, even
  though the CLI currently validates only nonempty text.
- Decisions append. There is no edit, reverse, or delete command in 0.1.0. Record a
  later decision and explain what changed.

## Markdown artifact contract

Create an artifact from the template owned by a specialist:

```bash
icstack artifact create needs --title "Overnight dispatch exception needs"
icstack artifact create unleash-experiment --title "Paid pilot protocol"
icstack artifact list
```

The command accepts a registered specialist ID, the ID without the `unleash-`
prefix, or the registered template basename when those values resolve to a contract.
It rejects unknown types.

The registered template is the portable minimum scaffold for that specialist. Several
advanced playbooks define a richer named artifact, auxiliary machine-readable files,
and stricter acceptance headings. In those workflows, the richer playbook artifact is
the handoff artifact: a newly scaffolded generic template is not complete until the
specialist adds the playbook-required content. `artifact create` and `artifact list`
never imply review or acceptance.

Every current template starts with this frontmatter shape:

```yaml
---
schema_version: 1
artifact_id: art_0123456789ab
project_id: venture_0123456789ab
owner: unleash-needs
created_at: 2026-07-21T12:00:00.000Z
status: draft
---
```

`status: draft` is descriptive frontmatter. The CLI currently has no artifact
acceptance, revision, archive, or supersession command.

Every registry-scaffolded portable artifact retains these seven sections:

1. `## Decision` - the exact decision this specialist owns.
2. `## Evidence` - evidence IDs, source locators, inspected surfaces, and observed or
   measured facts.
3. `## Contradictions and unknowns` - counterevidence, conflicts, uncertainty,
   missing access, and validity threats.
4. `## Work product` - the specialist's concrete analysis, specification,
   implementation report, or measured result.
5. `## Recommendation` - a calibrated owned conclusion, including failure or blocked
   states when warranted.
6. `## Next action` - one action, one owner, and an observable completion condition.
7. `## Handoff` - one allowed receiver, exact input artifact, open assumptions,
   requested decision, and completion condition.

Do not remove a heading when the answer is "none." State why none exists. Do not fill
an empty section with motivational language merely to satisfy the structure.

Some advanced playbooks use a richer primary artifact with more specific headings
and machine-readable companion files. That is a permitted representation of the same
contract only when the owning `SKILL.md`:

- names the exact artifact and every acceptance heading;
- preserves the semantic equivalents of decision, evidence, contradictions, work
  product, recommendation, next action, and one handoff;
- invokes `icstack handoff check --headings` with those exact headings;
- keeps the registered seven-heading template available as the portable scaffold;
- states that structural acceptance is not substantive approval.

An override is per artifact, not permission to omit a contract field or weaken an
authority boundary. A receiving specialist rejects a richer artifact when any of the
seven semantic fields is absent, regardless of a passing structural check.

## Specialist-to-artifact registry

[`references/specialists.json`](../references/specialists.json) is authoritative for
the current mapping and allowed handoffs.

| Skill | Template | Owned output |
|---|---|---|
| `unleash` | `unleash-run.md` | Bottleneck, route, gate, and current next action |
| `unleash-passions` | `passions.md` | Behavioral passion and perseverance investigation |
| `unleash-needs` | `needs.md` | Solution-independent need tree and portfolio |
| `unleash-solutions` | `solutions.md` | Distinct solution mechanisms |
| `unleash-stars` | `stars.md` | Evidence-backed STARS inventory |
| `unleash-star-opportunities` | `star-opportunities.md` | STARS-originated need candidates |
| `unleash-market` | `market.md` | Current source-audited market brief |
| `unleash-interviews` | `customer-evidence.md` | Firsthand behavior and interview synthesis |
| `unleash-alternatives` | `alternatives.md` | Status quo and competitor map |
| `unleash-advantage` | `advantage.md` | Customer-valued advantage hypothesis |
| `unleash-network` | `network.md` | Network topology, cold-start cell, and liquidity test |
| `unleash-fit` | `fit.md` | Founder-opportunity fit comparison |
| `unleash-gaps` | `resource-gaps.md` | Resource-gap treatment plan |
| `unleash-team` | `team.md` | Team, role, or partner configuration |
| `unleash-choose` | `opportunity-decision.md` | Opportunity scorecard and selection |
| `unleash-wedge` | `wedge.md` | Narrow customer and complete value loop |
| `unleash-experiment` | `experiment.md` | Precommitted experiment protocol |
| `unleash-pricing` | `pricing.md` | Price test and unit-economics configuration |
| `unleash-finance` | `finance.md` | Reconciled statements, cash, unit economics, and variance model |
| `unleash-prd` | `prd.md` | Evidence-traceable product requirements |
| `unleash-ux` | `ux-spec.md` | Implementable flows, states, content, and accessibility |
| `unleash-architecture` | `architecture.md` | Technical design and failure boundaries |
| `unleash-build` | `build-report.md` | Implementation, changed files, tests, and results |
| `unleash-review` | `review.md` | Actionable failures and missing work |
| `unleash-qa` | `qa-report.md` | Actual-behavior QA evidence and verdict |
| `unleash-launch` | `launch.md` | Bounded launch plan and readiness result |
| `unleash-outreach` | `outreach.md` | Qualified outreach, authorization, and send-state evidence |
| `unleash-measure` | `measurement.md` | Reproducible metric and threshold comparison |
| `unleash-decision` | `venture-decision.md` | One of the six venture outcomes |
| `unleash-scale` | `scale.md` | One bounded scale increment or no-scale decision |
| `unleash-capital` | `capital.md` | Runway and capital path to the next evidence milestone |
| `unleash-risk` | `risk-review.md` | Risk that changes the plan and its treatment |
| `unleash-context` | `context-check.md` | State, provenance, lineage, and recovery audit |

## Handoff check contract

Example:

```bash
icstack handoff check \
  --from unleash-needs \
  --to unleash-interviews \
  --artifact .icstack/artifacts/REPLACE_WITH_CREATED_FILE.md
```

The CLI validates:

- sender and receiver exist in the registry;
- the sender's `handoff_targets` includes the receiver;
- the resolved artifact stays inside the project's `.icstack/artifacts` directory;
- the file exists;
- all sender-required headings exist, unless `--headings` supplies a comma-separated
  override.

The appended handoff record includes `from`, `to`, a project-relative artifact path,
`accepted`, `missing`, and `checked_at`. Exit 0 means the structural check passed.
Exit 2 means one or more required headings or the artifact file were missing.

Schema-version 1 validators also recognize a legacy absolute path by recovering its
suffix below `.icstack/artifacts/` and resolving that suffix against the current
project root. New writes are always relative so moving, renaming, or cloning a project
does not invalidate its handoff history.

The check does not validate section content, evidence quality, receiver acceptance,
or the truth of the work. A receiving specialist must reject a structurally complete
artifact when it lacks substantive inputs.

## Minimum substantive handoff

Before calling `handoff check`, make sure the artifact itself contains:

1. Stable project and artifact IDs.
2. The sender's owned decision and actual result.
3. Exact evidence IDs and artifact paths.
4. Strongest supporting and contradictory evidence.
5. Open assumptions and the riskiest unknown.
6. One allowed receiver and the exact decision requested.
7. The receiver's expected output and completion condition.
8. The sender's stop condition and any authority or access limit.

If upstream work is weak, send it back to its owner. Do not silently invent evidence
or let a downstream specialist absorb another role's decision authority.

## Validation boundaries

Run:

```bash
icstack validate
```

The current validator checks required files, JSON parsing, schema version, IDs,
enums, nonempty fields, timestamps, unique string arrays, duplicate record IDs,
cross-record evidence references, decision assumption references, handoff artifact
containment and existence, and evidence/result requirements for selected statuses.
It does not execute a general JSON Schema engine, evaluate source authority, inspect
artifact prose, or detect all privacy problems. A valid result means the implemented
structural checks passed. It is not a certificate that the venture or product is
correct.
