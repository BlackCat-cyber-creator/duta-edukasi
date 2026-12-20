/**
 * Read-only REST wrapper around the same student-safe functions as the MCP tools.
 * Used by /api/ai/* and documented in public/openapi.json.
 */
import { z } from 'zod';
import {
  MCP_TOOL_SCHEMAS,
  McpToolError,
  SOURCE_INFO,
  getChapter,
  getFormula,
  getPracticeItems,
  listCurriculum,
  listPapers,
  searchCurriculum,
  stripForbiddenKeys
} from './_dutaMcp.js';

const NUMERIC_PARAMS = new Set(['grade', 'limit', 'offset']);

export const AI_REST_ACTIONS = Object.freeze({
  search: {
    schema: MCP_TOOL_SCHEMAS.search_curriculum,
    run: searchCurriculum,
    map: {
      query: ['query', 'q'],
      subject: ['subject'],
      grade: ['grade'],
      level: ['level'],
      limit: ['limit']
    }
  },
  chapter: {
    schema: MCP_TOOL_SCHEMAS.get_chapter,
    run: getChapter,
    map: {
      chapter: ['chapter', 'path', 'id']
    }
  },
  formula: {
    schema: MCP_TOOL_SCHEMAS.get_formula,
    run: getFormula,
    map: {
      query: ['query', 'q'],
      subject: ['subject'],
      level: ['level'],
      limit: ['limit']
    }
  },
  curriculum: {
    schema: MCP_TOOL_SCHEMAS.list_curriculum,
    run: listCurriculum,
    map: {
      subject: ['subject'],
      grade: ['grade'],
      level: ['level'],
      limit: ['limit']
    }
  },
  papers: {
    schema: MCP_TOOL_SCHEMAS.list_papers,
    run: listPapers,
    map: {
      subject: ['subject'],
      grade: ['grade'],
      level: ['level'],
      competition: ['competition'],
      language: ['language'],
      limit: ['limit'],
      offset: ['offset']
    }
  },
  'practice-items': {
    schema: MCP_TOOL_SCHEMAS.get_practice_items,
    run: getPracticeItems,
    map: {
      paperId: ['paperId', 'paper_id'],
      limit: ['limit']
    }
  }
});

const COMMON_HEADERS = Object.freeze({
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow'
});

function buildArgs(searchParams, map) {
  const args = {};
  for (const [target, queryKeys] of Object.entries(map)) {
    let raw;
    for (const key of queryKeys) {
      if (!searchParams.has(key)) continue;
      const value = searchParams.get(key);
      if (value === null || value === '') continue;
      raw = value;
      break;
    }
    if (raw === undefined) continue;
    const trimmed = raw.trim();
    if (!trimmed) continue;
    if (NUMERIC_PARAMS.has(target)) {
      args[target] = /^-?\d+$/.test(trimmed) ? Number(trimmed) : trimmed;
    } else if (target === 'level') {
      args[target] = trimmed.toUpperCase();
    } else {
      args[target] = trimmed;
    }
  }
  return args;
}

function statusForToolError(error) {
  if (error.code === 'NOT_FOUND') return 404;
  if (error.code === 'INTERNAL_ERROR') return 500;
  return 400;
}

/**
 * Pure-ish runner used by tests and the Vercel handler.
 * Accepts URLSearchParams (or a plain object of string values).
 */
export function runAiRest(action, searchParams = new URLSearchParams()) {
  const config = AI_REST_ACTIONS[action];
  if (!config) {
    return {
      status: 404,
      body: { error: `Endpoint AI tidak dikenal: ${action}`, code: 'NOT_FOUND', source: SOURCE_INFO }
    };
  }

  const params = searchParams instanceof URLSearchParams
    ? searchParams
    : new URLSearchParams(Object.entries(searchParams || {}).map(([k, v]) => [k, String(v)]));
  const args = buildArgs(params, config.map);
  const parsed = z.object(config.schema).safeParse(args);
  if (!parsed.success) {
    return {
      status: 400,
      body: {
        error: 'Parameter tidak valid.',
        code: 'INVALID_PARAMS',
        issues: parsed.error.issues.map((issue) => ({
          path: (issue.path || []).join('.'),
          message: issue.message
        })),
        source: SOURCE_INFO
      }
    };
  }

  try {
    return { status: 200, body: stripForbiddenKeys(config.run(parsed.data)) };
  } catch (err) {
    if (err instanceof McpToolError) {
      return {
        status: statusForToolError(err),
        body: { error: err.message, code: err.code, source: SOURCE_INFO }
      };
    }
    console.error(`[duta-ai-rest:${action}] error:`, err?.message || err);
    return {
      status: 500,
      body: {
        error: 'Terjadi kesalahan internal saat membaca data Duta e-dukasi.',
        code: 'INTERNAL_ERROR',
        source: SOURCE_INFO
      }
    };
  }
}

function requestUrl(req, action) {
  const rawUrl = typeof req?.url === 'string' && req.url.startsWith('/') ? req.url : `/api/ai/${action}`;
  return new URL(rawUrl, 'https://dutaedukasi.vercel.app');
}

export function createAiRestHandler(action) {
  if (!AI_REST_ACTIONS[action]) {
    throw new Error(`Unknown AI REST action: ${action}`);
  }
  return async function handler(req, res) {
    const method = String(req?.method || 'GET').toUpperCase();
    const headers = { ...COMMON_HEADERS };

    if (method === 'OPTIONS') {
      res.statusCode = 204;
      for (const [key, value] of Object.entries(headers)) res.setHeader(key, value);
      res.end();
      return;
    }
    if (method !== 'GET') {
      res.statusCode = 405;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('Allow', 'GET, OPTIONS');
      for (const [key, value] of Object.entries(headers)) res.setHeader(key, value);
      res.end(JSON.stringify({
        error: 'Metode tidak diizinkan. Gunakan GET.',
        code: 'METHOD_NOT_ALLOWED',
        source: SOURCE_INFO
      }));
      return;
    }

    const result = runAiRest(action, requestUrl(req, action).searchParams);
    res.statusCode = result.status;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader(
      'Cache-Control',
      result.status === 200
        ? 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400'
        : 'no-store'
    );
    for (const [key, value] of Object.entries(headers)) res.setHeader(key, value);
    res.end(JSON.stringify(result.body));
  };
}
