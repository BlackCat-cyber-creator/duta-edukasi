import { bab, soal } from '../author.js';

export default bab({
  grade: 9,
  number: 1,
  slug: 'pertumbuhan-perkembangan',
  title: 'Pertumbuhan dan Perkembangan',
  element: 'Makhluk hidup dan lingkungannya: sistem organisasi kehidupan',
  summary: {
    overview: 'Biji kacang tumbuh menjadi tanaman, ulat menjadi kupu-kupu, dan bayi tumbuh menjadi remaja. Sesuai urutan buku siswa, bab ini membahas perbedaan pertumbuhan dan perkembangan, lalu pertumbuhan dan perkembangan pada manusia (termasuk masa pubertas), hewan (metamorfosis), dan tumbuhan beserta faktor yang memengaruhinya, serta pembelahan sel yang mendasari pertumbuhan.',
    coreConcepts: [
      'Pertumbuhan dan Perkembangan: Pertumbuhan adalah bertambahnya ukuran (tinggi, massa, volume) yang tidak dapat kembali (irreversibel) dan dapat diukur (kuantitatif). Perkembangan adalah proses menuju kedewasaan atau kematangan fungsi organ (kualitatif), misalnya kemampuan berbunga atau berkembang biak.',
      'Pertumbuhan Manusia dan Pubertas: Tahapan: bayi, anak-anak, remaja, dewasa, dan lanjut usia. Masa pubertas ditandai matangnya organ reproduksi akibat hormon (testosteron pada laki-laki, estrogen dan progesteron pada perempuan). Ciri sekunder laki-laki: suara membesar, tumbuh jakun dan kumis; perempuan: payudara membesar, pinggul melebar, menstruasi. Pertumbuhan manusia dipengaruhi gizi, hormon, kesehatan, dan olahraga.',
      'Pertumbuhan dan Perkembangan Hewan: Metamorfosis sempurna melalui tahap telur → larva → pupa → imago (kupu-kupu, nyamuk, lalat). Metamorfosis tidak sempurna: telur → nimfa → imago (belalang, kecoak, capung). Katak mengalami metamorfosis dari telur → berudu (bernapas dengan insang) → katak muda → katak dewasa (bernapas dengan paru-paru dan kulit).',
      'Pertumbuhan pada Tumbuhan: Pertumbuhan primer terjadi di jaringan meristem apikal (ujung akar dan ujung batang) sehingga tumbuhan bertambah panjang. Pertumbuhan sekunder oleh kambium membuat batang bertambah besar dan membentuk lingkaran tahun pada tumbuhan dikotil. Perkecambahan epigeal: kotiledon terangkat ke atas tanah (kacang hijau); hipogeal: kotiledon tetap di dalam tanah (jagung, kacang kapri).',
      'Faktor yang Memengaruhi Pertumbuhan Tumbuhan: Faktor dalam: gen dan hormon (auksin merangsang pemanjangan sel, giberelin memacu tinggi tanaman dan pembuahan, sitokinin memacu pembelahan sel, etilen mempercepat pematangan buah, asam absisat menghambat pertumbuhan saat kekeringan). Faktor luar: air, nutrisi, suhu, kelembapan, dan cahaya. Tanaman di tempat gelap tumbuh lebih cepat tinggi tetapi pucat dan kurus (etiolasi), karena cahaya menghambat kerja auksin.',
      'Pembelahan Sel: Mitosis menghasilkan 2 sel anak yang jumlah kromosomnya sama dengan sel induk; terjadi pada sel tubuh untuk pertumbuhan dan mengganti sel rusak. Meiosis menghasilkan 4 sel anak dengan jumlah kromosom setengah sel induk; terjadi pada organ reproduksi untuk membentuk sel kelamin (gamet).'
    ],
    keyFormulas: [
      { label: 'Mitosis', formula: '1\\ \\text{sel} \\ (2n) \\to 2\\ \\text{sel} \\ (2n)' },
      { label: 'Meiosis', formula: '1\\ \\text{sel} \\ (2n) \\to 4\\ \\text{sel} \\ (n)' },
      { label: 'Metamorfosis sempurna', formula: '\\text{telur} \\to \\text{larva} \\to \\text{pupa} \\to \\text{imago}' },
      { label: 'Metamorfosis tidak sempurna', formula: '\\text{telur} \\to \\text{nimfa} \\to \\text{imago}' }
    ],
    workedExamples: [
      {
        title: 'Membandingkan mitosis dan meiosis',
        problem: 'Sel tubuh manusia memiliki 46 kromosom. Berapa kromosom pada sel hasil mitosis dan sel hasil meiosis?',
        solution: 'Mitosis menghasilkan sel dengan jumlah kromosom sama: **46**. Meiosis menghasilkan gamet dengan setengahnya: **23** kromosom. Saat sperma (23) dan sel telur (23) bersatu, zigot kembali memiliki 46 kromosom.'
      },
      {
        title: 'Percobaan cahaya pada kecambah',
        problem: 'Kecambah A ditaruh di tempat gelap dan kecambah B di tempat terang selama 7 hari. Bagaimana hasilnya dan mengapa?',
        solution: 'Kecambah A lebih tinggi tetapi pucat, kurus, dan daunnya kecil (**etiolasi**), karena auksin bekerja maksimal tanpa cahaya dan klorofil tidak terbentuk. Kecambah B lebih pendek tetapi hijau, batangnya kokoh, dan daunnya lebar.'
      },
      {
        title: 'Menentukan jenis metamorfosis',
        problem: 'Capung bertelur di air, telurnya menetas menjadi hewan muda yang bentuknya mirip capung dewasa tetapi belum bersayap. Jenis metamorfosis apa ini?',
        solution: 'Hewan muda yang mirip induknya disebut **nimfa**, tanpa tahap pupa. Jadi capung mengalami **metamorfosis tidak sempurna**.'
      }
    ],
    misconceptions: [
      'Menganggap pertumbuhan dan perkembangan sama. Pertumbuhan diukur dari ukuran; perkembangan dilihat dari kematangan fungsi.',
      'Menganggap tanaman di tempat gelap tumbuh lebih sehat karena lebih tinggi. Tanaman itu mengalami etiolasi: tinggi tetapi lemah dan pucat.',
      'Menganggap meiosis terjadi di semua sel tubuh. Meiosis hanya terjadi di organ reproduksi untuk membentuk gamet.'
    ],
    tutorTip: 'Ingat angka kunci pembelahan sel: Mitosis = 2 sel, kromosom tetap; Meiosis = 4 sel, kromosom setengah. "MIToSIS untuk tubuh, MEIosis untuk keturunan."'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Pertumbuhan pada makhluk hidup memiliki ciri...',
      options: ['dapat kembali ke ukuran semula', 'tidak dapat diukur', 'bertambahnya ukuran yang tidak dapat kembali', 'hanya terjadi pada hewan'],
      answer: 'C',
      hint: 'Pertumbuhan bersifat kuantitatif dan irreversibel.',
      solution: '**Konsep:** Pertumbuhan adalah proses bertambahnya ukuran dan jumlah sel pada makhluk hidup yang bersifat kuantitatif (dapat diukur) dan irreversibel (tidak dapat kembali ke ukuran semula).\n\n**Analisis:** Karena bersifat irreversibel, jaringan yang sudah tumbuh tidak dapat menyusut kembali seperti semula. Pertumbuhan dapat diukur, misalnya melalui pertambahan tinggi dan berat, serta terjadi pada hewan, tumbuhan, dan manusia. Dengan demikian, ciri pertumbuhan yang tepat adalah bertambahnya ukuran yang tidak dapat kembali.\n\n**Kesimpulan:** Pertumbuhan bersifat kuantitatif dan tidak dapat kembali, sehingga pernyataan yang benar adalah bertambahnya ukuran yang tidak dapat kembali.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Jaringan yang menyebabkan ujung batang dan ujung akar tumbuhan bertambah panjang adalah...',
      options: ['meristem apikal', 'kambium', 'epidermis', 'xilem'],
      answer: 'A',
      hint: '"Apikal" berarti ujung.',
      solution: '**Konsep:** Meristem adalah jaringan muda yang sel-selnya aktif membelah. Meristem apikal terletak di ujung batang dan ujung akar.\n\n**Analisis:** Aktivitas pembelahan meristem apikal mendorong ujung batang ke atas dan ujung akar ke bawah sehingga tumbuhan bertambah panjang. Peristiwa ini disebut pertumbuhan primer. Kambium terletak di antara xilem dan floem serta berperan dalam pertumbuhan sekunder (batang membesar ke samping), sedangkan epidermis dan xilem adalah jaringan dewasa yang tidak menyebabkan pertumbuhan panjang.\n\n**Kesimpulan:** Jaringan yang menyebabkan ujung batang dan ujung akar bertambah panjang adalah meristem apikal.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Urutan metamorfosis sempurna pada kupu-kupu adalah...',
      options: ['telur → nimfa → imago', 'telur → pupa → larva → imago', 'telur → imago → larva → pupa', 'telur → larva → pupa → imago'],
      answer: 'D',
      hint: 'Ulat adalah larva, kepompong adalah pupa.',
      solution: '**Konsep:** Metamorfosis sempurna memiliki empat tahap, yaitu telur, larva, pupa, dan imago. Pada kupu-kupu, larva berupa ulat dan pupa berupa kepompong.\n\n**Analisis:** Telur menetas menjadi larva (ulat) yang aktif makan dan tumbuh. Setelah cukup besar, larva berubah menjadi pupa (kepompong) yang tidak bergerak, lalu dari pupa keluar imago (kupu-kupu dewasa). Urutan ini tidak memiliki tahap nimfa; nimfa merupakan ciri metamorfosis tidak sempurna, misalnya pada belalang.\n\n**Kesimpulan:** Urutan metamorfosis sempurna kupu-kupu adalah telur, larva, pupa, lalu imago.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pembelahan sel yang menghasilkan sel kelamin (gamet) disebut...',
      options: ['mitosis', 'meiosis', 'fotosintesis', 'respirasi'],
      answer: 'B',
      hint: 'Pembelahan ini menghasilkan 4 sel dengan kromosom setengahnya.',
      solution: '**Konsep:** Pembelahan sel untuk reproduksi dibedakan menjadi mitosis dan meiosis. Meiosis terjadi pada organ reproduksi untuk membentuk sel kelamin (gamet).\n\n**Analisis:** Meiosis berlangsung dalam dua kali pembelahan dan menghasilkan empat sel anak dengan jumlah kromosom setengah dari sel induk (haploid). Sifat ini penting agar saat fertilisasi jumlah kromosom anak kembali normal. Mitosis menghasilkan dua sel anak dengan kromosom sama dengan induk dan berfungsi untuk pertumbuhan serta perbaikan jaringan, bukan untuk membentuk gamet.\n\n**Kesimpulan:** Pembelahan sel yang menghasilkan sel kelamin disebut meiosis.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Hormon tumbuhan yang berperan mempercepat pematangan buah adalah...',
      options: ['auksin', 'sitokinin', 'etilen', 'giberelin'],
      answer: 'C',
      hint: 'Pisang matang lebih cepat jika diperam bersama buah yang sudah matang.',
      solution: '**Konsep:** Hormon tumbuhan (fitohormon) mengatur pertumbuhan dan perkembangan. Setiap hormon memiliki fungsi utama yang berbeda.\n\n**Analisis:** Etilen adalah hormon berbentuk gas yang merangsang pematangan buah. Produksi etilen meningkat saat buah mulai matang, dan etilen dari buah matang dapat mempercepat pematangan buah lain di sekitarnya. Auksin berperan dalam pemanjangan sel dan dominansi apikal, sitokinin mendorong pembelahan sel, sedangkan giberelin membantu perkecambahan dan pemanjangan batang.\n\n**Kesimpulan:** Hormon yang mempercepat pematangan buah adalah etilen.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Tanaman kacang hijau yang diletakkan di tempat gelap tumbuh lebih tinggi daripada yang di tempat terang, tetapi batangnya kurus dan daunnya pucat. Peristiwa ini disebut...',
      options: ['etiolasi', 'fotosintesis', 'dormansi', 'gutasi'],
      answer: 'A',
      hint: 'Di tempat gelap, auksin bekerja maksimal.',
      solution: '**Konsep:** Etiolasi adalah pertumbuhan tanaman yang sangat cepat dalam gelap, tetapi batangnya kurus, lemah, dan daunnya pucat kekuningan karena kekurangan cahaya.\n\n**Analisis:** Dalam keadaan gelap, auksin bekerja maksimal sehingga pemanjangan sel batang berlangsung cepat. Akibatnya tanaman kacang hijau tumbuh lebih tinggi daripada yang terkena cahaya. Namun, karena tidak ada cahaya, pembentukan klorofil dan fotosintesis terhambat, sehingga batang tampak kurus dan daun pucat. Fotosintesis adalah proses pembentukan makanan, dormansi adalah masa istirahat, dan gutasi adalah pengeluaran air dalam bentuk tetesan.\n\n**Kesimpulan:** Peristiwa pertumbuhan tinggi, kurus, dan pucat di tempat gelap disebut etiolasi.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sel kulit manusia memiliki 46 kromosom. Jumlah kromosom pada setiap sel hasil pembelahan mitosis sel kulit tersebut adalah...',
      options: ['23', '92', '12', '46'],
      answer: 'D',
      hint: 'Mitosis mempertahankan jumlah kromosom.',
      solution: '**Diketahui:** Sel kulit manusia memiliki jumlah kromosom diploid $2n = 46$. Pembelahan yang terjadi adalah mitosis.\n\n**Ditanya:** Jumlah kromosom pada setiap sel hasil pembelahan mitosis.\n\n**Langkah Penyelesaian:**\n1. Mitosis adalah pembelahan yang berfungsi untuk pertumbuhan dan perbaikan jaringan. Sebelum membelah, sel menggandakan kromosomnya sehingga setiap sel anak memperoleh satu salinan lengkap.\n2. Pada mitosis, jumlah kromosom sel anak sama dengan jumlah kromosom sel induk (diploid):\n$$2n_{\\text{anak}} = 2n_{\\text{induk}} = 46$$\n\n**Kesimpulan:** Setiap sel hasil mitosis sel kulit tersebut memiliki 46 kromosom, sama dengan sel induknya.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Pada perkecambahan kacang hijau, kotiledon (keping biji) terangkat ke atas permukaan tanah. Tipe perkecambahan ini disebut...',
      options: ['hipogeal', 'epigeal', 'vegetatif', 'generatif'],
      answer: 'B',
      hint: '"Epi" berarti di atas.',
      solution: '**Konsep:** Berdasarkan posisi kotiledon saat berkecambah, perkecambahan dibedakan menjadi epigeal dan hipogeal.\n\n**Analisis:** Pada perkecambahan epigeal, hipokotil memanjang sehingga kotiledon atau keping biji terangkat ke atas permukaan tanah, seperti pada kacang hijau. Sebaliknya, pada perkecambahan hipogeal, hipokotil tidak memanjang dan kotiledon tetap berada di dalam tanah, seperti pada kacang kapri. Istilah vegetatif dan generatif berkaitan dengan cara reproduksi, bukan tipe perkecambahan.\n\n**Kesimpulan:** Karena kotiledon terangkat ke atas permukaan tanah, tipe perkecambahannya adalah epigeal.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Berikut yang merupakan ciri pubertas pada remaja laki-laki adalah...',
      options: ['pinggul melebar', 'mulai menstruasi', 'suara membesar dan tumbuh jakun', 'payudara membesar'],
      answer: 'C',
      hint: 'Dipengaruhi hormon testosteron.',
      solution: '**Konsep:** Pubertas adalah masa ketika organ reproduksi dan ciri kelamin sekunder mulai berkembang. Pada laki-laki, pubertas dipengaruhi hormon testosteron yang dihasilkan testis.\n\n**Analisis:** Testosteron merangsang pertumbuhan ciri kelamin sekunder laki-laki, antara lain tumbuhnya jakun, pembesaran pita suara yang membuat suara membesar, tumbuhnya kumis dan rambut di sekitar alat kelamin, serta perkembangan otot. Sebaliknya, pinggul melebar, menstruasi, dan payudara membesar merupakan ciri pubertas pada perempuan yang dipengaruhi hormon estrogen dan progesteron.\n\n**Kesimpulan:** Ciri pubertas pada remaja laki-laki adalah suara membesar dan tumbuh jakun.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Hewan berikut yang mengalami metamorfosis tidak sempurna adalah...',
      options: ['nyamuk', 'kupu-kupu', 'lalat', 'belalang'],
      answer: 'D',
      hint: 'Metamorfosis tidak sempurna tidak memiliki tahap pupa.',
      solution: '**Konsep:** Metamorfosis tidak sempurna hanya melalui tiga tahap, yaitu telur, nimfa, dan imago, tanpa tahap pupa. Nimfa memiliki bentuk mirip imago tetapi berukuran lebih kecil dan belum memiliki organ reproduksi matang.\n\n**Analisis:** Belalang menetas dari telur menjadi nimfa (belalang muda), lalu mengalami beberapa kali pergantian kulit hingga menjadi belalang dewasa (imago). Tidak ada tahap kepompong atau pupa. Sebaliknya, nyamuk, kupu-kupu, dan lalat mengalami metamorfosis sempurna melalui tahap larva dan pupa sebelum menjadi imago.\n\n**Kesimpulan:** Hewan yang mengalami metamorfosis tidak sempurna adalah belalang.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sel kelamin seekor hewan (hasil meiosis) memiliki 12 kromosom. Jumlah kromosom pada sel tubuh hewan tersebut adalah...',
      options: ['6', '24', '12', '48'],
      answer: 'B',
      hint: 'Gamet memiliki setengah jumlah kromosom sel tubuh.',
      solution: '**Diketahui:** Sel kelamin (gamet) hewan memiliki jumlah kromosom $n = 12$ karena dihasilkan melalui meiosis.\n\n**Ditanya:** Jumlah kromosom pada sel tubuh hewan tersebut.\n\n**Langkah Penyelesaian:**\n1. Meiosis menghasilkan gamet yang bersifat haploid, yaitu memiliki setengah jumlah kromosom sel tubuh.\n2. Sel tubuh (sel somatik) bersifat diploid sehingga jumlah kromosomnya dua kali jumlah kromosom gamet:\n$$2n = 2 \\times n = 2 \\times 12 = 24$$\n\n**Kesimpulan:** Sel tubuh hewan tersebut memiliki 24 kromosom, sedangkan gametnya 12 kromosom.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Pada potongan melintang batang pohon jati terlihat 25 lingkaran tahun. Lingkaran tahun ini terbentuk karena aktivitas...',
      options: [
        'meristem apikal yang membuat batang bertambah panjang',
        'kambium yang aktivitasnya berbeda pada musim hujan dan musim kemarau',
        'xilem yang mengangkut air',
        'daun yang berfotosintesis'
      ],
      answer: 'B',
      hint: 'Lingkaran tahun berkaitan dengan pertumbuhan sekunder.',
      solution: '**Konsep:** Lingkaran tahun pada batang pohon merupakan tanda pertumbuhan sekunder yang disebabkan aktivitas kambium.\n\n**Analisis:** Kambium membentuk xilem ke arah dalam dan floem ke arah luar. Aktivitas kambium dipengaruhi musim: pada musim hujan, sel-sel xilem yang dibentuk berukuran besar dan renggang; pada musim kemarau, sel-selnya kecil dan rapat. Perbedaan susunan sel tiap tahun inilah yang membentuk pola lingkaran tahun. Meristem apikal hanya memanjangkan batang, xilem mengangkut air, dan daun tempat fotosintesis, sehingga tidak membentuk lingkaran tahun.\n\n**Kesimpulan:** Lingkaran tahun terbentuk karena aktivitas kambium yang berbeda pada musim hujan dan musim kemarau.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Kecambah yang ditaruh di dekat jendela tumbuh membengkok ke arah datangnya cahaya. Penjelasan yang tepat adalah...',
      options: [
        'auksin berpindah ke sisi yang gelap sehingga sel di sisi gelap memanjang lebih cepat',
        'auksin berpindah ke sisi terang sehingga sisi terang tumbuh lebih cepat',
        'sel di sisi terang mati karena panas',
        'kecambah tertarik oleh gravitasi jendela'
      ],
      answer: 'A',
      hint: 'Batang membengkok ke arah sisi yang tumbuh lebih lambat.',
      solution: '**Konsep:** Fototropisme adalah gerak tumbuhan akibat rangsang cahaya. Pada batang, geraknya bersifat positif, yaitu membengkok ke arah datangnya cahaya.\n\n**Analisis:** Cahaya menyebabkan hormon auksin terurai atau berpindah menjauhi sisi yang terkena cahaya, sehingga auksin menumpuk di sisi yang gelap. Auksin mendorong pemanjangan sel, sehingga sel-sel di sisi gelap memanjang lebih cepat daripada sel di sisi terang. Akibatnya batang membengkok ke arah sisi yang lebih lambat tumbuh, yaitu ke arah cahaya. Pilihan lain tidak sesuai dengan mekanisme hormon pada tumbuhan.\n\n**Kesimpulan:** Kecambah membengkok ke arah cahaya karena auksin berpindah ke sisi gelap sehingga sel di sisi gelap memanjang lebih cepat.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Dua kelompok anak kembar identik dibesarkan di lingkungan berbeda. Anak yang mendapat gizi seimbang tumbuh lebih tinggi daripada saudaranya yang kekurangan gizi. Kesimpulan yang paling tepat adalah...',
      options: [
        'pertumbuhan hanya ditentukan oleh gen',
        'gizi tidak berpengaruh pada pertumbuhan',
        'selain gen, faktor luar seperti gizi sangat memengaruhi pertumbuhan',
        'anak kembar identik memiliki gen yang berbeda'
      ],
      answer: 'C',
      hint: 'Gen mereka sama; yang berbeda adalah lingkungan.',
      solution: '**Konsep:** Pertumbuhan dan perkembangan dipengaruhi oleh faktor internal (gen dan hormon) serta faktor eksternal (gizi, cahaya, air, dan suhu).\n\n**Analisis:** Anak kembar identik berasal dari satu zigot sehingga susunan gennya sama. Perbedaan tinggi badan antara keduanya tidak mungkin disebabkan perbedaan gen. Anak yang mendapat gizi seimbang memperoleh bahan baku dan energi yang cukup untuk pertumbuhan sel dan jaringan, sedangkan anak yang kekurangan gizi pertumbuhannya terhambat. Hal ini menunjukkan bahwa lingkungan, khususnya gizi, berperan penting.\n\n**Kesimpulan:** Selain gen, faktor luar seperti gizi sangat memengaruhi pertumbuhan.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Berudu bernapas dengan insang, sedangkan katak dewasa bernapas dengan paru-paru dan kulit. Perubahan alat pernapasan ini menunjukkan bahwa metamorfosis katak...',
      options: [
        'hanya berupa pertambahan ukuran tubuh',
        'disertai perubahan bentuk dan fungsi organ yang menyesuaikan diri dengan tempat hidup di air lalu di darat',
        'terjadi karena katak kekurangan makanan',
        'membuat katak tidak dapat hidup di air'
      ],
      answer: 'B',
      hint: 'Berudu hidup di air, katak dewasa dapat hidup di darat.',
      solution: '**Konsep:** Metamorfosis adalah perubahan bentuk dan fungsi organ tubuh secara bertahap dari telur hingga dewasa. Pada katak, metamorfosis disertai perubahan habitat dari air ke darat.\n\n**Analisis:** Berudu hidup di air dan bernapas dengan insang. Ketika menjadi katak dewasa, insang lenyap dan diganti paru-paru serta kulit yang dapat membantu pertukaran gas, sehingga katak dapat hidup di darat. Perubahan alat pernapasan ini menunjukkan bahwa metamorfosis tidak sekadar pertambahan ukuran, melainkan juga perubahan bentuk dan fungsi organ yang menyesuaikan diri dengan lingkungan hidupnya.\n\n**Kesimpulan:** Metamorfosis katak disertai perubahan bentuk dan fungsi organ yang menyesuaikan diri dengan tempat hidup di air lalu di darat.\n\nJawaban: **B**.'
    })
  ]
});
