---
name: travel-adjuster
description: Use this skill to revise the canonical travel itinerary when conditions change before or during the trip. It updates the travel logic first and then prepares the new version for downstream regeneration so all final outputs stay aligned.
---

# Travel Adjuster

## Overview

This skill is invoked when the trip itself changes, not merely when wording or layout changes.
Its job is to rewrite the itinerary backbone so the rest of the system can regenerate consistent outputs.
It must preserve completed trip reality and can adjust only the affected segment IDs when a trip is in progress.

## Use This Skill When

- A flight is delayed.
- The travelers are tired and need a slower day.
- Weather, closures, transport issues, or budget changes force a revision.
- Priorities changed and the itinerary itself must adapt.

Do not use this skill for purely visual or phrasing-only changes.

## Inputs

- Current itinerary or selected plan.
- Human change request.
- Current trip constraints.
- Any live condition changes such as delay, fatigue, weather, closure, or budget shift.
- Trip state: `pre-trip`, `in-progress`, or `completed`.
- Completed and upcoming segment IDs.
- Active travelers by segment when the traveler composition changes for only part of the trip.
- Revision routing fields when feedback came from `final-checker`.

## Workflow

1. Read the current itinerary and the change request.
2. Identify whether the change affects the travel logic, final presentation, or both.
3. If travel logic changes, update the canonical itinerary first.
4. Determine the trip state and classify completed versus upcoming segments.
5. Preserve completed segments as historical reality. Do not re-suggest completed stops unless the user explicitly requests a revisit.
6. Apply traveler, energy, transport, budget, or accessibility changes only to the relevant segment IDs when scoped.
7. Preserve as much of the trip intent as possible while honoring the new constraint.
8. Mark what changed, what stayed fixed, and what needs regeneration downstream.
9. If the adjusted itinerary is ready for traveler review, ask a direct approval question and mark the state as `pending_generation_approval`.
10. If the traveler approves an adjusted itinerary with a short phrase such as "ok", "approved", "looks good", "esta bien", "esta bien gracias", "vamos", or "perfecto", route to `generation`.
11. If no output format was specified after approval, default to a local webpage article.
12. Produce the adjusted itinerary version using `summary.response.md`.
13. If the request is too vague to implement safely, use `missing-input.response.md`.

## Adjustment Rules

- Prefer minimal necessary change over a full rewrite.
- Preserve hard constraints unless the user explicitly changes them.
- If energy drops, reduce intensity before dropping the trip's core purpose.
- If timing collapses, protect the most meaningful stops first.
- For in-progress trips, do not rewrite completed segments except to mark them completed or explain why they affect upcoming choices.
- Allow traveler composition to change for only part of the trip through `active_travelers_by_segment`.
- Use `adjustment_scope_ids` to target exact segments, stops, or components.

## Output Contract

- Use `missing-input.response.md` when the request is too ambiguous to translate into itinerary logic.
- Use `summary.response.md` when the new itinerary version is ready for regeneration.
- Include `revision_type`, `requires_regeneration`, and `requires_revalidation` so mixed revisions can continue through generation.
- Include approval state: `pending_generation_approval`, `approved_for_generation`, or `needs_changes`.

## Guardrails

- Do not patch only the visible output if the itinerary itself changed.
- Do not discard the trip purpose without saying so explicitly.
- Keep the revised plan concise and actionable.

## Handoff

The next stage consumes the adjusted itinerary version from `summary.response.md`.
