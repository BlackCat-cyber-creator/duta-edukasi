import { bab, dasar, sedang, tantangan } from '../author.js';

export default bab({
  grade: 10,
  number: 1,
  slug: 'keanekaragaman-hayati-dan-klasifikasi',
  title: 'Keanekaragaman Hayati dan Klasifikasi Makhluk Hidup',
  element: 'Pemahaman Biologi: tingkat keanekaragaman gen-jenis-ekosistem, tata nama binomial, kladogram, dan upaya pelestarian',
  summary: {
    overview: 'Keanekaragaman hayati (biodiversitas) adalah keragaman makhluk hidup pada tingkat gen, jenis, dan ekosistem. Bab ini membahas mengapa Indonesia disebut negara megabiodiversitas, cara ilmuwan mengelompokkan makhluk hidup dalam hierarki takson dan tiga domain, aturan tata nama binomial Linnaeus, pembacaan kunci determinasi serta kladogram berdasarkan ciri turunan bersama, hingga indeks kuantitatif keanekaragaman dan upaya pelestarian in situ maupun ex situ.',
    coreConcepts: [
      'Tiga Tingkat Keanekaragaman Hayati: Keanekaragaman gen adalah variasi sifat dalam satu spesies (varietas padi, warna bunga mawar). Keanekaragaman jenis adalah perbedaan antarspesies dalam satu komunitas (harimau, macan tutul, singa). Keanekaragaman ekosistem adalah ragam habitat, komunitas, dan proses ekologi (hutan hujan, mangrove, terumbu karang, savana).',
      'Megabiodiversitas Indonesia: Letak tropis, ribuan pulau, rentang iklim, serta pertemuan paparan Sunda dan Sahul menjadikan Indonesia kaya spesies dan endemisme. Wilayah fauna Asiatik, peralihan (Wallacea), dan Australis dipisahkan oleh Garis Wallace dan Garis Weber, sehingga flora-fauna tiap wilayah berbeda khas.',
      'Hierarki Takson dan Tiga Domain: Linnaeus menyusun takson bertingkat: Domain, Kingdom, Filum, Kelas, Ordo, Famili, Genus, Spesies. Takson makin ke bawah makin sempit dan makin mirip. Sistem tiga domain (Woese) membagi kehidupan menjadi Bacteria, Archaea, dan Eukarya berdasarkan struktur sel serta rRNA; dinding sel Bacteria memuat peptidoglikan sedangkan Archaea tidak.',
      'Tata Nama Binomial: Nama ilmiah terdiri atas dua kata Latin: nama genus (huruf awal kapital) dan epitet spesies (huruf kecil semua), dicetak miring atau digarisbawahi terpisah, misalnya Panthera tigris. Subspesies ditambah kata ketiga (trinomial), misalnya Panthera tigris sumatrae untuk harimau Sumatra.',
      'Kunci Determinasi dan Kladogram: Kunci determinasi dikotom berisi pasangan pernyataan berlawanan yang mengarahkan identifikasi sampai ke nama takson. Kladogram adalah diagram percabangan hubungan kekerabatan berdasarkan sinapomorfi (ciri turunan bersama); dua takson yang berbagi percabangan paling baru berkerabat paling dekat.',
      'Ancaman dan Pelestarian: Ancaman utama adalah hilangnya habitat, eksploitasi berlebih, spesies invasif, pencemaran, dan perubahan iklim. Pelestarian in situ dilakukan di habitat asli (taman nasional, cagar alam, suaka margasatwa), sedangkan ex situ di luar habitat asli (kebun binatang, kebun raya, bank gen, penangkaran). Status IUCN meliputi LC, NT, VU, EN, CR, EW, dan EX.'
    ],
    keyFormulas: [
      { label: 'Kelimpahan Relatif Spesies', formula: 'p_i = \\dfrac{n_i}{N} \\qquad \\text{Kerapatan} = \\dfrac{\\text{jumlah individu}}{\\text{luas area}}' },
      { label: 'Indeks Keanekaragaman Simpson', formula: 'D = 1 - \\sum_{i=1}^{S} \\left(\\dfrac{n_i}{N}\\right)^2' },
      { label: 'Indeks Shannon-Wiener', formula: "H' = -\\sum_{i=1}^{S} p_i \\ln p_i" },
      { label: 'Hierarki Takson Linnaeus', formula: '\\text{Domain} \\to \\text{Kingdom} \\to \\text{Filum} \\to \\text{Kelas} \\to \\text{Ordo} \\to \\text{Famili} \\to \\text{Genus} \\to \\text{Spesies}' }
    ],
    workedExamples: [
      {
        title: 'Membandingkan keanekaragaman dua komunitas dengan indeks Simpson',
        problem: 'Komunitas A berisi 4 spesies masing-masing 25 individu. Komunitas B berisi 4 spesies dengan jumlah 70, 10, 10, dan 10 individu. Komunitas manakah yang lebih beragam?',
        solution: 'Total individu keduanya N = 100. Komunitas A: Σp² = 4 × (0,25)² = 0,25 sehingga D = 1 − 0,25 = 0,75. Komunitas B: Σp² = (0,70)² + 3 × (0,10)² = 0,49 + 0,03 = 0,52 sehingga D = 1 − 0,52 = 0,48. Kekayaan spesies sama (4), tetapi kemerataan A lebih tinggi sehingga komunitas A lebih beragam (D lebih besar).'
      },
      {
        title: 'Menulis dan menafsirkan nama ilmiah',
        problem: 'Tulis nama ilmiah harimau Sumatra, dan jelaskan arti setiap katanya jika nama lengkapnya adalah Panthera tigris sumatrae.',
        solution: 'Panthera adalah genus (huruf awal kapital), tigris adalah epitet spesies (huruf kecil), dan sumatrae adalah epitet subspesies. Seluruh nama dicetak miring. Karena ada tiga kata, penamaannya trinomial. Harimau Sumatra dan harimau Benggala sama-sama spesies Panthera tigris tetapi subspesiesnya berbeda.'
      },
      {
        title: 'Menentukan kerabat terdekat dari kladogram ciri',
        problem: 'Lamprey (tanpa rahang), hiu (berahang), katak (berahang, bertungkai), kadal (berahang, bertungkai, beramnion), kucing (berahang, bertungkai, beramnion, berambut). Siapa kerabat terdekat kucing?',
        solution: 'Kucing berbagi ciri turunan bersama (sinapomorfi) berupa amnion hanya dengan kadal, sedangkan katak, hiu, dan lamprey tidak memiliki amnion. Percabangan yang memisahkan kucing dan kadal paling baru, sehingga kerabat terdekat kucing adalah kadal.'
      }
    ],
    misconceptions: [
      'Mengira keanekaragaman gen sama dengan keanekaragaman jenis. Keanekaragaman gen terjadi di dalam satu spesies yang sama (misal berbagai varietas mangga), bukan antarspesies.',
      'Menganggap spesies selalu berbeda genus jika namanya berbeda. Dua spesies dapat satu genus (Panthera tigris dan Panthera leo), yang berbeda hanya epitet spesiesnya.',
      'Membaca kladogram seolah organisme di ujung kanan paling maju. Posisi ujung hanya urutan penulisan; yang menentukan kekerabatan adalah titik percabangan bersama.',
      'Mengira pelestarian ex situ lebih baik daripada in situ. In situ menjaga seluruh ekosistem dan proses evolusi, sedangkan ex situ umumnya menjadi pelengkap penyelamatan spesies yang terancam.'
    ],
    tutorTip: 'Untuk soal indeks keanekaragaman, hitung dahulu proporsi p = n/N tiap spesies, kuadratkan lalu jumlahkan. Dua komunitas dengan jumlah spesies sama lebih beragam bila kemerataannya lebih tinggi. Untuk kladogram, cari ciri yang dimiliki bersama oleh sebagian kecil takson: takson yang berbagi ciri paling spesifik adalah saudara terdekat.'
  },
  questions: [
    dasar(
      'Berbagai varietas padi seperti Rojolele, Pandanwangi, dan IR64 menunjukkan keanekaragaman hayati tingkat...',
      ['ekosistem', 'gen', 'jenis', 'bioma'],
      'B',
      'Perhatikan bahwa semua varietas tersebut masih satu spesies, yaitu padi.',
      '**Konsep:** Keanekaragaman hayati mencakup tingkat gen, jenis (spesies), dan ekosistem. Keanekaragaman tingkat gen adalah variasi susunan gen di dalam satu spesies yang menghasilkan sifat berbeda antarindividu.\n\n**Analisis:** Rojolele, Pandanwangi, dan IR64 seluruhnya adalah padi dengan nama ilmiah Oryza sativa, sehingga masih termasuk satu spesies. Perbedaan rasa, aroma, umur panen, dan ketahanan terhadap hama muncul karena perbedaan kombinasi alel di dalam spesies yang sama. Keanekaragaman tingkat jenis membandingkan spesies yang berbeda, sedangkan tingkat ekosistem membandingkan komunitas beserta lingkungan abiotiknya.\n\n**Kesimpulan:** Varietas-varietas padi tersebut merupakan contoh keanekaragaman hayati tingkat gen.'
    ),
    dasar(
      'Penulisan nama ilmiah harimau (dicetak miring) yang sesuai kaidah tata nama binomial adalah...',
      ['Panthera tigris', 'panthera tigris', 'Panthera Tigris', 'panthera Tigris'],
      'A',
      'Ingat aturan huruf awal: genus kapital, epitet spesies huruf kecil.',
      '**Konsep:** Tata nama binomial Linnaeus memberi setiap spesies dua kata: nama genus dan epitet spesies. Nama genus diawali huruf kapital, epitet spesies ditulis seluruhnya dengan huruf kecil, dan seluruh nama dicetak miring atau digarisbawahi.\n\n**Analisis:** Pada penulisan Panthera tigris, kata pertama Panthera adalah genus sehingga huruf awalnya kapital, sedangkan tigris adalah epitet spesies sehingga seluruhnya huruf kecil. Penulisan panthera tigris salah karena genus tidak kapital; Panthera Tigris salah karena epitet spesies diawali kapital; panthera Tigris salah pada keduanya.\n\n**Kesimpulan:** Penulisan nama ilmiah harimau yang sesuai kaidah binomial adalah Panthera tigris.'
    ),
    dasar(
      'Urutan takson dari yang paling luas hingga paling sempit yang benar adalah...',
      ['Spesies - Genus - Famili - Ordo - Kelas', 'Kingdom - Kelas - Filum - Ordo - Famili', 'Filum - Kingdom - Kelas - Famili - Ordo', 'Kingdom - Filum - Kelas - Ordo - Famili'],
      'D',
      'Hafalkan urutan: Kingdom, Filum, Kelas, Ordo, Famili, Genus, Spesies.',
      '**Konsep:** Dalam taksonomi Linnaeus, takson disusun hierarkis dari yang paling luas cakupannya hingga paling sempit: Kingdom, Filum (untuk hewan) atau Divisi (untuk tumbuhan), Kelas, Ordo, Famili, Genus, dan Spesies.\n\n**Analisis:** Urutan yang benar dari luas ke sempit adalah Kingdom - Filum - Kelas - Ordo - Famili. Pilihan yang menempatkan spesies di awal terbalik karena spesies adalah takson tersempit. Pilihan yang menukar letak Filum, Kelas, atau Ordo melanggar urutan hierarki tersebut.\n\n**Kesimpulan:** Urutan takson dari paling luas hingga paling sempit yang benar adalah Kingdom - Filum - Kelas - Ordo - Famili.'
    ),
    dasar(
      'Indonesia dikenal sebagai negara megabiodiversitas terutama karena...',
      ['memiliki wilayah daratan terluas di dunia', 'seluruh wilayahnya beriklim kutub yang stabil', 'letaknya di wilayah tropis berbentuk kepulauan dengan beragam ekosistem sehingga banyak spesies endemik', 'tidak memiliki pemisah wilayah fauna sehingga persebarannya seragam'],
      'C',
      'Kaitkan iklim tropis, ribuan pulau, dan keberadaan Garis Wallace-Weber.',
      '**Konsep:** Indonesia dikenal sebagai negara megabiodiversitas karena memiliki jumlah spesies yang sangat tinggi, banyak di antaranya endemik. Faktor utamanya adalah letak di daerah tropis, bentuk wilayah kepulauan, dan keragaman ekosistem.\n\n**Analisis:** Iklim tropis dengan kelembapan dan sinar matahari melimpah mendukung produktivitas tinggi, sementara ribuan pulau memisahkan populasi sehingga mendorong terjadinya spesiasi. Berbagai ekosistem seperti hutan hujan, mangrove, dan terumbu karang menampung spesies dengan relung berbeda. Sebaliknya, Indonesia bukan negara terluas, tidak beriklim kutub, dan persebaran faunanya tidak seragam karena dipisahkan Garis Wallace dan Garis Weber.\n\n**Kesimpulan:** Alasan Indonesia menjadi megabiodiversitas adalah letak tropis, bentuk kepulauan, dan beragam ekosistem yang mendukung banyak spesies endemik.'
    ),
    dasar(
      'Perangkat identifikasi berisi pasangan pernyataan yang saling berlawanan (1a-1b, 2a-2b, dan seterusnya) disebut...',
      ['kunci determinasi dikotom', 'kladogram', 'piramida ekologi', 'herbarium'],
      'A',
      'Kata dikotom berarti bercabang dua.',
      '**Konsep:** Kunci determinasi adalah panduan identifikasi takson yang disusun bertahap. Kunci determinasi dikotom berisi pasangan pernyataan yang saling berlawanan, misalnya 1a dan 1b, sehingga pengguna memilih salah satu yang sesuai dengan ciri organisme yang diamati.\n\n**Analisis:** Setiap pilihan mengarahkan pengguna ke pasangan pernyataan berikutnya atau langsung ke nama takson, sehingga proses identifikasi berlangsung bercabang dua. Kladogram adalah diagram kekerabatan evolusi, piramida ekologi menggambarkan jumlah, biomassa, atau energi antartingkat trofik, dan herbarium adalah koleksi spesimen tumbuhan kering beserta data koleksinya.\n\n**Kesimpulan:** Perangkat identifikasi berisi pasangan pernyataan berlawanan tersebut disebut kunci determinasi dikotom.'
    ),
    sedang(
      'Suatu hutan memuat tiga spesies pohon dengan jumlah 50, 30, dan 20 individu. Indeks keanekaragaman Simpson (D = 1 - Σp²) hutan tersebut adalah...',
      ['0,38', '0,50', '0,62', '0,80'],
      'C',
      'Hitung p tiap spesies (0,5; 0,3; 0,2), kuadratkan, jumlahkan, lalu kurangkan dari 1.',
      '**Diketahui:** Jumlah individu tiga spesies pohon: 50, 30, dan 20 individu; total individu = 50 + 30 + 20 = 100. Indeks keanekaragaman Simpson dirumuskan $D = 1 - \\sum p_i^2$, dengan $p_i$ adalah proporsi individu spesies ke-$i$.\n\n**Ditanya:** Nilai indeks keanekaragaman Simpson hutan tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung proporsi masing-masing spesies:\n$$p_1 = \\frac{50}{100} = 0{,}5; \\quad p_2 = \\frac{30}{100} = 0{,}3; \\quad p_3 = \\frac{20}{100} = 0{,}2$$\n2. Kuadratkan setiap proporsi lalu jumlahkan:\n$$\\sum p_i^2 = (0{,}5)^2 + (0{,}3)^2 + (0{,}2)^2 = 0{,}25 + 0{,}09 + 0{,}04 = 0{,}38$$\n3. Kurangkan dari 1:\n$$D = 1 - 0{,}38 = 0{,}62$$\n\n**Kesimpulan:** Indeks keanekaragaman Simpson hutan tersebut adalah $0{,}62$, yang menunjukkan keanekaragaman sedang.'
    ),
    sedang(
      'Pernyataan yang benar mengenai pembagian kehidupan menjadi tiga domain adalah...',
      ['Archaea dan Eukarya sama-sama berdinding sel peptidoglikan', 'dinding sel Bacteria mengandung peptidoglikan sedangkan dinding sel Archaea tidak', 'Bacteria memiliki inti sel sejati berselaput', 'Eukarya merupakan organisme prokariotik uniseluler'],
      'B',
      'Bandingkan komposisi dinding sel dan ada tidaknya membran inti.',
      '**Konsep:** Sistem tiga domain membagi kehidupan menjadi Bacteria, Archaea, dan Eukarya. Bacteria dan Archaea bersifat prokariotik (belum memiliki membran inti), sedangkan Eukarya memiliki inti sel sejati.\n\n**Analisis:** Dinding sel Bacteria mengandung peptidoglikan sebagai penyusun utama, sedangkan dinding sel Archaea tersusun atas protein, glikoprotein, atau polisakarida tanpa peptidoglikan. Archaea dan Bacteria sama-sama prokariotik, jadi pernyataan bahwa Archaea dan Eukarya sama-sama berpeptidoglikan salah. Bacteria tidak memiliki inti sejati, dan Eukarya adalah organisme eukariotik yang dapat uniseluler maupun multiseluler, sehingga pernyataan tentang Bacteria berinti sejati dan Eukarya prokariotik juga salah.\n\n**Kesimpulan:** Pernyataan yang benar adalah dinding sel Bacteria mengandung peptidoglikan, sedangkan dinding sel Archaea tidak.'
    ),
    sedang(
      'Lamprey (tanpa rahang), hiu (berahang), katak (berahang, bertungkai), kadal (berahang, bertungkai, beramnion), dan kucing (berahang, bertungkai, beramnion, berambut). Berdasarkan ciri turunan bersama, kerabat terdekat kucing di antara kelompok tersebut adalah...',
      ['lamprey', 'hiu', 'katak', 'kadal'],
      'D',
      'Cari ciri yang dimiliki kucing bersama hanya satu kelompok lain.',
      '**Konsep:** Kekerabatan filogenetik ditentukan oleh ciri turunan bersama (sinapomorfi) yang paling baru. Semakin banyak ciri turunan bersama yang dimiliki dua takson, semakin dekat hubungan kekerabatannya.\n\n**Analisis:** Kucing dan kadal sama-sama memiliki rahang, tungkai, dan amnion. Amnion merupakan ciri baru yang tidak dimiliki katak, hiu, maupun lamprey, sehingga kucing dan kadal berbagi sinapomorfi paling baru. Kucing juga berambut, namun rambut hanya dimiliki kucing pada daftar tersebut sehingga tidak dapat dipakai untuk menentukan kerabat terdekat di antara pilihan. Katak hanya berbagi ciri bertungkai, hiu berbagi ciri berahang, dan lamprey tak berahang sehingga kekerabatannya lebih jauh.\n\n**Kesimpulan:** Kerabat terdekat kucing di antara kelompok tersebut adalah kadal.'
    ),
    sedang(
      'Contoh upaya pelestarian secara in situ adalah...',
      ['penetapan Taman Nasional Ujung Kulon untuk melindungi badak Jawa di habitat aslinya', 'penangkaran harimau di kebun binatang kota', 'penyimpanan benih tanaman langka dalam bank gen', 'pemeliharaan anggrek langka di kebun raya'],
      'A',
      'In situ berarti di tempat asli (habitat alami).',
      '**Konsep:** Pelestarian in situ adalah upaya konservasi yang dilakukan di habitat asli spesies, misalnya melalui penetapan taman nasional, cagar alam, dan suaka margasatwa. Pelestarian ex situ dilakukan di luar habitat asli, misalnya kebun binatang, kebun raya, dan bank gen.\n\n**Analisis:** Penetapan Taman Nasional Ujung Kulon bertujuan melindungi badak Jawa beserta ekosistem tempat hidupnya, sehingga badak tetap hidup di habitat alaminya dan tergolong pelestarian in situ. Penangkaran harimau di kebun binatang, penyimpanan benih di bank gen, dan pemeliharaan anggrek di kebun raya semuanya dilakukan di luar habitat asli sehingga termasuk pelestarian ex situ.\n\n**Kesimpulan:** Contoh pelestarian secara in situ adalah penetapan Taman Nasional Ujung Kulon untuk melindungi badak Jawa.'
    ),
    sedang(
      'Badak Jawa tercatat berstatus Critically Endangered (CR) pada Daftar Merah IUCN. Arti status tersebut adalah...',
      ['spesies telah punah di alam liar', 'spesies berisiko rendah dan populasinya melimpah', 'spesies menghadapi risiko kepunahan yang sangat tinggi di alam liar', 'spesies belum dievaluasi statusnya'],
      'C',
      'CR berada satu tingkat di bawah EW (punah di alam).',
      '**Konsep:** Daftar Merah IUCN memakai kategori risiko kepunahan, antara lain LC (Least Concern), NT (Near Threatened), VU (Vulnerable), EN (Endangered), CR (Critically Endangered), EW (Extinct in the Wild), dan EX (Extinct).\n\n**Analisis:** Status Critically Endangered (CR) berarti suatu spesies menghadapi risiko kepunahan yang sangat tinggi di alam liar. Status EW berarti spesies telah punah di alam liar tetapi masih bertahan di penangkaran, LC berarti berisiko rendah, sedangkan NE berarti belum dievaluasi.\n\n**Kesimpulan:** Badak Jawa yang berstatus CR menghadapi risiko kepunahan sangat tinggi di alam liar.'
    ),
    tantangan(
      'Padang rumput P memuat 4 spesies masing-masing 25 individu, sedangkan padang rumput Q memuat 4 spesies dengan jumlah 85, 5, 5, dan 5 individu. Simpulan yang paling tepat adalah...',
      ['kekayaan spesies P lebih tinggi daripada Q', 'indeks Simpson Q lebih tinggi daripada P', 'keduanya identik karena jumlah individunya sama', 'kekayaan spesies keduanya sama, tetapi kemerataan P lebih tinggi sehingga keanekaragaman P lebih besar'],
      'D',
      'Bandingkan jumlah spesies dan pola sebaran individu, lalu hitung D masing-masing.',
      '**Diketahui:** Padang rumput P terdiri atas 4 spesies yang masing-masing berjumlah 25 individu. Padang rumput Q terdiri atas 4 spesies dengan jumlah 85, 5, 5, dan 5 individu. Total individu kedua padang sama, yaitu 100. Indeks Simpson $D = 1 - \\sum p_i^2$.\n\n**Ditanya:** Perbandingan kekayaan spesies, kemerataan, dan keanekaragaman P dengan Q.\n\n**Langkah Penyelesaian:**\n1. Kekayaan spesies adalah jumlah spesies, sehingga P dan Q keduanya memiliki 4 spesies (sama).\n2. Hitung indeks Simpson P. Proporsi tiap spesies $p = \\frac{25}{100} = 0{,}25$:\n$$D_P = 1 - 4(0{,}25)^2 = 1 - 4(0{,}0625) = 1 - 0{,}25 = 0{,}75$$\n3. Hitung indeks Simpson Q. Proporsi spesies: $p_1 = 0{,}85$ dan tiga spesies lain masing-masing $p = 0{,}05$:\n$$\\sum p_i^2 = (0{,}85)^2 + 3(0{,}05)^2 = 0{,}7225 + 0{,}0075 = 0{,}73$$\n$$D_Q = 1 - 0{,}73 = 0{,}27$$\n4. Bandingkan: $D_P = 0{,}75$ lebih besar daripada $D_Q = 0{,}27$. Penyebaran individu P lebih merata sehingga kemerataannya lebih tinggi.\n\n**Kesimpulan:** Kekayaan spesies P dan Q sama, tetapi kemerataan P lebih tinggi sehingga keanekaragaman P lebih besar daripada Q.'
    ),
    tantangan(
      'Macan tutul Jawa bernama ilmiah Panthera pardus melas, sedangkan macan tutul Afrika bernama ilmiah Panthera pardus pardus. Simpulan yang tepat adalah...',
      ['keduanya spesies berbeda dari genus berbeda', 'keduanya satu spesies (Panthera pardus) tetapi berbeda subspesies', 'keduanya berbeda genus tetapi satu famili', 'keduanya memiliki nama binomial yang sama persis'],
      'B',
      'Hitung jumlah kata dan bandingkan dua kata pertama.',
      '**Konsep:** Nama ilmiah spesies ditulis dalam dua kata (genus dan epitet spesies). Jika terdapat subspesies, ditambahkan kata ketiga untuk menunjukkan nama subspesies (trinomen).\n\n**Analisis:** Panthera pardus melas dan Panthera pardus pardus memiliki dua kata pertama yang sama, yaitu Panthera pardus. Genus Panthera dan spesies pardus keduanya sama, sehingga keduanya merupakan satu spesies. Perbedaannya terletak pada kata ketiga, melas dan pardus, yang menandakan subspesies berbeda. Keduanya tidak berada pada genus atau famili yang berbeda, dan namanya juga tidak sama persis.\n\n**Kesimpulan:** Kedua macan tutul tersebut adalah satu spesies (Panthera pardus) tetapi berbeda subspesies.'
    ),
    tantangan(
      'Eceng gondok yang berasal dari Amerika Selatan berkembang pesat di Rawa Pening, menutup permukaan air dan menurunkan jumlah spesies asli. Tumbuhan ini tergolong...',
      ['spesies endemik Rawa Pening', 'spesies kunci yang melestarikan komunitas', 'spesies invasif yang menekan spesies asli', 'spesies yang punah di alam'],
      'C',
      'Perhatikan asal spesies dan dampaknya pada spesies asli.',
      '**Konsep:** Spesies invasif adalah spesies asing yang masuk ke suatu ekosistem, berkembang biak cepat, dan menekan atau menggeser spesies asli. Spesies endemik hanya ditemukan secara alami di wilayah tertentu, sedangkan spesies kunci berperan besar menjaga keseimbangan komunitas.\n\n**Analisis:** Eceng gondok berasal dari Amerika Selatan, bukan dari Rawa Pening, sehingga bukan spesies endemik. Di Rawa Pening tumbuhan ini tumbuh pesat, menutupi permukaan air, menghalangi cahaya, dan menurunkan jumlah spesies asli. Dampak tersebut menunjukkan sifat invasif yang mengancam keanekaragaman hayati, bukan peran spesies kunci yang melestarikan komunitas.\n\n**Kesimpulan:** Eceng gondok di Rawa Pening tergolong spesies invasif yang menekan spesies asli.'
    ),
    tantangan(
      'Taksa W, X, Y, dan Z memiliki ciri berikut: ciri 1 dimiliki X, Y, dan Z; ciri 2 dimiliki Y dan Z; ciri 3 hanya dimiliki Z. Pernyataan yang benar adalah...',
      ['W paling dekat kekerabatannya dengan Z', 'X dan W merupakan saudara terdekat', 'Z merupakan takson paling basal', 'Y dan Z berbagi nenek moyang bersama yang paling baru, sedangkan W berkerabat paling jauh'],
      'D',
      'Susun kladogram dari ciri yang dimiliki sedikit takson ke ciri yang dimiliki banyak takson.',
      '**Konsep:** Kladogram disusun berdasarkan ciri turunan bersama. Ciri yang dimiliki oleh lebih sedikit takson menunjukkan percabangan yang lebih baru dan kekerabatan yang lebih dekat.\n\n**Analisis:** Ciri 1 dimiliki X, Y, dan Z tetapi tidak W, sehingga W memisah paling awal dan paling basal. Ciri 2 dimiliki Y dan Z tetapi tidak X, sehingga X menjadi kelompok saudara dari (Y, Z). Ciri 3 hanya dimiliki Z sebagai ciri autapomorfi, sehingga tidak menunjukkan kedekatan Z dengan W. Kladogramnya berbentuk (W, (X, (Y, Z))). Dengan demikian Y dan Z berbagi nenek moyang bersama paling baru, X berkerabat lebih jauh, dan W paling jauh.\n\n**Kesimpulan:** Pernyataan yang benar adalah Y dan Z berbagi nenek moyang bersama paling baru, sedangkan W berkerabat paling jauh.'
    ),
    tantangan(
      'Pada plot seluas 50 m² ditemukan 45 individu spesies X, 30 individu spesies Y, 15 individu spesies Z, dan 10 individu spesies W. Kerapatan dan kerapatan relatif spesies Y berturut-turut adalah...',
      ['0,3 individu/m² dan 60%', '0,6 individu/m² dan 30%', '0,9 individu/m² dan 45%', '0,6 individu/m² dan 60%'],
      'B',
      'Kerapatan = individu per luas; kerapatan relatif = kerapatan spesies dibagi kerapatan total.',
      '**Diketahui:** Luas plot $= 50\\text{ m}^2$. Jumlah individu: X $= 45$, Y $= 30$, Z $= 15$, W $= 10$. Total individu $= 45 + 30 + 15 + 10 = 100$ individu. Spesies yang ditanyakan adalah Y.\n\n**Ditanya:** Kerapatan spesies Y dan kerapatan relatif spesies Y.\n\n**Langkah Penyelesaian:**\n1. Hitung kerapatan spesies Y, yaitu jumlah individu Y dibagi luas plot:\n$$K_Y = \\frac{30}{50\\text{ m}^2} = 0{,}6\\text{ individu/m}^2$$\n2. Hitung kerapatan total seluruh individu:\n$$K_{\\text{total}} = \\frac{100}{50\\text{ m}^2} = 2\\text{ individu/m}^2$$\n3. Hitung kerapatan relatif Y, yaitu kerapatan Y dibagi kerapatan total dikalikan 100%:\n$$K_{\\text{relatif}} = \\frac{0{,}6}{2} \\times 100\\% = 30\\%$$\n\n**Kesimpulan:** Kerapatan spesies Y adalah $0{,}6\\text{ individu/m}^2$ dan kerapatan relatifnya 30%.'
    )
  ]
});
