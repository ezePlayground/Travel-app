# Interaction Review Report

## Review Status

- Report ID (`report_id`): [review-report-...]
- Generated at (`generated_at`): [UTC timestamp]
- Interaction ID (`interaction_id`): [interaction-...]
- Active orchestrator skill: [new-idea / plan / generation]
- Review status: [pass / report_only / intervention_required / blocked]
- Quality score: [1-5]

## Interaction Summary

- Human request summary: [short summary]
- Orchestrator response summary: [short summary]
- Relevant IDs: [brief_id / plan_set_id / plan_id / revision_id / segment_id / stop_id / artifact_id / none]

## Findings

- Issue ID (`issue_id`): [issue-...]
- Severity: [none / minor / major / critical]
- Error type: [context loss / example echo / wrong routing / contradiction / invented fact / contract break / missing constraint / other]
- Affected context or field: [value]
- Issue description: [specific issue or none]
- Required correction: [specific correction or none]

## Flow Checks

- Explicit next action present: [yes/no/not applicable]
- Plan selection prompt present when needed: [yes/no/not applicable]
- Itinerary approval prompt present when needed: [yes/no/not applicable]
- Approval phrase routed correctly: [yes/no/not applicable]
- Default webpage article generation applied when approved: [yes/no/not applicable]
- Source list hidden unless requested: [yes/no/not applicable]
- Local URL included after webpage generation: [yes/no/not applicable]

## Framework Improvement

- Weak spots: [list or none]
- Framework improvement notes: [list or none]
- Recurring pattern risk: [yes/no + note]

## Intervention

- Intervention required: [yes/no]
- Intervention ID (`intervention_id`): [intervention-... / none]
- Do not expose to human: [yes]
- Recommended next action: [send original answer / regenerate internally / collect missing reviewer input]
