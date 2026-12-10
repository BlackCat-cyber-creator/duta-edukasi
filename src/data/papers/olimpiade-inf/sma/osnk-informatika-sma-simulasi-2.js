/**
 * Paket Soal Terstruktur: Simulasi OSN-K Informatika SMA — Paket 2
 * Materi kurasi asli Tim Akademik Duta e-dukasi (10 Pilihan Ganda @ 1 poin + 5 Isian Numerik @ 3 poin = 25 poin).
 */
const OK_PG = [{ code: 'A1', text: 'Jawaban pilihan ganda tepat sesuai pembahasan.' }];

export default {
  id: 'osnk-inf-sma-simulasi-2',
  slug: 'osnk-informatika-sma-simulasi-2',
  subject: 'olimpiade-inf',
  grade: 11,
  track: 'olimpiade-sma',
  accessTier: 'free',
  topic:
    'Simulasi OSN-K Informatika SMA: pelacakan pseudocode, kompleksitas waktu, rekursi, array dan string, pencarian biner, teori graf, aritmetika biner, serta kombinatorika untuk algoritma',
  relatedChapterIds: [
    'sma10-bab2-barisan-deret',
    'sma12-bab3-kaidah-pencacahan',
    'sma10-bab8-peluang'
  ],
  lang: 'id',
  langDisplay: 'ID',
  competition: 'OSN-K',
  title: 'Simulasi OSN-K Informatika SMA \u2014 Paket 2',
  totalMarks: 25,
  instructions:
    'Paket simulasi ini terdiri atas 15 soal orisinal tingkat OSN-K Informatika SMA: 10 soal Pilihan Ganda pada Bagian A (masing-masing bernilai 1 poin) dan 5 soal Isian Numerik pada Bagian B (masing-masing bernilai 3 poin; total 25 poin). Seluruh pseudocode menggunakan indeks array mulai dari 1, operator `mod` untuk sisa pembagian, dan `div` untuk pembagian bulat. Untuk soal Bagian B, tuliskan jawaban akhir berupa bilangan bulat tanpa satuan.',
  source: {
    org: 'Tim Akademik Duta e-dukasi',
    file: 'original-curated-batch-12',
    license: 'Hak cipta materi kurasi asli Duta e-dukasi'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Bagian A: Soal Pilihan Ganda',
      marks: 10,
      stem: 'Pilihlah satu jawaban yang paling tepat untuk setiap soal berikut (nomor 1\u201310, masing-masing bernilai 1 poin).',
      parts: [
        {
          label: '1',
          marks: 1,
          prompt:
            'Hasil penjumlahan dua bilangan biner $101101_2$ dan $11011_2$ dinyatakan dalam basis dua adalah ....\n\nA. $1000100_2$\nB. $1001000_2$\nC. $1001100_2$\nD. $1010000_2$\nE. $1101000_2$',
          answer: 'B. $1001000_2$',
          principle:
            'Penjumlahan biner dilakukan kolom per kolom dari bit paling kanan dengan aturan $1 + 1 = 10_2$, yaitu menuliskan bit $0$ dan menyimpan $1$ ke kolom berikutnya.',
          solution:
            'Ubah terlebih dahulu setiap bilangan ke basis sepuluh:\n$$101101_2 = 32 + 8 + 4 + 1 = 45, \\qquad 11011_2 = 16 + 8 + 2 + 1 = 27.$$\n\nJumlahnya adalah $45 + 27 = 72$. Konversikan kembali ke basis dua dengan pembagian berulang oleh $2$:\n$$72 = 64 + 8 = 2^6 + 2^3 = 1001000_2.$$\n\nPemeriksaan langsung: $101101_2 + 11011_2 = 1001000_2$ karena penjumlahan desimalnya $45 + 27 = 72$.',
          rubric: OK_PG
        },
        {
          label: '2',
          marks: 1,
          prompt:
            'Perhatikan potongan pseudocode berikut:\n```\nuntuk i = 1 sampai n:\n    j = 1\n    selama j <= n:\n        proses(i, j)\n        j = 2 * j\n```\nJika setiap pemanggilan `proses(i, j)` memerlukan waktu konstan, kompleksitas waktu asimtotik potongan pseudocode tersebut adalah ....\n\nA. $O(1)$\nB. $O(\\log n)$\nC. $O(n)$\nD. $O(n \\log n)$\nE. $O(n^2)$',
          answer: 'D. $O(n \\log n)$',
          principle:
            'Perulangan luar berjalan $n$ kali, sedangkan perulangan dalam menggandakan $j$ setiap iterasi sehingga berjalan sekitar $\\log_2 n$ kali; perkalian kedua hitungan memberikan kompleksitas total.',
          solution:
            'Perulangan luar dijalankan tepat $n$ kali. Untuk setiap nilai $i$, nilai $j$ berurutan $1, 2, 4, 8, \\dots$ hingga melampaui $n$, sehingga banyaknya iterasi perulangan dalam adalah:\n$$\\left\\lfloor \\log_2 n \\right\\rfloor + 1 = O(\\log n).$$\n\nKarena setiap iterasi dalam memerlukan waktu konstan, total pekerjaan adalah:\n$$n \\cdot O(\\log n) = O(n \\log n).$$',
          rubric: OK_PG
        },
        {
          label: '3',
          marks: 1,
          prompt:
            'Perhatikan potongan pseudocode berikut:\n```\na = 100\nb = 0\nselama a > 0:\n    b = b + (a mod 7)\n    a = a div 5\n```\nNilai akhir variabel `b` adalah ....\n\nA. $10$\nB. $11$\nC. $12$\nD. $13$\nE. $14$',
          answer: 'C. $12$',
          principle:
            'Pelacakan perulangan `selama` memerlukan pemeriksaan urutan pembaruan variabel: sisa pembagian dihitung sebelum `a` diperbarui dengan pembagian bulat.',
          solution:
            'Lacak nilai `a` dan `b` pada setiap iterasi:\n- Awal: $a = 100$, $b = 0$.\n- Iterasi 1: $100 \\bmod 7 = 2$, sehingga $b = 0 + 2 = 2$; lalu $a = 100 \\mathbin{\\text{div}} 5 = 20$.\n- Iterasi 2: $20 \\bmod 7 = 6$, sehingga $b = 2 + 6 = 8$; lalu $a = 20 \\mathbin{\\text{div}} 5 = 4$.\n- Iterasi 3: $4 \\bmod 7 = 4$, sehingga $b = 8 + 4 = 12$; lalu $a = 4 \\mathbin{\\text{div}} 5 = 0$.\n\nKarena $a = 0$, perulangan berhenti dan nilai akhirnya adalah $b = 12$.',
          rubric: OK_PG
        },
        {
          label: '4',
          marks: 1,
          prompt:
            'Diberikan fungsi rekursif berikut:\n```\nfungsi f(a, b):\n    jika b = 0 maka\n        kembalikan a\n    kembalikan f(b, a mod b)\n```\nNilai dari pemanggilan `f(1071, 462)` adalah ....\n\nA. $7$\nB. $21$\nC. $42$\nD. $147$\nE. $462$',
          answer: 'B. $21$',
          principle:
            'Fungsi tersebut adalah algoritma Euklid untuk faktor persekutuan terbesar (FPB); setiap pemanggilan mengganti pasangan $(a, b)$ dengan $(b, a \\bmod b)$ hingga sisanya nol.',
          solution:
            'Telusuri rantai pemanggilan:\n1. $f(1071, 462)$: karena $1071 \\bmod 462 = 147$, panggil $f(462, 147)$.\n2. $f(462, 147)$: karena $462 \\bmod 147 = 21$, panggil $f(147, 21)$.\n3. $f(147, 21)$: karena $147 \\bmod 21 = 0$, panggil $f(21, 0)$.\n4. $f(21, 0)$ mengembalikan $21$ karena $b = 0$.\n\nJadi $f(1071, 462) = \\gcd(1071, 462) = 21$.',
          rubric: OK_PG
        },
        {
          label: '5',
          marks: 1,
          prompt:
            'Perhatikan potongan pseudocode berikut:\n```\nA = [3, -1, 4, -2, 5, -6, 2]\nkini = A[1]\nmaks = A[1]\nuntuk k = 2 sampai 7:\n    kini = max(A[k], kini + A[k])\n    maks = max(maks, kini)\n```\nNilai akhir variabel `maks` adalah ....\n\nA. $6$\nB. $7$\nC. $8$\nD. $9$\nE. $10$',
          answer: 'D. $9$',
          principle:
            'Potongan pseudocode tersebut adalah algoritma Kadane: `kini` menyimpan jumlah subbaris terbaik yang berakhir pada posisi $k$, sedangkan `maks` menyimpan jumlah terbesar yang pernah dicapai.',
          solution:
            'Lacak nilai `kini` dan `maks` untuk setiap elemen:\n- $k = 1$: $\\text{kini} = 3$, $\\text{maks} = 3$.\n- $k = 2$: $\\text{kini} = \\max(-1, 3 + (-1)) = 2$, $\\text{maks} = 3$.\n- $k = 3$: $\\text{kini} = \\max(4, 2 + 4) = 6$, $\\text{maks} = 6$.\n- $k = 4$: $\\text{kini} = \\max(-2, 6 + (-2)) = 4$, $\\text{maks} = 6$.\n- $k = 5$: $\\text{kini} = \\max(5, 4 + 5) = 9$, $\\text{maks} = 9$.\n- $k = 6$: $\\text{kini} = \\max(-6, 9 + (-6)) = 3$, $\\text{maks} = 9$.\n- $k = 7$: $\\text{kini} = \\max(2, 3 + 2) = 5$, $\\text{maks} = 9$.\n\nJadi jumlah subbaris maksimum adalah $3 - 1 + 4 - 2 + 5 = 9$.',
          rubric: OK_PG
        },
        {
          label: '6',
          marks: 1,
          prompt:
            'Sebuah larik terurut berisi $1000$ bilangan berbeda. Pencarian biner (*binary search*) digunakan untuk menentukan apakah suatu bilangan terdapat di dalam larik tersebut. Dalam kasus terburuk, banyaknya perbandingan elemen yang diperlukan adalah ....\n\nA. $6$\nB. $7$\nC. $8$\nD. $9$\nE. $10$',
          answer: 'E. $10$',
          principle:
            'Setiap perbandingan pencarian biner membagi dua ruang pencarian, sehingga setelah $k$ perbandingan tersisa paling banyak $\\lceil n/2^k \\rceil$ kandidat; jumlah perbandingan terburuk adalah $\\lceil \\log_2(n + 1) \\rceil$.',
          solution:
            'Ukuran ruang pencarian berkurang dari $1000$ menjadi sekitar $500, 250, 125, 63, 32, 16, 8, 4, 2, 1$ elemen. Banyaknya pembelahan yang diperlukan hingga tersisa satu elemen adalah:\n$$\\left\\lceil \\log_2(1000 + 1) \\right\\rceil = \\left\\lceil \\log_2 1001 \\right\\rceil = \\left\\lceil 9{,}967 \\right\\rceil = 10.$$\n\nJadi diperlukan paling banyak $10$ perbandingan.',
          rubric: OK_PG
        },
        {
          label: '7',
          marks: 1,
          prompt:
            'Sebuah graf sederhana tak berarah memiliki $9$ simpul dan setiap simpul berderajat tepat $4$. Banyaknya sisi pada graf tersebut adalah ....\n\nA. $18$\nB. $20$\nC. $24$\nD. $27$\nE. $36$',
          answer: 'A. $18$',
          principle:
            'Lema jabat tangan (*handshaking lemma*) menyatakan bahwa jumlah derajat seluruh simpul sama dengan dua kali jumlah sisi, yaitu $\\sum_{v} \\deg(v) = 2|E|$.',
          solution:
            'Jumlah derajat seluruh simpul adalah:\n$$\\sum_{v} \\deg(v) = 9 \\times 4 = 36.$$\n\nDengan lema jabat tangan:\n$$2|E| = 36 \\implies |E| = 18.$$\n\nJadi graf tersebut memiliki $18$ sisi. Graf semacam ini memang ada; salah satu contohnya adalah graf yang diperoleh dari siklus $C_9$ dengan menambahkan sisi dari setiap simpul ke tetangga kedua pada masing-masing arah, sehingga setiap simpul berderajat $4$.',
          rubric: OK_PG
        },
        {
          label: '8',
          marks: 1,
          prompt:
            'Banyaknya string biner dengan panjang $9$ yang diawali dengan `10` dan memuat tepat empat angka $1$ adalah ....\n\nA. $21$\nB. $28$\nC. $35$\nD. $42$\nE. $56$',
          answer: 'C. $35$',
          principle:
            'Dua posisi awal sudah ditetapkan, sehingga masalahnya menjadi memilih posisi bagi sisa angka $1$ di antara posisi yang belum terisi; banyaknya cara adalah kombinasi $\\binom{n}{k}$.',
          solution:
            'String berbentuk `10 _ _ _ _ _ _ _` memiliki $7$ posisi yang belum ditentukan. Karena string harus memuat tepat empat angka $1$ dan satu angka $1$ sudah dipakai pada posisi pertama, tersisa $3$ angka $1$ yang harus ditempatkan di antara $7$ posisi tersebut.\n\nBanyaknya cara memilih posisi adalah:\n$$\\binom{7}{3} = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35.$$\n\nTiga posisi sisanya otomatis diisi angka $0$, sehingga terdapat $35$ string yang memenuhi.',
          rubric: OK_PG
        },
        {
          label: '9',
          marks: 1,
          prompt:
            'Sebuah string terdiri atas $10$ karakter yang seluruhnya berbeda. Banyaknya substring (potongan kontigu yang tidak kosong) yang dapat dibentuk dari string tersebut adalah ....\n\nA. $45$\nB. $55$\nC. $60$\nD. $90$\nE. $100$',
          answer: 'B. $55$',
          principle:
            'Setiap substring ditentukan secara tunggal oleh pasangan posisi awal dan akhir, sehingga banyaknya substring adalah $\\binom{n+1}{2} = \\frac{n(n+1)}{2}$.',
          solution:
            'Untuk string berpanjang $n = 10$, pilih posisi awal $i$ dan posisi akhir $j$ dengan $1 \\le i \\le j \\le 10$. Banyaknya pasangan tersebut adalah:\n$$\\binom{10 + 1}{2} = \\binom{11}{2} = \\frac{11 \\times 10}{2} = 55.$$\n\nKarena seluruh karakter berbeda, tidak ada dua pasangan posisi berbeda yang menghasilkan substring yang sama, sehingga banyaknya substring berbeda juga $55$.',
          rubric: OK_PG
        },
        {
          label: '10',
          marks: 1,
          prompt:
            'Sebuah graf terhubung sederhana memiliki $12$ simpul dan $15$ sisi. Agar graf tersebut berubah menjadi sebuah pohon rentang (*spanning tree*), banyaknya sisi paling sedikit yang harus dihapus adalah ....\n\nA. $1$\nB. $2$\nC. $3$\nD. $4$\nE. $5$',
          answer: 'D. $4$',
          principle:
            'Pohon dengan $n$ simpul selalu memiliki tepat $n - 1$ sisi; menghapus sisi pada graf terhubung tanpa memutus konektivitas berarti menghapus siklus satu per satu.',
          solution:
            'Pohon rentang atas $12$ simpul harus memiliki:\n$$|E_{\\text{pohon}}| = n - 1 = 12 - 1 = 11 \\text{ sisi}.$$\n\nGraf mula-mula memiliki $15$ sisi, sehingga banyaknya sisi yang harus dihapus paling sedikit:\n$$15 - 11 = 4 \\text{ sisi}.$$\n\nKeempat sisi tersebut dapat dipilih dari siklus-siklus yang ada tanpa memutus graf, sehingga pohon rentang selalu dapat dibentuk.',
          rubric: OK_PG
        }
      ]
    },
    {
      no: 2,
      title: 'Bagian B: Soal Isian Numerik',
      marks: 15,
      stem: 'Selesaikan kelima soal berikut dan tuliskan jawaban akhir berupa bilangan bulat (nomor 11\u201315, masing-masing bernilai 3 poin).',
      parts: [
        {
          label: '11',
          marks: 3,
          prompt:
            'Perhatikan potongan pseudocode berikut:\n```\nx = 0\nuntuk i = 1 sampai 6:\n    untuk j = 1 sampai i:\n        jika (i + j) mod 2 = 0 maka\n            x = x + j\n```\nTentukan nilai akhir variabel `x`.',
          answer: '$34$',
          principle:
            'Pelacakan perulangan bersarang dengan kondisi paritas: suku $j$ hanya ditambahkan ketika $i$ dan $j$ memiliki paritas yang sama.',
          solution:
            'Untuk setiap $i$, nilai $j$ yang memenuhi $(i + j) \\bmod 2 = 0$ adalah $j$ dengan paritas sama dengan $i$. Jumlahkan $j$ tersebut:\n- $i = 1$: $j = 1$ (ganjil) $\\implies x = 1$.\n- $i = 2$: $j = 2$ (genap) $\\implies x = 1 + 2 = 3$.\n- $i = 3$: $j = 1, 3$ $\\implies x = 3 + 1 + 3 = 7$.\n- $i = 4$: $j = 2, 4$ $\\implies x = 7 + 2 + 4 = 13$.\n- $i = 5$: $j = 1, 3, 5$ $\\implies x = 13 + 1 + 3 + 5 = 22$.\n- $i = 6$: $j = 2, 4, 6$ $\\implies x = 22 + 2 + 4 + 6 = 34$.\n\nJadi nilai akhirnya adalah $x = 34$.',
          rubric: [
            {
              code: 'B1',
              text: 'Mengenali bahwa syarat $(i + j) \\bmod 2 = 0$ ekuivalen dengan $i$ dan $j$ berparitas sama.'
            },
            {
              code: 'M1',
              text: 'Menjumlahkan kontribusi $j$ yang memenuhi syarat untuk setiap $i = 1, \\dots, 6$.'
            },
            {
              code: 'A1',
              text: 'Memperoleh nilai akhir $x = 34$.'
            }
          ]
        },
        {
          label: '12',
          marks: 3,
          prompt:
            'Perhatikan potongan pseudocode berikut:\n```\nhitung = 0\ni = 1\nselama i <= 1000:\n    hitung = hitung + i\n    i = 2 * i\n```\nTentukan nilai akhir variabel `hitung`.',
          answer: '$1023$',
          principle:
            'Nilai $i$ membentuk barisan geometri $1, 2, 4, \\dots$; jumlah suku-suku tersebut hingga suku terakhir yang tidak melampaui batas dapat dihitung dengan rumus deret geometri.',
          solution:
            'Nilai $i$ yang diproses adalah $1, 2, 4, 8, 16, 32, 64, 128, 256, 512$. Suku berikutnya, $1024$, sudah melampaui $1000$ sehingga perulangan berhenti.\n\nJumlahnya adalah:\n$$1 + 2 + 4 + \\cdots + 512 = 2^{10} - 1 = 1024 - 1 = 1023.$$\n\nJadi nilai akhir variabel `hitung` adalah $1023$.',
          rubric: [
            {
              code: 'B1',
              text: 'Menuliskan barisan nilai $i$ yang diproses, yaitu $1, 2, 4, \\dots, 512$.'
            },
            {
              code: 'M1',
              text: 'Menggunakan rumus deret geometri atau menjumlahkan kesepuluh suku tersebut.'
            },
            {
              code: 'A1',
              text: 'Memperoleh nilai akhir `hitung` $= 1023$.'
            }
          ]
        },
        {
          label: '13',
          marks: 3,
          prompt:
            'Seekor robot berada di titik $(0, 0)$ pada bidang koordinat dan harus mencapai titik $(5, 4)$. Robot hanya boleh bergerak satu satuan ke kanan atau satu satuan ke atas, dan tidak boleh melewati titik $(2, 2)$. Tentukan banyaknya lintasan berbeda yang dapat ditempuh robot.',
          answer: '$66$',
          principle:
            'Banyaknya lintasan monoton dari $(0,0)$ ke $(m,n)$ adalah $\\binom{m+n}{m}$; lintasan yang melewati titik terlarang dihitung dengan aturan perkalian lalu dikurangkan dari total.',
          solution:
            'Langkah 1: hitung seluruh lintasan dari $(0,0)$ ke $(5,4)$ tanpa batasan. Lintasan memerlukan $5$ langkah kanan dan $4$ langkah atas, sehingga banyaknya:\n$$\\binom{9}{5} = \\binom{9}{4} = 126.$$\n\nLangkah 2: hitung lintasan yang melewati $(2,2)$. Dari $(0,0)$ ke $(2,2)$ diperlukan $2$ langkah kanan dan $2$ langkah atas:\n$$\\binom{4}{2} = 6.$$\nDari $(2,2)$ ke $(5,4)$ diperlukan $3$ langkah kanan dan $2$ langkah atas:\n$$\\binom{5}{3} = 10.$$\nBanyaknya lintasan yang melewati $(2,2)$ adalah $6 \\times 10 = 60$.\n\nLangkah 3: kurangkan lintasan terlarang dari total:\n$$126 - 60 = 66.$$\n\nJadi terdapat $66$ lintasan berbeda.',
          rubric: [
            {
              code: 'B1',
              text: 'Menghitung total lintasan dari $(0,0)$ ke $(5,4)$ sebanyak $\\binom{9}{4} = 126$.'
            },
            {
              code: 'M1',
              text: 'Menghitung lintasan yang melewati $(2,2)$ sebagai $\\binom{4}{2}\\binom{5}{3} = 60$.'
            },
            {
              code: 'A1',
              text: 'Mengurangkan lintasan terlarang sehingga diperoleh $66$ lintasan.'
            }
          ]
        },
        {
          label: '14',
          marks: 3,
          prompt:
            'Diketahui dua bilangan biner $A = 101101_2$ dan $B = 110011_2$. Tentukan nilai desimal dari $(A \\text{ AND } B) + (A \\text{ XOR } B)$.',
          answer: '$63$',
          principle:
            'Operasi bitwise bekerja per bit: AND menghasilkan $1$ hanya jika kedua bit bernilai $1$, sedangkan XOR menghasilkan $1$ jika kedua bit berbeda. Untuk setiap bit berlaku $\\text{AND} + \\text{XOR} = \\text{OR}$.',
          solution:
            'Samakan panjang kedua bilangan menjadi $6$ bit, lalu hitung per bit:\n- $A = 101101_2 = 45$.\n- $B = 110011_2 = 51$.\n\nHasil AND:\n$$101101 \\text{ AND } 110011 = 100001_2 = 33.$$\n\nHasil XOR:\n$$101101 \\text{ XOR } 110011 = 011110_2 = 30.$$\n\nJumlahnya:\n$$33 + 30 = 63.$$\n\nPemeriksaan: $A + B = 45 + 51 = 96$, sedangkan $\\text{AND} + \\text{OR} = 33 + 63 = 96$, sehingga hasil di atas konsisten.',
          rubric: [
            {
              code: 'B1',
              text: 'Mengubah $A$ dan $B$ ke nilai desimal atau menyamakan panjang bitnya menjadi $6$ bit.'
            },
            {
              code: 'M1',
              text: 'Menghitung hasil AND $= 100001_2 = 33$ dan XOR $= 011110_2 = 30$.'
            },
            {
              code: 'A1',
              text: 'Menjumlahkan kedua hasil sehingga diperoleh $63$.'
            }
          ]
        },
        {
          label: '15',
          marks: 3,
          prompt:
            'Diberikan fungsi rekursif berikut:\n```\nfungsi g(n):\n    jika n <= 1 maka\n        kembalikan 1\n    kembalikan g(n - 1) + g(n - 2)\n```\nTentukan banyaknya pemanggilan fungsi `g` (termasuk pemanggilan awal) yang terjadi ketika `g(5)` dievaluasi tanpa memoisasi.',
          answer: '$15$',
          principle:
            'Banyaknya pemanggilan memenuhi $C(n) = 1 + C(n-1) + C(n-2)$ dengan $C(0) = C(1) = 1$, karena setiap pemanggilan bukan kasus dasar bercabang menjadi dua pemanggilan anak.',
          solution:
            'Hitung banyaknya pemanggilan dari kasus dasar ke atas:\n- $C(0) = 1$, $C(1) = 1$.\n- $C(2) = 1 + C(1) + C(0) = 1 + 1 + 1 = 3$.\n- $C(3) = 1 + C(2) + C(1) = 1 + 3 + 1 = 5$.\n- $C(4) = 1 + C(3) + C(2) = 1 + 5 + 3 = 9$.\n- $C(5) = 1 + C(4) + C(3) = 1 + 9 + 5 = 15$.\n\nJadi fungsi `g` dipanggil sebanyak $15$ kali, termasuk pemanggilan awal `g(5)`.',
          rubric: [
            {
              code: 'B1',
              text: 'Menuliskan relasi rekurensi $C(n) = 1 + C(n-1) + C(n-2)$ dengan $C(0) = C(1) = 1$.'
            },
            {
              code: 'M1',
              text: 'Menghitung nilai $C(2), C(3), C(4)$ secara berurutan.'
            },
            {
              code: 'A1',
              text: 'Memperoleh banyaknya pemanggilan $C(5) = 15$.'
            }
          ]
        }
      ]
    }
  ]
};
