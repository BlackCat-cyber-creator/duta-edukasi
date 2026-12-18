import { bab, soal } from '../author.js';

export default bab({
  grade: 7,
  number: 7,
  slug: 'bumi-dan-tata-surya',
  title: 'Bumi dan Tata Surya',
  element: 'Bumi dan antariksa: posisi relatif bumi–bulan–matahari',
  summary: {
    overview: 'Bumi adalah salah satu anggota tata surya yang berpusat pada matahari. Bab ini membahas anggota tata surya, gerak rotasi dan revolusi bumi beserta akibatnya, gerak bulan, fase bulan, gerhana, pasang surut, serta atmosfer bumi dan efek rumah kaca.',
    coreConcepts: [
      'Anggota Tata Surya: Matahari sebagai pusat dan sumber energi; delapan planet berurutan dari yang terdekat: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus. Planet dalam (Merkurius, Venus) orbitnya di dalam orbit bumi; planet luar (Mars sampai Neptunus) di luar orbit bumi. Anggota lain: satelit, asteroid (sabuk asteroid antara Mars dan Jupiter), komet (berekor, menjauhi matahari), dan meteoroid (disebut meteor saat terbakar di atmosfer, meteorit jika sampai ke permukaan bumi).',
      'Rotasi Bumi: Bumi berputar pada porosnya dari barat ke timur selama sekitar 24 jam. Akibatnya: pergantian siang dan malam, gerak semu harian matahari (terbit di timur, terbenam di barat), dan perbedaan waktu. Setiap 15° bujur berbeda waktu 1 jam (360° : 24 jam). Indonesia memiliki tiga zona: WIB (UTC+7), WITA (UTC+8), dan WIT (UTC+9).',
      'Revolusi Bumi: Bumi mengelilingi matahari selama sekitar 365¼ hari (satu tahun) dengan poros miring 23,5°. Akibatnya: pergantian musim di belahan bumi utara dan selatan, gerak semu tahunan matahari (antara 23,5° LU dan 23,5° LS), perbedaan lama siang dan malam, serta terlihatnya rasi bintang yang berbeda tiap bulan. Tahun kabisat (366 hari) muncul setiap 4 tahun dari sisa ¼ hari.',
      'Gerak Bulan dan Fase Bulan: Bulan berotasi dan berevolusi mengelilingi bumi dengan periode sama (sekitar 27,3 hari), sehingga sisi bulan yang menghadap bumi selalu sama. Fase bulan (bulan baru, sabit, kuartal pertama, purnama, kuartal akhir) terjadi karena posisi bulan terhadap bumi dan matahari berubah, sehingga bagian bulan yang terkena cahaya matahari dan terlihat dari bumi berubah. Satu siklus dari purnama ke purnama sekitar 29,5 hari.',
      'Gerhana dan Pasang Surut: Gerhana matahari terjadi saat bulan berada di antara matahari dan bumi (fase bulan baru), sehingga bayangan bulan jatuh ke bumi. Gerhana bulan terjadi saat bumi berada di antara matahari dan bulan (fase purnama), sehingga bulan masuk bayangan bumi. Pasang surut air laut disebabkan terutama oleh gaya gravitasi bulan; pasang tertinggi (pasang purnama) terjadi saat bulan baru dan purnama karena matahari, bumi, dan bulan segaris.',
      'Atmosfer dan Efek Rumah Kaca: Atmosfer melindungi bumi dari radiasi berbahaya dan menjaga suhu. Gas rumah kaca (karbon dioksida, metana, uap air) menahan sebagian panas yang dipantulkan bumi. Pertambahan gas rumah kaca dari pembakaran bahan bakar fosil dan penebangan hutan memperkuat efek ini sehingga suhu rata-rata bumi naik (pemanasan global) dan memicu perubahan iklim.'
    ],
    keyFormulas: [
      { label: 'Perbedaan waktu karena bujur', formula: '\\Delta t = \\dfrac{\\Delta \\text{bujur}}{15^\\circ} \\ \\text{jam}' },
      { label: 'Urutan planet', formula: '\\text{Me – V – B – Ma – J – S – U – N}' },
      { label: 'Posisi saat gerhana', formula: '\\text{G. matahari: M – Bl – B} \\qquad \\text{G. bulan: M – B – Bl}' }
    ],
    workedExamples: [
      {
        title: 'Menghitung perbedaan waktu',
        problem: 'Kota A terletak di 105° BT dan kota B di 135° BT. Jika di kota A pukul 08.00, pukul berapa di kota B?',
        solution: 'Selisih bujur = 135° − 105° = 30°. Selisih waktu = 30° : 15° = 2 jam. Kota B lebih ke timur sehingga lebih dahulu: 08.00 + 2 jam = **10.00**.'
      },
      {
        title: 'Konversi WIB ke WIT',
        problem: 'Pertandingan di Jakarta dimulai pukul 19.30 WIB. Pukul berapa siaran itu di Jayapura (WIT)?',
        solution: 'WIT = WIB + 2 jam, jadi 19.30 + 2 jam = **21.30 WIT**.'
      },
      {
        title: 'Menjelaskan gerhana',
        problem: 'Mengapa gerhana matahari hanya dapat terjadi pada fase bulan baru?',
        solution: 'Gerhana matahari memerlukan posisi matahari – bulan – bumi segaris dengan bulan di tengah. Posisi bulan di antara matahari dan bumi itulah fase bulan baru.'
      }
    ],
    misconceptions: [
      'Menganggap matahari benar-benar bergerak dari timur ke barat setiap hari. Yang bergerak adalah bumi (rotasi), sehingga matahari tampak bergerak (gerak semu).',
      'Menganggap fase bulan disebabkan oleh bayangan bumi. Fase bulan terjadi karena perubahan sudut pandang terhadap bagian bulan yang diterangi matahari; bayangan bumi hanya menutupi bulan saat gerhana bulan.',
      'Menganggap musim terjadi karena jarak bumi ke matahari berubah. Musim terutama disebabkan oleh kemiringan poros bumi saat berevolusi.'
    ],
    tutorTip: 'Ingat urutan planet dengan kalimat "Mari Venus Bumi Makan Jambu Sambil Udara Nyaman" (Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus).'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Planet yang orbitnya terletak di antara orbit Bumi dan orbit Jupiter adalah...',
      options: ['Venus', 'Saturnus', 'Mars', 'Merkurius'],
      answer: 'C',
      hint: 'Urutkan planet dari matahari.',
      solution: '**Konsep:** Planet-planet dalam tata surya mengelilingi Matahari dengan urutan orbit dari yang terdekat ke terjauh, yaitu Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, dan Neptunus.\n\n**Analisis:** Berdasarkan urutan tersebut, planet yang berada di antara orbit Bumi dan orbit Jupiter adalah Mars. Venus dan Merkurius berada lebih dekat ke Matahari daripada Bumi, sedangkan Saturnus berada lebih jauh daripada Jupiter. Jadi planet yang tepat mengisi celah antara Bumi dan Jupiter adalah Mars.\n\n**Kesimpulan:** Planet yang orbitnya terletak di antara orbit Bumi dan Jupiter adalah Mars.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pergantian siang dan malam disebabkan oleh...',
      options: ['revolusi bumi', 'rotasi bumi', 'revolusi bulan', 'rotasi matahari'],
      answer: 'B',
      hint: 'Peristiwa ini berlangsung setiap 24 jam.',
      solution: '**Konsep:** Rotasi Bumi adalah gerakan Bumi berputar pada porosnya dari barat ke timur dengan periode sekitar 24 jam. Revolusi Bumi adalah gerakan Bumi mengelilingi Matahari dengan periode sekitar satu tahun.\n\n**Analisis:** Karena Bumi berotasi, bagian Bumi yang menghadap Matahari bergantian mengalami siang dan bagian yang membelakangi mengalami malam. Peristiwa lain akibat rotasi Bumi antara lain gerak semu harian Matahari dan perbedaan waktu antardaerah. Revolusi Bumi menyebabkan perubahan posisi bintang, pergantian musim, dan perbedaan lama siang-malam sepanjang tahun. Rotasi Matahari dan revolusi Bulan tidak menyebabkan pergantian siang dan malam di Bumi.\n\n**Kesimpulan:** Pergantian siang dan malam disebabkan oleh rotasi Bumi.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Benda langit yang memiliki ekor dan ekornya selalu menjauhi matahari adalah...',
      options: ['komet', 'asteroid', 'meteorit', 'satelit'],
      answer: 'A',
      hint: 'Ekornya terbentuk dari es dan debu yang menguap ketika mendekati matahari.',
      solution: '**Konsep:** Komet adalah benda langit yang tersusun dari es, debu, dan batuan. Asteroid adalah benda langit kecil berbatu yang banyak berada di sabuk asteroid antara Mars dan Jupiter. Meteorit adalah meteor yang sampai ke permukaan Bumi, sedangkan satelit adalah benda langit yang mengelilingi planet.\n\n**Analisis:** Ketika komet mendekati Matahari, es dan debu pada komet menguap dan membentuk koma serta ekor. Angin dan radiasi Matahari mendorong material ekor sehingga ekor komet selalu mengarah menjauhi Matahari. Ciri memiliki ekor yang menjauhi Matahari ini tidak dimiliki asteroid, meteorit, maupun satelit.\n\n**Kesimpulan:** Benda langit yang memiliki ekor dan ekornya selalu menjauhi Matahari adalah komet.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Gerhana bulan terjadi ketika...',
      options: [
        'bulan berada di antara matahari dan bumi',
        'matahari berada di antara bumi dan bulan',
        'bumi berada di antara matahari dan bulan',
        'bulan berada pada fase kuartal pertama'
      ],
      answer: 'C',
      hint: 'Bulan masuk ke bayangan bumi.',
      solution: '**Konsep:** Gerhana Bulan terjadi ketika Bulan masuk ke dalam bayangan Bumi. Posisi sejajar ketiga benda langit saat gerhana Bulan adalah Matahari – Bumi – Bulan, sehingga Bumi berada di antara Matahari dan Bulan. Peristiwa ini terjadi ketika fase Bulan purnama.\n\n**Analisis:** Jika Bulan berada di antara Matahari dan Bumi, bayangan Bulan jatuh ke Bumi dan terjadi gerhana Matahari, bukan gerhana Bulan. Posisi Matahari di antara Bumi dan Bulan tidak mungkin terjadi karena Bulan mengelilingi Bumi. Fase kuartal pertama tidak membuat Bulan masuk ke bayangan Bumi. Oleh sebab itu, gerhana Bulan terjadi saat Bumi berada di antara Matahari dan Bulan.\n\n**Kesimpulan:** Gerhana Bulan terjadi ketika Bumi berada di antara Matahari dan Bulan.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Waktu yang diperlukan bumi untuk satu kali mengelilingi matahari adalah sekitar...',
      options: ['24 jam', '29,5 hari', '27,3 hari', '365¼ hari'],
      answer: 'D',
      hint: 'Periode revolusi bumi menjadi dasar satu tahun.',
      solution: '**Konsep:** Revolusi Bumi adalah gerakan Bumi mengelilingi Matahari. Satu kali revolusi Bumi memerlukan waktu sekitar 365¼ hari dan dijadikan dasar perhitungan satu tahun dalam kalender Masehi.\n\n**Analisis:** Sisa ¼ hari setiap tahun dikumpulkan selama empat tahun menjadi satu hari tambahan pada tahun kabisat. Angka 24 jam adalah periode rotasi Bumi, 29,5 hari adalah periode sinodis fase Bulan (bulan baru ke bulan baru berikutnya), dan 27,3 hari adalah periode revolusi sideris Bulan mengelilingi Bumi. Jadi waktu satu kali revolusi Bumi adalah sekitar 365¼ hari.\n\n**Kesimpulan:** Waktu yang diperlukan Bumi untuk satu kali mengelilingi Matahari adalah sekitar 365¼ hari.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Kota P terletak pada 110° BT dan kota Q pada 125° BT. Jika di kota P pukul 09.00, waktu di kota Q adalah...',
      options: ['08.00', '10.00', '09.15', '11.00'],
      answer: 'B',
      hint: 'Setiap 15° bujur berbeda 1 jam; kota yang lebih timur lebih dahulu.',
      solution: '**Diketahui:**\n- Kota P pada $110^\\circ$ BT, pukul $09.00$\n- Kota Q pada $125^\\circ$ BT\n\n**Ditanya:** Waktu di kota Q.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih bujur kedua kota:\n\n$$\\Delta \\lambda = 125^\\circ - 110^\\circ = 15^\\circ$$\n\n2. Bumi berputar $360^\\circ$ dalam 24 jam sehingga setiap $15^\\circ$ bujur setara selisih waktu 1 jam:\n\n$$\\Delta t = \\frac{15^\\circ}{15^\\circ/\\text{jam}} = 1\\text{ jam}$$\n\n3. Kota Q terletak lebih ke timur (bujur lebih besar), sehingga waktunya lebih dahulu daripada kota P. Tambahkan selisih waktu ke waktu kota P:\n\n$$09.00 + 1\\text{ jam} = 10.00$$\n\n**Kesimpulan:** Waktu di kota Q adalah pukul $10.00$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah acara televisi disiarkan langsung dari Makassar (WITA) pukul 20.00. Penonton di Medan (WIB) menyaksikannya pukul...',
      options: ['19.00', '21.00', '18.00', '22.00'],
      answer: 'A',
      hint: 'WIB = WITA − 1 jam.',
      solution: '**Diketahui:**\n- Acara disiarkan dari Makassar pukul $20.00$ WITA\n- Penonton berada di Medan dengan zona waktu WIB\n\n**Ditanya:** Waktu penayangan menurut WIB.\n\n**Langkah Penyelesaian:**\n1. Kenali selisih zona waktu Indonesia. WIB adalah UTC+7 dan WITA adalah UTC+8, sehingga WITA lebih cepat 1 jam daripada WIB atau $\\text{WIB} = \\text{WITA} - 1\\text{ jam}$.\n2. Karena Medan berada di zona WIB yang lebih lambat, kurangi waktu siaran dengan selisih 1 jam:\n\n$$20.00 - 1\\text{ jam} = 19.00\\text{ WIB}$$\n\n3. Periksa kewajaran hasil: wilayah yang lebih ke barat (Medan) memang mengalami waktu lebih lambat dibanding Makassar yang berada lebih ke timur.\n\n**Kesimpulan:** Penonton di Medan menyaksikan acara tersebut pukul $19.00$ WIB.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Dari bumi, kita selalu melihat sisi bulan yang sama. Hal ini terjadi karena...',
      options: [
        'bulan tidak berotasi',
        'bulan hanya berevolusi mengelilingi matahari',
        'kala rotasi bulan sama dengan kala revolusinya mengelilingi bumi',
        'bumi tidak berotasi'
      ],
      answer: 'C',
      hint: 'Bulan berputar tepat satu kali setiap kali mengelilingi bumi.',
      solution: '**Konsep:** Bulan bergerak mengelilingi Bumi (revolusi) sekaligus berputar pada porosnya (rotasi). Kala rotasi Bulan sama dengan kala revolusinya mengelilingi Bumi, yaitu sekitar 27,3 hari. Akibatnya, Bulan selalu memperlihatkan sisi yang sama kepada Bumi.\n\n**Analisis:** Bulan sebenarnya berotasi, sehingga pernyataan bahwa Bulan tidak berotasi salah. Bulan juga tidak hanya mengelilingi Matahari, tetapi mengelilingi Bumi. Rotasi Bumi tidak memengaruhi sisi Bulan yang terlihat. Karena rotasi dan revolusi Bulan berlangsung dalam waktu yang sama, satu sisi Bulan selalu menghadap Bumi dan sisi lainnya tidak pernah terlihat dari Bumi.\n\n**Kesimpulan:** Kita selalu melihat sisi Bulan yang sama karena kala rotasi Bulan sama dengan kala revolusinya mengelilingi Bumi.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Pergantian musim hujan dan musim kemarau di Indonesia serta musim panas dan dingin di belahan bumi utara terutama disebabkan oleh...',
      options: [
        'rotasi bumi',
        'revolusi bumi dengan poros yang miring',
        'gravitasi bulan',
        'jarak bumi–matahari yang berubah setiap hari'
      ],
      answer: 'B',
      hint: 'Poros bumi miring 23,5° saat mengelilingi matahari.',
      solution: '**Konsep:** Poros Bumi miring sekitar $23{,}5^\\circ$ terhadap garis tegak lurus bidang orbitnya. Selama Bumi berevolusi mengelilingi Matahari, kemiringan poros ini membuat belahan Bumi utara dan selatan bergantian menerima sinar Matahari lebih banyak.\n\n**Analisis:** Ketika belahan Bumi utara condong ke Matahari, belahan utara mengalami musim panas dan belahan selatan musim dingin. Setengah tahun kemudian keadaannya terbalik. Pergeseran posisi Matahari terhadap belahan Bumi juga menggeser angin muson sehingga di Indonesia terjadi pergantian musim hujan dan kemarau. Rotasi Bumi menyebabkan pergantian siang dan malam, bukan pergantian musim. Gravitasi Bulan terutama menyebabkan pasang surut, dan jarak Bumi–Matahari tidak berubah setiap hari.\n\n**Kesimpulan:** Pergantian musim terutama disebabkan oleh revolusi Bumi dengan poros yang miring.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Pasang naik tertinggi air laut (pasang purnama) terjadi pada saat...',
      options: [
        'bulan baru dan bulan purnama',
        'bulan kuartal pertama dan kuartal akhir',
        'bulan sabit',
        'siang hari saja'
      ],
      answer: 'A',
      hint: 'Gaya tarik bulan dan matahari saling menguatkan saat ketiganya segaris.',
      solution: '**Konsep:** Pasang surut air laut terutama disebabkan oleh gaya gravitasi Bulan dan Matahari. Pasang purnama (pasang tertinggi) terjadi ketika gaya tarik Bulan dan Matahari saling menguatkan, yaitu saat Matahari, Bumi, dan Bulan berada segaris.\n\n**Analisis:** Posisi segaris terjadi pada saat bulan baru dan bulan purnama. Pada saat itu gaya tarik gravitasi Bulan dan Matahari bekerja searah sehingga air laut di bagian yang menghadap dan membelakangi Bulan mengalami pasang naik tertinggi. Sebaliknya, pada bulan kuartal pertama dan kuartal akhir, posisi Bulan membentuk sudut $90^\\circ$ terhadap Matahari sehingga gaya tariknya saling melemahkan dan terjadi pasang perbani yang lebih rendah. Pasang surut tidak hanya terjadi pada siang hari karena Bulan juga menarik air laut pada malam hari.\n\n**Kesimpulan:** Pasang naik tertinggi terjadi pada saat bulan baru dan bulan purnama.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah kota terletak pada 120° BT. Waktu di kota itu jika di Greenwich (0°) pukul 01.00 adalah...',
      options: ['07.00', '08.00', '09.00', '13.00'],
      answer: 'C',
      hint: 'Hitung selisih jam dari selisih bujur 120°.',
      solution: '**Diketahui:**\n- Kota berada pada bujur $120^\\circ$ BT\n- Waktu di Greenwich ($0^\\circ$) pukul $01.00$\n\n**Ditanya:** Waktu di kota tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih bujur kota terhadap Greenwich:\n\n$$\\Delta \\lambda = 120^\\circ - 0^\\circ = 120^\\circ$$\n\n2. Setiap $15^\\circ$ bujur setara dengan 1 jam, sehingga selisih waktunya:\n\n$$\\Delta t = \\frac{120^\\circ}{15^\\circ/\\text{jam}} = 8\\text{ jam}$$\n\n3. Kota berada di bujur timur (120° BT), sehingga waktunya lebih dahulu daripada Greenwich. Tambahkan selisih waktu:\n\n$$01.00 + 8\\text{ jam} = 09.00$$\n\n**Kesimpulan:** Waktu di kota tersebut adalah pukul $09.00$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Seorang siswa mengamati bulan purnama pada tanggal 3 Maret. Perkiraan tanggal ia dapat melihat bulan purnama berikutnya adalah sekitar...',
      options: ['10 Maret', '17 Maret', '1 April', '30 Maret'],
      answer: 'C',
      hint: 'Satu siklus fase bulan sekitar 29,5 hari.',
      solution: '**Diketahui:**\n- Bulan purnama diamati tanggal 3 Maret\n- Satu siklus fase Bulan (sinodis) sekitar $29{,}5$ hari\n\n**Ditanya:** Perkiraan tanggal bulan purnama berikutnya.\n\n**Langkah Penyelesaian:**\n1. Purnama berikutnya terjadi satu siklus sinodis setelah purnama sebelumnya, yaitu sekitar 29,5 hari kemudian.\n2. Tambahkan 29,5 hari ke tanggal 3 Maret. Bulan Maret memiliki 31 hari, sehingga dari 3 Maret menuju 31 Maret adalah 28 hari, lalu sisanya sekitar 1,5 hari masuk ke bulan April.\n3. Tanggal 3 Maret + 29,5 hari berada sekitar tanggal 1 April. Pilihan 10 Maret hanya berselisih 7 hari (sekitar kuartal), 17 Maret berselisih 14 hari (sekitar setengah siklus), dan 30 Maret berselisih 27 hari (mendekati periode sideris, bukan periode fase purnama ke purnama).\n\n**Kesimpulan:** Perkiraan bulan purnama berikutnya adalah sekitar 1 April.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Gerhana matahari tidak terjadi setiap kali bulan berada pada fase bulan baru. Penjelasan yang tepat adalah...',
      options: [
        'bulan terlalu kecil untuk menutupi matahari',
        'bidang orbit bulan miring sekitar 5° terhadap bidang orbit bumi, sehingga ketiganya jarang tepat segaris',
        'bulan tidak memantulkan cahaya matahari',
        'bumi berotasi terlalu cepat'
      ],
      answer: 'B',
      hint: 'Gerhana memerlukan posisi yang benar-benar segaris.',
      solution: '**Konsep:** Gerhana Matahari terjadi ketika Bulan berada di antara Matahari dan Bumi sehingga bayangan Bulan jatuh ke permukaan Bumi. Peristiwa ini hanya terjadi pada fase bulan baru, tetapi tidak setiap bulan baru menghasilkan gerhana.\n\n**Analisis:** Bidang orbit Bulan mengelilingi Bumi miring sekitar $5^\\circ$ terhadap bidang orbit Bumi mengelilingi Matahari (bidang ekliptika). Akibat kemiringan ini, pada sebagian besar bulan baru posisi Bulan berada di atas atau di bawah bidang ekliptika, sehingga bayangannya tidak mengenai Bumi. Gerhana Matahari baru terjadi ketika bulan baru bertepatan dengan posisi Bulan di dekat titik simpul orbitnya sehingga Matahari, Bulan, dan Bumi tepat segaris. Ukuran Bulan cukup untuk menutupi Matahari saat posisinya segaris, dan Bulan tetap memantulkan cahaya Matahari.\n\n**Kesimpulan:** Gerhana Matahari tidak terjadi setiap bulan baru karena bidang orbit Bulan miring sekitar 5° terhadap bidang orbit Bumi sehingga ketiganya jarang tepat segaris.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Bulan hampir tidak memiliki atmosfer. Dibandingkan dengan bumi, akibatnya perbedaan suhu siang dan malam di bulan...',
      options: [
        'jauh lebih kecil karena tidak ada angin',
        'sama dengan di bumi',
        'tidak ada karena bulan tidak berotasi',
        'jauh lebih besar karena tidak ada lapisan yang menahan dan menyebarkan panas'
      ],
      answer: 'D',
      hint: 'Atmosfer berperan seperti selimut.',
      solution: '**Konsep:** Atmosfer berfungsi menahan sebagian panas permukaan pada malam hari melalui efek rumah kaca alami, menyebarkan panas ke seluruh permukaan, dan menyaring radiasi Matahari pada siang hari. Bulan hampir tidak memiliki atmosfer.\n\n**Analisis:** Tanpa atmosfer, siang di Bulan sinar Matahari mengenai permukaan secara langsung sehingga suhu sangat tinggi, dan malam hari panas cepat terlepas ke angkasa sehingga suhu sangat rendah. Akibatnya perbedaan suhu siang dan malam di Bulan jauh lebih besar daripada di Bumi. Pernyataan bahwa perbedaannya lebih kecil, sama, atau tidak ada bertentangan dengan fakta tersebut. Bulan tetap berotasi sehingga tetap mengalami siang dan malam.\n\n**Kesimpulan:** Perbedaan suhu siang dan malam di Bulan jauh lebih besar karena tidak ada atmosfer yang menahan dan menyebarkan panas.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Kegiatan berikut yang paling berperan menambah gas rumah kaca sehingga memperkuat pemanasan global adalah...',
      options: [
        'menanam pohon di lahan kosong',
        'membakar bahan bakar fosil untuk kendaraan dan pembangkit listrik',
        'menggunakan panel surya',
        'mendaur ulang sampah plastik'
      ],
      answer: 'B',
      hint: 'Gas rumah kaca utama adalah karbon dioksida.',
      solution: '**Konsep:** Gas rumah kaca adalah gas di atmosfer yang menahan radiasi panas dari Bumi, misalnya karbon dioksida ($\\text{CO}_2$), metana, dan uap air. Kegiatan yang melepaskan gas rumah kaca dalam jumlah besar memperkuat pemanasan global.\n\n**Analisis:** Membakar bahan bakar fosil seperti bensin, solar, dan batu bara untuk kendaraan serta pembangkit listrik menghasilkan karbon dioksida dalam jumlah besar. Karbon dioksida yang meningkat di atmosfer menahan lebih banyak panas sehingga pemanasan global menguat. Menanam pohon di lahan kosong menyerap karbon dioksida, penggunaan panel surya mengurangi pembakaran bahan bakar fosil, dan mendaur ulang sampah plastik mengurangi emisi serta pencemaran. Kegiatan-kegiatan itu justru membantu mengurangi pemanasan global.\n\n**Kesimpulan:** Kegiatan yang paling berperan menambah gas rumah kaca adalah membakar bahan bakar fosil untuk kendaraan dan pembangkit listrik.\n\nJawaban: **B**.'
    })
  ]
});
