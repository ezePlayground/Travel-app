# Day Map Generation Contract

Use this contract whenever a webpage or webpage article includes day detail pages with maps.

## Goal

Each day map must help the traveler understand that specific day on a real map. The map is not a decorative overview. It must show the concrete places connected to the day's schedule, options, and practical orientation.

## Required Inputs

For every itinerary day, collect:

- the day slug and segment ID
- all schedule item titles and descriptions
- all explicit place names mentioned in the day copy
- all place-card/detail-page places connected to that day
- base, arrival, departure, meal, village, viewpoint, cove, trailhead, harbor, beach, and fallback places that are concrete enough to map
- rejected, vague, or unresolved place candidates

## Pin Coverage Rule

Before implementation, run a day-by-day pin coverage audit.

- Pin every concrete place that belongs to the day and has reliable coordinates.
- Pin concrete fallback or option places when the day text tells the traveler to choose among them.
- Pin orientation places that make the day understandable, such as airport, base town options, nearby villages, harbors, trailheads, beaches, coves, viewpoints, and meal fallback towns.
- Do not leave a flexible day empty when concrete options are already named. Flexible means no forced order; it does not mean no markers.
- For strict days, include all concrete day places in sequence order and draw a route line only when the sequence is meaningful.
- For flexible days, include all concrete day places as a layer without implying an order.
- If a day has only vague activity labels, replace the vague label with documented concrete options when those options are part of the approved plan or detail content.
- Exclude only candidates that are truly unselected, unresolved, location-ambiguous, unrelated, too generic, or likely misleading.

## Marker Data Required

Every included marker must include:

- `stop_id`
- `segment_id`
- `sequence_index`
- name
- time or timing label
- latitude
- longitude
- short traveler-facing description
- coordinate confidence: `exact` or `approximate`
- coordinate source or lookup URL
- relevance reason explaining why it belongs on that day

Every excluded candidate must include:

- candidate name
- clear reason it was not pinned

## Accuracy Rules

- Do not pin generic destination centers unless the center itself is the approved stop.
- Do not pin hotels, beach clubs, restaurants, parking lots, or businesses unless they are explicitly part of the approved itinerary.
- Do not pin popular nearby places just because they are famous.
- Do not pin a place on the wrong day only because it appears elsewhere in the trip.
- Do not use a fake marker to fill an empty map.
- When coordinates are approximate, say so and keep the marker tied to a real area, park, trailhead, village, cove, or viewpoint.

## Validation Checklist

For each day map, validation must confirm:

- every concrete place mentioned in the day schedule is pinned or explicitly listed as not pinned
- every concrete place from related place cards/detail pages that belongs to the day is pinned or explicitly listed as not pinned
- all active-day pins are visible in the default map viewport
- the map remains interactive with pan and zoom
- `Fit day` returns to the active-day pins
- `Fit trip` expands to the full trip context
- strict/flexible marker behavior matches the itinerary logic
- traveler-added pins are visually distinct from orchestrator-validated markers
- the pinned-place count shown in the UI matches the day payload

## Dossier Record

The live dossier must record a `Day Detail Map Provenance` section with one `Day Map` entry per day. Each entry must include the map stop IDs, excluded candidates, and marker accuracy validation status.
