import { bab, soal } from '../author.js';

export default bab({
  grade: 8,
  number: 6,
  slug: 'struktur-bumi',
  title: 'Struktur Bumi dan Perkembangannya',
  element: 'Bumi dan antariksa: struktur bumi, gempa, dan gunung api',
  summary: {
    overview: 'Indonesia sering mengalami gempa bumi dan letusan gunung api karena berada di pertemuan lempeng-lempeng bumi. Bab ini membahas lapisan bumi, gerak lempeng tektonik, gempa bumi dan tsunami beserta mitigasinya, gunung api, batuan dan siklusnya, serta tanah dan pelapukan.',
    coreConcepts: [
      'Lapisan Bumi: Dari luar ke dalam: kerak bumi (padat, tipis, tempat hidup), mantel (sangat tebal, sebagian cair kental), inti luar (cair, berisi besi dan nikel), dan inti dalam (padat karena tekanan sangat tinggi, suhu sangat panas). Litosfer adalah kerak dan bagian atas mantel yang padat; di bawahnya ada astenosfer yang plastis sehingga lempeng dapat bergerak di atasnya.',
      'Lempeng Tektonik: Litosfer terpecah menjadi lempeng-lempeng yang bergerak karena arus konveksi di mantel. Batas lempeng: divergen (saling menjauh, membentuk punggung tengah samudra), konvergen (saling bertumbukan, membentuk palung, gunung, dan jalur gempa), dan transform (saling bergeser mendatar). Indonesia terletak di pertemuan tiga lempeng besar: Indo-Australia, Eurasia, dan Pasifik.',
      'Gempa Bumi: Gempa tektonik terjadi karena pelepasan energi akibat gerak lempeng; gempa vulkanik karena aktivitas gunung api. Hiposentrum adalah pusat gempa di dalam bumi, episentrum adalah titik di permukaan bumi tepat di atasnya. Getaran gempa dicatat oleh seismograf dan kekuatannya dinyatakan dalam magnitudo. Saat gempa: lindungi kepala, berlindung di bawah meja yang kuat, jauhi kaca, lalu menuju lapangan terbuka.',
      'Tsunami dan Gunung Api: Tsunami adalah gelombang laut besar akibat gempa dasar laut, letusan gunung api bawah laut, atau longsor bawah laut. Tanda alam: air laut tiba-tiba surut jauh setelah gempa kuat, sehingga harus segera mengungsi ke tempat tinggi. Gunung api terbentuk dari magma yang naik ke permukaan; banyak di jalur pertemuan lempeng (Cincin Api Pasifik). Letusan berbahaya (awan panas, lahar) tetapi abunya menyuburkan tanah.',
      'Batuan dan Siklus Batuan: Batuan beku terbentuk dari magma yang membeku (granit, basalt, batu apung). Batuan sedimen terbentuk dari endapan hasil pelapukan yang memadat (batu pasir, batu kapur) dan dapat mengandung fosil. Batuan metamorf terbentuk dari batuan lain yang berubah karena suhu dan tekanan tinggi (marmer dari batu kapur, batu sabak). Ketiganya dapat berubah satu sama lain dalam siklus batuan.',
      'Tanah dan Pelapukan: Tanah terbentuk dari pelapukan batuan dan bahan organik selama ribuan tahun. Pelapukan fisika (perubahan suhu, akar menembus batuan), kimia (batu kapur larut oleh air hujan yang mengandung karbon dioksida), dan biologi (lumut dan mikroorganisme). Lapisan teratas (humus) paling subur. Erosi (pengikisan tanah oleh air atau angin) dicegah dengan reboisasi dan terasering.'
    ],
    keyFormulas: [
      { label: 'Lapisan bumi (luar → dalam)', formula: '\\text{kerak} \\to \\text{mantel} \\to \\text{inti luar (cair)} \\to \\text{inti dalam (padat)}' },
      { label: 'Siklus batuan', formula: '\\text{beku} \\to \\text{sedimen} \\to \\text{metamorf} \\to \\text{magma} \\to \\text{beku}' }
    ],
    workedExamples: [
      {
        title: 'Membedakan episentrum dan hiposentrum',
        problem: 'Sebuah gempa berpusat 10 km di bawah dasar laut di selatan Jawa. Mana hiposentrum dan mana episentrumnya?',
        solution: 'Hiposentrum = titik pusat gempa 10 km di dalam bumi. Episentrum = titik di permukaan (dasar laut) tepat di atas hiposentrum. Karena episentrumnya di laut, gempa ini perlu diwaspadai dapat memicu tsunami.'
      },
      {
        title: 'Mengenali jenis batuan',
        problem: 'Batu apung ringan, berpori, dan dapat terapung di air. Batuan jenis apa dan bagaimana terbentuknya?',
        solution: 'Batu apung adalah **batuan beku luar**. Lava yang penuh gas membeku sangat cepat di permukaan sehingga terbentuk banyak pori (rongga udara).'
      },
      {
        title: 'Tindakan saat tanda tsunami',
        problem: 'Setelah gempa kuat, warga pantai melihat air laut surut jauh dan banyak ikan menggelepar. Apa yang harus dilakukan?',
        solution: 'Surutnya air laut secara tiba-tiba adalah tanda tsunami. Warga harus **segera mengungsi ke tempat tinggi** melalui jalur evakuasi, bukan memungut ikan.'
      }
    ],
    misconceptions: [
      'Menganggap inti bumi seluruhnya cair. Inti luar cair, tetapi inti dalam padat karena tekanan yang sangat besar.',
      'Menganggap gempa terjadi di episentrum. Sumber gempa ada di hiposentrum di dalam bumi; episentrum hanya proyeksinya di permukaan.',
      'Menganggap letusan gunung api hanya merugikan. Abu vulkanik dalam jangka panjang menyuburkan tanah dan gunung api menyimpan energi panas bumi.'
    ],
    tutorTip: 'Ingat urutan batuan dari cara terbentuknya: BEKU dari magma, SEDIMEN dari endapan, METAMORF dari "metamorfosis" batuan lain karena panas dan tekanan.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Lapisan bumi yang berwujud cair dan tersusun terutama atas besi dan nikel adalah...',
      options: ['kerak bumi', 'inti luar', 'inti dalam', 'litosfer'],
      answer: 'B',
      hint: 'Ada dua bagian inti bumi; salah satunya cair.',
      solution: '**Konsep:** Bumi tersusun atas lapisan-lapisan, yaitu kerak bumi, mantel (selubung), inti luar, dan inti dalam.\n\n**Analisis:** Inti luar bumi berwujud cair dan tersusun terutama atas besi dan nikel. Wujud cairnya memungkinkan aliran materi yang berperan dalam pembentukan medan magnet bumi. Inti dalam berwujud padat karena tekanan yang sangat tinggi meskipun suhunya sangat panas. Kerak bumi merupakan lapisan terluar yang padat dan tersusun atas batuan, sedangkan litosfer adalah lapisan kulit bumi terluar yang meliputi kerak dan bagian atas mantel, juga berwujud padat dan kaku.\n\n**Kesimpulan:** Lapisan bumi yang cair dan tersusun atas besi dan nikel adalah inti luar.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Titik di permukaan bumi yang terletak tepat di atas pusat gempa disebut...',
      options: ['hiposentrum', 'seismograf', 'episentrum', 'magnitudo'],
      answer: 'C',
      hint: '"Epi" berarti di atas.',
      solution: '**Konsep:** Gempa bumi adalah getaran bumi akibat pelepasan energi mendadak, umumnya karena pergerakan lempeng tektonik atau aktivitas gunung api. Pusat gempa di dalam bumi disebut hiposentrum, sedangkan titik di permukaan bumi tepat di atasnya disebut episentrum.\n\n**Analisis:** Titik di permukaan bumi yang terletak tepat di atas pusat gempa disebut episentrum. Kata "epi" berarti di atas atau permukaan. Getaran gempa paling kuat dirasakan di sekitar episentrum. Hiposentrum adalah pusat gempa yang berada di dalam bumi, seismograf adalah alat pencatat getaran gempa, dan magnitudo adalah ukuran kekuatan gempa.\n\n**Kesimpulan:** Titik di permukaan bumi tepat di atas pusat gempa disebut episentrum.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Batuan yang terbentuk dari magma yang membeku disebut batuan...',
      options: ['beku', 'sedimen', 'metamorf', 'fosil'],
      answer: 'A',
      hint: 'Magma yang mendingin dan mengeras.',
      solution: '**Konsep:** Berdasarkan proses pembentukannya, batuan dikelompokkan menjadi batuan beku, batuan sedimen, dan batuan metamorf.\n\n**Analisis:** Batuan beku terbentuk dari magma yang mendingin dan membeku. Jika membeku di dalam bumi disebut batuan beku dalam (intrusif), sedangkan jika membeku di permukaan bumi disebut batuan beku luar (ekstrusif). Contoh batuan beku adalah granit dan basalt. Batuan sedimen terbentuk dari endapan material yang memadat, batuan metamorf terbentuk dari batuan lain yang berubah akibat suhu dan tekanan tinggi, sedangkan fosil adalah sisa makhluk hidup yang terawetkan, bukan jenis batuan.\n\n**Kesimpulan:** Batuan yang terbentuk dari magma yang membeku disebut batuan beku.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Alat yang digunakan untuk mencatat getaran gempa bumi adalah...',
      options: ['barometer', 'termometer', 'anemometer', 'seismograf'],
      answer: 'D',
      hint: '"Seismos" berarti gempa.',
      solution: '**Konsep:** Kegempaan diukur dan dicatat menggunakan alat khusus. Seismograf adalah alat pencatat getaran gempa bumi, dan grafik hasil catatannya disebut seismogram.\n\n**Analisis:** Alat yang digunakan untuk mencatat getaran gempa bumi adalah seismograf. Prinsipnya, getaran tanah menggerakkan komponen alat sehingga tercatat dalam bentuk grafik (seismogram) yang dapat digunakan untuk menentukan waktu, kekuatan, dan lokasi gempa. Barometer digunakan untuk mengukur tekanan udara, termometer untuk mengukur suhu, dan anemometer untuk mengukur kecepatan angin, sehingga ketiganya tidak berhubungan dengan pencatatan gempa.\n\n**Kesimpulan:** Alat pencatat getaran gempa bumi adalah seismograf.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Saat terjadi gempa bumi dan kamu berada di dalam kelas, tindakan pertama yang paling tepat adalah...',
      options: [
        'berlari ke luar melalui tangga sambil berdesakan',
        'berlindung di bawah meja yang kuat sambil melindungi kepala',
        'berdiri di dekat jendela kaca',
        'menggunakan lift agar cepat turun'
      ],
      answer: 'B',
      hint: 'Prioritas pertama adalah melindungi kepala dari benda jatuh.',
      solution: '**Konsep:** Tindakan penyelamatan saat gempa bumi menekankan perlindungan diri dari benda jatuh dan reruntuhan, serta menghindari sumber bahaya seperti kaca, lift, dan kepadatan massa.\n\n**Analisis:** Saat guncangan terjadi di dalam kelas, tindakan pertama yang paling tepat adalah berlindung di bawah meja yang kuat sambil melindungi kepala dengan tangan atau benda empuk. Meja yang kuat melindungi dari benda jatuh seperti plafon atau lampu. Setelah guncangan berhenti, baru keluar dengan tertib menuju lapangan terbuka. Berlari melalui tangga sambil berdesakan berisiko terjatuh dan terinjak, berdiri dekat jendela kaca berbahaya karena kaca dapat pecah, dan menggunakan lift berbahaya karena lift dapat berhenti mendadak atau macet saat gempa.\n\n**Kesimpulan:** Tindakan pertama yang paling tepat adalah berlindung di bawah meja yang kuat sambil melindungi kepala.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Indonesia memiliki banyak gunung api dan sering mengalami gempa karena...',
      options: [
        'terletak di garis khatulistiwa',
        'memiliki banyak pulau',
        'berada di pertemuan lempeng Indo-Australia, Eurasia, dan Pasifik',
        'memiliki iklim tropis'
      ],
      answer: 'C',
      hint: 'Gempa dan gunung api banyak terjadi di batas lempeng.',
      solution: '**Konsep:** Gempa bumi dan aktivitas gunung api banyak terjadi pada batas pertemuan lempeng tektonik karena pergerakan dan tumbukan lempeng menghasilkan pelepasan energi serta pembentukan magma.\n\n**Analisis:** Indonesia terletak di pertemuan tiga lempeng besar, yaitu lempeng Indo-Australia, lempeng Eurasia, dan lempeng Pasifik. Lempeng-lempeng tersebut terus bergerak saling mendekat, bertumbukan, dan menunjam sehingga sering menimbulkan gempa tektonik dan membentuk jalur gunung api (cincin api Pasifik). Letak di garis khatulistiwa, banyaknya pulau, dan iklim tropis memengaruhi iklim dan geografi Indonesia, tetapi bukan penyebab utama banyaknya gempa dan gunung api.\n\n**Kesimpulan:** Indonesia sering mengalami gempa dan memiliki banyak gunung api karena berada di pertemuan lempeng Indo-Australia, Eurasia, dan Pasifik.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Marmer terbentuk dari batu kapur yang mengalami suhu dan tekanan sangat tinggi. Marmer termasuk batuan...',
      options: ['sedimen', 'metamorf', 'beku dalam', 'beku luar'],
      answer: 'B',
      hint: 'Batuan yang berubah bentuk dari batuan lain.',
      solution: '**Konsep:** Batuan metamorf adalah batuan yang terbentuk dari batuan lain (beku, sedimen, atau metamorf) yang mengalami perubahan akibat suhu yang sangat tinggi, tekanan besar, atau keduanya.\n\n**Analisis:** Marmer terbentuk dari batu kapur (batuan sedimen) yang mengalami suhu dan tekanan sangat tinggi sehingga struktur dan mineralnya berubah. Karena terbentuk melalui perubahan bentuk batuan asal, marmer termasuk batuan metamorf. Contoh batuan metamorf lain adalah batu tulis dari batu lempung dan kuarsit dari batu pasir. Batuan sedimen terbentuk dari endapan yang memadat, sedangkan batuan beku dalam dan beku luar terbentuk dari magma yang membeku.\n\n**Kesimpulan:** Marmer termasuk batuan metamorf.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Akar pohon yang tumbuh di celah batu lama-kelamaan membuat batu itu retak dan pecah. Peristiwa ini termasuk pelapukan...',
      options: ['kimia', 'fisika', 'biologi', 'erosi'],
      answer: 'C',
      hint: 'Pelapukan yang disebabkan makhluk hidup.',
      solution: '**Konsep:** Pelapukan adalah proses penghancuran batuan atau bahan lain di permukaan bumi. Berdasarkan penyebabnya, pelapukan dibedakan menjadi pelapukan fisika, kimia, dan biologi. Erosi adalah pengangkutan partikel tanah atau batuan oleh air, angin, atau es.\n\n**Analisis:** Akar pohon yang tumbuh di celah batuan menerobos dan mengembangkan celah tersebut. Tekanan dari akar yang membesar lama-kelamaan membuat batuan retak dan pecah. Karena proses penghancuran ini disebabkan oleh aktivitas makhluk hidup, yaitu tumbuhan, peristiwa tersebut termasuk pelapukan biologi. Pelapukan fisika disebabkan perubahan suhu atau pembekuan air, pelapukan kimia melibatkan reaksi kimia, dan erosi merupakan perpindahan material, bukan penghancuran di tempat.\n\n**Kesimpulan:** Retaknya batu karena akar pohon termasuk pelapukan biologi.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Batas lempeng tempat dua lempeng saling bertumbukan dan dapat membentuk palung laut serta pegunungan disebut batas...',
      options: ['konvergen', 'divergen', 'transform', 'paralel'],
      answer: 'A',
      hint: 'Batas lempeng ini terjadi ketika dua lempeng tektonik bergerak saling mendekati hingga bertumbukan.',
      solution: '**Konsep:** Batas lempeng tektonik dibedakan menjadi batas konvergen (lempeng saling mendekat dan bertumbukan), divergen (lempeng saling menjauh), dan transform (lempeng bergeser sejajar berlawanan arah).\n\n**Analisis:** Pada batas konvergen, dua lempeng bergerak saling mendekati lalu bertumbukan. Jika salah satunya lempeng samudra, lempeng tersebut dapat menunjam ke bawah lempeng lain membentuk palung laut (trench), dan tumbukan dapat mengangkat batuan membentuk pegunungan serta jalur gunung api. Pada batas divergen, lempeng saling menjauh dan magma naik membentuk punggungan tengah samudra. Pada batas transform, lempeng bergeser mendatar sehingga sering menimbulkan gempa tanpa pembentukan palung atau gunung api.\n\n**Kesimpulan:** Batas lempeng tempat dua lempeng saling bertumbukan disebut batas konvergen.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Terasering pada lahan pertanian di lereng bukit bertujuan untuk...',
      options: ['mempercepat aliran air hujan', 'mencegah erosi tanah', 'mempermudah pelapukan batuan', 'menambah kemiringan lereng'],
      answer: 'B',
      hint: 'Bentuk bertingkat memperlambat aliran air.',
      solution: '**Konsep:** Erosi adalah pengangkutan partikel tanah oleh air, angin, atau gaya lain. Erosi dapat dicegah dengan mengurangi kecepatan aliran air di permukaan dan memperkuat struktur tanah.\n\n**Analisis:** Terasering membuat lahan lereng menjadi bertingkat-tingkat seperti tangga. Bentuk bertingkat ini memperlambat aliran air hujan di permukaan sehingga air lebih banyak meresap ke dalam tanah dan daya kikisnya berkurang. Akibatnya tanah di lereng tidak mudah tererosi dan kesuburan lahan tetap terjaga. Terasering tidak mempercepat aliran air, tidak mempercepat pelapukan batuan, dan tidak menambah kemiringan lereng.\n\n**Kesimpulan:** Terasering pada lahan pertanian di lereng bukit bertujuan untuk mencegah erosi tanah.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Setelah gempa kuat di pantai, air laut tiba-tiba surut jauh. Tindakan yang paling tepat dan alasannya adalah...',
      options: [
        'mengumpulkan ikan di pantai karena air sedang surut',
        'menunggu informasi di pantai karena surut tidak berbahaya',
        'segera mengungsi ke tempat tinggi karena surut mendadak adalah tanda tsunami akan datang',
        'berenang ke tengah laut agar terhindar dari gempa susulan'
      ],
      answer: 'C',
      hint: 'Tsunami sering didahului surutnya air laut.',
      solution: '**Konsep:** Tsunami adalah gelombang laut besar yang dipicu gangguan di dasar laut, seperti gempa bumi kuat, letusan gunung api, atau longsoran bawah laut. Salah satu tanda alam tsunami adalah surutnya air laut secara mendadak setelah gempa kuat di dekat pantai.\n\n**Analisis:** Surut air laut yang tiba-tiba jauh setelah gempa kuat menunjukkan bahwa dasar laut mengalami perubahan dan gelombang tsunami sedang bergerak menuju pantai. Gelombang besar dapat datang dalam hitungan menit, sehingga tindakan paling tepat adalah segera mengungsi ke tempat yang tinggi atau jauh dari pantai tanpa menunggu. Mengumpulkan ikan di pantai, menunggu di pantai, atau berenang ke tengah laut sangat berbahaya karena gelombang tsunami dapat menyapu pantai dan wilayah rendah dengan kecepatan tinggi.\n\n**Kesimpulan:** Tindakan yang tepat adalah segera mengungsi ke tempat tinggi karena surut mendadak merupakan tanda tsunami akan datang.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Lempeng tektonik dapat bergerak perlahan di atas lapisan di bawahnya. Penjelasan yang paling tepat adalah...',
      options: [
        'lempeng terapung di atas inti luar yang cair',
        'astenosfer bersifat plastis dan arus konveksi di mantel menggerakkan lempeng',
        'lempeng didorong angin dan arus laut',
        'gravitasi bulan menarik lempeng'
      ],
      answer: 'B',
      hint: 'Lempeng berada di atas astenosfer, bukan di atas inti.',
      solution: '**Konsep:** Lempeng tektonik adalah bagian litosfer yang bersifat kaku dan berada di atas astenosfer, yaitu lapisan mantel atas yang bersifat plastis. Pergerakan lempeng digerakkan oleh arus konveksi di dalam mantel.\n\n**Analisis:** Lempeng litosfer tidak terapung di atas inti luar yang cair, melainkan berada di atas astenosfer, lapisan mantel atas yang bersifat plastis dan dapat mengalir sangat lambat. Panas dari dalam bumi menimbulkan arus konveksi batuan di mantel; aliran konveksi ini mendorong dan menyeret lempeng tektonik bergerak beberapa sentimeter per tahun. Angin dan arus laut tidak mampu menggerakkan lempeng, dan gravitasi bulan hanya berperan pada pasang surut air laut.\n\n**Kesimpulan:** Lempeng bergerak karena astenosfer bersifat plastis dan arus konveksi di mantel menggerakkannya.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Seorang siswa menemukan batuan berlapis-lapis yang di dalamnya terdapat cetakan cangkang kerang. Batuan tersebut paling mungkin adalah batuan...',
      options: ['beku dalam', 'beku luar', 'metamorf', 'sedimen'],
      answer: 'D',
      hint: 'Fosil ikut terkubur dalam endapan yang memadat.',
      solution: '**Konsep:** Batuan sedimen terbentuk dari endapan material oleh air, angin, atau es yang lama-kelamaan memadat dan mengeras. Ciri khas batuan sedimen adalah berlapis-lapis dan dapat mengandung fosil.\n\n**Analisis:** Batuan yang ditemukan siswa berlapis-lapis dan mengandung cetakan cangkang kerang. Struktur berlapis dan adanya fosil (sisa atau cetakan makhluk hidup) merupakan ciri khas batuan sedimen, karena sisa makhluk hidup dapat terkubur dalam endapan yang memadat tanpa mengalami suhu sangat tinggi. Batuan beku dalam dan beku luar terbentuk dari magma yang membeku pada suhu tinggi sehingga fosil tidak terbentuk; batuan metamorf juga terbentuk pada suhu dan tekanan tinggi yang merusak fosil.\n\n**Kesimpulan:** Batuan tersebut paling mungkin adalah batuan sedimen.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Daerah di sekitar gunung api aktif seperti lereng Merapi umumnya sangat subur. Hal ini disebabkan...',
      options: [
        'abu vulkanik kaya mineral yang lama-kelamaan melapuk menjadi tanah subur',
        'suhu di sekitar gunung api selalu dingin',
        'gunung api tidak pernah meletus',
        'tanah di sekitarnya tidak pernah terkena hujan'
      ],
      answer: 'A',
      hint: 'Pikirkan dampak jangka panjang dari letusan.',
      solution: '**Konsep:** Letusan gunung api mengeluarkan material vulkanik, seperti abu, lava, dan batuan. Dalam jangka panjang, material vulkanik yang melapuk menyediakan unsur hara bagi tanah.\n\n**Analisis:** Abu vulkanik mengandung banyak mineral penting bagi tanaman, antara lain kalium, fosfor, kalsium, magnesium, dan unsur hara lainnya. Setelah mengalami pelapukan oleh air, angin, dan suhu selama bertahun-tahun, abu dan material vulkanik berubah menjadi tanah yang gembur dan sangat subur, terutama di lereng gunung api aktif seperti Merapi. Kondisi ini dimanfaatkan petani untuk pertanian. Suhu dingin, anggapan gunung api tidak pernah meletus, atau tanah yang tidak pernah terkena hujan tidak menjelaskan kesuburan tanah vulkanik.\n\n**Kesimpulan:** Tanah di sekitar gunung api aktif sangat subur karena abu vulkanik kaya mineral yang lama-kelamaan melapuk menjadi tanah subur.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Gua-gua kapur dan stalaktit terbentuk karena air hujan yang sedikit asam (mengandung karbon dioksida) melarutkan batu kapur. Proses ini termasuk...',
      options: ['pelapukan fisika', 'pelapukan biologi', 'pelapukan kimia', 'erosi oleh angin'],
      answer: 'C',
      hint: 'Ada reaksi antara air asam dan batu kapur.',
      solution: '**Konsep:** Pelapukan kimia adalah proses penghancuran batuan yang melibatkan reaksi kimia antara batuan dengan zat-zat di sekitarnya, seperti air, oksigen, atau asam. Pelapukan fisika hanya memecah batuan tanpa mengubah susunan kimianya, sedangkan pelapukan biologi disebabkan aktivitas makhluk hidup.\n\n**Analisis:** Air hujan yang mengandung karbon dioksida bersifat sedikit asam. Air asam ini bereaksi dengan batu kapur (kalsium karbonat) sehingga batu kapur larut membentuk senyawa kalsium bikarbonat yang larut dalam air. Reaksi tersebut dapat ditulis:\n$$\\mathrm{CaCO_3 + CO_2 + H_2O \\rightarrow Ca(HCO_3)_2}$$\nKarena penghancuran batu kapur terjadi melalui reaksi kimia, proses terbentuknya gua kapur dan stalaktit termasuk pelapukan kimia. Erosi oleh angin dan pelapukan fisika tidak melibatkan reaksi kimia semacam ini, sedangkan pelapukan biologi melibatkan aktivitas organisme.\n\n**Kesimpulan:** Proses terbentuknya gua kapur dan stalaktit termasuk pelapukan kimia.\n\nJawaban: **C**.'
    })
  ]
});
