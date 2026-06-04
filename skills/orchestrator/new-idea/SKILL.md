---
name: new-idea
description: Use this skill when a traveler has only a rough holiday idea and needs help turning it into a concise, usable trip brief for a personalized itinerary. It gathers only the information needed to move forward, accepts unknowns, and captures the constraints required to plan and later adjust the trip.
---

# New Idea

## Overview

Use this skill at the start of the orchestrator flow, before any planning or generation work.
Its job is to turn vague travel intent into a concise brief for a personalized itinerary without forcing the human to know every detail up front.
The brief must carry a stable `brief_id` so later stages can target the same request without relying only on prose labels.

## Use This Skill When

- The user says things like "I want to go somewhere in autumn" or "I'm thinking about a road trip but I'm not sure where."
- The user has partial trip information and needs help articulating goals, constraints, and preferences.
- The next stage needs a structured brief, but the current input is still exploratory.

Do not use this skill once there is already a stable brief with enough information to produce plan variants.

## Inputs

- Raw human idea in natural language.
- Any known facts such as destination, trip length, dates, budget, travel companions, transport, past trips, travel style, pacing preference, or flexibility level.
- Unknowns are acceptable and must remain visible instead of being guessed. The user may explicitly answer `don't know` for destination, timing, length, or other planning fields.

## Workflow

1. Read the user's idea and separate what is known, implied, preferred, and missing.
2. Ask only high-value follow-up questions that materially improve planning.
3. Do not force the user to answer optional holiday questions. Accept `don't know`, `I don't know yet`, or equivalent uncertainty.
4. Capture adjustment-relevant context when possible: pacing tolerance, flexibility, must-do items, and what can be dropped if the trip changes.
5. When the user is undecided, optionally offer concise inspiration suggestions. Suggestions are optional, can be rejected, and must be captured as accepted or rejected instead of treated as facts.
6. Reduce question strictness when the user appears non-detailed or undecided. If enough other constraints exist, allow handoff to planning even with destination, timing, or length still marked unknown.
7. Keep assumptions explicit. Never silently fill in dates, destinations, budget, transport, or travel style.
8. Capture accessibility as a first-class constraint for both the traveler and the final document. If there are no special needs, say so explicitly and keep the default flow unchanged.
9. Produce a concise brief using `summary.response.md`.
10. Before any answer is shown to the human, run the draft through [`interaction-reviewer`](../../interaction-reviewer/SKILL.md) as an internal shadow checkpoint.
11. If `interaction-reviewer` returns a major or critical intervention, regenerate internally using its correction instructions and review the corrected draft again.
12. If critical planning blockers remain, produce `missing-input.response.md` instead of pretending the brief is complete.

## Critical vs Optional Information

Treat these as **critical only when they block the next step**:
- destination or destination type
- rough time window or season
- trip duration or length range
- travel mode if it changes route logic
- major constraints such as fixed dates, non-negotiable stops, budget ceiling, accessibility needs, or traveler mix
- flexibility level when the user already knows the trip may need adaptation
- traveler accessibility needs when they affect destination, transport, pacing, lodging, or activity choice
- document accessibility needs when they affect output readability, navigation, print, or interaction

Treat these as **helpful but optional**:
- exact budget number
- exact hotel choices
- full daily schedule
- complete packing of likes and dislikes
- detailed history of past trips

## Output Contract

- Use `missing-input.response.md` when the next stage would be weak or misleading without more user input.
- Use `summary.response.md` when there is enough information to hand off a usable brief to the `plan` skill.
- The summary is the canonical handoff artifact for the next skill.
- Include `brief_id`, `planning_style`, `unknown_fields`, `suggested_options`, `accepted_suggestions`, `rejected_suggestions`, and `handoff_readiness_reason`.
- Include accessibility fields: `traveler_accessibility`, `document_accessibility`, `mobility_constraints`, `walking_tolerance`, `transport_access_constraints`, and `readability_or_navigation_needs`.
- Every later-stage request must refer to the brief by `brief_id`, not only by destination name or prose summary.

## Guardrails

- Do not invent certainty.
- Do not ask a long questionnaire by default.
- Do not rewrite the user's intent into generic tourism language.
- Preserve the user's wording when it carries meaning.
- Keep the brief concise enough that the `plan` skill can consume it directly.
- Prepare the brief so `plan` can hand it to `travel-planner` without re-asking the basics.
- Do not expose `interaction-reviewer` reports or interventions to the human.

## Handoff

The next skill consumes the completed Markdown brief from `summary.response.md`.
