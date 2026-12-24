---
name: SDLC artifact rules
description: Rules for workflow state, approvals, and BLOOM ticket documentation.
applyTo: "docs/**/*.md,workflow/**/*.json,workflow/**/*.mjs"
---

Follow the state machine in `workflow/stages.mjs`. Treat `docs/<ticket>/user-story.md` and `run-report.md` as inputs; write stage artifacts only to paths listed in `workflow/stages.mjs`. Check prerequisites and wait for explicit human approval before advancing. Preserve existing approval decisions and completed-run records; never rewrite history to imply new checks or agent runs. Use `workflow/artifact-paths.mjs` for safe artifact paths. Do not put credentials, `.env` content, or secrets in any artifact.
