# CONTEXT.md

## Context Budget & Compaction Rules
- **0% – 50%:** Peak accuracy. Operate normally.
- **60% (Soft Limit):** Summarize resolved discussions, old tool outputs, and completed file reads. Stop dumping raw logs into context.
- **80% (Hard Limit):** Stop starting new sub-tasks. Update `HANDOFF.md` and `TASK.md`, then run `/compact` or open a fresh session / switch agents.
- **Never Shrink (Always Keep):** `AGENTS.md`, `CONSTRAINTS.md`, `GUARDRAIL.md`, `HANDOFF.md`, `TASK.md`, exact error messages, and active decisions.
- **Safe to Shrink / Drop:** Verbose terminal logs once root cause is extracted, verified diffs, and abandoned approaches.

## Key Decisions (Current Session)
- Use `pnpm` only across all workspaces.
- Use `snake_case` for backend files, DB columns, and JSON payloads.
- Self-hosted PostgreSQL and MinIO over managed third-party SaaS.

## Domain Glossary
- **[Term]:** [Short definition]
