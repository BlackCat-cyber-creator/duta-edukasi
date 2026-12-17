# Duta e-dukasi MCP Server — Tahap 1

Server MCP publik, **read-only**, dan **student-safe** untuk konten Duta e-dukasi. Dibangun dengan pola *stateless Streamable HTTP* seperti MCP di API Studio (`products/x402-agent-hub/src/remote-mcp.ts`), tetapi tanpa pembayaran dan tanpa sesi.

## Endpoint

| Alamat | Keterangan |
| :--- | :--- |
| `https://dutaedukasi.vercel.app/mcp` | Endpoint MCP publik (rewrite Vercel → `/api/mcp`) |
| `https://dutaedukasi.vercel.app/api/mcp` | Alias langsung ke Vercel Function `api/mcp.js` |

- Metode: `POST` JSON-RPC 2.0; `GET` menjawab `405` (tanpa SSE stream); `OPTIONS` untuk CORS.
- Respons JSON (`enableJsonResponse: true`), tanpa `Mcp-Session-Id`.
- Tidak perlu login, API key, atau akun OpenAI/Google untuk memanggil endpoint ini.
- Batas body: `128 KiB`; header `Cache-Control: no-store`, `X-Robots-Tag: noindex, nofollow`.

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
npx vitest run tests/mcpServer.test.js tests/deployConfig.test.js
npm run lint
npm test
npm run audit
npm run build
```

Test `tests/mcpServer.test.js` mencakup:

- 6 tools, annotation, skema input, dan hasil utama
- kompatibilitas dengan MCP SDK Client resmi (`initialize → listTools → callTool`)
- protocol `GET`/`PUT`/`OPTIONS`, `Accept` normalization, body >128 KiB, JSON rusak
- adapter Vercel `api/mcp.js` (body objek hasil parser Vercel dan body string)
- pemindaian field terlarang, marker jawaban, dan URL privat pada semua output tools
- konfigurasi `vercel.json`: rewrite `/mcp`, `maxDuration: 30`, dan header `noindex`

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

- `api/_dutaMcp.js` — tools, server MCP, dan handler Web Request
- `api/mcp.js` — adapter Vercel Serverless
- `tests/mcpServer.test.js` — test unit, protokol, keamanan, dan adapter
- `vercel.json` — rewrite `/mcp`, fungsi `api/mcp.js`, header `noindex`

## Tahap berikutnya

- Tahap 2: `openapi.json`, `/.well-known/mcp/server-card.json`, halaman `/untuk-ai`
- Tahap 3: koneksi dan uji di ChatGPT, Gemini, dan computer-use agent
- Tahap 4: listing registry (MCP Registry/Glama) dan repositori thin-client publik
- Tahap 5: tools guru berautentikasi dan paket B2B (jika sudah tervalidasi)
