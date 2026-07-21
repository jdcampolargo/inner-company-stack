---
name: unleash-star-opportunities
description: Generate founder-specific customer-need hypotheses from unusual STARS resources and pair or three-way intersections. Use after a STARS inventory exists when a founder wants unique opportunity candidates, resource-to-need mapping, systematic combination analysis, duplicate screening, or a guard against a technology in search of a problem, and before need, market, interview, differentiation, or founder-fit validation.
---

# Unleash Star Opportunities

Turn unusual Skills, Technologies, Assets and Accomplishments, Relationships and
Reputation, and inner Strengths into candidate customer needs. Treat every
resource-led candidate as an assumption with extra validation burden, not as a
validated opportunity.

Read [references/playbook.md](references/playbook.md) before selecting specialized
resources, enumerating combinations, screening duplicates, or writing the artifact.

## Decision responsibility

Decide which resource-led need hypotheses are coherent enough to send into need
validation, or record that no useful intersection was found. Own candidate generation
and combination quality only.

## Inputs

- Read `.icstack/project.json`, `.icstack/evidence.jsonl`,
  `.icstack/assumptions.jsonl`, `.icstack/experiments.jsonl`,
  `.icstack/decisions.jsonl`, `.icstack/handoffs.jsonl`,
  `.icstack/artifacts/`, and current status.
- Require an evidence-linked STARS inventory with stable resource IDs, owners,
  category, access, recency, and specialization.
- Read the current needs tree, passion or field constraints, technology map, existing
  opportunity candidates, rejected candidates, and their rejection reasons.
- Inspect relevant repositories, prototypes, or technical records only when they
  establish firsthand competence or resource access.

## Outputs

- Create or update a resource-to-need map.
- Create a canonical pair matrix and a scoped three-way matrix with expected and
  generated combination counts.
- Create candidate need records with ingredient contributions, evidence labels,
  assumptions, duplicate status, failure warnings, one hard validation question, and
  one smallest useful evidence action.
- Record excluded resources, merged duplicates, dropped combinations, repeated
  rejections, and technology-in-search-of-problem warnings.
- Create or update the stable artifact
  `.icstack/artifacts/stars-intersections.md` and return its exact path.

## Authority boundaries

- Generate, merge, recombine, park, or drop hypotheses from this search.
- Do not declare a need real, frequent, intense, unsatisfied, or valuable.
- Do not call a resource an advantage, choose an opportunity, define a product,
  approve engineering work, or move a candidate into founder-fit scoring.
- Do not reward novelty, technical feasibility, or a large combination count.
- Do not infer access to a relationship, confidential information, employer-owned
  intellectual property, private finances, or a protected personal characteristic.
- Do not revive a rejected candidate without identifying a changed premise or new
  evidence. Preserve the earlier rejection and its lineage.

## Establish the working surface

1. Check whether `icstack` is available.
2. When available, run `icstack project-root`, `icstack context --json`,
   `icstack status --json`, and `icstack artifact list` from the venture project.
3. Create or update `.icstack/artifacts/stars-intersections.md` with the available
   file-editing tool. Preserve prior candidate IDs, decisions, contrary evidence, and
   a dated run-history entry instead of replacing lineage.
4. When the CLI is unavailable, locate the nearest `.icstack/` directory and read its
   canonical root files directly. Use the same portable Markdown artifact and
   append-only evidence discipline. Do not stop at advice because the CLI is missing.
5. Inspect discoverable files before asking a question. Ask only one blocking question
   at a time and stop asking when the missing input or next owner is clear.

## Check the input gate

1. Reject a resume summary or generic founder biography as a sufficient STARS input.
2. Require concrete resource evidence, realistic access, and an owner. Mark unsupported
   or relationship-dependent access as `ASSUMED` or `UNKNOWN`.
3. Normalize synonyms and cross-category repeats into one canonical resource ID. Keep
   category tags, but do not count the same underlying resource twice.
4. Separate need-specific resources from general execution enablers. Do not treat
   savings, diligence, enthusiasm, or perseverance alone as a unique need-discovery
   resource.
5. If no usable inventory exists, stop with `NEEDS_CONTEXT` and hand back to
   `$unleash-stars`. Name the exact missing fields.
6. If employer ownership, confidentiality, consent, or resource access is materially
   disputed, exclude that resource and record the issue. Do not build a candidate on it.

## Select unusual, specialized STARS

1. Rank resources for search priority, not opportunity quality. Use evidence depth,
   specificity, scarcity, actual access, transfer potential, and recency.
2. Prefer firsthand technical or domain knowledge, unusual information or controlled
   assets, demonstrated accomplishments, reachable relationships, established
   reputation, and behavior-backed strengths.
3. Give emerging or adjacent technologies additional search attention without giving
   them demand credit.
4. Select a legible pool of six to ten high-priority resources. If more qualify,
   partition them by adjacent domain, explain the partition, and disclose what remains
   unenumerated.
5. Keep at least one resource from a different STARS category when it adds a distinct
   function such as access, interpretation, delivery, trust, or execution.

## Build the resource-to-need map

For each selected resource:

1. State what the founder can actually do, know, reach, control, or repeatedly sustain.
2. List customer situations, tasks, constraints, or outcomes the resource could change.
3. Map the resource to existing need IDs before inventing a new need.
4. Test transfers into adjacent customers, workflows, geographies, or applications.
5. Record the mechanism as:

```text
resource -> usable capability -> customer and circumstance -> current behavior
-> preferable outcome -> hypothesized gap
```

6. Write unknown frequency, intensity, alternatives, or access as `UNKNOWN`; do not
   fill gaps with plausible prose.

## Enumerate pairs and triples

1. Sort resource IDs inside every combination and use that sorted sequence as the
   canonical key.
2. Generate every unique pair in the selected pool. Verify the count with
   `C(n,2) = n(n-1)/2`. Omit self-pairs and mirrored duplicates.
3. Make the pair search legible before evaluating triples. Record a disposition for
   every pair, including `hypothesize`, `duplicate`, `recombine`, `no_contribution`,
   or `park`.
4. Generate triples only from the disclosed specialized pool or a documented subset.
   Verify the count with `C(n,3) = n(n-1)(n-2)/6`.
5. Require each ingredient to contribute a distinct function. Remove any ingredient
   whose absence leaves the customer, mechanism, and outcome unchanged.
6. Generate broadly before ranking. Aim for at least ten raw associations when the
   matrix supports them, but never invent filler to meet a quota.
7. Retain at least three coherent need hypotheses or document a justified
   `no useful intersection found` result after the systematic search.

## Write candidate needs, not product pitches

For every retained candidate, record:

- stable candidate ID and canonical resource combination;
- a reachable customer or organization in a specific circumstance;
- current state and observable current behavior;
- preferable state and the hypothesized need gap;
- current products, services, manual work, delay, or doing nothing, or `UNKNOWN`;
- the combined capability and the distinct contribution of every resource;
- why these resources may let this founder notice, reach, or test the need earlier;
- evidence for and against, each with an epistemic label and ID;
- every critical assumption, with resource-first bias marked `high` risk;
- one question whose answer could disconfirm the need;
- the smallest research, observation, or interview action that can answer it;
- status `candidate` and disposition `send_to_needs`, `recombine`, `merge`, `park`,
  or `drop`.

Express the need without naming a feature or technology. Keep any possible solution in
a separate `solution_hypotheses` field.

## Apply the extra validation burden

1. Label every new resource-led need claim `ASSUMED`, even when the resource itself is
   `OBSERVED` or `SOURCED`.
2. Add each retained need assumption with `icstack assumption add --risk high` when
   the CLI is available. Use the hard validation question to define `--test`.
3. Use current research tools when available to screen each retained candidate for the
   exact combination, obvious alternatives, and prior commercialization. Open the
   strongest primary sources, record direct URLs and access dates, and capture relevant
   conflicting results.
4. Record current product and market facts with `icstack evidence add` using
   `market-source` or `competitor-source`. Keep inference separate from the source.
5. Treat search silence only as `UNKNOWN`. Do not call it novelty, demand, or an unmet
   need.
6. Never invent customer testimony. When customer access is unavailable, mark the
   candidate `UNVERIFIED` and specify whom to observe or interview, doing what, and what
   result would disconfirm the hypothesis.
7. Require `$unleash-needs`, followed by `$unleash-market` or
   `$unleash-interviews`, before `$unleash-fit`, `$unleash-choose`, solution design, or
   product work.

## Screen duplicates and failure modes

Compare customer, circumstance, current state, preferable state, need gap, mechanism,
and resource set against current, parked, and rejected candidates.

- Merge an exact need duplicate and retain all resource-combination lineage.
- Treat the same need with a different combination as a resource variant, not a new
  need.
- Keep the same combination for a materially different customer or circumstance as a
  separate hypothesis.
- Keep an old rejection closed unless new evidence or a changed premise directly
  addresses its reason.
- Drop a combination from this search when no specific customer situation can be
  named, the need cannot be expressed without the technology, an ingredient contributes
  nothing, the resource is unavailable or impermissible, or the record is only a
  duplicate.
- Recombine or narrow when the need is generic and served by powerful alternatives,
  the thesis is merely faster, cheaper, or better on an incumbent dimension, or a
  complementary role is more coherent than head-on substitution.
- Route an evidence-poor but coherent need to validation. Lack of evidence is not proof
  that the need is false.

## Stop condition

Stop only after:

- recording input versions, evidence IDs, assumptions, and rejected-candidate lineage;
- reconciling duplicate resources and candidates;
- disclosing the specialized pool and exclusions;
- matching expected and generated pair and triple counts for the chosen scope;
- considering the highest-priority intersections before ranking candidates;
- testing each retained combination for ingredient necessity;
- producing at least three coherent candidates or a justified no-intersection result;
- giving every retained candidate one hard validation question and one evidence action;
- writing the artifact without labeling any candidate validated or advantageous; and
- selecting one real next action, owner, and observable completion condition.

## Handoff contract

Choose exactly one current receiver for the current bottleneck:

1. If the inventory is missing, stale, internally inconsistent, or contains unsupported
   resource claims, return it to `$unleash-stars` with the exact resource IDs and proof
   defects.
2. If the inventory is sound but an otherwise coherent candidate is blocked by one
   inaccessible or missing resource, send that gap to `$unleash-gaps` without claiming
   the need is valid.
3. Otherwise send every surviving candidate, or the justified no-intersection result,
   to `$unleash-needs` for observation-led need refinement or rejection.

Provide the exact stars-intersections artifact path, existing needs-tree path, evidence
and assumption IDs, duplicate lineage, rejection history, requested decision, and
completion condition. Never name a second current receiver.

When the CLI is available, run:

```text
icstack handoff check --from unleash-star-opportunities --to <next-skill> --artifact .icstack/artifacts/stars-intersections.md --headings "# STARS Intersections,## Run Metadata,## Input Lineage,## Specialized Resource Pool,## Resource-to-Need Map,## Pair Matrix,## Triple Matrix,## Decision,## Candidates,## Rejections and Warnings,## Evidence and Assumptions,## Next Action,## Handoff"
```

Run `icstack validate` after the handoff check. Correct failures owned by this skill.
Report failures in another specialist's artifact without modifying that artifact.

Set `<next-skill>` to the one receiver selected above. Never hand an unvalidated
candidate directly to fit, choice, design, or build.

Return exactly:

```text
STATUS: DONE | DONE_WITH_CONCERNS | BLOCKED | NEEDS_CONTEXT
DECISION: <candidates sent to need validation, or why none justify validation>
EVIDENCE: <artifact path plus strongest supporting and conflicting evidence IDs>
OPEN ASSUMPTIONS: <assumption IDs, or none>
NEXT ACTION: <one action, one owner, one observable completion condition>
HANDOFF: <next specialist, exact artifact, requested decision, completion condition>
```

## Artifact ownership

Own `.icstack/artifacts/stars-intersections.md`. Update only this specialist's
sections. Preserve prior decisions, negative evidence, candidate IDs, and lineage when
revising it.
