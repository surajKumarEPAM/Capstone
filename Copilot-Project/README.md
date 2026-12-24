# Root & Bloom

A small plant-shop web app: add plants, search, place purchase orders, rate plants, and get a Markdown receipt for each order. Built with Node.js 20+, strict TypeScript, the Node HTTP server, and JSON-file storage. There are no runtime dependencies.

## Run

```text
npm ci
npm run build
npm start
```

Open `http://127.0.0.1:3000/`. The server listens on the loopback interface only.

## Configuration

| Environment variable | Default | Meaning |
|---|---|---|
| `PORT` | `3000` | Port, a whole number from 1 to 65535. |
| `ROOT_BLOOM_DATA_DIR` | `data` in the current folder | Folder for `shop.json` and `receipts/`, resolved to an absolute path at startup. |

## Copilot workflow

The repository includes a gated, eleven-stage SDLC workflow. Start with the `/sdlc` skill or choose the BLOOM-001 Orchestrator agent. Stages run in order from intake through PR preparation, with a human approval checkpoint after each stage. `/status` reports the recorded workflow state. Specialist agents, scoped instructions, reusable skills, and safety hooks are in `.github/`.

The committed workflow state records a completed run. Do not reset it to restart the process; ask before creating a new run under a distinct ticket. Agent instructions and hooks add guardrails but are not a replacement for reviewing tool permissions or explicitly approving commits and publication.

## Checks

Run `npm run lint`, `npm run prettier:check`, `npm run check-types`, `npm run build`, `npm test`, `npm run test:integration`, and `npm run test:coverage:all`. Coverage targets at least 90% lines and branches.

## Limits

- One process per data directory. Running two servers against the same directory is unsupported and can lose writes.
- There is no restock path. A sold-out plant remains on the Add Item list and its name stays reserved; it is hidden from search while stock is zero.
- Markdown special characters in receipts are escaped with a backslash, for example `Fern \\(blue\\)`.
- On Windows, replacing the data file can briefly fail if another process holds it; the server retries. CI also runs tests on Windows.
- Writes are atomic but not fsynced. A power loss can leave the data file unreadable; it is then treated as corrupt and backed up.
