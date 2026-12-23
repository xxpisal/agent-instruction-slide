# PROMPT.md

## Resume / Switch Agents (Codex -> agy)
You are taking over a task from another agent.
1. Read `AGENTS.md`, `HANDOFF.md`, `TASK.md`, and `CONTEXT.md`.
2. Run `git status --short --branch` and `git diff --stat` to verify actual repo state (trust git over notes if they disagree).
3. Summarize the current state and your next step in 3 lines before editing.
4. Continue from "Exact Next Action" in `HANDOFF.md` and follow `LOOP.md`.

## Implement One Outcome
Read `AGENTS.md`, `PHASE.md`, `TASK.md`, and `CONTEXT.md`. Implement [single observable outcome] in Phase [X]. Follow `CONSTRAINTS.md` and `GUARDRAIL.md`. Execute `LOOP.md` (Build -> Play -> Feedback -> Repeat) using `HARNESS.md`, commit the checkpoint, and update `HANDOFF.md`.

## Fix a Bug
Reproduce [bug description]. Capture the failing state and identify the root cause before editing. Make the minimal fix, add/update a test covering it, and verify via `LOOP.md`.

## Code & Security Review
Review `git diff` against `AGENTS.md`, `CONSTRAINTS.md`, and `GUARDRAIL.md`. Flag:
1. Security, auth, or tenant-isolation gaps
2. Naming or layering violations (`snake_case` backend, thin routes)
3. Missing Zod validation or error handling
4. Guardrail bypasses (`any`, `@ts-ignore`, dead code)
