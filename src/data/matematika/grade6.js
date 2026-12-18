/**
 * Data Kurikulum Kelas 6 SD (Fase C)
 * 4 Bab Resmi Sesuai Buku Siswa Matematika
 */

export const grade6Data = {
  "grade": 6,
  "level": "SD",
  "phase": "Fase C",
  "description": "Pecahan dan Desimal, Rasio, Kubus dan Balok (Jaring-Jaring, Luas Permukaan & Volume), serta Konsep Peluang Sederhana",
  "chapters": [
    {
      "id": "sd6-bab1-pecahan-desimal",
      "title": "Bab 1: Pecahan dan Desimal",
      "summary": {
        "overview": "Di kehidupan sehari-hari, kita sangat akrab dengan pembagian makanan dan pengukuran bahan. Ketika seorang ibu membagi kue tart menjadi beberapa bagian yang sama rata untuk tamu, seorang anak menakar $\\frac{1}{4}$ liter susu cair untuk membuat puding, atau seorang penjahit mengukur panjang kain 1,5 meter untuk membuat kemeja, kita menggunakan bilangan pecahan dan desimal. Petani di sawah juga menggunakan takaran pecahan saat melarutkan konsentrat pupuk cair ke dalam tangki semprot air agar tanaman tumbuh subur.\n\nPecahan dan desimal adalah dua cara berbeda untuk menyatakan besaran bagian dari satu kesatuan utuh. Dalam sains, teknologi, dan perdagangan, bilangan desimal mempermudah perhitungan menggunakan timbangan digital dan kasir pembayaran, sementara bentuk pecahan sangat memudahkan operasi pembagian proporsional tanpa pembulatan desimal yang panjang.\n\nBab ini membimbing siswa Kelas 6 mendalami operasi perkalian dan pembagian pecahan dengan bilangan asli, pembagian pecahan dengan pecahan lain menggunakan konsep kebalikan, mengubah pecahan menjadi bentuk desimal secara bersusun (porogapit), serta mengoperasikan perkalian dan pembagian desimal untuk menyelesaikan persoalan kontekstual sehari-hari secara akurat.",
        "coreConcepts": [
          "Perkalian Pecahan dengan Bilangan Asli: Dilakukan dengan mengalikan bilangan asli dengan pembilang pecahan, sementara penyebutnya tetap: $n \\times \\frac{a}{b} = \\frac{n \\times a}{b}$.",
          "Pembagian Pecahan dengan Bilangan Asli: Dilakukan dengan mengalikan penyebut pecahan dengan bilangan asli tersebut: $\\frac{a}{b} : n = \\frac{a}{b \\times n}$.",
          "Pembagian Pecahan dengan Pecahan: Membagi dengan pecahan sama artinya dengan mengalikan dengan kebalikan pecahan pembaginya: $\\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$.",
          "Konversi Pecahan dan Desimal: Mengubah pecahan biasa menjadi desimal dengan membagi pembilang dengan penyebut secara bersusun atau mengubah penyebut menjadi 10, 100, atau 1.000.",
          "Operasi Hitung Desimal: Penjumlahan dan pengurangan desimal dilakukan bersusun dengan meluruskan tanda koma desimal. Perkalian desimal dihitung seperti perkalian biasa, lalu jumlah angka di belakang koma dijumlahkan."
        ],
        "workedExamples": [
          {
            "title": "Pembagian Pecahan untuk Membuat Minuman Sirup",
            "problem": "Ibu memiliki $\\frac{3}{4}$ liter sirup manis. Setiap gelas minuman membutuhkan $\\frac{1}{8}$ liter sirup. Berapa banyak gelas minuman yang dapat dibuat oleh Ibu?",
            "solution": "Langkah 1: Tuliskan kalimat matematika pembagian pecahan:\n$$\\frac{3}{4} : \\frac{1}{8}$$\n\nLangkah 2: Ubah operasi pembagian menjadi perkalian dengan membalik pecahan pembagi:\n$$\\frac{3}{4} \\times \\frac{8}{1} = \\frac{3 \\times 8}{4 \\times 1} = \\frac{24}{4} = 6$$\nJadi, banyak gelas minuman yang dapat dibuat adalah **6 gelas**."
          },
          {
            "title": "Perkalian Desimal Pembelian Buah Apel",
            "problem": "Beni membeli 2,5 kg buah apel di pasar. Jika harga 1 kg buah apel adalah Rp24.000,00, berapa total uang yang harus dibayar Beni?",
            "solution": "Langkah 1: Kalikan berat buah dengan harga per kilogram:\n$$\\text{Total} = 2{,}5 \\times 24.000$$\n\nLangkah 2: Kalikan tanpa koma: $25 \\times 24.000 = 600.000$.\n\nLangkah 3: Karena terdapat 1 angka di belakang koma pada 2,5, geser koma 1 angka ke kiri:\n$$600.000 \\to 60.000{,}0$$\nJadi, total uang yang harus dibayar Beni adalah **Rp60.000,00**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Pembagian Pecahan",
            "formula": "\\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}"
          },
          {
            "label": "Perkalian Pecahan",
            "formula": "\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}"
          }
        ],
        "misconceptions": [
          "Membagi pecahan dengan membagi langsung pembilang dan penyebut tanpa membalik pecahan pembagi.",
          "Lupa meluruskan tanda koma saat melakukan penjumlahan atau pengurangan bersusun pada bilangan desimal."
        ],
        "tutorTip": "Ingat jurus pembagian pecahan: 'Tahan depan, Ubah kali, Balik belakang!' Misalnya $\\frac{2}{5} : \\frac{3}{10} = \\frac{2}{5} \\times \\frac{10}{3} = \\frac{4}{3}$."
      },
      "questions": [
        {
          "id": "sd6-b1-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Hasil dari operasi pembagian pecahan $\\frac{2}{3} : \\frac{4}{9}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{8}{27}$"
            },
            {
              "key": "B",
              "text": "$\\frac{3}{2}$ atau $1\\frac{1}{2}$"
            },
            {
              "key": "C",
              "text": "$\\frac{2}{3}$"
            },
            {
              "key": "D",
              "text": "$\\frac{1}{2}$"
            }
          ],
          "correctAnswer": "B",
          "hint": "Balikkan pecahan kedua menjadi $\\frac{9}{4}$, lalu lakukan operasi perkalian.",
          "bestSolution": "**Diketahui:**\n- Operasi pembagian pecahan $\\frac{2}{3} : \\frac{4}{9}$.\n\n**Ditanya:** Hasil operasi dalam bentuk paling sederhana.\n\n**Langkah Penyelesaian:**\n1. Pembagian pecahan sama dengan mengalikan pecahan pertama dengan kebalikan pecahan kedua:\n$$\\frac{2}{3} : \\frac{4}{9} = \\frac{2}{3} \\times \\frac{9}{4}$$\n2. Kalikan pembilang dengan pembilang dan penyebut dengan penyebut:\n$$\\frac{2 \\times 9}{3 \\times 4} = \\frac{18}{12}$$\n3. Sederhanakan dengan membagi pembilang dan penyebut dengan FPB 6:\n$$\\frac{18 : 6}{12 : 6} = \\frac{3}{2} = 1\\frac{1}{2}$$\nJadi hasilnya adalah $1\\frac{1}{2}$.\n\n**Jawaban:** $1\\frac{1}{2}$ (Opsi B)."
        },
        {
          "id": "sd6-b1-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bentuk pecahan desimal dari $\\frac{3}{5}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "0,35"
            },
            {
              "key": "B",
              "text": "0,53"
            },
            {
              "key": "C",
              "text": "0,8"
            },
            {
              "key": "D",
              "text": "0,6"
            }
          ],
          "correctAnswer": "D",
          "hint": "Ubah penyebut menjadi 10 dengan mengalikan pembilang dan penyebut dengan 2: $\\frac{3 \\times 2}{5 \\times 2} = \\frac{6}{10}$.",
          "bestSolution": "**Diketahui:**\n- Pecahan $\\frac{3}{5}$.\n\n**Ditanya:** Bentuk pecahan desimal dari $\\frac{3}{5}$.\n\n**Langkah Penyelesaian:**\n1. Agar penyebut menjadi 10, kalikan pembilang dan penyebut dengan 2:\n$$\\frac{3}{5} = \\frac{3 \\times 2}{5 \\times 2} = \\frac{6}{10}$$\n2. Pecahan persepuluh berarti satu angka di belakang koma:\n$$\\frac{6}{10} = 0{,}6$$\nJadi bentuk desimal dari $\\frac{3}{5}$ adalah $0{,}6$.\n\n**Jawaban:** 0,6 (Opsi D).",
          "visual": {
            "type": "fraction-strip",
            "props": {
              "title": "Model 3/5 Bagian",
              "caption": "*Nyatakan 3 dari 5 bagian ke bentuk desimal",
              "totalParts": 5,
              "shadedParts": 3,
              "targetBadge": "Desimal = ?"
            }
          }
        },
        {
          "id": "sd6-b1-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari perkalian bilangan desimal $1{,}2 \\times 0{,}4$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "4,8"
            },
            {
              "key": "B",
              "text": "0,048"
            },
            {
              "key": "C",
              "text": "0,84"
            },
            {
              "key": "D",
              "text": "0,48"
            }
          ],
          "correctAnswer": "D",
          "hint": "Kalikan kedua bilangan seolah tanpa tanda koma terlebih dahulu, lalu letakkan koma sesuai jumlah seluruh angka di belakang koma kedua bilangan.",
          "bestSolution": "**Diketahui:**\n- Perkalian bilangan desimal $1{,}2 \\times 0{,}4$.\n\n**Ditanya:** Hasil perkalian tersebut.\n\n**Langkah Penyelesaian:**\n1. Kalikan kedua bilangan seolah tanpa tanda koma terlebih dahulu:\n$$12 \\times 4 = 48$$\n2. Hitung jumlah angka di belakang koma pada kedua bilangan, yaitu $1 + 1 = 2$ angka.\n3. Letakkan koma desimal sehingga ada 2 angka di belakang koma:\n$$48 \\rightarrow 0{,}48$$\nJadi hasilnya adalah $0{,}48$.\n\n**Jawaban:** 0,48 (Opsi D)."
        },
        {
          "id": "sd6-b1-4",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pak Edo memiliki tali sepanjang 15 meter. Tali tersebut dipotong-potong menjadi beberapa bagian yang sama panjang, di mana masing-masing panjangnya $1\\frac{1}{4}$ meter. Banyak potongan tali yang dihasilkan adalah...",
          "options": [
            {
              "key": "A",
              "text": "10 potongan"
            },
            {
              "key": "B",
              "text": "15 potongan"
            },
            {
              "key": "C",
              "text": "12 potongan"
            },
            {
              "key": "D",
              "text": "14 potongan"
            }
          ],
          "correctAnswer": "C",
          "hint": "Ubah $1\\frac{1}{4}$ menjadi $\\frac{5}{4}$, lalu hitung $15 : \\frac{5}{4}$.",
          "bestSolution": "**Diketahui:**\n- Panjang tali $15\\text{ meter}$.\n- Panjang setiap potongan $1\\frac{1}{4}\\text{ meter}$.\n\n**Ditanya:** Banyak potongan tali yang dihasilkan.\n\n**Langkah Penyelesaian:**\n1. Ubah pecahan campuran menjadi pecahan biasa:\n$$1\\frac{1}{4} = \\frac{1 \\times 4 + 1}{4} = \\frac{5}{4}$$\n2. Bagi panjang tali total dengan panjang setiap potongan:\n$$15 : \\frac{5}{4} = 15 \\times \\frac{4}{5} = \\frac{60}{5} = 12$$\nJadi banyak potongan tali yang dihasilkan adalah 12 potongan.\n\n**Jawaban:** 12 potongan (Opsi C).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Pemotongan Panjang Tali",
              "caption": "*Tali 15 meter dipotong-potong, masing-masing 1¼ meter",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "1¼ m",
                      "width": 45,
                      "color": "blue"
                    },
                    {
                      "label": "1¼ m",
                      "width": 45,
                      "color": "blue"
                    },
                    {
                      "label": "...",
                      "width": 60,
                      "color": "blue"
                    },
                    {
                      "label": "1¼ m",
                      "width": 45,
                      "color": "blue"
                    }
                  ],
                  "totalLabel": "Total 15 m"
                }
              ],
              "target": "? potong",
              "targetLabel": "Banyak Potongan"
            }
          }
        },
        {
          "id": "sd6-b1-5",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Ibu membeli 3 kantong beras, masing-masing berisi 2,5 kg. Beras tersebut akan dimasukkan ke dalam beberapa wadah kecil berukuran 0,5 kg hingga habis. Banyak wadah kecil yang dibutuhkan Ibu adalah...",
          "options": [
            {
              "key": "A",
              "text": "12 wadah"
            },
            {
              "key": "B",
              "text": "15 wadah"
            },
            {
              "key": "C",
              "text": "10 wadah"
            },
            {
              "key": "D",
              "text": "18 wadah"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung total berat beras seluruhnya dengan mengalikan banyak kantong dan berat tiap kantong, lalu bagi dengan kapasitas satu wadah.",
          "bestSolution": "**Diketahui:**\n- Ibu membeli 3 kantong beras, setiap kantong berisi $2{,}5\\text{ kg}$.\n- Setiap wadah kecil berisi $0{,}5\\text{ kg}$.\n\n**Ditanya:** Banyak wadah kecil yang dibutuhkan.\n\n**Langkah Penyelesaian:**\n1. Hitung total berat beras seluruhnya:\n$$3 \\times 2{,}5 = 7{,}5\\text{ kg}$$\n2. Bagi total berat beras dengan kapasitas satu wadah:\n$$7{,}5 : 0{,}5 = \\frac{75}{5} = 15$$\nJadi banyak wadah kecil yang dibutuhkan Ibu adalah 15 wadah.\n\n**Jawaban:** 15 wadah (Opsi B)."
        },
        {
          "id": "sd6-b1-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil perkalian pecahan $\\frac{3}{4} \\times \\frac{2}{5}$ dalam bentuk paling sederhana adalah...",
          "options": [
            {
              "key": "A",
              "text": "\\frac{6}{20}"
            },
            {
              "key": "B",
              "text": "\\frac{3}{10}"
            },
            {
              "key": "C",
              "text": "\\frac{5}{9}"
            },
            {
              "key": "D",
              "text": "\\frac{1}{2}"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kalikan pembilang dengan pembilang, penyebut dengan penyebut, lalu sederhanakan.",
          "bestSolution": "**Diketahui:**\n- Operasi perkalian pecahan $\\frac{3}{4} \\times \\frac{2}{5}$.\n\n**Ditanya:** Hasil perkalian dalam bentuk paling sederhana.\n\n**Langkah Penyelesaian:**\n1. Kalikan pembilang dengan pembilang dan penyebut dengan penyebut:\n$$\\frac{3}{4} \\times \\frac{2}{5} = \\frac{3 \\times 2}{4 \\times 5} = \\frac{6}{20}$$\n2. Sederhanakan dengan membagi pembilang dan penyebut dengan FPB 2:\n$$\\frac{6 : 2}{20 : 2} = \\frac{3}{10}$$\nJadi hasil paling sederhananya adalah $\\frac{3}{10}$.\n\n**Jawaban:** $\\frac{3}{10}$ (Opsi B)."
        },
        {
          "id": "sd6-b1-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil pembagian pecahan $\\frac{5}{6} : \\frac{2}{3}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "1 \\frac{1}{2}"
            },
            {
              "key": "B",
              "text": "\\frac{10}{18}"
            },
            {
              "key": "C",
              "text": "1 \\frac{1}{4}"
            },
            {
              "key": "D",
              "text": "1 \\frac{1}{5}"
            }
          ],
          "correctAnswer": "C",
          "hint": "Ubah pembagian menjadi perkalian dengan kebalikan pecahan kedua: $\\frac{5}{6} \\times \\frac{3}{2}$.",
          "bestSolution": "**Diketahui:**\n- Operasi pembagian pecahan $\\frac{5}{6} : \\frac{2}{3}$.\n\n**Ditanya:** Hasil pembagian tersebut.\n\n**Langkah Penyelesaian:**\n1. Ubah pembagian menjadi perkalian dengan kebalikan pecahan kedua:\n$$\\frac{5}{6} : \\frac{2}{3} = \\frac{5}{6} \\times \\frac{3}{2}$$\n2. Kalikan pembilang dengan pembilang dan penyebut dengan penyebut:\n$$\\frac{5 \\times 3}{6 \\times 2} = \\frac{15}{12}$$\n3. Sederhanakan dengan membagi pembilang dan penyebut dengan 3, lalu ubah ke pecahan campuran:\n$$\\frac{15 : 3}{12 : 3} = \\frac{5}{4} = 1\\frac{1}{4}$$\nJadi hasilnya adalah $1\\frac{1}{4}$.\n\n**Jawaban:** $1\\frac{1}{4}$ (Opsi C)."
        },
        {
          "id": "sd6-b1-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari $2{,}45 + 1{,}78$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "4,13"
            },
            {
              "key": "B",
              "text": "3,23"
            },
            {
              "key": "C",
              "text": "4,25"
            },
            {
              "key": "D",
              "text": "4,23"
            }
          ],
          "correctAnswer": "D",
          "hint": "Luruskan tanda koma desimal sebelum menjumlahkan bersusun.",
          "bestSolution": "**Diketahui:**\n- Penjumlahan bilangan desimal $2{,}45 + 1{,}78$.\n\n**Ditanya:** Hasil penjumlahan tersebut.\n\n**Langkah Penyelesaian:**\n1. Sejajarkan tanda koma desimal kedua bilangan.\n2. Jumlahkan bagian perseratus: $5 + 8 = 13$, tulis 3 dan simpan 1.\n3. Jumlahkan bagian persepuluh: $4 + 7 + 1 = 12$, tulis 2 dan simpan 1.\n4. Jumlahkan bagian satuan: $2 + 1 + 1 = 4$.\nSehingga hasil penjumlahannya adalah:\n$$2{,}45 + 1{,}78 = 4{,}23$$\nJadi hasilnya adalah $4{,}23$.\n\n**Jawaban:** 4,23 (Opsi D)."
        },
        {
          "id": "sd6-b1-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari $6{,}5 - 2{,}84$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "3,66"
            },
            {
              "key": "B",
              "text": "3,76"
            },
            {
              "key": "C",
              "text": "4,66"
            },
            {
              "key": "D",
              "text": "3,56"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tulis $6{,}50$ agar jumlah digit desimal sama sebelum dikurangkan.",
          "bestSolution": "**Diketahui:**\n- Pengurangan bilangan desimal $6{,}5 - 2{,}84$.\n\n**Ditanya:** Hasil pengurangan tersebut.\n\n**Langkah Penyelesaian:**\n1. Samakan banyak angka di belakang koma dengan menambahkan nol:\n$$6{,}5 = 6{,}50$$\n2. Kurangkan sesuai nilai tempat. Perseratus: meminjam 1 dari persepuluh sehingga $10 - 4 = 6$. Persepuluh: menjadi 4, meminjam 1 dari satuan sehingga $14 - 8 = 6$. Satuan: menjadi 5 sehingga $5 - 2 = 3$.\n$$6{,}50 - 2{,}84 = 3{,}66$$\nJadi hasilnya adalah $3{,}66$.\n\n**Jawaban:** 3,66 (Opsi A)."
        },
        {
          "id": "sd6-b1-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil perkalian desimal $0{,}4 \\times 0{,}25$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "0,01"
            },
            {
              "key": "B",
              "text": "1,0"
            },
            {
              "key": "C",
              "text": "0,1"
            },
            {
              "key": "D",
              "text": "0,15"
            }
          ],
          "correctAnswer": "C",
          "hint": "Ubah hint menjadi: 'Ubah perkalian desimal ke bentuk pecahan biasa atau gunakan sifat perkalian bilangan bulat, lalu hitung jumlah tempat desimal.'",
          "bestSolution": "**Diketahui:**\n- Operasi perkalian bilangan desimal $0{,}4 \\times 0{,}25$.\n\n**Ditanya:** Hasil perkalian tersebut.\n\n**Langkah Penyelesaian:**\n1. Kalikan kedua bilangan seolah tanpa tanda koma terlebih dahulu:\n$$4 \\times 25 = 100$$\n2. Jumlah angka di belakang koma pada kedua bilangan adalah $1 + 2 = 3$ angka.\n3. Letakkan koma desimal sehingga ada 3 angka di belakang koma:\n$$0{,}4 \\times 0{,}25 = 0{,}100 = 0{,}1$$\nJadi hasilnya adalah $0{,}1$.\n\n**Jawaban:** 0,1 (Opsi C)."
        },
        {
          "id": "sd6-b1-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Ibu memiliki 5 kg gula pasir yang akan dibagi sama banyak ke dalam 4 toples. Berapa kg gula dalam setiap toples?",
          "options": [
            {
              "key": "A",
              "text": "$1\\frac{1}{2}$ kg"
            },
            {
              "key": "B",
              "text": "$\\frac{3}{4}$ kg"
            },
            {
              "key": "C",
              "text": "$1\\frac{1}{4}$ kg"
            },
            {
              "key": "D",
              "text": "2 kg"
            }
          ],
          "correctAnswer": "C",
          "hint": "Bagilah 5 dengan 4, lalu nyatakan dalam pecahan campuran.",
          "bestSolution": "**Diketahui:**\n- Ibu memiliki $5\\text{ kg}$ gula pasir.\n- Gula dibagi sama banyak ke dalam 4 toples.\n\n**Ditanya:** Berat gula dalam setiap toples.\n\n**Langkah Penyelesaian:**\n1. Bagi total gula dengan banyak toples:\n$$5 : 4 = \\frac{5}{4}$$\n2. Ubah pecahan biasa menjadi pecahan campuran:\n$$\\frac{5}{4} = 1\\frac{1}{4}\\text{ kg}$$\nJadi setiap toples berisi $1\\frac{1}{4}\\text{ kg}$ gula pasir.\n\n**Jawaban:** $1\\frac{1}{4}$ kg (Opsi C)."
        },
        {
          "id": "sd6-b1-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pak Budi memiliki sebidang tanah seluas 400 m². Sebanyak 0,4 bagian dibangun rumah dan $\\frac{1}{4}$ bagian dijadikan kebun. Sisa tanah untuk halaman adalah...",
          "options": [
            {
              "key": "A",
              "text": "160 m²"
            },
            {
              "key": "B",
              "text": "140 m²"
            },
            {
              "key": "C",
              "text": "180 m²"
            },
            {
              "key": "D",
              "text": "150 m²"
            }
          ],
          "correctAnswer": "B",
          "hint": "Ubah 0,4 menjadi pecahan $\\frac{4}{10}$, lalu hitung luas rumah dan kebun.",
          "bestSolution": "**Diketahui:**\n- Luas tanah $400\\text{ m}^2$.\n- Bagian untuk rumah $0{,}4$ dari luas tanah.\n- Bagian untuk kebun $\\frac{1}{4}$ dari luas tanah.\n\n**Ditanya:** Sisa tanah untuk halaman.\n\n**Langkah Penyelesaian:**\n1. Ubah $0{,}4$ menjadi pecahan $\\frac{4}{10}$, lalu hitung luas rumah:\n$$\\frac{4}{10} \\times 400 = 160\\text{ m}^2$$\n2. Hitung luas kebun:\n$$\\frac{1}{4} \\times 400 = 100\\text{ m}^2$$\n3. Kurangkan luas rumah dan kebun dari luas tanah total:\n$$400 - (160 + 100) = 400 - 260 = 140\\text{ m}^2$$\nJadi sisa tanah untuk halaman adalah $140\\text{ m}^2$.\n\n**Jawaban:** 140 m² (Opsi B).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Pembagian Lahan Tanah",
              "caption": "*Tanah 400 m²: 0,4 bagian rumah dan ¼ bagian kebun",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "Rumah 0,4",
                      "width": 95,
                      "color": "green"
                    },
                    {
                      "label": "Kebun ¼",
                      "width": 75,
                      "color": "blue"
                    },
                    {
                      "label": "Halaman ?",
                      "width": 80,
                      "color": "amber"
                    }
                  ],
                  "totalLabel": "400 m²"
                }
              ],
              "target": "? m²",
              "targetLabel": "Luas Halaman"
            }
          }
        },
        {
          "id": "sd6-b1-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Hasil dari $3 : 0{,}6$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "0,5"
            },
            {
              "key": "B",
              "text": "18"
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
          "correctAnswer": "C",
          "hint": "Kalikan kedua bilangan pada pembagian desimal dengan 10 agar menjadi pembagian bilangan bulat yang lebih sederhana.",
          "bestSolution": "**Diketahui:**\n- Operasi pembagian $3 : 0{,}6$.\n\n**Ditanya:** Hasil pembagian tersebut.\n\n**Langkah Penyelesaian:**\n1. Tulis pembagian dalam bentuk pecahan:\n$$3 : 0{,}6 = \\frac{3}{0{,}6}$$\n2. Kalikan pembilang dan penyebut dengan 10 agar penyebut menjadi bilangan bulat:\n$$\\frac{3 \\times 10}{0{,}6 \\times 10} = \\frac{30}{6} = 5$$\nJadi hasilnya adalah 5.\n\n**Jawaban:** 5 (Opsi C)."
        },
        {
          "id": "sd6-b1-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk pecahan biasa paling sederhana dari bilangan desimal 0,6 adalah...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{3}{5}$"
            },
            {
              "key": "B",
              "text": "$\\frac{6}{100}$"
            },
            {
              "key": "C",
              "text": "$\\frac{2}{3}$"
            },
            {
              "key": "D",
              "text": "$\\frac{6}{10}$"
            }
          ],
          "correctAnswer": "A",
          "hint": "0,6 dibaca \"enam persepuluh\". Sederhanakan $\\frac{6}{10}$.",
          "bestSolution": "**Diketahui:**\n- Bilangan desimal $0{,}6$.\n\n**Ditanya:** Bentuk pecahan biasa paling sederhana.\n\n**Langkah Penyelesaian:**\n1. Tulis bilangan desimal sebagai pecahan persepuluh:\n$$0{,}6 = \\frac{6}{10}$$\n2. Sederhanakan dengan membagi pembilang dan penyebut dengan FPB 2:\n$$\\frac{6 : 2}{10 : 2} = \\frac{3}{5}$$\nJadi bentuk pecahan biasa paling sederhananya adalah $\\frac{3}{5}$.\n\n**Jawaban:** $\\frac{3}{5}$ (Opsi A)."
        },
        {
          "id": "sd6-b1-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah botol berisi $1{,}2$ liter air. Anton meminum $\\frac{1}{3}$ bagiannya. Sisa air di dalam botol adalah...",
          "options": [
            {
              "key": "A",
              "text": "0,8 liter"
            },
            {
              "key": "B",
              "text": "0,4 liter"
            },
            {
              "key": "C",
              "text": "0,6 liter"
            },
            {
              "key": "D",
              "text": "0,9 liter"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ubah hint menjadi: 'Hitung terlebih dahulu bagian air yang diminum dengan mengalikan pecahan dengan total air, lalu kurangkan dari total volume awal.'",
          "bestSolution": "**Diketahui:**\n- Volume air dalam botol $1{,}2\\text{ liter}$.\n- Anton meminum $\\frac{1}{3}$ bagian air.\n\n**Ditanya:** Sisa air di dalam botol.\n\n**Langkah Penyelesaian:**\n1. Hitung volume air yang diminum Anton:\n$$1{,}2 \\times \\frac{1}{3} = 0{,}4\\text{ liter}$$\n2. Kurangkan air yang diminum dari volume awal:\n$$1{,}2 - 0{,}4 = 0{,}8\\text{ liter}$$\nJadi sisa air di dalam botol adalah $0{,}8\\text{ liter}$.\n\n**Jawaban:** 0,8 liter (Opsi A).",
          "visual": {
            "type": "fraction-strip",
            "props": {
              "title": "Kapasitas Air Botol Minum",
              "caption": "*Isi 1,2 liter diminum 1/3 bagiannya",
              "totalParts": 3,
              "shadedParts": 1,
              "label": "1/3 Diminum"
            }
          }
        },
        {
          "id": "sd6-b1-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Hasil dari operasi campuran $\\left(1\\frac{1}{2} + 0{,}75\\right) \\times 0{,}4$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "1,2"
            },
            {
              "key": "B",
              "text": "0,8"
            },
            {
              "key": "C",
              "text": "1,5"
            },
            {
              "key": "D",
              "text": "0,9"
            }
          ],
          "correctAnswer": "D",
          "hint": "Ubah pecahan campuran ke dalam bentuk desimal agar seluruh bilangan di dalam kurung sejenis, baru kalikan.",
          "bestSolution": "**Diketahui:**\n- Operasi campuran $\\left(1\\frac{1}{2} + 0{,}75\\right) \\times 0{,}4$.\n\n**Ditanya:** Hasil operasi campuran tersebut.\n\n**Langkah Penyelesaian:**\n1. Ubah pecahan campuran menjadi bentuk desimal:\n$$1\\frac{1}{2} = 1{,}5$$\n2. Hitung operasi di dalam kurung terlebih dahulu:\n$$1{,}5 + 0{,}75 = 2{,}25$$\n3. Kalikan hasilnya dengan $0{,}4$:\n$$2{,}25 \\times 0{,}4 = 0{,}9$$\nJadi hasilnya adalah $0{,}9$.\n\n**Jawaban:** 0,9 (Opsi D)."
        },
        {
          "id": "sd6-b1-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Rina memiliki pita sepanjang 4,5 meter. Ia memotong pita tersebut masing-masing sepanjang $\\frac{3}{4}$ meter. Berapa banyak potongan pita yang diperoleh Rina?",
          "options": [
            {
              "key": "A",
              "text": "6 potongan"
            },
            {
              "key": "B",
              "text": "5 potongan"
            },
            {
              "key": "C",
              "text": "7 potongan"
            },
            {
              "key": "D",
              "text": "8 potongan"
            }
          ],
          "correctAnswer": "A",
          "hint": "Geser koma ke kanan dengan jumlah langkah yang sama pada kedua bilangan desimal agar pembagian berubah menjadi bilangan bulat.",
          "bestSolution": "**Diketahui:**\n- Panjang pita Rina $4{,}5\\text{ meter}$.\n- Setiap potongan pita panjangnya $\\frac{3}{4}\\text{ meter}$.\n\n**Ditanya:** Banyak potongan pita yang diperoleh Rina.\n\n**Langkah Penyelesaian:**\n1. Ubah $4{,}5$ menjadi pecahan biasa, lalu ubah pembagian menjadi perkalian dengan kebalikan pecahan kedua:\n$$4{,}5 : \\frac{3}{4} = \\frac{9}{2} \\times \\frac{4}{3}$$\n2. Kalikan pembilang dan penyebut:\n$$\\frac{9 \\times 4}{2 \\times 3} = \\frac{36}{6} = 6$$\nJadi Rina memperoleh 6 potongan pita.\n\n**Jawaban:** 6 potongan (Opsi A)."
        },
        {
          "id": "sd6-b1-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah botol berisi $1\\frac{1}{2}$ liter jus yang dibagikan sama banyak kepada 6 anak. Setiap anak mendapat jus sebanyak...",
          "options": [
            {
              "key": "A",
              "text": "$\\frac{1}{4}$ liter"
            },
            {
              "key": "B",
              "text": "$\\frac{1}{3}$ liter"
            },
            {
              "key": "C",
              "text": "$\\frac{1}{2}$ liter"
            },
            {
              "key": "D",
              "text": "$\\frac{1}{6}$ liter"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ubah $1\\frac{1}{2}$ menjadi $\\frac{3}{2}$, lalu bagi dengan 6.",
          "bestSolution": "**Diketahui:**\n- Volume jus dalam botol $1\\frac{1}{2}\\text{ liter}$.\n- Jus dibagikan sama banyak kepada 6 anak.\n\n**Ditanya:** Volume jus yang diterima setiap anak.\n\n**Langkah Penyelesaian:**\n1. Ubah pecahan campuran menjadi pecahan biasa:\n$$1\\frac{1}{2} = \\frac{3}{2}$$\n2. Bagi volume jus dengan banyak anak:\n$$\\frac{3}{2} : 6 = \\frac{3}{2 \\times 6} = \\frac{3}{12}$$\n3. Sederhanakan dengan membagi pembilang dan penyebut dengan 3:\n$$\\frac{3 : 3}{12 : 3} = \\frac{1}{4}\\text{ liter}$$\nJadi setiap anak mendapat $\\frac{1}{4}\\text{ liter}$ jus.\n\n**Jawaban:** $\\frac{1}{4}$ liter (Opsi A)."
        },
        {
          "id": "sd6-b1-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Urutan bilangan $0{,}65$; $\\frac{5}{8}$; $60\\%$; $0{,}7$ dari yang terbesar ke terkecil adalah...",
          "options": [
            {
              "key": "A",
              "text": "0,7; 5/8; 0,65; 60%"
            },
            {
              "key": "B",
              "text": "60%; 5/8; 0,65; 0,7"
            },
            {
              "key": "C",
              "text": "0,65; 0,7; 5/8; 60%"
            },
            {
              "key": "D",
              "text": "0,7; 0,65; 5/8; 60%"
            }
          ],
          "correctAnswer": "D",
          "hint": "Nyatakan semua bilangan (desimal, pecahan biasa, dan persen) ke bentuk desimal dua atau tiga angka di belakang koma agar mudah diurutkan.",
          "bestSolution": "**Diketahui:**\n- Bilangan $0{,}65$; $\\frac{5}{8}$; $60\\%$; dan $0{,}7$.\n\n**Ditanya:** Urutan bilangan dari yang terbesar ke terkecil.\n\n**Langkah Penyelesaian:**\n1. Ubah semua bilangan menjadi bentuk desimal agar mudah dibandingkan:\n$$0{,}7 = 0{,}700$$\n$$0{,}65 = 0{,}650$$\n$$\\frac{5}{8} = 0{,}625$$\n$$60\\% = \\frac{60}{100} = 0{,}600$$\n2. Bandingkan nilai desimalnya: $0{,}700 > 0{,}650 > 0{,}625 > 0{,}600$.\n3. Tuliskan kembali sesuai bilangan semula: $0{,}7$; $0{,}65$; $\\frac{5}{8}$; $60\\%$.\nJadi urutan dari terbesar ke terkecil adalah 0,7; 0,65; 5/8; 60%.\n\n**Jawaban:** 0,7; 0,65; 5/8; 60% (Opsi D)."
        },
        {
          "id": "sd6-b1-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Nilai dari $\\frac{0{,}25 \\times 0{,}8}{0{,}05}$ adalah...",
          "options": [
            {
              "key": "A",
              "text": "0,4"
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
              "text": "0,04"
            }
          ],
          "correctAnswer": "B",
          "hint": "Ubah hint menjadi: 'Sederhanakan pembilang dengan mengalikan desimalnya terlebih dahulu sebelum melakukan pembagian dengan penyebut.'",
          "bestSolution": "**Diketahui:**\n- Bentuk pecahan $\\frac{0{,}25 \\times 0{,}8}{0{,}05}$.\n\n**Ditanya:** Nilai dari bentuk tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung operasi pada pembilang terlebih dahulu:\n$$0{,}25 \\times 0{,}8 = 0{,}2$$\n2. Bagi hasil pembilang dengan penyebut, kalikan pembilang dan penyebut dengan 100 agar penyebut menjadi bilangan bulat:\n$$\\frac{0{,}2}{0{,}05} = \\frac{0{,}2 \\times 100}{0{,}05 \\times 100} = \\frac{20}{5} = 4$$\nJadi nilai dari bentuk tersebut adalah 4.\n\n**Jawaban:** 4 (Opsi B)."
        }
      ]
    },
    {
      "id": "sd6-bab2-rasio",
      "title": "Bab 2: Rasio",
      "summary": {
        "overview": "Pernahkah kalian membantu ibu mencampurkan air sirup dan air mineral saat menyiapkan hidangan buka puasa? Jika ibu menyarankan 'Campurkan 1 gelas sirup untuk setiap 3 gelas air', artinya perbandingan sirup terhadap air adalah 1 banding 3. Jika kalian ingin membuat minuman yang lebih banyak untuk 12 orang tamu, berapa gelas sirup dan air yang harus disiapkan? Pertanyaan ini diselesaikan menggunakan konsep Rasio. Para insinyur sipil dan arsitek juga menggunakan prinsip perbandingan rasio serupa saat mencampurkan semen, pasir, dan kerikil untuk mengecor tiang fondasi bangunan yang kokoh.\n\nRasio adalah perbandingan matematis antara dua kuantitas besaran yang sejenis. Pemahaman rasio sangat berguna dalam banyak hal: menentukan takaran bahan adonan roti, menghitung perbandingan jumlah siswa laki-laki dan perempuan di kelas, memperkirakan waktu tempuh perjalanan, hingga membaca skala gambar denah rumah idaman.\n\nBab ini menuntun siswa Kelas 6 memahami konsep dasar rasio $a : b$, menyederhanakan bentuk rasio, mencari rasio senilai (ekuivalen), membagi jumlah barang berdasarkan perbandingan proporsional yang diketahui, serta menyelesaikan masalah perbandingan kontekstual di lingkungan sekitar.",
        "coreConcepts": [
          "Konsep Rasio: Cara membandingkan dua nilai besaran yang sejenis. Ditulis dalam bentuk $a : b$ (dibaca '$a$ berbanding $b$') atau dalam bentuk pecahan $\\frac{a}{b}$.",
          "Rasio Sederhana: Menyederhanakan nilai perbandingan dengan membagi kedua angka dengan Faktor Persekutuan Terbesar (FPB) sampai tidak dapat dibagi lagi.",
          "Rasio Senilai (Ekuivalen): Rasio yang memiliki nilai perbandingan yang sama. Diperoleh dengan mengalikan atau membagi kedua besaran dengan bilangan yang sama.",
          "Pembagian Berdasarkan Rasio: Jika sejumlah kuantitas total $T$ dibagi dengan rasio $a : b$, maka bagian pertama adalah $\\frac{a}{a + b} \\times T$ dan bagian kedua adalah $\\frac{b}{a + b} \\times T$."
        ],
        "workedExamples": [
          {
            "title": "Menyederhanakan Rasio Siswa Kelas",
            "problem": "Di sebuah kelas terdapat 16 siswa laki-laki dan 24 siswa perempuan. Tentukan rasio perbandingan paling sederhana antara jumlah siswa laki-laki dan siswa perempuan.",
            "solution": "Langkah 1: Tuliskan rasio perbandingannya:\n$$\\text{Laki-laki} : \\text{Perempuan} = 16 : 24$$\n\nLangkah 2: Cari FPB dari 16 dan 24, yaitu 8.\n\nLangkah 3: Bagi kedua angka dengan FPB 8:\n$$16 : 8 = 2$$\n$$24 : 8 = 3$$\nRasio paling sederhananya adalah **$2 : 3$**."
          },
          {
            "title": "Membagi Uang Saku Berdasarkan Rasio",
            "problem": "Ayah membagikan uang saku sebesar Rp50.000,00 kepada Andi dan Budi dengan perbandingan $2 : 3$. Berapa rupiah uang saku yang diterima masing-masing anak?",
            "solution": "Langkah 1: Hitung jumlah bagian rasio: $2 + 3 = 5$ bagian.\n\nLangkah 2: Hitung uang yang diterima Andi (2 bagian):\n$$\\text{Andi} = \\frac{2}{5} \\times 50.000 = 20.000$$\n\nLangkah 3: Hitung uang yang diterima Budi (3 bagian):\n$$\\text{Budi} = \\frac{3}{5} \\times 50.000 = 30.000$$\nAndi menerima **Rp20.000,00** dan Budi menerima **Rp30.000,00**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Notasi Rasio",
            "formula": "a : b = \\frac{a}{b}"
          },
          {
            "label": "Proporsi Bagian",
            "formula": "\\text{Bagian } A = \\frac{a}{a + b} \\times \\text{Total}"
          }
        ],
        "misconceptions": [
          "Tertukar urutan saat menuliskan rasio: jika ditanya rasio laki-laki terhadap perempuan, jangan menuliskan jumlah perempuan terlebih dahulu.",
          "Membagi total jumlah barang langsung dengan salah satu angka rasio tanpa menjumlahkan seluruh bagian rasio terlebih dahulu."
        ],
        "tutorTip": "Ingat rumus praktis pembagian rasio: Cari total bagian terlebih dahulu (jumlahkan angka rasionya), lalu bagi total benda dengan total bagian tersebut untuk mencari nilai per 1 bagian!"
      },
      "questions": [
        {
          "id": "sd6-b2-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Bentuk paling sederhana dari rasio 15 : 25 adalah...",
          "options": [
            {
              "key": "A",
              "text": "5 : 3"
            },
            {
              "key": "B",
              "text": "3 : 5"
            },
            {
              "key": "C",
              "text": "1 : 2"
            },
            {
              "key": "D",
              "text": "3 : 4"
            }
          ],
          "correctAnswer": "B",
          "hint": "Bagi kedua angka dengan angka 5 (FPB dari 15 dan 25).",
          "bestSolution": "**Diketahui:**\n- Rasio $15 : 25$.\n\n**Ditanya:** Bentuk paling sederhana dari rasio tersebut.\n\n**Langkah Penyelesaian:**\n1. Cari FPB dari 15 dan 25. Faktor persekutuan terbesarnya adalah 5.\n2. Bagi kedua suku rasio dengan 5:\n$$15 : 25 = (15 : 5) : (25 : 5) = 3 : 5$$\nJadi bentuk paling sederhananya adalah $3 : 5$.\n\n**Jawaban:** 3 : 5 (Opsi B).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Penyederhanaan Rasio 15 : 25",
              "caption": "*Bagi kedua bilangan dengan faktor persekutuan terbesarnya",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "15",
                      "width": 75,
                      "color": "blue"
                    }
                  ],
                  "totalLabel": "Bilangan pertama"
                },
                {
                  "segments": [
                    {
                      "label": "25",
                      "width": 125,
                      "color": "green"
                    }
                  ],
                  "totalLabel": "Bilangan kedua"
                }
              ],
              "target": "? : ?",
              "targetLabel": "Rasio Sederhana"
            }
          }
        },
        {
          "id": "sd6-b2-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Di dalam sebuah kandang terdapat 12 ekor ayam dan 18 ekor bebek. Rasio jumlah ayam terhadap jumlah seluruh ternak di kandang adalah...",
          "options": [
            {
              "key": "A",
              "text": "2 : 3"
            },
            {
              "key": "B",
              "text": "3 : 5"
            },
            {
              "key": "C",
              "text": "2 : 5"
            },
            {
              "key": "D",
              "text": "1 : 3"
            }
          ],
          "correctAnswer": "C",
          "hint": "Hitung total seluruh ternak dengan menjumlahkan ayam dan itik, lalu nyatakan perbandingan ayam terhadap total tersebut dalam bentuk paling sederhana.",
          "bestSolution": "**Diketahui:**\n- Di dalam kandang terdapat 12 ekor ayam dan 18 ekor bebek.\n\n**Ditanya:** Rasio jumlah ayam terhadap jumlah seluruh ternak.\n\n**Langkah Penyelesaian:**\n1. Hitung jumlah seluruh ternak di kandang:\n$$12 + 18 = 30\\text{ ekor}$$\n2. Tulis rasio jumlah ayam terhadap seluruh ternak:\n$$12 : 30$$\n3. Sederhanakan dengan membagi kedua suku dengan FPB 6:\n$$(12 : 6) : (30 : 6) = 2 : 5$$\nJadi rasionya adalah $2 : 5$.\n\n**Jawaban:** 2 : 5 (Opsi C).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Ternak di Kandang",
              "caption": "*12 ekor ayam dan 18 ekor bebek",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "Ayam (12)",
                      "width": 60,
                      "color": "blue"
                    }
                  ],
                  "totalLabel": "12 Ekor"
                },
                {
                  "segments": [
                    {
                      "label": "Bebek (18)",
                      "width": 90,
                      "color": "green"
                    }
                  ],
                  "totalLabel": "18 Ekor"
                }
              ],
              "target": "? : ?",
              "targetLabel": "Ayam : Seluruh Ternak"
            }
          }
        },
        {
          "id": "sd6-b2-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Perbandingan umur Rina dan umur adiknya adalah 5 : 3. Jika umur Rina saat ini adalah 15 tahun, maka umur adiknya adalah...",
          "options": [
            {
              "key": "A",
              "text": "10 tahun"
            },
            {
              "key": "B",
              "text": "8 tahun"
            },
            {
              "key": "C",
              "text": "9 tahun"
            },
            {
              "key": "D",
              "text": "12 tahun"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tentukan nilai 1 bagian rasio dari umur yang diketahui, lalu kalikan dengan angka bagian milik adiknya.",
          "bestSolution": "**Diketahui:**\n- Perbandingan umur Rina dan adiknya $5 : 3$.\n- Umur Rina saat ini 15 tahun.\n\n**Ditanya:** Umur adik Rina.\n\n**Langkah Penyelesaian:**\n1. Hitung nilai 1 bagian rasio berdasarkan umur Rina:\n$$\\text{Nilai 1 bagian} = 15 : 5 = 3\\text{ tahun}$$\n2. Kalikan nilai 1 bagian dengan bagian umur adik:\n$$3 \\times 3 = 9\\text{ tahun}$$\nJadi umur adik Rina adalah 9 tahun.\n\n**Jawaban:** 9 tahun (Opsi C).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Model Bar Perbandingan Umur",
              "caption": "*Rasio umur Rina (5 kotak) dan adik (3 kotak)",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "1",
                      "width": 18,
                      "color": "blue"
                    },
                    {
                      "label": "1",
                      "width": 18,
                      "color": "blue"
                    },
                    {
                      "label": "1",
                      "width": 18,
                      "color": "blue"
                    },
                    {
                      "label": "1",
                      "width": 18,
                      "color": "blue"
                    },
                    {
                      "label": "1",
                      "width": 18,
                      "color": "blue"
                    }
                  ],
                  "totalLabel": "Rina (5)"
                },
                {
                  "segments": [
                    {
                      "label": "1",
                      "width": 18,
                      "color": "green"
                    },
                    {
                      "label": "1",
                      "width": 18,
                      "color": "green"
                    },
                    {
                      "label": "1",
                      "width": 18,
                      "color": "green"
                    }
                  ],
                  "totalLabel": "Adik (3)"
                }
              ],
              "target": "5 : 3",
              "targetLabel": "Rasio Umur"
            }
          }
        },
        {
          "id": "sd6-b2-4",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah resep kue membutuhkan tepung dan gula dengan rasio 4 : 3. Jika seorang koki menggunakan 600 gram tepung terigu, berapa gram gula pasir yang harus ditambahkan?",
          "options": [
            {
              "key": "A",
              "text": "400 gram"
            },
            {
              "key": "B",
              "text": "500 gram"
            },
            {
              "key": "C",
              "text": "350 gram"
            },
            {
              "key": "D",
              "text": "450 gram"
            }
          ],
          "correctAnswer": "D",
          "hint": "Cari berat untuk 1 bagian rasio terlebih dahulu dengan membagi berat tepung oleh bagiannya, lalu kalikan untuk bagian gula.",
          "bestSolution": "**Diketahui:**\n- Resep membutuhkan tepung dan gula dengan rasio $4 : 3$.\n- Tepung terigu yang digunakan 600 gram.\n\n**Ditanya:** Banyak gula pasir yang harus ditambahkan.\n\n**Langkah Penyelesaian:**\n1. Hitung nilai 1 bagian rasio dari berat tepung:\n$$\\text{Nilai 1 bagian} = \\frac{600}{4} = 150\\text{ gram}$$\n2. Kalikan nilai 1 bagian dengan bagian gula:\n$$3 \\times 150 = 450\\text{ gram}$$\nJadi gula pasir yang harus ditambahkan adalah 450 gram.\n\n**Jawaban:** 450 gram (Opsi D).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Resep Kue (Tepung & Gula)",
              "caption": "*Rasio 4 bagian tepung dan 3 bagian gula",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "Tepung (4)",
                      "width": 80,
                      "color": "blue"
                    }
                  ],
                  "totalLabel": "4 Bagian"
                },
                {
                  "segments": [
                    {
                      "label": "Gula (3)",
                      "width": 60,
                      "color": "amber"
                    }
                  ],
                  "totalLabel": "3 Bagian"
                }
              ],
              "target": "4 : 3",
              "targetLabel": "Rasio Bahan"
            }
          }
        },
        {
          "id": "sd6-b2-5",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Uang tabungan Dimas dan Fajar berjumlah Rp120.000,00. Jika perbandingan uang Dimas dan Fajar adalah 3 : 5, maka selisih uang tabungan mereka berdua adalah...",
          "options": [
            {
              "key": "A",
              "text": "Rp45.000,00"
            },
            {
              "key": "B",
              "text": "Rp75.000,00"
            },
            {
              "key": "C",
              "text": "Rp20.000,00"
            },
            {
              "key": "D",
              "text": "Rp30.000,00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Jumlahkan angka rasio untuk mencari nilai 1 bagian dari total tabungan mereka, lalu kalikan dengan selisih angka rasio.",
          "bestSolution": "**Diketahui:**\n- Jumlah uang tabungan Dimas dan Fajar Rp120.000,00.\n- Perbandingan uang Dimas dan Fajar $3 : 5$.\n\n**Ditanya:** Selisih uang tabungan mereka berdua.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan bagian rasio:\n$$3 + 5 = 8\\text{ bagian}$$\n2. Hitung nilai 1 bagian:\n$$\\frac{120.000}{8} = 15.000$$\n3. Hitung selisih bagian rasio:\n$$5 - 3 = 2\\text{ bagian}$$\n4. Kalikan selisih bagian dengan nilai 1 bagian:\n$$2 \\times 15.000 = \\text{Rp}30.000,00$$\nJadi selisih uang tabungan mereka adalah Rp30.000,00.\n\n**Jawaban:** Rp30.000,00 (Opsi D).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Tabungan Dimas dan Fajar",
              "caption": "*Jumlah tabungan Rp120.000 dengan rasio 3 : 5",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "Dimas (3)",
                      "width": 60,
                      "color": "blue"
                    }
                  ],
                  "totalLabel": "3 Bagian"
                },
                {
                  "segments": [
                    {
                      "label": "Fajar (5)",
                      "width": 100,
                      "color": "green"
                    }
                  ],
                  "totalLabel": "5 Bagian"
                }
              ],
              "target": "Rp120.000",
              "targetLabel": "Total Tabungan"
            }
          }
        },
        {
          "id": "sd6-b2-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bentuk paling sederhana dari rasio 18 : 24 adalah...",
          "options": [
            {
              "key": "A",
              "text": "3 : 4"
            },
            {
              "key": "B",
              "text": "2 : 3"
            },
            {
              "key": "C",
              "text": "4 : 5"
            },
            {
              "key": "D",
              "text": "9 : 12"
            }
          ],
          "correctAnswer": "A",
          "hint": "Bagi kedua suku perbandingan tersebut dengan FPB dari keduanya hingga diperoleh bentuk rasio paling sederhana.",
          "bestSolution": "**Diketahui:**\n- Rasio $18 : 24$.\n\n**Ditanya:** Bentuk paling sederhana dari rasio tersebut.\n\n**Langkah Penyelesaian:**\n1. Cari FPB dari 18 dan 24. Faktor persekutuan terbesarnya adalah 6.\n2. Bagi kedua suku rasio dengan 6:\n$$18 : 24 = (18 : 6) : (24 : 6) = 3 : 4$$\nJadi rasio paling sederhananya adalah $3 : 4$.\n\n**Jawaban:** 3 : 4 (Opsi A)."
        },
        {
          "id": "sd6-b2-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Perbandingan banyak kelereng Doni dan Budi adalah 3 : 5. Jika kelereng Budi berjumlah 35 butir, banyak kelereng Doni adalah...",
          "options": [
            {
              "key": "A",
              "text": "20 butir"
            },
            {
              "key": "B",
              "text": "21 butir"
            },
            {
              "key": "C",
              "text": "25 butir"
            },
            {
              "key": "D",
              "text": "15 butir"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung nilai 1 bagian rasio dengan membagi kelereng Budi dengan angka 5, lalu kalikan hasilnya dengan 3.",
          "bestSolution": "**Diketahui:**\n- Perbandingan kelereng Doni dan Budi $3 : 5$.\n- Kelereng Budi berjumlah 35 butir.\n\n**Ditanya:** Banyak kelereng Doni.\n\n**Langkah Penyelesaian:**\n1. Hitung nilai 1 bagian rasio dari jumlah kelereng Budi:\n$$35 : 5 = 7\\text{ butir}$$\n2. Kalikan nilai 1 bagian dengan bagian milik Doni:\n$$3 \\times 7 = 21\\text{ butir}$$\nJadi banyak kelereng Doni adalah 21 butir.\n\n**Jawaban:** 21 butir (Opsi B).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Kelereng Doni dan Budi",
              "caption": "*Rasio 3 : 5, kelereng Budi berjumlah 35 butir",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "Doni (3)",
                      "width": 60,
                      "color": "blue"
                    }
                  ],
                  "totalLabel": "? Butir"
                },
                {
                  "segments": [
                    {
                      "label": "Budi (5)",
                      "width": 100,
                      "color": "green"
                    }
                  ],
                  "totalLabel": "35 Butir"
                }
              ],
              "target": "? butir",
              "targetLabel": "Kelereng Doni"
            }
          }
        },
        {
          "id": "sd6-b2-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Umur Ayah berbanding umur Dimas adalah 7 : 2. Jika jumlah umur keduanya adalah 45 tahun, berapakah umur Dimas?",
          "options": [
            {
              "key": "A",
              "text": "14 tahun"
            },
            {
              "key": "B",
              "text": "8 tahun"
            },
            {
              "key": "C",
              "text": "10 tahun"
            },
            {
              "key": "D",
              "text": "12 tahun"
            }
          ],
          "correctAnswer": "C",
          "hint": "Jumlahkan bagian rasio Ayah dan Dimas sebagai penyebut, lalu kalikan pecahan bagian Dimas dengan total umur 45 tahun.",
          "bestSolution": "**Diketahui:**\n- Perbandingan umur Ayah dan Dimas $7 : 2$.\n- Jumlah umur keduanya 45 tahun.\n\n**Ditanya:** Umur Dimas.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan bagian rasio umur Ayah dan Dimas:\n$$7 + 2 = 9\\text{ bagian}$$\n2. Kalikan bagian umur Dimas terhadap jumlah bagian dengan total umur:\n$$\\frac{2}{9} \\times 45 = 2 \\times 5 = 10\\text{ tahun}$$\nJadi umur Dimas adalah 10 tahun.\n\n**Jawaban:** 10 tahun (Opsi C).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Perbandingan Umur Ayah dan Dimas",
              "caption": "*Rasio 7 : 2, jumlah umur keduanya adalah 45 tahun",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "Ayah (7 kotak)",
                      "width": 105,
                      "color": "blue"
                    }
                  ],
                  "totalLabel": "7 Unit"
                },
                {
                  "segments": [
                    {
                      "label": "Dimas (2 kotak)",
                      "width": 35,
                      "color": "green"
                    }
                  ],
                  "totalLabel": "2 Unit"
                }
              ],
              "target": "45 Tahun",
              "targetLabel": "Jumlah Umur"
            }
          }
        },
        {
          "id": "sd6-b2-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Perbandingan uang saku Riko dan Andi adalah 4 : 7. Jika selisih uang saku mereka adalah Rp15.000,00, berapakah uang saku Riko?",
          "options": [
            {
              "key": "A",
              "text": "Rp25.000,00"
            },
            {
              "key": "B",
              "text": "Rp35.000,00"
            },
            {
              "key": "C",
              "text": "Rp18.000,00"
            },
            {
              "key": "D",
              "text": "Rp20.000,00"
            }
          ],
          "correctAnswer": "D",
          "hint": "Cari selisih bagian rasio untuk menemukan nilai 1 bagiannya dari selisih uang yang diketahui, lalu kalikan dengan bagian milik Riko.",
          "bestSolution": "**Diketahui:**\n- Perbandingan uang saku Riko dan Andi $4 : 7$.\n- Selisih uang saku mereka Rp15.000,00.\n\n**Ditanya:** Uang saku Riko.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih bagian rasio:\n$$7 - 4 = 3\\text{ bagian}$$\n2. Hitung nilai 1 bagian dari selisih uang:\n$$15.000 : 3 = 5.000$$\n3. Kalikan dengan bagian milik Riko:\n$$4 \\times 5.000 = \\text{Rp}20.000,00$$\nJadi uang saku Riko adalah Rp20.000,00.\n\n**Jawaban:** Rp20.000,00 (Opsi D).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Selisih Uang Saku Riko dan Andi",
              "caption": "*Rasio 4 : 7 dengan selisih uang saku Rp15.000",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "Riko (4)",
                      "width": 60,
                      "color": "blue"
                    }
                  ],
                  "totalLabel": "4 Bagian"
                },
                {
                  "segments": [
                    {
                      "label": "Andi (7)",
                      "width": 105,
                      "color": "green"
                    }
                  ],
                  "totalLabel": "7 Bagian"
                }
              ],
              "target": "Rp15.000",
              "targetLabel": "Selisih (3 Unit)"
            }
          }
        },
        {
          "id": "sd6-b2-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah mobil membutuhkan 3 liter bensin untuk menempuh jarak 45 km. Berapa liter bensin yang dibutuhkan untuk menempuh jarak 120 km?",
          "options": [
            {
              "key": "A",
              "text": "9 liter"
            },
            {
              "key": "B",
              "text": "10 liter"
            },
            {
              "key": "C",
              "text": "8 liter"
            },
            {
              "key": "D",
              "text": "7 liter"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tentukan banyak kilometer per liter bensin, lalu bagi total jarak 120 km dengan nilai tersebut.",
          "bestSolution": "**Diketahui:**\n- Sebuah mobil membutuhkan 3 liter bensin untuk menempuh jarak 45 km.\n\n**Ditanya:** Bensin yang dibutuhkan untuk menempuh jarak 120 km.\n\n**Langkah Penyelesaian:**\n1. Hitung jarak yang ditempuh untuk setiap 1 liter bensin:\n$$45 : 3 = 15\\text{ km per liter}$$\n2. Bagi jarak 120 km dengan jarak per liter bensin:\n$$120 : 15 = 8\\text{ liter}$$\nJadi bensin yang dibutuhkan adalah 8 liter.\n\n**Jawaban:** 8 liter (Opsi C).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Konsumsi Bensin Mobil",
              "caption": "*3 liter bensin untuk menempuh jarak 45 km",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "3 Liter",
                      "width": 60,
                      "color": "blue"
                    }
                  ],
                  "totalLabel": "Bahan Bakar"
                },
                {
                  "segments": [
                    {
                      "label": "45 km",
                      "width": 150,
                      "color": "green"
                    }
                  ],
                  "totalLabel": "Jarak Tempuh"
                }
              ],
              "target": "? liter",
              "targetLabel": "Bahan Bakar 120 km"
            }
          }
        },
        {
          "id": "sd6-b2-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Pada peta berskala 1 : 500.000, jarak antara kota A dan kota B adalah 4 cm. Jarak sebenarnya antara kedua kota tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "20 km"
            },
            {
              "key": "B",
              "text": "200 km"
            },
            {
              "key": "C",
              "text": "2 km"
            },
            {
              "key": "D",
              "text": "25 km"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kalikan jarak pada peta dengan angka skala peta, lalu konversikan hasilnya dari sentimeter ke kilometer.",
          "bestSolution": "**Diketahui:**\n- Skala peta $1 : 500.000$.\n- Jarak kota A dan kota B pada peta 4 cm.\n\n**Ditanya:** Jarak sebenarnya antara kedua kota.\n\n**Langkah Penyelesaian:**\n1. Kalikan jarak pada peta dengan angka skala:\n$$\\text{Jarak sebenarnya} = 4 \\times 500.000 = 2.000.000\\text{ cm}$$\n2. Konversikan satuan sentimeter ke kilometer. Karena $1\\text{ km} = 100.000\\text{ cm}$:\n$$2.000.000 : 100.000 = 20\\text{ km}$$\nJadi jarak sebenarnya antara kedua kota adalah 20 km.\n\n**Jawaban:** 20 km (Opsi A)."
        },
        {
          "id": "sd6-b2-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Jarak sebenarnya antara dua gedung adalah 150 meter. Pada denah berskala 1 : 1.000, jarak kedua gedung tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "1,5 cm"
            },
            {
              "key": "B",
              "text": "150 cm"
            },
            {
              "key": "C",
              "text": "15 cm"
            },
            {
              "key": "D",
              "text": "0,15 cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Konversikan jarak sebenarnya dari meter ke sentimeter terlebih dahulu, lalu bagi dengan angka skala peta.",
          "bestSolution": "**Diketahui:**\n- Jarak sebenarnya antara dua gedung 150 meter.\n- Skala denah $1 : 1.000$.\n\n**Ditanya:** Jarak kedua gedung pada denah.\n\n**Langkah Penyelesaian:**\n1. Ubah jarak sebenarnya dari meter ke sentimeter:\n$$150\\text{ m} = 150 \\times 100 = 15.000\\text{ cm}$$\n2. Bagi jarak sebenarnya dengan angka skala:\n$$\\text{Jarak denah} = \\frac{15.000}{1.000} = 15\\text{ cm}$$\nJadi jarak kedua gedung pada denah adalah 15 cm.\n\n**Jawaban:** 15 cm (Opsi C)."
        },
        {
          "id": "sd6-b2-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Resep kue membutuhkan 200 gram tepung untuk setiap 150 gram gula. Jika Ibu menggunakan 600 gram tepung, berapa gram gula yang harus ditambahkan?",
          "options": [
            {
              "key": "A",
              "text": "450 gram"
            },
            {
              "key": "B",
              "text": "400 gram"
            },
            {
              "key": "C",
              "text": "500 gram"
            },
            {
              "key": "D",
              "text": "350 gram"
            }
          ],
          "correctAnswer": "A",
          "hint": "Tentukan faktor kelipatan pemakaian tepung terhadap resep awal, lalu kalikan takaran gula dengan faktor pengali tersebut.",
          "bestSolution": "**Diketahui:**\n- Resep kue membutuhkan 200 gram tepung untuk setiap 150 gram gula.\n- Ibu menggunakan 600 gram tepung.\n\n**Ditanya:** Gula yang harus ditambahkan.\n\n**Langkah Penyelesaian:**\n1. Tentukan faktor pengali pemakaian tepung:\n$$600 : 200 = 3$$\n2. Kalikan takaran gula dengan faktor pengali:\n$$3 \\times 150 = 450\\text{ gram}$$\nJadi gula yang harus ditambahkan adalah 450 gram.\n\n**Jawaban:** 450 gram (Opsi A)."
        },
        {
          "id": "sd6-b2-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Seorang penjahit dapat menyelesaikan 12 potong kemeja dalam waktu 3 hari. Berapa potong kemeja yang dapat diselesaikan dalam waktu 10 hari?",
          "options": [
            {
              "key": "A",
              "text": "36 potong"
            },
            {
              "key": "B",
              "text": "45 potong"
            },
            {
              "key": "C",
              "text": "30 potong"
            },
            {
              "key": "D",
              "text": "40 potong"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung jumlah kemeja yang dapat diselesaikan dalam 1 hari, lalu kalikan dengan jumlah hari yang ditanyakan.",
          "bestSolution": "**Diketahui:**\n- Seorang penjahit menyelesaikan 12 potong kemeja dalam waktu 3 hari.\n\n**Ditanya:** Banyak kemeja yang dapat diselesaikan dalam waktu 10 hari.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak kemeja yang diselesaikan dalam 1 hari:\n$$12 : 3 = 4\\text{ potong per hari}$$\n2. Kalikan dengan waktu 10 hari:\n$$4 \\times 10 = 40\\text{ potong}$$\nJadi dalam waktu 10 hari dapat diselesaikan 40 potong kemeja.\n\n**Jawaban:** 40 potong (Opsi D)."
        },
        {
          "id": "sd6-b2-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Perbandingan siswa laki-laki dan perempuan di kelas 6 adalah 3 : 4. Jika jumlah siswa perempuan adalah 20 orang, berapa jumlah seluruh siswa di kelas tersebut?",
          "options": [
            {
              "key": "A",
              "text": "32 orang"
            },
            {
              "key": "B",
              "text": "35 orang"
            },
            {
              "key": "C",
              "text": "40 orang"
            },
            {
              "key": "D",
              "text": "30 orang"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung jumlah siswa laki-laki terlebih dahulu berdasarkan rasio dan jumlah siswa perempuan, lalu jumlahkan keduanya.",
          "bestSolution": "**Diketahui:**\n- Perbandingan siswa laki-laki dan perempuan $3 : 4$.\n- Jumlah siswa perempuan 20 orang.\n\n**Ditanya:** Jumlah seluruh siswa di kelas tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung nilai 1 bagian rasio dari jumlah siswa perempuan:\n$$20 : 4 = 5\\text{ orang}$$\n2. Hitung jumlah siswa laki-laki:\n$$3 \\times 5 = 15\\text{ orang}$$\n3. Jumlahkan siswa laki-laki dan perempuan:\n$$15 + 20 = 35\\text{ orang}$$\nJadi jumlah seluruh siswa di kelas tersebut adalah 35 orang.\n\n**Jawaban:** 35 orang (Opsi B).",
          "visual": {
            "type": "bar-model",
            "props": {
              "title": "Siswa Laki-Laki dan Perempuan",
              "caption": "*Rasio 3 : 4 di kelas 6",
              "rows": [
                {
                  "segments": [
                    {
                      "label": "Laki-laki (3)",
                      "width": 75,
                      "color": "blue"
                    }
                  ],
                  "totalLabel": "3 Bagian"
                },
                {
                  "segments": [
                    {
                      "label": "Perempuan (4)",
                      "width": 100,
                      "color": "pink"
                    }
                  ],
                  "totalLabel": "4 Bagian"
                }
              ],
              "target": "3 : 4",
              "targetLabel": "Perbandingan"
            }
          }
        },
        {
          "id": "sd6-b2-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Perbandingan uang A : B = 2 : 3 dan B : C = 4 : 5. Perbandingan uang A : B : C adalah...",
          "options": [
            {
              "key": "A",
              "text": "8 : 12 : 15"
            },
            {
              "key": "B",
              "text": "6 : 12 : 15"
            },
            {
              "key": "C",
              "text": "8 : 10 : 15"
            },
            {
              "key": "D",
              "text": "2 : 4 : 5"
            }
          ],
          "correctAnswer": "A",
          "hint": "Samakan angka perbandingan untuk B pada kedua rasio menggunakan KPK-nya agar ketiga bagian dapat digabungkan.",
          "bestSolution": "**Diketahui:**\n- Perbandingan uang $A : B = 2 : 3$.\n- Perbandingan uang $B : C = 4 : 5$.\n\n**Ditanya:** Perbandingan uang $A : B : C$.\n\n**Langkah Penyelesaian:**\n1. Samakan bagian $B$ pada kedua rasio dengan mencari KPK dari 3 dan 4, yaitu 12.\n2. Kalikan $A : B$ dengan 4 dan $B : C$ dengan 3:\n$$A : B = (2 \\times 4) : (3 \\times 4) = 8 : 12$$\n$$B : C = (4 \\times 3) : (5 \\times 3) = 12 : 15$$\n3. Gabungkan kedua rasio karena bagian $B$ sudah sama:\n$$A : B : C = 8 : 12 : 15$$\nJadi perbandingan uang $A : B : C$ adalah $8 : 12 : 15$.\n\n**Jawaban:** 8 : 12 : 15 (Opsi A)."
        },
        {
          "id": "sd6-b2-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Perbandingan kelereng Farhan, Gilang, dan Hendi adalah 2 : 3 : 5. Jika selisih kelereng Farhan dan Hendi adalah 24 butir, berapa jumlah seluruh kelereng mereka?",
          "options": [
            {
              "key": "A",
              "text": "80 butir"
            },
            {
              "key": "B",
              "text": "72 butir"
            },
            {
              "key": "C",
              "text": "90 butir"
            },
            {
              "key": "D",
              "text": "60 butir"
            }
          ],
          "correctAnswer": "A",
          "hint": "Cari nilai 1 bagian rasio dari selisih kelereng Farhan dan Hendi, lalu kalikan dengan jumlah total seluruh bagian rasio.",
          "bestSolution": "**Diketahui:**\n- Perbandingan kelereng Farhan, Gilang, dan Hendi $2 : 3 : 5$.\n- Selisih kelereng Farhan dan Hendi 24 butir.\n\n**Ditanya:** Jumlah seluruh kelereng mereka.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih bagian kelereng Farhan dan Hendi:\n$$5 - 2 = 3\\text{ bagian}$$\n2. Hitung nilai 1 bagian:\n$$24 : 3 = 8\\text{ butir}$$\n3. Jumlahkan seluruh bagian rasio:\n$$2 + 3 + 5 = 10\\text{ bagian}$$\n4. Kalikan dengan nilai 1 bagian:\n$$10 \\times 8 = 80\\text{ butir}$$\nJadi jumlah seluruh kelereng mereka adalah 80 butir.\n\n**Jawaban:** 80 butir (Opsi A)."
        },
        {
          "id": "sd6-b2-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Suatu pekerjaan dapat diselesaikan oleh 6 orang pekerja dalam waktu 15 hari. Jika pekerjaan tersebut ingin diselesaikan dalam waktu 10 hari, berapa banyak pekerja tambahan yang dibutuhkan?",
          "options": [
            {
              "key": "A",
              "text": "4 orang"
            },
            {
              "key": "B",
              "text": "2 orang"
            },
            {
              "key": "C",
              "text": "5 orang"
            },
            {
              "key": "D",
              "text": "3 orang"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan konsep perbandingan berbalik nilai untuk mencari total pekerja yang dibutuhkan, lalu kurangi dengan jumlah pekerja awal.",
          "bestSolution": "**Diketahui:**\n- 6 orang pekerja menyelesaikan suatu pekerjaan dalam waktu 15 hari.\n- Pekerjaan ingin diselesaikan dalam waktu 10 hari.\n\n**Ditanya:** Banyak pekerja tambahan yang dibutuhkan.\n\n**Langkah Penyelesaian:**\n1. Hitung total beban pekerjaan dalam satuan pekerja-hari:\n$$6 \\times 15 = 90\\text{ pekerja-hari}$$\n2. Hitung banyak pekerja yang dibutuhkan agar selesai dalam 10 hari:\n$$90 : 10 = 9\\text{ orang}$$\n3. Kurangkan dengan jumlah pekerja awal:\n$$9 - 6 = 3\\text{ orang}$$\nJadi pekerja tambahan yang dibutuhkan adalah 3 orang.\n\n**Jawaban:** 3 orang (Opsi D)."
        },
        {
          "id": "sd6-b2-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah resep kue untuk 4 orang membutuhkan 300 gram tepung. Berapa gram tepung yang dibutuhkan untuk membuat kue bagi 10 orang?",
          "options": [
            {
              "key": "A",
              "text": "600 gram"
            },
            {
              "key": "B",
              "text": "750 gram"
            },
            {
              "key": "C",
              "text": "900 gram"
            },
            {
              "key": "D",
              "text": "700 gram"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung dahulu tepung untuk 1 orang (rasio satuan).",
          "bestSolution": "**Diketahui:**\n- Resep kue untuk 4 orang membutuhkan 300 gram tepung.\n\n**Ditanya:** Tepung yang dibutuhkan untuk membuat kue bagi 10 orang.\n\n**Langkah Penyelesaian:**\n1. Hitung kebutuhan tepung untuk 1 orang:\n$$300 : 4 = 75\\text{ gram}$$\n2. Kalikan dengan 10 orang:\n$$75 \\times 10 = 750\\text{ gram}$$\nJadi tepung yang dibutuhkan untuk 10 orang adalah 750 gram.\n\n**Jawaban:** 750 gram (Opsi B)."
        },
        {
          "id": "sd6-b2-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Dua tahun lalu perbandingan umur Kakak dan Adik adalah 3 : 2. Jika umur Adik saat ini adalah 10 tahun, berapa tahun umur Kakak saat ini?",
          "options": [
            {
              "key": "A",
              "text": "12 tahun"
            },
            {
              "key": "B",
              "text": "14 tahun"
            },
            {
              "key": "C",
              "text": "15 tahun"
            },
            {
              "key": "D",
              "text": "16 tahun"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung umur Adik dua tahun lalu, cari umur Kakak dua tahun lalu menggunakan rasio, lalu tambahkan 2 tahun untuk mendapat umur Kakak saat ini.",
          "bestSolution": "**Diketahui:**\n- Dua tahun lalu perbandingan umur Kakak dan Adik $3 : 2$.\n- Umur Adik saat ini 10 tahun.\n\n**Ditanya:** Umur Kakak saat ini.\n\n**Langkah Penyelesaian:**\n1. Hitung umur Adik dua tahun lalu:\n$$10 - 2 = 8\\text{ tahun}$$\n2. Hitung umur Kakak dua tahun lalu menggunakan rasio:\n$$\\frac{3}{2} \\times 8 = 12\\text{ tahun}$$\n3. Tambahkan 2 tahun untuk mendapatkan umur Kakak saat ini:\n$$12 + 2 = 14\\text{ tahun}$$\nJadi umur Kakak saat ini adalah 14 tahun.\n\n**Jawaban:** 14 tahun (Opsi B)."
        }
      ]
    },
    {
      "id": "sd6-bab3-kubus-balok",
      "title": "Bab 3: Kubus dan Balok",
      "summary": {
        "overview": "Kotak kado ulang tahun, kardus kemasan mi instan, akuarium ikan hias, hingga dadu permainan memiliki bentuk ruang tiga dimensi yang beraturan. Bentuk-bentuk ini dinamakan Kubus dan Balok. Peti kemas di pelabuhan pun dibuat berbentuk balok agar mudah disusun rapi dan memaksimalkan ruang muat kapal.\n\nMengenal kubus dan balok membantu kita dalam banyak kegiatan: menyusun kardus di bagasi mobil, menghitung berapa kotak kecil yang muat di dalam kotak besar, atau memperkirakan banyak air untuk mengisi bak mandi. Kita juga belajar membayangkan bentuk benda dari berbagai arah, misalnya tampak depan, tampak samping, dan tampak atas.\n\nBab ini membimbing siswa Kelas 6 mengenali ciri-ciri kubus dan balok (sisi, rusuk, titik sudut), menyusun dan mengurai kubus dan balok termasuk jaring-jaringnya, mengenali tampak depan, samping, dan atas, membandingkan karakteristik bangun ruang, serta menghitung volume dengan menghitung kubus satuan.",
        "coreConcepts": [
          "Ciri-Ciri Kubus dan Balok:\n- Memiliki 6 sisi, 12 rusuk, dan 8 titik sudut.\n- Kubus: Keenam sisinya berbentuk persegi yang sama dan sebangun (kongruen).\n- Balok: Memiliki 3 pasang sisi berbentuk persegi panjang yang saling berhadapan dan kongruen.",
          "Menyusun dan Mengurai: Kubus dan balok dapat disusun dari kubus-kubus satuan, dan dapat diurai (dibuka) menjadi jaring-jaring berupa 6 persegi (kubus) atau 6 persegi panjang (balok). Tidak semua susunan 6 persegi dapat dilipat menjadi kubus.",
          "Visualisasi Spasial: Bangun ruang dapat digambarkan dari tampak depan, tampak samping, dan tampak atas. Kubus tampak persegi dari ketiga arah, sedangkan balok dapat tampak sebagai persegi panjang.",
          "Volume dengan Kubus Satuan: Volume adalah banyak kubus satuan yang mengisi bangun ruang. Untuk balok: hitung kubus pada satu lapis (panjang × lebar), lalu kalikan dengan banyak lapis (tinggi), sehingga $V = p \\times l \\times t$. Untuk kubus: $V = s \\times s \\times s$."
        ],
        "workedExamples": [
          {
            "title": "Menghitung Kubus Satuan pada Balok",
            "problem": "Sebuah balok disusun dari kubus satuan dengan panjang 5 kubus, lebar 3 kubus, dan tinggi 2 kubus. Berapa banyak kubus satuan yang digunakan?",
            "solution": "Langkah 1: Hitung banyak kubus pada satu lapis:\n$$5 \\times 3 = 15\\text{ kubus}$$\n\nLangkah 2: Kalikan dengan banyak lapis (tinggi):\n$$15 \\times 2 = 30\\text{ kubus}$$\nBanyak kubus satuan yang digunakan adalah **30 kubus**."
          },
          {
            "title": "Menghitung Volume Air Akuarium Balok",
            "problem": "Sebuah akuarium berbentuk balok berukuran panjang 50 cm, lebar 30 cm, dan tinggi 40 cm. Berapa liter air yang dibutuhkan untuk mengisi akuarium tersebut sampai penuh? ($1\\text{ liter} = 1.000\\text{ cm}^3$)",
            "solution": "Langkah 1: Hitung volume balok:\n$$V = p \\times l \\times t$$\n$$V = 50 \\times 30 \\times 40 = 60.000\\text{ cm}^3$$\n\nLangkah 2: Konversikan satuan $\\text{cm}^3$ ke liter dengan membagi 1.000:\n$$\\text{Volume} = \\frac{60.000}{1.000} = 60\\text{ liter}$$\nAir yang dibutuhkan untuk mengisi penuh akuarium adalah **60 liter**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Volume Balok (banyak kubus satuan)",
            "formula": "V = p \\times l \\times t"
          },
          {
            "label": "Volume Kubus",
            "formula": "V = s \\times s \\times s"
          },
          {
            "label": "Unsur Kubus & Balok",
            "formula": "6\\text{ sisi},\\; 12\\text{ rusuk},\\; 8\\text{ titik sudut}"
          }
        ],
        "misconceptions": [
          "Hanya menghitung kubus yang terlihat dari luar. Kubus satuan di bagian dalam bangun juga harus dihitung; gunakan cara per lapis.",
          "Mengira semua susunan 6 persegi pasti dapat dilipat menjadi kubus. Ada susunan yang jika dilipat sisinya bertumpuk.",
          "Tertukar satuan volume ($\\text{cm}^3$) dengan satuan panjang (cm) atau luas ($\\text{cm}^2$)."
        ],
        "tutorTip": "Saat menghitung volume, bayangkan kotak diisi kubus-kubus kecil lapis demi lapis: hitung satu lapis dulu, lalu kalikan dengan banyak lapisnya!"
      },
      "questions": [
        {
          "id": "sd6-b3-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Volume sebuah kubus yang memiliki panjang rusuk 8 cm adalah...",
          "options": [
            {
              "key": "A",
              "text": "$512\\text{ cm}^3$"
            },
            {
              "key": "B",
              "text": "$384\\text{ cm}^3$"
            },
            {
              "key": "C",
              "text": "$256\\text{ cm}^3$"
            },
            {
              "key": "D",
              "text": "$64\\text{ cm}^3$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Gunakan rumus volume kubus: kalikan panjang rusuknya sebanyak tiga kali ($V = s \\times s \\times s$).",
          "bestSolution": "**Diketahui:**\n- Bangun: kubus\n- Panjang rusuk: $s = 8\\text{ cm}$\n\n**Ditanya:** Volume kubus.\n\n**Langkah Penyelesaian:**\n1. Rumus volume kubus adalah hasil kali ketiga rusuknya:\n$$V = s \\times s \\times s = s^3$$\n2. Substitusikan $s = 8\\text{ cm}$:\n$$V = 8 \\times 8 \\times 8 = 64 \\times 8 = 512\\text{ cm}^3$$\n\n**Jawaban:** Volume kubus tersebut adalah $512\\text{ cm}^3$ (Opsi A).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Volume Kubus",
              "caption": "*Panjang rusuk s = 8 cm",
              "solid": "box",
              "lengthLabel": "s = 8 cm",
              "widthLabel": "s = 8 cm",
              "heightLabel": "s = 8 cm",
              "targetLabel": "Volume = ? cm³"
            }
          }
        },
        {
          "id": "sd6-b3-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Sebuah balok memiliki ukuran panjang 12 cm, lebar 5 cm, dan tinggi 4 cm. Volume balok tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "$240\\text{ cm}^3$"
            },
            {
              "key": "B",
              "text": "$120\\text{ cm}^3$"
            },
            {
              "key": "C",
              "text": "$260\\text{ cm}^3$"
            },
            {
              "key": "D",
              "text": "$180\\text{ cm}^3$"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kalikan panjang, lebar, dan tinggi: $12 \\times 5 \\times 4$.",
          "bestSolution": "**Diketahui:**\n- Bangun: balok\n- Panjang $p = 12\\text{ cm}$, lebar $l = 5\\text{ cm}$, dan tinggi $t = 4\\text{ cm}$\n\n**Ditanya:** Volume balok.\n\n**Langkah Penyelesaian:**\n1. Rumus volume balok adalah panjang dikali lebar dikali tinggi:\n$$V = p \\times l \\times t$$\n2. Substitusikan ukuran yang diketahui:\n$$V = 12 \\times 5 \\times 4 = 60 \\times 4 = 240\\text{ cm}^3$$\n\n**Jawaban:** Volume balok tersebut adalah $240\\text{ cm}^3$ (Opsi A).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Volume Balok",
              "caption": "*Panjang 12 cm, lebar 5 cm, dan tinggi 4 cm",
              "solid": "box",
              "lengthLabel": "p = 12 cm",
              "widthLabel": "l = 5 cm",
              "heightLabel": "t = 4 cm",
              "targetLabel": "Volume = ? cm³"
            }
          }
        },
        {
          "id": "sd6-b3-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah bangun disusun dari kubus satuan. Lapisan paling bawah berisi 3 baris dengan 2 kubus pada setiap baris, lalu disusun sebanyak 4 lapis. Banyak kubus satuan yang digunakan adalah...",
          "options": [
            {
              "key": "A",
              "text": "20 kubus"
            },
            {
              "key": "B",
              "text": "24 kubus"
            },
            {
              "key": "C",
              "text": "9 kubus"
            },
            {
              "key": "D",
              "text": "18 kubus"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung dulu banyak kubus pada satu lapis, lalu kalikan dengan banyak lapis.",
          "bestSolution": "**Diketahui:**\n- Satu lapis tersusun atas 3 baris, setiap baris berisi 2 kubus satuan.\n- Banyak lapisan: 4 lapis.\n\n**Ditanya:** Banyak kubus satuan seluruhnya.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak kubus dalam satu lapis dengan mengalikan banyak baris dan isi tiap baris:\n$$\\text{Satu lapis} = 3 \\times 2 = 6\\text{ kubus}$$\n2. Kalikan banyak kubus satu lapis dengan banyak lapisan:\n$$\\text{Total} = 6 \\times 4 = 24\\text{ kubus}$$\n\n**Jawaban:** Banyak kubus satuan yang digunakan adalah 24 kubus (Opsi B).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Susunan Kubus Satuan",
              "caption": "*Satu lapis 3 × 2 kubus, disusun 4 lapis",
              "solid": "box",
              "lengthLabel": "3 kubus",
              "widthLabel": "2 kubus",
              "heightLabel": "4 lapis",
              "targetLabel": "Kubus = ?"
            }
          }
        },
        {
          "id": "sd6-b3-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah bak mandi berbentuk balok memiliki ukuran panjang 80 cm, lebar 60 cm, dan tinggi 50 cm. Bak mandi tersebut telah terisi air sebanyak setengah bagiannya. Volume air yang perlu ditambahkan agar bak mandi terisi penuh adalah... (1 liter = $1.000\\text{ cm}^3$)",
          "options": [
            {
              "key": "A",
              "text": "240 liter"
            },
            {
              "key": "B",
              "text": "100 liter"
            },
            {
              "key": "C",
              "text": "120 liter"
            },
            {
              "key": "D",
              "text": "150 liter"
            }
          ],
          "correctAnswer": "C",
          "hint": "Hitung volume total balok, lalu ubah ke satuan liter ($1\\text{ liter} = 1.000\\text{ cm}^3$) dan kurangi dengan air yang sudah ada.",
          "bestSolution": "**Diketahui:**\n- Bak berbentuk balok: $p = 80\\text{ cm}$, $l = 60\\text{ cm}$, $t = 50\\text{ cm}$\n- Bak sudah terisi $\\frac{1}{2}$ bagian.\n- Konversi: $1\\text{ liter} = 1.000\\text{ cm}^3$\n\n**Ditanya:** Volume air yang perlu ditambahkan agar bak penuh (dalam liter).\n\n**Langkah Penyelesaian:**\n1. Hitung volume total bak:\n$$V = p \\times l \\times t = 80 \\times 60 \\times 50 = 240.000\\text{ cm}^3$$\n2. Ubah volume ke satuan liter dengan membagi $1.000$:\n$$V = \\frac{240.000}{1.000} = 240\\text{ liter}$$\n3. Karena bak sudah terisi setengah bagian, air yang perlu ditambahkan adalah setengah dari volume total:\n$$\\text{Air tambahan} = \\frac{1}{2} \\times 240 = 120\\text{ liter}$$\n\n**Jawaban:** Volume air yang perlu ditambahkan adalah 120 liter (Opsi C).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Bak Mandi Balok",
              "caption": "*Ukuran panjang 80 cm, lebar 60 cm, dan tinggi 50 cm",
              "solid": "box",
              "lengthLabel": "p = 80 cm",
              "widthLabel": "l = 60 cm",
              "heightLabel": "t = 50 cm",
              "targetLabel": "Volume = ? liter"
            }
          }
        },
        {
          "id": "sd6-b3-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Banyaknya titik sudut pada sebuah balok adalah...",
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
              "text": "4"
            },
            {
              "key": "D",
              "text": "8"
            }
          ],
          "correctAnswer": "D",
          "hint": "Ingat kembali unsur-unsur pembentuk ruang balok (sisi, rusuk, dan titik sudut).",
          "bestSolution": "**Konsep:** Balok adalah bangun ruang sisi datar yang memiliki 6 sisi, 12 rusuk, dan sejumlah titik sudut. Titik sudut adalah titik pertemuan tiga rusuk.\n\n**Analisis:** Balok memiliki 4 titik sudut pada sisi atas dan 4 titik sudut pada sisi bawah. Jumlah titik sudutnya adalah $4 + 4 = 8$. Sebagai pembanding, angka 6 adalah banyak sisi balok dan angka 12 adalah banyak rusuk balok, sehingga keduanya bukan banyak titik sudut.\n\n**Jawaban:** Banyaknya titik sudut pada balok adalah 8 (Opsi D)."
        },
        {
          "id": "sd6-b3-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Panjang seluruh rusuk sebuah kubus adalah 96 cm. Panjang satu rusuk kubus tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "6 cm"
            },
            {
              "key": "B",
              "text": "12 cm"
            },
            {
              "key": "C",
              "text": "8 cm"
            },
            {
              "key": "D",
              "text": "16 cm"
            }
          ],
          "correctAnswer": "C",
          "hint": "Bagi panjang seluruh rusuk dengan banyak rusuk pada kubus.",
          "bestSolution": "**Diketahui:**\n- Bangun: kubus\n- Panjang seluruh rusuk: $96\\text{ cm}$\n- Kubus memiliki 12 rusuk yang sama panjang.\n\n**Ditanya:** Panjang satu rusuk kubus.\n\n**Langkah Penyelesaian:**\n1. Karena seluruh 12 rusuk kubus sama panjang, panjang satu rusuk diperoleh dengan membagi total panjang rusuk dengan 12:\n$$s = \\frac{\\text{Total rusuk}}{12}$$\n2. Substitusikan total panjang rusuk $96\\text{ cm}$:\n$$s = \\frac{96}{12} = 8\\text{ cm}$$\n\n**Jawaban:** Panjang satu rusuk kubus tersebut adalah 8 cm (Opsi C).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Panjang Seluruh Rusuk Kubus",
              "caption": "*Panjang 12 rusuk kubus adalah 96 cm",
              "solid": "box",
              "lengthLabel": "s = ? cm",
              "widthLabel": "s = ? cm",
              "heightLabel": "s = ? cm",
              "targetLabel": "Diketahui: 12 Rusuk = 96 cm"
            }
          }
        },
        {
          "id": "sd6-b3-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah balok memiliki ukuran panjang 10 cm, lebar 6 cm, dan tinggi 4 cm. Jumlah panjang seluruh rusuk balok tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "40 cm"
            },
            {
              "key": "B",
              "text": "80 cm"
            },
            {
              "key": "C",
              "text": "20 cm"
            },
            {
              "key": "D",
              "text": "60 cm"
            }
          ],
          "correctAnswer": "B",
          "hint": "Gunakan rumus jumlah panjang rusuk balok: $4 \\times (p + l + t)$.",
          "bestSolution": "**Diketahui:**\n- Balok dengan $p = 10\\text{ cm}$, $l = 6\\text{ cm}$, dan $t = 4\\text{ cm}$.\n\n**Ditanya:** Jumlah panjang seluruh rusuk balok.\n\n**Langkah Penyelesaian:**\n1. Balok memiliki 4 rusuk panjang, 4 rusuk lebar, dan 4 rusuk tinggi, sehingga rumus jumlah panjang rusuknya:\n$$R = 4 \\times (p + l + t)$$\n2. Substitusikan ukuran balok:\n$$R = 4 \\times (10 + 6 + 4) = 4 \\times 20 = 80\\text{ cm}$$\n\n**Jawaban:** Jumlah panjang seluruh rusuk balok tersebut adalah 80 cm (Opsi B).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Kerangka Balok",
              "caption": "*Panjang 10 cm, lebar 6 cm, dan tinggi 4 cm",
              "solid": "box",
              "lengthLabel": "p = 10 cm",
              "widthLabel": "l = 6 cm",
              "heightLabel": "t = 4 cm",
              "targetLabel": "Total Rusuk = ?"
            }
          }
        },
        {
          "id": "sd6-b3-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Andi menyusun kubus-kubus satuan menjadi sebuah kubus besar. Setiap rusuk kubus besar terdiri atas 3 kubus satuan. Banyak kubus satuan yang diperlukan Andi adalah...",
          "options": [
            {
              "key": "A",
              "text": "9 kubus"
            },
            {
              "key": "B",
              "text": "27 kubus"
            },
            {
              "key": "C",
              "text": "18 kubus"
            },
            {
              "key": "D",
              "text": "12 kubus"
            }
          ],
          "correctAnswer": "B",
          "hint": "Kubus besar terdiri atas 3 lapis, dan setiap lapis berisi $3 \\times 3$ kubus.",
          "bestSolution": "**Diketahui:**\n- Kubus besar tersusun dari kubus-kubus satuan.\n- Setiap rusuk kubus besar terdiri atas 3 kubus satuan.\n\n**Ditanya:** Banyak kubus satuan yang diperlukan.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak kubus pada satu lapis, yaitu alas berbentuk persegi $3 \\times 3$:\n$$\\text{Satu lapis} = 3 \\times 3 = 9\\text{ kubus}$$\n2. Kubus besar memiliki 3 lapis, sehingga kalikan isi satu lapis dengan banyak lapis:\n$$\\text{Total} = 9 \\times 3 = 27\\text{ kubus}$$\nHasil ini sama dengan $3^3 = 27$.\n\n**Jawaban:** Banyak kubus satuan yang diperlukan Andi adalah 27 kubus (Opsi B).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Kubus dari Kubus Satuan",
              "caption": "*Setiap rusuk terdiri atas 3 kubus satuan",
              "solid": "box",
              "lengthLabel": "3 kubus",
              "widthLabel": "3 kubus",
              "heightLabel": "3 kubus",
              "targetLabel": "Kubus = ?"
            }
          }
        },
        {
          "id": "sd6-b3-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah bangun ruang terlihat berbentuk persegi yang sama besar jika dilihat dari depan, dari samping, maupun dari atas. Bangun ruang tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "Kubus"
            },
            {
              "key": "B",
              "text": "Balok dengan panjang, lebar, dan tinggi berbeda"
            },
            {
              "key": "C",
              "text": "Tabung"
            },
            {
              "key": "D",
              "text": "Limas segiempat"
            }
          ],
          "correctAnswer": "A",
          "hint": "Bangun ruang mana yang semua sisinya berbentuk persegi yang sama?",
          "bestSolution": "**Konsep:** Bangun ruang yang seluruh sisinya berbentuk persegi dan sama besar disebut kubus. Kubus memiliki 6 sisi persegi yang kongruen serta 12 rusuk yang sama panjang.\n\n**Analisis:** Jika dilihat dari depan, samping, maupun atas, kubus selalu tampak sebagai persegi yang sama besar karena semua rusuknya sama panjang. Balok dengan ukuran berbeda akan tampak persegi panjang dari beberapa arah, tabung tampak persegi panjang dari depan dan lingkaran dari atas, sedangkan limas segiempat tampak segitiga dari samping.\n\n**Jawaban:** Bangun ruang tersebut adalah kubus (Opsi A)."
        },
        {
          "id": "sd6-b3-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah kotak berbentuk balok (bukan kubus) digunting pada beberapa rusuknya lalu dibuka menjadi jaring-jaring. Bangun datar yang terlihat pada jaring-jaring tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "6 persegi yang sama besar"
            },
            {
              "key": "B",
              "text": "4 persegi panjang dan 2 segitiga"
            },
            {
              "key": "C",
              "text": "6 persegi panjang yang terdiri atas 3 pasang sama besar"
            },
            {
              "key": "D",
              "text": "5 persegi panjang"
            }
          ],
          "correctAnswer": "C",
          "hint": "Balok memiliki 6 sisi, dan sisi-sisi yang berhadapan sama besar.",
          "bestSolution": "**Konsep:** Balok memiliki 6 sisi berbentuk persegi panjang. Sisi-sisi yang berhadapan memiliki bentuk dan ukuran yang sama besar.\n\n**Analisis:** Karena balok tersebut bukan kubus, ukuran panjang, lebar, dan tingginya tidak semuanya sama, sehingga sisinya berupa persegi panjang. Keenam sisi tersebut terdiri atas 3 pasang persegi panjang yang masing-masing pasangannya sama besar, yaitu pasangan alas dengan atap, depan dengan belakang, serta samping kanan dengan samping kiri. Saat beberapa rusuknya digunting dan dibuka menjadi jaring-jaring, keenam sisi itu tetap utuh sehingga jaring-jaringnya terdiri atas 6 persegi panjang dalam 3 pasang sama besar.\n\n**Jawaban:** Bangun datar pada jaring-jaring tersebut adalah 6 persegi panjang yang terdiri atas 3 pasang sama besar (Opsi C).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Balok",
              "caption": "*Sisi-sisi balok yang berhadapan sama besar",
              "solid": "box",
              "lengthLabel": "p",
              "widthLabel": "l",
              "heightLabel": "t",
              "targetLabel": "Jaring-jaring?"
            }
          }
        },
        {
          "id": "sd6-b3-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah kardus berbentuk balok berukuran $40\\text{ cm} \\times 30\\text{ cm} \\times 20\\text{ cm}$ akan dimasukkan kotak mainan kubus bersisi 10 cm. Berapa banyak kotak mainan yang dapat masuk ke dalam kardus?",
          "options": [
            {
              "key": "A",
              "text": "20 kotak"
            },
            {
              "key": "B",
              "text": "18 kotak"
            },
            {
              "key": "C",
              "text": "30 kotak"
            },
            {
              "key": "D",
              "text": "24 kotak"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung berapa banyak kubus mainan yang muat pada masing-masing ukuran panjang, lebar, dan tinggi kardus, kemudian kalikan ketiganya.",
          "bestSolution": "**Diketahui:**\n- Kardus berbentuk balok: $p = 40\\text{ cm}$, $l = 30\\text{ cm}$, $t = 20\\text{ cm}$\n- Kotak mainan berbentuk kubus dengan rusuk $s = 10\\text{ cm}$\n\n**Ditanya:** Banyak kotak mainan yang dapat masuk ke dalam kardus.\n\n**Langkah Penyelesaian:**\n1. Tentukan banyak kotak yang muat pada setiap arah dengan membagi ukuran kardus dengan rusuk kotak:\n- Panjang: $40 : 10 = 4$ kotak\n- Lebar: $30 : 10 = 3$ kotak\n- Tinggi: $20 : 10 = 2$ kotak\n2. Kalikan banyak kotak pada ketiga arah:\n$$\\text{Banyak kotak} = 4 \\times 3 \\times 2 = 24\\text{ kotak}$$\nCara volume juga memberikan hasil sama: $\\frac{40 \\times 30 \\times 20}{10 \\times 10 \\times 10} = \\frac{24.000}{1.000} = 24$ kotak.\n\n**Jawaban:** Banyak kotak mainan yang dapat masuk ke dalam kardus adalah 24 kotak (Opsi D).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Kardus Balok",
              "caption": "*Ukuran 40 cm × 30 cm × 20 cm",
              "solid": "box",
              "lengthLabel": "p = 40 cm",
              "widthLabel": "l = 30 cm",
              "heightLabel": "t = 20 cm",
              "targetLabel": "Banyak Kotak = ?"
            }
          }
        },
        {
          "id": "sd6-b3-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah bak penampungan air berbentuk kubus memiliki panjang sisi dalam 1 meter. Jika bak tersebut sudah terisi air 650 liter, berapa liter air lagi yang harus ditambahkan agar bak terisi penuh?",
          "options": [
            {
              "key": "A",
              "text": "450 liter"
            },
            {
              "key": "B",
              "text": "250 liter"
            },
            {
              "key": "C",
              "text": "350 liter"
            },
            {
              "key": "D",
              "text": "300 liter"
            }
          ],
          "correctAnswer": "C",
          "hint": "Ubah volume total bak dalam meter kubik menjadi liter ($1\\text{ m}^3 = 1.000\\text{ liter}$), lalu kurangi dengan air yang sudah terisi.",
          "bestSolution": "**Diketahui:**\n- Bak berbentuk kubus dengan panjang sisi $s = 1\\text{ m}$\n- Bak sudah terisi $650\\text{ liter}$\n- Konversi: $1\\text{ m}^3 = 1.000\\text{ liter}$\n\n**Ditanya:** Banyak air yang harus ditambahkan agar bak penuh.\n\n**Langkah Penyelesaian:**\n1. Hitung volume total bak dalam meter kubik:\n$$V = s^3 = 1^3 = 1\\text{ m}^3$$\n2. Ubah volume ke satuan liter:\n$$V = 1 \\times 1.000 = 1.000\\text{ liter}$$\n3. Kurangi volume total dengan air yang sudah ada:\n$$\\text{Air tambahan} = 1.000 - 650 = 350\\text{ liter}$$\n\n**Jawaban:** Air yang harus ditambahkan agar bak terisi penuh adalah 350 liter (Opsi C).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Bak Penampungan Air Kubus",
              "caption": "*Panjang rusuk bagian dalam 1 meter (100 cm)",
              "solid": "box",
              "lengthLabel": "s = 1 m",
              "widthLabel": "s = 1 m",
              "heightLabel": "s = 1 m",
              "targetLabel": "V = ? liter"
            }
          }
        },
        {
          "id": "sd6-b3-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Kawat sepanjang 2 meter akan digunakan untuk membuat kerangka balok berukuran $20\\text{ cm} \\times 15\\text{ cm} \\times 10\\text{ cm}$. Sisa kawat yang tidak terpakai adalah...",
          "options": [
            {
              "key": "A",
              "text": "30 cm"
            },
            {
              "key": "B",
              "text": "20 cm"
            },
            {
              "key": "C",
              "text": "15 cm"
            },
            {
              "key": "D",
              "text": "25 cm"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung total kebutuhan kawat untuk kerangka balok, lalu kurangkan dari panjang total kawat yang tersedia.",
          "bestSolution": "**Diketahui:**\n- Panjang kawat tersedia: $2\\text{ m} = 200\\text{ cm}$\n- Kerangka balok berukuran $p = 20\\text{ cm}$, $l = 15\\text{ cm}$, $t = 10\\text{ cm}$\n\n**Ditanya:** Sisa kawat yang tidak terpakai.\n\n**Langkah Penyelesaian:**\n1. Hitung kebutuhan kawat untuk kerangka balok yang memiliki 4 rusuk panjang, 4 rusuk lebar, dan 4 rusuk tinggi:\n$$R = 4 \\times (p + l + t) = 4 \\times (20 + 15 + 10)$$\n$$R = 4 \\times 45 = 180\\text{ cm}$$\n2. Kurangi panjang kawat tersedia dengan kawat yang terpakai:\n$$\\text{Sisa} = 200 - 180 = 20\\text{ cm}$$\n\n**Jawaban:** Sisa kawat yang tidak terpakai adalah 20 cm (Opsi B)."
        },
        {
          "id": "sd6-b3-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah kardus berbentuk balok berukuran panjang 15 cm, lebar 10 cm, dan tinggi 8 cm. Bidang sisi kardus yang paling luas berukuran...",
          "options": [
            {
              "key": "A",
              "text": "15 cm × 10 cm"
            },
            {
              "key": "B",
              "text": "15 cm × 8 cm"
            },
            {
              "key": "C",
              "text": "10 cm × 8 cm"
            },
            {
              "key": "D",
              "text": "8 cm × 8 cm"
            }
          ],
          "correctAnswer": "A",
          "hint": "Ada tiga macam sisi: alas (p × l), depan (p × t), dan samping (l × t). Bandingkan luasnya.",
          "bestSolution": "**Diketahui:**\n- Balok berukuran panjang $15\\text{ cm}$, lebar $10\\text{ cm}$, dan tinggi $8\\text{ cm}$.\n\n**Ditanya:** Ukuran bidang sisi yang paling luas.\n\n**Langkah Penyelesaian:**\n1. Hitung luas setiap jenis sisi:\n- Sisi alas (panjang × lebar): $15 \\times 10 = 150\\text{ cm}^2$\n- Sisi depan (panjang × tinggi): $15 \\times 8 = 120\\text{ cm}^2$\n- Sisi samping (lebar × tinggi): $10 \\times 8 = 80\\text{ cm}^2$\n2. Bandingkan hasilnya: $150 > 120 > 80$, sehingga luas terbesar adalah $150\\text{ cm}^2$ pada sisi berukuran $15\\text{ cm} \\times 10\\text{ cm}$.\n\n**Jawaban:** Bidang sisi kardus yang paling luas berukuran $15\\text{ cm} \\times 10\\text{ cm}$ (Opsi A).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Kardus Balok",
              "caption": "*Panjang 15 cm, lebar 10 cm, tinggi 8 cm",
              "solid": "box",
              "lengthLabel": "p = 15 cm",
              "widthLabel": "l = 10 cm",
              "heightLabel": "t = 8 cm",
              "targetLabel": "Sisi terluas?"
            }
          }
        },
        {
          "id": "sd6-b3-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Bangun gabungan dibuat dari dua balok kubus satuan. Balok bawah berukuran 4 × 3 × 1 kubus dan balok atas berukuran 4 × 3 × 2 kubus. Banyak kubus satuan pada bangun gabungan tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "30 kubus"
            },
            {
              "key": "B",
              "text": "36 kubus"
            },
            {
              "key": "C",
              "text": "24 kubus"
            },
            {
              "key": "D",
              "text": "12 kubus"
            }
          ],
          "correctAnswer": "B",
          "hint": "Hitung banyak kubus setiap balok, lalu jumlahkan.",
          "bestSolution": "**Diketahui:**\n- Balok bawah berukuran $4 \\times 3 \\times 1$ kubus satuan.\n- Balok atas berukuran $4 \\times 3 \\times 2$ kubus satuan.\n\n**Ditanya:** Banyak kubus satuan pada bangun gabungan.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak kubus pada balok bawah:\n$$V_{\\text{bawah}} = 4 \\times 3 \\times 1 = 12\\text{ kubus}$$\n2. Hitung banyak kubus pada balok atas:\n$$V_{\\text{atas}} = 4 \\times 3 \\times 2 = 24\\text{ kubus}$$\n3. Jumlahkan banyak kubus kedua balok:\n$$\\text{Total} = 12 + 24 = 36\\text{ kubus}$$\n\n**Jawaban:** Banyak kubus satuan pada bangun gabungan tersebut adalah 36 kubus (Opsi B)."
        },
        {
          "id": "sd6-b3-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah balok tersusun dari 60 kubus satuan. Jika panjangnya 5 kubus dan lebarnya 4 kubus, tinggi balok tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "4 kubus"
            },
            {
              "key": "B",
              "text": "2 kubus"
            },
            {
              "key": "C",
              "text": "5 kubus"
            },
            {
              "key": "D",
              "text": "3 kubus"
            }
          ],
          "correctAnswer": "D",
          "hint": "Satu lapis berisi $5 \\times 4$ kubus. Berapa lapis yang dibutuhkan untuk 60 kubus?",
          "bestSolution": "**Diketahui:**\n- Banyak kubus satuan seluruhnya: $60$\n- Panjang balok: $5$ kubus\n- Lebar balok: $4$ kubus\n\n**Ditanya:** Tinggi balok dalam satuan kubus.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak kubus pada satu lapis (panjang × lebar):\n$$\\text{Satu lapis} = 5 \\times 4 = 20\\text{ kubus}$$\n2. Banyak lapis atau tinggi balok diperoleh dengan membagi total kubus dengan isi satu lapis:\n$$t = \\frac{60}{20} = 3\\text{ lapis}$$\n3. Jadi tinggi balok setara dengan 3 kubus satuan.\n\n**Jawaban:** Tinggi balok tersebut adalah 3 kubus (Opsi D)."
        },
        {
          "id": "sd6-b3-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah kolam renang berbentuk balok berukuran panjang 20 m, lebar 10 m, dan kedalaman 2 m. Banyak air yang dibutuhkan untuk mengisi kolam sampai penuh adalah...",
          "options": [
            {
              "key": "A",
              "text": "200 m³"
            },
            {
              "key": "B",
              "text": "600 m³"
            },
            {
              "key": "C",
              "text": "400 m³"
            },
            {
              "key": "D",
              "text": "32 m³"
            }
          ],
          "correctAnswer": "C",
          "hint": "Volume balok = panjang × lebar × tinggi (kedalaman).",
          "bestSolution": "**Diketahui:**\n- Kolam berbentuk balok: panjang $p = 20\\text{ m}$, lebar $l = 10\\text{ m}$, kedalaman $t = 2\\text{ m}$\n\n**Ditanya:** Volume air untuk mengisi kolam sampai penuh.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus volume balok:\n$$V = p \\times l \\times t$$\n2. Substitusikan ukuran kolam:\n$$V = 20 \\times 10 \\times 2 = 200 \\times 2 = 400\\text{ m}^3$$\n\n**Jawaban:** Banyak air yang dibutuhkan untuk mengisi kolam sampai penuh adalah $400\\text{ m}^3$ (Opsi C).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Kolam Renang Balok",
              "caption": "*Panjang 20 m, lebar 10 m, kedalaman 2 m",
              "solid": "box",
              "lengthLabel": "p = 20 m",
              "widthLabel": "l = 10 m",
              "heightLabel": "kedalaman 2 m",
              "targetLabel": "Volume = ?"
            }
          }
        },
        {
          "id": "sd6-b3-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah kubus kayu padat berukuran rusuk 6 cm dicat merah seluruh permukaannya, kemudian dipotong-potong menjadi kubus-kubus kecil bersisi 1 cm. Berapa banyak kubus kecil yang memiliki tepat 2 sisi bercat merah?",
          "options": [
            {
              "key": "A",
              "text": "36 kubus"
            },
            {
              "key": "B",
              "text": "24 kubus"
            },
            {
              "key": "C",
              "text": "54 kubus"
            },
            {
              "key": "D",
              "text": "48 kubus"
            }
          ],
          "correctAnswer": "D",
          "hint": "Gunakan rumus banyak kubus kecil pada 12 rusuk kubus: $12 \\times (s - 2)$.",
          "bestSolution": "**Diketahui:**\n- Kubus kayu rusuk $s = 6\\text{ cm}$, seluruh permukaan dicat merah.\n- Kubus dipotong menjadi kubus kecil bersisi $1\\text{ cm}$, sehingga tersusun $6 \\times 6 \\times 6$.\n- Kubus dengan tepat 2 sisi bercat berada di sepanjang rusuk kubus besar, tidak termasuk kubus pojok yang memiliki 3 sisi bercat.\n\n**Ditanya:** Banyak kubus kecil yang memiliki tepat 2 sisi bercat merah.\n\n**Langkah Penyelesaian:**\n1. Pada setiap rusuk kubus besar terdapat 6 kubus kecil. Dua kubus di ujung (pojok) memiliki 3 sisi bercat, sehingga kubus yang tepat 2 sisi bercat pada satu rusuk adalah:\n$$6 - 2 = 4\\text{ kubus}$$\n2. Kubus memiliki 12 rusuk, sehingga kalikan dengan 12:\n$$\\text{Banyak kubus} = 12 \\times (6 - 2) = 12 \\times 4 = 48\\text{ kubus}$$\n\n**Jawaban:** Banyak kubus kecil yang memiliki tepat 2 sisi bercat merah adalah 48 kubus (Opsi D)."
        },
        {
          "id": "sd6-b3-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Balok A berukuran 12 cm × 8 cm × 6 cm. Balok B berukuran 10 cm × 10 cm × 6 cm. Pernyataan yang benar adalah...",
          "options": [
            {
              "key": "A",
              "text": "Volume balok B lebih besar 24 cm³"
            },
            {
              "key": "B",
              "text": "Volume balok A lebih besar 24 cm³"
            },
            {
              "key": "C",
              "text": "Volume kedua balok sama"
            },
            {
              "key": "D",
              "text": "Volume balok B lebih besar 4 cm³"
            }
          ],
          "correctAnswer": "A",
          "hint": "Hitung volume masing-masing balok, lalu bandingkan.",
          "bestSolution": "**Diketahui:**\n- Balok A: $p = 12\\text{ cm}$, $l = 8\\text{ cm}$, $t = 6\\text{ cm}$\n- Balok B: $p = 10\\text{ cm}$, $l = 10\\text{ cm}$, $t = 6\\text{ cm}$\n\n**Ditanya:** Pernyataan yang benar tentang perbandingan volume balok A dan B.\n\n**Langkah Penyelesaian:**\n1. Hitung volume balok A:\n$$V_A = 12 \\times 8 \\times 6 = 96 \\times 6 = 576\\text{ cm}^3$$\n2. Hitung volume balok B:\n$$V_B = 10 \\times 10 \\times 6 = 100 \\times 6 = 600\\text{ cm}^3$$\n3. Bandingkan dan hitung selisihnya:\n$$V_B - V_A = 600 - 576 = 24\\text{ cm}^3$$\nKarena $V_B > V_A$, volume balok B lebih besar $24\\text{ cm}^3$ daripada balok A.\n\n**Jawaban:** Volume balok B lebih besar $24\\text{ cm}^3$ (Opsi A)."
        },
        {
          "id": "sd6-b3-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Akuarium berbentuk balok dengan panjang 80 cm dan lebar 50 cm berisi air setinggi 30 cm. Ketika sebuah batu dimasukkan ke dalam akuarium dan tenggelam seluruhnya, tinggi air naik menjadi 33 cm. Volume batu tersebut adalah...",
          "options": [
            {
              "key": "A",
              "text": "10.000 cm³"
            },
            {
              "key": "B",
              "text": "15.000 cm³"
            },
            {
              "key": "C",
              "text": "8.000 cm³"
            },
            {
              "key": "D",
              "text": "12.000 cm³"
            }
          ],
          "correctAnswer": "D",
          "hint": "Volume batu sama dengan volume air yang naik, yaitu Luas alas akuarium dikalikan dengan selisih tinggi air sebelum dan sesudah batu dimasukkan.",
          "bestSolution": "**Diketahui:**\n- Akuarium berbentuk balok: panjang $p = 80\\text{ cm}$, lebar $l = 50\\text{ cm}$\n- Tinggi air mula-mula: $30\\text{ cm}$\n- Tinggi air setelah batu dimasukkan: $33\\text{ cm}$\n\n**Ditanya:** Volume batu.\n\n**Langkah Penyelesaian:**\n1. Hitung kenaikan tinggi air:\n$$\\Delta t = 33 - 30 = 3\\text{ cm}$$\n2. Volume batu sama dengan volume air yang naik, yaitu luas alas akuarium dikali kenaikan tinggi air:\n$$V = p \\times l \\times \\Delta t$$\n$$V = 80 \\times 50 \\times 3 = 4.000 \\times 3 = 12.000\\text{ cm}^3$$\n\n**Jawaban:** Volume batu tersebut adalah $12.000\\text{ cm}^3$ (Opsi D).",
          "visual": {
            "type": "solid-3d",
            "props": {
              "title": "Akuarium Balok",
              "caption": "*Tinggi air naik dari 30 cm menjadi 33 cm setelah batu dimasukkan",
              "solid": "box",
              "lengthLabel": "p = 80 cm",
              "widthLabel": "l = 50 cm",
              "heightLabel": "30 → 33 cm",
              "targetLabel": "V Batu = ?"
            }
          }
        }
      ]
    },
    {
      "id": "sd6-bab4-peluang",
      "title": "Bab 4: Peluang",
      "summary": {
        "overview": "Sebelum pertandingan sepak bola dimulai, wasit melempar koin ke udara untuk menentukan tim mana yang memilih sisi lapangan lebih dahulu. Mengapa memakai koin? Karena sisi Angka dan sisi Gambar sama mungkin muncul, sehingga undian itu adil bagi kedua tim. Prinsip yang sama dipakai saat mengundi giliran presentasi kelompok atau arisan keluarga.\n\nDalam kehidupan sehari-hari kita sering memperkirakan kejadian yang belum terjadi: \"Apakah besok akan hujan?\", \"Mungkinkah matahari terbit dari barat?\", atau \"Warna kelereng apa yang paling mungkin terambil dari kantong?\". Kita tidak selalu bisa memastikan hasilnya, tetapi kita bisa membandingkan kejadian mana yang lebih mungkin, sama mungkin, atau kurang mungkin terjadi.\n\nBab ini membimbing siswa Kelas 6 mengenali kejadian yang pasti, mungkin, dan mustahil; mendaftar semua hasil yang dapat muncul pada percobaan sederhana seperti melempar koin, dadu, atau memutar roda putar; serta membandingkan kemungkinan dua kejadian dengan menghitung banyak hasil yang mendukung masing-masing kejadian.",
        "coreConcepts": [
          "Pasti, Mungkin, dan Mustahil:\n- Pasti terjadi: kejadian yang selalu terjadi, contoh: matahari terbit dari timur.\n- Mungkin terjadi: kejadian yang bisa terjadi atau tidak, contoh: besok sore turun hujan.\n- Mustahil terjadi: kejadian yang tidak mungkin terjadi, contoh: mendapat mata dadu 7 dari satu dadu biasa.",
          "Mendaftar Hasil yang Mungkin: Sebelum membandingkan, tuliskan semua hasil yang dapat muncul. Koin: Angka atau Gambar (2 hasil). Dadu: 1, 2, 3, 4, 5, 6 (6 hasil). Kantong berisi 4 kelereng merah dan 2 kelereng biru: 6 kelereng yang masing-masing bisa terambil.",
          "Membandingkan Kemungkinan: Kejadian yang didukung oleh lebih banyak hasil atau benda lebih mungkin terjadi. Jika banyaknya sama, kedua kejadian sama mungkin. Contoh: pada dadu, \"muncul kurang dari 5\" (1, 2, 3, 4) lebih mungkin daripada \"muncul lebih dari 4\" (5, 6).",
          "Percobaan Adil: Sebuah undian adil jika setiap peserta memiliki kemungkinan yang sama. Hasil percobaan nyata bisa sedikit berbeda dari perkiraan (misalnya koin dilempar 20 kali menghasilkan 11 Angka dan 9 Gambar), dan itu wajar."
        ],
        "workedExamples": [
          {
            "title": "Membandingkan Kemungkinan pada Dadu",
            "problem": "Sebuah dadu dilempar satu kali. Manakah yang lebih mungkin: muncul mata dadu genap atau muncul mata dadu 1?",
            "solution": "Langkah 1: Daftar hasil yang mendukung setiap kejadian:\n- Mata dadu genap: 2, 4, 6 (3 hasil)\n- Mata dadu 1: hanya 1 hasil\n\nLangkah 2: Bandingkan banyaknya hasil: $3 > 1$.\n\nJadi, **muncul mata dadu genap lebih mungkin** daripada muncul mata dadu 1."
          },
          {
            "title": "Kelereng Mana yang Paling Mungkin Terambil?",
            "problem": "Di dalam kantong terdapat 3 kelereng merah, 5 kelereng biru, dan 2 kelereng kuning. Budi mengambil satu kelereng tanpa melihat. Urutkan warna dari yang paling mungkin sampai yang paling kecil kemungkinannya terambil.",
            "solution": "Langkah 1: Bandingkan banyak kelereng setiap warna: biru 5, merah 3, kuning 2.\n\nLangkah 2: Warna dengan kelereng lebih banyak lebih mungkin terambil.\n\nUrutannya: **biru, merah, kuning**."
          }
        ],
        "keyFormulas": [
          {
            "label": "Membandingkan Kemungkinan",
            "formula": "\\text{lebih banyak hasil yang mendukung} \\Rightarrow \\text{lebih mungkin terjadi}"
          },
          {
            "label": "Skala Kemungkinan",
            "formula": "\\text{mustahil} \\;<\\; \\text{kurang mungkin} \\;<\\; \\text{sama mungkin} \\;<\\; \\text{lebih mungkin} \\;<\\; \\text{pasti}"
          }
        ],
        "misconceptions": [
          "Menganggap angka yang \"lebih besar\" lebih mudah muncul pada dadu. Setiap mata dadu sama mungkin muncul; yang dibandingkan adalah banyaknya hasil yang mendukung suatu kejadian.",
          "Mengira setelah 3 kali muncul Angka, lemparan berikutnya pasti Gambar. Setiap lemparan koin tetap sama mungkin menghasilkan Angka atau Gambar.",
          "Menganggap semua kejadian selalu 50:50, padahal kemungkinan bergantung pada banyaknya hasil atau benda yang mendukung kejadian itu."
        ],
        "tutorTip": "Biasakan menulis daftar semua hasil yang mungkin sebelum menjawab. Setelah daftar lengkap, cukup bandingkan mana yang hasilnya lebih banyak."
      },
      "questions": [
        {
          "id": "sd6-b4-1",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Sebuah koin dilempar satu kali. Pernyataan yang benar tentang munculnya sisi Angka dan sisi Gambar adalah...",
          "options": [
            {
              "key": "A",
              "text": "Sisi Angka lebih mungkin muncul"
            },
            {
              "key": "B",
              "text": "Sisi Gambar lebih mungkin muncul"
            },
            {
              "key": "C",
              "text": "Keduanya sama mungkin muncul"
            },
            {
              "key": "D",
              "text": "Sisi Gambar mustahil muncul"
            }
          ],
          "correctAnswer": "C",
          "hint": "Koin hanya memiliki dua sisi yang sama-sama bisa muncul.",
          "bestSolution": "**Konsep:** Peluang adalah kemungkinan suatu kejadian terjadi. Semakin besar peluang suatu kejadian, semakin mungkin kejadian itu terjadi.\n\n**Analisis:** Sebuah koin memiliki dua sisi, yaitu Angka dan Gambar, dan keduanya berukuran sama sehingga tidak ada sisi yang lebih mudah muncul. Masing-masing sisi memiliki 1 dari 2 kemungkinan yang sama besar, sehingga peluang munculnya sisi Angka maupun sisi Gambar sama, yaitu $\\frac{1}{2}$. Karena itu keduanya sama mungkin muncul, bukan mustahil, dan tidak ada yang lebih mungkin.\n\n**Jawaban:** Keduanya sama mungkin muncul (Opsi C).",
          "visual": {
            "type": "coin",
            "props": {
              "title": "Pelemparan Koin",
              "caption": "*Koin memiliki sisi Angka dan sisi Gambar",
              "targetLabel": "Bandingkan!"
            }
          }
        },
        {
          "id": "sd6-b4-2",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Pernyataan berikut yang merupakan contoh peristiwa yang pasti terjadi adalah...",
          "options": [
            {
              "key": "A",
              "text": "Hari ini akan turun hujan lebat"
            },
            {
              "key": "B",
              "text": "Matahari terbit dari sebelah timur"
            },
            {
              "key": "C",
              "text": "Mendapatkan angka 7 saat melempar dadu biasa"
            },
            {
              "key": "D",
              "text": "Kucing dapat bertelur"
            }
          ],
          "correctAnswer": "B",
          "hint": "Peristiwa pasti memiliki peluang 1 dan selalu terjadi sesuai hukum alam.",
          "bestSolution": "**Konsep:** Peristiwa pasti terjadi adalah peristiwa yang selalu terjadi dan memiliki peluang $1$. Peristiwa mustahil memiliki peluang $0$, sedangkan peristiwa mungkin memiliki peluang antara $0$ dan $1$.\n\n**Analisis:** Matahari terbit dari sebelah timur merupakan hukum alam yang selalu terjadi, sehingga termasuk peristiwa pasti dengan peluang $1$. Sebaliknya, turun hujan lebat belum tentu terjadi, mendapat angka 7 dari dadu biasa mustahil karena mata dadu hanya 1 sampai 6, dan kucing bertelur juga mustahil karena kucing adalah mamalia yang melahirkan.\n\n**Jawaban:** Pernyataan yang merupakan contoh peristiwa pasti terjadi adalah matahari terbit dari sebelah timur (Opsi B)."
        },
        {
          "id": "sd6-b4-3",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah dadu dilempar satu kali. Manakah yang lebih mungkin: muncul mata dadu lebih dari 4, atau muncul mata dadu kurang dari 5?",
          "options": [
            {
              "key": "A",
              "text": "Lebih dari 4, karena angkanya besar"
            },
            {
              "key": "B",
              "text": "Keduanya sama mungkin"
            },
            {
              "key": "C",
              "text": "Kurang dari 5, karena ada 4 mata dadu yang memenuhi (1, 2, 3, 4)"
            },
            {
              "key": "D",
              "text": "Lebih dari 4, karena ada 3 mata dadu yang memenuhi"
            }
          ],
          "correctAnswer": "C",
          "hint": "Daftar mata dadu yang lebih dari 4, lalu yang kurang dari 5.",
          "bestSolution": "**Konsep:** Pada dadu biasa terdapat 6 mata dadu yang sama mungkin muncul, yaitu 1, 2, 3, 4, 5, dan 6. Semakin banyak mata dadu yang memenuhi suatu kejadian, semakin besar peluang kejadian tersebut.\n\n**Analisis:** Mata dadu lebih dari 4 adalah 5 dan 6, sebanyak 2 kemungkinan dengan peluang $\\frac{2}{6}$. Mata dadu kurang dari 5 adalah 1, 2, 3, dan 4, sebanyak 4 kemungkinan dengan peluang $\\frac{4}{6}$. Karena $\\frac{4}{6} > \\frac{2}{6}$, muncul mata dadu kurang dari 5 lebih mungkin terjadi.\n\n**Jawaban:** Kurang dari 5, karena ada 4 mata dadu yang memenuhi (1, 2, 3, 4) (Opsi C).",
          "visual": {
            "type": "dice",
            "props": {
              "title": "Pelemparan Dadu",
              "caption": "*Dadu bermata 1 sampai 6",
              "diceValue": 5,
              "targetLabel": "Lebih mungkin?"
            }
          }
        },
        {
          "id": "sd6-b4-4",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah kotak berisi 4 bola merah, 6 bola biru, dan 5 bola hijau. Diambil satu bola tanpa melihat. Urutan warna dari yang paling mungkin sampai yang paling kecil kemungkinannya terambil adalah...",
          "options": [
            {
              "key": "A",
              "text": "merah, hijau, biru"
            },
            {
              "key": "B",
              "text": "biru, hijau, merah"
            },
            {
              "key": "C",
              "text": "hijau, biru, merah"
            },
            {
              "key": "D",
              "text": "biru, merah, hijau"
            }
          ],
          "correctAnswer": "B",
          "hint": "Semakin banyak bola suatu warna, semakin besar kemungkinannya terambil.",
          "bestSolution": "**Diketahui:**\n- Bola merah: 4\n- Bola biru: 6\n- Bola hijau: 5\n- Total bola: $4 + 6 + 5 = 15$ bola\n\n**Ditanya:** Urutan warna dari yang paling mungkin sampai yang paling kecil kemungkinannya terambil.\n\n**Langkah Penyelesaian:**\n1. Hitung peluang terambilnya setiap warna dengan membandingkan banyak bola warna tersebut terhadap total bola:\n$$P(\\text{merah}) = \\frac{4}{15}, \\quad P(\\text{biru}) = \\frac{6}{15}, \\quad P(\\text{hijau}) = \\frac{5}{15}$$\n2. Semakin banyak bola suatu warna, semakin besar peluangnya. Urutkan banyak bola dari yang terbanyak:\n$$6 > 5 > 4$$\nsehingga urutannya adalah biru, hijau, lalu merah.\n\n**Jawaban:** Urutan warna dari yang paling mungkin terambil adalah biru, hijau, merah (Opsi B).",
          "visual": {
            "type": "probability-bag",
            "props": {
              "title": "Bola dalam Kotak",
              "caption": "*4 bola merah, 6 bola biru, dan 5 bola hijau",
              "targetLabel": "Bandingkan!",
              "items": [
                {
                  "color": "red",
                  "count": 4,
                  "fill": "#FCA5A5",
                  "stroke": "#DC2626",
                  "label": "4 Merah"
                },
                {
                  "color": "blue",
                  "count": 6,
                  "fill": "#93C5FD",
                  "stroke": "#2563EB",
                  "label": "6 Biru"
                },
                {
                  "color": "green",
                  "count": 5,
                  "fill": "#86EFAC",
                  "stroke": "#16A34A",
                  "label": "5 Hijau"
                }
              ]
            }
          }
        },
        {
          "id": "sd6-b4-5",
          "category": "Latihan",
          "difficulty": "Dasar",
          "question": "Kejadian berikut yang mustahil terjadi adalah...",
          "options": [
            {
              "key": "A",
              "text": "Hari ini turun hujan"
            },
            {
              "key": "B",
              "text": "Besok hari Senin"
            },
            {
              "key": "C",
              "text": "Mendapat mata dadu 7 saat melempar satu dadu biasa"
            },
            {
              "key": "D",
              "text": "Koin yang dilempar menunjukkan sisi Angka"
            }
          ],
          "correctAnswer": "C",
          "hint": "Dadu biasa hanya memiliki mata dadu 1 sampai 6.",
          "bestSolution": "**Konsep:** Kejadian mustahil adalah kejadian yang tidak mungkin terjadi dan memiliki peluang $0$. Sebaliknya, kejadian pasti memiliki peluang $1$.\n\n**Analisis:** Dadu biasa hanya memiliki mata 1, 2, 3, 4, 5, dan 6, sehingga mendapat mata dadu 7 tidak mungkin terjadi dan peluangnya $0$. Sementara itu, turunnya hujan, bergantinya nama hari, atau munculnya sisi Angka pada koin masih mungkin terjadi, sehingga bukan kejadian mustahil.\n\n**Jawaban:** Kejadian mustahil adalah mendapat mata dadu 7 saat melempar satu dadu biasa (Opsi C)."
        },
        {
          "id": "sd6-b4-6",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah dadu dilempar satu kali. Bagaimana kemungkinan muncul mata dadu ganjil dibandingkan mata dadu genap?",
          "options": [
            {
              "key": "A",
              "text": "Mata dadu ganjil lebih mungkin"
            },
            {
              "key": "B",
              "text": "Mata dadu genap lebih mungkin"
            },
            {
              "key": "C",
              "text": "Sama mungkin, karena masing-masing ada 3 mata dadu"
            },
            {
              "key": "D",
              "text": "Mata dadu ganjil mustahil muncul"
            }
          ],
          "correctAnswer": "C",
          "hint": "Mata dadu ganjil: 1, 3, 5. Mata dadu genap: 2, 4, 6.",
          "bestSolution": "**Konsep:** Pada dadu biasa terdapat 6 mata dadu yang sama mungkin muncul. Bilangan ganjil tidak habis dibagi 2, sedangkan bilangan genap habis dibagi 2.\n\n**Analisis:** Mata dadu ganjil adalah 1, 3, dan 5, sebanyak 3 mata dadu dengan peluang $\\frac{3}{6}$. Mata dadu genap adalah 2, 4, dan 6, juga sebanyak 3 mata dadu dengan peluang $\\frac{3}{6}$. Karena banyak mata dadu keduanya sama, peluangnya juga sama, yaitu $\\frac{1}{2}$.\n\n**Jawaban:** Keduanya sama mungkin, karena masing-masing ada 3 mata dadu (Opsi C).",
          "visual": {
            "type": "dice",
            "props": {
              "title": "Mata Dadu Ganjil dan Genap",
              "caption": "*Dadu bermata 1 sampai 6",
              "diceValue": 3,
              "targetLabel": "Bandingkan!"
            }
          }
        },
        {
          "id": "sd6-b4-7",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah kotak berisi 4 bola merah, 5 bola biru, dan 3 bola hijau. Diambil satu bola tanpa melihat. Warna yang paling mungkin terambil adalah...",
          "options": [
            {
              "key": "A",
              "text": "Merah"
            },
            {
              "key": "B",
              "text": "Biru"
            },
            {
              "key": "C",
              "text": "Hijau"
            },
            {
              "key": "D",
              "text": "Ketiganya sama mungkin"
            }
          ],
          "correctAnswer": "B",
          "hint": "Bandingkan banyak bola setiap warna.",
          "bestSolution": "**Diketahui:**\n- Bola merah: 4\n- Bola biru: 5\n- Bola hijau: 3\n\n**Ditanya:** Warna bola yang paling mungkin terambil.\n\n**Langkah Penyelesaian:**\n1. Hitung total bola dalam kotak:\n$$\\text{Total} = 4 + 5 + 3 = 12\\text{ bola}$$\n2. Bandingkan peluang terambilnya setiap warna:\n$$P(\\text{merah}) = \\frac{4}{12}, \\quad P(\\text{biru}) = \\frac{5}{12}, \\quad P(\\text{hijau}) = \\frac{3}{12}$$\n3. Peluang terbesar dimiliki warna dengan bola terbanyak, yaitu biru dengan peluang $\\frac{5}{12}$.\n\n**Jawaban:** Warna yang paling mungkin terambil adalah biru (Opsi B).",
          "visual": {
            "type": "probability-bag",
            "props": {
              "title": "Bola dalam Kotak",
              "caption": "*4 bola merah, 5 bola biru, dan 3 bola hijau",
              "targetLabel": "Bandingkan!",
              "items": [
                {
                  "color": "red",
                  "count": 4,
                  "fill": "#FCA5A5",
                  "stroke": "#DC2626",
                  "label": "4 Merah"
                },
                {
                  "color": "blue",
                  "count": 5,
                  "fill": "#93C5FD",
                  "stroke": "#2563EB",
                  "label": "5 Biru"
                },
                {
                  "color": "green",
                  "count": 3,
                  "fill": "#86EFAC",
                  "stroke": "#16A34A",
                  "label": "3 Hijau"
                }
              ]
            }
          }
        },
        {
          "id": "sd6-b4-8",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Andi memasukkan 10 kelereng merah ke dalam kantong kosong, lalu mengambil satu kelereng tanpa melihat. Kejadian \"terambil kelereng merah\" termasuk kejadian yang...",
          "options": [
            {
              "key": "A",
              "text": "mustahil"
            },
            {
              "key": "B",
              "text": "kurang mungkin"
            },
            {
              "key": "C",
              "text": "sama mungkin"
            },
            {
              "key": "D",
              "text": "pasti"
            }
          ],
          "correctAnswer": "D",
          "hint": "Apa saja isi kantong tersebut?",
          "bestSolution": "**Konsep:** Peluang suatu kejadian ditentukan oleh perbandingan banyak hasil yang diinginkan terhadap banyak seluruh hasil yang mungkin. Peluang bernilai $1$ berarti kejadian pasti, sedangkan peluang $0$ berarti kejadian mustahil.\n\n**Analisis:** Kantong hanya berisi 10 kelereng merah, sehingga semua hasil yang mungkin adalah kelereng merah. Peluang terambilnya kelereng merah adalah $\\frac{10}{10} = 1$. Karena peluangnya $1$, kejadian tersebut pasti terjadi, bukan sekadar mungkin atau mustahil.\n\n**Jawaban:** Kejadian terambil kelereng merah termasuk kejadian yang pasti (Opsi D)."
        },
        {
          "id": "sd6-b4-9",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah roda putar dibagi menjadi 4 bagian sama besar: 3 bagian biru dan 1 bagian merah. Jika roda diputar satu kali, pernyataan yang benar adalah...",
          "options": [
            {
              "key": "A",
              "text": "Jarum lebih mungkin berhenti di merah"
            },
            {
              "key": "B",
              "text": "Jarum lebih mungkin berhenti di biru"
            },
            {
              "key": "C",
              "text": "Biru dan merah sama mungkin"
            },
            {
              "key": "D",
              "text": "Jarum pasti berhenti di merah"
            }
          ],
          "correctAnswer": "B",
          "hint": "Warna dengan bagian lebih banyak lebih mungkin ditunjuk jarum.",
          "bestSolution": "**Diketahui:**\n- Roda putar dibagi menjadi 4 bagian sama besar.\n- Bagian biru: 3 bagian\n- Bagian merah: 1 bagian\n\n**Ditanya:** Pernyataan yang benar tentang kemungkinan jarum berhenti.\n\n**Langkah Penyelesaian:**\n1. Hitung peluang jarum berhenti di setiap warna:\n$$P(\\text{biru}) = \\frac{3}{4}, \\quad P(\\text{merah}) = \\frac{1}{4}$$\n2. Bandingkan kedua peluang: $\\frac{3}{4} > \\frac{1}{4}$, sehingga jarum lebih mungkin berhenti di bagian biru. Bagian merah masih mungkin terjadi, tetapi peluangnya lebih kecil.\n\n**Jawaban:** Jarum lebih mungkin berhenti di biru (Opsi B).",
          "visual": {
            "type": "spinner",
            "props": {
              "title": "Roda Putar",
              "caption": "*3 bagian biru dan 1 bagian merah",
              "sectors": [
                "biru",
                "biru",
                "biru",
                "merah"
              ],
              "targetLabel": "Bandingkan!"
            }
          }
        },
        {
          "id": "sd6-b4-10",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah kantong berisi 20 kartu bernomor 1 sampai 20. Diambil satu kartu tanpa melihat. Kejadian manakah yang paling kecil kemungkinannya?",
          "options": [
            {
              "key": "A",
              "text": "Terambil kartu bernomor genap"
            },
            {
              "key": "B",
              "text": "Terambil kartu bernomor kurang dari 15"
            },
            {
              "key": "C",
              "text": "Terambil kartu bernomor ganjil"
            },
            {
              "key": "D",
              "text": "Terambil kartu bernomor kelipatan 5"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung banyak kartu yang memenuhi setiap kejadian.",
          "bestSolution": "**Diketahui:**\n- Kantong berisi kartu bernomor 1 sampai 20, seluruhnya 20 kartu.\n\n**Ditanya:** Kejadian yang paling kecil kemungkinannya terambil.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak kartu yang memenuhi setiap kejadian:\n- Genap (2, 4, ..., 20): 10 kartu\n- Kurang dari 15 (1 sampai 14): 14 kartu\n- Ganjil (1, 3, ..., 19): 10 kartu\n- Kelipatan 5 (5, 10, 15, 20): 4 kartu\n2. Semakin sedikit kartu yang memenuhi, semakin kecil peluangnya. Bandingkan banyaknya:\n$$4 < 10 < 14$$\nPeluang terkecil dimiliki kejadian terambil kartu kelipatan 5, yaitu $\\frac{4}{20} = \\frac{1}{5}$.\n\n**Jawaban:** Kejadian yang paling kecil kemungkinannya adalah terambil kartu bernomor kelipatan 5 (Opsi D)."
        },
        {
          "id": "sd6-b4-11",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Lia melempar koin 20 kali dan mencatat hasilnya: Angka 11 kali dan Gambar 9 kali. Kesimpulan yang tepat adalah...",
          "options": [
            {
              "key": "A",
              "text": "Hasil itu wajar, karena Angka dan Gambar sama mungkin sehingga jumlahnya hampir sama"
            },
            {
              "key": "B",
              "text": "Koin pasti rusak karena hasilnya tidak tepat 10 dan 10"
            },
            {
              "key": "C",
              "text": "Pada lemparan berikutnya pasti muncul Gambar"
            },
            {
              "key": "D",
              "text": "Angka selalu lebih mungkin muncul daripada Gambar"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kejadian yang sama mungkin tidak harus muncul dengan jumlah yang persis sama.",
          "bestSolution": "**Konsep:** Peluang teoretis munculnya Angka atau Gambar pada koin adalah sama, yaitu $\\frac{1}{2}$. Hasil percobaan nyata belum tentu persis sama dengan peluang teoretis, terutama untuk jumlah lemparan yang tidak terlalu banyak.\n\n**Analisis:** Dari 20 lemparan, peluang empiris Angka adalah $\\frac{11}{20} = 0{,}55$ dan Gambar adalah $\\frac{9}{20} = 0{,}45$. Kedua nilai ini mendekati $\\frac{1}{2} = 0{,}5$ dan selisihnya kecil, sehingga hasil tersebut masih wajar. Hasil percobaan tidak harus tepat 10 dan 10, dan hasil lemparan berikutnya belum dapat dipastikan.\n\n**Jawaban:** Hasil itu wajar, karena Angka dan Gambar sama mungkin sehingga jumlahnya hampir sama (Opsi A)."
        },
        {
          "id": "sd6-b4-12",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Dari kartu angka 1 sampai 10 diambil satu kartu tanpa melihat. Manakah yang lebih mungkin: terambil kartu bilangan prima atau kartu bilangan bukan prima?",
          "options": [
            {
              "key": "A",
              "text": "Bukan prima, karena ada 6 kartu"
            },
            {
              "key": "B",
              "text": "Prima, karena ada 4 kartu"
            },
            {
              "key": "C",
              "text": "Keduanya sama mungkin"
            },
            {
              "key": "D",
              "text": "Kartu prima mustahil terambil"
            }
          ],
          "correctAnswer": "A",
          "hint": "Bilangan prima dari 1 sampai 10 adalah 2, 3, 5, dan 7.",
          "bestSolution": "**Diketahui:**\n- Kartu bernomor 1 sampai 10, seluruhnya 10 kartu.\n- Bilangan prima dari 1 sampai 10 adalah 2, 3, 5, dan 7.\n\n**Ditanya:** Mana yang lebih mungkin terambil: kartu bilangan prima atau kartu bukan prima.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak kartu prima:\n$$\\text{Prima}: 2, 3, 5, 7 \\rightarrow 4\\text{ kartu}$$\n2. Hitung banyak kartu bukan prima:\n$$\\text{Bukan prima}: 1, 4, 6, 8, 9, 10 \\rightarrow 6\\text{ kartu}$$\n3. Bandingkan peluangnya:\n$$P(\\text{prima}) = \\frac{4}{10}, \\quad P(\\text{bukan prima}) = \\frac{6}{10}$$\nKarena $\\frac{6}{10} > \\frac{4}{10}$, kartu bukan prima lebih mungkin terambil.\n\n**Jawaban:** Bukan prima, karena ada 6 kartu (Opsi A)."
        },
        {
          "id": "sd6-b4-13",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Sebuah roda putar dibagi menjadi 8 juring sama besar: 3 juring merah, 3 juring kuning, dan 2 juring hijau. Pernyataan yang benar adalah...",
          "options": [
            {
              "key": "A",
              "text": "Hijau paling mungkin ditunjuk jarum"
            },
            {
              "key": "B",
              "text": "Merah dan kuning sama mungkin, dan keduanya lebih mungkin daripada hijau"
            },
            {
              "key": "C",
              "text": "Ketiga warna sama mungkin"
            },
            {
              "key": "D",
              "text": "Hijau mustahil ditunjuk jarum"
            }
          ],
          "correctAnswer": "B",
          "hint": "Bandingkan banyak juring setiap warna.",
          "bestSolution": "**Diketahui:**\n- Roda putar dibagi menjadi 8 juring sama besar.\n- Juring merah: 3, juring kuning: 3, juring hijau: 2.\n\n**Ditanya:** Pernyataan yang benar tentang kemungkinan warna yang ditunjuk jarum.\n\n**Langkah Penyelesaian:**\n1. Hitung peluang tiap warna:\n$$P(\\text{merah}) = \\frac{3}{8}, \\quad P(\\text{kuning}) = \\frac{3}{8}, \\quad P(\\text{hijau}) = \\frac{2}{8}$$\n2. Merah dan kuning sama-sama memiliki 3 juring, sehingga peluang keduanya sama, yaitu $\\frac{3}{8}$. Keduanya lebih besar daripada peluang hijau $\\frac{2}{8}$, sehingga merah dan kuning sama mungkin serta lebih mungkin daripada hijau.\n\n**Jawaban:** Merah dan kuning sama mungkin, dan keduanya lebih mungkin daripada hijau (Opsi B).",
          "visual": {
            "type": "spinner",
            "props": {
              "title": "Roda Putar",
              "caption": "*8 juring sama besar: 3 merah, 3 kuning, 2 hijau",
              "sectors": [
                "merah",
                "merah",
                "merah",
                "kuning",
                "kuning",
                "kuning",
                "hijau",
                "hijau"
              ],
              "targetLabel": "Bandingkan!"
            }
          }
        },
        {
          "id": "sd6-b4-14",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Urutkan kejadian berikut dari yang paling mungkin: (1) Matahari terbit besok pagi, (2) Mendapat mata dadu 6 saat melempar satu dadu, (3) Seekor kucing berbicara bahasa Indonesia.",
          "options": [
            {
              "key": "A",
              "text": "2, 1, 3"
            },
            {
              "key": "B",
              "text": "3, 2, 1"
            },
            {
              "key": "C",
              "text": "1, 3, 2"
            },
            {
              "key": "D",
              "text": "1, 2, 3"
            }
          ],
          "correctAnswer": "D",
          "hint": "Tentukan mana yang pasti, mana yang mungkin, dan mana yang mustahil.",
          "bestSolution": "**Konsep:** Urutan kemungkinan kejadian ditentukan oleh besar peluangnya: kejadian pasti memiliki peluang $1$, kejadian mungkin memiliki peluang antara $0$ dan $1$, dan kejadian mustahil memiliki peluang $0$.\n\n**Analisis:** (1) Matahari terbit besok pagi adalah peristiwa pasti dengan peluang $1$. (2) Mendapat mata dadu 6 saat melempar satu dadu adalah peristiwa mungkin dengan peluang $\\frac{1}{6}$. (3) Kucing berbicara bahasa Indonesia adalah peristiwa mustahil dengan peluang $0$. Urutan dari peluang terbesar ke terkecil adalah $1 > \\frac{1}{6} > 0$, yaitu kejadian 1, 2, lalu 3.\n\n**Jawaban:** Urutan dari yang paling mungkin adalah 1, 2, 3 (Opsi D)."
        },
        {
          "id": "sd6-b4-15",
          "category": "Latihan",
          "difficulty": "Sedang",
          "question": "Kantong A berisi 2 bola merah dan 8 bola putih. Kantong B berisi 5 bola merah dan 5 bola putih. Dina ingin mendapat bola merah dengan sekali ambil. Dari kantong mana sebaiknya ia mengambil?",
          "options": [
            {
              "key": "A",
              "text": "Kantong B"
            },
            {
              "key": "B",
              "text": "Kantong A"
            },
            {
              "key": "C",
              "text": "Sama saja"
            },
            {
              "key": "D",
              "text": "Tidak dapat ditentukan"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kedua kantong berisi 10 bola. Kantong mana yang bola merahnya lebih banyak?",
          "bestSolution": "**Diketahui:**\n- Kantong A: 2 bola merah dan 8 bola putih (total 10 bola)\n- Kantong B: 5 bola merah dan 5 bola putih (total 10 bola)\n\n**Ditanya:** Kantong yang sebaiknya dipilih agar lebih mungkin mendapat bola merah.\n\n**Langkah Penyelesaian:**\n1. Hitung peluang mendapat bola merah dari setiap kantong:\n$$P_A(\\text{merah}) = \\frac{2}{10} = \\frac{1}{5}, \\quad P_B(\\text{merah}) = \\frac{5}{10} = \\frac{1}{2}$$\n2. Bandingkan kedua peluang:\n$$\\frac{1}{2} > \\frac{1}{5}$$\nPeluang mendapat bola merah lebih besar jika mengambil dari kantong B, karena kantong B memiliki lebih banyak bola merah dengan jumlah bola total yang sama.\n\n**Jawaban:** Sebaiknya Dina mengambil dari kantong B (Opsi A)."
        },
        {
          "id": "sd6-b4-16",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah kotak berisi 6 kelereng merah dan 9 kelereng putih. Paling sedikit berapa kelereng merah yang harus ditambahkan agar kelereng merah lebih mungkin terambil daripada kelereng putih?",
          "options": [
            {
              "key": "A",
              "text": "4 kelereng"
            },
            {
              "key": "B",
              "text": "3 kelereng"
            },
            {
              "key": "C",
              "text": "9 kelereng"
            },
            {
              "key": "D",
              "text": "6 kelereng"
            }
          ],
          "correctAnswer": "A",
          "hint": "Kelereng merah harus lebih banyak daripada 9.",
          "bestSolution": "**Diketahui:**\n- Kelereng merah: 6\n- Kelereng putih: 9 dan tidak berubah\n- Agar merah lebih mungkin terambil, banyak kelereng merah harus lebih banyak daripada kelereng putih.\n\n**Ditanya:** Paling sedikit banyak kelereng merah yang harus ditambahkan.\n\n**Langkah Penyelesaian:**\n1. Kelereng merah harus lebih dari 9, sehingga banyak kelereng merah setelah penambahan minimal 10.\n2. Hitung kekurangannya dari banyak kelereng merah mula-mula:\n$$\\text{Tambahan} = 10 - 6 = 4\\text{ kelereng}$$\nDengan menambah 4 kelereng merah, jumlahnya menjadi $6 + 4 = 10 > 9$, sehingga peluang terambil kelereng merah $\\frac{10}{19}$ lebih besar daripada kelereng putih $\\frac{9}{19}$.\n\n**Jawaban:** Paling sedikit 4 kelereng merah harus ditambahkan (Opsi A)."
        },
        {
          "id": "sd6-b4-17",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Setiap huruf dari kata MATEMATIKA ditulis pada sebuah kartu, lalu semua kartu dimasukkan ke dalam kantong. Diambil satu kartu tanpa melihat. Huruf yang paling mungkin terambil adalah...",
          "options": [
            {
              "key": "A",
              "text": "M"
            },
            {
              "key": "B",
              "text": "T"
            },
            {
              "key": "C",
              "text": "K"
            },
            {
              "key": "D",
              "text": "A"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung berapa kali setiap huruf muncul pada kata MATEMATIKA.",
          "bestSolution": "**Diketahui:**\n- Kata MATEMATIKA terdiri atas 10 huruf.\n- Huruf penyusunnya: M, A, T, E, M, A, T, I, K, A.\n\n**Ditanya:** Huruf yang paling mungkin terambil.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak kemunculan setiap huruf:\n- M: 2 huruf\n- A: 3 huruf\n- T: 2 huruf\n- E: 1 huruf\n- I: 1 huruf\n- K: 1 huruf\n2. Total huruf: $2 + 3 + 2 + 1 + 1 + 1 = 10$. Peluang terambil huruf A adalah $\\frac{3}{10}$, lebih besar daripada huruf lainnya, sehingga A paling mungkin terambil.\n\n**Jawaban:** Huruf yang paling mungkin terambil adalah A (Opsi D)."
        },
        {
          "id": "sd6-b4-18",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Sebuah kantong berisi 5 permen rasa jeruk, 8 permen rasa mangga, dan 7 permen rasa stroberi. Rina mengambil 1 permen mangga lalu memakannya. Jika ia mengambil satu permen lagi tanpa melihat, rasa yang paling mungkin terambil sekarang adalah...",
          "options": [
            {
              "key": "A",
              "text": "Jeruk"
            },
            {
              "key": "B",
              "text": "Mangga"
            },
            {
              "key": "C",
              "text": "Stroberi"
            },
            {
              "key": "D",
              "text": "Mangga dan stroberi sama mungkin"
            }
          ],
          "correctAnswer": "D",
          "hint": "Hitung sisa permen setiap rasa setelah 1 permen mangga dimakan.",
          "bestSolution": "**Diketahui:**\n- Permen jeruk: 5, mangga: 8, stroberi: 7\n- Satu permen mangga diambil dan dimakan, sehingga sisa permen mangga menjadi $8 - 1 = 7$.\n\n**Ditanya:** Rasa permen yang paling mungkin terambil pada pengambilan berikutnya.\n\n**Langkah Penyelesaian:**\n1. Tentukan sisa permen setiap rasa:\n$$\\text{Jeruk} = 5, \\quad \\text{Mangga} = 7, \\quad \\text{Stroberi} = 7$$\n2. Hitung total sisa permen:\n$$5 + 7 + 7 = 19$$\n3. Hitung peluang terambilnya setiap rasa:\n$$P(\\text{jeruk}) = \\frac{5}{19}, \\quad P(\\text{mangga}) = \\frac{7}{19}, \\quad P(\\text{stroberi}) = \\frac{7}{19}$$\nKarena mangga dan stroberi sama-sama tersisa 7, keduanya memiliki peluang sama dan paling besar dibandingkan jeruk.\n\n**Jawaban:** Mangga dan stroberi sama mungkin (Opsi D)."
        },
        {
          "id": "sd6-b4-19",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Tiga koin dilempar bersamaan. Manakah yang lebih mungkin: muncul 3 Angka semua, atau muncul 2 Angka dan 1 Gambar?",
          "options": [
            {
              "key": "A",
              "text": "3 Angka semua"
            },
            {
              "key": "B",
              "text": "Keduanya sama mungkin"
            },
            {
              "key": "C",
              "text": "2 Angka dan 1 Gambar, karena dapat terjadi dengan 3 cara (AAG, AGA, GAA)"
            },
            {
              "key": "D",
              "text": "Tidak dapat dibandingkan"
            }
          ],
          "correctAnswer": "C",
          "hint": "Tuliskan semua cara agar setiap kejadian terjadi.",
          "bestSolution": "**Diketahui:**\n- Tiga koin dilempar bersamaan, setiap koin memiliki sisi Angka (A) dan Gambar (G).\n\n**Ditanya:** Mana yang lebih mungkin antara muncul 3 Angka semua atau 2 Angka dan 1 Gambar.\n\n**Langkah Penyelesaian:**\n1. Kejadian muncul 3 Angka semua hanya dapat terjadi dengan 1 cara, yaitu AAA.\n2. Kejadian muncul 2 Angka dan 1 Gambar dapat terjadi dengan 3 cara, yaitu AAG, AGA, dan GAA.\n3. Setiap susunan koin sama mungkin, sehingga kejadian dengan lebih banyak cara memiliki peluang lebih besar. Perbandingannya adalah 3 cara berbanding 1 cara, sehingga muncul 2 Angka dan 1 Gambar lebih mungkin. Seluruh kemungkinan hasil tiga koin ada $2^3 = 8$ hasil.\n\n**Jawaban:** 2 Angka dan 1 Gambar, karena dapat terjadi dengan 3 cara (AAG, AGA, GAA) (Opsi C)."
        },
        {
          "id": "sd6-b4-20",
          "category": "Latihan",
          "difficulty": "Tantangan",
          "question": "Guru mengundi 1 nama ketua kelas dari kertas berisi nama 12 siswa perempuan dan 18 siswa laki-laki. Pernyataan yang benar adalah...",
          "options": [
            {
              "key": "A",
              "text": "Siswa laki-laki lebih mungkin terpilih"
            },
            {
              "key": "B",
              "text": "Siswa perempuan lebih mungkin terpilih"
            },
            {
              "key": "C",
              "text": "Keduanya sama mungkin terpilih"
            },
            {
              "key": "D",
              "text": "Siswa perempuan pasti terpilih"
            }
          ],
          "correctAnswer": "A",
          "hint": "Bandingkan banyak nama siswa laki-laki dan perempuan.",
          "bestSolution": "**Diketahui:**\n- Nama siswa perempuan: 12\n- Nama siswa laki-laki: 18\n\n**Ditanya:** Pernyataan yang benar tentang siswa yang lebih mungkin terpilih.\n\n**Langkah Penyelesaian:**\n1. Hitung total siswa:\n$$\\text{Total} = 12 + 18 = 30\\text{ siswa}$$\n2. Hitung peluang terpilihnya siswa perempuan dan laki-laki:\n$$P(\\text{perempuan}) = \\frac{12}{30} = \\frac{2}{5}, \\quad P(\\text{laki-laki}) = \\frac{18}{30} = \\frac{3}{5}$$\n3. Bandingkan kedua peluang:\n$$\\frac{3}{5} > \\frac{2}{5}$$\nKarena nama siswa laki-laki lebih banyak, siswa laki-laki lebih mungkin terpilih.\n\n**Jawaban:** Siswa laki-laki lebih mungkin terpilih (Opsi A)."
        }
      ]
    }
  ]
};
