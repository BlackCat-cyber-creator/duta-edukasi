import { bab, soal } from '../author.js';

export default bab({
  grade: 6,
  number: 4,
  slug: 'rotasi-revolusi-bumi-dan-gerhana',
  title: 'Rotasi, Revolusi Bumi, dan Gerhana',
  element: 'Pemahaman IPAS: rotasi dan revolusi bumi, fase bulan, serta gerhana',
  summary: {
    overview: 'Setiap hari kita menyaksikan Matahari terbit di timur dan tenggelam di barat, serta bentuk Bulan yang tampak berubah-ubah dari malam ke malam. Semua peristiwa itu terjadi karena gerak rotasi dan revolusi Bumi serta peredaran Bulan. Bab ini membahas akibat rotasi Bumi (24 jam), revolusi Bumi (365¼ hari), fase-fase Bulan, serta terjadinya gerhana Matahari dan gerhana Bulan beserta bayangan umbra dan penumbra.',
    coreConcepts: [
      'Rotasi Bumi dan Akibatnya: Rotasi bumi adalah perputaran bumi pada porosnya dari barat ke timur selama sekitar 24 jam. Akibatnya terjadi pergantian siang dan malam (bagian menghadap Matahari mengalami siang, yang membelakangi mengalami malam), gerak semu harian Matahari yang tampak terbit di timur dan terbenam di barat, serta perbedaan waktu di berbagai wilayah bumi. Karena bumi berputar 360° dalam 24 jam, setiap 15° bujur berselisih 1 jam; Indonesia memiliki tiga zona waktu yaitu WIB, WITA, dan WIT yang masing-masing berbeda 1 jam.',
      'Revolusi Bumi dan Pergantian Musim: Revolusi bumi adalah gerak bumi mengelilingi Matahari selama sekitar 365¼ hari (365,25 hari) dengan sumbu rotasi miring 23,5°. Kelebihan ¼ hari setiap tahun dikumpulkan setiap 4 tahun menjadi tahun kabisat berjumlah 366 hari (Februari menjadi 29 hari). Akibat revolusi dan kemiringan porosnya: pergantian musim di belahan bumi utara dan selatan, gerak semu tahunan Matahari antara garis balik utara dan selatan, perbedaan lamanya siang dan malam, serta terlihatnya rasi bintang yang berbeda sepanjang tahun.',
      'Fase-Fase Bulan: Bulan berotasi dan berevolusi mengelilingi bumi dalam periode yang sama sehingga wajah bulan yang menghadap bumi selalu sama. Bagian bulan yang diterangi Matahari dan tampak dari bumi berubah-ubah setiap malam membentuk fase bulan: bulan baru (tidak tampak), sabit awal, kuartal pertama (separuh), cembung, bulan purnama (bulat penuh), cembung akhir, kuartal akhir, dan sabit akhir. Satu siklus lengkap fase bulan berlangsung sekitar 29,5 hari.',
      'Gerhana Matahari dan Jenisnya: Gerhana matahari terjadi pada siang hari saat fase bulan baru, ketika Matahari, Bulan, dan Bumi berada pada satu garis lurus sehingga bayangan bulan jatuh ke permukaan bumi. Daerah bayangan inti yang gelap pekat disebut umbra, sedangkan bayangan kabur di sekelilingnya disebut penumbra. Wilayah yang terkena umbra mengalami gerhana matahari total; wilayah di penumbra mengalami gerhana matahari sebagian. Jika bulan berada di titik terjauh dari bumi sehingga kerucut umbra tidak menyentuh permukaan bumi, tampak gerhana matahari cincin.',
      'Gerhana Bulan dan Posisi Umbra-Penumbra: Gerhana bulan terjadi pada malam hari saat fase bulan purnama, ketika Matahari, Bumi, dan Bulan berada pada satu garis lurus sehingga bulan masuk ke dalam bayangan bumi. Jika seluruh piringan bulan masuk ke daerah umbra bumi, terjadi gerhana bulan total (bulan sering tampak kemerahan). Jika hanya sebagian bulan masuk ke umbra dan bagian lain berada di penumbra, terjadi gerhana bulan sebagian. Bila bulan hanya melewati daerah penumbra, terjadilah gerhana bulan penumbra yang redup tipis.'
    ],
    keyFormulas: [
      { label: 'Selisih waktu rotasi bumi', formula: '\\dfrac{360^\\circ}{24\\ \\text{jam}} = 15^\\circ\\ \\text{per jam} \\qquad (\\text{WITA} = \\text{WIB} + 1,\\ \\text{WIT} = \\text{WIB} + 2)' },
      { label: 'Periode gerak bumi dan bulan', formula: '\\text{Rotasi} \\approx 24\\ \\text{jam} \\qquad \\text{Revolusi} \\approx 365\\tfrac{1}{4}\\ \\text{hari} \\qquad \\text{Fase Bulan} \\approx 29{,}5\\ \\text{hari}' },
      { label: 'Susunan posisi saat gerhana', formula: '\\text{Gerhana Matahari: } \\text{M} - \\text{Bl} - \\text{B} \\qquad \\text{Gerhana Bulan: } \\text{M} - \\text{B} - \\text{Bl}' }
    ],
    workedExamples: [
      {
        title: 'Menghitung perbedaan waktu Indonesia',
        problem: 'Upacara bendera di Jakarta (WIB) dimulai pukul 07.00. Pukul berapa saat yang sama di Denpasar (WITA) dan Jayapura (WIT)?',
        solution: 'WITA lebih cepat 1 jam daripada WIB: $07.00 + 1\\ \\text{jam} = \\mathbf{08.00\\ \\text{WITA}}$.\nWIT lebih cepat 2 jam daripada WIB: $07.00 + 2\\ \\text{jam} = \\mathbf{09.00\\ \\text{WIT}}$.'
      },
      {
        title: 'Menentukan jenis gerhana dari daerah bayangan',
        problem: 'Pada siang hari saat fase bulan baru, Kota X berada di daerah umbra bulan dan Kota Y berada di daerah penumbra bulan. Peristiwa apa yang disaksikan warga di kedua kota?',
        solution: 'Karena terjadi pada fase bulan baru saat bayangan bulan jatuh ke bumi, peristiwanya adalah **gerhana matahari**. Warga Kota X di **umbra** melihat **gerhana matahari total**, sedangkan warga Kota Y di **penumbra** melihat **gerhana matahari sebagian**.'
      },
      {
        title: 'Menjelaskan munculnya tahun kabisat',
        problem: 'Mengapa setiap empat tahun sekali jumlah hari dalam satu tahun menjadi 366 hari?',
        solution: 'Satu kali revolusi bumi memerlukan waktu sekitar **$365\\tfrac{1}{4}$ hari**. Sisa $\\tfrac{1}{4}$ hari setiap tahun dikumpulkan selama 4 tahun ($4 \\times \\tfrac{1}{4} = 1\\ \\text{hari}$ penuh) dan ditambahkan ke bulan Februari menjadi 29 hari, sehingga tahun kabisat berisi **366 hari**.'
      }
    ],
    misconceptions: [
      'Menganggap Matahari benar-benar bergerak mengelilingi Bumi setiap hari dari timur ke barat. Sebenarnya Bumi yang berotasi dari barat ke timur sehingga Matahari tampak seolah-olah bergerak (gerak semu harian).',
      'Menganggap bentuk bulan sabit atau separuh terjadi karena bayangan Bumi menutupi Bulan. Fase bulan terjadi karena berubahnya bagian sisi Bulan yang disinari Matahari yang tampak dari Bumi; bayangan Bumi hanya menutupi Bulan saat gerhana bulan.',
      'Menganggap gerhana matahari dan gerhana bulan terjadi setiap bulan saat bulan baru dan purnama. Bidang orbit Bulan miring sekitar 5° terhadap bidang orbit Bumi, sehingga ketiga benda jarang tepat segaris.'
    ],
    tutorTip: 'Bedakan gerhana dari benda yang berada di TENGAH: Gerhana Matahari = M–Bl–B (Bulan di tengah, saat bulan baru); Gerhana Bulan = M–B–Bl (Bumi di tengah, saat bulan purnama). Umbra = bayangan inti gelap (total); Penumbra = bayangan kabur (sebagian).'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Terjadinya pergantian siang dan malam serta gerak semu harian Matahari dari timur ke barat disebabkan oleh...',
      options: [
        'revolusi bulan mengelilingi bumi',
        'revolusi bumi mengelilingi matahari',
        'rotasi bulan pada porosnya',
        'rotasi bumi pada porosnya dari barat ke timur'
      ],
      answer: 'D',
      hint: 'Gerakan ini berlangsung satu kali setiap sekitar 24 jam.',
      solution: '**Konsep:** Rotasi Bumi adalah gerak Bumi berputar pada porosnya dari arah barat ke timur. Satu kali rotasi Bumi berlangsung sekitar 24 jam.\n\n**Analisis:** Karena Bumi berputar dari barat ke timur, bagian permukaan Bumi bergantian menghadap Matahari (mengalami siang) dan membelakangi Matahari (mengalami malam). Dari Bumi, Matahari tampak seolah-olah bergerak dari timur ke barat setiap hari; peristiwa ini disebut gerak semu harian Matahari. Revolusi Bumi mengelilingi Matahari menyebabkan perubahan musim dan gerak semu tahunan Matahari, sedangkan revolusi dan rotasi Bulan berkaitan dengan fase Bulan dan pasang surut.\n\n**Kesimpulan:** Pergantian siang dan malam serta gerak semu harian Matahari disebabkan oleh rotasi Bumi pada porosnya dari barat ke timur.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Waktu yang diperlukan Bumi untuk menyelesaikan satu kali revolusi mengelilingi Matahari adalah sekitar...',
      options: ['24 jam', '365¼ hari', '29,5 hari', '7 hari'],
      answer: 'B',
      hint: 'Periode ini menjadi dasar perhitungan satu tahun pada kalender Masehi.',
      solution: '**Konsep:** Revolusi Bumi adalah gerak Bumi mengelilingi Matahari pada lintasan orbitnya. Periode revolusi Bumi menjadi dasar perhitungan satu tahun dalam kalender Masehi.\n\n**Analisis:** Bumi memerlukan waktu sekitar 365 hari 6 jam atau 365¼ hari untuk menyelesaikan satu kali revolusi mengelilingi Matahari. Angka 24 jam adalah periode rotasi Bumi, 29,5 hari adalah periode siklus fase Bulan (satu bulan sinodis), dan 7 hari adalah panjang satu minggu, sehingga ketiganya tidak menggambarkan waktu revolusi Bumi.\n\n**Kesimpulan:** Waktu yang diperlukan Bumi untuk satu kali revolusi mengelilingi Matahari adalah sekitar 365¼ hari.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pada peristiwa gerhana, daerah bayangan inti yang sangat gelap karena seluruh cahaya Matahari terhalang disebut...',
      options: ['umbra', 'penumbra', 'orbit', 'korona'],
      answer: 'A',
      hint: 'Bayangan kabur di sekitarnya disebut penumbra.',
      solution: '**Konsep:** Saat terjadi gerhana, benda penghalang cahaya Matahari membentuk dua daerah bayangan, yaitu umbra (bayangan inti) dan penumbra (bayangan kabur).\n\n**Analisis:** Umbra adalah daerah bayangan inti yang sangat gelap karena seluruh cahaya Matahari terhalang oleh benda penghalang. Pengamat yang berada di daerah umbra dapat melihat gerhana total. Penumbra adalah daerah bayangan kabur di sekitar umbra, tempat hanya sebagian cahaya Matahari yang terhalang sehingga gerhana tampak sebagian. Orbit adalah lintasan benda langit, sedangkan korona adalah lapisan atmosfer luar Matahari yang tampak bercahaya saat gerhana matahari total.\n\n**Kesimpulan:** Daerah bayangan inti yang sangat gelap karena seluruh cahaya Matahari terhalang disebut umbra.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Gerhana bulan hanya dapat terjadi ketika Bulan berada pada fase...',
      options: ['bulan baru', 'bulan sabit', 'bulan purnama', 'kuartal pertama'],
      answer: 'C',
      hint: 'Posisi Bumi berada di antara Matahari dan Bulan sehingga sisi Bulan yang menghadap Bumi seharusnya tampak penuh.',
      solution: '**Konsep:** Gerhana Bulan terjadi ketika Matahari, Bumi, dan Bulan berada pada satu garis lurus dengan Bumi berada di tengah sehingga bayangan Bumi jatuh menutupi Bulan.\n\n**Analisis:** Posisi Matahari–Bumi–Bulan menempatkan Bulan tepat di belakang Bumi dilihat dari Matahari. Pada posisi tersebut, sisi Bulan yang menghadap Bumi sedang diterangi penuh oleh Matahari, sehingga fase Bulan adalah bulan purnama. Gerhana Bulan tidak terjadi pada fase bulan baru karena saat bulan baru, Bulan berada di antara Matahari dan Bumi; bulan sabit dan kuartal pertama juga tidak segaris dengan Earth dan Matahari.\n\n**Kesimpulan:** Gerhana Bulan hanya dapat terjadi ketika Bulan berada pada fase bulan purnama.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Susunan posisi Matahari, Bumi, dan Bulan yang menyebabkan terjadinya gerhana matahari adalah...',
      options: [
        'Bumi berada di antara Matahari dan Bulan',
        'Bulan berada di antara Matahari dan Bumi pada satu garis lurus',
        'Matahari berada di antara Bumi dan Bulan',
        'Bulan membentuk sudut siku-siku terhadap Bumi dan Matahari'
      ],
      answer: 'B',
      hint: 'Bayangan Bulan jatuh menutupi sebagian permukaan Bumi.',
      solution: '**Konsep:** Gerhana Matahari terjadi ketika bayangan Bulan mengenai permukaan Bumi sehingga sebagian atau seluruh cahaya Matahari terhalang dari pengamat di Bumi.\n\n**Analisis:** Agar bayangan Bulan jatuh ke Bumi, Bulan harus berada di antara Matahari dan Bumi pada satu garis lurus, yaitu posisi Matahari–Bulan–Bumi. Peristiwa ini terjadi pada fase bulan baru. Sebaliknya, bila Bumi berada di antara Matahari dan Bulan, bayangan Bumi yang jatuh ke Bulan sehingga terjadi gerhana Bulan. Susunan dengan Matahari di tengah atau sudut siku-siku tidak akan menghasilkan gerhana Matahari.\n\n**Kesimpulan:** Gerhana Matahari terjadi saat Bulan berada di antara Matahari dan Bumi pada satu garis lurus.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah acara pembelajaran daring dimulai dari Denpasar (WITA) pukul 10.00. Waktu pelaksanaan acara tersebut bagi siswa di Surabaya (WIB) dan di Ambon (WIT) berturut-turut adalah pukul...',
      options: [
        '09.00 WIB dan 11.00 WIT',
        '11.00 WIB dan 09.00 WIT',
        '08.00 WIB dan 12.00 WIT',
        '09.00 WIB dan 12.00 WIT'
      ],
      answer: 'A',
      hint: 'WIB lebih lambat 1 jam daripada WITA, sedangkan WIT lebih cepat 1 jam daripada WITA.',
      solution: '**Diketahui:**\n- Acara dimulai pukul 10.00 WITA (Denpasar)\n- WIB lebih lambat 1 jam daripada WITA\n- WIT lebih cepat 1 jam daripada WITA\n\n**Ditanya:** Waktu di Surabaya (WIB) dan Ambon (WIT).\n\n**Langkah Penyelesaian:**\n1. Untuk siswa di Surabaya yang memakai WIB, kurangi waktu WITA dengan 1 jam:\n$$10.00 - 1\\ \\text{jam} = 09.00\\ \\text{WIB}$$\n2. Untuk siswa di Ambon yang memakai WIT, tambahkan waktu WITA dengan 1 jam:\n$$10.00 + 1\\ \\text{jam} = 11.00\\ \\text{WIT}$$\n3. Perhatikan bahwa WIB dan WIT berbeda 2 jam dengan WIT lebih cepat, sesuai hasil $09.00$ WIB dan $11.00$ WIT.\n\n**Kesimpulan:** Waktu acara bagi siswa di Surabaya dan Ambon berturut-turut adalah pukul 09.00 WIB dan 11.00 WIT.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Dalam kalender Masehi, setiap 4 tahun sekali muncul tahun kabisat dengan jumlah 366 hari (bulan Februari berisi 29 hari). Hal ini ditetapkan karena...',
      options: [
        'rotasi bumi berlangsung selama 25 jam setiap hari',
        'satu siklus fase bulan selalu tepat 31 hari',
        'setiap 4 tahun Matahari berhenti bersinar selama 1 hari',
        'periode revolusi bumi 365¼ hari menyisakan ¼ hari tiap tahun yang genap menjadi 1 hari dalam 4 tahun'
      ],
      answer: 'D',
      hint: 'Kalikan sisa waktu revolusi bumi per tahun dengan 4.',
      solution: '**Konsep:** Kalender Masehi disusun berdasarkan periode revolusi Bumi, yaitu sekitar 365¼ hari, dengan koreksi tahun kabisat setiap 4 tahun.\n\n**Analisis:** Satu kali revolusi Bumi memerlukan waktu 365¼ hari, sehingga dalam satu tahun terdapat kelebihan ¼ hari. Jika kelebihan ini dibiarkan, kalender akan bergeser dari musim sebenarnya. Kelebihan ¼ hari setiap tahun terkumpul selama 4 tahun menjadi $\\frac{1}{4} \\times 4 = 1\\ \\text{hari}$. Oleh karena itu, setiap 4 tahun sekali ditambahkan satu hari pada bulan Februari sehingga tahun kabisat memiliki 366 hari dan Februari berisi 29 hari. Rotasi Bumi tidak berlangsung 25 jam, siklus fase Bulan sekitar 29,5 hari, dan Matahari tidak berhenti bersinar.\n\n**Kesimpulan:** Tahun kabisat ditetapkan karena sisa ¼ hari dari periode revolusi 365¼ hari terkumpul menjadi 1 hari setiap 4 tahun.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Pergantian empat musim di negara subtropis serta pergeseran gerak semu tahunan Matahari antara belahan utara dan selatan terutama disebabkan oleh...',
      options: [
        'rotasi bumi yang berlawanan dengan arah jarum jam',
        'pasang surut air laut yang dipengaruhi gravitasi bulan',
        'revolusi bumi mengelilingi Matahari dengan sumbu rotasi miring 23,5°',
        'jarak bumi dan bulan yang selalu berubah setiap hari'
      ],
      answer: 'C',
      hint: 'Kemiringan poros bumi membuat belahan utara dan selatan bergantian condong ke arah Matahari.',
      solution: '**Konsep:** Pergantian musim di daerah subtropis dan gerak semu tahunan Matahari disebabkan oleh revolusi Bumi dengan sumbu rotasi yang miring sekitar 23,5° terhadap bidang orbit.\n\n**Analisis:** Selama Bumi berevolusi mengelilingi Matahari, kemiringan poros Bumi tetap ke arah yang sama di ruang angkasa. Akibatnya, belahan Bumi utara dan selatan bergantian condong ke arah Matahari. Belahan yang condong ke Matahari menerima penyinaran yang lebih lama dan lebih tegak sehingga mengalami musim panas, sedangkan belahan lainnya mengalami musim dingin. Perubahan posisi tegak Matahari terhadap Bumi ini juga menyebabkan gerak semu tahunan Matahari. Rotasi Bumi, pasang surut, dan jarak Bumi–Bulan tidak menyebabkan pergantian musim.\n\n**Kesimpulan:** Pergantian musim dan gerak semu tahunan Matahari disebabkan oleh revolusi Bumi dengan sumbu rotasi miring 23,5°.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Gerhana matahari cincin terjadi ketika Matahari, Bulan, dan Bumi berada satu garis lurus pada kondisi...',
      options: [
        'Bulan berada sangat dekat dengan Bumi sehingga menutupi seluruh cahaya Matahari',
        'Bulan berada di titik terjauh dari Bumi sehingga tampak lebih kecil dan tepi Matahari tampak seperti cincin cahaya',
        'Bumi berada di antara Matahari dan Bulan pada malam hari',
        'Bulan hanya memasuki bagian penumbra bayangan Bumi'
      ],
      answer: 'B',
      hint: 'Ketika lebih jauh, ukuran piringan Bulan tampak sedikit lebih kecil daripada piringan Matahari.',
      solution: '**Konsep:** Gerhana Matahari cincin terjadi ketika Bulan berada di antara Matahari dan Bumi, tetapi ukuran piringan Bulan tampak lebih kecil daripada piringan Matahari sehingga bagian tengah Matahari tetap tertutup dan tepinya tampak bercahaya seperti cincin.\n\n**Analisis:** Bulan mengelilingi Bumi pada orbit yang berbentuk elips, sehingga jaraknya dari Bumi berubah-ubah. Ketika Bulan berada di titik terjauh dari Bumi (apogee), ukuran piringan Bulan tampak lebih kecil dibandingkan piringan Matahari. Pada saat itu, bayangan umbra Bulan tidak mencapai permukaan Bumi, dan pengamat di Bumi melihat cahaya Matahari di tepi piringan Bulan membentuk cincin. Jika Bulan berada sangat dekat dengan Bumi, umbra dapat mencapai Bumi dan terjadi gerhana Matahari total. Gerhana bulan terjadi saat Bumi berada di antara Matahari dan Bulan, bukan pada peristiwa ini.\n\n**Kesimpulan:** Gerhana Matahari cincin terjadi ketika Bulan berada di titik terjauh dari Bumi sehingga tampak lebih kecil dan tepi Matahari tampak seperti cincin cahaya.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Perbedaan antara gerhana bulan total dan gerhana bulan sebagian terletak pada...',
      options: [
        'gerhana bulan total terjadi pada siang hari, sedangkan gerhana bulan sebagian terjadi pada malam hari',
        'gerhana bulan total terjadi saat bulan baru, sedangkan gerhana bulan sebagian saat kuartal awal',
        'gerhana bulan total terjadi saat bulan masuk bayangan bulan, sedangkan sebagian saat masuk bayangan mars',
        'pada gerhana bulan total seluruh bagian bulan masuk ke umbra bumi, sedangkan pada gerhana bulan sebagian hanya sebagian bulan masuk ke umbra dan sisanya di penumbra'
      ],
      answer: 'D',
      hint: 'Bandingkan seberapa banyak bagian Bulan yang memasuki daerah bayangan inti (umbra) Bumi.',
      solution: '**Konsep:** Gerhana Bulan terjadi saat Bulan memasuki bayangan Bumi. Bayangan Bumi terdiri atas umbra (bayangan inti) dan penumbra (bayangan kabur).\n\n**Analisis:** Gerhana Bulan total terjadi apabila seluruh bagian Bulan masuk ke dalam umbra Bumi, sehingga seluruh permukaan Bulan yang menghadap Bumi tertutupi bayangan inti dan tampak gelap. Gerhana Bulan sebagian terjadi apabila hanya sebagian Bulan yang masuk ke umbra Bumi, sedangkan bagian lainnya masih berada di penumbra atau di luar bayangan sehingga masih tampak terang. Keduanya terjadi pada malam hari saat fase bulan purnama, bukan pada siang hari, bulan baru, atau kuartal awal, dan bayangan yang menutupi Bulan adalah bayangan Bumi, bukan bayangan Bulan atau Mars.\n\n**Kesimpulan:** Perbedaannya terletak pada saat total seluruh Bulan masuk ke umbra Bumi, sedangkan saat sebagian hanya sebagian Bulan masuk ke umbra dan sisanya di penumbra.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Kota M terletak pada garis bujur 90° BT dan Kota N terletak pada 135° BT. Jika di Kota M pukul 07.30 pagi, waktu di Kota N pada saat yang sama adalah...',
      options: ['04.30 pagi', '09.30 pagi', '10.30 pagi', '12.30 siang'],
      answer: 'C',
      hint: 'Setiap selisih bujur 15° berbeda waktu 1 jam, dan wilayah lebih ke timur waktunya lebih cepat.',
      solution: '**Diketahui:**\n- Kota M terletak pada $90^\\circ\\ \\text{BT}$, pukul 07.30 pagi\n- Kota N terletak pada $135^\\circ\\ \\text{BT}$\n- Setiap selisih $15^\\circ$ bujur berbeda waktu 1 jam\n\n**Ditanya:** Waktu di Kota N pada saat yang sama.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih garis bujur kedua kota:\n$$\\Delta \\text{bujur} = 135^\\circ - 90^\\circ = 45^\\circ$$\n2. Ubah selisih bujur menjadi selisih waktu dengan membaginya dengan $15^\\circ$ per jam:\n$$\\Delta t = \\frac{45^\\circ}{15^\\circ} \\times 1\\ \\text{jam} = 3\\ \\text{jam}$$\n3. Karena Kota N berada lebih ke timur daripada Kota M, waktu di Kota N lebih cepat 3 jam:\n$$07.30 + 3\\ \\text{jam} = 10.30\\ \\text{pagi}$$\n\n**Kesimpulan:** Waktu di Kota N pada saat yang sama adalah pukul 10.30 pagi.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Penduduk di Papua (WIT) melihat Matahari terbit lebih dahulu dibandingkan penduduk di Sumatra (WIB). Penjelasan ilmiah yang tepat untuk peristiwa ini adalah...',
      options: [
        'Bumi berotasi dari barat ke timur sehingga wilayah timur lebih dahulu menghadap ke Matahari',
        'Matahari bergerak mengelilingi Bumi dari arah Papua menuju Sumatra',
        'Papua berada lebih dekat dengan Matahari daripada Sumatra selama revolusi bumi',
        'gravitasi di wilayah timur menarik cahaya Matahari lebih cepat'
      ],
      answer: 'A',
      hint: 'Ingat arah putaran Bumi pada porosnya.',
      solution: '**Konsep:** Bumi berotasi pada porosnya dari barat ke timur. Akibatnya, daerah yang berada lebih di timur akan lebih dahulu menghadap Matahari.\n\n**Analisis:** Papua (WIT) terletak lebih ke timur daripada Sumatra (WIB). Karena Bumi berputar dari barat ke timur, bagian timur Bumi seperti Papua berputar menghadap Matahari lebih dahulu sehingga mengalami fajar dan melihat Matahari terbit lebih awal dibandingkan Sumatra. Peristiwa ini bukan karena Matahari mengelilingi Bumi dari Papua ke Sumatra, bukan karena jarak Papua lebih dekat ke Matahari, dan bukan karena gravitasi wilayah timur menarik cahaya Matahari. Gerak Matahari dari timur ke barat yang kita lihat hanyalah gerak semu akibat rotasi Bumi.\n\n**Kesimpulan:** Papua melihat Matahari terbit lebih dahulu karena Bumi berotasi dari barat ke timur sehingga wilayah timur lebih dahulu menghadap Matahari.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Pada malam tanggal 15 bulan Hijriah, Dina mengamati bulan purnama yang bulat sempurna. Sekitar 15 hari kemudian, fase bulan yang paling mungkin terjadi adalah...',
      options: [
        'bulan purnama lagi karena siklus bulan berlangsung 15 hari',
        'bulan baru (tidak tampak dari Bumi) karena telah menempuh sekitar setengah siklus fase bulan',
        'kuartal pertama karena bulan baru menempuh seperempat lintasan',
        'gerhana matahari cincin yang pasti terjadi di seluruh dunia'
      ],
      answer: 'B',
      hint: 'Satu siklus penuh fase bulan berlangsung sekitar 29,5 hari; 15 hari adalah setengahnya.',
      solution: '**Konsep:** Fase Bulan berubah secara periodik dalam satu siklus sinodis yang berlangsung sekitar 29,5 hari, dimulai dari bulan baru, kuartal pertama, bulan purnama, kuartal akhir, lalu kembali ke bulan baru.\n\n**Analisis:** Pada tanggal 15 bulan Hijriah, Dina melihat bulan purnama. Satu siklus fase Bulan berlangsung sekitar 29,5 hari, sehingga sekitar 15 hari kemudian Bulan telah menempuh kira-kira setengah siklus. Setengah siklus setelah bulan purnama, Bulan berada di posisi di antara Matahari dan Bumi sehingga sisi yang menghadap Bumi tidak terkena cahaya Matahari; fase ini disebut bulan baru dan Bulan tidak tampak dari Bumi. Fase bulan purnama tidak berulang setelah 15 hari karena periodenya sekitar 29,5 hari, kuartal pertama terjadi seperempat siklus setelah bulan baru, dan gerhana matahari cincin tidak pasti terjadi di seluruh dunia.\n\n**Kesimpulan:** Sekitar 15 hari setelah bulan purnama, fase Bulan yang paling mungkin terjadi adalah bulan baru.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Fase bulan baru dan bulan purnama terjadi setiap bulan, tetapi gerhana matahari dan gerhana bulan tidak terjadi setiap bulan. Penyebabnya adalah...',
      options: [
        'kecepatan rotasi bumi berubah-ubah terlalu cepat setiap minggu',
        'jarak Matahari ke Bumi terlalu jauh sehingga bayangan tidak pernah terbentuk',
        'Bulan tidak selalu memantulkan cahaya Matahari pada setiap bulan purnama',
        'bidang orbit Bulan miring sekitar 5° terhadap bidang orbit Bumi sehingga ketiganya jarang berada tepat pada satu garis lurus'
      ],
      answer: 'D',
      hint: 'Syarat gerhana adalah Matahari, Bumi, dan Bulan benar-benar segaris.',
      solution: '**Konsep:** Gerhana hanya terjadi jika Matahari, Bumi, dan Bulan berada tepat pada satu garis lurus. Bidang orbit Bulan terhadap bidang orbit Bumi (ekliptika) miring sekitar 5°.\n\n**Analisis:** Bulan mengelilingi Bumi pada bidang orbit yang miring sekitar 5° terhadap bidang orbit Bumi mengelilingi Matahari. Akibat kemiringan ini, pada saat bulan baru atau bulan purnama, posisi Bulan biasanya berada sedikit di atas atau di bawah garis lurus Matahari–Bumi. Bayangan Bulan atau Bumi sehingga melintas di atas atau di bawah benda yang seharusnya dikenai bayangan, dan gerhana tidak terjadi. Gerhana baru terjadi ketika ketiga benda berada tepat segaris, yaitu saat bulan baru atau purnama bertepatan dengan posisi simpul (titik potong bidang orbit Bulan dan bidang ekliptika). Rotasi Bumi, jarak Matahari–Bumi, dan pantulan cahaya bukan penyebab utamanya.\n\n**Kesimpulan:** Gerhana tidak terjadi setiap bulan karena bidang orbit Bulan miring sekitar 5° terhadap bidang orbit Bumi sehingga ketiganya jarang berada tepat pada satu garis lurus.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Ketika terjadi gerhana matahari, pengamat di Kota A melihat seluruh piringan Matahari tertutup Bulan sehingga langit tampak gelap sesaat, sedangkan pada waktu yang sama pengamat di Kota B melihat Matahari hanya tertutup sebagian seperti sabit. Kesimpulan mengenai posisi kedua kota terhadap bayangan Bulan adalah...',
      options: [
        'Kota A dan Kota B sama-sama berada di luar bayangan umbra maupun penumbra',
        'Kota A berada di daerah penumbra bumi, sedangkan Kota B di daerah umbra bumi',
        'Kota A berada di daerah umbra bulan, sedangkan Kota B berada di daerah penumbra bulan',
        'Kota A mengalami gerhana bulan total, sedangkan Kota B mengalami gerhana matahari cincin'
      ],
      answer: 'C',
      hint: 'Hubungkan pengamatan total dan sebagian dengan bayangan inti (umbra) dan bayangan kabur (penumbra) bulan.',
      solution: '**Konsep:** Ketika terjadi gerhana Matahari, Bulan berada di antara Matahari dan Bumi sehingga bayangan Bulan jatuh ke Bumi. Bayangan Bulan terdiri atas umbra (bayangan inti) dan penumbra (bayangan kabur).\n\n**Analisis:** Pengamat di Kota A melihat seluruh piringan Matahari tertutup Bulan sehingga langit tampak gelap sesaat. Peristiwa ini merupakan gerhana Matahari total, yang hanya dapat diamati dari daerah yang berada di dalam umbra Bulan. Pada waktu yang sama, pengamat di Kota B melihat Matahari hanya tertutup sebagian seperti sabit. Peristiwa ini merupakan gerhana Matahari sebagian, yang diamati dari daerah yang berada di penumbra Bulan. Jadi, Kota A berada di daerah umbra Bulan dan Kota B berada di daerah penumbra Bulan, bukan sebaliknya dan bukan gerhana Bulan.\n\n**Kesimpulan:** Kota A berada di daerah umbra Bulan, sedangkan Kota B berada di daerah penumbra Bulan.\n\nJawaban: **C**.'
    })
  ]
});
