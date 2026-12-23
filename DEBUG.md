# DEBUG.md

## Common Gotchas
- **Tests fail with `ECONNREFUSED 5432`:** Run `docker compose up -d` first.
- **Drizzle migration mismatch:** Run `pnpm db:generate` after editing `packages/db/schema/*`—never edit generated SQL manually once applied to staging.
- **CORS error locally:** Ensure `API_URL` and `WEB_URL` match in `.env` with no trailing slash.
