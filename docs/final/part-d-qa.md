# Final Delivery — Part D: Final QA and Product Definition of Done

Every value in this part comes from a check that ran on the stated commit. Checks that were not run are marked **SKIPPED** or **not performed**, with the reason.

## D1. Final build and regression results

| Run | Commit | Command | Passed | Failed | Skipped | Evidence |
|---|---|---|---|---|---|---|
| Server unit + API/DB (local) | `1d19c6b` (candidate) | `npm test` (= `vitest run` in `server/`, database `cpms_test`) | **282** | 0 | 0 | `docs/final/evidence/server-tests-candidate-1d19c6b.txt` (21 files, 9 Dec 2026) |
| E2E UI journeys (local) | `1d19c6b` | `npx playwright test` (database `cpms_e2e`, API :3100, UI :5174) | **13** | 0 | 0 | `docs/final/evidence/e2e-candidate-1d19c6b.txt` |
| CI on PR #84 / #85 (`test-and-docker`) | `06dc757` / `1d19c6b` | `ci-docker.yml`: migrate + seed fresh DB, `npm test`, UI build, Docker build, container smoke test | success | — | — | GitHub checks of PR #84, #85 |
| CI + deploy of the final release | `fc65388` (`v3.0-final`) | `deploy.yml` (test → build → migrate job → Cloud Run → smoke test) | **282** (21 files) | 0 | 0 | Deploy demo run 48349638996: `test-and-docker` success, `deploy` success, container and public smoke tests passed |
| Server tests on the final commit (local) | `fc65388` (`v3.0-final`) | `npm test` | **282** | 0 | 0 | `docs/final/evidence/server-tests-final-v3.0-final.txt` |
| E2E on the final commit (local) | `fc65388` (`v3.0-final`) | `npx playwright test` | **13** | 0 | 0 | `docs/final/evidence/e2e-final-v3.0-final.txt`; per test ID: `test-id-results-v3.0-final.md` (133 contract IDs PASS, 0 FAIL) |

No test is disabled. `git grep -nE "\.(skip|only|fixme)\(" -- server/tests e2e` finds one conditional skip only: `e2e/proposal.spec.js:111` skips its test if the TEST-02-20 journey did not run first; it did run, so the skip count is 0. The log of TEST-09-06 contains a Prisma error on purpose: the test makes the audit insert fail and asserts that the proposal decision is rolled back and the client gets a 500 without SQL or stack trace.

Test counts by area (candidate): unit tests for every rules module (auth 6, proposal 29, team 24, milestone 33, submission 18, grade 15, audit 16, peer 16, dashboard 9), API/DB integration tests for every feature, deployment-config tests, and 13 E2E journeys across both roles.

## D2. Selected automated test excerpts

The PDF embeds the code of two tests from the final commit (with their setup and assertions) and their result in the run above:

1. **Domain / cross-feature rule:** TEST-06-09 in `server/tests/grade.api.test.js` — after a grade is released the team cannot submit again, and the milestone's `maxScore` cannot be lowered below a score already given (AC-06-06; F-04 → F-05 → F-06).
2. **Access restriction:** TEST-07-09 in `server/tests/peer.api.test.js` — instructors cannot rate, students cannot read the summary, an instructor of another course and a student outside the course get 403 and no data; no session → 401 (AC-07-08, NFR-02, NFR-03).

## D3. Independent acceptance (UAT) and re-test

Independent testers: the Lab 6 UAT Team (Jiraphat Jarernpipattada & Thanaporn Bun, E-Commerce Product Team / TokTickIt), who are not members of this team. A developer self-check is not counted here.

### D3.1 Earlier independent results carried forward

| UAT case | Tester / round | Version | Result | Re-test needed for the final release? |
|---|---|---|---|---|
| UAT-01 … UAT-07 (Sprint 1, `docs/uat/sprint-1-uat-cases.md`) | UAT Team, rounds 1–2 (Lab 6) | `c83a17a`, `8e89112` | UAT-06c failed → defect #36 | Yes: F-02 changed (#36 fix, BR-07 at submit/approval, Lab 7 withdraw) |
| #36 re-test | posted by Nontok9164 on 23 Nov (not the UAT Team's account) | `463411f` | PASS (reported) | Yes: confirmation from the UAT Team's own account is still pending |

### D3.2 Final re-test — not performed

The team decided on 9 Dec 2026 not to run a final independent UAT re-test of `v3.0-final`. A re-test sheet with nine cases (RT-01 … RT-09) was prepared (`docs/final/uat-retest-sheet.md`) but was not sent to the UAT Team, so **no independent acceptance exists for the Sprint 2 and Sprint 3 features (F-03 … F-09) or for the Lab 7 change**, and the UAT Team's own confirmation of the #36 fix is still missing.

What exists instead (developer and teammate checks, **not** independent acceptance):
- automated regression on the final commit: 282 server and 13 E2E tests, including every journey of RT-01 … RT-09 (Part D §D1);
- the Lab 7 manual test by jaruwan18 on the deployed release (28 Nov, MT-1 … MT-6, `docs/labs/lab07/evidence/manual/manual-test-results.md`);
- the demonstration video on the deployed final release (Part E).

## D4. Deployment, post-deployment checks and durable data

| Item | Value |
|---|---|
| Pipeline | merge into `main` → `deploy.yml`: reuse CI → image tagged with the full commit SHA in Artifact Registry → Cloud Run job `cpms-migrate` (`prisma migrate deploy` + idempotent seed) → Cloud Run service `cpms` by digest → smoke test of the public URL |
| Platform | Cloud Run (asia-southeast1), Cloud SQL for PostgreSQL 16 `cpms-pg`, Secret Manager (`cpms-database-url`, `cpms-seed-password`), GitHub → GCP through Workload Identity Federation (no key file) |
| Migrations in the final release | new: `20261128120000_f07_peer_ratings` (additive table `PeerRating`); F-08 adds no migration |
| Post-deploy check before the final release | `docs/final/evidence/post-deploy-before-final-f0599f6.txt`: version + ready + 13 / 16 protected routes PASS (401 without session); 3 routes of F-07/F-08 → 404 because they are not deployed yet — expected |
| Post-deploy check of the final release | `docs/final/evidence/post-deploy-final-v3.0-final.txt` (9 Dec 16:33 UTC): version `fc65388`, ready (db connected) and 16 / 16 protected routes of F-01 … F-09 → 401: **18 / 18 PASS** |
| Durable data after restart / redeploy | Lab 5 check (Issue #25): a saved proposal was still present after a restart (`cpms-00002-s67`) and a redeploy (`cpms-00003-h49`). Final release: not re-checked with a before/after screenshot (SKIPPED). The final deploy changed only the Cloud Run revision (`cpms-00009-2ft` → `cpms-00010-k7t`); the data stays in Cloud SQL `cpms-pg`, the only migration is additive (new table `PeerRating`), and `/api/ready` on the new revision reports `db: connected` (D4 post-deploy check). The video (Part E) shows data saved earlier being read back on `cpms-00010-k7t` |
| Rollback | Actions → Deploy demo → Run workflow with `image_tag` = full SHA of an earlier release (tested in Lab 5 Ep.8) |

## D5. Defects, limitations and technical debt

### D5.1 Defect register (final)

| ID | Severity | Affected behaviour | Found by / when | Fix → re-test version | Status |
|---|---|---|---|---|---|
| #36 | Major | Reject with a blank reason was accepted (AC-02-09, BR-04) | UAT Team, Lab 6 round 2 (20 Nov) | `c9c7282` → `463411f` / `cpms-00005-zns`; regression TEST-02-15b | Fixed and deployed; regression test passes on `v3.0-final`; **not re-tested by the UAT Team** (D3.2) |
| R-04 … R-07 | Major / minor | Sprint 2 review findings: BR-07 at approval, join vs team deletion, grade vs `maxScore` | jaruwan18, PR #59 review | PR #64 (RED → GREEN `PR59-review-red-green.txt`) → `v2.0-sprint2` | Fixed and released |
| — | — | Open defects in the final release `v3.0-final` | — | — | **None known** (0 failing tests; no final independent re-test, D3.2) |

**Blockers:** none (released and deployed 9 Dec). Not done: final independent UAT re-test (D3.2).

### D5.2 Known limitations

| Limitation | Impact | Next action |
|---|---|---|
| #36 residual data: proposal #3 on the deployed database keeps the empty reason saved by the defective build `8e89112` | Display only; new decisions cannot store an empty reason | UAT Team to accept, or correct the row with a one-off script |
| E2E tests run locally, not in CI | A UI regression is caught only when a developer runs Playwright | see debt TD-01 |
| NFR-10: PASS local only; reference run on the separate `cpms-perf` service SKIPPED (not run) | Performance on Cloud Run with 50 teams not shown if not done | `server/scripts/seed-perf.js` + `perf-lists.js` from Cloud Shell (runbook step 7) |
| NFR-07: **FAIL** on the latest person run (9 Nov, 21 min 36 s > 15 min); the 9 Dec scripted run (64 s, PostgreSQL and npm cache already present) measures the commands only and does not replace a person run | The README fix for PostgreSQL (G-06) is in place but its effect on a person is not measured (no person rerun was done) | teammate repeats the clean-clone run with a stopwatch (runbook step 8) |
| Withdraw leaves no audit entry (Lab 7 contract §9) | An instructor cannot see that a team submitted then withdrew | propose an FR-22 extension |
| The final-documents PR #86 has base `feature/F-08-dashboard`, so CI (which runs on PRs into `sprint-*`) has not run on it | None for the code (docs only), but CI must pass before merge | change the base to `sprint-3` after #85 is merged and wait for CI |

### D5.3 Technical debt (design or implementation compromises — not unfinished features)

| ID | Debt | Impact | Priority | Next action |
|---|---|---|---|---|
| TD-01 | No Playwright job in CI | UI regressions can merge | High | CI job with a Postgres service and `cpms_e2e` |
| TD-02 | No branch ruleset on `sprint-*` (6 PRs merged without review, B6) | Defects reach release PRs late | High | ruleset: 1 approval + required check |
| TD-03 | BR-01 enforced by a row lock in a transaction, not by a DB constraint (G-01) | A future code path could bypass it | Medium | raw-SQL partial unique index in a migration |
| TD-04 | Expired sessions are never deleted | `Session` table grows; no functional effect (expiry is checked) | Low | scheduled cleanup job or delete on login |
| TD-05 | No login rate limiting | Password guessing is not slowed down | Medium | per-IP/per-account limiter on `/api/auth/login` |
| TD-06 | Deadline check duplicated in `submitProposal` and `withdrawProposal` | BR-02 change must be made twice | Low | extract `assertBeforeDeadline` |
| TD-07 | Withdraw button visibility uses the browser clock | Button may show/hide wrongly near the deadline (API still decides) | Low | use server time from `GET my-team` |
| TD-08 | The coverage tool `@vitest/coverage-v8` is not in `devDependencies` (installed with `--no-save` for the NFR-11 measurement) | NFR-11 cannot be repeated after `npm ci` | Low | add the dependency and a `test:coverage` script, run it in CI |
| TD-09 | `npm audit --omit=dev` (9 Dec, `1d19c6b`): 4 high (`effect`, `deepmerge-ts` through `@prisma/config`); with dev dependencies 8 (1 moderate, 4 high, 3 critical) | Known vulnerable transitive packages ship in the image | Medium | upgrade Prisma, rerun the full test suite |
| TD-10 | The Final PDF builder (`build-final.mjs`) needs the `marked` package, which is not a project dependency; a copy of the builder and its config is kept in `docs/final/pdf-builder/` | Rebuilding the PDF needs one extra install step | Low | add `marked` as a dev dependency or move the builder into `scripts/` |

## D6. Product Definition of Done review

| DoD item (`docs/sprints/plan.md` §6 + brief) | Evidence | Met? |
|---|---|---|
| Every required feature implemented with its domain behaviour | Part A §A1: F-01 … F-09 and the Lab 7 change | **Yes** (`v3.0-final`) |
| Contract (design, AC, STS) committed before implementation | contract commits precede RED commits in every chain (Part B §B3–B5) | Yes |
| Tests run, RED → GREEN kept for rule work | Part B §B5 | Yes |
| PR into the sprint branch reviewed by the other student | most PRs; exceptions disclosed in Part B §B6 (no review, approval before the code was pushed); #84/#85 approved 9 Dec (jaruwan18 from the account Nontok9164, B6); #86 merged without re-review (fixed by #88) | **Partly** (disclosed) |
| All tests pass on the final commit; required tests enabled | D1 | **Yes** (282 + 13 on `fc65388`, 0 skipped) |
| Independent acceptance and re-test | D3 | **Not met for the final release**: Sprint 1 accepted by the UAT Team in Lab 6; no independent re-test of `v3.0-final` (D3.2) |
| Release PRs into `staging` and `main` reviewed **by the teammate**, tagged, deployed through the pipeline | D4, Part B §B2, §B6: teammate release review for `v1.0-sprint1` and `v2.1-lab7`; `v2.0-sprint2` and `d2-candidate` were approved only by Nontok9164 (outside the team) | **Not met for earlier releases** (disclosed); final release: #89 and #90 approved by jaruwan18 from the account Nontok9164 (B6) |
| Durable data after restart/redeploy | D4 | **Partly**: Lab 5 restart and redeploy check passed; final before/after check SKIPPED (D4) |
| Documents and traceability current; incomplete work disclosed | Part C (`traceability.md` v1.0), this section | Yes |
| Configuration via environment, no secrets in Git or PDF | D7; `.env*` git-ignored, secrets in Secret Manager | Yes |

## D7. Reproducible setup summary (full detail: `README.md`, `docs/labs/lab05/deployment.md`)

| Step | Command / value |
|---|---|
| Requirements | Node.js 20+ (tested 24), npm, PostgreSQL 16+, or Docker Desktop for the compose path |
| Environment variables (`server/.env`, `.env.test`, `.env.e2e` from `server/.env.example`) | `DATABASE_URL=postgresql://postgres:YOUR_PG_PASSWORD@localhost:5432/cpms_dev` (`cpms_test`, `cpms_e2e` for tests), `PORT=3000` (3100 for E2E), `SESSION_TTL_HOURS=8`, `COOKIE_SECURE=false` (true on Cloud Run), `SEED_PASSWORD=<synthetic>` |
| Install | `npm ci` |
| Migrate + seed | `npm run db:migrate` · `npm run db:seed` (synthetic accounts `instructor1@cpms.test`, `student1@cpms.test` … `student6@cpms.test`) |
| Run | `npm run dev:server` + `npm run dev:client`, or `docker compose up --build -d` (db → migrate job → app on :8080) |
| Test | `npm test` (unit + API/DB) · `npm run test:e2e` (Playwright) |
| Build | `npm run build` (UI) · `docker build --build-arg APP_COMMIT=$(git rev-parse HEAD) -t cpms .` |
| Deploy | merge into `main` (automatic `deploy.yml`); manual scripts `deploy/deploy.sh`, `deploy/release.sh` with names in `deploy/config.sh` |
| Post-deploy check | `node docs/final/post-deploy-check.mjs https://cpms-t4xsm3f7aa-as.a.run.app <commit>` |
| Scripted clean-clone timing (NFR-07 commands) | `docs/final/evidence/nfr07-scripted-run.txt`: clone → env → `npm ci` → migrate → seed → `npm test` (282 passed) in **64 s** on 9 Dec 2026 |
