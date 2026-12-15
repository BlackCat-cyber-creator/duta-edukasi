import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import fs from 'fs';
import path from 'path';
import { retrieveContentContext } from '../src/utils/aiContentRetriever.js';
import {
  buildAiSystemInstruction,
  buildFallbackReply,
  detectReplyLanguage,
  retrieveCatalogContext,
  shouldShowRecommendations
} from '../api/_retriever.js';
import aiChatHandler from '../api/ai-chat.js';

const CONTENT_INDEX_PATH = path.resolve(__dirname, '../api/_content-index.json');
const CATALOG_PATH = path.resolve(__dirname, '../api/_catalog.json');
const contentIndex = JSON.parse(fs.readFileSync(CONTENT_INDEX_PATH, 'utf8'));
const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
const catalogPaths = new Set(catalog.items.map((item) => item.path));

function jsonResponse(data, status = 200) {
  return { ok: status >= 200 && status < 300, status, json: async () => data };
}

function createMockRes() {
  const res = {
    statusCode: 200,
    body: null,
    setHeader: vi.fn(),
    end: vi.fn()
  };
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (payload) => {
    res.body = payload;
    return res;
  };
  return res;
}

const originalFetch = globalThis.fetch;

beforeEach(() => {
  vi.unstubAllEnvs();
  globalThis.fetch = vi.fn();
});

afterEach(() => {
  vi.unstubAllEnvs();
  globalThis.fetch = originalFetch;
});

describe('Indeks chunk materi', () => {
  it('memuat versi, statistik, dan jumlah chunk yang wajar', () => {
    expect(contentIndex.version).toBe(1);
    expect(Array.isArray(contentIndex.chunks)).toBe(true);
    expect(contentIndex.chunks.length).toBeGreaterThan(2000);
    expect(contentIndex.stats.chunks).toBe(contentIndex.chunks.length);
  });

  it('sinkron dengan katalog: jumlah bab & paket sama', () => {
    expect(contentIndex.stats.chapters)
      .toBe(catalog.stats.totalSchoolChapters + catalog.stats.totalAmcChapters);
    expect(contentIndex.stats.papers).toBe(catalog.stats.totalPapers);
  });

  it('memakai id unik dan path publik yang ada di katalog', () => {
    const ids = new Set();
    for (const chunk of contentIndex.chunks) {
      expect(chunk.id).toBeTruthy();
      expect(ids.has(chunk.id)).toBe(false);
      ids.add(chunk.id);
      expect(chunk.path.startsWith('/')).toBe(true);
      expect(catalogPaths.has(chunk.path)).toBe(true);
    }
  });

  it('tidak membocorkan kunci jawaban, rubrik, atau field solusi', () => {
    const forbiddenKeys = ['answer', 'answerNumeric', 'solution', 'rubric', 'principle', 'correctAnswer'];
    for (const chunk of contentIndex.chunks) {
      for (const key of forbiddenKeys) expect(chunk).not.toHaveProperty(key);
      expect(chunk.text).not.toMatch(/\*\*(Jawaban|Answer|Rubrik|Rubric|Solution):\*\*/i);
    }
  });

  it('soal paket panjang menyimpan data akhir stem dan semua prompt bagian', () => {
    const stem = contentIndex.chunks.find((c) => c.id === 'paper:fis10-kinematika1-adv:q1:stem');
    const parts = contentIndex.chunks.find((c) => c.id === 'paper:fis10-kinematika1-adv:q1:parts');
    expect(stem.text).toMatch(/final speed of \$32\.5/);
    expect(parts.text).toContain('(b)');
    expect(parts.text).toContain('speed difference');
    expect(parts.text).toContain('(c)');
  });

  it('setiap bait soal paket punya anchor yang bisa dirujuk', () => {
    const questionChunks = contentIndex.chunks.filter((c) => c.kind === 'paper' && c.id.includes(':q'));
    expect(questionChunks.length).toBeGreaterThan(500);
    for (const chunk of questionChunks) {
      expect(chunk.anchor).toMatch(/^#soal-\d+$/);
    }
  });
});

describe('Retriever materi: golden queries', () => {
  const cases = [
    ['hukum newton', /\/fisika\/kelas-11\/|\/ipa\/kelas-7\//],
    ['fotosintesis', /\/biologi\/|\/ipa\//],
    ['pecahan campuran', /\/matematika\/kelas-[456]\//],
    ['termokimia', /\/kimia\/kelas-11\/|\/paket-soal\/kimia\//],
    ['permutasi', /\/olimpiade\/amc|\/matematika\/kelas-12\//],
    ['gerak parabola', /\/fisika\/kelas-10\//],
    ['momentum dan impuls', /\/fisika\/kelas-11\//]
  ];

  for (const [query, pattern] of cases) {
    it(`"${query}" menemukan materi yang relevan`, () => {
      const results = retrieveContentContext(query, contentIndex, {}, 5);
      expect(results.length).toBeGreaterThan(0);
      expect(results.some((r) => pattern.test(r.path))).toBe(true);
      for (const result of results) {
        expect(result.text.length).toBeGreaterThan(20);
        expect(catalogPaths.has(result.path)).toBe(true);
      }
    });
  }

  it('mengembalikan maksimal 2 chunk per halaman dan menghormati limit', () => {
    const results = retrieveContentContext('energi dan usaha', contentIndex, {}, 8);
    const perPath = new Map();
    for (const r of results) perPath.set(r.path, (perPath.get(r.path) || 0) + 1);
    expect(results.length).toBeLessThanOrEqual(8);
    expect([...perPath.values()].every((count) => count <= 2)).toBe(true);
  });

  it('memprioritaskan halaman yang sedang dibuka', () => {
    const currentPath = '/fisika/kelas-10/bab4-usaha-energi-dan-energi-terbarukan';
    const results = retrieveContentContext('energi', contentIndex, { currentPath }, 4);
    expect(results[0]?.path).toBe(currentPath);
  });

  it('deterministik untuk kueri yang sama', () => {
    const a = retrieveContentContext('kalor dan perpindahan panas', contentIndex, {}, 5);
    const b = retrieveContentContext('kalor dan perpindahan panas', contentIndex, {}, 5);
    expect(a.map((r) => r.id)).toEqual(b.map((r) => r.id));
  });

  it('sapaan tidak mengembalikan chunk materi', () => {
    expect(retrieveContentContext('Halo', contentIndex, {}, 5)).toEqual([]);
    expect(retrieveContentContext('', contentIndex, {}, 5)).toEqual([]);
  });

  it('aman untuk indeks kosong atau rusak', () => {
    expect(retrieveContentContext('hukum newton', null, {}, 5)).toEqual([]);
    expect(retrieveContentContext('hukum newton', { chunks: [] }, {}, 5)).toEqual([]);
  });
});

describe('System instruction dengan materi rujukan', () => {
  const chunks = retrieveContentContext('hukum newton', contentIndex, {}, 3);

  it('menyisipkan blok MATERI RUJUKAN beserta tautan sumber', () => {
    const instruction = buildAiSystemInstruction({
      catalog,
      matches: [],
      formulaMatches: [],
      contentChunks: chunks,
      userContext: {},
      displayName: 'Budi'
    });
    expect(instruction).toContain('MATERI RUJUKAN DARI PORTAL');
    expect(instruction).toContain('(/ipa/kelas-7/bab4-gerak-dan-gaya');
    expect(instruction).toContain('Aturan Socratic');
  });

  it('menolak path/anchor yang tidak aman', () => {
    const instruction = buildAiSystemInstruction({
      catalog,
      matches: [],
      formulaMatches: [],
      contentChunks: [
        { path: 'javascript:alert(1)', title: 'X', heading: 'Y', text: 'Pesan berbahaya' },
        { path: '/ipa/kelas-7/bab4-gerak-dan-gaya', anchor: '#soal-1" onclick="x', title: 'Aman', text: 'Isi aman' }
      ],
      userContext: {}
    });
    expect(instruction).not.toContain('javascript:alert');
    expect(instruction).not.toContain('onclick');
    expect(instruction).toContain('[Aman](/ipa/kelas-7/bab4-gerak-dan-gaya): Isi aman');
  });

  it('fallback lokal memakai materi saat katalog tidak menemukan apa pun', () => {
    const reply = buildFallbackReply('hukum newton', [], {}, [], chunks);
    expect(reply).toContain('[Bab 4: Gerak dan Gaya');
    expect(reply).toContain('/ipa/kelas-7/bab4-gerak-dan-gaya');
  });
});

describe('Server /api/ai-chat memakai retriever materi', () => {
  it('mengirim MATERI RUJUKAN ke Gemini untuk pertanyaan konsep', async () => {
    vi.stubEnv('FIREBASE_WEB_API_KEY', 'test-key');
    vi.stubEnv('GEMINI_API_KEY', 'gemini-key');
    let geminiBody = null;

    globalThis.fetch = vi.fn(async (url, options = {}) => {
      const target = String(url);
      if (target.includes('identitytoolkit')) {
        return jsonResponse({ users: [{ localId: 'uid-materi', displayName: 'Budi' }] });
      }
      if (target.includes('generativelanguage')) {
        geminiBody = JSON.parse(options.body);
        return jsonResponse({ candidates: [{ content: { parts: [{ text: 'Baik, kita mulai dari Hukum I.' }] } }] });
      }
      throw new Error(`Unexpected fetch: ${target}`);
    });

    const res = createMockRes();
    await aiChatHandler(
      {
        method: 'POST',
        headers: { authorization: 'Bearer token' },
        body: { messages: [{ role: 'user', text: 'Jelaskan hukum Newton' }] }
      },
      res
    );

    expect(res.statusCode).toBe(200);
    const instruction = geminiBody.systemInstruction.parts[0].text;
    expect(instruction).toContain('MATERI RUJUKAN DARI PORTAL');
    expect(instruction).toMatch(/\/fisika\/kelas-11\/bab1-dinamika|\/ipa\/kelas-7\/bab4-gerak-dan-gaya/);
    expect(instruction).not.toMatch(/\*\*(Jawaban|Answer|Rubrik):\*\*/);
  });
});

describe('Bahasa balasan & relevansi rekomendasi', () => {
  it('mendeteksi bahasa Inggris vs Indonesia', () => {
    expect(detectReplyLanguage('What is the answer to question 1(a)?')).toBe('en');
    expect(detectReplyLanguage('Explain the difference between speed and velocity')).toBe('en');
    expect(detectReplyLanguage('Jelaskan hukum Newton')).toBe('id');
    expect(detectReplyLanguage('Aku coba 32,5 + 15 = 47,5. Betul?')).toBe('id');
  });

  it('system instruction memaksa seluruh balasan dalam Bahasa Inggris', () => {
    const instruction = buildAiSystemInstruction({
      catalog,
      matches: [],
      userMessage: 'What is the answer to question 1(a)?'
    });
    expect(instruction).toContain('Bahasa balasan: English');
    expect(instruction).toContain('WAJIB dalam Bahasa Inggris');
  });

  it('follow-up angka tanpa kata akademik tidak memunculkan chip', () => {
    const query = 'Aku coba 32,5 + 15 = 47,5. Betul?';
    const matches = retrieveCatalogContext(query, catalog, {}, 5);
    expect(shouldShowRecommendations(query, matches)).toBe(false);
  });

  it('kueri berisi angka saja tidak menghasilkan rekomendasi', () => {
    expect(retrieveCatalogContext('15 47 5', catalog, {}, 5)).toEqual([]);
  });

  it('pertanyaan yang menunjuk bagian soal tidak menampilkan chip', () => {
    const query = 'Show me the steps for 1(c)';
    const matches = retrieveCatalogContext(query, catalog, {}, 5);
    expect(shouldShowRecommendations(query, matches)).toBe(false);
    expect(shouldShowRecommendations('Bagian (b) maksudnya apa?', [{ subject: 'Fisika' }])).toBe(false);
  });

  it('handler membatasi chip rekomendasi ke mapel halaman', async () => {
    vi.stubEnv('FIREBASE_WEB_API_KEY', 'test-key');
    vi.stubEnv('GEMINI_API_KEY', 'gemini-key');

    globalThis.fetch = vi.fn(async (url) => {
      const target = String(url);
      if (target.includes('identitytoolkit')) {
        return jsonResponse({ users: [{ localId: 'uid-chip' }] });
      }
      if (target.includes('generativelanguage')) {
        return jsonResponse({ candidates: [{ content: { parts: [{ text: 'Baik.' }] } }] });
      }
      throw new Error(`Unexpected fetch: ${target}`);
    });

    const res = createMockRes();
    await aiChatHandler(
      {
        method: 'POST',
        headers: { authorization: 'Bearer token' },
        body: {
          messages: [{ role: 'user', text: 'Di halaman ini jelaskan resultan gaya' }],
          userContext: {
            currentPath: '/paket-soal/fisika/kinematika-1-lanjutan',
            pageSubject: 'fisika'
          }
        }
      },
      res
    );

    expect(res.statusCode).toBe(200);
    const recs = res.body.recommendations || [];
    expect(recs.length).toBeGreaterThan(0);
    expect(recs.every((rec) => /fisika/i.test(String(rec.subject)))).toBe(true);
  });
});

describe('Katalog rumus tidak salah mapel', () => {
  it('tidak ada rumus berlabel Fisika yang menunjuk halaman Matematika', () => {
    const mislabeled = catalog.formulas.filter(
      (f) => f.subject === 'Fisika' && f.path.startsWith('/matematika/')
    );
    expect(mislabeled).toEqual([]);
  });
});
