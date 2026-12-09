# Final Delivery — Part E: Demonstration video

| Item | Value |
|---|---|
| Title | CPMS — Team TH-034 — Final release v3.0-final |
| Access | YouTube (Unlisted, "anyone with the link can view"): ⟦YouTube link⟧ |
| Assessed release shown | tag `v3.0-final` = `fc653887fdb41bb8b98a116a88328c2de144c185`, shown on screen from `https://cpms-t4xsm3f7aa-as.a.run.app/api/version`; Cloud Run revision `cpms-00010-k7t` |
| Length | ≤ 4:00 (limit of Part E) |
| Presenters | P1 67070507202 น.ส.ทรรศน์วรรณ นามกา and P2 67070507216 น.ส.จารุวรรณ อินคา, presenting together in one place |
| Script | `docs/final/video-script.md` |

## Timestamp index

| Time | Segment | Presenter | Shown on the deployed application |
|---|---|---|---|
| 0:00 | Introduction: team, theme, final version (`/api/version` = `fc65388`) | P1, P2 | sign-in page, `/api/version` |
| 0:20 | J1: student5 creates a team (join code, BR-07 warning), student6 joins, proposal DRAFT → SUBMITTED | P1 | F-03, F-02 |
| 1:05 | **Rule rejection:** reject without a reason → refused (BR-04), then approve; milestone weight over 100 % → refused (BR-09) | P1 | F-02, F-04 |
| 1:35 | J2: late submission v1 → v2 with history (BR-11); grade 101 refused (BR-12), 85 saved and released | P2 | F-05, F-06 |
| 2:25 | **Persisted result:** another team member logs in and reads the released grade and the submission history | P2 | persistence (Cloud SQL) |
| 2:45 | **Failure case / access:** a student calls the instructor dashboard API → 403; peer rating once per teammate (BR-13) | P2 | NFR-03, F-07 |
| 3:05 | J3: peer averages, course dashboard, audit log | P2 | F-07, F-08, F-09 |
| 3:35 | Closing: completion and known limitations (Part D §D5, §D3.2) | P1, P2 | — |
