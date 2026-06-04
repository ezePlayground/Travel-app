---
name: generation
description: Use this skill when there is already a selected travel plan and the user wants final deliverables such as an article, PDF-ready content, a webpage, or all of them. It orchestrates design, content shaping, implementation, validation, and human approval while preserving constraints, tone, audience, and format selection.
---

# Generation

## Overview

Use this skill only after a plan has been selected or narrowed enough to implement.
Its job is to generate the requested deliverables by coordinating internal support skills, not to reopen early trip discovery unless a hard blocker exists.
It also handles validator repair loops and mixed revisions while preserving the selected plan IDs and artifact IDs.

## Use This Skill When

- There is a selected or nearly selected plan from the `plan` skill.
- The user has specified at least one output target such as `article`, `pdf`, or `webpage`.
- Tone, audience, and length are either known or easy to confirm.

Do not use this skill when the user still needs multiple trip directions compared side by side. That belongs in `plan`.

## Inputs

- A selected plan or near-final plan shaped like `../plan/summary.response.md`.
- Requested deliverable types: article, PDF-ready content, webpage, or any combination.
- Any final output constraints such as tone, audience, length, format rules, and must-include sections.
- Stable IDs from upstream: `brief_id`, `plan_set_id`, `plan_id`, `segment_id`, `stop_id`, and any `revision_id`.
- Any classification from `final-checker`: `revision_type`, `requires_adjuster`, `requires_regeneration`, `requires_revalidation`.

## Workflow

1. Read the selected plan and confirm which variant is being implemented.
2. Confirm deliverable types and any final style constraints.
3. Before any human-facing draft in this workflow is shown, run it through [`interaction-reviewer`](../../interaction-reviewer/SKILL.md) as an internal shadow checkpoint.
4. If `interaction-reviewer` returns a major or critical intervention, regenerate internally using its correction instructions and review the corrected draft again.
5. If critical implementation data is missing, use `missing-input.response.md` after the shadow review checkpoint.
6. If the request is a mixed revision and trip logic changed, route through [`travel-adjuster`](../../travel-adjuster/SKILL.md) before regenerating content, design, code, and validation.
7. Delegate to [`design-locker`](../../design-locker/SKILL.md) for the design document.
8. Delegate to [`content-generator`](../../content-generator/SKILL.md) for the renderer-ready content document.
9. Delegate to [`code-writer`](../../code-writer/SKILL.md) to implement the requested deliverable.
10. Delegate to [`final-validator`](../../final-validator/SKILL.md) to validate the result.
11. If `final-validator` fails, route the structured findings to `code-writer` repair mode, then send the repaired artifact back to `final-validator`.
12. Delegate to [`final-checker`](../../final-checker/SKILL.md) to collect human approval or a structured change request only after validator pass and after the final-checker prompt has passed the shadow review checkpoint.
13. If the human requests a real itinerary change, route through [`travel-adjuster`](../../travel-adjuster/SKILL.md) before regenerating outputs.
14. Produce the implementation summary using `summary.response.md`.

## Deliverable Rules

- `article`: narrative, readable, coherent, and audience-aware
- `pdf`: structure and formatting should be print-friendly and export-ready
- `webpage`: content should be renderer-friendly, scannable, and sectioned clearly
- multiple formats: shared facts and logic must remain consistent across all outputs
- mixed revision: adjust itinerary first if trip logic changed, then regenerate content/design/code and revalidate

## Output Contract

- Use `missing-input.response.md` when implementation cannot proceed safely.
- Use `summary.response.md` when final generation is complete enough to hand off or materialize artifacts.
- The summary records what was generated and under which constraints.
- The summary must record `artifact_id`, `revision_id`, validation routing, and whether repair mode ran.

## Guardrails

- Do not change the chosen plan silently.
- Do not create extra deliverables the user did not request.
- Do not over-explain when the requested output should stay concise.
- Do not under-explain when the format needs reasoning or structure.
- Keep terminology and facts consistent across all generated formats.
- Keep the canonical itinerary and all derived outputs aligned.
- Do not route failed validation to human approval. Repair first unless the failure report itself is blocked.
- Keep accessibility requirements visible through design, content, code, validation, and revision.
- Do not expose `interaction-reviewer` reports or interventions to the human.

## Handoff

This stage closes only after validation and human checking have either approved the result or returned a structured change request.
