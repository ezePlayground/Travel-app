---
name: content-generator
description: Use this skill to turn an approved travel itinerary into a renderer-ready content document. It organizes the facts, itinerary, practical notes, and editorial copy into a structure that fits webpage, article, and PDF generation without inventing new travel logic.
---

# Content Generator

## Overview

This skill is primarily invoked by `generation`, not by the end user directly.
Its job is to shape approved trip details into a content specification that a renderer or code-writing skill can implement reliably.
The output must be render-ready: `code-writer` should implement the supplied section structure, not invent it.

## Use This Skill When

- A plan has been selected.
- The trip logic already exists, but the final document still needs content structure.
- The output may be a webpage, article, PDF-ready document, or a combination.

## Inputs

- Selected plan.
- Itinerary details from `travel-planner`.
- Output type and tone constraints.
- Any must-include sections or business rules from `generation`.
- Stable IDs from upstream: `brief_id`, `plan_set_id`, `plan_id`, `segment_id`, `stop_id`, and any existing `revision_id`.
- Traveler and document accessibility constraints.

## Workflow

1. Read the selected plan and itinerary specification.
2. Decide what content sections are required for the requested output type.
3. Convert travel logic into a renderer-friendly content model with explicit payloads:
   - hero payload with title, subtitle, route badge, and metadata chips
   - section payloads with section ID, heading, intro, component type, and data items
   - itinerary payload with day or segment IDs, labels, schedule items, badges, and adjustment notes
   - table payloads with explicit column definitions and rows
   - card payloads with card type, chip sets, and comparison block definitions where needed
4. Keep the content concise, consistent, and implementation-friendly.
5. Preserve accessibility constraints as content requirements, not just notes.
6. Produce the content document using `summary.response.md`.
7. If a critical input is missing, use `missing-input.response.md`.

## Content Rules

- Do not create new travel facts here.
- Do not drift away from the approved plan.
- Organize for rendering, not only for reading.
- Preserve enough structure that `code-writer` can implement the result without guessing.
- Every section, itinerary segment, stop, table, card, comparison block, and generated artifact reference must use stable IDs where applicable.

## Output Contract

- Use `missing-input.response.md` when the approved plan is still too incomplete for implementation.
- Use `summary.response.md` to generate the canonical content document for `code-writer`.
- Include enough concrete structure that implementation is deterministic.

## Guardrails

- Keep facts, terminology, and constraints consistent.
- Match the requested output format and depth.
- Avoid over-writing copy when a compact section spec is enough.
- Keep source/provenance notes internal unless the requested deliverable explicitly includes references.

## Handoff

The next skill consumes the content document from `summary.response.md`.
