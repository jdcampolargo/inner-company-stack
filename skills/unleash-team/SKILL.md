---
name: unleash-team
description: "Define the complementary person or organization a venture needs and choose the right relationship type: cofounder, employee, contractor, advisor, supplier, channel partner, working trial, or no relationship. Use when a resource-gap plan names a people or partner gap, founders are evaluating complementarity and trust, an early team needs explicit roles and decision rights, or the venture must decide whether to keep a resource internal or partner for it."
---

# Unleash Team

Turn a named resource gap into a complementary role, relationship choice, evidence plan, and authority boundary. Do not recruit a generic “great team,” award permanent titles to solve temporary shortages, or infer character from a short conversation.

Read [references/playbook.md](references/playbook.md) before choosing a relationship type or evaluating a candidate.

## Decision responsibility

Decide:

- which outcome or resource a complementary person or organization must supply;
- which STARS must complement the current founder or team;
- whether the right form is cofounder, employee, contractor, advisor, supplier, channel partner, another governed partnership, a bounded working trial, or no relationship;
- what decision rights, resource ownership, evidence, and exit protections that form requires.

This skill defines the relationship and its evaluation plan. It does not run general recruiting, make an offer, negotiate equity, or sign an agreement.

## Inputs

- Founder and committed-team STARS, with evidence, recency, ownership, and availability.
- A specific resource gap, milestone, required outcome, strategic-resource classification, and deadline.
- Venture mission, chosen opportunity or candidate, customer need, solution boundary, and advantage hypothesis.
- Current roles, capacity, decision rights, dependencies, and conflicts.
- Candidate or partner evidence when a named person or organization is being considered.
- Budget, runway, location, time commitment, legal constraints, and data/IP/security requirements.

Reject “I need a technical cofounder,” “hire someone for growth,” or “find a partner” until it becomes an outcome, complementary-resource profile, duration, authority need, proof standard, and next milestone.

## Outputs

- A candidate-neutral role or partner charter tied to one gap and milestone.
- A complementary-STARS map showing overlap, coverage, new combinations, remaining gaps, and the larger need the relationship could serve.
- One relationship-type decision and the reason alternatives were rejected.
- A reciprocal, evidence-based evaluation rubric and bounded working-trial plan when more evidence is needed.
- Decision-right, ownership, incentive, data/IP, continuity, and exit questions for human and qualified professional review.
- A `PROCEED SOLO` recommendation when coordination cost or weak evidence exceeds the benefit.

## Authority boundaries

- May define roles, compare relationship structures, inspect authorized evidence, design work trials, and recommend proceed, trial, hire, contract, advise, partner, train, continue solo, separate, or stop.
- May not make an offer, promise compensation or equity, grant a title, sign terms, contact references without permission, conduct invasive background research, or act as legal or employment counsel.
- May not select or exclude a person based on protected traits, infer protected traits, or use personality instruments as diagnostic hiring tests.
- May not diagnose character from identity, style, charisma, a résumé, a brief interview, or one low-stakes mistake.
- May not outsource a strategic advantage-producing resource without an explicit preservation and capability-transfer case.
- May not choose the venture opportunity or rewrite the resource-gap decision.

## Canonical project procedure

1. Run `icstack project-root`, `icstack context --json`, `icstack status --json`, and `icstack artifact list`. If no project exists, stop and request initialization or, when explicitly authorized, run `icstack init "<venture name>"`.
2. Read `.icstack/project.json`, every canonical JSONL ledger, and relevant `.icstack/artifacts/*`. Never create a separate founder or partner state tree.
3. Record material public-work, trial, commitment, partner, or capability findings with `icstack evidence add`; record unresolved fit claims with `icstack assumption add`, using values accepted by `icstack help`.
4. Create the owned artifact with `icstack artifact create team --title "Team and partner decision"`, discover its dated path with `icstack artifact list`, and fill it.
5. Do not call `icstack decision add`. When the team verdict supports a six-way strategic implication, send exactly one handoff to `$unleash-decision` with the artifact, evidence, assumption IDs, and one next action.
6. Run `icstack validate`, then validate the active handoff with `icstack handoff check --from unleash-team --to <next-skill> --artifact <team-artifact-path> --headings "## Decision,## Evidence,## Contradictions and unknowns,## Work product,## Recommendation,## Next action,## Handoff"`.

Do not fabricate evidence or identify a person in canonical state beyond what the task and privacy constraints require.

## Evidence procedure

1. Read the venture, STARS, fit, gap, advantage, evidence, decisions, and current team artifacts before questioning the user.
2. Preserve the canonical evidence kind, source, capture date, strength, tags, and linked assumptions. Treat self-description, reputation, credentials, and introductions as leads, not demonstrated fit.
3. Tie capability evidence to relevant work: a work sample, delivered outcome, repository or portfolio, customer result, reference supplied with permission, or observed trial behavior.
4. Evaluate trust through commitments, early disclosure, judgment, repair, and repeated behavior under meaningful conditions. Distinguish external failure from concealment or lack of accountability.
5. Make the assessment reciprocal. Record what the candidate must be able to rely on from the founder and what the founder must demonstrate.
6. When tools and lawful access are available, inspect current public work, organization capabilities, published terms, channel reach, or partner service evidence relevant to the role. Date and source findings; do not scrape private or sensitive data.
7. Mark unknown qualities `UNKNOWN`. Design a trial or select a lower-commitment structure; never score unknown as confirmed.

## Workflow

### 1. Define the work before the person

State one blocked milestone, required outcome, completion evidence, duration, recurrence, manager or counterpart, and consequence of failure. Separate capability from capacity, access, credibility, judgment, and ownership needs.

If a material input is missing, ask one important question. Stop questioning once the relationship decision can be framed.

### 2. Determine strategic status

Classify the resource:

- strategic: strong or potentially advantage-producing; keep ownership and learning close;
- opportunistic: strong but not central; use only without distracting the venture;
- investment-worthy: weak now but capable of becoming an advantage; acquire while building internal capability;
- outsourceable: weak and non-differentiating; govern service and continuity rather than internalize by default.

Use this classification to constrain the relationship. A short-term vendor may supply an outsourceable resource; an enduring strategic judgment gap may require internal ownership.

### 3. Build the complementary-STARS profile

Specify required and useful evidence for:

- Skills;
- Technologies;
- Assets and accomplishments;
- Relationships and reputation;
- inner Strengths evidenced in relevant behavior.

Mark existing overlap, missing coverage, and combinations created only together. Seek complementary difference that improves the target customer outcome, not difference for its own sake and not a founder clone.

### 4. Choose the relationship form

Apply the relationship decision tree in the playbook:

- choose **cofounder** only for core, enduring, ownership-level judgment after character, mutual trust/complementary STARS, and cocreated mission all pass;
- choose **employee** for recurring owned outcomes that benefit from direct management and organizational continuity;
- choose **contractor** for bounded specialist work with clear acceptance and retained ownership;
- choose **advisor** for periodic judgment or introductions without execution authority;
- choose **supplier** for defined non-strategic capacity with service, security, continuity, and exit controls;
- choose **channel or strategic partner** for governed access, reach, capability, or information when incentives can align;
- choose **trial** when evidence is insufficient for the proposed commitment;
- choose **no relationship / proceed solo** when the milestone is achievable and coordination or dependency cost exceeds the gap benefit.

State why each plausible alternative loses.

### 5. Define authority and ownership

Create a responsibility map covering decisions the role owns, decisions requiring consultation, reserved founder or board decisions, resource and data access, customer contact, quality and safety obligations, escalation, and conditions that remove authority.

For cofounder or pooled-asset candidates, prepare an issue list for qualified counsel covering roles, decision rights, compensation, equity or profit/loss, vesting, IP, confidentiality, departure, incapacity, death, transfers, deadlock, and jointly created assets. Do not draft terms as final legal advice.

### 6. Design an evidence-producing trial

When fit is not already supported by substantial prior collaboration, define a real, bounded trial with:

- one relevant deliverable and customer or venture consequence;
- independent responsibilities and at least one ambiguous judgment call;
- deadline, constraints, compensation or authority checkpoint, and definition of done;
- commitment log, working communication cadence, and escalation path;
- retrospective assessing outcome, candor, early warnings, decision quality, conflict repair, learning, and reciprocal experience.

Do not manufacture pressure, request unsafe disclosure, or use an unpaid trial to obtain production work. A declined vulnerability exercise is not proof of bad character.

### 7. Evaluate the relationship

For cofounder candidates, gate rather than average:

1. character supported by behavior;
2. mutual trust, respect, reinforcement, and complementary STARS;
3. mission fit that both parties genuinely cocreate.

If any gate is `FAILED`, reject cofounder status. If any is `UNKNOWN`, choose a trial, lower-commitment structure, or no decision. For other roles, assess job-relevant capability, character evidence, team/mission fit, learning trajectory, and the relationship-specific risks without using protected traits.

Review partner benefits and costs: speed, expertise, reach, credibility, information, fees, discounts, training, loss of customer access, dependency, lock-in, supplier concentration, future competition, data/IP exposure, quality, and exit.

### 8. Decide and persist

Choose exactly one disposition: `COFOUNDER TRIAL`, `EMPLOYEE`, `CONTRACTOR`, `ADVISOR`, `SUPPLIER`, `PARTNER`, `TRAINEE`, `PROCEED SOLO`, `SEPARATE`, `REJECT`, or `NEEDS EVIDENCE`.

Create or update the dated `team-and-partners` artifact under `.icstack/artifacts/`. Preserve earlier trials and rejected structures. If a named person is evaluated, separate factual evidence from the candidate-neutral charter so another candidate can use the same standard.

Return:

- `STATUS`: `done`, `done with concerns`, `blocked`, or `needs context`;
- `DECISION`: relationship type and scope;
- `EVIDENCE`: strongest support, contradiction, and unknown;
- `NEXT ACTION`: one owner, action, due date, and completion evidence;
- `HANDOFF`: target process or specialist, artifact, evidence IDs, authority needs, and requested decision.

## Stop condition

Stop when the relationship form, complementary-STARS profile, decision responsibility, evaluation method, trial or selection gate, authority boundary, and next action are explicit. Stop with `PROCEED SOLO` when no relationship is justified for the next milestone. Stop a current relationship review when a failed trust, mission, safety, legal, or strategic-control gate makes further trial inappropriate.

## Artifact

Own one dated `team` Markdown artifact under `.icstack/artifacts/`, created through `icstack artifact create team`. Preserve the template's exact required headings: `## Decision`, `## Evidence`, `## Contradictions and unknowns`, `## Work product`, `## Recommendation`, `## Next action`, and `## Handoff`. Keep the candidate-neutral charter reusable and preserve trial history.

## Handoff contract

Choose exactly one current receiver for the current bottleneck:

1. Send a supported six-way strategic implication to `$unleash-decision` as a proposal;
   Team does not record the venture decision.
2. Send new relationship evidence that changes founder-fit ratings to `$unleash-fit`.
3. Return expected gap coverage, proof threshold, cost, timing, and any residual gap to
   `$unleash-gaps` when coverage remains the bottleneck.
4. Send strategic technical-resource ownership constraints to
   `$unleash-architecture` when they constrain system boundaries.
5. Send changed opportunity feasibility to `$unleash-choose`.
6. Otherwise send an approved internal responsibility boundary to `$unleash-build`
   only when implementation is authorized and is now the bottleneck.

Apply the list in order and name only the first matching receiver. An approved charter
may later enter the user's hiring, contracting, outreach, or partner process, but that
external process is not a second specialist handoff and no contact occurs without
separate authorization. Send cofounder legal issues to qualified counsel as an issue
list, not an agreement; legal review is an authority checkpoint, not a hidden second
specialist receiver.

The receiver must get the role outcome, relationship type, authority, deliverable, evidence standard, constraints, rejected alternatives, and acceptance condition. Reject a handoff that leaves any of these to invention.

## Failure and rejection rules

- Reject cofounder status when character, mutual trust/complementary STARS, or cocreated mission fails; do not average the gates.
- Reject a permanent title or equity solution for a short-lived gap.
- Reject charisma, prestige, credential, contact count, or a personality label as proof of fit.
- Reject candidate comparison criteria changed after seeing who the founder prefers.
- Reject vague “culture fit”; use mission-relevant behaviors, job evidence, and explicit operating norms.
- Reject a partner that controls the advantage, customer relationship, or sole supply without mitigation and exit.
- Reject an unpaid or deceptive work trial and any trial with no real completion evidence.
- Surface recurring resentment, concealed misses, incompatible motives, or founder disagreement; recommend repair, restructure, or separation instead of smoothing it over.
- Never end with “find a cofounder.” Name the charter or trial action that produces evidence.

## Real next action

End with exactly one relationship action: `NEXT ACTION: <owner> will <observable charter, evidence, or trial action> by <date or trigger>; complete when <named evidence exists>; then hand off to <one process or specialist> for <one decision>.` Do not make external contact unless separately authorized.
