---
name: code-writer
description: Use this skill to implement the final travel deliverable from an approved design document and content specification. It writes the webpage or document cleanly, follows best coding practices, and does not invent content or drift away from the approved design system.
---

# Code Writer

## Overview

This skill is invoked by `generation` after the design and content documents are complete.
Its job is to implement the final deliverable cleanly and predictably.
It also has a repair mode for artifacts that failed `final-validator`.

## Use This Skill When

- The design document is approved.
- The content document is approved.
- The final output format is known.

## Inputs

- Design document from `design-locker`
- Content document from `content-generator`
- Technical constraints from `generation`
- Stable IDs from content and design contracts, including `artifact_id`, `section_id`, `segment_id`, and `stop_id`.
- Validator findings when entering repair mode.

## Workflow

1. Read the design document and treat it as authoritative.
2. Read the content document and treat it as authoritative.
3. Implement only the requested deliverable types.
4. Preserve accessibility, semantic structure, responsiveness, and print or export behavior where relevant.
5. Implement the supplied content structure deterministically. Do not invent section structure when the content document provides hero, section, itinerary, table, card, and comparison payloads.
6. For local webpage article deliverables, keep the implementation scannable: compact day cards, expandable detail, no duplicated summary blocks, no stale copy from previous trips, and preserved activity filters when supplied.
7. After implementing a local webpage article, coordinate through `generation` to start or reuse the local dev server so the traveler receives a URL.
8. If invoked by `final-validator` after a failure, enter repair mode:
   - read each `finding_id`
   - patch the affected section or component ID
   - preserve existing approved content and design outside the finding scope
   - return the repaired artifact to `final-validator`
9. Produce the implementation summary using `summary.response.md`.
10. If implementation inputs are incomplete, use `missing-input.response.md`.

## Rules

- No content invention.
- No design drift.
- No extra features unless explicitly requested.
- Prefer bug-free, straightforward implementation over unnecessary cleverness.
- Preserve the design system while applying accessibility presentation requirements such as readable density, clearer hierarchy, stronger grouping, simplified navigation, print clarity, and keyboard clarity when requested.

## Output Contract

- Use `missing-input.response.md` when the implementation contract is incomplete.
- Use `summary.response.md` when the deliverable is ready for validation.
- Include `artifact_id`; in repair mode include `revision_id`, `validator_failure_source`, and repaired `finding_id` values.

## Handoff

The next skill consumes the implementation result from `summary.response.md`.
