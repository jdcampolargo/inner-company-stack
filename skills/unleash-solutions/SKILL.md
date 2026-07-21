---
name: unleash-solutions
description: Generate two to five meaningfully different mechanisms for closing a defined customer need without selecting a winner. Use when a research-worthy need needs solution possibilities, an idea is trapped in one product form, a requested feature must be broadened into alternative means, or manual, service, process, partnership, prevention, and product approaches need to be compared before experiments or product scope.
---

# Unleash Solutions

Turn one sufficiently defined customer need into a small, diverse portfolio of solution mechanisms. Produce testable possibilities, not a recommendation, PRD, architecture, or embellished product concept.

Read [references/playbook.md](references/playbook.md) completely before generating hypotheses. Use its artifact schema, distinctness test, mechanism moves, and rejection rules.

## Operating contract

### Decision responsibility

Decide which two to five genuinely different means deserve to remain explicit solution hypotheses for the same research-worthy need. Own breadth, causal distinctness, simplification, and traceability. Do not choose which hypothesis should win.

### Inputs

Require or locate:

- a stable opportunity ID and candidate need record;
- a reachable customer and relevant circumstance;
- separate current state, preferable state, and need gap;
- known current alternatives, including manual work, services, delay, and doing nothing;
- evidence about alternative limitations, customer behavior, goals, and constraints;
- applicable skills and technologies when already documented;
- `.icstack/evidence.jsonl`, `.icstack/assumptions.jsonl`, `.icstack/decisions.jsonl`, `.icstack/handoffs.jsonl`, and the current artifact list.

Accept a need at Gate A: research-worthy, solution-independent, and specific enough to generate mechanisms. Do not require the need to be fully validated, but carry its uncertainty into every hypothesis.

### Outputs

Create or update one `solution-hypotheses` artifact containing:

- input lineage and evidence IDs;
- the solution-independent need frame;
- a bounded current-alternative map;
- two to five retained, causally distinct hypothesis cards;
- a manual or human-delivered version when feasible;
- a prevention, removal, process, or other zero-new-product approach when feasible;
- dependencies, limitations, removals, narrowing options, assumptions, counterevidence, and disconfirming conditions;
- a diversity audit, rejected concepts with reasons, open questions, and the workflow close.

Keep hypotheses separate from evidence. Label an expected advantage as a hypothesis until `$unleash-advantage` establishes that customers value it.

### Authority boundaries

- Generate, combine, simplify, narrow, and reject malformed or duplicate mechanisms.
- Do not select or rank a winner, declare viability, validate demand, define a strategic advantage, write a PRD, choose architecture, or authorize a build.
- Do not turn a technology, feature, STARS resource, or founder preference into customer evidence.
- Do not treat “AI-powered,” automation, more features, or a new interface as distinct mechanisms without a customer-relevant causal difference.
- Do not invent a competitor gap. Let `$unleash-alternatives` own exhaustive substitution analysis.
- Do not send an unchosen hypothesis to `$unleash-wedge`; opportunity selection precedes wedge design.

### Stop condition

Stop when two to five retained hypotheses use genuinely different means to close the same need and each passes the completeness and distinctness checks. If only one means is defensible, state why every other mechanism family fails; do not invent variety. If the need cannot support even one coherent causal mechanism, return it upstream.

### Handoff contract

Choose exactly one current receiver for the current bottleneck:

1. Return an invalid, contradicted, solution-shaped, or otherwise incoherent need to
   `$unleash-needs` with the precise defect and the evidence that exposed it.
2. When a current alternatives artifact is already fresh and adequate, send the named
   hypotheses and their riskiest assumptions to `$unleash-experiment` for a cheap
   discriminating test.
3. Otherwise send the artifact and named hypothesis IDs to `$unleash-alternatives`
   with the target customer, uncertain capability claims, and substitution questions.

`$unleash-fit` and `$unleash-wedge` are later sequential receivers only after another
specialist chooses a hypothesis. They are never additional handoffs from this run.

### Artifact

Store the durable result at `.icstack/artifacts/solution-hypotheses.md`. Reuse that stable artifact on later runs, add dated revision history, and preserve previous decisions and rejected concepts rather than deleting them.

## Run the workflow

### 1. Load state before asking questions

From the venture root, run the installed CLI when available:

```text
icstack context --json
icstack status --json
icstack artifact list
```

Read the latest approved need, research, interview, alternatives, STARS, and decision artifacts that match the opportunity ID. Inspect the repository or live product only when it supplies relevant facts. Record every consumed path, identifier, and version or modification date.

If the CLI is unavailable, inspect `.icstack/project.json`, the JSONL ledgers directly under `.icstack/`, and `.icstack/artifacts/`. Use the same portable Markdown artifact and append-only evidence rules. Do not block merely because the CLI is missing.

Ask one important question only when a required fact cannot be discovered. Ask first for the missing reachable customer, then the need gap, then the relevant circumstance. Stop asking once the bottleneck is clear.

### 2. Enforce the entry gate

Restate the input as:

```text
When [specific customer] is in [circumstance], they currently [current state]
but need to reach [preferable state], leaving [consequence-bearing gap].
```

Reject or return the input to `$unleash-needs` when any of these holds:

- the customer is “everyone,” an industry, or another unreachable abstraction;
- the need is a requested implementation such as “an AI dashboard”;
- current and preferable states are indistinguishable;
- no consequence, context, or validation question is stated;
- the apparent need exists only because the founder wants to use a resource.

Record a resource-originated need as `ASSUMED` and require a higher validation burden. Never repair an invalid need by silently redefining it.

### 3. Audit evidence and alternatives

For every material claim, cite an existing evidence ID or label it `ASSUMED` or `UNKNOWN`. Keep these types distinct:

- `OBSERVED`: directly watched behavior with date and context;
- `MEASURED`: calculated or instrumented result with method and denominator;
- `REPORTED`: a person's statement, attributed and dated;
- `SOURCED`: a claim from an inspected named source with access date;
- `INFERRED`: a reasoned conclusion that cites its premises;
- `ASSUMED`: an untested belief needed to proceed;
- `UNKNOWN`: missing material information.

Append actual new evidence with `icstack evidence add` when available. Add unverified, decision-relevant beliefs with `icstack assumption add`. Never edit an old assumption into an observation; add a superseding evidence record.

List what customers do now: direct and indirect products, internal tools, manual work, services, delay, abandonment, and doing nothing. When tools are available, inspect current capability claims or primary sources before stating them as facts. If exhaustive alternatives research is absent, mark the map `BOUNDED, NOT EXHAUSTIVE` and create the exact research questions for `$unleash-alternatives`.

### 4. Generate by changing the mechanism

Generate broadly, then retain only two to five hypotheses. Use several of these moves:

1. Prevent the cause or remove the need.
2. Deliver the outcome manually as a service or concierge workflow.
3. Change the process, rule, information, timing, or training without a new product.
4. Coordinate existing providers or complement an alternative through a partner.
5. Transfer the task to a better-positioned actor.
6. Provide a physical or digital tool that enables the customer directly.
7. Automate only the step whose removal changes the outcome.
8. Narrow to a customer for whom a limitation no longer matters.

Require at least one human-delivered/manual mechanism and one zero-new-product or need-removal mechanism when feasible. If either is infeasible, record the concrete constraint. Do not count a theme, feature bundle, pricing tier, channel, screen layout, or technology swap as a distinct mechanism by itself.

Use technology or STARS combinations only after the need is framed. State what each ingredient contributes. Remove any ingredient that does no necessary work. Treat novelty as a reason to investigate, never as demand evidence.

### 5. Reduce each hypothesis to its causal core

For each candidate, write the causal chain:

```text
intervention -> changed customer behavior or condition -> preferable state
```

Then remove every feature, integration, role, and technology not needed for that chain. Produce the simplest manual version when feasible. Record what was removed and why.

Use two responses to a material limitation:

- redesign or simplify the mechanism so the limitation disappears; or
- narrow the customer or circumstance to one where the limitation does not matter.

Do not hide the tradeoff created by either move. If narrowing leaves no reachable, meaningful customer set, reject the hypothesis.

### 6. Complete and challenge every card

Use the hypothesis-card schema in the playbook. Require, at minimum:

- target customer and circumstance;
- mechanism and causal chain;
- alternative replaced, complemented, or preserved;
- expected advantage stated as a testable hypothesis;
- essential ingredients and dependencies;
- manual version and zero-new-product relation;
- limitations, disadvantages, removals, and narrowing option;
- supporting, conflicting, and missing evidence;
- critical assumptions and specific disconfirming evidence;
- one candidate cheap test, without committing the experiment owner.

Try to falsify the mechanism. Preserve counterevidence. A coherent card can remain despite uncertainty; a vague card cannot.

### 7. Apply the distinctness and failure checks

Retain two hypotheses as different only when they change at least one of:

- the cause being acted on;
- the actor doing the work;
- the sequence or location of intervention;
- the delivery model or transfer of responsibility;
- whether the need is prevented, served, coordinated, or enabled.

Regenerate or reject when:

- all candidates are the same product with different features;
- the mechanism cannot explain how it changes the customer's state;
- the customer must adopt the full vision before receiving value;
- a technology is included only because it is fashionable or available;
- an allegedly unique approach is an uninspected current alternative;
- the manual version exposes that software is unnecessary and the card refuses to remove it;
- the limitations violate a known non-negotiable constraint;
- the candidate depends on an inaccessible resource or unauthorized external action;
- the only support is compliments, founder conviction, or a market-size claim.

Label a modest same-axis improvement `FRAGILE QUANTITATIVE CLAIM`; do not present it as differentiation. Keep it only if it remains a coherent mechanism worth testing.

### 8. Write state and hand off

Create or update `.icstack/artifacts/solution-hypotheses.md` using the playbook template. Do not use `icstack artifact create` for this canonical record because that command creates a dated snapshot rather than updating the stable path. Do not overwrite an unrelated artifact.

Run, when available:

```text
icstack handoff check --from unleash-solutions --to <next-skill> --artifact .icstack/artifacts/solution-hypotheses.md --headings "# Solution Possibilities,## Input Lineage,## Need Frame,## Current Alternatives,## Solution Hypotheses,## Cross-Hypothesis Checks,## Rejections and Open Questions,## Workflow Close"
icstack validate
```

Set `<next-skill>` to the one receiver selected by the handoff contract. Fix validation or missing-heading failures before reporting completion.

End with exactly these fields:

```text
STATUS: done | done with concerns | blocked | needs context
DECISION: Generated <count> distinct hypotheses for <opportunity-id>; no winner selected. | No justified hypothesis set because <reason>.
EVIDENCE: <artifact path>; strongest support; strongest conflict or unknown.
NEXT ACTION: <one owner> will <one concrete action> by/until <completion condition>.
HANDOFF: <$unleash-needs, $unleash-alternatives, or $unleash-experiment> receives <artifact path, hypothesis IDs when any, and exact defect/questions/assumptions>.
```

Never end with “think about it,” “do more research,” or “keep building.”
