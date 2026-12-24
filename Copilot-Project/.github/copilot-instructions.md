# Copilot project instructions

This workspace is the Copilot implementation of Root & Bloom (ticket `BLOOM-001`). Follow [AGENTS.md](../AGENTS.md) for product, stack, commands, and definition of done. Use the Copilot-native custom agents in `.github/agents/` and skills in `.github/skills/`.

## Workflow and approvals

- Before an SDLC task, read `workflow/workflow-state.json`, `workflow/stages.mjs`, and the relevant `.github/context/` files. The checked-in state records a completed run; do not reset it. For a new run, ask the user before creating a distinct ticket/state record.
- Follow stage order and artifact allowlists in `workflow/stages.mjs`. Read approved upstream artifacts before drafting the current stage's output. Write SDLC artifacts only under `docs/<ticket>/` with approved names.
- Stop at every human approval gate. Present a short summary and wait for an explicit `approve` before changing stage state or proceeding. A request for revisions is not approval. Never claim the approval gate is enforced by instructions alone; workspace hooks provide additional checks.
- Never commit, push, publish, or open a pull request without explicit user approval. Run the required checks and report actual output.

## Security and implementation

- Never read, print, search, or edit `.env` or `.env.*` files. Never expose secrets in output, logs, tests, or documentation.
- Preserve existing application behavior unless a requirement explicitly changes it. Add/update tests with code changes; do not weaken assertions or add `.only`/`.skip`.
- Use cross-platform Node.js scripts (`.mjs`) for project automation. Keep money in integer cents and keep process/environment access in `src/server.ts` only.
- Follow `.github/instructions/` for scoped implementation and documentation conventions. Run `/verify-plant-shop` before review or PR work.
