# Customer Interview and Observation Playbook

Use this playbook to create the plan, conduct and document real sessions, append
evidence, synthesize a bounded sample, and close the handoff. Preserve every heading
that a template marks as required. Adapt wording to the venture without weakening the
evidence, consent, role, time-orientation, or stop rules.

## Contents

1. Artifact and identity rules
2. Interview plan template
3. Recruitment and screener protocol
4. Consent protocol
5. One-question conversation path
6. Contextual observation protocol
7. Per-session field-note template
8. Evidence classification and ledger mapping
9. Synthesis template
10. Recruitment failure and stop rules
11. Handoff and acceptance checks

## 1. Artifact and identity rules

Use stable opaque participant IDs such as `P-001`. Keep names, emails, organizations,
and contact details out of research artifacts unless strictly necessary and approved.
Store any required identity key in the host's approved restricted system, not beside
the research notes.

Use the project-local canonical paths:

```text
.icstack/artifacts/interview-plan.md
.icstack/artifacts/interview-<YYYY-MM-DD>-<participant-id>.md
.icstack/artifacts/interview-synthesis.md
.icstack/evidence.jsonl
.icstack/assumptions.jsonl
.icstack/handoffs.jsonl
```

Treat the first three as the physical equivalents of the logical contract
`research/interview-plan.md`, `research/interviews/<date>-<participant-id>.md`, and
`research/interview-synthesis.md`. Keep raw session artifacts immutable. Append a dated
correction that points to the original claim instead of silently rewriting notes.

Use `icstack context --json` before writing. Use CLI commands to append canonical
records. Never create a second venture tree or hand-edit JSONL ledgers.

## 2. Interview plan template

Write `.icstack/artifacts/interview-plan.md` with these required headings:

```markdown
# Interview Plan

## Status
Mode: PLAN_ONLY | LIVE_EXECUTION
Collection status: UNPERFORMED | RECRUITING | IN_PROGRESS | COMPLETE | BLOCKED
Research owner:
Created or revised at:
Input artifact versions and evidence IDs:

## Decision and claim
Opportunity or need ID:
Owned decision question:
Primary claim:
What would support it:
What would contradict it:
What would remain inconclusive:
Downstream decision this evidence informs:

## Segment, context, and role map
Reachable segment and qualifying situation:
Organizations or contexts in scope:
Purchaser:
User:
Decision-maker or approver:
Installer, channel, or operator:
Beneficiary:
Affected stakeholder:
Role overlaps and conflicts:
Roles intentionally missing and why:

## Sample and evidence boundary
Sample boundary by role, organization, and context:
Why this boundary fits the decision:
Predeclared evidence bar:
Required past-behavior evidence:
Required current behavior or observation:
Treatment of future hypotheticals:
Decisive contradiction:
Repetition rule:
Time and cost cap:
Limits on generalization:

## Recruitment and screening
Approved channel and account:
Outreach authority:
Eligibility criteria:
Exclusion criteria:
Incentive and terms:
Attempt cap and deadline:
Channel mix:
Recruitment-state log locator:
Selection and relationship biases:

## Consent and privacy
Purpose disclosure:
Voluntary participation and withdrawal:
Data use and retention:
Confidentiality limits:
Recording or capture permission:
Quote attribution permission:
Sensitive-data exclusions and redaction:

## Guide and observation
Opening question:
Past-behavior topics:
Current-workflow topics:
Observation task and context:
Goal and role probes:
Alternative and consequence probes:
Future-hypothetical topics, if any:
Prototype transition, if any:

## Artifacts and ledger plan
Per-session artifact pattern:
Synthesis path:
Evidence commands and source locators:
Assumptions to test:

## Stop conditions
Evidence or sample boundary reached:
Documented repetition:
Decisive contradiction:
Recruitment failure:
Consent, privacy, safety, time, or cost stop:

## Unperformed work and next action
Unperformed collection items:
Exact blocker, if any:
Next action:
Owner:
Completion condition:
```

For `PLAN_ONLY`, fill the plan honestly, mark all collection items `UNPERFORMED`, and
stop. Do not create a session or synthesis artifact as a placeholder.

## 3. Recruitment and screener protocol

Use a neutral invitation:

```text
We are researching how [role] currently handles [situation or goal]. This is a
research conversation, not a sales call. We would like to hear about a recent real
example and, if you are comfortable, watch part of the current workflow. The session
takes about [duration]. Participation is voluntary. [State incentive and data use.]
Would you like to review the eligibility and consent details?
```

Ask screener items one at a time during a live exchange. Do not reveal the qualifying
answer before receiving it. Screen for:

- recent firsthand performance of the target activity and recency window;
- the exact context in which the activity occurred;
- the participant's real role: purchaser, user, decision-maker, installer, channel,
  beneficiary, or affected stakeholder;
- actual involvement with current alternatives, including doing nothing;
- organization and workflow scope needed for role diversity;
- conflicts, relationship to the team, incentive dependence, or expertise bias;
- ability and permission to discuss or demonstrate the workflow safely; and
- scheduling, accessibility, language, and consent requirements.

Maintain operational recruitment states separately from customer evidence:

```text
identified -> invited -> delivered -> replied -> screened -> eligible/ineligible
-> scheduled -> consented -> completed/cancelled/no-show/withdrew
```

Verify each state on the real channel. Never convert a prepared message into `invited`,
a scheduled meeting into `completed`, or a nonresponse into evidence about the need.

## 4. Consent protocol

Before substantive questions, disclose one item at a time and obtain an affirmative
answer where required:

1. State the neutral research purpose and researcher identity.
2. State the expected duration, activities, incentive, and foreseeable sensitivity.
3. Explain voluntary participation, skipping questions, pausing, and withdrawal.
4. Explain who will access notes, how data will be used, and retention or deletion.
5. Explain confidentiality and its limits.
6. Obtain consent to participate.
7. Request recording, screenshots, photography, screen sharing, or bystander capture
   separately. Default each capture type to denied until explicitly granted.
8. Request attributed quotation separately from permission to take research notes.

Record the exact status, time, method, scope, and restrictions. Do not record if
permission is ambiguous. On withdrawal, stop the session and follow the promised
retention or deletion policy; do not keep using withdrawn material.

## 5. One-question conversation path

Use the topics as a branching path, not as a questionnaire to recite. Ask one question,
listen, and select the next question from the evidence just received.

Start with concrete past behavior:

1. "Tell me about the last time you tried to [achieve the goal]."
2. "What happened first?"
3. "What did you do next?"
4. "What made that step difficult?"
5. "What did you use or do instead?"
6. "What happened because of that?"

Move to the current workflow:

1. "Would you walk me through how you handle it today?"
2. "Who else takes part at this step?"
3. "What tool, workaround, delay, or handoff happens here?"
4. "What does this cost in time, money, risk, effort, or missed outcome?"
5. "When does doing nothing become preferable?"

Probe the goal behind a stated means:

- Remove the means: "If [requested feature] did not exist, what outcome would still
  matter?"
- Clarify a verb: "What would 'monitor' let you see or do?"
- Trace origin: "What caused the situation that required this step?"
- Test prevention: "What would prevent the need for this repair?"
- Clarify tolerance: "How much waiting or setup happened in the last case?"
- Identify reference point: "Compared with what state or location?"
- Separate roles: "Who uses it?" Then ask separately, "Who approves it?"

Use neutral follow-ups such as "What happened?", "Can you give a recent example?",
"How did you decide?", and "What did you do instead?" Avoid "Wouldn't it be useful
if...", "How much do you love...", "Would you pay for...", and questions that disclose
the desired answer.

Ask a future hypothetical only when the decision truly needs it. Introduce it as a
prediction, record it as `REPORTED` plus `FUTURE_HYPOTHETICAL`, and compare it with past
and current behavior instead of treating it as commitment.

## 6. Contextual observation protocol

Observe a real task in the natural context when lawful, safe, practical, and consented.
For remote research, treat a live screen share or participant-controlled walkthrough as
observation only for behavior actually witnessed. Treat a verbal reconstruction as
`REPORTED`, not `OBSERVED`.

Capture an ordered trace:

```text
time or step | actor and role | directly seen action | tool or artifact | handoff
| delay or error | workaround or alternative | context constraint | outcome
```

Record interruptions, abandoned attempts, manual work, duplicate entry, waiting,
verification, escalation, error recovery, environmental limitations, and relevant
before-and-after activity. Record where the observer, recording setup, prototype, or
researcher intervention may have changed behavior.

Do not ask a participant to expose credentials, protected records, third-party personal
data, confidential company content, unsafe acts, or illegal behavior. Pause and redact
when unexpected sensitive information appears.

## 7. Per-session field-note template

Write one `.icstack/artifacts/interview-<YYYY-MM-DD>-<participant-id>.md` per performed
session with these required headings:

```markdown
# Customer Research Session

## Session identity and consent
Session ID:
Date, start, end, and timezone:
Participant ID, segment, role, and organization alias:
Method and context:
Researcher and note taker:
Relationship or incentive bias:
Participation consent:
Recording or capture permissions:
Quote-attribution permission:
Privacy restrictions and redactions:

## Research question and method
Opportunity or need ID:
Plan version:
Research question:
Mode: generative | critical | mixed
Observation performed: yes | no
Observation unavailable reason:

## Chronological field notes
<time/step, speaker or actor, exact event, initial evidence label, time orientation>

## PAST_BEHAVIOR
<specific completed events, alternatives, switching, purchases, consequences>

## CURRENT_BEHAVIOR
<present workflow, actual use, constraints, and witnessed actions>

## FUTURE_HYPOTHETICAL
<predictions or intentions; never merge into behavior evidence>

## OBSERVED
<directly witnessed actions only, with time and context>

## REPORTED
<verbatim quotes or labeled paraphrases, attributed to role>

## Current-state workflow and alternatives
<steps, actors, tools, handoffs, workarounds, delay, abandonment, doing nothing>

## Goals, gap, and consequences
<preferred state, magnitude or tolerance, timing, frequency, intensity, cost, risk>

## Role map
<purchaser, user, decision-maker, installer/channel, beneficiary, affected stakeholder>

## INFERRED
<reasoning from cited observations or reports; do not state as fact>

## ASSUMED and UNKNOWN
<unverified claim, risk, disconfirming test, owner>

## Contradictions and surprises
<within-session conflict, prior-belief conflict, unexpected evidence>

## Evidence ledger entries
<CLI command result, evidence ID, label, time orientation, source heading, privacy>

## Session-level classification and follow-up
Classification: SUPPORTED_WITHIN_SAMPLE | REFINED | CONTRADICTED | INCONCLUSIVE
Scope-limited rationale:
Strongest counterevidence:
Follow-up test:
Artifact corrections or updates:
```

Preserve exact words in quotation marks only when captured verbatim. Use
`REPORTED - PARAPHRASE` for reconstructed meaning. Do not fill an empty heading with
plausible content; write `NOT_OBTAINED` and the reason.

## 8. Evidence classification and ledger mapping

Keep the global epistemic label visible even when the CLI kind is more specific:

| Label | Meaning | CLI persistence |
|---|---|---|
| `OBSERVED` | Directly watched behavior with date and context | `--kind observation` or `customer-behavior` |
| `REPORTED` | Participant's words, account, or prediction | `--kind customer-statement` |
| `INFERRED` | Researcher's reasoned interpretation | Retain in the artifact with premise evidence IDs and explicit reasoning; do not persist as evidence |
| `ASSUMED` | Unverified belief required to proceed | `icstack assumption add` |
| `MEASURED` | Count or calculation with method and denominator | Closest supported evidence kind, method in claim/source, `measured` tag |
| `SOURCED` | Current external source rather than participant evidence | Relevant supported source kind and `sourced` tag |
| `UNKNOWN` | Material missing information | Artifact unknown plus assumption/test when decision-relevant |

Map time orientation independently:

| Orientation | Include | Never imply |
|---|---|---|
| `PAST_BEHAVIOR` | A specific completed event and its consequences | That it still occurs now without checking |
| `CURRENT_BEHAVIOR` | Present use or behavior, preferably witnessed | Population prevalence |
| `FUTURE_HYPOTHETICAL` | Forecast, preference, or intention | Use, purchase, switching, or commitment |

Use commands shaped like:

```bash
icstack evidence add --kind customer-statement --claim "<bounded participant report>" --source ".icstack/artifacts/interview-<date>-<participant-id>.md#reported" --strength <weak|moderate|strong> --tags reported,<time-orientation>,<participant-id>,<role>,supports|contradicts
icstack evidence add --kind customer-behavior --claim "<directly watched action>" --source ".icstack/artifacts/interview-<date>-<participant-id>.md#observed" --strength <weak|moderate|strong> --tags observed,current-behavior,<participant-id>,<role>,supports|contradicts
icstack assumption add --statement "<inference or unverified belief>" --risk <low|medium|high> --test "<smallest disconfirming action>"
```

Use `observation` for a directly witnessed contextual fact and `customer-behavior` for
a directly witnessed participant action. Choose strength from evidentiary quality, not
whether the result favors the idea. Keep an inference in the artifact; if it exposes a
separate testable unverified belief, word that belief as an `ASSUMED` claim and add only
that belief with `icstack assumption add`. Never generate or guess the returned ID.

## 9. Synthesis template

Create `.icstack/artifacts/interview-synthesis.md` only after at least one real session.
Use these required headings:

```markdown
# Interview Synthesis

## Status and input lineage
Research status:
Plan version:
Session artifact paths:
Performed session count by role, organization, and context:
Excluded or withdrawn sessions and treatment:
Ledger persistence and validation status:

## Owned decision
Decision question:
Classification: SUPPORTED_WITHIN_SAMPLE | REFINED | CONTRADICTED | INCONCLUSIVE
Named sample and context:
Predeclared evidence bar result:
Gate B contribution: PASS | CONDITIONAL | FAIL | BLOCKED
Scope-limited rationale:

## Claim-by-evidence matrix
| Claim ID | Claim | Role/context | PAST | CURRENT | FUTURE | OBSERVED | REPORTED | Against | Status |

## Current-state workflow
<ordered steps with evidence IDs, roles, tools, alternatives, failures, consequences>

## Goals, gaps, and customer-valued dimensions
<separate participant goals from requested means and researcher interpretations>

## Roles and decision system
<purchaser, user, decision-maker, installer/channel, beneficiary, affected stakeholders>

## Alternatives and consequences
<products, services, manual work, internal process, delay, abandonment, doing nothing>

## Contradictions, negative cases, and surprises
<retain every material conflict and unexpected result with IDs>

## Sample limits and validity threats
<selection, relationship, incentive, observer, recruitment, role, context, organization,
survivorship, recall, social-desirability, and missing-observation limits>

## INFERRED, ASSUMED, and UNKNOWN
<each item, cited basis, risk, smallest disconfirming test, owner>

## Decision, next action, and handoff
STATUS:
DECISION:
EVIDENCE:
OPEN ASSUMPTIONS:
NEXT ACTION:
HANDOFF:
```

Report bounded distributions exactly: "2 of 4 sampled purchasers reported..." Preserve
role and context differences even when they prevent a clean theme. Do not call a theme
representative, prevalent, validated, or saturated beyond the declared sample design.

## 10. Recruitment failure and stop rules

Predeclare all numbers and deadlines in the plan; derive them from decision value,
access, risk, and budget rather than from a universal interview-count rule.

Stop and mark `RECRUITMENT_BLOCKED` when:

- the approved attempt cap and deadline expire with insufficient eligible participants;
- all approved channels fail or access is revoked;
- required roles or organizations cannot be reached within scope;
- privacy, legal, safety, or consent requirements prohibit the needed method; or
- channel evidence shows a specific deliverability, identity, incentive, or eligibility
  blocker that cannot be corrected within authority.

Record attempted channels, actual operational states, eligible count, missing roles,
known blocker, likely bias, plan deviations, and one exact corrective action. Do not
infer lack of need, demand, interest, or prevalence from nonresponse or ineligibility.

Stop a live session immediately on withdrawal, distress, safety risk, unauthorized data
exposure, or loss of recording or observation permission. Preserve only what the consent
and retention agreement permits.

Stop collection when the predeclared bar or boundary is met, a decisive contradiction
answers the research question, or documented repetition makes the next same-profile
session lower-value than a role-diverse or disconfirming test. Label repetition as a
sample-local stop, never as proof of population saturation.

## 11. Handoff and acceptance checks

Choose one handoff according to the next decision:

| Recipient | Send | Ask it to decide |
|---|---|---|
| `$unleash-needs` | Need, consequence, goal, contradiction, and scope evidence IDs | Refine, support, reject, or retest the need claim |
| `$unleash-alternatives` | Cited current workflow, workarounds, status quo, and switching evidence | Determine the real substitute set and its limitations |
| `$unleash-advantage` | Customer-valued dimensions and role/context differences | Test a relative advantage claim |
| `$unleash-experiment` | Highest-impact unresolved assumption and validity threat | Design the smallest discriminating experiment |

For an executed study, validate the synthesis handoff:

```bash
icstack handoff check --from unleash-interviews --to <next-skill> --artifact .icstack/artifacts/interview-synthesis.md --headings "# Interview Synthesis,## Status and input lineage,## Owned decision,## Claim-by-evidence matrix,## Current-state workflow,## Contradictions, negative cases, and surprises,## Sample limits and validity threats,## Decision, next action, and handoff"
icstack validate
```

For `UNPERFORMED` or `RECRUITMENT_BLOCKED`, validate the plan handoff instead:

```bash
icstack handoff check --from unleash-interviews --to <next-skill> --artifact .icstack/artifacts/interview-plan.md --headings "# Interview Plan,## Status,## Decision and claim,## Segment, context, and role map,## Sample and evidence boundary,## Recruitment and screening,## Consent and privacy,## Guide and observation,## Stop conditions,## Unperformed work and next action"
icstack validate
```

Accept completion only when:

1. The plan predates collection and contains an evidence bar and stop rules.
2. Every claimed session has a real participant, consent status, date, context, and raw
   note artifact.
3. Every quote is verbatim or explicitly marked as a paraphrase.
4. `OBSERVED`, `REPORTED`, `INFERRED`, and `ASSUMED` remain distinct.
5. Past behavior, current behavior, and future hypotheticals remain separate.
6. Purchaser, user, decision-maker, and affected stakeholders remain visible.
7. Contradictions, surprises, missing roles, and sample limits remain in the synthesis.
8. No claim extends beyond the performed sample.
9. Evidence and assumption IDs come from successful CLI output, or persistence is marked
   `NOT_RECORDED` with the exact failure.
10. One owned classification, one real next action, one owner, one observable completion
    condition, and one next specialist close the workflow.
