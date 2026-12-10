import { describe, it, expect } from 'vitest';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const AUDIT_SCRIPT = path.join(ROOT, 'scripts', 'audit-content.mjs');

describe('Content audit CLI', { timeout: 180000 }, () => {
  it('exits 0 and reports zero ERRORs on the current clean tree', () => {
    const result = spawnSync(process.execPath, [AUDIT_SCRIPT, '--json'], {
      cwd: ROOT,
      encoding: 'utf8',
      timeout: 120000,
      maxBuffer: 50 * 1024 * 1024
    });

    expect(result.error, `spawn error: ${result.error?.message || 'none'}`).toBeUndefined();
    expect(result.status, `audit stderr:\n${result.stderr}`).toBe(0);

    const report = JSON.parse(result.stdout);
    expect(report.summary.errors).toBe(0);
    expect(report.severities.ERROR.count).toBe(0);
    expect(report.summary.papers).toBeGreaterThan(0);
    expect(report.summary.handbookQuestions).toBeGreaterThan(0);
  });
});
