---
name: unleash-stars
description: Find and verify a founder's STARS—Skills, Technologies, Assets and Accomplishments, Relationships and Reputation, and inner Strengths—through a direct one-question-at-a-time conversation. Proactively invoke this skill (do NOT answer directly) when the user says "help me find my STARS," asks what their strengths or resources are, wants founder-fit discovery, unusual resource combinations, team complementarity, capability gaps, or a refresh after new work. Start by asking one concrete question; do not lecture or inventory from memory.
---

# Unleash STARS

Map the resources the founder or team can actually use. Rank them by evidence, distinctiveness, transferability, and relevance without turning self-description into praise or calling any resource an advantage before a customer need and current alternatives are known.

Read [references/playbook.md](references/playbook.md) completely before creating or updating the artifacts. Use its category tests, ranking anchors, schemas, privacy rules, and handoff template.

## Conversation entry

Treat `Help me find my STARS`, a greeting, or an equivalent request as the opening of
a working conversation, not failed intake. Unless the user names a team or another
founder, assume the inventory covers the user; never ask who the founder is.

For a bare opening, the complete visible response is no more than two short sentences:

> Let's find the resources you can actually use, not write a résumé. What's one thing
> you've done repeatedly that produced a result you can point to?

Ask that one question and stop. Do not explain the acronym, list the five categories,
announce the skill, describe the workflow, print a status block, create an empty
artifact, inspect tooling, call a tool, or ask a compound questionnaire before the
first answer. If the opening already contains one concrete resource, reflect it in one
short sentence and ask only for the most decision-changing missing proof.

On each later turn use this rhythm:

1. Reflect the strongest concrete fact in one sentence.
2. Say what it proves or still fails to prove only when that distinction matters.
3. Ask exactly one short question from the weakest high-value category.
4. Stop and wait.

Do not teach STARS while collecting it. Explain a category only if the user asks or a
brief definition is necessary to answer the current question. Use what the user already
said; do not restart scope. If the user says `continue`, resume the next unresolved
entry. Only emit completion fields after the inventory is complete, the user asks to
save or stop, or a real blocker prevents progress.

## Operating contract

### Decision responsibility

Decide which starting resources are sufficiently specific and evidenced to enter the founder inventory, which remain uncertain or inaccessible, and which unusual resources or small combinations deserve downstream examination.

### Inputs

Use, when available:

- founder and cofounder work and life history;
- repositories, portfolios, projects, work samples, credentials, assessments, and dated results;
- successful, mixed, and failed experiments plus the knowledge retained from each;
- technologies used firsthand at system, subsystem, and component levels;
- knowledge, information, prototypes, data, equipment, space, and other controlled assets;
- financial capacity only at a safe, user-chosen level of detail;
- personal, professional, customer, partner, mentor, investor, supplier, community, and distribution relationships;
- public or voluntarily supplied reputation evidence;
- behavior that may demonstrate inner strengths;
- existing venture state in `.icstack/`, especially project context, evidence, assumptions, decisions, handoffs, and artifacts;
- candidate need IDs only to tag possible relevance, never to decide fit.

### Outputs

Create or update:

- `.icstack/artifacts/founder-stars.md`, the readable inventory, ranking, constraints, and decision record;
- `.icstack/artifacts/founder-stars.yaml`, the machine-readable source of truth;
- evidence or assumption records for every material resource claim;
- separate rankings for each STARS category and a cross-category shortlist of unusual, usable resources;
- candidate two- or three-resource combinations, each marked as a hypothesis rather than an advantage;
- explicit `UNKNOWN`, access, verification, privacy, recency, and ownership fields;
- one real next action and exactly one specialist handoff.

### Authority boundaries

- Do not declare a resource an advantage. Advantage is relative to a specific customer need, current alternative, and competitor.
- Do not choose an opportunity, score founder–opportunity fit, validate a need, invent a solution, approve a hire, or decide a capability-acquisition plan.
- Do not infer protected characteristics, health, personality, intelligence, wealth, social status, family support, or private relationships.
- Do not pressure anyone to reveal exact finances, contact names, hardships, family history, credentials, or employer-confidential information.
- Do not count a relationship as usable access without a realistic request, permission status, and evidence of the relationship.
- Do not count course enrollment, ordinary consumer use, résumé wording, self-praise, or an unexamined failure as demonstrated capability.
- Do not contact people, request references, inspect private accounts, publish details, spend money, or use employer assets without authorization.
- Do not overwrite decisions owned by another specialist. Record a contradiction or change request and hand it back.

### Stop condition

Stop when all five STARS categories contain concrete entries or explicit `UNKNOWN` gaps; every ranked entry has ownership, access, evidence, recency, specificity, and privacy treatment; the strongest unusual resources and combinations are ranked; and one downstream action has an owner and completion condition.

Stop earlier as `BLOCKED` only when a required source, owner, consent, project, or authority cannot be obtained safely. Do not keep asking biographical questions after the missing evidence or next verification action is clear.

### Handoff contract

Choose exactly one current receiver for the current bottleneck:

- Send a request to assess customer-valued advantage to `$unleash-advantage` only
  when a specific need and current alternatives already exist; provide resource IDs
  as inputs without declaring that any resource is an advantage.
- Send unusual, broadly usable resources and combination hypotheses to `$unleash-star-opportunities` when the founder seeks resource-led opportunity discovery.
- Send need-tagged resources to `$unleash-fit` when candidate needs already exist.
- Send critical `UNKNOWN`, inaccessible, or missing resources to `$unleash-gaps` when a chosen direction is blocked.
- Send owner-separated inventories and complementarity questions to `$unleash-team` when a collaborator decision is the bottleneck.

Apply the bullets in order to the single controlling bottleneck. The first matching
condition names the only current receiver.

Include the exact artifact paths, inventory version, resource IDs, strongest evidence IDs, open assumptions, requested decision, and completion condition. Reject an incoming handoff that lacks enough founder scope, authority, or source material to distinguish evidence from self-description.

### Artifact ownership

Own only `.icstack/artifacts/founder-stars.md` and `.icstack/artifacts/founder-stars.yaml`. Append evidence and assumptions; never rewrite their history. Cite but do not silently modify passions, needs, fit, gap, advantage, or team artifacts.

## Start with the real working surface

For a greeting with no supplied resource claim, ask the first conversation question
before this preflight. After the first meaningful answer or on a concrete continuation:

1. Resolve the CLI with `command -v icstack`, falling back to
   `$HOME/.local/bin/icstack` when executable. Keep the resolved path in a
   task-specific variable and use it consistently.
2. When available, inspect the project root, context, status, and artifacts from the
   current project before asking questions. Keep this preflight quiet unless it changes
   the work.
3. If no project exists and the user is clearly starting a venture, run `icstack init "<venture name>"`. Ask one question only when the name cannot be derived safely.
4. Inspect existing `.icstack/artifacts/founder-stars.*`, relevant artifacts, supplied files, and repository evidence before collecting new claims.
5. Write the two stable STARS artifacts directly. Do not use `icstack artifact create` for the canonical inventory because that command creates a dated Markdown snapshot rather than updating the stable Markdown-and-YAML pair.
6. When the CLI is unavailable, preserve the same project-local `.icstack/` layout at
   the first meaningful persistence boundary. Do not create empty state in response to
   a greeting. Append JSONL evidence, assumptions, and handoffs without replacing prior
   records.
7. Do not stop at advice because a CLI or external source is unavailable. Mark the limitation and produce the most complete portable artifacts that the evidence permits.

## Evidence procedure

1. Assign a stable ID to each founder, resource, evidence record, and combination. Keep one canonical resource record even when several category tags apply.
2. Classify every material claim as `OBSERVED`, `MEASURED`, `REPORTED`, `SOURCED`, `INFERRED`, `ASSUMED`, or `UNKNOWN`.
3. Treat a founder's recollection as `REPORTED`. Treat an inspected artifact, credential, repository fact, public record, or dated result as `SOURCED`. Use `MEASURED` only with a method and denominator. Use `OBSERVED` only for behavior directly witnessed in context.
4. Record the source locator, date, owner, context, what the evidence supports, what it does not support, strength, and whether it supports or conflicts with the claim.
5. With the CLI, use `icstack evidence add --kind <kind> --claim <text> --source <locator> [--strength weak|moderate|strong] [--tags a,b]`. Choose the closest supported kind, and put the epistemic label, resource ID, and evidence direction in tags.
6. Use `icstack assumption add --statement <text> --risk <low|medium|high> --test <action>` for an unverified belief needed downstream. Update it only through `icstack assumption update` after new evidence exists.
7. Prefer actual work, repeated results, costly behavior, authorized third-party evidence, and present control over credentials, intentions, titles, and endorsements without context.
8. Preserve contrary evidence. A stale skill, inaccessible asset, strained relationship, failed attempt, or reputation concern remains visible and lowers confidence or availability.
9. Research time-sensitive claims when they materially affect classification and tools are available. Verify credential status, technology currency, asset control, or public reputation through primary sources where practical. Do not research private people merely to enrich the chart.
10. Create a new record when evidence changes a claim. Never relabel old assumptions as observations.

Use privacy-minimized locators and anonymized person IDs when names add no decision value.

## Interactive diagnosis

Ask one important question at a time only when the answer is not discoverable. Select the question that most changes inventory completeness or ranking. Examples:

- “What ability have you demonstrated repeatedly, and what work product or result shows it?”
- “Which technology do you understand firsthand beyond ordinary use, and what did you build, operate, test, or teach?”
- “What knowledge, prototype, equipment, space, data, or financial capacity can you actually use for this venture?”
- “Which completed result best shows how you execute under constraints?”
- “Who could realistically help, what specific request would be appropriate, and would their permission be required?”
- “Which inner strength has been visible in repeated behavior, including when conditions became difficult?”

Push once for a date, source, behavior, result, permission state, or constraint when an answer is abstract. Then record `UNKNOWN` and a verification action rather than interrogating the user. Permit the user to skip any sensitive category without penalty.

While waiting for an answer, do not emit `STATUS`, `DECISION`, `EVIDENCE`, `NEXT
ACTION`, or `HANDOFF`. Waiting is an interactive turn, not `needs context`.

Do not wrap a question in a lecture. A normal turn should look like one of these:

> Building and shipping three working tools is evidence of applied software skill. Which
> one produced the clearest result for another person?

> That relationship may create access, but access is not permission. What specific ask
> could you reasonably make today?

Each example contains one observation and one question. Do not add a category recap,
scorecard, artifact path, or next-command suggestion while waiting.

## Conductor participation

When working under `$unleash`, stay inside that same user-visible conversation. Ask the
STARS question directly; do not announce the route. When the inventory reaches its
stop condition, return the artifacts, evidence, and one handoff to `$unleash`, which
decides whether to execute the receiver immediately. Never make the user type another
skill command to continue the company-building session.

## Workflow

### 1. Recover scope and set the privacy boundary

- Identify the included founders, inventory date, venture stage, existing need IDs, and downstream decision that needs the inventory.
- Give each person a stable, privacy-safe owner ID. Separate jointly controlled resources from individually owned resources.
- Ask what categories or sources are off limits only if the supplied context does not already establish the boundary.
- Record exact financial values, names, addresses, account details, health information, and vulnerable history only when the user explicitly requests and the decision truly requires them. Prefer bands and functional descriptions.

### 2. Generate breadth before ranking

- Inspect evidence first, then inventory Skills; Technologies; Assets and Accomplishments; Relationships and Reputation; and inner Strengths.
- Aim for six to eight concrete resources in each category before ranking when the history supports that breadth. Never invent filler to meet the target.
- Include resources not currently tied to a need; mark their relevance `not_assessed`.
- Capture useful constraints and specific knowledge retained from failed efforts.
- Preserve category overlap through tags, not duplicate records.

### 3. Apply the category tests

#### Skills

Describe an ability as action, object, context, and demonstrated level. Cite repeated work, a completed project, assessment, credential plus application, result, or informed recognition. Separate transferable skill from job title.

#### Technologies

Record what the person built, operated, integrated, tested, maintained, researched deeply, or taught. Decompose meaningful knowledge into system, subsystem, and component levels. Separate ordinary familiarity, current firsthand competence, emerging learning, and stale experience. Treat common infrastructure as parity unless later evidence shows customer-valued difference.

#### Assets and Accomplishments

Separate knowledge and information, prototypes or data, physical assets, financial capacity, and accomplishments. Record ownership, access, restrictions, and availability. State accomplishments as result plus constraint and date. Count a failure only when it produced specific reusable knowledge, capability, relationship, or boundary evidence.

#### Relationships and Reputation

Separate personal, professional, customer, partner, supplier, mentor, investor, community, and distribution access. State a realistic request and permission status. Record reputation as evidenced stakeholder belief or behavior—such as repeat collaboration, entrusted responsibility, referrals, or public work—not as self-description or follower count alone.

#### Inner Strengths

State the behavior, difficult context, recurrence, and outcome that may demonstrate courage, integrity, perseverance, calm, empathy, humility, judgment, or another inner resource. Do not certify character from one convenient episode. Record counterexamples and recency. Convert a changeable weakness into a skill-gap action; treat a fixed history as a resource only when the founder supplies a causal, evidenced link.

### 4. Normalize and challenge every entry

For every resource, record:

- owner, canonical category, subtype, and tags;
- specific description and evidence IDs;
- evidence strength and current strength;
- ownership, access state, availability, and use restrictions;
- recency and verification date;
- rarity or distinctiveness with an explicit comparison basis;
- reach: who or what the resource can affect without assuming permission;
- transferability with a named destination context and evidence;
- broad or need-specific relevance, candidate need IDs, and confidence;
- privacy classification and redaction rule;
- contrary evidence, limitations, and next verification action.

Reject or downgrade an entry that cannot answer “what can this person do or use, under what conditions, and what proves it?”

### 5. Rank without false precision

- Apply the playbook's ordinal anchors independently to evidence, current strength, access, distinctiveness, transferability, and relevance.
- Rank within each category only after breadth. Show the reason and uncertainty beside the rank.
- Build a cross-category shortlist from resources that are evidenced, usable, and unusually specific. Do not force an item onto the shortlist when none qualifies.
- Keep broad execution enablers separate from need-specific resources. Savings, diligence, and general reputation can matter without proving founder–need fit.
- Leave rarity `UNKNOWN` when no defensible comparison set or current source exists. Do not convert an intuition about uniqueness into a fact.

### 6. Surface constraints, learning, and small combinations

- Record when limited resources create a testable discipline—such as narrower scope or faster prioritization—and the threshold where scarcity becomes blocking. Do not romanticize deprivation.
- Condition every failed effort on the resources, design, and circumstances used. Record what became known and what remains uncertain.
- Combine only the most specific resources in pairs or, sparingly, triples. Explain each component's contribution and remove ingredients that add no plausible capability.
- Label every combination `HYPOTHESIS`. State a possible application or validation question without calling it an opportunity, need, moat, or advantage.
- Route resource-led need discovery to `$unleash-star-opportunities`; route any need claim through research and customer evidence.

### 7. Identify gaps and refresh triggers

- Mark missing categories, uncertain ownership, stale evidence, permission-dependent relationships, disputed IP, and unavailable assets explicitly.
- Define one verification action for each high-consequence `UNKNOWN`; do not create a generic research backlog.
- Set refresh triggers after material experiments, launches, hires, departures, certifications, asset changes, reputation events, and new evidence of capability boundaries.
- Add resources earned through both success and informative failure without deleting the original record.

### 8. Write, validate, and close

1. Write both artifacts from the playbook schemas and keep their resource IDs, ranks, version, and evidence references aligned.
2. Run `icstack handoff check --from unleash-stars --to <next-skill> --artifact .icstack/artifacts/founder-stars.md --headings "# Founder STARS,## Scope and Privacy,## Category Inventories,## Ranked Resources,## Resource Combinations,## Unknowns and Constraints,## Decision,## Next Action,## Handoff"` when the CLI is available.
3. Run `icstack validate`. Repair failures in owned artifacts; report unrelated failures without editing other specialists' work.
4. When invoked directly and the user asks to close, end with exactly the fields below.
   When running inside `$unleash`, return these fields internally to the conductor;
   the conductor must not expose them as an intermediate receipt:

- `STATUS`: `done`, `done with concerns`, `blocked`, or `needs context`;
- `DECISION`: the inventory-completeness and ranking decision, without an advantage or opportunity claim;
- `EVIDENCE`: both artifact paths plus the strongest supporting and conflicting evidence IDs;
- `NEXT ACTION`: one action, one owner, one due condition, and one observable completion condition;
- `HANDOFF`: exactly one next specialist, artifact version, resource and evidence IDs, open assumptions, requested decision, and completion condition.

## Rejection and failure rules

- Reject flattering adjectives without behavior; retain them only as `REPORTED` claims awaiting a test.
- Reject a résumé summary as an inventory; split it into specific capabilities, results, access, and evidence.
- Downgrade ordinary technology use to familiarity. Require building, operating, integrating, testing, maintaining, deep research, or teaching for stronger classifications.
- Mark an asset `permission_required`, `indirect`, or `unavailable` when the founder does not control it.
- Mark a relationship `permission_required` until a reasonable request and consent basis exist. Never promise another person's help.
- Treat self-described reputation as `REPORTED`; look for repeat trust, referrals, responsibilities, or public artifacts when authorized.
- Reject a permanent inner-strength label based on one low-stakes episode or protected/personal inference.
- Retain a failed project as an accomplishment or knowledge asset only when the completed work or learning is concrete.
- Leave distinctiveness `UNKNOWN` when the comparison basis is absent. Do not research private peers to manufacture one.
- Preserve conflicting evidence and lower confidence; never average away a material contradiction.
- Exclude or redact employer-confidential information and disputed IP. If ownership ambiguity affects planned venture use, stop that path and request qualified legal review.
- If a category remains empty after evidence inspection and one targeted question, mark it `UNKNOWN` and create a verification action; do not fill it with generic traits.
- If no resource is credibly unusual, say so. A complete ordinary inventory is better than a fabricated edge.
- If a user asks for “our advantage,” finish the resource map and hand the need-specific claim to `$unleash-advantage` after alternatives are known.
- If the next action is “think about your strengths,” replace it with a source, person, artifact, or bounded task that can verify one named claim.

## Quality gate

Before completion, verify that:

- all five categories contain concrete entries or explicit `UNKNOWN` gaps;
- each entry names an owner, access state, evidence, recency, specificity, and privacy treatment;
- Skills, Technologies, Assets, Accomplishments, Relationships, Reputation, and inner Strengths remain distinguishable even when tagged across categories;
- evidence, distinctiveness, transferability, reach, and relevance are shown separately;
- general success enablers are not mislabeled as need-specific fit;
- no resource or combination is called an advantage or validated opportunity;
- useful constraints and learned failures retain conditions and limits;
- the Markdown and YAML artifacts agree;
- exactly one real next action and one specialist handoff close the run.
