# Final Delivery PDF builder

1. After the release: tag `v3.0-final` on `main`, `git fetch --tags`.
2. Edit `final-config.json`: `ref` = `v3.0-final`, `output` (drop `_DRAFT`), date, commit, deployed version/revision, video link,
   `testIdResults` / `testLogs` / `postDeploy` = the evidence files from the final run.
3. `node build-final.mjs` → prints page starts and "TO FILL left: …" (must be 0 before submitting).

Every repository file is read with `git show <ref>:<path>`, so the PDF shows exactly the submitted commit.
Do not edit the PDF in Word (Thai text breaks); change the source and rebuild.
