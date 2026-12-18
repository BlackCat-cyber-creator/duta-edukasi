import { bab, soal } from '../author.js';

export default bab({
  grade: 7,
  number: 3,
  slug: 'suhu-kalor-pemuaian',
  title: 'Suhu, Kalor, dan Pemuaian',
  element: 'Energi dan perubahannya: kalor dan perpindahannya terhadap perubahan suhu',
  summary: {
    overview: 'Mengapa gelas kaca bisa retak jika dituangi air mendidih? Mengapa rel kereta diberi celah? Bab ini membahas suhu dan cara mengukurnya, kalor sebagai energi yang berpindah karena perbedaan suhu, cara kalor berpindah, serta pemuaian zat ketika dipanaskan.',
    coreConcepts: [
      'Suhu dan Termometer: Suhu menyatakan derajat panas atau dingin suatu benda; satuan SI-nya kelvin (K). Termometer bekerja berdasarkan pemuaian zat cair (raksa atau alkohol). Titik tetap bawah (es mencair) dan titik tetap atas (air mendidih): Celsius 0 dan 100, Reamur 0 dan 80, Fahrenheit 32 dan 212, Kelvin 273 dan 373.',
      'Konversi Skala Suhu: Perbandingan skala C : R : (F − 32) : (K − 273) = 5 : 4 : 9 : 5. Jadi $T_K = T_C + 273$, $T_R = \\frac{4}{5} T_C$, dan $T_F = \\frac{9}{5} T_C + 32$. Untuk termometer buatan X, gunakan perbandingan: $\\dfrac{X - X_{bawah}}{X_{atas} - X_{bawah}} = \\dfrac{C - 0}{100 - 0}$.',
      'Kalor dan Kalor Jenis: Kalor adalah energi yang berpindah dari benda bersuhu tinggi ke benda bersuhu rendah; satuannya joule (J). Kalor untuk menaikkan suhu: $Q = m \\times c \\times \\Delta T$, dengan $c$ kalor jenis (J/kg°C). Kalor jenis air 4.200 J/kg°C, artinya 1 kg air butuh 4.200 J untuk naik 1 °C.',
      'Kalor untuk Perubahan Wujud: Saat berubah wujud, suhu zat tetap walaupun terus diberi kalor. Kalor yang diperlukan $Q = m \\times L$ (kalor lebur atau kalor uap). Contoh: es 0 °C yang dipanaskan tetap 0 °C sampai seluruhnya mencair.',
      'Perpindahan Kalor: Konduksi adalah perpindahan kalor melalui zat tanpa disertai perpindahan partikel (sendok logam ikut panas). Konveksi disertai perpindahan partikel zat cair atau gas (air mendidih bergolak, angin darat dan angin laut). Radiasi tidak memerlukan zat perantara (panas matahari sampai ke bumi). Benda hitam dan kusam menyerap radiasi lebih baik daripada benda putih dan mengilap.',
      'Pemuaian Zat: Hampir semua zat memuai (bertambah ukuran) bila dipanaskan dan menyusut bila didinginkan. Pemuaian gas > zat cair > zat padat. Penerapan: celah pada sambungan rel dan jembatan, pemasangan kaca jendela yang diberi ruang, bimetal pada setrika otomatis dan alarm kebakaran, serta pemasangan ban besi roda pedati dalam keadaan panas.'
    ],
    keyFormulas: [
      { label: 'Perbandingan skala', formula: 'C : R : (F-32) : (K-273) = 5 : 4 : 9 : 5' },
      { label: 'Celsius ke Kelvin & Fahrenheit', formula: 'T_K = T_C + 273 \\qquad T_F = \\tfrac{9}{5}T_C + 32' },
      { label: 'Kalor perubahan suhu', formula: 'Q = m \\times c \\times \\Delta T' },
      { label: 'Kalor perubahan wujud', formula: 'Q = m \\times L' }
    ],
    workedExamples: [
      {
        title: 'Konversi Celsius ke Fahrenheit',
        problem: 'Suhu tubuh normal 37 °C. Berapa nilainya dalam skala Fahrenheit?',
        solution: '$T_F = \\tfrac{9}{5} \\times 37 + 32 = 66{,}6 + 32 = 98{,}6\\ ^\\circ\\text{F}$.'
      },
      {
        title: 'Termometer buatan',
        problem: 'Termometer X memiliki titik tetap bawah 20 °X dan titik tetap atas 220 °X. Jika termometer Celsius menunjukkan 30 °C, berapa angka pada termometer X?',
        solution: 'Rentang X = 220 − 20 = 200 skala, rentang Celsius = 100 skala.\n$\\dfrac{X - 20}{200} = \\dfrac{30}{100} \\Rightarrow X - 20 = 60 \\Rightarrow X = 80\\ ^\\circ\\text{X}$.'
      },
      {
        title: 'Menghitung kalor',
        problem: 'Berapa kalor yang diperlukan untuk memanaskan 2 kg air dari 25 °C menjadi 75 °C? (kalor jenis air 4.200 J/kg°C)',
        solution: '$\\Delta T = 75 - 25 = 50\\ ^\\circ\\text{C}$.\n$Q = m c \\Delta T = 2 \\times 4.200 \\times 50 = 420.000\\ \\text{J} = 420\\ \\text{kJ}$.'
      }
    ],
    misconceptions: [
      'Menganggap suhu dan kalor sama. Suhu adalah ukuran panas-dinginnya benda (°C, K); kalor adalah energi yang berpindah (joule).',
      'Mengira es yang sedang mencair suhunya naik. Selama berubah wujud, kalor dipakai untuk mengubah wujud sehingga suhunya tetap.',
      'Menulis Kelvin dengan derajat (°K). Penulisan yang benar adalah K tanpa tanda derajat.',
      'Menganggap jaket "memberi" panas. Jaket adalah isolator yang menghambat kalor tubuh berpindah ke udara, bukan sumber panas.'
    ],
    tutorTip: 'Untuk termometer apa pun, pakai satu rumus perbandingan: (nilai − titik bawah) dibagi (titik atas − titik bawah) bernilai sama di semua termometer.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Satuan suhu dalam Sistem Internasional (SI) adalah...',
      options: ['celsius', 'kelvin', 'fahrenheit', 'joule'],
      answer: 'B',
      hint: 'Suhu termasuk besaran pokok.',
      solution: '**Konsep:** Suhu adalah besaran pokok yang menyatakan derajat panas atau dinginnya suatu benda. Setiap besaran pokok memiliki satuan baku dalam Sistem Internasional (SI).\n\n**Analisis:** Satuan SI untuk suhu adalah kelvin (K). Skala Celsius, Fahrenheit, dan Reamur merupakan satuan suhu yang umum dipakai sehari-hari, tetapi bukan satuan SI. Joule adalah satuan energi atau kalor, bukan satuan suhu. Hubungan skala Celsius dan Kelvin adalah $T_K = T_C + 273$.\n\n**Kesimpulan:** Satuan suhu dalam Sistem Internasional adalah kelvin.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Ujung sendok logam yang dicelupkan ke dalam teh panas lama-kelamaan ikut terasa panas. Perpindahan kalor ini terjadi secara...',
      options: ['konveksi', 'radiasi', 'konduksi', 'isolasi'],
      answer: 'C',
      hint: 'Kalor merambat melalui logam tanpa partikel logamnya berpindah.',
      solution: '**Konsep:** Kalor dapat berpindah melalui tiga cara, yaitu konduksi (perpindahan melalui zat perantara tanpa perpindahan partikel zat), konveksi (melalui perpindahan partikel zat), dan radiasi (tanpa zat perantara).\n\n**Analisis:** Ujung sendok logam yang dicelupkan ke teh panas ikut panas karena kalor merambat dari bagian sendok yang panas ke bagian yang lebih dingin melalui logam. Partikel-partikel logam tidak ikut berpindah, hanya energi kalor yang diteruskan melalui getaran partikel. Peristiwa ini merupakan konduksi. Konveksi melibatkan perpindahan zat cair atau gas, sedangkan radiasi tidak memerlukan zat perantara.\n\n**Kesimpulan:** Perpindahan kalor pada sendok logam tersebut terjadi secara konduksi.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Panas sinar matahari dapat sampai ke bumi walaupun melewati ruang hampa. Perpindahan kalor ini disebut...',
      options: ['radiasi', 'konduksi', 'konveksi', 'pemuaian'],
      answer: 'A',
      hint: 'Perpindahan kalor yang tidak memerlukan zat perantara.',
      solution: '**Konsep:** Radiasi adalah perpindahan kalor dalam bentuk gelombang elektromagnetik yang tidak memerlukan zat perantara. Konduksi dan konveksi memerlukan zat perantara.\n\n**Analisis:** Panas dari sinar matahari dapat mencapai bumi walaupun antara matahari dan bumi terdapat ruang hampa udara. Karena tidak ada zat perantara di ruang hampa, kalor berpindah secara radiasi berupa gelombang elektromagnetik. Peristiwa ini bukan konduksi atau konveksi karena keduanya memerlukan partikel zat, dan pemuaian adalah perubahan ukuran benda akibat suhu, bukan cara perpindahan kalor.\n\n**Kesimpulan:** Perpindahan kalor dari matahari ke bumi disebut radiasi.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sambungan rel kereta api diberi celah. Tujuannya adalah...',
      options: [
        'agar kereta dapat melaju lebih cepat',
        'agar rel tidak melengkung ketika memuai pada siang hari yang panas',
        'agar air hujan dapat mengalir',
        'agar rel lebih mudah dipasang'
      ],
      answer: 'B',
      hint: 'Besi memuai saat panas.',
      solution: '**Konsep:** Zat padat akan memuai ketika dipanaskan dan menyusut ketika didinginkan. Agar pemuaian tidak menimbulkan kerusakan, sambungan antarbagian rel dibuat dengan celah.\n\n**Analisis:** Pada siang hari yang panas, rel besi menyerap kalor dan memuai sehingga panjangnya bertambah. Celah pada sambungan rel menyediakan ruang untuk pemuaian tersebut sehingga rel tidak saling mendesak dan tidak melengkung. Celah ini bukan untuk mempercepat kereta, mengalirkan air hujan, atau memudahkan pemasangan, melainkan untuk mencegah kerusakan akibat pemuaian.\n\n**Kesimpulan:** Celah pada sambungan rel kereta api bertujuan agar rel tidak melengkung ketika memuai pada siang hari yang panas.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Suhu 30 °C jika dinyatakan dalam skala kelvin adalah...',
      options: ['243 K', '273 K', '330 K', '303 K'],
      answer: 'D',
      hint: '$T_K = T_C + 273$.',
      solution: '**Diketahui:**\n- Suhu $T_C = 30\\,^\\circ\\text{C}$\n- Hubungan skala Celsius dan Kelvin: $T_K = T_C + 273$\n\n**Ditanya:** Suhu dalam skala kelvin.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus konversi Celsius ke Kelvin:\n$$T_K = T_C + 273$$\n2. Substitusikan nilai suhu Celsius:\n$$T_K = 30 + 273 = 303\\ \\text{K}$$\n\n**Kesimpulan:** Suhu $30\\,^\\circ\\text{C}$ sama dengan 303 K.\n\nJawaban: **D**.',
      visual: {
        type: 'thermometer',
        props: {
          title: 'Celsius dan Kelvin',
          caption: '*Kedua termometer dicelupkan ke zat yang sama',
          scales: [
            { name: 'Celsius', bottom: '0', top: '100', reading: '30', level: 0.3 },
            { name: 'Kelvin', bottom: '273', top: '373', reading: '?', level: 0.3 }
          ]
        }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Suhu sebuah ruangan 25 °C. Jika diukur dengan termometer Fahrenheit, suhunya adalah...',
      options: ['45 °F', '57 °F', '77 °F', '13 °F'],
      answer: 'C',
      hint: '$T_F = \\tfrac{9}{5}T_C + 32$.',
      solution: '**Diketahui:**\n- Suhu $T_C = 25\\,^\\circ\\text{C}$\n- Rumus konversi Celsius ke Fahrenheit: $T_F = \\frac{9}{5}T_C + 32$\n\n**Ditanya:** Suhu dalam skala Fahrenheit.\n\n**Langkah Penyelesaian:**\n1. Substitusikan nilai suhu Celsius ke dalam rumus konversi:\n$$T_F = \\frac{9}{5} \\times 25 + 32$$\n2. Hitung perkalian terlebih dahulu:\n$$\\frac{9}{5} \\times 25 = 45$$\n3. Tambahkan 32 untuk memperoleh hasil akhir:\n$$T_F = 45 + 32 = 77\\,^\\circ\\text{F}$$\n\n**Kesimpulan:** Suhu ruangan $25\\,^\\circ\\text{C}$ sama dengan $77\\,^\\circ\\text{F}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Suhu air 60 °C. Dalam skala Reamur, suhu tersebut adalah...',
      options: ['48 °R', '75 °R', '80 °R', '140 °R'],
      answer: 'A',
      hint: '$T_R = \\tfrac{4}{5}T_C$.',
      solution: '**Diketahui:**\n- Suhu air $T_C = 60\\,^\\circ\\text{C}$\n- Rumus konversi Celsius ke Reamur: $T_R = \\frac{4}{5}T_C$\n\n**Ditanya:** Suhu dalam skala Reamur.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus konversi Celsius ke Reamur:\n$$T_R = \\frac{4}{5} \\times T_C$$\n2. Substitusikan nilai suhu Celsius:\n$$T_R = \\frac{4}{5} \\times 60$$\n3. Lakukan perkalian:\n$$T_R = 4 \\times 12 = 48\\,^\\circ\\text{R}$$\n\n**Kesimpulan:** Suhu air $60\\,^\\circ\\text{C}$ sama dengan $48\\,^\\circ\\text{R}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Air yang dipanaskan dalam panci bergerak naik-turun membentuk arus. Peristiwa yang prinsipnya sama dengan perpindahan kalor tersebut adalah...',
      options: ['terjadinya angin laut pada siang hari', 'tangan terasa hangat di dekat api unggun', 'gagang panci logam menjadi panas', 'es batu mencair di telapak tangan'],
      answer: 'A',
      hint: 'Pada peristiwa di soal, zat perantaranya ikut berpindah.',
      solution: '**Konsep:** Konveksi adalah perpindahan kalor yang disertai perpindahan partikel zat perantara. Pada zat cair dan gas, bagian yang dipanaskan menjadi lebih ringan sehingga naik, lalu bagian yang lebih dingin turun menggantikannya.\n\n**Analisis:** Gerakan air naik-turun dalam panci yang dipanaskan merupakan konveksi. Peristiwa yang prinsipnya sama adalah terjadinya angin laut pada siang hari: udara di atas darat lebih cepat panas sehingga naik, sedangkan udara dingin dari laut bergerak ke darat menggantikannya. Tangan hangat di dekat api unggun adalah radiasi, gagang panci logam yang panas adalah konduksi, dan es mencair di telapak tangan terjadi karena perpindahan kalor secara konduksi.\n\n**Kesimpulan:** Peristiwa yang prinsipnya sama dengan perpindahan kalor secara konveksi adalah terjadinya angin laut pada siang hari.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Kalor yang diperlukan untuk menaikkan suhu 1 kg air dari 20 °C menjadi 30 °C adalah... (kalor jenis air 4.200 J/kg°C)',
      options: ['4.200 J', '42.000 J', '420 J', '126.000 J'],
      answer: 'B',
      hint: '$Q = m \\times c \\times \\Delta T$.',
      solution: '**Diketahui:**\n- Massa air $m = 1\\ \\text{kg}$\n- Suhu awal $T_1 = 20\\,^\\circ\\text{C}$ dan suhu akhir $T_2 = 30\\,^\\circ\\text{C}$\n- Kalor jenis air $c = 4.200\\ \\text{J/kg}^\\circ\\text{C}$\n\n**Ditanya:** Kalor yang diperlukan ($Q$).\n\n**Langkah Penyelesaian:**\n1. Hitung perubahan suhu air:\n$$\\Delta T = T_2 - T_1 = 30 - 20 = 10\\,^\\circ\\text{C}$$\n2. Gunakan rumus kalor:\n$$Q = m \\times c \\times \\Delta T$$\n3. Substitusikan nilai besaran ke dalam rumus:\n$$Q = 1\\ \\text{kg} \\times 4.200\\ \\text{J/kg}^\\circ\\text{C} \\times 10\\,^\\circ\\text{C} = 42.000\\ \\text{J}$$\n\n**Kesimpulan:** Kalor yang diperlukan untuk menaikkan suhu 1 kg air tersebut adalah 42.000 J.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Pada saat es bersuhu 0 °C dipanaskan sampai seluruhnya mencair, suhunya tetap 0 °C. Hal ini terjadi karena...',
      options: [
        'termometer tidak dapat mengukur suhu es',
        'kalor yang diberikan hilang ke udara',
        'kalor digunakan untuk mengubah wujud es menjadi air',
        'es tidak dapat menyerap kalor'
      ],
      answer: 'C',
      hint: 'Ingat kalor lebur.',
      solution: '**Konsep:** Kalor lebur adalah kalor yang diperlukan untuk mengubah 1 kg zat dari wujud padat menjadi cair pada titik leburnya tanpa perubahan suhu. Selama berubah wujud, kalor yang diserap tidak digunakan untuk menaikkan suhu.\n\n**Analisis:** Ketika es bersuhu $0\\,^\\circ\\text{C}$ dipanaskan, es menyerap kalor. Kalor tersebut tidak menaikkan suhu, melainkan digunakan untuk melemahkan ikatan antarpartikel sehingga wujud es berubah menjadi air. Suhu tetap $0\\,^\\circ\\text{C}$ sampai seluruh es mencair. Setelah semua es menjadi air, kalor yang terus diberikan baru akan menaikkan suhu air.\n\n**Kesimpulan:** Suhu es tetap $0\\,^\\circ\\text{C}$ selama mencair karena kalor digunakan untuk mengubah wujud es menjadi air.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Termometer X memiliki titik tetap bawah −10 °X dan titik tetap atas 110 °X. Jika termometer Celsius menunjukkan 40 °C, termometer X menunjukkan...',
      options: ['38 °X', '48 °X', '30 °X', '50 °X'],
      answer: 'A',
      hint: '$\\dfrac{X - (-10)}{110 - (-10)} = \\dfrac{40}{100}$.',
      solution: '**Diketahui:**\n- Titik tetap bawah termometer X = $-10\\,^\\circ\\text{X}$\n- Titik tetap atas termometer X = $110\\,^\\circ\\text{X}$\n- Suhu yang diukur pada termometer Celsius = $40\\,^\\circ\\text{C}$\n\n**Ditanya:** Suhu yang ditunjukkan termometer X.\n\n**Langkah Penyelesaian:**\n1. Gunakan perbandingan skala dengan titik tetap masing-masing termometer:\n$$\\frac{X - (-10)}{110 - (-10)} = \\frac{40 - 0}{100 - 0}$$\n2. Sederhanakan rentang skala termometer X:\n$$\\frac{X + 10}{120} = \\frac{40}{100}$$\n3. Kalikan silang untuk mencari nilai X:\n$$X + 10 = \\frac{40}{100} \\times 120 = 48$$\n4. Kurangi 10 dari kedua ruas:\n$$X = 48 - 10 = 38$$\n\n**Kesimpulan:** Termometer X akan menunjukkan $38\\,^\\circ\\text{X}$.\n\nJawaban: **A**.',
      visual: {
        type: 'thermometer',
        props: {
          title: 'Termometer Celsius dan Termometer X',
          caption: '*Kedua termometer mengukur zat yang sama',
          scales: [
            { name: 'Celsius', bottom: '0', top: '100', reading: '40', level: 0.4 },
            { name: 'Termometer X', bottom: '−10', top: '110', reading: '?', level: 0.4 }
          ]
        }
      }
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebanyak 500 g air bersuhu 20 °C dipanaskan hingga 80 °C. Kalor jenis air 4.200 J/kg°C. Kalor yang diperlukan adalah...',
      options: ['126 kJ', '252 kJ', '168 kJ', '1.260 kJ'],
      answer: 'A',
      hint: 'Ubah 500 g menjadi kilogram terlebih dahulu.',
      solution: '**Diketahui:**\n- Massa air $m = 500\\ \\text{g} = 0{,}5\\ \\text{kg}$\n- Suhu awal $T_1 = 20\\,^\\circ\\text{C}$ dan suhu akhir $T_2 = 80\\,^\\circ\\text{C}$\n- Kalor jenis air $c = 4.200\\ \\text{J/kg}^\\circ\\text{C}$\n\n**Ditanya:** Kalor yang diperlukan ($Q$).\n\n**Langkah Penyelesaian:**\n1. Ubah massa ke satuan kilogram dan hitung perubahan suhu:\n$$m = 0{,}5\\ \\text{kg}, \\quad \\Delta T = 80 - 20 = 60\\,^\\circ\\text{C}$$\n2. Gunakan rumus kalor:\n$$Q = m \\times c \\times \\Delta T$$\n3. Substitusikan nilai besaran dan hitung:\n$$Q = 0{,}5 \\times 4.200 \\times 60 = 126.000\\ \\text{J}$$\n4. Ubah ke satuan kilojoule dengan membagi 1.000:\n$$Q = 126\\ \\text{kJ}$$\n\n**Kesimpulan:** Kalor yang diperlukan adalah 126 kJ.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Dua benda bermassa sama, A dan B, menerima kalor yang sama besar. Suhu A naik 10 °C, sedangkan suhu B naik 20 °C. Kesimpulan yang benar adalah...',
      options: [
        'kalor jenis A sama dengan kalor jenis B',
        'kalor jenis A dua kali kalor jenis B',
        'kalor jenis B dua kali kalor jenis A',
        'massa A lebih besar daripada massa B'
      ],
      answer: 'B',
      hint: 'Dari $Q = m c \\Delta T$, jika Q dan m sama, maka $c$ berbanding terbalik dengan $\\Delta T$.',
      solution: '**Konsep:** Berdasarkan rumus kalor $Q = m \\times c \\times \\Delta T$, jika kalor $Q$ dan massa $m$ sama, maka kalor jenis $c$ berbanding terbalik dengan kenaikan suhu $\\Delta T$.\n\n**Analisis:** Diketahui $Q_A = Q_B$ dan $m_A = m_B$, maka $c_A \\times \\Delta T_A = c_B \\times \\Delta T_B$. Dengan $\\Delta T_A = 10\\,^\\circ\\text{C}$ dan $\\Delta T_B = 20\\,^\\circ\\text{C}$, diperoleh $c_A \\times 10 = c_B \\times 20$, sehingga $c_A = 2c_B$. Zat dengan kalor jenis lebih besar lebih sulit mengalami kenaikan suhu, sehingga kenaikan suhunya lebih kecil bila menerima kalor yang sama.\n\n**Kesimpulan:** Kalor jenis A dua kali kalor jenis B.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Keping bimetal terbuat dari kuningan dan besi yang dikeling. Kuningan lebih mudah memuai daripada besi. Saat dipanaskan, keping bimetal akan...',
      options: [
        'tetap lurus',
        'melengkung ke arah kuningan',
        'memendek ke arah kuningan',
        'melengkung ke arah besi'
      ],
      answer: 'D',
      hint: 'Logam yang memuai lebih panjang berada di sisi luar lengkungan.',
      solution: '**Konsep:** Keping bimetal terdiri dari dua logam berbeda yang dikeling menjadi satu. Ketika dipanaskan, logam yang lebih mudah memuai akan bertambah panjang lebih banyak dan berada di sisi luar lengkungan, sehingga keping melengkung ke arah logam yang lebih sukar memuai.\n\n**Analisis:** Kuningan lebih mudah memuai daripada besi. Saat dipanaskan, kuningan memanjang lebih banyak daripada besi. Karena keduanya terikat menjadi satu keping, kuningan menempati sisi luar lengkungan dan besi berada di sisi dalam, sehingga bimetal melengkung ke arah besi. Keping tidak tetap lurus dan tidak memendek karena suhu naik menyebabkan pemuaian.\n\n**Kesimpulan:** Saat dipanaskan, keping bimetal melengkung ke arah besi.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Rani memiliki dua kaleng minuman yang sama: satu dicat hitam kusam, satu dicat putih mengilap. Keduanya berisi air dingin dan dijemur bersamaan di bawah matahari. Setelah 30 menit, hasil yang paling mungkin adalah...',
      options: [
        'suhu air di kedua kaleng sama',
        'air di kaleng putih lebih hangat karena memantulkan panas ke dalam',
        'air di kaleng hitam lebih hangat karena menyerap radiasi lebih baik',
        'air di kaleng hitam membeku'
      ],
      answer: 'C',
      hint: 'Warna permukaan memengaruhi penyerapan radiasi.',
      solution: '**Konsep:** Perpindahan kalor secara radiasi dipengaruhi oleh warna dan sifat permukaan benda. Permukaan hitam dan kusam merupakan penyerap radiasi kalor yang baik, sedangkan permukaan putih dan mengilap lebih banyak memantulkan radiasi.\n\n**Analisis:** Kedua kaleng berisi air dingin dan dijemur bersamaan di bawah matahari, sehingga menerima radiasi matahari. Kaleng hitam kusam menyerap sebagian besar radiasi matahari sehingga air di dalamnya lebih cepat menerima kalor dan menjadi lebih hangat. Kaleng putih mengilap memantulkan lebih banyak radiasi sehingga airnya lebih lambat hangat. Air di kaleng hitam tidak membeku karena menerima kalor, bukan kehilangan kalor.\n\n**Kesimpulan:** Air di kaleng hitam lebih hangat karena permukaan hitam kusam menyerap radiasi lebih baik.\n\nJawaban: **C**.'
    })
  ]
});
