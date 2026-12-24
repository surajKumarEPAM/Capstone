# Repository context

- Product: Root & Bloom plant shop; ticket `BLOOM-001`.
- Runtime: Node.js 20+ and TypeScript ESM; built-in Node HTTP server, plain HTML, JSON-file storage.
- Project state: application source, tests, and all eleven workflow artifacts are present; saved workflow state is complete.
- Project defaults: run package scripts from the repository root; the server binds to loopback; persistent files live under `data/` unless `ROOT_BLOOM_DATA_DIR` is set.
- Copilot customizations: `.github/copilot-instructions.md`, `.github/agents/`, `.github/skills/`, `.github/instructions/`, and `.github/hooks/`.
- Verification is run on the current working tree; consult `docs/BLOOM-001/verification.md` for current results and outstanding manual/CI checks.
