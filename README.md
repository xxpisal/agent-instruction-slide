# Agent Instruction

A reusable template bundle of Markdown instruction files for AI coding agents (**Codex CLI**, **agy / Antigravity**, and **Claude Code**). Drop these files into any new or existing repository to enforce consistent engineering standards, guardrails, verification loops, and seamless multi-agent handovers.

## Presentation

Open [`index.html`](index.html) for a single-page field-notes walkthrough: chalkboard cover, file filters, expandable notes, and a checklist saved in this browser.

## Why This Exists

AI coding agents work best when they share a single source of truth for rules, architecture, active tasks, and verification steps. This template solves common failure modes:

- **Consistent behavior across tools:** `AGENTS.md` and `CLAUDE.md` align Codex CLI, agy, and Claude Code on the same conventions and workflow.
- **Seamless agent handovers:** `HANDOFF.md`, `TASK.md`, and `CONTEXT.md` preserve state so another agent (or a fresh session after compaction) can resume cold without losing context.
- **Built-in quality gates:** `GUARDRAIL.md`, `LOOP.md`, and `HARNESS.md` require type-checking, linting, formatting, testing, and manual/interactive verification before marking work complete.
- **Minimal, disciplined context loading:** Agents read only what the current task requires via the Context Map in `AGENTS.md`.

## Quick Start

1. **Copy the `.md` files** from this repository into the root of your target project (excluding this `README.md` if your project already has one).
2. **Customize the placeholders** in:
   - `PROJECT.md` — project name, goal, and tech stack
   - `ARCHITECTURE.md` — folder structure and system diagram
   - `PHASE.md` & `TASK.md` — current phase and active objective
   - `DESIGN.md` & `API.md` — UI theme, endpoints, and conventions
   - `HANDOFF.md` — initial branch and next action
3. *(Optional)* **Symlink `CLAUDE.md` to `AGENTS.md`** so both stay in sync automatically:
   ```sh
   ln -sf AGENTS.md CLAUDE.md
   ```
4. **Start an agent session** using a prompt template from `PROMPT.md`.

## File Guide

### Core Rules & Entry Points
| File | Purpose |
| :--- | :--- |
| `AGENTS.md` | Primary entry point: role, Context Map, multi-agent handover rules, naming conventions, and clean code standards. |
| `CLAUDE.md` | Claude Code entry point delegating to `AGENTS.md` with tooling notes. |
| `CONSTRAINTS.md` | Hard technical, naming, API, and forbidden-practice boundaries. |
| `GUARDRAIL.md` | Stacked quality layers (TypeScript strict, ESLint, Prettier, Vitest/Supertest, Git) and non-bypass rules. |
| `SECURITY.md` | Mandatory endpoint security checklist, tenant isolation, secrets, and log redaction rules. |
| `TOOLS.md` | Allowed CLIs/scripts and destructive actions that require human confirmation. |

### Project & Architecture Specs
| File | Purpose |
| :--- | :--- |
| `PROJECT.md` | Project overview, default tech stack, and Definition of Done. |
| `ARCHITECTURE.md` | Living repository layout and system architecture diagram. |
| `API.md` | API conventions (`/api/v1`, `snake_case`, `{ data, error, meta }`) and endpoint table. |
| `DESIGN.md` | UI stack, typography, responsive breakpoints, and required UI states (loading, empty, error, success). |
| `DECISIONS.md` | Short log of locked-in architectural decisions. |

### Session State & Handover
| File | Purpose |
| :--- | :--- |
| `HANDOFF.md` | Current branch, verified progress, unfinished work, and exact next action for cold handovers. |
| `TASK.md` | Single active objective, acceptance criteria, and out-of-scope boundaries. |
| `PHASE.md` | Phased roadmap so agents only implement the active phase. |
| `CONTEXT.md` | Context budget thresholds (60% soft / 80% hard limit), compaction rules, and domain glossary. |

### Verification, Prompts & Ops
| File | Purpose |
| :--- | :--- |
| `LOOP.md` | Outcome-driven verification cycle (**Build → Play → Feedback**). |
| `HARNESS.md` | Exact commands for local services, DB migrations, and verification checks. |
| `PROMPT.md` | Copy-paste prompt templates for agent handover, feature work, bug fixes, and code/security reviews. |
| `DEBUG.md` | Common local environment gotchas and quick fixes. |
| `CHANGELOG.md` | Tracked project changes. |

## Default Stack Assumptions

Out of the box, the template is pre-configured for a full-stack TypeScript monorepo (customize freely for your stack):

- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, daisyUI / Base UI
- **Backend:** Express.js, TypeScript, Zod (`snake_case` files, DB columns, and JSON payloads)
- **Database & Storage:** PostgreSQL + Drizzle ORM, MinIO (S3-compatible)
- **Tooling & Deployment:** `pnpm`, Vitest + Supertest, Docker / Dokploy

## License

MIT — see [LICENSE](LICENSE).
