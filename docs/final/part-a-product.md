# Final Delivery — Part A: Final working product

| Item | Value |
|---|---|
| Team | TH-034 · 67070507202 (Film26) · 67070507216 (jaruwan18) |
| Product | Course Project Management System (CPMS), Theme 6 |
| Assessed release | tag `v3.0-final` = `fc65388` (`fc653887fdb41bb8b98a116a88328c2de144c185`), PR #90 `staging` → `main` merged 9 Dec 2026 16:29 UTC, Deploy demo run 48349638996, Cloud Run revision `cpms-00010-k7t` |
| Final verification | on `v3.0-final`: server 282 / 0 / 0, E2E 13 / 0 / 0, CI 282 passed, post-deploy check 18 / 18 PASS (Part D §D1, §D4). Application code identical to the candidate `1d19c6b` (`git diff 1d19c6b fc65388 -- server client e2e` is empty) |

Status words (same as `docs/traceability.md` v1.0): **Done** = merged into `main`, released, deployed and verified by automated tests on the final commit · **Implemented, release pending** = code and tests on a branch, tests pass, not yet on `main` · **Incomplete** = part of the agreed behaviour is missing (the row says which part).

## A1. Product completion table (every feature and approved change)

| Feature | Requirements | Sprint | Contract (final version) | Code reached `main` | Final status | Verification (Part D, Part C matrix) |
|---|---|---|---|---|---|---|
| F-01 Authentication & role-based access | FR-01 … FR-04, NFR-01 … NFR-04 | 1 | `sprint-1/F-01-auth.md` v1.2 | PR #3 → #15 (`v1.0-sprint1`) | **Done** | TEST-01-01 … 01-14 (A-U, A-API, A-E2E) |
| F-02 Project proposal workflow | FR-05 … FR-09, BR-01 … BR-05 | 1 (BR-07 check added in S2, withdraw added in Lab 7) | `sprint-1/F-02-proposal.md` v1.7 | PR #6 → #15; #36 fix #37 → #38; Lab 7 #77 → #78 → #79 (`v2.1-lab7`) | **Done** | TEST-02-01 … 02-25 |
| Approved change: withdraw a submitted proposal (Issue #74) | BR-03 (changed), FR-05, FR-06, FR-08 | Lab 7 (S3 window) | F-02 v1.7 §9, `labs/lab07/change-impact.md` | PR #77 → #78 → #79 | **Done** | TEST-02-21 … 02-25 |
| F-03 Team formation | FR-10 … FR-12, BR-06 … BR-08 | 2 | `sprint-2/F-03-teams.md` v1.3 | PR #56 → #67 → #69 (`v2.0-sprint2`) | **Done** | TEST-03-01 … 03-17 |
| F-04 Course milestones | FR-13, FR-14, BR-09 | 2 | `sprint-2/F-04-milestones.md` v1.5 | PR #48 → #67 → #69 | **Done** | TEST-04-01 … 04-14b |
| F-05 Deliverable submission | FR-14 … FR-16, BR-10, BR-11 | 2 | `sprint-2/F-05-submissions.md` v1.3 | PR #57 → #67 → #69 | **Done** | TEST-05-01 … 05-15 |
| F-06 Grading & feedback | FR-17, FR-18, BR-12 | 2 | `sprint-2/F-06-grading.md` v1.4 | PR #47 → #67 → #69 | **Done** | TEST-06-01 … 06-13 |
| F-07 Peer evaluation | FR-19, FR-20, BR-13 | 3 | `sprint-3/F-07-peer-eval.md` v1.1 | PR #84 → #89 → #90 (`v3.0-final`) | **Done** | TEST-07-01 … 07-10 |
| F-08 Course dashboard | FR-21, NFR-10 | 3 | `sprint-3/F-08-dashboard.md` v1.2 | PR #85 → #89 → #90 (`v3.0-final`) | **Done**; NFR-10: PASS local only, reference deployment SKIPPED (Part C §0.3) | TEST-08-01 … 08-07 |
| F-09 Audit log | FR-22 | 3 | `sprint-3/F-09-audit.md` v1.2 | PR #52, #62 → #70 → #71 (`d2-candidate`) | **Done** | TEST-09-01 … 09-12 |

Coverage: FR-01 … FR-22 (22), BR-01 … BR-13 (13) and NFR-01 … NFR-11 (11) each have one row in the final matrix (Part C, `docs/traceability.md` v1.0). No requirement was removed. Planned hardening that was **not** done (login rate limit, expired-session cleanup, DB-level guard for BR-01) is listed as technical debt or limitation in Part D §5, not as completed work.

## A2. Major journeys across the three sprints

| Journey | Sprints / features | Transitions, calculations and effects on related records | Demonstration |
|---|---|---|---|
| J1 Form a team and get a proposal approved | S2 F-03 → S1 F-02 → S3 F-09 | Team created with an 8-character join code; second member joins (size 2/3, BR-07 warning disappears); proposal `DRAFT → SUBMITTED → APPROVED`; membership is then locked (BR-08); the decision is written to the audit log in the same transaction | A3 figures F03-1, F03-2, F02-2, F02-6, F09-1 |
| J2 Deliver a milestone and get graded | S2 F-04 → F-05 → F-06 | Milestone weights must total ≤ 100 % (BR-09); team submits v1, resubmits v2, history kept; a submission after the due date is `LATE` (BR-11); the instructor grades 0..maxScore and releases; the team sees only released grades (BR-12); the release is audited | F04-1, F04-2, F05-1, F06-1, F06-2 |
| J3 Course overview and peer evaluation | S3 F-07, F-08 | Student rates each teammate once per milestone (BR-13); instructor sees per-student averages; dashboard shows per team × milestone the current version status, the grade state and the released weighted score (85/100 × 20 % = 17.00) | F07-1, F07-2, F08-1 |
| J4 Change after release (Lab 7) | S1 F-02 changed in S3 window | `SUBMITTED → DRAFT` by a team member before the deadline; the instructor's stale approve is refused with a message and the list refreshes | L7-1 … L7-4 |

## A3. Selected program demonstrations

Each figure in this section is a screenshot written by the Playwright E2E test named in its caption. The test asserts the expected values before it takes the screenshot, so a figure exists only if the assertions passed. Role, starting condition, steps, expected and actual results, and the tested version are in each caption. The final run of the same E2E tests on the assessed commit is in Part D §1 (13 / 13 passed).

The demonstrations required by the brief are:

| Requirement of the brief | Where |
|---|---|
| Retrieval of saved data (persistence) | F05-1 (v1 kept in the history after v2, read back from the API), F03-2 (both members listed after reload), F06-2 (released grade read by the student); deployment restart/redeploy check in Part D §4 |
| A meaningful rule rejection | F04-2 (BR-09: total weight would be 101 %, nothing added); F02-3/F02-4 (BR-04 reject reason required); TEST-07-05 `SELF_RATING` / `NOT_A_TEAMMATE` (API, Part D §2) |
| Backend/API evidence for a forbidden role or ownership | F02-7 (other team's proposal → 403 from the API); test excerpt "access restriction" in Part D §2 (asserts 401/403 and that no data is returned); post-deployment check of every feature without a session → 401 (Part D §4) |

The figures follow in the PDF. The PDF is built by `docs/final/pdf-builder/build-final.mjs`, which reads every file with `git show <tag>:<path>`, so figures and documents come from the submitted commit (it needs `marked` installed, see debt TD-10).

## A4. Error handling and recovery

| Case | Behaviour | Evidence |
|---|---|---|
| Invalid input | 400 with the field named; the form shows the message next to the field; nothing is stored | AC-02-03, AC-05-02, AC-06-02, AC-07-02 → TEST-02-09, TEST-05-06, TEST-06-05, TEST-07-04 |
| Rule violation | 409 with a stable code (`DEADLINE_PASSED`, `WEIGHT_EXCEEDED`, `ALREADY_RATED`, …) and no partial write | NFR-06 row of the matrix; DB state asserted after each negative API test |
| Unexpected error | 500 with the standard error shape, no stack trace or SQL; the transaction is rolled back | TEST-09-06 (forced failure of the audit insert rolls back the decision) |
| Stale screen | A decision on a proposal that changed meanwhile → 409, message and refreshed list | TEST-02-25, L7-4 |
| Session expired / logged out | 401; the UI returns to the sign-in page | TEST-01-09, TEST-01-10, TEST-01-13 |
