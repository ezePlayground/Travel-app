# Itinerary Specification

## Planning Status

- Brief ID (`brief_id`): [brief-...]
- Plan set ID (`plan_set_id`): [plans-... / none yet]
- Selected plan ID (`plan_id`): [plan-... / none yet]
- Status: [ready / blocked / needs clarification]
- Confidence: [high / medium / low]
- Provenance posture: official-first / primary-source-first

## Destination Discovery

- Discovery mode: [not needed / shortlist / selected]
- Selected candidate ID (`candidate_id`): [candidate-... / none]
- Default-ready candidate ID: [candidate-... / none]

### Candidate: [Destination Label]

- Candidate ID (`candidate_id`): [candidate-...]
- Fit reason: [short reason]
- Budget fit: [short reason]
- Transport fit: [short reason]
- Traveler fit: [short reason]
- Tradeoff: [short tradeoff]

## Fit Summary

- Destination fit: [why this destination or trip shape fits the brief]
- Budget fit: [why it fits or what assumptions are in use]
- Traveler fit: [why the pace and content fit the group]
- Timing fit: [why the season or time window works]

## Itinerary Backbone

- Trip shape: [road trip / city break / family holiday / nature loop / mixed]
- Duration: [value]
- Core bases or stops: [list]
- Daily pacing: [slow / balanced / full]
- Non-negotiables included: [list]
- Flexible segments: [list]

## Segment And Stop IDs

- Segment (`segment_id`): [day/leg label, purpose, status]
- Stop (`stop_id`): [stop label, associated segment_id, must-do/optional]

## Practical Constraints

- Hard constraints: [list]
- Soft preferences: [list]
- Known risks or uncertainty: [list]

## Accessibility Constraints

- Traveler accessibility (`traveler_accessibility`): [needs / no special needs / unknown]
- Document accessibility (`document_accessibility`): [needs / no special needs / unknown]
- Mobility constraints (`mobility_constraints`): [value / none / unknown]
- Walking tolerance (`walking_tolerance`): [value / none specified / unknown]
- Transport access constraints (`transport_access_constraints`): [value / none / unknown]
- Readability or navigation needs (`readability_or_navigation_needs`): [value / none / unknown]
- Accessibility preservation confidence: [high / medium / low]

## Recommendation For Plan

- Recommended number of variants: [1-5]
- Strongest default direction: [short label]
- Adjustment sensitivity: [high / medium / low]

## Ready For Handoff

- Recommended next skill: `plan`
