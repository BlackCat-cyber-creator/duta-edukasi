import { bab, soal } from '../author.js';

export default bab({
  grade: 8,
  number: 5,
  slug: 'unsur-senyawa-campuran',
  title: 'Unsur, Senyawa, dan Campuran',
  element: 'Zat dan sifatnya: klasifikasi materi (unsur, senyawa, campuran)',
  summary: {
    overview: 'Air, garam, udara, dan sirup adalah materi yang tersusun dengan cara berbeda. Bab ini membahas pengelompokan materi menjadi unsur, senyawa, dan campuran: unsur logam–nonlogam–metaloid, atom dan tabel periodik, molekul dan rumus kimia, jenis-jenis campuran, serta teknik pemisahan campuran. Asam dan basa dibahas di IPA Kelas 9 Bab 5.',
    coreConcepts: [
      'Unsur: Unsur adalah zat tunggal yang tidak dapat diuraikan lagi menjadi zat lain dengan reaksi kimia biasa. Unsur dikelompokkan menjadi logam (mengilap, menghantarkan listrik dan panas, contoh besi Fe, tembaga Cu, emas Au), nonlogam (contoh oksigen O, karbon C, belerang S), dan metaloid (sifat di antara keduanya, contoh silikon Si). Lambang unsur ditulis dengan satu huruf kapital atau huruf kapital diikuti huruf kecil, misalnya Na (natrium) dan Cl (klorin).',
      'Atom dan Tabel Periodik: Unsur tersusun atas partikel sangat kecil yang disebut atom. Atom terdiri atas inti atom (berisi proton yang bermuatan positif dan neutron yang tidak bermuatan) yang dikelilingi elektron bermuatan negatif. Jumlah proton (nomor atom) menentukan jenis unsur. Unsur disusun dalam tabel periodik berdasarkan kenaikan nomor atom: baris mendatar disebut periode dan kolom tegak disebut golongan; unsur dalam satu golongan memiliki sifat kimia yang mirip. Logam berada di bagian kiri dan tengah, nonlogam di kanan atas, dan metaloid di perbatasannya.',
      'Senyawa dan Rumus Kimia: Senyawa terbentuk dari dua unsur atau lebih yang bergabung secara kimia dengan perbandingan tetap, dan sifatnya berbeda dari unsur penyusunnya. Contoh: air (H₂O) tersusun atas 2 atom hidrogen dan 1 atom oksigen; garam dapur (NaCl) dari natrium dan klorin; karbon dioksida (CO₂). Senyawa hanya dapat diuraikan dengan reaksi kimia.',
      'Molekul Unsur dan Molekul Senyawa: Molekul adalah gabungan dua atom atau lebih yang terikat secara kimia. Molekul unsur tersusun atas atom-atom sejenis, misalnya O₂ (oksigen) dan N₂ (nitrogen). Molekul senyawa tersusun atas atom-atom yang berbeda jenis, misalnya H₂O dan CO₂. Unsur penting dalam tubuh antara lain kalsium (tulang dan gigi), besi (hemoglobin darah), dan iodin (hormon tiroid).',
      'Campuran: Campuran terbentuk dari dua zat atau lebih yang bercampur tanpa reaksi kimia, perbandingannya tidak tetap, dan sifat zat penyusunnya masih tampak. Campuran homogen (larutan) tampak seragam, contoh air gula dan udara. Campuran heterogen tidak seragam, contoh air kopi tubruk, pasir dan air. Koloid adalah campuran di antara keduanya, contoh susu dan santan; suspensi mudah mengendap, contoh air sungai keruh.',
      'Pemisahan Campuran: Filtrasi (penyaringan) memisahkan padatan tak larut dari cairan berdasarkan ukuran partikel. Evaporasi (penguapan) mengambil zat terlarut padat, contoh garam dari air laut. Distilasi (penyulingan) memisahkan cairan berdasarkan perbedaan titik didih, contoh minyak atsiri dan air murni. Kromatografi memisahkan berdasarkan perbedaan kecepatan merambat, contoh komponen warna tinta. Sublimasi untuk zat yang dapat menyublim (kapur barus). Dekantasi menuangkan cairan di atas endapan, sentrifugasi memakai putaran cepat.'
    ],
    keyFormulas: [
      { label: 'Contoh rumus kimia', formula: '\\text{H}_2\\text{O},\\ \\text{NaCl},\\ \\text{CO}_2,\\ \\text{C}_6\\text{H}_{12}\\text{O}_6' },
      { label: 'Partikel penyusun atom', formula: '\\text{proton}\\,(+) \\quad \\text{neutron}\\,(0) \\quad \\text{elektron}\\,(-)' },
      { label: 'Molekul unsur & senyawa', formula: '\\text{O}_2,\\ \\text{N}_2\\ (\\text{unsur}) \\qquad \\text{H}_2\\text{O},\\ \\text{CO}_2\\ (\\text{senyawa})' }
    ],
    workedExamples: [
      {
        title: 'Menghitung atom dalam rumus kimia',
        problem: 'Berapa jumlah atom setiap unsur dalam satu molekul glukosa, C₆H₁₂O₆?',
        solution: 'Karbon (C) = 6 atom, hidrogen (H) = 12 atom, oksigen (O) = 6 atom. Total = **24 atom**.'
      },
      {
        title: 'Memilih cara pemisahan',
        problem: 'Bagaimana memperoleh garam dari air laut dan air murni dari air sumur yang keruh?',
        solution: 'Garam dari air laut: **evaporasi** (air diuapkan, garam tertinggal). Air murni dari air keruh: saring dulu (**filtrasi**), lalu **distilasi** untuk memisahkan air dari zat terlarut.'
      },
      {
        title: 'Membaca tabel periodik',
        problem: 'Natrium (Na) dan kalium (K) berada dalam golongan yang sama pada tabel periodik. Apa yang dapat disimpulkan tentang sifat keduanya?',
        solution: 'Unsur dalam satu golongan memiliki **sifat kimia yang mirip**. Natrium dan kalium sama-sama logam yang lunak dan sangat reaktif, misalnya bereaksi hebat dengan air.'
      }
    ],
    misconceptions: [
      'Menganggap air adalah unsur karena sangat umum. Air adalah senyawa (H₂O) yang dapat diuraikan menjadi hidrogen dan oksigen dengan elektrolisis.',
      'Menganggap udara adalah senyawa. Udara adalah campuran homogen berbagai gas (nitrogen, oksigen, argon, karbon dioksida) dengan perbandingan tidak tetap.',
      'Menganggap molekul selalu berupa senyawa. Gas oksigen (O₂) adalah molekul, tetapi tetap unsur karena atom penyusunnya sejenis.'
    ],
    tutorTip: 'Tanyakan dua hal: "Berapa jenis atomnya?" dan "Terikat secara kimia atau hanya dicampur?". Satu jenis atom = unsur; beberapa jenis atom terikat kimia = senyawa; dicampur tanpa reaksi = campuran.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Kelompok berikut yang semuanya termasuk unsur adalah...',
      options: ['air, garam, gula', 'besi, emas, oksigen', 'udara, tanah, air laut', 'cuka, sirup, susu'],
      answer: 'B',
      hint: 'Unsur memiliki lambang tunggal dalam tabel periodik.',
      solution: '**Konsep:** Unsur adalah zat tunggal yang tidak dapat diuraikan lagi menjadi zat yang lebih sederhana dengan reaksi kimia biasa. Unsur dilambangkan dengan lambang unsur dalam tabel periodik.\n\n**Analisis:** Besi (Fe), emas (Au), dan oksigen (O) masing-masing merupakan zat tunggal berupa unsur, sehingga kelompok tersebut semuanya unsur. Air (H₂O), garam (NaCl), dan gula adalah senyawa karena dapat diuraikan menjadi unsur-unsurnya. Udara, tanah, dan air laut tersusun atas beberapa zat yang bercampur sehingga merupakan campuran. Cuka, sirup, dan susu juga merupakan campuran atau larutan, bukan unsur.\n\n**Kesimpulan:** Kelompok yang semuanya termasuk unsur adalah besi, emas, dan oksigen.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Lambang unsur natrium adalah...',
      options: ['N', 'Ni', 'Na', 'Nt'],
      answer: 'C',
      hint: 'Lambangnya berasal dari bahasa Latin natrium.',
      solution: '**Konsep:** Setiap unsur memiliki lambang kimia berupa satu atau dua huruf. Huruf pertama ditulis dengan huruf kapital dan huruf kedua (jika ada) ditulis dengan huruf kecil.\n\n**Analisis:** Natrium merupakan unsur logam yang dalam bahasa Latin disebut natrium, sehingga lambangnya adalah Na. Lambang N adalah nitrogen, Ni adalah nikel, sedangkan Nt bukan lambang unsur yang dikenal. Beberapa lambang unsur memang berasal dari nama Latin, seperti natrium (Na), kalium (K), dan ferrum (Fe).\n\n**Kesimpulan:** Lambang unsur natrium adalah Na.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Larutan gula dalam air termasuk...',
      options: ['campuran homogen', 'unsur', 'senyawa', 'campuran heterogen'],
      answer: 'A',
      hint: 'Gula larut sempurna dan tidak terlihat lagi.',
      solution: '**Konsep:** Campuran homogen adalah campuran yang komponen-komponennya tersebar merata dan tidak dapat dibedakan lagi batas antarkomponennya. Campuran heterogen adalah campuran yang komponennya masih dapat dibedakan.\n\n**Analisis:** Ketika gula dilarutkan dalam air, gula larut merata ke seluruh bagian air sehingga larutan tampak jernih dan seragam. Karena itu larutan gula termasuk campuran homogen. Larutan gula bukan unsur karena terdiri atas air dan gula, bukan pula senyawa karena gula dan air masih dapat dipisahkan kembali secara fisika, misalnya dengan penguapan air. Campuran heterogen memiliki bagian-bagian yang masih terlihat berbeda, seperti campuran air dan pasir.\n\n**Kesimpulan:** Larutan gula dalam air termasuk campuran homogen.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Partikel penyusun atom yang bermuatan listrik negatif adalah...',
      options: ['proton', 'neutron', 'inti atom', 'elektron'],
      answer: 'D',
      hint: 'Partikel ini bergerak mengelilingi inti atom.',
      solution: '**Konsep:** Atom tersusun atas inti atom dan elektron. Inti atom terdiri atas proton yang bermuatan positif dan neutron yang tidak bermuatan, sedangkan elektron bermuatan negatif bergerak mengelilingi inti.\n\n**Analisis:** Partikel penyusun atom yang bermuatan listrik negatif adalah elektron. Elektron berada di luar inti atom dan mengelilingi inti pada tingkat-tingkat energi tertentu. Proton bermuatan positif dan berada di inti atom, neutron tidak bermuatan dan juga berada di inti atom, sedangkan inti atom merupakan bagian pusat atom yang bermuatan positif karena berisi proton dan neutron, bukan partikel tunggal.\n\n**Kesimpulan:** Partikel bermuatan negatif penyusun atom adalah elektron.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Metode pemisahan yang tepat untuk memisahkan pasir dari air adalah...',
      options: ['distilasi', 'penyaringan (filtrasi)', 'kromatografi', 'sublimasi'],
      answer: 'B',
      hint: 'Pasir tidak larut dan partikelnya besar.',
      solution: '**Konsep:** Pemisahan campuran dapat dilakukan berdasarkan perbedaan sifat fisik, seperti ukuran partikel, kelarutan, titik didih, atau kemampuan menyublim.\n\n**Analisis:** Pasir tidak larut dalam air, ukuran partikelnya lebih besar daripada molekul air, dan tidak dapat melewati pori-pori kertas saring. Oleh karena itu campuran pasir dan air dipisahkan dengan penyaringan (filtrasi): pasir tertinggal sebagai residu di kertas saring dan air lolos sebagai filtrat. Distilasi memanfaatkan perbedaan titik didih, kromatografi memisahkan zat warna berdasarkan perbedaan daya serap, dan sublimasi memanfaatkan perubahan padat menjadi gas; ketiganya tidak cocok untuk memisahkan pasir dari air.\n\n**Kesimpulan:** Metode pemisahan yang tepat untuk memisahkan pasir dari air adalah penyaringan (filtrasi).\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Rumus kimia asam sulfat adalah H₂SO₄. Jumlah atom dalam satu molekul asam sulfat adalah...',
      options: ['3', '4', '6', '7'],
      answer: 'D',
      hint: 'Jumlahkan angka indeks; tanpa angka berarti 1.',
      solution: '**Diketahui:** Rumus kimia asam sulfat adalah $\\text{H}_2\\text{SO}_4$.\n\n**Ditanya:** Jumlah atom dalam satu molekul asam sulfat.\n\n**Langkah Penyelesaian:**\n1. Angka indeks pada rumus kimia menunjukkan jumlah atom unsur tersebut. Jika tidak ada angka indeks, jumlah atomnya 1.\n2. Hitung jumlah atom tiap unsur:\n   - Atom H (hidrogen): 2\n   - Atom S (sulfur): 1\n   - Atom O (oksigen): 4\n3. Jumlahkan seluruh atom:\n$$2 + 1 + 4 = 7\\text{ atom}$$\n\n**Kesimpulan:** Jumlah atom dalam satu molekul $\\text{H}_2\\text{SO}_4$ adalah 7 atom.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Air laut diuapkan di tambak garam sehingga tertinggal kristal garam. Metode pemisahan ini disebut...',
      options: ['evaporasi', 'distilasi', 'filtrasi', 'dekantasi'],
      answer: 'A',
      hint: 'Cairannya diuapkan dan dibiarkan hilang.',
      solution: '**Konsep:** Evaporasi adalah pemisahan campuran dengan cara menguapkan zat pelarut tanpa mengembunkannya kembali. Zat terlarut yang tidak menguap akan tertinggal sebagai padatan.\n\n**Analisis:** Di tambak garam, air laut dipanaskan oleh sinar matahari sehingga air menguap ke udara dan tertinggal kristal garam di dasar tambak. Proses ini merupakan evaporasi (penguapan). Pada distilasi, uap pelarut didinginkan dan diembunkan sehingga ditampung kembali sebagai cairan murni; pada filtrasi dipisahkan berdasarkan ukuran partikel; pada dekantasi cairan dituangkan hati-hati untuk dipisahkan dari endapan. Ketiganya berbeda dari proses di tambak garam.\n\n**Kesimpulan:** Metode pemisahan yang dimaksud adalah evaporasi.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Ciri yang membedakan senyawa dari campuran adalah...',
      options: [
        'senyawa dapat dipisahkan dengan penyaringan',
        'senyawa tersusun atas zat-zat dengan perbandingan tetap dan sifatnya berbeda dari unsur penyusunnya',
        'senyawa selalu berwujud cair',
        'sifat zat penyusun senyawa masih tampak'
      ],
      answer: 'B',
      hint: 'Bandingkan air (senyawa) dengan air gula (campuran).',
      solution: '**Konsep:** Senyawa adalah zat tunggal yang tersusun atas dua atau lebih unsur dengan perbandingan massa tetap dan dapat diuraikan secara kimia. Campuran tersusun atas dua atau lebih zat dengan perbandingan tidak tetap dan dapat dipisahkan secara fisik.\n\n**Analisis:** Ciri utama senyawa adalah perbandingan penyusunnya selalu tetap dan sifat senyawa berbeda dari sifat unsur-unsur penyusunnya. Contohnya air selalu tersusun atas hidrogen dan oksigen dengan perbandingan tetap, dan sifat air berbeda dari gas hidrogen maupun gas oksigen. Senyawa tidak dapat dipisahkan dengan penyaringan karena penyusunnya terikat secara kimia, tidak selalu berwujud cair (ada yang padat dan gas), dan sifat zat penyusunnya tidak lagi tampak. Pada campuran, sifat zat penyusun masih dapat dikenali dan pemisahannya cukup secara fisika.\n\n**Kesimpulan:** Ciri yang membedakan senyawa dari campuran adalah perbandingan penyusunnya tetap dan sifatnya berbeda dari unsur penyusunnya.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Untuk mengetahui komponen warna penyusun tinta hitam spidol, metode yang paling tepat adalah...',
      options: ['sublimasi', 'evaporasi', 'kromatografi', 'sentrifugasi'],
      answer: 'C',
      hint: 'Tiap warna merambat dengan kecepatan berbeda pada kertas.',
      solution: '**Konsep:** Kromatografi adalah metode pemisahan campuran berdasarkan perbedaan kecepatan merambat atau daya serap komponen-komponen terhadap medium pemisah, seperti kertas kromatografi.\n\n**Analisis:** Tinta hitam spidol merupakan campuran beberapa zat warna. Ketika ditotolkan pada kertas kromatografi dan kertas dicelupkan sebagian ke dalam pelarut, pelarut merambat naik dan membawa komponen warna dengan kecepatan berbeda. Zat warna yang berbeda akan membentuk bercak-bercak warna pada ketinggian berbeda sehingga komponen warna tinta dapat diketahui. Sublimasi memisahkan padatan yang menyublim, evaporasi menguapkan pelarut, dan sentrifugasi memisahkan padatan tersuspensi berdasarkan massa jenis; semuanya tidak tepat untuk menganalisis komponen warna tinta.\n\n**Kesimpulan:** Metode yang paling tepat untuk mengetahui komponen warna tinta hitam adalah kromatografi.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Pada tabel periodik, unsur-unsur yang terletak dalam satu kolom tegak (golongan) memiliki...',
      options: ['nomor atom yang sama', 'sifat kimia yang mirip', 'massa yang sama', 'wujud yang selalu gas'],
      answer: 'B',
      hint: 'Kolom tegak disebut golongan, baris mendatar disebut periode.',
      solution: '**Konsep:** Tabel periodik disusun dalam kolom tegak yang disebut golongan dan baris mendatar yang disebut periode. Unsur dalam satu golongan memiliki jumlah elektron valensi yang sama sehingga sifat kimianya mirip.\n\n**Analisis:** Unsur-unsur satu golongan memiliki sifat kimia yang mirip karena elektron valensinya sama. Contohnya natrium (Na) dan kalium (K) berada di golongan yang sama dan sama-sama logam alkali yang sangat reaktif terhadap air. Nomor atom unsur dalam satu golongan justru berbeda dan bertambah dari atas ke bawah, massa atom juga berbeda, dan wujud zat dapat berubah mengikuti suhu atau jenis unsurnya, sehingga ketiganya tidak menjadi ciri satu golongan.\n\n**Kesimpulan:** Unsur dalam satu golongan memiliki sifat kimia yang mirip.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Minyak kayu putih diperoleh dari daun kayu putih yang direbus; uapnya didinginkan lalu ditampung. Metode ini dipilih karena...',
      options: [
        'minyak dan air memiliki ukuran partikel yang berbeda',
        'minyak dapat menyublim',
        'komponen penyusunnya memiliki titik didih yang berbeda sehingga dapat dipisahkan dengan distilasi',
        'minyak lebih berat daripada air'
      ],
      answer: 'C',
      hint: 'Uap didinginkan lalu ditampung kembali.',
      solution: '**Konsep:** Distilasi adalah metode pemisahan campuran cair berdasarkan perbedaan titik didih komponen-komponennya. Campuran dipanaskan, komponen yang titik didihnya lebih rendah menguap lalu uapnya didinginkan (dikondensasi) dan ditampung.\n\n**Analisis:** Proses memperoleh minyak kayu putih dilakukan dengan merebus daun kayu putih. Air dan minyak kayu putih memiliki titik didih yang berbeda, sehingga salah satu komponen lebih dahulu menguap. Uap yang terbentuk kemudian didinginkan dan ditampung kembali sebagai cairan. Proses menguapkan lalu mengembunkan ini adalah distilasi, sehingga alasan yang tepat adalah perbedaan titik didih komponen penyusunnya. Pemisahan ini bukan berdasarkan ukuran partikel atau berat jenis, dan minyak kayu putih tidak dipisahkan melalui sublimasi.\n\n**Kesimpulan:** Metode tersebut dipilih karena komponen penyusunnya memiliki titik didih berbeda sehingga dapat dipisahkan dengan distilasi.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Seorang siswa menguji tiga zat. Zat X mengilap dan menghantarkan listrik dengan baik. Zat Y kusam, rapuh, dan tidak menghantarkan listrik. Zat Z agak mengilap, rapuh, dan sedikit menghantarkan listrik. Pengelompokan yang paling tepat adalah...',
      options: [
        'X logam, Y nonlogam, Z metaloid',
        'X nonlogam, Y logam, Z metaloid',
        'X metaloid, Y logam, Z nonlogam',
        'X logam, Y metaloid, Z nonlogam'
      ],
      answer: 'A',
      hint: 'Metaloid memiliki sifat di antara logam dan nonlogam.',
      solution: '**Konsep:** Unsur logam umumnya mengilap, dapat ditempa, dan menghantarkan listrik serta panas dengan baik. Nonlogam umumnya kusam, rapuh, dan merupakan isolator listrik. Metaloid memiliki sifat di antara logam dan nonlogam, misalnya agak mengilap, rapuh, dan semikonduktor.\n\n**Analisis:** Zat X mengilap dan menghantarkan listrik dengan baik, sehingga termasuk logam. Zat Y kusam, rapuh, dan tidak menghantarkan listrik, sehingga termasuk nonlogam. Zat Z agak mengilap, rapuh, tetapi sedikit menghantarkan listrik; sifat campuran antara logam dan nonlogam ini merupakan ciri metaloid, seperti silikon. Dengan demikian urutan yang tepat adalah X logam, Y nonlogam, dan Z metaloid.\n\n**Kesimpulan:** Pengelompokan yang paling tepat adalah X logam, Y nonlogam, Z metaloid.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Seorang siswa mencampur serbuk besi, garam, dan pasir. Urutan pemisahan yang paling tepat adalah...',
      options: [
        'menyaring, lalu menarik besi dengan magnet, lalu menguapkan air',
        'menarik besi dengan magnet, melarutkan sisanya dalam air dan menyaring pasir, lalu menguapkan filtrat untuk mendapat garam',
        'menguapkan campuran, lalu menyaring',
        'mendistilasi campuran, lalu menyaring'
      ],
      answer: 'B',
      hint: 'Manfaatkan sifat khas: besi tertarik magnet, garam larut, pasir tidak larut.',
      solution: '**Konsep:** Pemisahan campuran memanfaatkan perbedaan sifat fisik komponennya: besi bersifat magnetik, garam larut dalam air, sedangkan pasir tidak larut dalam air dan berukuran lebih besar.\n\n**Analisis:** Langkah pertama, besi ditarik dengan magnet karena besi tertarik magnet, sedangkan garam dan pasir tidak. Langkah kedua, campuran garam dan pasir dilarutkan dalam air: garam larut membentuk larutan, pasir tidak larut. Langkah ketiga, campuran disaring sehingga pasir tertahan di kertas saring sebagai residu dan air garam lolos sebagai filtrat. Langkah terakhir, filtrat diuapkan sehingga air menguap dan garam tertinggal sebagai kristal. Urutan ini lebih tepat daripada menyaring terlebih dahulu atau menguapkan campuran yang masih mengandung besi dan pasir.\n\n**Kesimpulan:** Urutan pemisahan yang tepat adalah menarik besi dengan magnet, melarutkan sisanya dalam air dan menyaring pasir, lalu menguapkan filtrat untuk mendapatkan garam.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Gas oksigen (O₂) dan gas karbon dioksida (CO₂) sama-sama tersusun atas molekul. Pernyataan yang benar adalah...',
      options: [
        'keduanya molekul senyawa',
        'keduanya molekul unsur',
        'O₂ molekul senyawa, sedangkan CO₂ molekul unsur',
        'O₂ molekul unsur karena atomnya sejenis, sedangkan CO₂ molekul senyawa karena atomnya berbeda jenis'
      ],
      answer: 'D',
      hint: 'Perhatikan jenis atom penyusun setiap molekul.',
      solution: '**Konsep:** Molekul unsur tersusun atas atom-atom sejenis (satu jenis unsur), sedangkan molekul senyawa tersusun atas atom-atom berbeda jenis (dua atau lebih unsur yang berbeda).\n\n**Analisis:** Gas oksigen memiliki rumus $\\text{O}_2$, tersusun atas dua atom oksigen yang sejenis, sehingga merupakan molekul unsur. Gas karbon dioksida memiliki rumus $\\text{CO}_2$, tersusun atas satu atom karbon dan dua atom oksigen yang berbeda jenis, sehingga merupakan molekul senyawa. Keduanya sama-sama tersusun atas molekul, tetapi jenis molekulnya berbeda: $\\text{O}_2$ molekul unsur dan $\\text{CO}_2$ molekul senyawa.\n\n**Kesimpulan:** $\\text{O}_2$ adalah molekul unsur karena atomnya sejenis, sedangkan $\\text{CO}_2$ adalah molekul senyawa karena atomnya berbeda jenis.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Hidrogen adalah gas yang mudah terbakar dan oksigen adalah gas yang membantu pembakaran. Keduanya bergabung membentuk air yang justru dapat memadamkan api. Fakta ini menunjukkan bahwa...',
      options: [
        'air adalah campuran hidrogen dan oksigen',
        'air adalah unsur baru',
        'sifat senyawa berbeda dari sifat unsur-unsur penyusunnya',
        'hidrogen dan oksigen tidak bereaksi'
      ],
      answer: 'C',
      hint: 'Bandingkan sifat penyusun dengan sifat zat yang terbentuk.',
      solution: '**Konsep:** Senyawa terbentuk dari penggabungan dua atau lebih unsur dengan perbandingan tetap melalui reaksi kimia. Sifat senyawa yang terbentuk berbeda dari sifat unsur-unsur penyusunnya.\n\n**Analisis:** Hidrogen dan oksigen bergabung secara kimia membentuk air dengan rumus $\\text{H}_2\\text{O}$ dan perbandingan jumlah atom yang tetap. Hidrogen mudah terbakar dan oksigen membantu pembakaran, tetapi air yang terbentuk justru berwujud cair dan dapat memadamkan api. Perbedaan sifat yang mencolok ini menunjukkan bahwa sifat senyawa berbeda dari sifat unsur-unsur penyusunnya. Air bukan campuran karena hidrogen dan oksigen telah bereaksi secara kimia dan tidak dapat dipisahkan secara fisik, air juga bukan unsur baru melainkan senyawa, dan reaksi jelas terjadi.\n\n**Kesimpulan:** Fakta tersebut menunjukkan bahwa sifat senyawa berbeda dari sifat unsur-unsur penyusunnya.\n\nJawaban: **C**.'
    })
  ]
});
