// Final Delivery post-deployment check (no password needed): version, readiness, and that one protected endpoint of
// every feature (F-01 … F-09, Lab 7 withdraw) answers 401 UNAUTHENTICATED without a session (NFR-02, deployed routes).
// Usage: node docs/final/post-deploy-check.mjs <URL> <expected commit prefix> [output file]
import fs from 'node:fs';

const [url = 'https://cpms-t4xsm3f7aa-as.a.run.app', expected = '', out] = process.argv.slice(2);
const lines = [`# Post-deployment check — ${url} — ${new Date().toISOString()}`];
let ok = true;
const check = (name, pass, detail) => {
  ok &&= pass;
  lines.push(`${pass ? 'PASS' : 'FAIL'}  ${name}  ${detail}`);
};
const call = async (path, method = 'GET') => {
  const res = await fetch(url + path, { method, headers: { 'content-type': 'application/json' }, body: method === 'GET' ? undefined : '{}' });
  let body = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }
  return { status: res.status, body };
};

const version = await call('/api/version');
check('GET /api/version', version.status === 200 && (!expected || version.body?.commit?.startsWith(expected)), `→ ${version.status} ${JSON.stringify(version.body)} (expected ${expected || 'any'})`);
const ready = await call('/api/ready');
check('GET /api/ready', ready.status === 200 && ready.body?.db === 'connected', `→ ${ready.status} ${JSON.stringify(ready.body)}`);

for (const [name, path, method] of [
  ['F-01 current user', '/api/auth/me', 'GET'],
  ['F-01 roster', '/api/courses/1/roster', 'GET'],
  ['F-02 proposals list', '/api/courses/1/proposals', 'GET'],
  ['F-02 submit', '/api/proposals/1/submit', 'POST'],
  ['F-02 withdraw (Lab 7)', '/api/proposals/1/withdraw', 'POST'],
  ['F-02 approve', '/api/proposals/1/approve', 'POST'],
  ['F-02 reject', '/api/proposals/1/reject', 'POST'],
  ['F-03 join team', '/api/courses/1/teams/join', 'POST'],
  ['F-04 milestones', '/api/courses/1/milestones', 'GET'],
  ['F-05 submissions', '/api/milestones/1/submissions', 'GET'],
  ['F-06 my grades', '/api/courses/1/my-grades', 'GET'],
  ['F-06 release grade', '/api/submissions/1/grade/release', 'POST'],
  ['F-07 rate teammate', '/api/milestones/1/peer-ratings', 'POST'],
  ['F-07 peer summary', '/api/courses/1/peer-ratings', 'GET'],
  ['F-08 dashboard', '/api/courses/1/dashboard', 'GET'],
  ['F-09 audit log', '/api/courses/1/audit', 'GET'],
]) {
  const r = await call(path, method);
  check(`${name} without session`, r.status === 401 && r.body?.error?.code === 'UNAUTHENTICATED', `${method} ${path} → ${r.status} ${r.body?.error?.code ?? ''}`);
}
lines.push(ok ? 'RESULT: all checks passed' : 'RESULT: some checks FAILED');
const text = lines.join('\n') + '\n';
process.stdout.write(text);
if (out) fs.writeFileSync(out, text);
process.exit(ok ? 0 : 1);
