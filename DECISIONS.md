# DECISIONS.md

> Short log of locked-in architectural choices. Do not reverse without human approval.

- **2026-12-23 — `pnpm` only:** Avoids mixed lockfiles and saves disk space.
- **2026-12-23 — `snake_case` backend/API/DB:** Keeps SQL, JSON, and route filenames aligned without mapping overhead.
- **2026-12-23 — Self-hosted PostgreSQL + MinIO:** Zero vendor lock-in; runs locally via Docker Compose.
- **2026-12-23 — Zod at boundaries:** Shared schemas in `packages/shared` validate both API input and forms.
