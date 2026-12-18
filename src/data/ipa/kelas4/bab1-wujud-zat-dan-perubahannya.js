import { bab, soal } from '../author.js';

export default bab({
  grade: 4,
  number: 1,
  slug: 'wujud-zat-dan-perubahannya',
  title: 'Wujud Zat dan Perubahannya',
  element: 'Pemahaman IPAS (Zat dan Perubahannya): wujud zat, sifat, dan perubahan wujudnya',
  summary: {
    overview: 'Setiap benda di sekitar kita tersusun atas materi atau zat yang memiliki massa dan menempati ruang. Bab ini membahas cara mengenal massa dan volume secara sederhana, sifat zat padat, cair, dan gas, serta bagaimana panas (kalor) atau pendinginan mengubah wujud benda dalam kehidupan sehari-hari.',
    coreConcepts: [
      'Materi, Massa, dan Volume: Materi adalah segala sesuatu yang memiliki massa dan menempati ruang (memiliki volume). Massa menyatakan banyaknya bahan penyusun suatu benda dan diukur dengan timbangan atau neraca dalam satuan gram (g) atau kilogram (kg). Volume menyatakan ukuran ruang yang ditempati benda dan dapat diukur dengan gelas ukur dalam mililiter (mL) atau liter (L).',
      'Sifat Zat Padat: Zat padat memiliki bentuk dan volume yang tetap walaupun dipindahkan ke wadah yang berbeda. Contohnya batu, pensil, buku, dan penghapus. Bentuk zat padat tidak mengikuti wadahnya dan baru berubah jika diberi perlakuan seperti dipotong, ditekan, atau dipatahkan.',
      'Sifat Zat Cair: Zat cair memiliki volume yang tetap, tetapi bentuknya selalu berubah mengikuti bentuk wadahnya. Permukaan zat cair yang tenang selalu mendatar, dan zat cair mengalir dari tempat tinggi ke tempat rendah serta dapat meresap melalui celah kecil. Contohnya air, minyak goreng, kecap, dan sirup.',
      'Sifat Zat Gas: Zat gas memiliki bentuk dan volume yang berubah-ubah sesuai wadah atau ruangan yang ditempatinya serta menekan ke segala arah. Gas tidak selalu terlihat oleh mata, tetapi dapat dirasakan dan memiliki massa, misalnya udara di dalam balon, ban sepeda, dan uap air.',
      'Perubahan Wujud yang Menyerap Kalor: Ketika benda dipanaskan atau menerima kalor sehingga suhunya naik, wujudnya berubah menjadi lebih renggang. Mencair adalah perubahan dari padat ke cair (es batu meleleh). Menguap adalah perubahan dari cair ke gas (air mendidih, pakaian basah mengering). Menyublim adalah perubahan dari padat langsung menjadi gas (kapur barus lama-lama habis).',
      'Perubahan Wujud yang Melepaskan Kalor: Ketika benda didinginkan atau melepaskan kalor sehingga suhunya turun, wujudnya menjadi lebih rapat. Membeku adalah perubahan dari cair ke padat (air di freezer menjadi es batu). Mengembun adalah perubahan dari gas ke cair (titik air di luar gelas berisi es, embun pagi). Mengkristal adalah perubahan dari gas langsung menjadi padat (terbentuknya bunga es di dalam freezer).'
    ],
    keyFormulas: [
      { label: 'Menjumlahkan massa benda', formula: 'm_{\\text{total}} = m_1 + m_2' },
      { label: 'Volume benda di gelas ukur', formula: 'V_{\\text{benda}} = V_{\\text{akhir}} - V_{\\text{awal}}' },
      { label: 'Kenaikan suhu saat dipanaskan', formula: '\\text{Kenaikan suhu} = \\text{Suhu akhir} - \\text{Suhu awal}' }
    ],
    workedExamples: [
      {
        title: 'Mengukur volume batu dengan gelas ukur',
        problem: 'Sebuah gelas ukur mula-mula berisi 120 mL air. Setelah sebuah batu kecil dimasukkan seluruhnya ke dalam air, permukaan air naik hingga angka 175 mL. Berapa volume batu tersebut?',
        solution: 'Volume batu sama dengan selisih volume air setelah dan sebelum batu dimasukkan:\n$V_{\\text{benda}} = 175 - 120 = 55\\ \\text{mL}$.\nJadi, volume batu tersebut adalah **55 mL**.'
      },
      {
        title: 'Menghitung selisih suhu pada termometer',
        problem: 'Air dingin di gelas pertama bersuhu 15 °C, sedangkan air hangat di gelas kedua bersuhu 65 °C. Berapa selisih suhu kedua gelas air tersebut?',
        solution: 'Kurangkan suhu yang lebih tinggi dengan suhu yang lebih rendah:\n$65 - 15 = 50\\ ^\\circ\\text{C}$.\nJadi, selisih suhu kedua gelas air adalah **50 °C**.'
      },
      {
        title: 'Mengelompokkan perubahan wujud karena panas atau dingin',
        problem: 'Kelompokkan peristiwa berikut ke dalam perubahan wujud karena menerima panas atau melepas panas: (1) mentega meleleh di wajan, (2) air menjadi es di freezer, (3) kapur barus di lemari mengecil, (4) embun muncul di kaca mobil pada pagi hari.',
        solution: 'Perubahan wujud karena menerima panas: (1) mentega meleleh (**mencair**) dan (3) kapur barus mengecil (**menyublim**).\nPerubahan wujud karena melepas panas: (2) air menjadi es (**membeku**) dan (4) embun di kaca mobil (**mengembun**).'
      }
    ],
    misconceptions: [
      'Mengira udara tidak memiliki massa dan tidak menempati ruang. Faktanya, balon yang ditiup lebih berat daripada balon kempis dan mengembang karena udara menempati ruang di dalamnya.',
      'Mengira titik-titik air di bagian luar gelas berisi es berasal dari air es yang merembes menembus kaca. Titik-titik air itu berasal dari uap air di udara sekitar yang mendingin lalu mengembun.',
      'Menganggap asap putih di atas air mendidih adalah uap air murni berwujud gas. Uap air yang masih berupa gas tidak terlihat mata; asap putih itu sebenarnya titik-titik air sangat kecil yang sudah mengembun kembali.'
    ],
    tutorTip: 'Ingat arah panasnya: perubahan ke wujud yang lebih renggang (padat → cair → gas) selalu menerima panas (mencair, menguap, menyublim). Sebaliknya, arah pulang (gas → cair → padat) selalu melepas panas (mengembun, membeku, mengkristal).'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Sebuah penghapus karet dipindahkan dari dalam kotak pensil ke atas meja belajar. Yang terjadi pada bentuk dan volume penghapus adalah...',
      options: [
        'bentuknya berubah mengikuti bentuk meja',
        'volumenya bertambah menjadi lebih besar',
        'bentuk dan volumenya tetap',
        'penghapus mengalir memenuhi seluruh meja'
      ],
      answer: 'C',
      hint: 'Penghapus termasuk benda padat. Ingat sifat utama zat padat.',
      solution: '**Konsep:** Zat padat memiliki bentuk dan volume yang tetap karena partikel-partikelnya tersusun rapat dan tidak mudah berpindah tempat.\n\n**Analisis:** Penghapus karet termasuk zat padat. Memindahkannya dari kotak pensil ke atas meja hanya mengubah letak benda, bukan bentuk atau isinya. Bentuknya tidak mengikuti wadah seperti zat cair, volumenya tidak bertambah, dan penghapus tidak mengalir memenuhi meja.\n\n**Kesimpulan:** Bentuk dan volume penghapus tetap.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sirup yang dituang dari botol ke dalam gelas akan memiliki sifat...',
      options: [
        'bentuknya berubah mengikuti bentuk gelas, sedangkan volumenya tetap',
        'bentuk dan volumenya selalu tetap seperti bentuk botol',
        'bentuk dan volumenya berubah memenuhi seluruh ruangan',
        'volumenya berkurang ketika dipindahkan ke gelas lebar'
      ],
      answer: 'A',
      hint: 'Sirup adalah zat cair. Perhatikan bagaimana bentuk air atau sirup saat dipindah wadah.',
      solution: '**Konsep:** Zat cair memiliki bentuk yang berubah mengikuti wadahnya, tetapi volumenya tetap.\n\n**Analisis:** Sirup adalah zat cair. Saat dituang dari botol ke gelas, sirup menyesuaikan bentuk gelas karena partikelnya dapat bergerak, namun jumlah zatnya tidak berubah sehingga volumenya tetap. Pilihan lain keliru karena zat cair tidak memenuhi seluruh ruangan seperti gas dan volumenya tidak berkurang hanya karena wadahnya lebih lebar.\n\n**Kesimpulan:** Bentuk sirup berubah mengikuti gelas, sedangkan volumenya tetap.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Ketika ditiup, balon karet mengembang semakin besar ke semua sisi. Hal ini menunjukkan bahwa gas atau udara...',
      options: [
        'memiliki bentuk yang selalu tetap',
        'hanya menekan ke arah bawah saja',
        'tidak memiliki massa sama sekali',
        'menempati ruang dan menekan ke segala arah'
      ],
      answer: 'D',
      hint: 'Balon mengembang merata ke segala sisi saat udara masuk.',
      solution: '**Konsep:** Zat gas menempati seluruh ruang yang tersedia dan menekan ke segala arah.\n\n**Analisis:** Udara yang ditiupkan ke dalam balon masuk dan memenuhi ruang di dalam karet. Tekanan udara mendorong dinding balon dari dalam ke semua sisi sehingga balon mengembang merata. Gas juga memiliki massa, sehingga pilihan yang menyatakan gas tidak bermassa atau hanya menekan ke bawah tidak tepat.\n\n**Kesimpulan:** Gas menempati ruang dan menekan ke segala arah.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sepotong mentega yang diletakkan di atas wajan panas lama-kelamaan berubah menjadi cairan kuning. Perubahan wujud yang terjadi disebut...',
      options: ['membeku', 'mencair', 'mengembun', 'menyublim'],
      answer: 'B',
      hint: 'Padat berubah menjadi cair karena menerima panas.',
      solution: '**Konsep:** Perubahan wujud dari padat menjadi cair disebut mencair dan terjadi ketika zat menerima kalor.\n\n**Analisis:** Mentega awalnya berbentuk padat. Karena wajan panas memberi kalor, mentega menyerap panas dan berubah menjadi cairan kuning. Membeku adalah cair menjadi padat, mengembun adalah gas menjadi cair, dan menyublim adalah padat menjadi gas, sehingga ketiganya tidak sesuai dengan peristiwa ini.\n\n**Kesimpulan:** Mentega mengalami mencair.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Andi ingin mengetahui massa sebungkus tepung terigu secara tepat. Alat ukur yang paling sesuai untuk digunakan Andi adalah...',
      options: ['timbangan atau neraca', 'gelas ukur', 'penggaris plastik', 'termometer'],
      answer: 'A',
      hint: 'Massa dinyatakan dalam gram atau kilogram.',
      solution: '**Konsep:** Setiap besaran memiliki alat ukur yang sesuai, yaitu massa diukur dengan timbangan atau neraca.\n\n**Analisis:** Andi ingin mengetahui massa tepung terigu secara tepat. Massa dinyatakan dalam satuan gram atau kilogram dan diukur menggunakan timbangan atau neraca. Gelas ukur dipakai untuk volume zat cair, penggaris untuk panjang, dan termometer untuk suhu, sehingga ketiganya tidak mengukur massa.\n\n**Kesimpulan:** Alat ukur yang paling sesuai adalah timbangan atau neraca.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Perhatikan gambar dua termometer berskala 0 sampai 100 °C yang mengukur suhu air di dua gelas. Gelas A berisi air biasa bersuhu 25 °C, sedangkan Gelas B berisi air hangat bersuhu 75 °C. Berapa selisih suhu antara Gelas B dan Gelas A?',
      options: ['25 °C', '40 °C', '50 °C', '100 °C'],
      answer: 'C',
      hint: 'Kurangkan suhu Gelas B dengan suhu Gelas A.',
      solution: '**Diketahui:** Suhu air Gelas B = $75^\\circ\\text{C}$ dan suhu air Gelas A = $25^\\circ\\text{C}$.\n\n**Ditanya:** Selisih suhu antara Gelas B dan Gelas A.\n\n**Langkah Penyelesaian:**\n1. Selisih suhu dihitung dengan mengurangkan suhu yang lebih tinggi dengan suhu yang lebih rendah:\n$$\\Delta T = T_B - T_A$$\n2. Substitusikan nilai suhu kedua gelas:\n$$\\Delta T = 75^\\circ\\text{C} - 25^\\circ\\text{C} = 50^\\circ\\text{C}$$\n\n**Kesimpulan:** Suhu Gelas B lebih tinggi $50^\\circ\\text{C}$ daripada suhu Gelas A.\n\nJawaban: **C**.',
      visual: {
        type: 'thermometer',
        props: {
          title: 'Suhu Air Gelas A dan Gelas B',
          caption: '*Pengukuran menggunakan termometer skala Celsius',
          scales: [
            { name: 'Gelas A', bottom: '0', top: '100', reading: '25', level: 0.25 },
            { name: 'Gelas B', bottom: '0', top: '100', reading: '75', level: 0.75 }
          ]
        }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Pada pagi hari yang sejuk, sering tampak titik-titik air menempel di bagian luar kaca jendela atau di permukaan daun. Peristiwa tersebut terjadi karena...',
      options: [
        'air hujan merembes keluar dari dalam daun',
        'es di udara langsung berubah menjadi padatan',
        'kaca jendela mencair karena terkena sinar pagi',
        'uap air di udara mendingin sehingga mengembun menjadi titik-titik air'
      ],
      answer: 'D',
      hint: 'Gas berubah menjadi cair ketika bertemu permukaan yang dingin.',
      solution: '**Konsep:** Mengembun adalah perubahan wujud dari gas menjadi cair ketika zat melepaskan kalor.\n\n**Analisis:** Pada pagi hari yang sejuk, uap air di udara bersentuhan dengan permukaan kaca atau daun yang dingin. Uap air melepaskan kalor, mendingin, lalu berubah menjadi titik-titik air yang menempel di permukaan tersebut. Peristiwa ini bukan hujan yang merembes, bukan es yang berubah menjadi padat, dan bukan kaca yang mencair.\n\n**Kesimpulan:** Titik-titik air terbentuk karena uap air mengembun setelah mendingin.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Kapur barus (kamper) yang diletakkan di dalam lemari pakaian lama-kelamaan mengecil dan habis, serta tercium bau harum di lemari tanpa meninggalkan cairan. Perubahan wujud yang dialami kapur barus adalah...',
      options: [
        'menguap, dari cair menjadi gas',
        'menyublim, dari padat menjadi gas',
        'mengkristal, dari gas menjadi padat',
        'mencair, dari padat menjadi cair'
      ],
      answer: 'B',
      hint: 'Zat padat langsung berubah menjadi gas tanpa menjadi cair dulu.',
      solution: '**Konsep:** Menyublim adalah perubahan wujud dari padat langsung menjadi gas tanpa melalui fase cair.\n\n**Analisis:** Kapur barus berwujud padat. Di dalam lemari, kapur barus makin mengecil dan habis serta menimbulkan bau harum, tetapi tidak meninggalkan cairan. Artinya, partikel kapur barus berubah langsung dari padat menjadi gas. Menguap berlangsung dari cair ke gas, mengkristal dari gas ke padat, dan mencair dari padat ke cair.\n\n**Kesimpulan:** Kapur barus mengalami menyublim.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah gelas ukur berisi 150 mL air. Ketika sebuah kelereng besar dimasukkan seluruhnya ke dasar gelas, permukaan air naik menjadi 190 mL. Volume kelereng tersebut adalah...',
      options: ['40 mL', '150 mL', '190 mL', '340 mL'],
      answer: 'A',
      hint: 'Volume benda = volume akhir dikurangi volume awal.',
      solution: '**Diketahui:** Volume air awal = $150\\ \\text{mL}$ dan volume air setelah kelereng dimasukkan = $190\\ \\text{mL}$.\n\n**Ditanya:** Volume kelereng.\n\n**Langkah Penyelesaian:**\n1. Kelereng yang tenggelam mendesak air sehingga kenaikan volume air sama dengan volume kelereng:\n$$V_{\\text{kelereng}} = V_{\\text{akhir}} - V_{\\text{awal}}$$\n2. Substitusikan nilai volume:\n$$V_{\\text{kelereng}} = 190\\ \\text{mL} - 150\\ \\text{mL} = 40\\ \\text{mL}$$\n\n**Kesimpulan:** Volume kelereng tersebut adalah $40\\ \\text{mL}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Pasangan perubahan wujud berikut yang terjadi karena zat melepaskan panas (didinginkan) adalah...',
      options: [
        'mencair dan menguap',
        'menguap dan menyublim',
        'mencair dan menyublim',
        'membeku dan mengembun'
      ],
      answer: 'D',
      hint: 'Saat didinginkan, wujud zat berubah dari gas ke cair atau cair ke padat.',
      solution: '**Konsep:** Perubahan wujud yang melepaskan kalor terjadi ketika zat didinginkan, yaitu dari cair ke padat atau dari gas ke cair.\n\n**Analisis:** Membeku adalah perubahan dari cair menjadi padat, sedangkan mengembun adalah perubahan dari gas menjadi cair. Keduanya melepaskan panas saat zat didinginkan. Sebaliknya, mencair, menguap, dan menyublim memerlukan kalor atau pemanasan karena wujudnya berubah ke arah yang lebih bebas.\n\n**Kesimpulan:** Pasangan perubahan wujud karena melepaskan panas adalah membeku dan mengembun.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Gambar menunjukkan hasil ukur termometer skala 0 sampai 100 °C pada tiga keadaan air: Keadaan 1 bersuhu 0 °C, Keadaan 2 bersuhu 30 °C, dan Keadaan 3 bersuhu 100 °C. Jika air pada Keadaan 3 terus dipanaskan, perubahan wujud yang berlangsung cepat adalah...',
      options: [
        'membeku menjadi es',
        'menguap menjadi uap air',
        'mengembun menjadi titik air',
        'menyublim menjadi padat'
      ],
      answer: 'B',
      hint: 'Pada suhu 100 °C, air mencapai titik didihnya.',
      solution: '**Konsep:** Pada suhu $100^\\circ\\text{C}$, air mencapai titik didihnya dan berubah wujud dari cair menjadi gas.\n\n**Analisis:** Keadaan 3 menunjukkan suhu air $100^\\circ\\text{C}$. Jika air pada keadaan ini terus dipanaskan, air menerima kalor dan mendidih. Gelembung uap terbentuk di seluruh bagian air lalu naik ke permukaan, sehingga air berubah cepat menjadi uap air. Membeku dan mengkristal terjadi saat pendinginan, sedangkan mengembun adalah gas menjadi cair.\n\n**Kesimpulan:** Perubahan wujud yang berlangsung cepat adalah menguap menjadi uap air.\n\nJawaban: **B**.',
      visual: {
        type: 'thermometer',
        props: {
          title: 'Suhu Air pada Tiga Keadaan',
          caption: '*Skala termometer Celsius dari 0 sampai 100',
          scales: [
            { name: 'Keadaan 1', bottom: '0', top: '100', reading: '0', level: 0.05 },
            { name: 'Keadaan 2', bottom: '0', top: '100', reading: '30', level: 0.3 },
            { name: 'Keadaan 3', bottom: '0', top: '100', reading: '100', level: 1.0 }
          ]
        }
      }
    }),
    soal({
      level: 'Tantangan',
      q: 'Di dalam ruang pembeku (freezer) kulkas yang sangat dingin, uap air di udara dapat langsung berubah menjadi lapisan bunga es tanpa menjadi cairan terlebih dahulu. Peristiwa ini merupakan contoh...',
      options: ['mengembun', 'membeku', 'mengkristal', 'menyublim'],
      answer: 'C',
      hint: 'Gas langsung berubah menjadi zat padat.',
      solution: '**Konsep:** Mengkristal atau deposisi adalah perubahan wujud dari gas langsung menjadi padat tanpa melalui fase cair.\n\n**Analisis:** Di dalam freezer yang sangat dingin, uap air di udara melepaskan kalor dan langsung berubah menjadi lapisan bunga es yang berwujud padat. Karena tidak terbentuk cairan terlebih dahulu, peristiwa ini bukan mengembun atau membeku. Menyublim adalah kebalikannya, yaitu padat langsung menjadi gas.\n\n**Kesimpulan:** Uap air yang langsung menjadi bunga es mengalami mengkristal.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Siti menggantung dua balon kempes yang sama berat di kedua ujung kayu seimbang. Setelah itu, satu balon ditiup hingga besar lalu digantung kembali di ujung yang sama. Hasilnya, sisi balon berisi udara turun lebih rendah. Kesimpulan yang paling tepat adalah...',
      options: [
        'udara atau gas memiliki massa',
        'balon yang ditiup kehilangan beratnya',
        'udara hanya menekan ke arah atas',
        'karet balon berubah menjadi zat padat yang lebih berat'
      ],
      answer: 'A',
      hint: 'Sisi yang turun pada timbangan menunjukkan sisi yang lebih berat.',
      solution: '**Konsep:** Setiap zat, termasuk gas, memiliki massa sehingga dapat menambah berat suatu wadah.\n\n**Analisis:** Kayu seimbang ketika kedua balon sama-sama kempes. Setelah satu balon ditiup, sisi balon tersebut turun lebih rendah. Timbangan miring ke sisi yang lebih berat, sehingga udara yang dimasukkan ke balon menambah massa pada sisi tersebut. Udara tidak menekan hanya ke atas dan karet balon tidak berubah menjadi zat padat.\n\n**Kesimpulan:** Udara atau gas memiliki massa.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Ibu menjemur dua handuk basah yang ukurannya sama. Handuk pertama dibentangkan lebar di bawah terik matahari, sedangkan handuk kedua dilipat dan ditaruh di tempat teduh. Handuk pertama jauh lebih cepat kering karena...',
      options: [
        'air di handuk pertama membeku terlebih dahulu',
        'handuk pertama terhindar dari kalor matahari',
        'permukaan yang luas dan suhu hangat mempercepat penguapan',
        'cahaya matahari mengubah air menjadi benda padat'
      ],
      answer: 'C',
      hint: 'Pakaian kering karena air di dalamnya menguap.',
      solution: '**Konsep:** Penguapan adalah perubahan wujud dari cair menjadi gas, dan kecepatannya dipengaruhi oleh luas permukaan serta suhu.\n\n**Analisis:** Air pada handuk mengering karena menguap. Handuk pertama dibentangkan sehingga luas permukaan air yang bersentuhan dengan udara lebih besar, dan diletakkan di bawah sinar matahari sehingga suhunya lebih hangat. Kedua faktor ini mempercepat penguapan. Handuk kedua dilipat dan berada di tempat teduh sehingga penguapannya lebih lambat.\n\n**Kesimpulan:** Permukaan yang luas dan suhu hangat mempercepat penguapan.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebongkah es batu diletakkan di dalam panci lalu dipanaskan di atas kompor hingga seluruhnya berubah menjadi air, dan terus dipanaskan sampai air mendidih serta habis menjadi uap. Urutan perubahan wujud yang terjadi adalah...',
      options: [
        'membeku lalu mengembun',
        'mengembun lalu menguap',
        'menyublim lalu membeku',
        'mencair lalu menguap'
      ],
      answer: 'D',
      hint: 'Es (padat) → air (cair) → uap air (gas).',
      solution: '**Konsep:** Pemanasan dapat mengubah wujud zat dari padat menjadi cair, lalu dari cair menjadi gas.\n\n**Analisis:** Es batu berwujud padat. Setelah dipanaskan, es menyerap kalor dan berubah menjadi air, peristiwa yang disebut mencair. Air yang terus dipanaskan hingga mendidih akan berubah menjadi uap air, peristiwa yang disebut menguap. Membeku, mengembun, dan menyublim tidak sesuai dengan urutan peristiwa pada soal.\n\n**Kesimpulan:** Urutan perubahan wujudnya adalah mencair lalu menguap.\n\nJawaban: **D**.'
    })
  ]
});
