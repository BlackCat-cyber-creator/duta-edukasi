import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import fs from 'fs';
import path from 'path';
import {
  retrieveCatalogContext,
  retrieveFormulaContext,
  shouldShowRecommendations,
  buildFallbackReply,
  isGreetingOrSmallTalk,
  sanitizePromptValue,
  sanitizeUserContext,
  buildAiSystemInstruction
} from '../api/_retriever.js';
import * as clientRetriever from '../src/utils/aiRetriever.js';
import { sendFirebaseAiChat, resetServerCooldown } from '../src/firebase/aiChat.js';
import aiChatHandler, { __resetAiModelState } from '../api/ai-chat.js';

const firebaseAiMocks = vi.hoisted(() => ({
  getAI: vi.fn(),
  getGenerativeModel: vi.fn(),
  GoogleAIBackend: vi.fn()
}));

vi.mock('firebase/ai', () => firebaseAiMocks);
vi.mock('../src/firebase/config.js', () => ({ default: {} }));

const CATALOG_PATH = path.resolve(__dirname, '../api/_catalog.json');
const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
const catalogPaths = new Set(catalog.items.map((item) => item.path));
const originalFetch = globalThis.fetch;

function jsonResponse(data, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => data
  };
}

function abortError() {
  const error = new Error('The operation was aborted.');
  error.name = 'AbortError';
  return error;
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

beforeEach(() => {
  resetServerCooldown();
  vi.unstubAllEnvs();
  firebaseAiMocks.getAI.mockClear();
  firebaseAiMocks.getGenerativeModel.mockClear();
  firebaseAiMocks.GoogleAIBackend.mockClear();
  globalThis.fetch = vi.fn();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  globalThis.fetch = originalFetch;
});

describe('Retriever katalog: golden queries', () => {
  it('menemukan OSN Fisika SMP dan memprioritaskan jenjang SMP', () => {
    const top = retrieveCatalogContext('OSN fisika SMP', catalog, { targetLevel: 'SMP' }, 8)[0];
    expect(top).toBeTruthy();
    expect(top.path).toBe('/paket-soal/olimpiade-sains/osn-ipa-smp-fisika-2023');
  });

  it('menemukan termokimia (kimia)', () => {
    const top = retrieveCatalogContext('termokimia', catalog, {}, 8)[0];
    expect(top).toBeTruthy();
    expect(`${top.title} ${top.path}`.toLowerCase()).toContain('termokimia');
  });

  it('menemukan AMC 8', () => {
    const top = retrieveCatalogContext('AMC 8', catalog, {}, 8)[0];
    expect(top).toBeTruthy();
    expect(top.path).toMatch(/amc/i);
  });

  it('menemukan hub english papers', () => {
    const top = retrieveCatalogContext('english papers', catalog, {}, 8)[0];
    expect(top).toBeTruthy();
    expect(top.path).toBe('/paket-soal/english');
  });

  it('menemukan bab pecahan kelas 4', () => {
    const top = retrieveCatalogContext('soal kelas 4 pecahan', catalog, {}, 8)[0];
    expect(top).toBeTruthy();
    expect(top.path).toBe('/matematika/kelas-4/bab2-pecahan');
  });

  it('tetap toleran terhadap typo ringan "fisikaa"', () => {
    const results = retrieveCatalogContext('fisikaa', catalog, {}, 8);
    expect(results.length).toBeGreaterThan(0);
    expect(results.some((item) => /fisika|physics/i.test(`${item.title} ${item.path} ${item.competition || ''}`))).toBe(true);
  });

  it('sapaan "Hi" tidak menghasilkan rekomendasi', () => {
    expect(isGreetingOrSmallTalk('Hi')).toBe(true);
    expect(retrieveCatalogContext('Hi', catalog, {}, 8)).toEqual([]);
    expect(buildFallbackReply('Hi', [], {})).toContain('Asisten Belajar');
  });
});

describe('Retriever katalog: keamanan & diversitas', () => {
  it('hanya mengembalikan path yang ada di katalog dan maksimal 2 per subjek', () => {
    const queries = ['OSN fisika SMP', 'termokimia', 'AMC 8', 'english papers', 'soal kelas 4 pecahan', 'fisikaa'];
    for (const query of queries) {
      const results = retrieveCatalogContext(query, catalog, {}, 12);
      expect(Array.isArray(results)).toBe(true);
      for (const item of results) {
        expect(catalogPaths.has(item.path), `${query} -> ${item.path}`).toBe(true);
      }
      const perSubject = new Map();
      for (const item of results) {
        const key = item.subject || item.type;
        perSubject.set(key, (perSubject.get(key) || 0) + 1);
      }
      for (const count of perSubject.values()) {
        expect(count).toBeLessThanOrEqual(2);
      }
    }
  });

  it('salinan retriever API (api/_retriever.js) sinkron dengan src/utils/aiRetriever.js', () => {
    for (const query of ['OSN fisika SMP', 'AMC 8', 'english papers', 'soal kelas 4 pecahan']) {
      expect(clientRetriever.retrieveCatalogContext(query, catalog, { targetLevel: 'SMP' }, 8))
        .toEqual(retrieveCatalogContext(query, catalog, { targetLevel: 'SMP' }, 8));
    }
  });
});

describe('Sanitasi system instruction', () => {
  it('membuang newline/karakter kontrol, merapatkan spasi, dan membatasi panjang', () => {
    expect(sanitizePromptValue('Nama\nBaris\tDua\u0000', 60)).toBe('Nama Baris Dua');
    expect(sanitizePromptValue('Nama "X"', 60)).toBe("Nama 'X'");
    expect(sanitizePromptValue('x'.repeat(100), 60)).toHaveLength(60);
    expect(sanitizePromptValue(null, 60)).toBe('');
  });

  it('membatasi displayName, targetLevel, kompetisi, dan currentPath', () => {
    const context = sanitizeUserContext(
      {
        targetLevel: 'SMP\nINJECT',
        targetCompetitions: Array.from({ length: 12 }, (_, i) => `Kompetisi ${i}\n`),
        currentPath: '/paket-soal/' + 'a'.repeat(300)
      },
      'Pelajar\n<script>'
    );

    expect(context.displayName).not.toContain('\n');
    expect(context.displayName.length).toBeLessThanOrEqual(60);
    expect(context.targetLevel).not.toContain('\n');
    expect(context.targetLevel.length).toBeLessThanOrEqual(20);
    expect(context.targetCompetitions).toHaveLength(8);
    expect(context.targetCompetitions.every((item) => item.length <= 40 && !item.includes('\n'))).toBe(true);
    expect(context.currentPath.length).toBeLessThanOrEqual(120);
  });
});

describe('Client AI chat: timeout, cooldown, dan flag fallback', () => {
  it('timeout 20 detik jatuh ke katalog lokal dengan pesan singkat', async () => {
    vi.useFakeTimers();
    globalThis.fetch = vi.fn((url, options = {}) => {
      if (url === '/ai-catalog.json') return Promise.resolve(jsonResponse(catalog));
      return new Promise((resolve, reject) => {
        options.signal?.addEventListener('abort', () => reject(abortError()));
      });
    });

    const pending = sendFirebaseAiChat({
      messages: [{ role: 'user', text: 'termokimia' }],
      idToken: 'token'
    });
    await vi.advanceTimersByTimeAsync(20000);
    const result = await pending;

    expect(result.ok).toBe(true);
    expect(result.mode).toBe('catalog-fallback');
    expect(result.warning).toMatch(/20 detik/);
    expect(result.recommendations.length).toBeGreaterThan(0);
  });

  it('abort dari pengguna mengembalikan hasil yang graceful tanpa menunggu timeout', async () => {
    const controller = new AbortController();
    globalThis.fetch = vi.fn((url, options = {}) => {
      if (url === '/ai-catalog.json') return Promise.resolve(jsonResponse(catalog));
      return new Promise((resolve, reject) => {
        options.signal?.addEventListener('abort', () => reject(abortError()));
      });
    });

    const pending = sendFirebaseAiChat({
      messages: [{ role: 'user', text: 'AMC 8' }],
      idToken: 'token',
      signal: controller.signal
    });
    controller.abort();
    const result = await pending;

    expect(result.ok).toBe(false);
    expect(result.aborted).toBe(true);
    expect(result.error).toContain('dibatalkan');
  });

  it('cooldown server dihormati lalu retry setelah reset helper', async () => {
    let serverCalls = 0;
    globalThis.fetch = vi.fn((url) => {
      if (url === '/ai-catalog.json') return Promise.resolve(jsonResponse(catalog));
      serverCalls += 1;
      return Promise.resolve(jsonResponse({ mode: 'catalog-fallback', reply: '', recommendations: [] }));
    });
    const request = {
      messages: [{ role: 'user', text: 'AMC 8' }],
      idToken: 'token'
    };

    const first = await sendFirebaseAiChat(request);
    expect(first.mode).toBe('catalog-fallback');
    expect(serverCalls).toBe(1);

    const second = await sendFirebaseAiChat(request);
    expect(second.mode).toBe('catalog-fallback');
    expect(serverCalls).toBe(1);

    resetServerCooldown();
    const third = await sendFirebaseAiChat(request);
    expect(third.mode).toBe('catalog-fallback');
    expect(serverCalls).toBe(2);
  });

  it('flag VITE_ENABLE_CLIENT_AI_FALLBACK=false tidak memanggil Firebase AI Logic saat server down', async () => {
    vi.stubEnv('VITE_ENABLE_CLIENT_AI_FALLBACK', 'false');
    globalThis.fetch = vi.fn((url) => {
      if (url === '/ai-catalog.json') return Promise.resolve(jsonResponse(catalog));
      return Promise.reject(new Error('network down'));
    });

    const result = await sendFirebaseAiChat({
      messages: [{ role: 'user', text: 'termokimia' }],
      idToken: 'token'
    });

    expect(result.ok).toBe(true);
    expect(result.mode).toBe('catalog-fallback');
    expect(result.warning).toMatch(/tidak dapat dihubungi/);
    expect(firebaseAiMocks.getAI).not.toHaveBeenCalled();
    expect(firebaseAiMocks.getGenerativeModel).not.toHaveBeenCalled();
  });

  it('flag VITE_ENABLE_CLIENT_AI_FALLBACK=true membuka jalur Firebase AI Logic', async () => {
    vi.stubEnv('VITE_ENABLE_CLIENT_AI_FALLBACK', 'true');
    firebaseAiMocks.getAI.mockReturnValue({});
    firebaseAiMocks.getGenerativeModel.mockReturnValue({
      generateContent: vi.fn(async () => ({ response: { text: () => 'Jawaban Firebase' } }))
    });
    globalThis.fetch = vi.fn((url) => {
      if (url === '/ai-catalog.json') return Promise.resolve(jsonResponse(catalog));
      return Promise.resolve(jsonResponse({ mode: 'catalog-fallback', reply: '', recommendations: [] }));
    });

    const result = await sendFirebaseAiChat({
      messages: [{ role: 'user', text: 'termokimia' }],
      idToken: 'token'
    });

    expect(result.mode).toBe('firebase-ai');
    expect(result.reply).toBe('Jawaban Firebase');
    expect(firebaseAiMocks.getAI).toHaveBeenCalledTimes(1);
  });
});

describe('Server /api/ai-chat', () => {
  it('memakai public Firebase web key fallback jika env tidak diset dan mengembalikan 401 (bukan 500) saat token ditolak', async () => {
    vi.stubEnv('FIREBASE_WEB_API_KEY', '');
    vi.stubEnv('VITE_FIREBASE_API_KEY', '');
    let lookupUrl = '';
    globalThis.fetch = vi.fn(async (url) => {
      lookupUrl = String(url);
      return jsonResponse({ error: { message: 'INVALID_ID_TOKEN' } }, 400);
    });
    const res = createMockRes();

    await aiChatHandler(
      { method: 'POST', headers: { authorization: 'Bearer bad-token' }, body: {} },
      res
    );

    expect(res.statusCode).toBe(401);
    expect(lookupUrl).toContain('identitytoolkit.googleapis.com/v1/accounts:lookup?key=');
  });

  it('memakai FIREBASE_WEB_API_KEY dari env jika dikonfigurasi', async () => {
    vi.stubEnv('FIREBASE_WEB_API_KEY', 'custom-env-key');
    let lookupUrl = '';
    globalThis.fetch = vi.fn(async (url) => {
      lookupUrl = String(url);
      return jsonResponse({ error: { message: 'INVALID_ID_TOKEN' } }, 400);
    });
    const res = createMockRes();

    await aiChatHandler(
      { method: 'POST', headers: { authorization: 'Bearer token' }, body: {} },
      res
    );

    expect(res.statusCode).toBe(401);
    expect(lookupUrl).toContain('key=custom-env-key');
  });

  it('menyisipkan konteks yang sudah tersanitasi ke system instruction Gemini', async () => {
    vi.stubEnv('FIREBASE_WEB_API_KEY', 'test-key');
    vi.stubEnv('GEMINI_API_KEY', 'gemini-key');
    let geminiBody = null;

    globalThis.fetch = vi.fn(async (url, options = {}) => {
      const target = String(url);
      if (target.includes('identitytoolkit')) {
        return jsonResponse({ users: [{ localId: 'uid-sanitize', displayName: 'Nama\nBaris' }] });
      }
      if (target.includes('generativelanguage')) {
        geminiBody = JSON.parse(options.body);
        return jsonResponse({ candidates: [{ content: { parts: [{ text: 'Halo!' }] } }] });
      }
      throw new Error(`Unexpected fetch: ${target}`);
    });

    const res = createMockRes();
    await aiChatHandler(
      {
        method: 'POST',
        headers: { authorization: 'Bearer token' },
        body: {
          messages: [{ role: 'user', text: 'Halo' }],
          userContext: {
            targetLevel: 'SMP\nINJECT',
            targetCompetitions: Array.from({ length: 12 }, (_, i) => `Kompetisi ${i}\n`),
            currentPath: '/paket-soal/' + 'a'.repeat(300)
          }
        }
      },
      res
    );

    expect(res.statusCode).toBe(200);
    const instruction = geminiBody.systemInstruction.parts[0].text;
    expect(instruction).toContain('nama="Nama Baris"');
    expect(instruction).toContain('jenjang="SMP INJECT"');
    expect(instruction.match(/Kompetisi/g)).toHaveLength(8);
    const pathValue = instruction.match(/halamanSaatIni="([^"]*)"/)?.[1] || '';
    expect(pathValue).not.toContain('\n');
    expect(pathValue.length).toBeLessThanOrEqual(120);
  });

  it('buildAiSystemInstruction menyertakan pagar Socratic, halaman aktif, dan rumus relevan', () => {
    const formulaMatches = retrieveFormulaContext('rumus energi kinetik', catalog, 4);
    const instr = buildAiSystemInstruction({
      catalog,
      matches: [],
      formulaMatches,
      userContext: {
        targetLevel: 'SMP',
        currentPath: '/paket-soal/olimpiade-eko/ieo-2026-open-questions',
        pageTitle: 'IEO 2026 Economics & Finance Open Questions\nExtra',
        pageTopic: 'Mikroekonomi dan keuangan',
        pageExcerpt: 'Country B inverse demand is P = 100 - Q.'
      },
      displayName: 'Budi'
    });
    expect(instr).toContain('nama="Budi"');
    expect(instr).toContain('jenjang="SMP"');
    expect(instr).toContain('JANGAN langsung memberi jawaban akhir');
    expect(instr).toContain('Socratic');
    expect(instr).toContain('HALAMAN AKTIF PELAJAR:');
    expect(instr).toContain('Country B inverse demand is P = 100 - Q.');
    expect(instr).toContain('RUMUS RELEVAN DI PORTAL:');
    expect(instr).toMatch(/E_k/);
  });

  it('mencegah false positive fuzzy "inverse" -> Biologi serta menemukan rumus langsung & memfilter rekomendasi', () => {
    const invMatches = retrieveCatalogContext(
      'Inverse demand tu apa',
      catalog,
      { currentPath: '/paket-soal/olimpiade-eko/ieo-2026-open-questions' },
      8
    );
    expect(invMatches.some((m) => /mendel|biologi/i.test(`${m.title} ${m.path}`))).toBe(false);
    expect(shouldShowRecommendations('Inverse demand tu apa', invMatches)).toBe(false);

    const kineticFormulas = retrieveFormulaContext('rumus energi kinetik', catalog, 5);
    expect(kineticFormulas.length).toBeGreaterThan(0);
    expect(kineticFormulas.some((f) => /E_k/.test(f.formula))).toBe(true);
    expect(shouldShowRecommendations('rumus energi kinetik', retrieveCatalogContext('rumus energi kinetik', catalog, {}, 8))).toBe(false);

    const pythFormulas = retrieveFormulaContext('rumus phytagoras', catalog, 5);
    expect(pythFormulas.length).toBeGreaterThan(0);
    expect(pythFormulas.some((f) => /a\^2 \+ b\^2/.test(f.formula))).toBe(true);

    const osnMatches = retrieveCatalogContext('OSN fisika SMP', catalog, { targetLevel: 'SMP' }, 8);
    expect(shouldShowRecommendations('OSN fisika SMP', osnMatches)).toBe(true);

    const fallbackFormula = buildFallbackReply('rumus energi kinetik', osnMatches, {}, kineticFormulas);
    expect(fallbackFormula).toContain('Berikut rumus relevan dari bank materi Duta e-dukasi:');
    expect(fallbackFormula).toContain('$E_k');
  });

  it('memakai gemini-4-hydrogen sebagai model utama, mengirim thinkingConfig low, dan menyaring part thought', async () => {
    vi.stubEnv('FIREBASE_WEB_API_KEY', 'test-key');
    vi.stubEnv('GEMINI_API_KEY', 'gemini-key');
    let calledUrl = '';
    let calledBody = null;

    globalThis.fetch = vi.fn(async (url, options = {}) => {
      const target = String(url);
      if (target.includes('identitytoolkit')) {
        return jsonResponse({ users: [{ localId: 'uid-hydrogen', displayName: 'Tester' }] });
      }
      if (target.includes('generativelanguage')) {
        calledUrl = target;
        calledBody = JSON.parse(options.body);
        return jsonResponse({
          candidates: [
            {
              content: {
                parts: [
                  { thought: true, text: 'Internal thinking...' },
                  { text: 'Fungsi inverse demand menulis $P = a - bQ$.' }
                ]
              }
            }
          ]
        });
      }
      throw new Error(`Unexpected fetch: ${target}`);
    });

    const res = createMockRes();
    await aiChatHandler(
      {
        method: 'POST',
        headers: { authorization: 'Bearer token' },
        body: {
          messages: [{ role: 'user', text: 'Inverse demand tu apa' }],
          userContext: {
            currentPath: '/paket-soal/olimpiade-eko/ieo-2026-open-questions',
            pageTitle: 'IEO 2026 Economics & Finance Open Questions',
            pageExcerpt: 'Country B inverse demand is P = 100 - Q.'
          }
        }
      },
      res
    );

    expect(res.statusCode).toBe(200);
    expect(calledUrl).toContain('/models/gemini-4-hydrogen:generateContent');
    expect(calledBody.generationConfig.thinkingConfig).toEqual({ thinkingLevel: 'low' });
    expect(res.body.mode).toBe('gemini');
    expect(res.body.model).toBe('gemini-4-hydrogen');
    expect(res.body.reply).toBe('Fungsi inverse demand menulis $P = a - bQ$.');
    expect(res.body.recommendations).toEqual([]);
  });

  it('fallback otomatis ke gemini-3.5-flash-lite ketika gemini-4-hydrogen terkena 429', async () => {
    vi.stubEnv('FIREBASE_WEB_API_KEY', 'test-key');
    vi.stubEnv('GEMINI_API_KEY', 'gemini-key');
    const calledModels = [];

    globalThis.fetch = vi.fn(async (url) => {
      const target = String(url);
      if (target.includes('identitytoolkit')) {
        return jsonResponse({ users: [{ localId: 'uid-fb', displayName: 'Tester' }] });
      }
      if (target.includes('generativelanguage')) {
        const model = target.match(/\/models\/([^:]+):generateContent/)?.[1] || '';
        calledModels.push(model);
        if (model === 'gemini-4-hydrogen') {
          return jsonResponse({ error: { message: 'Resource exhausted' } }, 429);
        }
        return jsonResponse({
          candidates: [{ content: { parts: [{ text: 'Jawaban dari cadangan.' }] } }]
        });
      }
      throw new Error(`Unexpected fetch: ${target}`);
    });

    const res = createMockRes();
    await aiChatHandler(
      {
        method: 'POST',
        headers: { authorization: 'Bearer token' },
        body: {
          messages: [{ role: 'user', text: 'Carikan latihan OSN Fisika SMP' }],
          userContext: { currentPath: '/paket-soal/fisika/kinematika-1-lanjutan' }
        }
      },
      res
    );

    expect(res.statusCode).toBe(200);
    expect(calledModels).toEqual(['gemini-4-hydrogen', 'gemini-3.5-flash-lite']);
    expect(res.body.mode).toBe('gemini');
    expect(res.body.model).toBe('gemini-3.5-flash-lite');
    expect(res.body.recommendations.length).toBeGreaterThan(0);
  });

  it('melewati model yang gagal selama cooldown lalu memakai cadangan', async () => {
    __resetAiModelState();
    vi.stubEnv('FIREBASE_WEB_API_KEY', 'test-key');
    vi.stubEnv('GEMINI_API_KEY', 'gemini-key');
    const calledModels = [];

    globalThis.fetch = vi.fn(async (url) => {
      const target = String(url);
      if (target.includes('identitytoolkit')) {
        return jsonResponse({ users: [{ localId: 'uid-cooldown' }] });
      }
      if (target.includes('generativelanguage')) {
        const model = target.match(/\/models\/([^:]+):generateContent/)?.[1] || '';
        calledModels.push(model);
        if (model === 'gemini-4-hydrogen') {
          return jsonResponse({ error: { message: 'Resource exhausted' } }, 429);
        }
        return jsonResponse({ candidates: [{ content: { parts: [{ text: 'Jawaban cadangan.' }] } }] });
      }
      throw new Error(`Unexpected fetch: ${target}`);
    });

    const run = async () => {
      const res = createMockRes();
      await aiChatHandler(
        {
          method: 'POST',
          headers: { authorization: 'Bearer token' },
          body: {
            messages: [{ role: 'user', text: 'Carikan latihan OSN Fisika SMP' }],
            userContext: { currentPath: '/paket-soal/fisika/kinematika-1-lanjutan' }
          }
        },
        res
      );
      return res.body.model;
    };

    expect(await run()).toBe('gemini-3.5-flash-lite');
    expect(calledModels).toEqual(['gemini-4-hydrogen', 'gemini-3.5-flash-lite']);

    calledModels.length = 0;
    expect(await run()).toBe('gemini-3.5-flash-lite');
    expect(calledModels).toEqual(['gemini-3.5-flash-lite']);
  });

  it('GEMINI_MODEL=gemini-4-hydrogen tidak mematikan routing sederhana', async () => {
    __resetAiModelState();
    vi.stubEnv('FIREBASE_WEB_API_KEY', 'test-key');
    vi.stubEnv('GEMINI_API_KEY', 'gemini-key');
    vi.stubEnv('GEMINI_MODEL', 'gemini-4-hydrogen');
    const calledModels = [];

    globalThis.fetch = vi.fn(async (url) => {
      const target = String(url);
      if (target.includes('identitytoolkit')) {
        return jsonResponse({ users: [{ localId: 'uid-env' }] });
      }
      if (target.includes('generativelanguage')) {
        const model = target.match(/\/models\/([^:]+):generateContent/)?.[1] || '';
        calledModels.push(model);
        return jsonResponse({ candidates: [{ content: { parts: [{ text: 'Jawaban.' }] } }] });
      }
      throw new Error(`Unexpected fetch: ${target}`);
    });

    const res = createMockRes();
    await aiChatHandler(
      {
        method: 'POST',
        headers: { authorization: 'Bearer token' },
        body: { messages: [{ role: 'user', text: 'Apa itu energi kinetik?' }] }
      },
      res
    );

    expect(res.body.model).toBe('gemini-3.5-flash-lite');
    expect(calledModels).toEqual(['gemini-3.5-flash-lite']);
  });

  it('merutekan pertanyaan konsep ke Lite dan soal paket ke Hydrogen', async () => {
    __resetAiModelState();
    vi.stubEnv('FIREBASE_WEB_API_KEY', 'test-key');
    vi.stubEnv('GEMINI_API_KEY', 'gemini-key');
    const calledModels = [];

    globalThis.fetch = vi.fn(async (url) => {
      const target = String(url);
      if (target.includes('identitytoolkit')) {
        return jsonResponse({ users: [{ localId: 'uid-route' }] });
      }
      if (target.includes('generativelanguage')) {
        const model = target.match(/\/models\/([^:]+):generateContent/)?.[1] || '';
        calledModels.push(model);
        return jsonResponse({ candidates: [{ content: { parts: [{ text: 'Jawaban.' }] } }] });
      }
      throw new Error(`Unexpected fetch: ${target}`);
    });

    const run = async (body) => {
      const res = createMockRes();
      await aiChatHandler(
        { method: 'POST', headers: { authorization: 'Bearer token' }, body },
        res
      );
      return res.body.model;
    };

    expect(await run({ messages: [{ role: 'user', text: 'Apa itu energi kinetik?' }] }))
      .toBe('gemini-3.5-flash-lite');
    calledModels.length = 0;
    expect(await run({
      messages: [{ role: 'user', text: 'Jelaskan langkah 1(b) soal ini' }],
      userContext: { currentPath: '/paket-soal/fisika/kinematika-1-lanjutan' }
    })).toBe('gemini-4-hydrogen');
    expect(calledModels).toEqual(['gemini-4-hydrogen']);
  });
});
