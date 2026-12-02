import { describe, it, expect } from 'vitest';
import crypto from 'node:crypto';
import {
  parseEnvFile,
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
});
