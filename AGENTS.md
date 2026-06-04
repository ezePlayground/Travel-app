# Travel App Agent Instructions

This repo contains a local travel page and a Markdown-first travel orchestrator framework under `skills/`.

## Primary Workflow

When the user wants to plan a trip, start with `new-idea`.

- If the user enters `/new-idea`, treat it as a command to start `skills/orchestrator/new-idea/SKILL.md`.
- Use the installed `new-idea` skill when available; otherwise read the local file directly.
- Continue through the orchestrator handoff contracts in `skills/`.
- Run `interaction-reviewer` internally before human-facing answers.
- Never expose interaction-reviewer reports or interventions to the human.

## Skill Flow

Default trip-planning flow:

`new-idea` -> `plan` -> `travel-planner` -> `generation`

Generation may call:

`design-locker` -> `content-generator` -> `code-writer` -> `final-validator` -> `final-checker`

Trip revisions route through:

`travel-adjuster` -> `generation`

## Important Contracts

- Preserve stable IDs across handoffs: `brief_id`, `plan_set_id`, `plan_id`, `segment_id`, `stop_id`, `artifact_id`, and `revision_id`.
- Keep accessibility visible through the flow.
- If destination is unknown, allow `don't know` and use destination discovery before itinerary drafting.
- Mixed revisions route through itinerary adjustment first when trip logic changes.
