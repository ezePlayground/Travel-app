---
name: code-writer
description: Use this skill to implement the final travel deliverable from an approved design document and content specification. It writes the webpage or document cleanly, follows best coding practices, and does not invent content or drift away from the approved design system.
---

# Code Writer

## Overview

This skill is invoked by `generation` after the design and content documents are complete.
Its job is to implement the final deliverable cleanly and predictably.
It also has a repair mode for artifacts that failed `final-validator`.
It must read the live trip dossier only as a context-preservation check; the content document remains the implementation source of truth.

## Use This Skill When

- The design document is approved.
- The content document is approved.
- The final output format is known.

## Inputs

- Design document from `design-locker`
- Content document from `content-generator`
- The live trip dossier at `saved-plans/{brief_id}.md`
- Technical constraints from `generation`
- Stable IDs from content and design contracts, including `artifact_id`, `section_id`, `segment_id`, and `stop_id`.
- Validator findings when entering repair mode.

## Workflow

1. Read the live trip dossier for context preservation.
2. Read the design document and treat it as authoritative.
3. Read the content document and treat it as authoritative.
4. Implement only the requested deliverable types.
5. Preserve accessibility, semantic structure, responsiveness, and print or export behavior where relevant.
6. Implement the supplied content structure deterministically. Do not invent section structure when the content document provides hero, section, itinerary, table, card, and comparison payloads.
7. For local webpage article deliverables, keep the implementation scannable: compact day cards, expandable detail, no duplicated summary blocks, no stale copy from previous trips, and preserved activity filters when supplied.
8. For webpage and webpage-article deliverables, implement place imagery from the content document:
   - use only supplied real free-to-use image payloads
   - render meaningful `alt` text
   - include unobtrusive attribution or source metadata when required by the image license or supplied by the content document
   - preserve stable sizing, aspect ratio, lazy loading, and responsive cropping so images do not break card layout
   - preserve the travel blog place-card pattern from the canonical design spec: image first, real-place visual meaning first, subtle category overlay only as support
   - do not render a supplied image if its content payload marks the representation check as failed, blocked, or location-ambiguous
   - do not substitute generic stock images, unsourced images, incorrect-location images, watermarked images, or AI-generated images unless the content document explicitly allows a generated image for a non-place visual
9. For webpage and webpage-article deliverables with clickable key place cards, implement the locked place-detail-page pattern from the canonical design spec:
   - whole place cards are clickable and keyboard-openable
   - routes follow `/places/{place_slug}`
   - browser back works
   - header links return to the main itinerary anchors
   - detail pages render the supplied hero, quick facts, information cards, food guidance, useful-data band, and gallery without inventing extra sections
10. For webpage and webpage-article deliverables with day maps, implement the locked day-detail map pattern from the canonical design spec:
   - apply `../orchestrator/references/day-map-generation-contract.md`
   - "See day detail" opens `/days/{day_slug}`
   - the map is provided by the app, not by traveler import steps
   - the map is interactive and opens fitted to the active day's useful pins
   - include controls to refit the active day and expand to all trip context pins
   - traveler-added pins, when implemented, are visually distinct local notes and not validated recommendations
   - strict days show numbered markers and a route line
   - flexible days show grouped markers without forced route lines
   - render every map stop supplied for the active day and ensure the displayed pinned-place count matches the active-day payload
   - do not hide secondary day places, fallback places, or concrete options when they are supplied in the map payload
   - map validation and not-pinned notes render from the supplied content payload
   - do not add markers that are not supplied by the content document
11. After implementing a local webpage article, coordinate through `generation` to start or reuse the local dev server so the traveler receives a URL.
12. If invoked by `final-validator` after a failure, enter repair mode:
   - read each `finding_id`
   - patch the affected section or component ID
   - preserve existing approved content and design outside the finding scope
   - return the repaired artifact to `final-validator`
13. Produce the implementation summary using `summary.response.md`.
14. If implementation inputs are incomplete, use `missing-input.response.md`.

## Rules

- No content invention.
- No design drift.
- No reintroduction of activities or assumptions rejected in the live dossier.
- No extra features unless explicitly requested.
- No image invention, license guessing, or unsourced place imagery.
- No generic or merely attractive place imagery when the image does not visibly represent the actual place or intentionally broad area on the card.
- No design drift on place detail pages; they must use the same editorial travel identity as the main itinerary page.
- No unrelated, guessed, generic, or wrong-day map markers.
- No partial day map rendering: every supplied active-day marker must appear on that day's map.
- Prefer bug-free, straightforward implementation over unnecessary cleverness.
- Preserve the design system while applying accessibility presentation requirements such as readable density, clearer hierarchy, stronger grouping, simplified navigation, print clarity, and keyboard clarity when requested.

## Output Contract

- Use `missing-input.response.md` when the implementation contract is incomplete.
- Use `summary.response.md` when the deliverable is ready for validation.
- Include `artifact_id`; in repair mode include `revision_id`, `validator_failure_source`, and repaired `finding_id` values.

## Handoff

The next skill consumes the implementation result from `summary.response.md`.
