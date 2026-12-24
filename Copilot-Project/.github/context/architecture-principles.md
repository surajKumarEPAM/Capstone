# Architecture principles

- Keep I/O at the edges; core logic should be pure and unit-testable.
- Only `src/server.ts` touches `process`; other modules use injected interfaces such as filesystem and clock.
- Use Node built-ins at runtime; do not add runtime dependencies without explicit approval.
- Represent money as integer cents.
- Persist to one JSON file with atomic temp-file-then-rename writes; serialize writes.
- Map every functional/non-functional requirement to a component and tests.
- Return a uniform safe API error body; never leak internals, paths, or secrets.
