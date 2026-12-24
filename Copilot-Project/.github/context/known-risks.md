# Known risks

- XSS and injection through item names, descriptions, query text, and receipt content; escape at HTML and Markdown boundaries.
- Numeric overflow and floating-point errors; use integer cents and enforce value caps.
- Oversell under concurrent orders; keep state checks inside the serialized write queue.
- Non-atomic JSON writes can corrupt persisted shop data; retain the temp-file/rename protocol.
- Distinguish missing, corrupt, and unreadable data files; preserve recovery behavior.
- Duplicate item names must be handled consistently, including Unicode normalization and case folding.
- Receipt IDs and paths must be validated and traversal-safe.
- Specialist agents cannot reliably collect interactive user answers; the orchestrator must relay questions and wait for answers.
- Workflow state must never be self-approved by an agent; require explicit user approval and preserve recorded state.
- Workspace hooks require trusted-session runtime verification and are guardrails, not a substitute for OS/repository permissions.
