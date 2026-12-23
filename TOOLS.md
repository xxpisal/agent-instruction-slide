# TOOLS.md

> Defines the tools, CLIs, and MCP servers agents may use in this repository.

## Allowed Core Tools
- **Package Manager:** `pnpm` only (never `npm` or `yarn`).
- **Runtime / Build:** Node.js (22+ LTS), TypeScript (`tsc`), Next.js, Express.
- **Database:** Drizzle Kit (`pnpm db:generate`, `pnpm db:migrate`), `psql` (local/staging only).
- **Containers:** Docker / `docker compose` (local PostgreSQL & MinIO).
- **Quality & Tests:** ESLint, Prettier, Vitest, Supertest.
- **Version Control:** `git` (`status`, `diff`, `add`, `commit`, `log`, `revert`).

## Custom Repo Scripts
- `scripts/seed.ts` — Seed disposable local test data.
- `scripts/check_health.sh` — Verify API, PostgreSQL, and MinIO connectivity.

## Requires Human Confirmation Before Running
- Destructive Docker commands (`docker compose down -v`, `docker system prune`).
- Database resets, `DROP`, `TRUNCATE`, or unreviewed migrations on shared/staging DBs.
- Installing new global packages or adding unapproved dependencies to `package.json`.
- Any command targeting production URLs, DNS, or live servers.

## Forbidden Tools & Flags
- `npm`, `yarn`, `npx` (use `pnpm` / `pnpm dlx` instead).
- `git push --force`, `git reset --hard` on shared branches, or `--no-verify`.
