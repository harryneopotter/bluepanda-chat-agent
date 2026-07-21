# Implementation status

## Current phase

Phase 0 — Repository bootstrap is implemented but blocked from final acceptance by missing local Docker/PostgreSQL tooling.

## Locked decisions acknowledged

- [x] Fresh custom application
- [x] Cloud inference only
- [x] Provider-independent core
- [x] One isolated deployment per client
- [x] No secrets in browser
- [x] Deterministic confirmed actions
- [x] Validated citations
- [x] No-answer over fabrication
- [x] Local build before push/deploy

## Phase 0 plan

- [x] Create a pnpm workspace with strict TypeScript foundations.
- [x] Add Fastify server, Vite/React-compatible widget, shared packages, and script placeholders without implementing chatbot features.
- [x] Add Drizzle PostgreSQL/pgvector migration setup and Docker Compose.
- [x] Add lint, format, typecheck, test, build, README, and CI skeleton.
- [ ] Run PostgreSQL/pgvector startup and migration acceptance check.
- [ ] Create a local commit after Phase 0 acceptance passes.

## Phase 0 validation log

| Command           |  Result | Notes                                                                  |
| ----------------- | ------: | ---------------------------------------------------------------------- |
| `pnpm install`    |    Pass | Warns because this shell runs Node `v20.19.6`; repo pins Node 24.      |
| `pnpm format`     |    Pass | Ran after `pnpm format:write`.                                         |
| `pnpm lint`       |    Pass | Strict ESLint over TS/TSX sources.                                     |
| `pnpm typecheck`  |    Pass | All workspace packages pass.                                           |
| `pnpm test`       |    Pass | 6 test files, 9 tests.                                                 |
| `pnpm build`      |    Pass | Server, widget, and packages build.                                    |
| `pnpm db:up`      | Blocked | `docker` is not installed or not on `PATH`.                            |
| `pnpm db:migrate` | Blocked | PostgreSQL is unavailable because `pnpm db:up` could not start Docker. |

## Phase status

| Phase                                | Status                                  | Commit | Notes                                                                     |
| ------------------------------------ | --------------------------------------- | ------ | ------------------------------------------------------------------------- |
| 0 — Repository bootstrap             | Blocked pending local Docker/PostgreSQL | —      | Workspace foundation implemented; DB acceptance check and commit pending. |
| 1 — Tenant config and widget shell   | Not started                             | —      | —                                                                         |
| 2 — Sessions, database, and provider | Not started                             | —      | —                                                                         |
| 3 — Knowledge and retrieval          | Not started                             | —      | —                                                                         |
| 4 — Grounded agent and citations     | Not started                             | —      | —                                                                         |
| 5 — Lead workflow                    | Not started                             | —      | —                                                                         |
| 6 — Hardening and evaluations        | Not started                             | —      | —                                                                         |
| 7 — Website integration              | Blocked pending approval                | —      | Separate repository                                                       |

## Deviations

- `.nvmrc` and `package.json` pin Node 24, but this shell currently runs Node `v20.19.6`. Package installation and checks pass with warnings. Re-run on Node 24 before final acceptance.
- `.npmrc` does not enable `engine-strict` so the current shell can run checks despite the Node 24 pin. CI uses `.nvmrc`.

## Open blockers

- Install Docker with Compose or provide a reachable PostgreSQL/pgvector instance, then run `pnpm db:up` and `pnpm db:migrate`.
- Re-run acceptance checks on Node 24 LTS.
