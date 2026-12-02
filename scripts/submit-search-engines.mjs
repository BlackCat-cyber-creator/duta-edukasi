/**
 * Pengiriman otomatis pasca-deploy untuk Duta e-dukasi:
 *   1. IndexNow (Bing, Yandex, Naver, Seznam, Yep) — tanpa key rahasia tambahan
 *   2. Bing Webmaster REST API (`SubmitFeed` untuk sitemap.xml) — via `BING_WEBMASTER_API_KEY`
 *   3. Google Search Console API (`sitemaps.submit`) — via Service Account (`GSC_SERVICE_ACCOUNT_PATH` / `GSC_SERVICE_ACCOUNT_JSON`)
 *
 * Pemakaian:
 *   npm run seo:submit
 *   node scripts/submit-search-engines.mjs --dry-run
 *   node scripts/submit-search-engines.mjs --only=indexnow,bing
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_URL } from '../src/utils/seoRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

export function parseEnvFile(content) {
  const out = {};
  for (const rawLine of String(content || '').split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const line = trimmed.startsWith('export ') ? trimmed.slice(7).trim() : trimmed;
    const eqIdx = line.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) continue;
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"') && val.length >= 2) ||
      (val.startsWith("'") && val.endsWith("'") && val.length >= 2)
    ) {
      val = val.slice(1, -1);
    }
    out[key] = val;
  }
  return out;
}

export function loadDotEnv(rootDir = ROOT) {
  const envPath = path.join(rootDir, '.env');
  if (!fs.existsSync(envPath)) return {};
  const parsed = parseEnvFile(fs.readFileSync(envPath, 'utf8'));
  for (const [k, v] of Object.entries(parsed)) {
    if (process.env[k] === undefined) process.env[k] = v;
  }
  return parsed;
}

function base64UrlJson(obj) {
  return Buffer.from(JSON.stringify(obj), 'utf8').toString('base64url');
}

export function createGoogleServiceAccountJwt(
  sa,
  scope = 'https://www.googleapis.com/auth/webmasters',
  nowSec = Math.floor(Date.now() / 1000)
) {
  if (!sa?.client_email || !sa?.private_key) {
    throw new Error('Service account JSON harus memiliki client_email dan private_key.');
  }
  const header = base64UrlJson({ alg: 'RS256', typ: 'JWT' });
  const aud = sa.token_uri || 'https://oauth2.googleapis.com/token';
  const claim = base64UrlJson({
    iss: sa.client_email,
    scope,
    aud,
    iat: nowSec,
    exp: nowSec + 3600
  });
  const signingInput = `${header}.${claim}`;
  const privateKey = String(sa.private_key).replace(/\\n/g, '\n');
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(signingInput);
  signer.end();
  const signature = signer.sign(privateKey).toString('base64url');
  return `${signingInput}.${signature}`;
}

export function loadGscServiceAccount(env = process.env, rootDir = ROOT) {
  const inline = String(env?.GSC_SERVICE_ACCOUNT_JSON || '').trim();
  if (inline) {
    try {
      const jsonText = inline.startsWith('{') ? inline : Buffer.from(inline, 'base64').toString('utf8');
      return JSON.parse(jsonText);
    } catch {
      throw new Error('GSC_SERVICE_ACCOUNT_JSON tidak valid (harus JSON atau base64 JSON).');
    }
  }
  const relOrAbs = String(env?.GSC_SERVICE_ACCOUNT_PATH || '').trim();
  if (!relOrAbs) return null;
  const resolved = path.isAbsolute(relOrAbs) ? relOrAbs : path.resolve(rootDir, relOrAbs);
  if (!fs.existsSync(resolved)) return null;
  return JSON.parse(fs.readFileSync(resolved, 'utf8'));
}

function extractUrlsFromSitemapXml(xml) {
  return Array.from(String(xml || '').matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1].trim());
}

export async function submitIndexNow({
  siteUrl = SITE_URL,
  sitemapPath = path.join(ROOT, 'dist/sitemap.xml'),
  keyPath = path.join(ROOT, 'public/dutaedukasi-indexnow-key.txt'),
  dryRun = false,
  fetchImpl = fetch
} = {}) {
  if (!fs.existsSync(keyPath)) {
    throw new Error(`File key IndexNow tidak ditemukan: ${keyPath}`);
  }
  const key = fs.readFileSync(keyPath, 'utf8').trim();
  let sitemapXml = '';
  let source = 'dist/sitemap.xml';
  if (fs.existsSync(sitemapPath)) {
    sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  } else {
    source = `${siteUrl}/sitemap.xml`;
    const smRes = await fetchImpl(source);
    if (!smRes.ok) throw new Error(`Gagal mengunduh sitemap live (${smRes.status})`);
    sitemapXml = await smRes.text();
  }

  const urlList = extractUrlsFromSitemapXml(sitemapXml);
  const host = new URL(siteUrl).host;
  const payload = {
    host,
    key,
    keyLocation: `${siteUrl}/dutaedukasi-indexnow-key.txt`,
    urlList
  };

  if (dryRun) {
    return { ok: true, dryRun: true, count: urlList.length, source };
  }

  const res = await fetchImpl('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw new Error(`IndexNow gagal (${res.status} ${res.statusText}): ${txt}`);
  }
  return { ok: true, status: res.status, count: urlList.length, source };
}

export async function submitBingSitemap({
  siteUrl = SITE_URL,
  sitemapUrl = `${SITE_URL}/sitemap.xml`,
  apiKey = '',
  dryRun = false,
  fetchImpl = fetch
} = {}) {
  const cleanKey = String(apiKey || '').trim();
  if (!cleanKey) {
    return { ok: true, skipped: true, reason: 'missing_api_key' };
  }
  const endpoint = `https://ssl.bing.com/webmaster/api.svc/json/SubmitFeed?apikey=${encodeURIComponent(cleanKey)}`;
  if (dryRun) {
    return { ok: true, dryRun: true, siteUrl, feedUrl: sitemapUrl };
  }

  const res = await fetchImpl(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ siteUrl, feedUrl: sitemapUrl })
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw new Error(`Bing SubmitFeed gagal (${res.status}): ${txt}`);
  }
  return { ok: true, status: res.status, feedUrl: sitemapUrl };
}

export async function submitGoogleSitemap({
  siteUrl = SITE_URL,
  sitemapUrl = `${SITE_URL}/sitemap.xml`,
  serviceAccount = null,
  dryRun = false,
  fetchImpl = fetch
} = {}) {
  if (!serviceAccount) {
    return { ok: true, skipped: true, reason: 'missing_service_account' };
  }
  const siteProperty = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`;
  if (dryRun) {
    return { ok: true, dryRun: true, siteProperty, sitemapUrl };
  }

  const assertion = createGoogleServiceAccountJwt(serviceAccount);
  const tokenUrl = serviceAccount.token_uri || 'https://oauth2.googleapis.com/token';
  const tokenRes = await fetchImpl(tokenUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion
    }).toString()
  });
  if (!tokenRes.ok) {
    const txt = await tokenRes.text().catch(() => '');
    throw new Error(`Google OAuth gagal (${tokenRes.status}): ${txt}`);
  }
  const tokenData = await tokenRes.json();
  const accessToken = tokenData?.access_token;
  if (!accessToken) {
    throw new Error('Google OAuth tidak mengembalikan access_token.');
  }

  const gscUrl = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteProperty)}/sitemaps/${encodeURIComponent(sitemapUrl)}`;
  const putRes = await fetchImpl(gscUrl, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  if (!putRes.ok) {
    const txt = await putRes.text().catch(() => '');
    throw new Error(`GSC sitemaps.submit gagal (${putRes.status}): ${txt}`);
  }

  let details = null;
  try {
    const getRes = await fetchImpl(gscUrl, {
      method: 'GET',
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    if (getRes.ok) details = await getRes.json();
  } catch {
    // Opsional: abaikan jika readback metadata gagal
  }
  return { ok: true, status: putRes.status, sitemapUrl, details };
}

function parseCliArgs(argv) {
  const dryRun = argv.includes('--dry-run');
  const onlyArg = argv.find((a) => a.startsWith('--only='));
  const targets = onlyArg
    ? new Set(onlyArg.slice(7).split(',').map((s) => s.trim().toLowerCase()).filter(Boolean))
    : new Set(['indexnow', 'bing', 'gsc']);
  return { dryRun, targets };
}

async function runCli() {
  loadDotEnv(ROOT);
  const { dryRun, targets } = parseCliArgs(process.argv.slice(2));
  let hasError = false;

  if (targets.has('indexnow')) {
    try {
      const r = await submitIndexNow({ dryRun });
      console.log(`[IndexNow] ${r.dryRun ? 'DRY-RUN' : `OK (${r.status})`} — ${r.count} URL (sumber: ${r.source})`);
    } catch (err) {
      hasError = true;
      console.error(`[IndexNow] ERROR: ${err.message}`);
    }
  }

  if (targets.has('bing')) {
    try {
      const r = await submitBingSitemap({ apiKey: process.env.BING_WEBMASTER_API_KEY, dryRun });
      if (r.skipped) {
        console.log('[Bing API] SKIPPED — BING_WEBMASTER_API_KEY belum diisi di .env');
      } else {
        console.log(`[Bing API] ${r.dryRun ? 'DRY-RUN' : `OK (${r.status})`} — SubmitFeed ${r.feedUrl}`);
      }
    } catch (err) {
      hasError = true;
      console.error(`[Bing API] ERROR: ${err.message}`);
    }
  }

  if (targets.has('gsc')) {
    try {
      const sa = loadGscServiceAccount(process.env, ROOT);
      const r = await submitGoogleSitemap({ serviceAccount: sa, dryRun });
      if (r.skipped) {
        console.log('[Google GSC API] SKIPPED — GSC_SERVICE_ACCOUNT_PATH / GSC_SERVICE_ACCOUNT_JSON belum dikonfigurasi');
      } else {
        console.log(`[Google GSC API] ${r.dryRun ? 'DRY-RUN' : `OK (${r.status})`} — sitemaps.submit ${r.sitemapUrl}`);
      }
    } catch (err) {
      hasError = true;
      console.error(`[Google GSC API] ERROR: ${err.message}`);
    }
  }

  if (hasError) process.exit(1);
}

const isEntry = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isEntry) {
  runCli();
}
