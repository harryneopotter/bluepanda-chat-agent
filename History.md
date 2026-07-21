# History

This file records completed work in this repository so future agent sessions can resume with concrete context.

## 2026-07-20 / 2026-07-21

### Handoff and PRD review

- Read `README_HANDOFF.md` and identified the handoff pack contents.
- Confirmed the working directory was initially not a Git repository.
- Initialized a local Git repository in this folder.
- Reviewed the original PRD and identified critical issues around:
  - stale handoff assumptions;
  - iframe origin versus API origin handling;
  - third-party iframe cookie reliability;
  - missing `content_hash` in `knowledge_chunks`;
  - provider credential dependency in acceptance criteria;
  - evidence-gate calibration timing.
- Patched the improved PRD guidance in `docs/PRD_IMPLEMENTATION_PLAN.md`.
- Switched the active source of truth to `docs/PRD_IMPLEMENTATION_PLAN_v1.1.md` after the user supplied it.
- Updated references in `AGENTS.md`, `README_HANDOFF.md`, and `docs/CODEX_BOOTSTRAP_PROMPT.md` to point at `docs/PRD_IMPLEMENTATION_PLAN_v1.1.md`.
- Reviewed `docs/PRD_IMPLEMENTATION_PLAN_v1.1.md` and recommended final corrections.
- Patched `docs/PRD_IMPLEMENTATION_PLAN_v1.1.md` to:
  - update the repository tree filename to `PRD_IMPLEMENTATION_PLAN_v1.1.md`;
  - make Phase 2 real-provider validation a manual smoke test requiring explicit credentials;
  - add Phase 3 retrieval fixtures for evidence-gate calibration;
  - clarify standard-session token TTL, expiry/reset cleanup, and raw-token redaction.

### Phase 0 bootstrap implementation

- Updated `docs/IMPLEMENTATION_STATUS.md` to mark Phase 0 in progress, then later blocked pending local Docker/PostgreSQL tooling.
- Added root workspace files:
  - `package.json`;
  - `pnpm-workspace.yaml`;
  - `pnpm-lock.yaml`;
  - `tsconfig.base.json`;
  - `tsconfig.json`;
  - `eslint.config.js`;
  - `.prettierrc`;
  - `.nvmrc`;
  - `.npmrc`;
  - `.gitignore`;
  - `.env.example`;
  - `docker-compose.yml`.
- Added CI skeleton at `.github/workflows/ci.yml`.
- Added Fastify server scaffold in `apps/server` with `/health/live` and `/health/ready` routes.
- Added Vite/React-compatible widget scaffold in `apps/widget`.
- Added package foundations:
  - `packages/shared`;
  - `packages/agent-core`;
  - `packages/tenant-config`;
  - `packages/db`.
- Added Drizzle-compatible PostgreSQL setup and a custom migration runner:
  - `packages/db/drizzle.config.ts`;
  - `packages/db/src/schema.ts`;
  - `packages/db/src/migrate.ts`;
  - `packages/db/migrations/0000_bootstrap.sql`.
- Added placeholder documentation:
  - `README.md`;
  - `docs/ARCHITECTURE.md`;
  - `docs/CONTENT_AUTHORING.md`;
  - `docs/DEPLOYMENT.md`;
  - `docs/PRIVACY.md`;
  - `scripts/README.md`;
  - `docker/README.md`.
- Installed dependencies with `pnpm install`.
- Pinned package versions after install resolution.
- Ran and passed:
  - `pnpm install`;
  - `pnpm format`;
  - `pnpm lint`;
  - `pnpm typecheck`;
  - `pnpm test`;
  - `pnpm build`.
- Attempted database validation:
  - `pnpm db:up` failed because `docker` is not installed or not on `PATH`;
  - `pnpm db:migrate` failed because PostgreSQL was unavailable.
- Recorded environment deviations:
  - current shell uses Node `v20.19.6`;
  - repo pins Node 24 via `.nvmrc` and `package.json`;
  - `.npmrc` does not enable `engine-strict` so checks can run in the current shell, while CI uses `.nvmrc`.
- Initially deferred the Phase 0 commit because full Phase 0 acceptance is blocked by missing Docker/PostgreSQL and Node 24 validation; later committed the implemented bootstrap work at the user's request with blockers documented.

### Local commit

- Staged all repository source and documentation files.
- Created local root commit `1e38a09` with message `chore: bootstrap chat agent workspace`.
- Working tree was clean immediately after commit.

### Continuity commit policy correction

- User clarified that commit-related updates in `History.md` and `Next_tasks.md` do not need to be included in the same commit that they describe.
- Updated `AGENTS.md` to allow tracking-only updates about a just-created commit to remain uncommitted for the next commit, avoiding recursive amend loops.
