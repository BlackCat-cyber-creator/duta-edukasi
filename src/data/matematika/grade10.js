/**
 * Data Kurikulum Kelas 10 SMA
 */

export const grade10Data = {
  "grade": 10,
  "level": "SMA",
  "phase": "Fase E",
  "description": "Eksponen & Logaritma, Barisan & Deret, Vektor, Trigonometri, SPLTV & SPtLDV, Fungsi Kuadrat, Statistika, serta Peluang",
  "chapters": [
    {
      "id": "sma10-bab1-eksponen-logaritma",
      "title": "Bab 1: Eksponen dan Logaritma",
      "track": "wajib",
      "summary": {
        "overview": "Di alam semesta, banyak fenomena fisik dan hayati yang tidak berkembang secara perlahan dan konstan, melainkan melipatgandakan diri dengan laju yang luar biasa cepat. Pembelahan satu sel bakteri menjadi dua, empat, delapan, hingga jutaan sel hanya dalam hitungan jam, serta laju penyebaran infeksi virus dalam epidemiologi adalah contoh nyata dari Pertumbuhan Eksponensial. Sebaliknya, peluruhan isotop zat radioaktif dalam menentukan usia fosil purbakala (metode penanggalan karbon-14) atau penyusutan nilai efektivitas obat dalam plasma darah dimodelkan melalui Peluruhan Eksponensial.\n\nNamun, ketika angka-angka tersebut menjadi terlampau raksasa atau terlampau kerdil, para ilmuwan membutuhkan cara untuk menyederhanakan skala pengamatan. Skala gempa bumi Richter, derajat keasaman larutan kimia (pH), hingga intensitas kebisingan suara dalam desibel (dB) semuanya memanfaatkan konsep Logaritma. Logaritma adalah inversi alami dari perpangkatan eksponen yang mengubah relasi perkalian angka raksasa menjadi penjumlahan skala yang terukur.\n\nBab ini menuntun siswa menguasai hukum-hukum fundamental operasi eksponen rasional, teknik merasionalkan bentuk akar irasional menggunakan bentuk sekawan, serta sifat-sifat dasar dan manipulasi aljabar logaritma. Siswa juga dilatih memodelkan dan menyelesaikan problem kontekstual pertumbuhan dan peluruhan eksponensial secara analitis.",
        "coreConcepts": [
          "Sifat Eksponen Bulat & Rasional: Untuk basis real positif $a > 0$ berlaku hukum: $a^m \\cdot a^n = a^{m+n}$, $\\frac{a^m}{a^n} = a^{m-n}$, $(a^m)^n = a^{mn}$, $(ab)^n = a^n b^n$, dan bentuk pangkat pecahan $a^{m/n} = \\sqrt[n]{a^m}$. Definisi pangkat negatif dan nol: $a^{-n} = \\frac{1}{a^n}$ dan $a^0 = 1$ ($a \\neq 0$).",
          "Fungsi Eksponensial $f(x) = b \\cdot a^x$: Jika $a > 1$, fungsi merepresentasikan model PERTUMBUHAN eksponensial (seperti saldo tabungan bunga berbunga atau koloni mikroba). Jika $0 < a < 1$, fungsi memodelkan PELURUHAN eksponensial (seperti massa radioaktif atau penurunan efikasi obat).",
          "Merasionalkan Bentuk Akar: Menyederhanakan pecahan yang penyebutnya memuat bentuk akar tak rasional dengan mengalikan bentuk sekawan (conjugate):\n- Bentuk tunggal: $\\frac{a}{\\sqrt{b}} = \\frac{a\\sqrt{b}}{b}$\n- Bentuk binomial: $\\frac{c}{\\sqrt{a} + \\sqrt{b}} = \\frac{c(\\sqrt{a} - \\sqrt{b})}{a - b}$.",
          "Definisi & Hubungan Logaritma: Logaritma adalah invers dari fungsi eksponensial: $a^c = b \\iff {}^a\\log b = c$, dengan syarat basis $a > 0, a \\neq 1$ dan numerus $b > 0$. Basis umum 10 lazim ditulis $\\log b$ dan basis bilangan Euler $e \\approx 2{,}718$ ditulis $\\ln b$.",
          "Sifat Operasi Logaritma:\n- Penjumlahan: ${}^a\\log x + {}^a\\log y = {}^a\\log(xy)$\n- Pengurangan: ${}^a\\log x - {}^a\\log y = {}^a\\log\\left(\\frac{x}{y}\\right)$\n- Pemangkatan: ${}^a\\log(x^n) = n \\cdot {}^a\\log x$\n- Rantai Perkalian: ${}^a\\log b \\cdot {}^b\\log c = {}^a\\log c$\n- Perubahan Basis: ${}^a\\log b = \\frac{{}^c\\log b}{{}^c\\log a}$."
        ],
        "workedExamples": [
          {
            "title": "Model Pertumbuhan Koloni Bakteri Eksponensial",
            "problem": "Suatu kultur bakteri pada cawan petri membelah diri menjadi dua setiap 30 menit. Jika pada awal pengamatan terdapat 150 bakteri, tentukan rumus fungsi pertumbuhan bakteri setelah $t$ jam dan hitung populasi bakteri setelah 3 jam pengamatan.",
            "solution": "Langkah 1: Tentukan frekuensi pembelahan dalam $t$ jam.\nSetiap jam terdapat 2 kali periode 30 menit, sehingga dalam $t$ jam terjadi $n = 2t$ kali pembelahan.\n\nLangkah 2: Susun model fungsi pertumbuhan:\n$$N(t) = N_0 \\cdot 2^{2t} = 150 \\cdot 2^{2t}$$\n\nLangkah 3: Hitung untuk durasi $t = 3$ jam:\n$$n = 2(3) = 6 \\text{ kali pembelahan}$$\n$$N(3) = 150 \\cdot 2^6 = 150 \\cdot 64 = 9.600$$\nJadi, populasi bakteri setelah 3 jam adalah **9.600 bakteri**."
          },
          {
            "title": "Merasionalkan Penyebut Pecahan Bentuk Akar",
            "problem": "Sederhanakan bentuk pecahan $\\frac{6}{\\sqrt{5} - \\sqrt{2}}$ dengan merasionalkan penyebutnya.",
            "solution": "Langkah 1: Identifikasi bentuk sekawan penyebut.\nBentuk sekawan dari $(\\sqrt{5} - \\sqrt{2})$ adalah $(\\sqrt{5} + \\sqrt{2})$.\n\nLangkah 2: Kalikan pembilang dan penyebut dengan bentuk sekawan:\n$$\\frac{6}{\\sqrt{5} - \\sqrt{2}} \\times \\frac{\\sqrt{5} + \\sqrt{2}}{\\sqrt{5} + \\sqrt{2}} = \\frac{6(\\sqrt{5} + \\sqrt{2})}{(\\sqrt{5})^2 - (\\sqrt{2})^2}$$\n\nLangkah 3: Hitung penyebut:\n$$(\\sqrt{5})^2 - (\\sqrt{2})^2 = 5 - 2 = 3$$\n\nLangkah 4: Sederhanakan pecahan:\n$$\\frac{6(\\sqrt{5} + \\sqrt{2})}{3} = 2(\\sqrt{5} + \\sqrt{2}) = 2\\sqrt{5} + 2\\sqrt{2}$$\nBentuk rasionalnya adalah **$2\\sqrt{5} + 2\\sqrt{2}$**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Definisi Logaritma",
            "formula": "a^c = b \\iff {}^a\\log b = c \\quad (a > 0, a \\neq 1, b > 0)"
          },
          {
            "label": "Sifat Penjumlahan Logaritma",
            "formula": "{}^a\\log x + {}^a\\log y = {}^a\\log(x \\cdot y)"
          },
          {
            "label": "Sifat Pengurangan Logaritma",
            "formula": "{}^a\\log x - {}^a\\log y = {}^a\\log\\left(\\frac{x}{y}\\right)"
          },
          {
            "label": "Merasionalkan Akar Binomial",
            "formula": "\\frac{c}{\\sqrt{a} + \\sqrt{b}} = \\frac{c(\\sqrt{a} - \\sqrt{b})}{a - b}"
          },
          {
            "label": "Model Pertumbuhan Eksponensial",
            "formula": "N(t) = N_0 \\cdot a^{kt}"
          }
        ],
        "misconceptions": [
          "Menjumlahkan logaritma secara keliru: sering mengira ${}^a\\log(x + y) = {}^a\\log x + {}^a\\log y$. Penjumlahan logaritma berasal dari perkalian numerus: ${}^a\\log(x \\cdot y) = {}^a\\log x + {}^a\\log y$.",
          "Mengabaikan syarat basis dan numerus pada persamaan logaritma: numerus tidak boleh bernilai negatif atau nol ($b > 0$), dan basis harus positif serta tidak sama dengan 1 ($a > 0, a \\neq 1$)."
        ],
        "tutorTip": "Ingat bahwa nilai logaritma pada dasarnya adalah pertanyaan: 'Basis pangkat berapa yang menghasilkan numerus?' Misalnya ${}^2\\log 32 = 5$ karena $2^5 = 32$."
      },
      "questions": [
        {
          "id": "sma10-b1-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai dari ${}^2\\log 16 + {}^3\\log 27 - {}^5\\log 25$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "7"
            },
            {
              "key": "B",
              "text": "9"
            },
            {
              "key": "C",
              "text": "5"
            },
            {
              "key": "D",
              "text": "4"
            }
          ],
          "correctAnswer": "C",
          "hint": "Ubah setiap bilangan di dalam logaritma ke dalam bentuk berpangkat sesuai dengan basis logaritmannya.",
          "bestSolution": "**Diketahui:**\n- Bentuk logaritma $\\log_2 16 + \\log_3 27 - \\log_5 25$.\n\n**Ditanya:** Nilai dari operasi logaritma tersebut.\n\n**Langkah Penyelesaian:**\n1. Nyatakan setiap numerus sebagai pangkat dari basis logaritmanya, lalu gunakan sifat $\\log_a a^n = n$:\n$$\\log_2 16 = \\log_2 2^4 = 4$$\n$$\\log_3 27 = \\log_3 3^3 = 3$$\n$$\\log_5 25 = \\log_5 5^2 = 2$$\n2. Substitusikan ketiga nilai tersebut ke operasi awal:\n$$4 + 3 - 2 = 5$$\n\n**Jawaban:** Nilai operasi logaritma adalah $5$ (Opsi C)."
        },
        {
          "id": "sma10-b1-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bentuk sederhana dari perkalian eksponen $\\frac{a^3 \\cdot b^{-2} \\cdot c^5}{a \\cdot b^3 \\cdot c^{-1}}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{a^4 \\cdot c^4}{b}$"
            },
            {
              "key": "B",
              "text": "$a^2 \\cdot b^5 \\cdot c^6$"
            },
            {
              "key": "C",
              "text": "$\\frac{a^2 \\cdot c^4}{b^5}$"
            },
            {
              "key": "D",
              "text": "$\\frac{a^2 \\cdot c^6}{b^5}$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kurangkan pangkat pembilang dengan pangkat penyebut untuk variabel yang sama: $a^{3-1}$, $b^{-2-3}$, dan $c^{5-(-1)}$.",
          "bestSolution": "**Diketahui:**\n- Bentuk pecahan $\\frac{a^3 \\cdot b^{-2} \\cdot c^5}{a \\cdot b^3 \\cdot c^{-1}}$.\n\n**Ditanya:** Bentuk sederhana dengan pangkat positif.\n\n**Langkah Penyelesaian:**\n1. Gunakan sifat pembagian eksponen $\\frac{a^m}{a^n} = a^{m-n}$ untuk setiap variabel:\n- Variabel $a$: $a^{3-1} = a^2$\n- Variabel $b$: $b^{-2-3} = b^{-5}$\n- Variabel $c$: $c^{5-(-1)} = c^{5+1} = c^6$\n2. Gabungkan hasilnya:\n$$\\frac{a^3 \\cdot b^{-2} \\cdot c^5}{a \\cdot b^3 \\cdot c^{-1}} = a^2 \\cdot b^{-5} \\cdot c^6$$\n3. Ubah pangkat negatif menjadi pangkat positif menggunakan $b^{-5} = \\frac{1}{b^5}$:\n$$\\frac{a^2 \\cdot c^6}{b^5}$$\n\n**Jawaban:** Bentuk sederhananya adalah $\\frac{a^2 \\cdot c^6}{b^5}$ (Opsi D)."
        },
        {
          "id": "sma10-b1-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk rasional dari pecahan $\\frac{8}{\\sqrt{7} - \\sqrt{3}}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$2\\sqrt{7} + 2\\sqrt{3}$"
            },
            {
              "key": "B",
              "text": "$2\\sqrt{7} - 2\\sqrt{3}$"
            },
            {
              "key": "C",
              "text": "$4\\sqrt{7} + 4\\sqrt{3}$"
            },
            {
              "key": "D",
              "text": "\\sqrt{7} + \\sqrt{3}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kalikan pembilang dan penyebut pecahan dengan bentuk sekawan dari penyebutnya ($a + b$ dengan $a - b$).",
          "bestSolution": "**Diketahui:**\n- Pecahan $\\frac{8}{\\sqrt{7} - \\sqrt{3}}$.\n\n**Ditanya:** Bentuk rasional (penyebut tidak memuat akar) dari pecahan tersebut.\n\n**Langkah Penyelesaian:**\n1. Kalikan pembilang dan penyebut dengan bentuk sekawan penyebutnya, yaitu $\\sqrt{7} + \\sqrt{3}$:\n$$\\frac{8}{\\sqrt{7} - \\sqrt{3}} \\times \\frac{\\sqrt{7} + \\sqrt{3}}{\\sqrt{7} + \\sqrt{3}} = \\frac{8(\\sqrt{7} + \\sqrt{3})}{(\\sqrt{7})^2 - (\\sqrt{3})^2}$$\n2. Hitung penyebut menggunakan $(\\sqrt{a})^2 = a$ dan $(x-y)(x+y)=x^2-y^2$:\n$$7 - 3 = 4$$\n3. Sederhanakan pecahan:\n$$\\frac{8(\\sqrt{7} + \\sqrt{3})}{4} = 2(\\sqrt{7} + \\sqrt{3}) = 2\\sqrt{7} + 2\\sqrt{3}$$\n\n**Jawaban:** Bentuk rasionalnya adalah $2\\sqrt{7} + 2\\sqrt{3}$ (Opsi A)."
        },
        {
          "id": "sma10-b1-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jumlah populasi suatu jenis serangga hama berlipat ganda setiap 4 hari sekali. Jika mula-mula terdapat 200 ekor serangga, setelah berapa harikah populasi serangga tersebut mencapai 6.400 ekor?",
          "options": [
            {
              "key": "A",
              "text": "20 hari"
            },
            {
              "key": "B",
              "text": "16 hari"
            },
            {
              "key": "C",
              "text": "24 hari"
            },
            {
              "key": "D",
              "text": "12 hari"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan model pertumbuhan eksponensial $P(t) = P_0 \\cdot 2^{t/k}$ dengan $P_0$ populasi awal dan $k$ periode pelipatgandaan.",
          "bestSolution": "**Diketahui:**\n- Populasi awal $P_0 = 200$ ekor.\n- Populasi berlipat ganda setiap $4$ hari.\n- Populasi yang dicapai $P = 6400$ ekor.\n\n**Ditanya:** Waktu yang diperlukan agar populasi mencapai $6400$ ekor.\n\n**Langkah Penyelesaian:**\n1. Misalkan $n$ adalah banyak periode penggandaan. Model pertumbuhannya adalah:\n$$P = P_0 \\cdot 2^n$$\n$$200 \\cdot 2^n = 6400$$\n2. Bagi kedua ruas dengan $200$:\n$$2^n = \\frac{6400}{200} = 32$$\n3. Nyatakan $32$ sebagai pangkat dari $2$:\n$$2^n = 2^5 \\implies n = 5$$\n4. Setiap periode berlangsung $4$ hari, sehingga total waktu:\n$$t = n \\times 4\\text{ hari} = 5 \\times 4\\text{ hari} = 20\\text{ hari}$$\n\n**Jawaban:** Populasi mencapai $6400$ ekor setelah $20$ hari (Opsi A)."
        },
        {
          "id": "sma10-b1-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai dari operasi logaritma $^2\\log 32 - ^2\\log 4$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "4"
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
              "text": "5"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan sifat pengurangan logaritma dengan basis sama: ${}^a\\log x - {}^a\\log y = {}^a\\log\\left(\\frac{x}{y}\\right)$.",
          "bestSolution": "**Diketahui:**\n- Operasi $\\log_2 32 - \\log_2 4$.\n\n**Ditanya:** Nilai operasi logaritma tersebut.\n\n**Langkah Penyelesaian:**\n1. Karena basis kedua logaritma sama, gunakan sifat pengurangan logaritma $\\log_a x - \\log_a y = \\log_a\\left(\\frac{x}{y}\\right)$:\n$$\\log_2 32 - \\log_2 4 = \\log_2\\left(\\frac{32}{4}\\right) = \\log_2 8$$\n2. Nyatakan $8$ sebagai pangkat dari basis $2$:\n$$8 = 2^3 \\implies \\log_2 8 = 3$$\nJadi, hasil operasinya:\n$$\\log_2 32 - \\log_2 4 = 3$$\n\n**Jawaban:** Nilai operasinya adalah $3$ (Opsi B)."
        },
        {
          "id": "sma10-b1-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk sederhana dari $\\frac{(x^2 y^{-3})^2}{x^{-1} y^2}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{x^3}{y^8}"
            },
            {
              "key": "B",
              "text": "x^5 y^4"
            },
            {
              "key": "C",
              "text": "\\frac{x^4}{y^6}"
            },
            {
              "key": "D",
              "text": "\\frac{x^5}{y^8}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan pangkat di dalam dan di luar tanda kurung dengan sifat $(a^m)^n = a^{m \\cdot n}$, kemudian sederhanakan pembagian eksponennya.",
          "bestSolution": "**Diketahui:**\n- Bentuk $\\frac{(x^2 y^{-3})^2}{x^{-1} y^2}$.\n\n**Ditanya:** Bentuk sederhana dengan pangkat positif.\n\n**Langkah Penyelesaian:**\n1. Gunakan sifat pangkat $(a^m)^n = a^{m \\cdot n}$ pada pembilang:\n$$(x^2 y^{-3})^2 = x^{2 \\cdot 2} y^{-3 \\cdot 2} = x^4 y^{-6}$$\n2. Bagi dengan penyebut menggunakan $\\frac{a^m}{a^n} = a^{m-n}$:\n$$\\frac{x^4 y^{-6}}{x^{-1} y^2} = x^{4-(-1)} y^{-6-2} = x^5 y^{-8}$$\n3. Ubah pangkat negatif menjadi pangkat positif:\n$$x^5 y^{-8} = \\frac{x^5}{y^8}$$\n\n**Jawaban:** Bentuk sederhananya adalah $\\frac{x^5}{y^8}$ (Opsi D)."
        },
        {
          "id": "sma10-b1-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Himpunan penyelesaian dari persamaan eksponen $2^{3x - 1} = 32$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "{3}"
            },
            {
              "key": "B",
              "text": "{1}"
            },
            {
              "key": "C",
              "text": "{2}"
            },
            {
              "key": "D",
              "text": "{\\frac{5}{3}}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Ubah 32 menjadi $2^5$, lalu samakan eksponennya.",
          "bestSolution": "**Diketahui:**\n- Persamaan eksponen $2^{3x-1} = 32$.\n\n**Ditanya:** Himpunan penyelesaian nilai $x$.\n\n**Langkah Penyelesaian:**\n1. Nyatakan ruas kanan sebagai pangkat dengan basis yang sama, yaitu basis $2$:\n$$32 = 2^5$$\nsehingga persamaan menjadi:\n$$2^{3x-1} = 2^5$$\n2. Karena basis sama (dan tidak sama dengan $1$), samakan eksponennya:\n$$3x - 1 = 5$$\n3. Selesaikan persamaan linear untuk $x$:\n$$3x = 5 + 1 = 6 \\implies x = \\frac{6}{3} = 2$$\n\n**Jawaban:** Himpunan penyelesaiannya adalah $\\{2\\}$ (Opsi C)."
        },
        {
          "id": "sma10-b1-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika $^3\\log 2 = a$, maka nilai dari $^3\\log 12$ dinyatakan dalam $a$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "a + 2"
            },
            {
              "key": "B",
              "text": "2a + 1"
            },
            {
              "key": "C",
              "text": "2a + 2"
            },
            {
              "key": "D",
              "text": "a + 1"
            }
          ],
          "correctAnswer": "B",
          "hint": "Nyatakan bilangan numerus ke dalam perkalian faktor prima berbasis bilangan logaritma yang diketahui, lalu uraikan dengan sifat penjumlahan logaritma.",
          "bestSolution": "**Diketahui:**\n- $\\log_3 2 = a$.\n\n**Ditanya:** Nilai $\\log_3 12$ dinyatakan dalam $a$.\n\n**Langkah Penyelesaian:**\n1. Uraikan numerus $12$ menjadi faktor prima yang memuat basis $3$ dan bilangan yang diketahui, yaitu $2$:\n$$12 = 4 \\times 3 = 2^2 \\times 3$$\n2. Gunakan sifat logaritma perkalian dan perpangkatan:\n$$\\log_3 12 = \\log_3(2^2 \\times 3) = \\log_3 2^2 + \\log_3 3$$\n3. Gunakan $\\log_3 2^2 = 2\\log_3 2$ dan $\\log_3 3 = 1$:\n$$\\log_3 12 = 2\\log_3 2 + 1 = 2a + 1$$\n\n**Jawaban:** Nilai $\\log_3 12$ adalah $2a + 1$ (Opsi B)."
        },
        {
          "id": "sma10-b1-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai dari operasi $^2\\log 3 \\cdot ^3\\log 5 \\cdot ^5\\log 8$ adalah...",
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
              "text": "4"
            },
            {
              "key": "D",
              "text": "1"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan sifat perkalian berantai logaritma: ${}^a\\log b \\cdot {}^b\\log c = {}^a\\log c$.",
          "bestSolution": "**Diketahui:**\n- Operasi $\\log_2 3 \\cdot \\log_3 5 \\cdot \\log_5 8$.\n\n**Ditanya:** Nilai dari operasi perkalian logaritma tersebut.\n\n**Langkah Penyelesaian:**\n1. Gunakan sifat perkalian berantai logaritma $\\log_a b \\cdot \\log_b c = \\log_a c$. Terapkan pada dua suku pertama:\n$$\\log_2 3 \\cdot \\log_3 5 = \\log_2 5$$\n2. Kalikan hasil tersebut dengan suku ketiga:\n$$\\log_2 5 \\cdot \\log_5 8 = \\log_2 8$$\n3. Hitung nilai logaritma akhir:\n$$\\log_2 8 = \\log_2 2^3 = 3$$\n\n**Jawaban:** Nilai operasinya adalah $3$ (Opsi A)."
        },
        {
          "id": "sma10-b1-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk rasional dari $\\frac{6}{\\sqrt{7} - 2}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "2\\sqrt{7} - 4"
            },
            {
              "key": "B",
              "text": "\\sqrt{7} + 2"
            },
            {
              "key": "C",
              "text": "3\\sqrt{7} + 6"
            },
            {
              "key": "D",
              "text": "2\\sqrt{7} + 4"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan dengan sekawan: $\\frac{\\sqrt{7} + 2}{\\sqrt{7} + 2}$.",
          "bestSolution": "**Diketahui:**\n- Pecahan $\\frac{6}{\\sqrt{7} - 2}$.\n\n**Ditanya:** Bentuk rasional dari pecahan tersebut.\n\n**Langkah Penyelesaian:**\n1. Kalikan pembilang dan penyebut dengan sekawan dari $\\sqrt{7} - 2$, yaitu $\\sqrt{7} + 2$:\n$$\\frac{6}{\\sqrt{7} - 2} \\times \\frac{\\sqrt{7} + 2}{\\sqrt{7} + 2} = \\frac{6(\\sqrt{7} + 2)}{(\\sqrt{7})^2 - 2^2}$$\n2. Hitung penyebut:\n$$7 - 4 = 3$$\n3. Sederhanakan pembagian dengan $3$:\n$$\\frac{6(\\sqrt{7} + 2)}{3} = 2(\\sqrt{7} + 2) = 2\\sqrt{7} + 4$$\n\n**Jawaban:** Bentuk rasionalnya adalah $2\\sqrt{7} + 4$ (Opsi D)."
        },
        {
          "id": "sma10-b1-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Penyelesaian dari persamaan eksponen $5^{x^2 - 3x - 4} = 1$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "x = 4 atau x = -1"
            },
            {
              "key": "B",
              "text": "x = 4 atau x = 1"
            },
            {
              "key": "C",
              "text": "x = -4 atau x = 1"
            },
            {
              "key": "D",
              "text": "x = 2 atau x = -2"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ingat bahwa $a^0 = 1$ untuk $a \\neq 0$. Samakan pangkat pada persamaan dengan nol lalu selesaikan akar-akarnya.",
          "bestSolution": "**Diketahui:**\n- Persamaan eksponen $5^{x^2 - 3x - 4} = 1$.\n\n**Ditanya:** Nilai-nilai $x$ yang memenuhi persamaan.\n\n**Langkah Penyelesaian:**\n1. Ingat bahwa untuk basis $5 \\neq 0$, berlaku $5^0 = 1$. Jadi, tulis ruas kanan sebagai $5^0$:\n$$5^{x^2 - 3x - 4} = 5^0$$\n2. Samakan eksponen kedua ruas:\n$$x^2 - 3x - 4 = 0$$\n3. Faktorkan persamaan kuadrat tersebut:\n$$(x - 4)(x + 1) = 0$$\n4. Tentukan akar-akarnya:\n$$x = 4 \\quad \\text{atau} \\quad x = -1$$\n\n**Jawaban:** Penyelesaiannya adalah $x = 4$ atau $x = -1$ (Opsi A)."
        },
        {
          "id": "sma10-b1-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Suatu modal sebesar Rp10.000.000,00 diinvestasikan dengan bunga majemuk $10\\%$ per tahun. Besar modal pada akhir tahun ke-3 adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp13.000.000,00"
            },
            {
              "key": "B",
              "text": "Rp12.100.000,00"
            },
            {
              "key": "C",
              "text": "Rp14.000.000,00"
            },
            {
              "key": "D",
              "text": "Rp13.310.000,00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus bunga majemuk $M_n = M_0(1 + i)^n$ dengan $M_0$ modal awal, $i$ suku bunga, dan $n$ lama periode.",
          "bestSolution": "**Diketahui:**\n- Modal awal $M_0 = 10.000.000$.\n- Suku bunga majemuk $i = 10\\% = 0{,}1$ per tahun.\n- Lama investasi $n = 3$ tahun.\n\n**Ditanya:** Besar modal pada akhir tahun ke-3.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus bunga majemuk:\n$$M_n = M_0(1 + i)^n$$\n2. Substitusikan nilai yang diketahui:\n$$M_3 = 10.000.000 \\times (1 + 0{,}1)^3$$\n$$M_3 = 10.000.000 \\times (1{,}1)^3$$\n3. Hitung $(1{,}1)^3 = 1{,}1 \\times 1{,}1 \\times 1{,}1 = 1{,}331$, lalu kalikan:\n$$M_3 = 10.000.000 \\times 1{,}331 = 13.310.000$$\n\n**Jawaban:** Besar modal pada akhir tahun ke-3 adalah $\\text{Rp}13.310.000{,}00$ (Opsi D)."
        },
        {
          "id": "sma10-b1-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Massa zat radioaktif mula-mula 160 gram dan meluruh menjadi setengahnya setiap 4 jam. Sisa massa zat setelah 16 jam adalah...",
          "options": [
            {
              "key": "A",
              "text": "20 gram"
            },
            {
              "key": "B",
              "text": "5 gram"
            },
            {
              "key": "C",
              "text": "15 gram"
            },
            {
              "key": "D",
              "text": "10 gram"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan berapa banyak periode peluruhan yang terjadi dengan membagi total waktu dengan durasi waktu peluruhan, lalu hitung sisa massa dengan fungsi eksponensial peluruhan.",
          "bestSolution": "**Diketahui:**\n- Massa awal zat radioaktif $M_0 = 160$ gram.\n- Waktu paruh $T = 4$ jam (massa menjadi setengahnya setiap $4$ jam).\n- Waktu peluruhan $t = 16$ jam.\n\n**Ditanya:** Sisa massa zat setelah $16$ jam.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak periode peluruhan (waktu paruh) yang terjadi:\n$$n = \\frac{t}{T} = \\frac{16}{4} = 4$$\n2. Gunakan fungsi peluruhan eksponensial, dengan setiap periode massa dikalikan $\\frac{1}{2}$:\n$$M = M_0 \\times \\left(\\frac{1}{2}\\right)^n$$\n3. Substitusikan nilai $M_0$ dan $n$:\n$$M = 160 \\times \\left(\\frac{1}{2}\\right)^4 = 160 \\times \\frac{1}{16} = 10\\text{ gram}$$\n\n**Jawaban:** Sisa massa zat setelah $16$ jam adalah $10$ gram (Opsi D)."
        },
        {
          "id": "sma10-b1-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika $\\log 2 = 0{,}3010$ dan $\\log 3 = 0{,}4771$, maka nilai dari $\\log 18$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "1,2792"
            },
            {
              "key": "B",
              "text": "1,1542"
            },
            {
              "key": "C",
              "text": "1,2552"
            },
            {
              "key": "D",
              "text": "1,3012"
            }
          ],
          "correctAnswer": "C",
          "hint": "Uraikan numerus ke dalam faktor prima yang muncul pada logaritma yang diketahui, lalu gunakan sifat logaritma perkalian dan perpangkatan.",
          "bestSolution": "**Diketahui:**\n- $\\log 2 = 0{,}3010$.\n- $\\log 3 = 0{,}4771$.\n\n**Ditanya:** Nilai $\\log 18$.\n\n**Langkah Penyelesaian:**\n1. Uraikan $18$ menjadi faktor prima:\n$$18 = 2 \\times 9 = 2 \\times 3^2$$\n2. Gunakan sifat logaritma perkalian dan perpangkatan dengan basis $10$:\n$$\\log 18 = \\log(2 \\times 3^2) = \\log 2 + \\log 3^2 = \\log 2 + 2\\log 3$$\n3. Substitusikan nilai yang diketahui:\n$$\\log 18 = 0{,}3010 + 2(0{,}4771)$$\n$$\\log 18 = 0{,}3010 + 0{,}9542 = 1{,}2552$$\n\n**Jawaban:** Nilai $\\log 18$ adalah $1{,}2552$ (Opsi C)."
        },
        {
          "id": "sma10-b1-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Himpunan penyelesaian dari $\\log(x + 6) + \\log(x - 3) = 1$ dengan basis 10 adalah...",
          "options": [
            {
              "key": "A",
              "text": "{4, -7}"
            },
            {
              "key": "B",
              "text": "{4}"
            },
            {
              "key": "C",
              "text": "{5}"
            },
            {
              "key": "D",
              "text": "{-7}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gabungkan dua suku logaritma di ruas kiri, nyatakan konstanta ruas kanan sebagai logaritma basis 10, lalu periksa syarat numerus ($> 0$).",
          "bestSolution": "**Diketahui:**\n- Persamaan logaritma $\\log(x + 6) + \\log(x - 3) = 1$ dengan basis $10$.\n\n**Ditanya:** Himpunan penyelesaian persamaan tersebut.\n\n**Langkah Penyelesaian:**\n1. Gunakan sifat penjumlahan logaritma $\\log a + \\log b = \\log(ab)$:\n$$\\log((x + 6)(x - 3)) = 1$$\n2. Karena basis $10$, tulis $1 = \\log 10$, sehingga:\n$$\\log((x + 6)(x - 3)) = \\log 10$$\n3. Samakan numerusnya:\n$$(x + 6)(x - 3) = 10$$\n$$x^2 + 3x - 18 = 10$$\n$$x^2 + 3x - 28 = 0$$\n4. Faktorkan:\n$$(x + 7)(x - 4) = 0 \\implies x = -7 \\quad \\text{atau} \\quad x = 4$$\n5. Periksa syarat numerus logaritma harus positif, yaitu $x + 6 > 0 \\implies x > -6$ dan $x - 3 > 0 \\implies x > 3$. Dengan demikian $x > 3$, sehingga hanya $x = 4$ yang memenuhi (nilai $x = -7$ ditolak).\n\n**Jawaban:** Himpunan penyelesaiannya adalah $\\{4\\}$ (Opsi B)."
        },
        {
          "id": "sma10-b1-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Nilai $x$ yang memenuhi persamaan eksponen $9^x - 4 \\cdot 3^{x+1} + 27 = 0$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "x = 0 atau x = 3"
            },
            {
              "key": "B",
              "text": "x = 1 atau x = 3"
            },
            {
              "key": "C",
              "text": "x = 1 atau x = 2"
            },
            {
              "key": "D",
              "text": "x = 2 atau x = 3"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan permisalan variabel eksponensial $y = a^x$ agar persamaan berubah menjadi persamaan kuadrat dalam $y$.",
          "bestSolution": "**Diketahui:**\n- Persamaan eksponen $9^x - 4 \\cdot 3^{x+1} + 27 = 0$.\n\n**Ditanya:** Nilai $x$ yang memenuhi persamaan.\n\n**Langkah Penyelesaian:**\n1. Nyatakan semua suku dalam basis $3$. Karena $9^x = (3^2)^x = 3^{2x} = (3^x)^2$ dan $3^{x+1} = 3 \\cdot 3^x$, persamaan menjadi:\n$$(3^x)^2 - 4 \\cdot 3 \\cdot 3^x + 27 = 0$$\n$$(3^x)^2 - 12 \\cdot 3^x + 27 = 0$$\n2. Misalkan $y = 3^x$ dengan syarat $y > 0$. Persamaan berubah menjadi persamaan kuadrat:\n$$y^2 - 12y + 27 = 0$$\n3. Faktorkan:\n$$(y - 3)(y - 9) = 0 \\implies y = 3 \\quad \\text{atau} \\quad y = 9$$\n4. Kembalikan ke pemisalan $y = 3^x$:\n- Untuk $y = 3$: $3^x = 3^1 \\implies x = 1$\n- Untuk $y = 9$: $3^x = 3^2 \\implies x = 2$\n\n**Jawaban:** Nilai yang memenuhi adalah $x = 1$ atau $x = 2$ (Opsi C)."
        },
        {
          "id": "sma10-b1-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jika $^2\\log 3 = a$ dan $^3\\log 5 = b$, maka nilai dari $^{15}\\log 20$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{2a + b}{1 + ab}"
            },
            {
              "key": "B",
              "text": "\\frac{2 + ab}{a(1 + b)}"
            },
            {
              "key": "C",
              "text": "\\frac{a + 2b}{a(1 + b)}"
            },
            {
              "key": "D",
              "text": "\\frac{2 + a}{a + b}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan sifat perubahan basis logaritma ${}^p\\log q = \\frac{{}^c\\log q}{{}^c\\log p}$ dengan memilih basis $c$ yang menghubungkan kedua nilai diketahui.",
          "bestSolution": "**Diketahui:**\n- $\\log_2 3 = a$.\n- $\\log_3 5 = b$.\n\n**Ditanya:** Nilai $\\log_{15} 20$ dinyatakan dalam $a$ dan $b$.\n\n**Langkah Penyelesaian:**\n1. Gunakan sifat perubahan basis untuk mengubah $\\log_{15} 20$ ke basis $3$:\n$$\\log_{15} 20 = \\frac{\\log_3 20}{\\log_3 15}$$\n2. Uraikan pembilang:\n$$\\log_3 20 = \\log_3(4 \\times 5) = \\log_3 2^2 + \\log_3 5 = 2\\log_3 2 + b$$\nKarena $\\log_2 3 = a$, maka $\\log_3 2 = \\frac{1}{a}$, sehingga:\n$$\\log_3 20 = \\frac{2}{a} + b = \\frac{2 + ab}{a}$$\n3. Uraikan penyebut:\n$$\\log_3 15 = \\log_3(3 \\times 5) = \\log_3 3 + \\log_3 5 = 1 + b$$\n4. Bagi kedua hasil:\n$$\\log_{15} 20 = \\frac{\\frac{2 + ab}{a}}{1 + b} = \\frac{2 + ab}{a(1 + b)}$$\n\n**Jawaban:** Nilai $\\log_{15} 20$ adalah $\\frac{2 + ab}{a(1 + b)}$ (Opsi B)."
        },
        {
          "id": "sma10-b1-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Penyelesaian dari pertidaksamaan eksponen $\\left(\\frac{1}{3}\\right)^{2x - 1} \\le 27$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "x \\le -1"
            },
            {
              "key": "B",
              "text": "x \\ge 2"
            },
            {
              "key": "C",
              "text": "x \\ge -1"
            },
            {
              "key": "D",
              "text": "x \\le 2"
            }
          ],
          "correctAnswer": "C",
          "hint": "Ubah basis kedua ruas menjadi bilangan 3, lalu ingat bahwa untuk fungsi eksponen dengan basis antara 0 dan 1, tanda pertidaksamaan berbalik saat eksponennya dibandingkan.",
          "bestSolution": "**Diketahui:**\n- Pertidaksamaan eksponen $\\left(\\frac{1}{3}\\right)^{2x - 1} \\le 27$.\n\n**Ditanya:** Penyelesaian pertidaksamaan tersebut.\n\n**Langkah Penyelesaian:**\n1. Nyatakan kedua ruas dalam basis $3$. Karena $\\frac{1}{3} = 3^{-1}$ dan $27 = 3^3$:\n$$\\left(\\frac{1}{3}\\right)^{2x - 1} = 3^{-(2x - 1)} = 3^{1 - 2x}$$\nsehingga pertidaksamaan menjadi:\n$$3^{1 - 2x} \\le 3^3$$\n2. Karena basis $3 > 1$, fungsi eksponen naik sehingga tanda pertidaksamaan tetap ketika eksponen dibandingkan:\n$$1 - 2x \\le 3$$\n3. Selesaikan pertidaksamaan linear:\n$$-2x \\le 3 - 1 \\implies -2x \\le 2$$\nBagi kedua ruas dengan $-2$ (tanda pertidaksamaan berbalik):\n$$x \\ge -1$$\n\n**Jawaban:** Penyelesaiannya adalah $x \\ge -1$ (Opsi C)."
        },
        {
          "id": "sma10-b1-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Himpunan penyelesaian dari pertidaksamaan logaritma $^2\\log(x - 2) < 3$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "x < 10"
            },
            {
              "key": "B",
              "text": "2 < x < 10"
            },
            {
              "key": "C",
              "text": "x > 2"
            },
            {
              "key": "D",
              "text": "2 < x < 8"
            }
          ],
          "correctAnswer": "B",
          "hint": "Ubah konstanta ruas kanan menjadi bentuk logaritma dengan basis yang sama, lalu selesaikan pertidaksamaan sambil memeriksa syarat numerus $> 0$.",
          "bestSolution": "**Diketahui:**\n- Pertidaksamaan logaritma $\\log_2(x - 2) < 3$.\n\n**Ditanya:** Himpunan penyelesaian pertidaksamaan tersebut.\n\n**Langkah Penyelesaian:**\n1. Nyatakan ruas kanan dalam logaritma basis $2$:\n$$3 = \\log_2 2^3 = \\log_2 8$$\nsehingga:\n$$\\log_2(x - 2) < \\log_2 8$$\n2. Karena basis $2 > 1$, fungsi logaritma naik sehingga tanda pertidaksamaan tetap:\n$$x - 2 < 8 \\implies x < 10$$\n3. Terapkan syarat numerus logaritma harus positif:\n$$x - 2 > 0 \\implies x > 2$$\n4. Iriskan kedua syarat tersebut:\n$$2 < x < 10$$\n\n**Jawaban:** Himpunan penyelesaiannya adalah $2 < x < 10$ (Opsi B)."
        },
        {
          "id": "sma10-b1-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jumlah semua nilai $x$ yang memenuhi persamaan logaritma $(^x\\log 2)^2 - 3(^x\\log 2) + 2 = 0$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "2 + \\sqrt{2}"
            },
            {
              "key": "B",
              "text": "6"
            },
            {
              "key": "C",
              "text": "4"
            },
            {
              "key": "D",
              "text": "3"
            }
          ],
          "correctAnswer": "A",
          "hint": "Misalkan bentuk logaritma pada persamaan sebagai variabel $y$, selesaikan persamaan kuadratnya, lalu kembalikan ke $x$ dan periksa syarat basis.",
          "bestSolution": "**Diketahui:**\n- Persamaan logaritma $(\\log_x 2)^2 - 3(\\log_x 2) + 2 = 0$.\n\n**Ditanya:** Jumlah semua nilai $x$ yang memenuhi.\n\n**Langkah Penyelesaian:**\n1. Misalkan $y = \\log_x 2$. Persamaan menjadi:\n$$y^2 - 3y + 2 = 0$$\n2. Faktorkan:\n$$(y - 1)(y - 2) = 0 \\implies y = 1 \\quad \\text{atau} \\quad y = 2$$\n3. Kembalikan ke pemisalan dan ubah bentuk logaritma menjadi pangkat:\n- Untuk $y = 1$: $\\log_x 2 = 1 \\implies x^1 = 2 \\implies x = 2$\n- Untuk $y = 2$: $\\log_x 2 = 2 \\implies x^2 = 2 \\implies x = \\sqrt{2}$ (diambil positif karena basis logaritma harus positif)\n4. Kedua nilai memenuhi syarat basis $x > 0$ dan $x \\neq 1$. Jumlahkan:\n$$2 + \\sqrt{2}$$\n\n**Jawaban:** Jumlah semua nilai $x$ adalah $2 + \\sqrt{2}$ (Opsi A)."
        }
      ]
    },
    {
      "id": "sma10-bab2-barisan-deret",
      "title": "Bab 2: Barisan dan Deret",
      "track": "wajib",
      "summary": {
        "overview": "Keteraturan susunan bilangan dapat dijumpai dalam berbagai fenomena alam dan rekayasa manusia. Susunan pola biji pada bunga matahari, pola fraktal percabangan pohon, jumlah setoran tabungan harian yang dinaikkan secara teratur, hingga formasi penataan tribun stadion olahraga yang bertambah lebar ke arah belakang, seluruhnya mencerminkan struktur matematis Barisan dan Deret.\n\nDalam matematika Fase E, barisan dan deret menjadi gerbang awal pemodelan proses diskrit. Barisan Aritmetika memodelkan pertumbuhan dengan selisih atau beda penambahan yang konstan, sementara Barisan Geometri menggambarkan pertumbuhan atau peluruhan dengan rasio pelipatan yang berulang. Selain itu, konsep Deret Geometri Tak Hingga membuka pemahaman siswa mengenai bagaimana suatu proses penjumlahan tak hingga suku dapat menghasilkan nilai total yang berhingga (konvergen), sebagaimana lintasan total bola tenis yang memantul berulang kali di atas lantai semen hingga diam sempurna.\n\nBab ini membimbing siswa memahami perbedaan karakteristik fundamental barisan aritmetika dan geometri, menurunkan rumus suku ke-$n$ ($U_n$), menghitung jumlah deret hingga suku ke-$n$ ($S_n$), serta menerapkan pemahaman tersebut pada situasi kontekstual nyata seperti investasi sederhana dan pergerakan objek mekanis.",
        "coreConcepts": [
          "Barisan Aritmetika: Pola barisan dengan selisih dua suku berturutan selalu sama ($b = U_n - U_{n-1}$). Rumus suku ke-$n$: $U_n = a + (n - 1)b$, di mana $a$ adalah suku awal.",
          "Deret Aritmetika: Jumlah suku-suku barisan aritmetika: $S_n = \\frac{n}{2}(a + U_n) = \\frac{n}{2}[2a + (n - 1)b]$. Hubungan suku dan deret: $U_n = S_n - S_{n-1}$.",
          "Barisan Geometri: Pola barisan dengan rasio hasil bagi dua suku berturutan selalu konstan ($r = \\frac{U_n}{U_{n-1}}$). Rumus suku ke-$n$: $U_n = a \\cdot r^{n-1}$.",
          "Deret Geometri: Jumlah suku-suku barisan geometri: $S_n = \\frac{a(r^n - 1)}{r - 1}$ ($r > 1$) atau $S_n = \\frac{a(1 - r^n)}{1 - r}$ ($r < 1$).",
          "Deret Geometri Tak Hingga Konvergen: Jika nilai mutlak rasio memenuhi $|r| < 1$, maka deret memiliki jumlah terhingga: $S_\\infty = \\frac{a}{1 - r}$. Jika $|r| \\ge 1$, deret bersifat divergen."
        ],
        "workedExamples": [
          {
            "title": "Menghitung Jumlah Produksi Barang (Deret Aritmetika)",
            "problem": "Sebuah pabrik garmen pada bulan pertama memproduksi 1.000 potong kemeja. Karena penambahan tenaga kerja, produksi ditingkatkan secara stabil sebanyak 150 potong kemeja setiap bulan. Berapakah total kemeja yang berhasil diproduksi pabrik tersebut selama 1 tahun pertama (12 bulan)?",
            "solution": "Langkah 1: Identifikasi parameter barisan aritmetika:\n- Suku pertama: $a = 1.000$\n- Beda penambahan: $b = 150$\n- Jumlah periode waktu: $n = 12\\text{ bulan}$\n\nLangkah 2: Gunakan formula jumlah deret aritmetika:\n$$S_n = \\frac{n}{2}[2a + (n - 1)b]$$\n$$S_{12} = \\frac{12}{2}[2(1.000) + (12 - 1)(150)]$$\n\nLangkah 3: Hitung nilai numerik:\n$$S_{12} = 6 \\times [2.000 + 11(150)] = 6 \\times [2.000 + 1.650] = 6 \\times 3.650 = 21.900$$\nJadi, total produksi selama 1 tahun pertama adalah **21.900 potong kemeja**."
          },
          {
            "title": "Panjang Lintasan Bola Memantul Deret Tak Hingga",
            "problem": "Sebuah bola dijatuhkan dari ketinggian 10 meter dan memantul tegak lurus dengan ketinggian $\\frac{3}{4}$ dari tinggi sebelumnya secara kontinu sampai berhenti. Berapakah panjang seluruh lintasan bola tersebut?",
            "solution": "Langkah 1: Identifikasi tinggi awal dan rasio pantulan:\n- Ketinggian mula-mula: $h_0 = 10\\text{ meter}$\n- Rasio pemantulan: $r = \\frac{p}{q} = \\frac{3}{4}$ dengan $p = 3$ dan $q = 4$.\n\nLangkah 2: Terapkan rumus praktis lintasan bola memantul:\n$$S_{\\text{total}} = h_0 \\cdot \\frac{q + p}{q - p}$$\n\nLangkah 3: Masukkan angka:\n$$S_{\\text{total}} = 10 \\cdot \\frac{4 + 3}{4 - 3} = 10 \\cdot \\frac{7}{1} = 70\\text{ meter}$$\nJadi, panjang lintasan total bola sampai berhenti adalah **70 meter**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Suku ke-n Aritmetika",
            "formula": "U_n = a + (n - 1)b"
          },
          {
            "label": "Jumlah n Suku Aritmetika",
            "formula": "S_n = \\frac{n}{2}[2a + (n - 1)b]"
          },
          {
            "label": "Suku ke-n Geometri",
            "formula": "U_n = a \\cdot r^{n-1}"
          },
          {
            "label": "Deret Geometri Tak Hingga",
            "formula": "S_\\infty = \\frac{a}{1 - r} \\quad (|r| < 1)"
          }
        ],
        "misconceptions": [
          "Tertukar antara rumus barisan aritmetika dan barisan geometri pada pola perkalian berulang.",
          "Lupa bahwa pada pemantulan bola terjadi dua arah pergerakan (naik dan turun kembali) untuk setiap pantulan setelah jatuhan pertama."
        ],
        "tutorTip": "Ingat rumus praktis lintasan bola memantul dari ketinggian $h$ dengan rasio $\\frac{p}{q}$: $S = h \\times \\frac{q+p}{q-p}$."
      },
      "questions": [
        {
          "id": "sma10-b2-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Suku ke-10 dari barisan aritmetika $3, 7, 11, 15, \\dots$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "39"
            },
            {
              "key": "B",
              "text": "43"
            },
            {
              "key": "C",
              "text": "35"
            },
            {
              "key": "D",
              "text": "41"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus suku ke-$n$ barisan aritmetika $U_n = a + (n-1)b$.",
          "bestSolution": "**Diketahui:**\n- Barisan aritmetika $3, 7, 11, 15, \\dots$\n- Suku pertama $a = 3$.\n- Beda $b = 7 - 3 = 4$.\n\n**Ditanya:** Suku ke-10 ($U_{10}$).\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus suku ke-$n$ barisan aritmetika:\n$$U_n = a + (n - 1)b$$\n2. Substitusikan $a = 3$, $b = 4$, dan $n = 10$:\n$$U_{10} = 3 + (10 - 1) \\cdot 4$$\n$$U_{10} = 3 + 9 \\cdot 4 = 3 + 36 = 39$$\n\n**Jawaban:** Suku ke-10 barisan tersebut adalah $39$ (Opsi A)."
        },
        {
          "id": "sma10-b2-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Jumlah 5 suku pertama dari deret geometri $2 + 6 + 18 + \\dots$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "240"
            },
            {
              "key": "B",
              "text": "162"
            },
            {
              "key": "C",
              "text": "484"
            },
            {
              "key": "D",
              "text": "242"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus jumlah $n$ suku pertama deret geometri $S_n = \\frac{a(r^n - 1)}{r - 1}$.",
          "bestSolution": "**Diketahui:**\n- Deret geometri $2 + 6 + 18 + \\dots$\n- Suku pertama $a = 2$.\n- Rasio $r = \\frac{6}{2} = 3$.\n- Banyak suku $n = 5$.\n\n**Ditanya:** Jumlah 5 suku pertama ($S_5$).\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus jumlah $n$ suku pertama deret geometri dengan $r \\neq 1$:\n$$S_n = \\frac{a(r^n - 1)}{r - 1}$$\n2. Substitusikan $a = 2$, $r = 3$, dan $n = 5$:\n$$S_5 = \\frac{2(3^5 - 1)}{3 - 1}$$\n3. Hitung $3^5 = 243$, lalu sederhanakan:\n$$S_5 = \\frac{2(243 - 1)}{2} = 243 - 1 = 242$$\n\n**Jawaban:** Jumlah 5 suku pertamanya adalah $242$ (Opsi D)."
        },
        {
          "id": "sma10-b2-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah bola tenis dijatuhkan dari ketinggian 16 meter ke lantai. Setiap kali memantul, bola mencapai tinggi $\\frac{1}{2}$ dari ketinggian sebelumnya sampai berhenti. Panjang seluruh lintasan bola adalah...",
          "options": [
            {
              "key": "A",
              "text": "48 meter"
            },
            {
              "key": "B",
              "text": "32 meter"
            },
            {
              "key": "C",
              "text": "64 meter"
            },
            {
              "key": "D",
              "text": "24 meter"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus lintasan bola vertikal: jumlah deret tak hingga naik dan turun.",
          "bestSolution": "**Diketahui:**\n- Ketinggian awal bola $h = 16\\text{ m}$.\n- Setiap pantulan mencapai $\\frac{1}{2}$ dari ketinggian sebelumnya, sehingga rasio $r = \\frac{1}{2}$.\n\n**Ditanya:** Panjang seluruh lintasan bola sampai berhenti.\n\n**Langkah Penyelesaian:**\n1. Lintasan total terdiri atas lintasan turun pertama sebesar $h$, ditambah lintasan naik dan turun setelah pantulan. Setelah pantulan pertama, tinggi = $hr$, setelah pantulan kedua $hr^2$, dan seterusnya. Karena setiap pantulan dilalui dua kali (naik dan turun):\n$$L = h + 2(hr + hr^2 + hr^3 + \\dots)$$\n2. Deret dalam kurung adalah deret geometri tak hingga dengan suku pertama $hr$ dan rasio $r$, sehingga jumlahnya:\n$$hr + hr^2 + \\dots = \\frac{hr}{1 - r}$$\n3. Substitusikan $h = 16$ dan $r = \\frac{1}{2}$:\n$$L = 16 + 2 \\cdot \\frac{16 \\cdot \\frac{1}{2}}{1 - \\frac{1}{2}} = 16 + 2 \\cdot \\frac{8}{\\frac{1}{2}} = 16 + 2 \\cdot 16 = 48\\text{ m}$$\n\n**Jawaban:** Panjang seluruh lintasan bola adalah $48$ meter (Opsi A)."
        },
        {
          "id": "sma10-b2-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Diketahui suku ke-3 suatu deret aritmetika adalah 11 dan jumlah 6 suku pertamanya adalah 78. Nilai suku pertama dan beda deret tersebut berturut-turut adalah...",
          "options": [
            {
              "key": "A",
              "text": "4 dan 3"
            },
            {
              "key": "B",
              "text": "3 dan 4"
            },
            {
              "key": "C",
              "text": "5 dan 3"
            },
            {
              "key": "D",
              "text": "2 dan 4"
            }
          ],
          "correctAnswer": "B",
          "hint": "Buat Sistem Persamaan Linear Dua Variabel dari $U_3$ dan $S_6$.",
          "bestSolution": "**Diketahui:**\n- Deret aritmetika dengan $U_3 = 11$.\n- Jumlah 6 suku pertama $S_6 = 78$.\n\n**Ditanya:** Suku pertama $a$ dan beda $b$.\n\n**Langkah Penyelesaian:**\n1. Nyatakan $U_3 = 11$ dengan rumus suku ke-$n$:\n$$a + 2b = 11 \\implies a = 11 - 2b$$\n2. Nyatakan $S_6 = 78$ dengan rumus jumlah:\n$$S_6 = \\frac{6}{2}(2a + (6 - 1)b) = 78$$\n$$3(2a + 5b) = 78 \\implies 2a + 5b = 26$$\n3. Substitusikan $a = 11 - 2b$ ke persamaan kedua:\n$$2(11 - 2b) + 5b = 26$$\n$$22 - 4b + 5b = 26$$\n$$22 + b = 26 \\implies b = 4$$\n4. Hitung nilai $a$:\n$$a = 11 - 2(4) = 11 - 8 = 3$$\n\n**Jawaban:** Suku pertama dan bedanya berturut-turut adalah $3$ dan $4$ (Opsi B)."
        },
        {
          "id": "sma10-b2-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Suku ke-15 dari barisan aritmetika 3, 7, 11, 15, ... adalah...",
          "options": [
            {
              "key": "A",
              "text": "63"
            },
            {
              "key": "B",
              "text": "55"
            },
            {
              "key": "C",
              "text": "59"
            },
            {
              "key": "D",
              "text": "61"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus suku ke-$n$ barisan aritmetika $U_{15} = a + 14b$.",
          "bestSolution": "**Diketahui:**\n- Barisan aritmetika $3, 7, 11, 15, \\dots$\n- Suku pertama $a = 3$.\n- Beda $b = 7 - 3 = 4$.\n\n**Ditanya:** Suku ke-15 ($U_{15}$).\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus suku ke-$n$ barisan aritmetika:\n$$U_n = a + (n - 1)b$$\n2. Substitusikan $a = 3$, $b = 4$, dan $n = 15$:\n$$U_{15} = 3 + (15 - 1) \\cdot 4$$\n$$U_{15} = 3 + 14 \\cdot 4$$\n3. Hitung perkalian lalu jumlahkan:\n$$U_{15} = 3 + 56 = 59$$\n\n**Jawaban:** Suku ke-15 barisan tersebut adalah $59$ (Opsi C)."
        },
        {
          "id": "sma10-b2-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jumlah 20 suku pertama ($S_{20}$) dari deret aritmetika $4 + 7 + 10 + 13 + \\dots$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "620"
            },
            {
              "key": "B",
              "text": "650"
            },
            {
              "key": "C",
              "text": "680"
            },
            {
              "key": "D",
              "text": "640"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus jumlah $n$ suku pertama deret aritmetika $S_n = \\frac{n}{2}(2a + (n-1)b)$.",
          "bestSolution": "**Diketahui:**\n- Deret aritmetika $4 + 7 + 10 + 13 + \\dots$\n- Suku pertama $a = 4$.\n- Beda $b = 7 - 4 = 3$.\n- Banyak suku $n = 20$.\n\n**Ditanya:** Jumlah 20 suku pertama ($S_{20}$).\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus jumlah $n$ suku pertama deret aritmetika:\n$$S_n = \\frac{n}{2}(2a + (n - 1)b)$$\n2. Substitusikan $a = 4$, $b = 3$, dan $n = 20$:\n$$S_{20} = \\frac{20}{2}(2 \\cdot 4 + (20 - 1) \\cdot 3)$$\n$$S_{20} = 10(8 + 19 \\cdot 3)$$\n3. Hitung operasi di dalam kurung:\n$$S_{20} = 10(8 + 57) = 10 \\cdot 65 = 650$$\n\n**Jawaban:** Jumlah 20 suku pertamanya adalah $650$ (Opsi B)."
        },
        {
          "id": "sma10-b2-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Suku ke-7 dari barisan geometri 2, 6, 18, 54, ... adalah...",
          "options": [
            {
              "key": "A",
              "text": "1.458"
            },
            {
              "key": "B",
              "text": "486"
            },
            {
              "key": "C",
              "text": "4.374"
            },
            {
              "key": "D",
              "text": "729"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus suku ke-$n$ barisan geometri $U_n = ar^{n-1}$.",
          "bestSolution": "**Diketahui:**\n- Barisan geometri $2, 6, 18, 54, \\dots$\n- Suku pertama $a = 2$.\n- Rasio $r = \\frac{6}{2} = 3$.\n\n**Ditanya:** Suku ke-7 ($U_7$).\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus suku ke-$n$ barisan geometri:\n$$U_n = a \\cdot r^{n-1}$$\n2. Substitusikan $a = 2$, $r = 3$, dan $n = 7$:\n$$U_7 = 2 \\cdot 3^{7-1} = 2 \\cdot 3^6$$\n3. Hitung $3^6 = 729$, lalu kalikan dengan $2$:\n$$U_7 = 2 \\cdot 729 = 1458$$\n\n**Jawaban:** Suku ke-7 barisan tersebut adalah $1458$ (Opsi A)."
        },
        {
          "id": "sma10-b2-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jumlah deret geometri tak hingga $18 + 6 + 2 + \\frac{2}{3} + \\dots$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "24"
            },
            {
              "key": "B",
              "text": "36"
            },
            {
              "key": "C",
              "text": "27"
            },
            {
              "key": "D",
              "text": "18"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus jumlah deret geometri tak hingga $S_\\infty = \\frac{a}{1 - r}$.",
          "bestSolution": "**Diketahui:**\n- Deret geometri tak hingga $18 + 6 + 2 + \\frac{2}{3} + \\dots$\n- Suku pertama $a = 18$.\n- Rasio $r = \\frac{6}{18} = \\frac{1}{3}$.\n\n**Ditanya:** Jumlah deret geometri tak hingga tersebut.\n\n**Langkah Penyelesaian:**\n1. Periksa syarat konvergensi: $|r| = \\frac{1}{3} < 1$, sehingga deret memiliki jumlah tak hingga.\n2. Gunakan rumus jumlah deret geometri tak hingga:\n$$S_\\infty = \\frac{a}{1 - r}$$\n3. Substitusikan $a = 18$ dan $r = \\frac{1}{3}$:\n$$S_\\infty = \\frac{18}{1 - \\frac{1}{3}} = \\frac{18}{\\frac{2}{3}}$$\n4. Bagi dengan pecahan (kalikan dengan kebalikannya):\n$$S_\\infty = 18 \\cdot \\frac{3}{2} = 27$$\n\n**Jawaban:** Jumlah deret geometri tak hingga tersebut adalah $27$ (Opsi C)."
        },
        {
          "id": "sma10-b2-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dari suatu barisan aritmetika diketahui $U_3 = 11$ dan $U_8 = 26$. Nilai $a$ dan $b$ berturut-turut adalah...",
          "options": [
            {
              "key": "A",
              "text": "3 dan 5"
            },
            {
              "key": "B",
              "text": "5 dan 3"
            },
            {
              "key": "C",
              "text": "2 dan 4"
            },
            {
              "key": "D",
              "text": "4 dan 3"
            }
          ],
          "correctAnswer": "B",
          "hint": "Eliminasi persamaan $U_3$ dan $U_8$ untuk mencari nilai $a$ dan $b$.",
          "bestSolution": "**Diketahui:**\n- Barisan aritmetika dengan $U_3 = 11$ dan $U_8 = 26$.\n\n**Ditanya:** Suku pertama $a$ dan beda $b$.\n\n**Langkah Penyelesaian:**\n1. Tuliskan kedua suku dengan rumus $U_n = a + (n - 1)b$:\n$$U_3 = a + 2b = 11$$\n$$U_8 = a + 7b = 26$$\n2. Eliminasi $a$ dengan mengurangkan persamaan pertama dari persamaan kedua:\n$$(a + 7b) - (a + 2b) = 26 - 11$$\n$$5b = 15 \\implies b = 3$$\n3. Substitusikan $b = 3$ ke persamaan $U_3$:\n$$a + 2(3) = 11 \\implies a + 6 = 11 \\implies a = 5$$\n\n**Jawaban:** Nilai $a$ dan $b$ berturut-turut adalah $5$ dan $3$ (Opsi B)."
        },
        {
          "id": "sma10-b2-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Banyaknya suku pada barisan aritmetika 5, 9, 13, 17, ..., 121 adalah...",
          "options": [
            {
              "key": "A",
              "text": "29"
            },
            {
              "key": "B",
              "text": "30"
            },
            {
              "key": "C",
              "text": "31"
            },
            {
              "key": "D",
              "text": "28"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus $U_n = a + (n-1)b$ dengan $U_n = 121$ untuk mencari $n$.",
          "bestSolution": "**Diketahui:**\n- Barisan aritmetika $5, 9, 13, 17, \\dots, 121$\n- Suku pertama $a = 5$.\n- Beda $b = 9 - 5 = 4$.\n- Suku terakhir $U_n = 121$.\n\n**Ditanya:** Banyak suku ($n$) barisan tersebut.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus suku ke-$n$ dengan $U_n = 121$:\n$$U_n = a + (n - 1)b$$\n$$121 = 5 + (n - 1) \\cdot 4$$\n2. Kurangi kedua ruas dengan $5$:\n$$116 = 4(n - 1)$$\n3. Bagi kedua ruas dengan $4$:\n$$n - 1 = 29 \\implies n = 30$$\n\n**Jawaban:** Banyak suku barisan tersebut adalah $30$ (Opsi B)."
        },
        {
          "id": "sma10-b2-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah bola dijatuhkan dari ketinggian 12 meter dan memantul dengan rasio $\\frac{2}{3}$. Panjang lintasan seluruh pantulan bola hingga berhenti adalah...",
          "options": [
            {
              "key": "A",
              "text": "48 meter"
            },
            {
              "key": "B",
              "text": "72 meter"
            },
            {
              "key": "C",
              "text": "60 meter"
            },
            {
              "key": "D",
              "text": "36 meter"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus cepat total lintasan bola pemantul.",
          "bestSolution": "**Diketahui:**\n- Ketinggian awal bola $h = 12\\text{ m}$.\n- Rasio pantulan $r = \\frac{2}{3}$.\n\n**Ditanya:** Panjang lintasan seluruh pantulan bola sampai berhenti.\n\n**Langkah Penyelesaian:**\n1. Lintasan total adalah lintasan turun pertama ditambah dua kali jumlah seluruh pantulan (naik dan turun):\n$$L = h + 2(hr + hr^2 + hr^3 + \\dots)$$\n2. Jumlah deret geometri tak hingga di dalam kurung adalah $\\frac{hr}{1 - r}$, sehingga:\n$$L = h + \\frac{2hr}{1 - r} = h \\cdot \\frac{(1 - r) + 2r}{1 - r} = h \\cdot \\frac{1 + r}{1 - r}$$\n3. Substitusikan $h = 12$ dan $r = \\frac{2}{3}$:\n$$L = 12 \\cdot \\frac{1 + \\frac{2}{3}}{1 - \\frac{2}{3}} = 12 \\cdot \\frac{\\frac{5}{3}}{\\frac{1}{3}} = 12 \\cdot 5 = 60\\text{ m}$$\n\n**Jawaban:** Panjang lintasan seluruhnya adalah $60$ meter (Opsi C)."
        },
        {
          "id": "sma10-b2-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Barisan terdepan gedung pertunjukan memiliki 15 kursi. Setiap baris di belakangnya bertambah 3 kursi. Jika ada 12 baris, total kursi adalah...",
          "options": [
            {
              "key": "A",
              "text": "378 kursi"
            },
            {
              "key": "B",
              "text": "360 kursi"
            },
            {
              "key": "C",
              "text": "396 kursi"
            },
            {
              "key": "D",
              "text": "350 kursi"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus jumlah deret aritmetika $S_{12}$.",
          "bestSolution": "**Diketahui:**\n- Baris depan memiliki $a = 15$ kursi.\n- Setiap baris berikutnya bertambah $b = 3$ kursi.\n- Banyak baris $n = 12$.\n\n**Ditanya:** Total kursi seluruh baris.\n\n**Langkah Penyelesaian:**\n1. Susunan kursi membentuk deret aritmetika dengan $a = 15$, $b = 3$, dan $n = 12$. Gunakan rumus:\n$$S_n = \\frac{n}{2}(2a + (n - 1)b)$$\n2. Substitusikan nilai yang diketahui:\n$$S_{12} = \\frac{12}{2}(2 \\cdot 15 + (12 - 1) \\cdot 3)$$\n$$S_{12} = 6(30 + 11 \\cdot 3)$$\n3. Hitung operasi di dalam kurung:\n$$S_{12} = 6(30 + 33) = 6 \\cdot 63 = 378$$\n\n**Jawaban:** Total kursi pada gedung pertunjukan adalah $378$ kursi (Opsi A)."
        },
        {
          "id": "sma10-b2-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Gaji seorang karyawan bertambah tetap Rp200.000,00 setiap tahunnya dari gaji awal Rp4.000.000,00 per bulan. Total seluruh gaji yang diterima selama 5 tahun bekerja adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp240.000.000,00"
            },
            {
              "key": "B",
              "text": "Rp250.000.000,00"
            },
            {
              "key": "C",
              "text": "Rp275.000.000,00"
            },
            {
              "key": "D",
              "text": "Rp264.000.000,00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung deret aritmetika untuk kenaikan gaji tahunan, lalu kalikan 12 untuk total per tahun.",
          "bestSolution": "**Diketahui:**\n- Gaji awal per bulan $a = 4.000.000$.\n- Kenaikan gaji tetap per tahun $b = 200.000$ per bulan.\n- Lama bekerja $5$ tahun, sehingga ada $5$ tingkat gaji tahunan.\n\n**Ditanya:** Total seluruh gaji selama 5 tahun.\n\n**Langkah Penyelesaian:**\n1. Gaji per bulan pada tiap tahun membentuk barisan aritmetika:\n$$4.000.000, \\; 4.200.000, \\; 4.400.000, \\; \\dots$$\n2. Hitung jumlah gaji per bulan selama 5 tahun dengan rumus deret aritmetika ($n = 5$):\n$$S_5 = \\frac{5}{2}(2a + (5 - 1)b)$$\n$$S_5 = \\frac{5}{2}(2 \\cdot 4.000.000 + 4 \\cdot 200.000)$$\n$$S_5 = \\frac{5}{2}(8.000.000 + 800.000) = \\frac{5}{2} \\cdot 8.800.000 = 22.000.000$$\n3. Angka tersebut adalah jumlah gaji bulanan selama 5 tahun. Karena setiap tahun terdiri atas 12 bulan, kalikan dengan 12:\n$$\\text{Total} = 12 \\cdot 22.000.000 = 264.000.000$$\n\n**Jawaban:** Total seluruh gaji yang diterima adalah $\\text{Rp}264.000.000{,}00$ (Opsi D)."
        },
        {
          "id": "sma10-b2-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Tiga bilangan membentuk barisan geometri dengan hasil kali 216 dan jumlah 26. Suku kedua (tengah) barisan tersebut adalah...",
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
              "text": "4"
            },
            {
              "key": "D",
              "text": "9"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan sifat hasil kali tiga suku barisan geometri $a^3 = \\text{hasil kali}$.",
          "bestSolution": "**Diketahui:**\n- Tiga bilangan membentuk barisan geometri.\n- Hasil kali ketiga bilangan $= 216$.\n- Jumlah ketiga bilangan $= 26$.\n\n**Ditanya:** Suku kedua (suku tengah) barisan geometri tersebut.\n\n**Langkah Penyelesaian:**\n1. Misalkan ketiga suku barisan geometri tersebut adalah $\\frac{p}{r}$, $p$, dan $pr$, dengan $p$ adalah suku tengah.\n2. Gunakan informasi hasil kali:\n$$\\frac{p}{r} \\cdot p \\cdot pr = p^3 = 216$$\n3. Tentukan $p$ dengan akar pangkat tiga:\n$$p = \\sqrt[3]{216} = 6$$\n4. Periksa dengan jumlahnya: jika $p = 6$, maka $\\frac{6}{r} + 6 + 6r = 26 \\implies \\frac{6}{r} + 6r = 20$, yang dipenuhi oleh $r = 3$ atau $r = \\frac{1}{3}$. Jadi barisannya $2, 6, 18$ dan suku tengahnya memang $6$.\n\n**Jawaban:** Suku kedua barisan tersebut adalah $6$ (Opsi A)."
        },
        {
          "id": "sma10-b2-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jumlah $n$ suku pertama deret aritmetika adalah $S_n = 2n^2 + 3n$. Suku ke-8 ($U_8$) deret tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "35"
            },
            {
              "key": "B",
              "text": "31"
            },
            {
              "key": "C",
              "text": "33"
            },
            {
              "key": "D",
              "text": "37"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan hubungan $U_n = S_n - S_{n-1}$.",
          "bestSolution": "**Diketahui:**\n- Jumlah $n$ suku pertama deret aritmetika $S_n = 2n^2 + 3n$.\n\n**Ditanya:** Suku ke-8 ($U_8$).\n\n**Langkah Penyelesaian:**\n1. Gunakan hubungan $U_n = S_n - S_{n-1}$, sehingga untuk $n = 8$:\n$$U_8 = S_8 - S_7$$\n2. Hitung $S_8$ dengan substitusi $n = 8$:\n$$S_8 = 2(8^2) + 3(8) = 2(64) + 24 = 128 + 24 = 152$$\n3. Hitung $S_7$ dengan substitusi $n = 7$:\n$$S_7 = 2(7^2) + 3(7) = 2(49) + 21 = 98 + 21 = 119$$\n4. Kurangkan:\n$$U_8 = 152 - 119 = 33$$\n\n**Jawaban:** Suku ke-8 deret tersebut adalah $33$ (Opsi C)."
        },
        {
          "id": "sma10-b2-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Antara bilangan 3 dan 48 disisipkan 3 bilangan sehingga membentuk barisan geometri baru. Rasio barisan baru adalah...",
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
              "text": "1,5"
            },
            {
              "key": "D",
              "text": "2"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus rasio sisipan geometri $r' = \\sqrt[k+1]{\\frac{U_{\\text{akhir}}}{U_{\\text{awal}}}}$.",
          "bestSolution": "**Diketahui:**\n- Bilangan awal $3$ dan bilangan akhir $48$.\n- Disisipkan $3$ bilangan di antara keduanya.\n- Barisan geometri baru: $3, U_2, U_3, U_4, 48$ (5 suku).\n\n**Ditanya:** Rasio barisan geometri baru.\n\n**Langkah Penyelesaian:**\n1. Banyak suku barisan baru adalah $n = 3 + 2 = 5$, sehingga suku terakhir adalah $U_5 = 48$.\n2. Gunakan rumus suku ke-$n$ barisan geometri dengan $a = 3$:\n$$U_5 = a \\cdot r^{5-1} \\implies 48 = 3r^4$$\n3. Bagi kedua ruas dengan $3$:\n$$r^4 = \\frac{48}{3} = 16$$\n4. Ambil akar pangkat empat (rasio positif):\n$$r = \\sqrt[4]{16} = 2$$\n\n**Jawaban:** Rasio barisan geometri baru adalah $2$ (Opsi D)."
        },
        {
          "id": "sma10-b2-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jumlah suku nomor ganjil deret geometri tak hingga adalah 18, dan jumlah seluruh suku adalah 24. Rasio deret tersebut adalah...",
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
              "text": "\\frac{1}{4}"
            },
            {
              "key": "D",
              "text": "\\frac{2}{3}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan perbandingan jumlah suku ganjil dan seluruh suku deret geometri tak hingga.",
          "bestSolution": "**Diketahui:**\n- Jumlah suku-suku nomor ganjil deret geometri tak hingga $= 18$.\n- Jumlah seluruh suku $= 24$.\n\n**Ditanya:** Rasio deret geometri tersebut.\n\n**Langkah Penyelesaian:**\n1. Misalkan suku pertama $a$ dan rasio $r$. Jumlah seluruh suku:\n$$S = \\frac{a}{1 - r} = 24$$\n2. Suku-suku nomor ganjil adalah $a, ar^2, ar^4, \\dots$ yang membentuk deret geometri dengan rasio $r^2$, sehingga jumlahnya:\n$$S_{\\text{ganjil}} = \\frac{a}{1 - r^2} = 18$$\n3. Bandingkan kedua persamaan:\n$$\\frac{S_{\\text{ganjil}}}{S} = \\frac{\\frac{a}{1 - r^2}}{\\frac{a}{1 - r}} = \\frac{1 - r}{1 - r^2} = \\frac{1 - r}{(1 - r)(1 + r)} = \\frac{1}{1 + r}$$\n4. Substitusikan perbandingan nilainya:\n$$\\frac{1}{1 + r} = \\frac{18}{24} = \\frac{3}{4}$$\n$$4 = 3(1 + r) \\implies 4 = 3 + 3r \\implies 3r = 1 \\implies r = \\frac{1}{3}$$\n\n**Jawaban:** Rasio deret tersebut adalah $\\frac{1}{3}$ (Opsi B)."
        },
        {
          "id": "sma10-b2-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Tali dipotong menjadi 6 bagian membentuk barisan geometri. Potongan terpendek 3 cm dan terpanjang 96 cm. Panjang tali mula-mula adalah...",
          "options": [
            {
              "key": "A",
              "text": "192 cm"
            },
            {
              "key": "B",
              "text": "186 cm"
            },
            {
              "key": "C",
              "text": "195 cm"
            },
            {
              "key": "D",
              "text": "189 cm"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus jumlah $n$ suku pertama deret geometri setelah menentukan rasio $r$.",
          "bestSolution": "**Diketahui:**\n- Tali dipotong menjadi 6 bagian membentuk barisan geometri.\n- Potongan terpendek $a = 3\\text{ cm}$.\n- Potongan terpanjang $U_6 = 96\\text{ cm}$.\n\n**Ditanya:** Panjang tali mula-mula, yaitu jumlah 6 suku pertama deret geometri.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus suku ke-6 untuk mencari rasio:\n$$U_6 = a \\cdot r^{6-1} \\implies 96 = 3r^5$$\n$$r^5 = \\frac{96}{3} = 32 \\implies r = 2$$\n2. Hitung jumlah 6 suku pertama dengan rumus deret geometri:\n$$S_6 = \\frac{a(r^6 - 1)}{r - 1}$$\n$$S_6 = \\frac{3(2^6 - 1)}{2 - 1}$$\n3. Hitung $2^6 = 64$:\n$$S_6 = \\frac{3(64 - 1)}{1} = 3 \\cdot 63 = 189\\text{ cm}$$\n\n**Jawaban:** Panjang tali mula-mula adalah $189$ cm (Opsi D)."
        },
        {
          "id": "sma10-b2-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jika $(k - 2), (k + 1), (2k + 2)$ merupakan tiga suku berurutan barisan geometri positif, maka nilai $k$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "4"
            },
            {
              "key": "B",
              "text": "3"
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
          "correctAnswer": "C",
          "hint": "Gunakan sifat tengah barisan geometri: $U_2^2 = U_1 \\cdot U_3$.",
          "bestSolution": "**Diketahui:**\n- Tiga suku berurutan barisan geometri: $(k - 2)$, $(k + 1)$, $(2k + 2)$.\n- Ketiga suku positif.\n\n**Ditanya:** Nilai $k$.\n\n**Langkah Penyelesaian:**\n1. Gunakan sifat barisan geometri: kuadrat suku tengah sama dengan hasil kali suku pertama dan suku ketiga:\n$$(k + 1)^2 = (k - 2)(2k + 2)$$\n2. Jabarkan kedua ruas:\n$$k^2 + 2k + 1 = (k - 2)(2k + 2) = 2k^2 - 2k - 4$$\n3. Pindahkan semua suku ke satu ruas:\n$$0 = 2k^2 - 2k - 4 - k^2 - 2k - 1$$\n$$0 = k^2 - 4k - 5$$\n4. Faktorkan:\n$$(k - 5)(k + 1) = 0 \\implies k = 5 \\quad \\text{atau} \\quad k = -1$$\n5. Periksa syarat suku positif: untuk $k = -1$ suku-sukunya menjadi $-3, 0, 0$ (tidak positif), sehingga ditolak. Untuk $k = 5$ suku-sukunya menjadi $3, 6, 12$ (semuanya positif).\n\n**Jawaban:** Nilai $k$ yang memenuhi adalah $5$ (Opsi C)."
        },
        {
          "id": "sma10-b2-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jumlah 10 suku pertama deret $1 \\cdot 2 + 2 \\cdot 3 + 3 \\cdot 4 + \\dots + 10 \\cdot 11$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "420"
            },
            {
              "key": "B",
              "text": "460"
            },
            {
              "key": "C",
              "text": "400"
            },
            {
              "key": "D",
              "text": "440"
            }
          ],
          "correctAnswer": "D",
          "hint": "Nyatakan suku ke-$n$ sebagai $n(n+1) = n^2 + n$, lalu gunakan rumus jumlah deret kuadrat dan bilangan bulat.",
          "bestSolution": "**Diketahui:**\n- Deret $1 \\cdot 2 + 2 \\cdot 3 + 3 \\cdot 4 + \\dots + 10 \\cdot 11$.\n\n**Ditanya:** Jumlah 10 suku pertamanya.\n\n**Langkah Penyelesaian:**\n1. Nyatakan suku ke-$n$:\n$$U_n = n(n + 1) = n^2 + n$$\n2. Jumlah 10 suku pertama adalah:\n$$S_{10} = \\sum_{n=1}^{10} (n^2 + n) = \\sum_{n=1}^{10} n^2 + \\sum_{n=1}^{10} n$$\n3. Gunakan rumus $\\sum_{n=1}^{m} n^2 = \\frac{m(m+1)(2m+1)}{6}$ dan $\\sum_{n=1}^{m} n = \\frac{m(m+1)}{2}$ dengan $m = 10$:\n$$\\sum_{n=1}^{10} n^2 = \\frac{10 \\cdot 11 \\cdot 21}{6} = 385$$\n$$\\sum_{n=1}^{10} n = \\frac{10 \\cdot 11}{2} = 55$$\n4. Jumlahkan kedua hasil:\n$$S_{10} = 385 + 55 = 440$$\n\n**Jawaban:** Jumlah 10 suku pertamanya adalah $440$ (Opsi D)."
        }
      ]
    },
    {
      "id": "sma10-bab3-vektor",
      "title": "Bab 3: Vektor dan Operasinya",
      "track": "wajib",
      "summary": {
        "overview": "Dalam ilmu fisika dan navigasi transportasi, kita tidak cukup hanya mengetahui seberapa besar suatu nilai, melainkan juga harus mengetahui ke mana arah besaran tersebut bekerja. Menyebutkan bahwa sebuah kapal laut melaju dengan kecepatan 30 knot tidak memberikan informasi yang lengkap jika kita tidak mengetahui apakah kapal tersebut bergerak menuju arah utara atau barat daya. Besaran yang memiliki nilai (magnitudo) sekaligus arah inilah yang didefinisikan sebagai Vektor.\n\nSecara geometris, vektor digambarkan sebagai ruas garis berarah dengan titik pangkal dan titik ujung panah. Di bidang penerbangan, pilot pesawat terbang memperhitungkan vektor kecepatan hembusan angin silang (crosswind) agar pesawat tidak melenceng dari koordinat landasan pacu bandara. Demikian pula di bidang pengembangan grafika komputer dan game 3D, pergerakan karakter dan simulasi pencahayaan dihitung menggunakan aljabar vektor pada bidang Cartesius dimensi dua ($R^2$) maupun ruang dimensi tiga ($R^3$).\n\nBab ini membekali siswa dengan pemahaman komprehensif mengenai representasi vektor grafis dan komponen aljabar, operasi penjumlahan dan pengurangan vektor menggunakan metode segitiga serta jajaran genjang, penentuan vektor satuan, hingga perkalian skalar dua vektor (dot product) yang menentukan besaran sudut apit antarvektor.",
        "coreConcepts": [
          "Definisi & Komponen Vektor: Vektor pada bidang $\\vec{u} = \\begin{pmatrix} x \\\\ y \\end{pmatrix} = x\\vec{i} + y\\vec{j}$. Panjang atau magnitudo vektor dihitung dengan rumus Pythagoras: $|\\vec{u}| = \\sqrt{x^2 + y^2}$.",
          "Vektor Satuan: Vektor dengan panjang tepat satu satuan yang searah dengan vektor aslinya: $\\vec{e} = \\frac{\\vec{u}}{|\\vec{u}|}$.",
          "Operasi Penjumlahan & Pengurangan Vektor: Dilakukan dengan menjumlahkan atau mengurangkan komponen yang seletak. Secara geometris menggunakan aturan segitiga atau aturan jajaran genjang.",
          "Perkalian Skalar Dua Vektor (Dot Product): Didefinisikan secara aljabar sebagai $\\vec{u} \\cdot \\vec{v} = x_1 x_2 + y_1 y_2$ dan secara geometris sebagai $\\vec{u} \\cdot \\vec{v} = |\\vec{u}| \\cdot |\\vec{v}| \\cos \\theta$, di mana $\\theta$ adalah sudut apit kedua vektor.",
          "Dua Vektor Tegak Lurus (Ortogonal): Dua vektor saling tegak lurus jika dan hanya jika hasil kali skalarnya sama dengan nol: $\\vec{u} \\cdot \\vec{v} = 0$ (karena $\\cos 90^\\circ = 0$)."
        ],
        "workedExamples": [
          {
            "title": "Menghitung Panjang Vektor dan Vektor Satuan",
            "problem": "Diketahui vektor $\\vec{a} = 6\\vec{i} - 8\\vec{j}$. Tentukan panjang vektor $|\\vec{a}|$ dan tentukan vektor satuan yang searah dengan $\\vec{a}$.",
            "solution": "Langkah 1: Hitung panjang vektor menggunakan rumus Pythagoras:\n$$|\\vec{a}| = \\sqrt{6^2 + (-8)^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$$\n\nLangkah 2: Hitung vektor satuan dengan membagi komponen vektor dengan panjangnya:\n$$\\vec{e} = \\frac{\\vec{a}}{|\\vec{a}|} = \\frac{6\\vec{i} - 8\\vec{j}}{10} = \\frac{3}{5}\\vec{i} - \\frac{4}{5}\\vec{j}$$\nPanjang vektor adalah **10 satuan** dan vektor satuannya adalah **$\\frac{3}{5}\\vec{i} - \\frac{4}{5}\\vec{j}$**."
          },
          {
            "title": "Menentukan Sudut Apit Dua Vektor",
            "problem": "Diketahui vektor $\\vec{u} = \\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix}$ dan $\\vec{v} = \\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix}$. Tentukan nilai kosinus sudut apit antara kedua vektor tersebut.",
            "solution": "Langkah 1: Hitung hasil kali skalar (dot product):\n$$\\vec{u} \\cdot \\vec{v} = (3)(2) + (1)(4) = 6 + 4 = 10$$\n\nLangkah 2: Hitung panjang masing-masing vektor:\n$$|\\vec{u}| = \\sqrt{3^2 + 1^2} = \\sqrt{9 + 1} = \\sqrt{10}$$\n$$|\\vec{v}| = \\sqrt{2^2 + 4^2} = \\sqrt{4 + 16} = \\sqrt{20} = 2\\sqrt{5}$$\n\nLangkah 3: Gunakan formula sudut apit kosinus:\n$$\\cos \\theta = \\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}| \\cdot |\\vec{v}|} = \\frac{10}{\\sqrt{10} \\cdot 2\\sqrt{5}} = \\frac{10}{2\\sqrt{50}} = \\frac{10}{10\\sqrt{2}} = \\frac{1}{\\sqrt{2}} = \\frac{1}{2}\\sqrt{2}$$\nNilai kosinus sudut apit adalah **$\\frac{1}{2}\\sqrt{2}$** (sehingga sudut $\\theta = 45^\\circ$)."
          }
        ],
        "keyFormulas": [
          {
            "label": "Panjang Vektor",
            "formula": "|\\vec{u}| = \\sqrt{x^2 + y^2}"
          },
          {
            "label": "Vektor Satuan",
            "formula": "\\vec{e} = \\frac{\\vec{u}}{|\\vec{u}|}"
          },
          {
            "label": "Perkalian Skalar Dot Product",
            "formula": "\\vec{u} \\cdot \\vec{v} = x_1 x_2 + y_1 y_2 = |\\vec{u}||\\vec{v}|\\cos\\theta"
          },
          {
            "label": "Syarat Ortogonalitas (Tegak Lurus)",
            "formula": "\\vec{u} \\cdot \\vec{v} = 0"
          }
        ],
        "misconceptions": [
          "Menjumlahkan panjang dua vektor secara langsung: $|\\vec{u} + \\vec{v}| \\neq |\\vec{u}| + |\\vec{v}|$ kecuali kedua vektor sejajar dan searah.",
          "Mengira hasil perkalian dot product berupa vektor. Dot product menghasilkan besaran skalar (bilangan tunggal)."
        ],
        "tutorTip": "Untuk membuktikan dua vektor tegak lurus, cukup kalikan komponennya $x_1 x_2 + y_1 y_2$. Jika hasilnya 0, maka keduanya pasti saling siku-siku ($90^\\circ$)!"
      },
      "questions": [
        {
          "id": "sma10-b3-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Panjang dari vektor $\\vec{v} = 5\\vec{i} - 12\\vec{j}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "17 satuan"
            },
            {
              "key": "B",
              "text": "7 satuan"
            },
            {
              "key": "C",
              "text": "15 satuan"
            },
            {
              "key": "D",
              "text": "13 satuan"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus panjang vektor pada bidang: $|\\vec{v}| = \\sqrt{x^2 + y^2}$, dengan $x$ dan $y$ berturut-turut adalah koefisien vektor satuan $\\vec{i}$ dan $\\vec{j}$.",
          "bestSolution": "**Diketahui:**\n- Vektor $\\vec{v} = 5\\vec{i} - 12\\vec{j}$.\n- Komponen $x = 5$ dan $y = -12$.\n\n**Ditanya:** Panjang vektor $|\\vec{v}|$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus panjang vektor pada bidang:\n$$|\\vec{v}| = \\sqrt{x^2 + y^2}$$\n2. Substitusikan komponen $x = 5$ dan $y = -12$:\n$$|\\vec{v}| = \\sqrt{5^2 + (-12)^2}$$\n$$|\\vec{v}| = \\sqrt{25 + 144}$$\n3. Hitung akar kuadratnya:\n$$|\\vec{v}| = \\sqrt{169} = 13$$\n\n**Jawaban:** Panjang vektor tersebut adalah $13$ satuan (Opsi D)."
        },
        {
          "id": "sma10-b3-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Jika $\\vec{a} = \\begin{pmatrix} 2 \\\\ -3 \\end{pmatrix}$ dan $\\vec{b} = \\begin{pmatrix} 4 \\\\ 1 \\end{pmatrix}$, maka vektor $2\\vec{a} + \\vec{b}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\begin{pmatrix} 6 \\\\ -2 \\end{pmatrix}$"
            },
            {
              "key": "B",
              "text": "$\\begin{pmatrix} 8 \\\\ -5 \\end{pmatrix}$"
            },
            {
              "key": "C",
              "text": "$\\begin{pmatrix} 8 \\\\ -7 \\end{pmatrix}$"
            },
            {
              "key": "D",
              "text": "$\\begin{pmatrix} 10 \\\\ -5 \\end{pmatrix}$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kalikan skalar 2 ke vektor $\\vec{a}$, lalu jumlahkan komponen seletaknya dengan $\\vec{b}$.",
          "bestSolution": "**Diketahui:**\n- $\\vec{a} = \\begin{pmatrix} 2 \\\\ -3 \\end{pmatrix}$\n- $\\vec{b} = \\begin{pmatrix} 4 \\\\ 1 \\end{pmatrix}$\n\n**Ditanya:** Vektor $2\\vec{a} + \\vec{b}$.\n\n**Langkah Penyelesaian:**\n1. Kalikan vektor $\\vec{a}$ dengan skalar $2$ pada setiap komponennya:\n$$2\\vec{a} = 2\\begin{pmatrix} 2 \\\\ -3 \\end{pmatrix} = \\begin{pmatrix} 2 \\cdot 2 \\\\ 2 \\cdot (-3) \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ -6 \\end{pmatrix}$$\n2. Jumlahkan hasilnya dengan $\\vec{b}$ komponen demi komponen:\n$$2\\vec{a} + \\vec{b} = \\begin{pmatrix} 4 \\\\ -6 \\end{pmatrix} + \\begin{pmatrix} 4 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 4 + 4 \\\\ -6 + 1 \\end{pmatrix}$$\n$$2\\vec{a} + \\vec{b} = \\begin{pmatrix} 8 \\\\ -5 \\end{pmatrix}$$\n\n**Jawaban:** Hasilnya adalah vektor $\\begin{pmatrix} 8 \\\\ -5 \\end{pmatrix}$ (Opsi B)."
        },
        {
          "id": "sma10-b3-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diketahui vektor $\\vec{u} = 3\\vec{i} + 4\\vec{j}$ dan $\\vec{v} = 6\\vec{i} - 2\\vec{j}$. Hasil perkalian skalar (dot product) $\\vec{u} \\cdot \\vec{v}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "10"
            },
            {
              "key": "B",
              "text": "26"
            },
            {
              "key": "C",
              "text": "14"
            },
            {
              "key": "D",
              "text": "18"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus perkalian skalar (dot product) vektor dua dimensi: $\\vec{u} \\cdot \\vec{v} = x_1 x_2 + y_1 y_2$, yaitu jumlahkan hasil kali komponen yang seletak.",
          "bestSolution": "**Diketahui:**\n- $\\vec{u} = 3\\vec{i} + 4\\vec{j}$, sehingga $(x_1, y_1) = (3, 4)$.\n- $\\vec{v} = 6\\vec{i} - 2\\vec{j}$, sehingga $(x_2, y_2) = (6, -2)$.\n\n**Ditanya:** Hasil perkalian skalar (dot product) $\\vec{u} \\cdot \\vec{v}$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus dot product dua vektor di bidang:\n$$\\vec{u} \\cdot \\vec{v} = x_1 x_2 + y_1 y_2$$\n2. Substitusikan komponen kedua vektor:\n$$\\vec{u} \\cdot \\vec{v} = (3)(6) + (4)(-2)$$\n3. Hitung perkalian lalu jumlahkan:\n$$\\vec{u} \\cdot \\vec{v} = 18 - 8 = 10$$\n\n**Jawaban:** Hasil perkalian skalarnya adalah $10$ (Opsi A)."
        },
        {
          "id": "sma10-b3-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Vektor $\\vec{p} = k\\vec{i} + 6\\vec{j}$ saling tegak lurus dengan vektor $\\vec{q} = 3\\vec{i} - 2\\vec{j}$. Nilai $k$ yang memenuhi adalah...",
          "options": [
            {
              "key": "A",
              "text": "-4"
            },
            {
              "key": "B",
              "text": "6"
            },
            {
              "key": "C",
              "text": "4"
            },
            {
              "key": "D",
              "text": "-6"
            }
          ],
          "correctAnswer": "C",
          "hint": "Dua vektor saling tegak lurus jika hasil perkalian skalarnya (dot product) sama dengan nol ($\\vec{p} \\cdot \\vec{q} = 0$).",
          "bestSolution": "**Diketahui:**\n- $\\vec{p} = k\\vec{i} + 6\\vec{j}$, sehingga $(p_x, p_y) = (k, 6)$.\n- $\\vec{q} = 3\\vec{i} - 2\\vec{j}$, sehingga $(q_x, q_y) = (3, -2)$.\n- $\\vec{p}$ dan $\\vec{q}$ saling tegak lurus.\n\n**Ditanya:** Nilai $k$ yang memenuhi.\n\n**Langkah Penyelesaian:**\n1. Dua vektor saling tegak lurus jika dot product-nya nol:\n$$\\vec{p} \\cdot \\vec{q} = 0$$\n2. Substitusikan komponen kedua vektor:\n$$(k)(3) + (6)(-2) = 0$$\n$$3k - 12 = 0$$\n3. Selesaikan persamaan linear untuk $k$:\n$$3k = 12 \\implies k = \\frac{12}{3} = 4$$\n\n**Jawaban:** Nilai $k$ yang memenuhi adalah $4$ (Opsi C)."
        },
        {
          "id": "sma10-b3-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Panjang vektor $\\vec{v} = \\begin{pmatrix} 6 \\\\ -8 \\end{pmatrix}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "14"
            },
            {
              "key": "B",
              "text": "12"
            },
            {
              "key": "C",
              "text": "10"
            },
            {
              "key": "D",
              "text": "8"
            }
          ],
          "correctAnswer": "C",
          "hint": "Untuk vektor kolom $\\vec{v} = \\begin{pmatrix} x \\\\ y \\end{pmatrix}$, hitung panjangnya menggunakan teorema Pythagoras: $|\\vec{v}| = \\sqrt{x^2 + y^2}$.",
          "bestSolution": "**Diketahui:**\n- Vektor $\\vec{v} = \\begin{pmatrix} 6 \\\\ -8 \\end{pmatrix}$, dengan $x = 6$ dan $y = -8$.\n\n**Ditanya:** Panjang vektor $|\\vec{v}|$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus panjang vektor (teorema Pythagoras pada komponen):\n$$|\\vec{v}| = \\sqrt{x^2 + y^2}$$\n2. Substitusikan $x = 6$ dan $y = -8$:\n$$|\\vec{v}| = \\sqrt{6^2 + (-8)^2}$$\n$$|\\vec{v}| = \\sqrt{36 + 64}$$\n3. Hitung akar kuadratnya:\n$$|\\vec{v}| = \\sqrt{100} = 10$$\n\n**Jawaban:** Panjang vektor tersebut adalah $10$ (Opsi C)."
        },
        {
          "id": "sma10-b3-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diketahui vektor $\\vec{a} = 3\\vec{i} - 2\\vec{j}$ dan $\\vec{b} = -\\vec{i} + 5\\vec{j}$. Hasil dari $2\\vec{a} + 3\\vec{b}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "5\\vec{i} + 11\\vec{j}"
            },
            {
              "key": "B",
              "text": "3\\vec{i} + 9\\vec{j}"
            },
            {
              "key": "C",
              "text": "4\\vec{i} + 11\\vec{j}"
            },
            {
              "key": "D",
              "text": "3\\vec{i} + 11\\vec{j}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Jumlahkan komponen $\\vec{i}$ dan $\\vec{j}$ secara terpisah.",
          "bestSolution": "**Diketahui:**\n- $\\vec{a} = 3\\vec{i} - 2\\vec{j}$.\n- $\\vec{b} = -\\vec{i} + 5\\vec{j}$.\n\n**Ditanya:** Hasil dari $2\\vec{a} + 3\\vec{b}$.\n\n**Langkah Penyelesaian:**\n1. Hitung $2\\vec{a}$ dengan mengalikan setiap komponen dengan $2$:\n$$2\\vec{a} = 2(3\\vec{i} - 2\\vec{j}) = 6\\vec{i} - 4\\vec{j}$$\n2. Hitung $3\\vec{b}$ dengan mengalikan setiap komponen dengan $3$:\n$$3\\vec{b} = 3(-\\vec{i} + 5\\vec{j}) = -3\\vec{i} + 15\\vec{j}$$\n3. Jumlahkan komponen $\\vec{i}$ dan $\\vec{j}$ secara terpisah:\n$$2\\vec{a} + 3\\vec{b} = (6 - 3)\\vec{i} + (-4 + 15)\\vec{j}$$\n$$2\\vec{a} + 3\\vec{b} = 3\\vec{i} + 11\\vec{j}$$\n\n**Jawaban:** Hasilnya adalah $3\\vec{i} + 11\\vec{j}$ (Opsi D)."
        },
        {
          "id": "sma10-b3-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika titik $A(2, -3)$ dan $B(7, 9)$, maka vektor $\\vec{AB}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\begin{pmatrix} 9 \\\\ 6 \\end{pmatrix}"
            },
            {
              "key": "B",
              "text": "\\begin{pmatrix} -5 \\\\ -12 \\end{pmatrix}"
            },
            {
              "key": "C",
              "text": "\\begin{pmatrix} 5 \\\\ 12 \\end{pmatrix}"
            },
            {
              "key": "D",
              "text": "\\begin{pmatrix} 5 \\\\ 6 \\end{pmatrix}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Vektor dari titik pangkal $A$ ke titik ujung $B$ diperoleh dengan mengurangkan koordinat titik ujung oleh koordinat titik pangkal: $\\vec{AB} = \\vec{b} - \\vec{a}$.",
          "bestSolution": "**Diketahui:**\n- Titik $A(2, -3)$ dan $B(7, 9)$.\n\n**Ditanya:** Vektor $\\vec{AB}$.\n\n**Langkah Penyelesaian:**\n1. Vektor dari titik $A$ ke titik $B$ diperoleh dengan mengurangkan koordinat titik ujung dengan koordinat titik pangkal:\n$$\\vec{AB} = B - A$$\n2. Kurangkan koordinat $x$ dan $y$ secara terpisah:\n$$\\vec{AB} = \\begin{pmatrix} 7 - 2 \\\\ 9 - (-3) \\end{pmatrix}$$\n3. Hitung hasilnya:\n$$\\vec{AB} = \\begin{pmatrix} 5 \\\\ 9 + 3 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 12 \\end{pmatrix}$$\n\n**Jawaban:** Vektor $\\vec{AB}$ adalah $\\begin{pmatrix} 5 \\\\ 12 \\end{pmatrix}$ (Opsi C)."
        },
        {
          "id": "sma10-b3-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil perkalian skalar (dot product) $\\vec{u} = \\begin{pmatrix} 4 \\\\ -2 \\\\ 5 \\end{pmatrix}$ dan $\\vec{v} = \\begin{pmatrix} 3 \\\\ 6 \\\\ 1 \\end{pmatrix}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "9"
            },
            {
              "key": "B",
              "text": "7"
            },
            {
              "key": "C",
              "text": "3"
            },
            {
              "key": "D",
              "text": "5"
            }
          ],
          "correctAnswer": "D",
          "hint": "Untuk vektor tiga dimensi, kalikan masing-masing komponen yang bersesuaian ($x, y, z$) lalu jumlahkan seluruh hasilnya: $\\vec{u} \\cdot \\vec{v} = x_1 x_2 + y_1 y_2 + z_1 z_2$.",
          "bestSolution": "**Diketahui:**\n- $\\vec{u} = \\begin{pmatrix} 4 \\\\ -2 \\\\ 5 \\end{pmatrix}$\n- $\\vec{v} = \\begin{pmatrix} 3 \\\\ 6 \\\\ 1 \\end{pmatrix}$\n\n**Ditanya:** Hasil dot product $\\vec{u} \\cdot \\vec{v}$.\n\n**Langkah Penyelesaian:**\n1. Untuk vektor di ruang tiga dimensi, dot product dihitung dengan mengalikan komponen yang bersesuaian lalu menjumlahkannya:\n$$\\vec{u} \\cdot \\vec{v} = x_1 x_2 + y_1 y_2 + z_1 z_2$$\n2. Substitusikan komponen kedua vektor:\n$$\\vec{u} \\cdot \\vec{v} = (4)(3) + (-2)(6) + (5)(1)$$\n3. Hitung setiap perkalian lalu jumlahkan:\n$$\\vec{u} \\cdot \\vec{v} = 12 - 12 + 5 = 5$$\n\n**Jawaban:** Hasil dot product-nya adalah $5$ (Opsi D)."
        },
        {
          "id": "sma10-b3-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Vektor satuan yang searah dengan $\\vec{a} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\begin{pmatrix} \\frac{4}{5} \\\\ \\frac{3}{5} \\end{pmatrix}"
            },
            {
              "key": "B",
              "text": "\\begin{pmatrix} \\frac{3}{5} \\\\ \\frac{4}{5} \\end{pmatrix}"
            },
            {
              "key": "C",
              "text": "\\begin{pmatrix} \\frac{3}{7} \\\\ \\frac{4}{7} \\end{pmatrix}"
            },
            {
              "key": "D",
              "text": "\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Vektor satuan yang searah dengan $\\vec{a}$ diperoleh dengan membagi vektor $\\vec{a}$ oleh panjangnya sendiri: $\\hat{e} = \\frac{\\vec{a}}{|\\vec{a}|}$.",
          "bestSolution": "**Diketahui:**\n- Vektor $\\vec{a} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$.\n\n**Ditanya:** Vektor satuan yang searah dengan $\\vec{a}$.\n\n**Langkah Penyelesaian:**\n1. Hitung panjang vektor $\\vec{a}$:\n$$|\\vec{a}| = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$$\n2. Vektor satuan yang searah dengan $\\vec{a}$ diperoleh dengan membagi $\\vec{a}$ dengan panjangnya:\n$$\\vec{e} = \\frac{\\vec{a}}{|\\vec{a}|} = \\frac{1}{5}\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$$\n3. Kalikan skalar ke setiap komponen:\n$$\\vec{e} = \\begin{pmatrix} \\frac{3}{5} \\\\ \\frac{4}{5} \\end{pmatrix}$$\n\n**Jawaban:** Vektor satuannya adalah $\\begin{pmatrix} \\frac{3}{5} \\\\ \\frac{4}{5} \\end{pmatrix}$ (Opsi B)."
        },
        {
          "id": "sma10-b3-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Vektor $\\vec{p} = \\begin{pmatrix} x \\\\ 4 \\end{pmatrix}$ dan $\\vec{q} = \\begin{pmatrix} 6 \\\\ -3 \\end{pmatrix}$ saling tegak lurus. Nilai $x$ adalah...",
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
              "text": "-2"
            },
            {
              "key": "D",
              "text": "4"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ingat syarat dua vektor saling tegak lurus: hasil perkalian skalar (dot product) kedua vektor tersebut bernilai nol ($\\vec{p} \\cdot \\vec{q} = 0$).",
          "bestSolution": "**Diketahui:**\n- $\\vec{p} = \\begin{pmatrix} x \\\\ 4 \\end{pmatrix}$.\n- $\\vec{q} = \\begin{pmatrix} 6 \\\\ -3 \\end{pmatrix}$.\n- $\\vec{p}$ dan $\\vec{q}$ saling tegak lurus.\n\n**Ditanya:** Nilai $x$.\n\n**Langkah Penyelesaian:**\n1. Syarat dua vektor saling tegak lurus adalah dot product-nya nol:\n$$\\vec{p} \\cdot \\vec{q} = 0$$\n2. Hitung dot product kedua vektor:\n$$(x)(6) + (4)(-3) = 0$$\n$$6x - 12 = 0$$\n3. Selesaikan persamaan untuk $x$:\n$$6x = 12 \\implies x = 2$$\n\n**Jawaban:** Nilai $x$ adalah $2$ (Opsi A)."
        },
        {
          "id": "sma10-b3-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Besar sudut antara dua vektor $\\vec{a} = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$ dan $\\vec{b} = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "30^\\circ"
            },
            {
              "key": "B",
              "text": "60^\\circ"
            },
            {
              "key": "C",
              "text": "90^\\circ"
            },
            {
              "key": "D",
              "text": "45^\\circ"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus kosinus sudut antara dua vektor: $\\cos \\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| |\\vec{b}|}$, lalu tentukan sudut $\\theta$ yang sesuai.",
          "bestSolution": "**Diketahui:**\n- $\\vec{a} = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$\n- $\\vec{b} = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$\n\n**Ditanya:** Besar sudut $\\theta$ antara kedua vektor.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus kosinus sudut antara dua vektor:\n$$\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| \\, |\\vec{b}|}$$\n2. Hitung dot product dan panjang masing-masing vektor:\n$$\\vec{a} \\cdot \\vec{b} = (1)(1) + (0)(1) = 1$$\n$$|\\vec{a}| = \\sqrt{1^2 + 0^2} = 1$$\n$$|\\vec{b}| = \\sqrt{1^2 + 1^2} = \\sqrt{2}$$\n3. Substitusikan nilai-nilai tersebut:\n$$\\cos\\theta = \\frac{1}{1 \\cdot \\sqrt{2}} = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$$\n4. Sudut lancip yang memiliki kosinus $\\frac{\\sqrt{2}}{2}$ adalah:\n$$\\theta = 45^\\circ$$\n\n**Jawaban:** Besar sudut antara kedua vektor adalah $45^\\circ$ (Opsi D)."
        },
        {
          "id": "sma10-b3-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Panjang proyeksi skalar ortogonal vektor $\\vec{u} = \\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix}$ pada vektor $\\vec{v} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "4"
            },
            {
              "key": "B",
              "text": "\\frac{22}{5}"
            },
            {
              "key": "C",
              "text": "\\frac{24}{5}"
            },
            {
              "key": "D",
              "text": "5"
            }
          ],
          "correctAnswer": "B",
          "hint": "Panjang proyeksi skalar ortogonal vektor $\\vec{u}$ pada $\\vec{v}$ dirumuskan sebagai $\\frac{|\\vec{u} \\cdot \\vec{v}|}{|\\vec{v}|}$.",
          "bestSolution": "**Diketahui:**\n- $\\vec{u} = \\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix}$\n- $\\vec{v} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$\n\n**Ditanya:** Panjang proyeksi skalar ortogonal $\\vec{u}$ pada $\\vec{v}$.\n\n**Langkah Penyelesaian:**\n1. Panjang proyeksi skalar ortogonal $\\vec{u}$ pada $\\vec{v}$ dirumuskan:\n$$|p| = \\frac{|\\vec{u} \\cdot \\vec{v}|}{|\\vec{v}|}$$\n2. Hitung dot product kedua vektor:\n$$\\vec{u} \\cdot \\vec{v} = (2)(3) + (4)(4) = 6 + 16 = 22$$\n3. Hitung panjang $\\vec{v}$:\n$$|\\vec{v}| = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$$\n4. Bagi hasil dot product dengan panjang $\\vec{v}$:\n$$|p| = \\frac{22}{5}$$\n\n**Jawaban:** Panjang proyeksi skalarnya adalah $\\frac{22}{5}$ (Opsi B)."
        },
        {
          "id": "sma10-b3-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Titik $M$ membagi $AB$ dengan perbandingan $AM : MB = 2 : 1$. Jika $A(1, 4)$ dan $B(7, 10)$, koordinat $M$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "(5, 8)"
            },
            {
              "key": "B",
              "text": "(4, 7)"
            },
            {
              "key": "C",
              "text": "(5, 7)"
            },
            {
              "key": "D",
              "text": "(6, 8)"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus perbandingan segmen garis vektor: jika $AM : MB = m : n$, maka vektor posisi titik $M$ adalah $\\vec{m} = \\frac{n\\vec{a} + m\\vec{b}}{m + n}$.",
          "bestSolution": "**Diketahui:**\n- Titik $A(1, 4)$ dan $B(7, 10)$.\n- Titik $M$ membagi $AB$ dengan perbandingan $AM : MB = 2 : 1$.\n\n**Ditanya:** Koordinat titik $M$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus titik pembagi segmen. Jika $AM : MB = m : n$, maka posisi $M$ adalah:\n$$M = \\frac{n \\cdot A + m \\cdot B}{m + n}$$\nDengan $m = 2$ dan $n = 1$:\n$$M = \\frac{1 \\cdot A + 2 \\cdot B}{2 + 1} = \\frac{A + 2B}{3}$$\n2. Hitung koordinat $x$:\n$$x_M = \\frac{1 + 2(7)}{3} = \\frac{1 + 14}{3} = \\frac{15}{3} = 5$$\n3. Hitung koordinat $y$:\n$$y_M = \\frac{4 + 2(10)}{3} = \\frac{4 + 20}{3} = \\frac{24}{3} = 8$$\n\n**Jawaban:** Koordinat titik $M$ adalah $(5, 8)$ (Opsi A)."
        },
        {
          "id": "sma10-b3-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Perahu bergerak dengan kelajuan 8 m/s tegak lurus arus air berkecepatan 6 m/s. Kecepatan resultan perahu adalah...",
          "options": [
            {
              "key": "A",
              "text": "14 m/s"
            },
            {
              "key": "B",
              "text": "12 m/s"
            },
            {
              "key": "C",
              "text": "10 m/s"
            },
            {
              "key": "D",
              "text": "9 m/s"
            }
          ],
          "correctAnswer": "C",
          "hint": "Karena kedua arah kecepatan saling tegak lurus, tentukan besar kecepatan resultannya menggunakan teorema Pythagoras: $v_R = \\sqrt{v_1^2 + v_2^2}$.",
          "bestSolution": "**Diketahui:**\n- Kecepatan perahu $v_1 = 8\\text{ m/s}$, tegak lurus terhadap arus.\n- Kecepatan arus air $v_2 = 6\\text{ m/s}$.\n- Kedua vektor kecepatan saling tegak lurus.\n\n**Ditanya:** Kecepatan resultan perahu.\n\n**Langkah Penyelesaian:**\n1. Karena kedua kecepatan saling tegak lurus, besar resultan dihitung dengan teorema Pythagoras:\n$$v_R = \\sqrt{v_1^2 + v_2^2}$$\n2. Substitusikan nilai kecepatan:\n$$v_R = \\sqrt{8^2 + 6^2}$$\n$$v_R = \\sqrt{64 + 36}$$\n3. Hitung akar kuadratnya:\n$$v_R = \\sqrt{100} = 10\\text{ m/s}$$\n\n**Jawaban:** Kecepatan resultan perahu adalah $10\\text{ m/s}$ (Opsi C)."
        },
        {
          "id": "sma10-b3-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diketahui $|\\vec{a}| = 4$, $|\\vec{b}| = 6$, dan sudut antara keduanya $60^\\circ$. Nilai $\\vec{a} \\cdot \\vec{b}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "12\\sqrt{3}"
            },
            {
              "key": "B",
              "text": "12"
            },
            {
              "key": "C",
              "text": "24"
            },
            {
              "key": "D",
              "text": "18"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jika panjang kedua vektor dan sudut apitnya diketahui, gunakan rumus dot product bentuk trigonometri: $\\vec{a} \\cdot \\vec{b} = |\\vec{a}| |\\vec{b}| \\cos \\theta$.",
          "bestSolution": "**Diketahui:**\n- $|\\vec{a}| = 4$.\n- $|\\vec{b}| = 6$.\n- Sudut antara $\\vec{a}$ dan $\\vec{b}$ adalah $\\theta = 60^\\circ$.\n\n**Ditanya:** Nilai $\\vec{a} \\cdot \\vec{b}$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus dot product bentuk trigonometri:\n$$\\vec{a} \\cdot \\vec{b} = |\\vec{a}| \\, |\\vec{b}| \\cos\\theta$$\n2. Substitusikan panjang vektor dan sudut yang diketahui, dengan $\\cos 60^\\circ = \\frac{1}{2}$:\n$$\\vec{a} \\cdot \\vec{b} = 4 \\cdot 6 \\cdot \\cos 60^\\circ$$\n$$\\vec{a} \\cdot \\vec{b} = 24 \\cdot \\frac{1}{2} = 12$$\n\n**Jawaban:** Nilai $\\vec{a} \\cdot \\vec{b}$ adalah $12$ (Opsi B)."
        },
        {
          "id": "sma10-b3-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jika $|\\vec{u}| = 5$, $|\\vec{v}| = 3$, dan $|\\vec{u} - \\vec{v}| = 7$, maka $|\\vec{u} + \\vec{v}|$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\sqrt{19}"
            },
            {
              "key": "B",
              "text": "5"
            },
            {
              "key": "C",
              "text": "4\\sqrt{2}"
            },
            {
              "key": "D",
              "text": "\\sqrt{21}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Manfaatkan identitas jajaran genjang atau kuadrat jumlah dan selisih dua vektor: $|\\vec{u} + \\vec{v}|^2 + |\\vec{u} - \\vec{v}|^2 = 2(|\\vec{u}|^2 + |\\vec{v}|^2)$.",
          "bestSolution": "**Diketahui:**\n- $|\\vec{u}| = 5$.\n- $|\\vec{v}| = 3$.\n- $|\\vec{u} - \\vec{v}| = 7$.\n\n**Ditanya:** Nilai $|\\vec{u} + \\vec{v}|$.\n\n**Langkah Penyelesaian:**\n1. Gunakan identitas jajaran genjang untuk dua vektor:\n$$|\\vec{u} + \\vec{v}|^2 + |\\vec{u} - \\vec{v}|^2 = 2(|\\vec{u}|^2 + |\\vec{v}|^2)$$\n2. Substitusikan nilai yang diketahui:\n$$|\\vec{u} + \\vec{v}|^2 + 7^2 = 2(5^2 + 3^2)$$\n$$|\\vec{u} + \\vec{v}|^2 + 49 = 2(25 + 9)$$\n$$|\\vec{u} + \\vec{v}|^2 + 49 = 2 \\cdot 34 = 68$$\n3. Kurangi kedua ruas dengan $49$:\n$$|\\vec{u} + \\vec{v}|^2 = 68 - 49 = 19$$\n4. Ambil akar positif:\n$$|\\vec{u} + \\vec{v}| = \\sqrt{19}$$\n\n**Jawaban:** Nilai $|\\vec{u} + \\vec{v}|$ adalah $\\sqrt{19}$ (Opsi A)."
        },
        {
          "id": "sma10-b3-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Vektor proyeksi ortogonal dari $\\vec{a} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$ pada $\\vec{b} = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\begin{pmatrix} \\frac{8}{5} \\\\ \\frac{4}{5} \\end{pmatrix}"
            },
            {
              "key": "B",
              "text": "\\begin{pmatrix} \\frac{4}{5} \\\\ \\frac{8}{5} \\end{pmatrix}"
            },
            {
              "key": "C",
              "text": "\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}"
            },
            {
              "key": "D",
              "text": "\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Proyeksi vektor ortogonal $\\vec{a}$ pada $\\vec{b}$ dirumuskan sebagai $\\vec{p} = \\left(\\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|^2}\\right) \\vec{b}$.",
          "bestSolution": "**Diketahui:**\n- $\\vec{a} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$\n- $\\vec{b} = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$\n\n**Ditanya:** Vektor proyeksi ortogonal $\\vec{a}$ pada $\\vec{b}$.\n\n**Langkah Penyelesaian:**\n1. Rumus vektor proyeksi ortogonal $\\vec{a}$ pada $\\vec{b}$:\n$$\\vec{p} = \\left(\\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}$$\n2. Hitung dot product $\\vec{a} \\cdot \\vec{b}$:\n$$\\vec{a} \\cdot \\vec{b} = (1)(2) + (2)(1) = 2 + 2 = 4$$\n3. Hitung kuadrat panjang $\\vec{b}$:\n$$|\\vec{b}|^2 = 2^2 + 1^2 = 4 + 1 = 5$$\n4. Substitusikan ke rumus proyeksi:\n$$\\vec{p} = \\frac{4}{5}\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} \\frac{8}{5} \\\\ \\frac{4}{5} \\end{pmatrix}$$\n\n**Jawaban:** Vektor proyeksinya adalah $\\begin{pmatrix} \\frac{8}{5} \\\\ \\frac{4}{5} \\end{pmatrix}$ (Opsi A)."
        },
        {
          "id": "sma10-b3-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Titik $A(1, 2, 3)$, $B(2, 4, 5)$, dan $C(x, 8, y)$ kolinier (segaris). Nilai dari $x + y$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "14"
            },
            {
              "key": "B",
              "text": "12"
            },
            {
              "key": "C",
              "text": "13"
            },
            {
              "key": "D",
              "text": "15"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tiga titik $A, B, C$ segaris (kolinier) jika vektor $\\vec{AB}$ dan $\\vec{BC}$ (atau $\\vec{AC}$) saling sejajar, artinya memenuhi kelipatan skalar $\\vec{BC} = k \\cdot \\vec{AB}$.",
          "bestSolution": "**Diketahui:**\n- Titik $A(1, 2, 3)$, $B(2, 4, 5)$, dan $C(x, 8, y)$.\n- Ketiga titik kolinier (segaris).\n\n**Ditanya:** Nilai $x + y$.\n\n**Langkah Penyelesaian:**\n1. Hitung vektor $\\vec{AB}$:\n$$\\vec{AB} = B - A = \\begin{pmatrix} 2 - 1 \\\\ 4 - 2 \\\\ 5 - 3 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$$\n2. Hitung vektor $\\vec{BC}$:\n$$\\vec{BC} = C - B = \\begin{pmatrix} x - 2 \\\\ 8 - 4 \\\\ y - 5 \\end{pmatrix} = \\begin{pmatrix} x - 2 \\\\ 4 \\\\ y - 5 \\end{pmatrix}$$\n3. Karena kolinier, $\\vec{BC}$ merupakan kelipatan skalar dari $\\vec{AB}$, yaitu $\\vec{BC} = k\\,\\vec{AB}$:\n$$\\begin{pmatrix} x - 2 \\\\ 4 \\\\ y - 5 \\end{pmatrix} = k\\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$$\n4. Dari komponen kedua: $4 = 2k \\implies k = 2$. Substitusikan $k = 2$ ke komponen lain:\n$$x - 2 = 2(1) \\implies x = 4$$\n$$y - 5 = 2(2) \\implies y = 9$$\n5. Jumlahkan nilai $x$ dan $y$:\n$$x + y = 4 + 9 = 13$$\n\n**Jawaban:** Nilai $x + y$ adalah $13$ (Opsi C)."
        },
        {
          "id": "sma10-b3-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pada segitiga $ABC$, diketahui $\\vec{AB} = \\vec{u}$ dan $\\vec{AC} = \\vec{v}$. Jika $D$ titik tengah $BC$, vektor $\\vec{AD}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{1}{2}(\\vec{u} - \\vec{v})"
            },
            {
              "key": "B",
              "text": "\\frac{1}{2}(\\vec{u} + \\vec{v})"
            },
            {
              "key": "C",
              "text": "\\vec{u} + \\frac{1}{2}\\vec{v}"
            },
            {
              "key": "D",
              "text": "\\frac{1}{2}\\vec{u} + \\vec{v}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Nyatakan $\\vec{AD}$ melalui lintasan $\\vec{AB} + \\vec{BD}$ dengan $\\vec{BD} = \\frac{1}{2}\\vec{BC}$, dan ingat bahwa $\\vec{BC} = \\vec{AC} - \\vec{AB}$.",
          "bestSolution": "**Diketahui:**\n- Segitiga $ABC$ dengan $\\vec{AB} = \\vec{u}$ dan $\\vec{AC} = \\vec{v}$.\n- $D$ adalah titik tengah $BC$.\n\n**Ditanya:** Vektor $\\vec{AD}$.\n\n**Langkah Penyelesaian:**\n1. Nyatakan $\\vec{BC}$ dalam vektor posisi dari $A$:\n$$\\vec{BC} = \\vec{AC} - \\vec{AB} = \\vec{v} - \\vec{u}$$\n2. Karena $D$ titik tengah $BC$, maka:\n$$\\vec{BD} = \\frac{1}{2}\\vec{BC} = \\frac{1}{2}(\\vec{v} - \\vec{u})$$\n3. Gunakan lintasan $\\vec{AD} = \\vec{AB} + \\vec{BD}$:\n$$\\vec{AD} = \\vec{u} + \\frac{1}{2}(\\vec{v} - \\vec{u})$$\n$$\\vec{AD} = \\vec{u} - \\frac{1}{2}\\vec{u} + \\frac{1}{2}\\vec{v} = \\frac{1}{2}\\vec{u} + \\frac{1}{2}\\vec{v}$$\n$$\\vec{AD} = \\frac{1}{2}(\\vec{u} + \\vec{v})$$\n\n**Jawaban:** Vektor $\\vec{AD}$ adalah $\\frac{1}{2}(\\vec{u} + \\vec{v})$ (Opsi B)."
        },
        {
          "id": "sma10-b3-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua gaya $F_1 = 10\\text{ N}$ arah $0^\\circ$ dan $F_2 = 10\\text{ N}$ arah $60^\\circ$ diimbangi oleh gaya $F_3$. Besar gaya $F_3$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "15\\text{ N}"
            },
            {
              "key": "B",
              "text": "20\\text{ N}"
            },
            {
              "key": "C",
              "text": "10\\sqrt{2}\\text{ N}"
            },
            {
              "key": "D",
              "text": "10\\sqrt{3}\\text{ N}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Agar seimbang, besar gaya penyeimbang $F_3$ harus sama dengan besar resultan kedua gaya lainnya: $R = \\sqrt{F_1^2 + F_2^2 + 2 F_1 F_2 \\cos \\theta}$ dengan $\\theta$ adalah selisih sudut kedua gaya.",
          "bestSolution": "**Diketahui:**\n- $F_1 = 10\\text{ N}$ dengan arah $0^\\circ$.\n- $F_2 = 10\\text{ N}$ dengan arah $60^\\circ$.\n- Gaya $F_3$ mengimbangi kedua gaya tersebut.\n\n**Ditanya:** Besar gaya $F_3$.\n\n**Langkah Penyelesaian:**\n1. Hitung besar resultan $F_1$ dan $F_2$ dengan sudut apit $\\theta = 60^\\circ - 0^\\circ = 60^\\circ$:\n$$R = \\sqrt{F_1^2 + F_2^2 + 2F_1F_2\\cos\\theta}$$\n2. Substitusikan $F_1 = 10\\text{ N}$, $F_2 = 10\\text{ N}$, dan $\\cos 60^\\circ = \\frac{1}{2}$:\n$$R = \\sqrt{10^2 + 10^2 + 2(10)(10)\\left(\\frac{1}{2}\\right)}$$\n$$R = \\sqrt{100 + 100 + 100} = \\sqrt{300}$$\n3. Sederhanakan bentuk akar:\n$$R = \\sqrt{100 \\cdot 3} = 10\\sqrt{3}\\text{ N}$$\n4. Agar seimbang, gaya $F_3$ harus sama besar dengan resultan dan berlawanan arah, sehingga besar $F_3 = R$.\n\n**Jawaban:** Besar gaya $F_3$ adalah $10\\sqrt{3}\\text{ N}$ (Opsi D)."
        }
      ]
    },
    {
      "id": "sma10-bab4-trigonometri",
      "title": "Bab 4: Trigonometri",
      "track": "wajib",
      "summary": {
        "overview": "Bagaimanakah para astronom zaman dahulu mengukur jarak dari bumi ke bulan tanpa pernah terbang ke luar angkasa? Bagaimanakah para insinyur mengukur tinggi puncak gunung atau menara telekomunikasi yang menjulang tanpa harus memanjat puncaknya? Jawabannya terletak pada keindahan ilmu ukur sudut dan segitiga: Trigonometri. Dalam sistem penentuan posisi global (GPS) modern dan navigasi penerbangan pesawat terbang komersial, algoritma trigonometri terus bekerja di latar belakang untuk menghitung koordinat lokasi secara real-time.\n\nKata trigonometri berasal dari bahasa Yunani, trigonon (tiga sudut) dan metron (mengukur). Berawal dari perbandingan panjang sisi-sisi pada segitiga siku-siku, matematikawan merumuskan rasio sinus, kosinus, dan tangen. Dengan bantuan instrumen sederhana seperti klinometer untuk membidik sudut elevasi pandang, tinggi objek arsitektur raksasa dapat dihitung secara presisi menggunakan aljabar trigonometri.\n\nBab ini menuntun siswa menguasai rasio trigonometri dasar pada segitiga siku-siku (sinus, kosinus, tangen), menghafal dan memahami nilai perbandingan sudut-sudut istimewa ($0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$), memahami sudut pada empat kuadran lingkaran satuan, serta menerapkan Aturan Sinus dan Aturan Kosinus untuk memecahkan problem pada segitiga sembarang.",
        "coreConcepts": [
          "Rasio Trigonometri Segitiga Siku-Siku: Untuk sudut lancip $\\alpha$:\n- Sinus: $\\sin \\alpha = \\frac{\\text{depan}}{\\text{miring}}$ (Demi)\n- Kosinus: $\\cos \\alpha = \\frac{\\text{samping}}{\\text{miring}}$ (Sami)\n- Tangen: $\\tan \\alpha = \\frac{\\text{depan}}{\\text{samping}}$ (Desa).",
          "Nilai Sudut Istimewa:\n- $30^\\circ$: $\\sin = \\frac{1}{2}, \\cos = \\frac{1}{2}\\sqrt{3}, \\tan = \\frac{1}{3}\\sqrt{3}$\n- $45^\\circ$: $\\sin = \\frac{1}{2}\\sqrt{2}, \\cos = \\frac{1}{2}\\sqrt{2}, \\tan = 1$\n- $60^\\circ$: $\\sin = \\frac{1}{2}\\sqrt{3}, \\cos = \\frac{1}{2}, \\tan = \\sqrt{3}$.",
          "Sudut Elevasi dan Sudut Depresi: Sudut elevasi adalah sudut dongak dari garis horizontal mata pengamat ke arah objek di atas. Sudut depresi adalah sudut tunduk dari garis horizontal ke arah objek di bawah.",
          "Aturan Sinus (Segitiga Sembarang): $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R$. Digunakan jika diketahui sisi dan sudut yang saling berhadapan.",
          "Aturan Kosinus (Segitiga Sembarang): $a^2 = b^2 + c^2 - 2bc \\cos A$. Digunakan jika diketahui dua sisi dan satu sudut apit (sisi-sudut-sisi) atau ketiga sisinya."
        ],
        "workedExamples": [
          {
            "title": "Mengukur Ketinggian Tiang Bendera Menggunakan Tangen",
            "problem": "Seorang siswa dengan tinggi mata 1,5 meter berdiri sejauh 12 meter dari pangkal tiang bendera. Ia memandang puncak tiang dengan sudut elevasi $45^\\circ$. Berapakah tinggi sebenarnya tiang bendera tersebut?",
            "solution": "Langkah 1: Identifikasi variabel geometris:\n- Jarak horizontal (samping): $x = 12\\text{ meter}$\n- Sudut elevasi: $\\alpha = 45^\\circ$\n- Tinggi pengamat: $h_0 = 1{,}5\\text{ meter}$\n\nLangkah 2: Gunakan perbandingan tangen untuk mencari tinggi di atas mata pengamat ($y$):\n$$\\tan 45^\\circ = \\frac{\\text{depan}}{\\text{samping}} = \\frac{y}{12}$$\n$$1 = \\frac{y}{12} \\implies y = 12\\text{ meter}$$\n\nLangkah 3: Jumlahkan dengan tinggi pengamat:\n$$\\text{Tinggi tiang} = y + h_0 = 12 + 1{,}5 = 13{,}5\\text{ meter}$$\nJadi, tinggi tiang bendera tersebut adalah **13,5 meter**."
          },
          {
            "title": "Menghitung Jarak dengan Aturan Kosinus",
            "problem": "Pada segitiga $ABC$, diketahui panjang sisi $b = 6\\text{ cm}$, sisi $c = 10\\text{ cm}$, dan sudut apit $\\angle A = 60^\\circ$. Berapakah panjang sisi $a$?",
            "solution": "Langkah 1: Terapkan Aturan Kosinus:\n$$a^2 = b^2 + c^2 - 2bc \\cos A$$\n\nLangkah 2: Masukkan nilai yang diketahui:\n$$a^2 = 6^2 + 10^2 - 2(6)(10) \\cos 60^\\circ$$\n$$a^2 = 36 + 100 - 120 \\left(\\frac{1}{2}\\right) = 136 - 60 = 76$$\n\nLangkah 3: Tarik akar kuadrat:\n$$a = \\sqrt{76} = \\sqrt{4 \\times 19} = 2\\sqrt{19}\\text{ cm}$$\nPanjang sisi $a$ adalah **$2\\sqrt{19}\\text{ cm}$**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Perbandingan Dasar Siku-Siku",
            "formula": "\\sin\\alpha = \\frac{\\text{de}}{\\text{mi}}, \\; \\cos\\alpha = \\frac{\\text{sa}}{\\text{mi}}, \\; \\tan\\alpha = \\frac{\\text{de}}{\\text{sa}}"
          },
          {
            "label": "Aturan Sinus",
            "formula": "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}"
          },
          {
            "label": "Aturan Kosinus",
            "formula": "a^2 = b^2 + c^2 - 2bc\\cos A"
          }
        ],
        "misconceptions": [
          "Menerapkan perbandingan Demi, Sami, Desa pada segitiga yang BUKAN siku-siku. Pada segitiga sembarang wajib menggunakan Aturan Sinus atau Aturan Kosinus.",
          "Lupa menambahkan tinggi mata pengamat saat menghitung total ketinggian objek pada persoalan sudut elevasi."
        ],
        "tutorTip": "Ingat singkatan legendaris: Sin-De-Mi (Sinus = Depan/Miring), Cos-Sa-Mi (Kosinus = Samping/Miring), Tan-De-Sa (Tangen = Depan/Samping)!"
      },
      "questions": [
        {
          "id": "sma10-b4-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Pada segitiga siku-siku $ABC$ dengan siku-siku di $B$, panjang sisi $AB = 8\\text{ cm}$ dan sisi $BC = 6\\text{ cm}$. Nilai $\\sin \\angle A$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{4}{5}$"
            },
            {
              "key": "B",
              "text": "$\\frac{3}{5}$"
            },
            {
              "key": "C",
              "text": "$\\frac{3}{4}$"
            },
            {
              "key": "D",
              "text": "$\\frac{4}{3}$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan definisi $\\sin \\angle A = \\frac{\\text{sisi depan}}{\\text{sisi miring}}$ setelah menentukan panjang sisi miring dengan teorema Pythagoras.",
          "bestSolution": "**Diketahui:**\n- Segitiga siku-siku $ABC$ dengan siku-siku di $B$.\n- Panjang $AB = 8\\text{ cm}$ dan $BC = 6\\text{ cm}$.\n\n**Ditanya:** Nilai $\\sin \\angle A$.\n\n**Langkah Penyelesaian:**\n1. Hitung panjang sisi miring $AC$ menggunakan teorema Pythagoras:\n$$AC = \\sqrt{AB^2 + BC^2} = \\sqrt{8^2 + 6^2} = \\sqrt{64 + 36} = \\sqrt{100} = 10\\text{ cm}$$\n2. Sisi di depan sudut $A$ adalah $BC = 6\\text{ cm}$, sedangkan sisi miringnya adalah $AC = 10\\text{ cm}$. Gunakan definisi sinus:\n$$\\sin \\angle A = \\frac{\\text{sisi depan}}{\\text{sisi miring}} = \\frac{BC}{AC} = \\frac{6}{10} = \\frac{3}{5}$$\nJadi, nilai $\\sin \\angle A$ adalah $\\frac{3}{5}$.\n\n**Jawaban:** $\\frac{3}{5}$ (Opsi B).",
          "visual": {
            "type": "right-triangle",
            "props": {
              "title": "Segitiga Siku-Siku ABC",
              "caption": "*Siku-siku di B. Menentukan sin ∠A = depan (BC) / miring (AC)",
              "baseLabel": "AB = 8 cm",
              "heightLabel": "BC = 6 cm",
              "hypLabel": "AC = ? cm",
              "vertices": {
                "right": "B",
                "top": "C",
                "far": "A"
              }
            }
          }
        },
        {
          "id": "sma10-b4-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai dari ekspresi trigonometri $\\sin 30^\\circ + \\cos 60^\\circ - \\tan 45^\\circ$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "1"
            },
            {
              "key": "B",
              "text": "$\\frac{1}{2}$"
            },
            {
              "key": "C",
              "text": "0"
            },
            {
              "key": "D",
              "text": "-1"
            }
          ],
          "correctAnswer": "C",
          "hint": "Substitusikan nilai sudut istimewa $\\sin 30^\\circ$, $\\cos 60^\\circ$, dan $\\tan 45^\\circ$ ke dalam ekspresi.",
          "bestSolution": "**Diketahui:**\n- Ekspresi trigonometri $\\sin 30^\\circ + \\cos 60^\\circ - \\tan 45^\\circ$.\n- Nilai sudut istimewa: $\\sin 30^\\circ = \\frac{1}{2}$, $\\cos 60^\\circ = \\frac{1}{2}$, dan $\\tan 45^\\circ = 1$.\n\n**Ditanya:** Nilai ekspresi tersebut.\n\n**Langkah Penyelesaian:**\n1. Substitusikan nilai sudut istimewa ke dalam ekspresi:\n$$\\sin 30^\\circ + \\cos 60^\\circ - \\tan 45^\\circ = \\frac{1}{2} + \\frac{1}{2} - 1$$\n2. Hitung operasi penjumlahan dan pengurangan dari kiri:\n$$\\frac{1}{2} + \\frac{1}{2} = 1 \\implies 1 - 1 = 0$$\nHasil akhirnya adalah $0$.\n\n**Jawaban:** $0$ (Opsi C)."
        },
        {
          "id": "sma10-b4-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Seorang pengamat mengamati puncak menara dari jarak 20 meter di atas tanah datar. Jika sudut elevasi yang terbentuk adalah $60^\\circ$ dan tinggi mata pengamat diabaikan, maka tinggi menara tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{20}{3}\\sqrt{3}\\text{ meter}$"
            },
            {
              "key": "B",
              "text": "$40\\text{ meter}$"
            },
            {
              "key": "C",
              "text": "$20\\text{ meter}$"
            },
            {
              "key": "D",
              "text": "$20\\sqrt{3}\\text{ meter}$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan perbandingan trigonometri $\\tan \\theta = \\frac{\\text{depan}}{\\text{samping}}$ pada segitiga siku-siku.",
          "bestSolution": "**Diketahui:**\n- Jarak mendatar pengamat ke menara $= 20\\text{ meter}$.\n- Sudut elevasi ke puncak menara $= 60^\\circ$.\n- Tinggi mata pengamat diabaikan.\n\n**Ditanya:** Tinggi menara.\n\n**Langkah Penyelesaian:**\n1. Misalkan tinggi menara adalah $t$. Pada segitiga siku-siku yang terbentuk, $t$ adalah sisi depan sudut elevasi dan $20\\text{ meter}$ adalah sisi sampingnya. Gunakan perbandingan tangen:\n$$\\tan 60^\\circ = \\frac{\\text{sisi depan}}{\\text{sisi samping}} = \\frac{t}{20}$$\n2. Substitusikan $\\tan 60^\\circ = \\sqrt{3}$, lalu kalikan kedua ruas dengan $20$:\n$$\\sqrt{3} = \\frac{t}{20} \\implies t = 20\\sqrt{3}\\text{ meter}$$\nJadi, tinggi menara adalah $20\\sqrt{3}\\text{ meter}$.\n\n**Jawaban:** $20\\sqrt{3}\\text{ meter}$ (Opsi D)."
        },
        {
          "id": "sma10-b4-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pada segitiga sembarang $ABC$, panjang sisi $a = 8\\text{ cm}$, sisi $b = 10\\text{ cm}$, dan sudut apit $\\angle C = 60^\\circ$. Panjang sisi $c$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$2\\sqrt{19}\\text{ cm}$"
            },
            {
              "key": "B",
              "text": "$\\sqrt{84}\\text{ cm}$"
            },
            {
              "key": "C",
              "text": "$2\\sqrt{21}\\text{ cm}$"
            },
            {
              "key": "D",
              "text": "$6\\text{ cm}$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan aturan kosinus $c^2 = a^2 + b^2 - 2ab \\cos C$ untuk mencari panjang sisi $c$.",
          "bestSolution": "**Diketahui:**\n- Segitiga sembarang $ABC$ dengan $a = 8\\text{ cm}$, $b = 10\\text{ cm}$, dan $\\angle C = 60^\\circ$.\n- Sisi $c$ berhadapan dengan sudut $C$.\n\n**Ditanya:** Panjang sisi $c$.\n\n**Langkah Penyelesaian:**\n1. Gunakan aturan kosinus:\n$$c^2 = a^2 + b^2 - 2ab \\cos C$$\n2. Substitusikan panjang sisi dan sudut yang diketahui, dengan $\\cos 60^\\circ = \\frac{1}{2}$:\n$$c^2 = 8^2 + 10^2 - 2(8)(10)\\cos 60^\\circ = 64 + 100 - 160\\left(\\frac{1}{2}\\right)$$\n$$c^2 = 164 - 80 = 84$$\n3. Sederhanakan bentuk akar:\n$$c = \\sqrt{84} = \\sqrt{4 \\times 21} = 2\\sqrt{21}\\text{ cm}$$\nJadi, panjang sisi $c$ adalah $2\\sqrt{21}\\text{ cm}$.\n\n**Jawaban:** $2\\sqrt{21}\\text{ cm}$ (Opsi C)."
        },
        {
          "id": "sma10-b4-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai dari $\\cos 60^\\circ + \\sin 30^\\circ$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{1}{2}\\sqrt{3}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{2}"
            },
            {
              "key": "C",
              "text": "\\sqrt{3}"
            },
            {
              "key": "D",
              "text": "1"
            }
          ],
          "correctAnswer": "D",
          "hint": "Substitusikan nilai sudut istimewa $\\cos 60^\\circ$ dan $\\sin 30^\\circ$.",
          "bestSolution": "**Diketahui:**\n- Ekspresi $\\cos 60^\\circ + \\sin 30^\\circ$.\n- Keduanya merupakan sudut istimewa dengan $\\cos 60^\\circ = \\frac{1}{2}$ dan $\\sin 30^\\circ = \\frac{1}{2}$.\n\n**Ditanya:** Nilai ekspresi tersebut.\n\n**Langkah Penyelesaian:**\n1. Substitusikan nilai sudut istimewa ke dalam ekspresi:\n$$\\cos 60^\\circ + \\sin 30^\\circ = \\frac{1}{2} + \\frac{1}{2}$$\n2. Jumlahkan kedua pecahan:\n$$\\frac{1}{2} + \\frac{1}{2} = \\frac{2}{2} = 1$$\nJadi, nilai $\\cos 60^\\circ + \\sin 30^\\circ$ adalah $1$.\n\n**Jawaban:** $1$ (Opsi D)."
        },
        {
          "id": "sma10-b4-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika $\\sin A = \\frac{3}{5}$ dengan $A$ lancip, maka nilai $\\tan A$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{3}{4}"
            },
            {
              "key": "B",
              "text": "\\frac{4}{3}"
            },
            {
              "key": "C",
              "text": "\\frac{4}{5}"
            },
            {
              "key": "D",
              "text": "\\frac{3}{5}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan hubungan $\\sin A$ dan teorema Pythagoras untuk mencari panjang sisi samping, lalu tentukan $\\tan A$.",
          "bestSolution": "**Diketahui:**\n- $\\sin A = \\frac{3}{5}$ dan sudut $A$ lancip.\n- Karena $A$ lancip, semua perbandingan trigonometri bernilai positif.\n\n**Ditanya:** Nilai $\\tan A$.\n\n**Langkah Penyelesaian:**\n1. Ingat bahwa $\\sin A = \\frac{\\text{sisi depan}}{\\text{sisi miring}}$. Ambil sisi depan $= 3$ dan sisi miring $= 5$.\n2. Cari panjang sisi samping dengan teorema Pythagoras:\n$$\\text{sisi samping} = \\sqrt{5^2 - 3^2} = \\sqrt{25 - 9} = \\sqrt{16} = 4$$\n3. Hitung tangen sebagai perbandingan sisi depan terhadap sisi samping:\n$$\\tan A = \\frac{\\text{sisi depan}}{\\text{sisi samping}} = \\frac{3}{4}$$\nJadi, nilai $\\tan A$ adalah $\\frac{3}{4}$.\n\n**Jawaban:** $\\frac{3}{4}$ (Opsi A)."
        },
        {
          "id": "sma10-b4-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai dari $\\sin 150^\\circ$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "-\\frac{1}{2}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{2}"
            },
            {
              "key": "C",
              "text": "\\frac{1}{2}\\sqrt{3}"
            },
            {
              "key": "D",
              "text": "-\\frac{1}{2}\\sqrt{3}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan relasi sudut di kuadran II: $\\sin(180^\\circ - \\alpha) = \\sin \\alpha$.",
          "bestSolution": "**Diketahui:**\n- Sudut $150^\\circ$ berada di Kuadran II sehingga nilai sinusnya positif.\n- Sudut relasinya terhadap $180^\\circ$ adalah $180^\\circ - 150^\\circ = 30^\\circ$.\n\n**Ditanya:** Nilai $\\sin 150^\\circ$.\n\n**Langkah Penyelesaian:**\n1. Gunakan sifat sudut berelasi di Kuadran II:\n$$\\sin(180^\\circ - \\alpha) = \\sin \\alpha$$\n2. Substitusikan $\\alpha = 30^\\circ$:\n$$\\sin 150^\\circ = \\sin(180^\\circ - 30^\\circ) = \\sin 30^\\circ$$\n3. Nilai $\\sin 30^\\circ = \\frac{1}{2}$, sehingga $\\sin 150^\\circ = \\frac{1}{2}$.\n\n**Jawaban:** $\\frac{1}{2}$ (Opsi B)."
        },
        {
          "id": "sma10-b4-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai dari $\\cos 240^\\circ$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{1}{2}"
            },
            {
              "key": "B",
              "text": "-\\frac{1}{2}"
            },
            {
              "key": "C",
              "text": "-\\frac{1}{2}\\sqrt{3}"
            },
            {
              "key": "D",
              "text": "\\frac{1}{2}\\sqrt{3}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan relasi sudut di kuadran III: $\\cos(180^\\circ + \\alpha) = -\\cos \\alpha$.",
          "bestSolution": "**Diketahui:**\n- Sudut $240^\\circ$ berada di Kuadran III sehingga nilai kosinusnya negatif.\n- Sudut ini dapat ditulis sebagai $180^\\circ + 60^\\circ$.\n\n**Ditanya:** Nilai $\\cos 240^\\circ$.\n\n**Langkah Penyelesaian:**\n1. Gunakan sifat sudut berelasi di Kuadran III:\n$$\\cos(180^\\circ + \\alpha) = -\\cos \\alpha$$\n2. Substitusikan $\\alpha = 60^\\circ$:\n$$\\cos 240^\\circ = \\cos(180^\\circ + 60^\\circ) = -\\cos 60^\\circ$$\n3. Karena $\\cos 60^\\circ = \\frac{1}{2}$, diperoleh:\n$$\\cos 240^\\circ = -\\frac{1}{2}$$\n\n**Jawaban:** $-\\frac{1}{2}$ (Opsi B)."
        },
        {
          "id": "sma10-b4-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk sederhana dari $(1 - \\sin^2 \\theta)(1 + \\tan^2 \\theta)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\cos^2 \\theta"
            },
            {
              "key": "B",
              "text": "\\sin^2 \\theta"
            },
            {
              "key": "C",
              "text": "\\tan^2 \\theta"
            },
            {
              "key": "D",
              "text": "1"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan identitas Pythagoras trigonometri dasar $\\sin^2\\theta + \\cos^2\\theta = 1$ serta $1 + \\tan^2\\theta = \\sec^2\\theta$.",
          "bestSolution": "**Diketahui:**\n- Bentuk $(1 - \\sin^2 \\theta)(1 + \\tan^2 \\theta)$.\n- Identitas dasar: $\\sin^2 \\theta + \\cos^2 \\theta = 1$ dan $1 + \\tan^2 \\theta = \\sec^2 \\theta$.\n\n**Ditanya:** Bentuk sederhana dari ekspresi tersebut.\n\n**Langkah Penyelesaian:**\n1. Gunakan identitas Pythagoras untuk menyederhanakan masing-masing faktor:\n$$1 - \\sin^2 \\theta = \\cos^2 \\theta$$\n$$1 + \\tan^2 \\theta = \\sec^2 \\theta = \\frac{1}{\\cos^2 \\theta}$$\n2. Kalikan kedua hasil tersebut:\n$$(1 - \\sin^2 \\theta)(1 + \\tan^2 \\theta) = \\cos^2 \\theta \\cdot \\frac{1}{\\cos^2 \\theta} = 1$$\nJadi, bentuk sederhananya adalah $1$.\n\n**Jawaban:** $1$ (Opsi D)."
        },
        {
          "id": "sma10-b4-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pengamat melihat puncak menara dengan sudut elevasi $45^\\circ$ dari jarak mendatar 30 meter. Tinggi menara adalah...",
          "options": [
            {
              "key": "A",
              "text": "30\\sqrt{3} meter"
            },
            {
              "key": "B",
              "text": "30 meter"
            },
            {
              "key": "C",
              "text": "15 meter"
            },
            {
              "key": "D",
              "text": "15\\sqrt{2} meter"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan perbandingan tangen untuk sudut elevasi $45^\\circ$.",
          "bestSolution": "**Diketahui:**\n- Jarak mendatar pengamat ke menara $= 30\\text{ meter}$.\n- Sudut elevasi $= 45^\\circ$.\n\n**Ditanya:** Tinggi menara.\n\n**Langkah Penyelesaian:**\n1. Misalkan tinggi menara $t$. Pada segitiga siku-siku, tinggi menara adalah sisi depan dan jarak mendatar adalah sisi samping sudut elevasi. Gunakan rumus tangen:\n$$\\tan 45^\\circ = \\frac{t}{30}$$\n2. Karena $\\tan 45^\\circ = 1$, kalikan kedua ruas dengan $30$:\n$$1 = \\frac{t}{30} \\implies t = 30\\text{ meter}$$\nJadi, tinggi menara adalah $30\\text{ meter}$.\n\n**Jawaban:** $30\\text{ meter}$ (Opsi B)."
        },
        {
          "id": "sma10-b4-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pada segitiga $ABC$, sisi $a = 6\\text{ cm}$, sudut $A = 30^\\circ$, dan sudut $B = 45^\\circ$. Panjang sisi $b$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "6\\sqrt{2}\\text{ cm}"
            },
            {
              "key": "B",
              "text": "3\\sqrt{2}\\text{ cm}"
            },
            {
              "key": "C",
              "text": "6\\sqrt{3}\\text{ cm}"
            },
            {
              "key": "D",
              "text": "4\\sqrt{2}\\text{ cm}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan aturan sinus $\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$.",
          "bestSolution": "**Diketahui:**\n- Pada segitiga $ABC$: $a = 6\\text{ cm}$, $\\angle A = 30^\\circ$, dan $\\angle B = 45^\\circ$.\n- Sisi $b$ berhadapan dengan sudut $B$.\n\n**Ditanya:** Panjang sisi $b$.\n\n**Langkah Penyelesaian:**\n1. Gunakan aturan sinus:\n$$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} \\implies b = \\frac{a \\cdot \\sin B}{\\sin A}$$\n2. Substitusikan nilai yang diketahui, dengan $\\sin 45^\\circ = \\frac{1}{2}\\sqrt{2}$ dan $\\sin 30^\\circ = \\frac{1}{2}$:\n$$b = \\frac{6 \\cdot \\frac{1}{2}\\sqrt{2}}{\\frac{1}{2}} = 6\\sqrt{2}\\text{ cm}$$\nJadi, panjang sisi $b$ adalah $6\\sqrt{2}\\text{ cm}$.\n\n**Jawaban:** $6\\sqrt{2}\\text{ cm}$ (Opsi A)."
        },
        {
          "id": "sma10-b4-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pada segitiga $ABC$, diketahui $b = 5\\text{ cm}$, $c = 8\\text{ cm}$, dan sudut $A = 60^\\circ$. Panjang sisi $a$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "8 cm"
            },
            {
              "key": "B",
              "text": "6 cm"
            },
            {
              "key": "C",
              "text": "7 cm"
            },
            {
              "key": "D",
              "text": "\\sqrt{53} cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan aturan kosinus untuk mencari panjang sisi $a$.",
          "bestSolution": "**Diketahui:**\n- Segitiga $ABC$ dengan $b = 5\\text{ cm}$, $c = 8\\text{ cm}$, dan $\\angle A = 60^\\circ$.\n- Sisi $a$ berhadapan dengan sudut $A$.\n\n**Ditanya:** Panjang sisi $a$.\n\n**Langkah Penyelesaian:**\n1. Gunakan aturan kosinus:\n$$a^2 = b^2 + c^2 - 2bc \\cos A$$\n2. Substitusikan nilai yang diketahui dan $\\cos 60^\\circ = \\frac{1}{2}$:\n$$a^2 = 5^2 + 8^2 - 2(5)(8)\\left(\\frac{1}{2}\\right)$$\n$$a^2 = 25 + 64 - 40 = 49$$\n3. Ambil akar positif karena $a$ adalah panjang sisi:\n$$a = \\sqrt{49} = 7\\text{ cm}$$\nJadi, panjang sisi $a$ adalah $7\\text{ cm}$.\n\n**Jawaban:** $7\\text{ cm}$ (Opsi C)."
        },
        {
          "id": "sma10-b4-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Luas segitiga dengan dua sisi 10 cm dan 12 cm serta sudut apit $30^\\circ$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "60 cm^2"
            },
            {
              "key": "B",
              "text": "30\\sqrt{3} cm^2"
            },
            {
              "key": "C",
              "text": "45 cm^2"
            },
            {
              "key": "D",
              "text": "30 cm^2"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus luas segitiga dengan dua sisi dan satu sudut apit: $L = \\frac{1}{2}ab \\sin C$.",
          "bestSolution": "**Diketahui:**\n- Dua sisi segitiga: $10\\text{ cm}$ dan $12\\text{ cm}$.\n- Sudut apit kedua sisi tersebut $= 30^\\circ$.\n\n**Ditanya:** Luas segitiga.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus luas segitiga dengan dua sisi dan sudut apit:\n$$L = \\frac{1}{2}ab \\sin C$$\n2. Substitusikan $a = 10\\text{ cm}$, $b = 12\\text{ cm}$, dan $\\sin 30^\\circ = \\frac{1}{2}$:\n$$L = \\frac{1}{2} \\times 10 \\times 12 \\times \\sin 30^\\circ = 60 \\times \\frac{1}{2} = 30\\text{ cm}^2$$\nJadi, luas segitiga tersebut adalah $30\\text{ cm}^2$.\n\n**Jawaban:** $30\\text{ cm}^2$ (Opsi D)."
        },
        {
          "id": "sma10-b4-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika $\\tan \\alpha = -\\frac{4}{3}$ di Kuadran II, maka nilai $\\cos \\alpha$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{3}{5}"
            },
            {
              "key": "B",
              "text": "-\\frac{4}{5}"
            },
            {
              "key": "C",
              "text": "\\frac{4}{5}"
            },
            {
              "key": "D",
              "text": "-\\frac{3}{5}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan segitiga siku-siku atau identitas $1 + \\tan^2\\alpha = \\sec^2\\alpha$, dan perhatikan tanda perbandingan trigonometri di Kuadran II.",
          "bestSolution": "**Diketahui:**\n- $\\tan \\alpha = -\\frac{4}{3}$.\n- Sudut $\\alpha$ berada di Kuadran II, sehingga $\\sin \\alpha$ positif dan $\\cos \\alpha$ negatif.\n\n**Ditanya:** Nilai $\\cos \\alpha$.\n\n**Langkah Penyelesaian:**\n1. Tangen adalah perbandingan sisi depan terhadap sisi samping. Karena $\\tan \\alpha = -\\frac{4}{3}$ di Kuadran II, ambil sisi depan $= 4$ dan sisi samping $= -3$ (negatif karena absis di Kuadran II negatif).\n2. Cari panjang sisi miring dengan teorema Pythagoras:\n$$r = \\sqrt{4^2 + (-3)^2} = \\sqrt{16 + 9} = \\sqrt{25} = 5$$\n3. Kosinus adalah perbandingan sisi samping terhadap sisi miring:\n$$\\cos \\alpha = \\frac{-3}{5} = -\\frac{3}{5}$$\nNilai negatif ini sesuai dengan posisi sudut di Kuadran II.\n\n**Jawaban:** $-\\frac{3}{5}$ (Opsi D)."
        },
        {
          "id": "sma10-b4-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai dari $\\frac{\\sin 120^\\circ \\cdot \\cos 300^\\circ}{\\tan 225^\\circ}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{1}{4}\\sqrt{3}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{2}\\sqrt{3}"
            },
            {
              "key": "C",
              "text": "\\frac{1}{4}"
            },
            {
              "key": "D",
              "text": "\\frac{1}{2}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ubah setiap nilai sudut ke kuadran masing-masing dan hitung nilai trigonometrinya.",
          "bestSolution": "**Diketahui:**\n- Ekspresi $\\frac{\\sin 120^\\circ \\cdot \\cos 300^\\circ}{\\tan 225^\\circ}$.\n\n**Ditanya:** Nilai ekspresi tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan nilai tiap sudut menggunakan relasi kuadran:\n$$\\sin 120^\\circ = \\sin(180^\\circ - 60^\\circ) = \\sin 60^\\circ = \\frac{1}{2}\\sqrt{3}$$\n$$\\cos 300^\\circ = \\cos(360^\\circ - 60^\\circ) = \\cos 60^\\circ = \\frac{1}{2}$$\n$$\\tan 225^\\circ = \\tan(180^\\circ + 45^\\circ) = \\tan 45^\\circ = 1$$\n2. Substitusikan ke dalam ekspresi:\n$$\\frac{\\frac{1}{2}\\sqrt{3} \\cdot \\frac{1}{2}}{1} = \\frac{\\frac{1}{4}\\sqrt{3}}{1} = \\frac{1}{4}\\sqrt{3}$$\nJadi, nilai ekspresinya adalah $\\frac{1}{4}\\sqrt{3}$.\n\n**Jawaban:** $\\frac{1}{4}\\sqrt{3}$ (Opsi A)."
        },
        {
          "id": "sma10-b4-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Kapal berlayar dari $A$ arah $060^\\circ$ sejauh 20 mil ke $B$, lalu arah $120^\\circ$ sejauh 20 mil ke $C$. Jarak $A$ ke $C$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "20\\sqrt{3} mil"
            },
            {
              "key": "B",
              "text": "20 mil"
            },
            {
              "key": "C",
              "text": "40 mil"
            },
            {
              "key": "D",
              "text": "30 mil"
            }
          ],
          "correctAnswer": "A",
          "hint": "Sudut apit $B$ adalah $120^\\circ$. Gunakan aturan cosinus.",
          "bestSolution": "**Diketahui:**\n- Kapal berlayar dari $A$ ke $B$ sejauh $20\\text{ mil}$ dengan arah $060^\\circ$.\n- Dari $B$ ke $C$ sejauh $20\\text{ mil}$ dengan arah $120^\\circ$.\n\n**Ditanya:** Jarak $A$ ke $C$.\n\n**Langkah Penyelesaian:**\n1. Arah balik dari $B$ ke $A$ adalah $060^\\circ + 180^\\circ = 240^\\circ$, sedangkan arah $B$ ke $C$ adalah $120^\\circ$. Sudut di $B$ yang mengapit kedua sisi adalah:\n$$\\angle ABC = 240^\\circ - 120^\\circ = 120^\\circ$$\n2. Gunakan aturan kosinus pada segitiga $ABC$ dengan $AB = 20$ dan $BC = 20$:\n$$AC^2 = AB^2 + BC^2 - 2(AB)(BC)\\cos 120^\\circ$$\n$$AC^2 = 20^2 + 20^2 - 2(20)(20)\\left(-\\frac{1}{2}\\right)$$\n$$AC^2 = 400 + 400 + 400 = 1200$$\n3. Sederhanakan bentuk akar:\n$$AC = \\sqrt{1200} = \\sqrt{400 \\times 3} = 20\\sqrt{3}\\text{ mil}$$\nJadi, jarak dari $A$ ke $C$ adalah $20\\sqrt{3}\\text{ mil}$.\n\n**Jawaban:** $20\\sqrt{3}\\text{ mil}$ (Opsi A)."
        },
        {
          "id": "sma10-b4-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Bentuk sederhana dari $\\frac{\\sin x}{1 + \\cos x} + \\frac{1 + \\cos x}{\\sin x}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "2\\sec x"
            },
            {
              "key": "B",
              "text": "2\\tan x"
            },
            {
              "key": "C",
              "text": "2\\csc x"
            },
            {
              "key": "D",
              "text": "\\csc x"
            }
          ],
          "correctAnswer": "C",
          "hint": "Samakan penyebut: $\\frac{\\sin^2 x + (1 + \\cos x)^2}{(1 + \\cos x)\\sin x}$.",
          "bestSolution": "**Diketahui:**\n- Bentuk $\\frac{\\sin x}{1 + \\cos x} + \\frac{1 + \\cos x}{\\sin x}$ dengan syarat penyebut tidak nol.\n\n**Ditanya:** Bentuk sederhana dari ekspresi tersebut.\n\n**Langkah Penyelesaian:**\n1. Samakan penyebut menjadi $(1 + \\cos x)\\sin x$:\n$$\\frac{\\sin x}{1 + \\cos x} + \\frac{1 + \\cos x}{\\sin x} = \\frac{\\sin^2 x + (1 + \\cos x)^2}{(1 + \\cos x)\\sin x}$$\n2. Jabarkan pembilang dan gunakan identitas $\\sin^2 x + \\cos^2 x = 1$:\n$$\\sin^2 x + (1 + \\cos x)^2 = \\sin^2 x + 1 + 2\\cos x + \\cos^2 x = 1 + 1 + 2\\cos x = 2(1 + \\cos x)$$\n3. Sederhanakan pecahan dengan membagi faktor $(1 + \\cos x)$:\n$$\\frac{2(1 + \\cos x)}{(1 + \\cos x)\\sin x} = \\frac{2}{\\sin x} = 2\\csc x$$\nJadi, bentuk sederhananya adalah $2\\csc x$.\n\n**Jawaban:** $2\\csc x$ (Opsi C)."
        },
        {
          "id": "sma10-b4-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Himpunan penyelesaian $2\\sin x - \\sqrt{3} = 0$ untuk $0^\\circ \\le x \\le 360^\\circ$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "{30^\\circ, 150^\\circ}"
            },
            {
              "key": "B",
              "text": "{60^\\circ, 120^\\circ}"
            },
            {
              "key": "C",
              "text": "{60^\\circ, 240^\\circ}"
            },
            {
              "key": "D",
              "text": "{60^\\circ, 300^\\circ}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan nilai $\\sin x = \\frac{\\sqrt{3}}{2}$, lalu cari sudut $x$ pada interval $0^\\circ \\le x \\le 360^\\circ$.",
          "bestSolution": "**Diketahui:**\n- Persamaan $2\\sin x - \\sqrt{3} = 0$ untuk $0^\\circ \\le x \\le 360^\\circ$.\n\n**Ditanya:** Himpunan penyelesaiannya.\n\n**Langkah Penyelesaian:**\n1. Isolasi $\\sin x$:\n$$2\\sin x = \\sqrt{3} \\implies \\sin x = \\frac{1}{2}\\sqrt{3}$$\n2. Nilai $\\sin x = \\frac{1}{2}\\sqrt{3}$ bernilai positif, sehingga solusi berada di Kuadran I dan Kuadran II. Sudut acuannya adalah $60^\\circ$ karena $\\sin 60^\\circ = \\frac{1}{2}\\sqrt{3}$.\n3. Solusi di Kuadran I: $x = 60^\\circ$. Solusi di Kuadran II:\n$$x = 180^\\circ - 60^\\circ = 120^\\circ$$\nKedua sudut berada dalam interval $0^\\circ \\le x \\le 360^\\circ$. Jadi, himpunan penyelesaiannya adalah $\\{60^\\circ, 120^\\circ\\}$.\n\n**Jawaban:** $\\{60^\\circ, 120^\\circ\\}$ (Opsi B)."
        },
        {
          "id": "sma10-b4-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Segitiga dengan sisi 5 cm, 6 cm, dan 7 cm memiliki kosinus sudut terbesar sama dengan...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{2}{5}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{7}"
            },
            {
              "key": "C",
              "text": "\\frac{1}{5}"
            },
            {
              "key": "D",
              "text": "\\frac{1}{6}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Sudut terbesar berhadapan dengan sisi terpanjang. Gunakan aturan kosinus.",
          "bestSolution": "**Diketahui:**\n- Segitiga dengan panjang sisi $5\\text{ cm}$, $6\\text{ cm}$, dan $7\\text{ cm}$.\n- Sudut terbesar berhadapan dengan sisi terpanjang, yaitu sisi $7\\text{ cm}$.\n\n**Ditanya:** Kosinus sudut terbesar.\n\n**Langkah Penyelesaian:**\n1. Misalkan sudut terbesar adalah $\\theta$ yang berhadapan dengan sisi $c = 7$, sedangkan sisi lainnya $a = 5$ dan $b = 6$ mengapit $\\theta$. Gunakan aturan kosinus:\n$$\\cos \\theta = \\frac{a^2 + b^2 - c^2}{2ab}$$\n2. Substitusikan panjang sisi:\n$$\\cos \\theta = \\frac{5^2 + 6^2 - 7^2}{2(5)(6)} = \\frac{25 + 36 - 49}{60}$$\n$$\\cos \\theta = \\frac{12}{60} = \\frac{1}{5}$$\nJadi, kosinus sudut terbesar adalah $\\frac{1}{5}$.\n\n**Jawaban:** $\\frac{1}{5}$ (Opsi C)."
        },
        {
          "id": "sma10-b4-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Nilai dari $\\sin^2 15^\\circ + \\sin^2 75^\\circ$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "1"
            },
            {
              "key": "B",
              "text": "\\frac{1}{2}"
            },
            {
              "key": "C",
              "text": "\\frac{1}{2}\\sqrt{3}"
            },
            {
              "key": "D",
              "text": "2"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan sifat sudut berelasi $\\sin(90^\\circ - \\alpha) = \\cos \\alpha$.",
          "bestSolution": "**Diketahui:**\n- Ekspresi $\\sin^2 15^\\circ + \\sin^2 75^\\circ$.\n\n**Ditanya:** Nilai ekspresi tersebut.\n\n**Langkah Penyelesaian:**\n1. Gunakan sifat sudut berelasi $\\sin(90^\\circ - \\alpha) = \\cos \\alpha$ dengan $\\alpha = 15^\\circ$:\n$$\\sin 75^\\circ = \\sin(90^\\circ - 15^\\circ) = \\cos 15^\\circ$$\n2. Substitusikan ke dalam ekspresi:\n$$\\sin^2 15^\\circ + \\sin^2 75^\\circ = \\sin^2 15^\\circ + \\cos^2 15^\\circ$$\n3. Gunakan identitas $\\sin^2 \\alpha + \\cos^2 \\alpha = 1$:\n$$\\sin^2 15^\\circ + \\cos^2 15^\\circ = 1$$\nJadi, nilai ekspresinya adalah $1$.\n\n**Jawaban:** $1$ (Opsi A)."
        }
      ]
    },
    {
      "id": "sma10-bab5-spltv-sptldv",
      "title": "Bab 5: Sistem Persamaan dan Pertidaksamaan Linear",
      "track": "wajib",
      "summary": {
        "overview": "Pengambilan keputusan dalam dunia usaha dan pengelolaan keuangan sering kali melibatkan beberapa variabel yang saling bergantung. Ketika seorang bendahara koperasi sekolah membeli kombinasi buku tulis, pensil, dan penghapus dalam berbagai paket belanjaan, atau seorang manajer produksi mengalokasikan stok bahan baku kain katun, benang, dan kancing untuk membuat tiga jenis pakaian, hubungan kuantitatif antarvariabel tersebut dimodelkan melalui Sistem Persamaan Linear Tiga Variabel (SPLTV). Analisis multi-variabel ini juga esensial dalam farmasi ketika meracik proporsi tiga zat aktif obat agar menghasilkan dosis terapi yang tepat.\n\nSementara itu, keterbatasan anggaran modal, kapasitas gudang penyimpanan barang, dan batas maksimum jam kerja mesin industri tidak dinyatakan dengan persamaan mutlak, melainkan dengan batasan batas (constraints) pertidaksamaan. Penggabungan beberapa kendala pertidaksamaan pada bidang koordinat Cartesius membentuk Sistem Pertidaksamaan Linear Dua Variabel (SPtLDV) yang menghasilkan Daerah Himpunan Penyelesaian (DHP).\n\nBab ini menuntun siswa menguasai teknik aljabar eliminasi dan substitusi untuk menyelesaikan SPLTV secara terstruktur, memodelkan soal cerita transaksi belanja dan percampuran bahan, serta menggambar daerah arsiran himpunan penyelesaian SPtLDV sebagai fondasi materi optimasi Program Linear.",
        "coreConcepts": [
          "Bentuk Umum SPLTV: Sistem dengan 3 variabel $x, y, z$:\n$$\\begin{cases} a_1 x + b_1 y + c_1 z = d_1 \\\\ a_2 x + b_2 y + c_2 z = d_2 \\\\ a_3 x + b_3 y + c_3 z = d_3 \\end{cases}$$\nMetode penyelesaian baku: Eliminasi bertahap untuk mereduksi menjadi SPLDV, lalu substitusi mundur.",
          "Interpretasi Geometris SPLTV: Masing-masing persamaan linear tiga variabel merepresentasikan sebuah bidang datar di ruang dimensi 3. Solusi tunggal tercapai jika ketiga bidang berpotongan tepat pada satu titik koordinat $(x, y, z)$.",
          "Bentuk Pertidaksamaan Linear Dua Variabel: $ax + by \\le c$ atau $ax + by \\ge c$. Garis pembatas $ax + by = c$ digambar penuh (jika tanda $\\le, \\ge$) atau putus-putus (jika tanda $<, >$).",
          "Daerah Himpunan Penyelesaian (DHP): Daerah bidang Cartesius yang memenuhi seluruh pertidaksamaan sekaligus (irisan arsiran). Ditentukan melalui uji titik sembarang, lazimnya titik asal $(0,0)$."
        ],
        "workedExamples": [
          {
            "title": "Menyelesaikan SPLTV Transaksi Alat Tulis",
            "problem": "Selesaikan sistem persamaan linear berikut:\n$$\\begin{cases} x + y + z = 6 \\\\ 2x - y + z = 3 \\\\ x + 2y - z = 2 \\end{cases}$$\nTentukan nilai $x, y,$ dan $z$.",
            "solution": "Langkah 1: Eliminasi $z$ dari persamaan (1) dan (3):\nJumlahkan pers (1) dan pers (3):\n$$(x + y + z) + (x + 2y - z) = 6 + 2 \\implies 2x + 3y = 8 \\quad \\text{--- pers (4)}$$\n\nLangkah 2: Eliminasi $z$ dari pers (1) dan pers (2):\nKurangkan pers (2) dari pers (1):\n$$(2x - y + z) - (x + y + z) = 3 - 6 \\implies x - 2y = -3 \\implies x = 2y - 3$$\n\nLangkah 3: Substitusi $x = 2y - 3$ ke pers (4):\n$$2(2y - 3) + 3y = 8 \\implies 4y - 6 + 3y = 8 \\implies 7y = 14 \\implies y = 2$$\n\nLangkah 4: Hitung nilai $x$ dan $z$:\n$$x = 2(2) - 3 = 4 - 3 = 1$$\n$$z = 6 - x - y = 6 - 1 - 2 = 3$$\nJadi, himpunan penyelesaiannya adalah **$x = 1, y = 2, z = 3$**."
          },
          {
            "title": "Menentukan Daerah Pertidaksamaan Linear",
            "problem": "Tentukan apakah titik $(2, 3)$ berada di dalam daerah penyelesaian pertidaksamaan $2x + 3y \\le 15$.",
            "solution": "Langkah 1: Substitusikan koordinat $x = 2$ dan $y = 3$ ke dalam ruas kiri pertidaksamaan:\n$$2(2) + 3(3) = 4 + 9 = 13$$\n\nLangkah 2: Bandingkan dengan nilai batas di ruas kanan:\n$$13 \\le 15 \\quad (\\text{Pernyataan Benar})$$\nKarena menghasilkan pernyataan yang benar, maka titik $(2, 3)$ **termasuk** di dalam daerah penyelesaian pertidaksamaan tersebut."
          }
        ],
        "keyFormulas": [
          {
            "label": "Bentuk Baku SPLTV",
            "formula": "a_i x + b_i y + c_i z = d_i \\quad (i = 1, 2, 3)"
          },
          {
            "label": "Pertidaksamaan Linear Garis Pembatas",
            "formula": "ax + by = c"
          }
        ],
        "misconceptions": [
          "Salah mengeliminasi variabel: menghilangkan variabel yang berbeda pada dua pasang persamaan sehingga tidak menghasilkan sistem dua variabel yang konsisten.",
          "Mengarsir daerah pertidaksamaan tanpa melakukan uji titik acuan terlebih dahulu."
        ],
        "tutorTip": "Gunakan titik asal $(0, 0)$ sebagai titik uji tercepat: masukkan $x=0, y=0$, lalu periksa apakah pernyataannya benar atau salah!"
      },
      "questions": [
        {
          "id": "sma10-b5-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Jika diketahui sistem persamaan:\n$$\\begin{cases} x + y + z = 9 \\\\ x + 2y + z = 12 \\\\ x + y + 3z = 17 \\end{cases}$$\nMaka nilai $y$ adalah...",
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
              "text": "5"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kurangkan persamaan (1) dari persamaan (2) untuk mengeliminasi $x$ dan $z$ sekaligus mendapatkan nilai $y$.",
          "bestSolution": "**Diketahui:**\n- Sistem persamaan linear tiga variabel:\n$$x + y + z = 9 \\quad (1)$$\n$$x + 2y + z = 12 \\quad (2)$$\n$$x + y + 3z = 17 \\quad (3)$$\n\n**Ditanya:** Nilai $y$.\n\n**Langkah Penyelesaian:**\n1. Untuk mengeliminasi $x$ dan $z$ sekaligus, kurangkan persamaan (2) dengan persamaan (1):\n$$(x + 2y + z) - (x + y + z) = 12 - 9$$\n2. Sederhanakan ruas kiri dengan menggabungkan suku sejenis:\n$$(x - x) + (2y - y) + (z - z) = 3 \\implies y = 3$$\nJadi, nilai $y$ adalah $3$.\n\n**Jawaban:** $3$ (Opsi B)."
        },
        {
          "id": "sma10-b5-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Jika diketahui sistem persamaan:\n$$\\begin{cases} x + y + z = 9 \\\\ x + 2y + z = 12 \\\\ x + y + 3z = 17 \\end{cases}$$\nMaka nilai $z$ adalah...",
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
              "text": "4"
            },
            {
              "key": "D",
              "text": "5"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kurangkan persamaan (1) dari persamaan (3) untuk mengeliminasi $x$ dan $y$ sekaligus mendapatkan nilai $z$.",
          "bestSolution": "**Diketahui:**\n- Sistem persamaan linear tiga variabel:\n$$x + y + z = 9 \\quad (1)$$\n$$x + 2y + z = 12 \\quad (2)$$\n$$x + y + 3z = 17 \\quad (3)$$\n\n**Ditanya:** Nilai $z$.\n\n**Langkah Penyelesaian:**\n1. Untuk mengeliminasi $x$ dan $y$, kurangkan persamaan (3) dengan persamaan (1):\n$$(x + y + 3z) - (x + y + z) = 17 - 9$$\n2. Sederhanakan ruas kiri:\n$$2z = 8$$\n3. Bagi kedua ruas dengan $2$:\n$$z = \\frac{8}{2} = 4$$\nJadi, nilai $z$ adalah $4$.\n\n**Jawaban:** $4$ (Opsi C)."
        },
        {
          "id": "sma10-b5-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai dari $(x + y + z)$ jika penyelesaian sistem linear adalah $x = 2, y = 3, z = 4$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "9"
            },
            {
              "key": "B",
              "text": "10"
            },
            {
              "key": "C",
              "text": "8"
            },
            {
              "key": "D",
              "text": "12"
            }
          ],
          "correctAnswer": "A",
          "hint": "Jumlahkan nilai ketiga variabel yang diketahui untuk mendapatkan hasil akhir.",
          "bestSolution": "**Diketahui:**\n- Penyelesaian sistem linear adalah $x = 2$, $y = 3$, dan $z = 4$.\n\n**Ditanya:** Nilai $x + y + z$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan nilai ketiga variabel yang diketahui ke dalam bentuk $x + y + z$:\n$$x + y + z = 2 + 3 + 4$$\n2. Hitung jumlahnya secara berurutan:\n$$2 + 3 = 5 \\implies 5 + 4 = 9$$\nJadi, nilai $x + y + z$ adalah $9$.\n\n**Jawaban:** $9$ (Opsi A)."
        },
        {
          "id": "sma10-b5-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Di sebuah toko buku, 3 buku dan 2 pensil berharga Rp18.000,00, sedangkan 1 buku dan 4 pensil berharga Rp16.000,00. Harga untuk 2 buku dan 1 pensil adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp12.000,00"
            },
            {
              "key": "B",
              "text": "Rp10.500,00"
            },
            {
              "key": "C",
              "text": "Rp13.000,00"
            },
            {
              "key": "D",
              "text": "Rp11.000,00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Nyatakan harga buku dan pensil dalam sistem persamaan linear dua variabel, lalu eliminasi salah satu variabel.",
          "bestSolution": "**Diketahui:**\n- Harga 3 buku dan 2 pensil $= \\text{Rp}18.000$.\n- Harga 1 buku dan 4 pensil $= \\text{Rp}16.000$.\n\n**Ditanya:** Harga 2 buku dan 1 pensil.\n\n**Langkah Penyelesaian:**\n1. Misalkan harga satu buku adalah $b$ dan harga satu pensil adalah $p$ (dalam rupiah). Bentuk sistem persamaan:\n$$3b + 2p = 18.000 \\quad (1)$$\n$$b + 4p = 16.000 \\quad (2)$$\n2. Eliminasi $p$: kalikan persamaan (1) dengan $2$ dan persamaan (2) dengan $1$:\n$$6b + 4p = 36.000$$\n$$b + 4p = 16.000$$\n3. Kurangkan kedua persamaan:\n$$(6b + 4p) - (b + 4p) = 36.000 - 16.000 \\implies 5b = 20.000 \\implies b = 4.000$$\n4. Substitusikan $b = 4.000$ ke persamaan (2) untuk mencari $p$:\n$$4.000 + 4p = 16.000 \\implies 4p = 12.000 \\implies p = 3.000$$\n5. Hitung harga 2 buku dan 1 pensil:\n$$2b + p = 2(4.000) + 3.000 = 8.000 + 3.000 = 11.000$$\nJadi, harganya adalah $\\text{Rp}11.000$.\n\n**Jawaban:** $\\text{Rp}11.000$ (Opsi D)."
        },
        {
          "id": "sma10-b5-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Titik berikut yang berada di dalam daerah penyelesaian $2x + 3y \\le 12$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "(1, 2)"
            },
            {
              "key": "B",
              "text": "(4, 3)"
            },
            {
              "key": "C",
              "text": "(5, 2)"
            },
            {
              "key": "D",
              "text": "(3, 4)"
            }
          ],
          "correctAnswer": "A",
          "hint": "Substitusikan koordinat titik pilihan ke dalam pertidaksamaan untuk mencari yang bernilai benar.",
          "bestSolution": "**Diketahui:**\n- Pertidaksamaan daerah penyelesaian: $2x + 3y \\le 12$.\n- Beberapa titik uji calon penyelesaian.\n\n**Ditanya:** Titik yang berada di dalam daerah penyelesaian.\n\n**Langkah Penyelesaian:**\n1. Substitusikan titik $(1, 2)$ ke ruas kiri pertidaksamaan:\n$$2(1) + 3(2) = 2 + 6 = 8$$\n2. Bandingkan hasilnya dengan batas $12$:\n$$8 \\le 12 \\quad \\text{bernilai benar}$$\n3. Periksa bahwa titik-titik lainnya tidak memenuhi: $(4, 3)$ memberi $2(4) + 3(3) = 17 > 12$; $(5, 2)$ memberi $2(5) + 3(2) = 16 > 12$; dan $(3, 4)$ memberi $2(3) + 3(4) = 18 > 12$. Hanya $(1, 2)$ yang memenuhi.\n\n**Jawaban:** $(1, 2)$ (Opsi A)."
        },
        {
          "id": "sma10-b5-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diketahui SPLTV $\\begin{cases} x + y + z = 6 \\\\ x + 2y + z = 8 \\\\ 2x - y + z = 3 \\end{cases}$. Nilai $x$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "2"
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
              "text": "4"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kurangkan persamaan (1) dengan persamaan (2) untuk mendapatkan nilai $y$, lalu gunakan untuk mencari $x$.",
          "bestSolution": "**Diketahui:**\n- Sistem persamaan linear tiga variabel:\n$$x + y + z = 6 \\quad (1)$$\n$$x + 2y + z = 8 \\quad (2)$$\n$$2x - y + z = 3 \\quad (3)$$\n\n**Ditanya:** Nilai $x$.\n\n**Langkah Penyelesaian:**\n1. Kurangkan persamaan (2) dengan persamaan (1) untuk mendapatkan $y$:\n$$(x + 2y + z) - (x + y + z) = 8 - 6 \\implies y = 2$$\n2. Substitusikan $y = 2$ ke persamaan (1):\n$$x + 2 + z = 6 \\implies x + z = 4 \\quad (4)$$\n3. Substitusikan $y = 2$ ke persamaan (3):\n$$2x - 2 + z = 3 \\implies 2x + z = 5 \\quad (5)$$\n4. Kurangkan persamaan (5) dengan persamaan (4) untuk memperoleh $x$:\n$$(2x + z) - (x + z) = 5 - 4 \\implies x = 1$$\nJadi, nilai $x$ adalah $1$.\n\n**Jawaban:** $1$ (Opsi B)."
        },
        {
          "id": "sma10-b5-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Harga 2 kg mangga, 1 kg apel, dan 3 kg jeruk Rp87.000,00. Persamaan linear yang sesuai adalah...",
          "options": [
            {
              "key": "A",
              "text": "x + 2y + 3z = 87.000"
            },
            {
              "key": "B",
              "text": "3x + y + 2z = 87.000"
            },
            {
              "key": "C",
              "text": "2x + y + 3z = 87.000"
            },
            {
              "key": "D",
              "text": "2x + 3y + z = 87.000"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kalikan kuantitas masing-masing buah dengan variabel harga.",
          "bestSolution": "**Diketahui:**\n- Harga 2 kg mangga, 1 kg apel, dan 3 kg jeruk adalah $\\text{Rp}87.000$.\n- Misalkan $x$ adalah harga per kg mangga, $y$ harga per kg apel, dan $z$ harga per kg jeruk.\n\n**Ditanya:** Persamaan linear yang sesuai.\n\n**Langkah Penyelesaian:**\n1. Kalikan kuantitas setiap buah dengan variabel harganya masing-masing:\n- Mangga: $2x$\n- Apel: $1y = y$\n- Jeruk: $3z$\n2. Jumlahkan seluruhnya dan samakan dengan total harga:\n$$2x + y + 3z = 87.000$$\nPersamaan ini sesuai dengan kuantitas 2 kg mangga, 1 kg apel, dan 3 kg jeruk.\n\n**Jawaban:** $2x + y + 3z = 87.000$ (Opsi C)."
        },
        {
          "id": "sma10-b5-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Daerah himpunan penyelesaian sistem $x + y \\ge 4, 2x + y \\le 6, x \\ge 0, y \\ge 0$ terletak pada...",
          "options": [
            {
              "key": "A",
              "text": "Kuadran II"
            },
            {
              "key": "B",
              "text": "Kuadran I"
            },
            {
              "key": "C",
              "text": "Kuadran III"
            },
            {
              "key": "D",
              "text": "Kuadran IV"
            }
          ],
          "correctAnswer": "B",
          "hint": "Perhatikan tanda koordinat $(x, y)$ ketika $x \\ge 0$ dan $y \\ge 0$ pada bidang Kartesius.",
          "bestSolution": "**Diketahui:**\n- Sistem pertidaksamaan: $x + y \\ge 4$, $2x + y \\le 6$, $x \\ge 0$, dan $y \\ge 0$.\n\n**Ditanya:** Letak daerah himpunan penyelesaian pada bidang Kartesius.\n\n**Langkah Penyelesaian:**\n1. Syarat $x \\ge 0$ berarti semua titik penyelesaian memiliki absis tidak negatif (di kanan atau pada sumbu-$Y$).\n2. Syarat $y \\ge 0$ berarti semua titik penyelesaian memiliki ordinat tidak negatif (di atas atau pada sumbu-$X$).\n3. Gabungan kedua syarat tersebut membatasi daerah pada kuadran pertama, yaitu kuadran dengan $x \\ge 0$ dan $y \\ge 0$. Daerah masih memuat titik yang juga memenuhi $x + y \\ge 4$ dan $2x + y \\le 6$, misalnya $(2, 2)$.\n\n**Jawaban:** Kuadran I (Opsi B)."
        },
        {
          "id": "sma10-b5-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai maksimum dari $f(x, y) = 3x + 4y$ pada titik-titik pojok $(0, 0), (4, 0), (2, 3), (0, 4)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "16"
            },
            {
              "key": "B",
              "text": "12"
            },
            {
              "key": "C",
              "text": "18"
            },
            {
              "key": "D",
              "text": "20"
            }
          ],
          "correctAnswer": "C",
          "hint": "Substitusikan setiap titik pojok ke dalam fungsi objektif $f(x, y) = 3x + 4y$.",
          "bestSolution": "**Diketahui:**\n- Fungsi objektif $f(x, y) = 3x + 4y$.\n- Titik-titik pojok: $(0, 0)$, $(4, 0)$, $(2, 3)$, dan $(0, 4)$.\n\n**Ditanya:** Nilai maksimum fungsi objektif.\n\n**Langkah Penyelesaian:**\n1. Substitusikan setiap titik pojok ke dalam $f(x, y) = 3x + 4y$:\n- $f(0, 0) = 3(0) + 4(0) = 0$\n- $f(4, 0) = 3(4) + 4(0) = 12$\n- $f(2, 3) = 3(2) + 4(3) = 6 + 12 = 18$\n- $f(0, 4) = 3(0) + 4(4) = 16$\n2. Bandingkan hasilnya: $0$, $12$, $18$, dan $16$. Nilai terbesar adalah $18$ yang terjadi di titik $(2, 3)$.\nJadi, nilai maksimum fungsi objektif adalah $18$.\n\n**Jawaban:** $18$ (Opsi C)."
        },
        {
          "id": "sma10-b5-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Titik potong garis pembatas $3x - 2y = 6$ dengan sumbu koordinat adalah...",
          "options": [
            {
              "key": "A",
              "text": "(3, 0) dan (0, -2)"
            },
            {
              "key": "B",
              "text": "(-2, 0) dan (0, 3)"
            },
            {
              "key": "C",
              "text": "(0, 2) dan (-3, 0)"
            },
            {
              "key": "D",
              "text": "(2, 0) dan (0, -3)"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan titik potong sumbu $x$ (dengan pemisalan $y = 0$) dan titik potong sumbu $y$ (dengan pemisalan $x = 0$).",
          "bestSolution": "**Diketahui:**\n- Persamaan garis $3x - 2y = 6$.\n\n**Ditanya:** Titik potong garis dengan sumbu koordinat.\n\n**Langkah Penyelesaian:**\n1. Titik potong dengan sumbu-$X$ diperoleh dengan memisalkan $y = 0$:\n$$3x - 2(0) = 6 \\implies 3x = 6 \\implies x = 2$$\nTitik potongnya $(2, 0)$.\n2. Titik potong dengan sumbu-$Y$ diperoleh dengan memisalkan $x = 0$:\n$$3(0) - 2y = 6 \\implies -2y = 6 \\implies y = -3$$\nTitik potongnya $(0, -3)$.\nJadi, garis memotong sumbu koordinat di $(2, 0)$ dan $(0, -3)$.\n\n**Jawaban:** $(2, 0)$ dan $(0, -3)$ (Opsi D)."
        },
        {
          "id": "sma10-b5-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Total umur Ali, Budi, dan Cici adalah 45 tahun. Budi 2 tahun lebih muda dari Ali, Cici 5 tahun lebih muda dari Budi. Umur Ali adalah...",
          "options": [
            {
              "key": "A",
              "text": "18 tahun"
            },
            {
              "key": "B",
              "text": "16 tahun"
            },
            {
              "key": "C",
              "text": "15 tahun"
            },
            {
              "key": "D",
              "text": "20 tahun"
            }
          ],
          "correctAnswer": "A",
          "hint": "Buat pemisalan umur masing-masing orang dalam bentuk persamaan linear satu variabel berdasarkan umur Ali.",
          "bestSolution": "**Diketahui:**\n- Total umur Ali, Budi, dan Cici $= 45$ tahun.\n- Budi 2 tahun lebih muda dari Ali.\n- Cici 5 tahun lebih muda dari Budi.\n\n**Ditanya:** Umur Ali.\n\n**Langkah Penyelesaian:**\n1. Misalkan umur Ali $= A$. Maka umur Budi $= A - 2$, dan umur Cici $= (A - 2) - 5 = A - 7$.\n2. Jumlahkan ketiga umur dan samakan dengan $45$:\n$$A + (A - 2) + (A - 7) = 45$$\n3. Sederhanakan persamaan:\n$$3A - 9 = 45 \\implies 3A = 54 \\implies A = 18$$\n4. Periksa: Ali $18$ tahun, Budi $16$ tahun, Cici $11$ tahun, jumlahnya $18 + 16 + 11 = 45$ tahun. Jadi, umur Ali adalah $18$ tahun.\n\n**Jawaban:** $18$ tahun (Opsi A)."
        },
        {
          "id": "sma10-b5-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pedagang buah memiliki gerobak muatan maksimal 100 kg dan modal Rp1.200.000,00. Harga beli apel Rp15.000/kg dan jeruk Rp10.000/kg. Model pertidaksamaan yang tepat adalah...",
          "options": [
            {
              "key": "A",
              "text": "x + y \\ge 100, \\quad 3x + 2y \\le 240, \\quad x \\ge 0, y \\ge 0"
            },
            {
              "key": "B",
              "text": "x + y \\le 100, \\quad 2x + 3y \\le 240, \\quad x \\ge 0, y \\ge 0"
            },
            {
              "key": "C",
              "text": "x + y \\le 100, \\quad 3x + 2y \\le 240, \\quad x \\ge 0, y \\ge 0"
            },
            {
              "key": "D",
              "text": "x + y \\le 120, \\quad 3x + 2y \\le 100, \\quad x \\ge 0, y \\ge 0"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kapasitas: $x + y \\le 100$. Modal: $15.000x + 10.000y \\le 1.200.000$.",
          "bestSolution": "**Diketahui:**\n- Kapasitas gerobak maksimal $100\\text{ kg}$.\n- Modal maksimal $\\text{Rp}1.200.000$.\n- Harga beli apel $\\text{Rp}15.000/\\text{kg}$ dan jeruk $\\text{Rp}10.000/\\text{kg}$.\n\n**Ditanya:** Model pertidaksamaan yang tepat.\n\n**Langkah Penyelesaian:**\n1. Misalkan $x$ adalah banyak apel (kg) dan $y$ adalah banyak jeruk (kg). Batas kapasitas gerobak:\n$$x + y \\le 100$$\n2. Batas modal: kalikan harga beli dengan kuantitas masing-masing:\n$$15.000x + 10.000y \\le 1.200.000$$\n3. Sederhanakan pertidaksamaan modal dengan membagi kedua ruas dengan $5.000$:\n$$3x + 2y \\le 240$$\n4. Kuantitas tidak boleh negatif, sehingga $x \\ge 0$ dan $y \\ge 0$. Model lengkapnya adalah $x + y \\le 100$, $3x + 2y \\le 240$, $x \\ge 0$, $y \\ge 0$.\n\n**Jawaban:** $x + y \\le 100, \\quad 3x + 2y \\le 240, \\quad x \\ge 0, y \\ge 0$ (Opsi C)."
        },
        {
          "id": "sma10-b5-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika $(x, y, z)$ memenuhi sistem $\\begin{cases} x + y = 5 \\\\ y + z = 7 \\\\ x + z = 6 \\end{cases}$, nilai $x + y + z$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "10"
            },
            {
              "key": "B",
              "text": "8"
            },
            {
              "key": "C",
              "text": "9"
            },
            {
              "key": "D",
              "text": "12"
            }
          ],
          "correctAnswer": "C",
          "hint": "Jumlahkan seluruh persamaan yang diketahui untuk mendapatkan $2(x + y + z)$.",
          "bestSolution": "**Diketahui:**\n- Sistem persamaan:\n$$x + y = 5 \\quad (1)$$\n$$y + z = 7 \\quad (2)$$\n$$x + z = 6 \\quad (3)$$\n\n**Ditanya:** Nilai $x + y + z$.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan ketiga persamaan sehingga setiap variabel muncul dua kali:\n$$(x + y) + (y + z) + (x + z) = 5 + 7 + 6$$\n$$2x + 2y + 2z = 18$$\n2. Faktorkan ruas kiri:\n$$2(x + y + z) = 18$$\n3. Bagi kedua ruas dengan $2$:\n$$x + y + z = \\frac{18}{2} = 9$$\nJadi, nilai $x + y + z$ adalah $9$.\n\n**Jawaban:** $9$ (Opsi C)."
        },
        {
          "id": "sma10-b5-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Tempat parkir seluas $360\\text{ m}^2$ memuat sedan ($6\\text{ m}^2$) dan bus ($24\\text{ m}^2$). Maksimal 30 kendaraan. Sistem pertidaksamaannya adalah...",
          "options": [
            {
              "key": "A",
              "text": "x + y \\le 30, \\quad 4x + y \\le 60, \\quad x \\ge 0, y \\ge 0"
            },
            {
              "key": "B",
              "text": "x + y \\ge 30, \\quad x + 4y \\le 60, \\quad x \\ge 0, y \\ge 0"
            },
            {
              "key": "C",
              "text": "x + y \\le 30, \\quad 6x + 24y \\ge 360, \\quad x \\ge 0, y \\ge 0"
            },
            {
              "key": "D",
              "text": "x + y \\le 30, \\quad x + 4y \\le 60, \\quad x \\ge 0, y \\ge 0"
            }
          ],
          "correctAnswer": "D",
          "hint": "Buat model matematika berdasarkan kapasitas luas lahan dan total maksimum kendaraan.",
          "bestSolution": "**Diketahui:**\n- Luas parkir $= 360\\text{ m}^2$.\n- Luas sedan $= 6\\text{ m}^2$ dan luas bus $= 24\\text{ m}^2$.\n- Daya tampung maksimal $30$ kendaraan.\n\n**Ditanya:** Sistem pertidaksamaan yang sesuai.\n\n**Langkah Penyelesaian:**\n1. Misalkan $x$ adalah banyak sedan dan $y$ adalah banyak bus. Batas jumlah kendaraan:\n$$x + y \\le 30$$\n2. Batas luas lahan: kalikan luas tiap kendaraan dengan jumlahnya:\n$$6x + 24y \\le 360$$\n3. Bagi kedua ruas pertidaksamaan luas dengan $6$ untuk menyederhanakannya:\n$$x + 4y \\le 60$$\n4. Banyak kendaraan tidak boleh negatif, sehingga $x \\ge 0$ dan $y \\ge 0$. Sistem lengkapnya adalah $x + y \\le 30$, $x + 4y \\le 60$, $x \\ge 0$, $y \\ge 0$.\n\n**Jawaban:** $x + y \\le 30, \\quad x + 4y \\le 60, \\quad x \\ge 0, y \\ge 0$ (Opsi D)."
        },
        {
          "id": "sma10-b5-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai minimum fungsi objektif $Z = 5x + 2y$ pada daerah $x + 2y \\ge 8, x \\ge 0, y \\ge 0$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "8"
            },
            {
              "key": "B",
              "text": "10"
            },
            {
              "key": "C",
              "text": "12"
            },
            {
              "key": "D",
              "text": "16"
            }
          ],
          "correctAnswer": "A",
          "hint": "Uji titik-titik batas daerah penyelesaian pada fungsi objektif $Z = 5x + 2y$.",
          "bestSolution": "**Diketahui:**\n- Fungsi objektif $Z = 5x + 2y$.\n- Daerah kendala $x + 2y \\ge 8$, $x \\ge 0$, dan $y \\ge 0$.\n\n**Ditanya:** Nilai minimum $Z$.\n\n**Langkah Penyelesaian:**\n1. Daerah penyelesaian dibatasi oleh $x + 2y = 8$ beserta sumbu koordinat, dengan $x, y \\ge 0$. Titik sudut daerah yang relevan adalah $(8, 0)$ dan $(0, 4)$.\n2. Uji kedua titik sudut pada fungsi objektif:\n- Di $(8, 0)$: $Z = 5(8) + 2(0) = 40$\n- Di $(0, 4)$: $Z = 5(0) + 2(4) = 8$\n3. Sepanjang garis $x + 2y = 8$, nilai $Z = 5x + 2\\left(\\frac{8 - x}{2}\\right) = 4x + 8$ yang semakin kecil ketika $x$ semakin kecil, sehingga minimum tercapai di $x = 0$, yakni $Z = 8$.\n\n**Jawaban:** $8$ (Opsi A)."
        },
        {
          "id": "sma10-b5-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Diketahui sistem $\\frac{1}{x} + \\frac{1}{y} = 5$, $\\frac{1}{y} + \\frac{1}{z} = 7$, $\\frac{1}{x} + \\frac{1}{z} = 6$. Nilai $x + y + z$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{11}{12}"
            },
            {
              "key": "B",
              "text": "\\frac{13}{12}"
            },
            {
              "key": "C",
              "text": "1"
            },
            {
              "key": "D",
              "text": "\\frac{7}{6}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan pemisalan variabel baru misal $u = 1/x$, $v = 1/y$, dan $w = 1/z$ sebelum menjumlahkan persamaan.",
          "bestSolution": "**Diketahui:**\n- Sistem persamaan:\n$$\\frac{1}{x} + \\frac{1}{y} = 5 \\quad (1)$$\n$$\\frac{1}{y} + \\frac{1}{z} = 7 \\quad (2)$$\n$$\\frac{1}{x} + \\frac{1}{z} = 6 \\quad (3)$$\n\n**Ditanya:** Nilai $x + y + z$.\n\n**Langkah Penyelesaian:**\n1. Misalkan $u = \\frac{1}{x}$, $v = \\frac{1}{y}$, dan $w = \\frac{1}{z}$. Sistem menjadi:\n$$u + v = 5, \\quad v + w = 7, \\quad u + w = 6$$\n2. Jumlahkan ketiga persamaan:\n$$2(u + v + w) = 5 + 7 + 6 = 18 \\implies u + v + w = 9$$\n3. Tentukan tiap variabel dengan mengurangkan dari jumlah tersebut:\n$$u = 9 - (v + w) = 9 - 7 = 2 \\implies x = \\frac{1}{2}$$\n$$v = 9 - (u + w) = 9 - 6 = 3 \\implies y = \\frac{1}{3}$$\n$$w = 9 - (u + v) = 9 - 5 = 4 \\implies z = \\frac{1}{4}$$\n4. Jumlahkan:\n$$x + y + z = \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} = \\frac{6 + 4 + 3}{12} = \\frac{13}{12}$$\n\n**Jawaban:** $\\frac{13}{12}$ (Opsi B)."
        },
        {
          "id": "sma10-b5-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pabrik memproduksi barang A (untung 40.000) dan B (untung 30.000). Titik ekstrim daerah layak adalah $(0, 0), (50, 0), (40, 20), (20, 50), (0, 60)$. Untung maksimum adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp2.200.000,00"
            },
            {
              "key": "B",
              "text": "Rp2.300.000,00"
            },
            {
              "key": "C",
              "text": "Rp2.000.000,00"
            },
            {
              "key": "D",
              "text": "Rp2.400.000,00"
            }
          ],
          "correctAnswer": "B",
          "hint": "Uji setiap titik ekstrim daerah layak ke dalam fungsi keuntungan untuk mencari nilai maksimum.",
          "bestSolution": "**Diketahui:**\n- Keuntungan barang A $= \\text{Rp}40.000$ per unit dan barang B $= \\text{Rp}30.000$ per unit.\n- Titik ekstrim daerah layak: $(0, 0)$, $(50, 0)$, $(40, 20)$, $(20, 50)$, dan $(0, 60)$.\n\n**Ditanya:** Keuntungan maksimum.\n\n**Langkah Penyelesaian:**\n1. Misalkan $x$ banyak barang A dan $y$ banyak barang B. Fungsi keuntungan:\n$$f(x, y) = 40.000x + 30.000y$$\n2. Uji setiap titik ekstrim:\n- $f(0, 0) = 0$\n- $f(50, 0) = 40.000(50) = 2.000.000$\n- $f(40, 20) = 40.000(40) + 30.000(20) = 1.600.000 + 600.000 = 2.200.000$\n- $f(20, 50) = 40.000(20) + 30.000(50) = 800.000 + 1.500.000 = 2.300.000$\n- $f(0, 60) = 30.000(60) = 1.800.000$\n3. Nilai terbesar adalah $2.300.000$ pada titik $(20, 50)$.\n\n**Jawaban:** $\\text{Rp}2.300.000$ (Opsi B)."
        },
        {
          "id": "sma10-b5-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Agar SPLTV $\\begin{cases} x + 2y - z = 4 \\\\ 2x - y + z = 3 \\\\ 3x + y + az = 7 \\end{cases}$ memiliki tak hingga banyak penyelesaian, nilai $a$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "1"
            },
            {
              "key": "B",
              "text": "-1"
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
          "correctAnswer": "D",
          "hint": "Periksa syarat konsistensi sistem persamaan linear tiga variabel untuk memiliki banyak penyelesaian (misal melalui kombinasi linear persamaan).",
          "bestSolution": "**Diketahui:**\n- Sistem:\n$$x + 2y - z = 4 \\quad (1)$$\n$$2x - y + z = 3 \\quad (2)$$\n$$3x + y + az = 7 \\quad (3)$$\n\n**Ditanya:** Nilai $a$ agar sistem memiliki tak hingga banyak penyelesaian.\n\n**Langkah Penyelesaian:**\n1. Perhatikan bahwa persamaan (1) ditambah persamaan (2) menghasilkan:\n$$(x + 2y - z) + (2x - y + z) = 4 + 3 \\implies 3x + y = 7$$\n2. Bandingkan dengan persamaan (3), yaitu $3x + y + az = 7$. Agar persamaan (3) tidak menambah informasi baru (bergantung linear pada persamaan lain), suku yang memuat $z$ harus hilang, sehingga:\n$$a = 0$$\n3. Dengan $a = 0$, persamaan (3) identik dengan hasil penjumlahan persamaan (1) dan (2). Sistem tinggal memiliki dua persamaan independen untuk tiga variabel, sehingga penyelesaiannya tak hingga banyak. Jika $a \\neq 0$, determinan koefisien tidak nol dan penyelesaiannya tunggal.\n\n**Jawaban:** $0$ (Opsi D)."
        },
        {
          "id": "sma10-b5-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Titik potong kurva $y = x^2 - 4$ dan garis $y = 2x - 1$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "(-1, -3) dan (3, 5)"
            },
            {
              "key": "B",
              "text": "(-2, 0) dan (2, 0)"
            },
            {
              "key": "C",
              "text": "(1, 1) dan (3, 5)"
            },
            {
              "key": "D",
              "text": "(0, -4) dan (2, 3)"
            }
          ],
          "correctAnswer": "A",
          "hint": "Substitusikan persamaan garis ke dalam persamaan kuadrat untuk memperoleh persamaan kuadrat dalam satu variabel $x$.",
          "bestSolution": "**Diketahui:**\n- Kurva $y = x^2 - 4$ dan garis $y = 2x - 1$.\n\n**Ditanya:** Titik potong kedua grafik.\n\n**Langkah Penyelesaian:**\n1. Substitusikan $y = 2x - 1$ ke persamaan kurva:\n$$2x - 1 = x^2 - 4$$\n2. Pindahkan semua suku ke satu ruas:\n$$x^2 - 2x - 3 = 0$$\n3. Faktorkan persamaan kuadrat:\n$$(x - 3)(x + 1) = 0 \\implies x = 3 \\text{ atau } x = -1$$\n4. Hitung nilai $y$ dengan $y = 2x - 1$:\n- Untuk $x = 3$: $y = 2(3) - 1 = 5 \\implies (3, 5)$\n- Untuk $x = -1$: $y = 2(-1) - 1 = -3 \\implies (-1, -3)$\nJadi, titik potongnya adalah $(-1, -3)$ dan $(3, 5)$.\n\n**Jawaban:** $(-1, -3)$ dan $(3, 5)$ (Opsi A)."
        },
        {
          "id": "sma10-b5-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Peserta menjawab 13 soal (A, B, C) dengan skor 62. Bobot: A=2, B=4, C=6. Banyak soal B adalah dua kali soal A. Banyak soal C adalah...",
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
              "text": "5"
            },
            {
              "key": "D",
              "text": "7"
            }
          ],
          "correctAnswer": "D",
          "hint": "Nyatakan jumlah soal dan perolehan skor total ke dalam bentuk sistem persamaan linear, lalu selesaikan dengan substitusi.",
          "bestSolution": "**Diketahui:**\n- Total soal terjawab $= 13$, terdiri atas soal A, B, dan C.\n- Skor total $= 62$ dengan bobot A $= 2$, B $= 4$, dan C $= 6$.\n- Banyak soal B adalah dua kali banyak soal A.\n\n**Ditanya:** Banyak soal C.\n\n**Langkah Penyelesaian:**\n1. Misalkan banyak soal A $= A$, soal B $= B$, dan soal C $= C$. Dari total soal dan hubungan B terhadap A:\n$$A + B + C = 13 \\quad \\text{dan} \\quad B = 2A$$\n2. Substitusikan $B = 2A$ ke persamaan jumlah soal:\n$$A + 2A + C = 13 \\implies C = 13 - 3A$$\n3. Susun persamaan skor total:\n$$2A + 4B + 6C = 62$$\n4. Substitusikan $B = 2A$ dan $C = 13 - 3A$:\n$$2A + 4(2A) + 6(13 - 3A) = 62$$\n$$2A + 8A + 78 - 18A = 62 \\implies -8A = -16 \\implies A = 2$$\n5. Hitung $C$:\n$$C = 13 - 3(2) = 13 - 6 = 7$$\nPeriksa: $B = 4$, total soal $2 + 4 + 7 = 13$, skor $2(2) + 4(4) + 6(7) = 4 + 16 + 42 = 62$. Jadi, banyak soal C adalah $7$.\n\n**Jawaban:** $7$ (Opsi D)."
        }
      ]
    },
    {
      "id": "sma10-bab6-fungsi-kuadrat",
      "title": "Bab 6: Fungsi Kuadrat",
      "track": "wajib",
      "summary": {
        "overview": "Lintasan tembakan bola basket menuju ring, pancuran semburan air mancur di taman kota, hingga lengkungan kabel baja penopang pada jembatan gantung memiliki bentuk kurva mulus yang simetris. Kurva tersebut dalam geometri analitis dikenal sebagai Parabola, yang merupakan grafik visual dari Fungsi Kuadrat. Karakteristik reflektor parabola juga dimanfaatkan dalam perancangan lampu sorot stadion olahraga dan antena parabola telekomunikasi satelit agar gelombang cahaya atau radio terfokus sempurna pada satu titik fokus.\n\nFungsi kuadrat memiliki peran sentral dalam kalkulus dasar dan fisika mekanika klasik, khususnya gerak parabola di bawah pengaruh percepatan gravitasi bumi. Selain itu, dalam riset ekonomi manajerial, kurva kuadrat digunakan untuk memodelkan fungsi keuntungan maksimum dan biaya operasional minimum. Mengetahui di mana titik puncak parabola berada memungkinkan para pengambil keputusan menentukan strategi optimum secara matematis.\n\nBab ini membimbing siswa memahami bentuk umum fungsi kuadrat $f(x) = ax^2 + bx + c$, menganalisis peran koefisien $a$ terhadap arah keterbukaan kurva, menggunakan diskriminan $D = b^2 - 4ac$ untuk mengetahui banyaknya titik potong terhadap sumbu-$x$, menentukan koordinat titik puncak/ekstrim $(x_p, y_p)$, serta memecahkan problem optimasi nilai maksimum dan minimum.",
        "coreConcepts": [
          "Bentuk Umum Fungsi Kuadrat: $f(x) = ax^2 + bx + c$ dengan $a \\neq 0$. Nilai $c$ menyatakan titik potong grafik terhadap sumbu-$y$ di $(0, c)$.",
          "Arah Keterbukaan Parabola: Ditentukan oleh koefisien $a$:\n- Jika $a > 0$, parabola terbuka ke ATAS dan memiliki nilai MINIMUM.\n- Jika $a < 0$, parabola terbuka ke BAWAH dan memiliki nilai MAKSIMUM.",
          "Diskriminan ($D = b^2 - 4ac$):\n- $D > 0$: grafik memotong sumbu-$x$ di dua titik berbeda.\n- $D = 0$: grafik menyinggung sumbu-$x$ tepat di satu titik.\n- $D < 0$: grafik tidak memotong sumbu-$x$ (definit positif jika $a>0$, definit negatif jika $a<0$).",
          "Sumbu Simetri dan Titik Puncak (Ekstrim):\n- Persamaan sumbu simetri: $x_p = -\\frac{b}{2a}$\n- Nilai optimum/ekstrim: $y_p = -\\frac{D}{4a} = f(x_p)$\n- Titik puncak: $\\left(-\\frac{b}{2a}, -\\frac{D}{4a}\\right)$."
        ],
        "workedExamples": [
          {
            "title": "Tinggi Maksimum Peluru (Gerak Parabola)",
            "problem": "Sebuah peluru ditembakkan vertikal ke atas dengan persamaan ketinggian $h(t) = 40t - 5t^2$, di mana $h$ dalam meter dan $t$ dalam detik. Tentukan waktu yang dibutuhkan peluru untuk mencapai titik tertinggi dan berapakah tinggi maksimum tersebut?",
            "solution": "Langkah 1: Identifikasi koefisien fungsi kuadrat $h(t) = -5t^2 + 40t$:\n$$a = -5, \\quad b = 40, \\quad c = 0$$\nKarena $a = -5 < 0$, grafik terbuka ke bawah dan memiliki nilai maksimum.\n\nLangkah 2: Hitung waktu mencapai puncak ($t_p$) menggunakan sumbu simetri:\n$$t_p = -\\frac{b}{2a} = -\\frac{40}{2(-5)} = -\\frac{40}{-10} = 4\\text{ detik}$$\n\nLangkah 3: Hitung ketinggian maksimum dengan memasukkan $t = 4$:\n$$h(4) = 40(4) - 5(4^2) = 160 - 5(16) = 160 - 80 = 80\\text{ meter}$$\nPeluru mencapai titik tertinggi pada detik ke-**4** dengan tinggi maksimum **80 meter**."
          },
          {
            "title": "Menentukan Pembuat Nol Fungsi Kuadrat",
            "problem": "Tentukan titik potong grafik fungsi $f(x) = x^2 - 5x + 6$ terhadap sumbu-$x$.",
            "solution": "Langkah 1: Titik potong sumbu-$x$ terjadi saat $f(x) = 0$:\n$$x^2 - 5x + 6 = 0$$\n\nLangkah 2: Faktorkan persamaan kuadrat:\n$$(x - 2)(x - 3) = 0$$\n\nLangkah 3: Tentukan nilai $x$ pembuat nol:\n$$x - 2 = 0 \\implies x_1 = 2$$\n$$x - 3 = 0 \\implies x_2 = 3$$\nTitik potongnya terhadap sumbu-$x$ adalah **$(2, 0)$ dan $(3, 0)$**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Diskriminan",
            "formula": "D = b^2 - 4ac"
          },
          {
            "label": "Sumbu Simetri",
            "formula": "x_p = -\\frac{b}{2a}"
          },
          {
            "label": "Nilai Optimum Ekstrim",
            "formula": "y_p = -\\frac{D}{4a}"
          }
        ],
        "misconceptions": [
          "Tertukar tanda minus pada rumus sumbu simetri: $x_p = -\\frac{b}{2a}$, sering lupa menuliskan tanda minus.",
          "Mengira parabola dengan $a > 0$ memiliki nilai maksimum. Jika terbuka ke atas, kurva memiliki lembah (nilai minimum)."
        ],
        "tutorTip": "Untuk mencari nilai puncak $y_p$, tidak perlu repot menghitung $-D/4a$ jika angkanya besar: cukup cari $x_p = -b/2a$ terlebih dahulu, lalu substitusikan langsung ke $f(x)$!"
      },
      "questions": [
        {
          "id": "sma10-b6-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Koordinat titik puncak dari fungsi kuadrat $f(x) = x^2 - 4x + 7$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(2, 7)$"
            },
            {
              "key": "B",
              "text": "$(-2, 3)$"
            },
            {
              "key": "C",
              "text": "$(4, 7)$"
            },
            {
              "key": "D",
              "text": "$(2, 3)$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan absis titik puncak (sumbu simetri) menggunakan rumus $x_p = -\\frac{b}{2a}$, lalu substitusikan hasilnya ke $f(x)$ untuk memperoleh nilai $y_p$.",
          "bestSolution": "**Diketahui:**\n- Fungsi kuadrat $f(x) = x^2 - 4x + 7$.\n- Koefisien: $a = 1$, $b = -4$, $c = 7$.\n\n**Ditanya:** Koordinat titik puncak parabola.\n\n**Langkah Penyelesaian:**\n1. Tentukan absis titik puncak dengan rumus $x_p = -\\frac{b}{2a}$:\n$$x_p = -\\frac{-4}{2(1)} = \\frac{4}{2} = 2$$\n2. Substitusikan $x = 2$ ke fungsi untuk mendapatkan ordinat titik puncak:\n$$y_p = f(2) = (2)^2 - 4(2) + 7 = 4 - 8 + 7 = 3$$\nJadi, koordinat titik puncaknya adalah $(2, 3)$.\n\n**Jawaban:** $(2, 3)$ (Opsi D)."
        },
        {
          "id": "sma10-b6-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai diskriminan dari fungsi kuadrat $f(x) = 2x^2 - 5x - 3$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "1"
            },
            {
              "key": "B",
              "text": "49"
            },
            {
              "key": "C",
              "text": "-1"
            },
            {
              "key": "D",
              "text": "25"
            }
          ],
          "correctAnswer": "B",
          "hint": "Identifikasi koefisien $a$, $b$, dan $c$ dari bentuk umum $ax^2 + bx + c$, lalu hitung nilai diskriminan menggunakan rumus $D = b^2 - 4ac$.",
          "bestSolution": "**Diketahui:**\n- Fungsi kuadrat $f(x) = 2x^2 - 5x - 3$.\n- Koefisien: $a = 2$, $b = -5$, $c = -3$.\n\n**Ditanya:** Nilai diskriminan $D$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus diskriminan:\n$$D = b^2 - 4ac$$\n2. Substitusikan nilai koefisien dengan hati-hati pada tanda negatif:\n$$D = (-5)^2 - 4(2)(-3)$$\n3. Hitung operasinya:\n$$D = 25 - (-24) = 25 + 24 = 49$$\nJadi, nilai diskriminannya adalah $49$.\n\n**Jawaban:** $49$ (Opsi B)."
        },
        {
          "id": "sma10-b6-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Persamaan sumbu simetri dari kurva parabola $f(x) = -3x^2 + 12x - 5$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$x = -2$"
            },
            {
              "key": "B",
              "text": "$x = 4$"
            },
            {
              "key": "C",
              "text": "$x = -4$"
            },
            {
              "key": "D",
              "text": "$x = 2$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus persamaan sumbu simetri parabola $x = -\\frac{b}{2a}$ dengan memperhatikan tanda koefisien $a$ dan $b$.",
          "bestSolution": "**Diketahui:**\n- Fungsi kuadrat $f(x) = -3x^2 + 12x - 5$.\n- Koefisien: $a = -3$, $b = 12$, $c = -5$.\n\n**Ditanya:** Persamaan sumbu simetri parabola.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus sumbu simetri $x = -\\frac{b}{2a}$:\n$$x = -\\frac{12}{2(-3)}$$\n2. Hitung penyebut dan sederhanakan:\n$$x = -\\frac{12}{-6} = 2$$\nJadi, persamaan sumbu simetrinya adalah $x = 2$.\n\n**Jawaban:** $x = 2$ (Opsi D)."
        },
        {
          "id": "sma10-b6-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah peluru ditembakkan ke atas dengan persamaan lintasan $h(t) = 30t - 5t^2$ (dalam meter). Tinggi maksimum yang dapat dicapai peluru tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "45 meter"
            },
            {
              "key": "B",
              "text": "30 meter"
            },
            {
              "key": "C",
              "text": "50 meter"
            },
            {
              "key": "D",
              "text": "60 meter"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tinggi maksimum dicapai pada titik puncak parabola. Cari waktu $t$ saat puncak menggunakan $t_p = -\\frac{b}{2a}$, lalu substitusikan kembali ke persamaan $h(t)$.",
          "bestSolution": "**Diketahui:**\n- Tinggi peluru memenuhi $h(t) = 30t - 5t^2$ (dalam meter).\n- Koefisien: $a = -5$ dan $b = 30$.\n\n**Ditanya:** Tinggi maksimum peluru.\n\n**Langkah Penyelesaian:**\n1. Tinggi maksimum tercapai di titik puncak parabola. Cari waktu puncaknya:\n$$t_p = -\\frac{b}{2a} = -\\frac{30}{2(-5)} = \\frac{30}{10} = 3\\text{ detik}$$\n2. Substitusikan $t = 3$ ke fungsi tinggi:\n$$h(3) = 30(3) - 5(3)^2 = 90 - 5(9) = 90 - 45 = 45\\text{ meter}$$\nJadi, tinggi maksimum peluru adalah $45\\text{ meter}$.\n\n**Jawaban:** $45\\text{ meter}$ (Opsi A)."
        },
        {
          "id": "sma10-b6-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Sumbu simetri dari fungsi $f(x) = x^2 - 6x + 8$ adalah garis...",
          "options": [
            {
              "key": "A",
              "text": "x = -3"
            },
            {
              "key": "B",
              "text": "x = 3"
            },
            {
              "key": "C",
              "text": "x = 6"
            },
            {
              "key": "D",
              "text": "x = 4"
            }
          ],
          "correctAnswer": "B",
          "hint": "Persamaan sumbu simetri fungsi kuadrat $f(x) = ax^2 + bx + c$ dirumuskan oleh $x = -\\frac{b}{2a}$.",
          "bestSolution": "**Diketahui:**\n- Fungsi kuadrat $f(x) = x^2 - 6x + 8$.\n- Koefisien: $a = 1$ dan $b = -6$.\n\n**Ditanya:** Persamaan sumbu simetri.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus sumbu simetri:\n$$x = -\\frac{b}{2a}$$\n2. Substitusikan $a = 1$ dan $b = -6$:\n$$x = -\\frac{-6}{2(1)} = \\frac{6}{2} = 3$$\nJadi, sumbu simetrinya adalah garis $x = 3$.\n\n**Jawaban:** $x = 3$ (Opsi B)."
        },
        {
          "id": "sma10-b6-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Titik puncak dari fungsi kuadrat $f(x) = x^2 - 4x - 5$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "(2, -5)"
            },
            {
              "key": "B",
              "text": "(-2, 7)"
            },
            {
              "key": "C",
              "text": "(2, -9)"
            },
            {
              "key": "D",
              "text": "(4, -5)"
            }
          ],
          "correctAnswer": "C",
          "hint": "Hitung koordinat $x_p = -\\frac{b}{2a}$ terlebih dahulu, kemudian tentukan $y_p = f(x_p)$ sebagai ordinat titik puncak.",
          "bestSolution": "**Diketahui:**\n- Fungsi kuadrat $f(x) = x^2 - 4x - 5$.\n- Koefisien: $a = 1$, $b = -4$, $c = -5$.\n\n**Ditanya:** Titik puncak parabola.\n\n**Langkah Penyelesaian:**\n1. Hitung absis titik puncak:\n$$x_p = -\\frac{b}{2a} = -\\frac{-4}{2(1)} = 2$$\n2. Hitung ordinat titik puncak dengan substitusi $x = 2$:\n$$y_p = f(2) = (2)^2 - 4(2) - 5 = 4 - 8 - 5 = -9$$\nJadi, titik puncaknya adalah $(2, -9)$.\n\n**Jawaban:** $(2, -9)$ (Opsi C)."
        },
        {
          "id": "sma10-b6-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Titik potong grafik $f(x) = x^2 - 5x + 6$ dengan sumbu-X adalah...",
          "options": [
            {
              "key": "A",
              "text": "(-2, 0) dan (-3, 0)"
            },
            {
              "key": "B",
              "text": "(1, 0) dan (6, 0)"
            },
            {
              "key": "C",
              "text": "(2, 0) dan (3, 0)"
            },
            {
              "key": "D",
              "text": "(-1, 0) dan (-6, 0)"
            }
          ],
          "correctAnswer": "C",
          "hint": "Grafik memotong sumbu-X saat $f(x) = 0$. Faktorkan persamaan kuadrat tersebut untuk menemukan nilai-nilai $x$ yang memenuhi.",
          "bestSolution": "**Diketahui:**\n- Fungsi kuadrat $f(x) = x^2 - 5x + 6$.\n\n**Ditanya:** Titik potong grafik dengan sumbu-$X$.\n\n**Langkah Penyelesaian:**\n1. Grafik memotong sumbu-$X$ saat $f(x) = 0$:\n$$x^2 - 5x + 6 = 0$$\n2. Faktorkan persamaan kuadrat dengan mencari dua bilangan yang hasil kalinya $6$ dan jumlahnya $-5$, yaitu $-2$ dan $-3$:\n$$(x - 2)(x - 3) = 0$$\n3. Diperoleh $x = 2$ atau $x = 3$. Karena nilai $y = 0$ pada sumbu-$X$, titik potongnya adalah $(2, 0)$ dan $(3, 0)$.\n\n**Jawaban:** $(2, 0)$ dan $(3, 0)$ (Opsi C)."
        },
        {
          "id": "sma10-b6-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai diskriminan ($D$) dari $f(x) = 2x^2 - 4x + 3$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "8"
            },
            {
              "key": "B",
              "text": "-16"
            },
            {
              "key": "C",
              "text": "16"
            },
            {
              "key": "D",
              "text": "-8"
            }
          ],
          "correctAnswer": "D",
          "hint": "Substitusikan koefisien $a$, $b$, dan $c$ ke dalam rumus diskriminan $D = b^2 - 4ac$.",
          "bestSolution": "**Diketahui:**\n- Fungsi kuadrat $f(x) = 2x^2 - 4x + 3$.\n- Koefisien: $a = 2$, $b = -4$, $c = 3$.\n\n**Ditanya:** Nilai diskriminan $D$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus diskriminan:\n$$D = b^2 - 4ac$$\n2. Substitusikan koefisien:\n$$D = (-4)^2 - 4(2)(3)$$\n3. Hitung operasinya:\n$$D = 16 - 24 = -8$$\nKarena diskriminan negatif, parabola tidak memotong sumbu-$X$.\n\n**Jawaban:** $-8$ (Opsi D)."
        },
        {
          "id": "sma10-b6-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika fungsi kuadrat memiliki $a > 0$ dan $D < 0$, maka grafiknya bersifat...",
          "options": [
            {
              "key": "A",
              "text": "Definit positif (selalu di atas sumbu-X)"
            },
            {
              "key": "B",
              "text": "Definit negatif (selalu di bawah sumbu-X)"
            },
            {
              "key": "C",
              "text": "Menyinggung sumbu-X"
            },
            {
              "key": "D",
              "text": "Memotong sumbu-X di dua titik"
            }
          ],
          "correctAnswer": "A",
          "hint": "Analisis dua hal: apa arti nilai $a > 0$ terhadap arah terbukanya parabola, dan apa arti $D < 0$ terhadap banyaknya titik potong grafik dengan sumbu-X.",
          "bestSolution": "**Diketahui:**\n- Fungsi kuadrat dengan $a > 0$ dan diskriminan $D < 0$.\n\n**Ditanya:** Sifat grafik fungsi tersebut.\n\n**Langkah Penyelesaian:**\n**Konsep:** Tanda koefisien $a$ menentukan arah terbukanya parabola, sedangkan tanda diskriminan menentukan banyak titik potong dengan sumbu-$X$.\n\n**Analisis:**\n1. Karena $a > 0$, parabola terbuka ke atas sehingga grafiknya memiliki titik puncak minimum.\n2. Karena $D < 0$, persamaan $ax^2 + bx + c = 0$ tidak memiliki akar real. Artinya, grafik tidak pernah memotong maupun menyinggung sumbu-$X$.\n3. Parabola yang terbuka ke atas dan tidak pernah menyentuh sumbu-$X$ selalu berada di atas sumbu-$X$ untuk semua nilai $x$. Sifat ini disebut definit positif.\n\n**Jawaban:** Definit positif (selalu di atas sumbu-$X$) (Opsi A)."
        },
        {
          "id": "sma10-b6-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Persamaan fungsi kuadrat yang berpuncak di $(1, -4)$ dan melalui $(0, -3)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "f(x) = x^2 - 2x - 3"
            },
            {
              "key": "B",
              "text": "f(x) = x^2 + 2x - 3"
            },
            {
              "key": "C",
              "text": "f(x) = 2x^2 - 4x - 3"
            },
            {
              "key": "D",
              "text": "f(x) = x^2 - 2x - 4"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan bentuk umum persamaan fungsi kuadrat jika diketahui titik puncak $(x_p, y_p)$, yaitu $f(x) = a(x - x_p)^2 + y_p$, lalu cari nilai $a$ dengan mensubstitusikan titik yang dilalui grafik.",
          "bestSolution": "**Diketahui:**\n- Titik puncak parabola $(1, -4)$.\n- Grafik melalui titik $(0, -3)$.\n\n**Ditanya:** Persamaan fungsi kuadratnya.\n\n**Langkah Penyelesaian:**\n1. Gunakan bentuk puncak $f(x) = a(x - x_p)^2 + y_p$ dengan $(x_p, y_p) = (1, -4)$:\n$$f(x) = a(x - 1)^2 - 4$$\n2. Substitusikan titik $(0, -3)$ untuk mencari $a$:\n$$-3 = a(0 - 1)^2 - 4 \\implies -3 = a - 4 \\implies a = 1$$\n3. Substitusikan $a = 1$ lalu jabarkan:\n$$f(x) = (x - 1)^2 - 4 = x^2 - 2x + 1 - 4 = x^2 - 2x - 3$$\nJadi, persamaan fungsinya adalah $f(x) = x^2 - 2x - 3$.\n\n**Jawaban:** $f(x) = x^2 - 2x - 3$ (Opsi A)."
        },
        {
          "id": "sma10-b6-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Tinggi peluru dinyatakan dengan $h(t) = 40t - 5t^2$ meter. Tinggi maksimum peluru adalah...",
          "options": [
            {
              "key": "A",
              "text": "75 meter"
            },
            {
              "key": "B",
              "text": "85 meter"
            },
            {
              "key": "C",
              "text": "100 meter"
            },
            {
              "key": "D",
              "text": "80 meter"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan waktu saat peluru mencapai puncak dengan $t = -\\frac{b}{2a}$, kemudian substitusikan ke fungsi $h(t)$ untuk memperoleh tinggi maksimum.",
          "bestSolution": "**Diketahui:**\n- Tinggi peluru $h(t) = 40t - 5t^2$ meter.\n- Koefisien: $a = -5$ dan $b = 40$.\n\n**Ditanya:** Tinggi maksimum peluru.\n\n**Langkah Penyelesaian:**\n1. Tentukan waktu ketika peluru mencapai puncak:\n$$t_p = -\\frac{b}{2a} = -\\frac{40}{2(-5)} = \\frac{40}{10} = 4\\text{ detik}$$\n2. Substitusikan $t = 4$ ke fungsi tinggi:\n$$h(4) = 40(4) - 5(4)^2 = 160 - 5(16) = 160 - 80 = 80\\text{ meter}$$\nJadi, tinggi maksimum peluru adalah $80\\text{ meter}$.\n\n**Jawaban:** $80\\text{ meter}$ (Opsi D)."
        },
        {
          "id": "sma10-b6-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Kawat 80 meter memagari 3 sisi kebun persegi panjang (satu sisi tembok). Luas maksimum kebun adalah...",
          "options": [
            {
              "key": "A",
              "text": "600 m^2"
            },
            {
              "key": "B",
              "text": "400 m^2"
            },
            {
              "key": "C",
              "text": "800 m^2"
            },
            {
              "key": "D",
              "text": "1.000 m^2"
            }
          ],
          "correctAnswer": "C",
          "hint": "Misalkan panjang dan lebar kebun sebagai $p$ dan $l$, nyatakan keliling 3 sisi yang dipagari menjadi persamaan untuk menyatakan satu variabel dalam variabel lainnya, lalu cari nilai maksimum fungsi kuadrat luasnya ($L = p \\times l$).",
          "bestSolution": "**Diketahui:**\n- Kawat sepanjang $80\\text{ meter}$ memagari 3 sisi kebun persegi panjang.\n- Satu sisi lainnya memanfaatkan tembok sehingga tidak perlu dipagari.\n\n**Ditanya:** Luas maksimum kebun.\n\n**Langkah Penyelesaian:**\n1. Misalkan $l$ adalah panjang dua sisi yang tegak lurus tembok dan $p$ adalah panjang sisi yang sejajar tembok. Panjang kawat memenuhi:\n$$2l + p = 80 \\implies p = 80 - 2l$$\n2. Nyatakan luas kebun sebagai fungsi dari $l$:\n$$L(l) = p \\cdot l = (80 - 2l)l = 80l - 2l^2$$\n3. Fungsi kuadrat dengan $a = -2$ dan $b = 80$ mencapai maksimum pada:\n$$l = -\\frac{b}{2a} = -\\frac{80}{2(-2)} = \\frac{80}{4} = 20\\text{ meter}$$\n4. Hitung panjang $p$ dan luas maksimum:\n$$p = 80 - 2(20) = 40\\text{ meter}$$\n$$L_{\\max} = 40 \\times 20 = 800\\text{ m}^2$$\nJadi, luas maksimum kebun adalah $800\\text{ m}^2$.\n\n**Jawaban:** $800\\text{ m}^2$ (Opsi C)."
        },
        {
          "id": "sma10-b6-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dua bilangan memiliki selisih 10. Hasil kali minimum kedua bilangan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "-20"
            },
            {
              "key": "B",
              "text": "-25"
            },
            {
              "key": "C",
              "text": "-16"
            },
            {
              "key": "D",
              "text": "-30"
            }
          ],
          "correctAnswer": "B",
          "hint": "Nyatakan kedua bilangan dalam satu variabel berdasarkan selisihnya, susun fungsi kuadrat untuk hasil kali keduanya, lalu tentukan nilai minimumnya pada titik puncak.",
          "bestSolution": "**Diketahui:**\n- Dua bilangan memiliki selisih $10$.\n\n**Ditanya:** Hasil kali minimum kedua bilangan tersebut.\n\n**Langkah Penyelesaian:**\n1. Misalkan bilangan pertama $x$, maka bilangan kedua $x - 10$ karena selisihnya $10$. Hasil kalinya:\n$$P(x) = x(x - 10) = x^2 - 10x$$\n2. Fungsi kuadrat ini terbuka ke atas ($a = 1 > 0$), sehingga nilai minimumnya berada di titik puncak:\n$$x = -\\frac{b}{2a} = -\\frac{-10}{2(1)} = 5$$\n3. Substitusikan $x = 5$ untuk menghitung hasil kali minimum:\n$$P_{\\min} = 5(5 - 10) = 5(-5) = -25$$\nJadi, hasil kali minimumnya adalah $-25$.\n\n**Jawaban:** $-25$ (Opsi B)."
        },
        {
          "id": "sma10-b6-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Roket mencapai $h = 0$ saat $t = 0$ dan $t = 6$, serta mencapai $h = 45$ saat $t = 3$. Persamaan lintasannya adalah...",
          "options": [
            {
              "key": "A",
              "text": "h(t) = -5t^2 + 15t"
            },
            {
              "key": "B",
              "text": "h(t) = -3t^2 + 18t"
            },
            {
              "key": "C",
              "text": "h(t) = -4t^2 + 24t"
            },
            {
              "key": "D",
              "text": "h(t) = -5t^2 + 30t"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan bentuk faktorisasi $h(t) = a(t - t_1)(t - t_2)$ dari dua nilai $t$ saat $h = 0$, lalu tentukan nilai $a$ menggunakan titik puncak yang diketahui.",
          "bestSolution": "**Diketahui:**\n- Tinggi roket $h = 0$ saat $t = 0$ dan $t = 6$.\n- Tinggi roket $h = 45$ saat $t = 3$.\n\n**Ditanya:** Persamaan lintasan roket $h(t)$.\n\n**Langkah Penyelesaian:**\n1. Karena $h = 0$ pada $t = 0$ dan $t = 6$, gunakan bentuk faktorisasi:\n$$h(t) = a(t - 0)(t - 6) = at(t - 6)$$\n2. Substitusikan titik $(t, h) = (3, 45)$ untuk mencari $a$:\n$$45 = a(3)(3 - 6) = a(3)(-3) = -9a \\implies a = -5$$\n3. Tulis persamaan dan jabarkan:\n$$h(t) = -5t(t - 6) = -5t^2 + 30t$$\nJadi, persamaan lintasannya adalah $h(t) = -5t^2 + 30t$.\n\n**Jawaban:** $h(t) = -5t^2 + 30t$ (Opsi D)."
        },
        {
          "id": "sma10-b6-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Grafik fungsi kuadrat $f(x) = ax^2 + bx + c$ memotong sumbu-Y di titik...",
          "options": [
            {
              "key": "A",
              "text": "(c, 0)"
            },
            {
              "key": "B",
              "text": "(0, -c)"
            },
            {
              "key": "C",
              "text": "(0, c)"
            },
            {
              "key": "D",
              "text": "(-c, 0)"
            }
          ],
          "correctAnswer": "C",
          "hint": "Ingat bahwa setiap titik potong kurva dengan sumbu-Y selalu memiliki absis $x = 0$; substitusikan nilai tersebut ke dalam $f(x)$.",
          "bestSolution": "**Diketahui:**\n- Fungsi kuadrat $f(x) = ax^2 + bx + c$.\n\n**Ditanya:** Titik potong grafik dengan sumbu-$Y$.\n\n**Langkah Penyelesaian:**\n**Konsep:** Setiap titik pada sumbu-$Y$ memiliki absis $x = 0$.\n\n**Analisis:**\n1. Substitusikan $x = 0$ ke dalam fungsi:\n$$f(0) = a(0)^2 + b(0) + c = c$$\n2. Jadi, ketika $x = 0$, nilai fungsinya adalah $y = c$. Titik yang diperoleh adalah $(0, c)$.\n3. Titik potong sumbu-$Y$ selalu berbentuk $(0, y)$, bukan $(x, 0)$, karena letaknya pada sumbu vertikal.\n\n**Jawaban:** $(0, c)$ (Opsi C)."
        },
        {
          "id": "sma10-b6-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Garis $y = 2x + k$ menyinggung parabola $y = x^2 - 4x + 10$. Nilai $k$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "1"
            },
            {
              "key": "B",
              "text": "2"
            },
            {
              "key": "C",
              "text": "-1"
            },
            {
              "key": "D",
              "text": "0"
            }
          ],
          "correctAnswer": "A",
          "hint": "Samakan kedua persamaan $y$ untuk membentuk persamaan kuadrat gabungan, kemudian terapkan syarat dua kurva saling menyinggung, yaitu diskriminan $D = 0$.",
          "bestSolution": "**Diketahui:**\n- Garis $y = 2x + k$ menyinggung parabola $y = x^2 - 4x + 10$.\n\n**Ditanya:** Nilai $k$.\n\n**Langkah Penyelesaian:**\n1. Samakan kedua persamaan $y$ untuk mencari titik potong:\n$$x^2 - 4x + 10 = 2x + k$$\n2. Pindahkan semua suku ke satu ruas:\n$$x^2 - 6x + (10 - k) = 0$$\n3. Garis menyinggung parabola berarti persamaan kuadrat gabungan memiliki tepat satu solusi, sehingga diskriminannya nol:\n$$D = b^2 - 4ac = 0$$\n$$(-6)^2 - 4(1)(10 - k) = 0$$\n$$36 - 40 + 4k = 0 \\implies 4k = 4 \\implies k = 1$$\nJadi, nilai $k$ adalah $1$.\n\n**Jawaban:** $1$ (Opsi A)."
        },
        {
          "id": "sma10-b6-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Agar $f(x) = (m - 1)x^2 + 4x + (m - 1)$ selalu bernilai negatif untuk setiap $x \\in \\mathbb{R}$, batas $m$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "m > 3"
            },
            {
              "key": "B",
              "text": "-1 < m < 3"
            },
            {
              "key": "C",
              "text": "m < -1"
            },
            {
              "key": "D",
              "text": "m < 1"
            }
          ],
          "correctAnswer": "C",
          "hint": "Syarat definit negatif: $a < 0$ dan $D < 0$.",
          "bestSolution": "**Diketahui:**\n- $f(x) = (m - 1)x^2 + 4x + (m - 1)$.\n- Syarat: $f(x)$ selalu bernilai negatif untuk setiap $x \\in \\mathbb{R}$.\n\n**Ditanya:** Batas nilai $m$.\n\n**Langkah Penyelesaian:**\n1. Syarat definit negatif: koefisien $a < 0$ dan diskriminan $D < 0$. Dari $a = m - 1 < 0$ diperoleh:\n$$m < 1$$\n2. Hitung diskriminan dengan $a = m - 1$, $b = 4$, dan $c = m - 1$:\n$$D = 4^2 - 4(m - 1)(m - 1) = 16 - 4(m - 1)^2$$\n3. Syarat $D < 0$:\n$$16 - 4(m - 1)^2 < 0 \\implies 4 - (m - 1)^2 < 0 \\implies (m - 1)^2 > 4$$\n$$m - 1 < -2 \\text{ atau } m - 1 > 2 \\implies m < -1 \\text{ atau } m > 3$$\n4. Iriskan dengan syarat $m < 1$: irisan $m < 1$ dengan $m < -1$ atau $m > 3$ adalah $m < -1$.\n\n**Jawaban:** $m < -1$ (Opsi C)."
        },
        {
          "id": "sma10-b6-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Persamaan kuadrat yang akar-akarnya adalah absis potong $y = 2x^2 - 3x + 1$ dan $y = x^2 + 2x - 5$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "x^2 + 5x + 6 = 0"
            },
            {
              "key": "B",
              "text": "x^2 - 5x + 6 = 0"
            },
            {
              "key": "C",
              "text": "x^2 - x - 4 = 0"
            },
            {
              "key": "D",
              "text": "x^2 + x - 6 = 0"
            }
          ],
          "correctAnswer": "B",
          "hint": "Titik potong kedua kurva terjadi saat nilai $y$ keduanya sama. Samakan kedua persamaan kuadrat tersebut lalu pindahkan semua suku ke satu ruas.",
          "bestSolution": "**Diketahui:**\n- Kurva $y = 2x^2 - 3x + 1$ dan $y = x^2 + 2x - 5$.\n\n**Ditanya:** Persamaan kuadrat yang akar-akarnya adalah absis titik potong kedua kurva.\n\n**Langkah Penyelesaian:**\n1. Titik potong terjadi saat nilai $y$ kedua kurva sama:\n$$2x^2 - 3x + 1 = x^2 + 2x - 5$$\n2. Pindahkan semua suku ke satu ruas:\n$$2x^2 - x^2 - 3x - 2x + 1 + 5 = 0$$\n$$x^2 - 5x + 6 = 0$$\n3. Persamaan ini memiliki akar $x = 2$ dan $x = 3$ (dari faktor $(x - 2)(x - 3) = 0$), yang merupakan absis kedua titik potong. Jadi, persamaan kuadrat yang diminta adalah $x^2 - 5x + 6 = 0$.\n\n**Jawaban:** $x^2 - 5x + 6 = 0$ (Opsi B)."
        },
        {
          "id": "sma10-b6-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Grafik $f(x) = x^2 + bx + c$ digeser 2 satuan ke kanan dan 3 ke atas menjadi $g(x) = x^2 - 2x + 6$. Nilai $b + c$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "6"
            },
            {
              "key": "B",
              "text": "5"
            },
            {
              "key": "C",
              "text": "7"
            },
            {
              "key": "D",
              "text": "4"
            }
          ],
          "correctAnswer": "B",
          "hint": "Untuk menggeser grafik $f(x)$ ke kanan sejauh $h$ dan ke atas sejauh $k$, gunakan transformasi $g(x) = f(x - h) + k$, lalu samakan koefisien suku sejenisnya.",
          "bestSolution": "**Diketahui:**\n- Grafik $f(x) = x^2 + bx + c$ digeser 2 satuan ke kanan dan 3 satuan ke atas menjadi $g(x) = x^2 - 2x + 6$.\n\n**Ditanya:** Nilai $b + c$.\n\n**Langkah Penyelesaian:**\n1. Pergeseran $2$ satuan ke kanan dan $3$ satuan ke atas dirumuskan:\n$$g(x) = f(x - 2) + 3$$\n2. Substitusikan $f(x - 2)$:\n$$g(x) = (x - 2)^2 + b(x - 2) + c + 3$$\n$$g(x) = x^2 - 4x + 4 + bx - 2b + c + 3$$\n$$g(x) = x^2 + (b - 4)x + (7 - 2b + c)$$\n3. Bandingkan dengan $g(x) = x^2 - 2x + 6$:\n$$b - 4 = -2 \\implies b = 2$$\n$$7 - 2b + c = 6 \\implies 7 - 4 + c = 6 \\implies c = 3$$\n4. Hitung $b + c = 2 + 3 = 5$.\n\n**Jawaban:** $5$ (Opsi B)."
        },
        {
          "id": "sma10-b6-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Nilai minimum $f(x) = 2x^2 - 8x + k$ pada interval $[0, 5]$ adalah 3. Nilai $k$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "11"
            },
            {
              "key": "B",
              "text": "9"
            },
            {
              "key": "C",
              "text": "8"
            },
            {
              "key": "D",
              "text": "13"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan letak sumbu simetri $x_p = -\\frac{b}{2a}$ terlebih dahulu untuk memeriksa apakah titik puncak berada di dalam interval yang diberikan, lalu hitung nilai minimumnya.",
          "bestSolution": "**Diketahui:**\n- Fungsi $f(x) = 2x^2 - 8x + k$ pada interval $[0, 5]$.\n- Nilai minimum pada interval tersebut adalah $3$.\n\n**Ditanya:** Nilai $k$.\n\n**Langkah Penyelesaian:**\n1. Cari letak sumbu simetri parabola:\n$$x_p = -\\frac{b}{2a} = -\\frac{-8}{2(2)} = \\frac{8}{4} = 2$$\n2. Karena $x_p = 2$ berada di dalam interval $[0, 5]$ dan $a = 2 > 0$ (parabola terbuka ke atas), nilai minimum dicapai di titik puncak $x = 2$.\n3. Hitung nilai minimum:\n$$f(2) = 2(2)^2 - 8(2) + k = 8 - 16 + k = k - 8$$\n4. Samakan dengan nilai minimum yang diketahui:\n$$k - 8 = 3 \\implies k = 11$$\nJadi, nilai $k$ adalah $11$.\n\n**Jawaban:** $11$ (Opsi A)."
        }
      ]
    },
    {
      "id": "sma10-bab7-statistika",
      "title": "Bab 7: Statistika",
      "track": "wajib",
      "summary": {
        "overview": "Di tengah derasnya arus informasi di era big data, kemampuan membaca, mengolah, dan menarik kesimpulan yang valid dari kumpulan data numerik merupakan kecakapan literasi paling esensial. Pemerintah menggunakan sensus demografi untuk mendistribusikan subsidi bantuan sosial, dokter memantau grafik distribusi tensi darah pasien, serta lembaga survei menganalisis preferensi konsumen melalui ukuran pemusatan dan penyebaran data. Di sektor perbankan dan asuransi, aktuaris mengolah data klaim nasabah untuk menghitung premi yang wajar dan memitigasi risiko keuangan.\n\nStatistika bukan sekadar menghitung rata-rata secara mekanis. Matematikawan mengembangkan ukuran pemusatan data (mean, median, modus) serta ukuran penempatan (kuartil, desil, persentil) untuk menangkap gambaran utuh dari populasi data kelompok. Selain itu, ukuran penyebaran seperti jangkauan interkuartil dan diagram kotak garis (box plot) sangat berharga untuk mendeteksi adanya data pencilan (outlier) yang dapat membiaskan kesimpulan penelitian.\n\nBab ini membimbing siswa mengolah data berkelompok yang disajikan dalam tabel distribusi frekuensi dan histogram: menghitung rata-rata dengan metode nilai tengah dan rata-rata sementara, menentukan kelas median dan kuartil, mencari modus data berkelompok, serta menganalisis sebaran variabilitas data secara objektif.",
        "coreConcepts": [
          "Mean (Rata-Rata Hitung) Data Berkelompok: Dihitung dengan rumus $\\bar{x} = \\frac{\\Sigma f_i x_i}{\\Sigma f_i}$, di mana $x_i$ adalah nilai tengah kelas ke-$i$ dan $f_i$ adalah frekuensi kelas.",
          "Median Data Berkelompok: Nilai tengah yang membagi data terurut menjadi dua bagian sama besar: $Me = L + \\left(\\frac{\\frac{n}{2} - \\Sigma f_k}{f_{me}}\\right) \\cdot c$, di mana $L$ adalah tepi bawah kelas median, $\\Sigma f_k$ frekuensi kumulatif sebelum kelas median, $f_{me}$ frekuensi kelas median, dan $c$ panjang interval kelas.",
          "Modus Data Berkelompok: Nilai yang paling sering muncul: $Mo = L + \\left(\\frac{d_1}{d_1 + d_2}\\right) \\cdot c$, di mana $d_1$ selisih frekuensi kelas modus dengan frekuensi kelas sebelumnya, dan $d_2$ selisih frekuensi kelas modus dengan kelas sesudahnya.",
          "Ukuran Penyebaran Data: Jangkauan (range), Jangkauan Interkuartil ($QR = Q_3 - Q_1$), Simpangan Kuartil ($Q_d = \\frac{1}{2}(Q_3 - Q_1)$), serta deteksi pencilan (outlier)."
        ],
        "workedExamples": [
          {
            "title": "Menghitung Mean Data Berkelompok dengan Nilai Tengah",
            "problem": "Diberikan tabel frekuensi sederhana:\n- Kelas 1–5 ($f=3$, nilai tengah $x=3$)\n- Kelas 6–10 ($f=7$, nilai tengah $x=8$)\nHitunglah nilai rata-rata hitung (mean) data tersebut.",
            "solution": "Langkah 1: Hitung perkalian $f_i x_i$ untuk tiap kelas:\n- Kelas 1: $3 \\times 3 = 9$\n- Kelas 2: $7 \\times 8 = 56$\n- Total perkalian $\\Sigma f_i x_i = 9 + 56 = 65$\n\nLangkah 2: Hitung total frekuensi $\\Sigma f_i = 3 + 7 = 10$.\n\nLangkah 3: Hitung mean:\n$$\\bar{x} = \\frac{\\Sigma f_i x_i}{\\Sigma f_i} = \\frac{65}{10} = 6{,}5$$\nNilai rata-rata data tersebut adalah **6,5**."
          },
          {
            "title": "Menentukan Modus Data Berkelompok",
            "problem": "Suatu kelas modus memiliki tepi bawah $L = 20{,}5$, panjang kelas $c = 5$, selisih frekuensi dengan kelas sebelumnya $d_1 = 3$, dan selisih frekuensi dengan kelas sesudahnya $d_2 = 2$. Hitung nilai modusnya.",
            "solution": "Langkah 1: Terapkan rumus modus data berkelompok:\n$$Mo = L + \\left(\\frac{d_1}{d_1 + d_2}\\right) \\cdot c$$\n\nLangkah 2: Masukkan angka yang diketahui:\n$$Mo = 20{,}5 + \\left(\\frac{3}{3 + 2}\\right) \\cdot 5 = 20{,}5 + \\left(\\frac{3}{5}\\right) \\cdot 5 = 20{,}5 + 3 = 23{,}5$$\nNilai modus data adalah **23,5**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Mean Data Berkelompok",
            "formula": "\\bar{x} = \\frac{\\Sigma f_i x_i}{\\Sigma f_i}"
          },
          {
            "label": "Modus Data Berkelompok",
            "formula": "Mo = L + \\left(\\frac{d_1}{d_1 + d_2}\\right) \\cdot c"
          },
          {
            "label": "Median Data Berkelompok",
            "formula": "Me = L + \\left(\\frac{\\frac{n}{2} - \\Sigma f_k}{f_{me}}\\right) \\cdot c"
          }
        ],
        "misconceptions": [
          "Mengira nilai tengah kelas dihitung dari tepi bawah dan tepi atas, bukan dari batas bawah dan batas atas.",
          "Lupa bahwa tepi bawah kelas bernilai batas bawah dikurangi 0,5 pada data bertingkat bulat."
        ],
        "tutorTip": "Tepi bawah ($L$) untuk bilangan bulat selalu: Batas Bawah dikurangi 0,5. Misalnya batas kelas $21-25$, maka $L = 21 - 0{,}5 = 20{,}5$!"
      },
      "questions": [
        {
          "id": "sma10-b7-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai rata-rata dari data tunggal $6, 8, 7, 9, 10$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "7"
            },
            {
              "key": "B",
              "text": "8"
            },
            {
              "key": "C",
              "text": "8,5"
            },
            {
              "key": "D",
              "text": "7,5"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jumlahkan seluruh nilai data kemudian bagi dengan banyaknya data untuk mendapatkan nilai rata-rata.",
          "bestSolution": "**Diketahui:**\n- Data tunggal: $6, 8, 7, 9, 10$.\n- Banyak data $n = 5$.\n\n**Ditanya:** Nilai rata-rata (mean) dari data tersebut.\n\n**Langkah Penyelesaian:**\n1. Rata-rata data tunggal dihitung dengan menjumlahkan seluruh data, lalu membaginya dengan banyak data:\n$$\\bar{x} = \\frac{\\sum x_i}{n}$$\n2. Jumlahkan kelima data:\n$$6 + 8 + 7 + 9 + 10 = 40$$\n3. Bagi jumlah data dengan banyaknya data:\n$$\\bar{x} = \\frac{40}{5} = 8$$\n4. Jadi, rata-rata data tersebut adalah 8.\n\n**Jawaban:** Nilai rata-rata data tersebut adalah 8 (Opsi B)."
        },
        {
          "id": "sma10-b7-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Median dari data terurut $4, 5, 7, 8, 10, 12, 14$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "7"
            },
            {
              "key": "B",
              "text": "10"
            },
            {
              "key": "C",
              "text": "7,5"
            },
            {
              "key": "D",
              "text": "8"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan nilai tengah dari kumpulan data yang sudah terurut.",
          "bestSolution": "**Diketahui:**\n- Data sudah terurut: $4, 5, 7, 8, 10, 12, 14$.\n- Banyak data $n = 7$ (ganjil).\n\n**Ditanya:** Median dari data tersebut.\n\n**Langkah Penyelesaian:**\n1. Karena banyak data ganjil, median adalah data yang berada tepat di tengah, yaitu data ke-$\\frac{n+1}{2}$:\n$$\\text{Letak median} = \\frac{7+1}{2} = \\frac{8}{2} = 4$$\n2. Median adalah data ke-4. Urutan data: ke-1 = 4, ke-2 = 5, ke-3 = 7, ke-4 = 8, ke-5 = 10, ke-6 = 12, ke-7 = 14.\n3. Jadi, data ke-4 adalah 8 sehingga mediannya adalah 8. Nilai 7 dan 10 bukan median karena bukan data tengah.\n\n**Jawaban:** Median dari data tersebut adalah 8 (Opsi D)."
        },
        {
          "id": "sma10-b7-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika kuartil pertama $Q_1 = 15$ dan kuartil ketiga $Q_3 = 35$, maka jangkauan interkuartil ($QR$) data tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "10"
            },
            {
              "key": "B",
              "text": "25"
            },
            {
              "key": "C",
              "text": "50"
            },
            {
              "key": "D",
              "text": "20"
            }
          ],
          "correctAnswer": "D",
          "hint": "Jangkauan interkuartil dihitung dengan mengurangkan kuartil pertama dari kuartil ketiga (QR = Q3 - Q1).",
          "bestSolution": "**Diketahui:**\n- Kuartil pertama $Q_1 = 15$.\n- Kuartil ketiga $Q_3 = 35$.\n\n**Ditanya:** Jangkauan interkuartil ($QR$) data tersebut.\n\n**Langkah Penyelesaian:**\n1. Jangkauan interkuartil adalah selisih antara kuartil ketiga dan kuartil pertama:\n$$QR = Q_3 - Q_1$$\n2. Substitusikan nilai kuartil yang diketahui:\n$$QR = 35 - 15 = 20$$\n3. Jadi, jangkauan interkuartil data tersebut adalah 20. Nilai 50 adalah jumlah $Q_1 + Q_3$, bukan selisihnya.\n\n**Jawaban:** Jangkauan interkuartil data tersebut adalah 20 (Opsi D)."
        },
        {
          "id": "sma10-b7-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Nilai rata-rata ulangan matematika 29 siswa adalah 75. Jika nilai seorang siswa susulan digabungkan, nilai rata-rata kelas menjadi 75,5. Nilai yang diperoleh siswa susulan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "90"
            },
            {
              "key": "B",
              "text": "85"
            },
            {
              "key": "C",
              "text": "80"
            },
            {
              "key": "D",
              "text": "95"
            }
          ],
          "correctAnswer": "A",
          "hint": "Total nilai baru (30 siswa) dikurangi total nilai lama (29 siswa).",
          "bestSolution": "**Diketahui:**\n- Banyak siswa awal: 29 orang dengan rata-rata nilai 75.\n- Setelah ditambah 1 siswa susulan, banyak siswa menjadi 30 orang dengan rata-rata 75,5.\n\n**Ditanya:** Nilai siswa susulan tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung total nilai 29 siswa awal dengan rumus $\\text{total} = \\text{rata-rata} \\times \\text{banyak siswa}$:\n$$T_{29} = 29 \\times 75 = 2.175$$\n2. Hitung total nilai 30 siswa setelah siswa susulan digabungkan:\n$$T_{30} = 30 \\times 75{,}5 = 2.265$$\n3. Nilai siswa susulan adalah selisih kedua total tersebut:\n$$x = T_{30} - T_{29} = 2.265 - 2.175 = 90$$\n4. Periksa kembali: $\\frac{2.175 + 90}{30} = \\frac{2.265}{30} = 75{,}5$, sesuai dengan rata-rata baru.\n\n**Jawaban:** Nilai siswa susulan tersebut adalah 90 (Opsi A)."
        },
        {
          "id": "sma10-b7-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Simpangan rata-rata dari data: 4, 6, 8, 10, 12 adalah...",
          "options": [
            {
              "key": "A",
              "text": "2,0"
            },
            {
              "key": "B",
              "text": "2,4"
            },
            {
              "key": "C",
              "text": "2,8"
            },
            {
              "key": "D",
              "text": "3,0"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung rata-rata data terlebih dahulu, lalu jumlahkan nilai mutlak selisih setiap data dengan rata-rata dan bagi banyaknya data.",
          "bestSolution": "**Diketahui:**\n- Data: $4, 6, 8, 10, 12$.\n- Banyak data $n = 5$.\n\n**Ditanya:** Simpangan rata-rata (SR) data tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung rata-rata data terlebih dahulu:\n$$\\bar{x} = \\frac{4 + 6 + 8 + 10 + 12}{5} = \\frac{40}{5} = 8$$\n2. Hitung nilai mutlak selisih setiap data terhadap rata-rata:\n- $|4 - 8| = 4$\n- $|6 - 8| = 2$\n- $|8 - 8| = 0$\n- $|10 - 8| = 2$\n- $|12 - 8| = 4$\n3. Jumlahkan seluruh selisih mutlak:\n$$4 + 2 + 0 + 2 + 4 = 12$$\n4. Bagi jumlah tersebut dengan banyak data:\n$$SR = \\frac{\\sum |x_i - \\bar{x}|}{n} = \\frac{12}{5} = 2{,}4$$\nJadi, simpangan rata-rata data tersebut adalah 2,4.\n\n**Jawaban:** Simpangan rata-rata data tersebut adalah 2,4 (Opsi B)."
        },
        {
          "id": "sma10-b7-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Varians (ragam) dari data: 2, 4, 6, 8, 10 adalah...",
          "options": [
            {
              "key": "A",
              "text": "8"
            },
            {
              "key": "B",
              "text": "6"
            },
            {
              "key": "C",
              "text": "10"
            },
            {
              "key": "D",
              "text": "\\sqrt{8}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Hitung rata-rata, lalu jumlahkan kuadrat selisih setiap datum dengan rata-rata dan bagi dengan banyaknya data.",
          "bestSolution": "**Diketahui:**\n- Data: $2, 4, 6, 8, 10$.\n- Banyak data $n = 5$.\n\n**Ditanya:** Varians (ragam) data tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung rata-rata data:\n$$\\bar{x} = \\frac{2 + 4 + 6 + 8 + 10}{5} = \\frac{30}{5} = 6$$\n2. Hitung kuadrat selisih setiap data terhadap rata-rata:\n- $(2 - 6)^2 = (-4)^2 = 16$\n- $(4 - 6)^2 = (-2)^2 = 4$\n- $(6 - 6)^2 = 0^2 = 0$\n- $(8 - 6)^2 = 2^2 = 4$\n- $(10 - 6)^2 = 4^2 = 16$\n3. Jumlahkan kuadrat selisih tersebut:\n$$16 + 4 + 0 + 4 + 16 = 40$$\n4. Bagi dengan banyak data untuk memperoleh varians:\n$$s^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n} = \\frac{40}{5} = 8$$\nJadi, varians data tersebut adalah 8.\n\n**Jawaban:** Varians data tersebut adalah 8 (Opsi A)."
        },
        {
          "id": "sma10-b7-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Simpangan baku dari data: 3, 5, 7, 9, 11 adalah...",
          "options": [
            {
              "key": "A",
              "text": "8"
            },
            {
              "key": "B",
              "text": "\\sqrt{6}"
            },
            {
              "key": "C",
              "text": "2\\sqrt{2}"
            },
            {
              "key": "D",
              "text": "2\\sqrt{3}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Simpangan baku adalah akar kuadrat dari varians (ragam) data.",
          "bestSolution": "**Diketahui:**\n- Data: $3, 5, 7, 9, 11$.\n- Banyak data $n = 5$.\n\n**Ditanya:** Simpangan baku data tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung rata-rata data:\n$$\\bar{x} = \\frac{3 + 5 + 7 + 9 + 11}{5} = \\frac{35}{5} = 7$$\n2. Hitung jumlah kuadrat selisih data terhadap rata-rata:\n$$(3-7)^2 + (5-7)^2 + (7-7)^2 + (9-7)^2 + (11-7)^2$$\n$$= 16 + 4 + 0 + 4 + 16 = 40$$\n3. Hitung varians dengan membagi jumlah tersebut dengan banyak data:\n$$s^2 = \\frac{40}{5} = 8$$\n4. Simpangan baku adalah akar kuadrat dari varians:\n$$s = \\sqrt{8} = \\sqrt{4 \\cdot 2} = 2\\sqrt{2}$$\nJadi, simpangan baku data tersebut adalah $2\\sqrt{2}$.\n\n**Jawaban:** Simpangan baku data tersebut adalah $2\\sqrt{2}$ (Opsi C)."
        },
        {
          "id": "sma10-b7-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Tepi bawah ($L$) dan panjang kelas ($c$) dari interval $41 - 50$ berturut-turut adalah...",
          "options": [
            {
              "key": "A",
              "text": "41 dan 9"
            },
            {
              "key": "B",
              "text": "40,5 dan 10"
            },
            {
              "key": "C",
              "text": "40,5 dan 9"
            },
            {
              "key": "D",
              "text": "41,5 dan 10"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tepi bawah diperoleh dari batas bawah dikurangi 0,5, dan panjang kelas adalah selisih batas atas dan batas bawah ditambah satu.",
          "bestSolution": "**Diketahui:**\n- Kelas interval: $41 - 50$.\n- Batas bawah kelas = 41 dan batas atas kelas = 50.\n\n**Ditanya:** Tepi bawah ($L$) dan panjang kelas ($c$) dari interval tersebut.\n\n**Langkah Penyelesaian:**\n1. Tepi bawah diperoleh dari batas bawah dikurangi 0,5 (karena data dicatat dalam satuan bilangan bulat):\n$$L = 41 - 0{,}5 = 40{,}5$$\n2. Panjang kelas dihitung dengan rumus $c = \\text{batas atas} - \\text{batas bawah} + 1$:\n$$c = 50 - 41 + 1 = 10$$\n3. Jadi, tepi bawah kelas adalah 40,5 dan panjang kelasnya adalah 10. Nilai 9 keliru karena lupa menambahkan 1, sedangkan 41,5 adalah tepi atas, bukan tepi bawah.\n\n**Jawaban:** Tepi bawah dan panjang kelas berturut-turut adalah 40,5 dan 10 (Opsi B)."
        },
        {
          "id": "sma10-b7-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Titik tengah ($x_i$) dari kelas interval $60 - 64$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "61,5"
            },
            {
              "key": "B",
              "text": "62,5"
            },
            {
              "key": "C",
              "text": "63"
            },
            {
              "key": "D",
              "text": "62"
            }
          ],
          "correctAnswer": "D",
          "hint": "Titik tengah kelas interval adalah setengah dari jumlah batas bawah dan batas atas kelas tersebut.",
          "bestSolution": "**Diketahui:**\n- Kelas interval: $60 - 64$.\n- Batas bawah = 60 dan batas atas = 64.\n\n**Ditanya:** Titik tengah ($x_i$) kelas interval tersebut.\n\n**Langkah Penyelesaian:**\n1. Titik tengah kelas interval adalah rata-rata dari batas bawah dan batas atas:\n$$x_i = \\frac{\\text{batas bawah} + \\text{batas atas}}{2}$$\n2. Substitusikan batas bawah dan batas atas kelas:\n$$x_i = \\frac{60 + 64}{2} = \\frac{124}{2} = 62$$\n3. Jadi, titik tengah kelas interval $60 - 64$ adalah 62. Nilai 61,5 dan 62,5 merupakan tepi bawah dan tepi atas kelas, bukan titik tengahnya.\n\n**Jawaban:** Titik tengah kelas interval tersebut adalah 62 (Opsi D)."
        },
        {
          "id": "sma10-b7-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Desil ke-3 ($D_3$) dari 20 data terurut berada pada data ke...",
          "options": [
            {
              "key": "A",
              "text": "6"
            },
            {
              "key": "B",
              "text": "7"
            },
            {
              "key": "C",
              "text": "6,3"
            },
            {
              "key": "D",
              "text": "5,5"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus letak desil ke-$i$ pada data tunggal: $D_i = \\text{data ke-}\\frac{i(n+1)}{10}$.",
          "bestSolution": "**Diketahui:**\n- Banyak data $n = 20$.\n- Akan dicari letak desil ke-3 ($D_3$).\n\n**Ditanya:** Posisi/letak $D_3$ pada data terurut.\n\n**Langkah Penyelesaian:**\n1. Letak desil ke-$i$ pada data tunggal dirumuskan:\n$$\\text{Letak } D_i = \\text{data ke-}\\frac{i(n+1)}{10}$$\n2. Substitusikan $i = 3$ dan $n = 20$:\n$$\\text{Letak } D_3 = \\frac{3(20+1)}{10} = \\frac{3 \\times 21}{10} = \\frac{63}{10} = 6{,}3$$\n3. Artinya, $D_3$ berada pada data ke-6,3, yaitu di antara data ke-6 dan data ke-7 (ditentukan dengan interpolasi). Jadi, letaknya bukan tepat di data ke-6 atau ke-7.\n\n**Jawaban:** Desil ke-3 berada pada data ke-6,3 (Opsi C)."
        },
        {
          "id": "sma10-b7-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Kelas modus $51 - 60$, frekuensi 14, frekuensi sebelum 10, sesudah 8, panjang 10. Nilai modusnya adalah...",
          "options": [
            {
              "key": "A",
              "text": "55,0"
            },
            {
              "key": "B",
              "text": "53,5"
            },
            {
              "key": "C",
              "text": "56,0"
            },
            {
              "key": "D",
              "text": "54,5"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus modus data berkelompok: $Mo = L + \\left(\\frac{d_1}{d_1 + d_2}\\right)c$.",
          "bestSolution": "**Diketahui:**\n- Kelas modus: $51 - 60$, sehingga tepi bawah $L = 51 - 0{,}5 = 50{,}5$.\n- Frekuensi kelas modus $f_m = 14$.\n- Frekuensi kelas sebelum modus $f_s = 10$.\n- Frekuensi kelas sesudah modus $f_{ses} = 8$.\n- Panjang kelas $c = 10$.\n\n**Ditanya:** Nilai modus data berkelompok tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih frekuensi kelas modus dengan kelas sebelumnya dan sesudahnya:\n$$d_1 = f_m - f_s = 14 - 10 = 4$$\n$$d_2 = f_m - f_{ses} = 14 - 8 = 6$$\n2. Gunakan rumus modus data berkelompok:\n$$Mo = L + \\left(\\frac{d_1}{d_1 + d_2}\\right)c$$\n3. Substitusikan nilai yang diketahui:\n$$Mo = 50{,}5 + \\left(\\frac{4}{4 + 6}\\right) \\times 10 = 50{,}5 + \\frac{4}{10} \\times 10$$\n$$Mo = 50{,}5 + 4 = 54{,}5$$\nJadi, modus data tersebut adalah 54,5.\n\n**Jawaban:** Nilai modus data tersebut adalah 54,5 (Opsi D)."
        },
        {
          "id": "sma10-b7-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Median data kelompok ($N = 40$) di kelas $61 - 70$ (frekuensi 10, $f_k$ sebelum 15). Nilai mediannya adalah...",
          "options": [
            {
              "key": "A",
              "text": "65,5"
            },
            {
              "key": "B",
              "text": "66,0"
            },
            {
              "key": "C",
              "text": "64,5"
            },
            {
              "key": "D",
              "text": "65,0"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus median data berkelompok: $Me = L + \\left(\\frac{\\frac{1}{2}N - f_k}{f}\\right)c$.",
          "bestSolution": "**Diketahui:**\n- Banyak data $N = 40$.\n- Kelas median: $61 - 70$, sehingga tepi bawah $L = 61 - 0{,}5 = 60{,}5$ dan panjang kelas $c = 10$.\n- Frekuensi kelas median $f = 10$.\n- Frekuensi kumulatif sebelum kelas median $f_k = 15$.\n\n**Ditanya:** Nilai median data berkelompok tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan posisi median, yaitu data ke-$\\frac{N}{2}$:\n$$\\frac{N}{2} = \\frac{40}{2} = 20$$\n2. Gunakan rumus median data berkelompok:\n$$Me = L + \\left(\\frac{\\frac{N}{2} - f_k}{f}\\right)c$$\n3. Substitusikan nilai yang diketahui:\n$$Me = 60{,}5 + \\left(\\frac{20 - 15}{10}\\right) \\times 10 = 60{,}5 + \\frac{5}{10} \\times 10$$\n$$Me = 60{,}5 + 5 = 65{,}5$$\nJadi, median data tersebut adalah 65,5.\n\n**Jawaban:** Nilai median data tersebut adalah 65,5 (Opsi A)."
        },
        {
          "id": "sma10-b7-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Rata-rata sementara $\\bar{x}_s = 65$, $\\sum f_i d_i = 120$, $\\sum f_i = 40$. Rata-rata sebenarnya adalah...",
          "options": [
            {
              "key": "A",
              "text": "67"
            },
            {
              "key": "B",
              "text": "66"
            },
            {
              "key": "C",
              "text": "69"
            },
            {
              "key": "D",
              "text": "68"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus rata-rata dengan rata-rata sementara: $\\bar{x} = \\bar{x}_s + \\frac{\\sum f_i d_i}{\\sum f_i}$.",
          "bestSolution": "**Diketahui:**\n- Rata-rata sementara $\\bar{x}_s = 65$.\n- Jumlah hasil kali frekuensi dengan simpangan $\\sum f_i d_i = 120$.\n- Jumlah frekuensi $\\sum f_i = 40$.\n\n**Ditanya:** Rata-rata sebenarnya data tersebut.\n\n**Langkah Penyelesaian:**\n1. Rata-rata dengan metode rata-rata sementara dirumuskan:\n$$\\bar{x} = \\bar{x}_s + \\frac{\\sum f_i d_i}{\\sum f_i}$$\n2. Hitung bagian koreksi rata-rata terlebih dahulu:\n$$\\frac{\\sum f_i d_i}{\\sum f_i} = \\frac{120}{40} = 3$$\n3. Tambahkan koreksi tersebut ke rata-rata sementara:\n$$\\bar{x} = 65 + 3 = 68$$\nJadi, rata-rata sebenarnya data tersebut adalah 68.\n\n**Jawaban:** Rata-rata sebenarnya data tersebut adalah 68 (Opsi D)."
        },
        {
          "id": "sma10-b7-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika data memiliki simpangan baku 4 dan setiap data dikalikan 3 lalu ditambah 5, simpangan baku yang baru adalah...",
          "options": [
            {
              "key": "A",
              "text": "17"
            },
            {
              "key": "B",
              "text": "12"
            },
            {
              "key": "C",
              "text": "9"
            },
            {
              "key": "D",
              "text": "7"
            }
          ],
          "correctAnswer": "B",
          "hint": "Simpangan baku hanya terpengaruh oleh perkalian (dikalikan nilai mutlak pengali), sedangkan penambahan bilangan tidak mengubah simpangan baku.",
          "bestSolution": "**Diketahui:**\n- Simpangan baku data awal $s = 4$.\n- Setiap data dikalikan 3, lalu ditambah 5.\n\n**Ditanya:** Simpangan baku data yang baru.\n\n**Langkah Penyelesaian:**\n1. Misalkan data baru $y_i = 3x_i + 5$. Penambahan konstanta terhadap semua data tidak mengubah penyebaran data, sehingga simpangan bakunya tetap.\n2. Perkalian setiap data dengan konstanta $k$ mengubah simpangan baku menjadi $|k|$ kali simpangan baku semula:\n$$s_{\\text{baru}} = |3| \\times s = 3 \\times 4 = 12$$\n3. Jadi, simpangan baku yang baru adalah 12. Nilai 17 keliru karena ikut menambahkan 5 pada simpangan baku, padahal penambahan tidak memengaruhi simpangan baku.\n\n**Jawaban:** Simpangan baku yang baru adalah 12 (Opsi B)."
        },
        {
          "id": "sma10-b7-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Grafik frekuensi kumulatif 'kurang dari' dinamakan...",
          "options": [
            {
              "key": "A",
              "text": "Ogive positif"
            },
            {
              "key": "B",
              "text": "Ogive negatif"
            },
            {
              "key": "C",
              "text": "Poligon frekuensi"
            },
            {
              "key": "D",
              "text": "Histogram"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kurva frekuensi kumulatif kurang dari selalu meningkat.",
          "bestSolution": "**Konsep:** Ogive adalah grafik frekuensi kumulatif. Ogive positif (ogive naik) dibuat dari frekuensi kumulatif \"kurang dari\", sedangkan ogive negatif (ogive turun) dibuat dari frekuensi kumulatif \"lebih dari\". Histogram adalah diagram batang data berkelompok, dan poligon frekuensi adalah garis yang menghubungkan titik tengah tiap kelas.\n\n**Analisis:** Frekuensi kumulatif \"kurang dari\" menunjukkan banyak data yang nilainya kurang dari tepi atas kelas tertentu. Semakin besar batas kelasnya, semakin banyak data yang tercakup, sehingga grafiknya selalu meningkat dari kiri bawah ke kanan atas. Grafik frekuensi kumulatif \"kurang dari\" yang meningkat inilah yang disebut ogive positif. Sebaliknya, frekuensi kumulatif \"lebih dari\" menurun sehingga disebut ogive negatif.\n\n**Jawaban:** Grafik frekuensi kumulatif \"kurang dari\" dinamakan ogive positif (Opsi A)."
        },
        {
          "id": "sma10-b7-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sepuluh data terurut memiliki jangkauan 8. Jika data terbesar 15, maka data terkecil adalah...",
          "options": [
            {
              "key": "A",
              "text": "6"
            },
            {
              "key": "B",
              "text": "7"
            },
            {
              "key": "C",
              "text": "8"
            },
            {
              "key": "D",
              "text": "5"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jangkauan adalah selisih antara datum terbesar dan datum terkecil (J = x_{\\max} - x_{\\min}).",
          "bestSolution": "**Diketahui:**\n- Banyak data = 10 (terurut).\n- Jangkauan data $J = 8$.\n- Data terbesar $x_{\\max} = 15$.\n\n**Ditanya:** Data terkecil ($x_{\\min}$).\n\n**Langkah Penyelesaian:**\n1. Jangkauan adalah selisih antara data terbesar dan data terkecil:\n$$J = x_{\\max} - x_{\\min}$$\n2. Substitusikan nilai yang diketahui:\n$$8 = 15 - x_{\\min}$$\n3. Selesaikan persamaan untuk mencari $x_{\\min}$:\n$$x_{\\min} = 15 - 8 = 7$$\n4. Periksa kembali: $15 - 7 = 8$, sesuai dengan jangkauan yang diberikan.\n\n**Jawaban:** Data terkecil data tersebut adalah 7 (Opsi B)."
        },
        {
          "id": "sma10-b7-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Kuartil atas ($Q_3$) data kelompok ($N = 80$) di kelas $71 - 80$ ($L = 70{,}5, f = 20, f_k = 50, c = 10$) bernilai...",
          "options": [
            {
              "key": "A",
              "text": "74,5"
            },
            {
              "key": "B",
              "text": "76,0"
            },
            {
              "key": "C",
              "text": "75,5"
            },
            {
              "key": "D",
              "text": "75,0"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus kuartil ke-$i$ data berkelompok: $Q_i = L + \\left(\\frac{\\frac{i}{4}N - f_k}{f}\\right)c$.",
          "bestSolution": "**Diketahui:**\n- Banyak data $N = 80$.\n- Kelas kuartil atas: $71 - 80$, dengan $L = 70{,}5$, $f = 20$, $f_k = 50$, dan $c = 10$.\n\n**Ditanya:** Nilai kuartil atas ($Q_3$) data berkelompok tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan letak kuartil atas, yaitu data ke-$\\frac{3N}{4}$:\n$$\\frac{3N}{4} = \\frac{3 \\times 80}{4} = 60$$\n2. Gunakan rumus kuartil data berkelompok:\n$$Q_3 = L + \\left(\\frac{\\frac{3N}{4} - f_k}{f}\\right)c$$\n3. Substitusikan nilai yang diketahui:\n$$Q_3 = 70{,}5 + \\left(\\frac{60 - 50}{20}\\right) \\times 10 = 70{,}5 + \\frac{10}{20} \\times 10$$\n$$Q_3 = 70{,}5 + 5 = 75{,}5$$\nJadi, kuartil atas data tersebut adalah 75,5.\n\n**Jawaban:** Nilai kuartil atas data tersebut adalah 75,5 (Opsi C)."
        },
        {
          "id": "sma10-b7-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Rata-rata ujian 70 dengan simpangan baku 8. Jika siswa mendapat nilai 86, skor baku ($z$-score) siswa tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "2,0"
            },
            {
              "key": "B",
              "text": "1,5"
            },
            {
              "key": "C",
              "text": "2,5"
            },
            {
              "key": "D",
              "text": "1,75"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus skor baku: $z = \\frac{x - \\bar{x}}{s}$.",
          "bestSolution": "**Diketahui:**\n- Rata-rata nilai ujian $\\bar{x} = 70$.\n- Simpangan baku $s = 8$.\n- Nilai siswa $x = 86$.\n\n**Ditanya:** Skor baku ($z$-score) siswa tersebut.\n\n**Langkah Penyelesaian:**\n1. Skor baku menunjukkan berapa simpangan baku suatu nilai berada di atas atau di bawah rata-rata, dengan rumus:\n$$z = \\frac{x - \\bar{x}}{s}$$\n2. Hitung selisih nilai siswa terhadap rata-rata:\n$$x - \\bar{x} = 86 - 70 = 16$$\n3. Bagi selisih tersebut dengan simpangan baku:\n$$z = \\frac{16}{8} = 2{,}0$$\n4. Jadi, nilai 86 berada 2 simpangan baku di atas rata-rata.\n\n**Jawaban:** Skor baku siswa tersebut adalah 2,0 (Opsi A)."
        },
        {
          "id": "sma10-b7-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Nilai koefisien variasi $KV = 5\\%$ dan simpangan baku $3{,}5$. Rata-rata kelas tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "75"
            },
            {
              "key": "B",
              "text": "65"
            },
            {
              "key": "C",
              "text": "70"
            },
            {
              "key": "D",
              "text": "80"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus koefisien variasi: $KV = \\frac{s}{\\bar{x}} \\times 100\\%$.",
          "bestSolution": "**Diketahui:**\n- Koefisien variasi $KV = 5\\%$.\n- Simpangan baku $s = 3{,}5$.\n- Rata-rata kelas dilambangkan $\\bar{x}$.\n\n**Ditanya:** Nilai rata-rata kelas tersebut.\n\n**Langkah Penyelesaian:**\n1. Koefisien variasi dirumuskan sebagai perbandingan simpangan baku terhadap rata-rata, dinyatakan dalam persen:\n$$KV = \\frac{s}{\\bar{x}} \\times 100\\%$$\n2. Substitusikan nilai yang diketahui:\n$$5\\% = \\frac{3{,}5}{\\bar{x}} \\times 100\\%$$\n3. Ubah $5\\%$ menjadi $0{,}05$, lalu selesaikan persamaan untuk $\\bar{x}$:\n$$0{,}05 = \\frac{3{,}5}{\\bar{x}} \\Rightarrow \\bar{x} = \\frac{3{,}5}{0{,}05} = 70$$\n4. Periksa kembali: $\\frac{3{,}5}{70} \\times 100\\% = 0{,}05 \\times 100\\% = 5\\%$, sesuai dengan yang diketahui.\n\n**Jawaban:** Rata-rata kelas tersebut adalah 70 (Opsi C)."
        },
        {
          "id": "sma10-b7-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Lima bilangan bulat positif terurut memiliki modus tunggal 4, median 6, rata-rata 7. Nilai maksimum datum terbesar adalah...",
          "options": [
            {
              "key": "A",
              "text": "15"
            },
            {
              "key": "B",
              "text": "13"
            },
            {
              "key": "C",
              "text": "14"
            },
            {
              "key": "D",
              "text": "16"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan informasi rata-rata, median, dan modus tunggal untuk membentuk persamaan bilangan terurut.",
          "bestSolution": "**Diketahui:**\n- Lima bilangan bulat positif terurut: $a \\le b \\le c \\le d \\le e$.\n- Modus tunggal 4, median 6, dan rata-rata 7.\n\n**Ditanya:** Nilai maksimum yang mungkin untuk datum terbesar $e$.\n\n**Langkah Penyelesaian:**\n1. Median data adalah datum ke-3, sehingga $c = 6$. Jumlah kelima data dari rata-rata 7 adalah:\n$$a + b + c + d + e = 5 \\times 7 = 35$$\n2. Karena data terurut dan $c = 6$, nilai 4 hanya dapat menempati posisi $a$ dan $b$. Agar 4 menjadi modus tunggal, 4 harus muncul sedikitnya dua kali, sehingga $a = b = 4$ (tidak mungkin tiga kali karena $c = 6$).\n3. Substitusikan $a = b = 4$ dan $c = 6$:\n$$4 + 4 + 6 + d + e = 35 \\Rightarrow d + e = 21$$\n4. Agar $e$ maksimum, $d$ harus sekecil mungkin. Karena $d \\ge 6$, perhatikan bahwa $d = 6$ membuat nilai 6 muncul dua kali (di $c$ dan $d$) sehingga modusnya tidak tunggal. Demikian pula $d = e$ membuat nilai tersebut muncul dua kali. Jadi, nilai terkecil yang mungkin untuk $d$ adalah 7.\n5. Dengan $d = 7$, diperoleh:\n$$e = 21 - 7 = 14$$\n6. Periksa data $4, 4, 6, 7, 14$: rata-rata $= \\frac{35}{5} = 7$, median $= 6$, dan modus tunggal $= 4$. Syarat terpenuhi.\n\n**Jawaban:** Nilai maksimum datum terbesar adalah 14 (Opsi C)."
        }
      ]
    },
    {
      "id": "sma10-bab8-peluang",
      "title": "Bab 8: Peluang",
      "track": "wajib",
      "summary": {
        "overview": "Dalam keseharian, kita sering menjumpai situasi yang penuh ketidakpastian. Prakiraan cuaca menyatakan 'peluang hujan lebat sore ini sebesar 70%', seorang dokter menyampaikan 'tingkat keberhasilan operasi mencapai 95%', atau seorang pedagang memperkirakan persentase barang yang laku terjual. Untuk menganalisis dan mengukur besaran derajat kemungkinan terjadinya suatu peristiwa acak, ilmu matematika menyediakan Teori Peluang (Probability).\n\nPeluang klasik bertolak dari percobaan acak yang menghasilkan ruang sampel seragam, seperti pelemparan koin logam, dadu bermata enam, atau pengundian kartu. Di tingkat menengah atas, siswa tidak hanya menghitung peluang tunggal, melainkan mulai mempelajari peluang kejadian majemuk: kapan dua kejadian saling lepas (tidak dapat terjadi bersama-sama) dan kapan dua kejadian saling bebas (terjadinya kejadian pertama tidak memengaruhi kemungkinan kejadian kedua).\n\nBab ini menuntun siswa merumuskan ruang sampel dan titik sampel, menghitung peluang teoritik dan frekuensi harapan dari suatu percobaan yang berulang, memahami hukum komplemen suatu peristiwa, serta membedakan secara logis antara aturan penjumlahan kejadian saling lepas dan aturan perkalian kejadian saling bebas.",
        "coreConcepts": [
          "Ruang Sampel ($S$) & Titik Sampel: Ruang sampel adalah himpunan semua hasil yang mungkin terjadi dari suatu percobaan acak. Titik sampel adalah setiap anggota individu dalam ruang sampel. Peluang peristiwa $A$: $P(A) = \\frac{n(A)}{n(S)}$, dengan rentang nilai pasti $0 \\le P(A) \\le 1$.",
          "Komplemen Suatu Peristiwa ($A'$): Peluang peristiwa $A$ TIDAK terjadi: $P(A') = 1 - P(A)$.",
          "Frekuensi Harapan: Banyaknya kejadian $A$ yang diharapkan terjadi dalam $N$ kali percobaan berulang: $F_h(A) = N \\times P(A)$.",
          "Peluang Kejadian Saling Lepas: Dua peristiwa $A$ dan $B$ tidak memiliki irisan sama sekali ($A \\cap B = \\emptyset$): $P(A \\cup B) = P(A) + P(B)$.",
          "Peluang Kejadian Saling Bebas: Dua peristiwa $A$ dan $B$ independen satu sama lain: $P(A \\cap B) = P(A) \\times P(B)$."
        ],
        "workedExamples": [
          {
            "title": "Frekuensi Harapan Pelemparan Dadu",
            "problem": "Sebuah dadu bersisi enam dilempar sebanyak 120 kali. Berapakah frekuensi harapan munculnya mata dadu bilangan prima?",
            "solution": "Langkah 1: Tentukan ruang sampel dan titik sampel bilangan prima:\n- Ruang sampel dadu: $S = \\{1, 2, 3, 4, 5, 6\\} \\implies n(S) = 6$\n- Bilangan prima: $A = \\{2, 3, 5\\} \\implies n(A) = 3$\n\nLangkah 2: Hitung peluang teoritis kejadian $A$:\n$$P(A) = \\frac{n(A)}{n(S)} = \\frac{3}{6} = \\frac{1}{2}$$\n\nLangkah 3: Hitung frekuensi harapan untuk $N = 120$ kali pelemparan:\n$$F_h(A) = N \\times P(A) = 120 \\times \\frac{1}{2} = 60\\text{ kali}$$\nFrekuensi harapan muncul mata dadu prima adalah **60 kali**."
          },
          {
            "title": "Peluang Kejadian Saling Bebas Koin dan Dadu",
            "problem": "Sebuah koin logam dan sebuah dadu bersisi enam dilempar secara bersamaan. Berapakah peluang munculnya sisi Angka pada koin dan mata dadu lebih dari 4?",
            "solution": "Langkah 1: Menghitung peluang pada masing-masing objek:\n- Peluang koin sisi Angka: $P(A) = \\frac{1}{2}$\n- Mata dadu lebih dari 4: $\\{5, 6\\}$ (ada 2 dari 6 mata dadu) $\\implies P(B) = \\frac{2}{6} = \\frac{1}{3}$\n\nLangkah 2: Karena kejadian pada koin dan dadu saling bebas, kalikan kedua peluang:\n$$P(A \\cap B) = P(A) \\times P(B) = \\frac{1}{2} \\times \\frac{1}{3} = \\frac{1}{6}$$\nPeluang gabungannya adalah **$\\frac{1}{6}$**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Peluang Teoritik Dasar",
            "formula": "P(A) = \\frac{n(A)}{n(S)}"
          },
          {
            "label": "Frekuensi Harapan",
            "formula": "F_h(A) = N \\times P(A)"
          },
          {
            "label": "Kejadian Saling Bebas",
            "formula": "P(A \\cap B) = P(A) \\times P(B)"
          }
        ],
        "misconceptions": [
          "Menyatakan nilai peluang lebih dari 1 atau negatif. Peluang selalu berada dalam interval tertutup $[0, 1]$.",
          "Menjumlahkan peluang pada kejadian saling bebas. Kata 'DAN' mengindikasikan operasi perkalian peluang."
        ],
        "tutorTip": "Ingat: jika kejadian ditandai kata 'ATAU' maka peluang DIJUMLAHKAN (saling lepas). Jika ditandai kata 'DAN' maka peluang DIKALIKAN (saling bebas)!"
      },
      "questions": [
        {
          "id": "sma10-b8-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Sebuah dadu bermata enam dilempar satu kali. Peluang munculnya mata dadu bilangan ganjil adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{1}{2}$"
            },
            {
              "key": "B",
              "text": "$\\frac{1}{3}$"
            },
            {
              "key": "C",
              "text": "$\\frac{1}{6}$"
            },
            {
              "key": "D",
              "text": "$\\frac{2}{3}$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Mata dadu ganjil adalah $\\{1, 3, 5\\}$ (ada 3 dari 6).",
          "bestSolution": "**Diketahui:**\n- Sebuah dadu bermata enam dilempar satu kali.\n- Ruang sampel $S = \\{1, 2, 3, 4, 5, 6\\}$, sehingga $n(S) = 6$.\n- Kejadian $A$ = muncul mata dadu bilangan ganjil.\n\n**Ditanya:** Peluang munculnya mata dadu bilangan ganjil.\n\n**Langkah Penyelesaian:**\n1. Daftar mata dadu ganjil: $A = \\{1, 3, 5\\}$, sehingga banyak kejadian $n(A) = 3$.\n2. Gunakan rumus peluang klasik:\n$$P(A) = \\frac{n(A)}{n(S)}$$\n3. Substitusikan banyak kejadian dan banyak ruang sampel:\n$$P(A) = \\frac{3}{6} = \\frac{1}{2}$$\n4. Jadi, peluang munculnya mata dadu bilangan ganjil adalah $\\frac{1}{2}$.\n\n**Jawaban:** Peluang munculnya mata dadu bilangan ganjil adalah $\\frac{1}{2}$ (Opsi A)."
        },
        {
          "id": "sma10-b8-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Sebuah kantong berisi 4 kelereng merah dan 6 kelereng biru. Jika diambil satu kelereng secara acak, peluang terambil kelereng merah adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{3}{5}$"
            },
            {
              "key": "B",
              "text": "$\\frac{1}{4}$"
            },
            {
              "key": "C",
              "text": "$\\frac{2}{5}$"
            },
            {
              "key": "D",
              "text": "$\\frac{1}{2}$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Bagi jumlah kelereng merah (4) dengan total seluruh kelereng (10).",
          "bestSolution": "**Diketahui:**\n- Kelereng merah = 4 butir.\n- Kelereng biru = 6 butir.\n- Total kelereng = $4 + 6 = 10$ butir.\n- Diambil satu kelereng secara acak.\n\n**Ditanya:** Peluang terambil kelereng merah.\n\n**Langkah Penyelesaian:**\n1. Banyak kejadian yang diharapkan (kelereng merah) adalah $n(A) = 4$.\n2. Banyak seluruh kemungkinan yang dapat terambil adalah $n(S) = 4 + 6 = 10$.\n3. Gunakan rumus peluang:\n$$P(A) = \\frac{n(A)}{n(S)} = \\frac{4}{10}$$\n4. Sederhanakan pecahan tersebut dengan membagi pembilang dan penyebut dengan 2:\n$$P(A) = \\frac{4 : 2}{10 : 2} = \\frac{2}{5}$$\nJadi, peluang terambil kelereng merah adalah $\\frac{2}{5}$.\n\n**Jawaban:** Peluang terambil kelereng merah adalah $\\frac{2}{5}$ (Opsi C)."
        },
        {
          "id": "sma10-b8-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dua keping koin logam dilempar bersamaan sebanyak 60 kali. Frekuensi harapan munculnya pasangan sisi Gambar dan Gambar (keduanya gambar) adalah...",
          "options": [
            {
              "key": "A",
              "text": "30 kali"
            },
            {
              "key": "B",
              "text": "15 kali"
            },
            {
              "key": "C",
              "text": "20 kali"
            },
            {
              "key": "D",
              "text": "45 kali"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan peluang muncul dua gambar pada sekali pelemparan dua koin, lalu kalikan dengan banyak percobaan (frekuensi harapan).",
          "bestSolution": "**Diketahui:**\n- Dua keping koin dilempar bersamaan.\n- Percobaan dilakukan sebanyak $n = 60$ kali.\n- Kejadian yang diamati: muncul sisi Gambar dan Gambar (GG).\n\n**Ditanya:** Frekuensi harapan munculnya dua gambar.\n\n**Langkah Penyelesaian:**\n1. Tuliskan ruang sampel pelemparan dua koin: $S = \\{\\text{AA}, \\text{AG}, \\text{GA}, \\text{GG}\\}$, sehingga $n(S) = 4$.\n2. Kejadian dua gambar hanya ada satu, yaitu GG, sehingga $n(A) = 1$ dan peluangnya:\n$$P(GG) = \\frac{1}{4}$$\n3. Frekuensi harapan dihitung dengan mengalikan peluang kejadian dengan banyak percobaan:\n$$F_h = P(GG) \\times n = \\frac{1}{4} \\times 60 = 15 \\text{ kali}$$\n4. Jadi, dalam 60 pelemparan diharapkan muncul dua gambar sebanyak 15 kali.\n\n**Jawaban:** Frekuensi harapan munculnya dua gambar adalah 15 kali (Opsi B)."
        },
        {
          "id": "sma10-b8-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua buah dadu bermata enam dilempar bersamaan satu kali. Peluang munculnya jumlah kedua mata dadu sama dengan 8 adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{5}{36}$"
            },
            {
              "key": "B",
              "text": "$\\frac{1}{6}$"
            },
            {
              "key": "C",
              "text": "$\\frac{1}{9}$"
            },
            {
              "key": "D",
              "text": "$\\frac{7}{36}$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Cari pasangan yang berjumlah 8: $(2,6), (3,5), (4,4), (5,3), (6,2)$. Total ada 5 pasangan dari 36 ruang sampel.",
          "bestSolution": "**Diketahui:**\n- Dua buah dadu bermata enam dilempar bersamaan satu kali.\n- Kejadian $A$: jumlah mata kedua dadu sama dengan 8.\n\n**Ditanya:** Peluang munculnya jumlah kedua mata dadu sama dengan 8.\n\n**Langkah Penyelesaian:**\n1. Banyak seluruh hasil yang mungkin dari dua dadu adalah:\n$$n(S) = 6 \\times 6 = 36$$\n2. Daftar pasangan mata dadu yang jumlahnya 8:\n$$A = \\{(2,6), (3,5), (4,4), (5,3), (6,2)\\}$$\nBanyak pasangan yang memenuhi adalah $n(A) = 5$.\n3. Hitung peluang kejadian:\n$$P(A) = \\frac{n(A)}{n(S)} = \\frac{5}{36}$$\nPecahan $\\frac{5}{36}$ sudah paling sederhana karena 5 dan 36 tidak memiliki faktor persekutuan selain 1.\n\n**Jawaban:** Peluang munculnya jumlah kedua mata dadu sama dengan 8 adalah $\\frac{5}{36}$ (Opsi A)."
        },
        {
          "id": "sma10-b8-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Banyak cara menyusun 3 huruf berbeda dari 7 huruf unik adalah...",
          "options": [
            {
              "key": "A",
              "text": "120"
            },
            {
              "key": "B",
              "text": "35"
            },
            {
              "key": "C",
              "text": "210"
            },
            {
              "key": "D",
              "text": "42"
            }
          ],
          "correctAnswer": "C",
          "hint": "Karena susunan posisi jabatan memperhatikan urutan, gunakan rumus permutasi $P(n, r) = \\frac{n!}{(n - r)!}$.",
          "bestSolution": "**Diketahui:**\n- Tersedia 7 huruf yang berbeda (unik).\n- Akan disusun 3 huruf berbeda.\n- Urutan susunan diperhatikan karena posisi huruf yang berbeda menghasilkan susunan berbeda.\n\n**Ditanya:** Banyak cara menyusun 3 huruf dari 7 huruf tersebut.\n\n**Langkah Penyelesaian:**\n1. Karena urutan diperhatikan, gunakan rumus permutasi:\n$$P(n,r) = \\frac{n!}{(n-r)!}$$\n2. Substitusikan $n = 7$ dan $r = 3$:\n$$P(7,3) = \\frac{7!}{(7-3)!} = \\frac{7!}{4!}$$\n3. Uraikan faktorialnya:\n$$P(7,3) = \\frac{7 \\times 6 \\times 5 \\times 4!}{4!} = 7 \\times 6 \\times 5$$\n4. Hitung hasil kalinya:\n$$7 \\times 6 \\times 5 = 42 \\times 5 = 210$$\nJadi, banyak susunan yang terbentuk adalah 210.\n\n**Jawaban:** Banyak cara menyusun 3 huruf tersebut adalah 210 (Opsi C)."
        },
        {
          "id": "sma10-b8-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai kombinasi $C(8, 3)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "56"
            },
            {
              "key": "B",
              "text": "336"
            },
            {
              "key": "C",
              "text": "28"
            },
            {
              "key": "D",
              "text": "70"
            }
          ],
          "correctAnswer": "A",
          "hint": "Karena pemilihan anggota tim tidak memperhatikan urutan, gunakan rumus kombinasi $C(n, r) = \\frac{n!}{r!(n - r)!}$.",
          "bestSolution": "**Diketahui:**\n- Akan dihitung nilai kombinasi $C(8,3)$.\n- Pemilihan tidak memperhatikan urutan.\n\n**Ditanya:** Nilai dari $C(8,3)$.\n\n**Langkah Penyelesaian:**\n1. Rumus kombinasi $r$ unsur dari $n$ unsur adalah:\n$$C(n,r) = \\frac{n!}{r!(n-r)!}$$\n2. Substitusikan $n = 8$ dan $r = 3$:\n$$C(8,3) = \\frac{8!}{3!(8-3)!} = \\frac{8!}{3! \\cdot 5!}$$\n3. Uraikan dan sederhanakan:\n$$C(8,3) = \\frac{8 \\times 7 \\times 6 \\times 5!}{3 \\times 2 \\times 1 \\times 5!} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1}$$\n4. Hitung operasi hitungnya:\n$$C(8,3) = \\frac{336}{6} = 56$$\nJadi, nilai $C(8,3)$ adalah 56.\n\n**Jawaban:** Nilai $C(8,3)$ adalah 56 (Opsi A)."
        },
        {
          "id": "sma10-b8-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dua dadu dilempar bersamaan. Peluang muncul jumlah mata dadu sama dengan 7 adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{5}{36}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{6}"
            },
            {
              "key": "C",
              "text": "\\frac{7}{36}"
            },
            {
              "key": "D",
              "text": "\\frac{1}{12}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Daftar pasangan mata dadu yang berjumlah 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1).",
          "bestSolution": "**Diketahui:**\n- Dua dadu dilempar bersamaan.\n- Kejadian $A$: jumlah mata dadu sama dengan 7.\n\n**Ditanya:** Peluang munculnya jumlah mata dadu sama dengan 7.\n\n**Langkah Penyelesaian:**\n1. Banyak seluruh hasil yang mungkin adalah:\n$$n(S) = 6 \\times 6 = 36$$\n2. Daftar pasangan mata dadu yang jumlahnya 7:\n$$A = \\{(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)\\}$$\nBanyak pasangan yang memenuhi adalah $n(A) = 6$.\n3. Hitung peluang:\n$$P(A) = \\frac{n(A)}{n(S)} = \\frac{6}{36}$$\n4. Sederhanakan dengan membagi pembilang dan penyebut dengan 6:\n$$P(A) = \\frac{1}{6}$$\nJadi, peluang jumlah kedua mata dadu sama dengan 7 adalah $\\frac{1}{6}$.\n\n**Jawaban:** Peluang munculnya jumlah mata dadu sama dengan 7 adalah $\\frac{1}{6}$ (Opsi B)."
        },
        {
          "id": "sma10-b8-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dari 52 kartu bridge, peluang terambil kartu As atau kartu merah adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{7}{13}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{2}"
            },
            {
              "key": "C",
              "text": "\\frac{15}{26}"
            },
            {
              "key": "D",
              "text": "\\frac{6}{13}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus peluang gabungan dua kejadian: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
          "bestSolution": "**Diketahui:**\n- Satu set kartu bridge berjumlah 52 kartu.\n- Kartu As ada 4 buah (2 merah dan 2 hitam).\n- Kartu merah ada 26 buah.\n- Kartu yang sekaligus As dan merah ada 2 buah.\n\n**Ditanya:** Peluang terambil kartu As atau kartu merah.\n\n**Langkah Penyelesaian:**\n1. Hitung peluang masing-masing kejadian:\n$$P(A) = \\frac{4}{52}, \\quad P(M) = \\frac{26}{52}, \\quad P(A \\cap M) = \\frac{2}{52}$$\n2. Gunakan rumus peluang gabungan dua kejadian:\n$$P(A \\cup M) = P(A) + P(M) - P(A \\cap M)$$\n3. Substitusikan nilai peluangnya:\n$$P(A \\cup M) = \\frac{4}{52} + \\frac{26}{52} - \\frac{2}{52} = \\frac{28}{52}$$\n4. Sederhanakan pecahan dengan membagi pembilang dan penyebut dengan 4:\n$$P(A \\cup M) = \\frac{7}{13}$$\nJadi, peluang terambil kartu As atau kartu merah adalah $\\frac{7}{13}$.\n\n**Jawaban:** Peluang terambil kartu As atau kartu merah adalah $\\frac{7}{13}$ (Opsi A)."
        },
        {
          "id": "sma10-b8-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Kantong berisi 5 bola merah dan 3 bola biru. Diambil 2 bola sekaligus. Peluang keduanya merah adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{5}{14}"
            },
            {
              "key": "B",
              "text": "\\frac{10}{28}"
            },
            {
              "key": "C",
              "text": "\\frac{15}{28}"
            },
            {
              "key": "D",
              "text": "\\frac{3}{14}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan kombinasi untuk menentukan banyak cara pengambilan 2 bola merah dari 5 bola dibagi total cara pengambilan 2 bola dari 8 bola.",
          "bestSolution": "**Diketahui:**\n- Bola merah = 5 buah dan bola biru = 3 buah.\n- Total bola = $5 + 3 = 8$ buah.\n- Diambil 2 bola sekaligus.\n- Kejadian $A$: kedua bola yang terambil berwarna merah.\n\n**Ditanya:** Peluang terambil keduanya bola merah.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak cara mengambil 2 bola dari seluruh 8 bola (urutan tidak diperhatikan):\n$$n(S) = C(8,2) = \\frac{8 \\times 7}{2 \\times 1} = 28$$\n2. Hitung banyak cara mengambil 2 bola merah dari 5 bola merah yang tersedia:\n$$n(A) = C(5,2) = \\frac{5 \\times 4}{2 \\times 1} = 10$$\n3. Hitung peluang kejadian:\n$$P(A) = \\frac{n(A)}{n(S)} = \\frac{10}{28}$$\n4. Sederhanakan dengan membagi pembilang dan penyebut dengan 2:\n$$P(A) = \\frac{5}{14}$$\nJadi, peluang kedua bola yang terambil berwarna merah adalah $\\frac{5}{14}$.\n\n**Jawaban:** Peluang terambil keduanya bola merah adalah $\\frac{5}{14}$ (Opsi A)."
        },
        {
          "id": "sma10-b8-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Koin dilempar undi 120 kali. Frekuensi harapan muncul sisi gambar adalah...",
          "options": [
            {
              "key": "A",
              "text": "40 kali"
            },
            {
              "key": "B",
              "text": "60 kali"
            },
            {
              "key": "C",
              "text": "80 kali"
            },
            {
              "key": "D",
              "text": "50 kali"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan peluang muncul gambar pada satu pelemparan koin, lalu kalikan dengan total banyaknya pelemparan.",
          "bestSolution": "**Diketahui:**\n- Sebuah koin dilempar undi sebanyak $n = 120$ kali.\n- Sisi koin terdiri atas angka dan gambar, sehingga peluang muncul gambar pada satu lemparan adalah $P(G) = \\frac{1}{2}$.\n\n**Ditanya:** Frekuensi harapan munculnya sisi gambar.\n\n**Langkah Penyelesaian:**\n1. Frekuensi harapan adalah hasil kali peluang kejadian dengan banyaknya percobaan:\n$$F_h = P(G) \\times n$$\n2. Substitusikan nilai peluang dan banyak pelemparan:\n$$F_h = \\frac{1}{2} \\times 120 = 60 \\text{ kali}$$\n3. Jadi, dari 120 pelemparan koin, sisi gambar diharapkan muncul sebanyak 60 kali.\n\n**Jawaban:** Frekuensi harapan munculnya sisi gambar adalah 60 kali (Opsi B)."
        },
        {
          "id": "sma10-b8-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dari 10 calon pengurus akan dipilih Ketua, Sekretaris, Bendahara. Banyak susunan yang terbentuk adalah...",
          "options": [
            {
              "key": "A",
              "text": "120"
            },
            {
              "key": "B",
              "text": "360"
            },
            {
              "key": "C",
              "text": "720"
            },
            {
              "key": "D",
              "text": "240"
            }
          ],
          "correctAnswer": "C",
          "hint": "Karena jabatan berbeda (Ketua, Sekretaris, Bendahara), gunakan permutasi 3 dari 10.",
          "bestSolution": "**Diketahui:**\n- Tersedia 10 calon pengurus.\n- Akan dipilih 3 orang untuk jabatan Ketua, Sekretaris, dan Bendahara.\n- Jabatan berbeda sehingga urutan pemilihan diperhatikan.\n\n**Ditanya:** Banyak susunan pengurus yang dapat dibentuk.\n\n**Langkah Penyelesaian:**\n1. Karena jabatan berbeda, gunakan permutasi 3 unsur dari 10 unsur:\n$$P(10,3) = \\frac{10!}{(10-3)!} = \\frac{10!}{7!}$$\n2. Uraikan faktorialnya:\n$$P(10,3) = \\frac{10 \\times 9 \\times 8 \\times 7!}{7!} = 10 \\times 9 \\times 8$$\n3. Hitung hasil kalinya:\n$$10 \\times 9 \\times 8 = 90 \\times 8 = 720$$\nJadi, banyak susunan pengurus yang terbentuk adalah 720.\n\n**Jawaban:** Banyak susunan pengurus yang terbentuk adalah 720 (Opsi C)."
        },
        {
          "id": "sma10-b8-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dalam pertemuan 8 orang, setiap orang saling berjabat tangan satu kali. Total jabat tangan adalah...",
          "options": [
            {
              "key": "A",
              "text": "56"
            },
            {
              "key": "B",
              "text": "24"
            },
            {
              "key": "C",
              "text": "32"
            },
            {
              "key": "D",
              "text": "28"
            }
          ],
          "correctAnswer": "D",
          "hint": "Setiap jabat tangan melibatkan tepat 2 orang tanpa memperhatikan urutan, sehingga dapat dihitung menggunakan kombinasi $C(n, 2)$.",
          "bestSolution": "**Diketahui:**\n- Ada 8 orang dalam pertemuan.\n- Setiap orang berjabat tangan dengan setiap orang lainnya tepat satu kali.\n- Satu jabat tangan melibatkan 2 orang tanpa memperhatikan urutan.\n\n**Ditanya:** Total banyak jabat tangan.\n\n**Langkah Penyelesaian:**\n1. Karena urutan tidak diperhatikan, banyak jabat tangan adalah kombinasi 2 orang dari 8 orang:\n$$C(8,2) = \\frac{8!}{2!(8-2)!} = \\frac{8!}{2! \\cdot 6!}$$\n2. Sederhanakan faktorialnya:\n$$C(8,2) = \\frac{8 \\times 7 \\times 6!}{2 \\times 1 \\times 6!} = \\frac{8 \\times 7}{2}$$\n3. Hitung hasilnya:\n$$C(8,2) = \\frac{56}{2} = 28$$\nJadi, total jabat tangan yang terjadi adalah 28 kali.\n\n**Jawaban:** Total jabat tangan adalah 28 kali (Opsi D)."
        },
        {
          "id": "sma10-b8-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Peluang lulus matematika 0,85 dan fisika 0,70 (saling bebas). Peluang lulus matematika tapi tidak lulus fisika adalah...",
          "options": [
            {
              "key": "A",
              "text": "0,150"
            },
            {
              "key": "B",
              "text": "0,595"
            },
            {
              "key": "C",
              "text": "0,255"
            },
            {
              "key": "D",
              "text": "0,300"
            }
          ],
          "correctAnswer": "C",
          "hint": "Untuk kejadian saling bebas, kalikan peluang lulus Matematika dengan peluang tidak lulus Fisika, yakni $P(M) \\times (1 - P(F))$.",
          "bestSolution": "**Diketahui:**\n- Peluang lulus matematika $P(M) = 0{,}85$.\n- Peluang lulus fisika $P(F) = 0{,}70$.\n- Kejadian lulus matematika dan lulus fisika saling bebas.\n\n**Ditanya:** Peluang lulus matematika tetapi tidak lulus fisika.\n\n**Langkah Penyelesaian:**\n1. Peluang tidak lulus fisika adalah komplemen dari peluang lulus fisika:\n$$P(F') = 1 - P(F) = 1 - 0{,}70 = 0{,}30$$\n2. Karena kedua kejadian saling bebas, peluang lulus matematika dan tidak lulus fisika adalah hasil kali peluangnya:\n$$P(M \\cap F') = P(M) \\times P(F')$$\n3. Substitusikan nilai yang diketahui:\n$$P(M \\cap F') = 0{,}85 \\times 0{,}30 = 0{,}255$$\nJadi, peluang lulus matematika tetapi tidak lulus fisika adalah 0,255.\n\n**Jawaban:** Peluang lulus matematika tetapi tidak lulus fisika adalah 0,255 (Opsi C)."
        },
        {
          "id": "sma10-b8-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Kotak berisi 4 bola merah dan 6 bola putih. Diambil 2 bola berturut-turut tanpa pengembalian. Peluang merah lalu putih adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{6}{25}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{3}"
            },
            {
              "key": "C",
              "text": "\\frac{2}{9}"
            },
            {
              "key": "D",
              "text": "\\frac{4}{15}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung peluang terambil merah pada pengambilan pertama, lalu kalikan dengan peluang terambil putih pada pengambilan kedua (tanpa pengembalian).",
          "bestSolution": "**Diketahui:**\n- Kotak berisi 4 bola merah dan 6 bola putih, total 10 bola.\n- Diambil 2 bola berturut-turut tanpa pengembalian.\n- Kejadian yang diharapkan: bola merah pada pengambilan pertama, lalu bola putih pada pengambilan kedua.\n\n**Ditanya:** Peluang terambil merah lalu putih.\n\n**Langkah Penyelesaian:**\n1. Peluang terambil bola merah pada pengambilan pertama:\n$$P(M_1) = \\frac{4}{10}$$\n2. Setelah satu bola merah diambil, tersisa 9 bola dengan 6 bola putih. Peluang terambil bola putih pada pengambilan kedua:\n$$P(P_2 \\mid M_1) = \\frac{6}{9}$$\n3. Kalikan kedua peluang tersebut karena kedua pengambilan berurutan:\n$$P(M_1 \\cap P_2) = \\frac{4}{10} \\times \\frac{6}{9} = \\frac{24}{90}$$\n4. Sederhanakan pecahan dengan membagi pembilang dan penyebut dengan 6:\n$$P(M_1 \\cap P_2) = \\frac{4}{15}$$\nJadi, peluang terambil bola merah lalu putih adalah $\\frac{4}{15}$.\n\n**Jawaban:** Peluang terambil merah lalu putih adalah $\\frac{4}{15}$ (Opsi D)."
        },
        {
          "id": "sma10-b8-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Banyak bilangan ganjil 3 angka berbeda dari angka 1, 2, 3, 4, 5, 6 adalah...",
          "options": [
            {
              "key": "A",
              "text": "72"
            },
            {
              "key": "B",
              "text": "48"
            },
            {
              "key": "C",
              "text": "60"
            },
            {
              "key": "D",
              "text": "90"
            }
          ],
          "correctAnswer": "C",
          "hint": "Mulai dari pengisian tempat untuk angka satuan (harus ganjil), lalu ratusan, dan puluhan.",
          "bestSolution": "**Diketahui:**\n- Tersedia angka $1, 2, 3, 4, 5, 6$.\n- Akan dibentuk bilangan 3 angka dengan angka-angka berbeda.\n- Bilangan yang diinginkan adalah bilangan ganjil.\n\n**Ditanya:** Banyak bilangan ganjil 3 angka berbeda yang dapat dibentuk.\n\n**Langkah Penyelesaian:**\n1. Isi posisi satuan terlebih dahulu. Bilangan ganjil memiliki satuan ganjil, yaitu dari angka $\\{1, 3, 5\\}$, sehingga ada 3 pilihan.\n2. Isi posisi ratusan dari angka yang tersisa. Tersisa 5 angka dan semuanya bukan nol, sehingga ada 5 pilihan.\n3. Isi posisi puluhan dari angka yang masih tersisa, yaitu 4 pilihan.\n4. Gunakan aturan perkalian:\n$$\\text{Banyak bilangan} = 3 \\times 5 \\times 4 = 60$$\nJadi, terdapat 60 bilangan ganjil 3 angka berbeda yang dapat dibentuk.\n\n**Jawaban:** Banyak bilangan ganjil 3 angka berbeda adalah 60 (Opsi C)."
        },
        {
          "id": "sma10-b8-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Tujuh orang duduk melingkar di mana 2 orang tertentu harus selalu berdampingan. Banyak susunan posisi duduk adalah...",
          "options": [
            {
              "key": "A",
              "text": "120"
            },
            {
              "key": "B",
              "text": "720"
            },
            {
              "key": "C",
              "text": "144"
            },
            {
              "key": "D",
              "text": "240"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan permutasi siklis dengan menganggap 2 orang yang berdampingan sebagai satu kesatuan, lalu kalikan dengan permutasi internal mereka (2!).",
          "bestSolution": "**Diketahui:**\n- Tujuh orang duduk melingkar.\n- Dua orang tertentu harus selalu berdampingan.\n\n**Ditanya:** Banyak susunan posisi duduk yang mungkin.\n\n**Langkah Penyelesaian:**\n1. Anggap 2 orang yang harus berdampingan sebagai satu kesatuan, sehingga banyak objek yang disusun melingkar menjadi 6 objek.\n2. Banyak cara menyusun 6 objek secara melingkar adalah permutasi siklis:\n$$(6-1)! = 5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$$\n3. Kedua orang di dalam kesatuan tersebut dapat bertukar posisi sebanyak:\n$$2! = 2$$\n4. Kalikan kedua hasil tersebut:\n$$\\text{Banyak susunan} = 5! \\times 2! = 120 \\times 2 = 240$$\nJadi, banyak susunan posisi duduk adalah 240.\n\n**Jawaban:** Banyak susunan posisi duduk adalah 240 (Opsi D)."
        },
        {
          "id": "sma10-b8-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Banyak kata yang dapat disusun dari huruf-huruf pada kata 'MATEMATIKA' adalah...",
          "options": [
            {
              "key": "A",
              "text": "75.600"
            },
            {
              "key": "B",
              "text": "151.200"
            },
            {
              "key": "C",
              "text": "302.400"
            },
            {
              "key": "D",
              "text": "50.400"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus permutasi unsur yang sama: $\\frac{n!}{n_1!\\,n_2!\\cdots n_k!}$ setelah menghitung frekuensi tiap huruf yang berulang.",
          "bestSolution": "**Diketahui:**\n- Kata \"MATEMATIKA\" terdiri atas 10 huruf.\n- Frekuensi setiap huruf: M muncul 2 kali, A muncul 3 kali, T muncul 2 kali, E muncul 1 kali, I muncul 1 kali, dan K muncul 1 kali.\n\n**Ditanya:** Banyak kata yang dapat disusun dari huruf-huruf tersebut.\n\n**Langkah Penyelesaian:**\n1. Karena terdapat huruf yang sama, gunakan rumus permutasi dengan unsur berulang:\n$$P = \\frac{n!}{n_1! \\cdot n_2! \\cdot \\ldots \\cdot n_k!}$$\n2. Substitusikan $n = 10$, dengan huruf berulang A (3), M (2), dan T (2):\n$$P = \\frac{10!}{3! \\cdot 2! \\cdot 2!}$$\n3. Hitung nilai faktorial dan penyebutnya:\n$$10! = 3.628.800, \\quad 3! \\cdot 2! \\cdot 2! = 6 \\times 2 \\times 2 = 24$$\n4. Bagi hasilnya:\n$$P = \\frac{3.628.800}{24} = 151.200$$\nJadi, banyak kata yang dapat disusun adalah 151.200.\n\n**Jawaban:** Banyak kata yang dapat disusun adalah 151.200 (Opsi B)."
        },
        {
          "id": "sma10-b8-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Delegasi 4 orang dipilih dari 6 pria dan 4 wanita. Peluang terpilih sekurang-kurangnya 1 orang wanita adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{1}{14}"
            },
            {
              "key": "B",
              "text": "\\frac{13}{14}"
            },
            {
              "key": "C",
              "text": "\\frac{11}{14}"
            },
            {
              "key": "D",
              "text": "\\frac{5}{7}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan komplemen: peluang sekurang-kurangnya 1 wanita adalah 1 dikurangi peluang terpilih semuanya pria (0 wanita).",
          "bestSolution": "**Diketahui:**\n- Tersedia 6 pria dan 4 wanita, total 10 orang.\n- Akan dipilih delegasi 4 orang.\n- Kejadian yang diharapkan: terpilih sekurang-kurangnya 1 wanita.\n\n**Ditanya:** Peluang terpilih sekurang-kurangnya 1 wanita.\n\n**Langkah Penyelesaian:**\n1. Hitung total cara memilih 4 orang dari 10 orang:\n$$n(S) = C(10,4) = \\frac{10 \\times 9 \\times 8 \\times 7}{4 \\times 3 \\times 2 \\times 1} = \\frac{5.040}{24} = 210$$\n2. Kejadian \"sekurang-kurangnya 1 wanita\" adalah komplemen dari kejadian \"semua terpilih pria\". Banyak cara memilih 4 pria dari 6 pria:\n$$n(A') = C(6,4) = \\frac{6 \\times 5}{2 \\times 1} = 15$$\n3. Peluang terpilih semuanya pria:\n$$P(A') = \\frac{15}{210} = \\frac{1}{14}$$\n4. Peluang sekurang-kurangnya 1 wanita adalah komplemennya:\n$$P(A) = 1 - P(A') = 1 - \\frac{1}{14} = \\frac{13}{14}$$\nJadi, peluang terpilih sekurang-kurangnya 1 wanita adalah $\\frac{13}{14}$.\n\n**Jawaban:** Peluang terpilih sekurang-kurangnya 1 wanita adalah $\\frac{13}{14}$ (Opsi B)."
        },
        {
          "id": "sma10-b8-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dari 4 pasang sepatu (8 sepatu) diambil 2 secara acak. Peluang terambil sepasang sepatu yang cocok adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{1}{8}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{14}"
            },
            {
              "key": "C",
              "text": "\\frac{2}{7}"
            },
            {
              "key": "D",
              "text": "\\frac{1}{7}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Bandingkan banyaknya cara memilih sepasang sepatu yang cocok warna/pasangannya dengan total cara memilih 2 sepatu sembarang dari seluruh sepatu.",
          "bestSolution": "**Diketahui:**\n- Terdapat 4 pasang sepatu, total 8 sepatu.\n- Diambil 2 sepatu secara acak.\n- Kejadian $A$: sepasang sepatu yang terambil cocok (berpasangan).\n\n**Ditanya:** Peluang terambil sepasang sepatu yang cocok.\n\n**Langkah Penyelesaian:**\n1. Banyak cara mengambil 2 sepatu dari 8 sepatu (tanpa memperhatikan urutan):\n$$n(S) = C(8,2) = \\frac{8 \\times 7}{2 \\times 1} = 28$$\n2. Banyak cara memperoleh sepasang sepatu yang cocok adalah memilih 1 pasang dari 4 pasang yang ada:\n$$n(A) = C(4,1) = 4$$\n3. Hitung peluang kejadian:\n$$P(A) = \\frac{n(A)}{n(S)} = \\frac{4}{28}$$\n4. Sederhanakan dengan membagi pembilang dan penyebut dengan 4:\n$$P(A) = \\frac{1}{7}$$\nJadi, peluang terambil sepasang sepatu yang cocok adalah $\\frac{1}{7}$.\n\n**Jawaban:** Peluang terambil sepasang sepatu yang cocok adalah $\\frac{1}{7}$ (Opsi D)."
        },
        {
          "id": "sma10-b8-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua dadu dilempar bersamaan. Peluang muncul jumlah mata dadu lebih dari 9 atau kelipatan 4 adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{4}{9}"
            },
            {
              "key": "B",
              "text": "\\frac{5}{12}"
            },
            {
              "key": "C",
              "text": "\\frac{1}{2}"
            },
            {
              "key": "D",
              "text": "\\frac{7}{18}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus peluang gabungan $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ dengan mendata pasangan mata dadu yang jumlahnya memenuhi syarat $A$ maupun $B$.",
          "bestSolution": "**Diketahui:**\n- Dua dadu dilempar bersamaan, sehingga banyak ruang sampel $n(S) = 6 \\times 6 = 36$.\n- Kejadian $A$: jumlah mata dadu lebih dari 9.\n- Kejadian $B$: jumlah mata dadu kelipatan 4.\n\n**Ditanya:** Peluang muncul jumlah mata dadu lebih dari 9 atau kelipatan 4.\n\n**Langkah Penyelesaian:**\n1. Daftar pasangan untuk kejadian $A$ (jumlah 10, 11, atau 12):\n- Jumlah 10: $(4,6), (5,5), (6,4)$ sebanyak 3 pasangan.\n- Jumlah 11: $(5,6), (6,5)$ sebanyak 2 pasangan.\n- Jumlah 12: $(6,6)$ sebanyak 1 pasangan.\nSehingga $n(A) = 3 + 2 + 1 = 6$.\n2. Daftar pasangan untuk kejadian $B$ (jumlah 4, 8, atau 12):\n- Jumlah 4: $(1,3), (2,2), (3,1)$ sebanyak 3 pasangan.\n- Jumlah 8: $(2,6), (3,5), (4,4), (5,3), (6,2)$ sebanyak 5 pasangan.\n- Jumlah 12: $(6,6)$ sebanyak 1 pasangan.\nSehingga $n(B) = 3 + 5 + 1 = 9$.\n3. Kejadian $A \\cap B$ adalah jumlah yang lebih dari 9 sekaligus kelipatan 4, yaitu jumlah 12, sehingga $n(A \\cap B) = 1$.\n4. Gunakan rumus peluang gabungan:\n$$P(A \\cup B) = \\frac{n(A) + n(B) - n(A \\cap B)}{n(S)} = \\frac{6 + 9 - 1}{36} = \\frac{14}{36}$$\n5. Sederhanakan pecahan dengan membagi pembilang dan penyebut dengan 2:\n$$P(A \\cup B) = \\frac{7}{18}$$\nJadi, peluang yang dimaksud adalah $\\frac{7}{18}$.\n\n**Jawaban:** Peluang muncul jumlah mata dadu lebih dari 9 atau kelipatan 4 adalah $\\frac{7}{18}$ (Opsi D)."
        }
      ]
    }
  ]
};
