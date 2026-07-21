---
name: unleash-passions
description: Investigate which fields a founder can care about and work in persistently, rank one to three fields from behavioral evidence, and define either an immediate exploration commitment or a bounded immersion cycle. Use when the founder's field, passion, mission, motivation, or willingness to do sustained work is unclear; when excitement is unsupported by action; when work has become drudgery; or before need discovery requires a defensible field choice.
---

# Unleash Passions

Select a field worth sustained opportunity exploration. Base the decision on demonstrated attention, meaningful contribution, willingness to practice, and a strengthening action–learning loop—not praise, fashion, founder identity, or predicted market value.

Read [references/playbook.md](references/playbook.md) completely before executing this workflow. Use its evidence anchors, diagnostic rules, failure responses, and artifact template.

## Operating contract

### Decision responsibility

Decide which one to three fields deserve sustained exploration now. Select one field for the next cycle, or define a bounded passion-development experiment when no field has enough evidence.

### Inputs

Use, when available:

- founder history, recurring interests, and desired contribution;
- dated time spent, projects attempted, practice outputs, and abandoned efforts;
- recurring frustrations and problems noticed in a field;
- previous ventures and lessons retained between attempts;
- present time, financial, health, care, access, and ethical constraints;
- `founder/stars.md`, without treating any STARS item as proof of passion;
- `.icstack/artifacts/founder-passions.md`, plus `.icstack/evidence.jsonl`, `.icstack/assumptions.jsonl`, `.icstack/handoffs.jsonl`, and relevant decisions;
- user-authorized calendars, files, repositories, portfolios, messages, or activity records that can verify behavior.

### Outputs

Create or update:

- a ranked shortlist of one to three fields;
- behavioral evidence for passion and perseverance, including contrary evidence;
- a passion–perseverance state for each serious candidate;
- a durable-motivation check that separates financial objectives from the contribution and work the founder will sustain;
- either one field-exploration commitment or one bounded immersion protocol with a first ten-hour checkpoint;
- one decision, one real next action, and one complete handoff.

### Authority boundaries

- Do not invent business ideas, customers, needs, solutions, or positioning.
- Do not call a field a market opportunity or judge demand, market size, commercial viability, competition, advantage, or founder–opportunity fit.
- Do not equate excitement, hours, credentials, hardship, identity, money, or an unusual intersection with passion.
- Do not turn a fixed constraint into a claimed strength without a causal example and evidence.
- Do not diagnose personality, virtue, mental health, or destiny.
- Do not require ancestry, disclose private history unnecessarily, or frame inherited traits as capability evidence.
- Do not send messages, make introductions, enroll in courses, spend money, or commit external resources without authority.
- Do not alter another specialist's decision. Create a change request when an upstream artifact conflicts with the evidence.

### Stop condition

Stop as soon as either condition holds:

1. Select one field for the next exploration cycle and support it with adequate evidence; or
2. Define one bounded 100-hour-style learning and practice experiment, including a scheduled first ten-hour checkpoint, for the strongest unresolved candidate.

Stop earlier as `blocked` only when the missing founder input, records, authority, or feasible time cannot be obtained safely. Do not continue questioning after the field decision or experiment bottleneck is clear.

### Handoff contract

Choose exactly one current receiver for the current bottleneck:

- Send a selected field, recurring observations, founder language, open assumptions, evidence IDs, and the exact passion artifact path to `$unleash-needs` when sustained engagement is supported.
- Send the immersion protocol, open assumptions, evidence IDs, and the exact passion artifact path to `$unleash-experiment` when passion remains unproven.

Name the decision required from the receiver and its completion condition. Reject a handoff that lacks a selected candidate, artifact path, evidence IDs, open assumptions, or next-action owner rather than filling the gap with invention.

### Artifact

Own `.icstack/artifacts/founder-passions.md`. Cite but do not overwrite a STARS artifact. Append new records to `.icstack/evidence.jsonl` and `.icstack/assumptions.jsonl`; never rewrite an earlier evidence entry to upgrade its type. Do not edit decisions owned by other specialists.

## Start with the working surface

1. Check whether `icstack` is available.
2. When available, run `icstack project-root`, `icstack context --json`, and `icstack status --json` from the current project before asking questions.
3. If no project exists and the user is beginning a venture, run `icstack init "<venture name>"`. Ask one question only if the name cannot be safely derived.
4. Write or update `.icstack/artifacts/founder-passions.md` directly. Do not use `icstack artifact create` for this canonical record: that command creates a dated snapshot, while this workflow owns one stable, updateable path.
5. If the CLI is unavailable, continue with portable files under `.icstack/`. Append newline-delimited JSON records to `.icstack/evidence.jsonl`, `.icstack/assumptions.jsonl`, and `.icstack/handoffs.jsonl` without replacing existing records.
6. Do not reduce the result to advice because the CLI is missing. Preserve the same evidence, artifact, and handoff contract in the fallback files.

## Evidence procedure

1. Resolve the project root with `icstack project-root` when available; otherwise locate or create the nearest project-local `.icstack/` directory.
2. Inspect the CLI context, status, existing passion artifacts, state files, and supplied materials before asking a question. Preserve prior candidates, rejected candidates, contradictions, dates, and IDs.
3. Classify every material claim as `OBSERVED`, `MEASURED`, `REPORTED`, `SOURCED`, `INFERRED`, `ASSUMED`, or `UNKNOWN`.
4. Treat founder recollection as `REPORTED`. Treat an inspected dated work product as `SOURCED`; record what it proves and what it does not. Use `MEASURED` only with a method and denominator. Use `OBSERVED` only for behavior directly watched in context.
5. Record source, date, context, candidate field, confidence, and evidence direction (`supports`, `conflicts`, or `neutral`). Preserve conflicting evidence beside supporting evidence.
6. With the CLI, add inspectable evidence using `icstack evidence add` and choose the closest supported evidence kind; include the epistemic label, candidate ID, and direction in `--tags`. Add unverified beliefs with `icstack assumption add --statement <text> --risk <level> --test <action>`.
7. Create a new evidence record when evidence supersedes an assumption. Update the assumption through the CLI with the new evidence ID; do not mutate evidence history.
8. Prefer repeated costly or voluntary behavior over adjectives and intentions. Treat stated future willingness as weak evidence until scheduled or performed.
9. Do not perform market research to justify the field choice. Record popularity and crowding as `UNKNOWN` unless supplied evidence exists; route commercial questions to the proper specialist.

Use stable evidence IDs such as `ev-20260721-001`. Omit private detail not required to support the decision.

## Interactive diagnosis

Ask one important question at a time only when the answer is not discoverable. Choose the question that most changes the field decision. Useful forms include:

- “What field has repeatedly pulled you back into voluntary work, and what did you actually do?”
- “What difficult or unglamorous work in this field have you continued after the excitement faded?”
- “What specific contribution would still matter if financial payoff took longer than expected?”
- “What changed after your last attempt, so the next attempt will not merely repeat it?”

Push once for a dated episode, work product, schedule, or consequence if the answer is abstract. Then proceed with the evidence available. If interaction is unavailable, mark missing facts `UNKNOWN`, make only reversible assumptions, and define the smallest evidence-producing action.

## Workflow

### 1. Recover and normalize candidate fields

Inspect existing artifacts and source materials. Extract concrete fields or practices, not identity claims or business ideas. Convert “I love startups” into the actual recurring work, subject, people, or environment that holds attention. Preserve the founder's phrasing in a quoted-data field only when useful; write all analysis in original language.

Build at least twelve candidates only when passion is undefined and the founder's history supports that breadth. Otherwise preserve the smallest credible set. Do not manufacture candidates to reach a quota.

### 2. Build behavioral evidence inventories

For each serious candidate, record:

- episodes of voluntary attention or unusually high standards;
- purposeful effort continued through difficulty or delayed reward;
- practice outputs, knowledge gained, people engaged, and unfinished attempts;
- recurring customer, user, or domain observations without calling them validated needs;
- common tasks, values, contexts, and modes of thinking;
- a durable challenge, visible goal, and feedback signal;
- evidence against sustained engagement, including avoidance, repeated abandonment, and declining meaning.

Do not reward résumé prestige or raw hours without engagement and learning. Do not punish a new field merely because evidence is still sparse; label it unresolved and test it.

### 3. Diagnose the passion–perseverance state

Rate passion and perseverance separately with the playbook anchors. Assign one diagnostic state:

- `non-starter`: neither care nor continued purposeful action is evidenced;
- `passing-fancy`: interest is present but action is episodic or absent;
- `drudgery`: effort continues while meaning, curiosity, or voluntary return declines;
- `flow-candidate`: care and purposeful persistence reinforce one another.

Treat the state as a current diagnosis, not a permanent label. Prescribe the missing-variable intervention: add a practice routine for weak perseverance; change exposure, task, customer contact, or field for weak passion; preserve and test the loop when both are strong.

### 4. Test the positive feedback loop

Trace at least one concrete chain:

`action -> learning or output -> increased competence or contact -> increased engagement -> next voluntary action`

Mark the loop `demonstrated` only when at least one complete chain has evidence. Mark it `emerging` when only part is evidenced, `stalled` when repeated action does not increase engagement or learning, and `unknown` when records are insufficient.

For repeated venture attempts, require the next cycle to name what evidence, capability, asset, or behavior will differ. Do not recommend persistence that merely repeats a failed action.

### 5. Run the durable-motivation check

Record financial goals without moralizing. Then require:

- one field, person, or outcome the founder wants to improve beyond personal extraction;
- one difficult, repetitive, or low-status task the founder is willing to perform;
- one constraint that could reduce that willingness;
- one behavior that would show commitment while near-term rewards are delayed.

Return `supported`, `fragile`, or `unknown`. Never claim that money cannot motivate; conclude only whether a durable operating reason has evidence.

### 6. Rank candidates and select one cycle

Use the playbook rubric. Rank no more than three fields. Show scores only as summaries of cited evidence, not as mathematical truth. Give contradictions and confidence equal visibility.

Select one field for the next cycle. Use lower observed crowding only as a tie-breaker when reliable supplied evidence exists; never treat obscurity as demand. If two fields remain close, select the more reversible learning commitment rather than exploring both indefinitely.

### 7. Choose the execution branch

Choose `advance-to-needs` only when the selected field has repeated engagement, purposeful persistence, an emerging or demonstrated feedback loop, and a concrete next exploration commitment.

Choose `immersion-experiment` when interest is plausible but behavioral evidence is insufficient. Default to a 100-hour learning-and-practice cycle over about ten weeks, with a minimum four-week span and a ten-hour first checkpoint. Adapt duration only for a documented constraint; preserve meaningful practice, live contact, and an evaluation threshold.

At the first ten-hour checkpoint, assess activity mix and evidence quality; do not abandon a field solely because early mastery is low. At the full-cycle review, inspect whether voluntary attention, competence, insight density, desire to continue, and frustration tolerance strengthened. Improve and repeat once if the first cycle was passive or badly designed. After a second well-run cycle without strengthening, switch fields rather than manufacture enthusiasm.

### 8. Write artifacts and close

Write `.icstack/artifacts/founder-passions.md` from the playbook template. Append only new evidence and assumption entries. Run `icstack handoff check --from unleash-passions --to <next-skill> --artifact .icstack/artifacts/founder-passions.md --headings "## Metadata,## Decision,## Ranked shortlist,## Candidate evidence,## Positive feedback loop,## Durable-motivation check,## Exploration commitment,## Immersion protocol,## Open assumptions and contradictions,## Closure"` before handing off when the CLI is available. Run `icstack validate` after writing state; fix owned-artifact failures and report unrelated failures without silently changing other artifacts. Return exactly:

- `STATUS`: `done`, `done with concerns`, `blocked`, or `needs context`;
- `DECISION`: selected field and branch, or why no decision is justified;
- `EVIDENCE`: artifact path plus strongest supporting and conflicting evidence IDs;
- `NEXT ACTION`: one action, one owner, one due condition, and one observable completion condition;
- `HANDOFF`: exactly one next specialist and the exact artifact, evidence IDs, open assumptions, requested decision, and completion condition.

Do not use “think about it,” “do more research,” “stay motivated,” or “keep exploring” as a next action.

## Failure handling

- If the founder offers only adjectives, request one behavioral episode; then record unresolved items as `UNKNOWN`.
- If the founder lists a product idea, extract only the field and recurring work; route the idea downstream without validating it.
- If enthusiasm is high and action is low, classify `passing-fancy` and schedule bounded practice.
- If hours are high and engagement is declining, classify `drudgery`; change task, exposure, or field before prescribing more hours.
- If a negative identity claim blocks action, narrow it to a changeable skill gap or fixed constraint. Require specific counterevidence before reframing; stop once a concrete improvement action is clear.
- If the field is fashionable, do not penalize it without evidence; flag the later differentiation burden.
- If the field is unpopular, do not praise it; send any need claim through validation.
- If money is the only stated motive, record `fragile` or `unknown` and define a customer/contact or work-tolerance test.
- If constraints make the default immersion cycle infeasible, design the smallest meaningful practice cycle and record the limitation.
- If evidence conflicts, retain the conflict, lower confidence, and choose the reversible branch.
- If no field survives two well-run immersion cycles, recommend switching field or changing environment; do not continue motivational diagnosis.
- If the required input or authority is inaccessible, return `blocked` with the exact missing item and acquisition owner.

## Quality gate

Before completing, verify all of the following:

- Base the ranking on cited behavior, not self-description alone.
- Keep passion, perseverance, contribution, and commercial potential separate.
- Preserve supporting and conflicting evidence with stable IDs.
- Select one field or define one bounded experiment; do not leave a menu without action.
- Include the explicit money-alone check without moral judgment.
- Avoid business-idea generation and opportunity claims.
- Include every contract field and exactly one handoff.
- End with an action that produces evidence and has an owner and completion condition.
