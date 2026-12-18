/**
 * Data Kurikulum Kelas 7 SMP (Fase D)
 * 6 Bab Wajib Resmi Sesuai Buku Siswa Matematika
 */

export const grade7Data = {
  "grade": 7,
  "level": "SMP",
  "phase": "Fase D",
  "description": "Bilangan Bulat, Bilangan Rasional, Rasio & Perbandingan, Bentuk Aljabar, Kesebangunan, serta Data & Diagram",
  "chapters": [
    {
      "id": "smp7-bab1-bilangan-bulat",
      "title": "Bab 1: Bilangan Bulat",
      "summary": {
        "overview": "Dalam pengalaman sehari-hari, bilangan cacah positif tidak selalu cukup untuk menggambarkan semua keadaan fisik di alam. Ketika seorang peramal cuaca melaporkan suhu udara di puncak Gunung Jaya Wijaya mencapai 5 derajat di bawah nol Celsius, atau seorang penyelam berada di kedalaman 15 meter di bawah permukaan air laut, kita memerlukan tanda bilangan negatif untuk merepresentasikan posisi di bawah titik acuan netral nol (0).\n\nSistem Bilangan Bulat memperluas cakrawala berpikir siswa dari sekadar menghitung benda fisik menjadi memahami konsep nilai berarah. Bilangan bulat positif melambangkan keuntungan, kenaikan ketinggian, atau suhu panas, sementara bilangan bulat negatif melambangkan kerugian finansial, kedalaman palung laut, atau suhu beku. Titik nol bertindak sebagai titik kesetimbangan netral.\n\nBab ini membimbing siswa Kelas 7 memahami letak dan urutan bilangan bulat pada garis bilangan horizontal, menguasai operasi penjumlahan dan pengurangan dengan konsep kancing positif-negatif atau pergerakan langkah, memahami hukum tanda pada perkalian dan pembagian ($(-) \\times (-) = (+)$), serta menerapkan urutan hierarki operasi hitung campuran (KABATAKU: Kali, Bagi, Tambah, Kurang) dengan tanda kurung secara presisi.",
        "coreConcepts": [
          "Konsep Bilangan Bulat & Garis Bilangan: Bilangan bulat terdiri atas bilangan bulat positif, nol, dan bilangan bulat negatif: $\\mathbb{Z} = \\{\\dots, -3, -2, -1, 0, 1, 2, 3, \\dots\\}$. Pada garis bilangan horizontal, semakin ke kanan letak suatu bilangan nilainya semakin besar, dan semakin ke kiri nilainya semakin kecil ($a > b$ jika $a$ terletak di sebelah kanan $b$).",
          "Penjumlahan dan Pengurangan: Pengurangan bilangan bulat sama dengan menjumlahkan dengan lawan (invers aditif) bilangan tersebut: $a - b = a + (-b)$ dan $a - (-b) = a + b$.",
          "Perkalian dan Pembagian (Aturan Tanda):\n- Tanda sama menghasilkan positif: $(+) \\times (+) = (+)$ dan $(-) \\times (-) = (+)$\n- Tanda beda menghasilkan negatif: $(+) \\times (-) = (-)$ dan $(-) \\times (+) = (-)$.\nAturan yang persis sama berlaku penuh pada operasi pembagian.",
          "Hierarki Operasi Hitung Campuran (Urutan Operasi):\n1. Operasi di dalam tanda kurung diselesaikan terlebih dahulu.\n2. Perkalian dan pembagian memiliki derajat setara (dikerjakan berurutan dari kiri ke kanan).\n3. Penjumlahan dan pengurangan memiliki derajat setara (dikerjakan berurutan dari kiri ke kanan)."
        ],
        "workedExamples": [
          {
            "title": "Operasi Hitung Suhu Lingkungan",
            "problem": "Suhu udara di dalam ruang pembeku (freezer) mula-mula adalah $-8^\\circ\\text{C}$. Karena listrik padam selama 2 jam, suhu di dalam freezer naik sebesar $3^\\circ\\text{C}$ setiap 30 menit. Berapakah suhu akhir di dalam freezer tersebut setelah listrik padam 2 jam?",
            "solution": "Langkah 1: Hitung berapa kali kenaikan suhu terjadi dalam 2 jam:\nDurasi $= 2\\text{ jam} = 120\\text{ menit}$.\nFrekuensi kenaikan $= \\frac{120}{30} = 4\\text{ kali}$.\n\nLangkah 2: Hitung total kenaikan suhu:\n$$\\text{Total kenaikan} = 4 \\times 3^\\circ\\text{C} = 12^\\circ\\text{C}$$\n\nLangkah 3: Jumlahkan dengan suhu mula-mula:\n$$\\text{Suhu akhir} = -8 + 12 = 4^\\circ\\text{C}$$\nSuhu akhir di dalam freezer adalah **$4^\\circ\\text{C}$**."
          },
          {
            "title": "Penyelesaian Operasi Campuran Berurutan",
            "problem": "Hitunglah hasil dari operasi hitung campuran: $15 + (-4) \\times 6 - (-18) : 3$.",
            "solution": "Langkah 1: Kerjakan operasi perkalian dan pembagian terlebih dahulu:\n- Perkalian: $(-4) \\times 6 = -24$\n- Pembagian: $(-18) : 3 = -6$\n\nLangkah 2: Tuliskan kembali persamaan dengan hasil operasi tersebut:\n$$15 + (-24) - (-6)$$\n\nLangkah 3: Sederhanakan tanda operasi berurutan:\n$$15 - 24 + 6$$\n\nLangkah 4: Hitung berurutan dari kiri ke kanan:\n$$15 - 24 = -9$$\n$$-9 + 6 = -3$$\nHasil akhirnya adalah **$-3$**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Lawan Bilangan Negatif",
            "formula": "a - (-b) = a + b"
          },
          {
            "label": "Perkalian Tanda Sama",
            "formula": "(-) \\times (-) = (+)"
          },
          {
            "label": "Perkalian Tanda Beda",
            "formula": "(+) \\times (-) = (-)"
          }
        ],
        "misconceptions": [
          "Menjumlahkan terlebih dahulu sebelum melakukan perkalian pada operasi tanpa tanda kurung: $5 + 2 \\times 3 = 5 + 6 = 11$, bukan $(5+2) \\times 3 = 21$.",
          "Mengira bilangan negatif yang angkanya besar bernilai lebih besar, padahal $-10 < -2$ karena $-10$ terletak jauh lebih ke kiri pada garis bilangan."
        ],
        "tutorTip": "Ingat perumpamaan hutang dan uang: Tanda minus ($-$) adalah hutang, tanda plus ($+$) adalah uang tunai. Jika kamu punya hutang 8 lalu mendapat uang 12, sisa uangmu adalah $+4$!"
      },
      "questions": [
        {
          "id": "smp7-b1-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Hasil dari operasi penjumlahan dan pengurangan $-12 + 7 - (-5)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "-10"
            },
            {
              "key": "B",
              "text": "-14"
            },
            {
              "key": "C",
              "text": "4"
            },
            {
              "key": "D",
              "text": "0"
            }
          ],
          "correctAnswer": "D",
          "hint": "Ubah $-(-5)$ menjadi $+5$, lalu operasikan dari kiri: $-12 + 7 + 5$.",
          "bestSolution": "**Diketahui:**\n- Operasi yang akan dihitung adalah $-12 + 7 - (-5)$.\n\n**Ditanya:** Hasil operasi tersebut.\n\n**Langkah Penyelesaian:**\n1. Ubah bentuk pengurangan bilangan negatif menjadi penjumlahan. Karena $-(-5) = +5$, soal menjadi:\n$$-12 + 7 + 5$$\n2. Kerjakan operasi dari kiri ke kanan. Hitung $-12 + 7$: selisih $12$ dan $7$ adalah $5$, dan karena bilangan dengan nilai mutlak lebih besar bertanda negatif, hasilnya:\n$$-12 + 7 = -5$$\n3. Tambahkan $5$ pada hasil sebelumnya:\n$$-5 + 5 = 0$$\n\n**Jawaban:** Hasil operasi adalah $0$ (Opsi D).",
          "visual": {
            "type": "number-line",
            "props": {
              "title": "Garis Bilangan Bulat",
              "caption": "*Mulai dari −12, tambah 7, lalu kurangi −5",
              "min": -15,
              "max": 5,
              "step": 1,
              "marks": [
                {
                  "val": -12,
                  "label": "−12"
                }
              ],
              "targetLabel": "Hasil = ?"
            }
          }
        },
        {
          "id": "smp7-b1-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Hasil dari $(-6) \\times 4 : (-2)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "-12"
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
              "text": "-8"
            }
          ],
          "correctAnswer": "C",
          "hint": "Perhatikan aturan tanda pada operasi perkalian dan pembagian bilangan bulat: perkalian atau pembagian dua bilangan dengan tanda berbeda menghasilkan negatif, sedangkan tanda yang sama menghasilkan positif. Lakukan operasi secara berurutan dari kiri ke kanan.",
          "bestSolution": "**Diketahui:**\n- Operasi yang akan dihitung adalah $(-6) \\times 4 : (-2)$.\n\n**Ditanya:** Hasil operasi campuran perkalian dan pembagian tersebut.\n\n**Langkah Penyelesaian:**\n1. Kerjakan perkalian terlebih dahulu sesuai urutan operasi. Perkalian bilangan negatif dengan bilangan positif menghasilkan bilangan negatif:\n$$(-6) \\times 4 = -24$$\n2. Lanjutkan dengan pembagian oleh $-2$. Pembagian dua bilangan bertanda sama (negatif dibagi negatif) menghasilkan bilangan positif:\n$$-24 : (-2) = \\frac{-24}{-2} = 12$$\n3. Jadi hasil akhir dari operasi tersebut adalah $12$.\n\n**Jawaban:** Hasilnya adalah $12$ (Opsi C)."
        },
        {
          "id": "smp7-b1-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Suhu mula-mula suatu ruangan pendingin adalah $-4^\\circ\\text{C}$. Ruangan tersebut kemudian diturunkan suhunya sebesar $7^\\circ\\text{C}$. Suhu ruangan pendingin sekarang adalah...",
          "options": [
            {
              "key": "A",
              "text": "$-11^\\circ\\text{C}$"
            },
            {
              "key": "B",
              "text": "$3^\\circ\\text{C}$"
            },
            {
              "key": "C",
              "text": "$-3^\\circ\\text{C}$"
            },
            {
              "key": "D",
              "text": "$11^\\circ\\text{C}$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Diturunkan artinya dikurangi: $-4 - 7$.",
          "bestSolution": "**Diketahui:**\n- Suhu mula-mula ruangan pendingin: $-4^\\circ\\text{C}$.\n- Suhu diturunkan sebesar $7^\\circ\\text{C}$.\n\n**Ditanya:** Suhu ruangan pendingin sekarang.\n\n**Langkah Penyelesaian:**\n1. \"Diturunkan sebesar $7^\\circ\\text{C}$\" berarti suhu dikurangi $7$, sehingga operasinya adalah:\n$$-4 - 7$$\n2. Pengurangan oleh bilangan positif setara dengan penjumlahan dua bilangan negatif. Jumlahkan nilai mutlaknya, lalu beri tanda negatif:\n$$-4 - 7 = -(4 + 7) = -11$$\n3. Jadi suhu ruangan pendingin sekarang adalah $-11^\\circ\\text{C}$.\n\n**Jawaban:** Suhu ruangan sekarang adalah $-11^\\circ\\text{C}$ (Opsi A).",
          "visual": {
            "type": "number-line",
            "props": {
              "title": "Penurunan Suhu Ruang Pendingin",
              "caption": "*Suhu awal −4°C, kemudian turun 7°C",
              "min": -15,
              "max": 5,
              "step": 1,
              "marks": [
                {
                  "val": -4,
                  "label": "−4°C"
                }
              ],
              "targetLabel": "Suhu Akhir = ?"
            }
          }
        },
        {
          "id": "smp7-b1-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dalam suatu kompetisi matematika, setiap jawaban benar diberi skor 4, jawaban salah diberi skor -2, dan tidak dijawab diberi skor -1. Dari 40 soal yang diberikan, seorang peserta menjawab benar 31 soal dan tidak menjawab 3 soal. Total skor yang diperoleh peserta tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "112"
            },
            {
              "key": "B",
              "text": "115"
            },
            {
              "key": "C",
              "text": "105"
            },
            {
              "key": "D",
              "text": "109"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan terlebih dahulu jumlah soal yang dijawab salah dengan mengurangkan total soal dengan jumlah soal yang dijawab benar dan soal yang tidak dijawab. Gunakan skor masing-masing kategori untuk menghitung total skor.",
          "bestSolution": "**Diketahui:**\n- Total soal: $40$.\n- Jawaban benar: $31$ soal dengan skor $4$.\n- Tidak dijawab: $3$ soal dengan skor $-1$.\n- Jawaban salah: skor $-2$.\n\n**Ditanya:** Total skor yang diperoleh peserta.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak soal yang dijawab salah dengan mengurangi total soal dengan soal benar dan soal yang tidak dijawab:\n$$40 - (31 + 3) = 40 - 34 = 6\\text{ soal}$$\n2. Hitung skor untuk setiap kategori:\n- Jawaban benar: $31 \\times 4 = 124$\n- Jawaban salah: $6 \\times (-2) = -12$\n- Tidak dijawab: $3 \\times (-1) = -3$\n3. Jumlahkan seluruh skor:\n$$\\text{Total} = 124 + (-12) + (-3) = 124 - 15 = 109$$\n\n**Jawaban:** Total skor yang diperoleh peserta adalah $109$ (Opsi D)."
        },
        {
          "id": "smp7-b1-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Hasil dari operasi $-15 + (-28)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "43"
            },
            {
              "key": "B",
              "text": "-43"
            },
            {
              "key": "C",
              "text": "-13"
            },
            {
              "key": "D",
              "text": "13"
            }
          ],
          "correctAnswer": "B",
          "hint": "Penjumlahan dua bilangan negatif menghasilkan bilangan negatif dengan menjumlahkan nilai mutlaknya: $-(15 + 28)$.",
          "bestSolution": "**Diketahui:**\n- Operasi yang akan dihitung adalah $-15 + (-28)$.\n\n**Ditanya:** Hasil operasi tersebut.\n\n**Langkah Penyelesaian:**\n1. Penjumlahan dua bilangan negatif menghasilkan bilangan negatif. Nilai mutlak kedua bilangan dijumlahkan terlebih dahulu:\n$$-15 + (-28) = -(15 + 28)$$\n2. Hitung jumlah di dalam tanda kurung:\n$$15 + 28 = 43$$\n3. Beri tanda negatif pada hasil penjumlahan tersebut:\n$$-15 + (-28) = -43$$\n\n**Jawaban:** Hasil operasi adalah $-43$ (Opsi B).",
          "visual": {
            "type": "number-line",
            "props": {
              "title": "Penjumlahan Bilangan Negatif",
              "caption": "*Mulai dari −15, lalu tambah −28 (bergeser ke kiri)",
              "min": -50,
              "max": 10,
              "step": 5,
              "marks": [
                {
                  "val": -15,
                  "label": "−15"
                }
              ],
              "targetLabel": "Hasil = ?"
            }
          }
        },
        {
          "id": "smp7-b1-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari $(-8) \\times (-12)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "-96"
            },
            {
              "key": "B",
              "text": "84"
            },
            {
              "key": "C",
              "text": "-84"
            },
            {
              "key": "D",
              "text": "96"
            }
          ],
          "correctAnswer": "D",
          "hint": "Perkalian dua bilangan bulat bertanda sama (negatif kali negatif) menghasilkan bilangan positif: $(-a) \\times (-b) = a \\times b$.",
          "bestSolution": "**Diketahui:**\n- Operasi yang akan dihitung adalah $(-8) \\times (-12)$.\n\n**Ditanya:** Hasil perkalian tersebut.\n\n**Langkah Penyelesaian:**\n1. Perhatikan tanda kedua bilangan. Keduanya negatif, sehingga hasil perkaliannya bertanda positif:\n$$(-8) \\times (-12) = +(8 \\times 12)$$\n2. Hitung hasil perkalian bilangan positifnya:\n$$8 \\times 12 = 96$$\n3. Jadi hasil akhirnya adalah bilangan positif $96$.\n\n**Jawaban:** Hasilnya adalah $96$ (Opsi D)."
        },
        {
          "id": "smp7-b1-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari $(-72) : 8$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "9"
            },
            {
              "key": "B",
              "text": "-9"
            },
            {
              "key": "C",
              "text": "-8"
            },
            {
              "key": "D",
              "text": "8"
            }
          ],
          "correctAnswer": "B",
          "hint": "Pembagian bilangan berbeda tanda (negatif dibagi positif) menghasilkan bilangan negatif.",
          "bestSolution": "**Diketahui:**\n- Operasi yang akan dihitung adalah $(-72) : 8$.\n\n**Ditanya:** Hasil pembagian tersebut.\n\n**Langkah Penyelesaian:**\n1. Bilangan yang dibagi bertanda negatif sedangkan pembaginya positif (tanda berbeda), sehingga hasil pembagian bertanda negatif:\n$$(-72) : 8 = -\\frac{72}{8}$$\n2. Hitung pembagian nilai mutlaknya:\n$$72 : 8 = 9$$\n3. Beri tanda negatif pada hasil tersebut:\n$$(-72) : 8 = -9$$\n\n**Jawaban:** Hasilnya adalah $-9$ (Opsi B)."
        },
        {
          "id": "smp7-b1-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari operasi hitung campuran $18 - (-6) \\times 4 + (-10)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "32"
            },
            {
              "key": "B",
              "text": "6"
            },
            {
              "key": "C",
              "text": "40"
            },
            {
              "key": "D",
              "text": "-16"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan urutan operasi hitung (koidabaku): selesaikan perkalian terlebih dahulu sebelum penjumlahan dan pengurangan dari kiri ke kanan.",
          "bestSolution": "**Diketahui:**\n- Operasi hitung campuran yang akan dihitung adalah $18 - (-6) \\times 4 + (-10)$.\n\n**Ditanya:** Hasil operasi hitung campuran tersebut.\n\n**Langkah Penyelesaian:**\n1. Kerjakan perkalian terlebih dahulu sebelum penjumlahan dan pengurangan:\n$$(-6) \\times 4 = -24$$\n2. Substitusikan hasil perkalian ke dalam operasi:\n$$18 - (-24) + (-10)$$\n3. Ubah pengurangan bilangan negatif menjadi penjumlahan, lalu hitung dari kiri ke kanan:\n$$18 + 24 + (-10) = 42 - 10 = 32$$\n4. Jadi hasil akhirnya adalah $32$.\n\n**Jawaban:** Hasil operasi adalah $32$ (Opsi A)."
        },
        {
          "id": "smp7-b1-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Suhu udara di kota Tokyo pada pagi hari adalah $-3^\\circ\\text{C}$. Pada siang hari suhu naik sebesar $8^\\circ\\text{C}$, kemudian pada malam hari turun sebesar $6^\\circ\\text{C}$. Suhu udara pada malam hari adalah...",
          "options": [
            {
              "key": "A",
              "text": "1°C"
            },
            {
              "key": "B",
              "text": "-5°C"
            },
            {
              "key": "C",
              "text": "2°C"
            },
            {
              "key": "D",
              "text": "-1°C"
            }
          ],
          "correctAnswer": "D",
          "hint": "Catat perubahan suhu secara bertahap: mulai dari suhu pagi hari, tambahkan besar kenaikan suhu pada siang hari, lalu kurangi dengan besar penurunan suhu pada malam hari.",
          "bestSolution": "**Diketahui:**\n- Suhu pagi hari: $-3^\\circ\\text{C}$.\n- Suhu siang naik $8^\\circ\\text{C}$.\n- Suhu malam turun $6^\\circ\\text{C}$.\n\n**Ditanya:** Suhu udara pada malam hari.\n\n**Langkah Penyelesaian:**\n1. Nyatakan perubahan suhu sebagai operasi: kenaikan ditambahkan, penurunan dikurangi.\n$$-3 + 8 - 6$$\n2. Hitung dari kiri ke kanan. Pertama, $-3 + 8 = 5$.\n3. Kemudian kurangi dengan $6$:\n$$5 - 6 = -1$$\n4. Jadi suhu udara pada malam hari adalah $-1^\\circ\\text{C}$.\n\n**Jawaban:** Suhu malam hari adalah $-1^\\circ\\text{C}$ (Opsi D)."
        },
        {
          "id": "smp7-b1-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Seorang penyelam berada pada kedalaman 18 meter di bawah permukaan laut. Penyelam tersebut naik sejauh 7 meter, lalu menyelam lagi sedalam 4 meter. Posisi penyelam sekarang berada pada kedalaman...",
          "options": [
            {
              "key": "A",
              "text": "21 meter di bawah permukaan laut"
            },
            {
              "key": "B",
              "text": "15 meter di bawah permukaan laut"
            },
            {
              "key": "C",
              "text": "11 meter di bawah permukaan laut"
            },
            {
              "key": "D",
              "text": "17 meter di bawah permukaan laut"
            }
          ],
          "correctAnswer": "B",
          "hint": "Nyatakan kedalaman di bawah permukaan laut sebagai bilangan negatif, gerakan naik sebagai penambahan bilangan positif, dan penyelaman kembali sebagai pengurangan. Lakukan penjumlahan dan pengurangan secara berurutan.",
          "bestSolution": "**Diketahui:**\n- Posisi awal penyelam: $18$ meter di bawah permukaan laut, ditulis $-18$ meter.\n- Penyelam naik $7$ meter.\n- Penyelam menyelam lagi $4$ meter.\n\n**Ditanya:** Posisi penyelam sekarang.\n\n**Langkah Penyelesaian:**\n1. Nyatakan gerakan naik sebagai penambahan dan gerakan menyelam lagi sebagai pengurangan:\n$$-18 + 7 - 4$$\n2. Hitung dari kiri ke kanan. Setelah naik $7$ meter:\n$$-18 + 7 = -11\\text{ meter}$$\n3. Setelah menyelam lagi $4$ meter:\n$$-11 - 4 = -15\\text{ meter}$$\n4. Tanda negatif menunjukkan posisi $15$ meter di bawah permukaan laut.\n\n**Jawaban:** Penyelam berada $15$ meter di bawah permukaan laut (Opsi B)."
        },
        {
          "id": "smp7-b1-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dalam kompetisi matematika, setiap jawaban benar diberi skor 4, salah diberi skor -2, dan tidak dijawab diberi skor 0. Dari 40 soal, Ahmad menjawab benar 31 soal dan tidak menjawab 3 soal. Skor yang diperoleh Ahmad adalah...",
          "options": [
            {
              "key": "A",
              "text": "118"
            },
            {
              "key": "B",
              "text": "124"
            },
            {
              "key": "C",
              "text": "112"
            },
            {
              "key": "D",
              "text": "106"
            }
          ],
          "correctAnswer": "C",
          "hint": "Hitung banyak soal yang salah dari total soal dikurangi soal benar dan tidak dijawab. Kalikan banyak soal pada masing-masing kategori dengan skornya, lalu jumlahkan hasilnya.",
          "bestSolution": "**Diketahui:**\n- Total soal: $40$.\n- Jawaban benar: $31$ soal dengan skor $4$.\n- Tidak dijawab: $3$ soal dengan skor $0$.\n- Jawaban salah: skor $-2$.\n\n**Ditanya:** Skor yang diperoleh Ahmad.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak soal yang dijawab salah:\n$$40 - 31 - 3 = 6\\text{ soal}$$\n2. Hitung skor tiap kategori:\n- Benar: $31 \\times 4 = 124$\n- Salah: $6 \\times (-2) = -12$\n- Tidak dijawab: $3 \\times 0 = 0$\n3. Jumlahkan seluruh skor:\n$$\\text{Skor} = 124 + (-12) + 0 = 112$$\n\n**Jawaban:** Skor yang diperoleh Ahmad adalah $112$ (Opsi C)."
        },
        {
          "id": "smp7-b1-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Suhu daging di dalam freezer mula-mula adalah $-12^\\circ\\text{C}$. Daging tersebut dikeluarkan dan didiamkan sehingga suhunya naik rata-rata $3^\\circ\\text{C}$ setiap 5 menit. Suhu daging setelah 25 menit adalah...",
          "options": [
            {
              "key": "A",
              "text": "-3°C"
            },
            {
              "key": "B",
              "text": "3°C"
            },
            {
              "key": "C",
              "text": "0°C"
            },
            {
              "key": "D",
              "text": "5°C"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan berapa banyak periode waktu 5 menit yang berlalu dalam total waktu tersebut. Kalikan jumlah periode dengan besar kenaikan suhu setiap periode, lalu tambahkan ke suhu awal.",
          "bestSolution": "**Diketahui:**\n- Suhu awal daging: $-12^\\circ\\text{C}$.\n- Kenaikan suhu rata-rata: $3^\\circ\\text{C}$ setiap $5$ menit.\n- Lama waktu: $25$ menit.\n\n**Ditanya:** Suhu daging setelah $25$ menit.\n\n**Langkah Penyelesaian:**\n1. Tentukan banyak periode $5$ menit dalam $25$ menit:\n$$\\frac{25}{5} = 5\\text{ periode}$$\n2. Hitung total kenaikan suhu selama $5$ periode:\n$$5 \\times 3^\\circ\\text{C} = 15^\\circ\\text{C}$$\n3. Tambahkan kenaikan suhu ke suhu awal:\n$$-12 + 15 = 3^\\circ\\text{C}$$\n\n**Jawaban:** Suhu daging setelah $25$ menit adalah $3^\\circ\\text{C}$ (Opsi B)."
        },
        {
          "id": "smp7-b1-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai dari $|-25| - |14| + |-8|$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "19"
            },
            {
              "key": "B",
              "text": "3"
            },
            {
              "key": "C",
              "text": "-29"
            },
            {
              "key": "D",
              "text": "21"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ingat bahwa nilai mutlak suatu bilangan selalu bernilai non-negatif ($|x| \\ge 0$). Ubah setiap bentuk nilai mutlak menjadi bilangan tak negatif, lalu hitung operasi penjumlahan dan pengurangannya.",
          "bestSolution": "**Diketahui:**\n- Bentuk yang akan dihitung adalah $|-25| - |14| + |-8|$.\n\n**Ditanya:** Nilai dari bentuk tersebut.\n\n**Langkah Penyelesaian:**\n1. Nilai mutlak selalu berupa bilangan tak negatif. Hitung masing-masing nilai mutlak:\n$$|-25| = 25, \\quad |14| = 14, \\quad |-8| = 8$$\n2. Substitusikan nilai-nilai tersebut ke bentuk semula:\n$$25 - 14 + 8$$\n3. Hitung dari kiri ke kanan:\n$$25 - 14 = 11$$\n$$11 + 8 = 19$$\n\n**Jawaban:** Nilai dari bentuk tersebut adalah $19$ (Opsi A)."
        },
        {
          "id": "smp7-b1-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Faktor persekutuan terbesar (FPB) dari 48 dan 72 adalah...",
          "options": [
            {
              "key": "A",
              "text": "12"
            },
            {
              "key": "B",
              "text": "16"
            },
            {
              "key": "C",
              "text": "24"
            },
            {
              "key": "D",
              "text": "8"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan faktorisasi prima dari kedua bilangan. FPB diperoleh dari perkalian faktor-faktor prima yang sama dengan pangkat terkecil.",
          "bestSolution": "**Diketahui:**\n- Bilangan yang dicari FPB-nya adalah $48$ dan $72$.\n\n**Ditanya:** FPB dari $48$ dan $72$.\n\n**Langkah Penyelesaian:**\n1. Tentukan faktorisasi prima kedua bilangan:\n$$48 = 2^4 \\times 3$$\n$$72 = 2^3 \\times 3^2$$\n2. FPB diambil dari faktor prima yang sama dengan pangkat terkecil. Faktor prima yang sama adalah $2$ dan $3$, dengan pangkat terkecil $2^3$ dan $3^1$:\n$$\\text{FPB} = 2^3 \\times 3$$\n3. Hitung hasilnya:\n$$\\text{FPB} = 8 \\times 3 = 24$$\n\n**Jawaban:** FPB dari $48$ dan $72$ adalah $24$ (Opsi C)."
        },
        {
          "id": "smp7-b1-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Selisih antara $\\text{KPK}$ dan $\\text{FPB}$ dari pasangan bilangan 24 dan 36 adalah...",
          "options": [
            {
              "key": "A",
              "text": "60"
            },
            {
              "key": "B",
              "text": "48"
            },
            {
              "key": "C",
              "text": "72"
            },
            {
              "key": "D",
              "text": "84"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan $\\text{KPK}(24, 36)$ dan $\\text{FPB}(24, 36)$ menggunakan faktorisasi prima, lalu kurangkan keduanya.",
          "bestSolution": "**Diketahui:**\n- Pasangan bilangan $24$ dan $36$.\n\n**Ditanya:** Selisih antara KPK dan FPB dari kedua bilangan tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan faktorisasi prima kedua bilangan:\n$$24 = 2^3 \\times 3$$\n$$36 = 2^2 \\times 3^2$$\n2. Hitung KPK menggunakan faktor prima dengan pangkat terbesar:\n$$\\text{KPK}(24, 36) = 2^3 \\times 3^2 = 8 \\times 9 = 72$$\n3. Hitung FPB menggunakan faktor prima sama dengan pangkat terkecil:\n$$\\text{FPB}(24, 36) = 2^2 \\times 3 = 4 \\times 3 = 12$$\n4. Hitung selisih KPK dan FPB:\n$$72 - 12 = 60$$\n\n**Jawaban:** Selisih KPK dan FPB adalah $60$ (Opsi A)."
        },
        {
          "id": "smp7-b1-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Tiga buah lampu dinyalakan bersamaan. Lampu merah menyala setiap 6 detik, lampu kuning setiap 8 detik, dan lampu hijau setiap 12 detik. Ketiga lampu akan menyala bersamaan untuk kedua kalinya setelah...",
          "options": [
            {
              "key": "A",
              "text": "36 detik"
            },
            {
              "key": "B",
              "text": "48 detik"
            },
            {
              "key": "C",
              "text": "18 detik"
            },
            {
              "key": "D",
              "text": "24 detik"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan KPK dari ketiga interval waktu menyala lampu tersebut untuk menemukan waktu nyala bersamaan berikutnya.",
          "bestSolution": "**Diketahui:**\n- Lampu merah menyala setiap $6$ detik.\n- Lampu kuning menyala setiap $8$ detik.\n- Lampu hijau menyala setiap $12$ detik.\n\n**Ditanya:** Waktu ketiga lampu menyala bersamaan untuk kedua kalinya.\n\n**Langkah Penyelesaian:**\n1. Ketiga lampu menyala bersamaan lagi setelah waktu yang merupakan kelipatan persekutuan dari $6$, $8$, dan $12$. Waktu tercepat adalah KPK ketiganya.\n2. Faktorkan setiap bilangan:\n$$6 = 2 \\times 3, \\quad 8 = 2^3, \\quad 12 = 2^2 \\times 3$$\n3. Ambil faktor prima dengan pangkat terbesar:\n$$\\text{KPK}(6, 8, 12) = 2^3 \\times 3 = 8 \\times 3 = 24$$\n4. Jadi ketiga lampu akan menyala bersamaan lagi setelah $24$ detik.\n\n**Jawaban:** Ketiga lampu menyala bersamaan lagi setelah $24$ detik (Opsi D)."
        },
        {
          "id": "smp7-b1-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jika $a = -3, b = 2,$ dan $c = -4$, maka nilai dari $\\frac{a^2 - 2bc}{a + b + c}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "-5"
            },
            {
              "key": "B",
              "text": "5"
            },
            {
              "key": "C",
              "text": "-3"
            },
            {
              "key": "D",
              "text": "4"
            }
          ],
          "correctAnswer": "A",
          "hint": "Substitusikan nilai $a$, $b$, dan $c$ ke dalam pembilang dan penyebut secara terpisah, lalu selesaikan operasi hitung dengan memperhatikan aturan tanda bilangan bulat.",
          "bestSolution": "**Diketahui:**\n- $a = -3$, $b = 2$, dan $c = -4$.\n- Bentuk yang akan dihitung adalah $\\frac{a^2 - 2bc}{a + b + c}$.\n\n**Ditanya:** Nilai dari bentuk tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung pembilang dengan substitusi nilai $a$, $b$, dan $c$:\n$$a^2 - 2bc = (-3)^2 - 2(2)(-4)$$\n$$(-3)^2 = 9, \\quad 2(2)(-4) = -16$$\n$$9 - (-16) = 9 + 16 = 25$$\n2. Hitung penyebut dengan substitusi nilai $a$, $b$, dan $c$:\n$$a + b + c = -3 + 2 + (-4) = -1 - 4 = -5$$\n3. Bagi pembilang dengan penyebut:\n$$\\frac{25}{-5} = -5$$\n\n**Jawaban:** Nilai dari bentuk tersebut adalah $-5$ (Opsi A)."
        },
        {
          "id": "smp7-b1-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Di sebuah ruang pendingin, suhu mula-mula adalah $25^\\circ\\text{C}$. Mesin pendingin dinyalakan sehingga suhu turun $2^\\circ\\text{C}$ setiap 3 menit. Setelah beberapa menit, suhu ruang menjadi $-7^\\circ\\text{C}$. Lama mesin pendingin telah beroperasi adalah...",
          "options": [
            {
              "key": "A",
              "text": "45 menit"
            },
            {
              "key": "B",
              "text": "48 menit"
            },
            {
              "key": "C",
              "text": "42 menit"
            },
            {
              "key": "D",
              "text": "50 menit"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung total penurunan suhu dari suhu awal ke suhu akhir. Bagilah dengan besar penurunan suhu per satuan waktu untuk mengetahui berapa banyak interval waktu yang terjadi, lalu kalikan dengan durasi setiap interval.",
          "bestSolution": "**Diketahui:**\n- Suhu mula-mula: $25^\\circ\\text{C}$.\n- Suhu turun $2^\\circ\\text{C}$ setiap $3$ menit.\n- Suhu akhir: $-7^\\circ\\text{C}$.\n\n**Ditanya:** Lama mesin pendingin beroperasi.\n\n**Langkah Penyelesaian:**\n1. Hitung total penurunan suhu dari suhu awal ke suhu akhir:\n$$25 - (-7) = 25 + 7 = 32^\\circ\\text{C}$$\n2. Banyak interval penurunan $2^\\circ\\text{C}$ yang terjadi:\n$$\\frac{32}{2} = 16\\text{ interval}$$\n3. Setiap interval berlangsung $3$ menit, sehingga total waktu:\n$$16 \\times 3 = 48\\text{ menit}$$\n\n**Jawaban:** Lama mesin pendingin beroperasi adalah $48$ menit (Opsi B)."
        },
        {
          "id": "smp7-b1-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Banyaknya bilangan bulat antara $-50$ dan $50$ yang habis dibagi 4 tetapi tidak habis dibagi 6 adalah...",
          "options": [
            {
              "key": "A",
              "text": "24"
            },
            {
              "key": "B",
              "text": "8"
            },
            {
              "key": "C",
              "text": "16"
            },
            {
              "key": "D",
              "text": "20"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tentukan jumlah bilangan kelipatan suatu angka dalam rentang tertentu, lalu kurangi dengan jumlah kelipatan persekutuannya (KPK dari kedua pembagi) pada rentang yang sama menggunakan prinsip inklusi-eksklusi.",
          "bestSolution": "**Diketahui:**\n- Bilangan bulat antara $-50$ dan $50$.\n\n**Ditanya:** Banyak bilangan yang habis dibagi $4$ tetapi tidak habis dibagi $6$.\n\n**Langkah Penyelesaian:**\n1. Bilangan kelipatan $4$ antara $-50$ dan $50$ adalah $-48, -44, \\dots, 0, \\dots, 44, 48$. Banyaknya:\n$$\\frac{48 - (-48)}{4} + 1 = \\frac{96}{4} + 1 = 25$$\n2. Bilangan yang habis dibagi $4$ dan $6$ sekaligus adalah kelipatan KPK dari $4$ dan $6$. Karena $\\text{KPK}(4, 6) = 12$, kelipatannya adalah $-48, -36, \\dots, 0, \\dots, 36, 48$. Banyaknya:\n$$\\frac{48 - (-48)}{12} + 1 = \\frac{96}{12} + 1 = 9$$\n3. Gunakan prinsip inklusi-eksklusi dengan mengurangi kelipatan $12$ dari kelipatan $4$:\n$$25 - 9 = 16$$\n\n**Jawaban:** Banyak bilangan yang dimaksud adalah $16$ (Opsi C)."
        },
        {
          "id": "smp7-b1-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua bilangan bulat $p$ dan $q$ memenuhi $p + q = -5$ dan $p \\times q = -36$. Jika $p > q$, maka nilai dari $p - q$ adalah...",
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
              "text": "13"
            },
            {
              "key": "D",
              "text": "15"
            }
          ],
          "correctAnswer": "C",
          "hint": "Cari dua bilangan yang jika dikalikan menghasilkan $-36$ dan jika dijumlahkan menghasilkan $-5$. Perhatikan syarat bahwa $p > q$, lalu hitung nilai $p - q$.",
          "bestSolution": "**Diketahui:**\n- Dua bilangan bulat $p$ dan $q$ memenuhi $p + q = -5$ dan $p \\times q = -36$.\n- $p > q$.\n\n**Ditanya:** Nilai dari $p - q$.\n\n**Langkah Penyelesaian:**\n1. Karena hasil kali $p \\times q = -36$ negatif, satu bilangan positif dan satu bilangan negatif. Cari pasangan faktor $-36$ yang jumlahnya $-5$. Pasangan yang sesuai adalah $4$ dan $-9$ karena:\n$$4 + (-9) = -5, \\quad 4 \\times (-9) = -36$$\n2. Karena $p > q$, maka $p = 4$ dan $q = -9$.\n3. Hitung $p - q$:\n$$p - q = 4 - (-9) = 4 + 9 = 13$$\n\n**Jawaban:** Nilai dari $p - q$ adalah $13$ (Opsi C)."
        }
      ]
    },
    {
      "id": "smp7-bab2-bilangan-rasional",
      "title": "Bab 2: Bilangan Rasional",
      "summary": {
        "overview": "Di kehidupan nyata, banyak kuantitas yang tidak dapat dinyatakan dalam bilangan bulat utuh. Ketika seorang juru masak menakar $\\frac{3}{4}$ sendok teh garam dapur, seorang penjahit memotong 2,5 meter kain sutra, atau sebuah toko menawarkan diskon 35% pada musim liburan, kita berhadapan langsung dengan Bilangan Rasional.\n\nKata 'rasional' berasal dari kata rasio (perbandingan). Bilangan rasional adalah segala bilangan yang dapat dituliskan secara tepat ke dalam bentuk pecahan $\\frac{a}{b}$, di mana pembilang $a$ dan penyebut $b$ adalah bilangan bulat serta $b \\neq 0$. Bilangan bulat itu sendiri (misalnya $5 = \\frac{5}{1}$), pecahan biasa, pecahan campuran, desimal berhingga (seperti $0{,}75 = \\frac{3}{4}$), dan desimal berulang tak hingga (seperti $0{,}333\\dots = \\frac{1}{3}$) seluruhnya merupakan keluarga besar bilangan rasional.\n\nBab ini membimbing siswa Kelas 7 memahami definisi konseptual bilangan rasional, mengubah representasi pecahan ke desimal dan sebaliknya, membandingkan dan mengurutkan berbagai pecahan dengan menyamakan penyebut (KPK) atau desimal, serta melakukan operasi penjumlahan, pengurangan, perkalian, dan pembagian pecahan pada skenario kontekstual pembagian warisan, resep makanan, dan luas lahan.",
        "coreConcepts": [
          "Definisi Bilangan Rasional: Bilangan yang dapat dinyatakan dalam bentuk $\\frac{a}{b}$ dengan $a, b \\in \\mathbb{Z}$ dan $b \\neq 0$.",
          "Konversi Bentuk Pecahan dan Desimal:\n- Pecahan ke Desimal: Membagi pembilang dengan penyebut secara bersusun (porogapit).\n- Desimal ke Pecahan: Memperhatikan jumlah digit di belakang koma (1 digit persepuluh, 2 digit perseratus, dst.) lalu disederhanakan dengan membagi FPB.",
          "Membandingkan Bilangan Rasional: Menyamakan penyebut menggunakan Kelipatan Persekutuan Terkecil (KPK) atau mengalikan silang: $\\frac{a}{b} > \\frac{c}{d} \\iff a \\cdot d > b \\cdot c$ (untuk $b, d > 0$).",
          "Operasi Hitung Pecahan:\n- Penjumlahan & Pengurangan: Wajib menyamakan penyebut terlebih dahulu: $\\frac{a}{c} \\pm \\frac{b}{c} = \\frac{a \\pm b}{c}$.\n- Perkalian: Kalikan pembilang dengan pembilang, penyebut dengan penyebut: $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\cdot c}{b \\cdot d}$.\n- Pembagian: Mengalikan dengan kebalikan pecahan pembagi: $\\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$."
        ],
        "workedExamples": [
          {
            "title": "Operasi Campuran Pecahan Resep Roti",
            "problem": "Ibu memiliki persediaan tepung terigu sebanyak $2\\frac{1}{2}\\text{ kg}$. Ibu membeli lagi tepung terigu sebanyak $1\\frac{3}{4}\\text{ kg}$. Jika $2\\frac{1}{4}\\text{ kg}$ tepung digunakan untuk membuat adonan roti, berapa kilogram sisa tepung terigu Ibu sekarang?",
            "solution": "Langkah 1: Susun kalimat matematika:\n$$2\\frac{1}{2} + 1\\frac{3}{4} - 2\\frac{1}{4}$$\n\nLangkah 2: Selesaikan operasi pecahan sejenis terlebih dahulu:\n$$1\\frac{3}{4} - 2\\frac{1}{4} = -\\frac{2}{4} = -\\frac{1}{2}$$\nAtau ubah seluruhnya ke pecahan berpenyebut sama (KPK $= 4$):\n$$2\\frac{2}{4} + 1\\frac{3}{4} - 2\\frac{1}{4} = (2 + 1 - 2) + \\left(\\frac{2 + 3 - 1}{4}\\right)$$\n$$= 1 + \\frac{4}{4} = 1 + 1 = 2\\text{ kg}$$\nSisa tepung terigu Ibu adalah **2 kg**."
          },
          {
            "title": "Pembagian Pecahan Pembungkus Gula Pasir",
            "problem": "Pak Ahmad memiliki $15\\text{ kg}$ gula pasir yang akan dibungkus ke dalam beberapa kantong plastik kecil. Jika setiap kantong plastik berisi $\\frac{3}{4}\\text{ kg}$ gula pasir, berapa banyak kantong plastik yang dibutuhkan?",
            "solution": "Langkah 1: Gunakan operasi pembagian pecahan:\n$$\\text{Banyak kantong} = 15 : \\frac{3}{4}$$\n\nLangkah 2: Ubah pembagian menjadi perkalian dengan kebalikan pembagi:\n$$15 \\times \\frac{4}{3} = \\frac{15 \\times 4}{3} = \\frac{60}{3} = 20$$\nBanyak kantong plastik yang dibutuhkan adalah **20 kantong**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Perkalian Pecahan",
            "formula": "\\frac{a}{b} \\times \\frac{c}{d} = \\frac{ac}{bd}"
          },
          {
            "label": "Pembagian Pecahan",
            "formula": "\\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}"
          }
        ],
        "misconceptions": [
          "Menjumlahkan pembilang dengan pembilang dan penyebut dengan penyebut secara langsung: $\\frac{1}{2} + \\frac{1}{3} \\neq \\frac{2}{5}$. Penyebut wajib disamakan terlebih dahulu!",
          "Lupa membalik posisi pembilang dan penyebut pada pecahan kedua saat melakukan operasi pembagian."
        ],
        "tutorTip": "Ingat rumus pembagian pecahan: 'Bagi jadi Kali, Pecahan belakang Dibalik!' Contoh: $6 : \\frac{2}{3} = 6 \\times \\frac{3}{2} = 9$."
      },
      "questions": [
        {
          "id": "smp7-b2-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Hasil dari $\\frac{2}{3} + \\frac{1}{4}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{3}{7}$"
            },
            {
              "key": "B",
              "text": "$\\frac{3}{12}$"
            },
            {
              "key": "C",
              "text": "$\\frac{11}{12}$"
            },
            {
              "key": "D",
              "text": "$\\frac{5}{12}$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Samakan penyebut dengan KPK dari 3 dan 4, yaitu 12.",
          "bestSolution": "**Diketahui:**\n- Operasi penjumlahan pecahan $\\frac{2}{3} + \\frac{1}{4}$.\n\n**Ditanya:** Hasil penjumlahan tersebut.\n\n**Langkah Penyelesaian:**\n1. Samakan penyebut kedua pecahan. KPK dari $3$ dan $4$ adalah $12$, sehingga:\n$$\\frac{2}{3} = \\frac{2 \\times 4}{3 \\times 4} = \\frac{8}{12}$$\n$$\\frac{1}{4} = \\frac{1 \\times 3}{4 \\times 3} = \\frac{3}{12}$$\n2. Jumlahkan pembilang kedua pecahan dengan penyebut yang sama:\n$$\\frac{8}{12} + \\frac{3}{12} = \\frac{8 + 3}{12} = \\frac{11}{12}$$\n3. Pecahan $\\frac{11}{12}$ sudah paling sederhana karena $11$ dan $12$ tidak memiliki faktor persekutuan selain $1$.\n\n**Jawaban:** Hasilnya adalah $\\frac{11}{12}$ (Opsi C)."
        },
        {
          "id": "smp7-b2-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Hasil perkalian pecahan $\\frac{3}{5} \\times \\frac{10}{9}$ dalam bentuk paling sederhana adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{2}{3}$"
            },
            {
              "key": "B",
              "text": "$\\frac{30}{45}$"
            },
            {
              "key": "C",
              "text": "$\\frac{1}{2}$"
            },
            {
              "key": "D",
              "text": "$\\frac{5}{6}$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Lakukan penyederhanaan silang: 10 dibagi 5 menjadi 2, dan 9 dibagi 3 menjadi 3.",
          "bestSolution": "**Diketahui:**\n- Operasi perkalian pecahan $\\frac{3}{5} \\times \\frac{10}{9}$.\n\n**Ditanya:** Hasil perkalian dalam bentuk paling sederhana.\n\n**Langkah Penyelesaian:**\n1. Kalikan pembilang dengan pembilang dan penyebut dengan penyebut:\n$$\\frac{3}{5} \\times \\frac{10}{9} = \\frac{3 \\times 10}{5 \\times 9} = \\frac{30}{45}$$\n2. Sederhanakan pecahan dengan membagi pembilang dan penyebut dengan FPB-nya, yaitu $15$:\n$$\\frac{30 : 15}{45 : 15} = \\frac{2}{3}$$\n3. Cara lain adalah menyederhanakan silang: $3$ dan $9$ dibagi $3$ menjadi $1$ dan $3$, sedangkan $10$ dan $5$ dibagi $5$ menjadi $2$ dan $1$, sehingga hasilnya $\\frac{1 \\times 2}{1 \\times 3} = \\frac{2}{3}$.\n\n**Jawaban:** Bentuk paling sederhananya adalah $\\frac{2}{3}$ (Opsi A)."
        },
        {
          "id": "smp7-b2-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Urutan bilangan rasional berikut dari yang terkecil ke terbesar adalah: $0{,}65$; $\\frac{5}{8}$; $60\\%$; dan $\\frac{2}{3}$.",
          "options": [
            {
              "key": "A",
              "text": "$60\\%$; $\\frac{5}{8}$; $0{,}65$; $\\frac{2}{3}$"
            },
            {
              "key": "B",
              "text": "$\\frac{5}{8}$; $60\\%$; $0{,}65$; $\\frac{2}{3}$"
            },
            {
              "key": "C",
              "text": "$60\\%$; $0{,}65$; $\\frac{5}{8}$; $\\frac{2}{3}$"
            },
            {
              "key": "D",
              "text": "$\\frac{2}{3}$; $0{,}65$; $\\frac{5}{8}$; $60\\%$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ubah seluruh bilangan menjadi bentuk desimal (minimal tiga angka di belakang koma) agar mudah dibandingkan secara berurutan.",
          "bestSolution": "**Diketahui:**\n- Empat bilangan rasional: $0{,}65$; $\\frac{5}{8}$; $60\\%$; dan $\\frac{2}{3}$.\n\n**Ditanya:** Urutan keempat bilangan dari terkecil ke terbesar.\n\n**Langkah Penyelesaian:**\n1. Ubah semua bilangan menjadi bentuk desimal agar mudah dibandingkan:\n$$60\\% = \\frac{60}{100} = 0{,}600$$\n$$\\frac{5}{8} = 0{,}625$$\n$$0{,}65 = 0{,}650$$\n$$\\frac{2}{3} \\approx 0{,}667$$\n2. Bandingkan nilai desimalnya: $0{,}600 < 0{,}625 < 0{,}650 < 0{,}667$.\n3. Kembalikan ke bentuk semula, sehingga urutan dari terkecil ke terbesar adalah $60\\%$; $\\frac{5}{8}$; $0{,}65$; $\\frac{2}{3}$.\n\n**Jawaban:** Urutan yang benar adalah $60\\%$; $\\frac{5}{8}$; $0{,}65$; $\\frac{2}{3}$ (Opsi A)."
        },
        {
          "id": "smp7-b2-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Seorang pedagang memiliki persediaan minyak goreng $12\\frac{1}{2}$ liter. Minyak tersebut akan dimasukkan ke dalam botol-botol kecil berukuran $\\frac{1}{4}$ liter sampai habis. Banyak botol yang diperlukan adalah...",
          "options": [
            {
              "key": "A",
              "text": "48 botol"
            },
            {
              "key": "B",
              "text": "52 botol"
            },
            {
              "key": "C",
              "text": "50 botol"
            },
            {
              "key": "D",
              "text": "25 botol"
            }
          ],
          "correctAnswer": "C",
          "hint": "Ubah pecahan campuran menjadi pecahan biasa, kemudian lakukan operasi pembagian dengan pecahan pembagi.",
          "bestSolution": "**Diketahui:**\n- Persediaan minyak goreng: $12\\frac{1}{2}$ liter.\n- Volume setiap botol: $\\frac{1}{4}$ liter.\n\n**Ditanya:** Banyak botol yang diperlukan.\n\n**Langkah Penyelesaian:**\n1. Ubah pecahan campuran menjadi pecahan biasa:\n$$12\\frac{1}{2} = \\frac{12 \\times 2 + 1}{2} = \\frac{25}{2}\\text{ liter}$$\n2. Bagi total volume minyak dengan volume setiap botol:\n$$\\text{Banyak botol} = \\frac{25}{2} : \\frac{1}{4}$$\n3. Ubah pembagian menjadi perkalian dengan kebalikan pecahan pembagi:\n$$\\frac{25}{2} \\times \\frac{4}{1} = \\frac{100}{2} = 50$$\n4. Jadi diperlukan $50$ botol.\n\n**Jawaban:** Banyak botol yang diperlukan adalah $50$ botol (Opsi C)."
        },
        {
          "id": "smp7-b2-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bilangan rasional adalah bilangan yang dapat dinyatakan dalam bentuk $\\frac{a}{b}$ dengan syarat...",
          "options": [
            {
              "key": "A",
              "text": "a dan b bilangan asli"
            },
            {
              "key": "B",
              "text": "a dan b bilangan bulat serta b != 0"
            },
            {
              "key": "C",
              "text": "a dan b bilangan cacah"
            },
            {
              "key": "D",
              "text": "b boleh bernilai nol"
            }
          ],
          "correctAnswer": "B",
          "hint": "Definisi formal bilangan rasional $\\mathbb{Q} = \\{\\frac{a}{b} \\mid a, b \\in \\mathbb{Z}, b \\neq 0\\}$.",
          "bestSolution": "**Konsep:** Bilangan rasional adalah bilangan yang dapat dinyatakan dalam bentuk $\\frac{a}{b}$, dengan $a$ dan $b$ bilangan bulat dan $b \\neq 0$.\n\n**Analisis:** Syarat $a$ dan $b$ bilangan bulat berarti pembilang dan penyebut boleh berupa bilangan positif, nol, atau negatif. Namun penyebut $b$ tidak boleh sama dengan nol karena pembagian dengan nol tidak terdefinisi. Syarat \"bilangan asli\" atau \"bilangan cacah\" terlalu sempit karena bilangan rasional juga mencakup bilangan negatif, sedangkan membolehkan $b = 0$ akan membuat bentuk pecahan tidak bermakna. Jadi syarat yang tepat adalah $a$ dan $b$ bilangan bulat serta $b \\neq 0$.\n\n**Jawaban:** $a$ dan $b$ bilangan bulat serta $b \\neq 0$ (Opsi B)."
        },
        {
          "id": "smp7-b2-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk pecahan biasa paling sederhana dari bilangan desimal berulang $0{,}333\\dots$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{3}{10}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{3}"
            },
            {
              "key": "C",
              "text": "\\frac{33}{100}"
            },
            {
              "key": "D",
              "text": "\\frac{1}{4}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Misalkan $x$ adalah bilangan desimal berulang, kalikan dengan perpangkatan 10 yang sesuai, lalu kurangi untuk mengubahnya menjadi pecahan biasa.",
          "bestSolution": "**Diketahui:**\n- Bilangan desimal berulang $0{,}333\\dots$\n\n**Ditanya:** Bentuk pecahan biasa paling sederhana dari bilangan tersebut.\n\n**Langkah Penyelesaian:**\n1. Misalkan $x = 0{,}333\\dots$\n2. Karena ada satu angka yang berulang, kalikan kedua ruas dengan $10$:\n$$10x = 3{,}333\\dots$$\n3. Kurangkan persamaan $x = 0{,}333\\dots$ dari persamaan $10x = 3{,}333\\dots$ agar bagian desimal berulangnya hilang:\n$$10x - x = 3{,}333\\dots - 0{,}333\\dots$$\n$$9x = 3$$\n4. Selesaikan untuk $x$:\n$$x = \\frac{3}{9} = \\frac{1}{3}$$\n\n**Jawaban:** Bentuk pecahan paling sederhananya adalah $\\frac{1}{3}$ (Opsi B)."
        },
        {
          "id": "smp7-b2-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari operasi $-\\frac{2}{3} + \\frac{5}{6}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "-\\frac{1}{6}"
            },
            {
              "key": "B",
              "text": "\\frac{3}{6}"
            },
            {
              "key": "C",
              "text": "\\frac{7}{6}"
            },
            {
              "key": "D",
              "text": "\\frac{1}{6}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Samakan terlebih dahulu penyebut kedua pecahan sebelum melakukan penjumlahan.",
          "bestSolution": "**Diketahui:**\n- Operasi penjumlahan $-\\frac{2}{3} + \\frac{5}{6}$.\n\n**Ditanya:** Hasil operasi tersebut.\n\n**Langkah Penyelesaian:**\n1. Samakan penyebut kedua pecahan. KPK dari $3$ dan $6$ adalah $6$, sehingga:\n$$-\\frac{2}{3} = -\\frac{2 \\times 2}{3 \\times 2} = -\\frac{4}{6}$$\n2. Jumlahkan pembilang dengan penyebut yang sama:\n$$-\\frac{4}{6} + \\frac{5}{6} = \\frac{-4 + 5}{6} = \\frac{1}{6}$$\n3. Pecahan $\\frac{1}{6}$ sudah paling sederhana.\n\n**Jawaban:** Hasilnya adalah $\\frac{1}{6}$ (Opsi D)."
        },
        {
          "id": "smp7-b2-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari $-\\frac{3}{4} \\times \\left(-\\frac{8}{9}\\right)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "-\\frac{2}{3}"
            },
            {
              "key": "B",
              "text": "\\frac{6}{13}"
            },
            {
              "key": "C",
              "text": "\\frac{2}{3}"
            },
            {
              "key": "D",
              "text": "-\\frac{24}{36}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan sifat perkalian tanda negatif, lalu kalikan pembilang dengan pembilang dan penyebut dengan penyebut.",
          "bestSolution": "**Diketahui:**\n- Operasi perkalian $-\\frac{3}{4} \\times \\left(-\\frac{8}{9}\\right)$.\n\n**Ditanya:** Hasil perkalian tersebut.\n\n**Langkah Penyelesaian:**\n1. Perhatikan tanda: negatif dikali negatif menghasilkan bilangan positif, sehingga:\n$$-\\frac{3}{4} \\times \\left(-\\frac{8}{9}\\right) = +\\left(\\frac{3}{4} \\times \\frac{8}{9}\\right)$$\n2. Kalikan pembilang dengan pembilang dan penyebut dengan penyebut:\n$$\\frac{3 \\times 8}{4 \\times 9} = \\frac{24}{36}$$\n3. Sederhanakan dengan membagi pembilang dan penyebut dengan $12$:\n$$\\frac{24 : 12}{36 : 12} = \\frac{2}{3}$$\n\n**Jawaban:** Hasilnya adalah $\\frac{2}{3}$ (Opsi C)."
        },
        {
          "id": "smp7-b2-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil pembagian $-\\frac{5}{8} : \\frac{15}{16}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "-\\frac{2}{3}"
            },
            {
              "key": "B",
              "text": "\\frac{2}{3}"
            },
            {
              "key": "C",
              "text": "-\\frac{3}{2}"
            },
            {
              "key": "D",
              "text": "\\frac{75}{128}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ubah operasi pembagian pecahan menjadi perkalian dengan kebalikan pecahan pembagi.",
          "bestSolution": "**Diketahui:**\n- Operasi pembagian $-\\frac{5}{8} : \\frac{15}{16}$.\n\n**Ditanya:** Hasil pembagian tersebut.\n\n**Langkah Penyelesaian:**\n1. Pembagian oleh suatu pecahan sama dengan perkalian dengan kebalikan pecahan tersebut. Kebalikan dari $\\frac{15}{16}$ adalah $\\frac{16}{15}$, sehingga:\n$$-\\frac{5}{8} : \\frac{15}{16} = -\\frac{5}{8} \\times \\frac{16}{15}$$\n2. Sederhanakan silang sebelum mengalikan: $16$ dibagi $8$ menjadi $2$, dan $5$ dibagi $15$ menjadi $1$ dan $3$:\n$$-\\frac{1 \\times 2}{1 \\times 3} = -\\frac{2}{3}$$\n3. Jadi hasil akhirnya adalah $-\\frac{2}{3}$.\n\n**Jawaban:** Hasilnya adalah $-\\frac{2}{3}$ (Opsi A)."
        },
        {
          "id": "smp7-b2-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk desimal dari pecahan $-\\frac{7}{8}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "-0,78"
            },
            {
              "key": "B",
              "text": "-0,85"
            },
            {
              "key": "C",
              "text": "-0,825"
            },
            {
              "key": "D",
              "text": "-0,875"
            }
          ],
          "correctAnswer": "D",
          "hint": "Lakukan pembagian pembilang dengan penyebut secara bersusun atau ubah penyebut menjadi kelipatan 10.",
          "bestSolution": "**Diketahui:**\n- Pecahan $-\\frac{7}{8}$.\n\n**Ditanya:** Bentuk desimal dari pecahan tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan bentuk desimal dari $\\frac{7}{8}$ dengan membagi $7$ oleh $8$. Kalikan pembilang dan penyebut dengan $125$ agar penyebutnya menjadi $1.000$:\n$$\\frac{7}{8} = \\frac{7 \\times 125}{8 \\times 125} = \\frac{875}{1.000} = 0{,}875$$\n2. Karena pecahan asalnya negatif, beri tanda negatif pada hasil desimalnya:\n$$-\\frac{7}{8} = -0{,}875$$\n3. Jadi bentuk desimal dari $-\\frac{7}{8}$ adalah $-0{,}875$.\n\n**Jawaban:** Bentuk desimalnya adalah $-0{,}875$ (Opsi D)."
        },
        {
          "id": "smp7-b2-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Urutan bilangan $-0{,}75$; $-\\frac{4}{5}$; $-0{,}6$; $-\\frac{1}{2}$ dari yang terkecil ke terbesar adalah...",
          "options": [
            {
              "key": "A",
              "text": "-4/5; -0,75; -0,6; -1/2"
            },
            {
              "key": "B",
              "text": "-1/2; -0,6; -0,75; -4/5"
            },
            {
              "key": "C",
              "text": "-0,75; -4/5; -0,6; -1/2"
            },
            {
              "key": "D",
              "text": "-0,6; -1/2; -4/5; -0,75"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ubah semua bentuk bilangan (pecahan dan desimal) ke dalam bentuk yang seragam (misalnya desimal) agar mudah dibandingkan.",
          "bestSolution": "**Diketahui:**\n- Empat bilangan: $-0{,}75$; $-\\frac{4}{5}$; $-0{,}6$; dan $-\\frac{1}{2}$.\n\n**Ditanya:** Urutan bilangan dari terkecil ke terbesar.\n\n**Langkah Penyelesaian:**\n1. Ubah semua bilangan menjadi bentuk desimal:\n$$-0{,}75 = -0{,}75$$\n$$-\\frac{4}{5} = -0{,}8$$\n$$-0{,}6 = -0{,}6$$\n$$-\\frac{1}{2} = -0{,}5$$\n2. Untuk bilangan negatif, semakin besar nilai mutlaknya maka semakin kecil nilainya. Urutan nilai mutlak dari terbesar ke terkecil adalah $0{,}8 > 0{,}75 > 0{,}6 > 0{,}5$, sehingga urutan bilangan dari terkecil ke terbesar adalah:\n$$-0{,}8 < -0{,}75 < -0{,}6 < -0{,}5$$\n3. Kembalikan ke bentuk semula: $-\\frac{4}{5}$; $-0{,}75$; $-0{,}6$; $-\\frac{1}{2}$.\n\n**Jawaban:** Urutan yang benar adalah $-\\frac{4}{5}$; $-0{,}75$; $-0{,}6$; $-\\frac{1}{2}$ (Opsi A)."
        },
        {
          "id": "smp7-b2-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari operasi campuran $\\left(-\\frac{1}{2} + 0{,}75\\right) : \\left(-\\frac{1}{4}\\right)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "1"
            },
            {
              "key": "B",
              "text": "-0,5"
            },
            {
              "key": "C",
              "text": "0,5"
            },
            {
              "key": "D",
              "text": "-1"
            }
          ],
          "correctAnswer": "D",
          "hint": "Selesaikan operasi di dalam tanda kurung terlebih dahulu, ikuti urutan operasi hitung campuran pada bilangan pecahan.",
          "bestSolution": "**Diketahui:**\n- Operasi hitung campuran $\\left(-\\frac{1}{2} + 0{,}75\\right) : \\left(-\\frac{1}{4}\\right)$.\n\n**Ditanya:** Hasil operasi tersebut.\n\n**Langkah Penyelesaian:**\n1. Kerjakan operasi di dalam kurung terlebih dahulu. Ubah $0{,}75$ menjadi pecahan $\\frac{3}{4}$, lalu samakan penyebut dengan $\\frac{1}{2}$:\n$$-\\frac{1}{2} + \\frac{3}{4} = -\\frac{2}{4} + \\frac{3}{4} = \\frac{1}{4}$$\n2. Substitusikan hasil tersebut ke operasi pembagian:\n$$\\frac{1}{4} : \\left(-\\frac{1}{4}\\right)$$\n3. Ubah pembagian menjadi perkalian dengan kebalikan $-\\frac{1}{4}$, yaitu $-\\frac{4}{1}$:\n$$\\frac{1}{4} \\times \\left(-\\frac{4}{1}\\right) = -\\frac{4}{4} = -1$$\n\n**Jawaban:** Hasilnya adalah $-1$ (Opsi D)."
        },
        {
          "id": "smp7-b2-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Ibu mempunyai persediaan terigu sebanyak $3\\frac{1}{2}$ kg. Digunakan untuk membuat kue bolu $1\\frac{3}{4}$ kg dan kue nastar 0,8 kg. Sisa terigu Ibu adalah...",
          "options": [
            {
              "key": "A",
              "text": "1,05 kg"
            },
            {
              "key": "B",
              "text": "0,85 kg"
            },
            {
              "key": "C",
              "text": "0,95 kg"
            },
            {
              "key": "D",
              "text": "1,15 kg"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kurangi persediaan awal dengan total bagian yang digunakan untuk masing-masing keperluan.",
          "bestSolution": "**Diketahui:**\n- Persediaan terigu Ibu: $3\\frac{1}{2}$ kg.\n- Terigu untuk kue bolu: $1\\frac{3}{4}$ kg.\n- Terigu untuk kue nastar: $0{,}8$ kg.\n\n**Ditanya:** Sisa terigu Ibu.\n\n**Langkah Penyelesaian:**\n1. Ubah pecahan campuran menjadi bentuk desimal:\n$$3\\frac{1}{2} = 3{,}5\\text{ kg}$$\n$$1\\frac{3}{4} = 1{,}75\\text{ kg}$$\n2. Kurangi persediaan awal dengan kedua bagian yang digunakan secara berurutan:\n$$3{,}5 - 1{,}75 = 1{,}75\\text{ kg}$$\n3. Kurangi lagi dengan terigu untuk kue nastar:\n$$1{,}75 - 0{,}8 = 0{,}95\\text{ kg}$$\n\n**Jawaban:** Sisa terigu Ibu adalah $0{,}95$ kg (Opsi C)."
        },
        {
          "id": "smp7-b2-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk pecahan biasa paling sederhana dari desimal berulang $0{,}454545\\dots$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{9}{20}"
            },
            {
              "key": "B",
              "text": "\\frac{5}{11}"
            },
            {
              "key": "C",
              "text": "\\frac{45}{100}"
            },
            {
              "key": "D",
              "text": "\\frac{4}{9}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan pemisalan variabel untuk desimal berulang, kalikan dengan kelipatan 10, lalu eliminasi bagian berulangnya.",
          "bestSolution": "**Diketahui:**\n- Bilangan desimal berulang $0{,}454545\\dots$\n\n**Ditanya:** Bentuk pecahan biasa paling sederhana dari bilangan tersebut.\n\n**Langkah Penyelesaian:**\n1. Misalkan $x = 0{,}454545\\dots$\n2. Pola yang berulang terdiri atas dua angka, yaitu $45$, sehingga kalikan kedua ruas dengan $100$:\n$$100x = 45{,}454545\\dots$$\n3. Kurangkan persamaan $x = 0{,}454545\\dots$ dari persamaan tersebut:\n$$100x - x = 45{,}454545\\dots - 0{,}454545\\dots$$\n$$99x = 45$$\n4. Selesaikan untuk $x$, lalu sederhanakan dengan membagi pembilang dan penyebut dengan $9$:\n$$x = \\frac{45}{99} = \\frac{5}{11}$$\n\n**Jawaban:** Bentuk pecahan paling sederhananya adalah $\\frac{5}{11}$ (Opsi B)."
        },
        {
          "id": "smp7-b2-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bilangan rasional yang terletak tepat di tengah-tengah antara $\\frac{1}{3}$ dan $\\frac{1}{2}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{2}{5}"
            },
            {
              "key": "B",
              "text": "\\frac{5}{12}"
            },
            {
              "key": "C",
              "text": "\\frac{7}{12}"
            },
            {
              "key": "D",
              "text": "\\frac{3}{8}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Cari nilai rata-rata dari kedua bilangan tersebut dengan menjumlahkannya lalu membaginya dengan dua.",
          "bestSolution": "**Diketahui:**\n- Dua bilangan rasional $\\frac{1}{3}$ dan $\\frac{1}{2}$.\n\n**Ditanya:** Bilangan rasional yang terletak tepat di tengah-tengah keduanya.\n\n**Langkah Penyelesaian:**\n1. Bilangan yang tepat berada di tengah-tengah dua bilangan adalah rata-rata keduanya:\n$$x = \\frac{\\frac{1}{3} + \\frac{1}{2}}{2}$$\n2. Samakan penyebut pecahan di pembilang. KPK dari $3$ dan $2$ adalah $6$:\n$$\\frac{1}{3} + \\frac{1}{2} = \\frac{2}{6} + \\frac{3}{6} = \\frac{5}{6}$$\n3. Bagi hasil penjumlahan dengan $2$:\n$$x = \\frac{\\frac{5}{6}}{2} = \\frac{5}{6} \\times \\frac{1}{2} = \\frac{5}{12}$$\n4. Jadi bilangan yang tepat di tengah-tengah adalah $\\frac{5}{12}$.\n\n**Jawaban:** Bilangan tersebut adalah $\\frac{5}{12}$ (Opsi B)."
        },
        {
          "id": "smp7-b2-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Nilai dari $1 - \\frac{1}{1 + \\frac{1}{2}}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{2}{3}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{2}"
            },
            {
              "key": "C",
              "text": "\\frac{3}{4}"
            },
            {
              "key": "D",
              "text": "\\frac{1}{3}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Selesaikan perhitungan penyebut bertingkat dari bagian paling bawah terlebih dahulu secara bertahap.",
          "bestSolution": "**Diketahui:**\n- Bentuk pecahan bertingkat $1 - \\frac{1}{1 + \\frac{1}{2}}$.\n\n**Ditanya:** Nilai dari bentuk tersebut.\n\n**Langkah Penyelesaian:**\n1. Selesaikan penyebut bertingkat dari bagian paling bawah terlebih dahulu:\n$$1 + \\frac{1}{2} = \\frac{2}{2} + \\frac{1}{2} = \\frac{3}{2}$$\n2. Substitusikan hasil tersebut ke pecahan utama:\n$$\\frac{1}{1 + \\frac{1}{2}} = \\frac{1}{\\frac{3}{2}} = 1 \\times \\frac{2}{3} = \\frac{2}{3}$$\n3. Kurangkan hasil tersebut dari $1$:\n$$1 - \\frac{2}{3} = \\frac{3}{3} - \\frac{2}{3} = \\frac{1}{3}$$\n\n**Jawaban:** Nilai dari bentuk tersebut adalah $\\frac{1}{3}$ (Opsi D)."
        },
        {
          "id": "smp7-b2-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Hasil dari operasi beruntun $\\left(1 - \\frac{1}{2}\\right)\\left(1 - \\frac{1}{3}\\right)\\left(1 - \\frac{1}{4}\\right)\\dots\\left(1 - \\frac{1}{10}\\right)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{1}{5}"
            },
            {
              "key": "B",
              "text": "\\frac{9}{10}"
            },
            {
              "key": "C",
              "text": "\\frac{1}{10}"
            },
            {
              "key": "D",
              "text": "\\frac{1}{20}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Sederhanakan masing-masing faktor di dalam kurung untuk melihat pola perkalian teleskopik yang terjadi.",
          "bestSolution": "**Diketahui:**\n- Operasi beruntun $\\left(1 - \\frac{1}{2}\\right)\\left(1 - \\frac{1}{3}\\right)\\left(1 - \\frac{1}{4}\\right)\\dots\\left(1 - \\frac{1}{10}\\right)$.\n\n**Ditanya:** Hasil operasi tersebut.\n\n**Langkah Penyelesaian:**\n1. Sederhanakan setiap faktor di dalam kurung:\n$$1 - \\frac{1}{2} = \\frac{1}{2}, \\quad 1 - \\frac{1}{3} = \\frac{2}{3}, \\quad 1 - \\frac{1}{4} = \\frac{3}{4}, \\dots, \\quad 1 - \\frac{1}{10} = \\frac{9}{10}$$\n2. Tuliskan perkaliannya:\n$$\\frac{1}{2} \\times \\frac{2}{3} \\times \\frac{3}{4} \\times \\dots \\times \\frac{9}{10}$$\n3. Perkalian ini bersifat teleskopik: pembilang suatu pecahan saling menghapus dengan penyebut pecahan berikutnya, sehingga hanya pembilang pertama dan penyebut terakhir yang tersisa:\n$$\\frac{1 \\times 2 \\times 3 \\times \\dots \\times 9}{2 \\times 3 \\times 4 \\times \\dots \\times 10} = \\frac{1}{10}$$\n\n**Jawaban:** Hasilnya adalah $\\frac{1}{10}$ (Opsi C)."
        },
        {
          "id": "smp7-b2-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah tangki bensin terisi $\\frac{3}{8}$ bagian. Ketika ditambahkan 15 liter bensin, tangki tersebut terisi $\\frac{3}{4}$ bagian. Kapasitas penuh tangki tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "40 liter"
            },
            {
              "key": "B",
              "text": "36 liter"
            },
            {
              "key": "C",
              "text": "48 liter"
            },
            {
              "key": "D",
              "text": "32 liter"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan selisih pecahan bagian sebelum dan sesudah penambahan untuk mengetahui nilai dari penambahan tersebut.",
          "bestSolution": "**Diketahui:**\n- Tangki terisi $\\frac{3}{8}$ bagian.\n- Ditambahkan $15$ liter bensin.\n- Tangki menjadi terisi $\\frac{3}{4}$ bagian.\n\n**Ditanya:** Kapasitas penuh tangki.\n\n**Langkah Penyelesaian:**\n1. Tentukan kenaikan bagian tangki akibat penambahan $15$ liter:\n$$\\frac{3}{4} - \\frac{3}{8} = \\frac{6}{8} - \\frac{3}{8} = \\frac{3}{8}\\text{ bagian}$$\n2. Bagian $\\frac{3}{8}$ dari kapasitas tangki setara dengan $15$ liter. Misalkan kapasitas penuh tangki adalah $K$, maka:\n$$\\frac{3}{8} \\times K = 15$$\n3. Selesaikan untuk $K$:\n$$K = 15 : \\frac{3}{8} = 15 \\times \\frac{8}{3} = 5 \\times 8 = 40\\text{ liter}$$\n\n**Jawaban:** Kapasitas penuh tangki adalah $40$ liter (Opsi A)."
        },
        {
          "id": "smp7-b2-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Manakah di antara bilangan berikut yang BUKAN merupakan bilangan rasional?",
          "options": [
            {
              "key": "A",
              "text": "-\\frac{22}{7}"
            },
            {
              "key": "B",
              "text": "0{,}121212\\dots"
            },
            {
              "key": "C",
              "text": "\\sqrt{0{,}25}"
            },
            {
              "key": "D",
              "text": "\\sqrt{5}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Bilangan rasional dapat dinyatakan sebagai pecahan $\\frac{a}{b}$ atau desimal berhenti/berulang; periksa bentuk akar mana yang tidak menghasilkan bilangan bulat atau desimal berhenti.",
          "bestSolution": "**Konsep:** Bilangan rasional adalah bilangan yang dapat dinyatakan sebagai $\\frac{a}{b}$ dengan $a, b$ bilangan bulat dan $b \\neq 0$. Bentuk desimalnya berhenti atau berulang.\n\n**Analisis:** Periksa setiap pilihan. $-\\frac{22}{7}$ jelas berbentuk pecahan bilangan bulat, jadi rasional. $0{,}121212\\dots$ adalah desimal berulang sehingga rasional, nilainya sama dengan $\\frac{12}{99} = \\frac{4}{33}$. $\\sqrt{0{,}25} = 0{,}5 = \\frac{1}{2}$ juga rasional karena $0{,}25$ merupakan kuadrat sempurna dari $0{,}5$. Sementara itu, $\\sqrt{5}$ tidak dapat dinyatakan sebagai pecahan bilangan bulat dan desimalnya tidak berhenti maupun berulang, sehingga $\\sqrt{5}$ adalah bilangan irasional.\n\n**Jawaban:** Bilangan yang BUKAN rasional adalah $\\sqrt{5}$ (Opsi D)."
        },
        {
          "id": "smp7-b2-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Nilai $x$ yang memenuhi persamaan $\\frac{2}{3}x - \\frac{1}{4} = \\frac{1}{2}x + \\frac{1}{6}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "2"
            },
            {
              "key": "B",
              "text": "\\frac{5}{2}"
            },
            {
              "key": "C",
              "text": "\\frac{7}{4}"
            },
            {
              "key": "D",
              "text": "3"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kalikan kedua ruas persamaan dengan KPK dari semua penyebutnya untuk menghilangkan bentuk pecahan.",
          "bestSolution": "**Diketahui:**\n- Persamaan $\\frac{2}{3}x - \\frac{1}{4} = \\frac{1}{2}x + \\frac{1}{6}$.\n\n**Ditanya:** Nilai $x$ yang memenuhi persamaan.\n\n**Langkah Penyelesaian:**\n1. Kalikan kedua ruas dengan KPK dari semua penyebut, yaitu $12$, untuk menghilangkan bentuk pecahan:\n$$12\\left(\\frac{2}{3}x - \\frac{1}{4}\\right) = 12\\left(\\frac{1}{2}x + \\frac{1}{6}\\right)$$\n$$8x - 3 = 6x + 2$$\n2. Kelompokkan suku yang memuat $x$ di ruas kiri dan konstanta di ruas kanan:\n$$8x - 6x = 2 + 3$$\n$$2x = 5$$\n3. Bagi kedua ruas dengan $2$:\n$$x = \\frac{5}{2}$$\n\n**Jawaban:** Nilai $x$ adalah $\\frac{5}{2}$ (Opsi B)."
        }
      ]
    },
    {
      "id": "smp7-bab3-rasio",
      "title": "Bab 3: Rasio",
      "summary": {
        "overview": "Saat kita melihat peta geografis Indonesia di atlas sekolah tertulis skala 1 : 2.500.000, artinya setiap jarak 1 sentimeter pada lembaran kertas mewakili jarak riil 25 kilometer di bumi sesungguhnya. Begitu pula saat seorang juru masak membuat kue bolu dengan mencampurkan 2 cangkir tepung terigu untuk setiap 1 cangkir gula pasir, atau menghitung rasio laju kecepatan kendaraan terhadap durasi tempuh perjalanan. Seluruh perbandingan tersebut dipelajari dalam materi Rasio.\n\nRasio adalah perbandingan matematis antara dua atau lebih besaran yang sejenis. Dalam pemodelan kuantitatif, perbandingan terbagi menjadi dua kategori fundamental: Perbandingan Senilai (Direct Proportion), di mana pertambahan nilai besaran pertama berbanding lurus dengan pertambahan nilai besaran kedua (seperti jarak tempuh dan bensin yang dibutuhkan), serta Perbandingan Berbalik Nilai (Inverse Proportion), di mana pertambahan nilai besaran pertama justru menyebabkan penurunan nilai besaran kedua (seperti kecepatan kendaraan terhadap waktu tempuh, atau jumlah tukang bangunan terhadap lama pengerjaan proyek).\n\nBab ini membimbing siswa Kelas 7 menyederhanakan rasio dua besaran, menghitung perbandingan senilai menggunakan metode nilai satuan atau tabel rasio, membedakan kasus perbandingan senilai dan berbalik nilai, serta memecahkan problem skala peta dan pembagian proporsional dalam dunia usaha.",
        "coreConcepts": [
          "Definisi Rasio: Perbandingan dua besaran sejenis $a$ dan $b$ yang dituliskan sebagai $a : b$ atau pecahan $\\frac{a}{b}$ dengan syarat $b \\neq 0$. Besaran yang dibandingkan wajib memiliki satuan yang sama sebelum disederhanakan.",
          "Perbandingan Senilai: Hubungan dua variabel di mana jika nilai variabel $x$ bertambah besar, maka nilai variabel $y$ juga bertambah besar secara proporsional: $\\frac{x_1}{y_1} = \\frac{x_2}{y_2}$ atau $\\frac{x_1}{x_2} = \\frac{y_1}{y_2}$. Konstanta proporsi: $k = \\frac{y}{x}$.",
          "Perbandingan Berbalik Nilai: Hubungan dua variabel di mana jika nilai variabel $x$ bertambah besar, maka nilai variabel $y$ justru berkurang secara proporsional sehingga hasil kalinya selalu konstan: $x_1 \\cdot y_1 = x_2 \\cdot y_2$ atau $\\frac{x_1}{x_2} = \\frac{y_2}{y_1}$.",
          "Skala Peta: Rasio antara jarak pada gambar/peta ($J_p$) dengan jarak sesungguhnya di lapangan ($J_s$): $\\text{Skala} = \\frac{J_p}{J_s}$."
        ],
        "workedExamples": [
          {
            "title": "Perhitungan Jarak Sebenarnya dari Skala Peta",
            "problem": "Jarak antara kota $P$ dan kota $Q$ pada sebuah peta berskala $1 : 1.500.000$ adalah $6\\text{ cm}$. Berapakah jarak sebenarnya antara kedua kota tersebut dalam kilometer?",
            "solution": "Langkah 1: Gunakan hubungan rumus skala:\n$$J_s = \\frac{J_p}{\\text{Skala}} = 6\\text{ cm} \\times 1.500.000 = 9.000.000\\text{ cm}$$\n\nLangkah 2: Konversikan satuan sentimeter ke kilometer ($1\\text{ km} = 100.000\\text{ cm}$):\n$$J_s = \\frac{9.000.000}{100.000} = 90\\text{ km}$$\nJarak sebenarnya antara kedua kota adalah **90 km**."
          },
          {
            "title": "Perbandingan Berbalik Nilai Waktu Proyek",
            "problem": "Pembangunan sebuah jembatan direncanakan selesai dalam waktu 30 hari oleh 12 orang pekerja. Jika kontraktor ingin menyelesaikan pembangunan jembatan tersebut dalam waktu 20 hari, berapa banyak pekerja yang harus ditugaskan?",
            "solution": "Langkah 1: Kenali bahwa hubungan pekerja dan waktu adalah perbandingan berbalik nilai:\n$$x_1 \\times y_1 = x_2 \\times y_2$$\nDi mana $x_1 = 30\\text{ hari}, y_1 = 12\\text{ pekerja}, x_2 = 20\\text{ hari}$, dan $y_2$ adalah pekerja yang dicari.\n\nLangkah 2: Selesaikan persamaan:\n$$30 \\times 12 = 20 \\times y_2$$\n$$360 = 20 \\times y_2$$\n$$y_2 = \\frac{360}{20} = 18\\text{ pekerja}$$\nBanyak pekerja yang harus ditugaskan adalah **18 orang**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Perbandingan Senilai",
            "formula": "\\frac{x_1}{x_2} = \\frac{y_1}{y_2}"
          },
          {
            "label": "Perbandingan Berbalik Nilai",
            "formula": "x_1 \\cdot y_1 = x_2 \\cdot y_2 \\iff \\frac{x_1}{x_2} = \\frac{y_2}{y_1}"
          },
          {
            "label": "Skala Peta",
            "formula": "\\text{Skala} = \\frac{J_p}{J_s}"
          }
        ],
        "misconceptions": [
          "Menerapkan rumus perbandingan senilai pada masalah pekerja dan waktu. Semakin banyak pekerja, waktu penyelesaian semakin cepat (berbalik nilai), bukan semakin lama.",
          "Membandingkan dua besaran yang belum disetarakan satuannya (misal: membandingkan 500 meter dengan 2 km tanpa mengubah 2 km menjadi 2.000 meter terlebih dahulu)."
        ],
        "tutorTip": "Trik membedakan: Bayangkan skenarionya. Jika yang satu naik dan yang lain PASTI IKUT NAIK (bensin & jarak) = Senilai (kali silang). Jika yang satu naik dan yang lain PASTI TURUN (kecepatan & waktu) = Berbalik Nilai (kali lurus samping)!"
      },
      "questions": [
        {
          "id": "smp7-b3-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bentuk paling sederhana dari perbandingan 250 gram terhadap 1 kg adalah...",
          "options": [
            {
              "key": "A",
              "text": "1 : 4"
            },
            {
              "key": "B",
              "text": "1 : 2"
            },
            {
              "key": "C",
              "text": "250 : 1"
            },
            {
              "key": "D",
              "text": "1 : 5"
            }
          ],
          "correctAnswer": "A",
          "hint": "Samakan satuan massa terlebih dahulu, lalu sederhanakan perbandingannya dengan membagi kedua nilai dengan FPB-nya.",
          "bestSolution": "**Diketahui:**\n- Perbandingan $250$ gram terhadap $1$ kg.\n\n**Ditanya:** Bentuk paling sederhana dari perbandingan tersebut.\n\n**Langkah Penyelesaian:**\n1. Samakan satuan massa terlebih dahulu. Karena $1\\text{ kg} = 1.000\\text{ gram}$, perbandingannya menjadi:\n$$250\\text{ gram} : 1.000\\text{ gram}$$\n2. Sederhanakan perbandingan dengan membagi kedua nilai dengan FPB dari $250$ dan $1.000$, yaitu $250$:\n$$\\frac{250}{1.000} = \\frac{250 : 250}{1.000 : 250} = \\frac{1}{4}$$\n3. Jadi bentuk paling sederhananya adalah $1 : 4$.\n\n**Jawaban:** Bentuk sederhananya adalah $1 : 4$ (Opsi A).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Perbandingan Massa",
              "caption": "*Samakan satuan terlebih dahulu: 1 kg = 1.000 gram",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "250 g",
                      "width": 50,
                      "color": "blue"
                    }
                  ],
                  "totalLabel": "250 gram"
                },
                {
                  "segments": [
                    {
                      "label": "1 kg",
                      "width": 200,
                      "color": "green"
                    }
                  ],
                  "totalLabel": "1 kg"
                }
              ],
              "target": "? : ?",
              "targetLabel": "Rasio Sederhana"
            }
          }
        },
        {
          "id": "smp7-b3-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Sebuah mobil membutuhkan 5 liter bensin untuk menempuh jarak 60 km. Berapa liter bensin yang dibutuhkan mobil tersebut untuk menempuh jarak 180 km?",
          "options": [
            {
              "key": "A",
              "text": "12 liter"
            },
            {
              "key": "B",
              "text": "18 liter"
            },
            {
              "key": "C",
              "text": "15 liter"
            },
            {
              "key": "D",
              "text": "20 liter"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan konsep perbandingan senilai antara volume bensin dan jarak tempuh.",
          "bestSolution": "**Diketahui:**\n- Mobil membutuhkan $5$ liter bensin untuk menempuh $60$ km.\n- Jarak yang akan ditempuh: $180$ km.\n\n**Ditanya:** Banyak bensin yang dibutuhkan untuk menempuh $180$ km.\n\n**Langkah Penyelesaian:**\n1. Volume bensin dan jarak tempuh adalah perbandingan senilai, sehingga semakin jauh jarak, semakin banyak bensin yang dibutuhkan. Hitung berapa kali lipat jarak yang ditempuh:\n$$\\frac{180}{60} = 3\\text{ kali}$$\n2. Kalikan kebutuhan bensin untuk $60$ km dengan faktor tersebut:\n$$x = 5 \\times 3 = 15\\text{ liter}$$\n3. Cara perbandingan: $\\frac{x}{5} = \\frac{180}{60}$, sehingga $x = 5 \\times \\frac{180}{60} = 15$.\n\n**Jawaban:** Bensin yang dibutuhkan adalah $15$ liter (Opsi C)."
        },
        {
          "id": "smp7-b3-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jarak dua kota pada peta adalah 4 cm. Jika skala peta tersebut adalah $1 : 2.000.000$, maka jarak sebenarnya antara kedua kota tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "8 km"
            },
            {
              "key": "B",
              "text": "800 km"
            },
            {
              "key": "C",
              "text": "50 km"
            },
            {
              "key": "D",
              "text": "80 km"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan jarak pada peta dengan penyebut skala, lalu konversikan hasilnya dari centimeter ke kilometer.",
          "bestSolution": "**Diketahui:**\n- Jarak dua kota pada peta: $4$ cm.\n- Skala peta: $1 : 2.000.000$.\n\n**Ditanya:** Jarak sebenarnya antara kedua kota.\n\n**Langkah Penyelesaian:**\n1. Pada skala $1 : 2.000.000$, $1$ cm pada peta mewakili $2.000.000$ cm pada jarak sebenarnya. Kalikan jarak peta dengan penyebut skala:\n$$\\text{Jarak sebenarnya} = 4 \\times 2.000.000 = 8.000.000\\text{ cm}$$\n2. Konversi dari centimeter ke kilometer. Karena $1\\text{ km} = 100.000\\text{ cm}$:\n$$\\frac{8.000.000}{100.000} = 80\\text{ km}$$\n3. Jadi jarak sebenarnya kedua kota adalah $80$ km.\n\n**Jawaban:** Jarak sebenarnya adalah $80$ km (Opsi D)."
        },
        {
          "id": "smp7-b3-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Suatu pekerjaan dapat diselesaikan oleh 15 orang dalam waktu 24 hari. Jika pekerjaan tersebut ingin diselesaikan dalam waktu 18 hari, banyak tambahan pekerja yang diperlukan adalah...",
          "options": [
            {
              "key": "A",
              "text": "5 orang"
            },
            {
              "key": "B",
              "text": "20 orang"
            },
            {
              "key": "C",
              "text": "6 orang"
            },
            {
              "key": "D",
              "text": "4 orang"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan konsep perbandingan berbalik nilai untuk menentukan total pekerja yang diperlukan, lalu hitung selisihnya.",
          "bestSolution": "**Diketahui:**\n- $15$ orang menyelesaikan pekerjaan dalam $24$ hari.\n- Pekerjaan ingin diselesaikan dalam $18$ hari.\n\n**Ditanya:** Banyak tambahan pekerja yang diperlukan.\n\n**Langkah Penyelesaian:**\n1. Banyak pekerja dan waktu pengerjaan berbanding berbalik nilai, sehingga hasil kali keduanya tetap:\n$$15 \\times 24 = x \\times 18$$\n2. Hitung total beban kerja dan tentukan banyak pekerja $x$:\n$$360 = 18x$$\n$$x = \\frac{360}{18} = 20\\text{ orang}$$\n3. Banyak tambahan pekerja adalah selisih pekerja yang dibutuhkan dengan pekerja awal:\n$$20 - 15 = 5\\text{ orang}$$\n\n**Jawaban:** Tambahan pekerja yang diperlukan adalah $5$ orang (Opsi A)."
        },
        {
          "id": "smp7-b3-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bentuk ekuivalen dari rasio 24 : 36 dalam bentuk paling sederhana adalah...",
          "options": [
            {
              "key": "A",
              "text": "3 : 4"
            },
            {
              "key": "B",
              "text": "4 : 6"
            },
            {
              "key": "C",
              "text": "1 : 2"
            },
            {
              "key": "D",
              "text": "2 : 3"
            }
          ],
          "correctAnswer": "D",
          "hint": "Bagi kedua suku rasio dengan FPB dari kedua bilangan tersebut.",
          "bestSolution": "**Diketahui:**\n- Rasio $24 : 36$.\n\n**Ditanya:** Bentuk paling sederhana dari rasio tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan FPB dari $24$ dan $36$. Faktorisasi prima keduanya adalah $24 = 2^3 \\times 3$ dan $36 = 2^2 \\times 3^2$, sehingga:\n$$\\text{FPB}(24, 36) = 2^2 \\times 3 = 12$$\n2. Bagi kedua suku rasio dengan FPB, yaitu $12$:\n$$24 : 36 = (24 : 12) : (36 : 12) = 2 : 3$$\n3. Rasio $2 : 3$ sudah paling sederhana karena $2$ dan $3$ tidak memiliki faktor persekutuan selain $1$.\n\n**Jawaban:** Bentuk paling sederhananya adalah $2 : 3$ (Opsi D)."
        },
        {
          "id": "smp7-b3-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Perbandingan uang jajan Budi dan Caca adalah 4 : 5. Jika uang jajan Budi Rp24.000,00, maka uang jajan Caca adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp28.000,00"
            },
            {
              "key": "B",
              "text": "Rp32.000,00"
            },
            {
              "key": "C",
              "text": "Rp35.000,00"
            },
            {
              "key": "D",
              "text": "Rp30.000,00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan nilai perbandingan Budi untuk mencari nilai satu bagian, lalu kalikan dengan perbandingan Caca.",
          "bestSolution": "**Diketahui:**\n- Perbandingan uang jajan Budi dan Caca adalah $4 : 5$.\n- Uang jajan Budi: Rp24.000,00.\n\n**Ditanya:** Uang jajan Caca.\n\n**Langkah Penyelesaian:**\n1. Uang Budi mewakili $4$ bagian dari perbandingan, sehingga nilai satu bagian adalah:\n$$\\text{Satu bagian} = \\frac{24.000}{4} = 6.000$$\n2. Uang Caca mewakili $5$ bagian, sehingga:\n$$\\text{Uang Caca} = 5 \\times 6.000 = 30.000$$\n3. Dengan perbandingan senilai: $\\frac{\\text{Uang Caca}}{24.000} = \\frac{5}{4}$, sehingga $\\text{Uang Caca} = \\frac{5}{4} \\times 24.000 = 30.000$.\n\n**Jawaban:** Uang jajan Caca adalah Rp30.000,00 (Opsi D)."
        },
        {
          "id": "smp7-b3-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah mobil menempuh jarak 180 km dalam waktu 3 jam. Laju kecepatan rata-rata mobil tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "55 km/jam"
            },
            {
              "key": "B",
              "text": "60 km/jam"
            },
            {
              "key": "C",
              "text": "65 km/jam"
            },
            {
              "key": "D",
              "text": "50 km/jam"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus kecepatan rata-rata yaitu jarak total dibagi dengan waktu tempuh.",
          "bestSolution": "**Diketahui:**\n- Jarak yang ditempuh mobil: $180$ km.\n- Waktu tempuh: $3$ jam.\n\n**Ditanya:** Laju kecepatan rata-rata mobil.\n\n**Langkah Penyelesaian:**\n1. Kecepatan rata-rata dihitung dengan membagi jarak tempuh dengan waktu tempuh:\n$$v = \\frac{s}{t}$$\n2. Substitusikan nilai jarak dan waktu ke dalam rumus:\n$$v = \\frac{180\\text{ km}}{3\\text{ jam}}$$\n3. Hitung hasil pembagiannya:\n$$v = 60\\text{ km/jam}$$\n\n**Jawaban:** Kecepatan rata-rata mobil adalah $60$ km/jam (Opsi B)."
        },
        {
          "id": "smp7-b3-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Harga 5 kg beras adalah Rp65.000,00. Harga 8 kg beras yang sama adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp104.000,00"
            },
            {
              "key": "B",
              "text": "Rp98.000,00"
            },
            {
              "key": "C",
              "text": "Rp110.000,00"
            },
            {
              "key": "D",
              "text": "Rp96.000,00"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan harga per satuan berat terlebih dahulu sebelum mengalikan dengan berat yang ditanyakan.",
          "bestSolution": "**Diketahui:**\n- Harga $5$ kg beras: Rp65.000,00.\n\n**Ditanya:** Harga $8$ kg beras yang sama.\n\n**Langkah Penyelesaian:**\n1. Tentukan harga beras per kilogram terlebih dahulu:\n$$\\text{Harga per kg} = \\frac{65.000}{5} = 13.000$$\n2. Kalikan harga per kilogram dengan berat yang ditanyakan:\n$$\\text{Harga } 8\\text{ kg} = 8 \\times 13.000 = 104.000$$\n3. Jadi harga $8$ kg beras adalah Rp104.000,00.\n\n**Jawaban:** Harga $8$ kg beras adalah Rp104.000,00 (Opsi A)."
        },
        {
          "id": "smp7-b3-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jarak 5 cm pada peta mewakili jarak sebenarnya 25 km. Skala peta tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "1 : 50.000"
            },
            {
              "key": "B",
              "text": "1 : 500.000"
            },
            {
              "key": "C",
              "text": "1 : 5.000.000"
            },
            {
              "key": "D",
              "text": "1 : 250.000"
            }
          ],
          "correctAnswer": "B",
          "hint": "Samakan satuan jarak pada peta dan jarak sebenarnya dalam centimeter, lalu sederhanakan perbandingannya.",
          "bestSolution": "**Diketahui:**\n- Jarak pada peta: $5$ cm.\n- Jarak sebenarnya: $25$ km.\n\n**Ditanya:** Skala peta tersebut.\n\n**Langkah Penyelesaian:**\n1. Samakan satuan jarak sebenarnya ke centimeter. Karena $1\\text{ km} = 100.000\\text{ cm}$:\n$$25\\text{ km} = 25 \\times 100.000 = 2.500.000\\text{ cm}$$\n2. Tuliskan perbandingan jarak peta terhadap jarak sebenarnya:\n$$\\text{Skala} = 5 : 2.500.000$$\n3. Sederhanakan dengan membagi kedua suku dengan $5$:\n$$5 : 2.500.000 = 1 : 500.000$$\n\n**Jawaban:** Skala peta tersebut adalah $1 : 500.000$ (Opsi B)."
        },
        {
          "id": "smp7-b3-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Rasio bahan bakar terhadap jarak tempuh sepeda motor adalah 1 liter : 45 km. Berapa liter bahan bakar yang dibutuhkan untuk perjalanan sejauh 135 km?",
          "options": [
            {
              "key": "A",
              "text": "2,5 liter"
            },
            {
              "key": "B",
              "text": "3,5 liter"
            },
            {
              "key": "C",
              "text": "3 liter"
            },
            {
              "key": "D",
              "text": "4 liter"
            }
          ],
          "correctAnswer": "C",
          "hint": "Bagi jarak total perjalanan dengan jarak tempuh per satuan bahan bakar.",
          "bestSolution": "**Diketahui:**\n- Rasio bahan bakar terhadap jarak tempuh: $1$ liter : $45$ km.\n- Jarak perjalanan: $135$ km.\n\n**Ditanya:** Bahan bakar yang dibutuhkan untuk perjalanan tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan banyak sepakatan jarak $45$ km dalam $135$ km:\n$$\\frac{135}{45} = 3$$\n2. Setiap $45$ km membutuhkan $1$ liter bahan bakar, sehingga kebutuhan bahan bakar adalah:\n$$3 \\times 1 = 3\\text{ liter}$$\n3. Dengan perbandingan senilai: $\\frac{x}{1} = \\frac{135}{45} = 3$, sehingga $x = 3$ liter.\n\n**Jawaban:** Bahan bakar yang dibutuhkan adalah $3$ liter (Opsi C)."
        },
        {
          "id": "smp7-b3-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Suatu proyek gedung direncanakan selesai dalam waktu 30 hari oleh 12 orang pekerja. Jika pekerja ditambah 3 orang, proyek tersebut dapat diselesaikan dalam waktu...",
          "options": [
            {
              "key": "A",
              "text": "24 hari"
            },
            {
              "key": "B",
              "text": "25 hari"
            },
            {
              "key": "C",
              "text": "20 hari"
            },
            {
              "key": "D",
              "text": "26 hari"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan perbandingan berbalik nilai dengan total pekerja setelah penambahan orang.",
          "bestSolution": "**Diketahui:**\n- Proyek direncanakan selesai oleh $12$ orang dalam $30$ hari.\n- Pekerja ditambah $3$ orang.\n\n**Ditanya:** Waktu yang diperlukan untuk menyelesaikan proyek.\n\n**Langkah Penyelesaian:**\n1. Banyak pekerja setelah penambahan:\n$$12 + 3 = 15\\text{ orang}$$\n2. Banyak pekerja dan waktu berbanding berbalik nilai, sehingga total beban kerja tetap:\n$$12 \\times 30 = 15 \\times H$$\n$$360 = 15H$$\n3. Selesaikan untuk $H$:\n$$H = \\frac{360}{15} = 24\\text{ hari}$$\n\n**Jawaban:** Proyek dapat diselesaikan dalam waktu $24$ hari (Opsi A)."
        },
        {
          "id": "smp7-b3-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah foto berukuran $3\\text{ cm} \\times 4\\text{ cm}$ diperbesar sehingga sisi panjangnya menjadi 12 cm. Luas foto setelah diperbesar adalah...",
          "options": [
            {
              "key": "A",
              "text": "96 cm²"
            },
            {
              "key": "B",
              "text": "108 cm²"
            },
            {
              "key": "C",
              "text": "144 cm²"
            },
            {
              "key": "D",
              "text": "72 cm²"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan faktor skala perbesaran dari sisi panjang, hitung ukuran sisi lainnya, lalu hitung luas baru.",
          "bestSolution": "**Diketahui:**\n- Ukuran foto mula-mula: $3\\text{ cm} \\times 4\\text{ cm}$.\n- Foto diperbesar sehingga sisi panjangnya menjadi $12$ cm.\n\n**Ditanya:** Luas foto setelah diperbesar.\n\n**Langkah Penyelesaian:**\n1. Sisi panjang mula-mula $4$ cm menjadi $12$ cm, sehingga faktor perbesarannya:\n$$k = \\frac{12}{4} = 3$$\n2. Hitung ukuran sisi pendek setelah diperbesar dengan faktor yang sama:\n$$3 \\times 3 = 9\\text{ cm}$$\n3. Hitung luas foto yang baru:\n$$\\text{Luas} = 9 \\times 12 = 108\\text{ cm}^2$$\n4. Jadi luas foto setelah diperbesar adalah $108\\text{ cm}^2$.\n\n**Jawaban:** Luas foto setelah diperbesar adalah $108\\text{ cm}^2$ (Opsi B)."
        },
        {
          "id": "smp7-b3-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Debit air dari sebuah keran adalah 15 liter/menit. Waktu yang diperlukan untuk mengisi bak mandi bervolume 240 liter sampai penuh adalah...",
          "options": [
            {
              "key": "A",
              "text": "15 menit"
            },
            {
              "key": "B",
              "text": "16 menit"
            },
            {
              "key": "C",
              "text": "18 menit"
            },
            {
              "key": "D",
              "text": "20 menit"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus waktu sama dengan volume dibagi debit air.",
          "bestSolution": "**Diketahui:**\n- Debit air keran: $15$ liter/menit.\n- Volume bak mandi: $240$ liter.\n\n**Ditanya:** Waktu yang diperlukan untuk mengisi bak mandi sampai penuh.\n\n**Langkah Penyelesaian:**\n1. Debit adalah volume air yang mengalir per satuan waktu, sehingga waktu pengisian dihitung dengan:\n$$t = \\frac{V}{Q}$$\n2. Substitusikan nilai volume dan debit ke dalam rumus:\n$$t = \\frac{240\\text{ liter}}{15\\text{ liter/menit}}$$\n3. Hitung hasil pembagiannya:\n$$t = 16\\text{ menit}$$\n\n**Jawaban:** Waktu yang diperlukan adalah $16$ menit (Opsi B)."
        },
        {
          "id": "smp7-b3-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Perbandingan kelereng Amir, Budi, dan Candra adalah 2 : 3 : 5. Jika jumlah kelereng Amir dan Candra adalah 42 butir, berapakah banyak kelereng Budi?",
          "options": [
            {
              "key": "A",
              "text": "15 butir"
            },
            {
              "key": "B",
              "text": "21 butir"
            },
            {
              "key": "C",
              "text": "18 butir"
            },
            {
              "key": "D",
              "text": "24 butir"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan jumlah perbandingan Amir dan Candra untuk mencari nilai satu bagian perbandingan.",
          "bestSolution": "**Diketahui:**\n- Perbandingan kelereng Amir, Budi, dan Candra adalah $2 : 3 : 5$.\n- Jumlah kelereng Amir dan Candra: $42$ butir.\n\n**Ditanya:** Banyak kelereng Budi.\n\n**Langkah Penyelesaian:**\n1. Jumlah perbandingan kelereng Amir dan Candra:\n$$2 + 5 = 7\\text{ bagian}$$\n2. Tujuh bagian setara dengan $42$ butir, sehingga nilai satu bagian adalah:\n$$\\text{Satu bagian} = \\frac{42}{7} = 6\\text{ butir}$$\n3. Kelereng Budi mewakili $3$ bagian, sehingga:\n$$\\text{Kelereng Budi} = 3 \\times 6 = 18\\text{ butir}$$\n4. Jadi banyak kelereng Budi adalah $18$ butir.\n\n**Jawaban:** Banyak kelereng Budi adalah $18$ butir (Opsi C)."
        },
        {
          "id": "smp7-b3-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah mesin cetak mampu mencetak 480 lembar brosur dalam waktu 8 menit. Banyak brosur yang dicetak mesin tersebut dalam waktu 15 menit adalah...",
          "options": [
            {
              "key": "A",
              "text": "800 lembar"
            },
            {
              "key": "B",
              "text": "900 lembar"
            },
            {
              "key": "C",
              "text": "960 lembar"
            },
            {
              "key": "D",
              "text": "850 lembar"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung kecepatan cetak per satuan waktu terlebih dahulu sebelum mengalikan dengan waktu yang ditanyakan.",
          "bestSolution": "**Diketahui:**\n- Mesin mencetak $480$ lembar brosur dalam $8$ menit.\n- Waktu yang ditanyakan: $15$ menit.\n\n**Ditanya:** Banyak brosur yang dicetak dalam $15$ menit.\n\n**Langkah Penyelesaian:**\n1. Hitung kecepatan cetak per menit terlebih dahulu:\n$$\\text{Kecepatan} = \\frac{480}{8} = 60\\text{ lembar/menit}$$\n2. Kalikan kecepatan cetak dengan waktu yang ditanyakan:\n$$\\text{Banyak brosur} = 15 \\times 60 = 900\\text{ lembar}$$\n3. Jadi dalam $15$ menit mesin dapat mencetak $900$ lembar brosur.\n\n**Jawaban:** Banyak brosur yang dicetak adalah $900$ lembar (Opsi B)."
        },
        {
          "id": "smp7-b3-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Persediaan pakan ternak untuk 40 ekor sapi cukup untuk 18 hari. Jika peternak membeli 20 ekor sapi lagi, persediaan pakan tersebut akan habis dalam waktu...",
          "options": [
            {
              "key": "A",
              "text": "14 hari"
            },
            {
              "key": "B",
              "text": "10 hari"
            },
            {
              "key": "C",
              "text": "15 hari"
            },
            {
              "key": "D",
              "text": "12 hari"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung total jumlah sapi setelah pembelian, lalu gunakan perbandingan berbalik nilai.",
          "bestSolution": "**Diketahui:**\n- Persediaan pakan cukup untuk $40$ ekor sapi selama $18$ hari.\n- Peternak membeli $20$ ekor sapi lagi.\n\n**Ditanya:** Waktu persediaan pakan akan habis.\n\n**Langkah Penyelesaian:**\n1. Total sapi setelah pembelian:\n$$40 + 20 = 60\\text{ ekor}$$\n2. Banyak sapi dan lama persediaan pakan berbanding berbalik nilai, sehingga total kebutuhan pakan tetap:\n$$40 \\times 18 = 60 \\times H$$\n$$720 = 60H$$\n3. Selesaikan untuk $H$:\n$$H = \\frac{720}{60} = 12\\text{ hari}$$\n\n**Jawaban:** Persediaan pakan akan habis dalam waktu $12$ hari (Opsi D)."
        },
        {
          "id": "smp7-b3-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua kota berjarak 120 km. Pada peta dengan skala 1 : 1.500.000, jarak kedua kota tersebut adalah...",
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
              "text": "10 cm"
            },
            {
              "key": "D",
              "text": "12 cm"
            }
          ],
          "correctAnswer": "A",
          "hint": "Konversikan jarak kilometer ke centimeter, lalu bagi dengan penyebut skala peta.",
          "bestSolution": "**Diketahui:**\n- Jarak sebenarnya dua kota: $120$ km.\n- Skala peta: $1 : 1.500.000$.\n\n**Ditanya:** Jarak kedua kota pada peta.\n\n**Langkah Penyelesaian:**\n1. Samakan satuan jarak sebenarnya ke centimeter. Karena $1\\text{ km} = 100.000\\text{ cm}$:\n$$120\\text{ km} = 120 \\times 100.000 = 12.000.000\\text{ cm}$$\n2. Bagi jarak sebenarnya dengan penyebut skala untuk memperoleh jarak pada peta:\n$$\\text{Jarak peta} = \\frac{12.000.000}{1.500.000}$$\n3. Hitung hasil pembagiannya:\n$$\\frac{12.000.000}{1.500.000} = 8\\text{ cm}$$\n\n**Jawaban:** Jarak kedua kota pada peta adalah $8$ cm (Opsi A)."
        },
        {
          "id": "smp7-b3-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pembangunan jembatan direncanakan selesai dalam 30 hari oleh 16 pekerja. Setelah bekerja selama 10 hari, proyek dihentikan selama 4 hari. Agar pekerjaan tetap selesai tepat waktu (dalam 30 hari), banyak pekerja tambahan yang diperlukan adalah...",
          "options": [
            {
              "key": "A",
              "text": "5 orang"
            },
            {
              "key": "B",
              "text": "6 orang"
            },
            {
              "key": "C",
              "text": "3 orang"
            },
            {
              "key": "D",
              "text": "4 orang"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung sisa beban kerja dalam orang-hari dan sisa waktu efektif setelah proyek dihentikan sementara.",
          "bestSolution": "**Diketahui:**\n- Rencana: $16$ pekerja menyelesaikan proyek dalam $30$ hari.\n- Setelah bekerja $10$ hari, proyek berhenti selama $4$ hari.\n\n**Ditanya:** Banyak pekerja tambahan agar proyek selesai tepat waktu dalam $30$ hari.\n\n**Langkah Penyelesaian:**\n1. Hitung sisa beban kerja setelah $10$ hari pertama. Dalam $10$ hari, pekerja yang telah diselesaikan setara $16 \\times 10 = 160$ orang-hari, sehingga sisa beban kerja:\n$$16 \\times (30 - 10) = 16 \\times 20 = 320\\text{ orang-hari}$$\n2. Sisa waktu efektif sampai hari ke-$30$ setelah proyek dihentikan $4$ hari:\n$$30 - 10 - 4 = 16\\text{ hari}$$\n3. Banyak pekerja total yang dibutuhkan untuk menyelesaikan sisa pekerjaan:\n$$\\text{Pekerja} = \\frac{320}{16} = 20\\text{ orang}$$\n4. Tambahan pekerja yang diperlukan:\n$$20 - 16 = 4\\text{ orang}$$\n\n**Jawaban:** Tambahan pekerja yang diperlukan adalah $4$ orang (Opsi D)."
        },
        {
          "id": "smp7-b3-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Perbandingan keliling dua lingkaran adalah 3 : 5. Perbandingan luas kedua lingkaran tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "3 : 5"
            },
            {
              "key": "B",
              "text": "6 : 10"
            },
            {
              "key": "C",
              "text": "9 : 25"
            },
            {
              "key": "D",
              "text": "27 : 125"
            }
          ],
          "correctAnswer": "C",
          "hint": "Ingat kembali hubungan antara perbandingan keliling lingkaran dan perbandingan luasnya.",
          "bestSolution": "**Diketahui:**\n- Perbandingan keliling dua lingkaran adalah $3 : 5$.\n\n**Ditanya:** Perbandingan luas kedua lingkaran tersebut.\n\n**Langkah Penyelesaian:**\n1. Keliling lingkaran dirumuskan $K = 2\\pi r$, sehingga perbandingan keliling sama dengan perbandingan jari-jarinya:\n$$r_1 : r_2 = K_1 : K_2 = 3 : 5$$\n2. Luas lingkaran dirumuskan $L = \\pi r^2$, sehingga perbandingan luas sama dengan perbandingan kuadrat jari-jarinya:\n$$L_1 : L_2 = r_1^2 : r_2^2 = 3^2 : 5^2$$\n3. Hitung kuadrat masing-masing bilangan:\n$$3^2 : 5^2 = 9 : 25$$\n\n**Jawaban:** Perbandingan luas kedua lingkaran adalah $9 : 25$ (Opsi C)."
        },
        {
          "id": "smp7-b3-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "A dan B bekerja bersama dapat menyelesaikan suatu pekerjaan dalam 6 hari. Jika A bekerja sendiri membutuhkan waktu 10 hari, berapa hari waktu yang dibutuhkan jika B bekerja sendiri?",
          "options": [
            {
              "key": "A",
              "text": "12 hari"
            },
            {
              "key": "B",
              "text": "14 hari"
            },
            {
              "key": "C",
              "text": "15 hari"
            },
            {
              "key": "D",
              "text": "16 hari"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan selisih antara kecepatan kerja gabungan dan kecepatan kerja individu A per hari.",
          "bestSolution": "**Diketahui:**\n- A dan B bekerja bersama menyelesaikan pekerjaan dalam $6$ hari.\n- A bekerja sendiri menyelesaikan pekerjaan dalam $10$ hari.\n\n**Ditanya:** Waktu yang dibutuhkan B jika bekerja sendiri.\n\n**Langkah Penyelesaian:**\n1. Dalam satu hari, pekerjaan bersama A dan B yang selesai adalah:\n$$\\text{Kecepatan bersama} = \\frac{1}{6}\\text{ bagian/hari}$$\n2. Dalam satu hari, A sendiri menyelesaikan:\n$$\\text{Kecepatan A} = \\frac{1}{10}\\text{ bagian/hari}$$\n3. Kecepatan kerja B adalah selisih kecepatan bersama dan kecepatan A:\n$$\\frac{1}{B} = \\frac{1}{6} - \\frac{1}{10} = \\frac{5}{30} - \\frac{3}{30} = \\frac{2}{30} = \\frac{1}{15}$$\n4. Jika $\\frac{1}{B} = \\frac{1}{15}$, maka B membutuhkan waktu $15$ hari untuk menyelesaikan pekerjaan sendirian.\n\n**Jawaban:** B membutuhkan waktu $15$ hari jika bekerja sendiri (Opsi C)."
        }
      ]
    },
    {
      "id": "smp7-bab4-bentuk-aljabar",
      "title": "Bab 4: Bentuk Aljabar",
      "summary": {
        "overview": "Dalam kehidupan sehari-hari, kita sering kali tidak mengetahui secara pasti nilai suatu kuantitas, namun kita mengetahui hubungan logisnya. Ketika seorang pedagang berkata 'Saya membeli 3 kardus mie instan dan 5 bungkus lepas', kita tidak tahu berapa persisnya jumlah bungkus dalam kardus tersebut. Matematikawan mewakili isi kardus yang belum diketahui tersebut dengan simbol huruf $x$, sehingga seluruh barang dapat ditulis ringkas sebagai $3x + 5$. Simbolisasi matematis inilah yang menjadi pintu gerbang Bentuk Aljabar.\n\nAljabar pertama kali dipelopori secara sistematis oleh matematikawan muslim Muhammad bin Musa Al-Khawarizmi melalui risalah monumentalnya Al-Kitab al-mukhtasar fi hisab al-jabr wa-l-muqabala. Aljabar memungkinkan manusia memecahkan masalah-masalah abstrak dengan memanipulasi variabel dan simbol tanpa harus terikat pada angka tertentu.\n\nBab ini membimbing siswa Kelas 7 memahami unsur-unsur bentuk aljabar (variabel, koefisien, konstanta, dan suku), mengenali suku-suku sejenis yang dapat disederhanakan, melakukan operasi aljabar penjumlahan, pengurangan, perkalian suku satu dan suku dua (sifat distributif), serta memodelkan persoalan kontekstual seperti keliling dan luas lahan bangun datar ke dalam rumus aljabar.",
        "coreConcepts": [
          "Unsur-Unsur Bentuk Aljabar:\n- Variabel (Peubah): Simbol huruf pengganti bilangan yang belum diketahui nilainya (misal $x, y$).\n- Koefisien: Faktor bilangan pengali variabel (pada $5x$, angka 5 adalah koefisien).\n- Konstanta: Suku yang hanya berupa bilangan pasti tanpa memuat variabel.\n- Suku Sejenis: Suku-suku yang memiliki variabel yang sama dan pangkat variabel yang sama (misal $3x$ dan $7x$, atau $2a^2$ dan $-5a^2$).",
          "Penjumlahan dan Pengurangan Aljabar: HANYA DAPAT dilakukan antara suku-suku yang SEJENIS dengan menjumlahkan atau mengurangkan koefisiennya: $ax + bx = (a + b)x$. Suku tak sejenis tidak dapat digabungkan.",
          "Perkalian Bentuk Aljabar: Menggunakan sifat distributif:\n- Suku satu dengan suku dua: $a(bx + c) = abx + ac$\n- Suku dua dengan suku dua: $(x + a)(x + b) = x^2 + (a + b)x + ab$.",
          "Substitusi Nilai Aljabar: Mengganti variabel aljabar dengan nilai numerik yang ditentukan untuk menghitung hasil evaluasinya."
        ],
        "workedExamples": [
          {
            "title": "Penyederhanaan Bentuk Aljabar Linear",
            "problem": "Sederhanakan bentuk aljabar berikut: $5x - 3y + 7 - 2x + 8y - 12$.",
            "solution": "Langkah 1: Kumpulkan suku-suku yang sejenis berdampingan:\n$$= (5x - 2x) + (-3y + 8y) + (7 - 12)$$\n\nLangkah 2: Operasikan masing-masing koefisien suku sejenis:\n- Suku variabel $x$: $(5 - 2)x = 3x$\n- Suku variabel $y$: $(-3 + 8)y = 5y$\n- Suku konstanta: $7 - 12 = -5$\n\nLangkah 3: Gabungkan hasil penyederhanaan:\n$$= 3x + 5y - 5$$\nBentuk sederhananya adalah **$3x + 5y - 5$**."
          },
          {
            "title": "Perkalian Suku Dua Distributif",
            "problem": "Jabarkan dan sederhanakan bentuk perkalian aljabar: $(2x + 3)(x - 4)$.",
            "solution": "Langkah 1: Gunakan hukum perkalian distributif berurutan:\n$$(2x + 3)(x - 4) = 2x(x) + 2x(-4) + 3(x) + 3(-4)$$\n\nLangkah 2: Selesaikan perkalian tiap suku:\n$$= 2x^2 - 8x + 3x - 12$$\n\nLangkah 3: Gabungkan suku sejenis $-8x + 3x = -5x$:\n$$= 2x^2 - 5x - 12$$\nHasil penjabarannya adalah **$2x^2 - 5x - 12$**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Distributif Aljabar",
            "formula": "a(b + c) = ab + ac"
          },
          {
            "label": "Perkalian Dua Binomial",
            "formula": "(x + a)(x + b) = x^2 + (a + b)x + ab"
          }
        ],
        "misconceptions": [
          "Menggabungkan suku yang tidak sejenis: $3x + 2y \\neq 5xy$ dan $2x + 3 \\neq 5x$. Penjumlahan hanya dapat dilakukan pada suku yang variabel dan pangkatnya persis sama.",
          "Salah mengalikan tanda minus saat menjabarkan distributif: $-(2x - 5) = -2x + 5$, bukan $-2x - 5$."
        ],
        "tutorTip": "Ingat analogi buah: '3 Apel ditambah 2 Jeruk tetaplah 3 Apel dan 2 Jeruk, tidak bisa menjadi 5 Apel-Jeruk!' Variabel yang berbeda jenis tidak boleh dijumlahkan."
      },
      "questions": [
        {
          "id": "smp7-b4-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Koefisien dari variabel $x$ pada bentuk aljabar $3x^2 - 7x + 9$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "7"
            },
            {
              "key": "B",
              "text": "-7"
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
          "correctAnswer": "B",
          "hint": "Perhatikan tanda pada suku yang memuat variabel $x$ beserta koefisiennya.",
          "bestSolution": "**Konsep:** Koefisien adalah bilangan yang mengalikan variabel pada suatu suku, termasuk tanda positif atau negatif di depannya.\n\n**Analisis:** Bentuk aljabar $3x^2 - 7x + 9$ terdiri atas tiga suku, yaitu $3x^2$, $-7x$, dan $9$. Suku yang memuat variabel $x$ berpangkat satu adalah $-7x$, sehingga bilangan yang mengalikannya adalah $-7$. Angka $3$ adalah koefisien $x^2$, sedangkan $9$ adalah konstanta.\n\n**Jawaban:** Koefisien variabel $x$ adalah $-7$ (Opsi B)."
        },
        {
          "id": "smp7-b4-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bentuk sederhana dari $4a + 7b - 2a + 3b$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$6a + 10b$"
            },
            {
              "key": "B",
              "text": "$2a + 4b$"
            },
            {
              "key": "C",
              "text": "$12ab$"
            },
            {
              "key": "D",
              "text": "$2a + 10b$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kelompokkan suku-suku yang sejenis (suku yang memiliki variabel yang sama) terlebih dahulu.",
          "bestSolution": "**Diketahui:** Bentuk aljabar $4a + 7b - 2a + 3b$.\n\n**Ditanya:** Bentuk sederhana setelah suku-suku sejenis digabungkan.\n\n**Langkah Penyelesaian:**\n1. Kelompokkan suku-suku yang memiliki variabel sama, yaitu suku $a$ dengan suku $a$ dan suku $b$ dengan suku $b$:\n$$(4a - 2a) + (7b + 3b)$$\n2. Kurangkan koefisien suku $a$ dan jumlahkan koefisien suku $b$:\n$$4a - 2a = (4 - 2)a = 2a$$\n$$7b + 3b = (7 + 3)b = 10b$$\n3. Gabungkan kembali kedua hasilnya:\n$$2a + 10b$$\n\n**Jawaban:** Bentuk sederhananya adalah $2a + 10b$ (Opsi D)."
        },
        {
          "id": "smp7-b4-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil penjabaran dari $(2x - 3)(x + 5)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$2x^2 + 7x - 15$"
            },
            {
              "key": "B",
              "text": "$2x^2 - 7x - 15$"
            },
            {
              "key": "C",
              "text": "$2x^2 + 10x - 15$"
            },
            {
              "key": "D",
              "text": "$2x^2 + 7x + 15$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan sifat distributif perkalian bentuk aljabar (mengalikan setiap suku pada kurung pertama dengan setiap suku pada kurung kedua).",
          "bestSolution": "**Diketahui:** Bentuk aljabar $(2x - 3)(x + 5)$.\n\n**Ditanya:** Hasil penjabaran bentuk tersebut.\n\n**Langkah Penyelesaian:**\n1. Gunakan sifat distributif dengan mengalikan setiap suku pada kurung pertama ke setiap suku kurung kedua:\n$$(2x - 3)(x + 5) = 2x(x + 5) - 3(x + 5)$$\n2. Kalikan masing-masing bagian:\n$$2x(x + 5) = 2x^2 + 10x$$\n$$-3(x + 5) = -3x - 15$$\n3. Gabungkan suku sejenis $10x - 3x = 7x$:\n$$2x^2 + 10x - 3x - 15 = 2x^2 + 7x - 15$$\n\n**Jawaban:** Hasil penjabarannya adalah $2x^2 + 7x - 15$ (Opsi A)."
        },
        {
          "id": "smp7-b4-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Keliling sebuah persegi panjang dinyatakan dengan $K = 2(3x + 2) + 2(2x - 1)$. Jika nilai $x = 4$, maka keliling persegi panjang tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "38 cm"
            },
            {
              "key": "B",
              "text": "42 cm"
            },
            {
              "key": "C",
              "text": "44 cm"
            },
            {
              "key": "D",
              "text": "40 cm"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jabarkan bentuk aljabar keliling terlebih dahulu, sederhanakan suku-suku sejenis, kemudian substitusikan nilai $x$ yang diketahui.",
          "bestSolution": "**Diketahui:** Keliling persegi panjang $K = 2(3x + 2) + 2(2x - 1)$ dan nilai $x = 4$.\n\n**Ditanya:** Keliling persegi panjang tersebut.\n\n**Langkah Penyelesaian:**\n1. Jabarkan bentuk keliling dengan sifat distributif:\n$$K = 2(3x + 2) + 2(2x - 1) = (6x + 4) + (4x - 2)$$\n2. Gabungkan suku-suku sejenis:\n$$K = 6x + 4x + 4 - 2 = 10x + 2$$\n3. Substitusikan $x = 4$ ke bentuk sederhana tersebut:\n$$K = 10(4) + 2 = 40 + 2 = 42\\text{ cm}$$\n\n**Jawaban:** Keliling persegi panjang tersebut adalah $42\\text{ cm}$ (Opsi B)."
        },
        {
          "id": "smp7-b4-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Banyaknya suku dan nilai konstanta berturut-turut pada bentuk aljabar $4x^3 - 2x^2 + 5x - 11$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "4 suku dan konstanta 11"
            },
            {
              "key": "B",
              "text": "4 suku dan konstanta $-11$"
            },
            {
              "key": "C",
              "text": "3 suku dan konstanta $-11$"
            },
            {
              "key": "D",
              "text": "4 suku dan konstanta 5"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung semua suku yang dipisahkan tanda tambah atau kurang, dan perhatikan tanda di depan bilangan yang tidak memuat variabel.",
          "bestSolution": "**Konsep:** Suku pada bentuk aljabar dipisahkan oleh tanda $+$ atau $-$, sedangkan konstanta adalah suku yang tidak memuat variabel.\n\n**Analisis:** Bentuk $4x^3 - 2x^2 + 5x - 11$ dapat ditulis sebagai $4x^3 + (-2x^2) + 5x + (-11)$. Terdapat empat suku, yaitu $4x^3$, $-2x^2$, $5x$, dan $-11$. Suku yang tidak memiliki variabel adalah $-11$, sehingga konstantanya adalah $-11$ karena tanda negatif ikut menjadi bagian dari suku tersebut.\n\n**Jawaban:** Banyak sukunya 4 dan konstantanya $-11$ (Opsi B)."
        },
        {
          "id": "smp7-b4-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk sederhana dari $4x - 5y + 3x + 8y$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "7x + 3y"
            },
            {
              "key": "B",
              "text": "7x - 3y"
            },
            {
              "key": "C",
              "text": "x + 3y"
            },
            {
              "key": "D",
              "text": "7x + 13y"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kelompokkan suku-suku yang sejenis untuk variabel $x$ dan variabel $y$ secara terpisah.",
          "bestSolution": "**Diketahui:** Bentuk aljabar $4x - 5y + 3x + 8y$.\n\n**Ditanya:** Bentuk sederhananya.\n\n**Langkah Penyelesaian:**\n1. Kelompokkan suku-suku yang sejenis:\n$$(4x + 3x) + (-5y + 8y)$$\n2. Jumlahkan koefisien masing-masing variabel:\n$$4x + 3x = (4 + 3)x = 7x$$\n$$-5y + 8y = (-5 + 8)y = 3y$$\n3. Gabungkan kembali hasilnya:\n$$7x + 3y$$\n\n**Jawaban:** Bentuk sederhananya adalah $7x + 3y$ (Opsi A)."
        },
        {
          "id": "smp7-b4-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil perkalian suku tunggal $3a(2a - 5b)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "6a - 15ab"
            },
            {
              "key": "B",
              "text": "5a² - 15ab"
            },
            {
              "key": "C",
              "text": "6a² - 5b"
            },
            {
              "key": "D",
              "text": "6a² - 15ab"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan sifat distributif untuk mengalikan suku di luar kurung dengan masing-masing suku di dalam kurung.",
          "bestSolution": "**Diketahui:** Bentuk perkalian $3a(2a - 5b)$.\n\n**Ditanya:** Hasil perkalian suku tunggal dengan dua suku.\n\n**Langkah Penyelesaian:**\n1. Gunakan sifat distributif, yaitu kalikan $3a$ ke setiap suku di dalam kurung:\n$$3a(2a - 5b) = 3a \\cdot 2a - 3a \\cdot 5b$$\n2. Hitung masing-masing hasil kali dengan mengalikan koefisien dan variabelnya:\n$$3a \\cdot 2a = 6a^2$$\n$$3a \\cdot 5b = 15ab$$\n3. Tuliskan hasil akhirnya:\n$$6a^2 - 15ab$$\n\n**Jawaban:** Hasilnya adalah $6a^2 - 15ab$ (Opsi D)."
        },
        {
          "id": "smp7-b4-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil penjabaran dari $(2x + 3)(x - 4)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "2x² + 5x - 12"
            },
            {
              "key": "B",
              "text": "2x² - 5x - 12"
            },
            {
              "key": "C",
              "text": "2x² - 8x - 12"
            },
            {
              "key": "D",
              "text": "2x² - 5x + 12"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan metode perkalian pelangi (FOIL) untuk mengalikan dua bentuk aljabar berderajat satu.",
          "bestSolution": "**Diketahui:** Bentuk aljabar $(2x + 3)(x - 4)$.\n\n**Ditanya:** Hasil penjabarannya.\n\n**Langkah Penyelesaian:**\n1. Kalikan setiap suku kurung pertama dengan setiap suku kurung kedua:\n$$(2x + 3)(x - 4) = 2x \\cdot x + 2x \\cdot (-4) + 3 \\cdot x + 3 \\cdot (-4)$$\n2. Hitung tiap suku hasil perkalian:\n$$2x^2 - 8x + 3x - 12$$\n3. Gabungkan suku sejenis $-8x + 3x = -5x$:\n$$2x^2 - 5x - 12$$\n\n**Jawaban:** Hasil penjabarannya adalah $2x^2 - 5x - 12$ (Opsi B)."
        },
        {
          "id": "smp7-b4-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil pengurangan $3x - 2y$ oleh $5x + 4y$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "2x + 6y"
            },
            {
              "key": "B",
              "text": "-2x + 2y"
            },
            {
              "key": "C",
              "text": "-2x - 6y"
            },
            {
              "key": "D",
              "text": "8x + 2y"
            }
          ],
          "correctAnswer": "C",
          "hint": "Ingat bahwa pengurangan bentuk $A$ oleh $B$ berarti $A - B$. Hati-hati dengan tanda negatif saat membuka tanda kurung.",
          "bestSolution": "**Diketahui:** Bentuk $3x - 2y$ dikurangi oleh $5x + 4y$.\n\n**Ditanya:** Hasil pengurangannya.\n\n**Langkah Penyelesaian:**\n1. Pengurangan bentuk $A$ oleh $B$ berarti $A - B$, sehingga ditulis:\n$$(3x - 2y) - (5x + 4y)$$\n2. Buka kurung dengan mengubah tanda semua suku di dalam kurung yang didahului tanda minus:\n$$3x - 2y - 5x - 4y$$\n3. Kelompokkan suku sejenis lalu hitung:\n$$(3x - 5x) + (-2y - 4y) = -2x - 6y$$\n\n**Jawaban:** Hasil pengurangannya adalah $-2x - 6y$ (Opsi C)."
        },
        {
          "id": "smp7-b4-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika $x = 3$ dan $y = -2$, nilai dari $2x^2 - 3xy + y^2$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "40"
            },
            {
              "key": "B",
              "text": "28"
            },
            {
              "key": "C",
              "text": "32"
            },
            {
              "key": "D",
              "text": "36"
            }
          ],
          "correctAnswer": "A",
          "hint": "Substitusikan nilai $x = 3$ dan $y = -2$ dengan teliti ke setiap suku aljabar, lalu hitung hasilnya.",
          "bestSolution": "**Diketahui:** Nilai $x = 3$, $y = -2$, dan bentuk aljabar $2x^2 - 3xy + y^2$.\n\n**Ditanya:** Nilai bentuk aljabar tersebut.\n\n**Langkah Penyelesaian:**\n1. Substitusikan $x = 3$ dan $y = -2$ ke setiap suku:\n$$2(3)^2 - 3(3)(-2) + (-2)^2$$\n2. Hitung pangkat dan perkalian dengan teliti:\n$$2(9) - 3(-6) + 4 = 18 + 18 + 4$$\n3. Jumlahkan seluruh hasilnya:\n$$18 + 18 + 4 = 40$$\n\n**Jawaban:** Nilai dari $2x^2 - 3xy + y^2$ adalah $40$ (Opsi A)."
        },
        {
          "id": "smp7-b4-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk pemfaktoran dari $x^2 - 9$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "(x - 3)²"
            },
            {
              "key": "B",
              "text": "(x + 3)²"
            },
            {
              "key": "C",
              "text": "(x - 3)(x + 3)"
            },
            {
              "key": "D",
              "text": "(x - 9)(x + 1)"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus selisih dua kuadrat $a^2 - b^2 = (a - b)(a + b)$.",
          "bestSolution": "**Diketahui:** Bentuk aljabar $x^2 - 9$.\n\n**Ditanya:** Bentuk pemfaktorannya.\n\n**Langkah Penyelesaian:**\n1. Kenali bahwa $9 = 3^2$, sehingga bentuk tersebut merupakan selisih dua kuadrat:\n$$x^2 - 9 = x^2 - 3^2$$\n2. Gunakan rumus $a^2 - b^2 = (a - b)(a + b)$ dengan $a = x$ dan $b = 3$:\n$$x^2 - 3^2 = (x - 3)(x + 3)$$\n3. Periksa dengan menjabarkan kembali:\n$$(x - 3)(x + 3) = x^2 + 3x - 3x - 9 = x^2 - 9$$\nHasil ini sesuai dengan bentuk semula.\n\n**Jawaban:** Bentuk pemfaktorannya adalah $(x - 3)(x + 3)$ (Opsi C)."
        },
        {
          "id": "smp7-b4-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Keliling persegi panjang dinyatakan oleh $K = 2(p + l)$. Jika panjangnya $(3x + 2)$ cm dan lebarnya $(x + 4)$ cm, rumus kelilingnya dalam bentuk aljabar paling sederhana adalah...",
          "options": [
            {
              "key": "A",
              "text": "4x + 6"
            },
            {
              "key": "B",
              "text": "8x + 6"
            },
            {
              "key": "C",
              "text": "8x + 12"
            },
            {
              "key": "D",
              "text": "6x + 12"
            }
          ],
          "correctAnswer": "C",
          "hint": "Masukkan bentuk aljabar panjang dan lebar ke dalam rumus keliling persegi panjang, lalu sederhanakan.",
          "bestSolution": "**Diketahui:** Rumus keliling $K = 2(p + l)$, panjang $p = 3x + 2$ cm, dan lebar $l = x + 4$ cm.\n\n**Ditanya:** Rumus keliling dalam bentuk aljabar paling sederhana.\n\n**Langkah Penyelesaian:**\n1. Substitusikan $p$ dan $l$ ke rumus keliling:\n$$K = 2((3x + 2) + (x + 4))$$\n2. Gabungkan suku sejenis di dalam kurung:\n$$(3x + x) + (2 + 4) = 4x + 6$$\n3. Kalikan hasilnya dengan 2:\n$$K = 2(4x + 6) = 8x + 12\\text{ cm}$$\n\n**Jawaban:** Rumus kelilingnya adalah $8x + 12$ cm (Opsi C)."
        },
        {
          "id": "smp7-b4-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk paling sederhana dari pecahan aljabar $\\frac{6x^2 y}{9xy^2}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{2x}{3y}$"
            },
            {
              "key": "B",
              "text": "$\\frac{3x}{2y}$"
            },
            {
              "key": "C",
              "text": "$\\frac{2y}{3x}$"
            },
            {
              "key": "D",
              "text": "$\\frac{3y}{2x}$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Sederhanakan koefisien angka terlebih dahulu, kemudian gunakan sifat eksponen pada variabel pembilang dan penyebut.",
          "bestSolution": "**Diketahui:** Pecahan aljabar $\\frac{6x^2 y}{9xy^2}$.\n\n**Ditanya:** Bentuk paling sederhananya.\n\n**Langkah Penyelesaian:**\n1. Sederhanakan koefisien angka dengan membagi pembilang dan penyebut oleh FPB 3:\n$$\\frac{6}{9} = \\frac{2}{3}$$\n2. Sederhanakan variabel $x$ menggunakan sifat $\\frac{x^2}{x} = x$:\n$$\\frac{x^2}{x} = x$$\n3. Sederhanakan variabel $y$ menggunakan sifat $\\frac{y}{y^2} = \\frac{1}{y}$:\n$$\\frac{y}{y^2} = \\frac{1}{y}$$\n4. Gabungkan ketiga hasilnya:\n$$\\frac{6x^2 y}{9xy^2} = \\frac{2}{3} \\cdot x \\cdot \\frac{1}{y} = \\frac{2x}{3y}$$\n\n**Jawaban:** Bentuk paling sederhananya adalah $\\frac{2x}{3y}$ (Opsi A)."
        },
        {
          "id": "smp7-b4-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil penjumlahan pecahan aljabar $\\frac{2}{x} + \\frac{3}{y}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{5}{x + y}$"
            },
            {
              "key": "B",
              "text": "$\\frac{5}{xy}$"
            },
            {
              "key": "C",
              "text": "$\\frac{2x + 3y}{xy}$"
            },
            {
              "key": "D",
              "text": "$\\frac{2y + 3x}{xy}$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Samakan penyebut kedua pecahan aljabar dengan menentukan KPK dari penyebutnya.",
          "bestSolution": "**Diketahui:** Pecahan aljabar $\\frac{2}{x} + \\frac{3}{y}$ dengan $x \\neq 0$ dan $y \\neq 0$.\n\n**Ditanya:** Hasil penjumlahannya.\n\n**Langkah Penyelesaian:**\n1. Tentukan penyebut bersama kedua pecahan, yaitu $xy$.\n2. Ubah setiap pecahan agar penyebutnya $xy$:\n$$\\frac{2}{x} = \\frac{2y}{xy}, \\quad \\frac{3}{y} = \\frac{3x}{xy}$$\n3. Jumlahkan pembilangnya dengan penyebut yang sudah sama:\n$$\\frac{2y}{xy} + \\frac{3x}{xy} = \\frac{2y + 3x}{xy}$$\n\n**Jawaban:** Hasil penjumlahannya adalah $\\frac{2y + 3x}{xy}$ (Opsi D)."
        },
        {
          "id": "smp7-b4-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil bagi dari bentuk aljabar $(6x^2 + 7x - 20) : (2x + 5)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "3x + 4"
            },
            {
              "key": "B",
              "text": "3x - 5"
            },
            {
              "key": "C",
              "text": "2x - 4"
            },
            {
              "key": "D",
              "text": "3x - 4"
            }
          ],
          "correctAnswer": "D",
          "hint": "Faktorkan bentuk kuadrat di pembilang atau gunakan pembagian bersusun bentuk aljabar.",
          "bestSolution": "**Diketahui:** Bentuk pembagian $(6x^2 + 7x - 20) : (2x + 5)$.\n\n**Ditanya:** Hasil bagi bentuk aljabar tersebut.\n\n**Langkah Penyelesaian:**\n1. Faktorkan pembilang $6x^2 + 7x - 20$. Cari dua bilangan yang hasil kalinya $6 \\times (-20) = -120$ dan jumlahnya $7$, yaitu $15$ dan $-8$.\n2. Tuliskan pemfaktorannya:\n$$6x^2 + 7x - 20 = 6x^2 + 15x - 8x - 20$$\n$$= 3x(2x + 5) - 4(2x + 5) = (2x + 5)(3x - 4)$$\n3. Bagi dengan $2x + 5$ untuk $x \\neq -\\frac{5}{2}$, sehingga faktor yang sama saling menghapus:\n$$\\frac{(2x + 5)(3x - 4)}{2x + 5} = 3x - 4$$\n\n**Jawaban:** Hasil baginya adalah $3x - 4$ (Opsi D)."
        },
        {
          "id": "smp7-b4-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Hasil dari $(2x - 3)^2$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "4x² - 9"
            },
            {
              "key": "B",
              "text": "4x² + 12x + 9"
            },
            {
              "key": "C",
              "text": "4x² - 12x + 9"
            },
            {
              "key": "D",
              "text": "4x² - 6x + 9"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus kuadrat binomial $(a - b)^2 = a^2 - 2ab + b^2$.",
          "bestSolution": "**Diketahui:** Bentuk kuadrat $(2x - 3)^2$.\n\n**Ditanya:** Hasil penjabarannya.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus kuadrat binomial $(a - b)^2 = a^2 - 2ab + b^2$ dengan $a = 2x$ dan $b = 3$:\n$$(2x - 3)^2 = (2x)^2 - 2(2x)(3) + 3^2$$\n2. Hitung setiap suku:\n$$(2x)^2 = 4x^2$$\n$$2(2x)(3) = 12x$$\n$$3^2 = 9$$\n3. Susun hasilnya:\n$$4x^2 - 12x + 9$$\n\n**Jawaban:** Hasil penjabarannya adalah $4x^2 - 12x + 9$ (Opsi C)."
        },
        {
          "id": "smp7-b4-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Diketahui $a + b = 7$ dan $a \\times b = 10$. Nilai dari $a^2 + b^2$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "29"
            },
            {
              "key": "B",
              "text": "49"
            },
            {
              "key": "C",
              "text": "39"
            },
            {
              "key": "D",
              "text": "19"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan bentuk kuadrat dari jumlah dua bilangan: $(a + b)^2 = a^2 + b^2 + 2ab$.",
          "bestSolution": "**Diketahui:** $a + b = 7$ dan $ab = 10$.\n\n**Ditanya:** Nilai dari $a^2 + b^2$.\n\n**Langkah Penyelesaian:**\n1. Gunakan identitas $(a + b)^2 = a^2 + 2ab + b^2$, lalu susun ulang untuk memperoleh $a^2 + b^2$:\n$$a^2 + b^2 = (a + b)^2 - 2ab$$\n2. Substitusikan $a + b = 7$ dan $ab = 10$:\n$$a^2 + b^2 = 7^2 - 2(10)$$\n3. Hitung hasilnya:\n$$a^2 + b^2 = 49 - 20 = 29$$\n\n**Jawaban:** Nilai dari $a^2 + b^2$ adalah $29$ (Opsi A)."
        },
        {
          "id": "smp7-b4-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Bentuk sederhana dari $\\frac{x^2 - 5x + 6}{x^2 - 4}$ untuk $x \\neq \\pm 2$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{x - 3}{x - 2}$"
            },
            {
              "key": "B",
              "text": "$\\frac{x + 3}{x + 2}$"
            },
            {
              "key": "C",
              "text": "$\\frac{x - 2}{x + 2}$"
            },
            {
              "key": "D",
              "text": "$\\frac{x - 3}{x + 2}$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Faktorkan bentuk kuadrat pada pembilang dan penyebut terlebih dahulu sebelum menyederhanakan.",
          "bestSolution": "**Diketahui:** Pecahan aljabar $\\frac{x^2 - 5x + 6}{x^2 - 4}$ untuk $x \\neq \\pm 2$.\n\n**Ditanya:** Bentuk sederhananya.\n\n**Langkah Penyelesaian:**\n1. Faktorkan pembilang $x^2 - 5x + 6$. Cari dua bilangan yang hasil kalinya $6$ dan jumlahnya $-5$, yaitu $-2$ dan $-3$:\n$$x^2 - 5x + 6 = (x - 2)(x - 3)$$\n2. Faktorkan penyebut $x^2 - 4$ sebagai selisih dua kuadrat:\n$$x^2 - 4 = (x - 2)(x + 2)$$\n3. Tuliskan pecahannya lalu coret faktor bersama $(x - 2)$ yang boleh dilakukan karena $x \\neq 2$:\n$$\\frac{(x - 2)(x - 3)}{(x - 2)(x + 2)} = \\frac{x - 3}{x + 2}$$\n\n**Jawaban:** Bentuk sederhananya adalah $\\frac{x - 3}{x + 2}$ (Opsi D)."
        },
        {
          "id": "smp7-b4-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jika $x + \\frac{1}{x} = 4$, maka nilai dari $x^2 + \\frac{1}{x^2}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "16"
            },
            {
              "key": "B",
              "text": "18"
            },
            {
              "key": "C",
              "text": "14"
            },
            {
              "key": "D",
              "text": "12"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kuadratkan kedua ruas dari persamaan yang diketahui: $(x + \\frac{1}{x})^2$.",
          "bestSolution": "**Diketahui:** Persamaan $x + \\frac{1}{x} = 4$.\n\n**Ditanya:** Nilai dari $x^2 + \\frac{1}{x^2}$.\n\n**Langkah Penyelesaian:**\n1. Kuadratkan kedua ruas persamaan yang diketahui:\n$$\\left(x + \\frac{1}{x}\\right)^2 = 4^2$$\n2. Jabarkan ruas kiri:\n$$x^2 + 2 \\cdot x \\cdot \\frac{1}{x} + \\frac{1}{x^2} = 16$$\n3. Karena $x \\cdot \\frac{1}{x} = 1$, persamaan menjadi:\n$$x^2 + 2 + \\frac{1}{x^2} = 16$$\n4. Kurangi kedua ruas dengan 2:\n$$x^2 + \\frac{1}{x^2} = 16 - 2 = 14$$\n\n**Jawaban:** Nilai dari $x^2 + \\frac{1}{x^2}$ adalah $14$ (Opsi C)."
        },
        {
          "id": "smp7-b4-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Umur Ayah saat ini adalah $(5x + 2)$ tahun, sedangkan umur Anaknya adalah $(2x - 1)$ tahun. Selisih umur Ayah dan Anak setelah 5 tahun mendatang adalah...",
          "options": [
            {
              "key": "A",
              "text": "3x + 8 tahun"
            },
            {
              "key": "B",
              "text": "3x + 3 tahun"
            },
            {
              "key": "C",
              "text": "3x - 3 tahun"
            },
            {
              "key": "D",
              "text": "7x + 1 tahun"
            }
          ],
          "correctAnswer": "B",
          "hint": "Ingat bahwa selisih umur antara dua orang selalu tetap dari waktu ke waktu, lalu kurangkan bentuk aljabar umur Ayah dan Anak.",
          "bestSolution": "**Diketahui:** Umur Ayah saat ini $= 5x + 2$ tahun dan umur Anak $= 2x - 1$ tahun.\n\n**Ditanya:** Selisih umur Ayah dan Anak setelah 5 tahun mendatang.\n\n**Langkah Penyelesaian:**\n1. Tuliskan umur masing-masing 5 tahun mendatang dengan menambahkan 5:\n$$\\text{Ayah} = (5x + 2) + 5 = 5x + 7$$\n$$\\text{Anak} = (2x - 1) + 5 = 2x + 4$$\n2. Kurangkan umur Ayah dengan umur Anak:\n$$\\text{Selisih} = (5x + 7) - (2x + 4)$$\n3. Gabungkan suku sejenis:\n$$\\text{Selisih} = 5x - 2x + 7 - 4 = 3x + 3$$\nHasil ini sama dengan selisih umur saat ini karena kedua umur bertambah dengan jumlah yang sama.\n\n**Jawaban:** Selisih umur mereka setelah 5 tahun adalah $3x + 3$ tahun (Opsi B)."
        }
      ]
    },
    {
      "id": "smp7-bab5-kesebangunan",
      "title": "Bab 5: Kesebangunan",
      "summary": {
        "overview": "Pernahkah kalian mencetak foto diri ukuran pasfoto $2 \\times 3\\text{ cm}$ dan memperbesarnya menjadi ukuran poster $20 \\times 30\\text{ cm}$? Mengapa wajah pada poster tidak tampak lonjong atau melebar secara aneh? Hal itu terjadi karena rasio perbandingan panjang dan lebar foto tetap dijaga sama persis. Dua bangun geometri yang memiliki bentuk sama persis tetapi ukurannya berbeda secara proporsional dinamakan Bangun Datar yang Sebangun.\n\nKesebangunan (Similarity) dan Kekongruenan (Congruence) adalah pilar geometri yang banyak dimanfaatkan oleh arsitek dalam membuat maket miniatur gedung bertingkat, insinyur pembuatan model terowongan angin untuk menguji aerodinamika badan pesawat terbang, hingga juru ukur tanah yang mengukur lebar sungai besar yang berarus deras tanpa harus menyeberanginya secara langsung.\n\nBab ini menuntun siswa Kelas 7 membedakan antara konsep Kongruen (bentuk dan ukuran sama persis) dan Sebangun (bentuk sama, ukuran sebanding), mengidentifikasi syarat formal dua bangun datar sebangun (sudut-sudut yang bersesuaian sama besar dan sisi-sisi yang seletak memiliki perbandingan senilai), serta menerapkan konsep kesebangunan segitiga untuk mengukur tinggi tiang bendera atau pohon melalui panjang bayangannya di tanah.",
        "coreConcepts": [
          "Definisi Kesebangunan (Notasi $\\sim$): Dua bangun datar dikatakan sebangun jika memenuhi dua syarat mutlak:\n1. Sudut-sudut yang bersesuaian (seletak) sama besar.\n2. Sisi-sisi yang bersesuaian (seletak) memiliki perbandingan yang senilai: $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2} = k$ (faktor skala).",
          "Definisi Kekongruenan (Notasi $\\cong$): Dua bangun datar dikatakan kongruen jika memiliki bentuk DAN ukuran yang sama persis (faktor skala $k = 1$). Seluruh sisi seletak sama panjang dan seluruh sudut seletak sama besar.",
          "Syarat Kesebangunan Segitiga:\n- Sudut-Sudut-Sudut (sd-sd-sd): Ketiga pasang sudut yang bersesuaian sama besar.\n- Sisi-Sisi-Sisi (s-s-s): Ketiga pasang sisi yang bersesuaian memiliki perbandingan yang sama.\n- Sisi-Sudut-Sisi (s-sd-s): Dua pasang sisi sebanding dan sudut apitnya sama besar.",
          "Penerapan Bayangan Segitiga: Mengukur objek tinggi menggunakan bayangan sinar matahari yang sejajar: $\\frac{\\text{Tinggi Objek}}{\\text{Tinggi Tongkat}} = \\frac{\\text{Bayangan Objek}}{\\text{Bayangan Tongkat}}$."
        ],
        "workedExamples": [
          {
            "title": "Mengukur Tinggi Pohon Menggunakan Tongkat dan Bayangan",
            "problem": "Sebuah tongkat yang tingginya 1,5 meter berdiri tegak di tanah lapang dan memiliki panjang bayangan 2 meter. Pada saat yang sama, sebuah pohon rindang di dekatnya memiliki panjang bayangan 16 meter. Berapakah tinggi pohon tersebut?",
            "solution": "Langkah 1: Gunakan prinsip kesebangunan segitiga bayangan sinar matahari:\n$$\\frac{\\text{Tinggi Pohon}}{\\text{Tinggi Tongkat}} = \\frac{\\text{Bayangan Pohon}}{\\text{Bayangan Tongkat}}$$\n\nLangkah 2: Masukkan angka yang diketahui:\n$$\\frac{T}{1{,}5} = \\frac{16}{2}$$\n$$\\frac{T}{1{,}5} = 8$$\n\nLangkah 3: Hitung tinggi pohon $T$:\n$$T = 8 \\times 1{,}5 = 12\\text{ meter}$$\nTinggi pohon tersebut adalah **12 meter**."
          },
          {
            "title": "Menghitung Panjang Sisi pada Dua Segitiga Sebangun",
            "problem": "Segitiga $ABC$ sebangun dengan segitiga $PQR$. Panjang sisi $AB = 6\\text{ cm}, BC = 8\\text{ cm}$, dan $PQ = 9\\text{ cm}$. Jika sisi $AB$ seletak dengan $PQ$ dan $BC$ seletak dengan $QR$, tentukan panjang sisi $QR$.",
            "solution": "Langkah 1: Susun perbandingan sisi-sisi yang seletak:\n$$\\frac{PQ}{AB} = \\frac{QR}{BC}$$\n\nLangkah 2: Masukkan nilai yang diketahui:\n$$\\frac{9}{6} = \\frac{QR}{8}$$\n\nLangkah 3: Sederhanakan perbandingan dan kalikan silang:\n$$\\frac{3}{2} = \\frac{QR}{8} \\implies 2 \\cdot QR = 24 \\implies QR = 12\\text{ cm}$$\nPanjang sisi $QR$ adalah **12 cm**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Perbandingan Sisi Kesebangunan",
            "formula": "\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}"
          },
          {
            "label": "Formula Pengukuran Bayangan",
            "formula": "\\frac{T_1}{T_2} = \\frac{B_1}{B_2}"
          }
        ],
        "misconceptions": [
          "Menganggap semua persegi panjang pasti sebangun. Dua persegi panjang belum tentu sebangun karena perbandingan panjang dan lebarnya belum tentu senilai.",
          "Tertukar memasangkan sisi seletak yang bersesuaian pada dua segitiga yang posisinya diputar atau dicerminkan."
        ],
        "tutorTip": "Semua lingkaran, semua persegi, dan semua segitiga sama sisi PASTI SEBANGUN satu sama lain karena bentuk dan sudutnya selalu seragam!"
      },
      "questions": [
        {
          "id": "smp7-b5-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Pasangan bangun datar berikut yang sudah pasti sebangun adalah...",
          "options": [
            {
              "key": "A",
              "text": "Dua buah persegi panjang"
            },
            {
              "key": "B",
              "text": "Dua buah segitiga sama kaki"
            },
            {
              "key": "C",
              "text": "Dua buah belah ketupat"
            },
            {
              "key": "D",
              "text": "Dua buah persegi"
            }
          ],
          "correctAnswer": "D",
          "hint": "Persegi selalu memiliki 4 sudut siku-siku ($90^\\circ$) dan keempat sisinya selalu sama panjang (perbandingan sisi seletak selalu 1:1).",
          "bestSolution": "**Konsep:** Dua bangun sebangun jika sudut-sudut yang bersesuaian sama besar dan sisi-sisi yang bersesuaian sebanding. Bangun yang selalu memenuhi syarat ini untuk setiap ukuran adalah bangun yang bentuknya pasti sama.\n\n**Analisis:** Dua persegi selalu memiliki empat sudut siku-siku yang sama besar dan perbandingan sisi yang bersesuaian selalu $1 : 1$, sehingga pasti sebangun. Sebaliknya, dua persegi panjang bisa berbeda perbandingan panjang dan lebarnya, dua segitiga sama kaki bisa berbeda sudut puncaknya, dan dua belah ketupat bisa berbeda besar sudutnya.\n\n**Jawaban:** Pasangan yang sudah pasti sebangun adalah dua buah persegi (Opsi D)."
        },
        {
          "id": "smp7-b5-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Sebuah foto berukuran $3\\text{ cm} \\times 4\\text{ cm}$ diperbesar sehingga sisi terpendeknya menjadi $9\\text{ cm}$. Ukuran sisi terpanjang foto setelah diperbesar adalah...",
          "options": [
            {
              "key": "A",
              "text": "12 cm"
            },
            {
              "key": "B",
              "text": "10 cm"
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
          "correctAnswer": "A",
          "hint": "Tentukan faktor perbesaran dengan membagi ukuran sisi terpendek setelah perbesaran dengan ukuran semula, lalu kalikan faktor tersebut dengan sisi panjang foto.",
          "bestSolution": "**Diketahui:** Ukuran foto mula-mula $3\\text{ cm} \\times 4\\text{ cm}$; sisi terpendek setelah diperbesar menjadi $9\\text{ cm}$.\n\n**Ditanya:** Panjang sisi terpanjang setelah diperbesar.\n\n**Langkah Penyelesaian:**\n1. Hitung faktor skala dari perbandingan sisi terpendek:\n$$k = \\frac{\\text{sisi terpendek baru}}{\\text{sisi terpendek mula-mula}} = \\frac{9}{3} = 3$$\n2. Kalikan sisi terpanjang mula-mula dengan faktor skala:\n$$\\text{sisi terpanjang baru} = 4 \\times 3 = 12\\text{ cm}$$\n\n**Jawaban:** Sisi terpanjang foto setelah diperbesar adalah $12\\text{ cm}$ (Opsi A)."
        },
        {
          "id": "smp7-b5-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah tiang bendera setinggi 6 meter memiliki panjang bayangan 4 meter di atas tanah. Pada saat yang sama, panjang bayangan sebuah gedung bertingkat adalah 24 meter. Tinggi gedung tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "30 meter"
            },
            {
              "key": "B",
              "text": "36 meter"
            },
            {
              "key": "C",
              "text": "40 meter"
            },
            {
              "key": "D",
              "text": "32 meter"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan perbandingan kesebangunan antara tinggi benda dan panjang bayangannya: $\\frac{\\text{Tinggi gedung}}{\\text{Tinggi tiang}} = \\frac{\\text{Bayangan gedung}}{\\text{Bayangan tiang}}$.",
          "bestSolution": "**Diketahui:** Tiang setinggi $6\\text{ m}$ memiliki bayangan $4\\text{ m}$; bayangan gedung $24\\text{ m}$ pada saat yang sama.\n\n**Ditanya:** Tinggi gedung.\n\n**Langkah Penyelesaian:**\n1. Pada saat yang sama, tinggi benda dan panjang bayangannya sebangun sehingga berlaku perbandingan senilai:\n$$\\frac{\\text{tinggi gedung}}{\\text{tinggi tiang}} = \\frac{\\text{bayangan gedung}}{\\text{bayangan tiang}}$$\n2. Substitusikan nilai yang diketahui dengan tinggi gedung $= T$:\n$$\\frac{T}{6} = \\frac{24}{4}$$\n3. Hitung ruas kanan lalu kalikan silang:\n$$\\frac{T}{6} = 6 \\Rightarrow T = 6 \\times 6 = 36\\text{ m}$$\n\n**Jawaban:** Tinggi gedung tersebut adalah $36$ meter (Opsi B)."
        },
        {
          "id": "smp7-b5-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah bingkai foto terbuat dari kayu berukuran $30\\text{ cm} \\times 40\\text{ cm}$. Di dalam bingkai dipasang foto yang sebangun dengan bingkai tersebut. Jika lebar foto bagian dalam adalah 24 cm, maka luas daerah foto bagian dalam tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "$720\\text{ cm}^2$"
            },
            {
              "key": "B",
              "text": "$768\\text{ cm}^2$"
            },
            {
              "key": "C",
              "text": "$800\\text{ cm}^2$"
            },
            {
              "key": "D",
              "text": "$640\\text{ cm}^2$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan perbandingan senilai antara panjang dan lebar bingkai dengan panjang dan lebar foto, lalu hitung luasnya dengan rumus panjang kali lebar foto.",
          "bestSolution": "**Diketahui:** Bingkai berukuran $30\\text{ cm} \\times 40\\text{ cm}$; foto di dalamnya sebangun dengan bingkai; lebar foto bagian dalam $24\\text{ cm}$.\n\n**Ditanya:** Luas daerah foto bagian dalam.\n\n**Langkah Penyelesaian:**\n1. Karena foto sebangun dengan bingkai, perbandingan ukurannya sama. Hitung faktor skala dari lebar:\n$$k = \\frac{24}{30} = \\frac{4}{5}$$\n2. Tentukan panjang foto bagian dalam:\n$$p = 40 \\times \\frac{4}{5} = 32\\text{ cm}$$\n3. Hitung luas foto dengan rumus panjang kali lebar:\n$$\\text{Luas} = 32 \\times 24 = 768\\text{ cm}^2$$\n\n**Jawaban:** Luas daerah foto bagian dalam adalah $768\\text{ cm}^2$ (Opsi B)."
        },
        {
          "id": "smp7-b5-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Dua bangun datar dikatakan kongruen (sama dan sebangun) jika memenuhi syarat...",
          "options": [
            {
              "key": "A",
              "text": "Bentuknya sama tetapi ukurannya berbeda"
            },
            {
              "key": "B",
              "text": "Hanya memiliki sudut-sudut yang sama besar"
            },
            {
              "key": "C",
              "text": "Hanya memiliki luas yang sama"
            },
            {
              "key": "D",
              "text": "Bentuk dan ukurannya sama persis"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kongruen berarti bentuk dan ukuran identik sama persis.",
          "bestSolution": "**Konsep:** Kongruen berarti dua bangun memiliki bentuk dan ukuran yang sama persis. Akibatnya, semua sisi dan sudut yang bersesuaian sama besar, tetapi posisi atau arah bangun boleh berbeda.\n\n**Analisis:** Dua bangun yang hanya sama bentuk tetapi berbeda ukuran belum tentu kongruen karena itu baru sebangun. Kesamaan sudut saja atau kesamaan luas saja juga tidak menjamin bentuk dan ukuran sama persis. Kongruen menuntut bentuk sekaligus ukuran identik.\n\n**Jawaban:** Dua bangun kongruen jika bentuk dan ukurannya sama persis (Opsi D)."
        },
        {
          "id": "smp7-b5-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dua bangun datar dikatakan sebangun jika...",
          "options": [
            {
              "key": "A",
              "text": "Sudut-sudut yang bersesuaian sama besar saja"
            },
            {
              "key": "B",
              "text": "Sisi-sisi yang bersesuaian sama panjang"
            },
            {
              "key": "C",
              "text": "Sudut-sudut yang bersesuaian sama besar dan sisi-sisi yang bersesuaian sebanding"
            },
            {
              "key": "D",
              "text": "Luas dan kelilingnya sama"
            }
          ],
          "correctAnswer": "C",
          "hint": "Syarat kesebangunan: sudut bersesuaian sama besar dan sisi bersesuaian sebanding.",
          "bestSolution": "**Konsep:** Kesebangunan mensyaratkan dua hal sekaligus, yaitu sudut-sudut yang bersesuaian sama besar dan panjang sisi-sisi yang bersesuaian sebanding.\n\n**Analisis:** Jika hanya sudut yang sama besar, bangun bisa berbeda ukuran sehingga belum tentu sebangun. Jika hanya sisi yang sebanding tanpa sudut yang sama, bentuknya belum tentu sama. Kesamaan luas dan keliling juga tidak menjamin bentuk yang sama. Jadi kedua syarat harus dipenuhi bersama-sama.\n\n**Jawaban:** Dua bangun sebangun jika sudut-sudut bersesuaian sama besar dan sisi-sisi bersesuaian sebanding (Opsi C)."
        },
        {
          "id": "smp7-b5-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dua persegi panjang sebangun. Persegi panjang I berukuran $6\\text{ cm} \\times 4\\text{ cm}$. Jika panjang persegi panjang II adalah 18 cm, maka lebarnya adalah...",
          "options": [
            {
              "key": "A",
              "text": "12 cm"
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
              "text": "14 cm"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan rasio perbandingan panjang kedua persegi panjang yang sebangun, lalu gunakan rasio tersebut untuk menentukan lebar persegi panjang kedua.",
          "bestSolution": "**Diketahui:** Persegi panjang I berukuran $6\\text{ cm} \\times 4\\text{ cm}$; persegi panjang II sebangun dengan panjang $18\\text{ cm}$.\n\n**Ditanya:** Lebar persegi panjang II.\n\n**Langkah Penyelesaian:**\n1. Hitung faktor skala dari perbandingan panjang kedua persegi panjang:\n$$k = \\frac{18}{6} = 3$$\n2. Karena sebangun, lebar juga diperbesar dengan faktor yang sama:\n$$l_2 = 4 \\times 3 = 12\\text{ cm}$$\nSebagai pemeriksaan, $\\frac{l_2}{18} = \\frac{4}{6}$, sehingga $l_2 = 18 \\times \\frac{4}{6} = 12\\text{ cm}$.\n\n**Jawaban:** Lebar persegi panjang II adalah $12\\text{ cm}$ (Opsi A)."
        },
        {
          "id": "smp7-b5-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah tongkat setinggi 1,5 meter memiliki bayangan sepanjang 2 meter. Pada saat yang sama, sebuah pohon memiliki bayangan sepanjang 12 meter. Tinggi pohon tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "8 meter"
            },
            {
              "key": "B",
              "text": "10 meter"
            },
            {
              "key": "C",
              "text": "9 meter"
            },
            {
              "key": "D",
              "text": "7,5 meter"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan perbandingan senilai antara tinggi benda dan panjang bayangannya yang sebangun pada saat yang sama.",
          "bestSolution": "**Diketahui:** Tongkat setinggi $1{,}5\\text{ m}$ memiliki bayangan $2\\text{ m}$; bayangan pohon $12\\text{ m}$ pada saat yang sama.\n\n**Ditanya:** Tinggi pohon.\n\n**Langkah Penyelesaian:**\n1. Tinggi benda sebanding dengan panjang bayangannya pada saat yang sama:\n$$\\frac{\\text{tinggi pohon}}{\\text{tinggi tongkat}} = \\frac{\\text{bayangan pohon}}{\\text{bayangan tongkat}}$$\n2. Substitusikan nilai yang diketahui:\n$$\\frac{T}{1{,}5} = \\frac{12}{2}$$\n3. Hitung perbandingan bayangan $12 : 2 = 6$, lalu kalikan dengan tinggi tongkat:\n$$T = 1{,}5 \\times 6 = 9\\text{ m}$$\n\n**Jawaban:** Tinggi pohon tersebut adalah $9$ meter (Opsi C)."
        },
        {
          "id": "smp7-b5-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Segitiga $ABC$ sebangun dengan segitiga $DEF$. Jika $AB = 6$ cm, $BC = 8$ cm, $AC = 10$ cm, dan sisi terpendek segitiga $DEF$ adalah 9 cm, panjang sisi terpanjang segitiga $DEF$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "12 cm"
            },
            {
              "key": "B",
              "text": "18 cm"
            },
            {
              "key": "C",
              "text": "20 cm"
            },
            {
              "key": "D",
              "text": "15 cm"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan faktor skala dari perbandingan sisi-sisi yang bersesuaian (sisi terpendek), lalu kalikan faktor tersebut dengan panjang sisi terpanjang segitiga pertama.",
          "bestSolution": "**Diketahui:** Segitiga $ABC$ sebangun dengan $DEF$; $AB = 6$ cm, $BC = 8$ cm, $AC = 10$ cm; sisi terpendek $DEF$ adalah 9 cm.\n\n**Ditanya:** Panjang sisi terpanjang segitiga $DEF$.\n\n**Langkah Penyelesaian:**\n1. Pada segitiga $ABC$, sisi terpendek adalah $AB = 6$ cm dan sisi terpanjang adalah $AC = 10$ cm.\n2. Hitung faktor skala dari sisi terpendek yang bersesuaian:\n$$k = \\frac{\\text{sisi terpendek } DEF}{\\text{sisi terpendek } ABC} = \\frac{9}{6} = 1{,}5$$\n3. Kalikan sisi terpanjang $ABC$ dengan faktor skala:\n$$\\text{sisi terpanjang } DEF = 10 \\times 1{,}5 = 15\\text{ cm}$$\n\n**Jawaban:** Panjang sisi terpanjang segitiga $DEF$ adalah $15\\text{ cm}$ (Opsi D)."
        },
        {
          "id": "smp7-b5-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Manakah pasangan bangun datar berikut yang PASTI selalu sebangun?",
          "options": [
            {
              "key": "A",
              "text": "Dua buah persegi panjang"
            },
            {
              "key": "B",
              "text": "Dua buah belah ketupat"
            },
            {
              "key": "C",
              "text": "Dua buah segitiga sama kaki"
            },
            {
              "key": "D",
              "text": "Dua buah persegi"
            }
          ],
          "correctAnswer": "D",
          "hint": "Dua persegi selalu memiliki sudut-sudut $90^\\circ$ dan perbandingan sisi $1 : 1$, sehingga pasti sebangun.",
          "bestSolution": "**Konsep:** Dua bangun dikatakan selalu sebangun jika untuk setiap ukuran, sudut-sudut bersesuaiannya sama besar dan sisi-sisinya sebanding.\n\n**Analisis:** Dua persegi panjang belum tentu sebangun karena perbandingan sisinya bisa berbeda. Dua belah ketupat belum tentu sebangun karena sudutnya bisa berbeda, demikian pula dua segitiga sama kaki. Dua persegi selalu memiliki sudut $90^\\circ$ dan perbandingan sisi $1 : 1$, sehingga pasti sebangun.\n\n**Jawaban:** Pasangan yang pasti selalu sebangun adalah dua buah persegi (Opsi D)."
        },
        {
          "id": "smp7-b5-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah foto ditempelkan pada selembar karton berukuran $40\\text{ cm} \\times 50\\text{ cm}$. Di sebelah kiri, kanan, dan atas foto masih terdapat sisa karton selebar 4 cm. Jika foto dan karton sebangun, lebar sisa karton di bagian bawah foto adalah...",
          "options": [
            {
              "key": "A",
              "text": "5 cm"
            },
            {
              "key": "B",
              "text": "8 cm"
            },
            {
              "key": "C",
              "text": "6 cm"
            },
            {
              "key": "D",
              "text": "4 cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan sifat kesebangunan antara foto dan karton untuk mencari panjang foto terlebih dahulu dengan memperhatikan sisa karton di sisi kiri, kanan, dan atas.",
          "bestSolution": "**Diketahui:** Karton berukuran $40\\text{ cm} \\times 50\\text{ cm}$; foto menempel dengan sisa karton 4 cm di kiri, kanan, dan atas; foto sebangun dengan karton.\n\n**Ditanya:** Lebar sisa karton di bagian bawah foto.\n\n**Langkah Penyelesaian:**\n1. Hitung lebar foto dari lebar karton dikurangi sisa kiri dan kanan:\n$$\\text{lebar foto} = 40 - 4 - 4 = 32\\text{ cm}$$\n2. Hitung tinggi foto menggunakan kesebangunan foto dan karton:\n$$\\frac{\\text{tinggi foto}}{50} = \\frac{32}{40} \\Rightarrow \\text{tinggi foto} = 50 \\times \\frac{32}{40} = 40\\text{ cm}$$\n3. Hitung sisa karton di bagian bawah:\n$$\\text{sisa bawah} = 50 - 4 - 40 = 6\\text{ cm}$$\n\n**Jawaban:** Lebar sisa karton di bagian bawah foto adalah 6 cm (Opsi C)."
        },
        {
          "id": "smp7-b5-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pada segitiga $ABC$, garis $DE$ sejajar dengan sisi $BC$ sehingga $D$ pada $AB$ dan $E$ pada $AC$. Jika $AD = 4$ cm, $DB = 6$ cm, dan $DE = 8$ cm, panjang sisi $BC$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "18 cm"
            },
            {
              "key": "B",
              "text": "16 cm"
            },
            {
              "key": "C",
              "text": "20 cm"
            },
            {
              "key": "D",
              "text": "24 cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan kesebangunan segitiga $ADE$ dan $ABC$ dengan perbandingan sisi yang bersesuaian: $\\frac{DE}{BC} = \\frac{AD}{AB}$.",
          "bestSolution": "**Diketahui:** $DE \\parallel BC$; $AD = 4$ cm, $DB = 6$ cm, dan $DE = 8$ cm.\n\n**Ditanya:** Panjang sisi $BC$.\n\n**Langkah Penyelesaian:**\n1. Hitung panjang $AB$:\n$$AB = AD + DB = 4 + 6 = 10\\text{ cm}$$\n2. Karena $DE \\parallel BC$, segitiga $ADE$ sebangun dengan segitiga $ABC$, sehingga perbandingan sisi bersesuaiannya:\n$$\\frac{DE}{BC} = \\frac{AD}{AB}$$\n3. Substitusikan nilai yang diketahui:\n$$\\frac{8}{BC} = \\frac{4}{10}$$\n4. Kalikan silang untuk mencari $BC$:\n$$4 \\cdot BC = 8 \\times 10 \\Rightarrow BC = \\frac{80}{4} = 20\\text{ cm}$$\n\n**Jawaban:** Panjang sisi $BC$ adalah $20\\text{ cm}$ (Opsi C)."
        },
        {
          "id": "smp7-b5-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Perbandingan keliling dua bangun yang sebangun adalah 2 : 5. Perbandingan luas kedua bangun tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "2 : 5"
            },
            {
              "key": "B",
              "text": "4 : 25"
            },
            {
              "key": "C",
              "text": "8 : 125"
            },
            {
              "key": "D",
              "text": "1 : 4"
            }
          ],
          "correctAnswer": "B",
          "hint": "Perbandingan luas dua bangun yang sebangun sama dengan kuadrat dari perbandingan panjang sisi atau kelilingnya.",
          "bestSolution": "**Diketahui:** Perbandingan keliling dua bangun yang sebangun adalah $2 : 5$.\n\n**Ditanya:** Perbandingan luas kedua bangun.\n\n**Langkah Penyelesaian:**\n1. Pada bangun sebangun, perbandingan keliling sama dengan perbandingan panjang sisi yang bersesuaian, jadi perbandingan sisinya $2 : 5$.\n2. Perbandingan luas sama dengan kuadrat perbandingan panjang sisinya:\n$$\\text{rasio luas} = (2)^2 : (5)^2$$\n3. Hitung kuadrat masing-masing:\n$$\\text{rasio luas} = 4 : 25$$\n\n**Jawaban:** Perbandingan luas kedua bangun adalah $4 : 25$ (Opsi B)."
        },
        {
          "id": "smp7-b5-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Segitiga siku-siku $ABC$ siku-siku di $B$ dengan $AB = 8$ cm dan $BC = 6$ cm. Panjang garis tinggi $BD$ yang ditarik ke sisi miring $AC$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "4,8 cm"
            },
            {
              "key": "B",
              "text": "5,0 cm"
            },
            {
              "key": "C",
              "text": "4,2 cm"
            },
            {
              "key": "D",
              "text": "5,2 cm"
            }
          ],
          "correctAnswer": "A",
          "hint": "Cari dahulu panjang sisi miring segitiga siku-siku dengan menyamakan perbandingan luas atau sifat kesebangunan dua segitiga siku-siku sebangun, lalu hitung garis tingginya.",
          "bestSolution": "**Diketahui:** Segitiga siku-siku di $B$ dengan $AB = 8$ cm dan $BC = 6$ cm; $BD$ adalah garis tinggi ke sisi miring $AC$.\n\n**Ditanya:** Panjang garis tinggi $BD$.\n\n**Langkah Penyelesaian:**\n1. Hitung panjang sisi miring $AC$ dengan teorema Pythagoras:\n$$AC = \\sqrt{AB^2 + BC^2} = \\sqrt{8^2 + 6^2} = \\sqrt{64 + 36} = \\sqrt{100} = 10\\text{ cm}$$\n2. Nyatakan luas segitiga dengan dua cara, yaitu $\\frac{1}{2} \\times AB \\times BC$ dan $\\frac{1}{2} \\times AC \\times BD$:\n$$AB \\times BC = AC \\times BD$$\n3. Substitusikan nilai dan selesaikan untuk $BD$:\n$$8 \\times 6 = 10 \\times BD \\Rightarrow BD = \\frac{48}{10} = 4{,}8\\text{ cm}$$\n\n**Jawaban:** Panjang garis tinggi $BD$ adalah $4{,}8$ cm (Opsi A)."
        },
        {
          "id": "smp7-b5-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dua segitiga sama sisi dengan panjang sisi masing-masing 6 cm dan 9 cm memiliki perbandingan luas sebesar...",
          "options": [
            {
              "key": "A",
              "text": "4 : 9"
            },
            {
              "key": "B",
              "text": "2 : 3"
            },
            {
              "key": "C",
              "text": "16 : 81"
            },
            {
              "key": "D",
              "text": "1 : 2"
            }
          ],
          "correctAnswer": "A",
          "hint": "Sederhanakan perbandingan panjang sisi kedua segitiga tersebut, lalu kuadratkan perbandingan sisinya untuk memperoleh rasio luas.",
          "bestSolution": "**Diketahui:** Dua segitiga sama sisi dengan panjang sisi 6 cm dan 9 cm.\n\n**Ditanya:** Perbandingan luas kedua segitiga.\n\n**Langkah Penyelesaian:**\n1. Sederhanakan perbandingan panjang sisi kedua segitiga:\n$$6 : 9 = 2 : 3$$\n2. Karena kedua segitiga sama sisi, keduanya sebangun. Perbandingan luas sama dengan kuadrat perbandingan sisinya:\n$$\\text{rasio luas} = 2^2 : 3^2$$\n3. Hitung hasilnya:\n$$\\text{rasio luas} = 4 : 9$$\n\n**Jawaban:** Perbandingan luas kedua segitiga adalah $4 : 9$ (Opsi A)."
        },
        {
          "id": "smp7-b5-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Trapesium $ABCD$ dengan $AB \\parallel CD$ memiliki panjang $AB = 18$ cm dan $CD = 6$ cm. Titik $E$ pada $AD$ dan $F$ pada $BC$ sehingga $EF \\parallel AB$. Jika $AE : ED = 2 : 1$, panjang $EF$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "12 cm"
            },
            {
              "key": "B",
              "text": "14 cm"
            },
            {
              "key": "C",
              "text": "8 cm"
            },
            {
              "key": "D",
              "text": "10 cm"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus trapesium atau buat garis bantu sejajar untuk menghitung panjang segmen garis tengah pada trapesium berdasarkan perbandingan sisi yang diketahui.",
          "bestSolution": "**Diketahui:** Trapesium $ABCD$ dengan $AB \\parallel CD$, $AB = 18$ cm, $CD = 6$ cm, $EF \\parallel AB$, dan $AE : ED = 2 : 1$.\n\n**Ditanya:** Panjang $EF$.\n\n**Langkah Penyelesaian:**\n1. Karena $EF$ sejajar kedua sisi sejajar trapesium, panjang $EF$ merupakan rata-rata berbobot dari $AB$ dan $CD$ sesuai perbandingan $AE : ED = 2 : 1$:\n$$EF = \\frac{AE \\cdot CD + ED \\cdot AB}{AE + ED}$$\n2. Substitusikan $AE = 2$, $ED = 1$, $AB = 18$, dan $CD = 6$:\n$$EF = \\frac{2 \\cdot 6 + 1 \\cdot 18}{2 + 1}$$\n3. Hitung pembilang dan penyebut:\n$$EF = \\frac{12 + 18}{3} = \\frac{30}{3} = 10\\text{ cm}$$\n\n**Jawaban:** Panjang $EF$ adalah $10\\text{ cm}$ (Opsi D)."
        },
        {
          "id": "smp7-b5-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah miniatur gedung bertingkat dibuat dengan skala 1 : 200. Jika volume miniatur gedung tersebut adalah 500 cm³, volume sebenarnya dari gedung tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "4.000 m³"
            },
            {
              "key": "B",
              "text": "2.000 m³"
            },
            {
              "key": "C",
              "text": "1.000 m³"
            },
            {
              "key": "D",
              "text": "8.000 m³"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan pangkat tiga dari faktor skala ($k^3$) untuk perbandingan volume bangun ruang sebangun, lalu konversikan satuannya.",
          "bestSolution": "**Diketahui:** Skala miniatur $1 : 200$ dan volume miniatur $500\\text{ cm}^3$.\n\n**Ditanya:** Volume gedung sebenarnya.\n\n**Langkah Penyelesaian:**\n1. Faktor skala panjang $k = 200$, sehingga perbandingan volumenya adalah $k^3$:\n$$k^3 = 200^3 = 8.000.000$$\n2. Kalikan volume miniatur dengan $k^3$:\n$$V_{\\text{sebenarnya}} = 500 \\times 8.000.000 = 4.000.000.000\\text{ cm}^3$$\n3. Konversi ke meter kubik dengan $1\\text{ m}^3 = 1.000.000\\text{ cm}^3$:\n$$V_{\\text{sebenarnya}} = \\frac{4.000.000.000}{1.000.000} = 4.000\\text{ m}^3$$\n\n**Jawaban:** Volume sebenarnya gedung tersebut adalah $4.000\\text{ m}^3$ (Opsi A)."
        },
        {
          "id": "smp7-b5-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pada segitiga siku-siku $ABC$ siku-siku di $A$, ditarik garis tinggi $AD$ tegak lurus $BC$. Jika $BD = 4$ cm dan $CD = 9$ cm, maka panjang garis tinggi $AD$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "5 cm"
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
              "text": "6,5 cm"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan teorema kesebangunan pada segitiga siku-siku (teorema garis tinggi / air mancur): kuadrat garis tinggi sama dengan hasil kali bagian sisi miring yang terbagi.",
          "bestSolution": "**Diketahui:** Segitiga siku-siku di $A$, garis tinggi $AD \\perp BC$, $BD = 4$ cm, dan $CD = 9$ cm.\n\n**Ditanya:** Panjang garis tinggi $AD$.\n\n**Langkah Penyelesaian:**\n1. Pada segitiga siku-siku yang ditarik garis tinggi ke sisi miring berlaku hubungan:\n$$AD^2 = BD \\times CD$$\n2. Substitusikan nilai yang diketahui:\n$$AD^2 = 4 \\times 9 = 36$$\n3. Ambil akar kuadrat untuk mendapatkan panjang $AD$:\n$$AD = \\sqrt{36} = 6\\text{ cm}$$\n\n**Jawaban:** Panjang garis tinggi $AD$ adalah 6 cm (Opsi B)."
        },
        {
          "id": "smp7-b5-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pada segitiga siku-siku $ABC$ siku-siku di $A$, ditarik garis tinggi $AD$ tegak lurus $BC$. Jika $BD = 4$ cm dan $CD = 9$ cm, maka panjang sisi $AB$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "6 cm"
            },
            {
              "key": "B",
              "text": "4\\sqrt{3} cm"
            },
            {
              "key": "C",
              "text": "2\\sqrt{13} cm"
            },
            {
              "key": "D",
              "text": "8 cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan sifat kesebangunan dua segitiga siku-siku yang terbentuk oleh garis tinggi ke sisi miring ($AB^2 = BD \\times BC$).",
          "bestSolution": "**Diketahui:** Segitiga siku-siku di $A$, garis tinggi $AD \\perp BC$, $BD = 4$ cm, dan $CD = 9$ cm.\n\n**Ditanya:** Panjang sisi $AB$.\n\n**Langkah Penyelesaian:**\n1. Hitung panjang sisi miring $BC$:\n$$BC = BD + CD = 4 + 9 = 13\\text{ cm}$$\n2. Pada segitiga siku-siku dengan garis tinggi ke sisi miring berlaku:\n$$AB^2 = BD \\times BC$$\n3. Substitusikan nilai yang diketahui:\n$$AB^2 = 4 \\times 13 = 52$$\n4. Ambil akar kuadrat dan sederhanakan bentuknya:\n$$AB = \\sqrt{52} = \\sqrt{4 \\times 13} = 2\\sqrt{13}\\text{ cm}$$\n\n**Jawaban:** Panjang sisi $AB$ adalah $2\\sqrt{13}$ cm (Opsi C)."
        },
        {
          "id": "smp7-b5-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua tiang berdiri tegak di atas tanah datar dengan tinggi masing-masing 6 meter dan 3 meter. Kawat dihubungkan dari puncak tiang pertama ke kaki tiang kedua, dan sebaliknya. Titik perpotongan kedua kawat berada pada ketinggian...",
          "options": [
            {
              "key": "A",
              "text": "2,5 meter"
            },
            {
              "key": "B",
              "text": "2 meter"
            },
            {
              "key": "C",
              "text": "1,8 meter"
            },
            {
              "key": "D",
              "text": "2,2 meter"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan hubungan kesebangunan pada dua tiang bersilang: $\\frac{1}{h} = \\frac{1}{h_1} + \\frac{1}{h_2}$.",
          "bestSolution": "**Diketahui:** Dua tiang dengan tinggi $h_1 = 6$ meter dan $h_2 = 3$ meter; kawat menghubungkan puncak tiang pertama ke kaki tiang kedua dan sebaliknya.\n\n**Ditanya:** Ketinggian titik perpotongan kedua kawat.\n\n**Langkah Penyelesaian:**\n1. Pada konfigurasi dua tiang bersilang berlaku hubungan kesebangunan:\n$$\\frac{1}{h} = \\frac{1}{h_1} + \\frac{1}{h_2}$$\n2. Substitusikan $h_1 = 6$ dan $h_2 = 3$:\n$$\\frac{1}{h} = \\frac{1}{6} + \\frac{1}{3} = \\frac{1}{6} + \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}$$\n3. Balikkan kedua ruas untuk memperoleh $h$:\n$$h = 2\\text{ meter}$$\n\n**Jawaban:** Titik perpotongan kedua kawat berada pada ketinggian 2 meter (Opsi B)."
        }
      ]
    },
    {
      "id": "smp7-bab6-data-diagram",
      "title": "Bab 6: Data dan Diagram",
      "summary": {
        "overview": "Setiap hari kita disuguhi berbagai bentuk infografis visual di portal berita dan media sosial: diagram sebaran kasus kesehatan, grafik kenaikan harga komoditas pangan, hingga persentase pangsa pasar smartphone global. Manusia memproses informasi visual jauh lebih cepat daripada membaca deretan angka di tabel mentah. Visualisasi data inilah yang dipelajari dalam Data dan Diagram.\n\nStatistika deskriptif dimulai dari kemampuan mengumpulkan data melalui survei atau pencatatan langsung, mengorganisasikannya ke dalam tabel distribusi frekuensi dengan turus (tally), lalu memilih jenis diagram yang paling tepat sesuai tujuan komunikasi data. Diagram Batang sangat cocok untuk membandingkan kategori terpisah, Diagram Garis ideal untuk melihat tren perkembangan seiring waktu berkesinambungan, dan Diagram Lingkaran sangat efektif untuk melihat proporsi pangsa bagian terhadap keseluruhan (100% atau $360^\\circ$).\n\nBab ini menuntun siswa Kelas 7 mengumpulkan dan mengelompokkan data acak, menyajikan data ke dalam Diagram Batang, Diagram Garis, dan Diagram Lingkaran (derajat sudut pusat dan persentase), serta membaca dan menarik kesimpulan logis dari sajian diagram tersebut untuk memecahkan problem nyata.",
        "coreConcepts": [
          "Pengumpulan & Penyajian Data: Data diperoleh melalui wawancara, kuesioner, atau observasi langsung. Data mentah diorganisasikan ke dalam Tabel Frekuensi dengan bantuan turus.",
          "Diagram Batang: Menggunakan persegi panjang tegak atau mendatar dengan lebar sama untuk menampilkan perbandingan frekuensi tiap kategori.",
          "Diagram Garis: Menghubungkan titik-titik koordinat data dengan garis lurus. Digunakan secara khusus untuk menyajikan data yang berkesinambungan menurut urutan waktu (time-series), seperti suhu cuaca per jam atau kurs mata uang harian.",
          "Diagram Lingkaran (Pie Chart): Menampilkan proporsi bagian terhadap keseluruhan dalam sebuah lingkaran:\n- Format Derajat: $\\text{Sudut Pusat} = \\frac{\\text{Frekuensi Kategori}}{\\text{Total Data}} \\times 360^\\circ$\n- Format Persentase: $\\text{Persen} = \\frac{\\text{Frekuensi Kategori}}{\\text{Total Data}} \\times 100\\%$."
        ],
        "workedExamples": [
          {
            "title": "Menghitung Sudut Pusat pada Diagram Lingkaran",
            "problem": "Dari 60 siswa kelas 7, sebanyak 15 siswa memilih ekstrakurikuler basket, 20 siswa memilih futsal, 10 siswa memilih bulu tangkis, dan sisanya memilih seni lukis. Berapakah besar sudut pusat juring untuk ekstrakurikuler seni lukis pada diagram lingkaran?",
            "solution": "Langkah 1: Hitung banyak siswa yang memilih seni lukis:\n$$\\text{Seni Lukis} = 60 - (15 + 20 + 10) = 60 - 45 = 15\\text{ siswa}$$\n\nLangkah 2: Hitung besar sudut pusat juring:\n$$\\text{Besar Sudut} = \\frac{\\text{Banyak Siswa Seni Lukis}}{\\text{Total Siswa}} \\times 360^\\circ$$\n$$\\text{Besar Sudut} = \\frac{15}{60} \\times 360^\\circ = \\frac{1}{4} \\times 360^\\circ = 90^\\circ$$\nBesar sudut pusat juring seni lukis adalah **$90^\\circ$**."
          },
          {
            "title": "Membaca Kuantitas dari Persentase Diagram Lingkaran",
            "problem": "Sebuah diagram lingkaran menyajikan mata pencaharian warga desa. Sebanyak 40% bertani, 25% pedagang, 15% pegawai negeri, dan sisanya buruh pabrik. Jika jumlah seluruh warga desa adalah 1.200 orang, berapakah banyak warga yang bekerja sebagai buruh pabrik?",
            "solution": "Langkah 1: Hitung persentase warga yang bekerja sebagai buruh pabrik:\n$$\\text{Persen Buruh} = 100\\% - (40\\% + 25\\% + 15\\%) = 100\\% - 80\\% = 20\\%$$\n\nLangkah 2: Hitung banyak orang:\n$$\\text{Banyak Warga} = 20\\% \\times 1.200 = \\frac{20}{100} \\times 1.200 = 240\\text{ orang}$$\nBanyak warga yang bekerja sebagai buruh pabrik adalah **240 orang**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Sudut Pusat Juring Lingkaran",
            "formula": "\\alpha = \\frac{f_i}{\\Sigma f} \\times 360^\\circ"
          },
          {
            "label": "Persentase Juring Lingkaran",
            "formula": "P = \\frac{f_i}{\\Sigma f} \\times 100\\%"
          }
        ],
        "misconceptions": [
          "Menghitung sudut juring dengan pengali 100 bukan 360. Pengali 100 digunakan untuk persentase (%), sedangkan pengali 360 digunakan untuk derajat sudut ($^\\circ$).",
          "Menggunakan diagram garis untuk membandingkan kategori kualitatif terpisah (misal: warna favorit), padahal diagram garis khusus untuk data perkembangan waktu."
        ],
        "tutorTip": "Ingat satu lingkaran penuh: Dalam derajat totalnya adalah $360^\\circ$, sedangkan dalam persentase totalnya adalah $100\\%$. Jangan sampai tertukar saat mengalikan rumus!"
      },
      "questions": [
        {
          "id": "smp7-b6-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Sebuah lingkaran penuh pada diagram lingkaran memiliki total sudut pusat sebesar...",
          "options": [
            {
              "key": "A",
              "text": "$360^\\circ$"
            },
            {
              "key": "B",
              "text": "$180^\\circ$"
            },
            {
              "key": "C",
              "text": "$100^\\circ$"
            },
            {
              "key": "D",
              "text": "$90^\\circ$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ingat besar sudut satu putaran penuh pada geometri lingkaran.",
          "bestSolution": "**Konsep:** Diagram lingkaran menyajikan bagian-bagian data sebagai juring-juring dari satu lingkaran penuh. Satu putaran penuh memiliki sudut pusat $360^\\circ$.\n\n**Analisis:** Karena seluruh data digambarkan sebagai satu lingkaran utuh, jumlah sudut pusat semua juringnya sama dengan besar sudut satu putaran penuh, yaitu $360^\\circ$. Besar sudut tiap juring dihitung dari proporsi datanya terhadap keseluruhan, misalnya $\\frac{1}{4} \\times 360^\\circ = 90^\\circ$.\n\n**Jawaban:** Total sudut pusat lingkaran penuh pada diagram lingkaran adalah $360^\\circ$ (Opsi A)."
        },
        {
          "id": "smp7-b6-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Jenis diagram yang paling tepat digunakan untuk menyajikan data suhu tubuh seorang pasien yang diukur setiap jam selama 24 jam adalah...",
          "options": [
            {
              "key": "A",
              "text": "Diagram lingkaran"
            },
            {
              "key": "B",
              "text": "Piktogram"
            },
            {
              "key": "C",
              "text": "Diagram batang bertingkat"
            },
            {
              "key": "D",
              "text": "Diagram garis"
            }
          ],
          "correctAnswer": "D",
          "hint": "Pilih jenis diagram yang paling efektif menampilkan perubahan atau tren kenaikan dan penurunan data dari waktu ke waktu.",
          "bestSolution": "**Konsep:** Diagram garis digunakan untuk menyajikan data yang berubah menurut waktu (data berkala) agar tren naik-turunnya terlihat jelas.\n\n**Analisis:** Data suhu tubuh pasien yang diukur setiap jam selama 24 jam merupakan data waktu berurutan. Diagram garis paling tepat karena menghubungkan titik-titik data sehingga perubahan suhu dari jam ke jam langsung terlihat. Diagram lingkaran dan piktogram lebih cocok untuk perbandingan kategori, sedangkan diagram batang bertingkat kurang menonjolkan tren waktu.\n\n**Jawaban:** Diagram yang paling tepat adalah diagram garis (Opsi D)."
        },
        {
          "id": "smp7-b6-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dalam suatu kelas berisi 40 siswa, sebanyak 10 siswa menyukai mata pelajaran sains. Jika disajikan dalam diagram lingkaran derajat, besar sudut juring untuk siswa yang menyukai sains adalah...",
          "options": [
            {
              "key": "A",
              "text": "$90^\\circ$"
            },
            {
              "key": "B",
              "text": "$45^\\circ$"
            },
            {
              "key": "C",
              "text": "$60^\\circ$"
            },
            {
              "key": "D",
              "text": "$100^\\circ$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Hitung besar sudut juring dengan membagi bagian siswa dengan total siswa, lalu dikalikan dengan total sudut satu lingkaran penuh ($360^\\circ$).",
          "bestSolution": "**Diketahui:** Total siswa 40 orang; siswa yang menyukai sains 10 orang.\n\n**Ditanya:** Besar sudut juring sains pada diagram lingkaran.\n\n**Langkah Penyelesaian:**\n1. Besar sudut juring sebanding dengan banyaknya siswa terhadap seluruh siswa, dengan satu lingkaran penuh $360^\\circ$:\n$$\\text{sudut} = \\frac{\\text{banyak siswa sains}}{\\text{total siswa}} \\times 360^\\circ$$\n2. Substitusikan nilai yang diketahui:\n$$\\text{sudut} = \\frac{10}{40} \\times 360^\\circ$$\n3. Sederhanakan pecahan lalu hitung:\n$$\\text{sudut} = \\frac{1}{4} \\times 360^\\circ = 90^\\circ$$\n\n**Jawaban:** Besar sudut juring untuk siswa yang menyukai sains adalah $90^\\circ$ (Opsi A)."
        },
        {
          "id": "smp7-b6-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Diagram lingkaran menyajikan hobi 200 siswa. Sebanyak $30\\%$ menyukai membaca, $25\\%$ olahraga, $20\\%$ musik, dan sisanya menggambar. Jumlah siswa yang memiliki hobi menggambar adalah...",
          "options": [
            {
              "key": "A",
              "text": "50 orang"
            },
            {
              "key": "B",
              "text": "40 orang"
            },
            {
              "key": "C",
              "text": "60 orang"
            },
            {
              "key": "D",
              "text": "45 orang"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan persentase hobi menggambar terlebih dahulu dengan mengurangkan total persentase dari 100%, lalu kalikan dengan total jumlah siswa.",
          "bestSolution": "**Diketahui:** Total 200 siswa; membaca 30%, olahraga 25%, musik 20%, dan sisanya menggambar.\n\n**Ditanya:** Jumlah siswa yang memiliki hobi menggambar.\n\n**Langkah Penyelesaian:**\n1. Hitung persentase hobi menggambar dengan mengurangkan persentase hobi lain dari 100%:\n$$100\\% - (30\\% + 25\\% + 20\\%) = 100\\% - 75\\% = 25\\%$$\n2. Hitung jumlah siswanya dengan mengalikan persentase dengan total siswa:\n$$\\text{jumlah} = 25\\% \\times 200 = \\frac{25}{100} \\times 200 = 50\\text{ orang}$$\n\n**Jawaban:** Jumlah siswa yang memiliki hobi menggambar adalah 50 orang (Opsi A)."
        },
        {
          "id": "smp7-b6-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Diagram lingkaran menyajikan data dalam bentuk juring lingkaran. Jumlah seluruh persentase dari juring-juring lingkaran adalah...",
          "options": [
            {
              "key": "A",
              "text": "360%"
            },
            {
              "key": "B",
              "text": "180%"
            },
            {
              "key": "C",
              "text": "90%"
            },
            {
              "key": "D",
              "text": "100%"
            }
          ],
          "correctAnswer": "D",
          "hint": "Satu lingkaran penuh menyatakan keseluruhan data (satu kesatuan utuh dalam satuan persen).",
          "bestSolution": "**Konsep:** Diagram lingkaran memakai persentase atau derajat untuk menunjukkan bagian dari keseluruhan data. Keseluruhan data dinyatakan sebagai satu lingkaran penuh.\n\n**Analisis:** Karena setiap juring mewakili sebagian data dan seluruh juring bersama-sama membentuk satu kesatuan utuh, jumlah persentase semua juring harus sama dengan 100%. Angka 360% keliru karena 360 merupakan besar sudut dalam derajat, bukan persentase.\n\n**Jawaban:** Jumlah seluruh persentase juring-juring lingkaran adalah 100% (Opsi D)."
        },
        {
          "id": "smp7-b6-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Data nilai ulangan matematika 10 siswa: 6, 7, 8, 8, 7, 9, 8, 7, 8, 10. Modus dari data tersebut adalah...",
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
              "text": "9"
            },
            {
              "key": "D",
              "text": "8,5"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan nilai yang memiliki frekuensi kemunculan terbanyak dalam kumpulan data tersebut.",
          "bestSolution": "**Diketahui:** Data nilai 6, 7, 8, 8, 7, 9, 8, 7, 8, 10.\n\n**Ditanya:** Modus data.\n\n**Langkah Penyelesaian:**\n1. Hitung frekuensi kemunculan setiap nilai:\n- Nilai 6 muncul 1 kali\n- Nilai 7 muncul 3 kali\n- Nilai 8 muncul 4 kali\n- Nilai 9 muncul 1 kali\n- Nilai 10 muncul 1 kali\n2. Modus adalah nilai dengan frekuensi kemunculan terbanyak, yaitu nilai 8 yang muncul 4 kali.\n\n**Jawaban:** Modus dari data tersebut adalah 8 (Opsi B)."
        },
        {
          "id": "smp7-b6-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Median dari data: 5, 8, 7, 9, 6, 8, 7, 6, 9 adalah...",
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
              "text": "8"
            },
            {
              "key": "D",
              "text": "6,5"
            }
          ],
          "correctAnswer": "B",
          "hint": "Urutkan data terlebih dahulu dari yang terkecil hingga terbesar, lalu tentukan nilai yang berada tepat di tengah.",
          "bestSolution": "**Diketahui:** Data 5, 8, 7, 9, 6, 8, 7, 6, 9.\n\n**Ditanya:** Median data.\n\n**Langkah Penyelesaian:**\n1. Urutkan data dari terkecil sampai terbesar:\n$$5, 6, 6, 7, 7, 8, 8, 9, 9$$\n2. Banyak data $n = 9$ (ganjil), sehingga median adalah data ke-$\\frac{9 + 1}{2} = 5$.\n3. Data ke-5 pada data terurut adalah 7.\n\n**Jawaban:** Median dari data tersebut adalah 7 (Opsi B)."
        },
        {
          "id": "smp7-b6-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Rata-rata (mean) dari data 12, 15, 18, 20, 25 adalah...",
          "options": [
            {
              "key": "A",
              "text": "18"
            },
            {
              "key": "B",
              "text": "17"
            },
            {
              "key": "C",
              "text": "19"
            },
            {
              "key": "D",
              "text": "16"
            }
          ],
          "correctAnswer": "A",
          "hint": "Jumlahkan seluruh nilai data yang ada, kemudian bagi hasilnya dengan banyaknya data tersebut.",
          "bestSolution": "**Diketahui:** Data 12, 15, 18, 20, 25.\n\n**Ditanya:** Rata-rata (mean) data.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus rata-rata:\n$$\\bar{x} = \\frac{\\text{jumlah seluruh data}}{\\text{banyak data}}$$\n2. Jumlahkan seluruh nilai data:\n$$12 + 15 + 18 + 20 + 25 = 90$$\n3. Banyak data $n = 5$, lalu bagi jumlah dengan banyak data:\n$$\\bar{x} = \\frac{90}{5} = 18$$\n\n**Jawaban:** Rata-rata dari data tersebut adalah 18 (Opsi A)."
        },
        {
          "id": "smp7-b6-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pada diagram lingkaran hobi siswa, juring sepak bola membentuk sudut pusat $108^\\circ$. Berapa persen siswa yang gemar sepak bola?",
          "options": [
            {
              "key": "A",
              "text": "25%"
            },
            {
              "key": "B",
              "text": "35%"
            },
            {
              "key": "C",
              "text": "30%"
            },
            {
              "key": "D",
              "text": "20%"
            }
          ],
          "correctAnswer": "C",
          "hint": "Bagi besar sudut pusat juring dengan total sudut satu lingkaran penuh ($360^\\circ$), lalu kalikan dengan $100\\%$.",
          "bestSolution": "**Diketahui:** Sudut pusat juring sepak bola $108^\\circ$; satu lingkaran penuh $360^\\circ$.\n\n**Ditanya:** Persentase siswa yang gemar sepak bola.\n\n**Langkah Penyelesaian:**\n1. Persentase juring sama dengan perbandingan sudut pusatnya terhadap $360^\\circ$ dikalikan 100%:\n$$\\text{persentase} = \\frac{\\text{sudut pusat}}{360^\\circ} \\times 100\\%$$\n2. Substitusikan sudut pusat $108^\\circ$:\n$$\\text{persentase} = \\frac{108}{360} \\times 100\\%$$\n3. Sederhanakan lalu hitung:\n$$\\frac{108}{360} = \\frac{3}{10} = 0{,}3 \\Rightarrow 0{,}3 \\times 100\\% = 30\\%$$\n\n**Jawaban:** Siswa yang gemar sepak bola sebanyak 30% (Opsi C)."
        },
        {
          "id": "smp7-b6-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jangkauan (range) dari kumpulan data: 34, 45, 28, 56, 39, 62, 31 adalah...",
          "options": [
            {
              "key": "A",
              "text": "30"
            },
            {
              "key": "B",
              "text": "38"
            },
            {
              "key": "C",
              "text": "28"
            },
            {
              "key": "D",
              "text": "34"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kurangi nilai maksimum dengan nilai minimum dari kumpulan data tersebut.",
          "bestSolution": "**Diketahui:** Data 34, 45, 28, 56, 39, 62, 31.\n\n**Ditanya:** Jangkauan (range) data.\n\n**Langkah Penyelesaian:**\n1. Tentukan nilai maksimum dan minimum data:\n$$\\text{nilai maksimum} = 62, \\quad \\text{nilai minimum} = 28$$\n2. Gunakan rumus jangkauan:\n$$R = X_{\\text{maks}} - X_{\\text{min}}$$\n3. Substitusikan nilai dan hitung:\n$$R = 62 - 28 = 34$$\n\n**Jawaban:** Jangkauan data tersebut adalah 34 (Opsi D)."
        },
        {
          "id": "smp7-b6-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai rata-rata ulangan matematika 29 siswa adalah 76. Jika nilai seorang siswa susulan digabungkan, nilai rata-ratanya menjadi 76,5. Nilai siswa susulan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "89"
            },
            {
              "key": "B",
              "text": "93"
            },
            {
              "key": "C",
              "text": "88"
            },
            {
              "key": "D",
              "text": "91"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung selisih antara total nilai seluruh siswa setelah digabung dengan total nilai kelompok semula.",
          "bestSolution": "**Diketahui:** Rata-rata 29 siswa adalah 76; setelah 1 siswa susulan digabungkan, rata-rata 30 siswa menjadi 76,5.\n\n**Ditanya:** Nilai siswa susulan.\n\n**Langkah Penyelesaian:**\n1. Hitung total nilai 29 siswa:\n$$29 \\times 76 = 2.204$$\n2. Hitung total nilai 30 siswa setelah digabung:\n$$30 \\times 76{,}5 = 2.295$$\n3. Selisih kedua total merupakan nilai siswa susulan:\n$$x = 2.295 - 2.204 = 91$$\n\n**Jawaban:** Nilai siswa susulan tersebut adalah 91 (Opsi D)."
        },
        {
          "id": "smp7-b6-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dalam suatu kelas terdapat 16 siswa perempuan dengan rata-rata tinggi badan 155 cm, dan 14 siswa laki-laki dengan rata-rata 165 cm. Rata-rata tinggi badan seluruh siswa di kelas tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "160,00 cm"
            },
            {
              "key": "B",
              "text": "159,67 cm"
            },
            {
              "key": "C",
              "text": "158,50 cm"
            },
            {
              "key": "D",
              "text": "161,20 cm"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung jumlah total tinggi badan seluruh siswa dibagi dengan total keseluruhan jumlah siswa.",
          "bestSolution": "**Diketahui:** 16 siswa perempuan rata-rata $155$ cm; 14 siswa laki-laki rata-rata $165$ cm.\n\n**Ditanya:** Rata-rata tinggi badan seluruh siswa.\n\n**Langkah Penyelesaian:**\n1. Hitung total tinggi badan siswa perempuan:\n$$16 \\times 155 = 2.480\\text{ cm}$$\n2. Hitung total tinggi badan siswa laki-laki:\n$$14 \\times 165 = 2.310\\text{ cm}$$\n3. Jumlahkan total tinggi dan bagi dengan total banyak siswa $16 + 14 = 30$:\n$$\\bar{x} = \\frac{2.480 + 2.310}{30} = \\frac{4.790}{30} \\approx 159{,}67\\text{ cm}$$\n\n**Jawaban:** Rata-rata tinggi badan seluruh siswa adalah $159{,}67$ cm (Opsi B)."
        },
        {
          "id": "smp7-b6-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diagram garis paling tepat digunakan untuk menyajikan...",
          "options": [
            {
              "key": "A",
              "text": "Data persentase pemilih pemilu"
            },
            {
              "key": "B",
              "text": "Data perbandingan kategori tanpa urutan waktu"
            },
            {
              "key": "C",
              "text": "Data berkala yang menunjukkan perkembangan dari waktu ke waktu"
            },
            {
              "key": "D",
              "text": "Data frekuensi nilai tunggal"
            }
          ],
          "correctAnswer": "C",
          "hint": "Diagram garis digunakan untuk data kontinu yang berkembang secara kronologis (waktu).",
          "bestSolution": "**Konsep:** Diagram garis paling sesuai untuk menyajikan data yang dikumpulkan secara berkala dan menunjukkan perubahan atau perkembangan dari waktu ke waktu.\n\n**Analisis:** Dengan menghubungkan titik-titik data berurutan, diagram garis memperlihatkan naik turunnya nilai secara jelas. Data persentase pemilih lebih cocok dengan diagram lingkaran, sedangkan data perbandingan kategori tanpa urutan waktu lebih cocok dengan diagram batang. Jadi diagram garis digunakan untuk data berkala yang menunjukkan perkembangan dari waktu ke waktu.\n\n**Jawaban:** Diagram garis paling tepat untuk data berkala yang menunjukkan perkembangan dari waktu ke waktu (Opsi C)."
        },
        {
          "id": "smp7-b6-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Data nilai ujian: 60 (4 siswa), 70 (8 siswa), 80 (12 siswa), 90 (6 siswa). Rata-rata nilai ujian tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "75,00"
            },
            {
              "key": "B",
              "text": "76,67"
            },
            {
              "key": "C",
              "text": "78,00"
            },
            {
              "key": "D",
              "text": "77,50"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kalikan setiap nilai dengan frekuensinya, jumlahkan semuanya, lalu bagi dengan jumlah total siswa.",
          "bestSolution": "**Diketahui:** Nilai 60 untuk 4 siswa, 70 untuk 8 siswa, 80 untuk 12 siswa, dan 90 untuk 6 siswa.\n\n**Ditanya:** Rata-rata nilai ujian.\n\n**Langkah Penyelesaian:**\n1. Hitung jumlah nilai dengan mengalikan setiap nilai dengan frekuensinya:\n$$60 \\times 4 = 240, \\quad 70 \\times 8 = 560$$\n$$80 \\times 12 = 960, \\quad 90 \\times 6 = 540$$\n2. Jumlahkan seluruh hasil perkalian:\n$$240 + 560 + 960 + 540 = 2.300$$\n3. Hitung total siswa $4 + 8 + 12 + 6 = 30$, lalu bagi:\n$$\\bar{x} = \\frac{2.300}{30} \\approx 76{,}67$$\n\n**Jawaban:** Rata-rata nilai ujian tersebut adalah $76{,}67$ (Opsi B)."
        },
        {
          "id": "smp7-b6-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Kuartil bawah ($Q_1$) dari data terurut: 3, 4, 4, 5, 6, 7, 8, 8, 9 adalah...",
          "options": [
            {
              "key": "A",
              "text": "4,5"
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
              "text": "3,5"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tentukan median keseluruhan data untuk membagi data menjadi dua bagian, lalu cari median dari bagian bawah.",
          "bestSolution": "**Diketahui:** Data terurut 3, 4, 4, 5, 6, 7, 8, 8, 9.\n\n**Ditanya:** Kuartil bawah ($Q_1$).\n\n**Langkah Penyelesaian:**\n1. Banyak data $n = 9$ (ganjil). Median data adalah data ke-5, yaitu 6, yang membagi data menjadi dua bagian.\n2. Bagian bawah (sebelum median) terdiri atas 3, 4, 4, 5 (4 data).\n3. Kuartil bawah adalah median dari bagian bawah:\n$$Q_1 = \\frac{4 + 4}{2} = 4$$\n\n**Jawaban:** Kuartil bawah data tersebut adalah 4 (Opsi C)."
        },
        {
          "id": "smp7-b6-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Rata-rata 5 bilangan asli berurutan adalah 18. Hasil kali bilangan terkecil dan terbesar dari kelima bilangan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "315"
            },
            {
              "key": "B",
              "text": "324"
            },
            {
              "key": "C",
              "text": "320"
            },
            {
              "key": "D",
              "text": "308"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan sifat rata-rata bilangan asli berurutan untuk menemukan bilangan tengah dan bilangan-bilangan lainnya.",
          "bestSolution": "**Diketahui:** Rata-rata 5 bilangan asli berurutan adalah 18.\n\n**Ditanya:** Hasil kali bilangan terkecil dan terbesar.\n\n**Langkah Penyelesaian:**\n1. Misalkan bilangan terkecil $a$, maka kelima bilangan berurutan adalah $a, a+1, a+2, a+3, a+4$. Rata-ratanya sama dengan bilangan tengah, yaitu $a + 2$.\n2. Karena rata-ratanya 18, bilangan tengahnya 18, sehingga bilangan-bilangannya:\n$$16, 17, 18, 19, 20$$\n3. Bilangan terkecil 16 dan terbesar 20, hasil kalinya:\n$$16 \\times 20 = 320$$\n\n**Jawaban:** Hasil kali bilangan terkecil dan terbesar adalah 320 (Opsi C)."
        },
        {
          "id": "smp7-b6-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Kuartil atas ($Q_3$) dan jangkauan interkuartil ($QR$) dari data: 2, 4, 5, 6, 7, 8, 9, 10, 12 berturut-turut adalah...",
          "options": [
            {
              "key": "A",
              "text": "Q3 = 10 dan QR = 5"
            },
            {
              "key": "B",
              "text": "Q3 = 9,5 dan QR = 5"
            },
            {
              "key": "C",
              "text": "Q3 = 9 dan QR = 4,5"
            },
            {
              "key": "D",
              "text": "Q3 = 9,5 dan QR = 4,5"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan kuartil bawah dan kuartil atas dari data terurut, lalu hitung selisih keduanya untuk mendapatkan jangkauan interkuartil.",
          "bestSolution": "**Diketahui:** Data terurut 2, 4, 5, 6, 7, 8, 9, 10, 12.\n\n**Ditanya:** Kuartil atas ($Q_3$) dan jangkauan interkuartil ($QR$).\n\n**Langkah Penyelesaian:**\n1. Banyak data $n = 9$; median adalah data ke-5, yaitu 7.\n2. Bagian bawah: 2, 4, 5, 6, sehingga $Q_1 = \\frac{4 + 5}{2} = 4{,}5$.\n3. Bagian atas: 8, 9, 10, 12, sehingga $Q_3 = \\frac{9 + 10}{2} = 9{,}5$.\n4. Jangkauan interkuartil adalah selisih $Q_3$ dan $Q_1$:\n$$QR = Q_3 - Q_1 = 9{,}5 - 4{,}5 = 5$$\n\n**Jawaban:** $Q_3 = 9{,}5$ dan $QR = 5$ (Opsi B)."
        },
        {
          "id": "smp7-b6-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Suatu kelompok belajar memiliki 8 siswa dengan rata-rata nilai 75. Jika nilai tertinggi dikeluarkan, rata-ratanya menjadi 73. Jika nilai terendah dikeluarkan dari 8 siswa mula-mula, rata-ratanya menjadi 77. Selisih nilai tertinggi dan terendah adalah...",
          "options": [
            {
              "key": "A",
              "text": "24"
            },
            {
              "key": "B",
              "text": "30"
            },
            {
              "key": "C",
              "text": "28"
            },
            {
              "key": "D",
              "text": "26"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan selisih total nilai setelah nilai ekstrem dikeluarkan untuk menentukan nilai tertinggi dan terendah.",
          "bestSolution": "**Diketahui:** 8 siswa rata-rata 75; jika nilai tertinggi dikeluarkan rata-rata 7 siswa menjadi 73; jika nilai terendah dikeluarkan rata-rata 7 siswa menjadi 77.\n\n**Ditanya:** Selisih nilai tertinggi dan terendah.\n\n**Langkah Penyelesaian:**\n1. Total nilai 8 siswa:\n$$8 \\times 75 = 600$$\n2. Nilai tertinggi adalah selisih total 8 siswa dengan total 7 siswa setelah nilai tertinggi dikeluarkan:\n$$X_{\\text{maks}} = 600 - (7 \\times 73) = 600 - 511 = 89$$\n3. Nilai terendah adalah selisih total 8 siswa dengan total 7 siswa setelah nilai terendah dikeluarkan:\n$$X_{\\text{min}} = 600 - (7 \\times 77) = 600 - 539 = 61$$\n4. Selisih nilai tertinggi dan terendah:\n$$X_{\\text{maks}} - X_{\\text{min}} = 89 - 61 = 28$$\n\n**Jawaban:** Selisih nilai tertinggi dan terendah adalah 28 (Opsi C)."
        },
        {
          "id": "smp7-b6-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Data pendapatan harian pedagang (dalam ratusan ribu rupiah): 4, 5, 6, 7, 8, 9, 10. Jika setiap pendapatan dinaikkan 20% kemudian ditambah 1 ratus ribu rupiah, perubahan nilai rata-rata dan simpangan kuartil adalah...",
          "options": [
            {
              "key": "A",
              "text": "Keduanya tetap sama"
            },
            {
              "key": "B",
              "text": "Rata-rata tetap tetapi simpangan kuartil bertambah"
            },
            {
              "key": "C",
              "text": "Keduanya hanya bertambah 1"
            },
            {
              "key": "D",
              "text": "Rata-rata bertambah dan simpangan kuartil bertambah 20%"
            }
          ],
          "correctAnswer": "D",
          "hint": "Pada perubahan data linear $Y = aX + b$, mean ikut dikali $a$ dan ditambah $b$, sedangkan ukuran penyebaran hanya dipengaruhi faktor pengali $|a|$.",
          "bestSolution": "**Diketahui:** Data pendapatan 4, 5, 6, 7, 8, 9, 10 (ratusan ribu rupiah); setiap data dinaikkan 20% kemudian ditambah 1, sehingga terbentuk $Y = 1{,}2X + 1$.\n\n**Ditanya:** Perubahan rata-rata dan simpangan kuartil.\n\n**Langkah Penyelesaian:**\n1. Rata-rata data mula-mula:\n$$\\bar{X} = \\frac{4+5+6+7+8+9+10}{7} = \\frac{49}{7} = 7$$\n2. Rata-rata data baru mengikuti $Y = 1{,}2X + 1$:\n$$\\bar{Y} = 1{,}2(7) + 1 = 8{,}4 + 1 = 9{,}4$$\nJadi rata-rata bertambah dari 7 menjadi 9,4.\n3. Kuartil data mula-mula adalah $Q_1 = 5$ dan $Q_3 = 9$, sehingga simpangan kuartil $= \\frac{9 - 5}{2} = 2$.\n4. Pada data baru, $Q_1' = 1{,}2(5) + 1 = 7$ dan $Q_3' = 1{,}2(9) + 1 = 11{,}8$, sehingga simpangan kuartil baru:\n$$\\frac{11{,}8 - 7}{2} = 2{,}4 = 1{,}2 \\times 2$$\nSimpangan kuartil bertambah 20%.\n\n**Jawaban:** Rata-rata bertambah dan simpangan kuartil bertambah 20% (Opsi D)."
        },
        {
          "id": "smp7-b6-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Diagram batang ganda paling sesuai dimanfaatkan untuk...",
          "options": [
            {
              "key": "A",
              "text": "Membandingkan dua kelompok data berbeda pada kategori waktu atau aspek yang sama"
            },
            {
              "key": "B",
              "text": "Menyajikan data kontinu tunggal"
            },
            {
              "key": "C",
              "text": "Menghitung luas daerah di bawah kurva"
            },
            {
              "key": "D",
              "text": "Menggantikan diagram lingkaran tunggal"
            }
          ],
          "correctAnswer": "A",
          "hint": "Diagram batang ganda menyandingkan dua kelompok data untuk perbandingan langsung.",
          "bestSolution": "**Konsep:** Diagram batang ganda menampilkan dua kelompok data berdampingan pada kategori yang sama sehingga perbandingannya mudah dilihat.\n\n**Analisis:** Dengan menempatkan dua batang berbeda warna atau pola untuk setiap kategori, diagram batang ganda memudahkan pembandingan langsung antara dua kelompok data, misalnya jumlah siswa laki-laki dan perempuan per kelas. Diagram ini tidak dipakai untuk data kontinu tunggal, luas daerah di bawah kurva, atau menggantikan diagram lingkaran tunggal.\n\n**Jawaban:** Diagram batang ganda paling sesuai untuk membandingkan dua kelompok data berbeda pada kategori waktu atau aspek yang sama (Opsi A)."
        }
      ]
    }
  ]
};
