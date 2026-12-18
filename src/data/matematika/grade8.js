/**
 * Data Kurikulum Kelas 8 SMP (Fase D)
 * 6 Bab Wajib Resmi Sesuai Buku Siswa Matematika
 */

export const grade8Data = {
  "grade": 8,
  "level": "SMP",
  "phase": "Fase D",
  "description": "Bilangan Berpangkat, Teorema Pythagoras, Persamaan & Pertidaksamaan Linear Satu Variabel, Relasi & Fungsi, Persamaan Garis Lurus, serta Statistika",
  "chapters": [
    {
      "id": "smp8-bab1-bilangan-berpangkat",
      "title": "Bab 1: Bilangan Berpangkat",
      "summary": {
        "overview": "Pernahkah kalian membayangkan seberapa besar jarak dari bumi ke matahari? Jarak rata-ratanya mencapai sekitar 150.000.000.000 meter! Sebaliknya, ukuran virus influenza atau diameter molekul air sangatlah kerdil, hanya sekitar 0,0000000001 meter. Menuliskan angka-angka dengan deretan angka nol yang terlampau panjang tidak hanya memakan ruang, tetapi juga sangat rawan menimbulkan kesalahan pencatatan. Untuk menyederhanakan penulisan bilangan-bilangan ekstrem tersebut, matematikawan menciptakan Bilangan Berpangkat (Eksponen) dan Notasi Ilmiah.\n\nBilangan berpangkat bukan sekadar perkalian berulang yang disingkat. Konsep ini menjadi bahasa baku dalam sains astronomi, teknologi memori semikonduktor (gigabyte, terabyte), hingga perhitungan magnitudo gempa bumi. Operasi perkalian dan pembagian bilangan raksasa dapat diselesaikan secara ringkas hanya dengan menjumlahkan atau mengurangkan pangkat-pangkatnya sesuai dengan sifat-sifat aljabar eksponen.\n\nBab ini membimbing siswa Kelas 8 menguasai sifat-sifat dasar perkalian dan pembagian bilangan berpangkat bulat positif, memahami definisi logis pangkat nol ($a^0 = 1$) dan pangkat bulat negatif ($a^{-n} = \\frac{1}{a^n}$), menyederhanakan bentuk akar kuadrat, serta mahir menuliskan besaran nyata ke dalam bentuk Notasi Ilmiah baku.",
        "coreConcepts": [
          "Definisi Bilangan Berpangkat: Perkalian berulang bilangan yang sama sebanyak $n$ faktor: $a^n = a \\times a \\times \\dots \\times a$. Bilangan $a$ disebut basis (bilangan pokok) dan $n$ disebut eksponen (pangkat).",
          "Sifat Operasi Perpangkatan: Untuk basis yang sama berlaku: $a^m \\times a^n = a^{m+n}$, $\\frac{a^m}{a^n} = a^{m-n}$, $(a^m)^n = a^{mn}$, dan $(a \\times b)^n = a^n \\times b^n$.",
          "Pangkat Nol dan Negatif: Didefinisikan secara konsisten agar sifat pembagian tetap berlaku: $a^0 = 1$ ($a \\neq 0$) dan $a^{-n} = \\frac{1}{a^n}$.",
          "Bentuk Akar Kuadrat: Operasi kebalikan dari pemangkatan dua: $\\sqrt{a \\times b} = \\sqrt{a} \\times \\sqrt{b}$. Penjumlahan bentuk akar hanya dapat dilakukan jika akarnya sejenis: $p\\sqrt{a} + q\\sqrt{a} = (p + q)\\sqrt{a}$.",
          "Notasi Ilmiah (Bentuk Baku): Penulisan bilangan dalam bentuk $a \\times 10^n$, dengan syarat $1 \\le a < 10$ dan $n$ adalah bilangan bulat."
        ],
        "workedExamples": [
          {
            "title": "Penyederhanaan Operasi Bilangan Berpangkat",
            "problem": "Sederhanakan bentuk perkalian dan pembagian perpangkatan: $\\frac{2^5 \\times 2^3}{2^4 \\times 2^2}$.",
            "solution": "Langkah 1: Sederhanakan bagian pembilang dengan menjumlahkan pangkatnya:\n$$2^5 \\times 2^3 = 2^{5+3} = 2^8$$\n\nLangkah 2: Sederhanakan bagian penyebut dengan menjumlahkan pangkatnya:\n$$2^4 \\times 2^2 = 2^{4+2} = 2^6$$\n\nLangkah 3: Lakukan operasi pembagian dengan mengurangkan pangkat pembilang dengan penyebut:\n$$\\frac{2^8}{2^6} = 2^{8-6} = 2^2 = 4$$\nHasil sederhananya adalah **$2^2 = 4$**."
          },
          {
            "title": "Konversi Bilangan ke Notasi Ilmiah Baku",
            "problem": "Tuliskan bilangan 450.000.000 dan 0,000038 ke dalam bentuk notasi ilmiah baku.",
            "solution": "Langkah 1: Untuk bilangan 450.000.000:\nGeser tanda koma desimal ke kiri sebanyak 8 angka agar berada di antara 4 dan 5 (memenuhi $1 \\le a < 10$):\n$$450.000.000 = 4{,}5 \\times 10^8$$\n\nLangkah 2: Untuk bilangan 0,000038:\nGeser tanda koma desimal ke kanan sebanyak 5 angka agar berada di antara 3 dan 8:\n$$0{,}000038 = 3{,}8 \\times 10^{-5}$$\nBentuk bakunya adalah **$4{,}5 \\times 10^8$** dan **$3{,}8 \\times 10^{-5}$**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Perkalian Berpangkat Basis Sama",
            "formula": "a^m \\times a^n = a^{m+n}"
          },
          {
            "label": "Pembagian Berpangkat Basis Sama",
            "formula": "\\frac{a^m}{a^n} = a^{m-n}"
          },
          {
            "label": "Pangkat Negatif",
            "formula": "a^{-n} = \\frac{1}{a^n}"
          },
          {
            "label": "Notasi Ilmiah",
            "formula": "a \\times 10^n \\quad (1 \\le a < 10)"
          }
        ],
        "misconceptions": [
          "Menjumlahkan pangkat pada perkalian dengan basis berbeda, misalnya $2^3 \\times 3^2 \\neq 6^5$. Sifat penjumlahan pangkat HANYA berlaku jika basisnya sama persis.",
          "Mengira bilangan berpangkat negatif menghasilkan nilai negatif. Tanda minus pada pangkat menyatakan pecahan kebalikan ($a^{-n} = 1/a^n$), bukan bilangan negatif."
        ],
        "tutorTip": "Ingat: 'Pangkat negatif artinya turun jadi penyebut di bawah pecahan!' Misalnya $5^{-2} = \\frac{1}{5^2} = \\frac{1}{25}$."
      },
      "questions": [
        {
          "id": "smp8-b1-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Hasil dari operasi perpangkatan $3^4 \\times 3^2 : 3^3$ adalah...",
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
              "text": "81"
            },
            {
              "key": "D",
              "text": "3"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan sifat perpangkatan: jumlahkan pangkat saat dikali dan kurangkan saat dibagi: $3^{4+2-3}$.",
          "bestSolution": "**Diketahui:**\n- Operasi perpangkatan: $3^4 \\times 3^2 : 3^3$.\n- Semua faktor memiliki basis yang sama, yaitu $3$.\n\n**Ditanya:** Hasil dari operasi tersebut.\n\n**Langkah Penyelesaian:**\n1. Gunakan sifat perkalian bilangan berpangkat sejenis, yaitu $a^m \\times a^n = a^{m+n}$, sehingga pangkat dijumlahkan:\n$$3^4 \\times 3^2 = 3^{4+2} = 3^6$$\n2. Gunakan sifat pembagian bilangan berpangkat sejenis, yaitu $a^m : a^n = a^{m-n}$, sehingga pangkat dikurangkan:\n$$3^6 : 3^3 = 3^{6-3} = 3^3$$\n3. Hitung nilai $3^3$:\n$$3^3 = 3 \\times 3 \\times 3 = 27$$\n\n**Jawaban:** Hasil operasinya adalah $27$ (Opsi A)."
        },
        {
          "id": "smp8-b1-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bentuk sederhana dari $4^{-3}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{1}{64}$"
            },
            {
              "key": "B",
              "text": "-64"
            },
            {
              "key": "C",
              "text": "-12"
            },
            {
              "key": "D",
              "text": "$\\frac{1}{12}$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan aturan pangkat negatif: $a^{-n} = \\frac{1}{a^n}$.",
          "bestSolution": "**Diketahui:**\n- Bentuk perpangkatan: $4^{-3}$.\n- Basis $a = 4$ dan pangkat negatif $n = 3$.\n\n**Ditanya:** Bentuk sederhana dari $4^{-3}$.\n\n**Langkah Penyelesaian:**\n1. Gunakan definisi pangkat bulat negatif, yaitu $a^{-n} = \\frac{1}{a^n}$ untuk $a \\neq 0$:\n$$4^{-3} = \\frac{1}{4^3}$$\n2. Hitung nilai pangkat pada penyebut:\n$$4^3 = 4 \\times 4 \\times 4 = 64$$\n3. Substitusikan hasil tersebut:\n$$4^{-3} = \\frac{1}{64}$$\n\n**Jawaban:** Bentuk sederhananya adalah $\\frac{1}{64}$ (Opsi A)."
        },
        {
          "id": "smp8-b1-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari penjumlahan bentuk akar $\\sqrt{75} + 2\\sqrt{12} - \\sqrt{27}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$5\\sqrt{3}$"
            },
            {
              "key": "B",
              "text": "$6\\sqrt{3}$"
            },
            {
              "key": "C",
              "text": "$7\\sqrt{3}$"
            },
            {
              "key": "D",
              "text": "$4\\sqrt{3}$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Sederhanakan masing-masing bentuk akar dengan memfaktorkan bilangan di dalam akar ke dalam bentuk perkalian dengan kuadrat sempurna terbesar.",
          "bestSolution": "**Diketahui:**\n- Bentuk akar yang akan disederhanakan: $\\sqrt{75} + 2\\sqrt{12} - \\sqrt{27}$.\n\n**Ditanya:** Hasil penjumlahan bentuk akar tersebut.\n\n**Langkah Penyelesaian:**\n1. Sederhanakan setiap suku dengan mengeluarkan faktor kuadrat sempurna:\n- $\\sqrt{75} = \\sqrt{25 \\times 3} = \\sqrt{25} \\times \\sqrt{3} = 5\\sqrt{3}$\n- $2\\sqrt{12} = 2\\sqrt{4 \\times 3} = 2 \\times 2\\sqrt{3} = 4\\sqrt{3}$\n- $\\sqrt{27} = \\sqrt{9 \\times 3} = 3\\sqrt{3}$\n2. Gabungkan suku-suku yang sejenis dengan menjumlahkan koefisiennya:\n$$5\\sqrt{3} + 4\\sqrt{3} - 3\\sqrt{3} = (5 + 4 - 3)\\sqrt{3} = 6\\sqrt{3}$$\n\n**Jawaban:** Hasilnya adalah $6\\sqrt{3}$ (Opsi B)."
        },
        {
          "id": "smp8-b1-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jarak rata-rata bumi ke planet Mars adalah sekitar 225.000.000 km. Bentuk penulisan notasi ilmiah baku dari jarak tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "$22{,}5 \\times 10^7\\text{ km}$"
            },
            {
              "key": "B",
              "text": "$0{,}225 \\times 10^9\\text{ km}$"
            },
            {
              "key": "C",
              "text": "$2{,}25 \\times 10^8\\text{ km}$"
            },
            {
              "key": "D",
              "text": "$2{,}25 \\times 10^6\\text{ km}$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Syarat notasi ilmiah: $1 \\le a < 10$. Geser tanda koma desimal ke kiri sebanyak 8 angka.",
          "bestSolution": "**Diketahui:**\n- Jarak rata-rata bumi ke Mars: $225.000.000\\text{ km}$.\n\n**Ditanya:** Penulisan notasi ilmiah baku dari jarak tersebut.\n\n**Langkah Penyelesaian:**\n1. Ingat syarat notasi ilmiah baku, yaitu $a \\times 10^n$ dengan $1 \\le a < 10$ dan $n$ bilangan bulat.\n2. Nyatakan bilangan dalam bentuk perkalian dengan pangkat 10:\n$$225.000.000 = 225 \\times 10^6 = 2{,}25 \\times 10^2 \\times 10^6$$\n3. Gabungkan pangkatnya:\n$$2{,}25 \\times 10^{2+6} = 2{,}25 \\times 10^8\\text{ km}$$\nNilai $2{,}25$ sudah memenuhi $1 \\le 2{,}25 < 10$.\n\n**Jawaban:** Bentuk bakunya adalah $2{,}25 \\times 10^8\\text{ km}$ (Opsi C)."
        },
        {
          "id": "smp8-b1-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bentuk sederhana dari operasi $(2^3)^4$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "2^7"
            },
            {
              "key": "B",
              "text": "2^{12}"
            },
            {
              "key": "C",
              "text": "2^{64}"
            },
            {
              "key": "D",
              "text": "8^4"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan sifat pemangkatan bilangan berpangkat: $(a^m)^n = a^{m \\times n}$.",
          "bestSolution": "**Diketahui:**\n- Bentuk perpangkatan: $(2^3)^4$.\n- Basis $a = 2$, pangkat dalam $m = 3$, dan pangkat luar $n = 4$.\n\n**Ditanya:** Bentuk sederhana dari $(2^3)^4$.\n\n**Langkah Penyelesaian:**\n1. Gunakan sifat pemangkatan bilangan berpangkat, yaitu $(a^m)^n = a^{m \\times n}$, sehingga pangkat dikalikan:\n$$(2^3)^4 = 2^{3 \\times 4}$$\n2. Hitung hasil perkalian pangkatnya:\n$$3 \\times 4 = 12$$\n3. Tuliskan hasil akhirnya:\n$$(2^3)^4 = 2^{12}$$\n\n**Jawaban:** Bentuk sederhananya adalah $2^{12}$ (Opsi B)."
        },
        {
          "id": "smp8-b1-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai dari $5^{-3}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "-\\frac{1}{125}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{125}"
            },
            {
              "key": "C",
              "text": "-125"
            },
            {
              "key": "D",
              "text": "\\frac{1}{15}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Ingat definisi pangkat bulat negatif: $a^{-n} = \\frac{1}{a^n}$.",
          "bestSolution": "**Diketahui:**\n- Bentuk perpangkatan: $5^{-3}$.\n- Basis $a = 5$ dan pangkat negatif $n = 3$.\n\n**Ditanya:** Nilai dari $5^{-3}$.\n\n**Langkah Penyelesaian:**\n1. Gunakan definisi pangkat bulat negatif, yaitu $a^{-n} = \\frac{1}{a^n}$ untuk $a \\neq 0$:\n$$5^{-3} = \\frac{1}{5^3}$$\n2. Hitung nilai $5^3$:\n$$5^3 = 5 \\times 5 \\times 5 = 125$$\n3. Substitusikan hasilnya:\n$$5^{-3} = \\frac{1}{125}$$\nPangkat negatif tidak membuat hasilnya negatif, melainkan membentuk kebalikan dari bilangan berpangkat positifnya.\n\n**Jawaban:** Nilainya adalah $\\frac{1}{125}$ (Opsi B)."
        },
        {
          "id": "smp8-b1-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk sederhana dari $\\frac{a^6 b^4}{a^2 b}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "a^3 b^4"
            },
            {
              "key": "B",
              "text": "a^8 b^5"
            },
            {
              "key": "C",
              "text": "a^4 b^3"
            },
            {
              "key": "D",
              "text": "a^4 b^4"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kurangkan pangkat variabel yang sama: $a^{6-2} b^{4-1}$.",
          "bestSolution": "**Diketahui:**\n- Bentuk pecahan berpangkat: $\\frac{a^6 b^4}{a^2 b}$.\n- Variabel $b$ pada penyebut sama dengan $b^1$.\n\n**Ditanya:** Bentuk sederhana dari pecahan tersebut.\n\n**Langkah Penyelesaian:**\n1. Tuliskan pangkat penyebut secara eksplisit:\n$$\\frac{a^6 b^4}{a^2 b^1}$$\n2. Gunakan sifat pembagian bilangan berpangkat, yaitu $\\frac{a^m}{a^n} = a^{m-n}$, untuk masing-masing variabel:\n$$\\frac{a^6}{a^2} = a^{6-2} = a^4$$\n$$\\frac{b^4}{b^1} = b^{4-1} = b^3$$\n3. Gabungkan kedua hasilnya:\n$$\\frac{a^6 b^4}{a^2 b} = a^4 b^3$$\n\n**Jawaban:** Bentuk sederhananya adalah $a^4 b^3$ (Opsi C)."
        },
        {
          "id": "smp8-b1-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil penyederhanaan bentuk akar $\\sqrt{72}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "3\\sqrt{8}"
            },
            {
              "key": "B",
              "text": "2\\sqrt{6}"
            },
            {
              "key": "C",
              "text": "4\\sqrt{3}"
            },
            {
              "key": "D",
              "text": "6\\sqrt{2}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Cari faktor kuadrat terbesar dari 72, yaitu $36 \\times 2$.",
          "bestSolution": "**Diketahui:**\n- Bentuk akar: $\\sqrt{72}$.\n- Faktor kuadrat sempurna terbesar dari $72$ adalah $36$, sehingga $72 = 36 \\times 2$.\n\n**Ditanya:** Hasil penyederhanaan $\\sqrt{72}$.\n\n**Langkah Penyelesaian:**\n1. Tuliskan $72$ sebagai perkalian faktor kuadrat sempurna dengan faktor lainnya:\n$$\\sqrt{72} = \\sqrt{36 \\times 2}$$\n2. Gunakan sifat $\\sqrt{a \\times b} = \\sqrt{a} \\times \\sqrt{b}$:\n$$\\sqrt{72} = \\sqrt{36} \\times \\sqrt{2}$$\n3. Hitung akar dari kuadrat sempurna:\n$$\\sqrt{36} = 6$$\n$$\\sqrt{72} = 6\\sqrt{2}$$\n\n**Jawaban:** Hasil sederhananya adalah $6\\sqrt{2}$ (Opsi D)."
        },
        {
          "id": "smp8-b1-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk baku (notasi ilmiah) dari bilangan 0,0000056 adalah...",
          "options": [
            {
              "key": "A",
              "text": "5{,}6 \\times 10^{-6}"
            },
            {
              "key": "B",
              "text": "5{,}6 \\times 10^{-5}"
            },
            {
              "key": "C",
              "text": "56 \\times 10^{-7}"
            },
            {
              "key": "D",
              "text": "0{,}56 \\times 10^{-5}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Geser koma desimal ke kanan sampai berada di antara 5 dan 6 (geser 6 kali).",
          "bestSolution": "**Diketahui:**\n- Bilangan: $0{,}0000056$.\n\n**Ditanya:** Bentuk baku (notasi ilmiah) dari bilangan tersebut.\n\n**Langkah Penyelesaian:**\n1. Ingat syarat notasi ilmiah baku, yaitu $a \\times 10^n$ dengan $1 \\le a < 10$.\n2. Geser tanda koma ke kanan sampai berada di antara angka $5$ dan $6$, yaitu sebanyak 6 langkah, sehingga diperoleh $5{,}6$:\n$$0{,}0000056 = 5{,}6 \\times 10^{-6}$$\n3. Karena koma digeser ke kanan 6 langkah pada bilangan yang kurang dari 1, pangkat 10 bernilai negatif, yaitu $-6$.\nPeriksa: $5{,}6 \\times 10^{-6} = 0{,}0000056$.\n\n**Jawaban:** Bentuk bakunya adalah $5{,}6 \\times 10^{-6}$ (Opsi A)."
        },
        {
          "id": "smp8-b1-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari $2\\sqrt{3} + 5\\sqrt{3} - 4\\sqrt{3}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "4\\sqrt{3}"
            },
            {
              "key": "B",
              "text": "2\\sqrt{3}"
            },
            {
              "key": "C",
              "text": "3\\sqrt{3}"
            },
            {
              "key": "D",
              "text": "7\\sqrt{3}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Jumlahkan dan kurangkan koefisien dari bentuk akar yang sejenis.",
          "bestSolution": "**Diketahui:**\n- Operasi bentuk akar: $2\\sqrt{3} + 5\\sqrt{3} - 4\\sqrt{3}$.\n- Semua suku memiliki bentuk akar yang sejenis, yaitu $\\sqrt{3}$.\n\n**Ditanya:** Hasil dari operasi tersebut.\n\n**Langkah Penyelesaian:**\n1. Karena bentuk akarnya sejenis, jumlahkan dan kurangkan koefisiennya saja:\n$$2\\sqrt{3} + 5\\sqrt{3} - 4\\sqrt{3} = (2 + 5 - 4)\\sqrt{3}$$\n2. Hitung operasi pada koefisien:\n$$2 + 5 = 7$$\n$$7 - 4 = 3$$\n3. Tuliskan hasil akhirnya:\n$$(2 + 5 - 4)\\sqrt{3} = 3\\sqrt{3}$$\n\n**Jawaban:** Hasilnya adalah $3\\sqrt{3}$ (Opsi C)."
        },
        {
          "id": "smp8-b1-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai dari operasi perpangkatan $\\frac{4^3 \\times 2^4}{8^2}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "8"
            },
            {
              "key": "B",
              "text": "16"
            },
            {
              "key": "C",
              "text": "32"
            },
            {
              "key": "D",
              "text": "4"
            }
          ],
          "correctAnswer": "B",
          "hint": "Ubah semua basis menjadi bilangan pokok 2: $4 = 2^2$ dan $8 = 2^3$.",
          "bestSolution": "**Diketahui:**\n- Operasi perpangkatan: $\\frac{4^3 \\times 2^4}{8^2}$.\n\n**Ditanya:** Nilai dari operasi tersebut.\n\n**Langkah Penyelesaian:**\n1. Ubah semua basis menjadi bilangan pokok $2$, yaitu $4 = 2^2$ dan $8 = 2^3$.\n2. Sederhanakan pembilang:\n$$4^3 \\times 2^4 = (2^2)^3 \\times 2^4 = 2^6 \\times 2^4 = 2^{6+4} = 2^{10}$$\n3. Sederhanakan penyebut:\n$$8^2 = (2^3)^2 = 2^6$$\n4. Bagi pembilang dengan penyebut menggunakan sifat $a^m : a^n = a^{m-n}$:\n$$\\frac{2^{10}}{2^6} = 2^{10-6} = 2^4$$\n5. Hitung nilai $2^4$:\n$$2^4 = 16$$\n\n**Jawaban:** Nilainya adalah $16$ (Opsi B)."
        },
        {
          "id": "smp8-b1-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk rasional dari pecahan $\\frac{6}{\\sqrt{3}}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "3\\sqrt{2}"
            },
            {
              "key": "B",
              "text": "6\\sqrt{3}"
            },
            {
              "key": "C",
              "text": "3\\sqrt{3}"
            },
            {
              "key": "D",
              "text": "2\\sqrt{3}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan pembilang dan penyebut dengan $\\frac{\\sqrt{3}}{\\sqrt{3}}$.",
          "bestSolution": "**Diketahui:**\n- Pecahan: $\\frac{6}{\\sqrt{3}}$.\n- Penyebutnya berupa bentuk akar, yaitu $\\sqrt{3}$.\n\n**Ditanya:** Bentuk rasional dari pecahan tersebut.\n\n**Langkah Penyelesaian:**\n1. Untuk merasionalkan penyebut, kalikan pembilang dan penyebut dengan $\\frac{\\sqrt{3}}{\\sqrt{3}}$ (nilainya sama dengan 1):\n$$\\frac{6}{\\sqrt{3}} \\times \\frac{\\sqrt{3}}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{\\sqrt{3} \\times \\sqrt{3}}$$\n2. Hitung penyebutnya:\n$$\\sqrt{3} \\times \\sqrt{3} = 3$$\n3. Sederhanakan pecahan:\n$$\\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$$\n\n**Jawaban:** Bentuk rasionalnya adalah $2\\sqrt{3}$ (Opsi D)."
        },
        {
          "id": "smp8-b1-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jarak bumi ke bulan adalah sekitar $384.000\\text{ km}$. Jika dituliskan dalam satuan meter dan bentuk notasi ilmiah baku, jarak tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "3{,}84 \\times 10^5\\text{ m}"
            },
            {
              "key": "B",
              "text": "38{,}4 \\times 10^7\\text{ m}"
            },
            {
              "key": "C",
              "text": "3{,}84 \\times 10^6\\text{ m}"
            },
            {
              "key": "D",
              "text": "3{,}84 \\times 10^8\\text{ m}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Ubah kilometer ke meter dengan mengalikan $10^3$, lalu nyatakan dalam notasi ilmiah.",
          "bestSolution": "**Diketahui:**\n- Jarak bumi ke bulan: $384.000\\text{ km}$.\n- Konversi satuan: $1\\text{ km} = 1.000\\text{ m} = 10^3\\text{ m}$.\n\n**Ditanya:** Jarak tersebut dalam satuan meter dan notasi ilmiah baku.\n\n**Langkah Penyelesaian:**\n1. Ubah kilometer menjadi meter dengan mengalikan $10^3$:\n$$384.000\\text{ km} \\times 10^3\\text{ m/km} = 384.000.000\\text{ m}$$\n2. Nyatakan hasilnya dalam notasi ilmiah baku $a \\times 10^n$ dengan $1 \\le a < 10$:\n$$384.000.000 = 3{,}84 \\times 100.000.000 = 3{,}84 \\times 10^8$$\nNilai $3{,}84$ sudah memenuhi $1 \\le 3{,}84 < 10$.\n\n**Jawaban:** Jaraknya adalah $3{,}84 \\times 10^8\\text{ m}$ (Opsi D)."
        },
        {
          "id": "smp8-b1-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil perkalian bentuk akar $\\sqrt{6} \\times \\sqrt{8}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "2\\sqrt{12}"
            },
            {
              "key": "B",
              "text": "3\\sqrt{4}"
            },
            {
              "key": "C",
              "text": "4\\sqrt{3}"
            },
            {
              "key": "D",
              "text": "4\\sqrt{2}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan sifat perkalian bentuk akar $\\sqrt{a} \\times \\sqrt{b} = \\sqrt{a \\times b}$, lalu sederhanakan hasilnya dengan mengeluarkan faktor kuadrat sempurna.",
          "bestSolution": "**Diketahui:**\n- Operasi perkalian bentuk akar: $\\sqrt{6} \\times \\sqrt{8}$.\n\n**Ditanya:** Hasil perkalian tersebut dalam bentuk paling sederhana.\n\n**Langkah Penyelesaian:**\n1. Gunakan sifat perkalian bentuk akar, yaitu $\\sqrt{a} \\times \\sqrt{b} = \\sqrt{a \\times b}$:\n$$\\sqrt{6} \\times \\sqrt{8} = \\sqrt{6 \\times 8} = \\sqrt{48}$$\n2. Faktorkan $48$ dengan kuadrat sempurna terbesar, yaitu $16 \\times 3$:\n$$\\sqrt{48} = \\sqrt{16 \\times 3} = \\sqrt{16} \\times \\sqrt{3}$$\n3. Sederhanakan akarnya:\n$$\\sqrt{48} = 4\\sqrt{3}$$\n\n**Jawaban:** Hasil sederhananya adalah $4\\sqrt{3}$ (Opsi C)."
        },
        {
          "id": "smp8-b1-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah bakteri membelah diri menjadi 2 setiap 20 menit. Jika mula-mula ada 15 bakteri, banyak bakteri setelah 2 jam adalah...",
          "options": [
            {
              "key": "A",
              "text": "480"
            },
            {
              "key": "B",
              "text": "1.920"
            },
            {
              "key": "C",
              "text": "240"
            },
            {
              "key": "D",
              "text": "960"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung total waktu dalam menit, tentukan berapa banyak periode pembelahan yang terjadi, lalu gunakan konsep pertumbuhan berpangkat.",
          "bestSolution": "**Diketahui:**\n- Jumlah bakteri mula-mula: $15$ bakteri.\n- Setiap bakteri membelah menjadi $2$ setiap $20$ menit.\n- Lama waktu: $2$ jam.\n\n**Ditanya:** Banyak bakteri setelah $2$ jam.\n\n**Langkah Penyelesaian:**\n1. Ubah waktu ke menit:\n$$2\\text{ jam} = 2 \\times 60\\text{ menit} = 120\\text{ menit}$$\n2. Hitung banyak periode pembelahan:\n$$n = \\frac{120\\text{ menit}}{20\\text{ menit}} = 6\\text{ periode}$$\n3. Banyak bakteri setelah $n$ kali pembelahan mengikuti pola $N = N_0 \\times 2^n$:\n$$N = 15 \\times 2^6$$\n4. Hitung $2^6$ lalu kalikan:\n$$2^6 = 64$$\n$$N = 15 \\times 64 = 960\\text{ bakteri}$$\n\n**Jawaban:** Banyak bakteri setelah 2 jam adalah $960$ bakteri (Opsi D)."
        },
        {
          "id": "smp8-b1-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Nilai dari $x$ yang memenuhi persamaan eksponen $3^{2x - 1} = 81$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{5}{2}"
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
              "text": "\\frac{3}{2}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ubah 81 menjadi basis 3: $81 = 3^4$, lalu samakan eksponennya.",
          "bestSolution": "**Diketahui:**\n- Persamaan eksponen: $3^{2x - 1} = 81$.\n\n**Ditanya:** Nilai $x$ yang memenuhi persamaan.\n\n**Langkah Penyelesaian:**\n1. Ubah $81$ menjadi bilangan berpangkat dengan basis $3$:\n$$81 = 3 \\times 3 \\times 3 \\times 3 = 3^4$$\n2. Samakan basis kedua ruas:\n$$3^{2x - 1} = 3^4$$\n3. Karena basisnya sudah sama, samakan pangkatnya:\n$$2x - 1 = 4$$\n4. Selesaikan persamaan linear tersebut:\n$$2x = 4 + 1$$\n$$2x = 5$$\n$$x = \\frac{5}{2}$$\n\n**Jawaban:** Nilai $x$ yang memenuhi adalah $\\frac{5}{2}$ (Opsi A)."
        },
        {
          "id": "smp8-b1-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Bentuk rasional dari pecahan $\\frac{4}{\\sqrt{5} - 1}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\sqrt{5} - 1"
            },
            {
              "key": "B",
              "text": "2(\\sqrt{5} + 1)"
            },
            {
              "key": "C",
              "text": "\\frac{\\sqrt{5} + 1}{2}"
            },
            {
              "key": "D",
              "text": "\\sqrt{5} + 1"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan pembilang dan penyebut dengan bentuk sekawan dari penyebut pecahan tersebut.",
          "bestSolution": "**Diketahui:**\n- Pecahan: $\\frac{4}{\\sqrt{5} - 1}$.\n- Sekawan (konjugat) dari penyebut $\\sqrt{5} - 1$ adalah $\\sqrt{5} + 1$.\n\n**Ditanya:** Bentuk rasional dari pecahan tersebut.\n\n**Langkah Penyelesaian:**\n1. Kalikan pembilang dan penyebut dengan sekawan penyebutnya:\n$$\\frac{4}{\\sqrt{5} - 1} \\times \\frac{\\sqrt{5} + 1}{\\sqrt{5} + 1} = \\frac{4(\\sqrt{5} + 1)}{(\\sqrt{5} - 1)(\\sqrt{5} + 1)}$$\n2. Gunakan sifat $(a - b)(a + b) = a^2 - b^2$ pada penyebut:\n$$(\\sqrt{5})^2 - 1^2 = 5 - 1 = 4$$\n3. Sederhanakan pecahannya:\n$$\\frac{4(\\sqrt{5} + 1)}{4} = \\sqrt{5} + 1$$\n\n**Jawaban:** Bentuk rasionalnya adalah $\\sqrt{5} + 1$ (Opsi D)."
        },
        {
          "id": "smp8-b1-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Hasil dari operasi $\\left(\\frac{2}{3}\\right)^{-2} + \\left(\\frac{1}{2}\\right)^{-3}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{41}{4}"
            },
            {
              "key": "B",
              "text": "10"
            },
            {
              "key": "C",
              "text": "\\frac{35}{4}"
            },
            {
              "key": "D",
              "text": "12"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ingat bahwa $\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n$.",
          "bestSolution": "**Diketahui:**\n- Operasi: $\\left(\\frac{2}{3}\\right)^{-2} + \\left(\\frac{1}{2}\\right)^{-3}$.\n\n**Ditanya:** Hasil dari operasi tersebut.\n\n**Langkah Penyelesaian:**\n1. Gunakan sifat $\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n$ untuk suku pertama:\n$$\\left(\\frac{2}{3}\\right)^{-2} = \\left(\\frac{3}{2}\\right)^2 = \\frac{3^2}{2^2} = \\frac{9}{4}$$\n2. Terapkan sifat yang sama untuk suku kedua:\n$$\\left(\\frac{1}{2}\\right)^{-3} = \\left(\\frac{2}{1}\\right)^3 = 2^3 = 8$$\n3. Samakan penyebut menjadi 4, lalu jumlahkan:\n$$8 = \\frac{32}{4}$$\n$$\\frac{9}{4} + \\frac{32}{4} = \\frac{9 + 32}{4} = \\frac{41}{4}$$\nDalam bentuk desimal, $\\frac{41}{4} = 10{,}25$.\n\n**Jawaban:** Hasilnya adalah $\\frac{41}{4}$ (Opsi A)."
        },
        {
          "id": "smp8-b1-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Bentuk sederhana dari $\\sqrt{18} + \\sqrt{50} - \\sqrt{32}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "3\\sqrt{2}"
            },
            {
              "key": "B",
              "text": "5\\sqrt{2}"
            },
            {
              "key": "C",
              "text": "4\\sqrt{2}"
            },
            {
              "key": "D",
              "text": "2\\sqrt{2}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Sederhanakan setiap bentuk akar dengan memfaktorkannya menggunakan kuadrat sempurna, kemudian gabungkan suku-suku yang sejenis.",
          "bestSolution": "**Diketahui:**\n- Operasi bentuk akar: $\\sqrt{18} + \\sqrt{50} - \\sqrt{32}$.\n\n**Ditanya:** Bentuk sederhana dari operasi tersebut.\n\n**Langkah Penyelesaian:**\n1. Sederhanakan setiap bentuk akar dengan faktor kuadrat sempurna:\n- $\\sqrt{18} = \\sqrt{9 \\times 2} = 3\\sqrt{2}$\n- $\\sqrt{50} = \\sqrt{25 \\times 2} = 5\\sqrt{2}$\n- $\\sqrt{32} = \\sqrt{16 \\times 2} = 4\\sqrt{2}$\n2. Gabungkan suku-suku sejenis dengan menjumlahkan koefisiennya:\n$$\\sqrt{18} + \\sqrt{50} - \\sqrt{32} = 3\\sqrt{2} + 5\\sqrt{2} - 4\\sqrt{2}$$\n$$= (3 + 5 - 4)\\sqrt{2} = 4\\sqrt{2}$$\n\n**Jawaban:** Bentuk sederhananya adalah $4\\sqrt{2}$ (Opsi C)."
        },
        {
          "id": "smp8-b1-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah ruangan laboratorium berukuran panjang $4 \\times 10^3\\text{ cm}$, lebar $3 \\times 10^3\\text{ cm}$, dan tinggi $2{,}5 \\times 10^2\\text{ cm}$. Volume udara di dalam ruangan tersebut dalam satuan meter kubik ($\\text{m}^3$) adalah...",
          "options": [
            {
              "key": "A",
              "text": "$30\\text{ m}^3$"
            },
            {
              "key": "B",
              "text": "$300\\text{ m}^3$"
            },
            {
              "key": "C",
              "text": "$3.000\\text{ m}^3$"
            },
            {
              "key": "D",
              "text": "$30.000\\text{ m}^3$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Konversikan terlebih dahulu semua satuan panjang dari sentimeter ke meter, lalu hitung volume balok dengan mengalikan panjang, lebar, dan tinggi.",
          "bestSolution": "**Diketahui:**\n- Panjang ruangan: $4 \\times 10^3\\text{ cm}$.\n- Lebar ruangan: $3 \\times 10^3\\text{ cm}$.\n- Tinggi ruangan: $2{,}5 \\times 10^2\\text{ cm}$.\n- Konversi: $1\\text{ m} = 100\\text{ cm}$, sehingga satuan cm dibagi $10^2$ untuk menjadi meter.\n\n**Ditanya:** Volume udara di dalam ruangan dalam satuan $\\text{m}^3$.\n\n**Langkah Penyelesaian:**\n1. Ubah setiap ukuran dari sentimeter ke meter:\n$$p = \\frac{4 \\times 10^3}{10^2}\\text{ m} = 4 \\times 10\\text{ m} = 40\\text{ m}$$\n$$l = \\frac{3 \\times 10^3}{10^2}\\text{ m} = 3 \\times 10\\text{ m} = 30\\text{ m}$$\n$$t = \\frac{2{,}5 \\times 10^2}{10^2}\\text{ m} = 2{,}5\\text{ m}$$\n2. Hitung volume balok dengan rumus $V = p \\times l \\times t$:\n$$V = 40\\text{ m} \\times 30\\text{ m} \\times 2{,}5\\text{ m}$$\n$$V = 1.200 \\times 2{,}5\\text{ m}^3 = 300\\text{ m}^3$$\n\n**Jawaban:** Volume udara di ruangan tersebut adalah $300\\text{ m}^3$ (Opsi B).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Ruangan Laboratorium",
              "caption": "*Konversikan dimensi ke satuan meter: 1 m = 10² cm",
              "solid": "box",
              "lengthLabel": "p = 4 × 10³ cm",
              "widthLabel": "l = 3 × 10³ cm",
              "heightLabel": "t = 2,5 × 10² cm",
              "targetLabel": "Volume = ? m³"
            }
          }
        }
      ]
    },
    {
      "id": "smp8-bab2-teorema-pythagoras",
      "title": "Bab 2: Teorema Pythagoras",
      "summary": {
        "overview": "Salah satu penemuan matematika paling berpengaruh dan banyak diaplikasikan dalam sejarah peradaban adalah Teori Segitiga Siku-Siku yang dirumuskan oleh filsuf Yunani kuno, Pythagoras. Para tukang bangunan tradisional di zaman Mesir kuno telah memanfaatkan tali berikat 12 simpul dengan perbandingan 3-4-5 untuk memastikan setiap sudut pondasi dinding rumah membentuk sudut siku-siku yang kokoh dan tidak miring.\n\nDalam kehidupan modern, Teorema Pythagoras digunakan di mana-mana: arsitek menghitung panjang kuda-kuda atap rumah, nahkoda kapal memetakan jarak terpendek pelayaran di samudera luas, hingga sistem satelit GPS ponsel pintar yang menghitung jarak garis lurus dari posisi pengguna ke menara pemancar sinyal terdekat. Prinsip kuadrat sisi miring selalu sama dengan jumlah kuadrat dua sisi tegaknya adalah hukum mutlak yang berlaku pada seluruh segitiga siku-siku di bidang datar.\n\nBab ini membimbing siswa Kelas 8 membuktikan Teorema Pythagoras melalui luas daerah persegi, menguasai kelompok bilangan bulat istimewa (Tripel Pythagoras), mengenali perbandingan panjang sisi-sisi pada segitiga siku-siku khusus berkemiringan $45^\\circ$ dan $30^\\circ-60^\\circ$, serta menerapkan teorema ini dalam memecahkan masalah kontekstual kehidupan sehari-hari.",
        "coreConcepts": [
          "Dalil Teorema Pythagoras: Pada setiap segitiga siku-siku, kuadrat panjang sisi miring (hipotenusa, sisi terpanjang di hadapan sudut siku-siku) sama dengan jumlah kuadrat panjang kedua sisi penyikunya: $c^2 = a^2 + b^2$ atau $c = \\sqrt{a^2 + b^2}$.",
          "Kebalikan Teorema Pythagoras (Jenis Segitiga): Jika $c$ adalah sisi terpanjang suatu segitiga:\n- Jika $c^2 = a^2 + b^2$, segitiga tersebut adalah SEGITIGA SIKU-SIKU.\n- Jika $c^2 < a^2 + b^2$, segitiga tersebut adalah SEGITIGA LANCIP.\n- Jika $c^2 > a^2 + b^2$, segitiga tersebut adalah SEGITIGA TUMPUL.",
          "Tripel Pythagoras: Kelompok tiga bilangan asli $(a, b, c)$ yang memenuhi persamaan $a^2 + b^2 = c^2$. Pola dasar yang wajib dihafal: $(3, 4, 5)$, $(5, 12, 13)$, $(7, 24, 25)$, $(8, 15, 17)$, beserta seluruh kelipatannya.",
          "Segitiga Siku-Siku Khusus:\n- Segitiga siku-siku sama kaki ($45^\\circ - 45^\\circ - 90^\\circ$): Perbandingan sisi $1 : 1 : \\sqrt{2}$.\n- Segitiga siku-siku dengan sudut $30^\\circ - 60^\\circ - 90^\\circ$: Perbandingan sisi di depan sudut $30^\\circ$, $60^\\circ$, dan $90^\\circ$ adalah $1 : \\sqrt{3} : 2$."
        ],
        "workedExamples": [
          {
            "title": "Menghitung Panjang Tangga yang Disandarkan ke Dinding",
            "problem": "Sebuah tangga yang panjangnya 5 meter disandarkan pada dinding tegak sebuah rumah. Jika jarak antara kaki tangga di tanah dengan dinding rumah adalah 3 meter, berapa tinggi dinding yang dapat dicapai oleh ujung tangga?",
            "solution": "Langkah 1: Identifikasi posisi sisi pada segitiga siku-siku:\n- Panjang tangga (sisi miring / hipotenusa): $c = 5\\text{ meter}$\n- Jarak kaki tangga ke dinding (sisi alas): $a = 3\\text{ meter}$\n- Tinggi dinding (sisi tegak): $b$\n\nLangkah 2: Terapkan Teorema Pythagoras:\n$$b^2 = c^2 - a^2$$\n$$b^2 = 5^2 - 3^2 = 25 - 9 = 16$$\n\nLangkah 3: Tarik akar kuadrat:\n$$b = \\sqrt{16} = 4\\text{ meter}$$\nJadi, tinggi dinding yang dicapai tangga adalah **4 meter**."
          },
          {
            "title": "Menghitung Jarak Terpendek Pelayaran Kapal",
            "problem": "Sebuah kapal berlayar dari pelabuhan $A$ ke arah timur sejauh 80 km, kemudian berbelok ke arah utara sejauh 60 km menuju pelabuhan $B$. Berapakah jarak terpendek garis lurus dari pelabuhan $A$ ke pelabuhan $B$?",
            "solution": "Langkah 1: Arah timur dan arah utara membentuk sudut siku-siku ($90^\\circ$).\n- Sisi penyiku 1: $a = 80\\text{ km}$\n- Sisi penyiku 2: $b = 60\\text{ km}$\n\nLangkah 2: Hitung hipotenusa jarak langsung $c$:\n$$c = \\sqrt{80^2 + 60^2} = \\sqrt{6.400 + 3.600} = \\sqrt{10.000} = 100\\text{ km}$$\nJarak terpendek kapal dari pelabuhan $A$ ke $B$ adalah **100 km**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Teorema Pythagoras",
            "formula": "c^2 = a^2 + b^2 \\iff c = \\sqrt{a^2 + b^2}"
          },
          {
            "label": "Mencari Sisi Tegak",
            "formula": "a = \\sqrt{c^2 - b^2} \\quad \\text{dan} \\quad b = \\sqrt{c^2 - a^2}"
          },
          {
            "label": "Tripel Pythagoras Dasar",
            "formula": "(3, 4, 5), \\; (5, 12, 13), \\; (7, 24, 25), \\; (8, 15, 17)"
          }
        ],
        "misconceptions": [
          "Menjumlahkan kuadrat sisi tanpa memeriksa mana sisi miringnya: $c$ harus selalu merupakan sisi terpanjang di hadapan sudut siku-siku.",
          "Menerapkan rumus Pythagoras pada segitiga sembarang yang tidak memiliki sudut siku-siku."
        ],
        "tutorTip": "Kuasai 4 keluarga Tripel Pythagoras sakti: (3, 4, 5), (5, 12, 13), (7, 24, 25), dan (8, 15, 17) beserta kelipatannya. Soal ujian hampir 90% menggunakan angka-angka ini!"
      },
      "questions": [
        {
          "id": "smp8-b2-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Panjang sisi miring sebuah segitiga siku-siku dengan panjang sisi siku-sikunya 6 cm dan 8 cm adalah...",
          "options": [
            {
              "key": "A",
              "text": "14 cm"
            },
            {
              "key": "B",
              "text": "12 cm"
            },
            {
              "key": "C",
              "text": "9 cm"
            },
            {
              "key": "D",
              "text": "10 cm"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan Teorema Pythagoras untuk mencari panjang sisi miring (hipotenusa): kuadrat sisi miring sama dengan jumlah kuadrat kedua sisi siku-sikunya ($c = \\sqrt{a^2 + b^2}$).",
          "bestSolution": "**Diketahui:**\n- Segitiga siku-siku dengan panjang sisi siku-siku $a = 6\\text{ cm}$ dan $b = 8\\text{ cm}$.\n- Sisi miring (hipotenusa) dimisalkan $c$.\n\n**Ditanya:** Panjang sisi miring segitiga tersebut.\n\n**Langkah Penyelesaian:**\n1. Gunakan Teorema Pythagoras, yaitu kuadrat sisi miring sama dengan jumlah kuadrat kedua sisi siku-sikunya:\n$$c^2 = a^2 + b^2$$\n$$c = \\sqrt{a^2 + b^2}$$\n2. Substitusikan panjang sisi yang diketahui:\n$$c = \\sqrt{6^2 + 8^2}$$\n3. Hitung kuadrat masing-masing sisi, lalu jumlahkan:\n$$6^2 = 36, \\quad 8^2 = 64$$\n$$c = \\sqrt{36 + 64} = \\sqrt{100}$$\n4. Tarik akar kuadratnya:\n$$\\sqrt{100} = 10\\text{ cm}$$\n\n**Jawaban:** Panjang sisi miringnya adalah $10\\text{ cm}$ (Opsi D).",
          "visual": {
            "type": "right-triangle",
            "props": {
              "title": "Segitiga Siku-Siku Standar",
              "caption": "*Mencari panjang hipotenusa dengan Teorema Pythagoras",
              "base": 8,
              "height": 6,
              "baseLabel": "8 cm",
              "heightLabel": "6 cm",
              "hypLabel": "? cm",
              "vertices": {
                "right": "B",
                "top": "A",
                "far": "C"
              }
            }
          }
        },
        {
          "id": "smp8-b2-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Kelompok bilangan berikut yang merupakan tripel Pythagoras adalah...",
          "options": [
            {
              "key": "A",
              "text": "4, 5, 6"
            },
            {
              "key": "B",
              "text": "5, 12, 13"
            },
            {
              "key": "C",
              "text": "6, 8, 12"
            },
            {
              "key": "D",
              "text": "7, 10, 15"
            }
          ],
          "correctAnswer": "B",
          "hint": "Pada setiap pilihan, kuadratkan ketiga bilangan dan periksa apakah jumlah kuadrat dua bilangan yang lebih kecil sama dengan kuadrat bilangan terbesar ($a^2 + b^2 = c^2$).",
          "bestSolution": "**Diketahui:**\n- Empat kelompok bilangan: $4, 5, 6$; $5, 12, 13$; $6, 8, 12$; dan $7, 10, 15$.\n\n**Ditanya:** Kelompok bilangan yang merupakan tripel Pythagoras.\n\n**Langkah Penyelesaian:**\n1. Tiga bilangan $a, b, c$ dengan $c$ terbesar merupakan tripel Pythagoras jika memenuhi $a^2 + b^2 = c^2$.\n2. Uji kelompok $5, 12, 13$:\n$$5^2 + 12^2 = 25 + 144 = 169$$\n$$13^2 = 169$$\nKarena $5^2 + 12^2 = 13^2$, kelompok $5, 12, 13$ memenuhi Teorema Pythagoras.\n3. Periksa kelompok lain sebagai pembanding:\n$$4^2 + 5^2 = 16 + 25 = 41 \\neq 6^2 = 36$$\n$$6^2 + 8^2 = 36 + 64 = 100 \\neq 12^2 = 144$$\n$$7^2 + 10^2 = 49 + 100 = 149 \\neq 15^2 = 225$$\nKetiganya tidak memenuhi.\n\n**Jawaban:** Kelompok yang merupakan tripel Pythagoras adalah $5, 12, 13$ (Opsi B)."
        },
        {
          "id": "smp8-b2-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah tiang pemancar setinggi 24 meter berdiri tegak di atas tanah. Dari puncak tiang diikatkan kawat baja penahan ke tanah yang berjarak 7 meter dari pangkal tiang. Panjang kawat baja yang diperlukan adalah...",
          "options": [
            {
              "key": "A",
              "text": "25 meter"
            },
            {
              "key": "B",
              "text": "31 meter"
            },
            {
              "key": "C",
              "text": "26 meter"
            },
            {
              "key": "D",
              "text": "28 meter"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tiang yang berdiri tegak, jarak mendatar di tanah, dan kawat baja membentuk segitiga siku-siku dengan kawat sebagai sisi miringnya. Gunakan $c = \\sqrt{a^2 + b^2}$.",
          "bestSolution": "**Diketahui:**\n- Tiang berdiri tegak dengan tinggi $a = 24\\text{ meter}$.\n- Jarak titik penambat kawat di tanah dari pangkal tiang: $b = 7\\text{ meter}$.\n- Tiang, tanah, dan kawat membentuk segitiga siku-siku dengan kawat sebagai sisi miring $c$.\n\n**Ditanya:** Panjang kawat baja yang diperlukan.\n\n**Langkah Penyelesaian:**\n1. Gunakan Teorema Pythagoras:\n$$c^2 = a^2 + b^2 \\Rightarrow c = \\sqrt{a^2 + b^2}$$\n2. Substitusikan nilai yang diketahui:\n$$c = \\sqrt{24^2 + 7^2}$$\n3. Hitung kuadrat dan jumlahkannya:\n$$24^2 = 576, \\quad 7^2 = 49$$\n$$c = \\sqrt{576 + 49} = \\sqrt{625}$$\n4. Tarik akar kuadrat:\n$$\\sqrt{625} = 25\\text{ meter}$$\n\n**Jawaban:** Panjang kawat baja yang diperlukan adalah $25\\text{ meter}$ (Opsi A).",
          "visual": {
            "type": "right-triangle",
            "props": {
              "title": "Aplikasi Pythagoras: Kawat Tiang Pemancar",
              "caption": "*Tinggi tiang 24 m dan jarak patok tanah 7 m",
              "base": 7,
              "height": 24,
              "baseLabel": "7 m",
              "heightLabel": "24 m",
              "hypLabel": "Kawat = ? m",
              "vertices": {
                "right": "Pangkal",
                "top": "Puncak",
                "far": "Patok"
              }
            }
          }
        },
        {
          "id": "smp8-b2-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Diketahui segitiga $KLM$ memiliki panjang sisi-sisi berturut-turut 9 cm, 12 cm, dan 16 cm. Berdasarkan besar sudutnya, jenis segitiga $KLM$ tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "Segitiga lancip"
            },
            {
              "key": "B",
              "text": "Segitiga tumpul"
            },
            {
              "key": "C",
              "text": "Segitiga siku-siku"
            },
            {
              "key": "D",
              "text": "Tidak dapat membentuk segitiga"
            }
          ],
          "correctAnswer": "B",
          "hint": "Misalkan sisi terpanjang adalah $c$ dan dua sisi lainnya $a$ serta $b$. Bandingkan nilai $c^2$ dengan $a^2 + b^2$ untuk menentukan jenis segitiga berdasarkan besar sudutnya.",
          "bestSolution": "**Diketahui:**\n- Segitiga $KLM$ dengan panjang sisi $9\\text{ cm}$, $12\\text{ cm}$, dan $16\\text{ cm}$.\n- Sisi terpanjang $c = 16\\text{ cm}$, dua sisi lainnya $a = 9\\text{ cm}$ dan $b = 12\\text{ cm}$.\n\n**Ditanya:** Jenis segitiga $KLM$ berdasarkan besar sudutnya.\n\n**Langkah Penyelesaian:**\n1. Periksa syarat terbentuknya segitiga: jumlah dua sisi terpendek harus lebih besar dari sisi terpanjang.\n$$9 + 12 = 21 > 16$$\nJadi, ketiga sisi memang dapat membentuk segitiga.\n2. Bandingkan kuadrat sisi terpanjang dengan jumlah kuadrat dua sisi lainnya:\n$$c^2 = 16^2 = 256$$\n$$a^2 + b^2 = 9^2 + 12^2 = 81 + 144 = 225$$\n3. Karena $256 > 225$, maka $c^2 > a^2 + b^2$. Sudut di hadapan sisi terpanjang merupakan sudut tumpul (lebih dari $90^\\circ$), sehingga segitiga tersebut adalah segitiga tumpul.\n\n**Jawaban:** Segitiga $KLM$ adalah segitiga tumpul (Opsi B)."
        },
        {
          "id": "smp8-b2-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Diketahui sebuah segitiga siku-siku memiliki panjang sisi siku-siku 9 cm dan 12 cm. Panjang sisi miring (hipotenusa) segitiga tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "13 cm"
            },
            {
              "key": "B",
              "text": "14 cm"
            },
            {
              "key": "C",
              "text": "15 cm"
            },
            {
              "key": "D",
              "text": "16 cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus Pythagoras: $c = \\sqrt{a^2 + b^2}$.",
          "bestSolution": "**Diketahui:**\n- Segitiga siku-siku dengan panjang sisi siku-siku $a = 9\\text{ cm}$ dan $b = 12\\text{ cm}$.\n- Panjang hipotenusa dimisalkan $c$.\n\n**Ditanya:** Panjang sisi miring (hipotenusa) segitiga tersebut.\n\n**Langkah Penyelesaian:**\n1. Gunakan Teorema Pythagoras:\n$$c^2 = a^2 + b^2 \\Rightarrow c = \\sqrt{a^2 + b^2}$$\n2. Substitusikan panjang sisi siku-sikunya:\n$$c = \\sqrt{9^2 + 12^2}$$\n3. Hitung kuadrat dan jumlahkan:\n$$9^2 = 81, \\quad 12^2 = 144$$\n$$c = \\sqrt{81 + 144} = \\sqrt{225}$$\n4. Tarik akar kuadratnya:\n$$\\sqrt{225} = 15\\text{ cm}$$\n\n**Jawaban:** Panjang hipotenusanya adalah $15\\text{ cm}$ (Opsi C).",
          "visual": {
            "type": "right-triangle",
            "props": {
              "title": "Segitiga Siku-Siku (Tripel Pythagoras)",
              "caption": "*Sisi siku-siku 9 cm dan 12 cm",
              "base": 12,
              "height": 9,
              "baseLabel": "12 cm",
              "heightLabel": "9 cm",
              "hypLabel": "? cm",
              "vertices": {
                "right": "Q",
                "top": "P",
                "far": "R"
              }
            }
          }
        },
        {
          "id": "smp8-b2-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Di antara kelompok tiga bilangan berikut, manakah yang merupakan tripel Pythagoras?",
          "options": [
            {
              "key": "A",
              "text": "6, 8, 11"
            },
            {
              "key": "B",
              "text": "9, 12, 16"
            },
            {
              "key": "C",
              "text": "7, 24, 25"
            },
            {
              "key": "D",
              "text": "8, 15, 18"
            }
          ],
          "correctAnswer": "C",
          "hint": "Ujilah apakah kuadrat bilangan terbesar sama dengan jumlah kuadrat dua bilangan lainnya ($a^2 + b^2 = c^2$).",
          "bestSolution": "**Diketahui:**\n- Empat kelompok tiga bilangan: $6, 8, 11$; $9, 12, 16$; $7, 24, 25$; dan $8, 15, 18$.\n\n**Ditanya:** Kelompok yang merupakan tripel Pythagoras.\n\n**Langkah Penyelesaian:**\n1. Suatu kelompok merupakan tripel Pythagoras jika kuadrat bilangan terbesar sama dengan jumlah kuadrat dua bilangan lainnya, yaitu $a^2 + b^2 = c^2$.\n2. Uji kelompok $7, 24, 25$:\n$$7^2 + 24^2 = 49 + 576 = 625$$\n$$25^2 = 625$$\nKarena $7^2 + 24^2 = 25^2$, kelompok ini memenuhi Teorema Pythagoras.\n3. Periksa kelompok lain sebagai pembanding:\n$$6^2 + 8^2 = 36 + 64 = 100 \\neq 11^2 = 121$$\n$$9^2 + 12^2 = 81 + 144 = 225 \\neq 16^2 = 256$$\n$$8^2 + 15^2 = 64 + 225 = 289 \\neq 18^2 = 324$$\nKetiganya tidak memenuhi.\n\n**Jawaban:** Kelompok yang merupakan tripel Pythagoras adalah $7, 24, 25$ (Opsi C)."
        },
        {
          "id": "smp8-b2-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah segitiga memiliki sisi-sisi berukuran 8 cm, 15 cm, dan 17 cm. Jenis segitiga tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "Segitiga siku-siku"
            },
            {
              "key": "B",
              "text": "Segitiga lancip"
            },
            {
              "key": "C",
              "text": "Segitiga tumpul"
            },
            {
              "key": "D",
              "text": "Tidak dapat membentuk segitiga"
            }
          ],
          "correctAnswer": "A",
          "hint": "Bandingkan kuadrat sisi terpanjang dengan jumlah kuadrat kedua sisi lainnya.",
          "bestSolution": "**Diketahui:**\n- Segitiga dengan panjang sisi $8\\text{ cm}$, $15\\text{ cm}$, dan $17\\text{ cm}$.\n- Sisi terpanjang $c = 17\\text{ cm}$, dua sisi lainnya $a = 8\\text{ cm}$ dan $b = 15\\text{ cm}$.\n\n**Ditanya:** Jenis segitiga tersebut berdasarkan besar sudutnya.\n\n**Langkah Penyelesaian:**\n1. Hitung kuadrat sisi terpanjang:\n$$c^2 = 17^2 = 289$$\n2. Hitung jumlah kuadrat dua sisi lainnya:\n$$a^2 + b^2 = 8^2 + 15^2 = 64 + 225 = 289$$\n3. Bandingkan hasilnya:\n$$c^2 = a^2 + b^2 = 289$$\nKarena kuadrat sisi terpanjang sama dengan jumlah kuadrat dua sisi lainnya, segitiga tersebut merupakan segitiga siku-siku dengan sudut siku-siku di hadapan sisi $17\\text{ cm}$.\n\n**Jawaban:** Segitiga tersebut adalah segitiga siku-siku (Opsi A)."
        },
        {
          "id": "smp8-b2-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah tangga dengan panjang 10 meter disandarkan pada dinding tembok. Jika jarak ujung bawah tangga ke dinding adalah 6 meter, tinggi dinding yang dicapai tangga adalah...",
          "options": [
            {
              "key": "A",
              "text": "7 meter"
            },
            {
              "key": "B",
              "text": "9 meter"
            },
            {
              "key": "C",
              "text": "8,5 meter"
            },
            {
              "key": "D",
              "text": "8 meter"
            }
          ],
          "correctAnswer": "D",
          "hint": "Dinding, permukaan tanah, dan tangga membentuk segitiga siku-siku dengan panjang tangga sebagai sisi miring ($c$). Gunakan $t = \\sqrt{c^2 - a^2}$.",
          "bestSolution": "**Diketahui:**\n- Panjang tangga (sisi miring): $c = 10\\text{ meter}$.\n- Jarak ujung bawah tangga ke dinding: $a = 6\\text{ meter}$.\n- Dinding, tanah, dan tangga membentuk segitiga siku-siku; tinggi yang dicapai adalah sisi tegak $t$.\n\n**Ditanya:** Tinggi dinding yang dicapai tangga.\n\n**Langkah Penyelesaian:**\n1. Gunakan Teorema Pythagoras untuk mencari sisi tegak:\n$$c^2 = a^2 + t^2 \\Rightarrow t = \\sqrt{c^2 - a^2}$$\n2. Substitusikan nilai yang diketahui:\n$$t = \\sqrt{10^2 - 6^2}$$\n3. Hitung kuadrat dan selisihnya:\n$$10^2 = 100, \\quad 6^2 = 36$$\n$$t = \\sqrt{100 - 36} = \\sqrt{64}$$\n4. Tarik akar kuadratnya:\n$$t = 8\\text{ meter}$$\n\n**Jawaban:** Tinggi dinding yang dicapai tangga adalah $8\\text{ meter}$ (Opsi D).",
          "visual": {
            "type": "right-triangle",
            "props": {
              "title": "Aplikasi Pythagoras: Tangga pada Dinding",
              "caption": "*Panjang tangga 10 m disandarkan 6 m dari dinding tembok",
              "base": 6,
              "height": 8,
              "baseLabel": "Alas = 6 m",
              "heightLabel": "Tinggi ? m",
              "hypLabel": "Tangga = 10 m",
              "vertices": {
                "right": "Tembok",
                "top": "Atas",
                "far": "Kaki"
              }
            }
          }
        },
        {
          "id": "smp8-b2-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pada segitiga siku-siku sama kaki dengan sudut $45^\\circ - 45^\\circ - 90^\\circ$, jika panjang sisi siku-sikunya 6 cm, maka panjang sisi miringnya adalah...",
          "options": [
            {
              "key": "A",
              "text": "12 cm"
            },
            {
              "key": "B",
              "text": "$6\\sqrt{3}$ cm"
            },
            {
              "key": "C",
              "text": "8 cm"
            },
            {
              "key": "D",
              "text": "$6\\sqrt{2}$ cm"
            }
          ],
          "correctAnswer": "D",
          "hint": "Perbandingan sisi pada segitiga siku-siku sama kaki adalah $1 : 1 : \\sqrt{2}$.",
          "bestSolution": "**Diketahui:**\n- Segitiga siku-siku sama kaki dengan sudut $45^\\circ - 45^\\circ - 90^\\circ$.\n- Panjang kedua sisi siku-siku sama, yaitu $6\\text{ cm}$.\n- Perbandingan sisi pada segitiga $45^\\circ - 45^\\circ - 90^\\circ$ adalah $1 : 1 : \\sqrt{2}$.\n\n**Ditanya:** Panjang sisi miring segitiga tersebut.\n\n**Langkah Penyelesaian:**\n1. Misalkan panjang sisi miring adalah $c$. Dengan Teorema Pythagoras:\n$$c^2 = 6^2 + 6^2 = 36 + 36 = 72$$\n2. Sederhanakan akar kuadratnya:\n$$c = \\sqrt{72} = \\sqrt{36 \\times 2} = 6\\sqrt{2}\\text{ cm}$$\n3. Cara cepat dengan perbandingan sisi: jika sisi siku-sikunya $s$, maka sisi miringnya $s\\sqrt{2}$:\n$$c = 6\\sqrt{2}\\text{ cm}$$\n\n**Jawaban:** Panjang sisi miringnya adalah $6\\sqrt{2}\\text{ cm}$ (Opsi D).",
          "visual": {
            "type": "right-triangle",
            "props": {
              "title": "Segitiga Siku-Siku Sama Kaki (45° - 45° - 90°)",
              "caption": "*Kedua sisi tegak sama panjang (6 cm)",
              "base": 6,
              "height": 6,
              "baseLabel": "6 cm",
              "heightLabel": "6 cm",
              "hypLabel": "? cm",
              "vertices": {
                "right": "C",
                "top": "A",
                "far": "B"
              }
            }
          }
        },
        {
          "id": "smp8-b2-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pada segitiga siku-siku dengan sudut $30^\\circ - 60^\\circ - 90^\\circ$, jika panjang sisi di depan sudut $30^\\circ$ adalah 5 cm, maka panjang hipotenusanya adalah...",
          "options": [
            {
              "key": "A",
              "text": "$5\\sqrt{3}$ cm"
            },
            {
              "key": "B",
              "text": "15 cm"
            },
            {
              "key": "C",
              "text": "10 cm"
            },
            {
              "key": "D",
              "text": "$10\\sqrt{3}$ cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Perbandingan sisi di depan sudut $30^\\circ : 60^\\circ : 90^\\circ$ adalah $1 : \\sqrt{3} : 2$.",
          "bestSolution": "**Diketahui:**\n- Segitiga siku-siku dengan sudut $30^\\circ - 60^\\circ - 90^\\circ$.\n- Panjang sisi di depan sudut $30^\\circ$: $5\\text{ cm}$.\n- Perbandingan sisi di depan sudut $30^\\circ : 60^\\circ : 90^\\circ$ adalah $1 : \\sqrt{3} : 2$.\n\n**Ditanya:** Panjang hipotenusa segitiga tersebut.\n\n**Langkah Penyelesaian:**\n1. Pada segitiga $30^\\circ - 60^\\circ - 90^\\circ$, sisi di depan sudut $30^\\circ$ adalah sisi terpendek yang bersesuaian dengan angka perbandingan $1$.\n2. Sisi miring (hipotenusa) berada di depan sudut $90^\\circ$ dengan angka perbandingan $2$, sehingga panjangnya dua kali sisi di depan sudut $30^\\circ$:\n$$\\text{hipotenusa} = 2 \\times 5\\text{ cm}$$\n3. Hitung hasilnya:\n$$\\text{hipotenusa} = 10\\text{ cm}$$\nSisi di depan sudut $60^\\circ$ sebagai pemeriksaan adalah $5\\sqrt{3}\\text{ cm}$.\n\n**Jawaban:** Panjang hipotenusanya adalah $10\\text{ cm}$ (Opsi C).",
          "visual": {
            "type": "right-triangle",
            "props": {
              "title": "Segitiga Istimewa (30° - 60° - 90°)",
              "caption": "*Sisi di depan sudut 30° berukuran 5 cm",
              "base": 8.66,
              "height": 5,
              "baseLabel": "Alas",
              "heightLabel": "5 cm",
              "hypLabel": "Hipotenusa = ? cm",
              "vertices": {
                "right": "C",
                "top": "A",
                "far": "B"
              }
            }
          }
        },
        {
          "id": "smp8-b2-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Panjang diagonal suatu persegi panjang yang berukuran $16\\text{ cm} \\times 12\\text{ cm}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "20 cm"
            },
            {
              "key": "B",
              "text": "18 cm"
            },
            {
              "key": "C",
              "text": "24 cm"
            },
            {
              "key": "D",
              "text": "22 cm"
            }
          ],
          "correctAnswer": "A",
          "hint": "Diagonal persegi panjang membagi persegi panjang menjadi dua segitiga siku-siku: $d = \\sqrt{p^2 + l^2}$.",
          "bestSolution": "**Diketahui:**\n- Persegi panjang berukuran panjang $p = 16\\text{ cm}$ dan lebar $l = 12\\text{ cm}$.\n- Diagonal persegi panjang membentuk segitiga siku-siku dengan panjang dan lebar sebagai sisi siku-sikunya.\n\n**Ditanya:** Panjang diagonal persegi panjang.\n\n**Langkah Penyelesaian:**\n1. Gunakan Teorema Pythagoras untuk diagonal $d$:\n$$d^2 = p^2 + l^2 \\Rightarrow d = \\sqrt{p^2 + l^2}$$\n2. Substitusikan panjang dan lebar:\n$$d = \\sqrt{16^2 + 12^2}$$\n3. Hitung kuadrat dan jumlahkannya:\n$$16^2 = 256, \\quad 12^2 = 144$$\n$$d = \\sqrt{256 + 144} = \\sqrt{400}$$\n4. Tarik akar kuadratnya:\n$$d = 20\\text{ cm}$$\n\n**Jawaban:** Panjang diagonalnya adalah $20\\text{ cm}$ (Opsi A).",
          "visual": {
            "type": "quadrilateral",
            "props": {
              "title": "Diagonal Persegi Panjang",
              "caption": "*Panjang 16 cm dan lebar 12 cm",
              "type": "rectangle",
              "dimA": "16 cm",
              "dimB": "12 cm",
              "targetBadge": "Diagonal = ? cm"
            }
          }
        },
        {
          "id": "smp8-b2-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah kapal berlayar dari pelabuhan ke arah utara sejauh 24 km, kemudian berbelok ke arah timur sejauh 10 km. Jarak terdekat kapal dari titik awal pelabuhan adalah...",
          "options": [
            {
              "key": "A",
              "text": "28 km"
            },
            {
              "key": "B",
              "text": "26 km"
            },
            {
              "key": "C",
              "text": "34 km"
            },
            {
              "key": "D",
              "text": "25 km"
            }
          ],
          "correctAnswer": "B",
          "hint": "Arah utara dan timur saling tegak lurus ($90^\\circ$), sehingga lintasan kapal membentuk dua sisi siku-siku dan jarak terdekatnya adalah hipotenusa ($s = \\sqrt{a^2 + b^2}$).",
          "bestSolution": "**Diketahui:**\n- Kapal berlayar ke utara sejauh $a = 24\\text{ km}$.\n- Kemudian berbelok ke timur sejauh $b = 10\\text{ km}$.\n- Arah utara dan timur saling tegak lurus, sehingga lintasan membentuk dua sisi siku-siku; jarak terdekat dari titik awal adalah hipotenusa $s$.\n\n**Ditanya:** Jarak terdekat kapal dari titik awal pelabuhan.\n\n**Langkah Penyelesaian:**\n1. Gunakan Teorema Pythagoras:\n$$s^2 = a^2 + b^2 \\Rightarrow s = \\sqrt{a^2 + b^2}$$\n2. Substitusikan jarak yang ditempuh:\n$$s = \\sqrt{24^2 + 10^2}$$\n3. Hitung kuadrat dan jumlahkannya:\n$$24^2 = 576, \\quad 10^2 = 100$$\n$$s = \\sqrt{576 + 100} = \\sqrt{676}$$\n4. Tarik akar kuadratnya:\n$$s = 26\\text{ km}$$\n\n**Jawaban:** Jarak terdekatnya adalah $26\\text{ km}$ (Opsi B).",
          "visual": {
            "type": "right-triangle",
            "props": {
              "title": "Lintasan Pelayaran Kapal Laut",
              "caption": "*Kapal berlayar 24 km ke Utara, lalu 10 km ke Timur",
              "base": 10,
              "height": 24,
              "baseLabel": "Timur 10 km",
              "heightLabel": "Utara 24 km",
              "hypLabel": "Jarak Terdekat = ? km",
              "vertices": {
                "right": "Belokan",
                "top": "Pelabuhan",
                "far": "Tujuan"
              }
            }
          }
        },
        {
          "id": "smp8-b2-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jarak antara titik $P(2, 3)$ dan titik $Q(6, 6)$ pada bidang koordinat Kartesius adalah...",
          "options": [
            {
              "key": "A",
              "text": "5 satuan"
            },
            {
              "key": "B",
              "text": "6 satuan"
            },
            {
              "key": "C",
              "text": "7 satuan"
            },
            {
              "key": "D",
              "text": "4 satuan"
            }
          ],
          "correctAnswer": "A",
          "hint": "Rumus jarak dua titik: $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.",
          "bestSolution": "**Diketahui:**\n- Titik $P(2, 3)$ dan titik $Q(6, 6)$ pada bidang koordinat Kartesius.\n- $(x_1, y_1) = (2, 3)$ dan $(x_2, y_2) = (6, 6)$.\n\n**Ditanya:** Jarak antara titik $P$ dan titik $Q$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus jarak dua titik:\n$$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$\n2. Substitusikan koordinat kedua titik:\n$$d = \\sqrt{(6 - 2)^2 + (6 - 3)^2}$$\n3. Hitung selisih koordinat dan kuadratnya:\n$$6 - 2 = 4, \\quad 6 - 3 = 3$$\n$$d = \\sqrt{4^2 + 3^2} = \\sqrt{16 + 9}$$\n4. Jumlahkan lalu tarik akar kuadratnya:\n$$d = \\sqrt{25} = 5\\text{ satuan}$$\n\n**Jawaban:** Jarak antara titik $P$ dan $Q$ adalah $5\\text{ satuan}$ (Opsi A)."
        },
        {
          "id": "smp8-b2-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Panjang diagonal sebuah persegi adalah $10\\text{ cm}$. Luas persegi tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "$100\\text{ cm}^2$"
            },
            {
              "key": "B",
              "text": "$25\\text{ cm}^2$"
            },
            {
              "key": "C",
              "text": "$50\\text{ cm}^2$"
            },
            {
              "key": "D",
              "text": "$75\\text{ cm}^2$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Rumus luas persegi dengan diagonal $d$ adalah $L = \\frac{1}{2} d^2$.",
          "bestSolution": "**Diketahui:**\n- Sebuah persegi memiliki panjang diagonal $d = 10\\text{ cm}$.\n\n**Ditanya:** Luas persegi tersebut.\n\n**Langkah Penyelesaian:**\n1. Misalkan panjang sisi persegi adalah $s$. Diagonal persegi membagi persegi menjadi dua segitiga siku-siku sama kaki, sehingga berlaku:\n$$d^2 = s^2 + s^2 = 2s^2$$\n2. Substitusikan $d = 10\\text{ cm}$:\n$$10^2 = 2s^2 \\Rightarrow 100 = 2s^2 \\Rightarrow s^2 = \\frac{100}{2} = 50$$\n3. Karena luas persegi $L = s^2$, maka:\n$$L = 50\\text{ cm}^2$$\nCara lain: $L = \\frac{1}{2} d^2 = \\frac{1}{2} \\times 10^2 = \\frac{1}{2} \\times 100 = 50\\text{ cm}^2$.\n\n**Jawaban:** Luas persegi tersebut adalah $50\\text{ cm}^2$ (Opsi C)."
        },
        {
          "id": "smp8-b2-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah layang-layang terbang dengan panjang tali 25 meter. Jika jarak mendatar anak yang memegang tali ke titik tepat di bawah layang-layang adalah 15 meter, tinggi layang-layang dari tanah (abaikan tinggi anak) adalah...",
          "options": [
            {
              "key": "A",
              "text": "18 meter"
            },
            {
              "key": "B",
              "text": "22 meter"
            },
            {
              "key": "C",
              "text": "19 meter"
            },
            {
              "key": "D",
              "text": "20 meter"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tinggi layang-layang adalah salah satu sisi tegak segitiga siku-siku dengan panjang tali sebagai hipotenusa ($c$). Gunakan $t = \\sqrt{c^2 - a^2}$.",
          "bestSolution": "**Diketahui:**\n- Panjang tali layang-layang (sisi miring): $c = 25\\text{ meter}$.\n- Jarak mendatar dari pemegang tali ke titik tepat di bawah layang-layang: $a = 15\\text{ meter}$.\n- Tinggi layang-layang adalah sisi tegak $t$ pada segitiga siku-siku tersebut (tinggi anak diabaikan).\n\n**Ditanya:** Tinggi layang-layang dari tanah.\n\n**Langkah Penyelesaian:**\n1. Gunakan Teorema Pythagoras:\n$$c^2 = a^2 + t^2 \\Rightarrow t = \\sqrt{c^2 - a^2}$$\n2. Substitusikan nilai yang diketahui:\n$$t = \\sqrt{25^2 - 15^2}$$\n3. Hitung kuadrat dan selisihnya:\n$$25^2 = 625, \\quad 15^2 = 225$$\n$$t = \\sqrt{625 - 225} = \\sqrt{400}$$\n4. Tarik akar kuadratnya:\n$$t = 20\\text{ meter}$$\n\n**Jawaban:** Tinggi layang-layang dari tanah adalah $20\\text{ meter}$ (Opsi D).",
          "visual": {
            "type": "right-triangle",
            "props": {
              "title": "Tali Layang-Layang di Udara",
              "caption": "*Panjang tali 25 m dan jarak mendatar 15 m",
              "base": 15,
              "height": 20,
              "baseLabel": "Mendatar 15 m",
              "heightLabel": "Tinggi ? m",
              "hypLabel": "Tali = 25 m",
              "vertices": {
                "right": "Bawah",
                "top": "Layang-layang",
                "far": "Anak"
              }
            }
          }
        },
        {
          "id": "smp8-b2-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah balok berukuran panjang 12 cm, lebar 4 cm, dan tinggi 3 cm. Panjang diagonal ruang balok tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "13 cm"
            },
            {
              "key": "B",
              "text": "15 cm"
            },
            {
              "key": "C",
              "text": "14 cm"
            },
            {
              "key": "D",
              "text": "$12\\sqrt{2}$ cm"
            }
          ],
          "correctAnswer": "A",
          "hint": "Rumus diagonal ruang balok: $d = \\sqrt{p^2 + l^2 + t^2}$.",
          "bestSolution": "**Diketahui:**\n- Balok berukuran panjang $p = 12\\text{ cm}$, lebar $l = 4\\text{ cm}$, dan tinggi $t = 3\\text{ cm}$.\n- Rumus panjang diagonal ruang balok: $d = \\sqrt{p^2 + l^2 + t^2}$.\n\n**Ditanya:** Panjang diagonal ruang balok tersebut.\n\n**Langkah Penyelesaian:**\n1. Substitusikan ukuran balok ke dalam rumus diagonal ruang:\n$$d = \\sqrt{12^2 + 4^2 + 3^2}$$\n2. Hitung kuadrat masing-masing ukuran:\n$$12^2 = 144, \\quad 4^2 = 16, \\quad 3^2 = 9$$\n3. Jumlahkan ketiga kuadrat tersebut:\n$$d = \\sqrt{144 + 16 + 9} = \\sqrt{169}$$\n4. Tarik akar kuadratnya:\n$$d = 13\\text{ cm}$$\n\n**Jawaban:** Panjang diagonal ruang balok adalah $13\\text{ cm}$ (Opsi A)."
        },
        {
          "id": "smp8-b2-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Keliling sebuah belah ketupat adalah 52 cm. Jika panjang salah satu diagonalnya 24 cm, luas belah ketupat tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "$240\\text{ cm}^2$"
            },
            {
              "key": "B",
              "text": "$120\\text{ cm}^2$"
            },
            {
              "key": "C",
              "text": "$144\\text{ cm}^2$"
            },
            {
              "key": "D",
              "text": "$156\\text{ cm}^2$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Cari panjang sisi belah ketupat dengan membagi keliling oleh 4, gunakan setengah diagonal yang diketahui untuk mencari setengah diagonal lainnya lewat teorema Pythagoras, lalu hitung luasnya.",
          "bestSolution": "**Diketahui:**\n- Keliling belah ketupat: $52\\text{ cm}$.\n- Panjang salah satu diagonal: $d_1 = 24\\text{ cm}$.\n- Diagonal-diagonal belah ketupat saling berpotongan tegak lurus dan saling membagi dua sama panjang.\n\n**Ditanya:** Luas belah ketupat tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung panjang sisi belah ketupat dari kelilingnya:\n$$s = \\frac{52}{4} = 13\\text{ cm}$$\n2. Panjang setengah diagonal pertama:\n$$\\frac{d_1}{2} = \\frac{24}{2} = 12\\text{ cm}$$\n3. Gunakan Teorema Pythagoras pada salah satu segitiga siku-siku di dalam belah ketupat untuk mencari setengah diagonal kedua:\n$$\\left(\\frac{d_2}{2}\\right)^2 = s^2 - \\left(\\frac{d_1}{2}\\right)^2 = 13^2 - 12^2$$\n$$\\frac{d_2}{2} = \\sqrt{169 - 144} = \\sqrt{25} = 5\\text{ cm}$$\n4. Panjang diagonal kedua:\n$$d_2 = 2 \\times 5 = 10\\text{ cm}$$\n5. Hitung luas belah ketupat:\n$$L = \\frac{1}{2} \\times d_1 \\times d_2 = \\frac{1}{2} \\times 24 \\times 10 = 120\\text{ cm}^2$$\n\n**Jawaban:** Luas belah ketupat tersebut adalah $120\\text{ cm}^2$ (Opsi B)."
        },
        {
          "id": "smp8-b2-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Diberikan segitiga dengan panjang sisi masing-masing 10 cm, 24 cm, dan 25 cm. Jenis segitiga tersebut berdasarkan besar sudutnya adalah...",
          "options": [
            {
              "key": "A",
              "text": "Segitiga tumpul"
            },
            {
              "key": "B",
              "text": "Segitiga lancip"
            },
            {
              "key": "C",
              "text": "Segitiga siku-siku"
            },
            {
              "key": "D",
              "text": "Tidak dapat membentuk segitiga"
            }
          ],
          "correctAnswer": "B",
          "hint": "Bandingkan kuadrat sisi terpanjang $c^2$ dengan jumlah kuadrat dua sisi lainnya $a^2 + b^2$ untuk menentukan sifat sudut terbesarnya.",
          "bestSolution": "**Diketahui:**\n- Segitiga dengan panjang sisi $10\\text{ cm}$, $24\\text{ cm}$, dan $25\\text{ cm}$.\n- Sisi terpanjang $c = 25\\text{ cm}$, dua sisi lainnya $a = 10\\text{ cm}$ dan $b = 24\\text{ cm}$.\n\n**Ditanya:** Jenis segitiga tersebut berdasarkan besar sudutnya.\n\n**Langkah Penyelesaian:**\n1. Hitung kuadrat sisi terpanjang:\n$$c^2 = 25^2 = 625$$\n2. Hitung jumlah kuadrat dua sisi lainnya:\n$$a^2 + b^2 = 10^2 + 24^2 = 100 + 576 = 676$$\n3. Bandingkan kedua hasil:\n$$625 < 676 \\Rightarrow c^2 < a^2 + b^2$$\nKarena kuadrat sisi terpanjang lebih kecil daripada jumlah kuadrat dua sisi lainnya, sudut terbesarnya lancip (kurang dari $90^\\circ$).\n\n**Jawaban:** Segitiga tersebut adalah segitiga lancip (Opsi B)."
        },
        {
          "id": "smp8-b2-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pada trapesium sama kaki $ABCD$, panjang sisi sejajar $AB = 22\\text{ cm}$ dan $CD = 10\\text{ cm}$. Jika panjang sisi miringnya $10\\text{ cm}$, maka luas trapesium tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "$160\\text{ cm}^2$"
            },
            {
              "key": "B",
              "text": "$96\\text{ cm}^2$"
            },
            {
              "key": "C",
              "text": "$140\\text{ cm}^2$"
            },
            {
              "key": "D",
              "text": "$128\\text{ cm}^2$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Cari tinggi trapesium dengan Pythagoras pada salah satu segitiga di sisi samping.",
          "bestSolution": "**Diketahui:**\n- Trapesium sama kaki $ABCD$ dengan sisi sejajar $AB = 22\\text{ cm}$ dan $CD = 10\\text{ cm}$.\n- Panjang sisi miring (kaki trapesium): $10\\text{ cm}$.\n\n**Ditanya:** Luas trapesium tersebut.\n\n**Langkah Penyelesaian:**\n1. Tarik tinggi dari ujung sisi atas ke sisi bawah. Selisih panjang sisi sejajar dibagi dua menjadi proyeksi alas segitiga siku-siku di samping:\n$$\\text{proyeksi} = \\frac{AB - CD}{2} = \\frac{22 - 10}{2} = \\frac{12}{2} = 6\\text{ cm}$$\n2. Cari tinggi trapesium dengan Teorema Pythagoras pada segitiga siku-siku yang terbentuk (sisi miring $10\\text{ cm}$, alas $6\\text{ cm}$):\n$$t = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8\\text{ cm}$$\n3. Hitung luas trapesium:\n$$L = \\frac{AB + CD}{2} \\times t = \\frac{22 + 10}{2} \\times 8$$\n$$L = \\frac{32}{2} \\times 8 = 16 \\times 8 = 128\\text{ cm}^2$$\n\n**Jawaban:** Luas trapesium tersebut adalah $128\\text{ cm}^2$ (Opsi D).",
          "visual": {
            "type": "quadrilateral",
            "props": {
              "title": "Trapesium Sama Kaki ABCD",
              "caption": "*Sisi sejajar 10 cm dan 22 cm, panjang sisi miring 10 cm",
              "type": "trapezoid",
              "dimA": "10 cm",
              "dimB": "22 cm",
              "dimT": "? cm",
              "targetBadge": "Luas = ? cm²"
            }
          }
        },
        {
          "id": "smp8-b2-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua tiang berdiri tegak di atas tanah datar dengan jarak antartiang 12 meter. Tinggi tiang pertama 14 meter dan tiang kedua 9 meter. Panjang kawat penghubung kedua ujung tiang atas adalah...",
          "options": [
            {
              "key": "A",
              "text": "15 meter"
            },
            {
              "key": "B",
              "text": "14 meter"
            },
            {
              "key": "C",
              "text": "13 meter"
            },
            {
              "key": "D",
              "text": "12,5 meter"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tarik garis horizontal dari puncak tiang yang lebih pendek secara horizontal ke tiang yang lebih tinggi untuk membentuk segitiga siku-siku dengan alas sama dengan jarak antartiang dan tinggi sama dengan selisih tinggi kedua tiang.",
          "bestSolution": "**Diketahui:**\n- Jarak antartiang: $12\\text{ meter}$.\n- Tinggi tiang pertama: $14\\text{ meter}$.\n- Tinggi tiang kedua: $9\\text{ meter}$.\n- Tarik garis horizontal dari puncak tiang yang lebih pendek ke tiang yang lebih tinggi, sehingga terbentuk segitiga siku-siku dengan alas $12\\text{ meter}$ dan tinggi selisih tinggi kedua tiang.\n\n**Ditanya:** Panjang kawat penghubung kedua ujung tiang atas.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih tinggi kedua tiang:\n$$\\Delta t = 14 - 9 = 5\\text{ meter}$$\n2. Panjang kawat adalah sisi miring segitiga siku-siku dengan sisi tegak $5\\text{ meter}$ dan sisi mendatar $12\\text{ meter}$:\n$$k = \\sqrt{12^2 + (14 - 9)^2}$$\n3. Hitung kuadrat dan jumlahkannya:\n$$k = \\sqrt{144 + 5^2} = \\sqrt{144 + 25} = \\sqrt{169}$$\n4. Tarik akar kuadratnya:\n$$k = 13\\text{ meter}$$\n\n**Jawaban:** Panjang kawat penghubung adalah $13\\text{ meter}$ (Opsi C)."
        }
      ]
    },
    {
      "id": "smp8-bab3-persamaan-pertidaksamaan-linear",
      "title": "Bab 3: Persamaan Linier dan Pertidaksamaan Linier Satu Variabel",
      "summary": {
        "overview": "Pernahkah kalian menaiki lift di sebuah gedung bertingkat dan melihat tulisan peringatan: 'Kapasitas maksimum 8 orang atau tidak melebihi 600 kg'? Mengapa batas tersebut tidak ditulis dengan tanda sama dengan, melainkan tanda batas tidak melebihi? Begitu pula dalam kehidupan sehari-hari, batas kecepatan laju kendaraan di jalan tol minimal 60 km/jam dan maksimal 100 km/jam, atau batas nilai kelulusan ujian matematika yang harus sekurang-kurangnya bernilai 75.\n\nDalam matematika aljabar, kalimat terbuka yang menyatakan hubungan kesamaan disebut Persamaan Linear Satu Variabel (PLSV). Sementara itu, kalimat terbuka yang menyatakan hubungan ketidaksamaan menggunakan tanda $<, \\le, >, \\ge$ disebut Pertidaksamaan Linear Satu Variabel (PtLSV). Keduanya merupakan alat analisis paling dasar untuk memecahkan problem neraca timbangan, pembagian biaya sewa, hingga penentuan syarat kelayakan operasional teknis.\n\nBab ini menuntun siswa memahami konsep kalimat tertutup (pernyataan) dan kalimat terbuka, menemukan penyelesaian PLSV menggunakan sifat kesetaraan (menambah, mengurang, mengali, atau membagi kedua ruas dengan bilangan yang sama), serta memahami sifat unik pembalikan tanda ketidaksamaan pada PtLSV saat kedua ruas dikalikan atau dibagi dengan bilangan negatif.",
        "coreConcepts": [
          "Konsep PLSV: Kalimat terbuka yang dihubungkan tanda sama dengan ($=$) dan hanya memuat satu variabel dengan pangkat tertinggi satu. Bentuk umum: $ax + b = c$ ($a \\neq 0$).",
          "Sifat Kesetaraan Persamaan: Nilai persamaan tidak berubah jika kedua ruas ditambah, dikurangi, dikalikan, atau dibagi dengan bilangan yang sama (bukan nol).",
          "Konsep PtLSV: Kalimat terbuka yang dihubungkan tanda ketidaksamaan ($<, \\le, >, \\ge$) dan memuat satu variabel berpangkat satu. Bentuk umum: $ax + b < c$.",
          "Sifat Khusus Pembalikan Tanda PtLSV: Tanda ketidaksamaan HARUS DIBALIK arahnya (misalnya $<$ menjadi $>$, atau $\\le$ menjadi $\\ge$) apabila kedua ruas dikalikan atau dibagi dengan bilangan real NEGATIF.",
          "Penyajian Himpunan Penyelesaian: Solusi pertidaksamaan dapat disajikan dalam bentuk notasi himpunan matematika atau visualisasi garis bilangan."
        ],
        "workedExamples": [
          {
            "title": "Menyelesaikan PLSV dengan Tanda Kurung",
            "problem": "Tentukan nilai variabel $x$ yang memenuhi persamaan: $3(2x - 4) = 4x + 6$.",
            "solution": "Langkah 1: Jabarkan tanda kurung dengan sifat distributif:\n$$6x - 12 = 4x + 6$$\n\nLangkah 2: Kumpulkan suku bervariabel $x$ di ruas kiri dan konstanta di ruas kanan:\n$$6x - 4x = 6 + 12$$\n$$2x = 18$$\n\nLangkah 3: Bagi kedua ruas dengan koefisien 2:\n$$x = \\frac{18}{2} = 9$$\nNilai penyelesaiannya adalah **$x = 9$**."
          },
          {
            "title": "Menyelesaikan PtLSV dengan Pembalikan Tanda",
            "problem": "Tentukan himpunan penyelesaian dari pertidaksamaan: $5 - 3x \\le 17$ untuk $x$ bilangan bulat.",
            "solution": "Langkah 1: Kurangkan kedua ruas dengan 5:\n$$-3x \\le 17 - 5$$\n$$-3x \\le 12$$\n\nLangkah 2: Bagi kedua ruas dengan bilangan negatif $-3$ dan BALIKKAN tanda ketidaksamaan dari $\\le$ menjadi $\\ge$:\n$$x \\ge \\frac{12}{-3}$$\n$$x \\ge -4$$\nJadi, himpunan penyelesaiannya untuk $x$ bilangan bulat adalah **$\\{-4, -3, -2, -1, 0, 1, 2, \\dots\\}$**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Bentuk Baku PLSV",
            "formula": "ax + b = c \\implies x = \\frac{c - b}{a}"
          },
          {
            "label": "Pembalikan Tanda PtLSV",
            "formula": "-ax < b \\iff x > -\\frac{b}{a} \\quad (a > 0)"
          }
        ],
        "misconceptions": [
          "Lupa membalik tanda ketidaksamaan saat membagi atau mengalikan kedua ruas dengan bilangan negatif pada PtLSV.",
          "Salah dalam tanda operasi saat memindahkan suku antar-ruas (lupa mengubah tanda plus menjadi minus atau sebaliknya)."
        ],
        "tutorTip": "Hati-hati: Setiap kali kamu membagi atau mengalikan kedua ruas dengan angka MINUS pada pertidaksamaan, tanda pertidaksamaan WAJIB diputar arahnya!"
      },
      "questions": [
        {
          "id": "smp8-b3-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Penyelesaian dari persamaan linear $5x - 7 = 18$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$x = 4$"
            },
            {
              "key": "B",
              "text": "$x = 6$"
            },
            {
              "key": "C",
              "text": "$x = 3$"
            },
            {
              "key": "D",
              "text": "$x = 5$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Pindahkan konstanta ke ruas kanan dengan operasi invers, lalu bagi kedua ruas dengan koefisien $x$.",
          "bestSolution": "**Diketahui:**\n- Persamaan linear satu variabel: $5x - 7 = 18$.\n\n**Ditanya:** Penyelesaian (nilai $x$) dari persamaan tersebut.\n\n**Langkah Penyelesaian:**\n1. Tambahkan $7$ pada kedua ruas untuk memindahkan konstanta ke ruas kanan:\n$$5x - 7 + 7 = 18 + 7$$\n$$5x = 25$$\n2. Bagi kedua ruas dengan koefisien $x$, yaitu $5$:\n$$x = \\frac{25}{5}$$\n$$x = 5$$\n3. Periksa dengan substitusi: $5(5) - 7 = 25 - 7 = 18$, sesuai dengan ruas kanan.\n\n**Jawaban:** Penyelesaiannya adalah $x = 5$ (Opsi D)."
        },
        {
          "id": "smp8-b3-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Himpunan penyelesaian dari pertidaksamaan $2x + 3 < 11$ untuk $x$ bilangan bulat positif adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\{1, 2, 3, 4\\}$"
            },
            {
              "key": "B",
              "text": "$\\{0, 1, 2, 3\\}$"
            },
            {
              "key": "C",
              "text": "$\\{2, 3\\}$"
            },
            {
              "key": "D",
              "text": "$\\{1, 2, 3\\}$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Selesaikan pertidaksamaan seperti persamaan biasa (ingat aturan tanda jika dikali/dibagi bilangan negatif), lalu tentukan anggota yang memenuhi syarat bilangan bulat positif.",
          "bestSolution": "**Diketahui:**\n- Pertidaksamaan: $2x + 3 < 11$.\n- $x$ adalah bilangan bulat positif.\n\n**Ditanya:** Himpunan penyelesaian pertidaksamaan tersebut.\n\n**Langkah Penyelesaian:**\n1. Kurangkan $3$ pada kedua ruas:\n$$2x + 3 - 3 < 11 - 3$$\n$$2x < 8$$\n2. Bagi kedua ruas dengan $2$ (bilangan positif, sehingga tanda pertidaksamaan tidak berubah):\n$$x < \\frac{8}{2}$$\n$$x < 4$$\n3. Bilangan bulat positif yang kurang dari $4$ adalah $1, 2,$ dan $3$ (bilangan $0$ bukan bilangan positif dan $4$ tidak memenuhi karena harus kurang dari $4$).\n\n**Jawaban:** Himpunan penyelesaiannya adalah $\\{1, 2, 3\\}$ (Opsi D)."
        },
        {
          "id": "smp8-b3-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Penyelesaian dari pertidaksamaan linear $-4x + 6 \\le -10$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$x \\le 4$"
            },
            {
              "key": "B",
              "text": "$x \\ge -4$"
            },
            {
              "key": "C",
              "text": "$x \\ge 4$"
            },
            {
              "key": "D",
              "text": "$x \\le -4$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kurangkan 6: $-4x \\le -16$. Bagi dengan $-4$ dan balikkan tanda ketidaksamaan menjadi $\\ge$.",
          "bestSolution": "**Diketahui:**\n- Pertidaksamaan linear: $-4x + 6 \\le -10$.\n\n**Ditanya:** Penyelesaian pertidaksamaan tersebut.\n\n**Langkah Penyelesaian:**\n1. Kurangkan $6$ pada kedua ruas:\n$$-4x + 6 - 6 \\le -10 - 6$$\n$$-4x \\le -16$$\n2. Bagi kedua ruas dengan $-4$. Karena pembaginya bilangan negatif, tanda pertidaksamaan harus dibalik dari $\\le$ menjadi $\\ge$:\n$$x \\ge \\frac{-16}{-4}$$\n3. Hitung hasil pembagiannya:\n$$x \\ge 4$$\n4. Periksa dengan $x = 4$: $-4(4) + 6 = -16 + 6 = -10 \\le -10$ (benar). Dengan $x = 0$: $-4(0) + 6 = 6 \\le -10$ (salah), sehingga daerah penyelesaian memang $x \\ge 4$.\n\n**Jawaban:** Penyelesaiannya adalah $x \\ge 4$ (Opsi C)."
        },
        {
          "id": "smp8-b3-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah mobil bak memiliki daya angkut maksimum 1.200 kg. Sopir dan kernet memiliki berat gabungan 150 kg. Jika mobil tersebut akan mengangkut sejumlah kotak barang dengan berat masing-masing 35 kg, banyak kotak maksimum yang dapat diangkut adalah...",
          "options": [
            {
              "key": "A",
              "text": "31 kotak"
            },
            {
              "key": "B",
              "text": "29 kotak"
            },
            {
              "key": "C",
              "text": "32 kotak"
            },
            {
              "key": "D",
              "text": "30 kotak"
            }
          ],
          "correctAnswer": "D",
          "hint": "Susun pertidaksamaan: $150 + 35x \\le 1.200$.",
          "bestSolution": "**Diketahui:**\n- Daya angkut maksimum mobil: $1.200\\text{ kg}$.\n- Berat gabungan sopir dan kernet: $150\\text{ kg}$.\n- Berat setiap kotak barang: $35\\text{ kg}$.\n- Misalkan banyak kotak: $x$.\n\n**Ditanya:** Banyak kotak maksimum yang dapat diangkut.\n\n**Langkah Penyelesaian:**\n1. Model pertidaksamaan: berat sopir, kernet, dan seluruh kotak tidak boleh melebihi daya angkut maksimum.\n$$150 + 35x \\le 1.200$$\n2. Kurangkan $150$ pada kedua ruas:\n$$35x \\le 1.200 - 150$$\n$$35x \\le 1.050$$\n3. Bagi kedua ruas dengan $35$:\n$$x \\le \\frac{1.050}{35}$$\n$$x \\le 30$$\n4. Karena banyak kotak harus bilangan bulat, nilai terbesar yang memenuhi adalah $30$ kotak.\n\n**Jawaban:** Banyak kotak maksimum yang dapat diangkut adalah $30$ kotak (Opsi D)."
        },
        {
          "id": "smp8-b3-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai $x$ yang memenuhi persamaan $4x - 7 = 13$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "4"
            },
            {
              "key": "B",
              "text": "6"
            },
            {
              "key": "C",
              "text": "5"
            },
            {
              "key": "D",
              "text": "3"
            }
          ],
          "correctAnswer": "C",
          "hint": "Pindahkan konstanta ke ruas kanan lalu bagi dengan koefisien $x$.",
          "bestSolution": "**Diketahui:**\n- Persamaan linear satu variabel: $4x - 7 = 13$.\n\n**Ditanya:** Nilai $x$ yang memenuhi persamaan tersebut.\n\n**Langkah Penyelesaian:**\n1. Tambahkan $7$ pada kedua ruas:\n$$4x - 7 + 7 = 13 + 7$$\n$$4x = 20$$\n2. Bagi kedua ruas dengan $4$:\n$$x = \\frac{20}{4}$$\n$$x = 5$$\n3. Periksa dengan substitusi: $4(5) - 7 = 20 - 7 = 13$, sesuai dengan ruas kanan.\n\n**Jawaban:** Nilai $x$ adalah $5$ (Opsi C)."
        },
        {
          "id": "smp8-b3-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Penyelesaian dari persamaan $3(2x - 1) = 2(x + 6) + 1$ adalah...",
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
              "text": "2"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kalikan ke dalam kurung terlebih dahulu, lalu kumpulkan suku sejenis.",
          "bestSolution": "**Diketahui:**\n- Persamaan: $3(2x - 1) = 2(x + 6) + 1$.\n\n**Ditanya:** Penyelesaian dari persamaan tersebut.\n\n**Langkah Penyelesaian:**\n1. Kalikan bilangan di luar kurung ke dalam masing-masing kurung:\n$$3(2x - 1) = 6x - 3$$\n$$2(x + 6) + 1 = 2x + 12 + 1 = 2x + 13$$\n2. Tuliskan kembali persamaannya:\n$$6x - 3 = 2x + 13$$\n3. Kelompokkan suku $x$ di ruas kiri dan konstanta di ruas kanan:\n$$6x - 2x = 13 + 3$$\n$$4x = 16$$\n4. Bagi kedua ruas dengan $4$:\n$$x = \\frac{16}{4} = 4$$\n\n**Jawaban:** Penyelesaiannya adalah $x = 4$ (Opsi B)."
        },
        {
          "id": "smp8-b3-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Himpunan penyelesaian dari pertidaksamaan $2x - 5 < 7$ untuk $x$ bilangan bulat positif adalah...",
          "options": [
            {
              "key": "A",
              "text": "{1, 2, 3, 4, 5, 6}"
            },
            {
              "key": "B",
              "text": "{1, 2, 3, 4, 5}"
            },
            {
              "key": "C",
              "text": "{0, 1, 2, 3, 4, 5}"
            },
            {
              "key": "D",
              "text": "{1, 2, 3, 4}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Selesaikan pertidaksamaan untuk mendapatkan batas nilai $x$, lalu pilih bilangan bulat positif yang kurang dari batas tersebut.",
          "bestSolution": "**Diketahui:**\n- Pertidaksamaan: $2x - 5 < 7$.\n- $x$ adalah bilangan bulat positif.\n\n**Ditanya:** Himpunan penyelesaian pertidaksamaan tersebut.\n\n**Langkah Penyelesaian:**\n1. Tambahkan $5$ pada kedua ruas:\n$$2x - 5 + 5 < 7 + 5$$\n$$2x < 12$$\n2. Bagi kedua ruas dengan $2$ (tanda pertidaksamaan tetap karena dibagi bilangan positif):\n$$x < \\frac{12}{2}$$\n$$x < 6$$\n3. Bilangan bulat positif yang nilainya kurang dari $6$ adalah $1, 2, 3, 4,$ dan $5$. Angka $6$ tidak termasuk karena harus kurang dari $6$.\n\n**Jawaban:** Himpunan penyelesaiannya adalah $\\{1, 2, 3, 4, 5\\}$ (Opsi B)."
        },
        {
          "id": "smp8-b3-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Penyelesaian dari pertidaksamaan $-3x + 4 \\le 19$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "x \\ge -5"
            },
            {
              "key": "B",
              "text": "x \\le -5"
            },
            {
              "key": "C",
              "text": "x \\ge 5"
            },
            {
              "key": "D",
              "text": "x \\le 5"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ingat aturan penting: membagi pertidaksamaan dengan bilangan negatif akan MEMBALIK tanda pertidaksamaan.",
          "bestSolution": "**Diketahui:**\n- Pertidaksamaan linear: $-3x + 4 \\le 19$.\n\n**Ditanya:** Penyelesaian pertidaksamaan tersebut.\n\n**Langkah Penyelesaian:**\n1. Kurangkan $4$ pada kedua ruas:\n$$-3x + 4 - 4 \\le 19 - 4$$\n$$-3x \\le 15$$\n2. Bagi kedua ruas dengan $-3$. Karena pembaginya negatif, tanda pertidaksamaan dibalik dari $\\le$ menjadi $\\ge$:\n$$x \\ge \\frac{15}{-3}$$\n3. Hitung hasil pembagiannya:\n$$x \\ge -5$$\n4. Periksa dengan $x = -5$: $-3(-5) + 4 = 15 + 4 = 19 \\le 19$ (benar).\n\n**Jawaban:** Penyelesaiannya adalah $x \\ge -5$ (Opsi A)."
        },
        {
          "id": "smp8-b3-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Penyelesaian dari persamaan pecahan $\\frac{x - 1}{2} = \\frac{2x + 1}{5}$ adalah...",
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
              "text": "6"
            },
            {
              "key": "D",
              "text": "8"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan perkalian silang antara pembilang dan penyebut di ruas yang berlawanan untuk menghilangkan pecahan, lalu kumpulkan suku $x$.",
          "bestSolution": "**Diketahui:**\n- Persamaan pecahan: $\\frac{x - 1}{2} = \\frac{2x + 1}{5}$.\n\n**Ditanya:** Penyelesaian (nilai $x$) dari persamaan tersebut.\n\n**Langkah Penyelesaian:**\n1. Kalikan silang kedua ruas untuk menghilangkan penyebut:\n$$5(x - 1) = 2(2x + 1)$$\n2. Jabarkan kedua ruas:\n$$5x - 5 = 4x + 2$$\n3. Kumpulkan suku $x$ di ruas kiri dan konstanta di ruas kanan:\n$$5x - 4x = 2 + 5$$\n$$x = 7$$\n4. Periksa: ruas kiri $\\frac{7 - 1}{2} = \\frac{6}{2} = 3$; ruas kanan $\\frac{2(7) + 1}{5} = \\frac{15}{5} = 3$ (sama).\n\n**Jawaban:** Nilai $x$ adalah $7$ (Opsi A)."
        },
        {
          "id": "smp8-b3-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jumlah tiga bilangan bulat berurutan adalah 72. Bilangan terbesar dari ketiga bilangan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "24"
            },
            {
              "key": "B",
              "text": "25"
            },
            {
              "key": "C",
              "text": "23"
            },
            {
              "key": "D",
              "text": "26"
            }
          ],
          "correctAnswer": "B",
          "hint": "Nyatakan tiga bilangan bulat berurutan dalam bentuk aljabar (misalnya $n-1, n, n+1$), jumlahkan ketiganya, dan samakan dengan total yang diberikan.",
          "bestSolution": "**Diketahui:**\n- Jumlah tiga bilangan bulat berurutan adalah $72$.\n\n**Ditanya:** Bilangan terbesar dari ketiga bilangan tersebut.\n\n**Langkah Penyelesaian:**\n1. Misalkan bilangan tengahnya $n$, maka ketiga bilangan berurutan dapat ditulis sebagai $n - 1$, $n$, dan $n + 1$.\n2. Jumlahkan ketiga bilangan dan samakan dengan $72$:\n$$(n - 1) + n + (n + 1) = 72$$\n$$3n = 72$$\n3. Bagi kedua ruas dengan $3$:\n$$n = \\frac{72}{3} = 24$$\n4. Tentukan ketiga bilangan tersebut:\n$$n - 1 = 23, \\quad n = 24, \\quad n + 1 = 25$$\nBilangan terbesarnya adalah $25$.\n\n**Jawaban:** Bilangan terbesar adalah $25$ (Opsi B)."
        },
        {
          "id": "smp8-b3-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Keliling sebuah kebun berbentuk persegi panjang adalah 64 meter. Jika panjangnya 6 meter lebih panjang dari lebarnya, maka lebar kebun tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "19 meter"
            },
            {
              "key": "B",
              "text": "14 meter"
            },
            {
              "key": "C",
              "text": "12 meter"
            },
            {
              "key": "D",
              "text": "13 meter"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus keliling persegi panjang $2(p + l) = \\text{Keliling}$, lalu substitusikan hubungan antara panjang dan lebar yang diketahui.",
          "bestSolution": "**Diketahui:**\n- Keliling kebun persegi panjang: $64\\text{ meter}$.\n- Panjang kebun $6\\text{ meter}$ lebih panjang dari lebarnya.\n- Misalkan lebar kebun $l$, maka panjangnya $l + 6$.\n\n**Ditanya:** Lebar kebun tersebut.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus keliling persegi panjang $K = 2(p + l)$:\n$$2((l + 6) + l) = 64$$\n2. Bagi kedua ruas dengan $2$:\n$$(l + 6) + l = 32$$\n$$2l + 6 = 32$$\n3. Kurangkan $6$ pada kedua ruas:\n$$2l = 26$$\n4. Bagi kedua ruas dengan $2$:\n$$l = \\frac{26}{2} = 13\\text{ meter}$$\n5. Periksa: panjang $= 19\\text{ meter}$, keliling $= 2(19 + 13) = 2(32) = 64\\text{ meter}$ (benar).\n\n**Jawaban:** Lebar kebun tersebut adalah $13\\text{ meter}$ (Opsi D)."
        },
        {
          "id": "smp8-b3-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Umur seorang ayah saat ini adalah 3 kali umur anaknya. Jika 4 tahun yang lalu jumlah umur mereka adalah 48 tahun, maka umur anak saat ini adalah...",
          "options": [
            {
              "key": "A",
              "text": "12 tahun"
            },
            {
              "key": "B",
              "text": "15 tahun"
            },
            {
              "key": "C",
              "text": "14 tahun"
            },
            {
              "key": "D",
              "text": "16 tahun"
            }
          ],
          "correctAnswer": "C",
          "hint": "Nyatakan umur masing-masing dalam variabel $x$ saat ini, lalu sesuaikan untuk waktu beberapa tahun yang lalu dan jumlahkan.",
          "bestSolution": "**Diketahui:**\n- Umur ayah saat ini adalah $3$ kali umur anak.\n- Misalkan umur anak saat ini $x$ tahun, maka umur ayah saat ini $3x$ tahun.\n- Empat tahun yang lalu, jumlah umur mereka adalah $48$ tahun.\n\n**Ditanya:** Umur anak saat ini.\n\n**Langkah Penyelesaian:**\n1. Empat tahun yang lalu, umur anak adalah $x - 4$ dan umur ayah adalah $3x - 4$.\n2. Susun persamaan dari jumlah umur mereka empat tahun yang lalu:\n$$(x - 4) + (3x - 4) = 48$$\n$$4x - 8 = 48$$\n3. Tambahkan $8$ pada kedua ruas:\n$$4x = 56$$\n4. Bagi kedua ruas dengan $4$:\n$$x = \\frac{56}{4} = 14\\text{ tahun}$$\n5. Periksa: umur anak $14$ tahun, ayah $42$ tahun; empat tahun lalu umur mereka $10$ dan $38$ tahun dengan jumlah $48$ tahun (benar).\n\n**Jawaban:** Umur anak saat ini adalah $14\\text{ tahun}$ (Opsi C)."
        },
        {
          "id": "smp8-b3-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Seorang pedagang membeli 5 kardus mie instan seharga Rp450.000,00. Jika tiap kardus berisi 40 bungkus mie dan ia ingin memperoleh keuntungan Rp50.000,00 secara keseluruhan, harga jual per bungkus mie adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp2.500,00"
            },
            {
              "key": "B",
              "text": "Rp2.250,00"
            },
            {
              "key": "C",
              "text": "Rp2.750,00"
            },
            {
              "key": "D",
              "text": "Rp2.400,00"
            }
          ],
          "correctAnswer": "A",
          "hint": "Hitung total modal ditambah keuntungan yang diinginkan untuk mendapatkan total pendapatan, lalu bagi dengan jumlah total keseluruhan barang.",
          "bestSolution": "**Diketahui:**\n- Pedagang membeli $5$ kardus mie instan seharga Rp450.000,00.\n- Setiap kardus berisi $40$ bungkus mie.\n- Keuntungan yang diinginkan secara keseluruhan: Rp50.000,00.\n\n**Ditanya:** Harga jual per bungkus mie.\n\n**Langkah Penyelesaian:**\n1. Hitung total pendapatan yang harus diperoleh dengan menambahkan modal dan keuntungan:\n$$\\text{total pendapatan} = 450.000 + 50.000 = 500.000$$\n2. Hitung seluruh bungkus mie:\n$$\\text{banyak bungkus} = 5 \\times 40 = 200\\text{ bungkus}$$\n3. Bagi total pendapatan dengan banyak bungkus untuk memperoleh harga jual per bungkus:\n$$\\text{harga per bungkus} = \\frac{500.000}{200} = 2.500$$\nJadi, setiap bungkus dijual seharga Rp2.500,00.\n\n**Jawaban:** Harga jual per bungkus mie adalah Rp2.500,00 (Opsi A)."
        },
        {
          "id": "smp8-b3-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah mobil memerlukan 8 liter bensin untuk menempuh jarak 96 km. Jika mobil tersebut masih memiliki bensin sebanyak 15 liter di tangkinya, jarak maksimum yang dapat ditempuh mobil adalah...",
          "options": [
            {
              "key": "A",
              "text": "180 km"
            },
            {
              "key": "B",
              "text": "160 km"
            },
            {
              "key": "C",
              "text": "175 km"
            },
            {
              "key": "D",
              "text": "192 km"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan perbandingan senilai (proporsi) antara jumlah bensin dan jarak tempuh.",
          "bestSolution": "**Diketahui:**\n- Mobil memerlukan $8\\text{ liter}$ bensin untuk menempuh jarak $96\\text{ km}$.\n- Bensin yang tersedia di tangki: $15\\text{ liter}$.\n- Hubungan jumlah bensin dan jarak tempuh merupakan perbandingan senilai.\n\n**Ditanya:** Jarak maksimum yang dapat ditempuh mobil.\n\n**Langkah Penyelesaian:**\n1. Hitung jarak yang dapat ditempuh untuk setiap $1\\text{ liter}$ bensin:\n$$\\text{jarak per liter} = \\frac{96\\text{ km}}{8\\text{ liter}} = 12\\text{ km/liter}$$\n2. Kalikan jarak per liter dengan banyak bensin yang tersedia:\n$$\\text{jarak maksimum} = 15\\text{ liter} \\times 12\\text{ km/liter}$$\n$$\\text{jarak maksimum} = 180\\text{ km}$$\n3. Cara proporsi: $\\frac{8}{15} = \\frac{96}{x} \\Rightarrow x = \\frac{15 \\times 96}{8} = 15 \\times 12 = 180\\text{ km}$.\n\n**Jawaban:** Jarak maksimum yang dapat ditempuh adalah $180\\text{ km}$ (Opsi A)."
        },
        {
          "id": "smp8-b3-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah segitiga memiliki panjang sisi-sisi $(x + 2)$ cm, $(2x - 1)$ cm, dan $(3x - 5)$ cm. Jika keliling segitiga tersebut tidak lebih dari 32 cm, batas nilai $x$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "x \\le 5"
            },
            {
              "key": "B",
              "text": "x \\le 6"
            },
            {
              "key": "C",
              "text": "x < 6"
            },
            {
              "key": "D",
              "text": "x \\ge 6"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jumlahkan ketiga sisi segitiga sebagai keliling, buat pertidaksamaan dengan batas maksimum yang diberikan, lalu selesaikan untuk $x$.",
          "bestSolution": "**Diketahui:**\n- Panjang sisi-sisi segitiga: $(x + 2)\\text{ cm}$, $(2x - 1)\\text{ cm}$, dan $(3x - 5)\\text{ cm}$.\n- Keliling segitiga tersebut tidak lebih dari $32\\text{ cm}$.\n\n**Ditanya:** Batas nilai $x$ yang memenuhi.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan ketiga sisi untuk memperoleh keliling segitiga:\n$$K = (x + 2) + (2x - 1) + (3x - 5)$$\n$$K = x + 2x + 3x + 2 - 1 - 5 = 6x - 4$$\n2. \"Tidak lebih dari $32$\" berarti keliling kurang dari atau sama dengan $32$:\n$$6x - 4 \\le 32$$\n3. Tambahkan $4$ pada kedua ruas:\n$$6x \\le 36$$\n4. Bagi kedua ruas dengan $6$:\n$$x \\le \\frac{36}{6}$$\n$$x \\le 6$$\n\n**Jawaban:** Batas nilai $x$ adalah $x \\le 6$ (Opsi B)."
        },
        {
          "id": "smp8-b3-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Nilai $x$ yang memenuhi persamaan $\\frac{2x - 3}{3} - \\frac{x - 2}{2} = 1$ adalah...",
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
              "text": "8"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kalikan kedua ruas dengan 6 untuk menghilangkan penyebut.",
          "bestSolution": "**Diketahui:**\n- Persamaan pecahan: $\\frac{2x - 3}{3} - \\frac{x - 2}{2} = 1$.\n\n**Ditanya:** Nilai $x$ yang memenuhi persamaan tersebut.\n\n**Langkah Penyelesaian:**\n1. Kalikan kedua ruas dengan KPK dari penyebut $3$ dan $2$, yaitu $6$, agar penyebut hilang:\n$$6\\left(\\frac{2x - 3}{3}\\right) - 6\\left(\\frac{x - 2}{2}\\right) = 6 \\times 1$$\n$$2(2x - 3) - 3(x - 2) = 6$$\n2. Jabarkan kedua suku:\n$$4x - 6 - 3x + 6 = 6$$\n3. Gabungkan suku sejenis di ruas kiri:\n$$(4x - 3x) + (-6 + 6) = 6$$\n$$x = 6$$\n\n**Jawaban:** Nilai $x$ yang memenuhi adalah $6$ (Opsi C)."
        },
        {
          "id": "smp8-b3-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Himpunan penyelesaian dari $\\frac{1}{2}(x - 2) \\le \\frac{1}{3}(2x + 1)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "x \\le -8"
            },
            {
              "key": "B",
              "text": "x \\ge 8"
            },
            {
              "key": "C",
              "text": "x \\le 8"
            },
            {
              "key": "D",
              "text": "x \\ge -8"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan kedua ruas dengan 6 untuk mengeliminasi pecahan.",
          "bestSolution": "**Diketahui:**\n- Pertidaksamaan: $\\frac{1}{2}(x - 2) \\le \\frac{1}{3}(2x + 1)$.\n\n**Ditanya:** Himpunan penyelesaian pertidaksamaan tersebut.\n\n**Langkah Penyelesaian:**\n1. Kalikan kedua ruas dengan KPK dari $2$ dan $3$, yaitu $6$:\n$$6 \\times \\frac{1}{2}(x - 2) \\le 6 \\times \\frac{1}{3}(2x + 1)$$\n$$3(x - 2) \\le 2(2x + 1)$$\n2. Jabarkan kedua ruas:\n$$3x - 6 \\le 4x + 2$$\n3. Kumpulkan suku $x$ di ruas kiri dan konstanta di ruas kanan:\n$$3x - 4x \\le 2 + 6$$\n$$-x \\le 8$$\n4. Kalikan atau bagi dengan $-1$ sehingga tanda pertidaksamaan dibalik:\n$$x \\ge -8$$\n5. Periksa dengan $x = -8$: ruas kiri $\\frac{1}{2}(-10) = -5$; ruas kanan $\\frac{1}{3}(-15) = -5$, sehingga $-5 \\le -5$ (benar).\n\n**Jawaban:** Himpunan penyelesaiannya adalah $x \\ge -8$ (Opsi D)."
        },
        {
          "id": "smp8-b3-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah bak air memiliki kapasitas 600 liter. Keran A dapat mengisi bak hingga penuh dalam 20 menit, sedangkan lubang pembuangan B dapat mengosongkan bak dalam 30 menit. Jika keran A dan lubang B terbuka bersamaan, waktu yang diperlukan untuk mengisi bak hingga penuh adalah...",
          "options": [
            {
              "key": "A",
              "text": "45 menit"
            },
            {
              "key": "B",
              "text": "50 menit"
            },
            {
              "key": "C",
              "text": "60 menit"
            },
            {
              "key": "D",
              "text": "40 menit"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tentukan bagian bak yang diisi per satuan waktu oleh masing-masing keran/lubang (sebagai pecahan dari kapasitas total), lalu kurangkan debit pengisian dengan debit pembuangan.",
          "bestSolution": "**Diketahui:**\n- Kapasitas bak air: $600\\text{ liter}$.\n- Keran A mengisi bak penuh dalam $20\\text{ menit}$.\n- Lubang pembuangan B mengosongkan bak penuh dalam $30\\text{ menit}$.\n- Keran A dan lubang B dibuka bersamaan.\n\n**Ditanya:** Waktu yang diperlukan untuk mengisi bak hingga penuh.\n\n**Langkah Penyelesaian:**\n1. Tentukan laju pengisian keran A dan laju pembuangan lubang B dalam bagian bak per menit:\n$$\\text{laju A} = \\frac{1}{20}\\text{ bak/menit}, \\quad \\text{laju B} = \\frac{1}{30}\\text{ bak/menit}$$\n2. Hitung laju netto pengisian dengan mengurangkan laju pembuangan dari laju pengisian:\n$$\\text{laju netto} = \\frac{1}{20} - \\frac{1}{30} = \\frac{3}{60} - \\frac{2}{60} = \\frac{1}{60}\\text{ bak/menit}$$\n3. Waktu yang diperlukan adalah kebalikan dari laju netto:\n$$t = \\frac{1}{\\frac{1}{60}} = 60\\text{ menit}$$\n4. Pemeriksaan dengan satuan liter: A mengisi $30\\text{ L/menit}$, B membuang $20\\text{ L/menit}$, sehingga netto $10\\text{ L/menit}$ dan $t = \\frac{600}{10} = 60\\text{ menit}$.\n\n**Jawaban:** Waktu yang diperlukan adalah $60\\text{ menit}$ (Opsi C)."
        },
        {
          "id": "smp8-b3-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jika $a$ dan $b$ adalah bilangan bulat positif sehingga persamaan $ax + 5 = 17$ memiliki penyelesaian $x = 3$, maka nilai dari $a$ adalah...",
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
          "hint": "Substitusikan nilai $x$ yang diketahui ke dalam persamaan, lalu selesaikan persamaan untuk mencari koefisien $a$.",
          "bestSolution": "**Diketahui:**\n- Persamaan $ax + 5 = 17$ memiliki penyelesaian $x = 3$.\n- $a$ dan $b$ adalah bilangan bulat positif.\n\n**Ditanya:** Nilai $a$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan $x = 3$ ke dalam persamaan:\n$$a(3) + 5 = 17$$\n$$3a + 5 = 17$$\n2. Kurangkan $5$ pada kedua ruas:\n$$3a = 17 - 5$$\n$$3a = 12$$\n3. Bagi kedua ruas dengan $3$:\n$$a = \\frac{12}{3}$$\n$$a = 4$$\nNilai $a = 4$ merupakan bilangan bulat positif sehingga memenuhi syarat.\n\n**Jawaban:** Nilai $a$ adalah $4$ (Opsi B)."
        },
        {
          "id": "smp8-b3-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Suatu tempat parkir menampung 60 kendaraan yang terdiri atas motor dan mobil. Jumlah seluruh roda kendaraan adalah 160 buah. Jika tarif parkir motor Rp2.000,00 dan mobil Rp5.000,00, total pendapatan parkir adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp180.000,00"
            },
            {
              "key": "B",
              "text": "Rp160.000,00"
            },
            {
              "key": "C",
              "text": "Rp150.000,00"
            },
            {
              "key": "D",
              "text": "Rp200.000,00"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan pemisalan jumlah masing-masing kendaraan dan total roda untuk membentuk sistem persamaan linear, lalu hitung total pendapatan dari tarif yang ditentukan.",
          "bestSolution": "**Diketahui:**\n- Tempat parkir menampung $60$ kendaraan yang terdiri atas motor dan mobil.\n- Jumlah seluruh roda kendaraan: $160$ buah.\n- Tarif parkir motor Rp2.000,00 dan mobil Rp5.000,00.\n- Misalkan banyak motor $= m$ dan banyak mobil $= b$.\n\n**Ditanya:** Total pendapatan parkir.\n\n**Langkah Penyelesaian:**\n1. Susun sistem persamaan linear dua variabel berdasarkan banyak kendaraan dan banyak roda (motor beroda 2, mobil beroda 4):\n$$m + b = 60$$\n$$2m + 4b = 160$$\n2. Dari persamaan pertama, nyatakan $b = 60 - m$, lalu substitusikan ke persamaan kedua:\n$$2m + 4(60 - m) = 160$$\n$$2m + 240 - 4m = 160$$\n$$-2m = 160 - 240$$\n$$-2m = -80$$\n$$m = 40\\text{ motor}$$\n3. Hitung banyak mobil:\n$$b = 60 - 40 = 20\\text{ mobil}$$\n4. Hitung total pendapatan parkir:\n$$\\text{pendapatan} = (40 \\times 2.000) + (20 \\times 5.000)$$\n$$\\text{pendapatan} = 80.000 + 100.000 = 180.000$$\n\n**Jawaban:** Total pendapatan parkir adalah Rp180.000,00 (Opsi A)."
        }
      ]
    },
    {
      "id": "smp8-bab4-relasi-fungsi",
      "title": "Bab 4: Relasi dan Fungsi",
      "summary": {
        "overview": "Di era transformasi digital saat ini, setiap siswa di sekolah memiliki Nomor Induk Siswa Nasional (NISN) yang unik, setiap warga negara memiliki Nomor Induk Kependudukan (NIK) pada kartu tanda penduduk, dan setiap kendaraan memiliki pelat nomor resmi yang tercatat di kepolisian. Tidak mungkin satu orang memiliki dua NIK yang berbeda, dan tidak mungkin satu nomor NIK dimiliki oleh dua orang sekaligus. Keteraturan hubungan satu-ke-satu yang pasti ini adalah representasi nyata dari konsep Relasi dan Fungsi.\n\nSecara matematis, Relasi adalah hubungan sembarang antara anggota suatu himpunan asal dengan anggota himpunan kawan. Namun, tidak semua relasi layak disebut sebagai Fungsi (Pemetaan). Sebuah relasi naik tingkat menjadi Fungsi apabila memenuhi syarat khusus: setiap anggota daerah asal harus memiliki tepat satu pasangan di daerah kawan. Konsep fungsi menjadi fondasi bahasa pemrograman (fungsi input-output algoritma) dan sains kalkulus.\n\nBab ini menuntun siswa Kelas 8 membedakan antara relasi dan fungsi, menyajikan fungsi dalam berbagai bentuk (diagram panah, himpunan pasangan berurutan, tabel, grafik, dan rumus persamaan), menentukan daerah asal (domain), daerah kawan (kodomain), serta daerah hasil (range), hingga menghitung nilai fungsi linear $f(x) = ax + b$ secara aljabar.",
        "coreConcepts": [
          "Relasi: Hubungan antara anggota himpunan $A$ (daerah asal) dengan anggota himpunan $B$ (daerah kawan). Anggota himpunan $A$ boleh berpasangan lebih dari satu kali atau tidak memiliki pasangan.",
          "Fungsi (Pemetaan): Relasi khusus di mana SETIAP anggota daerah asal ($A$) dipasangkan dengan TEPAT SATU anggota daerah kawan ($B$). Tidak boleh ada anggota $A$ yang bercabang atau tidak berpasangan.",
          "Domain, Kodomain, dan Range: Domain ($D_f$) adalah seluruh anggota himpunan asal. Kodomain ($K_f$) adalah seluruh anggota himpunan kawan. Range ($R_f$) adalah himpunan semua nilai anggota kodomain yang memiliki pasangan dari domain.",
          "Banyaknya Pemetaan yang Mungkin: Banyak pemetaan dari himpunan $A$ ke himpunan $B$ dengan banyak anggota $n(A) = a$ dan $n(B) = b$ adalah $b^a$.",
          "Bentuk Notasi & Rumus Fungsi: Notasi $f: x \\to ax + b$ dituliskan sebagai rumus fungsi $f(x) = ax + b$. Nilai fungsi dihitung dengan mensubstitusikan nilai input $x$ ke dalam variabelnya."
        ],
        "workedExamples": [
          {
            "title": "Menghitung Nilai Fungsi Linear",
            "problem": "Diketahui rumus suatu fungsi adalah $f(x) = 3x - 5$. Tentukan nilai dari $f(4)$ dan tentukan nilai $p$ jika diketahui $f(p) = 16$.",
            "solution": "Langkah 1: Hitung $f(4)$ dengan mensubstitusi $x = 4$:\n$$f(4) = 3(4) - 5 = 12 - 5 = 7$$\n\nLangkah 2: Cari nilai $p$ dari persamaan $f(p) = 16$:\n$$3p - 5 = 16$$\n$$3p = 16 + 5 = 21$$\n$$p = \\frac{21}{3} = 7$$\nNilai $f(4)$ adalah **7** dan nilai $p$ adalah **7**."
          },
          {
            "title": "Menentukan Rumus Fungsi dari Dua Pasangan Nilai",
            "problem": "Suatu fungsi linear dinyatakan dengan $f(x) = ax + b$. Jika diketahui $f(2) = 7$ dan $f(5) = 16$, tentukan nilai $a, b$, dan rumus fungsi $f(x)$.",
            "solution": "Langkah 1: Susun sistem persamaan:\n$$f(2) = 2a + b = 7$$\n$$f(5) = 5a + b = 16$$\n\nLangkah 2: Eliminasi variabel $b$ dengan mengurangkan persamaan kedua dengan yang pertama:\n$$(5a + b) - (2a + b) = 16 - 7$$\n$$3a = 9 \\implies a = 3$$\n\nLangkah 3: Substitusi nilai $a = 3$ ke persamaan pertama:\n$$2(3) + b = 7 \\implies 6 + b = 7 \\implies b = 1$$\nJadi, nilai $a = 3, b = 1$, dan rumus fungsinya adalah **$f(x) = 3x + 1$**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Rumus Fungsi Linear",
            "formula": "f(x) = ax + b"
          },
          {
            "label": "Banyak Pemetaan A ke B",
            "formula": "n(B)^{n(A)}"
          }
        ],
        "misconceptions": [
          "Menyamakan relasi dengan fungsi: anggota kodomain boleh memiliki pasangan lebih dari satu pada fungsi, yang TIDAK BOLEH bercabang hanyalah anggota domain (daerah asal).",
          "Tertukar rumus banyak pemetaan: pemetaan dari $A$ ke $B$ adalah $b^a$, bukan $a^b$."
        ],
        "tutorTip": "Ingat analogi mudah: 'Domain adalah orang, Kodomain adalah nomor KTP'. Setiap orang wajib punya tepat 1 KTP, tidak boleh punya 2 KTP, dan tidak boleh tanpa identitas!"
      },
      "questions": [
        {
          "id": "smp8-b4-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Diketahui rumus fungsi $f(x) = 4x - 3$. Nilai dari $f(5)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "19"
            },
            {
              "key": "B",
              "text": "23"
            },
            {
              "key": "C",
              "text": "17"
            },
            {
              "key": "D",
              "text": "15"
            }
          ],
          "correctAnswer": "C",
          "hint": "Substitusikan $x = 5$ ke dalam rumus: $4(5) - 3$.",
          "bestSolution": "**Diketahui:**\n- Rumus fungsi $f(x) = 4x - 3$.\n- Nilai $x$ yang ditanyakan adalah $5$.\n\n**Ditanya:** Nilai dari $f(5)$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan $x = 5$ ke dalam rumus fungsi, artinya setiap variabel $x$ diganti dengan angka $5$:\n$$f(5) = 4(5) - 3$$\n2. Hitung perkalian terlebih dahulu, lalu pengurangannya:\n$$f(5) = 20 - 3 = 17$$\n3. Jadi, ketika masukan $x = 5$, nilai fungsi yang dihasilkan adalah $17$.\n\n**Jawaban:** 17 (Opsi C)."
        },
        {
          "id": "smp8-b4-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Himpunan pasangan berurutan berikut yang merupakan fungsi (pemetaan) adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\{(1, a), (1, b), (2, c), (3, d)\\}$"
            },
            {
              "key": "B",
              "text": "$\\{(1, a), (2, b), (3, c), (4, d)\\}$"
            },
            {
              "key": "C",
              "text": "$\\{(1, a), (2, b), (2, c), (3, d)\\}$"
            },
            {
              "key": "D",
              "text": "$\\{(2, a), (3, b), (3, c), (4, d)\\}$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Periksa angka pertama (domain) pada setiap pasangan: tidak boleh ada angka yang muncul berulang kali.",
          "bestSolution": "**Konsep:** Relasi dari himpunan $A$ ke himpunan $B$ disebut fungsi (pemetaan) jika setiap anggota domain dipasangkan tepat satu kali ke anggota kodomain. Pada himpunan pasangan berurutan, syaratnya adalah tidak ada anggota pertama (absis) yang muncul lebih dari satu pasangan.\n\n**Analisis:** Periksa himpunan pada pilihan B, yaitu $\\{(1, a), (2, b), (3, c), (4, d)\\}$. Angka pertama $1, 2, 3,$ dan $4$ masing-masing muncul tepat satu kali, sehingga setiap anggota domain memiliki satu pasangan di kodomain. Pada pilihan lain terdapat anggota domain yang bercabang, misalnya angka $1$ muncul dua kali atau angka $2$ muncul dua kali. Jadi, himpunan pada pilihan B memenuhi syarat fungsi.\n\n**Jawaban:** Himpunan $\\{(1, a), (2, b), (3, c), (4, d)\\}$ (Opsi B)."
        },
        {
          "id": "smp8-b4-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika himpunan $A = \\{1, 2, 3\\}$ dan himpunan $B = \\{a, b\\}$, maka banyaknya pemetaan yang mungkin dari himpunan $A$ ke himpunan $B$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "9"
            },
            {
              "key": "B",
              "text": "6"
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
          "correctAnswer": "C",
          "hint": "Gunakan rumus banyaknya pemetaan dari himpunan $A$ ke himpunan $B$, yaitu $n(B)^{n(A)}$.",
          "bestSolution": "**Diketahui:**\n- Himpunan $A = \\{1, 2, 3\\}$ sehingga $n(A) = 3$.\n- Himpunan $B = \\{a, b\\}$ sehingga $n(B) = 2$.\n\n**Ditanya:** Banyaknya pemetaan yang mungkin dari himpunan $A$ ke himpunan $B$.\n\n**Langkah Penyelesaian:**\n1. Setiap anggota $A$ dapat dipetakan ke salah satu dari $2$ anggota $B$, sehingga masing-masing memiliki $2$ pilihan.\n2. Karena ada $3$ anggota $A$ dan pilihannya saling bebas, banyak pemetaan adalah:\n$$n(B)^{n(A)} = 2^3 = 2 \\times 2 \\times 2 = 8$$\n3. Jadi, terdapat $8$ pemetaan berbeda yang mungkin dari $A$ ke $B$.\n\n**Jawaban:** 8 (Opsi C)."
        },
        {
          "id": "smp8-b4-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Suatu fungsi linear memiliki rumus $f(x) = ax + b$. Jika $f(1) = 5$ dan $f(3) = 11$, maka nilai dari $f(6)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "18"
            },
            {
              "key": "B",
              "text": "21"
            },
            {
              "key": "C",
              "text": "22"
            },
            {
              "key": "D",
              "text": "20"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan eliminasi atau substitusi dari $f(1) = 5$ dan $f(3) = 11$ untuk menentukan nilai $a$ dan $b$.",
          "bestSolution": "**Diketahui:**\n- Fungsi linear $f(x) = ax + b$.\n- $f(1) = 5$ dan $f(3) = 11$.\n\n**Ditanya:** Nilai $f(6)$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan kedua nilai ke rumus fungsi untuk membentuk sistem persamaan:\n$$a(1) + b = 5 \\implies a + b = 5$$\n$$a(3) + b = 11 \\implies 3a + b = 11$$\n2. Kurangkan persamaan pertama dari persamaan kedua untuk mengeliminasi $b$:\n$$(3a + b) - (a + b) = 11 - 5 \\implies 2a = 6 \\implies a = 3$$\n3. Substitusikan $a = 3$ ke $a + b = 5$:\n$$3 + b = 5 \\implies b = 2$$\n4. Jadi, rumus fungsinya $f(x) = 3x + 2$. Hitung nilai $f(6)$:\n$$f(6) = 3(6) + 2 = 18 + 2 = 20$$\n\n**Jawaban:** 20 (Opsi D)."
        },
        {
          "id": "smp8-b4-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Suatu fungsi didefinisikan dengan rumus $f(x) = 3x - 5$. Nilai dari $f(4)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "9"
            },
            {
              "key": "B",
              "text": "6"
            },
            {
              "key": "C",
              "text": "7"
            },
            {
              "key": "D",
              "text": "8"
            }
          ],
          "correctAnswer": "C",
          "hint": "Substitusikan nilai $x = 4$ ke dalam rumus fungsi.",
          "bestSolution": "**Diketahui:**\n- Rumus fungsi $f(x) = 3x - 5$.\n- Nilai $x$ yang dicari adalah $4$.\n\n**Ditanya:** Nilai $f(4)$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan $x = 4$ ke dalam rumus fungsi:\n$$f(4) = 3(4) - 5$$\n2. Hitung perkalian lalu pengurangan:\n$$f(4) = 12 - 5 = 7$$\n3. Jadi, nilai fungsi saat $x = 4$ adalah $7$.\n\n**Jawaban:** 7 (Opsi C)."
        },
        {
          "id": "smp8-b4-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Di antara himpunan pasangan berurutan berikut, manakah yang merupakan fungsi (pemetaan)?",
          "options": [
            {
              "key": "A",
              "text": "{(1, a), (2, b), (3, c), (4, a)}"
            },
            {
              "key": "B",
              "text": "{(1, a), (1, b), (2, c), (3, d)}"
            },
            {
              "key": "C",
              "text": "{(2, 1), (2, 2), (2, 3), (2, 4)}"
            },
            {
              "key": "D",
              "text": "{(1, 3), (2, 4), (2, 5), (3, 6)}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Fungsi mensyaratkan setiap anggota domain (elemen pertama) dipasangkan tepat satu kali ke kodomain.",
          "bestSolution": "**Konsep:** Suatu himpunan pasangan berurutan merupakan fungsi (pemetaan) jika setiap anggota domain, yaitu elemen pertama pada pasangan, muncul tepat satu kali. Anggota kodomain boleh memiliki pasangan yang sama.\n\n**Analisis:** Pada himpunan $\\{(1, a), (2, b), (3, c), (4, a)\\}$, elemen pertama $1, 2, 3,$ dan $4$ masing-masing muncul tepat satu kali. Meskipun $a$ muncul dua kali sebagai elemen kedua, hal itu tetap diperbolehkan karena yang tidak boleh berulang adalah elemen domain. Pada himpunan lain, ada elemen pertama yang muncul lebih dari sekali, misalnya $1$ atau $2$ muncul dua kali, sehingga bukan fungsi.\n\n**Jawaban:** $\\{(1, a), (2, b), (3, c), (4, a)\\}$ (Opsi A)."
        },
        {
          "id": "smp8-b4-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diketahui himpunan $A = \\{1, 2, 3\\}$ dan himpunan $B = \\{a, b\\}$. Banyak pemetaan yang mungkin dari himpunan $A$ ke himpunan $B$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "9"
            },
            {
              "key": "B",
              "text": "8"
            },
            {
              "key": "C",
              "text": "6"
            },
            {
              "key": "D",
              "text": "12"
            }
          ],
          "correctAnswer": "B",
          "hint": "Banyak pemetaan dari $A$ ke $B$ dirumuskan dengan $n(B)^{n(A)}$.",
          "bestSolution": "**Diketahui:**\n- Himpunan $A = \\{1, 2, 3\\}$ sehingga $n(A) = 3$.\n- Himpunan $B = \\{a, b\\}$ sehingga $n(B) = 2$.\n\n**Ditanya:** Banyaknya pemetaan dari $A$ ke $B$.\n\n**Langkah Penyelesaian:**\n1. Rumus banyak pemetaan dari himpunan $A$ ke himpunan $B$ adalah $n(B)^{n(A)}$. Alasannya, setiap anggota $A$ bebas memilih satu dari $n(B)$ anggota $B$.\n2. Substitusikan $n(A) = 3$ dan $n(B) = 2$:\n$$n(B)^{n(A)} = 2^3 = 2 \\times 2 \\times 2 = 8$$\n3. Jadi, banyak pemetaan yang mungkin adalah $8$.\n\n**Jawaban:** 8 (Opsi B)."
        },
        {
          "id": "smp8-b4-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Suatu fungsi linear dinyatakan dengan rumus $g(x) = 5 - 2x$. Jika $g(a) = -7$, maka nilai $a$ adalah...",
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
              "text": "5"
            },
            {
              "key": "D",
              "text": "-5"
            }
          ],
          "correctAnswer": "B",
          "hint": "Substitusikan nilai fungsi ke dalam rumus yang diketahui dan selesaikan persamaan untuk variabel yang ditanyakan.",
          "bestSolution": "**Diketahui:**\n- Rumus fungsi $g(x) = 5 - 2x$.\n- $g(a) = -7$.\n\n**Ditanya:** Nilai $a$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan $x = a$ ke rumus fungsi dan samakan dengan $-7$:\n$$5 - 2a = -7$$\n2. Kurangi kedua ruas dengan $5$:\n$$-2a = -7 - 5 \\implies -2a = -12$$\n3. Bagi kedua ruas dengan $-2$:\n$$a = \\frac{-12}{-2} = 6$$\n4. Jadi, nilai $a$ yang membuat $g(a) = -7$ adalah $6$.\n\n**Jawaban:** 6 (Opsi B)."
        },
        {
          "id": "smp8-b4-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diketahui domain fungsi $f(x) = 2x + 3$ adalah $D = \\{-1, 0, 1, 2\\}$. Daerah hasil (range) fungsi tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "{2, 3, 4, 5}"
            },
            {
              "key": "B",
              "text": "{1, 2, 3, 4}"
            },
            {
              "key": "C",
              "text": "{0, 2, 4, 6}"
            },
            {
              "key": "D",
              "text": "{1, 3, 5, 7}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung nilai fungsi untuk setiap anggota domain: $f(-1), f(0), f(1), f(2)$.",
          "bestSolution": "**Diketahui:**\n- Fungsi $f(x) = 2x + 3$.\n- Domain $D = \\{-1, 0, 1, 2\\}$.\n\n**Ditanya:** Daerah hasil (range) fungsi tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung nilai fungsi untuk setiap anggota domain dengan substitusi:\n$$f(-1) = 2(-1) + 3 = -2 + 3 = 1$$\n$$f(0) = 2(0) + 3 = 0 + 3 = 3$$\n$$f(1) = 2(1) + 3 = 2 + 3 = 5$$\n$$f(2) = 2(2) + 3 = 4 + 3 = 7$$\n2. Kumpulkan semua nilai hasil yang diperoleh sebagai himpunan range:\n$$\\text{Range} = \\{1, 3, 5, 7\\}$$\n\n**Jawaban:** $\\{1, 3, 5, 7\\}$ (Opsi D)."
        },
        {
          "id": "smp8-b4-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Banyaknya korespondensi satu-satu yang mungkin terjadi antara dua himpunan dengan masing-masing 4 anggota adalah...",
          "options": [
            {
              "key": "A",
              "text": "24"
            },
            {
              "key": "B",
              "text": "16"
            },
            {
              "key": "C",
              "text": "12"
            },
            {
              "key": "D",
              "text": "64"
            }
          ],
          "correctAnswer": "A",
          "hint": "Korespondensi satu-satu dengan $n$ anggota dirumuskan dengan $n! = n \\times (n-1) \\times \\dots \\times 1$.",
          "bestSolution": "**Diketahui:**\n- Dua himpunan masing-masing memiliki $n = 4$ anggota.\n- Hubungan yang diminta adalah korespondensi satu-satu.\n\n**Ditanya:** Banyaknya korespondensi satu-satu yang mungkin.\n\n**Langkah Penyelesaian:**\n1. Korespondensi satu-satu memasangkan setiap anggota himpunan pertama dengan tepat satu anggota himpunan kedua, dan semua anggota kedua terpakai.\n2. Banyaknya cara adalah faktorial dari banyak anggota:\n$$n! = 4! = 4 \\times 3 \\times 2 \\times 1$$\n3. Hitung hasil perkaliannya:\n$$4 \\times 3 \\times 2 \\times 1 = 24$$\n4. Jadi, terdapat $24$ korespondensi satu-satu yang mungkin.\n\n**Jawaban:** 24 (Opsi A)."
        },
        {
          "id": "smp8-b4-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diketahui fungsi $f(x) = ax + b$. Jika $f(2) = 7$ dan $f(4) = 13$, maka rumus fungsi $f(x)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "f(x) = 3x + 1"
            },
            {
              "key": "B",
              "text": "f(x) = 2x + 3"
            },
            {
              "key": "C",
              "text": "f(x) = 3x - 1"
            },
            {
              "key": "D",
              "text": "f(x) = 4x - 1"
            }
          ],
          "correctAnswer": "A",
          "hint": "Eliminasi nilai $a$ dengan mengurangkan persamaan $f(4) - f(2)$.",
          "bestSolution": "**Diketahui:**\n- Fungsi $f(x) = ax + b$.\n- $f(2) = 7$ dan $f(4) = 13$.\n\n**Ditanya:** Rumus fungsi $f(x)$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan kedua nilai ke rumus fungsi:\n$$f(2) = 2a + b = 7$$\n$$f(4) = 4a + b = 13$$\n2. Kurangkan persamaan pertama dari persamaan kedua untuk mengeliminasi $b$:\n$$(4a + b) - (2a + b) = 13 - 7 \\implies 2a = 6 \\implies a = 3$$\n3. Substitusikan $a = 3$ ke $2a + b = 7$:\n$$2(3) + b = 7 \\implies 6 + b = 7 \\implies b = 1$$\n4. Jadi, rumus fungsi yang dimaksud adalah $f(x) = 3x + 1$.\n\n**Jawaban:** $f(x) = 3x + 1$ (Opsi A)."
        },
        {
          "id": "smp8-b4-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah perusahaan taksi memberlakukan tarif awal Rp8.000,00 dan tarif tambahan Rp4.000,00 per kilometer. Jika seorang penumpang menempuh jarak $x$ km, rumus tarif taksi $T(x)$ dan total biaya untuk jarak 12 km adalah...",
          "options": [
            {
              "key": "A",
              "text": "T(x) = 8.000x + 4.000, biaya Rp100.000,00"
            },
            {
              "key": "B",
              "text": "T(x) = 4.000x + 8.000, biaya Rp48.000,00"
            },
            {
              "key": "C",
              "text": "T(x) = 12.000x, biaya Rp144.000,00"
            },
            {
              "key": "D",
              "text": "T(x) = 4.000x + 8.000, biaya Rp56.000,00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Bentuk fungsi biaya linear: $T(x) = \\text{biaya per km} \\times x + \\text{tarif awal}$.",
          "bestSolution": "**Diketahui:**\n- Tarif awal (tetap) = Rp8.000,00.\n- Tarif tambahan per kilometer = Rp4.000,00.\n- Jarak tempuh = $x$ km.\n\n**Ditanya:** Rumus tarif $T(x)$ dan total biaya untuk $x = 12$ km.\n\n**Langkah Penyelesaian:**\n1. Biaya total adalah tarif awal ditambah hasil kali tarif per kilometer dengan jarak $x$, sehingga:\n$$T(x) = 4.000x + 8.000$$\n2. Substitusikan $x = 12$ ke rumus tersebut:\n$$T(12) = 4.000(12) + 8.000$$\n3. Hitung perkalian lalu jumlahkan:\n$$T(12) = 48.000 + 8.000 = 56.000$$\n4. Jadi, total biaya untuk jarak $12$ km adalah Rp56.000,00.\n\n**Jawaban:** $T(x) = 4.000x + 8.000$ dengan biaya Rp56.000,00 (Opsi D)."
        },
        {
          "id": "smp8-b4-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika $f(2x - 3) = 4x + 5$, maka nilai dari $f(5)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "21"
            },
            {
              "key": "B",
              "text": "25"
            },
            {
              "key": "C",
              "text": "17"
            },
            {
              "key": "D",
              "text": "19"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan nilai variabel di dalam tanda kurung fungsi yang bersesuaian dengan argumen yang diminta.",
          "bestSolution": "**Diketahui:**\n- $f(2x - 3) = 4x + 5$.\n- Nilai yang dicari adalah $f(5)$.\n\n**Ditanya:** Nilai $f(5)$.\n\n**Langkah Penyelesaian:**\n1. Agar bagian dalam fungsi menjadi $5$, samakan $2x - 3$ dengan $5$:\n$$2x - 3 = 5 \\implies 2x = 8 \\implies x = 4$$\n2. Substitusikan $x = 4$ ke bentuk $f(2x - 3) = 4x + 5$:\n$$f(5) = 4(4) + 5$$\n3. Hitung hasilnya:\n$$f(5) = 16 + 5 = 21$$\n4. Jadi, nilai $f(5)$ adalah $21$.\n\n**Jawaban:** 21 (Opsi A)."
        },
        {
          "id": "smp8-b4-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Relasi dari himpunan $P = \\{2, 3, 4\\}$ ke himpunan $Q = \\{4, 6, 8\\}$ dinyatakan dengan himpunan pasangan berurutan $\\{(2, 4), (3, 6), (4, 8)\\}$. Aturan relasi yang tepat adalah...",
          "options": [
            {
              "key": "A",
              "text": "Dua kali dari"
            },
            {
              "key": "B",
              "text": "Faktor dari"
            },
            {
              "key": "C",
              "text": "Kurang dari"
            },
            {
              "key": "D",
              "text": "Setengah dari"
            }
          ],
          "correctAnswer": "D",
          "hint": "Bandingkan setiap elemen pertama terhadap pasangannya pada elemen kedua untuk menemukan aturan hubungan yang konsisten bagi semua pasangan.",
          "bestSolution": "**Konsep:** Suatu relasi dapat dinyatakan sebagai aturan yang menghubungkan setiap anggota himpunan pertama dengan anggota himpunan kedua. Untuk menemukan aturannya, periksa hubungan yang konsisten antara angka pertama dan angka kedua pada setiap pasangan.\n\n**Analisis:** Pada pasangan $(2, 4)$, $(3, 6)$, dan $(4, 8)$, perhatikan bahwa anggota pertama selalu setengah dari anggota kedua:\n$$2 = \\frac{1}{2} \\times 4, \\quad 3 = \\frac{1}{2} \\times 6, \\quad 4 = \\frac{1}{2} \\times 8$$\nHubungan ini berlaku untuk semua pasangan. Dengan demikian, aturan relasi dari himpunan $P$ ke himpunan $Q$ adalah \"setengah dari\".\n\n**Jawaban:** Setengah dari (Opsi D)."
        },
        {
          "id": "smp8-b4-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Suatu fungsi linear memiliki rumus $h(x) = px + q$. Jika $h(-2) = -11$ dan $h(3) = 9$, maka nilai dari $p + q$ adalah...",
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
              "text": "-1"
            }
          ],
          "correctAnswer": "B",
          "hint": "Cari nilai $p$ dan $q$ terlebih dahulu dengan metode eliminasi/substitusi.",
          "bestSolution": "**Diketahui:**\n- Fungsi $h(x) = px + q$.\n- $h(-2) = -11$ dan $h(3) = 9$.\n\n**Ditanya:** Nilai $p + q$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan kedua nilai ke rumus fungsi:\n$$h(3) = 3p + q = 9$$\n$$h(-2) = -2p + q = -11$$\n2. Kurangkan persamaan kedua dari persamaan pertama untuk mengeliminasi $q$:\n$$(3p + q) - (-2p + q) = 9 - (-11) \\implies 5p = 20 \\implies p = 4$$\n3. Substitusikan $p = 4$ ke $3p + q = 9$:\n$$3(4) + q = 9 \\implies 12 + q = 9 \\implies q = -3$$\n4. Hitung $p + q$:\n$$p + q = 4 + (-3) = 1$$\n\n**Jawaban:** 1 (Opsi B)."
        },
        {
          "id": "smp8-b4-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Diketahui fungsi $f(x) = ax + b$. Jika $f(1) = 4$ dan $f(x + 2) - f(x) = 6$, maka nilai dari $f(5)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "15"
            },
            {
              "key": "B",
              "text": "18"
            },
            {
              "key": "C",
              "text": "16"
            },
            {
              "key": "D",
              "text": "14"
            }
          ],
          "correctAnswer": "C",
          "hint": "Manfaatkan sifat selisih fungsi $f(x+2) - f(x)$ untuk menentukan nilai gradien $a$.",
          "bestSolution": "**Diketahui:**\n- Fungsi $f(x) = ax + b$.\n- $f(1) = 4$.\n- $f(x + 2) - f(x) = 6$.\n\n**Ditanya:** Nilai $f(5)$.\n\n**Langkah Penyelesaian:**\n1. Uraikan selisih fungsi dengan substitusi rumus $f$:\n$$f(x + 2) - f(x) = [a(x + 2) + b] - [ax + b] = 2a$$\n2. Karena $f(x + 2) - f(x) = 6$, maka:\n$$2a = 6 \\implies a = 3$$\n3. Gunakan $f(1) = 4$ untuk mencari $b$:\n$$f(1) = 3(1) + b = 4 \\implies 3 + b = 4 \\implies b = 1$$\n4. Rumus fungsinya $f(x) = 3x + 1$. Hitung $f(5)$:\n$$f(5) = 3(5) + 1 = 15 + 1 = 16$$\n\n**Jawaban:** 16 (Opsi C)."
        },
        {
          "id": "smp8-b4-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah kolam renang diisi air melalui pompa air. Hubungan antara waktu pengisian $t$ (dalam jam) dan volume air $V$ (dalam liter) dinyatakan dengan $V(t) = 1.200t + 500$. Jika kapasitas maksimal kolam adalah 7.700 liter, waktu yang diperlukan hingga kolam penuh adalah...",
          "options": [
            {
              "key": "A",
              "text": "5,5 jam"
            },
            {
              "key": "B",
              "text": "6 jam"
            },
            {
              "key": "C",
              "text": "6,5 jam"
            },
            {
              "key": "D",
              "text": "7 jam"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan model fungsi linear yang diberikan dan tentukan nilai waktu saat volume mencapai kapasitas maksimal.",
          "bestSolution": "**Diketahui:**\n- Volume air $V(t) = 1.200t + 500$ (dalam liter) dengan $t$ dalam jam.\n- Kapasitas maksimal kolam $= 7.700$ liter.\n\n**Ditanya:** Waktu $t$ agar kolam penuh.\n\n**Langkah Penyelesaian:**\n1. Kolam penuh saat volume mencapai kapasitas maksimal, sehingga $V(t) = 7.700$:\n$$1.200t + 500 = 7.700$$\n2. Kurangi kedua ruas dengan $500$:\n$$1.200t = 7.700 - 500 = 7.200$$\n3. Bagi kedua ruas dengan $1.200$:\n$$t = \\frac{7.200}{1.200} = 6$$\n4. Jadi, waktu yang diperlukan hingga kolam penuh adalah $6$ jam.\n\n**Jawaban:** 6 jam (Opsi B)."
        },
        {
          "id": "smp8-b4-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Fungsi $f$ dinyatakan dengan rumus $f(x) = x^2 - 4x + 3$. Nilai minimum dari fungsi tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "0"
            },
            {
              "key": "B",
              "text": "-2"
            },
            {
              "key": "C",
              "text": "-1"
            },
            {
              "key": "D",
              "text": "3"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan koordinat titik puncak parabola: $x_p = -\\frac{b}{2a}$, lalu cari $f(x_p)$.",
          "bestSolution": "**Diketahui:**\n- Fungsi kuadrat $f(x) = x^2 - 4x + 3$.\n- Koefisiennya $a = 1$, $b = -4$, dan $c = 3$.\n\n**Ditanya:** Nilai minimum fungsi tersebut.\n\n**Langkah Penyelesaian:**\n1. Karena $a = 1 > 0$, grafik parabola terbuka ke atas sehingga memiliki nilai minimum di titik puncak. Absis puncaknya:\n$$x_p = -\\frac{b}{2a} = -\\frac{-4}{2(1)} = \\frac{4}{2} = 2$$\n2. Substitusikan $x = 2$ ke fungsi untuk memperoleh nilai minimum:\n$$f(2) = 2^2 - 4(2) + 3$$\n$$f(2) = 4 - 8 + 3 = -1$$\n3. Jadi, nilai minimum fungsi adalah $-1$.\n\n**Jawaban:** -1 (Opsi C)."
        },
        {
          "id": "smp8-b4-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Diketahui himpunan pasangan berurutan yang merupakan korespondensi satu-satu adalah $R = \\{(1, 4), (2, a), (3, 6), (4, 7)\\}$. Jika kodomainnya adalah $\\{4, 5, 6, 7\\}$, maka nilai $a$ adalah...",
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
              "text": "7"
            }
          ],
          "correctAnswer": "A",
          "hint": "Pada korespondensi satu-satu, seluruh elemen kodomain harus digunakan tepat satu kali.",
          "bestSolution": "**Konsep:** Pada korespondensi satu-satu, setiap anggota domain dipasangkan dengan tepat satu anggota kodomain dan setiap anggota kodomain harus terpakai tepat satu kali. Oleh sebab itu, tidak boleh ada dua pasangan yang memiliki elemen kedua sama.\n\n**Analisis:** Diketahui $R = \\{(1, 4), (2, a), (3, 6), (4, 7)\\}$ dengan kodomain $\\{4, 5, 6, 7\\}$. Elemen kodomain yang sudah terpakai pada pasangan lain adalah $4$, $6$, dan $7$. Satu-satunya anggota kodomain yang belum memiliki pasangan adalah $5$. Karena itu, pasangan $(2, a)$ harus memasangkan $2$ dengan $5$, sehingga $a = 5$.\n\n**Jawaban:** 5 (Opsi A)."
        },
        {
          "id": "smp8-b4-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jika $f(x) = \\frac{2x + 1}{x - 3}$ dengan $x \\neq 3$, maka nilai $k$ yang memenuhi $f(k) = 5$ adalah...",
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
              "text": "\\frac{14}{3}"
            },
            {
              "key": "D",
              "text": "\\frac{16}{3}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Substitusikan nilai ke dalam fungsi pecahan dan selesaikan persamaan pecahan tersebut.",
          "bestSolution": "**Diketahui:**\n- Fungsi $f(x) = \\frac{2x + 1}{x - 3}$ dengan $x \\neq 3$.\n- $f(k) = 5$.\n\n**Ditanya:** Nilai $k$.\n\n**Langkah Penyelesaian:**\n1. Substitusikan $x = k$ ke rumus fungsi dan samakan dengan $5$:\n$$\\frac{2k + 1}{k - 3} = 5$$\n2. Kalikan kedua ruas dengan $k - 3$ (dengan syarat $k \\neq 3$):\n$$2k + 1 = 5(k - 3)$$\n3. Jabarkan ruas kanan:\n$$2k + 1 = 5k - 15$$\n4. Kumpulkan variabel $k$ di satu ruas dan konstanta di ruas lain:\n$$1 + 15 = 5k - 2k \\implies 16 = 3k \\implies k = \\frac{16}{3}$$\n5. Nilai $k = \\frac{16}{3}$ tidak sama dengan $3$, sehingga memenuhi syarat penyebut.\n\n**Jawaban:** $\\frac{16}{3}$ (Opsi D)."
        }
      ]
    },
    {
      "id": "smp8-bab5-persamaan-garis-lurus",
      "title": "Bab 5: Persamaan Garis Lurus",
      "summary": {
        "overview": "Ketika sebuah mobil melaju menaiki tanjakan bukit yang terjal atau sebuah pesawat komersial lepas landas perlahan menanjak ke angkasa, terdapat sudut kemiringan tertentu yang diukur terhadap permukaan tanah datar. Tingkat kemiringan atau kecuraman suatu garis pada bidang koordinat inilah yang dalam matematika disebut sebagai Gradien (Kemiringan Garis).\n\nPersamaan Garis Lurus (PGL) adalah fondasi utama yang menghubungkan aljabar dengan geometri analitis. Hubungan antara tarif taksi berbasis argo per kilometer perjalanan, laju konsumsi bensin kendaraan terhadap jarak tempuh, hingga grafik pemanasan air terhadap waktu, seluruhnya digambarkan sebagai garis lurus pada bidang Cartesius. Memahami gradien memungkinkan kita memprediksi laju perubahan nilai variabel secara akurat.\n\nBab ini menuntun siswa Kelas 8 memahami bentuk eksplisit ($y = mx + c$) dan bentuk implisit ($ax + by + c = 0$) persamaan garis lurus, menghitung gradien melalui dua titik koordinat, menyusun persamaan garis yang melalui satu atau dua titik, serta menguasai hubungan geometris antara dua garis yang saling sejajar ($m_1 = m_2$) dan dua garis yang saling tegak lurus ($m_1 \\times m_2 = -1$).",
        "coreConcepts": [
          "Bentuk Persamaan Garis Lurus: Bentuk eksplisit $y = mx + c$, di mana $m$ adalah gradien dan $c$ adalah titik potong garis pada sumbu-$y$ di titik $(0, c)$. Bentuk implisit: $ax + by + c = 0$, dengan gradien $m = -\\frac{a}{b}$.",
          "Gradien (Kemiringan Garis $m$): Rasio perubahan nilai vertikal ($\\Delta y$) terhadap perubahan nilai horizontal ($\\Delta x$):\n- Melalui dua titik $(x_1, y_1)$ dan $(x_2, y_2)$: $m = \\frac{y_2 - y_1}{x_2 - x_1}$.\n- Garis miring ke kanan atas bernilai positif ($m > 0$), miring ke kiri atas bernilai negatif ($m < 0$), horizontal bernilai nol ($m = 0$), dan vertikal tidak terdefinisi.",
          "Menyusun Persamaan Garis Lurus:\n- Melalui satu titik $(x_1, y_1)$ dengan gradien $m$: $y - y_1 = m(x - x_1)$.\n- Melalui dua titik $(x_1, y_1)$ dan $(x_2, y_2)$: $\\frac{y - y_1}{y_2 - y_1} = \\frac{x - x_1}{x_2 - x_1}$.",
          "Hubungan Dua Garis Lurus:\n- Dua garis SEJAJAR memiliki gradien yang sama persis: $m_1 = m_2$.\n- Dua garis saling TEGAK LURUS hasil kali gradiennya bernilai $-1$: $m_1 \\times m_2 = -1$ atau $m_2 = -\\frac{1}{m_1}$."
        ],
        "workedExamples": [
          {
            "title": "Menghitung Gradien Garis Melalui Dua Titik Koordinat",
            "problem": "Tentukan gradien garis lurus yang melalui titik $A(2, -3)$ dan titik $B(6, 5)$.",
            "solution": "Langkah 1: Identifikasi koordinat titik:\n$$x_1 = 2, \\quad y_1 = -3, \\quad x_2 = 6, \\quad y_2 = 5$$\n\nLangkah 2: Terapkan rumus gradien:\n$$m = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{5 - (-3)}{6 - 2}$$\n\nLangkah 3: Hitung nilai pecahan:\n$$m = \\frac{5 + 3}{4} = \\frac{8}{4} = 2$$\nGradien garis tersebut adalah **$m = 2$**."
          },
          {
            "title": "Menyusun Persamaan Garis Tegak Lurus",
            "problem": "Tentukan persamaan garis lurus yang melalui titik $(3, 1)$ dan tegak lurus dengan garis $y = -\\frac{1}{2}x + 4$.",
            "solution": "Langkah 1: Tentukan gradien garis acuan:\n$$m_1 = -\\frac{1}{2}$$\n\nLangkah 2: Karena kedua garis saling tegak lurus, maka:\n$$m_1 \\times m_2 = -1 \\implies -\\frac{1}{2} \\times m_2 = -1 \\implies m_2 = 2$$\n\nLangkah 3: Gunakan rumus persamaan garis melalui titik $(x_1, y_1) = (3, 1)$ dengan gradien $m = 2$:\n$$y - y_1 = m(x - x_1)$$\n$$y - 1 = 2(x - 3)$$\n$$y - 1 = 2x - 6 \\implies y = 2x - 5$$\nPersamaan garisnya adalah **$y = 2x - 5$**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Gradien Dua Titik",
            "formula": "m = \\frac{y_2 - y_1}{x_2 - x_1}"
          },
          {
            "label": "Gradien Bentuk Implisit",
            "formula": "ax + by + c = 0 \\implies m = -\\frac{a}{b}"
          },
          {
            "label": "Persamaan Garis Titik & Gradien",
            "formula": "y - y_1 = m(x - x_1)"
          },
          {
            "label": "Garis Tegak Lurus",
            "formula": "m_1 \\times m_2 = -1"
          }
        ],
        "misconceptions": [
          "Tertukar rumus selisih ordinat dan absis saat menghitung gradien: yang berada di pembilang adalah $\\Delta y$ dan di penyebut adalah $\\Delta x$, bukan sebaliknya.",
          "Salah menentukan gradien garis tegak lurus: hanya mengubah tandanya tanpa membalikkan pecahannya."
        ],
        "tutorTip": "Trik cepat gradien tegak lurus: 'Lawan dan Balik'! Jika gradien garis awal adalah $\\frac{2}{3}$, maka gradien garis tegak lurusnya adalah lawannya (negatif) dan dibalik menjadi $-\\frac{3}{2}$."
      },
      "questions": [
        {
          "id": "smp8-b5-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Gradien dari persamaan garis lurus $y = 3x - 5$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "-5"
            },
            {
              "key": "B",
              "text": "-3"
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
          "correctAnswer": "C",
          "hint": "Pada bentuk eksplisit $y = mx + c$, gradien garis adalah koefisien dari variabel $x$.",
          "bestSolution": "**Diketahui:**\n- Persamaan garis $y = 3x - 5$.\n- Bentuk umum persamaan garis $y = mx + c$, dengan $m$ adalah gradien dan $c$ adalah konstanta.\n\n**Ditanya:** Gradien garis tersebut.\n\n**Langkah Penyelesaian:**\n1. Bandingkan persamaan yang diketahui dengan bentuk umum $y = mx + c$. Pada $y = 3x - 5$, koefisien dari $x$ adalah $3$.\n2. Oleh karena itu, gradiennya adalah:\n$$m = 3$$\n3. Konstanta $-5$ hanyalah titik potong dengan sumbu-Y, bukan gradien.\n\n**Jawaban:** 3 (Opsi C)."
        },
        {
          "id": "smp8-b5-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Gradien garis yang melalui titik asal $O(0,0)$ dan titik $P(4, 8)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "2"
            },
            {
              "key": "B",
              "text": "$\\frac{1}{2}$"
            },
            {
              "key": "C",
              "text": "4"
            },
            {
              "key": "D",
              "text": "-2"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus gradien garis yang melalui titik asal $(0,0)$ dan titik $(x, y)$, yaitu $m = \\frac{y}{x}$.",
          "bestSolution": "**Diketahui:**\n- Titik asal $O(0, 0)$.\n- Titik $P(4, 8)$.\n\n**Ditanya:** Gradien garis yang melalui $O$ dan $P$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus gradien garis melalui dua titik $(x_1, y_1)$ dan $(x_2, y_2)$:\n$$m = \\frac{y_2 - y_1}{x_2 - x_1}$$\n2. Substitusikan $O(0, 0)$ dan $P(4, 8)$:\n$$m = \\frac{8 - 0}{4 - 0}$$\n3. Hitung selisih dan bagi:\n$$m = \\frac{8}{4} = 2$$\n4. Jadi, garis tersebut naik 2 satuan vertikal untuk setiap 1 satuan horizontal, sehingga gradiennya $2$.\n\n**Jawaban:** 2 (Opsi A)."
        },
        {
          "id": "smp8-b5-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Gradien garis dari persamaan linear $2x + 4y - 8 = 0$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{1}{2}$"
            },
            {
              "key": "B",
              "text": "-2"
            },
            {
              "key": "C",
              "text": "2"
            },
            {
              "key": "D",
              "text": "$-\\frac{1}{2}$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Ubah persamaan ke bentuk $y = mx + c$ atau gunakan rumus gradien $m = -\\frac{a}{b}$ dari bentuk $ax + by + c = 0$.",
          "bestSolution": "**Diketahui:**\n- Persamaan linear $2x + 4y - 8 = 0$.\n- Bentuk implisit $ax + by + c = 0$ dengan $a = 2$, $b = 4$, dan $c = -8$.\n\n**Ditanya:** Gradien garis tersebut.\n\n**Langkah Penyelesaian:**\n1. Pada bentuk $ax + by + c = 0$, gradien garis dihitung dengan rumus:\n$$m = -\\frac{a}{b}$$\n2. Substitusikan $a = 2$ dan $b = 4$:\n$$m = -\\frac{2}{4}$$\n3. Sederhanakan pecahan tersebut:\n$$m = -\\frac{1}{2}$$\n4. Sebagai pemeriksaan, ubah persamaan menjadi $4y = -2x + 8$, lalu $y = -\\frac{1}{2}x + 2$, yang memang bergradien $-\\frac{1}{2}$.\n\n**Jawaban:** $-\\frac{1}{2}$ (Opsi D)."
        },
        {
          "id": "smp8-b5-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Persamaan garis lurus yang melalui titik $(2, 3)$ dan sejajar dengan garis $y = 2x + 1$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$y = 2x + 1$"
            },
            {
              "key": "B",
              "text": "$y = -\\frac{1}{2}x + 4$"
            },
            {
              "key": "C",
              "text": "$y = 2x - 7$"
            },
            {
              "key": "D",
              "text": "$y = 2x - 1$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Dua garis sejajar memiliki gradien yang sama; tentukan gradien garis asal lalu susun persamaan dengan rumus $y - y_1 = m(x - x_1)$.",
          "bestSolution": "**Diketahui:**\n- Garis yang dicari melalui titik $(2, 3)$.\n- Garis tersebut sejajar dengan garis $y = 2x + 1$.\n\n**Ditanya:** Persamaan garis yang dimaksud.\n\n**Langkah Penyelesaian:**\n1. Garis $y = 2x + 1$ memiliki gradien $m = 2$. Karena dua garis sejajar bergradien sama, maka garis baru juga bergradien $m = 2$.\n2. Gunakan rumus persamaan garis melalui titik $(x_1, y_1)$ dengan gradien $m$:\n$$y - y_1 = m(x - x_1)$$\n3. Substitusikan $x_1 = 2$, $y_1 = 3$, dan $m = 2$:\n$$y - 3 = 2(x - 2)$$\n4. Jabarkan dan susun ke bentuk $y = mx + c$:\n$$y - 3 = 2x - 4 \\implies y = 2x - 4 + 3 \\implies y = 2x - 1$$\n5. Jadi, persamaan garisnya adalah $y = 2x - 1$.\n\n**Jawaban:** $y = 2x - 1$ (Opsi D)."
        },
        {
          "id": "smp8-b5-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Gradien garis dengan persamaan $y = 4x - 7$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "-7"
            },
            {
              "key": "B",
              "text": "4"
            },
            {
              "key": "C",
              "text": "-4"
            },
            {
              "key": "D",
              "text": "\\frac{1}{4}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Bentuk umum persamaan garis adalah $y = mx + c$, di mana $m$ adalah gradien.",
          "bestSolution": "**Diketahui:**\n- Persamaan garis $y = 4x - 7$.\n- Bentuk umum garis lurus $y = mx + c$.\n\n**Ditanya:** Gradien garis tersebut.\n\n**Langkah Penyelesaian:**\n1. Pada bentuk $y = mx + c$, gradien ditentukan oleh koefisien variabel $x$, yaitu $m$.\n2. Bandingkan $y = 4x - 7$ dengan bentuk umum tersebut, sehingga diperoleh:\n$$m = 4$$\n3. Angka $-7$ merupakan konstanta atau titik potong sumbu-Y, bukan gradien.\n\n**Jawaban:** 4 (Opsi B)."
        },
        {
          "id": "smp8-b5-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Gradien garis yang melalui titik $A(2, 3)$ dan $B(6, 11)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "3"
            },
            {
              "key": "B",
              "text": "\\frac{1}{2}"
            },
            {
              "key": "C",
              "text": "4"
            },
            {
              "key": "D",
              "text": "2"
            }
          ],
          "correctAnswer": "D",
          "hint": "Rumus gradien dua titik: $m = \\frac{y_2 - y_1}{x_2 - x_1}$.",
          "bestSolution": "**Diketahui:**\n- Titik $A(2, 3)$ dan titik $B(6, 11)$.\n\n**Ditanya:** Gradien garis yang melalui $A$ dan $B$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus gradien melalui dua titik:\n$$m = \\frac{y_2 - y_1}{x_2 - x_1}$$\n2. Substitusikan $(x_1, y_1) = (2, 3)$ dan $(x_2, y_2) = (6, 11)$:\n$$m = \\frac{11 - 3}{6 - 2}$$\n3. Hitung selisih pembilang dan penyebut:\n$$m = \\frac{8}{4} = 2$$\n4. Jadi, gradien garis yang melalui kedua titik tersebut adalah $2$.\n\n**Jawaban:** 2 (Opsi D)."
        },
        {
          "id": "smp8-b5-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Gradien garis dengan bentuk persamaan implisit $3x + 2y - 6 = 0$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "-\\frac{3}{2}"
            },
            {
              "key": "B",
              "text": "\\frac{3}{2}"
            },
            {
              "key": "C",
              "text": "-\\frac{2}{3}"
            },
            {
              "key": "D",
              "text": "\\frac{2}{3}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ubah persamaan ke bentuk $y = mx + c$ atau gunakan rumus cepat $m = -\\frac{a}{b}$.",
          "bestSolution": "**Diketahui:**\n- Persamaan garis $3x + 2y - 6 = 0$.\n\n**Ditanya:** Gradien garis tersebut.\n\n**Langkah Penyelesaian:**\n1. Ubah persamaan ke bentuk eksplisit $y = mx + c$. Pindahkan $3x$ dan $-6$ ke ruas kanan:\n$$2y = -3x + 6$$\n2. Bagi kedua ruas dengan $2$:\n$$y = -\\frac{3}{2}x + 3$$\n3. Koefisien variabel $x$ adalah gradien, sehingga:\n$$m = -\\frac{3}{2}$$\n4. Jadi, gradien garis tersebut adalah $-\\frac{3}{2}$.\n\n**Jawaban:** $-\\frac{3}{2}$ (Opsi A)."
        },
        {
          "id": "smp8-b5-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Titik potong garis $2x - 3y = 12$ dengan sumbu-X dan sumbu-Y berturut-turut adalah...",
          "options": [
            {
              "key": "A",
              "text": "(0, 6) dan (-4, 0)"
            },
            {
              "key": "B",
              "text": "(6, 0) dan (0, -4)"
            },
            {
              "key": "C",
              "text": "(4, 0) dan (0, -6)"
            },
            {
              "key": "D",
              "text": "(6, 0) dan (0, 4)"
            }
          ],
          "correctAnswer": "B",
          "hint": "Potong sumbu-X saat $y = 0$, potong sumbu-Y saat $x = 0$.",
          "bestSolution": "**Diketahui:**\n- Persamaan garis $2x - 3y = 12$.\n\n**Ditanya:** Titik potong dengan sumbu-X dan sumbu-Y berturut-turut.\n\n**Langkah Penyelesaian:**\n1. Titik potong dengan sumbu-X terjadi saat $y = 0$. Substitusikan $y = 0$:\n$$2x - 3(0) = 12 \\implies 2x = 12 \\implies x = 6$$\nJadi, titik potong sumbu-X adalah $(6, 0)$.\n2. Titik potong dengan sumbu-Y terjadi saat $x = 0$. Substitusikan $x = 0$:\n$$2(0) - 3y = 12 \\implies -3y = 12 \\implies y = -4$$\nJadi, titik potong sumbu-Y adalah $(0, -4)$.\n3. Dengan demikian, titik potongnya berturut-turut adalah $(6, 0)$ dan $(0, -4)$.\n\n**Jawaban:** $(6, 0)$ dan $(0, -4)$ (Opsi B)."
        },
        {
          "id": "smp8-b5-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Persamaan garis yang bergradien 3 dan melalui titik $(2, 5)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "y = 3x + 1"
            },
            {
              "key": "B",
              "text": "y = 3x - 1"
            },
            {
              "key": "C",
              "text": "y = 3x - 5"
            },
            {
              "key": "D",
              "text": "y = 2x + 1"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus persamaan garis satu titik: $y - y_1 = m(x - x_1)$.",
          "bestSolution": "**Diketahui:**\n- Gradien garis $m = 3$.\n- Garis melalui titik $(2, 5)$.\n\n**Ditanya:** Persamaan garis tersebut.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus persamaan garis melalui satu titik:\n$$y - y_1 = m(x - x_1)$$\n2. Substitusikan $m = 3$, $x_1 = 2$, dan $y_1 = 5$:\n$$y - 5 = 3(x - 2)$$\n3. Jabarkan ruas kanan:\n$$y - 5 = 3x - 6$$\n4. Tambahkan $5$ pada kedua ruas:\n$$y = 3x - 6 + 5 \\implies y = 3x - 1$$\n5. Jadi, persamaan garisnya adalah $y = 3x - 1$.\n\n**Jawaban:** $y = 3x - 1$ (Opsi B)."
        },
        {
          "id": "smp8-b5-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dua buah garis dikatakan saling sejajar jika...",
          "options": [
            {
              "key": "A",
              "text": "Gradien kedua garis bernilai sama (m1 = m2)"
            },
            {
              "key": "B",
              "text": "Hasil kali gradiennya bernilai -1 (m1 . m2 = -1)"
            },
            {
              "key": "C",
              "text": "Kedua garis berpotongan di titik (0, 0)"
            },
            {
              "key": "D",
              "text": "Jumlah gradiennya sama dengan 0"
            }
          ],
          "correctAnswer": "A",
          "hint": "Syarat dua garis sejajar adalah memiliki kemiringan (gradien) yang sama persis.",
          "bestSolution": "**Konsep:** Gradien menyatakan kemiringan suatu garis. Dua garis yang saling sejajar memiliki arah kemiringan yang sama, sehingga gradien keduanya sama besar dan bertanda sama. Syarat ini ditulis $m_1 = m_2$.\n\n**Analisis:** Pilihan A menyatakan $m_1 = m_2$, yang tepat sebagai syarat dua garis sejajar. Pilihan B, yaitu $m_1 \\cdot m_2 = -1$, adalah syarat dua garis tegak lurus, bukan sejajar. Pilihan C dan D tidak berkaitan dengan kesejajaran garis. Jadi, dua garis sejajar jika gradien kedua garis bernilai sama.\n\n**Jawaban:** Gradien kedua garis bernilai sama, $m_1 = m_2$ (Opsi A)."
        },
        {
          "id": "smp8-b5-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Persamaan garis yang melalui titik $(3, -2)$ dan sejajar dengan garis $y = 2x + 7$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "y = 2x + 8"
            },
            {
              "key": "B",
              "text": "y = -2x - 8"
            },
            {
              "key": "C",
              "text": "y = 2x - 4"
            },
            {
              "key": "D",
              "text": "y = 2x - 8"
            }
          ],
          "correctAnswer": "D",
          "hint": "Identifikasi gradien garis pertama (sejajar berarti gradiennya sama), lalu gunakan persamaan garis melalui satu titik.",
          "bestSolution": "**Diketahui:**\n- Garis melalui titik $(3, -2)$.\n- Garis sejajar dengan $y = 2x + 7$.\n\n**Ditanya:** Persamaan garis yang dimaksud.\n\n**Langkah Penyelesaian:**\n1. Gradien garis $y = 2x + 7$ adalah $m = 2$. Karena sejajar, garis baru juga memiliki gradien $m = 2$.\n2. Gunakan rumus $y - y_1 = m(x - x_1)$ dengan titik $(3, -2)$:\n$$y - (-2) = 2(x - 3)$$\n3. Sederhanakan tanda negatif dan jabarkan:\n$$y + 2 = 2x - 6$$\n4. Kurangi kedua ruas dengan $2$:\n$$y = 2x - 6 - 2 \\implies y = 2x - 8$$\n5. Jadi, persamaan garisnya adalah $y = 2x - 8$.\n\n**Jawaban:** $y = 2x - 8$ (Opsi D)."
        },
        {
          "id": "smp8-b5-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Persamaan garis yang melalui titik $(1, 4)$ dan tegak lurus dengan garis $y = -\\frac{1}{3}x + 2$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "y = -3x + 7"
            },
            {
              "key": "B",
              "text": "y = 3x - 1"
            },
            {
              "key": "C",
              "text": "y = 3x + 1"
            },
            {
              "key": "D",
              "text": "y = \\frac{1}{3}x + 4"
            }
          ],
          "correctAnswer": "C",
          "hint": "Dua garis saling tegak lurus memenuhi $m_1 \\times m_2 = -1$. Tentukan gradien garis pertama terlebih dahulu.",
          "bestSolution": "**Diketahui:**\n- Garis melalui titik $(1, 4)$.\n- Garis tegak lurus dengan garis $y = -\\frac{1}{3}x + 2$.\n\n**Ditanya:** Persamaan garis yang dimaksud.\n\n**Langkah Penyelesaian:**\n1. Gradien garis pertama adalah $m_1 = -\\frac{1}{3}$. Dua garis tegak lurus memenuhi $m_1 \\cdot m_2 = -1$, sehingga:\n$$m_2 = -\\frac{1}{m_1} = -\\frac{1}{-\\frac{1}{3}} = 3$$\n2. Gunakan rumus persamaan garis melalui $(1, 4)$ dengan gradien $m_2 = 3$:\n$$y - 4 = 3(x - 1)$$\n3. Jabarkan ruas kanan:\n$$y - 4 = 3x - 3$$\n4. Tambahkan $4$ pada kedua ruas:\n$$y = 3x - 3 + 4 \\implies y = 3x + 1$$\n5. Jadi, persamaan garisnya adalah $y = 3x + 1$.\n\n**Jawaban:** $y = 3x + 1$ (Opsi C)."
        },
        {
          "id": "smp8-b5-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Persamaan garis lurus yang melalui dua titik $A(1, 2)$ dan $B(3, 8)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "y = 3x - 1"
            },
            {
              "key": "B",
              "text": "y = 3x + 1"
            },
            {
              "key": "C",
              "text": "y = 2x + 2"
            },
            {
              "key": "D",
              "text": "y = 4x - 2"
            }
          ],
          "correctAnswer": "A",
          "hint": "Hitung gradien dari dua titik dengan $m = \\frac{y_2 - y_1}{x_2 - x_1}$, lalu susun persamaan garis melalui salah satu titik.",
          "bestSolution": "**Diketahui:**\n- Garis melalui titik $A(1, 2)$ dan $B(3, 8)$.\n\n**Ditanya:** Persamaan garis lurus tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung gradien garis melalui dua titik:\n$$m = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{8 - 2}{3 - 1}$$\n$$m = \\frac{6}{2} = 3$$\n2. Gunakan rumus $y - y_1 = m(x - x_1)$ dengan titik $A(1, 2)$:\n$$y - 2 = 3(x - 1)$$\n3. Jabarkan dan susun:\n$$y - 2 = 3x - 3 \\implies y = 3x - 3 + 2 \\implies y = 3x - 1$$\n4. Jadi, persamaan garis melalui kedua titik tersebut adalah $y = 3x - 1$.\n\n**Jawaban:** $y = 3x - 1$ (Opsi A)."
        },
        {
          "id": "smp8-b5-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah mobil bergerak dengan kecepatan tetap. Jarak tempuh $s$ (km) setelah waktu $t$ (jam) dinyatakan oleh garis lurus pada grafik koordinat. Jika pada $t = 2$ jaraknya 120 km dan pada $t = 5$ jaraknya 300 km, kecepatan tetap mobil tersebut (gradien garis) adalah...",
          "options": [
            {
              "key": "A",
              "text": "50 km/jam"
            },
            {
              "key": "B",
              "text": "60 km/jam"
            },
            {
              "key": "C",
              "text": "70 km/jam"
            },
            {
              "key": "D",
              "text": "80 km/jam"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kecepatan adalah gradien garis jarak-waktu: $v = \\frac{s_2 - s_1}{t_2 - t_1}$.",
          "bestSolution": "**Diketahui:**\n- Pada $t_1 = 2$ jam, jarak $s_1 = 120$ km.\n- Pada $t_2 = 5$ jam, jarak $s_2 = 300$ km.\n- Kecepatan tetap merupakan gradien garis jarak terhadap waktu.\n\n**Ditanya:** Kecepatan tetap mobil.\n\n**Langkah Penyelesaian:**\n1. Gradien garis pada grafik jarak-waktu adalah perubahan jarak dibagi perubahan waktu:\n$$v = \\frac{s_2 - s_1}{t_2 - t_1}$$\n2. Substitusikan data yang diketahui:\n$$v = \\frac{300 - 120}{5 - 2}$$\n3. Hitung selisih lalu bagi:\n$$v = \\frac{180}{3} = 60$$\n4. Satuannya km per jam, sehingga kecepatan tetap mobil adalah $60$ km/jam.\n\n**Jawaban:** 60 km/jam (Opsi B)."
        },
        {
          "id": "smp8-b5-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Titik $P(a, 5)$ terletak pada garis $2x + 3y = 19$. Nilai dari $a$ adalah...",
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
              "text": "4"
            }
          ],
          "correctAnswer": "B",
          "hint": "Substitusikan titik $(a, 5)$ ke dalam persamaan garis.",
          "bestSolution": "**Diketahui:**\n- Titik $P(a, 5)$ terletak pada garis $2x + 3y = 19$.\n\n**Ditanya:** Nilai $a$.\n\n**Langkah Penyelesaian:**\n1. Karena titik $P(a, 5)$ berada pada garis, substitusikan $x = a$ dan $y = 5$ ke persamaan garis:\n$$2a + 3(5) = 19$$\n2. Hitung perkaliannya:\n$$2a + 15 = 19$$\n3. Kurangi kedua ruas dengan $15$:\n$$2a = 19 - 15 \\implies 2a = 4$$\n4. Bagi kedua ruas dengan $2$:\n$$a = \\frac{4}{2} = 2$$\n\n**Jawaban:** 2 (Opsi B)."
        },
        {
          "id": "smp8-b5-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Titik potong antara garis $y = 2x - 1$ dan garis $x + y = 5$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "(2, 3)"
            },
            {
              "key": "B",
              "text": "(3, 2)"
            },
            {
              "key": "C",
              "text": "(1, 4)"
            },
            {
              "key": "D",
              "text": "(4, 1)"
            }
          ],
          "correctAnswer": "A",
          "hint": "Substitusikan persamaan pertama ke dalam persamaan kedua untuk mencari nilai x terlebih dahulu.",
          "bestSolution": "**Diketahui:**\n- Garis pertama $y = 2x - 1$.\n- Garis kedua $x + y = 5$.\n\n**Ditanya:** Titik potong kedua garis.\n\n**Langkah Penyelesaian:**\n1. Substitusikan $y = 2x - 1$ dari persamaan pertama ke persamaan kedua:\n$$x + (2x - 1) = 5$$\n2. Gabungkan suku sejenis:\n$$3x - 1 = 5$$\n3. Tambahkan $1$ pada kedua ruas, lalu bagi dengan $3$:\n$$3x = 6 \\implies x = 2$$\n4. Substitusikan $x = 2$ ke $y = 2x - 1$:\n$$y = 2(2) - 1 = 4 - 1 = 3$$\n5. Jadi, titik potongnya adalah $(2, 3)$.\n\n**Jawaban:** $(2, 3)$ (Opsi A)."
        },
        {
          "id": "smp8-b5-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Persamaan garis yang melalui titik $(4, -1)$ dan tegak lurus terhadap garis $2x - 5y + 10 = 0$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "5x - 2y - 22 = 0"
            },
            {
              "key": "B",
              "text": "2x + 5y - 3 = 0"
            },
            {
              "key": "C",
              "text": "5x + 2y - 18 = 0"
            },
            {
              "key": "D",
              "text": "5x + 2y + 18 = 0"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tentukan gradien garis yang diketahui, lalu cari gradien garis tegak lurusnya menggunakan syarat $m_1 \\times m_2 = -1$.",
          "bestSolution": "**Diketahui:**\n- Garis melalui titik $(4, -1)$.\n- Garis tegak lurus dengan $2x - 5y + 10 = 0$.\n\n**Ditanya:** Persamaan garis tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan gradien garis $2x - 5y + 10 = 0$ dengan mengubahnya ke bentuk $y = mx + c$:\n$$5y = 2x + 10 \\implies y = \\frac{2}{5}x + 2$$\nJadi, $m_1 = \\frac{2}{5}$.\n2. Karena tegak lurus, $m_1 \\cdot m_2 = -1$, sehingga:\n$$m_2 = -\\frac{1}{m_1} = -\\frac{1}{\\frac{2}{5}} = -\\frac{5}{2}$$\n3. Gunakan rumus $y - y_1 = m(x - x_1)$ dengan titik $(4, -1)$:\n$$y - (-1) = -\\frac{5}{2}(x - 4) \\implies y + 1 = -\\frac{5}{2}(x - 4)$$\n4. Kalikan kedua ruas dengan $2$:\n$$2y + 2 = -5(x - 4) = -5x + 20$$\n5. Pindahkan semua suku ke satu ruas:\n$$5x + 2y + 2 - 20 = 0 \\implies 5x + 2y - 18 = 0$$\n\n**Jawaban:** $5x + 2y - 18 = 0$ (Opsi C)."
        },
        {
          "id": "smp8-b5-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Luas daerah segitiga yang dibentuk oleh garis $3x + 4y = 24$, sumbu-X, dan sumbu-Y adalah...",
          "options": [
            {
              "key": "A",
              "text": "12 satuan luas"
            },
            {
              "key": "B",
              "text": "48 satuan luas"
            },
            {
              "key": "C",
              "text": "36 satuan luas"
            },
            {
              "key": "D",
              "text": "24 satuan luas"
            }
          ],
          "correctAnswer": "D",
          "hint": "Cari titik potong garis dengan kedua sumbu koordinat sebagai panjang alas dan tinggi segitiga.",
          "bestSolution": "**Diketahui:**\n- Garis $3x + 4y = 24$.\n- Daerah segitiga dibatasi garis tersebut, sumbu-X, dan sumbu-Y.\n\n**Ditanya:** Luas daerah segitiga yang terbentuk.\n\n**Langkah Penyelesaian:**\n1. Cari titik potong dengan sumbu-X dengan mensubstitusikan $y = 0$:\n$$3x + 4(0) = 24 \\implies 3x = 24 \\implies x = 8$$\nTitik potongnya $(8, 0)$, sehingga panjang alas segitiga $= 8$ satuan.\n2. Cari titik potong dengan sumbu-Y dengan mensubstitusikan $x = 0$:\n$$3(0) + 4y = 24 \\implies 4y = 24 \\implies y = 6$$\nTitik potongnya $(0, 6)$, sehingga tinggi segitiga $= 6$ satuan.\n3. Luas segitiga siku-siku di titik asal dihitung dengan:\n$$L = \\frac{1}{2} \\times \\text{alas} \\times \\text{tinggi} = \\frac{1}{2} \\times 8 \\times 6 = 24$$\nJadi, luasnya $24$ satuan luas.\n\n**Jawaban:** 24 satuan luas (Opsi D)."
        },
        {
          "id": "smp8-b5-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Garis $g$ melalui titik $(2, k)$ dan $(4, 7)$ memiliki gradien yang sama dengan garis yang melalui titik $(-1, 1)$ dan $(1, 5)$. Nilai dari $k$ adalah...",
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
              "text": "3"
            },
            {
              "key": "D",
              "text": "5"
            }
          ],
          "correctAnswer": "C",
          "hint": "Hitung gradien kedua titik yang diketahui, lalu samakan.",
          "bestSolution": "**Diketahui:**\n- Garis $g$ melalui titik $(2, k)$ dan $(4, 7)$.\n- Garis $g$ memiliki gradien yang sama dengan garis melalui $(-1, 1)$ dan $(1, 5)$.\n\n**Ditanya:** Nilai $k$.\n\n**Langkah Penyelesaian:**\n1. Hitung gradien garis pembanding melalui $(-1, 1)$ dan $(1, 5)$:\n$$m = \\frac{5 - 1}{1 - (-1)} = \\frac{4}{2} = 2$$\n2. Hitung gradien garis $g$ melalui $(2, k)$ dan $(4, 7)$:\n$$m_g = \\frac{7 - k}{4 - 2} = \\frac{7 - k}{2}$$\n3. Karena gradiennya sama, samakan $m_g$ dengan $2$:\n$$\\frac{7 - k}{2} = 2$$\n4. Kalikan kedua ruas dengan $2$, lalu selesaikan:\n$$7 - k = 4 \\implies k = 7 - 4 = 3$$\n\n**Jawaban:** 3 (Opsi C)."
        },
        {
          "id": "smp8-b5-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jarak antara titik asal $(0, 0)$ ke garis $3x + 4y - 20 = 0$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "5 satuan"
            },
            {
              "key": "B",
              "text": "3 satuan"
            },
            {
              "key": "C",
              "text": "4 satuan"
            },
            {
              "key": "D",
              "text": "2 satuan"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus jarak titik $(x_0, y_0)$ ke garis $ax + by + c = 0$: $d = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$.",
          "bestSolution": "**Diketahui:**\n- Titik asal $(x_0, y_0) = (0, 0)$.\n- Garis $3x + 4y - 20 = 0$ dengan $a = 3$, $b = 4$, dan $c = -20$.\n\n**Ditanya:** Jarak dari titik asal ke garis tersebut.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus jarak titik $(x_0, y_0)$ ke garis $ax + by + c = 0$:\n$$d = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$$\n2. Substitusikan nilai-nilai yang diketahui:\n$$d = \\frac{|3(0) + 4(0) + (-20)|}{\\sqrt{3^2 + 4^2}}$$\n3. Hitung bagian dalam nilai mutlak dan akarnya:\n$$d = \\frac{|-20|}{\\sqrt{9 + 16}} = \\frac{20}{\\sqrt{25}}$$\n4. Karena $\\sqrt{25} = 5$, diperoleh:\n$$d = \\frac{20}{5} = 4$$\nJadi, jarak titik asal ke garis tersebut adalah $4$ satuan.\n\n**Jawaban:** 4 satuan (Opsi C)."
        }
      ]
    },
    {
      "id": "smp8-bab6-statistika",
      "title": "Bab 6: Statistika",
      "summary": {
        "overview": "Di lingkungan sekolah dan kehidupan bermasyarakat, kita selalu menjumpai kumpulan data: catatan tinggi dan berat badan siswa saat pemeriksaan kesehatan berkala, rekapitulasi nilai ujian harian, hingga data penjualan kantin sekolah setiap minggu. Namun, deretan angka mentah yang tidak teratur sangat sulit dipahami maknanya tanpa pengolahan statistik yang runtut. Begitu pula dalam dunia olahraga profesional, statistik performa pemain digunakan pelatih untuk merancang taktik pertandingan yang unggul.\n\nStatistika adalah cabang matematika terapan yang mempelajari cara mengumpulkan data, mengorganisasi data ke dalam tabel frekuensi, menyajikannya dalam bentuk diagram yang menarik, serta menganalisis karakteristik data melalui ukuran pemusatan dan ukuran penyebaran. Dengan mengetahui nilai rata-rata (mean), nilai tengah (median), dan nilai yang paling sering muncul (modus), guru dapat mengevaluasi efektivitas pembelajaran di kelas, dan pengelola bisnis dapat mengetahui produk apa yang paling diminati konsumen.\n\nBab ini membimbing siswa Kelas 8 menyajikan data ke dalam Diagram Batang, Diagram Garis, dan Diagram Lingkaran, menghitung secara presisi tiga ukuran pemusatan data tunggal (Mean, Median, Modus), serta mengukur sebaran variabilitas data melalui Jangkauan (Range) dan Jangkauan Interkuartil.",
        "coreConcepts": [
          "Mean (Rata-Rata Hitung): Jumlah seluruh nilai data dibagi dengan banyaknya data: $\\bar{x} = \\frac{\\Sigma x}{n}$.",
          "Median ($Me$): Nilai tengah dari sekumpulan data yang telah diurutkan dari nilai terkecil ke nilai terbesar. Jika banyaknya data $n$ ganjil, median tepat berada di data ke-$\\frac{n+1}{2}$. Jika $n$ genap, median adalah rata-rata dari dua data di tengah.",
          "Modus ($Mo$): Nilai data yang paling sering muncul (memiliki frekuensi paling tinggi). Sekumpulan data dapat memiliki satu modus (unimodal), dua modus (bimodal), atau tidak memiliki modus sama sekali.",
          "Ukuran Penyebaran Data:\n- Jangkauan (Range): Selisih antara nilai data terbesar dan nilai data terkecil: $R = x_{\\text{maks}} - x_{\\text{min}}$.\n- Kuartil: Tiga nilai pembagi yang membagi data terurut menjadi 4 bagian sama banyak: Kuartil Bawah ($Q_1$), Kuartil Tengah ($Q_2 = Me$), dan Kuartil Atas ($Q_3$).\n- Jangkauan Interkuartil: Selisih antara kuartil atas dan kuartil bawah: $QR = Q_3 - Q_1$."
        ],
        "workedExamples": [
          {
            "title": "Menghitung Mean, Median, dan Modus Data Tunggal",
            "problem": "Diberikan data nilai ulangan matematika 9 orang siswa sebagai berikut:\n$$7, 8, 6, 9, 7, 8, 7, 10, 8$$\nTentukan nilai mean, median, dan modus dari data tersebut.",
            "solution": "Langkah 1: Urutkan data dari yang terkecil:\n$$6, 7, 7, 7, 8, 8, 8, 9, 10 \\quad (n = 9)$$\n\nLangkah 2: Hitung mean (rata-rata):\n$$\\bar{x} = \\frac{6 + 7 + 7 + 7 + 8 + 8 + 8 + 9 + 10}{9} = \\frac{70}{9} \\approx 7{,}78$$\n\nLangkah 3: Hitung median (nilai tengah):\nKarena $n = 9$ (ganjil), median adalah data ke-$\\frac{9+1}{2} = 5$.\nData ke-5 pada urutan adalah **8**.\n\nLangkah 4: Tentukan modus:\nAngka 7 muncul 3 kali dan angka 8 muncul 3 kali. Keduanya merupakan frekuensi tertinggi.\nJadi, modusnya adalah **7 dan 8** (bimodal)."
          },
          {
            "title": "Menghitung Nilai Rata-Rata Gabungan",
            "problem": "Nilai rata-rata ulangan harian matematika dari 15 siswa putri adalah 80, sedangkan nilai rata-rata dari 10 siswa putra adalah 75. Berapakah nilai rata-rata gabungan seluruh kelas?",
            "solution": "Langkah 1: Hitung total nilai siswa putri: $15 \\times 80 = 1.200$.\n\nLangkah 2: Hitung total nilai siswa putra: $10 \\times 75 = 750$.\n\nLangkah 3: Hitung total nilai gabungan: $1.200 + 750 = 1.950$.\n\nLangkah 4: Hitung rata-rata gabungan dengan membagi total nilai dengan total siswa ($15 + 10 = 25$):\n$$\\bar{x}_{\\text{gab}} = \\frac{1.950}{25} = 78$$\nNilai rata-rata gabungan kelas adalah **78**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Mean (Rata-Rata)",
            "formula": "\\bar{x} = \\frac{\\Sigma x}{n}"
          },
          {
            "label": "Jangkauan (Range)",
            "formula": "R = x_{\\text{maks}} - x_{\\text{min}}"
          },
          {
            "label": "Jangkauan Interkuartil",
            "formula": "QR = Q_3 - Q_1"
          },
          {
            "label": "Rata-Rata Gabungan",
            "formula": "\\bar{x}_{\\text{gab}} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}"
          }
        ],
        "misconceptions": [
          "Mencari median langsung dari data acak tanpa mengurutkan data dari terkecil ke terbesar terlebih dahulu.",
          "Menjumlahkan rata-rata secara langsung pada rata-rata gabungan tanpa memperhitungkan bobot jumlah siswa pada masing-masing kelompok."
        ],
        "tutorTip": "Langkah pertama dan paling penting saat mengerjakan soal median dan kuartil: selalu URUTKAN datanya dari yang paling kecil terlebih dahulu!"
      },
      "questions": [
        {
          "id": "smp8-b6-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Rata-rata (mean) dari data nilai $7, 5, 8, 6, 9$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "6,5"
            },
            {
              "key": "B",
              "text": "7,5"
            },
            {
              "key": "C",
              "text": "7"
            },
            {
              "key": "D",
              "text": "8"
            }
          ],
          "correctAnswer": "C",
          "hint": "Jumlahkan seluruh nilai data yang tersedia, lalu bagilah hasil penjumlahan tersebut dengan banyaknya data.",
          "bestSolution": "**Diketahui:**\n- Data nilai: $7, 5, 8, 6, 9$.\n- Banyak data $n = 5$.\n\n**Ditanya:** Rata-rata (mean) data tersebut.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan seluruh nilai data:\n$$\\sum x_i = 7 + 5 + 8 + 6 + 9 = 35$$\n2. Bagi jumlah tersebut dengan banyak data:\n$$\\bar{x} = \\frac{\\sum x_i}{n} = \\frac{35}{5} = 7$$\n3. Jadi, rata-rata dari kelima nilai tersebut adalah $7$.\n\n**Jawaban:** 7 (Opsi C)."
        },
        {
          "id": "smp8-b6-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Median dari data $8, 6, 4, 9, 7, 5, 8$ adalah...",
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
              "text": "7"
            },
            {
              "key": "D",
              "text": "6,5"
            }
          ],
          "correctAnswer": "C",
          "hint": "Urutkan seluruh nilai data dari yang terkecil hingga terbesar terlebih dahulu, kemudian tentukan nilai yang berada tepat di posisi tengah.",
          "bestSolution": "**Diketahui:**\n- Data: $8, 6, 4, 9, 7, 5, 8$.\n- Banyak data $n = 7$ (ganjil).\n\n**Ditanya:** Median data tersebut.\n\n**Langkah Penyelesaian:**\n1. Urutkan data dari terkecil hingga terbesar:\n$$4, 5, 6, 7, 8, 8, 9$$\n2. Karena banyak data $7$ (ganjil), median adalah data ke-$\\frac{7 + 1}{2} = 4$ dari data terurut.\n3. Data ke-4 pada urutan tersebut adalah $7$. Jadi, mediannya adalah $7$.\n\n**Jawaban:** 7 (Opsi C)."
        },
        {
          "id": "smp8-b6-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Modus dari data $6, 7, 8, 7, 9, 6, 7, 8, 10$ adalah...",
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
              "text": "7 dan 8"
            },
            {
              "key": "D",
              "text": "7"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung frekuensi kemunculan masing-masing nilai dalam data tersebut, lalu pilih nilai yang paling sering muncul.",
          "bestSolution": "**Diketahui:**\n- Data: $6, 7, 8, 7, 9, 6, 7, 8, 10$.\n\n**Ditanya:** Modus data tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung frekuensi kemunculan setiap nilai:\n- Nilai $6$ muncul $2$ kali.\n- Nilai $7$ muncul $3$ kali.\n- Nilai $8$ muncul $2$ kali.\n- Nilai $9$ muncul $1$ kali.\n- Nilai $10$ muncul $1$ kali.\n2. Modus adalah nilai dengan frekuensi tertinggi. Frekuensi tertinggi adalah $3$, yaitu pada nilai $7$.\n3. Jadi, modus data tersebut adalah $7$.\n\n**Jawaban:** 7 (Opsi D)."
        },
        {
          "id": "smp8-b6-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jangkauan interkuartil ($QR$) dari sekumpulan data terurut: $3, 5, 6, 7, 8, 9, 10, 12$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "4"
            },
            {
              "key": "B",
              "text": "5"
            },
            {
              "key": "C",
              "text": "3"
            },
            {
              "key": "D",
              "text": "9"
            }
          ],
          "correctAnswer": "A",
          "hint": "Bagi data terurut menjadi paruh bawah dan paruh atas. Tentukan kuartil bawah ($Q_1$) dari nilai tengah paruh bawah dan kuartil atas ($Q_3$) dari nilai tengah paruh atas, lalu hitung $QR = Q_3 - Q_1$.",
          "bestSolution": "**Diketahui:**\n- Data terurut: $3, 5, 6, 7, 8, 9, 10, 12$.\n- Banyak data $n = 8$.\n\n**Ditanya:** Jangkauan interkuartil ($QR$).\n\n**Langkah Penyelesaian:**\n1. Bagi data menjadi dua paruh. Paruh bawah: $3, 5, 6, 7$. Kuartil bawah $Q_1$ adalah rata-rata dua nilai tengahnya:\n$$Q_1 = \\frac{5 + 6}{2} = 5{,}5$$\n2. Paruh atas: $8, 9, 10, 12$. Kuartil atas $Q_3$ adalah rata-rata dua nilai tengahnya:\n$$Q_3 = \\frac{9 + 10}{2} = 9{,}5$$\n3. Jangkauan interkuartil adalah selisih kuartil atas dan kuartil bawah:\n$$QR = Q_3 - Q_1 = 9{,}5 - 5{,}5 = 4$$\n4. Jadi, jangkauan interkuartil data tersebut adalah $4$.\n\n**Jawaban:** 4 (Opsi A)."
        },
        {
          "id": "smp8-b6-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Modus dari data nilai matematika: 7, 8, 6, 8, 9, 7, 8, 5, 8, 10 adalah...",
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
              "text": "7,5"
            },
            {
              "key": "D",
              "text": "8"
            }
          ],
          "correctAnswer": "D",
          "hint": "Modus adalah nilai data yang paling sering muncul (memiliki frekuensi tertinggi).",
          "bestSolution": "**Diketahui:**\n- Data nilai: $7, 8, 6, 8, 9, 7, 8, 5, 8, 10$.\n\n**Ditanya:** Modus data tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak kemunculan setiap nilai:\n- Nilai $5$ muncul $1$ kali.\n- Nilai $6$ muncul $1$ kali.\n- Nilai $7$ muncul $2$ kali.\n- Nilai $8$ muncul $4$ kali.\n- Nilai $9$ muncul $1$ kali.\n- Nilai $10$ muncul $1$ kali.\n2. Nilai yang paling sering muncul adalah $8$, dengan frekuensi $4$.\n3. Jadi, modus dari data tersebut adalah $8$.\n\n**Jawaban:** 8 (Opsi D)."
        },
        {
          "id": "smp8-b6-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Median dari data berat badan (dalam kg): 42, 45, 40, 48, 44, 46, 43, 47 adalah...",
          "options": [
            {
              "key": "A",
              "text": "44"
            },
            {
              "key": "B",
              "text": "45"
            },
            {
              "key": "C",
              "text": "44,5"
            },
            {
              "key": "D",
              "text": "45,5"
            }
          ],
          "correctAnswer": "C",
          "hint": "Urutkan seluruh data dari yang terkecil hingga terbesar, lalu ambil rata-rata dua data yang berada tepat di tengah.",
          "bestSolution": "**Diketahui:**\n- Data berat badan (kg): $42, 45, 40, 48, 44, 46, 43, 47$.\n- Banyak data $n = 8$ (genap).\n\n**Ditanya:** Median data tersebut.\n\n**Langkah Penyelesaian:**\n1. Urutkan data dari terkecil hingga terbesar:\n$$40, 42, 43, 44, 45, 46, 47, 48$$\n2. Karena banyak data $8$ (genap), median adalah rata-rata dua data tengah, yaitu data ke-4 dan ke-5:\n$$44 \\text{ dan } 45$$\n3. Hitung rata-ratanya:\n$$\\text{Median} = \\frac{44 + 45}{2} = \\frac{89}{2} = 44{,}5$$\n4. Jadi, median data berat badan tersebut adalah $44{,}5$ kg.\n\n**Jawaban:** 44,5 (Opsi C)."
        },
        {
          "id": "smp8-b6-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai rata-rata (mean) dari data: 6, 8, 7, 9, 5, 10, 7, 8 adalah...",
          "options": [
            {
              "key": "A",
              "text": "7,25"
            },
            {
              "key": "B",
              "text": "8,0"
            },
            {
              "key": "C",
              "text": "7,0"
            },
            {
              "key": "D",
              "text": "7,5"
            }
          ],
          "correctAnswer": "D",
          "hint": "Mean diperoleh dengan menjumlahkan seluruh nilai data dibagi banyak data.",
          "bestSolution": "**Diketahui:**\n- Data: $6, 8, 7, 9, 5, 10, 7, 8$.\n- Banyak data $n = 8$.\n\n**Ditanya:** Nilai rata-rata (mean) data tersebut.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan seluruh nilai data:\n$$\\sum x_i = 6 + 8 + 7 + 9 + 5 + 10 + 7 + 8 = 60$$\n2. Bagi jumlah tersebut dengan banyak data:\n$$\\bar{x} = \\frac{\\sum x_i}{n} = \\frac{60}{8} = 7{,}5$$\n3. Jadi, nilai rata-rata data tersebut adalah $7{,}5$.\n\n**Jawaban:** 7,5 (Opsi D)."
        },
        {
          "id": "smp8-b6-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Median dari data genap: 12, 14, 11, 15, 13, 16 adalah...",
          "options": [
            {
              "key": "A",
              "text": "13,5"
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
              "text": "14,5"
            }
          ],
          "correctAnswer": "A",
          "hint": "Urutkan data, lalu rata-ratakan dua nilai yang berada di posisi tengah.",
          "bestSolution": "**Diketahui:**\n- Data: $12, 14, 11, 15, 13, 16$.\n- Banyak data $n = 6$ (genap).\n\n**Ditanya:** Median data tersebut.\n\n**Langkah Penyelesaian:**\n1. Urutkan data dari terkecil hingga terbesar:\n$$11, 12, 13, 14, 15, 16$$\n2. Karena banyak data $6$ (genap), median adalah rata-rata dua data tengah, yaitu data ke-3 dan ke-4:\n$$13 \\text{ dan } 14$$\n3. Hitung rata-ratanya:\n$$\\text{Median} = \\frac{13 + 14}{2} = \\frac{27}{2} = 13{,}5$$\n4. Jadi, median data tersebut adalah $13{,}5$.\n\n**Jawaban:** 13,5 (Opsi A)."
        },
        {
          "id": "smp8-b6-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jangkauan (range) dari data: 15, 23, 18, 35, 20, 12, 28 adalah...",
          "options": [
            {
              "key": "A",
              "text": "20"
            },
            {
              "key": "B",
              "text": "23"
            },
            {
              "key": "C",
              "text": "25"
            },
            {
              "key": "D",
              "text": "22"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jangkauan adalah selisih antara nilai datum terbesar dengan datum terkecil: $R = x_{\\max} - x_{\\min}$.",
          "bestSolution": "**Diketahui:**\n- Data: $15, 23, 18, 35, 20, 12, 28$.\n\n**Ditanya:** Jangkauan (range) data tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan nilai terbesar dan nilai terkecil dari data:\n$$x_{\\max} = 35, \\quad x_{\\min} = 12$$\n2. Jangkauan adalah selisih nilai terbesar dan terkecil:\n$$R = x_{\\max} - x_{\\min} = 35 - 12 = 23$$\n3. Jadi, jangkauan data tersebut adalah $23$.\n\n**Jawaban:** 23 (Opsi B)."
        },
        {
          "id": "smp8-b6-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diberikan data nilai ulangan berikut: 5 (2 siswa), 6 (5 siswa), 7 (8 siswa), 8 (10 siswa), 9 (5 siswa). Nilai modus dari data tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "8"
            },
            {
              "key": "B",
              "text": "7"
            },
            {
              "key": "C",
              "text": "10"
            },
            {
              "key": "D",
              "text": "9"
            }
          ],
          "correctAnswer": "A",
          "hint": "Cari nilai ulangan yang memiliki frekuensi siswa terbanyak.",
          "bestSolution": "**Diketahui:**\n- Nilai $5$: $2$ siswa.\n- Nilai $6$: $5$ siswa.\n- Nilai $7$: $8$ siswa.\n- Nilai $8$: $10$ siswa.\n- Nilai $9$: $5$ siswa.\n\n**Ditanya:** Nilai modus data tersebut.\n\n**Langkah Penyelesaian:**\n1. Modus adalah nilai yang memiliki frekuensi (jumlah siswa) paling banyak.\n2. Bandingkan frekuensi setiap nilai: $2$, $5$, $8$, $10$, dan $5$. Frekuensi tertinggi adalah $10$.\n3. Frekuensi $10$ dimiliki oleh nilai $8$, sehingga modus data tersebut adalah $8$.\n\n**Jawaban:** 8 (Opsi A)."
        },
        {
          "id": "smp8-b6-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai rata-rata ulangan matematika dari 24 siswa adalah 75. Jika nilai dari 6 siswa lainnya digabungkan, nilai rata-ratanya menjadi 76. Nilai rata-rata dari 6 siswa tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "78"
            },
            {
              "key": "B",
              "text": "82"
            },
            {
              "key": "C",
              "text": "79"
            },
            {
              "key": "D",
              "text": "80"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus rata-rata gabungan: $\\bar{x}_{\\text{gab}} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}$.",
          "bestSolution": "**Diketahui:**\n- Rata-rata $24$ siswa pertama $= 75$.\n- Setelah ditambah $6$ siswa, rata-rata $30$ siswa $= 76$.\n\n**Ditanya:** Nilai rata-rata $6$ siswa yang ditambahkan.\n\n**Langkah Penyelesaian:**\n1. Hitung total nilai $24$ siswa pertama:\n$$24 \\times 75 = 1.800$$\n2. Hitung total nilai seluruh $30$ siswa setelah penggabungan:\n$$(24 + 6) \\times 76 = 30 \\times 76 = 2.280$$\n3. Selisih kedua total adalah jumlah nilai $6$ siswa baru:\n$$2.280 - 1.800 = 480$$\n4. Bagi dengan banyak siswa baru untuk memperoleh rata-ratanya:\n$$\\bar{x}_6 = \\frac{480}{6} = 80$$\nJadi, rata-rata $6$ siswa tersebut adalah $80$.\n\n**Jawaban:** 80 (Opsi D)."
        },
        {
          "id": "smp8-b6-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Kuartil bawah ($Q_1$), median ($Q_2$), dan kuartil atas ($Q_3$) dari data: 3, 5, 6, 7, 8, 9, 10 berturut-turut adalah...",
          "options": [
            {
              "key": "A",
              "text": "6, 7, dan 8"
            },
            {
              "key": "B",
              "text": "5, 7, dan 10"
            },
            {
              "key": "C",
              "text": "5, 7, dan 9"
            },
            {
              "key": "D",
              "text": "3, 7, dan 9"
            }
          ],
          "correctAnswer": "C",
          "hint": "Bagi data menjadi dua bagian di kiri dan kanan median, lalu cari nilai tengah masing-masing bagian.",
          "bestSolution": "**Diketahui:**\n- Data terurut: $3, 5, 6, 7, 8, 9, 10$.\n- Banyak data $n = 7$.\n\n**Ditanya:** Kuartil bawah $Q_1$, median $Q_2$, dan kuartil atas $Q_3$.\n\n**Langkah Penyelesaian:**\n1. Median $Q_2$ adalah data tengah, yaitu data ke-4 dari $7$ data:\n$$Q_2 = 7$$\n2. Paruh bawah (sebelum median): $3, 5, 6$. Nilai tengahnya adalah $Q_1 = 5$.\n3. Paruh atas (sesudah median): $8, 9, 10$. Nilai tengahnya adalah $Q_3 = 9$.\n4. Jadi, urutan $Q_1$, $Q_2$, dan $Q_3$ berturut-turut adalah $5$, $7$, dan $9$.\n\n**Jawaban:** 5, 7, dan 9 (Opsi C)."
        },
        {
          "id": "smp8-b6-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jangkauan interkuartil ($QR$) dari data: 12, 5, 9, 15, 7, 10, 4, 6, 14 adalah...",
          "options": [
            {
              "key": "A",
              "text": "6,5"
            },
            {
              "key": "B",
              "text": "7,5"
            },
            {
              "key": "C",
              "text": "8"
            },
            {
              "key": "D",
              "text": "8,5"
            }
          ],
          "correctAnswer": "B",
          "hint": "Urutkan data terlebih dahulu dari terkecil ke terbesar, tentukan kuartil bawah ($Q_1$) dan kuartil atas ($Q_3$), lalu hitung selisihnya ($QR = Q_3 - Q_1$).",
          "bestSolution": "**Diketahui:**\n- Data: $12, 5, 9, 15, 7, 10, 4, 6, 14$.\n- Banyak data $n = 9$.\n\n**Ditanya:** Jangkauan interkuartil ($QR$).\n\n**Langkah Penyelesaian:**\n1. Urutkan data dari terkecil hingga terbesar:\n$$4, 5, 6, 7, 9, 10, 12, 14, 15$$\n2. Median adalah data ke-5, yaitu $9$. Paruh bawah: $4, 5, 6, 7$, sehingga:\n$$Q_1 = \\frac{5 + 6}{2} = 5{,}5$$\n3. Paruh atas: $10, 12, 14, 15$, sehingga:\n$$Q_3 = \\frac{12 + 14}{2} = 13$$\n4. Hitung jangkauan interkuartil:\n$$QR = Q_3 - Q_1 = 13 - 5{,}5 = 7{,}5$$\n\n**Jawaban:** 7,5 (Opsi B)."
        },
        {
          "id": "smp8-b6-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diagram lingkaran menunjukkan kegemaran olahraga 120 siswa: Sepak Bola $150^\\circ$, Bulu Tangkis $90^\\circ$, Basket $60^\\circ$, dan sisanya Renang. Banyak siswa yang gemar renang adalah...",
          "options": [
            {
              "key": "A",
              "text": "15 siswa"
            },
            {
              "key": "B",
              "text": "25 siswa"
            },
            {
              "key": "C",
              "text": "30 siswa"
            },
            {
              "key": "D",
              "text": "20 siswa"
            }
          ],
          "correctAnswer": "D",
          "hint": "Total sudut satu lingkaran adalah $360^\\circ$. Cari sudut renang lalu kalikan dengan proporsi siswa.",
          "bestSolution": "**Diketahui:**\n- Total siswa $= 120$.\n- Sudut Sepak Bola $= 150^\\circ$, Bulu Tangkis $= 90^\\circ$, Basket $= 60^\\circ$.\n- Sisanya adalah Renang. Sudut satu lingkaran penuh $= 360^\\circ$.\n\n**Ditanya:** Banyak siswa yang gemar renang.\n\n**Langkah Penyelesaian:**\n1. Hitung sudut sektor Renang:\n$$\\text{Sudut Renang} = 360^\\circ - (150^\\circ + 90^\\circ + 60^\\circ)$$\n$$\\text{Sudut Renang} = 360^\\circ - 300^\\circ = 60^\\circ$$\n2. Proporsi siswa renang adalah sudut Renang dibagi sudut satu lingkaran:\n$$\\frac{60^\\circ}{360^\\circ} = \\frac{1}{6}$$\n3. Kalikan proporsi tersebut dengan total siswa:\n$$\\text{Banyak siswa renang} = \\frac{1}{6} \\times 120 = 20$$\nJadi, banyak siswa yang gemar renang adalah $20$ siswa.\n\n**Jawaban:** 20 siswa (Opsi D)."
        },
        {
          "id": "smp8-b6-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai rata-rata tes matematika dari 15 siswa putri adalah 80, sedangkan rata-rata 10 siswa putra adalah 75. Nilai rata-rata seluruh siswa di kelas tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "77,5"
            },
            {
              "key": "B",
              "text": "78"
            },
            {
              "key": "C",
              "text": "78,5"
            },
            {
              "key": "D",
              "text": "77"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kalikan rata-rata masing-masing kelompok dengan jumlah siswanya, jumlahkan kedua total nilai tersebut, lalu bagi dengan jumlah seluruh siswa.",
          "bestSolution": "**Diketahui:**\n- $15$ siswa putri dengan rata-rata $80$.\n- $10$ siswa putra dengan rata-rata $75$.\n\n**Ditanya:** Rata-rata seluruh siswa.\n\n**Langkah Penyelesaian:**\n1. Hitung total nilai siswa putri:\n$$15 \\times 80 = 1.200$$\n2. Hitung total nilai siswa putra:\n$$10 \\times 75 = 750$$\n3. Jumlahkan total nilai dan bagi dengan jumlah seluruh siswa:\n$$\\bar{x} = \\frac{1.200 + 750}{15 + 10} = \\frac{1.950}{25}$$\n4. Hitung pembagiannya:\n$$\\bar{x} = 78$$\nJadi, rata-rata seluruh siswa di kelas tersebut adalah $78$.\n\n**Jawaban:** 78 (Opsi B)."
        },
        {
          "id": "smp8-b6-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Nilai rata-rata ulangan harian dari 30 siswa adalah 7,0. Jika seorang siswa dengan nilai 9,9 tidak diikutsertakan karena pindah sekolah, maka nilai rata-rata 29 siswa yang tersisa adalah...",
          "options": [
            {
              "key": "A",
              "text": "6,9"
            },
            {
              "key": "B",
              "text": "6,8"
            },
            {
              "key": "C",
              "text": "7,1"
            },
            {
              "key": "D",
              "text": "6,7"
            }
          ],
          "correctAnswer": "A",
          "hint": "Hitung total nilai baru lalu bagi dengan 29.",
          "bestSolution": "**Diketahui:**\n- $30$ siswa dengan rata-rata $7{,}0$.\n- Seorang siswa bernilai $9{,}9$ dikeluarkan.\n- Siswa yang tersisa $= 29$ orang.\n\n**Ditanya:** Rata-rata nilai $29$ siswa yang tersisa.\n\n**Langkah Penyelesaian:**\n1. Hitung total nilai awal $30$ siswa:\n$$30 \\times 7{,}0 = 210$$\n2. Kurangi total tersebut dengan nilai siswa yang dikeluarkan:\n$$210 - 9{,}9 = 200{,}1$$\n3. Bagi total nilai baru dengan $29$ siswa:\n$$\\bar{x}_{\\text{baru}} = \\frac{200{,}1}{29} = 6{,}9$$\n4. Periksa: $29 \\times 6{,}9 = 200{,}1$, sehingga hasilnya sesuai. Jadi, rata-rata $29$ siswa yang tersisa adalah $6{,}9$.\n\n**Jawaban:** 6,9 (Opsi A)."
        },
        {
          "id": "smp8-b6-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Diberikan sekumpulan data: $x, 4, 7, 8, 9, 11$. Jika median data tersebut adalah 7,5 dan nilai rata-rata (mean) data tersebut merupakan bilangan bulat dengan $x$ bilangan bulat positif terkecil yang memenuhi, maka nilai mean data tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "7,5"
            },
            {
              "key": "B",
              "text": "7"
            },
            {
              "key": "C",
              "text": "6,8"
            },
            {
              "key": "D",
              "text": "7,2"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan batas nilai $x$ agar dua nilai tengah data terurut tetap 7 dan 8, lalu cari $x$ bilangan bulat positif terkecil sehingga jumlah keenam data habis dibagi 6.",
          "bestSolution": "**Diketahui:**\n- Data: $x, 4, 7, 8, 9, 11$ (enam datum).\n- Median data $= 7{,}5$.\n- Rata-rata merupakan bilangan bulat.\n- $x$ adalah bilangan bulat positif terkecil yang memenuhi.\n\n**Ditanya:** Nilai rata-rata data tersebut.\n\n**Langkah Penyelesaian:**\n1. Untuk $6$ datum, median adalah rata-rata data ke-3 dan ke-4 setelah diurutkan. Agar median $= 7{,}5 = \\frac{7 + 8}{2}$, dua data tengah haruslah $7$ dan $8$. Ini terpenuhi bila $x \\le 7$.\n2. Jumlah seluruh data:\n$$x + 4 + 7 + 8 + 9 + 11 = x + 39$$\nAgar rata-rata bulat, $x + 39$ harus habis dibagi $6$.\n3. Karena $39$ bersisa $3$ saat dibagi $6$, maka $x$ harus bersisa $3$ saat dibagi $6$. Bilangan bulat positif terkecil dengan $x \\le 7$ yang memenuhi adalah $x = 3$.\n4. Dengan $x = 3$, jumlah data $= 3 + 39 = 42$, sehingga rata-ratanya:\n$$\\bar{x} = \\frac{42}{6} = 7$$\n\n**Jawaban:** 7 (Opsi B)."
        },
        {
          "id": "smp8-b6-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jika setiap nilai data pada sekumpulan data dikalikan dengan 2 kemudian dikurangi 3, maka yang terjadi pada nilai rata-rata (mean) dan jangkauan (range) adalah...",
          "options": [
            {
              "key": "A",
              "text": "Mean menjadi 2x - 3 dan range menjadi 2x semula"
            },
            {
              "key": "B",
              "text": "Mean dan range keduanya menjadi 2x - 3"
            },
            {
              "key": "C",
              "text": "Mean tetap dan range menjadi 2x semula"
            },
            {
              "key": "D",
              "text": "Mean menjadi 2x - 3 dan range tetap"
            }
          ],
          "correctAnswer": "A",
          "hint": "Operasi penjumlahan/pengurangan menggeser mean tetapi tidak mengubah ukuran penyebaran (range). Operasi perkalian mengalikan mean dan range.",
          "bestSolution": "**Konsep:** Jika setiap data $x_i$ diubah menjadi $2x_i - 3$, maka rata-rata baru mengikuti operasi yang sama, yaitu $2\\bar{x} - 3$. Untuk jangkauan, yaitu selisih data terbesar dan terkecil, pengurangan konstanta yang sama tidak mengubah selisih, sedangkan perkalian dengan $2$ menggandakan jangkauan.\n\n**Analisis:** Misalkan data awal memiliki rata-rata $\\bar{x}$ dan jangkauan $R = x_{\\max} - x_{\\min}$. Setelah transformasi $2x - 3$:\n- Rata-rata baru $= 2\\bar{x} - 3$.\n- Jangkauan baru $= (2x_{\\max} - 3) - (2x_{\\min} - 3) = 2(x_{\\max} - x_{\\min}) = 2R$.\nJadi, rata-rata menjadi $2$ kali semula dikurangi $3$, sedangkan jangkauan menjadi $2$ kali semula.\n\n**Jawaban:** Mean menjadi $2x - 3$ dan range menjadi $2$ kali semula (Opsi A)."
        },
        {
          "id": "smp8-b6-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dalam suatu tes, skor rata-rata siswa yang lulus adalah 82, sedangkan skor rata-rata siswa yang tidak lulus adalah 62. Jika skor rata-rata seluruh siswa adalah 74, maka persentase siswa yang lulus tes adalah...",
          "options": [
            {
              "key": "A",
              "text": "50%"
            },
            {
              "key": "B",
              "text": "60%"
            },
            {
              "key": "C",
              "text": "65%"
            },
            {
              "key": "D",
              "text": "70%"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan aturan perbandingan rata-rata gabungan atau perbandingan selisih.",
          "bestSolution": "**Diketahui:**\n- Rata-rata siswa lulus $= 82$.\n- Rata-rata siswa tidak lulus $= 62$.\n- Rata-rata seluruh siswa $= 74$.\n\n**Ditanya:** Persentase siswa yang lulus.\n\n**Langkah Penyelesaian:**\n1. Misalkan banyak siswa lulus $= L$ dan tidak lulus $= T$. Total nilai seluruh siswa dapat dinyatakan dua cara:\n$$82L + 62T = 74(L + T)$$\n2. Kelompokkan suku $L$ dan $T$:\n$$82L - 74L = 74T - 62T \\implies 8L = 12T$$\n3. Peroleh perbandingan:\n$$\\frac{L}{T} = \\frac{12}{8} = \\frac{3}{2}$$\n4. Persentase siswa lulus dari seluruh siswa:\n$$\\frac{L}{L + T} \\times 100\\% = \\frac{3}{3 + 2} \\times 100\\% = \\frac{3}{5} \\times 100\\% = 60\\%$$\nJadi, persentase siswa yang lulus adalah $60\\%$.\n\n**Jawaban:** 60% (Opsi B)."
        },
        {
          "id": "smp8-b6-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Lima orang anak memiliki tinggi badan rata-rata 150 cm. Tidak ada anak yang tingginya kurang dari 142 cm. Tinggi maksimal yang mungkin dicapai oleh anak tertinggi di antara kelima anak tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "175 cm"
            },
            {
              "key": "B",
              "text": "180 cm"
            },
            {
              "key": "C",
              "text": "182 cm"
            },
            {
              "key": "D",
              "text": "178 cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Agar salah satu anak mencapai tinggi maksimal, 4 anak lainnya harus memiliki tinggi minimal (142 cm).",
          "bestSolution": "**Diketahui:**\n- $5$ anak dengan tinggi rata-rata $150$ cm.\n- Setiap anak tingginya tidak kurang dari $142$ cm.\n\n**Ditanya:** Tinggi maksimal yang mungkin dicapai anak tertinggi.\n\n**Langkah Penyelesaian:**\n1. Hitung total tinggi kelima anak:\n$$\\text{Total} = 5 \\times 150 = 750 \\text{ cm}$$\n2. Agar satu anak dapat setinggi mungkin, empat anak lainnya harus memiliki tinggi seminimal mungkin, yaitu $142$ cm masing-masing:\n$$4 \\times 142 = 568 \\text{ cm}$$\n3. Kurangi total tinggi dengan tinggi minimum empat anak untuk mendapatkan tinggi maksimal anak kelima:\n$$750 - 568 = 182 \\text{ cm}$$\n4. Jadi, tinggi maksimal yang mungkin dicapai anak tertinggi adalah $182$ cm.\n\n**Jawaban:** 182 cm (Opsi C)."
        }
      ]
    }
  ]
};
