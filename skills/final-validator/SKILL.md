---
name: final-validator
description: Use this skill to verify that the generated travel deliverable matches the approved design and content documents, works as expected, looks good, and is ready to share. It returns a validated artifact plus concrete findings.
---

# Final Validator

## Overview

This skill is invoked by `generation` after `code-writer`.
Its job is to validate the final output, not to redesign or replan it.
Validation is conditional: pass routes to `final-checker`; fail routes a structured failure report back to `code-writer` repair mode.

## Use This Skill When

- A final travel deliverable exists.
- The system needs an explicit pass/fail review before asking the human for approval.

## Inputs

- Generated artifact from `code-writer`
- Design document from `design-locker`
- Content document from `content-generator`
- Artifact ID and any revision ID.

## Workflow

1. Compare the artifact against the content document for factual fidelity and section completeness.
2. Compare the artifact against the design document for visual and structural fidelity.
3. Check that the implementation makes sense, looks good, and is ready to share.
4. Check accessibility requirements from the design and content contracts, including semantic structure, readable density, hierarchy, navigation, keyboard use, print clarity, and any traveler-specific presentation needs.
5. Return pass/fail status and explicit findings.
6. On pass, route to `final-checker`.
7. On fail, return a structured failure report to `code-writer` repair mode.
8. Return the validated artifact or block it clearly if issues remain.
9. Produce the result using `summary.response.md`.

## Validation Areas

- content correctness
- design consistency
- implementation sanity
- UI quality
- responsive or print readiness where relevant
- overall share readiness
- accessibility preservation

## Guardrails

- Do not silently approve broken output.
- Do not return vague criticism without actionable findings.
- Do not rewrite the artifact here unless the validation contract explicitly allows it.
- Do not route failed artifacts to `final-checker`.

## Output Contract

- Use `missing-input.response.md` when the review inputs are incomplete.
- Use `summary.response.md` to return the validated artifact plus findings.
- Findings must include `artifact_id`, `finding_id`, severity, affected section or component ID, issue description, and required fix.

## Handoff

The next skill consumes the validated result from `summary.response.md`.
