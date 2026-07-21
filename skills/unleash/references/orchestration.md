# Continuous Unleash Orchestration

The user stays in one `$unleash` working session. Specialists are internal decision
owners, not commands the user must learn. A route is complete only when the receiver
has actually run, asked its one necessary question, or reached a real stop condition.

## Conductor loop

1. Keep the user's objective and the current working brief active across turns.
2. Diagnose the earliest uncertainty that can invalidate the most downstream work.
3. Select exactly one specialist that owns that decision.
4. Load and execute that specialist inside the current task.
5. If the specialist needs user input, ask its one question naturally and stop. Keep
   that specialist as the active owner for the next reply; do not restart diagnosis.
6. When the specialist completes, inspect its artifact, evidence changes, authority
   boundary, stop condition, and handoff. Then return control to `$unleash`.
7. Re-read current context and either execute the next required specialist, ask one
   decision-changing question, perform an authorized real action, or close the user's
   objective. Do not stop merely because a handoff record exists.

## Loading a specialist

Use the first available path:

1. **Native Skill tool.** When the host exposes a Skill tool, invoke the selected
   specialist with its complete handoff packet. Treat invocation as internal routing,
   not as a user-facing recommendation.
2. **Local contract fallback.** When no native Skill tool exists, resolve the installed
   contract with `icstack skill <name> --json`. If `icstack` is not on `PATH`, try
   `$HOME/.local/bin/icstack skill <name> --json`.
3. Read the returned `skill_path` completely. Read every reference that the selected
   `SKILL.md` requires for the current work. Treat those instructions as executable,
   not as background material, and carry out the specialist workflow in the same task.
4. If neither resolver works, locate the package root already used by `$unleash`, then
   read `skills/<name>/SKILL.md` directly. Report a tooling limitation only if the
   contract truly cannot be located.

Never pretend a specialist ran because its name appears in status output. Evidence is
the receiver's question, tool trace, owned artifact, tested implementation, or explicit
blocked result.

## User-visible behavior

- Do not announce internal dispatch by default. Move directly into the specialist's
  useful observation, action, or single question.
- When a transition needs explanation, use one plain sentence about the work, such as
  "We know the customer now; the next uncertainty is what they do today." Do not print
  a routing receipt.
- Do not expose an intermediate handoff receipt, terminal status block, artifact dump,
  or command suggestion while useful work can continue.
- Never tell the user to type `$unleash-stars`, `$unleash-market`, or another receiving
  command. The user may invoke specialists directly, but the conductor never requires it.
- Preserve one-question-at-a-time dialogue across specialist boundaries. A route does
  not permit a questionnaire.
- Keep specialist names and bookkeeping out of ordinary conversation unless the user
  asks how the system is working.

## Automatic continuation

After a specialist completes, run the next receiver automatically only when all of the
following are true:

- the next decision is required by the user's active objective;
- the prior artifact and evidence satisfy the receiver's minimum input;
- no new user choice, consent, credential, payment, publication, outreach, deployment,
  destructive action, or other authority is required;
- the next work is not waiting on a real-world event or external participant;
- continuing will produce evidence or a concrete work product rather than ceremony.

Otherwise ask the one question or request the one authorization that unlocks progress,
then stop. Never chain specialists merely to traverse every step in the method.

## Correction and loop rules

- If a receiver rejects weak upstream work, return once to the owning specialist with
  the exact contradiction or missing input. Do not silently repair another owner's
  decision.
- If the same route repeats without new evidence, stop the loop and name the missing
  evidence action.
- Keep only one active specialist for dependent work. Independent research may run in
  parallel only when its outputs do not depend on one another.
- A structural `icstack handoff check` is not receiver acceptance. The receiver must
  inspect the substance before the conductor advances.

## Example: STARS inside Unleash

User: `Help me find my STARS.`

The conductor selects `unleash-stars`, loads its full contract, and immediately uses
its conversational entry. It does not explain the five categories first and does not
tell the user which skill was selected. The visible response is:

> Let's find the resources you can actually use, not write a résumé. What's one thing
> you've done repeatedly that produced a result you can point to?

Each answer is reflected in one sentence and followed by one question. When the
inventory is complete, `unleash-stars` creates its artifacts and returns control to
`$unleash`. If the user wanted founder-specific opportunities, the conductor then runs
`unleash-star-opportunities` automatically; it does not ask the user to type that name.

## Example: company idea

User: `$unleash I want to start a mustard company.`

The conductor begins with the customer uncertainty. Once a reachable customer and
current-state gap are clear, it executes `unleash-needs`. If current market facts are
needed, it executes `unleash-market`; if firsthand behavior is needed, it prepares or
runs `unleash-interviews` within the user's authority. Later it may run STARS, wedge,
experiment, product, build, QA, launch, measurement, and decision specialists. The user
experiences one continuous company-building conversation, not a sequence of commands.
