import { bab, soal } from '../author.js';

export default bab({
  grade: 9,
  number: 6,
  slug: 'pewarisan-sifat-bioteknologi',
  title: 'Pewarisan Sifat dan Bioteknologi',
  element: 'Makhluk hidup dan lingkungannya: pewarisan sifat dan bioteknologi konvensional',
  summary: {
    overview: 'Mengapa anak mirip orang tuanya, tetapi tidak persis sama? Bab ini membahas materi genetik, istilah dan hukum pewarisan sifat Mendel, persilangan monohibrid dan dihibrid, pewarisan sifat pada manusia, serta bioteknologi konvensional dan modern yang dimanfaatkan dalam kehidupan.',
    coreConcepts: [
      'Materi Genetik: Sifat diwariskan melalui gen, yaitu bagian DNA yang terletak pada kromosom di dalam inti sel. Sel tubuh manusia memiliki 46 kromosom (23 pasang): 22 pasang autosom dan 1 pasang kromosom kelamin (XX pada perempuan, XY pada laki-laki). Sel kelamin (sperma dan sel telur) memiliki 23 kromosom.',
      'Istilah dalam Pewarisan Sifat: Genotipe adalah susunan gen (misalnya TT, Tt, tt); fenotipe adalah sifat yang tampak (tinggi, pendek). Gen dominan (huruf kapital) menutupi gen resesif (huruf kecil). Homozigot: pasangan gen sama (TT, tt); heterozigot: berbeda (Tt). Parental (P) adalah induk, filial (F₁, F₂) adalah keturunan.',
      'Persilangan Monohibrid: Persilangan dengan satu sifat beda. Contoh Mendel: tinggi (TT) × pendek (tt) → F₁ semua Tt (tinggi). F₁ disilangkan sesamanya (Tt × Tt) → F₂ dengan genotipe TT : Tt : tt = 1 : 2 : 1 dan fenotipe tinggi : pendek = 3 : 1. Pada sifat intermediet (dominansi tidak penuh), misalnya bunga merah × putih → F₁ merah muda, perbandingan fenotipe F₂ menjadi 1 : 2 : 1.',
      'Persilangan Dihibrid: Persilangan dengan dua sifat beda, misalnya biji bulat-kuning (BBKK) × keriput-hijau (bbkk). F₁ semua BbKk (bulat-kuning). F₂ memiliki perbandingan fenotipe bulat-kuning : bulat-hijau : keriput-kuning : keriput-hijau = 9 : 3 : 3 : 1. Gamet BbKk ada 4 macam: BK, Bk, bK, bk.',
      'Pewarisan Sifat pada Manusia: Kelainan yang diturunkan antara lain albino (autosom resesif), buta warna dan hemofilia (terpaut kromosom X, resesif). Laki-laki hanya memiliki satu kromosom X sehingga lebih sering menderita buta warna; perempuan dengan satu gen buta warna disebut pembawa (karier) dan penglihatannya normal. Jenis kelamin anak ditentukan oleh kromosom dari ayah (X atau Y), dengan peluang 50% : 50%.',
      'Bioteknologi: Bioteknologi memanfaatkan makhluk hidup untuk menghasilkan produk. Bioteknologi konvensional memakai mikroorganisme secara langsung: tempe (jamur Rhizopus), tape dan roti (khamir Saccharomyces), yoghurt (bakteri Lactobacillus), kecap dan tauco (jamur Aspergillus), serta nata de coco (bakteri Acetobacter). Bioteknologi modern memakai rekayasa genetika dan teknik laboratorium: kultur jaringan, tanaman transgenik, insulin dari bakteri, dan bayi tabung. Saat membuat produk fermentasi, alat harus bersih agar mikroorganisme lain tidak tumbuh.'
    ],
    keyFormulas: [
      { label: 'Monohibrid F₂ (dominan penuh)', formula: '\\text{genotipe } 1 : 2 : 1 \\qquad \\text{fenotipe } 3 : 1' },
      { label: 'Dihibrid F₂', formula: '\\text{fenotipe } 9 : 3 : 3 : 1' },
      { label: 'Jumlah macam gamet', formula: '2^n \\quad (n = \\text{jumlah pasangan gen heterozigot})' },
      { label: 'Kromosom manusia', formula: '\\text{sel tubuh } 46\\ (2n) \\qquad \\text{gamet } 23\\ (n)' }
    ],
    workedExamples: [
      {
        title: 'Persilangan monohibrid',
        problem: 'Bunga ungu (UU) dominan terhadap putih (uu). Jika F₁ (Uu) disilangkan sesamanya dan dihasilkan 160 tanaman F₂, berapa yang berbunga putih?',
        solution: 'Uu × Uu → UU : Uu : uu = 1 : 2 : 1, fenotipe ungu : putih = 3 : 1. Bunga putih = ¼ × 160 = **40 tanaman**.'
      },
      {
        title: 'Buta warna',
        problem: 'Ibu normal pembawa buta warna (XᶜX) menikah dengan ayah normal (XY). Berapa peluang anak laki-laki mereka buta warna?',
        solution: 'Anak laki-laki menerima Y dari ayah dan salah satu X dari ibu: XY (normal) atau XᶜY (buta warna). Peluang anak laki-laki buta warna = **50%**.'
      },
      {
        title: 'Membuat tempe',
        problem: 'Mengapa kedelai yang akan dibuat tempe harus direbus, dikupas, didinginkan, lalu diberi ragi tempe?',
        solution: 'Perebusan membunuh mikroorganisme lain dan melunakkan kedelai; pendinginan mencegah ragi mati karena panas. **Rhizopus** dalam ragi lalu tumbuh dan membentuk benang-benang putih yang mengikat kedelai menjadi tempe.'
      }
    ],
    misconceptions: [
      'Menganggap sifat yang tidak tampak pada orang tua tidak bisa muncul pada anak. Gen resesif dapat dibawa tanpa tampak (heterozigot) dan muncul pada anak jika bertemu gen resesif yang sama.',
      'Menganggap jenis kelamin anak ditentukan oleh ibu. Ibu selalu memberikan kromosom X; kromosom ayah (X atau Y) yang menentukan.',
      'Menganggap semua bioteknologi adalah rekayasa genetika modern. Membuat tempe, tape, dan yoghurt juga bioteknologi, yaitu bioteknologi konvensional.'
    ],
    tutorTip: 'Gunakan papan Punnett: tulis gamet induk jantan di atas dan gamet betina di samping, lalu isi kotaknya. Cara ini mencegah salah hitung perbandingan.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Sifat yang tampak dari luar, seperti warna bunga atau tinggi batang, disebut...',
      options: ['genotipe', 'fenotipe', 'alel', 'kromosom'],
      answer: 'B',
      hint: '"Feno" berarti tampak.',
      solution: '**Konsep:** Fenotipe adalah sifat yang tampak dari luar pada suatu makhluk hidup, misalnya warna bunga, tinggi batang, atau bentuk biji. Genotipe adalah susunan gen yang menentukan sifat tersebut dan tidak selalu terlihat langsung.\n\n**Analisis:** Warna bunga dan tinggi batang merupakan sifat yang dapat diamati secara langsung, sehingga termasuk fenotipe. Genotipe adalah pasangan gen (misalnya MM atau Mm) yang mengendalikan sifat itu. Alel adalah bentuk alternatif suatu gen, sedangkan kromosom adalah struktur pembawa gen di dalam inti sel.\n\n**Kesimpulan:** Sifat yang tampak dari luar seperti warna bunga atau tinggi batang disebut fenotipe.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Jumlah kromosom pada sel sperma manusia adalah...',
      options: ['46', '92', '23', '22'],
      answer: 'C',
      hint: 'Sel kelamin memiliki setengah jumlah kromosom sel tubuh.',
      solution: '**Konsep:** Sel tubuh manusia bersifat diploid (2n) dengan 46 kromosom, sedangkan sel kelamin atau gamet bersifat haploid (n) yang membawa setengah jumlah kromosom sel tubuh.\n\n**Analisis:** Pembentukan sel sperma dan sel telur terjadi melalui meiosis, yaitu pembelahan sel yang mengurangi jumlah kromosom menjadi setengahnya. Dengan demikian, sel sperma manusia mengandung $n = \\frac{46}{2} = 23$ kromosom. Angka 46 adalah jumlah kromosom sel tubuh, 92 adalah jumlah kromosom setelah replikasi DNA sebelum pembelahan, dan 22 adalah jumlah autosom saja (belum termasuk kromosom kelamin).\n\n**Kesimpulan:** Jumlah kromosom pada sel sperma manusia adalah 23.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Mikroorganisme yang digunakan dalam pembuatan tempe adalah...',
      options: ['Rhizopus', 'Saccharomyces', 'Lactobacillus', 'Acetobacter'],
      answer: 'A',
      hint: 'Jamur yang membentuk benang-benang putih.',
      solution: '**Konsep:** Bioteknologi konvensional memanfaatkan mikroorganisme untuk menghasilkan produk makanan melalui fermentasi. Setiap mikrobia memiliki peran khusus dalam proses pembuatan produk tertentu.\n\n**Analisis:** Tempe dibuat dari kacang kedelai yang difermentasi menggunakan jamur Rhizopus, yang membentuk benang-benang putih (hifa) dan menguraikan protein kedelai. Saccharomyces (ragi) digunakan untuk membuat tape dan roti, Lactobacillus digunakan untuk membuat yoghurt dan susu asam, sedangkan Acetobacter digunakan untuk membuat nata de coco dan cuka.\n\n**Kesimpulan:** Mikroorganisme yang digunakan dalam pembuatan tempe adalah Rhizopus.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Genotipe berikut yang termasuk heterozigot adalah...',
      options: ['TT', 'tt', 'BB', 'Tt'],
      answer: 'D',
      hint: 'Heterozigot = pasangan gen berbeda.',
      solution: '**Konsep:** Heterozigot adalah individu yang memiliki pasangan alel berbeda pada satu lokus gen, misalnya satu alel dominan dan satu alel resesif. Homozigot adalah individu yang memiliki pasangan alel sama.\n\n**Analisis:** Genotipe TT memiliki pasangan alel sama (keduanya T) sehingga homozigot dominan. Genotipe tt memiliki pasangan alel sama (keduanya t) sehingga homozigot resesif. Genotipe BB juga memiliki pasangan alel sama sehingga homozigot dominan. Genotipe Tt memiliki pasangan alel berbeda, yaitu T dan t, sehingga termasuk heterozigot.\n\n**Kesimpulan:** Genotipe yang termasuk heterozigot adalah Tt.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Contoh produk bioteknologi modern adalah...',
      options: ['yoghurt', 'tape singkong', 'tanaman hasil kultur jaringan', 'kecap'],
      answer: 'C',
      hint: 'Bioteknologi modern memakai teknik laboratorium.',
      solution: '**Konsep:** Bioteknologi modern memanfaatkan teknik laboratorium yang lebih canggih, seperti rekayasa genetika, kultur jaringan, dan kloning, sehingga dapat menghasilkan produk atau sifat baru. Bioteknologi konvensional umumnya memanfaatkan fermentasi oleh mikroorganisme.\n\n**Analisis:** Tanaman hasil kultur jaringan diperoleh melalui teknik laboratorium untuk memperbanyak sel atau jaringan tanaman dalam media steril, sehingga termasuk bioteknologi modern. Yoghurt dibuat melalui fermentasi susu oleh bakteri, tape singkong dibuat melalui fermentasi oleh jamur, dan kecap dibuat melalui fermentasi kedelai oleh jamur; ketiganya termasuk bioteknologi konvensional.\n\n**Kesimpulan:** Contoh produk bioteknologi modern adalah tanaman hasil kultur jaringan.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Tanaman kacang ercis batang tinggi (TT) disilangkan dengan batang pendek (tt). Fenotipe keturunan F₁ adalah...',
      options: ['semua tinggi', 'semua pendek', 'tinggi : pendek = 1 : 1', 'tinggi : pendek = 3 : 1'],
      answer: 'A',
      hint: 'Semua F₁ bergenotipe Tt; T dominan.',
      solution: '**Konsep:** Persilangan monohibrid antara individu homozigot dominan dan homozigot resesif menghasilkan keturunan F$_1$ yang semuanya heterozigot. Sifat dominan akan tampak pada individu heterozigot.\n\n**Analisis:** Induk batang tinggi bergenotipe TT menghasilkan gamet T, sedangkan induk batang pendek bergenotipe tt menghasilkan gamet t. Semua keturunan F$_1$ menerima T dari induk jantan dan t dari induk betina sehingga bergenotipe Tt. Karena alel T dominan terhadap t, semua individu Tt berfenotipe batang tinggi.\n\n**Kesimpulan:** Fenotipe keturunan F$_1$ adalah semua tinggi.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Hasil persilangan F₁ bergenotipe Tt dengan sesamanya (Tt × Tt) memiliki perbandingan genotipe...',
      options: ['TT : tt = 1 : 1', 'TT : Tt : tt = 1 : 2 : 1', 'TT : Tt = 3 : 1', 'Tt : tt = 1 : 2'],
      answer: 'B',
      hint: 'Gunakan papan Punnett 2 × 2.',
      solution: '**Konsep:** Persilangan monohibrid antara dua individu heterozigot (Tt × Tt) menghasilkan keturunan dengan perbandingan genotipe 1 TT : 2 Tt : 1 tt dan perbandingan fenotipe 3 tinggi : 1 pendek.\n\n**Analisis:** Induk Tt dapat menghasilkan dua macam gamet, yaitu T dan t. Menggunakan papan Punnett 2 × 2 dari gamet T dan t kedua induk diperoleh kombinasi keturunan:\n$$TT,\\ Tt,\\ Tt,\\ tt$$\nJadi terdapat 1 TT, 2 Tt, dan 1 tt, sehingga perbandingan genotipenya adalah TT : Tt : tt = 1 : 2 : 1.\n\n**Kesimpulan:** Perbandingan genotipe keturunan F$_2$ adalah TT : Tt : tt = 1 : 2 : 1.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Bunga merah (MM) disilangkan dengan bunga putih (mm) menghasilkan F₁ berwarna merah muda. Sifat seperti ini disebut...',
      options: ['dominan penuh', 'resesif', 'intermediet', 'mutasi'],
      answer: 'C',
      hint: 'Warna F₁ berada di antara kedua induknya.',
      solution: '**Konsep:** Sifat intermediet (dominansi tidak penuh) terjadi apabila alel dominan tidak sepenuhnya menutupi alel resesif, sehingga fenotipe heterozigot merupakan perpaduan atau keadaan di antara kedua fenotipe homozigotnya.\n\n**Analisis:** Persilangan bunga merah (MM) dengan bunga putih (mm) menghasilkan keturunan F$_1$ bergenotipe Mm. Karena sifat intermediet, F$_1$ tidak berwarna merah penuh seperti induk MM dan tidak putih seperti induk mm, melainkan berwarna merah muda, yaitu sifat di antara kedua induknya. Sifat ini bukan dominan penuh, bukan resesif, dan bukan mutasi.\n\n**Kesimpulan:** Sifat keturunan yang berada di antara kedua induk tersebut disebut intermediet.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Jenis kelamin anak ditentukan oleh...',
      options: [
        'kromosom X dari ibu',
        'makanan yang dikonsumsi ibu selama hamil',
        'jumlah autosom',
        'kromosom X atau Y yang dibawa sperma ayah'
      ],
      answer: 'D',
      hint: 'Sel telur selalu membawa X.',
      solution: '**Konsep:** Pada manusia, perempuan memiliki kromosom kelamin XX dan laki-laki memiliki XY. Sel telur dari ibu selalu membawa kromosom X, sedangkan sperma dari ayah dapat membawa kromosom X atau Y.\n\n**Analisis:** Jika sperma yang membuahi sel telur membawa kromosom X, terbentuk zygot XX sehingga anak berjenis kelamin perempuan. Jika sperma membawa kromosom Y, terbentuk zygot XY sehingga anak berjenis kelamin laki-laki. Karena ibu hanya menyumbangkan X, penentuan jenis kelamin anak bergantung pada kromosom X atau Y yang dibawa sperma ayah. Makanan ibu dan jumlah autosom tidak menentukan jenis kelamin.\n\n**Kesimpulan:** Jenis kelamin anak ditentukan oleh kromosom X atau Y yang dibawa sperma ayah.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Saat membuat yoghurt di rumah, susu dipanaskan dulu lalu didinginkan sampai hangat sebelum diberi biang yoghurt. Alasan susu didinginkan dahulu adalah...',
      options: [
        'agar bakteri Lactobacillus dalam biang tidak mati karena panas',
        'agar susu tidak tumpah',
        'agar susu menjadi kental tanpa bakteri',
        'agar rasa susu menjadi manis'
      ],
      answer: 'A',
      hint: 'Biang yoghurt berisi makhluk hidup.',
      solution: '**Konsep:** Pembuatan yoghurt memanfaatkan bakteri Lactobacillus yang melakukan fermentasi laktosa menjadi asam laktat. Bakteri ini merupakan makhluk hidup yang memiliki suhu optimum untuk tumbuh dan berkembang biak.\n\n**Analisis:** Susu dipanaskan terlebih dahulu untuk membunuh mikroba lain yang dapat merusak produk. Setelah itu, susu harus didinginkan sampai hangat sebelum diberi biang yoghurt. Tujuannya agar bakteri Lactobacillus dalam biang tidak mati karena suhu yang terlalu panas, sehingga bakteri dapat bekerja mengubah susu menjadi yoghurt. Pendinginan bukan untuk mencegah tumpah, mengentalkan tanpa bakteri, atau membuat rasa manis.\n\n**Kesimpulan:** Susu didinginkan dahulu agar bakteri Lactobacillus dalam biang tidak mati karena panas.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Bunga ungu (U) dominan terhadap bunga putih (u). Persilangan Uu × Uu menghasilkan 200 tanaman. Jumlah tanaman berbunga ungu yang diharapkan adalah...',
      options: ['50', '100', '200', '150'],
      answer: 'D',
      hint: 'Perbandingan fenotipe ungu : putih = 3 : 1.',
      solution: '**Diketahui:**\n- Persilangan bunga ungu heterozigot dengan sesamanya: Uu × Uu.\n- Alel U (ungu) dominan terhadap alel u (putih).\n- Jumlah keturunan = 200 tanaman.\n\n**Ditanya:** jumlah tanaman berbunga ungu yang diharapkan.\n\n**Langkah Penyelesaian:**\n1. Tentukan gamet dan kombinasi keturunan dari Uu × Uu. Gamet masing-masing induk adalah U dan u, sehingga papan Punnett menghasilkan:\n$$UU,\\ Uu,\\ Uu,\\ uu$$\n2. Perbandingan genotipe keturunan adalah 1 UU : 2 Uu : 1 uu. Individu UU dan Uu berfenotipe ungu, sedangkan uu berfenotipe putih, sehingga perbandingan fenotipe ungu : putih = 3 : 1.\n3. Bagian tanaman berbunga ungu adalah $\\frac{3}{4}$ dari seluruh keturunan. Hitung jumlahnya:\n$$\\frac{3}{4} \\times 200 = 150\\text{ tanaman}$$\n\n**Kesimpulan:** Jumlah tanaman berbunga ungu yang diharapkan adalah 150 tanaman.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Kacang ercis biji bulat-kuning (BbKk) disilangkan dengan sesamanya. Perbandingan fenotipe F₂ yang diharapkan adalah...',
      options: ['3 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1', '1 : 1 : 1 : 1'],
      answer: 'C',
      hint: 'Ini persilangan dihibrid antara dua individu heterozigot.',
      solution: '**Konsep:** Persilangan dihibrid adalah persilangan yang memperhatikan dua sifat beda. Persilangan antara dua individu heterozigot untuk dua pasang gen (misalnya BbKk × BbKk) menghasilkan perbandingan fenotipe 9 : 3 : 3 : 1.\n\n**Analisis:** Individu BbKk memiliki dua pasang gen heterozigot, sehingga setiap induk dapat menghasilkan empat macam gamet, yaitu BK, Bk, bK, dan bk. Perkawinan sesama heterozigot ganda (BbKk × BbKk) merupakan persilangan dihibrid dengan 16 kombinasi. Dari 16 kombinasi tersebut, perbandingan fenotipe bulat-kuning : bulat-hijau : keriput-kuning : keriput-hijau adalah 9 : 3 : 3 : 1. Perbandingan 3 : 1 dan 1 : 2 : 1 merupakan ciri persilangan monohibrid, sedangkan 1 : 1 : 1 : 1 merupakan hasil uji silang dihibrid.\n\n**Kesimpulan:** Perbandingan fenotipe F$_2$ yang diharapkan adalah 9 : 3 : 3 : 1.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Banyaknya macam gamet yang dapat dibentuk oleh individu bergenotipe AaBbCC adalah...',
      options: ['2', '4', '8', '6'],
      answer: 'B',
      hint: 'Hitung pasangan gen yang heterozigot, lalu gunakan $2^n$.',
      solution: '**Diketahui:** Genotipe individu AaBbCC, yang terdiri atas tiga pasang gen: Aa, Bb, dan CC.\n\n**Ditanya:** banyaknya macam gamet yang dapat dibentuk.\n\n**Langkah Penyelesaian:**\n1. Hitung jumlah pasangan gen yang heterozigot. Pasangan Aa heterozigot, Bb heterozigot, sedangkan CC homozigot. Jadi $n = 2$ pasangan heterozigot.\n2. Banyaknya macam gamet dihitung dengan rumus:\n$$2^n = 2^2 = 4$$\n3. Rincian gamet yang terbentuk dari kombinasi alel A/a, B/b, dan C adalah ABC, AbC, aBC, dan abC.\n\n**Kesimpulan:** Individu bergenotipe AaBbCC dapat membentuk 4 macam gamet.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Seorang perempuan pembawa buta warna (XᶜX) menikah dengan laki-laki buta warna (XᶜY). Kemungkinan anak perempuan mereka yang buta warna adalah...',
      options: ['0%', '25%', '100%', '50%'],
      answer: 'D',
      hint: 'Anak perempuan selalu mendapat Xᶜ dari ayah.',
      solution: '**Diketahui:**\n- Ibu bergenotipe $X^{c}X$ (pembawa buta warna).\n- Ayah bergenotipe $X^{c}Y$ (buta warna).\n- Buta warna dikendalikan oleh alel resesif pada kromosom X.\n\n**Ditanya:** kemungkinan anak perempuan yang buta warna.\n\n**Langkah Penyelesaian:**\n1. Tentukan gamet masing-masing orang tua. Ibu menghasilkan gamet $X^{c}$ dan $X$, sedangkan ayah menghasilkan gamet $X^{c}$ dan $Y$.\n2. Susun kombinasi keturunan pada papan Punnett. Anak perempuan menerima kromosom X dari ayah, yaitu selalu $X^{c}$, dan menerima salah satu kromosom X dari ibu, yaitu $X^{c}$ atau $X$. Jadi genotipe anak perempuan yang mungkin adalah $X^{c}X^{c}$ (buta warna) dan $X^{c}X$ (pembawa).\n3. Di antara anak perempuan, kedua kemungkinan tersebut memiliki peluang sama besar, sehingga bagian yang buta warna adalah:\n$$\\frac{1}{2} \\times 100\\% = 50\\%$$\n\n**Kesimpulan:** Kemungkinan anak perempuan mereka buta warna adalah 50%.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sepasang suami istri berpenglihatan normal dan berkulit normal memiliki seorang anak albino. Penjelasan yang paling tepat adalah...',
      options: [
        'albino terjadi karena anak kurang terkena sinar matahari',
        'kedua orang tua heterozigot (Aa) pembawa gen albino resesif',
        'salah satu orang tua pasti albino',
        'albino diturunkan hanya dari ayah melalui kromosom Y'
      ],
      answer: 'B',
      hint: 'Albino bersifat resesif dan anaknya bergenotipe aa.',
      solution: '**Konsep:** Albino merupakan kelainan yang dikendalikan oleh gen resesif. Seseorang hanya menderita albino jika bergenotipe homozigot resesif (aa), sedangkan orang normal dapat bergenotipe AA atau Aa (pembawa).\n\n**Analisis:** Anak albino pasti bergenotipe aa, sehingga ia menerima satu alel a dari ayah dan satu alel a dari ibu. Karena kedua orang tuanya berfenotipe normal, masing-masing tidak mungkin bergenotipe aa, tetapi harus membawa alel a secara tersembunyi. Dengan demikian, kedua orang tua pasti heterozigot Aa (pembawa gen albino). Persilangan Aa × Aa memberikan peluang anak albino aa sebesar 25%. Albino bukan disebabkan kurang sinar matahari, salah satu orang tua pasti albino, atau pewarisan melalui kromosom Y.\n\n**Kesimpulan:** Penjelasan yang paling tepat adalah kedua orang tua heterozigot (Aa) pembawa gen albino resesif.\n\nJawaban: **B**.'
    })
  ]
});
