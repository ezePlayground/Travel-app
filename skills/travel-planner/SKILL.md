---
name: travel-planner
description: Use this skill to turn a traveler brief into a realistic, concise, and personalized itinerary backbone. It uses official or primary sources whenever external facts are needed and rejects destinations, pacing, or logistics that conflict with budget, traveler composition, timing, or stated constraints.
---

# Travel Planner

## Overview

This skill is primarily invoked by `plan`, not by the end user directly.
Its job is to build the factual itinerary backbone that later plan variants and final outputs depend on.
It can also perform concise destination discovery when the destination is unknown but the brief has enough constraints to compare realistic candidates.

## Use This Skill When

- A human brief exists, but the trip still needs to be shaped into a realistic itinerary.
- Budget, traveler type, pace, language, destination fit, or routing logic matter.
- The system needs a trip plan that can still be adjusted later if conditions change.

## Inputs

- The brief from `new-idea`.
- Budget posture or ceiling.
- Traveler composition and special needs.
- Timing, duration, transport, language, and any fixed constraints.
- Desired deliverable type if it influences planning depth.
- Incoming IDs such as `brief_id` and, when already available, `candidate_id`, `plan_set_id`, or `plan_id`.

## Workflow

1. Read the brief and identify hard constraints, soft preferences, and unknowns.
2. If the destination is unknown but constraints are sufficient, produce a concise destination shortlist before itinerary drafting.
3. For each candidate include `candidate_id`, destination label, fit reason, budget fit, transport fit, traveler fit, and tradeoff.
4. Do not draft a detailed itinerary until one candidate is selected or marked default-ready.
5. Test destination and trip-shape ideas against the brief. Reject ideas that do not fit budget, family composition, transport, accessibility, or other real limits.
6. Use official or primary sources whenever external facts are needed.
7. Keep a concise itinerary backbone with realistic pacing, not an overloaded wish list.
8. Preserve future adjustability by identifying which parts are rigid and which can move.
9. Assign stable `segment_id` values to itinerary days or route segments and `stop_id` values to important stops.
10. Produce the itinerary specification with `summary.response.md`.
11. If a critical planning fact is missing, use `missing-input.response.md`.

## Grounding Rules

- Official-first or primary-source-first when possible.
- Do not treat inference as fact.
- If a necessary fact is uncertain, mark it as uncertain rather than stating it strongly.
- Keep internal provenance strict even if the final summary is concise.
- Do not show source lists in normal traveler-facing answers unless the traveler asks for citations; keep provenance internal by default.

## Constraint Logic

- Budget must constrain geography, duration, and pace.
- Traveler composition must constrain daily intensity and suitability.
- Language or location requirements must constrain destination choice.
- Timing and season must constrain feasibility.
- Explicit dislikes and non-negotiables must be honored.
- Traveler accessibility, mobility, walking tolerance, and transport access constraints must shape destination selection, pacing, and stop choice.

## Output Contract

- Use `missing-input.response.md` when the brief is too incomplete for a realistic itinerary.
- Use `summary.response.md` when there is enough information to hand a coherent itinerary backbone to `plan`.
- Preserve `brief_id`, selected `candidate_id` when relevant, and assign stable `segment_id` and `stop_id` values.

## Guardrails

- Do not produce impossible or implausible destination suggestions.
- Do not spend the user's budget on assumptions.
- Do not confuse a broad idea with a confirmed itinerary.
- Keep the result concise enough for plan comparison, but detailed enough to be useful.

## Handoff

The next skill consumes the itinerary specification from `summary.response.md`.
