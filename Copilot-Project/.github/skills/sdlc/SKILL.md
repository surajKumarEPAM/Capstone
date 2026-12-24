---
name: sdlc
description: Run or continue the Root & Bloom BLOOM-001 stage-based SDLC workflow with specialist agents and human approval gates. Use when asked to run the SDLC or continue a workflow stage.
---

# SDLC coordinator

1. Read `workflow/workflow-state.json`, `workflow/stages.mjs`, `AGENTS.md`, and the applicable approved inputs. This repository's recorded run is complete. Do not reset it; request a distinct ticket/state record if a new full run is desired.
2. For a valid in-progress run, execute only `currentStage`. Delegate artifact work to the matching `.github/agents/<stage>.agent.md` specialist using the agent task facility. For intake and requirements, gather user answers before finalizing.
3. Check prerequisites and allowed artifact paths before writing. Specialists must not advance state or claim human approval.
4. Summarize the result, checks actually run, decisions needed, and proposed next stage. Stop and wait for the user to type `approve`.
5. Only after approval, update workflow state and the append-only decision history. Never commit, push, or create a PR without separate explicit approval.
