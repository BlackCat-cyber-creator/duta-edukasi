# AI Discovery & MCP Session Handoff

> **For future AI agents/engineers continuing this repository.**  
> Session date: **2026-12-18** · Repo: `C:\Users\USER\Downloads\Study` · GitHub: `BlackCat-cyber-creator/duta-edukasi` · Branch: `main` · Live: `https://dutaedukasi.vercel.app`

## 1. What was built in this session

Duta e-dukasi now has a complete **public, read-only, student-safe AI discovery layer** on top of its existing prerendered curriculum/paper content:

1. **MCP server** at `https://dutaedukasi.vercel.app/mcp` (stateless Streamable HTTP, JSON responses, no login).
2. **REST API** at `https://dutaedukasi.vercel.app/api/ai/*` (6 GET endpoints, same logic as MCP tools).
3. **OpenAPI 3.1.0 spec** at `/openapi.json` (Redocly-validated).
4. **MCP Server Card** at `/.well-known/mcp/server-card.json` (generated from live `tools/list`).
5. **Public guide page** at `/untuk-ai` (React + prerendered HTML; explains robots.txt vs llms.txt vs `/untuk-ai`, endpoints, tools, citation rules, examples, computer-use guidance).
6. **Discovery generation pipeline** integrated into `npm run build`.
7. **Tests and docs** covering protocol, safety, REST, discovery sync, SEO/prerender, and Vercel config.
8. **Production deployment + indexing**: push triggered Vercel deploy; live verification passed; IndexNow, Google Search Console, and Bing Webmaster Tools updated.
9. **ChatGPT custom MCP connector** added to the owner's ChatGPT account and tested live against production.

The owner completed **Step 4 (public registry/thin-client listing) in another project**, so do not duplicate or overwrite that work here unless asked.

## 2. Commits and deployment state

| Commit | Message | State |
| :--- | :--- | :--- |
| `7c92a5f` | `feat(mcp): add read-only student-safe MCP server` | Pushed to `origin/main` |
| `acc6db1` | `feat(ai): add OpenAPI, MCP server card, REST endpoints, and /untuk-ai guide` | Pushed to `origin/main` |
| `fc50c5e..acc6db1` | Push range | Live on Vercel production |
| (next commit) | Docs handoff only | Check `git log -1` |

- Push to `main` automatically deploys production on Vercel (connected via dashboard; no local `.vercel/project.json`).
- Live domain: `https://dutaedukasi.vercel.app`.
- Existing legacy redirects `/prestasi` and `/ipa/kelas-10..12` remain working (`308`).

## 3. Endpoint reference (live)

| URL | Method | Purpose |
| :--- | :--- | :--- |
| `/mcp` | `POST` JSON-RPC | Stateless Streamable HTTP MCP endpoint. `GET` returns `405`; `OPTIONS` supports CORS. No session ID. Body limit `128 KiB`. |
| `/api/mcp` | `POST` JSON-RPC | Direct Vercel Function alias (rewrite target for `/mcp`). |
| `/api/ai/search` | `GET` | Search curriculum/chunks/catalog. Params: `query` (alias `q`), `subject`, `grade`, `level`, `limit` (1–10). |
| `/api/ai/chapter` | `GET` | One public chapter/AMC module. Params: `chapter` (ID or public path; aliases `path`, `id`). |
| `/api/ai/formula` | `GET` | LaTeX formula lookup/browse. Params: `query` (alias `q`), `subject`, `level`, `limit` (1–20). |
| `/api/ai/curriculum` | `GET` | List chapters/AMC modules. Params: `subject`, `grade`, `level`, `limit` (1–200). |
| `/api/ai/papers` | `GET` | Paper metadata only. Params: `subject`, `grade`, `level`, `competition`, `language`, `limit` (1–50), `offset`. |
| `/api/ai/practice-items` | `GET` | Student-safe stems/prompts. Params: `paperId` (alias `paper_id`), `limit` (1–20). |
| `/openapi.json` | `GET` | OpenAPI 3.1.0 contract for the 6 `/api/ai/*` endpoints. `security: []`, `x-mcp-endpoint`, `x-mcp-server-card`, `externalDocs` → `/untuk-ai`. |
| `/.well-known/mcp/server-card.json` | `GET` | MCP discovery manifest (transport, auth, license, citation, tools with JSON schemas). |
| `/untuk-ai` | `GET` | Public human + agent guide. Also in `sitemap.xml`, footer, `llms.txt`, and `robots.txt` comments. |
| `/llms.txt` | `GET` | AI index/corpus links, now includes `/untuk-ai`, `/mcp`, `/openapi.json`, server card. |

### MCP tools (6, all read-only + student-safe)

| Tool | Input | Notes |
| :--- | :--- | :--- |
| `search_curriculum` | `query`, `subject?`, `grade?`, `level?`, `limit?` | Search content chunks + catalog; max 2 chunks/page. |
| `get_chapter` | `chapter` | ID (e.g. `sd4-bab2-pecahan`) or public path. Returns sections. |
| `get_formula` | `query?`, `subject?`, `level?`, `limit?` | Formula search; browse requires `subject` or `level` when query is empty/generic. |
| `list_curriculum` | `subject?`, `grade?`, `level?`, `limit?` | Chapters + AMC modules. |
| `list_papers` | `subject?`, `grade?`, `level?`, `competition?`, `language?`, `limit?`, `offset?` | Metadata only (no questions/keys). |
| `get_practice_items` | `paperId`, `limit?` | Stems + part prompts only; no options/keys/solutions/principle/rubric. |

Tool annotations: `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`.

## 4. Architecture and files

### MCP + shared tools
- `api/_dutaMcp.js`
  - Loads `api/_catalog.json` and `api/_content-index.json` lazily (cached per instance).
  - Exports pure functions: `searchCurriculum`, `getChapter`, `getFormula`, `listCurriculum`, `listPapers`, `getPracticeItems`.
  - Exports `MCP_TOOL_SCHEMAS` (single source of Zod input shapes for MCP + REST).
  - Exports `createDutaMcpServer`, `handleMcpWebRequest`, `McpToolError`, `SOURCE_INFO`, `SITE_URL`, etc.
  - Uses `McpServer` + `WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true, maxRequestBodySize: 128 * 1024 })`.
  - Canonical citations always use `https://dutaedukasi.vercel.app` (never request `Origin`/Host).
- `api/mcp.js`
  - Vercel Node adapter translating `(req, res)` → Web `Request` → `handleMcpWebRequest` → `Response`.
  - Strips hop-by-hop and `content-length` headers; accepts parsed object/string/Buffer bodies; handles `GET`/`OPTIONS`/errors.

### REST wrapper
- `api/_aiRest.js`
  - `AI_REST_ACTIONS` maps actions to schemas + tool functions + query aliases.
  - `runAiRest(action, searchParams)` (pure-ish, used in tests) and `createAiRestHandler(action)` (Vercel handler).
  - Converts numeric query params; uppercases `level`; validates via Zod; returns `400 INVALID_PARAMS`, `404 NOT_FOUND`, `405 METHOD_NOT_ALLOWED`, or `500 INTERNAL_ERROR`.
  - Success headers: CORS `*`, `Cache-Control: public, max-age=300, s-maxage=3600, stale-while-revalidate=86400`, `X-Robots-Tag: noindex, nofollow`; error responses `no-store`.
- Thin wrappers: `api/ai/search.js`, `chapter.js`, `formula.js`, `curriculum.js`, `papers.js`, `practice-items.js`.

### Discovery generation
- `scripts/generate-mcp-discovery.mjs` (run automatically by `npm run build`; also `npm run mcp:discovery`)
  - Calls MCP `tools/list` in-process, writes `public/.well-known/mcp/server-card.json` from exact tool definitions.
  - Writes `public/openapi.json` (6 paths, schemas, `security: []`, license `CC-BY-4.0`, `externalDocs` `/untuk-ai`).
  - Deterministic (no timestamps) so rebuilds don't create fake diffs.
  - **Do not hand-edit generated `public/openapi.json` or `public/.well-known/mcp/server-card.json` permanently** — change the generator/data and rerun.
- `package.json` build chain:
  `generate-paper-manifest → generate-ai-catalog → generate-ai-content-index → generate-mcp-discovery → vite build → prerender`.

### `/untuk-ai` page
- `src/data/aiGuide.js` — shared data: endpoints, layers (`robots.txt`/`llms.txt`/`/untuk-ai`), tools, REST list, rules, examples, citation/license.
- `src/components/AiGuidePage.jsx` — React page (lazy-loaded via `src/App.jsx`), uses `useDocumentMeta(AI_GUIDE_META)`.
- `src/styles/14-ai-guide.css` — imported last in `src/index.css`.
- `src/utils/seoMeta.js` — exports `AI_GUIDE_META` (`path: '/untuk-ai'`).
- `src/App.jsx` — adds `/untuk-ai` route + footer link.
- `scripts/prerender.mjs` — imports `AI_GUIDE_*`, generates static `dist/untuk-ai.html` with breadcrumb JSON-LD, adds `/untuk-ai` to sitemap, footer link, and `llms.txt` entries.
- `public/robots.txt` — comments list `/untuk-ai`, `/openapi.json`, server card.
- `README.md` — `/untuk-ai` row and docs links.

### Vercel config (`vercel.json`)
- `functions`: `api/ai-chat.js` (30s), `api/mcp.js` (30s), `api/ai/*.js` (30s).
- `rewrites` (order matters; catch-all `/(.*)` must remain last):
  - `/untuk-ai` → `/untuk-ai.html`
  - `/api/(.*)` → `/api/$1`
  - `/api/ai/(.*)` → `/api/ai/$1`
  - `/mcp` → `/api/mcp`
- `headers`:
  - `/(openapi\.json|\.well-known/mcp/server-card\.json)` → JSON content type, CORS `*`, cache `public, max-age=3600, stale-while-revalidate=86400`.
  - `/mcp` → `X-Robots-Tag: noindex, nofollow`.
  - Existing `/api/...` noindex header applies to `/api/ai/*`.

## 5. Safety invariants (do not break)

1. **Student-safe by source:** public content and practice stems come only from `api/_content-index.json`, which is generated without `answer`, `answerNumeric`, `solution`, `rubric`, `principle`, or `correctAnswer`. `get_practice_items` parses only `:stem` and `:parts` chunks; no options/keys/rubric.
2. **Defense in depth:** `stripForbiddenKeys` recursively removes forbidden fields before returning MCP payloads.
3. **Only canonical public URLs:** every `path` must start with `/`; private prefixes `/akun`, `/kelas`, `/teacher`, `/quest`, `/worksheet`, `/solution`, `/api/` are rejected/never returned. All `url`s use `https://dutaedukasi.vercel.app`.
4. **Attribution:** every payload includes `source` metadata and results carry `citation`, `license: "CC BY 4.0"`, and canonical URLs.
5. **Read-only:** no MCP/REST endpoint writes data, calls AI models, requires auth, or exposes private routes.
6. **No x402/payments copied from API Studio:** API Studio’s MCP pattern was used as architecture reference only. Duta’s public layer is free and unauthenticated. Future paid teacher/school tools must be separate authenticated/B2B work, not mixed into public student-safe tools.
7. **Existing SEO invariants from `AGENTS.md`** remain mandatory: don’t break URLs, redirects, verification files, `robots.txt`, GA4, `vercel.cleanUrls` must stay unset, etc.

## 6. Tests and verification

### Automated

- `tests/mcpServer.test.js` — 21 tests: tools, annotations, official MCP SDK Client flow (`initialize → listTools → callTool`), protocol edge cases (`GET`/`PUT`/`OPTIONS`, `Accept` normalization, malformed JSON, >128 KiB body), Vercel adapter, forbidden-key/private-URL scans, no answer leakage, deploy config assertions.
- `tests/aiDiscovery.test.js` — 19 tests: OpenAPI structure/operations/handlers, server card exact sync with `initialize` + `tools/list`, all REST actions/aliases/validation/errors, Vercel handlers GET/OPTIONS/POST, `/untuk-ai` data + SSR + post-build `dist` checks, sitemap/llms/robots sync.
- `tests/deployConfig.test.js` — updated for `/untuk-ai`, `/api/ai/*`, `/mcp`, functions, headers.
- `tests/seoAudit.test.js` — includes `AI_GUIDE_META`; post-build audit checks unique titles/descriptions, one H1, no broken internal links, JSON-LD.
- `docs/MCP_SERVER.md` — technical reference for the MCP/discovery layer.

**Last full gate results (2026-12-18):**
- `npm run build` — passed, **444 prerendered pages** (was 443 before `/untuk-ai`).
- `npm run lint` — passed, 0 warnings / 0 errors.
- `npm run audit` — passed, **0 errors**; 108 pre-existing content warnings.
- `npm test` — **41 files, 518 tests passed**.
- `npx --yes @redocly/cli@latest lint public/openapi.json` — **valid**.
- Dependency note: upgraded `zod` to `4.6.7` to remove a direct high-severity advisory from `zod 3.25`; remaining `npm audit` items are pre-existing transitive Firebase/React Router/etc. advisories.

### Live production checks (after deploy)

All passed:
- `/untuk-ai` 200, one H1, MCP/OpenAPI/tool content present.
- `/openapi.json` 200 (`openapi 3.1.0`, 6 paths).
- `/.well-known/mcp/server-card.json` 200 (6 tools, `streamable-http`).
- `/mcp` 200 for `initialize`, `tools/list`, `tools/call` (`get_practice_items` returned count=1, no forbidden keys, no session header).
- All 6 `/api/ai/*` endpoints 200, `source.citation` present, no forbidden keys.
- `/sitemap.xml` 200, **444 URLs**, includes `/untuk-ai`, `xmlns:image` intact.
- `/robots.txt` 200, `Disallow: /app.html` present.
- `/` 200 with GA4 `G-G2BZYXCEFM`.
- Legacy `/prestasi` and `/ipa/kelas-10` → `308`; legacy chapter path → `308`.
- Sample chapter/paper/`.md`, `llms.txt`/`llms-full.txt`, `rss.xml`, both dataset JSON endpoints, `opensearch.xml`, `/ai-catalog.json` → 200.
- `llms.txt` contains `/untuk-ai`, `/mcp`, `/openapi.json`.

### Indexing completed

- **IndexNow:** `npm run indexnow` sent 444 URLs → `IndexNow status: 200 OK`.
- **Google Search Console** (`https://dutaedukasi.vercel.app/` property, logged in as owner):
  - Sitemap resubmitted → dialog “Peta Situs berhasil dikirimkan”.
  - URL Inspection for `https://dutaedukasi.vercel.app/untuk-ai` → “Pengindeksan diminta” (priority crawl queue).
- **Bing Webmaster Tools** (`dutaedukasi.vercel.app` selected):
  - Sitemap resubmitted → alert “successfully submitted for processing”; known sitemap had old 443 count and status Processing at check time.
  - IndexNow dashboard: **444 URLs submitted in last 21 hours**, source `Self`, list includes `/untuk-ai`.
- **Bing top recommendations screenshot (owner-provided):**
  1. “Avoid IndexNow Batch Mode to prevent excessive server load and potential indexing delays.” — advisory because `ping-indexnow.mjs` submits the whole sitemap in one batch. Future improvement: submit only changed/new URLs or smaller batches. No code changed for this in-session.
  2. “Your site does not have enough inbound links from high quality domains.” — long-term authority/backlink advice, not a technical error.

### ChatGPT custom MCP connector test (live)

Added in owner’s ChatGPT (Plugins → Add → Add custom MCP server):
- Name: `Duta e-dukasi`
- Server URL: `https://dutaedukasi.vercel.app/mcp`
- Authentication: `No authentication`
- Connected; appears in Plugins → Manage and in chat “Add files and more”.

Live tests:
1. Prompt: “Duta e-dukasi Cari materi Hukum Newton untuk Fisika Kelas 11. Sebutkan 2 hasil teratas beserta tautan sumbernya, dan jangan membocorkan kunci jawaban.”
   - ChatGPT called the plugin, returned **Bab 1: Dinamika Partikel dan Hukum Newton** and **Fisika Kelas 11 – Daftar Materi dan Bab** with official Duta links; stated keys/practice solutions were not included.
2. Prompt: “Duta e-dukasi Ambil 1 soal dari paket fis10-kinematika2-p1. Tampilkan hanya stem dan prompt bagiannya, tanpa kunci jawaban, pilihan, pembahasan, atau rubrik.”
   - ChatGPT returned only Soal 1 — Gerak Parabola stem + parts (a)–(e), citation, and confirmed no key/options/solution/rubric.

## 7. Known gotchas for future agents

1. **SEO internal-link audit:** `tests/seoAudit.test.js` checks every `href="/..."` in `dist/*.html` against `distRoutes` (prerendered pages). `/mcp` and `/api/ai/*` are not page routes, so in `/untuk-ai` or other prerendered HTML they **must be absolute URLs** (`https://dutaedukasi.vercel.app/mcp`, etc.) or skipped by extension. Do not add `href="/mcp"` or `href="/api/ai/search"` as raw relative anchors in prerender/SSR output.
2. **Generated files must stay in sync:** if you change tool names/descriptions/schemas in `api/_dutaMcp.js`, run `node scripts/generate-mcp-discovery.mjs` (or build) and update `src/data/aiGuide.js` so `tests/aiDiscovery.test.js` passes. `AI_GUIDE_TOOLS` names must equal MCP tools; `AI_GUIDE_REST` paths must equal OpenAPI paths.
3. **`public/.well-known` is copied by Vite to `dist/.well-known`** — verified working on Vercel. Don’t move it unless you add an equivalent rewrite.
4. **`vercel.json` rewrite order:** `/api/ai/(.*)` must be before `/mcp` and catch-all `/(.*)` → `/app.html`; catch-all must stay last. `cleanUrls` remains unset.
5. **Vercel body parsing:** Vercel Node functions pass parsed JSON object in `req.body`; `api/mcp.js` serializes it for Web `Request`. Don’t assume `req.body` is a raw string.
6. **`api/_dutaMcp.js` loads ~2.7 MB `_content-index.json`**; retrieval BM25 is cached per content-index object. Don’t rebuild index per call or return raw chunks without filtering public paths.
7. **Tool error semantics:** semantic errors return HTTP 200 with MCP `isError: true` for protocol calls (SDK behavior); REST maps `McpToolError` codes to HTTP 400/404/500. Keep this distinction.
8. **Do not commit `.claude/`, `.env`, `dist/`, `scratch/`, `content-inbox/`.** Public generated discovery files (`public/openapi.json`, `public/.well-known/mcp/server-card.json`) are intentionally tracked.
9. **No `vercel` local project link** in repo; production deploy happens via GitHub → Vercel integration on `main`.
10. **Skydive is macOS-only** and was not tested on this Windows machine. The `/untuk-ai` page documents public browsing instructions for computer-use agents; if testing on macOS, verify pages open without login and stable URLs work.

## 8. What is NOT done / next steps

- **Step 4 (registry listing / thin-client MCP repo):** owner already did this in another project; don’t redo it here.
- **Gemini:** public discoverability relies on Google Search indexing / grounding (already submitted via GSC + sitemap). A **Gemini Enterprise custom connector** requires Gemini Enterprise/Workspace licensing and admin setup; not configured in this session. Consumer Gemini Skills/Gems with uploaded files are static and not needed now.
- **Other computer-use agents:** not run on this machine; public site is designed to be agent-friendly.
- **Optional future hardening (not requested yet):**
  - Incremental/changed-only IndexNow submissions (avoid whole-sitemap batch).
  - Per-IP/edge rate limiting/observability for public MCP/REST (currently public read-only with 128 KiB MCP body cap; Vercel defaults otherwise).
  - Authenticated teacher tools / answer-key BFF if product needs it — keep separate from public student-safe tools.
  - Add `/api/ai/*` and `/mcp` usage monitoring / AI referral analytics.
  - Keep `@modelcontextprotocol/sdk`/`zod` updated and re-validate `public/openapi.json` with Redocly after changes.
  - Clean up pre-existing `npm audit` advisories carefully (do not run `npm audit fix --force` blindly).

## 9. Quick commands

```bash
# Regenerate discovery artifacts only
node scripts/generate-mcp-discovery.mjs

# Full gate before commit/push
npm run build
npm run lint
npm run audit
npm test
npx --yes @redocly/cli@latest lint public/openapi.json

# Post-deploy (only after live verification!)
npm run indexnow
```

Live smoke checks (examples):

```bash
curl -s https://dutaedukasi.vercel.app/api/ai/search?query=hukum%20newton\&limit=2
curl -s https://dutaedukasi.vercel.app/openapi.json
curl -s https://dutaedukasi.vercel.app/.well-known/mcp/server-card.json
curl -s -X POST https://dutaedukasi.vercel.app/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

## 10. Source of truth for session changes

- `docs/MCP_SERVER.md` — detailed MCP/discovery technical reference (updated this session).
- `docs/AI_DISCOVERY_HANDOFF.md` — this handoff.
- `AGENTS.md` — mandatory SEO/deploy/indexing/hygiene rules; still applies.
- `docs/DUTA_LIVE_ARCHITECTURE_AND_DECISIONS.md` — unrelated live-classroom invariants; do not touch.
- API Studio reference (outside this repo): `C:\Users\USER\Downloads\API Studio\products\x402-agent-hub\src\remote-mcp.ts` — pattern source for stateless MCP; do not copy secrets/payments into Duta.

## 11. Sesi lanjutan 2026-12-18 (setelah MCP): reset kuis & pembahasan semua mapel

Setelah sesi MCP di atas, pengguna melaporkan dua hal dan meminta perbaikannya: (1) hasil evaluasi latihan dari bab/paket sebelumnya terbawa otomatis ke bab/paket berikutnya sebelum tombol periksa ditekan, dan (2) pembahasan soal kurang jelas/terstruktur (contoh `sma11-b3-17` hanya `1. ŷ = 44 2. e = 41 − 44 = −3`). Pengguna lalu meminta format pembahasan baru diterapkan ke seluruh mapel & kelas.

**Commit terkait:** `6735845` (reset kuis + pembahasan Matematika Kelas 11 + tes regresi + devDependency `react-test-renderer`) dan `e84fcd6` (2.105 pembahasan tersisa + baris baru `Jawaban` Biologi di `src/data/biologi/author.js`). `e84fcd6` sudah live di Vercel dan IndexNow 444 URL → `200 OK`; GSC/Bing belum disubmit (butuh login owner).

**Ringkasan perubahan:**
- `ChapterQuiz.jsx` mereset jawaban/skor/status diperiksa saat `chapterId` berubah; `PublicHandbook.jsx` memberi `key={currentChapter.id}` pada `ChapterQuiz` dan `key={activeAmcChapter.id}` pada `AmcChapterView`; `AmcChapterView.jsx` ikut reset state AMC. Tes regresi: `tests/chapterQuizReset.test.js` (pindah bab dan paket TKA).
- Seluruh **2.225 soal** (Matematika 4–12: 1.100; IPA 4–9: 480; Fisika 10–12: 255; Kimia 10–12: 195; Biologi 10–12: 195) memakai format baku `**Diketahui:**` → `**Ditanya:**` → `**Langkah Penyelesaian:**` → `**Jawaban:**` / `**Konsep:**` → `**Analisis:**` → `**Jawaban:**`; untuk IPA/Fisika/Kimia/Biologi diakhiri baris `Jawaban: **X**.`. Tidak ada perubahan pada soal, opsi, kunci, petunjuk, atau ID.
- Verifikasi akhir: `npm run lint` lolos, `npm run audit` 0 error (108 warning lama), `npm test` 42 file / 520 tes lulus, `npm run build` lolos (444 halaman), validasi mandiri 2.225 pembahasan (struktur, kunci, KaTeX) lolos, halaman live contoh di semua mapel sudah memuat pembahasan baru.

**Detail lengkap + daftar periksa audit untuk AI dengan reasoning lebih kuat:** lihat [`docs/AI_HANDOFF_QUIZ_PEMBAHASAN.md`](AI_HANDOFF_QUIZ_PEMBAHASAN.md).

## 12. Audit & penyempurnaan pasca-handoff (2026-12-20)

Audit menyeluruh terhadap pekerjaan OpenCode menemukan beberapa celah kecil yang telah diperbaiki:
- **Pre-filter pencarian MCP & REST (`src/utils/aiContentRetriever.js`, `src/utils/aiRetriever.js`, `api/_dutaMcp.js`):** filter `subject`, `grade`, dan `level` pada `search_curriculum` dan `get_formula` kini diterapkan sebelum pemotongan top-N/diversitas subjek sehingga kueri berfilter (mis. `statistika` Matematika Kelas 11 atau `energi` Biologi) tidak mengembalikan 0 hasil palsu, sambil tetap mempertahankan perilaku default `/api/ai-chat`.
- **Guard path privat & sanitasi REST (`api/_dutaMcp.js`, `api/_aiRest.js`):** `PRIVATE_PATH_PREFIXES` diperbaiki dari `'/api/'` menjadi `'/api'` (plus `'/app.html'`), `FORBIDDEN_RESULT_KEYS` menambah `bestSolution` dan `conceptualSolution`, dan `runAiRest` kini menjalankan `stripForbiddenKeys`.
- **Rendering `*italic*`, JSON-LD `Quiz`, dan `.md` twins (`src/components/MathRenderer.jsx`, `scripts/prerender.mjs`):** mendukung `*teks*` miring aman di UI dan prerender (mis. nama ilmiah IPA), menaikkan batas `answerExplanation` ke `1200` karakter khusus untuk kurikulum/AMC/TKA (paket soal tetap `500` agar HTML tetap di bawah 1 MB), dan memisahkan `**Pembahasan:**` dengan baris kosong pada `.md` bab yang bertingkat.
- **Konfigurasi, salinan publik, dan kebersihan (`vercel.json`, `src/data/aiGuide.js`, `src/components/AiGuidePage.jsx`, `docs/MCP_SERVER.md`):** `/api/ai/(.*)` dipindah sebelum `/api/(.*)`, penyebutan internal "Skydive" di `/untuk-ai` diganti frasa netral agen browser/computer-use, status `MCP_SERVER.md` disinkronkan, dan folder temp `%TEMP%\opencode` dibersihkan.
- **Distribusi & backlink (2026-12-20):**
  - Metadata GitHub `BlackCat-cyber-creator/duta-edukasi` diperbarui (`homepage: https://dutaedukasi.vercel.app`, deskripsi, 12 topics); `server.json` & `glama.json` ditambahkan (`d2a5c8a`).
  - Duta e-dukasi ditambahkan sebagai Flagship Case Study #2 di portofolio Cap'n J (`https://jevon-one.vercel.app`, repo `BlackCat-cyber-creator/Jevon`, commit `cbfefc8`).
  - **Official MCP Registry:** `io.github.BlackCat-cyber-creator/duta-edukasi` v1.0.0 berhasil dipublikasikan dan berstatus `active` (`https://registry.modelcontextprotocol.io/v0/servers?search=duta-edukasi`), dicantumkan di `/untuk-ai` dan `README.md`.
  - **Glama Connector (live):** [`app.vercel.dutaedukasi/duta-e-dukasi`](https://glama.ai/mcp/connectors/app.vercel.dutaedukasi/duta-e-dukasi) (`200 OK`, badge SVG live; tautan balik dipasang di `/untuk-ai` dan `README.md`; klaim kepemilikan opsional di `/admin`). Listing source `/mcp/servers/...` tidak aktif karena memerlukan `Dockerfile`.
  - **Smithery:** `/new` mengembalikan `404` (penerbitan mandiri dihentikan per 31 Oktober 2026).
  - **`punkpeye/awesome-remote-mcp-servers` PR #9281:** [PR #9281](https://github.com/punkpeye/awesome-remote-mcp-servers/pull/9281) dibuka dari branch `BlackCat-cyber-creator:add-duta-edukasi` (menunggu review maintainer).
  - **Aturan sinkronisasi update materi berkala:** terdokumentasi di `AGENTS.md` (§6) dan `docs/MCP_SERVER.md` (update konten biasa cukup `npm run build` + `git push` tanpa re-publish `server.json`).
