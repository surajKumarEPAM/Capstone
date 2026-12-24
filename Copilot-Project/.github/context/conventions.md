# Project conventions

- Use Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`), one logical change per commit.
- Use exact artifact names from `workflow/stages.mjs`; write Markdown with clear headings and tables.
- Trace requirements and tests with IDs: `FR-n`, `NFR-n`, `DR-n`, and `TC-n`; order IDs use `ORD-0001` format.
- Unit and integration tests use `*.test.ts` under `__tests__/unit` and `__tests__/integration`.
- Project automation uses cross-platform Node `.mjs` scripts.
- Use ISO 8601 dates in workflow records.
