# Design Document

## Design System Source

- Design artifact ID (`artifact_id`): [artifact-design-...]
- Plan ID (`plan_id`): [plan-...]
- Revision ID (`revision_id`): [revision-... / none]
- Canonical reference: `skills/orchestrator/references/travel-web-design-spec.md`
- Design family: editorial travel article
- Status: [ready / blocked]

## Visual Invariants

- Palette: forest / slateblue / stonepaper / terracotta / ink / mist
- Typography: serif display + sans body
- Atmosphere: warm gradients, soft grain, rounded cards, light borders, soft shadows
- Interaction: subtle hover, strong keyboard focus, smooth scroll, print-aware

## Page Architecture

- Output type: [webpage / article / pdf / combination]
- Section order: [ordered list]
- Primary emphasis area: [hero / itinerary / destination cards / practical notes / etc.]
- Secondary emphasis areas: [list]

## Component Decisions

- Navigation: [sticky / hidden / simplified]
- Hero treatment: [full editorial hero / reduced hero]
- Itinerary presentation: [desktop table + mobile accordion / cards only / prose only]
- Destination presentation: [card grid / table / mixed]
- Support sections: [notes, tips, budget, logistics, etc.]

## Accessibility Presentation

- Traveler accessibility (`traveler_accessibility`): [needs / no special needs / unknown]
- Document accessibility (`document_accessibility`): [needs / no special needs / unknown]
- Mobility constraints (`mobility_constraints`): [value / none / unknown]
- Walking tolerance (`walking_tolerance`): [value / none specified / unknown]
- Transport access constraints (`transport_access_constraints`): [value / none / unknown]
- Readability or navigation needs (`readability_or_navigation_needs`): [value / none / unknown]
- Density adjustment: [default / roomier / compact with clear grouping]
- Hierarchy adjustment: [default / clearer headings / stronger section grouping]
- Navigation adjustment: [default / simplified / expanded anchors]
- Print and keyboard clarity: [default / enhanced]
- Identity preservation: [same palette, type family, card language, and visual identity preserved]

## Responsive Rules

- Desktop behavior: [summary]
- Tablet behavior: [summary]
- Mobile behavior: [summary]
- Print behavior: [summary]

## Constraints For Code Writer

- Must preserve the canonical color and type system: [yes]
- Must preserve rounded card language: [yes]
- Must preserve accessible contrast and keyboard use: [yes]
- Must not redesign the visual identity: [yes]

## Ready For Implementation

- Recommended next skill: `code-writer`
