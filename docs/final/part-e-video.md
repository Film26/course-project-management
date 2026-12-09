# Final Delivery — Part E: Demonstration video

| Item | Value |
|---|---|
| Title | CPMS — Course Project Management System · Team TH-034 · Final release ⟦v3.0-final⟧ |
| Access | YouTube (Unlisted, "anyone with the link can view"): ⟦link⟧ |
| Assessed release shown | ⟦commit⟧ — shown on screen from `https://cpms-t4xsm3f7aa-as.a.run.app/api/version` and the Cloud Run revision ⟦⟧ |
| Length | ⟦≤ 4:00⟧ (Part E limit is 4 minutes) |
| Presenters | 67070507202 น.ส.ทรรศน์วรรณ นามกา and 67070507216 น.ส.จารุวรรณ อินคา, presenting together in one place |

## Timestamp index (fill with the real times after recording)

| Time | Segment | Presenter | Shown on the deployed app |
|---|---|---|---|
| 0:00 | Introduction: team, theme, final version | both | title slide (≤ 10 s), then `/api/version` in the browser |
| ⟦0:20⟧ | J1 team + proposal: student forms a team, submits; instructor approves | ⟦⟧ | F-03, F-02 |
| ⟦0:55⟧ | **Rule rejection:** instructor rejects with an empty reason → refused; milestone weight 101 % → refused | ⟦⟧ | BR-04, BR-09 |
| ⟦1:25⟧ | J2 milestone: student submits v1 and v2 (history), instructor grades and releases; student sees the grade | ⟦⟧ | F-05, F-06, BR-12 |
| ⟦2:15⟧ | **Persisted result:** reload / log out and in again — the submission history and released grade are still there | ⟦⟧ | persistence |
| ⟦2:35⟧ | **Failure case / access:** student opens `/api/courses/1/dashboard` → 403; rating the same teammate twice → refused | ⟦⟧ | NFR-03, BR-13 |
| ⟦2:55⟧ | J3: peer rating and the instructor dashboard + audit log | ⟦⟧ | F-07, F-08, F-09 |
| ⟦3:30⟧ | Closing: what is complete, known limitations (Part D §5.2) | both | — |

## Recording notes
- Record the **deployed** application, not localhost; show the version first.
- Both students appear together (one camera or screen + both voices in the same room), each presents at least two segments.
- Slides only for the title and the closing; every feature is shown running.
- Use the synthetic accounts; do not show the password on screen.
