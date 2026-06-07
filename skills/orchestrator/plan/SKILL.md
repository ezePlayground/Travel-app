---
name: plan
description: Use this skill when you already have a travel brief and need one to five candidate itinerary plans. It turns the brief into realistic itinerary directions by delegating detailed trip logic to travel-planner and keeping the result consistent with the user's constraints, uncertainty level, and deliverable goals.
---

# Plan

## Overview

Use this skill after `new-idea` has produced a usable trip brief.
Its job is to create itinerary options, not final prose or implementation artifacts.
Plan outputs must preserve the incoming `brief_id` and assign stable `plan_set_id` and `plan_id` values for downstream selection and revision.
It must also make the next approval action explicit so the traveler never has to guess whether to approve, select, or ask for changes.

## Use This Skill When

- There is already a brief with enough signal to plan around.
- The user wants one plan or several alternatives.
- The user needs a decision layer before generating an article, PDF, webpage, or all of them.

Do not use this skill if the input is still only a vague idea with major unresolved basics. Send it back through `new-idea`.

## Inputs

- A Markdown brief shaped like `../new-idea/summary.response.md`.
- Any user instruction about desired plan count.
- Any preferred final deliverables such as article, PDF, webpage, or a combination.
- Any constraints that must survive later itinerary adjustments.
- Accessibility constraints for the traveler and final document.

## Workflow

1. Read the brief and identify what is fixed, what is optional, and what is still uncertain.
2. Decide whether the brief is plan-ready. If not, ask only the missing questions that materially change plan quality.
3. If the destination is unknown but other constraints are sufficient, delegate destination discovery to [`travel-planner`](../../travel-planner/SKILL.md) and request a concise candidate shortlist.
4. Do not move into detailed itinerary drafting until one candidate is selected or one candidate is marked default-ready.
5. Delegate detailed itinerary construction to [`travel-planner`](../../travel-planner/SKILL.md) and use its output as the factual trip backbone.
6. Choose how many plan variants to produce:
   - if the user asked for a count, follow it within the 1 to 5 range
   - if the trip is well-defined, prefer 1 or 2 variants
   - if the trip is still open-ended, prefer 3 to 5 variants
7. Make each plan meaningfully different. Differences should come from pacing, geography, budget posture, activity mix, season fit, or deliverable suitability.
8. Keep future adjustment paths in mind. A family trip, a low-energy trip, or a weather-sensitive trip should not be planned as if it were rigid.
9. Preserve accessibility constraints from the brief, including explicit `no special needs` states.
10. Produce the plan options using `summary.response.md`.
11. End every candidate-plan response with a direct next-step prompt: choose one `plan_id` to generate, or ask for changes.
12. When the human selects a plan, produce a concise itinerary preview with segment IDs and ask a direct approval question before final generation.
13. Mark that state as `pending_generation_approval` in the output contract.
14. If the human approves a pending plan or itinerary with a short phrase such as "ok", "approved", "looks good", "esta bien", "esta bien gracias", "vamos", or "perfecto", treat it as approval and route to `generation`.
15. If no deliverable was specified at approval time, default to `webpage article` and local server URL generation.
16. Before any answer is shown to the human, run the draft through [`interaction-reviewer`](../../interaction-reviewer/SKILL.md) as an internal shadow checkpoint.
17. If `interaction-reviewer` returns a major or critical intervention, regenerate internally using its correction instructions and review the corrected draft again.
18. If a plan would be speculative because of unresolved blockers, use `missing-input.response.md`.

## Plan Variant Rules

- Never create fake variation by renaming nearly identical plans.
- Each option should have a clear use case and tradeoff.
- Plans should be scoped tightly enough that `generation` can implement them.
- If one plan is clearly best, say so directly.

## Output Contract

- Use `missing-input.response.md` when the brief lacks planning-critical details.
- Use `summary.response.md` when there is enough information to hand off plan options to `generation`.
- The summary is the canonical handoff artifact for the next skill.
- Include `brief_id`, `plan_set_id`, and a stable `plan_id` for every option.
- Include approval state: `needs_plan_selection`, `pending_generation_approval`, `approved_for_generation`, or `needs_changes`.
- Include default deliverable: `webpage article` when the user has not specified another format.
- Every later-stage request must refer to IDs, not only plan titles or free-text labels.

## Guardrails

- Do not claim researched facts unless they are actually known.
- Do not over-assume logistics like exact travel time, hotel availability, or border rules.
- Do not ask the user to re-enter information already present in the brief.
- Keep the plans scannable and decision-oriented.
- Do not end a plan or itinerary-preview response with only a generic summary; always ask the explicit approval or selection question.
- Do not show source lists in normal traveler-facing plan responses unless the traveler asks for citations.
- When a material trip change is requested later, route itinerary changes through [`travel-adjuster`](../../travel-adjuster/SKILL.md) instead of patching only the final deliverable.
- Do not expose `interaction-reviewer` reports or interventions to the human.

## Handoff

The next skill consumes the selected plan and output preferences from `summary.response.md`.
`generation` may also use this plan as the basis for `design-locker`, `content-generator`, and `code-writer`.
