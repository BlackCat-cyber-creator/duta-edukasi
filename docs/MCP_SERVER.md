# Duta e-dukasi MCP Server & AI Discovery

> Untuk ringkasan lengkap sesi implementasi, status live, indexing, dan guardrail agen berikutnya, lihat [`AI_DISCOVERY_HANDOFF.md`](AI_DISCOVERY_HANDOFF.md).

Server MCP publik, **read-only**, dan **student-safe** untuk konten Duta e-dukasi. Dibangun dengan pola *stateless Streamable HTTP* seperti MCP di API Studio (`products/x402-agent-hub/src/remote-mcp.ts`), tetapi tanpa pembayaran dan tanpa sesi.

Tahap 1 (MCP) dan Tahap 2 (discovery: OpenAPI, server card, `/untuk-ai`, REST `/api/ai/*`) sudah diterapkan.

## Endpoint

| Alamat | Keterangan |
| :--- | :--- |
| `https://dutaedukasi.vercel.app/mcp` | Endpoint MCP publik (rewrite Vercel → `/api/mcp`) |
| `https://dutaedukasi.vercel.app/api/mcp` | Alias langsung ke Vercel Function `api/mcp.js` |
| `https://dutaedukasi.vercel.app/openapi.json` | Spesifikasi OpenAPI 3.1.0 untuk REST `/api/ai/*` |
| `https://dutaedukasi.vercel.app/.well-known/mcp/server-card.json` | Server card MCP (tools, skema, transport, autentikasi) |
| `https://dutaedukasi.vercel.app/api/ai/*` | REST read-only: `search`, `chapter`, `formula`, `curriculum`, `papers`, `practice-items` |
| `https://dutaedukasi.vercel.app/untuk-ai` | Panduan publik HTML untuk manusia, developer, dan agen |

- MCP: `POST` JSON-RPC 2.0; `GET` menjawab `405` (tanpa SSE stream); `OPTIONS` untuk CORS.
- Respons MCP berupa JSON (`enableJsonResponse: true`), tanpa `Mcp-Session-Id`.
- REST `/api/ai/*`: `GET` (plus `OPTIONS`), JSON, CORS `*`, `Cache-Control` publik untuk 200 dan `no-store` untuk error.
- Tidak perlu login, API key, atau akun OpenAI/Google untuk memanggil endpoint publik ini.
- Batas body MCP: `128 KiB`; header `Cache-Control: no-store`, `X-Robots-Tag: noindex, nofollow`.

### Tiga pintu yang berbeda

| Berkas/halaman | Fungsi |
| :--- | :--- |
| `/robots.txt` | Izin dan aturan crawl; memblokir rute privat dan `/api/`. |
| `/llms.txt` | Indeks/korpus Markdown untuk LLM; menautkan bab, dataset, `.md` twins, dan kebijakan sitasi. |
| `/untuk-ai` | Halaman HTML publik yang menjelaskan cara memakai, mengutip, dan menghubungkan konten; dibaca manusia maupun agen visual. |

## Tools

| Tool | Fungsi | Argumen utama |
| :--- | :--- | :--- |
| `search_curriculum` | Cari bab, cuplikan materi, dan item katalog | `query`, `subject?`, `grade?`, `level?`, `limit?` (1–10) |
| `get_chapter` | Ambil satu bab/modul AMC lengkap dengan section publik | `chapter` (ID atau path publik) |
| `get_formula` | Cari rumus kunci LaTeX; bisa browse dengan filter | `query?`, `subject?`, `level?`, `limit?` (1–20) |
| `list_curriculum` | Petakan bab & modul AMC | `subject?`, `grade?`, `level?`, `limit?` (1–200) |
| `list_papers` | Metadata paket soal (tanpa soal/kunci) | `subject?`, `grade?`, `level?`, `competition?`, `language?`, `limit?`, `offset?` |
| `get_practice_items` | Stem + prompt bagian dari satu paket soal | `paperId`, `limit?` (1–20) |

Alur yang disarankan untuk klien AI:

```text
search_curriculum → get_chapter / get_formula / list_papers → get_practice_items
```

## Invarian keamanan

1. **Sumber student-safe:** cuplikan dan butir latihan hanya diambil dari `api/_content-index.json`, yang memang tidak memuat `answer`, `answerNumeric`, `solution`, `rubric`, `principle`, atau `correctAnswer`.
2. **Tidak ada kunci jawaban:** `get_practice_items` hanya mengembalikan `stem` dan `prompts`; pilihan jawaban, kunci, pembahasan, prinsip, dan rubrik tidak pernah dikirim.
3. **Defense in depth:** `stripForbiddenKeys` membuang field terlarang dari setiap payload sebelum dikirim.
4. **Hanya URL publik kanonik:** semua `path`/`url` harus dimulai dari `/` dan bukan `/akun`, `/kelas`, `/teacher`, `/quest`, `/worksheet`, `/solution`, `/api/`; URL selalu memakai origin `https://dutaedukasi.vercel.app`.
5. **Atribusi wajib:** setiap hasil membawa `citation`, `license: "CC BY 4.0"`, dan `source`.
6. **Read-only:** semua tools ber-annotation `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`.

## Menguji lokal

```bash
node scripts/generate-mcp-discovery.mjs
npx vitest run tests/mcpServer.test.js tests/aiDiscovery.test.js tests/deployConfig.test.js tests/seoAudit.test.js
npm run lint
npm test
npm run audit
npm run build
```

`scripts/generate-mcp-discovery.mjs` (juga dijalankan otomatis oleh `npm run build`) membangkitkan:

- `public/.well-known/mcp/server-card.json` — diambil langsung dari `tools/list` MCP agar selalu sinkron
- `public/openapi.json` — kontrak OpenAPI 3.1 untuk enam endpoint `/api/ai/*`

Test `tests/mcpServer.test.js` mencakup:

- 6 tools, annotation, skema input, dan hasil utama
- kompatibilitas dengan MCP SDK Client resmi (`initialize → listTools → callTool`)
- protocol `GET`/`PUT`/`OPTIONS`, `Accept` normalization, body >128 KiB, JSON rusak
- adapter Vercel `api/mcp.js` (body objek hasil parser Vercel dan body string)
- pemindaian field terlarang, marker jawaban, dan URL privat pada semua output tools
- konfigurasi `vercel.json`: rewrite `/mcp`, `maxDuration: 30`, dan header `noindex`

Test `tests/aiDiscovery.test.js` mencakup:

- validasi OpenAPI 3.1: path, operationId, parameter, respons, handler nyata, tanpa field jawaban
- server card sama persis dengan `initialize` dan `tools/list` MCP
- seluruh endpoint REST `/api/ai/*`: hasil, alias parameter, validasi 400/404, CORS, cache, method 405
- halaman `/untuk-ai`: SSR, data pembeda `robots.txt`/`llms.txt`, tautan resmi, dan artefak `dist/`
- sinkronisasi `sitemap.xml`, `llms.txt`, dan `robots.txt`

Contoh koneksi dari klien MCP yang mendukung remote Streamable HTTP:

```json
{
  "mcpServers": {
    "duta-edukasi": {
      "url": "https://dutaedukasi.vercel.app/mcp"
    }
  }
}
```

## Berkas terkait

- `api/_dutaMcp.js` — tools, skema Zod bersama, server MCP, dan handler Web Request
- `api/mcp.js` — adapter Vercel Serverless untuk MCP
- `api/_aiRest.js` + `api/ai/*.js` — REST read-only `/api/ai/*` dengan validasi Zod yang sama
- `scripts/generate-mcp-discovery.mjs` — generator `openapi.json` & server card
- `src/data/aiGuide.js`, `src/components/AiGuidePage.jsx`, `src/styles/14-ai-guide.css` — halaman `/untuk-ai`
- `tests/mcpServer.test.js`, `tests/aiDiscovery.test.js` — test MCP, REST, discovery, dan halaman
- `vercel.json` — rewrite `/mcp`, `/api/ai/*`, `/untuk-ai`, fungsi `maxDuration: 30`, header noindex/CORS

## Alur saat menambah atau memperbarui materi & soal

1. **Update materi, rumus, paket soal, atau pembahasan biasa (otomatis):**
   - Jalankan `npm run build` → `npm run lint` → `npm run audit` → `npm test`, lalu `git push` ke `origin main` (diikuti verifikasi live dan `npm run indexnow` inkremental serta cek sitemap GSC/Bing).
   - `npm run build` otomatis membangun ulang `api/_catalog.json`, `api/_content-index.json`, `public/openapi.json`, `public/.well-known/mcp/server-card.json`, `.md` twins, `llms*.txt`, dan `sitemap.xml`, sehingga `/mcp` dan `/api/ai/*` di Vercel langsung menyajikan materi terbaru.
   - **Tidak perlu** publish ulang `server.json` ke Official MCP Registry atau submit ulang ke Glama untuk update konten biasa.
2. **Perubahan kontrak/skema tool MCP atau endpoint REST:**
   - Perbarui `api/_dutaMcp.js` / `api/_aiRest.js` serta `src/data/aiGuide.js` (`AI_GUIDE_TOOLS` / `AI_GUIDE_REST`), jalankan `npm run build` (otomatis menjalankan `scripts/generate-mcp-discovery.mjs`), dan validasi `public/openapi.json`.
   - Naikkan `version` di `server.json` lalu jalankan `mcp-publisher publish` **hanya** jika metadata server publik, URL endpoint/transport, atau versi rilis berubah.

## Status & tahap lanjutan

- Tahap 3 (selesai): konektor MCP kustom di ChatGPT sudah teruji live terhadap produksi (`/mcp`).
- Tahap 4 (live & distribusi direktori):
  - **Official MCP Registry (live):** `io.github.BlackCat-cyber-creator/duta-edukasi` v1.0.0 (`https://registry.modelcontextprotocol.io/v0/servers?search=duta-edukasi`), memakai `server.json` di root repo.
  - **Glama Connector (live):** [`app.vercel.dutaedukasi/duta-e-dukasi`](https://glama.ai/mcp/connectors/app.vercel.dutaedukasi/duta-e-dukasi) (tautan balik sudah dipasang di `/untuk-ai` dan `README.md`; klaim kepemilikan opsional dapat dilakukan di `/admin`). Listing `/mcp/servers/...` meminta `Dockerfile` untuk paket lokal.
  - **Smithery:** penerbitan mandiri (`/new`) dihentikan oleh Smithery per 31 Oktober 2026 (`404`).
  - **PR `punkpeye/awesome-remote-mcp-servers`:** [PR #9281](https://github.com/punkpeye/awesome-remote-mcp-servers/pull/9281) sudah dibuka (branch `BlackCat-cyber-creator:add-duta-edukasi`, menunggu review maintainer) dengan tautan balik ke `/untuk-ai` dan badge Glama connector sesuai `CONTRIBUTING.md`. Catatan: `awesome-mcp-servers` dikhususkan untuk paket instalasi lokal (meminta `Dockerfile`), sedangkan `awesome-remote-mcp-servers` sesuai untuk endpoint remote `/mcp`.
- Tahap 5 (opsional, belum diminta): tools guru berautentikasi dan paket B2B terpisah dari endpoint publik student-safe, ditambah rate limiting & analitik rujukan `/api/ai/*`.
