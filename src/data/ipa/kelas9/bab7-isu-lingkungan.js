import { bab, soal } from '../author.js';

export default bab({
  grade: 9,
  number: 7,
  slug: 'isu-lingkungan',
  title: 'Isu-Isu Lingkungan',
  element: 'Makhluk hidup dan lingkungannya: upaya mencegah dan mengatasi perubahan iklim',
  summary: {
    overview: 'Sampah plastik di sungai, asap kendaraan, dan cuaca yang makin ekstrem adalah masalah lingkungan yang dekat dengan kehidupan kita. Sesuai urutan buku siswa, bab ini membahas kesehatan lingkungan (pencemaran air, udara, dan tanah serta pengelolaan sampah), pemanasan global, krisis energi, dan ketersediaan pangan, serta aksi nyata yang dapat dilakukan pelajar.',
    coreConcepts: [
      'Kesehatan Lingkungan – Pencemaran Air: Masuknya zat pencemar seperti limbah rumah tangga (deterjen), limbah industri (logam berat seperti merkuri), limbah pertanian (pupuk dan pestisida), serta sampah ke perairan. Pupuk dan deterjen yang berlebihan memicu ledakan pertumbuhan alga dan eceng gondok (eutrofikasi), sehingga oksigen di air berkurang dan ikan mati. Ciri air tercemar: berbau, berwarna, keruh, dan banyak hewan air mati.',
      'Kesehatan Lingkungan – Pencemaran Udara: Sumbernya asap kendaraan, pabrik, pembakaran sampah dan hutan. Karbon monoksida (CO) mengikat hemoglobin lebih kuat daripada oksigen sehingga dapat menyebabkan pingsan hingga kematian. Gas belerang dioksida dan nitrogen oksida bereaksi dengan air hujan membentuk hujan asam yang merusak bangunan dan tumbuhan. CFC (dari freon dan aerosol lama) merusak lapisan ozon yang melindungi bumi dari sinar ultraviolet.',
      'Kesehatan Lingkungan – Pencemaran Tanah: Disebabkan sampah plastik yang sulit terurai (ratusan tahun), limbah B3 seperti baterai, serta penggunaan pupuk kimia dan pestisida berlebihan. Akibatnya tanah kehilangan kesuburan, mikroorganisme tanah mati, dan zat beracun dapat masuk ke rantai makanan.',
      'Pengelolaan Sampah: Prinsip 3R: reduce (mengurangi, misalnya membawa tas belanja sendiri), reuse (memakai ulang, misalnya botol sebagai pot), dan recycle (mendaur ulang, misalnya kertas bekas menjadi kertas daur ulang). Sampah organik dapat diolah menjadi kompos atau biogas; sampah dipilah menjadi organik, anorganik, dan B3. Bank sampah memberi nilai ekonomi pada sampah yang sudah dipilah.',
      'Pemanasan Global dan Perubahan Iklim: Gas rumah kaca (karbon dioksida, metana, dinitrogen oksida) menahan panas di atmosfer. Penambahan gas ini dari pembakaran bahan bakar fosil, penggundulan hutan, dan peternakan membuat suhu rata-rata bumi naik. Dampaknya: es kutub mencair, permukaan laut naik, cuaca ekstrem, kekeringan, banjir, dan terancamnya terumbu karang. Upaya mitigasi (mengurangi penyebab): menghemat energi, memakai energi terbarukan, menanam pohon. Upaya adaptasi (menyesuaikan diri): membuat tanggul, menanam varietas tahan kekeringan.',
      'Krisis Energi: Sebagian besar listrik dan bahan bakar di Indonesia masih berasal dari batu bara dan minyak bumi yang tidak terbarukan. Cadangannya terus berkurang, sedangkan kebutuhan energi meningkat karena pertambahan penduduk dan industri. Akibatnya harga energi naik dan pasokan terancam. Solusinya adalah menghemat energi, meningkatkan efisiensi, dan beralih ke energi terbarukan seperti surya, angin, air, panas bumi, dan biomassa.',
      'Ketersediaan Pangan: Pertambahan penduduk, alih fungsi lahan pertanian, dan perubahan iklim (kemarau panjang, banjir, hama) mengancam ketersediaan pangan. Upaya menjaga ketahanan pangan: diversifikasi pangan (tidak hanya beras, tetapi juga jagung, sagu, umbi-umbian), varietas tanaman tahan kekeringan, irigasi hemat air, pertanian organik, memanfaatkan pekarangan, dan tidak membuang-buang makanan.',
      'Aksi Nyata Pelajar: Mematikan lampu dan alat listrik yang tidak dipakai, berjalan kaki atau bersepeda untuk jarak dekat, membawa botol minum sendiri, tidak membakar sampah, membuat lubang biopori untuk resapan air, ikut menanam pohon dan mangrove, serta mengajak keluarga dan teman. Kearifan lokal seperti sasi di Maluku dan subak di Bali juga membantu menjaga kelestarian alam.'
    ],
    keyFormulas: [
      { label: 'Prinsip 3R', formula: '\\text{Reduce} \\to \\text{Reuse} \\to \\text{Recycle}' },
      { label: 'Gas rumah kaca utama', formula: '\\text{CO}_2,\\ \\text{CH}_4,\\ \\text{N}_2\\text{O}' },
      { label: 'Penyebab hujan asam', formula: '\\text{SO}_2,\\ \\text{NO}_x + \\text{H}_2\\text{O} \\rightarrow \\text{asam}' }
    ],
    workedExamples: [
      {
        title: 'Menganalisis eutrofikasi',
        problem: 'Sebuah danau di dekat sawah dipenuhi eceng gondok dan banyak ikan mati. Apa penyebab dan solusinya?',
        solution: 'Pupuk dari sawah terbawa air ke danau sehingga eceng gondok tumbuh sangat cepat (**eutrofikasi**). Tanaman menutupi permukaan dan menghabiskan oksigen terlarut saat membusuk, sehingga ikan mati. Solusi: memakai pupuk sesuai takaran atau pupuk organik, membuat saluran penyaring, dan mengangkat eceng gondok untuk dijadikan kerajinan atau kompos.'
      },
      {
        title: 'Mitigasi atau adaptasi?',
        problem: 'Kelompokkan: (1) memasang panel surya di sekolah, (2) membangun rumah panggung di daerah rawan banjir rob, (3) menanam mangrove.',
        solution: '(1) **Mitigasi**: mengurangi emisi dari listrik fosil. (2) **Adaptasi**: menyesuaikan diri dengan naiknya muka air. (3) Keduanya: mangrove menyerap CO₂ (mitigasi) dan menahan abrasi serta gelombang (adaptasi).'
      },
      {
        title: 'Menerapkan 3R',
        problem: 'Berikan satu contoh reduce, reuse, dan recycle untuk sampah botol plastik di sekolah.',
        solution: 'Reduce: membawa botol minum isi ulang sehingga tidak membeli air kemasan. Reuse: memakai botol bekas sebagai pot tanaman. Recycle: mengumpulkan botol untuk diolah pabrik menjadi biji plastik atau serat kain.'
      }
    ],
    misconceptions: [
      'Menganggap efek rumah kaca selalu buruk. Efek rumah kaca alami menjaga bumi tetap hangat; yang berbahaya adalah penambahan gas rumah kaca berlebihan oleh manusia.',
      'Menganggap membakar sampah adalah cara aman membuang sampah. Pembakaran sampah menghasilkan asap beracun dan gas rumah kaca.',
      'Menganggap lubang ozon dan pemanasan global adalah hal yang sama. Lubang ozon disebabkan CFC dan meningkatkan sinar UV; pemanasan global disebabkan gas rumah kaca.'
    ],
    tutorTip: 'Untuk soal dampak lingkungan, telusuri rantai sebab-akibatnya: sumber pencemar → perubahan pada lingkungan → dampak pada makhluk hidup → solusi yang memutus rantai itu.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Gas yang paling banyak menyumbang efek rumah kaca dari pembakaran bahan bakar fosil adalah...',
      options: ['oksigen', 'nitrogen', 'karbon dioksida', 'hidrogen'],
      answer: 'C',
      hint: 'Gas ini juga dihasilkan saat kita bernapas.',
      solution: '**Konsep:** Efek rumah kaca terjadi karena gas-gas rumah kaca di atmosfer menahan radiasi inframerah yang dipancarkan bumi. Gas rumah kaca utama yang dihasilkan dari pembakaran bahan bakar fosil adalah karbon dioksida ($\\text{CO}_2$).\n\n**Analisis:** Pembakaran batu bara, minyak bumi, dan gas alam mengandung karbon yang bereaksi dengan oksigen menghasilkan karbon dioksida dalam jumlah besar. Oksigen dan nitrogen adalah komponen utama udara yang tidak berperan sebagai gas rumah kaca utama, sedangkan hidrogen bukan hasil utama pembakaran bahan bakar fosil. Karbon dioksida juga dihasilkan oleh pernapasan makhluk hidup.\n\n**Kesimpulan:** Gas yang paling banyak menyumbang efek rumah kaca dari pembakaran bahan bakar fosil adalah karbon dioksida.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Lapisan ozon di atmosfer berfungsi untuk...',
      options: ['menghasilkan hujan', 'menyaring sinar ultraviolet dari matahari', 'menyimpan karbon dioksida', 'mendinginkan bumi pada malam hari'],
      answer: 'B',
      hint: 'Sinar ini dapat menyebabkan kanker kulit.',
      solution: '**Konsep:** Lapisan ozon ($\\text{O}_3$) berada di stratosfer dan berfungsi menyerap sebagian besar sinar ultraviolet (UV) dari matahari sebelum mencapai permukaan bumi.\n\n**Analisis:** Sinar ultraviolet dengan intensitas tinggi dapat merusak sel dan DNA, menyebabkan kanker kulit, katarak, serta gangguan pada tumbuhan dan hewan. Lapisan ozon menyaring sinar tersebut sehingga makhluk hidup di bumi terlindungi. Lapisan ozon tidak menghasilkan hujan, tidak menyimpan karbon dioksida, dan bukan pengatur suhu malam.\n\n**Kesimpulan:** Lapisan ozon berfungsi menyaring sinar ultraviolet dari matahari.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Memakai kembali botol bekas sebagai tempat pensil termasuk prinsip...',
      options: ['reuse', 'reduce', 'recycle', 'replace'],
      answer: 'A',
      hint: 'Barang dipakai ulang tanpa diolah.',
      solution: '**Konsep:** Prinsip 3R dalam pengelolaan sampah meliputi reduce (mengurangi), reuse (memakai ulang), dan recycle (mendaur ulang). Reuse berarti memakai kembali barang bekas untuk fungsi yang sama atau fungsi lain tanpa melalui proses pengolahan.\n\n**Analisis:** Memakai kembali botol bekas sebagai tempat pensil berarti botol tersebut digunakan ulang tanpa diolah terlebih dahulu menjadi bahan baru. Tindakan ini termasuk reuse. Reduce berarti mengurangi pemakaian barang sekali pakai, recycle berarti mengolah sampah menjadi produk baru, sedangkan replace berarti mengganti barang dengan alternatif yang lebih ramah lingkungan.\n\n**Kesimpulan:** Memakai kembali botol bekas sebagai tempat pensil termasuk prinsip reuse.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Hujan asam terutama disebabkan oleh gas...',
      options: ['oksigen dan nitrogen', 'karbon dioksida dan uap air', 'CFC dan metana', 'belerang dioksida dan nitrogen oksida'],
      answer: 'D',
      hint: 'Gas-gas ini dihasilkan pabrik dan kendaraan.',
      solution: '**Konsep:** Hujan asam terjadi ketika gas-gas oksida yang bersifat asam larut dalam uap air di atmosfer membentuk asam, lalu turun bersama hujan.\n\n**Analisis:** Belerang dioksida ($\\text{SO}_2$) dan nitrogen oksida ($\\text{NO}_x$) terutama dihasilkan oleh pembakaran bahan bakar fosil di pabrik dan kendaraan bermotor. Di atmosfer, kedua gas tersebut bereaksi dengan air membentuk asam sulfat dan asam nitrat, sehingga hujan menjadi bersifat asam. Oksigen dan nitrogen bukan penyebab utama hujan asam, sedangkan karbon dioksida dan uap air dapat membentuk hujan normal yang sedikit asam, dan CFC serta metana lebih berkaitan dengan penipisan ozon dan efek rumah kaca.\n\n**Kesimpulan:** Hujan asam terutama disebabkan oleh gas belerang dioksida dan nitrogen oksida.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sampah berikut yang paling sulit terurai di tanah adalah...',
      options: ['daun kering', 'kulit buah', 'kantong plastik', 'sisa nasi'],
      answer: 'C',
      hint: 'Sampah anorganik membutuhkan waktu sangat lama untuk terurai.',
      solution: '**Konsep:** Sampah organik berasal dari sisa makhluk hidup dan dapat diuraikan oleh mikroorganisme dengan cepat, sedangkan sampah anorganik seperti plastik sangat sulit diuraikan oleh mikroorganisme.\n\n**Analisis:** Daun kering, kulit buah, dan sisa nasi merupakan sampah organik yang akan membusuk dan terurai dalam waktu relatif singkat melalui bantuan bakteri dan jamur. Sebaliknya, kantong plastik tersusun atas polimer sintetik yang tidak dapat diuraikan mikroorganisme dengan mudah sehingga memerlukan waktu sangat lama, bahkan ratusan tahun, untuk terurai di tanah.\n\n**Kesimpulan:** Sampah yang paling sulit terurai di tanah adalah kantong plastik.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Seseorang yang lama berada di dalam mobil tertutup dengan mesin menyala bisa pingsan. Gas berbahaya penyebabnya dan alasannya adalah...',
      options: [
        'karbon monoksida, karena mengikat hemoglobin lebih kuat daripada oksigen',
        'oksigen, karena kadarnya terlalu tinggi',
        'nitrogen, karena mengikat sel darah putih',
        'uap air, karena menyumbat paru-paru'
      ],
      answer: 'A',
      hint: 'Gas tidak berwarna dan tidak berbau dari pembakaran tidak sempurna.',
      solution: '**Konsep:** Karbon monoksida ($\\text{CO}$) adalah gas tidak berwarna dan tidak berbau yang dihasilkan dari pembakaran bahan bakar yang tidak sempurna. Gas ini berbahaya karena kemampuannya mengikat hemoglobin darah jauh lebih kuat daripada oksigen.\n\n**Analisis:** Di dalam mobil tertutup dengan mesin menyala, pembakaran bahan bakar menghasilkan gas CO yang terperangkap di dalam kabin. Ketika terhirup, CO berikatan dengan hemoglobin membentuk karboksihemoglobin sehingga hemoglobin tidak dapat mengangkut oksigen ke seluruh tubuh. Akibatnya jaringan tubuh kekurangan oksigen, sehingga orang tersebut dapat pingsan bahkan meninggal. Oksigen, nitrogen, dan uap air bukan gas beracun penyebab peristiwa tersebut.\n\n**Kesimpulan:** Gas berbahaya penyebabnya adalah karbon monoksida karena mengikat hemoglobin lebih kuat daripada oksigen.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Di sebuah sungai yang dekat permukiman, banyak busa deterjen dan eceng gondok tumbuh sangat lebat. Dampak yang paling mungkin terjadi pada ikan adalah...',
      options: [
        'ikan bertambah banyak karena makanan berlimpah',
        'ikan mati karena kadar oksigen terlarut di air berkurang',
        'ikan berpindah ke darat',
        'ikan tumbuh lebih besar'
      ],
      answer: 'B',
      hint: 'Pikirkan eutrofikasi.',
      solution: '**Konsep:** Eutrofikasi adalah pengayaan unsur hara, terutama fosfat dan nitrat, di perairan. Unsur hara berlebih memicu pertumbuhan tumbuhan air dan alga secara berlebihan, lalu saat mati dan membusuk mikroorganisme pengurai menghabiskan oksigen terlarut.\n\n**Analisis:** Deterjen mengandung fosfat yang menyuburkan perairan. Eceng gondok tumbuh sangat lebat menutupi permukaan sungai sehingga cahaya matahari bagi tumbuhan air di bawahnya berkurang. Ketika eceng gondok dan organisme air lain mati, bakteri pengurai menguraikan bahan organik tersebut dengan menggunakan oksigen terlarut dalam jumlah besar. Akibatnya kadar oksigen terlarut di air turun drastis sehingga ikan mati karena kekurangan oksigen.\n\n**Kesimpulan:** Dampak yang paling mungkin terjadi pada ikan adalah ikan mati karena kadar oksigen terlarut di air berkurang.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Dampak pemanasan global terhadap daerah pesisir di Indonesia adalah...',
      options: [
        'permukaan laut turun sehingga pantai makin luas',
        'jumlah ikan di laut bertambah',
        'naiknya permukaan laut sehingga terjadi banjir rob dan abrasi',
        'suhu laut menjadi lebih dingin'
      ],
      answer: 'C',
      hint: 'Es di kutub mencair.',
      solution: '**Konsep:** Pemanasan global menyebabkan suhu rata-rata bumi meningkat sehingga es di kutub mencair dan air laut memuai. Keduanya menaikkan permukaan air laut.\n\n**Analisis:** Naiknya permukaan air laut berdampak langsung pada wilayah pesisir Indonesia yang memiliki garis pantai panjang. Air laut dapat masuk ke daratan saat pasang sehingga terjadi banjir rob, serta gelombang laut mengikis pantai sehingga menimbulkan abrasi. Permukaan laut tidak turun dan pantai tidak makin luas; suhu laut justru cenderung menghangat, bukan menjadi lebih dingin.\n\n**Kesimpulan:** Dampak pemanasan global terhadap daerah pesisir Indonesia adalah naiknya permukaan laut sehingga terjadi banjir rob dan abrasi.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Kegiatan berikut yang termasuk upaya mitigasi perubahan iklim adalah...',
      options: [
        'membangun rumah panggung di daerah banjir',
        'menanam padi varietas tahan kekeringan',
        'membuat tanggul laut',
        'mengganti lampu biasa dengan lampu LED hemat energi'
      ],
      answer: 'D',
      hint: 'Mitigasi = mengurangi penyebab (emisi).',
      solution: '**Konsep:** Mitigasi perubahan iklim adalah upaya mengurangi penyebab perubahan iklim, terutama dengan menekan emisi gas rumah kaca. Adaptasi adalah upaya menyesuaikan diri untuk mengurangi dampak perubahan iklim yang sudah terjadi.\n\n**Analisis:** Mengganti lampu biasa dengan lampu LED hemat energi mengurangi pemakaian listrik, sehingga pembangkit listrik berbahan bakar fosil perlu membakar lebih sedikit bahan bakar. Berkurangnya pembakaran bahan bakar fosil menurunkan emisi gas rumah kaca, sehingga tindakan ini termasuk mitigasi. Membangun rumah panggung di daerah banjir, menanam padi varietas tahan kekeringan, dan membuat tanggul laut merupakan upaya adaptasi terhadap dampak perubahan iklim.\n\n**Kesimpulan:** Kegiatan yang termasuk upaya mitigasi perubahan iklim adalah mengganti lampu biasa dengan lampu LED hemat energi.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebagian besar listrik di Indonesia masih dihasilkan dari batu bara. Alasan utama hal ini dapat memicu krisis energi adalah...',
      options: [
        'batu bara terlalu ringan untuk dibakar',
        'batu bara hanya ada di luar negeri',
        'batu bara tidak terbarukan sehingga cadangannya terus berkurang, sedangkan kebutuhan listrik terus meningkat',
        'pembangkit listrik batu bara tidak menghasilkan panas'
      ],
      answer: 'C',
      hint: 'Bandingkan persediaan dan kebutuhan.',
      solution: '**Konsep:** Krisis energi dapat terjadi ketika kebutuhan energi terus meningkat sementara persediaan sumber energi yang digunakan terbatas dan tidak dapat diperbarui dalam waktu singkat.\n\n**Analisis:** Batu bara adalah bahan bakar fosil yang terbentuk selama jutaan tahun, sehingga termasuk sumber energi tidak terbarukan. Ketika batu bara terus digunakan untuk pembangkit listrik, cadangannya makin lama makin berkurang dan tidak dapat dipulihkan dalam waktu singkat. Sementara itu, kebutuhan listrik masyarakat terus meningkat seiring pertumbuhan penduduk dan kegiatan ekonomi. Kesenjangan antara persediaan yang menipis dan kebutuhan yang meningkat inilah yang dapat memicu krisis energi. Batu bara justru merupakan bahan bakar yang mudah dibakar dan menghasilkan panas serta banyak tersedia di dalam negeri.\n\n**Kesimpulan:** Alasan utama krisis energi adalah batu bara tidak terbarukan sehingga cadangannya terus berkurang, sedangkan kebutuhan listrik terus meningkat.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Petani menyemprot sawah dengan pestisida DDT. Beberapa tahun kemudian, kadar DDT tertinggi ditemukan pada burung elang pemakan ular, bukan pada padi atau tikus. Hal ini terjadi karena...',
      options: [
        'elang menyemprotkan DDT sendiri',
        'DDT terakumulasi dan makin pekat di setiap tingkat trofik rantai makanan',
        'DDT hanya beracun bagi elang',
        'padi dan tikus mengubah DDT menjadi zat lain'
      ],
      answer: 'B',
      hint: 'Zat yang tidak terurai dalam tubuh menumpuk dari mangsa ke pemangsa.',
      solution: '**Konsep:** Biomagnifikasi adalah peningkatan konsentrasi zat pencemar yang sulit diurai, seperti DDT, di dalam tubuh organisme pada setiap tingkat trofik rantai makanan. Zat tersebut tidak terurai dan tersimpan dalam jaringan tubuh, lalu berpindah ke pemangsa ketika mangsa dimakan.\n\n**Analisis:** DDT yang disemprotkan ke sawah masuk ke tubuh padi atau tikus dalam kadar kecil. Tikus memakan padi dalam jumlah banyak sepanjang hidupnya, sehingga DDT dari banyak padi terakumulasi di tubuh tikus. Ular yang memakan banyak tikus menumpuk DDT dalam kadar lebih tinggi, dan elang yang memakan banyak ular menumpuk DDT paling tinggi karena berada di tingkat trofik puncak. Jadi elang tidak menyemprotkan DDT sendiri, DDT tidak hanya beracun bagi elang, dan padi maupun tikus tidak mengubah DDT menjadi zat yang hilang.\n\n**Kesimpulan:** Kadar DDT tertinggi ditemukan pada elang karena DDT terakumulasi dan makin pekat di setiap tingkat trofik rantai makanan.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah sekolah menghasilkan sampah: botol plastik, kertas, sisa makanan, dan baterai bekas. Rencana pengelolaan yang paling tepat adalah...',
      options: [
        'semua sampah dibakar di belakang sekolah',
        'semua sampah dimasukkan ke satu tempat sampah',
        'sisa makanan dikompos, botol dan kertas disetor ke bank sampah, baterai dikumpulkan terpisah sebagai limbah B3',
        'baterai ditimbun di tanah dan sampah lain dibuang ke sungai'
      ],
      answer: 'C',
      hint: 'Pilah berdasarkan jenis: organik, anorganik, dan B3.',
      solution: '**Konsep:** Pengelolaan sampah yang tepat dimulai dengan pemilahan berdasarkan jenisnya, yaitu sampah organik, sampah anorganik yang dapat didaur ulang, dan sampah bahan berbahaya dan beracun (B3).\n\n**Analisis:** Sisa makanan merupakan sampah organik yang dapat diolah menjadi kompos sehingga bermanfaat bagi tanah. Botol plastik dan kertas adalah sampah anorganik yang masih bernilai dan dapat disetor ke bank sampah untuk didaur ulang. Baterai bekas termasuk limbah B3 karena mengandung logam berat berbahaya, sehingga harus dikumpulkan terpisah agar tidak mencemari tanah dan air. Membakar semua sampah menghasilkan asap dan zat beracun, mencampur semua sampah menyulitkan daur ulang, serta menimbun baterai dan membuang sampah ke sungai mencemari lingkungan.\n\n**Kesimpulan:** Rencana pengelolaan yang paling tepat adalah sisa makanan dikompos, botol dan kertas disetor ke bank sampah, serta baterai dikumpulkan terpisah sebagai limbah B3.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Data suhu rata-rata sebuah kota: tahun 1990 sebesar 26,1 °C, tahun 2010 sebesar 26,6 °C, dan tahun 2025 sebesar 27,0 °C. Kesimpulan yang paling tepat dari data ini adalah...',
      options: [
        'suhu kota cenderung naik, sesuai dengan gejala pemanasan global',
        'suhu kota turun setiap tahun',
        'suhu kota tidak berubah',
        'data membuktikan kota itu pasti akan tenggelam'
      ],
      answer: 'A',
      hint: 'Bandingkan angka dari tahun ke tahun.',
      solution: '**Diketahui:**\n- Suhu rata-rata kota tahun 1990 = 26,1 °C\n- Suhu rata-rata kota tahun 2010 = 26,6 °C\n- Suhu rata-rata kota tahun 2025 = 27,0 °C\n\n**Ditanya:** kesimpulan yang paling tepat dari data tersebut.\n\n**Langkah Penyelesaian:**\n1. Bandingkan suhu dari tahun ke tahun untuk melihat arah perubahannya. Dari 1990 ke 2010 suhu naik:\n$$26{,}6 - 26{,}1 = 0{,}5\\,^\\circ\\text{C}$$\n2. Dari 2010 ke 2025 suhu kembali naik:\n$$27{,}0 - 26{,}6 = 0{,}4\\,^\\circ\\text{C}$$\n3. Secara keseluruhan dari 1990 hingga 2025 suhu naik sebesar:\n$$27{,}0 - 26{,}1 = 0{,}9\\,^\\circ\\text{C}$$\nData menunjukkan suhu cenderung meningkat terus, tidak turun dan tidak tetap. Data ini sesuai dengan gejala pemanasan global, tetapi belum membuktikan bahwa kota pasti akan tenggelam karena perlu data lain seperti ketinggian daratan dan perubahan permukaan laut.\n\n**Kesimpulan:** Kesimpulan yang paling tepat adalah suhu kota cenderung naik, sesuai dengan gejala pemanasan global.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Kemarau yang makin panjang akibat perubahan iklim menyebabkan banyak sawah gagal panen. Kombinasi upaya yang paling tepat untuk menjaga ketersediaan pangan adalah...',
      options: [
        'membuka hutan seluas-luasnya untuk sawah baru',
        'hanya mengonsumsi beras agar petani padi untung',
        'membakar jerami di sawah agar tanah cepat kering',
        'diversifikasi pangan, menanam varietas tahan kekeringan, dan memakai irigasi hemat air'
      ],
      answer: 'D',
      hint: 'Cari upaya yang tidak menimbulkan masalah lingkungan baru.',
      solution: '**Konsep:** Menjaga ketahanan pangan di tengah perubahan iklim memerlukan upaya yang tidak menimbulkan masalah lingkungan baru, yaitu kombinasi diversifikasi pangan, penggunaan varietas tahan kekeringan, dan penghematan air irigasi.\n\n**Analisis:** Kemarau panjang membuat sawah bergantung pada ketersediaan air. Diversifikasi pangan ke jagung, sagu, dan umbi-umbian mengurangi ketergantungan pada beras, sedangkan varietas tahan kekeringan tetap dapat berproduksi saat air terbatas. Irigasi hemat air seperti tetes atau bergilir menjaga pasokan air secara efisien. Sebaliknya, membuka hutan untuk sawah baru merusak hutan dan memperparah perubahan iklim, hanya mengonsumsi beras tidak menjamin pangan tersedia saat panen gagal, dan membakar jerami menambah emisi gas rumah kaca serta mencemari udara.\n\n**Kesimpulan:** Kombinasi upaya yang paling tepat adalah diversifikasi pangan, menanam varietas tahan kekeringan, dan memakai irigasi hemat air.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Menanam mangrove di pesisir sering disebut upaya mitigasi sekaligus adaptasi perubahan iklim. Alasan yang tepat adalah...',
      options: [
        'mangrove mempercepat naiknya permukaan laut',
        'mangrove menyerap karbon dioksida (mitigasi) dan melindungi pantai dari abrasi serta gelombang (adaptasi)',
        'mangrove menghasilkan gas rumah kaca',
        'mangrove hanya berguna sebagai tempat wisata'
      ],
      answer: 'B',
      hint: 'Mitigasi mengurangi penyebab; adaptasi mengurangi dampak.',
      solution: '**Konsep:** Mitigasi perubahan iklim adalah upaya mengurangi penyebabnya, terutama emisi gas rumah kaca. Adaptasi perubahan iklim adalah upaya mengurangi dampak yang ditimbulkan, misalnya melindungi wilayah dari abrasi dan gelombang.\n\n**Analisis:** Mangrove berperan dalam mitigasi karena mampu menyerap dan menyimpan karbon dioksida dalam jumlah besar melalui fotosintesis dan penyimpanan karbon di sedimen, sehingga mengurangi konsentrasi gas rumah kaca di atmosfer. Mangrove juga berperan dalam adaptasi karena akar dan batangnya yang rapat dapat meredam gelombang laut serta menahan sedimentasi, sehingga melindungi pantai dari abrasi dan mengurangi dampak banjir rob di permukiman pesisir. Mangrove tidak mempercepat naiknya permukaan laut, tidak menghasilkan gas rumah kaca sebagai peran utamanya, dan manfaatnya jauh lebih luas daripada sekadar tempat wisata.\n\n**Kesimpulan:** Alasan yang tepat adalah mangrove menyerap karbon dioksida untuk mitigasi serta melindungi pantai dari abrasi dan gelombang untuk adaptasi.\n\nJawaban: **B**.'
    })
  ]
});
