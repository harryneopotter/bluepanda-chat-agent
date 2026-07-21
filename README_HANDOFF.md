# Blue Panda Chat Agent — handoff pack

This folder contains the build specification for:

`https://github.com/harryneopotter/bluepanda-chat-agent`

Copy these files into the cloned repository:

```text
AGENTS.md
docs/PRD_IMPLEMENTATION_PLAN_v1.1.md
docs/IMPLEMENTATION_STATUS.md
docs/CODEX_BOOTSTRAP_PROMPT.md
```

Then start Codex CLI from the repository root and give it the contents of `docs/CODEX_BOOTSTRAP_PROMPT.md`.

The bootstrap prompt intentionally instructs Codex to complete only Phase 0. Continue phase by phase so architectural mistakes are caught before they fossilize into “legacy.”
