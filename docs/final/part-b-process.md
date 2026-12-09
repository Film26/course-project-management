# Final Delivery — Part B: Engineering process and team evidence

All IDs, dates (UTC unless marked) and reviewers below come from GitHub (`gh pr list --state all`, `gh issue list`) and `git log` on 9 Dec 2026.

## B1. Engineering chain used in every sprint

`requirements (SRS) → feature contract with AC/STS (committed before code) → Issue → bounded feature/fix branch → RED tests → GREEN code → PR into the sprint branch, reviewed by the other student → release PR into staging → release PR into main → automatic deploy (GitHub Actions → Cloud Run) → post-deploy check → tag`

Branches: `feature/F-0x-*`, `fix/<issue>-*`, `docs/*`, sprint branches `sprint-1` … `sprint-3`, `staging`, `main`. CI (`ci-docker.yml`: install, migrate + seed a fresh database, unit + API/DB tests, UI build, Docker build, container smoke test) runs on every PR. `deploy.yml` deploys every merge into `main`.

## B2. Release / history table

| Release | Date | Content | Release PRs (reviewer) | `main` commit / tag | Cloud Run revision |
|---|---|---|---|---|---|
| Sprint 1 | 12 Nov 2026 | F-01, F-02 | #15 sprint-1 → main (jaruwan18) | `18a3cd9` / `v1.0-sprint1` | (before the pipeline; first deploy `cpms-00002-s67` in Lab 5) |
| Lab 5 pipeline | 16 Nov | Docker, CI, Cloud Run deploy | #26 (jaruwan18), #30 (Nontok9164, jaruwan18) | — | `cpms-00002-s67`, `cpms-00003-h49` |
| Lab 6 exercise | 20 Nov | controlled defect build for UAT | #34 → #35 (jaruwan18) | `8e89112` | — |
| Fix #36 (UAT defect) | 23 Nov | reject reason required | #37 (jaruwan18) → #38 (Nontok9164) | `463411f` | `cpms-00005-zns` |
| Sprint 2 | 26 Nov 00:19 | F-03 … F-06 + PR #59 review fixes | #67 → staging, #69 → main (Nontok9164) | `4bd0f8f` / `v2.0-sprint2` | `cpms-00006-zs5` |
| Deliverable 2 candidate | 26 Nov 07:01 | + F-09 audit log, Sprint 3 contracts | #70, #71 (Nontok9164) | `ae801be` / `d2-candidate` | `cpms-00007-zhs` |
| Lab 7 change | 27 Nov 18:10 | withdraw a submitted proposal (Issue #74) | #78 → staging, #79 → main (jaruwan18) | `f0142cd` / `v2.1-lab7` | `cpms-00008-vtz` |
| Lab 7 docs | 28 Nov 12:10 | documents only | #81 (Nontok9164) | `f0599f6` | `cpms-00009-2ft` |
| **Final** | 9 Dec 16:29 | + F-07 peer evaluation, F-08 dashboard, final documents | #84, #85, #88 → `sprint-3`; #89 → `staging` (replaces #87, closed); #90 → `main` (reviews by jaruwan18 from the account Nontok9164, B6) | `fc65388` / `v3.0-final` | `cpms-00010-k7t` (Deploy demo run 48349638996) |

## B3. Selected Issue/PR chain 1 — Sprint 2: F-04 Course milestones (BR-09)

| Step | Record |
|---|---|
| Requirement | FR-13, FR-14, BR-09 (weights ≤ 100 %) in `docs/srs.md`; F-04 in `docs/features.md` |
| Issue | #41 "F-04 Course Milestones" (closed) |
| Contract before code | `06076da` 24 Nov 16:50 (+07) "docs(F-04): contract v1.0 before implementation" |
| Branch | `feature/F-04-milestones` (author Film26) |
| RED | `d78ed25` 24 Nov 23:49 (+07): TEST-04-01 … 04-11 committed before implementation (evidence `sprint-2/evidence/F-04-tdd-red.txt`) |
| GREEN | `278de51` 25 Nov 12:41 (+07) (`F-04-tdd-green.txt`) |
| Substantive review | PR #48, reviewer **jaruwan18** (approved). Review findings were fixed with a second RED → GREEN cycle: `910ec18` "fix(F-04): GREEN — PR #48 review fixes, contract v1.2" (`F-04-review-red-green.txt`) |
| Merge into sprint branch | PR #48 → `sprint-2`, 25 Nov 14:28 UTC (`135d4a3`) |
| Staging integration | PR #67 `release/sprint-2` → `staging` (Nontok9164), 25 Nov 23:57 UTC |
| Release | PR #69 `staging` → `main`, 26 Nov 00:19 UTC → `4bd0f8f`, tag `v2.0-sprint2`, revision `cpms-00006-zs5`, post-deploy check PASS |

## B4. Selected Issue/PR chain 2 — Sprint 3 window: Lab 7 change "withdraw a submitted proposal" (BR-03)

| Step | Record |
|---|---|
| Change request | Issue #74 (closed); approved change recorded in the Issue |
| Impact + contract before code | `eb81ffe` F-02 contract v1.6 + `labs/lab07/change-impact.md`; review fixes `3182796` (v1.7) |
| Branch | `lab7/withdraw-proposal` (author Film26) |
| RED | `3a6d3e1`: TEST-02-01 revised, TEST-02-21 … 02-25 fail on the old code (7 unit/API + 2 E2E) |
| GREEN | `603b894`: 242 / 242, E2E 11 / 11 |
| Substantive review | PR #77: jaruwan18 **requested changes** on the contract (26 Nov 17:15 UTC, three items, fixed in `3182796`); Nontok9164 approved. Code review in PR #78 by jaruwan18 (approved 26 Nov 18:15 UTC) |
| Staging integration | PR #78 `sprint-3` → `staging`, merged 27 Nov 06:15 UTC (`d804f3a`) |
| Release | PR #79 `staging` → `main` (jaruwan18 approved), merged 27 Nov 18:10 UTC → `f0142cd`, tag `v2.1-lab7`, revision `cpms-00008-vtz`, post-deploy check 14 / 14 PASS |

## B5. TDD evidence for rule, defect and change work

| Work | RED commit | GREEN commit | Evidence file |
|---|---|---|---|
| F-01, F-02 (S1) | see files | see files | `sprint-1/evidence/F-0{1,2}-tdd-{red,green}.txt` |
| F-03 … F-06 (S2) | `F-0x-tdd-red.txt` | `10ce17a`, `278de51`, `fef1a22`, `34ad6c6` | `sprint-2/evidence/` |
| Defect #36 | `545a7b8` (CI failed as expected) | `c9c7282` | `docs/uat/findings-and-acceptance.md` §3 |
| PR #59 review fixes | see file | see file | `sprint-2/evidence/PR59-review-red-green.txt` |
| Lab 7 change | `3a6d3e1` | `603b894` | `labs/lab07/evidence/RED-withdraw.txt`, `GREEN-withdraw.txt` |
| F-09 audit | see files | see files | `sprint-3/evidence/F-09-tdd-*.txt`, `F-09-a2-a3-tdd.txt` |
| F-07 peer evaluation | `c44305b` | `06dc757` | `sprint-3/evidence/F-07-tdd-{red,green}.txt` |
| F-08 dashboard | `4d7b8e7` | `1d19c6b` | `sprint-3/evidence/F-08-tdd-{red,green}.txt` |

## B6. Process deviations (disclosed)

| Deviation | Records | Effect / follow-up |
|---|---|---|
| PRs merged into a sprint branch without a review | #56 (F-03), #57 (F-05), #61, #62 (F-09 A2/A3), #63, #83; #5 (replaced by the reviewed release PR #15) | The Sprint 2 code (F-03, F-05, F-06) was reviewed afterwards by jaruwan18 in the release PR #59 (review *commented*, findings R-04 … R-07). #59 was **closed, not merged**; Sprint 2 was released through #67 → #69 instead. The fixes for R-04 … R-07 (PR #64) were approved by Nontok9164, not by jaruwan18. F-09 A2/A3 (#62) had no review by a team member. A ruleset requiring 1 approval on `sprint-*` is listed as debt (Part D §5) |
| Approval given before the code was pushed | #47: jaruwan18 approved on 25 Nov 08:46 UTC at `a2beb6c` (F-06 contract v1.1 only); the F-03 (`10ce17a`), F-05 (`fef1a22`) and F-06 (`34ad6c6`) code was pushed to the same PR afterwards and merged at 16:48 UTC without a new review | The approval of #47 covers the contract only; the code was first reviewed in #59 (above) |
| Release PRs approved by someone outside team TH-034 | Nontok9164 (67070507207, a classmate who is **not** a member of team TH-034) approved #38, #64, #67, #69, #70, #71, #81 and also reviewed #30 and #77 | These approvals are an outside review, not the teammate review required by the team DoD. Releases `v2.0-sprint2` (#67, #69) and `d2-candidate` (#70, #71) therefore had **no release review by the teammate**; `v1.0-sprint1` (#15) and `v2.1-lab7` (#78, #79) did. For the final release, jaruwan18 approves both release PRs (runbook step 4) |
| Contract PRs merged while the latest review was *changes requested* | #50 (F-08 contract), #53 (D2 docs), #77 (Lab 7) | The requested changes were made in follow-up commits (F-08 v1.1 `3366d0a`; #77 fixes `3182796`) |
| Release PR closed and the branch deleted during the final release | #87 closed 9 Dec; `sprint-3` was deleted on GitHub and restored at the merge of #88 (`5144fe3`) | No commit lost; the release went through #89 (`sprint-3` → `staging`) and #90 (`staging` → `main`) |
| Docs-only merge `sprint-3` → `main` without `staging` | #81 | Application code unchanged (`f0142cd` = `f0599f6` code) |
| F-07 and F-08 PRs opened 28 Nov, reviewed 9 Dec | #84 approved 16:10 UTC, #85 approved 16:11 UTC, both merged 16:13 UTC | Final release waited for the review (Part D §6) |
| Final reviews written by jaruwan18 from the account **Nontok9164** | #84, #85, #87, #88, #89, #90 | jaruwan18 (67070507216) wrote these reviews using the account Nontok9164 with the permission of its owner (67070507207). GitHub therefore shows Nontok9164 as the reviewer; the reviewer in fact is the teammate |
| Stacked docs PR merged into the wrong base and without re-review | #86 (base still `feature/F-08-dashboard`, merged 9 Dec 16:14 UTC after #85; latest review *changes requested*, fixes `36934a3` not re-reviewed) | The documents did not reach `sprint-3`; they were brought in by #88, which carries the review of the fixes |

## B7. Contributions

| Area | 67070507202 น.ส.ทรรศน์วรรณ นามกา (Film26) | 67070507216 น.ส.จารุวรรณ อินคา (jaruwan18) |
|---|---|---|
| Requirements and design | SRS, System SDS, feature inventory, plan (author) | reviewed SRS/SDS (#4), features/plan (#8); traceability v0.1 – v0.4 (author, #9, #13) |
| Sprint 1 | F-01 authentication (PR #3) | F-02 proposal workflow (PR #6); clean-clone setup fix and NFR-07 run (PR #10) |
| Lab 5 deployment | deploy scripts, GCP setup, deployment document | Dockerfile (#17), CI on PRs (#19), deploy pipeline (#28) |
| Lab 6 UAT | defect #36 fix (#37), UAT package | review of #37, #34, #35 |
| Sprint 2 / D2 | F-03, F-04, F-05, F-06 (plan v0.4 reallocation) | reviewer of #47 (contract only), #48, #50 (changes requested), #52, #53 (changes requested), #54, #58, #59 (code review of F-03/F-05/F-06, findings R-04 … R-07), #60 (changes requested) |
| Sprint 3 / Lab 7 | F-09, Lab 7 change, F-07, F-08, final documents | reviewer of #75, #77, #78, #79; Lab 7 manual test; reviewer of #84, #85, #87, #88, #89, #90 (from the account Nontok9164, see B6) and of #86 (changes requested); ⟦TO FILL: final UAT coordination, demo video⟧ |
| Demo video (Part E) | presenter P1: introduction, J1 team + proposal, rule rejections, closing | presenter P2: J2 milestone + grading, persisted result, access/failure case, J3 peer rating + dashboard + audit |

Plan v0.3 and v0.4 (`docs/sprints/plan.md`) record why F-03, F-05, F-07 and F-09 moved to 67070507202 and that 67070507216 became the reviewer of all Sprint 2 and Sprint 3 feature PRs; both changes were approved by 67070507216 in the PR reviews.

## B8. AI-use declaration

Both students used Claude Code (Anthropic). 67070507202: contracts, tests, code, scripts, documents and this PDF (including this Final report and the updated traceability), and running tests and Git/GitHub commands. 67070507216: F-02 code and tests, setup fix, Docker/CI/deploy files, traceability, and drafts of review comments; every review was read, checked against the code and posted by 67070507216, who is responsible for its content. UAT results were written by the UAT Team only. Every result shown in this PDF comes from the repository, CI, GitHub and the deployed application, not from AI output.
