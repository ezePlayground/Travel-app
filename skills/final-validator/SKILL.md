---
name: final-validator
description: Use this skill to verify that the generated travel deliverable matches the approved design and content documents, works as expected, looks good, and is ready to share. It returns a validated artifact plus concrete findings.
---

# Final Validator

## Overview

This skill is invoked by `generation` after `code-writer`.
Its job is to validate the final output, not to redesign or replan it.
Validation is conditional: pass routes to `final-checker`; fail routes a structured failure report back to `code-writer` repair mode.
It must read the live trip dossier to verify the final artifact did not lose traveler preferences or reintroduce rejected decisions.

## Use This Skill When

- A final travel deliverable exists.
- The system needs an explicit pass/fail review before asking the human for approval.

## Inputs

- Generated artifact from `code-writer`
- Design document from `design-locker`
- Content document from `content-generator`
- The live trip dossier at `saved-plans/{brief_id}.md`
- Artifact ID and any revision ID.

## Workflow

1. Read the live trip dossier.
2. Compare the artifact against the content document for factual fidelity and section completeness.
3. Compare the artifact against the design document for visual and structural fidelity.
4. Check that the artifact preserves the dossier's selected activities, rejected activities, profile, and accessibility requirements.
5. Check that the implementation makes sense, looks good, and is ready to share.
6. Check UI quality specifically for duplicated information, stale text from prior trips, excessive whitespace, overlong itinerary presentation, broken responsive layout, and empty or awkward filtered states.
7. Check that activity filters still work when the content includes activity categories.
8. For webpage and webpage-article deliverables, validate destination research:
   - at least five travel blog or travel guide pages were inspected
   - the included insights are relevant to the human profile and approved itinerary
   - stale, generic, contradictory, or rejected recommendations were not introduced
   - provenance is recorded internally or in the content document
9. For webpage and webpage-article deliverables, validate place imagery:
   - major place cards include real images of the exact place when possible, a clearly matching nearby area when justified, or a representative-area image only when the card itself is intentionally broad
   - image sources are free to use and provenance is recorded
   - Wikimedia Commons images have per-image license/attribution details when used
   - images have meaningful alt text, stable sizing, and do not appear broken, watermarked, dark/blurred, AI-generated, location-ambiguous, generic, mood-only, or mismatched to the place
   - any image that fails the real-place representation filter is a validator failure and must route back to `code-writer` or `content-generator` for replacement
10. For webpage and webpage-article deliverables with clickable place cards, validate place detail pages:
   - every clickable key place card opens a route matching `/places/{place_slug}`
   - browser back or a visible back action returns to the main itinerary page
   - detail pages preserve the locked editorial layout: hero, primary image, quick facts, three info cards, food row, useful-data band, and gallery
   - detail content includes what to do, what to see, surprising history when available, where to eat, what to eat, tips, useful data, and pictures
   - gallery images use real free-to-use place imagery with provenance and meaningful alt text
   - restaurant guidance does not imply live availability unless current hours/bookings were checked
11. For webpage and webpage-article deliverables with day maps, validate day detail maps:
   - apply `../orchestrator/references/day-map-generation-contract.md`
   - every "See day detail" route opens `/days/{day_slug}`
   - map panels are app-provided and do not rely on traveler import instructions
   - map panels are interactive and initially fit the active day's relevant pins, not an over-zoomed destination overview
   - refit controls let the traveler return to the active day and expand to all trip context pins
   - traveler-added pins, when present, are visually distinct from validated orchestrator markers
   - strict days show numbered markers and route lines only when the itinerary has a meaningful sequence
   - flexible days do not imply a forced order
   - every concrete place named in each day's schedule, options, and related place-detail content is pinned on that day or explicitly listed as not pinned with a defensible reason
   - flexible days are not allowed to have empty or under-filled maps when concrete options exist
   - the visible pinned-place count matches the active-day map payload
   - every marker has an approved `stop_id` or documented day option, coordinate confidence, source or lookup URL, and relevance reason
   - unrelated, wrong-day, generic, vague, or popularity-only markers are excluded
   - not-pinned notes explain why vague or unselected candidates were not mapped
12. Check accessibility requirements from the design and content contracts, including semantic structure, readable density, hierarchy, navigation, keyboard use, print clarity, image alt text, and any traveler-specific presentation needs.
13. Return pass/fail status and explicit findings.
14. On pass, route to `final-checker`.
15. On fail, return a structured failure report to `code-writer` repair mode.
16. Return the validated artifact or block it clearly if issues remain.
17. Produce the result using `summary.response.md`.

## Validation Areas

- content correctness
- dossier fidelity
- design consistency
- implementation sanity
- UI quality
- duplicated or stale content
- whitespace and density
- activity filter behavior
- destination research quality
- place image provenance and quality
- place detail route coverage and design fidelity
- day detail map route coverage and marker accuracy
- responsive or print readiness where relevant
- overall share readiness
- accessibility preservation

## Guardrails

- Do not silently approve broken output.
- Do not return vague criticism without actionable findings.
- Do not rewrite the artifact here unless the validation contract explicitly allows it.
- Do not route failed artifacts to `final-checker`.

## Output Contract

- Use `missing-input.response.md` when the review inputs are incomplete.
- Use `summary.response.md` to return the validated artifact plus findings.
- Findings must include `artifact_id`, `finding_id`, severity, affected section or component ID, issue description, and required fix.

## Handoff

The next skill consumes the validated result from `summary.response.md`.
