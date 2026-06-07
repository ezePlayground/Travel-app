# Candidate Plans

## Planning Summary

- Brief ID (`brief_id`): [brief-...]
- Plan set ID (`plan_set_id`): [plans-...]
- Brief source: [short description of the trip request]
- Requested deliverable(s): [article / pdf / webpage / webpage article / combination / default webpage article]
- Approval state: [needs_plan_selection / pending_generation_approval / approved_for_generation / needs_changes]
- Default deliverable if approved: [webpage article / user-specified format]
- Variant count: [1-5]
- Confidence: [high / medium / low]
- Itinerary backbone source: `travel-planner`

## Shared Facts

- Destination or destination type: [value]
- Timing: [value]
- Duration: [value]
- Travelers: [value]
- Budget posture: [value]
- Travel style: [value]

## Shared Constraints

- Hard constraints: [list]
- Soft preferences: [list]
- Open unknowns: [list]
- Future adjustment sensitivity: [high / medium / low]

## Accessibility Constraints

- Traveler accessibility (`traveler_accessibility`): [needs / no special needs / unknown]
- Document accessibility (`document_accessibility`): [needs / no special needs / unknown]
- Mobility constraints (`mobility_constraints`): [value / none / unknown]
- Walking tolerance (`walking_tolerance`): [value / none specified / unknown]
- Transport access constraints (`transport_access_constraints`): [value / none / unknown]
- Readability or navigation needs (`readability_or_navigation_needs`): [value / none / unknown]

## Destination Discovery

- Discovery needed: [yes/no]
- Candidate selected: [candidate_id / none]
- Default-ready candidate: [candidate_id / none]
- Shortlist status: [not needed / awaiting selection / ready for itinerary]

### Candidate: [Destination Label]

- Candidate ID (`candidate_id`): [candidate-...]
- Fit reason: [short reason]
- Budget fit: [short reason]
- Transport fit: [short reason]
- Traveler fit: [short reason]
- Tradeoff: [short tradeoff]

## Plan 1: [Title]

- Plan ID (`plan_id`): [plan-...]
- Fit: [who this is for and why]
- Core idea: [1-2 sentences]
- Trip shape: [slow / packed / balanced / scenic / city-heavy / etc.]
- Deliverable fit: [article / pdf / webpage / all]
- Tradeoffs: [what it gives up]
- Adjustment resilience: [how easy this option is to adapt if plans change]
- Recommended next step: [select / refine / reject]

## Plan 2: [Title]

- Plan ID (`plan_id`): [plan-...]
- Fit: [who this is for and why]
- Core idea: [1-2 sentences]
- Trip shape: [slow / packed / balanced / scenic / city-heavy / etc.]
- Deliverable fit: [article / pdf / webpage / all]
- Tradeoffs: [what it gives up]
- Adjustment resilience: [how easy this option is to adapt if plans change]
- Recommended next step: [select / refine / reject]

## Additional Plans

Repeat the same structure only if more than 2 variants are needed.

## Recommendation

- Best default option: [plan number or none]
- Why: [short reason]
- Traveler prompt: [exact concise selection or approval question to show next]

## Ready For Generation

- Selected plan ID (`plan_id`): [if already chosen]
- Status: [ready / needs decision / needs clarification / pending approval / approved]
- Approval phrase handling: [approval phrases route to generation when pending approval / not applicable]
- Local webpage URL expected after generation: [yes/no]
- Recommended next skill: `generation`
