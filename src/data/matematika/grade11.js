/**
 * Data Kurikulum Kelas 11 SMA
 */

export const grade11Data = {
  "grade": 11,
  "level": "SMA",
  "phase": "Fase F",
  "description": "Kurikulum Merdeka: Matematika Wajib (Komposisi Fungsi, Limit, Turunan, Integral, Statistika, Peluang, Lingkaran) dan Matematika Lanjut (Trigonometri, Program Linear, Transformasi Geometri)",
  "chapters": [
    {
      "id": "sma11-bab1-fungsi-invers",
      "title": "Bab 1: Komposisi Fungsi dan Fungsi Invers",
      "track": "WAJIB",
      "trackLabel": "Matematika Utama (Wajib)",
      "summary": {
        "overview": "Dalam dunia industri dan manufaktur modern, pengolahan bahan mentah menjadi produk jadi tidak terjadi dalam satu tahapan tunggal, melainkan melalui serangkaian mesin berantai. Bahan kayu gelondongan pertama-tama dipotong menjadi lembaran papan oleh mesin pertama, lalu lembaran tersebut dihaluskan dan dirakit menjadi furnitur oleh mesin kedua. Jika setiap tahapan mesin dimodelkan sebagai fungsi matematis, maka penggabungan proses berurutan tersebut adalah esensi dari konsep Komposisi Fungsi, di mana luaran (output) dari mesin pertama langsung menjadi masukan (input) bagi mesin berikutnya.\n\nSebaliknya, dalam bidang keamanan data, teknologi perbankan, dan kriptografi, informasi rahasia diacak menggunakan fungsi enkripsi tertentu. Agar pesan asli dapat dibaca kembali oleh penerima yang berhak, sistem memerlukan suatu proses pembalikan yang tepat dan terukur. Proses pembalikan ini dimodelkan melalui konsep Fungsi Invers. Fungsi invers memungkinkan kita melacak kembali nilai asal dari suatu hasil perhitungan, seperti halnya mengonversi skala suhu Celsius ke Fahrenheit dan sebaliknya, atau menghitung kebutuhan bahan baku awal berdasarkan target produksi akhir.\n\nSecara matematis, tidak semua hubungan atau relasi dapat dibalikkan secara unik. Bab ini membekali siswa dengan pemahaman mendalam mengenai syarat formal suatu relasi untuk menjadi fungsi (domain, kodomain, range), operasi aljabar fungsi, aljabar komposisi $(f \\circ g)(x)$, serta kriteria ketat fungsi bijektif (satu-satu dan pada) agar suatu fungsi memiliki fungsi invers yang valid. Pemahaman ini merupakan fondasi vital bagi kalkulus lanjut dan rekayasa perangkat lunak.",
        "coreConcepts": [
          "Konsep dan Notasi Fungsi: Relasi khusus yang memasangkan setiap anggota himpunan daerah asal (domain $D_f$) dengan tepat satu anggota himpunan daerah kawan (kodomain $K_f$). Himpunan semua nilai luaran yang dihasilkan disebut daerah hasil (range $R_f$).",
          "Operasi Aljabar Fungsi: Dua fungsi atau lebih dapat dijumlahkan $(f + g)(x) = f(x) + g(x)$, dikurangkan $(f - g)(x) = f(x) - g(x)$, dikalikan $(f \\cdot g)(x) = f(x) \\cdot g(x)$, dan dibagi $(f/g)(x) = \\frac{f(x)}{g(x)}$ dengan syarat $g(x) \\neq 0$. Domain hasil operasi adalah irisan dari domain masing-masing fungsi.",
          "Komposisi Fungsi $(f \\circ g)(x)$: Penggabungan berurutan dua fungsi di mana $(f \\circ g)(x) = f(g(x))$. Syarat agar $(f \\circ g)(x)$ terdefinisi adalah irisan daerah hasil $g$ dengan daerah asal $f$ bukan himpunan kosong ($R_g \\cap D_f \\neq \\emptyset$). Sifat utama: umumnya TIDAK komutatif ($(f \\circ g)(x) \\neq (g \\circ f)(x)$), namun memenuhi sifat ASOSIATIF: $((f \\circ g) \\circ h)(x) = (f \\circ (g \\circ h))(x)$.",
          "Fungsi Invers ($f^{-1}$): Pemetaan yang mengembalikan elemen dari daerah hasil kembali ke daerah asal semula, yaitu $f(x) = y \\iff f^{-1}(y) = x$. Syarat mutlak keberadaan fungsi invers adalah fungsi $f$ harus bersifat BIJEKTIF (injektif sekaligus surjektif).",
          "Sifat Invers dan Komposisi:\n- Komposisi dengan invers menghasilkan fungsi identitas: $(f \\circ f^{-1})(x) = (f^{-1} \\circ f)(x) = x$.\n- Invers dari fungsi komposisi mengalami pembalikan urutan pengerjaan: $(f \\circ g)^{-1}(x) = (g^{-1} \\circ f^{-1})(x)$."
        ],
        "workedExamples": [
          {
            "title": "Komposisi Berantai pada Model Diskon Toko Ritel",
            "problem": "Sebuah toko pakaian memberikan promo ganda: diskon langsung 20% yang dinyatakan dengan fungsi $f(x) = 0{,}8x$, kemudian potongan kupon belanja sebesar Rp25.000 yang dinyatakan dengan fungsi $g(x) = x - 25.000$, dengan $x$ adalah harga label pakaian dalam rupiah. Tentukan rumus harga akhir jika diskon 20% diterapkan terlebih dahulu sebelum kupon belanja, dan hitung harga yang harus dibayar untuk baju seharga Rp150.000.",
            "solution": "Langkah 1: Menentukan urutan komposisi fungsi.\nKarena diskon 20% ($f$) diterapkan terlebih dahulu, maka $x$ masuk ke fungsi $f$, lalu hasilnya diproses oleh fungsi kupon $g$. Dengan demikian, model matematisnya adalah $(g \\circ f)(x)$.\n\nLangkah 2: Menjabarkan rumus komposisi $(g \\circ f)(x)$:\n$$(g \\circ f)(x) = g(f(x)) = g(0{,}8x) = 0{,}8x - 25.000$$\n\nLangkah 3: Menghitung untuk harga label $x = 150.000$:\n$$(g \\circ f)(150.000) = 0{,}8(150.000) - 25.000 = 120.000 - 25.000 = 95.000$$\nJadi, harga yang harus dibayar pembeli adalah **Rp95.000,00**."
          },
          {
            "title": "Menentukan Rumus Invers Fungsi Pecahan Linear Bersyarat",
            "problem": "Tentukan rumus fungsi invers dari $f(x) = \\frac{4x + 5}{2x - 3}$ untuk domain $x \\neq \\frac{3}{2}$, serta tentukan nilai dari $f^{-1}(3)$.",
            "solution": "Langkah 1: Nyatakan fungsi dalam persamaan $y = f(x)$:\n$$y = \\frac{4x + 5}{2x - 3}$$\n\nLangkah 2: Kalikan kedua ruas dengan penyebut $(2x - 3)$:\n$$y(2x - 3) = 4x + 5 \\implies 2xy - 3y = 4x + 5$$\n\nLangkah 3: Kumpulkan semua suku yang memuat variabel $x$ di ruas kiri dan suku lainnya di ruas kanan:\n$$2xy - 4x = 3y + 5$$\n$$x(2y - 4) = 3y + 5 \\implies x = \\frac{3y + 5}{2y - 4}$$\n\nLangkah 4: Ganti variabel $y$ dengan $x$ untuk mendapatkan $f^{-1}(x)$:\n$$f^{-1}(x) = \\frac{3x + 5}{2x - 4} \\quad \\text{dengan syarat } x \\neq 2$$\n\nLangkah 5: Evaluasi nilai $f^{-1}(3)$:\n$$f^{-1}(3) = \\frac{3(3) + 5}{2(3) - 4} = \\frac{9 + 5}{6 - 4} = \\frac{14}{2} = 7$$\nJadi, fungsi inversnya adalah **$f^{-1}(x) = \\frac{3x + 5}{2x - 4}$** dan nilai $f^{-1}(3) = 7$."
          }
        ],
        "keyFormulas": [
          {
            "label": "Komposisi Fungsi",
            "formula": "(f \\circ g)(x) = f(g(x))"
          },
          {
            "label": "Invers Pecahan Linear",
            "formula": "f(x) = \\frac{ax + b}{cx + d} \\implies f^{-1}(x) = \\frac{-dx + b}{cx - a} \\quad \\left(x \\neq \\frac{a}{c}\\right)"
          },
          {
            "label": "Invers Komposisi Berbalik",
            "formula": "(f \\circ g)^{-1}(x) = (g^{-1} \\circ f^{-1})(x)"
          },
          {
            "label": "Identitas Komposisi Invers",
            "formula": "(f \\circ f^{-1})(x) = (f^{-1} \\circ f)(x) = x"
          }
        ],
        "misconceptions": [
          "Menganggap komposisi fungsi sama dengan perkalian aljabar biasa: $(f \\circ g)(x) \\neq f(x) \\cdot g(x)$. Pada komposisi, nilai output $g(x)$ disubstitusikan ke dalam setiap variabel $x$ pada fungsi $f$.",
          "Keliru dalam urutan pembalikan fungsi komposisi: sering mengira $(f \\circ g)^{-1}(x) = f^{-1}(g^{-1}(x))$. Urutan yang benar harus dibalik, yaitu $(g^{-1} \\circ f^{-1})(x)$, sebagaimana analogi memakai kaus kaki lalu sepatu yang dilepas dengan urutan sepatu terlebih dahulu lalu kaus kaki."
        ],
        "tutorTip": "Trik cepat invers pecahan linear $f(x) = \\frac{ax + b}{cx + d}$: cukup tukar posisi angka $a$ dan $d$ pada diagonal utama, lalu ubah kedua tandanya (kalikan dengan $-1$). Angka $b$ dan $c$ posisinya tetap tidak berubah!"
      },
      "questions": [
        {
          "id": "sma11-b1-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Diketahui fungsi $f(x) = 2x - 3$ dan $g(x) = x^2 + 1$. Nilai dari komposisi $(f \\circ g)(2)$ adalah...",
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
              "text": "7"
            },
            {
              "key": "D",
              "text": "9"
            }
          ],
          "correctAnswer": "C",
          "hint": "Hitung terlebih dahulu luaran fungsi dalam yaitu $g(2)$, lalu masukkan hasilnya sebagai masukan fungsi luar $f$.",
          "bestSolution": "**Diketahui:**\n- $f(x) = 2x - 3$\n- $g(x) = x^2 + 1$\n\n**Ditanya:** Nilai $(f \\circ g)(2)$.\n\n**Langkah Penyelesaian:**\n1. Hitung fungsi yang dikerjakan lebih dulu, yaitu $g(2)$:\n$$g(2) = 2^2 + 1 = 4 + 1 = 5$$\n2. Substitusikan $g(2) = 5$ ke dalam fungsi $f$:\n$$(f \\circ g)(2) = f(g(2)) = f(5) = 2(5) - 3 = 10 - 3 = 7$$\n\n**Jawaban:** $7$ (Opsi C).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Model Komposisi Fungsi f(g(x))",
              "caption": "*Transformasi input domain bertahap melalui mesin pemetaan g lalu f",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "Domain x",
                      "width": 80,
                      "color": "blue"
                    },
                    {
                      "label": "Mesin g(x)",
                      "width": 100,
                      "color": "green"
                    },
                    {
                      "label": "Output f(g(x))",
                      "width": 120,
                      "color": "amber"
                    }
                  ],
                  "totalLabel": "f ∘ g"
                }
              ],
              "target": "f(g(x))",
              "targetLabel": "Nilai Komposisi"
            }
          }
        },
        {
          "id": "sma11-b1-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Jika $f(x) = 3x + 7$, maka rumus fungsi invers $f^{-1}(x)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{x + 7}{3}$"
            },
            {
              "key": "B",
              "text": "$3x - 7$"
            },
            {
              "key": "C",
              "text": "$\\frac{7 - x}{3}$"
            },
            {
              "key": "D",
              "text": "$\\frac{x - 7}{3}$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Nyatakan fungsi sebagai $y = f(x)$, lalu ubah susunan persamaannya untuk menyatakan $x$ dalam variabel $y$.",
          "bestSolution": "**Diketahui:** $f(x) = 3x + 7$\n\n**Ditanya:** Rumus fungsi invers $f^{-1}(x)$.\n\n**Langkah Penyelesaian:**\n1. Misalkan $y = f(x)$:\n$$y = 3x + 7$$\n2. Kurangi kedua ruas dengan 7, lalu bagi dengan 3 untuk mengisolasi $x$:\n$$y - 7 = 3x \\implies x = \\frac{y - 7}{3}$$\n3. Ganti variabel $y$ dengan $x$:\n$$f^{-1}(x) = \\frac{x - 7}{3}$$\n\n**Jawaban:** $f^{-1}(x) = \\frac{x - 7}{3}$ (Opsi D)."
        },
        {
          "id": "sma11-b1-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Invers dari fungsi pecahan linear $f(x) = \\frac{3x - 2}{5x + 4}$ dengan $x \\neq -\\frac{4}{5}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$f^{-1}(x) = \\frac{4x - 2}{5x + 3}$"
            },
            {
              "key": "B",
              "text": "$f^{-1}(x) = \\frac{-4x - 2}{5x - 3}$"
            },
            {
              "key": "C",
              "text": "$f^{-1}(x) = \\frac{5x + 4}{3x - 2}$"
            },
            {
              "key": "D",
              "text": "$f^{-1}(x) = \\frac{-3x - 2}{5x - 4}$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus cepat invers fungsi pecahan linear $f(x) = \\frac{ax+b}{cx+d} \\implies f^{-1}(x) = \\frac{-dx+b}{cx-a}$.",
          "bestSolution": "**Diketahui:** $f(x) = \\frac{3x - 2}{5x + 4}$\n\n**Konsep:** Untuk $f(x) = \\frac{ax + b}{cx + d}$, inversnya adalah $f^{-1}(x) = \\frac{-dx + b}{cx - a}$.\n\n**Langkah Penyelesaian:**\n1. Identifikasi koefisien:\n$$a = 3,\\quad b = -2,\\quad c = 5,\\quad d = 4$$\n2. Substitusikan ke rumus invers:\n$$f^{-1}(x) = \\frac{-4x + (-2)}{5x - 3} = \\frac{-4x - 2}{5x - 3}$$\n\n**Jawaban:** $f^{-1}(x) = \\frac{-4x - 2}{5x - 3}$ (Opsi B)."
        },
        {
          "id": "sma11-b1-4",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diketahui $f(x) = 2x + 1$ dan $(f \\circ g)(x) = 4x^2 - 6x + 5$. Rumus fungsi $g(x)$ yang memenuhi adalah...",
          "options": [
            {
              "key": "A",
              "text": "$2x^2 - 3x + 4$"
            },
            {
              "key": "B",
              "text": "$2x^2 - 3x + 2$"
            },
            {
              "key": "C",
              "text": "$4x^2 - 6x + 4$"
            },
            {
              "key": "D",
              "text": "$2x^2 + 3x + 2$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Substitusikan $g(x)$ ke dalam fungsi $f$, lalu samakan hasilnya dengan rumus komposisi yang diketahui.",
          "bestSolution": "**Diketahui:**\n- $f(x) = 2x + 1$\n- $(f \\circ g)(x) = 4x^2 - 6x + 5$\n\n**Ditanya:** Rumus $g(x)$.\n\n**Langkah Penyelesaian:**\n1. Nyatakan komposisi dalam bentuk $g(x)$:\n$$(f \\circ g)(x) = f(g(x)) = 2g(x) + 1$$\n2. Samakan dengan bentuk yang diketahui:\n$$2g(x) + 1 = 4x^2 - 6x + 5$$\n3. Kurangi kedua ruas dengan 1, lalu bagi dengan 2:\n$$2g(x) = 4x^2 - 6x + 4 \\implies g(x) = 2x^2 - 3x + 2$$\n\n**Jawaban:** $g(x) = 2x^2 - 3x + 2$ (Opsi B)."
        },
        {
          "id": "sma11-b1-5",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah pabrik kue memproduksi biskuit melalui dua mesin. Mesin I mengolah $x$ kg tepung terigu menjadi $m$ kg adonan dasar dengan fungsi $m = f(x) = 1{,}5x + 2$. Mesin II mencetak adonan dasar menjadi biskuit siap kemas dengan fungsi $g(m) = 2m - 1$. Jika pabrik berhasil memproduksi 39 kg biskuit siap kemas, berapa kilogram tepung terigu yang mula-mula dimasukkan ke Mesin I?",
          "options": [
            {
              "key": "A",
              "text": "12 kg"
            },
            {
              "key": "B",
              "text": "10 kg"
            },
            {
              "key": "C",
              "text": "14 kg"
            },
            {
              "key": "D",
              "text": "16 kg"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan invers dari fungsi komposisi atau cari nilai $m$ terlebih dahulu dari Mesin II, kemudian cari $x$ dari Mesin I.",
          "bestSolution": "**Diketahui:**\n- Mesin I: $m = f(x) = 1{,}5x + 2$\n- Mesin II: $g(m) = 2m - 1$\n- Biskuit siap kemas $= 39$ kg\n\n**Ditanya:** Massa tepung terigu awal $x$.\n\n**Langkah Penyelesaian:**\n1. Susun fungsi komposisi kedua mesin:\n$$(g \\circ f)(x) = g(1{,}5x + 2) = 2(1{,}5x + 2) - 1 = 3x + 3$$\n2. Samakan dengan hasil produksi 39 kg, lalu selesaikan untuk $x$:\n$$3x + 3 = 39 \\implies 3x = 36 \\implies x = 12$$\n\n**Jawaban:** $12$ kg (Opsi A)."
        },
        {
          "id": "sma11-b1-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diketahui $f(x) = 2x + 5$ dan $g(x) = 3x - 1$. Rumus fungsi $(f \\circ g)(x)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "6x + 14"
            },
            {
              "key": "B",
              "text": "6x + 3"
            },
            {
              "key": "C",
              "text": "6x - 2"
            },
            {
              "key": "D",
              "text": "5x + 4"
            }
          ],
          "correctAnswer": "B",
          "hint": "Masukkan rumus fungsi $g(x)$ ke dalam variabel $x$ pada fungsi $f(x)$.",
          "bestSolution": "**Diketahui:**\n- $f(x) = 2x + 5$\n- $g(x) = 3x - 1$\n\n**Ditanya:** Rumus $(f \\circ g)(x)$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan $g(x)$ ke setiap variabel $x$ pada $f(x)$:\n$$(f \\circ g)(x) = f(g(x)) = 2(3x - 1) + 5$$\n2. Kalikan lalu sederhanakan:\n$$(f \\circ g)(x) = 6x - 2 + 5 = 6x + 3$$\n\n**Jawaban:** $(f \\circ g)(x) = 6x + 3$ (Opsi B)."
        },
        {
          "id": "sma11-b1-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diketahui $f(x) = x^2 - 4$ dan $g(x) = x + 3$. Nilai dari $(g \\circ f)(2)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "3"
            },
            {
              "key": "B",
              "text": "0"
            },
            {
              "key": "C",
              "text": "7"
            },
            {
              "key": "D",
              "text": "-1"
            }
          ],
          "correctAnswer": "A",
          "hint": "Hitung nilai $f(2)$ terlebih dahulu, kemudian jadikan hasilnya sebagai input untuk fungsi $g$.",
          "bestSolution": "**Diketahui:**\n- $f(x) = x^2 - 4$\n- $g(x) = x + 3$\n\n**Ditanya:** Nilai $(g \\circ f)(2)$.\n\n**Langkah Penyelesaian:**\n1. Hitung fungsi bagian dalam, yaitu $f(2)$:\n$$f(2) = 2^2 - 4 = 4 - 4 = 0$$\n2. Substitusikan hasilnya ke fungsi luar $g$:\n$$(g \\circ f)(2) = g(f(2)) = g(0) = 0 + 3 = 3$$\n\n**Jawaban:** $3$ (Opsi A)."
        },
        {
          "id": "sma11-b1-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Invers dari fungsi $f(x) = 3x - 7$ adalah $f^{-1}(x) = \\dots$",
          "options": [
            {
              "key": "A",
              "text": "\\frac{x - 7}{3}"
            },
            {
              "key": "B",
              "text": "3x + 7"
            },
            {
              "key": "C",
              "text": "\\frac{x + 7}{3}"
            },
            {
              "key": "D",
              "text": "\\frac{7 - x}{3}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Nyatakan persamaan dalam bentuk $y = 3x - 7$ dan ubah posisinya untuk mendapatkan $x$ sebagai fungsi dari $y$.",
          "bestSolution": "**Diketahui:** $f(x) = 3x - 7$\n\n**Ditanya:** Rumus $f^{-1}(x)$.\n\n**Langkah Penyelesaian:**\n1. Misalkan $y = 3x - 7$.\n2. Tambahkan 7 ke kedua ruas:\n$$3x = y + 7$$\n3. Bagi kedua ruas dengan 3 untuk memperoleh $x$:\n$$x = \\frac{y + 7}{3}$$\n4. Tukar variabel $y$ menjadi $x$:\n$$f^{-1}(x) = \\frac{x + 7}{3}$$\n\n**Jawaban:** $f^{-1}(x) = \\frac{x + 7}{3}$ (Opsi C)."
        },
        {
          "id": "sma11-b1-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Invers dari fungsi rasional $f(x) = \\frac{2x + 1}{x - 3}$, untuk $x \\neq 3$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{3x - 1}{x + 2}, x \\neq -2"
            },
            {
              "key": "B",
              "text": "\\frac{2x - 1}{x + 3}, x \\neq -3"
            },
            {
              "key": "C",
              "text": "\\frac{-3x + 1}{x - 2}, x \\neq 2"
            },
            {
              "key": "D",
              "text": "\\frac{3x + 1}{x - 2}, x \\neq 2"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus cepat invers fungsi pecahan $f(x) = \\frac{ax+b}{cx+d} \\implies f^{-1}(x) = \\frac{-dx+b}{cx-a}$.",
          "bestSolution": "**Diketahui:** $f(x) = \\frac{2x + 1}{x - 3}$ dengan $x \\neq 3$\n\n**Konsep:** Untuk $f(x) = \\frac{ax + b}{cx + d}$, inversnya adalah $f^{-1}(x) = \\frac{-dx + b}{cx - a}$.\n\n**Langkah Penyelesaian:**\n1. Identifikasi koefisien:\n$$a = 2,\\quad b = 1,\\quad c = 1,\\quad d = -3$$\n2. Substitusikan ke rumus invers:\n$$f^{-1}(x) = \\frac{-(-3)x + 1}{1x - 2} = \\frac{3x + 1}{x - 2}$$\n3. Penyebut tidak boleh nol, sehingga $x \\neq 2$.\n\n**Jawaban:** $f^{-1}(x) = \\frac{3x + 1}{x - 2},\\ x \\neq 2$ (Opsi D)."
        },
        {
          "id": "sma11-b1-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diketahui $(f \\circ g)(x) = 4x + 6$ dan $f(x) = 2x - 4$. Rumus fungsi $g(x)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "2x + 1"
            },
            {
              "key": "B",
              "text": "2x - 5"
            },
            {
              "key": "C",
              "text": "4x + 10"
            },
            {
              "key": "D",
              "text": "2x + 5"
            }
          ],
          "correctAnswer": "D",
          "hint": "Jabarkan bentuk komposisi $f(g(x)) = 2g(x) - 4$ dan samakan dengan persamaan yang diketahui.",
          "bestSolution": "**Diketahui:**\n- $(f \\circ g)(x) = 4x + 6$\n- $f(x) = 2x - 4$\n\n**Ditanya:** Rumus $g(x)$.\n\n**Langkah Penyelesaian:**\n1. Nyatakan komposisi dalam bentuk $g(x)$:\n$$(f \\circ g)(x) = f(g(x)) = 2g(x) - 4$$\n2. Samakan dengan bentuk yang diketahui:\n$$2g(x) - 4 = 4x + 6$$\n3. Tambahkan 4 ke kedua ruas, lalu bagi dengan 2:\n$$2g(x) = 4x + 10 \\implies g(x) = 2x + 5$$\n\n**Jawaban:** $g(x) = 2x + 5$ (Opsi D)."
        },
        {
          "id": "sma11-b1-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diketahui $(f \\circ g)(x) = 2x^2 - 6x + 1$ dan $g(x) = x - 2$. Nilai dari $f(1)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "-3"
            },
            {
              "key": "B",
              "text": "1"
            },
            {
              "key": "C",
              "text": "5"
            },
            {
              "key": "D",
              "text": "0"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan nilai $x$ yang membuat $g(x) = 1$, lalu substitusikan nilai $x$ tersebut ke dalam persamaan $(f \\circ g)(x)$.",
          "bestSolution": "**Diketahui:**\n- $(f \\circ g)(x) = 2x^2 - 6x + 1$\n- $g(x) = x - 2$\n\n**Ditanya:** Nilai $f(1)$.\n\n**Langkah Penyelesaian:**\n1. Karena $(f \\circ g)(x) = f(g(x))$, cari nilai $x$ yang membuat $g(x) = 1$:\n$$x - 2 = 1 \\implies x = 3$$\n2. Substitusikan $x = 3$ ke $(f \\circ g)(x)$ untuk memperoleh $f(1)$:\n$$f(1) = (f \\circ g)(3) = 2(3)^2 - 6(3) + 1 = 18 - 18 + 1 = 1$$\n\n**Jawaban:** $1$ (Opsi B)."
        },
        {
          "id": "sma11-b1-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah pabrik kertas memproses kayu melalui dua tahap. Tahap I menghasilkan bubur kertas $m = f(x) = 0{,}8x - 10$ (dalam ton). Tahap II menghasilkan kertas siap jual $g(m) = 0{,}6m - 5$. Jika tersedia 100 ton kayu, berapa ton kertas siap jual yang dihasilkan?",
          "options": [
            {
              "key": "A",
              "text": "35 ton"
            },
            {
              "key": "B",
              "text": "42 ton"
            },
            {
              "key": "C",
              "text": "39 ton"
            },
            {
              "key": "D",
              "text": "37 ton"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung nilai luaran tahap I $m$ dengan memasukkan $x = 100$, lalu masukkan hasilnya ke fungsi tahap II.",
          "bestSolution": "**Diketahui:**\n- Tahap I: $m = f(x) = 0{,}8x - 10$\n- Tahap II: $g(m) = 0{,}6m - 5$\n- Kayu tersedia: $x = 100$ ton\n\n**Ditanya:** Kertas siap jual $(g \\circ f)(100)$.\n\n**Langkah Penyelesaian:**\n1. Hitung luaran tahap I:\n$$m = f(100) = 0{,}8(100) - 10 = 80 - 10 = 70\\text{ ton}$$\n2. Masukkan $m = 70$ ke fungsi tahap II:\n$$g(70) = 0{,}6(70) - 5 = 42 - 5 = 37\\text{ ton}$$\n\n**Jawaban:** $37$ ton (Opsi D)."
        },
        {
          "id": "sma11-b1-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika $f(x) = \\frac{x}{x + 1}$ untuk $x \\neq -1$, maka nilai dari $f^{-1}\\left(\\frac{1}{2}\\right)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "2"
            },
            {
              "key": "B",
              "text": "\\frac{1}{3}"
            },
            {
              "key": "C",
              "text": "1"
            },
            {
              "key": "D",
              "text": "-1"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan sifat invers bahwa $f^{-1}(y) = x$ ekuivalen dengan $f(x) = y$.",
          "bestSolution": "**Diketahui:** $f(x) = \\frac{x}{x + 1}$ dengan $x \\neq -1$\n\n**Ditanya:** Nilai $f^{-1}\\left(\\frac{1}{2}\\right)$.\n\n**Konsep:** $f^{-1}(y) = x$ ekuivalen dengan $f(x) = y$.\n\n**Langkah Penyelesaian:**\n1. Misalkan $f(x) = \\frac{1}{2}$:\n$$\\frac{x}{x + 1} = \\frac{1}{2}$$\n2. Kalikan silang, lalu selesaikan untuk $x$:\n$$2x = x + 1 \\implies x = 1$$\n\n**Jawaban:** $f^{-1}\\left(\\frac{1}{2}\\right) = 1$ (Opsi C)."
        },
        {
          "id": "sma11-b1-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diketahui $f(x) = 3x - 2$ dan $g(x) = x + 4$. Rumus fungsi $(f \\circ g)^{-1}(x)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{x + 10}{3}"
            },
            {
              "key": "B",
              "text": "\\frac{x + 2}{3}"
            },
            {
              "key": "C",
              "text": "\\frac{x - 2}{3}"
            },
            {
              "key": "D",
              "text": "\\frac{x - 10}{3}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Cari terlebih dahulu rumus fungsi komposisi $(f \\circ g)(x)$, kemudian tentukan invers dari fungsi tersebut.",
          "bestSolution": "**Diketahui:**\n- $f(x) = 3x - 2$\n- $g(x) = x + 4$\n\n**Ditanya:** Rumus $(f \\circ g)^{-1}(x)$.\n\n**Langkah Penyelesaian:**\n1. Tentukan komposisi $(f \\circ g)(x)$ terlebih dahulu:\n$$(f \\circ g)(x) = f(x + 4) = 3(x + 4) - 2 = 3x + 10$$\n2. Cari invers dari $y = 3x + 10$:\n$$y - 10 = 3x \\implies x = \\frac{y - 10}{3}$$\n3. Ganti $y$ dengan $x$:\n$$(f \\circ g)^{-1}(x) = \\frac{x - 10}{3}$$\n\n**Jawaban:** $(f \\circ g)^{-1}(x) = \\frac{x - 10}{3}$ (Opsi D)."
        },
        {
          "id": "sma11-b1-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika $f(x) = 2x + 1$ dan $(f \\circ g)(x) = 2x^2 + 4x + 1$, maka rumus $g(x)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "x² + 4x"
            },
            {
              "key": "B",
              "text": "2x² + 4x"
            },
            {
              "key": "C",
              "text": "x² + 2x"
            },
            {
              "key": "D",
              "text": "x² - 2x"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tuliskan bentuk komposisi $f(g(x)) = 2g(x) + 1$ dan selesaikan persamaan aljabarnya untuk mendapatkan $g(x)$.",
          "bestSolution": "**Diketahui:**\n- $f(x) = 2x + 1$\n- $(f \\circ g)(x) = 2x^2 + 4x + 1$\n\n**Ditanya:** Rumus $g(x)$.\n\n**Langkah Penyelesaian:**\n1. Nyatakan komposisi dalam bentuk $g(x)$:\n$$(f \\circ g)(x) = f(g(x)) = 2g(x) + 1$$\n2. Samakan dengan bentuk yang diketahui:\n$$2g(x) + 1 = 2x^2 + 4x + 1$$\n3. Kurangi kedua ruas dengan 1, lalu bagi dengan 2:\n$$2g(x) = 2x^2 + 4x \\implies g(x) = x^2 + 2x$$\n\n**Jawaban:** $g(x) = x^2 + 2x$ (Opsi C)."
        },
        {
          "id": "sma11-b1-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Diketahui fungsi $f(x) = \\frac{ax + 1}{2x - 3}$. Jika $f^{-1}(1) = 2$, maka nilai dari konstanta $a$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "0"
            },
            {
              "key": "B",
              "text": "1"
            },
            {
              "key": "C",
              "text": "2"
            },
            {
              "key": "D",
              "text": "-1"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan sifat invers $f^{-1}(b) = a \\iff f(a) = b$ untuk mengubah bentuk persamaan.",
          "bestSolution": "**Diketahui:** $f(x) = \\frac{ax + 1}{2x - 3}$ dan $f^{-1}(1) = 2$\n\n**Konsep:** $f^{-1}(b) = a$ ekuivalen dengan $f(a) = b$.\n\n**Langkah Penyelesaian:**\n1. Dari $f^{-1}(1) = 2$, berlaku $f(2) = 1$.\n2. Substitusikan $x = 2$ ke dalam $f(x)$:\n$$\\frac{a(2) + 1}{2(2) - 3} = 1 \\implies \\frac{2a + 1}{1} = 1$$\n3. Selesaikan untuk $a$:\n$$2a + 1 = 1 \\implies 2a = 0 \\implies a = 0$$\n\n**Jawaban:** $a = 0$ (Opsi A)."
        },
        {
          "id": "sma11-b1-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jika $f(x) = \\frac{x}{x - 1}$ untuk $x \\neq 1$, maka nilai dari $(f \\circ f \\circ f)(x)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "x"
            },
            {
              "key": "B",
              "text": "\\frac{x}{x - 1}"
            },
            {
              "key": "C",
              "text": "\\frac{1}{x}"
            },
            {
              "key": "D",
              "text": "x - 1"
            }
          ],
          "correctAnswer": "B",
          "hint": "Cari rumus $(f \\circ f)(x)$ terlebih dahulu untuk melihat pola iterasi fungsinya.",
          "bestSolution": "**Diketahui:** $f(x) = \\frac{x}{x - 1}$ dengan $x \\neq 1$\n\n**Ditanya:** Nilai $(f \\circ f \\circ f)(x)$.\n\n**Langkah Penyelesaian:**\n1. Hitung komposisi dua fungsi terlebih dahulu:\n$$(f \\circ f)(x) = f\\left(\\frac{x}{x - 1}\\right) = \\frac{\\frac{x}{x - 1}}{\\frac{x}{x - 1} - 1} = \\frac{\\frac{x}{x - 1}}{\\frac{1}{x - 1}} = x$$\n2. Karena $(f \\circ f)(x) = x$, maka:\n$$(f \\circ f \\circ f)(x) = (f \\circ f)(f(x)) = f(x) = \\frac{x}{x - 1}$$\n\n**Jawaban:** $\\frac{x}{x - 1}$ (Opsi B)."
        },
        {
          "id": "sma11-b1-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Suatu fungsi memenuhi $f(2x + 1) = \\frac{4x + 3}{2x - 1}$. Rumus $f(x)$ untuk $x \\neq 2$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{2x - 1}{x - 2}"
            },
            {
              "key": "B",
              "text": "\\frac{x + 2}{x - 1}"
            },
            {
              "key": "C",
              "text": "\\frac{2x + 1}{x - 2}"
            },
            {
              "key": "D",
              "text": "\\frac{4x - 1}{2x - 3}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan pemisalan $u = 2x + 1$ untuk menyatakan $x$ dalam bentuk $u$, lalu substitusikan ke fungsi yang diberikan.",
          "bestSolution": "**Diketahui:** $f(2x + 1) = \\frac{4x + 3}{2x - 1}$\n\n**Ditanya:** Rumus $f(x)$.\n\n**Langkah Penyelesaian:**\n1. Misalkan $u = 2x + 1$, maka $2x = u - 1$.\n2. Nyatakan pembilang dan penyebut dalam $u$:\n- Pembilang: $4x + 3 = 2(2x) + 3 = 2(u - 1) + 3 = 2u + 1$\n- Penyebut: $2x - 1 = (u - 1) - 1 = u - 2$\n3. Substitusikan kembali:\n$$f(u) = \\frac{2u + 1}{u - 2} \\implies f(x) = \\frac{2x + 1}{x - 2}$$\n\n**Jawaban:** $f(x) = \\frac{2x + 1}{x - 2}$ (Opsi C)."
        },
        {
          "id": "sma11-b1-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Fungsi $f: \\mathbb{R} \\to \\mathbb{R}$ didefinisikan oleh $f(x) = x^2 - 4x + 7$ dengan domain $x \\ge 2$. Rumus invers $f^{-1}(x)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "2 + \\sqrt{x - 3}"
            },
            {
              "key": "B",
              "text": "2 - \\sqrt{x - 3}"
            },
            {
              "key": "C",
              "text": "-2 + \\sqrt{x + 3}"
            },
            {
              "key": "D",
              "text": "4 + \\sqrt{x - 7}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Sempurnakan bentuk kuadrat pada fungsi $f(x) = (x - 2)^2 + 3$, lalu selesaikan untuk $x$ dengan memperhatikan syarat domain $x \\ge 2$.",
          "bestSolution": "**Diketahui:** $f(x) = x^2 - 4x + 7$ dengan domain $x \\ge 2$\n\n**Ditanya:** Rumus $f^{-1}(x)$.\n\n**Langkah Penyelesaian:**\n1. Misalkan $y = x^2 - 4x + 7$, lalu lengkapkan kuadrat:\n$$y = (x - 2)^2 - 4 + 7 = (x - 2)^2 + 3$$\n2. Selesaikan untuk $x$:\n$$(x - 2)^2 = y - 3 \\implies x - 2 = \\pm\\sqrt{y - 3}$$\n3. Karena domain $x \\ge 2$, ambil tanda positif:\n$$x = 2 + \\sqrt{y - 3}$$\n4. Ganti $y$ dengan $x$:\n$$f^{-1}(x) = 2 + \\sqrt{x - 3}$$\n\n**Jawaban:** $f^{-1}(x) = 2 + \\sqrt{x - 3}$ (Opsi A)."
        },
        {
          "id": "sma11-b1-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Diberikan $f(x) = 2x - 3$ dan $g(x) = 3x + k$. Jika $(f \\circ g)(x) = (g \\circ f)(x)$ berlaku untuk setiap $x \\in \\mathbb{R}$, maka nilai dari konstanta $k$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "-6"
            },
            {
              "key": "B",
              "text": "6"
            },
            {
              "key": "C",
              "text": "-3"
            },
            {
              "key": "D",
              "text": "3"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan rumus aljabar untuk kedua fungsi komposisi $(f \\circ g)(x)$ dan $(g \\circ f)(x)$, lalu samakan koefisiennya untuk mencari nilai $k$.",
          "bestSolution": "**Diketahui:**\n- $f(x) = 2x - 3$\n- $g(x) = 3x + k$\n- $(f \\circ g)(x) = (g \\circ f)(x)$ untuk setiap $x$\n\n**Ditanya:** Nilai konstanta $k$.\n\n**Langkah Penyelesaian:**\n1. Hitung ruas kiri:\n$$(f \\circ g)(x) = f(3x + k) = 2(3x + k) - 3 = 6x + 2k - 3$$\n2. Hitung ruas kanan:\n$$(g \\circ f)(x) = g(2x - 3) = 3(2x - 3) + k = 6x - 9 + k$$\n3. Samakan kedua ruas; karena koefisien $x$ sudah sama, samakan konstantanya:\n$$2k - 3 = k - 9 \\implies k = -6$$\n\n**Jawaban:** $k = -6$ (Opsi A)."
        }
      ]
    },
    {
      "id": "sma11-bab2-lingkaran",
      "title": "Bab 2: Lingkaran",
      "track": "WAJIB",
      "trackLabel": "Matematika Utama (Wajib)",
      "summary": {
        "overview": "Bentuk lingkaran adalah wujud geometris paling simetris dan efisien di alam semesta. Mulai dari perancangan roda pedati kuno, roda gigi presisi pada transmisi mesin industri modern, optika lensa kacamata dan teleskop, hingga jangkauan sapuan radar pemantau cuaca dan mercusuar di pelabuhan laut, sifat-sifat lingkaran memegang peranan krusial dalam rekayasa teknologi manusia.\n\nDalam kurikulum matematika tingkat menengah atas, kajian lingkaran diperluas melampaui perhitungan keliling dan luas dasar. Matematikawan mengembangkan analisis hubungan sudut dan garis yang terbentuk oleh tali busur dan garis singgung. Mengapa sudut yang dibentuk oleh dua tali busur yang bertumpu pada diameter selalu tepat siku-siku ($90^\\circ$)? Mengapa sudut pusat lingkaran selalu berukuran dua kali lipat sudut keliling yang menghadap busur yang sama? Pertanyaan-pertanyaan geometris fundamental ini membimbing siswa membangun penalaran deduktif yang kokoh.\n\nBab ini mengulas tuntas empat topik inti: (1) Hubungan sudut pusat dan sudut keliling yang menghadap busur lingkaran yang sama; (2) Karakteristik dan teorema segiempat tali busur yang sudut-sudut berhadapannya selalu berjumlah $180^\\circ$; (3) Sifat ketegaklurusan garis singgung terhadap jari-jari pada titik singgung; serta (4) Konstruksi dan formula analitis panjang garis singgung persekutuan luar dan garis singgung persekutuan dalam antara dua lingkaran yang saling terpisah.",
        "coreConcepts": [
          "Sudut Pusat dan Sudut Keliling: Sudut pusat adalah sudut yang titik sudutnya terletak pada titik pusat lingkaran, sedangkan sudut keliling titik sudutnya berada pada busur keliling lingkaran. Teorema utama: jika keduanya menghadap busur yang sama, maka $\\angle \\text{pusat} = 2 \\times \\angle \\text{keliling}$. Sebagai akibat wajar, semua sudut keliling yang menghadap busur yang sama besarnya sama, dan sudut keliling yang menghadap diameter selalu siku-siku ($90^\\circ$).",
          "Teorema Segiempat Tali Busur (Cyclic Quadrilateral): Segiempat yang keempat titik sudutnya terletak tepat pada keliling lingkaran. Sifat istimewa: jumlah pasangan sudut yang saling berhadapan selalu sama dengan dua sudut siku-siku atau $180^\\circ$, yaitu $\\angle A + \\angle C = 180^\\circ$ dan $\\angle B + \\angle D = 180^\\circ$.",
          "Garis Singgung Lingkaran: Garis lurus yang memotong lingkaran tepat pada satu titik (titik singgung). Teorema garis singgung menyatakan bahwa garis singgung selalu TEGAK LURUS ($90^\\circ$) terhadap jari-jari lingkaran yang ditarik melalui titik singgung tersebut.",
          "Garis Singgung Persekutuan Dua Lingkaran:\n- Garis Singgung Persekutuan Luar (GSPL): Kedua lingkaran berada di sisi yang sama terhadap garis singgung. Panjangnya: $d_L = \\sqrt{p^2 - (R - r)^2}$, dengan $p$ adalah jarak antara kedua pusat lingkaran, $R$ jari-jari lingkaran besar, dan $r$ jari-jari lingkaran kecil.\n- Garis Singgung Persekutuan Dalam (GSPD): Garis singgung memotong garis hubung kedua pusat lingkaran. Panjangnya: $d_D = \\sqrt{p^2 - (R + r)^2}$."
        ],
        "workedExamples": [
          {
            "title": "Perhitungan Sudut pada Segiempat Tali Busur",
            "problem": "Pada lingkaran berpusat di $O$, titik $A$, $B$, $C$, dan $D$ terletak pada keliling lingkaran membentuk segiempat tali busur $ABCD$. Jika besar $\\angle BAD = (2x + 10)^\\circ$ dan besar sudut yang berhadapan $\\angle BCD = (3x + 20)^\\circ$, tentukan nilai $x$ dan besar sebenarnya dari $\\angle BAD$.",
            "solution": "Langkah 1: Menggunakan sifat segiempat tali busur.\nJumlah dua sudut yang saling berhadapan pada segiempat tali busur adalah $180^\\circ$:\n$$\\angle BAD + \\angle BCD = 180^\\circ$$\n\nLangkah 2: Membentuk persamaan aljabar:\n$$(2x + 10) + (3x + 20) = 180$$\n$$5x + 30 = 180$$\n$$5x = 180 - 30 = 150$$\n$$x = \\frac{150}{5} = 30$$\n\nLangkah 3: Menghitung besar $\\angle BAD$:\n$$\\angle BAD = 2(30) + 10 = 60 + 10 = 70^\\circ$$\nJadi, nilai $x$ adalah **30** dan besar $\\angle BAD = 70^\\circ$."
          },
          {
            "title": "Menghitung Panjang Garis Singgung Persekutuan Luar",
            "problem": "Dua buah roda katrol masing-masing memiliki jari-jari $R = 14\\text{ cm}$ dan $r = 6\\text{ cm}$. Jarak antara kedua sumbu poros pusat roda adalah $17\\text{ cm}$. Berapakah panjang garis singgung persekutuan luar yang menghubungkan kedua roda tersebut?",
            "solution": "Langkah 1: Identifikasi besaran yang diketahui:\n- Jari-jari lingkaran besar: $R = 14\\text{ cm}$\n- Jari-jari lingkaran kecil: $r = 6\\text{ cm}$\n- Selisih jari-jari: $R - r = 14 - 6 = 8\\text{ cm}$\n- Jarak antar pusat: $p = 17\\text{ cm}$\n\nLangkah 2: Terapkan rumus garis singgung persekutuan luar (GSPL):\n$$d_L = \\sqrt{p^2 - (R - r)^2}$$\n\nLangkah 3: Lakukan perhitungan numerik:\n$$d_L = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15\\text{ cm}$$\nJadi, panjang garis singgung persekutuan luar kedua roda katrol tersebut adalah **15 cm**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Teorema Sudut Pusat & Keliling",
            "formula": "\\angle \\text{Pusat} = 2 \\times \\angle \\text{Keliling} \\quad (\\text{menghadap busur yang sama})"
          },
          {
            "label": "Segiempat Tali Busur",
            "formula": "\\angle A + \\angle C = 180^\\circ \\quad \\text{dan} \\quad \\angle B + \\angle D = 180^\\circ"
          },
          {
            "label": "Garis Singgung Persekutuan Luar",
            "formula": "d_L = \\sqrt{p^2 - (R - r)^2} \\quad (p > R - r)"
          },
          {
            "label": "Garis Singgung Persekutuan Dalam",
            "formula": "d_D = \\sqrt{p^2 - (R + r)^2} \\quad (p > R + r)"
          }
        ],
        "misconceptions": [
          "Menerapkan hubungan $\\angle \\text{pusat} = 2 \\times \\angle \\text{keliling}$ secara keliru pada sudut yang menghadap busur berbeda. Teorema ini HANYA berlaku mutlak jika kedua kaki sudut bertumpu pada busur yang sama persis.",
          "Tertukar rumus operasi jari-jari pada garis singgung persekutuan: pada garis singgung LUAR jari-jari dikurangkan $(R - r)$, sedangkan pada garis singgung DALAM jari-jari dijumlahkan $(R + r)$."
        ],
        "tutorTip": "Jembatan memori mudah: 'Luar Selisih (Lurus sejajar), Dalam Jumlah (Menyilang tajam)'. Karena garis singgung dalam memotong bidang di antara kedua lingkaran, bentangannya memerlukan pengurangan kuadrat yang lebih besar $(R+r)^2$, sehingga panjang garis singgung dalam selalu lebih pendek daripada garis singgung luar untuk dua lingkaran yang sama."
      },
      "questions": [
        {
          "id": "sma11-b2-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Sebuah sudut pusat $\\angle AOB$ pada lingkaran berukuran $84^\\circ$. Jika sudut keliling $\\angle ACB$ menghadap busur $AB$ yang sama, maka besar sudut keliling tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "$168^\\circ$"
            },
            {
              "key": "B",
              "text": "$84^\\circ$"
            },
            {
              "key": "C",
              "text": "$96^\\circ$"
            },
            {
              "key": "D",
              "text": "$42^\\circ$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Sudut keliling sama dengan setengah dari sudut pusat jika keduanya menghadap busur yang sama.",
          "bestSolution": "**Diketahui:** Sudut pusat $\\angle AOB = 84^\\circ$.\n\n**Ditanya:** Besar sudut keliling $\\angle ACB$ yang menghadap busur $AB$ yang sama.\n\n**Konsep:** Sudut keliling besarnya setengah dari sudut pusat jika keduanya menghadap busur yang sama.\n\n**Langkah Penyelesaian:**\n1. Tuliskan hubungan sudut pusat dan sudut keliling:\n$$\\angle ACB = \\frac{1}{2} \\times \\angle AOB$$\n2. Substitusikan $\\angle AOB = 84^\\circ$:\n$$\\angle ACB = \\frac{1}{2} \\times 84^\\circ = 42^\\circ$$\n\n**Jawaban:** $42^\\circ$ (Opsi D).",
          "visual": {
            "type": "circle-angle",
            "props": {
              "title": "Sudut Pusat & Keliling Lingkaran",
              "caption": "*Sudut pusat ∠AOB dan sudut keliling ∠ACB menghadap busur AB yang sama",
              "centralAngle": "84°",
              "inscribedAngle": "?°"
            }
          }
        },
        {
          "id": "sma11-b2-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Pada lingkaran dengan titik pusat $O$, ruas garis $AB$ merupakan diameter lingkaran. Titik $C$ terletak pada busur keliling lingkaran. Besar sudut $\\angle ACB$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$90^\\circ$"
            },
            {
              "key": "B",
              "text": "$60^\\circ$"
            },
            {
              "key": "C",
              "text": "$180^\\circ$"
            },
            {
              "key": "D",
              "text": "$45^\\circ$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Diameter lingkaran membentuk sudut lurus pusat sebesar $180^\\circ$. Berapa setengah dari $180^\\circ$?",
          "bestSolution": "**Diketahui:** $AB$ adalah diameter lingkaran dan titik $C$ terletak pada lingkaran.\n\n**Ditanya:** Besar $\\angle ACB$.\n\n**Konsep:** Sudut keliling yang menghadap diameter besarnya setengah dari sudut lurus $180^\\circ$.\n\n**Langkah Penyelesaian:**\n1. Diameter $AB$ membagi lingkaran menjadi dua busur setengah lingkaran, sehingga sudut pusat yang menghadapnya adalah $180^\\circ$.\n2. Hitung sudut keliling $\\angle ACB$:\n$$\\angle ACB = \\frac{1}{2} \\times 180^\\circ = 90^\\circ$$\n\n**Jawaban:** $90^\\circ$ (Opsi A)."
        },
        {
          "id": "sma11-b2-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pada segiempat tali busur $KLMN$, diketahui besar $\\angle K = 78^\\circ$ dan besar $\\angle L = 105^\\circ$. Besar sudut $\\angle M$ dan $\\angle N$ berturut-turut adalah...",
          "options": [
            {
              "key": "A",
              "text": "$75^\\circ$ dan $102^\\circ$"
            },
            {
              "key": "B",
              "text": "$102^\\circ$ dan $75^\\circ$"
            },
            {
              "key": "C",
              "text": "$112^\\circ$ dan $65^\\circ$"
            },
            {
              "key": "D",
              "text": "$92^\\circ$ dan $85^\\circ$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Pada segiempat tali busur, $\\angle K$ berhadapan dengan $\\angle M$ (jumlah $180^\\circ$) dan $\\angle L$ berhadapan dengan $\\angle N$ (jumlah $180^\\circ$).",
          "bestSolution": "**Diketahui:** Segiempat tali busur $KLMN$ dengan $\\angle K = 78^\\circ$ dan $\\angle L = 105^\\circ$.\n\n**Konsep:** Jumlah dua sudut yang saling berhadapan pada segiempat tali busur adalah $180^\\circ$.\n\n**Langkah Penyelesaian:**\n1. $\\angle K$ berhadapan dengan $\\angle M$:\n$$\\angle M = 180^\\circ - \\angle K = 180^\\circ - 78^\\circ = 102^\\circ$$\n2. $\\angle L$ berhadapan dengan $\\angle N$:\n$$\\angle N = 180^\\circ - \\angle L = 180^\\circ - 105^\\circ = 75^\\circ$$\n\n**Jawaban:** $\\angle M = 102^\\circ$ dan $\\angle N = 75^\\circ$ (Opsi B)."
        },
        {
          "id": "sma11-b2-4",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dua lingkaran memiliki jari-jari masing-masing $9\\text{ cm}$ dan $4\\text{ cm}$. Jika jarak antara pusat kedua lingkaran tersebut adalah $13\\text{ cm}$, maka panjang garis singgung persekutuan luar kedua lingkaran adalah...",
          "options": [
            {
              "key": "A",
              "text": "$12\\text{ cm}$"
            },
            {
              "key": "B",
              "text": "$10\\text{ cm}$"
            },
            {
              "key": "C",
              "text": "$15\\text{ cm}$"
            },
            {
              "key": "D",
              "text": "$14\\text{ cm}$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus panjang garis singgung persekutuan luar dua lingkaran: $d_L = \\sqrt{p^2 - (R - r)^2}$.",
          "bestSolution": "**Diketahui:** $R = 9$ cm, $r = 4$ cm, dan jarak pusat $p = 13$ cm.\n\n**Ditanya:** Panjang garis singgung persekutuan luar $d_L$.\n\n**Rumus:** $d_L = \\sqrt{p^2 - (R - r)^2}$\n\n**Langkah Penyelesaian:**\n1. Hitung selisih jari-jari:\n$$R - r = 9 - 4 = 5\\text{ cm}$$\n2. Substitusikan ke rumus:\n$$d_L = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\text{ cm}$$\n\n**Jawaban:** $12$ cm (Opsi A)."
        },
        {
          "id": "sma11-b2-5",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua buah pipa air silindris berpusat di $P$ dan $Q$ memiliki jari-jari masing-masing $7\\text{ cm}$ dan $3\\text{ cm}$. Jarak antara kedua pusat pipa $PQ = 26\\text{ cm}$. Panjang garis singgung persekutuan dalam yang menyilang di antara kedua pipa adalah...",
          "options": [
            {
              "key": "A",
              "text": "$20\\text{ cm}$"
            },
            {
              "key": "B",
              "text": "$25\\text{ cm}$"
            },
            {
              "key": "C",
              "text": "$24\\text{ cm}$"
            },
            {
              "key": "D",
              "text": "$18\\text{ cm}$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus panjang garis singgung persekutuan dalam dua lingkaran: $d_D = \\sqrt{p^2 - (R + r)^2}$.",
          "bestSolution": "**Diketahui:** $R = 7$ cm, $r = 3$ cm, dan jarak pusat $p = 26$ cm.\n\n**Ditanya:** Panjang garis singgung persekutuan dalam $d_D$.\n\n**Rumus:** $d_D = \\sqrt{p^2 - (R + r)^2}$\n\n**Langkah Penyelesaian:**\n1. Hitung jumlah jari-jari:\n$$R + r = 7 + 3 = 10\\text{ cm}$$\n2. Substitusikan ke rumus:\n$$d_D = \\sqrt{26^2 - 10^2} = \\sqrt{676 - 100} = \\sqrt{576} = 24\\text{ cm}$$\n\n**Jawaban:** $24$ cm (Opsi C)."
        },
        {
          "id": "sma11-b2-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Besar sudut keliling yang menghadap busur yang sama dengan sudut pusat $80^\\circ$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "160°"
            },
            {
              "key": "B",
              "text": "40°"
            },
            {
              "key": "C",
              "text": "80°"
            },
            {
              "key": "D",
              "text": "20°"
            }
          ],
          "correctAnswer": "B",
          "hint": "Sudut keliling besarnya setengah dari sudut pusat yang menghadap busur yang sama.",
          "bestSolution": "**Diketahui:** Sudut pusat $= 80^\\circ$.\n\n**Ditanya:** Besar sudut keliling yang menghadap busur yang sama.\n\n**Konsep:** Sudut keliling $= \\frac{1}{2} \\times$ sudut pusat (untuk busur yang sama).\n\n**Langkah Penyelesaian:**\n1. Substitusikan sudut pusat ke rumus:\n$$\\angle \\text{keliling} = \\frac{1}{2} \\times 80^\\circ = 40^\\circ$$\n\n**Jawaban:** $40^\\circ$ (Opsi B)."
        },
        {
          "id": "sma11-b2-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Besar sudut keliling yang menghadap diameter lingkaran selalu sama dengan...",
          "options": [
            {
              "key": "A",
              "text": "180°"
            },
            {
              "key": "B",
              "text": "60°"
            },
            {
              "key": "C",
              "text": "45°"
            },
            {
              "key": "D",
              "text": "90°"
            }
          ],
          "correctAnswer": "D",
          "hint": "Sudut keliling yang menghadap diameter lingkaran selalu berupa sudut siku-siku ($90^\\circ$).",
          "bestSolution": "**Konsep:** Diameter membentuk busur setengah lingkaran dengan sudut pusat $180^\\circ$.\n\n**Analisis:**\nSudut keliling yang menghadap diameter besarnya setengah dari sudut pusat tersebut:\n$$\\angle \\text{keliling} = \\frac{1}{2} \\times 180^\\circ = 90^\\circ$$\nJadi, sudut keliling yang menghadap diameter selalu berupa sudut siku-siku.\n\n**Jawaban:** $90^\\circ$ (Opsi D)."
        },
        {
          "id": "sma11-b2-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pada segiempat tali busur $ABCD$, besar $\\angle A = 75^\\circ$. Besar sudut yang berhadapan yaitu $\\angle C$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "75°"
            },
            {
              "key": "B",
              "text": "115°"
            },
            {
              "key": "C",
              "text": "105°"
            },
            {
              "key": "D",
              "text": "125°"
            }
          ],
          "correctAnswer": "C",
          "hint": "Jumlah sudut yang berhadapan pada segiempat tali busur adalah $180^\\circ$.",
          "bestSolution": "**Diketahui:** Segiempat tali busur $ABCD$ dengan $\\angle A = 75^\\circ$.\n\n**Ditanya:** Besar $\\angle C$ yang berhadapan dengan $\\angle A$.\n\n**Konsep:** Sudut-sudut yang berhadapan pada segiempat tali busur berjumlah $180^\\circ$.\n\n**Langkah Penyelesaian:**\n1. Tuliskan persamaan:\n$$\\angle A + \\angle C = 180^\\circ$$\n2. Substitusikan $\\angle A = 75^\\circ$:\n$$\\angle C = 180^\\circ - 75^\\circ = 105^\\circ$$\n\n**Jawaban:** $105^\\circ$ (Opsi C)."
        },
        {
          "id": "sma11-b2-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Persamaan garis singgung pada lingkaran $x^2 + y^2 = 25$ yang ditarik melalui titik $(3, -4)$ pada lingkaran tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "$3x - 4y = 25$"
            },
            {
              "key": "B",
              "text": "$3x + 4y = 25$"
            },
            {
              "key": "C",
              "text": "$4x - 3y = 25$"
            },
            {
              "key": "D",
              "text": "$4x + 3y = 25$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus persamaan garis singgung lingkaran $x^2 + y^2 = r^2$ melalui titik $(x_1, y_1)$, yaitu $x_1x + y_1y = r^2$.",
          "bestSolution": "**Diketahui:** Lingkaran $x^2 + y^2 = 25$ dan titik singgung $(x_1, y_1) = (3, -4)$.\n\n**Konsep:** Garis singgung lingkaran $x^2 + y^2 = r^2$ di titik $(x_1, y_1)$ adalah $x_1x + y_1y = r^2$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan titik $(3, -4)$ dan $r^2 = 25$:\n$$x_1x + y_1y = r^2 \\implies 3x + (-4)y = 25$$\n2. Sederhanakan:\n$$3x - 4y = 25$$\n\n**Jawaban:** $3x - 4y = 25$ (Opsi A)."
        },
        {
          "id": "sma11-b2-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dua lingkaran dengan jari-jari 5 cm dan 3 cm berjarak pusat 10 cm. Panjang garis singgung persekutuan dalam (GSPD) adalah...",
          "options": [
            {
              "key": "A",
              "text": "6 cm"
            },
            {
              "key": "B",
              "text": "8 cm"
            },
            {
              "key": "C",
              "text": "7 cm"
            },
            {
              "key": "D",
              "text": "9 cm"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus garis singgung persekutuan dalam dua lingkaran.",
          "bestSolution": "**Diketahui:** $R = 5$ cm, $r = 3$ cm, dan jarak pusat $p = 10$ cm.\n\n**Ditanya:** Panjang garis singgung persekutuan dalam $d$.\n\n**Rumus:** $d = \\sqrt{p^2 - (R + r)^2}$\n\n**Langkah Penyelesaian:**\n1. Hitung jumlah jari-jari:\n$$R + r = 5 + 3 = 8\\text{ cm}$$\n2. Substitusikan ke rumus:\n$$d = \\sqrt{10^2 - 8^2} = \\sqrt{100 - 64} = \\sqrt{36} = 6\\text{ cm}$$\n\n**Jawaban:** $6$ cm (Opsi A)."
        },
        {
          "id": "sma11-b2-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah juring lingkaran dengan jari-jari 14 cm memiliki sudut pusat $90^\\circ$. Luas juring tersebut dengan $\\pi = \\frac{22}{7}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "308 cm²"
            },
            {
              "key": "B",
              "text": "77 cm²"
            },
            {
              "key": "C",
              "text": "154 cm²"
            },
            {
              "key": "D",
              "text": "616 cm²"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus luas juring lingkaran: $\\frac{\\alpha}{360^\\circ} \\times \\pi r^2$.",
          "bestSolution": "**Diketahui:** Jari-jari $r = 14$ cm, sudut pusat $\\alpha = 90^\\circ$, dan $\\pi = \\frac{22}{7}$.\n\n**Ditanya:** Luas juring.\n\n**Rumus:** $L_{\\text{juring}} = \\frac{\\alpha}{360^\\circ} \\times \\pi r^2$\n\n**Langkah Penyelesaian:**\n1. Hitung luas lingkaran penuh:\n$$L = \\pi r^2 = \\frac{22}{7} \\times 14^2 = \\frac{22}{7} \\times 196 = 616\\text{ cm}^2$$\n2. Karena sudut pusat $90^\\circ$ adalah $\\frac{1}{4}$ putaran:\n$$L_{\\text{juring}} = \\frac{90^\\circ}{360^\\circ} \\times 616 = \\frac{1}{4} \\times 616 = 154\\text{ cm}^2$$\n\n**Jawaban:** $154\\text{ cm}^2$ (Opsi C)."
        },
        {
          "id": "sma11-b2-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Panjang busur lingkaran yang memiliki sudut pusat $60^\\circ$ dan jari-jari 21 cm dengan $\\pi = \\frac{22}{7}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "44 cm"
            },
            {
              "key": "B",
              "text": "11 cm"
            },
            {
              "key": "C",
              "text": "33 cm"
            },
            {
              "key": "D",
              "text": "22 cm"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus panjang busur lingkaran: $\\frac{\\alpha}{360^\\circ} \\times 2\\pi r$.",
          "bestSolution": "**Diketahui:** Sudut pusat $\\alpha = 60^\\circ$, $r = 21$ cm, dan $\\pi = \\frac{22}{7}$.\n\n**Ditanya:** Panjang busur $s$.\n\n**Rumus:** $s = \\frac{\\alpha}{360^\\circ} \\times 2\\pi r$\n\n**Langkah Penyelesaian:**\n1. Hitung keliling lingkaran:\n$$K = 2\\pi r = 2 \\times \\frac{22}{7} \\times 21 = 132\\text{ cm}$$\n2. Hitung panjang busur:\n$$s = \\frac{60^\\circ}{360^\\circ} \\times 132 = \\frac{1}{6} \\times 132 = 22\\text{ cm}$$\n\n**Jawaban:** $22$ cm (Opsi D)."
        },
        {
          "id": "sma11-b2-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Luas tembereng lingkaran dengan sudut pusat $90^\\circ$ dan jari-jari 10 cm dengan $\\pi = 3{,}14$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "50 cm²"
            },
            {
              "key": "B",
              "text": "28,5 cm²"
            },
            {
              "key": "C",
              "text": "78,5 cm²"
            },
            {
              "key": "D",
              "text": "25 cm²"
            }
          ],
          "correctAnswer": "B",
          "hint": "Luas tembereng sama dengan luas juring dikurangi luas segitiga pembentuknya.",
          "bestSolution": "**Diketahui:** Sudut pusat $90^\\circ$, $r = 10$ cm, dan $\\pi = 3{,}14$.\n\n**Ditanya:** Luas tembereng.\n\n**Konsep:** Luas tembereng $=$ luas juring $-$ luas segitiga siku-siku yang dibatasi kedua jari-jari.\n\n**Langkah Penyelesaian:**\n1. Hitung luas juring:\n$$L_{\\text{juring}} = \\frac{90^\\circ}{360^\\circ} \\times \\pi r^2 = \\frac{1}{4} \\times 3{,}14 \\times 10^2 = 78{,}5\\text{ cm}^2$$\n2. Hitung luas segitiga siku-siku:\n$$L_{\\triangle} = \\frac{1}{2} \\times r \\times r = \\frac{1}{2} \\times 10 \\times 10 = 50\\text{ cm}^2$$\n3. Kurangkan luas juring dengan luas segitiga:\n$$L_{\\text{tembereng}} = 78{,}5 - 50 = 28{,}5\\text{ cm}^2$$\n\n**Jawaban:** $28{,}5\\text{ cm}^2$ (Opsi B)."
        },
        {
          "id": "sma11-b2-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pada lingkaran dengan pusat $O$, titik $A, B, C$ terletak pada lingkaran. Jika $\\angle AOB = 110^\\circ$ dan $\\angle BOC = 130^\\circ$, maka besar sudut keliling $\\angle ABC$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "120°"
            },
            {
              "key": "B",
              "text": "55°"
            },
            {
              "key": "C",
              "text": "65°"
            },
            {
              "key": "D",
              "text": "60°"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan besar sudut pusat total yang menghadap busur tersebut, lalu gunakan teorema sudut keliling.",
          "bestSolution": "**Diketahui:** $\\angle AOB = 110^\\circ$ dan $\\angle BOC = 130^\\circ$.\n\n**Ditanya:** Besar sudut keliling $\\angle ABC$.\n\n**Langkah Penyelesaian:**\n1. Sudut keliling $\\angle ABC$ menghadap busur $AC$ yang tidak memuat titik $B$. Sudut pusat yang bersesuaian adalah $\\angle AOC$ pada sisi tersebut:\n$$\\angle AOC = 360^\\circ - \\angle AOB - \\angle BOC = 360^\\circ - 110^\\circ - 130^\\circ = 120^\\circ$$\n2. Gunakan hubungan sudut keliling dan sudut pusat:\n$$\\angle ABC = \\frac{1}{2} \\times \\angle AOC = \\frac{1}{2} \\times 120^\\circ = 60^\\circ$$\n\n**Jawaban:** $60^\\circ$ (Opsi D)."
        },
        {
          "id": "sma11-b2-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dua roda gerigi dihubungkan oleh rantai luar. Jari-jari kedua roda adalah 15 cm dan 3 cm, serta jarak antara kedua pusat roda adalah 20 cm. Panjang rantai lurus bebas (garis singgung persekutuan luar) adalah...",
          "options": [
            {
              "key": "A",
              "text": "16 cm"
            },
            {
              "key": "B",
              "text": "15 cm"
            },
            {
              "key": "C",
              "text": "18 cm"
            },
            {
              "key": "D",
              "text": "14 cm"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus garis singgung persekutuan luar dua lingkaran (gerigi).",
          "bestSolution": "**Diketahui:** $R = 15$ cm, $r = 3$ cm, dan jarak pusat $p = 20$ cm.\n\n**Ditanya:** Panjang garis singgung persekutuan luar $d$.\n\n**Rumus:** $d = \\sqrt{p^2 - (R - r)^2}$\n\n**Langkah Penyelesaian:**\n1. Hitung selisih jari-jari:\n$$R - r = 15 - 3 = 12\\text{ cm}$$\n2. Substitusikan ke rumus:\n$$d = \\sqrt{20^2 - 12^2} = \\sqrt{400 - 144} = \\sqrt{256} = 16\\text{ cm}$$\n\n**Jawaban:** $16$ cm (Opsi A)."
        },
        {
          "id": "sma11-b2-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pada segiempat tali busur $PQRS$, diketahui $\\angle P = (2x + 10)^\\circ$ dan $\\angle R = (3x + 20)^\\circ$. Nilai dari $x$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "25"
            },
            {
              "key": "B",
              "text": "35"
            },
            {
              "key": "C",
              "text": "40"
            },
            {
              "key": "D",
              "text": "30"
            }
          ],
          "correctAnswer": "D",
          "hint": "Sudut-sudut yang berhadapan pada segiempat tali busur berjumlah $180^\\circ$.",
          "bestSolution": "**Diketahui:** Segiempat tali busur $PQRS$ dengan $\\angle P = (2x + 10)^\\circ$ dan $\\angle R = (3x + 20)^\\circ$.\n\n**Konsep:** $\\angle P$ dan $\\angle R$ saling berhadapan, sehingga jumlahnya $180^\\circ$.\n\n**Langkah Penyelesaian:**\n1. Susun persamaan:\n$$(2x + 10) + (3x + 20) = 180$$\n2. Gabungkan suku sejenis:\n$$5x + 30 = 180 \\implies 5x = 150$$\n3. Bagi kedua ruas dengan 5:\n$$x = 30$$\n\n**Jawaban:** $x = 30$ (Opsi D)."
        },
        {
          "id": "sma11-b2-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua tali busur $AB$ dan $CD$ berpotongan di dalam lingkaran pada titik $E$. Jika $AE = 6$ cm, $EB = 8$ cm, dan $CE = 4$ cm, panjang ruas garis $ED$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "10 cm"
            },
            {
              "key": "B",
              "text": "9 cm"
            },
            {
              "key": "C",
              "text": "12 cm"
            },
            {
              "key": "D",
              "text": "14 cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan teorema perkalian segmen tali busur yang berpotongan di dalam lingkaran: $AE \\times EB = CE \\times ED$.",
          "bestSolution": "**Diketahui:** Tali busur $AB$ dan $CD$ berpotongan di titik $E$ dengan $AE = 6$ cm, $EB = 8$ cm, dan $CE = 4$ cm.\n\n**Konsep:** Jika dua tali busur berpotongan di dalam lingkaran, maka $AE \\times EB = CE \\times ED$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan panjang segmen yang diketahui:\n$$6 \\times 8 = 4 \\times ED$$\n2. Selesaikan untuk $ED$:\n$$48 = 4 \\times ED \\implies ED = \\frac{48}{4} = 12\\text{ cm}$$\n\n**Jawaban:** $12$ cm (Opsi C)."
        },
        {
          "id": "sma11-b2-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dari sebuah titik $P$ di luar lingkaran ditarik garis singgung $PT$ sepanjang 12 cm dan garis potong $PAB$ dengan $PA = 8$ cm. Panjang tali busur $AB$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "18 cm"
            },
            {
              "key": "B",
              "text": "10 cm"
            },
            {
              "key": "C",
              "text": "8 cm"
            },
            {
              "key": "D",
              "text": "12 cm"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan hubungan garis singgung dan garis secant dari titik luar: $PT^2 = PA \\times PB$.",
          "bestSolution": "**Diketahui:** Garis singgung $PT = 12$ cm dan garis potong $PAB$ dengan $PA = 8$ cm.\n\n**Konsep:** Teorema garis singgung–garis potong: $PT^2 = PA \\times PB$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan nilai yang diketahui:\n$$12^2 = 8 \\times PB \\implies 144 = 8 \\times PB$$\n2. Hitung panjang $PB$:\n$$PB = \\frac{144}{8} = 18\\text{ cm}$$\n3. Karena $PB = PA + AB$, maka:\n$$AB = PB - PA = 18 - 8 = 10\\text{ cm}$$\n\n**Jawaban:** $10$ cm (Opsi B)."
        },
        {
          "id": "sma11-b2-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Salah satu persamaan garis singgung lingkaran $x^2 + y^2 = 20$ yang sejajar dengan garis $y = 2x - 7$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$y = 2x + 5$"
            },
            {
              "key": "B",
              "text": "$y = 2x + 10$"
            },
            {
              "key": "C",
              "text": "$y = 2x + 20$"
            },
            {
              "key": "D",
              "text": "$y = 2x + 4$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan gradien $m$ dari garis yang sejajar, lalu gunakan rumus persamaan garis singgung bergradien $m$ pada lingkaran $x^2 + y^2 = r^2$, yakni $y = mx \\pm r\\sqrt{1 + m^2}$.",
          "bestSolution": "**Diketahui:** Lingkaran $x^2 + y^2 = 20$ dan garis singgung sejajar $y = 2x - 7$.\n\n**Ditanya:** Salah satu persamaan garis singgung.\n\n**Konsep:** Garis singgung lingkaran $x^2 + y^2 = r^2$ bergradien $m$ adalah $y = mx \\pm r\\sqrt{1 + m^2}$.\n\n**Langkah Penyelesaian:**\n1. Garis sejajar $y = 2x - 7$ memiliki gradien $m = 2$, dan $r = \\sqrt{20}$.\n2. Substitusikan ke rumus:\n$$y = 2x \\pm \\sqrt{20}\\sqrt{1 + 2^2} = 2x \\pm \\sqrt{20}\\sqrt{5} = 2x \\pm \\sqrt{100} = 2x \\pm 10$$\n3. Persamaan yang sesuai dengan pilihan adalah $y = 2x + 10$.\n\n**Jawaban:** $y = 2x + 10$ (Opsi B)."
        },
        {
          "id": "sma11-b2-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Titik pusat dan jari-jari lingkaran dengan persamaan $x^2 + y^2 - 6x + 8y - 11 = 0$ berturut-turut adalah...",
          "options": [
            {
              "key": "A",
              "text": "P(-3, 4) dan r = 6"
            },
            {
              "key": "B",
              "text": "P(3, -4) dan r = 36"
            },
            {
              "key": "C",
              "text": "P(3, -4) dan r = 6"
            },
            {
              "key": "D",
              "text": "P(-3, 4) dan r = 5"
            }
          ],
          "correctAnswer": "C",
          "hint": "Ubahlah bentuk persamaan umum lingkaran ke bentuk baku untuk menentukan pusat dan jari-jari.",
          "bestSolution": "**Diketahui:** Persamaan lingkaran $x^2 + y^2 - 6x + 8y - 11 = 0$.\n\n**Konsep:** Untuk $x^2 + y^2 + Ax + By + C = 0$, pusatnya $\\left(-\\frac{A}{2}, -\\frac{B}{2}\\right)$ dan jari-jarinya $r = \\sqrt{\\left(\\frac{A}{2}\\right)^2 + \\left(\\frac{B}{2}\\right)^2 - C}$.\n\n**Langkah Penyelesaian:**\n1. Identifikasi $A = -6$, $B = 8$, dan $C = -11$.\n2. Hitung titik pusat:\n$$P\\left(-\\frac{-6}{2}, -\\frac{8}{2}\\right) = (3, -4)$$\n3. Hitung jari-jari:\n$$r = \\sqrt{3^2 + (-4)^2 - (-11)} = \\sqrt{9 + 16 + 11} = \\sqrt{36} = 6$$\n\n**Jawaban:** $P(3, -4)$ dan $r = 6$ (Opsi C)."
        }
      ]
    },
    {
      "id": "sma11-bab3-statistika-bivariat",
      "title": "Bab 3: Statistika (Diagram Pencar & Regresi Linear)",
      "track": "WAJIB",
      "trackLabel": "Matematika Utama (Wajib)",
      "summary": {
        "overview": "Dalam era kecerdasan buatan, sains data, dan riset ekonomi modern, hampir tidak ada fenomena yang terjadi secara terisolasi. Pengambil kebijakan dan ilmuwan selalu berhadapan dengan pasangan dua variabel (data bivariat) untuk meneliti hubungan saling ketergantungan: Apakah kenaikan biaya promosi digital berbanding lurus dengan peningkatan volume penjualan produk? Apakah durasi tidur siswa berpengaruh terhadap skor konsentrasi belajar? Apakah kadar pupuk berbanding lurus dengan berat hasil panen tanaman pangan?\n\nUntuk menjawab pertanyaan-pertanyaan berbasis bukti tersebut, statistika bivariat menyediakan dua instrumen analisis utama: Diagram Pencar (Scatter Plot) dan Analisis Regresi Linear. Diagram pencar memvisualisasikan sebaran titik koordinat $(x_i, y_i)$ pada bidang Cartesius untuk mengenali kecenderungan arah hubungan (positif, negatif, atau acak tanpa pola). Jika tren titik-titik tersebut menyerupai garis lurus, matematikawan menerapkan metode kuadrat terkecil (least squares method) untuk memodelkan garis regresi linear $\\hat{y} = a + bx$ yang paling representatif meminimalkan galat prediksi.\n\nBab ini membimbing siswa menguasai: (1) Konstruksi dan interpretasi pola diagram pencar; (2) Perhitungan matematis gradien kemiringan ($b$) dan konstanta intersep ($a$) pada garis regresi linear; (3) Pengukuran kekuatan hubungan linear melalui Koefisien Korelasi Pearson ($r$); serta (4) Evaluasi akurasi model menggunakan Koefisien Determinasi ($r^2$). Pemahaman ini membekali siswa dengan literasi data kritis agar mampu membedakan antara korelasi statistik dengan kausalitas nyata.",
        "coreConcepts": [
          "Diagram Pencar (Scatter Plot) & Tren Pola: Visualisasi pasangan data bivariat $(x_i, y_i)$. Mengidentifikasi 3 kategori arah hubungan:\n- Korelasi Positif: Titik-titik condong naik dari kiri bawah ke kanan atas (penambahan variabel bebas $x$ diikuti peningkatan variabel terikat $y$)\n- Korelasi Negatif: Titik-titik condong turun dari kiri atas ke kanan bawah (penambahan nilai $x$ diikuti penurunan nilai $y$)\n- Tanpa Korelasi: Titik-titik menyebar acak seperti lingkaran atau awan tanpa arah garis yang jelas.",
          "Persamaan Garis Regresi Linear (Metode Kuadrat Terkecil): Model estimasi $\\hat{y} = a + bx$ yang meminimalkan jumlah kuadrat residu $\\Sigma (y_i - \\hat{y}_i)^2$:\n- Kemiringan garis (gradien): $b = \\frac{n\\Sigma xy - (\\Sigma x)(\\Sigma y)}{n\\Sigma x^2 - (\\Sigma x)^2}$\n- Titik potong sumbu-$y$ (intersep): $a = \\bar{y} - b\\bar{x}$, di mana $\\bar{x} = \\frac{\\Sigma x}{n}$ dan $\\bar{y} = \\frac{\\Sigma y}{n}$.",
          "Interpolasi vs Ekstrapolasi: Interpolasi adalah melakukan prediksi nilai $\\hat{y}$ untuk nilai $x$ yang masih berada di dalam jangkauan data sampel (hasil sangat andal). Ekstrapolasi adalah memprediksi nilai di luar rentang pengamatan sampel (berisiko bias dan tidak valid jika kondisi sistem berubah).",
          "Koefisien Korelasi Pearson ($r$): Bilangan tanpa satuan yang mengukur kekuatan dan arah hubungan linear antara dua variabel numerik. Rentang nilai: $-1 \\le r \\le 1$. Nilai $r = +1$ berarti hubungan linear positif sempurna, $r = -1$ korelasi negatif sempurna, dan $r = 0$ menandakan ketiadaan hubungan linear.",
          "Koefisien Determinasi ($r^2$ atau $R^2$): Nilai kuadrat dari korelasi Pearson yang dinyatakan dalam persentase ($0 \\le r^2 \\le 1$). Menunjukkan proporsi atau persentase variasi variabel terikat $y$ yang berhasil dijelaskan oleh variabel bebas $x$ melalui model regresi linear."
        ],
        "workedExamples": [
          {
            "title": "Interpretasi Model Regresi Biaya Promosi terhadap Penjualan",
            "problem": "Sebuah toko komputer memodelkan hubungan antara biaya promosi mingguan dalam jutaan rupiah ($x$) dengan total pendapatan penjualan mingguan dalam jutaan rupiah ($y$) melalui persamaan regresi: $\\hat{y} = 25 + 4{,}5x$. Jika pada suatu minggu toko tersebut mengalokasikan biaya promosi sebesar Rp6.000.000 ($x = 6$), tentukan prediksi pendapatan penjualan toko tersebut dan jelaskan makna nilai intersep 25.",
            "solution": "Langkah 1: Substitusikan nilai $x = 6$ ke dalam model regresi:\n$$\\hat{y} = 25 + 4{,}5(6) = 25 + 27 = 52$$\nPrediksi pendapatan penjualan toko adalah **Rp52.000.000,00**.\n\nLangkah 2: Menjelaskan makna konstanta intersep $a = 25$:\nNilai intersep 25 menunjukkan estimasi rata-rata pendapatan penjualan sebesar Rp25.000.000,00 jika toko sama sekali tidak mengeluarkan biaya promosi ($x = 0$)."
          },
          {
            "title": "Menghitung Koefisien Korelasi Pearson dan Determinasi",
            "problem": "Dari hasil pengamatan terhadap 5 pasang data sampel diperoleh informasi ringkas:\n$\\Sigma x = 20$, $\\Sigma y = 40$, $\\Sigma x^2 = 90$, $\\Sigma y^2 = 360$, dan $\\Sigma xy = 175$ dengan $n = 5$. Tentukan nilai koefisien korelasi Pearson ($r$) dan hitung koefisien determinasinya ($r^2$).",
            "solution": "Langkah 1: Gunakan formula korelasi Pearson:\n$$r = \\frac{n\\Sigma xy - (\\Sigma x)(\\Sigma y)}{\\sqrt{[n\\Sigma x^2 - (\\Sigma x)^2][n\\Sigma y^2 - (\\Sigma y)^2]}}$$\n\nLangkah 2: Hitung pembilang:\n$$\\text{Pembilang} = 5(175) - (20)(40) = 875 - 800 = 75$$\n\nLangkah 3: Hitung penyebut:\n$$n\\Sigma x^2 - (\\Sigma x)^2 = 5(90) - (20)^2 = 450 - 400 = 50$$\n$$n\\Sigma y^2 - (\\Sigma y)^2 = 5(360) - (40)^2 = 1.800 - 1.600 = 200$$\n$$\\text{Penyebut} = \\sqrt{50 \\times 200} = \\sqrt{10.000} = 100$$\n\nLangkah 4: Hitung nilai $r$ dan $r^2$:\n$$r = \\frac{75}{100} = 0{,}75$$\n$$r^2 = (0{,}75)^2 = 0{,}5625 = 56{,}25\\%$$\nJadi, koefisien korelasinya adalah **$r = 0{,}75$** (korelasi positif kuat) dan koefisien determinasinya adalah **$56{,}25\\%$**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Model Persamaan Regresi",
            "formula": "\\hat{y} = a + bx"
          },
          {
            "label": "Gradien Kemiringan Regresi",
            "formula": "b = \\frac{n\\Sigma xy - (\\Sigma x)(\\Sigma y)}{n\\Sigma x^2 - (\\Sigma x)^2}"
          },
          {
            "label": "Intersep Sumbu-Y Regresi",
            "formula": "a = \\bar{y} - b\\bar{x}"
          },
          {
            "label": "Koefisien Korelasi Pearson",
            "formula": "r = \\frac{n\\Sigma xy - (\\Sigma x)(\\Sigma y)}{\\sqrt{[n\\Sigma x^2 - (\\Sigma x)^2][n\\Sigma y^2 - (\\Sigma y)^2]}} \\quad (-1 \\le r \\le 1)"
          },
          {
            "label": "Koefisien Determinasi",
            "formula": "R^2 = r^2 \\times 100\\%"
          }
        ],
        "misconceptions": [
          "Menyimpulkan adanya hubungan sebab-akibat langsung (kausalitas) hanya karena koefisien korelasi $r$ mendekati $+1$ atau $-1$. Hubungan statistik yang kuat bisa disebabkan oleh faktor variabel ketiga yang tersembunyi (confounding variable) atau kebetulan semata (spurious correlation).",
          "Melakukan ekstrapolasi yang tidak realistis jauh melampaui rentang data pengamatan (misal: memprediksi tinggi badan balita pada usia 40 tahun menggunakan garis regresi masa pertumbuhan anak)."
        ],
        "tutorTip": "Tanda koefisien korelasi ($r$) selalu searah dengan tanda gradien regresi ($b$): jika garis regresi miring ke atas ($b > 0$), maka nilai korelasi pasti positif ($r > 0$). Keduanya tidak pernah berlawanan tanda!"
      },
      "questions": [
        {
          "id": "sma11-b3-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Jika diagram pencar menunjukkan bahwa semakin bertambah nilai variabel $x$, nilai variabel $y$ juga cenderung semakin meningkat secara linier, maka hubungan kedua variabel tersebut menunjukkan...",
          "options": [
            {
              "key": "A",
              "text": "Korelasi negatif"
            },
            {
              "key": "B",
              "text": "Tidak berkorelasi"
            },
            {
              "key": "C",
              "text": "Korelasi positif"
            },
            {
              "key": "D",
              "text": "Korelasi konstan"
            }
          ],
          "correctAnswer": "C",
          "hint": "Ketika kedua variabel bergerak searah (keduanya sama-sama bertambah nilainya), korelasinya bernilai positif.",
          "bestSolution": "**Konsep:** Korelasi positif terjadi bila kenaikan nilai satu variabel cenderung diikuti kenaikan variabel lainnya.\n\n**Analisis:**\nJika nilai $x$ bertambah dan nilai $y$ juga cenderung bertambah secara linear, titik-titik pada diagram pencar membentuk pola naik dari kiri bawah ke kanan atas. Pola seperti ini menunjukkan **korelasi positif**.\n\n**Jawaban:** korelasi positif (Opsi C)."
        },
        {
          "id": "sma11-b3-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Interval nilai koefisien korelasi Pearson ($r$) yang mungkin dalam analisis statistika bivariat adalah...",
          "options": [
            {
              "key": "A",
              "text": "$0 \\le r \\le 1$"
            },
            {
              "key": "B",
              "text": "$-1 < r < 0$"
            },
            {
              "key": "C",
              "text": "$r \\ge 0$"
            },
            {
              "key": "D",
              "text": "$-1 \\le r \\le 1$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Korelasi dapat bernilai negatif sempurna, nol, hingga positif sempurna.",
          "bestSolution": "**Konsep:** Koefisien korelasi Pearson ($r$) mengukur kekuatan dan arah hubungan linear dua variabel.\n\n**Analisis:**\nNilai $r$ selalu berada pada rentang $-1 \\le r \\le 1$:\n- $r = -1$ menyatakan korelasi negatif sempurna;\n- $r = 0$ menyatakan tidak ada hubungan linear;\n- $r = 1$ menyatakan korelasi positif sempurna.\n\nNilai $r$ tidak mungkin kurang dari $-1$ atau lebih dari $1$ karena rumusnya dinormalisasi oleh hasil kali simpangan baku kedua variabel.\n\n**Jawaban:** $-1 \\le r \\le 1$ (Opsi D)."
        },
        {
          "id": "sma11-b3-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah garis regresi linear memiliki persamaan $\\hat{y} = 15 + 2{,}5x$. Jika seorang individu memiliki nilai variabel $x = 8$, maka nilai taksiran $\\hat{y}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "35"
            },
            {
              "key": "B",
              "text": "30"
            },
            {
              "key": "C",
              "text": "40"
            },
            {
              "key": "D",
              "text": "25"
            }
          ],
          "correctAnswer": "A",
          "hint": "Substitusikan nilai x ke dalam persamaan regresi $\\hat{y} = a + bx$.",
          "bestSolution": "**Diketahui:** Persamaan regresi $\\hat{y} = 15 + 2{,}5x$ dan $x = 8$.\n\n**Ditanya:** Nilai taksiran $\\hat{y}$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan $x = 8$ ke persamaan regresi:\n$$\\hat{y} = 15 + 2{,}5(8)$$\n2. Hitung perkalian terlebih dahulu:\n$$2{,}5 \\times 8 = 20$$\n3. Jumlahkan dengan konstanta:\n$$\\hat{y} = 15 + 20 = 35$$\n\n**Jawaban:** $\\hat{y} = 35$ (Opsi A)."
        },
        {
          "id": "sma11-b3-4",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika diperoleh nilai koefisien korelasi Pearson antara waktu latihan ($x$) dan skor performa ($y$) adalah $r = 0{,}8$, maka persentase variasi skor performa yang dapat dijelaskan oleh waktu latihan melalui koefisien determinasi adalah...",
          "options": [
            {
              "key": "A",
              "text": "$80\\%$"
            },
            {
              "key": "B",
              "text": "$16\\%$"
            },
            {
              "key": "C",
              "text": "$64\\%$"
            },
            {
              "key": "D",
              "text": "$36\\%$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Koefisien determinasi ($R^2$) diperoleh dengan mengkuadratkan koefisien korelasi ($r$).",
          "bestSolution": "**Diketahui:** Koefisien korelasi $r = 0{,}8$.\n\n**Ditanya:** Persentase variasi $y$ yang dijelaskan oleh $x$ melalui koefisien determinasi.\n\n**Rumus:** Koefisien determinasi $r^2 = (r)^2$.\n\n**Langkah Penyelesaian:**\n1. Kuadratkan koefisien korelasi:\n$$r^2 = (0{,}8)^2 = 0{,}64$$\n2. Nyatakan dalam persen:\n$$0{,}64 \\times 100\\% = 64\\%$$\nArtinya, $64\\%$ variasi skor performa dapat dijelaskan oleh waktu latihan.\n\n**Jawaban:** $64\\%$ (Opsi C)."
        },
        {
          "id": "sma11-b3-5",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Seorang analis data menemukan garis regresi $\\hat{y} = 120 - 3x$ yang menghubungkan harga jual per unit dalam ribuan rupiah ($x$) dengan kuantitas permintaan barang dalam lusin ($y$). Berdasarkan model ini, jika harga dinaikkan sebesar Rp5.000 ($x$ bertambah 5 satuan), bagaimana perubahan yang terjadi pada kuantitas permintaan barang?",
          "options": [
            {
              "key": "A",
              "text": "Permintaan bertambah sebanyak 15 lusin"
            },
            {
              "key": "B",
              "text": "Permintaan berkurang sebanyak 5 lusin"
            },
            {
              "key": "C",
              "text": "Permintaan tidak berubah"
            },
            {
              "key": "D",
              "text": "Permintaan berkurang sebanyak 15 lusin"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan perubahan nilai variabel bebas ($\\Delta x$) dengan gradien garis regresi ($b$).",
          "bestSolution": "**Diketahui:** Garis regresi $\\hat{y} = 120 - 3x$ dengan $x$ dalam ribuan rupiah dan $y$ dalam lusin. Harga naik $5$ satuan, sehingga $\\Delta x = 5$.\n\n**Ditanya:** Perubahan kuantitas permintaan $\\Delta \\hat{y}$.\n\n**Langkah Penyelesaian:**\n1. Gradien garis regresi adalah $b = -3$.\n2. Hitung perubahan taksiran permintaan:\n$$\\Delta \\hat{y} = b \\times \\Delta x = -3 \\times 5 = -15$$\n3. Tanda negatif menunjukkan penurunan, sehingga permintaan berkurang 15 lusin.\n\n**Jawaban:** permintaan berkurang $15$ lusin (Opsi D)."
        },
        {
          "id": "sma11-b3-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pada diagram pencar (scatter plot), jika titik-titik data cenderung menurun dari kiri atas ke kanan bawah, maka hubungan antara kedua variabel adalah...",
          "options": [
            {
              "key": "A",
              "text": "Korelasi positif"
            },
            {
              "key": "B",
              "text": "Tidak ada korelasi"
            },
            {
              "key": "C",
              "text": "Korelasi negatif"
            },
            {
              "key": "D",
              "text": "Korelasi eksponensial"
            }
          ],
          "correctAnswer": "C",
          "hint": "Amati perubahan nilai variabel $y$ ketika nilai variabel $x$ semakin bertambah ke arah kanan.",
          "bestSolution": "**Konsep:** Arah hubungan dua variabel dapat dibaca dari kemiringan pola titik pada diagram pencar.\n\n**Analisis:**\nTitik-titik yang cenderung menurun dari kiri atas ke kanan bawah berarti saat nilai $x$ bertambah, nilai $y$ justru cenderung berkurang. Hubungan seperti ini disebut **korelasi negatif**.\n\n**Jawaban:** korelasi negatif (Opsi C)."
        },
        {
          "id": "sma11-b3-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah garis regresi linear memiliki persamaan $\\hat{y} = 2{,}5x + 10$. Jika nilai variabel bebas $x = 8$, maka nilai prediksi $\\hat{y}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "28"
            },
            {
              "key": "B",
              "text": "32"
            },
            {
              "key": "C",
              "text": "30"
            },
            {
              "key": "D",
              "text": "25"
            }
          ],
          "correctAnswer": "C",
          "hint": "Masukkan nilai x yang diketahui ke dalam persamaan garis regresi.",
          "bestSolution": "**Diketahui:** Persamaan regresi $\\hat{y} = 2{,}5x + 10$ dan $x = 8$.\n\n**Ditanya:** Nilai prediksi $\\hat{y}$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan $x = 8$ ke persamaan:\n$$\\hat{y} = 2{,}5(8) + 10$$\n2. Hitung perkalian lalu jumlahkan:\n$$\\hat{y} = 20 + 10 = 30$$\n\n**Jawaban:** $\\hat{y} = 30$ (Opsi C)."
        },
        {
          "id": "sma11-b3-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika dua variabel memiliki koefisien korelasi Pearson $r = -0{,}94$, interpretasi yang paling tepat terhadap hubungan kedua variabel tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "Korelasi linear positif yang sangat lemah"
            },
            {
              "key": "B",
              "text": "Tidak ada hubungan linear sama sekali"
            },
            {
              "key": "C",
              "text": "Korelasi linear positif yang sangat kuat"
            },
            {
              "key": "D",
              "text": "Korelasi linear negatif yang sangat kuat"
            }
          ],
          "correctAnswer": "D",
          "hint": "Perhatikan tanda koefisien korelasi $r$ untuk menentukan arah hubungan, dan kedekatan nilai mutlak $|r|$ terhadap $1$ untuk menilai kekuatannya.",
          "bestSolution": "**Diketahui:** Koefisien korelasi $r = -0{,}94$.\n\n**Konsep:** Tanda $r$ menunjukkan arah hubungan, sedangkan $|r|$ menunjukkan kekuatan hubungan linear ($0$ lemah sampai $1$ sangat kuat).\n\n**Analisis:**\n- Tanda negatif berarti hubungan berlawanan arah: saat satu variabel naik, variabel lain cenderung turun.\n- $|r| = 0{,}94$ sangat dekat dengan $1$, sehingga kekuatannya sangat kuat.\n\nJadi, kedua variabel memiliki **korelasi linear negatif yang sangat kuat**.\n\n**Jawaban:** korelasi linear negatif yang sangat kuat (Opsi D)."
        },
        {
          "id": "sma11-b3-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika koefisien korelasi dua variabel adalah $r = -0{,}7$, maka nilai koefisien determinasi ($R^2$) adalah...",
          "options": [
            {
              "key": "A",
              "text": "70%"
            },
            {
              "key": "B",
              "text": "$-49\\%$"
            },
            {
              "key": "C",
              "text": "30%"
            },
            {
              "key": "D",
              "text": "49%"
            }
          ],
          "correctAnswer": "D",
          "hint": "Koefisien determinasi diperoleh dengan mengkuadratkan nilai koefisien korelasi ($R^2 = r^2$) lalu menyatakannya dalam persen.",
          "bestSolution": "**Diketahui:** Koefisien korelasi $r = -0{,}7$.\n\n**Ditanya:** Koefisien determinasi $R^2$.\n\n**Rumus:** $R^2 = r^2$\n\n**Langkah Penyelesaian:**\n1. Kuadratkan nilai $r$ (tanda negatif menjadi positif):\n$$R^2 = (-0{,}7)^2 = 0{,}49$$\n2. Ubah ke bentuk persen:\n$$0{,}49 = 49\\%$$\n\n**Jawaban:** $R^2 = 49\\%$ (Opsi D)."
        },
        {
          "id": "sma11-b3-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Arti dari koefisien determinasi $R^2 = 75\\%$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "75% data berada tepat pada garis lurus regresi"
            },
            {
              "key": "B",
              "text": "Korelasi kedua variabel bernilai 0,75"
            },
            {
              "key": "C",
              "text": "75% variasi nilai variabel terikat y dapat dijelaskan oleh variabel bebas x"
            },
            {
              "key": "D",
              "text": "Variabel x menyebabkan perubahan 75% pada variabel y"
            }
          ],
          "correctAnswer": "C",
          "hint": "$R^2$ mengukur proporsi variabilitas variabel respons yang dijelaskan oleh model regresi.",
          "bestSolution": "**Konsep:** Koefisien determinasi $R^2$ menyatakan proporsi variasi variabel terikat ($y$) yang dapat dijelaskan oleh variabel bebas ($x$) melalui model regresi.\n\n**Analisis:**\n$R^2 = 75\\%$ berarti $75\\%$ variasi nilai $y$ dapat dijelaskan oleh variabel $x$, sedangkan sisanya $25\\%$ dijelaskan oleh faktor lain di luar model.\n\n**Jawaban:** $75\\%$ variasi nilai $y$ dapat dijelaskan oleh variabel $x$ (Opsi C)."
        },
        {
          "id": "sma11-b3-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Persamaan regresi biaya promosi ($x$ dalam juta rupiah) terhadap omzet penjualan ($y$ dalam juta rupiah) adalah $\\hat{y} = 15 + 4{,}2x$. Jika biaya promosi adalah 10 juta rupiah, taksiran omzet penjualan adalah...",
          "options": [
            {
              "key": "A",
              "text": "57 juta rupiah"
            },
            {
              "key": "B",
              "text": "52 juta rupiah"
            },
            {
              "key": "C",
              "text": "62 juta rupiah"
            },
            {
              "key": "D",
              "text": "47 juta rupiah"
            }
          ],
          "correctAnswer": "A",
          "hint": "Substitusikan nilai biaya promosi ($x$) ke dalam persamaan regresi yang diberikan.",
          "bestSolution": "**Diketahui:** Persamaan regresi $\\hat{y} = 15 + 4{,}2x$ dan biaya promosi $x = 10$ (juta rupiah).\n\n**Ditanya:** Taksiran omzet penjualan $\\hat{y}$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan $x = 10$ ke persamaan regresi:\n$$\\hat{y} = 15 + 4{,}2(10)$$\n2. Hitung hasilnya:\n$$\\hat{y} = 15 + 42 = 57\\text{ juta rupiah}$$\n\n**Jawaban:** Rp57.000.000,00 (Opsi A)."
        },
        {
          "id": "sma11-b3-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dalam analisis regresi $\\hat{y} = a + bx$, titik koordinat yang selalu dilalui oleh garis regresi terbaik adalah...",
          "options": [
            {
              "key": "A",
              "text": "(\\bar{x}, \\bar{y})"
            },
            {
              "key": "B",
              "text": "(0, 0)"
            },
            {
              "key": "C",
              "text": "(\\bar{x}, 0)"
            },
            {
              "key": "D",
              "text": "(0, \\bar{y})"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ingat sifat dasar garis regresi metode kuadrat terkecil: garis tersebut selalu melalui pusat sebaran data (pasangan rata-rata kedua variabel).",
          "bestSolution": "**Konsep:** Garis regresi kuadrat terkecil selalu melalui titik rata-rata data $(\\bar{x}, \\bar{y})$.\n\n**Analisis:**\nRumus intersep $a = \\bar{y} - b\\bar{x}$ dapat ditulis ulang menjadi $\\bar{y} = a + b\\bar{x}$. Artinya, jika $x = \\bar{x}$ disubstitusikan ke $\\hat{y} = a + bx$, hasilnya selalu $\\hat{y} = \\bar{y}$. Jadi, garis regresi selalu melalui titik $(\\bar{x}, \\bar{y})$.\n\n**Jawaban:** $(\\bar{x}, \\bar{y})$ (Opsi A)."
        },
        {
          "id": "sma11-b3-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Residu pada pengamatan ke-$i$ didefinisikan sebagai selisih antara nilai aktual dan nilai prediksi: $e_i = y_i - \\hat{y}_i$. Jika nilai aktual $y = 45$ dan nilai prediksinya $\\hat{y} = 42$, maka residunya adalah...",
          "options": [
            {
              "key": "A",
              "text": "-3"
            },
            {
              "key": "B",
              "text": "3"
            },
            {
              "key": "C",
              "text": "87"
            },
            {
              "key": "D",
              "text": "1,07"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus residu $e = y - \\hat{y}$.",
          "bestSolution": "**Diketahui:** Nilai aktual $y = 45$ dan nilai prediksi $\\hat{y} = 42$.\n\n**Ditanya:** Residu $e$.\n\n**Rumus:** $e = y - \\hat{y}$\n\n**Langkah Penyelesaian:**\n1. Substitusikan nilai aktual dan nilai prediksi:\n$$e = 45 - 42 = 3$$\nResidu positif berarti nilai aktual lebih besar 3 satuan daripada nilai prediksi model.\n\n**Jawaban:** $e = 3$ (Opsi B)."
        },
        {
          "id": "sma11-b3-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika korelasi antara lama belajar ($x$) dan nilai ujian ($y$) adalah $r = 0{,}92$, kesimpulan yang paling tepat mengenai hubungan kedua variabel adalah...",
          "options": [
            {
              "key": "A",
              "text": "Hubungan linear positif yang lemah"
            },
            {
              "key": "B",
              "text": "Lama belajar menjadi satu-satunya penyebab nilai tinggi"
            },
            {
              "key": "C",
              "text": "Hubungan negatif kuat"
            },
            {
              "key": "D",
              "text": "Hubungan linear positif yang sangat kuat"
            }
          ],
          "correctAnswer": "D",
          "hint": "Nilai $r$ di atas 0,8 menunjukkan korelasi linear positif yang sangat kuat.",
          "bestSolution": "**Diketahui:** Koefisien korelasi $r = 0{,}92$.\n\n**Konsep:** Nilai $r$ mendekati $+1$ menunjukkan hubungan linear positif yang sangat kuat.\n\n**Analisis:**\nTanda positif berarti saat lama belajar ($x$) bertambah, nilai ujian ($y$) cenderung ikut naik. Karena $|r| = 0{,}92$ sangat dekat dengan $1$, hubungan keduanya **linear positif dan sangat kuat**.\n\n**Jawaban:** hubungan linear positif yang sangat kuat (Opsi D)."
        },
        {
          "id": "sma11-b3-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika nilai korelasi $r = 0$, interpretasi yang tepat adalah...",
          "options": [
            {
              "key": "A",
              "text": "Kedua variabel tidak memiliki hubungan sama sekali"
            },
            {
              "key": "B",
              "text": "Tidak ada hubungan linear antara kedua variabel"
            },
            {
              "key": "C",
              "text": "Garis regresi tegak lurus sempurna"
            },
            {
              "key": "D",
              "text": "Data tidak valid"
            }
          ],
          "correctAnswer": "B",
          "hint": "Perhatikan bahwa korelasi nol menunjukkan tidak adanya hubungan linear antara kedua variabel.",
          "bestSolution": "**Konsep:** Koefisien korelasi $r$ mengukur kekuatan hubungan linear antara dua variabel.\n\n**Analisis:**\nNilai $r = 0$ berarti tidak ada kecenderungan linear antara $x$ dan $y$: perubahan $x$ tidak diikuti pola kenaikan atau penurunan $y$ secara linear. Namun, $r = 0$ tidak selalu berarti kedua variabel benar-benar tidak berhubungan; hubungannya bisa saja berbentuk non-linear.\n\n**Jawaban:** tidak ada hubungan linear (Opsi B)."
        },
        {
          "id": "sma11-b3-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Diberikan data sampel dengan $\\bar{x} = 5, \\bar{y} = 14$ dan gradien garis regresi $b = 1{,}8$. Nilai intersep $a$ dari garis regresi $\\hat{y} = a + bx$ adalah...",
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
              "text": "3"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan hubungan intersep $a = \\bar{y} - b\\bar{x}$.",
          "bestSolution": "**Diketahui:** $\\bar{x} = 5$, $\\bar{y} = 14$, dan gradien regresi $b = 1{,}8$.\n\n**Ditanya:** Nilai intersep $a$ pada $\\hat{y} = a + bx$.\n\n**Rumus:** $a = \\bar{y} - b\\bar{x}$\n\n**Langkah Penyelesaian:**\n1. Substitusikan nilai yang diketahui:\n$$a = 14 - 1{,}8(5)$$\n2. Hitung perkalian lalu kurangkan:\n$$a = 14 - 9 = 5$$\n\n**Jawaban:** $a = 5$ (Opsi A)."
        },
        {
          "id": "sma11-b3-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Suatu model regresi $\\hat{y} = -0{,}6x + 80$ memodelkan hubungan kecepatan berkendara ($x$ km/jam) terhadap jarak tempuh per liter bahan bakar ($y$). Jika seorang pengemudi melaju 60 km/jam dan kenyataannya menempuh 41 km/liter, berapakah residu pengamatan tersebut?",
          "options": [
            {
              "key": "A",
              "text": "3"
            },
            {
              "key": "B",
              "text": "-3"
            },
            {
              "key": "C",
              "text": "44"
            },
            {
              "key": "D",
              "text": "-44"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung terlebih dahulu nilai prediksi $\\hat{y}$ dengan memasukkan $x$, lalu hitung residu $e = y - \\hat{y}$.",
          "bestSolution": "**Diketahui:**\n- Model regresi: $\\hat{y} = -0{,}6x + 80$\n- Kecepatan: $x = 60$ km/jam\n- Jarak tempuh aktual: $y = 41$ km/liter\n\n**Ditanya:** Residu pengamatan $e = y - \\hat{y}$.\n\n**Langkah Penyelesaian:**\n1. Hitung nilai prediksi $\\hat{y}$ dengan substitusi $x = 60$:\n$$\\hat{y} = -0{,}6(60) + 80 = -36 + 80 = 44$$\n2. Hitung residu, yaitu nilai aktual dikurangi nilai prediksi:\n$$e = y - \\hat{y} = 41 - 44 = -3$$\nResidu negatif berarti jarak tempuh aktual 3 km/liter lebih rendah daripada prediksi model.\n\n**Jawaban:** $e = -3$ (Opsi B)."
        },
        {
          "id": "sma11-b3-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pemberian pupuk ($x$) dan tinggi tanaman ($y$) memiliki kovarian $s_{xy} = 18$, simpangan baku $s_x = 3$, dan simpangan baku $s_y = 7{,}5$. Koefisien korelasi Pearson ($r$) antara $x$ dan $y$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "0,75"
            },
            {
              "key": "B",
              "text": "0,8"
            },
            {
              "key": "C",
              "text": "0,6"
            },
            {
              "key": "D",
              "text": "0,85"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus $r = \\frac{s_{xy}}{s_x \\cdot s_y}$.",
          "bestSolution": "**Diketahui:** Kovarian $s_{xy} = 18$, simpangan baku $s_x = 3$, dan $s_y = 7{,}5$.\n\n**Ditanya:** Koefisien korelasi Pearson $r$.\n\n**Rumus:** $r = \\frac{s_{xy}}{s_x s_y}$\n\n**Langkah Penyelesaian:**\n1. Hitung hasil kali simpangan baku:\n$$s_x s_y = 3 \\times 7{,}5 = 22{,}5$$\n2. Bagi kovarian dengan hasil kali tersebut:\n$$r = \\frac{18}{22{,}5} = 0{,}8$$\n\n**Jawaban:** $r = 0{,}8$ (Opsi B)."
        },
        {
          "id": "sma11-b3-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Fenomena 'Korelasi Spurious' (Korelasi Semu) terjadi ketika...",
          "options": [
            {
              "key": "A",
              "text": "Dua variabel tampak berkorelasi tinggi secara statistik tetapi tidak memiliki hubungan sebab-akibat nyata"
            },
            {
              "key": "B",
              "text": "Koefisien korelasi bernilai tepat 1"
            },
            {
              "key": "C",
              "text": "Diagram pencar membentuk garis horizontal sempurna"
            },
            {
              "key": "D",
              "text": "Data memiliki nilai residu yang selalu nol"
            }
          ],
          "correctAnswer": "A",
          "hint": "Korelasi semu adalah korelasi statistik kebetulan atau dipengaruhi variabel ketiga tersembunyi (confounding).",
          "bestSolution": "**Konsep:** Korelasi spurious (korelasi semu) adalah hubungan statistik yang tampak kuat tetapi tidak didukung hubungan sebab-akibat yang masuk akal.\n\n**Analisis:**\nDua variabel bisa saja berkorelasi tinggi karena kebetulan atau karena sama-sama dipengaruhi variabel ketiga (variabel perancu), bukan karena satu menyebabkan yang lain. Contoh klasik: penjualan es krim dan jumlah korban tenggelam sama-sama meningkat saat musim panas.\n\n**Jawaban:** dua variabel tampak berkorelasi tinggi tetapi tidak memiliki hubungan sebab-akibat nyata (Opsi A)."
        },
        {
          "id": "sma11-b3-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah garis regresi $\\hat{y} = 5 + 2x$ dihitung dari data dengan rentang $x$ antara 2 dan 10. Jika model digunakan untuk memprediksi nilai $y$ saat $x = 35$, tindakan tersebut dinamakan...",
          "options": [
            {
              "key": "A",
              "text": "Interpolasi (yang sangat valid)"
            },
            {
              "key": "B",
              "text": "Ekstrapolasi (yang berisiko kurang akurat)"
            },
            {
              "key": "C",
              "text": "Transformasi data kuadratik"
            },
            {
              "key": "D",
              "text": "Uji autokorelasi"
            }
          ],
          "correctAnswer": "B",
          "hint": "Memprediksi nilai di luar rentang domain data sampel dinamakan ekstrapolasi.",
          "bestSolution": "**Konsep:** Prediksi di dalam rentang data pengamatan disebut interpolasi, sedangkan prediksi di luar rentang data disebut ekstrapolasi.\n\n**Analisis:**\nModel regresi $\\hat{y} = 5 + 2x$ dibentuk dari data dengan $2 \\le x \\le 10$. Nilai $x = 35$ berada jauh di luar rentang tersebut, sehingga memprediksinya termasuk **ekstrapolasi** dan hasilnya berisiko tidak akurat.\n\n**Jawaban:** ekstrapolasi (Opsi B)."
        }
      ]
    },
    {
      "id": "sma11-bab4-limit",
      "title": "Bab 4: Limit Fungsi Aljabar",
      "track": "LANJUT",
      "trackLabel": "Matematika Tingkat Lanjut (Pilihan)",
      "summary": {
        "overview": "Limit adalah konsep fundamental dalam kalkulus yang menjawab pertanyaan: \"Ke nilai berapakah suatu fungsi mendekati, saat nilai variabelnya mendekati suatu titik tertentu?\" Konsep ini menjadi fondasi bagi turunan dan integral yang digunakan secara luas dalam fisika, teknik, ekonomi, dan sains komputer. Misalnya, kecepatan sesaat sebuah benda bergerak pada waktu $t$ ditentukan melalui limit dari rasio perubahan posisi terhadap selang waktu yang mengecil mendekati nol.\n\nDalam bab ini, siswa mempelajari sifat-sifat limit fungsi aljabar, teknik substitusi dan pemfaktoran untuk mengevaluasi limit, serta konsep limit di tak hingga. Pemahaman limit yang kokoh akan menjadi kunci untuk memahami konsep turunan dan integral pada bab-bab berikutnya.",
        "coreConcepts": [
          "Definisi Informal Limit: $\\lim_{x \\to a} f(x) = L$ berarti nilai $f(x)$ mendekati $L$ saat $x$ mendekati $a$ (dari kiri maupun dari kanan), meskipun $f(a)$ sendiri belum tentu terdefinisi.",
          "Sifat-sifat Limit: Jika $\\lim_{x \\to a} f(x) = L$ dan $\\lim_{x \\to a} g(x) = M$, maka:\n- Penjumlahan: $\\lim_{x \\to a} [f(x) + g(x)] = L + M$\n- Perkalian: $\\lim_{x \\to a} [f(x) \\cdot g(x)] = L \\cdot M$\n- Pembagian: $\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\frac{L}{M}$ (asalkan $M \\neq 0$)",
          "Teknik Evaluasi Limit:\n- Substitusi langsung: jika $f(a)$ terdefinisi, maka $\\lim_{x \\to a} f(x) = f(a)$.\n- Pemfaktoran: untuk bentuk tak tentu $\\frac{0}{0}$, faktorkan pembilang dan penyebut lalu sederhanakan.\n- Perkalian sekawan: digunakan jika ada bentuk akar yang menghasilkan $\\frac{0}{0}$.",
          "Limit Fungsi Rasional Bentuk Tak Tentu $\\frac{0}{0}$: Faktorkan pembilang dan penyebut, kemudian batalkan faktor yang sama. Contoh: $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = \\lim_{x \\to 2} \\frac{(x-2)(x+2)}{x-2} = \\lim_{x \\to 2} (x+2) = 4$.",
          "Limit di Tak Hingga: Untuk polinomial, suku berderajat tertinggi mendominasi. Untuk fungsi rasional $\\frac{P(x)}{Q(x)}$:\n- Jika derajat P < derajat Q: limit = 0\n- Jika derajat P = derajat Q: limit = rasio koefisien tertinggi\n- Jika derajat P > derajat Q: limit = $\\pm \\infty$ (tidak ada)"
        ],
        "workedExamples": [
          {
            "title": "Evaluasi Limit dengan Pemfaktoran",
            "problem": "Tentukan nilai dari $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.",
            "solution": "Langkah 1: Uji substitusi langsung: $\\frac{3^2 - 9}{3 - 3} = \\frac{0}{0}$ (bentuk tak tentu, harus difaktorkan).\n\nLangkah 2: Faktorkan pembilang:\n$$\\frac{x^2 - 9}{x - 3} = \\frac{(x-3)(x+3)}{x-3}$$\n\nLangkah 3: Sederhanakan (batalkan faktor $(x-3)$ untuk $x \\neq 3$):\n$$\\lim_{x \\to 3} \\frac{(x-3)(x+3)}{x-3} = \\lim_{x \\to 3} (x+3) = 3 + 3 = 6$$\nJadi, $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3} = \\mathbf{6}$."
          },
          {
            "title": "Limit di Tak Hingga Fungsi Rasional",
            "problem": "Tentukan nilai dari $\\lim_{x \\to \\infty} \\frac{3x^2 - 5x + 2}{x^2 + 4}$.",
            "solution": "Langkah 1: Derajat pembilang = derajat penyebut = 2, sehingga limit adalah rasio koefisien suku berderajat tertinggi.\n\nLangkah 2: Bagi pembilang dan penyebut dengan $x^2$:\n$$\\lim_{x \\to \\infty} \\frac{3 - \\frac{5}{x} + \\frac{2}{x^2}}{1 + \\frac{4}{x^2}} = \\frac{3 - 0 + 0}{1 + 0} = 3$$\nJadi, $\\lim_{x \\to \\infty} \\frac{3x^2 - 5x + 2}{x^2 + 4} = \\mathbf{3}$."
          }
        ],
        "keyFormulas": [
          {
            "label": "Limit Dasar",
            "formula": "\\lim_{x \\to a} f(x) = f(a) \\text{ (jika } f \\text{ kontinu di } a)"
          },
          {
            "label": "Limit Tak Tentu",
            "formula": "\\lim_{x \\to a} \\frac{f(x)}{g(x)}: \\text{faktorkan jika } \\frac{0}{0}"
          },
          {
            "label": "Limit Tak Hingga Rasional",
            "formula": "\\lim_{x \\to \\infty} \\frac{ax^n + \\ldots}{bx^n + \\ldots} = \\frac{a}{b}"
          }
        ],
        "misconceptions": [
          "$\\lim_{x \\to a} f(x) = f(a)$ tidak selalu benar — $f(a)$ bisa tidak terdefinisi, tapi limitnya tetap ada.",
          "Bentuk $\\frac{0}{0}$ bukan berarti hasilnya 0 atau tidak ada, melainkan 'tak tentu' yang perlu diselesaikan lebih lanjut."
        ],
        "tutorTip": "Hafal: Jika substitusi langsung memberi $\\frac{0}{0}$, itu sinyal untuk FAKTORKAN. Jika memberi $\\frac{k}{0}$ (k ≠ 0), limit adalah ±∞. Jika langsung memberikan angka, itu sudah jawaban!"
      },
      "questions": [
        {
          "id": "sma11-b4-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai dari $\\lim_{x \\to 2} (3x^2 - 2x + 1)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "8"
            },
            {
              "key": "B",
              "text": "5"
            },
            {
              "key": "C",
              "text": "9"
            },
            {
              "key": "D",
              "text": "11"
            }
          ],
          "correctAnswer": "C",
          "hint": "Substitusikan nilai $x$ yang dituju secara langsung ke fungsi karena penyebutnya tidak bernilai nol.",
          "bestSolution": "**Diketahui:** Fungsi $f(x) = 3x^2 - 2x + 1$ adalah polinomial yang kontinu untuk semua bilangan real.\n\n**Ditanya:** Nilai $\\lim_{x \\to 2} (3x^2 - 2x + 1)$.\n\n**Langkah Penyelesaian:**\n1. Karena $f(x)$ kontinu, limit dapat dihitung dengan substitusi langsung $x = 2$:\n$$\\lim_{x \\to 2} (3x^2 - 2x + 1) = 3(2)^2 - 2(2) + 1$$\n2. Hitung setiap suku:\n$$= 3(4) - 4 + 1 = 12 - 4 + 1 = 9$$\n\n**Jawaban:** $9$ (Opsi C)."
        },
        {
          "id": "sma11-b4-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai dari $\\lim_{x \\to 1} \\frac{x^2 - 1}{x - 1}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "0"
            },
            {
              "key": "B",
              "text": "1"
            },
            {
              "key": "C",
              "text": "tak tentu"
            },
            {
              "key": "D",
              "text": "2"
            }
          ],
          "correctAnswer": "D",
          "hint": "Faktorkan pembilang $x^2 - 1$ sebagai selisih dua kuadrat $(x - 1)(x + 1)$, lalu sederhanakan dengan penyebut.",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to 1} \\frac{x^2 - 1}{x - 1}$.\n\n**Langkah Penyelesaian:**\n1. Uji substitusi langsung $x = 1$:\n$$\\frac{1^2 - 1}{1 - 1} = \\frac{0}{0}\\quad\\text{(bentuk tak tentu)}$$\n2. Faktorkan pembilang, lalu batalkan faktor $(x - 1)$ karena $x \\neq 1$:\n$$\\frac{x^2 - 1}{x - 1} = \\frac{(x - 1)(x + 1)}{x - 1} = x + 1$$\n3. Hitung limit dengan substitusi $x = 1$:\n$$\\lim_{x \\to 1} (x + 1) = 1 + 1 = 2$$\n\n**Jawaban:** $2$ (Opsi D)."
        },
        {
          "id": "sma11-b4-3",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Nilai dari $\\lim_{x \\to 3} \\frac{x^2 - 5x + 6}{x - 3}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "−1"
            },
            {
              "key": "B",
              "text": "1"
            },
            {
              "key": "C",
              "text": "0"
            },
            {
              "key": "D",
              "text": "2"
            }
          ],
          "correctAnswer": "B",
          "hint": "Faktorkan pembilang bentuk kuadrat menjadi faktor linear yang memuat $(x - 3)$ sebelum mensubstitusikan limitnya.",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to 3} \\frac{x^2 - 5x + 6}{x - 3}$.\n\n**Langkah Penyelesaian:**\n1. Uji substitusi langsung $x = 3$:\n$$\\frac{3^2 - 5(3) + 6}{3 - 3} = \\frac{9 - 15 + 6}{0} = \\frac{0}{0}\\quad\\text{(bentuk tak tentu)}$$\n2. Faktorkan pembilang:\n$$x^2 - 5x + 6 = (x - 2)(x - 3)$$\n3. Batalkan faktor $(x - 3)$:\n$$\\lim_{x \\to 3} \\frac{(x - 2)(x - 3)}{x - 3} = \\lim_{x \\to 3} (x - 2) = 3 - 2 = 1$$\n\n**Jawaban:** $1$ (Opsi B)."
        },
        {
          "id": "sma11-b4-4",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Nilai dari $\\lim_{x \\to \\infty} \\frac{2x^2 + 3x}{x^2 - 1}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "3"
            },
            {
              "key": "B",
              "text": "2"
            },
            {
              "key": "C",
              "text": "0"
            },
            {
              "key": "D",
              "text": "$\\infty$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan sifat limit tak hingga untuk fungsi rasional dengan membandingkan derajat pembilang dan penyebut.",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to \\infty} \\frac{2x^2 + 3x}{x^2 - 1}$.\n\n**Konsep:** Untuk limit di tak hingga fungsi rasional, jika derajat pembilang sama dengan derajat penyebut, limitnya adalah rasio koefisien suku berderajat tertinggi.\n\n**Langkah Penyelesaian:**\n1. Derajat pembilang $=$ derajat penyebut $= 2$, sehingga bagi pembilang dan penyebut dengan $x^2$:\n$$\\lim_{x \\to \\infty} \\frac{2 + \\frac{3}{x}}{1 - \\frac{1}{x^2}}$$\n2. Karena $\\frac{3}{x} \\to 0$ dan $\\frac{1}{x^2} \\to 0$ saat $x \\to \\infty$:\n$$= \\frac{2 + 0}{1 - 0} = \\frac{2}{1} = 2$$\n\n**Jawaban:** $2$ (Opsi B)."
        },
        {
          "id": "sma11-b4-5",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Nilai dari $\\lim_{x \\to \\infty} \\frac{4x + 1}{x^2 + 3}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "4"
            },
            {
              "key": "B",
              "text": "$\\infty$"
            },
            {
              "key": "C",
              "text": "0"
            },
            {
              "key": "D",
              "text": "1"
            }
          ],
          "correctAnswer": "C",
          "hint": "Perhatikan bahwa derajat pembilang (1) lebih kecil dari derajat penyebut (2) pada limit tak hingga.",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to \\infty} \\frac{4x + 1}{x^2 + 3}$.\n\n**Konsep:** Jika derajat pembilang lebih kecil daripada derajat penyebut, limit di tak hingga sama dengan $0$.\n\n**Langkah Penyelesaian:**\n1. Derajat pembilang $1$ dan derajat penyebut $2$, sehingga bagi keduanya dengan $x^2$:\n$$\\lim_{x \\to \\infty} \\frac{\\frac{4}{x} + \\frac{1}{x^2}}{1 + \\frac{3}{x^2}}$$\n2. Saat $x \\to \\infty$, semua suku berpenyebut $x$ atau $x^2$ menuju $0$:\n$$= \\frac{0 + 0}{1 + 0} = 0$$\n\n**Jawaban:** $0$ (Opsi C)."
        },
        {
          "id": "sma11-b4-6",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Nilai dari $\\lim_{x \\to 0} \\frac{x^2 + 3x}{x}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "3"
            },
            {
              "key": "B",
              "text": "0"
            },
            {
              "key": "C",
              "text": "1"
            },
            {
              "key": "D",
              "text": "tak terdefinisi"
            }
          ],
          "correctAnswer": "A",
          "hint": "Sederhanakan bentuk aljabar dengan mengeluarkan faktor x dari pembilang.",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to 0} \\frac{x^2 + 3x}{x}$.\n\n**Langkah Penyelesaian:**\n1. Substitusi langsung menghasilkan $\\frac{0}{0}$, sehingga faktorkan pembilang:\n$$x^2 + 3x = x(x + 3)$$\n2. Batalkan faktor $x$ (berlaku untuk $x \\neq 0$ di sekitar $0$):\n$$\\lim_{x \\to 0} \\frac{x(x + 3)}{x} = \\lim_{x \\to 0} (x + 3)$$\n3. Substitusikan $x = 0$:\n$$0 + 3 = 3$$\n\n**Jawaban:** $3$ (Opsi A)."
        },
        {
          "id": "sma11-b4-7",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Nilai dari $\\lim_{x \\to 2} \\frac{x^3 - 8}{x^2 - 4}$ adalah...",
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
              "text": "6"
            },
            {
              "key": "D",
              "text": "3"
            }
          ],
          "correctAnswer": "D",
          "hint": "Faktorkan $x^3 - 8$ menggunakan selisih kubus dan $x^2 - 4$ menggunakan selisih dua kuadrat agar faktor $(x - 2)$ dapat dicoret.",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to 2} \\frac{x^3 - 8}{x^2 - 4}$.\n\n**Langkah Penyelesaian:**\n1. Substitusi $x = 2$ menghasilkan $\\frac{0}{0}$, sehingga faktorkan pembilang dan penyebut:\n$$x^3 - 8 = (x - 2)(x^2 + 2x + 4)$$\n$$x^2 - 4 = (x - 2)(x + 2)$$\n2. Batalkan faktor $(x - 2)$:\n$$\\lim_{x \\to 2} \\frac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 2)} = \\lim_{x \\to 2} \\frac{x^2 + 2x + 4}{x + 2}$$\n3. Substitusikan $x = 2$:\n$$\\frac{2^2 + 2(2) + 4}{2 + 2} = \\frac{4 + 4 + 4}{4} = \\frac{12}{4} = 3$$\n\n**Jawaban:** $3$ (Opsi D)."
        },
        {
          "id": "sma11-b4-8",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Jika $\\lim_{x \\to 3} \\frac{x^2 + ax - 12}{x - 3} = 7$, nilai $a$ adalah...",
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
              "text": "1"
            },
            {
              "key": "D",
              "text": "4"
            }
          ],
          "correctAnswer": "C",
          "hint": "Agar limit bentuk pecahan yang penyebutnya nol bernilai berhingga, substitusi $x = 3$ ke pembilang harus bernilai nol.",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to 3} \\frac{x^2 + ax - 12}{x - 3} = 7$.\n\n**Ditanya:** Nilai $a$.\n\n**Langkah Penyelesaian:**\n1. Saat $x \\to 3$, penyebut $x - 3 \\to 0$. Agar limitnya berhingga, pembilang juga harus menuju $0$ di $x = 3$:\n$$3^2 + a(3) - 12 = 0 \\implies 9 + 3a - 12 = 0 \\implies 3a = 3 \\implies a = 1$$\n2. Substitusikan $a = 1$ untuk memeriksa:\n$$\\frac{x^2 + x - 12}{x - 3} = \\frac{(x - 3)(x + 4)}{x - 3} = x + 4$$\n3. Hitung limitnya:\n$$\\lim_{x \\to 3} (x + 4) = 7\\quad\\text{(sesuai soal)}$$\n\n**Jawaban:** $a = 1$ (Opsi C)."
        },
        {
          "id": "sma11-b4-9",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Nilai dari $\\lim_{x \\to \\infty} \\frac{3x^3 - x}{2x^3 + 5}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\dfrac{3}{2}$"
            },
            {
              "key": "B",
              "text": "0"
            },
            {
              "key": "C",
              "text": "3"
            },
            {
              "key": "D",
              "text": "$\\infty$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Bandingkan pangkat tertinggi pembilang dan penyebut untuk limit fungsi rasional di tak hingga.",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to \\infty} \\frac{3x^3 - x}{2x^3 + 5}$.\n\n**Konsep:** Jika derajat pembilang sama dengan derajat penyebut, limit di tak hingga adalah rasio koefisien suku berderajat tertinggi.\n\n**Langkah Penyelesaian:**\n1. Derajat pembilang dan penyebut sama-sama $3$.\n2. Bagi pembilang dan penyebut dengan $x^3$:\n$$\\lim_{x \\to \\infty} \\frac{3 - \\frac{1}{x^2}}{2 + \\frac{5}{x^3}} = \\frac{3 - 0}{2 + 0} = \\frac{3}{2}$$\n\n**Jawaban:** $\\frac{3}{2}$ (Opsi A)."
        },
        {
          "id": "sma11-b4-10",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Nilai dari $\\lim_{x \\to -1} \\frac{x^2 + 3x + 2}{x + 1}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "−1"
            },
            {
              "key": "B",
              "text": "0"
            },
            {
              "key": "C",
              "text": "2"
            },
            {
              "key": "D",
              "text": "1"
            }
          ],
          "correctAnswer": "D",
          "hint": "Faktorkan bentuk kuadrat di pembilang untuk mencoret faktor (x+1).",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to -1} \\frac{x^2 + 3x + 2}{x + 1}$.\n\n**Langkah Penyelesaian:**\n1. Substitusi $x = -1$ menghasilkan $\\frac{0}{0}$, sehingga faktorkan pembilang:\n$$x^2 + 3x + 2 = (x + 1)(x + 2)$$\n2. Batalkan faktor $(x + 1)$:\n$$\\lim_{x \\to -1} \\frac{(x + 1)(x + 2)}{x + 1} = \\lim_{x \\to -1} (x + 2)$$\n3. Substitusikan $x = -1$:\n$$-1 + 2 = 1$$\n\n**Jawaban:** $1$ (Opsi D)."
        },
        {
          "id": "sma11-b4-11",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai dari $\\lim_{x \\to 4} \\frac{x^2 - 16}{x - 4}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "4"
            },
            {
              "key": "B",
              "text": "16"
            },
            {
              "key": "C",
              "text": "8"
            },
            {
              "key": "D",
              "text": "0"
            }
          ],
          "correctAnswer": "C",
          "hint": "Faktorkan pembilang sebagai selisih dua kuadrat $(a^2 - b^2)$ lalu sederhanakan dengan penyebut.",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to 4} \\frac{x^2 - 16}{x - 4}$.\n\n**Langkah Penyelesaian:**\n1. Substitusi $x = 4$ menghasilkan $\\frac{0}{0}$, lalu faktorkan pembilang sebagai selisih kuadrat:\n$$x^2 - 16 = (x - 4)(x + 4)$$\n2. Batalkan faktor $(x - 4)$:\n$$\\lim_{x \\to 4} \\frac{(x - 4)(x + 4)}{x - 4} = \\lim_{x \\to 4} (x + 4)$$\n3. Substitusikan $x = 4$:\n$$4 + 4 = 8$$\n\n**Jawaban:** $8$ (Opsi C)."
        },
        {
          "id": "sma11-b4-12",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Nilai dari $\\lim_{x \\to \\infty} (\\sqrt{x^2 + 4x} - x)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "4"
            },
            {
              "key": "B",
              "text": "0"
            },
            {
              "key": "C",
              "text": "$\\infty$"
            },
            {
              "key": "D",
              "text": "2"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan dengan sekawannya: $(\\sqrt{x^2+4x} - x) \\times \\frac{\\sqrt{x^2+4x}+x}{\\sqrt{x^2+4x}+x}$.",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + 4x} - x\\right)$.\n\n**Konsep:** Untuk bentuk $\\sqrt{\\cdot} - \\sqrt{\\cdot}$, kalikan dengan akar sekawan agar bentuk tak tentu $\\infty - \\infty$ hilang.\n\n**Langkah Penyelesaian:**\n1. Kalikan dengan akar sekawan $\\frac{\\sqrt{x^2 + 4x} + x}{\\sqrt{x^2 + 4x} + x}$:\n$$\\lim_{x \\to \\infty} \\frac{(x^2 + 4x) - x^2}{\\sqrt{x^2 + 4x} + x} = \\lim_{x \\to \\infty} \\frac{4x}{\\sqrt{x^2 + 4x} + x}$$\n2. Bagi pembilang dan penyebut dengan $x$ (ingat $\\sqrt{x^2} = x$ untuk $x > 0$):\n$$\\lim_{x \\to \\infty} \\frac{4}{\\sqrt{1 + \\frac{4}{x}} + 1}$$\n3. Saat $x \\to \\infty$, $\\frac{4}{x} \\to 0$:\n$$= \\frac{4}{\\sqrt{1 + 0} + 1} = \\frac{4}{2} = 2$$\n\n**Jawaban:** $2$ (Opsi D)."
        },
        {
          "id": "sma11-b4-13",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Nilai dari $\\lim_{x \\to 5^+} \\frac{x^2 - 25}{x^2 - 10x + 25}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "0"
            },
            {
              "key": "B",
              "text": "$+\\infty$"
            },
            {
              "key": "C",
              "text": "1"
            },
            {
              "key": "D",
              "text": "5"
            }
          ],
          "correctAnswer": "B",
          "hint": "Faktorkan pembilang dan penyebutnya, lalu amati tanda pembilang dan penyebut saat $x$ mendekati $5$ dari arah kanan ($x > 5$).",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to 5^+} \\frac{x^2 - 25}{x^2 - 10x + 25}$.\n\n**Langkah Penyelesaian:**\n1. Faktorkan pembilang dan penyebut:\n$$x^2 - 25 = (x - 5)(x + 5), \\qquad x^2 - 10x + 25 = (x - 5)^2$$\n2. Sederhanakan untuk $x \\neq 5$:\n$$\\frac{(x - 5)(x + 5)}{(x - 5)^2} = \\frac{x + 5}{x - 5}$$\n3. Karena $x \\to 5^+$ (nilai $x > 5$), pembilang $x + 5 \\to 10$ dan penyebut $x - 5 \\to 0^+$. Bilangan positif dibagi bilangan positif yang sangat kecil menuju $+\\infty$.\n\n**Jawaban:** $+\\infty$ (Opsi B)."
        },
        {
          "id": "sma11-b4-14",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai dari $\\lim_{x \\to 2} \\frac{x^2 - 4}{2x - 4}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "1"
            },
            {
              "key": "B",
              "text": "4"
            },
            {
              "key": "C",
              "text": "$\\frac{1}{2}$"
            },
            {
              "key": "D",
              "text": "2"
            }
          ],
          "correctAnswer": "D",
          "hint": "Faktorkan pembilang dan keluarkan konstanta dari penyebut.",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to 2} \\frac{x^2 - 4}{2x - 4}$.\n\n**Langkah Penyelesaian:**\n1. Faktorkan pembilang dan penyebut:\n$$x^2 - 4 = (x - 2)(x + 2), \\qquad 2x - 4 = 2(x - 2)$$\n2. Batalkan faktor $(x - 2)$:\n$$\\lim_{x \\to 2} \\frac{(x - 2)(x + 2)}{2(x - 2)} = \\lim_{x \\to 2} \\frac{x + 2}{2}$$\n3. Substitusikan $x = 2$:\n$$\\frac{2 + 2}{2} = \\frac{4}{2} = 2$$\n\n**Jawaban:** $2$ (Opsi D)."
        },
        {
          "id": "sma11-b4-15",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Nilai dari $\\lim_{x \\to 1} \\frac{x^3 - 1}{x^2 - 1}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\dfrac{3}{2}$"
            },
            {
              "key": "B",
              "text": "1"
            },
            {
              "key": "C",
              "text": "3"
            },
            {
              "key": "D",
              "text": "$\\dfrac{1}{2}$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan pemfaktoran selisih kubus pada pembilang dan selisih kuadrat pada penyebut.",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to 1} \\frac{x^3 - 1}{x^2 - 1}$.\n\n**Langkah Penyelesaian:**\n1. Faktorkan pembilang (selisih kubik) dan penyebut (selisih kuadrat):\n$$x^3 - 1 = (x - 1)(x^2 + x + 1)$$\n$$x^2 - 1 = (x - 1)(x + 1)$$\n2. Batalkan faktor $(x - 1)$:\n$$\\lim_{x \\to 1} \\frac{(x - 1)(x^2 + x + 1)}{(x - 1)(x + 1)} = \\lim_{x \\to 1} \\frac{x^2 + x + 1}{x + 1}$$\n3. Substitusikan $x = 1$:\n$$\\frac{1^2 + 1 + 1}{1 + 1} = \\frac{3}{2}$$\n\n**Jawaban:** $\\frac{3}{2}$ (Opsi A)."
        },
        {
          "id": "sma11-b4-16",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Nilai dari $\\lim_{x \\to 0} \\frac{3x^2 - 2x}{x}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "0"
            },
            {
              "key": "B",
              "text": "3"
            },
            {
              "key": "C",
              "text": "−2"
            },
            {
              "key": "D",
              "text": "1"
            }
          ],
          "correctAnswer": "C",
          "hint": "Sederhanakan bentuk pecahan dengan membagi pembilang dan penyebut dengan x.",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to 0} \\frac{3x^2 - 2x}{x}$.\n\n**Langkah Penyelesaian:**\n1. Faktorkan $x$ dari pembilang:\n$$\\frac{3x^2 - 2x}{x} = \\frac{x(3x - 2)}{x}$$\n2. Batalkan faktor $x$ untuk $x \\neq 0$:\n$$\\lim_{x \\to 0} (3x - 2)$$\n3. Substitusikan $x = 0$:\n$$3(0) - 2 = -2$$\n\n**Jawaban:** $-2$ (Opsi C)."
        },
        {
          "id": "sma11-b4-17",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Nilai dari $\\lim_{x \\to \\infty} \\frac{5x^2 - 3}{2x^2 + x - 1}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "5"
            },
            {
              "key": "B",
              "text": "$\\dfrac{5}{2}$"
            },
            {
              "key": "C",
              "text": "0"
            },
            {
              "key": "D",
              "text": "$\\infty$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Bandingkan koefisien suku derajat tertinggi pada pembilang dan penyebut.",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to \\infty} \\frac{5x^2 - 3}{2x^2 + x - 1}$.\n\n**Konsep:** Jika derajat pembilang sama dengan derajat penyebut, limit di tak hingga adalah rasio koefisien suku berderajat tertinggi.\n\n**Langkah Penyelesaian:**\n1. Derajat pembilang dan penyebut sama-sama $2$.\n2. Bagi pembilang dan penyebut dengan $x^2$:\n$$\\lim_{x \\to \\infty} \\frac{5 - \\frac{3}{x^2}}{2 + \\frac{1}{x} - \\frac{1}{x^2}} = \\frac{5 - 0}{2 + 0 - 0} = \\frac{5}{2}$$\n\n**Jawaban:** $\\frac{5}{2}$ (Opsi B)."
        },
        {
          "id": "sma11-b4-18",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai dari $\\lim_{x \\to 0} \\frac{x^3 + x^2}{x}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "1"
            },
            {
              "key": "B",
              "text": "0"
            },
            {
              "key": "C",
              "text": "2"
            },
            {
              "key": "D",
              "text": "tidak ada"
            }
          ],
          "correctAnswer": "B",
          "hint": "Faktorkan pangkat terendah $x$ pada pembilang lalu coret dengan penyebut sebelum mensubstitusikan limit.",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to 0} \\frac{x^3 + x^2}{x}$.\n\n**Langkah Penyelesaian:**\n1. Faktorkan $x^2$ dari pembilang:\n$$\\frac{x^3 + x^2}{x} = \\frac{x^2(x + 1)}{x} = x(x + 1)$$\n2. Hitung limit dengan substitusi $x = 0$:\n$$\\lim_{x \\to 0} x(x + 1) = 0(0 + 1) = 0$$\n\n**Jawaban:** $0$ (Opsi B)."
        },
        {
          "id": "sma11-b4-19",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Jika $f(x) = \\frac{x^2 - 9}{x - 3}$ untuk $x \\neq 3$ dan $f(3) = k$, agar $f$ kontinu di $x = 3$, nilai $k$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "6"
            },
            {
              "key": "B",
              "text": "3"
            },
            {
              "key": "C",
              "text": "9"
            },
            {
              "key": "D",
              "text": "0"
            }
          ],
          "correctAnswer": "A",
          "hint": "Terapkan syarat kekontinuan di titik $x = 3$: nilai fungsi $f(3)$ harus sama dengan nilai limit kiri dan limit kanannya.",
          "bestSolution": "**Diketahui:** $f(x) = \\frac{x^2 - 9}{x - 3}$ untuk $x \\neq 3$ dan $f(3) = k$.\n\n**Konsep:** Agar $f$ kontinu di $x = 3$, harus berlaku $\\lim_{x \\to 3} f(x) = f(3)$.\n\n**Langkah Penyelesaian:**\n1. Hitung limit fungsi saat $x \\to 3$:\n$$\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3} = \\lim_{x \\to 3} \\frac{(x - 3)(x + 3)}{x - 3} = \\lim_{x \\to 3} (x + 3) = 6$$\n2. Karena syarat kontinu adalah $f(3) = \\lim_{x \\to 3} f(x)$, maka $k = 6$.\n\n**Jawaban:** $k = 6$ (Opsi A)."
        },
        {
          "id": "sma11-b4-20",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Nilai dari $\\lim_{x \\to 2} \\frac{x^2 - 4x + 4}{x^2 - 4}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "0"
            },
            {
              "key": "B",
              "text": "1"
            },
            {
              "key": "C",
              "text": "$\\infty$"
            },
            {
              "key": "D",
              "text": "$\\dfrac{1}{4}$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Faktorkan pembilang dan penyebut kuadrat untuk mencoret faktor pembuat nol $(x - 2)$.",
          "bestSolution": "**Diketahui:** $\\lim_{x \\to 2} \\frac{x^2 - 4x + 4}{x^2 - 4}$.\n\n**Langkah Penyelesaian:**\n1. Faktorkan pembilang dan penyebut:\n$$x^2 - 4x + 4 = (x - 2)^2, \\qquad x^2 - 4 = (x - 2)(x + 2)$$\n2. Batalkan satu faktor $(x - 2)$:\n$$\\lim_{x \\to 2} \\frac{(x - 2)^2}{(x - 2)(x + 2)} = \\lim_{x \\to 2} \\frac{x - 2}{x + 2}$$\n3. Substitusikan $x = 2$:\n$$\\frac{2 - 2}{2 + 2} = \\frac{0}{4} = 0$$\n\n**Jawaban:** $0$ (Opsi A)."
        }
      ]
    },
    {
      "id": "sma11-bab5-turunan",
      "title": "Bab 5: Turunan Fungsi Aljabar dan Aplikasinya",
      "track": "LANJUT",
      "trackLabel": "Matematika Tingkat Lanjut (Pilihan)",
      "summary": {
        "overview": "Turunan fungsi adalah salah satu konsep terpenting dalam matematika modern dan menjadi bahasa utama ilmu fisika, teknik, ekonomi, dan biologi. Secara intuitif, turunan mengukur laju perubahan suatu kuantitas terhadap kuantitas lain. Kecepatan adalah turunan posisi terhadap waktu; akselerasi adalah turunan kecepatan; laju perubahan keuntungan suatu perusahaan adalah turunan fungsi keuntungan terhadap jumlah produksi.\n\nDalam bab ini, siswa mempelajari definisi turunan melalui konsep limit, aturan-aturan diferensiasi praktis (aturan pangkat, aturan perkalian, aturan pembagian), serta penerapan turunan untuk menentukan titik stasioner, nilai ekstrem (maksimum dan minimum), interval naik/turun fungsi, dan pemecahan masalah optimasi.",
        "coreConcepts": [
          "Definisi Turunan: $f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$. Juga dilambangkan $\\frac{dy}{dx}$, $y'$, atau $Df(x)$.",
          "Aturan Diferensiasi Dasar:\n- Konstanta: $\\frac{d}{dx}[c] = 0$\n- Pangkat: $\\frac{d}{dx}[x^n] = nx^{n-1}$\n- Penjumlahan: $[f+g]' = f' + g'$\n- Perkalian konstanta: $[cf]' = cf'$",
          "Aturan Perkalian (Product Rule): $[f \\cdot g]' = f'g + fg'$",
          "Aturan Pembagian (Quotient Rule): $\\left[\\frac{f}{g}\\right]' = \\frac{f'g - fg'}{g^2}$",
          "Titik Stasioner: Titik di mana $f'(x) = 0$. Jenisnya:\n- Titik maksimum lokal: $f'(x) = 0$ dan $f''(x) < 0$\n- Titik minimum lokal: $f'(x) = 0$ dan $f''(x) > 0$\n- Titik belok: $f''(x) = 0$",
          "Interval Naik/Turun: Fungsi naik di interval di mana $f'(x) > 0$, dan turun di mana $f'(x) < 0$."
        ],
        "workedExamples": [
          {
            "title": "Menentukan Turunan dan Titik Ekstrem",
            "problem": "Tentukan titik minimum dari fungsi $f(x) = x^3 - 3x^2 - 9x + 5$.",
            "solution": "Langkah 1: Cari turunan pertama:\n$$f'(x) = 3x^2 - 6x - 9$$\n\nLangkah 2: Tetapkan $f'(x) = 0$:\n$$3x^2 - 6x - 9 = 0 \\implies x^2 - 2x - 3 = 0 \\implies (x-3)(x+1) = 0$$\n$$x = 3 \\text{ atau } x = -1$$\n\nLangkah 3: Uji dengan turunan kedua $f''(x) = 6x - 6$:\n- Di $x = 3$: $f''(3) = 12 > 0$ → **minimum lokal**\n- Di $x = -1$: $f''(-1) = -12 < 0$ → maksimum lokal\n\nLangkah 4: Nilai minimum: $f(3) = 27 - 27 - 27 + 5 = -22$\nTitik minimum lokal berada di $(3, -22)$."
          },
          {
            "title": "Optimasi: Luas Maksimum",
            "problem": "Sebuah persegi panjang mempunyai keliling 40 cm. Tentukan dimensi agar luasnya maksimum.",
            "solution": "Langkah 1: Misalkan panjang $= p$ dan lebar $= l$. Keliling: $2(p + l) = 40 \\implies l = 20 - p$.\n\nLangkah 2: Fungsi luas: $L(p) = p \\cdot l = p(20 - p) = 20p - p^2$.\n\nLangkah 3: Turunkan dan tetapkan = 0:\n$$L'(p) = 20 - 2p = 0 \\implies p = 10$$\n$$L''(p) = -2 < 0 \\text{ (maksimum)}$$\n\nLangkah 4: $l = 20 - 10 = 10$, sehingga persegi panjang yang optimal adalah **persegi 10×10 cm** dengan luas **100 cm²**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Aturan Pangkat",
            "formula": "\\frac{d}{dx}[x^n] = nx^{n-1}"
          },
          {
            "label": "Aturan Perkalian",
            "formula": "(f \\cdot g)' = f'g + fg'"
          },
          {
            "label": "Aturan Pembagian",
            "formula": "\\left(\\frac{f}{g}\\right)' = \\frac{f'g - fg'}{g^2}"
          },
          {
            "label": "Titik Stasioner",
            "formula": "f'(x) = 0"
          }
        ],
        "misconceptions": [
          "Mengira $(f \\cdot g)' = f' \\cdot g'$. Ini salah! Gunakan aturan perkalian: $(f \\cdot g)' = f'g + fg'$.",
          "Salah menentukan jenis titik stasioner — selalu uji dengan turunan kedua atau analisis tanda $f'$."
        ],
        "tutorTip": "Hafal: Aturan pangkat sangat mudah — turunkan eksponen jadi koefisien, lalu kurangi eksponen dengan 1. Contoh: $(5x^4)' = 20x^3$."
      },
      "questions": [
        {
          "id": "sma11-b5-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Turunan dari $f(x) = 3x^4 - 2x^2 + 5$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$12x^3 - 4x + 5$"
            },
            {
              "key": "B",
              "text": "$3x^3 - 2x$"
            },
            {
              "key": "C",
              "text": "$12x^3 - 4x$"
            },
            {
              "key": "D",
              "text": "$12x^4 - 4x^2$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Terapkan aturan pangkat $\\frac{d}{dx}(ax^n) = a \\cdot nx^{n-1}$ pada setiap suku, dan ingat bahwa turunan konstanta adalah $0$.",
          "bestSolution": "**Diketahui:** $f(x) = 3x^4 - 2x^2 + 5$.\n\n**Ditanya:** Turunan pertama $f'(x)$.\n\n**Konsep:** Aturan pangkat: $\\frac{d}{dx}(ax^n) = anx^{n-1}$, dan turunan konstanta adalah $0$.\n\n**Langkah Penyelesaian:**\n1. Turunkan setiap suku satu per satu:\n$$\\frac{d}{dx}(3x^4) = 3 \\cdot 4x^3 = 12x^3$$\n$$\\frac{d}{dx}(-2x^2) = -2 \\cdot 2x = -4x$$\n$$\\frac{d}{dx}(5) = 0$$\n2. Gabungkan hasilnya:\n$$f'(x) = 12x^3 - 4x$$\n\n**Jawaban:** $f'(x) = 12x^3 - 4x$ (Opsi C)."
        },
        {
          "id": "sma11-b5-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Turunan dari $f(x) = (2x + 1)(x - 3)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$2x - 3$"
            },
            {
              "key": "B",
              "text": "$2$"
            },
            {
              "key": "C",
              "text": "$4x + 5$"
            },
            {
              "key": "D",
              "text": "$4x - 5$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Jabarkan terlebih dahulu perkalian kedua faktor menjadi bentuk polinomial kuadrat, atau gunakan aturan perkalian turunan $(u \\cdot v)' = u'v + uv'$.",
          "bestSolution": "**Diketahui:** $f(x) = (2x + 1)(x - 3)$.\n\n**Ditanya:** Turunan pertama $f'(x)$.\n\n**Langkah Penyelesaian:**\n1. Jabarkan perkalian kedua faktor terlebih dahulu:\n$$f(x) = 2x^2 - 6x + x - 3 = 2x^2 - 5x - 3$$\n2. Turunkan setiap suku dengan aturan pangkat:\n$$f'(x) = 4x - 5$$\n\n**Jawaban:** $f'(x) = 4x - 5$ (Opsi D)."
        },
        {
          "id": "sma11-b5-3",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Fungsi $f(x) = x^3 - 6x^2 + 9x + 1$ mencapai nilai maksimum lokal pada $x$ = ...",
          "options": [
            {
              "key": "A",
              "text": "3"
            },
            {
              "key": "B",
              "text": "2"
            },
            {
              "key": "C",
              "text": "1"
            },
            {
              "key": "D",
              "text": "0"
            }
          ],
          "correctAnswer": "C",
          "hint": "Cari titik stasioner dengan menyelesaikan $f'(x) = 0$, lalu gunakan uji turunan kedua ($f''(x) < 0$) atau uji tanda $f'(x)$ untuk menentukan nilai $x$ tempat maksimum lokal tercapai.",
          "bestSolution": "**Diketahui:** $f(x) = x^3 - 6x^2 + 9x + 1$.\n\n**Ditanya:** Nilai $x$ tempat fungsi mencapai maksimum lokal.\n\n**Langkah Penyelesaian:**\n1. Cari titik stasioner dengan $f'(x) = 0$:\n$$f'(x) = 3x^2 - 12x + 9 = 0$$\nBagi kedua ruas dengan 3, lalu faktorkan:\n$$x^2 - 4x + 3 = 0 \\implies (x - 1)(x - 3) = 0$$\nTitik stasionernya $x = 1$ atau $x = 3$.\n2. Gunakan uji turunan kedua:\n$$f''(x) = 6x - 12$$\n- $f''(1) = 6(1) - 12 = -6 < 0$ → maksimum lokal;\n- $f''(3) = 6(3) - 12 = 6 > 0$ → minimum lokal.\n\nJadi, maksimum lokal tercapai pada $x = 1$.\n\n**Jawaban:** $x = 1$ (Opsi C)."
        },
        {
          "id": "sma11-b5-4",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Nilai minimum dari fungsi $f(x) = x^2 - 6x + 11$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "2"
            },
            {
              "key": "B",
              "text": "11"
            },
            {
              "key": "C",
              "text": "3"
            },
            {
              "key": "D",
              "text": "0"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan absis titik stasioner dari syarat $f'(x) = 0$, kemudian substitusikan nilai $x$ tersebut kembali ke fungsi $f(x)$ untuk memperoleh nilai minimumnya.",
          "bestSolution": "**Diketahui:** $f(x) = x^2 - 6x + 11$.\n\n**Ditanya:** Nilai minimum fungsi.\n\n**Langkah Penyelesaian:**\n1. Cari titik stasioner dengan $f'(x) = 0$:\n$$f'(x) = 2x - 6 = 0 \\implies x = 3$$\n2. Karena $f''(x) = 2 > 0$, titik stasioner ini merupakan titik minimum.\n3. Substitusikan $x = 3$ ke fungsi semula:\n$$f(3) = 3^2 - 6(3) + 11 = 9 - 18 + 11 = 2$$\n\n**Jawaban:** $2$ (Opsi A)."
        },
        {
          "id": "sma11-b5-5",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Gradien garis singgung kurva $y = x^3 - 4x$ di titik $(2, 0)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "4"
            },
            {
              "key": "B",
              "text": "0"
            },
            {
              "key": "C",
              "text": "12"
            },
            {
              "key": "D",
              "text": "8"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gradien garis singgung kurva di suatu titik sama dengan nilai turunan pertama $y'$ pada absis ($x$) titik singgung tersebut.",
          "bestSolution": "**Diketahui:** Kurva $y = x^3 - 4x$ di titik $(2, 0)$.\n\n**Ditanya:** Gradien garis singgung di titik tersebut.\n\n**Konsep:** Gradien garis singgung di $x = x_1$ adalah $m = y'(x_1)$.\n\n**Langkah Penyelesaian:**\n1. Tentukan turunan pertama:\n$$y' = 3x^2 - 4$$\n2. Substitusikan absis titik singgung $x = 2$:\n$$y'(2) = 3(2)^2 - 4 = 12 - 4 = 8$$\n\n**Jawaban:** $m = 8$ (Opsi D)."
        },
        {
          "id": "sma11-b5-6",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Sebuah kotak tanpa tutup dibuat dari karton persegi berukuran 12 cm × 12 cm dengan memotong persegi kecil di setiap sudut. Volume maksimum kotak adalah...",
          "options": [
            {
              "key": "A",
              "text": "144 cm³"
            },
            {
              "key": "B",
              "text": "108 cm³"
            },
            {
              "key": "C",
              "text": "100 cm³"
            },
            {
              "key": "D",
              "text": "128 cm³"
            }
          ],
          "correctAnswer": "D",
          "hint": "Misalkan panjang sisi persegi yang dipotong di setiap sudut adalah $x$, susun fungsi volume $V(x) = \\text{panjang} \\times \\text{lebar} \\times \\text{tinggi}$, lalu tentukan nilai $x$ yang valid saat $V'(x) = 0$.",
          "bestSolution": "**Diketahui:** Karton persegi $12$ cm $\\times$ $12$ cm. Misalkan $x$ adalah panjang sisi persegi yang dipotong di setiap sudut.\n\n**Ditanya:** Volume maksimum kotak tanpa tutup.\n\n**Langkah Penyelesaian:**\n1. Setelah sudut dipotong dan dilipat, ukuran kotak adalah panjang $= 12 - 2x$, lebar $= 12 - 2x$, dan tinggi $= x$, dengan $0 < x < 6$.\n2. Susun fungsi volume:\n$$V(x) = x(12 - 2x)^2 = x(144 - 48x + 4x^2) = 144x - 48x^2 + 4x^3$$\n3. Cari titik stasioner:\n$$V'(x) = 144 - 96x + 12x^2 = 12(x^2 - 8x + 12) = 12(x - 2)(x - 6) = 0$$\nDiperoleh $x = 2$ atau $x = 6$. Nilai $x = 6$ tidak valid karena membuat panjang kotak $0$; jadi $x = 2$.\n4. Cek dengan turunan kedua:\n$$V''(x) = -96 + 24x \\implies V''(2) = -96 + 48 = -48 < 0\\quad\\text{(maksimum)}$$\n5. Hitung volume maksimum:\n$$V(2) = 2(12 - 2(2))^2 = 2(8)^2 = 2 \\times 64 = 128\\text{ cm}^3$$\n\n**Jawaban:** $128\\text{ cm}^3$ (Opsi D)."
        },
        {
          "id": "sma11-b5-7",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Turunan dari $f(x) = 5x^3 - 4x + 7$ di titik $x = 1$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "8"
            },
            {
              "key": "B",
              "text": "11"
            },
            {
              "key": "C",
              "text": "15"
            },
            {
              "key": "D",
              "text": "5"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan fungsi turunan pertama $f'(x)$ menggunakan aturan pangkat terlebih dahulu, lalu substitusikan nilai $x$ yang diminta ke dalam $f'(x)$.",
          "bestSolution": "**Diketahui:** $f(x) = 5x^3 - 4x + 7$.\n\n**Ditanya:** Nilai $f'(1)$.\n\n**Langkah Penyelesaian:**\n1. Tentukan turunan pertama dengan aturan pangkat:\n$$f'(x) = 5 \\cdot 3x^2 - 4 + 0 = 15x^2 - 4$$\n2. Substitusikan $x = 1$:\n$$f'(1) = 15(1)^2 - 4 = 15 - 4 = 11$$\n\n**Jawaban:** $11$ (Opsi B)."
        },
        {
          "id": "sma11-b5-8",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Fungsi $f(x) = 2x^3 - 3x^2 - 12x + 4$ turun (decreasing) pada interval...",
          "options": [
            {
              "key": "A",
              "text": "$-1 < x < 2$"
            },
            {
              "key": "B",
              "text": "$x < -1$ atau $x > 2$"
            },
            {
              "key": "C",
              "text": "$-2 < x < 1$"
            },
            {
              "key": "D",
              "text": "$x > 2$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Suatu fungsi turun pada interval di mana turunan pertamanya bernilai negatif ($f'(x) < 0$). Cari pembuat nol $f'(x)$ terlebih dahulu lalu lakukan uji tanda pada garis bilangan.",
          "bestSolution": "**Diketahui:** $f(x) = 2x^3 - 3x^2 - 12x + 4$.\n\n**Ditanya:** Interval tempat fungsi turun.\n\n**Konsep:** Fungsi turun saat $f'(x) < 0$.\n\n**Langkah Penyelesaian:**\n1. Tentukan turunan pertama dan faktorkan:\n$$f'(x) = 6x^2 - 6x - 12 = 6(x^2 - x - 2) = 6(x - 2)(x + 1)$$\n2. Pembuat nol: $x = -1$ dan $x = 2$. Karena koefisien $x^2$ positif pada $f'$, grafik $f'$ berupa parabola terbuka ke atas sehingga $f'(x) < 0$ di antara kedua akarnya, yaitu $-1 < x < 2$.\n\n**Jawaban:** $-1 < x < 2$ (Opsi A)."
        },
        {
          "id": "sma11-b5-9",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Turunan dari $f(x) = \\frac{x^2 + 1}{x - 1}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$2x$"
            },
            {
              "key": "B",
              "text": "$\\dfrac{x^2 - 2x - 1}{(x-1)^2}$"
            },
            {
              "key": "C",
              "text": "$\\dfrac{x^2+1}{(x-1)^2}$"
            },
            {
              "key": "D",
              "text": "$\\dfrac{2x(x-1)}{x^2+1}$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan aturan pembagian (quotient rule): untuk $f(x) = \\frac{u}{v}$, turunannya adalah $f'(x) = \\frac{u'v - uv'}{v^2}$.",
          "bestSolution": "**Diketahui:** $f(x) = \\frac{x^2 + 1}{x - 1}$.\n\n**Ditanya:** Turunan pertama $f'(x)$.\n\n**Konsep:** Aturan pembagian: jika $f = \\frac{u}{v}$, maka $f' = \\frac{u'v - uv'}{v^2}$.\n\n**Langkah Penyelesaian:**\n1. Misalkan $u = x^2 + 1$ dan $v = x - 1$, sehingga $u' = 2x$ dan $v' = 1$.\n2. Substitusikan ke aturan pembagian:\n$$f'(x) = \\frac{2x(x - 1) - (x^2 + 1)(1)}{(x - 1)^2}$$\n3. Jabarkan dan sederhanakan pembilang:\n$$f'(x) = \\frac{2x^2 - 2x - x^2 - 1}{(x - 1)^2} = \\frac{x^2 - 2x - 1}{(x - 1)^2}$$\n\n**Jawaban:** $f'(x) = \\frac{x^2 - 2x - 1}{(x - 1)^2}$ (Opsi B)."
        },
        {
          "id": "sma11-b5-10",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Turunan dari $f(x) = x^5 - 3x^3 + 2x$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$5x^4 - 3x^2 + 2$"
            },
            {
              "key": "B",
              "text": "$x^4 - x^2 + 1$"
            },
            {
              "key": "C",
              "text": "$5x^4 - 9x^3 + 2$"
            },
            {
              "key": "D",
              "text": "$5x^4 - 9x^2 + 2$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Terapkan aturan pangkat ke setiap suku secara terpisah.",
          "bestSolution": "**Diketahui:** $f(x) = x^5 - 3x^3 + 2x$.\n\n**Ditanya:** Turunan pertama $f'(x)$.\n\n**Langkah Penyelesaian:**\n1. Turunkan setiap suku dengan aturan pangkat:\n$$\\frac{d}{dx}(x^5) = 5x^4$$\n$$\\frac{d}{dx}(-3x^3) = -3 \\cdot 3x^2 = -9x^2$$\n$$\\frac{d}{dx}(2x) = 2$$\n2. Gabungkan hasilnya:\n$$f'(x) = 5x^4 - 9x^2 + 2$$\n\n**Jawaban:** $f'(x) = 5x^4 - 9x^2 + 2$ (Opsi D)."
        },
        {
          "id": "sma11-b5-11",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Persamaan garis singgung kurva $y = x^2 - 3x + 2$ di titik $(2, 0)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$y = 2x - 4$"
            },
            {
              "key": "B",
              "text": "$y = x + 2$"
            },
            {
              "key": "C",
              "text": "$y = x - 2$"
            },
            {
              "key": "D",
              "text": "$y = -x + 2$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tentukan gradien garis singgung $m = y'(x_1)$ di titik $(x_1, y_1)$, lalu gunakan rumus persamaan garis $y - y_1 = m(x - x_1)$.",
          "bestSolution": "**Diketahui:** Kurva $y = x^2 - 3x + 2$ di titik $(2, 0)$.\n\n**Ditanya:** Persamaan garis singgung.\n\n**Rumus:** $y - y_1 = m(x - x_1)$ dengan $m = y'(x_1)$.\n\n**Langkah Penyelesaian:**\n1. Tentukan gradien di $x = 2$:\n$$y' = 2x - 3 \\implies m = y'(2) = 2(2) - 3 = 1$$\n2. Substitusikan $m = 1$ dan titik $(2, 0)$ ke rumus garis singgung:\n$$y - 0 = 1(x - 2) \\implies y = x - 2$$\n\n**Jawaban:** $y = x - 2$ (Opsi C)."
        },
        {
          "id": "sma11-b5-12",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Suatu perusahaan memproduksi $x$ unit barang per hari dengan fungsi keuntungan $P(x) = -x^2 + 120x - 3000$ (dalam rupiah). Keuntungan maksimum yang dapat diraih per hari adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp600"
            },
            {
              "key": "B",
              "text": "Rp3.600"
            },
            {
              "key": "C",
              "text": "Rp1.200"
            },
            {
              "key": "D",
              "text": "Rp9.000"
            }
          ],
          "correctAnswer": "A",
          "hint": "Cari jumlah produksi optimal $x$ dengan menyelesaikan syarat stasioner $P'(x) = 0$, lalu substitusikan nilai $x$ tersebut ke dalam fungsi $P(x)$.",
          "bestSolution": "**Diketahui:** Fungsi keuntungan $P(x) = -x^2 + 120x - 3000$.\n\n**Ditanya:** Keuntungan maksimum per hari.\n\n**Langkah Penyelesaian:**\n1. Cari jumlah produksi yang membuat keuntungan stasioner:\n$$P'(x) = -2x + 120 = 0 \\implies x = 60$$\n2. Karena $P''(x) = -2 < 0$, $x = 60$ memberikan keuntungan maksimum.\n3. Substitusikan $x = 60$ ke fungsi keuntungan:\n$$P(60) = -(60)^2 + 120(60) - 3000 = -3600 + 7200 - 3000 = 600$$\n\n**Jawaban:** Rp600 (Opsi A)."
        },
        {
          "id": "sma11-b5-13",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Turunan pertama dari $f(x) = \\sqrt{x}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\sqrt{x}$"
            },
            {
              "key": "B",
              "text": "$\\dfrac{1}{2\\sqrt{x}}$"
            },
            {
              "key": "C",
              "text": "$2\\sqrt{x}$"
            },
            {
              "key": "D",
              "text": "$\\dfrac{1}{\\sqrt{x}}$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Ubah bentuk akar menjadi bilangan berpangkat pecahan, lalu terapkan aturan pangkat $\\frac{d}{dx}(x^n) = nx^{n-1}$ dan nyatakan kembali pangkat negatif ke bentuk akar di penyebut.",
          "bestSolution": "**Diketahui:** $f(x) = \\sqrt{x} = x^{\\frac{1}{2}}$.\n\n**Ditanya:** Turunan pertama $f'(x)$.\n\n**Langkah Penyelesaian:**\n1. Gunakan aturan pangkat $\\frac{d}{dx}(x^n) = nx^{n-1}$ dengan $n = \\frac{1}{2}$:\n$$f'(x) = \\frac{1}{2}x^{\\frac{1}{2} - 1} = \\frac{1}{2}x^{-\\frac{1}{2}}$$\n2. Ubah pangkat negatif menjadi bentuk akar:\n$$f'(x) = \\frac{1}{2\\sqrt{x}}$$\n\n**Jawaban:** $f'(x) = \\frac{1}{2\\sqrt{x}}$ (Opsi B)."
        },
        {
          "id": "sma11-b5-14",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Fungsi $f(x) = x^3 - 12x$ naik (increasing) pada interval...",
          "options": [
            {
              "key": "A",
              "text": "$-2 < x < 2$"
            },
            {
              "key": "B",
              "text": "$x < -2$ atau $x > 2$"
            },
            {
              "key": "C",
              "text": "$x > 2$"
            },
            {
              "key": "D",
              "text": "$x < 2$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Suatu fungsi naik pada interval di mana turunan pertamanya bernilai positif ($f'(x) > 0$). Faktorkan $f'(x)$ dan tentukan intervalnya dengan uji tanda.",
          "bestSolution": "**Diketahui:** $f(x) = x^3 - 12x$.\n\n**Ditanya:** Interval tempat fungsi naik.\n\n**Konsep:** Fungsi naik saat $f'(x) > 0$.\n\n**Langkah Penyelesaian:**\n1. Tentukan turunan pertama dan faktorkan:\n$$f'(x) = 3x^2 - 12 = 3(x^2 - 4) = 3(x - 2)(x + 2)$$\n2. Pembuat nol: $x = -2$ dan $x = 2$. Karena $f'$ adalah parabola terbuka ke atas, $f'(x) > 0$ di luar kedua akar, yaitu $x < -2$ atau $x > 2$.\n\n**Jawaban:** $x < -2$ atau $x > 2$ (Opsi B)."
        },
        {
          "id": "sma11-b5-15",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Nilai stasioner dari $f(x) = 2x^3 - 9x^2 + 12x - 3$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$f(1) = 2$ dan $f(2) = 1$"
            },
            {
              "key": "B",
              "text": "$f(1) = 1$ dan $f(2) = 2$"
            },
            {
              "key": "C",
              "text": "$f(0) = -3$ dan $f(3) = 6$"
            },
            {
              "key": "D",
              "text": "Tidak ada titik stasioner"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan terlebih dahulu nilai-nilai $x$ pembuat stasioner dengan syarat $f'(x) = 0$, kemudian substitusikan masing-masing nilai $x$ tersebut ke dalam $f(x)$ untuk mendapatkan nilai stasionernya.",
          "bestSolution": "**Diketahui:** $f(x) = 2x^3 - 9x^2 + 12x - 3$.\n\n**Ditanya:** Nilai-nilai stasioner fungsi.\n\n**Langkah Penyelesaian:**\n1. Cari absis titik stasioner dengan $f'(x) = 0$:\n$$f'(x) = 6x^2 - 18x + 12 = 6(x^2 - 3x + 2) = 6(x - 1)(x - 2) = 0$$\nDiperoleh $x = 1$ atau $x = 2$.\n2. Substitusikan masing-masing nilai $x$ ke fungsi:\n$$f(1) = 2(1)^3 - 9(1)^2 + 12(1) - 3 = 2 - 9 + 12 - 3 = 2$$\n$$f(2) = 2(2)^3 - 9(2)^2 + 12(2) - 3 = 16 - 36 + 24 - 3 = 1$$\n\n**Jawaban:** $f(1) = 2$ dan $f(2) = 1$ (Opsi A)."
        },
        {
          "id": "sma11-b5-16",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Jika $f(x) = x^3 + 2x^2 - 5x + 1$, maka $f'(2)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "11"
            },
            {
              "key": "B",
              "text": "15"
            },
            {
              "key": "C",
              "text": "7"
            },
            {
              "key": "D",
              "text": "3"
            }
          ],
          "correctAnswer": "B",
          "hint": "Cari rumus turunan pertama $f'(x)$ terlebih dahulu menggunakan aturan pangkat pada tiap suku, kemudian substitusikan nilai $x$ yang ditanyakan ke dalam $f'(x)$.",
          "bestSolution": "**Diketahui:** $f(x) = x^3 + 2x^2 - 5x + 1$.\n\n**Ditanya:** Nilai $f'(2)$.\n\n**Langkah Penyelesaian:**\n1. Tentukan turunan pertama:\n$$f'(x) = 3x^2 + 4x - 5$$\n2. Substitusikan $x = 2$:\n$$f'(2) = 3(2)^2 + 4(2) - 5 = 12 + 8 - 5 = 15$$\n\n**Jawaban:** $15$ (Opsi B)."
        },
        {
          "id": "sma11-b5-17",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Sebuah peluru ditembakkan ke atas. Ketinggian peluru setelah $t$ detik adalah $h(t) = 80t - 5t^2$ meter. Ketinggian maksimum yang dicapai peluru adalah...",
          "options": [
            {
              "key": "A",
              "text": "320 m"
            },
            {
              "key": "B",
              "text": "160 m"
            },
            {
              "key": "C",
              "text": "400 m"
            },
            {
              "key": "D",
              "text": "80 m"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ketinggian maksimum tercapai saat laju perubahan ketinggian (kecepatan vertikal) bernilai nol, yaitu $h'(t) = 0$. Hitung waktu $t$ saat itu, lalu substitusikan ke $h(t)$.",
          "bestSolution": "**Diketahui:** Ketinggian peluru $h(t) = 80t - 5t^2$ meter.\n\n**Ditanya:** Ketinggian maksimum peluru.\n\n**Konsep:** Ketinggian maksimum terjadi saat kecepatan vertikal (turunan ketinggian) sama dengan nol.\n\n**Langkah Penyelesaian:**\n1. Tentukan kecepatan sebagai turunan $h(t)$:\n$$h'(t) = 80 - 10t$$\n2. Syarat maksimum $h'(t) = 0$:\n$$80 - 10t = 0 \\implies t = 8\\text{ detik}$$\nKarena $h''(t) = -10 < 0$, waktu ini memang menghasilkan ketinggian maksimum.\n3. Substitusikan $t = 8$ ke $h(t)$:\n$$h(8) = 80(8) - 5(8)^2 = 640 - 320 = 320\\text{ m}$$\n\n**Jawaban:** $320$ m (Opsi A)."
        },
        {
          "id": "sma11-b5-18",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Jika $g(x) = (x^2 + 1)(x - 2)$, maka $g'(x)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$2x(x-2)$"
            },
            {
              "key": "B",
              "text": "$x^2 + 1$"
            },
            {
              "key": "C",
              "text": "$3x^2 - 4x + 2$"
            },
            {
              "key": "D",
              "text": "$3x^2 - 4x + 1$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan aturan perkalian turunan $(u \\cdot v)' = u'v + uv'$, atau kalikan kedua faktor terlebih dahulu menjadi bentuk polinomial sebelum diturunkan.",
          "bestSolution": "**Diketahui:** $g(x) = (x^2 + 1)(x - 2)$.\n\n**Ditanya:** Turunan pertama $g'(x)$.\n\n**Langkah Penyelesaian:**\n1. Jabarkan perkalian terlebih dahulu:\n$$g(x) = x^3 - 2x^2 + x - 2$$\n2. Turunkan setiap suku dengan aturan pangkat:\n$$g'(x) = 3x^2 - 4x + 1$$\n\n**Jawaban:** $g'(x) = 3x^2 - 4x + 1$ (Opsi D)."
        },
        {
          "id": "sma11-b5-19",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Turunan kedua dari $f(x) = x^4 - 2x^3 + x^2$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$4x^3 - 6x^2 + 2x$"
            },
            {
              "key": "B",
              "text": "$12x - 12$"
            },
            {
              "key": "C",
              "text": "$12x^2 - 12x + 2$"
            },
            {
              "key": "D",
              "text": "$24x - 12$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tentukan turunan pertama $f'(x)$ menggunakan aturan pangkat, kemudian turunkan sekali lagi hasil tersebut untuk memperoleh turunan kedua $f''(x)$.",
          "bestSolution": "**Diketahui:** $f(x) = x^4 - 2x^3 + x^2$.\n\n**Ditanya:** Turunan kedua $f''(x)$.\n\n**Langkah Penyelesaian:**\n1. Tentukan turunan pertama:\n$$f'(x) = 4x^3 - 6x^2 + 2x$$\n2. Turunkan sekali lagi untuk memperoleh turunan kedua:\n$$f''(x) = 12x^2 - 12x + 2$$\n\n**Jawaban:** $f''(x) = 12x^2 - 12x + 2$ (Opsi C)."
        },
        {
          "id": "sma11-b5-20",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Titik belok (inflection point) dari $f(x) = x^3 - 6x^2 + 12x - 8$ berada di $x$ = ...",
          "options": [
            {
              "key": "A",
              "text": "1"
            },
            {
              "key": "B",
              "text": "3"
            },
            {
              "key": "C",
              "text": "2"
            },
            {
              "key": "D",
              "text": "0"
            }
          ],
          "correctAnswer": "C",
          "hint": "Titik belok suatu fungsi terjadi pada nilai $x$ di mana turunan kedua $f''(x) = 0$ dan terjadi perubahan kecekungan (tanda $f''(x)$ berubah).",
          "bestSolution": "**Diketahui:** $f(x) = x^3 - 6x^2 + 12x - 8$.\n\n**Ditanya:** Absis titik belok.\n\n**Konsep:** Titik belok terjadi saat $f''(x) = 0$ dan tanda $f''(x)$ berubah di sekitar nilai tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan turunan pertama dan kedua:\n$$f'(x) = 3x^2 - 12x + 12$$\n$$f''(x) = 6x - 12$$\n2. Syarat titik belok $f''(x) = 0$:\n$$6x - 12 = 0 \\implies x = 2$$\n3. Periksa perubahan tanda: untuk $x < 2$, $f''(x) < 0$ (cekung ke bawah); untuk $x > 2$, $f''(x) > 0$ (cekung ke atas). Jadi, benar terjadi perubahan kecekungan di $x = 2$.\n\n**Jawaban:** $x = 2$ (Opsi C)."
        }
      ]
    },
    {
      "id": "sma11-bab6-integral",
      "title": "Bab 6: Integral Tak Tentu dan Tentu Fungsi Aljabar",
      "track": "LANJUT",
      "trackLabel": "Matematika Tingkat Lanjut (Pilihan)",
      "summary": {
        "overview": "Integral adalah operasi invers dari turunan. Jika turunan mengurai fungsi posisi menjadi fungsi kecepatan, maka integral merangkai fungsi kecepatan kembali menjadi fungsi posisi. Integral digunakan untuk menghitung luas daerah di bawah kurva, volume benda putar, panjang busur, dan berbagai besaran fisika lainnya.\n\nAda dua jenis integral: **integral tak tentu** (antiderivatif, menghasilkan fungsi dengan konstanta $+C$) dan **integral tentu** (menghasilkan nilai numerik, dihitung menggunakan Teorema Fundamental Kalkulus $\\int_a^b f(x)\\,dx = F(b) - F(a)$).",
        "coreConcepts": [
          "Integral Tak Tentu: $\\int f(x)\\,dx = F(x) + C$, di mana $F'(x) = f(x)$ dan $C$ adalah konstanta integrasi sembarang.",
          "Aturan Integral Pangkat: $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ (untuk $n \\neq -1$)",
          "Sifat-sifat Integral:\n- $\\int [f(x) + g(x)]\\,dx = \\int f(x)\\,dx + \\int g(x)\\,dx$\n- $\\int cf(x)\\,dx = c\\int f(x)\\,dx$",
          "Integral Tentu: $\\int_a^b f(x)\\,dx = F(b) - F(a)$ (Teorema Fundamental Kalkulus). Hasilnya berupa bilangan konkret.",
          "Luas Daerah di bawah kurva $y=f(x)$ dari $x=a$ ke $x=b$ (di atas sumbu-$x$): $L = \\int_a^b f(x)\\,dx$. Jika kurva di bawah sumbu-$x$, ambil nilai absolutnya."
        ],
        "workedExamples": [
          {
            "title": "Integral Tak Tentu Polinomial",
            "problem": "Tentukan $\\int (3x^2 - 4x + 5)\\,dx$.",
            "solution": "Terapkan aturan pangkat ke setiap suku:\n$$\\int (3x^2 - 4x + 5)\\,dx = \\frac{3x^3}{3} - \\frac{4x^2}{2} + 5x + C = x^3 - 2x^2 + 5x + C$$"
          },
          {
            "title": "Integral Tentu dan Luas Daerah",
            "problem": "Hitung luas daerah yang dibatasi kurva $y = x^2 - 4$ dan sumbu-$x$ antara $x = -2$ dan $x = 2$.",
            "solution": "Di $[-2, 2]$, fungsi $y = x^2 - 4 \\leq 0$ (kurva di bawah sumbu-$x$).\n$$L = \\left|\\int_{-2}^{2} (x^2 - 4)\\,dx\\right| = \\left|\\left[\\frac{x^3}{3} - 4x\\right]_{-2}^{2}\\right|$$\n$$= \\left|\\left(\\frac{8}{3} - 8\\right) - \\left(\\frac{-8}{3} + 8\\right)\\right| = \\left|-\\frac{16}{3} - \\frac{16}{3}\\right| = \\frac{32}{3} \\text{ satuan luas}"
          }
        ],
        "keyFormulas": [
          {
            "label": "Integral Pangkat",
            "formula": "\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C"
          },
          {
            "label": "Integral Tentu (TFK)",
            "formula": "\\int_a^b f(x)\\,dx = F(b) - F(a)"
          },
          {
            "label": "Luas di bawah kurva",
            "formula": "L = \\int_a^b |f(x)|\\,dx"
          }
        ],
        "misconceptions": [
          "Lupa konstanta $+C$ pada integral tak tentu.",
          "Salah tanda ketika kurva berada di bawah sumbu-$x$ — selalu ambil nilai absolut dari hasil integral tentu untuk luas."
        ],
        "tutorTip": "Ingat: Integral adalah kebalikan dari turunan. Verifikasi jawabanmu dengan menurunkan hasil integrasimu — hasilnya harus kembali ke fungsi asal!"
      },
      "questions": [
        {
          "id": "sma11-b6-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Hasil dari $\\int (4x^3 - 2x + 3)\\,dx$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$12x^2 - 2 + C$"
            },
            {
              "key": "B",
              "text": "$x^4 - x^2 + C$"
            },
            {
              "key": "C",
              "text": "$x^4 - x^2 + 3x + C$"
            },
            {
              "key": "D",
              "text": "$4x^4 - 2x^2 + 3x + C$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus dasar integral tak tentu $\\int ax^n \\, dx = \\frac{a}{n+1} x^{n+1} + C$.",
          "bestSolution": "**Diketahui:** $\\int (4x^3 - 2x + 3)\\,dx$.\n\n**Konsep:** Aturan pangkat integral tak tentu: $\\int ax^n\\,dx = \\frac{a}{n+1}x^{n+1} + C$.\n\n**Langkah Penyelesaian:**\n1. Integralkan setiap suku satu per satu:\n$$\\int 4x^3\\,dx = \\frac{4}{3+1}x^{3+1} = x^4$$\n$$\\int (-2x)\\,dx = -\\frac{2}{1+1}x^{1+1} = -x^2$$\n$$\\int 3\\,dx = 3x$$\n2. Gabungkan hasil dan tambahkan konstanta integrasi $C$:\n$$x^4 - x^2 + 3x + C$$\n\n**Jawaban:** $x^4 - x^2 + 3x + C$ (Opsi C)."
        },
        {
          "id": "sma11-b6-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai dari $\\int_0^2 (2x + 1)\\,dx$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "4"
            },
            {
              "key": "B",
              "text": "8"
            },
            {
              "key": "C",
              "text": "2"
            },
            {
              "key": "D",
              "text": "6"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan Teorema Dasar Kalkulus: $\\int_a^b f(x)\\,dx = F(b) - F(a)$ dengan $F(x)$ adalah anti-turunan dari $f(x)$.",
          "bestSolution": "**Diketahui:** $\\int_0^2 (2x + 1)\\,dx$.\n\n**Konsep:** Teorema Dasar Kalkulus: $\\int_a^b f(x)\\,dx = F(b) - F(a)$ dengan $F'(x) = f(x)$.\n\n**Langkah Penyelesaian:**\n1. Tentukan anti-turunan:\n$$F(x) = \\int (2x + 1)\\,dx = x^2 + x$$\n2. Hitung nilai pada batas atas dan batas bawah:\n$$F(2) = 2^2 + 2 = 6$$\n$$F(0) = 0^2 + 0 = 0$$\n3. Kurangkan:\n$$\\int_0^2 (2x + 1)\\,dx = F(2) - F(0) = 6 - 0 = 6$$\n\n**Jawaban:** $6$ (Opsi D)."
        },
        {
          "id": "sma11-b6-3",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Hasil dari $\\int_1^3 (x^2 - 2x)\\,dx$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\dfrac{2}{3}$"
            },
            {
              "key": "B",
              "text": "4"
            },
            {
              "key": "C",
              "text": "0"
            },
            {
              "key": "D",
              "text": "$-\\dfrac{2}{3}$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan anti-turunan dari fungsi polinomial, lalu hitung nilai batas atas dikurang batas bawah.",
          "bestSolution": "**Diketahui:** $\\int_1^3 (x^2 - 2x)\\,dx$.\n\n**Langkah Penyelesaian:**\n1. Tentukan anti-turunan:\n$$F(x) = \\frac{x^3}{3} - x^2$$\n2. Hitung nilai pada batas atas $x = 3$:\n$$F(3) = \\frac{3^3}{3} - 3^2 = 9 - 9 = 0$$\n3. Hitung nilai pada batas bawah $x = 1$:\n$$F(1) = \\frac{1^3}{3} - 1^2 = \\frac{1}{3} - 1 = -\\frac{2}{3}$$\n4. Kurangkan nilai batas atas dengan batas bawah:\n$$F(3) - F(1) = 0 - \\left(-\\frac{2}{3}\\right) = \\frac{2}{3}$$\n\n**Jawaban:** $\\frac{2}{3}$ (Opsi A)."
        },
        {
          "id": "sma11-b6-4",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Hasil dari $\\int (6x^2 - 4x + 1)\\,dx$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$6x^3 - 4x^2 + x + C$"
            },
            {
              "key": "B",
              "text": "$12x - 4 + C$"
            },
            {
              "key": "C",
              "text": "$2x^3 - 2x^2 + C$"
            },
            {
              "key": "D",
              "text": "$2x^3 - 2x^2 + x + C$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Integralkan setiap suku pada polinomial menggunakan aturan pangkat untuk integral tak tentu.",
          "bestSolution": "**Diketahui:** $\\int (6x^2 - 4x + 1)\\,dx$.\n\n**Konsep:** $\\int ax^n\\,dx = \\frac{a}{n+1}x^{n+1} + C$.\n\n**Langkah Penyelesaian:**\n1. Integralkan setiap suku:\n$$\\int 6x^2\\,dx = \\frac{6}{3}x^3 = 2x^3$$\n$$\\int (-4x)\\,dx = -\\frac{4}{2}x^2 = -2x^2$$\n$$\\int 1\\,dx = x$$\n2. Gabungkan dan tambahkan $C$:\n$$2x^3 - 2x^2 + x + C$$\n\n**Jawaban:** $2x^3 - 2x^2 + x + C$ (Opsi D)."
        },
        {
          "id": "sma11-b6-5",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Nilai dari $\\int_0^3 x^2\\,dx$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "27"
            },
            {
              "key": "B",
              "text": "9"
            },
            {
              "key": "C",
              "text": "3"
            },
            {
              "key": "D",
              "text": "6"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus $\\int x^2 \\, dx = \\frac{1}{3}x^3$ dan substitusikan batas 0 sampai 3.",
          "bestSolution": "**Diketahui:** $\\int_0^3 x^2\\,dx$.\n\n**Langkah Penyelesaian:**\n1. Tentukan anti-turunan $x^2$:\n$$\\int x^2\\,dx = \\frac{x^3}{3}$$\n2. Evaluasi pada batas $0$ sampai $3$:\n$$\\left[\\frac{x^3}{3}\\right]_0^3 = \\frac{3^3}{3} - \\frac{0^3}{3} = \\frac{27}{3} - 0 = 9$$\n\n**Jawaban:** $9$ (Opsi B)."
        },
        {
          "id": "sma11-b6-6",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Luas daerah yang dibatasi kurva $y = x^2$ dan garis $y = x + 2$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\dfrac{9}{2}$ satuan luas"
            },
            {
              "key": "B",
              "text": "$3$ satuan luas"
            },
            {
              "key": "C",
              "text": "$6$ satuan luas"
            },
            {
              "key": "D",
              "text": "$\\dfrac{4}{3}$ satuan luas"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan titik potong kedua kurva sebagai batas integral, lalu hitung $\\int_{x_1}^{x_2} (y_{\\text{atas}} - y_{\\text{bawah}})\\,dx$.",
          "bestSolution": "**Diketahui:** Daerah dibatasi kurva $y = x^2$ dan garis $y = x + 2$.\n\n**Ditanya:** Luas daerah di antara kedua kurva.\n\n**Langkah Penyelesaian:**\n1. Cari titik potong kedua kurva:\n$$x^2 = x + 2 \\implies x^2 - x - 2 = 0 \\implies (x - 2)(x + 1) = 0$$\nBatasnya $x = -1$ dan $x = 2$.\n2. Pada interval tersebut garis $y = x + 2$ berada di atas parabola $y = x^2$ (misalnya di $x = 0$: $2 > 0$), sehingga:\n$$L = \\int_{-1}^{2} \\left[(x + 2) - x^2\\right] dx = \\left[\\frac{x^2}{2} + 2x - \\frac{x^3}{3}\\right]_{-1}^{2}$$\n3. Hitung nilai batas atas:\n$$F(2) = \\frac{4}{2} + 4 - \\frac{8}{3} = 6 - \\frac{8}{3} = \\frac{10}{3}$$\n4. Hitung nilai batas bawah:\n$$F(-1) = \\frac{1}{2} - 2 + \\frac{1}{3} = -\\frac{7}{6}$$\n5. Kurangkan:\n$$L = \\frac{10}{3} - \\left(-\\frac{7}{6}\\right) = \\frac{20}{6} + \\frac{7}{6} = \\frac{27}{6} = \\frac{9}{2}$$\n\n**Jawaban:** $\\frac{9}{2}$ satuan luas (Opsi A)."
        },
        {
          "id": "sma11-b6-7",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Jika $F'(x) = 3x^2 + 2x$ dan $F(0) = 5$, maka $F(1)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "7"
            },
            {
              "key": "B",
              "text": "5"
            },
            {
              "key": "C",
              "text": "8"
            },
            {
              "key": "D",
              "text": "10"
            }
          ],
          "correctAnswer": "A",
          "hint": "Integralkan $F'(x)$ untuk mendapatkan $F(x) + C$, lalu gunakan kondisi $F(0) = 5$ untuk menentukan nilai $C$.",
          "bestSolution": "**Diketahui:** $F'(x) = 3x^2 + 2x$ dan $F(0) = 5$.\n\n**Ditanya:** Nilai $F(1)$.\n\n**Langkah Penyelesaian:**\n1. Integralkan $F'(x)$ untuk memperoleh $F(x)$:\n$$F(x) = \\int (3x^2 + 2x)\\,dx = x^3 + x^2 + C$$\n2. Gunakan syarat awal $F(0) = 5$ untuk mencari $C$:\n$$F(0) = 0^3 + 0^2 + C = 5 \\implies C = 5$$\nJadi, $F(x) = x^3 + x^2 + 5$.\n3. Substitusikan $x = 1$:\n$$F(1) = 1^3 + 1^2 + 5 = 1 + 1 + 5 = 7$$\n\n**Jawaban:** $7$ (Opsi A)."
        },
        {
          "id": "sma11-b6-8",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Nilai dari $\\int_1^4 \\sqrt{x}\\,dx$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\dfrac{16}{3}$"
            },
            {
              "key": "B",
              "text": "$\\dfrac{14}{3}$"
            },
            {
              "key": "C",
              "text": "$2$"
            },
            {
              "key": "D",
              "text": "$\\dfrac{7}{3}$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Ubah bentuk akar menjadi pangkat pecahan $\\int x^{1/2} \\, dx$ sebelum mengintegralkan.",
          "bestSolution": "**Diketahui:** $\\int_1^4 \\sqrt{x}\\,dx$.\n\n**Langkah Penyelesaian:**\n1. Ubah bentuk akar menjadi pangkat pecahan: $\\sqrt{x} = x^{\\frac{1}{2}}$.\n2. Tentukan anti-turunan dengan aturan pangkat:\n$$\\int x^{\\frac{1}{2}}\\,dx = \\frac{x^{\\frac{3}{2}}}{\\frac{3}{2}} = \\frac{2}{3}x^{\\frac{3}{2}}$$\n3. Evaluasi pada batas $1$ sampai $4$:\n$$\\left[\\frac{2}{3}x^{\\frac{3}{2}}\\right]_1^4 = \\frac{2}{3}(4)^{\\frac{3}{2}} - \\frac{2}{3}(1)^{\\frac{3}{2}}$$\nKarena $4^{\\frac{3}{2}} = (\\sqrt{4})^3 = 2^3 = 8$:\n$$= \\frac{2}{3}(8) - \\frac{2}{3}(1) = \\frac{16}{3} - \\frac{2}{3} = \\frac{14}{3}$$\n\n**Jawaban:** $\\frac{14}{3}$ (Opsi B)."
        },
        {
          "id": "sma11-b6-9",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Nilai dari $\\int_0^1 (x^3 + x)\\,dx$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\dfrac{3}{4}$"
            },
            {
              "key": "B",
              "text": "1"
            },
            {
              "key": "C",
              "text": "$\\dfrac{1}{2}$"
            },
            {
              "key": "D",
              "text": "$\\dfrac{5}{4}$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Integralkan setiap suku $x^3$ dan $x$, lalu evaluasi pada batas 0 dan 1.",
          "bestSolution": "**Diketahui:** $\\int_0^1 (x^3 + x)\\,dx$.\n\n**Langkah Penyelesaian:**\n1. Tentukan anti-turunan setiap suku:\n$$\\int (x^3 + x)\\,dx = \\frac{x^4}{4} + \\frac{x^2}{2}$$\n2. Evaluasi pada batas $0$ sampai $1$:\n$$\\left[\\frac{x^4}{4} + \\frac{x^2}{2}\\right]_0^1 = \\left(\\frac{1}{4} + \\frac{1}{2}\\right) - 0 = \\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}$$\n\n**Jawaban:** $\\frac{3}{4}$ (Opsi A)."
        },
        {
          "id": "sma11-b6-10",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Luas daerah yang dibatasi oleh $y = 4 - x^2$ (di atas) dan sumbu-$x$ (di bawah) adalah...",
          "options": [
            {
              "key": "A",
              "text": "8 satuan luas"
            },
            {
              "key": "B",
              "text": "$\\dfrac{32}{3}$ satuan luas"
            },
            {
              "key": "C",
              "text": "16 satuan luas"
            },
            {
              "key": "D",
              "text": "$\\dfrac{16}{3}$ satuan luas"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan titik potong dengan sumbu-$x$ ($y = 0$) untuk mendapatkan batas integral dari $-2$ sampai $2$.",
          "bestSolution": "**Diketahui:** Daerah dibatasi parabola $y = 4 - x^2$ di atas dan sumbu-$x$ ($y = 0$) di bawah.\n\n**Ditanya:** Luas daerah.\n\n**Langkah Penyelesaian:**\n1. Cari titik potong dengan sumbu-$x$ dengan $y = 0$:\n$$4 - x^2 = 0 \\implies (2 - x)(2 + x) = 0 \\implies x = -2 \\text{ atau } x = 2$$\n2. Pada $-2 \\le x \\le 2$, kurva berada di atas sumbu-$x$, sehingga:\n$$L = \\int_{-2}^{2} (4 - x^2)\\,dx = \\left[4x - \\frac{x^3}{3}\\right]_{-2}^{2}$$\n3. Hitung nilai batas:\n$$F(2) = 8 - \\frac{8}{3} = \\frac{16}{3}, \\qquad F(-2) = -8 + \\frac{8}{3} = -\\frac{16}{3}$$\n4. Kurangkan:\n$$L = \\frac{16}{3} - \\left(-\\frac{16}{3}\\right) = \\frac{32}{3}$$\n\n**Jawaban:** $\\frac{32}{3}$ satuan luas (Opsi B)."
        },
        {
          "id": "sma11-b6-11",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "$\\int (5x^4 + 3x^2 - 7)\\,dx$ = ...",
          "options": [
            {
              "key": "A",
              "text": "$5x^5 + 3x^3 - 7x + C$"
            },
            {
              "key": "B",
              "text": "$20x^3 + 6x + C$"
            },
            {
              "key": "C",
              "text": "$x^5 + x^3 - 7x + C$"
            },
            {
              "key": "D",
              "text": "$x^5 + x^3 + C$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan aturan pangkat integral tak tentu suku demi suku.",
          "bestSolution": "**Diketahui:** $\\int (5x^4 + 3x^2 - 7)\\,dx$.\n\n**Langkah Penyelesaian:**\n1. Integralkan setiap suku dengan aturan $\\int ax^n\\,dx = \\frac{a}{n+1}x^{n+1} + C$:\n$$\\int 5x^4\\,dx = \\frac{5}{5}x^5 = x^5$$\n$$\\int 3x^2\\,dx = \\frac{3}{3}x^3 = x^3$$\n$$\\int (-7)\\,dx = -7x$$\n2. Gabungkan hasil dan tambahkan $C$:\n$$x^5 + x^3 - 7x + C$$\n\n**Jawaban:** $x^5 + x^3 - 7x + C$ (Opsi C)."
        },
        {
          "id": "sma11-b6-12",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Nilai dari $\\int_0^2 (x-1)^2\\,dx$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "0"
            },
            {
              "key": "B",
              "text": "2"
            },
            {
              "key": "C",
              "text": "$\\dfrac{4}{3}$"
            },
            {
              "key": "D",
              "text": "$\\dfrac{2}{3}$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Jabarkan bentuk $(x-1)^2$ terlebih dahulu menjadi bentuk polinomial sebelum diintegralkan.",
          "bestSolution": "**Diketahui:** $\\int_0^2 (x - 1)^2\\,dx$.\n\n**Langkah Penyelesaian:**\n1. Jabarkan bentuk kuadrat:\n$$(x - 1)^2 = x^2 - 2x + 1$$\n2. Tentukan anti-turunan:\n$$\\int (x^2 - 2x + 1)\\,dx = \\frac{x^3}{3} - x^2 + x$$\n3. Evaluasi pada batas $0$ sampai $2$:\n$$\\left[\\frac{x^3}{3} - x^2 + x\\right]_0^2 = \\left(\\frac{8}{3} - 4 + 2\\right) - 0 = \\frac{8}{3} - 2 = \\frac{8}{3} - \\frac{6}{3} = \\frac{2}{3}$$\n\n**Jawaban:** $\\frac{2}{3}$ (Opsi D)."
        },
        {
          "id": "sma11-b6-13",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Jika $\\int_1^k x\\,dx = \\frac{15}{2}$, nilai $k$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "3"
            },
            {
              "key": "B",
              "text": "5"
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
          "correctAnswer": "C",
          "hint": "Selesaikan persamaan integral $\\left[\\frac{1}{2}x^2\\right]_1^k = \\frac{15}{2}$ untuk mencari nilai $k$.",
          "bestSolution": "**Diketahui:** $\\int_1^k x\\,dx = \\frac{15}{2}$ dengan $k > 1$.\n\n**Ditanya:** Nilai $k$.\n\n**Langkah Penyelesaian:**\n1. Hitung integral tentu dalam $k$:\n$$\\int_1^k x\\,dx = \\left[\\frac{x^2}{2}\\right]_1^k = \\frac{k^2}{2} - \\frac{1}{2} = \\frac{k^2 - 1}{2}$$\n2. Samakan dengan nilai yang diketahui:\n$$\\frac{k^2 - 1}{2} = \\frac{15}{2} \\implies k^2 - 1 = 15 \\implies k^2 = 16$$\n3. Karena $k > 1$, ambil akar positif:\n$$k = 4$$\n\n**Jawaban:** $k = 4$ (Opsi C)."
        },
        {
          "id": "sma11-b6-14",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "$\\int 8x^7\\,dx$ = ...",
          "options": [
            {
              "key": "A",
              "text": "$56x^6 + C$"
            },
            {
              "key": "B",
              "text": "$x^8 + C$"
            },
            {
              "key": "C",
              "text": "$8x^8 + C$"
            },
            {
              "key": "D",
              "text": "$x^7 + C$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus integral pangkat $\\int ax^n \\, dx = \\frac{a}{n+1}x^{n+1} + C$.",
          "bestSolution": "**Diketahui:** $\\int 8x^7\\,dx$.\n\n**Langkah Penyelesaian:**\n1. Gunakan aturan $\\int ax^n\\,dx = \\frac{a}{n+1}x^{n+1} + C$ dengan $a = 8$ dan $n = 7$:\n$$\\int 8x^7\\,dx = \\frac{8}{7 + 1}x^{7 + 1} + C$$\n2. Sederhanakan:\n$$= \\frac{8}{8}x^8 + C = x^8 + C$$\n\n**Jawaban:** $x^8 + C$ (Opsi B)."
        },
        {
          "id": "sma11-b6-15",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Luas daerah yang diarsir antara $y = x^2 - 1$ dan $y = 3$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "8 satuan luas"
            },
            {
              "key": "B",
              "text": "$\\dfrac{16}{3}$ satuan luas"
            },
            {
              "key": "C",
              "text": "$\\dfrac{32}{3}$ satuan luas"
            },
            {
              "key": "D",
              "text": "12 satuan luas"
            }
          ],
          "correctAnswer": "C",
          "hint": "Hitung luas daerah menggunakan integral selisih fungsi atas dan bawah pada interval $[-2, 2]$.",
          "bestSolution": "**Diketahui:** Daerah di antara kurva $y = x^2 - 1$ dan garis $y = 3$.\n\n**Ditanya:** Luas daerah.\n\n**Langkah Penyelesaian:**\n1. Cari titik potong kedua kurva:\n$$x^2 - 1 = 3 \\implies x^2 = 4 \\implies x = -2\\text{ atau }x = 2$$\n2. Pada interval $-2 \\le x \\le 2$, garis $y = 3$ berada di atas kurva $y = x^2 - 1$, sehingga:\n$$L = \\int_{-2}^{2} \\left[3 - (x^2 - 1)\\right] dx = \\int_{-2}^{2} (4 - x^2)\\,dx$$\n3. Hitung integralnya:\n$$L = \\left[4x - \\frac{x^3}{3}\\right]_{-2}^{2} = \\left(8 - \\frac{8}{3}\\right) - \\left(-8 + \\frac{8}{3}\\right) = \\frac{16}{3} + \\frac{16}{3} = \\frac{32}{3}$$\n\n**Jawaban:** $\\frac{32}{3}$ satuan luas (Opsi C).",
          "visual": {
            "type": "cartesian-plot",
            "props": {
              "title": "Daerah di Antara Parabola y = x² - 1 dan Garis y = 3",
              "caption": "*Titik potong kurva terletak pada x = -2 dan x = 2",
              "xRange": [
                -4,
                4
              ],
              "yRange": [
                -2,
                5
              ],
              "points": [
                {
                  "x": -2,
                  "y": 3,
                  "label": "(-2, 3)",
                  "color": "blue"
                },
                {
                  "x": 2,
                  "y": 3,
                  "label": "(2, 3)",
                  "color": "blue"
                },
                {
                  "x": 0,
                  "y": -1,
                  "label": "(0, -1)",
                  "color": "amber"
                }
              ],
              "targetPoint": {
                "label": "Luas Arsiran = ?"
              }
            }
          }
        },
        {
          "id": "sma11-b6-16",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Nilai dari $\\int_2^5 (2x - 1)\\,dx$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "21"
            },
            {
              "key": "B",
              "text": "18"
            },
            {
              "key": "C",
              "text": "15"
            },
            {
              "key": "D",
              "text": "24"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan anti-turunan dari $2x - 1$ dan evaluasi pada batas 2 sampai 5.",
          "bestSolution": "**Diketahui:** $\\int_2^5 (2x - 1)\\,dx$.\n\n**Langkah Penyelesaian:**\n1. Tentukan anti-turunan:\n$$\\int (2x - 1)\\,dx = x^2 - x$$\n2. Evaluasi pada batas $2$ sampai $5$:\n$$\\left[x^2 - x\\right]_2^5 = (5^2 - 5) - (2^2 - 2)$$\n$$= (25 - 5) - (4 - 2) = 20 - 2 = 18$$\n\n**Jawaban:** $18$ (Opsi B)."
        },
        {
          "id": "sma11-b6-17",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "$\\int (x^{-2})\\,dx$ = ...",
          "options": [
            {
              "key": "A",
              "text": "$-x^{-1} + C$"
            },
            {
              "key": "B",
              "text": "$-2x^{-3} + C$"
            },
            {
              "key": "C",
              "text": "$x^{-3} + C$"
            },
            {
              "key": "D",
              "text": "$\\frac{x^{-1}}{-1} + C$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Nyatakan bentuk pecahan ke pangkat negatif $x^{-2}$, lalu integralkan dengan aturan pangkat $\\int x^n\\,dx = \\frac{1}{n + 1}x^{n + 1} + C$.",
          "bestSolution": "**Diketahui:** $\\int x^{-2}\\,dx$.\n\n**Langkah Penyelesaian:**\n1. Gunakan aturan pangkat $\\int x^n\\,dx = \\frac{1}{n+1}x^{n+1} + C$ dengan $n = -2$:\n$$\\int x^{-2}\\,dx = \\frac{x^{-2 + 1}}{-2 + 1} + C$$\n2. Sederhanakan:\n$$= \\frac{x^{-1}}{-1} + C = -x^{-1} + C$$\nBentuk ini juga sama dengan $-\\frac{1}{x} + C$.\n\n**Jawaban:** $-x^{-1} + C$ (Opsi A)."
        },
        {
          "id": "sma11-b6-18",
          "category": "Latihan",
          "difficulty": "Menengah",
          "question": "Nilai dari $\\int_0^2 3x^2\\,dx$ adalah...",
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
              "text": "8"
            },
            {
              "key": "D",
              "text": "4"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus dasar integral tentu untuk fungsi polinomial.",
          "bestSolution": "**Diketahui:** $\\int_0^2 3x^2\\,dx$.\n\n**Langkah Penyelesaian:**\n1. Tentukan anti-turunan:\n$$\\int 3x^2\\,dx = \\frac{3}{3}x^3 = x^3$$\n2. Evaluasi pada batas $0$ sampai $2$:\n$$\\left[x^3\\right]_0^2 = 2^3 - 0^3 = 8 - 0 = 8$$\n\n**Jawaban:** $8$ (Opsi C)."
        },
        {
          "id": "sma11-b6-19",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Jika $f(x) \\geq 0$ di $[a,b]$ dan $\\int_a^b f(x)\\,dx = 10$, $\\int_a^c f(x)\\,dx = 4$ (dengan $a < c < b$), maka $\\int_c^b f(x)\\,dx$ = ...",
          "options": [
            {
              "key": "A",
              "text": "14"
            },
            {
              "key": "B",
              "text": "4"
            },
            {
              "key": "C",
              "text": "40"
            },
            {
              "key": "D",
              "text": "6"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan sifat penjumlahan interval pada integral tentu: $\\int_a^b f(x)\\,dx = \\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx$.",
          "bestSolution": "**Diketahui:** $\\int_a^b f(x)\\,dx = 10$ dan $\\int_a^c f(x)\\,dx = 4$ dengan $a < c < b$.\n\n**Ditanya:** Nilai $\\int_c^b f(x)\\,dx$.\n\n**Konsep:** Sifat penjumlahan interval: $\\int_a^b f(x)\\,dx = \\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx$.\n\n**Langkah Penyelesaian:**\n1. Susun persamaan sesuai sifat interval:\n$$10 = 4 + \\int_c^b f(x)\\,dx$$\n2. Kurangi kedua ruas dengan 4:\n$$\\int_c^b f(x)\\,dx = 10 - 4 = 6$$\n\n**Jawaban:** $6$ (Opsi D)."
        },
        {
          "id": "sma11-b6-20",
          "category": "Tantangan",
          "difficulty": "Lanjut",
          "question": "Volume benda putar yang terbentuk saat daerah yang dibatasi $y = \\sqrt{x}$, $x = 4$, dan sumbu-$x$ diputar terhadap sumbu-$x$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$4\\pi$ satuan volume"
            },
            {
              "key": "B",
              "text": "$16\\pi$ satuan volume"
            },
            {
              "key": "C",
              "text": "$2\\pi$ satuan volume"
            },
            {
              "key": "D",
              "text": "$8\\pi$ satuan volume"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus volume benda putar mengelilingi sumbu-$x$: $V = \\pi \\int_a^b [y(x)]^2 \\, dx$.",
          "bestSolution": "**Diketahui:** Daerah dibatasi $y = \\sqrt{x}$, garis $x = 4$, dan sumbu-$x$, diputar $360^\\circ$ mengelilingi sumbu-$x$.\n\n**Ditanya:** Volume benda putar.\n\n**Rumus:** $V = \\pi \\int_a^b [y(x)]^2\\,dx$\n\n**Langkah Penyelesaian:**\n1. Batas integrasi dari $x = 0$ sampai $x = 4$, dan $[y(x)]^2 = (\\sqrt{x})^2 = x$.\n2. Substitusikan ke rumus volume:\n$$V = \\pi \\int_0^4 x\\,dx = \\pi \\left[\\frac{x^2}{2}\\right]_0^4$$\n3. Evaluasi:\n$$V = \\pi \\left(\\frac{4^2}{2} - 0\\right) = \\pi \\cdot 8 = 8\\pi$$\n\n**Jawaban:** $8\\pi$ satuan volume (Opsi D)."
        }
      ]
    }
  ]
};
