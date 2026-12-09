// Builds the CPE334 Final Delivery PDF from one git ref (tag/commit) of the repository, so the PDF shows exactly the
// submitted version. Usage: node build-final.mjs [final-config.json]
// Markdown → HTML (marked) → PDF (Chromium from the repository's @playwright/test). Pass 1 renders every section alone
// to count its pages (each section starts on a new page); pass 2 renders the whole PDF with those page numbers in the
// navigation table. At the end it lists every ⟦TO FILL⟧ marker still present and every file missing at the ref.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { marked } from 'marked';

const here = (f) => new URL(f, import.meta.url);
const cfg = JSON.parse(fs.readFileSync(process.argv[2] ?? here('./final-config.json'), 'utf8'));
const require = createRequire(path.join(cfg.repoDir, 'package.json'));
const { chromium } = require('@playwright/test');

const missing = [];
const toFill = [];
const git = (args, enc = 'utf8') => execFileSync('git', ['-C', cfg.repoDir, ...args], { encoding: enc === 'buffer' ? 'buffer' : 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
const show = (p, enc) => {
  try {
    return git(['show', `${cfg.ref}:${p}`], enc);
  } catch {
    missing.push(p);
    return null;
  }
};
const ls = (dir) => {
  try {
    return git(['ls-tree', '--name-only', `${cfg.ref}:${dir}`]).split('\n').filter(Boolean);
  } catch {
    return [];
  }
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const markFill = (src, p) => {
  const n = (src.match(/⟦/g) ?? []).length;
  if (n) toFill.push(`${p}: ${n}`);
  return src.replace(/⟦([^⟧]*)⟧/g, '<span class="fill">⟦$1⟧</span>');
};
const md = (p) => {
  const src = show(p);
  if (src === null) return `<p class="missing">Missing at ${esc(cfg.ref)}: <code>${esc(p)}</code></p>`;
  return `<div class="doc"><p class="src">Source: <code>${esc(p)}</code> @ <code>${esc(cfg.ref)}</code></p>${markFill(marked.parse(src), p)}</div>`;
};
const pre = (p, maxLines = 300, title = '') => {
  const src = show(p);
  if (src === null) return `<p class="missing">Missing at ${esc(cfg.ref)}: <code>${esc(p)}</code></p>`;
  const lines = src.split('\n');
  const cut = lines.length > maxLines ? `\n… (${lines.length - maxLines} more lines in the repository)` : '';
  return `${title ? `<h3>${esc(title)}</h3>` : ''}<p class="src">Output file: <code>${esc(p)}</code></p><pre>${esc(lines.slice(0, maxLines).join('\n') + cut)}</pre>`;
};
const captions = { ...JSON.parse(fs.readFileSync(here('./captions-d2.json'), 'utf8')), ...JSON.parse(fs.readFileSync(here('./captions.json'), 'utf8')) };
const shots = (dir, prefixes) =>
  ls(dir)
    .filter((f) => f.endsWith('.png') && prefixes.some((p) => f.startsWith(p)))
    .map((f) => {
      const key = f.replace('.png', '');
      const buf = show(`${dir}/${f}`, 'buffer');
      if (!buf) return '';
      return `<figure><img src="data:image/png;base64,${buf.toString('base64')}"/><figcaption><b>${esc(key)}</b> — ${esc(captions[key] ?? 'caption missing')} · ${esc(cfg.screenshotsNote)} · <code>${esc(dir)}/${esc(f)}</code></figcaption></figure>`;
    })
    .join('');
/** First `it(`/`test(` block whose title contains `needle`, with its assertions. */
const excerpt = (p, needle) => {
  const src = show(p);
  if (!src) return `<p class="missing">Missing: ${esc(p)}</p>`;
  const i = src.indexOf(needle);
  if (i < 0) return `<p class="missing">"${esc(needle)}" not found in ${esc(p)}</p>`;
  const start = src.lastIndexOf('\n', src.lastIndexOf('it(', i)) + 1;
  let depth = 0, j = start, opened = false;
  for (; j < src.length; j++) {
    if (src[j] === '{') { depth++; opened = true; }
    if (src[j] === '}') depth--;
    if (opened && depth === 0) break;
  }
  return `<p class="src">Excerpt of <code>${esc(p)}</code> @ <code>${esc(cfg.ref)}</code></p><pre>${esc(src.slice(start, j + 3))}</pre>`;
};

const S1 = 'docs/sprints/sprint-1', S2 = 'docs/sprints/sprint-2', S3 = 'docs/sprints/sprint-3', F = 'docs/final';
const sections = [
  { id: 'A', title: 'Part A — Final working product (35 pts)', items: 'completion table A1 · journeys A2 · demonstrations A3 (persistence, rule rejection, 403 from the API) · error handling A4',
    html: () => md(`${F}/part-a-product.md`) +
      '<h2>A3 figures — Sprint 1 (F-01, F-02)</h2>' + shots(cfg.screenshotsDir ?? `${S1}/evidence/screenshots`, ['F01-1', 'F01-5', 'F02-2', 'F02-3', 'F02-4', 'F02-6', 'F02-7']) +
      '<h2>A3 figures — Sprint 2 (F-03 … F-06)</h2>' + shots(cfg.screenshotsDir ?? `${S2}/evidence/screenshots`, ['F03', 'F04', 'F05', 'F06']) +
      '<h2>A3 figures — Sprint 3 (F-07, F-08, F-09) and the Lab 7 change</h2>' + shots(cfg.screenshotsDir ?? `${S3}/evidence/screenshots`, ['F07', 'F08', 'F09']) + shots(cfg.screenshotsDir ?? 'docs/labs/lab07/evidence', ['L7-1', 'L7-2', 'L7-4']) },
  { id: 'B', title: 'Part B — Engineering process and team evidence (15 pts)', items: 'release table B2 · Issue/PR chains B3 (S2), B4 (S3) · TDD B5 · deviations B6 · contributions B7 · AI use B8',
    html: () => md(`${F}/part-b-process.md`) + '<h2>B5 TDD evidence of the final features (RED → GREEN)</h2>' +
      pre(`${S3}/evidence/F-07-tdd-red.txt`, 60, 'F-07 RED (c44305b)') + pre(`${S3}/evidence/F-07-tdd-green.txt`, 40, 'F-07 GREEN (06dc757)') +
      pre(`${S3}/evidence/F-08-tdd-red.txt`, 60, 'F-08 RED (4d7b8e7)') + pre(`${S3}/evidence/F-08-tdd-green.txt`, 40, 'F-08 GREEN (1d19c6b)') +
      pre('docs/labs/lab07/evidence/RED-withdraw.txt', 60, 'Chain B4 RED (3a6d3e1)') + pre(`${S2}/evidence/F-04-tdd-red.txt`, 50, 'Chain B3 RED (d78ed25)') + pre(`${S2}/evidence/F-04-review-red-green.txt`, 50, 'Chain B3 review fix RED → GREEN (910ec18)') },
  { id: 'C', title: 'Part C — Final requirements and verification traceability (20 pts)', items: 'final matrix traceability.md §0 (FR/BR/NFR → AC → test → result, version) · per-test-ID results · history §1–§5',
    html: () => md('docs/traceability.md') + md(cfg.testIdResults) },
  { id: 'D', title: 'Part D — Final QA and Product Definition of Done (20 pts)', items: 'test/CI results D1 · test excerpts D2 · UAT + re-test D3 · deployment + durable data D4 · defects, limitations, debt D5 · DoD D6 · setup D7',
    html: () => md(`${F}/part-d-qa.md`) +
      '<h2>D1 Execution output</h2>' + cfg.testLogs.map(([p, t]) => pre(p, 400, t)).join('') +
      '<h2>D2 Selected automated test excerpts</h2><h3>1. Domain / cross-feature rule — TEST-06-09</h3>' + excerpt('server/tests/grade.api.test.js', 'TEST-06-09') +
      '<h3>2. Access restriction — TEST-07-09</h3>' + excerpt('server/tests/peer.api.test.js', 'TEST-07-09') +
      '<p>Both tests are in the run of D1 (all passed, 0 skipped).</p>' +
      '<h2>D4 Post-deployment checks</h2>' + cfg.postDeploy.map((p) => pre(p, 60)).join('') +
      '<h2>D3 Earlier independent UAT (Lab 6) — findings and acceptance record</h2>' + md('docs/uat/findings-and-acceptance.md') },
  { id: 'E', title: 'Part E — Demonstration video (10 pts)', items: 'title, YouTube link, assessed release, timestamp index', html: () => md(`${F}/part-e-video.md`) },
  { id: 'App. C1', title: 'Appendix C1 — Software Requirements Specification (final)', items: 'docs/srs.md', html: () => md('docs/srs.md') },
  { id: 'App. C2', title: 'Appendix C2 — Feature inventory and three-sprint plan', items: 'docs/features.md, docs/sprints/plan.md', html: () => md('docs/features.md') + md('docs/sprints/plan.md') },
  { id: 'App. C3', title: 'Appendix C3 — System-Level SDS (final data, access and deployment design)', items: 'docs/system-sds.md, docs/labs/lab05/deployment.md', html: () => md('docs/system-sds.md') + md('docs/labs/lab05/deployment.md') },
  { id: 'App. C4', title: 'Appendix C4 — Feature contracts with AC and STS (F-01 … F-09)', items: 'F-01, F-02 (v1.7 incl. Lab 7), F-03 … F-06, F-07 … F-09; approved changes',
    html: () => ['sprint-1/F-01-auth', 'sprint-1/F-02-proposal', 'sprint-2/F-03-teams', 'sprint-2/F-04-milestones', 'sprint-2/F-05-submissions', 'sprint-2/F-06-grading', 'sprint-3/F-07-peer-eval', 'sprint-3/F-08-dashboard', 'sprint-3/F-09-audit'].map((c) => md(`docs/sprints/${c}.md`)).join('') +
      md('docs/labs/lab07/change-impact.md') + md('docs/deliverable2/change-register.md') },
  { id: 'App. D', title: 'Appendix D — README (setup, run, test, deploy)', items: 'README.md', html: () => md('README.md') },
].filter((s) => cfg.appendices !== false || !s.id.startsWith('App.'));

const css = `
@page { size: A4; margin: 16mm 14mm 18mm 14mm; }
body { font-family: "Sarabun", "Leelawadee UI", "Tahoma", "Segoe UI", sans-serif; font-size: 10pt; color: #111; line-height: 1.4; }
h1 { font-size: 18pt; } h2 { font-size: 14pt; border-bottom: 1px solid #ccc; } h3 { font-size: 11.5pt; }
.part { break-before: page; } .part > h1 { background: #1f3a5f; color: #fff; padding: 6px 10px; }
table { border-collapse: collapse; width: 100%; margin: 6px 0; font-size: 8.5pt; }
th, td { border: 1px solid #bbb; padding: 3px 5px; vertical-align: top; overflow-wrap: break-word; }
td code, td a, th code { word-break: break-all; }
th { background: #eef2f7; } tr { break-inside: avoid; }
pre { font-size: 7.3pt; background: #f6f8fa; border: 1px solid #ddd; padding: 6px; white-space: pre-wrap; word-break: break-all; }
code { font-size: 8.5pt; } .src { color: #666; font-size: 8pt; margin: 2px 0; } .missing { color: #b00; font-weight: bold; }
.fill { background: #fff3b0; color: #8a5a00; font-weight: bold; }
figure { break-inside: avoid; margin: 8px 0; } img { max-width: 100%; max-height: 215mm; border: 1px solid #ccc; } figcaption { font-size: 8pt; color: #333; }
.doc { margin-bottom: 14px; }`;

const cover = () => `<section><h1>CPE 334 — Final Project Delivery</h1>
<p>Complete integrated and verified product release · Semester 1/2026 · Team ${esc(cfg.team)} · submitted ${esc(cfg.date)}</p>
<table><tr><th>Student</th><th>ID</th><th>GitHub</th></tr>${cfg.students.map((s) => `<tr><td>${esc(s.name)}</td><td>${esc(s.id)}</td><td>${esc(s.github)}</td></tr>`).join('')}</table>
<table>
<tr><th>Theme / context</th><td>${esc(cfg.theme)}</td></tr>
<tr><th>Repository</th><td><a href="${cfg.repository}">${cfg.repository}</a></td></tr>
<tr><th>Submitted tag / commit (immutable)</th><td>${markFill(esc(cfg.submittedTag), 'config')} / <code>${markFill(esc(cfg.submittedCommit), 'config')}</code></td></tr>
<tr><th>Deployed application</th><td><a href="${cfg.deployedUrl}">${cfg.deployedUrl}</a> — ${markFill(esc(cfg.deployedVersion), 'config')}</td></tr>
<tr><th>Demo video</th><td>${markFill(esc(cfg.video), 'config')}</td></tr>
<tr><th>PDF built from</th><td><code>${esc(cfg.ref)}</code> = <code>${esc(git(['rev-parse', '--short', cfg.ref]).trim())}</code> (${new Date().toISOString().slice(0, 16)} UTC)</td></tr>
</table>
<p>Contribution table: Part B §B7 · AI-use declaration: Part B §B8 · Known limitations and debt: Part D §D5. Test accounts are synthetic and given through the private course hand-off; no password, token or secret is in this PDF.</p></section>`;
const nav = (starts) => `<section class="part"><h1>Contents / navigation</h1><table><tr><th>Rubric part / appendix</th><th>Contains (IDs)</th><th>Page</th></tr>
${sections.map((s) => `<tr><td>${esc(s.title)}</td><td>${esc(s.items)}</td><td>${starts ? starts[s.id] : '…'}</td></tr>`).join('')}</table>
<p>Evidence is referenced by section and page inside this PDF; external links are used only for the repository, the deployment and the video. Highlighted <span class="fill">⟦…⟧</span> marks a value that was not available when this PDF was built.</p></section>`;
const doc = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
const render = async (html, file) => {
  await page.setContent(html, { waitUntil: 'load' });
  const buf = await page.pdf({ format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: `<div style="font-size:8px;width:100%;text-align:center;color:#666">CPMS Final Delivery — ${esc(cfg.team)} — page <span class="pageNumber"></span> / <span class="totalPages"></span></div>`,
    margin: { top: '16mm', bottom: '18mm', left: '14mm', right: '14mm' }, ...(file ? { path: file } : {}) });
  return (buf.toString('latin1').match(/\/Type\s*\/Page(?![a-zA-Z])/g) || []).length;
};
const body = Object.fromEntries(sections.map((s) => [s.id, `<section class="part"><h1>${esc(s.title)}</h1>${s.html()}</section>`]));
const fillsAfterBody = [...toFill];
let next = (await render(doc(cover()))) + (await render(doc(nav(null)))) + 1;
const starts = {};
for (const s of sections) {
  starts[s.id] = next;
  next += await render(doc(body[s.id].replace('class="part"', '')));
}
const full = doc(cover() + nav(starts) + sections.map((s) => body[s.id]).join(''));
if (process.env.FINAL_HTML) fs.writeFileSync(process.env.FINAL_HTML, full); // for checking the layout as an image
const total = await render(full, cfg.output);
await browser.close();
console.log(`PDF: ${cfg.output} — ${total} pages; section starts: ${JSON.stringify(starts)}`);
const fills = [...new Set(toFill)];
console.log(`TO FILL left: ${fills.length ? fills.join(' · ') : 0}`);
if (missing.length) console.log(`Missing at ${cfg.ref}:\n  ${[...new Set(missing)].join('\n  ')}`);
void fillsAfterBody;
