# Blue Panda Chat Agent

Production-shaped, tenant-configurable website assistant for Blue Panda and future isolated client deployments.

This repository is currently at **Phase 0 — Repository bootstrap**. It contains workspace, TypeScript, linting, testing, Drizzle, Docker Compose, and CI foundations only. Chatbot features begin in later phases.

## Prerequisites

- Node.js 24 LTS
- pnpm 9.x
- Docker with Compose
- Git

## Setup

```bash
pnpm install
cp .env.example .env
pnpm db:up
pnpm db:migrate
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Workspace

```text
apps/server        Fastify API foundation
apps/widget        Vite/React widget foundation
packages/db        Drizzle schema and migration runner
packages/shared    Shared TypeScript utilities
packages/agent-core Provider-neutral core placeholder
packages/tenant-config Tenant config placeholder
```

## Phase policy

Read `AGENTS.md` and `docs/PRD_IMPLEMENTATION_PLAN_v1.1.md` before changing code. Implement one phase at a time. Do not push, deploy, add secrets, or modify the separate Blue Panda website repository without explicit approval.

## Environment

`.env.example` documents local placeholders only. Real provider, webhook, SMTP, database, and signing secrets must stay outside Git.
