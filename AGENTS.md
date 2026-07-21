# AGENTS.md — Codex instructions

This repository implements the Blue Panda Chat Agent.

## Source of truth

Read `docs/PRD_IMPLEMENTATION_PLAN_v1.1.md` completely before writing code.

The PRD contains locked architecture decisions, phased acceptance criteria, security rules, data contracts, and the definition of done.

## Critical rules

- Implement one phase at a time.
- Do not push or deploy.
- Do not modify the separate Blue Panda website repository without explicit approval.
- Do not commit secrets.
- Do not invent Blue Panda facts or case-study details.
- Keep the core engine tenant-neutral.
- Each client deployment is isolated; do not build shared multi-tenancy.
- OpenCode Go is the initial generation provider, but application logic must use provider abstractions.
- No local LLM runtime.
- The browser must never receive provider or business-system credentials.
- The model may create a lead draft, but only deterministic backend code may submit it after explicit user confirmation.
- Factual tenant answers require validated citations.
- Unsupported questions must produce a no-answer response.

## Required working procedure

At the start of a phase:

1. Inspect the repository and current git status.
2. Read the phase acceptance criteria.
3. Update `docs/IMPLEMENTATION_STATUS.md` with the plan.
4. Implement only the current phase.
5. Add or update tests.
6. Run all applicable checks.
7. Update documentation.
8. Update `History.md` with completed work and `Next_tasks.md` with the next queued tasks.
9. Create a local commit.
10. Report:

- summary;
- files changed;
- commands and tests run;
- limitations;
- commit hash;
- recommended next phase.

Do not continue automatically into another phase unless instructed.

## Continuity files

Maintain these root-level files after every task completion:

- `History.md` — append or update completed work, decisions, validation results, blockers encountered, and important repository state changes.
- `Next_tasks.md` — update the immediate next steps, blockers, queued phase work, and standing constraints.

These files are part of the handoff contract. Keep them factual, current, and concise enough for the next agent session to resume without re-discovering completed work. Updates that only record a just-created commit do not need to be amended into that same commit; leave them uncommitted for the next commit to avoid recursive tracking-only amend loops.

## Quality bar

Prefer:

- strict TypeScript;
- explicit schemas;
- small deterministic functions;
- idempotent external actions;
- dependency injection at provider/lead-sink boundaries;
- fixture-driven tests;
- accessible native controls;
- actionable errors.

Avoid:

- speculative abstractions;
- hidden global state;
- unvalidated JSON;
- direct provider calls scattered through routes;
- prompt-only security;
- trusting model-generated links or source IDs;
- duplicated tenant-specific conditionals;
- fake TODO implementations presented as completed features.

## First instruction

Begin with **Phase 0 — Repository bootstrap** from the PRD. Stop after Phase 0 passes its acceptance criteria and a local commit has been created.
