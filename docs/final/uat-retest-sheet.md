# Final UAT re-test sheet — CPMS (team TH-034)

**For:** the Lab 6 UAT Team (independent testers). **Where:** the deployed application `https://cpms-t4xsm3f7aa-as.a.run.app`. Write the value of `https://cpms-t4xsm3f7aa-as.a.run.app/api/version` here before you start: `________`.
**Accounts:** synthetic accounts `instructor1@cpms.test`, `student1@cpms.test` … `student6@cpms.test`; the password is sent to you privately by the team (it is not in this sheet or in Git).
**How to record:** for each case write the actual result, PASS / FAIL, your name and the date. If a case fails, open a GitHub Issue with the template "UAT defect" and write its number in the Actual column. Please post the filled table as a comment on the final release PR from your own GitHub account.

| ID | Role / account | Starting condition | Steps | Expected result |
|---|---|---|---|---|
| RT-01 | student5 then instructor1 | student5's team has ≥ 2 members and no active proposal (use RT-06 first if needed) | 1. student5: My team proposal → fill title and description → Save draft → Submit. 2. instructor1: CPE334 → Proposals → open it → Approve | Status `SUBMITTED` with the submit time, then `APPROVED` with the decider and time; student5 sees `APPROVED` after reload |
| RT-02 | instructor1 | a `SUBMITTED` proposal exists | 1. Reject with an empty reason. 2. Reject with only spaces. 3. Reject with "Scope too large" | 1–2 refused with a message, status stays `SUBMITTED`; 3 → `REJECTED`; a team member sees the reason |
| RT-03 | student1 (Team Alpha) | — | Open `/api/proposals/<id of a Team Beta proposal>` in the browser, or change the id in the page URL | 403 Forbidden, no title/description of the other team shown |
| RT-04 | student1 | — | Open `/api/courses/1/roster` and `/api/courses/1/dashboard` in the browser | 403 for both, no data |
| RT-05 | a student of a team with a `SUBMITTED` proposal | before the proposal deadline | Withdraw → edit the title → Submit again | `DRAFT` after withdraw; `SUBMITTED` again after submit |
| RT-06 | student5, student6 | neither has a team | 1. student5: Create team "UAT Team". 2. student6: Join with the code (lower case is fine). 3. After the proposal is approved, a member submits a URL for a milestone, then submits a second URL | team of 2/3; submission v2 is current and v1 is still listed in the history |
| RT-07 | instructor1 | a submitted version exists, due date passed | Grade with 101 → then 85 with feedback → Release | 101 refused; before release the team sees no grade; after release the team sees 85 / 100 and the feedback |
| RT-08 | student1 | Team Alpha, milestone M1 | Rate teammate Student Two 4 → try to rate Student Two again → try to rate yourself (`POST /api/milestones/<M1 id>/peer-ratings` with your own id, or check that you are not listed) | first rating saved ("Rated: 4"); second refused (already rated); self-rating not possible |
| RT-09 | instructor1 | after RT-01 … RT-08 | Open Dashboard and Audit log | dashboard shows the teams, proposal statuses, submissions and released grades above; the audit log lists the decisions, the membership changes and the grade release |

| ID | Actual result | PASS / FAIL | Tester | Date / `/api/version` |
|---|---|---|---|---|
| RT-01 | | | | |
| RT-02 | | | | |
| RT-03 | | | | |
| RT-04 | | | | |
| RT-05 | | | | |
| RT-06 | | | | |
| RT-07 | | | | |
| RT-08 | | | | |
| RT-09 | | | | |

Acceptance decision of the UAT Team (accept / accept with known limitations / do not accept), with the #36 residual-data item (proposal #3 keeps an empty reason saved by the earlier defective build): ____________________
