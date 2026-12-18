import { bab, soal } from '../author.js';

export default bab({
  grade: 9,
  number: 2,
  slug: 'koordinasi-reproduksi-homeostasis',
  title: 'Sistem Koordinasi, Reproduksi, dan Homeostasis Manusia',
  element: 'Makhluk hidup dan lingkungannya: sistem organ; zat adiktif',
  summary: {
    overview: 'Tubuh manusia mampu menanggapi rangsang, menjaga kondisi tetap stabil, dan menghasilkan keturunan. Bab ini membahas sistem saraf dan gerak refleks, sistem hormon, homeostasis, sistem reproduksi beserta cara menjaga kesehatannya, serta bahaya zat adiktif bagi sistem saraf.',
    coreConcepts: [
      'Sistem Saraf: Unit terkecilnya adalah sel saraf (neuron) yang terdiri atas dendrit (menerima rangsang), badan sel, dan akson/neurit (meneruskan impuls). Neuron sensorik membawa impuls dari indra ke pusat saraf, neuron motorik dari pusat saraf ke otot. Sistem saraf pusat terdiri atas otak (otak besar untuk berpikir dan mengatur gerak sadar, otak kecil untuk keseimbangan, batang otak untuk detak jantung dan napas) dan sumsum tulang belakang.',
      'Gerak Biasa dan Gerak Refleks: Gerak biasa (sadar) melewati otak: rangsang → saraf sensorik → otak → saraf motorik → otot, misalnya menulis. Gerak refleks berlangsung sangat cepat tanpa diolah otak, melalui sumsum tulang belakang atau batang otak, misalnya menarik tangan saat menyentuh benda panas dan berkedip ketika ada debu.',
      'Sistem Hormon (Endokrin): Kelenjar endokrin mengeluarkan hormon langsung ke darah. Hipofisis menghasilkan hormon pertumbuhan dan mengatur kelenjar lain; tiroid menghasilkan tiroksin (metabolisme); pankreas menghasilkan insulin yang menurunkan kadar gula darah (kekurangan insulin menyebabkan diabetes melitus); kelenjar adrenal menghasilkan adrenalin saat takut atau tegang; testis dan ovarium menghasilkan hormon kelamin.',
      'Homeostasis: Homeostasis adalah kemampuan tubuh menjaga kondisi dalam tetap stabil. Saat kepanasan, tubuh berkeringat dan pembuluh darah kulit melebar agar panas terbuang; saat kedinginan, tubuh menggigil dan pembuluh darah kulit menyempit. Kadar gula darah dijaga insulin (menurunkan) dan glukagon (menaikkan); kadar air dijaga oleh ginjal.',
      'Sistem Reproduksi: Organ reproduksi laki-laki: testis (menghasilkan sperma dan testosteron), saluran sperma, dan penis. Perempuan: ovarium (menghasilkan sel telur, estrogen, dan progesteron), tuba falopi (tempat fertilisasi), dan rahim (tempat janin berkembang). Siklus menstruasi sekitar 28 hari: dinding rahim yang menebal luruh jika tidak terjadi pembuahan. Jaga kesehatan reproduksi dengan kebersihan, menghindari pergaulan bebas, dan memeriksakan diri ke tenaga kesehatan.',
      'Zat Adiktif dan Psikotropika: Zat adiktif menimbulkan ketagihan (nikotin pada rokok, alkohol, kafein berlebihan). Psikotropika dan narkotika memengaruhi kerja otak dan saraf: menekan (depresan), merangsang (stimulan), atau menimbulkan halusinasi. Dampaknya: kerusakan otak, jantung, paru-paru, dan hati, ketergantungan, hingga kematian karena overdosis. Cara menghindari: berani menolak, memilih teman dan kegiatan positif, serta mencari bantuan orang tua, guru, atau konselor.'
    ],
    keyFormulas: [
      { label: 'Jalur gerak biasa', formula: '\\text{rangsang} \\to \\text{sensorik} \\to \\text{otak} \\to \\text{motorik} \\to \\text{otot}' },
      { label: 'Jalur gerak refleks', formula: '\\text{rangsang} \\to \\text{sensorik} \\to \\text{sumsum tulang belakang} \\to \\text{motorik} \\to \\text{otot}' },
      { label: 'Pengatur gula darah', formula: '\\text{insulin} \\downarrow \\text{gula darah} \\qquad \\text{glukagon} \\uparrow \\text{gula darah}' }
    ],
    workedExamples: [
      {
        title: 'Membedakan gerak biasa dan refleks',
        problem: 'Rina menarik tangannya ketika tidak sengaja menyentuh panci panas, lalu ia memutuskan mengambil kain lap. Mana gerak refleks dan mana gerak biasa?',
        solution: 'Menarik tangan dari panci panas terjadi otomatis tanpa berpikir: **gerak refleks** (melalui sumsum tulang belakang). Memutuskan mengambil kain lap melibatkan otak: **gerak biasa**.'
      },
      {
        title: 'Homeostasis saat berolahraga',
        problem: 'Mengapa tubuh berkeringat banyak saat bermain sepak bola di siang hari?',
        solution: 'Otot yang bekerja menghasilkan panas. Agar suhu tubuh tetap sekitar 37 °C, tubuh mengeluarkan keringat; keringat menguap dan membawa panas dari kulit. Ini adalah contoh **homeostasis**.'
      },
      {
        title: 'Menghitung siklus menstruasi',
        problem: 'Siklus menstruasi seorang remaja 28 hari dan hari pertama menstruasinya tanggal 3. Kira-kira kapan menstruasi berikutnya?',
        solution: 'Tanggal 3 + 28 hari ≈ **tanggal 31** bulan yang sama (atau awal bulan berikutnya, tergantung jumlah hari dalam bulan tersebut).'
      }
    ],
    misconceptions: [
      'Menganggap semua gerak dikendalikan otak besar. Gerak refleks tidak diolah otak besar sehingga terjadi lebih cepat.',
      'Menganggap rokok elektrik aman. Rokok elektrik tetap mengandung nikotin yang adiktif dan zat yang merusak paru-paru.',
      'Menganggap fertilisasi terjadi di rahim. Fertilisasi umumnya terjadi di tuba falopi; rahim adalah tempat embrio menempel dan berkembang.'
    ],
    tutorTip: 'Untuk soal saraf, cari kata kunci "tanpa berpikir/spontan/cepat" → refleks; "memutuskan/menulis/menjawab" → gerak biasa.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Bagian sel saraf yang berfungsi menerima rangsang dan meneruskannya ke badan sel adalah...',
      options: ['akson', 'dendrit', 'sinapsis', 'selubung mielin'],
      answer: 'B',
      hint: 'Bentuknya bercabang-cabang seperti ranting.',
      solution: '**Konsep:** Sel saraf (neuron) memiliki bagian utama berupa badan sel, dendrit, dan akson. Dendrit adalah serabut pendek bercabang-cabang, sedangkan akson adalah serabut panjang tunggal.\n\n**Analisis:** Dendrit berfungsi menerima rangsang dari reseptor atau neuron lain dan meneruskannya menuju badan sel. Akson berfungsi menghantarkan impuls dari badan sel ke neuron berikutnya atau ke otot dan kelenjar. Sinapsis adalah celah penghubung antarneuron, sedangkan selubung mielin melindungi akson dan mempercepat penghantaran impuls.\n\n**Kesimpulan:** Bagian sel saraf yang menerima rangsang dan meneruskannya ke badan sel adalah dendrit.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Bagian otak yang berperan mengatur keseimbangan tubuh adalah...',
      options: ['otak besar', 'batang otak', 'otak kecil', 'sumsum tulang belakang'],
      answer: 'C',
      hint: 'Letaknya di bagian belakang bawah kepala.',
      solution: '**Konsep:** Otak terdiri atas otak besar (serebrum), otak kecil (serebelum), dan batang otak. Masing-masing memiliki fungsi utama yang berbeda.\n\n**Analisis:** Otak kecil terletak di belakang bawah kepala dan berfungsi mengatur keseimbangan tubuh, koordinasi gerak, serta kesadaran posisi tubuh. Otak besar berperan dalam berpikir, ingatan, dan gerak sadar; batang otak mengatur fungsi vital seperti detak jantung dan pernapasan; sumsum tulang belakang meneruskan impuls dan menjadi pusat gerak refleks.\n\n**Kesimpulan:** Bagian otak yang berperan mengatur keseimbangan tubuh adalah otak kecil.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Hormon insulin yang mengatur kadar gula darah dihasilkan oleh...',
      options: ['pankreas', 'tiroid', 'hipofisis', 'adrenal'],
      answer: 'A',
      hint: 'Kekurangan hormon ini menyebabkan diabetes.',
      solution: '**Konsep:** Kelenjar endokrin menghasilkan hormon yang mengatur proses fisiologis tubuh. Pankreas memiliki bagian endokrin berupa sel-sel pulau Langerhans yang menghasilkan insulin dan glukagon.\n\n**Analisis:** Insulin berfungsi menurunkan kadar gula darah dengan membantu sel-sel tubuh menyerap glukosa dan mendorong hati menyimpannya sebagai glikogen. Jika insulin kurang atau tidak bekerja dengan baik, kadar gula darah meningkat dan dapat menimbulkan diabetes melitus. Kelenjar tiroid menghasilkan tiroksin, hipofisis menghasilkan beberapa hormon pengatur pertumbuhan, dan adrenal menghasilkan adrenalin.\n\n**Kesimpulan:** Hormon insulin yang mengatur kadar gula darah dihasilkan oleh pankreas.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Tempat terjadinya pembuahan (fertilisasi) sel telur oleh sperma adalah...',
      options: ['ovarium', 'rahim', 'vagina', 'tuba falopi'],
      answer: 'D',
      hint: 'Saluran yang menghubungkan ovarium dan rahim.',
      solution: '**Konsep:** Fertilisasi adalah peleburan sel telur dengan sperma membentuk zigot. Organ reproduksi perempuan meliputi ovarium, tuba falopi, rahim, dan vagina.\n\n**Analisis:** Ovarium menghasilkan sel telur (ovum) dan hormon. Sel telur yang dilepaskan kemudian bergerak menuju tuba falopi (saluran telur). Di bagian ampula tuba falopi, sel telur bertemu sperma dan terjadi pembuahan. Setelah itu zigot terus berkembang sambil bergerak menuju rahim dan menempel pada dinding endometrium.\n\n**Kesimpulan:** Tempat terjadinya pembuahan sel telur oleh sperma adalah tuba falopi.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Zat yang terdapat pada rokok dan menyebabkan ketagihan adalah...',
      options: ['vitamin C', 'nikotin', 'protein', 'kalsium'],
      answer: 'B',
      hint: 'Zat ini termasuk zat adiktif.',
      solution: '**Konsep:** Rokok mengandung berbagai zat berbahaya, antara lain nikotin, tar, dan karbon monoksida. Nikotin termasuk zat adiktif.\n\n**Analisis:** Nikotin bekerja pada sistem saraf dan menimbulkan rasa ketagihan sehingga perokok sulit berhenti. Nikotin juga merangsang peningkatan denyut jantung dan penyempitan pembuluh darah. Tar dapat memicu kanker, sedangkan karbon monoksida mengganggu pengikatan oksigen oleh hemoglobin. Vitamin C, protein, dan kalsium bukan zat adiktif dalam rokok.\n\n**Kesimpulan:** Zat pada rokok yang menyebabkan ketagihan adalah nikotin.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Contoh gerak refleks adalah...',
      options: ['menulis jawaban ujian', 'menendang bola ke gawang', 'mata berkedip saat ada debu', 'membaca buku'],
      answer: 'C',
      hint: 'Gerak refleks terjadi spontan tanpa dipikirkan.',
      solution: '**Konsep:** Gerak refleks adalah gerak spontan dan cepat yang tidak disadari karena impulsnya tidak diolah di otak besar, melainkan melalui jalur pendek di sumsum tulang belakang.\n\n**Analisis:** Mata berkedip saat ada debu merupakan respons cepat untuk melindungi kornea dari benda asing. Impuls dari reseptor di mata langsung diteruskan ke pusat refleks di sumsum tulang belakang lalu ke otot kelopak mata. Menulis jawaban ujian, menendang bola ke gawang, dan membaca buku merupakan gerakan sadar yang direncanakan dan dikendalikan oleh otak besar.\n\n**Kesimpulan:** Contoh gerak refleks adalah mata berkedip saat ada debu.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Saat cuaca sangat dingin, tubuh menggigil. Hal ini merupakan contoh homeostasis yang bertujuan untuk...',
      options: ['menghasilkan panas agar suhu tubuh tetap stabil', 'mengeluarkan keringat', 'menurunkan kadar gula darah', 'menghemat oksigen'],
      answer: 'A',
      hint: 'Gerakan otot menghasilkan panas.',
      solution: '**Konsep:** Homeostasis adalah kemampuan tubuh mempertahankan kondisi internal yang stabil, termasuk suhu tubuh sekitar 37 derajat Celsius. Saat suhu lingkungan dingin, tubuh melakukan respons untuk mengurangi kehilangan panas dan menambah produksi panas.\n\n**Analisis:** Menggigil adalah kontraksi dan relaksasi otot secara cepat dan berulang-ulang. Reaksi penguraian zat di dalam otot saat berkontraksi melepaskan energi panas sehingga suhu tubuh dapat dipertahankan. Mengeluarkan keringat terjadi saat tubuh kepanasan untuk mendinginkan diri, bukan saat menggigil. Mengatur kadar gula darah merupakan fungsi insulin, bukan tujuan menggigil.\n\n**Kesimpulan:** Menggigil saat cuaca dingin bertujuan menghasilkan panas agar suhu tubuh tetap stabil.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Jalur impuls pada gerak refleks menarik tangan dari benda panas adalah...',
      options: [
        'reseptor → saraf sensorik → otak → saraf motorik → otot',
        'reseptor → saraf motorik → otak → saraf sensorik → otot',
        'reseptor → otak → sumsum tulang belakang → otot',
        'reseptor → saraf sensorik → sumsum tulang belakang → saraf motorik → otot'
      ],
      answer: 'D',
      hint: 'Pada refleks, impuls tidak melewati otak.',
      solution: '**Konsep:** Gerak refleks berjalan melalui lengkung refleks: reseptor, neuron sensorik (aferen), pusat refleks di sumsum tulang belakang, neuron motorik (eferen), dan efektor berupa otot.\n\n**Analisis:** Saat tangan menyentuh benda panas, reseptor nyeri di kulit menerima rangsang. Impuls dibawa oleh saraf sensorik ke sumsum tulang belakang, tidak langsung ke otak besar, sehingga lebih cepat. Di sumsum tulang belakang, impuls diteruskan ke saraf motorik yang memerintahkan otot lengan menarik tangan menjauh. Setelah itu impuls juga diteruskan ke otak agar kita menyadari rasa panas.\n\n**Kesimpulan:** Jalur impuls gerak refleks menarik tangan dari benda panas adalah reseptor, saraf sensorik, sumsum tulang belakang, saraf motorik, lalu otot.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Seseorang yang sedang ketakutan merasakan jantungnya berdebar kencang. Hormon yang berperan adalah...',
      options: ['insulin', 'tiroksin', 'adrenalin', 'estrogen'],
      answer: 'C',
      hint: 'Hormon "lawan atau lari".',
      solution: '**Konsep:** Saat tubuh menghadapi keadaan darurat atau ketakutan, sistem saraf simpatis dan kelenjar adrenal bekerja meningkatkan kesiapan tubuh untuk berjuang atau melarikan diri (fight or flight).\n\n**Analisis:** Kelenjar adrenal melepaskan hormon adrenalin ke aliran darah. Adrenalin mempercepat denyut jantung, memperlebar saluran napas, dan meningkatkan aliran darah ke otot serta otak, sehingga jantung terasa berdebar kencang. Insulin mengatur kadar gula darah, tiroksin mengatur kecepatan metabolisme, dan estrogen berkaitan dengan ciri kelamin perempuan.\n\n**Kesimpulan:** Hormon yang berperan saat seseorang ketakutan hingga jantung berdebar kencang adalah adrenalin.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Organ pada laki-laki yang menghasilkan sperma dan hormon testosteron adalah...',
      options: ['testis', 'prostat', 'ovarium', 'penis'],
      answer: 'A',
      hint: 'Pasangan organ ini pada perempuan adalah ovarium.',
      solution: '**Konsep:** Sistem reproduksi laki-laki terdiri atas testis, saluran sperma (vas deferens), kelenjar prostat, uretra, dan penis. Testis terletak di dalam skrotum.\n\n**Analisis:** Testis memiliki dua fungsi utama, yaitu menghasilkan sel kelamin jantan (sperma) melalui proses spermatogenesis dan menghasilkan hormon testosteron yang mengatur perkembangan ciri kelamin laki-laki. Prostat adalah kelenjar yang menambah cairan pada sperma, penis adalah organ kopulasi untuk mengeluarkan sperma dan urin, sedangkan ovarium adalah organ reproduksi perempuan yang menghasilkan sel telur.\n\n**Kesimpulan:** Organ pada laki-laki yang menghasilkan sperma dan hormon testosteron adalah testis.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Seorang pasien memiliki kadar gula darah yang selalu tinggi dan sering merasa haus serta sering buang air kecil. Gangguan dan penyebab yang paling mungkin adalah...',
      options: [
        'diabetes melitus karena kekurangan insulin',
        'gondok karena kekurangan tiroksin',
        'anemia karena kekurangan zat besi',
        'kerdil karena kekurangan hormon pertumbuhan'
      ],
      answer: 'A',
      hint: 'Hormon apa yang menurunkan kadar gula darah?',
      solution: '**Konsep:** Kadar gula darah diatur oleh hormon insulin dan glukagon yang dihasilkan pankreas. Insulin menurunkan kadar gula darah, sedangkan glukagon meningkatkannya.\n\n**Analisis:** Pasien dengan kadar gula darah yang selalu tinggi, sering merasa haus, dan sering buang air kecil menunjukkan gejala khas diabetes melitus. Gejala ini timbul karena insulin kurang diproduksi atau sel tubuh tidak merespons insulin dengan baik, sehingga glukosa menumpuk di darah dan sebagian dibuang lewat urine. Gondok berkaitan dengan kekurangan tiroksin, anemia dengan kekurangan zat besi, dan kerdil dengan kekurangan hormon pertumbuhan.\n\n**Kesimpulan:** Gangguan yang paling mungkin adalah diabetes melitus karena kekurangan atau gangguan kerja insulin.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebelum ujian, Doni sulit tidur dan sering minum kopi berlebihan agar tetap terjaga. Akibatnya ia mudah gelisah dan jantung berdebar. Kesimpulan yang tepat adalah...',
      options: [
        'kafein adalah vitamin yang baik dikonsumsi sebanyak-banyaknya',
        'kafein tidak berpengaruh pada sistem saraf',
        'kafein bersifat stimulan dan dapat menimbulkan ketergantungan bila berlebihan',
        'kopi termasuk narkotika golongan I'
      ],
      answer: 'C',
      hint: 'Kafein merangsang sistem saraf.',
      solution: '**Konsep:** Kafein adalah zat adiktif ringan yang terdapat dalam kopi, teh, dan minuman energi. Kafein bekerja sebagai stimulan atau perangsang sistem saraf.\n\n**Analisis:** Kafein merangsang sistem saraf sehingga mengurangi rasa kantuk dan meningkatkan kewaspadaan. Namun, konsumsi berlebihan dapat menyebabkan gelisah, sulit tidur, jantung berdebar, dan ketergantungan sehingga tubuh sulit berfungsi normal tanpa kafein. Kafein bukan vitamin dan bukan narkotika golongan I. Kopi yang dikonsumsi berlebihan tetap merugikan kesehatan.\n\n**Kesimpulan:** Kafein bersifat stimulan dan dapat menimbulkan ketergantungan bila dikonsumsi berlebihan.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Seseorang mengalami kecelakaan yang merusak otak kecilnya. Gangguan yang paling mungkin dialaminya adalah...',
      options: [
        'tidak dapat mengingat pelajaran',
        'sulit menjaga keseimbangan saat berjalan',
        'jantung berhenti berdetak',
        'tidak dapat melihat'
      ],
      answer: 'B',
      hint: 'Ingat fungsi otak kecil.',
      solution: '**Konsep:** Otak kecil (serebelum) terletak di bagian belakang bawah otak dan berfungsi mengatur keseimbangan, koordinasi gerakan, serta posisi tubuh.\n\n**Analisis:** Jika otak kecil rusak, penderita akan mengalami gangguan keseimbangan dan koordinasi gerak, misalnya mudah tersandung, sulit berjalan lurus, atau gerakan menjadi tidak teratur. Ingatan dan kemampuan berpikir dikendalikan oleh otak besar, detak jantung diatur oleh batang otak, sedangkan penglihatan diproses di otak besar bagian belakang oleh saraf optik. Jadi, gejala yang paling sesuai adalah sulit menjaga keseimbangan saat berjalan.\n\n**Kesimpulan:** Kerusakan otak kecil menyebabkan penderita sulit menjaga keseimbangan saat berjalan.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Seorang teman menawarimu "obat penambah semangat" tanpa merek dan mengatakan bahwa semua anak keren memakainya. Sikap yang paling tepat adalah...',
      options: [
        'mencobanya sekali saja agar diterima teman',
        'membelinya untuk dicoba di rumah',
        'menyimpannya untuk diberikan kepada orang lain',
        'menolak dengan tegas, menjauhi tawaran itu, dan melaporkannya kepada guru atau orang tua'
      ],
      answer: 'D',
      hint: 'Obat tanpa merek dan resep bisa berupa psikotropika atau narkotika.',
      solution: '**Konsep:** Narkotika dan psikotropika adalah zat yang memengaruhi kerja otak dan dapat menimbulkan ketergantungan. Obat tanpa merek, tanpa resep, dan ditawarkan secara rahasia sangat berisiko mengandung zat terlarang.\n\n**Analisis:** Zat terlarang dapat merusak sistem saraf, menimbulkan ketergantungan, bahkan kematian, dan pemakaiannya melanggar hukum. Tekanan teman sebaya bukan alasan untuk mencoba. Menerima atau menyimpan obat tersebut juga berisiko hukum dan membahayakan orang lain. Sikap paling tepat adalah menolak dengan tegas, menjauhi tawaran itu, serta melapor kepada guru atau orang tua agar mendapat perlindungan dan penanganan yang benar.\n\n**Kesimpulan:** Sikap yang paling tepat adalah menolak dengan tegas, menjauhi tawaran, dan melaporkannya kepada guru atau orang tua.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Setelah makan siang, kadar gula darah seseorang naik. Beberapa jam kemudian kadarnya kembali normal. Mekanisme yang terjadi adalah...',
      options: [
        'pankreas melepaskan insulin sehingga gula diubah dan disimpan, kadar gula darah turun',
        'pankreas melepaskan glukagon sehingga kadar gula darah naik',
        'ginjal membuang semua gula melalui urine',
        'otot berhenti menggunakan gula'
      ],
      answer: 'A',
      hint: 'Hormon apa yang menurunkan gula darah?',
      solution: '**Konsep:** Homeostasis kadar glukosa darah diatur oleh dua hormon pankreas, yaitu insulin dan glukagon. Setelah makan, kadar gula darah meningkat sehingga tubuh harus menurunkannya kembali.\n\n**Analisis:** Peningkatan kadar glukosa darah setelah makan merangsang pankreas untuk mengeluarkan insulin. Insulin membantu sel-sel tubuh menyerap glukosa untuk digunakan sebagai energi dan merangsang hati serta otot menyimpan kelebihan glukosa sebagai glikogen. Karena glukosa masuk ke dalam sel dan disimpan, kadar glukosa dalam darah menurun hingga kembali normal. Glukagon bekerja sebaliknya, yaitu meningkatkan kadar gula darah saat tubuh lapar.\n\n**Kesimpulan:** Kadar gula darah kembali normal karena pankreas melepaskan insulin sehingga gula diubah dan disimpan, lalu kadar gula darah turun.\n\nJawaban: **A**.'
    })
  ]
});
