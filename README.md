# Duta e-dukasi — Portal Belajar Matematika & Sains

Portal belajar terbuka dari **Bimbingan Belajar Duta Edukasi Pontianak** (Jl. Siam No. 37): materi per bab, contoh soal, kuis dengan pembahasan, paket soal ber-rubrik, latihan TKA, dan pembinaan olimpiade. Semua materi bisa dibuka **gratis tanpa login**, ringan di HP, dan tetap bisa dipakai offline (PWA).

Situs: **https://dutaedukasi.vercel.app** (domain lama `awesomemathj.vercel.app` dialihkan permanen ke sini).

---

## Isi untuk pelajar

| Bagian | Jenjang | Isi |
| :--- | :--- | :--- |
| Matematika | Kelas 4–12 (SD–SMA) | 55 bab · 1.100 soal latihan + pembahasan |
| IPA | Kelas 4–9 (SD–SMP) | 32 bab · 480 soal |
| Fisika | Kelas 10–12 (SMA) | 17 bab · 255 soal |
| Kimia | Kelas 10–12 (SMA) | 13 bab · 195 soal |
| Biologi | Kelas 10–12 (SMA) | 13 bab · 195 soal |
| Olimpiade AMC 8 / 10 / 12 | SMP–SMA | 36 bab konsep + latihan isian singkat |
| Paket Soal | SD–SMA & olimpiade | 191 paket (Matematika, IPA, Fisika, Kimia, Biologi, Tes Masuk SMA IBC, UTBK-SNBT, Cambridge IGCSE & Olimpiade OSN 9 cabang, AMC/AIME, SASMO, SMO, HKIMO, TIMO, SIMOC, IKMC, KSM, KMNR, IPhO, IChO, IOAA, IOI, IEO) dengan kunci & rubrik |
| Latihan TKA | Kelas 6, 9, 12 | 4 mata uji × Paket A/B (30 soal per paket) |

Setiap bab kurikulum berisi: pengantar, materi per subbab, rumus kunci, contoh soal bertahap, kesalahan yang sering terjadi, tips, dan latihan soal (mudah → sulit) yang bisa dicetak sebagai LKPD A4 ber-QR. Materi diselaraskan dengan Capaian Pembelajaran Kurikulum Merdeka (Keputusan Kepala BSKAP No. 046/H/KR/2025).

## Alamat utama

Menu atas hanya berisi tujuan belajar: **Materi · Olimpiade · Paket Soal · TKA · Rumus**. Halaman profil (Tentang, Prestasi, Pendiri, Program, Kontak) ada di footer.

| Alamat | Isi |
| :--- | :--- |
| `/` | Beranda: pilih mata pelajaran & kelas, cari materi |
| `/matematika`, `/ipa`, `/fisika`, `/kimia`, `/biologi` | Halaman hub per mata pelajaran sekolah |
| `/matematika/kelas-N/<bab>` | Bab Matematika (N = 4–12) |
| `/ipa/kelas-N/<bab>` | Bab IPA (N = 4–9) |
| `/fisika/kelas-N/<bab>`, `/kimia/…`, `/biologi/…` | Bab SMA (N = 10–12) |
| `/olimpiade` & `/olimpiade/<kompetisi>` | Pusat olimpiade & halaman khusus per kompetisi (OSN, SASMO, AMC, SMO, HKIMO, TIMO, SIMOC, IKMC, KSM, KMNR, IPhO, IChO, IOAA, IOI, IEO, Pembinaan) |
| `/olimpiade/amc-N/<bab>` | Bab AMC 8 / 10 / 12 |
| `/paket-soal`, `/paket-soal/english`, `/paket-soal/<mapel>/<slug>` | Arsip paket soal + rubrik & jalur berbahasa Inggris |
| `/tka`, `/tka/<paket>` | Latihan TKA |
| `/rumus`, `/daftar-isi` | Kumpulan rumus, daftar isi per topik |
| `/tentang` | Profil, pendiri & tim, **prestasi siswa** (`/tentang#prestasi`), lisensi |
| `/pendiri`, `/program`, `/kontak` | Profil pendiri, program bimbel, kontak & lokasi |
| `/quest/:id`, `/worksheet/:id`, `/solution/…` | PR murid, LKPD cetak ber-QR, pembahasan dari QR |
| `/akun` | Akun belajar (Masuk/Daftar Google & Email), sinkronisasi progres, bookmark & Asisten Belajar AI |
| `/untuk-ai` | Panduan publik AI & developer: MCP `/mcp`, OpenAPI `/openapi.json`, `llms.txt`, dataset & aturan kutipan |

Entri resmi **Official MCP Registry**: `io.github.BlackCat-cyber-creator/duta-edukasi` ([lihat di registry](https://registry.modelcontextprotocol.io/v0/servers?search=duta-edukasi)) · endpoint Streamable HTTP: `https://dutaedukasi.vercel.app/mcp`.

[![Duta e-dukasi MCP connector](https://glama.ai/mcp/connectors/app.vercel.dutaedukasi/duta-e-dukasi/badges/score.svg)](https://glama.ai/mcp/connectors/app.vercel.dutaedukasi/duta-e-dukasi) — Lihat konektor di [Glama MCP Connectors](https://glama.ai/mcp/connectors/app.vercel.dutaedukasi/duta-e-dukasi).

Alamat lama tetap berfungsi: `/prestasi` → `/tentang#prestasi` (pengalihan permanen di `vercel.json`), dan tautan `/?questId=…` / `/?pembahasan=1&grade=…` dari QR lama diarahkan oleh `QueryRedirectHandler` di `src/App.jsx`.

---

## Menjalankan proyek

Butuh Node.js 18+.

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # Vitest (konten, rute, konfigurasi deploy)
npm run lint     # oxlint
npm run audit    # validasi skema, marks, gambar, & instruksi paket (0 error)
npm run build    # manifest + katalog AI & rumus + vite build + scripts/prerender.mjs → dist/
npm run indexnow # kirim daftar URL dist/sitemap.xml ke IndexNow (pasca-deploy)
```

`npm run build` juga membuat HTML statis untuk setiap bab dan kompetisi, `sitemap.xml`, `rss.xml`, `llms.txt`, `llms-olimpiade.txt`, `llms-kurikulum.txt`, dan `llms-full.txt`. Untuk Asisten Belajar AI, build juga membangkitkan `api/_catalog.json` (judul & rumus) dan `api/_content-index.json` (chunk isi materi untuk RAG, tanpa kunci jawaban/rubrik). Untuk mengaktifkan Asisten Belajar AI penuh di `/api/ai-chat`, atur `GEMINI_API_KEY` di Vercel. Model bawaan adalah single-model `gemini-helium` tanpa rantai fallback model (`thinkingLevel: 'minimal'` untuk pertanyaan konsep umum dan `'low'` untuk soal paket; kegagalan upstream langsung jatuh ke rumus/katalog lokal). `GEMINI_MODEL` opsional untuk override eksplisit (mis. `gemini-flash-lite-latest`).

## Struktur folder

```
src/
├── App.jsx                 # rute, menu atas, footer
├── components/             # halaman (HomeHubPage, PublicHandbook, AboutPage, …)
│   ├── about/              # kartu tim, prestasi, embed Instagram
│   ├── handbook/           # artikel bab, kuis, navigasi bab
│   ├── teacher/            # Studio Guru
│   └── visuals/            # gambar soal SVG
├── data/
│   ├── matematika/         # gradeN.js — Matematika Kelas 4–12 (satu file per kelas)
│   ├── ipa/                # IPA Kelas 4–9 (kelasN/babM-*.js, satu file per bab)
│   ├── fisika/             # Fisika Kelas 10–12 (kelasN/babM-*.js)
│   ├── kimia/, biologi/    # Kimia & Biologi Kelas 10–12
│   ├── amc/                # AMC 8 / 10 / 12
│   ├── papers/             # Paket Soal
│   ├── siteInfo.js         # organisasi, pendiri, tim, prestasi, program, FAQ
│   └── chapterIndex.js …   # indeks ringan (dibuat oleh pipeline/build_chapter_index.mjs)
├── styles/                 # CSS per bagian, dimuat berurutan oleh src/index.css
├── utils/, hooks/, firebase/
public/                     # logo, foto (public/people/), file verifikasi Google
scripts/prerender.mjs       # HTML statis, sitemap, llms.txt
pipeline/                   # alat konten (validator, audit, indeks bab)
docs/                       # roadmap, audit, CP 046/2025, prompt AI, riwayat
tests/                      # Vitest
```

`scratch/` dan `content-inbox/` hanya ada di komputer lokal (diabaikan git): PDF buku, hasil render, dan skrip sekali pakai.

## Mengedit konten

| Yang diubah | File |
| :--- | :--- |
| Bab & soal Matematika | `src/data/matematika/gradeN.js` |
| Bab IPA / Fisika / Kimia / Biologi | `src/data/<mapel>/kelasN/babM-*.js` |
| Paket soal | `src/data/papers/<mapel>/…` lalu daftarkan di `src/data/papers/index.js` |
| Profil, kontak, prestasi | `src/data/siteInfo.js` |
| Foto pendiri / tim | `public/people/` (dirujuk dari `siteInfo.js`) |

Setelah menambah atau mengganti judul bab, jalankan `node pipeline/build_chapter_index.mjs` agar indeks pencarian ikut diperbarui, lalu `npm test`.

**Prestasi & Instagram.** Akun `@jonoyang78` saat ini privat, jadi tautan unggahannya tidak bisa dibuka pengunjung umum. Akun yang privat dicatat di `PRIVATE_INSTAGRAM_ACCOUNTS` (`src/data/siteInfo.js`): sumbernya ditampilkan sebagai keterangan, bukan tautan mati. Bila akun dibuat publik, hapus namanya dari daftar itu dan foto unggahan otomatis tampil di kartu prestasi. Foto juga bisa disimpan langsung di `public/` dan dirujuk lewat kolom `photo` pada entri prestasi.

**Jangan diubah** (tercetak di LKPD, tersimpan di Firestore, atau sudah diindeks Google): ID bab (`smp8-bab1-…`, `ipa10-…`, `kimia11-…`), alamat publik di atas, rute `/solution/…`, dan kunci `localStorage` `mathquest_*`. Memindahkan file data boleh, asalkan ID di dalamnya tetap.

## Dokumen lain

- Aturan wajib SEO & indexing pasca-deploy: [`AGENTS.md`](AGENTS.md)
- Panduan lengkap indexing GSC, Bing Webmaster & IndexNow: [`docs/SEO_INDEXING_RUNBOOK.md`](docs/SEO_INDEXING_RUNBOOK.md)
- MCP server publik (read-only, student-safe): [`docs/MCP_SERVER.md`](docs/MCP_SERVER.md)
- Handoff sesi AI discovery & MCP (untuk agen berikutnya): [`docs/AI_DISCOVERY_HANDOFF.md`](docs/AI_DISCOVERY_HANDOFF.md)
- Handoff & audit sesi reset kuis + pembahasan 2.225 soal: [`docs/AI_HANDOFF_QUIZ_PEMBAHASAN.md`](docs/AI_HANDOFF_QUIZ_PEMBAHASAN.md)
- Rencana pengembangan: [`docs/ROADMAP.md`](docs/ROADMAP.md)
- Capaian Pembelajaran per mapel: [`docs/kurikulum/`](docs/kurikulum/README.md)
- Standar kualitas paket soal: [`docs/reference/QUALITY_BAR.md`](docs/reference/QUALITY_BAR.md)
- Audit konten: [`docs/audit/AUDIT_2026-10.md`](docs/audit/AUDIT_2026-10.md), [`docs/research/audit-paket-soal.md`](docs/research/audit-paket-soal.md)
- Sumber data prestasi: [`docs/research/prestasi.md`](docs/research/prestasi.md)
- Prompt AI untuk ekstraksi materi, gambar soal, dan Studio Guru: [`docs/prompts/`](docs/prompts/)
- Alat konten: [`pipeline/README.md`](pipeline/README.md)

## Lisensi & kredit

- Konten pembelajaran: **CC BY 4.0** dengan atribusi kepada **Duta e-dukasi**.
- Duta e-dukasi didirikan oleh **Jono Yang** (`@jonoyang78`). Platform web disusun oleh **Jevon Naldo Yoshield** (`@jevon.n.shield`).
