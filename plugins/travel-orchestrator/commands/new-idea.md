---
description: Start the travel orchestrator intake flow for a user planning a trip.
---

# New Idea

Start the travel orchestrator flow.

## Instructions

1. Use the `new-idea` skill.
2. Read `skills/orchestrator/new-idea/SKILL.md` from this project if a local source is needed.
3. Treat the human's next message as the raw travel idea.
4. Follow the orchestrator handoff contracts in `skills/`.
5. Run `interaction-reviewer` internally before any human-facing answer.
6. Do not expose interaction-reviewer reports or interventions to the human.

## Opening Prompt

Ask the traveler what they know so far about the trip. Keep it natural and concise, and allow `don't know` for destination, timing, and length.
