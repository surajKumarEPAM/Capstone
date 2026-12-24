---
name: Root & Bloom coding standards
description: TypeScript, Node.js, security, and code-style conventions for this application.
applyTo: "src/**/*.ts,__tests__/**/*.ts"
---

Follow [AGENTS.md](../../AGENTS.md). Use strict TypeScript and ESM, kebab-case file names, camelCase values, PascalCase types, and UPPER_SNAKE_CASE constants. Keep modules deterministic and inject filesystem/clock dependencies. Only `src/server.ts` may access `process` or environment variables. Money is integer cents internally. Use typed errors and fixed safe messages; never expose paths, secrets, or raw input. Write tests with behavior changes, preserve all existing assertions, and never add `.only` or `.skip`. No runtime dependencies without explicit approval.
