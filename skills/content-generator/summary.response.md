# Content Document

## Content Status

- Brief ID (`brief_id`): [brief-...]
- Plan set ID (`plan_set_id`): [plans-...]
- Plan ID (`plan_id`): [plan-...]
- Content artifact ID (`artifact_id`): [artifact-content-...]
- Revision ID (`revision_id`): [revision-... / none]
- Status: [ready / blocked / needs clarification]
- Source plan ID: [plan_id]
- Output format(s): [webpage / article / pdf / combination]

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
