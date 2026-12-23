# CONSTRAINTS.md

## Technical Constraints
- **Package Manager:** `pnpm` only (never `npm` or `yarn`).
- **Node Version:** LTS (22+).
- **TypeScript:** `strict: true` required across all packages.
- **Infrastructure:** Self-hosted open-source only (PostgreSQL, MinIO, Docker). No new vendor-locked SaaS without approval.

## Naming & API Constraints
- Backend files, DB tables, columns, and JSON payloads must use `snake_case`.
- Validate all external inputs with Zod before calling service functions.
- Consistent API response shape: `{ data, error, meta }`.

## Forbidden
- No unapproved UI libraries or CSS frameworks.
- No hardcoded credentials, URLs, or magic numbers.
- No lockfiles from `npm` or `yarn`.
