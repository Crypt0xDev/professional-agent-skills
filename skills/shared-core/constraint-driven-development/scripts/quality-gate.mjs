// Fails when a scanner report holds findings at or above the threshold.
// Usage: node quality-gate.mjs <semgrep|axe> <report.json>
// Exit codes: 0 pass, 1 findings, 2 unusable report or scanner errors.
import { readFileSync } from 'node:fs';

const BLOCKING = {
  semgrep: new Set(['ERROR', 'HIGH', 'CRITICAL']),
  axe: new Set(['serious', 'critical']),
};

function stop(message) {
  console.error(message);
  process.exit(2);
}

const [tool, file] = process.argv.slice(2);
if (!Object.hasOwn(BLOCKING, tool ?? '') || !file) stop('Usage: quality-gate.mjs <semgrep|axe> <report.json>');

let report;
try {
  report = JSON.parse(readFileSync(file, 'utf8'));
} catch (error) {
  stop(`Cannot read ${file}: ${error.message}`);
}

let findings;
if (tool === 'semgrep') {
  if (!Array.isArray(report?.results)) stop('Not a Semgrep JSON report.');
  if (report.errors?.length) stop(`Semgrep reported ${report.errors.length} scan error(s).`);
  findings = report.results.map((r) => ({ level: r.extra?.severity, text: `${r.check_id} ${r.path}:${r.start?.line}` }));
} else {
  const pages = Array.isArray(report) ? report : [report];
  if (!pages.length || pages.some((p) => !Array.isArray(p?.violations))) stop('Not an axe JSON report.');
  findings = pages.flatMap((p) => p.violations.map((v) => ({ level: v.impact, text: `${v.id} (${v.nodes?.length ?? 0} nodes) ${p.url ?? ''}` })));
}

const blocking = findings.filter((f) => BLOCKING[tool].has(f.level));
for (const f of blocking) console.error(`${f.level}: ${f.text}`);
console.log(`${tool}: ${blocking.length} blocking of ${findings.length} finding(s).`);
process.exit(blocking.length ? 1 : 0);
