# Codex CLI bootstrap prompt

Use this after cloning the empty repository and copying the handoff files into it.

```text
Read AGENTS.md and docs/PRD_IMPLEMENTATION_PLAN_v1.1.md completely.

Implement Phase 0 only: Repository bootstrap.

Before changing files:
1. Inspect git status and repository contents.
2. Summarize the Phase 0 deliverables and acceptance criteria.
3. Create docs/IMPLEMENTATION_STATUS.md and mark Phase 0 as in progress.

Then implement Phase 0 exactly as specified.

Requirements:
- Do not push or deploy.
- Do not modify any other repository.
- Do not add real secrets.
- Use Node.js 24 LTS, pnpm workspaces, strict TypeScript, Fastify/Vite/React-compatible workspace foundations, Drizzle, PostgreSQL/pgvector Docker Compose, Vitest, linting, formatting, and a CI skeleton.
- Do not implement later chatbot features yet.
- Run the Phase 0 checks.
- Fix failures rather than documenting them away.
- Create one local commit named: chore: bootstrap chat agent workspace

Finish with:
- architecture/bootstrap summary;
- complete file list;
- commands run and results;
- known limitations;
- local commit hash;
- exact command/prompt recommended for Phase 1.
```
