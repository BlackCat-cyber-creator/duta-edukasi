import { bab, soal } from '../author.js';

export default bab({
  grade: 11,
  number: 2,
  slug: 'momentum-impuls-dan-tumbukan',
  title: 'Momentum, Impuls, dan Tumbukan',
  element: 'Pemahaman Fisika: mekanika, momentum, impuls, dan tumbukan',
  summary: {
    overview: 'Saat bermain biliar, meluncurkan roket ke luar angkasa, atau merancang zona remuk dan kantung udara pada kendaraan modern, hukum fisika yang bekerja adalah momentum dan impuls. Bab ini mengupas besaran vektor momentum linear, teorema impuls-momentum beserta interpretasi luas grafik gaya terhadap waktu, hukum kekekalan momentum pada sistem terisolasi, analisis tiga jenis tumbukan lewat koefisien restitusi, serta penerapannya pada keselamatan berkendara dan propulsi roket.',
    coreConcepts: [
      'Momentum Linear: Momentum linear ($\\vec{p}$) adalah ukuran kelembaman gerak suatu benda yang didefinisikan sebagai hasil kali massa dan kecepatannya: $\\vec{p} = m\\vec{v}$, bersatuan $\\text{kg}\\cdot\\text{m/s}$. Karena kecepatan merupakan vektor, arah momentum selalu searah dengan kecepatan benda dan tanda positif/negatif wajib diperhatikan pada gerak satu dimensi.',
      'Impuls dan Teorema Impuls-Momentum: Impuls ($\\vec{I}$) merupakan hasil kali gaya rata-rata dengan selang waktu kerjanya: $\\vec{I} = \\vec{F}\\Delta t$, yang secara grafis sama dengan luas daerah di bawah kurva grafik $F\\text{--}t$. Menurut teorema impuls-momentum, impuls total yang bekerja pada benda sama dengan perubahan momentumnya: $\\vec{I} = \\Delta\\vec{p} = m(\\vec{v}_t - \\vec{v}_0)$.',
      'Hukum Kekekalan Momentum Linear: Jika resultan gaya luar yang bekerja pada sistem bernilai nol (sistem terisolasi), momentum total sistem selalu tetap sebelum dan sesudah interaksi: $m_1\\vec{v}_1 + m_2\\vec{v}_2 = m_1\\vec{v}_1\' + m_2\\vec{v}_2\'$. Prinsip ini menjelaskan gerak tolak balik (recoil) senapan serta peristiwa ledakan atau pelontaran massa.',
      'Koefisien Restitusi dan Jenis Tumbukan: Tingkat kelentingan tumbukan dua benda dinyatakan oleh koefisien restitusi $e = -\\dfrac{v_1\' - v_2\'}{v_1 - v_2}$. Pada tumbukan lenting sempurna ($e = 1$), momentum dan energi kinetik total sama-sama kekal. Pada tumbukan lenting sebagian ($0 < e < 1$), sebagian energi kinetik hilang menjadi panas atau bunyi. Pada tumbukan tidak lenting sama sekali ($e = 0$), kedua benda menyatu setelah bertumbukan ($v_1\' = v_2\' = v\'$).',
      'Keselamatan Kendaraan dan Propulsi Roket: Pada peristiwa benturan dengan perubahan momentum $\\Delta\\vec{p}$ tertentu hingga berhenti, kantung udara (airbag), helm berlapis busa, dan zona remuk mobil memperpanjang selang waktu kontak $\\Delta t$ sehingga gaya rata-rata $F = \\Delta p / \\Delta t$ berkurang drastis. Sementara itu, roket terdorong maju oleh gaya dorong (thrust) sebesar $F = v_{\\text{gas}}\\dfrac{\\Delta m}{\\Delta t}$ akibat menyemburkan gas pembakaran ke belakang.'
    ],
    keyFormulas: [
      { label: 'Momentum linear', formula: '\\vec{p} = m\\vec{v}' },
      { label: 'Impuls & perubahan momentum', formula: '\\vec{I} = \\vec{F}\\Delta t = \\Delta\\vec{p} = m(\\vec{v}_t - \\vec{v}_0)' },
      { label: 'Kekekalan momentum', formula: 'm_1\\vec{v}_1 + m_2\\vec{v}_2 = m_1\\vec{v}_1\' + m_2\\vec{v}_2\'' },
      { label: 'Koefisien restitusi', formula: 'e = -\\dfrac{v_1\' - v_2\'}{v_1 - v_2} \\qquad (0 \\le e \\le 1)' },
      { label: 'Tumbukan tidak lenting sama sekali', formula: 'm_1\\vec{v}_1 + m_2\\vec{v}_2 = (m_1 + m_2)\\vec{v}\'' }
    ],
    workedExamples: [
      {
        title: 'Impuls bola yang memantul',
        problem: 'Sebuah bola bermassa $0{,}4\\text{ kg}$ melaju horizontal ke kanan dengan kelajuan $15\\text{ m/s}$ lalu menumbuk dinding dan memantul ke kiri dengan kelajuan $10\\text{ m/s}$. Jika waktu sentuh bola dengan dinding $0{,}02\\text{ s}$, hitung besar impuls dan gaya rata-rata dinding pada bola.',
        solution: 'Tetapkan arah ke kanan positif, sehingga $v_1 = +15\\text{ m/s}$ dan $v_2 = -10\\text{ m/s}$.\n$I = m(v_2 - v_1) = 0{,}4(-10 - 15) = -10\\text{ N}\\cdot\\text{s}$ (besar impuls $10\\text{ N}\\cdot\\text{s}$ ke kiri).\nGaya rata-rata: $F = \\dfrac{|I|}{\\Delta t} = \\dfrac{10}{0{,}02} = 500\\text{ N}$.'
      },
      {
        title: 'Tumbukan lenting sempurna ($e = 1$)',
        problem: 'Benda A ($m_1 = 2\\text{ kg}$, $v_1 = 6\\text{ m/s}$ ke kanan) menumbuk benda B ($m_2 = 4\\text{ kg}$) yang diam di lantai licin secara lenting sempurna. Tentukan kecepatan masing-masing benda setelah tumbukan.',
        solution: 'Kekekalan momentum: $2(6) + 4(0) = 2v_1\' + 4v_2\' \\Rightarrow v_1\' + 2v_2\' = 6$.\nKoefisien restitusi ($e = 1$): $v_2\' - v_1\' = v_1 - v_2 = 6$.\nJumlahkan kedua persamaan: $3v_2\' = 12 \\Rightarrow v_2\' = 4\\text{ m/s}$ (ke kanan) dan $v_1\' = 4 - 6 = -2\\text{ m/s}$ ($2\\text{ m/s}$ ke kiri).'
      },
      {
        title: 'Energi kinetik yang hilang pada tumbukan tak lenting',
        problem: 'Sebutir peluru bermassa $0{,}02\\text{ kg}$ bergerak mendatar dengan kelajuan $200\\text{ m/s}$ menumbuk dan bersarang dalam balok kayu bermassa $1{,}98\\text{ kg}$ yang diam di bidang licin. Hitung kecepatan balok setelah tertumbuk dan energi kinetik yang hilang.',
        solution: 'Kekekalan momentum: $0{,}02(200) = (0{,}02 + 1{,}98)v\' \\Rightarrow v\' = \\dfrac{4}{2} = 2\\text{ m/s}$.\nEnergi kinetik awal: $E_{k,\\text{awal}} = \\tfrac{1}{2}(0{,}02)(200^2) = 400\\text{ J}$.\nEnergi kinetik akhir: $E_{k,\\text{akhir}} = \\tfrac{1}{2}(2)(2^2) = 4\\text{ J}$.\nEnergi kinetik yang hilang menjadi kalor/bunyi: $\\Delta E_k = 400 - 4 = 396\\text{ J}$.'
      }
    ],
    misconceptions: [
      'Mengabaikan tanda arah vektor kecepatan saat menghitung impuls benda yang memantul. Jika benda memantul berbalik arah, kelajuannya justru dijumlahkan dalam $\\Delta p = m(v_2 - v_1)$, bukan dikurangkan.',
      'Menganggap energi kinetik selalu kekal dalam semua tumbukan. Energi kinetik hanya kekal pada tumbukan lenting sempurna ($e = 1$), sedangkan momentum total selalu kekal untuk semua jenis tumbukan pada sistem terisolasi.',
      'Mengira kantung udara (airbag) memperkecil impuls tabrakan. Impuls yang dibutuhkan untuk menghentikan penumpang tetap sama; airbag bekerja dengan memperpanjang selang waktu kontak $\\Delta t$ agar gaya benturan rata-rata mengecil.'
    ],
    tutorTip: 'Selalu tetapkan satu arah positif (misalnya ke kanan) sebelum menulis persamaan momentum atau impuls. Pada tumbukan lenting sempurna ($e = 1$), gunakan dua persamaan cepat: kekekalan momentum dan $v_1 + v_1\' = v_2 + v_2\'$.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Sebuah truk bermassa $2.000\\text{ kg}$ bergerak lurus ke timur dengan kelajuan $15\\text{ m/s}$. Besar momentum linear truk tersebut adalah...',
      options: ['15.000 kg·m/s', '20.000 kg·m/s', '30.000 kg·m/s', '45.000 kg·m/s'],
      answer: 'C',
      hint: 'Gunakan definisi momentum linear $p = m \\times v$.',
      solution: '**Diketahui:**\n- Massa truk $m = 2.000\\text{ kg}$\n- Kelajuan truk $v = 15\\text{ m/s}$ ke timur\n\n**Ditanya:** Besar momentum linear truk ($p$).\n\n**Langkah Penyelesaian:**\n1. Momentum linear didefinisikan sebagai hasil kali massa dan kecepatan:\n$$p = m v$$\n2. Substitusi nilai dengan satuan:\n$$p = 2.000\\text{ kg} \\times 15\\text{ m/s} = 30.000\\text{ kg}\\cdot\\text{m/s}$$\n3. Arah momentum sama dengan arah kecepatan, yaitu ke timur.\n\n**Kesimpulan:** Besar momentum linear truk adalah $30.000\\text{ kg}\\cdot\\text{m/s}$ berarah ke timur.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Penggunaan kantung udara (airbag) dan zona remuk (crumple zone) pada mobil modern bertujuan mengurangi risiko cedera saat tabrakan dengan cara...',
      options: [
        'memperpanjang selang waktu kontak saat tumbukan sehingga gaya rata-rata menjadi lebih kecil',
        'mengurangi perubahan momentum total penumpang hingga bernilai nol',
        'memperbesar impuls yang diterima pengemudi agar terpental lebih cepat',
        'menghilangkan energi kinetik mobil sebelum terjadi pengereman'
      ],
      answer: 'A',
      hint: 'Ingat hubungan $F_{\\text{rata-rata}} = \\Delta p / \\Delta t$ untuk perubahan momentum yang tetap.',
      solution: '**Konsep:** Impuls yang diterima benda sama dengan perubahan momentumnya, $I = F_{\\text{rata-rata}} \\Delta t = \\Delta p$. Bila perubahan momentum $\\Delta p$ tetap, memperpanjang selang waktu kontak $\\Delta t$ akan memperkecil gaya rata-rata yang bekerja.\n\n**Analisis:** Saat tabrakan, penumpang harus dihentikan sehingga perubahan momentumnya pada dasarnya tetap. Kantung udara (airbag) dan zona remuk (crumple zone) dirancang untuk memperpanjang selang waktu kontak saat tumbukan. Dengan $\\Delta t$ yang lebih lama, gaya benturan rata-rata $F = \\Delta p / \\Delta t$ menjadi lebih kecil sehingga risiko cedera berkurang. Pilihan lain keliru karena perubahan momentum total tidak diubah menjadi nol oleh airbag, impuls tidak diperbesar, dan energi kinetik tidak dihilangkan sebelum pengereman.\n\n**Kesimpulan:** Airbag dan crumple zone mengurangi gaya benturan dengan memperpanjang waktu kontak saat tumbukan.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pada peristiwa tumbukan tidak lenting sama sekali ($e = 0$) antara dua benda dalam sistem terisolasi, besaran yang selalu kekal dan ciri geraknya setelah bertumbukan adalah...',
      options: [
        'energi kinetik total kekal dan kedua benda terpental berlawanan arah',
        'momentum tidak kekal dan kecepatan akhir kedua benda selalu nol',
        'energi kinetik dan momentum sama-sama bertambah setelah tumbukan',
        'momentum total sistem kekal dan kedua benda menyatu bergerak dengan kecepatan sama'
      ],
      answer: 'D',
      hint: 'Nilai $e = 0$ berarti beda kecepatan setelah tumbukan ($v_1\' - v_2\'$) bernilai nol.',
      solution: '**Konsep:** Pada tumbukan tidak lenting sama sekali, koefisien restitusi $e = 0$. Artinya, setelah tumbukan tidak ada kecepatan relatif antara kedua benda, sehingga keduanya menyatu dan bergerak bersama dengan kecepatan akhir yang sama.\n\n**Analisis:** Dalam sistem terisolasi (tidak ada gaya luar), hukum kekekalan momentum selalu berlaku:\n$$m_1 v_1 + m_2 v_2 = (m_1 + m_2) v\'$$\nEnergi kinetik total tidak kekal; sebagian energi kinetik berubah menjadi panas, bunyi, dan deformasi benda. Oleh karena itu, momentum total sistem kekal, sedangkan kedua benda menyatu dengan kecepatan yang sama setelah tumbukan.\n\n**Kesimpulan:** Ciri tumbukan tidak lenting sama sekali adalah momentum total kekal dan kedua benda bergerak bersama dengan kecepatan sama.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sebuah benda bermassa $2\\text{ kg}$ mula-mula diam di atas bidang datar licin, lalu didorong oleh gaya tetap $12\\text{ N}$ selama $3\\text{ s}$. Kelajuan benda setelah didorong adalah...',
      options: ['6 m/s', '18 m/s', '24 m/s', '36 m/s'],
      answer: 'B',
      hint: 'Samakan impuls $F\\Delta t$ dengan perubahan momentum $m(v_t - v_0)$.',
      solution: '**Diketahui:**\n- Massa benda $m = 2\\text{ kg}$\n- Gaya tetap $F = 12\\text{ N}$\n- Selang waktu gaya bekerja $\\Delta t = 3\\text{ s}$\n- Kelajuan awal $v_0 = 0$ (mula-mula diam)\n\n**Ditanya:** Kelajuan benda setelah didorong ($v_t$).\n\n**Langkah Penyelesaian:**\n1. Impuls yang diberikan gaya tetap sama dengan perubahan momentum:\n$$I = F \\Delta t = \\Delta p = m(v_t - v_0)$$\n2. Hitung impuls:\n$$F \\Delta t = 12\\text{ N} \\times 3\\text{ s} = 36\\text{ N}\\cdot\\text{s}$$\n3. Substitusi ke persamaan momentum untuk mencari $v_t$:\n$$36\\text{ N}\\cdot\\text{s} = 2\\text{ kg} \\times (v_t - 0) \\Rightarrow v_t = \\frac{36\\text{ N}\\cdot\\text{s}}{2\\text{ kg}} = 18\\text{ m/s}$$\n\n**Kesimpulan:** Setelah didorong selama $3\\text{ s}$, kelajuan benda menjadi $18\\text{ m/s}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sebutir peluru bermassa $0{,}04\\text{ kg}$ ditembakkan mendatar dengan kelajuan $250\\text{ m/s}$ dari sepucuk senapan bermassa $2\\text{ kg}$ yang mula-mula diam. Kelajuan hentakan (recoil) senapan ke belakang sesaat setelah peluru keluar adalah...',
      options: ['2,5 m/s', '10 m/s', '5 m/s', '20 m/s'],
      answer: 'C',
      hint: 'Momentum total awal nol, sehingga $m_p v_p + m_s v_s\' = 0$.',
      solution: '**Diketahui:**\n- Massa peluru $m_p = 0{,}04\\text{ kg}$\n- Kelajuan peluru $v_p = 250\\text{ m/s}$\n- Massa senapan $m_s = 2\\text{ kg}$\n- Senapan mula-mula diam, $v_s = 0$\n\n**Ditanya:** Besar kelajuan hentakan senapan ke belakang ($v_s\'$).\n\n**Langkah Penyelesaian:**\n1. Sistem peluru dan senapan tidak dipengaruhi gaya luar pada saat penembakan, sehingga momentum total kekal. Momentum awal sistem sama dengan nol:\n$$0 = m_p v_p + m_s v_s\'$$\n2. Substitusi nilai (arah peluru dianggap positif):\n$$0 = 0{,}04\\text{ kg} \\times 250\\text{ m/s} + 2\\text{ kg} \\times v_s\' = 10\\text{ kg}\\cdot\\text{m/s} + 2\\text{ kg} \\times v_s\'$$\n3. Selesaikan untuk $v_s\'$:\n$$v_s\' = -\\frac{10}{2}\\text{ m/s} = -5\\text{ m/s}$$\nTanda negatif menunjukkan senapan bergerak berlawanan arah dengan peluru.\n\n**Kesimpulan:** Senapan terhentak ke belakang dengan kelajuan $5\\text{ m/s}$, sesuai hukum kekekalan momentum.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah bola kasti bermassa $0{,}2\\text{ kg}$ dilempar mendatar mengenai dinding dengan kelajuan $20\\text{ m/s}$, lalu memantul berbalik arah tegak lurus dinding dengan kelajuan $15\\text{ m/s}$. Besar impuls yang dikerjakan dinding pada bola adalah...',
      options: ['7 N·s', '1 N·s', '3,5 N·s', '14 N·s'],
      answer: 'A',
      hint: 'Karena arah kecepatan berbalik, tetapkan satu arah positif dan satu arah negatif pada $\\Delta p = m(v_2 - v_1)$.',
      solution: '**Diketahui:**\n- Massa bola $m = 0{,}2\\text{ kg}$\n- Kelajuan awal $v_1 = 20\\text{ m/s}$ menuju dinding\n- Kelajuan pantul $v_2 = 15\\text{ m/s}$ menjauhi dinding\n\n**Ditanya:** Besar impuls yang dikerjakan dinding pada bola ($|I|$).\n\n**Langkah Penyelesaian:**\n1. Tetapkan arah menuju dinding sebagai positif, sehingga kecepatan setelah memantul berarah negatif:\n$$v_1 = +20\\text{ m/s}, \\qquad v_2 = -15\\text{ m/s}$$\n2. Impuls sama dengan perubahan momentum bola:\n$$I = \\Delta p = m(v_2 - v_1)$$\n3. Substitusi nilai:\n$$I = 0{,}2\\text{ kg} \\times (-15\\text{ m/s} - 20\\text{ m/s}) = 0{,}2\\text{ kg} \\times (-35\\text{ m/s}) = -7\\text{ N}\\cdot\\text{s}$$\nTanda negatif berarti impuls berarah menjauhi dinding. Besar impuls adalah nilai mutlaknya.\n\n**Kesimpulan:** Besar impuls yang dikerjakan dinding pada bola adalah $7\\text{ N}\\cdot\\text{s}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah gaya horizontal $F$ bekerja pada benda bermassa $4\\text{ kg}$ selama $7\\text{ s}$ sesuai grafik $F\\text{--}t$ pada gambar. Gaya naik linear dari $0$ hingga $30\\text{ N}$ pada $t = 2\\text{ s}$, konstan $30\\text{ N}$ hingga $t = 5\\text{ s}$, lalu turun linear kembali ke $0$ pada $t = 7\\text{ s}$. Besar impuls total yang diterima benda adalah...',
      options: ['210 N·s', '90 N·s', '120 N·s', '150 N·s'],
      answer: 'D',
      hint: 'Impuls sama dengan luas daerah trapesium di bawah grafik $F\\text{--}t$.',
      solution: '**Diketahui:**\n- Massa benda $m = 4\\text{ kg}$\n- Grafik gaya terhadap waktu: naik linear dari $0$ ke $30\\text{ N}$ pada $t = 0$ sampai $2\\text{ s}$, konstan $30\\text{ N}$ pada $2\\text{ s}$ sampai $5\\text{ s}$, lalu turun linear ke $0$ pada $t = 7\\text{ s}$\n\n**Ditanya:** Besar impuls total yang diterima benda ($I$).\n\n**Langkah Penyelesaian:**\n1. Impuls total sama dengan luas daerah di bawah grafik gaya terhadap waktu. Daerah grafik berbentuk trapesium dengan sisi sejajar bawah $7\\text{ s}$, sisi sejajar atas $5\\text{ s} - 2\\text{ s} = 3\\text{ s}$, dan tinggi $30\\text{ N}$.\n2. Hitung luas trapesium:\n$$I = \\frac{a + b}{2} \\times h = \\frac{7\\text{ s} + 3\\text{ s}}{2} \\times 30\\text{ N} = 5\\text{ s} \\times 30\\text{ N} = 150\\text{ N}\\cdot\\text{s}$$\n3. Sebagai pemeriksaan, jumlahkan tiga bagian: segitiga naik $\\frac{1}{2} \\times 2 \\times 30 = 30\\text{ N}\\cdot\\text{s}$, persegi panjang $3 \\times 30 = 90\\text{ N}\\cdot\\text{s}$, dan segitiga turun $\\frac{1}{2} \\times 2 \\times 30 = 30\\text{ N}\\cdot\\text{s}$, totalnya $150\\text{ N}\\cdot\\text{s}$.\n\n**Kesimpulan:** Luas daerah di bawah grafik sebesar $150\\text{ N}\\cdot\\text{s}$ merupakan impuls total yang diterima benda.\n\nJawaban: **D**.',
      visual: {
        type: 'motion-graph',
        props: {
          title: 'Grafik Gaya terhadap Waktu (F–t)',
          points: [[0, 0], [2, 30], [5, 30], [7, 0]],
          xTicks: [0, 2, 5, 7],
          yTicks: [30],
          xLabel: 't (s)',
          yLabel: 'F (N)'
        }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah roket uji menyemburkan gas buang ke belakang dengan kelajuan relatif $2.000\\text{ m/s}$ pada laju pembakaran bahan bakar tetap $15\\text{ kg/s}$. Besar gaya dorong (thrust) yang dihasilkan mesin roket tersebut adalah...',
      options: ['15 kN', '30 kN', '60 kN', '20 kN'],
      answer: 'B',
      hint: 'Gaya dorong roket sebanding dengan laju perubahan momentum gas: $F = v_{\\text{gas}} (\\Delta m / \\Delta t)$.',
      solution: '**Diketahui:**\n- Kelajuan relatif gas buang $v_{\\text{gas}} = 2.000\\text{ m/s}$\n- Laju pembakaran bahan bakar $\\frac{\\Delta m}{\\Delta t} = 15\\text{ kg/s}$\n\n**Ditanya:** Besar gaya dorong (thrust) mesin roket ($F$).\n\n**Langkah Penyelesaian:**\n1. Gaya dorong roket sama dengan laju perubahan momentum gas buang:\n$$F = \\frac{\\Delta p}{\\Delta t} = v_{\\text{gas}} \\frac{\\Delta m}{\\Delta t}$$\n2. Substitusi nilai:\n$$F = 2.000\\text{ m/s} \\times 15\\text{ kg/s} = 30.000\\text{ kg}\\cdot\\text{m/s}^2 = 30.000\\text{ N}$$\n3. Konversi ke kilonewton:\n$$F = \\frac{30.000}{1.000}\\text{ kN} = 30\\text{ kN}$$\n\n**Kesimpulan:** Mesin roket menghasilkan gaya dorong sebesar $30\\text{ kN}$ ke arah maju.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah troli bermassa $3\\text{ kg}$ melaju ke kanan dengan kecepatan $8\\text{ m/s}$ menabrak troli lain bermassa $5\\text{ kg}$ yang bergerak ke kiri dengan kecepatan $1{,}6\\text{ m/s}$. Jika setelah bertumbukan kedua troli menempel dan bergerak bersama, kecepatan dan arah gerak keduanya setelah tumbukan adalah...',
      options: ['4 m/s ke kanan', '2 m/s ke kiri', '2 m/s ke kanan', '1 m/s ke kanan'],
      answer: 'C',
      hint: 'Gunakan $m_1 v_1 + m_2 v_2 = (m_1 + m_2) v\'$ dengan $v_2$ bertanda negatif karena ke kiri.',
      solution: '**Diketahui:**\n- Massa troli pertama $m_1 = 3\\text{ kg}$, kecepatan $v_1 = 8\\text{ m/s}$ ke kanan\n- Massa troli kedua $m_2 = 5\\text{ kg}$, kecepatan $v_2 = 1{,}6\\text{ m/s}$ ke kiri\n- Kedua troli menempel setelah tumbukan\n\n**Ditanya:** Kecepatan dan arah gerak kedua troli setelah tumbukan ($v\'$).\n\n**Langkah Penyelesaian:**\n1. Ambil arah ke kanan sebagai positif, sehingga $v_1 = +8\\text{ m/s}$ dan $v_2 = -1{,}6\\text{ m/s}$. Pada tumbukan tidak lenting sama sekali, momentum kekal:\n$$m_1 v_1 + m_2 v_2 = (m_1 + m_2) v\'$$\n2. Hitung momentum awal sistem:\n$$3\\text{ kg} \\times 8\\text{ m/s} + 5\\text{ kg} \\times (-1{,}6\\text{ m/s}) = 24\\text{ kg}\\cdot\\text{m/s} - 8\\text{ kg}\\cdot\\text{m/s} = 16\\text{ kg}\\cdot\\text{m/s}$$\n3. Hitung kecepatan gabungan:\n$$v\' = \\frac{16\\text{ kg}\\cdot\\text{m/s}}{3\\text{ kg} + 5\\text{ kg}} = \\frac{16}{8}\\text{ m/s} = 2\\text{ m/s}$$\nTanda positif menunjukkan arah ke kanan.\n\n**Kesimpulan:** Kedua troli bergerak bersama dengan kecepatan $2\\text{ m/s}$ ke kanan.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah bola dijatuhkan bebas dari ketinggian $h_1 = 8\\text{ m}$ di atas lantai datar dan memantul kembali hingga mencapai ketinggian maksimum $h_2 = 2\\text{ m}$. Nilai koefisien restitusi antara bola dan lantai serta tinggi pantulan berikutnya adalah...',
      options: ['0,5 dan 0,5 m', '0,25 dan 0,5 m', '0,5 dan 1,0 m', '0,25 dan 0,25 m'],
      answer: 'A',
      hint: 'Gunakan $e = \\sqrt{h_2 / h_1} = \\sqrt{h_3 / h_2}$.',
      solution: '**Diketahui:**\n- Ketinggian mula-mula $h_1 = 8\\text{ m}$\n- Ketinggian pantulan pertama $h_2 = 2\\text{ m}$\n\n**Ditanya:** Koefisien restitusi ($e$) dan tinggi pantulan berikutnya ($h_3$).\n\n**Langkah Penyelesaian:**\n1. Untuk pantulan bola terhadap lantai, koefisien restitusi memenuhi:\n$$e = \\sqrt{\\frac{h_2}{h_1}}$$\n2. Substitusi nilai:\n$$e = \\sqrt{\\frac{2\\text{ m}}{8\\text{ m}}} = \\sqrt{\\frac{1}{4}} = 0{,}5$$\n3. Tinggi pantulan berikutnya berkaitan dengan kuadrat koefisien restitusi:\n$$h_3 = e^2 h_2 = (0{,}5)^2 \\times 2\\text{ m} = 0{,}25 \\times 2\\text{ m} = 0{,}5\\text{ m}$$\n\n**Kesimpulan:** Koefisien restitusi bola terhadap lantai adalah $0{,}5$ dan tinggi pantulan berikutnya $0{,}5\\text{ m}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Bola A bermassa $2\\text{ kg}$ bergerak ke kanan dengan laju $9\\text{ m/s}$ menumbuk bola B bermassa $4\\text{ kg}$ yang mula-mula diam di atas lintasan lurus licin. Jika tumbukan berlangsung lenting sempurna ($e = 1$), kecepatan bola A dan bola B berturut-turut setelah tumbukan adalah...',
      options: [
        '3 m/s ke kanan dan 6 m/s ke kanan',
        '6 m/s ke kiri dan 3 m/s ke kanan',
        '4 m/s ke kiri dan 6,5 m/s ke kanan',
        '3 m/s ke kiri dan 6 m/s ke kanan'
      ],
      answer: 'D',
      hint: 'Gabungkan persamaan kekekalan momentum $2v_A\' + 4v_B\' = 18$ dengan syarat lenting sempurna $v_B\' - v_A\' = 9$.',
      solution: '**Diketahui:**\n- Massa bola A $m_A = 2\\text{ kg}$, kecepatan $v_A = 9\\text{ m/s}$ ke kanan\n- Massa bola B $m_B = 4\\text{ kg}$, mula-mula diam $v_B = 0$\n- Tumbukan lenting sempurna, $e = 1$\n\n**Ditanya:** Kecepatan bola A ($v_A\'$) dan bola B ($v_B\'$) setelah tumbukan.\n\n**Langkah Penyelesaian:**\n1. Ambil arah ke kanan sebagai positif. Kekekalan momentum:\n$$m_A v_A + m_B v_B = m_A v_A\' + m_B v_B\'$$\n$$2\\text{ kg} \\times 9\\text{ m/s} + 0 = 2\\text{ kg} \\times v_A\' + 4\\text{ kg} \\times v_B\'$$\nBagi kedua ruas dengan $2\\text{ kg}$:\n$$v_A\' + 2v_B\' = 9\\text{ m/s}$$\n2. Untuk tumbukan lenting sempurna, kecepatan relatif setelah tumbukan sama dengan kecepatan relatif sebelum tumbukan:\n$$v_B\' - v_A\' = e(v_A - v_B) = 1 \\times (9\\text{ m/s} - 0) = 9\\text{ m/s}$$\n3. Jumlahkan kedua persamaan:\n$$(v_A\' + 2v_B\') + (v_B\' - v_A\') = 9 + 9 \\Rightarrow 3v_B\' = 18 \\Rightarrow v_B\' = 6\\text{ m/s}$$\n4. Substitusi ke persamaan restitusi:\n$$v_A\' = v_B\' - 9\\text{ m/s} = 6\\text{ m/s} - 9\\text{ m/s} = -3\\text{ m/s}$$\nTanda negatif berarti bola A bergerak ke kiri.\n\n**Kesimpulan:** Setelah tumbukan, bola A bergerak $3\\text{ m/s}$ ke kiri dan bola B bergerak $6\\text{ m/s}$ ke kanan.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Benda P bermassa $2\\text{ kg}$ bergerak ke kanan dengan kelajuan $8\\text{ m/s}$ menumbuk benda Q bermassa $3\\text{ kg}$ yang bergerak ke kiri dengan kelajuan $2\\text{ m/s}$. Jika koefisien restitusi tumbukan $e = 0{,}5$, kelajuan dan arah benda P serta Q setelah tumbukan berturut-turut adalah...',
      options: [
        '1 m/s ke kanan dan 4 m/s ke kanan',
        '1 m/s ke kiri dan 4 m/s ke kanan',
        '2 m/s ke kiri dan 4 m/s ke kanan',
        '1 m/s ke kiri dan 2 m/s ke kanan'
      ],
      answer: 'B',
      hint: 'Susun dua persamaan linear dari kekekalan momentum dan $v_Q\' - v_P\' = e(v_P - v_Q)$.',
      solution: '**Diketahui:**\n- Massa benda P $m_P = 2\\text{ kg}$, kecepatan $v_P = 8\\text{ m/s}$ ke kanan\n- Massa benda Q $m_Q = 3\\text{ kg}$, kecepatan $v_Q = 2\\text{ m/s}$ ke kiri\n- Koefisien restitusi $e = 0{,}5$\n\n**Ditanya:** Kelajuan dan arah benda P ($v_P\'$) serta Q ($v_Q\'$) setelah tumbukan.\n\n**Langkah Penyelesaian:**\n1. Ambil arah ke kanan sebagai positif: $v_P = +8\\text{ m/s}$ dan $v_Q = -2\\text{ m/s}$. Kekekalan momentum:\n$$m_P v_P + m_Q v_Q = m_P v_P\' + m_Q v_Q\'$$\n$$2 \\times 8 + 3 \\times (-2) = 2v_P\' + 3v_Q\' \\Rightarrow 2v_P\' + 3v_Q\' = 10$$\n2. Persamaan koefisien restitusi:\n$$v_Q\' - v_P\' = e(v_P - v_Q) = 0{,}5 \\times (8 - (-2)) = 5 \\Rightarrow v_P\' = v_Q\' - 5$$\n3. Substitusi $v_P\'$ ke persamaan momentum:\n$$2(v_Q\' - 5) + 3v_Q\' = 10 \\Rightarrow 5v_Q\' - 10 = 10 \\Rightarrow 5v_Q\' = 20 \\Rightarrow v_Q\' = 4\\text{ m/s}$$\n4. Hitung kecepatan P:\n$$v_P\' = 4 - 5 = -1\\text{ m/s}$$\nTanda negatif berarti P bergerak ke kiri.\n\n**Kesimpulan:** Setelah tumbukan, benda P bergerak $1\\text{ m/s}$ ke kiri dan benda Q bergerak $4\\text{ m/s}$ ke kanan.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah bola besi bermassa $4\\text{ kg}$ meluncur dengan laju $6\\text{ m/s}$ menumbuk balok plastisin bermassa $2\\text{ kg}$ yang diam di atas lantai licin sehingga keduanya menempel dan bergerak bersama. Besar energi kinetik yang berubah menjadi panas dan bunyi selama tumbukan adalah...',
      options: ['24 J', '48 J', '72 J', '12 J'],
      answer: 'A',
      hint: 'Cari kecepatan gabungan dulu dengan kekekalan momentum, lalu hitung selisih $E_{k,\\text{awal}} - E_{k,\\text{akhir}}$.',
      solution: '**Diketahui:**\n- Massa bola besi $m_1 = 4\\text{ kg}$, kelajuan $v_1 = 6\\text{ m/s}$\n- Massa balok plastisin $m_2 = 2\\text{ kg}$, mula-mula diam $v_2 = 0$\n- Keduanya menempel setelah tumbukan di lantai licin\n\n**Ditanya:** Energi kinetik yang berubah menjadi panas dan bunyi ($\\Delta E_k$).\n\n**Langkah Penyelesaian:**\n1. Tumbukan tidak lenting sama sekali, sehingga kecepatan gabungan dicari dengan kekekalan momentum:\n$$m_1 v_1 + m_2 v_2 = (m_1 + m_2) v\'$$\n$$v\' = \\frac{4\\text{ kg} \\times 6\\text{ m/s} + 0}{4\\text{ kg} + 2\\text{ kg}} = \\frac{24}{6}\\text{ m/s} = 4\\text{ m/s}$$\n2. Hitung energi kinetik sebelum tumbukan:\n$$E_{k,\\text{awal}} = \\frac{1}{2} m_1 v_1^2 = \\frac{1}{2} \\times 4\\text{ kg} \\times (6\\text{ m/s})^2 = 72\\text{ J}$$\n3. Hitung energi kinetik setelah tumbukan:\n$$E_{k,\\text{akhir}} = \\frac{1}{2}(m_1 + m_2)v\'^2 = \\frac{1}{2} \\times 6\\text{ kg} \\times (4\\text{ m/s})^2 = 48\\text{ J}$$\n4. Selisih energi kinetik yang hilang:\n$$\\Delta E_k = E_{k,\\text{awal}} - E_{k,\\text{akhir}} = 72\\text{ J} - 48\\text{ J} = 24\\text{ J}$$\n\n**Kesimpulan:** Sebesar $24\\text{ J}$ energi kinetik berubah menjadi panas, bunyi, dan deformasi selama tumbukan.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebutir peluru bermassa $20\\text{ g}$ ditembakkan mendatar menuju balok kayu bermassa $1{,}98\\text{ kg}$ yang tergantung diam pada tali panjang. Peluru bersarang di dalam balok dan keduanya berayun naik hingga ketinggian maksimum $20\\text{ cm}$ ($g = 10\\text{ m/s}^2$). Kelajuan peluru sesaat sebelum mengenai balok adalah...',
      options: ['100 m/s', '150 m/s', '200 m/s', '400 m/s'],
      answer: 'C',
      hint: 'Ubah $20\\text{ g}$ ke kg dan $20\\text{ cm}$ ke m; hitung $v\' = \\sqrt{2gh}$ setelah tumbukan, lalu gunakan kekekalan momentum.',
      solution: '**Diketahui:**\n- Massa peluru $m_p = 20\\text{ g} = 0{,}02\\text{ kg}$\n- Massa balok $m_b = 1{,}98\\text{ kg}$\n- Ketinggian ayunan maksimum $h = 20\\text{ cm} = 0{,}2\\text{ m}$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n- Peluru bersarang di dalam balok\n\n**Ditanya:** Kelajuan peluru sesaat sebelum mengenai balok ($v_p$).\n\n**Langkah Penyelesaian:**\n1. Setelah tumbukan, peluru dan balok bergerak bersama dengan massa total $M = m_p + m_b = 0{,}02\\text{ kg} + 1{,}98\\text{ kg} = 2{,}00\\text{ kg}$. Dari kekekalan energi mekanik saat berayun:\n$$\\frac{1}{2} M v\'^2 = M g h \\Rightarrow v\' = \\sqrt{2 g h}$$\n2. Substitusi nilai:\n$$v\' = \\sqrt{2 \\times 10\\text{ m/s}^2 \\times 0{,}2\\text{ m}} = \\sqrt{4\\text{ m}^2/\\text{s}^2} = 2\\text{ m/s}$$\n3. Pada saat tumbukan, momentum kekal:\n$$m_p v_p = (m_p + m_b) v\'$$\n$$0{,}02\\text{ kg} \\times v_p = 2{,}00\\text{ kg} \\times 2\\text{ m/s} = 4\\text{ kg}\\cdot\\text{m/s}$$\n4. Selesaikan untuk $v_p$:\n$$v_p = \\frac{4\\text{ kg}\\cdot\\text{m/s}}{0{,}02\\text{ kg}} = 200\\text{ m/s}$$\n\n**Kesimpulan:** Kelajuan peluru sesaat sebelum mengenai balok adalah $200\\text{ m/s}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah perahu bermassa $120\\text{ kg}$ mengangkut seorang penumpang bermassa $60\\text{ kg}$ dan melaju ke timur dengan kecepatan $4\\text{ m/s}$ di air tenang. Tiba-tiba penumpang melompat ke belakang (ke barat) dengan kelajuan $2\\text{ m/s}$ relatif terhadap air. Kecepatan perahu sesaat setelah penumpang melompat adalah...',
      options: ['5 m/s ke timur', '6 m/s ke timur', '8 m/s ke timur', '7 m/s ke timur'],
      answer: 'D',
      hint: 'Momentum awal sistem adalah $(m_{\\text{perahu}} + m_{\\text{orang}})v$; kecepatan penumpang ke barat bernilai negatif.',
      solution: '**Diketahui:**\n- Massa perahu $m_{\\text{perahu}} = 120\\text{ kg}$\n- Massa penumpang $m_{\\text{orang}} = 60\\text{ kg}$\n- Kecepatan awal keduanya $v = 4\\text{ m/s}$ ke timur\n- Penumpang melompat ke barat dengan kelajuan $2\\text{ m/s}$ relatif terhadap air\n\n**Ditanya:** Kecepatan perahu sesaat setelah penumpang melompat ($v_{\\text{perahu}}\'$).\n\n**Langkah Penyelesaian:**\n1. Ambil arah ke timur sebagai positif. Momentum awal sistem:\n$$p_{\\text{awal}} = (m_{\\text{perahu}} + m_{\\text{orang}})v = (120\\text{ kg} + 60\\text{ kg}) \\times 4\\text{ m/s} = 720\\text{ kg}\\cdot\\text{m/s}$$\n2. Kecepatan penumpang setelah melompat ke barat adalah $v_{\\text{orang}}\' = -2\\text{ m/s}$. Kekekalan momentum:\n$$p_{\\text{awal}} = m_{\\text{perahu}} v_{\\text{perahu}}\' + m_{\\text{orang}} v_{\\text{orang}}\'$$\n$$720 = 120 v_{\\text{perahu}}\' + 60 \\times (-2)$$\n3. Selesaikan persamaan:\n$$720 = 120 v_{\\text{perahu}}\' - 120 \\Rightarrow 120 v_{\\text{perahu}}\' = 840 \\Rightarrow v_{\\text{perahu}}\' = 7\\text{ m/s}$$\nTanda positif berarti perahu bergerak ke timur.\n\n**Kesimpulan:** Setelah penumpang melompat ke barat, perahu bergerak lebih cepat yaitu $7\\text{ m/s}$ ke timur agar momentum total tetap kekal.\n\nJawaban: **D**.'
    })
  ]
});
