/**
 * Data Kurikulum Kelas 4 SD (Fase B)
 * 6 Bab Resmi Sesuai Buku Siswa Matematika
 */

export const grade4Data = {
  "grade": 4,
  "level": "SD",
  "phase": "Fase B",
  "description": "Bilangan Cacah sampai 10.000, Pecahan, Pola Gambar & Bilangan, Pengukuran Luas & Volume, Bangun Datar, serta Piktogram & Diagram Batang",
  "chapters": [
    {
      "id": "sd4-bab1-bilangan-cacah",
      "title": "Bab 1: Bilangan Cacah sampai 10.000",
      "summary": {
        "overview": "Dalam pengalaman sehari-hari, anak-anak sering menjumpai bilangan empat angka bernilai ribuan. Ketika diajak berbelanja perlengkapan sekolah ke toko buku dengan label harga buku gambar Rp6.750,00, membaca papan petunjuk jarak tempuh dari rumah ke alun-alun kota yang mencapai 3.280 meter, atau mengamati catatan ketinggian puncak gunung di peta wisata yang menjulang 3.676 meter di atas permukaan laut, kita menggunakan bilangan empat digit.\n\nMateri Bilangan Cacah sampai 10.000 membantu siswa memahami struktur nilai tempat secara teratur. Bilangan ribuan tersusun atas kombinasi nilai ribuan, ratusan, puluhan, dan satuan. Angka 3 pada posisi ribuan bernilai 3.000, jauh berbeda nilainya dengan angka 3 pada posisi puluhan yang bernilai 30. Pemahaman ini melatih ketelitian anak saat membaca harga barang, membandingkan nominal uang saku, dan menghitung uang kembalian belanja.\n\nBab ini membimbing siswa Kelas 4 belajar membaca dan menulis bilangan cacah sampai 10.000, menentukan nilai tempat dan nilai angka, membandingkan dua bilangan menggunakan tanda lebih dari (>) dan kurang dari (<), menyusun dekomposisi nilai tempat, serta mempraktikkan operasi hitung penjumlahan, pengurangan bersusun menyimpan dan meminjam, perkalian bersusun, hingga pembagian bersusun (porogapit) dengan rapi.",
        "coreConcepts": [
          "Membaca dan Menulis Bilangan Cacah: Bilangan empat angka tersusun dari nilai tempat Ribuan, Ratusan, Puluhan, dan Satuan. Pembacaan dilakukan dari digit paling kiri (ribuan) ke kanan. Angka 1 pada ribuan dibaca 'seribu' (bukan satu ribu). Jika ada angka 0 pada posisi ratusan atau puluhan, kata 'ratus' atau 'puluh' tidak dibaca (contoh: 7.003 dibaca 'tujuh ribu tiga').",
          "Nilai Tempat vs Nilai Angka: Nilai tempat menunjukkan nama posisi digit (Ribuan, Ratusan, Puluhan, Satuan). Nilai angka adalah besaran murni dari digit tersebut. Pada bilangan 2.150: angka 2 bernilai tempat ribuan (nilai angka 2.000), angka 1 bernilai tempat ratusan (100), angka 5 bernilai tempat puluhan (50), dan angka 0 bernilai tempat satuan (0).",
          "Aturan Membandingkan & Mengurutkan: Membandingkan dua bilangan 4-angka dilakukan berurutan mulai dari nilai tempat tertinggi (ribuan). Jika digit ribuan sama, bandingkan digit ratusan, lalu puluhan, dan satuan. Notasi: lebih dari (>), kurang dari (<), dan sama dengan (=).",
          "Komposisi dan Dekomposisi: Komposisi adalah menyusun beberapa nilai tempat menjadi satu bilangan utuh: $4.000 + 100 + 20 + 8 = 4.128$. Dekomposisi adalah menguraikan bilangan menjadi bentuk penjumlahan nilai tempatnya: $6.192 = 6.000 + 100 + 90 + 2$.",
          "Operasi Hitung Multi-Digit: Penjumlahan dan pengurangan bersusun dengan teknik menyimpan dan meminjam sampai 1.000, perkalian bilangan cacah sampai 100 dengan model bersusun, serta pembagian bersusun (porogapit) bersisa dan tidak bersisa.",
          "Faktor dan Kelipatan: Kelipatan diperoleh dari perkalian bilangan dengan bilangan asli secara berurutan. Faktor adalah bilangan-bilangan yang dapat membagi habis bilangan tersebut tanpa sisa."
        ],
        "workedExamples": [
          {
            "title": "Membaca & Menulis Ketinggian Gunung Mahameru",
            "problem": "Ketinggian puncak Mahameru Gunung Semeru adalah 3.676 meter di atas permukaan laut. Tuliskan nama bilangan dari ketinggian tersebut dan tentukan nilai tempat masing-masing angkanya.",
            "solution": "Langkah 1: Uraikan setiap angka berdasarkan posisinya:\n- Ribuan: 3 dibaca 'tiga ribu'\n- Ratusan: 6 dibaca 'enam ratus'\n- Puluhan: 7 dibaca 'tujuh puluh'\n- Satuan: 6 dibaca 'enam'\n\nLangkah 2: Gabungkan nama bilangannya: **Tiga ribu enam ratus tujuh puluh enam**.\n\nLangkah 3: Nilai tempat:\n- Angka 3: ribuan ($3.000$)\n- Angka 6 pertama: ratusan ($600$)\n- Angka 7: puluhan ($70$)\n- Angka 6 kedua: satuan ($6$)."
          },
          {
            "title": "Pembagian Bersusun (Porogapit) Hasil Panen Jeruk",
            "problem": "Pak Ahmad memanen 96 buah jeruk dari kebun dan ingin memasukkannya ke dalam 4 kantong plastik secara merata. Berapa banyak buah jeruk pada setiap kantong plastik?",
            "solution": "Langkah 1: Gunakan pembagian bersusun (porogapit) $96 : 4$.\n\nLangkah 2: Bagikan angka puluhan terlebih dahulu:\n$$9 : 4 = 2 \\text{ sisa } 1 \\quad (2 \\times 4 = 8, \\text{ lalu } 9 - 8 = 1)$$\n\nLangkah 3: Turunkan angka satuan 6 sehingga menjadi bilangan 16.\n\nLangkah 4: Bagikan:\n$$16 : 4 = 4 \\quad (4 \\times 4 = 16, \\text{ sisa } 0)$$\nHasil baginya adalah **24**.\nSetiap kantong plastik berisi **24 buah jeruk**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Tabel Nilai Tempat 4 Angka",
            "formula": "\\text{Ribuan (1.000)} \\mid \\text{Ratusan (100)} \\mid \\text{Puluhan (10)} \\mid \\text{Satuan (1)}"
          },
          {
            "label": "Dekomposisi Nilai Tempat",
            "formula": "N = (a \\times 1.000) + (b \\times 100) + (c \\times 10) + d"
          },
          {
            "label": "Aturan Porogapit",
            "formula": "a : b = c \\iff c \\times b + \\text{sisa} = a"
          }
        ],
        "misconceptions": [
          "Membaca angka 0 di tengah: 7.003 sering keliru dibaca 'tujuh ribu nol ratus tiga'. Yang benar adalah 'tujuh ribu tiga' (bagian yang bernilai 0 dilewati).",
          "Membaca angka 1 pada ribuan: 1.025 dibaca 'seribu dua puluh lima', bukan 'satu ribu dua puluh lima'.",
          "Pada porogapit: lupa menulis angka 0 pada hasil bagi saat angka yang diturunkan belum cukup untuk dibagi."
        ],
        "tutorTip": "Saat membandingkan dua bilangan 4-angka, periksa digit ribuan terlebih dahulu dari sebelah kiri, bukan dari angka belakang!"
      },
      "questions": [
        {
          "id": "sd4-b1-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bilangan 'tujuh ribu dua puluh lima' jika ditulis dalam bentuk lambang bilangan adalah...",
          "options": [
            {
              "key": "A",
              "text": "7.025"
            },
            {
              "key": "B",
              "text": "7.250"
            },
            {
              "key": "C",
              "text": "7.205"
            },
            {
              "key": "D",
              "text": "7.052"
            }
          ],
          "correctAnswer": "A",
          "hint": "Perhatikan bahwa angka ratusannya tidak disebutkan, artinya nilai tempat ratusan diisi angka 0.",
          "bestSolution": "**Diketahui:**\n- Bilangan dibaca \"tujuh ribu dua puluh lima\".\n- Tidak ada kata \"ratus\" pada bilangan tersebut.\n\n**Ditanya:** Lambang bilangan dari \"tujuh ribu dua puluh lima\".\n\n**Langkah Penyelesaian:**\n1. Angka ribuan adalah 7, sehingga nilainya $7 \\times 1.000 = 7.000$.\n2. Karena tidak ada kata ratusan, angka ratusan diisi 0 dengan nilai $0 \\times 100 = 0$.\n3. Bagian \"dua puluh lima\" menunjukkan puluhan 2 dan satuan 5: $2 \\times 10 + 5 = 25$.\n4. Gabungkan nilai setiap tempat dari ribuan sampai satuan:\n$$7.000 + 0 + 20 + 5 = 7.025$$\n\n**Jawaban:** Lambang bilangan tersebut adalah 7.025 (Opsi A)."
        },
        {
          "id": "sd4-b1-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Nilai tempat dari angka 6 pada bilangan 4.618 adalah...",
          "options": [
            {
              "key": "A",
              "text": "Ribuan"
            },
            {
              "key": "B",
              "text": "Puluhan"
            },
            {
              "key": "C",
              "text": "Satuan"
            },
            {
              "key": "D",
              "text": "Ratusan"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung dari belakang: 8 satuan, 1 puluhan, 6...",
          "bestSolution": "**Diketahui:**\n- Bilangan yang dimati adalah 4.618.\n\n**Ditanya:** Nilai tempat angka 6 pada bilangan 4.618.\n\n**Langkah Penyelesaian:**\n1. Uraikan bilangan 4.618 berdasarkan nilai tempat dari kiri ke kanan:\n$$4.618 = 4 \\times 1.000 + 6 \\times 100 + 1 \\times 10 + 8 \\times 1$$\n2. Angka 8 menempati satuan, angka 1 menempati puluhan, angka 6 menempati ratusan, dan angka 4 menempati ribuan.\n3. Jadi, angka 6 berada pada nilai tempat ratusan dengan nilai $6 \\times 100 = 600$.\n\n**Jawaban:** Angka 6 pada bilangan 4.618 menempati tempat ratusan (Opsi D)."
        },
        {
          "id": "sd4-b1-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk dekomposisi dari bilangan 8.352 yang benar adalah...",
          "options": [
            {
              "key": "A",
              "text": "800 + 300 + 50 + 2"
            },
            {
              "key": "B",
              "text": "8.000 + 30 + 50 + 2"
            },
            {
              "key": "C",
              "text": "8.000 + 300 + 50 + 2"
            },
            {
              "key": "D",
              "text": "8.000 + 300 + 5 + 20"
            }
          ],
          "correctAnswer": "C",
          "hint": "Uraikan nilai setiap angka: 8 ribuan, 3 ratusan, 5 puluhan, 2 satuan.",
          "bestSolution": "**Diketahui:**\n- Bilangan yang akan didekomposisi adalah 8.352.\n\n**Ditanya:** Bentuk dekomposisi yang benar dari bilangan 8.352.\n\n**Langkah Penyelesaian:**\n1. Tentukan nilai setiap angka berdasarkan tempatnya:\n- Angka 8 menempati ribuan: $8 \\times 1.000 = 8.000$.\n- Angka 3 menempati ratusan: $3 \\times 100 = 300$.\n- Angka 5 menempati puluhan: $5 \\times 10 = 50$.\n- Angka 2 menempati satuan: $2 \\times 1 = 2$.\n2. Jumlahkan semua nilai tempat tersebut:\n$$8.352 = 8.000 + 300 + 50 + 2$$\n\n**Jawaban:** Dekomposisi yang benar adalah $8.000 + 300 + 50 + 2$ (Opsi C)."
        },
        {
          "id": "sd4-b1-4",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil pembagian bersusun dari $84 : 3$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "28"
            },
            {
              "key": "B",
              "text": "26"
            },
            {
              "key": "C",
              "text": "24"
            },
            {
              "key": "D",
              "text": "32"
            }
          ],
          "correctAnswer": "A",
          "hint": "Lakukan pembagian bersusun dengan membagi angka puluhan terlebih dahulu, kemudian sisa pembagian digabungkan dengan angka satuan di belakangnya.",
          "bestSolution": "**Diketahui:**\n- Bilangan yang dibagi: 84.\n- Pembagi: 3.\n\n**Ditanya:** Hasil pembagian bersusun $84 : 3$.\n\n**Langkah Penyelesaian:**\n1. Bagi angka puluhan terlebih dahulu: $8 : 3 = 2$ sisa 2, karena $2 \\times 3 = 6$ dan $8 - 6 = 2$.\n2. Turunkan angka satuan 4 sehingga sisa sebelumnya menjadi 24.\n3. Bagi 24 dengan 3: $24 : 3 = 8$ karena $8 \\times 3 = 24$ dan tidak ada sisa.\n4. Hasil bagi adalah gabungan angka 2 dan 8, yaitu 28. Periksa kembali: $28 \\times 3 = 84$.\n\n**Jawaban:** Hasil dari $84 : 3$ adalah 28 (Opsi A)."
        },
        {
          "id": "sd4-b1-5",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Di sebuah perpustakaan terdapat 4.250 buku cerita dan 3.875 buku pelajaran. Selisih banyak buku cerita dan buku pelajaran tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "375 buku"
            },
            {
              "key": "B",
              "text": "475 buku"
            },
            {
              "key": "C",
              "text": "325 buku"
            },
            {
              "key": "D",
              "text": "425 buku"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kurangkan dengan teknik meminjam: $4.250 - 3.875$.",
          "bestSolution": "**Diketahui:**\n- Banyak buku cerita: 4.250 buku.\n- Banyak buku pelajaran: 3.875 buku.\n\n**Ditanya:** Selisih banyak buku cerita dan buku pelajaran.\n\n**Langkah Penyelesaian:**\n1. Selisih diperoleh dengan mengurangkan bilangan yang lebih kecil dari bilangan yang lebih besar:\n$$\\text{Selisih} = 4.250 - 3.875$$\n2. Lakukan pengurangan bersusun dengan teknik meminjam:\n- Satuan: $10 - 5 = 5$ (meminjam dari puluhan).\n- Puluhan: $4 - 7$ tidak cukup, pinjam dari ratusan menjadi $14 - 7 = 7$.\n- Ratusan: $1 - 8$ tidak cukup, pinjam dari ribuan menjadi $11 - 8 = 3$.\n- Ribuan: $3 - 3 = 0$.\n3. Hasilnya adalah 375. Periksa kembali: $3.875 + 375 = 4.250$.\n\n**Jawaban:** Selisih banyak buku tersebut adalah 375 buku (Opsi A)."
        },
        {
          "id": "sd4-b1-6",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah toko kue menerima pesanan 7 kardus bolu. Setiap kardus berisi 24 potong bolu. Jika semua bolu tersebut akan dibagikan sama banyak kepada 6 panti asuhan, banyak bolu yang diterima setiap panti asuhan adalah...",
          "options": [
            {
              "key": "A",
              "text": "24 potong"
            },
            {
              "key": "B",
              "text": "32 potong"
            },
            {
              "key": "C",
              "text": "30 potong"
            },
            {
              "key": "D",
              "text": "28 potong"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung terlebih dahulu jumlah keseluruhan benda dengan perkalian, kemudian bagi hasilnya secara merata dengan jumlah penerima.",
          "bestSolution": "**Diketahui:**\n- Banyak kardus: 7 kardus.\n- Isi setiap kardus: 24 potong bolu.\n- Bolu dibagikan sama banyak kepada 6 panti asuhan.\n\n**Ditanya:** Banyak bolu yang diterima setiap panti asuhan.\n\n**Langkah Penyelesaian:**\n1. Hitung total bolu dengan mengalikan banyak kardus dan isi tiap kardus:\n$$7 \\times 24 = 168 \\text{ potong}$$\n2. Bagi total bolu secara merata kepada 6 panti asuhan:\n$$168 : 6 = 28 \\text{ potong}$$\n3. Jadi, setiap panti asuhan menerima 28 potong bolu. Periksa kembali: $28 \\times 6 = 168$.\n\n**Jawaban:** Setiap panti asuhan menerima 28 potong bolu (Opsi D)."
        },
        {
          "id": "sd4-b1-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari penjumlahan bersusun $3.456 + 2.789$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "6.235"
            },
            {
              "key": "B",
              "text": "6.245"
            },
            {
              "key": "C",
              "text": "6.145"
            },
            {
              "key": "D",
              "text": "6.345"
            }
          ],
          "correctAnswer": "B",
          "hint": "Lakukan penjumlahan bersusun mulai dari nilai tempat terkecil (satuan), lalu perhatikan penyimpanan angka ke nilai tempat yang lebih tinggi jika hasil penjumlahannya melebihi sembilan.",
          "bestSolution": "**Diketahui:**\n- Bilangan yang dijumlahkan: 3.456 dan 2.789.\n\n**Ditanya:** Hasil penjumlahan bersusun $3.456 + 2.789$.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan satuan: $6 + 9 = 15$, tulis 5 dan simpan 1 ke puluhan.\n2. Jumlahkan puluhan: $1 + 5 + 8 = 14$, tulis 4 dan simpan 1 ke ratusan.\n3. Jumlahkan ratusan: $1 + 4 + 7 = 12$, tulis 2 dan simpan 1 ke ribuan.\n4. Jumlahkan ribuan: $1 + 3 + 2 = 6$.\n5. Susun hasil dari ribuan sampai satuan menjadi 6.245. Periksa: $3.456 + 2.789 = 6.245$.\n\n**Jawaban:** Hasil penjumlahan tersebut adalah 6.245 (Opsi B)."
        },
        {
          "id": "sd4-b1-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil pengurangan bersusun $7.020 - 3.485$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "3.635"
            },
            {
              "key": "B",
              "text": "3.535"
            },
            {
              "key": "C",
              "text": "3.545"
            },
            {
              "key": "D",
              "text": "4.535"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan teknik meminjam secara berurutan dari digit ribuan ke ratusan dan puluhan.",
          "bestSolution": "**Diketahui:**\n- Bilangan yang dikurangi: 7.020.\n- Pengurang: 3.485.\n\n**Ditanya:** Hasil pengurangan bersusun $7.020 - 3.485$.\n\n**Langkah Penyelesaian:**\n1. Satuan: $0 - 5$ tidak cukup, pinjam 1 puluhan (yang bernilai 20) menjadi $10 - 5 = 5$. Puluhan tersisa 1.\n2. Puluhan: $1 - 8$ tidak cukup, pinjam 1 ratusan (ratusan 0 sehingga meminjam dari ribuan) menjadi $11 - 8 = 3$. Ratusan kini bernilai 9.\n3. Ratusan: $9 - 4 = 5$.\n4. Ribuan: $6 - 3 = 3$.\n5. Hasil pengurangan dari ribuan sampai satuan adalah 3.535. Periksa: $3.535 + 3.485 = 7.020$.\n\n**Jawaban:** Hasil pengurangan tersebut adalah 3.535 (Opsi B)."
        },
        {
          "id": "sd4-b1-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil perkalian bersusun $145 \\times 6$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "840"
            },
            {
              "key": "B",
              "text": "860"
            },
            {
              "key": "C",
              "text": "870"
            },
            {
              "key": "D",
              "text": "890"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kalikan tiap angka mulai dari satuan: $5 \\times 6$, $4 \\times 6$, lalu $1 \\times 6$.",
          "bestSolution": "**Diketahui:**\n- Bilangan yang dikalikan: 145.\n- Pengali: 6.\n\n**Ditanya:** Hasil perkalian bersusun $145 \\times 6$.\n\n**Langkah Penyelesaian:**\n1. Kalikan satuan: $5 \\times 6 = 30$, tulis 0 dan simpan 3 ke puluhan.\n2. Kalikan puluhan: $4 \\times 6 = 24$, lalu tambahkan simpanan 3 menjadi $24 + 3 = 27$. Tulis 7 dan simpan 2 ke ratusan.\n3. Kalikan ratusan: $1 \\times 6 = 6$, lalu tambahkan simpanan 2 menjadi $6 + 2 = 8$.\n4. Susun hasil dari ratusan sampai satuan menjadi 870. Periksa: $145 \\times 6 = 870$.\n\n**Jawaban:** Hasil perkalian tersebut adalah 870 (Opsi C)."
        },
        {
          "id": "sd4-b1-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil bagi dan sisa dari pembagian bersusun (porogapit) $95 : 4$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "24 sisa 1"
            },
            {
              "key": "B",
              "text": "22 sisa 7"
            },
            {
              "key": "C",
              "text": "23 sisa 3"
            },
            {
              "key": "D",
              "text": "23 sisa 2"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan metode pembagian bersusun (porogapit) dengan membagi angka dari nilai tempat tertinggi terlebih dahulu, lalu turunkan angka berikutnya secara bertahap.",
          "bestSolution": "**Diketahui:**\n- Bilangan yang dibagi: 95.\n- Pembagi: 4.\n\n**Ditanya:** Hasil bagi dan sisa dari pembagian bersusun $95 : 4$.\n\n**Langkah Penyelesaian:**\n1. Bagi angka puluhan: $9 : 4 = 2$ sisa 1, karena $2 \\times 4 = 8$ dan $9 - 8 = 1$.\n2. Turunkan angka satuan 5 sehingga sisa 1 menjadi bilangan 15.\n3. Bagi 15 dengan 4: $15 : 4 = 3$ sisa 3, karena $3 \\times 4 = 12$ dan $15 - 12 = 3$.\n4. Hasil bagi adalah gabungan 2 dan 3 yaitu 23 dengan sisa 3. Periksa: $23 \\times 4 + 3 = 92 + 3 = 95$.\n\n**Jawaban:** Hasilnya adalah 23 sisa 3 (Opsi C)."
        },
        {
          "id": "sd4-b1-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah perpustakaan memiliki 4.350 buku cerita dan 2.875 buku pelajaran. Jumlah seluruh buku di perpustakaan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "7.125 buku"
            },
            {
              "key": "B",
              "text": "7.225 buku"
            },
            {
              "key": "C",
              "text": "7.235 buku"
            },
            {
              "key": "D",
              "text": "6.225 buku"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jumlahkan kedua jenis buku: $4.350 + 2.875$.",
          "bestSolution": "**Diketahui:**\n- Banyak buku cerita: 4.350 buku.\n- Banyak buku pelajaran: 2.875 buku.\n\n**Ditanya:** Jumlah seluruh buku di perpustakaan.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan kedua jenis buku dengan penjumlahan bersusun:\n- Satuan: $0 + 5 = 5$.\n- Puluhan: $5 + 7 = 12$, tulis 2 dan simpan 1.\n- Ratusan: $1 + 3 + 8 = 12$, tulis 2 dan simpan 1.\n- Ribuan: $1 + 4 + 2 = 7$.\n2. Hasil yang diperoleh dari ribuan sampai satuan adalah 7.225. Periksa: $7.225 - 2.875 = 4.350$.\n$$4.350 + 2.875 = 7.225$$\n\n**Jawaban:** Jumlah seluruh buku adalah 7.225 buku (Opsi B)."
        },
        {
          "id": "sd4-b1-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Doni memiliki uang tabungan sebesar Rp8.500,00. Ia membeli buku tulis seharga Rp3.750,00. Sisa uang tabungan Doni adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp4.750,00"
            },
            {
              "key": "B",
              "text": "Rp4.650,00"
            },
            {
              "key": "C",
              "text": "Rp5.250,00"
            },
            {
              "key": "D",
              "text": "Rp4.850,00"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kurangkan saldo awal dengan harga pembelian: $8.500 - 3.750$.",
          "bestSolution": "**Diketahui:**\n- Uang tabungan Doni: Rp8.500,00.\n- Harga buku tulis: Rp3.750,00.\n\n**Ditanya:** Sisa uang tabungan Doni setelah membeli buku tulis.\n\n**Langkah Penyelesaian:**\n1. Sisa uang diperoleh dengan mengurangkan harga buku dari tabungan awal:\n$$8.500 - 3.750$$\n2. Lakukan pengurangan bersusun:\n- Satuan: $0 - 0 = 0$.\n- Puluhan: $0 - 5$ tidak cukup, pinjam dari ratusan menjadi $10 - 5 = 5$.\n- Ratusan: setelah dipinjam tersisa 4, maka $4 - 7$ tidak cukup, pinjam dari ribuan menjadi $14 - 7 = 7$.\n- Ribuan: setelah dipinjam tersisa 7, maka $7 - 3 = 4$.\n3. Hasilnya adalah 4.750. Periksa: $4.750 + 3.750 = 8.500$.\n\n**Jawaban:** Sisa uang tabungan Doni adalah Rp4.750,00 (Opsi A)."
        },
        {
          "id": "sd4-b1-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah toko roti mengemas 8 kotak kue setiap hari. Jika setiap kotak berisi 24 kue, berapa butir kue yang diproduksi toko tersebut dalam 5 hari?",
          "options": [
            {
              "key": "A",
              "text": "940 kue"
            },
            {
              "key": "B",
              "text": "960 kue"
            },
            {
              "key": "C",
              "text": "920 kue"
            },
            {
              "key": "D",
              "text": "860 kue"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung banyak kue per hari ($8 \\times 24$), lalu kalikan dengan 5 hari.",
          "bestSolution": "**Diketahui:**\n- Setiap hari toko mengemas 8 kotak kue.\n- Setiap kotak berisi 24 kue.\n- Lama produksi: 5 hari.\n\n**Ditanya:** Banyak kue yang diproduksi dalam 5 hari.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak kue yang diproduksi dalam satu hari:\n$$8 \\times 24 = 192 \\text{ kue}$$\n2. Kalikan produksi harian dengan banyak hari:\n$$192 \\times 5 = 960 \\text{ kue}$$\n3. Jadi, dalam 5 hari toko memproduksi 960 kue. Periksa kembali: $960 : 5 = 192$ dan $192 : 8 = 24$.\n\n**Jawaban:** Toko tersebut memproduksi 960 kue dalam 5 hari (Opsi B)."
        },
        {
          "id": "sd4-b1-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Koperasi sekolah menerima 120 buku tulis yang akan dibagikan sama banyak kepada 8 kelas. Berapa buku tulis yang diterima setiap kelas?",
          "options": [
            {
              "key": "A",
              "text": "14 buku"
            },
            {
              "key": "B",
              "text": "16 buku"
            },
            {
              "key": "C",
              "text": "12 buku"
            },
            {
              "key": "D",
              "text": "15 buku"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan pembagian: $120 : 8$.",
          "bestSolution": "**Diketahui:**\n- Banyak buku tulis: 120 buku.\n- Banyak kelas penerima: 8 kelas.\n- Buku dibagikan sama banyak kepada setiap kelas.\n\n**Ditanya:** Banyak buku tulis yang diterima setiap kelas.\n\n**Langkah Penyelesaian:**\n1. Karena dibagikan sama banyak, gunakan operasi pembagian:\n$$120 : 8$$\n2. Bagi bilangan 120 dengan 8: angka 12 dibagi 8 menghasilkan 1 sisa 4, lalu turunkan 0 menjadi 40, dan $40 : 8 = 5$.\n3. Hasilnya adalah 15. Periksa kembali dengan perkalian: $15 \\times 8 = 120$.\n\n**Jawaban:** Setiap kelas menerima 15 buku tulis (Opsi D)."
        },
        {
          "id": "sd4-b1-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bilangan kelipatan 6 yang berada di antara 30 dan 50 adalah...",
          "options": [
            {
              "key": "A",
              "text": "36, 40, 48"
            },
            {
              "key": "B",
              "text": "36, 42, 48"
            },
            {
              "key": "C",
              "text": "32, 38, 44"
            },
            {
              "key": "D",
              "text": "36, 42, 46"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tuliskan urutan hasil perkalian bilangan tersebut secara berurutan, lalu pilih yang nilainya terletak di antara batas bawah dan batas atas yang ditentukan.",
          "bestSolution": "**Konsep:** Kelipatan suatu bilangan diperoleh dengan mengalikan bilangan tersebut dengan bilangan asli secara berurutan.\n\n**Analisis:** Kelipatan 6 dapat dihitung sebagai berikut:\n- $6 \\times 5 = 30$ (sama dengan batas bawah, jadi tidak termasuk \"di antara\").\n- $6 \\times 6 = 36$\n- $6 \\times 7 = 42$\n- $6 \\times 8 = 48$\n- $6 \\times 9 = 54$ (lebih dari 50, jadi tidak termasuk).\nKelipatan 6 yang berada di antara 30 dan 50 adalah 36, 42, dan 48. Bilangan 40 dan 46 bukan kelipatan 6 karena tidak habis dibagi 6.\n\n**Jawaban:** Kelipatan 6 yang berada di antara 30 dan 50 adalah 36, 42, 48 (Opsi B)."
        },
        {
          "id": "sd4-b1-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Aku adalah bilangan empat angka. Digit ribuanku 5, digit ratusanku 0, digit puluhanku dua kali digit satuanku. Jika digit satuanku 3, bilangan berapakah aku?",
          "options": [
            {
              "key": "A",
              "text": "5.603"
            },
            {
              "key": "B",
              "text": "5.036"
            },
            {
              "key": "C",
              "text": "5.063"
            },
            {
              "key": "D",
              "text": "5.360"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tentukan nilai dari masing-masing tempat (ribuan, ratusan, puluhan, dan satuan) satu per satu sesuai dengan informasi hubungan antar digit yang diberikan pada soal.",
          "bestSolution": "**Diketahui:**\n- Bilangan terdiri dari empat angka.\n- Digit ribuan: 5.\n- Digit ratusan: 0.\n- Digit puluhan: dua kali digit satuan.\n- Digit satuan: 3.\n\n**Ditanya:** Bilangan empat angka yang dimaksud.\n\n**Langkah Penyelesaian:**\n1. Tentukan digit puluhan dari hubungan dengan digit satuan:\n$$2 \\times 3 = 6$$\n2. Susun digit dari nilai tempat terbesar ke terkecil:\n- Ribuan: 5\n- Ratusan: 0\n- Puluhan: 6\n- Satuan: 3\n3. Gabungkan menjadi bilangan 5.063. Periksa: digit puluhan 6 memang dua kali digit satuan 3.\n\n**Jawaban:** Bilangan tersebut adalah 5.063 (Opsi C)."
        },
        {
          "id": "sd4-b1-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Tiga truk pengangkut beras memuat masing-masing 2.450 kg, 2.780 kg, dan 3.120 kg beras. Beras tersebut disimpan di gudang. Jika 4.600 kg beras sudah didistribusikan, sisa beras di gudang adalah...",
          "options": [
            {
              "key": "A",
              "text": "3.750 kg"
            },
            {
              "key": "B",
              "text": "3.650 kg"
            },
            {
              "key": "C",
              "text": "3.850 kg"
            },
            {
              "key": "D",
              "text": "3.550 kg"
            }
          ],
          "correctAnswer": "A",
          "hint": "Jumlahkan seluruh muatan beras ketiga truk, lalu kurangi dengan yang didistribusikan.",
          "bestSolution": "**Diketahui:**\n- Muatan truk pertama: 2.450 kg.\n- Muatan truk kedua: 2.780 kg.\n- Muatan truk ketiga: 3.120 kg.\n- Beras yang sudah didistribusikan: 4.600 kg.\n\n**Ditanya:** Sisa beras di gudang.\n\n**Langkah Penyelesaian:**\n1. Hitung total muatan beras ketiga truk:\n$$2.450 + 2.780 + 3.120$$\n$$2.450 + 2.780 = 5.230$$\n$$5.230 + 3.120 = 8.350 \\text{ kg}$$\n2. Kurangkan beras yang sudah didistribusikan dari total muatan:\n$$8.350 - 4.600 = 3.750 \\text{ kg}$$\n3. Periksa kembali: $3.750 + 4.600 = 8.350$.\n\n**Jawaban:** Sisa beras di gudang adalah 3.750 kg (Opsi A)."
        },
        {
          "id": "sd4-b1-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Panitia lomba menyediakan 1.000 botol minuman. Setiap pos minum diisi 135 botol. Jika terdapat 7 pos minum, berapa botol minuman yang tersisa di ruang panitia?",
          "options": [
            {
              "key": "A",
              "text": "65 botol"
            },
            {
              "key": "B",
              "text": "45 botol"
            },
            {
              "key": "C",
              "text": "55 botol"
            },
            {
              "key": "D",
              "text": "75 botol"
            }
          ],
          "correctAnswer": "C",
          "hint": "Hitung total air di pos minum ($7 \\times 135$), lalu kurangkan dari 1.000.",
          "bestSolution": "**Diketahui:**\n- Persediaan awal: 1.000 botol minuman.\n- Setiap pos minum diisi 135 botol.\n- Banyak pos minum: 7 pos.\n\n**Ditanya:** Banyak botol minuman yang tersisa di ruang panitia.\n\n**Langkah Penyelesaian:**\n1. Hitung total botol yang diisikan ke semua pos minum:\n$$7 \\times 135 = 945 \\text{ botol}$$\n2. Kurangkan botol yang digunakan dari persediaan awal:\n$$1.000 - 945 = 55 \\text{ botol}$$\n3. Periksa kembali: $945 + 55 = 1.000$.\n\n**Jawaban:** Botol minuman yang tersisa di ruang panitia adalah 55 botol (Opsi C)."
        },
        {
          "id": "sd4-b1-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Paman membeli 4 karung pupuk seharga Rp48.000,00 per karung dan 3 sak semen seharga Rp65.000,00 per sak. Jika Paman membayar dengan 4 lembar uang Rp100.000,00, uang kembalian yang diterima Paman adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp15.000,00"
            },
            {
              "key": "B",
              "text": "Rp17.000,00"
            },
            {
              "key": "C",
              "text": "Rp12.000,00"
            },
            {
              "key": "D",
              "text": "Rp13.000,00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung total belanja: $(4 \\times 48.000) + (3 \\times 65.000)$, lalu kurangkan dari Rp400.000,00.",
          "bestSolution": "**Diketahui:**\n- Paman membeli 4 karung pupuk seharga Rp48.000,00 per karung.\n- Paman membeli 3 sak semen seharga Rp65.000,00 per sak.\n- Paman membayar dengan 4 lembar uang Rp100.000,00.\n\n**Ditanya:** Uang kembalian yang diterima Paman.\n\n**Langkah Penyelesaian:**\n1. Hitung harga seluruh pupuk:\n$$4 \\times 48.000 = 192.000$$\n2. Hitung harga seluruh semen:\n$$3 \\times 65.000 = 195.000$$\n3. Jumlahkan total belanja:\n$$192.000 + 195.000 = 387.000$$\n4. Hitung uang yang dibayarkan:\n$$4 \\times 100.000 = 400.000$$\n5. Kurangkan total belanja dari uang yang dibayarkan:\n$$400.000 - 387.000 = 13.000$$\nJadi, kembalian Paman adalah Rp13.000,00.\n\n**Jawaban:** Uang kembalian yang diterima Paman adalah Rp13.000,00 (Opsi D)."
        },
        {
          "id": "sd4-b1-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Faktor persekutuan dari 24 dan 36 yang merupakan bilangan genap lebih dari 4 adalah...",
          "options": [
            {
              "key": "A",
              "text": "6 dan 8"
            },
            {
              "key": "B",
              "text": "8 dan 12"
            },
            {
              "key": "C",
              "text": "12 dan 18"
            },
            {
              "key": "D",
              "text": "6 dan 12"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan faktor persekutuan 24 dan 36: 1, 2, 3, 4, 6, 12. Pilih yang genap dan lebih dari 4.",
          "bestSolution": "**Konsep:** Faktor persekutuan adalah bilangan yang menjadi faktor dari dua bilangan atau lebih. Bilangan genap adalah bilangan yang habis dibagi 2.\n\n**Analisis:**\n1. Tuliskan faktor dari 24: 1, 2, 3, 4, 6, 8, 12, 24.\n2. Tuliskan faktor dari 36: 1, 2, 3, 4, 6, 9, 12, 18, 36.\n3. Faktor persekutuan 24 dan 36 adalah bilangan yang muncul di kedua daftar, yaitu 1, 2, 3, 4, 6, 12.\n4. Pilih faktor persekutuan yang merupakan bilangan genap dan lebih dari 4. Bilangan genap pada daftar tersebut adalah 2, 4, 6, 12. Yang lebih dari 4 adalah 6 dan 12. Angka 8 memang genap, tetapi bukan faktor 36.\n\n**Jawaban:** Faktor persekutuan yang genap dan lebih dari 4 adalah 6 dan 12 (Opsi D)."
        }
      ]
    },
    {
      "id": "sd4-bab2-pecahan",
      "title": "Bab 2: Pecahan",
      "summary": {
        "overview": "Pernahkah kalian memotong buah semangka manis menjadi 8 potong yang sama besar untuk dinikmati bersama keluarga di siang hari yang terik? Jika kalian memakan 3 potong semangka dari 8 potong yang tersedia, kalian telah memakan $\\frac{3}{8}$ bagian semangka. Begitu pula saat memotong kue martabak atau membagi selembar kertas origami, kita memanfaatkan konsep Pecahan.\n\nPecahan adalah cara matematis untuk menyatakan bagian dari satu kesatuan utuh atau bagian dari suatu kelompok benda. Angka di atas tanda per disebut Pembilang (menunjukkan berapa banyak bagian yang diambil atau diarsir), sedangkan angka di bawahnya disebut Penyebut (menunjukkan berapa banyak potongan sama besar dalam satu kesatuan utuh).\n\nDalam dunia memasak, konstruksi bangunan, dan perdagangan sejak zaman Mesir kuno, pecahan digunakan untuk menakar bahan secara presisi agar tidak berlebih maupun kurang. Bab ini menuntun siswa Kelas 4 memahami konsep pecahan senilai dengan bantuan model gambar arsiran konkret, menyederhanakan pecahan dengan membagi FPB pembilang dan penyebut, membandingkan pecahan berpenyebut sama dan berbeda, mengenal bentuk pecahan campuran (seperti $1\\frac{1}{2}$), serta melakukan penjumlahan dan pengurangan pecahan berpenyebut sama secara terampil.",
        "coreConcepts": [
          "Konsep Pembilang dan Penyebut: Pada bentuk pecahan $\\frac{a}{b}$, $a$ adalah pembilang dan $b$ adalah penyebut ($b \\neq 0$). Penyebut menunjukkan jumlah pembagian potongan utuh.",
          "Pecahan Senilai: Pecahan yang memiliki nilai yang sama besar meskipun angkanya berbeda. Diperoleh dengan mengalikan atau membagi pembilang dan penyebut dengan angka yang sama: $\\frac{a}{b} = \\frac{a \\times k}{b \\times k}$.",
          "Menyederhanakan Pecahan: Membagi pembilang dan penyebut dengan bilangan yang sama (FPB) sampai pecahan tidak dapat dibagi lagi.",
          "Membandingkan Pecahan: Pada pecahan berpenyebut sama, bandingkan langsung pembilangnya (pembilang lebih besar berarti pecahannya lebih besar). Pada pecahan beda penyebut, gunakan perkalian silang: $\\frac{a}{b}$ vs $\\frac{c}{d} \\implies a \\times d$ vs $b \\times c$.",
          "Penjumlahan & Pengurangan Berpenyebut Sama: Jumlahkan atau kurangkan pembilangnya saja, penyebutnya tetap: $\\frac{a}{c} \\pm \\frac{b}{c} = \\frac{a \\pm b}{c}$."
        ],
        "workedExamples": [
          {
            "title": "Mencari Pecahan Senilai dengan Model Luas",
            "problem": "Tentukan dua pecahan yang senilai dengan $\\frac{2}{3}$.",
            "solution": "Langkah 1: Kalikan pembilang dan penyebut dengan angka 2:\n$$\\frac{2 \\times 2}{3 \\times 2} = \\frac{4}{6}$$\n\nLangkah 2: Kalikan pembilang dan penyebut dengan angka 3:\n$$\\frac{2 \\times 3}{3 \\times 3} = \\frac{6}{9}$$\nPecahan yang senilai dengan $\\frac{2}{3}$ adalah **$\\frac{4}{6}$** dan **$\\frac{6}{9}$**."
          },
          {
            "title": "Operasi Penjumlahan Pecahan Berpenyebut Sama",
            "problem": "Ibu memotong kue bolu menjadi 8 bagian sama besar. Kakak memakan $\\frac{2}{8}$ bagian dan adik memakan $\\frac{3}{8}$ bagian. Berapa bagian kue bolu yang sudah dimakan oleh kakak dan adik seluruhnya?",
            "solution": "Langkah 1: Tuliskan operasi penjumlahannya:\n$$\\frac{2}{8} + \\frac{3}{8}$$\n\nLangkah 2: Karena penyebutnya sudah sama yaitu 8, cukup jumlahkan pembilangnya:\n$$\\frac{2 + 3}{8} = \\frac{5}{8}$$\nBagian kue bolu yang sudah dimakan adalah **$\\frac{5}{8}$ bagian**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Pecahan Senilai",
            "formula": "\\frac{a}{b} = \\frac{a \\times k}{b \\times k}"
          },
          {
            "label": "Penjumlahan Penyebut Sama",
            "formula": "\\frac{a}{c} + \\frac{b}{c} = \\frac{a + b}{c}"
          }
        ],
        "misconceptions": [
          "Menjumlahkan penyebut pada operasi pecahan berpenyebut sama: $\\frac{1}{4} + \\frac{2}{4} \\neq \\frac{3}{8}$. Penyebutnya tetap 4 sehingga hasilnya $\\frac{3}{4}$.",
          "Mengira pecahan dengan penyebut lebih besar selalu bernilai lebih besar, padahal $\\frac{1}{8} < \\frac{1}{2}$ karena dipotong menjadi potongan yang lebih kecil-kecil."
        ],
        "tutorTip": "Bayangkan pizza: jika pizza dipotong jadi 8, ukuran sepotongnya pasti jauh lebih kecil daripada pizza yang hanya dipotong jadi 2 bagian!"
      },
      "questions": [
        {
          "id": "sd4-b2-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Pecahan berikut yang senilai dengan $\\frac{1}{3}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{2}{5}$"
            },
            {
              "key": "B",
              "text": "$\\frac{3}{6}$"
            },
            {
              "key": "C",
              "text": "$\\frac{3}{9}$"
            },
            {
              "key": "D",
              "text": "$\\frac{4}{10}$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan sifat pecahan senilai dengan mengalikan pembilang dan penyebut dengan bilangan bulat yang sama.",
          "bestSolution": "**Konsep:** Pecahan senilai adalah pecahan yang nilainya sama. Pecahan senilai dapat diperoleh dengan mengalikan atau membagi pembilang dan penyebut dengan bilangan yang sama (bukan nol).\n\n**Analisis:**\n1. Kalikan pembilang dan penyebut $\\frac{1}{3}$ dengan 3:\n$$\\frac{1 \\times 3}{3 \\times 3} = \\frac{3}{9}$$\n2. Periksa pilihan lain dengan menyederhanakannya:\n- $\\frac{2}{5}$ sudah paling sederhana dan tidak sama dengan $\\frac{1}{3}$.\n- $\\frac{3}{6} = \\frac{1}{2}$, tidak sama dengan $\\frac{1}{3}$.\n- $\\frac{4}{10} = \\frac{2}{5}$, tidak sama dengan $\\frac{1}{3}$.\n\n**Jawaban:** Pecahan yang senilai dengan $\\frac{1}{3}$ adalah $\\frac{3}{9}$ (Opsi C).",
          "visual": {
            "type": "fraction-strip",
            "props": {
              "title": "Model Pecahan Senilai",
              "caption": "*1 dari 3 bagian yang sama besar",
              "totalParts": 3,
              "shadedParts": 1,
              "label": "1 / 3"
            }
          }
        },
        {
          "id": "sd4-b2-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bentuk paling sederhana dari pecahan $\\frac{6}{8}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{2}{3}$"
            },
            {
              "key": "B",
              "text": "$\\frac{1}{2}$"
            },
            {
              "key": "C",
              "text": "$\\frac{3}{5}$"
            },
            {
              "key": "D",
              "text": "$\\frac{3}{4}$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Bagi pembilang dan penyebut dengan FPB dari kedua bilangan tersebut.",
          "bestSolution": "**Diketahui:**\n- Pecahan yang akan disederhanakan: $\\frac{6}{8}$.\n\n**Ditanya:** Bentuk paling sederhana dari $\\frac{6}{8}$.\n\n**Langkah Penyelesaian:**\n1. Tentukan faktor persekutuan terbesar (FPB) dari pembilang 6 dan penyebut 8. Faktor 6 adalah 1, 2, 3, 6 dan faktor 8 adalah 1, 2, 4, 8, sehingga FPB-nya adalah 2.\n2. Bagi pembilang dan penyebut dengan FPB 2:\n$$\\frac{6 : 2}{8 : 2} = \\frac{3}{4}$$\n3. Pecahan $\\frac{3}{4}$ sudah tidak dapat dibagi lagi karena FPB dari 3 dan 4 adalah 1.\n\n**Jawaban:** Bentuk paling sederhana dari $\\frac{6}{8}$ adalah $\\frac{3}{4}$ (Opsi D).",
          "visual": {
            "type": "fraction-strip",
            "props": {
              "title": "Penyederhanaan Pecahan",
              "caption": "*6 dari 8 bagian bidang berpetak",
              "totalParts": 8,
              "shadedParts": 6,
              "label": "6 / 8"
            }
          }
        },
        {
          "id": "sd4-b2-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari operasi penjumlahan $\\frac{3}{7} + \\frac{2}{7}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{5}{14}$"
            },
            {
              "key": "B",
              "text": "$\\frac{6}{7}$"
            },
            {
              "key": "C",
              "text": "$\\frac{5}{7}$"
            },
            {
              "key": "D",
              "text": "$\\frac{1}{7}$"
            }
          ],
          "correctAnswer": "C",
          "hint": "Karena penyebutnya sudah sama, jumlahkan pembilang kedua pecahan tersebut.",
          "bestSolution": "**Diketahui:**\n- Pecahan yang dijumlahkan: $\\frac{3}{7}$ dan $\\frac{2}{7}$.\n\n**Ditanya:** Hasil dari $\\frac{3}{7} + \\frac{2}{7}$.\n\n**Langkah Penyelesaian:**\n1. Kedua pecahan memiliki penyebut yang sama, yaitu 7, sehingga penyebut hasil penjumlahan tetap 7.\n2. Jumlahkan pembilang kedua pecahan:\n$$\\frac{3}{7} + \\frac{2}{7} = \\frac{3 + 2}{7} = \\frac{5}{7}$$\n3. Pecahan $\\frac{5}{7}$ sudah paling sederhana karena 5 dan 7 tidak memiliki faktor persekutuan selain 1.\n\n**Jawaban:** Hasil penjumlahannya adalah $\\frac{5}{7}$ (Opsi C).",
          "visual": {
            "type": "fraction-strip",
            "props": {
              "title": "Penjumlahan Pecahan Berpenyebut Sama",
              "caption": "*Biru: 3/7 bagian, Oranye: 2/7 bagian",
              "totalParts": 7,
              "shadedGroups": [
                3,
                2
              ],
              "targetBadge": "Total = ?"
            }
          }
        },
        {
          "id": "sd4-b2-4",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Tanda pembanding yang tepat untuk mengisi titik-titik pada $\\frac{3}{5} \\dots \\frac{2}{5}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": ">"
            },
            {
              "key": "B",
              "text": "<"
            },
            {
              "key": "C",
              "text": "="
            },
            {
              "key": "D",
              "text": "$\\le$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Karena penyebutnya sudah sama, bandingkan nilai pembilang dari kedua pecahan.",
          "bestSolution": "**Konsep:** Untuk membandingkan dua pecahan dengan penyebut yang sama, cukup membandingkan pembilangnya. Pecahan dengan pembilang lebih besar memiliki nilai lebih besar.\n\n**Analisis:**\n1. Kedua pecahan berpenyebut sama, yaitu 5.\n2. Bandingkan pembilangnya: 3 dan 2. Karena $3 > 2$, maka:\n$$\\frac{3}{5} > \\frac{2}{5}$$\n3. Jadi, tanda pembanding yang tepat adalah $>$. Tanda $<$ akan benar bila pembilang kiri lebih kecil, tanda $=$ bila pembilangnya sama, dan $\\le$ akan benar bila pembilang kiri kurang dari atau sama dengan pembilang kanan.\n\n**Jawaban:** Tanda pembanding yang tepat adalah $>$ (Opsi A).",
          "visual": {
            "type": "fraction-strip",
            "props": {
              "title": "Perbandingan Pecahan",
              "caption": "*Arsiran 3 bagian dari 5 petak",
              "totalParts": 5,
              "shadedParts": 3,
              "label": "3 / 5"
            }
          }
        },
        {
          "id": "sd4-b2-5",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Ibu mempunyai sebuah melon utuh. Sebanyak $\\frac{2}{6}$ bagian diberikan kepada Dedi dan $\\frac{3}{6}$ bagian diberikan kepada Lani. Sisa melon Ibu sekarang adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{1}{6}$ bagian"
            },
            {
              "key": "B",
              "text": "$\\frac{2}{6}$ bagian"
            },
            {
              "key": "C",
              "text": "$\\frac{5}{6}$ bagian"
            },
            {
              "key": "D",
              "text": "$\\frac{4}{6}$ bagian"
            }
          ],
          "correctAnswer": "A",
          "hint": "Jumlahkan bagian yang diberikan kepada Dedi dan Lani, lalu kurangkan dari satu bagian utuh.",
          "bestSolution": "**Diketahui:**\n- Ibu memiliki 1 melon utuh.\n- Diberikan kepada Dedi: $\\frac{2}{6}$ bagian.\n- Diberikan kepada Lani: $\\frac{3}{6}$ bagian.\n\n**Ditanya:** Sisa melon Ibu.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan bagian melon yang sudah diberikan:\n$$\\frac{2}{6} + \\frac{3}{6} = \\frac{2 + 3}{6} = \\frac{5}{6}$$\n2. Satu melon utuh dinyatakan sebagai $\\frac{6}{6}$. Kurangkan bagian yang diberikan dari satu melon utuh:\n$$\\frac{6}{6} - \\frac{5}{6} = \\frac{6 - 5}{6} = \\frac{1}{6}$$\n3. Jadi, sisa melon Ibu adalah $\\frac{1}{6}$ bagian.\n\n**Jawaban:** Sisa melon Ibu sekarang adalah $\\frac{1}{6}$ bagian (Opsi A).",
          "visual": {
            "type": "fraction-strip",
            "props": {
              "title": "Pembagian Buah Melon",
              "caption": "*Biru: bagian Dedi (2/6), Oranye: bagian Lani (3/6)",
              "totalParts": 6,
              "shadedGroups": [
                2,
                3
              ],
              "targetBadge": "Sisa = ?"
            }
          }
        },
        {
          "id": "sd4-b2-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk pecahan paling sederhana dari $\\frac{12}{16}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{2}{3}"
            },
            {
              "key": "B",
              "text": "\\frac{6}{8}"
            },
            {
              "key": "C",
              "text": "\\frac{4}{5}"
            },
            {
              "key": "D",
              "text": "\\frac{3}{4}"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan FPB dari pembilang dan penyebut, lalu bagi keduanya dengan nilai tersebut.",
          "bestSolution": "**Diketahui:**\n- Pecahan yang akan disederhanakan: $\\frac{12}{16}$.\n\n**Ditanya:** Bentuk pecahan paling sederhana dari $\\frac{12}{16}$.\n\n**Langkah Penyelesaian:**\n1. Tentukan FPB dari 12 dan 16. Faktor 12 adalah 1, 2, 3, 4, 6, 12 dan faktor 16 adalah 1, 2, 4, 8, 16, sehingga FPB-nya adalah 4.\n2. Bagi pembilang dan penyebut dengan FPB 4:\n$$\\frac{12 : 4}{16 : 4} = \\frac{3}{4}$$\n3. Perhatikan bahwa $\\frac{6}{8}$ memang senilai dengan $\\frac{12}{16}$, tetapi belum paling sederhana karena masih bisa dibagi 2. Bentuk paling sederhananya adalah $\\frac{3}{4}$.\n\n**Jawaban:** Bentuk paling sederhana dari $\\frac{12}{16}$ adalah $\\frac{3}{4}$ (Opsi D).",
          "visual": {
            "type": "circle-fraction",
            "props": {
              "title": "Model Penyederhanaan Pecahan",
              "caption": "*12 dari 16 potongan juring lingkaran diarsir",
              "totalParts": 16,
              "shadedParts": 12,
              "targetBadge": "Bentuk Paling Sederhana = ?"
            }
          }
        },
        {
          "id": "sd4-b2-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pecahan yang senilai dengan $\\frac{2}{5}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{4}{15}"
            },
            {
              "key": "B",
              "text": "\\frac{6}{15}"
            },
            {
              "key": "C",
              "text": "\\frac{5}{10}"
            },
            {
              "key": "D",
              "text": "\\frac{6}{10}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kalikan pembilang dan penyebut dengan bilangan bulat yang sama untuk mencari pecahan senilai.",
          "bestSolution": "**Konsep:** Pecahan senilai dapat dicari dengan mengalikan pembilang dan penyebut dengan bilangan bulat yang sama.\n\n**Analisis:**\n1. Kalikan pembilang dan penyebut $\\frac{2}{5}$ dengan 3:\n$$\\frac{2 \\times 3}{5 \\times 3} = \\frac{6}{15}$$\n2. Periksa pilihan lain dengan menyederhanakannya:\n- $\\frac{4}{15}$ sudah paling sederhana dan tidak senilai dengan $\\frac{2}{5}$.\n- $\\frac{5}{10} = \\frac{1}{2}$, tidak senilai dengan $\\frac{2}{5}$.\n- $\\frac{6}{10} = \\frac{3}{5}$, tidak senilai dengan $\\frac{2}{5}$.\n\n**Jawaban:** Pecahan yang senilai dengan $\\frac{2}{5}$ adalah $\\frac{6}{15}$ (Opsi B)."
        },
        {
          "id": "sd4-b2-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari pengurangan $\\frac{6}{8} - \\frac{3}{8}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{3}{16}$"
            },
            {
              "key": "B",
              "text": "$\\frac{9}{8}$"
            },
            {
              "key": "C",
              "text": "$\\frac{2}{8}$"
            },
            {
              "key": "D",
              "text": "$\\frac{3}{8}$"
            }
          ],
          "correctAnswer": "D",
          "hint": "Karena penyebutnya sudah sama, kurangkan pembilang kedua pecahan tersebut.",
          "bestSolution": "**Diketahui:**\n- Pecahan yang dikurangkan: $\\frac{6}{8}$ dan $\\frac{3}{8}$.\n\n**Ditanya:** Hasil dari $\\frac{6}{8} - \\frac{3}{8}$.\n\n**Langkah Penyelesaian:**\n1. Kedua pecahan memiliki penyebut yang sama, yaitu 8, sehingga penyebut hasil pengurangan tetap 8.\n2. Kurangkan pembilang kedua pecahan:\n$$\\frac{6}{8} - \\frac{3}{8} = \\frac{6 - 3}{8} = \\frac{3}{8}$$\n3. Hasil $\\frac{3}{8}$ sudah paling sederhana karena FPB dari 3 dan 8 adalah 1.\n\n**Jawaban:** Hasil pengurangannya adalah $\\frac{3}{8}$ (Opsi D)."
        },
        {
          "id": "sd4-b2-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil pengurangan pecahan $\\frac{7}{9} - \\frac{4}{9}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{3}{0}"
            },
            {
              "key": "B",
              "text": "\\frac{11}{9}"
            },
            {
              "key": "C",
              "text": "\\frac{3}{9} = \\frac{1}{3}"
            },
            {
              "key": "D",
              "text": "\\frac{2}{9}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kurangkan pembilang pecahan yang berpenyebut sama, lalu sederhanakan hasilnya jika perlu.",
          "bestSolution": "**Diketahui:**\n- Pecahan yang dikurangkan: $\\frac{7}{9}$ dan $\\frac{4}{9}$.\n\n**Ditanya:** Hasil pengurangan $\\frac{7}{9} - \\frac{4}{9}$ dalam bentuk paling sederhana.\n\n**Langkah Penyelesaian:**\n1. Karena penyebutnya sama, kurangkan pembilangnya dan pertahankan penyebut 9:\n$$\\frac{7}{9} - \\frac{4}{9} = \\frac{7 - 4}{9} = \\frac{3}{9}$$\n2. Sederhanakan hasil dengan membagi pembilang dan penyebut dengan FPB-nya, yaitu 3:\n$$\\frac{3 : 3}{9 : 3} = \\frac{1}{3}$$\n3. Jadi, hasil akhirnya adalah $\\frac{1}{3}$. Pilihan yang menunjukkan $\\frac{3}{9}$ sekaligus $\\frac{1}{3}$ adalah jawaban yang benar.\n\n**Jawaban:** Hasil pengurangan tersebut adalah $\\frac{3}{9} = \\frac{1}{3}$ (Opsi C)."
        },
        {
          "id": "sd4-b2-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk pecahan campuran dari $\\frac{11}{4}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "3 \\frac{1}{4}"
            },
            {
              "key": "B",
              "text": "2 \\frac{3}{4}"
            },
            {
              "key": "C",
              "text": "2 \\frac{1}{4}"
            },
            {
              "key": "D",
              "text": "1 \\frac{7}{4}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Bagi pembilang dengan penyebut untuk mendapatkan hasil bagi sebagai bilangan bulat dan sisa sebagai pembilang pecahan.",
          "bestSolution": "**Diketahui:**\n- Pecahan tidak biasa yang akan diubah: $\\frac{11}{4}$.\n\n**Ditanya:** Bentuk pecahan campuran dari $\\frac{11}{4}$.\n\n**Langkah Penyelesaian:**\n1. Bagi pembilang 11 dengan penyebut 4 untuk mendapatkan bilangan bulat dan sisanya:\n$$11 : 4 = 2 \\text{ sisa } 3$$\n2. Bilangan bulat hasil bagi menjadi bagian bulat, sedangkan sisa 3 menjadi pembilang dan penyebut tetap 4:\n$$\\frac{11}{4} = 2\\frac{3}{4}$$\n3. Periksa kembali dengan mengubah ke pecahan biasa: $2\\frac{3}{4} = \\frac{2 \\times 4 + 3}{4} = \\frac{11}{4}$.\n\n**Jawaban:** Bentuk pecahan campurannya adalah $2\\frac{3}{4}$ (Opsi B)."
        },
        {
          "id": "sd4-b2-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Ibu membeli semangka lalu memotongnya menjadi 8 bagian sama besar. Kakak memakan 2 potong dan Adik memakan 3 potong. Bagian semangka yang telah dimakan adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{3}{8}"
            },
            {
              "key": "B",
              "text": "\\frac{5}{8}"
            },
            {
              "key": "C",
              "text": "\\frac{6}{8}"
            },
            {
              "key": "D",
              "text": "\\frac{4}{8}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jumlahkan bagian yang dimakan oleh Kakak dan Adik.",
          "bestSolution": "**Diketahui:**\n- Semangka dipotong menjadi 8 bagian sama besar.\n- Kakak memakan 2 potong, yang berarti $\\frac{2}{8}$ bagian.\n- Adik memakan 3 potong, yang berarti $\\frac{3}{8}$ bagian.\n\n**Ditanya:** Bagian semangka yang telah dimakan Kakak dan Adik.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan bagian yang dimakan dengan penyebut yang sama:\n$$\\frac{2}{8} + \\frac{3}{8} = \\frac{2 + 3}{8} = \\frac{5}{8}$$\n2. Pecahan $\\frac{5}{8}$ sudah paling sederhana karena FPB dari 5 dan 8 adalah 1.\n3. Jadi, bagian semangka yang telah dimakan adalah $\\frac{5}{8}$ bagian.\n\n**Jawaban:** Bagian semangka yang telah dimakan adalah $\\frac{5}{8}$ (Opsi B)."
        },
        {
          "id": "sd4-b2-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Ibu memotong sebuah semangka menjadi 8 bagian sama besar. Kakak memakan 2 potong dan Adik memakan 3 potong. Sisa bagian semangka yang belum dimakan adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{3}{8}"
            },
            {
              "key": "B",
              "text": "\\frac{5}{8}"
            },
            {
              "key": "C",
              "text": "\\frac{2}{8}"
            },
            {
              "key": "D",
              "text": "\\frac{1}{8}"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kurangkan jumlah seluruh bagian dengan total bagian yang sudah dimakan.",
          "bestSolution": "**Diketahui:**\n- Semangka dipotong menjadi 8 bagian sama besar.\n- Kakak memakan 2 potong dan Adik memakan 3 potong.\n\n**Ditanya:** Sisa bagian semangka yang belum dimakan.\n\n**Langkah Penyelesaian:**\n1. Hitung bagian yang sudah dimakan:\n$$\\frac{2}{8} + \\frac{3}{8} = \\frac{5}{8}$$\n2. Seluruh semangka dinyatakan sebagai $\\frac{8}{8}$. Kurangkan bagian yang sudah dimakan:\n$$\\frac{8}{8} - \\frac{5}{8} = \\frac{8 - 5}{8} = \\frac{3}{8}$$\n3. Jadi, sisa semangka yang belum dimakan adalah $\\frac{3}{8}$ bagian.\n\n**Jawaban:** Sisa bagian semangka yang belum dimakan adalah $\\frac{3}{8}$ (Opsi A)."
        },
        {
          "id": "sd4-b2-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk desimal dari pecahan $\\frac{3}{4}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "0,50"
            },
            {
              "key": "B",
              "text": "0,25"
            },
            {
              "key": "C",
              "text": "0,75"
            },
            {
              "key": "D",
              "text": "0,34"
            }
          ],
          "correctAnswer": "C",
          "hint": "Ubah penyebut pecahan menjadi kelipatan 10, 100, atau seterusnya.",
          "bestSolution": "**Diketahui:**\n- Pecahan yang akan diubah ke desimal: $\\frac{3}{4}$.\n\n**Ditanya:** Bentuk desimal dari $\\frac{3}{4}$.\n\n**Langkah Penyelesaian:**\n1. Ubah penyebut 4 menjadi 100 dengan mengalikan pembilang dan penyebut dengan 25:\n$$\\frac{3 \\times 25}{4 \\times 25} = \\frac{75}{100}$$\n2. Pecahan berpenyebut 100 sama dengan dua angka di belakang koma:\n$$\\frac{75}{100} = 0{,}75$$\n3. Jadi, bentuk desimal dari $\\frac{3}{4}$ adalah 0,75.\n\n**Jawaban:** Bentuk desimal dari $\\frac{3}{4}$ adalah 0,75 (Opsi C)."
        },
        {
          "id": "sd4-b2-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk pecahan persen dari $\\frac{1}{5}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "25%"
            },
            {
              "key": "B",
              "text": "20%"
            },
            {
              "key": "C",
              "text": "15%"
            },
            {
              "key": "D",
              "text": "10%"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kalikan pembilang dan penyebut dengan bilangan yang sama agar penyebutnya menjadi 100.",
          "bestSolution": "**Diketahui:**\n- Pecahan yang akan diubah ke persen: $\\frac{1}{5}$.\n\n**Ditanya:** Bentuk persen dari $\\frac{1}{5}$.\n\n**Langkah Penyelesaian:**\n1. Persen berarti per seratus, sehingga ubah penyebut 5 menjadi 100 dengan mengalikan pembilang dan penyebut dengan 20:\n$$\\frac{1 \\times 20}{5 \\times 20} = \\frac{20}{100}$$\n2. Pecahan $\\frac{20}{100}$ sama dengan 20 persen:\n$$\\frac{20}{100} = 20\\%$$\n3. Jadi, bentuk persen dari $\\frac{1}{5}$ adalah 20%.\n\n**Jawaban:** Bentuk persennya adalah 20% (Opsi B).",
          "visual": {
            "type": "fraction-strip",
            "props": {
              "title": "Model Pecahan 1/5",
              "caption": "*1 dari 5 bagian yang sama besar diarsir",
              "totalParts": 5,
              "shadedParts": 1,
              "targetBadge": "Persen = ?"
            }
          }
        },
        {
          "id": "sd4-b2-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Tanda pertidaksamaan yang tepat untuk mengisi $\\frac{3}{5} \\dots \\frac{4}{7}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "<"
            },
            {
              "key": "B",
              "text": "="
            },
            {
              "key": "C",
              "text": "\\le"
            },
            {
              "key": "D",
              "text": ">"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan cara kali silang atau samakan penyebut terlebih dahulu untuk membandingkan kedua pecahan.",
          "bestSolution": "**Konsep:** Untuk membandingkan dua pecahan dengan penyebut berbeda, dapat digunakan perkalian silang: $\\frac{a}{b}$ dan $\\frac{c}{d}$ dibandingkan dengan melihat hasil $a \\times d$ dan $c \\times b$.\n\n**Analisis:**\n1. Bandingkan $\\frac{3}{5}$ dan $\\frac{4}{7}$ dengan perkalian silang:\n- Hasil kiri: $3 \\times 7 = 21$.\n- Hasil kanan: $4 \\times 5 = 20$.\n2. Karena $21 > 20$, maka:\n$$\\frac{3}{5} > \\frac{4}{7}$$\n3. Jadi, tanda yang tepat adalah $>$. Tanda $<$ tidak tepat karena ruas kiri justru lebih besar, sedangkan tanda $=$ dan $\\le$ juga tidak sesuai.\n\n**Jawaban:** Tanda pertidaksamaan yang tepat adalah $>$ (Opsi D)."
        },
        {
          "id": "sd4-b2-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Ayah memiliki tali sepanjang $3\\frac{1}{2}$ meter. Ayah menggunakan tali tersebut sepanjang $1\\frac{1}{2}$ meter untuk mengikat kayu. Berapa meter sisa tali Ayah?",
          "options": [
            {
              "key": "A",
              "text": "1 meter"
            },
            {
              "key": "B",
              "text": "2,5 meter"
            },
            {
              "key": "C",
              "text": "1,5 meter"
            },
            {
              "key": "D",
              "text": "2 meter"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kurangkan bilangan bulat dengan bilangan bulat dan pecahan dengan pecahan.",
          "bestSolution": "**Diketahui:**\n- Panjang tali Ayah mula-mula: $3\\frac{1}{2}$ meter.\n- Panjang tali yang digunakan: $1\\frac{1}{2}$ meter.\n\n**Ditanya:** Sisa panjang tali Ayah.\n\n**Langkah Penyelesaian:**\n1. Kurangkan bagian bilangan bulat dengan bilangan bulat dan bagian pecahan dengan pecahan:\n$$3\\frac{1}{2} - 1\\frac{1}{2} = (3 - 1) + \\left(\\frac{1}{2} - \\frac{1}{2}\\right)$$\n2. Hitung setiap bagian:\n$$= 2 + 0 = 2 \\text{ meter}$$\n3. Periksa kembali: $1\\frac{1}{2} + 2 = 3\\frac{1}{2}$. Jadi, sisa tali Ayah adalah 2 meter.\n\n**Jawaban:** Sisa tali Ayah adalah 2 meter (Opsi D)."
        },
        {
          "id": "sd4-b2-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Urutan pecahan $\\frac{1}{2}$, $\\frac{3}{4}$, $\\frac{2}{5}$ dari yang terkecil ke terbesar adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{1}{2}, \\frac{2}{5}, \\frac{3}{4}"
            },
            {
              "key": "B",
              "text": "\\frac{2}{5}, \\frac{1}{2}, \\frac{3}{4}"
            },
            {
              "key": "C",
              "text": "\\frac{3}{4}, \\frac{1}{2}, \\frac{2}{5}"
            },
            {
              "key": "D",
              "text": "\\frac{2}{5}, \\frac{3}{4}, \\frac{1}{2}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Samakan penyebut atau ubah ke bentuk desimal terlebih dahulu untuk membandingkan.",
          "bestSolution": "**Diketahui:**\n- Pecahan yang akan diurutkan: $\\frac{1}{2}$, $\\frac{3}{4}$, dan $\\frac{2}{5}$.\n\n**Ditanya:** Urutan pecahan dari yang terkecil ke terbesar.\n\n**Langkah Penyelesaian:**\n1. Ubah setiap pecahan ke bentuk desimal agar mudah dibandingkan:\n- $\\frac{1}{2} = 0{,}50$\n- $\\frac{3}{4} = 0{,}75$\n- $\\frac{2}{5} = \\frac{4}{10} = 0{,}40$\n2. Urutkan nilai desimal dari terkecil ke terbesar:\n$$0{,}40 < 0{,}50 < 0{,}75$$\n3. Kembalikan ke bentuk pecahan semula sehingga urutannya menjadi $\\frac{2}{5}$, $\\frac{1}{2}$, $\\frac{3}{4}$.\n\n**Jawaban:** Urutan dari terkecil ke terbesar adalah $\\frac{2}{5}, \\frac{1}{2}, \\frac{3}{4}$ (Opsi B)."
        },
        {
          "id": "sd4-b2-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah botol berisi $\\frac{4}{5}$ liter minyak goreng. Ibu menuangkan $\\frac{1}{5}$ liter ke dalam wajan. Kemudian Bibi menambahkan $\\frac{2}{5}$ liter minyak ke botol tersebut. Berapa liter minyak dalam botol sekarang?",
          "options": [
            {
              "key": "A",
              "text": "1 liter"
            },
            {
              "key": "B",
              "text": "1 1/5 liter"
            },
            {
              "key": "C",
              "text": "3/5 liter"
            },
            {
              "key": "D",
              "text": "4/5 liter"
            }
          ],
          "correctAnswer": "A",
          "hint": "Lakukan operasi penjumlahan dan pengurangan pecahan berpenyebut sama secara berurutan dari kiri.",
          "bestSolution": "**Diketahui:**\n- Isi botol mula-mula: $\\frac{4}{5}$ liter minyak goreng.\n- Minyak yang dituangkan ke wajan: $\\frac{1}{5}$ liter.\n- Minyak yang ditambahkan Bibi: $\\frac{2}{5}$ liter.\n\n**Ditanya:** Banyak minyak dalam botol sekarang.\n\n**Langkah Penyelesaian:**\n1. Kurangkan minyak yang dituangkan dari isi botol mula-mula:\n$$\\frac{4}{5} - \\frac{1}{5} = \\frac{3}{5} \\text{ liter}$$\n2. Tambahkan minyak yang diberikan Bibi:\n$$\\frac{3}{5} + \\frac{2}{5} = \\frac{5}{5} \\text{ liter}$$\n3. Sederhanakan hasilnya:\n$$\\frac{5}{5} = 1 \\text{ liter}$$\nJadi, minyak dalam botol sekarang adalah 1 liter.\n\n**Jawaban:** Minyak dalam botol sekarang adalah 1 liter (Opsi A)."
        },
        {
          "id": "sd4-b2-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Siti mempunyai pita sepanjang $\\frac{7}{10}$ meter, sedangkan Dayu mempunyai pita sepanjang $\\frac{3}{5}$ meter. Selisih panjang pita Siti dan Dayu adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{1}{10} meter"
            },
            {
              "key": "B",
              "text": "\\frac{4}{10} meter"
            },
            {
              "key": "C",
              "text": "\\frac{2}{10} meter"
            },
            {
              "key": "D",
              "text": "\\frac{1}{5} meter"
            }
          ],
          "correctAnswer": "A",
          "hint": "Samakan penyebut kedua pecahan terlebih dahulu sebelum menghitung selisihnya.",
          "bestSolution": "**Diketahui:**\n- Panjang pita Siti: $\\frac{7}{10}$ meter.\n- Panjang pita Dayu: $\\frac{3}{5}$ meter.\n\n**Ditanya:** Selisih panjang pita Siti dan Dayu.\n\n**Langkah Penyelesaian:**\n1. Samakan penyebut kedua pecahan. Penyebut 5 diubah menjadi 10 dengan mengalikan pembilang dan penyebut dengan 2:\n$$\\frac{3}{5} = \\frac{3 \\times 2}{5 \\times 2} = \\frac{6}{10}$$\n2. Kurangkan kedua pecahan berpenyebut sama:\n$$\\frac{7}{10} - \\frac{6}{10} = \\frac{7 - 6}{10} = \\frac{1}{10} \\text{ meter}$$\n3. Jadi, selisih panjang pita mereka adalah $\\frac{1}{10}$ meter.\n\n**Jawaban:** Selisih panjang pita Siti dan Dayu adalah $\\frac{1}{10}$ meter (Opsi A)."
        },
        {
          "id": "sd4-b2-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Di dalam keranjang terdapat 30 buah apel. Sebanyak $\\frac{2}{5}$ bagian dari apel tersebut berwarna merah dan sisanya berwarna hijau. Berapa banyak apel yang berwarna hijau?",
          "options": [
            {
              "key": "A",
              "text": "12 buah"
            },
            {
              "key": "B",
              "text": "15 buah"
            },
            {
              "key": "C",
              "text": "18 buah"
            },
            {
              "key": "D",
              "text": "20 buah"
            }
          ],
          "correctAnswer": "C",
          "hint": "Hitung jumlah bagian apel merah terlebih dahulu, lalu kurangkan dari total seluruh apel.",
          "bestSolution": "**Diketahui:**\n- Banyak apel seluruhnya: 30 buah.\n- Bagian apel merah: $\\frac{2}{5}$ dari seluruh apel.\n- Sisanya adalah apel hijau.\n\n**Ditanya:** Banyak apel yang berwarna hijau.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak apel merah dengan mengalikan bagiannya dengan jumlah seluruh apel:\n$$\\frac{2}{5} \\times 30 = 2 \\times 6 = 12 \\text{ buah}$$\n2. Kurangkan apel merah dari seluruh apel untuk mendapatkan apel hijau:\n$$30 - 12 = 18 \\text{ buah}$$\n3. Cara lain: bagian apel hijau adalah $1 - \\frac{2}{5} = \\frac{3}{5}$, sehingga $\\frac{3}{5} \\times 30 = 18$ buah. Hasilnya sama.\n\n**Jawaban:** Banyak apel yang berwarna hijau adalah 18 buah (Opsi C)."
        }
      ]
    },
    {
      "id": "sd4-bab3-pola-gambar-bilangan",
      "title": "Bab 3: Pola Gambar dan Pola Bilangan",
      "summary": {
        "overview": "Pernahkah kalian mengamati susunan batu bata pada dinding rumah atau corak ubin teras yang dipasang berselang-seling secara rapi? Mengapa susunannya tampak indah dan teratur dipandang mata? Keteraturan visual tersebut tercipta karena adanya hukum perulangan yang dinamakan Pola Gambar dan Pola Bilangan.\n\nDalam matematika dan sains komputer, pola membantu kita mengenali aturan di balik urutan kejadian dan memprediksi apa yang akan terjadi selanjutnya. Ketika kita berhitung loncat 2, 4, 6, 8, kita sedang menggunakan pola bilangan membesar dengan aturan penambahan 2. Sebaliknya, saat jam hitung mundur peluncuran roket menghitung 10, 9, 8, 7, kita menggunakan pola bilangan mengecil dengan aturan pengurangan 1. Irama ketukan musik marching band dan detak jantung manusia pun beroperasi berdasarkan pola keteraturan yang serupa.\n\nBab ini menuntun siswa Kelas 4 mengenali dan mendeskripsikan pola gambar yang berulang atau bertambah, menemukan aturan loncatan pola bilangan membesar (penjumlahan) dan mengecil (pengurangan), memprediksi bentuk gambar atau bilangan suku berikutnya, serta melatih kemampuan bernalar logis melalui teka-teki pola korek api dan susunan manik-manik secara menyenangkan.",
        "coreConcepts": [
          "Pola Gambar Membesar & Mengecil: Urutan gambar benda geometris atau objek yang jumlahnya bertambah atau berkurang dengan aturan keteraturan yang sama.",
          "Pola Bilangan Membesar: Barisan bilangan yang nilainya semakin besar karena memiliki aturan penambahan yang tetap, contoh: $3, 6, 9, 12, \\dots$ (aturan: bertambah 3).",
          "Pola Bilangan Mengecil: Barisan bilangan yang nilainya semakin kecil karena memiliki aturan pengurangan yang tetap, contoh: $20, 16, 12, 8, \\dots$ (aturan: berkurang 4).",
          "Menentukan Nilai Suku Berikutnya: Menemukan selisih (beda) antara dua suku yang berurutan, lalu menerapkan selisih tersebut untuk mencari bilangan berikutnya."
        ],
        "workedExamples": [
          {
            "title": "Menentukan Bilangan Selanjutnya pada Pola Membesar",
            "problem": "Tentukan dua bilangan berikutnya dari barisan pola bilangan: $4, 9, 14, 19, \\dots$",
            "solution": "Langkah 1: Cari aturan selisih antara dua bilangan berurutan:\n$$9 - 4 = 5$$\n$$14 - 9 = 5$$\n$$19 - 14 = 5$$\nAturan polanya adalah **selalu bertambah 5**.\n\nLangkah 2: Tambahkan 5 pada suku terakhir untuk mencari suku berikutnya:\n$$19 + 5 = 24$$\n$$24 + 5 = 29$$\nDua bilangan berikutnya adalah **24 dan 29**."
          },
          {
            "title": "Pola Batang Korek Api pada Persegi Bersambung",
            "problem": "Untuk membuat 1 persegi dibutuhkan 4 batang korek api. Untuk membuat 2 persegi bersambung dibutuhkan 7 batang korek api, dan 3 persegi bersambung butuh 10 batang korek api. Berapa banyak batang korek api yang dibutuhkan untuk membuat 5 persegi bersambung?",
            "solution": "Langkah 1: Tuliskan barisan banyak korek api:\n$$4, 7, 10, \\dots$$\n\nLangkah 2: Amati perubahannya:\nSetiap penambahan 1 persegi, banyak korek api bertambah 3 batang (karena ada 1 sisi yang berimpit).\n\nLangkah 3: Lanjutkan pola sampai persegi ke-5:\n- Persegi 1: 4 batang\n- Persegi 2: $4 + 3 = 7$ batang\n- Persegi 3: $7 + 3 = 10$ batang\n- Persegi 4: $10 + 3 = 13$ batang\n- Persegi 5: $13 + 3 = 16$ batang\nBanyak korek api yang dibutuhkan adalah **16 batang**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Pola Bilangan Bertambah",
            "formula": "U_n = U_{n-1} + b"
          },
          {
            "label": "Pola Bilangan Berkurang",
            "formula": "U_n = U_{n-1} - b"
          }
        ],
        "misconceptions": [
          "Hanya memeriksa selisih dua angka pertama tanpa mengecek konsistensi pada angka-angka berikutnya.",
          "Tertukar antara pola membesar (penjumlahan) dengan pola mengecil (pengurangan)."
        ],
        "tutorTip": "Selalu kurangkan suku kedua dengan suku pertama ($U_2 - U_1$) untuk mengetahui berapa selisih loncatan polanya!"
      },
      "questions": [
        {
          "id": "sd4-b3-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bilangan berikutnya dari barisan pola $5, 9, 13, 17, \\dots$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "20"
            },
            {
              "key": "B",
              "text": "22"
            },
            {
              "key": "C",
              "text": "21"
            },
            {
              "key": "D",
              "text": "19"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tentukan selisih tetap antarsuku yang berdekatan pada barisan tersebut, lalu tambahkan selisih itu ke suku terakhir.",
          "bestSolution": "**Diketahui:**\n- Barisan bilangan: $5, 9, 13, 17, \\dots$\n\n**Ditanya:** Bilangan berikutnya dari barisan tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih antara dua suku yang berdekatan:\n- $9 - 5 = 4$\n- $13 - 9 = 4$\n- $17 - 13 = 4$\n2. Selisihnya tetap, yaitu bertambah 4 setiap suku. Jadi, aturan polanya adalah $+4$.\n3. Tambahkan 4 pada suku terakhir untuk mendapatkan suku berikutnya:\n$$17 + 4 = 21$$\n\n**Jawaban:** Bilangan berikutnya adalah 21 (Opsi C).",
          "visual": {
            "type": "number-line",
            "props": {
              "title": "Pola Barisan Bilangan",
              "caption": "*Amati keteraturan lompatan antar-bilangan",
              "items": [
                5,
                9,
                13,
                17
              ],
              "target": "?"
            }
          }
        },
        {
          "id": "sd4-b3-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Dua bilangan berikutnya dari pola bilangan mengecil $35, 30, 25, 20, \\dots$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "15 dan 5"
            },
            {
              "key": "B",
              "text": "10 dan 5"
            },
            {
              "key": "C",
              "text": "18 dan 16"
            },
            {
              "key": "D",
              "text": "15 dan 10"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kurangi 5 secara terus menerus dari suku sebelumnya.",
          "bestSolution": "**Diketahui:**\n- Barisan bilangan mengecil: $35, 30, 25, 20, \\dots$\n\n**Ditanya:** Dua bilangan berikutnya dari barisan tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih antara dua suku yang berdekatan:\n- $30 - 35 = -5$\n- $25 - 30 = -5$\n- $20 - 25 = -5$\n2. Selisihnya tetap, yaitu berkurang 5 setiap suku. Jadi, aturan polanya adalah $-5$.\n3. Kurangi suku terakhir dengan 5 untuk suku berikutnya:\n$$20 - 5 = 15$$\n4. Kurangi lagi hasilnya dengan 5:\n$$15 - 5 = 10$$\n\n**Jawaban:** Dua bilangan berikutnya adalah 15 dan 10 (Opsi D).",
          "visual": {
            "type": "number-line",
            "props": {
              "title": "Pola Barisan Bilangan Berkurang",
              "caption": "*Amati keteraturan selisih antar-bilangan yang mengecil",
              "slots": [
                {
                  "val": 35,
                  "sub": "U₁"
                },
                {
                  "val": 30,
                  "sub": "U₂"
                },
                {
                  "val": 25,
                  "sub": "U₃"
                },
                {
                  "val": 20,
                  "sub": "U₄"
                },
                {
                  "val": "?",
                  "sub": "U₅",
                  "isTarget": true
                },
                {
                  "val": "?",
                  "sub": "U₆",
                  "isTarget": true
                }
              ],
              "promptText": "Berapakah dua bilangan berikutnya pada kotak bertanda tanya?"
            }
          }
        },
        {
          "id": "sd4-b3-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Perhatikan barisan bilangan berikut: $2, 6, 10, \\dots, 18, 22$. Bilangan yang tepat untuk mengisi titik-titik tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "12"
            },
            {
              "key": "B",
              "text": "14"
            },
            {
              "key": "C",
              "text": "16"
            },
            {
              "key": "D",
              "text": "15"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan selisih antar suku yang berurutan, lalu tambahkan pada suku sebelum titik-titik.",
          "bestSolution": "**Diketahui:**\n- Barisan bilangan: $2, 6, 10, \\dots, 18, 22$.\n- Ada satu bilangan yang hilang di antara 10 dan 18.\n\n**Ditanya:** Bilangan yang tepat untuk mengisi titik-titik.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih suku-suku yang diketahui:\n- $6 - 2 = 4$\n- $10 - 6 = 4$\n2. Selisihnya tetap 4, sehingga aturan polanya adalah $+4$. Periksa dari kanan: $22 - 18 = 4$, sesuai.\n3. Tambahkan 4 pada suku sebelum titik-titik:\n$$10 + 4 = 14$$\n4. Periksa: $14 + 4 = 18$, jadi 14 cocok mengisi barisan tersebut.\n\n**Jawaban:** Bilangan yang tepat adalah 14 (Opsi B).",
          "visual": {
            "type": "number-line",
            "props": {
              "title": "Mengisi Suku Barisan yang Rumpang",
              "caption": "*Lengkapi barisan bilangan: 2, 6, 10, ..., 18, 22",
              "slots": [
                {
                  "val": 2,
                  "sub": "U₁"
                },
                {
                  "val": 6,
                  "sub": "U₂"
                },
                {
                  "val": 10,
                  "sub": "U₃"
                },
                {
                  "val": "?",
                  "sub": "U₄",
                  "isTarget": true
                },
                {
                  "val": 18,
                  "sub": "U₅"
                },
                {
                  "val": 22,
                  "sub": "U₆"
                }
              ],
              "promptText": "Berapakah bilangan yang tepat untuk mengisi posisi U₄?"
            }
          }
        },
        {
          "id": "sd4-b3-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Lani menyusun kelereng membentuk segitiga: baris pertama 1 kelereng, baris kedua 3 kelereng, baris ketiga 5 kelereng, baris keempat 7 kelereng. Banyak kelereng pada baris keenam adalah...",
          "options": [
            {
              "key": "A",
              "text": "9 kelereng"
            },
            {
              "key": "B",
              "text": "13 kelereng"
            },
            {
              "key": "C",
              "text": "11 kelereng"
            },
            {
              "key": "D",
              "text": "15 kelereng"
            }
          ],
          "correctAnswer": "C",
          "hint": "Perhatikan bahwa banyak kelereng tiap baris membentuk barisan bilangan ganjil yang bertambah 2 setiap barisnya.",
          "bestSolution": "**Diketahui:**\n- Banyak kelereng tiap baris: baris 1 = 1, baris 2 = 3, baris 3 = 5, baris 4 = 7.\n- Pola barisan membentuk bilangan ganjil.\n\n**Ditanya:** Banyak kelereng pada baris keenam.\n\n**Langkah Penyelesaian:**\n1. Tentukan selisih antarbaris:\n- $3 - 1 = 2$\n- $5 - 3 = 2$\n- $7 - 5 = 2$\nJadi, pola bertambah 2 setiap baris.\n2. Lanjutkan barisan sampai baris keenam:\n- Baris ke-5: $7 + 2 = 9$\n- Baris ke-6: $9 + 2 = 11$\n3. Jadi, baris keenam memiliki 11 kelereng. Dengan rumus suku ke-$n$ bilangan ganjil $2n - 1$: $2(6) - 1 = 11$.\n\n**Jawaban:** Banyak kelereng pada baris keenam adalah 11 kelereng (Opsi C)."
        },
        {
          "id": "sd4-b3-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Pada barisan bilangan $2, 4, 6, 8, \\dots$, pola yang digunakan adalah...",
          "options": [
            {
              "key": "A",
              "text": "Berkurang 2"
            },
            {
              "key": "B",
              "text": "Dikalikan 2"
            },
            {
              "key": "C",
              "text": "Bertambah 2"
            },
            {
              "key": "D",
              "text": "Bertambah 4"
            }
          ],
          "correctAnswer": "C",
          "hint": "Bandingkan dua suku berurutan dari kiri ke kanan untuk menemukan aturan pertambahannya.",
          "bestSolution": "**Konsep:** Pola bilangan adalah aturan yang menghubungkan satu suku dengan suku berikutnya. Pada barisan menaik, pola dapat berupa penambahan tetap.\n\n**Analisis:**\n1. Hitung selisih dua suku berurutan pada barisan $2, 4, 6, 8, \\dots$:\n- $4 - 2 = 2$\n- $6 - 4 = 2$\n- $8 - 6 = 2$\n2. Selisihnya selalu positif dan tetap, yaitu $+2$. Artinya, setiap suku diperoleh dengan menambahkan 2 pada suku sebelumnya.\n3. Pola \"berkurang 2\" tidak sesuai karena barisan menaik, \"dikalikan 2\" akan menghasilkan $2, 4, 8, 16$, dan \"bertambah 4\" akan menghasilkan $2, 6, 10, 14$.\n\n**Jawaban:** Pola yang digunakan adalah bertambah 2 (Opsi C)."
        },
        {
          "id": "sd4-b3-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dua suku berikutnya dari barisan bilangan $5, 10, 15, 20, \\dots$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "25 dan 35"
            },
            {
              "key": "B",
              "text": "25 dan 30"
            },
            {
              "key": "C",
              "text": "22 dan 27"
            },
            {
              "key": "D",
              "text": "30 dan 35"
            }
          ],
          "correctAnswer": "B",
          "hint": "Pola bilangan kelipatan 5 atau bertambah 5 secara berulang.",
          "bestSolution": "**Diketahui:**\n- Barisan bilangan: $5, 10, 15, 20, \\dots$\n\n**Ditanya:** Dua suku berikutnya dari barisan tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih dua suku berurutan:\n- $10 - 5 = 5$\n- $15 - 10 = 5$\n- $20 - 15 = 5$\n2. Selisihnya tetap 5, sehingga setiap suku berikutnya diperoleh dengan menambahkan 5.\n3. Lanjutkan barisan:\n$$20 + 5 = 25$$\n$$25 + 5 = 30$$\n4. Jadi, dua suku berikutnya adalah 25 dan 30, sesuai pola bilangan kelipatan 5.\n\n**Jawaban:** Dua suku berikutnya adalah 25 dan 30 (Opsi B)."
        },
        {
          "id": "sd4-b3-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bilangan yang tepat untuk melengkapi titik-titik pada barisan $12, 16, \\dots, 24, 28$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "20"
            },
            {
              "key": "B",
              "text": "18"
            },
            {
              "key": "C",
              "text": "22"
            },
            {
              "key": "D",
              "text": "19"
            }
          ],
          "correctAnswer": "A",
          "hint": "Hitung selisih dua suku yang berdekatan untuk menentukan pola barisan, lalu tambahkan ke suku sebelumnya.",
          "bestSolution": "**Diketahui:**\n- Barisan bilangan: $12, 16, \\dots, 24, 28$.\n- Ada satu bilangan yang hilang setelah 16.\n\n**Ditanya:** Bilangan yang tepat untuk melengkapi titik-titik.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih suku yang berdekatan dari bagian yang diketahui:\n- $16 - 12 = 4$\n- $28 - 24 = 4$\n2. Selisihnya tetap 4, sehingga aturan polanya adalah $+4$.\n3. Tambahkan 4 pada suku 16 untuk mencari bilangan yang hilang:\n$$16 + 4 = 20$$\n4. Periksa: $20 + 4 = 24$, jadi bilangan 20 cocok mengisi barisan tersebut.\n\n**Jawaban:** Bilangan yang tepat adalah 20 (Opsi A).",
          "visual": {
            "type": "number-line",
            "props": {
              "title": "Barisan Bilangan Rumpang",
              "caption": "*Lengkapi titik-titik pada barisan: 12, 16, ..., 24, 28",
              "slots": [
                {
                  "val": 12,
                  "sub": "U₁"
                },
                {
                  "val": 16,
                  "sub": "U₂"
                },
                {
                  "val": "?",
                  "sub": "U₃",
                  "isTarget": true
                },
                {
                  "val": 24,
                  "sub": "U₄"
                },
                {
                  "val": 28,
                  "sub": "U₅"
                }
              ],
              "promptText": "Berapakah bilangan yang tepat untuk mengisi posisi U₃?"
            }
          }
        },
        {
          "id": "sd4-b3-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Perhatikan barisan bilangan yang mengecil: $50, 45, 40, \\dots, 30$. Suku yang hilang adalah...",
          "options": [
            {
              "key": "A",
              "text": "36"
            },
            {
              "key": "B",
              "text": "38"
            },
            {
              "key": "C",
              "text": "32"
            },
            {
              "key": "D",
              "text": "35"
            }
          ],
          "correctAnswer": "D",
          "hint": "Perhatikan aturan pengurangan tetap pada barisan bilangan tersebut dari kiri ke kanan.",
          "bestSolution": "**Diketahui:**\n- Barisan mengecil: $50, 45, 40, \\dots, 30$.\n- Satu suku hilang di antara 40 dan 30.\n\n**Ditanya:** Suku yang hilang pada barisan tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih dua suku berurutan yang diketahui:\n- $45 - 50 = -5$\n- $40 - 45 = -5$\n2. Pola barisan adalah berkurang 5 setiap suku.\n3. Kurangi 40 dengan 5 untuk mencari suku yang hilang:\n$$40 - 5 = 35$$\n4. Periksa: $35 - 5 = 30$, jadi suku 35 cocok dengan suku terakhir yang diketahui.\n\n**Jawaban:** Suku yang hilang adalah 35 (Opsi D).",
          "visual": {
            "type": "number-line",
            "props": {
              "title": "Barisan Bilangan Berkurang",
              "caption": "*Lengkapi suku yang hilang pada barisan: 50, 45, 40, ..., 30",
              "slots": [
                {
                  "val": 50,
                  "sub": "U₁"
                },
                {
                  "val": 45,
                  "sub": "U₂"
                },
                {
                  "val": 40,
                  "sub": "U₃"
                },
                {
                  "val": "?",
                  "sub": "U₄",
                  "isTarget": true
                },
                {
                  "val": 30,
                  "sub": "U₅"
                }
              ],
              "promptText": "Berapakah suku yang hilang pada posisi U₄?"
            }
          }
        },
        {
          "id": "sd4-b3-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pada susunan batang korek api, pola ke-1 butuh 3 batang, pola ke-2 butuh 5 batang, pola ke-3 butuh 7 batang. Banyak batang korek api pada pola ke-4 adalah...",
          "options": [
            {
              "key": "A",
              "text": "8 batang"
            },
            {
              "key": "B",
              "text": "10 batang"
            },
            {
              "key": "C",
              "text": "11 batang"
            },
            {
              "key": "D",
              "text": "9 batang"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan selisih jumlah batang korek api antar pola yang berurutan.",
          "bestSolution": "**Diketahui:**\n- Banyak batang korek api membentuk pola: pola ke-1 = 3 batang, pola ke-2 = 5 batang, pola ke-3 = 7 batang.\n\n**Ditanya:** Banyak batang korek api pada pola ke-4.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih jumlah batang antarpola:\n- $5 - 3 = 2$\n- $7 - 5 = 2$\n2. Setiap pola berikutnya bertambah 2 batang.\n3. Tambahkan 2 pada banyak batang pola ke-3:\n$$7 + 2 = 9 \\text{ batang}$$\n4. Jadi, pola ke-4 membutuhkan 9 batang korek api. Dengan rumus $2n + 1$ untuk $n = 4$: $2(4) + 1 = 9$.\n\n**Jawaban:** Pola ke-4 membutuhkan 9 batang korek api (Opsi D)."
        },
        {
          "id": "sd4-b3-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Suku ke-6 dari pola bilangan ganjil $1, 3, 5, 7, \\dots$ adalah...",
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
              "text": "13"
            },
            {
              "key": "D",
              "text": "15"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus suku ke-n pada bilangan ganjil atau lanjutkan barisan hingga suku ke-6.",
          "bestSolution": "**Diketahui:**\n- Pola bilangan ganjil: $1, 3, 5, 7, \\dots$\n\n**Ditanya:** Suku ke-6 dari pola bilangan tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan beda barisan:\n- $3 - 1 = 2$\n- $5 - 3 = 2$\n- $7 - 5 = 2$\nJadi, setiap suku bertambah 2.\n2. Lanjutkan barisan sampai suku ke-6:\n- Suku ke-5: $7 + 2 = 9$\n- Suku ke-6: $9 + 2 = 11$\n3. Dengan rumus suku ke-$n$ bilangan ganjil $2n - 1$: untuk $n = 6$, diperoleh $2(6) - 1 = 11$.\n\n**Jawaban:** Suku ke-6 dari pola bilangan ganjil tersebut adalah 11 (Opsi B).",
          "visual": {
            "type": "number-line",
            "props": {
              "title": "Pola Bilangan Ganjil",
              "caption": "*Barisan ganjil berurutan: 1, 3, 5, 7, ...",
              "items": [
                1,
                3,
                5,
                7
              ],
              "targetIndex": 6,
              "target": "?",
              "promptText": "Berapakah suku ke-6 (U₆) pada kotak bertanda tanya?"
            }
          }
        },
        {
          "id": "sd4-b3-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Rani menabung setiap hari dengan pola: hari ke-1 Rp1.000, hari ke-2 Rp1.500, hari ke-3 Rp2.000, dan seterusnya. Berapa uang yang ditabung Rani pada hari ke-5?",
          "options": [
            {
              "key": "A",
              "text": "Rp2.500,00"
            },
            {
              "key": "B",
              "text": "Rp3.500,00"
            },
            {
              "key": "C",
              "text": "Rp4.000,00"
            },
            {
              "key": "D",
              "text": "Rp3.000,00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan besar penambahan tabungan setiap harinya, lalu hitung secara bertahap sampai hari ke-5.",
          "bestSolution": "**Diketahui:**\n- Tabungan hari ke-1: Rp1.000,00.\n- Tabungan hari ke-2: Rp1.500,00.\n- Tabungan hari ke-3: Rp2.000,00.\n\n**Ditanya:** Uang yang ditabung Rani pada hari ke-5.\n\n**Langkah Penyelesaian:**\n1. Tentukan selisih tabungan setiap hari:\n- $1.500 - 1.000 = 500$\n- $2.000 - 1.500 = 500$\nJadi, tabungan bertambah Rp500,00 setiap hari.\n2. Hitung tabungan hari keempat:\n$$2.000 + 500 = 2.500$$\n3. Hitung tabungan hari kelima:\n$$2.500 + 500 = 3.000$$\nJadi, tabungan hari ke-5 adalah Rp3.000,00.\n\n**Jawaban:** Uang yang ditabung Rani pada hari ke-5 adalah Rp3.000,00 (Opsi D)."
        },
        {
          "id": "sd4-b3-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Lampu hias berkedip dengan urutan warna: Merah, Kuning, Hijau, Biru, Merah, Kuning, Hijau, Biru... Warna lampu pada urutan ke-10 adalah...",
          "options": [
            {
              "key": "A",
              "text": "Kuning"
            },
            {
              "key": "B",
              "text": "Merah"
            },
            {
              "key": "C",
              "text": "Hijau"
            },
            {
              "key": "D",
              "text": "Biru"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan banyak warna dalam satu siklus pengulangan, lalu gunakan sisa pembagian untuk menentukan warna pada urutan ke-10.",
          "bestSolution": "**Diketahui:**\n- Urutan warna lampu: Merah, Kuning, Hijau, Biru, lalu berulang.\n- Satu siklus terdiri dari 4 warna.\n\n**Ditanya:** Warna lampu pada urutan ke-10.\n\n**Langkah Penyelesaian:**\n1. Bagi urutan ke-10 dengan banyak warna dalam satu siklus, yaitu 4:\n$$10 : 4 = 2 \\text{ sisa } 2$$\n2. Hasil bagi 2 berarti terjadi 2 siklus penuh, sedangkan sisa 2 menunjukkan posisi warna dalam siklus berikutnya.\n3. Urutan dalam satu siklus: 1 = Merah, 2 = Kuning, 3 = Hijau, 4 = Biru. Posisi ke-2 adalah Kuning.\n\n**Jawaban:** Warna lampu pada urutan ke-10 adalah Kuning (Opsi A)."
        },
        {
          "id": "sd4-b3-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Seorang pedagang menata jeruk membentuk piramida mini: baris paling atas 1 jeruk, baris kedua 3 jeruk, baris ketiga 5 jeruk, baris keempat 7 jeruk. Berapa total jeruk pada keempat baris tersebut?",
          "options": [
            {
              "key": "A",
              "text": "15 jeruk"
            },
            {
              "key": "B",
              "text": "18 jeruk"
            },
            {
              "key": "C",
              "text": "16 jeruk"
            },
            {
              "key": "D",
              "text": "14 jeruk"
            }
          ],
          "correctAnswer": "C",
          "hint": "Jumlahkan banyak jeruk dari baris pertama sampai baris keempat.",
          "bestSolution": "**Diketahui:**\n- Banyak jeruk tiap baris: baris 1 = 1, baris 2 = 3, baris 3 = 5, baris 4 = 7.\n\n**Ditanya:** Total jeruk pada keempat baris tersebut.\n\n**Langkah Penyelesaian:**\n1. Barisan banyak jeruk membentuk pola bilangan ganjil yang bertambah 2. Jumlahkan banyak jeruk dari baris pertama sampai baris keempat:\n$$1 + 3 + 5 + 7$$\n2. Hitung penjumlahan secara berurutan:\n$$1 + 3 = 4$$\n$$4 + 5 = 9$$\n$$9 + 7 = 16$$\n3. Jadi, total jeruk pada keempat baris adalah 16 jeruk.\n\n**Jawaban:** Total jeruk pada keempat baris tersebut adalah 16 jeruk (Opsi C)."
        },
        {
          "id": "sd4-b3-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Suku ke-7 dari barisan bilangan $3, 7, 11, 15, \\dots$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "27"
            },
            {
              "key": "B",
              "text": "25"
            },
            {
              "key": "C",
              "text": "29"
            },
            {
              "key": "D",
              "text": "31"
            }
          ],
          "correctAnswer": "A",
          "hint": "Beda pola adalah $+4$. Lanjutkan hingga suku ke-7.",
          "bestSolution": "**Diketahui:**\n- Barisan bilangan: $3, 7, 11, 15, \\dots$\n\n**Ditanya:** Suku ke-7 dari barisan tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan beda barisan:\n- $7 - 3 = 4$\n- $11 - 7 = 4$\n- $15 - 11 = 4$\nJadi, setiap suku bertambah 4.\n2. Lanjutkan barisan sampai suku ke-7:\n- Suku ke-5: $15 + 4 = 19$\n- Suku ke-6: $19 + 4 = 23$\n- Suku ke-7: $23 + 4 = 27$\n3. Dengan rumus suku ke-$n$: $3 + (n - 1) \\times 4$, untuk $n = 7$ diperoleh $3 + 6 \\times 4 = 3 + 24 = 27$.\n\n**Jawaban:** Suku ke-7 dari barisan tersebut adalah 27 (Opsi A).",
          "visual": {
            "type": "number-line",
            "props": {
              "title": "Pola Barisan Bilangan",
              "caption": "*Tentukan bilangan suku ke-7 (U₇) dari barisan: 3, 7, 11, 15, ...",
              "items": [
                3,
                7,
                11,
                15
              ],
              "targetIndex": 7,
              "target": "?",
              "promptText": "Berapakah nilai suku ke-7 (U₇) pada kotak bertanda tanya?"
            }
          }
        },
        {
          "id": "sd4-b3-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Tiga suku berikutnya dari barisan berkurang $100, 92, 84, 76, \\dots$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "68, 62, 54"
            },
            {
              "key": "B",
              "text": "70, 62, 54"
            },
            {
              "key": "C",
              "text": "66, 58, 50"
            },
            {
              "key": "D",
              "text": "68, 60, 52"
            }
          ],
          "correctAnswer": "D",
          "hint": "Pola berkurang 8 secara konsisten.",
          "bestSolution": "**Diketahui:**\n- Barisan mengecil: $100, 92, 84, 76, \\dots$\n\n**Ditanya:** Tiga suku berikutnya dari barisan tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih dua suku berurutan:\n- $92 - 100 = -8$\n- $84 - 92 = -8$\n- $76 - 84 = -8$\nJadi, setiap suku berkurang 8.\n2. Kurangi suku terakhir dengan 8 untuk mendapatkan suku berikutnya:\n$$76 - 8 = 68$$\n$$68 - 8 = 60$$\n$$60 - 8 = 52$$\n3. Jadi, tiga suku berikutnya adalah 68, 60, dan 52.\n\n**Jawaban:** Tiga suku berikutnya adalah 68, 60, 52 (Opsi D)."
        },
        {
          "id": "sd4-b3-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Perhatikan pola bilangan bertingkat: $1, 2, 4, 7, 11, \\dots$. Suku berikutnya adalah...",
          "options": [
            {
              "key": "A",
              "text": "16"
            },
            {
              "key": "B",
              "text": "15"
            },
            {
              "key": "C",
              "text": "17"
            },
            {
              "key": "D",
              "text": "18"
            }
          ],
          "correctAnswer": "A",
          "hint": "Perhatikan pola penambahan antar suku yang bertambah 1 secara terus-menerus.",
          "bestSolution": "**Diketahui:**\n- Barisan bilangan: $1, 2, 4, 7, 11, \\dots$\n\n**Ditanya:** Suku berikutnya dari barisan tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih antara dua suku berurutan:\n- $2 - 1 = 1$\n- $4 - 2 = 2$\n- $7 - 4 = 3$\n- $11 - 7 = 4$\n2. Selisihnya membentuk pola bertambah 1: 1, 2, 3, 4, sehingga selisih berikutnya adalah 5.\n3. Tambahkan selisih 5 pada suku terakhir:\n$$11 + 5 = 16$$\n4. Jadi, suku berikutnya adalah 16.\n\n**Jawaban:** Suku berikutnya dari pola bilangan tersebut adalah 16 (Opsi A)."
        },
        {
          "id": "sd4-b3-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Budi menyusun ubin hitam dan putih. Pola ubin putih mengikuti barisan: $4, 8, 12, 16, \\dots$. Berapakah banyak ubin putih pada pola ke-10?",
          "options": [
            {
              "key": "A",
              "text": "36 ubin"
            },
            {
              "key": "B",
              "text": "40 ubin"
            },
            {
              "key": "C",
              "text": "44 ubin"
            },
            {
              "key": "D",
              "text": "48 ubin"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan aturan kelipatan 4 atau rumus suku ke-n dari barisan tersebut untuk mencari pola ke-10.",
          "bestSolution": "**Diketahui:**\n- Banyak ubin putih membentuk barisan: $4, 8, 12, 16, \\dots$\n- Setiap suku merupakan kelipatan 4.\n\n**Ditanya:** Banyak ubin putih pada pola ke-10.\n\n**Langkah Penyelesaian:**\n1. Tentukan aturan barisan. Suku ke-$n$ dapat dinyatakan dengan:\n$$U_n = 4 \\times n$$\nPeriksa: $U_1 = 4$, $U_2 = 8$, $U_3 = 12$, $U_4 = 16$.\n2. Substitusikan $n = 10$ ke rumus tersebut:\n$$U_{10} = 4 \\times 10 = 40$$\n3. Jadi, banyak ubin putih pada pola ke-10 adalah 40 ubin.\n\n**Jawaban:** Banyak ubin putih pada pola ke-10 adalah 40 ubin (Opsi B)."
        },
        {
          "id": "sd4-b3-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jumlah 5 suku pertama dari barisan bilangan $2, 5, 8, 11, 14$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "40"
            },
            {
              "key": "B",
              "text": "38"
            },
            {
              "key": "C",
              "text": "42"
            },
            {
              "key": "D",
              "text": "45"
            }
          ],
          "correctAnswer": "A",
          "hint": "Jumlahkan kelima bilangan tersebut: $2 + 5 + 8 + 11 + 14$.",
          "bestSolution": "**Diketahui:**\n- Barisan bilangan: $2, 5, 8, 11, 14$.\n- Akan dihitung jumlah 5 suku pertama.\n\n**Ditanya:** Jumlah 5 suku pertama dari barisan tersebut.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan kelima suku tersebut satu per satu:\n$$2 + 5 + 8 + 11 + 14$$\n2. Hitung secara berurutan:\n$$2 + 5 = 7$$\n$$7 + 8 = 15$$\n$$15 + 11 = 26$$\n$$26 + 14 = 40$$\n3. Jadi, jumlah 5 suku pertama barisan tersebut adalah 40.\n\n**Jawaban:** Jumlah 5 suku pertama barisan tersebut adalah 40 (Opsi A)."
        },
        {
          "id": "sd4-b3-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dalam sebuah gedung pertemuan, baris pertama memiliki 12 kursi, baris kedua 15 kursi, baris ketiga 18 kursi, dan seterusnya bertambah 3 kursi setiap baris. Berapa banyak kursi pada baris ke-8?",
          "options": [
            {
              "key": "A",
              "text": "30 kursi"
            },
            {
              "key": "B",
              "text": "36 kursi"
            },
            {
              "key": "C",
              "text": "33 kursi"
            },
            {
              "key": "D",
              "text": "27 kursi"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus suku ke-n pada barisan aritmetika dengan suku awal 12 dan beda 3.",
          "bestSolution": "**Diketahui:**\n- Kursi baris pertama: 12 kursi.\n- Kursi baris kedua: 15 kursi.\n- Kursi baris ketiga: 18 kursi.\n- Setiap baris berikutnya bertambah 3 kursi.\n\n**Ditanya:** Banyak kursi pada baris ke-8.\n\n**Langkah Penyelesaian:**\n1. Barisan banyak kursi adalah barisan aritmetika dengan suku pertama $a = 12$ dan beda $b = 3$.\n2. Gunakan rumus suku ke-$n$ barisan aritmetika:\n$$U_n = a + (n - 1)b$$\n3. Substitusikan $n = 8$, $a = 12$, dan $b = 3$:\n$$U_8 = 12 + (8 - 1) \\times 3$$\n$$U_8 = 12 + 7 \\times 3 = 12 + 21 = 33$$\n4. Jadi, baris ke-8 memiliki 33 kursi.\n\n**Jawaban:** Banyak kursi pada baris ke-8 adalah 33 kursi (Opsi C)."
        },
        {
          "id": "sd4-b3-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Jika pola bilangan $a, b, c, \\dots$ memiliki aturan: 'suku berikutnya diperoleh dari dua kali suku sebelumnya dikurangi 1'. Jika suku pertama adalah 3, maka suku ke-4 adalah...",
          "options": [
            {
              "key": "A",
              "text": "9"
            },
            {
              "key": "B",
              "text": "17"
            },
            {
              "key": "C",
              "text": "33"
            },
            {
              "key": "D",
              "text": "15"
            }
          ],
          "correctAnswer": "B",
          "hint": "Terapkan aturan tersebut secara berurutan mulai dari suku pertama hingga mencapai suku keempat.",
          "bestSolution": "**Diketahui:**\n- Aturan pola: suku berikutnya sama dengan dua kali suku sebelumnya dikurangi 1.\n- Suku pertama: 3.\n- Suku-suku dinamai $a, b, c, \\dots$\n\n**Ditanya:** Suku ke-4 dari pola tersebut.\n\n**Langkah Penyelesaian:**\n1. Suku pertama $a = 3$.\n2. Hitung suku kedua dengan menerapkan aturan pada suku pertama:\n$$b = 2 \\times 3 - 1 = 6 - 1 = 5$$\n3. Hitung suku ketiga dengan menerapkan aturan pada suku kedua:\n$$c = 2 \\times 5 - 1 = 10 - 1 = 9$$\n4. Hitung suku keempat dengan menerapkan aturan pada suku ketiga:\n$$U_4 = 2 \\times 9 - 1 = 18 - 1 = 17$$\n\n**Jawaban:** Suku ke-4 dari pola bilangan tersebut adalah 17 (Opsi B)."
        }
      ]
    },
    {
      "id": "sd4-bab4-luas-volume",
      "title": "Bab 4: Pengukuran Luas dan Volume",
      "summary": {
        "overview": "Pernahkah kalian menutup permukaan meja belajar menggunakan kertas koran, atau mengisi ember mandi menggunakan gayung air sampai penuh? Saat kalian menghitung berapa lembar kertas yang dibutuhkan untuk menutupi seluruh daun meja, kalian sedang mengukur Luas. Sementara saat kalian menghitung berapa kali gayung dituang sampai ember penuh air, kalian sedang mengukur Volume. Konsep ini juga digunakan saat tukang bangunan memperkirakan banyak ubin keramik yang harus dibeli untuk memasang lantai kamar tidur secara pas tanpa kekurangan bahan.\n\nDalam tahapan belajar Fase B, pengukuran luas dan volume dimulai dari pemahaman konkret menggunakan Satuan Tidak Baku (seperti lembaran kertas, petak ubin keramik, gelas plastik, atau gayung) sebelum beralih ke Satuan Baku Persegi ($\\text{cm}^2, \\text{m}^2$) dan Kubus Satuan ($\\text{cm}^3$ atau liter). Memahami luas dan volume melatih daya spasial anak dalam memperkirakan kebutuhan ruangan, luas permukaan dinding cat, dan kapasitas penampungan tangki air.\n\nBab ini menuntun siswa Kelas 4 membedakan konsep luas (ukuran permukaan dua dimensi) dan volume (ukuran ruang isi tiga dimensi), mengukur luas bangun datar menggunakan petak satuan berpetak, mengukur volume menggunakan kubus satuan dan wadah cair, serta membiasakan siswa menggunakan satuan baku dalam pemecahan masalah sehari-hari.",
        "coreConcepts": [
          "Konsep Luas: Besaran permukaan bidang dua dimensi yang dibatasi oleh batas tepinya. Diukur dengan menghitung banyak petak satuan persegi yang menutupi bidang tersebut.",
          "Pengukuran Luas dengan Petak Satuan: Menghitung jumlah kotak persegi utuh di dalam bidang. Jika ada setengah kotak, dua setengah kotak dihitung bernilai satu kotak utuh.",
          "Konsep Volume: Kapasitas ruang tiga dimensi yang dapat ditempati oleh suatu benda atau zat cair.",
          "Pengukuran Volume dengan Kubus Satuan: Menghitung berapa banyak kubus satuan kecil yang dapat mengisi penuh sebuah kotak mainan (Volume $=$ panjang $\\times$ lebar $\\times$ tinggi)."
        ],
        "workedExamples": [
          {
            "title": "Menghitung Luas Bidang Berpetak Satuan",
            "problem": "Sebuah persegi panjang pada kertas berpetak tersusun atas 5 kotak mendatar dan 3 kotak menurun. Berapakah luas bidang tersebut dalam petak satuan?",
            "solution": "Langkah 1: Hitung banyak kotak dalam baris dan kolom:\n$$\\text{Banyak kolom mendatar} = 5$$\n$$\\text{Banyak baris menurun} = 3$$\n\nLangkah 2: Kalikan baris dengan kolom:\n$$\\text{Luas} = 5 \\times 3 = 15\\text{ petak satuan}$$\nLuas bidang tersebut adalah **15 petak satuan**."
          },
          {
            "title": "Menghitung Volume Balok Menggunakan Kubus Satuan",
            "problem": "Sebuah kotak kardus diisi kubus-kubus satuan kecil. Kotak tersebut memuat 4 kubus ke samping, 2 kubus ke belakang, dan 3 kubus ke atas. Berapakah volume kotak kardus tersebut?",
            "solution": "Langkah 1: Identifikasi panjang, lebar, dan tinggi dalam kubus satuan:\n$$p = 4, \\quad l = 2, \\quad t = 3$$\n\nLangkah 2: Kalikan ketiga dimensi untuk mencari volume:\n$$V = 4 \\times 2 \\times 3 = 8 \\times 3 = 24\\text{ kubus satuan}$$\nVolume kotak tersebut adalah **24 kubus satuan**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Luas Petak Satuan",
            "formula": "\\text{Luas} = \\text{Jumlah Petak Kotak Persegi}"
          },
          {
            "label": "Volume Kubus Satuan",
            "formula": "V = p \\times l \\times t \\text{ kubus satuan}"
          }
        ],
        "misconceptions": [
          "Tertukar antara satuan luas persegi ($\\text{cm}^2$) dengan satuan keliling ($\\text{cm}$).",
          "Menghitung volume hanya dari lapisan depan saja tanpa memperhitungkan lapisan kubus di baris belakangnya."
        ],
        "tutorTip": "Untuk menghitung volume balok kubus satuan: cukup hitung berapa kubus di lantai dasar (panjang $\\times$ lebar), lalu kalikan dengan tingginya (jumlah tumpukan lantai)!"
      },
      "questions": [
        {
          "id": "sd4-b4-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Sebuah persegi panjang pada buku berpetak memiliki panjang 6 petak satuan dan lebar 4 petak satuan. Luas persegi panjang tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "20 petak satuan"
            },
            {
              "key": "B",
              "text": "10 petak satuan"
            },
            {
              "key": "C",
              "text": "12 petak satuan"
            },
            {
              "key": "D",
              "text": "24 petak satuan"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan panjang petak dengan lebar petak: $6 \\times 4$.",
          "bestSolution": "**Diketahui:**\n- Panjang persegi panjang = 6 petak satuan.\n- Lebar persegi panjang = 4 petak satuan.\n\n**Ditanya:** Luas persegi panjang dalam petak satuan.\n\n**Langkah Penyelesaian:**\n1. Luas persegi panjang diperoleh dengan mengalikan panjang dan lebarnya:\n$$L = p \\times l$$\n2. Substitusi nilai panjang dan lebar ke dalam rumus:\n$$L = 6 \\times 4 = 24$$\n3. Artinya, persegi panjang tersebut menutupi 24 petak satuan.\n\n**Jawaban:** Luas persegi panjang tersebut adalah 24 petak satuan (Opsi D).",
          "visual": {
            "type": "unit-grid",
            "props": {
              "title": "Luas Petak Satuan",
              "caption": "*Panjang 6 petak dan lebar 4 petak satuan",
              "cols": 6,
              "rows": 4
            }
          }
        },
        {
          "id": "sd4-b4-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Sebuah wadah berbentuk balok diisi penuh dengan kubus mainan. Jika alas wadah memuat 12 kubus dan disusun setinggi 3 tumpukan, volume wadah tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "15 kubus satuan"
            },
            {
              "key": "B",
              "text": "24 kubus satuan"
            },
            {
              "key": "C",
              "text": "48 kubus satuan"
            },
            {
              "key": "D",
              "text": "36 kubus satuan"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan luas alas (12) dengan tinggi tumpukan (3): $12 \\times 3$.",
          "bestSolution": "**Diketahui:**\n- Luas alas wadah memuat 12 kubus satuan.\n- Wadah disusun setinggi 3 tumpukan kubus.\n\n**Ditanya:** Volume wadah dalam kubus satuan.\n\n**Langkah Penyelesaian:**\n1. Volume balok dapat dihitung dengan mengalikan luas alas dengan tinggi:\n$$V = \\text{luas alas} \\times \\text{tinggi}$$\n2. Substitusi nilai luas alas dan tinggi tumpukan:\n$$V = 12 \\times 3 = 36$$\n3. Jadi, wadah tersebut menampung 36 kubus satuan.\n\n**Jawaban:** Volume wadah tersebut adalah 36 kubus satuan (Opsi D).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Wadah Balok Kubus Satuan",
              "caption": "*Alas wadah memuat 12 kubus, disusun setinggi 3 tumpukan",
              "solid": "box",
              "lengthLabel": "alas: 12 kubus",
              "widthLabel": "alas",
              "heightLabel": "3 tumpuk",
              "targetLabel": "Volume = ?"
            }
          }
        },
        {
          "id": "sd4-b4-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah ember dapat diisi penuh oleh 8 gayung air. Jika 1 gayung air sama dengan 2 gelas air, maka sebuah ember dapat diisi penuh oleh berapa gelas air?",
          "options": [
            {
              "key": "A",
              "text": "10 gelas air"
            },
            {
              "key": "B",
              "text": "12 gelas air"
            },
            {
              "key": "C",
              "text": "16 gelas air"
            },
            {
              "key": "D",
              "text": "14 gelas air"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kalikan banyak gayung dengan isi gelas per gayung: $8 \\times 2$.",
          "bestSolution": "**Diketahui:**\n- Satu ember dapat diisi penuh oleh 8 gayung air.\n- Satu gayung air setara dengan 2 gelas air.\n\n**Ditanya:** Banyak gelas air untuk mengisi penuh ember.\n\n**Langkah Penyelesaian:**\n1. Karena setiap gayung berisi 2 gelas, kapasitas ember dalam gelas adalah banyak gayung dikalikan isi gelas per gayung:\n$$\\text{Volume ember} = \\text{banyak gayung} \\times \\text{isi per gayung}$$\n2. Substitusi nilai yang diketahui:\n$$\\text{Volume ember} = 8 \\times 2 = 16$$\n3. Jadi, ember dapat diisi penuh oleh 16 gelas air.\n\n**Jawaban:** Ember dapat diisi penuh oleh 16 gelas air (Opsi C)."
        },
        {
          "id": "sd4-b4-4",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Luas selembar kertas gambar adalah $200\\text{ cm}^2$. Kertas tersebut dipotong menjadi 4 bagian yang sama luasnya. Luas setiap potongan kertas adalah...",
          "options": [
            {
              "key": "A",
              "text": "$40\\text{ cm}^2$"
            },
            {
              "key": "B",
              "text": "$50\\text{ cm}^2$"
            },
            {
              "key": "C",
              "text": "$25\\text{ cm}^2$"
            },
            {
              "key": "D",
              "text": "$100\\text{ cm}^2$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Bagi luas kertas total dengan 4: $200 : 4$.",
          "bestSolution": "**Diketahui:**\n- Luas selembar kertas = $200\\text{ cm}^2$.\n- Kertas dipotong menjadi 4 bagian yang sama luasnya.\n\n**Ditanya:** Luas setiap potongan kertas.\n\n**Langkah Penyelesaian:**\n1. Karena keempat potongan sama luas, luas setiap potongan adalah luas kertas dibagi 4:\n$$\\text{Luas potongan} = \\frac{\\text{Luas kertas}}{\\text{banyak potongan}}$$\n2. Substitusi nilai yang diketahui:\n$$\\text{Luas potongan} = \\frac{200}{4} = 50\\text{ cm}^2$$\n3. Jadi, setiap potongan kertas memiliki luas $50\\text{ cm}^2$.\n\n**Jawaban:** Luas setiap potongan kertas adalah $50\\text{ cm}^2$ (Opsi B)."
        },
        {
          "id": "sd4-b4-5",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah lantai ruangan berukuran panjang 5 meter dan lebar 4 meter akan ditutup dengan ubin karpet berukuran $1\\text{ m} \\times 1\\text{ m}$. Banyak ubin karpet yang dibutuhkan adalah...",
          "options": [
            {
              "key": "A",
              "text": "20 ubin"
            },
            {
              "key": "B",
              "text": "18 ubin"
            },
            {
              "key": "C",
              "text": "24 ubin"
            },
            {
              "key": "D",
              "text": "16 ubin"
            }
          ],
          "correctAnswer": "A",
          "hint": "Hitung luas lantai dengan mengalikan panjang dan lebar, lalu bagi dengan luas satu ubin karpet.",
          "bestSolution": "**Diketahui:**\n- Lantai ruangan berukuran panjang 5 meter dan lebar 4 meter.\n- Ubin karpet berukuran $1\\text{ m} \\times 1\\text{ m}$.\n\n**Ditanya:** Banyak ubin karpet yang dibutuhkan.\n\n**Langkah Penyelesaian:**\n1. Hitung luas lantai ruangan:\n$$\\text{Luas lantai} = p \\times l = 5 \\times 4 = 20\\text{ m}^2$$\n2. Hitung luas satu ubin karpet:\n$$\\text{Luas ubin} = 1 \\times 1 = 1\\text{ m}^2$$\n3. Bagi luas lantai dengan luas satu ubin:\n$$\\text{Banyak ubin} = \\frac{20}{1} = 20\\text{ ubin}$$\n4. Jadi, seluruh lantai dapat ditutup oleh 20 ubin karpet.\n\n**Jawaban:** Banyak ubin karpet yang dibutuhkan adalah 20 ubin (Opsi A).",
          "visual": {
            "type": "unit-grid",
            "props": {
              "title": "Pemasangan Ubin Lantai Ruang",
              "caption": "*Ukuran ruangan 5 petak × 4 petak",
              "cols": 5,
              "rows": 4
            }
          }
        },
        {
          "id": "sd4-b4-6",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah kotak mainan berbentuk kubus memiliki volume 64 kubus satuan. Jika panjang dan lebarnya masing-masing adalah 4 kubus satuan, tinggi kotak mainan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "8 kubus satuan"
            },
            {
              "key": "B",
              "text": "4 kubus satuan"
            },
            {
              "key": "C",
              "text": "16 kubus satuan"
            },
            {
              "key": "D",
              "text": "2 kubus satuan"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan $V = p \\times l \\times t$, lalu bagi volume balok atau kubus tersebut dengan luas alasnya ($p \\times l$).",
          "bestSolution": "**Diketahui:**\n- Volume kotak mainan = 64 kubus satuan.\n- Panjang kotak = 4 kubus satuan.\n- Lebar kotak = 4 kubus satuan.\n\n**Ditanya:** Tinggi kotak mainan.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus volume balok atau kubus:\n$$V = p \\times l \\times t$$\n2. Hitung luas alas terlebih dahulu:\n$$p \\times l = 4 \\times 4 = 16$$\n3. Substitusi volume dan luas alas, lalu cari tinggi:\n$$64 = 16 \\times t \\implies t = \\frac{64}{16} = 4\\text{ kubus satuan}$$\n4. Jadi, tinggi kotak mainan adalah 4 kubus satuan.\n\n**Jawaban:** Tinggi kotak mainan tersebut adalah 4 kubus satuan (Opsi B)."
        },
        {
          "id": "sd4-b4-7",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua buah botol sirup berukuran sama dapat mengisi penuh sebuah teko besar. Jika sebuah teko besar dapat mengisi 6 cangkir, maka 1 botol sirup setara dengan berapa cangkir?",
          "options": [
            {
              "key": "A",
              "text": "2 cangkir"
            },
            {
              "key": "B",
              "text": "3 cangkir"
            },
            {
              "key": "C",
              "text": "4 cangkir"
            },
            {
              "key": "D",
              "text": "6 cangkir"
            }
          ],
          "correctAnswer": "B",
          "hint": "Bagi banyaknya cangkir air yang mengisi penuh kedua botol dengan banyaknya botol yang digunakan.",
          "bestSolution": "**Diketahui:**\n- Dua botol sirup berukuran sama dapat mengisi penuh sebuah teko besar.\n- Satu teko besar dapat mengisi 6 cangkir.\n\n**Ditanya:** Banyak cangkir yang setara dengan 1 botol sirup.\n\n**Langkah Penyelesaian:**\n1. Volume 2 botol sama dengan volume teko, yaitu 6 cangkir.\n2. Karena kedua botol berukuran sama, kapasitas 1 botol adalah volume teko dibagi 2:\n$$\\text{Kapasitas 1 botol} = \\frac{6}{2} = 3\\text{ cangkir}$$\n3. Jadi, 1 botol sirup setara dengan 3 cangkir.\n\n**Jawaban:** 1 botol sirup setara dengan 3 cangkir (Opsi B)."
        },
        {
          "id": "sd4-b4-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah persegi panjang memiliki panjang 15 cm dan lebar 8 cm. Luas persegi panjang tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "120 cm²"
            },
            {
              "key": "B",
              "text": "110 cm²"
            },
            {
              "key": "C",
              "text": "125 cm²"
            },
            {
              "key": "D",
              "text": "46 cm²"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus luas persegi panjang: kalikan panjang dengan lebarnya ($L = p \\times l$).",
          "bestSolution": "**Diketahui:**\n- Panjang persegi panjang = 15 cm.\n- Lebar persegi panjang = 8 cm.\n\n**Ditanya:** Luas persegi panjang.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus luas persegi panjang:\n$$L = p \\times l$$\n2. Substitusi nilai panjang dan lebar:\n$$L = 15 \\times 8 = 120\\text{ cm}^2$$\n3. Jadi, persegi panjang tersebut memiliki luas $120\\text{ cm}^2$.\n\n**Jawaban:** Luas persegi panjang tersebut adalah $120\\text{ cm}^2$ (Opsi A).",
          "visual": {
            "type": "rectangle",
            "props": {
              "title": "Luas Persegi Panjang",
              "caption": "*Panjang 15 cm dan lebar 8 cm",
              "type": "rectangle",
              "dimA": "p = 15 cm",
              "dimB": "l = 8 cm",
              "targetBadge": "Luas = ? cm²"
            }
          }
        },
        {
          "id": "sd4-b4-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah persegi memiliki panjang sisi 12 cm. Luas persegi tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "124 cm²"
            },
            {
              "key": "B",
              "text": "144 cm²"
            },
            {
              "key": "C",
              "text": "48 cm²"
            },
            {
              "key": "D",
              "text": "164 cm²"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus luas persegi: kalikan panjang sisi dengan dirinya sendiri ($L = s \\times s$).",
          "bestSolution": "**Diketahui:**\n- Panjang sisi persegi = 12 cm.\n\n**Ditanya:** Luas persegi.\n\n**Langkah Penyelesaian:**\n1. Luas persegi diperoleh dengan mengalikan panjang sisi dengan dirinya sendiri:\n$$L = s \\times s = s^2$$\n2. Substitusi nilai panjang sisi:\n$$L = 12 \\times 12 = 144\\text{ cm}^2$$\n3. Jadi, persegi tersebut memiliki luas $144\\text{ cm}^2$.\n\n**Jawaban:** Luas persegi tersebut adalah $144\\text{ cm}^2$ (Opsi B).",
          "visual": {
            "type": "square",
            "props": {
              "title": "Luas Persegi",
              "caption": "*Panjang sisi bujursangkar s = 12 cm",
              "dimA": "s = 12 cm",
              "targetBadge": "Luas = ? cm²"
            }
          }
        },
        {
          "id": "sd4-b4-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Luas sebuah persegi panjang adalah 84 cm². Jika lebarnya 7 cm, maka panjangnya adalah...",
          "options": [
            {
              "key": "A",
              "text": "14 cm"
            },
            {
              "key": "B",
              "text": "11 cm"
            },
            {
              "key": "C",
              "text": "12 cm"
            },
            {
              "key": "D",
              "text": "13 cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Karena luas persegi panjang adalah $L = p \\times l$, carilah panjang dengan membagi luas terhadap lebarnya.",
          "bestSolution": "**Diketahui:**\n- Luas persegi panjang = $84\\text{ cm}^2$.\n- Lebar persegi panjang = 7 cm.\n\n**Ditanya:** Panjang persegi panjang.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus luas persegi panjang $L = p \\times l$.\n2. Untuk mencari panjang, bagi luas dengan lebar:\n$$p = \\frac{L}{l}$$\n3. Substitusi nilai yang diketahui:\n$$p = \\frac{84}{7} = 12\\text{ cm}$$\n4. Jadi, panjang persegi panjang tersebut adalah 12 cm.\n\n**Jawaban:** Panjang persegi panjang tersebut adalah 12 cm (Opsi C).",
          "visual": {
            "type": "rectangle",
            "props": {
              "title": "Mencari Panjang Persegi Panjang",
              "caption": "*Luas 84 cm² dan lebar 7 cm",
              "dimA": "p = ? cm",
              "dimB": "l = 7 cm",
              "targetBadge": "Luas = 84 cm²"
            }
          }
        },
        {
          "id": "sd4-b4-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah kubus tersusun dari kubus-kubus satuan. Jika panjang rusuknya 4 kubus satuan, volume kubus tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "16 kubus satuan"
            },
            {
              "key": "B",
              "text": "48 kubus satuan"
            },
            {
              "key": "C",
              "text": "64 kubus satuan"
            },
            {
              "key": "D",
              "text": "32 kubus satuan"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan rumus volume kubus: kalikan panjang rusuk sebanyak tiga kali ($V = s \\times s \\times s$).",
          "bestSolution": "**Diketahui:**\n- Bangun berbentuk kubus.\n- Panjang rusuk = 4 kubus satuan.\n\n**Ditanya:** Volume kubus dalam kubus satuan.\n\n**Langkah Penyelesaian:**\n1. Volume kubus dihitung dengan mengalikan panjang rusuk sebanyak tiga kali:\n$$V = s \\times s \\times s = s^3$$\n2. Kalikan dua rusuk terlebih dahulu:\n$$s \\times s = 4 \\times 4 = 16$$\n3. Kemudian kalikan dengan rusuk ketiga:\n$$V = 16 \\times 4 = 64\\text{ kubus satuan}$$\n4. Jadi, volume kubus tersebut adalah 64 kubus satuan.\n\n**Jawaban:** Volume kubus tersebut adalah 64 kubus satuan (Opsi C).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Kubus Tersusun dari Kubus Satuan",
              "caption": "*Panjang rusuk 4 kubus satuan",
              "solid": "box",
              "lengthLabel": "s = 4",
              "widthLabel": "s = 4",
              "heightLabel": "s = 4",
              "targetLabel": "Volume = ? kubus"
            }
          }
        },
        {
          "id": "sd4-b4-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah balok memiliki panjang 6 cm, lebar 4 cm, dan tinggi 5 cm. Volume balok tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "100 cm³"
            },
            {
              "key": "B",
              "text": "120 cm³"
            },
            {
              "key": "C",
              "text": "150 cm³"
            },
            {
              "key": "D",
              "text": "60 cm³"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus volume balok: kalikan panjang, lebar, dan tingginya ($V = p \\times l \\times t$).",
          "bestSolution": "**Diketahui:**\n- Panjang balok = 6 cm.\n- Lebar balok = 4 cm.\n- Tinggi balok = 5 cm.\n\n**Ditanya:** Volume balok.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus volume balok:\n$$V = p \\times l \\times t$$\n2. Hitung hasil kali panjang dan lebar terlebih dahulu:\n$$p \\times l = 6 \\times 4 = 24\\text{ cm}^2$$\n3. Kalikan dengan tinggi balok:\n$$V = 24 \\times 5 = 120\\text{ cm}^3$$\n4. Jadi, volume balok tersebut adalah $120\\text{ cm}^3$.\n\n**Jawaban:** Volume balok tersebut adalah $120\\text{ cm}^3$ (Opsi B).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Volume Balok Ruang",
              "caption": "*Panjang 6 cm, lebar 4 cm, dan tinggi 5 cm",
              "solid": "box",
              "lengthLabel": "p = 6 cm",
              "widthLabel": "l = 4 cm",
              "heightLabel": "t = 5 cm",
              "targetLabel": "Volume = ? cm³"
            }
          }
        },
        {
          "id": "sd4-b4-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Ibu menuangkan 3 botol air mineral ke dalam teko. Setiap botol berisi 500 mL. Berapa liter volume air di dalam teko tersebut?",
          "options": [
            {
              "key": "A",
              "text": "1,2 liter"
            },
            {
              "key": "B",
              "text": "1,8 liter"
            },
            {
              "key": "C",
              "text": "2,0 liter"
            },
            {
              "key": "D",
              "text": "1,5 liter"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan jumlah botol dengan isi setiap botol, lalu konversikan hasil mililiter ke liter.",
          "bestSolution": "**Diketahui:**\n- Ibu menuangkan 3 botol air mineral ke dalam teko.\n- Setiap botol berisi 500 mL.\n- $1\\text{ liter} = 1.000\\text{ mL}$.\n\n**Ditanya:** Volume air di dalam teko dalam satuan liter.\n\n**Langkah Penyelesaian:**\n1. Hitung total volume air dalam mililiter:\n$$\\text{Total volume} = 3 \\times 500 = 1.500\\text{ mL}$$\n2. Konversi mililiter ke liter dengan membagi 1.000:\n$$\\text{Volume dalam liter} = \\frac{1.500}{1.000} = 1{,}5\\text{ liter}$$\n3. Jadi, teko berisi 1,5 liter air.\n\n**Jawaban:** Volume air di dalam teko adalah 1,5 liter (Opsi D)."
        },
        {
          "id": "sd4-b4-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Kamar tidur berukuran panjang 4 meter dan lebar 3 meter akan dipasangi ubin berukuran $1\\text{ m} \\times 1\\text{ m}$. Banyak ubin yang dibutuhkan adalah...",
          "options": [
            {
              "key": "A",
              "text": "12 ubin"
            },
            {
              "key": "B",
              "text": "14 ubin"
            },
            {
              "key": "C",
              "text": "10 ubin"
            },
            {
              "key": "D",
              "text": "7 ubin"
            }
          ],
          "correctAnswer": "A",
          "hint": "Banyak ubin = Luas kamar : Luas ubin $= (4 \\times 3) : (1 \\times 1)$.",
          "bestSolution": "**Diketahui:**\n- Kamar tidur berukuran panjang 4 meter dan lebar 3 meter.\n- Ubin berukuran $1\\text{ m} \\times 1\\text{ m}$.\n\n**Ditanya:** Banyak ubin yang dibutuhkan.\n\n**Langkah Penyelesaian:**\n1. Hitung luas lantai kamar:\n$$\\text{Luas kamar} = p \\times l = 4 \\times 3 = 12\\text{ m}^2$$\n2. Hitung luas satu ubin:\n$$\\text{Luas ubin} = 1 \\times 1 = 1\\text{ m}^2$$\n3. Bagi luas kamar dengan luas satu ubin:\n$$\\text{Banyak ubin} = \\frac{12}{1} = 12\\text{ ubin}$$\n4. Jadi, lantai kamar membutuhkan 12 ubin.\n\n**Jawaban:** Banyak ubin yang dibutuhkan adalah 12 ubin (Opsi A).",
          "visual": {
            "type": "unit-grid",
            "props": {
              "title": "Pemasangan Ubin Kamar Tidur",
              "caption": "*Ruangan 4 meter × 3 meter dengan ubin 1m × 1m",
              "cols": 4,
              "rows": 3
            }
          }
        },
        {
          "id": "sd4-b4-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah wadah berbentuk balok memiliki volume 240 cm³. Jika panjangnya 8 cm dan lebarnya 6 cm, maka tinggi wadah tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "6 cm"
            },
            {
              "key": "B",
              "text": "4 cm"
            },
            {
              "key": "C",
              "text": "8 cm"
            },
            {
              "key": "D",
              "text": "5 cm"
            }
          ],
          "correctAnswer": "D",
          "hint": "Karena $V = p \\times l \\times t$, tentukan tinggi dengan membagi volume terhadap hasil kali panjang dan lebar.",
          "bestSolution": "**Diketahui:**\n- Volume wadah = $240\\text{ cm}^3$.\n- Panjang wadah = 8 cm.\n- Lebar wadah = 6 cm.\n\n**Ditanya:** Tinggi wadah.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus volume balok $V = p \\times l \\times t$.\n2. Hitung hasil kali panjang dan lebar (luas alas):\n$$p \\times l = 8 \\times 6 = 48\\text{ cm}^2$$\n3. Cari tinggi dengan membagi volume dengan luas alas:\n$$t = \\frac{V}{p \\times l} = \\frac{240}{48} = 5\\text{ cm}$$\n4. Jadi, tinggi wadah tersebut adalah 5 cm.\n\n**Jawaban:** Tinggi wadah tersebut adalah 5 cm (Opsi D).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Mencari Tinggi Wadah Balok",
              "caption": "*Volume 240 cm³, panjang 8 cm, dan lebar 6 cm",
              "solid": "box",
              "lengthLabel": "p = 8 cm",
              "widthLabel": "l = 6 cm",
              "heightLabel": "t = ? cm",
              "targetLabel": "Diketahui: V = 240 cm³"
            }
          }
        },
        {
          "id": "sd4-b4-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pak Rudi memiliki sebidang kebun berbentuk persegi panjang berukuran $20\\text{ m} \\times 15\\text{ m}$. Di tengah kebun dibuat kolam ikan berbentuk persegi dengan sisi 5 meter. Berapa luas kebun yang tersisa untuk ditanami sayur?",
          "options": [
            {
              "key": "A",
              "text": "275 m²"
            },
            {
              "key": "B",
              "text": "250 m²"
            },
            {
              "key": "C",
              "text": "280 m²"
            },
            {
              "key": "D",
              "text": "300 m²"
            }
          ],
          "correctAnswer": "A",
          "hint": "Luas sisa = Luas kebun - Luas kolam ikan $= (20 \\times 15) - (5 \\times 5)$.",
          "bestSolution": "**Diketahui:**\n- Kebun berbentuk persegi panjang berukuran $20\\text{ m} \\times 15\\text{ m}$.\n- Di tengah kebun dibuat kolam berbentuk persegi dengan sisi 5 meter.\n\n**Ditanya:** Luas kebun yang tersisa untuk ditanami sayur.\n\n**Langkah Penyelesaian:**\n1. Hitung luas seluruh kebun:\n$$\\text{Luas kebun} = 20 \\times 15 = 300\\text{ m}^2$$\n2. Hitung luas kolam ikan:\n$$\\text{Luas kolam} = 5 \\times 5 = 25\\text{ m}^2$$\n3. Kurangkan luas kolam dari luas kebun untuk mendapatkan luas sisa:\n$$\\text{Luas sisa} = 300 - 25 = 275\\text{ m}^2$$\n4. Jadi, kebun yang tersisa untuk ditanami sayur seluas $275\\text{ m}^2$.\n\n**Jawaban:** Luas kebun yang tersisa adalah $275\\text{ m}^2$ (Opsi A)."
        },
        {
          "id": "sd4-b4-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah akuarium berbentuk balok memiliki ukuran panjang 50 cm, lebar 30 cm, dan tinggi 40 cm. Jika akuarium tersebut baru terisi air setengah bagian, berapa cm³ air yang ada di dalam akuarium?",
          "options": [
            {
              "key": "A",
              "text": "60.000 cm³"
            },
            {
              "key": "B",
              "text": "15.000 cm³"
            },
            {
              "key": "C",
              "text": "45.000 cm³"
            },
            {
              "key": "D",
              "text": "30.000 cm³"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung volume penuh akuarium dengan mengalikan panjang, lebar, dan tinggi, lalu ambil setengah bagiannya.",
          "bestSolution": "**Diketahui:**\n- Akuarium berbentuk balok dengan panjang 50 cm, lebar 30 cm, dan tinggi 40 cm.\n- Akuarium terisi air setengah bagian.\n\n**Ditanya:** Volume air di dalam akuarium dalam $\\text{cm}^3$.\n\n**Langkah Penyelesaian:**\n1. Hitung volume penuh akuarium:\n$$V_{\\text{penuh}} = p \\times l \\times t = 50 \\times 30 \\times 40$$\n2. Kalikan bertahap: $50 \\times 30 = 1.500$, lalu $1.500 \\times 40 = 60.000\\text{ cm}^3$.\n3. Karena air hanya mengisi setengah bagian:\n$$V_{\\text{air}} = \\frac{1}{2} \\times 60.000 = 30.000\\text{ cm}^3$$\n4. Jadi, air di dalam akuarium sebanyak $30.000\\text{ cm}^3$.\n\n**Jawaban:** Volume air di dalam akuarium adalah $30.000\\text{ cm}^3$ (Opsi D).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Akuarium Balok Terisi Air Setengah",
              "caption": "*Panjang 50 cm, lebar 30 cm, dan tinggi 40 cm",
              "solid": "box",
              "lengthLabel": "p = 50 cm",
              "widthLabel": "l = 30 cm",
              "heightLabel": "t = 40 cm",
              "targetLabel": "Setengah Isi = ?"
            }
          }
        },
        {
          "id": "sd4-b4-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua buah kubus memiliki perbandingan panjang rusuk 1 : 2. Jika panjang rusuk kubus kecil adalah 3 cm, berapakah volume kubus besar?",
          "options": [
            {
              "key": "A",
              "text": "54 cm³"
            },
            {
              "key": "B",
              "text": "108 cm³"
            },
            {
              "key": "C",
              "text": "216 cm³"
            },
            {
              "key": "D",
              "text": "72 cm³"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tentukan panjang rusuk kubus besar berdasarkan perbandingannya dengan kubus kecil, lalu hitung volumenya.",
          "bestSolution": "**Diketahui:**\n- Perbandingan panjang rusuk kubus kecil dan kubus besar = $1 : 2$.\n- Panjang rusuk kubus kecil = 3 cm.\n\n**Ditanya:** Volume kubus besar.\n\n**Langkah Penyelesaian:**\n1. Tentukan panjang rusuk kubus besar dari perbandingan:\n$$s_{\\text{besar}} = \\frac{2}{1} \\times 3 = 6\\text{ cm}$$\n2. Gunakan rumus volume kubus:\n$$V = s \\times s \\times s$$\n3. Substitusi rusuk kubus besar:\n$$V = 6 \\times 6 \\times 6 = 36 \\times 6 = 216\\text{ cm}^3$$\n4. Jadi, volume kubus besar adalah $216\\text{ cm}^3$.\n\n**Jawaban:** Volume kubus besar adalah $216\\text{ cm}^3$ (Opsi C)."
        },
        {
          "id": "sd4-b4-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Lantai sebuah aula berukuran $10\\text{ m} \\times 8\\text{ m}$ akan ditutup karpet berbentuk persegi dengan sisi 2 meter. Berapa banyak karpet yang diperlukan agar seluruh lantai tertutup rapi tanpa tumpang tindih?",
          "options": [
            {
              "key": "A",
              "text": "25 karpet"
            },
            {
              "key": "B",
              "text": "18 karpet"
            },
            {
              "key": "C",
              "text": "20 karpet"
            },
            {
              "key": "D",
              "text": "40 karpet"
            }
          ],
          "correctAnswer": "C",
          "hint": "Bagi luas lantai aula dengan luas satu buah karpet persegi.",
          "bestSolution": "**Diketahui:**\n- Lantai aula berukuran $10\\text{ m} \\times 8\\text{ m}$.\n- Karpet berbentuk persegi dengan panjang sisi 2 meter.\n\n**Ditanya:** Banyak karpet agar seluruh lantai tertutup.\n\n**Langkah Penyelesaian:**\n1. Hitung luas lantai aula:\n$$\\text{Luas lantai} = 10 \\times 8 = 80\\text{ m}^2$$\n2. Hitung luas satu karpet:\n$$\\text{Luas karpet} = 2 \\times 2 = 4\\text{ m}^2$$\n3. Bagi luas lantai dengan luas satu karpet:\n$$\\text{Banyak karpet} = \\frac{80}{4} = 20\\text{ karpet}$$\n4. Jadi, diperlukan 20 karpet untuk menutup seluruh lantai.\n\n**Jawaban:** Banyak karpet yang diperlukan adalah 20 karpet (Opsi C)."
        },
        {
          "id": "sd4-b4-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah bak mandi berbentuk kubus dengan panjang rusuk bagian dalam 80 cm terisi air penuh. Jika air tersebut digunakan mandi sebanyak 112.000 cm³, berapakah sisa air di dalam bak mandi dalam satuan liter?",
          "options": [
            {
              "key": "A",
              "text": "400 liter"
            },
            {
              "key": "B",
              "text": "412 liter"
            },
            {
              "key": "C",
              "text": "380 liter"
            },
            {
              "key": "D",
              "text": "512 liter"
            }
          ],
          "correctAnswer": "A",
          "hint": "Hitung volume total bak mandi kubus, kurangi dengan air yang digunakan, lalu konversikan hasilnya dari cm³ ke liter.",
          "bestSolution": "**Diketahui:**\n- Bak mandi berbentuk kubus dengan panjang rusuk 80 cm.\n- Bak terisi air penuh, lalu digunakan mandi sebanyak $112.000\\text{ cm}^3$.\n- $1\\text{ liter} = 1.000\\text{ cm}^3$.\n\n**Ditanya:** Sisa air di dalam bak dalam satuan liter.\n\n**Langkah Penyelesaian:**\n1. Hitung volume total bak mandi:\n$$V = 80 \\times 80 \\times 80 = 512.000\\text{ cm}^3$$\n2. Kurangi dengan air yang digunakan:\n$$V_{\\text{sisa}} = 512.000 - 112.000 = 400.000\\text{ cm}^3$$\n3. Konversi sisa volume dari $\\text{cm}^3$ ke liter:\n$$V_{\\text{sisa}} = \\frac{400.000}{1.000} = 400\\text{ liter}$$\n4. Jadi, sisa air di dalam bak mandi adalah 400 liter.\n\n**Jawaban:** Sisa air di dalam bak mandi adalah 400 liter (Opsi A)."
        }
      ]
    },
    {
      "id": "sd4-bab5-bangun-datar",
      "title": "Bab 5: Bangun Datar",
      "summary": {
        "overview": "Di lingkungan sekitar kita, bentuk-bentuk bangun datar menghiasi pemandangan setiap hari. Layar televisi dan papan tulis kelas berbentuk persegi panjang, rambu bahaya lalu lintas berbentuk segitiga, layang-layang yang terbang di lapangan berbentuk layang-layang, dan potongan atap rumah berbentuk trapesium. Di taman bermain, paving block tersusun rapat mengunci satu sama lain tanpa celah sedikit pun.\n\nBangun datar adalah bidang rata dua dimensi yang dibatasi oleh garis lurus atau garis lengkung. Mengamati bangun datar melatih anak-anak mengenali keteraturan geometri: menghitung banyak sisi, menghitung banyak titik sudut, dan memahami bahwa bangun datar dapat dikomposisikan (digabungkan) menjadi bentuk baru atau didekomposisikan (dipotong-potong), seperti permainan teka-teki Tangram tradisional dari kayu.\n\nPara arsitek dan insinyur teknik sipil memanfaatkan kekuatan struktur segitiga untuk membangun jembatan gantung kokoh dan kerangka atap rumah tahan gempa. Bab ini membimbing siswa Kelas 4 mengidentifikasi ciri-ciri bangun datar segibanyak beraturan dan tidak beraturan, membedakan jenis-jenis segitiga dan segiempat, menyusun beberapa bangun datar menjadi satu bentuk utuh (komposisi), serta memotong suatu bangun datar menjadi bangun-bangun datar yang lebih sederhana (dekomposisi) secara analitis.",
        "coreConcepts": [
          "Segibanyak (Poligon): Bangun tertutup yang seluruh sisinya dibatasi oleh garis lurus. Terbagi menjadi Segibanyak Beraturan (seluruh sisi sama panjang dan seluruh sudut sama besar, seperti persegi dan segitiga sama sisi) dan Segibanyak Tidak Beraturan.",
          "Jenis-Jenis Segitiga:\n- Berdasarkan panjang sisi: Segitiga Sama Sisi (3 sisi sama), Segitiga Sama Kaki (2 sisi sama), Segitiga Sembarang (ketiga sisi berbeda).\n- Berdasarkan besar sudut: Segitiga Siku-Siku (ada sudut $90^\\circ$), Segitiga Lancip (semua sudut $<90^\\circ$), Segitiga Tumpul (ada satu sudut $>90^\\circ$).",
          "Komposisi Bangun Datar: Menggabungkan dua atau lebih bangun datar untuk membentuk bangun baru (contoh: menggabungkan dua segitiga siku-siku menjadi sebuah persegi panjang).",
          "Dekomposisi Bangun Datar: Memotong atau menguraikan satu bangun datar menjadi beberapa bangun datar yang lebih kecil (contoh: memotong persegi panjang secara diagonal menjadi dua segitiga siku-siku)."
        ],
        "workedExamples": [
          {
            "title": "Mengidentifikasi Segibanyak Beraturan",
            "problem": "Manakah di antara bangun berikut yang merupakan segibanyak beraturan: (a) Persegi Panjang, (b) Persegi, (c) Jajar Genjang?",
            "solution": "Langkah 1: Ingat syarat segibanyak beraturan:\n1. Semua sisi harus sama panjang.\n2. Semua sudut harus sama besar.\n\nLangkah 2: Evaluasi masing-masing bangun:\n- Persegi panjang: sudutnya sama ($90^\\circ$), tapi sisinya tidak sama panjang (ada panjang dan lebar).\n- Persegi: keempat sisinya sama panjang DAN keempat sudutnya sama besar ($90^\\circ$).\n- Jajar genjang: sisinya tidak sama panjang dan sudutnya tidak sama besar.\n\nLangkah 3: Kesimpulan:\nBangun yang merupakan segibanyak beraturan adalah **Persegi**."
          },
          {
            "title": "Komposisi Dua Segitiga Menjadi Persegi Panjang",
            "problem": "Dua buah segitiga siku-siku yang sama dan sebangun (kongruen) dengan sisi alas 4 cm dan tinggi 3 cm digabungkan pada sisi miringnya. Bangun datar apakah yang terbentuk dan berapakah ukuran sisi-sisinya?",
            "solution": "Langkah 1: Pahami sifat penggabungan segitiga siku-siku:\nJika dua segitiga siku-siku identik digabungkan pada sisi miringnya yang sama panjang, sudut-sudut siku-siku akan saling berhadapan.\n\nLangkah 2: Bangun yang terbentuk memiliki dua pasang sisi sejajar yang sama panjang (panjang 4 cm dan lebar 3 cm) serta 4 sudut siku-siku.\nBangun yang terbentuk adalah **persegi panjang** berukuran $4\\text{ cm} \\times 3\\text{ cm}$."
          }
        ],
        "keyFormulas": [
          {
            "label": "Jumlah Sudut Segitiga",
            "formula": "\\angle A + \\angle B + \\angle C = 180^\\circ"
          },
          {
            "label": "Jumlah Sudut Segiempat",
            "formula": "\\text{Total Sudut} = 360^\\circ"
          }
        ],
        "misconceptions": [
          "Mengira persegi panjang adalah segibanyak beraturan karena keempat sudutnya siku-siku. Segibanyak beraturan mewajibkan sisinya juga harus sama panjang.",
          "Menyebut lingkaran sebagai segibanyak. Lingkaran dibatasi garis lengkung, bukan garis lurus."
        ],
        "tutorTip": "Kunci segibanyak beraturan: 'Semua sisinya sama panjang, semua sudutnya sama besar!' Contoh terbaik: Persegi dan Segitiga Sama Sisi."
      },
      "questions": [
        {
          "id": "sd4-b5-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bangun datar segibanyak beraturan yang memiliki 3 sisi sama panjang dan 3 sudut sama besar adalah...",
          "options": [
            {
              "key": "A",
              "text": "Segitiga sama sisi"
            },
            {
              "key": "B",
              "text": "Segitiga sama kaki"
            },
            {
              "key": "C",
              "text": "Segitiga siku-siku"
            },
            {
              "key": "D",
              "text": "Segitiga sembarang"
            }
          ],
          "correctAnswer": "A",
          "hint": "Segitiga dengan ketiga sisi sama panjang dan sudut masing-masing $60^\\circ$.",
          "bestSolution": "**Konsep:** Segibanyak beraturan adalah bangun datar yang semua sisinya sama panjang dan semua sudutnya sama besar.\n\n**Analisis:** Segitiga memiliki 3 sisi dan 3 sudut. Segitiga yang ketiga sisinya sama panjang dan ketiga sudutnya sama besar (masing-masing $60^\\circ$) disebut segitiga sama sisi. Segitiga sama kaki hanya memiliki dua sisi sama panjang, segitiga siku-siku memiliki satu sudut $90^\\circ$, dan segitiga sembarang memiliki tiga sisi dengan panjang berbeda. Jadi, bangun yang sesuai dengan ciri tiga sisi sama panjang dan tiga sudut sama besar adalah segitiga sama sisi.\n\n**Jawaban:** Bangun datar tersebut adalah segitiga sama sisi (Opsi A).",
          "visual": {
            "type": "triangle",
            "props": {
              "title": "Bangun Datar Apakah Ini?",
              "caption": "*Segibanyak beraturan dengan 3 sisi sama panjang dan 3 sudut sama",
              "type": "equilateral",
              "baseLabel": "sisi",
              "heightLabel": "",
              "targetBadge": "3 Sisi Sama"
            }
          }
        },
        {
          "id": "sd4-b5-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Jika sebuah persegi dipotong tepat sepanjang salah satu garis diagonalnya, maka akan dihasilkan dua bangun datar berupa...",
          "options": [
            {
              "key": "A",
              "text": "Dua persegi panjang"
            },
            {
              "key": "B",
              "text": "Dua segitiga sama sisi"
            },
            {
              "key": "C",
              "text": "Dua trapesium"
            },
            {
              "key": "D",
              "text": "Dua segitiga siku-siku sama kaki"
            }
          ],
          "correctAnswer": "D",
          "hint": "Sudut persegi adalah siku-siku ($90^\\circ$) dan kedua sisinya sama panjang.",
          "bestSolution": "**Konsep:** Persegi memiliki empat sisi sama panjang dan empat sudut siku-siku yang besarnya $90^\\circ$. Diagonal persegi menghubungkan dua titik sudut yang berhadapan dan membagi persegi menjadi dua bagian sama besar.\n\n**Analisis:** Ketika persegi dipotong sepanjang salah satu diagonalnya, setiap bagian memiliki dua sisi persegi yang sama panjang sebagai kaki dan diagonal sebagai sisi miring. Sudut antara kedua kaki tersebut adalah sudut siku-siku $90^\\circ$. Kedua bagian juga kongruen dengan dua sudut lancip sama besar, sehingga berbentuk segitiga siku-siku sama kaki. Bukan segitiga sama sisi karena sisi miring lebih panjang daripada kaki-kakinya.\n\n**Jawaban:** Potongan yang dihasilkan adalah dua segitiga siku-siku sama kaki (Opsi D)."
        },
        {
          "id": "sd4-b5-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Banyaknya sudut siku-siku yang dimiliki oleh sebuah persegi panjang adalah...",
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
              "text": "0"
            }
          ],
          "correctAnswer": "A",
          "hint": "Keempat sudut pojok pada persegi panjang berbentuk siku-siku ($90^\\circ$).",
          "bestSolution": "**Konsep:** Persegi panjang adalah segiempat dengan dua pasang sisi berhadapan yang sejajar dan sama panjang, serta keempat sudutnya siku-siku.\n\n**Analisis:** Setiap pojok persegi panjang membentuk sudut siku-siku yang besarnya $90^\\circ$. Persegi panjang memiliki empat pojok, sehingga banyak sudut siku-sikunya adalah 4. Jika keempat sudut tersebut dijumlahkan, hasilnya $4 \\times 90^\\circ = 360^\\circ$, sesuai dengan jumlah sudut dalam segiempat.\n\n**Jawaban:** Persegi panjang memiliki 4 sudut siku-siku (Opsi A).",
          "visual": {
            "type": "quadrilateral",
            "props": {
              "title": "Sudut Siku-Siku Persegi Panjang",
              "caption": "*Amati sudut pada setiap pojok persegi panjang",
              "type": "rectangle",
              "dimA": "panjang",
              "dimB": "lebar",
              "targetBadge": "Banyak Sudut = ?"
            }
          }
        },
        {
          "id": "sd4-b5-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua buah segitiga sama kaki yang berukuran sama digabungkan pada sisi alasnya yang sama panjang. Bangun datar segiempat yang terbentuk adalah...",
          "options": [
            {
              "key": "A",
              "text": "Persegi panjang"
            },
            {
              "key": "B",
              "text": "Jajar genjang"
            },
            {
              "key": "C",
              "text": "Trapesium"
            },
            {
              "key": "D",
              "text": "Belah ketupat"
            }
          ],
          "correctAnswer": "D",
          "hint": "Keempat sisi luarnya memiliki panjang yang sama karena berasal dari kaki-kaki segitiga yang sama.",
          "bestSolution": "**Konsep:** Segitiga sama kaki memiliki dua sisi kaki yang sama panjang dan sebuah alas. Jika dua segitiga sama kaki yang kongruen digabungkan pada alas yang sama, kaki-kaki keduanya menjadi sisi luar bangun baru.\n\n**Analisis:** Misalkan panjang kaki setiap segitiga adalah $s$. Setelah kedua segitiga digabungkan pada alasnya, keempat sisi luar bangun yang terbentuk masing-masing panjangnya $s$, sedangkan alas persekutuan menjadi salah satu diagonal. Segiempat yang keempat sisinya sama panjang disebut belah ketupat. Bangun ini belum tentu persegi karena sudutnya belum tentu siku-siku, dan bukan jajargenjang atau trapesium karena semua sisinya sama panjang.\n\n**Jawaban:** Bangun segiempat yang terbentuk adalah belah ketupat (Opsi D).",
          "visual": {
            "type": "kite",
            "props": {
              "title": "Dua Segitiga Sama Kaki Bergabung",
              "caption": "*Dua segitiga sama kaki digabungkan pada sisi alasnya yang berimpit",
              "dimA": "diagonal 1",
              "dimB": "diagonal 2",
              "targetBadge": "Bangun Segiempat = ?"
            }
          }
        },
        {
          "id": "sd4-b5-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bangun datar yang memiliki 3 sisi dan 3 sudut disebut...",
          "options": [
            {
              "key": "A",
              "text": "Segitiga"
            },
            {
              "key": "B",
              "text": "Segiempat"
            },
            {
              "key": "C",
              "text": "Lingkaran"
            },
            {
              "key": "D",
              "text": "Jajargenjang"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan petunjuk umum tanpa menyebutkan nama bangun secara langsung, misalnya: 'Perhatikan jumlah sisi dan sudut bangun datar tersebut.'",
          "bestSolution": "**Konsep:** Bangun datar dikelompokkan berdasarkan banyak sisi dan banyak sudutnya.\n\n**Analisis:** Bangun datar yang memiliki tepat 3 sisi dan 3 sudut disebut segitiga. Segiempat memiliki 4 sisi dan 4 sudut, lingkaran tidak memiliki sisi lurus maupun titik sudut, sedangkan jajargenjang merupakan segiempat dengan 4 sisi. Karena soal menyebutkan 3 sisi dan 3 sudut, bangun yang dimaksud adalah segitiga.\n\n**Jawaban:** Bangun datar tersebut adalah segitiga (Opsi A)."
        },
        {
          "id": "sd4-b5-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Segitiga yang ketiga sisinya sama panjang disebut segitiga...",
          "options": [
            {
              "key": "A",
              "text": "Sama kaki"
            },
            {
              "key": "B",
              "text": "Siku-siku"
            },
            {
              "key": "C",
              "text": "Sembarang"
            },
            {
              "key": "D",
              "text": "Sama sisi"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan petunjuk: 'Perhatikan kesamaan panjang dari ketiga sisi segitiga tersebut.'",
          "bestSolution": "**Konsep:** Segitiga dikelompokkan berdasarkan panjang sisinya menjadi segitiga sama sisi, segitiga sama kaki, dan segitiga sembarang.\n\n**Analisis:** Segitiga sama kaki memiliki dua sisi sama panjang, segitiga sembarang memiliki tiga sisi dengan panjang berbeda, dan segitiga siku-siku memiliki satu sudut $90^\\circ$. Segitiga yang ketiga sisinya sama panjang disebut segitiga sama sisi; akibatnya ketiga sudutnya juga sama besar, yaitu masing-masing $60^\\circ$. Jadi, nama yang tepat adalah segitiga sama sisi.\n\n**Jawaban:** Segitiga dengan ketiga sisi sama panjang disebut segitiga sama sisi (Opsi D)."
        },
        {
          "id": "sd4-b5-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jumlah besar seluruh sudut di dalam sebuah segitiga adalah...",
          "options": [
            {
              "key": "A",
              "text": "360°"
            },
            {
              "key": "B",
              "text": "180°"
            },
            {
              "key": "C",
              "text": "90°"
            },
            {
              "key": "D",
              "text": "270°"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan petunjuk: 'Ingat kembali teorema jumlah sudut dalam bidang datar segitiga.'",
          "bestSolution": "**Konsep:** Jumlah besar seluruh sudut di dalam sebuah segitiga adalah $180^\\circ$.\n\n**Analisis:** Jumlah sudut segitiga dapat dibuktikan dengan menarik garis sejajar salah satu sisi melalui titik sudut di hadapannya. Sudut-sudut yang terbentuk pada garis sejajar menempati posisi yang sama dengan ketiga sudut segitiga, sehingga ketiganya membentuk satu garis lurus. Karena satu garis lurus besarnya $180^\\circ$, jumlah ketiga sudut segitiga adalah $180^\\circ$. Nilai $360^\\circ$ adalah jumlah sudut segiempat, sedangkan $90^\\circ$ adalah besar satu sudut siku-siku.\n\n**Jawaban:** Jumlah besar seluruh sudut di dalam segitiga adalah $180^\\circ$ (Opsi B)."
        },
        {
          "id": "sd4-b5-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bangun datar segiempat yang memiliki sepasang sisi sejajar yang tidak sama panjang adalah...",
          "options": [
            {
              "key": "A",
              "text": "Jajargenjang"
            },
            {
              "key": "B",
              "text": "Belah ketupat"
            },
            {
              "key": "C",
              "text": "Trapesium"
            },
            {
              "key": "D",
              "text": "Layang-layang"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan petunjuk: 'Perhatikan sifat sejajar pada sisi-sisi bangun segiempat tersebut.'",
          "bestSolution": "**Konsep:** Segiempat dikelompokkan berdasarkan banyak pasang sisi sejajar dan panjang sisinya.\n\n**Analisis:** Jajargenjang dan belah ketupat memiliki dua pasang sisi sejajar yang sama panjang. Layang-layang tidak memiliki sisi yang sejajar. Trapesium memiliki tepat sepasang sisi sejajar, dan pada trapesium umumnya sepasang sisi sejajar tersebut tidak sama panjang. Jadi, bangun datar yang memiliki sepasang sisi sejajar yang tidak sama panjang adalah trapesium.\n\n**Jawaban:** Bangun datar tersebut adalah trapesium (Opsi C).",
          "visual": {
            "type": "trapezoid",
            "props": {
              "title": "Bangun Datar Apakah Ini?",
              "caption": "*Bangun datar segiempat dengan sepasang sisi sejajar tidak sama panjang",
              "dimA": "sisi atas a",
              "dimB": "sisi bawah b",
              "dimT": "tinggi t",
              "targetBadge": "1 Pasang Sejajar"
            }
          }
        },
        {
          "id": "sd4-b5-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Banyaknya sumbu simetri lipat pada sebuah persegi adalah...",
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
              "text": "1"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan petunjuk: 'Perhatikan garis lipat vertikal, horizontal, dan kedua diagonalnya.'",
          "bestSolution": "**Konsep:** Sumbu simetri lipat adalah garis yang membagi bangun menjadi dua bagian sama besar sehingga ketika dilipat kedua bagian saling menutupi dengan tepat.\n\n**Analisis:** Persegi memiliki empat sumbu simetri lipat, yaitu garis vertikal melalui titik tengah sisi atas dan bawah, garis horizontal melalui titik tengah sisi kiri dan kanan, serta dua garis diagonal. Setiap lipatan sepanjang garis tersebut menghasilkan dua bagian yang berimpit. Jadi, banyak sumbu simetri lipat pada persegi adalah 4.\n\n**Jawaban:** Persegi memiliki 4 sumbu simetri lipat (Opsi A)."
        },
        {
          "id": "sd4-b5-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Persegi panjang memiliki sumbu simetri lipat sebanyak...",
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
              "text": "0"
            }
          ],
          "correctAnswer": "C",
          "hint": "Persegi panjang memiliki sumbu simetri vertikal dan horizontal (diagonal bukan sumbu simetri lipat).",
          "bestSolution": "**Konsep:** Sumbu simetri lipat adalah garis yang membagi bangun menjadi dua bagian yang saling menutupi saat dilipat.\n\n**Analisis:** Persegi panjang memiliki dua sumbu simetri lipat, yaitu garis vertikal melalui titik tengah sisi panjang dan garis horizontal melalui titik tengah sisi lebar. Garis diagonal persegi panjang bukan sumbu simetri lipat karena melipat sepanjang diagonal tidak membuat kedua sisi berimpit; diagonal hanya menjadi sumbu simetri pada persegi. Jadi, banyak sumbu simetri lipat persegi panjang adalah 2.\n\n**Jawaban:** Persegi panjang memiliki 2 sumbu simetri lipat (Opsi C)."
        },
        {
          "id": "sd4-b5-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dua buah segitiga siku-siku yang sama besar disusun sehingga sisi miringnya saling berimpit. Bangun datar baru yang terbentuk adalah...",
          "options": [
            {
              "key": "A",
              "text": "Lingkaran"
            },
            {
              "key": "B",
              "text": "Segilima"
            },
            {
              "key": "C",
              "text": "Persegi panjang"
            },
            {
              "key": "D",
              "text": "Segienam"
            }
          ],
          "correctAnswer": "C",
          "hint": "Bayangkan dua potongan segitiga siku-siku yang dipasang berhadapan pada sisi terpanjangnya. Sudut siku-sikunya berada di dua pojok yang berseberangan.",
          "bestSolution": "**Konsep:** Dua segitiga siku-siku yang sama besar dan sebangun dapat digabungkan pada sisi miringnya untuk membentuk segiempat.\n\n**Analisis:** Ketika dua segitiga siku-siku yang kongruen digabungkan dengan sisi miring berimpit, sisi miring tersebut menjadi diagonal segiempat baru. Kaki-kaki segitiga membentuk dua pasang sisi berhadapan yang sejajar dan sama panjang, sedangkan sudut siku-siku kedua segitiga menempati dua pojok yang berseberangan. Bangun yang terbentuk memiliki 4 sisi dengan sisi berhadapan sama panjang dan keempat sudut siku-siku. Jika kedua kaki segitiga sama panjang, bangun itu menjadi persegi sebagai kasus khusus; secara umum bangun yang terbentuk adalah persegi panjang.\n\n**Jawaban:** Bangun datar yang terbentuk adalah persegi panjang (Opsi C)."
        },
        {
          "id": "sd4-b5-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Keliling sebuah segitiga sama sisi yang panjang sisinya 9 cm adalah...",
          "options": [
            {
              "key": "A",
              "text": "18 cm"
            },
            {
              "key": "B",
              "text": "81 cm"
            },
            {
              "key": "C",
              "text": "36 cm"
            },
            {
              "key": "D",
              "text": "27 cm"
            }
          ],
          "correctAnswer": "D",
          "hint": "Segitiga sama sisi memiliki tiga sisi sama panjang, sehingga kelilingnya adalah tiga kali panjang sisinya.",
          "bestSolution": "**Diketahui:**\n- Segitiga sama sisi memiliki tiga sisi yang sama panjang.\n- Panjang setiap sisi = 9 cm.\n\n**Ditanya:** Keliling segitiga sama sisi.\n\n**Langkah Penyelesaian:**\n1. Keliling segitiga adalah jumlah panjang ketiga sisinya. Karena ketiga sisinya sama panjang, rumusnya menjadi:\n$$K = 3 \\times s$$\n2. Substitusi panjang sisi $s = 9\\text{ cm}$:\n$$K = 3 \\times 9 = 27\\text{ cm}$$\n3. Jadi, keliling segitiga tersebut adalah 27 cm.\n\n**Jawaban:** Keliling segitiga sama sisi tersebut adalah 27 cm (Opsi D).",
          "visual": {
            "type": "triangle",
            "props": {
              "title": "Keliling Segitiga Sama Sisi",
              "caption": "*Ketiga sisi memiliki panjang yang sama (s = 9 cm)",
              "type": "equilateral",
              "baseLabel": "s = 9 cm",
              "heightLabel": "",
              "targetBadge": "Keliling = ? cm"
            }
          }
        },
        {
          "id": "sd4-b5-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bangun datar yang memiliki 4 sisi sama panjang tetapi sudut-sudutnya bukan sudut siku-siku adalah...",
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
              "text": "Jajargenjang"
            },
            {
              "key": "D",
              "text": "Layang-layang"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan petunjuk: 'Perhatikan karakteristik panjang sisi dan besar sudut yang bukan siku-siku.'",
          "bestSolution": "**Konsep:** Belah ketupat adalah segiempat yang keempat sisinya sama panjang, tetapi sudut-sudutnya tidak harus siku-siku.\n\n**Analisis:** Persegi memiliki empat sisi sama panjang dan keempat sudutnya siku-siku, sehingga tidak sesuai dengan keterangan bukan sudut siku-siku. Jajargenjang memiliki sisi berhadapan sama panjang tetapi tidak semua sisinya sama panjang. Layang-layang memiliki dua pasang sisi sama panjang yang berdekatan, bukan keempat sisinya. Belah ketupat memiliki empat sisi sama panjang dengan sudut-sudut yang umumnya bukan siku-siku. Jadi, bangun yang dimaksud adalah belah ketupat.\n\n**Jawaban:** Bangun datar tersebut adalah belah ketupat (Opsi A).",
          "visual": {
            "type": "rhombus",
            "props": {
              "title": "Bangun Datar Apakah Ini?",
              "caption": "*4 sisi sama panjang dengan sudut bukan siku-siku",
              "dimA": "diagonal 1",
              "dimB": "diagonal 2",
              "targetBadge": "4 Sisi Sama"
            }
          }
        },
        {
          "id": "sd4-b5-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Keliling sebuah persegi adalah 48 cm. Panjang sisi persegi tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "14 cm"
            },
            {
              "key": "B",
              "text": "16 cm"
            },
            {
              "key": "C",
              "text": "12 cm"
            },
            {
              "key": "D",
              "text": "10 cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Persegi memiliki empat sisi sama panjang, sehingga panjang satu sisi diperoleh dengan membagi keliling oleh 4.",
          "bestSolution": "**Diketahui:**\n- Keliling persegi = 48 cm.\n- Persegi memiliki empat sisi sama panjang.\n\n**Ditanya:** Panjang sisi persegi.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus keliling persegi:\n$$K = 4 \\times s$$\n2. Untuk mencari panjang sisi, bagi keliling dengan 4:\n$$s = \\frac{K}{4}$$\n3. Substitusi nilai keliling:\n$$s = \\frac{48}{4} = 12\\text{ cm}$$\n4. Jadi, panjang sisi persegi tersebut adalah 12 cm.\n\n**Jawaban:** Panjang sisi persegi tersebut adalah 12 cm (Opsi C).",
          "visual": {
            "type": "square",
            "props": {
              "title": "Mencari Panjang Sisi Persegi",
              "caption": "*Keliling persegi K = 48 cm",
              "dimA": "s = ? cm",
              "targetBadge": "K = 48 cm"
            }
          }
        },
        {
          "id": "sd4-b5-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Keliling persegi panjang berukuran panjang 14 cm dan lebar 6 cm adalah...",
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
              "text": "48 cm"
            },
            {
              "key": "D",
              "text": "40 cm"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus keliling persegi panjang $K = 2 \\times (p + l)$ dengan menjumlahkan panjang dan lebar terlebih dahulu.",
          "bestSolution": "**Diketahui:**\n- Panjang persegi panjang = 14 cm.\n- Lebar persegi panjang = 6 cm.\n\n**Ditanya:** Keliling persegi panjang.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus keliling persegi panjang:\n$$K = 2 \\times (p + l)$$\n2. Jumlahkan panjang dan lebar terlebih dahulu:\n$$p + l = 14 + 6 = 20\\text{ cm}$$\n3. Kalikan hasilnya dengan 2:\n$$K = 2 \\times 20 = 40\\text{ cm}$$\n4. Jadi, keliling persegi panjang tersebut adalah 40 cm.\n\n**Jawaban:** Keliling persegi panjang tersebut adalah 40 cm (Opsi D).",
          "visual": {
            "type": "rectangle",
            "props": {
              "title": "Keliling Persegi Panjang",
              "caption": "*Panjang 14 cm dan lebar 6 cm",
              "dimA": "p = 14 cm",
              "dimB": "l = 6 cm",
              "targetBadge": "Keliling = ? cm"
            }
          }
        },
        {
          "id": "sd4-b5-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah taman berbentuk segitiga sama kaki memiliki keliling 36 meter. Jika panjang sisi alasnya 10 meter, berapakah panjang masing-masing sisi kakinya?",
          "options": [
            {
              "key": "A",
              "text": "12 meter"
            },
            {
              "key": "B",
              "text": "13 meter"
            },
            {
              "key": "C",
              "text": "14 meter"
            },
            {
              "key": "D",
              "text": "11 meter"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan petunjuk: 'Kurangi keliling dengan panjang alas, lalu bagi sisanya sama rata untuk kedua kaki.'",
          "bestSolution": "**Diketahui:**\n- Taman berbentuk segitiga sama kaki dengan keliling 36 meter.\n- Panjang sisi alas = 10 meter.\n- Kedua sisi kaki sama panjang.\n\n**Ditanya:** Panjang masing-masing sisi kaki segitiga.\n\n**Langkah Penyelesaian:**\n1. Keliling segitiga sama kaki adalah jumlah alas dan dua kali panjang kaki:\n$$K = \\text{alas} + 2 \\times \\text{kaki}$$\n2. Kurangkan keliling dengan panjang alas untuk mendapatkan total panjang kedua kaki:\n$$\\text{total kaki} = 36 - 10 = 26\\text{ meter}$$\n3. Bagi dua karena kedua kaki sama panjang:\n$$\\text{satu kaki} = \\frac{26}{2} = 13\\text{ meter}$$\n4. Jadi, masing-masing sisi kakinya berukuran 13 meter.\n\n**Jawaban:** Panjang masing-masing sisi kaki taman adalah 13 meter (Opsi B).",
          "visual": {
            "type": "triangle",
            "props": {
              "title": "Taman Segitiga Sama Kaki",
              "caption": "*Keliling 36 meter dengan panjang alas 10 meter",
              "type": "isosceles",
              "baseLabel": "alas = 10 m",
              "sideLabel": "kaki = ? m",
              "targetBadge": "K = 36 m"
            }
          }
        },
        {
          "id": "sd4-b5-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Ali berlari mengelilingi lapangan sepak bola berbentuk persegi panjang berukuran $100\\text{ m} \\times 60\\text{ m}$ sebanyak 3 putaran penuh. Jarak total yang ditempuh Ali adalah...",
          "options": [
            {
              "key": "A",
              "text": "320 meter"
            },
            {
              "key": "B",
              "text": "960 meter"
            },
            {
              "key": "C",
              "text": "640 meter"
            },
            {
              "key": "D",
              "text": "1.200 meter"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunanakan petunjuk: 'Hitung keliling persegi panjang terlebih dahulu, lalu kalikan dengan jumlah putaran.'",
          "bestSolution": "**Diketahui:**\n- Lapangan berbentuk persegi panjang berukuran $100\\text{ m} \\times 60\\text{ m}$.\n- Ali berlari mengelilingi lapangan sebanyak 3 putaran penuh.\n\n**Ditanya:** Jarak total yang ditempuh Ali.\n\n**Langkah Penyelesaian:**\n1. Hitung keliling lapangan, yaitu jarak satu putaran:\n$$K = 2 \\times (p + l) = 2 \\times (100 + 60)$$\n2. Hitung nilai di dalam kurung, lalu kalikan 2:\n$$K = 2 \\times 160 = 320\\text{ m}$$\n3. Kalikan keliling dengan banyak putaran:\n$$\\text{Jarak total} = 3 \\times 320 = 960\\text{ m}$$\n4. Jadi, Ali menempuh jarak total 960 meter.\n\n**Jawaban:** Jarak total yang ditempuh Ali adalah 960 meter (Opsi B).",
          "visual": {
            "type": "rectangle",
            "props": {
              "title": "Lapangan Sepak Bola",
              "caption": "*Ukuran panjang 100 meter dan lebar 60 meter",
              "dimA": "p = 100 m",
              "dimB": "l = 60 m",
              "targetBadge": "Keliling = ? m"
            }
          }
        },
        {
          "id": "sd4-b5-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Kawat sepanjang 64 cm akan dibentuk menjadi kerangka sebuah persegi. Panjang sisi persegi yang terbentuk adalah...",
          "options": [
            {
              "key": "A",
              "text": "14 cm"
            },
            {
              "key": "B",
              "text": "18 cm"
            },
            {
              "key": "C",
              "text": "16 cm"
            },
            {
              "key": "D",
              "text": "12 cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Gunakan petunjuk: 'Bagikan total panjang kawat dengan banyaknya sisi pada persegi.'",
          "bestSolution": "**Diketahui:**\n- Kawat sepanjang 64 cm akan dibentuk menjadi kerangka persegi.\n- Panjang kawat sama dengan keliling persegi yang terbentuk.\n\n**Ditanya:** Panjang sisi persegi.\n\n**Langkah Penyelesaian:**\n1. Keliling persegi adalah 64 cm dan persegi memiliki 4 sisi yang sama panjang:\n$$K = 4 \\times s$$\n2. Cari panjang sisi dengan membagi keliling dengan 4:\n$$s = \\frac{K}{4} = \\frac{64}{4} = 16\\text{ cm}$$\n3. Jadi, panjang sisi persegi yang terbentuk adalah 16 cm.\n\n**Jawaban:** Panjang sisi persegi yang terbentuk adalah 16 cm (Opsi C)."
        },
        {
          "id": "sd4-b5-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah jajar genjang memiliki keliling 50 cm. Jika salah satu sisi panjangnya 16 cm, maka panjang sisi lainnya yang bersebelahan adalah...",
          "options": [
            {
              "key": "A",
              "text": "8 cm"
            },
            {
              "key": "B",
              "text": "9 cm"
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
          "correctAnswer": "B",
          "hint": "Gunakan petunjuk: 'Bagian setengah dari keliling untuk mendapatkan jumlah panjang dua sisi yang bersebelahan.'",
          "bestSolution": "**Diketahui:**\n- Keliling jajargenjang = 50 cm.\n- Panjang salah satu sisi = 16 cm.\n- Jajargenjang memiliki dua pasang sisi berhadapan yang sama panjang.\n\n**Ditanya:** Panjang sisi lain yang bersebelahan dengan sisi 16 cm.\n\n**Langkah Penyelesaian:**\n1. Keliling jajargenjang dirumuskan:\n$$K = 2 \\times (a + b)$$\n2. Bagi keliling dengan 2 untuk mendapatkan jumlah dua sisi yang bersebelahan:\n$$a + b = \\frac{50}{2} = 25\\text{ cm}$$\n3. Kurangkan dengan sisi yang diketahui:\n$$b = 25 - 16 = 9\\text{ cm}$$\n4. Jadi, panjang sisi lainnya adalah 9 cm.\n\n**Jawaban:** Panjang sisi lainnya yang bersebelahan adalah 9 cm (Opsi B).",
          "visual": {
            "type": "parallelogram",
            "props": {
              "title": "Keliling Jajar Genjang",
              "caption": "*Keliling 50 cm dengan salah satu sisi 16 cm",
              "dimA": "a = 16 cm",
              "dimT": "",
              "targetBadge": "Sisi Lain = ?"
            }
          }
        },
        {
          "id": "sd4-b5-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Berapa banyak segitiga kecil sama sisi dengan sisi 1 cm yang dapat disusun untuk membentuk segitiga sama sisi besar dengan panjang sisi 4 cm?",
          "options": [
            {
              "key": "A",
              "text": "12 segitiga"
            },
            {
              "key": "B",
              "text": "16 segitiga"
            },
            {
              "key": "C",
              "text": "8 segitiga"
            },
            {
              "key": "D",
              "text": "4 segitiga"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan petunjuk: 'Gunakan pola bilangan kuadrat dari perbandingan panjang sisi segitiga.'",
          "bestSolution": "**Diketahui:**\n- Segitiga kecil sama sisi dengan panjang sisi 1 cm.\n- Segitiga besar sama sisi dengan panjang sisi 4 cm.\n\n**Ditanya:** Banyak segitiga kecil yang dibutuhkan untuk membentuk segitiga besar.\n\n**Langkah Penyelesaian:**\n1. Bandingkan panjang sisi segitiga besar dengan sisi segitiga kecil:\n$$\\frac{s_{\\text{besar}}}{s_{\\text{kecil}}} = \\frac{4}{1} = 4$$\n2. Segitiga besar dapat disusun menjadi 4 tingkat. Jumlah segitiga kecil pada tingkat 1 sampai 4 membentuk pola bilangan kuadrat:\n$$1 + 3 + 5 + 7 = 16$$\n3. Pola tersebut sama dengan kuadrat perbandingan sisinya:\n$$4^2 = 16$$\n4. Jadi, dibutuhkan 16 segitiga kecil.\n\n**Jawaban:** Banyak segitiga kecil yang dibutuhkan adalah 16 segitiga (Opsi B)."
        }
      ]
    },
    {
      "id": "sd4-bab6-piktogram-diagram-batang",
      "title": "Bab 6: Piktogram dan Diagram Batang",
      "summary": {
        "overview": "Saat guru menanyakan buah kegemaran siswa di kelas, ada yang menjawab apel, mangga, jeruk, atau pisang. Jika jawaban tersebut hanya diingat di kepala, kita akan cepat lupa berapa banyak siswa yang menyukai masing-masing buah. Namun, jika kita mencatatnya dalam bentuk tabel dan menggambarkannya dalam bentuk balok warna-warni yang berdiri tegak, semua orang dapat langsung mengetahui buah apa yang paling disukai dalam sekejap mata.\n\nSajian balok warna-warni tersebut dinamakan Diagram Batang, sedangkan penyajian data menggunakan simbol gambar dinamakan Piktogram (Diagram Gambar). Di stasiun televisi dan portal berita, penyiar prakiraan cuaca dan komentator pertandingan olahraga selalu menggunakan grafik visual untuk menampilkan skor pertandingan, perolehan medali atlet, dan persentase curah hujan. Manusia dapat memproses gambar visual beribu kali lebih cepat dibandingkan membaca teks paragraf panjang.\n\nBab ini membimbing siswa Kelas 4 mengumpulkan data sederhana dengan mencatat langsung (turus), menyajikan data ke dalam tabel frekuensi, membuat piktogram dengan skala simbol tertentu, menggambar diagram batang tegak dan mendatar, serta membaca informasi penting seperti data tertinggi, terendah, dan selisih banyak data secara teliti dan percaya diri.",
        "coreConcepts": [
          "Tabel Frekuensi dan Turus: Mengorganisasikan data acak ke dalam baris dan kolom dengan bantuan turus (tally) agar mudah dihitung jumlahnya.",
          "Piktogram (Diagram Gambar): Penyajian data dengan simbol gambar. Setiap 1 gambar dapat mewakili 1 benda, 2 benda, 5 benda, atau 10 benda.",
          "Diagram Batang: Penyajian data dengan gambar batang persegi panjang tegak atau mendatar, di mana tinggi batang menunjukkan frekuensi data.",
          "Membaca Diagram: Mengidentifikasi kategori dengan nilai terbanyak, terkecil, dan menghitung selisih antarkategori."
        ],
        "workedExamples": [
          {
            "title": "Membaca Data Piktogram Koleksi Buku",
            "problem": "Dalam sebuah piktogram, 1 gambar buku mewakili 2 eksemplar buku. Jika di samping nama Edo terdapat 4 gambar buku, berapa banyak buku yang dimiliki Edo?",
            "solution": "Langkah 1: Perhatikan keterangan simbol:\n$$1\\text{ gambar buku} = 2\\text{ buah buku}$$\n\nLangkah 2: Kalikan dengan jumlah gambar:\n$$\\text{Banyak buku} = 4 \\times 2 = 8\\text{ buah buku}$$\nEdo memiliki **8 buah buku**."
          },
          {
            "title": "Menghitung Selisih dari Diagram Batang",
            "problem": "Sebuah diagram batang menunjukkan penjualan es krim: Rasa Cokelat terjual 35 cup dan Rasa Stroberi terjual 20 cup. Berapakah selisih penjualan es krim rasa cokelat dan stroberi?",
            "solution": "Langkah 1: Ambil data frekuensi:\n- Cokelat: 35 cup\n- Stroberi: 20 cup\n\nLangkah 2: Kurangkan nilai terbesar dengan nilai terkecil:\n$$\\text{Selisih} = 35 - 20 = 15\\text{ cup}$$\nSelisih penjualannya adalah **15 cup**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Nilai Piktogram",
            "formula": "\\text{Nilai Data} = \\text{Banyak Gambar} \\times \\text{Skala Gambar}"
          },
          {
            "label": "Selisih Data",
            "formula": "\\text{Selisih} = \\text{Data Maksimal} - \\text{Data Minimal}"
          }
        ],
        "misconceptions": [
          "Lupa membaca keterangan skala simbol pada piktogram (mengira 1 gambar selalu bernilai 1 buah).",
          "Salah melihat angka pada garis skala sumbu tegak diagram batang."
        ],
        "tutorTip": "Selalu perhatikan label angka pada sumbu tegak diagram batang untuk membaca tinggi batang secara akurat!"
      },
      "questions": [
        {
          "id": "sd4-b6-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Pada sebuah piktogram, 1 gambar bintang mewakili 5 poin prestasi. Jika kelompok Melati mendapatkan 4 gambar bintang, berapa total poin yang diperoleh kelompok Melati?",
          "options": [
            {
              "key": "A",
              "text": "15 poin"
            },
            {
              "key": "B",
              "text": "25 poin"
            },
            {
              "key": "C",
              "text": "9 poin"
            },
            {
              "key": "D",
              "text": "20 poin"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan jumlah bintang (4) dengan nilai tiap bintang (5).",
          "bestSolution": "**Diketahui:**\n- Pada piktogram, 1 gambar bintang mewakili 5 poin prestasi.\n- Kelompok Melati memperoleh 4 gambar bintang.\n\n**Ditanya:** Total poin yang diperoleh kelompok Melati.\n\n**Langkah Penyelesaian:**\n1. Total poin diperoleh dengan mengalikan banyak bintang dengan nilai tiap bintang:\n$$\\text{Total poin} = \\text{banyak bintang} \\times \\text{nilai per bintang}$$\n2. Substitusi nilai yang diketahui:\n$$\\text{Total poin} = 4 \\times 5 = 20\\text{ poin}$$\n3. Jadi, kelompok Melati memperoleh total 20 poin.\n\n**Jawaban:** Total poin yang diperoleh kelompok Melati adalah 20 poin (Opsi D).",
          "visual": {
            "type": "pictogram",
            "props": {
              "title": "Piktogram Prestasi Bintang",
              "caption": "*1 simbol bintang bernilai 5 poin prestasi",
              "rows": [
                {
                  "label": "Melati",
                  "count": 4
                }
              ],
              "symbol": "⭐",
              "unitLabel": "1 ⭐ = 5 poin"
            }
          }
        },
        {
          "id": "sd4-b6-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Diagram yang menggunakan persegi panjang tegak atau mendatar untuk menunjukkan banyak data disebut...",
          "options": [
            {
              "key": "A",
              "text": "Diagram lingkaran"
            },
            {
              "key": "B",
              "text": "Diagram garis"
            },
            {
              "key": "C",
              "text": "Diagram batang"
            },
            {
              "key": "D",
              "text": "Piktogram"
            }
          ],
          "correctAnswer": "C",
          "hint": "Ingat jenis diagram yang menampilkan data dalam bentuk batang atau balok sejajar.",
          "bestSolution": "**Konsep:** Diagram batang adalah diagram yang menyajikan data menggunakan persegi panjang tegak atau mendatar.\n\n**Analisis:** Pada diagram batang, panjang atau tinggi setiap batang menunjukkan banyaknya data (frekuensi) untuk suatu kategori, sedangkan sumbu lainnya menunjukkan nama kategori. Diagram lingkaran menggunakan juring lingkaran, diagram garis menggunakan titik-titik data yang dihubungkan garis, dan piktogram menggunakan gambar atau simbol. Jadi, diagram yang menggunakan persegi panjang tegak atau mendatar disebut diagram batang.\n\n**Jawaban:** Diagram tersebut disebut diagram batang (Opsi C)."
        },
        {
          "id": "sd4-b6-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Diagram batang ekstrakurikuler SD: Tari 15 siswa, Renang 25 siswa, Lukis 20 siswa, Silat 30 siswa. Jumlah seluruh siswa yang mengikuti ekstrakurikuler adalah...",
          "options": [
            {
              "key": "A",
              "text": "85 siswa"
            },
            {
              "key": "B",
              "text": "95 siswa"
            },
            {
              "key": "C",
              "text": "90 siswa"
            },
            {
              "key": "D",
              "text": "80 siswa"
            }
          ],
          "correctAnswer": "C",
          "hint": "Jumlahkan seluruh siswa: $15 + 25 + 20 + 30$.",
          "bestSolution": "**Diketahui:**\n- Tari = 15 siswa.\n- Renang = 25 siswa.\n- Lukis = 20 siswa.\n- Silat = 30 siswa.\n\n**Ditanya:** Jumlah seluruh siswa yang mengikuti ekstrakurikuler.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan seluruh data siswa dari setiap ekstrakurikuler:\n$$15 + 25 + 20 + 30$$\n2. Hitung bertahap dengan mengelompokkan bilangan yang mudah dijumlahkan:\n$$(15 + 25) + (20 + 30) = 40 + 50 = 90\\text{ siswa}$$\n3. Jadi, seluruh siswa yang mengikuti ekstrakurikuler berjumlah 90 siswa.\n\n**Jawaban:** Jumlah seluruh siswa yang mengikuti ekstrakurikuler adalah 90 siswa (Opsi C).",
          "visual": {
            "type": "bar-chart",
            "props": {
              "title": "Peserta Ekstrakurikuler SD",
              "caption": "*Banyak siswa peserta setiap kegiatan ekstrakurikuler",
              "categories": [
                {
                  "label": "Tari",
                  "val": 15
                },
                {
                  "label": "Renang",
                  "val": 25
                },
                {
                  "label": "Lukis",
                  "val": 20
                },
                {
                  "label": "Silat",
                  "val": 30
                }
              ],
              "yMax": 35,
              "yStep": 5
            }
          }
        },
        {
          "id": "sd4-b6-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Perhatikan diagram batang peserta ekstrakurikuler: Tari 15 siswa, Renang 25 siswa, Lukis 20 siswa, dan Silat 30 siswa. Selisih jumlah siswa yang mengikuti Silat dan Tari adalah...",
          "options": [
            {
              "key": "A",
              "text": "10 siswa"
            },
            {
              "key": "B",
              "text": "15 siswa"
            },
            {
              "key": "C",
              "text": "20 siswa"
            },
            {
              "key": "D",
              "text": "5 siswa"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kurangkan peserta Silat (30) dengan Tari (15).",
          "bestSolution": "**Diketahui:**\n- Peserta ekstrakurikuler Silat = 30 siswa.\n- Peserta ekstrakurikuler Tari = 15 siswa.\n\n**Ditanya:** Selisih jumlah siswa yang mengikuti Silat dan Tari.\n\n**Langkah Penyelesaian:**\n1. Selisih diperoleh dengan mengurangkan jumlah siswa Silat dengan jumlah siswa Tari:\n$$\\text{Selisih} = \\text{Silat} - \\text{Tari}$$\n2. Substitusi nilai data:\n$$\\text{Selisih} = 30 - 15 = 15\\text{ siswa}$$\n3. Jadi, selisih peserta Silat dan Tari adalah 15 siswa.\n\n**Jawaban:** Selisih jumlah siswa yang mengikuti Silat dan Tari adalah 15 siswa (Opsi B).",
          "visual": {
            "type": "bar-chart",
            "props": {
              "title": "Peserta Ekstrakurikuler SD",
              "caption": "*Bandingkan tinggi batang Silat dan Tari",
              "categories": [
                {
                  "label": "Tari",
                  "val": 15
                },
                {
                  "label": "Renang",
                  "val": 25
                },
                {
                  "label": "Lukis",
                  "val": 20
                },
                {
                  "label": "Silat",
                  "val": 30
                }
              ],
              "yMax": 35,
              "yStep": 5
            }
          }
        },
        {
          "id": "sd4-b6-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Diagram yang menyajikan data menggunakan gambar atau simbol tertentu disebut...",
          "options": [
            {
              "key": "A",
              "text": "Piktogram"
            },
            {
              "key": "B",
              "text": "Diagram batang"
            },
            {
              "key": "C",
              "text": "Diagram garis"
            },
            {
              "key": "D",
              "text": "Diagram lingkaran"
            }
          ],
          "correctAnswer": "A",
          "hint": "Cari istilah untuk diagram yang memakai lambang atau ikon gambar untuk mewakili banyaknya data.",
          "bestSolution": "**Konsep:** Piktogram adalah diagram yang menyajikan data menggunakan gambar atau simbol tertentu, dengan setiap simbol mewakili sejumlah data.\n\n**Analisis:** Pada piktogram, data disajikan dalam bentuk lambang atau ikon, misalnya satu gambar bintang mewakili 5 poin. Diagram batang menggunakan persegi panjang tegak atau mendatar, diagram garis menggunakan titik data yang dihubungkan garis, dan diagram lingkaran menggunakan juring. Jadi, diagram yang menggunakan gambar atau simbol tertentu disebut piktogram.\n\n**Jawaban:** Diagram tersebut disebut piktogram (Opsi A)."
        },
        {
          "id": "sd4-b6-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pada sebuah piktogram, 1 simbol buku mewakili 5 buah buku. Jika di hari Selasa terdapat 6 simbol buku, berapa buku yang dipinjam pada hari Selasa?",
          "options": [
            {
              "key": "A",
              "text": "30 buku"
            },
            {
              "key": "B",
              "text": "25 buku"
            },
            {
              "key": "C",
              "text": "35 buku"
            },
            {
              "key": "D",
              "text": "20 buku"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kalikan banyak simbol dengan nilai per simbol untuk mendapatkan total keseluruhan.",
          "bestSolution": "**Diketahui:**\n- Pada piktogram, 1 simbol buku mewakili 5 buah buku.\n- Pada hari Selasa terdapat 6 simbol buku.\n\n**Ditanya:** Banyak buku yang dipinjam pada hari Selasa.\n\n**Langkah Penyelesaian:**\n1. Banyak buku diperoleh dengan mengalikan banyak simbol dengan nilai per simbol:\n$$\\text{Banyak buku} = \\text{banyak simbol} \\times \\text{nilai per simbol}$$\n2. Substitusi nilai yang diketahui:\n$$\\text{Banyak buku} = 6 \\times 5 = 30\\text{ buku}$$\n3. Jadi, pada hari Selasa terdapat 30 buku yang dipinjam.\n\n**Jawaban:** Banyak buku yang dipinjam pada hari Selasa adalah 30 buku (Opsi A).",
          "visual": {
            "type": "pictogram",
            "props": {
              "title": "Piktogram Peminjaman Buku",
              "caption": "*1 simbol buku mewakili 5 eksemplar",
              "rows": [
                {
                  "label": "Senin",
                  "count": 4
                },
                {
                  "label": "Selasa",
                  "count": 6
                },
                {
                  "label": "Rabu",
                  "count": 3
                }
              ],
              "symbol": "📖",
              "unitLabel": "1 📖 = 5 buku"
            }
          }
        },
        {
          "id": "sd4-b6-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jika 40 orang siswa diwakili oleh simbol orang di mana 1 simbol = 8 siswa, berapa banyak simbol orang yang harus digambar?",
          "options": [
            {
              "key": "A",
              "text": "4 simbol"
            },
            {
              "key": "B",
              "text": "6 simbol"
            },
            {
              "key": "C",
              "text": "5 simbol"
            },
            {
              "key": "D",
              "text": "8 simbol"
            }
          ],
          "correctAnswer": "C",
          "hint": "Bagi jumlah siswa dengan nilai per satu simbol untuk menentukan berapa banyak simbol yang diperlukan.",
          "bestSolution": "**Diketahui:**\n- Total siswa yang diwakili = 40 orang.\n- Satu simbol orang mewakili 8 siswa.\n\n**Ditanya:** Banyak simbol orang yang harus digambar.\n\n**Langkah Penyelesaian:**\n1. Banyak simbol diperoleh dengan membagi jumlah siswa dengan nilai satu simbol:\n$$\\text{Banyak simbol} = \\frac{\\text{jumlah siswa}}{\\text{nilai per simbol}}$$\n2. Substitusi nilai yang diketahui:\n$$\\text{Banyak simbol} = \\frac{40}{8} = 5\\text{ simbol}$$\n3. Jadi, diperlukan 5 simbol orang untuk mewakili 40 siswa.\n\n**Jawaban:** Banyak simbol orang yang harus digambar adalah 5 simbol (Opsi C)."
        },
        {
          "id": "sd4-b6-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Tinggi batang pada diagram batang tegak menunjukkan...",
          "options": [
            {
              "key": "A",
              "text": "Nama kategori data"
            },
            {
              "key": "B",
              "text": "Waktu pengamatan"
            },
            {
              "key": "C",
              "text": "Rata-rata data"
            },
            {
              "key": "D",
              "text": "Frekuensi atau banyaknya data"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tinggi batang berbanding lurus dengan frekuensi atau jumlah data.",
          "bestSolution": "**Konsep:** Pada diagram batang tegak, sumbu mendatar menyatakan nama kategori data dan sumbu tegak menyatakan frekuensi atau banyaknya data.\n\n**Analisis:** Tinggi batang sebanding dengan banyaknya data pada setiap kategori. Semakin tinggi batang, semakin banyak frekuensi data kategori tersebut; sebaliknya batang yang lebih pendek menunjukkan data yang lebih sedikit. Nama kategori ditulis pada sumbu mendatar, bukan pada tinggi batang. Jadi, tinggi batang menunjukkan frekuensi atau banyaknya data.\n\n**Jawaban:** Tinggi batang menunjukkan frekuensi atau banyaknya data (Opsi D)."
        },
        {
          "id": "sd4-b6-9",
          "category": "Latihan",
          "difficulty": "Mudah",
          "question": "Diagram batang menunjukkan banyak buku yang dibaca siswa dalam sebulan: Andi 7 buku, Beni 4 buku, Citra 9 buku, dan Dewi 6 buku. Siswa yang paling banyak membaca buku adalah...",
          "options": [
            {
              "key": "A",
              "text": "Citra"
            },
            {
              "key": "B",
              "text": "Andi"
            },
            {
              "key": "C",
              "text": "Dewi"
            },
            {
              "key": "D",
              "text": "Beni"
            }
          ],
          "correctAnswer": "A",
          "hint": "Cari batang yang paling tinggi pada diagram.",
          "bestSolution": "**Diketahui:**\n- Andi membaca 7 buku.\n- Beni membaca 4 buku.\n- Citra membaca 9 buku.\n- Dewi membaca 6 buku.\n\n**Ditanya:** Siswa yang paling banyak membaca buku.\n\n**Langkah Penyelesaian:**\n1. Bandingkan banyak buku yang dibaca setiap siswa dengan mengurutkannya dari yang terbesar:\n$$9 > 7 > 6 > 4$$\n2. Nilai terbesar adalah 9 buku, yaitu banyak buku yang dibaca Citra. Pada diagram batang, data ini ditunjukkan oleh batang paling tinggi.\n3. Jadi, siswa yang paling banyak membaca buku adalah Citra.\n\n**Jawaban:** Siswa yang paling banyak membaca buku adalah Citra (Opsi A).",
          "visual": {
            "type": "bar-chart",
            "props": {
              "title": "Banyak Buku yang Dibaca dalam Sebulan",
              "caption": "*Bandingkan tinggi batang setiap siswa",
              "categories": [
                {
                  "label": "Andi",
                  "val": 7
                },
                {
                  "label": "Beni",
                  "val": 4
                },
                {
                  "label": "Citra",
                  "val": 9
                },
                {
                  "label": "Dewi",
                  "val": 6
                }
              ],
              "yMax": 10,
              "yStep": 2
            }
          }
        },
        {
          "id": "sd4-b6-10",
          "category": "Latihan",
          "difficulty": "Mudah",
          "question": "Catatan hasil panen jeruk Pak Rudi: hari Senin 12 kg, hari Selasa 15 kg, dan hari Rabu 9 kg. Jumlah panen jeruk selama tiga hari tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "33 kg"
            },
            {
              "key": "B",
              "text": "36 kg"
            },
            {
              "key": "C",
              "text": "27 kg"
            },
            {
              "key": "D",
              "text": "39 kg"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jumlahkan hasil panen setiap hari: $12 + 15 + 9$.",
          "bestSolution": "**Diketahui:**\n- Panen hari Senin = 12 kg.\n- Panen hari Selasa = 15 kg.\n- Panen hari Rabu = 9 kg.\n\n**Ditanya:** Jumlah panen jeruk selama tiga hari.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan hasil panen ketiga hari:\n$$12 + 15 + 9$$\n2. Hitung bertahap: $12 + 15 = 27$, lalu $27 + 9 = 36$.\n3. Jadi, total panen jeruk selama tiga hari adalah 36 kg.\n\n**Jawaban:** Jumlah panen jeruk selama tiga hari adalah 36 kg (Opsi B)."
        },
        {
          "id": "sd4-b6-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Data penjualan buah di toko segar: Apel 45 kg, Jeruk 60 kg, Mangga 35 kg, Pisang 50 kg. Buah yang paling sedikit terjual adalah...",
          "options": [
            {
              "key": "A",
              "text": "Apel"
            },
            {
              "key": "B",
              "text": "Pisang"
            },
            {
              "key": "C",
              "text": "Jeruk"
            },
            {
              "key": "D",
              "text": "Mangga"
            }
          ],
          "correctAnswer": "D",
          "hint": "Bandingkan angka penjualan: Mangga hanya terjual 35 kg.",
          "bestSolution": "**Diketahui:**\n- Penjualan Apel = 45 kg.\n- Penjualan Jeruk = 60 kg.\n- Penjualan Mangga = 35 kg.\n- Penjualan Pisang = 50 kg.\n\n**Ditanya:** Buah yang paling sedikit terjual.\n\n**Langkah Penyelesaian:**\n1. Bandingkan angka penjualan seluruh buah:\n$$35 < 45 < 50 < 60$$\n2. Nilai terkecil adalah 35 kg, yaitu penjualan Mangga. Pada diagram batang, data ini ditunjukkan oleh batang paling pendek.\n3. Jadi, buah yang paling sedikit terjual adalah Mangga.\n\n**Jawaban:** Buah yang paling sedikit terjual adalah Mangga (Opsi D).",
          "visual": {
            "type": "bar-chart",
            "props": {
              "title": "Penjualan Buah Toko Segar (kg)",
              "caption": "*Data penjualan aneka buah per kilogram",
              "categories": [
                {
                  "label": "Apel",
                  "val": 45
                },
                {
                  "label": "Jeruk",
                  "val": 60
                },
                {
                  "label": "Mangga",
                  "val": 35
                },
                {
                  "label": "Pisang",
                  "val": 50
                }
              ],
              "yMax": 70,
              "yStep": 10
            }
          }
        },
        {
          "id": "sd4-b6-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Perhatikan diagram batang penjualan buah: Apel 45 kg, Jeruk 60 kg, Mangga 35 kg, dan Pisang 50 kg. Selisih penjualan Jeruk dan Pisang adalah...",
          "options": [
            {
              "key": "A",
              "text": "15 kg"
            },
            {
              "key": "B",
              "text": "20 kg"
            },
            {
              "key": "C",
              "text": "5 kg"
            },
            {
              "key": "D",
              "text": "10 kg"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kurangkan penjualan Jeruk (60 kg) dengan Pisang (50 kg).",
          "bestSolution": "**Diketahui:**\n- Penjualan Jeruk = 60 kg.\n- Penjualan Pisang = 50 kg.\n\n**Ditanya:** Selisih penjualan Jeruk dan Pisang.\n\n**Langkah Penyelesaian:**\n1. Selisih diperoleh dengan mengurangkan penjualan Jeruk dengan penjualan Pisang:\n$$\\text{Selisih} = \\text{Jeruk} - \\text{Pisang}$$\n2. Substitusi nilai data:\n$$\\text{Selisih} = 60 - 50 = 10\\text{ kg}$$\n3. Jadi, selisih penjualan Jeruk dan Pisang adalah 10 kg.\n\n**Jawaban:** Selisih penjualan Jeruk dan Pisang adalah 10 kg (Opsi D).",
          "visual": {
            "type": "bar-chart",
            "props": {
              "title": "Penjualan Buah Toko Segar (kg)",
              "caption": "*Bandingkan tinggi batang Jeruk dan Pisang",
              "categories": [
                {
                  "label": "Apel",
                  "val": 45
                },
                {
                  "label": "Jeruk",
                  "val": 60
                },
                {
                  "label": "Mangga",
                  "val": 35
                },
                {
                  "label": "Pisang",
                  "val": 50
                }
              ],
              "yMax": 70,
              "yStep": 10
            }
          }
        },
        {
          "id": "sd4-b6-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Tabel pengunjung kebun binatang: Senin 120 orang, Selasa 150 orang, Rabu 130 orang, Kamis 180 orang. Total pengunjung selama 4 hari tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "560 orang"
            },
            {
              "key": "B",
              "text": "600 orang"
            },
            {
              "key": "C",
              "text": "580 orang"
            },
            {
              "key": "D",
              "text": "540 orang"
            }
          ],
          "correctAnswer": "C",
          "hint": "Jumlahkan seluruh data pengunjung dari setiap hari secara berurutan.",
          "bestSolution": "**Diketahui:**\n- Pengunjung Senin = 120 orang.\n- Pengunjung Selasa = 150 orang.\n- Pengunjung Rabu = 130 orang.\n- Pengunjung Kamis = 180 orang.\n\n**Ditanya:** Total pengunjung selama 4 hari.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan data pengunjung dari keempat hari:\n$$120 + 150 + 130 + 180$$\n2. Hitung bertahap dengan mengelompokkan:\n$$(120 + 150) + (130 + 180) = 270 + 310 = 580\\text{ orang}$$\n3. Jadi, total pengunjung selama 4 hari adalah 580 orang.\n\n**Jawaban:** Total pengunjung selama 4 hari tersebut adalah 580 orang (Opsi C)."
        },
        {
          "id": "sd4-b6-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Data jenis transportasi siswa: jalan kaki 12 siswa, sepeda 18 siswa, angkutan kota 15 siswa, dan diantar motor 25 siswa. Berapa banyak siswa yang berangkat dengan sepeda atau jalan kaki?",
          "options": [
            {
              "key": "A",
              "text": "27 siswa"
            },
            {
              "key": "B",
              "text": "30 siswa"
            },
            {
              "key": "C",
              "text": "33 siswa"
            },
            {
              "key": "D",
              "text": "37 siswa"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jumlahkan siswa yang naik sepeda dan yang berjalan kaki: $18 + 12$.",
          "bestSolution": "**Diketahui:**\n- Siswa yang berangkat dengan sepeda = 18 siswa.\n- Siswa yang berangkat dengan jalan kaki = 12 siswa.\n\n**Ditanya:** Banyak siswa yang berangkat dengan sepeda atau jalan kaki.\n\n**Langkah Penyelesaian:**\n1. Karena kedua kelompok saling lepas, jumlahkan banyak siswa yang bersepeda dan yang berjalan kaki:\n$$\\text{Total} = \\text{sepeda} + \\text{jalan kaki}$$\n2. Substitusi nilai data:\n$$\\text{Total} = 18 + 12 = 30\\text{ siswa}$$\n3. Jadi, banyak siswa yang berangkat dengan sepeda atau jalan kaki adalah 30 siswa.\n\n**Jawaban:** Banyak siswa yang berangkat dengan sepeda atau jalan kaki adalah 30 siswa (Opsi B)."
        },
        {
          "id": "sd4-b6-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dalam sebuah piktogram, 1 simbol pensil mewakili 12 pensil. Jika kelas 4A menerima 48 pensil, berapa simbol pensil yang digambar?",
          "options": [
            {
              "key": "A",
              "text": "4 simbol"
            },
            {
              "key": "B",
              "text": "3 simbol"
            },
            {
              "key": "C",
              "text": "5 simbol"
            },
            {
              "key": "D",
              "text": "6 simbol"
            }
          ],
          "correctAnswer": "A",
          "hint": "Bagi total pensil yang diterima dengan nilai yang diwakili oleh satu simbol pensil.",
          "bestSolution": "**Diketahui:**\n- Pada piktogram, 1 simbol pensil mewakili 12 pensil.\n- Kelas 4A menerima 48 pensil.\n\n**Ditanya:** Banyak simbol pensil yang digambar.\n\n**Langkah Penyelesaian:**\n1. Banyak simbol diperoleh dengan membagi total pensil dengan nilai satu simbol:\n$$\\text{Banyak simbol} = \\frac{\\text{total pensil}}{\\text{nilai per simbol}}$$\n2. Substitusi nilai yang diketahui:\n$$\\text{Banyak simbol} = \\frac{48}{12} = 4\\text{ simbol}$$\n3. Jadi, untuk mewakili 48 pensil digambar 4 simbol pensil.\n\n**Jawaban:** Banyak simbol pensil yang digambar adalah 4 simbol (Opsi A).",
          "visual": {
            "type": "pictogram",
            "props": {
              "title": "Piktogram Pembagian Pensil",
              "caption": "*Kelas 4A menerima 48 pensil",
              "rows": [
                {
                  "label": "Kelas 4A",
                  "count": "?"
                }
              ],
              "symbol": "✏️",
              "unitLabel": "1 ✏️ = 12 pensil"
            }
          }
        },
        {
          "id": "sd4-b6-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Diagram batang menunjukkan sumbangan buku: Kelas 4A 25 buku, Kelas 4B 30 buku, Kelas 4C 20 buku, dan Kelas 4D 37 buku. Kelas yang menyumbang paling sedikit dan selisihnya dengan kelas yang menyumbang paling banyak adalah...",
          "options": [
            {
              "key": "A",
              "text": "Kelas 4C, selisih 17 buku"
            },
            {
              "key": "B",
              "text": "Kelas 4A, selisih 12 buku"
            },
            {
              "key": "C",
              "text": "Kelas 4C, selisih 10 buku"
            },
            {
              "key": "D",
              "text": "Kelas 4B, selisih 7 buku"
            }
          ],
          "correctAnswer": "A",
          "hint": "Cari batang terpendek dan batang tertinggi, lalu kurangkan nilainya.",
          "bestSolution": "**Diketahui:**\n- Sumbangan Kelas 4A = 25 buku.\n- Sumbangan Kelas 4B = 30 buku.\n- Sumbangan Kelas 4C = 20 buku.\n- Sumbangan Kelas 4D = 37 buku.\n\n**Ditanya:** Kelas yang menyumbang paling sedikit dan selisihnya dengan kelas yang menyumbang paling banyak.\n\n**Langkah Penyelesaian:**\n1. Urutkan sumbangan dari yang paling sedikit:\n$$20 < 25 < 30 < 37$$\n2. Sumbangan terkecil adalah 20 buku milik Kelas 4C (batang terpendek), sedangkan sumbangan terbesar adalah 37 buku milik Kelas 4D (batang tertinggi).\n3. Hitung selisih keduanya:\n$$37 - 20 = 17\\text{ buku}$$\n4. Jadi, Kelas 4C menyumbang paling sedikit dengan selisih 17 buku terhadap Kelas 4D.\n\n**Jawaban:** Kelas 4C, selisih 17 buku (Opsi A).",
          "visual": {
            "type": "bar-chart",
            "props": {
              "title": "Sumbangan Buku Tiap Kelas",
              "caption": "*Banyak buku yang disumbangkan setiap kelas",
              "categories": [
                {
                  "label": "4A",
                  "val": 25
                },
                {
                  "label": "4B",
                  "val": 30
                },
                {
                  "label": "4C",
                  "val": 20
                },
                {
                  "label": "4D",
                  "val": 37
                }
              ],
              "yMax": 40,
              "yStep": 10
            }
          }
        },
        {
          "id": "sd4-b6-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Piktogram hasil panen jagung desa: Tahun 2021 (4 karung simbol), Tahun 2022 (6 karung simbol), Tahun 2023 (9 karung simbol). Jika 1 karung simbol = 250 kg jagung, berapakah kenaikan hasil panen dari tahun 2021 ke 2023?",
          "options": [
            {
              "key": "A",
              "text": "1.500 kg"
            },
            {
              "key": "B",
              "text": "1.250 kg"
            },
            {
              "key": "C",
              "text": "1.000 kg"
            },
            {
              "key": "D",
              "text": "750 kg"
            }
          ],
          "correctAnswer": "B",
          "hint": "Tentukan selisih jumlah simbol antara tahun yang ditanyakan, lalu kalikan dengan nilai per satu simbol.",
          "bestSolution": "**Diketahui:**\n- Tahun 2021 = 4 simbol karung.\n- Tahun 2023 = 9 simbol karung.\n- 1 simbol karung mewakili 250 kg jagung.\n\n**Ditanya:** Kenaikan hasil panen dari tahun 2021 ke 2023.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih banyak simbol antara tahun 2023 dan 2021:\n$$9 - 4 = 5\\text{ simbol}$$\n2. Kalikan selisih simbol dengan nilai satu simbol:\n$$\\text{Kenaikan} = 5 \\times 250 = 1.250\\text{ kg}$$\n3. Jadi, hasil panen naik sebesar 1.250 kg dari tahun 2021 ke 2023.\n\n**Jawaban:** Kenaikan hasil panen dari tahun 2021 ke 2023 adalah 1.250 kg (Opsi B)."
        },
        {
          "id": "sd4-b6-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Pada piktogram koleksi pojok baca, 1 simbol buku mewakili 10 buku. Buku cerita digambar dengan 6 simbol dan majalah dengan 2 simbol. Selisih banyak buku cerita dan majalah adalah...",
          "options": [
            {
              "key": "A",
              "text": "4 buku"
            },
            {
              "key": "B",
              "text": "20 buku"
            },
            {
              "key": "C",
              "text": "60 buku"
            },
            {
              "key": "D",
              "text": "40 buku"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung selisih simbolnya dulu ($6 - 2$), lalu kalikan dengan 10.",
          "bestSolution": "**Diketahui:**\n- Pada piktogram, 1 simbol buku mewakili 10 buku.\n- Buku cerita digambar dengan 6 simbol.\n- Majalah digambar dengan 2 simbol.\n\n**Ditanya:** Selisih banyak buku cerita dan majalah.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak buku cerita:\n$$6 \\times 10 = 60\\text{ buku}$$\n2. Hitung banyak majalah:\n$$2 \\times 10 = 20\\text{ buku}$$\n3. Kurangkan banyak buku cerita dengan banyak majalah:\n$$60 - 20 = 40\\text{ buku}$$\n4. Cara lain: selisih simbol $6 - 2 = 4$, lalu $4 \\times 10 = 40$ buku. Jadi, selisihnya adalah 40 buku.\n\n**Jawaban:** Selisih banyak buku cerita dan majalah adalah 40 buku (Opsi D).",
          "visual": {
            "type": "pictogram",
            "props": {
              "title": "Piktogram Koleksi Pojok Baca",
              "caption": "*1 simbol buku mewakili 10 buku",
              "rows": [
                {
                  "label": "Cerita",
                  "count": 6
                },
                {
                  "label": "Majalah",
                  "count": 2
                }
              ],
              "symbol": "📚",
              "unitLabel": "1 📚 = 10 buku"
            }
          }
        },
        {
          "id": "sd4-b6-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Tabel nilai matematika 20 siswa: nilai 60 (3 siswa), nilai 70 (5 siswa), nilai 80 (7 siswa), nilai 90 (4 siswa), dan nilai 100 (1 siswa). Berapa banyak siswa yang memperoleh nilai 80 atau lebih?",
          "options": [
            {
              "key": "A",
              "text": "11 siswa"
            },
            {
              "key": "B",
              "text": "12 siswa"
            },
            {
              "key": "C",
              "text": "8 siswa"
            },
            {
              "key": "D",
              "text": "13 siswa"
            }
          ],
          "correctAnswer": "B",
          "hint": "Jumlahkan siswa yang mendapat nilai 80, 90, dan 100.",
          "bestSolution": "**Diketahui:**\n- Nilai 60 = 3 siswa.\n- Nilai 70 = 5 siswa.\n- Nilai 80 = 7 siswa.\n- Nilai 90 = 4 siswa.\n- Nilai 100 = 1 siswa.\n\n**Ditanya:** Banyak siswa yang memperoleh nilai 80 atau lebih.\n\n**Langkah Penyelesaian:**\n1. Siswa dengan nilai 80 atau lebih meliputi mereka yang mendapat nilai 80, 90, dan 100.\n2. Jumlahkan banyak siswa pada ketiga nilai tersebut:\n$$7 + 4 + 1 = 12\\text{ siswa}$$\n3. Periksa keseluruhan data: $3 + 5 + 7 + 4 + 1 = 20$ siswa, sesuai dengan banyak siswa pada soal.\n4. Jadi, banyak siswa yang memperoleh nilai 80 atau lebih adalah 12 siswa.\n\n**Jawaban:** Banyak siswa yang memperoleh nilai 80 atau lebih adalah 12 siswa (Opsi B)."
        },
        {
          "id": "sd4-b6-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dalam suatu pameran seni, pengunjung hari pertama hingga kelima membentuk pola: 40, 55, 70, 85, 100 orang. Jika panitia menargetkan total 500 pengunjung dalam 6 hari, berapa pengunjung yang harus hadir pada hari keenam?",
          "options": [
            {
              "key": "A",
              "text": "140 orang"
            },
            {
              "key": "B",
              "text": "160 orang"
            },
            {
              "key": "C",
              "text": "150 orang"
            },
            {
              "key": "D",
              "text": "115 orang"
            }
          ],
          "correctAnswer": "C",
          "hint": "Kurangi target total pengunjung dengan jumlah pengunjung dari hari-hari yang sudah diketahui.",
          "bestSolution": "**Diketahui:**\n- Pengunjung hari pertama sampai kelima: 40, 55, 70, 85, dan 100 orang.\n- Target total pengunjung selama 6 hari = 500 orang.\n\n**Ditanya:** Banyak pengunjung yang harus hadir pada hari keenam.\n\n**Langkah Penyelesaian:**\n1. Hitung jumlah pengunjung selama 5 hari pertama:\n$$40 + 55 + 70 + 85 + 100$$\n2. Hitung bertahap dengan mengelompokkan:\n$$(40 + 100) + (55 + 85) + 70 = 140 + 140 + 70 = 350\\text{ orang}$$\n3. Kurangkan jumlah pengunjung 5 hari dari target total 6 hari:\n$$\\text{Hari keenam} = 500 - 350 = 150\\text{ orang}$$\n4. Jadi, pada hari keenam harus hadir 150 pengunjung.\n\n**Jawaban:** Pengunjung yang harus hadir pada hari keenam adalah 150 orang (Opsi C)."
        }
      ]
    }
  ]
};
