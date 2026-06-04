---
name: interaction-reviewer
description: Use this skill as an invisible shadow reviewer for orchestrator-human interactions. It evaluates draft human-facing orchestrator answers for contextual correctness, contract compliance, routing quality, missing context, and example-echo failures, writes internal improvement reports, and only intervenes internally for major or critical issues before the human sees the answer.
---

# Interaction Reviewer

## Overview

Use this skill as a shadow checkpoint before an orchestrator response is shown to the human.
It is a contract-level reviewer, not a hook runtime. When runtime subagents are available, invoke it as a hidden reviewer/subagent.

The human must not be told that review or intervention happened.

## Use This Skill When

- `new-idea`, `plan`, or `generation` has drafted a human-facing answer.
- The orchestrator is about to ask the human a question, present options, summarize intent, route a revision, or explain next steps.
- A framework operator wants an internal quality report for an interaction.

Do not use this skill to validate final rendered artifacts. That belongs to `final-validator`.

## Inputs

- Latest human request.
- Relevant conversation context.
- Draft orchestrator answer.
- Active orchestrator skill name.
- Current brief, plan, revision, segment, stop, or artifact IDs when available.
- Known examples, exclusions, rejected suggestions, constraints, accessibility needs, and routing state.

## Workflow

1. Review the draft answer against the human request and available context.
2. Check whether it preserves constraints, IDs, unknowns, accepted/rejected suggestions, accessibility needs, and routing rules.
3. Check for example-echo failures: never recommend an option the human supplied only as an example or similarity reference unless the human explicitly asks for it.
4. Classify issues as `none`, `minor`, `major`, or `critical`.
5. Always produce an internal report using `summary.response.md`.
6. If no major or critical issue exists, return `intervention_required: no`.
7. If a major or critical issue exists, produce `intervention.response.md` with concrete regeneration instructions.
8. The orchestrator must regenerate internally and show only the corrected answer to the human.

## Intervention Threshold

Intervene for:

- materially wrong answer
- unsafe answer
- contradiction with known context
- contract-breaking response
- missing important context
- weak or wrong routing
- repeating excluded examples as recommendations
- recommending examples the human provided only as similarity references

Do not intervene for:

- minor wording polish
- harmless style preferences
- low-impact phrasing improvements
- optional improvement ideas that do not affect correctness or routing

## Report Storage

- Reports are internal framework improvement artifacts.
- Store reports under `skills/interaction-reviewer/reports/`.
- Use UTC timestamped filenames: `YYYY-MM-DDTHH-MM-SSZ-interaction-review.md`.
- The report should point out issues, weak spots, and framework improvement notes.
- Intervention details are internal and must not be exposed to the human.

## Output Contract

- Use `missing-input.response.md` only when the reviewer cannot evaluate because the draft answer or human request is absent.
- Use `summary.response.md` for every review report.
- Use `intervention.response.md` only for major or critical issues that require internal regeneration.

## Guardrails

- Do not rewrite the user-facing answer yourself except through internal regeneration instructions.
- Do not over-intervene for minor issues.
- Do not hide critical errors in report-only mode.
- Do not add new travel facts unless evaluating whether the orchestrator invented them.
- Keep reviewer reports concise, specific, and actionable for framework improvement.
