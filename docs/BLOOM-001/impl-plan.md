# Implementation Plan — BLOOM-001


## Source
- Jira Story: EPMCDMETST0-84072 – Transfer money between a logged-in user’s own accounts with validation and transaction recording
  - URL: https://jiraeu.epam.com/browse/EPMCDMETST-84072


## Acceptance Criteria (as provided)
- **AC1**: Given a user is logged in When the user initiates a transfer specifying a source account and a destination account Then the system validates that both the source and destination accounts belong to the logged-in user
- **AC2**: Given a user is logged in When the user enters a transfer amount that is 0 or less Then the system rejects the transfer because the amount is not greater than 0
- **AC3**: Given a user is logged in When the user enters a transfer amount with more than two decimal places Then the system rejects the transfer because the amount exceeds the allowed precision (max two decimals)
- **AC4**: Given a user is logged in And the source account balance is insufficient for the requested transfer amount When the user attempts to submit the transfer Then the system displays "Insufficient funds"
- **AC5**: Given a transfer is performed When the transfer completes Then the system records a transaction that includes a timestamp and a reference ID



## Assumptions & Notes
- None provided.



## Scope
### In Scope
- Transfer money between a logged-in user’s own accounts.
- Validate ownership of source and destination accounts.
- Validate transfer amount *> 0* and *max two decimals*.
- Handle insufficient balance by displaying "Insufficient funds".
- Record transaction with timestamp and reference ID.

### Out of Scope
- None stated.


## Task Breakdown (Prioritized)
> Each task is independently verifiable and maps to acceptance criteria. Where the story does not specify code locations, paths are marked as "Not specified in story."



#### T1 – Integrate account ownership validation into the transfer flow
**Goal:** Ensure the transfer flow validates that both source and destination accounts belong to the logged-in user.

**Implementation Details:**	- Locate the existing transfer intrypoint (e.g., request handler/service/controller) used when a logged-in user initiates a transfer.
- Add checks to validate the source account belongs to the logged-in user.
- Add checks to validate the destination account belongs to the logged-in user.
- Ensure the transfer is rejected if either ownership validation fails (error message not specified in AC; only behavior is required).

**Dependencies:** None

**Affected Paths/Files:** Not specified in story.

**Acceptance Criteria Covered:** AC1

**Required Tests:**	- Unit/integration test: transfer is rejected when source account is not owned by the logged-in user.	- Unit/integration test: transfer is rejected when destination account is not owned by the logged-in user.
- Unit/integration test: transfer path continues when both accounts are owned by the logged-in user ("permitted to proceed" behavior).



#### T2 – Add amount validation (>0 and max two decimals) in the transfer flow
**Goal:** Reject transfers with invalid amounts that are 0 or less, or have more than two decimal places.

**Implementation Details:**
- Add a check that amount is strictly greater than 0.
- Add a check that amount is limited to *at most two* decimal places.	- Ensure the transfer is rejected if either check fails (error message not specified in AC).


**Dependencies:** T1 (amount validation is part of the transfer flow identified in T1)

**Affected Paths/Files:** Not specified in story.

**Acceptance Criteria Covered:** AC2, AC3

**Required Tests:**	- Unit/integration test: transfer is rejected when amount = 0.	- Unit/integration test: transfer is rejected when amount < 0.	- Unit/integration test: transfer is rejected when amount has > 2 decimal places.




#### T3 – Handle insufficient balance with specified user message
**Goal:** When the source account balance is insufficient, the system must display the exact message "Insufficient funds".

**Implementation Details:**	- In the transfer flow, add a check for insufficient source account balance relative to the requested transfer amount.
- When insufficient, reject the transfer and return/display the exact message: *"Insufficient funds"*.


**Dependencies:** T1, T2 (balance check occurs during the transfer flow after basic validation steps)

**Affected Paths/Files:** Not specified in story.

**Acceptance Criteria Covered:** AC4

*Required Tests:
- Unit/integration test: when balance < amount, transfer is rejected and the message is "Insufficient funds".



#### T4 — Record transaction with timestamp and reference ID on successful transfer
*Goal*: Create a transaction record for a completed transfer that includes a timestamp and a reference ID.

**Implementation Details:**	- On successful transfer completion, invoke the relevant persistence/recording logic to create a transaction record.	- Include a timestamp and a reference ID in the record.
- Ensure the record is created only when the transfer completes (as framed in AC; final success criteria otherwise not specified).

**Dependencies:** T1, T2, T3 (only record after validations and funds check succeed)

**Affected Paths/Files:** Not specified in story.

**Acceptance Criteria Covered:** AC5

**Required Tests:**
- Integration test: after a successful transfer, a transaction record exists and contains a timestamp and a reference ID.


## Acceptance Criteria Coverage Matrix

| Acceptance Criterion | Covered By Tasks |
|---|---|
| AC1 | T1 |
|| AC2 | T2 |
| AC3 | T2 |
|| AC2 | T3 |
| AC5 | T4 |


## Risks / Open Questions (Must Resolve Before Dev)
- Q1: Where in the codebase is the exact transfer intrypoint (controller/service/handler) that should be updated? *Not specified in story.* 
- Q2: What error message should be returned for ownership validation failures and amount invalidations (story only specifies "tnsufficient funds")? *Not specified in story.*
- Q3: Where and how is a "transaction" stored/recorded in this project (database table, event, log, etc.)? *Not specified in story.*



## Approval Gate
- User approved this implementation plan (required before next phase).
