// Maps every TEST-xx-yy ID named in the feature contracts (STS) to the tests that actually ran, from the JSON reports of
// Vitest and Playwright. Output: one row per contract test ID with how many tests carry it and whether they passed.
// Usage (repository root):
//   (cd server && npx vitest run --reporter=json --outputFile=<vitest.json>)
//   PLAYWRIGHT_JSON_OUTPUT_NAME=<pw.json> npx playwright test --reporter=json
//   node docs/final/test-id-results.mjs <vitest.json> <pw.json> <commit> > docs/final/evidence/test-id-results.md
import fs from 'node:fs';
import path from 'node:path';

const [vitestFile, pwFile, commit = '?'] = process.argv.slice(2);
const idsIn = (s) => [...new Set(s.match(/TEST-\d{2}-\d{2}[a-z]?/g) ?? [])];
const runs = new Map(); // id -> { pass, fail, skip, where:Set }
const add = (title, status, where) => {
  for (const id of idsIn(title)) {
    const r = runs.get(id) ?? { pass: 0, fail: 0, skip: 0, where: new Set() };
    if (status === 'passed') r.pass++;
    else if (status === 'failed') r.fail++;
    else r.skip++;
    r.where.add(where);
    runs.set(id, r);
  }
};

const vt = JSON.parse(fs.readFileSync(vitestFile, 'utf8'));
for (const file of vt.testResults) {
  const where = 'server/' + path.relative(path.resolve('server'), file.name).replace(/\\/g, '/');
  for (const a of file.assertionResults) add(a.fullName ?? [...a.ancestorTitles, a.title].join(' '), a.status, where);
}
const pw = JSON.parse(fs.readFileSync(pwFile, 'utf8'));
const walk = (suite, file) => {
  for (const s of suite.suites ?? []) walk(s, s.file ?? file);
  for (const spec of suite.specs ?? []) {
    const status = spec.tests.every((t) => t.results.at(-1)?.status === 'passed') ? 'passed' : spec.tests.some((t) => t.results.at(-1)?.status === 'skipped') ? 'skipped' : 'failed';
    add(spec.title, status, 'e2e/' + (spec.file ?? file));
  }
};
for (const s of pw.suites) walk(s, s.file);

// Contract test IDs (STS) per feature.
const contracts = ['sprint-1/F-01-auth', 'sprint-1/F-02-proposal', 'sprint-2/F-03-teams', 'sprint-2/F-04-milestones', 'sprint-2/F-05-submissions', 'sprint-2/F-06-grading', 'sprint-3/F-07-peer-eval', 'sprint-3/F-08-dashboard', 'sprint-3/F-09-audit'];
const out = [`# Contract test IDs → executed tests (commit \`${commit}\`)`, '',
  `Vitest: ${vt.numPassedTests} passed / ${vt.numFailedTests} failed / ${vt.numPendingTests + (vt.numTodoTests ?? 0)} skipped. Playwright: ${pw.stats.expected} passed / ${pw.stats.unexpected} failed / ${pw.stats.skipped} skipped.`, '',
  'A contract ID is **PASS** when at least one executed test carries it and all such tests passed; **NOT RUN** when no executed test carries it.', '',
  '| Feature | Test ID | Executed tests | Result | Files |', '|---|---|---|---|---|'];
const summary = { pass: 0, fail: 0, notRun: 0 };
for (const c of contracts) {
  const src = fs.readFileSync(`docs/sprints/${c}.md`, 'utf8');
  const feature = path.basename(c).slice(0, 4);
  const ids = idsIn(src).filter((id) => id.startsWith(`TEST-${feature.slice(2, 4)}-`)).sort();
  for (const id of ids) {
    // A contract ID without a letter also covers its executed sub-cases (TEST-06-13 → TEST-06-13a, 13b, 13c).
    const parts = [...runs.entries()].filter(([k]) => k === id || (/\d$/.test(id) && k.length === id.length + 1 && k.startsWith(id)));
    const r = parts.length
      ? parts.reduce((acc, [, v]) => ({ pass: acc.pass + v.pass, fail: acc.fail + v.fail, skip: acc.skip + v.skip, where: new Set([...acc.where, ...v.where]) }), { pass: 0, fail: 0, skip: 0, where: new Set() })
      : undefined;
    let result;
    if (!r) {
      result = id === 'TEST-08-06' ? 'NOT RUN in npm test (performance script, see NFR-10)' : 'NOT RUN';
      summary.notRun++;
    } else if (r.fail) {
      result = 'FAIL';
      summary.fail++;
    } else if (!r.pass) {
      result = 'SKIPPED';
      summary.notRun++;
    } else {
      result = 'PASS';
      summary.pass++;
    }
    out.push(`| ${feature} | ${id} | ${r ? r.pass + r.fail + r.skip : 0} | ${result} | ${r ? [...r.where].join(', ') : '—'} |`);
  }
}
out.push('', `**Summary:** ${summary.pass} contract test IDs PASS, ${summary.fail} FAIL, ${summary.notRun} not run.`);
process.stdout.write(out.join('\n') + '\n');
