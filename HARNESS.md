# HARNESS.md

> Exact commands and rules for starting the environment, running verification, and diagnosing failures.

## 1. Local Environment & Services
```sh
docker compose up -d          # Start PostgreSQL & MinIO
docker compose ps             # Verify services are healthy
docker compose down           # Stop services (preserve volumes)
```

## 2. Database & Migrations
```sh
pnpm db:generate              # Generate Drizzle migration
pnpm db:migrate               # Apply migrations locally
```

## 3. Verification Commands (Run in Order)
```sh
pnpm run type-check           # 1. TypeScript strict mode check
pnpm run lint                 # 2. ESLint check
pnpm run format:check         # 3. Prettier formatting check
pnpm run test                 # 4. Vitest (unit) + Supertest (API)
pnpm run build                # 5. Production build verification
git diff --check              # 6. Whitespace & conflict marker check
```

## 4. Failure Handling Rules
- Fix root causes—never silence errors with `any`, `@ts-ignore`, or `.skip`.
- Check `docker compose ps` and `.env` before blaming code on connection errors.
