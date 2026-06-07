# Adjusted Itinerary Version

## Adjustment Status

- Revision ID (`revision_id`): [revision-...]
- Revision type (`revision_type`): [itinerary / mixed]
- Plan ID (`plan_id`): [plan-...]
- Status: [adjusted / blocked / needs clarification]
- Approval state: [pending_generation_approval / approved_for_generation / needs_changes]
- Default deliverable if approved: [webpage article / user-specified format]
- Reason for change: [value]
- Scope: [single day / route segment / whole trip]
- Adjustment scope IDs (`adjustment_scope_ids`): [segment_id / stop_id list]

## Trip State

- Trip state (`trip_state`): [pre-trip / in-progress / completed]
- Completed segments (`completed_segments`): [segment_id list or none]
- Upcoming segments (`upcoming_segments`): [segment_id list or none]
- Active travelers by segment (`active_travelers_by_segment`): [segment_id -> travelers / no change]
- Revisit allowed (`revisit_allowed`): [yes / no]

## What Changed

- Canonical itinerary updates: [list]
- Preserved non-negotiables: [list]
- Dropped or reduced items: [list]
- Completed reality preserved: [yes/no + note]

## Updated Travel Logic

- Segment ID (`segment_id`): [updated segment IDs]
- Stop ID (`stop_id`): [updated stop IDs]
- New pacing: [slow / balanced / reduced / compressed]
- New priority order: [list]
- New risks or tradeoffs: [list]

## Accessibility

- Traveler accessibility (`traveler_accessibility`): [needs / no special needs / unknown]
- Document accessibility (`document_accessibility`): [needs / no special needs / unknown]
- Mobility constraints (`mobility_constraints`): [value / none / unknown]
- Walking tolerance (`walking_tolerance`): [value / none specified / unknown]
- Transport access constraints (`transport_access_constraints`): [value / none / unknown]
- Readability or navigation needs (`readability_or_navigation_needs`): [value / none / unknown]
- Accessibility preservation confidence: [high / medium / low]

## Regeneration Impact

- Requires new content document: [yes/no]
- Requires new design decisions: [yes/no]
- Requires regeneration (`requires_regeneration`): [yes/no]
- Requires revalidation (`requires_revalidation`): [yes/no]
- Local webpage URL expected after generation: [yes/no]

## Ready For Handoff

- Recommended next skill: `generation`
