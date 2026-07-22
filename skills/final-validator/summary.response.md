# Validation Result

## Validation Status

- Artifact ID (`artifact_id`): [artifact-...]
- Brief ID (`brief_id`): [brief-...]
- Trip dossier ID (`trip_doc_id`): [trip-doc-...]
- Trip dossier path: `saved-plans/[brief_id].md`
- Revision ID (`revision_id`): [revision-... / none]
- Status: [passed / failed / partial]
- Deliverable reviewed: [webpage / article / pdf / combination]
- Share ready: [yes / no]
- Dossier read before validation: [yes/no]
- Dossier fidelity preserved: [yes/no + note]

## Findings

### Finding: [short label]

- Finding ID (`finding_id`): [finding-...]
- Artifact ID (`artifact_id`): [artifact-...]
- Severity: [blocking / major / minor / polish]
- Affected section or component ID: [section-... / component-... / segment-... / stop-... / global]
- Category: [content fidelity / dossier fidelity / design fidelity / implementation / UX or UI / accessibility / print]
- Issue description: [specific issue]
- Required fix: [concrete fix for code-writer]

## UI Regression Checks

- Duplicated route or itinerary information: [none / finding IDs]
- Stale copy from previous trip: [none / finding IDs]
- Excessive whitespace or weak density: [none / finding IDs]
- Itinerary too long on first scan: [none / finding IDs]
- Activity filters present and working: [yes/no/not applicable]
- Destination research from at least five inspected pages present: [yes/no/not applicable]
- Research insights relevant to traveler profile: [yes/no/not applicable]
- Major place cards have real free-to-use images: [yes/no/not applicable]
- Place images pass real-representation filter: [yes/no/not applicable]
- Image provenance and attribution valid: [yes/no/not applicable]
- Image alt text present and meaningful: [yes/no/not applicable]
- Clickable place cards route correctly: [yes/no/not applicable]
- Place detail pages preserve locked editorial design: [yes/no/not applicable]
- Place detail pages include required guide content: [yes/no/not applicable]
- Place detail gallery images valid: [yes/no/not applicable]
- Day detail routes work: [yes/no/not applicable]
- Day maps render app-provided markers: [yes/no/not applicable]
- Day map markers are accurate and itinerary-relevant: [yes/no/not applicable]
- Day map pin coverage audit passed for every day: [yes/no/not applicable]
- Every concrete day place is pinned or explicitly justified as not pinned: [yes/no/not applicable]
- Flexible day maps include concrete options when available: [yes/no/not applicable]
- Visible pinned-place counts match map payloads: [yes/no/not applicable]
- Strict/flexible map behavior correct: [yes/no/not applicable]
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
