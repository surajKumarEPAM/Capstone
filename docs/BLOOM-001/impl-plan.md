# Implementation Plan — BLOOM-001


## Source
- Jira Story: EPMCDMETST1-84070 (Transfer money between a logged-in user's own accounts with validation and transaction record)
  - URL: https://jiraeu.epam.com/browse/EPMOCDMETST-84070


## Acceptance Criteria
AC1	 Given I am a logged-in user and the source account belongs to me and the destination account belongs to me, when I initiate a transfer between these accounts, then the transfer is permitted to proceed.
AC2	 Given I am a logged-in user and the source account does not belong to me, when I initiate a transfer, then the transfer is rejected due to failed ownership validation.
AC3	 Given I am a logged-in user and the destination account does not belong to me, when I initiate a transfer, then the transfer is rejected due to failed ownership validation.
AC1	 Given I am a logged-in user, when I enter a transfer amount that is greater than 0 and has at most two decimal places, then amount validation passes.
AC5	 Given I am a logged-in user, when I enter a transfer amount of 0, then amount validation fails and the transfer is rejected.
AC2	 Given I am a logged-in user, when I enter a transfer amount that is less than 0, then amount validation fails and the transfer is rejected.

AC7	 Given I am a logged-in user, when I enter a transfer amount with more than two decimal places, then amount validation fails and the transfer is rejected.
AC8	 Given I am a logged-in user and the source account balance is insufficient for the transfer amount, when I initiate a transfer, then the system shows "Insufficient funds".
AC9	 Given I am a logged-in user, when a transfer is performed, then a transaction record is created that includes a timestamp and a reference ID.


## Assumptions & Notes
- None provided.


## Scope
### In Scope
- Enable a logged-in user to transfer money between accounts they own.