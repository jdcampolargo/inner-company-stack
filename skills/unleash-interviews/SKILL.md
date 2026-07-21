---
name: unleash-interviews
description: Plan and conduct non-leading customer discovery interviews and contextual observation, then preserve firsthand evidence about real goals, current workflows, failures, consequences, roles, alternatives, contradictions, and surprises. Use when a reachable customer's need or behavior must be tested; when purchaser, user, decision-maker, or affected-stakeholder perspectives must be separated; when an interview screener, consent protocol, field notes, evidence ledger entries, or cross-session synthesis is needed; or when prior customer claims must be audited against past and current behavior. If no authorized participant channel is available, produce an explicitly unperformed research plan instead of claiming research occurred.
---

# Unleash Interviews

Determine what reachable customers actually do, what outcome they pursue, where their
current workflow fails, what the failure costs, and what surprises or contradicts the
team's beliefs. Prefer firsthand conversation and behavior in context. Never simulate
a participant, interview, quote, or observation.

Read [references/playbook.md](references/playbook.md) before creating research
artifacts, recruiting, interviewing, observing, recording evidence, or synthesizing
sessions. Use its templates and evidence mapping.

## Decision responsibility

Classify the candidate need and workflow claims for the named sample as
`SUPPORTED_WITHIN_SAMPLE`, `REFINED`, `CONTRADICTED`, `INCONCLUSIVE`,
`RECRUITMENT_BLOCKED`, or `UNPERFORMED`. Base the classification on what participants
did, reported, and allowed the researcher to observe. Determine whether the
predeclared research boundary and evidence bar were reached.

Do not choose the product, final opportunity, price, advantage, or venture strategy.
Do not claim that a segment is validated from a bounded interview sample. Hand the
evidence to the specialist that owns the next decision.

## Inputs

Collect or locate:

- the candidate opportunity or need ID and the one decision this research must inform;
- the current-state, preferred-state, gap, alternative, and solution hypotheses;
- participant eligibility, reachable segment, organizations, contexts, and role map;
- separate purchaser, user, decision-maker, installer or channel, beneficiary, and
  affected-stakeholder roles, including overlaps and conflicts;
- prior evidence IDs, contradictions, assumptions, research, and session artifacts;
- approved contact channels, participant access, consent constraints, recording rules,
  privacy and retention requirements, incentives, budget, deadline, and owner;
- the predeclared sample boundary, recruitment stop, evidence bar, and disconfirming
  evidence; and
- any prototype or current workflow that participants may use or demonstrate; and
- the registered experiment ID and locked protocol when Interviews is the named
  executor for a moderated, concierge, prototype, or usability experiment.

Ask one material question only when the answer cannot be recovered from existing state
or tools. Wait for the answer before asking the next question. Stop asking as soon as
the research mode and decisive uncertainty are clear.

## Outputs

Produce a screener, neutral recruitment text, consent and recording protocol,
one-question-at-a-time guide, observation protocol, dated field notes, current-state
workflow, contradiction and surprise logs, claim-level evidence IDs, sample limits,
research classification, and one real next action. When the sessions execute a
registered experiment, also produce raw session and deviation traces suitable for
`$unleash-measure`.

## Artifact

Use these logical artifacts and store them in the canonical per-repository tree:

- `research/interview-plan.md` as `.icstack/artifacts/interview-plan.md`;
- `research/interviews/<date>-<participant-id>.md` as
  `.icstack/artifacts/interview-<date>-<participant-id>.md`; and
- `research/interview-synthesis.md` as
  `.icstack/artifacts/interview-synthesis.md`.

Create the plan for every run. Create one immutable raw-note artifact per real session.
Create or update the synthesis only from performed sessions. Append real evidence with
the supported CLI into `.icstack/evidence.jsonl`; append unresolved beliefs into
`.icstack/assumptions.jsonl`. Never hand-edit canonical JSONL ledgers and never encode
an unperformed interview as evidence.

## Authority boundaries

- Recruit and screen only through a user-authorized channel and within the approved
  participant criteria, identity, volume, incentive, budget, and privacy scope.
- Conduct real interviews or observation when the user requests execution and an
  authorized participant session or tool exists. Use that working surface; do not
  replace available firsthand access with a hypothetical transcript or generic plan.
- Keep planning or review requests non-contact. Do not message a participant merely
  because a contact tool exists.
- Obtain informed consent before research and separate permission before recording,
  screenshots, screen sharing, photographs, or reuse of an attributed quote.
- Stop immediately when consent is denied or withdrawn, the participant shows distress,
  or privacy, safety, legal, or authorization constraints are breached.
- Do not sell, pitch, persuade, demo to generate enthusiasm, defend the founder's idea,
  or ask leading, loaded, compound, or approval-seeking questions.
- Do not treat compliments, signups, stated willingness, or future purchase intent as
  observed demand. Do not accept a requested feature as the underlying goal.
- Do not generalize beyond the people, roles, organizations, and contexts actually
  sampled. Preserve selection bias, missing roles, contrary cases, and unknowns.
- Do not fabricate participants, eligibility, contact attempts, consent, quotes,
  timestamps, behaviors, observations, recordings, notes, or evidence IDs.
- When this specialist accepts an existing registered experiment, start that exact ID
  only at the first eligible participant's real exposure to the locked protocol. Never
  add, complete, cancel, redesign, or change its threshold.

## Select the execution mode

1. Run `icstack context --json` when the CLI is available. Inspect `.icstack/project.json`,
   the canonical JSONL ledgers, prior interview artifacts, and relevant upstream work.
2. Inspect the actual working surface for authorized participant access: an active
   conversation, meeting, field session, approved inbox or messaging account, research
   panel, or user-confirmed participant present in the current interaction.
3. Choose `LIVE_EXECUTION` only when execution is requested, the participant or approved
   recruitment channel is real and reachable, and contact or observation is authorized.
4. Choose `PLAN_ONLY` when the user asks only for a plan, no live authorized participant
   access exists, required consent cannot be obtained, or contacting people would exceed
   scope. Write only `.icstack/artifacts/interview-plan.md`, mark every collection item
   `UNPERFORMED`, return `DECISION: UNPERFORMED`, and name the exact access or recruitment
   action required. Do not create session notes, synthesis, quotes, observations, or
   customer evidence.
5. Choose `RECRUITMENT_BLOCKED` only after the plan's attempt cap, deadline, channel mix,
   and eligibility rules have actually been exercised, or after a concrete access
   failure makes further attempts impossible. Record attempts and the exact blocker;
   make no claim about the need from recruitment failure.

## Plan before collection

1. State one decision question and the claims it could support, refine, contradict, or
   leave inconclusive.
2. Define a narrow reachable segment by situation and goal, not by demographic label
   alone. Map every relevant role and recruit across roles and organizations when the
   workflow is organizational.
3. Set a contextual sample boundary and evidence bar before recruiting. Never invent a
   universal interview count. Include repetition criteria, decisive contradictions,
   recruitment attempt cap, deadline, channels, and stop conditions.
4. Define the strongest disconfirming behavior and the current alternatives to probe,
   including manual work, internal processes, delay, abandonment, and doing nothing.
5. Separate planned evidence collection into:
   - `PAST_BEHAVIOR`: specific completed events and switching or purchase history;
   - `CURRENT_BEHAVIOR`: present workflow, use, constraints, and observable actions; and
   - `FUTURE_HYPOTHETICAL`: predictions or intentions that remain weak self-report.
6. Prepare neutral recruitment, eligibility screening, consent, privacy controls, the
   conversation path, and contextual-observation tasks from the playbook.
7. Keep the proposed solution out of recruitment and early discovery questions unless
   the declared task is a separate prototype test. Preserve discovery and evaluation as
   different modes.

## Recruit, screen, and consent

1. Use the approved channel and account. Verify the real sent, delivered, replied, and
   scheduled state; do not report a draft or prepared message as sent.
2. Apply the screener consistently. Record eligible, ineligible, declined, no-response,
   scheduled, completed, and cancelled states without turning them into customer evidence.
3. Avoid coaching candidates toward eligibility. Record relationship, incentive,
   organization, role, and channel biases.
4. Explain the research purpose in neutral terms, voluntary participation, expected
   duration, data use, confidentiality limits, withdrawal right, and incentive.
5. Ask for recording and capture permission separately. If denied, continue with notes
   only when the participant consents to that mode. Store only necessary, redacted data.

## Conduct one important question at a time

1. Ask one short, neutral question, then wait. Follow the participant's concrete detail
   before moving to another topic. Never read a questionnaire as a compound prompt.
2. Begin with a recent event: "Tell me about the last time you tried to <goal>."
3. Reconstruct what happened before, during, and after. Ask who participated, what tools
   or alternatives were used, what was delayed or abandoned, and what consequence
   followed.
4. Ask for present-tense demonstration or walkthrough when safe and practical. Observe
   the work rather than asking the participant to predict it.
5. Probe the goal behind a requested means: remove the proposed feature, clarify vague
   verbs, trace the origin, test prevention versus treatment, ask tolerances, and identify
   the reference point. Allow the stated need to remain unchanged when evidence supports
   it; do not force a clever reframe.
6. Keep purchaser, user, decision-maker, installer or channel, beneficiary, and affected
   stakeholder answers attributed to the correct role.
7. Ask future hypotheticals only after past and current behavior, label them
   `FUTURE_HYPOTHETICAL` and `REPORTED`, and never use them as equivalent proof.
8. Do not introduce the founder's solution unless the declared session phase requires a
   prototype exposure. Mark the transition and do not rewrite pre-exposure answers.

## Observe the real workflow

1. Obtain consent for the setting and capture method. Protect bystanders, credentials,
   private records, and organization-confidential information.
2. Record timestamps or ordered steps, actions, artifacts and tools, handoffs,
   workarounds, delays, errors, interruptions, environmental constraints, alternatives,
   abandonments, and outcomes.
3. Label only directly witnessed behavior as `OBSERVED`. Label the participant's
   explanation of that behavior as `REPORTED`, even when it sounds factual.
4. Label analytical connections as `INFERRED`. Label unverified beliefs or planned
   explanations as `ASSUMED`. Never promote one class into another through synthesis.
5. Record what could not be observed and why. Do not recreate the missing behavior from
   memory, a founder's account, or a plausible scenario.

## Write field notes and ledger entries

1. Write the per-session artifact immediately after each performed session. Preserve raw
   chronology separately from interpretation and later corrections.
2. Use exact quotation marks only for words captured verbatim. Mark paraphrases as
   `REPORTED — PARAPHRASE`. Never polish a paraphrase into a quote.
3. Tag every claim with participant ID, segment, role, organization alias, date, context,
   time orientation, evidence label, source locator, confidence, privacy status,
   contradictions, and next test.
4. Map labels into supported CLI records:
   - record firsthand statements with `icstack evidence add --kind customer-statement`;
   - record directly watched workflow events with `--kind observation` or
     `--kind customer-behavior`;
   - retain `INFERRED` claims in the artifact with premise evidence IDs and explicit
     reasoning; do not add them as evidence or automatically convert them to assumptions;
   - record only testable unverified `ASSUMED` claims with `icstack assumption add`;
   - put the uppercase epistemic label, time orientation, participant ID, role, and
     direction in `--tags`; and
   - use the dated session artifact and heading as `--source`.
5. Capture the returned IDs. If the CLI is unavailable or persistence fails, retain the
   artifact, mark ledger status `NOT_RECORDED`, and report the exact failure. Do not invent
   an ID or edit `.icstack/evidence.jsonl` or `.icstack/assumptions.jsonl` manually.

## Synthesize without inflating the sample

1. Synthesize only performed sessions whose provenance and consent status are known.
2. Compare evidence by claim, role, organization, context, and time orientation. Write
   bounded counts such as "3 of 5 sampled users"; never write "customers want" unless a
   separate representative design justifies that population claim.
3. Preserve supporting evidence, contradictions, negative cases, surprises, unexplored
   roles, recruitment and survivorship bias, unavailable observation, and unknowns.
4. Reconstruct the current-state workflow from cited `OBSERVED` and `REPORTED` entries.
   Keep desired outcomes and proposed solutions separate.
5. Apply the predeclared evidence bar without moving it after seeing results. Treat
   repetition as a stop within this sample, not proof of population prevalence.
6. Issue one owned classification and explain its scope. Do not pass Gate B unless the
   named reachable segment, meaningful actual or intense need, obtainable direct
   observation or concrete past behavior, current alternatives and limitations, and
   retained contradictions meet the predeclared bar.

## Stop condition

Stop collection when the predeclared sample or evidence bar is reached, documented
repetition makes another same-profile session low-value, a decisive contradiction
resolves the owned question, the recruitment failure rule fires, consent or safety
requires stopping, or the time and cost cap is exhausted. Do not continue merely to
reach a pleasing number. Do not ask more questions once the decisive evidence is clear.

## Handoff contract

Select exactly one next specialist:

- after Interviews itself executes a registered experiment, send its exact ID, locked
  plan revision, raw results, session locators, consent-safe traces, and deviations to
  `$unleash-measure`; this route takes priority over synthesis routes for the current
  handoff;
- send need and consequence evidence IDs to `$unleash-needs`;
- send current-workflow and alternative evidence to `$unleash-alternatives`;
- send customer-valued comparison dimensions to `$unleash-advantage`; or
- send the highest-impact unresolved assumption to `$unleash-experiment`.

Planning, recruiting, screening, consent, dry runs, and prototype preparation do not
start a registered experiment. At the first real protocol exposure, run `icstack
experiment start <id>` exactly once and preserve the returned record. Do not score or
terminalize it; `$unleash-measure` owns that decision from the raw bundle.

For a completed synthesis, run `icstack handoff check --from unleash-interviews --to
<next-skill> --artifact .icstack/artifacts/interview-synthesis.md --headings "#
Interview Synthesis,## Status and input lineage,## Owned decision,##
Claim-by-evidence matrix,## Current-state workflow,## Contradictions, negative
cases, and surprises,## Sample limits and validity threats,## Decision, next action,
and handoff"`. For a plan-only stop, use `.icstack/artifacts/interview-plan.md` and
the exact plan headings defined in the playbook. Then run `icstack validate`. Fix
owned-artifact failures; report unrelated failures without changing another
specialist's work. Never create the canonical six-way venture decision; route any
supported strategic implication to `$unleash-decision`.

Return exactly:

```text
STATUS: DONE | DONE_WITH_CONCERNS | BLOCKED | NEEDS_CONTEXT
DECISION: <owned classification, sample and context, or why none is justified>
EVIDENCE: <strongest supporting and conflicting evidence IDs and artifact paths>
OPEN ASSUMPTIONS: <IDs and tests, or none>
NEXT ACTION: <one concrete action, one owner, and one observable completion condition>
HANDOFF: <one next specialist, exact artifact, evidence IDs, requested decision, and acceptance condition>
```
