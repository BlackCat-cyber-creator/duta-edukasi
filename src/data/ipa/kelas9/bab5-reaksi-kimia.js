import { bab, soal } from '../author.js';

export default bab({
  grade: 9,
  number: 5,
  slug: 'reaksi-kimia',
  title: 'Reaksi-Reaksi Kimia dan Dinamikanya',
  element: 'Zat dan sifatnya: reaksi kimia, asam–basa, dan laju reaksi',
  summary: {
    overview: 'Kayu terbakar, besi berkarat, dan makanan dicerna di dalam tubuh adalah contoh reaksi kimia. Bab ini membahas ciri-ciri reaksi kimia, persamaan reaksi dan hukum kekekalan massa, jenis-jenis reaksi, asam dan basa beserta indikator dan reaksi netralisasi, reaksi eksoterm dan endoterm, laju reaksi beserta faktor yang memengaruhinya, serta reaksi kimia dalam kehidupan sehari-hari.',
    coreConcepts: [
      'Reaksi Kimia dan Cirinya: Reaksi kimia adalah perubahan zat (pereaksi/reaktan) menjadi zat baru (hasil reaksi/produk). Ciri-cirinya: terbentuk gas (gelembung), terbentuk endapan, terjadi perubahan warna, dan terjadi perubahan suhu. Contoh: cuka dicampur soda kue menghasilkan gelembung gas karbon dioksida.',
      'Persamaan Reaksi dan Hukum Kekekalan Massa: Persamaan reaksi menuliskan pereaksi di kiri tanda panah dan hasil reaksi di kanan, lengkap dengan wujud zat (s padat, l cair, g gas, aq larutan). Hukum Lavoisier: massa zat sebelum dan sesudah reaksi sama. Karena itu jumlah atom setiap unsur di kiri dan kanan harus sama (persamaan setara), misalnya $2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}$.',
      'Jenis-Jenis Reaksi: Reaksi pembakaran (zat bereaksi dengan oksigen, contoh $\\text{CH}_4 + 2\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\text{H}_2\\text{O}$), penggabungan (dua zat membentuk satu zat), penguraian (satu zat terurai menjadi beberapa zat, contoh elektrolisis air), dan netralisasi (asam + basa → garam + air).',
      'Asam dan Basa: Asam berasa masam, pH kurang dari 7, dan memerahkan kertas lakmus biru, contohnya asam klorida (asam lambung), asam sitrat (jeruk), dan asam asetat (cuka). Basa berasa pahit, licin, pH lebih dari 7, dan membirukan kertas lakmus merah, contohnya natrium hidroksida (soda api), magnesium hidroksida (obat maag), dan amonia. Asam dan basa kuat bersifat korosif sehingga harus ditangani dengan hati-hati.',
      'Indikator dan Reaksi Netralisasi: Sifat asam-basa diuji dengan kertas lakmus, larutan fenolftalein (merah muda dalam basa), indikator universal yang menunjukkan nilai pH, atau indikator alami dari rebusan kunyit, kubis ungu, dan bunga sepatu. Reaksi netralisasi: asam + basa → garam + air, misalnya HCl + NaOH → NaCl + H₂O. Penerapannya: obat maag menetralkan asam lambung dan kapur menetralkan tanah yang terlalu asam.',
      'Reaksi Eksoterm dan Endoterm: Reaksi eksoterm melepaskan kalor ke lingkungan sehingga lingkungan terasa panas, contoh pembakaran, respirasi, dan kapur tohor dicampur air. Reaksi endoterm menyerap kalor dari lingkungan sehingga terasa dingin, contoh fotosintesis dan pelarutan amonium nitrat pada kompres instan dingin.',
      'Laju Reaksi: Laju reaksi menyatakan cepat lambatnya reaksi. Faktor yang mempercepat: konsentrasi pereaksi lebih besar, suhu lebih tinggi, luas permukaan lebih besar (zat dalam bentuk serbuk atau potongan kecil), dan adanya katalis (zat yang mempercepat reaksi tanpa ikut habis, contoh enzim di dalam tubuh). Contoh: daging dicincang lebih cepat matang; makanan di kulkas lebih lambat basi.',
      'Reaksi Kimia dalam Kehidupan: Fotosintesis, respirasi sel, pencernaan makanan oleh enzim, fermentasi (tape, yoghurt, tempe), dan perkaratan besi (besi + oksigen + air). Karat dicegah dengan mengecat, melumuri oli, melapisi logam lain (galvanisasi), atau menjaga besi tetap kering. Bahan kimia rumah tangga (pemutih, pembersih lantai) harus digunakan sesuai label dan tidak dicampur sembarangan.'
    ],
    keyFormulas: [
      { label: 'Bentuk umum', formula: '\\text{pereaksi} \\rightarrow \\text{hasil reaksi}' },
      { label: 'Contoh persamaan setara', formula: '2\\text{H}_2(g) + \\text{O}_2(g) \\rightarrow 2\\text{H}_2\\text{O}(l)' },
      { label: 'Hukum kekekalan massa', formula: 'm_{\\text{sebelum}} = m_{\\text{sesudah}}' },
      { label: 'Netralisasi', formula: '\\text{asam} + \\text{basa} \\rightarrow \\text{garam} + \\text{air}' },
      { label: 'Skala pH', formula: '\\text{asam: pH} < 7 \\quad \\text{netral: pH} = 7 \\quad \\text{basa: pH} > 7' },
      { label: 'Respirasi', formula: '\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\rightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{energi}' }
    ],
    workedExamples: [
      {
        title: 'Menggunakan hukum kekekalan massa',
        problem: 'Sebanyak 56 g besi bereaksi tepat habis dengan 32 g belerang membentuk besi sulfida. Berapa massa besi sulfida yang terbentuk?',
        solution: 'Massa sebelum = massa sesudah, sehingga massa besi sulfida = 56 + 32 = **88 g**.'
      },
      {
        title: 'Menyetarakan persamaan reaksi',
        problem: 'Setarakan: $\\text{N}_2 + \\text{H}_2 \\rightarrow \\text{NH}_3$.',
        solution: 'Atom N di kiri 2, maka $\\text{NH}_3$ diberi koefisien 2 (N = 2, H = 6). Atom H di kanan 6, maka $\\text{H}_2$ diberi koefisien 3. Hasil: $\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3$.'
      },
      {
        title: 'Faktor laju reaksi',
        problem: 'Mengapa gula pasir lebih cepat larut daripada gula batu dalam air panas yang sama banyak?',
        solution: 'Gula pasir berbutir kecil sehingga **luas permukaan** yang bersentuhan dengan air lebih besar. Makin luas permukaan, makin cepat prosesnya.'
      }
    ],
    misconceptions: [
      'Menganggap massa berkurang saat kertas dibakar. Sebagian massa berubah menjadi gas (CO₂, uap air) yang lepas ke udara; jika gas ditampung, massa total tetap.',
      'Mengubah angka indeks rumus kimia untuk menyetarakan reaksi (misalnya H₂O menjadi H₂O₂). Yang boleh diubah hanya koefisien di depan rumus.',
      'Menganggap katalis ikut habis bereaksi. Katalis mempercepat reaksi dan diperoleh kembali di akhir reaksi.'
    ],
    tutorTip: 'Menyetarakan reaksi paling mudah dimulai dari unsur yang hanya muncul di satu zat di setiap sisi, lalu setarakan H dan O paling akhir.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Berikut ini yang bukan merupakan ciri terjadinya reaksi kimia adalah...',
      options: ['terbentuk gas', 'terbentuk endapan', 'perubahan warna', 'perubahan bentuk karena dipotong'],
      answer: 'D',
      hint: 'Memotong tidak menghasilkan zat baru.',
      solution: '**Konsep:** Reaksi kimia selalu menghasilkan zat baru. Ciri-cirinya antara lain terbentuknya gas, terbentuknya endapan, perubahan warna, perubahan suhu, dan timbulnya bau.\n\n**Analisis:** Memotong suatu benda hanya mengubah bentuk dan ukurannya, tetapi tidak membentuk zat baru. Karena itu, perubahan bentuk karena dipotong termasuk perubahan fisika, bukan ciri reaksi kimia. Sebaliknya, terbentuknya gas, terbentuknya endapan, dan perubahan warna menunjukkan bahwa telah terbentuk zat baru.\n\n**Kesimpulan:** Yang bukan merupakan ciri terjadinya reaksi kimia adalah perubahan bentuk karena dipotong.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pada persamaan reaksi $\\text{C} + \\text{O}_2 \\rightarrow \\text{CO}_2$, zat yang berperan sebagai pereaksi adalah...',
      options: ['$\\text{CO}_2$ saja', '$\\text{C}$ dan $\\text{O}_2$', '$\\text{C}$ saja', '$\\text{O}_2$ dan $\\text{CO}_2$'],
      answer: 'B',
      hint: 'Pereaksi ditulis di sebelah kiri tanda panah.',
      solution: '**Konsep:** Dalam persamaan reaksi kimia, pereaksi (reaktan) ditulis di sebelah kiri tanda panah, sedangkan hasil reaksi (produk) ditulis di sebelah kanan tanda panah.\n\n**Analisis:** Pada persamaan $\\text{C} + \\text{O}_2 \\rightarrow \\text{CO}_2$, zat yang berada di kiri panah adalah karbon ($\\text{C}$) dan oksigen ($\\text{O}_2$). Keduanya adalah zat yang bereaksi sehingga disebut pereaksi. Zat di kanan panah, yaitu $\\text{CO}_2$, merupakan hasil reaksi.\n\n**Kesimpulan:** Zat yang berperan sebagai pereaksi adalah $\\text{C}$ dan $\\text{O}_2$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Zat berikut yang akan mengubah warna kertas lakmus biru menjadi merah adalah...',
      options: ['air jeruk nipis', 'air sabun', 'larutan kapur', 'pasta gigi'],
      answer: 'A',
      hint: 'Lakmus biru menjadi merah dalam larutan asam.',
      solution: '**Konsep:** Larutan asam mampu mengubah warna kertas lakmus biru menjadi merah, sedangkan larutan basa mengubah lakmus merah menjadi biru. Larutan netral tidak mengubah warna keduanya.\n\n**Analisis:** Air jeruk nipis mengandung asam sitrat sehingga bersifat asam dan akan memerahkan lakmus biru. Sebaliknya, air sabun mengandung basa dari sabun, larutan kapur bersifat basa karena mengandung kalsium hidroksida, dan pasta gigi umumnya bersifat basa. Ketiganya akan membirukan lakmus merah, bukan memerahkan lakmus biru.\n\n**Kesimpulan:** Zat yang mengubah warna kertas lakmus biru menjadi merah adalah air jeruk nipis.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Reaksi yang melepaskan kalor ke lingkungan sehingga lingkungan terasa panas disebut reaksi...',
      options: ['endoterm', 'netralisasi', 'eksoterm', 'penguraian'],
      answer: 'C',
      hint: '"Ekso" berarti keluar.',
      solution: '**Konsep:** Reaksi eksoterm adalah reaksi yang melepaskan kalor ke lingkungan sehingga suhu lingkungan meningkat dan terasa panas. Reaksi endoterm adalah reaksi yang menyerap kalor dari lingkungan sehingga lingkungan terasa dingin.\n\n**Analisis:** Kata "ekso" berarti keluar, sehingga pada reaksi eksoterm kalor keluar dari sistem menuju lingkungan. Contohnya adalah pembakaran bahan bakar yang menghasilkan panas. Reaksi endoterm justru menyerap kalor, sedangkan netralisasi dan penguraian belum tentu melepaskan kalor ke lingkungan.\n\n**Kesimpulan:** Reaksi yang melepaskan kalor ke lingkungan sehingga lingkungan terasa panas disebut reaksi eksoterm.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Zat yang mempercepat reaksi kimia tetapi tidak ikut habis bereaksi disebut...',
      options: ['pereaksi', 'katalis', 'endapan', 'indikator'],
      answer: 'B',
      hint: 'Enzim di tubuh adalah contohnya.',
      solution: '**Konsep:** Katalis adalah zat yang mempercepat laju reaksi kimia dengan menurunkan energi aktivasi, tetapi tidak ikut habis bereaksi dan diperoleh kembali di akhir reaksi.\n\n**Analisis:** Pereaksi adalah zat yang dikonsumsi dalam reaksi, endapan adalah hasil reaksi berupa zat padat yang tidak larut, dan indikator adalah zat untuk menunjukkan sifat asam-basa atau titik akhir titrasi. Katalis tidak mengalami perubahan permanen, sehingga massanya tetap setelah reaksi selesai. Contoh katalis dalam tubuh adalah enzim.\n\n**Kesimpulan:** Zat yang mempercepat reaksi tetapi tidak ikut habis bereaksi disebut katalis.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebanyak 24 g magnesium dibakar dengan 16 g oksigen dan bereaksi tepat habis membentuk magnesium oksida. Massa magnesium oksida yang terbentuk adalah...',
      options: ['8 g', '24 g', '16 g', '40 g'],
      answer: 'D',
      hint: 'Massa sebelum reaksi = massa sesudah reaksi.',
      solution: '**Diketahui:**\n- Massa magnesium ($\\text{Mg}$) = $24\\text{ g}$\n- Massa oksigen ($\\text{O}_2$) = $16\\text{ g}$\n- Keduanya bereaksi tepat habis membentuk magnesium oksida ($\\text{MgO}$).\n\n**Ditanya:** massa magnesium oksida yang terbentuk.\n\n**Langkah Penyelesaian:**\n1. Reaksi pembakaran magnesium dapat ditulis:\n$$2\\text{Mg} + \\text{O}_2 \\rightarrow 2\\text{MgO}$$\n2. Menurut hukum kekekalan massa (hukum Lavoisier), massa zat sebelum reaksi sama dengan massa zat sesudah reaksi:\n$$m_{\\text{MgO}} = m_{\\text{Mg}} + m_{\\text{O}_2}$$\n3. Substitusi angka massa:\n$$m_{\\text{MgO}} = 24\\text{ g} + 16\\text{ g} = 40\\text{ g}$$\n\n**Kesimpulan:** Massa magnesium oksida yang terbentuk adalah $40\\text{ g}$, yaitu jumlah massa kedua pereaksi.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Agar persamaan $\\text{H}_2 + \\text{Cl}_2 \\rightarrow \\text{HCl}$ setara, koefisien HCl harus...',
      options: ['1', '3', '2', '4'],
      answer: 'C',
      hint: 'Di kiri ada 2 atom H dan 2 atom Cl.',
      solution: '**Konsep:** Persamaan reaksi dikatakan setara jika jumlah atom setiap unsur di ruas kiri sama dengan jumlah atom unsur yang sama di ruas kanan.\n\n**Analisis:** Di ruas kiri terdapat $\\text{H}_2$ dan $\\text{Cl}_2$, sehingga jumlah atom H = 2 dan atom Cl = 2. Di ruas kanan, satu molekul $\\text{HCl}$ memiliki 1 atom H dan 1 atom Cl. Agar jumlah atom H dan Cl di ruas kanan sama dengan ruas kiri, koefisien $\\text{HCl}$ harus 2:\n$$\\text{H}_2 + \\text{Cl}_2 \\rightarrow 2\\text{HCl}$$\nDengan koefisien 2, di ruas kanan terdapat 2 atom H dan 2 atom Cl.\n\n**Kesimpulan:** Koefisien HCl harus 2 agar persamaan reaksi setara.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Kompres instan dingin terasa sangat dingin ketika bahan di dalamnya dicampur. Reaksi yang terjadi adalah...',
      options: ['endoterm, karena menyerap kalor dari lingkungan', 'eksoterm, karena melepas kalor', 'pembakaran', 'netralisasi'],
      answer: 'A',
      hint: 'Terasa dingin berarti kalor diambil dari tangan kita.',
      solution: '**Konsep:** Reaksi endoterm menyerap kalor dari lingkungan sehingga lingkungan menjadi lebih dingin. Reaksi eksoterm melepaskan kalor ke lingkungan sehingga lingkungan menjadi lebih hangat.\n\n**Analisis:** Kompres instan dingin bekerja dengan mencampurkan bahan-bahan yang bereaksi sambil menyerap kalor dari sekitarnya. Ketika kompres ditempelkan pada tubuh, kalor diambil dari tangan atau kulit, sehingga kulit terasa sangat dingin. Karena kalor diserap dari lingkungan, reaksi ini bersifat endoterm, bukan pembakaran atau netralisasi yang umumnya melepaskan kalor.\n\n**Kesimpulan:** Reaksi yang terjadi adalah reaksi endoterm karena menyerap kalor dari lingkungan.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Obat maag diminum untuk mengurangi rasa perih akibat asam lambung berlebih. Obat maag bekerja dengan cara...',
      options: [
        'menambah asam lambung',
        'membunuh bakteri di lambung',
        'mengubah asam lambung menjadi gula',
        'menetralkan asam lambung karena bersifat basa'
      ],
      answer: 'D',
      hint: 'Asam dapat dinetralkan oleh basa.',
      solution: '**Konsep:** Netralisasi adalah reaksi antara asam dan basa yang menghasilkan garam dan air. Reaksi ini mengurangi sifat asam atau sifat basa dari larutan.\n\n**Analisis:** Asam lambung mengandung asam klorida ($\\text{HCl}$) yang berlebih sehingga menimbulkan rasa perih. Obat maag mengandung zat bersifat basa, misalnya magnesium hidroksida, yang bereaksi dengan asam lambung:\n$$\\text{Mg(OH)}_2 + 2\\text{HCl} \\rightarrow \\text{MgCl}_2 + 2\\text{H}_2\\text{O}$$\nReaksi ini menetralkan kelebihan asam lambung menjadi garam dan air. Obat maag tidak menambah asam, tidak membunuh bakteri, dan tidak mengubah asam menjadi gula.\n\n**Kesimpulan:** Obat maag bekerja dengan menetralkan asam lambung karena bersifat basa.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Cara yang tidak tepat untuk mencegah perkaratan pagar besi adalah...',
      options: ['mengecat pagar', 'melapisi pagar dengan seng', 'sering menyiram pagar dengan air garam', 'melumuri bagian engsel dengan oli'],
      answer: 'C',
      hint: 'Karat terbentuk karena besi bereaksi dengan oksigen dan air.',
      solution: '**Konsep:** Perkaratan besi terjadi karena besi bereaksi dengan oksigen dan air membentuk besi(III) oksida terhidrasi. Faktor yang mempercepat kontak besi dengan oksigen dan air akan mempercepat perkaratan.\n\n**Analisis:** Mengecat pagar, melapisi dengan seng, dan melumuri engsel dengan oli bertujuan melindungi besi dari kontak dengan udara dan air sehingga menghambat karat. Sebaliknya, menyiram pagar dengan air garam justru menyediakan air dan ion garam sebagai elektrolit yang mempercepat reaksi oksidasi besi. Karena itu, cara tersebut tidak tepat untuk mencegah perkaratan.\n\n**Kesimpulan:** Cara yang tidak tepat untuk mencegah perkaratan pagar besi adalah sering menyiramnya dengan air garam.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Koefisien yang tepat agar reaksi pembakaran metana $\\text{CH}_4 + a\\,\\text{O}_2 \\rightarrow \\text{CO}_2 + b\\,\\text{H}_2\\text{O}$ setara adalah...',
      options: ['$a = 1, b = 2$', '$a = 2, b = 2$', '$a = 2, b = 1$', '$a = 3, b = 2$'],
      answer: 'B',
      hint: 'Setarakan H dulu, lalu O.',
      solution: '**Diketahui:** Persamaan reaksi belum setara:\n$$\\text{CH}_4 + a\\,\\text{O}_2 \\rightarrow \\text{CO}_2 + b\\,\\text{H}_2\\text{O}$$\n\n**Ditanya:** nilai koefisien $a$ dan $b$ agar reaksi setara.\n\n**Langkah Penyelesaian:**\n1. Setarakan atom H. Di kiri terdapat 4 atom H dari $\\text{CH}_4$, sedangkan di kanan terdapat $2b$ atom H dari $b\\,\\text{H}_2\\text{O}$:\n$$4 = 2b \\Rightarrow b = 2$$\n2. Setarakan atom O. Di kiri terdapat $2a$ atom O dari $a\\,\\text{O}_2$, sedangkan di kanan terdapat 2 atom O dari $\\text{CO}_2$ ditambah $b$ atom O dari $b\\,\\text{H}_2\\text{O}$:\n$$2a = 2 + b = 2 + 2 = 4 \\Rightarrow a = 2$$\n3. Periksa atom C: di kiri 1 atom C dan di kanan 1 atom C, sehingga sudah setara. Persamaan lengkapnya:\n$$\\text{CH}_4 + 2\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\text{H}_2\\text{O}$$\n\n**Kesimpulan:** Koefisien yang tepat adalah $a = 2$ dan $b = 2$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Kertas seberat 10 g dibakar di ruang terbuka dan tersisa abu 1 g. Penjelasan yang sesuai dengan hukum kekekalan massa adalah...',
      options: [
        'hukum kekekalan massa tidak berlaku pada pembakaran',
        'sebagian massa berubah menjadi gas seperti karbon dioksida dan uap air yang lepas ke udara',
        'massa kertas musnah menjadi energi panas',
        'abu yang tersisa seharusnya bermassa 10 g'
      ],
      answer: 'B',
      hint: 'Di ruang terbuka, tidak semua hasil reaksi dapat ditimbang.',
      solution: '**Konsep:** Hukum kekekalan massa menyatakan bahwa massa zat sebelum reaksi sama dengan massa zat sesudah reaksi. Pada reaksi kimia, materi tidak musnah, tetapi dapat berubah menjadi zat lain.\n\n**Analisis:** Saat kertas dibakar di ruang terbuka, kertas bereaksi dengan oksigen menghasilkan abu, karbon dioksida, dan uap air. Massa kertas 10 g tidak hilang, melainkan sebagian besar berubah menjadi gas karbon dioksida dan uap air yang lepas ke udara sehingga tidak ikut ditimbang. Jika pembakaran dilakukan dalam wadah tertutup, massa total sistem sebelum dan sesudah reaksi tetap sama.\n\n**Kesimpulan:** Hukum kekekalan massa tetap berlaku; selisih massa tersebut berupa gas hasil pembakaran yang lepas ke udara.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Tiga gelas berisi larutan HCl yang sama banyak dan sama pekatnya, masing-masing diberi 1 g pualam: gelas P berupa bongkahan, gelas Q berupa butiran kecil, gelas R berupa serbuk. Urutan reaksi dari yang paling cepat adalah...',
      options: ['P, Q, R', 'Q, P, R', 'R, P, Q', 'R, Q, P'],
      answer: 'D',
      hint: 'Makin halus, luas permukaan makin besar.',
      solution: '**Konsep:** Laju reaksi dipengaruhi oleh luas permukaan sentuh. Semakin besar luas permukaan zat, semakin banyak tumbukan efektif antara partikel pereaksi sehingga reaksi berlangsung semakin cepat.\n\n**Analisis:** Ketiga gelas berisi $\\text{HCl}$ dengan volume dan kepekatan yang sama, serta massa pualam yang sama, yaitu 1 g. Perbedaannya hanya pada bentuk pualam. Serbuk memiliki luas permukaan paling besar, diikuti butiran kecil, lalu bongkahan yang luas permukaannya paling kecil. Oleh karena itu, reaksi paling cepat terjadi pada gelas R (serbuk), kemudian Q (butiran), dan paling lambat P (bongkahan).\n\n**Kesimpulan:** Urutan reaksi dari yang paling cepat adalah R, Q, P.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Larutan P memerahkan lakmus biru, larutan Q membirukan lakmus merah, dan larutan R tidak mengubah warna kedua lakmus. Urutan pH dari yang paling kecil adalah...',
      options: ['Q, R, P', 'P, Q, R', 'P, R, Q', 'R, P, Q'],
      answer: 'C',
      hint: 'Asam memiliki pH paling kecil, basa paling besar.',
      solution: '**Konsep:** Larutan asam memiliki pH kurang dari 7 dan memerahkan lakmus biru. Larutan basa memiliki pH lebih dari 7 dan membirukan lakmus merah. Larutan netral memiliki pH sama dengan 7 dan tidak mengubah warna kedua lakmus.\n\n**Analisis:** Larutan P memerahkan lakmus biru sehingga P bersifat asam dengan pH paling kecil (pH < 7). Larutan Q membirukan lakmus merah sehingga Q bersifat basa dengan pH paling besar (pH > 7). Larutan R tidak mengubah warna kedua lakmus sehingga R bersifat netral dengan pH = 7. Dengan demikian, urutan pH dari yang terkecil adalah P, kemudian R, lalu Q.\n\n**Kesimpulan:** Urutan pH dari yang paling kecil adalah P, R, Q.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Seorang siswa ingin membuktikan bahwa suhu memengaruhi laju reaksi tablet vitamin C dalam air. Rancangan percobaan yang paling tepat adalah...',
      options: [
        'memasukkan satu tablet utuh ke air dingin, air hangat, dan air panas dengan volume yang sama, lalu mencatat waktu sampai tablet habis bereaksi',
        'memasukkan tablet utuh ke air panas dan tablet yang digerus ke air dingin',
        'memasukkan tablet ke air dengan volume berbeda-beda',
        'memasukkan dua tablet ke air panas dan satu tablet ke air dingin'
      ],
      answer: 'A',
      hint: 'Hanya suhu yang boleh berbeda.',
      solution: '**Konsep:** Dalam percobaan laju reaksi, hanya satu variabel bebas yang boleh diubah, sedangkan variabel lain harus dijaga tetap agar pengaruhnya dapat diketahui dengan pasti. Untuk menguji pengaruh suhu, variabel yang diubah adalah suhu, sedangkan bentuk tablet, jumlah tablet, dan volume air harus sama.\n\n**Analisis:** Rancangan A menggunakan satu tablet utuh, volume air yang sama, dan hanya membedakan suhu air (dingin, hangat, panas), lalu mengukur waktu sampai tablet habis. Dengan demikian, perbedaan waktu reaksi benar-benar disebabkan oleh perbedaan suhu. Rancangan B mengubah bentuk tablet sekaligus suhu, rancangan C mengubah volume air, dan rancangan D mengubah jumlah tablet serta suhu, sehingga hasilnya tidak dapat disimpulkan dengan tepat.\n\n**Kesimpulan:** Rancangan percobaan yang paling tepat adalah A.\n\nJawaban: **A**.'
    })
  ]
});
