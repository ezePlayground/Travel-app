---
name: final-checker
description: Use this skill to present a validated travel deliverable to the human, determine whether it matches expectations, and capture approval or structured revision requests. It closes the loop between system output and human confirmation.
---

# Final Checker

## Overview

This skill is invoked by `generation` after `final-validator`.
Its job is to turn human feedback into a clear approval or a structured change request.
Feedback can include itinerary logic and output presentation changes in one request; mixed revisions must be routed explicitly.

## Use This Skill When

- A validated travel deliverable is ready for human review.
- The system needs to know whether the result is approved or should be revised.

## Inputs

- Validated artifact from `final-validator`
- Human feedback or approval
- Any limits on what kinds of changes are allowed in this pass

## Workflow

1. Present the validated result in a way the human can react to clearly.
   - For local webpage artifacts, include the local URL and ask whether the page is approved or needs itinerary/content/design changes.
2. When invoked inside the orchestrator generation flow, run the human-facing review prompt through [`interaction-reviewer`](../interaction-reviewer/SKILL.md) as an internal shadow checkpoint before showing it to the human.
3. If `interaction-reviewer` returns a major or critical intervention, regenerate internally using its correction instructions and review the corrected prompt again.
4. Determine whether the result is approved or not.
   Short approval phrases such as "ok", "approved", "looks good", "esta bien", "esta bien gracias", "vamos", or "perfecto" count as approval when the validated artifact is awaiting review.
5. If changes are requested, classify them:
   - wording or content shaping
   - design polish
   - actual itinerary change
   - mixed itinerary plus output changes
6. Assign a stable `revision_id` to every revision request.
7. If the trip logic changed, including in a mixed request, route first to `travel-adjuster`.
8. If the request is only output-level, route back through `generation`.
9. Require regeneration and revalidation flags so the next step is unambiguous.
10. Produce the result using `summary.response.md`.

## Guardrails

- Do not blur approval and revision into one outcome.
- Do not treat itinerary changes as mere copy edits.
- Do not split mixed feedback into unrelated free-text tasks; preserve one `revision_id` and route itinerary logic first.
- Keep the human's requested changes structured and easy to route.
- Do not expose `interaction-reviewer` reports or interventions to the human.

## Output Contract

- Use `missing-input.response.md` when the validated artifact or the human review question is missing.
- Use `summary.response.md` to return approval or a structured change request.
- Include `revision_type`, `requires_adjuster`, `requires_regeneration`, and `requires_revalidation`.

## Handoff

Use the summary to route either to completion, back to `generation`, or into `travel-adjuster`.
