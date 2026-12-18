/**
 * Data Kurikulum Kelas 5 SD (Fase C)
 * 9 Bab Wajib Resmi Sesuai Buku Siswa Matematika
 */

export const grade5Data = {
  "grade": 5,
  "level": "SD",
  "phase": "Fase C",
  "description": "Bilangan Cacah sampai 100.000, KPK & FPB, Pecahan, Keliling & Luas Bangun Datar, Sudut, Ciri Bangun Datar, Data, serta Bilangan Cacah sampai 1.000.000",
  "chapters": [
    {
      "id": "sd5-bab1-bilangan-cacah-100k",
      "title": "Bab 1: Bilangan Cacah Sampai 100.000",
      "summary": {
        "overview": "Dalam kehidupan sehari-hari, kita sering menjumpai bilangan lima angka bernilai puluhan ribu. Saat orang tua kalian berbelanja sembako di pasar swalayan dengan struk belanja senilai Rp85.500,00, saat sebuah stadion mini dipadati oleh 24.750 orang penonton sepak bola, atau saat membaca jarak tempuh sepeda motor yang telah mencapai 48.320 kilometer, pemahaman bilangan puluhan ribu sangat diperlukan.\n\nMemahami bilangan cacah sampai 100.000 membantu anak-anak memiliki rasa kepekaan bilangan (number sense) yang matang. Siswa tidak hanya sekadar menghafal deretan angka, melainkan mengerti hierarki nilai tempat dari satuan, puluhan, ratusan, ribuan, hingga puluhan ribu. Nilai angka 5 pada posisi puluhan ribu memiliki nilai lima puluh ribu ($50.000$), jauh lebih besar daripada angka 5 pada posisi ratusan ($500$).\n\nBab ini menuntun siswa Kelas 5 menguasai cara membaca dan menulis bilangan sampai 100.000, menentukan nilai tempat dan nilai angka, membandingkan dan mengurutkan bilangan, melakukan komposisi dan dekomposisi penjumlahan nilai tempat, serta mempraktikkan operasi penjumlahan, pengurangan, perkalian bersusun, dan pembagian bersusun (porogapit) pada transaksi jual beli nyata.",
        "coreConcepts": [
          "Membaca dan Menulis Bilangan sampai 100.000: Membaca dimulai dari digit nilai tempat tertinggi (puluhan ribu) di sebelah kiri. Contoh: 63.425 dibaca 'enam puluh tiga ribu empat ratus dua puluh lima'.",
          "Nilai Tempat dan Nilai Angka: Pada bilangan lima digit: Puluhan Ribu ($10.000$), Ribuan ($1.000$), Ratusan ($100$), Puluhan ($10$), dan Satuan ($1$). Nilai angka adalah hasil kali digit dengan nilai tempatnya.",
          "Komposisi dan Dekomposisi: Komposisi adalah menggabungkan beberapa nilai tempat: $40.000 + 7.000 + 300 + 50 + 2 = 47.352$. Dekomposisi adalah menguraikan bilangan ke dalam bentuk penjumlahan nilai tempatnya.",
          "Operasi Hitung Multi-Digit: Penjumlahan dan pengurangan bersusun teknik menyimpan dan meminjam, perkalian bilangan puluhan ribu dengan satu atau dua angka, serta pembagian bersusun porogapit."
        ],
        "workedExamples": [
          {
            "title": "Membaca dan Dekomposisi Nilai Tempat",
            "problem": "Sebuah museum mencatat jumlah pengunjung selama satu bulan sebanyak 38.642 orang. Tuliskan cara membaca bilangan tersebut dan uraikan menurut nilai tempatnya.",
            "solution": "Langkah 1: Tuliskan cara membacanya:\nBilangan 38.642 dibaca: **Tiga puluh delapan ribu enam ratus empat puluh dua**.\n\nLangkah 2: Uraikan berdasarkan nilai tempat:\n- 3 menempati puluhan ribu $= 30.000$\n- 8 menempati ribuan $= 8.000$\n- 6 menempati ratusan $= 600$\n- 4 menempati puluhan $= 40$\n- 2 menempati satuan $= 2$\nBentuk dekomposisinya adalah **$30.000 + 8.000 + 600 + 40 + 2$**."
          },
          {
            "title": "Pembagian Bersusun Hasil Panen Buah",
            "problem": "Sebuah perkebunan mengemas 4.800 buah jeruk ke dalam 16 keranjang buah secara merata. Berapa banyak buah jeruk yang ada di setiap keranjang?",
            "solution": "Langkah 1: Gunakan pembagian porogapit $4.800 : 16$.\n\nLangkah 2: Ambil dua digit pertama: $48 : 16 = 3$ (karena $3 \\times 16 = 48$). Sisa $= 0$.\n\nLangkah 3: Turunkan kedua angka nol di belakangnya ke hasil bagi:\n$$4.800 : 16 = 300$$\nSetiap keranjang berisi **300 buah jeruk**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Nilai Tempat 5 Angka",
            "formula": "\\text{Puluhan Ribu} \\mid \\text{Ribuan} \\mid \\text{Ratusan} \\mid \\text{Puluhan} \\mid \\text{Satuan}"
          },
          {
            "label": "Dekomposisi Bilangan",
            "formula": "N = a(10.000) + b(1.000) + c(100) + d(10) + e"
          }
        ],
        "misconceptions": [
          "Membaca angka 0 di tengah secara salah, misalnya 40.502 dibaca 'empat puluh ribu lima ratus dua', bukan 'empat nol lima nol dua'.",
          "Lupa menuliskan angka 0 pada hasil bagi porogapit saat angka berikutnya yang diturunkan belum mencukupi untuk dibagi."
        ],
        "tutorTip": "Beri tanda titik (.) pemisah setiap 3 digit dari sebelah kanan untuk memisahkan kelompok ribuan, agar membaca bilangannya jauh lebih mudah!"
      },
      "questions": [
        {
          "id": "sd5-b1-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bilangan 74.025 dibaca...",
          "options": [
            {
              "key": "A",
              "text": "Tujuh puluh empat ribu dua ratus lima"
            },
            {
              "key": "B",
              "text": "Tujuh puluh empat ribu dua puluh lima ratus"
            },
            {
              "key": "C",
              "text": "Tujuh puluh empat ribu dua puluh lima"
            },
            {
              "key": "D",
              "text": "Tujuh puluh empat ribu dua ratus lima puluh"
            }
          ],
          "correctAnswer": "C",
          "hint": "Angka ratusan bernilai 0 sehingga tidak dibaca. Bacalah 74 ribu lalu langsung dua puluh lima.",
          "bestSolution": "**Diketahui:**\n- Bilangan yang akan dibaca adalah 74.025.\n- Angka 74 berada pada kelompok ribuan, angka 0 pada ratusan, angka 2 pada puluhan, dan angka 5 pada satuan.\n\n**Ditanya:** Bagaimana cara membaca bilangan 74.025?\n\n**Langkah Penyelesaian:**\n1. Kelompokkan angka per tiga digit dari kanan: $74 | 025$.\n2. Kelompok pertama 74 dibaca \"tujuh puluh empat ribu\", sedangkan kelompok 025 dibaca \"dua puluh lima\" karena angka ratusannya 0 tidak perlu disebut.\n3. Gabungkan kedua kelompok tersebut sehingga bilangan 74.025 dibaca \"tujuh puluh empat ribu dua puluh lima\".\n\n**Jawaban:** Bilangan 74.025 dibaca tujuh puluh empat ribu dua puluh lima (Opsi C)."
        },
        {
          "id": "sd5-b1-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai angka dari digit 8 pada bilangan 58.420 adalah...",
          "options": [
            {
              "key": "A",
              "text": "80.000"
            },
            {
              "key": "B",
              "text": "800"
            },
            {
              "key": "C",
              "text": "8.000"
            },
            {
              "key": "D",
              "text": "80"
            }
          ],
          "correctAnswer": "C",
          "hint": "Digit 8 berada pada posisi nilai tempat ribuan.",
          "bestSolution": "**Diketahui:**\n- Bilangan yang diperhatikan adalah 58.420.\n- Angka 8 menempati posisi ribuan.\n\n**Ditanya:** Berapakah nilai angka 8 pada bilangan 58.420?\n\n**Langkah Penyelesaian:**\n1. Susunan nilai tempat bilangan 58.420 adalah: 5 puluhan ribu, 8 ribuan, 4 ratusan, 2 puluhan, dan 0 satuan.\n2. Karena angka 8 berada pada tempat ribuan, nilainya dihitung dengan mengalikan angka dengan nilai tempatnya:\n$$8 \\times 1.000 = 8.000$$\n3. Jadi, angka 8 pada bilangan tersebut bernilai 8.000, bukan 800 atau 80.\n\n**Jawaban:** Nilai angka 8 pada bilangan 58.420 adalah 8.000 (Opsi C)."
        },
        {
          "id": "sd5-b1-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk dekomposisi dari bilangan 62.308 adalah...",
          "options": [
            {
              "key": "A",
              "text": "$60.000 + 2.000 + 30 + 8$"
            },
            {
              "key": "B",
              "text": "$6.000 + 200 + 30 + 8$"
            },
            {
              "key": "C",
              "text": "$60.000 + 200 + 300 + 8$"
            },
            {
              "key": "D",
              "text": "$60.000 + 2.000 + 300 + 8$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Perhatikan nilai tempat: 6 puluhan ribu, 2 ribuan, 3 ratusan, 0 puluhan, dan 8 satuan.",
          "bestSolution": "**Diketahui:**\n- Bilangan yang akan didekomposisi adalah 62.308.\n- Angka-angkanya menempati tempat puluhan ribu, ribuan, ratusan, puluhan, dan satuan.\n\n**Ditanya:** Bagaimana bentuk dekomposisi bilangan 62.308?\n\n**Langkah Penyelesaian:**\n1. Tentukan nilai setiap angka sesuai tempatnya: 6 berada di puluhan ribu sehingga bernilai 60.000; 2 di ribuan bernilai 2.000; 3 di ratusan bernilai 300; 0 di puluhan bernilai 0; dan 8 di satuan bernilai 8.\n2. Jumlahkan seluruh nilai tempat yang tidak nol:\n$$62.308 = 60.000 + 2.000 + 300 + 8$$\n3. Perhatikan bahwa angka puluhan adalah 0 sehingga tidak menambah suku puluhan pada dekomposisi.\n\n**Jawaban:** Bentuk dekomposisi 62.308 adalah $60.000 + 2.000 + 300 + 8$ (Opsi D)."
        },
        {
          "id": "sd5-b1-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pak Danu membeli 25 sak pupuk organik. Setiap sak pupuk berharga Rp32.000,00. Jika Pak Danu membayar dengan 9 lembar uang seratus ribuan, berapa rupiah uang kembalian yang diterima Pak Danu?",
          "options": [
            {
              "key": "A",
              "text": "Rp100.000,00"
            },
            {
              "key": "B",
              "text": "Rp80.000,00"
            },
            {
              "key": "C",
              "text": "Rp120.000,00"
            },
            {
              "key": "D",
              "text": "Rp90.000,00"
            }
          ],
          "correctAnswer": "A",
          "hint": "Hitung total harga pupuk dengan mengalikan jumlah sak dengan harga per sak, lalu kurangkan dari total uang pembayaran.",
          "bestSolution": "**Diketahui:**\n- Pak Danu membeli 25 sak pupuk organik.\n- Harga setiap sak pupuk adalah Rp32.000,00.\n- Pembayaran dilakukan dengan 9 lembar uang seratus ribuan.\n\n**Ditanya:** Berapakah uang kembalian yang diterima Pak Danu?\n\n**Langkah Penyelesaian:**\n1. Hitung total harga pupuk dengan mengalikan banyak sak dan harga per sak:\n$$25 \\times 32.000 = 800.000$$\n2. Hitung total uang yang dibayarkan:\n$$9 \\times 100.000 = 900.000$$\n3. Kurangkan uang pembayaran dengan total belanja untuk mendapatkan kembalian:\n$$900.000 - 800.000 = 100.000$$\nJadi, Pak Danu menerima kembalian sebesar Rp100.000,00.\n\n**Jawaban:** Uang kembalian yang diterima Pak Danu adalah Rp100.000,00 (Opsi A)."
        },
        {
          "id": "sd5-b1-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai angka 7 pada bilangan 74.825 adalah...",
          "options": [
            {
              "key": "A",
              "text": "7.000"
            },
            {
              "key": "B",
              "text": "700"
            },
            {
              "key": "C",
              "text": "70"
            },
            {
              "key": "D",
              "text": "70.000"
            }
          ],
          "correctAnswer": "D",
          "hint": "Angka 7 menempati posisi puluhan ribu.",
          "bestSolution": "**Diketahui:**\n- Bilangan yang diamati adalah 74.825.\n- Angka 7 berada pada posisi paling kiri, yaitu tempat puluhan ribu.\n\n**Ditanya:** Berapakah nilai angka 7 pada bilangan 74.825?\n\n**Langkah Penyelesaian:**\n1. Uraikan nilai tempat bilangan 74.825: 7 menempati puluhan ribu, 4 menempati ribuan, 8 menempati ratusan, 2 menempati puluhan, dan 5 menempati satuan.\n2. Nilai angka 7 diperoleh dari angka dikalikan nilai tempat puluhan ribu:\n$$7 \\times 10.000 = 70.000$$\n3. Jadi, angka 7 pada bilangan tersebut bernilai 70.000.\n\n**Jawaban:** Nilai angka 7 pada bilangan 74.825 adalah 70.000 (Opsi D)."
        },
        {
          "id": "sd5-b1-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari operasi $45.670 + 28.450$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "73.120"
            },
            {
              "key": "B",
              "text": "74.120"
            },
            {
              "key": "C",
              "text": "74.020"
            },
            {
              "key": "D",
              "text": "73.020"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jumlahkan dengan cara bersusun pendek mulai dari satuan.",
          "bestSolution": "**Diketahui:**\n- Operasi penjumlahan yang diminta adalah $45.670 + 28.450$.\n\n**Ditanya:** Berapakah hasil dari $45.670 + 28.450$?\n\n**Langkah Penyelesaian:**\n1. Jumlahkan mulai dari satuan: $0 + 0 = 0$.\n2. Jumlahkan puluhan: $7 + 5 = 12$, tulis 2 simpan 1 ke ratusan.\n3. Jumlahkan ratusan: $6 + 4 + 1 = 11$, tulis 1 simpan 1 ke ribuan.\n4. Jumlahkan ribuan: $5 + 8 + 1 = 14$, tulis 4 simpan 1 ke puluhan ribu.\n5. Jumlahkan puluhan ribu: $4 + 2 + 1 = 7$. Hasil akhirnya:\n$$45.670 + 28.450 = 74.120$$\n\n**Jawaban:** Hasil dari $45.670 + 28.450$ adalah 74.120 (Opsi B)."
        },
        {
          "id": "sd5-b1-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil pengurangan $62.500 - 37.850$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "25.650"
            },
            {
              "key": "B",
              "text": "24.750"
            },
            {
              "key": "C",
              "text": "24.650"
            },
            {
              "key": "D",
              "text": "25.750"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kurangkan secara bersusun dengan teknik meminjam.",
          "bestSolution": "**Diketahui:**\n- Operasi pengurangan yang diminta adalah $62.500 - 37.850$.\n\n**Ditanya:** Berapakah hasil dari $62.500 - 37.850$?\n\n**Langkah Penyelesaian:**\n1. Kurangkan secara bersusun dari satuan. Karena 0 tidak cukup dikurangi 0, lanjut ke puluhan: $0 - 5$ memerlukan peminjaman dari ratusan, sehingga menjadi $10 - 5 = 5$ dan ratusan berkurang.\n2. Ratusan setelah dipinjam menjadi 4, lalu $4 - 8$ memerlukan pinjaman dari ribuan sehingga $14 - 8 = 6$.\n3. Ribuan setelah dipinjam menjadi 1, lalu $1 - 7$ memerlukan pinjaman dari puluhan ribu sehingga $11 - 7 = 4$.\n4. Puluhan ribu setelah dipinjam menjadi 5, lalu $5 - 3 = 2$. Hasilnya:\n$$62.500 - 37.850 = 24.650$$\n\n**Jawaban:** Hasil dari $62.500 - 37.850$ adalah 24.650 (Opsi C)."
        },
        {
          "id": "sd5-b1-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk perkalian $350 \\times 40$ menghasilkan nilai...",
          "options": [
            {
              "key": "A",
              "text": "140.000"
            },
            {
              "key": "B",
              "text": "1.400"
            },
            {
              "key": "C",
              "text": "12.000"
            },
            {
              "key": "D",
              "text": "14.000"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan bilangan depannya terlebih dahulu tanpa nol, lalu tambahkan total banyak angka nol dari kedua bilangan pengali.",
          "bestSolution": "**Diketahui:**\n- Operasi perkalian yang diminta adalah $350 \\times 40$.\n\n**Ditanya:** Berapakah hasil dari $350 \\times 40$?\n\n**Langkah Penyelesaian:**\n1. Kalikan angka tidak nol terlebih dahulu: $35 \\times 4 = 140$.\n2. Hitung banyak angka nol pada kedua bilangan, yaitu satu nol pada 350 dan satu nol pada 40 sehingga totalnya dua nol.\n3. Tambahkan dua nol di belakang hasil perkalian:\n$$350 \\times 40 = 140 \\times 100 = 14.000$$\nJadi, hasilnya adalah 14.000.\n\n**Jawaban:** Bentuk perkalian $350 \\times 40$ menghasilkan 14.000 (Opsi D)."
        },
        {
          "id": "sd5-b1-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil pembagian $48.000 : 60$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "800"
            },
            {
              "key": "B",
              "text": "80"
            },
            {
              "key": "C",
              "text": "8.000"
            },
            {
              "key": "D",
              "text": "600"
            }
          ],
          "correctAnswer": "A",
          "hint": "Hilangkan jumlah nol yang sama pada bilangan yang dibagi dan pembaginya terlebih dahulu sebelum membagi.",
          "bestSolution": "**Diketahui:**\n- Operasi pembagian yang diminta adalah $48.000 : 60$.\n\n**Ditanya:** Berapakah hasil dari $48.000 : 60$?\n\n**Langkah Penyelesaian:**\n1. Sederhanakan pembagian dengan membagi bilangan yang dibagi dan pembaginya dengan 10, yaitu menghilangkan satu angka nol yang sama:\n$$48.000 : 60 = 4.800 : 6$$\n2. Lakukan pembagian: $48 : 6 = 8$, lalu tambahkan dua nol dari 4.800.\n3. Dengan demikian:\n$$48.000 : 60 = 800$$\nHasil 800 sesuai dengan perkiraan karena $800 \\times 60 = 48.000$.\n\n**Jawaban:** Hasil pembagian $48.000 : 60$ adalah 800 (Opsi A)."
        },
        {
          "id": "sd5-b1-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bilangan 68.742 jika dibulatkan ke ribuan terdekat menjadi...",
          "options": [
            {
              "key": "A",
              "text": "68.000"
            },
            {
              "key": "B",
              "text": "69.000"
            },
            {
              "key": "C",
              "text": "70.000"
            },
            {
              "key": "D",
              "text": "68.700"
            }
          ],
          "correctAnswer": "B",
          "hint": "Lihat angka ratusan yaitu 7 ($7 \\ge 5$), maka bulatkan ke atas.",
          "bestSolution": "**Diketahui:**\n- Bilangan yang akan dibulatkan adalah 68.742.\n- Pembulatan diminta ke ribuan terdekat.\n\n**Ditanya:** Berapakah hasil pembulatan 68.742 ke ribuan terdekat?\n\n**Langkah Penyelesaian:**\n1. Untuk membulatkan ke ribuan, perhatikan angka ratusannya. Pada 68.742, angka ratusannya adalah 7.\n2. Karena $7 \\ge 5$, pembulatan dilakukan ke atas dengan menambahkan 1 pada angka ribuan, yaitu dari 8 menjadi 9.\n3. Angka di belakang ribuan diubah menjadi 0, sehingga:\n$$68.742 \\approx 69.000$$\n\n**Jawaban:** Bilangan 68.742 jika dibulatkan ke ribuan terdekat menjadi 69.000 (Opsi B)."
        },
        {
          "id": "sd5-b1-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Koperasi sekolah memiliki modal Rp85.000,00. Koperasi membeli buku seharga Rp47.500,00 dan alat tulis seharga Rp22.500,00. Sisa modal koperasi sekarang adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp16.000,00"
            },
            {
              "key": "B",
              "text": "Rp14.000,00"
            },
            {
              "key": "C",
              "text": "Rp15.000,00"
            },
            {
              "key": "D",
              "text": "Rp17.500,00"
            }
          ],
          "correctAnswer": "C",
          "hint": "Jumlahkan terlebih dahulu harga buku dan alat tulis untuk mendapatkan total belanja, kemudian kurangkan dari modal awal.",
          "bestSolution": "**Diketahui:**\n- Modal koperasi sekolah adalah Rp85.000,00.\n- Koperasi membeli buku seharga Rp47.500,00 dan alat tulis seharga Rp22.500,00.\n\n**Ditanya:** Berapakah sisa modal koperasi sekarang?\n\n**Langkah Penyelesaian:**\n1. Hitung total belanja dengan menjumlahkan harga buku dan alat tulis:\n$$47.500 + 22.500 = 70.000$$\n2. Kurangkan modal awal dengan total belanja untuk mengetahui sisa modal:\n$$85.000 - 70.000 = 15.000$$\nJadi, sisa modal koperasi adalah Rp15.000,00.\n\n**Jawaban:** Sisa modal koperasi sekarang adalah Rp15.000,00 (Opsi C)."
        },
        {
          "id": "sd5-b1-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah truk mengangkut 45 karung beras. Setiap karung beras memiliki berat 25 kg. Total berat seluruh beras yang diangkut truk tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "1.100 kg"
            },
            {
              "key": "B",
              "text": "1.150 kg"
            },
            {
              "key": "C",
              "text": "1.125 kg"
            },
            {
              "key": "D",
              "text": "1.225 kg"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kalikan banyak karung dengan berat tiap karung: $45 \\times 25$.",
          "bestSolution": "**Diketahui:**\n- Truk mengangkut 45 karung beras.\n- Berat setiap karung beras adalah 25 kg.\n\n**Ditanya:** Berapakah total berat seluruh beras yang diangkut truk?\n\n**Langkah Penyelesaian:**\n1. Total berat diperoleh dengan mengalikan banyak karung dengan berat tiap karung:\n$$45 \\times 25$$\n2. Hitung perkalian tersebut: $45 \\times 20 = 900$ dan $45 \\times 5 = 225$.\n3. Jumlahkan kedua hasilnya:\n$$900 + 225 = 1.125$$\nJadi, total berat seluruh beras adalah 1.125 kg.\n\n**Jawaban:** Total berat seluruh beras yang diangkut truk adalah 1.125 kg (Opsi C)."
        },
        {
          "id": "sd5-b1-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Urutan bilangan berikut dari yang terkecil hingga terbesar adalah...",
          "options": [
            {
              "key": "A",
              "text": "35.400, 35.100, 34.800, 34.500"
            },
            {
              "key": "B",
              "text": "34.800, 34.500, 35.100, 35.400"
            },
            {
              "key": "C",
              "text": "34.500, 35.100, 34.800, 35.400"
            },
            {
              "key": "D",
              "text": "34.500, 34.800, 35.100, 35.400"
            }
          ],
          "correctAnswer": "D",
          "hint": "Bandingkan nilai tempat puluhan ribu, ribuan, lalu ratusan.",
          "bestSolution": "**Diketahui:**\n- Empat bilangan yang akan diurutkan adalah 35.400; 35.100; 34.800; dan 34.500.\n\n**Ditanya:** Bagaimana urutan bilangan tersebut dari yang terkecil hingga terbesar?\n\n**Langkah Penyelesaian:**\n1. Bandingkan angka puluhan ribu. Semua bilangan memiliki angka 3, sehingga dilanjutkan ke angka ribuan.\n2. Angka ribuan terkecil adalah 4, yaitu pada 34.500 dan 34.800. Bandingkan ratusannya: 500 lebih kecil daripada 800 sehingga 34.500 < 34.800.\n3. Selanjutnya angka ribuan 5, yaitu pada 35.100 dan 35.400. Bandingkan ratusannya: 100 lebih kecil daripada 400 sehingga 35.100 < 35.400.\n4. Urutan lengkapnya adalah:\n$$34.500 < 34.800 < 35.100 < 35.400$$\n\n**Jawaban:** Urutan dari terkecil hingga terbesar adalah 34.500; 34.800; 35.100; 35.400 (Opsi D)."
        },
        {
          "id": "sd5-b1-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil operasi hitung campuran $15.000 + 4.000 \\times 5 - 8.000$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "87.000"
            },
            {
              "key": "B",
              "text": "27.000"
            },
            {
              "key": "C",
              "text": "25.000"
            },
            {
              "key": "D",
              "text": "30.000"
            }
          ],
          "correctAnswer": "B",
          "hint": "Dahulukan operasi perkalian sebelum penjumlahan dan pengurangan.",
          "bestSolution": "**Diketahui:**\n- Operasi hitung campuran yang diminta adalah $15.000 + 4.000 \\times 5 - 8.000$.\n\n**Ditanya:** Berapakah hasil operasi hitung campuran tersebut?\n\n**Langkah Penyelesaian:**\n1. Dalam operasi hitung campuran, kerjakan perkalian terlebih dahulu:\n$$4.000 \\times 5 = 20.000$$\n2. Tulis kembali operasi dengan hasil perkalian, lalu kerjakan penjumlahan dari kiri:\n$$15.000 + 20.000 - 8.000 = 35.000 - 8.000$$\n3. Kurangkan untuk memperoleh hasil akhir:\n$$35.000 - 8.000 = 27.000$$\n\n**Jawaban:** Hasil operasi hitung campuran tersebut adalah 27.000 (Opsi B)."
        },
        {
          "id": "sd5-b1-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah pabrik roti memproduksi 1.250 bungkus roti setiap hari. Berapa banyak roti yang diproduksi pabrik tersebut dalam 24 hari?",
          "options": [
            {
              "key": "A",
              "text": "28.000 bungkus"
            },
            {
              "key": "B",
              "text": "30.000 bungkus"
            },
            {
              "key": "C",
              "text": "32.000 bungkus"
            },
            {
              "key": "D",
              "text": "25.000 bungkus"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kalikan $1.250 \\times 24$.",
          "bestSolution": "**Diketahui:**\n- Pabrik roti memproduksi 1.250 bungkus roti setiap hari.\n- Waktu produksi yang ditanyakan adalah 24 hari.\n\n**Ditanya:** Berapa banyak roti yang diproduksi dalam 24 hari?\n\n**Langkah Penyelesaian:**\n1. Banyak roti selama 24 hari dihitung dengan mengalikan produksi harian dengan banyak hari:\n$$1.250 \\times 24$$\n2. Uraikan perkalian menjadi dua bagian agar mudah dihitung:\n$$1.250 \\times 20 = 25.000$$\n$$1.250 \\times 4 = 5.000$$\n3. Jumlahkan kedua hasil tersebut:\n$$25.000 + 5.000 = 30.000$$\nJadi, pabrik memproduksi 30.000 bungkus roti dalam 24 hari.\n\n**Jawaban:** Banyak roti yang diproduksi dalam 24 hari adalah 30.000 bungkus (Opsi B)."
        },
        {
          "id": "sd5-b1-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah yayasan sosial menerima sumbangan Rp75.000.000,00. Uang tersebut dibagikan kepada 30 panti asuhan secara merata. Setiap panti asuhan membagikan lagi uang yang diterima kepada 25 anak asuhnya sama rata. Berapakah uang yang diterima setiap anak asuh?",
          "options": [
            {
              "key": "A",
              "text": "Rp125.000,00"
            },
            {
              "key": "B",
              "text": "Rp80.000,00"
            },
            {
              "key": "C",
              "text": "Rp150.000,00"
            },
            {
              "key": "D",
              "text": "Rp100.000,00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung bagian uang untuk setiap panti asuhan terlebih dahulu dengan membagi total sumbangan dengan jumlah panti, lalu bagi hasilnya dengan jumlah anak asuh di setiap panti.",
          "bestSolution": "**Diketahui:**\n- Total sumbangan yang diterima yayasan adalah Rp75.000.000,00.\n- Sumbangan dibagikan merata kepada 30 panti asuhan.\n- Setiap panti membagikannya merata kepada 25 anak asuh.\n\n**Ditanya:** Berapakah uang yang diterima setiap anak asuh?\n\n**Langkah Penyelesaian:**\n1. Hitung uang yang diterima setiap panti asuhan dengan membagi total sumbangan dengan banyak panti:\n$$75.000.000 : 30 = 2.500.000$$\n2. Bagi uang setiap panti dengan banyak anak asuh di panti tersebut:\n$$2.500.000 : 25 = 100.000$$\n3. Jadi, setiap anak asuh menerima Rp100.000,00.\n\n**Jawaban:** Uang yang diterima setiap anak asuh adalah Rp100.000,00 (Opsi D)."
        },
        {
          "id": "sd5-b1-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Nilai $n$ yang memenuhi persamaan $n - 18.750 = 34.250 + 12.000$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "65.000"
            },
            {
              "key": "B",
              "text": "64.000"
            },
            {
              "key": "C",
              "text": "66.000"
            },
            {
              "key": "D",
              "text": "63.500"
            }
          ],
          "correctAnswer": "A",
          "hint": "Sederhanakan terlebih dahulu operasi penjumlahan di ruas kanan persamaan, kemudian cari nilai n.",
          "bestSolution": "**Diketahui:**\n- Persamaan yang diberikan adalah $n - 18.750 = 34.250 + 12.000$.\n\n**Ditanya:** Berapakah nilai $n$ yang memenuhi persamaan tersebut?\n\n**Langkah Penyelesaian:**\n1. Sederhanakan ruas kanan dengan menjumlahkan kedua bilangan:\n$$34.250 + 12.000 = 46.250$$\n2. Persamaan menjadi $n - 18.750 = 46.250$. Untuk mencari $n$, tambahkan 18.750 pada kedua ruas:\n$$n = 46.250 + 18.750$$\n3. Hitung penjumlahan tersebut:\n$$n = 65.000$$\n4. Periksa: $65.000 - 18.750 = 46.250$, sesuai dengan ruas kanan.\n\n**Jawaban:** Nilai $n$ yang memenuhi persamaan adalah 65.000 (Opsi A)."
        },
        {
          "id": "sd5-b1-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dalam suatu perayaan hari kemerdekaan, panitia menyiapkan 64 kotak air mineral. Setiap kotak berisi 48 botol. Jika 2.500 botol air telah dibagikan kepada peserta, berapa botol air mineral yang masih tersisa?",
          "options": [
            {
              "key": "A",
              "text": "572 botol"
            },
            {
              "key": "B",
              "text": "562 botol"
            },
            {
              "key": "C",
              "text": "582 botol"
            },
            {
              "key": "D",
              "text": "602 botol"
            }
          ],
          "correctAnswer": "A",
          "hint": "Hitung total keseluruhan botol air mineral dengan mengalikan jumlah kotak dengan isi per kotak, lalu kurangkan dengan jumlah botol yang sudah dibagikan.",
          "bestSolution": "**Diketahui:**\n- Panitia menyiapkan 64 kotak air mineral.\n- Setiap kotak berisi 48 botol.\n- Sebanyak 2.500 botol telah dibagikan.\n\n**Ditanya:** Berapa botol air mineral yang masih tersisa?\n\n**Langkah Penyelesaian:**\n1. Hitung total botol air mineral dengan mengalikan banyak kotak dan isi setiap kotak:\n$$64 \\times 48 = 3.072$$\n2. Kurangkan total botol dengan botol yang telah dibagikan:\n$$3.072 - 2.500 = 572$$\n3. Jadi, botol air mineral yang masih tersisa adalah 572 botol.\n\n**Jawaban:** Botol air mineral yang masih tersisa adalah 572 botol (Opsi A)."
        },
        {
          "id": "sd5-b1-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Selisih nilai angka 8 pada bilangan 84.815 adalah...",
          "options": [
            {
              "key": "A",
              "text": "79.000"
            },
            {
              "key": "B",
              "text": "79.200"
            },
            {
              "key": "C",
              "text": "80.800"
            },
            {
              "key": "D",
              "text": "72.000"
            }
          ],
          "correctAnswer": "B",
          "hint": "Angka 8 pertama bernilai 80.000 dan angka 8 kedua bernilai 800.",
          "bestSolution": "**Diketahui:**\n- Bilangan yang diamati adalah 84.815.\n- Terdapat dua angka 8 pada bilangan tersebut, yaitu pada tempat puluhan ribu dan tempat ratusan.\n\n**Ditanya:** Berapakah selisih nilai kedua angka 8 tersebut?\n\n**Langkah Penyelesaian:**\n1. Tentukan nilai angka 8 yang pertama, yaitu pada tempat puluhan ribu:\n$$8 \\times 10.000 = 80.000$$\n2. Tentukan nilai angka 8 yang kedua, yaitu pada tempat ratusan:\n$$8 \\times 100 = 800$$\n3. Kurangkan nilai yang besar dengan nilai yang kecil untuk mencari selisih:\n$$80.000 - 800 = 79.200$$\n\n**Jawaban:** Selisih nilai angka 8 pada bilangan 84.815 adalah 79.200 (Opsi B)."
        },
        {
          "id": "sd5-b1-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah toko grosir menjual beras kemasan 5 kg seharga Rp65.000,00 dan kemasan 10 kg seharga Rp125.000,00. Jika seorang pembeli ingin membeli 30 kg beras dengan harga paling hemat, berapakah uang yang harus ia bayar?",
          "options": [
            {
              "key": "A",
              "text": "Rp375.000,00"
            },
            {
              "key": "B",
              "text": "Rp390.000,00"
            },
            {
              "key": "C",
              "text": "Rp380.000,00"
            },
            {
              "key": "D",
              "text": "Rp400.000,00"
            }
          ],
          "correctAnswer": "A",
          "hint": "Bandingkan total harga jika membeli kemasan 10 kg sebanyak 3 buah dengan membeli kemasan 5 kg sebanyak 6 buah untuk menentukan pilihan yang paling murah.",
          "bestSolution": "**Diketahui:**\n- Toko menjual beras kemasan 5 kg seharga Rp65.000,00.\n- Toko juga menjual beras kemasan 10 kg seharga Rp125.000,00.\n- Pembeli ingin membeli 30 kg beras dengan harga paling hemat.\n\n**Ditanya:** Berapa uang yang harus dibayar pembeli agar mendapatkan harga paling hemat?\n\n**Langkah Penyelesaian:**\n1. Cara membeli dengan kemasan 10 kg: 30 kg memerlukan $30 : 10 = 3$ kemasan.\n$$3 \\times 125.000 = 375.000$$\n2. Cara membeli dengan kemasan 5 kg: 30 kg memerlukan $30 : 5 = 6$ kemasan.\n$$6 \\times 65.000 = 390.000$$\n3. Bandingkan kedua biaya: Rp375.000,00 lebih murah daripada Rp390.000,00, sehingga pilihan paling hemat adalah membeli 3 kemasan 10 kg.\n\n**Jawaban:** Uang yang harus dibayar adalah Rp375.000,00 (Opsi A)."
        }
      ]
    },
    {
      "id": "sd5-bab2-kpk-fpb",
      "title": "Bab 2: KPK dan FPB",
      "summary": {
        "overview": "Bayangkan dua lampu hias di gapura kampung: lampu merah berkedip setiap 4 detik sekali dan lampu hijau berkedip setiap 6 detik sekali. Kapankah kedua lampu tersebut akan menyala berkedip bersamaan untuk pertama kalinya? Atau bayangkan Ibu membuat 24 kue nastar dan 36 kue pastel yang ingin dibagikan ke dalam piring-piring dengan isi yang sama banyak tanpa tersisa. Berapa piring paling banyak yang dibutuhkan Ibu? Masalah serupa juga dihadapi petugas stasiun kereta api dalam menyinkronkan jadwal keberangkatan kereta antarkota yang berangkat secara berkala.\n\nDua permasalahan nyata tersebut diselesaikan dengan konsep matematika yang sangat terkenal: Kelipatan Persekutuan Terkecil (KPK) dan Faktor Persekutuan Terbesar (FPB). KPK digunakan untuk menyelaraskan jadwal peristiwa berulang yang terjadi bersamaan di masa depan, sedangkan FPB digunakan untuk membagi sejumlah benda menjadi kelompok-kelompok yang sama rata dan adil tanpa ada sisa sedikit pun.\n\nBab ini menuntun siswa Kelas 5 menguasai faktor bilangan dan kelipatan bilangan, mengenali bilangan prima (bilangan yang hanya memiliki 2 faktor), membuat pohon faktor untuk menentukan faktorisasi prima, serta menentukan KPK dan FPB menggunakan metode faktorisasi prima maupun metode tabel (pembagian bersama).",
        "coreConcepts": [
          "Bilangan Prima: Bilangan asli yang lebih besar dari 1 dan hanya memiliki tepat 2 faktor pembagi, yaitu 1 dan bilangan itu sendiri: $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, \\dots$ Angka 2 adalah satu-satunya bilangan prima yang genap.",
          "Faktorisasi Prima: Menyatakan suatu bilangan sebagai perkalian dari bilangan-bilangan primanya (menggunakan pohon faktor).",
          "KPK (Kelipatan Persekutuan Terkecil): Bilangan kelipatan terkecil yang habis dibagi oleh kedua bilangan tersebut. Cara faktorisasi prima: kalikan SEMUA faktor prima yang ada, jika ada faktor yang sama pilih yang memiliki PANGKAT TERTINGGI.",
          "FPB (Faktor Persekutuan Terbesar): Bilangan faktor terbesar yang dapat membagi habis kedua bilangan tersebut tanpa sisa. Cara faktorisasi prima: kalikan HANYA faktor prima yang SAMA dengan memilih PANGKAT TERENDAH."
        ],
        "workedExamples": [
          {
            "title": "Menentukan KPK dan FPB dari 24 dan 36",
            "problem": "Tentukan KPK dan FPB dari bilangan 24 dan 36 menggunakan faktorisasi prima.",
            "solution": "Langkah 1: Buat faktorisasi prima menggunakan pohon faktor:\n- $24 = 2^3 \\times 3$\n- $36 = 2^2 \\times 3^2$\n\nLangkah 2: Menentukan FPB (pilih faktor yang sama dengan pangkat terendah):\n$$\\text{FPB} = 2^2 \\times 3 = 4 \\times 3 = 12$$\n\nLangkah 3: Menentukan KPK (pilih semua faktor dengan pangkat tertinggi):\n$$\\text{KPK} = 2^3 \\times 3^2 = 8 \\times 9 = 72$$\nFPB dari 24 dan 36 adalah **12** dan KPK-nya adalah **72**."
          },
          {
            "title": "Jadwal Les Bersama Menggunakan KPK",
            "problem": "Riko berlatih renang setiap 4 hari sekali, sedangkan Dimas berlatih renang setiap 6 hari sekali di kolam yang sama. Jika mereka berlatih bersama-sama pada hari Minggu, berapa hari lagikah mereka akan berlatih bersama untuk kedua kalinya?",
            "solution": "Langkah 1: Masalah jadwal bersama diselesaikan dengan mencari KPK dari 4 dan 6:\n- Kelipatan 4: $4, 8, 12, 16, 20, \\dots$\n- Kelipatan 6: $6, 12, 18, 24, \\dots$\n\nLangkah 2: Kelipatan persekutuan terkecilnya adalah **12**.\n\nLangkah 3: Kesimpulan:\nMereka akan berlatih renang bersama kembali setelah **12 hari**."
          }
        ],
        "keyFormulas": [
          {
            "label": "FPB",
            "formula": "\\text{Faktor sama pangkat terkecil}"
          },
          {
            "label": "KPK",
            "formula": "\\text{Semua faktor pangkat terbesar}"
          }
        ],
        "misconceptions": [
          "Tertukar antara KPK dan FPB pada soal cerita: ingat bahwa jadwal bersama selalu menggunakan KPK, sedangkan pembagian bingkisan merata menggunakan FPB.",
          "Memasukkan angka 1 sebagai bilangan prima. Angka 1 bukan bilangan prima karena hanya memiliki 1 faktor."
        ],
        "tutorTip": "Kata kunci soal cerita: Jika ada kata 'bersama-sama lagi, setiap sekian hari' = cari KPK. Jika ada kata 'dibagi sama banyak, bingkisan paling banyak' = cari FPB!"
      },
      "questions": [
        {
          "id": "sd5-b2-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Faktorisasi prima dari bilangan 60 adalah...",
          "options": [
            {
              "key": "A",
              "text": "$2 \\times 3^2 \\times 5$"
            },
            {
              "key": "B",
              "text": "$2 \\times 3 \\times 5$"
            },
            {
              "key": "C",
              "text": "$2^3 \\times 3 \\times 5$"
            },
            {
              "key": "D",
              "text": "$2^2 \\times 3 \\times 5$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan pembagian berulang dengan bilangan prima terkecil secara berturut-turut hingga tersisa bilangan prima.",
          "bestSolution": "**Diketahui:**\n- Bilangan yang akan difaktorisasi adalah 60.\n\n**Ditanya:** Bagaimana faktorisasi prima dari bilangan 60?\n\n**Langkah Penyelesaian:**\n1. Bagi 60 dengan bilangan prima terkecil, yaitu 2: $60 : 2 = 30$.\n2. Bagi 30 dengan 2: $30 : 2 = 15$. Hasil 15 tidak dapat dibagi 2, sehingga lanjut ke bilangan prima 3: $15 : 3 = 5$.\n3. Karena 5 sudah merupakan bilangan prima, pembagian berhenti. Faktor primanya adalah 2, 2, 3, dan 5.\n4. Tulis dalam bentuk pangkat:\n$$60 = 2 \\times 2 \\times 3 \\times 5 = 2^2 \\times 3 \\times 5$$\n\n**Jawaban:** Faktorisasi prima dari 60 adalah $2^2 \\times 3 \\times 5$ (Opsi D)."
        },
        {
          "id": "sd5-b2-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "FPB dari bilangan 18 dan 24 adalah...",
          "options": [
            {
              "key": "A",
              "text": "12"
            },
            {
              "key": "B",
              "text": "6"
            },
            {
              "key": "C",
              "text": "3"
            },
            {
              "key": "D",
              "text": "8"
            }
          ],
          "correctAnswer": "B",
          "hint": "Faktor dari 18 yang juga membagi habis 24 yang terbesar adalah 6.",
          "bestSolution": "**Diketahui:**\n- Dua bilangan yang dicari FPB-nya adalah 18 dan 24.\n\n**Ditanya:** Berapakah FPB dari 18 dan 24?\n\n**Langkah Penyelesaian:**\n1. Tentukan faktorisasi prima masing-masing bilangan:\n$$18 = 2 \\times 3^2$$\n$$24 = 2^3 \\times 3$$\n2. FPB diambil dari faktor prima yang sama pada kedua bilangan dengan pangkat terkecil. Faktor yang sama adalah 2 dan 3; pangkat terkecil untuk 2 adalah $2^1$, sedangkan untuk 3 adalah $3^1$.\n3. Kalikan faktor-faktor tersebut:\n$$\\text{FPB} = 2 \\times 3 = 6$$\nPeriksa: 6 membagi habis 18 dan 24, serta tidak ada bilangan lebih besar yang membagi habis keduanya.\n\n**Jawaban:** FPB dari bilangan 18 dan 24 adalah 6 (Opsi B)."
        },
        {
          "id": "sd5-b2-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "KPK dari bilangan 12 dan 15 adalah...",
          "options": [
            {
              "key": "A",
              "text": "30"
            },
            {
              "key": "B",
              "text": "180"
            },
            {
              "key": "C",
              "text": "60"
            },
            {
              "key": "D",
              "text": "45"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tentukan faktorisasi prima dari masing-masing bilangan, lalu kalikan semua faktor prima dengan mengambil pangkat terbesar untuk setiap faktor.",
          "bestSolution": "**Diketahui:**\n- Dua bilangan yang dicari KPK-nya adalah 12 dan 15.\n\n**Ditanya:** Berapakah KPK dari 12 dan 15?\n\n**Langkah Penyelesaian:**\n1. Tentukan faktorisasi prima kedua bilangan:\n$$12 = 2^2 \\times 3$$\n$$15 = 3 \\times 5$$\n2. KPK diambil dari semua faktor prima yang muncul dengan pangkat terbesar, yaitu $2^2$, 3, dan 5.\n3. Kalikan semua faktor tersebut:\n$$\\text{KPK} = 2^2 \\times 3 \\times 5 = 4 \\times 15 = 60$$\nPeriksa: 60 habis dibagi 12 dan 15, dan merupakan kelipatan persekutuan terkecil.\n\n**Jawaban:** KPK dari bilangan 12 dan 15 adalah 60 (Opsi C)."
        },
        {
          "id": "sd5-b2-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Ibu memiliki 30 kue bolu dan 45 permen cokelat. Ibu ingin memasukkan kue dan cokelat tersebut ke dalam beberapa kantong plastik dengan jumlah dan jenis yang sama banyak tanpa tersisa. Berapa kantong plastik paling banyak yang dapat dibuat Ibu?",
          "options": [
            {
              "key": "A",
              "text": "10 kantong"
            },
            {
              "key": "B",
              "text": "5 kantong"
            },
            {
              "key": "C",
              "text": "15 kantong"
            },
            {
              "key": "D",
              "text": "30 kantong"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan FPB dari 30 dan 45 untuk mencari banyak kantong paling banyak.",
          "bestSolution": "**Diketahui:**\n- Ibu memiliki 30 kue bolu dan 45 permen cokelat.\n- Kedua jenis makanan akan dimasukkan ke dalam beberapa kantong plastik dengan jumlah dan jenis yang sama banyak tanpa tersisa.\n\n**Ditanya:** Berapa kantong plastik paling banyak yang dapat dibuat Ibu?\n\n**Langkah Penyelesaian:**\n1. Banyak kantong paling banyak ditentukan oleh FPB dari 30 dan 45. Tentukan faktorisasi primanya:\n$$30 = 2 \\times 3 \\times 5$$\n$$45 = 3^2 \\times 5$$\n2. Ambil faktor prima yang sama dengan pangkat terkecil, yaitu 3 dan 5:\n$$\\text{FPB} = 3 \\times 5 = 15$$\n3. Jadi, kantong plastik paling banyak yang dapat dibuat adalah 15 kantong, masing-masing berisi 2 kue bolu dan 3 permen cokelat.\n\n**Jawaban:** Kantong plastik paling banyak yang dapat dibuat Ibu adalah 15 kantong (Opsi C)."
        },
        {
          "id": "sd5-b2-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Faktor persekutuan terbesar (FPB) dari 12 dan 18 adalah...",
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
              "text": "3"
            },
            {
              "key": "D",
              "text": "2"
            }
          ],
          "correctAnswer": "B",
          "hint": "Faktor 12: 1, 2, 3, 4, 6, 12. Faktor 18: 1, 2, 3, 6, 9, 18. Yang terbesar adalah 6.",
          "bestSolution": "**Diketahui:**\n- Dua bilangan yang dicari FPB-nya adalah 12 dan 18.\n\n**Ditanya:** Berapakah faktor persekutuan terbesar (FPB) dari 12 dan 18?\n\n**Langkah Penyelesaian:**\n1. Daftarkan faktor dari 12, yaitu 1, 2, 3, 4, 6, dan 12.\n2. Daftarkan faktor dari 18, yaitu 1, 2, 3, 6, 9, dan 18.\n3. Faktor yang dimiliki kedua bilangan adalah 1, 2, 3, dan 6. Faktor terbesar di antara faktor persekutuan tersebut adalah 6.\n4. Dengan faktorisasi prima juga diperoleh $12 = 2^2 \\times 3$ dan $18 = 2 \\times 3^2$, sehingga $\\text{FPB} = 2 \\times 3 = 6$.\n\n**Jawaban:** FPB dari 12 dan 18 adalah 6 (Opsi B)."
        },
        {
          "id": "sd5-b2-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Kelipatan persekutuan terkecil (KPK) dari 15 dan 20 adalah...",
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
              "text": "45"
            },
            {
              "key": "D",
              "text": "120"
            }
          ],
          "correctAnswer": "A",
          "hint": "KPK diperoleh dari perkalian faktor prima pangkat tertinggi: $2^2 \\times 3 \\times 5$.",
          "bestSolution": "**Diketahui:**\n- Dua bilangan yang dicari KPK-nya adalah 15 dan 20.\n\n**Ditanya:** Berapakah KPK dari 15 dan 20?\n\n**Langkah Penyelesaian:**\n1. Tentukan faktorisasi prima dari kedua bilangan:\n$$15 = 3 \\times 5$$\n$$20 = 2^2 \\times 5$$\n2. KPK diperoleh dengan mengalikan semua faktor prima yang muncul dengan pangkat terbesar, yaitu $2^2$, 3, dan 5.\n3. Hitung hasilnya:\n$$\\text{KPK} = 2^2 \\times 3 \\times 5 = 4 \\times 3 \\times 5 = 60$$\nPeriksa: 60 habis dibagi 15 dan 20 serta merupakan kelipatan persekutuan terkecil.\n\n**Jawaban:** KPK dari 15 dan 20 adalah 60 (Opsi A)."
        },
        {
          "id": "sd5-b2-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Faktorisasi prima dari bilangan 72 adalah...",
          "options": [
            {
              "key": "A",
              "text": "2^2 \\times 3^3"
            },
            {
              "key": "B",
              "text": "2^4 \\times 3"
            },
            {
              "key": "C",
              "text": "2^3 \\times 3^2"
            },
            {
              "key": "D",
              "text": "2 \\times 3^3"
            }
          ],
          "correctAnswer": "C",
          "hint": "Lakukan pembagian berturut-turut dengan bilangan prima mulai dari 2 sampai habis.",
          "bestSolution": "**Diketahui:**\n- Bilangan yang akan difaktorisasi adalah 72.\n\n**Ditanya:** Bagaimana faktorisasi prima dari 72?\n\n**Langkah Penyelesaian:**\n1. Bagi 72 secara berturut-turut dengan bilangan prima. Mulai dari 2: $72 : 2 = 36$, lalu $36 : 2 = 18$, dan $18 : 2 = 9$.\n2. Hasil 9 tidak dapat dibagi 2, sehingga dibagi dengan 3: $9 : 3 = 3$, lalu $3 : 3 = 1$.\n3. Faktor primanya adalah 2, 2, 2, 3, dan 3. Dalam bentuk pangkat:\n$$72 = 2 \\times 2 \\times 2 \\times 3 \\times 3 = 2^3 \\times 3^2$$\n4. Periksa: $2^3 \\times 3^2 = 8 \\times 9 = 72$.\n\n**Jawaban:** Faktorisasi prima dari bilangan 72 adalah $2^3 \\times 3^2$ (Opsi C)."
        },
        {
          "id": "sd5-b2-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "FPB dari 24, 36, dan 48 adalah...",
          "options": [
            {
              "key": "A",
              "text": "12"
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
              "text": "24"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan faktorisasi prima dari setiap bilangan, lalu pilih faktor prima yang sama dengan pangkat terkecil.",
          "bestSolution": "**Diketahui:**\n- Tiga bilangan yang dicari FPB-nya adalah 24, 36, dan 48.\n\n**Ditanya:** Berapakah FPB dari 24, 36, dan 48?\n\n**Langkah Penyelesaian:**\n1. Tentukan faktorisasi prima setiap bilangan:\n$$24 = 2^3 \\times 3$$\n$$36 = 2^2 \\times 3^2$$\n$$48 = 2^4 \\times 3$$\n2. Faktor prima yang muncul pada ketiga bilangan adalah 2 dan 3. Ambil pangkat terkecil untuk masing-masing faktor, yaitu $2^2$ dan $3^1$.\n3. Kalikan faktor tersebut:\n$$\\text{FPB} = 2^2 \\times 3 = 4 \\times 3 = 12$$\nPeriksa: 12 membagi habis 24, 36, dan 48.\n\n**Jawaban:** FPB dari 24, 36, dan 48 adalah 12 (Opsi A)."
        },
        {
          "id": "sd5-b2-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "KPK dari 12, 18, dan 24 adalah...",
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
              "text": "96"
            },
            {
              "key": "D",
              "text": "144"
            }
          ],
          "correctAnswer": "A",
          "hint": "Cari faktorisasi prima dari semua bilangan, lalu kalikan seluruh faktor prima yang muncul dengan pangkat tertinggi.",
          "bestSolution": "**Diketahui:**\n- Tiga bilangan yang dicari KPK-nya adalah 12, 18, dan 24.\n\n**Ditanya:** Berapakah KPK dari 12, 18, dan 24?\n\n**Langkah Penyelesaian:**\n1. Tentukan faktorisasi prima dari setiap bilangan:\n$$12 = 2^2 \\times 3$$\n$$18 = 2 \\times 3^2$$\n$$24 = 2^3 \\times 3$$\n2. KPK diambil dari semua faktor prima yang muncul dengan pangkat terbesar, yaitu $2^3$ dan $3^2$.\n3. Kalikan faktor-faktor tersebut:\n$$\\text{KPK} = 2^3 \\times 3^2 = 8 \\times 9 = 72$$\nPeriksa: 72 habis dibagi 12, 18, dan 24 sehingga 72 adalah KPK yang benar.\n\n**Jawaban:** KPK dari 12, 18, dan 24 adalah 72 (Opsi A)."
        },
        {
          "id": "sd5-b2-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Lampu A menyala setiap 6 detik sekali dan lampu B menyala setiap 8 detik sekali. Jika kedua lampu menyala bersamaan pada detik ke-0, pada detik ke berapa kedua lampu akan menyala bersamaan lagi untuk pertama kali?",
          "options": [
            {
              "key": "A",
              "text": "48"
            },
            {
              "key": "B",
              "text": "14"
            },
            {
              "key": "C",
              "text": "18"
            },
            {
              "key": "D",
              "text": "24"
            }
          ],
          "correctAnswer": "D",
          "hint": "Cari KPK dari 6 dan 8.",
          "bestSolution": "**Diketahui:**\n- Lampu A menyala setiap 6 detik sekali.\n- Lampu B menyala setiap 8 detik sekali.\n- Kedua lampu menyala bersamaan pada detik ke-0.\n\n**Ditanya:** Pada detik ke berapa kedua lampu menyala bersamaan lagi untuk pertama kali?\n\n**Langkah Penyelesaian:**\n1. Waktu bersama lagi merupakan KPK dari interval kedua lampu. Tentukan faktorisasi prima 6 dan 8:\n$$6 = 2 \\times 3$$\n$$8 = 2^3$$\n2. KPK diambil dari semua faktor prima dengan pangkat terbesar:\n$$\\text{KPK}(6, 8) = 2^3 \\times 3 = 8 \\times 3 = 24$$\n3. Jadi, kedua lampu menyala bersamaan lagi pada detik ke-24. Periksa: 24 habis dibagi 6 dan 8.\n\n**Jawaban:** Kedua lampu menyala bersamaan lagi pertama kali pada detik ke-24 (Opsi D)."
        },
        {
          "id": "sd5-b2-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Ibu memiliki 30 kue bolu dan 45 kue sus. Kue tersebut akan dimasukkan ke dalam beberapa piring sama banyak. Berapa piring paling banyak yang dibutuhkan ibu?",
          "options": [
            {
              "key": "A",
              "text": "10 piring"
            },
            {
              "key": "B",
              "text": "15 piring"
            },
            {
              "key": "C",
              "text": "5 piring"
            },
            {
              "key": "D",
              "text": "9 piring"
            }
          ],
          "correctAnswer": "B",
          "hint": "Cari FPB dari 30 dan 45.",
          "bestSolution": "**Diketahui:**\n- Ibu memiliki 30 kue bolu dan 45 kue sus.\n- Kue tersebut akan dimasukkan ke dalam beberapa piring sama banyak.\n\n**Ditanya:** Berapa piring paling banyak yang dibutuhkan Ibu?\n\n**Langkah Penyelesaian:**\n1. Banyak piring paling banyak ditentukan oleh FPB dari 30 dan 45.\n2. Tentukan faktorisasi prima kedua bilangan:\n$$30 = 2 \\times 3 \\times 5$$\n$$45 = 3^2 \\times 5$$\n3. Ambil faktor prima yang sama dengan pangkat terkecil, yaitu 3 dan 5:\n$$\\text{FPB}(30, 45) = 3 \\times 5 = 15$$\nJadi, Ibu membutuhkan 15 piring, masing-masing berisi 2 kue bolu dan 3 kue sus.\n\n**Jawaban:** Piring paling banyak yang dibutuhkan Ibu adalah 15 piring (Opsi B)."
        },
        {
          "id": "sd5-b2-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Beni berenang setiap 4 hari sekali dan Danu berenang setiap 6 hari sekali di kolam yang sama. Jika mereka berenang bersama pada hari Senin, pada hari apa mereka akan berenang bersama lagi berikutnya?",
          "options": [
            {
              "key": "A",
              "text": "Jumat"
            },
            {
              "key": "B",
              "text": "Minggu"
            },
            {
              "key": "C",
              "text": "Senin"
            },
            {
              "key": "D",
              "text": "Sabtu"
            }
          ],
          "correctAnswer": "D",
          "hint": "Cari KPK dari kedua interval waktu untuk mengetahui berapa hari lagi mereka berenang bersama, lalu hitung kelanjutan harinya dari hari Senin.",
          "bestSolution": "**Diketahui:**\n- Beni berenang setiap 4 hari sekali.\n- Danu berenang setiap 6 hari sekali.\n- Mereka berenang bersama pada hari Senin.\n\n**Ditanya:** Pada hari apa mereka akan berenang bersama lagi berikutnya?\n\n**Langkah Penyelesaian:**\n1. Tentukan KPK dari interval waktu berenang mereka:\n$$4 = 2^2$$\n$$6 = 2 \\times 3$$\n$$\\text{KPK}(4, 6) = 2^2 \\times 3 = 12\\text{ hari}$$\n2. Mereka akan berenang bersama lagi 12 hari setelah hari Senin.\n3. Karena 12 hari = 7 hari + 5 hari, maka 7 hari setelah Senin kembali ke hari Senin, lalu ditambah 5 hari lagi: Selasa, Rabu, Kamis, Jumat, Sabtu. Jadi, mereka berenang bersama lagi pada hari Sabtu.\n\n**Jawaban:** Mereka akan berenang bersama lagi berikutnya pada hari Sabtu (Opsi D)."
        },
        {
          "id": "sd5-b2-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Seorang guru memiliki 24 buku tulis dan 36 pulpen untuk dibagikan kepada siswanya sama rata. Berapakah banyak buku tulis yang diterima setiap siswa jika dibagikan ke siswa sebanyak-banyaknya?",
          "options": [
            {
              "key": "A",
              "text": "3 buku tulis"
            },
            {
              "key": "B",
              "text": "4 buku tulis"
            },
            {
              "key": "C",
              "text": "2 buku tulis"
            },
            {
              "key": "D",
              "text": "6 buku tulis"
            }
          ],
          "correctAnswer": "C",
          "hint": "Cari FPB dari jumlah kedua benda untuk mengetahui jumlah maksimal kelompok siswa yang sama rata, lalu bagi jumlah buku dengan nilai FPB tersebut.",
          "bestSolution": "**Diketahui:**\n- Guru memiliki 24 buku tulis dan 36 pulpen.\n- Barang tersebut dibagikan sama rata kepada siswa sebanyak-banyaknya.\n\n**Ditanya:** Berapakah banyak buku tulis yang diterima setiap siswa?\n\n**Langkah Penyelesaian:**\n1. Banyak siswa paling banyak adalah FPB dari 24 dan 36. Tentukan faktorisasi primanya:\n$$24 = 2^3 \\times 3$$\n$$36 = 2^2 \\times 3^2$$\n$$\\text{FPB}(24, 36) = 2^2 \\times 3 = 12$$\n2. Jadi, ada 12 siswa yang menerima pembagian sama rata.\n3. Banyak buku tulis setiap siswa adalah:\n$$24 : 12 = 2\\text{ buku tulis}$$\n4. Periksa untuk pulpen: $36 : 12 = 3$ pulpen per siswa, sehingga pembagian merata.\n\n**Jawaban:** Setiap siswa menerima 2 buku tulis (Opsi C)."
        },
        {
          "id": "sd5-b2-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bilangan prima yang terletak di antara 20 dan 30 adalah...",
          "options": [
            {
              "key": "A",
              "text": "23 dan 29"
            },
            {
              "key": "B",
              "text": "21 dan 27"
            },
            {
              "key": "C",
              "text": "23 dan 27"
            },
            {
              "key": "D",
              "text": "21 dan 29"
            }
          ],
          "correctAnswer": "A",
          "hint": "Bilangan prima hanya memiliki 2 faktor (1 dan dirinya sendiri).",
          "bestSolution": "**Diketahui:**\n- Bilangan prima yang dicari berada di antara 20 dan 30.\n\n**Ditanya:** Bilangan prima apa saja yang terletak di antara 20 dan 30?\n\n**Langkah Penyelesaian:**\n1. Periksa bilangan 21 sampai 29 satu per satu. Bilangan prima hanya memiliki dua faktor, yaitu 1 dan bilangan itu sendiri.\n2. 21 habis dibagi 3 dan 7 sehingga bukan prima; 22 habis dibagi 2; 23 hanya habis dibagi 1 dan 23 sehingga prima.\n3. 24 habis dibagi 2 dan 3; 25 habis dibagi 5; 26 habis dibagi 2; 27 habis dibagi 3; 28 habis dibagi 2; dan 29 hanya habis dibagi 1 dan 29 sehingga prima.\n4. Jadi, bilangan prima antara 20 dan 30 adalah 23 dan 29.\n\n**Jawaban:** Bilangan prima yang terletak di antara 20 dan 30 adalah 23 dan 29 (Opsi A)."
        },
        {
          "id": "sd5-b2-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "KPK dan FPB dari bilangan 36 dan 60 berturut-turut adalah...",
          "options": [
            {
              "key": "A",
              "text": "120 dan 12"
            },
            {
              "key": "B",
              "text": "180 dan 6"
            },
            {
              "key": "C",
              "text": "360 dan 12"
            },
            {
              "key": "D",
              "text": "180 dan 12"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan faktorisasi prima kedua bilangan. KPK diperoleh dari perkalian faktor prima pangkat terbesar, sedangkan FPB dari faktor prima yang sama dengan pangkat terkecil.",
          "bestSolution": "**Diketahui:**\n- Dua bilangan yang diminta KPK dan FPB-nya adalah 36 dan 60.\n\n**Ditanya:** Berapakah KPK dan FPB dari 36 dan 60 secara berturut-turut?\n\n**Langkah Penyelesaian:**\n1. Tentukan faktorisasi prima kedua bilangan:\n$$36 = 2^2 \\times 3^2$$\n$$60 = 2^2 \\times 3 \\times 5$$\n2. KPK diambil dari semua faktor prima dengan pangkat terbesar:\n$$\\text{KPK} = 2^2 \\times 3^2 \\times 5 = 4 \\times 9 \\times 5 = 180$$\n3. FPB diambil dari faktor prima yang sama dengan pangkat terkecil:\n$$\\text{FPB} = 2^2 \\times 3 = 4 \\times 3 = 12$$\n4. Jadi, KPK dan FPB dari 36 dan 60 berturut-turut adalah 180 dan 12.\n\n**Jawaban:** KPK dan FPB dari 36 dan 60 berturut-turut adalah 180 dan 12 (Opsi D)."
        },
        {
          "id": "sd5-b2-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Tiga buah jam weker berdering bersamaan pada pukul 07.00. Weker pertama berdering setiap 15 menit, weker kedua setiap 20 menit, dan weker ketiga setiap 30 menit. Pada pukul berapakah ketiga weker akan berdering bersamaan lagi untuk kedua kalinya?",
          "options": [
            {
              "key": "A",
              "text": "08.30"
            },
            {
              "key": "B",
              "text": "09.00"
            },
            {
              "key": "C",
              "text": "07.45"
            },
            {
              "key": "D",
              "text": "08.00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan KPK dari selang waktu dering alarm untuk mengetahui durasi waktu mereka berdering bersamaan kembali, lalu tambahkan durasi tersebut ke waktu awal.",
          "bestSolution": "**Diketahui:**\n- Tiga jam weker berdering bersamaan pada pukul 07.00.\n- Weker pertama berdering setiap 15 menit, weker kedua setiap 20 menit, dan weker ketiga setiap 30 menit.\n\n**Ditanya:** Pada pukul berapakah ketiga weker berdering bersamaan lagi untuk kedua kalinya?\n\n**Langkah Penyelesaian:**\n1. Selang waktu hingga ketiga weker berdering bersama lagi adalah KPK dari 15, 20, dan 30 menit. Tentukan faktorisasi primanya:\n$$15 = 3 \\times 5$$\n$$20 = 2^2 \\times 5$$\n$$30 = 2 \\times 3 \\times 5$$\n2. KPK diambil dari semua faktor prima dengan pangkat terbesar:\n$$\\text{KPK}(15, 20, 30) = 2^2 \\times 3 \\times 5 = 60\\text{ menit}$$\n3. 60 menit sama dengan 1 jam. Karena ketiga weker pertama kali berdering bersama pukul 07.00, maka dering bersama berikutnya pukul:\n$$07.00 + 1\\text{ jam} = 08.00$$\n\n**Jawaban:** Ketiga weker akan berdering bersamaan lagi untuk kedua kalinya pada pukul 08.00 (Opsi D)."
        },
        {
          "id": "sd5-b2-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pak Ahmad memiliki 48 bibit mangga, 72 bibit jeruk, dan 96 bibit rambutan. Bibit tersebut akan ditanam di beberapa petak kebun dengan jumlah bibit tiap jenis sama banyak. Berapa jumlah seluruh bibit di setiap petak kebun?",
          "options": [
            {
              "key": "A",
              "text": "8 bibit"
            },
            {
              "key": "B",
              "text": "9 bibit"
            },
            {
              "key": "C",
              "text": "10 bibit"
            },
            {
              "key": "D",
              "text": "12 bibit"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan FPB dari jumlah masing-masing bibit untuk mengetahui banyak petak kebun, lalu hitung jumlah seluruh bibit dibagi banyak petak.",
          "bestSolution": "**Diketahui:**\n- Pak Ahmad memiliki 48 bibit mangga, 72 bibit jeruk, dan 96 bibit rambutan.\n- Bibit akan ditanam di beberapa petak dengan jumlah bibit tiap jenis sama banyak.\n\n**Ditanya:** Berapa jumlah seluruh bibit di setiap petak kebun?\n\n**Langkah Penyelesaian:**\n1. Banyak petak ditentukan oleh FPB dari 48, 72, dan 96. Tentukan faktorisasi primanya:\n$$48 = 2^4 \\times 3$$\n$$72 = 2^3 \\times 3^2$$\n$$96 = 2^5 \\times 3$$\n2. Ambil faktor prima yang sama dengan pangkat terkecil:\n$$\\text{FPB}(48, 72, 96) = 2^3 \\times 3 = 24\\text{ petak}$$\n3. Total seluruh bibit adalah $48 + 72 + 96 = 216$ bibit. Bagi dengan banyak petak:\n$$\\frac{216}{24} = 9\\text{ bibit}$$\nJadi, setiap petak berisi 9 bibit, terdiri atas 2 mangga, 3 jeruk, dan 4 rambutan.\n\n**Jawaban:** Jumlah seluruh bibit di setiap petak kebun adalah 9 bibit (Opsi B)."
        },
        {
          "id": "sd5-b2-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua bilangan memiliki FPB 14 dan KPK 84. Jika salah satu bilangan adalah 28, maka bilangan yang lainnya adalah...",
          "options": [
            {
              "key": "A",
              "text": "56"
            },
            {
              "key": "B",
              "text": "36"
            },
            {
              "key": "C",
              "text": "42"
            },
            {
              "key": "D",
              "text": "48"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan sifat: Bilangan $A \\times B = \\text{FPB} \\times \\text{KPK}$.",
          "bestSolution": "**Diketahui:**\n- FPB dua bilangan adalah 14 dan KPK-nya adalah 84.\n- Salah satu bilangan adalah 28, misalkan bilangan pertama $A = 28$.\n- Bilangan kedua adalah $B$.\n\n**Ditanya:** Berapakah bilangan kedua tersebut?\n\n**Langkah Penyelesaian:**\n1. Gunakan sifat perkalian dua bilangan: hasil kali kedua bilangan sama dengan hasil kali FPB dan KPK-nya.\n$$A \\times B = \\text{FPB} \\times \\text{KPK}$$\n2. Substitusikan nilai yang diketahui:\n$$28 \\times B = 14 \\times 84$$\n3. Hitung hasil kali di ruas kanan, yaitu $14 \\times 84 = 1.176$, lalu cari $B$:\n$$B = \\frac{1.176}{28} = 42$$\n4. Periksa: FPB(28, 42) = 14 dan KPK(28, 42) = 84, sehingga hasilnya sesuai.\n\n**Jawaban:** Bilangan yang lainnya adalah 42 (Opsi C)."
        },
        {
          "id": "sd5-b2-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Toko sembako menerima kiriman telur setiap 8 hari, minyak goreng setiap 12 hari, dan gula pasir setiap 16 hari. Pada tanggal 1 Maret mereka menerima ketiga barang bersamaan. Pada tanggal berapa mereka akan menerima ketiga barang bersamaan lagi?",
          "options": [
            {
              "key": "A",
              "text": "25 April"
            },
            {
              "key": "B",
              "text": "18 April"
            },
            {
              "key": "C",
              "text": "1 Mei"
            },
            {
              "key": "D",
              "text": "24 April"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan KPK dari hari-hari pengiriman untuk mengetahui selang waktu pertemuan berikutnya, lalu sesuaikan dengan jumlah hari pada bulan yang berjalan.",
          "bestSolution": "**Diketahui:**\n- Toko menerima telur setiap 8 hari, minyak goreng setiap 12 hari, dan gula pasir setiap 16 hari.\n- Ketiga barang diterima bersamaan pada tanggal 1 Maret.\n\n**Ditanya:** Pada tanggal berapa ketiga barang akan diterima bersamaan lagi?\n\n**Langkah Penyelesaian:**\n1. Selang waktu kedatangan bersama adalah KPK dari 8, 12, dan 16 hari. Tentukan faktorisasi primanya:\n$$8 = 2^3$$\n$$12 = 2^2 \\times 3$$\n$$16 = 2^4$$\n2. KPK diambil dari semua faktor prima dengan pangkat terbesar:\n$$\\text{KPK}(8, 12, 16) = 2^4 \\times 3 = 48\\text{ hari}$$\n3. Bulan Maret memiliki 31 hari. Dari tanggal 1 Maret, 30 hari kemudian adalah 31 Maret, sehingga tersisa $48 - 30 = 18$ hari lagi yang jatuh pada tanggal 18 April.\n\n**Jawaban:** Ketiga barang akan diterima bersamaan lagi pada tanggal 18 April (Opsi B)."
        },
        {
          "id": "sd5-b2-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Ibu membuat 54 kue lemper, 72 kue lapis, dan 90 kue pastel untuk disajikan dalam beberapa piring. Berapa selisih banyaknya kue pastel dan kue lemper pada masing-masing piring?",
          "options": [
            {
              "key": "A",
              "text": "2 buah"
            },
            {
              "key": "B",
              "text": "3 buah"
            },
            {
              "key": "C",
              "text": "1 buah"
            },
            {
              "key": "D",
              "text": "4 buah"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan FPB dari jumlah masing-masing jenis kue untuk mengetahui banyak piring, lalu hitung jumlah setiap kue per piring untuk mencari selisihnya.",
          "bestSolution": "**Diketahui:**\n- Ibu membuat 54 kue lemper, 72 kue lapis, dan 90 kue pastel.\n- Kue-kue tersebut akan disajikan dalam beberapa piring dengan jumlah sama banyak.\n\n**Ditanya:** Berapa selisih banyaknya kue pastel dan kue lemper pada masing-masing piring?\n\n**Langkah Penyelesaian:**\n1. Banyak piring ditentukan oleh FPB dari 54, 72, dan 90. Tentukan faktorisasi primanya:\n$$54 = 2 \\times 3^3$$\n$$72 = 2^3 \\times 3^2$$\n$$90 = 2 \\times 3^2 \\times 5$$\n2. Ambil faktor prima yang sama dengan pangkat terkecil:\n$$\\text{FPB}(54, 72, 90) = 2 \\times 3^2 = 18\\text{ piring}$$\n3. Banyak kue pastel dan kue lemper pada setiap piring:\n$$90 : 18 = 5\\text{ pastel}$$\n$$54 : 18 = 3\\text{ lemper}$$\n4. Hitung selisihnya:\n$$5 - 3 = 2\\text{ buah}$$\n\n**Jawaban:** Selisih banyaknya kue pastel dan kue lemper pada masing-masing piring adalah 2 buah (Opsi A)."
        }
      ]
    },
    {
      "id": "sd5-bab3-bilangan-pecahan",
      "title": "Bab 3: Bilangan Pecahan",
      "summary": {
        "overview": "Dalam kegiatan memasak di dapur atau mengukur panjang kayu di bengkel kriya, kita sering menjumpai ukuran yang berupa bagian dari satu kesatuan utuh. Ketika resep martabak manis membutuhkan $\\frac{1}{2}$ cangkir gula pasir dan ditambahkan lagi $\\frac{1}{3}$ cangkir gula aren, berapakah total gula yang digunakan? Kita tidak bisa langsung menjumlahkannya menjadi $\\frac{2}{5}$, melainkan harus menyamakan penyebutnya terlebih dahulu.\n\nPecahan adalah representasi matematis dari bagian-bagian yang sama besar dari suatu keseluruhan. Di Kelas 5, siswa memperdalam operasi hitung pecahan dengan penyebut yang berbeda, mengoperasikan pecahan campuran, dan mengalikan pecahan dengan bilangan asli. Keterampilan ini sangat penting dalam menakar bahan masakan, menghitung diskon belanja pakaian, membagi bidang tanah warisan, hingga menyusun ransum pakan ternak di peternakan rakyat.\n\nMatematikawan masa lampau merancang pecahan agar manusia dapat berdagang secara adil tanpa ada pihak yang dirugikan oleh pembulatan kasar. Bab ini membimbing siswa memahami konsep pecahan senilai, melakukan penjumlahan dan pengurangan pecahan berpenyebut berbeda menggunakan Kelipatan Persekutuan Terkecil (KPK), mengubah pecahan biasa ke pecahan campuran dan sebaliknya, serta mengalikan pecahan dengan bilangan bulat secara mandiri dan percaya diri.",
        "coreConcepts": [
          "Pecahan Senilai: Pecahan yang nilainya sama meskipun pembilang dan penyebutnya berbeda, diperoleh dengan mengalikan atau membagi pembilang dan penyebut dengan angka yang sama: $\\frac{a}{b} = \\frac{a \\times k}{b \\times k}$.",
          "Penjumlahan & Pengurangan Beda Penyebut: Wajib menyamakan penyebut menggunakan KPK kedua penyebut sebelum menjumlahkan atau mengurangkan pembilang: $\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}$.",
          "Pecahan Campuran: Pecahan yang terdiri dari bilangan bulat utuh dan pecahan biasa, contoh: $2\\frac{1}{3} = \\frac{2 \\times 3 + 1}{3} = \\frac{7}{3}$.",
          "Perkalian Pecahan dengan Bilangan Asli: Kalikan bilangan asli dengan pembilangnya saja, penyebut tetap: $c \\times \\frac{a}{b} = \\frac{c \\times a}{b}$."
        ],
        "workedExamples": [
          {
            "title": "Penjumlahan Pecahan Beda Penyebut",
            "problem": "Hitunglah hasil dari operasi penjumlahan pecahan: $\\frac{2}{3} + \\frac{1}{4}$.",
            "solution": "Langkah 1: Cari KPK dari penyebut 3 dan 4, yaitu 12.\n\nLangkah 2: Samakan penyebut kedua pecahan:\n$$\\frac{2}{3} = \\frac{2 \\times 4}{3 \\times 4} = \\frac{8}{12}$$\n$$\\frac{1}{4} = \\frac{1 \\times 3}{4 \\times 3} = \\frac{3}{12}$$\n\nLangkah 3: Jumlahkan pembilangnya:\n$$\\frac{8}{12} + \\frac{3}{12} = \\frac{8 + 3}{12} = \\frac{11}{12}$$\nHasilnya adalah **$\\frac{11}{12}$**."
          },
          {
            "title": "Pengurangan Pecahan Campuran Persediaan Tepung",
            "problem": "Ibu memiliki $3\\frac{1}{2}\\text{ kg}$ tepung terigu. Sebanyak $1\\frac{1}{4}\\text{ kg}$ digunakan untuk membuat gorengan pisang. Berapa kilogram sisa tepung terigu Ibu?",
            "solution": "Langkah 1: Pisahkan bagian bilangan bulat dan bagian pecahan:\n$$(3 - 1) + \\left(\\frac{1}{2} - \\frac{1}{4}\\right)$$\n\nLangkah 2: Samakan penyebut pecahan (KPK $= 4$):\n$$\\frac{1}{2} = \\frac{2}{4}$$\n$$\\frac{2}{4} - \\frac{1}{4} = \\frac{1}{4}$$\n\nLangkah 3: Gabungkan dengan bilangan bulatnya:\n$$2 + \\frac{1}{4} = 2\\frac{1}{4}\\text{ kg}$$\nSisa tepung terigu Ibu adalah **$2\\frac{1}{4}\\text{ kg}$**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Penjumlahan Pecahan Beda Penyebut",
            "formula": "\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}"
          },
          {
            "label": "Perkalian Pecahan Bilangan Asli",
            "formula": "c \\times \\frac{a}{b} = \\frac{c \\times a}{b}"
          }
        ],
        "misconceptions": [
          "Menjumlahkan penyebut dengan penyebut secara langsung: $\\frac{1}{2} + \\frac{1}{3} \\neq \\frac{2}{5}$. Penyebut HANYA boleh dijumlahkan jika sudah disamakan nilainya.",
          "Salah saat mengubah pecahan campuran ke pecahan biasa: lupa menambahkan pembilang setelah mengalikan bilangan bulat dengan penyebut."
        ],
        "tutorTip": "Untuk menjumlahkan pecahan beda penyebut dua suku, gunakan metode perkalian silang cepat (kupu-kupu): $\\frac{a}{b} + \\frac{c}{d} = \\frac{a \\times d + b \\times c}{b \\times d}$!"
      },
      "questions": [
        {
          "id": "sd5-b3-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Hasil dari operasi penjumlahan $\\frac{1}{2} + \\frac{1}{3}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{5}{6}$"
            },
            {
              "key": "B",
              "text": "$\\frac{2}{5}$"
            },
            {
              "key": "C",
              "text": "$\\frac{2}{6}$"
            },
            {
              "key": "D",
              "text": "$\\frac{3}{5}$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Samakan penyebut menjadi 6: $\\frac{3}{6} + \\frac{2}{6}$.",
          "bestSolution": "**Diketahui:**\n- Operasi penjumlahan yang diminta adalah $\\frac{1}{2} + \\frac{1}{3}$.\n\n**Ditanya:** Berapakah hasil dari $\\frac{1}{2} + \\frac{1}{3}$?\n\n**Langkah Penyelesaian:**\n1. Kedua pecahan memiliki penyebut berbeda, yaitu 2 dan 3. Tentukan KPK dari 2 dan 3, yaitu 6, sebagai penyebut bersama.\n2. Ubah kedua pecahan agar penyebutnya 6:\n$$\\frac{1}{2} = \\frac{1 \\times 3}{2 \\times 3} = \\frac{3}{6}$$\n$$\\frac{1}{3} = \\frac{1 \\times 2}{3 \\times 2} = \\frac{2}{6}$$\n3. Jumlahkan pembilangnya dengan penyebut tetap 6:\n$$\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$$\nPecahan $\\frac{5}{6}$ sudah paling sederhana karena 5 dan 6 tidak memiliki faktor persekutuan selain 1.\n\n**Jawaban:** Hasil dari $\\frac{1}{2} + \\frac{1}{3}$ adalah $\\frac{5}{6}$ (Opsi A).",
          "visual": {
            "type": "fraction-strip",
            "props": {
              "title": "Penjumlahan Pecahan Berbeda Penyebut",
              "caption": "*Biru: 3/6 bagian (= 1/2), Oranye: 2/6 bagian (= 1/3)",
              "totalParts": 6,
              "shadedGroups": [
                3,
                2
              ],
              "targetBadge": "Total = ?"
            }
          }
        },
        {
          "id": "sd5-b3-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bentuk pecahan biasa dari pecahan campuran $2\\frac{3}{5}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{11}{5}$"
            },
            {
              "key": "B",
              "text": "$\\frac{6}{5}$"
            },
            {
              "key": "C",
              "text": "$\\frac{13}{5}$"
            },
            {
              "key": "D",
              "text": "$\\frac{15}{5}$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kalikan bilangan bulat dengan penyebut, lalu tambahkan dengan pembilang untuk menjadi pembilang baru, sementara penyebut tetap.",
          "bestSolution": "**Diketahui:**\n- Pecahan campuran yang akan diubah adalah $2\\frac{3}{5}$.\n- Bagian bilangan bulatnya 2, pembilangnya 3, dan penyebutnya 5.\n\n**Ditanya:** Bagaimana bentuk pecahan biasa dari $2\\frac{3}{5}$?\n\n**Langkah Penyelesaian:**\n1. Kalikan bilangan bulat dengan penyebut: $2 \\times 5 = 10$.\n2. Tambahkan hasil tersebut dengan pembilang: $10 + 3 = 13$. Hasil ini menjadi pembilang baru, sedangkan penyebutnya tetap 5.\n3. Tulis dalam bentuk pecahan biasa:\n$$2\\frac{3}{5} = \\frac{(2 \\times 5) + 3}{5} = \\frac{10 + 3}{5} = \\frac{13}{5}$$\n4. Periksa kembali: $\\frac{13}{5} = 2\\frac{3}{5}$ karena 13 dibagi 5 bersisa 3.\n\n**Jawaban:** Bentuk pecahan biasa dari $2\\frac{3}{5}$ adalah $\\frac{13}{5}$ (Opsi C).",
          "visual": {
            "type": "fraction-strip",
            "props": {
              "title": "Model Pecahan Campuran",
              "caption": "*2 utuh ditambah 3 bagian dari 5 petak",
              "totalParts": 5,
              "shadedParts": 3,
              "targetBadge": "Pecahan biasa = ?"
            }
          }
        },
        {
          "id": "sd5-b3-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari $4 \\times \\frac{2}{3}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{8}{12}$"
            },
            {
              "key": "B",
              "text": "$\\frac{6}{3}$"
            },
            {
              "key": "C",
              "text": "$\\frac{2}{12}$"
            },
            {
              "key": "D",
              "text": "$\\frac{8}{3}$ atau $2\\frac{2}{3}$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan 4 dengan pembilang 2, penyebutnya tetap 3.",
          "bestSolution": "**Diketahui:**\n- Operasi perkalian yang diminta adalah $4 \\times \\frac{2}{3}$.\n\n**Ditanya:** Berapakah hasil dari $4 \\times \\frac{2}{3}$?\n\n**Langkah Penyelesaian:**\n1. Bilangan bulat 4 dianggap sebagai $\\frac{4}{1}$. Kalikan pembilang dengan pembilang dan penyebut dengan penyebut:\n$$4 \\times \\frac{2}{3} = \\frac{4 \\times 2}{1 \\times 3} = \\frac{8}{3}$$\n2. Ubah pecahan biasa $\\frac{8}{3}$ menjadi pecahan campuran: 8 dibagi 3 sama dengan 2 sisa 2, sehingga:\n$$\\frac{8}{3} = 2\\frac{2}{3}$$\n3. Jadi, hasilnya dapat ditulis sebagai $\\frac{8}{3}$ atau $2\\frac{2}{3}$.\n\n**Jawaban:** Hasil dari $4 \\times \\frac{2}{3}$ adalah $\\frac{8}{3}$ atau $2\\frac{2}{3}$ (Opsi D)."
        },
        {
          "id": "sd5-b3-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Siti memiliki pita sepanjang $4\\frac{1}{2}$ meter. Pita tersebut dipotong sepanjang $1\\frac{3}{4}$ meter untuk menghias kado dan $\\frac{1}{2}$ meter untuk kerajinan tangan. Sisa panjang pita Siti sekarang adalah...",
          "options": [
            {
              "key": "A",
              "text": "$2\\frac{1}{2}$ meter"
            },
            {
              "key": "B",
              "text": "$2$ meter"
            },
            {
              "key": "C",
              "text": "$2\\frac{1}{4}$ meter"
            },
            {
              "key": "D",
              "text": "$1\\frac{3}{4}$ meter"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kurangkan panjang pita awal secara berurutan dengan potongan untuk hiasan dan kerajinan tangan, atau samakan penyebut pecahan campurannya terlebih dahulu.",
          "bestSolution": "**Diketahui:**\n- Siti memiliki pita sepanjang $4\\frac{1}{2}$ meter.\n- Pita dipotong $1\\frac{3}{4}$ meter untuk menghias kado dan $\\frac{1}{2}$ meter untuk kerajinan tangan.\n\n**Ditanya:** Berapa sisa panjang pita Siti sekarang?\n\n**Langkah Penyelesaian:**\n1. Kurangkan bagian yang mudah terlebih dahulu, yaitu $\\frac{1}{2}$ meter:\n$$4\\frac{1}{2} - \\frac{1}{2} = 4\\text{ meter}$$\n2. Kurangkan potongan untuk hiasan kado dari 4 meter. Ubah 4 menjadi $3\\frac{4}{4}$ agar dapat dikurangi $1\\frac{3}{4}$:\n$$3\\frac{4}{4} - 1\\frac{3}{4} = 2\\frac{1}{4}\\text{ meter}$$\n3. Periksa dengan menyamakan penyebut seluruhnya: $4\\frac{2}{4} - 1\\frac{3}{4} - \\frac{2}{4} = \\frac{18 - 7 - 2}{4} = \\frac{9}{4} = 2\\frac{1}{4}$ meter.\n\n**Jawaban:** Sisa panjang pita Siti sekarang adalah $2\\frac{1}{4}$ meter (Opsi C).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Pemotongan Pita",
              "caption": "*Pita 4½ m dipotong 1¾ m untuk kado dan ½ m untuk kerajinan",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "Kado 1¾ m",
                      "width": 100,
                      "color": "blue"
                    },
                    {
                      "label": "½ m",
                      "width": 40,
                      "color": "green"
                    },
                    {
                      "label": "Sisa ?",
                      "width": 110,
                      "color": "amber"
                    }
                  ],
                  "totalLabel": "4½ m"
                }
              ],
              "target": "? m",
              "targetLabel": "Sisa Pita"
            }
          }
        },
        {
          "id": "sd5-b3-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bentuk persen dari pecahan $\\frac{3}{4}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "75%"
            },
            {
              "key": "B",
              "text": "50%"
            },
            {
              "key": "C",
              "text": "25%"
            },
            {
              "key": "D",
              "text": "80%"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ubah pecahan ke bentuk persen dengan mengalikan pecahan tersebut dengan $100\\%$.",
          "bestSolution": "**Diketahui:**\n- Pecahan yang akan diubah ke bentuk persen adalah $\\frac{3}{4}$.\n\n**Ditanya:** Bagaimana bentuk persen dari pecahan $\\frac{3}{4}$?\n\n**Langkah Penyelesaian:**\n1. Persen berarti per seratus, sehingga untuk mengubah pecahan menjadi persen, kalikan pecahan tersebut dengan $100\\%$:\n$$\\frac{3}{4} \\times 100\\%$$\n2. Bagi 100 dengan penyebut 4 terlebih dahulu: $100 : 4 = 25$.\n3. Kalikan hasilnya dengan pembilang 3:\n$$3 \\times 25\\% = 75\\%$$\nJadi, $\\frac{3}{4}$ sama dengan 75%.\n\n**Jawaban:** Bentuk persen dari pecahan $\\frac{3}{4}$ adalah 75% (Opsi A).",
          "visual": {
            "type": "circle-fraction",
            "props": {
              "title": "Konversi Pecahan ke Persen",
              "caption": "*3 dari 4 bagian lingkaran",
              "totalParts": 4,
              "shadedParts": 3,
              "targetBadge": "Persen = ?"
            }
          }
        },
        {
          "id": "sd5-b3-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil penjumlahan $\\frac{2}{3} + \\frac{1}{4}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{3}{7}"
            },
            {
              "key": "B",
              "text": "\\frac{5}{12}"
            },
            {
              "key": "C",
              "text": "\\frac{11}{12}"
            },
            {
              "key": "D",
              "text": "\\frac{7}{12}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Samakan penyebut dengan KPK dari 3 dan 4 yaitu 12: $\\frac{8}{12} + \\frac{3}{12}$.",
          "bestSolution": "**Diketahui:**\n- Operasi penjumlahan yang diminta adalah $\\frac{2}{3} + \\frac{1}{4}$.\n\n**Ditanya:** Berapakah hasil dari $\\frac{2}{3} + \\frac{1}{4}$?\n\n**Langkah Penyelesaian:**\n1. Penyebut kedua pecahan adalah 3 dan 4. KPK dari 3 dan 4 adalah 12, sehingga 12 digunakan sebagai penyebut bersama.\n2. Ubah kedua pecahan agar penyebutnya 12:\n$$\\frac{2}{3} = \\frac{2 \\times 4}{3 \\times 4} = \\frac{8}{12}$$\n$$\\frac{1}{4} = \\frac{1 \\times 3}{4 \\times 3} = \\frac{3}{12}$$\n3. Jumlahkan pembilangnya:\n$$\\frac{8}{12} + \\frac{3}{12} = \\frac{8 + 3}{12} = \\frac{11}{12}$$\nPecahan $\\frac{11}{12}$ sudah paling sederhana.\n\n**Jawaban:** Hasil penjumlahan $\\frac{2}{3} + \\frac{1}{4}$ adalah $\\frac{11}{12}$ (Opsi C)."
        },
        {
          "id": "sd5-b3-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil pengurangan $2\\frac{1}{2} - 1\\frac{1}{3}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "1\\frac{1}{6}"
            },
            {
              "key": "B",
              "text": "1\\frac{1}{5}"
            },
            {
              "key": "C",
              "text": "1\\frac{2}{3}"
            },
            {
              "key": "D",
              "text": "\\frac{5}{6}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ubah pecahan campuran menjadi pecahan biasa terlebih dahulu, lalu samakan penyebutnya sebelum dikurangkan.",
          "bestSolution": "**Diketahui:**\n- Operasi pengurangan yang diminta adalah $2\\frac{1}{2} - 1\\frac{1}{3}$.\n\n**Ditanya:** Berapakah hasil dari $2\\frac{1}{2} - 1\\frac{1}{3}$?\n\n**Langkah Penyelesaian:**\n1. Ubah kedua pecahan campuran menjadi pecahan biasa:\n$$2\\frac{1}{2} = \\frac{2 \\times 2 + 1}{2} = \\frac{5}{2}$$\n$$1\\frac{1}{3} = \\frac{1 \\times 3 + 1}{3} = \\frac{4}{3}$$\n2. Samakan penyebut dengan KPK dari 2 dan 3, yaitu 6:\n$$\\frac{5}{2} = \\frac{15}{6}, \\quad \\frac{4}{3} = \\frac{8}{6}$$\n3. Kurangkan pembilangnya:\n$$\\frac{15}{6} - \\frac{8}{6} = \\frac{15 - 8}{6} = \\frac{7}{6} = 1\\frac{1}{6}$$\n\n**Jawaban:** Hasil pengurangan $2\\frac{1}{2} - 1\\frac{1}{3}$ adalah $1\\frac{1}{6}$ (Opsi A).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Pengurangan Pecahan Campuran",
              "caption": "*Bandingkan panjang 2½ dan 1⅓",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "2½",
                      "width": 210,
                      "color": "blue"
                    }
                  ],
                  "totalLabel": "2½"
                },
                {
                  "segments": [
                    {
                      "label": "1⅓",
                      "width": 112,
                      "color": "green"
                    },
                    {
                      "label": "Selisih ?",
                      "width": 98,
                      "color": "amber"
                    }
                  ],
                  "totalLabel": "2½"
                }
              ],
              "target": "?",
              "targetLabel": "Hasil"
            }
          }
        },
        {
          "id": "sd5-b3-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil perkalian $\\frac{3}{5} \\times \\frac{10}{9}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{1}{2}"
            },
            {
              "key": "B",
              "text": "\\frac{3}{4}"
            },
            {
              "key": "C",
              "text": "\\frac{5}{6}"
            },
            {
              "key": "D",
              "text": "\\frac{2}{3}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Sederhanakan silang: $3$ dengan $9$, $10$ dengan $5$.",
          "bestSolution": "**Diketahui:**\n- Operasi perkalian yang diminta adalah $\\frac{3}{5} \\times \\frac{10}{9}$.\n\n**Ditanya:** Berapakah hasil dari $\\frac{3}{5} \\times \\frac{10}{9}$?\n\n**Langkah Penyelesaian:**\n1. Kalikan pembilang dengan pembilang dan penyebut dengan penyebut:\n$$\\frac{3}{5} \\times \\frac{10}{9} = \\frac{3 \\times 10}{5 \\times 9} = \\frac{30}{45}$$\n2. Sederhanakan dengan membagi pembilang dan penyebut dengan FPB-nya, yaitu 15:\n$$\\frac{30 : 15}{45 : 15} = \\frac{2}{3}$$\n3. Cara lain adalah menyederhanakan silang: 3 dengan 9 menjadi 1 dan 3, serta 10 dengan 5 menjadi 2 dan 1, sehingga langsung diperoleh $\\frac{2}{3}$.\n\n**Jawaban:** Hasil perkalian $\\frac{3}{5} \\times \\frac{10}{9}$ adalah $\\frac{2}{3}$ (Opsi D)."
        },
        {
          "id": "sd5-b3-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil pembagian $\\frac{4}{7} : \\frac{2}{21}$ adalah...",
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
              "text": "8"
            },
            {
              "key": "D",
              "text": "3"
            }
          ],
          "correctAnswer": "B",
          "hint": "Ubah menjadi perkalian dengan kebalikan pecahan kedua: $\\frac{4}{7} \\times \\frac{21}{2}$.",
          "bestSolution": "**Diketahui:**\n- Operasi pembagian yang diminta adalah $\\frac{4}{7} : \\frac{2}{21}$.\n\n**Ditanya:** Berapakah hasil dari $\\frac{4}{7} : \\frac{2}{21}$?\n\n**Langkah Penyelesaian:**\n1. Pembagian pecahan diubah menjadi perkalian dengan kebalikan pecahan pembaginya:\n$$\\frac{4}{7} : \\frac{2}{21} = \\frac{4}{7} \\times \\frac{21}{2}$$\n2. Sederhanakan sebelum mengalikan: $4 : 2 = 2$ dan $21 : 7 = 3$.\n3. Kalikan hasil penyederhanaan tersebut:\n$$2 \\times 3 = 6$$\nJadi, hasil pembagiannya adalah 6. Periksa: $6 \\times \\frac{2}{21} = \\frac{12}{21} = \\frac{4}{7}$.\n\n**Jawaban:** Hasil pembagian $\\frac{4}{7} : \\frac{2}{21}$ adalah 6 (Opsi B)."
        },
        {
          "id": "sd5-b3-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk pecahan desimal dari $\\frac{5}{8}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "0,58"
            },
            {
              "key": "B",
              "text": "0,625"
            },
            {
              "key": "C",
              "text": "0,65"
            },
            {
              "key": "D",
              "text": "0,375"
            }
          ],
          "correctAnswer": "B",
          "hint": "Lakukan pembagian bersusun antara pembilang dan penyebut, atau ubah penyebut pecahan menjadi kelipatan 10.",
          "bestSolution": "**Diketahui:**\n- Pecahan yang akan diubah ke bentuk desimal adalah $\\frac{5}{8}$.\n\n**Ditanya:** Bagaimana bentuk pecahan desimal dari $\\frac{5}{8}$?\n\n**Langkah Penyelesaian:**\n1. Lakukan pembagian bersusun 5 dibagi 8. Karena 5 lebih kecil dari 8, tambahkan 0 dan tanda koma: $5{,}0 : 8$ menghasilkan 0 koma.\n2. $50 : 8 = 6$ sisa 2, lalu turunkan 0 menjadi 20. $20 : 8 = 2$ sisa 4, lalu turunkan 0 menjadi 40. $40 : 8 = 5$ tanpa sisa.\n3. Jadi, hasil pembagiannya:\n$$\\frac{5}{8} = 0{,}625$$\n\n**Jawaban:** Bentuk pecahan desimal dari $\\frac{5}{8}$ adalah 0,625 (Opsi B)."
        },
        {
          "id": "sd5-b3-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Ibu membeli gula pasir seberat $3\\frac{1}{4}\\text{ kg}$. Ibu menggunakan $1\\frac{1}{2}\\text{ kg}$ untuk membuat sirup. Sisa gula pasir ibu adalah...",
          "options": [
            {
              "key": "A",
              "text": "1\\frac{1}{4}\\text{ kg}"
            },
            {
              "key": "B",
              "text": "2\\frac{1}{4}\\text{ kg}"
            },
            {
              "key": "C",
              "text": "1\\frac{3}{4}\\text{ kg}"
            },
            {
              "key": "D",
              "text": "1\\frac{1}{2}\\text{ kg}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kurangkan berat awal gula dengan jumlah gula yang digunakan; jika pecahan pengurang lebih besar, lakukan teknik meminjam dari bilangan bulat.",
          "bestSolution": "**Diketahui:**\n- Ibu membeli gula pasir seberat $3\\frac{1}{4}$ kg.\n- Gula yang digunakan untuk membuat sirup adalah $1\\frac{1}{2}$ kg.\n\n**Ditanya:** Berapa sisa gula pasir Ibu?\n\n**Langkah Penyelesaian:**\n1. Samakan penyebut kedua pecahan campuran dengan KPK dari 4 dan 2, yaitu 4:\n$$1\\frac{1}{2} = 1\\frac{2}{4}$$\n2. Karena pembilang $\\frac{1}{4}$ lebih kecil daripada $\\frac{2}{4}$, lakukan peminjaman 1 dari bilangan bulat 3:\n$$3\\frac{1}{4} = 2 + 1\\frac{1}{4} = 2\\frac{5}{4}$$\n3. Kurangkan pecahan campuran tersebut:\n$$2\\frac{5}{4} - 1\\frac{2}{4} = 1\\frac{3}{4}\\text{ kg}$$\nJadi, sisa gula pasir Ibu adalah $1\\frac{3}{4}$ kg.\n\n**Jawaban:** Sisa gula pasir Ibu adalah $1\\frac{3}{4}$ kg (Opsi C)."
        },
        {
          "id": "sd5-b3-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pak Doni memiliki sebidang tanah seluas 600 meter persegi. $\\frac{2}{5}$ bagian ditanami jagung dan sisanya ditanami kedelai. Luas tanah yang ditanami kedelai adalah...",
          "options": [
            {
              "key": "A",
              "text": "240 m^2"
            },
            {
              "key": "B",
              "text": "300 m^2"
            },
            {
              "key": "C",
              "text": "400 m^2"
            },
            {
              "key": "D",
              "text": "360 m^2"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan bagian pecahan untuk kedelai dengan mengurangkan total bagian utuh dengan bagian yang ditanami jagung, lalu kalikan pecahan tersebut dengan total luas tanah.",
          "bestSolution": "**Diketahui:**\n- Luas tanah Pak Doni adalah 600 meter persegi.\n- Sebanyak $\\frac{2}{5}$ bagian ditanami jagung dan sisanya ditanami kedelai.\n\n**Ditanya:** Berapa luas tanah yang ditanami kedelai?\n\n**Langkah Penyelesaian:**\n1. Seluruh tanah dianggap 1 bagian. Bagian yang ditanami kedelai adalah selisih bagian seluruh tanah dengan bagian jagung:\n$$1 - \\frac{2}{5} = \\frac{5}{5} - \\frac{2}{5} = \\frac{3}{5}$$\n2. Kalikan bagian kedelai dengan total luas tanah:\n$$\\frac{3}{5} \\times 600 = 3 \\times 120 = 360\\text{ m}^2$$\n3. Periksa: luas jagung $= \\frac{2}{5} \\times 600 = 240\\text{ m}^2$, lalu $240 + 360 = 600\\text{ m}^2$.\n\n**Jawaban:** Luas tanah yang ditanami kedelai adalah 360 m$^2$ (Opsi D)."
        },
        {
          "id": "sd5-b3-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari operasi desimal $4{,}85 + 2{,}6 - 1{,}32$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "6,23"
            },
            {
              "key": "B",
              "text": "6,13"
            },
            {
              "key": "C",
              "text": "5,93"
            },
            {
              "key": "D",
              "text": "6,03"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kerjakan operasi hitung campuran bilangan desimal dari kiri ke kanan dengan meluruskan tanda koma desimal.",
          "bestSolution": "**Diketahui:**\n- Operasi desimal yang diminta adalah $4{,}85 + 2{,}6 - 1{,}32$.\n\n**Ditanya:** Berapakah hasil dari operasi desimal tersebut?\n\n**Langkah Penyelesaian:**\n1. Samakan banyak angka di belakang koma agar mudah dihitung: $2{,}6 = 2{,}60$.\n2. Kerjakan dari kiri, yaitu penjumlahan terlebih dahulu dengan meluruskan tanda koma:\n$$4{,}85 + 2{,}60 = 7{,}45$$\n3. Kurangkan hasil tersebut dengan 1,32:\n$$7{,}45 - 1{,}32 = 6{,}13$$\nJadi, hasil akhirnya adalah 6,13.\n\n**Jawaban:** Hasil dari $4{,}85 + 2{,}6 - 1{,}32$ adalah 6,13 (Opsi B)."
        },
        {
          "id": "sd5-b3-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah ember berisi $15\\frac{3}{4}$ liter air. Air tersebut akan dituangkan ke dalam beberapa botol yang masing-masing berkapasitas $\\frac{3}{4}$ liter. Berapa botol yang dibutuhkan?",
          "options": [
            {
              "key": "A",
              "text": "21 botol"
            },
            {
              "key": "B",
              "text": "20 botol"
            },
            {
              "key": "C",
              "text": "18 botol"
            },
            {
              "key": "D",
              "text": "24 botol"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ubah pecahan campuran menjadi pecahan biasa, kemudian lakukan operasi pembagian pecahan dengan cara mengalikan dengan kebalikan pecahan pembagi.",
          "bestSolution": "**Diketahui:**\n- Sebuah ember berisi $15\\frac{3}{4}$ liter air.\n- Air akan dituangkan ke botol berkapasitas $\\frac{3}{4}$ liter per botol.\n\n**Ditanya:** Berapa botol yang dibutuhkan untuk menampung seluruh air?\n\n**Langkah Penyelesaian:**\n1. Ubah pecahan campuran menjadi pecahan biasa:\n$$15\\frac{3}{4} = \\frac{15 \\times 4 + 3}{4} = \\frac{63}{4}\\text{ liter}$$\n2. Bagi volume air dengan kapasitas setiap botol. Pembagian pecahan dilakukan dengan mengalikan kebalikan pembaginya:\n$$\\frac{63}{4} : \\frac{3}{4} = \\frac{63}{4} \\times \\frac{4}{3}$$\n3. Sederhanakan: angka 4 saling menghilangkan, lalu $63 : 3 = 21$. Jadi:\n$$\\frac{63}{3} = 21\\text{ botol}$$\n\n**Jawaban:** Botol yang dibutuhkan adalah 21 botol (Opsi A)."
        },
        {
          "id": "sd5-b3-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Urutan pecahan $\\frac{1}{2}, \\frac{3}{4}, 0{,}6, 45\\%$ dari yang terkecil adalah...",
          "options": [
            {
              "key": "A",
              "text": "1/2, 45%, 0,6, 3/4"
            },
            {
              "key": "B",
              "text": "45%, 0,6, 1/2, 3/4"
            },
            {
              "key": "C",
              "text": "1/2, 3/4, 45%, 0,6"
            },
            {
              "key": "D",
              "text": "45%, 1/2, 0,6, 3/4"
            }
          ],
          "correctAnswer": "D",
          "hint": "Samakan bentuk semua bilangan (misalnya ke bentuk desimal atau persen) agar mudah dibandingkan nilai besarnya.",
          "bestSolution": "**Diketahui:**\n- Empat bilangan yang akan diurutkan adalah $\\frac{1}{2}$, $\\frac{3}{4}$, 0,6, dan 45%.\n\n**Ditanya:** Bagaimana urutan pecahan tersebut dari yang terkecil?\n\n**Langkah Penyelesaian:**\n1. Ubah semua bilangan ke bentuk desimal agar mudah dibandingkan:\n$$\\frac{1}{2} = 0{,}50$$\n$$\\frac{3}{4} = 0{,}75$$\n$$45\\% = 0{,}45$$\n2. Urutkan nilai desimal dari terkecil hingga terbesar:\n$$0{,}45 < 0{,}50 < 0{,}60 < 0{,}75$$\n3. Kembalikan ke bentuk semula sesuai urutan:\n$$45\\%,\\ \\frac{1}{2},\\ 0{,}6,\\ \\frac{3}{4}$$\n\n**Jawaban:** Urutan dari yang terkecil adalah 45%, $\\frac{1}{2}$, 0,6, $\\frac{3}{4}$ (Opsi D)."
        },
        {
          "id": "sd5-b3-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah bak mandi mula-mula terisi $\\frac{1}{3}$ bagian. Setelah ditambah 40 liter air, bak tersebut terisi $\\frac{5}{6}$ bagian. Kapasitas penuh bak mandi tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "90 liter"
            },
            {
              "key": "B",
              "text": "75 liter"
            },
            {
              "key": "C",
              "text": "80 liter"
            },
            {
              "key": "D",
              "text": "100 liter"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tentukan selisih pecahan bagian sebelum dan sesudah ditambah air untuk mengetahui pecahan yang mewakili volume air tambahan, lalu bagi volume tersebut dengan pecahan selisihnya.",
          "bestSolution": "**Diketahui:**\n- Bak mandi mula-mula terisi $\\frac{1}{3}$ bagian.\n- Setelah ditambah 40 liter air, bak terisi $\\frac{5}{6}$ bagian.\n\n**Ditanya:** Berapa kapasitas penuh bak mandi tersebut?\n\n**Langkah Penyelesaian:**\n1. Tentukan bagian bak yang bertambah karena penambahan 40 liter:\n$$\\frac{5}{6} - \\frac{1}{3} = \\frac{5}{6} - \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}$$\n2. Artinya, $\\frac{1}{2}$ bagian kapasitas bak setara dengan 40 liter.\n3. Untuk memperoleh kapasitas penuh, bagi 40 liter dengan bagian tersebut:\n$$\\text{Kapasitas} = 40 : \\frac{1}{2} = 40 \\times 2 = 80\\text{ liter}$$\n\n**Jawaban:** Kapasitas penuh bak mandi tersebut adalah 80 liter (Opsi C)."
        },
        {
          "id": "sd5-b3-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Harga sebuah baju adalah Rp120.000,00. Toko memberikan diskon $25\\%$. Berapakah harga baju tersebut setelah didiskon?",
          "options": [
            {
              "key": "A",
              "text": "Rp95.000,00"
            },
            {
              "key": "B",
              "text": "Rp90.000,00"
            },
            {
              "key": "C",
              "text": "Rp100.000,00"
            },
            {
              "key": "D",
              "text": "Rp85.000,00"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung besar potongan harga dengan mengalikan persentase diskon dengan harga awal, lalu kurangkan harga awal dengan besar potongan tersebut.",
          "bestSolution": "**Diketahui:**\n- Harga awal sebuah baju adalah Rp120.000,00.\n- Toko memberikan diskon sebesar 25%.\n\n**Ditanya:** Berapakah harga baju tersebut setelah didiskon?\n\n**Langkah Penyelesaian:**\n1. Hitung besar potongan harga dengan mengalikan persentase diskon dengan harga awal:\n$$25\\% \\times 120.000 = \\frac{25}{100} \\times 120.000 = 30.000$$\n2. Kurangkan harga awal dengan besar potongan untuk memperoleh harga bayar:\n$$120.000 - 30.000 = 90.000$$\n3. Jadi, harga baju setelah didiskon adalah Rp90.000,00. Periksa: pembeli membayar 75% dari harga awal, yaitu $75\\% \\times 120.000 = 90.000$.\n\n**Jawaban:** Harga baju tersebut setelah didiskon adalah Rp90.000,00 (Opsi B)."
        },
        {
          "id": "sd5-b3-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Rani mempunyai pita sepanjang $5\\frac{1}{2}\\text{ m}$. Diberikan kepada adiknya $1\\frac{3}{4}\\text{ m}$, lalu ia membeli lagi pita sepanjang $2\\frac{1}{4}\\text{ m}$. Panjang pita Rani sekarang adalah...",
          "options": [
            {
              "key": "A",
              "text": "5,5 m"
            },
            {
              "key": "B",
              "text": "6 m"
            },
            {
              "key": "C",
              "text": "6,25 m"
            },
            {
              "key": "D",
              "text": "5,75 m"
            }
          ],
          "correctAnswer": "B",
          "hint": "Lakukan operasi hitung penjumlahan dan pengurangan pecahan campuran secara berurutan dari kiri dengan menyamakan penyebutnya.",
          "bestSolution": "**Diketahui:**\n- Rani mempunyai pita sepanjang $5\\frac{1}{2}$ m.\n- Pita diberikan kepada adiknya $1\\frac{3}{4}$ m.\n- Rani membeli lagi pita sepanjang $2\\frac{1}{4}$ m.\n\n**Ditanya:** Berapa panjang pita Rani sekarang?\n\n**Langkah Penyelesaian:**\n1. Ubah semua pecahan campuran ke pecahan berpenyebut 4 agar mudah dihitung:\n$$5\\frac{1}{2} = 5\\frac{2}{4} = \\frac{22}{4}$$\n$$1\\frac{3}{4} = \\frac{7}{4}$$\n$$2\\frac{1}{4} = \\frac{9}{4}$$\n2. Kerjakan operasi dari kiri ke kanan sesuai cerita, yaitu dikurangi lalu ditambah:\n$$\\frac{22}{4} - \\frac{7}{4} + \\frac{9}{4} = \\frac{22 - 7 + 9}{4} = \\frac{24}{4}$$\n3. Sederhanakan hasilnya:\n$$\\frac{24}{4} = 6\\text{ meter}$$\n\n**Jawaban:** Panjang pita Rani sekarang adalah 6 m (Opsi B)."
        },
        {
          "id": "sd5-b3-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Nilai dari $\\left(1 - \\frac{1}{2}\\right) \\times \\left(1 - \\frac{1}{3}\\right) \\times \\left(1 - \\frac{1}{4}\\right) \\times \\left(1 - \\frac{1}{5}\\right)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{1}{4}"
            },
            {
              "key": "B",
              "text": "\\frac{2}{5}"
            },
            {
              "key": "C",
              "text": "\\frac{1}{10}"
            },
            {
              "key": "D",
              "text": "\\frac{1}{5}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Selesaikan operasi pengurangan di dalam masing-masing tanda kurung terlebih dahulu, lalu kalikan hasilnya secara berurutan.",
          "bestSolution": "**Diketahui:**\n- Operasi yang diminta adalah $\\left(1 - \\frac{1}{2}\\right) \\times \\left(1 - \\frac{1}{3}\\right) \\times \\left(1 - \\frac{1}{4}\\right) \\times \\left(1 - \\frac{1}{5}\\right)$.\n\n**Ditanya:** Berapakah nilai dari operasi tersebut?\n\n**Langkah Penyelesaian:**\n1. Selesaikan pengurangan di dalam setiap tanda kurung terlebih dahulu:\n$$1 - \\frac{1}{2} = \\frac{1}{2}, \\quad 1 - \\frac{1}{3} = \\frac{2}{3}, \\quad 1 - \\frac{1}{4} = \\frac{3}{4}, \\quad 1 - \\frac{1}{5} = \\frac{4}{5}$$\n2. Kalikan hasil keempatnya secara berurutan:\n$$\\frac{1}{2} \\times \\frac{2}{3} \\times \\frac{3}{4} \\times \\frac{4}{5}$$\n3. Sederhanakan dengan mencoret faktor yang sama antara pembilang dan penyebut, yaitu 2, 3, dan 4, sehingga tersisa:\n$$\\frac{1}{5}$$\n\n**Jawaban:** Nilai dari operasi tersebut adalah $\\frac{1}{5}$ (Opsi D)."
        },
        {
          "id": "sd5-b3-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Perbandingan tabungan Andi dan Budi adalah 3 : 5. Jika jumlah tabungan mereka berdua adalah Rp400.000,00, selisih tabungan mereka adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp100.000,00"
            },
            {
              "key": "B",
              "text": "Rp80.000,00"
            },
            {
              "key": "C",
              "text": "Rp120.000,00"
            },
            {
              "key": "D",
              "text": "Rp150.000,00"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan perbandingan: selisih perbandingan dibagi jumlah perbandingan, lalu dikalikan dengan jumlah total tabungan.",
          "bestSolution": "**Diketahui:**\n- Perbandingan tabungan Andi dan Budi adalah 3 : 5.\n- Jumlah tabungan mereka berdua adalah Rp400.000,00.\n\n**Ditanya:** Berapakah selisih tabungan Andi dan Budi?\n\n**Langkah Penyelesaian:**\n1. Jumlah bagian perbandingan adalah $3 + 5 = 8$ bagian, sedangkan selisih bagiannya adalah $5 - 3 = 2$ bagian.\n2. Hitung selisih tabungan dengan mengalikan bagian selisih dibagi jumlah bagian dengan total tabungan:\n$$\\frac{2}{8} \\times 400.000 = \\frac{1}{4} \\times 400.000 = 100.000$$\n3. Periksa: tabungan Andi $= \\frac{3}{8} \\times 400.000 = 150.000$ dan tabungan Budi $= \\frac{5}{8} \\times 400.000 = 250.000$, selisihnya $250.000 - 150.000 = 100.000$.\n\n**Jawaban:** Selisih tabungan mereka adalah Rp100.000,00 (Opsi A)."
        }
      ]
    },
    {
      "id": "sd5-bab4-keliling-bangun-datar",
      "title": "Bab 4: Keliling Bangun Datar",
      "summary": {
        "overview": "Setiap pagi saat siswa berlari mengelilingi lapangan upacara atau lapangan sepak bola sekolah, mereka menempuh jarak di sepanjang garis tepian luar lapangan tersebut. Jarak total yang ditempuh saat mengitari sekeliling tepi bangun datar satu putaran penuh itulah yang dinamakan Keliling.\n\nDalam kehidupan nyata, perhitungan keliling sangat dibutuhkan dalam pekerjaan pertukangan, konstruksi pagar, dan penataan taman. Ketika seorang petani hendak memasang pagar kawat berduri di sekeliling kebun jagungnya agar aman dari hama ternak, seorang mandor bangunan menghitung panjang besi tulangan penahan pondasi sloof, atau seorang tukang memasang lis plin kayu di sepanjang pertemuan lantai dan dinding kamar, panjang bahan yang harus dibeli dihitung berdasarkan keliling bangun tersebut.\n\nPara perancang lintasan atletik stadion olimpiade juga menghitung keliling setiap lajur lari secara cermat agar semua pelari menempuh jarak yang persis sama. Bab ini menuntun siswa Kelas 5 memahami konsep keliling sebagai jumlah seluruh panjang sisi terluar bangun datar, menghitung keliling segitiga (sama sisi, sama kaki, sembarang), persegi, persegi panjang, jajar genjang, belah ketupat, dan trapesium, serta menyelesaikan masalah kontekstual pemagaran dan lintasan lari dengan teliti.",
        "coreConcepts": [
          "Konsep Dasar Keliling: Keliling bangun datar adalah jumlah seluruh panjang sisi-sisi yang membatasi bangun datar tersebut.",
          "Keliling Segitiga: Jumlah ketiga sisinya: $K = a + b + c$. Pada segitiga sama sisi: $K = 3 \\times s$.",
          "Keliling Persegi: Karena keempat sisinya sama panjang: $K = 4 \\times s$.",
          "Keliling Persegi Panjang dan Jajar Genjang: Karena memiliki dua pasang sisi yang sama panjang: $K = 2 \\times (p + l)$ atau $K = 2 \\times (a + b)$.",
          "Keliling Trapesium: Jumlah keempat sisinya: $K = a + b + c + d$."
        ],
        "workedExamples": [
          {
            "title": "Menghitung Keliling Lapangan Sepak Bola",
            "problem": "Sebuah lapangan sepak bola berbentuk persegi panjang memiliki panjang 100 meter dan lebar 60 meter. Jika seorang pemain berlari mengelilingi tepi lapangan tersebut sebanyak 2 kali putaran, berapa meter total jarak yang ia tempuh?",
            "solution": "Langkah 1: Hitung keliling 1 putaran lapangan:\n$$K = 2 \\times (p + l) = 2 \\times (100 + 60) = 2 \\times 160 = 320\\text{ meter}$$\n\nLangkah 2: Kalikan dengan 2 putaran:\n$$\\text{Total Jarak} = 2 \\times 320 = 640\\text{ meter}$$\nTotal jarak yang ditempuh adalah **640 meter**."
          },
          {
            "title": "Menghitung Sisi Persegi dari Keliling yang Diketahui",
            "problem": "Sebuah taman bunga berbentuk persegi memiliki keliling 48 meter. Berapakah panjang sisi taman bunga tersebut?",
            "solution": "Langkah 1: Gunakan rumus keliling persegi: $K = 4 \\times s$.\n\nLangkah 2: Selesaikan untuk mencari panjang sisi $s$:\n$$48 = 4 \\times s \\implies s = \\frac{48}{4} = 12\\text{ meter}$$\nPanjang sisi taman bunga tersebut adalah **12 meter**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Keliling Persegi",
            "formula": "K = 4 \\times s"
          },
          {
            "label": "Keliling Persegi Panjang",
            "formula": "K = 2 \\times (p + l)"
          },
          {
            "label": "Keliling Segitiga",
            "formula": "K = a + b + c"
          }
        ],
        "misconceptions": [
          "Tertukar antara keliling dan luas: keliling adalah panjang garis tepi luar (satuan meter/cm), bukan luas daerah di dalamnya.",
          "Lupa menjumlahkan semua sisi pada bangun segitiga atau trapesium sembarang."
        ],
        "tutorTip": "Bayangkan seekor semut berjalan menyusuri garis tepi bangun datar dari titik awal sampai kembali ke titik semula. Jarak perjalanan semut itulah Keliling!"
      },
      "questions": [
        {
          "id": "sd5-b4-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Keliling sebuah persegi yang memiliki panjang sisi 9 cm adalah...",
          "options": [
            {
              "key": "A",
              "text": "81 cm"
            },
            {
              "key": "B",
              "text": "36 cm"
            },
            {
              "key": "C",
              "text": "18 cm"
            },
            {
              "key": "D",
              "text": "27 cm"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kalikan panjang sisi dengan 4 menggunakan rumus keliling persegi.",
          "bestSolution": "**Diketahui:**\n- Bangun datar persegi dengan panjang sisi $s = 9\\text{ cm}$.\n\n**Ditanya:** Keliling persegi.\n\n**Langkah Penyelesaian:**\n1. Persegi memiliki empat sisi yang sama panjang, sehingga rumus kelilingnya adalah:\n$$K = 4 \\times s$$\n2. Substitusikan panjang sisi $s = 9\\text{ cm}$ ke dalam rumus, lalu hitung:\n$$K = 4 \\times 9 = 36\\text{ cm}$$\n\n**Jawaban:** Keliling persegi tersebut adalah $36\\text{ cm}$ (Opsi B).",
          "visual": {
            "type": "square",
            "props": {
              "title": "Persegi Beraturan",
              "caption": "*Memiliki 4 sisi sama panjang (s = 9 cm)",
              "dimA": "s = 9 cm",
              "targetBadge": "Keliling = ? cm"
            }
          }
        },
        {
          "id": "sd5-b4-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Keliling sebuah persegi panjang dengan panjang 14 cm dan lebar 6 cm adalah...",
          "options": [
            {
              "key": "A",
              "text": "84 cm"
            },
            {
              "key": "B",
              "text": "20 cm"
            },
            {
              "key": "C",
              "text": "40 cm"
            },
            {
              "key": "D",
              "text": "48 cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Jumlahkan ukuran panjang dan lebar terlebih dahulu, lalu kalikan hasilnya dengan 2 sesuai rumus $K = 2(p + l)$.",
          "bestSolution": "**Diketahui:**\n- Bangun datar persegi panjang.\n- Panjang $p = 14\\text{ cm}$.\n- Lebar $l = 6\\text{ cm}$.\n\n**Ditanya:** Keliling persegi panjang.\n\n**Langkah Penyelesaian:**\n1. Rumus keliling persegi panjang adalah $K = 2 \\times (p + l)$ karena terdapat dua sisi panjang dan dua sisi lebar.\n$$K = 2 \\times (p + l)$$\n2. Jumlahkan panjang dan lebar terlebih dahulu, kemudian kalikan dengan 2:\n$$K = 2 \\times (14 + 6) = 2 \\times 20 = 40\\text{ cm}$$\n\n**Jawaban:** Keliling persegi panjang tersebut adalah $40\\text{ cm}$ (Opsi C).",
          "visual": {
            "type": "rectangle",
            "props": {
              "title": "Persegi Panjang",
              "caption": "*Panjang 14 cm dan lebar 6 cm",
              "dimA": "p = 14 cm",
              "dimB": "l = 6 cm",
              "targetBadge": "Keliling = ? cm"
            }
          }
        },
        {
          "id": "sd5-b4-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah segitiga sama sisi memiliki keliling 45 cm. Panjang masing-masing sisi segitiga tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "15 cm"
            },
            {
              "key": "B",
              "text": "12 cm"
            },
            {
              "key": "C",
              "text": "10 cm"
            },
            {
              "key": "D",
              "text": "18 cm"
            }
          ],
          "correctAnswer": "A",
          "hint": "Segitiga sama sisi memiliki 3 sisi yang sama panjang, bagilah keliling dengan 3.",
          "bestSolution": "**Diketahui:**\n- Segitiga sama sisi dengan keliling $K = 45\\text{ cm}$.\n- Segitiga sama sisi memiliki 3 sisi yang panjangnya sama.\n\n**Ditanya:** Panjang masing-masing sisi segitiga.\n\n**Langkah Penyelesaian:**\n1. Karena ketiga sisi sama panjang, keliling segitiga sama sisi dirumuskan $K = 3 \\times s$, sehingga panjang sisi dicari dengan:\n$$s = \\frac{K}{3}$$\n2. Substitusikan $K = 45\\text{ cm}$ lalu hitung:\n$$s = \\frac{45}{3} = 15\\text{ cm}$$\n\n**Jawaban:** Panjang masing-masing sisi segitiga adalah $15\\text{ cm}$ (Opsi A).",
          "visual": {
            "type": "triangle",
            "props": {
              "title": "Mencari Sisi Segitiga Sama Sisi",
              "caption": "*Keliling segitiga K = 45 cm",
              "type": "equilateral",
              "baseLabel": "s = ? cm",
              "heightLabel": "",
              "targetBadge": "K = 45 cm"
            }
          }
        },
        {
          "id": "sd5-b4-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pak Budi memiliki sebidang kebun berbentuk persegi panjang berukuran $20\\text{ m} \\times 15\\text{ m}$. Di sekeliling kebun tersebut akan dipasang tiang pagar dengan jarak antar-tiang sejauh 5 meter. Banyak tiang pagar yang dibutuhkan Pak Budi adalah...",
          "options": [
            {
              "key": "A",
              "text": "15 tiang"
            },
            {
              "key": "B",
              "text": "14 tiang"
            },
            {
              "key": "C",
              "text": "12 tiang"
            },
            {
              "key": "D",
              "text": "16 tiang"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung keliling kebun terlebih dahulu menggunakan rumus keliling persegi panjang, lalu bagi hasil keliling tersebut dengan jarak antar-tiang.",
          "bestSolution": "**Diketahui:**\n- Kebun berbentuk persegi panjang dengan panjang $p = 20\\text{ m}$ dan lebar $l = 15\\text{ m}$.\n- Jarak antar-tiang pagar $= 5\\text{ m}$.\n\n**Ditanya:** Banyak tiang pagar yang dibutuhkan di sekeliling kebun.\n\n**Langkah Penyelesaian:**\n1. Hitung keliling kebun dengan rumus keliling persegi panjang:\n$$K = 2 \\times (p + l) = 2 \\times (20 + 15) = 2 \\times 35 = 70\\text{ m}$$\n2. Pagar dipasang di sepanjang keliling kebun dengan jarak antar-tiang 5 m. Banyak tiang sama dengan banyak interval sepanjang keliling, yaitu:\n$$\\text{Banyak tiang} = \\frac{K}{\\text{jarak antar-tiang}} = \\frac{70}{5} = 14\\text{ tiang}$$\n\n**Jawaban:** Pak Budi membutuhkan $14\\text{ tiang}$ pagar (Opsi B).",
          "visual": {
            "type": "rectangle",
            "props": {
              "title": "Denah Kebun Persegi Panjang",
              "caption": "*Kebun 20 m × 15 m, tiang pagar dipasang setiap 5 meter",
              "dimA": "p = 20 m",
              "dimB": "l = 15 m",
              "targetBadge": "Banyak Tiang = ?"
            }
          }
        },
        {
          "id": "sd5-b4-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Keliling sebuah persegi yang memiliki panjang sisi 12 cm adalah...",
          "options": [
            {
              "key": "A",
              "text": "36 cm"
            },
            {
              "key": "B",
              "text": "48 cm"
            },
            {
              "key": "C",
              "text": "24 cm"
            },
            {
              "key": "D",
              "text": "144 cm"
            }
          ],
          "correctAnswer": "B",
          "hint": "Keliling persegi: $K = 4 \\times s$.",
          "bestSolution": "**Diketahui:**\n- Bangun datar persegi dengan panjang sisi $s = 12\\text{ cm}$.\n\n**Ditanya:** Keliling persegi.\n\n**Langkah Penyelesaian:**\n1. Keliling persegi dihitung dengan mengalikan panjang sisi dengan 4:\n$$K = 4 \\times s$$\n2. Substitusikan $s = 12\\text{ cm}$ dan hitung:\n$$K = 4 \\times 12 = 48\\text{ cm}$$\n\n**Jawaban:** Keliling persegi tersebut adalah $48\\text{ cm}$ (Opsi B).",
          "visual": {
            "type": "square",
            "props": {
              "title": "Keliling Persegi Bujursangkar",
              "caption": "*Panjang sisi bujursangkar s = 12 cm",
              "dimA": "s = 12 cm",
              "targetBadge": "Keliling = ? cm"
            }
          }
        },
        {
          "id": "sd5-b4-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Keliling persegi panjang berukuran panjang 18 cm dan lebar 10 cm adalah...",
          "options": [
            {
              "key": "A",
              "text": "48 cm"
            },
            {
              "key": "B",
              "text": "54 cm"
            },
            {
              "key": "C",
              "text": "180 cm"
            },
            {
              "key": "D",
              "text": "56 cm"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus keliling persegi panjang dengan memasukkan nilai panjang dan lebar yang diketahui.",
          "bestSolution": "**Diketahui:**\n- Persegi panjang dengan panjang $p = 18\\text{ cm}$.\n- Lebar $l = 10\\text{ cm}$.\n\n**Ditanya:** Keliling persegi panjang.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus keliling persegi panjang:\n$$K = 2 \\times (p + l)$$\n2. Substitusikan nilai panjang dan lebar, lalu hitung:\n$$K = 2 \\times (18 + 10) = 2 \\times 28 = 56\\text{ cm}$$\n\n**Jawaban:** Keliling persegi panjang tersebut adalah $56\\text{ cm}$ (Opsi D).",
          "visual": {
            "type": "rectangle",
            "props": {
              "title": "Keliling Persegi Panjang",
              "caption": "*Panjang 18 cm dan lebar 10 cm",
              "dimA": "p = 18 cm",
              "dimB": "l = 10 cm",
              "targetBadge": "Keliling = ? cm"
            }
          }
        },
        {
          "id": "sd5-b4-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah jajar genjang memiliki panjang sisi 10 cm dan 6 cm. Keliling jajar genjang tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "16 cm"
            },
            {
              "key": "B",
              "text": "32 cm"
            },
            {
              "key": "C",
              "text": "60 cm"
            },
            {
              "key": "D",
              "text": "26 cm"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jajar genjang memiliki dua pasang sisi yang sama panjang: $K = 2 \\times (a + b)$.",
          "bestSolution": "**Diketahui:**\n- Jajar genjang dengan panjang sisi-sisi yang berdekatan $a = 10\\text{ cm}$ dan $b = 6\\text{ cm}$.\n\n**Ditanya:** Keliling jajar genjang.\n\n**Langkah Penyelesaian:**\n1. Jajar genjang memiliki dua pasang sisi yang sama panjang, sehingga rumus kelilingnya adalah:\n$$K = 2 \\times (a + b)$$\n2. Substitusikan $a = 10\\text{ cm}$ dan $b = 6\\text{ cm}$, lalu hitung:\n$$K = 2 \\times (10 + 6) = 2 \\times 16 = 32\\text{ cm}$$\n\n**Jawaban:** Keliling jajar genjang tersebut adalah $32\\text{ cm}$ (Opsi B).",
          "visual": {
            "type": "parallelogram",
            "props": {
              "title": "Keliling Jajar Genjang",
              "caption": "*Panjang sisi-sisinya 10 cm dan 6 cm",
              "dimA": "a = 10 cm",
              "sideB": "b = 6 cm",
              "targetBadge": "Keliling = ? cm"
            }
          }
        },
        {
          "id": "sd5-b4-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah jajar genjang memiliki panjang sisi sejajar 14 cm dan 9 cm. Keliling jajar genjang tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "44 cm"
            },
            {
              "key": "B",
              "text": "48 cm"
            },
            {
              "key": "C",
              "text": "46 cm"
            },
            {
              "key": "D",
              "text": "50 cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus keliling jajar genjang: $K = 2 \\times (a + b)$ dengan $a$ dan $b$ adalah sisi-sisi yang berdekatan.",
          "bestSolution": "**Diketahui:**\n- Jajar genjang dengan panjang sisi-sisi yang berdekatan $a = 14\\text{ cm}$ dan $b = 9\\text{ cm}$.\n\n**Ditanya:** Keliling jajar genjang.\n\n**Langkah Penyelesaian:**\n1. Keliling jajar genjang dihitung dengan menjumlahkan kedua sisi yang berbeda lalu dikalikan 2:\n$$K = 2 \\times (a + b)$$\n2. Substitusikan $a = 14\\text{ cm}$ dan $b = 9\\text{ cm}$:\n$$K = 2 \\times (14 + 9) = 2 \\times 23 = 46\\text{ cm}$$\n\n**Jawaban:** Keliling jajar genjang tersebut adalah $46\\text{ cm}$ (Opsi C)."
        },
        {
          "id": "sd5-b4-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Keliling sebuah belah ketupat adalah 68 cm. Panjang sisi belah ketupat tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "16 cm"
            },
            {
              "key": "B",
              "text": "18 cm"
            },
            {
              "key": "C",
              "text": "15 cm"
            },
            {
              "key": "D",
              "text": "17 cm"
            }
          ],
          "correctAnswer": "D",
          "hint": "Belah ketupat memiliki 4 sisi yang sama panjang, bagilah keliling dengan 4 untuk mencari panjang sisinya.",
          "bestSolution": "**Diketahui:**\n- Belah ketupat dengan keliling $K = 68\\text{ cm}$.\n- Belah ketupat memiliki 4 sisi yang sama panjang.\n\n**Ditanya:** Panjang sisi belah ketupat.\n\n**Langkah Penyelesaian:**\n1. Karena keempat sisinya sama panjang, keliling belah ketupat adalah $K = 4 \\times s$, sehingga:\n$$s = \\frac{K}{4}$$\n2. Substitusikan $K = 68\\text{ cm}$ lalu hitung:\n$$s = \\frac{68}{4} = 17\\text{ cm}$$\n\n**Jawaban:** Panjang sisi belah ketupat tersebut adalah $17\\text{ cm}$ (Opsi D)."
        },
        {
          "id": "sd5-b4-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Layang-layang memiliki panjang sisi yang berdekatan masing-masing 12 cm dan 18 cm. Keliling layang-layang tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "54 cm"
            },
            {
              "key": "B",
              "text": "64 cm"
            },
            {
              "key": "C",
              "text": "60 cm"
            },
            {
              "key": "D",
              "text": "72 cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus keliling layang-layang: $K = 2 \\times (s_1 + s_2)$ dengan menjumlahkan kedua sisi yang berdekatan lalu dikalikan 2.",
          "bestSolution": "**Diketahui:**\n- Layang-layang dengan panjang sisi yang berdekatan $s_1 = 12\\text{ cm}$ dan $s_2 = 18\\text{ cm}$.\n\n**Ditanya:** Keliling layang-layang.\n\n**Langkah Penyelesaian:**\n1. Layang-layang memiliki dua pasang sisi berdekatan yang sama panjang, sehingga kelilingnya:\n$$K = 2 \\times (s_1 + s_2)$$\n2. Substitusikan $s_1 = 12\\text{ cm}$ dan $s_2 = 18\\text{ cm}$, lalu hitung:\n$$K = 2 \\times (12 + 18) = 2 \\times 30 = 60\\text{ cm}$$\n\n**Jawaban:** Keliling layang-layang tersebut adalah $60\\text{ cm}$ (Opsi C).",
          "visual": {
            "type": "kite",
            "props": {
              "title": "Keliling Layang-Layang",
              "caption": "*Sisi-sisi berdekatan 12 cm dan 18 cm",
              "dimA": "",
              "dimB": "",
              "sideA": "12 cm",
              "sideB": "18 cm",
              "targetBadge": "Keliling = ? cm"
            }
          }
        },
        {
          "id": "sd5-b4-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pak Budi memagari kebunnya yang berbentuk persegi panjang berukuran $25\\text{ m} \\times 15\\text{ m}$. Jika biaya pembuatan pagar Rp50.000,00 per meter, total biaya yang dibutuhkan adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp3.500.000,00"
            },
            {
              "key": "B",
              "text": "Rp4.500.000,00"
            },
            {
              "key": "C",
              "text": "Rp3.000.000,00"
            },
            {
              "key": "D",
              "text": "Rp4.000.000,00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung keliling kebun persegi panjang terlebih dahulu, kemudian kalikan hasil keliling tersebut dengan biaya per meter.",
          "bestSolution": "**Diketahui:**\n- Kebun berbentuk persegi panjang dengan panjang $p = 25\\text{ m}$ dan lebar $l = 15\\text{ m}$.\n- Biaya pembuatan pagar $= \\text{Rp}50.000{,}00$ per meter.\n\n**Ditanya:** Total biaya pembuatan pagar.\n\n**Langkah Penyelesaian:**\n1. Hitung keliling kebun yang akan dipagari:\n$$K = 2 \\times (p + l) = 2 \\times (25 + 15) = 2 \\times 40 = 80\\text{ m}$$\n2. Kalikan panjang pagar (keliling) dengan biaya per meter:\n$$\\text{Total biaya} = 80 \\times 50.000 = 4.000.000$$\nJadi, total biaya yang dibutuhkan adalah Rp4.000.000,00.\n\n**Jawaban:** Total biaya pembuatan pagar adalah Rp4.000.000,00 (Opsi D)."
        },
        {
          "id": "sd5-b4-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Keliling trapesium sama kaki dengan panjang sisi sejajar 10 cm dan 20 cm, serta panjang sisi miring 8 cm adalah...",
          "options": [
            {
              "key": "A",
              "text": "46 cm"
            },
            {
              "key": "B",
              "text": "38 cm"
            },
            {
              "key": "C",
              "text": "44 cm"
            },
            {
              "key": "D",
              "text": "48 cm"
            }
          ],
          "correctAnswer": "A",
          "hint": "Keliling trapesium diperoleh dengan menjumlahkan seluruh sisi-sisinya, termasuk kedua sisi miring yang sama panjang.",
          "bestSolution": "**Diketahui:**\n- Trapesium sama kaki dengan panjang sisi sejajar $10\\text{ cm}$ dan $20\\text{ cm}$.\n- Panjang sisi miring $= 8\\text{ cm}$.\n- Karena sama kaki, terdapat dua sisi miring yang sama panjang.\n\n**Ditanya:** Keliling trapesium.\n\n**Langkah Penyelesaian:**\n1. Keliling trapesium adalah jumlah seluruh sisi-sisinya:\n$$K = \\text{sisi sejajar 1} + \\text{sisi sejajar 2} + 2 \\times \\text{sisi miring}$$\n2. Substitusikan panjang sisi-sisinya lalu hitung:\n$$K = 10 + 20 + 2 \\times 8 = 10 + 20 + 16 = 46\\text{ cm}$$\n\n**Jawaban:** Keliling trapesium tersebut adalah $46\\text{ cm}$ (Opsi A)."
        },
        {
          "id": "sd5-b4-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah lapangan berbentuk persegi memiliki keliling 160 meter. Danu berlari mengelilingi lapangan tersebut sebanyak 3 putaran. Jarak yang ditempuh Danu adalah...",
          "options": [
            {
              "key": "A",
              "text": "320 meter"
            },
            {
              "key": "B",
              "text": "640 meter"
            },
            {
              "key": "C",
              "text": "400 meter"
            },
            {
              "key": "D",
              "text": "480 meter"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan keliling lapangan dengan jumlah putaran yang ditempuh oleh Danu.",
          "bestSolution": "**Diketahui:**\n- Lapangan berbentuk persegi dengan keliling $K = 160\\text{ m}$.\n- Danu berlari mengelilingi lapangan sebanyak $3$ putaran.\n\n**Ditanya:** Jarak yang ditempuh Danu.\n\n**Langkah Penyelesaian:**\n1. Satu putaran berarti menempuh satu kali keliling lapangan, yaitu $160\\text{ m}$.\n2. Jarak tempuh untuk 3 putaran dihitung dengan mengalikan banyak putaran dengan keliling:\n$$s = 3 \\times K = 3 \\times 160 = 480\\text{ m}$$\n\n**Jawaban:** Jarak yang ditempuh Danu adalah $480\\text{ meter}$ (Opsi D)."
        },
        {
          "id": "sd5-b4-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Keliling segitiga siku-siku dengan panjang sisi siku-siku 6 cm dan 8 cm adalah...",
          "options": [
            {
              "key": "A",
              "text": "24 cm"
            },
            {
              "key": "B",
              "text": "20 cm"
            },
            {
              "key": "C",
              "text": "26 cm"
            },
            {
              "key": "D",
              "text": "28 cm"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan panjang sisi miring (hipotenusa) menggunakan teorema Pythagoras terlebih dahulu, lalu jumlahkan ketiga sisi segitiga.",
          "bestSolution": "**Diketahui:**\n- Segitiga siku-siku dengan panjang sisi siku-siku $a = 6\\text{ cm}$ dan $b = 8\\text{ cm}$.\n\n**Ditanya:** Keliling segitiga siku-siku.\n\n**Langkah Penyelesaian:**\n1. Cari panjang sisi miring (hipotenusa) menggunakan teorema Pythagoras:\n$$c = \\sqrt{a^2 + b^2} = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ cm}$$\n2. Keliling segitiga adalah jumlah ketiga sisinya:\n$$K = a + b + c = 6 + 8 + 10 = 24\\text{ cm}$$\n\n**Jawaban:** Keliling segitiga siku-siku tersebut adalah $24\\text{ cm}$ (Opsi A)."
        },
        {
          "id": "sd5-b4-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah persegi panjang memiliki keliling 44 cm. Jika lebarnya 8 cm, maka panjang persegi panjang tersebut adalah...",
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
              "text": "15 cm"
            },
            {
              "key": "D",
              "text": "16 cm"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan setengah keliling dikurangi lebar untuk mencari panjang persegi panjang.",
          "bestSolution": "**Diketahui:**\n- Persegi panjang dengan keliling $K = 44\\text{ cm}$.\n- Lebar $l = 8\\text{ cm}$.\n\n**Ditanya:** Panjang persegi panjang.\n\n**Langkah Penyelesaian:**\n1. Dari rumus keliling $K = 2 \\times (p + l)$, setengah keliling sama dengan $p + l$, sehingga:\n$$\\frac{K}{2} = p + l \\quad \\text{maka} \\quad p = \\frac{K}{2} - l$$\n2. Substitusikan $K = 44\\text{ cm}$ dan $l = 8\\text{ cm}$, lalu hitung:\n$$p = \\frac{44}{2} - 8 = 22 - 8 = 14\\text{ cm}$$\n\n**Jawaban:** Panjang persegi panjang tersebut adalah $14\\text{ cm}$ (Opsi B)."
        },
        {
          "id": "sd5-b4-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua buah persegi memiliki perbandingan sisi 2 : 3. Jika keliling persegi yang lebih kecil adalah 32 cm, keliling persegi yang lebih besar adalah...",
          "options": [
            {
              "key": "A",
              "text": "48 cm"
            },
            {
              "key": "B",
              "text": "40 cm"
            },
            {
              "key": "C",
              "text": "56 cm"
            },
            {
              "key": "D",
              "text": "64 cm"
            }
          ],
          "correctAnswer": "A",
          "hint": "Karena perbandingan keliling persegi sama dengan perbandingan sisi-sisinya, gunakan perbandingan untuk mencari keliling persegi yang lebih besar.",
          "bestSolution": "**Diketahui:**\n- Dua persegi dengan perbandingan panjang sisi $s_1 : s_2 = 2 : 3$.\n- Keliling persegi kecil $K_1 = 32\\text{ cm}$.\n\n**Ditanya:** Keliling persegi yang lebih besar.\n\n**Langkah Penyelesaian:**\n1. Keliling persegi sama dengan $4 \\times s$, sehingga perbandingan keliling kedua persegi sama dengan perbandingan sisinya:\n$$K_1 : K_2 = s_1 : s_2 = 2 : 3$$\n2. Dengan demikian, keliling persegi besar dapat dicari dari perbandingan:\n$$K_2 = \\frac{3}{2} \\times K_1 = \\frac{3}{2} \\times 32 = 48\\text{ cm}$$\nSebagai pemeriksaan, sisi persegi kecil $= 32 \\div 4 = 8\\text{ cm}$, maka sisi persegi besar $= \\frac{3}{2} \\times 8 = 12\\text{ cm}$ dan kelilingnya $= 4 \\times 12 = 48\\text{ cm}$.\n\n**Jawaban:** Keliling persegi yang lebih besar adalah $48\\text{ cm}$ (Opsi A)."
        },
        {
          "id": "sd5-b4-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah taman berbentuk persegi panjang memiliki panjang $(2x + 3)$ meter dan lebar $(x + 2)$ meter. Jika keliling taman adalah 46 meter, panjang taman tersebut sebenarnya adalah...",
          "options": [
            {
              "key": "A",
              "text": "12 meter"
            },
            {
              "key": "B",
              "text": "14 meter"
            },
            {
              "key": "C",
              "text": "15 meter"
            },
            {
              "key": "D",
              "text": "16 meter"
            }
          ],
          "correctAnswer": "C",
          "hint": "Susun persamaan keliling persegi panjang $K = 2(p + l)$, selesaikan untuk mencari nilai $x$, lalu substitusikan nilai $x$ ke bentuk panjang.",
          "bestSolution": "**Diketahui:**\n- Taman berbentuk persegi panjang.\n- Panjang $p = (2x + 3)\\text{ m}$ dan lebar $l = (x + 2)\\text{ m}$.\n- Keliling taman $K = 46\\text{ m}$.\n\n**Ditanya:** Panjang taman yang sebenarnya.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus keliling persegi panjang $K = 2 \\times (p + l)$:\n$$46 = 2 \\times ((2x + 3) + (x + 2))$$\n2. Sederhanakan persamaan di dalam kurung:\n$$46 = 2 \\times (3x + 5) = 6x + 10$$\n3. Kurangi kedua ruas dengan 10, lalu bagi dengan 6 untuk mencari nilai $x$:\n$$6x = 36 \\quad \\Rightarrow \\quad x = 6$$\n4. Substitusikan $x = 6$ ke bentuk panjang $p = 2x + 3$:\n$$p = 2 \\times 6 + 3 = 12 + 3 = 15\\text{ m}$$\n\n**Jawaban:** Panjang taman tersebut sebenarnya adalah $15\\text{ meter}$ (Opsi C)."
        },
        {
          "id": "sd5-b4-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Di sekeliling kolam berbentuk persegi panjang dengan ukuran $16\\text{ m} \\times 12\\text{ m}$ dibuat jalan setapak selebar 1 meter. Keliling luar jalan setapak tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "60 meter"
            },
            {
              "key": "B",
              "text": "56 meter"
            },
            {
              "key": "C",
              "text": "68 meter"
            },
            {
              "key": "D",
              "text": "64 meter"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tambahkan lebar jalan pada kedua sisi untuk menentukan ukuran luar persegi panjang, lalu hitung kelilingnya.",
          "bestSolution": "**Diketahui:**\n- Kolam berbentuk persegi panjang dengan ukuran $16\\text{ m} \\times 12\\text{ m}$.\n- Di sekeliling kolam dibuat jalan setapak selebar $1\\text{ m}$.\n\n**Ditanya:** Keliling luar jalan setapak.\n\n**Langkah Penyelesaian:**\n1. Jalan setapak berada di kedua sisi panjang dan kedua sisi lebar, sehingga ukuran luar bertambah 2 kali lebar jalan:\n$$p_{\\text{luar}} = 16 + 2 \\times 1 = 18\\text{ m}$$\n$$l_{\\text{luar}} = 12 + 2 \\times 1 = 14\\text{ m}$$\n2. Hitung keliling persegi panjang luar dengan rumus $K = 2 \\times (p + l)$:\n$$K = 2 \\times (18 + 14) = 2 \\times 32 = 64\\text{ m}$$\n\n**Jawaban:** Keliling luar jalan setapak tersebut adalah $64\\text{ meter}$ (Opsi D)."
        },
        {
          "id": "sd5-b4-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah kawat sepanjang 60 cm akan dibentuk menjadi segitiga sama kaki. Jika panjang alas segitiga 16 cm, panjang masing-masing sisi kakinya adalah...",
          "options": [
            {
              "key": "A",
              "text": "22 cm"
            },
            {
              "key": "B",
              "text": "20 cm"
            },
            {
              "key": "C",
              "text": "24 cm"
            },
            {
              "key": "D",
              "text": "18 cm"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kurangi keliling total dengan panjang alas, kemudian bagi sisanya sama rata untuk kedua sisi kaki segitiga sama kaki.",
          "bestSolution": "**Diketahui:**\n- Kawat sepanjang $60\\text{ cm}$ dibentuk menjadi segitiga sama kaki.\n- Panjang alas segitiga $= 16\\text{ cm}$.\n- Panjang kawat sama dengan keliling segitiga.\n\n**Ditanya:** Panjang masing-masing sisi kaki segitiga.\n\n**Langkah Penyelesaian:**\n1. Kurangi keliling (panjang kawat) dengan panjang alas untuk memperoleh total panjang kedua sisi kaki:\n$$\\text{Total kaki} = 60 - 16 = 44\\text{ cm}$$\n2. Karena segitiga sama kaki memiliki dua sisi kaki yang sama panjang, bagi dua total tersebut:\n$$\\text{Panjang satu kaki} = \\frac{44}{2} = 22\\text{ cm}$$\n\n**Jawaban:** Panjang masing-masing sisi kaki segitiga adalah $22\\text{ cm}$ (Opsi A)."
        },
        {
          "id": "sd5-b4-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Rangka layang-layang dibuat dari kawat. Jika panjang sisi-sisi layang-layang adalah 15 cm dan 25 cm, serta terdapat dua bilah bambu penyangga sepanjang 30 cm dan 40 cm, total panjang kawat dan bilah bambu yang dibutuhkan adalah...",
          "options": [
            {
              "key": "A",
              "text": "140 cm"
            },
            {
              "key": "B",
              "text": "160 cm"
            },
            {
              "key": "C",
              "text": "150 cm"
            },
            {
              "key": "D",
              "text": "130 cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Hitung keliling layang-layang untuk mengetahui panjang kawat, lalu tambahkan dengan panjang kedua bilah bambu penyangga.",
          "bestSolution": "**Diketahui:**\n- Layang-layang dengan panjang sisi-sisi $15\\text{ cm}$ dan $25\\text{ cm}$.\n- Dua bilah bambu penyangga masing-masing panjangnya $30\\text{ cm}$ dan $40\\text{ cm}$.\n\n**Ditanya:** Total panjang kawat dan bilah bambu yang dibutuhkan.\n\n**Langkah Penyelesaian:**\n1. Panjang kawat sama dengan keliling layang-layang, yaitu dua kali jumlah sisi yang berdekatan:\n$$K = 2 \\times (15 + 25) = 2 \\times 40 = 80\\text{ cm}$$\n2. Jumlahkan panjang kedua bilah bambu penyangga:\n$$30 + 40 = 70\\text{ cm}$$\n3. Jumlahkan panjang kawat dan panjang bilah bambu:\n$$\\text{Total} = 80 + 70 = 150\\text{ cm}$$\n\n**Jawaban:** Total panjang kawat dan bilah bambu yang dibutuhkan adalah $150\\text{ cm}$ (Opsi C)."
        }
      ]
    },
    {
      "id": "sd5-bab5-luas-daerah-bangun-datar",
      "title": "Bab 5: Luas Daerah Bangun Datar",
      "summary": {
        "overview": "Ketika seorang tukang bangunan hendak memasang ubin keramik pada lantai ruang tamu, atau seorang petani menaburkan benih padi di atas hamparan petak sawahnya, besaran yang diukur bukan lagi sekadar garis tepinya melainkan seluruh bidang permukaan yang tertutup. Besaran ukuran bidang tertutup dua dimensi inilah yang dinamakan Luas Daerah.\n\nMemahami luas bangun datar adalah kecakapan praktis yang fundamental. Luas diukur dengan menghitung berapa banyak satuan persegi (seperti meter persegi atau sentimeter persegi) yang menutupi permukaan bidang tersebut secara rapat tanpa celah. Dengan memahami rumus luas persegi dan persegi panjang, matematikawan dapat menurunkan rumus luas jajar genjang, segitiga, trapesium, hingga belah ketupat.\n\nBab ini membimbing siswa Kelas 5 menemukan dan menggunakan rumus luas persegi ($s \\times s$), persegi panjang ($p \\times l$), segitiga (setengah dari luas persegi panjang: $\\frac{1}{2} \\times a \\times t$), jajar genjang ($a \\times t$), dan trapesium ($\\frac{1}{2} \\times (a + b) \\times t$) dalam pemecahan masalah pemasangan ubin, pengecatan dinding, dan luas pekarangan.",
        "coreConcepts": [
          "Konsep Luas: Besaran bidang datar yang dibatasi oleh sisi-sisi bangun tersebut, diukur dalam satuan luas persegi ($\\text{cm}^2, \\text{m}^2$).",
          "Luas Persegi & Persegi Panjang: Luas Persegi $= s \\times s = s^2$. Luas Persegi Panjang $= p \\times l$.",
          "Luas Segitiga: Segitiga merupakan setengah dari persegi panjang atau jajar genjang yang memiliki alas dan tinggi yang sama: $L = \\frac{1}{2} \\times a \\times t$. Garis tinggi ($t$) WAJIB tegak lurus terhadap garis alas ($a$).",
          "Luas Jajar Genjang: $L = a \\times t$, di mana $t$ adalah jarak tegak lurus antara dua sisi alas yang sejajar.",
          "Luas Trapesium: Setengah dari hasil kali jumlah sisi sejajar dengan tingginya: $L = \\frac{a + b}{2} \\times t$."
        ],
        "workedExamples": [
          {
            "title": "Menghitung Luas Segitiga Siku-Siku",
            "problem": "Sebuah layar perahu berbentuk segitiga siku-siku memiliki panjang alas 4 meter dan tinggi 6 meter. Berapakah luas kain layar perahu tersebut?",
            "solution": "Langkah 1: Identifikasi alas dan tinggi segitiga:\n$$a = 4\\text{ meter}, \\quad t = 6\\text{ meter}$$\n\nLangkah 2: Terapkan rumus luas segitiga:\n$$L = \\frac{1}{2} \\times a \\times t$$\n$$L = \\frac{1}{2} \\times 4 \\times 6 = 2 \\times 6 = 12\\text{ m}^2$$\nLuas kain layar perahu adalah **$12\\text{ m}^2$**."
          },
          {
            "title": "Menghitung Banyak Keramik Lantai Ruangan",
            "problem": "Sebuah kamar tidur berukuran $4\\text{ m} \\times 3\\text{ m}$ akan dipasangi ubin keramik berbentuk persegi berukuran $20\\text{ cm} \\times 20\\text{ cm}$. Berapa banyak ubin keramik yang dibutuhkan?",
            "solution": "Langkah 1: Hitung luas lantai dalam $\\text{cm}^2$ ($1\\text{ m} = 100\\text{ cm}$):\n$$\\text{Luas lantai} = 400\\text{ cm} \\times 300\\text{ cm} = 120.000\\text{ cm}^2$$\n\nLangkah 2: Hitung luas satu ubin keramik:\n$$\\text{Luas ubin} = 20 \\times 20 = 400\\text{ cm}^2$$\n\nLangkah 3: Bagi luas lantai dengan luas ubin:\n$$\\text{Banyak ubin} = \\frac{120.000}{400} = 300\\text{ buah}$$\nBanyak ubin keramik yang dibutuhkan adalah **300 buah**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Luas Persegi Panjang",
            "formula": "L = p \\times l"
          },
          {
            "label": "Luas Segitiga",
            "formula": "L = \\frac{1}{2} \\times a \\times t"
          },
          {
            "label": "Luas Jajar Genjang",
            "formula": "L = a \\times t"
          },
          {
            "label": "Luas Trapesium",
            "formula": "L = \\frac{1}{2} \\times (a + b) \\times t"
          }
        ],
        "misconceptions": [
          "Menggunakan sisi miring sebagai tinggi segitiga atau jajar genjang. Tinggi harus selalu garis yang ditarik tegak lurus ($90^\\circ$) terhadap alas.",
          "Lupa mengalikan dengan $\\frac{1}{2}$ pada rumus luas segitiga atau trapesium."
        ],
        "tutorTip": "Tinggi bangun datar bukan sisi yang miring! Cari selalu tanda siku-siku ($90^\\circ$) yang menghubungkan alas dan tinggi."
      },
      "questions": [
        {
          "id": "sd5-b5-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Luas sebuah segitiga yang memiliki panjang alas 10 cm dan tinggi 8 cm adalah...",
          "options": [
            {
              "key": "A",
              "text": "$80\\text{ cm}^2$"
            },
            {
              "key": "B",
              "text": "$18\\text{ cm}^2$"
            },
            {
              "key": "C",
              "text": "$36\\text{ cm}^2$"
            },
            {
              "key": "D",
              "text": "$40\\text{ cm}^2$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus luas segitiga setengah alas kali tinggi ($L = \\frac{1}{2} \\times a \\times t$).",
          "bestSolution": "**Diketahui:**\n- Segitiga dengan panjang alas $a = 10\\text{ cm}$.\n- Tinggi segitiga $t = 8\\text{ cm}$.\n\n**Ditanya:** Luas segitiga.\n\n**Langkah Penyelesaian:**\n1. Rumus luas segitiga adalah setengah dikali alas dikali tinggi:\n$$L = \\frac{1}{2} \\times a \\times t$$\n2. Substitusikan $a = 10\\text{ cm}$ dan $t = 8\\text{ cm}$, lalu hitung:\n$$L = \\frac{1}{2} \\times 10 \\times 8 = 5 \\times 8 = 40\\text{ cm}^2$$\n\n**Jawaban:** Luas segitiga tersebut adalah $40\\text{ cm}^2$ (Opsi D).",
          "visual": {
            "type": "triangle",
            "props": {
              "title": "Luas Segitiga",
              "caption": "*Panjang alas 10 cm dan tinggi tegak 8 cm",
              "type": "isosceles",
              "baseLabel": "alas = 10 cm",
              "heightLabel": "t = 8 cm",
              "targetBadge": "Luas = ? cm²"
            }
          }
        },
        {
          "id": "sd5-b5-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Luas sebuah persegi panjang dengan panjang 15 cm dan lebar 7 cm adalah...",
          "options": [
            {
              "key": "A",
              "text": "$105\\text{ cm}^2$"
            },
            {
              "key": "B",
              "text": "$44\\text{ cm}^2$"
            },
            {
              "key": "C",
              "text": "$95\\text{ cm}^2$"
            },
            {
              "key": "D",
              "text": "$110\\text{ cm}^2$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kalikan panjang dengan lebar bangun persegi panjang tersebut.",
          "bestSolution": "**Diketahui:**\n- Persegi panjang dengan panjang $p = 15\\text{ cm}$.\n- Lebar $l = 7\\text{ cm}$.\n\n**Ditanya:** Luas persegi panjang.\n\n**Langkah Penyelesaian:**\n1. Luas persegi panjang dihitung dengan mengalikan panjang dengan lebar:\n$$L = p \\times l$$\n2. Substitusikan $p = 15\\text{ cm}$ dan $l = 7\\text{ cm}$, lalu hitung:\n$$L = 15 \\times 7 = 105\\text{ cm}^2$$\n\n**Jawaban:** Luas persegi panjang tersebut adalah $105\\text{ cm}^2$ (Opsi A).",
          "visual": {
            "type": "rectangle",
            "props": {
              "title": "Luas Persegi Panjang",
              "caption": "*Panjang 15 cm dan lebar 7 cm",
              "dimA": "15 cm",
              "dimB": "7 cm",
              "targetBadge": "Luas = ? cm²"
            }
          }
        },
        {
          "id": "sd5-b5-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah jajar genjang memiliki panjang alas 12 cm dan tinggi 9 cm. Luas jajar genjang tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "$54\\text{ cm}^2$"
            },
            {
              "key": "B",
              "text": "$108\\text{ cm}^2$"
            },
            {
              "key": "C",
              "text": "$42\\text{ cm}^2$"
            },
            {
              "key": "D",
              "text": "$96\\text{ cm}^2$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus luas jajar genjang yaitu alas dikali tinggi ($L = a \\times t$), jangan dibagi dua.",
          "bestSolution": "**Diketahui:**\n- Jajar genjang dengan panjang alas $a = 12\\text{ cm}$.\n- Tinggi $t = 9\\text{ cm}$.\n\n**Ditanya:** Luas jajar genjang.\n\n**Langkah Penyelesaian:**\n1. Rumus luas jajar genjang adalah alas dikali tinggi:\n$$L = a \\times t$$\n2. Substitusikan $a = 12\\text{ cm}$ dan $t = 9\\text{ cm}$, lalu hitung:\n$$L = 12 \\times 9 = 108\\text{ cm}^2$$\n\n**Jawaban:** Luas jajar genjang tersebut adalah $108\\text{ cm}^2$ (Opsi B).",
          "visual": {
            "type": "parallelogram",
            "props": {
              "title": "Luas Jajar Genjang",
              "caption": "*Panjang alas 12 cm dan tinggi 9 cm",
              "dimA": "alas = 12 cm",
              "dimT": "t = 9 cm",
              "targetBadge": "Luas = ? cm²"
            }
          }
        },
        {
          "id": "sd5-b5-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah trapesium memiliki panjang sisi-sisi sejajar 14 cm dan 18 cm. Jika tinggi trapesium tersebut adalah 8 cm, maka luas trapesium tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "$128\\text{ cm}^2$"
            },
            {
              "key": "B",
              "text": "$256\\text{ cm}^2$"
            },
            {
              "key": "C",
              "text": "$112\\text{ cm}^2$"
            },
            {
              "key": "D",
              "text": "$144\\text{ cm}^2$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus luas trapesium: jumlah sisi sejajar dibagi dua dikali tinggi.",
          "bestSolution": "**Diketahui:**\n- Trapesium dengan panjang sisi-sisi sejajar $a = 14\\text{ cm}$ dan $b = 18\\text{ cm}$.\n- Tinggi trapesium $t = 8\\text{ cm}$.\n\n**Ditanya:** Luas trapesium.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan terlebih dahulu panjang kedua sisi sejajar:\n$$a + b = 14 + 18 = 32\\text{ cm}$$\n2. Gunakan rumus luas trapesium, yaitu setengah kali jumlah sisi sejajar kali tinggi:\n$$L = \\frac{a + b}{2} \\times t = \\frac{32}{2} \\times 8 = 16 \\times 8 = 128\\text{ cm}^2$$\n\n**Jawaban:** Luas trapesium tersebut adalah $128\\text{ cm}^2$ (Opsi A).",
          "visual": {
            "type": "trapezoid",
            "props": {
              "title": "Luas Trapesium",
              "caption": "*Sisi sejajar 14 cm dan 18 cm, tinggi 8 cm",
              "dimA": "a = 14 cm",
              "dimB": "b = 18 cm",
              "dimT": "t = 8 cm",
              "targetBadge": "Luas = ? cm²"
            }
          }
        },
        {
          "id": "sd5-b5-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Luas persegi dengan panjang sisi 9 cm adalah...",
          "options": [
            {
              "key": "A",
              "text": "81 cm^2"
            },
            {
              "key": "B",
              "text": "72 cm^2"
            },
            {
              "key": "C",
              "text": "36 cm^2"
            },
            {
              "key": "D",
              "text": "90 cm^2"
            }
          ],
          "correctAnswer": "A",
          "hint": "Luas persegi dihitung dengan mengalikan panjang sisi dengan sisi itu sendiri ($L = s \\times s$).",
          "bestSolution": "**Diketahui:**\n- Persegi dengan panjang sisi $s = 9\\text{ cm}$.\n\n**Ditanya:** Luas persegi.\n\n**Langkah Penyelesaian:**\n1. Luas persegi dihitung dengan mengalikan panjang sisi dengan sisi itu sendiri:\n$$L = s \\times s = s^2$$\n2. Substitusikan $s = 9\\text{ cm}$, lalu hitung:\n$$L = 9 \\times 9 = 81\\text{ cm}^2$$\n\n**Jawaban:** Luas persegi tersebut adalah $81\\text{ cm}^2$ (Opsi A).",
          "visual": {
            "type": "square",
            "props": {
              "title": "Luas Persegi Bujursangkar",
              "caption": "*Panjang sisi bujursangkar s = 9 cm",
              "dimA": "s = 9 cm",
              "targetBadge": "Luas = ? cm²"
            }
          }
        },
        {
          "id": "sd5-b5-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Luas daerah persegi panjang dengan panjang 15 cm dan lebar 8 cm adalah...",
          "options": [
            {
              "key": "A",
              "text": "110 cm^2"
            },
            {
              "key": "B",
              "text": "46 cm^2"
            },
            {
              "key": "C",
              "text": "120 cm^2"
            },
            {
              "key": "D",
              "text": "125 cm^2"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus luas persegi panjang yaitu panjang dikali lebar.",
          "bestSolution": "**Diketahui:**\n- Persegi panjang dengan panjang $p = 15\\text{ cm}$.\n- Lebar $l = 8\\text{ cm}$.\n\n**Ditanya:** Luas daerah persegi panjang.\n\n**Langkah Penyelesaian:**\n1. Rumus luas persegi panjang adalah panjang dikali lebar:\n$$L = p \\times l$$\n2. Substitusikan $p = 15\\text{ cm}$ dan $l = 8\\text{ cm}$, lalu hitung:\n$$L = 15 \\times 8 = 120\\text{ cm}^2$$\n\n**Jawaban:** Luas daerah persegi panjang tersebut adalah $120\\text{ cm}^2$ (Opsi C).",
          "visual": {
            "type": "rectangle",
            "props": {
              "title": "Luas Persegi Panjang",
              "caption": "*Panjang 15 cm dan lebar 8 cm",
              "dimA": "p = 15 cm",
              "dimB": "l = 8 cm",
              "targetBadge": "Luas = ? cm²"
            }
          }
        },
        {
          "id": "sd5-b5-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Luas segitiga dengan panjang alas 14 cm dan tinggi 10 cm adalah...",
          "options": [
            {
              "key": "A",
              "text": "140 cm^2"
            },
            {
              "key": "B",
              "text": "70 cm^2"
            },
            {
              "key": "C",
              "text": "80 cm^2"
            },
            {
              "key": "D",
              "text": "60 cm^2"
            }
          ],
          "correctAnswer": "B",
          "hint": "Luas segitiga: $L = \\frac{1}{2} \\times a \\times t$.",
          "bestSolution": "**Diketahui:**\n- Segitiga dengan panjang alas $a = 14\\text{ cm}$.\n- Tinggi $t = 10\\text{ cm}$.\n\n**Ditanya:** Luas segitiga.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus luas segitiga:\n$$L = \\frac{1}{2} \\times a \\times t$$\n2. Substitusikan $a = 14\\text{ cm}$ dan $t = 10\\text{ cm}$, lalu hitung:\n$$L = \\frac{1}{2} \\times 14 \\times 10 = 7 \\times 10 = 70\\text{ cm}^2$$\n\n**Jawaban:** Luas segitiga tersebut adalah $70\\text{ cm}^2$ (Opsi B).",
          "visual": {
            "type": "triangle",
            "props": {
              "title": "Luas Segitiga",
              "caption": "*Panjang alas 14 cm dan tinggi 10 cm",
              "type": "isosceles",
              "baseLabel": "alas = 14 cm",
              "heightLabel": "t = 10 cm",
              "targetBadge": "Luas = ? cm²"
            }
          }
        },
        {
          "id": "sd5-b5-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah jajar genjang memiliki alas 18 cm dan tinggi 7 cm. Luas jajar genjang tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "116 cm^2"
            },
            {
              "key": "B",
              "text": "136 cm^2"
            },
            {
              "key": "C",
              "text": "126 cm^2"
            },
            {
              "key": "D",
              "text": "63 cm^2"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus luas jajar genjang yaitu alas dikali tinggi.",
          "bestSolution": "**Diketahui:**\n- Jajar genjang dengan panjang alas $a = 18\\text{ cm}$.\n- Tinggi $t = 7\\text{ cm}$.\n\n**Ditanya:** Luas jajar genjang.\n\n**Langkah Penyelesaian:**\n1. Luas jajar genjang dirumuskan $L = a \\times t$.\n2. Substitusikan $a = 18\\text{ cm}$ dan $t = 7\\text{ cm}$, lalu hitung:\n$$L = 18 \\times 7 = 126\\text{ cm}^2$$\n\n**Jawaban:** Luas jajar genjang tersebut adalah $126\\text{ cm}^2$ (Opsi C).",
          "visual": {
            "type": "parallelogram",
            "props": {
              "title": "Luas Jajar Genjang",
              "caption": "*Panjang alas 18 cm dan tinggi 7 cm",
              "dimA": "alas = 18 cm",
              "dimT": "t = 7 cm",
              "targetBadge": "Luas = ? cm²"
            }
          }
        },
        {
          "id": "sd5-b5-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Luas belah ketupat yang memiliki panjang diagonal 16 cm dan 12 cm adalah...",
          "options": [
            {
              "key": "A",
              "text": "192 cm^2"
            },
            {
              "key": "B",
              "text": "96 cm^2"
            },
            {
              "key": "C",
              "text": "84 cm^2"
            },
            {
              "key": "D",
              "text": "108 cm^2"
            }
          ],
          "correctAnswer": "B",
          "hint": "Luas belah ketupat: $L = \\frac{1}{2} \\times d_1 \\times d_2$.",
          "bestSolution": "**Diketahui:**\n- Belah ketupat dengan diagonal $d_1 = 16\\text{ cm}$ dan $d_2 = 12\\text{ cm}$.\n\n**Ditanya:** Luas belah ketupat.\n\n**Langkah Penyelesaian:**\n1. Rumus luas belah ketupat adalah setengah kali hasil kali kedua diagonalnya:\n$$L = \\frac{1}{2} \\times d_1 \\times d_2$$\n2. Substitusikan $d_1 = 16\\text{ cm}$ dan $d_2 = 12\\text{ cm}$, lalu hitung:\n$$L = \\frac{1}{2} \\times 16 \\times 12 = 8 \\times 12 = 96\\text{ cm}^2$$\n\n**Jawaban:** Luas belah ketupat tersebut adalah $96\\text{ cm}^2$ (Opsi B)."
        },
        {
          "id": "sd5-b5-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah layang-layang memiliki panjang diagonal 20 cm dan 15 cm. Luas layang-layang tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "300 cm^2"
            },
            {
              "key": "B",
              "text": "150 cm^2"
            },
            {
              "key": "C",
              "text": "175 cm^2"
            },
            {
              "key": "D",
              "text": "125 cm^2"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus luas layang-layang: setengah dikali hasil kali kedua diagonalnya.",
          "bestSolution": "**Diketahui:**\n- Layang-layang dengan panjang diagonal $d_1 = 20\\text{ cm}$ dan $d_2 = 15\\text{ cm}$.\n\n**Ditanya:** Luas layang-layang.\n\n**Langkah Penyelesaian:**\n1. Luas layang-layang dihitung dengan rumus setengah kali hasil kali kedua diagonal:\n$$L = \\frac{1}{2} \\times d_1 \\times d_2$$\n2. Substitusikan $d_1 = 20\\text{ cm}$ dan $d_2 = 15\\text{ cm}$, lalu hitung:\n$$L = \\frac{1}{2} \\times 20 \\times 15 = 10 \\times 15 = 150\\text{ cm}^2$$\n\n**Jawaban:** Luas layang-layang tersebut adalah $150\\text{ cm}^2$ (Opsi B).",
          "visual": {
            "type": "kite",
            "props": {
              "title": "Luas Layang-Layang",
              "caption": "*Panjang diagonal 20 cm dan 15 cm",
              "dimA": "d₁ = 20 cm",
              "dimB": "d₂ = 15 cm",
              "targetBadge": "Luas = ? cm²"
            }
          }
        },
        {
          "id": "sd5-b5-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Luas trapesium dengan panjang sisi sejajar 12 cm dan 18 cm serta tinggi 8 cm adalah...",
          "options": [
            {
              "key": "A",
              "text": "240 cm^2"
            },
            {
              "key": "B",
              "text": "108 cm^2"
            },
            {
              "key": "C",
              "text": "120 cm^2"
            },
            {
              "key": "D",
              "text": "130 cm^2"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus luas trapesium: jumlah sisi sejajar dikali tinggi lalu dibagi dua.",
          "bestSolution": "**Diketahui:**\n- Trapesium dengan panjang sisi sejajar $a = 12\\text{ cm}$ dan $b = 18\\text{ cm}$.\n- Tinggi $t = 8\\text{ cm}$.\n\n**Ditanya:** Luas trapesium.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan panjang kedua sisi sejajar:\n$$a + b = 12 + 18 = 30\\text{ cm}$$\n2. Gunakan rumus luas trapesium:\n$$L = \\frac{a + b}{2} \\times t = \\frac{30}{2} \\times 8 = 15 \\times 8 = 120\\text{ cm}^2$$\n\n**Jawaban:** Luas trapesium tersebut adalah $120\\text{ cm}^2$ (Opsi C)."
        },
        {
          "id": "sd5-b5-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Luas sebuah persegi adalah $144\\text{ cm}^2$. Keliling persegi tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "48 cm"
            },
            {
              "key": "B",
              "text": "36 cm"
            },
            {
              "key": "C",
              "text": "52 cm"
            },
            {
              "key": "D",
              "text": "44 cm"
            }
          ],
          "correctAnswer": "A",
          "hint": "Cari panjang sisi persegi dengan menarik akar kuadrat dari luasnya, kemudian hitung kelilingnya dengan mengalikan sisi dengan empat.",
          "bestSolution": "**Diketahui:**\n- Persegi dengan luas $L = 144\\text{ cm}^2$.\n\n**Ditanya:** Keliling persegi.\n\n**Langkah Penyelesaian:**\n1. Panjang sisi persegi dicari dari akar kuadrat luasnya karena $L = s^2$:\n$$s = \\sqrt{L} = \\sqrt{144} = 12\\text{ cm}$$\n2. Hitung keliling persegi dengan rumus $K = 4 \\times s$:\n$$K = 4 \\times 12 = 48\\text{ cm}$$\n\n**Jawaban:** Keliling persegi tersebut adalah $48\\text{ cm}$ (Opsi A)."
        },
        {
          "id": "sd5-b5-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Lantai sebuah ruangan berukuran $6\\text{ m} \\times 4\\text{ m}$ akan dipasangi ubin berukuran $40\\text{ cm} \\times 40\\text{ cm}$. Banyak ubin yang dibutuhkan adalah...",
          "options": [
            {
              "key": "A",
              "text": "120 ubin"
            },
            {
              "key": "B",
              "text": "200 ubin"
            },
            {
              "key": "C",
              "text": "160 ubin"
            },
            {
              "key": "D",
              "text": "150 ubin"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung luas lantai dan luas satu ubin dalam satuan yang sama, lalu bagi luas lantai dengan luas satu ubin.",
          "bestSolution": "**Diketahui:**\n- Lantai berukuran $6\\text{ m} \\times 4\\text{ m}$.\n- Ubin berukuran $40\\text{ cm} \\times 40\\text{ cm}$.\n\n**Ditanya:** Banyak ubin yang dibutuhkan.\n\n**Langkah Penyelesaian:**\n1. Samakan satuan terlebih dahulu: $6\\text{ m} = 600\\text{ cm}$ dan $4\\text{ m} = 400\\text{ cm}$.\n2. Hitung luas lantai dan luas satu ubin:\n$$L_{\\text{lantai}} = 600 \\times 400 = 240.000\\text{ cm}^2$$\n$$L_{\\text{ubin}} = 40 \\times 40 = 1.600\\text{ cm}^2$$\n3. Bagi luas lantai dengan luas satu ubin:\n$$\\text{Banyak ubin} = \\frac{240.000}{1.600} = 150\\text{ ubin}$$\n\n**Jawaban:** Banyak ubin yang dibutuhkan adalah $150\\text{ ubin}$ (Opsi D)."
        },
        {
          "id": "sd5-b5-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah segitiga memiliki luas $84\\text{ cm}^2$. Jika tingginya 12 cm, maka panjang alas segitiga tersebut adalah...",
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
              "text": "16 cm"
            },
            {
              "key": "D",
              "text": "10 cm"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus balikan luas segitiga: alas sama dengan dua kali luas dibagi tinggi.",
          "bestSolution": "**Diketahui:**\n- Segitiga dengan luas $L = 84\\text{ cm}^2$.\n- Tinggi segitiga $t = 12\\text{ cm}$.\n\n**Ditanya:** Panjang alas segitiga.\n\n**Langkah Penyelesaian:**\n1. Dari rumus $L = \\frac{1}{2} \\times a \\times t$, kalikan kedua ruas dengan 2 lalu bagi dengan $t$ untuk memperoleh alas:\n$$a = \\frac{2 \\times L}{t}$$\n2. Substitusikan $L = 84\\text{ cm}^2$ dan $t = 12\\text{ cm}$, lalu hitung:\n$$a = \\frac{2 \\times 84}{12} = \\frac{168}{12} = 14\\text{ cm}$$\n\n**Jawaban:** Panjang alas segitiga tersebut adalah $14\\text{ cm}$ (Opsi A)."
        },
        {
          "id": "sd5-b5-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Kebun sayur Pak Harun berbentuk jajar genjang seluas $180\\text{ m}^2$. Jika panjang alas kebun 15 meter, tinggi kebun tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "10 meter"
            },
            {
              "key": "B",
              "text": "14 meter"
            },
            {
              "key": "C",
              "text": "11 meter"
            },
            {
              "key": "D",
              "text": "12 meter"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus balikan jajar genjang: tinggi sama dengan luas dibagi panjang alas.",
          "bestSolution": "**Diketahui:**\n- Kebun berbentuk jajar genjang dengan luas $L = 180\\text{ m}^2$.\n- Panjang alas $a = 15\\text{ m}$.\n\n**Ditanya:** Tinggi kebun.\n\n**Langkah Penyelesaian:**\n1. Dari rumus luas jajar genjang $L = a \\times t$, tinggi dapat dicari dengan membagi luas dengan panjang alas:\n$$t = \\frac{L}{a}$$\n2. Substitusikan $L = 180\\text{ m}^2$ dan $a = 15\\text{ m}$, lalu hitung:\n$$t = \\frac{180}{15} = 12\\text{ m}$$\n\n**Jawaban:** Tinggi kebun tersebut adalah $12\\text{ meter}$ (Opsi D)."
        },
        {
          "id": "sd5-b5-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah persegi panjang dan persegi memiliki keliling yang sama yaitu 40 cm. Jika lebar persegi panjang 8 cm, selisih luas kedua bangun datar tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "8 cm^2"
            },
            {
              "key": "B",
              "text": "6 cm^2"
            },
            {
              "key": "C",
              "text": "4 cm^2"
            },
            {
              "key": "D",
              "text": "10 cm^2"
            }
          ],
          "correctAnswer": "C",
          "hint": "Hitung sisi persegi dari kelilingnya, cari panjang persegi panjang dari keliling dan lebar yang diketahui, lalu bandingkan luas keduanya.",
          "bestSolution": "**Diketahui:**\n- Persegi dan persegi panjang memiliki keliling yang sama, yaitu $K = 40\\text{ cm}$.\n- Lebar persegi panjang $l = 8\\text{ cm}$.\n\n**Ditanya:** Selisih luas persegi dan persegi panjang.\n\n**Langkah Penyelesaian:**\n1. Cari sisi persegi dari kelilingnya:\n$$s = \\frac{K}{4} = \\frac{40}{4} = 10\\text{ cm}$$\nMaka luas persegi:\n$$L_{\\text{persegi}} = s^2 = 10 \\times 10 = 100\\text{ cm}^2$$\n2. Cari panjang persegi panjang dari setengah keliling dikurangi lebar:\n$$p = \\frac{K}{2} - l = \\frac{40}{2} - 8 = 20 - 8 = 12\\text{ cm}$$\nMaka luas persegi panjang:\n$$L_{\\text{persegi panjang}} = p \\times l = 12 \\times 8 = 96\\text{ cm}^2$$\n3. Selisih kedua luas tersebut adalah:\n$$\\Delta L = 100 - 96 = 4\\text{ cm}^2$$\n\n**Jawaban:** Selisih luas kedua bangun datar tersebut adalah $4\\text{ cm}^2$ (Opsi C)."
        },
        {
          "id": "sd5-b5-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Di tengah taman berbentuk persegi berukuran $14\\text{ m} \\times 14\\text{ m}$ dibuat kolam ikan berbentuk persegi panjang berukuran $8\\text{ m} \\times 6\\text{ m}$. Luas taman di luar kolam ikan adalah...",
          "options": [
            {
              "key": "A",
              "text": "156 m²"
            },
            {
              "key": "B",
              "text": "138 m²"
            },
            {
              "key": "C",
              "text": "160 m²"
            },
            {
              "key": "D",
              "text": "148 m²"
            }
          ],
          "correctAnswer": "D",
          "hint": "Luas taman di luar kolam = luas persegi − luas persegi panjang.",
          "bestSolution": "**Diketahui:**\n- Taman berbentuk persegi berukuran $14\\text{ m} \\times 14\\text{ m}$.\n- Kolam ikan berbentuk persegi panjang berukuran $8\\text{ m} \\times 6\\text{ m}$.\n\n**Ditanya:** Luas taman di luar kolam ikan.\n\n**Langkah Penyelesaian:**\n1. Hitung luas taman berbentuk persegi:\n$$L_{\\text{taman}} = 14 \\times 14 = 196\\text{ m}^2$$\n2. Hitung luas kolam ikan berbentuk persegi panjang:\n$$L_{\\text{kolam}} = 8 \\times 6 = 48\\text{ m}^2$$\n3. Kurangkan luas kolam dari luas taman untuk mendapatkan luas taman di luar kolam:\n$$L_{\\text{sisa}} = 196 - 48 = 148\\text{ m}^2$$\n\n**Jawaban:** Luas taman di luar kolam ikan adalah $148\\text{ m}^2$ (Opsi D)."
        },
        {
          "id": "sd5-b5-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah trapesium memiliki luas $150\\text{ cm}^2$ dan tinggi 10 cm. Jika perbandingan panjang kedua sisi sejajarnya adalah 2 : 3, panjang sisi sejajar yang lebih panjang adalah...",
          "options": [
            {
              "key": "A",
              "text": "12 cm"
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
              "text": "20 cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus luas trapesium untuk mencari jumlah sisi sejajar, lalu gunakan perbandingan untuk menentukan sisi yang diminta.",
          "bestSolution": "**Diketahui:**\n- Trapesium dengan luas $L = 150\\text{ cm}^2$ dan tinggi $t = 10\\text{ cm}$.\n- Perbandingan panjang kedua sisi sejajar $= 2 : 3$.\n\n**Ditanya:** Panjang sisi sejajar yang lebih panjang.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus luas trapesium $L = \\frac{a + b}{2} \\times t$ untuk mencari jumlah sisi sejajar:\n$$150 = \\frac{a + b}{2} \\times 10 \\quad \\Rightarrow \\quad a + b = \\frac{150 \\times 2}{10} = 30\\text{ cm}$$\n2. Misalkan panjang kedua sisi sejajar adalah $2x$ dan $3x$, maka:\n$$2x + 3x = 30 \\quad \\Rightarrow \\quad 5x = 30 \\quad \\Rightarrow \\quad x = 6\\text{ cm}$$\n3. Sisi sejajar yang lebih panjang adalah $3x$:\n$$3x = 3 \\times 6 = 18\\text{ cm}$$\n\n**Jawaban:** Panjang sisi sejajar yang lebih panjang adalah $18\\text{ cm}$ (Opsi C)."
        },
        {
          "id": "sd5-b5-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Bangun datar gabungan terdiri atas persegi panjang berukuran $10\\text{ cm} \\times 6\\text{ cm}$ dan segitiga yang berimpit pada salah satu sisi 10 cm dengan tinggi segitiga 4 cm. Luas total bangun gabungan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "90 cm^2"
            },
            {
              "key": "B",
              "text": "70 cm^2"
            },
            {
              "key": "C",
              "text": "85 cm^2"
            },
            {
              "key": "D",
              "text": "80 cm^2"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung luas persegi panjang dan luas segitiga secara terpisah, lalu jumlahkan keduanya.",
          "bestSolution": "**Diketahui:**\n- Bangun gabungan terdiri atas persegi panjang berukuran $10\\text{ cm} \\times 6\\text{ cm}$.\n- Segitiga berimpit pada sisi $10\\text{ cm}$ dengan tinggi $4\\text{ cm}$.\n\n**Ditanya:** Luas total bangun gabungan.\n\n**Langkah Penyelesaian:**\n1. Hitung luas persegi panjang:\n$$L_{\\text{persegi panjang}} = 10 \\times 6 = 60\\text{ cm}^2$$\n2. Hitung luas segitiga dengan alas $10\\text{ cm}$ dan tinggi $4\\text{ cm}$:\n$$L_{\\text{segitiga}} = \\frac{1}{2} \\times 10 \\times 4 = 5 \\times 4 = 20\\text{ cm}^2$$\n3. Jumlahkan kedua luas tersebut:\n$$L_{\\text{total}} = 60 + 20 = 80\\text{ cm}^2$$\n\n**Jawaban:** Luas total bangun gabungan tersebut adalah $80\\text{ cm}^2$ (Opsi D)."
        },
        {
          "id": "sd5-b5-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Tanah berbentuk belah ketupat dengan keliling 52 cm memiliki salah satu diagonal sepanjang 24 cm. Luas tanah tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "240 cm^2"
            },
            {
              "key": "B",
              "text": "120 cm^2"
            },
            {
              "key": "C",
              "text": "144 cm^2"
            },
            {
              "key": "D",
              "text": "156 cm^2"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan sisi belah ketupat dari kelilingnya, gunakan teorema Pythagoras untuk mencari setengah diagonal lainnya, lalu hitung luasnya.",
          "bestSolution": "**Diketahui:**\n- Tanah berbentuk belah ketupat dengan keliling $K = 52\\text{ cm}$.\n- Salah satu diagonal $d_1 = 24\\text{ cm}$.\n\n**Ditanya:** Luas tanah tersebut.\n\n**Langkah Penyelesaian:**\n1. Cari panjang sisi belah ketupat dari kelilingnya:\n$$s = \\frac{K}{4} = \\frac{52}{4} = 13\\text{ cm}$$\n2. Setengah diagonal pertama adalah $12\\text{ cm}$. Kedua diagonal belah ketupat saling berpotongan tegak lurus sehingga membentuk segitiga siku-siku dengan sisi miring $s = 13\\text{ cm}$. Gunakan teorema Pythagoras untuk mencari setengah diagonal kedua:\n$$\\frac{d_2}{2} = \\sqrt{13^2 - 12^2} = \\sqrt{169 - 144} = \\sqrt{25} = 5\\text{ cm}$$\nMaka diagonal kedua $d_2 = 2 \\times 5 = 10\\text{ cm}$.\n3. Hitung luas belah ketupat:\n$$L = \\frac{1}{2} \\times d_1 \\times d_2 = \\frac{1}{2} \\times 24 \\times 10 = 12 \\times 10 = 120\\text{ cm}^2$$\n\n**Jawaban:** Luas tanah tersebut adalah $120\\text{ cm}^2$ (Opsi B)."
        }
      ]
    },
    {
      "id": "sd5-bab6-sudut",
      "title": "Bab 6: Sudut",
      "summary": {
        "overview": "Pernahkah kalian mengamati jarum jam dinding di kelas saat menunjukkan pukul 03.00 tepat? Kedua jarum jam tersebut membentuk sudut tegak siku-siku yang sempurna. Begitu pula saat pintu rumah dibuka sedikit atau dibuka lebar-lebar, bentangan celah antara kusen pintu dan daun pintu membentuk besaran rotasi yang kita kenal sebagai Sudut. Bahkan atlet memanah dan pesepak bola profesional selalu memperhitungkan sudut bukaan tendangan agar bola dapat meluncur mulus masuk ke sudut gawang lawan.\n\nSudut terbentuk ketika dua buah garis lurus bertemu pada satu titik pangkal yang sama (titik sudut). Dalam bidang navigasi maritim, rancang bangun arsitektur rumah, hingga peluncuran roket ke angkasa, sudut memegang peranan krusial untuk menentukan arah hadap dan kemiringan objek secara presisi. Sudut diukur menggunakan satuan derajat ($^\\circ$) dengan bantuan alat ukur Busur Derajat (protractor).\n\nBab ini membimbing siswa Kelas 5 memahami unsur-unsur pembentuk sudut (kaki sudut dan titik sudut), mengelompokkan jenis-jenis sudut (sudut lancip, siku-siku $90^\\circ$, tumpul, dan lurus $180^\\circ$), mempraktikkan cara mengukur sudut menggunakan busur derajat secara tepat, serta menghitung besar sudut yang terbentuk oleh kedua jarum jam dinding.",
        "coreConcepts": [
          "Unsur-Unsur Sudut: Terdiri atas dua sinar garis (kaki sudut) yang berpangkal pada satu titik potong yang sama (titik sudut).",
          "Jenis-Jenis Sudut Berdasarkan Besarannya:\n- Sudut Siku-Siku: Sudut yang besarnya tepat $90^\\circ$.\n- Sudut Lancip: Sudut yang besarnya antara $0^\\circ$ dan $90^\\circ$ (kurang dari siku-siku).\n- Sudut Tumpul: Sudut yang besarnya antara $90^\\circ$ dan $180^\\circ$ (lebih dari siku-siku).\n- Sudut Lurus: Sudut yang besarnya tepat $180^\\circ$ (membentuk satu garis lurus penuh).",
          "Pengukuran dengan Busur Derajat: Meletakkan titik pusat busur derajat tepat pada titik sudut, meluruskan salah satu kaki sudut dengan garis nol ($0^\\circ$), lalu membaca angka skala yang berhimpit dengan kaki sudut kedua.",
          "Sudut pada Jarum Jam: Satu putaran penuh jam adalah $360^\\circ$ (12 jam). Setiap jarak 1 angka pada jam membentuk sudut sebesar $\\frac{360^\\circ}{12} = 30^\\circ$."
        ],
        "workedExamples": [
          {
            "title": "Menghitung Besar Sudut pada Jarum Jam",
            "problem": "Berapakah besar sudut terkecil yang dibentuk oleh kedua jarum jam saat menunjukkan pukul 04.00 tepat?",
            "solution": "Langkah 1: Hitung besar sudut untuk setiap langkah 1 jam (jarak antar-angka):\n$$\\text{Sudut per jam} = \\frac{360^\\circ}{12} = 30^\\circ$$\n\nLangkah 2: Pada pukul 04.00, jarum panjang menunjuk angka 12 dan jarum pendek menunjuk angka 4. Jaraknya adalah 4 langkah angka.\n\nLangkah 3: Hitung total sudutnya:\n$$\\text{Besar Sudut} = 4 \\times 30^\\circ = 120^\\circ$$\nSudut terkecil yang dibentuk adalah **$120^\\circ$** (sudut tumpul)."
          },
          {
            "title": "Mengidentifikasi Jenis Sudut",
            "problem": "Tentukan jenis sudut untuk sudut-sudut berikut: (a) $45^\\circ$, (b) $90^\\circ$, dan (c) $135^\\circ$.",
            "solution": "Langkah 1: Analisis sudut (a) $45^\\circ$:\nKarena $45^\\circ < 90^\\circ$, maka merupakan **sudut lancip**.\n\nLangkah 2: Analisis sudut (b) $90^\\circ$:\nKarena tepat $90^\\circ$, maka merupakan **sudut siku-siku**.\n\nLangkah 3: Analisis sudut (c) $135^\\circ$:\nKarena $90^\\circ < 135^\\circ < 180^\\circ$, maka merupakan **sudut tumpul**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Sudut per Angka Jam",
            "formula": "\\frac{360^\\circ}{12} = 30^\\circ"
          },
          {
            "label": "Sudut Siku-Siku",
            "formula": "90^\\circ"
          },
          {
            "label": "Sudut Lurus",
            "formula": "180^\\circ"
          }
        ],
        "misconceptions": [
          "Salah membaca skala busur derajat: membaca angka pada skala luar padahal kaki sudut awal berimpit dengan nol pada skala dalam.",
          "Mengira ukuran sudut dipengaruhi oleh panjang kaki sudut. Besar sudut hanya ditentukan oleh derajat bukaan rotasinya, bukan panjang garisnya."
        ],
        "tutorTip": "Ingat patokan utama: Siku-siku adalah $90^\\circ$ (tegak lurus seperti huruf L). Jika lebih sempit dari L = Lancip, jika lebih lebar dari L = Tumpul!"
      },
      "questions": [
        {
          "id": "sd5-b6-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Sudut yang besarnya lebih dari $0^\\circ$ dan kurang dari $90^\\circ$ dinamakan...",
          "options": [
            {
              "key": "A",
              "text": "Sudut tumpul"
            },
            {
              "key": "B",
              "text": "Sudut siku-siku"
            },
            {
              "key": "C",
              "text": "Sudut lancip"
            },
            {
              "key": "D",
              "text": "Sudut lurus"
            }
          ],
          "correctAnswer": "C",
          "hint": "Pikirkan jenis sudut yang ukurannya berada di antara nol dan sudut siku-siku.",
          "bestSolution": "**Konsep:** Sudut lancip adalah sudut yang besarnya lebih dari $0^\\circ$ dan kurang dari $90^\\circ$. Sudut siku-siku besarnya tepat $90^\\circ$, sudut tumpul antara $90^\\circ$ dan $180^\\circ$, sedangkan sudut lurus besarnya tepat $180^\\circ$.\n\n**Analisis:** Ukuran sudut yang dimaksud berada di antara $0^\\circ$ dan $90^\\circ$, yaitu lebih kecil daripada sudut siku-siku. Ciri ini tepat dimiliki oleh sudut lancip.\n\n**Jawaban:** Sudut tersebut dinamakan sudut lancip (Opsi C)."
        },
        {
          "id": "sd5-b6-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Besar sudut yang dibentuk oleh kedua jarum jam pada pukul 03.00 tepat adalah...",
          "options": [
            {
              "key": "A",
              "text": "$60^\\circ$"
            },
            {
              "key": "B",
              "text": "$120^\\circ$"
            },
            {
              "key": "C",
              "text": "$180^\\circ$"
            },
            {
              "key": "D",
              "text": "$90^\\circ$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Pukul 03.00 membentuk sudut siku-siku: 3 langkah $\\times 30^\\circ$.",
          "bestSolution": "**Diketahui:**\n- Waktu pukul 03.00 tepat.\n- Setiap jarak 1 angka pada jam dinding mewakili sudut $30^\\circ$.\n\n**Ditanya:** Besar sudut yang dibentuk kedua jarum jam.\n\n**Langkah Penyelesaian:**\n1. Pada pukul 03.00, jarum pendek menunjuk angka 3 dan jarum panjang menunjuk angka 12, sehingga jaraknya 3 langkah angka.\n2. Hitung besar sudut dengan mengalikan banyak langkah dengan $30^\\circ$:\n$$3 \\times 30^\\circ = 90^\\circ$$\n\n**Jawaban:** Besar sudut yang dibentuk kedua jarum jam adalah $90^\\circ$ (Opsi D).",
          "visual": {
            "type": "clock-angle",
            "props": {
              "title": "Sudut Jarum Jam pada Pukul 03.00",
              "caption": "*Jarum pendek di angka 3 dan jarum panjang di angka 12",
              "hour": 3,
              "minute": 0,
              "angleLabel": "?°",
              "angleType": "Besar Sudut = ?"
            }
          }
        },
        {
          "id": "sd5-b6-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Besar sudut terkecil yang dibentuk oleh kedua jarum jam pada pukul 05.00 tepat adalah...",
          "options": [
            {
              "key": "A",
              "text": "$120^\\circ$"
            },
            {
              "key": "B",
              "text": "$150^\\circ$"
            },
            {
              "key": "C",
              "text": "$180^\\circ$"
            },
            {
              "key": "D",
              "text": "$160^\\circ$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jarak dari angka 12 ke angka 5 adalah 5 langkah angka jam: $5 \\times 30^\\circ$.",
          "bestSolution": "**Diketahui:**\n- Waktu pukul 05.00 tepat.\n- Setiap jarak 1 angka pada jam dinding mewakili sudut $30^\\circ$.\n\n**Ditanya:** Besar sudut terkecil yang dibentuk kedua jarum jam.\n\n**Langkah Penyelesaian:**\n1. Pada pukul 05.00, jarum pendek di angka 5 dan jarum panjang di angka 12, sehingga jarak kedua jarum adalah 5 langkah angka.\n2. Hitung besar sudutnya:\n$$5 \\times 30^\\circ = 150^\\circ$$\nKarena $150^\\circ$ lebih kecil dari $180^\\circ$, sudut inilah sudut terkecilnya.\n\n**Jawaban:** Besar sudut terkecil yang dibentuk kedua jarum jam adalah $150^\\circ$ (Opsi B).",
          "visual": {
            "type": "clock-angle",
            "props": {
              "title": "Sudut Jarum Jam pada Pukul 05.00",
              "caption": "*Jarum pendek di angka 5 dan jarum panjang di angka 12",
              "hour": 5,
              "minute": 0,
              "angleLabel": "?°",
              "angleType": "Besar Sudut = ?"
            }
          }
        },
        {
          "id": "sd5-b6-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah sudut terbentuk dari $\\frac{1}{3}$ putaran penuh lingkaran. Jenis sudut tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "Sudut lancip"
            },
            {
              "key": "B",
              "text": "Sudut siku-siku"
            },
            {
              "key": "C",
              "text": "Sudut lurus"
            },
            {
              "key": "D",
              "text": "Sudut tumpul"
            }
          ],
          "correctAnswer": "D",
          "hint": "Satu putaran penuh adalah $360^\\circ$. Kalikan pecahan tersebut dengan $360^\\circ$ untuk mendapatkan besar sudutnya.",
          "bestSolution": "**Diketahui:**\n- Sudut terbentuk dari $\\frac{1}{3}$ putaran penuh.\n- Satu putaran penuh $= 360^\\circ$.\n\n**Ditanya:** Jenis sudut tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung besar sudut dengan mengalikan pecahan dengan $360^\\circ$:\n$$\\frac{1}{3} \\times 360^\\circ = 120^\\circ$$\n2. Tentukan jenis sudut berdasarkan ukurannya. Sudut lancip kurang dari $90^\\circ$, sudut siku-siku tepat $90^\\circ$, sudut lurus tepat $180^\\circ$, dan sudut tumpul berada antara $90^\\circ$ dan $180^\\circ$. Karena $120^\\circ$ berada di antara $90^\\circ$ dan $180^\\circ$, sudut tersebut adalah sudut tumpul.\n\n**Jawaban:** Sudut tersebut termasuk sudut tumpul (Opsi D).",
          "visual": {
            "type": "circle-fraction",
            "props": {
              "title": "Sudut 1/3 Putaran",
              "caption": "*Satu dari tiga bagian putaran penuh",
              "totalParts": 3,
              "shadedParts": 1,
              "label": "1/3 putaran"
            }
          }
        },
        {
          "id": "sd5-b6-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Sudut yang besarnya tepat $90^\\circ$ disebut sudut...",
          "options": [
            {
              "key": "A",
              "text": "Siku-siku"
            },
            {
              "key": "B",
              "text": "Lancip"
            },
            {
              "key": "C",
              "text": "Tumpul"
            },
            {
              "key": "D",
              "text": "Lurus"
            }
          ],
          "correctAnswer": "A",
          "hint": "Pikirkan sudut yang tegak lurus sempurna atau berbentuk huruf L.",
          "bestSolution": "**Konsep:** Sudut siku-siku adalah sudut yang besarnya tepat $90^\\circ$, biasanya digambarkan dengan dua garis saling tegak lurus membentuk huruf L.\n\n**Analisis:** Sudut lancip besarnya kurang dari $90^\\circ$, sudut tumpul lebih dari $90^\\circ$ dan kurang dari $180^\\circ$, sedangkan sudut lurus besarnya tepat $180^\\circ$. Jadi, sudut yang besarnya tepat $90^\\circ$ adalah sudut siku-siku.\n\n**Jawaban:** Sudut yang besarnya tepat $90^\\circ$ disebut sudut siku-siku (Opsi A)."
        },
        {
          "id": "sd5-b6-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sudut yang besarnya antara $0^\\circ$ dan $90^\\circ$ dikelompokkan sebagai sudut...",
          "options": [
            {
              "key": "A",
              "text": "Tumpul"
            },
            {
              "key": "B",
              "text": "Lancip"
            },
            {
              "key": "C",
              "text": "Lurus"
            },
            {
              "key": "D",
              "text": "Refleks"
            }
          ],
          "correctAnswer": "B",
          "hint": "Perhatikan rentang ukuran sudut yang berada di bawah $90^\\circ$.",
          "bestSolution": "**Konsep:** Berdasarkan besarnya, sudut dibedakan menjadi sudut lancip (kurang dari $90^\\circ$), sudut siku-siku (tepat $90^\\circ$), sudut tumpul (antara $90^\\circ$ dan $180^\\circ$), sudut lurus (tepat $180^\\circ$), dan sudut refleks (lebih dari $180^\\circ$).\n\n**Analisis:** Sudut yang besarnya antara $0^\\circ$ dan $90^\\circ$ lebih kecil daripada sudut siku-siku. Rentang ukuran tersebut merupakan ciri sudut lancip.\n\n**Jawaban:** Sudut tersebut dikelompokkan sebagai sudut lancip (Opsi B)."
        },
        {
          "id": "sd5-b6-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Besar sudut terkecil yang dibentuk oleh kedua jarum jam pada pukul 02.00 tepat adalah...",
          "options": [
            {
              "key": "A",
              "text": "$30^\\circ$"
            },
            {
              "key": "B",
              "text": "$60^\\circ$"
            },
            {
              "key": "C",
              "text": "$90^\\circ$"
            },
            {
              "key": "D",
              "text": "$120^\\circ$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jarak antara dua angka berurutan pada jam adalah $30^\\circ$. Pada pukul 02.00, jarum pendek di angka 2 dan jarum panjang di angka 12.",
          "bestSolution": "**Diketahui:**\n- Waktu pukul 02.00 tepat.\n- Jarak antara dua angka berurutan pada jam dinding adalah $30^\\circ$.\n\n**Ditanya:** Besar sudut terkecil yang dibentuk kedua jarum jam.\n\n**Langkah Penyelesaian:**\n1. Pada pukul 02.00, jarum pendek berada di angka 2 dan jarum panjang berada di angka 12, sehingga jaraknya 2 langkah angka.\n2. Kalikan banyak langkah dengan besar sudut per langkah:\n$$2 \\times 30^\\circ = 60^\\circ$$\n\n**Jawaban:** Sudut terkecil yang dibentuk kedua jarum jam adalah $60^\\circ$ (Opsi B).",
          "visual": {
            "type": "clock-angle",
            "props": {
              "title": "Sudut Jarum Jam pada Pukul 02.00",
              "caption": "*Jarum pendek di angka 2 dan jarum panjang di angka 12",
              "hour": 2,
              "minute": 0,
              "angleLabel": "?°",
              "angleType": "Besar Sudut = ?"
            }
          }
        },
        {
          "id": "sd5-b6-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sudut terkecil yang dibentuk oleh kedua jarum jam pada pukul 04.00 adalah...",
          "options": [
            {
              "key": "A",
              "text": "100^\\circ"
            },
            {
              "key": "B",
              "text": "150^\\circ"
            },
            {
              "key": "C",
              "text": "120^\\circ"
            },
            {
              "key": "D",
              "text": "90^\\circ"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tiap 1 jam pada jam dinding bernilai $30^\\circ$. Hitung perkalian 4 dengan $30^\\circ$.",
          "bestSolution": "**Diketahui:**\n- Waktu pukul 04.00 tepat.\n- Setiap 1 jam pada jam dinding bernilai $30^\\circ$.\n\n**Ditanya:** Sudut terkecil yang dibentuk kedua jarum jam.\n\n**Langkah Penyelesaian:**\n1. Pada pukul 04.00, jarum pendek di angka 4 dan jarum panjang di angka 12, sehingga jaraknya 4 langkah angka.\n2. Hitung besar sudutnya:\n$$4 \\times 30^\\circ = 120^\\circ$$\n\n**Jawaban:** Sudut terkecil yang dibentuk kedua jarum jam adalah $120^\\circ$ (Opsi C).",
          "visual": {
            "type": "clock-angle",
            "props": {
              "title": "Sudut Jarum Jam Pukul 04.00",
              "caption": "*Jarum pendek di angka 4 dan jarum panjang di angka 12",
              "hour": 4,
              "minute": 0,
              "angleLabel": "?°",
              "angleType": "Besar Sudut = ?"
            }
          }
        },
        {
          "id": "sd5-b6-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Alat yang digunakan untuk mengukur besar sudut secara akurat adalah...",
          "options": [
            {
              "key": "A",
              "text": "Jangka"
            },
            {
              "key": "B",
              "text": "Penggaris segitiga"
            },
            {
              "key": "C",
              "text": "Busur derajat"
            },
            {
              "key": "D",
              "text": "Meteran"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan alat khusus berbentuk setengah lingkaran yang biasa dipakai untuk mengukur besar sudut pada pelajaran geometri.",
          "bestSolution": "**Konsep:** Busur derajat adalah alat ukur sudut berbentuk setengah lingkaran yang dilengkapi skala derajat. Jangka dipakai untuk menggambar lingkaran, penggaris segitiga untuk menggambar garis atau bangun, dan meteran untuk mengukur panjang.\n\n**Analisis:** Untuk mengukur besar sudut secara akurat, kita menempatkan titik pusat busur derajat pada titik sudut dan menyelaraskan salah satu kaki sudut dengan garis alas busur, lalu membaca skala pada kaki sudut yang lain. Alat yang tepat untuk keperluan ini adalah busur derajat.\n\n**Jawaban:** Alat yang digunakan adalah busur derajat (Opsi C)."
        },
        {
          "id": "sd5-b6-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jumlah seluruh sudut dalam pada sebuah segitiga selalu sama dengan...",
          "options": [
            {
              "key": "A",
              "text": "360^\\circ"
            },
            {
              "key": "B",
              "text": "180^\\circ"
            },
            {
              "key": "C",
              "text": "90^\\circ"
            },
            {
              "key": "D",
              "text": "270^\\circ"
            }
          ],
          "correctAnswer": "B",
          "hint": "Ingat kembali sifat dasar bahwa jika ketiga sudut dalam segitiga dijumlahkan, hasilnya selalu membentuk sudut lurus.",
          "bestSolution": "**Konsep:** Jumlah ketiga sudut dalam setiap segitiga selalu $180^\\circ$. Hal ini dapat dibuktikan dengan menggunting ketiga sudut segitiga lalu menyusunnya sehingga membentuk sudut lurus.\n\n**Analisis:** Sudut lurus besarnya $180^\\circ$, sehingga hasil penjumlahan seluruh sudut dalam segitiga selalu membentuk sudut lurus, yaitu $180^\\circ$, tidak bergantung pada bentuk atau ukuran segitiganya.\n\n**Jawaban:** Jumlah seluruh sudut dalam segitiga selalu sama dengan $180^\\circ$ (Opsi B)."
        },
        {
          "id": "sd5-b6-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pada segitiga siku-siku, jika salah satu sudut lancipnya adalah $35^\\circ$, maka besar sudut lancip lainnya adalah...",
          "options": [
            {
              "key": "A",
              "text": "55^\\circ"
            },
            {
              "key": "B",
              "text": "45^\\circ"
            },
            {
              "key": "C",
              "text": "65^\\circ"
            },
            {
              "key": "D",
              "text": "50^\\circ"
            }
          ],
          "correctAnswer": "A",
          "hint": "Jumlah kedua sudut lancip pada segitiga siku-siku adalah $90^\\circ$. Kurangkan $90^\\circ$ dengan $35^\\circ$.",
          "bestSolution": "**Diketahui:**\n- Segitiga siku-siku memiliki satu sudut $90^\\circ$.\n- Salah satu sudut lancipnya $= 35^\\circ$.\n\n**Ditanya:** Besar sudut lancip lainnya.\n\n**Langkah Penyelesaian:**\n1. Jumlah seluruh sudut dalam segitiga adalah $180^\\circ$. Karena satu sudut sudah $90^\\circ$, jumlah kedua sudut lancipnya adalah:\n$$180^\\circ - 90^\\circ = 90^\\circ$$\n2. Kurangkan sudut lancip yang diketahui dari $90^\\circ$ untuk memperoleh sudut lancip lainnya:\n$$90^\\circ - 35^\\circ = 55^\\circ$$\n\n**Jawaban:** Besar sudut lancip lainnya adalah $55^\\circ$ (Opsi A).",
          "visual": {
            "type": "right-triangle",
            "props": {
              "title": "Sudut Lancip Segitiga Siku-Siku",
              "caption": "*Salah satu sudut lancip bernilai 35°",
              "base": 8,
              "height": 6,
              "baseLabel": "Sudut = 35°",
              "heightLabel": "Siku-siku (90°)",
              "hypLabel": "Sudut Lain = ?",
              "vertices": {
                "right": "B",
                "top": "A",
                "far": "C"
              }
            }
          }
        },
        {
          "id": "sd5-b6-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah segitiga sama kaki memiliki satu sudut puncak sebesar $50^\\circ$. Besar masing-masing sudut alasnya adalah...",
          "options": [
            {
              "key": "A",
              "text": "70^\\circ"
            },
            {
              "key": "B",
              "text": "60^\\circ"
            },
            {
              "key": "C",
              "text": "55^\\circ"
            },
            {
              "key": "D",
              "text": "65^\\circ"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kurangkan sudut puncak dari total sudut segitiga $180^\\circ$, lalu bagi dua karena kedua sudut alas sama besar.",
          "bestSolution": "**Diketahui:**\n- Segitiga sama kaki dengan sudut puncak $= 50^\\circ$.\n- Kedua sudut alas segitiga sama kaki besarnya sama.\n- Jumlah seluruh sudut segitiga $= 180^\\circ$.\n\n**Ditanya:** Besar masing-masing sudut alas.\n\n**Langkah Penyelesaian:**\n1. Kurangkan sudut puncak dari total sudut segitiga untuk memperoleh jumlah kedua sudut alas:\n$$180^\\circ - 50^\\circ = 130^\\circ$$\n2. Karena kedua sudut alas sama besar, bagi jumlah tersebut dengan 2:\n$$\\frac{130^\\circ}{2} = 65^\\circ$$\n\n**Jawaban:** Besar masing-masing sudut alasnya adalah $65^\\circ$ (Opsi D).",
          "visual": {
            "type": "triangle",
            "props": {
              "title": "Sudut Segitiga Sama Kaki",
              "caption": "*Sudut puncak 50°, kedua sudut alas sama besar",
              "type": "isosceles",
              "baseLabel": "Sudut Alas = ?",
              "heightLabel": "Puncak = 50°",
              "targetBadge": "Total = 180°"
            }
          }
        },
        {
          "id": "sd5-b6-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Besar sudut lurus adalah...",
          "options": [
            {
              "key": "A",
              "text": "180^\\circ"
            },
            {
              "key": "B",
              "text": "360^\\circ"
            },
            {
              "key": "C",
              "text": "90^\\circ"
            },
            {
              "key": "D",
              "text": "270^\\circ"
            }
          ],
          "correctAnswer": "A",
          "hint": "Pikirkan sudut yang membentuk garis lurus sempurna.",
          "bestSolution": "**Konsep:** Sudut lurus adalah sudut yang besarnya tepat $180^\\circ$. Kedua kakinya membentuk satu garis lurus yang saling bertolak belakang.\n\n**Analisis:** Sudut siku-siku besarnya $90^\\circ$, sudut tumpul antara $90^\\circ$ dan $180^\\circ$, sudut refleks antara $180^\\circ$ dan $360^\\circ$, dan satu putaran penuh $360^\\circ$. Dengan demikian, sudut lurus besarnya tepat $180^\\circ$.\n\n**Jawaban:** Besar sudut lurus adalah $180^\\circ$ (Opsi A)."
        },
        {
          "id": "sd5-b6-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sudut terkecil yang dibentuk oleh kedua jarum jam pada pukul 06.00 adalah...",
          "options": [
            {
              "key": "A",
              "text": "150^\\circ"
            },
            {
              "key": "B",
              "text": "120^\\circ"
            },
            {
              "key": "C",
              "text": "180^\\circ"
            },
            {
              "key": "D",
              "text": "90^\\circ"
            }
          ],
          "correctAnswer": "C",
          "hint": "Perhatikan posisi jarum jam dan jarum menit yang saling bertolak belakang membentuk garis lurus.",
          "bestSolution": "**Diketahui:**\n- Waktu pukul 06.00 tepat.\n- Setiap 1 jam pada jam dinding mewakili sudut $30^\\circ$.\n\n**Ditanya:** Sudut terkecil yang dibentuk kedua jarum jam.\n\n**Langkah Penyelesaian:**\n1. Pada pukul 06.00, jarum pendek menunjuk angka 6 dan jarum panjang menunjuk angka 12, sehingga kedua jarum saling bertolak belakang dan jaraknya 6 langkah angka.\n2. Hitung besar sudutnya:\n$$6 \\times 30^\\circ = 180^\\circ$$\nSudut ini membentuk garis lurus.\n\n**Jawaban:** Sudut terkecil yang dibentuk kedua jarum jam adalah $180^\\circ$ (Opsi C).",
          "visual": {
            "type": "clock-angle",
            "props": {
              "title": "Sudut Jarum Jam Pukul 06.00",
              "caption": "*Amati sudut antara kedua jarum jam pada pukul 06.00",
              "hour": 6,
              "minute": 0,
              "angleLabel": "?°",
              "angleType": "Besar Sudut = ?"
            }
          }
        },
        {
          "id": "sd5-b6-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jumlah seluruh sudut dalam pada sebuah segi empat (seperti persegi atau persegi panjang) adalah...",
          "options": [
            {
              "key": "A",
              "text": "180^\\circ"
            },
            {
              "key": "B",
              "text": "270^\\circ"
            },
            {
              "key": "C",
              "text": "360^\\circ"
            },
            {
              "key": "D",
              "text": "400^\\circ"
            }
          ],
          "correctAnswer": "C",
          "hint": "Bayangkan sebuah segi empat dibagi menjadi dua buah segitiga menggunakan garis diagonal.",
          "bestSolution": "**Konsep:** Jumlah sudut dalam suatu segi-$n$ adalah $(n - 2) \\times 180^\\circ$. Untuk segi empat, jumlah sudut dalamnya dapat pula dilihat dengan membagi segi empat menjadi dua segitiga melalui salah satu diagonalnya.\n\n**Analisis:** Setiap segitiga memiliki jumlah sudut $180^\\circ$. Karena segi empat dapat dibagi menjadi 2 segitiga, total sudut dalamnya adalah:\n$$2 \\times 180^\\circ = 360^\\circ$$\nJadi, jumlah seluruh sudut dalam persegi, persegi panjang, atau segi empat lainnya adalah $360^\\circ$.\n\n**Jawaban:** Jumlah seluruh sudut dalam segi empat adalah $360^\\circ$ (Opsi C)."
        },
        {
          "id": "sd5-b6-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Besar sudut terkecil yang dibentuk oleh kedua jarum jam pada pukul 03.30 adalah...",
          "options": [
            {
              "key": "A",
              "text": "75^\\circ"
            },
            {
              "key": "B",
              "text": "90^\\circ"
            },
            {
              "key": "C",
              "text": "70^\\circ"
            },
            {
              "key": "D",
              "text": "80^\\circ"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan posisi jarum menit di angka 6 dan jarum jam di antara angka 3 dan 4, lalu hitung selisih posisinya.",
          "bestSolution": "**Diketahui:**\n- Waktu pukul 03.30.\n- Jarum menit bergerak $6^\\circ$ per menit dan jarum jam bergerak $0{,}5^\\circ$ per menit.\n\n**Ditanya:** Besar sudut terkecil yang dibentuk kedua jarum jam.\n\n**Langkah Penyelesaian:**\n1. Pada pukul 03.30, jarum menit berada di angka 6, yaitu $30$ menit setelah pukul 03.00:\n$$30 \\times 6^\\circ = 180^\\circ$$\n2. Posisi jarum jam dihitung dari angka 12. Pada pukul 03.00 posisinya $3 \\times 30^\\circ = 90^\\circ$, lalu selama 30 menit jarum jam bergerak $30 \\times 0{,}5^\\circ = 15^\\circ$:\n$$90^\\circ + 15^\\circ = 105^\\circ$$\n3. Selisih kedua posisi jarum merupakan sudut yang dibentuk:\n$$180^\\circ - 105^\\circ = 75^\\circ$$\n\n**Jawaban:** Besar sudut terkecil yang dibentuk kedua jarum jam adalah $75^\\circ$ (Opsi A).",
          "visual": {
            "type": "clock-angle",
            "props": {
              "title": "Sudut Jarum Jam Pukul 03.30",
              "caption": "*Jarum pendek di antara 3 dan 4, jarum panjang di angka 6",
              "hour": 3,
              "minute": 30,
              "angleLabel": "?°",
              "angleType": "Besar Sudut = ?"
            }
          }
        },
        {
          "id": "sd5-b6-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua sudut saling berpelurus (suplemen). Jika sudut pertama besarnya tiga kali sudut kedua, besar sudut pertama adalah...",
          "options": [
            {
              "key": "A",
              "text": "135^\\circ"
            },
            {
              "key": "B",
              "text": "120^\\circ"
            },
            {
              "key": "C",
              "text": "145^\\circ"
            },
            {
              "key": "D",
              "text": "150^\\circ"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan pemisalan aljabar di mana jumlah dua sudut berpelurus adalah $180^\\circ$ dan salah satunya 3 kali sudut lainnya.",
          "bestSolution": "**Diketahui:**\n- Dua sudut saling berpelurus, sehingga jumlahnya $180^\\circ$.\n- Sudut pertama besarnya tiga kali sudut kedua.\n\n**Ditanya:** Besar sudut pertama.\n\n**Langkah Penyelesaian:**\n1. Misalkan besar sudut kedua adalah $x$, maka sudut pertama adalah $3x$. Karena berpelurus:\n$$x + 3x = 180^\\circ$$\n2. Sederhanakan dan selesaikan untuk $x$:\n$$4x = 180^\\circ \\quad \\Rightarrow \\quad x = 45^\\circ$$\n3. Hitung besar sudut pertama:\n$$3x = 3 \\times 45^\\circ = 135^\\circ$$\n\n**Jawaban:** Besar sudut pertama adalah $135^\\circ$ (Opsi A)."
        },
        {
          "id": "sd5-b6-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pada jajar genjang $ABCD$, besar sudut $A = 70^\\circ$. Besar sudut $B$ yang bersebelahan adalah...",
          "options": [
            {
              "key": "A",
              "text": "70^\\circ"
            },
            {
              "key": "B",
              "text": "120^\\circ"
            },
            {
              "key": "C",
              "text": "90^\\circ"
            },
            {
              "key": "D",
              "text": "110^\\circ"
            }
          ],
          "correctAnswer": "D",
          "hint": "Dua sudut bersebelahan pada jajar genjang berjumlah $180^\\circ$.",
          "bestSolution": "**Diketahui:**\n- Jajar genjang $ABCD$ dengan besar sudut $A = 70^\\circ$.\n- Sudut $B$ bersebelahan dengan sudut $A$.\n\n**Ditanya:** Besar sudut $B$.\n\n**Langkah Penyelesaian:**\n1. Pada jajar genjang, dua sudut yang bersebelahan (sepihak) berjumlah $180^\\circ$ karena sisi-sisi yang sejajar:\n$$\\angle A + \\angle B = 180^\\circ$$\n2. Substitusikan $\\angle A = 70^\\circ$, lalu hitung:\n$$\\angle B = 180^\\circ - 70^\\circ = 110^\\circ$$\n\n**Jawaban:** Besar sudut $B$ yang bersebelahan adalah $110^\\circ$ (Opsi D).",
          "visual": {
            "type": "parallelogram",
            "props": {
              "title": "Sudut Bersebelahan Jajar Genjang",
              "caption": "*Sudut A = 70°, sudut-sudut bersebelahan berjumlah 180°",
              "dimA": "Sudut A = 70°",
              "dimT": "",
              "targetBadge": "Sudut B = ?"
            }
          }
        },
        {
          "id": "sd5-b6-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sudut terkecil yang dibentuk oleh jarum jam pada pukul 08.20 adalah...",
          "options": [
            {
              "key": "A",
              "text": "120^\\circ"
            },
            {
              "key": "B",
              "text": "130^\\circ"
            },
            {
              "key": "C",
              "text": "140^\\circ"
            },
            {
              "key": "D",
              "text": "125^\\circ"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung posisi perpindahan jarum jam dan jarum menit dari angka 12, lalu cari selisih besar sudut keduanya.",
          "bestSolution": "**Diketahui:**\n- Waktu pukul 08.20.\n- Jarum menit bergerak $6^\\circ$ per menit dan jarum jam bergerak $0{,}5^\\circ$ per menit.\n\n**Ditanya:** Sudut terkecil yang dibentuk kedua jarum jam.\n\n**Langkah Penyelesaian:**\n1. Posisi jarum menit pada menit ke-20 dari angka 12:\n$$20 \\times 6^\\circ = 120^\\circ$$\n2. Posisi jarum jam pada pukul 08.00 adalah $8 \\times 30^\\circ = 240^\\circ$. Selama 20 menit jarum jam bergerak $20 \\times 0{,}5^\\circ = 10^\\circ$, sehingga posisinya:\n$$240^\\circ + 10^\\circ = 250^\\circ$$\n3. Selisih kedua posisi jarum adalah:\n$$250^\\circ - 120^\\circ = 130^\\circ$$\nKarena $130^\\circ$ kurang dari $180^\\circ$, sudut ini merupakan sudut terkecil.\n\n**Jawaban:** Sudut terkecil yang dibentuk jarum jam pada pukul 08.20 adalah $130^\\circ$ (Opsi B).",
          "visual": {
            "type": "clock-angle",
            "props": {
              "title": "Sudut Jarum Jam Pukul 08.20",
              "caption": "*Sudut terkecil antara jarum jam dan jarum menit",
              "hour": 8,
              "minute": 20,
              "angleLabel": "?°",
              "angleType": "Besar Sudut = ?"
            }
          }
        },
        {
          "id": "sd5-b6-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah segi lima beraturan memiliki 5 sudut yang sama besar. Besar setiap sudut dalam segi lima beraturan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "120^\\circ"
            },
            {
              "key": "B",
              "text": "100^\\circ"
            },
            {
              "key": "C",
              "text": "115^\\circ"
            },
            {
              "key": "D",
              "text": "108^\\circ"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus jumlah sudut segi-$n$ untuk mencari total sudut dalam segi lima, lalu bagi dengan banyak sudutnya.",
          "bestSolution": "**Diketahui:**\n- Segi lima beraturan memiliki 5 sudut dalam yang sama besar.\n- Jumlah sudut dalam segi-$n$ adalah $(n - 2) \\times 180^\\circ$.\n\n**Ditanya:** Besar setiap sudut dalam segi lima beraturan.\n\n**Langkah Penyelesaian:**\n1. Hitung jumlah sudut dalam segi lima dengan $n = 5$:\n$$\\text{Jumlah sudut} = (5 - 2) \\times 180^\\circ = 3 \\times 180^\\circ = 540^\\circ$$\n2. Karena kelima sudutnya sama besar, bagi jumlah tersebut dengan 5:\n$$\\text{Besar satu sudut} = \\frac{540^\\circ}{5} = 108^\\circ$$\n\n**Jawaban:** Besar setiap sudut dalam segi lima beraturan tersebut adalah $108^\\circ$ (Opsi D)."
        }
      ]
    },
    {
      "id": "sd5-bab7-membandingkan-bangun-datar",
      "title": "Bab 7: Membandingkan Ciri-Ciri Bangun Datar",
      "summary": {
        "overview": "Jika kalian mengamati rambu-rambu lalu lintas di jalan raya, kalian akan melihat bentuk belah ketupat kuning untuk peringatan bahaya, persegi panjang biru untuk petunjuk arah jalan, dan segitiga merah untuk rambu peringatan. Mengapa bentuk bangun-bangun datar tersebut tampak berbeda dan memiliki nama yang berlainan? Perbedaannya terletak pada ciri-ciri dan karakteristik geometris yang dimilikinya. Dalam rancangan ubin lantai dan kerajinan anyaman tradisional, kombinasi bentuk geometris ini menciptakan pola ornamen yang indah dan kokoh.\n\nSetiap bangun datar memiliki identitas unik berupa jumlah sisi, kesamaan panjang sisi, besar sudut-sudutnya, kesejajaran garis, serta garis simetri lipat dan putarnya. Persegi dan belah ketupat sama-sama memiliki 4 sisi sama panjang, namun sudut-sudut persegi semuanya siku-siku ($90^\\circ$) sedangkan sudut belah ketupat tidak selalu siku-siku. Mengidentifikasi persamaan dan perbedaan inilah yang dinamakan membandingkan ciri-ciri bangun datar.\n\nBab ini membimbing siswa Kelas 5 menganalisis dan membandingkan sifat-sifat bangun datar segiempat (persegi, persegi panjang, jajar genjang, belah ketupat, layang-layang, trapesium) dan berbagai jenis segitiga, memahami sifat diagonal yang berpotongan tegak lurus, serta menentukan jumlah simetri lipat dan simetri putar pada masing-masing bangun datar.",
        "coreConcepts": [
          "Ciri Khusus Segiempat:\n- Persegi: 4 sisi sama panjang, 4 sudut siku-siku ($90^\\circ$), diagonal berpotongan tegak lurus dan sama panjang.\n- Persegi Panjang: 2 pasang sisi sejajar sama panjang, 4 sudut siku-siku, diagonal sama panjang tetapi tidak tegak lurus.\n- Belah Ketupat: 4 sisi sama panjang, sudut berhadapan sama besar, diagonal berpotongan tegak lurus ($90^\\circ$).\n- Layang-Layang: Memiliki 2 pasang sisi berdampingan sama panjang, diagonal berpotongan tegak lurus, memiliki 1 sumbu simetri.",
          "Simetri Lipat: Jumlah lipatan yang dapat membagi bangun datar menjadi dua bagian yang persis sama besar dan saling menutupi secara sempurna.",
          "Simetri Putar: Jumlah posisi yang membuktikan bangun datar dapat menempati bingkainya kembali dalam satu putaran penuh ($360^\\circ$)."
        ],
        "workedExamples": [
          {
            "title": "Membandingkan Ciri Persegi dan Belah Ketupat",
            "problem": "Sebutkan satu persamaan dan satu perbedaan utama antara bangun datar Persegi dan Belah Ketupat.",
            "solution": "Langkah 1: Tentukan persamaannya:\nKeduanya memiliki **4 sisi yang sama panjang** dan kedua diagonalnya saling berpotongan tegak lurus ($90^\\circ$).\n\nLangkah 2: Tentukan perbedaannya:\nPersegi memiliki **4 sudut siku-siku ($90^\\circ$)**, sedangkan Belah Ketupat memiliki dua pasang sudut berhadapan yang tidak siku-siku (sepasang sudut lancip dan sepasang sudut tumpul)."
          },
          {
            "title": "Menghitung Simetri Lipat dan Putar Persegi Panjang",
            "problem": "Tentukan banyak simetri lipat dan simetri putar yang dimiliki oleh bangun persegi panjang.",
            "solution": "Langkah 1: Simetri Lipat:\nPersegi panjang dapat dilipat secara horizontal dan vertikal saling menutupi sempurna (diagonal tidak bisa). Jadi, memiliki **2 simetri lipat**.\n\nLangkah 2: Simetri Putar:\nDalam satu putaran penuh $360^\\circ$, persegi panjang menempati bingkainya pada putaran $180^\\circ$ dan $360^\\circ$. Jadi, memiliki **2 simetri putar**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Simetri Persegi",
            "formula": "4 \\text{ lipat, } 4 \\text{ putar}"
          },
          {
            "label": "Simetri Persegi Panjang",
            "formula": "2 \\text{ lipat, } 2 \\text{ putar}"
          }
        ],
        "misconceptions": [
          "Mengira garis diagonal persegi panjang merupakan sumbu simetri lipat. Jika persegi panjang dilipat menurut diagonalnya, kedua bagian tidak akan saling menutupi sempurna.",
          "Mengira jajar genjang memiliki simetri lipat, padahal jajar genjang tidak memiliki simetri lipat sama sekali (0 simetri lipat)."
        ],
        "tutorTip": "Ingat: Bangun datar paling sempurna adalah PERSEGI karena memiliki 4 sisi sama panjang, 4 sudut siku-siku, 4 simetri lipat, dan 4 simetri putar!"
      },
      "questions": [
        {
          "id": "sd5-b7-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bangun datar segiempat yang memiliki 4 sisi sama panjang dan 4 sudut siku-siku adalah...",
          "options": [
            {
              "key": "A",
              "text": "Belah ketupat"
            },
            {
              "key": "B",
              "text": "Persegi"
            },
            {
              "key": "C",
              "text": "Persegi panjang"
            },
            {
              "key": "D",
              "text": "Jajar genjang"
            }
          ],
          "correctAnswer": "B",
          "hint": "Ciri khas: 4 sisi sama panjang DAN semua sudutnya $90^\\circ$.",
          "bestSolution": "**Konsep:** Segiempat dikelompokkan berdasarkan panjang sisi dan besar sudutnya. Persegi adalah segiempat yang keempat sisinya sama panjang dan keempat sudutnya siku-siku.\n\n**Analisis:** Ciri 4 sisi sama panjang dimiliki oleh persegi dan belah ketupat, sedangkan ciri 4 sudut siku-siku dimiliki oleh persegi dan persegi panjang. Belah ketupat memiliki 4 sisi sama panjang, tetapi sudutnya tidak harus $90^\\circ$. Persegi panjang memiliki 4 sudut siku-siku, tetapi hanya sisi berhadapan yang sama panjang. Jajar genjang memiliki sisi berhadapan sama panjang dan sudutnya tidak siku-siku. Bangun yang memenuhi kedua ciri sekaligus adalah persegi.\n\n**Jawaban:** Persegi (Opsi B).",
          "visual": {
            "type": "square",
            "props": {
              "title": "Bangun Datar Apakah Ini?",
              "caption": "*Semua sisi sama panjang dan semua sudut 90°",
              "dimA": "sisi s",
              "targetBadge": "4 Sisi Sama"
            }
          }
        },
        {
          "id": "sd5-b7-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Banyaknya simetri lipat yang dimiliki oleh bangun persegi panjang adalah...",
          "options": [
            {
              "key": "A",
              "text": "4"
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
          "correctAnswer": "D",
          "hint": "Persegi panjang hanya bisa dilipat tegak dan mendatar, diagonalnya tidak menghasilkan lipatan yang saling menutup.",
          "bestSolution": "**Konsep:** Simetri lipat adalah banyaknya cara bangun dilipat sepanjang sebuah garis sehingga kedua bagian saling menutupi. Garis lipatan tersebut disebut sumbu simetri.\n\n**Analisis:** Persegi panjang memiliki dua sumbu simetri, yaitu garis yang menghubungkan titik tengah sisi atas dengan titik tengah sisi bawah (lipatan tegak) dan garis yang menghubungkan titik tengah sisi kiri dengan titik tengah sisi kanan (lipatan mendatar). Melipat sepanjang diagonal tidak menghasilkan dua bagian yang saling menutupi karena sisi panjang dan sisi lebar tidak berimpit. Jadi banyak simetri lipat persegi panjang adalah 2.\n\n**Jawaban:** 2 simetri lipat (Opsi D).",
          "visual": {
            "type": "rectangle",
            "props": {
              "title": "Simetri Lipat Persegi Panjang",
              "caption": "*Amati kemungkinan garis lipatan simetri pada bangun persegi panjang",
              "dimA": "panjang",
              "dimB": "lebar",
              "targetBadge": "Simetri Lipat = ?"
            }
          }
        },
        {
          "id": "sd5-b7-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Ciri-ciri suatu bangun datar: memiliki dua pasang sisi berdampingan sama panjang, kedua diagonalnya berpotongan tegak lurus, dan memiliki tepat 1 sumbu simetri lipat. Bangun datar yang dimaksud adalah...",
          "options": [
            {
              "key": "A",
              "text": "Belah ketupat"
            },
            {
              "key": "B",
              "text": "Jajar genjang"
            },
            {
              "key": "C",
              "text": "Trapesium sama kaki"
            },
            {
              "key": "D",
              "text": "Layang-layang"
            }
          ],
          "correctAnswer": "D",
          "hint": "Bentuk seperti mainan layangan di udara dengan 1 sumbu simetri.",
          "bestSolution": "**Konsep:** Layang-layang adalah segiempat dengan dua pasang sisi berdampingan yang sama panjang, kedua diagonal berpotongan tegak lurus, dan memiliki tepat satu sumbu simetri lipat.\n\n**Analisis:** Ciri dua pasang sisi berdampingan sama panjang cocok dengan layang-layang. Diagonal layang-layang saling tegak lurus, dan hanya diagonal terpanjang yang menjadi sumbu simetri sehingga simetri lipatnya tepat 1. Belah ketupat juga memiliki sisi berdampingan sama panjang, tetapi semua sisinya sama panjang dan simetri lipatnya 2. Jajar genjang tidak memiliki simetri lipat dan diagonalnya tidak tegak lurus. Trapesium sama kaki memiliki 1 simetri lipat, tetapi diagonalnya tidak berpotongan tegak lurus. Jadi bangun yang dimaksud adalah layang-layang.\n\n**Jawaban:** Layang-layang (Opsi D).",
          "visual": {
            "type": "kite",
            "props": {
              "title": "Bangun Datar Apakah Ini?",
              "caption": "*Dua pasang sisi sama panjang dan kedua diagonal saling tegak lurus",
              "dimA": "diagonal 1",
              "dimB": "diagonal 2",
              "targetBadge": "1 Sumbu Simetri"
            }
          }
        },
        {
          "id": "sd5-b7-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pernyataan berikut mengenai sifat jajar genjang yang benar adalah...",
          "options": [
            {
              "key": "A",
              "text": "Memiliki 2 simetri lipat dan 2 simetri putar"
            },
            {
              "key": "B",
              "text": "Memiliki 4 simetri putar"
            },
            {
              "key": "C",
              "text": "Memiliki 2 simetri putar dan 0 simetri lipat"
            },
            {
              "key": "D",
              "text": "Kedua diagonalnya berpotongan tegak lurus"
            }
          ],
          "correctAnswer": "C",
          "hint": "Jajar genjang tidak bisa dilipat saling menutupi, tetapi dapat menempati bingkainya pada putaran $180^\\circ$ dan $360^\\circ$.",
          "bestSolution": "**Konsep:** Simetri putar adalah banyaknya posisi bangun menempati bingkainya kembali setelah diputar kurang dari $360^\\circ$. Jajar genjang umum memiliki simetri putar tingkat 2 dan tidak memiliki simetri lipat.\n\n**Analisis:** Jajar genjang dapat menempati bingkainya kembali saat diputar $180^\\circ$ dan $360^\\circ$, sehingga memiliki 2 simetri putar. Jika dilipat sepanjang garis apa pun, termasuk diagonalnya, kedua bagian tidak saling menutupi sehingga simetri lipatnya 0. Diagonal jajar genjang umum berpotongan di titik tengah, tetapi tidak tegak lurus. Jadi pernyataan yang benar adalah jajar genjang memiliki 2 simetri putar dan 0 simetri lipat.\n\n**Jawaban:** Memiliki 2 simetri putar dan 0 simetri lipat (Opsi C).",
          "visual": {
            "type": "parallelogram",
            "props": {
              "title": "Sifat-Sifat Jajar Genjang",
              "caption": "*Amati sisi-sisi dan sudut-sudut jajar genjang",
              "dimA": "sisi alas",
              "dimT": "tinggi",
              "targetBadge": "Sifat = ?"
            }
          }
        },
        {
          "id": "sd5-b7-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Banyak simetri lipat yang dimiliki oleh bangun persegi adalah...",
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
              "text": "8"
            }
          ],
          "correctAnswer": "B",
          "hint": "Persegi memiliki 4 sumbu simetri lipat.",
          "bestSolution": "**Konsep:** Simetri lipat suatu bangun sama dengan banyaknya sumbu simetri yang membagi bangun menjadi dua bagian yang saling menutupi.\n\n**Analisis:** Persegi memiliki empat sumbu simetri, yaitu dua garis yang melalui titik tengah sisi-sisi yang berhadapan (mendatar dan tegak) serta dua garis diagonal yang menghubungkan titik sudut berhadapan. Setiap lipatan pada keempat garis tersebut menghasilkan dua bagian yang berimpit. Jadi persegi memiliki 4 simetri lipat.\n\n**Jawaban:** 4 simetri lipat (Opsi B).",
          "visual": {
            "type": "square",
            "props": {
              "title": "Sumbu Simetri Lipat Persegi",
              "caption": "*Amati kemungkinan sumbu simetri lipat pada bangun persegi",
              "dimA": "sisi s",
              "targetBadge": "Simetri Lipat = ?"
            }
          }
        },
        {
          "id": "sd5-b7-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bangun datar yang memiliki 2 simetri lipat dan 2 simetri putar adalah...",
          "options": [
            {
              "key": "A",
              "text": "Persegi panjang"
            },
            {
              "key": "B",
              "text": "Segitiga sama sisi"
            },
            {
              "key": "C",
              "text": "Trapesium sama kaki"
            },
            {
              "key": "D",
              "text": "Layang-layang"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ingat kembali jumlah simetri lipat dan simetri putar dari berbagai bangun datar segiempat khusus.",
          "bestSolution": "**Konsep:** Setiap bangun datar memiliki ciri khas jumlah simetri lipat dan simetri putar. Persegi panjang memiliki 2 simetri lipat dan 2 simetri putar.\n\n**Analisis:** Persegi panjang dapat dilipat saling menutupi pada garis mendatar dan garis tegak melalui titik tengahnya (2 simetri lipat), serta dapat menempati bingkainya kembali setelah diputar $180^\\circ$ dan $360^\\circ$ (2 simetri putar). Sebagai pembanding, segitiga sama sisi memiliki 3 simetri lipat dan 3 simetri putar, trapesium sama kaki hanya memiliki 1 simetri lipat, sedangkan layang-layang juga hanya memiliki 1 simetri lipat. Bangun yang sesuai adalah persegi panjang.\n\n**Jawaban:** Persegi panjang (Opsi A)."
        },
        {
          "id": "sd5-b7-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Banyak simetri putar yang dimiliki oleh bangun belah ketupat adalah...",
          "options": [
            {
              "key": "A",
              "text": "4"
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
              "text": "3"
            }
          ],
          "correctAnswer": "C",
          "hint": "Belah ketupat memiliki 2 simetri putar tingkat dua.",
          "bestSolution": "**Konsep:** Simetri putar adalah banyaknya posisi berbeda yang ditempati bangun ketika diputar sampai $360^\\circ$ dan tepat menutupi bingkai semula. Belah ketupat memiliki simetri putar tingkat dua.\n\n**Analisis:** Belah ketupat memiliki dua diagonal yang saling tegak lurus dan saling membagi dua sama panjang. Jika diputar $180^\\circ$ terhadap titik potong diagonalnya, belah ketupat menempati bingkainya kembali, dan putaran $360^\\circ$ kembali ke posisi awal. Pada putaran $90^\\circ$ atau $270^\\circ$ bangun tidak menempati bingkainya. Jadi belah ketupat memiliki 2 simetri putar.\n\n**Jawaban:** 2 simetri putar (Opsi C)."
        },
        {
          "id": "sd5-b7-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bangun datar segiempat yang kedua diagonalnya sama panjang dan saling membagi dua sama panjang, tetapi tidak berpotongan tegak lurus adalah...",
          "options": [
            {
              "key": "A",
              "text": "Belah ketupat"
            },
            {
              "key": "B",
              "text": "Layang-layang"
            },
            {
              "key": "C",
              "text": "Trapesium"
            },
            {
              "key": "D",
              "text": "Persegi panjang"
            }
          ],
          "correctAnswer": "D",
          "hint": "Diagonal belah ketupat dan layang-layang berpotongan tegak lurus. Segiempat mana yang diagonalnya sama panjang tetapi tidak tegak lurus?",
          "bestSolution": "**Konsep:** Sifat diagonal membedakan jenis-jenis segiempat: ada yang sama panjang, ada yang tegak lurus, dan ada yang saling membagi dua.\n\n**Analisis:** Persegi panjang memiliki dua diagonal yang sama panjang dan saling membagi dua sama panjang di titik tengah, tetapi kedua diagonal tersebut tidak berpotongan tegak lurus (kecuali pada persegi). Belah ketupat memiliki diagonal yang saling tegak lurus dan membagi dua sama panjang, tetapi tidak sama panjang. Layang-layang memiliki diagonal yang saling tegak lurus, tetapi hanya satu diagonal yang membagi dua diagonal lainnya dan panjangnya tidak sama. Trapesium umumnya memiliki diagonal yang tidak sama panjang dan tidak saling membagi dua. Jadi bangun yang dimaksud adalah persegi panjang.\n\n**Jawaban:** Persegi panjang (Opsi D)."
        },
        {
          "id": "sd5-b7-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bangun datar yang memiliki satu pasang sisi sejajar tetapi panjangnya tidak sama dinamakan...",
          "options": [
            {
              "key": "A",
              "text": "Trapesium"
            },
            {
              "key": "B",
              "text": "Jajar genjang"
            },
            {
              "key": "C",
              "text": "Layang-layang"
            },
            {
              "key": "D",
              "text": "Belah ketupat"
            }
          ],
          "correctAnswer": "A",
          "hint": "Perhatikan sifat sisi-sisi pada bangun segi empat, khususnya definisi bangun yang hanya memiliki satu pasang sisi sejajar.",
          "bestSolution": "**Konsep:** Trapesium adalah segiempat yang memiliki tepat satu pasang sisi sejajar. Pada trapesium umum, sepasang sisi sejajar tersebut panjangnya tidak sama.\n\n**Analisis:** Jajar genjang dan belah ketupat masing-masing memiliki dua pasang sisi sejajar, sehingga tidak sesuai dengan ciri satu pasang sisi sejajar. Layang-layang tidak memiliki sisi yang sejajar. Hanya trapesium yang memiliki tepat satu pasang sisi sejajar dengan panjang yang tidak sama. Jadi bangun yang dimaksud adalah trapesium.\n\n**Jawaban:** Trapesium (Opsi A)."
        },
        {
          "id": "sd5-b7-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jumlah simetri lipat pada segitiga sama sisi adalah...",
          "options": [
            {
              "key": "A",
              "text": "3"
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
              "text": "0"
            }
          ],
          "correctAnswer": "A",
          "hint": "Segitiga sama sisi memiliki 3 sumbu simetri lipat.",
          "bestSolution": "**Konsep:** Segitiga sama sisi memiliki tiga sisi sama panjang dan tiga sudut sama besar, masing-masing $60^\\circ$.\n\n**Analisis:** Setiap garis yang ditarik dari satu titik sudut ke titik tengah sisi di hadapannya membagi segitiga sama sisi menjadi dua bagian yang saling menutupi. Karena ada tiga titik sudut, terdapat tiga sumbu simetri lipat. Ketiga sumbu tersebut juga merupakan sumbu simetri putar tingkat tiga. Jadi banyak simetri lipat segitiga sama sisi adalah 3.\n\n**Jawaban:** 3 simetri lipat (Opsi A).",
          "visual": {
            "type": "triangle",
            "props": {
              "title": "Simetri Lipat Segitiga Sama Sisi",
              "caption": "*Amati garis lipatan simetri dari setiap titik sudut segitiga sama sisi",
              "type": "equilateral",
              "baseLabel": "sisi",
              "heightLabel": "",
              "targetBadge": "Simetri Lipat = ?"
            }
          }
        },
        {
          "id": "sd5-b7-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bangun layang-layang memiliki simetri lipat sebanyak...",
          "options": [
            {
              "key": "A",
              "text": "2"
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
              "text": "4"
            }
          ],
          "correctAnswer": "C",
          "hint": "Layang-layang memiliki 1 sumbu simetri lipat di sepanjang diagonal terpanjangnya.",
          "bestSolution": "**Konsep:** Layang-layang memiliki dua pasang sisi berdampingan yang sama panjang dan satu sumbu simetri lipat.\n\n**Analisis:** Sumbu simetri layang-layang adalah diagonal terpanjang yang menghubungkan kedua titik sudut tempat sisi-sisi sama panjang bertemu. Jika dilipat sepanjang diagonal tersebut, kedua belahan sisi yang sama panjang saling menutupi. Diagonal lainnya tidak menjadi sumbu simetri karena lipatannya tidak saling menutupi. Dengan demikian, layang-layang memiliki 1 simetri lipat.\n\n**Jawaban:** 1 simetri lipat (Opsi C)."
        },
        {
          "id": "sd5-b7-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bangun datar yang memiliki simetri lipat dan simetri putar tak terhingga adalah...",
          "options": [
            {
              "key": "A",
              "text": "Persegi"
            },
            {
              "key": "B",
              "text": "Segi delapan"
            },
            {
              "key": "C",
              "text": "Oval"
            },
            {
              "key": "D",
              "text": "Lingkaran"
            }
          ],
          "correctAnswer": "D",
          "hint": "Pikirkan bangun lengkung yang dapat dilipat atau diputar pada sudut berapapun dan tetap menutupi bentuk aslinya.",
          "bestSolution": "**Konsep:** Lingkaran adalah bangun datar yang semua titik pada tepinya berjarak sama dari titik pusat. Karena simetris ke segala arah melalui pusat, lingkaran memiliki simetri lipat dan simetri putar tak terhingga.\n\n**Analisis:** Setiap garis lurus yang melalui titik pusat lingkaran dapat menjadi sumbu simetri lipat, dan banyaknya garis seperti itu tak terhingga. Selain itu, lingkaran menempati bingkainya kembali jika diputar dengan sudut berapa pun terhadap pusatnya, sehingga simetri putarnya juga tak terhingga. Persegi dan segi delapan beraturan masing-masing hanya memiliki 4 dan 8 simetri lipat, sedangkan oval (elips) memiliki 2 simetri lipat. Jadi jawabannya adalah lingkaran.\n\n**Jawaban:** Lingkaran (Opsi D)."
        },
        {
          "id": "sd5-b7-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Persamaan antara persegi dan belah ketupat adalah...",
          "options": [
            {
              "key": "A",
              "text": "Semua sudutnya siku-siku"
            },
            {
              "key": "B",
              "text": "Kedua diagonalnya sama panjang"
            },
            {
              "key": "C",
              "text": "Semua sisinya sama panjang"
            },
            {
              "key": "D",
              "text": "Memiliki 4 simetri lipat"
            }
          ],
          "correctAnswer": "C",
          "hint": "Keduanya memiliki 4 sisi yang sama panjang.",
          "bestSolution": "**Konsep:** Persegi dan belah ketupat sama-sama merupakan segiempat yang keempat sisinya sama panjang.\n\n**Analisis:** Persegi memiliki 4 sisi sama panjang, 4 sudut siku-siku, kedua diagonal sama panjang, dan 4 simetri lipat. Belah ketupat memiliki 4 sisi sama panjang, tetapi sudutnya tidak harus siku-siku, kedua diagonalnya tidak sama panjang, dan simetri lipatnya 2. Persamaan yang dimiliki keduanya adalah semua sisinya sama panjang. Sifat sudut siku-siku, diagonal sama panjang, dan 4 simetri lipat hanya dimiliki persegi, bukan belah ketupat.\n\n**Jawaban:** Semua sisinya sama panjang (Opsi C)."
        },
        {
          "id": "sd5-b7-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bangun jajar genjang memiliki simetri lipat sebanyak...",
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
              "text": "4"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jajar genjang umum tidak memiliki sumbu simetri lipat (0 simetri lipat).",
          "bestSolution": "**Konsep:** Simetri lipat dimiliki bangun yang dapat dilipat menjadi dua bagian yang saling menutupi. Jajar genjang umum tidak memiliki sumbu simetri lipat.\n\n**Analisis:** Jika jajar genjang dilipat sepanjang garis mendatar, tegak, atau diagonalnya, kedua bagian tidak saling menutupi karena sisi miringnya miring ke satu arah dan sudut-sudutnya tidak dapat berimpit. Jajar genjang memang memiliki 2 simetri putar, tetapi simetri lipatnya tidak ada. Jadi banyak simetri lipat jajar genjang adalah 0.\n\n**Jawaban:** 0 simetri lipat (Opsi B)."
        },
        {
          "id": "sd5-b7-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Perbedaan antara persegi panjang dan jajar genjang terletak pada...",
          "options": [
            {
              "key": "A",
              "text": "Besar sudut-sudutnya"
            },
            {
              "key": "B",
              "text": "Jumlah sisinya"
            },
            {
              "key": "C",
              "text": "Banyak pasangan sisi sejajar"
            },
            {
              "key": "D",
              "text": "Kelilingnya"
            }
          ],
          "correctAnswer": "A",
          "hint": "Persegi panjang memiliki sudut siku-siku ($90^\\circ$), sedangkan jajar genjang sudutnya tidak siku-siku.",
          "bestSolution": "**Konsep:** Persegi panjang dan jajar genjang sama-sama segiempat dengan dua pasang sisi sejajar dan sisi berhadapan sama panjang. Perbedaannya terletak pada besar sudutnya.\n\n**Analisis:** Persegi panjang memiliki keempat sudut siku-siku ($90^\\circ$). Jajar genjang memiliki dua sudut lancip dan dua sudut tumpul yang besarnya tidak $90^\\circ$ (kecuali jika berbentuk persegi panjang). Keduanya sama-sama memiliki 4 sisi dan 2 pasang sisi sejajar, sehingga jumlah sisi dan banyak pasangan sisi sejajar bukan pembedanya. Keliling bergantung pada panjang sisi, bukan ciri tetap. Jadi perbedaannya terletak pada besar sudut-sudutnya.\n\n**Jawaban:** Besar sudut-sudutnya (Opsi A)."
        },
        {
          "id": "sd5-b7-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah segi delapan beraturan memiliki simetri putar sebanyak...",
          "options": [
            {
              "key": "A",
              "text": "8"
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
              "text": "16"
            }
          ],
          "correctAnswer": "A",
          "hint": "Segi-$n$ beraturan memiliki $n$ simetri putar.",
          "bestSolution": "**Diketahui:** Segi delapan beraturan dengan banyak sisi $n = 8$.\n\n**Ditanya:** Banyak simetri putar segi delapan beraturan.\n\n**Langkah Penyelesaian:**\n1. Segi-$n$ beraturan memiliki simetri putar sebanyak $n$, karena setiap kali diputar sejauh $\\frac{360^\\circ}{n}$ bangun menempati bingkainya kembali.\n2. Untuk segi delapan beraturan, besar satu langkah putaran adalah:\n$$\\frac{360^\\circ}{8} = 45^\\circ$$\n3. Putaran $45^\\circ, 90^\\circ, 135^\\circ, \\ldots, 360^\\circ$ menghasilkan 8 posisi yang menempati bingkai semula.\n\n**Jawaban:** 8 simetri putar (Opsi A)."
        },
        {
          "id": "sd5-b7-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua bangun datar yang selalu sebangun tanpa bergantung pada ukuran sisinya adalah...",
          "options": [
            {
              "key": "A",
              "text": "Dua persegi panjang"
            },
            {
              "key": "B",
              "text": "Dua lingkaran"
            },
            {
              "key": "C",
              "text": "Dua segitiga sama kaki"
            },
            {
              "key": "D",
              "text": "Dua belah ketupat"
            }
          ],
          "correctAnswer": "B",
          "hint": "Semua lingkaran memiliki perbandingan bentuk yang identik (konstan $\\pi$).",
          "bestSolution": "**Konsep:** Dua bangun disebut sebangun jika bentuknya sama dan perbandingan sisi-sisi yang bersesuaian tetap, tanpa harus sama ukurannya. Semua lingkaran memiliki bentuk yang sama sehingga selalu sebangun.\n\n**Analisis:** Pada lingkaran, bentuk sepenuhnya ditentukan oleh rasio keliling terhadap diameter, yaitu $\\pi$, sehingga dua lingkaran berapa pun ukurannya selalu memiliki bentuk yang sama dan sebangun. Dua persegi panjang belum tentu sebangun karena perbandingan panjang dan lebarnya bisa berbeda. Dua segitiga sama kaki belum tentu sebangun karena besar sudut puncaknya bisa berbeda. Dua belah ketupat juga belum tentu sebangun karena besar sudutnya bisa berbeda. Jadi jawabannya adalah dua lingkaran.\n\n**Jawaban:** Dua lingkaran (Opsi B)."
        },
        {
          "id": "sd5-b7-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Suatu segi empat memiliki sifat: kedua diagonalnya saling tegak lurus, membagi dua sama panjang, dan sama panjang. Bangun tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "Belah ketupat"
            },
            {
              "key": "B",
              "text": "Persegi panjang"
            },
            {
              "key": "C",
              "text": "Persegi"
            },
            {
              "key": "D",
              "text": "Layang-layang"
            }
          ],
          "correctAnswer": "C",
          "hint": "Perhatikan gabungan sifat diagonal: saling tegak lurus, membagi dua sama panjang, dan sama panjang.",
          "bestSolution": "**Konsep:** Sifat-sifat diagonal dapat menentukan jenis segiempat: belah ketupat memiliki diagonal tegak lurus yang saling membagi dua sama panjang, sedangkan persegi memiliki diagonal yang sama panjang, tegak lurus, dan saling membagi dua.\n\n**Analisis:** Dua diagonal yang saling tegak lurus dan saling membagi dua sama panjang merupakan ciri belah ketupat. Jika ditambah syarat kedua diagonal sama panjang, belah ketupat tersebut menjadi persegi. Belah ketupat biasa diagonalnya tidak sama panjang; persegi panjang diagonalnya sama panjang dan membagi dua, tetapi tidak tegak lurus; layang-layang diagonalnya tegak lurus tetapi hanya satu diagonal yang membagi dua diagonal lainnya dan panjangnya tidak sama. Jadi bangun yang dimaksud adalah persegi.\n\n**Jawaban:** Persegi (Opsi C)."
        },
        {
          "id": "sd5-b7-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Banyak diagonal yang dapat ditarik pada bangun segi enam adalah...",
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
              "text": "9"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus banyak diagonal pada segi-$n$, yaitu $D = \\frac{n(n - 3)}{2}$ dengan $n$ banyak sisi.",
          "bestSolution": "**Diketahui:** Bangun segi enam, banyak sisi $n = 6$.\n\n**Ditanya:** Banyak diagonal yang dapat ditarik.\n\n**Langkah Penyelesaian:**\n1. Dari setiap titik sudut segi-$n$, dapat ditarik diagonal ke titik sudut lain yang tidak berdekatan, yaitu sebanyak $n - 3$.\n2. Karena setiap diagonal dihitung dua kali (dari kedua ujungnya), banyak diagonal dirumuskan:\n$$D = \\frac{n(n - 3)}{2}$$\n3. Substitusi $n = 6$:\n$$D = \\frac{6(6 - 3)}{2} = \\frac{6 \\times 3}{2} = \\frac{18}{2} = 9$$\n\n**Jawaban:** 9 diagonal (Opsi D)."
        },
        {
          "id": "sd5-b7-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Bangun datar yang dibentuk oleh dua pasang sisi sama panjang, tetapi tidak sejajar, serta memiliki sepasang sudut berhadapan sama besar adalah...",
          "options": [
            {
              "key": "A",
              "text": "Jajar genjang"
            },
            {
              "key": "B",
              "text": "Layang-layang"
            },
            {
              "key": "C",
              "text": "Trapesium sama kaki"
            },
            {
              "key": "D",
              "text": "Belah ketupat"
            }
          ],
          "correctAnswer": "B",
          "hint": "Perhatikan ciri bangun datar dengan dua pasang sisi sama panjang yang bersebelahan dan sepasang sudut berhadapan yang sama besar.",
          "bestSolution": "**Konsep:** Layang-layang adalah segiempat yang memiliki dua pasang sisi berdampingan sama panjang, tidak memiliki sisi yang sejajar, dan memiliki sepasang sudut berhadapan yang sama besar.\n\n**Analisis:** Dua pasang sisi sama panjang yang letaknya berdampingan (bukan berhadapan) dan tidak sejajar merupakan ciri layang-layang. Sepasang sudut berhadapan yang sama besar terletak di antara sisi-sisi yang tidak sama panjang. Jajar genjang memiliki dua pasang sisi sejajar dan kedua pasang sudut berhadapan sama besar. Trapesium sama kaki memiliki sepasang sisi sejajar. Belah ketupat memiliki semua sisi sama panjang dan sisi berhadapan sejajar. Jadi bangun yang dimaksud adalah layang-layang.\n\n**Jawaban:** Layang-layang (Opsi B)."
        }
      ]
    },
    {
      "id": "sd5-bab8-data",
      "title": "Bab 8: Data",
      "summary": {
        "overview": "Pernahkah wali kelas kalian melakukan pemilihan ketua kelas dengan menuliskan nama-nama calon di papan tulis lalu membubuhkan garis-garis coretan (turus) setiap kali ada siswa yang mengangkat tangan memilih? Proses menghitung suara tersebut adalah contoh paling sederhana dari kegiatan Pengumpulan dan Pencatatan Data. Hal serupa juga dilakukan oleh panitia lomba 17 Agustus saat merekapitulasi perolehan poin dari setiap rukun tetangga.\n\nDi era digital modern saat ini, data ada di mana-mana. Dokter mencatat berat badan balita di posyandu, BMKG mencatat curah hujan harian, dan pengelola perpustakaan mencatat buku cerita yang paling laris dipinjam oleh siswa. Agar data mentah yang banyak tersebut mudah dibaca dan dipahami oleh orang lain, data harus disusun ke dalam Tabel Frekuensi dan disajikan ke dalam Diagram Batang atau Piktogram (diagram gambar).\n\nBab ini membimbing siswa Kelas 5 mengumpulkan data sederhana di lingkungan kelas, mengorganisasikan data ke dalam tabel frekuensi menggunakan turus (tally), menyajikan data dalam bentuk Diagram Gambar (Piktogram) dan Diagram Batang tunggal yang rapi, membaca informasi penting seperti data terbanyak, data paling sedikit, dan selisih nilai antarkategori, serta membandingkan kemungkinan suatu kejadian dalam percobaan acak sederhana.",
        "coreConcepts": [
          "Pengumpulan & Pencatatan Data: Dilakukan melalui pencatatan langsung, wawancara, atau lembar isian (angket). Data mentah dihitung menggunakan turus (kelompok 5 garis: empat tegak satu miring).",
          "Tabel Distribusi Frekuensi: Menyajikan data dalam bentuk kolom kategori dan angka frekuensi (banyaknya data) sehingga mudah dibaca secara ringkas.",
          "Piktogram (Diagram Gambar): Diagram yang menyajikan data menggunakan simbol atau gambar tertentu, di mana setiap satu gambar mewakili sejumlah kuantitas tertentu (misal: 1 gambar buku mewakili 10 buah buku).",
          "Diagram Batang: Menyajikan data menggunakan batang-batang persegi panjang dengan tinggi sesuai frekuensi masing-masing kategori.",
          "Membaca & Menginterpretasikan Data: Mengidentifikasi kategori dengan data terbanyak dan paling sedikit, mengurutkan data, menghitung selisih antardua kategori, dan menjumlahkan total seluruh data.",
          "Kemungkinan Kejadian: Dalam percobaan acak (misalnya mengambil kelereng tanpa melihat), kejadian yang didukung oleh lebih banyak benda atau hasil lebih mungkin terjadi. Contoh: dari 9 kelereng merah dan 3 kelereng biru, kelereng merah lebih mungkin terambil."
        ],
        "workedExamples": [
          {
            "title": "Membaca Piktogram Peminjaman Buku",
            "problem": "Sebuah piktogram perpustakaan menunjukkan bahwa 1 gambar buku mewakili 5 eksemplar buku cerita yang dipinjam. Jika pada hari Rabu terdapat 6 gambar buku, berapa banyak buku cerita yang dipinjam pada hari Rabu?",
            "solution": "Langkah 1: Identifikasi nilai per 1 gambar simbol:\n$$1\\text{ gambar} = 5\\text{ buku}$$\n\nLangkah 2: Kalikan dengan banyak gambar pada hari Rabu:\n$$\\text{Total buku} = 6 \\times 5 = 30\\text{ buku}$$\nJadi, banyak buku yang dipinjam pada hari Rabu adalah **30 buku**."
          },
          {
            "title": "Menghitung Selisih Nilai pada Diagram Batang",
            "problem": "Dari diagram batang hasil panen buah apel: Desa Makmur memanen 45 ton apel dan Desa Sejahtera memanen 30 ton apel. Berapakah selisih hasil panen apel antara kedua desa tersebut?",
            "solution": "Langkah 1: Ambil data hasil panen masing-masing desa:\n- Desa Makmur: 45 ton\n- Desa Sejahtera: 30 ton\n\nLangkah 2: Kurangkan nilai terbesar dengan nilai terkecil:\n$$\\text{Selisih} = 45 - 30 = 15\\text{ ton}$$\nSelisih hasil panen apel kedua desa adalah **15 ton**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Konversi Piktogram",
            "formula": "\\text{Total Data} = \\text{Banyak Simbol} \\times \\text{Nilai Per Simbol}"
          },
          {
            "label": "Selisih Data",
            "formula": "\\text{Selisih} = \\text{Nilai Terbanyak} - \\text{Nilai Terkecil}"
          }
        ],
        "misconceptions": [
          "Lupa mengalikan jumlah simbol gambar pada piktogram dengan nilai perwakilan simbolnya.",
          "Salah membaca skala sumbu tegak pada diagram batang (misalnya setiap garis mewakili kelipatan 5 atau 10, bukan kelipatan 1)."
        ],
        "tutorTip": "Selalu perhatikan 'Keterangan Kunci' di bagian bawah diagram piktogram untuk mengetahui satu gambar mewakili berapa buah benda!"
      },
      "questions": [
        {
          "id": "sd5-b8-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Pada sebuah piktogram, 1 gambar mobil mewakili 10 unit mobil sesungguhnya. Jika sebuah dealer memiliki 5 gambar mobil, banyak mobil yang dimiliki dealer tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "50 unit"
            },
            {
              "key": "B",
              "text": "5 unit"
            },
            {
              "key": "C",
              "text": "15 unit"
            },
            {
              "key": "D",
              "text": "500 unit"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kalikan jumlah gambar mobil dengan nilai per gambar: $5 \\times 10$.",
          "bestSolution": "**Diketahui:**\n- Nilai 1 gambar mobil pada piktogram = 10 unit mobil.\n- Banyak gambar mobil pada diagram = 5 gambar.\n\n**Ditanya:** Banyak mobil yang dimiliki dealer.\n\n**Langkah Penyelesaian:**\n1. Pada piktogram, banyak data sesungguhnya diperoleh dengan mengalikan banyak simbol dengan nilai yang diwakili satu simbol:\n$$\\text{Banyak mobil} = \\text{banyak gambar} \\times \\text{nilai per gambar}$$\n2. Substitusi angka yang diketahui:\n$$5 \\times 10 = 50\\text{ unit}$$\n3. Jadi 5 gambar mobil mewakili 50 unit mobil sesungguhnya.\n\n**Jawaban:** 50 unit (Opsi A).",
          "visual": {
            "type": "pictogram",
            "props": {
              "title": "Piktogram Penjualan Mobil",
              "caption": "*1 simbol mobil mewakili 10 unit kendaraan",
              "rows": [
                {
                  "label": "Januari",
                  "count": 3
                },
                {
                  "label": "Februari",
                  "count": 5
                },
                {
                  "label": "Maret",
                  "count": 4
                }
              ],
              "symbol": "🚗",
              "unitLabel": "1 🚗 = 10 unit mobil"
            }
          }
        },
        {
          "id": "sd5-b8-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Hasil pencatatan turus warna kesukaan siswa kelas 5: merah 6 siswa, biru 9 siswa, hijau 4 siswa, dan kuning 7 siswa. Banyak siswa yang menyukai warna biru atau kuning adalah...",
          "options": [
            {
              "key": "A",
              "text": "13 siswa"
            },
            {
              "key": "B",
              "text": "16 siswa"
            },
            {
              "key": "C",
              "text": "15 siswa"
            },
            {
              "key": "D",
              "text": "11 siswa"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jumlahkan banyak siswa penyuka biru dan penyuka kuning.",
          "bestSolution": "**Diketahui:**\n- Warna merah = 6 siswa.\n- Warna biru = 9 siswa.\n- Warna hijau = 4 siswa.\n- Warna kuning = 7 siswa.\n\n**Ditanya:** Banyak siswa yang menyukai warna biru atau kuning.\n\n**Langkah Penyelesaian:**\n1. Setiap siswa memilih satu warna kesukaan, sehingga penyuka biru dan penyuka kuning adalah dua kelompok yang tidak beririsan. Banyak siswa yang menyukai salah satunya diperoleh dengan menjumlahkan keduanya:\n$$\\text{Banyak siswa} = \\text{penyuka biru} + \\text{penyuka kuning}$$\n2. Substitusi data:\n$$9 + 7 = 16\\text{ siswa}$$\n\n**Jawaban:** 16 siswa (Opsi B)."
        },
        {
          "id": "sd5-b8-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dalam diagram batang jumlah ekstrakurikuler: Pramuka diikuti 40 siswa, Futsal 35 siswa, Paduan Suara 25 siswa, dan Seni Tari 20 siswa. Selisih jumlah siswa yang mengikuti Pramuka dan Seni Tari adalah...",
          "options": [
            {
              "key": "A",
              "text": "15 siswa"
            },
            {
              "key": "B",
              "text": "10 siswa"
            },
            {
              "key": "C",
              "text": "20 siswa"
            },
            {
              "key": "D",
              "text": "25 siswa"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kurangkan jumlah peserta Pramuka (40) dengan Seni Tari (20).",
          "bestSolution": "**Diketahui:**\n- Ekstrakurikuler Pramuka = 40 siswa.\n- Ekstrakurikuler Futsal = 35 siswa.\n- Ekstrakurikuler Paduan Suara = 25 siswa.\n- Ekstrakurikuler Seni Tari = 20 siswa.\n\n**Ditanya:** Selisih jumlah siswa Pramuka dan Seni Tari.\n\n**Langkah Penyelesaian:**\n1. Selisih dua data diperoleh dengan mengurangkan nilai yang lebih besar dengan nilai yang lebih kecil:\n$$\\text{Selisih} = \\text{Pramuka} - \\text{Seni Tari}$$\n2. Substitusi data yang relevan:\n$$\\text{Selisih} = 40 - 20 = 20\\text{ siswa}$$\n\n**Jawaban:** 20 siswa (Opsi C).",
          "visual": {
            "type": "bar-chart",
            "props": {
              "title": "Diagram Batang Ekstrakurikuler",
              "caption": "*Banyak siswa peserta setiap ekstrakurikuler",
              "categories": [
                {
                  "label": "Pramuka",
                  "val": 40
                },
                {
                  "label": "Futsal",
                  "val": 35
                },
                {
                  "label": "Paduan Suara",
                  "val": 25
                },
                {
                  "label": "Seni Tari",
                  "val": 20
                }
              ],
              "yMax": 50,
              "yStep": 10
            }
          }
        },
        {
          "id": "sd5-b8-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Tabel frekuensi pengunjung perpustakaan: Senin 25 orang, Selasa 30 orang, Rabu 35 orang, Kamis 20 orang, dan Jumat 40 orang. Selisih jumlah pengunjung pada dua hari teramai dengan dua hari tersepi adalah...",
          "options": [
            {
              "key": "A",
              "text": "20 orang"
            },
            {
              "key": "B",
              "text": "15 orang"
            },
            {
              "key": "C",
              "text": "25 orang"
            },
            {
              "key": "D",
              "text": "30 orang"
            }
          ],
          "correctAnswer": "D",
          "hint": "Dua hari teramai: Jumat dan Rabu. Dua hari tersepi: Kamis dan Senin.",
          "bestSolution": "**Diketahui:**\n- Senin = 25 orang, Selasa = 30 orang, Rabu = 35 orang, Kamis = 20 orang, Jumat = 40 orang.\n\n**Ditanya:** Selisih jumlah pengunjung dua hari teramai dengan dua hari tersepi.\n\n**Langkah Penyelesaian:**\n1. Urutkan data dari terbesar ke terkecil: 40 (Jumat), 35 (Rabu), 30 (Selasa), 25 (Senin), 20 (Kamis).\n2. Dua hari teramai adalah Jumat dan Rabu:\n$$40 + 35 = 75\\text{ orang}$$\n3. Dua hari tersepi adalah Kamis dan Senin:\n$$20 + 25 = 45\\text{ orang}$$\n4. Selisih kedua jumlah tersebut:\n$$75 - 45 = 30\\text{ orang}$$\n\n**Jawaban:** 30 orang (Opsi D)."
        },
        {
          "id": "sd5-b8-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Data berat badan (kg) 7 siswa: 32, 34, 32, 35, 33, 32, 36. Jika data diurutkan dari yang paling ringan, berat badan pada urutan ketiga adalah...",
          "options": [
            {
              "key": "A",
              "text": "33 kg"
            },
            {
              "key": "B",
              "text": "34 kg"
            },
            {
              "key": "C",
              "text": "35 kg"
            },
            {
              "key": "D",
              "text": "32 kg"
            }
          ],
          "correctAnswer": "D",
          "hint": "Urutkan dahulu: 32, 32, 32, 33, 34, 35, 36.",
          "bestSolution": "**Diketahui:** Data berat badan 7 siswa (kg): 32, 34, 32, 35, 33, 32, 36.\n\n**Ditanya:** Berat badan pada urutan ketiga setelah diurutkan dari yang paling ringan.\n\n**Langkah Penyelesaian:**\n1. Urutkan data dari nilai terkecil ke terbesar: 32, 32, 32, 33, 34, 35, 36.\n2. Perhatikan urutan ke-1, ke-2, dan ke-3 dari kiri: ketiganya bernilai 32.\n3. Jadi berat badan pada urutan ketiga adalah 32 kg.\n\n**Jawaban:** 32 kg (Opsi D)."
        },
        {
          "id": "sd5-b8-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil pengukuran tinggi 5 tanaman kacang (cm): 12, 15, 9, 18, 14. Urutan tinggi tanaman dari yang terpendek adalah...",
          "options": [
            {
              "key": "A",
              "text": "18, 15, 14, 12, 9"
            },
            {
              "key": "B",
              "text": "9, 12, 15, 14, 18"
            },
            {
              "key": "C",
              "text": "9, 12, 14, 15, 18"
            },
            {
              "key": "D",
              "text": "12, 9, 14, 15, 18"
            }
          ],
          "correctAnswer": "C",
          "hint": "Cari nilai terkecil lebih dahulu, lalu yang lebih besar berikutnya.",
          "bestSolution": "**Diketahui:** Data tinggi 5 tanaman kacang (cm): 12, 15, 9, 18, 14.\n\n**Ditanya:** Urutan tinggi tanaman dari yang terpendek.\n\n**Langkah Penyelesaian:**\n1. Cari nilai terkecil terlebih dahulu, yaitu 9 cm.\n2. Bandingkan data yang tersisa (12, 15, 18, 14) dan ambil yang terkecil berikutnya, yaitu 12 cm, lalu 14 cm.\n3. Data yang tersisa adalah 15 cm dan 18 cm, sehingga urutan lengkapnya dari terpendek adalah:\n$$9,\\ 12,\\ 14,\\ 15,\\ 18$$\n\n**Jawaban:** 9, 12, 14, 15, 18 (Opsi C)."
        },
        {
          "id": "sd5-b8-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Data ukuran sepatu 12 siswa: 33, 34, 33, 35, 34, 33, 36, 34, 33, 35, 34, 33. Pada tabel frekuensi, frekuensi ukuran sepatu 33 adalah...",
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
          "hint": "Hitung berapa kali angka 33 muncul (gunakan turus).",
          "bestSolution": "**Diketahui:** Data ukuran sepatu 12 siswa: 33, 34, 33, 35, 34, 33, 36, 34, 33, 35, 34, 33.\n\n**Ditanya:** Frekuensi ukuran sepatu 33 pada tabel frekuensi.\n\n**Langkah Penyelesaian:**\n1. Frekuensi adalah banyaknya kemunculan suatu nilai data. Hitung berapa kali angka 33 muncul dengan mencermati setiap data: 33 muncul pada data ke-1, ke-3, ke-6, ke-9, dan ke-12.\n2. Banyak kemunculan angka 33 adalah 5.\n3. Sebagai pemeriksaan, ukuran 34 muncul 4 kali, 35 muncul 2 kali, dan 36 muncul 1 kali, sehingga totalnya:\n$$5 + 4 + 2 + 1 = 12\\text{ data}$$\n\n**Jawaban:** 5 (Opsi A)."
        },
        {
          "id": "sd5-b8-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pada piktogram (diagram gambar), 1 simbol buku mewakili 50 eksemplar buku. Jika perpustakaan memiliki 7 simbol buku, total buku adalah...",
          "options": [
            {
              "key": "A",
              "text": "350 buku"
            },
            {
              "key": "B",
              "text": "300 buku"
            },
            {
              "key": "C",
              "text": "250 buku"
            },
            {
              "key": "D",
              "text": "400 buku"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kalikan jumlah simbol buku dengan nilai yang diwakili oleh setiap 1 simbol buku.",
          "bestSolution": "**Diketahui:**\n- Nilai 1 simbol buku = 50 eksemplar.\n- Banyak simbol buku pada piktogram = 7 simbol.\n\n**Ditanya:** Total buku di perpustakaan.\n\n**Langkah Penyelesaian:**\n1. Total data sesungguhnya sama dengan banyak simbol dikalikan nilai satu simbol:\n$$\\text{Total buku} = 7 \\times 50$$\n2. Hitung perkalian tersebut:\n$$7 \\times 50 = 350\\text{ buku}$$\n\n**Jawaban:** 350 buku (Opsi A).",
          "visual": {
            "type": "pictogram",
            "props": {
              "title": "Piktogram Koleksi Buku Perpustakaan",
              "caption": "*1 simbol buku mewakili 50 eksemplar",
              "rows": [
                {
                  "label": "Fiksi",
                  "count": 5
                },
                {
                  "label": "Sains",
                  "count": 7
                },
                {
                  "label": "Sejarah",
                  "count": 4
                }
              ],
              "symbol": "📚",
              "unitLabel": "1 📚 = 50 buku"
            }
          }
        },
        {
          "id": "sd5-b8-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diagram batang tinggi badan menunjukkan: Kelas A 135 cm, Kelas B 140 cm, Kelas C 138 cm, Kelas D 142 cm. Selisih tinggi tertinggi dan terendah adalah...",
          "options": [
            {
              "key": "A",
              "text": "5 cm"
            },
            {
              "key": "B",
              "text": "7 cm"
            },
            {
              "key": "C",
              "text": "8 cm"
            },
            {
              "key": "D",
              "text": "6 cm"
            }
          ],
          "correctAnswer": "B",
          "hint": "Temukan nilai tinggi badan tertinggi dan terendah dari data, lalu cari selisih (pengurangan) antara keduanya.",
          "bestSolution": "**Diketahui:** Tinggi badan pada diagram batang: Kelas A = 135 cm, Kelas B = 140 cm, Kelas C = 138 cm, Kelas D = 142 cm.\n\n**Ditanya:** Selisih tinggi tertinggi dan terendah.\n\n**Langkah Penyelesaian:**\n1. Tentukan nilai tertinggi dari data, yaitu 142 cm (Kelas D), dan nilai terendah, yaitu 135 cm (Kelas A).\n2. Selisih keduanya dihitung dengan pengurangan:\n$$\\text{Selisih} = 142 - 135 = 7\\text{ cm}$$\n\n**Jawaban:** 7 cm (Opsi B).",
          "visual": {
            "type": "bar-chart",
            "props": {
              "title": "Diagram Tinggi Badan Siswa (cm)",
              "caption": "*Tinggi rata-rata siswa Kelas A hingga D",
              "categories": [
                {
                  "label": "Kelas A",
                  "val": 135
                },
                {
                  "label": "Kelas B",
                  "val": 140
                },
                {
                  "label": "Kelas C",
                  "val": 138
                },
                {
                  "label": "Kelas D",
                  "val": 142
                }
              ],
              "yMax": 150,
              "yStep": 30
            }
          }
        },
        {
          "id": "sd5-b8-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diagram batang menunjukkan hasil panen jagung: Pak Ali 45 kg, Pak Budi 60 kg, Pak Candra 55 kg, dan Pak Dedi 40 kg. Berapa kg hasil panen Pak Budi lebih banyak daripada Pak Dedi?",
          "options": [
            {
              "key": "A",
              "text": "15 kg"
            },
            {
              "key": "B",
              "text": "5 kg"
            },
            {
              "key": "C",
              "text": "20 kg"
            },
            {
              "key": "D",
              "text": "25 kg"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kurangkan hasil panen Pak Budi dengan hasil panen Pak Dedi.",
          "bestSolution": "**Diketahui:** Hasil panen jagung: Pak Ali = 45 kg, Pak Budi = 60 kg, Pak Candra = 55 kg, Pak Dedi = 40 kg.\n\n**Ditanya:** Berapa kg hasil panen Pak Budi lebih banyak daripada Pak Dedi.\n\n**Langkah Penyelesaian:**\n1. Data yang dibandingkan adalah hasil panen Pak Budi (60 kg) dan Pak Dedi (40 kg).\n2. Untuk mencari selisih, kurangkan hasil panen yang lebih besar dengan yang lebih kecil:\n$$\\text{Selisih} = 60 - 40 = 20\\text{ kg}$$\n3. Jadi hasil panen Pak Budi 20 kg lebih banyak daripada Pak Dedi.\n\n**Jawaban:** 20 kg (Opsi C).",
          "visual": {
            "type": "bar-chart",
            "props": {
              "title": "Hasil Panen Jagung (kg)",
              "caption": "*Bandingkan tinggi batang Pak Budi dan Pak Dedi",
              "categories": [
                {
                  "label": "Ali",
                  "val": 45
                },
                {
                  "label": "Budi",
                  "val": 60
                },
                {
                  "label": "Candra",
                  "val": 55
                },
                {
                  "label": "Dedi",
                  "val": 40
                }
              ],
              "yMax": 70,
              "yStep": 10
            }
          }
        },
        {
          "id": "sd5-b8-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Nilai ulangan 5 siswa: Ani 75, Budi 80, Citra 85, Dodi 90, dan Eka 70. Siswa dengan nilai tertinggi kedua adalah...",
          "options": [
            {
              "key": "A",
              "text": "Dodi"
            },
            {
              "key": "B",
              "text": "Citra"
            },
            {
              "key": "C",
              "text": "Budi"
            },
            {
              "key": "D",
              "text": "Eka"
            }
          ],
          "correctAnswer": "B",
          "hint": "Urutkan nilai dari yang terbesar: 90, 85, 80, 75, 70.",
          "bestSolution": "**Diketahui:** Nilai ulangan 5 siswa: Ani 75, Budi 80, Citra 85, Dodi 90, Eka 70.\n\n**Ditanya:** Siswa dengan nilai tertinggi kedua.\n\n**Langkah Penyelesaian:**\n1. Urutkan nilai dari yang terbesar ke terkecil: Dodi (90), Citra (85), Budi (80), Ani (75), Eka (70).\n2. Nilai tertinggi adalah 90 milik Dodi, sehingga nilai tertinggi kedua adalah 85 milik Citra.\n3. Jadi siswa dengan nilai tertinggi kedua adalah Citra.\n\n**Jawaban:** Citra (Opsi B)."
        },
        {
          "id": "sd5-b8-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Tabel frekuensi nilai siswa: Nilai 6 (4 anak), Nilai 7 (6 anak), Nilai 8 (8 anak), Nilai 9 (2 anak). Banyak siswa yang mendapat nilai lebih dari 7 adalah...",
          "options": [
            {
              "key": "A",
              "text": "8 anak"
            },
            {
              "key": "B",
              "text": "12 anak"
            },
            {
              "key": "C",
              "text": "14 anak"
            },
            {
              "key": "D",
              "text": "10 anak"
            }
          ],
          "correctAnswer": "D",
          "hint": "Jumlahkan frekuensi (banyak anak) untuk nilai-nilai yang lebih besar dari 7 (yaitu nilai 8 dan 9).",
          "bestSolution": "**Diketahui:** Tabel frekuensi nilai siswa: nilai 6 = 4 anak, nilai 7 = 6 anak, nilai 8 = 8 anak, nilai 9 = 2 anak.\n\n**Ditanya:** Banyak siswa yang mendapat nilai lebih dari 7.\n\n**Langkah Penyelesaian:**\n1. Nilai yang lebih dari 7 adalah nilai 8 dan nilai 9.\n2. Jumlahkan frekuensi kedua nilai tersebut:\n$$\\text{Banyak siswa} = 8 + 2 = 10\\text{ anak}$$\n3. Jadi ada 10 anak yang mendapat nilai lebih dari 7.\n\n**Jawaban:** 10 anak (Opsi D)."
        },
        {
          "id": "sd5-b8-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Piktogram hobi siswa: futsal 8 simbol, musik 5 simbol, menari 3 simbol, dan membaca 4 simbol. Jika 1 simbol mewakili 5 siswa, banyak siswa yang gemar membaca adalah...",
          "options": [
            {
              "key": "A",
              "text": "20 siswa"
            },
            {
              "key": "B",
              "text": "4 siswa"
            },
            {
              "key": "C",
              "text": "25 siswa"
            },
            {
              "key": "D",
              "text": "15 siswa"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kalikan banyak simbol membaca dengan nilai satu simbol.",
          "bestSolution": "**Diketahui:**\n- Hobi membaca = 4 simbol.\n- Nilai 1 simbol = 5 siswa.\n\n**Ditanya:** Banyak siswa yang gemar membaca.\n\n**Langkah Penyelesaian:**\n1. Banyak siswa yang gemar membaca diperoleh dari banyak simbol membaca dikalikan nilai satu simbol:\n$$\\text{Banyak siswa} = 4 \\times 5$$\n2. Hitung hasil perkaliannya:\n$$4 \\times 5 = 20\\text{ siswa}$$\n\n**Jawaban:** 20 siswa (Opsi A).",
          "visual": {
            "type": "pictogram",
            "props": {
              "title": "Piktogram Hobi Siswa",
              "caption": "*1 simbol mewakili 5 siswa",
              "rows": [
                {
                  "label": "Futsal",
                  "count": 8
                },
                {
                  "label": "Musik",
                  "count": 5
                },
                {
                  "label": "Menari",
                  "count": 3
                },
                {
                  "label": "Membaca",
                  "count": 4
                }
              ],
              "symbol": "⭐",
              "unitLabel": "1 ⭐ = 5 siswa"
            }
          }
        },
        {
          "id": "sd5-b8-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Tabel frekuensi ekstrakurikuler 150 siswa: Pramuka 45 siswa, Futsal 40 siswa, Tari 35 siswa, dan sisanya memilih Klub Baca. Banyak siswa yang memilih Klub Baca adalah...",
          "options": [
            {
              "key": "A",
              "text": "20 siswa"
            },
            {
              "key": "B",
              "text": "35 siswa"
            },
            {
              "key": "C",
              "text": "30 siswa"
            },
            {
              "key": "D",
              "text": "25 siswa"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kurangkan total siswa dengan jumlah siswa pada tiga kegiatan lainnya.",
          "bestSolution": "**Diketahui:**\n- Total siswa = 150 siswa.\n- Pramuka = 45 siswa, Futsal = 40 siswa, Tari = 35 siswa, sisanya Klub Baca.\n\n**Ditanya:** Banyak siswa yang memilih Klub Baca.\n\n**Langkah Penyelesaian:**\n1. Hitung jumlah siswa pada tiga kegiatan yang diketahui:\n$$45 + 40 + 35 = 120\\text{ siswa}$$\n2. Kurangkan dari total seluruh siswa:\n$$\\text{Klub Baca} = 150 - 120 = 30\\text{ siswa}$$\n\n**Jawaban:** 30 siswa (Opsi C)."
        },
        {
          "id": "sd5-b8-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Data hasil panen padi sebuah desa: tahun 2021 sebanyak 24 ton, 2022 sebanyak 28 ton, 2023 sebanyak 26 ton, 2024 sebanyak 30 ton, dan 2025 sebanyak 32 ton. Pada tahun berapa hasil panen menurun dibandingkan tahun sebelumnya?",
          "options": [
            {
              "key": "A",
              "text": "2022"
            },
            {
              "key": "B",
              "text": "2024"
            },
            {
              "key": "C",
              "text": "2025"
            },
            {
              "key": "D",
              "text": "2023"
            }
          ],
          "correctAnswer": "D",
          "hint": "Bandingkan hasil setiap tahun dengan tahun sebelumnya.",
          "bestSolution": "**Diketahui:** Hasil panen padi desa: 2021 = 24 ton, 2022 = 28 ton, 2023 = 26 ton, 2024 = 30 ton, 2025 = 32 ton.\n\n**Ditanya:** Tahun ketika hasil panen menurun dibandingkan tahun sebelumnya.\n\n**Langkah Penyelesaian:**\n1. Bandingkan setiap tahun dengan tahun sebelumnya:\n- 2021 ke 2022: $28 - 24 = 4$ ton (naik).\n- 2022 ke 2023: $26 - 28 = -2$ ton (turun 2 ton).\n- 2023 ke 2024: $30 - 26 = 4$ ton (naik).\n- 2024 ke 2025: $32 - 30 = 2$ ton (naik).\n2. Satu-satunya penurunan terjadi dari tahun 2022 ke tahun 2023, sehingga tahun dengan hasil panen menurun dibandingkan tahun sebelumnya adalah 2023.\n\n**Jawaban:** 2023 (Opsi D)."
        },
        {
          "id": "sd5-b8-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah kantong berisi 9 kelereng merah dan 3 kelereng biru. Jika diambil satu kelereng tanpa melihat, pernyataan yang benar adalah...",
          "options": [
            {
              "key": "A",
              "text": "Kelereng biru lebih mungkin terambil"
            },
            {
              "key": "B",
              "text": "Kelereng merah lebih mungkin terambil"
            },
            {
              "key": "C",
              "text": "Kedua warna sama mungkin terambil"
            },
            {
              "key": "D",
              "text": "Kelereng biru pasti terambil"
            }
          ],
          "correctAnswer": "B",
          "hint": "Warna yang jumlahnya lebih banyak lebih mungkin terambil.",
          "bestSolution": "**Diketahui:** Sebuah kantong berisi 9 kelereng merah dan 3 kelereng biru. Total kelereng:\n$$9 + 3 = 12\\text{ kelereng}$$\n\n**Ditanya:** Pernyataan yang benar tentang kemungkinan terambilnya kelereng.\n\n**Langkah Penyelesaian:**\n1. Peluang terambil kelereng merah adalah perbandingan banyak kelereng merah terhadap total:\n$$P(\\text{merah}) = \\frac{9}{12} = \\frac{3}{4}$$\n2. Peluang terambil kelereng biru:\n$$P(\\text{biru}) = \\frac{3}{12} = \\frac{1}{4}$$\n3. Karena $P(\\text{merah}) > P(\\text{biru})$ dan kelereng merah tiga kali lebih banyak daripada kelereng biru, kelereng merah lebih mungkin terambil. Kelereng biru tetap mungkin terambil, tetapi tidak pasti.\n\n**Jawaban:** Kelereng merah lebih mungkin terambil (Opsi B).",
          "visual": {
            "type": "probability-bag",
            "props": {
              "title": "Kelereng dalam Kantong",
              "caption": "*9 kelereng merah dan 3 kelereng biru",
              "targetLabel": "Bandingkan!",
              "items": [
                {
                  "color": "red",
                  "count": 9,
                  "fill": "#FCA5A5",
                  "stroke": "#DC2626",
                  "label": "9 Merah"
                },
                {
                  "color": "blue",
                  "count": 3,
                  "fill": "#93C5FD",
                  "stroke": "#2563EB",
                  "label": "3 Biru"
                }
              ]
            }
          }
        },
        {
          "id": "sd5-b8-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah dadu dilempar satu kali. Kejadian manakah yang paling mungkin terjadi?",
          "options": [
            {
              "key": "A",
              "text": "Muncul mata dadu 6"
            },
            {
              "key": "B",
              "text": "Muncul mata dadu lebih dari 2"
            },
            {
              "key": "C",
              "text": "Muncul mata dadu 1"
            },
            {
              "key": "D",
              "text": "Muncul mata dadu 7"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung ada berapa mata dadu yang memenuhi setiap kejadian.",
          "bestSolution": "**Diketahui:** Sebuah dadu dilempar satu kali. Ruang sampel mata dadu adalah 1, 2, 3, 4, 5, 6, masing-masing berpeluang sama yaitu $\\frac{1}{6}$.\n\n**Ditanya:** Kejadian yang paling mungkin terjadi.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak mata dadu yang memenuhi setiap kejadian, lalu bandingkan peluangnya:\n- Muncul mata dadu 6: 1 kemungkinan, peluang $\\frac{1}{6}$.\n- Muncul mata dadu lebih dari 2 (yaitu 3, 4, 5, 6): 4 kemungkinan, peluang $\\frac{4}{6} = \\frac{2}{3}$.\n- Muncul mata dadu 1: 1 kemungkinan, peluang $\\frac{1}{6}$.\n- Muncul mata dadu 7: mustahil karena dadu hanya bermata 1 sampai 6, peluang 0.\n2. Peluang terbesar dimiliki kejadian muncul mata dadu lebih dari 2.\n\n**Jawaban:** Muncul mata dadu lebih dari 2 (Opsi B)."
        },
        {
          "id": "sd5-b8-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dalam diagram garis suhu badan pasien selama 5 jam tercatat: $37^\\circ\\text{C}, 38^\\circ\\text{C}, 39^\\circ\\text{C}, 38{,}5^\\circ\\text{C}, 37{,}5^\\circ\\text{C}$. Penurunan suhu terbesar terjadi antara jam ke...",
          "options": [
            {
              "key": "A",
              "text": "Jam ke-3 dan jam ke-4 (turun 0,5 C)"
            },
            {
              "key": "B",
              "text": "Jam ke-1 dan jam ke-2"
            },
            {
              "key": "C",
              "text": "Jam ke-4 dan jam ke-5 (turun 1,0 C)"
            },
            {
              "key": "D",
              "text": "Jam ke-2 dan jam ke-3"
            }
          ],
          "correctAnswer": "C",
          "hint": "Dari $38{,}5^\\circ$ ke $37{,}5^\\circ$ turun $1{,}0^\\circ\\text{C}$.",
          "bestSolution": "**Diketahui:** Suhu badan pasien selama 5 jam: jam ke-1 = $37^\\circ\\text{C}$, jam ke-2 = $38^\\circ\\text{C}$, jam ke-3 = $39^\\circ\\text{C}$, jam ke-4 = $38{,}5^\\circ\\text{C}$, jam ke-5 = $37{,}5^\\circ\\text{C}$.\n\n**Ditanya:** Waktu terjadinya penurunan suhu terbesar.\n\n**Langkah Penyelesaian:**\n1. Periksa perubahan suhu dari jam ke jam berikutnya:\n- Jam ke-1 ke jam ke-2: $38 - 37 = 1^\\circ\\text{C}$ (naik).\n- Jam ke-2 ke jam ke-3: $39 - 38 = 1^\\circ\\text{C}$ (naik).\n- Jam ke-3 ke jam ke-4: $39 - 38{,}5 = 0{,}5^\\circ\\text{C}$ (turun).\n- Jam ke-4 ke jam ke-5: $38{,}5 - 37{,}5 = 1{,}0^\\circ\\text{C}$ (turun).\n2. Penurunan terbesar adalah $1{,}0^\\circ\\text{C}$, yang terjadi antara jam ke-4 dan jam ke-5.\n\n**Jawaban:** Jam ke-4 dan jam ke-5, turun $1{,}0^\\circ\\text{C}$ (Opsi C)."
        },
        {
          "id": "sd5-b8-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Tabel frekuensi nilai ulangan: nilai 6 diperoleh 3 siswa, nilai 7 diperoleh 5 siswa, nilai 8 diperoleh beberapa siswa, dan nilai 9 diperoleh 2 siswa. Jika jumlah seluruh siswa 18 orang, banyak siswa yang mendapat nilai 8 adalah...",
          "options": [
            {
              "key": "A",
              "text": "8 siswa"
            },
            {
              "key": "B",
              "text": "10 siswa"
            },
            {
              "key": "C",
              "text": "6 siswa"
            },
            {
              "key": "D",
              "text": "7 siswa"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kurangkan jumlah seluruh siswa dengan siswa yang mendapat nilai 6, 7, dan 9.",
          "bestSolution": "**Diketahui:**\n- Jumlah seluruh siswa = 18 orang.\n- Nilai 6 = 3 siswa, nilai 7 = 5 siswa, nilai 9 = 2 siswa, nilai 8 belum diketahui.\n\n**Ditanya:** Banyak siswa yang mendapat nilai 8.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan siswa yang sudah diketahui nilainya:\n$$3 + 5 + 2 = 10\\text{ siswa}$$\n2. Kurangkan dari jumlah seluruh siswa untuk mendapatkan siswa bernilai 8:\n$$\\text{Nilai 8} = 18 - 10 = 8\\text{ siswa}$$\n\n**Jawaban:** 8 siswa (Opsi A)."
        },
        {
          "id": "sd5-b8-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Penjualan buku sebuah toko selama 6 hari: Senin 20, Selasa 25, Rabu 22, Kamis 28, Jumat 25, dan Sabtu tidak tercatat. Jika total penjualan selama 6 hari adalah 144 buku, penjualan hari Sabtu adalah...",
          "options": [
            {
              "key": "A",
              "text": "20 buku"
            },
            {
              "key": "B",
              "text": "26 buku"
            },
            {
              "key": "C",
              "text": "22 buku"
            },
            {
              "key": "D",
              "text": "24 buku"
            }
          ],
          "correctAnswer": "D",
          "hint": "Jumlahkan penjualan Senin sampai Jumat, lalu kurangkan dari total.",
          "bestSolution": "**Diketahui:**\n- Penjualan Senin = 20, Selasa = 25, Rabu = 22, Kamis = 28, Jumat = 25, dan Sabtu belum diketahui (buku).\n- Total penjualan 6 hari = 144 buku.\n\n**Ditanya:** Penjualan buku hari Sabtu.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan penjualan dari Senin sampai Jumat:\n$$20 + 25 + 22 + 28 + 25 = 120\\text{ buku}$$\n2. Kurangkan jumlah tersebut dari total penjualan 6 hari:\n$$\\text{Sabtu} = 144 - 120 = 24\\text{ buku}$$\n\n**Jawaban:** 24 buku (Opsi D)."
        }
      ]
    },
    {
      "id": "sd5-bab9-cacah-satu-juta",
      "title": "Bab 9: Bilangan Cacah Sampai 1.000.000",
      "summary": {
        "overview": "Ketika kita membaca informasi di berita ekonomi mengenai dana anggaran renovasi sekolah senilai ratusan juta rupiah, jumlah penduduk di suatu kota administratif yang mencapai 850.000 jiwa, atau harga sebuah sepeda motor baru seharga Rp18.500.000,00, kita memasuki domain bilangan bernilai jutaan. Bilangan dengan enam sampai tujuh angka ini merupakan tingkatan tertinggi dalam kajian bilangan cacah di sekolah dasar.\n\nMemahami bilangan sampai 1.000.000 melatih siswa untuk mengelola besaran finansial dalam kehidupan nyata dengan penuh tanggung jawab. Siswa belajar bahwa satu juta ($1.000.000$) terbentuk dari sepuluh kelompok seratus ribuan, atau seribu kelompok seribuan. Penguasaan nilai tempat ratusan ribu dan jutaan mencegah terjadinya kesalahan fatal saat melakukan transaksi perbankan, penulisan cek, atau penghitungan kas organisasi sekolah.\n\nBab penutup di Kelas 5 ini membimbing siswa membaca dan menulis bilangan cacah besar sampai 1.000.000, mengidentifikasi nilai tempat dan nilai angka, membandingkan dan mengurutkan bilangan, melakukan estimasi pembulatan bilangan ke ratusan ribu terdekat, serta menyelesaikan operasi hitung penjumlahan, pengurangan, perkalian, dan pembagian bernilai ratusan ribu secara terampil.",
        "coreConcepts": [
          "Membaca dan Menulis Bilangan sampai 1.000.000: Membaca dimulai dari periode jutaan, ratusan ribu, puluhan ribu, ribuan, ratusan, puluhan, hingga satuan. Contoh: 750.400 dibaca 'tujuh ratus lima puluh ribu empat ratus'.",
          "Nilai Tempat Ratusan Ribu & Jutaan: Bilangan 6 digit memiliki nilai tempat tertinggi Ratusan Ribu ($100.000$), dan bilangan 7 digit mencapai Jutaan ($1.000.000$).",
          "Penulisan Tanda Pemisah Ribuan: Menggunakan tanda titik (.) setiap 3 angka dari digit satuan paling kanan, contoh: 1.000.000.",
          "Operasi Hitung Finansial: Menyelesaikan operasi penjumlahan dan pengurangan ratusan ribu pada anggaran belanja desa atau kas tabungan sekolah."
        ],
        "workedExamples": [
          {
            "title": "Membaca dan Menentukan Nilai Tempat Angka Jutaan",
            "problem": "Sebuah proyek pembangunan jembatan desa membutuhkan dana sebesar Rp875.000,00 untuk semen dan Rp125.000,00 untuk pasir. Hitung total biayanya dan tuliskan cara membaca hasil akhirnya.",
            "solution": "Langkah 1: Jumlahkan kedua besaran dana:\n$$\\text{Total} = 875.000 + 125.000 = 1.000.000$$\n\nLangkah 2: Tuliskan cara membaca bilangan $1.000.000$:\nBilangan $1.000.000$ dibaca: **Satu juta rupiah**."
          },
          {
            "title": "Menghitung Sisa Dana Kas Tabungan",
            "problem": "Koperasi sekolah memiliki saldo kas sebesar Rp650.000,00. Koperasi membeli seragam batik baru senilai Rp420.000,00. Berapakah sisa saldo kas koperasi sekolah sekarang?",
            "solution": "Langkah 1: Gunakan operasi pengurangan bersusun:\n$$650.000 - 420.000$$\n\nLangkah 2: Kurangkan bagian ratusan ribu dan puluhan ribu:\n$$650 - 420 = 230$$\nTambahkan kelompok tiga nol ribuan di belakangnya: $230.000$.\nSisa saldo kas koperasi adalah **Rp230.000,00**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Nilai Satu Juta",
            "formula": "1.000.000 = 10 \\times 100.000 = 1.000 \\times 1.000"
          },
          {
            "label": "Hierarki Tempat",
            "formula": "\\text{Jutaan} \\mid \\text{Ratusan Ribu} \\mid \\text{Puluhan Ribu} \\dots"
          }
        ],
        "misconceptions": [
          "Kurang teliti dalam menghitung jumlah angka nol pada bilangan bernilai ratusan ribu (5 angka nol) dan jutaan (6 angka nol).",
          "Salah meletakkan tanda titik pemisah ribuan dari sebelah kiri, padahal titik pemisah selalu dihitung dari sebelah kanan."
        ],
        "tutorTip": "Ingat jumlah nolnya: Seratus ribu memiliki 5 angka nol ($100.000$), sedangkan Satu juta memiliki 6 angka nol ($1.000.000$)!"
      },
      "questions": [
        {
          "id": "sd5-b9-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bilangan 'tujuh ratus lima puluh ribu rupiah' jika ditulis dalam bentuk lambang bilangan angka adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp750.000,00"
            },
            {
              "key": "B",
              "text": "Rp75.000,00"
            },
            {
              "key": "C",
              "text": "Rp7.500.000,00"
            },
            {
              "key": "D",
              "text": "Rp705.000,00"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tujuh ratus lima puluh (750) diikuti tiga angka nol ribuan.",
          "bestSolution": "**Diketahui:** Bilangan yang dibaca \"tujuh ratus lima puluh ribu rupiah\".\n\n**Ditanya:** Penulisan bilangan tersebut dalam lambang angka rupiah.\n\n**Langkah Penyelesaian:**\n1. Uraikan nama bilangan: \"tujuh ratus lima puluh ribu\" berarti $750 \\times 1.000$.\n2. Kalikan untuk memperoleh nilai angkanya:\n$$750 \\times 1.000 = 750.000$$\n3. Tuliskan dalam format rupiah dengan dua angka desimal di belakang koma, yaitu Rp750.000,00.\n\n**Jawaban:** Rp750.000,00 (Opsi A)."
        },
        {
          "id": "sd5-b9-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai tempat dari digit 9 pada bilangan 940.200 adalah...",
          "options": [
            {
              "key": "A",
              "text": "Puluhan ribu"
            },
            {
              "key": "B",
              "text": "Jutaan"
            },
            {
              "key": "C",
              "text": "Ratusan ribu"
            },
            {
              "key": "D",
              "text": "Ribuan"
            }
          ],
          "correctAnswer": "C",
          "hint": "Urutkan nama nilai tempat mulai dari digit paling kanan hingga digit paling kiri bilangan tersebut.",
          "bestSolution": "**Diketahui:** Bilangan 940.200.\n\n**Ditanya:** Nilai tempat digit 9.\n\n**Langkah Penyelesaian:**\n1. Uraikan bilangan 940.200 menurut nilai tempat dari kiri ke kanan: 9 menempati ratusan ribu, 4 menempati puluhan ribu, 0 menempati ribuan, 2 menempati ratusan, 0 menempati puluhan, dan 0 menempati satuan.\n2. Dalam bentuk penjumlahan nilai tempat:\n$$940.200 = 9 \\times 100.000 + 4 \\times 10.000 + 2 \\times 100$$\n3. Karena $9 \\times 100.000 = 900.000$, digit 9 menempati nilai tempat ratusan ribu.\n\n**Jawaban:** Ratusan ribu (Opsi C)."
        },
        {
          "id": "sd5-b9-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari operasi penjumlahan $450.000 + 380.000$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "830.000"
            },
            {
              "key": "B",
              "text": "730.000"
            },
            {
              "key": "C",
              "text": "820.000"
            },
            {
              "key": "D",
              "text": "930.000"
            }
          ],
          "correctAnswer": "A",
          "hint": "Jumlahkan angka penyusun ribuan terlebih dahulu, lalu tambahkan kembali nilai ribuan atau nol di belakangnya.",
          "bestSolution": "**Diketahui:** Operasi penjumlahan $450.000 + 380.000$.\n\n**Ditanya:** Hasil penjumlahannya.\n\n**Langkah Penyelesaian:**\n1. Kedua bilangan memiliki tiga angka nol di belakang, sehingga dapat dijumlahkan dengan menjumlahkan bagian ribuannya terlebih dahulu:\n$$450 + 380 = 830$$\n2. Kembalikan tiga angka nol (kalikan dengan 1.000):\n$$830 \\times 1.000 = 830.000$$\n3. Dengan penjumlahan bersusun:\n$$450.000 + 380.000 = 830.000$$\n\n**Jawaban:** 830.000 (Opsi A)."
        },
        {
          "id": "sd5-b9-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Seorang dermawan memiliki uang Rp1.000.000,00. Ia menyumbangkan Rp350.000,00 untuk panti asuhan dan Rp425.000,00 untuk pembangunan tempat ibadah. Sisa uang dermawan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp250.000,00"
            },
            {
              "key": "B",
              "text": "Rp275.000,00"
            },
            {
              "key": "C",
              "text": "Rp215.000,00"
            },
            {
              "key": "D",
              "text": "Rp225.000,00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung terlebih dahulu total pengeluaran (jumlahkan semua sumbangan), kemudian kurangkan total uang awal dengan jumlah seluruh sumbangan tersebut.",
          "bestSolution": "**Diketahui:**\n- Uang dermawan = Rp1.000.000,00.\n- Sumbangan panti asuhan = Rp350.000,00.\n- Sumbangan tempat ibadah = Rp425.000,00.\n\n**Ditanya:** Sisa uang dermawan.\n\n**Langkah Penyelesaian:**\n1. Hitung total pengeluaran dengan menjumlahkan kedua sumbangan:\n$$350.000 + 425.000 = 775.000$$\n2. Kurangkan total pengeluaran dari uang awal:\n$$1.000.000 - 775.000 = 225.000$$\n3. Jadi sisa uang dermawan adalah Rp225.000,00.\n\n**Jawaban:** Rp225.000,00 (Opsi D)."
        },
        {
          "id": "sd5-b9-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai tempat angka 4 pada bilangan 482.750 adalah...",
          "options": [
            {
              "key": "A",
              "text": "Puluh ribuan"
            },
            {
              "key": "B",
              "text": "Ribuan"
            },
            {
              "key": "C",
              "text": "Jutaan"
            },
            {
              "key": "D",
              "text": "Ratus ribuan"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung posisi digit tersebut mulai dari nilai tempat satuan di ujung kanan hingga ke digit paling depan.",
          "bestSolution": "**Diketahui:** Bilangan 482.750.\n\n**Ditanya:** Nilai tempat angka 4.\n\n**Langkah Penyelesaian:**\n1. Perhatikan posisi angka 4 pada bilangan 482.750, yaitu digit paling depan (paling kiri).\n2. Uraikan bilangan berdasarkan nilai tempat:\n$$482.750 = 4 \\times 100.000 + 8 \\times 10.000 + 2 \\times 1.000 + 7 \\times 100 + 5 \\times 10$$\n3. Karena $4 \\times 100.000 = 400.000$, angka 4 menempati nilai tempat ratus ribuan.\n\n**Jawaban:** Ratus ribuan (Opsi D)."
        },
        {
          "id": "sd5-b9-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bilangan 'tiga ratus tujuh puluh lima ribu enam ratus dua puluh' dituliskan dalam angka menjadi...",
          "options": [
            {
              "key": "A",
              "text": "375.620"
            },
            {
              "key": "B",
              "text": "375.260"
            },
            {
              "key": "C",
              "text": "357.620"
            },
            {
              "key": "D",
              "text": "375.602"
            }
          ],
          "correctAnswer": "A",
          "hint": "Perhatikan kelompok nilai tempat (ratusan ribu, puluhan ribu, ribuan, ratusan, dan seterusnya) lalu susun angka sesuai urutannya.",
          "bestSolution": "**Diketahui:** Bilangan \"tiga ratus tujuh puluh lima ribu enam ratus dua puluh\".\n\n**Ditanya:** Penulisan bilangan tersebut dalam bentuk angka.\n\n**Langkah Penyelesaian:**\n1. Kelompokkan nama bilangan menjadi bagian ribuan dan bagian satuan: \"tiga ratus tujuh puluh lima ribu\" dan \"enam ratus dua puluh\".\n2. Bagian ribuan bernilai $375 \\times 1.000 = 375.000$.\n3. Bagian satuan bernilai $600 + 20 = 620$.\n4. Jumlahkan kedua bagian:\n$$375.000 + 620 = 375.620$$\n\n**Jawaban:** 375.620 (Opsi A)."
        },
        {
          "id": "sd5-b9-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil penjumlahan $450.000 + 375.000$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "815.000"
            },
            {
              "key": "B",
              "text": "825.000"
            },
            {
              "key": "C",
              "text": "835.000"
            },
            {
              "key": "D",
              "text": "725.000"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jumlahkan bagian ribuan terlebih dahulu, kemudian gabungkan dengan nilai tempat di bawahnya.",
          "bestSolution": "**Diketahui:** Operasi penjumlahan $450.000 + 375.000$.\n\n**Ditanya:** Hasil penjumlahannya.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan bagian ribuan dari kedua bilangan:\n$$450 + 375 = 825$$\n2. Kalikan hasil tersebut dengan 1.000 karena kedua bilangan berakhiran tiga angka nol:\n$$825 \\times 1.000 = 825.000$$\n3. Jadi:\n$$450.000 + 375.000 = 825.000$$\n\n**Jawaban:** 825.000 (Opsi B)."
        },
        {
          "id": "sd5-b9-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil pengurangan $1.000.000 - 645.000$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "365.000"
            },
            {
              "key": "B",
              "text": "455.000"
            },
            {
              "key": "C",
              "text": "355.000"
            },
            {
              "key": "D",
              "text": "345.000"
            }
          ],
          "correctAnswer": "C",
          "hint": "Lakukan pengurangan bersusun dari nilai tempat terkecil atau gunakan teknik peminjaman yang sesuai.",
          "bestSolution": "**Diketahui:** Operasi pengurangan $1.000.000 - 645.000$.\n\n**Ditanya:** Hasil pengurangannya.\n\n**Langkah Penyelesaian:**\n1. Kurangkan secara bertahap: kurangi $600.000$ terlebih dahulu.\n$$1.000.000 - 600.000 = 400.000$$\n2. Kemudian kurangkan sisanya, yaitu $45.000$:\n$$400.000 - 45.000 = 355.000$$\n3. Jadi hasil dari $1.000.000 - 645.000$ adalah 355.000.\n\n**Jawaban:** 355.000 (Opsi C)."
        },
        {
          "id": "sd5-b9-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari $25.000 \\times 30$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "75.000"
            },
            {
              "key": "B",
              "text": "7.500.000"
            },
            {
              "key": "C",
              "text": "700.000"
            },
            {
              "key": "D",
              "text": "750.000"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan angka utamanya terlebih dahulu, lalu sesuaikan jumlah nol pada hasil akhir.",
          "bestSolution": "**Diketahui:** Operasi perkalian $25.000 \\times 30$.\n\n**Ditanya:** Hasil perkaliannya.\n\n**Langkah Penyelesaian:**\n1. Tulis $25.000$ sebagai $25 \\times 1.000$, lalu kalikan angka utamanya terlebih dahulu:\n$$25 \\times 30 = 750$$\n2. Karena bilangan pertama memiliki tiga angka nol, kalikan hasil dengan 1.000:\n$$750 \\times 1.000 = 750.000$$\n3. Jadi:\n$$25.000 \\times 30 = 750.000$$\n\n**Jawaban:** 750.000 (Opsi D)."
        },
        {
          "id": "sd5-b9-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil pembagian $600.000 : 15$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "4.000"
            },
            {
              "key": "B",
              "text": "40.000"
            },
            {
              "key": "C",
              "text": "400.000"
            },
            {
              "key": "D",
              "text": "50.000"
            }
          ],
          "correctAnswer": "B",
          "hint": "Sederhanakan pembagian dengan membuang jumlah nol yang sama atau gunakan pembagian bersusun.",
          "bestSolution": "**Diketahui:** Operasi pembagian $600.000 : 15$.\n\n**Ditanya:** Hasil pembagiannya.\n\n**Langkah Penyelesaian:**\n1. Sederhanakan dengan membagi angka utama terlebih dahulu: karena $60 : 15 = 4$, tulis $600.000$ sebagai $60 \\times 10.000$.\n2. Hitung:\n$$600.000 : 15 = (60 : 15) \\times 10.000 = 4 \\times 10.000 = 40.000$$\n3. Periksa kembali: $40.000 \\times 15 = 600.000$, sehingga hasilnya benar.\n\n**Jawaban:** 40.000 (Opsi B)."
        },
        {
          "id": "sd5-b9-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bilangan 786.450 jika dibulatkan ke puluh ribuan terdekat menjadi...",
          "options": [
            {
              "key": "A",
              "text": "780.000"
            },
            {
              "key": "B",
              "text": "800.000"
            },
            {
              "key": "C",
              "text": "790.000"
            },
            {
              "key": "D",
              "text": "786.000"
            }
          ],
          "correctAnswer": "C",
          "hint": "Lihat angka ribuan yaitu 6 ($6 \\ge 5$), maka bulatkan ke atas.",
          "bestSolution": "**Diketahui:** Bilangan 786.450 akan dibulatkan ke puluh ribuan terdekat.\n\n**Ditanya:** Hasil pembulatan ke puluh ribuan terdekat.\n\n**Langkah Penyelesaian:**\n1. Tentukan angka puluh ribuan dan angka di bawahnya yang menentukan pembulatan. Angka puluh ribuan adalah 8 (nilai 780.000), sedangkan angka ribuan adalah 6.\n2. Aturan pembulatan: jika angka ribuan $\\ge 5$, bulatkan ke atas dengan menambah 1 pada angka puluh ribuan; jika $< 5$, bulatkan ke bawah.\n3. Karena angka ribuannya $6 \\ge 5$, maka $78 + 1 = 79$ puluh ribuan, sehingga hasilnya:\n$$79 \\times 10.000 = 790.000$$\n4. Periksa jarak: 786.450 lebih dekat ke 790.000 (selisih 3.550) daripada ke 780.000 (selisih 6.450).\n\n**Jawaban:** 790.000 (Opsi C)."
        },
        {
          "id": "sd5-b9-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah perusahaan menyumbangkan 500 paket sembako. Jika tiap paket bernilai Rp180.000,00, total dana sumbangan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp9.000.000,00"
            },
            {
              "key": "B",
              "text": "Rp90.000.000,00"
            },
            {
              "key": "C",
              "text": "Rp85.000.000,00"
            },
            {
              "key": "D",
              "text": "Rp95.000.000,00"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kalikan jumlah paket dengan nilai harga per paket, lalu perhatikan penempatan jumlah nol.",
          "bestSolution": "**Diketahui:**\n- Banyak paket sembako = 500 paket.\n- Nilai tiap paket = Rp180.000,00.\n\n**Ditanya:** Total dana sumbangan.\n\n**Langkah Penyelesaian:**\n1. Total dana diperoleh dengan mengalikan banyak paket dengan nilai per paket:\n$$\\text{Total} = 500 \\times 180.000$$\n2. Hitung perkalian dengan menyederhanakan $180.000 = 18 \\times 10.000$:\n$$500 \\times 180.000 = 5 \\times 18 \\times 100.000 = 90 \\times 1.000.000 = 90.000.000$$\n3. Jadi total dana sumbangan adalah Rp90.000.000,00.\n\n**Jawaban:** Rp90.000.000,00 (Opsi B)."
        },
        {
          "id": "sd5-b9-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Di antara bilangan berikut, manakah yang nilainya paling mendekati 500.000?",
          "options": [
            {
              "key": "A",
              "text": "502.500"
            },
            {
              "key": "B",
              "text": "495.000"
            },
            {
              "key": "C",
              "text": "505.000"
            },
            {
              "key": "D",
              "text": "498.750"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung selisih mutlak antara masing-masing pilihan jawaban dengan bilangan acuan, lalu cari selisih yang paling kecil.",
          "bestSolution": "**Diketahui:** Bilangan acuan 500.000 dan pilihan bilangan: 502.500, 495.000, 505.000, 498.750.\n\n**Ditanya:** Bilangan yang paling mendekati 500.000.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih mutlak setiap bilangan terhadap 500.000:\n- $|502.500 - 500.000| = 2.500$\n- $|495.000 - 500.000| = 5.000$\n- $|505.000 - 500.000| = 5.000$\n- $|498.750 - 500.000| = 1.250$\n2. Selisih terkecil adalah 1.250, sehingga bilangan yang paling mendekati 500.000 adalah 498.750.\n\n**Jawaban:** 498.750 (Opsi D)."
        },
        {
          "id": "sd5-b9-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil operasi hitung campuran $250.000 + 150.000 : 3$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "400.000"
            },
            {
              "key": "B",
              "text": "200.000"
            },
            {
              "key": "C",
              "text": "300.000"
            },
            {
              "key": "D",
              "text": "350.000"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan aturan operasi hitung campuran di mana pembagian didahulukan daripada penjumlahan.",
          "bestSolution": "**Diketahui:** Operasi hitung campuran $250.000 + 150.000 : 3$.\n\n**Ditanya:** Hasil operasi hitung tersebut.\n\n**Langkah Penyelesaian:**\n1. Dalam operasi hitung campuran, pembagian dikerjakan sebelum penjumlahan. Hitung bagian pembagian terlebih dahulu:\n$$150.000 : 3 = 50.000$$\n2. Kemudian lakukan penjumlahan:\n$$250.000 + 50.000 = 300.000$$\n3. Jika penjumlahan dikerjakan lebih dahulu akan diperoleh hasil yang salah karena tidak mengikuti aturan urutan operasi.\n\n**Jawaban:** 300.000 (Opsi C)."
        },
        {
          "id": "sd5-b9-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pemerintah membangun jalan desa sepanjang 12.500 meter di tahap I dan 18.750 meter di tahap II. Target total pembangunan adalah 40.000 meter. Berapa panjang jalan yang belum dibangun?",
          "options": [
            {
              "key": "A",
              "text": "9.750 meter"
            },
            {
              "key": "B",
              "text": "8.750 meter"
            },
            {
              "key": "C",
              "text": "7.750 meter"
            },
            {
              "key": "D",
              "text": "8.250 meter"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jumlahkan terlebih dahulu panjang jalan pada tahap I dan tahap II, lalu kurangkan dari target total pembangunan.",
          "bestSolution": "**Diketahui:**\n- Panjang jalan tahap I = 12.500 meter.\n- Panjang jalan tahap II = 18.750 meter.\n- Target total pembangunan = 40.000 meter.\n\n**Ditanya:** Panjang jalan yang belum dibangun.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan panjang jalan yang sudah dibangun pada tahap I dan tahap II:\n$$12.500 + 18.750 = 31.250\\text{ meter}$$\n2. Kurangkan dari target total pembangunan:\n$$40.000 - 31.250 = 8.750\\text{ meter}$$\n\n**Jawaban:** 8.750 meter (Opsi B)."
        },
        {
          "id": "sd5-b9-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah gudang beras menyimpan 850.000 kg beras. Pada minggu pertama dikeluarkan 240.000 kg dan minggu kedua 315.000 kg. Kemudian masuk pasokan baru sebanyak 175.000 kg. Stok beras di gudang sekarang adalah...",
          "options": [
            {
              "key": "A",
              "text": "480.000 kg"
            },
            {
              "key": "B",
              "text": "470.000 kg"
            },
            {
              "key": "C",
              "text": "460.000 kg"
            },
            {
              "key": "D",
              "text": "490.000 kg"
            }
          ],
          "correctAnswer": "B",
          "hint": "Ikuti urutan peristiwa secara bertahap: kurangi stok awal dengan barang yang dikeluarkan, lalu tambahkan dengan pasokan baru yang masuk.",
          "bestSolution": "**Diketahui:**\n- Stok awal beras = 850.000 kg.\n- Keluar minggu pertama = 240.000 kg dan minggu kedua = 315.000 kg.\n- Masuk pasokan baru = 175.000 kg.\n\n**Ditanya:** Stok beras di gudang sekarang.\n\n**Langkah Penyelesaian:**\n1. Hitung total beras yang dikeluarkan:\n$$240.000 + 315.000 = 555.000\\text{ kg}$$\n2. Kurangkan dari stok awal:\n$$850.000 - 555.000 = 295.000\\text{ kg}$$\n3. Tambahkan pasokan baru yang masuk:\n$$295.000 + 175.000 = 470.000\\text{ kg}$$\n4. Secara ringkas: $850.000 - (240.000 + 315.000) + 175.000 = 470.000\\text{ kg}$.\n\n**Jawaban:** 470.000 kg (Opsi B)."
        },
        {
          "id": "sd5-b9-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Nilai dari $(450.000 - 150.000) : (25 \\times 4)$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "3.000"
            },
            {
              "key": "B",
              "text": "300"
            },
            {
              "key": "C",
              "text": "30.000"
            },
            {
              "key": "D",
              "text": "300.000"
            }
          ],
          "correctAnswer": "A",
          "hint": "Selesaikan operasi di dalam tanda kurung masing-masing terlebih dahulu sebelum melakukan pembagian akhir.",
          "bestSolution": "**Diketahui:** Operasi hitung $(450.000 - 150.000) : (25 \\times 4)$.\n\n**Ditanya:** Hasil operasi tersebut.\n\n**Langkah Penyelesaian:**\n1. Selesaikan operasi di dalam kurung pertama:\n$$450.000 - 150.000 = 300.000$$\n2. Selesaikan operasi di dalam kurung kedua:\n$$25 \\times 4 = 100$$\n3. Bagi hasil kurung pertama dengan hasil kurung kedua:\n$$300.000 : 100 = 3.000$$\n\n**Jawaban:** 3.000 (Opsi A)."
        },
        {
          "id": "sd5-b9-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah mesin cetak otomatis dapat mencetak 12.000 lembar brosur per jam. Jika mesin beroperasi 8 jam sehari selama 5 hari kerja, total brosur yang dicetak adalah...",
          "options": [
            {
              "key": "A",
              "text": "460.000 lembar"
            },
            {
              "key": "B",
              "text": "500.000 lembar"
            },
            {
              "key": "C",
              "text": "480.000 lembar"
            },
            {
              "key": "D",
              "text": "520.000 lembar"
            }
          ],
          "correctAnswer": "C",
          "hint": "Hitung total jam operasi per hari, kalikan dengan jumlah hari kerja, lalu kalikan dengan jumlah produksi per jam.",
          "bestSolution": "**Diketahui:**\n- Kecepatan mesin cetak = 12.000 lembar brosur per jam.\n- Lama operasi = 8 jam sehari selama 5 hari kerja.\n\n**Ditanya:** Total brosur yang dicetak.\n\n**Langkah Penyelesaian:**\n1. Hitung total jam operasi mesin selama 5 hari:\n$$8 \\times 5 = 40\\text{ jam}$$\n2. Kalikan total jam dengan jumlah produksi per jam:\n$$12.000 \\times 40 = 480.000\\text{ lembar}$$\n3. Cara bertahap: satu hari menghasilkan $12.000 \\times 8 = 96.000$ lembar, lalu selama 5 hari $96.000 \\times 5 = 480.000$ lembar.\n\n**Jawaban:** 480.000 lembar (Opsi C)."
        },
        {
          "id": "sd5-b9-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Selisih antara nilai angka 7 terbesar dan nilai angka 7 terkecil pada bilangan 757.270 adalah...",
          "options": [
            {
              "key": "A",
              "text": "699.930"
            },
            {
              "key": "B",
              "text": "700.000"
            },
            {
              "key": "C",
              "text": "693.000"
            },
            {
              "key": "D",
              "text": "699.300"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan nilai tempat dari masing-masing kemunculan angka 7 yang memiliki nilai terbesar dan terkecil, lalu hitung selisih keduanya.",
          "bestSolution": "**Diketahui:** Bilangan 757.270 yang memuat beberapa kali angka 7.\n\n**Ditanya:** Selisih nilai angka 7 terbesar dan nilai angka 7 terkecil pada bilangan tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan nilai tempat setiap angka 7 pada bilangan 757.270:\n- Angka 7 paling kiri menempati ratusan ribu, nilainya $700.000$.\n- Angka 7 kedua menempati ribuan, nilainya $7.000$.\n- Angka 7 ketiga menempati puluhan, nilainya $70$.\n2. Nilai angka 7 terbesar adalah 700.000 dan nilai terkecil adalah 70.\n3. Hitung selisihnya:\n$$700.000 - 70 = 699.930$$\n\n**Jawaban:** 699.930 (Opsi A)."
        },
        {
          "id": "sd5-b9-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dalam rangka program penghijauan, disiapkan 1.000.000 bibit pohon untuk 8 kabupaten sama rata. Jika setiap kabupaten membagikan lagi bibit tersebut ke 25 kecamatan secara merata, berapa bibit yang diterima setiap kecamatan?",
          "options": [
            {
              "key": "A",
              "text": "4.000 bibit"
            },
            {
              "key": "B",
              "text": "6.000 bibit"
            },
            {
              "key": "C",
              "text": "4.500 bibit"
            },
            {
              "key": "D",
              "text": "5.000 bibit"
            }
          ],
          "correctAnswer": "D",
          "hint": "Lakukan pembagian secara bertahap: bagikan jumlah total bibit dengan jumlah kabupaten, lalu hasilnya dibagi lagi dengan jumlah kecamatan per kabupaten.",
          "bestSolution": "**Diketahui:**\n- Total bibit pohon = 1.000.000 bibit.\n- Dibagi rata untuk 8 kabupaten.\n- Setiap kabupaten membagikannya lagi rata ke 25 kecamatan.\n\n**Ditanya:** Banyak bibit yang diterima setiap kecamatan.\n\n**Langkah Penyelesaian:**\n1. Bagi total bibit ke 8 kabupaten terlebih dahulu:\n$$1.000.000 : 8 = 125.000\\text{ bibit per kabupaten}$$\n2. Bagi lagi hasil tersebut ke 25 kecamatan:\n$$125.000 : 25 = 5.000\\text{ bibit per kecamatan}$$\n3. Secara ringkas, banyak kecamatan seluruhnya $8 \\times 25 = 200$, sehingga:\n$$\\frac{1.000.000}{200} = 5.000\\text{ bibit}$$\n\n**Jawaban:** 5.000 bibit (Opsi D)."
        }
      ]
    }
  ]
};
