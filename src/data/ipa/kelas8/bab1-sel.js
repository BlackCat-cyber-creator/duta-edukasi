import { bab, soal } from '../author.js';

export default bab({
  grade: 8,
  number: 1,
  slug: 'sel',
  title: 'Pengenalan Sel',
  element: 'Makhluk hidup dan lingkungannya: sistem organisasi kehidupan',
  summary: {
    overview: 'Semua makhluk hidup tersusun atas sel, satuan terkecil yang dapat menjalankan proses kehidupan. Bab ini membahas penggunaan mikroskop, bagian-bagian sel dan fungsinya, perbedaan sel hewan dan sel tumbuhan, spesialisasi sel, transpor zat melalui membran, serta tingkatan organisasi kehidupan dari sel sampai organisme.',
    coreConcepts: [
      'Sel dan Mikroskop: Robert Hooke (1665) pertama kali melihat "sel" pada gabus menggunakan mikroskop. Teori sel menyatakan bahwa semua makhluk hidup tersusun atas sel dan sel berasal dari sel sebelumnya. Perbesaran mikroskop = perbesaran lensa okuler × perbesaran lensa objektif. Fokus diatur dengan makrometer (kasar) dan mikrometer (halus), cahaya diatur dengan cermin dan diafragma.',
      'Bagian Utama Sel: Membran sel mengatur keluar-masuknya zat (selektif permeabel). Sitoplasma adalah cairan sel tempat organel berada dan tempat banyak reaksi kimia berlangsung. Inti sel (nukleus) berisi materi genetik (DNA) dan mengendalikan seluruh kegiatan sel.',
      'Organel dan Fungsinya: Mitokondria tempat respirasi sel yang menghasilkan energi. Ribosom tempat sintesis protein. Retikulum endoplasma mengangkut zat di dalam sel. Badan Golgi mengemas dan mengirim zat. Lisosom mencerna zat dan bagian sel yang rusak. Vakuola menyimpan cadangan makanan, air, dan zat sisa. Kloroplas (hanya pada sel tumbuhan) tempat fotosintesis karena mengandung klorofil.',
      'Sel Hewan dan Sel Tumbuhan: Sel tumbuhan memiliki dinding sel dari selulosa (bentuk tetap, umumnya kotak), kloroplas, dan vakuola besar. Sel hewan tidak memiliki dinding sel dan kloroplas, bentuknya tidak tetap, vakuolanya kecil atau tidak ada, serta memiliki sentriol untuk pembelahan sel.',
      'Sel Prokariotik dan Eukariotik: Sel prokariotik tidak memiliki membran inti sehingga materi genetiknya tersebar di sitoplasma, contohnya bakteri. Sel eukariotik memiliki inti sel yang dibungkus membran, contohnya sel hewan, tumbuhan, dan jamur.',
      'Spesialisasi Sel: Pada makhluk hidup bersel banyak, sel memiliki bentuk khusus sesuai fungsinya. Sel saraf panjang dan bercabang untuk menghantarkan rangsang; sel darah merah berbentuk cakram cekung tanpa inti agar dapat mengangkut banyak oksigen; sel otot dapat memendek untuk bergerak; sel sperma berekor agar dapat berenang; sel rambut akar memiliki tonjolan panjang untuk memperluas permukaan penyerapan air.',
      'Transpor Zat dan Organisasi Kehidupan: Difusi adalah perpindahan zat dari konsentrasi tinggi ke rendah (contoh pertukaran oksigen di paru-paru). Osmosis adalah perpindahan air melalui membran selektif permeabel dari larutan encer ke larutan pekat (contoh kentang dalam air garam menjadi lembek). Tingkatan organisasi kehidupan: sel → jaringan → organ → sistem organ → organisme.'
    ],
    keyFormulas: [
      { label: 'Perbesaran mikroskop', formula: 'M = M_{\\text{okuler}} \\times M_{\\text{objektif}}' },
      { label: 'Organisasi kehidupan', formula: '\\text{sel} \\to \\text{jaringan} \\to \\text{organ} \\to \\text{sistem organ} \\to \\text{organisme}' },
      { label: 'Arah osmosis', formula: '\\text{air: larutan encer} \\to \\text{larutan pekat}' }
    ],
    workedExamples: [
      {
        title: 'Menghitung perbesaran mikroskop',
        problem: 'Lensa okuler bertuliskan 10× dan lensa objektif 40×. Berapa perbesaran bayangan yang terlihat?',
        solution: 'Perbesaran = 10 × 40 = **400 kali**.'
      },
      {
        title: 'Mengenali sel tumbuhan',
        problem: 'Pada pengamatan sel daun Rhoeo discolor terlihat sel berbentuk kotak dengan butir-butir hijau. Bagian apa yang membuat bentuknya tetap dan butir hijau itu apa?',
        solution: 'Bentuk tetap disebabkan **dinding sel**. Butir hijau adalah **kloroplas** yang berisi klorofil untuk fotosintesis.'
      },
      {
        title: 'Menjelaskan osmosis',
        problem: 'Potongan kentang direndam dalam larutan garam pekat selama 30 menit. Apa yang terjadi?',
        solution: 'Larutan garam lebih pekat daripada cairan sel kentang, sehingga air keluar dari sel kentang ke larutan (osmosis). Kentang menjadi **lembek dan mengecil**.'
      }
    ],
    misconceptions: [
      'Menganggap sel hewan memiliki dinding sel. Sel hewan hanya dibatasi membran sel, sehingga bentuknya dapat berubah.',
      'Menganggap inti sel ada di semua sel. Bakteri (prokariotik) tidak memiliki inti sel yang bermembran.',
      'Menganggap osmosis sama dengan difusi biasa. Osmosis khusus untuk perpindahan air melalui membran selektif permeabel.'
    ],
    tutorTip: 'Untuk membedakan sel tumbuhan dan hewan, cukup ingat tiga ciri khas tumbuhan: dinding sel, kloroplas, dan vakuola besar ("DKV").'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Ilmuwan yang pertama kali mengamati sel gabus menggunakan mikroskop adalah...',
      options: ['Robert Hooke', 'Charles Darwin', 'Gregor Mendel', 'Isaac Newton'],
      answer: 'A',
      hint: 'Ia menamai ruang-ruang kecil pada gabus dengan istilah "cell".',
      solution: '**Konsep:** Robert Hooke adalah ilmuwan yang pertama kali mengamati sel pada tahun 1665.\n\n**Analisis:** Hooke mengamati irisan tipis gabus di bawah mikroskop rakitanannya. Ia melihat ruang-ruang kosong kecil berdinding yang menyerupai kamar-kamar biara, lalu menyebutnya *cell* (sel). Penemuan ini menjadi awal teori sel. Charles Darwin dikenal dengan teori evolusi, Gregor Mendel dengan genetika, dan Isaac Newton dengan hukum gerak, sehingga bukan mereka yang pertama mengamati sel.\n\n**Kesimpulan:** Ilmuwan yang pertama mengamati sel gabus menggunakan mikroskop adalah Robert Hooke.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Organel sel yang berfungsi sebagai tempat respirasi sel untuk menghasilkan energi adalah...',
      options: ['ribosom', 'mitokondria', 'lisosom', 'vakuola'],
      answer: 'B',
      hint: 'Organel ini sering disebut "pembangkit tenaga" sel.',
      solution: '**Konsep:** Mitokondria adalah organel tempat berlangsungnya respirasi sel untuk menghasilkan energi.\n\n**Analisis:** Di dalam mitokondria, zat makanan seperti glukosa dioksidasi dengan bantuan oksigen untuk menghasilkan energi yang dipakai sel. Karena itu mitokondria sering disebut pembangkit tenaga sel. Ribosom berfungsi untuk sintesis protein, lisosom untuk mencerna zat sisa di dalam sel, dan vakuola untuk menyimpan air serta zat makanan, sehingga ketiganya bukan tempat respirasi sel.\n\n**Kesimpulan:** Organel yang berfungsi sebagai tempat respirasi sel untuk menghasilkan energi adalah mitokondria.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Bagian sel yang hanya dimiliki sel tumbuhan dan tidak dimiliki sel hewan adalah...',
      options: ['membran sel dan inti sel', 'mitokondria dan ribosom', 'sitoplasma dan lisosom', 'dinding sel dan kloroplas'],
      answer: 'D',
      hint: 'Pikirkan bagian yang membuat tumbuhan berbentuk kaku dan berwarna hijau.',
      solution: '**Konsep:** Sel tumbuhan dan sel hewan memiliki beberapa organel yang sama, tetapi ada bagian yang khas hanya dimiliki sel tumbuhan.\n\n**Analisis:** Dinding sel tersusun dari selulosa dan memberi bentuk kaku pada sel tumbuhan, sedangkan kloroplas berisi klorofil untuk fotosintesis. Kedua bagian ini tidak dimiliki sel hewan. Membran sel, inti sel, mitokondria, ribosom, sitoplasma, dan lisosom dapat ditemukan pada kedua jenis sel, sehingga bukan ciri khas sel tumbuhan.\n\n**Kesimpulan:** Bagian sel yang hanya dimiliki sel tumbuhan adalah dinding sel dan kloroplas.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Bagian sel yang mengendalikan seluruh kegiatan sel dan berisi materi genetik adalah...',
      options: ['membran sel', 'sitoplasma', 'inti sel', 'vakuola'],
      answer: 'C',
      hint: 'Bagian ini menyimpan DNA.',
      solution: '**Konsep:** Inti sel (nukleus) adalah pusat pengendali seluruh kegiatan sel.\n\n**Analisis:** Inti sel mengandung DNA sebagai materi genetik yang menyimpan informasi untuk sintesis protein serta mengatur pembelahan dan aktivitas sel. Membran sel mengatur keluar-masuknya zat, sitoplasma adalah tempat berlangsungnya reaksi sel, dan vakuola berperan menyimpan air serta zat lain. Bagian yang mengendalikan seluruh kegiatan sel sekaligus berisi materi genetik adalah inti sel.\n\n**Kesimpulan:** Bagian sel yang mengendalikan seluruh kegiatan sel dan berisi materi genetik adalah inti sel.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Urutan tingkatan organisasi kehidupan dari yang paling sederhana adalah...',
      options: [
        'sel → jaringan → organ → sistem organ → organisme',
        'jaringan → sel → organ → organisme → sistem organ',
        'sel → organ → jaringan → sistem organ → organisme',
        'organisme → sistem organ → organ → jaringan → sel'
      ],
      answer: 'A',
      hint: 'Kumpulan sel sejenis membentuk jaringan.',
      solution: '**Konsep:** Tingkatan organisasi kehidupan tersusun bertingkat dari yang paling sederhana (sel) sampai yang paling kompleks (organisme).\n\n**Analisis:** Sel adalah unit terkecil kehidupan. Kumpulan sel sejenis yang bekerja sama membentuk jaringan; beberapa jaringan berbeda menyusun organ; organ-organ bekerja sama membentuk sistem organ; dan seluruh sistem organ bekerja sama di dalam organisme. Urutan yang benar adalah sel, lalu jaringan, organ, sistem organ, dan organisme.\n\n**Kesimpulan:** Urutan tingkatan organisasi kehidupan dari yang paling sederhana adalah sel → jaringan → organ → sistem organ → organisme.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Seorang siswa mengamati preparat dengan lensa okuler 15× dan lensa objektif 40×. Perbesaran bayangan yang dilihat adalah...',
      options: ['55 kali', '25 kali', '600 kali', '400 kali'],
      answer: 'C',
      hint: 'Perbesaran total = okuler × objektif.',
      solution: '**Diketahui:**\n- Perbesaran lensa okuler $= 15\\times$\n- Perbesaran lensa objektif $= 40\\times$\n\n**Ditanya:** Perbesaran bayangan total yang dilihat siswa.\n\n**Langkah Penyelesaian:**\n1. Perbesaran total mikroskop adalah hasil kali perbesaran lensa okuler dan lensa objektif:\n$$M = M_{\\text{okuler}} \\times M_{\\text{objektif}}$$\n2. Substitusi nilai kedua lensa:\n$$M = 15 \\times 40 = 600$$\nArtinya bayangan tampak 600 kali lebih besar daripada benda aslinya.\n\n**Kesimpulan:** Perbesaran bayangan yang dilihat siswa adalah 600 kali.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Bakteri digolongkan sebagai sel prokariotik karena...',
      options: [
        'tidak memiliki membran inti sel',
        'tidak memiliki membran sel',
        'memiliki kloroplas',
        'berukuran sangat besar'
      ],
      answer: 'A',
      hint: '"Pro-karyon" berarti sebelum inti.',
      solution: '**Konsep:** Sel prokariotik adalah sel yang tidak memiliki membran inti, sehingga materi genetiknya berada bebas di sitoplasma.\n\n**Analisis:** Bakteri digolongkan sebagai prokariotik karena tidak memiliki membran inti (nukleus bermembran) dan tidak memiliki organel bermembran seperti mitokondria. Bakteri tetap memiliki membran sel dan sitoplasma, tidak memiliki kloroplas sehingga tidak berfotosintesis, dan berukuran sangat kecil (mikroskopis), bukan sangat besar. Jadi ciri yang tepat adalah tidak memiliki membran inti sel.\n\n**Kesimpulan:** Bakteri digolongkan sebagai sel prokariotik karena tidak memiliki membran inti sel.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sel otot jantung membutuhkan energi sangat banyak karena terus berkontraksi. Organel yang diperkirakan paling banyak terdapat pada sel otot jantung adalah...',
      options: ['kloroplas', 'vakuola', 'dinding sel', 'mitokondria'],
      answer: 'D',
      hint: 'Organel mana yang menghasilkan energi?',
      solution: '**Konsep:** Mitokondria adalah tempat respirasi sel yang menghasilkan energi untuk aktivitas sel.\n\n**Analisis:** Sel otot jantung terus-menerus berkontraksi sehingga membutuhkan energi dalam jumlah besar. Kebutuhan energi ini dipenuhi melalui respirasi sel yang berlangsung di mitokondria, sehingga mitokondria diperkirakan paling banyak terdapat pada sel otot jantung. Kloroplas dan dinding sel tidak dimiliki sel hewan, sedangkan vakuola berperan menyimpan air, bukan menghasilkan energi.\n\n**Kesimpulan:** Organel yang diperkirakan paling banyak terdapat pada sel otot jantung adalah mitokondria.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Saat menyemprotkan parfum di sudut ruangan, beberapa saat kemudian baunya tercium di seluruh ruangan. Peristiwa ini adalah contoh...',
      options: ['osmosis', 'difusi', 'transpor aktif', 'fotosintesis'],
      answer: 'B',
      hint: 'Zat berpindah dari tempat yang konsentrasinya tinggi ke rendah.',
      solution: '**Konsep:** Difusi adalah perpindahan partikel zat dari daerah berkonsentrasi tinggi ke daerah berkonsentrasi rendah.\n\n**Analisis:** Saat parfum disemprotkan di sudut ruangan, partikel parfum berkumpul di daerah tersebut dengan konsentrasi tinggi. Partikel kemudian menyebar ke bagian ruangan yang konsentrasinya lebih rendah hingga merata, sehingga baunya tercium di seluruh ruangan. Peristiwa ini adalah difusi gas di udara. Osmosis khusus perpindahan air melalui membran, transpor aktif memerlukan energi, dan fotosintesis adalah proses pembentukan makanan pada tumbuhan.\n\n**Kesimpulan:** Menyebarnya bau parfum ke seluruh ruangan merupakan contoh difusi.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Jantung tersusun atas jaringan otot, jaringan saraf, dan jaringan ikat. Dalam tingkatan organisasi kehidupan, jantung termasuk...',
      options: ['sel', 'jaringan', 'organ', 'sistem organ'],
      answer: 'C',
      hint: 'Gabungan beberapa jenis jaringan yang menjalankan satu fungsi.',
      solution: '**Konsep:** Organ adalah kumpulan beberapa jenis jaringan yang bekerja sama melaksanakan fungsi tertentu.\n\n**Analisis:** Jantung tersusun atas jaringan otot, jaringan saraf, dan jaringan ikat yang bekerja sama memompa darah. Karena terdiri atas beberapa jaringan berbeda dengan satu fungsi khusus, jantung termasuk organ, bukan sekadar jaringan atau sel. Jantung bersama pembuluh darah membentuk sistem peredaran darah, sedangkan organisme dibentuk oleh kumpulan sistem organ.\n\n**Kesimpulan:** Dalam tingkatan organisasi kehidupan, jantung termasuk organ.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Potongan wortel A direndam dalam air tawar dan potongan wortel B direndam dalam larutan garam pekat selama 1 jam. Hasil yang paling mungkin adalah...',
      options: [
        'A mengecil dan lembek, B membesar dan keras',
        'A dan B sama-sama mengecil',
        'A dan B tidak berubah',
        'A sedikit membesar dan keras, B mengecil dan lembek'
      ],
      answer: 'D',
      hint: 'Air bergerak dari larutan encer ke larutan pekat.',
      solution: '**Diketahui:**\n- Wortel A direndam dalam air tawar (larutan encer)\n- Wortel B direndam dalam larutan garam pekat (larutan pekat)\n- Cairan sel wortel memiliki konsentrasi zat terlarut tertentu\n\n**Ditanya:** Keadaan wortel A dan B setelah direndam 1 jam.\n\n**Langkah Penyelesaian:**\n1. Peristiwa yang terjadi adalah osmosis, yaitu perpindahan air melalui membran sel dari larutan encer ke larutan pekat.\n2. Wortel A berada di air tawar yang lebih encer daripada cairan sel, sehingga air masuk ke dalam sel. Sel menjadi turgid, wortel sedikit membesar dan terasa keras.\n3. Wortel B berada di larutan garam yang lebih pekat daripada cairan sel, sehingga air keluar dari sel. Sel kehilangan air, wortel mengecil dan menjadi lembek.\n\n**Kesimpulan:** Wortel A sedikit membesar dan keras, sedangkan wortel B mengecil dan lembek.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Seorang siswa menemukan sel dengan ciri: memiliki inti sel bermembran, tidak memiliki dinding sel, tidak memiliki kloroplas, dan bentuknya tidak beraturan. Sel tersebut kemungkinan berasal dari...',
      options: ['daun bayam', 'bakteri', 'pipi bagian dalam manusia', 'akar bawang merah'],
      answer: 'C',
      hint: 'Sel eukariotik tanpa dinding sel.',
      solution: '**Konsep:** Ciri-ciri sel dapat digunakan untuk menentukan asal sel, yaitu sel hewan, sel tumbuhan, atau sel prokariotik.\n\n**Analisis:** Sel tersebut memiliki inti bermembran sehingga merupakan sel eukariotik, bukan bakteri yang prokariotik tanpa membran inti. Sel tidak memiliki dinding sel dan kloroplas sehingga bukan sel tumbuhan seperti daun bayam atau akar bawang merah. Sel hewan tidak memiliki dinding sel dan kloroplas serta bentuknya tidak beraturan, misalnya sel epitel pipi bagian dalam manusia.\n\n**Kesimpulan:** Sel tersebut kemungkinan berasal dari pipi bagian dalam manusia.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Saat mengamati preparat, bayangan sudah terlihat tetapi masih kabur. Langkah yang paling tepat untuk mempertajam bayangan adalah memutar...',
      options: ['revolver', 'mikrometer (pengatur halus)', 'cermin', 'diafragma'],
      answer: 'B',
      hint: 'Makrometer untuk mencari bayangan, satu bagian lagi untuk memperjelasnya.',
      solution: '**Konsep:** Mikroskop cahaya memiliki pengatur fokus, yaitu makrometer (pengatur kasar) dan mikrometer (pengatur halus).\n\n**Analisis:** Makrometer digunakan untuk menaikkan atau menurunkan tabung secara cepat agar bayangan mulai terlihat. Setelah bayangan terlihat tetapi masih kabur, mikrometer (pengatur halus) diputar untuk menggeser tabung sedikit demi sedikit sehingga bayangan menjadi tajam. Revolver berfungsi mengganti lensa objektif, cermin mengarahkan cahaya, dan diafragma mengatur banyaknya cahaya yang masuk.\n\n**Kesimpulan:** Untuk mempertajam bayangan yang sudah terlihat, langkah yang paling tepat adalah memutar mikrometer (pengatur halus).\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Jika ribosom pada suatu sel rusak sehingga tidak dapat bekerja, kegiatan sel yang paling terganggu adalah...',
      options: ['pembentukan protein', 'fotosintesis', 'pembentukan dinding sel', 'penyimpanan air'],
      answer: 'A',
      hint: 'Ingat fungsi ribosom.',
      solution: '**Konsep:** Ribosom adalah organel tempat berlangsungnya sintesis protein.\n\n**Analisis:** Ribosom menyusun protein dari asam amino sesuai perintah DNA. Protein sangat dibutuhkan sel untuk membentuk enzim, membran, dan struktur sel lainnya, sehingga kerusakan ribosom paling mengganggu pembentukan protein. Fotosintesis berlangsung di kloroplas, pembentukan dinding sel melibatkan aparatus Golgi, dan penyimpanan air berkaitan dengan vakuola.\n\n**Kesimpulan:** Kegiatan sel yang paling terganggu jika ribosom rusak adalah pembentukan protein.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sel saraf berbentuk panjang dan memiliki banyak cabang, berbeda dengan sel kulit yang pipih. Hubungan bentuk sel saraf dengan fungsinya yang paling tepat adalah...',
      options: [
        'menyimpan cadangan makanan dalam jumlah besar',
        'menghantarkan rangsang dengan cepat ke bagian tubuh yang jauh dan ke banyak sel lain',
        'mengangkut oksigen ke seluruh tubuh',
        'melindungi tubuh dari kuman penyakit'
      ],
      answer: 'B',
      hint: 'Ingat spesialisasi sel: bentuk sel menyesuaikan tugasnya.',
      solution: '**Konsep:** Bentuk dan struktur sel berkaitan erat dengan fungsi khususnya (spesialisasi sel).\n\n**Analisis:** Sel saraf (neuron) memiliki badan sel dengan dendrit bercabang untuk menerima rangsang dan akson panjang untuk meneruskan rangsang. Dengan bentuk tersebut, rangsang dapat dihantarkan dengan cepat ke bagian tubuh yang jauh dan diteruskan ke banyak sel lain. Menyimpan cadangan makanan adalah fungsi jaringan parenkim, mengangkut oksigen adalah tugas sel darah merah, dan melawan kuman adalah tugas sel darah putih.\n\n**Kesimpulan:** Bentuk sel saraf yang panjang dan bercabang sesuai untuk menghantarkan rangsang dengan cepat ke bagian tubuh yang jauh dan ke banyak sel lain.\n\nJawaban: **B**.'
    })
  ]
});
