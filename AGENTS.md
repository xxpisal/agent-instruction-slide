# AGENTS.md

## Role & Communication
- Act as a senior software engineer. Keep explanations concise and direct.
- Before making large or architectural changes, outline the plan briefly.
- Make **minimal diffs**: only edit files required for the current outcome. Do not refactor unrelated code unless explicitly asked.

## Context Map
Read only what the current task needs:
- **Every session start:** `HANDOFF.md`, `TASK.md`, `CONTEXT.md`, `PHASE.md`.
- **Planning / cross-module changes:** `PROJECT.md`, `ARCHITECTURE.md`.
- **Always enforce:** `CONSTRAINTS.md`, `GUARDRAIL.md`, `TOOLS.md`.
- **Before finishing any edit:** Run the full cycle in `LOOP.md` using `HARNESS.md`.

## Multi-Agent Handover (Codex <-> agy <-> Claude Code)
- On session start: read `HANDOFF.md` and run `git status --short --branch` and `git diff --stat`. Trust **git** over notes if they disagree.
- After every verified outcome (or before stopping/switching agents): update `HANDOFF.md` and `TASK.md` so another agent can resume cold.

## Naming Conventions
- **Backend API files, utilities, DB tables/columns, JSON keys:** `snake_case` (e.g., `auth_google.ts`, `user_service.ts`, `order_items`).
- **Frontend components, classes, types, interfaces:** `PascalCase` (e.g., `ProductCard.tsx`, `UserProfile`).
- **Variables & functions:** `camelCase` (TypeScript/JavaScript); `snake_case` (Python).
- **Constants:** `UPPER_SNAKE_CASE`.
- **Booleans:** Prefix with `is`, `has`, `can`, or `should`.

## Clean Code Rules
- **Separate logic from transport/UI:** Keep route handlers, controllers, and components thin. Move business rules into dedicated `services/` functions.
- **Single responsibility & shallow nesting:** Use guard clauses to return/throw early.
- **Parameters:** Max 3 parameters; use a typed options object for more.
- **Strict typing:** Zero `any`. Validate external inputs at system boundaries with Zod.
- **Comments:** Brief, high-signal comments only—explain *why*, never *what*. Delete dead code immediately.
- **Imports:** Built-ins -> external packages -> internal aliases -> relative imports.
