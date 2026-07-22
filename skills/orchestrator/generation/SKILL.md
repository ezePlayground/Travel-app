---
name: generation
description: Use this skill when there is already a selected travel plan and the user wants final deliverables such as an article, PDF-ready content, a webpage, or all of them. It orchestrates design, content shaping, implementation, validation, and human approval while preserving constraints, tone, audience, and format selection.
---

# Generation

## Overview

Use this skill only after a plan has been selected or narrowed enough to implement.
Its job is to generate the requested deliverables by coordinating internal support skills, not to reopen early trip discovery unless a hard blocker exists.
It also handles validator repair loops and mixed revisions while preserving the selected plan IDs and artifact IDs.
It must read the live trip dossier before generation and update it with artifact, validation, and approval state.

## Use This Skill When

- There is a selected or nearly selected plan from the `plan` skill.
- The user has specified at least one output target such as `article`, `pdf`, or `webpage`, or the selected plan/itinerary has been approved for generation.
- Tone, audience, and length are either known or easy to confirm.

Do not use this skill when the user still needs multiple trip directions compared side by side. That belongs in `plan`.

## Inputs

- A selected plan or near-final plan shaped like `../plan/summary.response.md`.
- The live trip dossier at `saved-plans/{brief_id}.md`.
- Requested deliverable types: article, PDF-ready content, webpage, or any combination.
- Approval state from `plan` or `final-checker`: `approved_for_generation`, `pending_generation_approval`, `approved`, or equivalent.
- Any final output constraints such as tone, audience, length, format rules, and must-include sections.
- Stable IDs from upstream: `brief_id`, `trip_doc_id`, `discovery_id`, `plan_set_id`, `plan_id`, `segment_id`, `stop_id`, and any `revision_id`.
- Any classification from `final-checker`: `revision_type`, `requires_adjuster`, `requires_regeneration`, `requires_revalidation`.

## Workflow

1. Read the live trip dossier and selected plan, then confirm which variant is being implemented.
2. Determine deliverable types:
   - if the human requested `webpage`, generate a webpage
   - if the human requested `article` without another format, generate a local webpage article
   - if the plan or itinerary was approved and no format was requested, default to a local webpage article
   - if the human requested `pdf`, generate PDF-ready content
   - if the human requested only a generic "document", ask one format question
3. Confirm only missing choices that block implementation. Do not ask for format when the default above applies.
4. Before any human-facing draft in this workflow is shown, run it through [`interaction-reviewer`](../../interaction-reviewer/SKILL.md) as an internal shadow checkpoint.
5. If `interaction-reviewer` returns a major or critical intervention, regenerate internally using its correction instructions and review the corrected draft again.
6. If critical implementation data is missing, use `missing-input.response.md` after the shadow review checkpoint.
7. If the request is a mixed revision and trip logic changed, route through [`travel-adjuster`](../../travel-adjuster/SKILL.md) before regenerating content, design, code, and validation.
8. Before creating webpage or webpage-article content, perform destination editorial research:
   - search the internet for at least five popular, reputable, and recommendation-oriented travel blog or travel guide pages about the active destination or route
   - inspect what each source emphasizes about places, neighborhoods, timing, pitfalls, food, viewpoints, routes, crowd management, costs, and practical tips
   - extract only the points that match the dossier's human profile, selected activities, avoids, pace, accessibility needs, budget posture, and trip dates
   - do not copy long passages; paraphrase concise, decision-oriented insights
   - keep source URLs, titles, retrieval date, and relevance notes in the live dossier or content document provenance
   - do not force popular recommendations into the itinerary when they conflict with the traveler profile or rejected activities
9. For webpage or webpage-article deliverables, collect real place imagery requirements before implementation:
   - every major place card should have a real image of the exact place named on the card whenever possible
   - use a nearby-area image only when the exact place has no license-safe option and the card copy clearly represents that broader area
   - use a representative-area image only for intentionally broad cards, such as regional coves, mountain ranges, nature parks, or route-wide activity cards
   - image sources must be free to use, such as Unsplash, Pexels, or Wikimedia Commons, and each image must include source URL, photographer/creator when available, license/source name, and alt text
   - Wikimedia Commons images require per-image license and attribution checks
   - apply the travel blog image filter from `../references/travel-web-design-spec.md`: reject generic stock-like images, incorrect locations, location-ambiguous images, mood-only images, dark/blurred images, logos, watermarks, AI-generated images, or images whose licensing is unclear
   - if the candidate image does not provide a real visual representation of the place or area the traveler would visit, pick another candidate or block generation until a better free image is available
10. For webpage or webpage-article deliverables with key place cards, include the locked place-detail-page pattern unless the human asks for a single-page-only output:
   - card click opens `/places/{place_slug}`
   - detail pages include what to do, what to see, surprising history, where to eat, what to eat, tips, useful data, and a real-image gallery
   - restaurant guidance preserves current-check uncertainty unless live details were verified
11. For webpage or webpage-article deliverables with day maps, include app-provided day detail maps unless the human explicitly asks for map-free output:
   - apply the day map generation contract from `../references/day-map-generation-contract.md`
   - "See day detail" opens `/days/{day_slug}`
   - day maps are rendered by the app and do not require traveler import steps
   - strict days use numbered markers and route lines
   - flexible days show grouped markers without forced sequencing
   - run a day-by-day pin coverage audit before implementation
   - every concrete place mentioned in a day's schedule, options, place-card context, or day-detail copy must be pinned on that day when reliable coordinates are available
   - flexible days must still pin all concrete options; flexibility changes sequencing, not marker coverage
   - if a concrete place is not pinned, the reason must be recorded in excluded map candidates
   - every marker must match the approved itinerary day and include coordinate confidence plus a relevance reason
   - unrelated, vague, wrong-day, or popularity-only marker candidates must be excluded and recorded
12. Delegate to [`design-locker`](../../design-locker/SKILL.md) for the design document.
13. Delegate to [`content-generator`](../../content-generator/SKILL.md) for the renderer-ready content document, including the destination research and image requirements.
14. Delegate to [`code-writer`](../../code-writer/SKILL.md) to implement the requested deliverable.
15. For local webpage article deliverables, start or reuse the local dev server after implementation and include the URL in the final human-facing response.
16. Delegate to [`final-validator`](../../final-validator/SKILL.md) to validate the result.
17. If `final-validator` fails, route the structured findings to `code-writer` repair mode, then send the repaired artifact back to `final-validator`.
18. Delegate to [`final-checker`](../../final-checker/SKILL.md) to collect human approval or a structured change request only after validator pass and after the final-checker prompt has passed the shadow review checkpoint.
19. If the human requests a real itinerary change, route through [`travel-adjuster`](../../travel-adjuster/SKILL.md) before regenerating outputs.
20. Update the live dossier with generated artifact IDs, validation status, approval state, research provenance, image provenance, detail route coverage, day map coverage, and any structured change request.
21. Produce the implementation summary using `summary.response.md`.

## Deliverable Rules

- `article`: narrative, readable, coherent, and audience-aware
- `webpage article`: default deliverable for approved travel plans; renderer-friendly, locally served, scannable, sectioned clearly, and enriched with destination-relevant insights from at least five inspected travel blog or travel guide pages plus real free-to-use images, guide-style detail pages for major places, and app-provided day maps when map-ready stops exist
- `pdf`: structure and formatting should be print-friendly and export-ready
- `webpage`: content should be renderer-friendly, scannable, sectioned clearly, and enriched with destination-relevant insights from at least five inspected travel blog or travel guide pages plus real free-to-use images, guide-style detail pages for major places, and app-provided day maps when map-ready stops exist
- multiple formats: shared facts and logic must remain consistent across all outputs
- mixed revision: adjust itinerary first if trip logic changed, then regenerate content/design/code and revalidate

## Output Contract

- Use `missing-input.response.md` when implementation cannot proceed safely.
- Use `summary.response.md` when final generation is complete enough to hand off or materialize artifacts.
- The summary records what was generated and under which constraints.
- The summary must include the live dossier path and whether it was read and updated.
- The summary must record `artifact_id`, `revision_id`, validation routing, and whether repair mode ran.
- For webpage deliverables, the summary must record whether five-source destination research and free-image provenance were completed.
- For webpage deliverables with clickable place cards, the summary must record detail route coverage and whether the locked detail-page design was preserved.
- For webpage deliverables with day maps, the summary must record day map route coverage and marker accuracy validation.
- For webpage deliverables with day maps, the summary must record day-by-day pin coverage and any concrete places intentionally not pinned.

## Guardrails

- Do not change the chosen plan silently.
- Do not create extra deliverables the user did not request.
- Default generation after approval to one local webpage article; this is not considered an extra deliverable.
- Do not over-explain when the requested output should stay concise.
- Do not under-explain when the format needs reasoning or structure.
- Keep terminology and facts consistent across all generated formats.
- Keep the canonical itinerary and all derived outputs aligned.
- Keep generated output aligned with the human profile, selected activities, rejected activities, and sentiment notes captured in the dossier.
- Do not generate a webpage or webpage article without fresh destination research from at least five inspected travel blog or travel guide pages unless internet access is unavailable; if unavailable, block generation instead of inventing insights.
- Do not use images unless their source is free to use and provenance is recorded.
- Do not use a place image just because it is attractive; it must pass the real-place representation filter in the canonical design spec.
- Do not route failed validation to human approval. Repair first unless the failure report itself is blocked.
- Keep accessibility requirements visible through design, content, code, validation, and revision.
- Follow the traveler-facing communication contract in `AGENTS.md`: keep normal chat casual and relaxed, hide internal machinery, and avoid AI-generated or template-like phrasing.
- Do not expose `interaction-reviewer` reports or interventions to the human.
- Do not show source lists in normal traveler-facing generation responses unless the traveler asks for citations.
- After successful local webpage generation, the final human-facing response should be concise: what was generated, validation status, and the local URL.

## Handoff

This stage closes only after validation and human checking have either approved the result or returned a structured change request.
