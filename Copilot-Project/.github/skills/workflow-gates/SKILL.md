---
name: workflow-gates
description: Check workflow prerequisites, artifact routing, and human approval requirements before changing SDLC state or generated documentation.
user-invocable: false
---

# Workflow gates

Read `workflow/workflow-state.json` and `workflow/stages.mjs`. Confirm the requested stage is current and all prerequisite stages are approved. Only write allowlisted artifacts for the current stage. Never write code/tests before testing-design approval. At the end, summarize the artifact and wait for the user to type `approve`; do not infer approval from silence or requests for changes. Preserve completed state and decision history.
