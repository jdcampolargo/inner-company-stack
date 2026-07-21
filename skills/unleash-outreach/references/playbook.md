# Unleash Outreach Playbook

Use this reference to execute one auditable outreach batch. Keep outreach tied to
one defined customer or relationship audience, one evidenced reason to contact,
one approved message class, and one decision-changing outcome. Treat a public
contact path as research evidence, not recipient consent.

## Contents

1. Outreach modes and entry gates
2. Canonical state and CLI use
3. Authorization and consent record
4. Outreach plan template
5. Lead table and eligibility rules
6. Contact research procedure
7. Message-evidence map and patterns
8. Execution preflight
9. Activity event contract
10. Follow-up rules
11. Objection and learning taxonomy
12. Measurement definitions
13. Failure and rejection matrix
14. Closure and handoff
15. Final audit

## 1. Outreach modes and entry gates

Select one primary purpose. Do not blend purposes to make a response more likely.

| Mode | Required upstream input | Truthful CTA | Do not do |
|---|---|---|---|
| `customer_sales` | Defined customer and need, usable offer, supported advantage, price or commitment, delivery readiness | Buy, start a paid test, book a product conversation, or decline | Hide the commercial purpose or promise untested capability |
| `customer_research` | Research question, participant criteria, consent plan, interview protocol | Agree to a defined interview or observation | Turn the session into an undisclosed sales call or count participation as demand |
| `partner_or_channel` | Mutual value hypothesis, responsibilities, constraints, commercial unknowns | Explore a scoped pilot or terms discussion | Promise exclusivity, economics, data access, or delivery authority that is not approved |
| `influencer_or_media_feedback` | Exact audience overlap, inspected work, mature-enough MVS, supported claims | Review, test, or discuss a specific claim | Ask for praise, imply endorsement, or promise to build requested features |
| `investor_relationship` | Capital-readiness input, relevant public thesis, auditable milestone, no prohibited solicitation | Exchange domain knowledge or begin a relationship | Offer securities, publish an aspirational milestone, or treat fundraising as traction |

Use `DRAFT_ONLY` unless an authorization record passes every execution gate. For
investor work, cultivate relevance before a formal raise. Describe achieved
milestones with evidence; do not publicize a prospective milestone unless it has
an auditable definition, strong delivery evidence, accepted credibility risk, and
specialist approval.

Reject the upstream handoff when any required item is missing:

- a reachable audience and relevant situation;
- an evidence-linked purpose, need, or relationship basis;
- a supported claim and one clear CTA;
- an offer or research request the organization can actually fulfill;
- an outcome that can change a decision;
- for live customer acquisition, functioning ordering, payment where relevant,
  onboarding, delivery, support, measurement, and rollback paths.

## 2. Canonical state and CLI use

Use the per-repository tree:

```text
.icstack/
  project.json
  evidence.jsonl
  assumptions.jsonl
  experiments.jsonl
  decisions.jsonl
  handoffs.jsonl
  artifacts/
    sales-outreach-plan.md
    sales-leads.csv
    sales-activity.jsonl
```

Load current state before asking or writing:

```text
icstack project-root
icstack context --json
icstack status --json
icstack artifact list
```

Write the three outreach artifacts directly under `.icstack/artifacts/`. The
current project does not define an outreach artifact template, so do not call
`icstack artifact create` for these filenames unless a future installed version
explicitly supplies a matching type.

Use supported commands to preserve shared state:

```text
icstack evidence add --kind market-source --claim "<dated contact or relevance fact>" --source "<URL, CRM locator, or artifact path>" --strength moderate --tags sourced,outreach,<batch-id>,<lead-id>
icstack assumption add --statement "<unverified outreach belief>" --risk <low|medium|high> --test "<specific test>"
icstack experiment start <experiment-id>
```

Use the start command only for an experiment already precommitted and registered by
`$unleash-experiment`, and only at the first real exposure executed by outreach. If
no matching ID exists, send one handoff to `$unleash-experiment` before exposure.
Outreach never registers or terminalizes an experiment. Preserve raw results and
send one result handoff to `$unleash-measure`, which owns scoring and completion or
cancellation.

Choose only supported evidence kinds: `observation`, `customer-statement`,
`customer-behavior`, `transaction`, `market-source`, `competitor-source`,
`experiment-result`, `product-telemetry`, `repository-fact`, or `artifact`.
Carry `OBSERVED`, `MEASURED`, `REPORTED`, `SOURCED`, `INFERRED`, `ASSUMED`, or
`UNKNOWN` in tags or the artifact because the CLI evidence kind and epistemic label
serve different purposes.

Keep `DRAFT_ONLY`, `HOLD_BATCH`, and other operational batch states in the owned
artifact. Strategic records accept only `continue`, `narrow`, `redesign`,
`run-another-experiment`, `pivot`, or `stop` and belong to `$unleash-decision`.

## 3. Authorization and consent record

Store this record in `sales-outreach-plan.md` before any external action:

```yaml
batch_id: ob-YYYYMMDD-NNN
mode: DRAFT_ONLY | AUTHORIZED_EXECUTION
purpose: customer_sales | customer_research | partner_or_channel | influencer_or_media_feedback | investor_relationship
requested_by: ""
authorization_evidence_id: "" # required for execution
authorized_at: ""             # ISO timestamp
expires_at: ""                # ISO timestamp or explicit end condition
sender:
  account_identifier: ""      # safe account alias, not a secret
  display_identity: ""
  identity_verified_on_surface: false
channels: []                   # email, professional_dm, contact_form, phone
audience:
  definition: ""
  allowed_lead_ids: []         # use IDs, a tightly bounded definition, or both
  excluded_groups: []
message:
  class: ""                    # sale, interview, partner, feedback, relationship
  version: ""
  offer_version: ""
  call_to_action: ""
allowed_actions:
  prepare: true
  schedule: false
  send_or_submit: false
  place_call: false
  automated_followup: false
limits:
  initial_contact_cap: 0
  followup_cap_per_lead: 0
  total_external_action_cap: 0
  send_window_start: ""
  send_window_end: ""
recipient_permission:
  basis_or_status: ""
  jurisdiction_and_channel_review: ""
  primary_source_or_policy_locator: ""
  checked_at: ""
  professional_review_required: false
suppression:
  source: ""
  checked_at: ""
recording:
  allowed: false
  consent_and_rule_evidence: []
prohibited_actions: []
```

Validate these rules:

1. Treat `DRAFT_ONLY` as the default and safe fallback.
2. Require `authorization_evidence_id`, verified sender, final message version,
   recipients, channel, cap, window, and allowed action for execution.
3. Treat user authorization as authority for the agent to act. Treat recipient
   permission, law, platform policy, and appropriateness as a separate gate.
4. Invalidate authorization when the sender, audience, channel, purpose, offer,
   material claim, CTA, message version, cap, follow-up plan, or time window changes.
5. Never infer a follow-up authorization from an initial-send authorization.
6. Never infer a call-recording authorization from permission to place a call.
7. Let suppression and opt-out status override the batch authorization.
8. Treat a user-requested draft-only batch as complete when its evidence-backed
   drafts and prepared records are complete. Do not call the requested drafting
   work blocked merely because future execution fields remain unresolved.

## 4. Outreach plan template

Write `.icstack/artifacts/sales-outreach-plan.md` with these exact headings:

```markdown
# Outreach Plan

## Input lineage
- Batch ID:
- Opportunity/customer/relationship ID:
- Upstream artifacts and versions:
- Evidence IDs:
- Assumption IDs:
- Experiment ID:

## Owned decision
- Decision: EXECUTE_BATCH | DRAFT_ONLY | HOLD_BATCH | STOP_BATCH | REJECT_HANDOFF
- Reason:
- Decision timestamp:

## Batch contract
- Purpose and decision informed:
- Exact audience and situation:
- Need or relevance hypothesis:
- Supported advantage or mutual value:
- Offer, price or commitment, and CTA:
- Channel and message version:
- Initial cap, follow-up cap, and time box:
- Primary outcome and denominator:
- Pass threshold:
- Pause threshold:
- Failure threshold:
- Operational stop conditions:
- Capacity and delivery guardrails:

## Authorization and consent
<authorization record and review notes>

## Audience and lead criteria
- Inclusion criteria:
- Rejection criteria:
- Suppression sources:
- Prior-touch rules:
- Initial-customer weighting and limits:

## Message evidence map
<full precise claim, evidence IDs, prohibited claims, and variant logic>

## Messages and scripts
<message versions, per-lead personalization, call/interview script, follow-ups>

## Execution log summary
<raw event counts, timestamps, reconciliation status, and missing data>

## Objections alternatives and learning
<coded response evidence, contradictions, new alternatives, defects, and unknowns>

## Workflow close
<STATUS, DECISION, EVIDENCE, NEXT ACTION, and HANDOFF>
```

Predeclare the metric and thresholds. Do not use a universal response benchmark.
Base the cap on delivery capacity, economics, legal/platform constraints, and how
many observations are needed to change the next decision. If variants are used,
change one material dimension at a time and assign leads before observing outcomes.

## 5. Lead table and eligibility rules

Use this header for `.icstack/artifacts/sales-leads.csv`:

```text
lead_id,batch_id,organization,person_name,role,channel,contact_locator,contact_source,contact_source_type,source_accessed_at,audience_fit,audience_fit_evidence_ids,need_or_trigger,need_or_trigger_label,need_or_trigger_evidence_ids,why_this_person,personalization_summary,personalization_evidence_ids,permission_or_basis,compliance_review,suppression_status,prior_touch_status,message_version,variant,eligibility,rejection_reason,latest_event,latest_event_at,followup_due_at,privacy_notes
```

Use a CRM ID, provider record ID, or redacted locator when raw personal contact
details are not needed in the artifact. Never store credentials, session tokens,
private inbox contents, unnecessary personal attributes, or sensitive details used
only to manipulate the recipient.

Assign eligibility only after all gates pass:

- `ELIGIBLE`: identity, role, target fit, relevant context, source, contact path,
  permission/compliance review, suppression, prior touch, personalization, message
  version, and authorization scope all pass.
- `HOLD`: a required fact is unknown, stale, conflicting, or awaiting review.
- `REJECTED`: the lead does not fit, the source is unreliable, the path is invalid,
  the message would be misleading, or the contact is outside the approved scope.
- `SUPPRESSED`: opt-out, do-not-contact instruction, relationship constraint, prior
  refusal, hard bounce policy, or another binding exclusion applies.

Never promote `HOLD` to `ELIGIBLE` to reach the batch cap. Preserve the rejection
reason and source so the lead is not rediscovered as new later.

For initial customers, score only from evidence and set weights before ranking:

```text
need fit | expected customer value | success probability | learning value
support load | relationship risk | revenue value | potential reference value
```

Use reference value only after fit and success probability pass minimums. A
prestigious but poor-fit, high-support prospect can create bad evidence and harm
reputation. Never assume permission to use a customer as a reference.

## 6. Contact research procedure

1. Start from the exact audience and circumstance, not a volume target.
2. Search current official organization pages, public professional profiles,
   authorized CRM or inbox records, referral notes, association directories, and
   other legitimate sources.
3. Open the strongest result and inspect it. A search-result snippet is not enough.
4. Verify person or organization identity, current role, relevant responsibility,
   location or jurisdiction when material, source date, and contact path.
5. Find one fact that changes why this recipient is relevant now. Record its URL or
   authorized locator and access date.
6. Check prior messages, replies, opt-outs, bounces, duplicate identities, and
   relationship constraints before qualifying.
7. Cross-check a material fact when it comes from an aggregator, stale page, or
   ambiguous identity. Prefer the organization's source for current role and path.
8. Mark unconfirmed information `UNKNOWN` or `ASSUMED`. Phrase inferred need as a
   question in the message.
9. Reject guessed email patterns, manufactured referrals, purchased lists with
   unclear rights, access obtained by evading controls, and contact paths outside
   platform rules.
10. When tools are unavailable, keep the row on `HOLD: UNVERIFIED` and specify the
    exact source or system another operator must inspect.

Research can establish relevance and a reachable path. It cannot establish demand,
consent, or purchase intent by itself.

## 7. Message-evidence map and patterns

Build this map before writing concise copy:

```yaml
recipient_or_audience: ""
source_backed_relevance:
  claim: ""
  evidence_ids: []
  source_locators: []
need_or_relationship_hypothesis:
  statement: ""
  label: REPORTED | SOURCED | INFERRED | ASSUMED | UNKNOWN
current_alternative: ""
supported_advantage_or_mutual_value:
  claim: ""
  evidence_ids: []
expected_outcome:
  claim: ""
  evidence_ids: []
offer_or_request: ""
price_discount_or_commitment: ""
call_to_action: ""
approved_public_claims: []
prohibited_or_unproven_claims: []
```

Use this construction sequence:

1. State the full causal truth with the customer, need or relevance, alternative,
   supported advantage, outcome, offer, and CTA.
2. Remove internal detail and repetition without deleting the causal link.
3. Add only source-backed personalization that changes relevance.
4. Convert an inferred pain point into a question.
5. Render the final message exactly as the recipient will see it.
6. Test comprehension and belief with authorized representatives when needed.

Use adaptable patterns, not canned claims.

### Customer sales or paid pilot

```text
Subject: <specific context or outcome, without hype>

Hi <name>,

<One source-backed reason this is relevant to this person now.>

<State a confirmed need, or ask whether an inferred need occurs.> We have
<approved mechanism or advantage> for <supported outcome>. <Give the honest offer,
price or test terms, and important limitation.>

Would you <one concrete next action>?

<Truthful sender identity and any required preference or opt-out language.>
```

### Customer research

```text
Hi <name>,

I am researching <specific workflow or need> for <truthful affiliation>. Your role
appears relevant because <source-backed fact>. I am asking about what happens now,
not seeking praise for a predetermined solution.

Would you be willing to <defined interview or observation, duration, and conditions>?
<State recording, data, compensation, and follow-up terms when applicable.>
```

### Partner, influencer, or media feedback

```text
Hi <name>,

Your work on <specific inspected subject> reaches or informs <exact shared audience>.
We are testing <supported narrow claim> for <customer and need>. <State why the MVS
is ready enough to deserve attention and what is still provisional.>

Would you <review, test, or discuss one precise question>? There is no expectation
of endorsement, and we will not quote or identify you without separate consent.
```

### Investor relationship cultivation

```text
Hi <name>,

Your published focus on <specific inspected thesis> overlaps our work on <defined
customer need>. We have <one achieved, auditable milestone> and learned <one
non-obvious fact that may be useful to this person's work>.

Would a short exchange on <specific domain question> be useful? This message does
not offer securities or ask for a commitment.
```

Use an investor message only after capital and risk inputs establish its purpose.
Do not turn a relationship note into an unreviewed solicitation.

### Follow-up

```text
Hi <name>,

One relevant addition since my last note: <new evidence, clarification, or answer>.
If <CTA> is not useful, I will close the loop after this message.
```

Do not claim scarcity, deadline, social proof, customer results, or urgency without
current evidence. Do not say “I loved your work” unless the work was inspected and
the statement is sincere and specific. Do not mention sensitive personal facts
merely because they are public.

### Call or live-message script

Use this sequence:

1. State identity and organization.
2. State the source-backed reason for the contact.
3. Ask permission to continue the conversation now.
4. Ask about current behavior before asserting an inferred pain.
5. Present the offer or request in approved language.
6. Ask for one next action and confirm the recipient's response.
7. State follow-up and data-use terms.
8. Do not record unless authorization, recipient consent, and current applicable
   rules are established before recording begins.

A contact-form submission is an external message and uses the same authorization,
rendering, evidence, and activity rules as email or direct messaging.

## 8. Execution preflight

Complete every check before the first external action:

- [ ] The authorization record is complete, current, and specific to this version.
- [ ] The real signed-in account and sender identity match the authorization.
- [ ] Every recipient is `ELIGIBLE` and inside the audience or lead-ID scope.
- [ ] Suppression, opt-out, hard-bounce, prior-touch, and duplicate checks passed.
- [ ] Recipient permission, current law, platform policy, and professional-review
      requirements are resolved for the channel and jurisdiction.
- [ ] The final rendered subject, body, sender, recipient, links, attachments, CTA,
      identity, and preference/opt-out content were inspected.
- [ ] Each personalization statement has a source and still reflects current facts.
- [ ] Public claims do not exceed product evidence or launch approval.
- [ ] The offer, price, discount, delivery date, and capacity match approved state.
- [ ] The initial and follow-up caps, time window, and stop rules are visible.
- [ ] Instrumentation can distinguish all required activity and outcome events.
- [ ] Ordering, payment, onboarding, delivery, support, and failure escalation can
      handle the approved batch.

On any failure, remain in `DRAFT_ONLY` or set `HOLD_BATCH`. Do not switch accounts,
channels, lists, message versions, or offers to get around the failed check.

## 9. Activity event contract

Append one JSON object per event to
`.icstack/artifacts/sales-activity.jsonl`. Never edit or delete a prior event. If
an event is wrong, append a `correction` event with `supersedes_event_id` and the
correct evidence.

Minimum event shape:

```json
{"schema_version":1,"event_id":"oev-YYYYMMDD-NNN","batch_id":"ob-YYYYMMDD-NNN","lead_id":"lead-NNN","occurred_at":"ISO-8601","channel":"email","event_type":"prepared","attempt_kind":"initial","message_version":"msg-v1","account_identifier":"approved-account-alias","actor":"agent","evidence_label":"SOURCED","evidence_locator":".icstack/artifacts/sales-outreach-plan.md#messages-and-scripts","provider_or_record_id":null,"supersedes_event_id":null,"notes":"Draft ready; NOT SENT."}
```

Use these events only with the stated proof:

| Event | Meaning | Minimum evidence | Never infer |
|---|---|---|---|
| `prepared` | A final contact-specific draft exists | Artifact path, message version, lead ID | Scheduled or sent |
| `scheduled` | The provider visibly accepted a future send | Provider schedule record and time | Sent or delivered |
| `attempted` | An external action began but success was not confirmed | Tool trace or surface error | Sent |
| `sent` | The provider accepted the message or the actual Sent surface shows it | Provider record or inspected sent item with timestamp | Delivered |
| `delivered` | Positive provider or platform delivery evidence exists | Delivery event or equivalent explicit evidence | Delivery from absence of a bounce |
| `replied` | A human recipient sent an inbound response | Inbound message record, minimally summarized | Reply from auto-response or open event |
| `auto_replied` | A provider or recipient system returned an automated response | Inbound automated message record | Human reply, interest, or delivery success beyond the record |
| `meeting` | A real meeting was booked or accepted | Calendar/booking confirmation | Meeting from “interested” language |
| `commitment` | A specific costly action or binding next step occurred | Signed pilot, deposit, approved trial, committed data/work, or equivalent artifact | Commitment from meeting attendance |
| `purchased` | An order or payment was confirmed | Transaction, invoice payment, or order record | Purchase from verbal intent |
| `bounced` | Provider confirmed non-delivery | Bounce record and reason | Opt-out |
| `failed` | The action definitively failed | Error record or rejected provider action | Attempted send as success |
| `cancelled` | A scheduled or planned action was cancelled | Provider or owner record | Suppression unless required |
| `opted_out` | Recipient or binding source requested no further contact | Reply, preference center, CRM, or user instruction | Mere nonresponse |
| `correction` | A previous event was recorded incorrectly | Superseded event ID and corrected source | Deletion of history |

Use `attempt_kind: initial | followup | reply | call | form_submission`. A follow-up
send is still a `sent` event; `attempt_kind` prevents double counting. Keep planned
follow-up dates in `sales-leads.csv`; a due date is not an activity event.

Derive latest lead state from events. Preserve cancellations and corrections. Never
collapse the funnel into a single “contacted” boolean.

## 10. Follow-up rules

1. Require an explicit follow-up cap and time window in the authorization record.
2. Define cadence from context, delivery cycle, and recipient expectations. Do not
   encode a universal number of days.
3. Add new value, answer a known objection, or close the loop. Do not resend the
   original wording unchanged.
4. Stop automatic follow-up after any human reply. Let the reply determine the next
   action and obtain new authority when it materially changes the message or offer.
5. Suppress immediately after opt-out or explicit no-contact instruction.
6. Do not evade a nonresponse, refusal, or bounce by switching addresses, accounts,
   numbers, forms, or platforms.
7. Record `followup_due_at` separately from actual `sent` evidence.
8. Close a lead after the approved final follow-up. Do not manufacture urgency to
   force an answer.

## 11. Objection and learning taxonomy

Summarize each response minimally and preserve its evidence ID. Retain the person's
meaning; do not recode a rejection as interest.

| Code | What it may indicate | Route when material |
|---|---|---|
| `not_target_customer` | Audience or role mismatch | Qualification owner or `$unleash-needs` |
| `need_not_present` | The hypothesized gap may not occur here | `$unleash-interviews` |
| `need_not_important` | The gap exists but does not change behavior | `$unleash-interviews` / `$unleash-measure` |
| `alternative_sufficient` | Current product, process, delay, or inaction is adequate | `$unleash-alternatives` |
| `advantage_not_believed` | Claim, proof, trust, or differentiation is weak | `$unleash-launch` or `$unleash-advantage` |
| `price_or_economics` | Value, budget, discount, or buying model conflicts | `$unleash-pricing` |
| `timing_or_priority` | Need may be real but inactive in this window | Lead status; do not generalize without more evidence |
| `no_authority` | Recipient is not the buyer or decision owner | Requalify without asking for unauthorized introductions |
| `product_or_workflow_defect` | MVS blocks acceptance or use | `$unleash-build` / `$unleash-qa` |
| `delivery_or_support_risk` | Fulfillment promise or capacity is weak | `$unleash-launch` |
| `security_privacy_legal` | Required assurance, contract, consent, or rule is unresolved | `$unleash-risk` |
| `opt_out` | No further contact is permitted | Suppress immediately |
| `no_response` | Channel, timing, message, fit, delivery, or attention is unknown | Keep `UNKNOWN`; do not call the need false |

Record newly named alternatives and the circumstances in which they succeed. Record
product defects separately from objections. Treat auto-replies as delivery metadata,
not human response. Obtain separate permission before storing or publishing a quote,
testimonial, logo, identity, or customer story.

Do not change the original experiment threshold after reading responses. Create a
new message or batch version for a materially different claim, audience, offer, or
CTA and preserve lineage.

## 12. Measurement definitions

Reconcile unique leads and event evidence before reporting counts:

```text
eligible_leads
prepared_unique_leads
scheduled_unique_leads
attempted_unconfirmed_unique_leads
sent_unique_leads
delivered_confirmed_unique_leads
human_replied_unique_leads
positive_replied_unique_leads
meeting_unique_leads
commitment_unique_leads
purchased_unique_leads
bounced_unique_leads
opted_out_unique_leads
```

Use explicit denominators and windows:

```text
human_reply_rate = human_replied_unique_leads / delivered_confirmed_unique_leads
```

If delivery confirmation is unavailable, report a separately named
`human_replies_per_sent` rate. Do not relabel sent as delivered. Define positive
reply before reviewing replies. Report meetings, commitments, and purchases as
separate rates and counts. Include sample size, start/end time, missing events,
duplicates, corrections, variants, bounces, and opt-outs.

Use the evidence ladder when interpreting raw outcomes:

1. Purchase, renewal, signed commitment, costly pilot, or meaningful switching.
2. Booked and attended action with real effort, repeated product use, or referral.
3. Specific reply about past behavior or current alternatives.
4. Prospective interest or stated future intent.
5. Nonresponse, opens, likes, or impressions without costly behavior.

A high reply count can still be weak demand evidence. A small enterprise batch may
produce decisive evidence from one costly commitment. Do not invent a universal
threshold. Outreach reports the raw, reconciled record; `$unleash-measure`
calculates the experiment outcome and `$unleash-decision` chooses the strategy.

## 13. Failure and rejection matrix

| Failure | Required response | Owner or route |
|---|---|---|
| No exact audience or situation | Reject the handoff; request one reachable role and context | `$unleash-launch` or `$unleash-needs` |
| Unsupported public claim | Remove it or block the message; do not soften the wording to hide the gap | `$unleash-launch` / `$unleash-advantage` |
| Offer cannot be fulfilled | Hold the batch | `$unleash-launch` |
| No source-backed identity or contact path | Mark lead `HOLD: UNVERIFIED` | Outreach researcher |
| Missing or ambiguous execution authorization | Produce `NOT SENT` drafts only | User/authorized owner |
| Recipient permission, rule, or platform status unclear | Hold external action | `$unleash-risk` |
| Sender/account identity uncertain | Stop immediately; do not switch accounts | User/account owner |
| Lead is suppressed or opts out | Append `opted_out` and suppress | Outreach operator |
| Systemic bounces or provider errors | Pause the batch and reconcile | Account owner / outreach operator |
| Message rendering, link, or attachment is wrong | Cancel scheduled actions where authorized; repair and reapprove | Outreach operator |
| Material premise-changing objection | Stop at threshold and preserve evidence | `$unleash-measure` then decision owner |
| Product defect appears | Stop affected promise and preserve reproduction details | `$unleash-build` / `$unleash-qa` |
| Delivery/support capacity reached | Stop remaining actions | `$unleash-launch` |
| External action cannot be confirmed | Append `attempted` or `failed`, never `sent` | Outreach operator |
| Response data is inconclusive | Close truthfully; do not manufacture another experiment | `$unleash-measure` |

For a user-requested draft-only task, use `done` or `done with concerns` when the
draft artifacts are complete. Reserve `blocked` for a requested live execution or
required drafting input that cannot be obtained safely.

## 14. Closure and handoff

Reconcile the plan, leads, activity log, inbox/provider, calendar, CRM, and payment
surface. Append evidence for material outcomes. If a registered experiment was
actually run, preserve its raw evidence and send it to `$unleash-measure`; do not
complete or cancel the experiment from outreach.

Run the handoff and state validation when the CLI is available:

```text
icstack handoff check --from unleash-outreach --to <next-skill> --artifact .icstack/artifacts/sales-outreach-plan.md --headings "# Outreach Plan,## Input lineage,## Owned decision,## Batch contract,## Authorization and consent,## Audience and lead criteria,## Message evidence map,## Messages and scripts,## Execution log summary,## Objections alternatives and learning,## Workflow close"
icstack validate
```

If a heading validator treats punctuation literally, use the exact heading text in
the artifact and command. Fix owned-artifact failures. Report unrelated validation
failures without editing another specialist's work.

Return this explicit closure:

```text
STATUS: done | done with concerns | blocked | needs context
DECISION: EXECUTE_BATCH | DRAFT_ONLY | HOLD_BATCH | STOP_BATCH | REJECT_HANDOFF, with reason
EVIDENCE:
  artifact paths: <plan, leads, and activity paths>
  strongest supporting evidence IDs: <IDs or none>
  strongest conflicting evidence IDs: <IDs or none>
  data limitations: <unknowns or none>
NEXT ACTION:
  owner: <one owner>
  action: <one concrete action>
  completion condition: <one observable result>
HANDOFF:
  specialist: <exactly one next specialist>
  artifact paths: <exact paths and versions>
  open assumptions: <IDs or none>
  evidence IDs: <supporting and conflicting IDs>
  decision required: <decision owned by receiver>
  completion condition: <observable gate>
```

Choose one handoff:

- `$unleash-measure` for an interpretable completed batch;
- `$unleash-interviews` for new need evidence;
- `$unleash-alternatives` for a decisive current alternative;
- `$unleash-build` or `$unleash-qa` for the current product defect;
- `$unleash-launch` for an unsupported promise or delivery blocker;
- `$unleash-risk` for unresolved consent, legal, platform, recording, or safety risk.

Do not set the project stage or record a strategic decision. The receiving owner or
orchestrator may update stage state within its own authority after accepting the
evidence; `$unleash-decision` alone writes the strategic record.

## 15. Final audit

Before closing, answer yes to every applicable item:

1. Is there exactly one outreach purpose, audience, message class, and CTA?
2. Does every eligible lead have an inspected identity, role, relevance source,
   contact path, source date, permission/compliance status, and suppression check?
3. Is every personalization claim tied to an evidence ID or source locator?
4. Are inferred needs phrased as questions rather than facts?
5. Does the authorization name sender, recipients, channel, message, cap, window,
   and follow-up boundary?
6. Is `DRAFT_ONLY` preserved when any execution authority is missing?
7. Does the final rendered message match the approved version and offer?
8. Are prepared, scheduled, attempted, sent, delivered, replied, meeting,
   commitment, and purchased states distinct?
9. Does every execution state have evidence from the real surface?
10. Are follow-up dates separate from actual send events?
11. Are opt-outs, hard bounces, refusals, and security concerns handled as stops?
12. Are original hypotheses and thresholds preserved after results?
13. Are objections, alternatives, defects, contradictions, and no-response unknowns
    recorded without spin?
14. Are raw counts reconciled with unique leads, denominators, windows, and data
    limitations?
15. Does the closure contain STATUS, DECISION, EVIDENCE, one NEXT ACTION, and one
    complete HANDOFF?
