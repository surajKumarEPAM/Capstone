---
name: Test conventions
description: Testing requirements for Root & Bloom unit, integration, and output quality tests.
applyTo: "__tests__/**/*.ts"
---

Use Vitest and the existing fixtures. Cover acceptance criteria, boundary cases, validation failures, persistence failures, and HTTP behavior. Tests must be deterministic and cross-platform. Never edit tests solely to make them pass, remove meaningful coverage, or add `.only`/`.skip`. Follow `npm run test:coverage:all` thresholds and verify Markdown receipt quality including required fields, arithmetic totals, safe escaping, missing optional values, and absence of undefined/null/secret/path leakage.
