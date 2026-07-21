# Architecture

Phase 0 establishes the workspace foundation only.

The intended runtime shape is a Fastify application serving API routes and built widget assets, backed by PostgreSQL with pgvector. Tenant-specific behaviour will be supplied through validated configuration, content bundles, prompts, and adapters in later phases.
