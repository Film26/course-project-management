# Final Delivery runbook (9 → 13 Dec 2026)

Steps that only a person can do are marked **[person]**. After each step, write the real value in the ⟦TO FILL⟧ places of `part-a` … `part-e` and `traceability.md` (or ask Claude Code to do it from the GitHub/CI records). The PDF builder lists every ⟦TO FILL⟧ still left.

| # | Step | Who | Done when |
|---|---|---|---|
| 1 | Review PR #84 (F-07) and PR #85 (F-08): read the contract, the RED → GREEN commits and the code; leave at least one specific comment per PR; *Approve* or *Request changes* | **[person] jaruwan18** | both PRs approved on GitHub |
| 2 | If changes were requested: fix with a RED → GREEN commit on the feature branch, then re-request review | Film26 | approved |
| 3 | Merge #84, then #85 into `sprint-3`; merge `docs/final-delivery` (this branch, PR into `sprint-3`, reviewed by jaruwan18) | Film26 | `sprint-3` contains F-07, F-08 and the final docs; CI green |
| 4 | Release PR `sprint-3` → `staging` (review jaruwan18), then `staging` → `main` (review jaruwan18) | Film26 + **[person] jaruwan18** | merge commit on `main`; Deploy demo run succeeds |
| 5 | Tag: `git tag -a v3.0-final <main commit> -m "Final release: F-01 … F-09 + Lab 7 change"` and `git push origin v3.0-final` | Film26 | tag on GitHub |
| 6 | Post-deploy check: `node docs/final/post-deploy-check.mjs https://cpms-t4xsm3f7aa-as.a.run.app <commit> docs/final/evidence/post-deploy-final.txt` (expect 18 / 18 PASS); run `npm test` and `npx playwright test` on the tag and save the output as `evidence/server-tests-final.txt`, `evidence/e2e-final.txt` | Film26 (Claude Code can run these) | files committed |
| 7 | NFR-10 reference run (F-08 contract §4, TEST-08-06): from Cloud Shell in asia-southeast1, deploy the same image as Cloud Run service `cpms-perf` with database `cpms_perf` on `cpms-pg`, apply migrations to `cpms_perf`, run `DATABASE_URL=<…/cpms_perf> SEED_PASSWORD=<synthetic> node server/scripts/seed-perf.js` (it refuses any database whose name lacks "perf"/"test"), then `PERF_PASSWORD=<synthetic> node server/scripts/perf-lists.js <cpms-perf URL> --warmup 20 --requests 200 --concurrency 10`, save as `docs/sprints/sprint-3/evidence/F-08-perf.txt`; delete `cpms-perf` afterwards. If not done: NFR-10 stays "local only" in the matrix | **[person] Film26 in GCP** | file committed or row left INCOMPLETE |
| 8 | NFR-07 person run: on a clean folder, follow only the README (clone → `.env` → migrate → seed → test) with a stopwatch; write the time and any problem as a comment on the final release PR | **[person] jaruwan18** | time recorded |
| 9 | Durable data: before step 4 note one saved value on the deployed app (e.g. Team Alpha M1 submission v2, revision name); after the new revision is live, log in and screenshot the same value with `/api/version` | **[person]** either student | screenshot in `docs/final/evidence/` |
| 10 | Send `docs/final/uat-retest-sheet.md` and the accounts (privately) to the UAT Team; they post results from their own GitHub accounts | **[person] UAT Team** | RT-01 … RT-09 filled; defects opened as Issues if any |
| 11 | Fix any accepted Critical/Major defect (RED → GREEN → review → release), re-test the affected RT case | both | defect register updated |
| 12 | Record the demo video (≤ 4 min, both students together, deployed app, version shown); upload to YouTube as **Unlisted**; fill Part E with the link and timestamps | **[person] both** | link opens in a private browser window |
| 13 | Build the PDF: edit `C:\Users\Admin\Documents\CPMS_Final_pdf\final-config.json` (`ref` = `v3.0-final`, commit, revision, video link) → `node build-final.mjs`; check "TO FILL left: 0" | Film26 | PDF opens; contents table pages correct |
| 14 | Submit the PDF on LEB2 before **13 Dec 2026 23:59**; do not push new commits to `main` until grading ends (or tag them clearly as later versions) | Film26 | submitted |
