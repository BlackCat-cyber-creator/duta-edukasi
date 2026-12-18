import { bab, soal } from '../author.js';

export default bab({
  grade: 8,
  number: 2,
  slug: 'struktur-fungsi-tubuh',
  title: 'Struktur dan Fungsi Tubuh Makhluk Hidup',
  element: 'Makhluk hidup dan lingkungannya: sistem organ, fungsi, dan gangguannya',
  summary: {
    overview: 'Tubuh manusia dan tumbuhan tersusun atas sistem organ yang bekerja sama menjaga kehidupan. Sesuai urutan buku siswa, bab ini membahas makanan dan sistem pencernaan (termasuk zat aditif), sistem peredaran darah, sistem pernapasan, dan sistem ekskresi, lengkap dengan gangguan yang dapat terjadi. Sistem gerak serta struktur dan fungsi tumbuhan disertakan sebagai pengayaan.',
    coreConcepts: [
      'Sistem Pencernaan dan Uji Makanan: Saluran pencernaan: mulut → kerongkongan → lambung → usus halus → usus besar → anus. Enzim ptialin (amilase) di mulut mengubah amilum menjadi gula; pepsin di lambung memecah protein; usus halus menyerap sari makanan. Uji makanan: Lugol untuk amilum (biru kehitaman), Benedict untuk glukosa (merah bata setelah dipanaskan), Biuret untuk protein (ungu), dan kertas buram untuk lemak (noda transparan).',
      'Zat Aditif pada Makanan: Zat yang sengaja ditambahkan untuk memperbaiki warna, rasa, aroma, atau daya tahan makanan. Alami: kunyit dan daun suji (pewarna), garam dan gula (pengawet), daun pandan (pengharum). Buatan: tartrazin, natrium benzoat, aspartam, MSG. Zat yang tidak boleh untuk makanan, misalnya boraks, formalin, dan rhodamin B, berbahaya bagi hati dan ginjal. Bacalah label komposisi dan izin BPOM sebelum membeli.',
      'Sistem Peredaran Darah: Jantung memiliki 4 ruang (serambi kanan-kiri, bilik kanan-kiri). Peredaran darah kecil: jantung (bilik kanan) → paru-paru → jantung (serambi kiri). Peredaran darah besar: jantung (bilik kiri) → seluruh tubuh → jantung (serambi kanan). Arteri membawa darah keluar dari jantung, vena membawa darah kembali ke jantung. Komponen darah: sel darah merah (mengangkut oksigen dengan hemoglobin), sel darah putih (melawan kuman), keping darah (pembekuan), dan plasma. Gangguan: anemia, hipertensi, varises.',
      'Sistem Pernapasan: Udara masuk melalui hidung → faring → laring → trakea → bronkus → bronkiolus → alveolus. Di alveolus terjadi pertukaran gas secara difusi: oksigen masuk ke darah, karbon dioksida keluar. Pernapasan dada dan perut terjadi karena kontraksi otot antartulang rusuk dan diafragma; saat inspirasi rongga dada membesar sehingga tekanan turun dan udara masuk. Gangguan: asma, bronkitis, pneumonia, dan kerusakan paru akibat asap rokok.',
      'Sistem Ekskresi: Ginjal menyaring darah dan menghasilkan urine; kulit mengeluarkan keringat; paru-paru mengeluarkan karbon dioksida dan uap air; hati merombak sel darah merah tua menjadi zat warna empedu. Minum air yang cukup membantu mencegah batu ginjal.',
      'Pengayaan – Sistem Gerak: Rangka (tulang) adalah alat gerak pasif yang memberi bentuk tubuh, melindungi organ dalam, dan tempat pembentukan sel darah (sumsum merah). Otot adalah alat gerak aktif yang bekerja berpasangan: antagonis (berlawanan, misalnya bisep dan trisep) atau sinergis (searah). Sendi menghubungkan tulang: sendi engsel (siku, lutut), sendi peluru (bahu, pangkal paha), sendi putar (leher). Gangguan: osteoporosis, skoliosis, lordosis, kifosis.',
      'Pengayaan – Struktur dan Fungsi Tumbuhan: Akar menyerap air dan mineral; batang mengangkut zat dan menopang tubuh; daun tempat fotosintesis. Xilem mengangkut air dan mineral dari akar ke daun, floem mengangkut hasil fotosintesis ke seluruh tubuh. Stomata pada daun tempat pertukaran gas dan penguapan air (transpirasi). Fotosintesis: karbon dioksida + air → glukosa + oksigen, dengan bantuan cahaya matahari dan klorofil.'
    ],
    keyFormulas: [
      { label: 'Peredaran darah kecil', formula: '\\text{bilik kanan} \\to \\text{paru-paru} \\to \\text{serambi kiri}' },
      { label: 'Peredaran darah besar', formula: '\\text{bilik kiri} \\to \\text{seluruh tubuh} \\to \\text{serambi kanan}' },
      { label: 'Fotosintesis', formula: '6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{cahaya, klorofil}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2' },
      { label: 'Uji makanan', formula: '\\text{Lugol: amilum} \\quad \\text{Benedict: glukosa} \\quad \\text{Biuret: protein}' }
    ],
    workedExamples: [
      {
        title: 'Membaca hasil uji makanan',
        problem: 'Bahan X ditetesi Biuret menjadi ungu, ditetesi Lugol tetap cokelat, dan ditetesi Benedict lalu dipanaskan tetap biru. Bahan X mengandung zat apa?',
        solution: 'Biuret ungu → mengandung **protein**. Lugol tidak biru kehitaman → tidak ada amilum. Benedict tidak merah bata → tidak ada glukosa. Jadi bahan X hanya positif **protein** (misalnya putih telur).'
      },
      {
        title: 'Menelusuri aliran darah',
        problem: 'Urutkan perjalanan darah dari bilik kanan sampai kembali ke jantung.',
        solution: 'Bilik kanan → arteri paru-paru → paru-paru (melepas CO₂, mengikat O₂) → vena paru-paru → **serambi kiri**. Ini adalah peredaran darah kecil.'
      },
      {
        title: 'Memilih jajanan yang aman',
        problem: 'Sebuah kerupuk berwarna merah mencolok, tidak berlabel, dan terasa getir. Apa yang perlu diwaspadai?',
        solution: 'Warna merah mencolok tanpa label dapat berasal dari **rhodamin B**, pewarna tekstil yang dilarang untuk makanan dan merusak hati. Pilih makanan berlabel komposisi dan izin BPOM.'
      }
    ],
    misconceptions: [
      'Menganggap semua arteri membawa darah kaya oksigen. Arteri paru-paru justru membawa darah kaya karbon dioksida dari jantung ke paru-paru.',
      'Menganggap pencernaan hanya terjadi di lambung. Pencernaan kimiawi sudah dimulai di mulut (ptialin) dan penyerapan sari makanan terutama di usus halus.',
      'Menganggap semua zat aditif buatan berbahaya. Zat aditif buatan yang diizinkan aman jika dalam batas takaran; yang berbahaya adalah zat yang dilarang (boraks, formalin, rhodamin B) atau penggunaan berlebihan.',
      'Menganggap tumbuhan bernapas dengan menghirup karbon dioksida saja. Tumbuhan juga melakukan respirasi (menggunakan oksigen) siang dan malam; fotosintesis hanya saat ada cahaya.'
    ],
    tutorTip: 'Untuk peredaran darah, ingat "bilik = keluar, serambi = masuk": darah selalu KELUAR jantung dari bilik dan MASUK jantung lewat serambi.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Sendi yang memungkinkan gerakan ke segala arah, seperti pada pangkal lengan (bahu), adalah sendi...',
      options: ['engsel', 'putar', 'peluru', 'pelana'],
      answer: 'C',
      hint: 'Ujung tulangnya membulat seperti bola.',
      solution: '**Konsep:** Sendi adalah hubungan antartulang yang memungkinkan gerakan. Berdasarkan arah geraknya, sendi dibedakan menjadi sendi engsel, putar, peluru, pelana, dan geser.\n\n**Analisis:** Sendi peluru memiliki ujung tulang yang berbentuk bulat seperti bola dan tersarang dalam mangkuk tulang, sehingga memungkinkan gerakan ke segala arah. Sendi ini terdapat pada pangkal lengan (bahu) dan pangkal paha. Sendi engsel hanya memungkinkan gerakan satu arah seperti pada siku, sendi putar untuk gerakan memutar seperti pada leher, dan sendi pelana untuk gerakan dua arah seperti pada ibu jari.\n\n**Kesimpulan:** Sendi yang memungkinkan gerakan ke segala arah pada pangkal lengan (bahu) adalah sendi peluru.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Tempat terjadinya pertukaran oksigen dan karbon dioksida di paru-paru adalah...',
      options: ['trakea', 'bronkus', 'laring', 'alveolus'],
      answer: 'D',
      hint: 'Gelembung kecil berdinding tipis yang diselubungi kapiler darah.',
      solution: '**Konsep:** Alveolus adalah gelembung udara kecil di paru-paru tempat terjadinya pertukaran gas oksigen dan karbon dioksida.\n\n**Analisis:** Udara masuk melalui trakea, bronkus, dan bronkiolus, lalu mencapai alveolus. Dinding alveolus sangat tipis dan diselubungi kapiler darah, sehingga oksigen berdifusi masuk ke darah dan karbon dioksida berdifusi keluar ke alveolus untuk dihembuskan. Trakea, bronkus, dan laring hanya merupakan saluran pernapasan, bukan tempat pertukaran gas.\n\n**Kesimpulan:** Tempat terjadinya pertukaran oksigen dan karbon dioksida di paru-paru adalah alveolus.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Larutan yang digunakan untuk menguji kandungan amilum (karbohidrat) dalam makanan adalah...',
      options: ['Lugol', 'Biuret', 'Benedict', 'air kapur'],
      answer: 'A',
      hint: 'Hasil positifnya biru kehitaman.',
      solution: '**Konsep:** Uji makanan menggunakan pereaksi tertentu yang memberi warna khas untuk setiap jenis zat makanan.\n\n**Analisis:** Lugol (larutan iodin) digunakan untuk menguji amilum; jika hasilnya positif, warnanya berubah menjadi biru kehitaman. Biuret digunakan untuk menguji protein dengan hasil positif berwarna ungu. Benedict digunakan untuk menguji gula pereduksi seperti glukosa dengan hasil positif berupa endapan merah bata setelah dipanaskan. Air kapur digunakan untuk menguji karbon dioksida, bukan kandungan zat makanan.\n\n**Kesimpulan:** Larutan yang digunakan untuk menguji kandungan amilum dalam makanan adalah Lugol.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sel darah yang berfungsi mengangkut oksigen ke seluruh tubuh adalah...',
      options: ['sel darah putih', 'sel darah merah', 'keping darah', 'plasma darah'],
      answer: 'B',
      hint: 'Sel ini mengandung hemoglobin.',
      solution: '**Konsep:** Sel darah merah (eritrosit) berfungsi mengangkut oksigen dari paru-paru ke seluruh tubuh.\n\n**Analisis:** Sel darah merah mengandung hemoglobin, yaitu protein yang mampu mengikat oksigen. Hemoglobin yang mengikat oksigen memberi warna merah pada darah dan mengantarkannya ke jaringan yang membutuhkan. Sel darah putih berfungsi melawan kuman, keping darah berperan dalam pembekuan darah, dan plasma darah mengangkut sari makanan, hormon, serta sisa metabolisme.\n\n**Kesimpulan:** Sel darah yang berfungsi mengangkut oksigen ke seluruh tubuh adalah sel darah merah.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Bahan berikut yang dilarang digunakan dalam makanan karena berbahaya bagi kesehatan adalah...',
      options: ['kunyit', 'garam dapur', 'formalin', 'daun pandan'],
      answer: 'C',
      hint: 'Bahan ini biasanya dipakai untuk mengawetkan mayat.',
      solution: '**Konsep:** Bahan tambahan makanan harus aman dan tidak berbahaya bagi kesehatan.\n\n**Analisis:** Formalin adalah bahan pengawet yang biasanya dipakai untuk mengawetkan mayat dan tidak boleh digunakan dalam makanan karena bersifat racun serta dapat merusak organ tubuh. Kunyit digunakan sebagai pewarna alami, garam dapur sebagai penyedap dan pengawet alami, dan daun pandan sebagai pewangi alami. Ketiganya aman dikonsumsi.\n\n**Kesimpulan:** Bahan yang dilarang digunakan dalam makanan karena berbahaya bagi kesehatan adalah formalin.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Saat lengan ditekuk, otot bisep berkontraksi dan otot trisep berelaksasi. Hubungan kerja kedua otot ini disebut...',
      options: ['sinergis', 'antagonis', 'refleks', 'involunter'],
      answer: 'B',
      hint: 'Satu memendek, yang lain mengendur.',
      solution: '**Konsep:** Otot dapat bekerja secara antagonis, yaitu dua otot bekerja berlawanan arah sehingga saat satu berkontraksi, yang lain berelaksasi.\n\n**Analisis:** Saat lengan ditekuk, otot bisep berkontraksi (memendek dan menebal) sehingga lengan bawah terangkat, sedangkan otot trisep berelaksasi (mengendur). Sebaliknya, saat lengan diluruskan, trisep berkontraksi dan bisep berelaksasi. Karena bekerja berlawanan, hubungan kerja bisep dan trisep disebut antagonis. Hubungan sinergis adalah otot yang bekerja searah, sedangkan refleks dan involunter bukan istilah hubungan kerja dua otot.\n\n**Kesimpulan:** Hubungan kerja bisep dan trisep yang saling berlawanan disebut antagonis.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Urutan peredaran darah kecil yang benar adalah...',
      options: [
        'bilik kiri → seluruh tubuh → serambi kanan',
        'serambi kanan → paru-paru → bilik kiri',
        'bilik kanan → paru-paru → serambi kiri',
        'bilik kiri → paru-paru → serambi kanan'
      ],
      answer: 'C',
      hint: 'Peredaran kecil melewati paru-paru dan dimulai dari bilik.',
      solution: '**Konsep:** Peredaran darah manusia terdiri atas peredaran darah kecil yang melewati paru-paru dan peredaran darah besar yang melewati seluruh tubuh.\n\n**Analisis:** Peredaran darah kecil dimulai dari bilik kanan yang memompa darah ke paru-paru melalui arteri pulmonalis. Di paru-paru darah melepas karbon dioksida dan mengikat oksigen, kemudian darah kaya oksigen kembali ke jantung melalui vena pulmonalis menuju serambi kiri. Pilihan A merupakan urutan peredaran darah besar, sedangkan pilihan B dan D tidak lengkap dan tidak sesuai urutan aliran darah.\n\n**Kesimpulan:** Urutan peredaran darah kecil yang benar adalah bilik kanan → paru-paru → serambi kiri.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Pada uji makanan, sampel A ditetesi larutan Benedict lalu dipanaskan dan warnanya berubah menjadi merah bata. Sampel A mengandung...',
      options: ['protein', 'lemak', 'amilum', 'glukosa'],
      answer: 'D',
      hint: 'Benedict digunakan untuk gula sederhana.',
      solution: '**Konsep:** Uji Benedict digunakan untuk mendeteksi adanya gula pereduksi (glukosa) dalam bahan makanan.\n\n**Analisis:** Sampel yang ditetesi larutan Benedict lalu dipanaskan akan berubah warna menjadi hijau, kuning, atau merah bata jika mengandung glukosa. Warna merah bata menunjukkan kandungan glukosa cukup banyak karena terbentuk endapan kuprooksida. Uji protein menggunakan Biuret yang menghasilkan warna ungu, uji amilum menggunakan Lugol yang menghasilkan warna biru kehitaman, sedangkan uji lemak menggunakan kertas buram.\n\n**Kesimpulan:** Sampel A yang berubah warna menjadi merah bata mengandung glukosa.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Jaringan pada tumbuhan yang berfungsi mengangkut air dan mineral dari akar ke daun adalah...',
      options: ['xilem', 'floem', 'epidermis', 'stomata'],
      answer: 'A',
      hint: 'Floem mengangkut hasil fotosintesis.',
      solution: '**Konsep:** Xilem dan floem adalah jaringan pengangkut pada tumbuhan dengan fungsi yang berbeda.\n\n**Analisis:** Xilem (pembuluh kayu) mengangkut air dan mineral yang diserap akar menuju daun untuk digunakan dalam fotosintesis dan transpirasi. Floem (pembuluh tapis) mengangkut hasil fotosintesis dari daun ke seluruh bagian tumbuhan. Epidermis adalah lapisan pelindung, sedangkan stomata adalah pori tempat pertukaran gas, sehingga keduanya bukan jaringan pengangkut air dan mineral.\n\n**Kesimpulan:** Jaringan pada tumbuhan yang berfungsi mengangkut air dan mineral dari akar ke daun adalah xilem.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Organ berikut yang berperan dalam sistem ekskresi dengan menyaring darah dan menghasilkan urine adalah...',
      options: ['hati', 'paru-paru', 'ginjal', 'kulit'],
      answer: 'C',
      hint: 'Organ berbentuk seperti kacang merah.',
      solution: '**Konsep:** Ginjal adalah organ ekskresi yang berfungsi menyaring darah dan membentuk urine.\n\n**Analisis:** Di dalam ginjal terdapat nefron yang menyaring darah, menyerap kembali zat yang masih berguna, lalu membuang zat sisa dan kelebihan air dalam bentuk urine. Urine disalurkan ke kandung kemih sebelum dikeluarkan. Hati membuang zat sisa dalam bentuk empedu, paru-paru mengeluarkan karbon dioksida dan uap air, dan kulit mengeluarkan keringat, sehingga ketiganya tidak menghasilkan urine.\n\n**Kesimpulan:** Organ yang berperan menyaring darah dan menghasilkan urine adalah ginjal.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Ketika seseorang menarik napas (inspirasi) dengan pernapasan perut, yang terjadi adalah...',
      options: [
        'diafragma berkontraksi dan mendatar, rongga dada membesar, tekanan udara di paru-paru turun',
        'diafragma melengkung ke atas, rongga dada mengecil, tekanan naik',
        'otot perut berkontraksi sehingga udara terdorong keluar',
        'tulang rusuk turun dan rongga dada mengecil'
      ],
      answer: 'A',
      hint: 'Udara bergerak dari tekanan tinggi ke tekanan rendah.',
      solution: '**Konsep:** Pernapasan perut melibatkan otot diafragma. Saat inspirasi, udara masuk ke paru-paru karena tekanan udara di dalam paru-paru lebih rendah daripada tekanan udara luar.\n\n**Analisis:** Ketika diafragma berkontraksi, otot diafragma mendatar sehingga rongga dada membesar. Akibatnya paru-paru mengembang dan tekanan udara di dalam paru-paru turun. Udara dari luar yang bertekanan lebih tinggi kemudian masuk ke paru-paru. Pilihan B, C, dan D menggambarkan proses ekspirasi atau keadaan yang tidak sesuai dengan mekanisme inspirasi.\n\n**Kesimpulan:** Saat inspirasi pernapasan perut, diafragma berkontraksi dan mendatar, rongga dada membesar, tekanan udara di paru-paru turun, lalu udara masuk.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Hasil uji makanan: bahan P → Lugol biru kehitaman, Biuret biru, Benedict biru. Bahan Q → Lugol cokelat, Biuret ungu, Benedict biru. Kesimpulan yang tepat adalah...',
      options: [
        'P mengandung protein, Q mengandung amilum',
        'P mengandung amilum, Q mengandung protein',
        'P dan Q sama-sama mengandung glukosa',
        'P mengandung glukosa, Q mengandung lemak'
      ],
      answer: 'B',
      hint: 'Cocokkan setiap pereaksi dengan warna positifnya.',
      solution: '**Konsep:** Warna hasil uji makanan menunjukkan zat makanan yang dikandung bahan: Lugol biru kehitaman menandakan amilum, Biuret ungu menandakan protein, dan Benedict merah bata menandakan glukosa.\n\n**Analisis:** Pada bahan P, Lugol berubah menjadi biru kehitaman sehingga P mengandung amilum, sedangkan Biuret dan Benedict tetap biru yang berarti protein dan glukosa tidak terdeteksi. Pada bahan Q, Biuret berubah menjadi ungu sehingga Q mengandung protein, sedangkan Lugol tetap cokelat dan Benedict tetap biru yang berarti Q tidak mengandung amilum dan glukosa.\n\n**Kesimpulan:** Bahan P mengandung amilum dan bahan Q mengandung protein.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Seorang pedagang menjual bakso yang tetap kenyal dan tidak basi meskipun disimpan 4 hari di suhu ruang tanpa lemari pendingin. Sikap yang paling tepat sebagai konsumen adalah...',
      options: [
        'membelinya karena lebih awet dan hemat',
        'mencurigai adanya pengawet terlarang seperti boraks atau formalin dan memilih produk berizin BPOM',
        'menambahkan garam agar lebih aman',
        'merebusnya lebih lama agar pengawetnya hilang'
      ],
      answer: 'B',
      hint: 'Makanan basah tanpa pengawet aman biasanya cepat basi.',
      solution: '**Konsep:** Keamanan pangan berkaitan dengan penggunaan bahan tambahan makanan yang diizinkan dan tidak berbahaya bagi kesehatan.\n\n**Analisis:** Bakso basah yang tetap kenyal dan tidak basi selama empat hari pada suhu ruang tanpa pengawet yang aman merupakan tanda tidak wajar. Boraks dan formalin sering disalahgunakan untuk mengawetkan bakso agar kenyal dan tahan lama, padahal keduanya berbahaya bagi kesehatan dan tidak hilang hanya dengan direbus. Menambah garam juga tidak menjamin keamanan. Sikap konsumen yang tepat adalah mencurigai produk tersebut dan memilih produk berizin BPOM.\n\n**Kesimpulan:** Sikap yang paling tepat adalah mencurigai adanya pengawet terlarang seperti boraks atau formalin dan memilih produk berizin BPOM.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sel darah merah tidak memiliki inti sel dan berbentuk cakram cekung di kedua sisinya. Keuntungan bentuk ini bagi fungsinya adalah...',
      options: [
        'memperluas permukaan sehingga lebih banyak oksigen dapat diikat',
        'membuatnya mampu membelah diri dengan cepat',
        'membuatnya dapat memakan kuman',
        'membantu pembekuan darah'
      ],
      answer: 'A',
      hint: 'Hubungkan bentuk dengan tugas mengangkut oksigen.',
      solution: '**Konsep:** Bentuk sel darah merah berkaitan erat dengan fungsinya mengangkut oksigen.\n\n**Analisis:** Sel darah merah berbentuk cakram cekung di kedua sisinya. Bentuk ini memperluas permukaan dibandingkan bentuk bola, sehingga hemoglobin dapat mengikat lebih banyak oksigen dan pertukaran gas berlangsung lebih cepat. Sel darah merah juga tidak memiliki inti sehingga ruang di dalam sel lebih banyak digunakan untuk hemoglobin. Kemampuan membelah cepat, memakan kuman, dan membekukan darah bukan fungsi sel darah merah, melainkan fungsi sel darah putih dan keping darah.\n\n**Kesimpulan:** Keuntungan bentuk cakram cekung adalah memperluas permukaan sehingga lebih banyak oksigen dapat diikat.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Daun suatu tanaman dioles vaselin pada permukaan bawahnya. Setelah beberapa hari, daun itu layu dan menguning. Penyebab yang paling mungkin adalah...',
      options: [
        'vaselin meracuni xilem',
        'cahaya matahari tidak dapat masuk ke daun',
        'akar tidak dapat menyerap air',
        'stomata tertutup sehingga pertukaran gas dan penguapan air terhambat'
      ],
      answer: 'D',
      hint: 'Stomata paling banyak terdapat di permukaan bawah daun.',
      solution: '**Konsep:** Stomata terutama terdapat di permukaan bawah daun dan berfungsi untuk pertukaran gas serta transpirasi (penguapan air).\n\n**Analisis:** Vaselin yang dioleskan pada permukaan bawah daun menutup stomata. Akibatnya karbon dioksida tidak dapat masuk ke daun untuk fotosintesis dan penguapan air melalui transpirasi terhambat. Hambatan transpirasi mengurangi aliran air dan mineral dari akar, sehingga daun kekurangan air dan hasil fotosintesis, lalu layu dan menguning. Vaselin tidak meracuni xilem, tidak menghalangi cahaya matahari, dan tidak menghalangi akar menyerap air.\n\n**Kesimpulan:** Daun layu dan menguning karena stomata tertutup sehingga pertukaran gas dan penguapan air terhambat.\n\nJawaban: **D**.'
    })
  ]
});
