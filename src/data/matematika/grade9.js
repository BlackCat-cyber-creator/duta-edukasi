/**
 * Data Kurikulum Kelas 9 SMP (Fase D)
 * 4 Bab Resmi Sesuai Buku Siswa Matematika
 */

export const grade9Data = {
  "grade": 9,
  "level": "SMP",
  "phase": "Fase D",
  "description": "Sistem Persamaan Linear Dua Variabel (SPLDV), Bangun Ruang Sisi Datar & Lengkung, Transformasi Geometri, serta Peluang dan Sampel",
  "chapters": [
    {
      "id": "smp9-bab1-spldv",
      "title": "Bab 1: Sistem Persamaan Linear Dua Variabel",
      "summary": {
        "overview": "Dalam transaksi jual beli, pengelolaan usaha kecil, dan rekayasa sains, kita sering kali dihadapkan pada situasi di mana dua besaran yang berbeda nilainya tidak diketahui secara langsung, tetapi hubungan antarkeduanya saling terikat secara serentak. Sebagai contoh, di kantin sekolah dua orang siswa membeli kombinasi mangkok bakso dan gelas es teh: siswa pertama membayar Rp36.000,00 untuk 2 mangkok bakso dan 3 gelas es teh, sedangkan siswa kedua membayar Rp40.000,00 untuk 3 mangkok bakso dan 1 gelas es teh. Berapakah harga satuan satu mangkok bakso dan satu gelas es teh?\n\nMasalah transaksi ganda tersebut tidak dapat diselesaikan hanya dengan menebak-nebak angka secara acak. Matematikawan memodelkannya ke dalam bentuk Sistem Persamaan Linear Dua Variabel (SPLDV), di mana setiap transaksi dinyatakan sebagai persamaan garis lurus $ax + by = c$ pada bidang koordinat Cartesius. Solusi bersama dari kedua persamaan tersebut merupakan titik koordinat $(x, y)$ di mana kedua garis saling berpotongan.\n\nBab ini membimbing siswa Kelas 9 memahami representasi aljabar dan grafis SPLDV, menguasai empat metode penyelesaian baku: Metode Grafik, Metode Substitusi, Metode Eliminasi, dan Metode Gabungan (Campuran), serta menerapkannya dalam memecahkan masalah kontekstual dunia nyata seperti keliling dan luas lahan, tarif parkir kendaraan bermotor, hingga perhitungan selisih usia.",
        "coreConcepts": [
          "Bentuk Umum PLDV dan SPLDV: Persamaan linear dua variabel memiliki bentuk $ax + by = c$ dengan $a, b \\neq 0$. SPLDV adalah kumpulan dua atau lebih PLDV yang memiliki pasangan variabel yang sama dan saling terikat: $\\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases}$.",
          "Metode Grafik: Menggambar garis kedua persamaan pada bidang koordinat Cartesius. Titik potong $(x, y)$ kedua garis adalah solusi tunggal sistem. Jika kedua garis sejajar, sistem tidak memiliki solusi; jika kedua garis berimpit, sistem memiliki tak terhingga solusi.",
          "Metode Substitusi: Menyatakan salah satu variabel dalam bentuk variabel lain pada persamaan pertama (misal $y = \\frac{c_1 - a_1 x}{b_1}$), kemudian mensubstitusikannya ke dalam persamaan kedua.",
          "Metode Eliminasi: Menyamakan koefisien salah satu variabel melalui perkalian dengan bilangan pengali yang sesuai, kemudian mengurangkan atau menjumlahkan kedua persamaan untuk mengeliminasi variabel tersebut.",
          "Metode Gabungan (Campuran): Mengeliminasi satu variabel terlebih dahulu untuk memperoleh nilai variabel pertama, lalu mensubstitusikan nilai tersebut ke salah satu persamaan asal untuk memperoleh nilai variabel kedua. Metode ini merupakan teknik paling cepat dan efisien."
        ],
        "workedExamples": [
          {
            "title": "Penyelesaian SPLDV Transaksi Pembelian Buku dan Pensil",
            "problem": "Di sebuah koperasi siswa, harga 2 buku tulis dan 3 pensil adalah Rp19.000,00, sedangkan harga 3 buku tulis dan 1 pensil adalah Rp18.000,00. Tentukan harga 1 buku tulis dan harga 1 pensil.",
            "solution": "Langkah 1: Misalkan harga 1 buku tulis $= x$ dan harga 1 pensil $= y$.\nSusun model matematika:\n$$\\begin{cases} 2x + 3y = 19.000 \\quad \\text{--- (1)} \\\\ 3x + y = 18.000 \\quad \\text{--- (2)} \\end{cases}$$\n\nLangkah 2: Gunakan metode eliminasi variabel $y$. Kalikan persamaan (2) dengan 3:\n$$2x + 3y = 19.000$$\n$$9x + 3y = 54.000$$\n\nLangkah 3: Kurangkan persamaan kedua dengan persamaan pertama:\n$$(9x + 3y) - (2x + 3y) = 54.000 - 19.000$$\n$$7x = 35.000 \\implies x = 5.000$$\n\nLangkah 4: Substitusikan nilai $x = 5.000$ ke persamaan (2):\n$$3(5.000) + y = 18.000$$\n$$15.000 + y = 18.000 \\implies y = 18.000 - 15.000 = 3.000$$\nJadi, harga 1 buku tulis adalah **Rp5.000,00** dan harga 1 pensil adalah **Rp3.000,00**."
          },
          {
            "title": "Menentukan Ukuran dan Luas Lahan Persegi Panjang",
            "problem": "Keliling sebuah kebun sayur berbentuk persegi panjang adalah 48 meter. Jika panjang kebun 6 meter lebih dari lebarnya, hitunglah luas kebun sayur tersebut.",
            "solution": "Langkah 1: Misalkan panjang $= p$ dan lebar $= l$.\nHubungan keliling: $2(p + l) = 48 \\implies p + l = 24$.\nHubungan selisih panjang dan lebar: $p - l = 6$.\n\nLangkah 2: Selesaikan sistem persamaan dengan metode eliminasi-substitusi:\n$$\\begin{cases} p + l = 24 \\\\ p - l = 6 \\end{cases}$$\nJumlahkan kedua persamaan:\n$$2p = 30 \\implies p = 15\\text{ meter}$$\n\nLangkah 3: Hitung nilai lebar $l$:\n$$15 + l = 24 \\implies l = 24 - 15 = 9\\text{ meter}$$\n\nLangkah 4: Hitung luas kebun sayur:\n$$\\text{Luas} = p \\times l = 15 \\times 9 = 135\\text{ m}^2$$\nJadi, luas kebun sayur tersebut adalah **$135\\text{ m}^2$**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Bentuk Umum SPLDV",
            "formula": "\\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases}"
          },
          {
            "label": "Syarat Tepat Satu Penyelesaian",
            "formula": "\\frac{a_1}{a_2} \\neq \\frac{b_1}{b_2}"
          },
          {
            "label": "Model Persegi Panjang",
            "formula": "K = 2(p + l) \\quad \\text{dan} \\quad L = p \\times l"
          }
        ],
        "misconceptions": [
          "Lupa mengalikan suku konstanta ($c$) saat melakukan perkalian baris untuk menyamakan koefisien variabel.",
          "Salah menentukan tanda operasi eliminasi: jika tanda koefisien sama (keduanya positif atau keduanya negatif), gunakan operasi pengurangan ($-$). Jika berlawanan tanda, gunakan operasi penjumlahan ($+$)."
        ],
        "tutorTip": "Gunakan metode campuran: eliminasi terlebih dahulu variabel yang memiliki koefisien 1 atau paling mudah disamakan angkanya, lalu substitusikan hasilnya ke persamaan paling sederhana!"
      },
      "questions": [
        {
          "id": "smp9-b1-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Himpunan penyelesaian dari sistem persamaan $x + y = 10$ dan $x - y = 4$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(6, 4)$"
            },
            {
              "key": "B",
              "text": "$(8, 2)$"
            },
            {
              "key": "C",
              "text": "$(7, 3)$"
            },
            {
              "key": "D",
              "text": "$(5, 5)$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Jumlahkan kedua persamaan untuk mengeliminasi $y$: $(x + y) + (x - y) = 10 + 4$.",
          "bestSolution": "**Diketahui:**\n- Persamaan pertama: $x + y = 10$\n- Persamaan kedua: $x - y = 4$\n\n**Ditanya:** Himpunan penyelesaian $(x, y)$ dari sistem persamaan tersebut.\n\n**Langkah Penyelesaian:**\n1. Eliminasi variabel $y$ dengan menjumlahkan kedua persamaan karena koefisien $y$ berlawanan tanda:\n$$(x + y) + (x - y) = 10 + 4$$\n$$2x = 14$$\n$$x = \\frac{14}{2} = 7$$\n2. Substitusikan $x = 7$ ke persamaan pertama $x + y = 10$:\n$$7 + y = 10$$\n$$y = 10 - 7 = 3$$\n3. Periksa ke persamaan kedua: $7 - 3 = 4$, sesuai dengan ruas kanan. Jadi pasangan yang memenuhi adalah $(7, 3)$.\n\n**Jawaban:** Himpunan penyelesaiannya adalah $(7, 3)$ (Opsi C).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Model Pita Komparasi SPLDV",
              "caption": "*Model gabungan dan selisih panjang",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "x",
                      "width": 130,
                      "color": "blue"
                    },
                    {
                      "label": "y",
                      "width": 65,
                      "color": "green"
                    }
                  ],
                  "totalLabel": "10"
                },
                {
                  "segments": [
                    {
                      "label": "x",
                      "width": 130,
                      "color": "blue"
                    }
                  ],
                  "note": "panjang x lebih panjang 4 dari y"
                }
              ],
              "target": "( ? , ? )",
              "targetLabel": "Nilai (x, y)"
            }
          }
        },
        {
          "id": "smp9-b1-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Jika $2x + y = 13$ dan $x = 4$, maka nilai dari $y$ adalah...",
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
          "hint": "Substitusikan nilai $x = 4$ langsung ke dalam persamaan: $2(4) + y = 13$.",
          "bestSolution": "**Diketahui:**\n- Persamaan: $2x + y = 13$\n- Nilai $x = 4$\n\n**Ditanya:** Nilai $y$ yang memenuhi persamaan.\n\n**Langkah Penyelesaian:**\n1. Substitusikan $x = 4$ ke persamaan $2x + y = 13$:\n$$2(4) + y = 13$$\n$$8 + y = 13$$\n2. Kurangi kedua ruas dengan $8$ untuk memperoleh nilai $y$:\n$$y = 13 - 8 = 5$$\n3. Pemeriksaan: $2(4) + 5 = 8 + 5 = 13$, sehingga nilai $y$ benar.\n\n**Jawaban:** Nilai $y$ adalah $5$ (Opsi A).",
          "visual": {
            "type": "balance-scale",
            "props": {
              "title": "Model Timbangan Persamaan Linear",
              "caption": "*Jika x = 4, berapakah beban nilai y agar neraca seimbang?",
              "leftItems": [
                {
                  "type": "box",
                  "label": "x",
                  "count": 1
                },
                {
                  "type": "box",
                  "label": "x",
                  "count": 1
                },
                {
                  "type": "box",
                  "label": "y",
                  "count": 1
                }
              ],
              "rightItems": [
                {
                  "val": "13"
                }
              ]
            }
          }
        },
        {
          "id": "smp9-b1-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Keliling sebuah persegi panjang adalah 40 cm. Jika panjangnya 4 cm lebih dari lebarnya, maka luas persegi panjang tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "$100\\text{ cm}^2$"
            },
            {
              "key": "B",
              "text": "$84\\text{ cm}^2$"
            },
            {
              "key": "C",
              "text": "$96\\text{ cm}^2$"
            },
            {
              "key": "D",
              "text": "$90\\text{ cm}^2$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Buat sistem persamaan: $p + l = 20$ dan $p - l = 4$. Cari $p$ dan $l$, lalu kalikan keduanya.",
          "bestSolution": "**Diketahui:**\n- Keliling persegi panjang: $K = 40\\text{ cm}$\n- Panjang $p$ adalah $4\\text{ cm}$ lebih dari lebar $l$, sehingga $p = l + 4$\n\n**Ditanya:** Luas persegi panjang.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus keliling $K = 2(p + l)$:\n$$2(p + l) = 40 \\implies p + l = 20$$\n2. Substitusikan $p = l + 4$ ke persamaan $p + l = 20$:\n$$(l + 4) + l = 20$$\n$$2l + 4 = 20 \\implies 2l = 16 \\implies l = 8\\text{ cm}$$\n3. Hitung panjang persegi panjang:\n$$p = l + 4 = 8 + 4 = 12\\text{ cm}$$\n4. Hitung luas persegi panjang:\n$$L = p \\times l = 12 \\times 8 = 96\\text{ cm}^2$$\n5. Periksa keliling: $2(12 + 8) = 2(20) = 40\\text{ cm}$, sesuai dengan yang diketahui.\n\n**Jawaban:** Luas persegi panjang adalah $96\\text{ cm}^2$ (Opsi C).",
          "visual": {
            "type": "quadrilateral",
            "props": {
              "title": "Persegi Panjang (Keliling = 40 cm)",
              "caption": "*Panjang (p) berukuran 4 cm lebih dari lebar (l)",
              "type": "rectangle",
              "dimA": "p = l + 4",
              "dimB": "l",
              "targetBadge": "Luas = ? cm²"
            }
          }
        },
        {
          "id": "smp9-b1-4",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Di sebuah tempat parkir terdapat 40 kendaraan yang terdiri dari sepeda motor dan mobil. Jumlah seluruh roda kendaraan tersebut adalah 110 buah. Jika tarif parkir motor Rp2.000,00 dan mobil Rp5.000,00, total pendapatan uang parkir adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp130.000,00"
            },
            {
              "key": "B",
              "text": "Rp120.000,00"
            },
            {
              "key": "C",
              "text": "Rp140.000,00"
            },
            {
              "key": "D",
              "text": "Rp125.000,00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Misalkan motor $= m$ (2 roda) dan mobil $= c$ (4 roda): $m + c = 40$ dan $2m + 4c = 110$.",
          "bestSolution": "**Diketahui:**\n- Total kendaraan $40$, terdiri dari motor $m$ dan mobil $c$\n- Total roda $110$; motor memiliki $2$ roda dan mobil $4$ roda\n- Tarif parkir motor Rp2.000,00 dan mobil Rp5.000,00\n\n**Ditanya:** Total pendapatan uang parkir.\n\n**Langkah Penyelesaian:**\n1. Susun sistem persamaan dari jumlah kendaraan dan jumlah roda:\n$$m + c = 40 \\quad \\text{dan} \\quad 2m + 4c = 110$$\n2. Kalikan persamaan pertama dengan $2$ agar koefisien $m$ sama:\n$$2m + 2c = 80$$\n3. Kurangkan dari persamaan roda untuk mengeliminasi $m$:\n$$(2m + 4c) - (2m + 2c) = 110 - 80$$\n$$2c = 30 \\implies c = 15\\text{ mobil}$$\n4. Hitung banyak motor:\n$$m = 40 - 15 = 25\\text{ motor}$$\n5. Pemeriksaan roda: $2(25) + 4(15) = 50 + 60 = 110$, sesuai.\n6. Hitung total pendapatan parkir:\n$$\\text{Total} = 25 \\times 2.000 + 15 \\times 5.000 = 50.000 + 75.000 = \\text{Rp}125.000,00$$\n\n**Jawaban:** Total pendapatan parkir adalah Rp125.000,00 (Opsi D).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Model Kombinasi Parkir (Motor & Mobil)",
              "caption": "*Total 40 kendaraan dengan 110 buah roda",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "Motor (m)",
                      "width": 90,
                      "color": "blue"
                    },
                    {
                      "label": "Mobil (c)",
                      "width": 90,
                      "color": "green"
                    }
                  ],
                  "totalLabel": "40 Kendaraan"
                },
                {
                  "segments": [
                    {
                      "label": "2 × m roda",
                      "width": 90,
                      "color": "blue"
                    },
                    {
                      "label": "4 × c roda",
                      "width": 120,
                      "color": "green"
                    }
                  ],
                  "totalLabel": "110 Roda"
                }
              ],
              "target": "Pendapatan = ?",
              "targetLabel": "Target"
            }
          }
        },
        {
          "id": "smp9-b1-5",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua tahun yang lalu, usia seorang ayah adalah 4 kali usia anaknya. Tiga tahun yang akan datang, jumlah usia ayah dan anaknya adalah 55 tahun. Usia ayah sekarang adalah...",
          "options": [
            {
              "key": "A",
              "text": "40 tahun"
            },
            {
              "key": "B",
              "text": "36 tahun"
            },
            {
              "key": "C",
              "text": "42 tahun"
            },
            {
              "key": "D",
              "text": "38 tahun"
            }
          ],
          "correctAnswer": "D",
          "hint": "Misalkan usia ayah $= x$ dan anak $= y$. Dua tahun lalu: $x - 2 = 4(y - 2)$. Tiga tahun lagi: $(x + 3) + (y + 3) = 55$.",
          "bestSolution": "**Diketahui:**\n- Usia ayah sekarang $x$ dan usia anak sekarang $y$\n- Dua tahun lalu, usia ayah $4$ kali usia anak: $x - 2 = 4(y - 2)$\n- Tiga tahun akan datang, jumlah usia mereka $55$: $(x + 3) + (y + 3) = 55$\n\n**Ditanya:** Usia ayah sekarang.\n\n**Langkah Penyelesaian:**\n1. Sederhanakan persamaan dua tahun lalu:\n$$x - 2 = 4(y - 2) \\implies x - 2 = 4y - 8 \\implies x - 4y = -6$$\n2. Sederhanakan persamaan tiga tahun akan datang:\n$$(x + 3) + (y + 3) = 55 \\implies x + y + 6 = 55 \\implies x + y = 49$$\n3. Eliminasi $x$ dengan mengurangkan persamaan pertama dari persamaan kedua:\n$$(x + y) - (x - 4y) = 49 - (-6)$$\n$$5y = 55 \\implies y = 11\\text{ tahun}$$\n4. Substitusikan $y = 11$ ke persamaan $x + y = 49$:\n$$x = 49 - 11 = 38\\text{ tahun}$$\n5. Pemeriksaan: dua tahun lalu ayah berusia $36$ tahun dan anak $9$ tahun, dengan $36 = 4 \\times 9$; tiga tahun lagi jumlah usia mereka $41 + 14 = 55$. Cocok.\n\n**Jawaban:** Usia ayah sekarang adalah 38 tahun (Opsi D)."
        },
        {
          "id": "smp9-b1-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Himpunan penyelesaian dari SPLDV $\\begin{cases} 2x + y = 9 \\\\ x - y = 3 \\end{cases}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "{(4, 1)}"
            },
            {
              "key": "B",
              "text": "{(3, 3)}"
            },
            {
              "key": "C",
              "text": "{(5, -1)}"
            },
            {
              "key": "D",
              "text": "{(2, 5)}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan metode eliminasi dengan menjumlahkan kedua persamaan untuk menghilangkan variabel $y$.",
          "bestSolution": "**Diketahui:**\n- Sistem persamaan:\n$$\\begin{cases} 2x + y = 9 \\\\ x - y = 3 \\end{cases}$$\n\n**Ditanya:** Himpunan penyelesaian sistem persamaan tersebut.\n\n**Langkah Penyelesaian:**\n1. Eliminasi $y$ dengan menjumlahkan kedua persamaan karena koefisien $y$ adalah $+1$ dan $-1$:\n$$(2x + y) + (x - y) = 9 + 3$$\n$$3x = 12 \\implies x = \\frac{12}{3} = 4$$\n2. Substitusikan $x = 4$ ke persamaan kedua $x - y = 3$:\n$$4 - y = 3 \\implies y = 4 - 3 = 1$$\n3. Periksa ke persamaan pertama: $2(4) + 1 = 8 + 1 = 9$, sesuai.\n4. Jadi himpunan penyelesaiannya adalah pasangan berurutan $\\{(4, 1)\\}$.\n\n**Jawaban:** Himpunan penyelesaiannya adalah $\\{(4, 1)\\}$ (Opsi A).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Model Pita SPLDV",
              "caption": "*Sistem: 2x + y = 9 dan x - y = 3",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "x",
                      "width": 75,
                      "color": "blue"
                    },
                    {
                      "label": "x",
                      "width": 75,
                      "color": "blue"
                    },
                    {
                      "label": "y",
                      "width": 45,
                      "color": "green"
                    }
                  ],
                  "totalLabel": "9"
                },
                {
                  "segments": [
                    {
                      "label": "x",
                      "width": 75,
                      "color": "blue"
                    }
                  ],
                  "note": "selisih dengan y adalah 3"
                }
              ],
              "target": "( ? , ? )",
              "targetLabel": "Himpunan (x, y)"
            }
          }
        },
        {
          "id": "smp9-b1-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika $x$ dan $y$ memenuhi sistem persamaan $\\begin{cases} 3x + 2y = 12 \\\\ x + 2y = 8 \\end{cases}$, maka nilai dari $x + y$ adalah...",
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
              "text": "4"
            },
            {
              "key": "D",
              "text": "7"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kurangkan kedua persamaan untuk mengeliminasi $y$, cari nilai $x$ lalu $y$.",
          "bestSolution": "**Diketahui:**\n- Sistem persamaan:\n$$3x + 2y = 12 \\quad \\text{dan} \\quad x + 2y = 8$$\n\n**Ditanya:** Nilai $x + y$.\n\n**Langkah Penyelesaian:**\n1. Eliminasi $y$ dengan mengurangkan persamaan kedua dari persamaan pertama:\n$$(3x + 2y) - (x + 2y) = 12 - 8$$\n$$2x = 4 \\implies x = 2$$\n2. Substitusikan $x = 2$ ke persamaan $x + 2y = 8$:\n$$2 + 2y = 8 \\implies 2y = 6 \\implies y = 3$$\n3. Hitung nilai yang diminta:\n$$x + y = 2 + 3 = 5$$\n4. Pemeriksaan ke persamaan pertama: $3(2) + 2(3) = 6 + 6 = 12$, sesuai.\n\n**Jawaban:** Nilai $x + y$ adalah $5$ (Opsi B).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Komparasi Pita Variabel",
              "caption": "*Bandingkan selisih baris atas (3x + 2y) dan baris bawah (x + 2y)",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "x",
                      "width": 50,
                      "color": "blue"
                    },
                    {
                      "label": "x",
                      "width": 50,
                      "color": "blue"
                    },
                    {
                      "label": "x",
                      "width": 50,
                      "color": "blue"
                    },
                    {
                      "label": "y",
                      "width": 40,
                      "color": "green"
                    },
                    {
                      "label": "y",
                      "width": 40,
                      "color": "green"
                    }
                  ],
                  "totalLabel": "12"
                },
                {
                  "segments": [
                    {
                      "label": "x",
                      "width": 50,
                      "color": "blue"
                    },
                    {
                      "label": "y",
                      "width": 40,
                      "color": "green"
                    },
                    {
                      "label": "y",
                      "width": 40,
                      "color": "green"
                    }
                  ],
                  "totalLabel": "8"
                }
              ],
              "target": "x + y = ?",
              "targetLabel": "Nilai Ditanya"
            }
          }
        },
        {
          "id": "smp9-b1-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Harga 3 buku tulis dan 2 pulpen adalah Rp16.500,00, sedangkan harga 2 buku tulis dan 4 pulpen adalah Rp19.000,00. Model matematika yang sesuai adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\begin{cases} 3x + 2y = 19.000 \\\\ 2x + 4y = 16.500 \\end{cases}"
            },
            {
              "key": "B",
              "text": "\\begin{cases} 2x + 3y = 16.500 \\\\ 4x + 2y = 19.000 \\end{cases}"
            },
            {
              "key": "C",
              "text": "\\begin{cases} 3x + 4y = 16.500 \\\\ 2x + 2y = 19.000 \\end{cases}"
            },
            {
              "key": "D",
              "text": "\\begin{cases} 3x + 2y = 16.500 \\\\ 2x + 4y = 19.000 \\end{cases}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Misalkan $x =$ harga buku tulis dan $y =$ harga pulpen.",
          "bestSolution": "**Konsep:** Model matematika SPLDV diperoleh dengan memisalkan harga satu buku tulis $x$ dan harga satu pulpen $y$, lalu menerjemahkan setiap kalimat menjadi persamaan linear dua variabel.\n\n**Analisis:**\n- Kalimat pertama: $3$ buku tulis ditambah $2$ pulpen seharga Rp16.500,00, sehingga $3x + 2y = 16.500$.\n- Kalimat kedua: $2$ buku tulis ditambah $4$ pulpen seharga Rp19.000,00, sehingga $2x + 4y = 19.000$.\n- Dengan demikian model matematika yang sesuai adalah:\n$$\\begin{cases} 3x + 2y = 16.500 \\\\ 2x + 4y = 19.000 \\end{cases}$$\nPilihan lain tertukar dalam menempatkan koefisien banyak barang atau nilai harganya.\n\n**Jawaban:** Model matematika yang sesuai adalah $\\begin{cases} 3x + 2y = 16.500 \\\\ 2x + 4y = 19.000 \\end{cases}$ (Opsi D).",
          "visual": {
            "type": "shopping",
            "props": {
              "title": "Paket Belanja Alat Tulis",
              "caption": "*Buku tulis = x, Pulpen = y",
              "packages": [
                {
                  "items": [
                    {
                      "type": "buku",
                      "count": 3,
                      "label": "x"
                    },
                    {
                      "type": "pulpen",
                      "count": 2,
                      "label": "y"
                    }
                  ],
                  "price": "Rp16.500"
                },
                {
                  "items": [
                    {
                      "type": "buku",
                      "count": 2,
                      "label": "x"
                    },
                    {
                      "type": "pulpen",
                      "count": 4,
                      "label": "y"
                    }
                  ],
                  "price": "Rp19.000"
                }
              ],
              "targetLabel": "Model Matematika SPLDV = ?"
            }
          }
        },
        {
          "id": "smp9-b1-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diketahui sistem persamaan $\\begin{cases} x = 2y - 1 \\\\ 3x + y = 11 \\end{cases}$. Nilai $x$ yang memenuhi adalah...",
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
              "text": "1"
            }
          ],
          "correctAnswer": "C",
          "hint": "Substitusikan bentuk $x = 2y - 1$ langsung ke persamaan kedua: $3(2y - 1) + y = 11$.",
          "bestSolution": "**Diketahui:**\n- Sistem persamaan: $x = 2y - 1$ dan $3x + y = 11$\n\n**Ditanya:** Nilai $x$ yang memenuhi sistem.\n\n**Langkah Penyelesaian:**\n1. Substitusikan $x = 2y - 1$ ke persamaan kedua $3x + y = 11$:\n$$3(2y - 1) + y = 11$$\n$$6y - 3 + y = 11$$\n$$7y = 14 \\implies y = 2$$\n2. Substitusikan $y = 2$ ke bentuk $x = 2y - 1$:\n$$x = 2(2) - 1 = 4 - 1 = 3$$\n3. Pemeriksaan: $3(3) + 2 = 9 + 2 = 11$, sesuai dengan ruas kanan.\n\n**Jawaban:** Nilai $x$ adalah $3$ (Opsi C)."
        },
        {
          "id": "smp9-b1-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Penyelesaian dari sistem persamaan $\\begin{cases} 4x - 3y = 1 \\\\ 2x - y = 3 \\end{cases}$ adalah $(x_0, y_0)$. Nilai dari $2x_0 - 3y_0$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "-7"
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
              "text": "-5"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kalikan persamaan kedua dengan 2 lalu eliminasikan $x$.",
          "bestSolution": "**Diketahui:**\n- Sistem persamaan: $4x - 3y = 1$ dan $2x - y = 3$\n- Penyelesaiannya adalah $(x_0, y_0)$\n\n**Ditanya:** Nilai $2x_0 - 3y_0$.\n\n**Langkah Penyelesaian:**\n1. Kalikan persamaan kedua $2x - y = 3$ dengan $2$ agar koefisien $x$ sama:\n$$4x - 2y = 6$$\n2. Kurangkan persamaan pertama $4x - 3y = 1$ dari persamaan hasil:\n$$(4x - 2y) - (4x - 3y) = 6 - 1$$\n$$y = 5$$\n3. Substitusikan $y = 5$ ke persamaan $2x - y = 3$:\n$$2x - 5 = 3 \\implies 2x = 8 \\implies x = 4$$\n4. Jadi $(x_0, y_0) = (4, 5)$, lalu hitung nilai yang diminta:\n$$2x_0 - 3y_0 = 2(4) - 3(5) = 8 - 15 = -7$$\n5. Pemeriksaan: $4(4) - 3(5) = 16 - 15 = 1$, sesuai.\n\n**Jawaban:** Nilai $2x_0 - 3y_0$ adalah $-7$ (Opsi A)."
        },
        {
          "id": "smp9-b1-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Keliling sebuah persegi panjang adalah 44 cm. Jika panjangnya 6 cm lebih dari lebarnya, maka luas persegi panjang tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "120 cm²"
            },
            {
              "key": "B",
              "text": "108 cm²"
            },
            {
              "key": "C",
              "text": "96 cm²"
            },
            {
              "key": "D",
              "text": "112 cm²"
            }
          ],
          "correctAnswer": "D",
          "hint": "Misalkan panjang $p = l + 6$ dan gunakan rumus keliling persegi panjang untuk menyusun sistem persamaan bersama lebar.",
          "bestSolution": "**Diketahui:**\n- Keliling persegi panjang $44\\text{ cm}$\n- Panjang $6\\text{ cm}$ lebih dari lebar, sehingga $p = l + 6$\n\n**Ditanya:** Luas persegi panjang.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus keliling $K = 2(p + l)$:\n$$2(p + l) = 44 \\implies p + l = 22$$\n2. Substitusikan $p = l + 6$ ke persamaan tersebut:\n$$(l + 6) + l = 22 \\implies 2l + 6 = 22$$\n$$2l = 16 \\implies l = 8\\text{ cm}$$\n3. Hitung panjang persegi panjang:\n$$p = l + 6 = 8 + 6 = 14\\text{ cm}$$\n4. Hitung luas persegi panjang:\n$$L = p \\times l = 14 \\times 8 = 112\\text{ cm}^2$$\n\n**Jawaban:** Luas persegi panjang adalah $112\\text{ cm}^2$ (Opsi D).",
          "visual": {
            "type": "quadrilateral",
            "props": {
              "title": "Persegi Panjang (Keliling = 44 cm)",
              "caption": "*Panjang (p) berukuran 6 cm lebih dari lebar (l)",
              "type": "rectangle",
              "dimA": "p = l + 6",
              "dimB": "l",
              "targetBadge": "Luas = ? cm²"
            }
          }
        },
        {
          "id": "smp9-b1-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jumlah umur Ibu dan umur Susi adalah 48 tahun. Empat tahun yang lalu, umur Ibu adalah empat kali umur Susi. Umur Susi saat ini adalah...",
          "options": [
            {
              "key": "A",
              "text": "10 tahun"
            },
            {
              "key": "B",
              "text": "14 tahun"
            },
            {
              "key": "C",
              "text": "12 tahun"
            },
            {
              "key": "D",
              "text": "8 tahun"
            }
          ],
          "correctAnswer": "C",
          "hint": "Buat model matematika dari jumlah umur saat ini dan perbandingan umur pada empat tahun yang lalu.",
          "bestSolution": "**Diketahui:**\n- Jumlah umur Ibu dan Susi sekarang: $I + S = 48$\n- Empat tahun lalu, umur Ibu $4$ kali umur Susi: $I - 4 = 4(S - 4)$\n\n**Ditanya:** Umur Susi saat ini.\n\n**Langkah Penyelesaian:**\n1. Empat tahun lalu, masing-masing berkurang $4$ tahun sehingga jumlah umur keduanya:\n$$(I - 4) + (S - 4) = 48 - 8 = 40$$\n2. Substitusikan $I - 4 = 4(S - 4)$ ke persamaan tersebut:\n$$4(S - 4) + (S - 4) = 40$$\n$$5(S - 4) = 40 \\implies S - 4 = 8$$\n3. Hitung umur Susi sekarang:\n$$S = 8 + 4 = 12\\text{ tahun}$$\n4. Pemeriksaan: umur Ibu sekarang $48 - 12 = 36$ tahun; empat tahun lalu usia mereka $32$ dan $8$ tahun, dengan $32 = 4 \\times 8$. Cocok.\n\n**Jawaban:** Umur Susi saat ini adalah 12 tahun (Opsi C)."
        },
        {
          "id": "smp9-b1-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Di tempat parkir terdapat 75 kendaraan yang terdiri dari sepeda motor dan mobil. Jumlah seluruh roda adalah 210 buah. Jika tarif parkir motor Rp2.000 dan mobil Rp5.000, pendapatan parkir saat itu adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp255.000,00"
            },
            {
              "key": "B",
              "text": "Rp240.000,00"
            },
            {
              "key": "C",
              "text": "Rp270.000,00"
            },
            {
              "key": "D",
              "text": "Rp225.000,00"
            }
          ],
          "correctAnswer": "B",
          "hint": "SPLDV: $m + k = 75$ dan $2m + 4k = 210$.",
          "bestSolution": "**Diketahui:**\n- Total kendaraan $75$, terdiri dari motor $m$ dan mobil $k$\n- Total roda $210$; motor $2$ roda dan mobil $4$ roda\n- Tarif parkir motor Rp2.000,00 dan mobil Rp5.000,00\n\n**Ditanya:** Pendapatan parkir saat itu.\n\n**Langkah Penyelesaian:**\n1. Susun sistem persamaan:\n$$m + k = 75 \\quad \\text{dan} \\quad 2m + 4k = 210$$\n2. Bagi persamaan roda dengan $2$:\n$$m + 2k = 105$$\n3. Kurangkan persamaan $m + k = 75$ dari persamaan tersebut:\n$$(m + 2k) - (m + k) = 105 - 75 \\implies k = 30\\text{ mobil}$$\n4. Hitung banyak motor:\n$$m = 75 - 30 = 45\\text{ motor}$$\n5. Pemeriksaan roda: $2(45) + 4(30) = 90 + 120 = 210$, sesuai.\n6. Hitung pendapatan parkir:\n$$\\text{Pendapatan} = 45 \\times 2.000 + 30 \\times 5.000 = 90.000 + 150.000 = 240.000$$\n\n**Jawaban:** Pendapatan parkir adalah Rp240.000,00 (Opsi B)."
        },
        {
          "id": "smp9-b1-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Seorang pedagang menjual beras jenis A seharga Rp12.000/kg dan jenis B seharga Rp10.000/kg. Ia mencampur kedua beras tersebut sehingga diperoleh 50 kg beras campuran dengan harga rata-rata Rp11.200/kg. Banyak beras jenis A adalah...",
          "options": [
            {
              "key": "A",
              "text": "30 kg"
            },
            {
              "key": "B",
              "text": "20 kg"
            },
            {
              "key": "C",
              "text": "25 kg"
            },
            {
              "key": "D",
              "text": "35 kg"
            }
          ],
          "correctAnswer": "A",
          "hint": "Buat sistem persamaan linear dari total massa beras dan total harga campuran.",
          "bestSolution": "**Diketahui:**\n- Harga beras A Rp12.000,00/kg dan beras B Rp10.000,00/kg\n- Total campuran $50\\text{ kg}$ dengan harga rata-rata Rp11.200,00/kg\n- Total harga campuran $= 50 \\times 11.200 = 560.000$\n\n**Ditanya:** Banyak beras jenis A.\n\n**Langkah Penyelesaian:**\n1. Misalkan banyak beras A $= a$ kg dan beras B $= b$ kg. Dari total massa:\n$$a + b = 50$$\n2. Dari total harga campuran:\n$$12.000a + 10.000b = 560.000$$\nBagi kedua ruas dengan $1.000$:\n$$12a + 10b = 560$$\n3. Kalikan persamaan $a + b = 50$ dengan $10$:\n$$10a + 10b = 500$$\n4. Kurangkan dari persamaan harga:\n$$(12a + 10b) - (10a + 10b) = 560 - 500$$\n$$2a = 60 \\implies a = 30\\text{ kg}$$\n5. Jadi beras jenis A yang dicampurkan sebanyak $30\\text{ kg}$, sedangkan beras jenis B sebanyak $20\\text{ kg}$.\n\n**Jawaban:** Banyak beras jenis A adalah 30 kg (Opsi A)."
        },
        {
          "id": "smp9-b1-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sistem persamaan linear $\\begin{cases} \\frac{1}{x} + \\frac{1}{y} = \\frac{5}{6} \\\\ \\frac{1}{x} - \\frac{1}{y} = \\frac{1}{6} \\end{cases}$. Nilai dari $x \\times y$ adalah...",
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
          "hint": "Gunakan pemisalan $u = \\frac{1}{x}$ dan $v = \\frac{1}{y}$ untuk mengubah bentuk SPLDV menjadi bentuk linear biasa.",
          "bestSolution": "**Diketahui:**\n- Sistem persamaan: $\\frac{1}{x} + \\frac{1}{y} = \\frac{5}{6}$ dan $\\frac{1}{x} - \\frac{1}{y} = \\frac{1}{6}$\n\n**Ditanya:** Nilai $x \\times y$.\n\n**Langkah Penyelesaian:**\n1. Misalkan $u = \\frac{1}{x}$ dan $v = \\frac{1}{y}$, sehingga sistem menjadi:\n$$u + v = \\frac{5}{6} \\quad \\text{dan} \\quad u - v = \\frac{1}{6}$$\n2. Jumlahkan kedua persamaan untuk memperoleh $u$:\n$$2u = \\frac{5}{6} + \\frac{1}{6} = \\frac{6}{6} = 1 \\implies u = \\frac{1}{2}$$\n3. Substitusikan $u = \\frac{1}{2}$ ke persamaan $u + v = \\frac{5}{6}$:\n$$v = \\frac{5}{6} - \\frac{1}{2} = \\frac{5}{6} - \\frac{3}{6} = \\frac{2}{6} = \\frac{1}{3}$$\n4. Kembalikan ke pemisalan:\n$$x = \\frac{1}{u} = 2 \\quad \\text{dan} \\quad y = \\frac{1}{v} = 3$$\n5. Hitung hasil kali:\n$$x \\times y = 2 \\times 3 = 6$$\n\n**Jawaban:** Nilai $x \\times y$ adalah $6$ (Opsi C)."
        },
        {
          "id": "smp9-b1-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Nilai $k$ agar sistem persamaan $\\begin{cases} 2x - 3y = 7 \\\\ 4x - ky = 14 \\end{cases}$ memiliki tak hingga banyak penyelesaian adalah...",
          "options": [
            {
              "key": "A",
              "text": "-6"
            },
            {
              "key": "B",
              "text": "3"
            },
            {
              "key": "C",
              "text": "-3"
            },
            {
              "key": "D",
              "text": "6"
            }
          ],
          "correctAnswer": "D",
          "hint": "Agar tak hingga banyak penyelesaian, rasio koefisien harus sama: $\\frac{2}{4} = \\frac{-3}{-k} = \\frac{7}{14}$.",
          "bestSolution": "**Diketahui:**\n- Sistem persamaan: $2x - 3y = 7$ dan $4x - ky = 14$\n- Syarat memiliki tak hingga banyak penyelesaian adalah $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$\n\n**Ditanya:** Nilai $k$ agar sistem memiliki tak hingga banyak penyelesaian.\n\n**Langkah Penyelesaian:**\n1. Terapkan syarat perbandingan koefisien:\n$$\\frac{2}{4} = \\frac{-3}{-k} = \\frac{7}{14}$$\n2. Perhatikan $\\frac{2}{4} = \\frac{1}{2}$ dan $\\frac{7}{14} = \\frac{1}{2}$, sehingga syarat terpenuhi bila:\n$$\\frac{3}{k} = \\frac{1}{2}$$\n3. Kalikan silang untuk memperoleh $k$:\n$$k = 3 \\times 2 = 6$$\n4. Pemeriksaan: untuk $k = 6$, persamaan kedua $4x - 6y = 14$ sama dengan dua kali persamaan pertama $2(2x - 3y) = 2(7)$, sehingga kedua garis berimpit dan penyelesaiannya tak hingga.\n\n**Jawaban:** Nilai $k$ adalah $6$ (Opsi D)."
        },
        {
          "id": "smp9-b1-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah perahu motor menempuh jarak 36 km ke arah hulu (melawan arus) dalam waktu 3 jam. Dalam perjalanan kembali ke arah hilir (searah arus), perahu menempuh jarak yang sama dalam waktu 2 jam. Kecepatan arus air sungai adalah...",
          "options": [
            {
              "key": "A",
              "text": "12 km/jam"
            },
            {
              "key": "B",
              "text": "3 km/jam"
            },
            {
              "key": "C",
              "text": "15 km/jam"
            },
            {
              "key": "D",
              "text": "2 km/jam"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan kecepatan perahu saat melawan arus dan searah arus dengan membagi jarak dengan waktu masing-masing.",
          "bestSolution": "**Diketahui:**\n- Jarak tempuh $36\\text{ km}$\n- Ke hulu (melawan arus) ditempuh $3\\text{ jam}$, ke hilir (searah arus) $2\\text{ jam}$\n- Kecepatan perahu di air tenang $v_p$ dan kecepatan arus $v_a$\n\n**Ditanya:** Kecepatan arus air sungai.\n\n**Langkah Penyelesaian:**\n1. Kecepatan efektif melawan arus:\n$$v_p - v_a = \\frac{36}{3} = 12\\text{ km/jam}$$\n2. Kecepatan efektif searah arus:\n$$v_p + v_a = \\frac{36}{2} = 18\\text{ km/jam}$$\n3. Kurangkan persamaan pertama dari persamaan kedua untuk mengeliminasi $v_p$:\n$$(v_p + v_a) - (v_p - v_a) = 18 - 12$$\n$$2v_a = 6 \\implies v_a = 3\\text{ km/jam}$$\n4. Pemeriksaan: kecepatan perahu $15\\text{ km/jam}$; melawan arus $15 - 3 = 12\\text{ km/jam}$ dan $36 : 12 = 3\\text{ jam}$; searah arus $15 + 3 = 18\\text{ km/jam}$ dan $36 : 18 = 2\\text{ jam}$.\n\n**Jawaban:** Kecepatan arus air sungai adalah 3 km/jam (Opsi B)."
        },
        {
          "id": "smp9-b1-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah bilangan dua digit bernilai 7 kali jumlah digit-digitnya. Jika kedua digit ditukar posisinya, bilangan baru yang terbentuk bernilai 36 kurangnya dari bilangan semula. Bilangan mula-mula adalah...",
          "options": [
            {
              "key": "A",
              "text": "84"
            },
            {
              "key": "B",
              "text": "42"
            },
            {
              "key": "C",
              "text": "63"
            },
            {
              "key": "D",
              "text": "96"
            }
          ],
          "correctAnswer": "A",
          "hint": "Nyatakan bilangan dua digit sebagai $10a + b$, lalu buat persamaan berdasarkan jumlah digit dan selisih saat posisi digit ditukar.",
          "bestSolution": "**Diketahui:**\n- Bilangan dua digit dengan digit puluhan $a$ dan digit satuan $b$, nilainya $10a + b$\n- Bilangan $7$ kali jumlah digit-digitnya: $10a + b = 7(a + b)$\n- Jika digit ditukar, bilangan baru $36$ kurang dari bilangan semula: $10b + a = (10a + b) - 36$\n\n**Ditanya:** Bilangan mula-mula.\n\n**Langkah Penyelesaian:**\n1. Sederhanakan persamaan pertama:\n$$10a + b = 7a + 7b \\implies 3a = 6b \\implies a = 2b$$\n2. Sederhanakan persamaan kedua:\n$$10b + a = 10a + b - 36$$\n$$9b - 9a = -36 \\implies a - b = 4$$\n3. Substitusikan $a = 2b$ ke persamaan $a - b = 4$:\n$$2b - b = 4 \\implies b = 4$$\n$$a = 2(4) = 8$$\n4. Bilangan mula-mula:\n$$10a + b = 10(8) + 4 = 84$$\n5. Pemeriksaan: $84 = 7(8 + 4) = 7 \\times 12$, dan setelah digit ditukar menjadi $48$ dengan selisih $84 - 48 = 36$. Cocok.\n\n**Jawaban:** Bilangan mula-mula adalah 84 (Opsi A)."
        },
        {
          "id": "smp9-b1-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua pipa A dan B jika dibuka bersamaan dapat mengisi kolam renang dalam waktu 6 jam. Jika pipa A dibuka 4 jam lalu ditutup, kemudian pipa B meneruskan selama 9 jam, kolam terisi penuh. Waktu yang diperlukan pipa A sendiri untuk mengisi kolam adalah...",
          "options": [
            {
              "key": "A",
              "text": "12 jam"
            },
            {
              "key": "B",
              "text": "10 jam"
            },
            {
              "key": "C",
              "text": "15 jam"
            },
            {
              "key": "D",
              "text": "8 jam"
            }
          ],
          "correctAnswer": "B",
          "hint": "Misalkan kecepatan $\\frac{1}{a} + \\frac{1}{b} = \\frac{1}{6}$ dan $\\frac{4}{a} + \\frac{9}{b} = 1$.",
          "bestSolution": "**Diketahui:**\n- Pipa A dan B bersama-sama mengisi kolam dalam $6$ jam: $\\frac{1}{a} + \\frac{1}{b} = \\frac{1}{6}$\n- Pipa A dibuka $4$ jam lalu pipa B $9$ jam hingga penuh: $\\frac{4}{a} + \\frac{9}{b} = 1$\n- $a$ adalah waktu pipa A sendiri dan $b$ adalah waktu pipa B sendiri\n\n**Ditanya:** Waktu yang diperlukan pipa A sendiri untuk mengisi kolam.\n\n**Langkah Penyelesaian:**\n1. Tuliskan $\\frac{4}{a} + \\frac{9}{b}$ sebagai $4\\left(\\frac{1}{a} + \\frac{1}{b}\\right) + \\frac{5}{b}$:\n$$\\frac{4}{a} + \\frac{9}{b} = 4\\left(\\frac{1}{a} + \\frac{1}{b}\\right) + \\frac{5}{b} = 1$$\n2. Substitusikan $\\frac{1}{a} + \\frac{1}{b} = \\frac{1}{6}$:\n$$4 \\times \\frac{1}{6} + \\frac{5}{b} = 1$$\n$$\\frac{4}{6} + \\frac{5}{b} = 1 \\implies \\frac{5}{b} = 1 - \\frac{2}{3} = \\frac{1}{3}$$\n$$b = 5 \\times 3 = 15\\text{ jam}$$\n3. Tentukan nilai $\\frac{1}{a}$:\n$$\\frac{1}{a} = \\frac{1}{6} - \\frac{1}{15} = \\frac{5}{30} - \\frac{2}{30} = \\frac{3}{30} = \\frac{1}{10}$$\n$$a = 10\\text{ jam}$$\n4. Pemeriksaan: dalam $4$ jam pipa A mengisi $\\frac{4}{10}$ kolam, dalam $9$ jam pipa B mengisi $\\frac{9}{15} = \\frac{3}{5}$ kolam, total $\\frac{4}{10} + \\frac{6}{10} = 1$ kolam penuh.\n\n**Jawaban:** Pipa A sendiri memerlukan waktu 10 jam (Opsi B)."
        },
        {
          "id": "smp9-b1-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Diketahui $x$ dan $y$ bilangan bulat positif yang memenuhi sistem $\\begin{cases} x^2 - y^2 = 33 \\\\ x + y = 11 \\end{cases}$. Nilai dari $2x - y$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "12"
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
              "text": "14"
            }
          ],
          "correctAnswer": "B",
          "hint": "Faktorkan bentuk selisih kuadrat $x^2 - y^2$ menjadi $(x - y)(x + y)$ dan substitusikan nilai $x + y$ yang diketahui.",
          "bestSolution": "**Diketahui:**\n- $x$ dan $y$ bilangan bulat positif\n- Sistem persamaan: $x^2 - y^2 = 33$ dan $x + y = 11$\n\n**Ditanya:** Nilai $2x - y$.\n\n**Langkah Penyelesaian:**\n1. Faktorkan selisih kuadrat pada persamaan pertama:\n$$x^2 - y^2 = (x - y)(x + y) = 33$$\n2. Substitusikan $x + y = 11$:\n$$(x - y) \\times 11 = 33 \\implies x - y = 3$$\n3. Jumlahkan persamaan $x + y = 11$ dan $x - y = 3$:\n$$2x = 14 \\implies x = 7$$\n4. Substitusikan $x = 7$ untuk memperoleh $y$:\n$$y = 11 - 7 = 4$$\n5. Hitung nilai yang diminta:\n$$2x - y = 2(7) - 4 = 14 - 4 = 10$$\n\n**Jawaban:** Nilai $2x - y$ adalah $10$ (Opsi B)."
        }
      ]
    },
    {
      "id": "smp9-bab2-bangun-ruang",
      "title": "Bab 2: Bangun Ruang",
      "summary": {
        "overview": "Bentuk-bentuk tiga dimensi yang memiliki lengkungan mulus dapat kita temui di sekeliling kita setiap hari. Kaleng biskuit dan drum minyak tanah berbentuk Tabung (Silinder), corong es krim dan caping petani berbentuk Kerucut, serta bola sepak, gelembung sabun, hingga planet bumi tempat kita tinggal berbentuk Bola. Bangun-bangun ini dinamakan Bangun Ruang Sisi Lengkung. Bahkan kubah masjid megah dan tangki gas elpiji dirancang melengkung agar mampu menahan tekanan gas dan beban gravitasi secara merata.\n\nDalam dunia arsitektur, teknik sipil, dan industri pengemasan modern, pemahaman mengenai bangun ruang sisi lengkung sangat krusial. Seorang insinyur perminyakan harus mampu menghitung kapasitas tampung kilang minyak berbentuk tabung, perancang tenda harus menghitung kebutuhan bahan terpal berbentuk kerucut, dan pabrik pembuatan bola karet harus memperhitungkan luas permukaan bahan polimer yang diperlukan agar proses produksi efisien dan hemat biaya.\n\nBab ini menuntun siswa Kelas 9 mendalami sifat-sifat geometris unsur bangun ruang sisi lengkung (jari-jari, tinggi, garis pelukis), membuktikan rumus luas selimut dan luas permukaan, menghitung volume kapasitas isi, serta menyelesaikan persoalan terapan bangun ruang gabungan (seperti tenda kerucut-tabung atau kapsul silinder-setengah bola).",
        "coreConcepts": [
          "Tabung (Silinder): Bangun ruang yang dibatasi oleh dua lingkaran kongruen dan sejajar sebagai alas dan tutup, serta bidang lengkung persegi panjang yang digulung (selimut tabung):\n- Luas Selimut: $L_s = 2\\pi r t$\n- Luas Permukaan Lengkap: $L = 2\\pi r (r + t)$\n- Volume: $V = \\pi r^2 t$.",
          "Kerucut: Bangun ruang yang dibatasi oleh alas lingkaran dan sebuah selimut berbentuk juring lingkaran yang mengerucut ke satu titik puncak:\n- Garis Pelukis ($s$): Memenuhi teorema Pythagoras $s = \\sqrt{r^2 + t^2}$\n- Luas Selimut: $L_s = \\pi r s$\n- Luas Permukaan Lengkap: $L = \\pi r (r + s)$\n- Volume: $V = \\frac{1}{3} \\pi r^2 t$.",
          "Bola: Bangun ruang yang dibentuk oleh tak terhingga lingkaran dengan jari-jari sama yang berpusat pada satu titik tengah tunggal:\n- Luas Permukaan: $L = 4\\pi r^2$\n- Luas Permukaan Setengah Bola Pejal/Padat: $L = 3\\pi r^2$\n- Volume: $V = \\frac{4}{3} \\pi r^3$."
        ],
        "workedExamples": [
          {
            "title": "Menghitung Luas Permukaan dan Volume Tabung",
            "problem": "Sebuah kaleng susu berbentuk tabung memiliki jari-jari alas $r = 7\\text{ cm}$ dan tinggi $t = 10\\text{ cm}$. Dengan menggunakan $\\pi = \\frac{22}{7}$, hitunglah luas permukaan kaleng dan volume susu di dalamnya.",
            "solution": "Langkah 1: Menghitung luas permukaan tabung tertutup:\n$$L = 2\\pi r (r + t)$$\n$$L = 2 \\times \\frac{22}{7} \\times 7 \\times (7 + 10) = 44 \\times 17 = 748\\text{ cm}^2$$\n\nLangkah 2: Menghitung volume tabung:\n$$V = \\pi r^2 t = \\frac{22}{7} \\times 7^2 \\times 10 = \\frac{22}{7} \\times 49 \\times 10 = 22 \\times 7 \\times 10 = 1.540\\text{ cm}^3$$\nLuas permukaan kaleng adalah **$748\\text{ cm}^2$** dan volumenya adalah **$1.540\\text{ cm}^3$**."
          },
          {
            "title": "Menghitung Luas Selimut Kerucut",
            "problem": "Sebuah topi ulang tahun berbentuk kerucut memiliki jari-jari alas $r = 6\\text{ cm}$ dan tinggi $t = 8\\text{ cm}$. Tentukan panjang garis pelukis ($s$) dan luas kertas karton yang dibutuhkan untuk membuat selimut topi tersebut (gunakan $\\pi = 3{,}14$).",
            "solution": "Langkah 1: Cari garis pelukis ($s$) dengan Pythagoras:\n$$s = \\sqrt{r^2 + t^2} = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ cm}$$\n\nLangkah 2: Hitung luas selimut kerucut tanpa alas:\n$$L_s = \\pi r s = 3{,}14 \\times 6 \\times 10 = 188{,}4\\text{ cm}^2$$\nJadi, panjang garis pelukisnya adalah **10 cm** dan luas kertas karton selimut adalah **$188{,}4\\text{ cm}^2$**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Volume Tabung",
            "formula": "V = \\pi r^2 t"
          },
          {
            "label": "Volume Kerucut",
            "formula": "V = \\frac{1}{3}\\pi r^2 t"
          },
          {
            "label": "Volume Bola",
            "formula": "V = \\frac{4}{3}\\pi r^3"
          },
          {
            "label": "Luas Permukaan Bola",
            "formula": "L = 4\\pi r^2"
          },
          {
            "label": "Garis Pelukis Kerucut",
            "formula": "s = \\sqrt{r^2 + t^2}"
          }
        ],
        "misconceptions": [
          "Tertukar antara tinggi kerucut ($t$) dengan panjang garis pelukis ($s$) saat menghitung volume atau luas selimut.",
          "Lupa bahwa luas permukaan setengah bola padat (pejal) terdiri dari luas lengkung ($2\\pi r^2$) ditambah luas lingkaran penampang alas ($1\\pi r^2$), sehingga totalnya $3\\pi r^2$."
        ],
        "tutorTip": "Ingat perbandingan volume jika jari-jari dan tingginya sama ($t = 2r$): Volume Kerucut : Volume Bola : Volume Tabung selalu berbanding $1 : 2 : 3$!"
      },
      "questions": [
        {
          "id": "smp9-b2-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Volume sebuah tabung yang memiliki jari-jari alas 7 cm dan tinggi 10 cm (dengan $\\pi = \\frac{22}{7}$) adalah...",
          "options": [
            {
              "key": "A",
              "text": "$1.450\\text{ cm}^3$"
            },
            {
              "key": "B",
              "text": "$1.500\\text{ cm}^3$"
            },
            {
              "key": "C",
              "text": "$1.540\\text{ cm}^3$"
            },
            {
              "key": "D",
              "text": "$770\\text{ cm}^3$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus volume tabung: $V = \\pi r^2 t$.",
          "bestSolution": "**Diketahui:**\n- Tabung dengan jari-jari $r = 7\\text{ cm}$ dan tinggi $t = 10\\text{ cm}$\n- $\\pi = \\frac{22}{7}$\n\n**Ditanya:** Volume tabung.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus volume tabung $V = \\pi r^2 t$.\n2. Substitusikan nilai yang diketahui:\n$$V = \\frac{22}{7} \\times 7^2 \\times 10$$\n$$V = \\frac{22}{7} \\times 49 \\times 10 = 22 \\times 7 \\times 10 = 1.540\\text{ cm}^3$$\n3. Jadi volume tabung adalah $1.540\\text{ cm}^3$.\n\n**Jawaban:** Volume tabung adalah $1.540\\text{ cm}^3$ (Opsi C).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Tabung Tertutup (Silinder)",
              "caption": "*Kapasitas volume isi tabung",
              "solid": "cylinder",
              "radiusLabel": "r = 7 cm",
              "heightLabel": "t = 10 cm",
              "targetLabel": "Volume = ? cm³"
            }
          }
        },
        {
          "id": "smp9-b2-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Sebuah kerucut memiliki jari-jari alas 6 cm dan tinggi 8 cm. Panjang garis pelukis ($s$) kerucut tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "10 cm"
            },
            {
              "key": "B",
              "text": "12 cm"
            },
            {
              "key": "C",
              "text": "14 cm"
            },
            {
              "key": "D",
              "text": "9 cm"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan teorema Pythagoras: $s = \\sqrt{r^2 + t^2} = \\sqrt{6^2 + 8^2}$.",
          "bestSolution": "**Diketahui:**\n- Kerucut dengan jari-jari $r = 6\\text{ cm}$ dan tinggi $t = 8\\text{ cm}$\n\n**Ditanya:** Panjang garis pelukis $s$ kerucut.\n\n**Langkah Penyelesaian:**\n1. Garis pelukis, jari-jari, dan tinggi kerucut membentuk segitiga siku-siku dengan garis pelukis sebagai sisi miring:\n$$s = \\sqrt{r^2 + t^2}$$\n2. Substitusikan $r = 6$ dan $t = 8$:\n$$s = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ cm}$$\n\n**Jawaban:** Panjang garis pelukis kerucut adalah 10 cm (Opsi A).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Kerucut Geometris",
              "caption": "*Hubungan Pythagoras antara jari-jari, tinggi, dan garis pelukis",
              "solid": "cone",
              "radiusLabel": "r = 6 cm",
              "heightLabel": "t = 8 cm",
              "slantLabel": "s = ? cm",
              "targetLabel": "Garis Pelukis s = ?"
            }
          }
        },
        {
          "id": "smp9-b2-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Luas permukaan sebuah bola yang memiliki jari-jari 7 cm dengan $\\pi = \\frac{22}{7}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$308\\text{ cm}^2$"
            },
            {
              "key": "B",
              "text": "$616\\text{ cm}^2$"
            },
            {
              "key": "C",
              "text": "$154\\text{ cm}^2$"
            },
            {
              "key": "D",
              "text": "$1.232\\text{ cm}^2$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus luas permukaan bola: $L = 4\\pi r^2$.",
          "bestSolution": "**Diketahui:**\n- Bola dengan jari-jari $r = 7\\text{ cm}$\n- $\\pi = \\frac{22}{7}$\n\n**Ditanya:** Luas permukaan bola.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus luas permukaan bola $L = 4\\pi r^2$.\n2. Substitusikan nilai yang diketahui:\n$$L = 4 \\times \\frac{22}{7} \\times 7^2 = 4 \\times \\frac{22}{7} \\times 49$$\n$$L = 4 \\times 22 \\times 7 = 616\\text{ cm}^2$$\n\n**Jawaban:** Luas permukaan bola adalah $616\\text{ cm}^2$ (Opsi B).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Bola Sempurna",
              "caption": "*Luas permukaan kulit bola",
              "solid": "sphere",
              "radiusLabel": "r = 7 cm",
              "targetLabel": "Luas Kulit = ? cm²"
            }
          }
        },
        {
          "id": "smp9-b2-4",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Volume sebuah kerucut adalah $314\\text{ cm}^3$. Jika jari-jari alasnya 5 cm dan $\\pi = 3{,}14$, maka tinggi kerucut tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "10 cm"
            },
            {
              "key": "B",
              "text": "15 cm"
            },
            {
              "key": "C",
              "text": "9 cm"
            },
            {
              "key": "D",
              "text": "12 cm"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan $V = \\frac{1}{3}\\pi r^2 t$, masukkan $V = 314$ dan $r = 5$.",
          "bestSolution": "**Diketahui:**\n- Volume kerucut $V = 314\\text{ cm}^3$\n- Jari-jari alas $r = 5\\text{ cm}$ dan $\\pi = 3{,}14$\n\n**Ditanya:** Tinggi kerucut $t$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus volume kerucut $V = \\frac{1}{3}\\pi r^2 t$.\n2. Substitusikan nilai yang diketahui:\n$$314 = \\frac{1}{3} \\times 3{,}14 \\times 5^2 \\times t$$\n$$314 = \\frac{1}{3} \\times 3{,}14 \\times 25 \\times t$$\n3. Bagi kedua ruas dengan $3{,}14$:\n$$100 = \\frac{25}{3}t$$\n4. Kalikan kedua ruas dengan $\\frac{3}{25}$:\n$$t = 100 \\times \\frac{3}{25} = 4 \\times 3 = 12\\text{ cm}$$\n\n**Jawaban:** Tinggi kerucut adalah 12 cm (Opsi D).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Volume Kerucut (V = 314 cm³)",
              "caption": "*Mencari tinggi kerucut dari volume dan jari-jari",
              "solid": "cone",
              "radiusLabel": "r = 5 cm",
              "heightLabel": "t = ? cm",
              "targetLabel": "Diketahui: V = 314 cm³"
            }
          }
        },
        {
          "id": "smp9-b2-5",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah drum minyak berbentuk tabung tertutup memiliki diameter alas 140 cm dan tinggi 1 meter. Jika drum tersebut terisi penuh minyak tanah, volume minyak dalam drum tersebut adalah... (1 liter = $1.000\\text{ cm}^3$)",
          "options": [
            {
              "key": "A",
              "text": "1.500 liter"
            },
            {
              "key": "B",
              "text": "1.450 liter"
            },
            {
              "key": "C",
              "text": "1.540 liter"
            },
            {
              "key": "D",
              "text": "770 liter"
            }
          ],
          "correctAnswer": "C",
          "hint": "Ubah satuan ke cm: $r = 70\\text{ cm}$, tinggi $t = 1\\text{ m} = 100\\text{ cm}$. Cari volume dalam $\\text{cm}^3$, lalu bagi 1.000 untuk konversi ke liter.",
          "bestSolution": "**Diketahui:**\n- Drum berbentuk tabung dengan diameter $140\\text{ cm}$, sehingga $r = 70\\text{ cm}$\n- Tinggi drum $t = 1\\text{ m} = 100\\text{ cm}$\n- $\\pi = \\frac{22}{7}$ dan $1\\text{ liter} = 1.000\\text{ cm}^3$\n\n**Ditanya:** Volume minyak tanah dalam drum (dalam liter).\n\n**Langkah Penyelesaian:**\n1. Samakan satuan: $r = \\frac{140}{2} = 70\\text{ cm}$ dan $t = 1\\text{ m} = 100\\text{ cm}$.\n2. Hitung volume tabung:\n$$V = \\pi r^2 t = \\frac{22}{7} \\times 70^2 \\times 100$$\n$$V = \\frac{22}{7} \\times 4.900 \\times 100 = 22 \\times 700 \\times 100 = 1.540.000\\text{ cm}^3$$\n3. Konversi ke liter dengan membagi $1.000$:\n$$\\text{Volume} = \\frac{1.540.000}{1.000} = 1.540\\text{ liter}$$\n\n**Jawaban:** Volume minyak dalam drum adalah 1.540 liter (Opsi C).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Drum Minyak Tabung",
              "caption": "*Diameter 140 cm (r = 70 cm), tinggi 1 meter (100 cm)",
              "solid": "cylinder",
              "radiusLabel": "r = 70 cm",
              "heightLabel": "t = 100 cm",
              "targetLabel": "Isi = ? liter"
            }
          }
        },
        {
          "id": "smp9-b2-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah tabung memiliki volume $1.232\\text{ cm}^3$ dan tinggi $8\\text{ cm}$. Jika $\\pi = \\frac{22}{7}$, panjang jari-jari alas tabung tersebut adalah...",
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
              "text": "14 cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus volume tabung $V = \\pi r^2 t$ untuk menentukan nilai $r^2$ terlebih dahulu, lalu tarik akarnya.",
          "bestSolution": "**Diketahui:**\n- Volume tabung $V = 1.232\\text{ cm}^3$\n- Tinggi tabung $t = 8\\text{ cm}$ dan $\\pi = \\frac{22}{7}$\n\n**Ditanya:** Panjang jari-jari alas tabung $r$.\n\n**Langkah Penyelesaian:**\n1. Dari rumus volume tabung $V = \\pi r^2 t$:\n$$1.232 = \\frac{22}{7} \\times r^2 \\times 8$$\n2. Kalikan kedua ruas dengan $\\frac{7}{22 \\times 8}$ untuk memperoleh $r^2$:\n$$r^2 = \\frac{1.232 \\times 7}{22 \\times 8} = \\frac{8.624}{176} = 49$$\n3. Tarik akar kuadrat:\n$$r = \\sqrt{49} = 7\\text{ cm}$$\n\n**Jawaban:** Panjang jari-jari alas tabung adalah 7 cm (Opsi C).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Jari-Jari Alas Tabung",
              "caption": "*Volume 1.232 cm³ dan tinggi 8 cm",
              "solid": "cylinder",
              "radiusLabel": "r = ? cm",
              "heightLabel": "t = 8 cm",
              "targetLabel": "r = ? cm"
            }
          }
        },
        {
          "id": "smp9-b2-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Luas selimut tabung yang berdiameter 14 cm dan tinggi 20 cm adalah... ($\\pi = \\frac{22}{7}$)",
          "options": [
            {
              "key": "A",
              "text": "880 cm²"
            },
            {
              "key": "B",
              "text": "840 cm²"
            },
            {
              "key": "C",
              "text": "920 cm²"
            },
            {
              "key": "D",
              "text": "780 cm²"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus luas selimut tabung $L_s = 2\\pi r t = \\pi d t$.",
          "bestSolution": "**Diketahui:**\n- Tabung dengan diameter $d = 14\\text{ cm}$ dan tinggi $t = 20\\text{ cm}$\n- $\\pi = \\frac{22}{7}$\n\n**Ditanya:** Luas selimut tabung.\n\n**Langkah Penyelesaian:**\n1. Luas selimut tabung dirumuskan $L_s = 2\\pi r t = \\pi d t$.\n2. Substitusikan nilai yang diketahui:\n$$L_s = \\frac{22}{7} \\times 14 \\times 20$$\n$$L_s = 22 \\times 2 \\times 20 = 44 \\times 20 = 880\\text{ cm}^2$$\n\n**Jawaban:** Luas selimut tabung adalah $880\\text{ cm}^2$ (Opsi A).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Luas Selimut Tabung",
              "caption": "*Diameter alas 14 cm (r = 7 cm) dan tinggi 20 cm",
              "solid": "cylinder",
              "radiusLabel": "d = 14 cm",
              "heightLabel": "t = 20 cm",
              "targetLabel": "Luas Selimut = ?"
            }
          }
        },
        {
          "id": "smp9-b2-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah kerucut memiliki jari-jari alas 5 cm dan panjang garis pelukis 13 cm. Tinggi kerucut tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "8 cm"
            },
            {
              "key": "B",
              "text": "12 cm"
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
          "correctAnswer": "B",
          "hint": "Tinggi, jari-jari, dan garis pelukis membentuk segitiga siku-siku dengan garis pelukis sebagai sisi miring: $t = \\sqrt{s^2 - r^2}$.",
          "bestSolution": "**Diketahui:**\n- Kerucut dengan jari-jari alas $r = 5\\text{ cm}$\n- Panjang garis pelukis $s = 13\\text{ cm}$\n\n**Ditanya:** Tinggi kerucut $t$.\n\n**Langkah Penyelesaian:**\n1. Pada kerucut berlaku hubungan $s^2 = r^2 + t^2$, sehingga:\n$$t = \\sqrt{s^2 - r^2}$$\n2. Substitusikan nilai $s = 13$ dan $r = 5$:\n$$t = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\text{ cm}$$\n\n**Jawaban:** Tinggi kerucut adalah 12 cm (Opsi B).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Tinggi Kerucut",
              "caption": "*Jari-jari alas 5 cm dan garis pelukis 13 cm",
              "solid": "cone",
              "radiusLabel": "r = 5 cm",
              "heightLabel": "t = ?",
              "slantLabel": "s = 13 cm",
              "targetLabel": "Tinggi t = ?"
            }
          }
        },
        {
          "id": "smp9-b2-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Volume kerucut dengan panjang jari-jari alas 7 cm dan tinggi 12 cm adalah... ($\\pi = \\frac{22}{7}$)",
          "options": [
            {
              "key": "A",
              "text": "528 cm³"
            },
            {
              "key": "B",
              "text": "640 cm³"
            },
            {
              "key": "C",
              "text": "580 cm³"
            },
            {
              "key": "D",
              "text": "616 cm³"
            }
          ],
          "correctAnswer": "D",
          "hint": "Volume kerucut $= \\frac{1}{3}\\pi r^2 t = \\frac{1}{3} \\times \\frac{22}{7} \\times 49 \\times 12$.",
          "bestSolution": "**Diketahui:**\n- Kerucut dengan jari-jari alas $r = 7\\text{ cm}$ dan tinggi $t = 12\\text{ cm}$\n- $\\pi = \\frac{22}{7}$\n\n**Ditanya:** Volume kerucut.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus volume kerucut $V = \\frac{1}{3}\\pi r^2 t$.\n2. Substitusikan nilai yang diketahui:\n$$V = \\frac{1}{3} \\times \\frac{22}{7} \\times 7^2 \\times 12$$\n$$V = \\frac{1}{3} \\times \\frac{22}{7} \\times 49 \\times 12 = \\frac{1}{3} \\times 154 \\times 12$$\n$$V = 154 \\times 4 = 616\\text{ cm}^3$$\n\n**Jawaban:** Volume kerucut adalah $616\\text{ cm}^3$ (Opsi D).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Volume Kerucut",
              "caption": "*Jari-jari alas 7 cm dan tinggi 12 cm",
              "solid": "cone",
              "radiusLabel": "r = 7 cm",
              "heightLabel": "t = 12 cm",
              "targetLabel": "Volume = ? cm³"
            }
          }
        },
        {
          "id": "smp9-b2-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Volume bola yang berjari-jari 21 cm dengan $\\pi = \\frac{22}{7}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "38.808 cm³"
            },
            {
              "key": "B",
              "text": "36.408 cm³"
            },
            {
              "key": "C",
              "text": "42.108 cm³"
            },
            {
              "key": "D",
              "text": "32.808 cm³"
            }
          ],
          "correctAnswer": "A",
          "hint": "Volume bola $= \\frac{4}{3}\\pi r^3 = \\frac{4}{3} \\times \\frac{22}{7} \\times 21^3$.",
          "bestSolution": "**Diketahui:**\n- Bola dengan jari-jari $r = 21\\text{ cm}$\n- $\\pi = \\frac{22}{7}$\n\n**Ditanya:** Volume bola.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus volume bola $V = \\frac{4}{3}\\pi r^3$.\n2. Hitung pangkat tiga jari-jari:\n$$21^3 = 21 \\times 21 \\times 21 = 9.261$$\n3. Substitusikan nilai yang diketahui:\n$$V = \\frac{4}{3} \\times \\frac{22}{7} \\times 9.261$$\n$$V = \\frac{88}{21} \\times 9.261 = 88 \\times 441 = 38.808\\text{ cm}^3$$\n\n**Jawaban:** Volume bola adalah $38.808\\text{ cm}^3$ (Opsi A).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Volume Bola",
              "caption": "*Jari-jari bola 21 cm",
              "solid": "sphere",
              "radiusLabel": "r = 21 cm",
              "targetLabel": "Volume = ? cm³"
            }
          }
        },
        {
          "id": "smp9-b2-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Luas permukaan setengah bola pejal (padat) yang berjari-jari 14 cm dengan $\\pi = \\frac{22}{7}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "1.848 cm²"
            },
            {
              "key": "B",
              "text": "1.232 cm²"
            },
            {
              "key": "C",
              "text": "616 cm²"
            },
            {
              "key": "D",
              "text": "2.464 cm²"
            }
          ],
          "correctAnswer": "A",
          "hint": "Luas permukaan setengah bola pejal terdiri atas luas setengah kulit bola ditambah luas lingkaran penutupnya.",
          "bestSolution": "**Diketahui:**\n- Setengah bola pejal dengan jari-jari $r = 14\\text{ cm}$\n- $\\pi = \\frac{22}{7}$\n\n**Ditanya:** Luas permukaan setengah bola pejal.\n\n**Langkah Penyelesaian:**\n1. Permukaan setengah bola pejal terdiri atas setengah kulit bola $2\\pi r^2$ dan satu lingkaran datar $\\pi r^2$, sehingga:\n$$L = 2\\pi r^2 + \\pi r^2 = 3\\pi r^2$$\n2. Substitusikan nilai yang diketahui:\n$$L = 3 \\times \\frac{22}{7} \\times 14^2 = 3 \\times \\frac{22}{7} \\times 196$$\n$$L = 3 \\times 22 \\times 28 = 3 \\times 616 = 1.848\\text{ cm}^2$$\n\n**Jawaban:** Luas permukaan setengah bola pejal adalah $1.848\\text{ cm}^2$ (Opsi A).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Luas Setengah Bola Pejal",
              "caption": "*Jari-jari 14 cm",
              "solid": "hemisphere",
              "radiusLabel": "r = 14 cm",
              "targetLabel": "Luas = ? cm²"
            }
          }
        },
        {
          "id": "smp9-b2-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah drum minyak berbentuk tabung berdiameter 70 cm dan tinggi 1 meter. Jika drum terisi penuh, volume minyak adalah... ($\\pi = \\frac{22}{7}$)",
          "options": [
            {
              "key": "A",
              "text": "350 liter"
            },
            {
              "key": "B",
              "text": "420 liter"
            },
            {
              "key": "C",
              "text": "385 liter"
            },
            {
              "key": "D",
              "text": "320 liter"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tentukan panjang jari-jari dari setengah diameternya dan samakan satuan ke cm, lalu hitung $V = \\pi r^2 t$ dan konversikan ke liter.",
          "bestSolution": "**Diketahui:**\n- Drum berbentuk tabung dengan diameter $70\\text{ cm}$, sehingga $r = 35\\text{ cm}$\n- Tinggi drum $t = 1\\text{ m} = 100\\text{ cm}$\n- $\\pi = \\frac{22}{7}$ dan $1\\text{ liter} = 1.000\\text{ cm}^3$\n\n**Ditanya:** Volume minyak dalam drum (dalam liter).\n\n**Langkah Penyelesaian:**\n1. Tentukan jari-jari dan samakan satuan tinggi ke cm: $r = \\frac{70}{2} = 35\\text{ cm}$ dan $t = 100\\text{ cm}$.\n2. Hitung volume tabung:\n$$V = \\frac{22}{7} \\times 35^2 \\times 100$$\n$$V = \\frac{22}{7} \\times 1.225 \\times 100 = 22 \\times 175 \\times 100 = 385.000\\text{ cm}^3$$\n3. Konversi ke liter:\n$$385.000\\text{ cm}^3 = \\frac{385.000}{1.000}\\text{ liter} = 385\\text{ liter}$$\n\n**Jawaban:** Volume minyak adalah 385 liter (Opsi C).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Drum Minyak (Diameter 70 cm)",
              "caption": "*Jari-jari 35 cm dan tinggi 1 meter (100 cm)",
              "solid": "cylinder",
              "radiusLabel": "r = 35 cm",
              "heightLabel": "t = 100 cm",
              "targetLabel": "Kapasitas = ? liter"
            }
          }
        },
        {
          "id": "smp9-b2-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah topi ulang tahun berbentuk kerucut memiliki diameter alas 14 cm dan garis pelukis 25 cm. Luas kertas karton minimal untuk membuat topi tersebut adalah... ($\\pi = \\frac{22}{7}$)",
          "options": [
            {
              "key": "A",
              "text": "550 cm²"
            },
            {
              "key": "B",
              "text": "500 cm²"
            },
            {
              "key": "C",
              "text": "600 cm²"
            },
            {
              "key": "D",
              "text": "450 cm²"
            }
          ],
          "correctAnswer": "A",
          "hint": "Topi ulang tahun tanpa alas: Luas selimut kerucut $= \\pi r s = \\frac{22}{7} \\times 7 \\times 25$.",
          "bestSolution": "**Diketahui:**\n- Topi ulang tahun berbentuk kerucut tanpa alas\n- Diameter alas $14\\text{ cm}$, sehingga $r = 7\\text{ cm}$\n- Garis pelukis $s = 25\\text{ cm}$ dan $\\pi = \\frac{22}{7}$\n\n**Ditanya:** Luas kertas karton minimal untuk membuat topi.\n\n**Langkah Penyelesaian:**\n1. Karena topi tidak memiliki alas, karton yang dibutuhkan seluas selimut kerucut:\n$$L_s = \\pi r s$$\n2. Substitusikan nilai yang diketahui:\n$$L_s = \\frac{22}{7} \\times 7 \\times 25$$\n$$L_s = 22 \\times 25 = 550\\text{ cm}^2$$\n\n**Jawaban:** Luas kertas karton minimal adalah $550\\text{ cm}^2$ (Opsi A).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Topi Ulang Tahun Kerucut (Tanpa Alas)",
              "caption": "*Diameter 14 cm (r = 7 cm) dan garis pelukis s = 25 cm",
              "solid": "cone",
              "radiusLabel": "r = 7 cm",
              "heightLabel": "t",
              "slantLabel": "s = 25 cm",
              "targetLabel": "Luas Karton = ?"
            }
          }
        },
        {
          "id": "smp9-b2-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah bola besi dimasukkan ke dalam tabung berisi air penuh. Jika jari-jari bola sama dengan jari-jari tabung yaitu 6 cm dan tinggi tabung 12 cm, perbandingan volume bola terhadap volume tabung adalah...",
          "options": [
            {
              "key": "A",
              "text": "1 : 2"
            },
            {
              "key": "B",
              "text": "3 : 4"
            },
            {
              "key": "C",
              "text": "1 : 3"
            },
            {
              "key": "D",
              "text": "2 : 3"
            }
          ],
          "correctAnswer": "D",
          "hint": "Nyatakan tinggi tabung sebagai $t = 2r$ (diameter bola), lalu bandingkan rumus $V_{\\text{bola}} = \\frac{4}{3}\\pi r^3$ dan $V_{\\text{tabung}} = \\pi r^2 t$ secara aljabar.",
          "bestSolution": "**Diketahui:**\n- Bola dan tabung memiliki jari-jari yang sama, yaitu $r = 6\\text{ cm}$\n- Tinggi tabung $t = 12\\text{ cm}$, sehingga $t = 2r$\n\n**Ditanya:** Perbandingan volume bola terhadap volume tabung.\n\n**Langkah Penyelesaian:**\n1. Tuliskan volume bola dan volume tabung:\n$$V_{\\text{bola}} = \\frac{4}{3}\\pi r^3$$\n$$V_{\\text{tabung}} = \\pi r^2 t = \\pi r^2(2r) = 2\\pi r^3$$\n2. Bagi volume bola dengan volume tabung:\n$$\\frac{V_{\\text{bola}}}{V_{\\text{tabung}}} = \\frac{\\frac{4}{3}\\pi r^3}{2\\pi r^3} = \\frac{4}{3} \\div 2 = \\frac{2}{3}$$\n3. Jadi perbandingan volume bola terhadap volume tabung adalah $2 : 3$.\n\n**Jawaban:** Perbandingan volume bola terhadap volume tabung adalah $2 : 3$ (Opsi D).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Bola Besi di Dalam Tabung Air",
              "caption": "*Jari-jari bola = jari-jari tabung (r = 6 cm), tinggi tabung = 12 cm",
              "solid": "sphere-in-cylinder",
              "radiusLabel": "r = 6 cm",
              "heightLabel": "t = 12 cm",
              "targetLabel": "V.Bola : V.Tabung = ?"
            }
          }
        },
        {
          "id": "smp9-b2-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Luas permukaan setengah bola padat (pejal) yang memiliki jari-jari 10 cm adalah... ($\\pi = 3{,}14$)",
          "options": [
            {
              "key": "A",
              "text": "628 cm²"
            },
            {
              "key": "B",
              "text": "942 cm²"
            },
            {
              "key": "C",
              "text": "314 cm²"
            },
            {
              "key": "D",
              "text": "1.256 cm²"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung luas permukaan setengah bola pejal sebagai jumlah luas lengkung ($2\\pi r^2$) dan luas lingkaran alasnya ($\\pi r^2$).",
          "bestSolution": "**Diketahui:**\n- Setengah bola padat (pejal) dengan jari-jari $r = 10\\text{ cm}$\n- $\\pi = 3{,}14$\n\n**Ditanya:** Luas permukaan setengah bola padat.\n\n**Langkah Penyelesaian:**\n1. Permukaan setengah bola pejal terdiri atas bagian lengkung $2\\pi r^2$ dan lingkaran alas $\\pi r^2$, sehingga:\n$$L = 2\\pi r^2 + \\pi r^2 = 3\\pi r^2$$\n2. Substitusikan nilai yang diketahui:\n$$L = 3 \\times 3{,}14 \\times 10^2 = 3 \\times 3{,}14 \\times 100$$\n$$L = 3 \\times 314 = 942\\text{ cm}^2$$\n\n**Jawaban:** Luas permukaan setengah bola padat adalah $942\\text{ cm}^2$ (Opsi B).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Setengah Bola Padat (Pejal)",
              "caption": "*Luas permukaan lengkung kubah ditambah bidang lingkaran alas (r = 10 cm)",
              "solid": "hemisphere",
              "radiusLabel": "r = 10 cm",
              "targetLabel": "Luas Pejal = ? cm²"
            }
          }
        },
        {
          "id": "smp9-b2-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jika jari-jari sebuah tabung diperbesar menjadi 2 kali semula dan tingginya diperkecil menjadi $\\frac{1}{2}$ kali semula, perbandingan volume tabung setelah perubahan terhadap volume semula adalah...",
          "options": [
            {
              "key": "A",
              "text": "4 : 1"
            },
            {
              "key": "B",
              "text": "1 : 1"
            },
            {
              "key": "C",
              "text": "2 : 1"
            },
            {
              "key": "D",
              "text": "1 : 2"
            }
          ],
          "correctAnswer": "C",
          "hint": "Substitusikan jari-jari $2r$ dan tinggi $\\frac{1}{2}t$ ke dalam rumus volume tabung $V_2 = \\pi R^2 T$, lalu nyatakan hasilnya dalam $V_1 = \\pi r^2 t$.",
          "bestSolution": "**Diketahui:**\n- Tabung mula-mula berjari-jari $r$ dan tinggi $t$, dengan volume $V_1 = \\pi r^2 t$\n- Jari-jari baru $2r$ dan tinggi baru $\\frac{1}{2}t$\n\n**Ditanya:** Perbandingan volume tabung setelah perubahan terhadap volume semula.\n\n**Langkah Penyelesaian:**\n1. Hitung volume tabung setelah perubahan:\n$$V_2 = \\pi (2r)^2 \\left(\\frac{1}{2}t\\right)$$\n$$V_2 = \\pi \\cdot 4r^2 \\cdot \\frac{1}{2}t = 2\\pi r^2 t$$\n2. Nyatakan hasilnya dalam volume semula $V_1$:\n$$V_2 = 2(\\pi r^2 t) = 2V_1$$\n3. Jadi perbandingan volume setelah perubahan terhadap volume semula adalah $2 : 1$.\n\n**Jawaban:** Perbandingan volumenya adalah $2 : 1$ (Opsi C).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Perubahan Dimensi Tabung",
              "caption": "*Jari-jari diperbesar 2x dan tinggi diperkecil 1/2x",
              "solid": "cylinder",
              "radiusLabel": "r → 2r",
              "heightLabel": "t → 1/2 t",
              "targetLabel": "Rasio V₂ : V₁ = ?"
            }
          }
        },
        {
          "id": "smp9-b2-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah bandul timah padat dibentuk dari gabungan kerucut dan belahan bola dengan jari-jari sama yaitu 7 cm. Jika tinggi kerucut 24 cm, volume bandul tersebut adalah... ($\\pi = \\frac{22}{7}$)",
          "options": [
            {
              "key": "A",
              "text": "1.840,33 cm³"
            },
            {
              "key": "B",
              "text": "1.950,67 cm³"
            },
            {
              "key": "C",
              "text": "2.100,50 cm³"
            },
            {
              "key": "D",
              "text": "1.750,25 cm³"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung volume kerucut dan setengah bola secara terpisah menggunakan rumus masing-masing, kemudian jumlahkan keduanya.",
          "bestSolution": "**Diketahui:**\n- Bandul gabungan kerucut dan setengah bola dengan jari-jari $r = 7\\text{ cm}$\n- Tinggi kerucut $t = 24\\text{ cm}$ dan $\\pi = \\frac{22}{7}$\n\n**Ditanya:** Volume total bandul.\n\n**Langkah Penyelesaian:**\n1. Hitung volume kerucut:\n$$V_{\\text{kerucut}} = \\frac{1}{3}\\pi r^2 t = \\frac{1}{3} \\times \\frac{22}{7} \\times 7^2 \\times 24$$\n$$V_{\\text{kerucut}} = \\frac{1}{3} \\times 154 \\times 24 = 154 \\times 8 = 1.232\\text{ cm}^3$$\n2. Hitung volume setengah bola:\n$$V_{\\text{setengah bola}} = \\frac{2}{3}\\pi r^3 = \\frac{2}{3} \\times \\frac{22}{7} \\times 343$$\n$$V_{\\text{setengah bola}} = \\frac{2}{3} \\times 22 \\times 49 = \\frac{2.156}{3} \\approx 718{,}67\\text{ cm}^3$$\n3. Jumlahkan kedua volume:\n$$V_{\\text{total}} = 1.232 + 718{,}67 = 1.950{,}67\\text{ cm}^3$$\n\n**Jawaban:** Volume bandul tersebut adalah $1.950{,}67\\text{ cm}^3$ (Opsi B).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Bandul Timah Gabungan",
              "caption": "*Kerucut (t = 24 cm) menempel pada belahan setengah bola (r = 7 cm)",
              "solid": "composite-cone-sphere",
              "radiusLabel": "r = 7 cm",
              "heightLabel": "t = 24 cm",
              "targetLabel": "V.Total = ? cm³"
            }
          }
        },
        {
          "id": "smp9-b2-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah tangki air berbentuk tabung dengan jari-jari 1,4 meter dan tinggi 2 meter bocor sehingga air berkurang sebanyak 308 liter per jam. Waktu yang dibutuhkan agar air di dalam tangki yang semula penuh menjadi kosong adalah... ($\\pi = \\frac{22}{7}$)",
          "options": [
            {
              "key": "A",
              "text": "35 jam"
            },
            {
              "key": "B",
              "text": "40 jam"
            },
            {
              "key": "C",
              "text": "45 jam"
            },
            {
              "key": "D",
              "text": "50 jam"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung volume tabung dalam meter kubik, konversikan ke liter, lalu bagi dengan debit kebocoran per jam.",
          "bestSolution": "**Diketahui:**\n- Tangki berbentuk tabung dengan jari-jari $r = 1{,}4\\text{ m}$ dan tinggi $t = 2\\text{ m}$\n- $\\pi = \\frac{22}{7}$ dan $1\\text{ m}^3 = 1.000\\text{ liter}$\n- Debit kebocoran $308\\text{ liter/jam}$\n\n**Ditanya:** Waktu yang dibutuhkan agar tangki yang semula penuh menjadi kosong.\n\n**Langkah Penyelesaian:**\n1. Hitung volume tangki dalam satuan meter kubik:\n$$V = \\frac{22}{7} \\times (1{,}4)^2 \\times 2 = \\frac{22}{7} \\times 1{,}96 \\times 2$$\n$$V = \\frac{22}{7} \\times 3{,}92 = 12{,}32\\text{ m}^3$$\n2. Konversi volume ke liter:\n$$12{,}32\\text{ m}^3 = 12{,}32 \\times 1.000\\text{ liter} = 12.320\\text{ liter}$$\n3. Bagi volume dengan debit kebocoran untuk memperoleh waktu:\n$$t = \\frac{12.320}{308} = 40\\text{ jam}$$\n\n**Jawaban:** Waktu yang dibutuhkan adalah 40 jam (Opsi B).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Tangki Air Tabung Bocor",
              "caption": "*Jari-jari 1,4 m dan tinggi 2 m (debit bocor 308 liter/jam)",
              "solid": "cylinder",
              "radiusLabel": "r = 1,4 m",
              "heightLabel": "t = 2 m",
              "targetLabel": "Waktu Kosong = ?"
            }
          }
        },
        {
          "id": "smp9-b2-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Suatu kerucut terpancung memiliki jari-jari lingkaran alas 10 cm, jari-jari lingkaran atas 4 cm, dan tinggi 8 cm. Volume kerucut terpancung tersebut adalah... ($\\pi = 3{,}14$)",
          "options": [
            {
              "key": "A",
              "text": "1.250,50 cm³"
            },
            {
              "key": "B",
              "text": "1.420,10 cm³"
            },
            {
              "key": "C",
              "text": "1.180,60 cm³"
            },
            {
              "key": "D",
              "text": "1.306,24 cm³"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus volume kerucut terpancung: $V = \\frac{1}{3}\\pi t(R^2 + Rr + r^2)$.",
          "bestSolution": "**Diketahui:**\n- Kerucut terpancung dengan jari-jari alas $R = 10\\text{ cm}$ dan jari-jari atas $r = 4\\text{ cm}$\n- Tinggi $t = 8\\text{ cm}$ dan $\\pi = 3{,}14$\n\n**Ditanya:** Volume kerucut terpancung.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus volume kerucut terpancung:\n$$V = \\frac{1}{3}\\pi t (R^2 + Rr + r^2)$$\n2. Hitung bagian dalam kurung terlebih dahulu:\n$$R^2 + Rr + r^2 = 10^2 + (10)(4) + 4^2 = 100 + 40 + 16 = 156$$\n3. Substitusikan nilai yang diketahui:\n$$V = \\frac{1}{3} \\times 3{,}14 \\times 8 \\times 156$$\n$$V = \\frac{1}{3} \\times 25{,}12 \\times 156 = 25{,}12 \\times 52$$\n$$V = 1.306{,}24\\text{ cm}^3$$\n\n**Jawaban:** Volume kerucut terpancung adalah $1.306{,}24\\text{ cm}^3$ (Opsi D).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Kerucut Terpancung",
              "caption": "*Jari-jari alas R = 10 cm, jari-jari atas r = 4 cm, tinggi t = 8 cm",
              "solid": "frustum-cone",
              "radiusTopLabel": "r = 4 cm",
              "radiusBottomLabel": "R = 10 cm",
              "heightLabel": "t = 8 cm",
              "targetLabel": "Volume = ? cm³"
            }
          }
        },
        {
          "id": "smp9-b2-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah kawat silinder tembaga memiliki panjang 100 meter (10.000 cm) dan jari-jari penampang 0,1 cm. Jika massa jenis tembaga adalah $8{,}9\\text{ g/cm}^3$, massa kawat tersebut dengan $\\pi = 3{,}14$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "2.540,0 gram"
            },
            {
              "key": "B",
              "text": "2.980,0 gram"
            },
            {
              "key": "C",
              "text": "3.140,0 gram"
            },
            {
              "key": "D",
              "text": "2.794,6 gram"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung terlebih dahulu volume kawat berbentuk tabung dengan $V = \\pi r^2 t$, kemudian kalikan dengan massa jenis logam.",
          "bestSolution": "**Diketahui:**\n- Kawat berbentuk silinder dengan panjang $100\\text{ m} = 10.000\\text{ cm}$\n- Jari-jari penampang $r = 0{,}1\\text{ cm}$\n- Massa jenis tembaga $\\rho = 8{,}9\\text{ g/cm}^3$ dan $\\pi = 3{,}14$\n\n**Ditanya:** Massa kawat tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung volume kawat yang berbentuk tabung:\n$$V = \\pi r^2 t = 3{,}14 \\times (0{,}1)^2 \\times 10.000$$\n$$V = 3{,}14 \\times 0{,}01 \\times 10.000 = 314\\text{ cm}^3$$\n2. Hitung massa dengan mengalikan massa jenis dan volume:\n$$m = \\rho \\times V = 8{,}9 \\times 314$$\n$$m = 2.794{,}6\\text{ gram}$$\n\n**Jawaban:** Massa kawat tersebut adalah $2.794{,}6\\text{ gram}$ (Opsi D).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Kawat Silinder Tembaga",
              "caption": "*Panjang kawat 100 meter (10.000 cm) dan jari-jari penampang 0,1 cm",
              "solid": "cylinder",
              "radiusLabel": "r = 0,1 cm",
              "heightLabel": "p = 10.000 cm",
              "targetLabel": "Massa = ? gram"
            }
          }
        }
      ]
    },
    {
      "id": "smp9-bab3-transformasi-geometri",
      "title": "Bab 3: Transformasi Geometri",
      "summary": {
        "overview": "Pernahkah kalian mengamati bayangan wajah sendiri saat berdiri di depan cermin datar? Mengapa bayangan tampak berada pada jarak yang sama persis di belakang cermin namun posisinya bertukar kiri dan kanan? Atau pernahkah kalian melihat motif kain batik tradisional Nusantara yang mengulang bentuk bunga yang sama setelah digeser, diputar, atau diperbesar ukurannya? Fenomena visual perpindahan posisi dan ukuran objek geometri ini dipelajari dalam Transformasi Geometri.\n\nDalam dunia animasi komputer, pemrograman game, hingga desain grafis digital, transformasi geometri adalah tulang punggung perangkat lunak render. Ketika sebuah mobil dalam video game melaju di jalan (pergeseran koordinat), ban mobil berputar mengelilingi porosnya (perputaran sudut), kaca spion merefleksikan pemandangan jalan di belakang (pencerminan garis), dan objek kamera mendekat melakukan zooming (perbesaran skala), seluruh gerakan tersebut dieksekusi secara matematis melalui rumus transformasi geometri.\n\nBab ini membimbing siswa Kelas 9 memahami empat pilar transformasi geometri pada bidang Cartesius: (1) Translasi (pergeseran posisi sejauh vektor tertentu); (2) Refleksi (pencerminan terhadap titik asal, sumbu-$x$, sumbu-$y$, garis $y=x$, atau garis $y=-x$); (3) Rotasi (perputaran terhadap pusat titik tertentu dengan sudut $90^\\circ$ atau $180^\\circ$); serta (4) Dilatasi (perbesaran atau perkecilan ukuran dengan faktor skala $k$).",
        "coreConcepts": [
          "Translasi (Pergeseran): Menggeser setiap titik $(x, y)$ sejauh vektor $T = \\begin{pmatrix} a \\\\ b \\end{pmatrix}$. Bayangan titik: $A'(x + a, y + b)$. Sifat: bentuk dan ukuran bangun tidak berubah sama sekali (isometri).",
          "Refleksi (Pencerminan): Membalikkan posisi objek terhadap garis cermin tertentu:\n- Terhadap sumbu-$x$: $(x, -y)$\n- Terhadap sumbu-$y$: $(-x, y)$\n- Terhadap garis $y = x$: $(y, x)$\n- Terhadap garis $y = -x$: $(-y, -x)$\n- Terhadap titik asal $(0, 0)$: $(-x, -y)$.",
          "Rotasi (Perputaran): Memutar objek sejauh sudut $\\alpha$ terhadap pusat $O(0,0)$ (arah berlawanan jarum jam bernilai positif):\n- Rotasi $[O, +90^\\circ]$: $(-y, x)$\n- Rotasi $[O, 180^\\circ]$: $(-x, -y)$\n- Rotasi $[O, -90^\\circ]$: $(y, -x)$.",
          "Dilatasi (Perkalian Skala): Mengubah ukuran bangun dengan faktor skala $k$ terhadap pusat $O(0, 0)$: $A'(kx, ky)$. Jika $|k| > 1$ bangun diperbesar; jika $0 < |k| < 1$ bangun diperkecil."
        ],
        "workedExamples": [
          {
            "title": "Bayangan Titik oleh Translasi Berurutan",
            "problem": "Titik $P(3, -5)$ ditranslasikan oleh $T_1 = \\begin{pmatrix} -2 \\\\ 4 \\end{pmatrix}$, kemudian dilanjutkan oleh translasi $T_2 = \\begin{pmatrix} 5 \\\\ 1 \\end{pmatrix}$. Tentukan koordinat akhir bayangan titik $P$.",
            "solution": "Langkah 1: Gabungkan kedua vektor translasi:\n$$T = T_1 + T_2 = \\begin{pmatrix} -2 + 5 \\\\ 4 + 1 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 5 \\end{pmatrix}$$\n\nLangkah 2: Terapkan translasi gabungan pada titik $P(3, -5)$:\n$$x' = 3 + 3 = 6$$\n$$y' = -5 + 5 = 0$$\nKoordinat akhir bayangan titik adalah **$P''(6, 0)$**."
          },
          {
            "title": "Refleksi terhadap Garis y = x dilanjutkan Dilatasi",
            "problem": "Titik $A(2, -4)$ dicerminkan terhadap garis $y = x$, kemudian didilatasikan terhadap pusat $O(0,0)$ dengan faktor skala $k = 3$. Tentukan koordinat akhir titik tersebut.",
            "solution": "Langkah 1: Refleksi titik $A(2, -4)$ terhadap garis $y = x$ menukar nilai absis dan ordinat:\n$$(x, y) \\to (y, x) \\implies A'(-4, 2)$$\n\nLangkah 2: Dilatasi titik $A'(-4, 2)$ dengan faktor skala $k = 3$:\n$$A''(k \\cdot x', k \\cdot y') = A''(3(-4), 3(2)) = A''(-12, 6)$$\nKoordinat akhir bayangan titik adalah **$A''(-12, 6)$**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Translasi",
            "formula": "(x', y') = (x + a, y + b)"
          },
          {
            "label": "Refleksi Sumbu-X",
            "formula": "(x', y') = (x, -y)"
          },
          {
            "label": "Refleksi Garis y = x",
            "formula": "(x', y') = (y, x)"
          },
          {
            "label": "Rotasi [O, 90°]",
            "formula": "(x', y') = (-y, x)"
          },
          {
            "label": "Dilatasi [O, k]",
            "formula": "(x', y') = (kx, ky)"
          }
        ],
        "misconceptions": [
          "Tertukar antara sudut putaran rotasi positif dan negatif: sudut positif berlawanan arah jarum jam, sedangkan sudut negatif searah jarum jam.",
          "Tertukar koordinat bayangan refleksi garis $y = x$ dengan $y = -x$: pada $y=x$ tanda tidak berubah $(y, x)$, sedangkan pada $y=-x$ tandanya dinegatifkan $(-y, -x)$."
        ],
        "tutorTip": "Ingat rumus praktis rotasi pusat $O(0,0)$: Rotasi $90^\\circ$ berlawanan arah jarum jam membalik posisi dan mengubah tanda $y$ pertama menjadi $(-y, x)$!"
      },
      "questions": [
        {
          "id": "smp9-b3-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bayangan titik $A(3, -5)$ oleh translasi $T = \\begin{pmatrix} -2 \\\\ 7 \\end{pmatrix}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(5, 2)$"
            },
            {
              "key": "B",
              "text": "$(1, -12)$"
            },
            {
              "key": "C",
              "text": "$(-6, -35)$"
            },
            {
              "key": "D",
              "text": "$(1, 2)$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Untuk mencari bayangan titik $(x, y)$ oleh translasi $\\begin{pmatrix} a \\\\ b \\end{pmatrix}$, jumlahkan komponen absis dengan $a$ dan komponen ordinat dengan $b$ menggunakan aturan $(x, y) \\to (x + a, y + b)$.",
          "bestSolution": "**Diketahui:**\n- Titik $A(3, -5)$.\n- Vektor translasi $T = \\begin{pmatrix} -2 \\\\ 7 \\end{pmatrix}$, sehingga $a = -2$ dan $b = 7$.\n\n**Ditanya:** Koordinat bayangan titik $A$ setelah ditranslasikan oleh $T$.\n\n**Langkah Penyelesaian:**\n1. Translasi titik $(x, y)$ oleh vektor $\\begin{pmatrix} a \\\\ b \\end{pmatrix}$ berlaku aturan $(x, y) \\to (x + a, y + b)$.\n2. Substitusikan absis awal ke komponen translasi:\n$$x' = 3 + (-2) = 1$$\n3. Substitusikan ordinat awal ke komponen translasi:\n$$y' = -5 + 7 = 2$$\n4. Diperoleh bayangan $A'(1, 2)$.\n\n**Jawaban:** Bayangan titik $A$ adalah $(1, 2)$ (Opsi D).",
          "visual": {
            "type": "cartesian-plot",
            "props": {
              "title": "Translasi Titik pada Bidang Kartesius",
              "caption": "*Titik A(3, -5) bergeser sejauh vektor T(-2, 7)",
              "points": [
                {
                  "x": 3,
                  "y": -5,
                  "label": "A(3, -5)"
                }
              ],
              "targetPoint": {
                "label": "A'(?, ?)"
              }
            }
          }
        },
        {
          "id": "smp9-b3-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bayangan titik $B(-4, 6)$ jika dicerminkan terhadap sumbu-$x$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(4, 6)$"
            },
            {
              "key": "B",
              "text": "$(4, -6)$"
            },
            {
              "key": "C",
              "text": "$(6, -4)$"
            },
            {
              "key": "D",
              "text": "$(-4, -6)$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Pencerminan terhadap sumbu-$x$ mengubah tanda $y$ menjadi lawannya: $(x, y) \\to (x, -y)$.",
          "bestSolution": "**Diketahui:**\n- Titik $B(-4, 6)$.\n- Pencerminan dilakukan terhadap sumbu-$x$.\n\n**Ditanya:** Koordinat bayangan titik $B$.\n\n**Langkah Penyelesaian:**\n1. Pencerminan terhadap sumbu-$x$ mengikuti aturan $(x, y) \\to (x, -y)$: absis tetap dan ordinat berubah tanda.\n2. Absis titik tetap:\n$$x' = -4$$\n3. Ordinat titik menjadi lawannya:\n$$y' = -(6) = -6$$\n4. Jadi bayangan titik $B$ adalah $B'(-4, -6)$.\n\n**Jawaban:** Bayangan titik $B$ adalah $(-4, -6)$ (Opsi D).",
          "visual": {
            "type": "cartesian-plot",
            "props": {
              "title": "Refleksi terhadap Sumbu-X",
              "caption": "*Pencerminan titik B(-4, 6) menghasilkan bayangan dengan ordinat berlawanan tanda",
              "points": [
                {
                  "x": -4,
                  "y": 6,
                  "label": "B(-4, 6)"
                }
              ],
              "mirrorLine": {
                "type": "axis-x",
                "label": "Cermin Sumbu-X"
              },
              "targetPoint": {
                "label": "B'(?, ?)"
              }
            }
          }
        },
        {
          "id": "smp9-b3-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Titik $P(5, 2)$ dirotasikan sebesar $90^\\circ$ berlawanan arah jarum jam dengan pusat $O(0,0)$. Koordinat bayangan titik $P$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(2, -5)$"
            },
            {
              "key": "B",
              "text": "$(-2, 5)$"
            },
            {
              "key": "C",
              "text": "$(-5, -2)$"
            },
            {
              "key": "D",
              "text": "$(2, 5)$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Rumus rotasi $[O, 90^\\circ]$ berlawanan arah jarum jam: $(x, y) \\to (-y, x)$.",
          "bestSolution": "**Diketahui:**\n- Titik $P(5, 2)$.\n- Rotasi sebesar $90^\\circ$ berlawanan arah jarum jam dengan pusat $O(0, 0)$.\n\n**Ditanya:** Koordinat bayangan titik $P$.\n\n**Langkah Penyelesaian:**\n1. Rotasi $[O, 90^\\circ]$ berlawanan arah jarum jam memiliki aturan $(x, y) \\to (-y, x)$.\n2. Tentukan nilai awal: $x = 5$ dan $y = 2$.\n3. Substitusikan ke aturan rotasi:\n$$x' = -y = -2, \\qquad y' = x = 5$$\n4. Jadi koordinat bayangan titik $P$ adalah $P'(-2, 5)$.\n\n**Jawaban:** Koordinat bayangan titik $P$ adalah $(-2, 5)$ (Opsi B).",
          "visual": {
            "type": "cartesian-plot",
            "props": {
              "title": "Rotasi 90° Berlawanan Jarum Jam Pusat O(0, 0)",
              "caption": "*Titik P(5, 2) diputar sebesar 90° CCW",
              "points": [
                {
                  "x": 5,
                  "y": 2,
                  "label": "P(5, 2)"
                }
              ],
              "targetPoint": {
                "label": "P'(?, ?)"
              }
            }
          }
        },
        {
          "id": "smp9-b3-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Titik $K(-2, 3)$ didilatasikan dengan faktor skala $k = -3$ terhadap pusat $O(0,0)$, kemudian bayangannya dicerminkan terhadap garis $y = x$. Koordinat akhir titik $K$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$(-9, 6)$"
            },
            {
              "key": "B",
              "text": "$(6, -9)$"
            },
            {
              "key": "C",
              "text": "$(-6, 9)$"
            },
            {
              "key": "D",
              "text": "$(9, -6)$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Lakukan transformasi secara berurutan: tentukan terlebih dahulu bayangan dilatasi dengan pusat $O(0, 0)$ dan faktor skala $k$ menggunakan aturan $(x, y) \\to (kx, ky)$, lalu cerminkan hasilnya terhadap garis $y = x$ dengan menukar posisi absis dan ordinatnya.",
          "bestSolution": "**Diketahui:**\n- Titik $K(-2, 3)$.\n- Dilatasi dengan pusat $O(0, 0)$ dan faktor skala $k = -3$.\n- Dilanjutkan pencerminan terhadap garis $y = x$.\n\n**Ditanya:** Koordinat akhir titik $K$ setelah kedua transformasi.\n\n**Langkah Penyelesaian:**\n1. Dilatasi dengan pusat $O(0, 0)$ dan faktor skala $k$ berlaku $(x, y) \\to (kx, ky)$.\n2. Hitung bayangan dilatasi $K'$:\n$$K' = (k x, k y) = (-3(-2), -3(3)) = (6, -9)$$\n3. Pencerminan terhadap garis $y = x$ berlaku $(x, y) \\to (y, x)$.\n4. Tukar absis dan ordinat titik $K'(6, -9)$:\n$$K'' = (-9, 6)$$\n5. Koordinat akhir titik $K$ adalah $(-9, 6)$.\n\n**Jawaban:** Koordinat akhir titik $K$ adalah $(-9, 6)$ (Opsi A)."
        },
        {
          "id": "smp9-b3-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bayangan titik $A(2, 5)$ yang ditranslasikan oleh $T = \\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "A'(5, 7)"
            },
            {
              "key": "B",
              "text": "A'(5, 3)"
            },
            {
              "key": "C",
              "text": "A'(-1, 7)"
            },
            {
              "key": "D",
              "text": "A'(6, -10)"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jumlahkan masing-masing komponen koordinat awal $(x, y)$ dengan komponen vektor translasi $\\begin{pmatrix} a \\\\ b \\end{pmatrix}$ menggunakan rumus $(x, y) \\to (x + a, y + b)$.",
          "bestSolution": "**Diketahui:**\n- Titik $A(2, 5)$.\n- Vektor translasi $T = \\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix}$.\n\n**Ditanya:** Koordinat bayangan titik $A$ setelah ditranslasikan.\n\n**Langkah Penyelesaian:**\n1. Translasi memakai aturan $(x, y) \\to (x + a, y + b)$ dengan $a = 3$ dan $b = -2$.\n2. Hitung absis bayangan:\n$$x' = 2 + 3 = 5$$\n3. Hitung ordinat bayangan:\n$$y' = 5 + (-2) = 3$$\n4. Jadi bayangan titik $A$ adalah $A'(5, 3)$.\n\n**Jawaban:** Bayangan titik $A$ adalah $A'(5, 3)$ (Opsi B).",
          "visual": {
            "type": "cartesian-plot",
            "props": {
              "title": "Translasi Vektor T(3, -2)",
              "caption": "*Pergeseran titik A(2, 5)",
              "points": [
                {
                  "x": 2,
                  "y": 5,
                  "label": "A(2, 5)"
                }
              ],
              "targetPoint": {
                "label": "A'(?, ?)"
              }
            }
          }
        },
        {
          "id": "smp9-b3-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bayangan titik $B(-4, 7)$ yang direfleksikan terhadap sumbu-$X$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "B'(4, 7)"
            },
            {
              "key": "B",
              "text": "B'(-4, -7)"
            },
            {
              "key": "C",
              "text": "B'(4, -7)"
            },
            {
              "key": "D",
              "text": "B'(-7, -4)"
            }
          ],
          "correctAnswer": "B",
          "hint": "Refleksi terhadap sumbu-$X$: $(x, y) \\to (x, -y)$.",
          "bestSolution": "**Diketahui:**\n- Titik $B(-4, 7)$.\n- Pencerminan terhadap sumbu-$X$.\n\n**Ditanya:** Koordinat bayangan titik $B$.\n\n**Langkah Penyelesaian:**\n1. Refleksi terhadap sumbu-$X$ memiliki aturan $(x, y) \\to (x, -y)$, yaitu absis dipertahankan dan ordinat diubah tandanya.\n2. Absis bayangan:\n$$x' = -4$$\n3. Ordinat bayangan:\n$$y' = -(7) = -7$$\n4. Jadi bayangan titik $B$ adalah $B'(-4, -7)$.\n\n**Jawaban:** Bayangan titik $B$ adalah $B'(-4, -7)$ (Opsi B)."
        },
        {
          "id": "smp9-b3-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bayangan titik $C(3, -8)$ yang direfleksikan terhadap sumbu-$Y$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "C'(-3, -8)"
            },
            {
              "key": "B",
              "text": "C'(3, 8)"
            },
            {
              "key": "C",
              "text": "C'(-3, 8)"
            },
            {
              "key": "D",
              "text": "C'(-8, 3)"
            }
          ],
          "correctAnswer": "A",
          "hint": "Refleksi terhadap sumbu-$Y$: $(x, y) \\to (-x, y)$.",
          "bestSolution": "**Diketahui:**\n- Titik $C(3, -8)$.\n- Pencerminan terhadap sumbu-$Y$.\n\n**Ditanya:** Koordinat bayangan titik $C$.\n\n**Langkah Penyelesaian:**\n1. Refleksi terhadap sumbu-$Y$ mengikuti aturan $(x, y) \\to (-x, y)$: absis berubah tanda, sedangkan ordinat tetap.\n2. Absis bayangan:\n$$x' = -(3) = -3$$\n3. Ordinat bayangan:\n$$y' = -8$$\n4. Jadi bayangan titik $C$ adalah $C'(-3, -8)$.\n\n**Jawaban:** Bayangan titik $C$ adalah $C'(-3, -8)$ (Opsi A).",
          "visual": {
            "type": "cartesian-plot",
            "props": {
              "title": "Refleksi terhadap Sumbu-Y",
              "caption": "*Pencerminan titik C(3, -8) terhadap sumbu vertikal Y",
              "points": [
                {
                  "x": 3,
                  "y": -8,
                  "label": "C(3, -8)"
                }
              ],
              "mirrorLine": {
                "type": "axis-y",
                "label": "Cermin Sumbu-Y"
              },
              "targetPoint": {
                "label": "C'(?, ?)"
              }
            }
          }
        },
        {
          "id": "smp9-b3-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bayangan titik $D(5, 2)$ yang direfleksikan terhadap garis $y = x$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "D'(-5, -2)"
            },
            {
              "key": "B",
              "text": "D'(-2, -5)"
            },
            {
              "key": "C",
              "text": "D'(2, 5)"
            },
            {
              "key": "D",
              "text": "D'(5, -2)"
            }
          ],
          "correctAnswer": "C",
          "hint": "Refleksi terhadap garis $y = x$: $(x, y) \\to (y, x)$.",
          "bestSolution": "**Diketahui:**\n- Titik $D(5, 2)$.\n- Pencerminan terhadap garis $y = x$.\n\n**Ditanya:** Koordinat bayangan titik $D$.\n\n**Langkah Penyelesaian:**\n1. Refleksi terhadap garis $y = x$ berlaku aturan $(x, y) \\to (y, x)$, artinya absis dan ordinat ditukar posisinya.\n2. Dengan $x = 5$ dan $y = 2$, diperoleh:\n$$x' = y = 2, \\qquad y' = x = 5$$\n3. Jadi bayangan titik $D$ adalah $D'(2, 5)$.\n\n**Jawaban:** Bayangan titik $D$ adalah $D'(2, 5)$ (Opsi C).",
          "visual": {
            "type": "cartesian-plot",
            "props": {
              "title": "Refleksi terhadap Garis y = x",
              "caption": "*Pencerminan titik D(5, 2) menghasilkan pertukaran koordinat (x, y)",
              "points": [
                {
                  "x": 5,
                  "y": 2,
                  "label": "D(5, 2)"
                }
              ],
              "mirrorLine": {
                "type": "y=x",
                "label": "Garis y = x"
              },
              "targetPoint": {
                "label": "D'(?, ?)"
              }
            }
          }
        },
        {
          "id": "smp9-b3-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bayangan titik $P(4, -3)$ yang dirotasikan sejauh $90^\\circ$ berlawanan arah jarum jam dengan pusat $O(0, 0)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "P'(-3, -4)"
            },
            {
              "key": "B",
              "text": "P'(-4, 3)"
            },
            {
              "key": "C",
              "text": "P'(3, 4)"
            },
            {
              "key": "D",
              "text": "P'(4, 3)"
            }
          ],
          "correctAnswer": "C",
          "hint": "Rotasi $[O, 90^\\circ]$: $(x, y) \\to (-y, x)$.",
          "bestSolution": "**Diketahui:**\n- Titik $P(4, -3)$.\n- Rotasi sejauh $90^\\circ$ berlawanan arah jarum jam dengan pusat $O(0, 0)$.\n\n**Ditanya:** Koordinat bayangan titik $P$.\n\n**Langkah Penyelesaian:**\n1. Rotasi $[O, 90^\\circ]$ berlawanan arah jarum jam berlaku $(x, y) \\to (-y, x)$.\n2. Substitusikan $x = 4$ dan $y = -3$ ke aturan tersebut:\n$$x' = -(-3) = 3$$\n$$y' = 4$$\n3. Jadi bayangan titik $P$ adalah $P'(3, 4)$.\n\n**Jawaban:** Bayangan titik $P$ adalah $P'(3, 4)$ (Opsi C)."
        },
        {
          "id": "smp9-b3-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Titik $Q(-2, 6)$ didilatasikan dengan pusat $O(0, 0)$ dan faktor skala $k = 3$. Koordinat bayangan titik $Q$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "Q'(-6, 2)"
            },
            {
              "key": "B",
              "text": "Q'(1, 9)"
            },
            {
              "key": "C",
              "text": "Q'(6, -18)"
            },
            {
              "key": "D",
              "text": "Q'(-6, 18)"
            }
          ],
          "correctAnswer": "D",
          "hint": "Pada dilatasi dengan pusat $O(0, 0)$ dan faktor skala $k$, kalikan masing-masing koordinat titik asal dengan $k$ menggunakan aturan $(x, y) \\to (kx, ky)$.",
          "bestSolution": "**Diketahui:**\n- Titik $Q(-2, 6)$.\n- Dilatasi dengan pusat $O(0, 0)$ dan faktor skala $k = 3$.\n\n**Ditanya:** Koordinat bayangan titik $Q$.\n\n**Langkah Penyelesaian:**\n1. Dilatasi dengan pusat $O(0, 0)$ dan faktor skala $k$ memakai aturan $(x, y) \\to (kx, ky)$.\n2. Kalikan absis titik dengan faktor skala:\n$$x' = 3 \\times (-2) = -6$$\n3. Kalikan ordinat titik dengan faktor skala:\n$$y' = 3 \\times 6 = 18$$\n4. Jadi bayangan titik $Q$ adalah $Q'(-6, 18)$.\n\n**Jawaban:** Koordinat bayangan titik $Q$ adalah $Q'(-6, 18)$ (Opsi D).",
          "visual": {
            "type": "cartesian-plot",
            "props": {
              "title": "Dilatasi Pusat O(0,0) Faktor Skala k = 3",
              "caption": "*Perbesaran jarak titik Q(-2, 6) dari pusat koordinat",
              "points": [
                {
                  "x": -2,
                  "y": 6,
                  "label": "Q(-2, 6)"
                }
              ],
              "targetPoint": {
                "label": "Q'(?, ?)"
              }
            }
          }
        },
        {
          "id": "smp9-b3-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Titik $A(1, 4)$ ditranslasikan oleh $T_1 = \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$ kemudian dilanjutkan translasi oleh $T_2 = \\begin{pmatrix} -4 \\\\ 1 \\end{pmatrix}$. Bayangan akhir titik $A$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "A'(3, 7)"
            },
            {
              "key": "B",
              "text": "A'(-1, 6)"
            },
            {
              "key": "C",
              "text": "A'(-1, 8)"
            },
            {
              "key": "D",
              "text": "A'(1, 8)"
            }
          ],
          "correctAnswer": "C",
          "hint": "Untuk komposisi dua translasi berurutan, jumlahkan vektor translasi pertama $T_1$ dan kedua $T_2$ untuk memperoleh translasi gabungan, lalu tambahkan komponennya ke koordinat titik awal $(x, y)$.",
          "bestSolution": "**Diketahui:**\n- Titik $A(1, 4)$.\n- Translasi pertama $T_1 = \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$.\n- Translasi kedua $T_2 = \\begin{pmatrix} -4 \\\\ 1 \\end{pmatrix}$.\n\n**Ditanya:** Koordinat bayangan akhir titik $A$.\n\n**Langkah Penyelesaian:**\n1. Komposisi dua translasi berurutan dijumlahkan komponennya:\n$$T_{gab} = T_1 + T_2 = \\begin{pmatrix} 2 + (-4) \\\\ 3 + 1 \\end{pmatrix} = \\begin{pmatrix} -2 \\\\ 4 \\end{pmatrix}$$\n2. Terapkan translasi gabungan pada titik $A(1, 4)$:\n$$x' = 1 + (-2) = -1$$\n$$y' = 4 + 4 = 8$$\n3. Jadi bayangan akhir titik $A$ adalah $A'(-1, 8)$.\n\n**Jawaban:** Bayangan akhir titik $A$ adalah $A'(-1, 8)$ (Opsi C)."
        },
        {
          "id": "smp9-b3-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bayangan titik $K(3, 7)$ yang direfleksikan terhadap garis $x = 5$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "K'(5, 7)"
            },
            {
              "key": "B",
              "text": "K'(7, 7)"
            },
            {
              "key": "C",
              "text": "K'(2, 7)"
            },
            {
              "key": "D",
              "text": "K'(8, 7)"
            }
          ],
          "correctAnswer": "B",
          "hint": "Pada refleksi titik $(x, y)$ terhadap garis $x = h$, nilai ordinat tetap, sedangkan nilai absisnya berubah mengikuti aturan $(x, y) \\to (2h - x, y)$.",
          "bestSolution": "**Diketahui:**\n- Titik $K(3, 7)$.\n- Refleksi terhadap garis $x = 5$.\n\n**Ditanya:** Koordinat bayangan titik $K$.\n\n**Langkah Penyelesaian:**\n1. Refleksi titik $(x, y)$ terhadap garis $x = h$ memakai aturan $(x, y) \\to (2h - x, y)$: ordinat tetap dan absis dicerminkan terhadap $h$.\n2. Hitung absis bayangan dengan $h = 5$ dan $x = 3$:\n$$x' = 2(5) - 3 = 10 - 3 = 7$$\n3. Ordinat tetap:\n$$y' = 7$$\n4. Jadi bayangan titik $K$ adalah $K'(7, 7)$.\n\n**Jawaban:** Bayangan titik $K$ adalah $K'(7, 7)$ (Opsi B).",
          "visual": {
            "type": "cartesian-plot",
            "props": {
              "title": "Refleksi terhadap Garis Tegak x = 5",
              "caption": "*Pencerminan titik K(3, 7) terhadap sumbu cermin vertikal x = 5",
              "points": [
                {
                  "x": 3,
                  "y": 7,
                  "label": "K(3, 7)"
                }
              ],
              "mirrorLine": {
                "type": "x=h",
                "val": 5,
                "label": "Cermin x = 5"
              },
              "targetPoint": {
                "label": "K'(?, ?)"
              }
            }
          }
        },
        {
          "id": "smp9-b3-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bayangan titik $M(-2, 4)$ yang direfleksikan terhadap garis $y = 1$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "M'(-2, -2)"
            },
            {
              "key": "B",
              "text": "M'(-2, 2)"
            },
            {
              "key": "C",
              "text": "M'(4, 1)"
            },
            {
              "key": "D",
              "text": "M'(-2, 3)"
            }
          ],
          "correctAnswer": "A",
          "hint": "Pada refleksi titik $(x, y)$ terhadap garis $y = k$, nilai absis tetap, sedangkan nilai ordinatnya berubah mengikuti aturan $(x, y) \\to (x, 2k - y)$.",
          "bestSolution": "**Diketahui:**\n- Titik $M(-2, 4)$.\n- Refleksi terhadap garis $y = 1$.\n\n**Ditanya:** Koordinat bayangan titik $M$.\n\n**Langkah Penyelesaian:**\n1. Refleksi titik $(x, y)$ terhadap garis $y = k$ memakai aturan $(x, y) \\to (x, 2k - y)$: absis tetap dan ordinat dicerminkan terhadap garis $y = k$.\n2. Absis titik tetap:\n$$x' = -2$$\n3. Hitung ordinat bayangan dengan $k = 1$ dan $y = 4$:\n$$y' = 2(1) - 4 = 2 - 4 = -2$$\n4. Jadi bayangan titik $M$ adalah $M'(-2, -2)$.\n\n**Jawaban:** Bayangan titik $M$ adalah $M'(-2, -2)$ (Opsi A)."
        },
        {
          "id": "smp9-b3-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bayangan titik $R(5, -1)$ yang dirotasikan sejauh $180^\\circ$ dengan pusat $O(0, 0)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "R'(5, 1)"
            },
            {
              "key": "B",
              "text": "R'(-1, 5)"
            },
            {
              "key": "C",
              "text": "R'(-5, -1)"
            },
            {
              "key": "D",
              "text": "R'(-5, 1)"
            }
          ],
          "correctAnswer": "D",
          "hint": "Rotasi $[O, 180^\\circ]$: $(x, y) \\to (-x, -y)$.",
          "bestSolution": "**Diketahui:**\n- Titik $R(5, -1)$.\n- Rotasi sejauh $180^\\circ$ dengan pusat $O(0, 0)$.\n\n**Ditanya:** Koordinat bayangan titik $R$.\n\n**Langkah Penyelesaian:**\n1. Rotasi $[O, 180^\\circ]$ memakai aturan $(x, y) \\to (-x, -y)$ sehingga kedua koordinat berubah tanda.\n2. Hitung absis bayangan:\n$$x' = -(5) = -5$$\n3. Hitung ordinat bayangan:\n$$y' = -(-1) = 1$$\n4. Jadi bayangan titik $R$ adalah $R'(-5, 1)$.\n\n**Jawaban:** Bayangan titik $R$ adalah $R'(-5, 1)$ (Opsi D).",
          "visual": {
            "type": "cartesian-plot",
            "props": {
              "title": "Rotasi 180° Pusat O(0, 0)",
              "caption": "*Pemutaran setengah lingkaran titik R(5, -1) membalikkan tanda kedua koordinat",
              "points": [
                {
                  "x": 5,
                  "y": -1,
                  "label": "R(5, -1)"
                }
              ],
              "targetPoint": {
                "label": "R'(?, ?)"
              }
            }
          }
        },
        {
          "id": "smp9-b3-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah segitiga $ABC$ dengan luas 15 cm² didilatasikan dengan faktor skala $k = 4$. Luas bayangan segitiga tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "60 cm²"
            },
            {
              "key": "B",
              "text": "120 cm²"
            },
            {
              "key": "C",
              "text": "180 cm²"
            },
            {
              "key": "D",
              "text": "240 cm²"
            }
          ],
          "correctAnswer": "D",
          "hint": "Jika suatu bangun datar didilatasikan dengan faktor skala $k$, luas bayangannya sebanding dengan kuadrat faktor skalanya, yaitu hasil kali $k^2$ dengan luas bangun awal.",
          "bestSolution": "**Diketahui:**\n- Luas segitiga $ABC$ mula-mula $L = 15\\text{ cm}^2$.\n- Dilatasi dengan faktor skala $k = 4$.\n\n**Ditanya:** Luas bayangan segitiga setelah didilatasikan.\n\n**Langkah Penyelesaian:**\n1. Pada dilatasi berskala $k$, panjang sisi berubah dengan faktor $k$, sehingga luas bangun berubah dengan faktor $k^2$:\n$$L' = k^2 \\times L$$\n2. Substitusikan $k = 4$ dan $L = 15\\text{ cm}^2$:\n$$L' = 4^2 \\times 15 = 16 \\times 15 = 240\\text{ cm}^2$$\n3. Jadi luas bayangan segitiga tersebut adalah $240\\text{ cm}^2$.\n\n**Jawaban:** Luas bayangan segitiga adalah 240 cm² (Opsi D)."
        },
        {
          "id": "smp9-b3-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Bayangan garis $2x + 3y = 6$ yang ditranslasikan oleh $T = \\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$ memiliki persamaan...",
          "options": [
            {
              "key": "A",
              "text": "2x + 3y = 10"
            },
            {
              "key": "B",
              "text": "2x + 3y = 2"
            },
            {
              "key": "C",
              "text": "2x - 3y = 2"
            },
            {
              "key": "D",
              "text": "3x + 2y = 4"
            }
          ],
          "correctAnswer": "B",
          "hint": "Untuk menentukan bayangan persamaan garis oleh translasi $\\begin{pmatrix} a \\\\ b \\end{pmatrix}$, nyatakan $x$ dan $y$ dalam koordinat bayangan $(x', y')$ dengan hubungan $x = x' - a$ dan $y = y' - b$, lalu substitusikan ke persamaan garis awal dan sederhanakan.",
          "bestSolution": "**Diketahui:**\n- Persamaan garis awal $2x + 3y = 6$.\n- Translasi $T = \\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$, sehingga $a = 1$ dan $b = -2$.\n\n**Ditanya:** Persamaan bayangan garis setelah ditranslasikan.\n\n**Langkah Penyelesaian:**\n1. Misalkan $(x', y')$ adalah koordinat bayangan. Hubungan translasi $(x', y') = (x + a, y + b)$ dapat dibalik menjadi:\n$$x = x' - a = x' - 1, \\qquad y = y' - b = y' + 2$$\n2. Substitusikan $x$ dan $y$ ke persamaan garis awal:\n$$2(x' - 1) + 3(y' + 2) = 6$$\n3. Jabarkan dan sederhanakan:\n$$2x' - 2 + 3y' + 6 = 6$$\n$$2x' + 3y' + 4 = 6$$\n$$2x' + 3y' = 2$$\n4. Tuliskan kembali tanpa tanda aksen sebagai persamaan garis bayangan:\n$$2x + 3y = 2$$\n\n**Jawaban:** Persamaan bayangan garis tersebut adalah $2x + 3y = 2$ (Opsi B)."
        },
        {
          "id": "smp9-b3-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Titik $P(2, -3)$ direfleksikan terhadap garis $y = -x$, kemudian dilanjutkan dengan translasi oleh $T = \\begin{pmatrix} -1 \\\\ 4 \\end{pmatrix}$. Koordinat bayangan akhir titik $P$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "P'(4, 2)"
            },
            {
              "key": "B",
              "text": "P'(2, -2)"
            },
            {
              "key": "C",
              "text": "P'(2, 2)"
            },
            {
              "key": "D",
              "text": "P'(3, 1)"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kerjakan secara bertahap: pertama, tentukan bayangan refleksi terhadap garis $y = -x$ menggunakan aturan $(x, y) \\to (-y, -x)$, lalu translasikan koordinat hasil tersebut dengan menambahkan komponen vektor translasi $\\begin{pmatrix} a \\\\ b \\end{pmatrix}$.",
          "bestSolution": "**Diketahui:**\n- Titik $P(2, -3)$.\n- Refleksi terhadap garis $y = -x$, lalu dilanjutkan translasi $T = \\begin{pmatrix} -1 \\\\ 4 \\end{pmatrix}$.\n\n**Ditanya:** Koordinat bayangan akhir titik $P$.\n\n**Langkah Penyelesaian:**\n1. Refleksi terhadap garis $y = -x$ memakai aturan $(x, y) \\to (-y, -x)$.\n2. Substitusikan $x = 2$ dan $y = -3$:\n$$x' = -(-3) = 3, \\qquad y' = -(2) = -2$$\n3. Jadi hasil refleksi adalah $P'(3, -2)$.\n4. Translasikan $P'(3, -2)$ dengan vektor $\\begin{pmatrix} -1 \\\\ 4 \\end{pmatrix}$:\n$$x'' = 3 + (-1) = 2$$\n$$y'' = -2 + 4 = 2$$\n5. Koordinat bayangan akhir titik $P$ adalah $P''(2, 2)$.\n\n**Jawaban:** Koordinat bayangan akhir titik $P$ adalah $P''(2, 2)$ (Opsi C)."
        },
        {
          "id": "smp9-b3-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Bayangan titik $A(3, 5)$ oleh dilatasi dengan pusat $P(1, 2)$ dan faktor skala $k = 2$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "A'(5, 8)"
            },
            {
              "key": "B",
              "text": "A'(6, 10)"
            },
            {
              "key": "C",
              "text": "A'(4, 7)"
            },
            {
              "key": "D",
              "text": "A'(7, 11)"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus dilatasi titik $(x, y)$ dengan pusat $(a, b)$ dan faktor skala $k$, yaitu $x' = a + k(x - a)$ dan $y' = b + k(y - b)$.",
          "bestSolution": "**Diketahui:**\n- Titik $A(3, 5)$.\n- Pusat dilatasi $P(1, 2)$, sehingga $a = 1$ dan $b = 2$.\n- Faktor skala $k = 2$.\n\n**Ditanya:** Koordinat bayangan titik $A$.\n\n**Langkah Penyelesaian:**\n1. Dilatasi titik $(x, y)$ dengan pusat $(a, b)$ dan faktor skala $k$ memakai rumus:\n$$x' = a + k(x - a), \\qquad y' = b + k(y - b)$$\n2. Hitung absis bayangan:\n$$x' = 1 + 2(3 - 1) = 1 + 2(2) = 1 + 4 = 5$$\n3. Hitung ordinat bayangan:\n$$y' = 2 + 2(5 - 2) = 2 + 2(3) = 2 + 6 = 8$$\n4. Jadi bayangan titik $A$ adalah $A'(5, 8)$.\n\n**Jawaban:** Bayangan titik $A$ adalah $A'(5, 8)$ (Opsi A)."
        },
        {
          "id": "smp9-b3-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah titik $T(a, b)$ dicerminkan terhadap sumbu-$X$ menghasilkan titik $(4, -6)$. Kemudian titik $(4, -6)$ ditranslasikan oleh $\\begin{pmatrix} -1 \\\\ 2 \\end{pmatrix}$ menghasilkan $(c, d)$. Nilai dari $a + b + c + d$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "9"
            },
            {
              "key": "B",
              "text": "11"
            },
            {
              "key": "C",
              "text": "7"
            },
            {
              "key": "D",
              "text": "13"
            }
          ],
          "correctAnswer": "A",
          "hint": "Untuk mencari $(a, b)$, balikkan proses refleksi terhadap sumbu-$X$ dengan aturan $(x, y) \\to (x, -y)$ karena refleksi bersifat saling berkebalikan. Selanjutnya, cari $(c, d)$ dengan mentranslasikan bayangan pertama menggunakan vektor translasi yang diberikan, lalu jumlahkan nilai $a + b + c + d$.",
          "bestSolution": "**Diketahui:**\n- Titik $T(a, b)$ dicerminkan terhadap sumbu-$X$ menghasilkan $(4, -6)$.\n- Titik $(4, -6)$ ditranslasikan oleh $\\begin{pmatrix} -1 \\\\ 2 \\end{pmatrix}$ menghasilkan $(c, d)$.\n\n**Ditanya:** Nilai $a + b + c + d$.\n\n**Langkah Penyelesaian:**\n1. Refleksi terhadap sumbu-$X$ mengikuti $(a, b) \\to (a, -b)$. Karena hasilnya $(4, -6)$, berlaku:\n$$a = 4, \\qquad -b = -6 \\implies b = 6$$\n2. Translasi titik $(4, -6)$ oleh $\\begin{pmatrix} -1 \\\\ 2 \\end{pmatrix}$ menghasilkan:\n$$c = 4 + (-1) = 3, \\qquad d = -6 + 2 = -4$$\n3. Jumlahkan keempat nilai:\n$$a + b + c + d = 4 + 6 + 3 + (-4) = 9$$\n\n**Jawaban:** Nilai $a + b + c + d$ adalah 9 (Opsi A)."
        },
        {
          "id": "smp9-b3-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Luas lingkaran $L$ dengan jari-jari 7 cm didilatasikan oleh $[O, 3]$. Perubahan (pertambahan) luas lingkaran tersebut dengan $\\pi = \\frac{22}{7}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "1.386 cm²"
            },
            {
              "key": "B",
              "text": "1.540 cm²"
            },
            {
              "key": "C",
              "text": "1.232 cm²"
            },
            {
              "key": "D",
              "text": "1.078 cm²"
            }
          ],
          "correctAnswer": "C",
          "hint": "Hitung terlebih dahulu luas lingkaran awal menggunakan rumus $\\pi r^2$. Setelah didilatasikan dengan faktor skala $k$, luas bayangannya menjadi $k^2$ kali luas awal, sehingga pertambahan luas dapat diperoleh dari selisih antara luas bayangan dan luas awal.",
          "bestSolution": "**Diketahui:**\n- Lingkaran $L$ berjari-jari $r = 7\\text{ cm}$.\n- Didilatasikan oleh $[O, 3]$, sehingga faktor skala $k = 3$.\n- $\\pi = \\frac{22}{7}$.\n\n**Ditanya:** Pertambahan luas lingkaran setelah didilatasikan.\n\n**Langkah Penyelesaian:**\n1. Hitung luas lingkaran awal dengan rumus $L = \\pi r^2$:\n$$L_0 = \\frac{22}{7} \\times 7^2 = \\frac{22}{7} \\times 49 = 22 \\times 7 = 154\\text{ cm}^2$$\n2. Karena faktor skala $k = 3$, luas bayangan menjadi $k^2$ kali luas awal:\n$$L' = k^2 \\times L_0 = 3^2 \\times 154 = 9 \\times 154 = 1.386\\text{ cm}^2$$\n3. Pertambahan luas adalah selisih luas bayangan dan luas awal:\n$$\\Delta L = L' - L_0 = 1.386 - 154 = 1.232\\text{ cm}^2$$\n\n**Jawaban:** Pertambahan luas lingkaran tersebut adalah 1.232 cm² (Opsi C)."
        }
      ]
    },
    {
      "id": "smp9-bab4-peluang-sampel",
      "title": "Bab 4: Peluang dan Pemilihan Sampel",
      "summary": {
        "overview": "Setiap hari kita disuguhi hasil survei dan jajak pendapat di media massa: tingkat elektabilitas calon kepala daerah, persentase kepuasan masyarakat terhadap layanan transportasi publik, hingga tingkat efektivitas obat flu baru. Bagaimana lembaga survei dapat mengetahui pandangan jutaan penduduk hanya dengan mewawancarai seribu orang responden? Jawabannya terletak pada keterpaduan Teori Peluang dan Teknik Penarikan Sampel (Sampling).\n\nJika sampel yang diambil bias (misalnya survei kebiasaan berolahraga hanya dilakukan di pusat kebugaran elit), maka kesimpulan yang ditarik tidak akan mewakili populasi yang sesungguhnya. Matematika membekali kita dengan metode penarikan sampel acak (random sampling) yang representatif. Di sisi lain, teori peluang memungkinkan kita menguantifikasi derajat kepastian dari suatu kejadian acak, baik melalui pendekatan peluang empirik (frekuensi relatif berdasarkan percobaan langsung) maupun peluang teoritik (rasio titik sampel terhadap ruang sampel).\n\nBab ini membimbing siswa Kelas 9 membedakan konsep populasi dan sampel representatif, memahami teknik acak sederhana dalam survei, membandingkan peluang empirik dari hasil eksperimen dengan peluang teoritik matematis, serta menggunakan konsep frekuensi harapan untuk memprediksi kejadian berulang dalam kehidupan sehari-hari.",
        "coreConcepts": [
          "Populasi vs Sampel: Populasi adalah keseluruhan objek atau subjek penelitian yang menjadi sasaran penyelidikan. Sampel adalah sebagian anggota populasi yang dipilih secara representatif untuk diteliti secara langsung.",
          "Teknik Penarikan Sampel Representatif: Sampel harus mencerminkan sifat populasi tanpa bias. Metode utama: Sampel Acak Sederhana (setiap anggota populasi memiliki kesempatan yang sama untuk terpilih).",
          "Peluang Empirik (Frekuensi Relatif): Rasio terjadinya suatu peristiwa terhadap total banyaknya percobaan yang telah dilakukan: $P_{\\text{empirik}} = \\frac{\\text{Banyak kejadian muncul}}{\\text{Total percobaan}} = \\frac{f}{n}$. Sesuai Hukum Bilangan Besar, semakin banyak percobaan dilakukan, peluang empirik akan mendekati peluang teoritik.",
          "Peluang Teoritik: Perbandingan banyaknya kejadian $A$ yang diharapkan terhadap seluruh kemungkinan ruang sampel $S$: $P(A) = \\frac{n(A)}{n(S)}$, di mana $0 \\le P(A) \\le 1$.",
          "Frekuensi Harapan: Prediksi berapa kali kejadian $A$ akan muncul jika percobaan dilakukan sebanyak $N$ kali: $F_h(A) = N \\times P(A)$."
        ],
        "workedExamples": [
          {
            "title": "Membandingkan Peluang Empirik dan Teoritik",
            "problem": "Sebuah koin logam dilempar sebanyak 100 kali, dan sisi Angka muncul sebanyak 54 kali. Tentukan peluang empirik munculnya sisi Angka dari percobaan tersebut dan bandingkan dengan peluang teoritiknya.",
            "solution": "Langkah 1: Hitung peluang empirik dari hasil percobaan:\n$$P_{\\text{empirik}} = \\frac{\\text{Frekuensi muncul}}{\\text{Total lemparan}} = \\frac{54}{100} = 0{,}54$$\n\nLangkah 2: Hitung peluang teoritik koin seimbang:\nRuang sampel koin: $S = \\{\\text{Angka}, \\text{Gambar}\\} \\implies n(S) = 2$.\n$$P_{\\text{teoritik}} = \\frac{n(A)}{n(S)} = \\frac{1}{2} = 0{,}50$$\n\nLangkah 3: Kesimpulan:\nPeluang empiriknya adalah **$0{,}54$** yang nilainya sangat mendekati nilai peluang teoritik idealnya yaitu **$0{,}50$**."
          },
          {
            "title": "Menghitung Frekuensi Harapan Undian Dadu",
            "problem": "Sebuah dadu bermata enam dilempar sebanyak 150 kali. Berapakah frekuensi harapan munculnya mata dadu faktor prima dari 6?",
            "solution": "Langkah 1: Tentukan ruang sampel dan himpunan kejadian:\n- Ruang sampel dadu: $S = \\{1, 2, 3, 4, 5, 6\\} \\implies n(S) = 6$\n- Faktor prima dari 6 adalah $\\{2, 3\\} \\implies n(A) = 2$\n\nLangkah 2: Hitung peluang teoritik:\n$$P(A) = \\frac{2}{6} = \\frac{1}{3}$$\n\nLangkah 3: Hitung frekuensi harapan untuk $N = 150$ kali lemparan:\n$$F_h(A) = 150 \\times \\frac{1}{3} = 50\\text{ kali}$$\nFrekuensi harapan muncul mata dadu faktor prima dari 6 adalah **50 kali**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Peluang Empirik",
            "formula": "P_{\\text{emp}} = \\frac{f}{n}"
          },
          {
            "label": "Peluang Teoritik",
            "formula": "P(A) = \\frac{n(A)}{n(S)}"
          },
          {
            "label": "Frekuensi Harapan",
            "formula": "F_h = N \\times P(A)"
          }
        ],
        "misconceptions": [
          "Mengira peluang empirik selalu harus bernilai sama persis dengan peluang teoritik pada percobaan kecil. Fluktuasi acak wajar terjadi pada jumlah sampel sedikit.",
          "Memilih sampel secara sengaja pada kelompok tertentu (convenience sampling) lalu mengklaimnya mewakili seluruh populasi luas."
        ],
        "tutorTip": "Semakin banyak kamu melakukan percobaan pelemparan, frekuensi relatif (peluang empirik) akan bergerak semakin mendekati nilai peluang teoritiknya secara eksak!"
      },
      "questions": [
        {
          "id": "smp9-b4-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Sebuah dadu dilempar sebanyak 60 kali dan mata dadu 4 muncul sebanyak 12 kali. Peluang empirik munculnya mata dadu 4 adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{1}{5}$"
            },
            {
              "key": "B",
              "text": "$\\frac{1}{6}$"
            },
            {
              "key": "C",
              "text": "$\\frac{1}{4}$"
            },
            {
              "key": "D",
              "text": "$\\frac{1}{3}$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Bagi banyaknya kejadian muncul (12) dengan total percobaan (60).",
          "bestSolution": "**Diketahui:**\n- Sebuah dadu dilempar sebanyak $60$ kali.\n- Mata dadu $4$ muncul sebanyak $12$ kali.\n\n**Ditanya:** Peluang empirik munculnya mata dadu $4$.\n\n**Langkah Penyelesaian:**\n1. Peluang empirik dihitung dengan membagi frekuensi kejadian dengan banyaknya percobaan:\n$$P_{\\text{empirik}} = \\frac{\\text{frekuensi kejadian}}{\\text{banyak percobaan}}$$\n2. Substitusikan frekuensi $12$ dan banyak percobaan $60$:\n$$P_{\\text{empirik}} = \\frac{12}{60}$$\n3. Sederhanakan pecahan dengan membagi pembilang dan penyebut dengan $12$:\n$$P_{\\text{empirik}} = \\frac{1}{5}$$\n\n**Jawaban:** Peluang empirik munculnya mata dadu 4 adalah $\\frac{1}{5}$ (Opsi A)."
        },
        {
          "id": "smp9-b4-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Seorang peneliti ingin mengetahui rata-rata waktu belajar harian seluruh siswa di sebuah SMP yang memiliki 900 siswa. Peneliti tersebut mengambil 90 siswa dari berbagai kelas secara acak. Sampel dari penelitian tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "90 siswa yang terpilih secara acak"
            },
            {
              "key": "B",
              "text": "Seluruh 900 siswa SMP tersebut"
            },
            {
              "key": "C",
              "text": "Guru-guru di SMP tersebut"
            },
            {
              "key": "D",
              "text": "Rata-rata waktu belajar"
            }
          ],
          "correctAnswer": "A",
          "hint": "Sampel adalah sebagian anggota populasi yang diambil untuk diteliti.",
          "bestSolution": "**Konsep:** Populasi adalah seluruh objek yang menjadi sasaran penelitian, sedangkan sampel adalah sebagian dari populasi yang diambil untuk diteliti dan mewakili populasi tersebut.\n\n**Analisis:** Dalam penelitian ini populasi adalah seluruh 900 siswa SMP, karena peneliti ingin mengetahui rata-rata waktu belajar seluruh siswa. Peneliti kemudian mengambil 90 siswa dari berbagai kelas secara acak sebagai bagian yang diteliti. Jadi yang dimaksud sampel adalah 90 siswa yang terpilih secara acak. Seluruh 900 siswa merupakan populasi, guru bukan sasaran penelitian, dan rata-rata waktu belajar merupakan hasil yang ingin diestimasi, bukan sampel.\n\n**Jawaban:** Sampel penelitian tersebut adalah 90 siswa yang terpilih secara acak (Opsi A)."
        },
        {
          "id": "smp9-b4-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah kantong berisi 8 kelereng putih, 10 kelereng kuning, dan 6 kelereng hijau. Jika diambil satu kelereng secara acak, peluang terambilnya kelereng kuning adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{1}{3}$"
            },
            {
              "key": "B",
              "text": "$\\frac{5}{12}$"
            },
            {
              "key": "C",
              "text": "$\\frac{1}{4}$"
            },
            {
              "key": "D",
              "text": "$\\frac{1}{2}$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan jumlah seluruh kelereng sebagai titik sampel total, lalu bandingkan jumlah kelereng kuning dengan total seluruh kelereng.",
          "bestSolution": "**Diketahui:**\n- Kelereng putih: $8$ butir.\n- Kelereng kuning: $10$ butir.\n- Kelereng hijau: $6$ butir.\n- Diambil satu kelereng secara acak.\n\n**Ditanya:** Peluang terambilnya kelereng kuning.\n\n**Langkah Penyelesaian:**\n1. Tentukan banyak anggota ruang sampel dengan menjumlahkan seluruh kelereng:\n$$n(S) = 8 + 10 + 6 = 24$$\n2. Banyak kelereng kuning adalah $n(K) = 10$.\n3. Peluang kejadian $K$ dihitung dengan rumus $P(K) = \\frac{n(K)}{n(S)}$:\n$$P(K) = \\frac{10}{24}$$\n4. Sederhanakan pecahan dengan membagi pembilang dan penyebut dengan $2$:\n$$P(K) = \\frac{5}{12}$$\n\n**Jawaban:** Peluang terambilnya kelereng kuning adalah $\\frac{5}{12}$ (Opsi B)."
        },
        {
          "id": "smp9-b4-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah koin logam dan sebuah dadu bersisi enam dilempar secara bersamaan sebanyak 120 kali. Frekuensi harapan munculnya pasangan sisi Gambar pada koin dan mata dadu bilangan ganjil adalah...",
          "options": [
            {
              "key": "A",
              "text": "60 kali"
            },
            {
              "key": "B",
              "text": "20 kali"
            },
            {
              "key": "C",
              "text": "40 kali"
            },
            {
              "key": "D",
              "text": "30 kali"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan aturan peluang kejadian saling bebas untuk masing-masing objek, lalu kalikan hasilnya dengan banyak percobaan (frekuensi harapan).",
          "bestSolution": "**Diketahui:**\n- Sebuah koin dan sebuah dadu dilempar bersamaan sebanyak $120$ kali.\n- Kejadian yang diharapkan: sisi Gambar pada koin dan mata dadu bilangan ganjil.\n\n**Ditanya:** Frekuensi harapan kejadian tersebut.\n\n**Langkah Penyelesaian:**\n1. Peluang muncul sisi Gambar pada koin:\n$$P(\\text{Gambar}) = \\frac{1}{2}$$\n2. Mata dadu ganjil adalah $1, 3, 5$, yaitu $3$ dari $6$ sisi:\n$$P(\\text{ganjil}) = \\frac{3}{6} = \\frac{1}{2}$$\n3. Pelemparan koin dan dadu saling bebas, sehingga peluang gabungannya adalah hasil kali kedua peluang:\n$$P = P(\\text{Gambar}) \\times P(\\text{ganjil}) = \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$$\n4. Frekuensi harapan dihitung dengan $F_h = n \\times P$, dengan $n = 120$ percobaan:\n$$F_h = 120 \\times \\frac{1}{4} = 30\\text{ kali}$$\n\n**Jawaban:** Frekuensi harapan munculnya pasangan tersebut adalah 30 kali (Opsi D)."
        },
        {
          "id": "smp9-b4-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Populasi adalah seluruh objek yang menjadi sasaran penelitian, sedangkan sampel adalah...",
          "options": [
            {
              "key": "A",
              "text": "Data yang sudah diolah menjadi tabel"
            },
            {
              "key": "B",
              "text": "Sebagian dari populasi yang diambil untuk mewakili populasi"
            },
            {
              "key": "C",
              "text": "Seluruh data yang bernilai ekstrem"
            },
            {
              "key": "D",
              "text": "Jumlah frekuensi terbanyak"
            }
          ],
          "correctAnswer": "B",
          "hint": "Sampel merupakan bagian representatif yang diambil dari populasi.",
          "bestSolution": "**Konsep:** Populasi adalah seluruh objek atau individu yang menjadi sasaran penelitian, sedangkan sampel adalah sebagian anggota populasi yang diambil untuk diteliti dan mewakili karakteristik populasi tersebut.\n\n**Analisis:** Sampel harus berupa bagian representatif yang diambil dari populasi, bukan seluruh data yang sudah diolah menjadi tabel, bukan seluruh data yang bernilai ekstrem, dan bukan jumlah frekuensi terbanyak. Ketiga pilihan terakhir tidak menggambarkan sebagian anggota populasi yang diteliti. Oleh karena itu, definisi yang tepat untuk sampel adalah sebagian dari populasi yang diambil untuk mewakili populasi.\n\n**Jawaban:** Sampel adalah sebagian dari populasi yang diambil untuk mewakili populasi (Opsi B)."
        },
        {
          "id": "smp9-b4-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Seorang peneliti ingin mengetahui kualitas air sumur di sebuah desa yang terdiri dari 500 rumah. Peneliti mengambil sampel air dari 25 rumah yang dipilih secara acak. Populasi dari penelitian tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "Air sumur dari 25 rumah yang diambil"
            },
            {
              "key": "B",
              "text": "Peneliti yang mengambil sampel"
            },
            {
              "key": "C",
              "text": "Kedalaman sumur rata-rata"
            },
            {
              "key": "D",
              "text": "Air sumur seluruh rumah di desa tersebut (500 rumah)"
            }
          ],
          "correctAnswer": "D",
          "hint": "Populasi mencakup seluruh sasaran: air sumur seluruh 500 rumah.",
          "bestSolution": "**Konsep:** Populasi adalah seluruh objek, individu, atau data yang menjadi sasaran penelitian dan memiliki karakteristik yang hendak diketahui.\n\n**Analisis:** Peneliti ingin mengetahui kualitas air sumur di sebuah desa yang terdiri dari 500 rumah. Sasaran penelitiannya adalah air sumur di seluruh rumah desa tersebut, bukan hanya 25 rumah yang diambil. Air sumur dari 25 rumah yang dipilih secara acak merupakan sampel. Peneliti bukan objek yang diteliti, sedangkan kedalaman sumur rata-rata adalah hasil pengukuran. Jadi populasinya adalah air sumur seluruh rumah di desa tersebut, yaitu 500 rumah.\n\n**Jawaban:** Populasi penelitian tersebut adalah air sumur seluruh rumah di desa tersebut, yaitu 500 rumah (Opsi D)."
        },
        {
          "id": "smp9-b4-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dua buah dadu dilempar bersamaan satu kali. Peluang munculnya mata dadu kembar (sama) adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{1}{12}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{36}"
            },
            {
              "key": "C",
              "text": "\\frac{1}{4}"
            },
            {
              "key": "D",
              "text": "\\frac{1}{6}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Daftar atau tentukan banyak pasangan mata dadu yang bernilai sama (kembar) dari seluruh kemungkinan pasangan pada dua dadu.",
          "bestSolution": "**Diketahui:**\n- Dua buah dadu dilempar bersamaan satu kali.\n- Banyak titik sampel dua dadu: $6 \\times 6 = 36$.\n\n**Ditanya:** Peluang munculnya mata dadu kembar (sama).\n\n**Langkah Penyelesaian:**\n1. Daftar pasangan mata dadu kembar: $(1,1)$, $(2,2)$, $(3,3)$, $(4,4)$, $(5,5)$, dan $(6,6)$.\n2. Banyak kejadian kembar adalah $6$.\n3. Bandingkan banyak kejadian dengan seluruh titik sampel:\n$$P = \\frac{6}{36}$$\n4. Sederhanakan pecahan dengan membagi pembilang dan penyebut dengan $6$:\n$$P = \\frac{1}{6}$$\n\n**Jawaban:** Peluang munculnya mata dadu kembar adalah $\\frac{1}{6}$ (Opsi D)."
        },
        {
          "id": "smp9-b4-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah kartu diambil secara acak dari satu set kartu bridge (52 kartu). Peluang terambilnya kartu As adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{1}{13}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{52}"
            },
            {
              "key": "C",
              "text": "\\frac{1}{4}"
            },
            {
              "key": "D",
              "text": "\\frac{2}{13}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Bandingkan banyak kartu As dengan total keseluruhan kartu dalam satu set bridge.",
          "bestSolution": "**Diketahui:**\n- Satu set kartu bridge berjumlah $52$ kartu.\n- Kartu As dalam satu set bridge berjumlah $4$ kartu, yaitu As sekop, hati, kriting, dan wajik.\n- Diambil satu kartu secara acak.\n\n**Ditanya:** Peluang terambilnya kartu As.\n\n**Langkah Penyelesaian:**\n1. Banyak kartu As adalah $n(A) = 4$ dan banyak seluruh kartu adalah $n(S) = 52$.\n2. Gunakan rumus peluang $P(A) = \\frac{n(A)}{n(S)}$:\n$$P(A) = \\frac{4}{52}$$\n3. Sederhanakan pecahan dengan membagi pembilang dan penyebut dengan $4$:\n$$P(A) = \\frac{1}{13}$$\n\n**Jawaban:** Peluang terambilnya kartu As adalah $\\frac{1}{13}$ (Opsi A)."
        },
        {
          "id": "smp9-b4-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dari pelemparan sebuah dadu sebanyak 120 kali, frekuensi harapan munculnya mata dadu faktor dari 6 (1, 2, 3, 6) adalah...",
          "options": [
            {
              "key": "A",
              "text": "60 kali"
            },
            {
              "key": "B",
              "text": "90 kali"
            },
            {
              "key": "C",
              "text": "80 kali"
            },
            {
              "key": "D",
              "text": "40 kali"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tentukan peluang munculnya mata dadu yang merupakan faktor dari $6$, kemudian kalikan dengan banyak total pelemparan untuk mencari frekuensi harapan.",
          "bestSolution": "**Diketahui:**\n- Sebuah dadu dilempar sebanyak $120$ kali.\n- Kejadian yang diharapkan: muncul mata dadu faktor dari $6$, yaitu $1, 2, 3, 6$.\n\n**Ditanya:** Frekuensi harapan munculnya mata dadu faktor dari $6$.\n\n**Langkah Penyelesaian:**\n1. Banyak mata dadu yang merupakan faktor dari $6$ adalah $4$ dari $6$ kemungkinan.\n2. Peluang kejadian tersebut:\n$$P = \\frac{4}{6} = \\frac{2}{3}$$\n3. Gunakan rumus frekuensi harapan $F_h = n \\times P$ dengan $n = 120$:\n$$F_h = 120 \\times \\frac{2}{3} = 80\\text{ kali}$$\n4. Jadi frekuensi harapannya adalah $80$ kali.\n\n**Jawaban:** Frekuensi harapan munculnya mata dadu faktor dari 6 adalah 80 kali (Opsi C)."
        },
        {
          "id": "smp9-b4-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dalam sebuah kantong terdapat 8 kelereng merah, 7 kelereng kuning, dan 5 kelereng biru. Peluang terambilnya bukan kelereng kuning adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{7}{20}"
            },
            {
              "key": "B",
              "text": "\\frac{3}{5}"
            },
            {
              "key": "C",
              "text": "\\frac{13}{20}"
            },
            {
              "key": "D",
              "text": "\\frac{1}{2}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Hitung banyak kelereng selain warna kuning dengan menjumlahkan kelereng warna lainnya, lalu bandingkan dengan total seluruh kelereng.",
          "bestSolution": "**Diketahui:**\n- Kelereng merah: $8$ butir.\n- Kelereng kuning: $7$ butir.\n- Kelereng biru: $5$ butir.\n- Diambil satu kelereng secara acak.\n\n**Ditanya:** Peluang terambilnya kelereng bukan kuning.\n\n**Langkah Penyelesaian:**\n1. Jumlah seluruh kelereng:\n$$n(S) = 8 + 7 + 5 = 20$$\n2. Banyak kelereng yang bukan kuning adalah kelereng merah dan biru:\n$$n(\\text{bukan kuning}) = 8 + 5 = 13$$\n3. Peluang terambilnya kelereng bukan kuning:\n$$P = \\frac{13}{20}$$\n4. Cara lain adalah memakai komplemen: peluang kuning $\\frac{7}{20}$, sehingga $P = 1 - \\frac{7}{20} = \\frac{13}{20}$.\n\n**Jawaban:** Peluang terambilnya kelereng bukan kuning adalah $\\frac{13}{20}$ (Opsi C)."
        },
        {
          "id": "smp9-b4-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Tiga koin dilempar bersamaan. Peluang muncul tepat 2 sisi Gambar adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{1}{4}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{2}"
            },
            {
              "key": "C",
              "text": "\\frac{1}{8}"
            },
            {
              "key": "D",
              "text": "\\frac{3}{8}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kejadian tepat 2 Gambar: (G,G,A), (G,A,G), (A,G,G) ada 3 dari 8 kemungkinan.",
          "bestSolution": "**Diketahui:**\n- Tiga koin dilempar bersamaan.\n- Setiap koin memiliki dua kemungkinan hasil: Gambar (G) atau Angka (A).\n\n**Ditanya:** Peluang muncul tepat $2$ sisi Gambar.\n\n**Langkah Penyelesaian:**\n1. Banyak seluruh hasil yang mungkin pada tiga koin:\n$$n(S) = 2^3 = 8$$\n2. Kejadian muncul tepat $2$ Gambar adalah GGA, GAG, dan AGG, sehingga banyaknya ada $3$.\n3. Hitung peluangnya:\n$$P = \\frac{n(A)}{n(S)} = \\frac{3}{8}$$\n\n**Jawaban:** Peluang muncul tepat 2 sisi Gambar adalah $\\frac{3}{8}$ (Opsi D)."
        },
        {
          "id": "smp9-b4-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dalam pemilihan ketua OSIS dengan 400 pemilih, survei cepat terhadap 50 sampel acak menunjukkan 35 pemilih memilih kandidat A. Perkiraan perolehan suara total kandidat A adalah...",
          "options": [
            {
              "key": "A",
              "text": "250 suara"
            },
            {
              "key": "B",
              "text": "300 suara"
            },
            {
              "key": "C",
              "text": "280 suara"
            },
            {
              "key": "D",
              "text": "320 suara"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan proporsi atau perbandingan dari sampel acak terhadap ukuran populasi total untuk mengestimasi perolehan keseluruhan.",
          "bestSolution": "**Diketahui:**\n- Jumlah pemilih seluruhnya $400$ orang.\n- Sampel acak berjumlah $50$ orang.\n- Dari sampel tersebut, $35$ orang memilih kandidat A.\n\n**Ditanya:** Perkiraan perolehan suara kandidat A dari seluruh pemilih.\n\n**Langkah Penyelesaian:**\n1. Proporsi pemilih kandidat A dalam sampel:\n$$\\frac{35}{50} = \\frac{7}{10} = 0{,}7$$\n2. Kalikan proporsi tersebut dengan jumlah seluruh pemilih untuk memperkirakan perolehan suara:\n$$\\text{Estimasi} = \\frac{7}{10} \\times 400 = 280\\text{ suara}$$\n3. Jadi kandidat A diperkirakan memperoleh $280$ suara.\n\n**Jawaban:** Perkiraan perolehan suara kandidat A adalah 280 suara (Opsi C)."
        },
        {
          "id": "smp9-b4-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dua buah dadu dilempar bersamaan. Peluang muncul jumlah kedua mata dadu kurang dari 5 adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{5}{36}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{9}"
            },
            {
              "key": "C",
              "text": "\\frac{1}{6}"
            },
            {
              "key": "D",
              "text": "\\frac{7}{36}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Daftar semua pasangan mata dadu dari dua buah dadu yang jumlahnya kurang dari $5$, lalu bandingkan dengan total kemungkinan hasil.",
          "bestSolution": "**Diketahui:**\n- Dua buah dadu dilempar bersamaan.\n- Banyak seluruh titik sampel: $6 \\times 6 = 36$.\n\n**Ditanya:** Peluang muncul jumlah kedua mata dadu kurang dari $5$.\n\n**Langkah Penyelesaian:**\n1. Jumlah yang mungkin kurang dari $5$ adalah $2, 3,$ dan $4$.\n2. Daftar pasangan yang memenuhi:\n- Jumlah $2$: $(1,1)$ sebanyak $1$.\n- Jumlah $3$: $(1,2), (2,1)$ sebanyak $2$.\n- Jumlah $4$: $(1,3), (2,2), (3,1)$ sebanyak $3$.\n3. Total pasangan yang memenuhi $= 1 + 2 + 3 = 6$.\n4. Hitung peluangnya:\n$$P = \\frac{6}{36} = \\frac{1}{6}$$\n\n**Jawaban:** Peluang muncul jumlah kedua mata dadu kurang dari 5 adalah $\\frac{1}{6}$ (Opsi C)."
        },
        {
          "id": "smp9-b4-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah pabrik lampu memproduksi 10.000 bohlam lampu. Dari pengujian 500 sampel acak, ditemukan 15 bohlam cacat. Perkiraan banyak bohlam cacat dari seluruh produksi adalah...",
          "options": [
            {
              "key": "A",
              "text": "300 bohlam"
            },
            {
              "key": "B",
              "text": "250 bohlam"
            },
            {
              "key": "C",
              "text": "350 bohlam"
            },
            {
              "key": "D",
              "text": "200 bohlam"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan rasio temuan sampel cacat terhadap ukuran sampel uji, lalu kalikan dengan total seluruh produksi.",
          "bestSolution": "**Diketahui:**\n- Pabrik memproduksi $10.000$ bohlam.\n- Dari $500$ sampel acak, ditemukan $15$ bohlam cacat.\n\n**Ditanya:** Perkiraan banyak bohlam cacat dari seluruh produksi.\n\n**Langkah Penyelesaian:**\n1. Tentukan proporsi bohlam cacat dalam sampel:\n$$\\frac{15}{500} = \\frac{3}{100} = 0{,}03$$\n2. Kalikan proporsi tersebut dengan jumlah seluruh produksi:\n$$\\text{Estimasi} = \\frac{3}{100} \\times 10.000 = 300\\text{ bohlam}$$\n3. Jadi diperkirakan ada $300$ bohlam cacat dalam seluruh produksi.\n\n**Jawaban:** Perkiraan banyak bohlam cacat adalah 300 bohlam (Opsi A)."
        },
        {
          "id": "smp9-b4-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Peluang seorang penembak jitu tepat mengenai sasaran adalah 0,85. Jika penembak tersebut menembak sebanyak 40 kali, frekuensi harapan tembakan meleset adalah...",
          "options": [
            {
              "key": "A",
              "text": "8 kali"
            },
            {
              "key": "B",
              "text": "6 kali"
            },
            {
              "key": "C",
              "text": "5 kali"
            },
            {
              "key": "D",
              "text": "7 kali"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan peluang komplemen untuk menentukan peluang meleset, lalu kalikan dengan total banyak tembakan.",
          "bestSolution": "**Diketahui:**\n- Peluang seorang penembak tepat mengenai sasaran: $P(\\text{kena}) = 0{,}85$.\n- Penembak menembak sebanyak $40$ kali.\n\n**Ditanya:** Frekuensi harapan tembakan meleset.\n\n**Langkah Penyelesaian:**\n1. Peluang meleset adalah komplemen dari peluang kena:\n$$P(\\text{meleset}) = 1 - P(\\text{kena}) = 1 - 0{,}85 = 0{,}15$$\n2. Gunakan rumus frekuensi harapan $F_h = n \\times P$ dengan $n = 40$:\n$$F_h = 40 \\times 0{,}15 = 6\\text{ kali}$$\n3. Jadi frekuensi harapan tembakan meleset adalah $6$ kali.\n\n**Jawaban:** Frekuensi harapan tembakan meleset adalah 6 kali (Opsi B)."
        },
        {
          "id": "smp9-b4-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah kantong berisi 6 bola merah dan 4 bola putih. Diambil 2 bola satu demi satu tanpa pengembalian. Peluang terambil bola pertama merah dan bola kedua putih adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{6}{25}"
            },
            {
              "key": "B",
              "text": "\\frac{4}{15}"
            },
            {
              "key": "C",
              "text": "\\frac{1}{5}"
            },
            {
              "key": "D",
              "text": "\\frac{2}{9}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan konsep peluang kejadian bersyarat untuk pengambilan tanpa pengembalian (perhatikan bahwa jumlah total objek berkurang pada pengambilan kedua).",
          "bestSolution": "**Diketahui:**\n- Kantong berisi $6$ bola merah dan $4$ bola putih, total $10$ bola.\n- Diambil $2$ bola satu demi satu tanpa pengembalian.\n- Kejadian yang diharapkan: bola pertama merah dan bola kedua putih.\n\n**Ditanya:** Peluang terambilnya bola pertama merah dan bola kedua putih.\n\n**Langkah Penyelesaian:**\n1. Peluang terambil bola merah pada pengambilan pertama:\n$$P(\\text{merah}_1) = \\frac{6}{10}$$\n2. Karena bola tidak dikembalikan, tersisa $9$ bola dengan $4$ bola putih. Peluang bola putih pada pengambilan kedua:\n$$P(\\text{putih}_2 \\mid \\text{merah}_1) = \\frac{4}{9}$$\n3. Kalikan kedua peluang:\n$$P = \\frac{6}{10} \\times \\frac{4}{9} = \\frac{24}{90}$$\n4. Sederhanakan pecahan dengan membagi pembilang dan penyebut dengan $6$:\n$$P = \\frac{4}{15}$$\n\n**Jawaban:** Peluang terambil bola pertama merah dan bola kedua putih adalah $\\frac{4}{15}$ (Opsi B)."
        },
        {
          "id": "smp9-b4-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua dadu dilempar bersamaan. Peluang muncul jumlah kedua mata dadu bernilai bilangan prima (2, 3, 5, 7, 11) adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{7}{18}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{2}"
            },
            {
              "key": "C",
              "text": "\\frac{15}{36} = \\frac{5}{12}"
            },
            {
              "key": "D",
              "text": "\\frac{13}{36}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Daftar seluruh kemungkinan pasangan mata dadu yang jumlahnya merupakan bilangan prima, lalu bandingkan dengan total titik sampel dua dadu.",
          "bestSolution": "**Diketahui:**\n- Dua dadu dilempar bersamaan.\n- Banyak seluruh titik sampel: $6 \\times 6 = 36$.\n- Jumlah yang merupakan bilangan prima adalah $2, 3, 5, 7,$ dan $11$.\n\n**Ditanya:** Peluang muncul jumlah kedua mata dadu bernilai bilangan prima.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak pasangan untuk setiap jumlah prima:\n- Jumlah $2$: $(1,1)$ sebanyak $1$.\n- Jumlah $3$: $(1,2), (2,1)$ sebanyak $2$.\n- Jumlah $5$: $(1,4), (2,3), (3,2), (4,1)$ sebanyak $4$.\n- Jumlah $7$: sebanyak $6$ pasangan.\n- Jumlah $11$: $(5,6), (6,5)$ sebanyak $2$.\n2. Jumlah seluruh pasangan yang memenuhi:\n$$1 + 2 + 4 + 6 + 2 = 15$$\n3. Hitung peluangnya:\n$$P = \\frac{15}{36} = \\frac{5}{12}$$\n\n**Jawaban:** Peluang muncul jumlah kedua mata dadu bernilai bilangan prima adalah $\\frac{5}{12}$ (Opsi C)."
        },
        {
          "id": "smp9-b4-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Suatu keluarga berencana memiliki 3 orang anak. Peluang keluarga tersebut memiliki paling sedikit 1 anak laki-laki adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{3}{4}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{2}"
            },
            {
              "key": "C",
              "text": "\\frac{3}{8}"
            },
            {
              "key": "D",
              "text": "\\frac{7}{8}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan aturan komplemen: peluang paling sedikit satu anak laki-laki sama dengan satu dikurangi peluang seluruh anak berjenis kelamin perempuan.",
          "bestSolution": "**Diketahui:**\n- Suatu keluarga berencana memiliki $3$ orang anak.\n- Setiap anak berpeluang sama untuk berjenis kelamin laki-laki atau perempuan, masing-masing $\\frac{1}{2}$.\n\n**Ditanya:** Peluang keluarga tersebut memiliki paling sedikit $1$ anak laki-laki.\n\n**Langkah Penyelesaian:**\n1. Kejadian \"paling sedikit $1$ anak laki-laki\" adalah komplemen dari kejadian \"semua anak perempuan\".\n2. Peluang ketiga anak perempuan:\n$$P(\\text{semua perempuan}) = \\frac{1}{2} \\times \\frac{1}{2} \\times \\frac{1}{2} = \\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$$\n3. Peluang paling sedikit $1$ anak laki-laki:\n$$P = 1 - \\frac{1}{8} = \\frac{7}{8}$$\n\n**Jawaban:** Peluang keluarga tersebut memiliki paling sedikit 1 anak laki-laki adalah $\\frac{7}{8}$ (Opsi D)."
        },
        {
          "id": "smp9-b4-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dalam sebuah kotak terdapat 10 kartu bernomor 1 sampai 10. Jika diambil dua kartu sekaligus secara acak, peluang terambil kedua kartu bernomor genap adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{2}{9}"
            },
            {
              "key": "B",
              "text": "\\frac{1}{4}"
            },
            {
              "key": "C",
              "text": "\\frac{1}{5}"
            },
            {
              "key": "D",
              "text": "\\frac{3}{10}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan konsep kombinasi untuk menentukan banyak cara pengambilan kartu genap dibagi dengan total cara pengambilan seluruh kartu secara acak.",
          "bestSolution": "**Diketahui:**\n- Kotak berisi $10$ kartu bernomor $1$ sampai $10$.\n- Kartu bernomor genap: $2, 4, 6, 8, 10$, sebanyak $5$ kartu.\n- Diambil $2$ kartu sekaligus secara acak.\n\n**Ditanya:** Peluang terambil kedua kartu bernomor genap.\n\n**Langkah Penyelesaian:**\n1. Banyak cara mengambil $2$ kartu dari $10$ kartu memakai kombinasi:\n$$\\binom{10}{2} = \\frac{10 \\times 9}{2} = 45$$\n2. Banyak cara mengambil $2$ kartu genap dari $5$ kartu genap:\n$$\\binom{5}{2} = \\frac{5 \\times 4}{2} = 10$$\n3. Peluang kedua kartu genap adalah perbandingan keduanya:\n$$P = \\frac{\\binom{5}{2}}{\\binom{10}{2}} = \\frac{10}{45}$$\n4. Sederhanakan pecahan dengan membagi pembilang dan penyebut dengan $5$:\n$$P = \\frac{2}{9}$$\n\n**Jawaban:** Peluang terambil kedua kartu bernomor genap adalah $\\frac{2}{9}$ (Opsi A)."
        },
        {
          "id": "smp9-b4-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah survei mengenai kebiasaan membaca melibatkan siswa SMP. Jika teknik pengambilan sampel dilakukan dengan membagi siswa menjadi strata berdasarkan tingkatan kelas (Kelas 7, 8, 9) lalu mengambil sampel acak proporsional dari setiap tingkatan, teknik sampling tersebut dinamakan...",
          "options": [
            {
              "key": "A",
              "text": "Simple Random Sampling"
            },
            {
              "key": "B",
              "text": "Stratified Random Sampling"
            },
            {
              "key": "C",
              "text": "Cluster Sampling"
            },
            {
              "key": "D",
              "text": "Convenience Sampling"
            }
          ],
          "correctAnswer": "B",
          "hint": "Perhatikan teknik pengambilan sampel yang membagi populasi ke dalam kelompok-kelompok (strata) berdasarkan kategori tertentu sebelum dilakukan pengambilan sampel secara acak.",
          "bestSolution": "**Konsep:** Teknik pengambilan sampel membagi populasi menjadi kelompok-kelompok tertentu yang disebut strata, kemudian dari setiap strata diambil sampel secara acak dan proporsional. Teknik ini disebut stratified random sampling.\n\n**Analisis:** Pada survei tersebut siswa dibagi menjadi strata berdasarkan tingkatan kelas, yaitu Kelas 7, Kelas 8, dan Kelas 9. Setelah itu diambil sampel acak proporsional dari setiap tingkatan. Ciri membagi populasi menjadi strata lalu mengambil sampel acak dari tiap strata sesuai dengan stratified random sampling. Simple random sampling memilih acak langsung dari seluruh populasi tanpa pembagian kelas, cluster sampling memilih kelompok secara acak, dan convenience sampling memilih sampel berdasarkan kemudahan.\n\n**Jawaban:** Teknik sampling tersebut dinamakan Stratified Random Sampling (Opsi B)."
        }
      ]
    }
  ]
};
