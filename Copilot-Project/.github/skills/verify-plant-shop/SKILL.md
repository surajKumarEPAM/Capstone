---
name: verify-plant-shop
description: Run the Root & Bloom lint, format, type, unit, integration, build, coverage, receipt-quality, and audit checks. Use after implementation and before review or PR.
---

# Verify Root & Bloom

Run from the repository root and report each real result. Run `npm run lint`, `npm run prettier:check`, `npm run check-types`, `npm test`, `npm run test:integration`, and `npm run build`. For full verification, also run `npm run test:coverage:all` and `npm audit --audit-level=high`. Do not stop after the first failure; report every failure and likely cause. Confirm `build/server.js` exists after a successful build. Check the receipt-quality integration test for required fields, correct totals, escaped Markdown, `Not Found` for missing optional values, and no undefined/null/object serialization or secret/path leakage. Never claim a check passed unless it was executed; never change tests merely to get a pass.
