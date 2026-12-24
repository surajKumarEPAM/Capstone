# BLOOM-001 Verification

This file records the existing application verification baseline and the current Copilot-port validation. The app source and test assertions are retained; the current port additionally changes workspace configuration and workflow documentation.

## Application baseline

The approved application verification reported 223 tests passing, 98.85% line coverage, 98.24% branch coverage, and zero high-severity audit findings. The earlier recorded environment was Windows with Node 26.15.0. Node 20/22 CI, browser checks, and graceful signal-shutdown testing were listed as outstanding in that verification. These figures describe the recorded application baseline; they are not evidence that the Copilot port has already run.

## Current Copilot-port validation

| Check | Result | Notes |
|---|---|---|
| Environment | PASS | Windows PowerShell; Node `v24.15.0`, npm `11.12.1`. |
| `npm ci` | PASS | Installed 157 packages; 158 audited; 0 vulnerabilities. |
| Hook and workflow JSON | PASS | `.github/hooks/workflow.json` and `workflow/workflow-state.json` parsed successfully. |
| Copilot hook event payload tests | PASS | Synthetic session context, `.env` and invalid artifact denials, destructive-command denial, protected-configuration denials, allowed edit, and post-edit JSON validation passed. |
| Hook script syntax | PASS | `node --check .github/hooks/copilot-workflow.mjs`. |
| `npm run lint` | PASS | ESLint completed with no findings. |
| `npm run prettier:check` | PASS | All matched TypeScript files use Prettier style. |
| `npm run check-types` | PASS | `tsc --noEmit` completed successfully. |
| `npm test` | PASS | 24 files, 174 unit tests passed. |
| `npm run test:integration` | PASS | 8 files, 49 integration tests passed. |
| `npm run build` | PASS | Build succeeded; `build/server.js` exists. |
| `npm run test:coverage:all` | PASS | 32 files, 223 tests; 98.85% lines and 98.24% branches. |
| `npm audit --audit-level=high` | PASS | 0 vulnerabilities. |
| Copilot UI discovery and hook runtime | Pending | Requires a trusted VS Code Copilot session; file presence alone does not prove execution. |

## Stock-display follow-up for Copilot PR

The Copilot client now subtracts the successful order quantity from the matching row's Stock cell. Unit tests cover success, failure, receipt-link retention, zero clamping, and the Stock column position. On Windows with Node `v24.15.0`, lint, Prettier, type checks, build, 177 unit tests, 49 integration tests, the combined 226-test coverage run (98.85% lines, 98.24% branches), and the high-severity dependency audit all passed. The human-reported Edge recheck for the equivalent Claude change is recorded in PR #1; this Copilot branch was not separately checked in a browser.

## Remaining manual checks

- Verify the app flow in Chrome, Edge, and Firefox (TC-201/TC-202).
- Verify Node.js 20/22 and Windows CI (TC-200).
- Verify graceful SIGINT/SIGTERM shutdown (CR-03).
- Confirm README product limits (TC-204).
