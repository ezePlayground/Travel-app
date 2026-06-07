# Validation Result

## Validation Status

- Artifact ID (`artifact_id`): [artifact-...]
- Revision ID (`revision_id`): [revision-... / none]
- Status: [passed / failed / partial]
- Deliverable reviewed: [webpage / article / pdf / combination]
- Share ready: [yes / no]

## Findings

### Finding: [short label]

- Finding ID (`finding_id`): [finding-...]
- Artifact ID (`artifact_id`): [artifact-...]
- Severity: [blocking / major / minor / polish]
- Affected section or component ID: [section-... / component-... / segment-... / stop-... / global]
- Category: [content fidelity / design fidelity / implementation / UX or UI / accessibility / print]
- Issue description: [specific issue]
- Required fix: [concrete fix for code-writer]

## UI Regression Checks

- Duplicated route or itinerary information: [none / finding IDs]
- Stale copy from previous trip: [none / finding IDs]
- Excessive whitespace or weak density: [none / finding IDs]
- Itinerary too long on first scan: [none / finding IDs]
- Activity filters present and working: [yes/no/not applicable]
- Local server URL available for webpage artifacts: [yes/no/not applicable]

## Validated Artifact

- Artifact returned: [yes / no]
- Blocking issues: [list or none]
- Non-blocking polish items: [list or none]

## Accessibility

- Traveler accessibility (`traveler_accessibility`): [needs / no special needs / unknown]
- Document accessibility (`document_accessibility`): [needs / no special needs / unknown]
- Mobility constraints (`mobility_constraints`): [value / none / unknown]
- Walking tolerance (`walking_tolerance`): [value / none specified / unknown]
- Transport access constraints (`transport_access_constraints`): [value / none / unknown]
- Readability or navigation needs (`readability_or_navigation_needs`): [value / none / unknown]
- Traveler accessibility preserved: [yes/no/not applicable]
- Document accessibility preserved: [yes/no/not applicable]
- Readability or navigation needs preserved: [yes/no/not applicable]
- Accessibility preservation confidence: [high / medium / low]

## Next Action

- Recommended next skill: [`final-checker` if passed / `code-writer` repair mode if failed]
