# Root & Bloom — review summary

**Ticket:** `BLOOM-001`  
**Base:** `main`  
**Scope:** plant-shop web app and Copilot-native project workflow

## Summary

Root & Bloom is a small plant-shop app for adding plants, searching inventory, placing purchase orders, rating plants, and viewing Markdown receipts. The app uses Node.js 20+, strict TypeScript, the built-in HTTP server, plain HTML, and JSON-file persistence. It has no runtime dependencies.

The project includes a gated, eleven-stage SDLC workflow adapted for GitHub Copilot in VS Code. Application behavior, approved requirements, tests, and design decisions are retained. The Copilot layer includes workspace instructions, twelve custom agents, reusable skills, scoped instructions, and workspace hooks.

## Changes in this Copilot port

- Replaced provider-specific agents, commands, settings, rules, skills, hooks, and memory imports with `.github/agents/`, `.github/skills/`, `.github/instructions/`, `.github/hooks/`, and `.github/copilot-instructions.md`.
- Kept the workflow state machine and artifact routing in `workflow/` and preserved all approved product requirements and application source/tests.
- Updated setup and pipeline documentation for Copilot; removed obsolete model-cost reporting that relied on a non-portable transcript format.
- Added Copilot hook guards for environment-file access, artifact routing, prerequisite approvals, code/test gating, post-edit formatting, JSON checks, and TypeScript checks.
- Mirrored the stock-display fix from the Claude project: after a successful order, the product row immediately shows the reduced stock; failed orders do not change it. The API and markup remain unchanged.
- Added tests for successful and failed orders, receipt-link preservation, stock clamping at zero, and the Stock column position.
- Configured the Capstone-level Copilot CI workflow to run for pull requests targeting `Copilot_Project`.

## Test evidence

The recorded port validation is in `verification.md`. For this PR, the final Copilot tree was checked on Windows with Node `v24.15.0`: lint, formatting, type checks, 177 unit tests, 49 integration tests, build, and the combined 226-test coverage run all passed. Coverage is 98.85% lines and 98.24% branches; `npm audit --audit-level=high` found no vulnerabilities. The targeted stock-display tests passed. Copilot customization discovery and hook runtime still require confirmation in a trusted VS Code Copilot session.

## Known limitations

- Workspace hooks require a trusted Copilot session and should be tested in the intended VS Code/runtime version. Hooks provide guardrails, not a substitute for user confirmation or repository permissions.
- The checked-in workflow state is already complete. Start a new full workflow only with a distinct ticket and separate state record.
- Browser checks, Windows/Node CI, and graceful signal-shutdown checks remain subject to the status documented in `verification.md`.

## Reviewer checklist

- [ ] Copilot agents and skills are discovered in VS Code.
- [ ] Trusted-session hooks run and deny a harmless synthetic `.env` path and an invalid artifact path.
- [ ] `npm run lint`, `npm run prettier:check`, `npm run check-types`, `npm test`, `npm run test:integration`, `npm run build`, and `npm run test:coverage:all` pass.
- [ ] `npm audit --audit-level=high` has no unresolved high-severity findings.
- [ ] Existing approved workflow decisions and application tests remain intact.
- [ ] No secrets are included in the change.
