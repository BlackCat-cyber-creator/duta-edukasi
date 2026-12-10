# Duta Live — Architecture Decisions, Engineering Rationale & Non-Negotiable Invariants

> **Panduan untuk Engineer & Model AI Masa Depan (WAJIB DIBACA SEBELUM REFACTOR):**
> Banyak pilihan teknis di fitur **Duta Live** (`/kelas` dan `/kelas/:roomId`) sengaja dibuat **berbeda dari saran standar WebRTC/React di buku teks** (misalnya: sengaja mematikan Opus DTX dengan `usedtx=0`, menolak memakai `AudioContext` pada stream remote, memakai `visibility: hidden` alih-alih `display: none`, mengaktifkan `Permissions-Policy` secara global di `vercel.json`, memilih arsitektur P2P-first alih-alih SFU, dan menjalankan sinkronisasi dual-path DataChannel + Firestore).
>
> Setiap keputusan tersebut lahir dari bug nyata di sesi mengajar bimbingan privat berdurasi **90–150+ menit** pada jaringan Wi-Fi NAT ketat & kuota seluler Indonesia, dengan kendala keras **biaya \$0/bulan selamanya**. Jangan mengubah atau "merapikan" bagian-bagian di bawah ini tanpa membaca alasan serta bukti yang mendasarinya.

---

## 1. Kendala & Prinsip Dasar Produk

| Dimensi | Batasan Nyata di Lapangan |
| :--- | :--- |
| **Bentuk Sesi** | Les privat 1-on-1 (1 pengajar + 1 murid), durasi tipikal **1–2,5 jam**. |
| **Jaringan** | Wi-Fi rumah/sekolah di balik symmetric NAT/firewall ketat & tethering seluler 4G; pengguna sering mematikan kamera untuk hemat kuota. |
| **Anggaran (\$0/bulan)** | **Firebase Spark Plan** gratis (TANPA kartu kredit, TANPA Blaze Plan, TANPA Cloud Functions/Storage); **Vercel Hobby** gratis; **Cloudflare Realtime TURN** gratis **1.000 GB/bulan** dipagari hard cutoff **`850 GB/bulan`** + budget alert **`\$1.00 USD`**. |
| **Pengalaman Pengguna** | Minimalis ala Google Meet / Zoom: **tanpa pilihan bitrate/resolusi manual**, langsung gabung, adaptif otomatis. |
| **Isolasi SEO & Bundle** | Halaman `/kelas` bersifat privat (`noindex, nofollow`, diblokir di `robots.txt`, dikeluarkan dari `sitemap.xml`, dan terpisah dari bundle halaman materi/soal publik). |

---

## 2. Topologi Sistem & Peta Berkas

| Berkas | Tanggung Jawab Utama |
| :--- | :--- |
| [`src/utils/liveConfig.js`](../src/utils/liveConfig.js) | Preset adaptif (`saver` default), daftar email pengajar (`jevon.naldo@gmail.com`), sanitasi email & path soal, pembangun tautan ruangan/WhatsApp, serta formatter durasi/byte/kbps. |
| [`src/utils/liveRtc.js`](../src/utils/liveRtc.js) | Mesin WebRTC `LiveRtcSession`: akuisisi kamera/mic bertingkat, `optimizeSdpForLowBandwidth`, preferensi codec (`VP9 > H264 > VP8`), ICE epoch candidate buffering, `video-demand` (`none`/`thumb`/`stage`), true camera-off, `DataChannel` chunking/pacing, auto-recovery mic mati, TURN auto-refresh $\ge 45$ menit, dan `getSessionStats()`. |
| [`src/utils/liveWhiteboard.js`](../src/utils/liveWhiteboard.js) | Engine whiteboard immutable, penyederhanaan kurva Douglas-Peucker (`simplifyPoints`), `upsertStrokeToBoard`, dan `addBoardPage(state, targetPageCount)` yang idempoten. |
| [`src/firebase/liveRooms.js`](../src/firebase/liveRooms.js) & [`firestore.rules`](../firestore.rules) | Siklus hidup dokumen `liveRooms/{roomId}`, subkoleksi signaling `offerCandidates`/`answerCandidates`, subkoleksi `syncEvents` untuk backup sinkronisasi tahan putus, serta pembersihan subkoleksi saat `endLiveRoom`/`deleteLiveRoom`. |
| [`api/turn-credentials.js`](../api/turn-credentials.js) | Serverless function Vercel yang menerbitkan kredensial Cloudflare Realtime TURN (`ttl: 14400` detik = 4 jam) dengan proteksi 3 lapis anti-tagihan. |
| [`src/components/live/LiveClassroomRoom.jsx`](../src/components/live/LiveClassroomRoom.jsx) | Orkestrator UI ruang kelas (`/kelas/:roomId`), pre-join, layout dock/stage, pemulihan audio otomatis, batching `syncEvents`, serta jembatan state DataChannel + Cloud. |
| [`src/components/live/LiveWhiteboard.jsx`](../src/components/live/LiveWhiteboard.jsx) | Kanvas gambar kolaboratif rAF, preview titik 40 ms, commit vektor tersederhanakan, deduplikasi `opId`, serta sinkronisasi dua jalur. |
| [`src/components/live/LiveSoalPanel.jsx`](../src/components/live/LiveSoalPanel.jsx) | Iframe paket soal sinkron (navigasi + scroll dua arah + overlay coretan & laser pointer). |
| [`src/styles/13-live-classroom.css`](../src/styles/13-live-classroom.css) | Styling studio kelas (termasuk aturan wajib `visibility: hidden` untuk `.live-stage-pane.is-hidden`). |
| [`tests/liveClassroom.test.js`](../tests/liveClassroom.test.js) | **24 unit & regression test** yang mengunci hampir seluruh invarian krusial di atas. |

### Konfigurasi Environment Vercel (Hanya Nama Variabel — Tanpa Nilai Rahasia)
Endpoint [`api/turn-credentials.js`](../api/turn-credentials.js) membaca 5 variabel lingkungan berikut di Vercel (`Production` & `Preview`):
- `CLOUDFLARE_TURN_TOKEN_ID`
- `CLOUDFLARE_TURN_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_ANALYTICS_API_TOKEN`
- `CLOUDFLARE_TURN_MAX_GB` (diset ke `850`)
- Opsional kill switch darurat: `CLOUDFLARE_TURN_ENABLED=false` (memaksa `stun-only` tanpa redeploy kode).

---

## 3. Kronologi Evolusi & Audit Perubahan (`8b30aa1` → `3e04d30`)

| Commit | Ringkasan Perubahan | Masalah Nyata yang Diselesaikan |
| :--- | :--- | :--- |
| `8b30aa1` | Rilis awal Duta Live 1-on-1 (`/kelas`), pre-join, whiteboard, dan panel soal sinkron. | Kebutuhan kelas privat terintegrasi langsung dengan bank soal Duta e-dukasi. |
| `2f4ffa8` | Buka `Permissions-Policy` kamera/mic secara global + re-acquire track hilang. | Navigasi SPA React tidak memicu ulang HTTP header `/kelas`, sehingga halaman yang dibuka dari beranda sempat diblokir izin kamera/mic-nya. |
| `f6d9f0b` | Murid sebagai answerer mengikat track ke transceiver dari offer + sinkronisasi epoch ICE. | `addTransceiver()` prematur di sisi murid membuat *m-line* SDP tidak cocok sehingga audio/video satu arah atau macet. |
| `d29171d` | Bersihkan salinan lobi kelas & hubungkan nomor WhatsApp murid (`studentPhone`). | Undangan WA satu klik ke nomor murid. |
| `51bc090` | Elemen `<audio>` persisten di luar panel video, fallback mic, diagnostik, dan meter suara. | Memindahkan suara agar tidak terputus saat pengguna berpindah tab antara *Soal & Materi*, *Whiteboard*, dan *Video*. |
| `ced2c0e` | Sinkronisasi scroll soal dua arah, `visibility: hidden` pada pane tersembunyi, dan tombol mic hijau animatif. | `display: none` membuat iframe me-reset posisi scroll setiap kali membuka tab Whiteboard. |
| `2ba0d8c` | Duta Live v2: preset hemat kuota, preferensi codec VP9/H264, `candidatesByEpoch`, `video-demand`, `DataChannel` chunking/pacing, Douglas-Peucker `simplifyPoints`, serta subkoleksi Firestore `syncEvents`. | Whiteboard sebelumnya macet permanen setelah beberapa lama jika P2P/DataChannel terputus atau ter-reset, dan video/kuota terlalu boros. |
| `fa232f2` | Autentikasi peserta ruang di `/api/turn-credentials`, rate limit `15 req/jam` per UID, dan hard cutoff **`850 GB/bulan`** via Cloudflare GraphQL API. | Proteksi 3 lapis agar kuota gratis 1.000 GB Cloudflare TURN tidak pernah bocor ke pihak luar atau menghasilkan tagihan. |
| `97a6e46` | Deduplikasi `opId`, `addBoardPage` idempoten, tunda subscribe `syncEvents` sampai `joined`, resize kanvas saat `isVisible`, dan `sendFullSync()` saat reconnect. | Mencegah duplikasi goresan/halaman dari jalur ganda (DataChannel + Cloud) dan memperbaiki bug kanvas berukuran 0 px saat murid baru masuk di tab Soal. |
| `ef9bd1a` | Hapus seluruh pemilih kualitas manual dari UI; jalankan bitrate adaptif otomatis. | UI awal terlalu ramai pilihan kualitas; pengguna hanya butuh tampilan bersih seperti Google Meet/Zoom. |
| `8e7468e` | Perbaiki filter GraphQL Cloudflare Analytics: `datetime_lte` → `datetime_leq`. | Log runtime Vercel menunjukkan API Analytics Cloudflare menolak parameter `datetime_lte`. |
| `241033d` | Jangan ganggu P2P sehat saat event `navigator.connection` `change`, hapus kunci permanen `iceTransportPolicy: 'relay'` akibat gangguan sesaat, isolasi `setParameters` `degradationPreference`, dan turunkan bitrate dock ke `95 kbps @ 10fps`. | Pada Wi-Fi yang sama, koneksi yang awalnya P2P tiba-tiba berpindah menjadi TURN setelah reconnect sesaat, membuat pemakaian kuota melonjak. |
| `476a9d7` | Sembunyikan `<video>` dan tampilkan latar gelap `#1E293B` solid saat kamera dimatikan (pre-join, dock, PiP, remote). | Frame kamera terakhir sempat membeku di layar atau tampak terang saat kamera dimatikan. |
| `6badbaa` | Pengajar membangun ulang `RTCPeerConnection` & `DataChannel` saat `studentJoinedAt` berubah; sinkronkan `media-state` (`senderRole`) lewat DataChannel + Cloud; kirim `mode-change` saat DC terbuka. | Ketika guru mematikan mic, layar murid kadang masih menampilkan ikon mic hijau nyala (atau sebaliknya) setelah reconnect/rejoin karena `DataChannel` lama tidak terbangun ulang atau paket status hilang. |
| `3e04d30` | Hardening audio sesi >1 jam (`usedtx=0`, `24 kbps`, `new MediaStream` di `ontrack`, hapus `AudioContext` remote, auto-recovery mic mati & `<audio>` terjeda, TURN TTL `14400s` + refresh $\ge 45$ menit + `auth.getIdToken(true)`) & batching Firestore 5×–6× lebih hemat. | Pada sesi nyata >1 jam, suara pengajar tiba-tiba tidak terdengar oleh murid, sementara volume tulis Firestore mencapai ~2.7K writes/2 jam karena flush per 320 ms. |
| `(SW no-reload)` | Matikan `window.location.reload()` otomatis saat Service Worker PWA baru aktif (`onNeedReload() {}` + skip registrasi SW di iframe + guard `/kelas` pada `vite:preloadError`) di [`src/main.jsx`](../src/main.jsx). | Setiap habis deploy baru, pengunjung `/kelas` mengalami auto-refresh mendadak 1× setelah SW baru aktif (melempar dari ruang kelas kembali ke Pre-Join). |
| `(Android rejoin audio)` | Rebuild PC simetris di sisi murid saat offer non-ICE-restart datang, antrian snapshot berurutan (`snapshotChain`), skip offer basi saat rejoin, hard-rebind `<audio>` pada foreground `visibilitychange`/`pointerdown` + hapus `display: none`, `requestFullReconnect`, dan watchdog *zombie audio* 8 detik via `audioBytesReceived`. | Di Android, ketika murid keluar-masuk browser atau pindah aplikasi sementara lalu kembali, DTLS/SRTP mismatch atau kehilangan AudioFocus/socket zombie membuat suara guru hilang meski status koneksi tampak hijau. |

---

## 4. Architecture Decision Records (ADR)

### ADR-01: P2P-First + Cloudflare TURN Fallback (Bukan SFU, Bukan Always-TURN), dan P2P Sehat Pantang Diganggu
- **Keputusan:** Selalu utamakan jalur P2P langsung (`iceTransportPolicy: 'all'`) dengan Cloudflare TURN (`turns:443` / `turn:3478`) sebagai relay otomatis hanya jika NAT/firewall menghalangi P2P. Event `navigator.connection` `change` di [`handleNetworkShift`](../src/utils/liveRtc.js) **wajib langsung return** bila `connectionState === 'connected'` atau `iceConnectionState` sudah `connected`/`completed`. `forceRelay = true` hanya aktif bila `!wasConnectedOnce && consecutiveFailures >= 3`.
- **Kenapa Terlihat Tidak Biasa (Peringatan untuk Reviewer/Model Baru):** Beberapa tutorial menganjurkan merestart ICE tiap kali `navigator.connection` berubah atau langsung memakai `relay` demi kestabilan.
- **Bukti Nyata & Alasan Teknis:** Pada sesi pengguna di Wi-Fi rumah (`241033d`), koneksi awal sudah P2P lancar (`~0 MB` kuota relay Cloudflare). Namun fluktuasi kecil Wi-Fi memicu `handleNetworkShift` + fallback `relay` permanen sehingga koneksi berpindah menjadi TURN (`8.8 MB` terakumulasi cepat dalam 11 menit dan terus memakai kuota Cloudflare). Selain itu, sesi ini hanya **1-on-1** — menambahkan SFU berbayar hanya menambah biaya infrastruktur tanpa manfaat *fan-out* seperti rapat banyak orang.
- **Jangan Ubah Kecuali:** Ada ekspansi kelas grup ($\ge 3$ peserta) yang membuat upload P2P mesh tidak efisien.

---

### ADR-02: Sengaja Mematikan Opus DTX (`usedtx=0`) dan Memakai Audio Kontinu `24 kbps` Mono
- **Keputusan:** Di `optimizeSdpForLowBandwidth` ([`src/utils/liveRtc.js`](../src/utils/liveRtc.js)), parameter SDP Opus dikunci menjadi `minptime=10;useinbandfec=1;usedtx=0;stereo=0;sprop-stereo=0;maxaveragebitrate=24000`, selaras dengan `LIVE_QUALITY_PRESETS.saver.audioBitrate = 24000` di [`src/utils/liveConfig.js`](../src/utils/liveConfig.js).
- **Kenapa Terlihat Tidak Biasa:** Mayoritas panduan "hemat bandwidth WebRTC" menyarankan `usedtx=1` (Discontinuous Transmission) dan bitrate audio serendah mungkin (`16–18 kbps`). Awalnya kami pun memakai `usedtx=1` + `18000` bps (`2ba0d8c` → `241033d`).
- **Bukti Nyata & Alasan Teknis:** Dalam kelas les privat, murid dan pengajar hampir selalu **mematikan kamera**, lalu ada jeda diam puluhan detik hingga beberapa menit saat murid berpikir/mengerjakan soal. Saat `usedtx=1` aktif dan tidak ada paket video yang lewat, penghentian paket RTP audio menyebabkan **router Wi-Fi NAT ketat menutup UDP pinhole mapping** (diam-diam menjatuhkan paket suara berikutnya meski status ICE di browser masih tampak hijau!), serta kerap memotong awal suku kata suara pelan. Audio mono kontinu `24 kbps` hanya memakan **`~10,8 MB/jam`** — pengorbanan kuota sangat kecil demi menjaga lubang UDP tetap hangat dan suara tetap jernih di sesi panjang.
- **Jangan Ubah Kecuali:** Ada keepalive UDP tingkat transport terpisah + uji lapangan jangka panjang yang membuktikan `usedtx=1` tidak lagi memutus suara.

---

### ADR-03: Larangan Memasang `AudioContext` pada Stream Remote (atau Saat Panggilan Aktif)
- **Keputusan:** Hook `useAudioLevel` di [`LiveClassroomRoom.jsx`](../src/components/live/LiveClassroomRoom.jsx) **hanya boleh aktif pada `localStreamState` di layar Pre-Join (`!joined && !isRoomEnded`)**. Setelah `joined === true`, level suara lokal maupun remote dibaca murni dari `pc.getStats()` (`statsLevels.local` dan `statsLevels.remote`). Tidak ada `AudioContext` yang menyentuh `remoteStream`.
- **Kenapa Terlihat Tidak Biasa:** Memakai Web Audio API (`AudioContext.createMediaStreamSource` + `AnalyserNode`) adalah pola paling umum untuk menggambar bar indikator suara.
- **Bukti Nyata & Alasan Teknis:** Di Chromium/Chrome/Edge, membuat `MediaStreamAudioSourceNode` dari stream WebRTC remote (yang `AudioContext`-nya tidak terhubung ke `ctx.destination` dan bisa masuk status `suspended` setelah tab berpindah atau berjalan >1 jam) adalah pemicu bug klasik di mana browser **menghentikan dekoding/pemutaran audio pada elemen `<audio>` untuk stream remote yang sama**. Karena `pc.getStats()` sudah menyediakan `media-source.audioLevel` (lokal) dan `inbound-rtp.audioLevel` / `totalAudioEnergy` (remote), menghapus `AudioContext` saat panggilan aktif menghilangkan risiko bug ini 100% sekaligus mengurangi beban CPU/baterai.

---

### ADR-04: Instansiasi `new MediaStream(...)` Baru pada Setiap `pc.ontrack` + Elemen `<audio>` Tunggal Persisten + Pengawal Autoplay 1 Detik
- **Keputusan:**
  1. Di `this.pc.ontrack` ([`src/utils/liveRtc.js`](../src/utils/liveRtc.js)), setiap track masuk membentuk objek **`new MediaStream(nextTracks)` baru** — bukan memanggil `addTrack`/`removeTrack` di atas referensi `this.remoteStream` yang sama.
  2. Elemen suara adalah satu `<audio ref={remoteAudioRef} autoPlay playsInline style={{ display: 'none' }} />` yang selalu ter-mount di [`LiveClassroomRoom.jsx`](../src/components/live/LiveClassroomRoom.jsx); seluruh elemen `<video>` remote **wajib `muted`** (dikunci oleh unit test).
  3. Di interval 1 detik loop statistik, jika `remoteStreamRef.current` punya audio track berstatus `'live'` tetapi `audioEl.paused || audioEl.muted` (atau `srcObject` berbeda), kode otomatis memanggil `.play()` ulang (atau menampilkan tombol `Aktifkan Suara` bila diblokir kebijakan autoplay browser).
- **Kenapa Terlihat Tidak Biasa:** Di React, memutasi satu `MediaStream` lalu memicu rev counter sering dianggap cukup.
- **Bukti Nyata & Alasan Teknis:** Ketika pengajar atau sistem melakukan *ICE restart* atau *renegotiation* setelah sesi berjalan >1 jam, track audio remote bisa berganti instance. Jika `this.remoteStream` tetap memegang referensi JS yang sama, kondisi `audioEl.srcObject !== remote` bernilai `false`, sehingga `<audio>` di Chromium/Safari gagal mengikat pipeline audio baru dan menjadi bisu permanen. Membuat referensi `MediaStream` baru memaksa browser mengikat ulang *media pipeline* secara bersih.

---

### ADR-05: Deteksi & Pemulihan Otomatis Mikrofon Mati (`onended`, `devicechange`, & Stats Poll)
- **Keputusan:**
  - `LiveRtcSession` memasang `track.onended` lewat `bindAudioTrackMonitor(track)` dan memanggil callback `onLocalTrackEnded('audio')`.
  - Sebelum mengganti atau menghentikan `this.audioTrack` secara sengaja (di `attachTrack`, `switchDevice`, `recoverLocalAudio`, dan `destroy`), handler **`onended` wajib di-null-kan (`this.audioTrack.onended = null`)** agar penggantian sengaja tidak memicu loop pemulihan.
  - [`LiveClassroomRoom.jsx`](../src/components/live/LiveClassroomRoom.jsx) mendengarkan `devicechange` serta mengecek `localStreamRef.current.getAudioTracks().some(t => t.readyState === 'live')` setiap 1 detik; jika `micOnRef.current === true` tetapi tidak ada track `live`, `recoverLocalAudio` mengambil ulang track mic (`requestSingleTrack`) dan menggantinya ke `audioSender` tanpa memutus panggilan.
- **Kenapa Terlihat Tidak Biasa:** Banyak aplikasi berasumsi track `getUserMedia` akan tetap `live` selama tab terbuka.
- **Bukti Nyata & Alasan Teknis:** Di Windows (Realtek/Bluetooth headset sleep), Android, dan iOS, driver audio OS sering me-reset perangkat setelah >45–60 menit, mengubah `audioTrack.readyState` menjadi `'ended'` sementara tombol mic di UI tetap tampak hijau nyala (*false sense of active mic*).

---

### ADR-06: TTL TURN 4 Jam (`14400s`), Auto-Refresh ICE $\ge 45$ Menit, & Force-Refresh Token Firebase
- **Keputusan:**
  - Endpoint [`api/turn-credentials.js`](../api/turn-credentials.js) meminta kredensial Cloudflare TURN dengan **`ttl: 14400` (4 jam)**, bukan `7200` (2 jam).
  - [`LiveClassroomRoom.jsx`](../src/components/live/LiveClassroomRoom.jsx) mengoper `() => auth.getIdToken(true)` (*force refresh*) di `onIceRefreshNeeded` ([`src/firebase/auth.js`](../src/firebase/auth.js)).
  - `LiveRtcSession.refreshIceServersIfNeeded()` otomatis menyegarkan kredensial TURN setiap kali `restartIce` atau `handleRoomSnapshot` dipanggil ketika usia kredensial sudah $\ge 45$ menit (`Date.now() - this.iceFetchedAt >= 45 * 60 * 1000`).
- **Kenapa Terlihat Tidak Biasa:** Kredensial TURN yang terlalu lama biasanya dihindari demi keamanan, dan `auth.getIdToken()` tanpa argumen adalah standar Firebase SDK.
- **Bukti Nyata & Alasan Teknis:** Token ID Firebase kedaluwarsa tepat **1 jam** (`3600s`). Bila panggilan >1 jam mengalami hiccup jaringan dan `onIceRefreshNeeded` memanggil `getIdToken(false)` yang sedang di-cache atau `ttl` TURN habis sebelum sempat refresh, permintaan `/api/turn-credentials` bisa mendapat `401` atau relay ditolak. Dengan `ttl: 14400`, rate limit server `15 req/jam` tetap longgar, kuota tetap terpagari cap `850 GB/bulan`, dan sesi hingga 4 jam aman dari kedaluwarsa mendadak.

---

### ADR-07: Proteksi 3 Lapis Nol-Biaya Cloudflare TURN, Quirk `datetime_leq`, & Firebase Spark Gratis Tanpa Kartu Kredit
- **Keputusan:**
  - `/api/turn-credentials` menerapkan: (1) Verifikasi token Firebase (`accounts:lookup`) + cek peserta sah ruang aktif via Firestore REST (`verifyLiveRoomParticipant`), (2) Rate limit `15 req/jam` per UID, (3) Pengecekan kuota bulanan via Cloudflare GraphQL `callsTurnUsageAdaptiveGroups` (cache 10 menit, cutoff **`850 GB/bulan`** dari jatah gratis `1.000 GB`), plus budget alert akun Cloudflare **`\$1.00 USD`**.
  - **Quirk Kritis GraphQL Cloudflare:** Query Analytics di [`api/turn-credentials.js`](../api/turn-credentials.js) **wajib menggunakan `datetime_leq`**, BUKAN `datetime_lte`.
  - **Firebase tetap di Spark Plan (\$0, tanpa kartu kredit):** Duta Live tidak menggunakan Cloud Functions atau Storage.
- **Bukti Nyata & Alasan Teknis:**
  - Di log runtime Vercel, filter `datetime_lte` terbukti mengembalikan error GraphQL `unknown arg datetime_lte` (`8e7468e`), sehingga pengecekan batas 850 GB diam-diam gagal sampai diganti menjadi `datetime_leq` (kini dikunci di [`tests/liveClassroom.test.js`](../tests/liveClassroom.test.js)).
  - Audit penggunaan nyata setelah sesi ~2 jam (5 Desember 2026): Cloudflare TURN hanya terpakai **`12,7 MB` egress / `21,99 MB` seminggu (`0,01 GB` dari batas `1.000 GB` = \$0,00)**; Vercel Hobby **`414,73 MB` / `100 GB`** dan **`91` / `1M`** invocations (`\$0,00`); Firebase Spark **`16K` reads / `4,6K` writes sebulan berjalan** (batas gratis harian Spark: `50K` reads / `20K` writes / `20K` deletes per hari).

---

### ADR-08: Answerer Mengikat Transceiver dari Offer + Rebuild PeerConnection & DataChannel Saat Murid Rejoin
- **Keputusan:**
  1. Di `LiveRtcSession`, **hanya guru (`role === 'teacher'`) yang memanggil `addTransceiver()`**. Murid menunggu `setRemoteDescription(offer)`, membaca `this.pc.getTransceivers()`, mengubah `direction = 'sendrecv'`, lalu memanggil `t.sender.replaceTrack(...)` (`f6d9f0b`, dikunci oleh test).
  2. Ketika guru mendeteksi `room.studentJoinedAt` berubah saat `studentJoinedAt` sebelumnya bukan null dan P2P/DC lama sudah putus atau pernah terhubung (`6badbaa`), guru menjalankan `rebuildPeerConnection()` sehingga `RTCPeerConnection` dan `DataChannel('classroom')` baru benar-benar tercipta sebelum mengirim offer epoch baru.
- **Bukti Nyata & Alasan Teknis:** Tanpa rebuild di guru, jika murid me-refresh tab atau bergabung ulang, `DataChannel` lama di sisi guru sering tertinggal pada state `'closed'`, menyebabkan status mic/kamera, coretan whiteboard, dan sinkronisasi soal lewat P2P mati total meski audio/video sempat menyambung.

---

### ADR-09: Sinkronisasi Dual-Path (DataChannel + Firestore `syncEvents`) dengan Batching Adaptif 5×–6× Lebih Hemat
- **Keputusan:**
  - Interaksi instan (preview titik stroke tiap 40 ms, laser pointer, `video-demand`) dikirim **hanya lewat WebRTC DataChannel** (zero Firestore cost).
  - Operasi final (`wb-stroke-commit`, `wb-stroke-erase`, `soal-nav`, `chat`, `media-state`) dikirim lewat DataChannel **sekaligus** di-buffer ke subkoleksi `liveRooms/{roomId}/syncEvents` via `queuePersistSyncOp` di [`LiveClassroomRoom.jsx`](../src/components/live/LiveClassroomRoom.jsx).
  - **Batching adaptif (`3e04d30`):** Saat `dcOpenRef.current === true` (DataChannel P2P sudah mengirim kejadian secara instan ke layar lawan), Firestore hanya berfungsi sebagai backup tahan refresh/putus, sehingga flush dijeda menjadi **`2500 ms` atau `25` operasi** (vs `500 ms` / `10` operasi saat fallback Cloud-only; langsung `flushSyncOps()` bila DataChannel putus).
  - `persistMediaStateIfChanged()` hanya menulis `media-state` ke Firestore jika status (`micOn|camOn|screenSharing|hasAudioTrack`) benar-benar berubah, bukan setiap event reconnect.
  - Subscribe `subscribeLiveSyncEvents` **ditunda sampai `joined === true`** (`97a6e46`), setiap op membawa `opId` unik untuk deduplikasi di DataChannel & Firestore, `addBoardPage(state, targetPageCount)` dibuat idempoten, dan [`endLiveRoom`](../src/firebase/liveRooms.js) / [`deleteLiveRoom`](../src/firebase/liveRooms.js) menghapus subkoleksi `syncEvents`.
- **Bukti Nyata & Alasan Teknis:** Sebelum optimasi batching (`3e04d30`), `queuePersistSyncOp` memakai flush `320 ms / 8 ops`, menghasilkan **`9,8K` reads dan `2,7K` writes Firestore** untuk satu sesi ~2 jam. Dengan batching `2500 ms / 25 ops` + dedup `media-state`, penulisan turun ~5×–6× menjadi perkiraan `~400–600` writes per sesi 2 jam — aman untuk banyak sesi harian di Spark gratis.

---

### ADR-10: True Camera-Off, Backdrop Gelap Solid, Receiver-Driven `video-demand`, dan Isolasi `degradationPreference`
- **Keputusan:**
  - Mematikan kamera memanggil `track.stop()` + `removeTrack()` + `videoSender.replaceTrack(null)` (mematikan LED webcam dan memutus data video ke nol byte), membersihkan `prejoinVideoRef.current.srcObject = null`, dan menutup `<video>` dengan overlay gelap `#1E293B` (`476a9d7`).
  - Penerima mengirim sinyal `{ type: 'video-demand', level }` (`none` saat dock dilipat, `thumb` 95 kbps @ 10 fps di dock kecil `480×270`, `stage` 360 kbps @ 18 fps saat tab Video & Layar dibuka).
  - Di [`applySenderEncodingParams`](../src/utils/liveRtc.js), pengaturan `degradationPreference` **diisolasi dalam blok `try/catch` kedua terpisah** setelah `setParameters({ maxBitrate, maxFramerate, scaleResolutionDownBy })` berhasil.
- **Bukti Nyata & Alasan Teknis:** Beberapa browser/driver melempar error saat mengubah `degradationPreference` sementara `encodings` sebenarnya valid. Sebelum diisolasi (`241033d`), satu `try/catch` gabungan menggagalkan seluruh pembatasan `maxBitrate` dock sehingga video terkirim pada bitrate penuh.

---

### ADR-11: UI Minimalis Tanpa Pemilih Kualitas Manual
- **Keputusan:** Tidak ada dropdown/kartu pilihan kualitas (*Audio Saja / Hemat Kuota / Standar / HD*) di Pre-Join, Top Bar, maupun popover Perangkat (`ef9bd1a`). Preset `saver` (`~90 MB/jam` dengan kamera kecil, `~10–15 MB/jam` saat kamera mati) berjalan otomatis bersama `video-demand` & screen share FPS rendah (`420 kbps @ 8 fps`).
- **Alasan:** Pengguna menilai 4 opsi kualitas membingungkan bagi murid maupun guru; pengalaman ideal setara Google Meet/Zoom yang otomatis hemat kuota dan stabil.

---

### ADR-12: Panel Tersembunyi Wajib Memakai `visibility: hidden` (Bukan `display: none`)
- **Keputusan:** Di [`src/styles/13-live-classroom.css`](../src/styles/13-live-classroom.css), kelas `.live-stage-pane.is-hidden` wajib memakai `visibility: hidden` (dikunci unit test), dan `LiveWhiteboard` menerima prop `isVisible={workspaceMode === 'whiteboard'}` untuk me-resize kanvas saat tab dibuka.
- **Alasan:** Menggunakan `display: none` membuat browser membuang layout viewport iframe di `LiveSoalPanel` sehingga posisi scroll soal selalu kembali ke paling atas setiap kali berpindah dari/ke Whiteboard.

---

### ADR-13: Header Global `Permissions-Policy` untuk Navigasi SPA & Isolasi Ketat SEO `/kelas`
- **Keputusan:**
  - Header global `/(.*)` di [`vercel.json`](../vercel.json) mencantumkan `Permissions-Policy: camera=(self), microphone=(self), display-capture=(self), geolocation=()`.
  - Rute `/kelas` dan `/kelas/(.*)` bertanda `X-Robots-Tag: noindex, nofollow`, dilarang di setiap blok `User-agent:` dalam [`public/robots.txt`](../public/robots.txt), serta **tidak boleh masuk `dist/sitemap.xml`**.
- **Alasan:** Halaman publik site memakai `app.html` SPA; bila header global mengunci `camera=()` lalu pengguna berpindah secara client-side (`react-router-dom`) dari beranda ke `/kelas`, browser mempertahankan kebijakan dokumen awal dan memblokir kamera/mikrofon (`2f4ffa8`). Sementara itu, pemisahan SEO menjamin halaman ruang belajar privat tidak terindeks Google/Bing.

---

### ADR-14: Menekan Auto-Reload Service Worker (`onNeedReload() {}`) & Skip Registrasi SW di Iframe
- **Keputusan:** Di [`src/main.jsx`](../src/main.jsx), `registerSW({ immediate: true, onNeedReload() {} })` wajib menyertakan callback `onNeedReload` kosong dan hanya dipanggil pada top-level window (`window.self === window.top`). Listener `vite:preloadError` juga sengaja melewati rute `/kelas` dan `/kelas/*`.
- **Kenapa Terlihat Tidak Biasa (Peringatan untuk Reviewer/Model Baru):** Dokumen resmi `vite-plugin-pwa` dengan mode `registerType: 'autoUpdate'` memakai `registerSW({ immediate: true })` tanpa `onNeedReload`.
- **Bukti Nyata & Alasan Teknis:** Di implementasi internal `vite-plugin-pwa`, ketika `autoUpdate` aktif dan `onNeedReload` tidak diberikan, browser akan langsung mengeksekusi `window.location.reload()` begitu `/sw.js` hasil deploy baru selesai aktivasi (`event.isUpdate || event.isExternal`). Akibatnya, guru atau murid yang sudah membuka `/kelas/:roomId` beberapa detik setelah deploy langsung ter-refresh ke layar Pre-Join secara tiba-tiba. Dengan mengosongkan `onNeedReload`, pembaruan aset tetap terpasang diam-diam di latar belakang (`skipWaiting` + `clientsClaim`) tanpa memutus sesi aktif.

---

### ADR-15: Pemulihan Audio Android (Rebuild PC Simetris Saat Rejoin, Hard-Rebind `<audio>` di Foreground & Zombie-Audio Watchdog)
- **Keputusan:**
  1. Setiap `offer` yang dikirim guru menyertakan `iceRestart: Boolean(iceRestart)`. Murid menserialisasi `handleRoomSnapshot` lewat `snapshotChain` dan **ikut menjalankan `rebuildPeerConnection()`** setiap menerima offer baru `iceRestart: false` setelah PC sebelumnya sudah terpakai (`!this.pcFreshForNextOffer`).
  2. Saat murid menekan *Gabung* ulang pada room yang sudah punya `studentJoinedAt && answer` (`hadPreviousAnsweredSession`), murid langsung memanggil `announceStudentJoined()` dan **tidak menjawab offer basi dari PC lama guru**, menunggu guru mengirim offer Epoch baru dari PC hasil rebuild.
  3. Di [`LiveClassroomRoom.jsx`](../src/components/live/LiveClassroomRoom.jsx), `<audio ref={remoteAudioRef} autoPlay playsInline` tidak memakai `display: 'none'` (pakai ukuran 0 px transparan), serta menjalankan `rebindRemoteAudioElement()` (`pause` → `srcObject = null` → `srcObject = remote` → `play()`) saat browser kembali ke foreground (`visibilitychange` / `pageshow` + satu kali di sentuhan pertama `pointerdown`).
  4. Jika P2P tampak `connected` tetapi `audioBytesReceived` stagnan 4 detik (`rebindRemoteAudioElement`) hingga 8 detik ketika mic lawan aktif dan tab terlihat (*zombie audio*), klien otomatis memanggil `requestFullReconnect()`. Tombol *Hubungkan Ulang* juga memanggil `requestFullReconnect({ forceFreshTurn: true })`.
- **Bukti Nyata & Alasan Teknis:** Di Android Chrome, keluar sementara ke aplikasi lain sering mencabut AudioFocus serta membekukan sink audio DOM atau mematikan UDP socket tanpa langsung memicu state `failed`; sementara menutup dan membuka ulang tab memicu mismatch DTLS jika murid sempat menjawab offer sesi lama sebelum guru membangun ulang `RTCPeerConnection`.

---

## 5. Invarian Terkunci di Otomasi Test

Suite [`tests/liveClassroom.test.js`](../tests/liveClassroom.test.js) (24 test) bersama [`tests/deployConfig.test.js`](../tests/deployConfig.test.js) memverifikasi secara otomatis sebelum setiap rilis bahwa tidak ada perubahan yang secara tidak sengaja merusak:
1. `<audio ref={remoteAudioRef} autoPlay playsInline` ada di [`LiveClassroomRoom.jsx`](../src/components/live/LiveClassroomRoom.jsx) dan seluruh `<video>` remote berstatus `muted`.
2. Tidak ada lagi `analyserRemoteAudio` (`AudioContext` remote), dan `auth.getIdToken(true)` dipakai saat refresh ICE.
3. `.live-stage-pane.is-hidden` memakai `visibility: hidden` dan bukan `display: none`.
4. `optimizeSdpForLowBandwidth` menetapkan `usedtx=0`, `useinbandfec=1`, `stereo=0`, dan `maxaveragebitrate`.
5. `LIVE_QUALITY_PRESETS.saver.audioBitrate === 24000` dan `thumb.maxBitrate <= 100000`.
6. `LiveRtcSession` murid memanggil 0× `addTransceiver`, `pc.ontrack` memancarkan referensi `MediaStream` baru setiap kali track diganti, `onLocalTrackEnded('audio')` terpicu pada mic mati tak terduga namun tidak saat diganti via `attachTrack()`, dan `restartIce()` otomatis memanggil `onIceRefreshNeeded` bila kredensial berusia $\ge 45$ menit.
7. `handleNetworkShift` tidak memanggil `restartIce()` ketika koneksi sudah `connected`.
8. Guru membangun ulang `RTCPeerConnection` & `DataChannel` ketika `studentJoinedAt` berubah, dan `media-state` menyertakan `senderRole`.
9. [`api/turn-credentials.js`](../api/turn-credentials.js) mengirim `ttl: 14400`, memakai `datetime_leq` (bukan `datetime_lte`), menolak unauthenticated request (`401`), memvalidasi keanggotaan room (`403`), dan memblokir TURN bila pemakaian bulanan mencapai `850 GB`.
10. [`vercel.json`](../vercel.json), [`public/robots.txt`](../public/robots.txt), [`firestore.rules`](../firestore.rules), dan `dist/sitemap.xml` menjaga privasi & isolasi SEO `/kelas`.
11. [`src/main.jsx`](../src/main.jsx) menyertakan `onNeedReload`, memeriksa `window.self !== window.top`, dan melindungi `/kelas` dari auto-reload pada `vite:preloadError`.
12. Murid melakukan rebuild `RTCPeerConnection` simetris pada offer non-`iceRestart` berikutnya, `getSessionStats()` melaporkan `audioBytesReceived`, `requestFullReconnect()` membangun ulang koneksi bersih, dan `<audio ref={remoteAudioRef}` di [`LiveClassroomRoom.jsx`](../src/components/live/LiveClassroomRoom.jsx) tidak memakai `display: 'none'` serta memulihkan AudioFocus via `rebindRemoteAudioElement` & `visibilitychange`.

---

## 6. Kapan Keputusan Ini Layak Ditinjau Ulang (*Upgrade Triggers*)

Jangan mengubah arsitektur di atas selama kondisi operasional masih di dalam batas sekarang. Pertimbangkan revisi **hanya** apabila salah satu pemicu berikut benar-benar terjadi:

| Area | Pemicu Nyata (*Trigger*) | Arah Evolusi yang Disarankan |
| :--- | :--- | :--- |
| **Topologi P2P vs SFU** | Produk berkembang dari kelas **1-on-1** menjadi **kelas grup ($\ge 3$ peserta bersamaan)**. | P2P mesh membengkak di uplink murid; saat itu baru masuk akal bermigrasi ke SFU (mis. Cloudflare Calls / LiveKit). |
| **Firebase Spark → Blaze** | Volume sesi aktif melewati **~10+ sesi 2 jam per hari secara rutin** (mendekati kuota harian `50K` reads atau `20K` writes Spark), atau dibutuhkan rekaman awan/Cloud Functions. | Optimalkan dulu agar `syncEvents` melakukan snapshot compaction per halaman, lalu upgrade ke Blaze dengan budget alert ketat jika masih melebihi batas gratis harian. |
| **Opus DTX (`usedtx=0` → `1`)** | Ada mekanisme keepalive UDP transport terpisah yang lolos uji sesi $>2$ jam pada Wi-Fi strict NAT tanpa memutus suara maupun memotong suku kata awal. | Barulah `usedtx=1` dapat diuji ulang bila ingin memangkas `~10,8 MB/jam` audio ketika kamera mati. |
| **Pemilih Kualitas Manual** | Banyak murid/pengajar memakai perangkat sangat lemah atau justru butuh webcam full HD untuk demonstrasi praktikum fisik. | Baru tambahkan kontrol lanjutan yang tersembunyi di dalam popover *Perangkat*, tetap bukan di layar utama. |

---

## 7. Catatan Rilis: Keamanan Laporan, Allowlist Tunggal & Batas Riwayat Lobi

- **`reports` bukan lagi milik semua akun terdaftar.** `read`/`delete` di `firestore.rules` sekarang memakai `isLiveTeacher()` yang sama dengan `liveRooms`; validasi `create` publik (tanpa login) tidak diubah. Registrasi publik terbuka, sehingga `isAuthenticated()` saja memang tidak pernah cukup. Sampai saat ini belum ada UI yang memanggil `subscribeReports`/`deleteReportCloud`; Studio Guru mendatang wajib login sebagai pengajar allowlist.
- **Allowlist email punya satu sumber kebenaran untuk UI.** `DEFAULT_TEACHER_EMAILS` di `src/utils/liveConfig.js` dan email di `isLiveTeacher()` (`firestore.rules`) dikunci agar sama oleh test string-level. `VITE_LIVE_TEACHER_EMAILS` tetap boleh dipakai untuk preview/dev, tetapi hanya memperluas UI; Firestore tetap menolak email yang tidak tertulis di rules sampai rules dideploy ulang.
- **Riwayat lobi dibatasi 50 dokumen secara default.** `subscribeTeacherRooms` memakai `where('teacherUid', '==', uid)` + `limit(50)`, tanpa `orderBy` (cukup single-field index bawaan; tidak perlu composite index baru), lalu mengurutkan `createdAt` di klien. Tombol **"Tampilkan semua riwayat"** menghapus limit secara eksplisit setelah konfirmasi, sehingga pembacaan besar hanya terjadi atas kehendak pengajar. Konsekuensinya, 50 dokumen pertama mengikuti urutan internal Firestore (bukan urutan waktu); aktifkan "Tampilkan semua" bila ruang aktif lama tidak terlihat.
- **Hapus massal aman.** **"Hapus Semua Riwayat Selesai"** hanya menyentuh dokumen `status === 'ended'` yang sudah dimuat, memakai konfirmasi, dan memberi tahu bila batas 50 membuat penghapusan belum menyeluruh. Hapus per ruang juga berkonfirmasi. Semua aksi async memakai status pending + pesan galat, dan lobi menampilkan tanggal/jam, `endedAt`, serta durasi sesi untuk ruang selesai.
- **Test baru:** `tests/liveClassroom.test.js` menambah 4 test (aturan `reports`, kesamaan allowlist, batas query 50 tanpa `orderBy`, serta helper filter/urut/tanggal/durasi/hapus massal) sehingga total suite Duta Live menjadi 30 test.
