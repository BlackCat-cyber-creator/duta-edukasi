# AI Handoff & Audit — Reset Kuis Antar Bab/Paket & Pembahasan Terstruktur

> **Untuk AI berikutnya dengan kemampuan audit lebih kuat.**  
> Sesi: **2026-12-18** · Repo: `C:\Users\USER\Downloads\Study` · GitHub: `BlackCat-cyber-creator/duta-edukasi` · Branch: `main` · Live: `https://dutaedukasi.vercel.app`  
> Baca juga `AGENTS.md` (aturan wajib SEO, build, deploy, indexing) dan `docs/AI_DISCOVERY_HANDOFF.md` (sesi sebelumnya di hari yang sama).

## 1. Laporan pengguna yang ditangani

1. **Bug hasil evaluasi terbawa ke bab/paket berikutnya.** Di bab sebelumnya pengguna menekan tombol selesai/periksa jawaban, lalu pindah ke bab setelahnya. Bab baru langsung menampilkan kartu **"Hasil Evaluasi Latihan Mandiri 0/100 — Benar 0 dari 20 butir soal (20 soal terjawab)"** sebelum pengguna menekan tombol periksa di bab baru.
2. **Pembahasan kurang jelas dan tidak terstruktur.** Contoh di screenshot: `sma11-b3-17` (residu regresi) hanya berisi `1. ŷ = 44` dan `2. e = 41 − 44 = −3 (Opsi B).` tanpa menunjukkan substitusi/cara mendapatkan `ŷ = 44`.
3. Setelah perbaikan awal (Matematika Kelas 11), pengguna meminta format pembahasan baru diterapkan ke **semua mapel & kelas**.

## 2. Commit & status deploy

| Commit | Pesan | Isi | State |
| :--- | :--- | :--- | :--- |
| `6735845` (2026-12-18T14:12:12+07:00) | `fix(quiz): reset hasil antar bab/paket dan perjelas pembahasan Kelas 11` | Reset state kuis + pembahasan 120 soal Matematika Kelas 11 + tes regresi + `react-test-renderer` devDependency | Pushed ke `origin/main` |
| `e84fcd6` (2026-12-18T16:33:38+07:00) | `feat(konten): perjelas dan seragamkan pembahasan semua mapel & kelas` | 2.105 pembahasan tersisa + baris baru Jawaban Biologi | Pushed ke `origin/main`, **live di Vercel** |
| (commit dokumen ini) | docs handoff | Dokumen ini + tautan di `README.md` dan `docs/AI_DISCOVERY_HANDOFF.md` | Cek `git log -1` |

- Deploy otomatis lewat integrasi GitHub → Vercel (tidak ada `.vercel/project.json` di repo).
- `6735845` tidak sempat terdeploy terpisah (status Vercel masih pending saat `e84fcd6` di-push); `e84fcd6` sudah memuat seluruh perubahan `6735845`.
- Bukti live setelah deploy `e84fcd6`: halaman live memuat bundle baru `assets/index-BjLBrXp5.js`; `/matematika/kelas-11/bab3-statistika-bivariat` memuat teks baru `Hitung nilai prediksi` (sebelumnya `e = 41 - 44`).

## 3. Perbaikan bug reset kuis antar bab/paket

### Penyebab akar
- Di `src/App.jsx`, semua rute buku saku memakai elemen `handbook` yang sama. Saat pindah bab (mis. `/matematika/kelas-11/bab3-statistika-bivariat` → `/matematika/kelas-11/bab4-limit`), `PublicHandbook` dan anak-anaknya **tidak di-remount**.
- `ChapterQuiz` menyimpan `isQuizSubmitted`, `selectedAnswers`, `revealedSolutions`, `revealedHints` di `useState` lokal, tanpa `key` di pemanggil dan tanpa reset ketika `chapterId` berubah.
- Akibatnya status "sudah diperiksa", skor, dan jawaban Bab 3 terbawa ke Bab 4; kartu hasil lama muncul dan tombol opsi di bab baru ikut terkunci.

### Perubahan kode
- `src/components/handbook/ChapterQuiz.jsx`
  - Tambah `quizScope` state (`useState(chapterId)`).
  - Saat render, jika `quizScope !== chapterId`: `setQuizScope(chapterId)` lalu reset `selectedAnswers`, `isQuizSubmitted`, `revealedSolutions`, `revealedHints` (pola React "adjust state when props change", tanpa flash render).
- `src/components/PublicHandbook.jsx`
  - `<ChapterQuiz key={currentChapter.id} ... />`
  - `<AmcChapterView key={activeAmcChapter.id} ... />`
- `src/components/handbook/AmcChapterView.jsx`
  - Masalah laten yang sama (input/evaluasi/hint/solusi/catatan/copiedLink AMC) ditutup dengan `quizScope` + reset saat `chapter.id` berubah.
- TKA: `TkaPage` sudah me-remount `TkaPacket` dengan `key={paket}`; reset internal `ChapterQuiz` tetap menjadi pengaman tambahan.

### Tes regresi
- `tests/chapterQuizReset.test.js` (2 tes, memakai `react-test-renderer@19.2.8` devDependency):
  1. Render `ChapterQuiz` Bab A → pilih jawaban → `Periksa Jawaban` (hasil muncul) → update prop `chapterId`/soal ke Bab B **pada instance yang sama** → pastikan kartu hasil hilang, tombol opsi aktif, hitungan `Periksa Jawaban (0/2)`, lalu jawab 1 soal → `50/100`, `1 soal terjawab`.
  2. Hal yang sama untuk `chapterId` paket TKA (`tka-a` → `tka-b`).
- Catatan: `react-test-renderer` deprecated di React 19 (mengeluarkan peringatan stderr saat test), hanya untuk dev/test, tidak masuk bundle. `package.json` + `package-lock.json` bertambah 1 devDependency.

## 4. Penulisan ulang pembahasan (2.225 soal)

| Mapel | Kelas | Bab | Soal | Lokasi data | Mode validasi |
| :--- | :--- | ---: | ---: | :--- | :--- |
| Matematika | 4–12 | 55 | 1.100 | `src/data/matematika/grade{4..12}.js` (`bestSolution` per id) | `mat` |
| IPA | 4–9 | 32 | 480 | `src/data/ipa/kelas{4..9}/bab*.js` (`solution` pada `soal({...})`) | `ipa` |
| Fisika | 10–12 | 17 | 255 | `src/data/fisika/kelas{10..12}/bab*.js` | `ipa` |
| Kimia | 10–12 | 13 | 195 | `src/data/kimia/kelas{10..12}/bab*.js` | `kimia-bio` |
| Biologi | 10–12 | 13 | 195 | `src/data/biologi/kelas{10..12}/bab*.js` (helper shorthand `dasar/sedang/tantangan`) | `kimia-bio` |
| **Total** | | **130** | **2.225** | | |

- Matematika Kelas 11 (`grade11.js`, 6 bab, 120 soal) dikerjakan di commit `6735845`; 2.105 soal sisanya di `e84fcd6`.

### Format baku
- **Matematika — hitungan:** `**Diketahui:**` → `**Ditanya:**` → `**Langkah Penyelesaian:**` (langkah bernomor + `$...$`/`$$...$$`) → `**Jawaban:** ... (Opsi X).`
- **Matematika — konsep:** `**Konsep:**` → `**Analisis:**` → `**Jawaban:** ... (Opsi X).`
  - Wajib tepat satu penyebutan `Opsi X` dan cocok dengan `correctAnswer` (dijaga `tests/answerDistribution.test.js`).
- **IPA/Fisika/Kimia/Biologi:** `**Diketahui:**`/`**Konsep:**` → `**Ditanya:**`/`**Analisis:**` → `**Langkah Penyelesaian:**`/`**Analisis:**` → `**Kesimpulan:**` → baris akhir `Jawaban: **X**.`
  - Wajib tepat satu `Jawaban: **X**` dan cocok dengan `correctAnswer` (dijaga `tests/ipaContent.test.js`, `tests/kimiaBiologiContent.test.js`).
  - Kimia/Biologi: tidak boleh `\ce`/`\pu` (mhchem); reaksi ditulis dengan `\text{}`/`\mathrm{}` dalam mode matematika.
  - Teks tanpa `$` tidak boleh memuat perintah LaTeX atau pola `^_` (akan dipaksa jadi rumus oleh `MathText`).

### Perubahan khusus
- `src/data/biologi/author.js`: helper shorthand kini menambahkan `\n\nJawaban: **X**.` (sebelumnya spasi tunggal) agar baris Jawaban tampil di baris sendiri seperti mapel lain. Semua 195 pembahasan Biologi dimuat dengan akhiran ini.
- `biologi12-b3-10`: notasi underscore di luar math (`A_B_`) diubah menjadi `9 (A–B–) : 3 (A–bb) : 3 (aaB–) : 1 (aabb)` agar tidak memicu aturan "teks tanpa `$` memuat pola `^_`" pada `tests/kimiaBiologiContent.test.js`.

## 5. Metode pengerjaan & artefak sementara (untuk audit)

- Penulisan 2.105 pembahasan dibagi ke **41 subagen paralel** (Matematika 18, IPA 9, Fisika 6, Kimia 4, Biologi 4), masing-masing membaca dump soal lalu menulis file mapping `maps/<slug>.mjs` (`export const target`, `export const solutions`).
- Artefak sementara **di luar repo** (boleh dihapus, tidak di-commit): `C:\Users\USER\AppData\Local\Temp\opencode\`
  - `dumps/manifest.json` + 124 file dump (2.105 soal).
  - `maps/` 124 file mapping (Matematika 49, IPA 32, Fisika 17, Kimia 13, Biologi 13).
  - `SOLUTION_GUIDE.md` (instruksi format), `check_map.mjs` (validasi per mapping), `apply_maps.mjs` (penerap ke file sumber), `validate_all_solutions.mjs` (validasi akhir 2.225 soal).
- Penerapan terpusat (bukan oleh subagen):
  - Matematika: ganti literal JSON `"bestSolution": "..."` berdasarkan `"id"` soal.
  - Non-matematika: ganti literal string kutip tunggal `solution` sesuai urutan soal; untuk file Biologi (shorthand), marker `Jawaban: **X**.` dari mapping dilepas sebelum ditulis karena helper `author.js` menambahkannya otomatis.
- Integritas diff: tidak ada perubahan pada `question`, `options`, `hint`, `correctAnswer`, `id`, summary bab, atau kode UI lain. Satu-satunya baris non-pembahasan yang berubah di data adalah baris helper di `src/data/biologi/author.js`.

## 6. Verifikasi yang sudah dijalankan

### Gate otomatis (akhir sesi)
- `npm run lint` → lolos (0 error).
- `npm run audit` → **0 error**, 108 warning (warning duplikat/isi lama, bukan dari perubahan ini; baseline juga 108).
- `npm test` → **42 file, 520 tes lulus** (baseline 518 + 2 tes baru `chapterQuizReset.test.js`).
- `npm run build` → lolos, **444 halaman prerender** + 5 subject hub + `.md` twins + dataset + `llms*.txt` + `rss.xml` + `sitemap.xml`.
- `validate_all_solutions.mjs` → `matematika 1100/1100, ipa 480/480, fisika 255/255, kimia 195/195, biologi 195/195; total 2225; ALL SOLUTIONS VALID` (heading struktur, penanda jawaban tunggal & cocok kunci, KaTeX `throwOnError: true`, `$` tak berpasangan, `\ce/\pu`, backtick, `${`).

### Catatan flaky / riwayat error saat pengembangan
- Satu kali `npm test` penuh gagal karena **timeout** `tests/liveClassroom.test.js` di bawah beban 42 worker; dijalankan ulang sendiri dan penuh → lulus 30/30 dan 520/520. Tidak terkait perubahan ini.
- Satu kali `tests/kimiaBiologiContent.test.js` gagal karena `biologi12-b3-10` (underscore di luar math); sudah diperbaiki dan seluruh tes lulus.
- Satu kali `check_map.mjs` perlu fallback membaca file bab non-matematika yang mengekspor `questions` langsung (sudah ditambal di tool sementara, bukan di repo).

### Verifikasi live (https://dutaedukasi.vercel.app, setelah deploy `e84fcd6`)
- `/` 200 dengan GA4 `G-G2BZYXCEFM`.
- `/sitemap.xml` 200, **444 `<loc>`**, `xmlns:image` ada.
- `/robots.txt` 200, `Disallow: /app.html` ada.
- Redirect lama: `/prestasi` → `308 /tentang#prestasi`; `/ipa/kelas-10` → `308 /fisika/kelas-10`.
- `/llms.txt`, `/llms-full.txt`, `/rss.xml`, `/datasets/paket-soal-index.json`, `/datasets/kurikulum-index.json`, `/opensearch.xml`, `/matematika/kelas-11/bab3-statistika-bivariat.md` → 200.
- Halaman bab contoh (200) memuat pembahasan baru:
  - Matematika: `/matematika/kelas-4/bab2-pecahan`, `/kelas-7/bab4-bentuk-aljabar`, `/kelas-8/bab4-relasi-fungsi`, `/kelas-10/bab4-trigonometri`, `/kelas-11/bab3-statistika-bivariat`, `/kelas-12/bab2-investasi-pinjaman`.
  - IPA: `/ipa/kelas-9/bab4-listrik-magnet-energi-alternatif`; `/ipa/kelas-5/bab2-bunyi-dan-pendengaran` (bab konsep, memakai `Konsep`/`Analisis`, tanpa `Langkah Penyelesaian` — wajar).
  - Fisika: `/fisika/kelas-10/bab3-gerak-parabola-dan-melingkar`, `/fisika/kelas-11/bab4-fluida-statis-dan-dinamis`, `/fisika/kelas-12/bab2-listrik-arus-searah`.
  - Kimia: `/kimia/kelas-10/bab4-hukum-dasar-dan-stoikiometri`, `/kimia/kelas-11/bab5-asam-basa-buffer-dan-hidrolisis`, `/kimia/kelas-12/bab2-redoks-dan-elektrokimia`.
  - Biologi: `/biologi/kelas-10/bab4-ekosistem-dan-perubahan-lingkungan`, `/biologi/kelas-11/bab1-sel-dan-bioproses-membran`, `/biologi/kelas-12/bab3-hukum-mendel-dan-hereditas-manusia`.
- `npm run indexnow` → mengirim 444 URL, **`IndexNow status: 200 OK`**.
- **Belum dikerjakan:** submit sitemap/URL di Google Search Console & Bing Webmaster Tools (butuh login owner; tidak ada kredensial di mesin). URL tidak bertambah (tetap 444), hanya isi pembahasan yang berubah.

## 7. Daftar periksa audit untuk AI berikutnya (prioritas)

1. **Kebenaran matematis & konsep (risiko utama).** Semua 2.225 pembahasan ditulis ulang oleh LLM dan tervalidasi format/KaTeX/penanda kunci, **bukan** pembuktian semantik menyeluruh. Sample audit independen disarankan, terutama:
   - Matematika Kelas 11–12 (limit, turunan, integral, statistika inferensi, peluang, transformasi), Kelas 4–10 (pecahan, aljabar, persamaan, geometri).
   - Fisika (vektor, dinamika rotasi, fluida, termodinamika, listrik AC, optika, fisika modern), Kimia (stoikiometri, termokimia, kesetimbangan, pH/buffer, redoks/elektrolisis), Biologi (genetika peluang, Hardy-Weinberg, fotosintesis/respirasi, fisiologi), IPA SD/SMP.
   - Cek bahwa alasan di pembahasan benar-benar mendukung `correctAnswer`, bukan sekadar diakhiri penanda yang cocok. Cek konsistensi satuan/angka dan tidak ada klaim menyesatkan.
2. **Bug kuis di dunia nyata.** Jalankan dev server / buka live: selesaikan kuis Bab 3 → pindah ke Bab 4 (sidebar dan tombol navigasi bab) → pastikan tidak ada kartu hasil lama dan opsi tidak terkunci. Ulangi untuk TKA Paket A → B dan bab AMC. Tinjau pola setState saat render di `ChapterQuiz.jsx`/`AmcChapterView.jsx` (termasuk perilaku StrictMode), dan pertimbangkan tes browser (Playwright) bila ingin mengganti `react-test-renderer` yang deprecated.
3. **Integritas data.** `git diff 6735845^..e84fcd6 -- src/data` — pastikan baris yang berubah hanya `"bestSolution"`, `solution`, dan helper `author.js`; tidak ada soal/opsi/kunci/petunjuk/ringkasan yang berubah. Cek juga `git show 6735845` untuk Kelas 11.
4. **Kontrak format & UI.**
   - Matematika: tepat satu `Opsi X` di akhir, cocok kunci; cek tampilan `ChapterQuiz` dan `ChapterSolutionView` (halaman `/solution/...`) untuk heading `**Diketahui:**` dll.
   - IPA/Fisika/Kimia/Biologi: `Jawaban: **X**.` tunggal di akhir; Biologi memakai `author.js` baru (`\n\nJawaban`); cek tampilan `/biologi/...` dan tes `tests/kimiaBiologiContent.test.js`.
   - Pastikan tidak ada `\ce`/`\pu`, backtick, `${`, heading `#`, atau `$` tak berpasangan di data (sudah divalidasi, bisa dicek ulang).
5. **Dependensi & build.** `react-test-renderer@^19.2.8` hanya devDependency untuk tes; pastikan tidak masuk bundle produksi. `npm ci` + gate `AGENTS.md` harus lulus.
6. **Deploy & indexing.** Jika ada push lanjutan, pastikan commit status Vercel `success` lewat GitHub API (pernah tertunda) dan bundle live berubah; ulangi `npm run indexnow` hanya setelah halaman live terverifikasi. GSC/Bing masih menunggu login owner.
7. **Kebersihan artefak.** Mapping & skrip sementara ada di `%TEMP%\opencode` (tidak di repo); jangan commit `dist/`, `node_modules/`, `scratch/`, atau file temp. Boleh dihapus setelah audit.

## 8. File yang disentuh

- **Kode/tes/dependensi (commit `6735845`):**
  - `src/components/handbook/ChapterQuiz.jsx`
  - `src/components/PublicHandbook.jsx`
  - `src/components/handbook/AmcChapterView.jsx`
  - `tests/chapterQuizReset.test.js` (baru)
  - `package.json`, `package-lock.json` (`react-test-renderer`)
  - `src/data/matematika/grade11.js` (120 soal)
- **Konten (commit `e84fcd6`, 84 file):**
  - `src/data/matematika/grade4.js`, `grade5.js`, `grade6.js`, `grade7.js`, `grade8.js`, `grade9.js`, `grade10.js`, `grade12.js`
  - 75 file bab `src/data/{ipa,fisika,kimia,biologi}/kelas*/bab*.js`
  - `src/data/biologi/author.js`
- **Dokumen:** file ini, tautan di `README.md`, dan ringkasan di `docs/AI_DISCOVERY_HANDOFF.md`.

## 9. Perintah cepat untuk auditor

```bash
# dari C:\Users\USER\Downloads\Study
node C:/Users/USER/AppData/Local/Temp/opencode/validate_all_solutions.mjs   # jika artefak temp masih ada
npm run lint
npm run audit
npm test
npm run build

# cek integritas diff
git diff --stat 6735845^..e84fcd6 -- src/data
git diff 6735845^..e84fcd6 -- src/data | Select-String '^[+-]' | Where-Object { $_ -notmatch 'bestSolution|solution:|^[+-]{3}|author\.js' }

# cek live
curl -s https://dutaedukasi.vercel.app/matematika/kelas-11/bab3-statistika-bivariat | Select-String 'Hitung nilai prediksi'
curl -s https://dutaedukasi.vercel.app/biologi/kelas-12/bab3-hukum-mendel-dan-hereditas-manusia | Select-String 'Kesimpulan'
```
