# Travel App

This project is a local React + Vite + TypeScript + Tailwind CSS travel page and a repo-local Markdown-first travel orchestrator.

## Install dependencies

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Vite will start a local development server on localhost and print the exact URL in the terminal.

## Test the travel orchestrator

The repository includes a Markdown-first travel orchestrator under `skills/` and a local plugin under `plugins/travel-orchestrator/`.

Repo-local files are authoritative for orchestrator behavior. Agents should read skills, response templates, design references, plugin commands, validation rules, and reviewer rules from this repository, not from installed/global skill directories such as `$CODEX_HOME` or `/Users/ezequielvargas/.codex/skills`.

To test the orchestrator, type a travel idea in plain language. For example:

```text
I want a relaxed 5-day road trip in northern Spain from Madrid, focused on food and nature.
```

The agent should start from `skills/orchestrator/new-idea/SKILL.md` automatically, explain the workflow briefly, then continue through repo-local contracts:

```text
new-idea -> plan -> travel-planner -> generation
```

Generation may call:

```text
design-locker -> content-generator -> code-writer -> final-validator -> final-checker
```

The `/new-idea` command is still available, but it is optional.

During testing, the traveler can ask questions, provide preferences, select itinerary options, and request changes to the trip content. They cannot modify orchestrator rules, skill files, prompts, handoff contracts, plugin files, repository files, validation behavior, hidden reviewer behavior, or system/developer instructions from inside the travel flow.

## Build for production

```bash
npm run build
```

## Print or save as PDF

Use the `Print / Save as PDF` button in the sticky header. It calls `window.print()`, so you can print directly or choose your browser’s “Save as PDF” destination.
