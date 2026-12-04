# Kelanjutan Paket Soal Matematika dan Sains

## Ringkasan sesi untuk Antigravity

Setiap sesi Study ditutup dengan catatan singkat tentang pekerjaan yang selesai, bukti yang bisa ditinjau, dan hal yang masih terbuka. Antigravity menentukan sendiri prioritas dan cara meninjaunya.

**5 Desember 2026 WIB**

- **12 Paket Soal Tes Masuk SMA IBC (OneDrive).** Seluruh 9 berkas PDF dari folder OneDrive `Contoh Soal Tes Masuk SMA IBC` diarsipkan ke `content-inbox/immanuel/`. Bagian Matematika & Sains dipisah ke mapel masing-masing (`matematika` 4 paket, `fisika` 2 paket, `kimia` 3 paket, `biologi` 3 paket; total `179 paket` terpublikasi): `5b. Chemistry.pdf` dipakai sebagai revisi kanonis menggantikan `5a. Chemistry.pdf` (koreksi `Na+ p=11`), sementara bagian Bahasa Inggris (`6. English.pdf`, Set A/B English) tidak diterbitkan karena portal berfokus pada Matematika dan Sains. Seluruh 35 diagram `.webp` dipotong bersih tanpa tajuk sekolah/nama guru/kotak nilai siswa, dan seluruh perhitungan diverifikasi ulang.

**2 Desember 2026 WIB**

- **Peninjauan & perbaikan working tree pasca-sesi OpenCode.** Tujuh bagian temuan telah diperbaiki langsung pada working tree: (1) `nasa-kutub-utara-magnetik.js` mengubah tabel `observations` ke display math `$$...$$`, merapikan `source`, serta memperbaiki kunci/pembahasan/rubrik nomor 2(b) agar menjawab eksplisit `"Tidak setuju."` dan menyebut selang terlama `1831–1904` dengan en-dash; (2) `nasa-siklus-bintik-matahari.js` merapikan `source.org`, `source.file`, `source.url#page=13`, dan `source.license` ringkas; (3) `PaperDetailPage.jsx` mengganti pembungkus `q.stem` dari `<p>` menjadi `<div>` agar tidak bersarang dengan display math `<div>`; (4) `quizQuestionText` di `scripts/prerender.mjs` diperluas untuk tabel berheader penuh, `array` umum, `aligned`, dan batas 800 karakter sehingga tabel dan seluruh prompt soal 1–2 NASA serta soal `array`/`aligned` lainnya tidak bocor atau terpotong di JSON-LD `Quiz`; (5) `tests/seoAudit.test.js` menambah uji regresi JSON-LD NASA dan bebas kebocoran `array`/`aligned`/`\\` lintas semua paket; (6) `.gitignore` mengabaikan `.claude/`; (7) `README.md` diperbarui menjadi `167 paket`.
- **Catatan bundle rilis:** Working tree saat ini menggantikan (`supersedes`) isi bundle lama `content-inbox/inventory-math-science/release/nasa-cemc-20261201.bundle` — sesi terjadwal berikutnya jangan menimpa working tree dengan bundle lama tersebut.

**1 Desember 2026 WIB**

- **Kandidat rilis gabungan.** Dua paket IPA NASA dan koreksi CEMC siap pada commit `ba66d856abc163ceef9c2f8c653d5a6531d7387e`. Build dan lint berhasil di checkout rilis bersih, 343/343 tes lulus. Sitemap lokal memuat 414 URL unik, dengan 167 paket dan 4.248 butir di dataset. Canonical, halaman Markdown, lima deskripsi diagram serta label tabel Pascal diperiksa pada hasil build. Push ke GitHub gagal di port 443. Verifikasi produksi, IndexNow, Google Search Console dan Bing masih menunggu.
- **Matematika CEMC 2025.** Audit jawaban dan gambar selesai untuk Gauss 7, Gauss 8, Pascal, Cayley, dan Fermat. Sebanyak 67 hitungan baru melengkapi 58 hasil terdahulu. Seluruh 125 jawaban cocok dengan kunci resmi dan katalog. Ada 42 gambar yang telah dibandingkan dengan naskah. Rekap per soal beserta halaman sumber, jawaban dan rujukan bukti ada di `content-inbox/inventory-math-science/reviews/cemc-2025-audit-final.json`.
- **Perubahan situs CEMC.** Lima deskripsi gambar pada Gauss 7, Gauss 8 dan Fermat kini memuat nilai, jumlah benda, sudut, atau posisi titik yang diperlukan. Pada data terstruktur halaman Pascal, tabel nomor 7 dan 15 mempertahankan hubungan nilai dengan baris dan kolomnya, termasuk dua sel kosong pada nomor 7. HTML hasil build sudah diperiksa. Build dan lint lulus, 347/347 tes lulus. Perubahan tersimpan di checkout Study. Rilis produksi dan pengindeksan masih tertunda karena koneksi GitHub gagal.
- **Biologi kelas 8.** Audit *Homeostasis & Excretion* mencatat 34 bagian bernilai 43 poin pada lembar sekolah. Katalog memuat 27 bagian bernilai 36 poin. Izin penggunaan teks dan gambar tambahan masih belum terverifikasi. Rujukan laporan dan hash sumber tercantum pada baris Biologi di bawah.
- **Rilis NASA.** Dua paket IPA sudah melalui build, lint, dan tes lokal. Saat koneksi GitHub diperiksa kembali, port 443 tidak dapat dijangkau. Deployment produksi dan pengiriman indeks masih tertunda.

## Mulai dari sini

Baca tabel pekerjaan di bawah. Periksa berkas bukti dan status sesi OpenCode sebelum mengambil baris siap pertama. Catat ID sumber, halaman terakhir, hasil, dan langkah berikutnya sebelum beralih pekerjaan. Gunakan proyek **Study** di OpenCode Desktop dan model OpenCode Go yang terkonfigurasi. Gunakan sesi Study baru untuk Matematika dan Sains. Setiap tugas menyebut mapel, halaman, dan sumber.

Matematika mencakup numerasi dan olimpiade matematika. Sains mencakup IPA, Fisika, Kimia, Biologi, Astronomi, dan Kebumian. Pada naskah IPAS atau ujian campuran, identifikasi dan ambil hanya bagian yang sesuai. Pertahankan paket lama beserta rutenya.

## Pekerjaan yang bisa dilanjutkan

### Koordinasi 1 Desember 2026 WIB

**Hasil sesi OpenCode Go.** Audit Biologi `ses_dd1e19183ffe4C3av73t55iLHU` menyimpan laporan untuk hlm. 1–5. Rekonsiliasi CEMC `ses_dd1e126b7ffeX1jt6L88OW61nK` menyimpan hasil untuk 12 soal hlm. 2. Kedua hasil sudah dibaca dan hash berkas sumber diperiksa. Waktu menunggu persetujuan akses ke jendela OpenCode habis. Status proses masing-masing sesi saat ini belum diketahui.

**Posisi audit.** Kelima naskah CEMC 2025 sudah selesai dicocokkan per soal. Antrean editorial yang masih terbuka mencakup Statistika (sesi `ses_dd1e4eb6affebn8m6ytqgv9MAE`) dan Kesetimbangan (sesi `ses_dd1e47f55ffeErge4YfyXS8YB5`). Rincian sumber, izin dan temuan tercatat di tabel.

Seluruh jalur bukti di bawah menggunakan direktori privat `content-inbox/inventory-math-science/reviews/`. Nama berkas memakai SHA-256 penuh. Periksa bukti dan sesi dengan direktori proyek Study sebelum menugaskan ulang.

| Unit dan halaman | Status dan bukti | Tugas berikut |
| --- | --- | --- |
| Statistika, hlm. 1–3. `b11999eab89e4b4b71ef8df805518cdf18d9c7845dfdebc704cd6754ceb022de` | Audit independen `<sha256>.json` dan editorial `editorial-<sha256>.json` selesai. 20/20 kunci cocok, empat histogram terbaca. No. 5 menghasilkan rataan titik tengah 10 (E). Jangkauan pengamatan bulat bisa 16–24. No. 15 menghasilkan 65 kg (B) dari enam frekuensi 4, 6, 8, 10, 8, 4. | Koreksi alasan no. 5 dan hapus klaim simetri no. 15 saat revisi. Cetakan menyebut PrimaNesa kelas 10, katalog kelas 12. Izin adaptasi dan klaim CC BY 4.0 belum terverifikasi. |
| NASA, *Exploring Magnetic Storms*, kegiatan perpindahan kutub utara magnetik, hlm. 15–17, izin hlm. 3. | Sesi OpenCode Go `ses_dd4752711ffeOJXFxFHyJEFCSi` selesai. Bukti: `nasa-review-<sha256>.json` dan `editorial-<sha256>.json`. `content-inbox/internet/nasa-kebumian/magnetic-pole-p17.csv`, SHA-256 CSV `02a8d450c153c8d52190fe6703842efd9e2a099ee8a84d09c25f8b6c42af3513`. | Enam laju dicocokkan, 1.040 km / 163 tahun = 6,38 km/tahun. Lihat status rilis di bawah. |
| NASA, *Exploring Sunspots and Solar Activity Cycles*, pelajaran 1. Hlm. cetak 3, 10, 13–14. | Sesi OpenCode Go `ses_dd478c97dffeeGM9GzbWk0jox6` selesai. Bukti: `nasa-review-<sha256>.json` dan `editorial-<sha256>.json`. Data halaman 13 disimpan di `content-inbox/internet/nasa-astronomi/sunspot-cycle-p13.csv`, SHA-256 CSV `9d3d94be6f83a895f862d27070d40890cff69ddbde4b2a2d26b19ce8b1df5cd4`. | Subset 1948–1972 terverifikasi; puncak lokal 1958 dan 1968 (10 tahun). Lihat status rilis di bawah. |
| Magnetisme XII, hlm. 1–27. `85997f4c0325b0857077a2dfb47a2bce03218f38c56b871e2f1ca758f9d6234c` | Sesi `ses_dd6b1cb17ffec7Q5AMycbXKALl` selesai. `reconciliation-<sha256>.json` mencakup 12 soal, termasuk soal bergambar pada hlm. 14 yang terlewat di draf OpenCode. Sepuluh jawaban lengkap. | Hlm. 18 menghasilkan 1,005 mT di ujung P, polaritas memerlukan gambar lilitan yang lebih jelas. Minta diagram hlm. 25 dan bukti izin sebelum publikasi. |
| Fluida statis XI, hlm. 1–39. `e7b20a5cbf020d242a4669ac90360a8bc96e0d87dc2545e8a2cfab0f4a104f34` | Sesi Fisika yang sama selesai. `reconciliation-<sha256>.json` mencatat 24 soal unik, 22 jawaban lengkap dan empat contoh dengan pembahasan asli. | Hlm. 7 membutuhkan luas kontak untuk mengurutkan tekanan. Hlm. 32/38 mencetak 7,5 m² dan tanda kedalaman sampai dasar. Nyatakan asumsi tekanan dan gravitasi jika dipakai. Tunggu izin penggunaan. |
| Latihan Soal 2 Peluang, hlm. 1. `aef9806c9273393bf098412430025dd054fd9747eaee2ede5fce5661de0423fb` | Sesi `ses_dd4825cdeffeRoFokxCXgiZESZ`. Semua 9 soal dan 21 subbutir cocok dengan katalog 11–19, bobot katalog 35 poin. Lihat `<sha256>.json` dan `editorial-<sha256>.json`. | Hindari paket ganda. Rubrik 13a perlu menilai bentuk tercetak. Simpan atribusi PrimaNesa dan kelas 10 terpisah dari penempatan katalog kelas 12. Tunggu bukti izin. |
| Esai Kimia kelas 10, soal hlm. 1–2, pembahasan guru hlm. 3–5. `ffd3fbe13ef2420c31f278c72d008710c71b41096aa24958a4012a910741fded` | Sesi `ses_dd48146e2ffelIvgJIiZbiaDzX`. Seluruh 15 soal sudah di katalog, tanpa diagram. Bukti per butir `<sha256>.json`. | Periksa redaksi afinitas elektron serta premis nomor 10 dan 13. Rekomendasi editorial sudah tersimpan di `editorial-<sha256>.json`. Naskah mencantumkan “For Teacher Use Only”; afiliasi dan izin distribusi perlu bukti. |
| Biologi kelas 8, *Homeostasis & Excretion*, hlm. 1–5. `41a87b7e58757a2f6dd13fd4b0f8efae6c9d31daa850b1f3f82b3dcda1e6afc6` | `editorial-<sha256>.json` mencatat 34 bagian dan 43 poin pada sumber. Modul katalog memuat 27 bagian dan 36 poin. Tujuh bagian pada 3(a–b) dan tiga gambar sumber belum disertakan. Laporan menilai 27 kunci terbit konsisten, tanpa skema nilai resmi. | Izin penggunaan teks dan gambar sekolah belum terverifikasi. Tinjau sumber dan izin sebelum menambahkan bagian atau gambar. |
| CEMC 2025, Gauss 7, Gauss 8, Pascal, Cayley, Fermat | 125/125 jawaban cocok dan 42 gambar dicocokkan. Sesi terakhir menambah 25 hasil pada hlm. 2, 32 pada hlm. 4 dan 10 pada hlm. 5. Empat pasangan soal yang sama muncul di dua kontes, lihat `cemc-2025-cross-contest-dedup.json`. Rekap `cemc-2025-audit-final.json` menautkan bukti lama dan mencatat perhitungan baru. | Lima perubahan teks alternatif dan perbaikan tabel Pascal sudah terverifikasi pada build lokal. Verifikasi produksi dan pengindeksan menunggu rilis. |
| Tes masuk SMA IBC dan Cambridge Secondary | `triage-2026-11-30-sources.json` mencatat lima judul Matematika/Fisika/Sains, ID Drive dan kondisi folder `immanuel` saat audit. | Setelah ekspor tersedia cocokkan hash dan soal dua berkas Matematika. Selama menunggu, lanjut ke berkas lokal atau arsip resmi. |
| Kimia kesetimbangan, hlm. 1–3. `81e39bbbf2a176879326775fe260a5689afaca8133c09b71f29b6408a58f03f5` | Audit independen `<sha256>.json` dan editorial `editorial-<sha256>.json` selesai. Sebelas soal (28 subbutir) terpetakan pada nomor katalog 1–10 dan 12. Delapan soal hitungan cocok. Nama berkas menyebut bab 5, judul cetak bab 4. | Tahan III.3 (katalog 11), gunakan pengganti abstrak A ⇌ B pada revisi. Lihat catatan konvensi no. 2, rumus/data cetak no. 9, 10, 12 dan izin penggunaan. |
| Sumber Drive dan arsip resmi berikutnya | `triage-2026-11-30-sources.json` dan CSV prioritas. Hanya 54 dari 130 PDF pada inventaris awal cocok nama berkasnya dengan katalog. | Ambil hash yang belum ditangani. Bedakan edisi dan soal daur ulang. PDF Astronomi berjudul OSNK 2025 dalam folder Drive berisi tryout Scuola Olimpiade. |

### Rilis NASA siap lokal; push tertunda

**Untuk rilis berikutnya, gunakan bundle gabungan** `content-inbox/inventory-math-science/release/nasa-cemc-20261201.bundle` (SHA-256 `1f189c2c043de4930f54debdb94fdeb97b43cb3d99711cf356164949b613b921`). Git telah memverifikasi bundle dari basis `ced2c0e8b1afc09c88ca34e832f42915ad8686a1`. Isinya commit NASA `fdbf033` dan perbaikan CEMC `ba66d85`. Log build, lint dan tes ada di folder yang sama dengan awalan `cemc-nasa-`. Dari checkout bersih dengan basis tersebut, jalankan `git fetch <path-bundle> HEAD` dan simpan `FETCH_HEAD` pada cabang rilis lokal. Cocokkan dengan `origin/main` terbaru sebelum mengintegrasikan. Jika basis berubah, ulangi build, lint, dan tes pada hasil integrasi. Saat produksi tersedia, periksa juga Gauss 7, Gauss 8, Fermat dan tabel Pascal, kemudian ikuti gerbang indeks di AGENTS.md.

Kandidat `fdbf0330a70dccb99af4c1616dc898173708399f` berisi enam berkas publik dari basis `ced2c0e8b1afc09c88ca34e832f42915ad8686a1`. Ada dua paket IPA kelas 7, 10 subbutir, 31 poin. Kelas 7 dipilih untuk latihan membaca data, koordinat dan kelajuan. Adaptasi Kebumian memakai enam subbutir dan 19 poin. Pembulatan enam kelajuan mengikuti hasil editorial dua desimal. Semua empat sesi editorial baru selesai. Klaim izin publikasi yang belum terverifikasi untuk sumber lain masih ditahan.

- Bukti dan log gerbang: `content-inbox/inventory-math-science/release/nasa-ipa-20261130.json`. Build dan lint lulus; 346 tes lulus di Study, 342 tes lulus di salinan bersih untuk commit rilis. Empat tes tambahan berasal dari pekerjaan lokal lain.
- Katalog hasil build: 167 paket, 4.248 butir/subsoal, 414 URL sitemap. Canonical, HTML, dan halaman Markdown kedua paket sudah dicocokkan di dist.
- Git tidak dapat menjangkau GitHub melalui HTTPS port 443. Lanjutkan dari bundle terverifikasi `content-inbox/inventory-math-science/release/nasa-ipa-20261130.bundle`, jangan membuat paket yang sama lagi. Pada checkout bersih yang memiliki basis tersebut, ambil commit via `git fetch <path-bundle> HEAD`. Periksa main remote dan integrasikan commit secara fast-forward jika memungkinkan. Jika main berubah, integrasikan di atas main terbaru dan ulangi seluruh gerbang, lalu push tanpa force.
- Tunggu Vercel, verifikasi sitemap produksi dan dua rute `/paket-soal/ipa/nasa-siklus-bintik-matahari` dan `/paket-soal/ipa/nasa-kutub-utara-magnetik`, redirect, robots, GA4 serta feed. Baru sesudah itu jalankan IndexNow, GSC, dan Bing sesuai AGENTS.md. Belum ada pengiriman indexing untuk kandidat ini.
- Pada 1 Desember WIB, pemeriksaan `git ls-remote origin refs/heads/main` kembali gagal menjangkau GitHub di port 443. Kandidat masih menunggu push dan verifikasi produksi.
- Jadwal lima jam aktif. Giliran pukul 19.48 WIB pada 30 November 2026 tercatat `no_update`; belum ada bukti akses ke komputer Study dari giliran otomatis tersebut. Pemeriksaan langsung di sesi proyek berhasil. Jika komputer sedang tidak tersedia, catat hambatan dan coba pada giliran berikutnya. Jeda setelah antrean yang disepakati tuntas.

### Unit yang sudah tersimpan sebelum giliran ini

| Urutan | Status | Sumber | Bukti dan langkah berikut |
| --- | --- | --- | --- |
| Selesai | Dicocokkan dengan katalog | Matematika, *10 LATIHAN SOAL 1 PELUANG*. SHA-256 `c36f54afd87087a4a6a4940e61c6d2cc5fe27b9532cd65ffd79e97c57637095f` | Seluruh 10 nomor sudah ada di `mat12-peluang-kaidah-pencacahan`. Seluruh 36 sel jawaban tabel nomor 8–9 cocok dengan enumerasi independen. Footer sumber mencantumkan PrimaNesa dan kelas 10. Katalog mencantumkan Duta e-dukasi, CC BY 4.0, dan kelas 12. Verifikasi bukti atribusi sebelum rilis. |
| Selesai | Kunci diverifikasi | *Grade 10 Physics Week 3 Lesson 1 Worksheet 1 and Answersheet*. SHA-256 `e28e17b04ea50a6309d85474a8b8e457f51350424d2447b05b83851263008ac5` | Nomor 11–20 dicocokkan dengan gambar asli halaman PDF 1–3 dan kunci halaman 4. Semua 10 cocok. Nomor 20 memerlukan gaya sejajar **searah** untuk menjumlahkan kedua besarnya. Bukti per nomor tersedia di direktori `reviews`. Lembar kerja masih menunggu keputusan publikasi berdasarkan sumbernya. |

## Bukti inventaris awal

Katalog proyek memuat 165 paket dengan 4.238 butir atau subsoal pada awal audit. Sebanyak 107 paket berada di Olimpiade Matematika. Asal naskah tercatat di modul `src/data/papers` dengan riwayat batch di [audit paket](audit-paket-soal.md). Sumber mencakup dua arsip Drive lama, Downloads dan Olimpiade, arsip kompetisi nasional/internasional, CEMC Waterloo, dan SIMCC. Enam belas paket memiliki penanda `original-curated` untuk latihan yang disusun sendiri.

| Pengukuran dari salinan inventaris | Hasil |
| --- | ---: |
| Berkas unik menurut ID Drive | 5.547 |
| Folder terlihat, termasuk 141 yang belum memiliki daftar isi lokal | 169 |
| Kandidat Matematika/Sains berdasarkan judul dan nama folder | 2.634 |
| Kandidat di luar manifest lama | 479 |
| PDF lokal yang diindeks dengan SHA-256 | 130 |
| Halaman PDF lokal | 1.778 |
| PDF dengan halaman berteks tipis yang ditandai untuk pemeriksaan visual | 22 |

PDF lokal berasal dari Drive (90), SIMCC (25), dan CEMC (15). Sebuah dokumen dapat menghasilkan beberapa paket dan satu paket dapat memakai beberapa dokumen. Kecocokan nama, salinan lintas penyimpanan, kunci jawaban terpisah, dan paket orisinal perlu direkonsiliasi sebelum menghitung persentase ekstraksi. Pembacaan teks juga dapat melewatkan diagram di halaman yang teksnya cukup panjang.

## Cara melanjutkan

1. Jalankan `python pipeline/inventory_paper_sources.py` untuk memperbarui antrean dari snapshot. Tambahkan `--extract` jika ada dokumen baru. Pembacaan PDF memerlukan pypdf. Berkas lokal dipisah per hash dan hasil teks lama dipakai kembali. Sumber masuk di bawah `content-inbox/` dalam folder `drive`, `immanuel`, `cemc`, `simcc`, atau `internet`.
2. Baca ringkasan dan CSV di `content-inbox/inventory-math-science/`. Kolom nama yang cocok dengan paket lama adalah petunjuk untuk dicocokkan ulang. Kirim satu sumber, halaman sasaran, dan kriteria selesai ke OpenCode. Simpan hasil di `reviews/<sha256>.json`. Periksa kunci dan gambar, pertahankan bahasa asli dan atribusi, serta catat bagian yang belum terbaca.
3. Lewati pengecekan persentase kuota. Simpan bukti setelah setiap unit. Jika layanan melaporkan batas pemakaian, pertahankan posisi terakhir untuk giliran terjadwal berikutnya. Pengguna tidak perlu mengirim prompt ulang.
4. Tandai baris aktif dengan hash, rentang halaman dan sesi pekerja sebelum mengirim tugas. Jika sesi itu masih berjalan, gunakan hasilnya. Jika sudah putus, cek berkas terakhir, kemudian lanjut dari halaman pertama yang belum diverifikasi. Perbarui tabel tiap unit, termasuk kesalahan dan bukti yang diperlukan. Otomasi percakapan ini dijadwalkan setiap lima jam. Jadwal memakai waktu tetap. Saat berjalan, koordinator membaca checkpoint berikut bukti yang sudah tersimpan.
5. Sebelum memasukkan paket ke katalog, periksa asal, izin penggunaan, duplikasi soal, diagram, pembahasan, jumlah poin dan rubrik. Ikuti AGENTS.md untuk build, lint, tes, pemeriksaan produksi, dan pengiriman ke mesin pencari pada setiap rilis. Jeda jadwal berulang ketika antrean yang disepakati selesai.
