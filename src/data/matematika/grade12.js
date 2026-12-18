/**
 * Data Kurikulum Kelas 12 SMA
 */

export const grade12Data = {
  "grade": 12,
  "level": "SMA",
  "phase": "Fase F",
  "description": "Kurikulum Merdeka: Matematika Wajib (Barisan & Deret, Investasi & Pinjaman, Kaidah Pencacahan, Peluang, Statistika Inferensi, Geometri Transformasi) dan Matematika Lanjut",
  "chapters": [
    {
      "id": "sma12-bab1-barisan-deret",
      "title": "Bab 1: Barisan dan Deret",
      "track": "WAJIB",
      "trackLabel": "Matematika Utama (Wajib)",
      "summary": {
        "overview": "Pola keteraturan adalah salah satu bahasa paling fundamental di alam semesta dan peradaban manusia. Ketika seorang petani mengamati pertambahan tinggi tanaman jagung yang tumbuh konstan setiap minggu, seorang arsitek menyusun barisan kursi di gedung teater dengan kapasitas bertambah teratur di setiap baris belakangnya, atau seorang ilmuwan fisika mengamati lintasan pantulan bola tenis yang memantul berulang kali hingga akhirnya berhenti di lantai, seluruh fenomena dinamis tersebut tunduk pada hukum keteraturan Barisan dan Deret.\n\nDalam dunia ekonomi dan kehidupan sehari-hari, barisan dan deret menjadi instrumen utama untuk mengukur akumulasi kekayaan dan kewajiban finansial. Perhitungan bunga simpanan pada tabungan konvensional maupun koperasi desa sering kali menggunakan skema Bunga Tunggal, di mana imbal jasa dihitung secara proporsional terhadap modal awal yang disetorkan. Memahami barisan bilangan memungkinkan kita memprediksi nilai suku pada masa depan tanpa harus menghitungnya satu demi satu secara manual.\n\nBab ini membimbing siswa mengeksplorasi konsep barisan aritmetika dengan beda konstan, barisan geometri dengan rasio pelipatgandaan tetap, deret penjumlahan suku-sukunya, hingga deret geometri tak hingga yang konvergen ($|r| < 1$). Siswa dilatih memodelkan persoalan kontekstual nyata, mulai dari gerak pantulan elastisitas benda jatuh bebas hingga kalkulasi imbal hasil simpanan modal dengan presisi analitis.",
        "coreConcepts": [
          "Barisan Aritmetika & Beda Antarsuku: Barisan bilangan dengan selisih dua suku yang berurutan selalu bernilai tetap: $b = U_n - U_{n-1}$. Rumus suku ke-$n$ adalah $U_n = a + (n - 1)b$, di mana $a = U_1$ adalah suku pertama. Jika $b > 0$, barisan dikatakan monoton naik; jika $b < 0$, barisan monoton turun.",
          "Barisan Geometri & Rasio: Barisan bilangan dengan perbandingan atau hasil bagi antara dua suku yang berurutan selalu bernilai konstan: $r = \\frac{U_n}{U_{n-1}}$. Rumus suku ke-$n$ adalah $U_n = a \\cdot r^{n-1}$. Nilai rasio menentukan pertumbuhan eksponensial nilai suku.",
          "Deret Aritmetika: Penjumlahan berurutan suku-suku barisan aritmetika: $S_n = \\sum_{k=1}^n U_k$. Rumus jumlah $n$ suku pertama adalah $S_n = \\frac{n}{2}(a + U_n) = \\frac{n}{2}[2a + (n - 1)b]$. Hubungan fundamental deret dan suku: $U_n = S_n - S_{n-1}$.",
          "Deret Geometri: Penjumlahan suku-suku barisan geometri. Rumus jumlah $n$ suku pertama adalah $S_n = \\frac{a(r^n - 1)}{r - 1}$ untuk $r > 1$, atau $S_n = \\frac{a(1 - r^n)}{1 - r}$ untuk $r < 1$ ($r \\neq 1$).",
          "Deret Geometri Tak Hingga: Jika rasio berada dalam selang konvergen $-1 < r < 1$ ($|r| < 1$), maka suku ke-$n$ mendekati nol saat $n \\to \\infty$, sehingga deret memiliki jumlah terhingga: $S_\\infty = \\frac{a}{1 - r}$. Pada kasus pantulan bola yang dijatuhkan dari ketinggian awal $h_0$ dengan rasio pantulan $\\frac{p}{q}$, panjang seluruh lintasan total hingga bola berhenti adalah $S_{\\text{total}} = h_0 \\cdot \\frac{q + p}{q - p}$.",
          "Bunga Tunggal (Simple Interest): Bunga finansial yang dihitung hanya berdasarkan besaran modal awal ($M_0$) yang diendapkan: $B = M_0 \\cdot i \\cdot t$. Total akumulasi modal akhir setelah periode $t$ adalah $M_t = M_0(1 + it)$, di mana $i$ adalah suku bunga per periode dan $t$ adalah jangka waktu investasi."
        ],
        "workedExamples": [
          {
            "title": "Analisis Barisan Aritmetika Bertingkat",
            "problem": "Suatu barisan aritmetika memiliki suku ke-4 bernilai 16 dan suku ke-8 bernilai 28. Tentukan suku pertama ($a$), beda ($b$), dan nilai suku ke-15.",
            "solution": "Langkah 1: Susun persamaan suku ke-$n$ dari informasi yang diketahui:\n$$U_4 = a + 3b = 16$$\n$$U_8 = a + 7b = 28$$\n\nLangkah 2: Eliminasi variabel $a$ dengan mengurangkan kedua persamaan:\n$$(a + 7b) - (a + 3b) = 28 - 16$$\n$$4b = 12 \\implies b = 3$$\n\nLangkah 3: Substitusikan nilai $b = 3$ ke dalam persamaan pertama untuk menemukan $a$:\n$$a + 3(3) = 16 \\implies a + 9 = 16 \\implies a = 7$$\n\nLangkah 4: Hitung nilai suku ke-15:\n$$U_{15} = a + 14b = 7 + 14(3) = 7 + 42 = 49$$\nJadi, suku pertama adalah **7**, beda adalah **3**, dan nilai suku ke-15 adalah **49**."
          },
          {
            "title": "Kalkulasi Panjang Lintasan Pantulan Bola Tak Hingga",
            "problem": "Sebuah bola basket dijatuhkan dari lantai 3 sebuah gedung dengan ketinggian 12 meter. Setiap kali memantul di lantai, bola mencapai tinggi $\\frac{2}{3}$ dari ketinggian sebelumnya secara kontinu sampai berhenti. Berapakah panjang seluruh lintasan yang ditempuh bola tersebut?",
            "solution": "Langkah 1: Identifikasi parameter awal dan rasio:\n- Ketinggian awal jatuh: $h_0 = 12\\text{ meter}$\n- Rasio pemantulan: $r = \\frac{p}{q} = \\frac{2}{3}$ dengan $p = 2$ dan $q = 3$.\n\nLangkah 2: Gunakan formula terpadu lintasan bola memantul (lintasan turun pertama ditambah dua kali lintasan deret tak hingga naik-turun):\n$$S_{\\text{total}} = h_0 \\cdot \\frac{q + p}{q - p}$$\n\nLangkah 3: Masukkan nilai ke dalam formula:\n$$S_{\\text{total}} = 12 \\cdot \\frac{3 + 2}{3 - 2} = 12 \\cdot \\frac{5}{1} = 60\\text{ meter}$$\nJadi, panjang seluruh lintasan yang ditempuh bola hingga berhenti adalah **60 meter**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Suku ke-n Aritmetika",
            "formula": "U_n = a + (n - 1)b"
          },
          {
            "label": "Jumlah n Suku Aritmetika",
            "formula": "S_n = \\frac{n}{2}[2a + (n - 1)b] = \\frac{n}{2}(a + U_n)"
          },
          {
            "label": "Suku ke-n Geometri",
            "formula": "U_n = a \\cdot r^{n-1}"
          },
          {
            "label": "Deret Geometri Tak Hingga",
            "formula": "S_\\infty = \\frac{a}{1 - r} \\quad (|r| < 1)"
          },
          {
            "label": "Panjang Lintasan Bola Memantul",
            "formula": "S_{\\text{total}} = h_0 \\cdot \\frac{q + p}{q - p} \\quad \\left(r = \\frac{p}{q}\\right)"
          },
          {
            "label": "Bunga Tunggal",
            "formula": "M_t = M_0(1 + it) \\quad \\text{dengan } B = M_0 \\cdot i \\cdot t"
          }
        ],
        "misconceptions": [
          "Hanya menghitung lintasan naik pada pantulan bola dan melupakan bahwa bola juga harus turun kembali dengan panjang yang persis sama untuk setiap pantulan.",
          "Menerapkan rumus jumlah deret tak hingga pada barisan geometri dengan rasio $|r| \\ge 1$. Deret tersebut bersifat divergen dan tidak memiliki jumlah berhingga.",
          "Menghitung bunga tunggal periode bulan menggunakan rumus tahunan tanpa membagi periode waktu dengan 12 ($t/12$)."
        ],
        "tutorTip": "Untuk soal pantulan bola jatuh bebas dari ketinggian $h_0$ dengan rasio pecahan $\\frac{p}{q}$, ingat trik cepat: kalikan tinggi awal dengan pecahan '(penyebut + pembilang) dibagi (penyebut - pembilang)'!"
      },
      "questions": [
        {
          "id": "sma12-b1-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Suatu barisan aritmetika memiliki suku ke-4 bernilai 16 dan suku ke-8 bernilai 28. Nilai suku ke-10 barisan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "32"
            },
            {
              "key": "B",
              "text": "36"
            },
            {
              "key": "C",
              "text": "34"
            },
            {
              "key": "D",
              "text": "30"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus suku ke-$n$ barisan aritmetika $U_n = a + (n - 1)b$ untuk menyusun dua persamaan lalu eliminasi untuk mencari $a$ dan $b$.",
          "bestSolution": "**Diketahui:**\n- Barisan aritmetika dengan $U_4 = 16$ dan $U_8 = 28$.\n- Rumus suku ke-$n$: $U_n = a + (n-1)b$.\n\n**Ditanya:** Nilai $U_{10}$.\n\n**Langkah Penyelesaian:**\n1. Kurangkan kedua suku untuk memperoleh beda $b$. Selisih indeks $8 - 4 = 4$, sehingga:\n$$U_8 - U_4 = 4b \\Rightarrow 28 - 16 = 4b \\Rightarrow 12 = 4b \\Rightarrow b = 3$$\n2. Substitusikan $b = 3$ ke $U_4 = a + 3b$ untuk mencari suku pertama:\n$$16 = a + 3(3) \\Rightarrow 16 = a + 9 \\Rightarrow a = 7$$\n3. Hitung suku ke-10 dengan $a = 7$ dan $b = 3$:\n$$U_{10} = a + 9b = 7 + 9(3) = 7 + 27 = 34$$\n\n**Jawaban:** Suku ke-10 barisan tersebut adalah 34 (Opsi C)."
        },
        {
          "id": "sma12-b1-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Diketahui barisan geometri dengan suku pertama $a = 5$ dan rasio $r = 2$. Jumlah 6 suku pertama ($S_6$) barisan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "315"
            },
            {
              "key": "B",
              "text": "320"
            },
            {
              "key": "C",
              "text": "310"
            },
            {
              "key": "D",
              "text": "630"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus jumlah $n$ suku pertama deret geometri $S_n = \\frac{a(r^n - 1)}{r - 1}$ dengan mengidentifikasi $a$, rasio $r$, dan banyak suku $n$.",
          "bestSolution": "**Diketahui:**\n- Barisan geometri dengan suku pertama $a = 5$, rasio $r = 2$, dan banyak suku $n = 6$.\n\n**Ditanya:** Jumlah 6 suku pertama, $S_6$.\n\n**Langkah Penyelesaian:**\n1. Karena $r = 2 \\neq 1$, gunakan rumus jumlah $n$ suku pertama deret geometri:\n$$S_n = \\frac{a(r^n - 1)}{r - 1}$$\n2. Substitusikan $a = 5$, $r = 2$, dan $n = 6$:\n$$S_6 = \\frac{5(2^6 - 1)}{2 - 1}$$\n3. Hitung pangkat dan operasi di dalam kurung, yaitu $2^6 = 64$, lalu:\n$$S_6 = \\frac{5(64 - 1)}{1} = 5 \\times 63 = 315$$\n\n**Jawaban:** Jumlah 6 suku pertama barisan tersebut adalah 315 (Opsi A)."
        },
        {
          "id": "sma12-b1-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah bola dijatuhkan dari balkon gedung setinggi 8 meter. Setiap kali memantul ke lantai, bola mencapai tinggi $\\frac{3}{5}$ dari tinggi sebelumnya. Panjang lintasan bola seluruhnya sampai berhenti adalah...",
          "options": [
            {
              "key": "A",
              "text": "24 meter"
            },
            {
              "key": "B",
              "text": "40 meter"
            },
            {
              "key": "C",
              "text": "20 meter"
            },
            {
              "key": "D",
              "text": "32 meter"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus deret geometri tak hingga turun-naik untuk lintasan bola memantul: $S = h_0 \\cdot \\frac{q + p}{q - p}$ dengan rasio pantulan $\\frac{p}{q}$.",
          "bestSolution": "**Diketahui:**\n- Tinggi awal bola $h_0 = 8\\text{ m}$.\n- Setiap pantulan mencapai $\\frac{3}{5}$ dari tinggi sebelumnya, sehingga rasio $r = \\frac{3}{5}$.\n\n**Ditanya:** Panjang seluruh lintasan bola sampai berhenti.\n\n**Langkah Penyelesaian:**\n1. Lintasan pertama adalah saat bola jatuh dari ketinggian 8 m, yaitu sejauh $8\\text{ m}$.\n2. Setelah pantulan pertama, bola naik sejauh $8 \\cdot \\frac{3}{5}$ dan turun dengan jarak yang sama. Pantulan berikutnya membentuk deret geometri dengan rasio $r = \\frac{3}{5}$. Karena bola naik dan turun, jumlah lintasan pantulan adalah dua kali deret tersebut:\n$$L_{\\text{pantulan}} = 2 \\cdot \\frac{8 \\cdot \\frac{3}{5}}{1 - \\frac{3}{5}} = 2 \\cdot \\frac{\\frac{24}{5}}{\\frac{2}{5}} = 2 \\cdot 12 = 24\\text{ m}$$\n3. Jumlahkan lintasan awal dengan seluruh lintasan pantulan:\n$$L_{\\text{total}} = 8 + 24 = 32\\text{ m}$$\nCara cepat yang setara adalah $h_0 \\cdot \\frac{q+p}{q-p}$ dengan $r = \\frac{p}{q} = \\frac{3}{5}$, sehingga $8 \\cdot \\frac{5+3}{5-3} = 8 \\cdot 4 = 32\\text{ m}$.\n\n**Jawaban:** Panjang lintasan bola seluruhnya sampai berhenti adalah 32 meter (Opsi D)."
        },
        {
          "id": "sma12-b1-4",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah gedung pertunjukan memiliki 15 baris kursi. Baris terdepan berisi 20 kursi, dan setiap baris di belakangnya selalu memuat 4 kursi lebih banyak dari baris di depannya. Kapasitas total seluruh penonton di gedung tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "720 orang"
            },
            {
              "key": "B",
              "text": "680 orang"
            },
            {
              "key": "C",
              "text": "750 orang"
            },
            {
              "key": "D",
              "text": "640 orang"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus jumlah $n$ suku pertama deret aritmetika: $S_n = \\frac{n}{2}[2a + (n - 1)b]$.",
          "bestSolution": "**Diketahui:**\n- Banyak baris $n = 15$.\n- Baris pertama $a = 20$ kursi.\n- Selisih antarbaris $b = 4$ kursi (barisan aritmetika).\n\n**Ditanya:** Kapasitas total kursi, yaitu $S_{15}$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus jumlah $n$ suku pertama deret aritmetika:\n$$S_n = \\frac{n}{2}\\left(2a + (n-1)b\\right)$$\n2. Substitusikan $n = 15$, $a = 20$, dan $b = 4$:\n$$S_{15} = \\frac{15}{2}\\left(2(20) + (15-1)(4)\\right)$$\n3. Selesaikan operasi di dalam kurung:\n$$S_{15} = \\frac{15}{2}\\left(40 + 14 \\cdot 4\\right) = \\frac{15}{2}(40 + 56) = \\frac{15}{2}(96)$$\n4. Bagi 96 dengan 2 lalu kalikan dengan 15:\n$$S_{15} = 15 \\cdot 48 = 720$$\n\n**Jawaban:** Kapasitas total penonton gedung adalah 720 orang (Opsi A)."
        },
        {
          "id": "sma12-b1-5",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pak Bayu menaruh modal di koperasi simpan pinjam sebesar $\\text{Rp}10.000.000,00$ dengan sistem bunga tunggal $6\\%$ per tahun. Jika setelah beberapa bulan total saldo tabungan menjadi $\\text{Rp}10.400.000,00$, lama waktu Pak Bayu menabung adalah...",
          "options": [
            {
              "key": "A",
              "text": "6 bulan"
            },
            {
              "key": "B",
              "text": "10 bulan"
            },
            {
              "key": "C",
              "text": "12 bulan"
            },
            {
              "key": "D",
              "text": "8 bulan"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus bunga tunggal dalam bulan: $B = M_0 \\cdot i \\cdot \\frac{t}{12}$ untuk menentukan lama menabung $t$.",
          "bestSolution": "**Diketahui:**\n- Modal awal $M_0 = \\text{Rp}10.000.000{,}00$.\n- Suku bunga tunggal $i = 6\\%$ per tahun.\n- Saldo akhir $M_t = \\text{Rp}10.400.000{,}00$.\n- Lama menabung $t$ bulan.\n\n**Ditanya:** Nilai $t$ dalam bulan.\n\n**Langkah Penyelesaian:**\n1. Hitung bunga yang diperoleh selama menabung:\n$$B = M_t - M_0 = 10.400.000 - 10.000.000 = 400.000$$\n2. Gunakan rumus bunga tunggal dalam satuan bulan, yaitu bagian dari satu tahun:\n$$B = M_0 \\cdot i \\cdot \\frac{t}{12}$$\n3. Substitusikan nilai yang diketahui, dengan $i = 6\\% = 0{,}06$:\n$$400.000 = 10.000.000 \\cdot 0{,}06 \\cdot \\frac{t}{12}$$\n$$400.000 = 600.000 \\cdot \\frac{t}{12} = 50.000t$$\n4. Bagi kedua ruas dengan 50.000:\n$$t = \\frac{400.000}{50.000} = 8$$\n\n**Jawaban:** Pak Bayu menabung selama 8 bulan (Opsi D)."
        },
        {
          "id": "sma12-b1-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diketahui barisan aritmetika dengan suku pertama $a = 5$ dan beda $b = 3$. Suku ke-20 barisan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "65"
            },
            {
              "key": "B",
              "text": "59"
            },
            {
              "key": "C",
              "text": "62"
            },
            {
              "key": "D",
              "text": "68"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus suku ke-$n$ barisan aritmetika: $U_n = a + (n - 1)b$.",
          "bestSolution": "**Diketahui:**\n- Barisan aritmetika dengan suku pertama $a = 5$ dan beda $b = 3$.\n- Suku ke-$n$ dirumuskan $U_n = a + (n-1)b$.\n\n**Ditanya:** Nilai suku ke-20, $U_{20}$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan $n = 20$, $a = 5$, dan $b = 3$ ke rumus suku ke-$n$:\n$$U_{20} = a + (20-1)b$$\n$$U_{20} = 5 + 19(3)$$\n2. Hitung hasil perkalian lalu jumlahkan:\n$$U_{20} = 5 + 57 = 62$$\n\n**Jawaban:** Suku ke-20 barisan tersebut adalah 62 (Opsi C)."
        },
        {
          "id": "sma12-b1-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jumlah 10 suku pertama dari deret aritmetika $3 + 7 + 11 + 15 + \\dots$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "200"
            },
            {
              "key": "B",
              "text": "210"
            },
            {
              "key": "C",
              "text": "220"
            },
            {
              "key": "D",
              "text": "190"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan suku pertama $a$ dan beda $b$ dari pola barisan, lalu gunakan rumus $S_n = \\frac{n}{2}[2a + (n - 1)b]$.",
          "bestSolution": "**Diketahui:**\n- Deret aritmetika $3 + 7 + 11 + 15 + \\dots$\n- Suku pertama $a = 3$, beda $b = 7 - 3 = 4$.\n- Banyak suku yang dijumlahkan $n = 10$.\n\n**Ditanya:** Jumlah 10 suku pertama, $S_{10}$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus jumlah $n$ suku pertama deret aritmetika:\n$$S_n = \\frac{n}{2}\\left(2a + (n-1)b\\right)$$\n2. Substitusikan $n = 10$, $a = 3$, dan $b = 4$:\n$$S_{10} = \\frac{10}{2}\\left(2 \\cdot 3 + (10-1) \\cdot 4\\right)$$\n$$S_{10} = 5\\left(6 + 9 \\cdot 4\\right) = 5(6 + 36)$$\n3. Hitung jumlah di dalam kurung lalu kalikan:\n$$S_{10} = 5 \\cdot 42 = 210$$\n\n**Jawaban:** Jumlah 10 suku pertama deret tersebut adalah 210 (Opsi B)."
        },
        {
          "id": "sma12-b1-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diketahui barisan geometri dengan suku pertama $a = 3$ dan rasio $r = 2$. Suku ke-7 barisan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "96"
            },
            {
              "key": "B",
              "text": "384"
            },
            {
              "key": "C",
              "text": "192"
            },
            {
              "key": "D",
              "text": "128"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus suku ke-$n$ barisan geometri: $U_n = a \\cdot r^{n - 1}$.",
          "bestSolution": "**Diketahui:**\n- Barisan geometri dengan suku pertama $a = 3$ dan rasio $r = 2$.\n- Rumus suku ke-$n$: $U_n = a \\cdot r^{n-1}$.\n\n**Ditanya:** Nilai suku ke-7, $U_7$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan $n = 7$, $a = 3$, dan $r = 2$:\n$$U_7 = 3 \\cdot 2^{7-1} = 3 \\cdot 2^6$$\n2. Hitung pangkat terlebih dahulu, yaitu $2^6 = 64$, kemudian kalikan:\n$$U_7 = 3 \\cdot 64 = 192$$\n\n**Jawaban:** Suku ke-7 barisan geometri tersebut adalah 192 (Opsi C)."
        },
        {
          "id": "sma12-b1-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jumlah deret geometri tak hingga $16 + 8 + 4 + 2 + \\dots$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "30"
            },
            {
              "key": "B",
              "text": "32"
            },
            {
              "key": "C",
              "text": "28"
            },
            {
              "key": "D",
              "text": "64"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus jumlah deret geometri tak hingga konvergen: $S_\\infty = \\frac{a}{1 - r}$.",
          "bestSolution": "**Diketahui:**\n- Deret geometri tak hingga $16 + 8 + 4 + 2 + \\dots$\n- Suku pertama $a = 16$.\n- Rasio $r = \\frac{8}{16} = \\frac{1}{2}$.\n\n**Ditanya:** Jumlah deret tak hingga $S_\\infty$.\n\n**Langkah Penyelesaian:**\n1. Periksa syarat konvergensi: karena $|r| = \\frac{1}{2} < 1$, deret geometri tak hingga ini konvergen dan memiliki jumlah.\n2. Gunakan rumus jumlah deret geometri tak hingga:\n$$S_\\infty = \\frac{a}{1 - r}$$\n3. Substitusikan $a = 16$ dan $r = \\frac{1}{2}$:\n$$S_\\infty = \\frac{16}{1 - \\frac{1}{2}} = \\frac{16}{\\frac{1}{2}}$$\n4. Membagi dengan $\\frac{1}{2}$ sama dengan mengalikan dengan 2:\n$$S_\\infty = 16 \\cdot 2 = 32$$\n\n**Jawaban:** Jumlah deret geometri tak hingga tersebut adalah 32 (Opsi B)."
        },
        {
          "id": "sma12-b1-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dari suatu barisan aritmetika diketahui $U_3 = 11$ dan $U_7 = 23$. Suku pertama ($a$) dan beda ($b$) barisan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "a = 5 dan b = 3"
            },
            {
              "key": "B",
              "text": "a = 2 dan b = 3"
            },
            {
              "key": "C",
              "text": "a = 5 dan b = 4"
            },
            {
              "key": "D",
              "text": "a = 3 dan b = 4"
            }
          ],
          "correctAnswer": "A",
          "hint": "Nyatakan kedua suku ke dalam bentuk $U_n = a + (n - 1)b$, lalu selesaikan sistem persamaan linearnya dengan eliminasi dan substitusi.",
          "bestSolution": "**Diketahui:**\n- Barisan aritmetika dengan $U_3 = 11$ dan $U_7 = 23$.\n- Rumus $U_n = a + (n-1)b$.\n\n**Ditanya:** Suku pertama $a$ dan beda $b$.\n\n**Langkah Penyelesaian:**\n1. Nyatakan kedua suku dalam bentuk $a$ dan $b$:\n$$U_3 = a + 2b = 11$$\n$$U_7 = a + 6b = 23$$\n2. Eliminasi $a$ dengan mengurangkan persamaan pertama dari persamaan kedua:\n$$(a + 6b) - (a + 2b) = 23 - 11 \\Rightarrow 4b = 12 \\Rightarrow b = 3$$\n3. Substitusikan $b = 3$ ke $a + 2b = 11$:\n$$a + 2(3) = 11 \\Rightarrow a + 6 = 11 \\Rightarrow a = 5$$\n\n**Jawaban:** Suku pertama $a = 5$ dan beda $b = 3$ (Opsi A)."
        },
        {
          "id": "sma12-b1-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Suatu bakteri membelah diri menjadi 2 setiap 20 menit. Jika mula-mula terdapat 50 bakteri, berapa banyak bakteri setelah 2 jam?",
          "options": [
            {
              "key": "A",
              "text": "1.600 bakteri"
            },
            {
              "key": "B",
              "text": "6.400 bakteri"
            },
            {
              "key": "C",
              "text": "800 bakteri"
            },
            {
              "key": "D",
              "text": "3.200 bakteri"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan banyaknya interval pembelahan dalam rentang waktu tersebut, lalu gunakan rumus pertumbuhan eksponensial $U = a \\cdot r^k$.",
          "bestSolution": "**Diketahui:**\n- Bakteri membelah menjadi 2 setiap 20 menit, sehingga rasio $r = 2$.\n- Jumlah awal $a = 50$ bakteri.\n- Waktu total $2\\text{ jam} = 120\\text{ menit}$.\n\n**Ditanya:** Banyak bakteri setelah 2 jam.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak interval pembelahan selama 120 menit:\n$$k = \\frac{120\\text{ menit}}{20\\text{ menit}} = 6$$\n2. Banyak bakteri mengikuti pertumbuhan geometri $N = a \\cdot r^k$. Substitusikan $a = 50$, $r = 2$, dan $k = 6$:\n$$N = 50 \\cdot 2^6$$\n3. Hitung pangkat lalu kalikan:\n$$N = 50 \\cdot 64 = 3.200\\text{ bakteri}$$\n\n**Jawaban:** Banyak bakteri setelah 2 jam adalah 3.200 bakteri (Opsi D)."
        },
        {
          "id": "sma12-b1-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah bola dijatuhkan dari ketinggian 12 meter dan memantul kembali dengan ketinggian $\\frac{2}{3}$ dari tinggi sebelumnya. Panjang lintasan bola sampai berhenti adalah...",
          "options": [
            {
              "key": "A",
              "text": "60 meter"
            },
            {
              "key": "B",
              "text": "48 meter"
            },
            {
              "key": "C",
              "text": "72 meter"
            },
            {
              "key": "D",
              "text": "36 meter"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus total panjang lintasan bola memantul vertikal: $S = h_0 \\cdot \\frac{q + p}{q - p}$ dengan $p/q$ rasio ketinggian.",
          "bestSolution": "**Diketahui:**\n- Ketinggian awal $h_0 = 12\\text{ m}$.\n- Rasio pantulan $r = \\frac{2}{3}$, artinya setiap pantulan mencapai $\\frac{2}{3}$ tinggi sebelumnya.\n\n**Ditanya:** Panjang lintasan bola sampai berhenti.\n\n**Langkah Penyelesaian:**\n1. Lintasan jatuh pertama sejauh $12\\text{ m}$.\n2. Setelah pantulan pertama, bola naik sejauh $12 \\cdot \\frac{2}{3}$ lalu turun dengan jarak sama. Deret pantulan naik memiliki suku pertama $12 \\cdot \\frac{2}{3} = 8$ dan rasio $\\frac{2}{3}$, sehingga jumlahnya:\n$$S_{\\text{naik}} = \\frac{8}{1 - \\frac{2}{3}} = \\frac{8}{\\frac{1}{3}} = 24\\text{ m}$$\n3. Bola naik dan turun sama jauh, sehingga total lintasan pantulan adalah dua kali $S_{\\text{naik}}$, lalu tambahkan lintasan jatuh pertama:\n$$L_{\\text{total}} = 12 + 2 \\cdot 24 = 12 + 48 = 60\\text{ m}$$\nRumus cepatnya $h_0 \\cdot \\frac{q+p}{q-p}$ dengan $\\frac{p}{q} = \\frac{2}{3}$ menghasilkan $12 \\cdot \\frac{3+2}{3-2} = 12 \\cdot 5 = 60\\text{ m}$.\n\n**Jawaban:** Panjang lintasan bola sampai berhenti adalah 60 meter (Opsi A)."
        },
        {
          "id": "sma12-b1-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Gaji seorang karyawan setiap bulan naik Rp50.000,00 secara tetap. Jika gaji pada bulan pertama adalah Rp2.500.000,00, total seluruh gaji yang diterima karyawan tersebut selama 1 tahun pertama adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp32.500.000,00"
            },
            {
              "key": "B",
              "text": "Rp33.300.000,00"
            },
            {
              "key": "C",
              "text": "Rp34.000.000,00"
            },
            {
              "key": "D",
              "text": "Rp30.000.000,00"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus jumlah $n$ suku pertama deret aritmetika $S_n = \\frac{n}{2}[2a + (n - 1)b]$ selama 12 bulan.",
          "bestSolution": "**Diketahui:**\n- Gaji bulan pertama $a = \\text{Rp}2.500.000{,}00$.\n- Kenaikan tetap setiap bulan $b = \\text{Rp}50.000{,}00$.\n- Lamanya $n = 1\\text{ tahun} = 12\\text{ bulan}$.\n\n**Ditanya:** Total gaji selama 12 bulan, $S_{12}$.\n\n**Langkah Penyelesaian:**\n1. Gaji setiap bulan membentuk barisan aritmetika. Gunakan rumus jumlah $n$ suku pertama:\n$$S_n = \\frac{n}{2}\\left(2a + (n-1)b\\right)$$\n2. Substitusikan $n = 12$, $a = 2.500.000$, dan $b = 50.000$:\n$$S_{12} = \\frac{12}{2}\\left(2(2.500.000) + (12-1)(50.000)\\right)$$\n$$S_{12} = 6\\left(5.000.000 + 11 \\cdot 50.000\\right)$$\n$$S_{12} = 6\\left(5.000.000 + 550.000\\right) = 6(5.550.000)$$\n3. Hitung hasil kalinya:\n$$S_{12} = 33.300.000$$\n\n**Jawaban:** Total gaji yang diterima selama 1 tahun pertama adalah Rp33.300.000,00 (Opsi B)."
        },
        {
          "id": "sma12-b1-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Tiga buah bilangan membentuk barisan geometri. Hasil kali ketiga bilangan tersebut adalah 64. Suku tengah ($U_2$) barisan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "4"
            },
            {
              "key": "B",
              "text": "2"
            },
            {
              "key": "C",
              "text": "8"
            },
            {
              "key": "D",
              "text": "16"
            }
          ],
          "correctAnswer": "A",
          "hint": "Pada barisan geometri tiga suku berurutan, kuadrat suku tengah sama dengan hasil kali suku pertama dan ketiga ($U_2^2 = U_1 \\cdot U_3$).",
          "bestSolution": "**Diketahui:**\n- Tiga bilangan membentuk barisan geometri: $x, y, z$.\n- Hasil kali ketiganya $x \\cdot y \\cdot z = 64$.\n\n**Ditanya:** Suku tengah $U_2 = y$.\n\n**Langkah Penyelesaian:**\n1. Pada barisan geometri tiga suku berurutan, berlaku hubungan suku tengah:\n$$y^2 = x \\cdot z$$\n2. Kalikan kedua ruas dengan $y$ sehingga hasil kali ketiga suku dapat dinyatakan dalam $y$:\n$$x \\cdot y \\cdot z = y \\cdot (xz) = y \\cdot y^2 = y^3$$\n3. Karena hasil kalinya 64, diperoleh:\n$$y^3 = 64 \\Rightarrow y = \\sqrt[3]{64} = 4$$\n\n**Jawaban:** Suku tengah barisan geometri tersebut adalah 4 (Opsi A)."
        },
        {
          "id": "sma12-b1-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Di antara bilangan 4 dan 28 disisipkan 5 buah bilangan sehingga terbentuk barisan aritmetika baru. Beda barisan aritmetika yang baru adalah...",
          "options": [
            {
              "key": "A",
              "text": "3"
            },
            {
              "key": "B",
              "text": "4"
            },
            {
              "key": "C",
              "text": "5"
            },
            {
              "key": "D",
              "text": "6"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus beda barisan aritmetika baru setelah sisipan: $b' = \\frac{y - x}{k + 1}$.",
          "bestSolution": "**Diketahui:**\n- Bilangan awal $4$ dan bilangan akhir $28$.\n- Disisipkan $k = 5$ bilangan di antara keduanya sehingga terbentuk barisan aritmetika baru.\n\n**Ditanya:** Beda barisan aritmetika baru, $b'$.\n\n**Langkah Penyelesaian:**\n1. Setelah disisipkan 5 bilangan, banyak suku barisan baru adalah $1 + 5 + 1 = 7$, dengan suku pertama $U_1 = 4$ dan suku terakhir $U_7 = 28$.\n2. Gunakan rumus $U_n = a + (n-1)b'$ untuk $n = 7$:\n$$U_7 = 4 + (7-1)b'$$\n$$28 = 4 + 6b'$$\n3. Kurangi kedua ruas dengan 4 lalu bagi dengan 6:\n$$24 = 6b' \\Rightarrow b' = \\frac{24}{6} = 4$$\nRumus sisipan $b' = \\frac{y - x}{k + 1} = \\frac{28 - 4}{5 + 1} = \\frac{24}{6} = 4$ memberi hasil yang sama.\n\n**Jawaban:** Beda barisan aritmetika yang baru adalah 4 (Opsi B)."
        },
        {
          "id": "sma12-b1-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jumlah $n$ suku pertama suatu deret aritmetika dirumuskan dengan $S_n = 3n^2 - 2n$. Rumus suku ke-$n$ ($U_n$) adalah...",
          "options": [
            {
              "key": "A",
              "text": "6n - 2"
            },
            {
              "key": "B",
              "text": "6n - 5"
            },
            {
              "key": "C",
              "text": "3n - 5"
            },
            {
              "key": "D",
              "text": "6n + 1"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan hubungan antara suku ke-$n$ dan jumlah parsial: $U_n = S_n - S_{n - 1}$.",
          "bestSolution": "**Diketahui:**\n- Jumlah $n$ suku pertama deret aritmetika $S_n = 3n^2 - 2n$.\n- Hubungan suku ke-$n$ dengan jumlah parsial: $U_n = S_n - S_{n-1}$.\n\n**Ditanya:** Rumus suku ke-$n$, $U_n$.\n\n**Langkah Penyelesaian:**\n1. Tentukan $S_{n-1}$ dengan mengganti $n$ menjadi $n-1$:\n$$S_{n-1} = 3(n-1)^2 - 2(n-1)$$\n2. Jabarkan bentuk tersebut:\n$$S_{n-1} = 3(n^2 - 2n + 1) - 2n + 2 = 3n^2 - 6n + 3 - 2n + 2 = 3n^2 - 8n + 5$$\n3. Kurangkan $S_{n-1}$ dari $S_n$:\n$$U_n = S_n - S_{n-1} = (3n^2 - 2n) - (3n^2 - 8n + 5)$$\n$$U_n = 3n^2 - 2n - 3n^2 + 8n - 5 = 6n - 5$$\n4. Periksa untuk $n = 1$: $S_1 = 3(1)^2 - 2(1) = 1$, sedangkan $6(1) - 5 = 1$, sehingga rumus sesuai.\n\n**Jawaban:** Rumus suku ke-$n$ adalah $U_n = 6n - 5$ (Opsi B)."
        },
        {
          "id": "sma12-b1-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah tali dipotong menjadi 5 bagian dengan panjang masing-masing potongan membentuk barisan geometri. Jika potongan terpendek 4 cm dan terpanjang 324 cm, panjang tali mula-mula adalah...",
          "options": [
            {
              "key": "A",
              "text": "480 cm"
            },
            {
              "key": "B",
              "text": "500 cm"
            },
            {
              "key": "C",
              "text": "440 cm"
            },
            {
              "key": "D",
              "text": "484 cm"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan rasio $r$ terlebih dahulu dari rumus suku ke-$n$ barisan geometri, lalu hitung jumlah seluruh potongan tali dengan $S_n$.",
          "bestSolution": "**Diketahui:**\n- Tali dipotong menjadi 5 bagian yang panjangnya membentuk barisan geometri.\n- Potongan terpendek $U_1 = a = 4\\text{ cm}$.\n- Potongan terpanjang $U_5 = 324\\text{ cm}$.\n\n**Ditanya:** Panjang tali mula-mula, yaitu $S_5$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus suku ke-5 barisan geometri $U_5 = a r^{5-1} = a r^4$:\n$$324 = 4 r^4 \\Rightarrow r^4 = \\frac{324}{4} = 81$$\n2. Akar pangkat empat dari 81 adalah $r = 3$ (rasio positif karena panjang potongan positif):\n$$r = \\sqrt[4]{81} = 3$$\n3. Hitung jumlah 5 suku pertama dengan rumus deret geometri:\n$$S_5 = \\frac{a(r^5 - 1)}{r - 1} = \\frac{4(3^5 - 1)}{3 - 1}$$\n$$S_5 = \\frac{4(243 - 1)}{2} = \\frac{4 \\cdot 242}{2} = 484\\text{ cm}$$\n\n**Jawaban:** Panjang tali mula-mula adalah 484 cm (Opsi D)."
        },
        {
          "id": "sma12-b1-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Suatu deret geometri tak hingga konvergen memiliki jumlah $S_\\infty = 12$ dan suku pertama $a = 8$. Jumlah seluruh suku pada urutan bernomor genap ($U_2 + U_4 + U_6 + \\dots$) adalah...",
          "options": [
            {
              "key": "A",
              "text": "4"
            },
            {
              "key": "B",
              "text": "\\frac{8}{3}"
            },
            {
              "key": "C",
              "text": "2"
            },
            {
              "key": "D",
              "text": "3"
            }
          ],
          "correctAnswer": "D",
          "hint": "Cari rasio $r$ terlebih dahulu dari rumus jumlah deret geometri tak hingga $S_\\infty = \\frac{a}{1 - r}$, lalu hitung deret suku bernomor genap $\\frac{U_2}{1 - r^2}$.",
          "bestSolution": "**Diketahui:**\n- Deret geometri tak hingga konvergen dengan jumlah $S_\\infty = 12$.\n- Suku pertama $a = 8$.\n\n**Ditanya:** Jumlah suku-suku bernomor genap $U_2 + U_4 + U_6 + \\dots$\n\n**Langkah Penyelesaian:**\n1. Cari rasio $r$ dari rumus jumlah deret geometri tak hingga:\n$$S_\\infty = \\frac{a}{1 - r} \\Rightarrow 12 = \\frac{8}{1 - r}$$\n$$1 - r = \\frac{8}{12} = \\frac{2}{3} \\Rightarrow r = 1 - \\frac{2}{3} = \\frac{1}{3}$$\n2. Suku-suku bernomor genap membentuk deret geometri baru dengan suku pertama $U_2 = a r = 8 \\cdot \\frac{1}{3} = \\frac{8}{3}$ dan rasio $r^2 = \\left(\\frac{1}{3}\\right)^2 = \\frac{1}{9}$.\n3. Hitung jumlah deret geometri tak hingga baru tersebut:\n$$S_{\\text{genap}} = \\frac{U_2}{1 - r^2} = \\frac{\\frac{8}{3}}{1 - \\frac{1}{9}} = \\frac{\\frac{8}{3}}{\\frac{8}{9}} = \\frac{8}{3} \\cdot \\frac{9}{8} = 3$$\n\n**Jawaban:** Jumlah seluruh suku bernomor genap adalah 3 (Opsi D)."
        },
        {
          "id": "sma12-b1-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Diketahui barisan geometri dengan $U_1 + U_2 + U_3 = 26$ dan $U_1 \\times U_2 \\times U_3 = 216$. Nilai rasio $r$ yang lebih besar dari 1 adalah...",
          "options": [
            {
              "key": "A",
              "text": "2"
            },
            {
              "key": "B",
              "text": "4"
            },
            {
              "key": "C",
              "text": "3"
            },
            {
              "key": "D",
              "text": "\\frac{3}{2}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Misalkan tiga suku geometri sebagai $\\frac{a}{r}, a, ar$ agar hasil kalinya langsung menghasilkan suku tengah $a$, lalu selesaikan rasio $r$ dari jumlahnya.",
          "bestSolution": "**Diketahui:**\n- Barisan geometri dengan $U_1 + U_2 + U_3 = 26$.\n- Hasil kali $U_1 \\cdot U_2 \\cdot U_3 = 216$.\n- Dicari rasio $r > 1$.\n\n**Ditanya:** Nilai rasio $r$ yang lebih besar dari 1.\n\n**Langkah Penyelesaian:**\n1. Misalkan tiga suku berurutan tersebut $\\frac{a}{r}, a, ar$. Hasil kalinya:\n$$\\frac{a}{r} \\cdot a \\cdot ar = a^3 = 216 \\Rightarrow a = \\sqrt[3]{216} = 6$$\nJadi suku tengah $U_2 = 6$.\n2. Gunakan jumlah ketiga suku:\n$$\\frac{6}{r} + 6 + 6r = 26 \\Rightarrow \\frac{6}{r} + 6r = 20$$\n3. Bagi kedua ruas dengan 2, lalu kalikan dengan $r$:\n$$\\frac{3}{r} + 3r = 10 \\Rightarrow 3 + 3r^2 = 10r \\Rightarrow 3r^2 - 10r + 3 = 0$$\n4. Faktorkan persamaan kuadrat:\n$$(3r - 1)(r - 3) = 0 \\Rightarrow r = \\frac{1}{3} \\text{ atau } r = 3$$\nKarena diminta $r > 1$, pilih $r = 3$.\n\n**Jawaban:** Nilai rasio yang lebih besar dari 1 adalah $r = 3$ (Opsi C)."
        },
        {
          "id": "sma12-b1-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Nilai dari $\\sum_{k=1}^{20} (4k - 3)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "800"
            },
            {
              "key": "B",
              "text": "760"
            },
            {
              "key": "C",
              "text": "780"
            },
            {
              "key": "D",
              "text": "820"
            }
          ],
          "correctAnswer": "C",
          "hint": "Identifikasi suku awal dan beda dari ekspresi linear di dalam notasi sigma, lalu terapkan rumus jumlah deret aritmetika $S_n = \\frac{n}{2}(U_1 + U_n)$.",
          "bestSolution": "**Diketahui:**\n- Notasi sigma $\\sum_{k=1}^{20} (4k - 3)$.\n- Suku ke-$k$ dari barisan di dalam sigma adalah $U_k = 4k - 3$, yang membentuk barisan aritmetika dengan beda $b = 4$.\n\n**Ditanya:** Nilai $\\sum_{k=1}^{20} (4k - 3)$, yaitu jumlah 20 suku pertama.\n\n**Langkah Penyelesaian:**\n1. Tentukan suku pertama ($k = 1$) dan suku terakhir ($k = 20$):\n$$U_1 = 4(1) - 3 = 1$$\n$$U_{20} = 4(20) - 3 = 80 - 3 = 77$$\n2. Gunakan rumus jumlah $n$ suku pertama barisan aritmetika $S_n = \\frac{n}{2}(U_1 + U_n)$ dengan $n = 20$:\n$$S_{20} = \\frac{20}{2}(1 + 77)$$\n$$S_{20} = 10 \\cdot 78 = 780$$\n\n**Jawaban:** Nilai $\\sum_{k=1}^{20} (4k - 3)$ adalah 780 (Opsi C)."
        }
      ]
    },
    {
      "id": "sma12-bab2-investasi-pinjaman",
      "title": "Bab 2: Investasi dan Pinjaman",
      "track": "WAJIB",
      "trackLabel": "Matematika Utama (Wajib)",
      "summary": {
        "overview": "Dalam dinamika perekonomian kontemporer, uang memiliki nilai waktu (time value of money). Uang sebesar satu juta rupiah hari ini memiliki nilai ekonomi yang berbeda dibandingkan satu juta rupiah sepuluh tahun mendatang. Prinsip ini mendasari seluruh operasional lembaga perbankan, pasar modal, lembaga pembiayaan syariah maupun konvensional, hingga program perencanaan dana pensiun hari tua.\n\nTidak seperti bunga tunggal yang pertumbuhannya linear, sebagian besar produk keuangan dunia nyata menerapkan sistem Bunga Majemuk (compound interest), di mana bunga yang diperoleh pada setiap periode dikapitalisasi menjadi modal pokok baru untuk menghasilkan bunga pada periode berikutnya. Fenomena 'bunga berbunga' ini menciptakan kurva pertumbuhan eksponensial yang sangat kuat. Di sisi lain, ketika seseorang mengambil kredit kepemilikan rumah (KPR) atau modal usaha UMKM, skema pembayaran yang paling lazim digunakan adalah Anuitas, yaitu rangkaian pembayaran berkala dengan jumlah nominal tetap yang mengurai porsi angsuran pokok dan bunga secara sistematis.\n\nBab ini membekali siswa SMA dengan literasi finansial kuantitatif yang kokoh. Siswa mempelajari: (1) Perhitungan nilai masa depan modal investasi bunga majemuk; (2) Pengaruh frekuensi penggabungan bunga (tahunan, semesteran, bulanan); (3) Formula anuitas dan konstruksi tabel pelunasan pinjaman; serta (4) Penyusutan (depresiasi) nilai ekonomis aset produktif seiring berjalannya waktu. Keterampilan ini memberdayakan murid menjadi pengambil keputusan finansial yang rasional dan terukur.",
        "coreConcepts": [
          "Bunga Majemuk (Compound Interest): Bunga yang diperhitungkan berdasarkan saldo akhir modal periode sebelumnya (bunga berbunga). Formula modal akhir: $M_n = M_0(1 + i)^n$, di mana $M_0$ adalah modal awal, $i$ tingkat suku bunga per periode pemajemukan, dan $n$ jumlah periode pemajemukan.",
          "Pemajemukan Sub-Tahunan (Nominal vs Efektif): Jika bunga nominal tahunan $j$ dimajemukkan sebanyak $m$ kali dalam setahun (misal bulanan, $m=12$), maka suku bunga per periode adalah $\\frac{j}{m}$ dan jumlah total periode adalah $m \\times t$: $M_t = M_0\\left(1 + \\frac{j}{m}\\right)^{m \\cdot t}$.",
          "Konsep Anuitas (Annuity): Rangkaian pembayaran atau penerimaan angsuran dengan jumlah nominal uang yang tetap ($A$) pada setiap interval waktu beraturan. Setiap nilai anuitas terdiri dari dua komponen: angsuran pelunasan pokok ($a_n$) dan pembayaran bunga ($b_n$), sehingga berlaku hubungan: $A = a_n + b_n$.",
          "Sifat Komponen Anuitas: Seiring bertambahnya periode pembayaran, sisa hutang semakin berkurang, sehingga porsi pembayaran bunga ($b_n$) semakin mengecil sedangkan porsi angsuran pokok ($a_n$) semakin membesar. Hubungan antarangsuran pokok: $a_n = a_1(1 + i)^{n-1}$.",
          "Rumus Besaran Anuitas Pelunasan Pinjaman: Untuk melunasi pinjaman awal sebesar $M$ dalam $n$ periode dengan suku bunga $i$ per periode: $A = \\frac{M \\cdot i}{1 - (1 + i)^{-n}} = \\frac{M \\cdot i \\cdot (1 + i)^n}{(1 + i)^n - 1}$.",
          "Penyusutan Nilai Aset (Depresiasi): Penurunan nilai jual ekonomis barang produktif (seperti kendaraan atau mesin pabrik) seiring pemakaian. Menggunakan model peluruhan eksponensial: $V_n = V_0(1 - r)^n$, dengan $r$ adalah laju depresiasi per tahun."
        ],
        "workedExamples": [
          {
            "title": "Kalkulasi Investasi Deposito Bunga Majemuk",
            "problem": "Ibu Ratna menginvestasikan modal sebesar Rp20.000.000,00 di sebuah bank syariah dengan akad bagi hasil setara bunga majemuk 8% per tahun yang dikapitalisasi setiap tahun. Berapakah total nilai investasi Ibu Ratna setelah 3 tahun?",
            "solution": "Langkah 1: Identifikasi parameter investasi:\n- Modal awal: $M_0 = 20.000.000$\n- Suku bunga per periode: $i = 8\\% = 0{,}08$\n- Jumlah periode pemajemukan: $n = 3\\text{ tahun}$\n\nLangkah 2: Terapkan rumus nilai masa depan bunga majemuk:\n$$M_n = M_0(1 + i)^n = 20.000.000 \\times (1 + 0{,}08)^3$$\n\nLangkah 3: Hitung nilai pemangkatan $(1{,}08)^3$:\n$$(1{,}08)^3 = 1{,}08 \\times 1{,}08 \\times 1{,}08 = 1{,}259712$$\n\nLangkah 4: Kalikan dengan modal awal:\n$$M_3 = 20.000.000 \\times 1{,}259712 = 25.194.240$$\nJadi, nilai investasi Ibu Ratna setelah 3 tahun adalah **Rp25.194.240,00**."
          },
          {
            "title": "Menghitung Porsi Angsuran Pokok dan Bunga pada Anuitas",
            "problem": "Pak Hendra meminjam modal usaha di bank sebesar Rp12.000.000,00 yang dilunasi dengan skema anuitas bulanan sebesar Rp1.200.000,00 pada suku bunga 2% per bulan. Berapakah porsi bunga dan porsi angsuran pokok pada pembayaran bulan pertama?",
            "solution": "Langkah 1: Hitung beban bunga pada bulan pertama ($b_1$):\nBeban bunga dihitung dari saldo awal pinjaman:\n$$b_1 = M \\times i = 12.000.000 \\times 0{,}02 = 240.000$$\nJadi, beban bunga bulan pertama adalah Rp240.000,00.\n\nLangkah 2: Hitung porsi angsuran pokok pertama ($a_1$):\nKarena total anuitas $A = a_1 + b_1$, maka:\n$$a_1 = A - b_1 = 1.200.000 - 240.000 = 960.000$$\nJadi, porsi angsuran pokok pelunasan hutang bulan pertama adalah **Rp960.000,00** dan porsi bunganya adalah **Rp240.000,00**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Modal Akhir Bunga Majemuk",
            "formula": "M_n = M_0(1 + i)^n"
          },
          {
            "label": "Bunga Majemuk Periode m Kali Setahun",
            "formula": "M_t = M_0\\left(1 + \\frac{j}{m}\\right)^{m \\cdot t}"
          },
          {
            "label": "Komposisi Anuitas",
            "formula": "A = a_n + b_n \\quad (A \\text{ konstan})"
          },
          {
            "label": "Besaran Anuitas Pelunasan",
            "formula": "A = \\frac{M \\cdot i}{1 - (1 + i)^{-n}}"
          },
          {
            "label": "Hubungan Angsuran Pokok",
            "formula": "a_n = a_1(1 + i)^{n-1}"
          },
          {
            "label": "Depresiasi Eksponensial",
            "formula": "V_n = V_0(1 - r)^n"
          }
        ],
        "misconceptions": [
          "Menghitung total bunga majemuk dengan mengalikan langsung $M_0 \\times i \\times n$. Ini adalah rumus bunga tunggal. Pada bunga majemuk, pokok investasi bertambah setiap periode sehingga polanya berbentuk eksponensial.",
          "Menganggap bahwa dalam skema anuitas, porsi pemotongan hutang pokok nilainya selalu tetap setiap bulan. Kenyataannya, angsuran pokok ($a_n$) semakin membesar setiap bulan karena beban bunga sisa hutang ($b_n$) semakin mengecil."
        ],
        "tutorTip": "Ingat prinsip neraca anuitas: 'Bunga selalu dihitung dari SISA HUTANG sebelumnya, bukan dari nilai pinjaman awal'. Karena itu, porsi bunga selalu menyusut dari bulan ke bulan."
      },
      "questions": [
        {
          "id": "sma12-b2-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Seseorang menginvestasikan uang sebesar $\\text{Rp}5.000.000,00$ dengan suku bunga majemuk $10\\%$ per tahun. Besar saldo investasi tersebut pada akhir tahun ke-2 adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\text{Rp}6.050.000,00$"
            },
            {
              "key": "B",
              "text": "$\\text{Rp}6.000.000,00$"
            },
            {
              "key": "C",
              "text": "$\\text{Rp}5.500.000,00$"
            },
            {
              "key": "D",
              "text": "$\\text{Rp}6.100.000,00$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan formula bunga majemuk $M_n = M_0(1 + i)^n$.",
          "bestSolution": "**Diketahui:**\n- Modal awal $M_0 = 5.000.000$.\n- Suku bunga majemuk $i = 10\\% = 0{,}10$ per tahun.\n- Lama investasi $n = 2$ tahun.\n\n**Ditanya:** Saldo investasi pada akhir tahun ke-2, $M_2$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus bunga majemuk:\n$$M_n = M_0(1 + i)^n$$\n2. Substitusikan $M_0 = 5.000.000$, $i = 0{,}10$, dan $n = 2$:\n$$M_2 = 5.000.000(1 + 0{,}10)^2 = 5.000.000(1{,}10)^2$$\n3. Hitung faktor pertumbuhannya terlebih dahulu:\n$$(1{,}10)^2 = 1{,}21$$\n4. Kalikan dengan modal awal:\n$$M_2 = 5.000.000 \\times 1{,}21 = 6.050.000$$\n\n**Jawaban:** Saldo investasi pada akhir tahun ke-2 adalah Rp6.050.000,00 (Opsi A)."
        },
        {
          "id": "sma12-b2-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Suatu pinjaman dilunasi dengan anuitas bulanan sebesar $\\text{Rp}850.000,00$. Jika pada cicilan bulan ke-3 besar angsuran pokok pelunasannya adalah $\\text{Rp}600.000,00$, maka besar beban bunga pada bulan ke-3 tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\text{Rp}250.000,00$"
            },
            {
              "key": "B",
              "text": "$\\text{Rp}300.000,00$"
            },
            {
              "key": "C",
              "text": "$\\text{Rp}200.000,00$"
            },
            {
              "key": "D",
              "text": "$\\text{Rp}150.000,00$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan hubungan anuitas $A = a_n + b_n$.",
          "bestSolution": "**Diketahui:**\n- Anuitas bulanan $A = 850.000$.\n- Angsuran pokok bulan ke-3 $a_3 = 600.000$.\n\n**Ditanya:** Beban bunga bulan ke-3, $b_3$.\n\n**Langkah Penyelesaian:**\n1. Dalam sistem anuitas, setiap pembayaran anuitas merupakan jumlah dari angsuran pokok dan bunga:\n$$A = a_n + b_n$$\n2. Untuk bulan ke-3, substitusikan nilai yang diketahui:\n$$850.000 = 600.000 + b_3$$\n3. Kurangi anuitas dengan angsuran pokok untuk memperoleh beban bunga:\n$$b_3 = 850.000 - 600.000 = 250.000$$\n\n**Jawaban:** Beban bunga pada bulan ke-3 adalah Rp250.000,00 (Opsi A)."
        },
        {
          "id": "sma12-b2-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pinjaman sebesar $\\text{Rp}10.000.000,00$ dicicil dengan anuitas tahunan dengan suku bunga $5\\%$ per tahun. Jika besar angsuran pokok pada tahun pertama adalah $a_1 = \\text{Rp}1.500.000,00$, maka besar angsuran pokok pada tahun ke-2 ($a_2$) adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\text{Rp}1.600.000,00$"
            },
            {
              "key": "B",
              "text": "$\\text{Rp}1.575.000,00$"
            },
            {
              "key": "C",
              "text": "$\\text{Rp}1.550.000,00$"
            },
            {
              "key": "D",
              "text": "$\\text{Rp}1.650.000,00$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan sifat angsuran pokok pada anuitas $a_n = a_1(1 + i)^{n-1}$.",
          "bestSolution": "**Diketahui:**\n- Pinjaman $M = 10.000.000$.\n- Suku bunga $i = 5\\% = 0{,}05$ per tahun.\n- Angsuran pokok tahun pertama $a_1 = 1.500.000$.\n\n**Ditanya:** Angsuran pokok tahun ke-2, $a_2$.\n\n**Langkah Penyelesaian:**\n1. Pada anuitas, angsuran pokok antartahun membentuk barisan geometri dengan rasio $(1 + i)$, sehingga:\n$$a_n = a_1(1 + i)^{n-1}$$\n2. Untuk $n = 2$, substitusikan $a_1 = 1.500.000$ dan $i = 0{,}05$:\n$$a_2 = 1.500.000(1 + 0{,}05)^{2-1} = 1.500.000(1{,}05)$$\n3. Hitung hasil kalinya:\n$$a_2 = 1.500.000 \\times 1{,}05 = 1.575.000$$\n\n**Jawaban:** Angsuran pokok tahun ke-2 adalah Rp1.575.000,00 (Opsi B)."
        },
        {
          "id": "sma12-b2-4",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah sepeda motor operasional dibeli dengan harga baru $\\text{Rp}25.000.000,00$. Nilai jual sepeda motor tersebut mengalami depresiasi (penyusutan) sebesar $10\\%$ setiap tahun. Nilai taksiran sepeda motor tersebut setelah 2 tahun pemakaian adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\text{Rp}20.000.000,00$"
            },
            {
              "key": "B",
              "text": "$\\text{Rp}20.250.000,00$"
            },
            {
              "key": "C",
              "text": "$\\text{Rp}22.500.000,00$"
            },
            {
              "key": "D",
              "text": "$\\text{Rp}19.500.000,00$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan formula depresiasi $V_n = V_0(1 - p)^n$.",
          "bestSolution": "**Diketahui:**\n- Harga baru sepeda motor $V_0 = 25.000.000$.\n- Tingkat depresiasi $p = 10\\% = 0{,}10$ per tahun.\n- Lama pemakaian $n = 2$ tahun.\n\n**Ditanya:** Nilai taksiran setelah 2 tahun, $V_2$.\n\n**Langkah Penyelesaian:**\n1. Depresiasi bertingkat mengikuti rumus nilai sisa:\n$$V_n = V_0(1 - p)^n$$\n2. Substitusikan $V_0 = 25.000.000$, $p = 0{,}10$, dan $n = 2$:\n$$V_2 = 25.000.000(1 - 0{,}10)^2 = 25.000.000(0{,}90)^2$$\n3. Hitung faktor penyusutannya:\n$$(0{,}90)^2 = 0{,}81$$\n4. Kalikan dengan harga awal:\n$$V_2 = 25.000.000 \\times 0{,}81 = 20.250.000$$\n\n**Jawaban:** Nilai taksiran sepeda motor setelah 2 tahun adalah Rp20.250.000,00 (Opsi B)."
        },
        {
          "id": "sma12-b2-5",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Seorang wirausahawan meminjam kredit permodalan usaha sebesar $\\text{Rp}15.000.000,00$ dengan suku bunga $1{,}5\\%$ per bulan. Jika pinjaman dilunasi dengan anuitas bulanan sebesar $\\text{Rp}1.375.000,00$, maka sisa pokok pinjaman setelah pembayaran angsuran bulan pertama adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\text{Rp}13.625.000,00$"
            },
            {
              "key": "B",
              "text": "$\\text{Rp}14.000.000,00$"
            },
            {
              "key": "C",
              "text": "$\\text{Rp}13.850.000,00$"
            },
            {
              "key": "D",
              "text": "$\\text{Rp}13.775.000,00$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Hitung bunga bulan pertama $b_1 = M \\times i$, lalu angsuran pokok $a_1 = A - b_1$.",
          "bestSolution": "**Diketahui:**\n- Pinjaman awal $M = 15.000.000$.\n- Suku bunga per bulan $i = 1{,}5\\% = 0{,}015$.\n- Anuitas bulanan $A = 1.375.000$.\n\n**Ditanya:** Sisa pokok pinjaman setelah pembayaran angsuran bulan pertama, $S_1$.\n\n**Langkah Penyelesaian:**\n1. Hitung bunga bulan pertama dari pinjaman awal:\n$$b_1 = M \\cdot i = 15.000.000 \\times 0{,}015 = 225.000$$\n2. Angsuran pokok bulan pertama adalah anuitas dikurangi bunga:\n$$a_1 = A - b_1 = 1.375.000 - 225.000 = 1.150.000$$\n3. Sisa pokok setelah bulan pertama adalah pinjaman awal dikurangi angsuran pokok:\n$$S_1 = M - a_1 = 15.000.000 - 1.150.000 = 13.850.000$$\n\n**Jawaban:** Sisa pokok pinjaman setelah pembayaran bulan pertama adalah Rp13.850.000,00 (Opsi C)."
        },
        {
          "id": "sma12-b2-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Modal sebesar Rp10.000.000,00 dibungakan dengan bunga tunggal 8% per tahun. Besar bunga yang diperoleh setelah 3 tahun adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp2.597.120,00"
            },
            {
              "key": "B",
              "text": "Rp2.000.000,00"
            },
            {
              "key": "C",
              "text": "Rp1.800.000,00"
            },
            {
              "key": "D",
              "text": "Rp2.400.000,00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus bunga tunggal $B = M \\times i \\times t$.",
          "bestSolution": "**Diketahui:**\n- Modal $M = 10.000.000$.\n- Suku bunga tunggal $i = 8\\% = 0{,}08$ per tahun.\n- Jangka waktu $t = 3$ tahun.\n\n**Ditanya:** Besar bunga yang diperoleh setelah 3 tahun, $B$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus bunga tunggal:\n$$B = M \\cdot i \\cdot t$$\n2. Substitusikan nilai yang diketahui:\n$$B = 10.000.000 \\times 0{,}08 \\times 3$$\n3. Hitung bertahap: $10.000.000 \\times 0{,}08 = 800.000$, lalu kalikan 3:\n$$B = 800.000 \\times 3 = 2.400.000$$\n\n**Jawaban:** Besar bunga setelah 3 tahun adalah Rp2.400.000,00 (Opsi D)."
        },
        {
          "id": "sma12-b2-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Modal sebesar Rp5.000.000,00 diinvestasikan dengan suku bunga majemuk 10% per tahun. Nilai akhir modal setelah 2 tahun adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp6.050.000,00"
            },
            {
              "key": "B",
              "text": "Rp6.000.000,00"
            },
            {
              "key": "C",
              "text": "Rp6.100.000,00"
            },
            {
              "key": "D",
              "text": "Rp5.950.000,00"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus nilai akhir bunga majemuk $M_n = M_0(1 + i)^n$.",
          "bestSolution": "**Diketahui:**\n- Modal awal $M_0 = 5.000.000$.\n- Suku bunga majemuk $i = 10\\% = 0{,}10$ per tahun.\n- Lama investasi $n = 2$ tahun.\n\n**Ditanya:** Nilai akhir modal setelah 2 tahun, $M_2$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus nilai akhir bunga majemuk:\n$$M_n = M_0(1 + i)^n$$\n2. Substitusikan $M_0 = 5.000.000$, $i = 0{,}10$, dan $n = 2$:\n$$M_2 = 5.000.000(1 + 0{,}10)^2 = 5.000.000(1{,}10)^2$$\n3. Hitung $(1{,}10)^2 = 1{,}21$, lalu kalikan:\n$$M_2 = 5.000.000 \\times 1{,}21 = 6.050.000$$\n\n**Jawaban:** Nilai akhir modal setelah 2 tahun adalah Rp6.050.000,00 (Opsi A)."
        },
        {
          "id": "sma12-b2-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pada sistem anuitas, setiap pembayaran anuitas ($A$) terdiri dari komponen...",
          "options": [
            {
              "key": "A",
              "text": "Bunga murni dan denda"
            },
            {
              "key": "B",
              "text": "Biaya administrasi dan premi"
            },
            {
              "key": "C",
              "text": "Modal awal dan dividen"
            },
            {
              "key": "D",
              "text": "Angsuran pokok dan bunga"
            }
          ],
          "correctAnswer": "D",
          "hint": "Ingat kembali definisi komponen penyusun anuitas.",
          "bestSolution": "**Konsep:** Anuitas adalah pembayaran sejumlah uang yang sama besar secara berkala dalam jangka waktu tertentu untuk melunasi pinjaman beserta bunganya.\n\n**Analisis:** Setiap pembayaran anuitas $A$ digunakan untuk membayar dua komponen, yaitu angsuran pokok pinjaman dan bunga periode tersebut. Hubungannya dapat ditulis $A = a_n + b_n$, dengan $a_n$ adalah angsuran pokok dan $b_n$ adalah bunga pada periode ke-$n$. Bagian bunga dihitung dari sisa pokok pinjaman dikalikan suku bunga, sedangkan sisanya mengurangi pokok pinjaman. Dengan demikian, komponen anuitas bukan bunga murni dan denda, bukan biaya administrasi dan premi, serta bukan modal awal dan dividen.\n\n**Jawaban:** Komponen anuitas terdiri dari angsuran pokok dan bunga (Opsi D)."
        },
        {
          "id": "sma12-b2-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Suatu pinjaman diangsur dengan anuitas sebesar Rp850.000,00 per bulan. Jika bunga pada bulan pertama adalah Rp250.000,00, maka besar angsuran pokok pada bulan pertama adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp600.000,00"
            },
            {
              "key": "B",
              "text": "Rp1.100.000,00"
            },
            {
              "key": "C",
              "text": "Rp550.000,00"
            },
            {
              "key": "D",
              "text": "Rp650.000,00"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan hubungan $A = a_1 + b_1$.",
          "bestSolution": "**Diketahui:**\n- Anuitas bulanan $A = 850.000$.\n- Bunga bulan pertama $b_1 = 250.000$.\n\n**Ditanya:** Angsuran pokok bulan pertama, $a_1$.\n\n**Langkah Penyelesaian:**\n1. Gunakan hubungan anuitas, yaitu anuitas sama dengan angsuran pokok ditambah bunga:\n$$A = a_1 + b_1$$\n2. Substitusikan nilai yang diketahui:\n$$850.000 = a_1 + 250.000$$\n3. Kurangi anuitas dengan bunga untuk memperoleh angsuran pokok:\n$$a_1 = 850.000 - 250.000 = 600.000$$\n\n**Jawaban:** Angsuran pokok pada bulan pertama adalah Rp600.000,00 (Opsi A)."
        },
        {
          "id": "sma12-b2-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Modal sebesar Rp20.000.000,00 didepositokan dengan bunga majemuk 6% per tahun yang dibayarkan setiap semester (setengah tahun). Suku bunga per semester yang digunakan adalah...",
          "options": [
            {
              "key": "A",
              "text": "3%"
            },
            {
              "key": "B",
              "text": "6%"
            },
            {
              "key": "C",
              "text": "1,5%"
            },
            {
              "key": "D",
              "text": "12%"
            }
          ],
          "correctAnswer": "A",
          "hint": "Bagi suku bunga tahunan dengan frekuensi pembayaran dalam setahun (semester).",
          "bestSolution": "**Diketahui:**\n- Modal $M = 20.000.000$.\n- Suku bunga majemuk $6\\%$ per tahun.\n- Bunga dibayarkan setiap semester, sehingga dalam satu tahun terdapat 2 periode pembayaran.\n\n**Ditanya:** Suku bunga per semester.\n\n**Langkah Penyelesaian:**\n1. Karena bunga tahunan dibagi ke dalam 2 semester yang sama, suku bunga per semester adalah suku bunga tahunan dibagi 2:\n$$i_{\\text{semester}} = \\frac{i_{\\text{tahunan}}}{2}$$\n2. Substitusikan $i_{\\text{tahunan}} = 6\\%$:\n$$i_{\\text{semester}} = \\frac{6\\%}{2} = 3\\%$$\n\n**Jawaban:** Suku bunga per semester yang digunakan adalah 3% (Opsi A)."
        },
        {
          "id": "sma12-b2-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pak Dani meminjam uang sebesar Rp12.000.000,00 di koperasi dengan suku bunga majemuk 1% per bulan. Jika pinjaman dilunasi dengan anuitas bulanan Rp1.100.000,00, berapakah besar bunga pada bulan pertama?",
          "options": [
            {
              "key": "A",
              "text": "Rp100.000,00"
            },
            {
              "key": "B",
              "text": "Rp150.000,00"
            },
            {
              "key": "C",
              "text": "Rp110.000,00"
            },
            {
              "key": "D",
              "text": "Rp120.000,00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung bunga bulan pertama dari pinjaman awal dikali suku bunga per bulan.",
          "bestSolution": "**Diketahui:**\n- Pinjaman awal $M = 12.000.000$.\n- Suku bunga majemuk $i = 1\\% = 0{,}01$ per bulan.\n- Anuitas bulanan $A = 1.100.000$.\n\n**Ditanya:** Besar bunga pada bulan pertama, $b_1$.\n\n**Langkah Penyelesaian:**\n1. Bunga bulan pertama dihitung dari sisa pokok awal pinjaman dikalikan suku bunga per bulan:\n$$b_1 = M \\cdot i$$\n2. Substitusikan $M = 12.000.000$ dan $i = 0{,}01$:\n$$b_1 = 12.000.000 \\times 0{,}01 = 120.000$$\nNilai anuitas $A = 1.100.000$ tidak diperlukan untuk menghitung bunga bulan pertama karena bunga dihitung langsung dari pokok awal.\n\n**Jawaban:** Besar bunga pada bulan pertama adalah Rp120.000,00 (Opsi D)."
        },
        {
          "id": "sma12-b2-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pak Dani meminjam uang sebesar Rp12.000.000,00 di koperasi dengan suku bunga 1% per bulan. Pinjaman dilunasi dengan anuitas bulanan Rp1.100.000,00 dan bunga pada bulan pertama adalah Rp120.000,00. Besar angsuran pokok pada bulan pertama adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp1.000.000,00"
            },
            {
              "key": "B",
              "text": "Rp920.000,00"
            },
            {
              "key": "C",
              "text": "Rp950.000,00"
            },
            {
              "key": "D",
              "text": "Rp980.000,00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kurangkan nilai anuitas dengan besar bunga bulan pertama.",
          "bestSolution": "**Diketahui:**\n- Anuitas bulanan $A = 1.100.000$.\n- Bunga bulan pertama $b_1 = 120.000$.\n\n**Ditanya:** Angsuran pokok bulan pertama, $a_1$.\n\n**Langkah Penyelesaian:**\n1. Dalam sistem anuitas berlaku hubungan:\n$$A = a_1 + b_1$$\n2. Substitusikan $A = 1.100.000$ dan $b_1 = 120.000$:\n$$1.100.000 = a_1 + 120.000$$\n3. Kurangi anuitas dengan bunga:\n$$a_1 = 1.100.000 - 120.000 = 980.000$$\n\n**Jawaban:** Angsuran pokok pada bulan pertama adalah Rp980.000,00 (Opsi D)."
        },
        {
          "id": "sma12-b2-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sisa pinjaman Pak Dani setelah pembayaran angsuran bulan pertama adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp10.900.000,00"
            },
            {
              "key": "B",
              "text": "Rp11.000.000,00"
            },
            {
              "key": "C",
              "text": "Rp11.020.000,00"
            },
            {
              "key": "D",
              "text": "Rp11.120.000,00"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kurangkan pinjaman awal dengan angsuran pokok bulan pertama.",
          "bestSolution": "**Diketahui:**\n- Pinjaman awal $M = 12.000.000$.\n- Angsuran pokok bulan pertama $a_1 = 980.000$.\n\n**Ditanya:** Sisa pinjaman setelah pembayaran angsuran bulan pertama, $S_1$.\n\n**Langkah Penyelesaian:**\n1. Sisa pokok pinjaman setelah pembayaran pertama sama dengan pokok awal dikurangi angsuran pokok yang telah dibayarkan:\n$$S_1 = M - a_1$$\n2. Substitusikan $M = 12.000.000$ dan $a_1 = 980.000$:\n$$S_1 = 12.000.000 - 980.000$$\n3. Lakukan pengurangan:\n$$S_1 = 11.020.000$$\n\n**Jawaban:** Sisa pinjaman Pak Dani setelah angsuran bulan pertama adalah Rp11.020.000,00 (Opsi C)."
        },
        {
          "id": "sma12-b2-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai tunai dari modal Rp13.310.000,00 yang akan diterima 3 tahun mendatang dengan suku bunga majemuk 10% per tahun adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp9.500.000,00"
            },
            {
              "key": "B",
              "text": "Rp10.000.000,00"
            },
            {
              "key": "C",
              "text": "Rp11.000.000,00"
            },
            {
              "key": "D",
              "text": "Rp10.500.000,00"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus nilai tunai bunga majemuk: $M_0 = \\frac{M_n}{(1 + i)^n}$.",
          "bestSolution": "**Diketahui:**\n- Nilai akhir yang akan diterima $M_n = 13.310.000$.\n- Suku bunga majemuk $i = 10\\% = 0{,}10$ per tahun.\n- Waktu $n = 3$ tahun.\n\n**Ditanya:** Nilai tunai sekarang, $M_0$.\n\n**Langkah Penyelesaian:**\n1. Hubungan nilai akhir dan nilai tunai pada bunga majemuk adalah $M_n = M_0(1 + i)^n$, sehingga:\n$$M_0 = \\frac{M_n}{(1 + i)^n}$$\n2. Substitusikan $M_n = 13.310.000$, $i = 0{,}10$, dan $n = 3$:\n$$M_0 = \\frac{13.310.000}{(1{,}10)^3}$$\n3. Hitung $(1{,}10)^3 = 1{,}331$, lalu bagi:\n$$M_0 = \\frac{13.310.000}{1{,}331} = 10.000.000$$\n\n**Jawaban:** Nilai tunai modal tersebut adalah Rp10.000.000,00 (Opsi B)."
        },
        {
          "id": "sma12-b2-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Seseorang menabung di bank sebesar Rp1.000.000,00 setiap awal tahun selama 3 tahun dengan suku bunga majemuk 10% per tahun. Nilai akumulasi tabungan pada akhir tahun ke-3 adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp3.310.000,00"
            },
            {
              "key": "B",
              "text": "Rp3.500.000,00"
            },
            {
              "key": "C",
              "text": "Rp3.200.000,00"
            },
            {
              "key": "D",
              "text": "Rp3.641.000,00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan konsep anuitas di muka (rendte).",
          "bestSolution": "**Diketahui:**\n- Setoran awal setiap tahun $M = 1.000.000$ selama 3 tahun.\n- Suku bunga majemuk $i = 10\\% = 0{,}10$ per tahun.\n- Setoran dilakukan setiap awal tahun (anuitas di muka).\n\n**Ditanya:** Nilai akumulasi tabungan pada akhir tahun ke-3.\n\n**Langkah Penyelesaian:**\n1. Karena setoran dilakukan setiap awal tahun, setoran pertama berbunga selama 3 tahun, setoran kedua selama 2 tahun, dan setoran ketiga selama 1 tahun.\n2. Hitung nilai akhir masing-masing setoran dengan rumus $M(1 + i)^k$:\n$$1.000.000(1{,}10)^3 = 1.000.000(1{,}331) = 1.331.000$$\n$$1.000.000(1{,}10)^2 = 1.000.000(1{,}210) = 1.210.000$$\n$$1.000.000(1{,}10)^1 = 1.000.000(1{,}100) = 1.100.000$$\n3. Jumlahkan ketiga nilai akhir tersebut:\n$$S = 1.331.000 + 1.210.000 + 1.100.000 = 3.641.000$$\n\n**Jawaban:** Nilai akumulasi tabungan pada akhir tahun ke-3 adalah Rp3.641.000,00 (Opsi D)."
        },
        {
          "id": "sma12-b2-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Hubungan antara angsuran ke-$k$ ($a_k$) dengan angsuran pertama ($a_1$) pada sistem anuitas dengan suku bunga majemuk $i$ dirumuskan oleh...",
          "options": [
            {
              "key": "A",
              "text": "a_k = a_1 (1 + i)^k"
            },
            {
              "key": "B",
              "text": "a_k = a_1 (1 + i)^{k - 1}"
            },
            {
              "key": "C",
              "text": "a_k = a_1 + (k - 1)i"
            },
            {
              "key": "D",
              "text": "a_k = a_1 (1 - i)^k"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tinjau pola perubahan angsuran pokok pada pinjaman dengan anuitas.",
          "bestSolution": "**Konsep:** Pada sistem anuitas, angsuran pokok dari periode ke periode berikutnya membesar dengan faktor yang tetap karena bunga dihitung dari sisa pinjaman yang terus berkurang.\n\n**Analisis:** Jika angsuran pokok pertama $a_1$ dan suku bunga per periode $i$, maka angsuran pokok periode berikutnya memenuhi hubungan $a_{k+1} = a_k(1 + i)$. Dengan mengulang hubungan tersebut dari $k = 1$ sampai $k - 1$, diperoleh rumus umum:\n$$a_k = a_1(1 + i)^{k-1}$$\nRumus ini menunjukkan pertumbuhan geometri dengan pangkat $k-1$, bukan $k$, bukan penambahan linear, dan bukan pengurangan oleh bunga. Untuk $k = 1$ rumus memberi $a_1$, sedangkan untuk $k = 2$ memberi $a_1(1 + i)$, sehingga konsisten dengan sifat anuitas.\n\n**Jawaban:** Hubungan yang benar adalah $a_k = a_1(1 + i)^{k-1}$ (Opsi B)."
        },
        {
          "id": "sma12-b2-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Suatu pinjaman dilunasi dengan anuitas tahunan. Jika angsuran ke-2 adalah Rp420.000,00 dan suku bunga majemuk 5% per tahun, maka besar angsuran ke-4 adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp460.000,00"
            },
            {
              "key": "B",
              "text": "Rp450.000,00"
            },
            {
              "key": "C",
              "text": "Rp463.050,00"
            },
            {
              "key": "D",
              "text": "Rp470.000,00"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan relasi $a_4 = a_2(1 + i)^2$.",
          "bestSolution": "**Diketahui:**\n- Angsuran ke-2 $a_2 = 420.000$.\n- Suku bunga majemuk $i = 5\\% = 0{,}05$ per tahun.\n\n**Ditanya:** Angsuran ke-4, $a_4$.\n\n**Langkah Penyelesaian:**\n1. Gunakan hubungan angsuran pokok pada anuitas $a_k = a_1(1 + i)^{k-1}$. Dari $a_2$ ke $a_4$ terdapat selisih dua periode, sehingga:\n$$a_4 = a_2(1 + i)^{4-2} = a_2(1 + i)^2$$\n2. Substitusikan $a_2 = 420.000$ dan $i = 0{,}05$:\n$$a_4 = 420.000(1 + 0{,}05)^2 = 420.000(1{,}05)^2$$\n3. Hitung $(1{,}05)^2 = 1{,}1025$, lalu kalikan:\n$$a_4 = 420.000 \\times 1{,}1025 = 463.050$$\n\n**Jawaban:** Besar angsuran ke-4 adalah Rp463.050,00 (Opsi C)."
        },
        {
          "id": "sma12-b2-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pinjaman sebesar Rp50.000.000,00 akan dilunasi dengan 10 anuitas tahunan. Jika suku bunga 8% per tahun dan diketahui $(1{,}08)^{10} \\approx 2{,}1589$, maka besar anuitas tahunan yang dibayarkan adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp7.200.000,00"
            },
            {
              "key": "B",
              "text": "Rp7.451.475,00"
            },
            {
              "key": "C",
              "text": "Rp7.650.000,00"
            },
            {
              "key": "D",
              "text": "Rp7.100.000,00"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus anuitas pinjaman $A = \\frac{M \\cdot i}{1 - (1+i)^{-n}}$.",
          "bestSolution": "**Diketahui:**\n- Pinjaman $M = 50.000.000$.\n- Suku bunga $i = 8\\% = 0{,}08$ per tahun.\n- Banyak anuitas $n = 10$ tahun.\n- $(1{,}08)^{10} \\approx 2{,}1589$.\n\n**Ditanya:** Besar anuitas tahunan $A$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus anuitas pinjaman:\n$$A = \\frac{M \\cdot i}{1 - (1 + i)^{-n}}$$\n2. Substitusikan nilai yang diketahui:\n$$A = \\frac{50.000.000 \\times 0{,}08}{1 - (1{,}08)^{-10}} = \\frac{4.000.000}{1 - (1{,}08)^{-10}}$$\n3. Karena $(1{,}08)^{10} \\approx 2{,}1589$, maka $(1{,}08)^{-10} \\approx \\frac{1}{2{,}1589} \\approx 0{,}4632$. Penyebutnya menjadi $1 - 0{,}4632 = 0{,}5368$.\n4. Bagi pembilang dengan penyebut:\n$$A \\approx \\frac{4.000.000}{0{,}5368} \\approx 7.451.475$$\nHasil ini sesuai dengan pilihan Rp7.451.475,00.\n\n**Jawaban:** Besar anuitas tahunan yang dibayarkan adalah Rp7.451.475,00 (Opsi B)."
        },
        {
          "id": "sma12-b2-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Rina menginvestasikan Rp10.000.000,00 pada produk reksa dana yang memberikan return rata-rata 12% per tahun (bunga majemuk tahunan). Berdasarkan Aturan 72 (Rule of 72), modal Rina akan bertumbuh menjadi dua kali lipat (Rp20.000.000,00) dalam waktu sekitar...",
          "options": [
            {
              "key": "A",
              "text": "5 tahun"
            },
            {
              "key": "B",
              "text": "7 tahun"
            },
            {
              "key": "C",
              "text": "6 tahun"
            },
            {
              "key": "D",
              "text": "8 tahun"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan Aturan 72 $t \\approx \\frac{72}{\\text{suku bunga}}$.",
          "bestSolution": "**Diketahui:**\n- Modal awal Rp10.000.000,00 diinvestasikan dengan return rata-rata $12\\%$ per tahun (bunga majemuk).\n- Target modal menjadi dua kali lipat.\n- Aturan 72 menyatakan waktu penggandaan $t \\approx \\frac{72}{\\text{suku bunga dalam persen}}$.\n\n**Ditanya:** Perkiraan waktu agar modal menjadi dua kali lipat.\n\n**Langkah Penyelesaian:**\n1. Aturan 72 digunakan untuk memperkirakan waktu penggandaan modal pada bunga majemuk:\n$$t \\approx \\frac{72}{r}$$\ndengan $r$ adalah suku bunga dalam persen per tahun.\n2. Substitusikan $r = 12$:\n$$t \\approx \\frac{72}{12} = 6$$\nJadi, modal sekitar Rp10.000.000,00 akan tumbuh menjadi dua kali lipat dalam waktu sekitar 6 tahun.\n\n**Jawaban:** Modal Rina akan tumbuh menjadi dua kali lipat dalam waktu sekitar 6 tahun (Opsi C)."
        },
        {
          "id": "sma12-b2-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pak Joko melunasi pinjaman anuitas bulanan. Pada bulan ke-5, bunga yang dibayarkan adalah Rp150.000,00 dan angsuran pokoknya adalah Rp800.000,00. Jika suku bunga pinjaman adalah 1,5% per bulan, besar saldo pinjaman sebelum pembayaran bulan ke-5 adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp9.200.000,00"
            },
            {
              "key": "B",
              "text": "Rp10.800.000,00"
            },
            {
              "key": "C",
              "text": "Rp10.000.000,00"
            },
            {
              "key": "D",
              "text": "Rp8.500.000,00"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan hubungan bunga bulan ke-k dengan sisa pinjaman bulan sebelumnya: $b_k = S_{k-1} \\times i$.",
          "bestSolution": "**Diketahui:**\n- Bunga bulan ke-5 $b_5 = 150.000$.\n- Angsuran pokok bulan ke-5 $a_5 = 800.000$.\n- Suku bunga per bulan $i = 1{,}5\\% = 0{,}015$.\n\n**Ditanya:** Saldo pinjaman sebelum pembayaran bulan ke-5, $S_4$.\n\n**Langkah Penyelesaian:**\n1. Bunga pada bulan ke-$k$ dihitung dari sisa pokok pinjaman sebelum pembayaran bulan tersebut:\n$$b_k = S_{k-1} \\cdot i$$\n2. Untuk bulan ke-5, substitusikan $b_5 = 150.000$ dan $i = 0{,}015$:\n$$150.000 = S_4 \\times 0{,}015$$\n3. Bagi kedua ruas dengan 0,015 untuk memperoleh $S_4$:\n$$S_4 = \\frac{150.000}{0{,}015} = 10.000.000$$\nAngsuran pokok Rp800.000,00 tidak diperlukan untuk menentukan saldo sebelum pembayaran, karena bunga sudah dihitung dari saldo tersebut.\n\n**Jawaban:** Saldo pinjaman sebelum pembayaran bulan ke-5 adalah Rp10.000.000,00 (Opsi C)."
        }
      ]
    },
    {
      "id": "sma12-bab3-kaidah-pencacahan",
      "title": "Bab 3: Kaidah Pencacahan",
      "track": "WAJIB",
      "trackLabel": "Matematika Utama (Wajib)",
      "summary": {
        "overview": "Setiap hari kita dihadapkan pada jutaan pilihan dan kombinasi konfigurasi. Mulai dari sistem pembuatan nomor plat kendaraan bermotor oleh kepolisian, variasi susunan kata sandi akun perbankan digital, pemilihan formasi pemain kesebelasan sepak bola oleh pelatih, hingga penjadwalan rute penerbangan maskapai internasional, kemampuan menghitung banyak kemungkinan yang terjadi secara cepat dan akurat adalah kebutuhan mutlak dalam sains komputasi dan manajemen logistik.\n\nDalam matematika diskrit, mencacah semua kemungkinan satu demi satu melalui pembuatan daftar diagram pohon sangat tidak efisien jika jumlah pilihannya mencapai ribuan atau jutaan. Oleh karena itu, matematikawan merumuskan Kaidah Pencacahan (combinatorics). Kaidah dasar dimulai dari Aturan Penjumlahan untuk kejadian yang bersifat alternatif saling lepas, dan Aturan Perkalian untuk kejadian yang terjadi secara berurutan atau simultan.\n\nLebih jauh, bab ini membahas pembedaan tajam antara dua konsep sentral: Permutasi, di mana urutan susunan objek sangat diperhatikan (seperti juara 1, 2, 3 atau penyusunan digit kode PIN), dan Kombinasi, di mana urutan penempatan objek diabaikan (seperti memilih anggota delegasi lomba atau mengambil bola dari kantong). Siswa juga mengeksplorasi permutasi khusus dengan unsur yang sama serta permutasi melingkar (siklis).",
        "coreConcepts": [
          "Aturan Penjumlahan: Digunakan apabila ada beberapa pilihan yang bersifat alternatif terpisah (saling lepas) di mana hanya SATU kejadian yang boleh dipilih: Banyak cara $= n_1 + n_2 + \\dots + n_k$. Kata kunci: 'ATAU'.",
          "Aturan Perkalian (Filling Slots): Digunakan apabila serangkaian kegiatan dilakukan secara berurutan atau bersamaan: Banyak cara $= n_1 \\times n_2 \\times \\dots \\times n_k$. Kata kunci: 'DAN'.",
          "Notasi Faktorial ($n!$): Hasil kali semua bilangan bulat positif berurutan dari $n$ sampai 1: $n! = n \\times (n-1) \\times (n-2) \\times \\dots \\times 1$. Definisi khusus yang disepakati: $0! = 1$ dan $1! = 1$.",
          "Permutasi ($P$): Susunan $r$ unsur dari $n$ unsur yang berbeda dengan MEMPERHATIKAN URUTAN ($AB \\neq BA$): $P(n, r) = \\frac{n!}{(n - r)!}$. Contoh: susunan juara lomba, pemilihan ketua-sekretaris-bendahara, kode sandi.",
          "Permutasi dengan Unsur yang Sama: Jika dari $n$ unsur terdapat $k_1, k_2, \\dots, k_m$ unsur yang sama, maka banyaknya susunan kata unik adalah: $P = \\frac{n!}{k_1! \\cdot k_2! \\dots k_m!}$.",
          "Permutasi Siklis (Melingkar): Banyak cara menyusun $n$ objek berlainan dalam bentuk susunan melingkar (seperti duduk mengelilingi meja bundar): $P_{\\text{siklis}} = (n - 1)!$.",
          "Kombinasi ($C$): Pemilihan $r$ unsur dari $n$ unsur yang berbeda TANPA MEMPERHATIKAN URUTAN ($AB = BA$): $C(n, r) = \\frac{n!}{r!(n - r)!}$. Contoh: memilih kelompok belajar, pengambilan kartu, jabat tangan."
        ],
        "workedExamples": [
          {
            "title": "Penyusunan Kode Sandi Berdigit Ganjil",
            "problem": "Dari angka-angka 1, 2, 3, 5, 7, 8, dan 9 akan disusun kode sandi yang terdiri dari 3 angka berbeda. Berapa banyak kode sandi bernilai ganjil yang dapat dibentuk?",
            "solution": "Langkah 1: Analisis kriteria bilangan ganjil.\nSuatu bilangan bernilai ganjil jika digit terakhirnya (satuan) merupakan angka ganjil.\nAngka yang tersedia: $\\{1, 2, 3, 5, 7, 8, 9\\}$ (total 7 angka).\nAngka ganjil yang tersedia: $\\{1, 3, 5, 7, 9\\}$ (ada 5 pilihan).\n\nLangkah 2: Mengisi kotak nilai tempat (metode filling slots):\n- Kotak Satuan (syarat ganjil): ada 5 pilihan angka ganjil.\n- Kotak Ratusan: dari total 7 angka, 1 angka sudah dipakai di satuan, tersisa 6 pilihan angka.\n- Kotak Puluhan: dari 7 angka, 2 angka sudah dipakai, tersisa 5 pilihan angka.\n\nLangkah 3: Hitung total susunan menggunakan aturan perkalian:\n$$\\text{Banyak kode} = 6 \\times 5 \\times 5 = 150$$\nJadi, banyak kode sandi bernilai ganjil yang dapat dibentuk adalah **150 kode**."
          },
          {
            "title": "Pemilihan Tim Delegasi Sains (Kombinasi)",
            "problem": "Sebuah kelas memiliki 8 siswa putra dan 6 siswa putri. Guru ingin membentuk tim olimpiade yang beranggotakan 3 siswa putra dan 2 siswa putri. Berapa banyak susunan tim berbeda yang dapat dipilih?",
            "solution": "Langkah 1: Menghitung pemilihan siswa putra.\nMemilih 3 putra dari 8 putra tanpa memperhatikan urutan menggunakan kombinasi $C(8, 3)$:\n$$C(8, 3) = \\frac{8!}{3!(8 - 3)!} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$$\n\nLangkah 2: Menghitung pemilihan siswa putri.\nMemilih 2 putri dari 6 putri menggunakan kombinasi $C(6, 2)$:\n$$C(6, 2) = \\frac{6!}{2!(6 - 2)!} = \\frac{6 \\times 5}{2 \\times 1} = 15$$\n\nLangkah 3: Gabungkan kedua pilihan dengan aturan perkalian:\n$$\\text{Total cara} = C(8, 3) \\times C(6, 2) = 56 \\times 15 = 840$$\nJadi, banyak susunan tim berbeda yang dapat dibentuk adalah **840 tim**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Permutasi n Objek Berlainan",
            "formula": "P(n, r) = \\frac{n!}{(n - r)!} \\quad (r \\le n)"
          },
          {
            "label": "Kombinasi n Objek",
            "formula": "C(n, r) = \\binom{n}{r} = \\frac{n!}{r!(n - r)!}"
          },
          {
            "label": "Permutasi Unsur Sama",
            "formula": "P = \\frac{n!}{k_1! \\cdot k_2! \\dots k_m!}"
          },
          {
            "label": "Permutasi Siklis",
            "formula": "P_{\\text{siklis}} = (n - 1)!"
          },
          {
            "label": "Aturan Perkalian Bersyarat",
            "formula": "K = n_1 \\times n_2 \\times \\dots \\times n_k"
          }
        ],
        "misconceptions": [
          "Tertukar antara Permutasi dan Kombinasi: jika posisi atau jabatan dibedakan (seperti Ketua dan Wakil), gunakan Permutasi. Jika posisi setara (seperti kelompok perwakilan), gunakan Kombinasi.",
          "Lupa mengunci satu objek acuan pada permutasi siklis meja bundar sehingga menggunakan rumus $n!$, bukan $(n-1)!$."
        ],
        "tutorTip": "Tanya pada diri sendiri: 'Apakah susunan AB berbeda artinya dengan BA?' Jika berbeda (ada jabatan/urutan juara/kode digit), jawabannya PERMUTASI. Jika artinya sama persis (hanya kumpul bersama/jabat tangan), jawabannya KOMBINASI."
      },
      "questions": [
        {
          "id": "sma12-b3-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Dari 6 orang pengurus OSIS akan dipilih seorang Ketua, Sekretaris, dan Bendahara. Banyak susunan pengurus berbeda yang mungkin terpilih adalah...",
          "options": [
            {
              "key": "A",
              "text": "20 cara"
            },
            {
              "key": "B",
              "text": "720 cara"
            },
            {
              "key": "C",
              "text": "120 cara"
            },
            {
              "key": "D",
              "text": "36 cara"
            }
          ],
          "correctAnswer": "C",
          "hint": "Karena jabatan dibedakan secara struktural (Ketua, Sekretaris, Bendahara), gunakan Permutasi $P(6, 3)$.",
          "bestSolution": "**Diketahui:**\n- Terdapat 6 orang pengurus OSIS.\n- Akan dipilih 3 orang untuk jabatan Ketua, Sekretaris, dan Bendahara yang berbeda.\n\n**Ditanya:** Banyak susunan pengurus berbeda yang mungkin.\n\n**Langkah Penyelesaian:**\n1. Karena jabatan Ketua, Sekretaris, dan Bendahara berbeda, urutan penempatan orang ke jabatan diperhitungkan. Gunakan permutasi $P(n, r)$ dengan $n = 6$ dan $r = 3$:\n$$P(6, 3) = \\frac{6!}{(6 - 3)!}$$\n2. Sederhanakan faktorial:\n$$P(6, 3) = \\frac{6!}{3!} = 6 \\times 5 \\times 4$$\n3. Hitung hasil kalinya:\n$$P(6, 3) = 120$$\n\n**Jawaban:** Banyak susunan pengurus berbeda yang dapat terbentuk adalah 120 cara (Opsi C)."
        },
        {
          "id": "sma12-b3-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Dalam sebuah rapat komite sekolah, 5 orang anggota duduk mengelilingi sebuah meja bundar. Banyak susunan posisi duduk melingkar yang mungkin terjadi adalah...",
          "options": [
            {
              "key": "A",
              "text": "120 cara"
            },
            {
              "key": "B",
              "text": "60 cara"
            },
            {
              "key": "C",
              "text": "24 cara"
            },
            {
              "key": "D",
              "text": "12 cara"
            }
          ],
          "correctAnswer": "C",
          "hint": "Untuk susunan duduk melingkar dari $n$ objek, gunakan rumus permutasi siklis $P_{\\text{siklis}} = (n - 1)!$.",
          "bestSolution": "**Diketahui:**\n- Terdapat $n = 5$ orang anggota yang duduk mengelilingi meja bundar.\n\n**Ditanya:** Banyak susunan posisi duduk melingkar.\n\n**Langkah Penyelesaian:**\n1. Pada meja bundar, posisi putaran awal tidak dibedakan, sehingga digunakan permutasi siklis dengan rumus:\n$$P_{\\text{siklis}} = (n - 1)!$$\n2. Substitusikan $n = 5$:\n$$P_{\\text{siklis}} = (5 - 1)! = 4!$$\n3. Hitung nilai faktorialnya:\n$$4! = 4 \\times 3 \\times 2 \\times 1 = 24$$\n\n**Jawaban:** Banyak susunan posisi duduk melingkar yang mungkin adalah 24 cara (Opsi C)."
        },
        {
          "id": "sma12-b3-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Banyak susunan huruf berbeda yang dapat dibentuk dari kata 'MALAM' adalah...",
          "options": [
            {
              "key": "A",
              "text": "60"
            },
            {
              "key": "B",
              "text": "30"
            },
            {
              "key": "C",
              "text": "120"
            },
            {
              "key": "D",
              "text": "20"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kata MALAM memiliki 5 huruf dengan huruf M sebanyak 2 dan huruf A sebanyak 2. Gunakan rumus permutasi unsur sama.",
          "bestSolution": "**Diketahui:**\n- Kata MALAM terdiri dari 5 huruf.\n- Huruf yang berulang: M sebanyak 2 dan A sebanyak 2, sedangkan L sebanyak 1.\n\n**Ditanya:** Banyak susunan huruf berbeda yang dapat dibentuk.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus permutasi dengan unsur yang sama:\n$$P = \\frac{n!}{k_1! \\cdot k_2! \\cdot \\dots}$$\ndengan $n = 5$, $k_1 = 2$ (huruf M), dan $k_2 = 2$ (huruf A).\n2. Substitusikan nilai-nilai tersebut:\n$$P = \\frac{5!}{2! \\times 2!}$$\n3. Hitung faktorial lalu sederhanakan:\n$$P = \\frac{120}{2 \\times 2} = \\frac{120}{4} = 30$$\n\n**Jawaban:** Banyak susunan huruf berbeda yang dapat dibentuk adalah 30 (Opsi B)."
        },
        {
          "id": "sma12-b3-4",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dalam suatu pertemuan yang dihadiri oleh 10 orang peserta, setiap orang saling berjabat tangan tepat satu kali dengan peserta lainnya. Banyak jabat tangan yang terjadi seluruhnya adalah...",
          "options": [
            {
              "key": "A",
              "text": "90 kali"
            },
            {
              "key": "B",
              "text": "50 kali"
            },
            {
              "key": "C",
              "text": "100 kali"
            },
            {
              "key": "D",
              "text": "45 kali"
            }
          ],
          "correctAnswer": "D",
          "hint": "Jabat tangan melibatkan 2 orang dan tidak memperhatikan urutan ($A$ jabat tangan dengan $B$ sama dengan $B$ jabat tangan dengan $A$). Gunakan Kombinasi $C(10, 2)$.",
          "bestSolution": "**Diketahui:**\n- Terdapat 10 orang peserta pertemuan.\n- Setiap orang berjabat tangan tepat satu kali dengan peserta lain.\n\n**Ditanya:** Banyak jabat tangan yang terjadi seluruhnya.\n\n**Langkah Penyelesaian:**\n1. Satu jabat tangan melibatkan 2 orang dan urutan tidak diperhatikan (A berjabat tangan dengan B sama dengan B berjabat tangan dengan A), sehingga digunakan kombinasi $C(n, r)$ dengan $n = 10$ dan $r = 2$.\n2. Substitusikan ke rumus kombinasi:\n$$C(10, 2) = \\frac{10!}{2!(10 - 2)!} = \\frac{10!}{2! \\cdot 8!}$$\n3. Sederhanakan menjadi perkalian dua bilangan lalu bagi 2:\n$$C(10, 2) = \\frac{10 \\times 9}{2 \\times 1} = \\frac{90}{2} = 45$$\n\n**Jawaban:** Banyak jabat tangan seluruhnya adalah 45 kali (Opsi D)."
        },
        {
          "id": "sma12-b3-5",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dari 7 siswa putra dan 5 siswa putri akan dibentuk sebuah tim cerdas cermat yang terdiri atas 4 orang. Jika disyaratkan dalam tim tersebut harus terdapat sekurang-kurangnya 3 siswa putra, berapa banyak kemungkinan susunan tim yang dapat dibentuk?",
          "options": [
            {
              "key": "A",
              "text": "210 cara"
            },
            {
              "key": "B",
              "text": "175 cara"
            },
            {
              "key": "C",
              "text": "245 cara"
            },
            {
              "key": "D",
              "text": "180 cara"
            }
          ],
          "correctAnswer": "A",
          "hint": "Bagi menjadi 2 kasus: Kasus 1 (3 putra DAN 1 putri) dan Kasus 2 (4 putra DAN 0 putri), lalu jumlahkan hasilnya.",
          "bestSolution": "**Diketahui:**\n- Tersedia 7 siswa putra dan 5 siswa putri.\n- Tim cerdas cermat terdiri atas 4 orang.\n- Syarat: sekurang-kurangnya 3 siswa putra dalam tim.\n\n**Ditanya:** Banyak kemungkinan susunan tim.\n\n**Langkah Penyelesaian:**\n1. Syarat minimal 3 putra dari 4 anggota menghasilkan dua kasus, yaitu 3 putra dan 1 putri, atau 4 putra dan 0 putri.\n2. Kasus 3 putra dan 1 putri:\n$$C(7, 3) \\times C(5, 1) = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} \\times 5 = 35 \\times 5 = 175$$\n3. Kasus 4 putra dan 0 putri:\n$$C(7, 4) \\times C(5, 0) = \\frac{7 \\times 6 \\times 5 \\times 4}{4 \\times 3 \\times 2 \\times 1} \\times 1 = 35 \\times 1 = 35$$\n4. Karena kedua kasus saling lepas, jumlahkan hasilnya dengan aturan penjumlahan:\n$$\\text{Total} = 175 + 35 = 210$$\n\n**Jawaban:** Banyak kemungkinan susunan tim adalah 210 cara (Opsi A)."
        },
        {
          "id": "sma12-b3-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dari kota A ke kota B ada 3 jalan, dan dari kota B ke kota C ada 4 jalan. Banyaknya cara seseorang dapat bepergian dari kota A ke kota C melalui kota B adalah...",
          "options": [
            {
              "key": "A",
              "text": "12 cara"
            },
            {
              "key": "B",
              "text": "7 cara"
            },
            {
              "key": "C",
              "text": "14 cara"
            },
            {
              "key": "D",
              "text": "24 cara"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan aturan perkalian (kaidah pencacahan dasar) untuk kejadian berurutan dari kota A ke C melalui B.",
          "bestSolution": "**Diketahui:**\n- Dari kota A ke kota B ada 3 jalan berbeda.\n- Dari kota B ke kota C ada 4 jalan berbeda.\n- Perjalanan dilakukan dari A ke C melalui B secara berurutan.\n\n**Ditanya:** Banyak cara bepergian dari A ke C melalui B.\n\n**Langkah Penyelesaian:**\n1. Perjalanan terdiri atas dua tahap berurutan, yaitu A ke B lalu B ke C. Gunakan aturan perkalian:\n$$\\text{Banyak cara} = (\\text{pilihan A ke B}) \\times (\\text{pilihan B ke C})$$\n2. Substitusikan banyak pilihan jalan:\n$$\\text{Banyak cara} = 3 \\times 4 = 12$$\n\n**Jawaban:** Banyaknya cara bepergian dari kota A ke kota C melalui B adalah 12 cara (Opsi A)."
        },
        {
          "id": "sma12-b3-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Banyaknya susunan kata berbeda yang dapat dibentuk dari huruf-huruf pembentuk kata 'KATAK' adalah...",
          "options": [
            {
              "key": "A",
              "text": "60 susunan"
            },
            {
              "key": "B",
              "text": "120 susunan"
            },
            {
              "key": "C",
              "text": "20 susunan"
            },
            {
              "key": "D",
              "text": "30 susunan"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus permutasi dengan unsur yang sama untuk kata 'KATAK' yang memiliki huruf kembar.",
          "bestSolution": "**Diketahui:**\n- Kata KATAK terdiri dari 5 huruf.\n- Huruf K muncul 2 kali, huruf A muncul 2 kali, dan huruf T muncul 1 kali.\n\n**Ditanya:** Banyak susunan kata berbeda yang dapat dibentuk.\n\n**Langkah Penyelesaian:**\n1. Karena terdapat huruf yang berulang, gunakan rumus permutasi unsur yang sama:\n$$P = \\frac{n!}{k_1! \\cdot k_2!}$$\ndengan $n = 5$, $k_1 = 2$ (K), dan $k_2 = 2$ (A).\n2. Substitusikan nilai tersebut:\n$$P = \\frac{5!}{2! \\times 2!} = \\frac{120}{2 \\times 2}$$\n3. Bagi hasilnya:\n$$P = \\frac{120}{4} = 30$$\n\n**Jawaban:** Banyaknya susunan kata berbeda yang dapat dibentuk adalah 30 susunan (Opsi D)."
        },
        {
          "id": "sma12-b3-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Banyaknya cara 5 orang duduk melingkar mengelilingi meja bundar adalah...",
          "options": [
            {
              "key": "A",
              "text": "120 cara"
            },
            {
              "key": "B",
              "text": "24 cara"
            },
            {
              "key": "C",
              "text": "60 cara"
            },
            {
              "key": "D",
              "text": "12 cara"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus permutasi siklis (n - 1)! untuk susunan melingkar.",
          "bestSolution": "**Diketahui:**\n- Terdapat $n = 5$ orang yang duduk melingkar mengelilingi meja bundar.\n\n**Ditanya:** Banyak cara susunan duduk melingkar.\n\n**Langkah Penyelesaian:**\n1. Susunan duduk melingkar dihitung dengan permutasi siklis:\n$$P = (n - 1)!$$\n2. Substitusikan $n = 5$:\n$$P = (5 - 1)! = 4!$$\n3. Hitung nilai faktorial:\n$$4! = 4 \\times 3 \\times 2 \\times 1 = 24$$\n\n**Jawaban:** Banyaknya cara 5 orang duduk melingkar adalah 24 cara (Opsi B)."
        },
        {
          "id": "sma12-b3-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai dari kombinasi $C(8, 3)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "336"
            },
            {
              "key": "B",
              "text": "28"
            },
            {
              "key": "C",
              "text": "64"
            },
            {
              "key": "D",
              "text": "56"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus kombinasi karena pemilihan tidak memperhatikan urutan: $C(n, r) = \\frac{n!}{r!(n - r)!}$.",
          "bestSolution": "**Diketahui:**\n- Akan dihitung nilai kombinasi $C(8, 3)$, yaitu memilih 3 objek dari 8 objek tanpa memperhatikan urutan.\n\n**Ditanya:** Nilai $C(8, 3)$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus kombinasi:\n$$C(n, r) = \\frac{n!}{r!(n - r)!}$$\n2. Substitusikan $n = 8$ dan $r = 3$:\n$$C(8, 3) = \\frac{8!}{3!(8 - 3)!} = \\frac{8!}{3! \\cdot 5!}$$\n3. Sederhanakan faktorial, yaitu $8! / 5! = 8 \\times 7 \\times 6$, lalu bagi dengan $3! = 6$:\n$$C(8, 3) = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = \\frac{336}{6} = 56$$\n\n**Jawaban:** Nilai $C(8, 3)$ adalah 56 (Opsi D)."
        },
        {
          "id": "sma12-b3-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dari 10 orang siswa calon pengurus OSIS, akan dipilih 3 orang untuk menjadi Ketua, Sekretaris, dan Bendahara. Banyak susunan pengurus yang mungkin terbentuk adalah...",
          "options": [
            {
              "key": "A",
              "text": "120 susunan"
            },
            {
              "key": "B",
              "text": "240 susunan"
            },
            {
              "key": "C",
              "text": "720 susunan"
            },
            {
              "key": "D",
              "text": "360 susunan"
            }
          ],
          "correctAnswer": "C",
          "hint": "Karena jabatan Ketua, Sekretaris, dan Bendahara berbeda-beda (memperhatikan urutan), gunakan rumus permutasi $P(n, r)$.",
          "bestSolution": "**Diketahui:**\n- Terdapat 10 orang calon pengurus OSIS.\n- Akan dipilih 3 orang untuk jabatan Ketua, Sekretaris, dan Bendahara.\n\n**Ditanya:** Banyak susunan pengurus yang mungkin terbentuk.\n\n**Langkah Penyelesaian:**\n1. Karena Ketua, Sekretaris, dan Bendahara merupakan jabatan yang berbeda, urutan diperhatikan. Gunakan permutasi $P(10, 3)$:\n$$P(10, 3) = \\frac{10!}{(10 - 3)!} = \\frac{10!}{7!}$$\n2. Sederhanakan faktorial menjadi perkalian tiga bilangan pertama:\n$$P(10, 3) = 10 \\times 9 \\times 8$$\n3. Hitung hasil kalinya:\n$$P(10, 3) = 720$$\n\n**Jawaban:** Banyak susunan pengurus yang mungkin terbentuk adalah 720 susunan (Opsi C)."
        },
        {
          "id": "sma12-b3-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dari 12 orang anggota tim bola basket, akan dipilih 5 orang pemain inti. Banyaknya cara pemilihan pemain inti tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "792 cara"
            },
            {
              "key": "B",
              "text": "95.040 cara"
            },
            {
              "key": "C",
              "text": "360 cara"
            },
            {
              "key": "D",
              "text": "120 cara"
            }
          ],
          "correctAnswer": "A",
          "hint": "Karena pemilihan pemain inti bersifat setara tanpa urutan jabatan, gunakan rumus kombinasi $C(n, r)$.",
          "bestSolution": "**Diketahui:**\n- Terdapat 12 orang anggota tim bola basket.\n- Akan dipilih 5 orang pemain inti tanpa jabatan berbeda.\n\n**Ditanya:** Banyak cara pemilihan pemain inti.\n\n**Langkah Penyelesaian:**\n1. Pemilihan pemain inti tidak memperhatikan urutan, sehingga menggunakan kombinasi $C(12, 5)$:\n$$C(12, 5) = \\frac{12!}{5!(12 - 5)!} = \\frac{12!}{5! \\cdot 7!}$$\n2. Sederhanakan faktorial:\n$$C(12, 5) = \\frac{12 \\times 11 \\times 10 \\times 9 \\times 8}{5 \\times 4 \\times 3 \\times 2 \\times 1}$$\n3. Hitung pembilang dan penyebut, lalu bagi:\n$$C(12, 5) = \\frac{95.040}{120} = 792$$\n\n**Jawaban:** Banyaknya cara pemilihan pemain inti adalah 792 cara (Opsi A)."
        },
        {
          "id": "sma12-b3-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dari angka-angka 1, 2, 3, 4, 5, 6 akan disusun bilangan ratusan (3 digit) tanpa ada angka yang berulang. Banyaknya bilangan ganjil yang dapat dibentuk adalah...",
          "options": [
            {
              "key": "A",
              "text": "120 bilangan"
            },
            {
              "key": "B",
              "text": "60 bilangan"
            },
            {
              "key": "C",
              "text": "40 bilangan"
            },
            {
              "key": "D",
              "text": "30 bilangan"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan aturan pengisian tempat (filling slots). Angka satuan harus ganjil (1, 3, atau 5), lalu isi ratusan dan puluhan tanpa pengulangan.",
          "bestSolution": "**Diketahui:**\n- Tersedia angka 1, 2, 3, 4, 5, 6.\n- Akan disusun bilangan 3 digit (ratusan) tanpa pengulangan angka.\n- Bilangan harus ganjil.\n\n**Ditanya:** Banyak bilangan ganjil yang dapat dibentuk.\n\n**Langkah Penyelesaian:**\n1. Angka satuan harus ganjil, sehingga dipilih dari $\\{1, 3, 5\\}$: ada 3 pilihan.\n2. Setelah angka satuan dipilih, angka ratusan dapat dipilih dari 5 angka yang tersisa (tidak ada angka 0 sehingga semua boleh di depan): ada 5 pilihan.\n3. Angka puluhan dapat dipilih dari 4 angka yang tersisa: ada 4 pilihan. Dengan aturan perkalian:\n$$\\text{Banyak bilangan} = 3 \\times 5 \\times 4 = 60$$\n\n**Jawaban:** Banyaknya bilangan ganjil yang dapat dibentuk adalah 60 bilangan (Opsi B)."
        },
        {
          "id": "sma12-b3-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dalam suatu ruangan terdapat 10 orang yang belum saling mengenal. Jika setiap orang saling bersalaman satu kali, banyak jabat tangan yang terjadi adalah...",
          "options": [
            {
              "key": "A",
              "text": "45 jabat tangan"
            },
            {
              "key": "B",
              "text": "90 jabat tangan"
            },
            {
              "key": "C",
              "text": "50 jabat tangan"
            },
            {
              "key": "D",
              "text": "20 jabat tangan"
            }
          ],
          "correctAnswer": "A",
          "hint": "Setiap jabat tangan terbentuk dari 2 orang tanpa memperhatikan urutan, sehingga banyak jabat tangan sama dengan kombinasi $C(n, 2)$.",
          "bestSolution": "**Diketahui:**\n- Terdapat 10 orang dalam ruangan.\n- Setiap orang bersalaman dengan setiap orang lain tepat satu kali.\n\n**Ditanya:** Banyak jabat tangan yang terjadi.\n\n**Langkah Penyelesaian:**\n1. Satu jabat tangan melibatkan 2 orang dan tidak memperhatikan urutan, sehingga banyak jabat tangan adalah kombinasi 2 dari 10:\n$$C(10, 2) = \\frac{10!}{2!(10 - 2)!}$$\n2. Sederhanakan menjadi perkalian 2 bilangan lalu bagi 2:\n$$C(10, 2) = \\frac{10 \\times 9}{2 \\times 1}$$\n3. Hitung hasilnya:\n$$C(10, 2) = \\frac{90}{2} = 45$$\n\n**Jawaban:** Banyak jabat tangan yang terjadi adalah 45 jabat tangan (Opsi A)."
        },
        {
          "id": "sma12-b3-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah kantong berisi 7 kelereng merah dan 5 kelereng putih. Banyak cara mengambil 3 kelereng merah dan 2 kelereng putih sekaligus adalah...",
          "options": [
            {
              "key": "A",
              "text": "120 cara"
            },
            {
              "key": "B",
              "text": "210 cara"
            },
            {
              "key": "C",
              "text": "350 cara"
            },
            {
              "key": "D",
              "text": "180 cara"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kalikan banyaknya kombinasi pengambilan kelereng merah dengan kombinasi pengambilan kelereng putih menggunakan aturan perkalian.",
          "bestSolution": "**Diketahui:**\n- Kantong berisi 7 kelereng merah dan 5 kelereng putih.\n- Akan diambil 3 kelereng merah dan 2 kelereng putih sekaligus.\n\n**Ditanya:** Banyak cara pengambilan kelereng tersebut.\n\n**Langkah Penyelesaian:**\n1. Banyak cara memilih 3 kelereng merah dari 7 kelereng merah:\n$$C(7, 3) = \\frac{7!}{3! \\cdot 4!} = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35$$\n2. Banyak cara memilih 2 kelereng putih dari 5 kelereng putih:\n$$C(5, 2) = \\frac{5!}{2! \\cdot 3!} = \\frac{5 \\times 4}{2 \\times 1} = 10$$\n3. Karena kedua pengambilan dilakukan sekaligus, gunakan aturan perkalian:\n$$C(7, 3) \\times C(5, 2) = 35 \\times 10 = 350$$\n\n**Jawaban:** Banyak cara pengambilan kelereng tersebut adalah 350 cara (Opsi C)."
        },
        {
          "id": "sma12-b3-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Banyaknya susunan huruf berbeda yang dapat dibentuk dari kata 'MATEMATIKA' adalah...",
          "options": [
            {
              "key": "A",
              "text": "302.400 susunan"
            },
            {
              "key": "B",
              "text": "151.200 susunan"
            },
            {
              "key": "C",
              "text": "75.600 susunan"
            },
            {
              "key": "D",
              "text": "50.400 susunan"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus permutasi unsur sama untuk kata 'MATEMATIKA' (hitung frekuensi huruf M, A, T).",
          "bestSolution": "**Diketahui:**\n- Kata MATEMATIKA terdiri dari 10 huruf.\n- Frekuensi huruf: M sebanyak 2, A sebanyak 3, T sebanyak 2, serta E, I, K masing-masing 1.\n\n**Ditanya:** Banyak susunan huruf berbeda yang dapat dibentuk.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus permutasi dengan unsur yang sama:\n$$P = \\frac{n!}{k_1! \\cdot k_2! \\cdot k_3!}$$\ndengan $n = 10$, $k_1 = 2$ (M), $k_2 = 3$ (A), dan $k_3 = 2$ (T).\n2. Substitusikan nilai-nilai tersebut:\n$$P = \\frac{10!}{2! \\times 3! \\times 2!} = \\frac{3.628.800}{2 \\times 6 \\times 2}$$\n3. Hitung penyebut lalu bagi:\n$$P = \\frac{3.628.800}{24} = 151.200$$\n\n**Jawaban:** Banyaknya susunan huruf berbeda dari kata MATEMATIKA adalah 151.200 susunan (Opsi B)."
        },
        {
          "id": "sma12-b3-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Tujuh orang duduk melingkar pada meja bundar. Jika 2 orang tertentu harus selalu duduk berdampingan, banyak susunan duduk yang mungkin adalah...",
          "options": [
            {
              "key": "A",
              "text": "120 cara"
            },
            {
              "key": "B",
              "text": "240 cara"
            },
            {
              "key": "C",
              "text": "720 cara"
            },
            {
              "key": "D",
              "text": "144 cara"
            }
          ],
          "correctAnswer": "B",
          "hint": "Anggap 2 orang yang berdampingan sebagai 1 elemen, hitung permutasi siklisnya, lalu kalikan dengan permutasi internal mereka (2!).",
          "bestSolution": "**Diketahui:**\n- Tujuh orang duduk melingkar di meja bundar.\n- Dua orang tertentu harus selalu duduk berdampingan.\n\n**Ditanya:** Banyak susunan duduk yang mungkin.\n\n**Langkah Penyelesaian:**\n1. Anggap dua orang yang harus berdampingan sebagai satu kesatuan, sehingga total elemen menjadi $7 - 2 + 1 = 6$ elemen yang disusun melingkar.\n2. Banyak cara menyusun 6 elemen secara melingkar adalah:\n$$(6 - 1)! = 5! = 120$$\n3. Dua orang di dalam kesatuan tersebut dapat bertukar posisi sebanyak:\n$$2! = 2$$\n4. Kalikan kedua hasil dengan aturan perkalian:\n$$P = 5! \\times 2! = 120 \\times 2 = 240$$\n\n**Jawaban:** Banyak susunan duduk yang mungkin adalah 240 cara (Opsi B)."
        },
        {
          "id": "sma12-b3-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dari angka-angka 0, 1, 2, 3, 4, 5 akan dibentuk bilangan genap yang terdiri dari 3 digit berbeda. Banyaknya bilangan genap yang dapat dibentuk adalah...",
          "options": [
            {
              "key": "A",
              "text": "52 bilangan"
            },
            {
              "key": "B",
              "text": "60 bilangan"
            },
            {
              "key": "C",
              "text": "48 bilangan"
            },
            {
              "key": "D",
              "text": "56 bilangan"
            }
          ],
          "correctAnswer": "A",
          "hint": "Analisis berdasarkan angka satuan (0, atau 2 dan 4) karena bilangan harus genap dan angka pertama tidak boleh 0.",
          "bestSolution": "**Diketahui:**\n- Tersedia angka 0, 1, 2, 3, 4, 5.\n- Akan dibentuk bilangan genap 3 digit dengan angka-angka berbeda.\n- Angka ratusan tidak boleh 0.\n\n**Ditanya:** Banyak bilangan genap yang dapat dibentuk.\n\n**Langkah Penyelesaian:**\n1. Angka satuan harus genap, yaitu 0, 2, atau 4. Bagi menjadi dua kasus.\n2. Kasus satuan 0: angka ratusan dapat dipilih dari 5 angka {1,2,3,4,5} (5 pilihan), lalu angka puluhan dari 4 angka tersisa (4 pilihan):\n$$5 \\times 4 = 20$$\n3. Kasus satuan 2 atau 4: ada 2 pilihan satuan. Angka ratusan tidak boleh 0 dan tidak boleh sama dengan satuan, sehingga tersisa 4 pilihan. Angka puluhan dapat dipilih dari 4 angka tersisa:\n$$2 \\times 4 \\times 4 = 32$$\n4. Jumlahkan kedua kasus:\n$$\\text{Total} = 20 + 32 = 52$$\n\n**Jawaban:** Banyaknya bilangan genap yang dapat dibentuk adalah 52 bilangan (Opsi A)."
        },
        {
          "id": "sma12-b3-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dari 8 pria dan 6 wanita akan dibentuk panitia yang beranggotakan 5 orang dengan syarat tepat terdiri dari 3 pria dan 2 wanita. Banyaknya cara pemilihan panitia tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "720 cara"
            },
            {
              "key": "B",
              "text": "960 cara"
            },
            {
              "key": "C",
              "text": "640 cara"
            },
            {
              "key": "D",
              "text": "840 cara"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan kombinasi cara memilih kelompok pria dengan kombinasi cara memilih kelompok wanita menggunakan aturan perkalian.",
          "bestSolution": "**Diketahui:**\n- Terdapat 8 pria dan 6 wanita.\n- Akan dibentuk panitia beranggotakan 5 orang dengan syarat tepat 3 pria dan 2 wanita.\n\n**Ditanya:** Banyak cara pemilihan panitia.\n\n**Langkah Penyelesaian:**\n1. Banyak cara memilih 3 pria dari 8 pria:\n$$C(8, 3) = \\frac{8!}{3! \\cdot 5!} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$$\n2. Banyak cara memilih 2 wanita dari 6 wanita:\n$$C(6, 2) = \\frac{6!}{2! \\cdot 4!} = \\frac{6 \\times 5}{2 \\times 1} = 15$$\n3. Gunakan aturan perkalian karena kedua pemilihan dilakukan bersamaan:\n$$C(8, 3) \\times C(6, 2) = 56 \\times 15 = 840$$\n\n**Jawaban:** Banyaknya cara pemilihan panitia tersebut adalah 840 cara (Opsi D)."
        },
        {
          "id": "sma12-b3-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Koefisien suku $x^3$ pada ekspansi binomial $(2x - 3)^5$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "-720"
            },
            {
              "key": "B",
              "text": "1.080"
            },
            {
              "key": "C",
              "text": "720"
            },
            {
              "key": "D",
              "text": "-1.080"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus suku ke-$(k+1)$ pada ekspansi binomial $(a + b)^n$, yakni $T_{k+1} = \\binom{n}{k} a^{n - k} b^k$.",
          "bestSolution": "**Diketahui:**\n- Ekspansi binomial $(2x - 3)^5$.\n- Dicari koefisien suku yang memuat $x^3$.\n\n**Ditanya:** Koefisien suku $x^3$ pada ekspansi tersebut.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus suku umum ekspansi binomial $(a + b)^n$:\n$$T_{k+1} = C(n, k) \\cdot a^{n-k} \\cdot b^k$$\ndengan $n = 5$, $a = 2x$, dan $b = -3$.\n2. Agar memuat $x^3$, pangkat $(2x)^{5-k}$ harus menghasilkan $x^3$, sehingga $5 - k = 3$ dan $k = 2$.\n3. Substitusikan $k = 2$:\n$$T_3 = C(5, 2)(2x)^{5-2}(-3)^2 = 10 \\cdot (2x)^3 \\cdot 9$$\n$$T_3 = 10 \\cdot 8x^3 \\cdot 9 = 720x^3$$\nJadi koefisien suku $x^3$ adalah 720.\n\n**Jawaban:** Koefisien suku $x^3$ pada ekspansi $(2x - 3)^5$ adalah 720 (Opsi C)."
        },
        {
          "id": "sma12-b3-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Berapa banyak diagonal yang dimiliki oleh suatu poligon beraturan bersisi 12 (dodecagon)?",
          "options": [
            {
              "key": "A",
              "text": "66 diagonal"
            },
            {
              "key": "B",
              "text": "48 diagonal"
            },
            {
              "key": "C",
              "text": "60 diagonal"
            },
            {
              "key": "D",
              "text": "54 diagonal"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus jumlah diagonal poligon beraturan bersisi n: D = n(n - 3) / 2.",
          "bestSolution": "**Diketahui:**\n- Suatu poligon beraturan memiliki $n = 12$ sisi (dodecagon).\n\n**Ditanya:** Banyak diagonal yang dimiliki poligon tersebut.\n\n**Langkah Penyelesaian:**\n1. Setiap titik sudut dapat dihubungkan ke beberapa titik sudut lain. Dari $n$ titik sudut, setiap titik terhubung ke $n - 3$ titik lain melalui diagonal karena 2 titik terdekat merupakan sisi dan 1 titik adalah dirinya sendiri. Karena setiap diagonal dihitung dua kali (dari kedua ujungnya), gunakan rumus:\n$$D = \\frac{n(n - 3)}{2}$$\n2. Substitusikan $n = 12$:\n$$D = \\frac{12(12 - 3)}{2} = \\frac{12 \\times 9}{2}$$\n3. Hitung hasilnya:\n$$D = \\frac{108}{2} = 54$$\n\n**Jawaban:** Banyak diagonal yang dimiliki dodecagon adalah 54 diagonal (Opsi D)."
        }
      ]
    },
    {
      "id": "sma12-bab4-peluang",
      "title": "Bab 4: Peluang",
      "track": "LANJUT",
      "trackLabel": "Matematika Tingkat Lanjut (Pilihan)",
      "summary": {
        "overview": "Ketidakpastian adalah bagian tak terpisahkan dari realitas kehidupan. Perusahaan asuransi jiwa memprediksi klaim nasabah, BMKG meramalkan persentase probabilitas terjadinya hujan badai, dokter ahli genetika menghitung peluang pewarisan sifat penyakit bawaan pada janin, serta investor pasar modal memperhitungkan risiko portofolio saham, seluruhnya bertumpu pada landasan kokoh Teori Peluang (Probability Theory).\n\nBerawal dari kajian analisis permainan peluang oleh Blaise Pascal dan Pierre de Fermat pada abad ke-17, teori peluang bertransformasi menjadi disiplin matematika formal yang menguantifikasi ketidakpastian. Peluang klasik mendefinisikan kemungkinan terjadinya suatu peristiwa sebagai rasio jumlah titik sampel yang diinginkan terhadap seluruh ruang sampel yang mungkin. Namun dalam fenomena kehidupan nyata, kejadian majemuk kerap kali saling berinteraksi, baik secara bebas, saling meniadakan, maupun terikat oleh kondisi prasyarat tertentu.\n\nBab ini menuntun siswa memahami spektrum penuh teori peluang kejadian majemuk: (1) Menentukan ruang sampel percobaan melalui kombinatorika; (2) Membedakan secara tajam kejadian saling lepas ($A \\cap B = \\emptyset$) dan tidak saling lepas; (3) Menganalisis kejadian saling bebas di mana terjadinya peristiwa pertama tidak memengaruhi peluang peristiwa kedua; serta (4) Menguasai konsep Peluang Bersyarat $P(A|B)$ dan Teorema Peluang Total, yang merupakan landasan matematika di balik algoritma klasifikasi Naive Bayes dalam teknologi kecerdasan buatan.",
        "coreConcepts": [
          "Ruang Sampel ($S$) dan Peluang Teoritik: Ruang sampel $S$ adalah himpunan semua hasil yang mungkin dari suatu percobaan acak. Peluang terjadinya peristiwa $A$ adalah $P(A) = \\frac{n(A)}{n(S)}$, dengan rentang nilai aksiomatis $0 \\le P(A) \\le 1$. Nilai $P(A)=0$ menyatakan kemustahilan dan $P(A)=1$ menyatakan kepastian.",
          "Komplemen Suatu Kejadian ($A'$ atau $A^c$): Peluang tidak terjadinya peristiwa $A$: $P(A') = 1 - P(A)$.",
          "Peluang Kejadian Majemuk Saling Lepas: Dua kejadian $A$ dan $B$ dikatakan saling lepas (mutually exclusive) jika keduanya tidak mungkin terjadi secara bersamaan ($A \\cap B = \\emptyset$). Rumus: $P(A \\cup B) = P(A) + P(B)$.",
          "Peluang Kejadian Tidak Saling Lepas: Jika $A$ dan $B$ dapat terjadi bersamaan ($A \\cap B \\neq \\emptyset$): $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$. Pengurangan irisan mencegah perhitungan ganda.",
          "Kejadian Saling Bebas (Independen): Terjadinya peristiwa $A$ sama sekali tidak memengaruhi probabilitas terjadinya peristiwa $B$. Rumus perkalian peluang: $P(A \\cap B) = P(A) \\cdot P(B)$. Contoh: melempar dua dadu secara bersamaan atau melempar koin dan dadu.",
          "Peluang Bersyarat (Conditional Probability): Peluang terjadinya kejadian $A$ dengan syarat kejadian $B$ telah terjadi terlebih dahulu. Didefinisikan secara formal: $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$ dengan syarat $P(B) > 0$. Dari hubungan ini diturunkan aturan perkalian berurutan: $P(A \\cap B) = P(B) \\cdot P(A|B)$."
        ],
        "workedExamples": [
          {
            "title": "Peluang Dua Kejadian Tidak Saling Lepas pada Kartu Bridge",
            "problem": "Dari satu set kartu remi (bridge) standar lengkap tanpa joker (52 kartu), diambil satu kartu secara acak. Berapakah peluang terambilnya kartu bernomor As atau kartu bergambar Hati (Heart)?",
            "solution": "Langkah 1: Tentukan ruang sampel dan masing-masing kejadian:\n- Total ruang sampel: $n(S) = 52$\n- Kejadian $A$ (kartu As): ada 4 kartu As $\\implies n(A) = 4$\n- Kejadian $B$ (kartu Hati): ada 13 kartu Hati $\\implies n(B) = 13$\n\nLangkah 2: Periksa apakah ada kartu yang memenuhi kedua kriteria (irisan):\nTerdapat 1 buah kartu yang sekaligus berupa kartu As dan bergambar Hati, yaitu kartu As Hati $\\implies n(A \\cap B) = 1$.\n\nLangkah 3: Terapkan rumus peluang gabungan dua kejadian tidak saling lepas:\n$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$\n$$P(A \\cup B) = \\frac{4}{52} + \\frac{13}{52} - \\frac{1}{52} = \\frac{4 + 13 - 1}{52} = \\frac{16}{52}$$\n\nLangkah 4: Sederhanakan pecahan:\n$$P(A \\cup B) = \\frac{16 : 4}{52 : 4} = \\frac{4}{13}$$\nJadi, peluang terambilnya kartu As atau kartu Hati adalah **$\\frac{4}{13}$**."
          },
          {
            "title": "Kalkulasi Peluang Bersyarat Pengambilan Tanpa Pengembalian",
            "problem": "Sebuah kotak berisi 5 bola merah dan 3 bola biru. Dua bola diambil satu per satu secara acak tanpa pengembalian bola pertama ke dalam kotak. Berapakah peluang terambilnya bola pertama merah dan bola kedua biru?",
            "solution": "Langkah 1: Menghitung peluang terambilnya bola pertama merah ($M_1$):\nTotal bola awal: $5 + 3 = 8$ bola.\n$$P(M_1) = \\frac{5}{8}$$\n\nLangkah 2: Menghitung peluang bersyarat terambil bola kedua biru ($B_2 | M_1$):\nKarena bola pertama berwarna merah tidak dikembalikan, maka sisa bola dalam kotak menjadi 7 bola, dengan komposisi: 4 bola merah dan 3 bola biru.\n$$P(B_2 | M_1) = \\frac{3}{7}$$\n\nLangkah 3: Terapkan aturan perkalian peluang bersyarat:\n$$P(M_1 \\cap B_2) = P(M_1) \\times P(B_2 | M_1) = \\frac{5}{8} \\times \\frac{3}{7} = \\frac{15}{56}$$\nJadi, peluang terambilnya bola pertama merah dan bola kedua biru adalah **$\\frac{15}{56}$**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Peluang Teoritik Dasar",
            "formula": "P(A) = \\frac{n(A)}{n(S)} \\quad (0 \\le P(A) \\le 1)"
          },
          {
            "label": "Komplemen Kejadian",
            "formula": "P(A') = 1 - P(A)"
          },
          {
            "label": "Peluang Kejadian Saling Lepas",
            "formula": "P(A \\cup B) = P(A) + P(B) \\quad (A \\cap B = \\emptyset)"
          },
          {
            "label": "Peluang Tidak Saling Lepas",
            "formula": "P(A \\cup B) = P(A) + P(B) - P(A \\cap B)"
          },
          {
            "label": "Kejadian Saling Bebas",
            "formula": "P(A \\cap B) = P(A) \\cdot P(B)"
          },
          {
            "label": "Peluang Bersyarat",
            "formula": "P(A|B) = \\frac{P(A \\cap B)}{P(B)} \\quad (P(B) > 0)"
          }
        ],
        "misconceptions": [
          "Menyamakan konsep 'Saling Lepas' dengan 'Saling Bebas'. Saling lepas berarti kedua kejadian tidak bisa terjadi bersamaan ($P(A \\cap B) = 0$). Saling bebas berarti terjadinya satu kejadian tidak mengubah nilai peluang kejadian lain ($P(A \\cap B) = P(A) \\cdot P(B)$).",
          "Lupa mengurangi nilai irisan $P(A \\cap B)$ pada kejadian yang tidak saling lepas sehingga menghasilkan peluang yang melebihi 1 (mustahil).",
          "Tidak menyesuaikan jumlah ruang sampel pada kasus pengambilan tanpa pengembalian (sampling without replacement)."
        ],
        "tutorTip": "Kunci mengenali kata hubung: Kata 'ATAU' bermakna operasi GABUNGAN (penjumlahan peluang $\\cup$), sedangkan kata 'DAN' bermakna operasi IRISAN (perkalian peluang $\\cap$)."
      },
      "questions": [
        {
          "id": "sma12-b4-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Dua buah dadu bermata enam dilempar bersamaan satu kali. Peluang munculnya jumlah kedua mata dadu sama dengan 7 atau 11 adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{1}{6}$"
            },
            {
              "key": "B",
              "text": "$\\frac{2}{9}$"
            },
            {
              "key": "C",
              "text": "$\\frac{7}{36}$"
            },
            {
              "key": "D",
              "text": "$\\frac{1}{4}$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kedua kejadian saling lepas. Pasangan berjumlah 7 ada 6 cara, berjumlah 11 ada 2 cara. Ruang sampel total adalah 36.",
          "bestSolution": "**Diketahui:**\n- Dua dadu bermata enam dilempar bersamaan, sehingga banyak ruang sampel $n(S) = 6 \\times 6 = 36$.\n- Kejadian $A$: jumlah mata dadu 7.\n- Kejadian $B$: jumlah mata dadu 11.\n\n**Ditanya:** Peluang muncul jumlah mata dadu 7 atau 11, yaitu $P(A \\cup B)$.\n\n**Langkah Penyelesaian:**\n1. Daftar pasangan mata dadu yang berjumlah 7:\n$$A = \\{(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\\}$$\nBanyaknya $n(A) = 6$, sehingga $P(A) = \\frac{6}{36}$.\n2. Daftar pasangan mata dadu yang berjumlah 11:\n$$B = \\{(5,6),(6,5)\\}$$\nBanyaknya $n(B) = 2$, sehingga $P(B) = \\frac{2}{36}$.\n3. Kejadian jumlah 7 dan jumlah 11 tidak dapat terjadi bersamaan (saling lepas), maka $P(A \\cap B) = 0$ dan:\n$$P(A \\cup B) = P(A) + P(B) = \\frac{6}{36} + \\frac{2}{36} = \\frac{8}{36} = \\frac{2}{9}$$\n\n**Jawaban:** Peluang muncul jumlah mata dadu 7 atau 11 adalah $\\frac{2}{9}$ (Opsi B)."
        },
        {
          "id": "sma12-b4-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Sebuah koin logam dan sebuah dadu bersisi enam dilempar secara bersamaan. Peluang munculnya sisi Angka pada koin dan mata dadu faktor dari 6 adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{1}{3}$"
            },
            {
              "key": "B",
              "text": "$\\frac{1}{2}$"
            },
            {
              "key": "C",
              "text": "$\\frac{1}{4}$"
            },
            {
              "key": "D",
              "text": "$\\frac{1}{6}$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kedua kejadian saling bebas: kalikan peluang muncul Angka dengan peluang muncul mata dadu faktor dari 6 $\\{1, 2, 3, 6\\}$.",
          "bestSolution": "**Diketahui:**\n- Sebuah koin dan sebuah dadu dilempar bersamaan.\n- Kejadian $A$: muncul sisi Angka pada koin.\n- Kejadian $B$: muncul mata dadu faktor dari 6, yaitu $\\{1, 2, 3, 6\\}$.\n\n**Ditanya:** Peluang muncul Angka pada koin dan mata dadu faktor dari 6, yaitu $P(A \\cap B)$.\n\n**Langkah Penyelesaian:**\n1. Peluang muncul Angka pada koin:\n$$P(A) = \\frac{1}{2}$$\n2. Faktor dari 6 pada dadu ada 4, yaitu 1, 2, 3, dan 6, dari total 6 mata dadu:\n$$P(B) = \\frac{4}{6} = \\frac{2}{3}$$\n3. Pelemparan koin dan dadu saling bebas, sehingga peluang irisannya adalah hasil kali kedua peluang:\n$$P(A \\cap B) = P(A) \\times P(B) = \\frac{1}{2} \\times \\frac{2}{3} = \\frac{2}{6} = \\frac{1}{3}$$\n\n**Jawaban:** Peluang muncul sisi Angka pada koin dan mata dadu faktor dari 6 adalah $\\frac{1}{3}$ (Opsi A)."
        },
        {
          "id": "sma12-b4-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dalam sebuah kelompok belajar terdiri dari 30 siswa, 18 siswa gemar matematika, 15 siswa gemar fisika, dan 8 siswa gemar kedua-duanya. Jika seorang siswa dipilih secara acak, peluang siswa tersebut gemar matematika atau fisika adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{11}{15}$"
            },
            {
              "key": "B",
              "text": "$\\frac{5}{6}$"
            },
            {
              "key": "C",
              "text": "$\\frac{23}{30}$"
            },
            {
              "key": "D",
              "text": "$\\frac{4}{5}$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus peluang gabungan dua kejadian: $P(M \\cup F) = P(M) + P(F) - P(M \\cap F)$.",
          "bestSolution": "**Diketahui:**\n- Banyak siswa $n(S) = 30$.\n- Gemar matematika: $n(M) = 18$.\n- Gemar fisika: $n(F) = 15$.\n- Gemar keduanya: $n(M \\cap F) = 8$.\n\n**Ditanya:** Peluang seorang siswa yang dipilih acak gemar matematika atau fisika, yaitu $P(M \\cup F)$.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak siswa yang gemar matematika atau fisika dengan rumus gabungan dua himpunan:\n$$n(M \\cup F) = n(M) + n(F) - n(M \\cap F)$$\n2. Substitusikan data yang diketahui:\n$$n(M \\cup F) = 18 + 15 - 8 = 25$$\n3. Bagi banyak siswa pada gabungan dengan seluruh siswa untuk memperoleh peluang:\n$$P(M \\cup F) = \\frac{n(M \\cup F)}{n(S)} = \\frac{25}{30} = \\frac{5}{6}$$\n\n**Jawaban:** Peluang siswa tersebut gemar matematika atau fisika adalah $\\frac{5}{6}$ (Opsi B)."
        },
        {
          "id": "sma12-b4-4",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Peluang seorang penembak jitu mengenai target sasaran adalah $0{,}8$. Jika penembak tersebut melepaskan 2 kali tembakan secara independen, peluang tepat satu tembakan mengenai sasaran adalah...",
          "options": [
            {
              "key": "A",
              "text": "$0{,}64$"
            },
            {
              "key": "B",
              "text": "$0{,}16$"
            },
            {
              "key": "C",
              "text": "$0{,}48$"
            },
            {
              "key": "D",
              "text": "$0{,}32$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tepat satu tembakan mengenai sasaran berarti: (Kena pada tembakan 1 DAN Gagal pada tembakan 2) ATAU (Gagal pada tembakan 1 DAN Kena pada tembakan 2).",
          "bestSolution": "**Diketahui:**\n- Peluang mengenai sasaran $P(K) = 0{,}8$.\n- Peluang meleset $P(G) = 1 - 0{,}8 = 0{,}2$.\n- Dua tembakan dilakukan secara independen.\n\n**Ditanya:** Peluang tepat satu tembakan mengenai sasaran.\n\n**Langkah Penyelesaian:**\n1. Kejadian tepat satu kena terdiri atas dua susunan yang saling lepas: kena lalu meleset, atau meleset lalu kena.\n2. Peluang kena tembakan pertama dan meleset tembakan kedua:\n$$P(K_1 \\cap G_2) = P(K) \\times P(G) = 0{,}8 \\times 0{,}2 = 0{,}16$$\n3. Peluang meleset tembakan pertama dan kena tembakan kedua:\n$$P(G_1 \\cap K_2) = P(G) \\times P(K) = 0{,}2 \\times 0{,}8 = 0{,}16$$\n4. Jumlahkan kedua kemungkinan tersebut:\n$$P = 0{,}16 + 0{,}16 = 0{,}32$$\n\n**Jawaban:** Peluang tepat satu tembakan mengenai sasaran adalah $0{,}32$ (Opsi D)."
        },
        {
          "id": "sma12-b4-5",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dalam sebuah kotak terdapat 4 bola kuning dan 6 bola hijau. Dari kotak tersebut diambil 2 bola satu per satu tanpa pengembalian. Peluang terambilnya kedua bola berwarna hijau adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{3}{10}$"
            },
            {
              "key": "B",
              "text": "$\\frac{1}{3}$"
            },
            {
              "key": "C",
              "text": "$\\frac{9}{25}$"
            },
            {
              "key": "D",
              "text": "$\\frac{2}{5}$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Pada pengambilan pertama ada 6 hijau dari 10 bola. Pada pengambilan kedua tersisa 5 hijau dari 9 bola. Kalikan kedua peluang bersyarat tersebut.",
          "bestSolution": "**Diketahui:**\n- Total bola $= 4 + 6 = 10$, terdiri atas 4 bola kuning dan 6 bola hijau.\n- Diambil 2 bola satu per satu tanpa pengembalian.\n\n**Ditanya:** Peluang terambil kedua bola berwarna hijau.\n\n**Langkah Penyelesaian:**\n1. Peluang pengambilan pertama memperoleh bola hijau:\n$$P(H_1) = \\frac{6}{10} = \\frac{3}{5}$$\n2. Karena bola tidak dikembalikan, tersisa 9 bola dengan 5 bola hijau, sehingga peluang pengambilan kedua hijau dengan syarat pertama hijau:\n$$P(H_2 | H_1) = \\frac{5}{9}$$\n3. Kalikan peluang bersyarat tersebut dengan aturan perkalian:\n$$P(H_1 \\cap H_2) = P(H_1) \\times P(H_2 | H_1) = \\frac{3}{5} \\times \\frac{5}{9} = \\frac{15}{45} = \\frac{1}{3}$$\n\n**Jawaban:** Peluang terambilnya kedua bola berwarna hijau adalah $\\frac{1}{3}$ (Opsi B)."
        },
        {
          "id": "sma12-b4-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dua buah dadu dilempar bersamaan satu kali. Peluang munculnya jumlah kedua mata dadu 6 atau 8 adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{1}{4}"
            },
            {
              "key": "B",
              "text": "\\frac{11}{36}"
            },
            {
              "key": "C",
              "text": "\\frac{1}{3}"
            },
            {
              "key": "D",
              "text": "\\frac{5}{18}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Cari banyaknya pasangan dadu yang jumlahnya 6 dan jumlahnya 8, lalu jumlahkan peluangnya karena saling lepas.",
          "bestSolution": "**Diketahui:**\n- Dua dadu dilempar bersamaan, ruang sampel $n(S) = 36$.\n- Kejadian $A$: jumlah mata dadu 6.\n- Kejadian $B$: jumlah mata dadu 8.\n\n**Ditanya:** Peluang muncul jumlah mata dadu 6 atau 8, yaitu $P(A \\cup B)$.\n\n**Langkah Penyelesaian:**\n1. Pasangan dadu berjumlah 6 adalah $(1,5),(2,4),(3,3),(4,2),(5,1)$, sehingga $n(A) = 5$ dan $P(A) = \\frac{5}{36}$.\n2. Pasangan dadu berjumlah 8 adalah $(2,6),(3,5),(4,4),(5,3),(6,2)$, sehingga $n(B) = 5$ dan $P(B) = \\frac{5}{36}$.\n3. Jumlah 6 dan jumlah 8 tidak mungkin muncul bersamaan (saling lepas), maka peluang gabungannya adalah penjumlahan peluang:\n$$P(A \\cup B) = P(A) + P(B) = \\frac{5}{36} + \\frac{5}{36} = \\frac{10}{36} = \\frac{5}{18}$$\n\n**Jawaban:** Peluang muncul jumlah kedua mata dadu 6 atau 8 adalah $\\frac{5}{18}$ (Opsi D)."
        },
        {
          "id": "sma12-b4-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dari satu set kartu bridge (52 kartu), diambil satu kartu secara acak. Peluang terambilnya kartu berwarna merah atau kartu bergambar As adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{1}{2}"
            },
            {
              "key": "B",
              "text": "\\frac{7}{13}"
            },
            {
              "key": "C",
              "text": "\\frac{15}{26}"
            },
            {
              "key": "D",
              "text": "\\frac{8}{13}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus peluang gabungan dua kejadian pada kartu bridge: merah (26), As (4), dan As merah (2).",
          "bestSolution": "**Diketahui:**\n- Satu set kartu bridge berjumlah 52 kartu.\n- Kartu merah berjumlah 26.\n- Kartu As berjumlah 4.\n- Kartu As berwarna merah berjumlah 2.\n\n**Ditanya:** Peluang terambil kartu merah atau kartu As.\n\n**Langkah Penyelesaian:**\n1. Hitung peluang masing-masing kejadian:\n$$P(M) = \\frac{26}{52}, \\quad P(A) = \\frac{4}{52}$$\n2. Irisan kedua kejadian adalah kartu As merah, dengan peluang:\n$$P(M \\cap A) = \\frac{2}{52}$$\n3. Gunakan aturan peluang gabungan dua kejadian:\n$$P(M \\cup A) = P(M) + P(A) - P(M \\cap A) = \\frac{26}{52} + \\frac{4}{52} - \\frac{2}{52} = \\frac{28}{52} = \\frac{7}{13}$$\n\n**Jawaban:** Peluang terambil kartu berwarna merah atau kartu bergambar As adalah $\\frac{7}{13}$ (Opsi B)."
        },
        {
          "id": "sma12-b4-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dua kejadian $A$ dan $B$ saling bebas. Jika $P(A) = 0{,}4$ dan $P(B) = 0{,}5$, maka nilai $P(A \\cap B)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "0,9"
            },
            {
              "key": "B",
              "text": "0,1"
            },
            {
              "key": "C",
              "text": "0,45"
            },
            {
              "key": "D",
              "text": "0,2"
            }
          ],
          "correctAnswer": "D",
          "hint": "Untuk dua kejadian saling bebas, peluang irisannya adalah hasil kali kedua peluang kejadian tersebut: $P(A \\cap B) = P(A) \\times P(B)$.",
          "bestSolution": "**Diketahui:**\n- Kejadian $A$ dan $B$ saling bebas.\n- $P(A) = 0{,}4$.\n- $P(B) = 0{,}5$.\n\n**Ditanya:** Nilai $P(A \\cap B)$.\n\n**Langkah Penyelesaian:**\n1. Dua kejadian saling bebas berarti terjadinya salah satu kejadian tidak memengaruhi peluang kejadian lainnya, sehingga berlaku:\n$$P(A \\cap B) = P(A) \\times P(B)$$\n2. Substitusikan nilai peluang yang diketahui lalu hitung hasil kalinya:\n$$P(A \\cap B) = 0{,}4 \\times 0{,}5 = 0{,}2$$\n\n**Jawaban:** Nilai $P(A \\cap B)$ adalah $0{,}2$ (Opsi D)."
        },
        {
          "id": "sma12-b4-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah kantong berisi 4 bola merah dan 6 bola putih. Diambil 2 bola satu per satu tanpa pengembalian. Peluang kedua bola yang terambil berwarna merah adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{4}{25}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{6}"
            },
            {
              "key": "C",
              "text": "\\frac{2}{15}"
            },
            {
              "key": "D",
              "text": "\\frac{3}{20}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan aturan perkalian peluang untuk pengambilan tanpa pengembalian: peluang merah pertama dikali peluang merah kedua dengan sisa bola berkurang.",
          "bestSolution": "**Diketahui:**\n- Total bola $= 4 + 6 = 10$, terdiri atas 4 bola merah dan 6 bola putih.\n- Diambil 2 bola satu per satu tanpa pengembalian.\n\n**Ditanya:** Peluang kedua bola yang terambil berwarna merah.\n\n**Langkah Penyelesaian:**\n1. Peluang bola pertama merah:\n$$P(M_1) = \\frac{4}{10}$$\n2. Setelah satu bola merah diambil tanpa pengembalian, tersisa 9 bola dengan 3 bola merah, sehingga:\n$$P(M_2 | M_1) = \\frac{3}{9}$$\n3. Peluang kedua bola merah adalah hasil kali kedua peluang tersebut:\n$$P(M_1 \\cap M_2) = \\frac{4}{10} \\times \\frac{3}{9} = \\frac{12}{90} = \\frac{2}{15}$$\n\n**Jawaban:** Peluang kedua bola yang terambil berwarna merah adalah $\\frac{2}{15}$ (Opsi C)."
        },
        {
          "id": "sma12-b4-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Peluang seorang siswa lulus ujian matematika adalah 0,8 dan peluang lulus fisika adalah 0,7. Jika kelulusan kedua mata pelajaran saling bebas, peluang siswa tersebut lulus matematika tetapi tidak lulus fisika adalah...",
          "options": [
            {
              "key": "A",
              "text": "0,56"
            },
            {
              "key": "B",
              "text": "0,14"
            },
            {
              "key": "C",
              "text": "0,06"
            },
            {
              "key": "D",
              "text": "0,24"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan peluang lulus matematika dengan peluang tidak lulus fisika ($1 - 0{,}7$).",
          "bestSolution": "**Diketahui:**\n- Peluang lulus matematika $P(M) = 0{,}8$.\n- Peluang lulus fisika $P(F) = 0{,}7$.\n- Kelulusan kedua mata pelajaran saling bebas.\n\n**Ditanya:** Peluang lulus matematika tetapi tidak lulus fisika, yaitu $P(M \\cap F^c)$.\n\n**Langkah Penyelesaian:**\n1. Hitung peluang tidak lulus fisika:\n$$P(F^c) = 1 - P(F) = 1 - 0{,}7 = 0{,}3$$\n2. Karena kedua kejadian saling bebas, peluang lulus matematika dan tidak lulus fisika adalah hasil kali peluangnya:\n$$P(M \\cap F^c) = P(M) \\times P(F^c) = 0{,}8 \\times 0{,}3 = 0{,}24$$\n\n**Jawaban:** Peluang siswa lulus matematika tetapi tidak lulus fisika adalah $0{,}24$ (Opsi D)."
        },
        {
          "id": "sma12-b4-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dalam sebuah kotak terdapat 5 kelereng merah dan 3 kelereng hijau. Diambil 2 kelereng sekaligus secara acak. Peluang terambil kelereng berbeda warna (1 merah dan 1 hijau) adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{15}{56}"
            },
            {
              "key": "B",
              "text": "\\frac{5}{14}"
            },
            {
              "key": "C",
              "text": "\\frac{15}{28}"
            },
            {
              "key": "D",
              "text": "\\frac{9}{28}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan kombinasi untuk menghitung cara mengambil 1 merah dan 1 hijau dibagi kombinasi total pengambilan 2 kelereng dari 8.",
          "bestSolution": "**Diketahui:**\n- 5 kelereng merah dan 3 kelereng hijau, total 8 kelereng.\n- Diambil 2 kelereng sekaligus secara acak.\n- Kasus yang diinginkan: 1 merah dan 1 hijau.\n\n**Ditanya:** Peluang terambil kelereng berbeda warna.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak cara mengambil 1 merah dan 1 hijau dengan kombinasi:\n$$n(A) = C(5,1) \\times C(3,1) = 5 \\times 3 = 15$$\n2. Hitung banyak cara mengambil 2 kelereng dari total 8 kelereng:\n$$n(S) = C(8,2) = \\frac{8 \\times 7}{2 \\times 1} = 28$$\n3. Bagi banyak cara kejadian dengan banyak cara seluruhnya:\n$$P(A) = \\frac{n(A)}{n(S)} = \\frac{15}{28}$$\n\n**Jawaban:** Peluang terambil kelereng berbeda warna adalah $\\frac{15}{28}$ (Opsi C)."
        },
        {
          "id": "sma12-b4-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Peluang bersyarat $P(A|B)$ didefinisikan sebagai...",
          "options": [
            {
              "key": "A",
              "text": "P(A) \\times P(B)"
            },
            {
              "key": "B",
              "text": "P(A) + P(B) - P(A \\cap B)"
            },
            {
              "key": "C",
              "text": "\\frac{P(B)}{P(A)}"
            },
            {
              "key": "D",
              "text": "\\frac{P(A \\cap B)}{P(B)}, \\text{ dengan } P(B) > 0"
            }
          ],
          "correctAnswer": "D",
          "hint": "Ingat definisi formal peluang bersyarat $P(A|B)$.",
          "bestSolution": "**Konsep:** Peluang bersyarat $P(A|B)$ adalah peluang terjadinya kejadian $A$ dengan syarat kejadian $B$ sudah terjadi. Kejadian $B$ menjadi semesta baru sehingga ruang sampelnya menyusut dari $S$ menjadi $B$.\n\n**Analisis:** Karena semesta baru adalah $B$, pembilang yang dihitung adalah bagian $A$ yang sekaligus berada di $B$, yaitu $P(A \\cap B)$, sedangkan penyebutnya adalah peluang semesta baru $P(B)$. Dengan syarat $P(B) > 0$ agar pembagian terdefinisi, definisi formalnya adalah:\n$$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$$\nRumus ini juga dapat ditulis $P(A \\cap B) = P(B) \\times P(A|B)$.\n\n**Jawaban:** Peluang bersyarat $P(A|B)$ didefinisikan sebagai $\\frac{P(A \\cap B)}{P(B)}$ dengan $P(B) > 0$ (Opsi D)."
        },
        {
          "id": "sma12-b4-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah dadu dilempar satu kali. Diketahui mata dadu yang muncul adalah bilangan genap. Peluang bahwa mata dadu yang muncul tersebut adalah bilangan prima adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{1}{2}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{3}"
            },
            {
              "key": "C",
              "text": "\\frac{1}{6}"
            },
            {
              "key": "D",
              "text": "\\frac{2}{3}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Ruang sampel tereduksi adalah bilangan genap $\\{2, 4, 6\\}$, cari berapa banyak yang merupakan bilangan prima.",
          "bestSolution": "**Diketahui:**\n- Sebuah dadu dilempar satu kali, ruang sampel $\\{1,2,3,4,5,6\\}$.\n- Kejadian yang diketahui: mata dadu genap, yaitu $\\{2,4,6\\}$.\n- Kejadian yang ditanyakan: mata dadu prima.\n\n**Ditanya:** Peluang muncul bilangan prima dengan syarat muncul bilangan genap, yaitu $P(\\text{Prima} | \\text{Genap})$.\n\n**Langkah Penyelesaian:**\n1. Ruang sampel tereduksi karena syarat bilangan genap adalah $B = \\{2,4,6\\}$, sehingga $n(B) = 3$.\n2. Bilangan prima di dalam $B$ hanyalah 2 (karena 4 dan 6 bukan prima), sehingga $A \\cap B = \\{2\\}$ dan $n(A \\cap B) = 1$.\n3. Gunakan definisi peluang bersyarat:\n$$P(\\text{Prima} | \\text{Genap}) = \\frac{n(A \\cap B)}{n(B)} = \\frac{1}{3}$$\n\n**Jawaban:** Peluang mata dadu tersebut bilangan prima adalah $\\frac{1}{3}$ (Opsi B)."
        },
        {
          "id": "sma12-b4-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dalam suatu tes medis untuk penyakit langka, 99% orang yang sakit terdeteksi positif (sensitivitas), dan 5% orang yang sehat juga terdeteksi positif (false positive). Tingkat false positive 5% menunjukkan bahwa...",
          "options": [
            {
              "key": "A",
              "text": "5% dari seluruh populasi menderita sakit"
            },
            {
              "key": "B",
              "text": "Tes tersebut gagal mendeteksi 5% orang sakit"
            },
            {
              "key": "C",
              "text": "5% dari orang yang sebenarnya sehat mendapatkan hasil tes positif"
            },
            {
              "key": "D",
              "text": "95% orang sehat dipastikan sakit"
            }
          ],
          "correctAnswer": "C",
          "hint": "False positive adalah hasil positif semu pada individu yang sebenarnya sehat/negatif.",
          "bestSolution": "**Konsep:** Dalam tes diagnostik, false positive adalah hasil positif pada orang yang sebenarnya tidak menderita penyakit tersebut (orang sehat). Sensitivitas menyatakan peluang hasil positif pada orang sakit.\n\n**Analisis:** Diketahui 99% orang sakit terdeteksi positif (sensitivitas) dan 5% orang sehat terdeteksi positif. Angka 5% tersebut dihitung dari kelompok orang sehat, bukan dari seluruh populasi dan bukan dari orang sakit. Artinya, dari setiap 100 orang yang sebenarnya sehat, sekitar 5 orang tetap mendapat hasil positif. Ini berbeda dari sensitivitas yang mengukur kemampuan tes menemukan orang sakit.\n\n**Jawaban:** Tingkat false positive 5% menunjukkan bahwa 5% dari orang yang sebenarnya sehat mendapatkan hasil tes positif (Opsi C)."
        },
        {
          "id": "sma12-b4-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah kotak berisi 10 bola: 6 putih dan 4 hitam. Tiga bola diambil sekaligus secara acak. Peluang terambil minimal 1 bola hitam adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{5}{6}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{6}"
            },
            {
              "key": "C",
              "text": "\\frac{4}{5}"
            },
            {
              "key": "D",
              "text": "\\frac{29}{30}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan peluang komplemen: $1 - \\text{peluang terambil 0 bola hitam (semuanya putih)}$.",
          "bestSolution": "**Diketahui:**\n- Kotak berisi 10 bola: 6 putih dan 4 hitam.\n- Diambil 3 bola sekaligus secara acak.\n- Kejadian yang diminta: minimal 1 bola hitam.\n\n**Ditanya:** Peluang terambil minimal 1 bola hitam.\n\n**Langkah Penyelesaian:**\n1. Gunakan peluang komplemen: minimal 1 hitam sama dengan $1 - P(\\text{tidak ada hitam})$, yaitu semua yang terambil berwarna putih.\n2. Hitung banyak cara mengambil 3 bola putih dari 6 bola putih:\n$$n(\\text{putih}) = C(6,3) = \\frac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = 20$$\n3. Hitung banyak cara mengambil 3 bola dari 10 bola:\n$$n(S) = C(10,3) = \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = 120$$\n4. Hitung peluang komplemennya lalu kurangkan dari 1:\n$$P = 1 - \\frac{20}{120} = 1 - \\frac{1}{6} = \\frac{5}{6}$$\n\n**Jawaban:** Peluang terambil minimal 1 bola hitam adalah $\\frac{5}{6}$ (Opsi A)."
        },
        {
          "id": "sma12-b4-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Di sebuah kota, 60% penduduk membaca koran A, 40% membaca koran B, dan 25% membaca keduanya. Jika seorang penduduk dipilih acak dan ia diketahui membaca koran B, berapakah peluang ia juga membaca koran A?",
          "options": [
            {
              "key": "A",
              "text": "\\frac{5}{8}"
            },
            {
              "key": "B",
              "text": "\\frac{2}{5}"
            },
            {
              "key": "C",
              "text": "\\frac{1}{2}"
            },
            {
              "key": "D",
              "text": "\\frac{3}{5}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus peluang bersyarat $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$.",
          "bestSolution": "**Diketahui:**\n- $P(A) = 60\\% = 0{,}60$ penduduk membaca koran A.\n- $P(B) = 40\\% = 0{,}40$ penduduk membaca koran B.\n- $P(A \\cap B) = 25\\% = 0{,}25$ penduduk membaca keduanya.\n\n**Ditanya:** Peluang seorang penduduk membaca koran A dengan syarat ia membaca koran B, yaitu $P(A|B)$.\n\n**Langkah Penyelesaian:**\n1. Karena diketahui penduduk tersebut membaca koran B, ruang sampelnya adalah pembaca koran B dengan peluang $P(B) = 0{,}40$.\n2. Bagian dari $B$ yang juga membaca A adalah irisannya, $P(A \\cap B) = 0{,}25$.\n3. Gunakan rumus peluang bersyarat:\n$$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0{,}25}{0{,}40} = \\frac{25}{40} = \\frac{5}{8}$$\n\n**Jawaban:** Peluang ia juga membaca koran A adalah $\\frac{5}{8}$ (Opsi A)."
        },
        {
          "id": "sma12-b4-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua buah mesin A dan B memproduksi komponen. Mesin A memproduksi 60% dan Mesin B memproduksi 40% dari total komponen. Persentase produk cacat dari mesin A adalah 2% dan dari mesin B adalah 4%. Jika diambil satu produk acak dan ternyata cacat, peluang produk tersebut berasal dari mesin A adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{4}{7}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{2}"
            },
            {
              "key": "C",
              "text": "\\frac{3}{7}"
            },
            {
              "key": "D",
              "text": "\\frac{2}{5}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan Teorema Bayes untuk menghitung $P(\\text{Mesin A} | \\text{Cacat})$.",
          "bestSolution": "**Diketahui:**\n- Mesin A memproduksi 60% komponen: $P(A) = 0{,}6$.\n- Mesin B memproduksi 40% komponen: $P(B) = 0{,}4$.\n- Peluang cacat dari mesin A: $P(C|A) = 2\\% = 0{,}02$.\n- Peluang cacat dari mesin B: $P(C|B) = 4\\% = 0{,}04$.\n\n**Ditanya:** Peluang produk cacat berasal dari mesin A, yaitu $P(A|C)$.\n\n**Langkah Penyelesaian:**\n1. Hitung peluang produk cacat dari masing-masing mesin:\n$$P(A \\cap C) = P(A) \\times P(C|A) = 0{,}6 \\times 0{,}02 = 0{,}012$$\n$$P(B \\cap C) = P(B) \\times P(C|B) = 0{,}4 \\times 0{,}04 = 0{,}016$$\n2. Hitung peluang total produk cacat:\n$$P(C) = P(A \\cap C) + P(B \\cap C) = 0{,}012 + 0{,}016 = 0{,}028$$\n3. Gunakan Teorema Bayes untuk menghitung peluang bersyarat:\n$$P(A|C) = \\frac{P(A \\cap C)}{P(C)} = \\frac{0{,}012}{0{,}028} = \\frac{12}{28} = \\frac{3}{7}$$\n\n**Jawaban:** Peluang produk cacat tersebut berasal dari mesin A adalah $\\frac{3}{7}$ (Opsi C)."
        },
        {
          "id": "sma12-b4-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah koin tak seimbang memiliki peluang muncul Gambar dua kali peluang muncul Angka ($P(G) = 2P(A)$). Jika koin tersebut dilempar 3 kali, peluang muncul tepat 2 Gambar adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{4}{9}"
            },
            {
              "key": "B",
              "text": "\\frac{8}{27}"
            },
            {
              "key": "C",
              "text": "\\frac{12}{27}"
            },
            {
              "key": "D",
              "text": "\\frac{1}{3}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan dulu $P(A) = \\frac{1}{3}$ dan $P(G) = \\frac{2}{3}$, lalu gunakan distribusi binomial untuk 3 lemparan dengan 2 sukses (Gambar).",
          "bestSolution": "**Diketahui:**\n- Koin tak seimbang dengan $P(G) = 2P(A)$.\n- Peluang total harus sama dengan 1: $P(A) + P(G) = 1$.\n- Koin dilempar 3 kali secara independen.\n\n**Ditanya:** Peluang muncul tepat 2 Gambar.\n\n**Langkah Penyelesaian:**\n1. Tentukan peluang masing-masing sisi dengan substitusi $P(G) = 2P(A)$:\n$$P(A) + 2P(A) = 1 \\implies 3P(A) = 1 \\implies P(A) = \\frac{1}{3}, \\quad P(G) = \\frac{2}{3}$$\n2. Untuk 3 lemparan dan tepat 2 Gambar, gunakan distribusi binomial dengan banyak susunan $C(3,2) = 3$:\n$$P = C(3,2) \\times \\left(\\frac{2}{3}\\right)^2 \\times \\left(\\frac{1}{3}\\right)^1$$\n3. Hitung hasilnya:\n$$P = 3 \\times \\frac{4}{9} \\times \\frac{1}{3} = \\frac{12}{27} = \\frac{4}{9}$$\n\n**Jawaban:** Peluang muncul tepat 2 Gambar adalah $\\frac{4}{9}$ (Opsi A)."
        },
        {
          "id": "sma12-b4-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dalam suatu permainan, peluang pemain A menang atas B dalam satu set adalah 0,6. Pertandingan dimenangkan oleh pemain yang pertama kali memenangkan 2 set. Peluang pemain A memenangkan pertandingan adalah...",
          "options": [
            {
              "key": "A",
              "text": "0,600"
            },
            {
              "key": "B",
              "text": "0,720"
            },
            {
              "key": "C",
              "text": "0,648"
            },
            {
              "key": "D",
              "text": "0,576"
            }
          ],
          "correctAnswer": "C",
          "hint": "Jumlahkan peluang kemenangan A dalam 2 set langsung (2-0) dan kemenangan dalam 3 set (2-1).",
          "bestSolution": "**Diketahui:**\n- Peluang A menang dalam satu set: $P(M) = 0{,}6$.\n- Peluang A kalah dalam satu set: $P(K) = 1 - 0{,}6 = 0{,}4$.\n- Pertandingan dimenangkan pemain yang lebih dahulu mencapai 2 set kemenangan.\n\n**Ditanya:** Peluang pemain A memenangkan pertandingan.\n\n**Langkah Penyelesaian:**\n1. A menang 2-0 berarti menang dua set langsung:\n$$P(2\\text{-}0) = 0{,}6 \\times 0{,}6 = 0{,}36$$\n2. A menang 2-1 berarti dua set pertama terbagi 1-1, lalu A menang pada set ketiga. Ada 2 urutan (M-K-M atau K-M-M):\n$$P(2\\text{-}1) = 2 \\times (0{,}6 \\times 0{,}4 \\times 0{,}6) = 2 \\times 0{,}144 = 0{,}288$$\n3. Jumlahkan kedua kemungkinan yang saling lepas:\n$$P(\\text{A menang}) = 0{,}36 + 0{,}288 = 0{,}648$$\n\n**Jawaban:** Peluang pemain A memenangkan pertandingan adalah $0{,}648$ (Opsi C)."
        },
        {
          "id": "sma12-b4-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Lima orang berbelanja di toko dan masing-masing membawa payung. Saat pulang karena hujan reda, mereka mengambil payung secara acak. Peluang bahwa tidak ada seorang pun yang mengambil payungnya sendiri (derangement $D_5$) adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{44}{120} = \\frac{11}{30}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{3}"
            },
            {
              "key": "C",
              "text": "\\frac{2}{5}"
            },
            {
              "key": "D",
              "text": "\\frac{9}{24}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus derangement $D_n = n!\\sum_{k=0}^{n}\\frac{(-1)^k}{k!}$ untuk menghitung banyak susunan acak tanpa titik tetap, lalu bagi dengan $n!$.",
          "bestSolution": "**Diketahui:**\n- Lima orang masing-masing membawa satu payung, sehingga total ada 5 payung.\n- Mereka mengambil payung secara acak, sehingga banyak seluruh susunan pengambilan adalah $5! = 120$.\n- Kasus yang diminta adalah derangement $D_5$, yaitu susunan tanpa seorang pun mengambil payungnya sendiri.\n\n**Ditanya:** Peluang tidak ada seorang pun yang mengambil payungnya sendiri, yaitu $\\frac{D_5}{5!}$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus derangement:\n$$D_n = n! \\sum_{k=0}^{n} \\frac{(-1)^k}{k!}$$\n2. Substitusikan $n = 5$:\n$$D_5 = 5! \\left(1 - 1 + \\frac{1}{2!} - \\frac{1}{3!} + \\frac{1}{4!} - \\frac{1}{5!}\\right)$$\n3. Hitung suku demi suku:\n$$D_5 = 120 \\left(\\frac{1}{2} - \\frac{1}{6} + \\frac{1}{24} - \\frac{1}{120}\\right) = 60 - 20 + 5 - 1 = 44$$\n4. Bagi banyak susunan derangement dengan seluruh susunan:\n$$P = \\frac{D_5}{5!} = \\frac{44}{120} = \\frac{11}{30}$$\n\n**Jawaban:** Peluang tidak ada seorang pun yang mengambil payungnya sendiri adalah $\\frac{44}{120} = \\frac{11}{30}$ (Opsi A)."
        }
      ]
    },
    {
      "id": "sma12-bab5-statistika-inferensi",
      "title": "Bab 5: Statistika Inferensi",
      "track": "LANJUT",
      "trackLabel": "Matematika Tingkat Lanjut (Pilihan)",
      "summary": {
        "overview": "Statistika inferensi adalah cabang statistika yang memungkinkan kita menarik kesimpulan tentang populasi berdasarkan data dari sampel yang lebih kecil. Ini adalah fondasi dari riset ilmiah, survei opini publik, uji kualitas produk industri, dan pengambilan keputusan berbasis data.\n\nDua konsep inti statistika inferensi yang dipelajari di kelas 12 adalah: (1) **Estimasi** — menaksir parameter populasi (rata-rata, proporsi) dari statistik sampel dengan tingkat kepercayaan tertentu; dan (2) **Distribusi Data** — memahami distribusi frekuensi dan ukuran penyebaran data seperti varians dan simpangan baku yang menjadi dasar pengambilan keputusan statistik.",
        "coreConcepts": [
          "Populasi dan Sampel: Populasi adalah keseluruhan objek yang diteliti; sampel adalah sebagian dari populasi. Statistik sampel (misal: $\\bar{x}$, $s$) digunakan untuk mengestimasi parameter populasi ($\\mu$, $\\sigma$).",
          "Rata-rata (Mean): $\\bar{x} = \\frac{\\sum x_i}{n}$ untuk data tunggal, atau $\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i}$ untuk data berkelompok.",
          "Varians dan Simpangan Baku:\n- Varians sampel: $s^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n-1}$\n- Simpangan baku: $s = \\sqrt{s^2}$\n- Varians mengukur sebaran data; makin besar varians, makin tersebar data dari mean.",
          "Median dan Modus untuk Data Berkelompok:\n- Median: $Me = L + \\frac{\\frac{n}{2} - F}{f} \\times c$ (di mana $L$ = batas bawah kelas median, $F$ = frekuensi kumulatif sebelumnya, $f$ = frekuensi kelas median, $c$ = lebar kelas)\n- Modus: $Mo = L + \\frac{d_1}{d_1 + d_2} \\times c$ (di mana $d_1, d_2$ = selisih frekuensi dengan kelas di kiri dan kanan)",
          "Kuartil: Membagi data terurut menjadi 4 bagian sama besar. $Q_1$ (kuartil bawah), $Q_2$ (median), $Q_3$ (kuartil atas). Rentang Interkuartil: $IQR = Q_3 - Q_1$."
        ],
        "workedExamples": [
          {
            "title": "Menghitung Simpangan Baku Data Berkelompok",
            "problem": "Data nilai ulangan 40 siswa disajikan dalam tabel frekuensi berikut: nilai 50-59 (5 siswa), 60-69 (10 siswa), 70-79 (15 siswa), 80-89 (8 siswa), 90-99 (2 siswa). Tentukan rata-rata dan simpangan baku data tersebut.",
            "solution": "Langkah 1: Tentukan titik tengah setiap kelas:\n54.5, 64.5, 74.5, 84.5, 94.5\n\nLangkah 2: Hitung rata-rata:\n$$\\bar{x} = \\frac{5(54.5) + 10(64.5) + 15(74.5) + 8(84.5) + 2(94.5)}{40}$$\n$$= \\frac{272.5 + 645 + 1117.5 + 676 + 189}{40} = \\frac{2900}{40} = 72.5$$\n\nLangkah 3: Hitung varians:\n$$s^2 = \\frac{\\sum f_i(x_i - \\bar{x})^2}{n-1}$$\nDengan perhitungan: $s^2 \\approx 93.2$, sehingga $s \\approx 9.65$."
          }
        ],
        "keyFormulas": [
          {
            "label": "Rata-rata Data Berkelompok",
            "formula": "\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i}"
          },
          {
            "label": "Varians Sampel",
            "formula": "s^2 = \\frac{\\sum f_i(x_i - \\bar{x})^2}{n-1}"
          },
          {
            "label": "Median Data Berkelompok",
            "formula": "Me = L + \\frac{\\frac{n}{2} - F}{f} \\times c"
          },
          {
            "label": "Modus Data Berkelompok",
            "formula": "Mo = L + \\frac{d_1}{d_1 + d_2} \\times c"
          }
        ],
        "misconceptions": [
          "Menggunakan $n$ bukan $n-1$ pada varians sampel — gunakan $n-1$ (koreksi Bessel) saat data adalah sampel, bukan populasi.",
          "Keliru menentukan kelas median — hitung dulu di kelas mana frekuensi kumulatif mencapai $n/2$."
        ],
        "tutorTip": "Tabel bantu dengan kolom $x_i$, $f_i$, $f_i x_i$, $(x_i-\\bar{x})$, $(x_i-\\bar{x})^2$, $f_i(x_i-\\bar{x})^2$ sangat membantu agar tidak ada suku yang terlewat!"
      },
      "questions": [
        {
          "id": "sma12-b5-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Data: 5, 8, 6, 7, 9, 5, 8, 7, 6, 9. Simpangan baku data tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\sqrt{2}$"
            },
            {
              "key": "B",
              "text": "2"
            },
            {
              "key": "C",
              "text": "$\\sqrt{3}$"
            },
            {
              "key": "D",
              "text": "1"
            }
          ],
          "correctAnswer": "A",
          "hint": "Hitung rata-rata data terlebih dahulu, lalu tentukan rata-rata dari kuadrat selisih setiap nilai terhadap rata-rata tersebut dan tarik akar kuadratnya.",
          "bestSolution": "**Diketahui:**\n- Data: $5, 8, 6, 7, 9, 5, 8, 7, 6, 9$.\n- Banyak data $n = 10$.\n\n**Ditanya:** Simpangan baku data tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung rata-rata data dengan menjumlahkan semua nilai lalu membaginya dengan $n$:\n$$\\bar{x} = \\frac{5+8+6+7+9+5+8+7+6+9}{10} = \\frac{70}{10} = 7$$\n2. Hitung jumlah kuadrat selisih setiap datum terhadap rata-rata:\n- $(5-7)^2 = 4$ (dua kali)\n- $(8-7)^2 = 1$ (dua kali)\n- $(6-7)^2 = 1$ (dua kali)\n- $(7-7)^2 = 0$ (dua kali)\n- $(9-7)^2 = 4$ (dua kali)\n\nJumlah kuadrat selisihnya adalah $4+1+1+0+4+4+1+0+1+4 = 20$.\n3. Hitung varians dengan membagi jumlah kuadrat selisih dengan banyak data, lalu tarik akar kuadrat:\n$$s = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{n}} = \\sqrt{\\frac{20}{10}} = \\sqrt{2}$$\n\n**Jawaban:** Simpangan baku data tersebut adalah $\\sqrt{2}$ (Opsi A)."
        },
        {
          "id": "sma12-b5-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai rata-rata dari data: 3, 5, 7, 8, 4, 9, 6, 2, 5, 1 adalah...",
          "options": [
            {
              "key": "A",
              "text": "5"
            },
            {
              "key": "B",
              "text": "4"
            },
            {
              "key": "C",
              "text": "6"
            },
            {
              "key": "D",
              "text": "5,5"
            }
          ],
          "correctAnswer": "A",
          "hint": "Jumlahkan semua data lalu bagi dengan banyak data.",
          "bestSolution": "**Diketahui:**\n- Data: $3, 5, 7, 8, 4, 9, 6, 2, 5, 1$.\n- Banyak data $n = 10$.\n\n**Ditanya:** Nilai rata-rata data.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan seluruh nilai data:\n$$\\sum x_i = 3+5+7+8+4+9+6+2+5+1 = 50$$\n2. Bagi jumlah tersebut dengan banyak data:\n$$\\bar{x} = \\frac{\\sum x_i}{n} = \\frac{50}{10} = 5$$\n\n**Jawaban:** Nilai rata-rata data tersebut adalah $5$ (Opsi A)."
        },
        {
          "id": "sma12-b5-3",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Data nilai ujian 50 siswa memiliki rata-rata 70 dan simpangan baku 10. Jika seorang siswa mendapat nilai 85, nilai siswa tersebut berada di...",
          "options": [
            {
              "key": "A",
              "text": "1,5 simpangan baku di bawah rata-rata"
            },
            {
              "key": "B",
              "text": "2 simpangan baku di atas rata-rata"
            },
            {
              "key": "C",
              "text": "1,5 simpangan baku di atas rata-rata"
            },
            {
              "key": "D",
              "text": "Tepat pada rata-rata"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tentukan posisi relatif nilai terhadap rata-rata menggunakan skor baku (z-score), yaitu selisih nilai siswa dan rata-rata dibagi simpangan baku.",
          "bestSolution": "**Diketahui:**\n- Nilai rata-rata: $\\bar{x} = 70$.\n- Simpangan baku: $s = 10$.\n- Nilai seorang siswa: $x = 85$.\n\n**Ditanya:** Posisi nilai 85 relatif terhadap rata-rata dalam satuan simpangan baku.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus skor baku (z-score) untuk menyatakan posisi nilai relatif terhadap rata-rata:\n$$z = \\frac{x - \\bar{x}}{s}$$\n2. Substitusikan nilai yang diketahui:\n$$z = \\frac{85 - 70}{10} = \\frac{15}{10} = 1{,}5$$\n3. Nilai $z$ positif menunjukkan posisi di atas rata-rata, sehingga nilai 85 berada $1{,}5$ simpangan baku di atas rata-rata.\n\n**Jawaban:** Nilai siswa tersebut berada $1{,}5$ simpangan baku di atas rata-rata (Opsi C)."
        },
        {
          "id": "sma12-b5-4",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Tabel distribusi frekuensi: Kelas 10-19 (f=3), 20-29 (f=7), 30-39 (f=10), 40-49 (f=6), 50-59 (f=4). Nilai median data tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "34,5"
            },
            {
              "key": "B",
              "text": "30"
            },
            {
              "key": "C",
              "text": "35"
            },
            {
              "key": "D",
              "text": "32"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus median data berkelompok $Me = L + \\frac{\\frac{n}{2} - F_k}{f} \\cdot c$ setelah menentukan kelas yang memuat data ke-$n/2$.",
          "bestSolution": "**Diketahui:**\n- Tabel distribusi frekuensi: kelas $10\\text{-}19$ ($f=3$), $20\\text{-}29$ ($f=7$), $30\\text{-}39$ ($f=10$), $40\\text{-}49$ ($f=6$), $50\\text{-}59$ ($f=4$).\n- Banyak data $n = 3+7+10+6+4 = 30$.\n\n**Ditanya:** Nilai median data berkelompok.\n\n**Langkah Penyelesaian:**\n1. Tentukan posisi median, yaitu data ke-$\\frac{n}{2}$:\n$$\\frac{n}{2} = \\frac{30}{2} = 15$$\n2. Susun frekuensi kumulatif: $3$ (kelas 10-19), $10$ (sampai 29), dan $20$ (sampai 39). Data ke-15 pertama kali tercapai di kelas $30\\text{-}39$, sehingga kelas median adalah $30\\text{-}39$ dengan $L = 29{,}5$, $F_k = 10$, $f = 10$, dan panjang kelas $c = 10$.\n3. Gunakan rumus median data berkelompok:\n$$Me = L + \\frac{\\frac{n}{2} - F_k}{f} \\times c$$\n4. Substitusikan nilai tersebut:\n$$Me = 29{,}5 + \\frac{15 - 10}{10} \\times 10 = 29{,}5 + 5 = 34{,}5$$\n\n**Jawaban:** Nilai median data tersebut adalah $34{,}5$ (Opsi A)."
        },
        {
          "id": "sma12-b5-5",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Varians dari data: 4, 6, 8, 10, 12 adalah...",
          "options": [
            {
              "key": "A",
              "text": "4"
            },
            {
              "key": "B",
              "text": "10"
            },
            {
              "key": "C",
              "text": "$\\sqrt{8}$"
            },
            {
              "key": "D",
              "text": "8"
            }
          ],
          "correctAnswer": "D",
          "hint": "Cari rata-rata data terlebih dahulu, lalu hitung rata-rata dari kuadrat selisih setiap nilai data terhadap rata-ratanya.",
          "bestSolution": "**Diketahui:**\n- Data: $4, 6, 8, 10, 12$.\n- Banyak data $n = 5$.\n\n**Ditanya:** Varians data tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung rata-rata data:\n$$\\bar{x} = \\frac{4+6+8+10+12}{5} = \\frac{40}{5} = 8$$\n2. Hitung kuadrat selisih setiap datum terhadap rata-rata:\n$$\\sum (x_i - \\bar{x})^2 = (4-8)^2 + (6-8)^2 + (8-8)^2 + (10-8)^2 + (12-8)^2$$\n$$\\sum (x_i - \\bar{x})^2 = 16 + 4 + 0 + 4 + 16 = 40$$\n3. Bagi dengan banyak data untuk memperoleh varians:\n$$s^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n} = \\frac{40}{5} = 8$$\n\n**Jawaban:** Varians data tersebut adalah $8$ (Opsi D)."
        },
        {
          "id": "sma12-b5-6",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Rata-rata nilai 8 siswa adalah 75. Jika seorang siswa tambahan mendapat nilai 83, rata-rata nilai 9 siswa tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "76"
            },
            {
              "key": "B",
              "text": "79"
            },
            {
              "key": "C",
              "text": "78"
            },
            {
              "key": "D",
              "text": "$75\\frac{8}{9}$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung jumlah seluruh nilai dari 8 siswa terlebih dahulu, tambahkan nilai siswa ke-9, lalu bagi total baru tersebut dengan 9.",
          "bestSolution": "**Diketahui:**\n- Rata-rata 8 siswa: $\\bar{x}_8 = 75$.\n- Nilai siswa tambahan: $83$.\n- Banyak siswa setelah ditambah: $9$.\n\n**Ditanya:** Rata-rata nilai 9 siswa.\n\n**Langkah Penyelesaian:**\n1. Hitung jumlah nilai 8 siswa dari definisi rata-rata:\n$$\\sum x_8 = 8 \\times 75 = 600$$\n2. Tambahkan nilai siswa ke-9 untuk memperoleh jumlah nilai seluruhnya:\n$$\\sum x_9 = 600 + 83 = 683$$\n3. Bagi jumlah nilai baru dengan banyak siswa yang baru:\n$$\\bar{x}_9 = \\frac{683}{9} = 75\\frac{8}{9}$$\n\n**Jawaban:** Rata-rata nilai 9 siswa tersebut adalah $75\\frac{8}{9}$ (Opsi D)."
        },
        {
          "id": "sma12-b5-7",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Diketahui data: 2, 3, 5, 7, 8, 9, 12. Nilai kuartil bawah ($Q_1$) adalah...",
          "options": [
            {
              "key": "A",
              "text": "5"
            },
            {
              "key": "B",
              "text": "2"
            },
            {
              "key": "C",
              "text": "3"
            },
            {
              "key": "D",
              "text": "7"
            }
          ],
          "correctAnswer": "C",
          "hint": "Pastikan data sudah terurut dari terkecil ke terbesar, tentukan median ($Q_2$), lalu cari nilai tengah dari separuh data bagian bawah untuk memperoleh kuartil bawah ($Q_1$).",
          "bestSolution": "**Diketahui:**\n- Data terurut: $2, 3, 5, 7, 8, 9, 12$.\n- Banyak data $n = 7$.\n\n**Ditanya:** Nilai kuartil bawah $Q_1$.\n\n**Langkah Penyelesaian:**\n1. Tentukan median (kuartil tengah $Q_2$) terlebih dahulu. Karena $n = 7$ ganjil, median adalah data ke-4, yaitu $7$.\n2. Bagi data menjadi dua bagian di sekitar median. Separuh bawah terdiri atas data sebelum median: $2, 3, 5$.\n3. Kuartil bawah $Q_1$ adalah median dari separuh bawah tersebut, yaitu data tengah dari $2, 3, 5$:\n$$Q_1 = 3$$\n\n**Jawaban:** Nilai kuartil bawah $Q_1$ adalah $3$ (Opsi C)."
        },
        {
          "id": "sma12-b5-8",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Rentang interkuartil (IQR) dari data: 1, 3, 5, 7, 9, 11, 13 adalah...",
          "options": [
            {
              "key": "A",
              "text": "6"
            },
            {
              "key": "B",
              "text": "8"
            },
            {
              "key": "C",
              "text": "12"
            },
            {
              "key": "D",
              "text": "4"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan kuartil bawah ($Q_1$) dan kuartil atas ($Q_3$) dari data yang sudah terurut, lalu hitung selisih keduanya.",
          "bestSolution": "**Diketahui:**\n- Data terurut: $1, 3, 5, 7, 9, 11, 13$.\n- Banyak data $n = 7$.\n\n**Ditanya:** Rentang interkuartil (IQR) data tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan median $Q_2$ sebagai data ke-4, yaitu $7$, lalu bagi data menjadi separuh bawah $1, 3, 5$ dan separuh atas $9, 11, 13$.\n2. Kuartil bawah $Q_1$ adalah median separuh bawah, yaitu $3$. Kuartil atas $Q_3$ adalah median separuh atas, yaitu $11$.\n3. Hitung rentang interkuartil sebagai selisih kuartil atas dan kuartil bawah:\n$$IQR = Q_3 - Q_1 = 11 - 3 = 8$$\n\n**Jawaban:** Rentang interkuartil data tersebut adalah $8$ (Opsi B)."
        },
        {
          "id": "sma12-b5-9",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Dari tabel frekuensi kelas 60-64 (f=4), 65-69 (f=8), 70-74 (f=14), 75-79 (f=10), 80-84 (f=4), nilai modus data berkelompok tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "72"
            },
            {
              "key": "B",
              "text": "70"
            },
            {
              "key": "C",
              "text": "73"
            },
            {
              "key": "D",
              "text": "72,5"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan kelas dengan frekuensi tertinggi terlebih dahulu, lalu gunakan rumus modus data berkelompok $Mo = L + \\frac{d_1}{d_1 + d_2} \\cdot c$.",
          "bestSolution": "**Diketahui:**\n- Tabel frekuensi: kelas $60\\text{-}64$ ($f=4$), $65\\text{-}69$ ($f=8$), $70\\text{-}74$ ($f=14$), $75\\text{-}79$ ($f=10$), $80\\text{-}84$ ($f=4$).\n- Kelas dengan frekuensi tertinggi adalah $70\\text{-}74$ dengan $f = 14$.\n\n**Ditanya:** Nilai modus data berkelompok.\n\n**Langkah Penyelesaian:**\n1. Tentukan komponen rumus modus dari kelas modus $70\\text{-}74$:\n- Tepi bawah kelas modus: $L = 69{,}5$\n- Selisih frekuensi kelas modus dengan kelas sebelumnya: $d_1 = 14 - 8 = 6$\n- Selisih frekuensi kelas modus dengan kelas sesudahnya: $d_2 = 14 - 10 = 4$\n- Panjang kelas: $c = 5$\n2. Gunakan rumus modus data berkelompok:\n$$Mo = L + \\frac{d_1}{d_1 + d_2} \\times c$$\n3. Substitusikan nilai komponen lalu hitung:\n$$Mo = 69{,}5 + \\frac{6}{6 + 4} \\times 5 = 69{,}5 + \\frac{30}{10} = 69{,}5 + 3 = 72{,}5$$\n\n**Jawaban:** Nilai modus data tersebut adalah $72{,}5$ (Opsi D)."
        },
        {
          "id": "sma12-b5-10",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Rata-rata berat badan 20 siswa putra adalah 65 kg dan 30 siswa putri adalah 55 kg. Rata-rata berat badan seluruh 50 siswa adalah...",
          "options": [
            {
              "key": "A",
              "text": "60 kg"
            },
            {
              "key": "B",
              "text": "62 kg"
            },
            {
              "key": "C",
              "text": "59 kg"
            },
            {
              "key": "D",
              "text": "58 kg"
            }
          ],
          "correctAnswer": "C",
          "hint": "Hitung total berat badan masing-masing kelompok ($n_1\\bar{x}_1$ dan $n_2\\bar{x}_2$), jumlahkan keduanya, lalu bagi dengan total seluruh siswa.",
          "bestSolution": "**Diketahui:**\n- 20 siswa putra dengan rata-rata berat badan $65\\text{ kg}$.\n- 30 siswa putri dengan rata-rata berat badan $55\\text{ kg}$.\n- Total siswa $= 20 + 30 = 50$.\n\n**Ditanya:** Rata-rata berat badan seluruh 50 siswa.\n\n**Langkah Penyelesaian:**\n1. Hitung total berat badan siswa putra:\n$$20 \\times 65 = 1300\\text{ kg}$$\n2. Hitung total berat badan siswa putri:\n$$30 \\times 55 = 1650\\text{ kg}$$\n3. Jumlahkan total berat badan kedua kelompok lalu bagi dengan total banyak siswa:\n$$\\bar{x} = \\frac{1300 + 1650}{50} = \\frac{2950}{50} = 59\\text{ kg}$$\n\n**Jawaban:** Rata-rata berat badan seluruh siswa adalah $59\\text{ kg}$ (Opsi C)."
        },
        {
          "id": "sma12-b5-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Suatu sampel acak sebanyak 36 siswa diambil dari populasi besar dengan simpangan baku $\\sigma = 12$. Galat baku (standard error) dari rata-rata sampel tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "2"
            },
            {
              "key": "B",
              "text": "3"
            },
            {
              "key": "C",
              "text": "4"
            },
            {
              "key": "D",
              "text": "6"
            }
          ],
          "correctAnswer": "A",
          "hint": "Galat baku (standard error) rata-rata sampel dihitung dengan membagi simpangan baku populasi oleh akar kuadrat dari ukuran sampel ($SE = \\frac{\\sigma}{\\sqrt{n}}$).",
          "bestSolution": "**Diketahui:**\n- Simpangan baku populasi: $\\sigma = 12$.\n- Ukuran sampel: $n = 36$.\n\n**Ditanya:** Galat baku (standard error) rata-rata sampel.\n\n**Langkah Penyelesaian:**\n1. Galat baku rata-rata sampel dihitung dengan membagi simpangan baku populasi dengan akar kuadrat ukuran sampel:\n$$SE = \\frac{\\sigma}{\\sqrt{n}}$$\n2. Substitusikan nilai yang diketahui lalu hitung:\n$$SE = \\frac{12}{\\sqrt{36}} = \\frac{12}{6} = 2$$\n\n**Jawaban:** Galat baku rata-rata sampel tersebut adalah $2$ (Opsi A)."
        },
        {
          "id": "sma12-b5-12",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Data nilai ujian: rata-rata 72, varians 36. Jika semua nilai ditambah 5, nilai varians baru adalah...",
          "options": [
            {
              "key": "A",
              "text": "41"
            },
            {
              "key": "B",
              "text": "61"
            },
            {
              "key": "C",
              "text": "1296"
            },
            {
              "key": "D",
              "text": "36"
            }
          ],
          "correctAnswer": "D",
          "hint": "Perhatikan bagaimana penambahan konstanta yang sama pada seluruh data memengaruhi nilai rata-rata baru dan selisih $(x_i - \\bar{x})$ di dalam rumus varians.",
          "bestSolution": "**Diketahui:**\n- Rata-rata nilai ujian: $\\bar{x} = 72$.\n- Varians data: $s^2 = 36$.\n- Setiap nilai ditambah 5, yaitu data baru $x_i' = x_i + 5$.\n\n**Ditanya:** Varians data yang baru.\n\n**Langkah Penyelesaian:**\n1. Rata-rata baru setelah semua nilai ditambah 5:\n$$\\bar{x}' = \\bar{x} + 5 = 72 + 5 = 77$$\n2. Periksa selisih setiap datum baru terhadap rata-rata barunya:\n$$x_i' - \\bar{x}' = (x_i + 5) - (\\bar{x} + 5) = x_i - \\bar{x}$$\nSelisihnya tidak berubah, sehingga jumlah kuadrat selisih juga tetap.\n3. Karena selisih setiap datum terhadap rata-rata tidak berubah, varians baru sama dengan varians awal:\n$$s'^2 = s^2 = 36$$\n\n**Jawaban:** Varians baru data tersebut adalah $36$ (Opsi D)."
        },
        {
          "id": "sma12-b5-13",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Dalam sebuah kelas, nilai ulangan 10 siswa adalah 60, 65, 70, 75, 80, 85, 90, 95, 100, dan 50. Nilai median dari data tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "77,5"
            },
            {
              "key": "B",
              "text": "75"
            },
            {
              "key": "C",
              "text": "80"
            },
            {
              "key": "D",
              "text": "70"
            }
          ],
          "correctAnswer": "A",
          "hint": "Urutkan seluruh nilai dari terkecil ke terbesar terlebih dahulu, kemudian ambil rata-rata dari dua nilai yang berada tepat di tengah (data ke-5 dan ke-6).",
          "bestSolution": "**Diketahui:**\n- Nilai ulangan 10 siswa: $60, 65, 70, 75, 80, 85, 90, 95, 100, 50$.\n- Banyak data $n = 10$ (genap).\n\n**Ditanya:** Nilai median data tersebut.\n\n**Langkah Penyelesaian:**\n1. Urutkan data dari terkecil ke terbesar:\n$$50, 60, 65, 70, 75, 80, 85, 90, 95, 100$$\n2. Karena banyak data genap, median adalah rata-rata dua data tengah, yaitu data ke-5 dan ke-6:\n- Data ke-5: $75$\n- Data ke-6: $80$\n3. Hitung rata-rata kedua nilai tengah tersebut:\n$$Me = \\frac{75 + 80}{2} = \\frac{155}{2} = 77{,}5$$\n\n**Jawaban:** Nilai median data tersebut adalah $77{,}5$ (Opsi A)."
        },
        {
          "id": "sma12-b5-14",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Jika data memiliki rata-rata 80 dan simpangan baku 5, maka koefisien variasi (CV) data tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "5%"
            },
            {
              "key": "B",
              "text": "6,25%"
            },
            {
              "key": "C",
              "text": "16%"
            },
            {
              "key": "D",
              "text": "4%"
            }
          ],
          "correctAnswer": "B",
          "hint": "Koefisien variasi (CV) dinyatakan dalam persen sebagai perbandingan antara simpangan baku terhadap nilai rata-rata.",
          "bestSolution": "**Diketahui:**\n- Rata-rata data: $\\bar{x} = 80$.\n- Simpangan baku data: $s = 5$.\n\n**Ditanya:** Koefisien variasi (CV) data tersebut.\n\n**Langkah Penyelesaian:**\n1. Koefisien variasi adalah perbandingan simpangan baku terhadap rata-rata yang dinyatakan dalam persen:\n$$CV = \\frac{s}{\\bar{x}} \\times 100\\%$$\n2. Substitusikan nilai yang diketahui lalu hitung:\n$$CV = \\frac{5}{80} \\times 100\\% = 0{,}0625 \\times 100\\% = 6{,}25\\%$$\n\n**Jawaban:** Koefisien variasi data tersebut adalah $6{,}25\\%$ (Opsi B)."
        },
        {
          "id": "sma12-b5-15",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Data nilai ujian: rata-rata 72, varians 36. Jika semua nilai dikalikan 2, nilai simpangan baku baru adalah...",
          "options": [
            {
              "key": "A",
              "text": "6"
            },
            {
              "key": "B",
              "text": "12"
            },
            {
              "key": "C",
              "text": "72"
            },
            {
              "key": "D",
              "text": "18"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan simpangan baku awal dari akar variansnya terlebih dahulu, lalu terapkan sifat perubahan skala ketika seluruh data dikalikan dengan konstanta yang sama.",
          "bestSolution": "**Diketahui:**\n- Rata-rata nilai ujian: $\\bar{x} = 72$.\n- Varians data: $s^2 = 36$.\n- Setiap nilai dikalikan 2, yaitu data baru $x_i' = 2x_i$.\n\n**Ditanya:** Simpangan baku data yang baru.\n\n**Langkah Penyelesaian:**\n1. Tentukan simpangan baku awal dari akar varians:\n$$s = \\sqrt{s^2} = \\sqrt{36} = 6$$\n2. Jika semua data dikalikan konstanta $k = 2$, simpangan baku baru ikut dikalikan 2:\n$$s' = k \\times s = 2 \\times 6 = 12$$\n3. Jadi, simpangan baku berubah menjadi 12 (variansnya menjadi $12^2 = 144$, bukan 72).\n\n**Jawaban:** Simpangan baku baru data tersebut adalah $12$ (Opsi B)."
        },
        {
          "id": "sma12-b5-16",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Data dalam tabel: nilai 10-20 (f=5), 20-30 (f=10), 30-40 (f=8), 40-50 (f=7). Rata-rata data berkelompok tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "25"
            },
            {
              "key": "B",
              "text": "30"
            },
            {
              "key": "C",
              "text": "30,67"
            },
            {
              "key": "D",
              "text": "27"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tentukan titik tengah $x_i$ tiap kelas terlebih dahulu, lalu hitung $\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i}$.",
          "bestSolution": "**Diketahui:**\n- Tabel frekuensi: kelas $10\\text{-}20$ ($f=5$), $20\\text{-}30$ ($f=10$), $30\\text{-}40$ ($f=8$), $40\\text{-}50$ ($f=7$).\n- Total frekuensi $\\sum f_i = 5+10+8+7 = 30$.\n\n**Ditanya:** Rata-rata data berkelompok tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan titik tengah setiap kelas:\n- $10\\text{-}20$: $x_1 = 15$\n- $20\\text{-}30$: $x_2 = 25$\n- $30\\text{-}40$: $x_3 = 35$\n- $40\\text{-}50$: $x_4 = 45$\n2. Kalikan setiap titik tengah dengan frekuensinya lalu jumlahkan:\n$$\\sum f_i x_i = 5(15) + 10(25) + 8(35) + 7(45) = 75 + 250 + 280 + 315 = 920$$\n3. Bagi dengan total frekuensi:\n$$\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i} = \\frac{920}{30} \\approx 30{,}67$$\n\n**Jawaban:** Rata-rata data berkelompok tersebut adalah $30{,}67$ (Opsi C)."
        },
        {
          "id": "sma12-b5-17",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Data: 5, 5, 6, 7, 8, 9, 9. Nilai modus dan mediannya adalah...",
          "options": [
            {
              "key": "A",
              "text": "Modus = 7, Median = 5"
            },
            {
              "key": "B",
              "text": "Modus = 5 dan 9, Median = 7"
            },
            {
              "key": "C",
              "text": "Modus = 9, Median = 8"
            },
            {
              "key": "D",
              "text": "Modus = 6, Median = 7"
            }
          ],
          "correctAnswer": "B",
          "hint": "Periksa frekuensi kemunculan tiap angka untuk menentukan modus (dapat lebih dari satu jika ada frekuensi tertinggi yang sama) serta ambil nilai tepat di tengah data terurut untuk median.",
          "bestSolution": "**Diketahui:**\n- Data: $5, 5, 6, 7, 8, 9, 9$.\n- Banyak data $n = 7$ (sudah terurut).\n\n**Ditanya:** Modus dan median data tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan modus dengan melihat nilai yang paling sering muncul. Nilai 5 muncul 2 kali dan nilai 9 muncul 2 kali, sedangkan nilai lain muncul 1 kali. Karena ada dua nilai dengan frekuensi tertinggi yang sama, modusnya adalah 5 dan 9 (bimodal).\n2. Karena data sudah terurut dan $n = 7$ ganjil, median adalah data ke-$\\frac{7+1}{2} = 4$, yaitu:\n$$Me = 7$$\n3. Jadi, modusnya 5 dan 9, sedangkan mediannya 7.\n\n**Jawaban:** Modus = 5 dan 9, Median = 7 (Opsi B)."
        },
        {
          "id": "sma12-b5-18",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Sebuah sampel data terdiri dari 5 nilai: $a$, 6, 8, 10, 11. Jika rata-rata sampel adalah 8, nilai $a$ dan varians sampelnya adalah...",
          "options": [
            {
              "key": "A",
              "text": "$a = 5$, $s^2 = 4$"
            },
            {
              "key": "B",
              "text": "$a = 5$, $s^2 = 6{,}5$"
            },
            {
              "key": "C",
              "text": "$a = 5$, $s^2 = 6{,}25$"
            },
            {
              "key": "D",
              "text": "$a = 6$, $s^2 = 4$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Cari nilai $a$ dari definisi rata-rata sampel $\\bar{x}$, lalu hitung varians sampel dengan pembagi $n - 1$.",
          "bestSolution": "**Diketahui:**\n- Sampel lima nilai: $a, 6, 8, 10, 11$.\n- Rata-rata sampel: $\\bar{x} = 8$.\n- Banyak data $n = 5$.\n\n**Ditanya:** Nilai $a$ dan varians sampel $s^2$.\n\n**Langkah Penyelesaian:**\n1. Gunakan definisi rata-rata untuk mencari $a$:\n$$\\frac{a + 6 + 8 + 10 + 11}{5} = 8$$\n$$a + 35 = 40 \\implies a = 5$$\n2. Hitung jumlah kuadrat selisih setiap datum terhadap rata-rata 8:\n$$\\sum (x_i - \\bar{x})^2 = (5-8)^2 + (6-8)^2 + (8-8)^2 + (10-8)^2 + (11-8)^2$$\n$$\\sum (x_i - \\bar{x})^2 = 9 + 4 + 0 + 4 + 9 = 26$$\n3. Karena data merupakan sampel, bagi dengan $n - 1 = 4$:\n$$s^2 = \\frac{26}{5 - 1} = \\frac{26}{4} = 6{,}5$$\n\n**Jawaban:** Nilai $a = 5$ dan varians sampel $s^2 = 6{,}5$ (Opsi B)."
        },
        {
          "id": "sma12-b5-19",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Suatu data berkelompok memiliki frekuensi kelas 20-29 = 4, 30-39 = 8, 40-49 = 12, dan 50-59 = 6. Modus data berkelompok tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "40"
            },
            {
              "key": "B",
              "text": "45"
            },
            {
              "key": "C",
              "text": "43"
            },
            {
              "key": "D",
              "text": "43,5"
            }
          ],
          "correctAnswer": "D",
          "hint": "Identifikasi kelas berfrekuensi paling tinggi, lalu terapkan rumus modus data berkelompok dengan tepi bawah kelas modus $L$, selisih frekuensi $d_1, d_2$, dan panjang kelas $c$.",
          "bestSolution": "**Diketahui:**\n- Tabel frekuensi: kelas $20\\text{-}29$ ($f=4$), $30\\text{-}39$ ($f=8$), $40\\text{-}49$ ($f=12$), $50\\text{-}59$ ($f=6$).\n- Kelas dengan frekuensi tertinggi adalah $40\\text{-}49$ dengan $f = 12$.\n\n**Ditanya:** Nilai modus data berkelompok tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan komponen rumus modus dari kelas modus $40\\text{-}49$:\n- Tepi bawah kelas modus: $L = 39{,}5$\n- Selisih frekuensi dengan kelas sebelumnya: $d_1 = 12 - 8 = 4$\n- Selisih frekuensi dengan kelas sesudahnya: $d_2 = 12 - 6 = 6$\n- Panjang kelas: $c = 10$\n2. Gunakan rumus modus data berkelompok:\n$$Mo = L + \\frac{d_1}{d_1 + d_2} \\times c$$\n3. Substitusikan nilai komponen lalu hitung:\n$$Mo = 39{,}5 + \\frac{4}{4 + 6} \\times 10 = 39{,}5 + \\frac{40}{10} = 39{,}5 + 4 = 43{,}5$$\n\n**Jawaban:** Nilai modus data tersebut adalah $43{,}5$ (Opsi D)."
        },
        {
          "id": "sma12-b5-20",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Nilai ujian 6 siswa: 70, 75, 80, 85, 90, 100. Simpangan baku sampel data tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\sqrt{\\frac{500}{6}}$"
            },
            {
              "key": "B",
              "text": "10"
            },
            {
              "key": "C",
              "text": "$\\sqrt{\\frac{350}{3}}$"
            },
            {
              "key": "D",
              "text": "$\\sqrt{250}$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Hitung rata-rata $\\bar{x}$ terlebih dahulu, jumlahkan kuadrat selisih setiap datum terhadap $\\bar{x}$, bagi dengan $n - 1$ untuk varians sampel, lalu tarik akarnya.",
          "bestSolution": "**Diketahui:**\n- Nilai ujian 6 siswa: $70, 75, 80, 85, 90, 100$.\n- Banyak data sampel $n = 6$, sehingga pembagi varians sampel adalah $n - 1 = 5$.\n\n**Ditanya:** Simpangan baku sampel data tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung rata-rata data:\n$$\\bar{x} = \\frac{70+75+80+85+90+100}{6} = \\frac{500}{6} = \\frac{250}{3}$$\n2. Hitung kuadrat selisih setiap datum terhadap rata-rata $\\frac{250}{3}$:\n- $\\left(70 - \\frac{250}{3}\\right)^2 = \\left(-\\frac{40}{3}\\right)^2 = \\frac{1600}{9}$\n- $\\left(75 - \\frac{250}{3}\\right)^2 = \\left(-\\frac{25}{3}\\right)^2 = \\frac{625}{9}$\n- $\\left(80 - \\frac{250}{3}\\right)^2 = \\left(-\\frac{10}{3}\\right)^2 = \\frac{100}{9}$\n- $\\left(85 - \\frac{250}{3}\\right)^2 = \\left(\\frac{5}{3}\\right)^2 = \\frac{25}{9}$\n- $\\left(90 - \\frac{250}{3}\\right)^2 = \\left(\\frac{20}{3}\\right)^2 = \\frac{400}{9}$\n- $\\left(100 - \\frac{250}{3}\\right)^2 = \\left(\\frac{50}{3}\\right)^2 = \\frac{2500}{9}$\n3. Jumlahkan seluruh kuadrat selisih:\n$$\\sum (x_i - \\bar{x})^2 = \\frac{1600+625+100+25+400+2500}{9} = \\frac{5250}{9} = \\frac{1750}{3}$$\n4. Bagi dengan $n - 1 = 5$ lalu tarik akar kuadrat untuk memperoleh simpangan baku sampel:\n$$s = \\sqrt{\\frac{\\frac{1750}{3}}{5}} = \\sqrt{\\frac{350}{3}}$$\n\n**Jawaban:** Simpangan baku sampel data tersebut adalah $\\sqrt{\\frac{350}{3}}$ (Opsi C)."
        }
      ]
    },
    {
      "id": "sma12-bab6-transformasi",
      "title": "Bab 6: Geometri Transformasi",
      "track": "LANJUT",
      "trackLabel": "Matematika Tingkat Lanjut (Pilihan)",
      "summary": {
        "overview": "Geometri transformasi mempelajari perubahan posisi, bentuk, atau ukuran suatu bangun geometris melalui operasi matematis tertentu. Transformasi digunakan secara luas dalam desain grafis, animasi komputer, robotika, navigasi GPS, dan kriptografi geometris.\n\nEmpat jenis transformasi dasar yang dipelajari adalah: (1) **Translasi** (geseran), (2) **Refleksi** (pencerminan), (3) **Rotasi** (perputaran), dan (4) **Dilatasi** (perbesaran/pengecilan). Transformasi dapat dikomposisikan (digabungkan) untuk menghasilkan transformasi yang lebih kompleks.",
        "coreConcepts": [
          "Translasi $(a, b)$: Setiap titik $(x, y)$ dipetakan ke $(x+a, y+b)$. Bangun diterjemahkan $a$ satuan horizontal dan $b$ satuan vertikal tanpa mengubah bentuk atau orientasi.",
          "Refleksi (Pencerminan):\n- Terhadap sumbu-$x$: $(x, y) \\to (x, -y)$\n- Terhadap sumbu-$y$: $(x, y) \\to (-x, y)$\n- Terhadap $y = x$: $(x, y) \\to (y, x)$\n- Terhadap $y = -x$: $(x, y) \\to (-y, -x)$",
          "Rotasi terhadap titik asal $O(0,0)$ sejauh $\\theta$:\n- Rotasi $90^\\circ$ berlawanan arah jarum jam: $(x, y) \\to (-y, x)$\n- Rotasi $90^\\circ$ searah jarum jam: $(x, y) \\to (y, -x)$\n- Rotasi $180^\\circ$: $(x, y) \\to (-x, -y)$",
          "Dilatasi dengan pusat $O(0,0)$ dan faktor skala $k$: $(x, y) \\to (kx, ky)$. Jika $|k| > 1$: perbesaran; jika $|k| < 1$: pengecilan; jika $k < 0$: juga terjadi refleksi.",
          "Komposisi Transformasi: Menerapkan dua atau lebih transformasi secara berurutan. Urutan transformasi berpengaruh pada hasil akhir (umumnya tidak komutatif)."
        ],
        "workedExamples": [
          {
            "title": "Komposisi Translasi dan Refleksi",
            "problem": "Titik $A(3, -2)$ ditranslasikan oleh $T(2, 5)$ kemudian dicerminkan terhadap sumbu-$y$. Tentukan koordinat bayangan akhir titik $A$.",
            "solution": "Langkah 1: Translasi $T(2, 5)$:\n$A(3, -2) \\xrightarrow{T(2,5)} A'(3+2, -2+5) = A'(5, 3)$\n\nLangkah 2: Refleksi terhadap sumbu-$y$: $(x, y) \\to (-x, y)$:\n$A'(5, 3) \\to A''(-5, 3)$\n\nKoordinat bayangan akhir adalah $A''(-5, 3)$."
          },
          {
            "title": "Dilatasi pada Segitiga",
            "problem": "Segitiga $ABC$ dengan $A(2, 1)$, $B(4, 1)$, $C(3, 3)$ didilatasi terhadap titik asal dengan faktor skala $k = 2$. Tentukan koordinat bayangan $A'B'C'$ dan luas segitiga bayangan.",
            "solution": "Dilatasi: $(x, y) \\to (2x, 2y)$\n- $A(2,1) \\to A'(4, 2)$\n- $B(4,1) \\to B'(8, 2)$\n- $C(3,3) \\to C'(6, 6)$\n\nLuas $ABC$ dengan rumus selimut: $L = \\frac{1}{2}|alas \\times tinggi| = \\frac{1}{2} \\times 2 \\times 2 = 2$ satuan luas.\nLuas $A'B'C' = k^2 \\times L_{ABC} = 4 \\times 2 = 8$ satuan luas."
          }
        ],
        "keyFormulas": [
          {
            "label": "Translasi",
            "formula": "(x, y) \\xrightarrow{T(a,b)} (x+a, y+b)"
          },
          {
            "label": "Refleksi sumbu-x",
            "formula": "(x, y) \\to (x, -y)"
          },
          {
            "label": "Refleksi sumbu-y",
            "formula": "(x, y) \\to (-x, y)"
          },
          {
            "label": "Rotasi 90° CCW",
            "formula": "(x, y) \\to (-y, x)"
          },
          {
            "label": "Dilatasi pusat O",
            "formula": "(x, y) \\xrightarrow{D(O,k)} (kx, ky)"
          }
        ],
        "misconceptions": [
          "Pada rotasi $90^\\circ$ berlawanan arah jarum jam, bukan $(y, -x)$ melainkan $(-y, x)$. Gunakan matriks rotasi untuk memastikan.",
          "Komposisi transformasi tidak selalu komutatif — urutan penerapan sangat menentukan hasil akhir."
        ],
        "tutorTip": "Hafalkan rumus cermin dan rotasi dengan bantuan gambar koordinat. Selalu uji dengan titik (1,0) dan (0,1) untuk memverifikasi rumus transformasi yang kamu gunakan!"
      },
      "questions": [
        {
          "id": "sma12-b6-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Titik $P(3, -4)$ ditranslasikan oleh $T(-2, 5)$. Koordinat bayangan $P'$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(1, 1)$"
            },
            {
              "key": "B",
              "text": "$(5, -9)$"
            },
            {
              "key": "C",
              "text": "$(-3, 4)$"
            },
            {
              "key": "D",
              "text": "$(1, -1)$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tambahkan koordinat titik asal dengan komponen translasi (x + a, y + b).",
          "bestSolution": "**Diketahui:**\n- Titik awal $P(3, -4)$.\n- Translasi $T(-2, 5)$, artinya absis digeser $-2$ dan ordinat digeser $5$.\n\n**Ditanya:** Koordinat bayangan $P'$ setelah translasi.\n\n**Langkah Penyelesaian:**\n1. Translasi titik $(x,y)$ oleh $T(a,b)$ menghasilkan bayangan $(x+a, y+b)$.\n2. Substitusikan koordinat titik $P$ dan komponen translasi:\n$$P' = (x + a, y + b) = (3 + (-2), -4 + 5)$$\n3. Hitung operasi penjumlahannya:\n$$P' = (3 - 2, -4 + 5) = (1, 1)$$\n\n**Jawaban:** Koordinat bayangan $P'$ adalah $(1, 1)$ (Opsi A)."
        },
        {
          "id": "sma12-b6-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Titik $Q(5, -3)$ dicerminkan terhadap sumbu-$x$. Koordinat bayangan $Q'$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(-5, 3)$"
            },
            {
              "key": "B",
              "text": "$(-5, -3)$"
            },
            {
              "key": "C",
              "text": "$(3, 5)$"
            },
            {
              "key": "D",
              "text": "$(5, 3)$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Refleksi terhadap sumbu-x mengubah ordinat y menjadi -y, sedangkan absis x tetap.",
          "bestSolution": "**Diketahui:**\n- Titik awal $Q(5, -3)$.\n- Pencerminan terhadap sumbu-$x$.\n\n**Ditanya:** Koordinat bayangan $Q'$ setelah dicerminkan terhadap sumbu-$x$.\n\n**Langkah Penyelesaian:**\n1. Pencerminan terhadap sumbu-$x$ memetakan titik $(x,y)$ menjadi $(x, -y)$: absis tetap dan ordinat berubah tanda.\n2. Substitusikan koordinat titik $Q(5, -3)$ ke aturan tersebut:\n$$Q' = (x, -y) = (5, -(-3))$$\n3. Hitung tanda negatifnya:\n$$Q' = (5, 3)$$\n\n**Jawaban:** Koordinat bayangan $Q'$ adalah $(5, 3)$ (Opsi D)."
        },
        {
          "id": "sma12-b6-3",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Titik $R(-2, 7)$ dicerminkan terhadap sumbu-$y$. Koordinat bayangan $R'$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(-2, -7)$"
            },
            {
              "key": "B",
              "text": "$(7, -2)$"
            },
            {
              "key": "C",
              "text": "$(-7, -2)$"
            },
            {
              "key": "D",
              "text": "$(2, 7)$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Refleksi terhadap sumbu-y mengubah absis x menjadi -x, sedangkan ordinat y tetap.",
          "bestSolution": "**Diketahui:**\n- Titik awal $R(-2, 7)$.\n- Pencerminan terhadap sumbu-$y$.\n\n**Ditanya:** Koordinat bayangan $R'$ setelah dicerminkan terhadap sumbu-$y$.\n\n**Langkah Penyelesaian:**\n1. Pencerminan terhadap sumbu-$y$ memetakan titik $(x,y)$ menjadi $(-x, y)$: ordinat tetap dan absis berubah tanda.\n2. Substitusikan koordinat titik $R(-2, 7)$ ke aturan tersebut:\n$$R' = (-x, y) = (-(-2), 7)$$\n3. Hitung tanda negatifnya:\n$$R' = (2, 7)$$\n\n**Jawaban:** Koordinat bayangan $R'$ adalah $(2, 7)$ (Opsi D)."
        },
        {
          "id": "sma12-b6-4",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Titik $S(4, 3)$ dirotasi $90^\\circ$ berlawanan arah jarum jam terhadap titik asal. Koordinat bayangan $S'$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(-3, 4)$"
            },
            {
              "key": "B",
              "text": "$(3, -4)$"
            },
            {
              "key": "C",
              "text": "$(-4, -3)$"
            },
            {
              "key": "D",
              "text": "$(4, -3)$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Rotasi 90 derajat berlawanan arah jarum jam terhadap titik asal memetakan (x, y) menjadi (-y, x).",
          "bestSolution": "**Diketahui:**\n- Titik awal $S(4, 3)$.\n- Rotasi sebesar $90^\\circ$ berlawanan arah jarum jam terhadap titik asal $O(0,0)$.\n\n**Ditanya:** Koordinat bayangan $S'$ setelah rotasi.\n\n**Langkah Penyelesaian:**\n1. Rotasi $90^\\circ$ berlawanan arah jarum jam terhadap titik asal memetakan $(x,y)$ menjadi $(-y, x)$.\n2. Substitusikan koordinat titik $S(4, 3)$ ke aturan rotasi tersebut:\n$$S' = (-y, x) = (-3, 4)$$\n3. Jadi, absis bayangan adalah negatif ordinat semula dan ordinat bayangan adalah absis semula.\n\n**Jawaban:** Koordinat bayangan $S'$ adalah $(-3, 4)$ (Opsi A)."
        },
        {
          "id": "sma12-b6-5",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Titik $T(6, -2)$ didilatasi terhadap titik asal dengan faktor skala $k = \\frac{1}{2}$. Koordinat bayangan $T'$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(3, -1)$"
            },
            {
              "key": "B",
              "text": "$(12, -4)$"
            },
            {
              "key": "C",
              "text": "$(-3, 1)$"
            },
            {
              "key": "D",
              "text": "$(6, -1)$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Dilatasi dengan pusat (0,0) dan faktor skala k mengalikan setiap koordinat dengan k: (kx, ky).",
          "bestSolution": "**Diketahui:**\n- Titik awal $T(6, -2)$.\n- Dilatasi terhadap titik asal $O(0,0)$ dengan faktor skala $k = \\frac{1}{2}$.\n\n**Ditanya:** Koordinat bayangan $T'$ setelah dilatasi.\n\n**Langkah Penyelesaian:**\n1. Dilatasi dengan pusat titik asal dan faktor skala $k$ memetakan $(x,y)$ menjadi $(kx, ky)$.\n2. Substitusikan koordinat titik $T$ dan faktor skala $k = \\frac{1}{2}$:\n$$T' = \\left(\\frac{1}{2} \\times 6, \\frac{1}{2} \\times (-2)\\right)$$\n3. Hitung hasil perkalian masing-masing koordinat:\n$$T' = (3, -1)$$\n\n**Jawaban:** Koordinat bayangan $T'$ adalah $(3, -1)$ (Opsi A)."
        },
        {
          "id": "sma12-b6-6",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Titik $U(2, 5)$ dicerminkan terhadap garis $y = x$. Koordinat bayangan $U'$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(-5, -2)$"
            },
            {
              "key": "B",
              "text": "$(2, 5)$"
            },
            {
              "key": "C",
              "text": "$(5, 2)$"
            },
            {
              "key": "D",
              "text": "$(-2, -5)$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Pencerminan terhadap garis y = x menukar posisi koordinat x dan y menjadi (y, x).",
          "bestSolution": "**Diketahui:**\n- Titik awal $U(2, 5)$.\n- Pencerminan terhadap garis $y = x$.\n\n**Ditanya:** Koordinat bayangan $U'$ setelah dicerminkan terhadap garis $y = x$.\n\n**Langkah Penyelesaian:**\n1. Pencerminan terhadap garis $y = x$ memetakan titik $(x,y)$ menjadi $(y, x)$: kedua koordinat ditukar posisinya.\n2. Substitusikan koordinat titik $U(2, 5)$ ke aturan tersebut:\n$$U' = (y, x) = (5, 2)$$\n3. Jadi, absis bayangan adalah ordinat semula dan ordinat bayangan adalah absis semula.\n\n**Jawaban:** Koordinat bayangan $U'$ adalah $(5, 2)$ (Opsi C)."
        },
        {
          "id": "sma12-b6-7",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Titik $V(3, 4)$ dirotasi $180^\\circ$ terhadap titik asal. Koordinat bayangan $V'$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(3, -4)$"
            },
            {
              "key": "B",
              "text": "$(-4, 3)$"
            },
            {
              "key": "C",
              "text": "$(-3, -4)$"
            },
            {
              "key": "D",
              "text": "$(4, -3)$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Rotasi 180 derajat terhadap titik asal memetakan (x, y) menjadi (-x, -y).",
          "bestSolution": "**Diketahui:**\n- Titik awal $V(3, 4)$.\n- Rotasi sebesar $180^\\circ$ terhadap titik asal $O(0,0)$.\n\n**Ditanya:** Koordinat bayangan $V'$ setelah rotasi.\n\n**Langkah Penyelesaian:**\n1. Rotasi $180^\\circ$ terhadap titik asal memetakan titik $(x,y)$ menjadi $(-x, -y)$.\n2. Substitusikan koordinat titik $V(3, 4)$ ke aturan rotasi tersebut:\n$$V' = (-x, -y) = (-3, -4)$$\n3. Rotasi setengah putaran ini sama dengan pencerminan terhadap titik asal, sehingga kedua tanda koordinat berubah.\n\n**Jawaban:** Koordinat bayangan $V'$ adalah $(-3, -4)$ (Opsi C)."
        },
        {
          "id": "sma12-b6-8",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Titik $W(2, 3)$ ditranslasikan oleh $T(1, -2)$ kemudian dirotasi $90^\\circ$ CCW terhadap titik asal. Koordinat bayangan akhir $W''$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(3, 1)$"
            },
            {
              "key": "B",
              "text": "$(-1, 3)$"
            },
            {
              "key": "C",
              "text": "$(-3, 1)$"
            },
            {
              "key": "D",
              "text": "$(1, 3)$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Lakukan translasi terlebih dahulu, kemudian terapkan rumus rotasi 90 derajat CCW (-y, x) pada hasil bayangan translasi.",
          "bestSolution": "**Diketahui:**\n- Titik awal $W(2, 3)$.\n- Translasi pertama $T(1, -2)$.\n- Dilanjutkan rotasi $90^\\circ$ berlawanan arah jarum jam (CCW) terhadap titik asal.\n\n**Ditanya:** Koordinat bayangan akhir $W''$.\n\n**Langkah Penyelesaian:**\n1. Terapkan translasi terlebih dahulu:\n$$W' = (2 + 1, 3 + (-2)) = (3, 1)$$\n2. Rotasi $90^\\circ$ CCW terhadap titik asal memetakan $(x,y)$ menjadi $(-y, x)$. Substitusikan titik $W'(3,1)$:\n$$W'' = (-1, 3)$$\n3. Jadi, koordinat bayangan akhir setelah kedua transformasi adalah $(-1, 3)$.\n\n**Jawaban:** Koordinat bayangan akhir $W''$ adalah $(-1, 3)$ (Opsi B)."
        },
        {
          "id": "sma12-b6-9",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Segitiga $ABC$ dengan luas 12 cm² didilatasi dengan faktor skala $k = 3$. Luas segitiga bayangan $A'B'C'$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "36 cm²"
            },
            {
              "key": "B",
              "text": "12 cm²"
            },
            {
              "key": "C",
              "text": "108 cm²"
            },
            {
              "key": "D",
              "text": "4 cm²"
            }
          ],
          "correctAnswer": "C",
          "hint": "Dilatasi dengan faktor $k$ mengubah luas menjadi $k^2 \\times$ luas semula.",
          "bestSolution": "**Diketahui:**\n- Luas segitiga $ABC$ mula-mula $= 12\\text{ cm}^2$.\n- Dilatasi dengan faktor skala $k = 3$.\n\n**Ditanya:** Luas segitiga bayangan $A'B'C'$.\n\n**Langkah Penyelesaian:**\n1. Dilatasi dengan faktor skala $k$ mengalikan setiap panjang sisi dengan $k$, sedangkan luas bangun merupakan besaran dua dimensi sehingga berubah sebanding $k^2$.\n2. Hitung faktor pengali luas:\n$$k^2 = 3^2 = 9$$\n3. Kalikan luas semula dengan faktor pengali luas:\n$$L' = k^2 \\times L = 9 \\times 12\\text{ cm}^2 = 108\\text{ cm}^2$$\n\n**Jawaban:** Luas segitiga bayangan $A'B'C'$ adalah $108\\text{ cm}^2$ (Opsi C)."
        },
        {
          "id": "sma12-b6-10",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Garis dengan persamaan $y = 2x + 3$ dicerminkan terhadap sumbu-$x$. Persamaan bayangan garis tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "$y = -2x - 3$"
            },
            {
              "key": "B",
              "text": "$y = 2x - 3$"
            },
            {
              "key": "C",
              "text": "$y = -2x + 3$"
            },
            {
              "key": "D",
              "text": "$y = 2x + 3$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Untuk refleksi terhadap sumbu-x, substitusikan y dengan -y ke dalam persamaan kurva.",
          "bestSolution": "**Diketahui:**\n- Garis awal dengan persamaan $y = 2x + 3$.\n- Dicerminkan terhadap sumbu-$x$.\n\n**Ditanya:** Persamaan bayangan garis setelah refleksi.\n\n**Langkah Penyelesaian:**\n1. Pencerminan terhadap sumbu-$x$ memetakan titik $(x,y)$ menjadi $(x, -y)$. Jika titik $(x', y')$ adalah bayangan, maka $x' = x$ dan $y' = -y$, sehingga $x = x'$ dan $y = -y'$.\n2. Substitusikan $x = x'$ dan $y = -y'$ ke persamaan garis awal:\n$$-y' = 2x' + 3$$\n3. Kalikan kedua ruas dengan $-1$ untuk memperoleh persamaan dalam $x'$ dan $y'$, lalu hilangkan tanda aksen:\n$$y' = -2x' - 3 \\implies y = -2x - 3$$\n\n**Jawaban:** Persamaan bayangan garis tersebut adalah $y = -2x - 3$ (Opsi A)."
        },
        {
          "id": "sma12-b6-11",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Titik $A(3, 5)$ dicerminkan terhadap garis $y = -x$. Koordinat bayangan $A'$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(5, 3)$"
            },
            {
              "key": "B",
              "text": "$(-5, -3)$"
            },
            {
              "key": "C",
              "text": "$(-3, -5)$"
            },
            {
              "key": "D",
              "text": "$(5, -3)$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Pencerminan terhadap garis y = -x memetakan (x, y) menjadi (-y, -x).",
          "bestSolution": "**Diketahui:**\n- Titik awal $A(3, 5)$.\n- Pencerminan terhadap garis $y = -x$.\n\n**Ditanya:** Koordinat bayangan $A'$ setelah dicerminkan terhadap garis $y = -x$.\n\n**Langkah Penyelesaian:**\n1. Pencerminan terhadap garis $y = -x$ memetakan titik $(x,y)$ menjadi $(-y, -x)$: koordinat ditukar lalu keduanya diberi tanda negatif.\n2. Substitusikan koordinat titik $A(3, 5)$ ke aturan tersebut:\n$$A' = (-y, -x) = (-5, -3)$$\n3. Jadi, bayangannya berada di kuadran III dengan koordinat $(-5, -3)$.\n\n**Jawaban:** Koordinat bayangan $A'$ adalah $(-5, -3)$ (Opsi B)."
        },
        {
          "id": "sma12-b6-12",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Titik $P(4, 2)$ dirotasi $90^\\circ$ searah jarum jam terhadap titik asal, lalu dicerminkan terhadap sumbu-$y$. Koordinat bayangan akhir adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(2, -4)$"
            },
            {
              "key": "B",
              "text": "$(-4, 2)$"
            },
            {
              "key": "C",
              "text": "$(-2, -4)$"
            },
            {
              "key": "D",
              "text": "$(2, 4)$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Terapkan rotasi 90 derajat searah jarum jam (y, -x), lalu lanjutkan dengan refleksi terhadap sumbu-y.",
          "bestSolution": "**Diketahui:**\n- Titik awal $P(4, 2)$.\n- Transformasi pertama: rotasi $90^\\circ$ searah jarum jam (CW) terhadap titik asal.\n- Transformasi kedua: pencerminan terhadap sumbu-$y$.\n\n**Ditanya:** Koordinat bayangan akhir titik $P$.\n\n**Langkah Penyelesaian:**\n1. Rotasi $90^\\circ$ searah jarum jam terhadap titik asal memetakan $(x,y)$ menjadi $(y, -x)$. Substitusikan $P(4,2)$:\n$$P' = (2, -4)$$\n2. Pencerminan terhadap sumbu-$y$ memetakan $(x,y)$ menjadi $(-x, y)$. Substitusikan $P'(2,-4)$:\n$$P'' = (-2, -4)$$\n3. Jadi, koordinat bayangan akhirnya adalah $(-2, -4)$.\n\n**Jawaban:** Koordinat bayangan akhir adalah $(-2, -4)$ (Opsi C)."
        },
        {
          "id": "sma12-b6-13",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Titik $B(-3, 2)$ didilatasi terhadap titik asal dengan faktor skala $k = -2$. Koordinat bayangan $B'$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(6, -4)$"
            },
            {
              "key": "B",
              "text": "$(-6, 4)$"
            },
            {
              "key": "C",
              "text": "$(6, 4)$"
            },
            {
              "key": "D",
              "text": "$(-6, -4)$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kalikan setiap koordinat titik dengan faktor skala k, di mana k bernilai negatif.",
          "bestSolution": "**Diketahui:**\n- Titik awal $B(-3, 2)$.\n- Dilatasi terhadap titik asal $O(0,0)$ dengan faktor skala $k = -2$.\n\n**Ditanya:** Koordinat bayangan $B'$ setelah dilatasi.\n\n**Langkah Penyelesaian:**\n1. Dilatasi berpusat di titik asal memetakan $(x,y)$ menjadi $(kx, ky)$.\n2. Substitusikan koordinat titik $B(-3, 2)$ dan faktor skala $k = -2$:\n$$B' = (k \\times x, k \\times y) = ((-2)(-3), (-2)(2))$$\n3. Hitung hasil perkalian tanda bilangan:\n$$B' = (6, -4)$$\nKarena $k$ negatif, bayangan terletak di seberang titik asal.\n\n**Jawaban:** Koordinat bayangan $B'$ adalah $(6, -4)$ (Opsi A)."
        },
        {
          "id": "sma12-b6-14",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Titik $P(3, 5)$ dirotasi sebesar $90^\\circ$ berlawanan arah jarum jam terhadap titik pusat $(1, 1)$. Koordinat bayangan titik $P'$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(-1, 3)$"
            },
            {
              "key": "B",
              "text": "$(-3, 3)$"
            },
            {
              "key": "C",
              "text": "$(3, -1)$"
            },
            {
              "key": "D",
              "text": "$(-3, -1)$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Geser titik pusat ke $(0,0)$ dengan mengurangkan $(1,1)$, terapkan rumus rotasi $90^\\circ$ CCW $(-y, x)$, lalu kembalikan geserannya.",
          "bestSolution": "**Diketahui:**\n- Titik awal $P(3, 5)$.\n- Pusat rotasi $(1, 1)$.\n- Rotasi sebesar $90^\\circ$ berlawanan arah jarum jam (CCW).\n\n**Ditanya:** Koordinat bayangan titik $P'$.\n\n**Langkah Penyelesaian:**\n1. Geser sistem koordinat sehingga pusat rotasi $(1,1)$ menjadi titik asal dengan mengurangkan $(1,1)$ pada koordinat titik $P$:\n$$x - 1 = 3 - 1 = 2, \\quad y - 1 = 5 - 1 = 4$$\n2. Terapkan rotasi $90^\\circ$ CCW terhadap titik asal, yaitu $(x,y)$ menjadi $(-y, x)$, pada koordinat relatif $(2,4)$:\n$$x' = -4, \\quad y' = 2$$\n3. Kembalikan pergeseran pusat dengan menambahkan $(1,1)$:\n$$P' = (-4 + 1, 2 + 1) = (-3, 3)$$\n\n**Jawaban:** Koordinat bayangan titik $P'$ adalah $(-3, 3)$ (Opsi B)."
        },
        {
          "id": "sma12-b6-15",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Titik $D(1, 2)$ ditranslasikan oleh $T(3, -1)$, kemudian didilatasi dengan pusat $O$ dan $k = 2$. Koordinat bayangan akhir $D''$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(4, 2)$"
            },
            {
              "key": "B",
              "text": "$(8, -2)$"
            },
            {
              "key": "C",
              "text": "$(2, 8)$"
            },
            {
              "key": "D",
              "text": "$(8, 2)$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Terapkan rumus translasi pada koordinat titik awal terlebih dahulu, lalu kalikan kedua koordinat hasilnya dengan faktor dilatasi pusat $(0,0)$.",
          "bestSolution": "**Diketahui:**\n- Titik awal $D(1, 2)$.\n- Translasi $T(3, -1)$.\n- Dilanjutkan dilatasi berpusat di titik asal $O$ dengan faktor skala $k = 2$.\n\n**Ditanya:** Koordinat bayangan akhir $D''$.\n\n**Langkah Penyelesaian:**\n1. Terapkan translasi terlebih dahulu:\n$$D' = (1 + 3, 2 + (-1)) = (4, 1)$$\n2. Dilatasi berpusat di titik asal dengan faktor skala $k$ memetakan $(x,y)$ menjadi $(kx, ky)$. Substitusikan $D'(4,1)$ dan $k = 2$:\n$$D'' = (2 \\times 4, 2 \\times 1) = (8, 2)$$\n\n**Jawaban:** Koordinat bayangan akhir $D''$ adalah $(8, 2)$ (Opsi D)."
        },
        {
          "id": "sma12-b6-16",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Sebuah persegi panjang dengan luas 20 cm² didilatasi dengan faktor skala $k = \\frac{1}{2}$. Luas bayangan persegi panjang tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "10 cm²"
            },
            {
              "key": "B",
              "text": "40 cm²"
            },
            {
              "key": "C",
              "text": "5 cm²"
            },
            {
              "key": "D",
              "text": "80 cm²"
            }
          ],
          "correctAnswer": "C",
          "hint": "Luas bangun bayangan setelah dilatasi dengan faktor skala $k$ menjadi $k^2$ kali luas bangun semula.",
          "bestSolution": "**Diketahui:**\n- Luas persegi panjang mula-mula $= 20\\text{ cm}^2$.\n- Dilatasi dengan faktor skala $k = \\frac{1}{2}$.\n\n**Ditanya:** Luas bayangan persegi panjang setelah dilatasi.\n\n**Langkah Penyelesaian:**\n1. Dilatasi dengan faktor skala $k$ mengubah luas bangun menjadi $k^2$ kali luas semula karena luas adalah besaran dua dimensi.\n2. Hitung faktor pengali luas:\n$$k^2 = \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$$\n3. Kalikan luas semula dengan faktor pengali tersebut:\n$$L' = \\frac{1}{4} \\times 20\\text{ cm}^2 = 5\\text{ cm}^2$$\n\n**Jawaban:** Luas bayangan persegi panjang tersebut adalah $5\\text{ cm}^2$ (Opsi C)."
        },
        {
          "id": "sma12-b6-17",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Titik $E(-4, 0)$ dirotasi $90^\\circ$ berlawanan arah jarum jam terhadap titik asal. Koordinat bayangan $E'$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(0, 4)$"
            },
            {
              "key": "B",
              "text": "$(4, 0)$"
            },
            {
              "key": "C",
              "text": "$(-4, 0)$"
            },
            {
              "key": "D",
              "text": "$(0, -4)$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan aturan rotasi 90 derajat berlawanan arah jarum jam terhadap titik asal: (x, y) -> (-y, x).",
          "bestSolution": "**Diketahui:**\n- Titik awal $E(-4, 0)$.\n- Rotasi sebesar $90^\\circ$ berlawanan arah jarum jam terhadap titik asal $O(0,0)$.\n\n**Ditanya:** Koordinat bayangan $E'$ setelah rotasi.\n\n**Langkah Penyelesaian:**\n1. Rotasi $90^\\circ$ berlawanan arah jarum jam terhadap titik asal memetakan $(x,y)$ menjadi $(-y, x)$.\n2. Substitusikan koordinat titik $E(-4, 0)$:\n$$E' = (-y, x) = (-0, -4)$$\n3. Karena $-0 = 0$, koordinat bayangannya adalah:\n$$E' = (0, -4)$$\n\n**Jawaban:** Koordinat bayangan $E'$ adalah $(0, -4)$ (Opsi D)."
        },
        {
          "id": "sma12-b6-18",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Titik $F(2, -1)$ dicerminkan terhadap garis $x = 3$. Koordinat bayangan $F'$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(3, -1)$"
            },
            {
              "key": "B",
              "text": "$(2, 1)$"
            },
            {
              "key": "C",
              "text": "$(-2, -1)$"
            },
            {
              "key": "D",
              "text": "$(4, -1)$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Rumus pencerminan titik (x, y) terhadap garis vertikal x = h adalah (2h - x, y).",
          "bestSolution": "**Diketahui:**\n- Titik awal $F(2, -1)$.\n- Pencerminan terhadap garis vertikal $x = 3$.\n\n**Ditanya:** Koordinat bayangan $F'$ setelah dicerminkan terhadap garis $x = 3$.\n\n**Langkah Penyelesaian:**\n1. Pencerminan titik $(x,y)$ terhadap garis vertikal $x = h$ menghasilkan bayangan $(2h - x, y)$: ordinat tetap dan absis dicerminkan terhadap $h$.\n2. Substitusikan $h = 3$ dan koordinat titik $F(2, -1)$:\n$$F' = (2(3) - 2, -1)$$\n3. Hitung operasi hitungnya:\n$$F' = (6 - 2, -1) = (4, -1)$$\n\n**Jawaban:** Koordinat bayangan $F'$ adalah $(4, -1)$ (Opsi D)."
        },
        {
          "id": "sma12-b6-19",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Titik $G(5, 3)$ dicerminkan terhadap titik asal $O(0,0)$. Koordinat bayangan $G'$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(5, -3)$"
            },
            {
              "key": "B",
              "text": "$(-5, -3)$"
            },
            {
              "key": "C",
              "text": "$(-5, 3)$"
            },
            {
              "key": "D",
              "text": "$(3, 5)$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Pencerminan terhadap titik asal (0,0) sama dengan rotasi 180 derajat, mengubah (x, y) menjadi (-x, -y).",
          "bestSolution": "**Diketahui:**\n- Titik awal $G(5, 3)$.\n- Pencerminan terhadap titik asal $O(0,0)$.\n\n**Ditanya:** Koordinat bayangan $G'$ setelah dicerminkan terhadap titik asal.\n\n**Langkah Penyelesaian:**\n1. Pencerminan terhadap titik asal $(0,0)$ sama dengan rotasi $180^\\circ$, yaitu memetakan $(x,y)$ menjadi $(-x, -y)$.\n2. Substitusikan koordinat titik $G(5, 3)$ ke aturan tersebut:\n$$G' = (-x, -y) = (-5, -3)$$\n3. Jadi, kedua koordinat berubah tanda dan bayangannya berada di kuadran III.\n\n**Jawaban:** Koordinat bayangan $G'$ adalah $(-5, -3)$ (Opsi B)."
        },
        {
          "id": "sma12-b6-20",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Bayangan titik $H$ setelah dirotasi $90^\\circ$ CCW terhadap titik asal adalah $H'(3, -5)$. Koordinat titik $H$ semula adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(5, 3)$"
            },
            {
              "key": "B",
              "text": "$(-5, -3)$"
            },
            {
              "key": "C",
              "text": "$(-3, 5)$"
            },
            {
              "key": "D",
              "text": "$(3, 5)$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan invers dari rotasi 90 derajat CCW untuk menentukan koordinat titik asal sebelum ditransformasi.",
          "bestSolution": "**Diketahui:**\n- Bayangan titik $H$ setelah rotasi $90^\\circ$ CCW terhadap titik asal adalah $H'(3, -5)$.\n- Aturan rotasi: $(x,y)$ menjadi $(-y, x)$.\n\n**Ditanya:** Koordinat titik $H$ semula.\n\n**Langkah Penyelesaian:**\n1. Misalkan titik asal $H(x,y)$. Rotasi $90^\\circ$ CCW terhadap titik asal menghasilkan:\n$$H' = (-y, x) = (3, -5)$$\n2. Samakan komponen koordinatnya untuk memperoleh $x$ dan $y$:\n$$-y = 3 \\implies y = -3$$\n$$x = -5$$\n3. Jadi, titik asal sebelum dirotasi adalah $H(-5, -3)$. Sebagai pemeriksaan, rotasi $(-5,-3)$ oleh $90^\\circ$ CCW menghasilkan $(-(-3), -5) = (3, -5)$, sesuai dengan $H'$.\n\n**Jawaban:** Koordinat titik $H$ semula adalah $(-5, -3)$ (Opsi B)."
        }
      ]
    }
  ]
};
