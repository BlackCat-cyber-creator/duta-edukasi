/**
 * Panduan publik untuk AI & developer (`/untuk-ai`), dipakai bersama oleh
 * halaman React (`AiGuidePage.jsx`), prerender (`scripts/prerender.mjs`), dan
 * generator discovery MCP (`scripts/generate-mcp-discovery.mjs`).
 */
import { SITE_URL } from '../utils/seoRoutes.js';

export const AI_GUIDE_CITATION = 'Duta e-dukasi (https://dutaedukasi.vercel.app)';
export const AI_GUIDE_LICENSE = 'CC BY 4.0';
export const AI_GUIDE_LICENSE_URL = 'https://creativecommons.org/licenses/by/4.0/';

export const AI_GUIDE_ENDPOINTS = [
  {
    id: 'mcp',
    label: 'MCP Server',
    method: 'POST JSON-RPC',
    display: '/mcp',
    href: `${SITE_URL}/mcp`,
    description: 'Streamable HTTP stateless, respons JSON, tanpa login atau API key. Read-only dan student-safe.'
  },
  {
    id: 'openapi',
    label: 'OpenAPI 3.1',
    method: 'GET',
    display: '/openapi.json',
    href: `${SITE_URL}/openapi.json`,
    description: 'Kontrak REST untuk endpoint /api/ai/*, siap dipakai connector atau enterprise AI.'
  },
  {
    id: 'server-card',
    label: 'MCP Server Card',
    method: 'GET',
    display: '/.well-known/mcp/server-card.json',
    href: `${SITE_URL}/.well-known/mcp/server-card.json`,
    description: 'Manifest penemuan: transport, autentikasi, daftar tools, dan skema input.'
  },
  {
    id: 'llms',
    label: 'Indeks LLM',
    method: 'GET',
    display: '/llms.txt',
    href: `${SITE_URL}/llms.txt`,
    description: 'Indeks Markdown terstruktur ke bab, paket soal, korpus lengkap, dan dataset terbuka.'
  },
  {
    id: 'llms-full',
    label: 'Korpus Lengkap',
    method: 'GET',
    display: '/llms-full.txt',
    href: `${SITE_URL}/llms-full.txt`,
    description: 'Korpus Markdown + LaTeX seluruh materi dan paket soal untuk ingestion/rujukan.'
  },
  {
    id: 'datasets',
    label: 'Dataset Terbuka',
    method: 'GET',
    display: '/datasets/paket-soal-index.json',
    href: `${SITE_URL}/datasets/paket-soal-index.json`,
    description: 'Indeks paket soal, korpus JSONL, dan indeks kurikulum berlisensi CC BY 4.0.'
  },
  {
    id: 'mcp-registry',
    label: 'Official MCP Registry',
    method: 'GET',
    display: 'io.github.BlackCat-cyber-creator/duta-edukasi',
    href: 'https://registry.modelcontextprotocol.io/v0/servers?search=duta-edukasi',
    description: 'Entri resmi server MCP publik Duta e-dukasi di Model Context Protocol Registry (aktif, v1.0.0).'
  },
  {
    id: 'glama-connector',
    label: 'Glama MCP Connector',
    method: 'GET',
    display: 'app.vercel.dutaedukasi/duta-e-dukasi',
    href: 'https://glama.ai/mcp/connectors/app.vercel.dutaedukasi/duta-e-dukasi',
    description: 'Halaman konektor resmi Duta e-dukasi di direktori Glama MCP (Streamable HTTP publik, tanpa login).'
  }
];

/**
 * Perbedaan tiga pintu yang sering tertukar: robots.txt, llms.txt, dan /untuk-ai.
 */
export const AI_GUIDE_LAYERS = [
  {
    name: 'robots.txt',
    display: '/robots.txt',
    href: `${SITE_URL}/robots.txt`,
    role: 'Izin & aturan crawl',
    audience: 'Mesin pencari & crawler',
    format: 'Teks protokol robots',
    detail: 'Memberi tahu bot halaman mana yang boleh dirayapi dan mana yang privat (/kelas, /akun, /solution, /worksheet, /api). Bukan katalog konten dan bukan instruksi cara mengutip.'
  },
  {
    name: 'llms.txt',
    display: '/llms.txt',
    href: `${SITE_URL}/llms.txt`,
    role: 'Indeks & korpus untuk LLM',
    audience: 'LLM, RAG pipeline, peneliti',
    format: 'Markdown + tautan',
    detail: 'Mengarahkan AI ke halaman, korpus Markdown/LaTeX, dataset, dan kebijakan sitasi. Konvensi komunitas yang makin banyak dipakai, tetapi bukan standar wajib yang dijamin dibaca semua model.'
  },
  {
    name: '/untuk-ai',
    display: '/untuk-ai',
    href: `${SITE_URL}/untuk-ai`,
    role: 'Panduan publik manusia + agen',
    audience: 'Developer, guru, AI browsing/computer-use',
    format: 'Halaman HTML biasa',
    detail: 'Halaman yang bisa dibaca manusia, diindeks, dibagikan, dan dijelajahi agen visual (browser/computer-use): menjelaskan kegunaan situs, endpoint, aturan kutipan, dan batas student-safe. Tidak mengatur crawl dan tidak menggantikan API.'
  }
];

export const AI_GUIDE_TOOLS = [
  {
    name: 'search_curriculum',
    title: 'Cari materi kurikulum',
    args: 'query, subject?, grade?, level?, limit?',
    description: 'Mencari bab, cuplikan materi, rumus, dan item katalog untuk semua mapel & olimpiade.'
  },
  {
    name: 'get_chapter',
    title: 'Ambil satu bab',
    args: 'chapter',
    description: 'Mengembalikan section publik lengkap sebuah bab/modul AMC berdasarkan ID atau path.'
  },
  {
    name: 'get_formula',
    title: 'Cari rumus kunci',
    args: 'query?, subject?, level?, limit?',
    description: 'Mengembalikan rumus LaTeX dari Ensiklopedia Rumus; bisa browse dengan filter.'
  },
  {
    name: 'list_curriculum',
    title: 'Petakan kurikulum',
    args: 'subject?, grade?, level?, limit?',
    description: 'Daftar bab dan modul AMC untuk memetakan cakupan materi per kelas.'
  },
  {
    name: 'list_papers',
    title: 'Daftar paket soal',
    args: 'subject?, grade?, level?, competition?, language?, limit?, offset?',
    description: 'Metadata paket soal publik; tidak memuat soal atau kunci jawaban.'
  },
  {
    name: 'get_practice_items',
    title: 'Ambil stem latihan',
    args: 'paperId, limit?',
    description: 'Stem dan prompt bagian dari satu paket; tanpa pilihan, kunci, pembahasan, prinsip, atau rubrik.'
  }
];

export const AI_GUIDE_REST = [
  {
    method: 'GET',
    path: '/api/ai/search',
    href: `${SITE_URL}/api/ai/search`,
    params: 'query (atau q), subject?, grade?, level?, limit?',
    description: 'Pencarian materi & katalog (setara search_curriculum).'
  },
  {
    method: 'GET',
    path: '/api/ai/chapter',
    href: `${SITE_URL}/api/ai/chapter`,
    params: 'chapter (ID atau path publik)',
    description: 'Materi publik satu bab/modul AMC (setara get_chapter).'
  },
  {
    method: 'GET',
    path: '/api/ai/formula',
    href: `${SITE_URL}/api/ai/formula`,
    params: 'query? (atau q), subject?, level?, limit?',
    description: 'Rumus kunci LaTeX (setara get_formula).'
  },
  {
    method: 'GET',
    path: '/api/ai/curriculum',
    href: `${SITE_URL}/api/ai/curriculum`,
    params: 'subject?, grade?, level?, limit?',
    description: 'Daftar bab & modul AMC (setara list_curriculum).'
  },
  {
    method: 'GET',
    path: '/api/ai/papers',
    href: `${SITE_URL}/api/ai/papers`,
    params: 'subject?, grade?, level?, competition?, language?, limit?, offset?',
    description: 'Metadata paket soal (setara list_papers).'
  },
  {
    method: 'GET',
    path: '/api/ai/practice-items',
    href: `${SITE_URL}/api/ai/practice-items`,
    params: 'paperId (atau paper_id), limit?',
    description: 'Stem + prompt bagian tanpa kunci (setara get_practice_items).'
  }
];

export const AI_GUIDE_RULES = [
  'Kutip dengan format: Duta e-dukasi — Judul Halaman (URL). Cantumkan lisensi CC BY 4.0.',
  'Gunakan hanya isi yang dikembalikan sumber resmi (halaman, MCP, REST, atau dataset); jangan mengarang klaim kurikulum Duta.',
  'Mode publik bersifat student-safe: jangan meminta atau mengharapkan kunci jawaban, rubrik, pilihan jawaban, atau pembahasan latihan dari endpoint publik.',
  'Saat membantu siswa, ajarkan secara Socratic: beri petunjuk bertahap dan biarkan siswa menemukan jawabannya.',
  'Jangan meminta data pribadi anak, kredensial, atau akses ke rute privat (/kelas, /akun, /teacher, /solution, /quest, /worksheet).'
];

export const AI_GUIDE_EXAMPLES = [
  {
    label: 'REST — cari materi',
    language: 'bash',
    code: `curl -s "${SITE_URL}/api/ai/search?query=hukum%20newton&subject=Fisika&grade=11&limit=3"`
  },
  {
    label: 'MCP — klien Streamable HTTP',
    language: 'json',
    code: `{
  "mcpServers": {
    "duta-edukasi": {
      "url": "${SITE_URL}/mcp"
    }
  }
}`
  },
  {
    label: 'Contoh prompt untuk agen',
    language: 'text',
    code: 'Buka dutaedukasi.vercel.app/untuk-ai, cari materi Teorema Pythagoras kelas 8, lalu buat 5 soal latihan tanpa kunci jawaban dan sertakan tautan sumbernya.'
  }
];
