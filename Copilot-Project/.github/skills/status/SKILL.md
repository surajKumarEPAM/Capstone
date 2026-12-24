---
name: status
description: Summarize the current BLOOM-001 workflow stage, status, approvals, decisions, and next required action. Use when asked for workflow status.
---

# Workflow status

Read `workflow/workflow-state.json` and `workflow/stages.mjs`. Report the current stage and status, approved stages, pending human decisions, the next stage/artifact, and any inconsistencies. Do not modify the state. If all stages are approved, state that the recorded workflow is complete and do not restart it.
