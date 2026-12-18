import { bab, soal } from '../author.js';

export default bab({
  grade: 4,
  number: 4,
  slug: 'pancaindra-dan-pengamatan-ilmiah',
  title: 'Pancaindra dan Pengamatan Ilmiah',
  element: 'Pemahaman IPAS & Keterampilan Proses: pancaindra dan pengamatan ilmiah',
  summary: {
    overview: 'Kita mengenal keadaan lingkungan melalui lima pancaindra: mata, telinga, hidung, lidah, dan kulit. Dalam IPA, pancaindra menjadi alat utama saat mengamati alam sekitar, lalu dipadukan dengan alat ukur sederhana serta pencatatan data berupa turus, tabel, dan diagram gambar agar hasil penyelidikan mudah dipahami.',
    coreConcepts: [
      'Indra Penglihat (Mata): Mata menerima rangsang cahaya sehingga kita bisa mengenali warna, bentuk, ukuran, dan gerak benda. Bagian luar mata meliputi alis (menahan keringat dari dahi), kelopak mata, dan bulu mata (melindungi dari debu). Bagian penting lainnya ialah kornea, pupil (mengatur banyaknya cahaya masuk), iris (memberi warna mata), lensa mata, dan retina. Rawat mata dengan membaca di tempat terang berjarak sekitar 30 cm serta tidak menatap matahari langsung.',
      'Indra Pendengar (Telinga): Telinga menangkap gelombang bunyi dan menjaga keseimbangan tubuh. Telinga terbagi atas telinga luar (daun telinga untuk mengumpulkan bunyi dan lubang telinga), telinga tengah (gendang telinga yang bergetar dan tulang pendengaran), serta telinga dalam (rumah siput atau koklea dan saluran setengah lingkaran sebagai alat keseimbangan). Rawat telinga dengan menghindari suara terlalu bising dan tidak mengorek bagian dalam memakai benda tajam.',
      'Indra Pembau (Hidung) dan Pengecap (Lidah): Hidung peka terhadap rangsang bau berupa gas atau aroma melalui sel pembau di rongga hidung, sekaligus menyaring debu menggunakan rambut hidung dan lendir. Lidah memiliki bintil-bintil pengecap (papila) yang peka terhadap rasa manis, asin, asam, pahit, dan gurih, serta membantu mengunyah, menelan, dan berbicara. Rawat keduanya dengan menjaga kebersihan rongga hidung, menyikat gigi dan lidah, serta menghindari makanan terlalu panas atau pedas.',
      'Indra Peraba (Kulit): Kulit merupakan pelindung terluar tubuh yang memiliki ujung saraf peraba untuk merasakan sentuhan, tekanan, permukaan halus atau kasar, panas, dingin, dan rasa nyeri. Kulit memiliki lapisan luar (epidermis) dan lapisan dalam (dermis) tempat kelenjar keringat serta saraf peraba berada. Rawat kulit dengan mandi teratur menggunakan air bersih dan sabun serta melindungi diri dari sinar matahari yang terlalu terik.',
      'Mengamati dan Mengukur Sederhana: Pengamatan ilmiah dilakukan memakai pancaindra secara teliti dan jujur sesuai kenyataan, bukan dugaan semata. Untuk memperoleh data yang tepat dan seragam bagi semua orang, kita menggunakan alat ukur sederhana yang baku, misalnya penggaris atau meteran untuk panjang (cm, m), timbangan untuk massa (g, kg), jam untuk waktu, dan gelas ukur untuk volume (mL).',
      'Mencatat Turus, Tabel, dan Diagram Gambar: Hasil pengamatan dicatat secara rapi dalam bentuk turus, tabel, atau diagram gambar (piktogram) agar polanya mudah dibaca. Pada turus, empat garis tegak yang diikat satu garis miring membentuk satu kelompok berisi 5 hitungan. Data dari tabel atau diagram gambar membantu kita membandingkan hasil dan menarik kesimpulan berdasarkan bukti.'
    ],
    keyFormulas: [
      { label: 'Nilai satu ikat turus penuh', formula: '\\text{1 kelompok turus penuh} = 5\\ \\text{hitungan}' },
      { label: 'Menghitung total dari turus', formula: '\\text{Jumlah data} = (\\text{banyak kelompok 5} \\times 5) + \\text{sisa garis}' },
      { label: 'Membaca diagram gambar (piktogram)', formula: '\\text{Banyak data} = \\text{jumlah simbol} \\times \\text{nilai 1 simbol}' }
    ],
    workedExamples: [
      {
        title: 'Menghitung hasil pengamatan menggunakan turus',
        problem: 'Saat mengamati serangga di kebun sekolah, kelompok Melati mencatat lebah sebanyak 2 kelompok turus penuh dan 3 garis tegak sisa. Berapa ekor lebah yang diamati kelompok Melati?',
        solution: 'Setiap kelompok turus penuh bernilai 5.\n$\\text{Jumlah lebah} = (2 \\times 5) + 3 = 10 + 3 = 13\\ \\text{ekor}$.\nJadi, kelompok Melati mengamati **13 ekor lebah**.'
      },
      {
        title: 'Memilih pancaindra dan alat ukur sederhana',
        problem: 'Siska mengamati pertumbuhan kecambah kacang hijau setiap hari. Pancaindra apa yang dipakai untuk melihat perubahan warna daun, dan alat ukur apa yang tepat untuk mencatat pertambahan tinggi batangnya?',
        solution: 'Siska menggunakan **mata** (indra penglihat) untuk mengamati warna daun, lalu menggunakan **penggaris atau mistar** berskala sentimeter atau milimeter untuk mengukur tinggi batang secara tepat.'
      },
      {
        title: 'Membedakan pengamatan langsung dan dugaan',
        problem: 'Dari dua kalimat berikut, mana yang merupakan hasil pengamatan langsung: (A) "Daun tanaman di pot teduh berwarna hijau kekuningan dan tingginya 12 cm" atau (B) "Tanaman itu pasti kurang diberi pupuk oleh penjaga sekolah"?',
        solution: 'Kalimat **(A)** adalah hasil pengamatan langsung karena dapat dilihat dan diukur secara nyata. Kalimat (B) masih berupa dugaan karena belum dibuktikan.'
      }
    ],
    misconceptions: [
      'Mengira lidah hanya bisa merasakan satu rasa pada bagian ujung atau pangkal tertentu saja. Seluruh permukaan lidah yang memiliki papila peka terhadap berbagai rasa, hanya tingkat kepekaannya sedikit berbeda.',
      'Menganggap bagian dalam lubang telinga harus dikorek dalam-dalam setiap hari dengan benda keras. Kotoran telinga umumnya terdorong keluar sendiri; mengorek terlalu dalam dapat melukai gendang telinga.',
      'Mengira ukuran jengkal tangan sama akuratnya dengan penggaris dalam pengamatan ilmiah. Jengkal setiap orang berbeda-beda, sehingga pengamatan ilmiah memakai alat ukur baku seperti penggaris atau timbangan.'
    ],
    tutorTip: 'Saat menyajikan data pengamatan dengan turus, ikat setiap hitungan ke-5 agar cepat dihitung. Dalam laporan pengamatan ilmiah, tuliskan apa yang benar-benar terlihat dan terukur, baru setelah itu buat kesimpulannya!'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Bagian luar mata yang berfungsi menahan tetesan keringat dari dahi agar tidak masuk ke dalam mata adalah...',
      options: ['alis mata', 'lensa mata', 'retina', 'pupil'],
      answer: 'A',
      hint: 'Letaknya tepat di atas kelopak mata pada bagian dahi.',
      solution: '**Konsep:** Setiap bagian mata memiliki fungsi khusus untuk melindungi dan membantu proses penglihatan.\n\n**Analisis:** Alis mata terletak di atas kelopak mata pada bagian dahi. Bentuknya melengkung dan berfungsi menahan keringat atau air dari dahi agar tidak mengalir masuk ke dalam mata. Lensa mata berperan memfokuskan cahaya, retina merupakan tempat terbentuknya bayangan, dan pupil adalah lubang tempat masuknya cahaya.\n\n**Kesimpulan:** Bagian luar mata yang menahan tetesan keringat dari dahi adalah alis mata.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Bagian telinga luar yang berbentuk seperti corong untuk menangkap dan mengumpulkan gelombang bunyi dari udara adalah...',
      options: ['saluran setengah lingkaran', 'rumah siput', 'daun telinga', 'tulang pendengaran'],
      answer: 'C',
      hint: 'Bagian ini tampak dari luar di sisi kanan dan kiri kepala.',
      solution: '**Konsep:** Telinga luar terdiri atas daun telinga dan saluran telinga yang berfungsi menangkap serta menghantarkan gelombang bunyi.\n\n**Analisis:** Daun telinga berbentuk seperti corong dan terletak di bagian luar kepala. Fungsinya menangkap gelombang bunyi dari udara lalu mengumpulkannya menuju saluran telinga. Saluran setengah lingkaran dan rumah siput berada di telinga bagian dalam, sedangkan tulang pendengaran berada di telinga tengah.\n\n**Kesimpulan:** Bagian telinga luar yang berbentuk corong untuk menangkap gelombang bunyi adalah daun telinga.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Kulit manusia berperan sebagai indra peraba karena memiliki ujung-ujung saraf yang peka terhadap...',
      options: [
        'cahaya dan warna benda',
        'sentuhan, tekanan, panas, dingin, dan nyeri',
        'aroma gas yang terbawa angin',
        'gelombang bunyi dari jarak jauh'
      ],
      answer: 'B',
      hint: 'Pikirkan apa saja yang bisa dirasakan ketika kulit menyentuh es batu, meja kasar, atau jarum.',
      solution: '**Konsep:** Kulit merupakan indra peraba karena memiliki ujung-ujung saraf yang peka terhadap rangsangan tertentu.\n\n**Analisis:** Ujung saraf pada kulit tersebar di berbagai bagian dan peka terhadap sentuhan, tekanan, panas, dingin, serta nyeri. Dengan kemampuan ini, kulit dapat merasakan halus atau kasarnya permukaan benda dan suhu benda yang disentuh. Cahaya dan warna dirasakan mata, aroma dirasakan hidung, dan gelombang bunyi ditangkap telinga.\n\n**Kesimpulan:** Ujung saraf kulit peka terhadap sentuhan, tekanan, panas, dingin, dan nyeri.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Untuk mengukur panjang batang kecambah secara teliti selama lima hari pengamatan, alat ukur sederhana yang paling tepat digunakan adalah...',
      options: ['termometer', 'timbangan dapur', 'gelas ukur', 'penggaris berskala sentimeter'],
      answer: 'D',
      hint: 'Alat ukur baku untuk mengukur panjang atau tinggi benda kecil.',
      solution: '**Konsep:** Panjang atau tinggi benda diukur dengan alat ukur panjang baku, seperti penggaris berskala sentimeter atau milimeter.\n\n**Analisis:** Untuk mengukur panjang batang kecambah secara teliti selama pengamatan, diperlukan alat ukur yang memiliki skala tetap dan satuan baku. Penggaris berskala sentimeter paling tepat karena batang kecambah relatif pendek dan perlu diukur perubahannya dengan cermat. Termometer mengukur suhu, timbangan mengukur massa, dan gelas ukur mengukur volume zat cair.\n\n**Kesimpulan:** Alat ukur yang paling tepat adalah penggaris berskala sentimeter.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Kebiasaan berikut yang paling tepat untuk merawat kesehatan mata adalah...',
      options: [
        'membaca buku di tempat cukup terang dengan posisi duduk tegak',
        'membaca sambil tiduran di ruangan yang redup',
        'menatap langsung cahaya matahari pada siang hari',
        'menggosok mata dengan tangan yang belum dicuci'
      ],
      answer: 'A',
      hint: 'Mata bekerja nyaman jika pencahayaan cukup dan jarak baca terjaga.',
      solution: '**Konsep:** Kesehatan mata perlu dijaga dengan kebiasaan membaca yang benar, yaitu pencahayaan cukup dan posisi tubuh yang baik.\n\n**Analisis:** Membaca di tempat yang cukup terang dengan posisi duduk tegak menjaga jarak baca tetap nyaman dan mata tidak cepat lelah. Membaca sambil tiduran di ruangan redup, menatap langsung cahaya matahari, dan menggosok mata dengan tangan kotor dapat merusak atau menginfeksi mata.\n\n**Kesimpulan:** Kebiasaan yang paling tepat untuk merawat kesehatan mata adalah membaca di tempat cukup terang dengan posisi duduk tegak.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Ketika kita berpindah dari halaman sekolah yang terang benderang ke dalam ruangan yang agak gelap, ukuran pupil mata membesar. Tujuan perubahan tersebut adalah...',
      options: [
        'mempercepat bunyi masuk ke dalam telinga',
        'menghasilkan air mata lebih banyak untuk mencuci alis',
        'mengubah warna iris mata menjadi lebih terang',
        'mengatur agar lebih banyak cahaya dapat masuk ke dalam mata'
      ],
      answer: 'D',
      hint: 'Di tempat gelap, mata membutuhkan lebih banyak cahaya agar benda tetap terlihat.',
      solution: '**Konsep:** Pupil adalah lubang pada mata yang lebarnya diatur oleh iris untuk mengatur banyaknya cahaya yang masuk.\n\n**Analisis:** Di halaman yang terang, pupil mengecil agar cahaya yang masuk tidak berlebihan. Ketika berpindah ke ruangan yang gelap, pupil membesar sehingga lebih banyak cahaya dapat masuk ke mata dan benda di dalam ruangan tetap dapat terlihat. Perubahan pupil tidak berkaitan dengan bunyi, air mata, atau warna iris.\n\n**Kesimpulan:** Pupil membesar untuk mengatur agar lebih banyak cahaya dapat masuk ke dalam mata.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Selain berfungsi sebagai alat pendengaran, telinga bagian dalam yang disebut saluran setengah lingkaran juga berperan penting untuk...',
      options: [
        'mengecap rasa manis dan pahit makanan',
        'menjaga keseimbangan tubuh',
        'menyaring debu dari udara pernapasan',
        'mengatur suhu kulit saat udara panas'
      ],
      answer: 'B',
      hint: 'Fungsi tambahan telinga saat kita berdiri, berjalan, atau berputar.',
      solution: '**Konsep:** Selain sebagai indra pendengaran, telinga bagian dalam juga memiliki bagian yang berperan menjaga keseimbangan tubuh.\n\n**Analisis:** Saluran setengah lingkaran terletak di telinga bagian dalam dan berisi cairan serta ujung saraf. Bagian ini membantu tubuh mengetahui posisi kepala sehingga kita dapat menjaga keseimbangan saat berdiri, berjalan, atau berputar. Menjaga keseimbangan bukan fungsi pengecap, penyaring debu pernapasan, atau pengatur suhu kulit.\n\n**Kesimpulan:** Saluran setengah lingkaran berperan penting untuk menjaga keseimbangan tubuh.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Kelompok siswa mencatat banyak daun berbentuk menyirip di taman sekolah memakai tanda turus. Mereka menulis sebanyak 3 kelompok turus penuh (masing-masing 5 hitungan) dan 4 garis tegak sisa. Jumlah daun menyirip yang diamati adalah...',
      options: ['12 lembar', '14 lembar', '19 lembar', '34 lembar'],
      answer: 'C',
      hint: 'Hitung $(3 \\times 5) + 4$.',
      solution: '**Diketahui:** Tiga kelompok turus penuh, masing-masing bernilai $5$, dan sisa $4$ garis tegak.\n\n**Ditanya:** Jumlah daun menyirip yang diamati.\n\n**Langkah Penyelesaian:**\n1. Hitung jumlah daun dari kelompok turus penuh:\n$$3 \\times 5 = 15$$\n2. Tambahkan garis tegak sisanya:\n$$15 + 4 = 19$$\n3. Jadi total daun yang dicatat adalah $19$ lembar.\n\n**Kesimpulan:** Jumlah daun menyirip yang diamati adalah $19$ lembar.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Ketika sedang pilek berat dan hidung tersumbat, makanan yang kita makan sering terasa hambar meskipun lidah tidak terluka. Hal ini terjadi karena...',
      options: [
        'indra pembau pada hidung ikut membantu mengenali cita rasa makanan',
        'bintil pengecap pada lidah menghilang selama pilek',
        'telinga tidak bisa menangkap bunyi saat mengunyah',
        'kulit bibir kehilangan kepekaan terhadap warna makanan'
      ],
      answer: 'A',
      hint: 'Aroma makanan yang tercium hidung melengkapi rasa yang dicecap lidah.',
      solution: '**Konsep:** Indra pembau pada hidung dan indra pengecap pada lidah bekerja bersama untuk mengenali cita rasa makanan.\n\n**Analisis:** Saat mengunyah, aroma makanan naik ke rongga hidung dan tercium oleh indra pembau. Informasi aroma tersebut dipadukan dengan rasa yang dicecap lidah sehingga makanan terasa lezat. Ketika hidung tersumbat karena pilek, aroma tidak dapat tercium sehingga makanan terasa hambar meskipun lidah tetap sehat. Bintil pengecap tidak menghilang selama pilek.\n\n**Kesimpulan:** Makanan terasa hambar saat pilek karena indra pembau pada hidung ikut membantu mengenali cita rasa makanan.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Cara merawat telinga yang paling aman agar gendang telinga tetap sehat dan tidak terluka adalah...',
      options: [
        'membersihkan bagian dalam lubang telinga dengan benda runcing',
        'mendengarkan musik melalui earphone dengan suara paling keras setiap hari',
        'membiarkan air kolam terus tertinggal di telinga setelah berenang',
        'menghindari suara terlalu bising dan membersihkan daun telinga dengan kain lembut'
      ],
      answer: 'D',
      hint: 'Gendang telinga tipis dan mudah rusak oleh suara keras atau tusukan benda keras.',
      solution: '**Konsep:** Gendang telinga bersifat tipis dan mudah rusak oleh suara keras atau benda yang dimasukkan ke lubang telinga.\n\n**Analisis:** Cara aman merawat telinga adalah menghindari paparan suara yang terlalu bising, tidak memasukkan benda runcing atau keras ke dalam lubang telinga, dan membersihkan bagian luar daun telinga dengan kain lembut. Mengorek lubang telinga dengan benda runcing, mendengarkan musik terlalu keras, atau membiarkan air tertinggal di telinga dapat melukai atau menginfeksi gendang telinga.\n\n**Kesimpulan:** Merawat telinga dengan aman dilakukan dengan menghindari suara terlalu bising dan membersihkan daun telinga menggunakan kain lembut.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sekelompok siswa mengamati banyaknya bunga yang mekar pada tanaman di empat pot percobaan, yaitu Pot A, Pot B, Pot C, dan Pot D. Hasil pengamatan disajikan pada diagram gambar berikut dengan aturan 1 gambar mewakili 2 kuntum bunga. Berapa selisih banyak bunga di Pot C dan Pot A?',
      options: ['3 kuntum bunga', '6 kuntum bunga', '10 kuntum bunga', '14 kuntum bunga'],
      answer: 'B',
      hint: 'Hitung jumlah bunga di Pot C dan Pot A dengan mengalikan banyak simbol dengan 2, lalu cari selisihnya.',
      solution: '**Diketahui:** Diagram gambar dengan aturan $1$ simbol mewakili $2$ kuntum bunga. Pot C memiliki $5$ simbol dan Pot A memiliki $2$ simbol.\n\n**Ditanya:** Selisih banyak bunga di Pot C dan Pot A.\n\n**Langkah Penyelesaian:**\n1. Hitung banyak bunga di Pot C:\n$$5 \\times 2 = 10\\ \\text{kuntum}$$\n2. Hitung banyak bunga di Pot A:\n$$2 \\times 2 = 4\\ \\text{kuntum}$$\n3. Hitung selisihnya:\n$$10 - 4 = 6\\ \\text{kuntum}$$\n\n**Kesimpulan:** Selisih banyak bunga di Pot C dan Pot A adalah $6$ kuntum bunga.\n\nJawaban: **B**.',
      visual: {
        type: 'pictogram',
        props: {
          title: 'Hasil Pengamatan Bunga Mekar',
          caption: '*1 simbol bunga mewakili 2 kuntum bunga',
          rows: [
            { label: 'Pot A', count: 2 },
            { label: 'Pot B', count: 3 },
            { label: 'Pot C', count: 5 },
            { label: 'Pot D', count: 4 }
          ],
          symbol: '🌸',
          unitLabel: '1 🌸 = 2 kuntum',
          heightSvg: 180
        }
      }
    }),
    soal({
      level: 'Tantangan',
      q: 'Dalam sebuah percobaan kepekaan kulit, dua ujung pensil tumpul disentuhkan perlahan pada ujung jari tangan dan pada kulit punggung dengan jarak yang sama. Siswa lebih mudah membedakan dua titik sentuhan tersebut di ujung jari daripada di punggung. Kesimpulan yang paling tepat adalah...',
      options: [
        'kulit punggung tidak memiliki lapisan pelindung sama sekali',
        'ujung jari tangan tidak dapat merasakan panas dan dingin',
        'ujung saraf peraba tersebar lebih rapat di ujung jari dibandingkan di punggung',
        'kulit ujung jari lebih tebal sehingga tidak memiliki saraf'
      ],
      answer: 'C',
      hint: 'Kepekaan bagian tubuh dipengaruhi oleh kerapatan ujung saraf perabanya.',
      solution: '**Konsep:** Kepekaan kulit terhadap sentuhan bergantung pada kerapatan ujung saraf peraba di bagian tubuh tersebut.\n\n**Analisis:** Dua ujung pensil tumpul disentuhkan pada jarak yang sama di ujung jari dan punggung. Di ujung jari, kedua titik sentuhan lebih mudah dibedakan karena ujung saraf peraba tersebar lebih rapat, sehingga setiap titik sentuhan dapat dikenali secara terpisah. Di punggung, ujung saraf peraba lebih jarang sehingga dua sentuhan terasa seperti satu. Kulit punggung tetap memiliki lapisan pelindung dan ujung jari tetap dapat merasakan panas maupun dingin.\n\n**Kesimpulan:** Kesimpulan yang paling tepat adalah ujung saraf peraba tersebar lebih rapat di ujung jari dibandingkan di punggung.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Bima mengamati seekor kucing di halaman sekolah untuk laporan pengamatan IPA. Pernyataan berikut yang merupakan hasil pengamatan langsung menggunakan pancaindra dan alat ukur (bukan dugaan) adalah...',
      options: [
        'kucing itu pasti sedang mencari pemiliknya yang pergi',
        'kucing itu mungkin belum makan sejak kemarin pagi',
        'kucing itu tentu merasa takut kepada anak-anak kelas satu',
        'kucing itu berbulu putih kecokelatan dan panjang ekornya 22 cm'
      ],
      answer: 'D',
      hint: 'Pengamatan langsung berisi fakta yang benar-benar terlihat atau terukur, tanpa kata perkiraan seperti "pasti" atau "mungkin".',
      solution: '**Konsep:** Hasil pengamatan langsung berupa fakta yang dapat dilihat, didengar, atau diukur menggunakan pancaindra dan alat ukur, bukan dugaan atau tafsiran.\n\n**Analisis:** Pernyataan bahwa kucing berbulu putih kecokelatan diperoleh dengan melihat langsung, sedangkan panjang ekor $22\\ \\text{cm}$ diperoleh dengan mengukur menggunakan penggaris. Keduanya merupakan fakta hasil pengamatan. Pernyataan tentang kucing mencari pemiliknya, belum makan sejak kemarin, atau merasa takut merupakan dugaan yang belum tentu benar dan tidak dapat diukur secara langsung.\n\n**Kesimpulan:** Pernyataan pengamatan langsung adalah kucing berbulu putih kecokelatan dan panjang ekornya $22\\ \\text{cm}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Saat mengukur panjang meja belajar, Edo menggunakan jengkal tangannya dan memperoleh 6 jengkal, sedangkan adiknya memperoleh 8 jengkal untuk meja yang sama. Mengapa hasil keduanya berbeda dan bagaimana cara agar pengamatan ilmiah lebih tepat?',
      options: [
        'ukuran jengkal setiap orang berbeda, sehingga sebaiknya menggunakan alat ukur baku seperti penggaris atau meteran',
        'panjang meja kayu memuai dengan cepat saat diukur oleh anak yang lebih kecil',
        'adiknya pasti salah berhitung karena meja tidak bisa diukur dengan tangan',
        'jengkal tangan merupakan alat ukur baku dalam seluruh percobaan sains'
      ],
      answer: 'A',
      hint: 'Alat ukur tidak baku menghasilkan ukuran berbeda bagi tiap orang.',
      solution: '**Konsep:** Jengkal merupakan satuan tidak baku karena ukurannya berbeda pada setiap orang, sehingga hasil pengukuran tidak seragam.\n\n**Analisis:** Edo memperoleh $6$ jengkal dan adiknya memperoleh $8$ jengkal untuk meja yang sama. Perbedaan ini terjadi karena ukuran jengkal tangan orang dewasa lebih panjang daripada jengkal tangan anak kecil, bukan karena meja memuai atau adiknya salah berhitung. Agar pengamatan ilmiah lebih tepat dan hasilnya dapat dibandingkan, sebaiknya digunakan alat ukur baku seperti penggaris atau meteran.\n\n**Kesimpulan:** Ukuran jengkal setiap orang berbeda, sehingga sebaiknya menggunakan alat ukur baku seperti penggaris atau meteran.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Dalam tabel pengamatan selama 10 menit, siswa mencatat banyak semut yang mendatangi empat piring berbeda: piring gula pasir dikerumuni 18 semut, piring kue manis 15 semut, piring kerupuk tawar 2 semut, dan piring garam dapur 0 semut. Kesimpulan yang paling sesuai dengan data tabel tersebut adalah...',
      options: [
        'semut paling menyukai makanan yang terasa sangat asin',
        'semut tidak memiliki indra untuk mengenali jenis makanan',
        'semut lebih banyak mendatangi bahan makanan yang rasanya manis',
        'jumlah semut yang datang sama banyak pada semua piring'
      ],
      answer: 'C',
      hint: 'Bandingkan bahan pada dua piring yang paling banyak dikerumuni semut.',
      solution: '**Konsep:** Kesimpulan pengamatan harus didukung oleh data yang diperoleh dan tidak boleh bertentangan dengan data tersebut.\n\n**Analisis:** Data selama $10$ menit menunjukkan piring gula pasir dikerumuni $18$ semut dan piring kue manis dikerumuni $15$ semut, sedangkan piring kerupuk tawar hanya didatangi $2$ semut dan piring garam tidak didatangi semut. Semut paling banyak mendatangi bahan yang rasanya manis dan hampir tidak mendatangi garam yang asin. Data ini tidak menunjukkan jumlah semut sama banyak di semua piring.\n\n**Kesimpulan:** Semut lebih banyak mendatangi bahan makanan yang rasanya manis.\n\nJawaban: **C**.'
    })
  ]
});
