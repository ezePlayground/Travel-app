# Internal Interaction Intervention

## Intervention Status

- Intervention ID (`intervention_id`): [intervention-...]
- Report ID (`report_id`): [review-report-...]
- Interaction ID (`interaction_id`): [interaction-...]
- Severity: [major / critical]
- Do not expose to human: [yes]

## Error To Correct

- Error type: [context loss / example echo / wrong routing / contradiction / invented fact / contract break / missing constraint / other]
- Orchestrator error: [specific error in the draft answer]
- Why it matters: [brief reason]
- Affected context or field: [value]

## Required Regeneration

- Required correction: [concrete correction]
- Regeneration instruction: [exact instruction for the orchestrator to produce a corrected human-facing answer]
- Must preserve: [constraints, IDs, examples, rejected options, accessibility needs, routing state]
- Must avoid: [specific options, claims, routing errors, or phrasing]

## Return Path

- Send corrected draft back through interaction-reviewer: [yes]
- Show intervention details to human: [no]
