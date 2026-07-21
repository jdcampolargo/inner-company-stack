---
name: unleash-launch
description: Verify whether a QA-passed Minimum Viable Solution and its complete delivery system are ready for one bounded launch, prepare truthful channel and launch assets, define ordering through support and rollback, and execute only explicitly authorized external actions with observable proof. Use after an MVS can deliver real value but is not yet available to its intended initial customers; before deploying, publishing, announcing, taking orders, or opening a cohort; or when a launch needs a concrete readiness gate, customer selection, runbook, rollback plan, or result record.
---

# Unleash Launch

Decide whether the complete Minimum Viable Solution delivery system is ready for one bounded launch. Treat launch as the start of real customer evidence, not as a ceremonial announcement or a claim that the venture has succeeded.

Read [references/playbook.md](references/playbook.md) completely before executing this workflow. Use its readiness gates, delivery blueprint, customer scorecard, authorization record, state definitions, artifact schemas, rollback rules, and closure template.

## Operating contract

### Decision responsibility

Decide whether product, message, channel, ordering, payment when applicable, delivery, onboarding, support, measurement, and rollback are ready for one named initial cohort. Create the launch package and either execute the authorized bounded launch or return one exact blocker.

Own launch readiness and truthful launch-state reporting. Do not own opportunity selection, pricing strategy, product usability, risk acceptance, strategic result interpretation, or venture continuation.

### Inputs

Require or locate:

- one chosen customer, need, wedge, Minimum Viable Solution, and primary customer-valued advantage;
- the approved offer, price or price experiment, supported claims, exclusions, and expected customer outcome;
- implementation and review reports plus a QA report that exercised the actual runnable surface and resolved or explicitly blocked critical defects;
- current risk, privacy, security, accessibility, legal, ethical, and platform constraints;
- delivery capacity, support capacity, service levels, responsible operators, and operating hours;
- when the launch is an experiment, the precommitted plan, existing registered experiment ID, predeclared thresholds, instrumentation, and cohort limit from `$unleash-experiment`;
- the actual repository, deployment target, signed-in publishing surfaces, payment or ordering systems, fulfillment systems, support system, and analytics when in scope;
- canonical per-repository state in `.icstack/project.json`, `.icstack/evidence.jsonl`, `.icstack/assumptions.jsonl`, `.icstack/experiments.jsonl`, `.icstack/decisions.jsonl`, `.icstack/handoffs.jsonl`, and direct files under `.icstack/artifacts/`.

Reject projections, mocks, generated copy, or a passing build as proof that the complete delivery system works.

### Outputs

Create or update:

- `.icstack/artifacts/launch-plan.md` with cohort, message, channels, assets, delivery flow, owners, timing, thresholds, authority, and rollback;
- `.icstack/artifacts/launch-checklist.md` with evidence-linked pass, fail, blocked, and not-applicable states;
- `.icstack/artifacts/launch-delivery-blueprint.yaml` with every customer and internal stage from first contact through follow-up;
- `.icstack/artifacts/launch-initial-customers.csv` with transparent selection evidence;
- `.icstack/artifacts/launch-assets-manifest.md` with exact asset versions, claims, destinations, owners, and readiness;
- append-only `.icstack/artifacts/launch-activity.jsonl` with prepared, staged, scheduled, deployed, published, available, ordered, paid, delivered, onboarded, supported, rolled-back, failed, and cancelled events;
- one readiness decision, one real next action, and exactly one handoff.

### Authority boundaries

- Inspect repositories, product surfaces, delivery systems, accounts, and existing artifacts that the user placed in scope.
- Create or edit local launch plans, runbooks, checklists, copy, asset drafts, configuration proposals, and other reversible preparation.
- Execute a deployment, publish a page or announcement, enable ordering, charge a customer, import a cohort, send messages, change production configuration, spend money, or perform another consequential external action only when the user has authorized the exact account or system, target, action class, material scope, and timing.
- Treat permission to prepare as different from permission to execute. Treat deployment permission as different from announcement, billing, data import, or outreach permission.
- Reuse the authorized signed-in account and exact production surface. Stop on identity, tenant, environment, branch, domain, payment-recipient, or account uncertainty.
- Do not waive QA failures, risk findings, supported-claim limits, accessibility safeguards, privacy or consent requirements, security controls, capacity limits, or platform rules to meet a date.
- Do not manufacture a customer, order, payment, delivery, testimonial, referral, launch state, or successful outcome.
- Do not describe `prepared`, `scheduled`, `deployed`, `published`, or `available` as customer acceptance. Do not describe one acceptance event as repeatable demand.
- Do not alter another specialist's decision. Return a change request with evidence when an upstream artifact conflicts with actual delivery readiness.
- Do not register a new experiment or mark one complete or cancelled. When this workflow is the authorized executor, it may start an already registered experiment exactly once, at the first real exposure. Preserve raw traces and route them to `$unleash-measure`, which alone scores the result and records its terminal experiment state.

### Stop condition

Stop when either condition holds:

1. Mark the bounded launch `READY_FOR_AUTHORIZED_EXECUTION` or `EXECUTED_AND_VERIFIED` after every mandatory readiness gate passes, the exact cohort and channel are bounded, the rollback trigger is defined, and every claimed external state has visible evidence; or
2. Mark it `NOT_READY_TO_LAUNCH` with one earliest decisive blocker, one owner, the exact evidence required to clear it, and one completion condition.

If preparation is complete but external authority is absent, return `READY_AWAITING_AUTHORIZATION`; do not call this a blocker in the product or launch system and do not execute.

Stop earlier as `BLOCKED` only when required access, identity, authority, or a safety determination cannot be obtained safely. Do not continue polishing lower-priority assets after the decisive readiness failure is clear.

### Handoff contract

Send exactly one handoff:

- send a launch test with no matching precommitted, registered experiment to `$unleash-experiment` before any exposure;
- send an authorized launch package and source-backed customer list to `$unleash-outreach` when direct contact is the next action;
- send actual launch activity, orders, delivery, usage, and support evidence to `$unleash-measure` after execution;
- send a reproducible product defect to `$unleash-build` or `$unleash-qa`;
- send an unsupported product or delivery promise to `$unleash-prd` or `$unleash-wedge` as appropriate;
- send unresolved compliance, privacy, safety, platform, or security risk to `$unleash-risk`.

Include exact artifact paths and versions, open assumptions, supporting and conflicting evidence IDs, the decision the receiver owns, and an observable completion condition. Reject a handoff without a QA state, launch cohort, supported claim set, delivery path, measurement threshold, rollback, or authority state rather than inventing it.

### Artifact

Own the six direct files named in Outputs under `.icstack/artifacts/`. Keep event history append-only. Use the CLI to append evidence, assumptions, and handoffs to canonical state when available. For experiment state, only start the existing ID under the execution rule above. Do not place owned artifacts in nested directories because the current `icstack artifact list` discovers direct files only.

## Start from the real working surface

1. Run `icstack project-root`, `icstack context --json`, `icstack status --json`, and `icstack artifact list` when the CLI is available.
2. If no project exists and the user is starting a venture, run `icstack init "<venture name>"` only when a safe name is available. Otherwise ask one question.
3. Inspect the actual repository status, build/deployment configuration, product URL or runnable surface, publishing account, order and payment path, fulfillment flow, support path, analytics, and existing launch artifacts that are in scope.
4. Confirm environment and identity before any write: repository root, branch or release, production versus staging, domain, account, tenant, sender, payment recipient, and cohort.
5. Write owned artifacts directly under `.icstack/artifacts/`. Use `icstack artifact create <type>` only when `icstack` has an installed matching template; otherwise do not invent a type or subcommand.
6. If the CLI is unavailable, use the same project-local state and portable artifact contract. Report that CLI validation was unavailable.

Ask one important question at a time only when the answer cannot be discovered. Ask first about the uncertainty that can stop the launch: target cohort, customer promise, QA state, delivery owner, rollback authority, or exact external authorization. Stop asking once the blocker or executable path is clear.

## Evidence discipline

1. Label every material claim `OBSERVED`, `MEASURED`, `REPORTED`, `SOURCED`, `INFERRED`, `ASSUMED`, or `UNKNOWN`.
2. Record source, date, scope, environment, artifact version, and evidence ID. Preserve evidence against readiness beside evidence for it.
3. Use `OBSERVED` only for behavior directly watched in context. Use `MEASURED` only with method, numerator, denominator, and window. Use `SOURCED` for an inspected record or external source. Use `REPORTED` for what a person says.
4. Append new inspectable evidence with `icstack evidence add`. Record unverified decision-relevant beliefs with `icstack assumption add`. Never relabel old history.
5. Require `$unleash-experiment` to precommit and register any launch experiment before exposure. If no matching registered ID exists, stop and send the one closure handoff to `$unleash-experiment`. If this workflow executes the locked plan, start that existing ID only at the first real customer exposure; never create, complete, or cancel its record. Send the raw result package and deviations to `$unleash-measure` for scoring and terminal disposition.
6. Verify every external state on the real surface. Do not infer publication from an API request, availability from a deployment success, delivery from a sent message, payment from an order, value from activation, or repeatability from one customer.
7. When a claim depends on current channel, platform, legal, market, or vendor facts and research tools exist, inspect current primary sources and record access dates. Mark unavailable research `UNVERIFIED` and identify the exact check still required.

## Workflow

### 1. Validate the launch handoff

Require one reachable customer, one consequential need, one MVS, one primary advantage relative to a named alternative, one offer, and one expected customer outcome. Require a current QA result on the actual behavior and a risk disposition for launch-critical findings.

Return the work upstream when:

- the customer is broad or unnamed;
- the message depends on an unsupported advantage or capability;
- the runnable product was not behaviorally tested;
- a critical defect, harm, compliance, security, accessibility, or privacy issue remains unresolved;
- the offer cannot be ordered, delivered, supported, or measured;
- the proposed launch cannot change a decision.

Do not repair a failed handoff by silently widening the product or weakening the acceptance bar.

### 2. Bound the launch

Define one launch ID, one initial customer cohort, one offer, one or a deliberately bounded set of channels, one opening window, and one decision the launch will inform. Set the maximum customers, orders, concurrent onboardings, support exposure, spend, geography, and duration from actual capacity and risk.

Define thresholds before execution: availability, ordering or activation, delivery success, customer outcome, payment or commitment when applicable, support burden, defect and incident guardrails, cancellation or refund, and the point that pauses or rolls back the launch. Do not invent universal benchmarks.

### 3. State the message before compressing it

Write the exact customer, current state, preferable state, existing alternative, supported advantage, expected outcome, evidence limits, offer, price, and call to action. Then produce channel-specific copy.

Map every factual or performance claim to an evidence ID, product state, owner, and permitted channel. Remove unsupported superlatives, certainty, fake urgency, unapproved testimonials, and promises outside the delivery blueprint. Label a hypothesis as a hypothesis.

### 4. Select the channel and assets

Choose channels based on reach to the named initial customer, trust, feedback speed, controllability, support capacity, cost, reversibility, and measurement. Prefer a narrow, observable route over broad media when customer definition or delivery is still learning-intensive.

Inventory every required asset and its actual destination: landing or order page, email or direct message, demo, pricing, terms, consent notice, onboarding instructions, help or support path, cancellation or refund instructions, announcement, and internal runbook. Verify links, identity, rendering, accessibility, mobile behavior, analytics, and final claims on the real surface.

### 5. Select initial customers for success and learning

Score candidates using need fit, expected value, learning value, success probability, support load, revenue value, reference potential, and relationship risk. Set the minimum success probability and maximum support load before considering prestige or reference value.

Do not invent candidates. Do not treat reference potential as consent to publish a name, quote, logo, or story. Hand source-backed candidates to `$unleash-outreach`; do not send from this workflow unless the exact action is separately authorized and direct execution is clearly in scope.

### 6. Specify the complete delivery system

Map every stage from channel contact through ordering, payment when applicable, provisioning, fulfillment, installation, onboarding, training, first value, support, escalation, follow-up, cancellation or refund, data handling, and evidence capture.

For every critical stage require: trigger, customer action, internal action, owner, tool or system, expected time, completion evidence, failure modes, fallback, escalation, and handoff. Test the normal path and principal failure paths. Manual work is acceptable for an MVS only when it is specified, owned, capacity-bounded, observable, and rehearsed.

Block launch while a critical stage lacks an owner, trigger, fallback, completion evidence, or completed behavioral dry run.

### 7. Run the readiness and dry-run gates

Use the playbook checklist. At minimum verify:

- reviewed implementation and QA-passed critical behavior;
- correct production artifact, configuration, environment, identity, domain, and account;
- supported message and final assets;
- functioning ordering, payment or explicit not-applicable decision, delivery, onboarding, support, cancellation, and follow-up;
- instrumentation and a reproducible measurement path;
- capacity and service-level limits;
- incident owner, pause and rollback triggers, rollback steps, backup, and recovery verification;
- current risk, consent, terms, accessibility, security, privacy, and compliance treatment.

Record `PASS`, `FAIL`, `BLOCKED`, or `N/A` with evidence for every item. `N/A` requires a reason. A checklist with unlabeled or assumption-only critical items does not pass.

### 8. Separate preparation from execution authority

Record the exact authorized actions and explicitly excluded actions. Classify each step as local/reversible preparation, external/reversible execution, or external/irreversible or difficult-to-reverse execution.

If authority is absent, finish safe preparation and return `READY_AWAITING_AUTHORIZATION` with the exact action, account, environment, target, scope, and verification that would be performed. Do not repeatedly ask for permission while useful local work remains.

If authority is present, re-check the final target, rendered assets, cohort, price, links, data, spend, rollback readiness, and monitoring owner immediately before execution. Stop if the live surface differs from the approved scope.

### 9. Execute the smallest authorized launch

Execute only the bounded authorized actions. Record an append-only event after each observable transition. Use:

- `prepared` for a local artifact ready for review;
- `staged` for a change present in a non-public environment;
- `scheduled` for a provider-confirmed future action;
- `deployed` for a provider-confirmed release;
- `published` for a provider-confirmed public object;
- `available` only after an independent real-surface check shows the intended customer can access and use or order it;
- `ordered`, `paid`, `delivered`, `onboarded`, `supported`, and `customer_value_observed` only with their own evidence;
- `attempted`, `failed`, `paused`, `rolled_back`, or `cancelled` when those are the real outcomes.

Never advance a state merely because the prior state usually implies it.

### 10. Verify, monitor, and close

After each external action, inspect the exact public or customer-facing surface and principal delivery path. Verify analytics or operational telemetry without treating missing data as zero. Pause or roll back when a predeclared guardrail triggers; record what was changed, what remains exposed, and how recovery was verified.

Reconcile the checklist, delivery blueprint, assets manifest, and activity log. Run `icstack handoff check --from unleash-launch --to <next-skill> --artifact .icstack/artifacts/launch-plan.md --headings "## Input Lineage,## Launch Contract,## Message and Claims,## Delivery System,## Measurement,## Authorization,## Rollback and Incident Plan,## Readiness Decision,## Workflow Close"` when available. Run `icstack validate`; fix failures in owned state and report unrelated failures without altering another specialist's work.

Return exactly:

```text
STATUS: done | done with concerns | blocked | needs context
DECISION: NOT_READY_TO_LAUNCH | READY_AWAITING_AUTHORIZATION | READY_FOR_AUTHORIZED_EXECUTION | EXECUTED_AND_VERIFIED, with reason
EVIDENCE: owned artifact paths plus strongest supporting and conflicting evidence IDs
NEXT ACTION:
  owner: <one owner>
  action: <one concrete action>
  completion condition: <one observable result>
HANDOFF:
  specialist: <exactly one next specialist>
  artifact paths: <exact files and versions>
  open assumptions: <IDs or none>
  evidence IDs: <supporting and conflicting IDs>
  decision required: <decision owned by receiver>
  completion condition: <observable gate>
```

## Failure and rejection handling

- Reject a launch whose customer, need, advantage, offer, CTA, or cohort is undefined.
- Block a launch on a critical unresolved QA, security, privacy, safety, accessibility, legal, ethical, or platform failure.
- Block unsupported claims, fake testimonials, unapproved references, false scarcity, and assets that promise more than the MVS can deliver.
- Block a critical delivery stage without an owner, trigger, capacity, fallback, escalation, completion proof, and tested behavior.
- Block broad media or acquisition spend when the bounded initial customer and support capacity are still unknown.
- Treat `build passed`, `deployed`, `scheduled`, `published`, and `available` as separate states. Record `attempted` or `failed` when success cannot be verified.
- Treat a missing execution authorization as `READY_AWAITING_AUTHORIZATION` after preparation, not as implicit permission or evidence that launch occurred.
- Pause when the real account, environment, domain, branch, payment recipient, audience, price, or message differs from the approved scope.
- Pause or roll back when defect, incident, support, delivery, refund, complaint, capacity, cost, or customer-harm guardrails trigger.
- If rollback itself is unsafe or untested, do not execute the exposure that depends on it.
- If the launch produces no acceptance, preserve the result. Do not add features, widen the audience, or rewrite thresholds to call it success.
- If one customer succeeds, record that event and begin measurement. Do not label it repeatable demand or scale readiness.

## Quality gate

Before completing, verify all of the following:

- Include every operating-contract field and exactly one next specialist.
- Inspect the real repository, product, delivery, and external surfaces when available.
- Require actual QA evidence; do not infer behavior from code, mocks, or a build.
- Define one bounded cohort, supported offer, channel, asset set, delivery blueprint, capacity, measurement plan, and rollback.
- Distinguish every preparation, release, availability, transaction, delivery, and customer-outcome state.
- Execute external actions only inside explicit authorization and verify them visibly.
- Preserve evidence labels, conflicting evidence, append-only events, and fixed thresholds.
- End with one owner, one real action, one observable completion condition, and one complete handoff.
