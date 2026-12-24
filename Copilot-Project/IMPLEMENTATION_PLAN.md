# Copilot SDLC Plan: Root & Bloom

**Ticket:** `BLOOM-001`  
**Application:** small plant-shop web app  
**Agent host:** GitHub Copilot in VS Code

## Workflow

The project uses the ordered stages defined in `workflow/stages.mjs`: intake, requirements, architecture, API design, design review, planning, test design, development, code review, testing, and PR preparation. The live stage, approvals, and decisions are stored in `workflow/workflow-state.json`.

The repository state is already complete. Do not reset or rewrite its approval history. To perform a new full SDLC run, request a distinct ticket and separate state record first.

## Copilot customizations

- Shared project guidance: `.github/copilot-instructions.md` and `AGENTS.md`.
- Specialist agents and the main workflow coordinator: `.github/agents/*.agent.md`.
- Task-specific capabilities: `.github/skills/*/SKILL.md`.
- File-scoped conventions: `.github/instructions/*.instructions.md`.
- Copilot hook config and cross-platform guard: `.github/hooks/workflow.json` and `copilot-workflow.mjs`.
- Workflow engine, state, and artifact-path rules: `workflow/`.

Start with the `/sdlc` skill or the BLOOM-001 Orchestrator agent. Use `/status` to inspect the saved state. Agents must stop after each stage, summarize results, and wait for explicit human approval before advancing. Never commit, push, publish, or open a pull request without separate explicit user authorization.

Copilot tools and hooks are runtime-dependent. Review agent tools and workspace trust, and validate hook behavior in a trusted Copilot session before relying on enforcement. Hook checks do not replace user approval or repository permissions.

## Application contract

- Node.js 20+ and TypeScript ESM; built-in Node HTTP server and JSON-file persistence.
- No runtime dependencies. Preserve app behavior and approved requirements.
- All scripts are cross-platform Node.js `.mjs` files.
- Secrets policy: never inspect or print `.env` or `.env.*` files.
- Code changes require tests. Never weaken assertions or add `.only`/`.skip`.

## Validation

Run `npm ci`, then `npm run lint`, `npm run prettier:check`, `npm run check-types`, `npm test`, `npm run test:integration`, `npm run build`, and `npm run test:coverage:all`. Coverage target is at least 90% lines and branches. Run `npm audit --audit-level=high` and document any unresolved findings. Report only checks actually run.
