# PHASE.md

> Implement tasks from the **active** phase only. Do not build future phases early.

## Phase 1: Foundation (Current)
- [ ] Workspace setup with `pnpm`
- [ ] PostgreSQL + Drizzle ORM schema and initial migration
- [ ] MinIO storage helper and health check endpoint
- [ ] Base Express API with Zod validation and error handler

## Phase 2: Core Features
- [ ] Authentication & RBAC middleware
- [ ] Core CRUD APIs (`snake_case` routes & services)
- [ ] Next.js UI screens connected to API

## Phase 3: Hardening & Deploy
- [ ] Integration tests & edge-case coverage
- [ ] Dockerfiles & Dokploy deployment config
- [ ] Monitoring, logging, and backup verification
