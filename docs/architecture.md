# Architecture

This document describes the implementation shipped in Inner Company Stack 0.1.0.
It intentionally does not describe a future database, remote service, or autonomous
agent runtime.

## System boundary

Inner Company Stack has three cooperating layers:

1. The host agent, such as Codex or Claude Code, reads a `SKILL.md`, uses available
   research, browser, repository, design, and execution tools, and produces the work.
2. The `icstack` CLI creates and validates local project records, artifacts, and
   handoffs.
3. The project-local `.icstack` directory carries state across sessions and agents.

The CLI does not browse, interview people, design interfaces, edit application code,
send outreach, or deploy by itself. A skill tells the host agent how to perform those
actions within its normal permissions. The CLI preserves evidence and decisions
afterward.

```text
user
  -> Codex or Claude Code
       -> skills/unleash/SKILL.md (persistent conductor)
            -> native Skill tool, when available
            -> icstack skill <name> fallback
            -> skills/<specialist>/SKILL.md
       -> real tools and working surfaces
       -> icstack CLI
            -> .icstack project state
```

## Runtime and entry points

The implementation is strict TypeScript executed by Bun 1.2.0 or newer.

- [`bin/icstack`](../bin/icstack) resolves its own symlinks and executes the verified
  `dist/cli.js` bundle when present, falling back to `src/cli.ts` in a source-only
  development checkout.
- [`src/cli.ts`](../src/cli.ts) parses commands, rejects unknown long options,
  dispatches operations, and formats output.
- [`src/store.ts`](../src/store.ts) implements project records, artifact creation,
  stage routing, handoffs, status, context, and validation.
- [`src/io.ts`](../src/io.ts) owns project discovery, JSON/JSONL I/O, directory
  creation, and atomic replacement helpers.
- [`src/installer.ts`](../src/installer.ts) owns host paths, copy/link installation,
  uninstall ownership checks, skill discovery, and doctor output.
- [`src/types.ts`](../src/types.ts) is the TypeScript source of truth for stages,
  evidence kinds, decision outcomes, and record shapes.

`package.json` exposes one executable named `icstack`. No postinstall hook mutates a
host. Installation is an explicit `./setup` or `icstack install` action.

## Command parsing and output

The parser supports positional arguments, `--flag value`, and `--flag=value`.
`--cwd <path>` is accepted by every command and changes the working directory before
project discovery. `--json` is globally accepted, although commands that already
return records emit JSON without it.

Unknown long options fail. Command errors go to standard error with an `icstack:`
prefix and exit 1. `validate` and a structurally rejected `handoff check` exit 2.
Successful commands exit 0.

The complete implemented command families are:

```text
help, version, root, project-root, require-project
init, status, next, context, skill
project set, stage set
evidence add
assumption add, assumption update
experiment add, experiment start, experiment complete, experiment cancel
decision add
artifact create, artifact list
handoff check
validate, skills, doctor
install, uninstall
```

Run `icstack help` rather than relying on this list when scripting a newly installed
version.

## Project discovery

`findProjectRoot` starts at the current directory and walks parent directories until
it finds `.icstack/project.json`. It does not require Git. The first matching ancestor
is the project root.

The package root is discovered independently by walking upward from the executing
source file until a directory contains both `package.json` and `skills/`. This makes
the CLI work through the `~/.local/bin/icstack` symlink.

Useful probes are:

```bash
icstack root
icstack project-root
icstack require-project
```

`project-root` and `require-project` both fail when no project exists. The latter is
kept as a scripting helper used by skills.

## Flat project state

`icstack init "Venture name"` creates this layout in the selected project:

```text
.icstack/
  project.json
  evidence.jsonl
  assumptions.jsonl
  experiments.jsonl
  decisions.jsonl
  handoffs.jsonl
  artifacts/
    <timestamp>-<artifact-type>-<suffix>.md
```

There is no global venture database and no nested per-record directory in 0.1.0.
State can be inspected with ordinary text tools and versioned with the project when
its privacy classification permits.

### Write behavior

- `project.json` is replaced through a same-directory temporary file and rename.
- Evidence, decisions, and handoff checks append one JSON line.
- Assumption and experiment updates read their JSONL file, replace the matching row,
  and atomically rewrite the file.
- Artifacts are copied from a registered Markdown template, placeholders are
  resolved, and the result is written under `.icstack/artifacts`.
- Forced reinitialization renames the complete prior `.icstack` directory into
  `.icstack-backups/` before creating a new state directory; it does not mix old
  artifacts with a new project identity.

Every structured-state read or mutation rejects a symlinked `.icstack` directory.
Ledger appends open the final file without following symlinks and verify the opened
file identity; rewrites reject symlinks and non-regular files before atomic
replacement. These checks prevent one project's command from following a crafted
state path into another local file.

The store is local and simple, not transactionally safe for concurrent multi-writer
updates. Do not run simultaneous commands that update the same assumption or
experiment ledger. Preserve `.icstack` in backups before manual repair.

### Record identifiers

IDs use a prefix plus 12 hexadecimal characters generated from a UUID:

| Record | Prefix |
|---|---|
| Venture project | `venture_` |
| Evidence | `ev_` |
| Assumption | `as_` |
| Experiment | `xp_` |
| Decision | `dc_` |
| Handoff check | `ho_` |
| Artifact frontmatter | `art_` |

Every record carries `schema_version: 1`. JSON Schemas for project, evidence,
assumption, experiment, decision, handoff, and the specialist registry are published under
[`schemas/`](../schemas/). Runtime validation is implemented directly in the store;
the current validator does not execute a general JSON Schema engine.

## Status, context, and routing

The current project has one of 14 stages. [`src/store.ts`](../src/store.ts) maps each
stage to one fallback skill and action. Routing first honors a latest `stop` or
`pivot` decision, then an unresolved rejected handoff, an overdue experiment, an
untested high-risk assumption, missing evidence after orientation, and finally a
nonterminal latest decision. Only when none applies does it use the stage fallback.
`icstack status` also reports:

- counts for evidence, assumptions, experiments, decisions, and artifacts;
- untested high-risk assumptions;
- planned or running experiments past their deadline;
- absence of evidence after orientation;
- unresolved handoff checks;
- the latest decision.

Date-only experiment deadlines name a local calendar day and remain live through
that day's local midnight. An explicit date-time expires at the stated instant.

`icstack context` is deliberately bounded. It returns the full status, active
blockers, the ten most recent evidence records, up to ten open assumptions, active
experiments and unresolved handoffs, plus five terminal and five recent decisions.
It does not replay chat transcripts or dump every artifact.

The ten-step method and the 14 operational stages are related but not identical. The
method is a venture decision sequence; stages are routing state for the CLI. See
[method.md](method.md).

## Skills and contracts

`skills/` contains 33 standards-shaped directories. Every directory has:

```text
skills/<name>/
  SKILL.md
  agents/openai.yaml
  references/           # when the skill needs supporting playbooks
```

Each `SKILL.md` declares a decision responsibility, inputs, outputs, authority
boundaries, stop condition, handoff contract, and artifact. Codex-specific display
metadata lives in `agents/openai.yaml` without changing the method.

Every skill permits implicit invocation so ordinary language such as "help me find my
STARS" can select the relevant workflow. `$unleash` remains the persistent
user-facing conductor. When a host exposes a native Skill tool, it invokes the chosen
specialist through that tool. Otherwise `icstack skill <name> --json` resolves the
canonical local `SKILL.md`; the conductor reads and executes it as an inline
subroutine. Completed specialists return their artifacts and handoff to `$unleash`
instead of requiring the user to type another command.

This fallback does not turn the CLI into an agent runtime. The host agent still reads
and executes the instructions with its available tools. The CLI makes specialist
resolution deterministic and testable across hosts.

[`references/specialists.json`](../references/specialists.json) is the machine-readable
registry. It binds each skill to a unique decision responsibility, stage, artifact
template, seven required headings, and allowed handoff targets. There are exactly 33
registry entries, skill directories, and templates.

The registry is intentionally narrower than the prose skill contract. Runtime
`handoff check` enforces only fields represented in the registry plus the artifact
path boundary. It does not infer whether the artifact's reasoning is correct.

## Artifact creation and handoffs

`artifact create` resolves a user value against a specialist name or its registered
template basename. It rejects unknown values, copies the template, and fills title,
date, artifact ID, project ID, and specialist owner. All current templates use the
same seven second-level headings.

`handoff check` then:

1. verifies that both specialist IDs exist;
2. verifies that the sender may hand off directly to the receiver;
3. resolves the artifact and requires it to remain inside `.icstack/artifacts`;
4. checks the sender's required headings, or explicit `--headings` overrides;
5. appends a handoff record and exits 0 when accepted or 2 when headings are missing.

This is structural validation. A blank section can pass the heading check. Reviewers
and receiving specialists must inspect substance, evidence IDs, contradictions,
authority, and completion conditions. See [artifact-contracts.md](artifact-contracts.md).

## Installation architecture

The standalone installer discovers skills by scanning immediate children of
`skills/` for `SKILL.md`.

| Host | Installation root | Standalone invocation |
|---|---|---|
| Codex | `~/.agents/skills/<skill>` | `$<skill>` |
| Claude Code | `~/.claude/skills/<skill>` | `/<skill>` |

Copy mode is the default. Each copied directory gets `.icstack-install.json` with
the owner, source package root, and install time. Link mode symlinks the complete
skill directory and is intended for development.

The installer also links `bin/icstack` at `~/.local/bin/icstack`. It refuses to
replace any unowned file, directory, or symlink, including when `--force` is
supplied. `--force` refreshes owned copies and links only. Installation preflights
every requested host target and the CLI path before mutating any target.

Like gstack's project routing injection, standalone setup installs one delimited,
managed routing block in `~/.codex/AGENTS.md` for Codex and
`~/.claude/CLAUDE.md` for Claude Code. The block supplies natural-language routing,
same-conversation handoffs, and no-tool first questions for bare STARS and raw-idea
openings. Existing host instructions are retained. The routing-file update is part
of the same rollback transaction as skill and CLI installation; symlinked or
non-regular instruction files are rejected rather than followed.

Uninstall removes only copied directories whose marker matches this package root or
symlinks that resolve inside this package root. It does not remove project-local
`.icstack` state. When it removes a host installation, it removes only the delimited
icstack routing block and leaves all surrounding host instructions intact.

`doctor` checks Bun is at least 1.2.0, the exact CLI symlink, the canonical skill
count, every installed skill file against the source payload digest, and owned
installation counts for the selected host or both roots. It also requires the exact
managed routing block for each selected host. Missing, changed, or extra payload
files are unhealthy. It does not validate venture state; use `icstack validate` for
that.

### Plugin packaging

The same `skills/` tree is exposed through `.codex-plugin/plugin.json` and
`.claude-plugin/plugin.json`. `.claude-plugin/marketplace.json` supplies a marketplace
entry. Plugin caches are host-managed and are distinct from standalone user roots.

Standalone install guarantees the short names. A Claude plugin uses a namespaced
command such as `/icstack:unleash`; Codex plugin presentation can also use the plugin
identity as a namespace. A plugin install alone does not install the CLI binary.

## Validation and tests

The repository has four verification layers:

1. `bun run check` runs strict TypeScript checking.
2. `bun test` runs CLI, store, and installer tests.
3. `bun run validate:skills` checks Agent Skills names, descriptions, required
   contract sections, local links, line limits, placeholders, and Codex metadata.
4. `bun run validate:contracts` checks one-to-one registry, skill, template, handoff,
   and plugin manifest relationships.

`bun run verify` runs all four. CI runs `verify` and then packs the Bun package.

Project-level `icstack validate` is different. It checks required state files,
parseable JSONL records, ID prefixes, allowed enums, nonempty required fields,
ISO-8601 timestamps, unique string arrays, duplicate IDs, evidence references,
assumption references in decisions, handoff artifact containment and existence, and
evidence requirements for completed experiments and validated or invalidated
assumptions.

## Current limitations

- The state store is plaintext and local; it provides no encryption or access-control
  layer beyond file modes used at creation.
- JSONL updates do not provide multi-record transactions or safe concurrent writers.
- Evidence capture times and experiment deadlines are strict calendar-checked ISO
  values, but free-form source locators, metrics, thresholds, and result semantics
  still require human or specialist review.
- Artifact status remains Markdown frontmatter; the CLI has no accept or supersede
  lifecycle in 0.1.0.
- Handoff acceptance proves route and headings, not factual or product quality.
- A native host may expose a Skill tool or rely on inline contract loading; both paths
  still depend on the host agent following the selected skill instructions.
- `doctor` proves installer ownership and payload integrity, not actual host
  activation in an already-running agent session.
- External side effects remain subject to user authorization and host permissions.

These are product boundaries, not invitations for skills to claim more. When a check
cannot be made, preserve the uncertainty and name the next verification action.
