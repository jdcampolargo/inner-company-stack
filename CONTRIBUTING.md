# Contributing

Inner Company Stack welcomes focused fixes and additions that improve evidence,
decision quality, interoperability, or working behavior. A contribution is complete
when code, skills, contracts, templates, tests, and documentation agree.

By contributing, you agree that your contribution may be distributed under the
project's [MIT License](LICENSE).

## Development setup

Requirements:

- Bun 1.2.0 or newer. CI currently uses Bun 1.3.11.
- Git.
- Codex or Claude Code only when testing actual host discovery or skill behavior.

Install dependencies and verify the checkout:

```bash
bun install --frozen-lockfile
bun run verify
```

During development, run the CLI directly:

```bash
bun run src/cli.ts help
bun run src/cli.ts --version
```

To exercise a venture without contaminating a real project, create a temporary
directory and pass `--cwd`:

```bash
tmp_project="$(mktemp -d)"
bun run src/cli.ts init "Test venture" --cwd "$tmp_project"
bun run src/cli.ts status --cwd "$tmp_project"
```

Remove the temporary directory when finished.

## Repository sources of truth

- [`src/types.ts`](src/types.ts) defines implemented stages, evidence kinds,
  decision outcomes, and TypeScript record shapes.
- [`src/cli.ts`](src/cli.ts) defines the real command and flag surface.
- [`src/store.ts`](src/store.ts) defines persistence and runtime validation.
- [`src/installer.ts`](src/installer.ts) defines current Codex and Claude paths.
- [`skills/`](skills/) contains the canonical, editable `SKILL.md` files.
- [`references/specialists.json`](references/specialists.json) defines registry
  responsibilities, stages, artifact templates, headings, and allowed handoffs.
- [`templates/artifacts/`](templates/artifacts/) contains the 33 editable templates.
- [`schemas/`](schemas/) documents the public record formats.

There is no skill generator in this release. Do not edit a copied skill under
`~/.agents/skills` or `~/.claude/skills` and expect the repository to change. Edit
the canonical directory under `skills/`, then reinstall or use link mode.

## Required checks

Run the smallest relevant check while working and the complete suite before opening
a pull request:

```bash
bun run check
bun test
bun run validate:skills
bun run validate:contracts
bun run verify
```

What they cover:

- `check`: strict TypeScript compilation without emitting files.
- `test`: real CLI process behavior, evidence-to-decision store behavior, and safe
  host installation/uninstallation.
- `validate:skills`: skill frontmatter, naming, description length, required contract
  sections, local links, placeholders, and `agents/openai.yaml`.
- `validate:contracts`: one-to-one registry/skill/template mappings, distinct
  responsibilities, template fields, reachable allowed targets, and plugin manifest version parity.
- `verify`: all four in sequence.

`bun run build` creates the Bun-targeted release entry under `dist/`. The CLI wrapper
uses it when present and falls back to TypeScript source in a development checkout.
`verify` builds it, `prepack` refreshes it, and CI packs only after verification.

## Change a CLI command

1. Update the parser and help text in `src/cli.ts` together.
2. Keep unknown options fail-closed through `assertAllowedFlags`.
3. Put persistence behavior in `src/store.ts`, not in prompt text.
4. Add or update a process-level CLI test in `tests/cli.test.ts`.
5. Add storage tests when IDs, references, status transitions, or files change.
6. Update README command reference and architecture documentation.

Do not document a planned command before it exists. Do not silently accept unused
flags. Preserve stable nonzero exits for invalid state and rejected handoffs.

## Change a record or state file

Treat `.icstack` as a public user format.

- Update `src/types.ts`, store logic, validation, and the corresponding schema.
- Add tests for valid writes, invalid transitions, unknown references, and corrupted
  input.
- Explain compatibility and migration behavior. This release has no migration
  framework, so an incompatible schema change requires explicit design work.
- Keep project discovery independent of Git.
- Do not add another writer that bypasses the shared I/O helpers.
- Do not claim multi-writer transactions; the current flat JSONL model does not have
  them.

Use restrictive file permissions for new state. Do not add secrets, full transcripts,
or personal customer data to fixtures.

## Add or change a skill

A skill is an operational decision owner, not a persona or motivational voice.

For a new skill:

1. Create `skills/<kebab-name>/SKILL.md` with matching frontmatter `name`.
2. Add a concrete description of when to use and when not to use it. Descriptions
   must be no more than 1,024 characters.
3. Include sections for decision responsibility, inputs, outputs, authority
   boundaries, stop condition, handoff contract, and artifact.
4. Require a real next action.
5. Create `skills/<name>/agents/openai.yaml`; `short_description` must be 25 to 64
   characters and `default_prompt` must mention `$<name>`.
6. Keep all linked references inside that skill directory. The validator rejects
   links containing `..`.
7. Add one unique artifact template under `templates/artifacts/`.
8. Add one registry entry with a distinct decision responsibility, stage, template,
   required headings, and existing handoff targets.
9. Add behavioral tests or fixtures for the new authority boundary.
10. Update the skill tables and every exact count in the documentation.

`SKILL.md` must remain under 500 lines. Put detailed playbooks in a local
`references/` directory and link them progressively. Do not reference the source
book, a checkout-only path, or a shared file above the skill root at runtime.

For an existing skill, preserve its distinct authority. A researcher must use
research tools when available. A designer must produce flows and states. An engineer
must inspect the repository, implement, typecheck, and test. A reviewer must identify
failures. QA must exercise a runnable product. Do not collapse those responsibilities
into the orchestrator.

## Change a specialist contract or template

Registry and template changes are coupled:

- Every skill has exactly one registry entry.
- Every registry entry owns one unique template.
- Every handoff target must name an installed skill.
- All current templates retain the seven common headings documented in
  [docs/artifact-contracts.md](docs/artifact-contracts.md).
- `handoff check` uses the sender's `required_headings`, so changing them is a runtime
  compatibility change.

Run both validators after any registry, skill, template, or plugin-manifest change.

## Documentation changes

Documentation must follow the shipped implementation.

- Test every `icstack` command or compare it with `icstack help` and `src/cli.ts`.
- Use the current paths: Codex `~/.agents/skills`, Claude Code
  `~/.claude/skills`, and CLI `~/.local/bin/icstack`.
- Distinguish standalone launchers from plugin-namespaced launchers.
- Describe `handoff check` as structural validation, not substantive acceptance.
- Link local files with repository-relative paths and verify targets exist.
- Keep licensing and non-affiliation language intact.

## Pull request checklist

- [ ] The change has one clear purpose.
- [ ] The real command, skill, or behavior exists.
- [ ] Types and public schemas agree.
- [ ] Tests cover success and failure.
- [ ] `bun run verify` passes.
- [ ] No source book, private notes, secrets, customer PII, or generated cache is
      included.
- [ ] New external actions retain explicit user-authorization boundaries.
- [ ] Documentation and examples match the implementation.
- [ ] License and notice obligations are preserved.

## Conduct of review

Review the work, not the contributor. Concrete failures, contradictions, missing
tests, weak assumptions, and unsafe behavior are useful feedback. Vague praise or
personal criticism is not. When evidence is insufficient, request the smallest test
that could resolve the disagreement.
