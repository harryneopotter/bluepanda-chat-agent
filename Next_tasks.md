# Next Tasks

This file tracks the queued work from the current repository state.

## Immediate blockers

1. Install Docker with Compose or provide a reachable PostgreSQL/pgvector instance.
2. Switch the local shell to Node.js 24 LTS.
3. Re-run the Phase 0 acceptance checks on Node 24:
   - `pnpm install`;
   - `pnpm format`;
   - `pnpm lint`;
   - `pnpm typecheck`;
   - `pnpm test`;
   - `pnpm build`.
4. Run database acceptance checks:
   - `pnpm db:up`;
   - `pnpm db:migrate`.
5. If all Phase 0 checks pass, update `docs/IMPLEMENTATION_STATUS.md` to mark Phase 0 complete.
6. Create the local Phase 0 commit with message:
   - `chore: bootstrap chat agent workspace`.

## After Phase 0 commit

1. Start Phase 1 only after explicit user instruction.
2. Read the Phase 1 acceptance criteria in `docs/PRD_IMPLEMENTATION_PLAN_v1.1.md`.
3. Update `docs/IMPLEMENTATION_STATUS.md` with the Phase 1 plan before implementation.
4. Implement tenant config and widget shell only:
   - tenant YAML schema and loader;
   - sanitized public config endpoint;
   - example and Blue Panda tenant;
   - iframe widget;
   - embed loader;
   - typed parent/widget messaging protocol;
   - launcher/open/close;
   - greeting/suggestions;
   - mock chat transport;
   - accessibility baseline;
   - allowed-origin enforcement.
5. Do not implement Phase 2+ chat provider, sessions, retrieval, citations, lead workflow, hardening, deployment, or website integration until their phases are explicitly started.

## Standing constraints

- Do not push or deploy.
- Do not modify the separate Blue Panda website repository without explicit approval.
- Do not commit secrets.
- Do not invent Blue Panda facts or case-study details.
- Keep the core engine tenant-neutral.
- Update `History.md` and `Next_tasks.md` after every completed task.

## Tracking-file commit policy

- Commit-related updates that only record a just-created commit may remain uncommitted for the next commit.
- Do not amend a commit solely to include tracking-file updates that describe that same commit.
