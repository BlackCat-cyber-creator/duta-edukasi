# Duta e-dukasi — Mandatory SEO, Exposure & Post-Deploy Indexing Rules

> **Core Principle:** Exposure and search indexing are mission-critical. Any change that adds, renames, or updates public pages, Paket Soal, curriculum chapters, hubs, metadata, JSON-LD, or routing on `https://dutaedukasi.vercel.app` is **NOT complete** at `git push`. A release is complete **only after** live production verification AND search engine indexing submissions (IndexNow, Google Search Console, Bing Webmaster Tools) are completed or explicitly handed off if login is required.

Full step-by-step commands, URLs, and hygiene checklists live in [`docs/SEO_INDEXING_RUNBOOK.md`](docs/SEO_INDEXING_RUNBOOK.md).

---

## 1. Pre-Deploy Gate (MANDATORY)

Before committing or pushing any change:
1. **Run full verification:**
   - `npm run build` (regenerates manifest, AI catalog with `items` & `formulas`, `api/_content-index.json`, `public/openapi.json`, `public/.well-known/mcp/server-card.json`, Vite bundle, 444+ prerendered HTML pages, `.md` twins, datasets, `llms*.txt`, `rss.xml`, and `sitemap.xml`)
   - `npm run lint` (must exit `0` with `0` warnings and `0` errors)
   - `npm run audit` (must exit `0` with `0` errors across `paper-instructions`, `paper-marks`, `paper-figure`, and all content schema checks)
   - `npm test` (must pass 100%, including `tests/seoAudit.test.js`, `tests/deployConfig.test.js`, `tests/papers.test.js`, and `tests/aiAssistant.test.js`)
2. **Keep OG cards accurate:** If published paper count changes significantly, regenerate `public/brand/og/*.png` via `python scripts/generate-og-images.py` before building.
3. **Protect SEO invariants:**
   - Never break existing public URLs, chapter IDs, `/solution/...` QR routes, or `vercel.json` redirects (`/ipa/kelas-10..12` → `/fisika/kelas-10..12`, `/prestasi` → `/tentang#prestasi`).
   - Never delete or break verification & discovery files:
     - `public/googlebd291c9eb4b652d2.html` (Google Search Console)
     - `public/BingSiteAuth.xml` + `msvalidate.01` in `index.html` (Bing Webmaster Tools)
     - `public/dutaedukasi-indexnow-key.txt` (IndexNow)
     - `public/robots.txt`, `public/opensearch.xml`
   - Keep `vercel.cleanUrls` unset/false so verification `.html` files are never redirected.
   - Keep `G-G2BZYXCEFM` GA4 tracking intact in `index.html` and `src/utils/analytics.js` (active on production host `dutaedukasi.vercel.app` only).
   - Never commit `.claude/`, `.env`, `dist/`, `scratch/`, or `content-inbox/`.

---

## 2. Live Deploy Verification Gate (MANDATORY BEFORE INDEXING)

Wait for Vercel to finish deploying the new commit to `https://dutaedukasi.vercel.app`, and **verify live production endpoints BEFORE pinging any search engine**:
1. Confirm `https://dutaedukasi.vercel.app/sitemap.xml` returns HTTP `200` with the updated `<loc>` count, `xmlns:image`, and new URLs.
2. Confirm representative new/updated pages return HTTP `200` (and legacy redirects return HTTP `308`).
3. Confirm `/robots.txt` returns `200` (including `Disallow: /app.html` for all bots) and `/` serves `G-G2BZYXCEFM`.

> **Never** run `npm run indexnow` or resubmit sitemaps in GSC/Bing before confirming the new build is live—otherwise crawlers re-fetch the stale deployment.

---

## 3. Mandatory Post-Deploy Indexing Protocol

After every content, route, or SEO release is confirmed live on `https://dutaedukasi.vercel.app`, execute **all** of the following:

### A. IndexNow (Bing, Yandex, Naver, Seznam, Yep)
- Run `npm run indexnow` (executes `scripts/ping-indexnow.mjs` in incremental **streaming** mode against `.indexnow-state.json` + `dist/sitemap.xml`: single-URL `GET` for `<= 10` changed/new URLs, small `50`-URL chunks for `> 10` URLs — avoid full-sitemap `--all` batch dumps except for full-site migrations).
- For targeted changes or fresh local state, use `--url=/path` or `--since=YYYY-MM-DD` (or `--seed-state` to snapshot without pinging), and verify `IndexNow status: 200 OK` (or `202 Accepted` / `0 URL berubah` when already synced).

### B. Google Search Console (`https://search.google.com/search-console`)
- Select property **`https://dutaedukasi.vercel.app/`**.
- **Sitemaps (`Peta Situs`):** Resubmit `sitemap.xml` and confirm status **`Sukses`** with the updated discovered page count (`Halaman yang ditemukan`).
- **URL Inspection (`Inspeksi URL`):** For high-priority new hubs, landing pages, or newly published papers, run **Request Indexing (`Minta Pengindeksan`)**.
- **Issues & Enhancements (`Halaman` & `Penyempurnaan`):** Whenever an indexing reason or structured-data error (e.g., `Soal Latihan` / `Quiz`, `Breadcrumb`, `FAQ`) is fixed, click **Validate Fix (`Validasi Perbaikan`)**.

### C. Bing Webmaster Tools (`https://www.bing.com/webmasters`)
- Select property **`https://dutaedukasi.vercel.app/`**.
- **Sitemaps:** Ensure `https://dutaedukasi.vercel.app/sitemap.xml` is submitted and shows status **Success** with the current URL count.
- **URL Submission / IndexNow:** Verify IndexNow submissions are received under **IndexNow** and optionally submit priority new URLs under **URL Submission**.
- **Site Scan / SEO Reports:** Check for any newly reported crawl, canonical, or metadata issues.

### D. AI/GEO & Feed Endpoints
- Confirm HTTP `200` on `/llms.txt`, `/llms-full.txt`, `/rss.xml`, `/datasets/paket-soal-index.json`, `/datasets/kurikulum-index.json`, `/opensearch.xml`, and sample `.md` page twins.

### E. Authentication / Login Handling
- If Google Search Console or Bing Webmaster Tools requires login or 2FA during an agent browser session, **stop and ask the user** to sign in in the browser pane, then resume and complete the submission. Never silently skip indexing.

---

## 4. Content Hygiene & Paper Ingestion Rules (MANDATORY)

1. **`instructions` is strictly student-facing:** Write 1–2 concise sentences stating only the question/part count, format, marks, and genuine exam or mathematical rules (such as physical constants like $g$, notation definitions like $\lfloor x \rfloor$, or calculator rules).
2. **NEVER leak internal ingestion, OCR, skip, or archive notes into `instructions`:** Terms such as `dilewati`, `skipped`, `omitted`, `dropped`, missing PDF diagrams, OCR/transkrip notes, `scraped`, `naskah sumber`, `arsip PDF`, `terverifikasi`, `tanpa kunci bawaan`, `dinomori ulang`, or `rekonstruksi` must ALWAYS go into the paper file's top `/** ... */` JSDoc header comment. This is enforced automatically as an `ERROR` by the `paper-instructions` rule in [`scripts/audit-content.mjs`](scripts/audit-content.mjs).
3. **Protect KaTeX & answer privacy:** Every LaTeX expression in `instructions`, `stem`, `prompt`, `solution`, and `principle` must parse under KaTeX with `throwOnError: true`, and figure `alt`/`caption` strings must never leak `answerNumeric` values.

---

## 5. AI Study Assistant & Google/Firebase Architecture Guardrails

1. **Google + Firebase only:** Keep the AI Study Assistant strictly on Firebase Auth verification (`api/_firebaseAuth.js`) + Google Gemini API (`api/ai-chat.js`) unless explicitly requested otherwise. Never add unofficial consumer-account OAuth wrappers or client-unprotected API keys.
2. **Single-model config & Vercel env override awareness:** Default model is single-model `gemini-helium` with **no model fallback chain** (`catalog-fallback` + local formulas handle upstream errors directly). Legacy defaults (`gemini-2.5-flash-lite`, `gemini-4-hydrogen`) in `GEMINI_MODEL` are ignored by `api/ai-chat.js` (`LEGACY_DEFAULT_MODELS`) so older Vercel overrides cannot pin deprecated models; explicit new overrides (e.g., `gemini-flash-lite-latest`) are still honored.
3. **Thinking-model & timeout safety:**
   - Always send explicit `thinkingConfig` (`minimal` on general concept queries and `low` on `/paket-soal/` or problem-part queries for `gemini-helium`; `'minimal'` for `gemini-3.*` or `-latest` overrides), keep `maxOutputTokens: 2048` for `gemini-helium`, filter out `part.thought === true` blocks when extracting replies, and retain the 1-time HTTP `400` retry without `thinkingConfig`.
   - Maintain explicit `AbortController` timeouts on both Firebase ID token verification (`4s`) and the single Gemini upstream call (`12s`), and keep `vercel.json` `functions["api/ai-chat.js"].maxDuration: 30`.
4. **Widget UX & Socratic RAG hygiene:**
   - Keep `AiAssistantPanel` mounted when the widget closes (`.ai-widget-drawer.is-hidden`) so collapsing or navigating never aborts in-flight requests or clears chat state; keep visible `fallbackReason` warnings and a `Coba lagi` button when falling back to catalog mode.
   - Keep all `keyFormulas` indexed in `api/_catalog.json` & `public/ai-catalog.json` ([`scripts/generate-ai-catalog.mjs`](scripts/generate-ai-catalog.mjs)), pass active page/question context lazily via [`src/utils/aiPageContext.js`](src/utils/aiPageContext.js) (**NEVER** include `.answer`, `.solution`, or `.rubric` so Socratic tutoring stays intact), keep fuzzy matching disabled on `keywords`/`meta` (`token.length >= 6` elsewhere) to prevent cross-subject false positives, and suppress recommendation chips on pure concept/formula queries (`shouldShowRecommendations`).

---

## 6. MCP & AI Discovery Sync Rules (Continuous Content Updates)

1. **Routine content updates (auto-synced — no registry re-publish needed):** When adding or updating curriculum chapters, formulas, practice papers, or solutions, `npm run build` automatically regenerates `api/_catalog.json`, `api/_content-index.json`, `public/openapi.json`, `public/.well-known/mcp/server-card.json`, `.md` twins, `llms*.txt`, and `sitemap.xml`. Pushing to `main` automatically updates live `/mcp` and `/api/ai/*` on Vercel — **do NOT re-publish `server.json` to the Official MCP Registry or re-submit Glama** for content-only updates. Run normal live verification + incremental streaming `npm run indexnow` + GSC/Bing sitemap check.
2. **MCP contract, tool, or endpoint changes:** When editing tool names, schemas, or descriptions in `api/_dutaMcp.js` or REST endpoints in `api/_aiRest.js`, run `npm run build` (which runs `scripts/generate-mcp-discovery.mjs`), keep `src/data/aiGuide.js` (`AI_GUIDE_TOOLS` / `AI_GUIDE_REST`) in sync, validate `public/openapi.json`, and bump `version` in `server.json` + run `mcp-publisher publish` **only** when public server metadata, transport/endpoint URL, or released version changes.
3. **Student-safe & privacy invariants:** Never expose `answer`, `answerNumeric`, `solution`, `bestSolution`, `conceptualSolution`, `rubric`, `principle`, or `correctAnswer`, and never return private paths (`/akun`, `/kelas`, `/teacher`, `/quest`, `/worksheet`, `/solution`, `/api`, `/app.html`) in MCP or `/api/ai/*` responses.
