# Content Document

## Content Status

- Brief ID (`brief_id`): [brief-...]
- Trip dossier ID (`trip_doc_id`): [trip-doc-...]
- Trip dossier path: `saved-plans/[brief_id].md`
- Discovery ID (`discovery_id`): [discovery-...]
- Plan set ID (`plan_set_id`): [plans-...]
- Plan ID (`plan_id`): [plan-...]
- Content artifact ID (`artifact_id`): [artifact-content-...]
- Revision ID (`revision_id`): [revision-... / none]
- Status: [ready / blocked / needs clarification]
- Source plan ID: [plan_id]
- Output format(s): [webpage / article / pdf / combination]
- Dossier read before content generation: [yes/no]

## Hero Payload

- Title: [exact title]
- Subtitle: [exact subtitle]
- Route badge: [exact badge text]
- Metadata chips: [ordered chip labels]

## Section Payloads

### Section: [Heading]

- Section ID: [section-...]
- Heading: [exact heading]
- Intro: [exact intro text or none]
- Component type: [prose / table / card-grid / itinerary / comparison / note-grid / hero-support]
- Data items: [structured item list with IDs where applicable]

## Destination Research Payload

- Research required for output: [yes/no]
- Travel blog or guide pages inspected: [count, minimum 5 for webpage/webpage article]
- Research relevance filter: [human profile, selected activities, avoids, accessibility, budget, dates, pace]

### Research Source: [Source Title]

- Source ID: [source-...]
- URL: [source URL]
- Publisher or site: [value]
- Retrieved at: [UTC timestamp]
- Destination coverage: [destination / route / area / stop]
- Key points mentioned: [concise paraphrased list]
- Traveler-relevant insights used: [concise paraphrased list]
- Excluded points and reason: [none / conflicts with profile / rejected activity / too generic / stale / low confidence]

## Place Image Payload

### Image: [Place or Area Label]

- Image ID: [image-...]
- Associated stop ID (`stop_id`): [stop-... / none]
- Associated section ID: [section-... / none]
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

## Place Detail Page Payload

- Place detail pages required: [yes/no/not applicable]
- Interaction model: [clickable place cards open /places/{place_slug} / single-page only / other]
- Required detail sections: [what to do, what to see, surprising history, where to eat, what to eat, tips, useful data, pictures / customized list]
- Restaurant guidance current-check note: [required / not applicable + note]

### Place Detail: [Place Label]

- Place detail ID: [place-detail-...]
- Place slug: [slug]
- Associated stop ID (`stop_id`): [stop-... / none]
- Route path: [/places/{place_slug}]
- Kicker: [exact text]
- Title: [exact text]
- Intro: [exact text]
- Visit style: [exact text]
- Quick facts: [three label/value pairs]
- What to do: [concise list]
- What to see: [concise list]
- Surprising history: [concise list / none]
- Where to eat: [concise list]
- What to eat: [concise list]
- Tips: [concise list]
- Useful data: [label/value pairs]
- Gallery image IDs: [image_id list]

## Day Detail Map Payload

- Day detail map pages required: [yes/no/not applicable]
- Map provider: [app-provided in-page map / Google Maps API / other]
- Map marker accuracy rule: [only approved itinerary stops and documented day options / customized rule]
- Day map contract applied: [yes/no/not applicable]
- Day-by-day pin coverage audit: [passed / blocked / not applicable + summary]
- Concrete place pin rule: [all concrete day places pinned or listed as not pinned / customized rule]

### Day Map: [Day Label]

- Day slug: [day-slug]
- Segment ID (`segment_id`): [segment-...]
- Route path: [/days/{day_slug}]
- Map mode: [strict_sequence / flexible_day_layer]
- Map summary: [exact text]
- Concrete places audited: [place names found in schedule/options/detail content]
- Map stops: [stop_id list]
- Pin coverage status: [complete / partial / blocked]
- Missing concrete pins: [none / place + reason list]
- Excluded map candidates: [name + reason list / none]

### Map Stop: [Stop Label]

- Stop ID (`stop_id`): [stop-...]
- Segment ID (`segment_id`): [segment-...]
- Sequence index: [number / not applicable]
- Name: [exact label]
- Time: [value]
- Latitude: [value]
- Longitude: [value]
- Description: [exact text]
- Coordinate confidence: [exact / approximate / blocked]
- Coordinate source or lookup URL: [URL]
- Relevance reason: [why this marker belongs to this day]

## Itinerary Payload

- Segment ID (`segment_id`): [segment-...]
- Segment label: [day/leg label]
- Schedule items: [time/order, stop_id, title, description]
- Badges: [must-do / optional / accessible / adjusted / etc.]
- Adjustment notes: [list or none]

## Stops And Destination Entries

- Stop ID (`stop_id`): [stop-...]
- Destination or stop label: [value]
- Associated segment ID: [segment-...]
- Card type: [highlight / logistics / practical / comparison / tip]
- Chip set: [ordered chips]
- Body copy: [exact or concise copy]

## Tables And Cards

- Table ID: [table-...]
- Column definitions: [column key, label, alignment, mobile behavior]
- Rows: [row data using segment_id or stop_id where applicable]
- Card grid ID: [cards-...]
- Card types: [list]
- Chip sets: [list]
- Comparison block ID: [comparison-...]
- Comparison definitions: [criteria, options, values]

## Copy Guidance

- Tone: [value]
- Audience: [value]
- Depth: [short / medium / detailed]
- Terminology consistency notes: [list]

## Constraints Preserved

- Hard constraints: [list]
- Soft preferences: [list]
- Assumptions still visible: [list or none]
- Human profile preserved: [yes/no + short note]
- Rejected or already-done activities excluded: [yes/no + short note]

## Accessibility

- Traveler accessibility (`traveler_accessibility`): [needs / no special needs / unknown]
- Document accessibility (`document_accessibility`): [needs / no special needs / unknown]
- Mobility constraints (`mobility_constraints`): [value / none / unknown]
- Walking tolerance (`walking_tolerance`): [value / none specified / unknown]
- Transport access constraints (`transport_access_constraints`): [value / none / unknown]
- Readability or navigation needs (`readability_or_navigation_needs`): [value / none / unknown]
- Accessibility preservation confidence: [high / medium / low]

## Ready For Implementation

- Recommended next skill: `code-writer`
