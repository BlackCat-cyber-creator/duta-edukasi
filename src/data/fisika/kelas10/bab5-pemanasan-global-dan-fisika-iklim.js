import { bab, soal } from '../author.js';

export default bab({
  grade: 10,
  number: 5,
  slug: 'pemanasan-global-dan-fisika-iklim',
  title: 'Kalor, Radiasi, dan Perubahan Iklim',
  element: 'Energi dan perubahannya: kalor, radiasi, dan perubahan iklim',
  summary: {
    overview: 'Pemanasan global dapat dipahami secara tepat melalui hukum-hukum fisika tentang kalor, radiasi termal, dan kesetimbangan energi Bumi. Bab ini membahas perpindahan kalor dan hukum radiasi Stefan-Boltzmann, kesetimbangan energi antara radiasi gelombang pendek Matahari dan radiasi inframerah Bumi beserta peran albedo, mekanisme efek rumah kaca oleh gas CO₂ dan CH₄, dampak fisis seperti pemuaian termal air laut dan mencairnya es, serta solusi mitigasi berbasis teknologi.',
    coreConcepts: [
      'Perpindahan Kalor dan Radiasi Benda Hitam: Kalor berpindah melalui konduksi, konveksi, dan radiasi. Setiap benda bersuhu mutlak $T$ (dalam kelvin) memancarkan radiasi elektromagnetik dengan daya menurut hukum Stefan-Boltzmann: $P = e\\sigma A T^4$, di mana $e$ emisivitas ($0 \\le e \\le 1$), $\\sigma = 5{,}67 \\times 10^{-8}\\text{ W/m}^2\\text{K}^4$, dan $A$ luas permukaan. Sesuai hukum pergeseran Wien ($\\lambda_{\\text{maks}} T = \\text{konstan}$), benda yang jauh lebih panas memancarkan panjang gelombang lebih pendek.',
      'Kesetimbangan Energi Bumi dan Albedo: Matahari ($\\sim 5.800\\text{ K}$) memancarkan radiasi gelombang pendek (cahaya tampak dan ultraviolet), sedangkan Bumi ($\\sim 288\\text{ K}$) memancarkan radiasi gelombang panjang (inframerah). Tidak semua radiasi Matahari diserap: fraksi yang dipantulkan kembali oleh awan, es, dan permukaan Bumi disebut albedo ($\\alpha$). Daya yang diserap bernilai $P_{\\text{serap}} = (1 - \\alpha)P_{\\text{datang}}$. Dalam kondisi setimbang, laju energi yang diserap sama dengan laju energi yang diradiasikan kembali ke antariksa.',
      'Efek Rumah Kaca dan Gas Rumah Kaca: Atmosfer relatif transparan terhadap radiasi gelombang pendek Matahari, tetapi gas rumah kaca seperti uap air, $\\text{CO}_2$, $\\text{CH}_4$, dan $\\text{N}_2\\text{O}$ menyerap lalu memancarkan kembali sebagian radiasi inframerah dari permukaan Bumi. Efek rumah kaca alami menjaga suhu rata-rata Bumi sekitar $15^\\circ\\text{C}$ (bukan $-18^\\circ\\text{C}$), sedangkan kelebihan emisi dari pembakaran fosil, deforestasi, dan peternakan memicu pemanasan global.',
      'Dampak Fisika Pemanasan Global: Kenaikan suhu global menyebabkan dua pendorong utama naiknya permukaan laut: (1) pemuaian termal air laut ($\\Delta V = \\gamma V_0 \\Delta T$, sehingga ketinggian kolom air naik $\\Delta h = \\gamma h_0 \\Delta T$) dan (2) mencairnya es daratan/gletser yang menyerap kalor lebur $Q = m L_f$. Pencairan es kutub juga memicu umpan balik es-albedo: es putih ($\\alpha \\approx 0{,}8$) tergantikan air laut gelap ($\\alpha \\approx 0{,}1$) sehingga Bumi menyerap lebih banyak energi.',
      'Mitigasi Perubahan Iklim Berbasis Teknologi: Upaya menekan laju pemanasan global secara fisis dilakukan dengan menurunkan emisi gas rumah kaca serta mengatur neraca radiasi: transisi pembangkit listrik fosil ke energi terbarukan (PLTS, PLTB, PLTP, PLTA), elektrifikasi transportasi, peningkatan efisiensi energi dan insulasi termal bangunan, penggunaan atap ber-albedo tinggi (cool roof), penangkapan dan penyimpanan karbon (CCS), serta konservasi hutan dan mangrove sebagai penyerap $\\text{CO}_2$.'
    ],
    keyFormulas: [
      { label: 'Hukum Stefan-Boltzmann', formula: 'P = e\\sigma A T^4 \\qquad \\dfrac{P_2}{P_1} = \\left(\\dfrac{T_2}{T_1}\\right)^4' },
      { label: 'Daya serap dan albedo', formula: 'P_{\\text{serap}} = (1 - \\alpha)\\,I\\,A' },
      { label: 'Kalor suhu & lebur es', formula: 'Q = m c\\,\\Delta T \\qquad Q = m L_f' },
      { label: 'Pemuaian termal air laut', formula: '\\Delta V = \\gamma V_0\\,\\Delta T \\qquad \\Delta h = \\gamma h_0\\,\\Delta T' }
    ],
    workedExamples: [
      {
        title: 'Perbandingan daya radiasi Stefan-Boltzmann',
        problem: 'Sebuah benda hitam bersuhu $27^\\circ\\text{C}$ dipanaskan hingga bersuhu $327^\\circ\\text{C}$. Berapa kali lipat daya radiasi yang dipancarkannya?',
        solution: 'Ubah ke kelvin: $T_1 = 27 + 273 = 300\\text{ K}$ dan $T_2 = 327 + 273 = 600\\text{ K}$.\n$\\dfrac{P_2}{P_1} = \\left(\\dfrac{600}{300}\\right)^4 = 2^4 = 16$ kali semula.'
      },
      {
        title: 'Menghitung energi terserap dari nilai albedo',
        problem: 'Lapisan es seluas $20\\text{ m}^2$ dengan albedo $0{,}85$ menerima intensitas sinar matahari $1.000\\text{ W/m}^2$. Berapa daya yang diserap lapisan es?',
        solution: '$P_{\\text{serap}} = (1 - \\alpha) I A = (1 - 0{,}85) \\times 1.000 \\times 20 = 0{,}15 \\times 20.000 = 3.000\\text{ W}$.'
      },
      {
        title: 'Kalor pencairan es dan pemanasan air',
        problem: 'Sebanyak $2\\text{ kg}$ es bersuhu $0^\\circ\\text{C}$ mencair seluruhnya lalu dipanaskan hingga $10^\\circ\\text{C}$ ($L_f = 336\\text{ kJ/kg}$, $c = 4{,}2\\text{ kJ/kg}^\\circ\\text{C}$). Hitung total kalor yang diserap.',
        solution: '$Q_1 = m L_f = 2 \\times 336 = 672\\text{ kJ}$.\n$Q_2 = m c\\,\\Delta T = 2 \\times 4{,}2 \\times 10 = 84\\text{ kJ}$.\n$Q_{\\text{total}} = 672 + 84 = 756\\text{ kJ}$.'
      }
    ],
    misconceptions: [
      'Memasukkan suhu dalam derajat Celsius ($^\\circ\\text{C}$) langsung ke hukum Stefan-Boltzmann $P = e\\sigma A T^4$. Suhu wajib dikonversi ke kelvin ($T = t + 273$) karena nol mutlak berada pada $0\\text{ K}$.',
      'Mengira mencairnya es laut yang sudah mengapung menjadi penyebab utama naiknya permukaan laut. Menurut hukum Archimedes, es terapung sudah mendesak volume air setara beratnya; kenaikan muka laut berasal dari mencairnya es daratan (gletser dan lapisan es kutub) serta pemuaian termal air laut.',
      'Menyamakan penipisan lapisan ozon dengan efek rumah kaca. Kerusakan ozon oleh CFC meningkatkan paparan sinar UV, sedangkan pemanasan global dipicu peningkatan gas rumah kaca yang menahan radiasi inframerah.',
      'Menganggap efek rumah kaca selalu berdampak negatif. Tanpa efek rumah kaca alami, permukaan Bumi akan membeku pada suhu rata-rata sekitar $-18^\\circ\\text{C}$.'
    ],
    tutorTip: 'Setiap kali memakai hukum Stefan-Boltzmann $P \\propto T^4$, ubah suhu ke kelvin terlebih dahulu! Ingat pasangan praktis: $27^\\circ\\text{C} = 300\\text{ K}$ dan $327^\\circ\\text{C} = 600\\text{ K}$ agar cepat menghitung perbandingan pangkat empatnya.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Berbeda dengan Matahari yang banyak memancarkan cahaya tampak, permukaan Bumi yang jauh lebih dingin memancarkan energi panas ke atmosfer dan antariksa terutama dalam bentuk...',
      options: [
        'sinar gamma',
        'radiasi inframerah (gelombang panjang)',
        'sinar ultraviolet berenergi tinggi',
        'gelombang bunyi'
      ],
      answer: 'B',
      hint: 'Menurut hukum pergeseran Wien, benda bersuhu jauh lebih rendah daripada Matahari memancarkan puncak radiasi elektromagnetik dengan energi foton dan frekuensi lebih rendah daripada cahaya merah tampak.',
      solution: '**Konsep:** Setiap benda beradiasi memancarkan gelombang elektromagnetik dengan panjang gelombang puncak yang bergantung pada suhu mutlaknya menurut hukum pergeseran Wien, $\\lambda_{\\max} T \\approx 2{,}9 \\times 10^{-3}\\text{ m}\\cdot\\text{K}$.\n\n**Analisis:** Suhu permukaan Matahari sekitar $5.800\\text{ K}$ sehingga puncak radiasinya berada di daerah cahaya tampak. Sebaliknya, suhu rata-rata permukaan Bumi hanya sekitar $288\\text{ K}$. Karena $T$ jauh lebih kecil, panjang gelombang puncak radiasi Bumi menjadi jauh lebih besar daripada cahaya merah, yaitu masuk daerah inframerah (gelombang panjang). Radiasi inframerah inilah yang sebagian diserap gas rumah kaca di atmosfer. Sinar gamma dan ultraviolet dipancarkan oleh objek yang jauh lebih panas, sedangkan gelombang bunyi bukan gelombang elektromagnetik.\n\n**Kesimpulan:** Permukaan Bumi memancarkan energi panas terutama sebagai radiasi inframerah (gelombang panjang).\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Dalam kajian kesetimbangan energi iklim Bumi, besaran yang disebut albedo menyatakan...',
      options: [
        'fraksi radiasi matahari yang dipantulkan kembali oleh suatu permukaan atau atmosfer terhadap total radiasi yang datang',
        'laju pembakaran bahan bakar fosil per tahun oleh industri',
        'jumlah kalor yang dibutuhkan untuk menaikkan suhu air laut sebesar $1^\\circ\\text{C}$',
        'besar tekanan atmosfer di daerah kutub'
      ],
      answer: 'A',
      hint: 'Salju putih memiliki nilai besaran ini sekitar $0{,}8$, sedangkan aspal atau laut terbuka hanya sekitar $0{,}1$.',
      solution: '**Konsep:** Albedo ($\\alpha$) adalah fraksi atau perbandingan radiasi matahari yang dipantulkan kembali oleh suatu permukaan terhadap total radiasi matahari yang datang padanya.\n\n**Analisis:** Nilai albedo berada pada rentang $0 \\le \\alpha \\le 1$. Permukaan yang putih dan cerah seperti salju memantulkan sebagian besar sinar matahari sehingga albedonya tinggi, sekitar $0{,}8$. Sebaliknya, permukaan gelap seperti aspal, hutan, atau laut terbuka banyak menyerap cahaya sehingga albedonya rendah, sekitar $0{,}1$. Besaran ini tidak berkaitan dengan laju pembakaran bahan bakar fosil, jumlah kalor untuk menaikkan suhu air laut, maupun tekanan atmosfer di daerah kutub.\n\n**Kesimpulan:** Albedo menyatakan fraksi radiasi matahari yang dipantulkan kembali oleh suatu permukaan terhadap total radiasi yang datang.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pasangan gas rumah kaca utama yang konsentrasinya meningkat tajam akibat pembakaran bahan bakar fosil serta aktivitas peternakan dan lahan gambut berturut-turut adalah...',
      options: [
        'oksigen ($\\text{O}_2$) dan nitrogen ($\\text{N}_2$)',
        'argon ($\\text{Ar}$) dan helium ($\\text{He}$)',
        'karbon dioksida ($\\text{CO}_2$) dan metana ($\\text{CH}_4$)',
        'hidrogen ($\\text{H}_2$) dan neon ($\\text{Ne}$)'
      ],
      answer: 'C',
      hint: 'Identifikasi dua senyawa gas rumah kaca beratom jamak (minimal tiga atom) yang masing-masing terbentuk dari oksidasi sempurna hidrokarbon dan dari penguraian bahan organik secara anaerob.',
      solution: '**Konsep:** Gas rumah kaca utama yang meningkat akibat aktivitas manusia adalah karbon dioksida ($\\text{CO}_2$) dan metana ($\\text{CH}_4$), karena keduanya mampu menyerap radiasi inframerah dari permukaan Bumi.\n\n**Analisis:** Pembakaran bahan bakar fosil seperti batu bara, minyak, dan gas terbakar sempurna menghasilkan karbon dioksida dalam jumlah besar. Aktivitas peternakan ruminansia, sawah tergenang, dan lahan gambut menghasilkan metana melalui penguraian bahan organik oleh mikroorganisme tanpa oksigen. Kedua gas ini beratom jamak dan berperan dominan dalam peningkatan efek rumah kaca. Sebaliknya, oksigen dan nitrogen bukan gas rumah kaca yang signifikan, argon dan helium adalah gas mulia yang tidak banyak menyerap inframerah, sedangkan hidrogen dan neon juga bukan penyumbang pemanasan global.\n\n**Kesimpulan:** Pasangan gas rumah kaca yang meningkat akibat pembakaran bahan bakar fosil serta peternakan dan lahan gambut adalah karbon dioksida dan metana.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pada persamaan hukum radiasi Stefan-Boltzmann $P = e\\sigma A T^4$, satuan suhu $T$ yang wajib digunakan dalam perhitungan adalah...',
      options: ['derajat Celsius ($^\\circ\\text{C}$)', 'derajat Fahrenheit ($^\\circ\\text{F}$)', 'derajat Reamur ($^\\circ\\text{R}$)', 'kelvin ($\\text{K}$)'],
      answer: 'D',
      hint: 'Hukum radiasi benda hitam menggunakan suhu mutlak dari skala SI.',
      solution: '**Konsep:** Hukum Stefan-Boltzmann menyatakan daya radiasi termal suatu benda hitam $P = e\\sigma A T^4$. Besaran $T$ adalah suhu mutlak yang diukur dari nol mutlak dan bersatuan kelvin ($\\text{K}$).\n\n**Analisis:** Karena daya radiasi sebanding dengan pangkat empat suhu mutlak, suhu tidak boleh dinyatakan dalam skala relatif seperti Celsius, Fahrenheit, atau Reamur. Untuk mengubah suhu Celsius menjadi kelvin digunakan hubungan:\n$$T = t_{\\text{C}} + 273$$\nSebagai contoh, suhu $27^\\circ\\text{C}$ setara dengan $T = 27 + 273 = 300\\text{ K}$. Jika suhu Celsius langsung dimasukkan ke rumus, pangkat empatnya akan memberikan hasil yang salah karena skala Celsius tidak dimulai dari nol mutlak.\n\n**Kesimpulan:** Satuan suhu yang wajib digunakan dalam hukum Stefan-Boltzmann adalah kelvin.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Seandainya Bumi tidak memiliki atmosfer dan gas rumah kaca sama sekali, kondisi suhu rata-rata permukaan Bumi akan menjadi...',
      options: [
        'jauh lebih panas hingga air laut mendidih',
        'jauh lebih dingin dan membeku di sekitar $-18^\\circ\\text{C}$',
        'tetap stabil di sekitar $15^\\circ\\text{C}$ seperti sekarang',
        'tidak terpengaruh oleh radiasi matahari'
      ],
      answer: 'B',
      hint: 'Efek rumah kaca alami menahan sebagian radiasi inframerah agar Bumi tetap hangat.',
      solution: '**Konsep:** Atmosfer Bumi dan gas rumah kaca alaminya, terutama uap air dan karbon dioksida, menyerap sebagian radiasi inframerah dari permukaan Bumi lalu memancarkannya kembali ke bawah sehingga suhu Bumi tetap hangat.\n\n**Analisis:** Tanpa atmosfer dan gas rumah kaca, tidak ada lapisan yang menahan radiasi inframerah. Energi panas yang dipancarkan permukaan Bumi akan langsung lolos ke antariksa sehingga suhu kesetimbangan rata-rata permukaan turun drastis. Perhitungan kesetimbangan radiasi menunjukkan suhu tersebut sekitar $255\\text{ K}$ atau $-18^\\circ\\text{C}$, jauh lebih dingin daripada suhu rata-rata sekarang yang sekitar $15^\\circ\\text{C}$. Bumi tetap menerima radiasi matahari, tetapi kehilangan panas tanpa penahan sehingga laut dan daratan membeku.\n\n**Kesimpulan:** Tanpa efek rumah kaca alami, suhu rata-rata permukaan Bumi akan jauh lebih dingin dan membeku di sekitar $-18^\\circ\\text{C}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Dua benda hitam identik memiliki luas permukaan dan emisivitas yang sama. Benda pertama bersuhu mutlak $200\\text{ K}$ dan benda kedua bersuhu mutlak $600\\text{ K}$. Perbandingan daya radiasi yang dipancarkan benda kedua terhadap benda pertama ($P_2 : P_1$) adalah...',
      options: ['$3 : 1$', '$9 : 1$', '$81 : 1$', '$27 : 1$'],
      answer: 'C',
      hint: 'Karena $e$, $\\sigma$, dan $A$ sama, $P \\propto T^4$.',
      solution: '**Diketahui:**\n- Dua benda hitam identik sehingga $e$, $\\sigma$, dan $A$ sama\n- Suhu mutlak benda pertama $T_1 = 200\\text{ K}$\n- Suhu mutlak benda kedua $T_2 = 600\\text{ K}$\n\n**Ditanya:** Perbandingan daya radiasi benda kedua terhadap benda pertama, $P_2 : P_1$.\n\n**Langkah Penyelesaian:**\n1. Daya radiasi benda hitam mengikuti hukum Stefan-Boltzmann $P = e\\sigma A T^4$. Karena $e$, $\\sigma$, dan $A$ sama untuk kedua benda, daya sebanding dengan $T^4$:\n$$\\frac{P_2}{P_1} = \\frac{e\\sigma A T_2^4}{e\\sigma A T_1^4} = \\left(\\frac{T_2}{T_1}\\right)^4$$\n2. Substitusi suhu mutlak kedua benda:\n$$\\frac{P_2}{P_1} = \\left(\\frac{600\\text{ K}}{200\\text{ K}}\\right)^4 = 3^4 = 81$$\n3. Jadi perbandingannya $81 : 1$. Perbandingan $3 : 1$ hanya berlaku untuk suhu berpangkat satu, $9 : 1$ untuk pangkat dua, dan $27 : 1$ untuk pangkat tiga.\n\n**Kesimpulan:** Perbandingan daya radiasi benda kedua terhadap benda pertama adalah $81 : 1$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah pelat pemanas hitam sempurna mula-mula bersuhu $27^\\circ\\text{C}$, lalu dipanaskan hingga suhunya mencapai $327^\\circ\\text{C}$. Laju energi radiasi termal yang dipancarkan pelat menjadi...',
      options: ['16 kali semula', '12 kali semula', '4 kali semula', '8 kali semula'],
      answer: 'A',
      hint: 'Konversikan terlebih dahulu kedua suhu ke kelvin ($T = t + 273$), lalu gunakan $\\left(\\dfrac{T_2}{T_1}\\right)^4$.',
      solution: '**Diketahui:**\n- Suhu awal pelat $t_1 = 27^\\circ\\text{C}$\n- Suhu akhir pelat $t_2 = 327^\\circ\\text{C}$\n- Pelat adalah pemancar hitam sempurna dengan luas dan emisivitas tetap\n\n**Ditanya:** Perbandingan laju radiasi akhir terhadap awal, $P_2 : P_1$.\n\n**Langkah Penyelesaian:**\n1. Konversi suhu ke satuan mutlak (kelvin):\n$$T_1 = t_1 + 273 = 27 + 273 = 300\\text{ K}$$\n$$T_2 = t_2 + 273 = 327 + 273 = 600\\text{ K}$$\n2. Laju radiasi sebanding dengan $T^4$, sehingga:\n$$\\frac{P_2}{P_1} = \\left(\\frac{T_2}{T_1}\\right)^4 = \\left(\\frac{600\\text{ K}}{300\\text{ K}}\\right)^4 = 2^4 = 16$$\n3. Tanpa konversi ke kelvin, perbandingan $327/27$ akan memberi hasil yang salah karena hukum Stefan-Boltzmann hanya berlaku untuk suhu mutlak.\n\n**Kesimpulan:** Laju energi radiasi termal pelat menjadi $16$ kali semula.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Suatu hamparan salju seluas $10\\text{ m}^2$ memiliki albedo $\\alpha = 0{,}8$ dan menerima intensitas radiasi matahari tegak lurus sebesar $1.000\\text{ W/m}^2$. Daya radiasi matahari yang diserap oleh permukaan salju tersebut adalah...',
      options: ['10.000 W', '8.000 W', '1.250 W', '2.000 W'],
      answer: 'D',
      hint: 'Sebesar $\\alpha$ bagian dipantulkan, sehingga bagian yang diserap adalah $(1 - \\alpha)$.',
      solution: '**Diketahui:**\n- Luas hamparan salju $A = 10\\text{ m}^2$\n- Albedo salju $\\alpha = 0{,}8$\n- Intensitas radiasi matahari $I = 1.000\\text{ W/m}^2$\n\n**Ditanya:** Daya radiasi matahari yang diserap permukaan salju, $P_{\\text{serap}}$.\n\n**Langkah Penyelesaian:**\n1. Albedo adalah fraksi radiasi yang dipantulkan, sehingga fraksi radiasi yang diserap adalah:\n$$f_{\\text{serap}} = 1 - \\alpha = 1 - 0{,}8 = 0{,}2$$\n2. Daya radiasi matahari yang datang pada seluruh hamparan salju:\n$$P_{\\text{datang}} = I \\times A = 1.000\\text{ W/m}^2 \\times 10\\text{ m}^2 = 10.000\\text{ W}$$\n3. Daya yang diserap adalah fraksi terserap dikalikan daya datang:\n$$P_{\\text{serap}} = 0{,}2 \\times 10.000\\text{ W} = 2.000\\text{ W}$$\n4. Nilai $8.000\\text{ W}$ adalah daya yang dipantulkan salju, bukan daya yang diserap.\n\n**Kesimpulan:** Daya radiasi matahari yang diserap permukaan salju adalah $2.000\\text{ W}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebanyak $5\\text{ kg}$ es daratan bersuhu $0^\\circ\\text{C}$ mencair seluruhnya menjadi air bersuhu $0^\\circ\\text{C}$ akibat pemanasan lingkungan. Jika kalor lebur es $L_f = 336\\text{ kJ/kg}$, energi kalor yang diserap es tersebut adalah...',
      options: ['67,2 kJ', '1.680 kJ', '336 kJ', '3.360 kJ'],
      answer: 'B',
      hint: 'Pada saat melebur suhu tidak berubah; gunakan rumus kalor laten $Q = m L_f$.',
      solution: '**Diketahui:**\n- Massa es $m = 5\\text{ kg}$\n- Es mencair seluruhnya pada suhu $0^\\circ\\text{C}$\n- Kalor lebur es $L_f = 336\\text{ kJ/kg}$\n\n**Ditanya:** Energi kalor yang diserap es, $Q$.\n\n**Langkah Penyelesaian:**\n1. Pada proses melebur, suhu tetap $0^\\circ\\text{C}$ sehingga seluruh kalor digunakan untuk mengubah wujud padat menjadi cair. Rumus kalor latennya:\n$$Q = m L_f$$\n2. Substitusi massa dan kalor lebur es:\n$$Q = 5\\text{ kg} \\times 336\\text{ kJ/kg} = 1.680\\text{ kJ}$$\n3. Jika hanya $1\\text{ kg}$ es yang dihitung, hasilnya $336\\text{ kJ}$, sedangkan $3.360\\text{ kJ}$ setara dengan massa $10\\text{ kg}$. Untuk massa $5\\text{ kg}$, kalor yang dibutuhkan adalah $1.680\\text{ kJ}$.\n\n**Kesimpulan:** Energi kalor yang diserap es untuk mencair seluruhnya adalah $1.680\\text{ kJ}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Dari sudut pandang fisika, dua penyebab utama naiknya tinggi permukaan air laut secara global akibat pemanasan Bumi adalah...',
      options: [
        'bertambahnya curah hujan di lautan dan mencairnya gunung es yang mengapung di laut',
        'penguapan air laut yang berkurang dan gaya pasang surut bulan yang membesar',
        'pemuaian termal air laut yang menghangat dan mencairnya es daratan (gletser serta lapisan es kutub)',
        'penipisan lapisan ozon dan meningkatnya kecepatan angin laut'
      ],
      answer: 'C',
      hint: 'Pertimbangkan hukum Archimedes mengenai perbedaan dampak pencairan es yang mengapung di laut dibandingkan es di atas permukaan tanah/benua, serta sifat fisis zat cair ketika suhunya meningkat.',
      solution: '**Konsep:** Kenaikan permukaan air laut global ditinjau dari dua mekanisme fisika, yaitu pemuaian termal volume air laut yang menghangat dan penambahan massa air dari pencairan es di daratan.\n\n**Analisis:** Ketika suhu air laut naik, volume air memuai sehingga tinggi permukaan laut bertambah meskipun massa airnya tetap. Selain itu, es yang berada di daratan seperti gletser pegunungan, lapisan es Greenland, dan Antarktika apabila mencair akan mengalir ke laut dan menambah volume air laut. Sebaliknya, es yang mengapung di laut sudah terapung sesuai hukum Archimedes sehingga mencairnya tidak menambah ketinggian air laut secara berarti. Hujan di laut hanya memindahkan air yang sudah ada, penguapan justru mengurangi volume, sedangkan penipisan ozon dan kecepatan angin bukan penyebab utama naiknya permukaan laut.\n\n**Kesimpulan:** Dua penyebab utama naiknya permukaan air laut global adalah pemuaian termal air laut dan mencairnya es daratan.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Wilayah kutub mengalami pemanasan lebih cepat dibandingkan rata-rata global akibat fenomena umpan balik es-albedo. Penjelasan fisis yang paling tepat mengenai mekanisme ini adalah...',
      options: [
        'pencairan es ber-albedo tinggi membuka permukaan laut gelap ber-albedo rendah sehingga makin banyak radiasi matahari terserap dan mempercepat pencairan berikutnya',
        'pencairan es meningkatkan albedo lautan sehingga makin banyak panas dipantulkan kembali ke permukaan kutub',
        'air laut yang mencair membebaskan oksigen sehingga lapisan ozon menebal dan memerangkap panas',
        'es di kutub memiliki kalor jenis lebih kecil daripada aspal sehingga lebih cepat memanas'
      ],
      answer: 'A',
      hint: 'Bandingkan sifat pemantulan radiasi matahari antara permukaan tutupan es yang cerah dan air laut yang gelap, lalu telusuri bagaimana perubahan fraksi radiasi yang diserap memengaruhi laju pemanasan berikutnya.',
      solution: '**Konsep:** Albedo adalah fraksi radiasi matahari yang dipantulkan. Es dan salju memiliki albedo tinggi, sedangkan air laut terbuka memiliki albedo rendah, sehingga perubahan tutupan es memengaruhi banyaknya energi matahari yang diserap.\n\n**Analisis:** Lapisan es dan salju memantulkan sebagian besar radiasi matahari (albedo sekitar $0{,}8$) sehingga panas yang diserap sedikit. Ketika es mencair, permukaan laut gelap dengan albedo rendah (sekitar $0{,}1$) menjadi terbuka. Permukaan gelap ini menyerap jauh lebih banyak energi matahari dan memanaskan air di sekitarnya, sehingga mempercepat pencairan es berikutnya. Rantai sebab-akibat ini merupakan umpan balik positif es-albedo yang membuat wilayah kutub menghangat lebih cepat. Mekanisme ini tidak melibatkan peningkatan albedo lautan, pembebasan oksigen oleh es, atau perbandingan kalor jenis es dan aspal.\n\n**Kesimpulan:** Pencairan es membuka permukaan laut gelap ber-albedo rendah sehingga lebih banyak radiasi matahari terserap dan mempercepat pencairan berikutnya.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Anggap suatu kolom air laut memiliki kedalaman rata-rata $h_0 = 2.000\\text{ m}$ dengan luas penampang horizontal dianggap tetap. Jika seluruh kolom air mengalami kenaikan suhu rata-rata $\\Delta T = 0{,}5^\\circ\\text{C}$ dan koefisien muai volume air laut $\\gamma = 2 \\times 10^{-4}\\ /^\\circ\\text{C}$, kenaikan tinggi permukaan laut akibat pemuaian termal tersebut adalah...',
      options: ['0,02 m', '2,0 m', '0,5 m', '0,2 m'],
      answer: 'D',
      hint: 'Gunakan persamaan pemuaian volume $\\Delta V = \\gamma V_0 \\Delta T$ dengan $V = A h$ (luas penampang horizontal $A$ tetap) untuk menyatakan $\\Delta h$ dalam $h_0$, $\\gamma$, dan $\\Delta T$.',
      solution: '**Diketahui:**\n- Kedalaman rata-rata kolom air $h_0 = 2.000\\text{ m}$\n- Kenaikan suhu rata-rata $\\Delta T = 0{,}5^\\circ\\text{C}$\n- Koefisien muai volume air laut $\\gamma = 2 \\times 10^{-4}\\ /^\\circ\\text{C}$\n- Luas penampang horizontal kolom $A$ dianggap tetap\n\n**Ditanya:** Kenaikan tinggi permukaan laut $\\Delta h$.\n\n**Langkah Penyelesaian:**\n1. Pemuaian volume air mengikuti persamaan:\n$$\\Delta V = \\gamma V_0 \\Delta T$$\ndengan volume awal $V_0 = A h_0$.\n2. Karena luas penampang $A$ tetap, pertambahan volume dapat ditulis $\\Delta V = A \\Delta h$, sehingga:\n$$A \\Delta h = \\gamma (A h_0) \\Delta T \\Rightarrow \\Delta h = \\gamma h_0 \\Delta T$$\n3. Substitusi nilai yang diketahui:\n$$\\Delta h = (2 \\times 10^{-4}\\ /^\\circ\\text{C}) \\times 2.000\\text{ m} \\times 0{,}5^\\circ\\text{C}$$\n$$\\Delta h = 0{,}4 \\times 0{,}5\\text{ m} = 0{,}2\\text{ m}$$\nNilai $0{,}2\\text{ m}$ setara dengan $20\\text{ cm}$. Angka $2{,}0\\text{ m}$ akan muncul jika suhu atau koefisien muai dikalikan dengan faktor yang salah.\n\n**Kesimpulan:** Kenaikan tinggi permukaan laut akibat pemuaian termal kolom air tersebut adalah $0{,}2\\text{ m}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebongkah es daratan bermassa $2\\text{ kg}$ bersuhu $0^\\circ\\text{C}$ menyerap energi kalor dari lingkungan hingga seluruhnya mencair dan air leburannya bersuhu $20^\\circ\\text{C}$. Jika $L_f = 336\\text{ kJ/kg}$ dan kalor jenis air $c = 4{,}2\\text{ kJ/kg}^\\circ\\text{C}$, total kalor yang diserap adalah...',
      options: ['672 kJ', '840 kJ', '168 kJ', '504 kJ'],
      answer: 'B',
      hint: 'Jumlahkan kalor untuk melebur es pada $0^\\circ\\text{C}$ ($m L_f$) dan kalor untuk menaikkan suhu air dari $0^\\circ\\text{C}$ ke $20^\\circ\\text{C}$ ($m c\\,\\Delta T$).',
      solution: '**Diketahui:**\n- Massa es $m = 2\\text{ kg}$\n- Suhu awal es $0^\\circ\\text{C}$\n- Suhu akhir air leburan $20^\\circ\\text{C}$\n- Kalor lebur es $L_f = 336\\text{ kJ/kg}$\n- Kalor jenis air $c = 4{,}2\\text{ kJ/kg}^\\circ\\text{C}$\n\n**Ditanya:** Total kalor yang diserap, $Q_{\\text{total}}$.\n\n**Langkah Penyelesaian:**\n1. Kalor untuk meleburkan seluruh es pada $0^\\circ\\text{C}$ (suhu tetap):\n$$Q_{\\text{lebur}} = m L_f = 2\\text{ kg} \\times 336\\text{ kJ/kg} = 672\\text{ kJ}$$\n2. Kalor untuk menaikkan suhu air dari $0^\\circ\\text{C}$ ke $20^\\circ\\text{C}$:\n$$Q_{\\text{naik}} = m c \\Delta T = 2\\text{ kg} \\times 4{,}2\\text{ kJ/kg}^\\circ\\text{C} \\times 20^\\circ\\text{C} = 168\\text{ kJ}$$\n3. Total kalor adalah jumlah kedua proses:\n$$Q_{\\text{total}} = Q_{\\text{lebur}} + Q_{\\text{naik}} = 672\\text{ kJ} + 168\\text{ kJ} = 840\\text{ kJ}$$\nAngka $672\\text{ kJ}$ hanya memperhitungkan proses peleburan, sedangkan $168\\text{ kJ}$ hanya memperhitungkan pemanasan air setelah mencair.\n\n**Kesimpulan:** Total kalor yang diserap es hingga seluruhnya menjadi air bersuhu $20^\\circ\\text{C}$ adalah $840\\text{ kJ}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Dua planet tanpa atmosfer, X dan Y, memiliki emisivitas permukaan sama ($e = 1$). Dalam kesetimbangan energi radiasi termal, daya radiasi rata-rata yang diserap per satuan luas di Planet X adalah $16$ kali lebih besar daripada di Planet Y. Perbandingan suhu mutlak kesetimbangan permukaan kedua planet ($T_X : T_Y$) adalah...',
      options: ['$16 : 1$', '$4 : 1$', '$2 : 1$', '$1 : 2$'],
      answer: 'C',
      hint: 'Pada kesetimbangan energi, intensitas daya yang dipancarkan sama dengan yang diserap: $\\sigma T^4 = I_{\\text{serap}}$.',
      solution: '**Diketahui:**\n- Emisivitas kedua planet sama, $e = 1$\n- Daya radiasi rata-rata yang diserap per satuan luas di planet X adalah $16$ kali di planet Y, sehingga $I_X = 16 I_Y$\n- Kedua planet berada dalam kesetimbangan energi radiasi termal\n\n**Ditanya:** Perbandingan suhu mutlak kesetimbangan permukaan kedua planet, $T_X : T_Y$.\n\n**Langkah Penyelesaian:**\n1. Dalam kesetimbangan, daya yang dipancarkan per satuan luas sama dengan daya yang diserap per satuan luas:\n$$\\sigma T^4 = I_{\\text{serap}}$$\n2. Untuk kedua planet dengan emisivitas sama:\n$$\\frac{I_X}{I_Y} = \\frac{\\sigma T_X^4}{\\sigma T_Y^4} = \\left(\\frac{T_X}{T_Y}\\right)^4 = 16$$\n3. Tarik akar pangkat empat dari kedua ruas:\n$$\\frac{T_X}{T_Y} = \\sqrt[4]{16} = 2$$\nsehingga $T_X : T_Y = 2 : 1$. Perbandingan $16 : 1$ keliru karena daya sebanding dengan $T^4$, bukan $T$, sedangkan $4 : 1$ akan muncul jika keliru memakai pangkat dua.\n\n**Kesimpulan:** Perbandingan suhu mutlak kesetimbangan permukaan planet X dan Y adalah $2 : 1$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah kota merancang paket kebijakan mitigasi berbasis fisika iklim untuk menekan pemanasan kota dan emisi karbon. Kombinasi tindakan yang secara bersamaan mengurangi penyerapan radiasi inframerah di atmosfer dan meningkatkan pemantulan radiasi matahari gelombang pendek di permukaan kota adalah...',
      options: [
        'mengganti pembangkit listrik batu bara dengan PLTS/PLTP serta melapisi atap bangunan dengan cat putih reflektif',
        'mengganti pembangkit listrik batu bara dengan PLTS/PLTP serta melapisi atap bangunan dan jalan dengan bahan beraspal gelap',
        'melapisi atap bangunan dengan cat putih reflektif serta memperluas pembangkit listrik berbahan bakar minyak solar',
        'memasang kaca gelap penyerap cahaya di atap gedung dan tetap mengoperasikan PLTU batu bara berkapasitas tinggi'
      ],
      answer: 'A',
      hint: 'Cari kombinasi kebijakan yang menghentikan pelepasan gas penahan radiasi termal Bumi ke atmosfer sekaligus memilih warna permukaan yang paling banyak memantulkan cahaya matahari.',
      solution: '**Konsep:** Pemanasan kota dapat ditekan melalui dua jalur fisika iklim: mengurangi emisi gas rumah kaca agar penyerapan radiasi inframerah di atmosfer berkurang, dan memperbesar albedo permukaan agar lebih banyak radiasi matahari gelombang pendek dipantulkan.\n\n**Analisis:** Mengganti pembangkit listrik berbahan bakar batu bara dengan PLTS dan PLTP menurunkan emisi karbon dioksida, sehingga jumlah gas rumah kaca yang menyerap radiasi inframerah dari permukaan Bumi berkurang. Melapisi atap bangunan dengan cat putih reflektif meningkatkan albedo atap, sehingga lebih banyak radiasi matahari gelombang pendek dipantulkan dan panas yang diserap gedung berkurang. Sebaliknya, bahan beraspal gelap ber-albedo rendah dan justru menyerap panas, memperluas pembangkit berbahan bakar minyak tetap menambah emisi, dan kaca gelap penyerap cahaya menambah panas serta mempertahankan PLTU batu bara.\n\n**Kesimpulan:** Kombinasi yang tepat adalah beralih ke PLTS/PLTP sekaligus melapisi atap bangunan dengan cat putih reflektif.\n\nJawaban: **A**.'
    })
  ]
});
