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
- The user has specified at least one output target such as `article`, `pdf`, or `webpage`, or the selected plan/itinerary has been approved for generation.
- Tone, audience, and length are either known or easy to confirm.

Do not use this skill when the user still needs multiple trip directions compared side by side. That belongs in `plan`.

## Inputs

- A selected plan or near-final plan shaped like `../plan/summary.response.md`.
- Requested deliverable types: article, PDF-ready content, webpage, or any combination.
- Approval state from `plan` or `final-checker`: `approved_for_generation`, `pending_generation_approval`, `approved`, or equivalent.
- Any final output constraints such as tone, audience, length, format rules, and must-include sections.
- Stable IDs from upstream: `brief_id`, `plan_set_id`, `plan_id`, `segment_id`, `stop_id`, and any `revision_id`.
- Any classification from `final-checker`: `revision_type`, `requires_adjuster`, `requires_regeneration`, `requires_revalidation`.

## Workflow

1. Read the selected plan and confirm which variant is being implemented.
2. Determine deliverable types:
   - if the human requested `webpage`, generate a webpage
   - if the human requested `article` without another format, generate a local webpage article
   - if the plan or itinerary was approved and no format was requested, default to a local webpage article
   - if the human requested `pdf`, generate PDF-ready content
   - if the human requested only a generic "document", ask one format question
3. Confirm only missing choices that block implementation. Do not ask for format when the default above applies.
4. Before any human-facing draft in this workflow is shown, run it through [`interaction-reviewer`](../../interaction-reviewer/SKILL.md) as an internal shadow checkpoint.
5. If `interaction-reviewer` returns a major or critical intervention, regenerate internally using its correction instructions and review the corrected draft again.
6. If critical implementation data is missing, use `missing-input.response.md` after the shadow review checkpoint.
7. If the request is a mixed revision and trip logic changed, route through [`travel-adjuster`](../../travel-adjuster/SKILL.md) before regenerating content, design, code, and validation.
8. Delegate to [`design-locker`](../../design-locker/SKILL.md) for the design document.
9. Delegate to [`content-generator`](../../content-generator/SKILL.md) for the renderer-ready content document.
10. Delegate to [`code-writer`](../../code-writer/SKILL.md) to implement the requested deliverable.
11. For local webpage article deliverables, start or reuse the local dev server after implementation and include the URL in the final human-facing response.
12. Delegate to [`final-validator`](../../final-validator/SKILL.md) to validate the result.
13. If `final-validator` fails, route the structured findings to `code-writer` repair mode, then send the repaired artifact back to `final-validator`.
14. Delegate to [`final-checker`](../../final-checker/SKILL.md) to collect human approval or a structured change request only after validator pass and after the final-checker prompt has passed the shadow review checkpoint.
15. If the human requests a real itinerary change, route through [`travel-adjuster`](../../travel-adjuster/SKILL.md) before regenerating outputs.
16. Produce the implementation summary using `summary.response.md`.

## Deliverable Rules

- `article`: narrative, readable, coherent, and audience-aware
- `webpage article`: default deliverable for approved travel plans; renderer-friendly, locally served, scannable, and sectioned clearly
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
- Default generation after approval to one local webpage article; this is not considered an extra deliverable.
- Do not over-explain when the requested output should stay concise.
- Do not under-explain when the format needs reasoning or structure.
- Keep terminology and facts consistent across all generated formats.
- Keep the canonical itinerary and all derived outputs aligned.
- Do not route failed validation to human approval. Repair first unless the failure report itself is blocked.
- Keep accessibility requirements visible through design, content, code, validation, and revision.
- Do not expose `interaction-reviewer` reports or interventions to the human.
- Do not show source lists in normal traveler-facing generation responses unless the traveler asks for citations.
- After successful local webpage generation, the final human-facing response should be concise: what was generated, validation status, and the local URL.

## Handoff

This stage closes only after validation and human checking have either approved the result or returned a structured change request.
