# Live Trip Dossier Template

Use this structure for `saved-plans/{brief_id}.md`.
The dossier is the canonical planning memory for the trip and must be read before every stage produces output.
Update it after every human interaction, stage transition, plan decision, generation result, validation result, or revision request.

## Dossier Metadata

- Brief ID (`brief_id`): [brief-...]
- Trip dossier ID (`trip_doc_id`): [trip-doc-...]
- Dossier path: `saved-plans/[brief_id].md`
- Current stage: [new-idea / discovery / plan / travel-planner / generation / final-checker / complete]
- Current status: [active / blocked / pending human decision / approved / complete]
- Last updated: [UTC timestamp]

## Interaction Log

### Interaction: [interaction-...]

- Stage: [stage]
- Human said: [concise summary or exact answer when wording matters]
- Agent did: [question, summary, recommendation, activity list, plan, generation, validation, etc.]
- Decisions captured: [list]
- Dossier changes: [list]

## Trip Brief

- Destination state: [known / unknown / vague / destination_discovery_needed / selected]
- Destination or area: [value / none]
- Timing: [known value / unknown]
- Duration: [known value / unknown]
- Travelers: [known value / unknown]
- Transport: [known value / unknown]
- Budget: [known value / unknown]
- Lodging state: [booked / not booked / unknown]
- Requested output: [article / pdf / webpage / combination / unknown]
- Accessibility: [traveler and document needs or no special needs]
- Fixed constraints: [list]
- Soft constraints: [list]
- Unknowns: [list]

## Human Profile

- Planning depth preference: [detailed / moderate / low-detail / inferred]
- Energy and pacing: [slow / balanced / full / mixed / unknown]
- Structure preference: [planned / flexible / mixed / unknown]
- Strong interests: [list]
- Secondary interests: [list]
- Avoids or dislikes: [list]
- Already-done activities or places: [list]
- Travel references or past trips: [list]
- Experience goals: [what the traveler wants to do, see, feel, learn, eat, attend, avoid, or leave flexible]
- Profile confidence: [high / medium / low]

## Destination Discovery

- Discovery mode: [discovery_destination / discovery_human / discovery_combined]
- Selected travel types: [list]
- Travel-type tensions: [list or none]
- Priority split: [percentage, half-and-half, mostly one style, or unknown]
- Destination candidates: [destination_candidate_id list]
- Selected destination candidate: [destination_candidate_id / none]
- Destination decision notes: [list]

## Activity Discovery

- Activities requested by traveler: [yes/no/unknown]
- Selected activities: [activity_id list]
- Rejected activities: [activity_id list]
- Maybe activities: [activity_id list]
- Already-done activities: [activity_id list]
- System-suggested activities: [activity_id list]
- Research notes: [source types checked, review/comment sentiment summaries, uncertainty notes]

### Activity: [name]

- Activity ID (`activity_id`): [activity-...]
- Category: [value]
- Location or area: [value]
- Fit label: [strong_match / optional / maybe / likely_mismatch]
- Traveler decision: [selected / rejected / maybe / already_done / not_decided]
- Relevance reason: [short reason]
- Estimated time: [value]
- Intensity: [low / medium / high]
- Cost posture: [free / low / moderate / premium / unknown]
- Booking or timing notes: [value / none known]
- Source confidence: [high / medium / low]
- Traveler sentiment summary: [short paraphrase]

## Planning State

- Discovery status: [discovery_in_progress / needs_destination_choice / needs_activity_selection / intentionally_shortened / skipped_by_traveler / ready_for_plan]
- Plan set ID (`plan_set_id`): [plans-... / none]
- Selected plan ID (`plan_id`): [plan-... / none]
- Approval state: [needs_discovery / ready_for_plan / needs_plan_selection / pending_generation_approval / approved_for_generation / approved / needs_changes]
- Itinerary assumptions: [list]
- Broad base-area notes if lodging unknown: [list or none]

## Generation State

- Requested deliverable: [webpage article / article / pdf / webpage / combination / unknown]
- Artifact IDs: [artifact_id list]
- Local server URL: [URL / none]
- Validation status: [not started / passed / failed / partial]
- Final checker status: [pending / approved / revisions requested]
- Revision IDs: [revision_id list]

## Destination Editorial Research

- Research required for webpage: [yes/no/not applicable]
- Research status: [not started / complete / blocked]
- Travel blog or guide pages inspected: [source_id list, minimum 5 when required]
- Traveler relevance criteria: [profile, selected activities, avoids, dates, budget, accessibility, pace]
- Insights used in output: [list]
- Insights excluded: [list with reason]

### Research Source: [Source Title]

- Source ID (`source_id`): [source-...]
- URL: [source URL]
- Publisher or site: [value]
- Retrieved at: [UTC timestamp]
- Destination coverage: [destination / route / area / stop]
- Key points mentioned: [concise paraphrased list]
- Traveler-relevant insights used: [concise paraphrased list]
- Excluded points and reason: [none / conflicts with profile / rejected activity / too generic / stale / low confidence]

## Place Image Provenance

- Image provenance required for webpage: [yes/no/not applicable]
- Image provenance status: [not started / complete / blocked]
- Major place image IDs: [image_id list]

### Place Image: [Place or Area Label]

- Image ID (`image_id`): [image-...]
- Associated stop ID (`stop_id`): [stop-... / none]
- Place or area represented: [value]
- Confidence: [exact_place / nearby_area / representative_area]
- Representation check: [pass/block + short reason why the image shows the real place or intended broad area]
- Rejected candidate notes: [none / concise list with rejection reason]
- Image URL or local asset path: [value]
- Source page URL: [value]
- Source/license label: [Unsplash / Pexels / Wikimedia Commons license / other free license]
- Photographer or creator: [value / unknown]
- Attribution required: [yes/no]
- Attribution text: [text / none]
- Alt text: [meaningful alt text]
- Usage notes: [cropping, focal point, avoid if mismatch, none]

## Place Detail Page Provenance

- Place detail pages required for webpage: [yes/no/not applicable]
- Place detail page status: [not started / complete / blocked]
- Place detail route pattern: [/places/{place_slug} / not applicable]
- Place detail IDs: [place_detail_id list]

### Place Detail: [Place Label]

- Place detail ID (`place_detail_id`): [place-detail-...]
- Associated stop ID (`stop_id`): [stop-... / none]
- Place slug: [slug]
- Route path: [/places/{place_slug}]
- Detail sections included: [what to do, what to see, surprising history, where to eat, what to eat, tips, useful data, pictures]
- Gallery image IDs: [image_id list]
- Restaurant/current-fact uncertainty: [none / current hours and bookings not checked / other]
- Design pattern: [locked editorial place-detail page]

## Day Detail Map Provenance

- Day detail maps required for webpage: [yes/no/not applicable]
- Day detail map status: [not started / complete / blocked]
- Map provider: [app-provided interactive in-page map / Google Maps API / other]
- Default viewport behavior: [active day fit / full trip fit / other]
- Traveler-added pins: [supported as local notes / not supported / not applicable]
- Day map route pattern: [/days/{day_slug} / not applicable]
- Day map IDs: [day_map_id list]
- Day map generation contract applied: [yes/no/not applicable]
- Day-by-day pin coverage audit status: [not started / passed / failed / blocked]
- Concrete place pin rule: every concrete place connected to a day must be pinned on that day's map or explicitly listed as not pinned with a reason.

### Day Map: [Day Label]

- Day map ID (`day_map_id`): [day-map-...]
- Day slug: [day-slug]
- Segment ID (`segment_id`): [segment-...]
- Route path: [/days/{day_slug}]
- Map mode: [strict_sequence / flexible_day_layer]
- Concrete places audited: [place names found in schedule/options/detail content]
- Map stops: [stop_id list]
- Pin coverage status: [complete / partial / blocked]
- Missing concrete pins: [none / place + reason list]
- Excluded map candidates: [name + reason list / none]
- Marker accuracy validation: [passed / blocked + note]

### Map Stop: [Stop Label]

- Stop ID (`stop_id`): [stop-...]
- Segment ID (`segment_id`): [segment-...]
- Sequence index: [number / not applicable]
- Coordinates: [lat,lng]
- Coordinate confidence: [exact / approximate / blocked]
- Coordinate source or lookup URL: [URL]
- Relevance reason: [why this marker belongs to this day]

## Internal Provenance Notes

- Official or primary sources checked: [list or none]
- Review/comment sources summarized: [list or none]
- Current-fact uncertainty: [list or none]
- Visible citations requested: [yes/no]
