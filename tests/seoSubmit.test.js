import { describe, it, expect } from 'vitest';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  parseEnvFile,
  parseSitemapEntries,
  selectIndexNowUrls,
  submitIndexNow,
  createGoogleServiceAccountJwt,
  submitBingSitemap,
  submitGoogleSitemap
} from '../scripts/submit-search-engines.mjs';

describe('Search Engine Auto-Submission Helpers', () => {
  it('parseEnvFile mem-parsing komentar, kutipan, dan tanda = di dalam nilai', () => {
    const parsed = parseEnvFile(`
      # Komentar
      BING_WEBMASTER_API_KEY="abc=123=="
      GSC_SERVICE_ACCOUNT_PATH='.secrets/gsc.json'
      export EMPTY_VAL=
    `);
    expect(parsed.BING_WEBMASTER_API_KEY).toBe('abc=123==');
    expect(parsed.GSC_SERVICE_ACCOUNT_PATH).toBe('.secrets/gsc.json');
    expect(parsed.EMPTY_VAL).toBe('');
  });

  it('createGoogleServiceAccountJwt menghasilkan JWT RS256 valid yang terverifikasi kunci publiknya', () => {
    const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
    const privPem = privateKey.export({ type: 'pkcs8', format: 'pem' }).toString();
    const jwt = createGoogleServiceAccountJwt(
      { client_email: 'gsc-bot@awesomemathj.iam.gserviceaccount.com', private_key: privPem.replace(/\n/g, '\\n') },
      'https://www.googleapis.com/auth/webmasters',
      1700000000
    );
    const parts = jwt.split('.');
    expect(parts).toHaveLength(3);

    const claim = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    expect(claim.iss).toBe('gsc-bot@awesomemathj.iam.gserviceaccount.com');
    expect(claim.exp).toBe(1700003600);

    const verifier = crypto.createVerify('RSA-SHA256');
    verifier.update(`${parts[0]}.${parts[1]}`);
    verifier.end();
    expect(verifier.verify(publicKey, Buffer.from(parts[2], 'base64url'))).toBe(true);
  });

  it('submitBingSitemap melewati secara aman tanpa key dan memanggil SubmitFeed saat key tersedia', async () => {
    const skipped = await submitBingSitemap({ apiKey: '' });
    expect(skipped).toEqual({ ok: true, skipped: true, reason: 'missing_api_key' });

    let called = null;
    const res = await submitBingSitemap({
      siteUrl: 'https://dutaedukasi.vercel.app',
      sitemapUrl: 'https://dutaedukasi.vercel.app/sitemap.xml',
      apiKey: 'secret-bing-key',
      fetchImpl: async (url, init) => {
        called = { url, init };
        return { ok: true, status: 200, text: async () => '' };
      }
    });
    expect(res.ok).toBe(true);
    expect(called.url).toContain('https://ssl.bing.com/webmaster/api.svc/json/SubmitFeed?apikey=secret-bing-key');
    expect(JSON.parse(called.init.body)).toEqual({
      siteUrl: 'https://dutaedukasi.vercel.app',
      feedUrl: 'https://dutaedukasi.vercel.app/sitemap.xml'
    });
  });

  it('submitGoogleSitemap melewati secara aman tanpa service account dan memanggil OAuth + PUT sitemaps', async () => {
    const skipped = await submitGoogleSitemap({ serviceAccount: null });
    expect(skipped).toEqual({ ok: true, skipped: true, reason: 'missing_service_account' });

    const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
    const privPem = privateKey.export({ type: 'pkcs8', format: 'pem' }).toString();
    const calls = [];
    const res = await submitGoogleSitemap({
      siteUrl: 'https://dutaedukasi.vercel.app',
      sitemapUrl: 'https://dutaedukasi.vercel.app/sitemap.xml',
      serviceAccount: { client_email: 'bot@example.iam.gserviceaccount.com', private_key: privPem },
      fetchImpl: async (url, init) => {
        calls.push({ url, method: init?.method });
        if (url.includes('oauth2.googleapis.com/token')) {
          return { ok: true, status: 200, json: async () => ({ access_token: 'mock-token' }) };
        }
        return { ok: true, status: 204, json: async () => ({ path: 'https://dutaedukasi.vercel.app/sitemap.xml' }) };
      }
    });
    expect(res.ok).toBe(true);
    expect(calls.map((c) => `${c.method}:${c.url}`)).toEqual([
      'POST:https://oauth2.googleapis.com/token',
      'PUT:https://www.googleapis.com/webmasters/v3/sites/https%3A%2F%2Fdutaedukasi.vercel.app%2F/sitemaps/https%3A%2F%2Fdutaedukasi.vercel.app%2Fsitemap.xml',
      'GET:https://www.googleapis.com/webmasters/v3/sites/https%3A%2F%2Fdutaedukasi.vercel.app%2F/sitemaps/https%3A%2F%2Fdutaedukasi.vercel.app%2Fsitemap.xml'
    ]);
  });

  it('parseSitemapEntries dan selectIndexNowUrls memilih URL baru/berubah tanpa full batch dump', () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
      <urlset>
        <url><loc>https://dutaedukasi.vercel.app/</loc><lastmod>2026-12-18</lastmod></url>
        <url><loc>https://dutaedukasi.vercel.app/rumus</loc><lastmod>2026-12-15</lastmod></url>
        <url><loc>https://dutaedukasi.vercel.app/untuk-ai</loc><lastmod>2026-12-20</lastmod></url>
      </urlset>`;
    const entries = parseSitemapEntries(xml);
    expect(entries).toHaveLength(3);
    expect(entries[2]).toEqual({ loc: 'https://dutaedukasi.vercel.app/untuk-ai', lastmod: '2026-12-20' });

    const fresh = selectIndexNowUrls({ entries, previousState: null });
    expect(fresh).toEqual({ urls: ['https://dutaedukasi.vercel.app/untuk-ai'], reason: 'latest_lastmod' });

    const previousState = {
      'https://dutaedukasi.vercel.app/': '2026-12-18',
      'https://dutaedukasi.vercel.app/rumus': '2026-12-15',
      'https://dutaedukasi.vercel.app/untuk-ai': '2026-12-18'
    };
    const diff = selectIndexNowUrls({ entries, previousState });
    expect(diff).toEqual({ urls: ['https://dutaedukasi.vercel.app/untuk-ai'], reason: 'diff' });

    const unchanged = selectIndexNowUrls({
      entries,
      previousState: { ...previousState, 'https://dutaedukasi.vercel.app/untuk-ai': '2026-12-20' }
    });
    expect(unchanged).toEqual({ urls: [], reason: 'diff' });

    expect(selectIndexNowUrls({ entries, all: true }).urls).toHaveLength(3);
  });

  it('submitIndexNow memakai streaming GET untuk <= 10 URL, skip saat 0 berubah, dan chunked POST saat > 10 URL', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'duta-indexnow-test-'));
    const sitemapPath = path.join(tmpDir, 'sitemap.xml');
    const keyPath = path.join(tmpDir, 'key.txt');
    const statePath = path.join(tmpDir, 'state.json');
    try {
      fs.writeFileSync(keyPath, 'testkey123\n');
      const makeXml = (items) => `<urlset>${items.map(([u, d]) => `<url><loc>${u}</loc><lastmod>${d}</lastmod></url>`).join('')}</urlset>`;
      fs.writeFileSync(sitemapPath, makeXml([
        ['https://dutaedukasi.vercel.app/a', '2026-12-19'],
        ['https://dutaedukasi.vercel.app/b', '2026-12-20']
      ]));

      const calls = [];
      const mockFetch = async (url, init) => {
        calls.push({ url, method: init?.method || 'GET', body: init?.body ? JSON.parse(init.body) : null });
        return { ok: true, status: 200, statusText: 'OK', text: async () => '' };
      };

      const first = await submitIndexNow({ sitemapPath, keyPath, statePath, delayMs: 0, fetchImpl: mockFetch });
      expect(first.mode).toBe('streaming');
      expect(first.count).toBe(1);
      expect(calls).toHaveLength(1);
      expect(calls[0].method).toBe('GET');
      expect(calls[0].url).toContain('https://api.indexnow.org/indexnow?url=https%3A%2F%2Fdutaedukasi.vercel.app%2Fb');

      const second = await submitIndexNow({ sitemapPath, keyPath, statePath, delayMs: 0, fetchImpl: mockFetch });
      expect(second).toMatchObject({ ok: true, skipped: true, reason: 'no_changes', count: 0 });
      expect(calls).toHaveLength(1);

      const many = Array.from({ length: 12 }, (_, i) => [`https://dutaedukasi.vercel.app/p${i}`, '2026-12-21']);
      fs.writeFileSync(sitemapPath, makeXml(many));
      const third = await submitIndexNow({
        sitemapPath,
        keyPath,
        statePath,
        streamingThreshold: 10,
        chunkSize: 5,
        delayMs: 0,
        fetchImpl: mockFetch
      });
      expect(third.mode).toBe('chunked');
      expect(third.chunks).toBe(3);
      expect(third.count).toBe(12);
      const postCalls = calls.slice(1);
      expect(postCalls).toHaveLength(3);
      expect(postCalls.every((c) => c.method === 'POST' && c.body.urlList.length <= 5)).toBe(true);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
