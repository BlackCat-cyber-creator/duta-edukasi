/**
 * Generates public AI discovery artifacts from the live MCP tool registry:
 * - public/.well-known/mcp/server-card.json  (tools/list schemas, exact match)
 * - public/openapi.json                      (OpenAPI 3.1 for /api/ai/*)
 *
 * Deterministic: no timestamps, so repeated builds do not create fake diffs.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  CONTENT_LICENSE,
  MCP_SERVER_NAME,
  MCP_SERVER_VERSION,
  SITE_URL,
  SOURCE_INFO,
  handleMcpWebRequest
} from '../api/_dutaMcp.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const SERVER_CARD_PATH = path.join(PUBLIC_DIR, '.well-known/mcp/server-card.json');
const OPENAPI_PATH = path.join(PUBLIC_DIR, 'openapi.json');

const toolsResponse = await handleMcpWebRequest(new Request(`${SITE_URL}/mcp`, {
  method: 'POST',
  headers: {
    'content-type': 'application/json',
    accept: 'application/json, text/event-stream'
  },
  body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} })
}));
if (!toolsResponse.ok) {
  throw new Error(`Gagal membaca tools/list MCP: HTTP ${toolsResponse.status}`);
}
const toolsPayload = await toolsResponse.json();
const tools = toolsPayload?.result?.tools;
if (!Array.isArray(tools) || tools.length === 0) {
  throw new Error('tools/list MCP tidak mengembalikan daftar tools.');
}

const serverCard = {
  serverInfo: {
    name: MCP_SERVER_NAME,
    version: MCP_SERVER_VERSION
  },
  description:
    'Read-only, student-safe access to Duta e-dukasi public K-12 STEM content (Matematika, IPA, Fisika, Kimia, Biologi, AMC, TKA, UTBK/SNBT, Cambridge IGCSE, olimpiade). No answer keys, rubrics, or private routes.',
  homepage: `${SITE_URL}/untuk-ai`,
  documentation: `${SITE_URL}/untuk-ai`,
  transport: {
    type: 'streamable-http',
    url: `${SITE_URL}/mcp`,
    stateless: true,
    jsonResponse: true
  },
  authentication: {
    required: false,
    schemes: []
  },
  license: CONTENT_LICENSE,
  citation: SOURCE_INFO.citation,
  configSchema: {
    type: 'object',
    properties: {}
  },
  tools,
  resources: [],
  prompts: []
};

const errorResponse = (description) => ({
  description,
  content: {
    'application/json': {
      schema: { $ref: '#/components/schemas/Error' }
    }
  }
});
const okResponse = (description, schemaRef) => ({
  description,
  content: {
    'application/json': {
      schema: { $ref: schemaRef }
    }
  }
});
const queryParam = (name, schema, description, required = false) => ({
  name,
  in: 'query',
  required,
  description,
  schema
});
const LEVEL_SCHEMA = { type: 'string', enum: ['SD', 'SMP', 'SMA'] };
const GRADE_SCHEMA = { type: 'integer', minimum: 1, maximum: 12 };
const SOURCE_REF = { $ref: '#/components/schemas/Source' };

const openapi = {
  openapi: '3.1.0',
  info: {
    title: 'Duta e-dukasi AI Content API',
    version: MCP_SERVER_VERSION,
    summary: 'Read-only, student-safe curriculum, formula, paper metadata, and practice-stem API for AI agents.',
    description:
      'Public REST surface for Duta e-dukasi. Mirrors the read-only MCP tools at /mcp without answer keys, options, rubrics, solutions, or private routes. All responses include citation URLs and CC BY 4.0 license metadata. Practice stems are available through /api/ai/practice-items in student-safe form.',
    license: {
      name: 'CC BY 4.0',
      identifier: 'CC-BY-4.0'
    },
    'x-citation': SOURCE_INFO.citation
  },
  servers: [
    { url: SITE_URL, description: 'Production' }
  ],
  security: [],
  externalDocs: {
    description: 'Panduan AI & Developer (MCP, OpenAPI, llms.txt, aturan kutipan)',
    url: `${SITE_URL}/untuk-ai`
  },
  'x-mcp-endpoint': `${SITE_URL}/mcp`,
  'x-mcp-server-card': `${SITE_URL}/.well-known/mcp/server-card.json`,
  'x-agent-guide': `${SITE_URL}/untuk-ai`,
  tags: [
    { name: 'Kurikulum', description: 'Materi, bab, dan rumus publik.' },
    { name: 'Paket Soal', description: 'Metadata paket soal dan stem latihan student-safe.' }
  ],
  paths: {
    '/api/ai/search': {
      get: {
        tags: ['Kurikulum'],
        operationId: 'searchCurriculum',
        summary: 'Cari materi kurikulum, rumus, dan paket soal',
        description: 'Mencari bab, cuplikan materi student-safe, rumus, dan item katalog. Setara MCP tool search_curriculum.',
        'x-mcp-tool': 'search_curriculum',
        parameters: [
          queryParam('query', { type: 'string', minLength: 2, maxLength: 200 }, 'Topik atau pertanyaan. Alias: q.', true),
          queryParam('subject', { type: 'string', maxLength: 60 }, 'Filter mapel, mis. Matematika, IPA, Fisika, Kimia, Biologi, AMC 8, Olimpiade.'),
          queryParam('grade', GRADE_SCHEMA, 'Filter kelas 1–12.'),
          queryParam('level', LEVEL_SCHEMA, 'Filter jenjang.'),
          queryParam('limit', { type: 'integer', minimum: 1, maximum: 10, default: 5 }, 'Jumlah hasil.')
        ],
        responses: {
          200: okResponse('Hasil pencarian student-safe.', '#/components/schemas/SearchResponse'),
          400: errorResponse('Parameter tidak valid.'),
          500: errorResponse('Kesalahan internal.')
        }
      }
    },
    '/api/ai/chapter': {
      get: {
        tags: ['Kurikulum'],
        operationId: 'getChapter',
        summary: 'Ambil satu bab atau modul AMC',
        description: 'Mengembalikan section publik lengkap sebuah bab/modul AMC. Setara MCP tool get_chapter.',
        'x-mcp-tool': 'get_chapter',
        parameters: [
          queryParam('chapter', { type: 'string', minLength: 2, maxLength: 240 }, 'ID bab (mis. sd4-bab2-pecahan) atau path publik (mis. /matematika/kelas-4/bab2-pecahan). Alias: path, id.', true)
        ],
        responses: {
          200: okResponse('Bab publik beserta section-nya.', '#/components/schemas/ChapterResponse'),
          400: errorResponse('Parameter atau path tidak valid.'),
          404: errorResponse('Bab tidak ditemukan.'),
          500: errorResponse('Kesalahan internal.')
        }
      }
    },
    '/api/ai/formula': {
      get: {
        tags: ['Kurikulum'],
        operationId: 'getFormula',
        summary: 'Cari rumus kunci LaTeX',
        description: 'Mencari rumus kunci dari Ensiklopedia Rumus. query opsional bila memakai filter subject/level. Setara MCP tool get_formula.',
        'x-mcp-tool': 'get_formula',
        parameters: [
          queryParam('query', { type: 'string', maxLength: 160 }, 'Topik rumus, mis. energi kinetik. Alias: q.'),
          queryParam('subject', { type: 'string', maxLength: 60 }, 'Filter mapel.'),
          queryParam('level', LEVEL_SCHEMA, 'Filter jenjang.'),
          queryParam('limit', { type: 'integer', minimum: 1, maximum: 20, default: 6 }, 'Jumlah rumus.')
        ],
        responses: {
          200: okResponse('Rumus kunci dalam LaTeX + atribusi.', '#/components/schemas/FormulaResponse'),
          400: errorResponse('Parameter tidak valid.'),
          500: errorResponse('Kesalahan internal.')
        }
      }
    },
    '/api/ai/curriculum': {
      get: {
        tags: ['Kurikulum'],
        operationId: 'listCurriculum',
        summary: 'Daftar bab dan modul AMC',
        description: 'Memetakan cakupan bab kurikulum dan modul AMC. Setara MCP tool list_curriculum.',
        'x-mcp-tool': 'list_curriculum',
        parameters: [
          queryParam('subject', { type: 'string', maxLength: 60 }, 'Filter mapel.'),
          queryParam('grade', GRADE_SCHEMA, 'Filter kelas 1–12.'),
          queryParam('level', LEVEL_SCHEMA, 'Filter jenjang.'),
          queryParam('limit', { type: 'integer', minimum: 1, maximum: 200, default: 100 }, 'Jumlah item.')
        ],
        responses: {
          200: okResponse('Daftar bab dan modul AMC.', '#/components/schemas/CurriculumResponse'),
          400: errorResponse('Parameter tidak valid.'),
          500: errorResponse('Kesalahan internal.')
        }
      }
    },
    '/api/ai/papers': {
      get: {
        tags: ['Paket Soal'],
        operationId: 'listPapers',
        summary: 'Daftar metadata paket soal',
        description: 'Metadata paket soal publik; tidak memuat soal atau kunci jawaban. Setara MCP tool list_papers.',
        'x-mcp-tool': 'list_papers',
        parameters: [
          queryParam('subject', { type: 'string', maxLength: 60 }, 'Filter mapel.'),
          queryParam('grade', GRADE_SCHEMA, 'Filter kelas 1–12.'),
          queryParam('level', LEVEL_SCHEMA, 'Filter jenjang.'),
          queryParam('competition', { type: 'string', maxLength: 80 }, 'Filter kompetisi, mis. OSN, AMC, SASMO, UTBK.'),
          queryParam('language', { type: 'string', maxLength: 20 }, 'Filter bahasa: ID, EN, atau bilingual.'),
          queryParam('limit', { type: 'integer', minimum: 1, maximum: 50, default: 20 }, 'Jumlah paket.'),
          queryParam('offset', { type: 'integer', minimum: 0, maximum: 10000, default: 0 }, 'Offset paginasi.')
        ],
        responses: {
          200: okResponse('Halaman metadata paket soal.', '#/components/schemas/PapersResponse'),
          400: errorResponse('Parameter tidak valid.'),
          500: errorResponse('Kesalahan internal.')
        }
      }
    },
    '/api/ai/practice-items': {
      get: {
        tags: ['Paket Soal'],
        operationId: 'getPracticeItems',
        summary: 'Ambil stem latihan tanpa kunci',
        description: 'Mengembalikan stem dan prompt bagian dari satu paket soal publik. Tanpa pilihan, kunci, pembahasan, prinsip, atau rubrik. Setara MCP tool get_practice_items.',
        'x-mcp-tool': 'get_practice_items',
        parameters: [
          queryParam('paperId', { type: 'string', minLength: 2, maxLength: 120 }, 'ID paket soal, mis. fis10-kinematika2-p1. Alias: paper_id.', true),
          queryParam('limit', { type: 'integer', minimum: 1, maximum: 20, default: 10 }, 'Jumlah soal.')
        ],
        responses: {
          200: okResponse('Stem dan prompt bagian student-safe.', '#/components/schemas/PracticeItemsResponse'),
          400: errorResponse('Parameter tidak valid.'),
          404: errorResponse('Paket soal tidak ditemukan.'),
          500: errorResponse('Kesalahan internal.')
        }
      }
    }
  },
  components: {
    schemas: {
      Source: {
        type: 'object',
        required: ['name', 'url', 'license', 'licenseUrl', 'citation'],
        properties: {
          name: { type: 'string' },
          url: { type: 'string', format: 'uri' },
          license: { type: 'string' },
          licenseUrl: { type: 'string', format: 'uri' },
          citation: { type: 'string' }
        }
      },
      Error: {
        type: 'object',
        required: ['error', 'code'],
        properties: {
          error: { type: 'string' },
          code: { type: 'string' },
          issues: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                path: { type: 'string' },
                message: { type: 'string' }
              }
            }
          },
          source: SOURCE_REF
        }
      },
      SearchResult: {
        type: 'object',
        properties: {
          kind: { type: 'string' },
          type: { type: 'string' },
          id: { type: 'string' },
          title: { type: 'string' },
          heading: { type: 'string' },
          path: { type: 'string' },
          anchor: { type: 'string' },
          url: { type: 'string', format: 'uri' },
          subject: { type: 'string' },
          level: { type: 'string' },
          grade: { type: ['integer', 'null'] },
          topic: { type: 'string' },
          snippet: { type: 'string' },
          competition: { type: 'string' },
          language: { type: 'string' },
          itemCount: { type: 'integer' },
          citation: { type: 'string' },
          license: { type: 'string' }
        }
      },
      SearchResponse: {
        type: 'object',
        required: ['query', 'filters', 'count', 'results', 'source'],
        properties: {
          query: { type: 'string' },
          filters: { type: 'object' },
          count: { type: 'integer' },
          results: { type: 'array', items: { $ref: '#/components/schemas/SearchResult' } },
          source: SOURCE_REF
        }
      },
      ChapterResponse: {
        type: 'object',
        required: ['chapter', 'sectionCount', 'sections', 'source'],
        properties: {
          chapter: { type: 'object' },
          sectionCount: { type: 'integer' },
          sections: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                heading: { type: 'string' },
                text: { type: 'string' },
                anchor: { type: 'string' }
              }
            }
          },
          source: SOURCE_REF
        }
      },
      FormulaItem: {
        type: 'object',
        properties: {
          label: { type: 'string' },
          latex: { type: 'string' },
          chapterTitle: { type: 'string' },
          subject: { type: 'string' },
          level: { type: 'string' },
          path: { type: 'string' },
          url: { type: 'string', format: 'uri' },
          citation: { type: 'string' },
          license: { type: 'string' }
        }
      },
      FormulaResponse: {
        type: 'object',
        required: ['query', 'filters', 'totalMatches', 'count', 'results', 'source'],
        properties: {
          query: { type: 'string' },
          filters: { type: 'object' },
          totalMatches: { type: 'integer' },
          count: { type: 'integer' },
          results: { type: 'array', items: { $ref: '#/components/schemas/FormulaItem' } },
          note: { type: 'string' },
          source: SOURCE_REF
        }
      },
      CurriculumResponse: {
        type: 'object',
        required: ['filters', 'total', 'count', 'truncated', 'results', 'source'],
        properties: {
          filters: { type: 'object' },
          total: { type: 'integer' },
          count: { type: 'integer' },
          truncated: { type: 'boolean' },
          results: { type: 'array', items: { type: 'object' } },
          source: SOURCE_REF
        }
      },
      PaperSummary: {
        type: 'object',
        properties: {
          kind: { type: 'string' },
          type: { type: 'string' },
          id: { type: 'string' },
          title: { type: 'string' },
          path: { type: 'string' },
          url: { type: 'string', format: 'uri' },
          subject: { type: 'string' },
          level: { type: 'string' },
          grade: { type: 'integer' },
          topic: { type: 'string' },
          competition: { type: 'string' },
          language: { type: 'string' },
          itemCount: { type: 'integer' },
          citation: { type: 'string' },
          license: { type: 'string' }
        }
      },
      PapersResponse: {
        type: 'object',
        required: ['filters', 'offset', 'limit', 'total', 'count', 'hasMore', 'results', 'source'],
        properties: {
          filters: { type: 'object' },
          offset: { type: 'integer' },
          limit: { type: 'integer' },
          total: { type: 'integer' },
          count: { type: 'integer' },
          hasMore: { type: 'boolean' },
          results: { type: 'array', items: { $ref: '#/components/schemas/PaperSummary' } },
          source: SOURCE_REF
        }
      },
      PracticeItem: {
        type: 'object',
        properties: {
          no: { type: 'integer' },
          anchor: { type: 'string' },
          url: { type: 'string', format: 'uri' },
          stem: { type: 'string' },
          prompts: { type: 'string' },
          citation: { type: 'string' },
          license: { type: 'string' }
        }
      },
      PracticeItemsResponse: {
        type: 'object',
        required: ['paper', 'overview', 'totalQuestions', 'count', 'hasMore', 'items', 'source'],
        properties: {
          paper: { type: 'object' },
          overview: { type: 'string' },
          totalQuestions: { type: 'integer' },
          count: { type: 'integer' },
          hasMore: { type: 'boolean' },
          items: { type: 'array', items: { $ref: '#/components/schemas/PracticeItem' } },
          note: { type: 'string' },
          source: SOURCE_REF
        }
      }
    }
  }
};

fs.mkdirSync(path.dirname(SERVER_CARD_PATH), { recursive: true });
fs.writeFileSync(SERVER_CARD_PATH, `${JSON.stringify(serverCard, null, 2)}\n`);
fs.writeFileSync(OPENAPI_PATH, `${JSON.stringify(openapi, null, 2)}\n`);
console.log(`Generated MCP discovery: ${tools.length} tools -> public/.well-known/mcp/server-card.json & public/openapi.json`);
