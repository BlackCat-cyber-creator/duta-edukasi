import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import fs from 'fs';
import path from 'path';
import {
  CONTENT_LICENSE,
  MCP_SERVER_NAME,
  MCP_SERVER_VERSION,
  SITE_URL,
  handleMcpWebRequest
} from '../api/_dutaMcp.js';
import { AI_REST_ACTIONS, createAiRestHandler, runAiRest } from '../api/_aiRest.js';
import searchHandler from '../api/ai/search.js';
import chapterHandler from '../api/ai/chapter.js';
import formulaHandler from '../api/ai/formula.js';
import curriculumHandler from '../api/ai/curriculum.js';
import papersHandler from '../api/ai/papers.js';
import practiceItemsHandler from '../api/ai/practice-items.js';
import { AiGuidePage } from '../src/components/AiGuidePage.jsx';
import { AI_GUIDE_META } from '../src/utils/seoMeta.js';
import {
  AI_GUIDE_ENDPOINTS,
  AI_GUIDE_LAYERS,
  AI_GUIDE_REST,
  AI_GUIDE_RULES,
  AI_GUIDE_TOOLS
} from '../src/data/aiGuide.js';

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const OPENAPI_PATH = path.join(ROOT, 'public/openapi.json');
const SERVER_CARD_PATH = path.join(ROOT, 'public/.well-known/mcp/server-card.json');
const openapi = JSON.parse(fs.readFileSync(OPENAPI_PATH, 'utf8'));
const serverCard = JSON.parse(fs.readFileSync(SERVER_CARD_PATH, 'utf8'));

const EXPECTED_PATHS = [
  '/api/ai/search',
  '/api/ai/chapter',
  '/api/ai/formula',
  '/api/ai/curriculum',
  '/api/ai/papers',
  '/api/ai/practice-items'
];
const EXPECTED_TOOLS = [
  'search_curriculum',
  'get_chapter',
  'get_formula',
  'list_curriculum',
  'list_papers',
  'get_practice_items'
];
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

function collectForbiddenKeys(value, found = []) {
  if (Array.isArray(value)) {
    value.forEach((item) => collectForbiddenKeys(item, found));
    return found;
  }
  if (!value || typeof value !== 'object') return found;
  for (const [key, child] of Object.entries(value)) {
    if (FORBIDDEN_KEYS.has(key)) found.push(key);
    collectForbiddenKeys(child, found);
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
    if ((key === 'url' || key === 'path') && typeof child === 'string') found.push({ key, value: child });
    collectPublicUrls(child, found);
  }
  return found;
}

function assertStudentSafe(payload) {
  expect(collectForbiddenKeys(payload)).toEqual([]);
  expect(JSON.stringify(payload)).not.toMatch(/\*\*(Jawaban|Answer|Rubrik|Rubric|Solution):\*\*/i);
  for (const { key, value } of collectPublicUrls(payload)) {
    let pathname = value;
    if (key === 'url') {
      expect(value === SITE_URL || value.startsWith(`${SITE_URL}/`), `URL harus kanonik: ${value}`).toBe(true);
      pathname = new URL(value).pathname;
    } else {
      expect(value.startsWith('/'), `path harus relatif: ${value}`).toBe(true);
    }
    for (const prefix of PRIVATE_PREFIXES) {
      expect(pathname === prefix || pathname.startsWith(`${prefix}/`), `tidak boleh privat: ${value}`).toBe(false);
    }
  }
}

async function mcpRequest(method, params = {}) {
  const res = await handleMcpWebRequest(new Request(`${SITE_URL}/mcp`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params })
  }));
  return res.json();
}

function createMockRes() {
  const headers = {};
  const res = {
    statusCode: 200,
    headers,
    body: '',
    setHeader: (key, value) => { headers[String(key).toLowerCase()] = value; },
    end: (payload = '') => { res.body = payload; }
  };
  return res;
}

describe('OpenAPI 3.1 discovery', () => {
  it('memiliki metadata, server, lisensi, dan 6 path REST yang sesuai handler', () => {
    expect(openapi.openapi).toBe('3.1.0');
    expect(openapi.info.title).toContain('Duta e-dukasi');
    expect(openapi.info.version).toBe(MCP_SERVER_VERSION);
    expect(openapi.servers[0].url).toBe(SITE_URL);
    expect(openapi.security).toEqual([]);
    expect(openapi.info.license.identifier).toBe('CC-BY-4.0');
    expect(openapi.externalDocs.url).toBe(`${SITE_URL}/untuk-ai`);
    expect(openapi['x-mcp-endpoint']).toBe(`${SITE_URL}/mcp`);
    expect(openapi['x-mcp-server-card']).toBe(`${SITE_URL}/.well-known/mcp/server-card.json`);
    expect(Object.keys(openapi.paths)).toEqual(EXPECTED_PATHS);
    expect(openapi.paths['/api/ai/search'].get['x-mcp-tool']).toBe('search_curriculum');
    expect(openapi.paths['/api/ai/practice-items'].get['x-mcp-tool']).toBe('get_practice_items');
  });

  it('setiap operasi punya operationId unik, parameter, respons 200/400, dan file handler nyata', () => {
    const operationIds = new Set();
    const paths = Object.keys(openapi.paths);
    expect(paths).toEqual(AI_GUIDE_REST.map((item) => item.path));
    for (const apiPath of paths) {
      const op = openapi.paths[apiPath]?.get;
      expect(op, apiPath).toBeTruthy();
      expect(op.operationId, apiPath).toBeTruthy();
      expect(operationIds.has(op.operationId), `duplicate ${op.operationId}`).toBe(false);
      operationIds.add(op.operationId);
      expect(op.summary, apiPath).toBeTruthy();
      expect(op.description, apiPath).toBeTruthy();
      expect(Array.isArray(op.parameters), apiPath).toBe(true);
      expect(op.responses['200'], apiPath).toBeTruthy();
      expect(op.responses['400'], apiPath).toBeTruthy();
      expect(op.responses['500'], apiPath).toBeTruthy();
      expect(EXPECTED_TOOLS).toContain(op['x-mcp-tool']);
      for (const param of op.parameters) {
        expect(param.in).toBe('query');
        expect(param.name).toBeTruthy();
        expect(param.schema).toBeTruthy();
        expect(typeof param.description).toBe('string');
      }
      const action = apiPath.split('/').pop();
      expect(AI_REST_ACTIONS[action], `missing action ${action}`).toBeTruthy();
      const file = action === 'practice-items' ? 'practice-items.js' : `${action}.js`;
      expect(fs.existsSync(path.join(ROOT, 'api/ai', file)), `missing api/ai/${file}`).toBe(true);
    }
    expect(operationIds.size).toBe(EXPECTED_PATHS.length);
    for (const [apiPath, op] of Object.entries(openapi.paths)) {
      for (const requiredParam of ['query', 'chapter', 'paperId']) {
        if (apiPath.includes('practice-items') && requiredParam === 'paperId') {
          expect(op.get.parameters.find((p) => p.name === 'paperId')?.required).toBe(true);
        }
      }
    }
  });

  it('skema komponen tidak mendefinisikan field jawaban/rubrik terlarang', () => {
    expect(collectForbiddenKeys(openapi.components.schemas)).toEqual([]);
  });
});

describe('MCP server card discovery', () => {
  it('cocok persis dengan initialize dan tools/list dari server MCP', async () => {
    const init = await mcpRequest('initialize', {
      protocolVersion: '2025-06-18',
      capabilities: {},
      clientInfo: { name: 'vitest-discovery', version: '1.0.0' }
    });
    const listed = await mcpRequest('tools/list');
    expect(serverCard.serverInfo).toEqual(init.result.serverInfo);
    expect(serverCard.serverInfo).toEqual({ name: MCP_SERVER_NAME, version: MCP_SERVER_VERSION });
    expect(serverCard.tools).toEqual(listed.result.tools);
    expect(serverCard.tools.map((tool) => tool.name)).toEqual(EXPECTED_TOOLS);
    expect(serverCard.transport).toEqual({
      type: 'streamable-http',
      url: `${SITE_URL}/mcp`,
      stateless: true,
      jsonResponse: true
    });
    expect(serverCard.authentication).toEqual({ required: false, schemes: [] });
    expect(serverCard.homepage).toBe(`${SITE_URL}/untuk-ai`);
    expect(serverCard.documentation).toBe(`${SITE_URL}/untuk-ai`);
    expect(serverCard.license).toBe(CONTENT_LICENSE);
    expect(serverCard.resources).toEqual([]);
    expect(serverCard.prompts).toEqual([]);
    expect(serverCard.configSchema).toEqual({ type: 'object', properties: {} });
  });

  it('tools MCP di panduan /untuk-ai sinkron dengan server card', () => {
    expect(AI_GUIDE_TOOLS.map((tool) => tool.name)).toEqual(serverCard.tools.map((tool) => tool.name));
    for (const tool of AI_GUIDE_TOOLS) {
      expect(tool.title).toBeTruthy();
      expect(tool.description).toBeTruthy();
      expect(tool.args).toBeTruthy();
    }
  });
});

describe('REST /api/ai/* (student-safe, sama dengan MCP)', () => {
  const cases = [
    ['search', 'query=hukum%20newton&subject=Fisika&grade=11&limit=2'],
    ['chapter', 'chapter=sd4-bab2-pecahan'],
    ['formula', 'query=energi%20kinetik&limit=2'],
    ['curriculum', 'subject=Matematika&grade=8'],
    ['papers', 'subject=Fisika&grade=10&limit=2'],
    ['practice-items', 'paperId=fis10-kinematika2-p1&limit=2']
  ];

  for (const [action, query] of cases) {
    it(`${action} mengembalikan 200 + payload student-safe + sitasi kanonik`, () => {
      const { status, body } = runAiRest(action, new URLSearchParams(query));
      expect(status).toBe(200);
      expect(body.source.url).toBe(SITE_URL);
      expect(body.source.license).toBe(CONTENT_LICENSE);
      assertStudentSafe(body);
      if (action === 'search') {
        expect(body.count).toBe(2);
        expect(body.results.every((r) => r.subject === 'Fisika' && Number(r.grade) === 11)).toBe(true);
        expect(body.results[0].citation).toContain('Duta e-dukasi');
      }
      if (action === 'chapter') {
        expect(body.chapter.title).toContain('Pecahan');
        expect(body.sections.length).toBeGreaterThan(5);
      }
      if (action === 'formula') {
        expect(body.count).toBe(2);
        expect(body.results.every((f) => f.latex && f.citation && f.license === CONTENT_LICENSE)).toBe(true);
      }
      if (action === 'curriculum') {
        expect(body.total).toBeGreaterThan(0);
        expect(body.results.every((c) => c.subject === 'Matematika' && c.grade === 8)).toBe(true);
      }
      if (action === 'papers') {
        expect(body.count).toBe(2);
        expect(body.results.every((p) => p.type === 'paper' && p.subject === 'Fisika' && p.grade === 10)).toBe(true);
      }
      if (action === 'practice-items') {
        expect(body.count).toBe(2);
        expect(body.items[0].prompts).toContain('(a)');
        expect(body.items[0].url).toContain('#soal-1');
      }
    });
  }

  it('mendukung alias parameter q, path, paper_id, dan level huruf kecil', () => {
    const search = runAiRest('search', { q: 'fotosintesis', limit: '1' });
    expect(search.status).toBe(200);
    expect(search.body.count).toBe(1);

    const chapter = runAiRest('chapter', { path: '/matematika/kelas-4/bab2-pecahan' });
    expect(chapter.status).toBe(200);
    expect(chapter.body.chapter.id).toBe('sd4-bab2-pecahan');

    const practice = runAiRest('practice-items', { paper_id: 'fis10-kinematika2-p1', limit: '1' });
    expect(practice.status).toBe(200);
    expect(practice.body.count).toBe(1);

    const papers = runAiRest('papers', { subject: 'Matematika', level: 'sd', limit: '2' });
    expect(papers.status).toBe(200);
    expect(papers.body.results.every((p) => p.level === 'SD')).toBe(true);
  });

  it('memvalidasi parameter dan memetakan error ke 400/404', () => {
    const missingQuery = runAiRest('search', new URLSearchParams(''));
    expect(missingQuery.status).toBe(400);
    expect(missingQuery.body.code).toBe('INVALID_PARAMS');
    expect(missingQuery.body.issues.some((i) => i.path === 'query')).toBe(true);

    const badGrade = runAiRest('search', new URLSearchParams('query=pecahan&grade=abc'));
    expect(badGrade.status).toBe(400);
    expect(badGrade.body.issues.some((i) => i.path === 'grade')).toBe(true);

    const tooLarge = runAiRest('papers', new URLSearchParams('limit=999'));
    expect(tooLarge.status).toBe(400);

    const missingChapter = runAiRest('chapter', new URLSearchParams('chapter=tidak-ada'));
    expect(missingChapter.status).toBe(404);
    expect(missingChapter.body.code).toBe('NOT_FOUND');

    const privateChapter = runAiRest('chapter', new URLSearchParams('chapter=/kelas/rahasia'));
    expect(privateChapter.status).toBe(400);

    const privateApiChapter = runAiRest('chapter', new URLSearchParams('chapter=/api/ai-chat'));
    expect(privateApiChapter.status).toBe(400);
    expect(privateApiChapter.body.code).toBe('INVALID_PATH');

    const statSearch = runAiRest('search', new URLSearchParams('query=statistika&subject=Matematika&grade=11'));
    expect(statSearch.status).toBe(200);
    expect(statSearch.body.count).toBeGreaterThanOrEqual(1);
    expect(statSearch.body.results.some((r) => r.path === '/matematika/kelas-11/bab3-statistika-bivariat')).toBe(true);

    const bioFormula = runAiRest('formula', new URLSearchParams('query=energi&subject=Biologi'));
    expect(bioFormula.status).toBe(200);
    expect(bioFormula.body.count).toBeGreaterThanOrEqual(1);

    const missingPaper = runAiRest('practice-items', new URLSearchParams('paperId=paket-tidak-ada'));
    expect(missingPaper.status).toBe(404);

    const formulaWithoutContext = runAiRest('formula', new URLSearchParams(''));
    expect(formulaWithoutContext.status).toBe(400);

    expect(runAiRest('tidak-ada', new URLSearchParams('')).status).toBe(404);
  });

  it('handler Vercel GET/OPTIONS/POST menulis status, header CORS/noindex/cache, dan JSON', async () => {
    const handlers = {
      search: searchHandler,
      chapter: chapterHandler,
      formula: formulaHandler,
      curriculum: curriculumHandler,
      papers: papersHandler,
      'practice-items': practiceItemsHandler
    };
    const urls = {
      search: '/api/ai/search?query=pecahan&grade=4&limit=1',
      chapter: '/api/ai/chapter?chapter=sd4-bab2-pecahan',
      formula: '/api/ai/formula?query=energi%20kinetik&limit=1',
      curriculum: '/api/ai/curriculum?subject=Matematika&grade=8&limit=3',
      papers: '/api/ai/papers?subject=Fisika&grade=10&limit=1',
      'practice-items': '/api/ai/practice-items?paperId=fis10-kinematika2-p1&limit=1'
    };

    for (const action of Object.keys(AI_REST_ACTIONS)) {
      expect(typeof handlers[action]).toBe('function');
      const res = createMockRes();
      await handlers[action]({ method: 'GET', url: urls[action], headers: {} }, res);
      expect(res.statusCode, action).toBe(200);
      expect(res.headers['content-type'], action).toContain('application/json');
      expect(res.headers['access-control-allow-origin'], action).toBe('*');
      expect(res.headers['x-robots-tag'], action).toContain('noindex');
      expect(res.headers['cache-control'], action).toContain('s-maxage=3600');
      const parsed = JSON.parse(res.body);
      expect(parsed.source.url, action).toBe(SITE_URL);
      assertStudentSafe(parsed);
    }

    const optionsRes = createMockRes();
    await searchHandler({ method: 'OPTIONS', url: '/api/ai/search', headers: {} }, optionsRes);
    expect(optionsRes.statusCode).toBe(204);
    expect(optionsRes.headers['access-control-allow-methods']).toContain('GET');

    const postRes = createMockRes();
    await searchHandler({ method: 'POST', url: '/api/ai/search', headers: {} }, postRes);
    expect(postRes.statusCode).toBe(405);
    expect(postRes.headers.allow).toBe('GET, OPTIONS');
    expect(JSON.parse(postRes.body).code).toBe('METHOD_NOT_ALLOWED');

    const missingRes = createMockRes();
    await chapterHandler({ method: 'GET', url: '/api/ai/chapter?chapter=tidak-ada', headers: {} }, missingRes);
    expect(missingRes.statusCode).toBe(404);
    expect(missingRes.headers['cache-control']).toBe('no-store');
    expect(JSON.parse(missingRes.body).code).toBe('NOT_FOUND');
  });

  it('createAiRestHandler menolak action yang tidak dikenal', () => {
    expect(() => createAiRestHandler('unknown')).toThrow(/Unknown AI REST action/);
  });
});

describe('/untuk-ai page data & SSR', () => {
  it('meta halaman valid dan path benar', () => {
    expect(AI_GUIDE_META.path).toBe('/untuk-ai');
    expect(AI_GUIDE_META.title.length).toBeGreaterThan(20);
    expect(AI_GUIDE_META.title.length).toBeLessThanOrEqual(70);
    expect(AI_GUIDE_META.description.length).toBeGreaterThan(60);
    expect(AI_GUIDE_META.description.length).toBeLessThanOrEqual(160);
  });

  it('data panduan memuat 3 lapisan pembeda, endpoint, dan aturan kutipan', () => {
    expect(AI_GUIDE_LAYERS.map((l) => l.name)).toEqual(['robots.txt', 'llms.txt', '/untuk-ai']);
    expect(AI_GUIDE_LAYERS[0].role).toMatch(/crawl/i);
    expect(AI_GUIDE_LAYERS[1].href).toBe(`${SITE_URL}/llms.txt`);
    expect(AI_GUIDE_LAYERS[2].href).toBe(`${SITE_URL}/untuk-ai`);
    expect(AI_GUIDE_ENDPOINTS.map((e) => e.id)).toContain('mcp');
    expect(AI_GUIDE_ENDPOINTS.find((e) => e.id === 'mcp').href).toBe(`${SITE_URL}/mcp`);
    expect(AI_GUIDE_ENDPOINTS.find((e) => e.id === 'openapi').href).toBe(`${SITE_URL}/openapi.json`);
    expect(AI_GUIDE_ENDPOINTS.find((e) => e.id === 'server-card').href).toBe(`${SITE_URL}/.well-known/mcp/server-card.json`);
    expect(AI_GUIDE_REST.map((r) => r.path)).toEqual(EXPECTED_PATHS);
    expect(AI_GUIDE_RULES.some((r) => r.includes('CC BY 4.0'))).toBe(true);
    expect(AI_GUIDE_RULES.some((r) => /student-safe/i.test(r))).toBe(true);
  });

  it('AiGuidePage SSR merender H1, tautan resmi, tools, REST, dan penjelasan robots/llms', () => {
    const html = renderToString(
      React.createElement(
        MemoryRouter,
        { initialEntries: ['/untuk-ai'] },
        React.createElement(AiGuidePage)
      )
    );
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1);
    expect(html).toContain('Untuk AI &amp; Developer');
    expect(html).toContain('robots.txt');
    expect(html).toContain('llms.txt');
    expect(html).toContain('/untuk-ai');
    expect(html).toContain('/mcp');
    expect(html).toContain('/openapi.json');
    expect(html).toContain('/.well-known/mcp/server-card.json');
    expect(html).toContain('student-safe');
    expect(html).toContain('CC BY 4.0');
    for (const tool of EXPECTED_TOOLS) expect(html).toContain(tool);
    for (const apiPath of EXPECTED_PATHS) expect(html).toContain(apiPath);
    expect(html).toContain('href="/"');
    expect(html).toContain('href="/daftar-isi"');
    expect(html).not.toMatch(/skydive/i);
  });
});

const hasDist = fs.existsSync(path.join(DIST, 'sitemap.xml'));

describe.skipIf(!hasDist)('Post-build /untuk-ai & discovery artifacts', { timeout: 20000 }, () => {
  it('dist memuat untuk-ai.html, openapi.json, server card, llms.txt, dan sitemap yang sinkron', () => {
    const aiGuideHtml = fs.readFileSync(path.join(DIST, 'untuk-ai.html'), 'utf8');
    expect(aiGuideHtml).toContain('<title>Untuk AI &amp; Developer');
    expect(aiGuideHtml.match(/<h1[\s>]/g)?.length).toBe(1);
    expect(aiGuideHtml).toContain('rel="canonical" href="https://dutaedukasi.vercel.app/untuk-ai"');
    expect(aiGuideHtml).toContain('robots.txt, llms.txt, dan /untuk-ai: apa bedanya?');
    expect(aiGuideHtml).toContain('search_curriculum');
    expect(aiGuideHtml).toContain('https://dutaedukasi.vercel.app/mcp');
    expect(aiGuideHtml).toContain('https://dutaedukasi.vercel.app/openapi.json');
    expect(aiGuideHtml).not.toMatch(/skydive/i);

    const distOpenapi = JSON.parse(fs.readFileSync(path.join(DIST, 'openapi.json'), 'utf8'));
    expect(distOpenapi.openapi).toBe('3.1.0');
    const distCard = JSON.parse(fs.readFileSync(path.join(DIST, '.well-known/mcp/server-card.json'), 'utf8'));
    expect(distCard.serverInfo.name).toBe(MCP_SERVER_NAME);
    expect(distCard.tools.map((t) => t.name)).toEqual(EXPECTED_TOOLS);

    const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
    expect(sitemap).toContain('<loc>https://dutaedukasi.vercel.app/untuk-ai</loc>');
    const llms = fs.readFileSync(path.join(DIST, 'llms.txt'), 'utf8');
    expect(llms).toContain('https://dutaedukasi.vercel.app/untuk-ai');
    expect(llms).toContain('https://dutaedukasi.vercel.app/mcp');
    expect(llms).toContain('https://dutaedukasi.vercel.app/openapi.json');
    expect(llms).toContain('/.well-known/mcp/server-card.json');
    const robots = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8');
    expect(robots).toContain('https://dutaedukasi.vercel.app/untuk-ai');
    expect(robots).toContain('https://dutaedukasi.vercel.app/openapi.json');
  });
});
