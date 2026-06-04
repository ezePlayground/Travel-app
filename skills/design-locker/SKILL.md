---
name: design-locker
description: Use this skill to create a stable design document for final travel deliverables. It applies the canonical editorial travel design system extracted from the local webpage and adapts only content-fit decisions while keeping typography, palette, spacing, layout language, and interaction style consistent.
---

# Design Locker

## Overview

This skill is primarily invoked by `generation`, not by the end user directly.
Its job is to lock the final visual system so every generated travel document follows the same core identity.

## Use This Skill When

- A selected travel plan is ready to become a webpage, article, or PDF-ready document.
- The content shape is known, but the final visual specification still needs to be produced.
- The renderer must stay consistent with the house travel design system.

Do not treat the live page as a per-run input. The fixed reference lives in `../orchestrator/references/travel-web-design-spec.md`.

## Inputs

- The selected plan or itinerary direction.
- The intended output type: webpage, article, PDF-ready content, or a combination.
- The content shape: section list, information density, tables vs cards, and any must-have components.
- Document accessibility needs such as readable density, clearer hierarchy, stronger grouping, simplified navigation, keyboard clarity, or print clarity.

## Reference Source

Read `../orchestrator/references/travel-web-design-spec.md` before drafting the design document.
That file is the stable design extraction from the current local travel page and defines the non-negotiable visual system.

## Workflow

1. Read the travel design specification and keep its palette, typography, spacing, surface treatment, and interaction rules fixed.
2. Read the selected plan and determine the content density and section order needed for this run.
3. Decide only the content-fit adjustments:
   - which sections appear
   - which cards are compact vs large
   - which tables need mobile fallbacks
   - where to emphasize summary, itinerary, or practical data
4. Apply accessibility presentation rules only as contract-level adaptations within the same visual system.
5. Produce a design document using `summary.response.md`.
6. If critical content-shape decisions are missing, produce `missing-input.response.md`.

## Non-Negotiable Design Rules

- Keep the editorial travel identity stable.
- Keep the same color family and typography family.
- Keep the rounded card language and soft gradient atmosphere.
- Keep the design practical and readable for itinerary-heavy content.
- Do not replace the visual system with a new theme, brand, or trend.
- Accessibility adaptations may adjust density, hierarchy, grouping, navigation simplicity, print clarity, and keyboard clarity while preserving palette, typography family, card language, and overall identity.

## Output Contract

- Use `missing-input.response.md` when the content shape is too incomplete to specify the page cleanly.
- Use `summary.response.md` to produce the final design document for `code-writer`.
- Include `document_accessibility`, `readability_or_navigation_needs`, and accessibility presentation decisions.

## Guardrails

- Do not ask for a visual reference if the canonical design spec already exists.
- Do not invent a second design system.
- Do not change the palette, font stacks, or general tone.
- Do not design for a dashboard if the content is editorial.

## Handoff

The next skill consumes the design document from `summary.response.md`.
