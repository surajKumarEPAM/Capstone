# AGENTS.md: Root & Bloom (BLOOM-001)

Shared project conventions for developers and coding agents. Copilot also reads `.github/copilot-instructions.md`.

## Purpose
A small plant-shop web app (add items, search, purchase orders, optional ratings, Markdown receipts), built by an agentic SDLC pipeline as Capstone 2. Ticket ID for all artifacts: `BLOOM-001`. Artifacts live in `docs/BLOOM-001/`.

## Tech stack
Node 20+ and TypeScript (ESM, strict), Node built-in `http` server, plain HTML pages, JSON-file storage. Vitest for tests. **No runtime dependencies**; dev dependencies only.

## Commands
| Command | Purpose |
|---|---|
| `npm run lint` | ESLint over `src`, `__tests__` |
| `npm run prettier:check` / `npm run prettier` | check / write formatting |
| `npm run check-types` | `tsc --noEmit` |
| `npm run build` | compile `src` to `build/` |
| `npm start` | run `build/server.js` |
| `npm test` | unit tests |
| `npm run test:integration` | integration tests |
| `npm run test:coverage:all` | unit + integration with coverage (90% lines and branches) |

## Copilot agent skill routing
Before doing role-specific work, match the active agent's `name` in `.github/agents/*.agent.md` to this table, then read and follow only its assigned skill file(s). Do not load unrelated skills unless the user or orchestrator explicitly asks.

| Agent name | Assigned skill file(s) |
|---|---|
| `BLOOM Intake` | `.github/skills/intake/SKILL.md` |
| `BLOOM Requirements` | `.github/skills/requirements-analysis/SKILL.md` |
| `BLOOM Architecture` | `.github/skills/architecture-design/SKILL.md` |
| `BLOOM API Design` | `.github/skills/api-design/SKILL.md` |
| `BLOOM Design Review` | `.github/skills/design-review/SKILL.md` |
| `BLOOM Test Design` | `.github/skills/test-design/SKILL.md` |
| `BLOOM Planning` | `.github/skills/implementation-planning/SKILL.md` |
| `BLOOM Development` | `.github/skills/verify-plant-shop/SKILL.md` |
| `BLOOM Verification` | `.github/skills/verify-plant-shop/SKILL.md` |
| `BLOOM Code Review` | `.github/skills/code-review/SKILL.md` |
| `BLOOM PR Preparation` | `.github/skills/pr-generation/SKILL.md` |
| `BLOOM-001 Orchestrator` | `.github/skills/sdlc/SKILL.md` for SDLC work; `.github/skills/status/SKILL.md` for status requests; `.github/skills/workflow-gates/SKILL.md` before gate/state/artifact operations; `.github/skills/run-report/SKILL.md` only when preparing a run report |

## Conventions
- Naming: `kebab-case` files, `camelCase` values, `PascalCase` types, `UPPER_SNAKE` constants.
- Errors: typed error classes with a `reason`; wrap with `{ cause }`; fixed message templates that never leak paths, secrets or raw input.
- Process boundary: only `src/server.ts` (entry point) touches `process`. Other modules are pure or use injected interfaces (file system, clock).
- Money is integer cents internally, shown with 2 decimals.
- Missing optional fields render as `Not Found`.
- Every Node script or hook is a cross-platform `.mjs` file. No `.sh` files.

## Definition of done
All commands above exit 0 (build once `src/` exists); coverage on `src/**` at least 90% lines and branches; `npm audit --audit-level=high` clean or documented; every FR/NFR traced to a test; no `.only`/`.skip`; no secrets in the repo.

## Approval-gate rule
Every SDLC stage ends at a human gate. Nothing advances until the human types `approve`. Never skip or reorder stages. See `.github/copilot-instructions.md` and the `sdlc` skill.
