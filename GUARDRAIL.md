# GUARDRAIL.md

> Cheap to set up. Each layer catches mistakes the AI will make.

## Stacked Guardrails

| Guardrail | Tool | What it catches |
| :--- | :--- | :--- |
| **Types** | TypeScript strict mode | Wrong data shapes and null mistakes |
| **Lint** | ESLint | Risky patterns and unused code |
| **Format** | Prettier | Inconsistent style and noisy diffs |
| **Tests** | Vitest + Supertest | Broken behavior and regressions |
| **History** | Git commits | Mistakes you can't undo |

## Enforcement Rules
- **Types:** Never bypass with `any`, `as unknown as`, or `@ts-ignore`.
- **Lint:** Fix warnings/errors at the root cause; no unjustified `eslint-disable`.
- **Format:** Run Prettier so diffs remain clean and minimal.
- **Tests:** Cover new behavior and bug fixes with Vitest (unit) and Supertest (API).
- **History:** Commit small, logical units so bad edits revert cleanly. Never force-push shared branches or use `--no-verify`.

## Hard Security Boundaries
- Never commit `.env` files, API keys, passwords, or private tokens.
- Never run `DROP DATABASE`, `TRUNCATE`, or destructive migrations without explicit confirmation.
- Never concatenate raw SQL strings; always parameterize via Drizzle ORM.
- Never log passwords, tokens, session IDs, or PII.
- Never touch production configs or merge to `main` without review.
