---
name: content-generator
description: Use this skill to turn an approved travel itinerary into a renderer-ready content document. It organizes the facts, itinerary, practical notes, and editorial copy into a structure that fits webpage, article, and PDF generation without inventing new travel logic.
---

# Content Generator

## Overview

This skill is primarily invoked by `generation`, not by the end user directly.
Its job is to shape approved trip details into a content specification that a renderer or code-writing skill can implement reliably.
The output must be render-ready: `code-writer` should implement the supplied section structure, not invent it.
It must preserve the live dossier's human profile, selected activities, rejected activities, and discovery decisions.

## Use This Skill When

- A plan has been selected.
- The trip logic already exists, but the final document still needs content structure.
- The output may be a webpage, article, PDF-ready document, or a combination.

## Inputs

- Selected plan.
- The live trip dossier at `saved-plans/{brief_id}.md`.
- Itinerary details from `travel-planner`.
- Output type and tone constraints.
- Any must-include sections or business rules from `generation`.
- Destination editorial research from at least five inspected travel blog or travel guide pages when the output is a webpage or webpage article.
- Real free-to-use image candidates and provenance for major places when the output is a webpage or webpage article.
- Place detail page requirements for major places when the webpage uses clickable place cards.
- Stable IDs from upstream: `brief_id`, `trip_doc_id`, `discovery_id`, `plan_set_id`, `plan_id`, `segment_id`, `stop_id`, and any existing `revision_id`.
- Traveler and document accessibility constraints.

## Workflow

1. Read the live dossier, selected plan, and itinerary specification.
2. Decide what content sections are required for the requested output type.
3. Convert travel logic into a renderer-friendly content model with explicit payloads:
   - hero payload with title, subtitle, route badge, and metadata chips
   - section payloads with section ID, heading, intro, component type, and data items
   - itinerary payload with day or segment IDs, labels, schedule items, badges, and adjustment notes
   - day detail and map payloads when the day cards open dedicated detail pages
   - table payloads with explicit column definitions and rows
   - card payloads with card type, chip sets, and comparison block definitions where needed
   - place detail payloads when key place cards open dedicated guide pages
4. For webpage and webpage-article outputs, integrate destination research:
   - include insights only when they are relevant to the human profile, selected activities, avoids, pacing, budget posture, accessibility needs, and trip dates
   - favor specific practical value over generic destination praise
   - include research-backed tips in the most useful section: place cards, local tips, driving notes, route caveats, timing notes, or day notes
   - keep source provenance internal or in an optional references payload unless the traveler requested visible citations
5. For webpage and webpage-article outputs, create an image payload for each major place card:
   - image URL or local asset path
   - image source page URL
   - photographer/creator when available
   - source/license label
   - exact place or area represented
   - alt text that names the place and visual content
   - confidence: `exact_place`, `nearby_area`, or `representative_area`
   - representation check: why the image is a real visual representation of the card's place or area
   - rejection notes for candidate images that looked attractive but were generic, mismatched, location-ambiguous, low-quality, AI-generated, watermarked, or not license-safe
6. When key place cards open dedicated pages, create a place detail payload for each clickable place:
   - route slug
   - title, kicker, intro, and visit style
   - three quick facts
   - what to do
   - what to see
   - surprising history if available
   - where to eat
   - what to eat
   - tips
   - useful data
   - gallery image payloads with the same provenance and real-place representation checks as place-card images
7. When day detail pages include maps, create a map payload for each day:
   - apply `../orchestrator/references/day-map-generation-contract.md`
   - `day_slug`
   - `map_mode`: `strict_sequence` or `flexible_day_layer`
   - map summary
   - map stops with `stop_id`, `segment_id`, sequence index, name, time, latitude, longitude, description, coordinate confidence, coordinate source or lookup URL, and relevance reason
   - a day-by-day pin coverage audit that compares concrete place mentions against generated map stops
   - active-day orientation notes when flexible days need base-option or nearby-village pins to make the map useful
   - excluded map candidates with reasons
8. Keep the content concise, consistent, and implementation-friendly.
9. Preserve accessibility constraints as content requirements, not just notes.
10. Produce the content document using `summary.response.md`.
11. If a critical input is missing, use `missing-input.response.md`.

## Content Rules

- Do not create new travel facts here.
- Do not drift away from the approved plan.
- Do not reintroduce rejected or already-done activities from the dossier.
- Organize for rendering, not only for reading.
- Preserve enough structure that `code-writer` can implement the result without guessing.
- Every section, itinerary segment, stop, table, card, comparison block, and generated artifact reference must use stable IDs where applicable.
- Webpage content must include a destination research payload based on at least five inspected travel blog or travel guide pages.
- Webpage place cards must include real free-to-use image payloads or an explicit blocker if a license-safe image cannot be found.
- Webpage place images must pass the canonical travel blog image filter: prefer exact-place images, allow nearby-area images only with a clear content match, and allow representative-area images only for intentionally broad regional cards.
- Webpage place detail pages must use the canonical travel-blog detail structure and must not become generic encyclopedia pages or restaurant directories.
- Day detail map payloads must only include places that belong to the approved day; unrelated, generic, wrong-day, or vague markers must be excluded and recorded.
- Day detail map payloads must pin every concrete place that belongs to each day when reliable coordinates are available.
- Flexible day map payloads must not be empty when the approved itinerary or detail content names concrete options; pin those options without forcing a sequence.
- If a concrete day place is not pinned, it must appear in excluded map candidates with a specific reason such as unresolved choice, ambiguous coordinates, not selected, or not relevant to that day.
- Restaurant or food recommendations must preserve current-fact uncertainty unless current hours, bookings, and recent quality have been directly checked.
- Do not use generic destination mood imagery, wrong-location imagery, resort/hotel/pool shots for place cards, or attractive images that do not show what the traveler would actually visit.
- Do not include a blog insight just because it is popular; include it only when it improves the approved trip for this traveler.
- Do not copy article text. Paraphrase and preserve only short, useful, decision-oriented points.

## Output Contract

- Use `missing-input.response.md` when the approved plan is still too incomplete for implementation.
- Use `summary.response.md` to generate the canonical content document for `code-writer`.
- Include enough concrete structure that implementation is deterministic.

## Guardrails

- Keep facts, terminology, and constraints consistent.
- Match the requested output format and depth.
- Avoid over-writing copy when a compact section spec is enough.
- Keep source/provenance notes internal unless the requested deliverable explicitly includes references.
- Do not let image selection override itinerary logic or human preferences.

## Handoff

The next skill consumes the content document from `summary.response.md`.
