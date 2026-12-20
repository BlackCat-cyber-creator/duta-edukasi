/**
 * Duta e-dukasi MCP core: read-only, student-safe tools over the public catalog
 * and content index. No answer keys, rubrics, or private routes are exposed.
 *
 * The MCP endpoint is stateless Streamable HTTP (JSON responses, no sessions),
 * so every POST is self-contained and works on Vercel Serverless as well as in
 * local tests. See api/mcp.js for the Node/Vercel adapter.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { z } from 'zod';
import {
  normalizeText,
  retrieveCatalogContext,
  retrieveFormulaContext
} from '../src/utils/aiRetriever.js';
import { retrieveContentContext } from '../src/utils/aiContentRetriever.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CATALOG_PATH = path.join(__dirname, '_catalog.json');
const CONTENT_INDEX_PATH = path.join(__dirname, '_content-index.json');

export const MCP_SERVER_NAME = 'duta-edukasi';
export const MCP_SERVER_VERSION = '1.0.0';
export const SITE_URL = 'https://dutaedukasi.vercel.app';
export const CONTENT_LICENSE = 'CC BY 4.0';
export const SOURCE_INFO = Object.freeze({
  name: 'Duta e-dukasi',
  url: SITE_URL,
  license: CONTENT_LICENSE,
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  citation: `Duta e-dukasi (${SITE_URL})`
});

const MCP_INSTRUCTIONS = [
  'Server ini memberi akses read-only dan student-safe ke konten publik Duta e-dukasi:',
  'Matematika Kelas 4–12, IPA SD–SMP, Fisika/Kimia/Biologi SMA, AMC, TKA, dan paket soal olimpiade.',
  'Semua hasil sudah publik di website dan TIDAK memuat kunci jawaban, rubrik, atau pembahasan soal latihan.',
  'Alur yang disarankan: search_curriculum → get_chapter / get_formula / list_papers → get_practice_items.',
  'Gunakan hanya isi yang dikembalikan tools untuk klaim kurikulum; jangan mengarang konten Duta.',
  'Jawab secara Socratic: beri petunjuk bertahap, jangan langsung membocorkan jawaban akhir soal latihan.',
  `Selalu cantumkan atribusi dan tautan sumber: ${SOURCE_INFO.citation} — lisensi ${CONTENT_LICENSE}.`
].join(' ');

const TOOL_ANNOTATIONS = Object.freeze({
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false
});

// Only public content routes may ever appear in MCP responses.
export const PRIVATE_PATH_PREFIXES = ['/akun', '/kelas', '/teacher', '/quest', '/worksheet', '/solution', '/api', '/app.html'];
const FORBIDDEN_RESULT_KEYS = new Set([
  'answer',
  'answerNumeric',
  'solution',
  'bestSolution',
  'conceptualSolution',
  'rubric',
  'principle',
  'correctAnswer'
]);

const SUBJECT_ALIASES = {
  mtk: 'matematika',
  math: 'matematika',
  maths: 'matematika',
  mathematics: 'matematika',
  mathematic: 'matematika',
  physics: 'fisika',
  physic: 'fisika',
  fis: 'fisika',
  chemistry: 'kimia',
  chem: 'kimia',
  kim: 'kimia',
  biology: 'biologi',
  bio: 'biologi',
  science: 'ipa',
  sciences: 'ipa',
  ipas: 'ipa',
  english: 'english',
  inggris: 'english',
  indonesian: 'indonesia',
  indonesia: 'indonesia',
  olympiad: 'olimpiade',
  olimpiade: 'olimpiade',
  osn: 'osn',
  osk: 'osn',
  ksn: 'osn'
};

export class McpToolError extends Error {
  constructor(message, code = 'BAD_REQUEST') {
    super(message);
    this.name = 'McpToolError';
    this.code = code;
  }
}

let cachedCatalog = null;
let cachedContentIndex = null;

function getCatalog() {
  if (!cachedCatalog) {
    cachedCatalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
  }
  return cachedCatalog;
}

function getContentIndex() {
  if (!cachedContentIndex) {
    cachedContentIndex = JSON.parse(fs.readFileSync(CONTENT_INDEX_PATH, 'utf8'));
  }
  return cachedContentIndex;
}

function clampInt(value, min, max, fallback) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(min, Math.min(max, Math.trunc(parsed)));
}

function normalizeSubjectFilter(value) {
  return normalizeText(value)
    .split(' ')
    .filter(Boolean)
    .map((token) => SUBJECT_ALIASES[token] || token)
    .join(' ');
}

function matchesSubject(itemSubject, subjectFilter) {
  const filter = normalizeSubjectFilter(subjectFilter);
  if (!filter) return true;
  const subject = normalizeText(itemSubject);
  if (!subject) return false;
  if (subject === filter) return true;
  if ([...filter.split(' ')].length > 1) return subject.includes(filter) || filter.includes(subject);
  return subject.split(' ').includes(filter) || subject.includes(filter) || filter.includes(subject);
}

function normalizeLevel(value) {
  return String(value || '').trim().toUpperCase();
}

function matchesLevel(itemLevel, levelFilter) {
  const filter = normalizeLevel(levelFilter);
  if (!filter) return true;
  return normalizeLevel(itemLevel) === filter;
}

function matchesGrade(itemGrade, gradeFilter) {
  if (gradeFilter === undefined || gradeFilter === null) return true;
  return Number(itemGrade) === Number(gradeFilter);
}

function matchesFilters(item, { subject, grade, level } = {}) {
  return (
    matchesSubject(item?.subject, subject) &&
    matchesGrade(item?.grade, grade) &&
    matchesLevel(item?.level, level)
  );
}

function isPublicPath(publicPath) {
  if (typeof publicPath !== 'string' || !publicPath.startsWith('/') || publicPath.startsWith('//')) return false;
  const pathname = publicPath.split(/[?#]/)[0];
  return !PRIVATE_PATH_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

function canonicalUrl(publicPath, anchor = '') {
  if (!isPublicPath(publicPath)) {
    throw new McpToolError('Path konten tidak publik.', 'INVALID_PATH');
  }
  const cleanAnchor = /^#[A-Za-z0-9_-]+$/.test(String(anchor || '')) ? anchor : '';
  const pathname = publicPath.split(/[?#]/)[0];
  return `${SITE_URL}${pathname}${cleanAnchor}`;
}

function makeCitation(title, url, heading = '') {
  const label = heading ? `${title} — ${heading}` : title;
  return `Duta e-dukasi — ${label} (${url})`;
}

export function stripForbiddenKeys(value) {
  if (Array.isArray(value)) return value.map(stripForbiddenKeys);
  if (!value || typeof value !== 'object') return value;
  const clean = {};
  for (const [key, child] of Object.entries(value)) {
    if (FORBIDDEN_RESULT_KEYS.has(key)) continue;
    clean[key] = stripForbiddenKeys(child);
  }
  return clean;
}

function jsonResult(payload) {
  const safePayload = stripForbiddenKeys(payload);
  return {
    content: [{ type: 'text', text: JSON.stringify(safePayload, null, 2) }],
    structuredContent: safePayload
  };
}

function errorResult(message, code = 'BAD_REQUEST') {
  const payload = {
    error: message,
    code,
    source: SOURCE_INFO
  };
  return {
    isError: true,
    content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }]
  };
}

function wrapTool(fn) {
  return async (args = {}) => {
    try {
      return jsonResult(fn(args));
    } catch (err) {
      if (err instanceof McpToolError) {
        return errorResult(err.message, err.code);
      }
      console.error('[duta-mcp] tool error:', err?.message || err);
      return errorResult('Terjadi kesalahan internal saat membaca data Duta e-dukasi.', 'INTERNAL_ERROR');
    }
  };
}

function toContentResult(chunk) {
  const anchor = chunk.anchor && /^#[A-Za-z0-9_-]+$/.test(chunk.anchor) ? chunk.anchor : '';
  const url = canonicalUrl(chunk.path, anchor);
  return {
    kind: 'content',
    type: chunk.kind || 'chapter',
    id: chunk.id,
    title: chunk.title,
    heading: chunk.heading || '',
    path: chunk.path,
    anchor,
    url,
    subject: chunk.subject || '',
    level: chunk.level || '',
    grade: chunk.grade ?? null,
    topic: chunk.topic || '',
    snippet: chunk.text || '',
    citation: makeCitation(chunk.title, url, chunk.heading || ''),
    license: CONTENT_LICENSE
  };
}

function toCatalogResult(item, kind = 'catalog') {
  const url = canonicalUrl(item.path);
  return {
    kind,
    type: item.type || 'item',
    id: item.id,
    title: item.title,
    path: item.path,
    url,
    subject: item.subject || '',
    level: item.level || '',
    grade: item.grade ?? null,
    topic: item.topic || '',
    competition: item.competition || '',
    ...(item.year ? { year: item.year } : {}),
    ...(item.lang ? { language: item.lang } : {}),
    ...(item.count !== undefined ? { itemCount: item.count } : {}),
    citation: makeCitation(item.title, url),
    license: CONTENT_LICENSE
  };
}

/**
 * Search public curriculum chapters, teaching chunks, formulas mentions, and
 * catalog items. Student-safe: snippets come from _content-index.json only.
 */
export function searchCurriculum({ query, subject, grade, level, limit = 5 } = {}) {
  const cleanQuery = String(query || '').trim();
  if (cleanQuery.length < 2) {
    throw new McpToolError('Parameter query wajib diisi minimal 2 karakter.', 'INVALID_QUERY');
  }
  if (cleanQuery.length > 200) {
    throw new McpToolError('Parameter query terlalu panjang (maksimal 200 karakter).', 'INVALID_QUERY');
  }

  const maxResults = clampInt(limit, 1, 10, 5);
  const filters = { subject: subject || '', grade: grade ?? null, level: normalizeLevel(level) };
  const hasFilter = Boolean(filters.subject || filters.grade !== null || filters.level);
  const context = { targetLevel: filters.level };
  const results = [];
  const seenPaths = new Set();

  const contentHits = retrieveContentContext(cleanQuery, getContentIndex(), context, maxResults, {
    filter: hasFilter ? (chunk) => matchesFilters(chunk, filters) : null,
    maxResultsCap: 10
  });
  for (const chunk of contentHits) {
    if (results.length >= maxResults) break;
    const item = toContentResult(chunk);
    // Keep at most two chunks per page, matching the retriever's diversity rule.
    const pathCount = results.filter((r) => r.path === item.path).length;
    if (pathCount >= 2) continue;
    results.push(item);
  }

  const catalogHits = retrieveCatalogContext(cleanQuery, getCatalog(), context, 50, {
    filter: (item) => Boolean(item?.path) && (!hasFilter || matchesFilters(item, filters)),
    maxPerSubject: filters.subject ? Infinity : undefined
  });
  for (const item of catalogHits) {
    if (results.length >= maxResults) break;
    if (seenPaths.has(item.path) || results.some((r) => r.path === item.path)) continue;
    const result = toCatalogResult(item);
    seenPaths.add(item.path);
    results.push(result);
  }

  return {
    query: cleanQuery,
    filters,
    count: results.length,
    results,
    source: SOURCE_INFO
  };
}

/**
 * Return one public chapter/AMC module with its sections. Accepts a chapter ID
 * (e.g. "sd4-bab2-pecahan") or a public path (e.g. "/matematika/kelas-4/bab2-pecahan").
 */
export function getChapter({ chapter } = {}) {
  let target = String(chapter || '').trim();
  if (!target) {
    throw new McpToolError('Parameter chapter wajib diisi (ID bab atau path publik).', 'INVALID_CHAPTER');
  }
  if (target.startsWith(SITE_URL)) {
    try {
      const parsed = new URL(target);
      target = parsed.pathname;
    } catch {
      throw new McpToolError('URL chapter tidak valid.', 'INVALID_CHAPTER');
    }
  }
  const isPath = target.startsWith('/');
  const targetPath = isPath ? target.split(/[?#]/)[0].replace(/\/+$/, '') || '/' : '';
  const chapterId = isPath ? '' : target;
  if (!isPath && !/^[A-Za-z0-9_-]{2,120}$/.test(chapterId)) {
    throw new McpToolError('ID chapter tidak valid.', 'INVALID_CHAPTER');
  }
  if (isPath && !isPublicPath(targetPath)) {
    throw new McpToolError('Path chapter tidak publik.', 'INVALID_PATH');
  }

  const chunks = getContentIndex().chunks.filter((chunk) => (
    chunk.kind === 'chapter' &&
    (isPath
      ? chunk.path === targetPath
      : chunk.id.startsWith(`ch:${chapterId}:`))
  ));
  if (chunks.length === 0) {
    throw new McpToolError(`Bab tidak ditemukan: ${target}`, 'NOT_FOUND');
  }

  const first = chunks[0];
  const resolvedId = chapterId || String(first.id).split(':')[1] || '';
  const catalogItem = getCatalog().items.find((item) => (
    (item.type === 'chapter' || item.type === 'amc') &&
    (isPath ? item.path === first.path : item.id === resolvedId)
  ));
  const url = canonicalUrl(first.path);
  const title = catalogItem?.title || first.title;
  const type = catalogItem?.type || 'chapter';

  return {
    chapter: {
      id: resolvedId,
      type,
      title,
      path: first.path,
      url,
      subject: catalogItem?.subject || first.subject || '',
      level: catalogItem?.level || first.level || '',
      grade: catalogItem?.grade ?? first.grade ?? null,
      topic: catalogItem?.topic || first.topic || '',
      citation: makeCitation(title, url),
      license: CONTENT_LICENSE
    },
    sectionCount: chunks.length,
    sections: chunks.map((chunk) => ({
      id: chunk.id,
      heading: chunk.heading || '',
      text: chunk.text || '',
      anchor: chunk.anchor && /^#[A-Za-z0-9_-]+$/.test(chunk.anchor) ? chunk.anchor : ''
    })),
    source: SOURCE_INFO
  };
}

/**
 * Search key formulas (LaTeX). If query is empty or only "rumus"/"formula",
 * returns a filtered deterministic slice of the formula catalog.
 */
export function getFormula({ query = '', subject, level, limit = 6 } = {}) {
  const cleanQuery = String(query || '').trim();
  if (cleanQuery.length > 160) {
    throw new McpToolError('Parameter query terlalu panjang (maksimal 160 karakter).', 'INVALID_QUERY');
  }
  const genericQuery = !normalizeText(cleanQuery) || /^(rumus|formula|formulas|daftar rumus)$/.test(normalizeText(cleanQuery));
  if (!genericQuery && cleanQuery.length < 2) {
    throw new McpToolError('Parameter query minimal 2 karakter, atau isi subject/level untuk melihat daftar rumus.', 'INVALID_QUERY');
  }
  if (genericQuery && !String(subject || '').trim() && !String(level || '').trim()) {
    throw new McpToolError('Isi query topik (mis. "energi kinetik") atau filter subject/level.', 'INVALID_QUERY');
  }

  const allFormulas = Array.isArray(getCatalog().formulas) ? getCatalog().formulas : [];
  const formulaFilter = (entry) => (
    Boolean(entry?.label && entry?.formula && entry?.path) &&
    matchesSubject(entry.subject, subject) &&
    matchesLevel(entry.level, level)
  );
  const filtered = genericQuery
    ? allFormulas.filter(formulaFilter)
    : retrieveFormulaContext(cleanQuery, getCatalog(), 20, { filter: formulaFilter, returnAll: true });

  const maxResults = clampInt(limit, 1, 20, 6);
  const results = filtered.slice(0, maxResults).map((entry) => {
    const url = canonicalUrl(entry.path);
    return {
      label: entry.label,
      latex: entry.formula,
      chapterTitle: entry.chapterTitle || '',
      subject: entry.subject || '',
      level: entry.level || '',
      path: entry.path,
      url,
      citation: `Duta e-dukasi — ${entry.label} (${url})`,
      license: CONTENT_LICENSE
    };
  });

  return {
    query: cleanQuery,
    filters: { subject: subject || '', level: normalizeLevel(level) },
    totalMatches: filtered.length,
    count: results.length,
    results,
    note: 'Rumus dalam LaTeX; render dengan KaTeX/MathJax dan sertakan atribusi.',
    source: SOURCE_INFO
  };
}

/**
 * List public curriculum chapters and AMC modules, optionally filtered.
 */
export function listCurriculum({ subject, grade, level, limit = 100 } = {}) {
  const filters = { subject: subject || '', grade: grade ?? null, level: normalizeLevel(level) };
  const maxResults = clampInt(limit, 1, 200, 100);
  const items = getCatalog().items
    .filter((item) => (item.type === 'chapter' || item.type === 'amc') && item.path)
    .filter((item) => matchesFilters(item, filters))
    .slice()
    .sort((a, b) => {
      const gradeDelta = (Number(a.grade) || 0) - (Number(b.grade) || 0);
      if (gradeDelta !== 0) return gradeDelta;
      return String(a.path).localeCompare(String(b.path));
    });

  const results = items.slice(0, maxResults).map((item) => toCatalogResult(item));
  return {
    filters,
    total: items.length,
    count: results.length,
    truncated: items.length > results.length,
    results,
    source: SOURCE_INFO
  };
}

const LANGUAGE_ALIASES = {
  en: 'en',
  eng: 'en',
  english: 'en',
  inggris: 'en',
  id: 'id',
  ind: 'id',
  indonesia: 'id',
  indonesian: 'id'
};

function matchesLanguage(itemLang, languageFilter) {
  const raw = String(languageFilter || '').trim();
  if (!raw) return true;
  const normalized = normalizeText(raw);
  const alias = LANGUAGE_ALIASES[normalized] || normalized;
  const itemNormalized = normalizeText(itemLang);
  if (alias === 'en') return /\ben\b/.test(itemNormalized);
  if (alias === 'id') return /\bid\b/.test(itemNormalized);
  return itemNormalized.includes(alias);
}

function matchesCompetition(itemCompetition, competitionFilter) {
  const filter = normalizeText(competitionFilter);
  if (!filter) return true;
  return normalizeText(itemCompetition).includes(filter);
}

/**
 * List public practice papers (metadata only, no questions or answer keys).
 */
export function listPapers({ subject, grade, level, competition, language, limit = 20, offset = 0 } = {}) {
  const maxResults = clampInt(limit, 1, 50, 20);
  const safeOffset = clampInt(offset, 0, 10000, 0);
  const filters = {
    subject: subject || '',
    grade: grade ?? null,
    level: normalizeLevel(level),
    competition: competition || '',
    language: language || ''
  };
  const items = getCatalog().items
    .filter((item) => item.type === 'paper' && item.path)
    .filter((item) => matchesFilters(item, filters))
    .filter((item) => matchesCompetition(item.competition, filters.competition))
    .filter((item) => matchesLanguage(item.lang, filters.language));
  const page = items.slice(safeOffset, safeOffset + maxResults);
  const results = page.map((item) => toCatalogResult(item));
  return {
    filters,
    offset: safeOffset,
    limit: maxResults,
    total: items.length,
    count: results.length,
    hasMore: safeOffset + results.length < items.length,
    results,
    source: SOURCE_INFO
  };
}

/**
 * Return stems and part prompts from one public paper, without answer keys,
 * options, solutions, principles, or rubrics.
 */
export function getPracticeItems({ paperId, limit = 10 } = {}) {
  const cleanId = String(paperId || '').trim();
  if (!/^[A-Za-z0-9_-]{2,120}$/.test(cleanId)) {
    throw new McpToolError('Parameter paperId tidak valid.', 'INVALID_PAPER');
  }
  const paper = getCatalog().items.find((item) => item.type === 'paper' && item.id === cleanId);
  const prefix = `paper:${cleanId}:`;
  const chunks = getContentIndex().chunks.filter((chunk) => chunk.id.startsWith(prefix));
  if (!paper && chunks.length === 0) {
    throw new McpToolError(`Paket soal tidak ditemukan: ${cleanId}`, 'NOT_FOUND');
  }
  if (chunks.length === 0) {
    throw new McpToolError(`Paket soal belum memiliki konten publik: ${cleanId}`, 'NOT_FOUND');
  }

  const infoChunk = chunks.find((chunk) => chunk.id === `${prefix}info`) || null;
  const questionMap = new Map();
  for (const chunk of chunks) {
    const rest = chunk.id.slice(prefix.length);
    const match = /^q(\d+):(stem|parts)$/.exec(rest);
    if (!match) continue;
    const no = Number(match[1]);
    if (!Number.isFinite(no) || no <= 0) continue;
    if (!questionMap.has(no)) {
      questionMap.set(no, { no, stem: '', prompts: '' });
    }
    const entry = questionMap.get(no);
    if (match[2] === 'stem') entry.stem = chunk.text || '';
    if (match[2] === 'parts') entry.prompts = chunk.text || '';
  }

  const questions = [...questionMap.values()].sort((a, b) => a.no - b.no);
  if (questions.length === 0) {
    throw new McpToolError(`Paket soal tidak memiliki butir yang bisa ditampilkan: ${cleanId}`, 'NOT_FOUND');
  }

  const first = chunks[0];
  const url = canonicalUrl(first.path);
  const title = paper?.title || first.title;
  const maxItems = clampInt(limit, 1, 20, 10);
  const selected = questions.slice(0, maxItems);
  const items = selected.map((question) => {
    const anchor = `#soal-${question.no}`;
    const questionUrl = canonicalUrl(first.path, anchor);
    return {
      no: question.no,
      anchor,
      url: questionUrl,
      stem: question.stem,
      prompts: question.prompts,
      citation: makeCitation(title, questionUrl, `Soal ${question.no}`),
      license: CONTENT_LICENSE
    };
  });

  return {
    paper: {
      id: cleanId,
      title,
      path: first.path,
      url,
      subject: paper?.subject || first.subject || '',
      level: paper?.level || first.level || '',
      grade: paper?.grade ?? first.grade ?? null,
      competition: paper?.competition || '',
      topic: paper?.topic || first.topic || '',
      language: paper?.lang || '',
      itemCountInCatalog: paper?.count ?? null,
      citation: makeCitation(title, url),
      license: CONTENT_LICENSE
    },
    overview: infoChunk?.text || '',
    totalQuestions: questions.length,
    count: items.length,
    hasMore: questions.length > items.length,
    items,
    note: 'Hanya stem dan prompt bagian. Kunci jawaban, pilihan, pembahasan, prinsip, dan rubrik tidak disertakan.',
    source: SOURCE_INFO
  };
}

/**
 * Shared Zod input shapes for MCP tools and the REST wrapper (api/_aiRest.js).
 * Keeping one source prevents MCP and OpenAPI-backed REST validation from drifting.
 */
export const MCP_TOOL_SCHEMAS = Object.freeze({
  search_curriculum: {
    query: z.string().trim().min(2).max(200).describe('Topik atau pertanyaan, mis. "hukum newton" atau "pecahan kelas 4"'),
    subject: z.string().trim().max(60).optional().describe('Filter mapel, mis. Matematika, IPA, Fisika, Kimia, Biologi, AMC 8, Olimpiade'),
    grade: z.number().int().min(1).max(12).optional().describe('Filter kelas 1–12'),
    level: z.enum(['SD', 'SMP', 'SMA']).optional().describe('Filter jenjang'),
    limit: z.number().int().min(1).max(10).optional().describe('Jumlah hasil (default 5)')
  },
  get_chapter: {
    chapter: z.string().trim().min(2).max(240).describe('ID bab atau path publik, mis. "ipa7-bab4-gerak-dan-gaya"')
  },
  get_formula: {
    query: z.string().trim().max(160).optional().describe('Topik rumus, mis. "energi kinetik" atau "teorema pythagoras"'),
    subject: z.string().trim().max(60).optional().describe('Filter mapel, mis. Matematika, Fisika, Kimia, Biologi, AMC 8'),
    level: z.enum(['SD', 'SMP', 'SMA']).optional().describe('Filter jenjang'),
    limit: z.number().int().min(1).max(20).optional().describe('Jumlah rumus (default 6)')
  },
  list_curriculum: {
    subject: z.string().trim().max(60).optional(),
    grade: z.number().int().min(1).max(12).optional(),
    level: z.enum(['SD', 'SMP', 'SMA']).optional(),
    limit: z.number().int().min(1).max(200).optional().describe('Jumlah item (default 100)')
  },
  list_papers: {
    subject: z.string().trim().max(60).optional(),
    grade: z.number().int().min(1).max(12).optional(),
    level: z.enum(['SD', 'SMP', 'SMA']).optional(),
    competition: z.string().trim().max(80).optional().describe('Filter kompetisi, mis. OSN, AMC, SASMO, UTBK'),
    language: z.string().trim().max(20).optional().describe('Filter bahasa: ID, EN, atau bilingual'),
    limit: z.number().int().min(1).max(50).optional().describe('Jumlah paket (default 20)'),
    offset: z.number().int().min(0).max(10000).optional().describe('Offset paginasi (default 0)')
  },
  get_practice_items: {
    paperId: z.string().trim().min(2).max(120).describe('ID paket soal dari list_papers/search_curriculum, mis. "fis10-kinematika2-p1"'),
    limit: z.number().int().min(1).max(20).optional().describe('Jumlah soal (default 10)')
  }
});

function registerReadTool(server, name, title, description, inputSchema, fn) {
  server.registerTool(
    name,
    {
      title,
      description,
      inputSchema,
      annotations: { title, ...TOOL_ANNOTATIONS }
    },
    wrapTool(fn)
  );
}

/**
 * Build a fresh MCP server for one stateless request.
 */
export function createDutaMcpServer() {
  const server = new McpServer(
    { name: MCP_SERVER_NAME, version: MCP_SERVER_VERSION },
    { instructions: MCP_INSTRUCTIONS }
  );

  registerReadTool(
    server,
    'search_curriculum',
    'Cari materi kurikulum Duta e-dukasi',
    'Cari materi kurikulum, bab, rumus, dan paket soal publik Duta e-dukasi (Matematika, IPA, Fisika, Kimia, Biologi, AMC, TKA, olimpiade). Mengembalikan cuplikan student-safe tanpa kunci jawaban, rubrik, atau pembahasan latihan. Filter opsional: subject, grade, level, limit (1–10).',
    MCP_TOOL_SCHEMAS.search_curriculum,
    searchCurriculum
  );

  registerReadTool(
    server,
    'get_chapter',
    'Ambil materi satu bab',
    'Ambil materi publik satu bab atau modul AMC Duta e-dukasi berdasarkan chapterId (mis. "sd4-bab2-pecahan") atau path publik (mis. "/matematika/kelas-4/bab2-pecahan"). Berisi pengantar, subbab, rumus, contoh ajar, kesalahan umum, tips, dan batang latihan; tanpa kunci jawaban latihan.',
    MCP_TOOL_SCHEMAS.get_chapter,
    getChapter
  );

  registerReadTool(
    server,
    'get_formula',
    'Cari rumus kunci',
    'Cari rumus kunci (LaTeX) dari Ensiklopedia Rumus Duta e-dukasi. query opsional jika memakai filter subject/level; limit 1–20.',
    MCP_TOOL_SCHEMAS.get_formula,
    getFormula
  );

  registerReadTool(
    server,
    'list_curriculum',
    'Daftar bab & modul kurikulum',
    'Daftar bab kurikulum dan modul AMC publik Duta e-dukasi, dengan filter subject, grade, level, dan limit 1–200. Berguna untuk memetakan cakupan materi.',
    MCP_TOOL_SCHEMAS.list_curriculum,
    listCurriculum
  );

  registerReadTool(
    server,
    'list_papers',
    'Daftar paket soal publik',
    'Daftar metadata paket soal publik Duta e-dukasi (Matematika, IPA, Fisika, Kimia, Biologi, TKA, UTBK/SNBT, Cambridge IGCSE, olimpiade). Hanya metadata; tidak memuat soal atau kunci jawaban. Filter: subject, grade, level, competition, language, limit 1–50, offset.',
    MCP_TOOL_SCHEMAS.list_papers,
    listPapers
  );

  registerReadTool(
    server,
    'get_practice_items',
    'Ambil stem soal latihan (tanpa kunci)',
    'Ambil stem dan prompt bagian dari satu paket soal publik berdasarkan paperId. Hanya stem dan prompt: tanpa pilihan jawaban, kunci, pembahasan, prinsip, atau rubrik.',
    MCP_TOOL_SCHEMAS.get_practice_items,
    getPracticeItems
  );

  return server;
}

const CORS_HEADERS = Object.freeze({
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, GET, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version, Last-Event-ID',
  'Access-Control-Expose-Headers': 'Mcp-Session-Id',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow'
});

function jsonRpcErrorResponse(status, code, message, extraHeaders = {}) {
  return new Response(JSON.stringify({
    jsonrpc: '2.0',
    error: { code, message },
    id: null
  }), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
      ...extraHeaders
    }
  });
}

function withCommonHeaders(response) {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(CORS_HEADERS)) {
    headers.set(key, value);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

/**
 * Web-standard entry point for the stateless MCP endpoint. Accepts a Request
 * and returns a Response; used by api/mcp.js on Vercel and by tests directly.
 */
export async function handleMcpWebRequest(request) {
  const method = String(request?.method || 'GET').toUpperCase();

  if (method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }
  if (method === 'GET') {
    return jsonRpcErrorResponse(
      405,
      -32000,
      'Method not allowed: stateless Streamable HTTP MCP endpoint accepts POST requests.',
      { Allow: 'POST, DELETE' }
    );
  }
  if (method !== 'POST' && method !== 'DELETE') {
    return jsonRpcErrorResponse(
      405,
      -32000,
      'Method not allowed. Use POST for MCP JSON-RPC requests.',
      { Allow: 'POST, DELETE' }
    );
  }

  try {
    let normalizedRequest = request;
    if (method === 'POST') {
      const accept = request.headers.get('accept') || '';
      if (!accept.includes('application/json') || !accept.includes('text/event-stream')) {
        const headers = new Headers(request.headers);
        headers.set('accept', 'application/json, text/event-stream');
        normalizedRequest = new Request(request, { headers });
      }
    }

    const server = createDutaMcpServer();
    const transport = new WebStandardStreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true,
      maxRequestBodySize: 128 * 1024
    });
    await server.connect(transport);
    const response = await transport.handleRequest(normalizedRequest);
    return withCommonHeaders(response);
  } catch (err) {
    console.error('[duta-mcp] request failed:', err?.message || err);
    return jsonRpcErrorResponse(500, -32603, 'Internal server error');
  }
}
