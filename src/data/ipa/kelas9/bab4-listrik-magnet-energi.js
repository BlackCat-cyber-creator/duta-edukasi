import { bab, soal } from '../author.js';

export default bab({
  grade: 9,
  number: 4,
  slug: 'listrik-magnet-energi-alternatif',
  title: 'Listrik, Magnet, dan Sumber Energi Alternatif',
  element: 'Energi dan perubahannya: kelistrikan, kemagnetan, dan energi ramah lingkungan',
  summary: {
    overview: 'Hampir semua peralatan di rumah memakai listrik, dan listrik dihasilkan dengan memanfaatkan kemagnetan. Bab ini membahas listrik statis, arus listrik dan hukum Ohm, rangkaian seri dan paralel, energi dan daya listrik, kemagnetan dan induksi elektromagnetik, serta sumber energi alternatif yang ramah lingkungan.',
    coreConcepts: [
      'Listrik Statis: Benda dapat bermuatan listrik karena menangkap atau melepas elektron, misalnya penggaris plastik yang digosok ke rambut. Muatan sejenis tolak-menolak, muatan berlainan jenis tarik-menarik. Elektroskop digunakan untuk mendeteksi muatan. Petir adalah pelepasan muatan listrik statis yang sangat besar dari awan; penangkal petir mengalirkannya dengan aman ke tanah.',
      'Arus Listrik dan Hukum Ohm: Arus listrik adalah aliran muatan dalam rangkaian tertutup, diukur dengan amperemeter (dipasang seri) dalam ampere (A). Beda potensial (tegangan) diukur dengan voltmeter (dipasang paralel) dalam volt (V). Hukum Ohm: $V = I \\times R$, dengan $R$ hambatan dalam ohm (Ω). Konduktor mudah menghantarkan listrik (tembaga, besi), isolator sulit (plastik, karet, kayu kering).',
      'Rangkaian Seri dan Paralel: Pada rangkaian seri, arus di setiap hambatan sama dan $R_s = R_1 + R_2 + \\dots$; jika satu lampu putus, semua padam. Pada rangkaian paralel, tegangan di setiap cabang sama dan $\\dfrac{1}{R_p} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dots$; jika satu lampu putus, lampu lain tetap menyala. Instalasi listrik rumah memakai rangkaian paralel.',
      'Energi dan Daya Listrik: Energi listrik $W = V \\times I \\times t$ (joule). Daya listrik $P = V \\times I$ (watt). PLN menghitung pemakaian dalam kilowatt jam (kWh): energi (kWh) = daya (kW) × waktu (jam). Biaya = energi (kWh) × tarif per kWh. Hemat listrik: matikan alat yang tidak dipakai, gunakan lampu LED, dan manfaatkan cahaya matahari.',
      'Kemagnetan dan Induksi Elektromagnetik: Magnet memiliki kutub utara dan selatan; kutub sejenis tolak-menolak, berlainan tarik-menarik. Benda feromagnetik (besi, baja, nikel) dapat dibuat magnet dengan cara menggosok, induksi, atau dialiri arus listrik (elektromagnet). Bumi bersifat magnet sehingga jarum kompas menunjuk utara–selatan. Elektromagnet makin kuat jika lilitan atau arus diperbesar dan diberi inti besi. Induksi elektromagnetik: perubahan medan magnet di sekitar kumparan menghasilkan arus listrik; prinsip ini dipakai pada generator dan dinamo sepeda.',
      'Sumber Energi Alternatif: Bahan bakar fosil (minyak bumi, batu bara, gas alam) tidak terbarukan dan menghasilkan gas rumah kaca. Sumber energi terbarukan: energi surya (panel surya), angin (kincir/turbin angin), air (PLTA, mikrohidro), panas bumi (PLTP, banyak di Indonesia karena banyak gunung api), biomassa dan biogas (kotoran ternak, sampah organik), serta gelombang laut. Pemanfaatannya mengurangi polusi dan membantu mengatasi perubahan iklim.'
    ],
    keyFormulas: [
      { label: 'Hukum Ohm', formula: 'V = I \\times R' },
      { label: 'Hambatan seri & paralel', formula: 'R_s = R_1 + R_2 \\qquad \\dfrac{1}{R_p} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2}' },
      { label: 'Energi & daya listrik', formula: 'W = V I t \\qquad P = V I' },
      { label: 'Energi dalam kWh', formula: 'W\\ (\\text{kWh}) = P\\ (\\text{kW}) \\times t\\ (\\text{jam})' }
    ],
    workedExamples: [
      {
        title: 'Hukum Ohm',
        problem: 'Sebuah lampu dengan hambatan 30 Ω dipasang pada tegangan 6 V. Berapa kuat arus yang mengalir?',
        solution: '$I = V : R = 6 : 30 = 0{,}2\\ \\text{A}$.'
      },
      {
        title: 'Hambatan pengganti',
        problem: 'Dua hambatan 6 Ω dan 3 Ω disusun (a) seri, (b) paralel. Tentukan hambatan penggantinya.',
        solution: '(a) Seri: $R_s = 6 + 3 = 9\\ \\Omega$.\n(b) Paralel: $\\dfrac{1}{R_p} = \\dfrac{1}{6} + \\dfrac{1}{3} = \\dfrac{1 + 2}{6} = \\dfrac{3}{6}$, sehingga $R_p = 2\\ \\Omega$.'
      },
      {
        title: 'Menghitung biaya listrik',
        problem: 'Sebuah televisi 100 W menyala 5 jam setiap hari. Tarif listrik Rp1.500 per kWh. Berapa biaya untuk 30 hari?',
        solution: 'Energi per hari = 0,1 kW × 5 jam = 0,5 kWh. Selama 30 hari = 15 kWh. Biaya = 15 × Rp1.500 = **Rp22.500**.'
      }
    ],
    misconceptions: [
      'Menganggap arus listrik "habis" setelah melewati lampu. Arus yang masuk sama dengan arus yang keluar; yang berubah adalah energi listrik menjadi cahaya dan kalor.',
      'Menganggap hambatan paralel lebih besar daripada hambatan terkecilnya. Hambatan pengganti paralel selalu lebih kecil daripada hambatan terkecil.',
      'Menganggap semua logam dapat ditarik magnet. Aluminium, tembaga, dan emas tidak ditarik magnet; yang tertarik kuat adalah besi, baja, nikel, dan kobalt.'
    ],
    tutorTip: 'Untuk hukum Ohm, pakai segitiga "V di atas, I dan R di bawah": tutup besaran yang dicari. V = I × R, I = V : R, R = V : I.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Dua benda bermuatan listrik negatif didekatkan. Yang akan terjadi adalah...',
      options: ['tarik-menarik', 'tolak-menolak', 'tidak terjadi apa-apa', 'muatannya menjadi positif'],
      answer: 'B',
      hint: 'Muatan sejenis...',
      solution: '**Konsep:** Benda bermuatan listrik berinteraksi melalui gaya listrik. Muatan yang sejenis (sama-sama positif atau sama-sama negatif) akan tolak-menolak, sedangkan muatan yang tidak sejenis (positif dan negatif) akan tarik-menarik.\n\n**Analisis:** Kedua benda sama-sama bermuatan negatif sehingga termasuk muatan sejenis. Elektron-elektron pada kedua benda saling menolak, sehingga muncul gaya tolak-menolak yang membuat kedua benda saling menjauh. Muatan masing-masing benda tidak berubah menjadi positif.\n\n**Kesimpulan:** Dua benda bermuatan negatif yang didekatkan akan tolak-menolak.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Alat untuk mengukur kuat arus listrik dan cara memasangnya dalam rangkaian adalah...',
      options: ['voltmeter, dipasang paralel', 'ohmmeter, dipasang paralel', 'amperemeter, dipasang seri', 'voltmeter, dipasang seri'],
      answer: 'C',
      hint: 'Arus harus melewati alat ukurnya.',
      solution: '**Konsep:** Alat ukur listrik meliputi amperemeter untuk mengukur kuat arus, voltmeter untuk mengukur beda potensial (tegangan), dan ohmmeter untuk mengukur hambatan. Cara pemasangan alat ukur harus sesuai fungsinya.\n\n**Analisis:** Untuk mengukur kuat arus, amperemeter dipasang seri dengan komponen yang akan diukur agar seluruh arus yang mengalir melalui komponen juga melewati amperemeter. Amperemeter memiliki hambatan dalam sangat kecil supaya tidak mengganggu arus. Voltmeter dipasang paralel dengan komponen agar mengukur beda potensial antara kedua ujung komponen tersebut.\n\n**Kesimpulan:** Alat untuk mengukur kuat arus listrik adalah amperemeter yang dipasang seri.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Bahan berikut yang termasuk isolator listrik adalah...',
      options: ['karet', 'tembaga', 'besi', 'aluminium'],
      answer: 'A',
      hint: 'Isolator sulit menghantarkan listrik.',
      solution: '**Konsep:** Berdasarkan kemampuan menghantarkan listrik, bahan dibedakan menjadi konduktor, isolator, dan semikonduktor. Konduktor mudah menghantarkan listrik, sedangkan isolator sulit atau tidak dapat menghantarkan listrik.\n\n**Analisis:** Karet tidak memiliki elektron bebas yang cukup untuk menghantarkan arus listrik sehingga termasuk isolator. Karena sifatnya yang tidak menghantarkan listrik, karet dan plastik sering digunakan sebagai pembungkus kabel sebagai pengaman. Tembaga, besi, dan aluminium adalah logam yang memiliki banyak elektron bebas sehingga termasuk konduktor yang baik.\n\n**Kesimpulan:** Bahan yang termasuk isolator listrik adalah karet.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sumber energi berikut yang termasuk sumber energi terbarukan adalah...',
      options: ['batu bara', 'minyak bumi', 'gas alam', 'panas bumi'],
      answer: 'D',
      hint: 'Sumber yang tidak habis dalam waktu singkat.',
      solution: '**Konsep:** Energi terbarukan adalah sumber energi yang dapat diperbarui secara alami dalam waktu relatif singkat dan tidak akan habis jika digunakan secara berkelanjutan. Energi tak terbarukan berasal dari bahan bakar fosil yang pembentukannya memerlukan waktu sangat lama.\n\n**Analisis:** Panas bumi berasal dari panas dalam inti bumi yang terus-menerus tersedia secara alami sehingga termasuk energi terbarukan. Panas bumi dimanfaatkan untuk pembangkit listrik tenaga panas bumi dan pemanas. Batu bara, minyak bumi, dan gas alam adalah bahan bakar fosil yang cadangannya terbatas dan akan habis jika terus ditambang.\n\n**Kesimpulan:** Sumber energi yang termasuk energi terbarukan adalah panas bumi.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Jarum kompas selalu menunjuk arah utara–selatan karena...',
      options: ['jarum kompas terbuat dari plastik', 'bumi bersifat seperti magnet besar', 'kompas dipengaruhi angin', 'matahari menarik jarum kompas'],
      answer: 'B',
      hint: 'Jarum kompas adalah magnet kecil.',
      solution: '**Konsep:** Bumi memiliki medan magnet besar yang dihasilkan oleh pergerakan cairan logam di inti bumi. Medan magnet bumi memiliki kutub-kutub magnet, yaitu kutub utara dan kutub selatan magnetik.\n\n**Analisis:** Jarum kompas adalah magnet kecil yang dapat berputar bebas. Karena berada dalam medan magnet bumi, kutub-kutub jarum kompas mengalami gaya magnet yang mengarahkannya sejajar dengan garis medan magnet bumi, yaitu ke arah utara dan selatan. Jarum kompas tidak terbuat dari plastik, tidak digerakkan oleh angin, dan matahari tidak menariknya secara magnetis.\n\n**Kesimpulan:** Jarum kompas selalu menunjuk arah utara-selatan karena bumi bersifat seperti magnet besar.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah resistor 20 Ω dihubungkan dengan sumber tegangan 12 V. Kuat arus yang mengalir adalah...',
      options: ['240 A', '1,67 A', '32 A', '0,6 A'],
      answer: 'D',
      hint: 'Gunakan Hukum Ohm yang menghubungkan beda potensial, hambatan, dan kuat arus listrik ($I = V : R$).',
      solution: '**Diketahui:** Hambatan resistor $R = 20\\ \\Omega$ dan tegangan sumber $V = 12\\ \\text{V}$.\n\n**Ditanya:** Kuat arus listrik yang mengalir ($I$).\n\n**Langkah Penyelesaian:**\n1. Menurut hukum Ohm, kuat arus sebanding dengan tegangan dan berbanding terbalik dengan hambatan:\n$$I = \\frac{V}{R}$$\n2. Substitusi nilai tegangan dan hambatan, lalu hitung:\n$$I = \\frac{12\\ \\text{V}}{20\\ \\Omega} = 0{,}6\\ \\text{A}$$\n\n**Kesimpulan:** Kuat arus yang mengalir melalui resistor adalah 0,6 A.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Perhatikan rangkaian seri pada gambar. Baterai 12 V dihubungkan dengan dua hambatan 4 Ω dan 2 Ω yang disusun seri. Kuat arus pada rangkaian adalah...',
      options: ['2 A', '3 A', '6 A', '72 A'],
      answer: 'A',
      hint: 'Jumlahkan dulu hambatannya, lalu gunakan hukum Ohm.',
      solution: '**Diketahui:** Tegangan baterai $V = 12\\ \\text{V}$ dan dua hambatan disusun seri, yaitu $R_1 = 4\\ \\Omega$ dan $R_2 = 2\\ \\Omega$.\n\n**Ditanya:** Kuat arus pada rangkaian ($I$).\n\n**Langkah Penyelesaian:**\n1. Pada rangkaian seri, hambatan total adalah jumlah semua hambatan:\n$$R_s = R_1 + R_2 = 4\\ \\Omega + 2\\ \\Omega = 6\\ \\Omega$$\n2. Gunakan hukum Ohm untuk menghitung kuat arus total:\n$$I = \\frac{V}{R_s} = \\frac{12\\ \\text{V}}{6\\ \\Omega} = 2\\ \\text{A}$$\n3. Karena disusun seri, arus yang mengalir pada setiap hambatan sama dengan arus total, yaitu 2 A.\n\n**Kesimpulan:** Kuat arus pada rangkaian seri tersebut adalah 2 A.\n\nJawaban: **A**.',
      visual: {
        type: 'circuit',
        props: { title: 'Rangkaian Seri', mode: 'series', batteryLabel: '12 V', resistors: ['4 Ω', '2 Ω'] }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Lampu-lampu di rumah dipasang secara paralel. Keuntungan susunan ini adalah...',
      options: [
        'jika satu lampu padam, lampu lain tetap menyala dan setiap lampu mendapat tegangan yang sama',
        'arus listrik menjadi lebih kecil',
        'kabel yang diperlukan lebih sedikit',
        'semua lampu dapat dimatikan dengan satu sakelar'
      ],
      answer: 'A',
      hint: 'Setiap cabang paralel memiliki jalur sendiri.',
      solution: '**Konsep:** Rangkaian listrik dapat disusun seri atau paralel. Pada rangkaian paralel, komponen-komponen dipasang bercabang sehingga masing-masing memiliki jalur arus sendiri.\n\n**Analisis:** Lampu-lampu di rumah dipasang paralel karena setiap lampu terhubung langsung dengan sumber tegangan melalui cabangnya sendiri. Akibatnya, setiap lampu mendapat tegangan yang sama, yaitu tegangan sumber, dan jika satu lampu padam atau dilepas, cabang lain tetap tersambung sehingga lampu lain tetap menyala. Kekurangan susunan paralel adalah memerlukan kabel lebih banyak dan arus total lebih besar, bukan lebih kecil.\n\n**Kesimpulan:** Keuntungan susunan paralel adalah jika satu lampu padam, lampu lain tetap menyala dan setiap lampu mendapat tegangan yang sama.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Kekuatan sebuah elektromagnet dapat diperbesar dengan cara...',
      options: [
        'mengurangi jumlah lilitan',
        'memperkecil arus listrik',
        'memperbanyak lilitan dan memperbesar arus listrik',
        'mengganti inti besi dengan inti plastik'
      ],
      answer: 'C',
      hint: 'Tiga hal: lilitan, arus, dan inti besi.',
      solution: '**Konsep:** Elektromagnet adalah kumparan berarus yang menghasilkan medan magnet, biasanya dengan inti besi di dalamnya. Kekuatan medan magnet elektromagnet dipengaruhi oleh jumlah lilitan, besar arus listrik, dan jenis inti yang digunakan.\n\n**Analisis:** Memperbanyak jumlah lilitan akan memperkuat medan magnet karena lebih banyak kawat berarus yang berkontribusi. Memperbesar arus listrik juga memperkuat medan magnet. Selain itu, penggunaan inti besi (bahan ferromagnetik) memperkuat medan magnet jauh lebih baik daripada inti plastik atau udara. Sebaliknya, mengurangi lilitan, memperkecil arus, atau mengganti inti besi dengan plastik justru melemahkan elektromagnet.\n\n**Kesimpulan:** Kekuatan elektromagnet dapat diperbesar dengan memperbanyak lilitan dan memperbesar arus listrik.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah setrika memiliki daya 300 W dan digunakan selama 2 jam. Energi listrik yang digunakan adalah...',
      options: ['150 kWh', '0,6 kWh', '600 kWh', '6 kWh'],
      answer: 'B',
      hint: 'Ubah watt menjadi kilowatt.',
      solution: '**Diketahui:** Daya setrika $P = 300\\ \\text{W}$ dan lama penggunaan $t = 2\\ \\text{jam}$.\n\n**Ditanya:** Energi listrik yang digunakan ($W$) dalam kWh.\n\n**Langkah Penyelesaian:**\n1. Ubah satuan daya dari watt ke kilowatt:\n$$P = 300\\ \\text{W} = 0{,}3\\ \\text{kW}$$\n2. Energi listrik adalah hasil kali daya dan waktu penggunaan:\n$$W = P \\times t = 0{,}3\\ \\text{kW} \\times 2\\ \\text{jam} = 0{,}6\\ \\text{kWh}$$\n\n**Kesimpulan:** Energi listrik yang digunakan setrika adalah 0,6 kWh.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Perhatikan rangkaian paralel pada gambar. Dua hambatan 6 Ω dan 3 Ω disusun paralel lalu dihubungkan dengan baterai 6 V. Kuat arus total yang keluar dari baterai adalah...',
      options: ['0,67 A', '1 A', '2 A', '3 A'],
      answer: 'D',
      hint: 'Hitung hambatan pengganti paralel: $\\frac{1}{R_p} = \\frac{1}{6} + \\frac{1}{3}$.',
      solution: '**Diketahui:** Dua hambatan disusun paralel, $R_1 = 6\\ \\Omega$ dan $R_2 = 3\\ \\Omega$, serta tegangan baterai $V = 6\\ \\text{V}$.\n\n**Ditanya:** Kuat arus total yang keluar dari baterai ($I$).\n\n**Langkah Penyelesaian:**\n1. Hitung hambatan pengganti rangkaian paralel:\n$$\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} = \\frac{1}{6} + \\frac{1}{3} = \\frac{1}{6} + \\frac{2}{6} = \\frac{3}{6}$$\n2. Dari persamaan tersebut diperoleh:\n$$R_p = \\frac{6}{3}\\ \\Omega = 2\\ \\Omega$$\n3. Gunakan hukum Ohm untuk menghitung arus total:\n$$I = \\frac{V}{R_p} = \\frac{6\\ \\text{V}}{2\\ \\Omega} = 3\\ \\text{A}$$\n\n**Kesimpulan:** Kuat arus total yang keluar dari baterai adalah 3 A.\n\nJawaban: **D**.',
      visual: {
        type: 'circuit',
        props: { title: 'Rangkaian Paralel', mode: 'parallel', batteryLabel: '6 V', resistors: ['6 Ω', '3 Ω'] }
      }
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah rumah menyalakan 4 lampu masing-masing 25 W selama 10 jam setiap hari. Jika tarif listrik Rp1.500 per kWh, biaya pemakaian lampu selama 30 hari adalah...',
      options: ['Rp4.500', 'Rp15.000', 'Rp45.000', 'Rp450.000'],
      answer: 'C',
      hint: 'Total daya × waktu → kWh, lalu kalikan tarif.',
      solution: '**Diketahui:** Empat lampu masing-masing berdaya $25\\ \\text{W}$ menyala $10\\ \\text{jam}$ setiap hari selama 30 hari, dengan tarif listrik Rp1.500 per kWh.\n\n**Ditanya:** Biaya pemakaian lampu selama 30 hari.\n\n**Langkah Penyelesaian:**\n1. Hitung daya total keempat lampu, lalu ubah ke kilowatt:\n$$P_{\\text{total}} = 4 \\times 25\\ \\text{W} = 100\\ \\text{W} = 0{,}1\\ \\text{kW}$$\n2. Hitung energi listrik per hari:\n$$W_{\\text{harian}} = P_{\\text{total}} \\times t = 0{,}1\\ \\text{kW} \\times 10\\ \\text{jam} = 1\\ \\text{kWh}$$\n3. Hitung energi listrik selama 30 hari:\n$$W_{30} = 1\\ \\text{kWh} \\times 30 = 30\\ \\text{kWh}$$\n4. Kalikan energi total dengan tarif listrik per kWh:\n$$\\text{Biaya} = 30\\ \\text{kWh} \\times \\text{Rp}1.500/\\text{kWh} = \\text{Rp}45.000$$\n\n**Kesimpulan:** Biaya pemakaian lampu selama 30 hari adalah Rp45.000.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Dinamo sepeda menyalakan lampu ketika roda berputar. Prinsip kerja dinamo adalah...',
      options: [
        'listrik statis akibat gesekan ban dengan jalan',
        'induksi elektromagnetik: magnet yang berputar di dekat kumparan menghasilkan arus listrik',
        'reaksi kimia seperti pada baterai',
        'pemuaian logam akibat panas'
      ],
      answer: 'B',
      hint: 'Perubahan medan magnet di sekitar kumparan.',
      solution: '**Konsep:** Induksi elektromagnetik adalah timbulnya arus listrik pada suatu kumparan akibat perubahan medan magnet yang melewatinya. Prinsip ini digunakan pada generator dan dinamo.\n\n**Analisis:** Pada dinamo sepeda, magnet berputar karena roda sepeda berputar. Gerakan magnet di dekat kumparan menyebabkan medan magnet yang melalui kumparan berubah-ubah arah dan besarnya. Perubahan medan magnet ini menginduksi kumparan sehingga timbul beda potensial dan arus listrik yang menyalakan lampu. Dinamo tidak bekerja karena listrik statis gesekan, reaksi kimia seperti baterai, atau pemuaian logam.\n\n**Kesimpulan:** Prinsip kerja dinamo adalah induksi elektromagnetik, yaitu magnet yang berputar di dekat kumparan menghasilkan arus listrik.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah lampu dirancang untuk tegangan 220 V dan daya 55 W. Kuat arus yang mengalir saat lampu menyala normal adalah...',
      options: ['0,25 A', '4 A', '12.100 A', '2,5 A'],
      answer: 'A',
      hint: '$P = V \\times I$.',
      solution: '**Diketahui:** Tegangan operasi lampu $V = 220\\ \\text{V}$ dan daya lampu $P = 55\\ \\text{W}$.\n\n**Ditanya:** Kuat arus yang mengalir saat lampu menyala normal ($I$).\n\n**Langkah Penyelesaian:**\n1. Daya listrik dinyatakan sebagai hasil kali tegangan dan kuat arus:\n$$P = V \\times I$$\n2. Susun rumus untuk kuat arus, lalu substitusi nilai yang diketahui:\n$$I = \\frac{P}{V} = \\frac{55\\ \\text{W}}{220\\ \\text{V}}$$\n3. Hitung hasilnya:\n$$I = 0{,}25\\ \\text{A}$$\n\n**Kesimpulan:** Kuat arus yang mengalir saat lampu menyala normal adalah 0,25 A.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah desa terpencil di dekat sungai berarus deras di pegunungan belum mendapat aliran listrik PLN. Pilihan sumber energi alternatif yang paling sesuai beserta alasannya adalah...',
      options: [
        'PLTU batu bara, karena paling murah',
        'pembangkit listrik tenaga gelombang laut, karena energinya besar',
        'pembangkit listrik tenaga mikrohidro, karena memanfaatkan aliran sungai yang tersedia dan ramah lingkungan',
        'generator diesel, karena tidak memerlukan bahan bakar'
      ],
      answer: 'C',
      hint: 'Sesuaikan dengan sumber daya yang ada di lokasi.',
      solution: '**Konsep:** Pemilihan sumber energi alternatif harus mempertimbangkan sumber daya alam yang tersedia di lokasi, ketersediaan teknologi, serta dampak terhadap lingkungan. Pembangkit listrik tenaga mikrohidro memanfaatkan energi kinetik dan potensial aliran air sungai berskala kecil.\n\n**Analisis:** Desa terpencil di pegunungan dekat sungai berarus deras memiliki sumber daya air yang melimpah dan medan yang mendukung. Mikrohidro mengubah aliran air tersebut menjadi energi listrik melalui turbin dan generator, sehingga sesuai dengan kondisi setempat, energinya terbarukan, dan ramah lingkungan. PLTU batu bara menimbulkan polusi dan memerlukan pengangkutan bahan bakar. Tenaga gelombang laut tidak cocok karena desa berada di pegunungan jauh dari laut. Generator diesel juga memerlukan bahan bakar yang harus diangkut dan menghasilkan polusi.\n\n**Kesimpulan:** Pilihan yang paling sesuai adalah pembangkit listrik tenaga mikrohidro karena memanfaatkan aliran sungai yang tersedia dan ramah lingkungan.\n\nJawaban: **C**.'
    })
  ]
});
