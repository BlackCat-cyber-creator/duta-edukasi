import { describe, it, expect } from 'vitest';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import handler from '../api/mcp.js';
import {
  CONTENT_LICENSE,
  McpToolError,
  MCP_SERVER_NAME,
  MCP_SERVER_VERSION,
  SITE_URL,
  getChapter,
  getFormula,
  getPracticeItems,
  handleMcpWebRequest,
  listCurriculum,
  listPapers,
  searchCurriculum
} from '../api/_dutaMcp.js';

const FORBIDDEN_KEYS = new Set([
  'answer',
  'answerNumeric',
  'solution',
  'bestSolution',
  'conceptualSolution',
  'rubric',
  'principle',
  'correctAnswer'
]);

const PRIVATE_PREFIXES = ['/akun', '/kelas', '/teacher', '/quest', '/worksheet', '/solution', '/api', '/app.html'];
const EXPECTED_TOOLS = [
  'search_curriculum',
  'get_chapter',
  'get_formula',
  'list_curriculum',
  'list_papers',
  'get_practice_items'
];

function collectForbiddenKeys(value, path = '$', found = []) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => collectForbiddenKeys(item, `${path}[${index}]`, found));
    return found;
  }
  if (!value || typeof value !== 'object') return found;
  for (const [key, child] of Object.entries(value)) {
    if (FORBIDDEN_KEYS.has(key)) found.push(`${path}.${key}`);
    collectForbiddenKeys(child, `${path}.${key}`, found);
  }
  return found;
}

function collectPublicUrls(value, found = []) {
  if (Array.isArray(value)) {
    value.forEach((item) => collectPublicUrls(item, found));
    return found;
  }
  if (!value || typeof value !== 'object') return found;
  for (const [key, child] of Object.entries(value)) {
    if ((key === 'url' || key === 'path') && typeof child === 'string') {
      found.push({ key, value: child });
    }
    collectPublicUrls(child, found);
  }
  return found;
}

function collectCitations(value, found = []) {
  if (Array.isArray(value)) {
    value.forEach((item) => collectCitations(item, found));
    return found;
  }
  if (!value || typeof value !== 'object') return found;
  for (const [key, child] of Object.entries(value)) {
    if (key === 'citation' && typeof child === 'string') found.push(child);
    if (key === 'url' && typeof child === 'string') found.push(child);
    collectCitations(child, found);
  }
  return found;
}

function assertStudentSafe(payload) {
  expect(collectForbiddenKeys(payload)).toEqual([]);
  const serialized = JSON.stringify(payload);
  expect(serialized).not.toMatch(/\*\*(Jawaban|Answer|Rubrik|Rubric|Solution):\*\*/i);
  for (const { key, value } of collectPublicUrls(payload)) {
    let pathname = value;
    if (key === 'url') {
      expect(value === SITE_URL || value.startsWith(`${SITE_URL}/`), `URL harus kanonik: ${value}`).toBe(true);
      pathname = new URL(value).pathname;
    } else {
      expect(value.startsWith('/'), `${key} harus path publik: ${value}`).toBe(true);
    }
    for (const prefix of PRIVATE_PREFIXES) {
      expect(pathname === prefix || pathname.startsWith(`${prefix}/`), `${key} tidak boleh privat: ${value}`).toBe(false);
    }
  }
}

function assertCanonicalCitations(payload) {
  for (const { key, value } of collectPublicUrls(payload)) {
    if (key === 'url') {
      expect(value === SITE_URL || value.startsWith(`${SITE_URL}/`), `URL harus kanonik: ${value}`).toBe(true);
    }
  }
  for (const citation of collectCitations(payload)) {
    if (citation.startsWith('http')) {
      expect(citation.startsWith(SITE_URL)).toBe(true);
    } else {
      expect(citation).toContain('Duta e-dukasi');
      expect(citation).toContain(SITE_URL);
    }
  }
}

function parseToolText(result) {
  expect(result?.content?.[0]?.type).toBe('text');
  return JSON.parse(result.content[0].text);
}

async function postRpc(payload, extraHeaders = {}) {
  const headers = {
    'content-type': 'application/json',
    accept: 'application/json, text/event-stream',
    ...extraHeaders
  };
  const res = await handleMcpWebRequest(new Request(`${SITE_URL}/mcp`, {
    method: 'POST',
    headers,
    body: typeof payload === 'string' ? payload : JSON.stringify(payload)
  }));
  const text = await res.text();
  let data = null;
  try { data = JSON.parse(text); } catch { data = null; }
  return { res, text, data };
}

function createMockRes() {
  const headers = {};
  const res = {
    statusCode: 200,
    headers,
    body: null,
    ended: false,
    setHeader: (key, value) => { headers[String(key).toLowerCase()] = value; },
    end: (payload) => {
      res.body = payload;
      res.ended = true;
    }
  };
  return res;
}

describe('MCP tools: konten publik student-safe', () => {
  it('search_curriculum menemukan hukum Newton dan mematuhi filter', () => {
    const result = searchCurriculum({ query: 'hukum newton', subject: 'Fisika', grade: 11, limit: 4 });
    expect(result.count).toBeGreaterThan(0);
    expect(result.count).toBeLessThanOrEqual(4);
    expect(result.results.some((r) => /hukum newton/i.test(`${r.title} ${r.heading} ${r.snippet}`))).toBe(true);
    for (const item of result.results) {
      expect(item.subject.toLowerCase()).toContain('fisika');
      expect(Number(item.grade)).toBe(11);
      expect(item.citation).toContain('Duta e-dukasi');
      expect(item.citation).toContain(SITE_URL);
      expect(item.license).toBe(CONTENT_LICENSE);
      expect(item.url.startsWith(SITE_URL)).toBe(true);
    }
    assertStudentSafe(result);
    assertCanonicalCitations(result);
  });

  it('search_curriculum menemukan pecahan kelas 4 lewat filter grade dan membatasi limit', () => {
    const result = searchCurriculum({ query: 'pecahan', grade: 4, limit: 2 });
    expect(result.count).toBeGreaterThan(0);
    expect(result.count).toBeLessThanOrEqual(2);
    expect(result.results.every((r) => Number(r.grade) === 4)).toBe(true);
    expect(result.results.some((r) => r.path.startsWith('/matematika/kelas-4/'))).toBe(true);
    assertStudentSafe(result);
    assertCanonicalCitations(result);
  });

  it('search_curriculum tetap menemukan hasil ketika filter subject/grade/level spesifik (pre-filter)', () => {
    const stat11 = searchCurriculum({ query: 'statistika', subject: 'Matematika', grade: 11 });
    expect(stat11.count).toBeGreaterThanOrEqual(1);
    expect(stat11.results.some((r) => r.path === '/matematika/kelas-11/bab3-statistika-bivariat')).toBe(true);
    assertStudentSafe(stat11);

    const bio12 = searchCurriculum({ query: 'energi', subject: 'Biologi', grade: 12 });
    expect(bio12.count).toBeGreaterThanOrEqual(1);
    expect(bio12.results.every((r) => r.subject === 'Biologi' && Number(r.grade) === 12)).toBe(true);
    assertStudentSafe(bio12);
  });

  it('get_chapter menerima ID maupun path publik dan menolak path privat', () => {
    const byId = getChapter({ chapter: 'ipa7-bab4-gerak-dan-gaya' });
    const byPath = getChapter({ chapter: '/ipa/kelas-7/bab4-gerak-dan-gaya' });
    expect(byId.chapter.id).toBe('ipa7-bab4-gerak-dan-gaya');
    expect(byPath.chapter.id).toBe(byId.chapter.id);
    expect(byId.sectionCount).toBeGreaterThan(5);
    expect(byId.sections.some((s) => s.heading === 'Rumus Kunci')).toBe(true);
    expect(byId.sections.some((s) => /Latihan Soal/.test(s.heading))).toBe(true);
    expect(byId.chapter.citation).toContain('Duta e-dukasi');
    assertStudentSafe(byId);
    assertCanonicalCitations(byId);

    expect(() => getChapter({ chapter: 'bab-yang-tidak-ada' })).toThrow(McpToolError);
    expect(() => getChapter({ chapter: '/kelas/rahasia' })).toThrow(McpToolError);
    expect(() => getChapter({ chapter: '/solution/abc' })).toThrow(McpToolError);
    for (const privatePath of ['/api/ai-chat', '/api/mcp', '/api/', '/app.html']) {
      try {
        getChapter({ chapter: privatePath });
        throw new Error(`Expected INVALID_PATH for ${privatePath}`);
      } catch (err) {
        expect(err).toBeInstanceOf(McpToolError);
        expect(err.code).toBe('INVALID_PATH');
      }
    }
  });

  it('get_chapter AMC memakai modul AMC yang benar', () => {
    const result = getChapter({ chapter: '/olimpiade/amc-8/ch1-permutations' });
    expect(result.chapter.type).toBe('amc');
    expect(result.chapter.subject).toContain('AMC 8');
    expect(result.sections.length).toBeGreaterThan(0);
    assertStudentSafe(result);
    assertCanonicalCitations(result);
  });

  it('get_formula mencari rumus based on topic dan mendukung browse terfilter', () => {
    const queryResult = getFormula({ query: 'energi kinetik', limit: 3 });
    expect(queryResult.count).toBeGreaterThan(0);
    expect(queryResult.count).toBeLessThanOrEqual(3);
    expect(queryResult.results.some((f) => /E_k|energi/i.test(`${f.label} ${f.latex}`))).toBe(true);
    for (const formula of queryResult.results) {
      expect(formula.latex.length).toBeGreaterThan(3);
      expect(formula.citation).toContain('Duta e-dukasi');
      expect(formula.url.startsWith(SITE_URL)).toBe(true);
    }
    assertStudentSafe(queryResult);
    assertCanonicalCitations(queryResult);

    const browse = getFormula({ subject: 'Fisika', level: 'SMA', limit: 5 });
    expect(browse.count).toBeGreaterThan(0);
    for (const formula of browse.results) {
      expect(formula.subject).toBe('Fisika');
      expect(formula.level).toBe('SMA');
    }

    const bioEnergy = getFormula({ query: 'energi', subject: 'Biologi' });
    expect(bioEnergy.count).toBeGreaterThanOrEqual(1);
    expect(bioEnergy.results.every((f) => f.subject === 'Biologi')).toBe(true);
    expect(() => getFormula({})).toThrow(McpToolError);
  });

  it('list_curriculum memetakan bab per mapel dan kelas', () => {
    const result = listCurriculum({ subject: 'Matematika', grade: 8, limit: 200 });
    expect(result.total).toBeGreaterThan(0);
    expect(result.truncated).toBe(false);
    for (const item of result.results) {
      expect(item.subject).toBe('Matematika');
      expect(item.grade).toBe(8);
      expect(item.path.startsWith('/matematika/kelas-8/')).toBe(true);
      expect(item.citation).toContain('Duta e-dukasi');
    }
    const limited = listCurriculum({ limit: 3 });
    expect(limited.count).toBe(3);
    expect(limited.truncated).toBe(true);
    assertStudentSafe(result);
    assertCanonicalCitations(result);
  });

  it('list_papers memfilter metadata dan mendukung paginasi tanpa duplikat', () => {
    const first = listPapers({ subject: 'Fisika', grade: 10, limit: 2, offset: 0 });
    const second = listPapers({ subject: 'Fisika', grade: 10, limit: 2, offset: 2 });
    expect(first.count).toBe(2);
    expect(first.total).toBeGreaterThanOrEqual(4);
    expect(first.hasMore).toBe(true);
    expect(second.count).toBeGreaterThan(0);
    const firstIds = new Set(first.results.map((p) => p.id));
    for (const paper of second.results) {
      expect(firstIds.has(paper.id)).toBe(false);
    }
    for (const paper of [...first.results, ...second.results]) {
      expect(paper.type).toBe('paper');
      expect(paper.subject).toBe('Fisika');
      expect(paper.grade).toBe(10);
      expect(paper.url.startsWith(SITE_URL)).toBe(true);
    }

    const english = listPapers({ language: 'EN', limit: 10 });
    expect(english.count).toBeGreaterThan(0);
    for (const paper of english.results) {
      expect(paper.language).toMatch(/EN/);
    }
    assertStudentSafe(first);
    assertCanonicalCitations(first);
  });

  it('get_practice_items hanya mengembalikan stem/prompt tanpa kunci, pilihan, atau rubrik', () => {
    const result = getPracticeItems({ paperId: 'fis10-kinematika2-p1', limit: 2 });
    expect(result.count).toBe(2);
    expect(result.totalQuestions).toBeGreaterThanOrEqual(3);
    expect(result.hasMore).toBe(true);
    expect(result.items[0].url).toBe(`${SITE_URL}/paket-soal/fisika/kinematika-2-paket-1#soal-1`);
    expect(result.items[0].prompts).toContain('(a)');
    expect(result.items[0].stem.length).toBeGreaterThan(20);
    expect(result.items[0].citation).toContain('Duta e-dukasi');
    assertStudentSafe(result);
    assertCanonicalCitations(result);

    const serialized = JSON.stringify(result).toLowerCase();
    expect(serialized).not.toContain('correctanswer');
    expect(serialized).not.toContain('answerkey');
    expect(serialized).not.toContain('"rubric"');
    expect(() => getPracticeItems({ paperId: 'paket-tidak-ada' })).toThrow(McpToolError);
    expect(() => getPracticeItems({ paperId: '../rahasia' })).toThrow(McpToolError);
  });

  it('semua output tools tidak membocorkan field jawaban dan hanya memakai URL publik kanonik', () => {
    const payloads = [
      searchCurriculum({ query: 'fotosintesis', limit: 8 }),
      searchCurriculum({ query: 'soal osn fisika', limit: 8 }),
      getChapter({ chapter: 'ipa7-bab4-gerak-dan-gaya' }),
      getChapter({ chapter: 'sd4-bab2-pecahan' }),
      getFormula({ query: 'teorema pythagoras', limit: 5 }),
      listCurriculum({ subject: 'Biologi', level: 'SMA', limit: 50 }),
      listPapers({ competition: 'OSN', limit: 20 }),
      getPracticeItems({ paperId: 'fis10-kinematika2-p1', limit: 5 })
    ];
    for (const payload of payloads) {
      assertStudentSafe(payload);
      assertCanonicalCitations(payload);
    }
  });
});

describe('MCP protocol: Streamable HTTP stateless', () => {
  it('initialize mengembalikan serverInfo, instructions, dan tanpa session id', async () => {
    const { res, data } = await postRpc({
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: {
        protocolVersion: '2025-06-18',
        capabilities: {},
        clientInfo: { name: 'vitest', version: '1.0.0' }
      }
    });
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toContain('application/json');
    expect(res.headers.get('mcp-session-id')).toBeNull();
    expect(res.headers.get('x-robots-tag')).toContain('noindex');
    expect(res.headers.get('access-control-allow-origin')).toBe('*');
    expect(data.result.serverInfo).toEqual({ name: MCP_SERVER_NAME, version: MCP_SERVER_VERSION });
    expect(data.result.instructions).toContain('Duta e-dukasi');
    expect(data.result.instructions).toContain('student-safe');
    expect(data.result.instructions).toContain(CONTENT_LICENSE);
  });

  it('tools/list memuat 6 tools read-only dengan annotations lengkap', async () => {
    const { res, data } = await postRpc({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} });
    expect(res.status).toBe(200);
    const tools = data.result.tools;
    expect(tools.map((t) => t.name)).toEqual(EXPECTED_TOOLS);
    for (const tool of tools) {
      expect(tool.title).toBeTruthy();
      expect(tool.description).toBeTruthy();
      expect(tool.inputSchema.type).toBe('object');
      expect(tool.annotations.readOnlyHint).toBe(true);
      expect(tool.annotations.destructiveHint).toBe(false);
      expect(tool.annotations.idempotentHint).toBe(true);
      expect(tool.annotations.openWorldHint).toBe(false);
    }
  });

  it('tools/call search_curriculum mengembalikan JSON text dan structuredContent yang sinkron', async () => {
    const { res, data } = await postRpc({
      jsonrpc: '2.0',
      id: 3,
      method: 'tools/call',
      params: {
        name: 'search_curriculum',
        arguments: { query: 'hukum newton', limit: 3 }
      }
    });
    expect(res.status).toBe(200);
    const result = data.result;
    expect(result.isError).not.toBe(true);
    const parsed = parseToolText(result);
    expect(parsed.query).toBe('hukum newton');
    expect(parsed.count).toBeGreaterThan(0);
    expect(parsed.source.citation).toContain(SITE_URL);
    expect(result.structuredContent).toEqual(parsed);
    assertStudentSafe(parsed);
    assertCanonicalCitations(parsed);
  });

  it('tools/call get_practice_items tidak membocorkan kunci lewat protocol', async () => {
    const { data } = await postRpc({
      jsonrpc: '2.0',
      id: 4,
      method: 'tools/call',
      params: {
        name: 'get_practice_items',
        arguments: { paperId: 'fis10-kinematika2-p1', limit: 1 }
      }
    });
    const parsed = parseToolText(data.result);
    expect(parsed.count).toBe(1);
    assertStudentSafe(parsed);
  });

  it('tools/call mengembalikan isError untuk bab yang tidak ada dan argumen invalid', async () => {
    const notFound = await postRpc({
      jsonrpc: '2.0',
      id: 5,
      method: 'tools/call',
      params: { name: 'get_chapter', arguments: { chapter: 'tidak-ada' } }
    });
    expect(notFound.res.status).toBe(200);
    expect(notFound.data.result.isError).toBe(true);
    expect(parseToolText(notFound.data.result).code).toBe('NOT_FOUND');

    const invalid = await postRpc({
      jsonrpc: '2.0',
      id: 6,
      method: 'tools/call',
      params: { name: 'search_curriculum', arguments: { query: 'x' } }
    });
    expect(invalid.res.status).toBe(200);
    expect(invalid.data.result.isError).toBe(true);
    expect(invalid.text).toMatch(/Input validation error/i);
  });

  it('menerima POST tanpa header Accept yang lengkap dan tetap mengembalikan JSON', async () => {
    const res = await handleMcpWebRequest(new Request(`${SITE_URL}/mcp`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 7, method: 'tools/list', params: {} })
    }));
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.result.tools).toHaveLength(EXPECTED_TOOLS.length);
  });

  it('GET, PUT, dan OPTIONS berperilaku benar untuk endpoint stateless', async () => {
    const get = await handleMcpWebRequest(new Request(`${SITE_URL}/mcp`, { method: 'GET' }));
    expect(get.status).toBe(405);
    expect(get.headers.get('allow')).toContain('POST');
    expect(get.headers.get('x-robots-tag')).toContain('noindex');
    const getBody = await get.json();
    expect(getBody.jsonrpc).toBe('2.0');
    expect(getBody.error.code).toBe(-32000);

    const put = await handleMcpWebRequest(new Request(`${SITE_URL}/mcp`, { method: 'PUT', body: '{}' }));
    expect(put.status).toBe(405);

    const options = await handleMcpWebRequest(new Request(`${SITE_URL}/mcp`, { method: 'OPTIONS' }));
    expect(options.status).toBe(204);
    expect(options.headers.get('access-control-allow-methods')).toContain('POST');
    expect(options.headers.get('access-control-allow-origin')).toBe('*');
  });

  it('JSON rusak mengembalikan respons error JSON-RPC tanpa crash', async () => {
    const { res, data } = await postRpc('{bukan json');
    expect([400, 500]).toContain(res.status);
    expect(data?.jsonrpc).toBe('2.0');
    expect(data?.error).toBeTruthy();
  });

  it('menolak body melebihi 128 KiB sebelum parsing', async () => {
    const huge = JSON.stringify({
      jsonrpc: '2.0',
      id: 99,
      method: 'tools/list',
      params: { padding: 'x'.repeat(140 * 1024) }
    });
    const { res, data } = await postRpc(huge);
    expect(res.status).toBe(413);
    expect(data?.error?.code).toBe(-32000);
  });

  it('kompatibel dengan MCP SDK Client resmi (initialize → listTools → callTool)', async () => {
    const client = new Client({ name: 'duta-vitest-client', version: '1.0.0' });
    const transport = new StreamableHTTPClientTransport(new URL(`${SITE_URL}/mcp`), {
      fetch: async (url, init) => handleMcpWebRequest(new Request(url, init))
    });
    try {
      await client.connect(transport);
      const listed = await client.listTools();
      expect(listed.tools.map((t) => t.name)).toEqual(EXPECTED_TOOLS);

      const search = await client.callTool({
        name: 'search_curriculum',
        arguments: { query: 'hukum newton', limit: 2 }
      });
      expect(search.isError).not.toBe(true);
      expect(search.structuredContent.count).toBe(2);
      expect(search.structuredContent.source.url).toBe(SITE_URL);
      assertStudentSafe(search.structuredContent);

      const chapter = await client.callTool({
        name: 'get_chapter',
        arguments: { chapter: 'sd4-bab2-pecahan' }
      });
      expect(chapter.isError).not.toBe(true);
      expect(chapter.structuredContent.sections.length).toBeGreaterThan(5);
    } finally {
      await client.close().catch(() => {});
    }
  });
});

describe('Adapter Vercel api/mcp.js', () => {
  it('meneruskan body objek (hasil parser Vercel) ke MCP dan menulis header + body', async () => {
    const res = createMockRes();
    await handler({
      method: 'POST',
      url: '/api/mcp',
      headers: {
        host: 'dutaedukasi.vercel.app',
        'x-forwarded-proto': 'https',
        'content-type': 'application/json',
        accept: 'application/json, text/event-stream',
        'content-length': '999'
      },
      body: { jsonrpc: '2.0', id: 11, method: 'tools/list', params: {} }
    }, res);

    expect(res.statusCode).toBe(200);
    expect(res.ended).toBe(true);
    expect(res.headers['content-type']).toContain('application/json');
    expect(res.headers['cache-control']).toBe('no-store');
    expect(res.headers['x-robots-tag']).toContain('noindex');
    const data = JSON.parse(Buffer.from(res.body).toString('utf8'));
    expect(data.id).toBe(11);
    expect(data.result.tools.map((t) => t.name)).toEqual(EXPECTED_TOOLS);
  });

  it('menangani GET dan body string dengan benar', async () => {
    const getRes = createMockRes();
    await handler({
      method: 'GET',
      url: '/mcp',
      headers: { host: 'dutaedukasi.vercel.app' }
    }, getRes);
    expect(getRes.statusCode).toBe(405);
    const getBody = JSON.parse(Buffer.from(getRes.body).toString('utf8'));
    expect(getBody.error.code).toBe(-32000);

    const postRes = createMockRes();
    await handler({
      method: 'POST',
      url: '/api/mcp?x=1',
      headers: {
        host: 'preview.example.vercel.app',
        'x-forwarded-host': 'dutaedukasi.vercel.app',
        'x-forwarded-proto': 'https',
        'content-type': 'application/json',
        accept: 'application/json, text/event-stream'
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 12,
        method: 'tools/call',
        params: { name: 'get_formula', arguments: { query: 'energi kinetik', limit: 1 } }
      })
    }, postRes);
    expect(postRes.statusCode).toBe(200);
    const data = JSON.parse(Buffer.from(postRes.body).toString('utf8'));
    expect(data.id).toBe(12);
    const parsed = JSON.parse(data.result.content[0].text);
    expect(parsed.count).toBe(1);
    expect(parsed.results[0].url.startsWith(SITE_URL)).toBe(true);
  });
});
