---
schema_version: 1
artifact_id: {{ARTIFACT_ID}}
project_id: {{PROJECT_ID}}
owner: unleash-qa
created_at: {{DATE}}
status: draft
---

# {{TITLE}}

## Decision

Does the actual runnable product satisfy the approved acceptance criteria and critical user journeys?

## Evidence

| Environment | Test or journey | Expected | Observed | Result | Evidence locator |
|---|---|---|---|---|---|
| | | | | pass / fail / blocked | |

## Contradictions and unknowns

Record unavailable environments, flaky checks, seed-data limits, accessibility gaps, and untested risk.

## Work product

- Build and environment identity:
- Automated test commands and results:
- Manual behavior journeys:
- Error, empty, permission, offline, recovery, and destructive flows:
- Accessibility and responsive checks:
- Regression scope:
- Defects with reproducible steps and severity:

## Recommendation

Return exactly one behavior verdict: `verified`, `blocked`, or `incomplete`, with the strongest pass, failure, and untested limitation.

## Next action

One fix, retest, or release action with owner and completion condition.

## Handoff

Choose exactly one registered receiver.

- Receiver:
- Input artifact paths and evidence IDs:
- Open assumptions:
- Decision requested:
- Acceptance condition:
