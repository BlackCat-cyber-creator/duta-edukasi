import { bab, soal } from '../author.js';

export default bab({
  grade: 7,
  number: 5,
  slug: 'klasifikasi-makhluk-hidup',
  title: 'Karakteristik dan Klasifikasi Makhluk Hidup',
  element: 'Makhluk hidup dan lingkungannya: identifikasi dan klasifikasi makhluk hidup',
  summary: {
    overview: 'Ada jutaan jenis makhluk hidup di bumi. Agar mudah dipelajari, makhluk hidup dikelompokkan berdasarkan persamaan dan perbedaan cirinya. Bab ini membahas ciri-ciri makhluk hidup, tingkatan takson, tata nama ilmiah, kunci determinasi, dan sistem lima kingdom.',
    coreConcepts: [
      'Ciri-Ciri Makhluk Hidup: Bernapas, bergerak, peka terhadap rangsang (iritabilitas), memerlukan nutrisi, tumbuh dan berkembang, berkembang biak, mengeluarkan zat sisa (ekskresi), dan beradaptasi dengan lingkungan. Contoh: daun putri malu menutup saat disentuh menunjukkan peka rangsang.',
      'Tujuan dan Dasar Klasifikasi: Klasifikasi memudahkan mengenali dan mempelajari makhluk hidup serta mengetahui hubungan kekerabatannya. Dasar pengelompokan adalah persamaan ciri: bentuk tubuh (morfologi), struktur dalam (anatomi), cara hidup, dan cara berkembang biak.',
      'Tingkatan Takson: Urutan dari tinggi ke rendah: Kingdom (Kerajaan) – Filum (hewan) atau Divisi (tumbuhan) – Kelas – Ordo (Bangsa) – Famili (Suku) – Genus (Marga) – Spesies (Jenis). Semakin rendah takson, semakin banyak persamaan ciri, semakin sedikit jumlah anggota, dan semakin dekat kekerabatannya.',
      'Tata Nama Ilmiah (Binomial Nomenklatur): Diperkenalkan Carolus Linnaeus. Nama ilmiah terdiri atas dua kata berbahasa Latin: kata pertama genus (huruf awal kapital), kata kedua penunjuk spesies (huruf kecil semua), dicetak miring atau digarisbawahi terpisah. Contoh: *Oryza sativa* (padi), *Panthera tigris* (harimau).',
      'Kunci Determinasi: Kunci dikotom berisi pasangan pernyataan yang saling berlawanan (1a/1b, 2a/2b, ...). Kita memilih pernyataan yang sesuai dengan ciri makhluk hidup yang diamati sampai menemukan nama kelompok atau jenisnya.',
      'Sistem Lima Kingdom: Monera (sel prokariotik, tanpa membran inti, contoh bakteri), Protista (eukariotik sederhana, contoh Amoeba dan alga), Fungi (jamur, eukariotik, tidak berklorofil, dinding sel kitin), Plantae (eukariotik, berklorofil, contoh lumut, paku, tumbuhan berbiji), dan Animalia (eukariotik, multiseluler, tidak berdinding sel; vertebrata: ikan, amfibi, reptil, burung, mamalia).'
    ],
    keyFormulas: [
      { label: 'Urutan takson', formula: '\\text{Kingdom} \\to \\text{Filum/Divisi} \\to \\text{Kelas} \\to \\text{Ordo} \\to \\text{Famili} \\to \\text{Genus} \\to \\text{Spesies}' },
      { label: 'Nama ilmiah', formula: '\\textit{Genus}\\ \\textit{spesies} \\quad (\\text{contoh: } \\textit{Oryza sativa})' }
    ],
    workedExamples: [
      {
        title: 'Membaca hubungan kekerabatan',
        problem: 'Kucing (*Felis catus*), harimau (*Panthera tigris*), dan singa (*Panthera leo*). Mana yang kekerabatannya paling dekat?',
        solution: 'Harimau dan singa berada dalam genus yang sama (*Panthera*), sedangkan kucing berbeda genus. Jadi **harimau dan singa** paling dekat kekerabatannya.'
      },
      {
        title: 'Menggunakan kunci dikotom',
        problem: 'Kunci: 1a Berbiji → 2; 1b Tidak berbiji → tumbuhan paku/lumut. 2a Biji tertutup daun buah → Angiospermae; 2b Biji terbuka → Gymnospermae. Tumbuhan melinjo bijinya tidak dibungkus daging buah. Termasuk kelompok apa?',
        solution: 'Melinjo berbiji (1a → ke nomor 2). Bijinya terbuka (2b). Jadi melinjo termasuk **Gymnospermae**.'
      },
      {
        title: 'Menulis nama ilmiah',
        problem: 'Mana penulisan nama ilmiah jagung yang benar: "zea mays", "Zea Mays", atau "*Zea mays*"?',
        solution: 'Genus diawali huruf kapital, spesies huruf kecil, dan dicetak miring: ***Zea mays***.'
      }
    ],
    misconceptions: [
      'Menganggap jamur termasuk tumbuhan. Jamur tidak berklorofil dan dinding selnya dari kitin, sehingga masuk kingdom Fungi.',
      'Menganggap kelelawar burung karena bisa terbang, atau paus ikan karena hidup di air. Kelelawar dan paus menyusui anaknya, jadi termasuk mamalia.',
      'Menulis nama spesies dengan huruf kapital (misal *Oryza Sativa*). Kata kedua selalu huruf kecil.'
    ],
    tutorTip: 'Hafalkan urutan takson dengan jembatan keledai "Kita Fikir Kelas Orang Fisika Gemar Sains": Kingdom, Filum, Kelas, Ordo, Famili, Genus, Spesies.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Daun putri malu menutup ketika disentuh. Ciri makhluk hidup yang ditunjukkan adalah...',
      options: ['bernapas', 'peka terhadap rangsang', 'tumbuh', 'berkembang biak'],
      answer: 'B',
      hint: 'Sentuhan adalah rangsang dari luar.',
      solution: '**Konsep:** Salah satu ciri makhluk hidup adalah peka terhadap rangsang (iritabilitas), yaitu kemampuan menanggapi perubahan dari luar tubuh.\n\n**Analisis:** Sentuhan pada daun putri malu merupakan rangsang dari luar. Daun putri malu menutup sebagai respons terhadap rangsang tersebut. Menutupnya daun bukan kegiatan bernapas, bukan pertumbuhan, dan bukan pula berkembang biak. Ciri ini khas iritabilitas.\n\n**Kesimpulan:** Daun putri malu yang menutup saat disentuh menunjukkan ciri peka terhadap rangsang.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Urutan takson dari tingkat tertinggi ke terendah yang benar adalah...',
      options: [
        'Kingdom – Kelas – Filum – Ordo – Famili – Genus – Spesies',
        'Spesies – Genus – Famili – Ordo – Kelas – Filum – Kingdom',
        'Kingdom – Filum – Kelas – Ordo – Famili – Genus – Spesies',
        'Kingdom – Filum – Ordo – Kelas – Genus – Famili – Spesies'
      ],
      answer: 'C',
      hint: 'Kingdom paling tinggi, spesies paling rendah.',
      solution: '**Konsep:** Takson adalah tingkatan pengelompokan makhluk hidup. Urutan dari tingkat tertinggi ke terendah adalah Kingdom, Filum (Divisi untuk tumbuhan), Kelas, Ordo, Famili, Genus, dan Spesies.\n\n**Analisis:** Urutan yang benar: Kingdom – Filum – Kelas – Ordo – Famili – Genus – Spesies. Pilihan B justru terbalik, yaitu dari spesies menuju kingdom. Pilihan A menukar posisi Filum dan Kelas, sedangkan pilihan D menukar posisi Kelas dan Ordo sehingga tidak sesuai urutan takson.\n\n**Kesimpulan:** Urutan takson dari tertinggi ke terendah adalah Kingdom – Filum – Kelas – Ordo – Famili – Genus – Spesies.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Penulisan nama ilmiah padi yang benar adalah...',
      options: ['*Oryza sativa*', '*oryza sativa*', '*Oryza Sativa*', 'ORYZA SATIVA'],
      answer: 'A',
      hint: 'Huruf awal genus kapital, kata kedua huruf kecil, dicetak miring.',
      solution: '**Konsep:** Binomial nomenklatur adalah sistem pemberian nama ilmiah dengan dua kata. Kata pertama adalah nama genus dan ditulis dengan huruf kapital, kata kedua adalah penunjuk spesies dan ditulis dengan huruf kecil. Seluruh nama dicetak miring atau digarisbawahi.\n\n**Analisis:** Padi memiliki nama ilmiah *Oryza sativa*. Huruf awal genus *Oryza* harus kapital, penunjuk spesies *sativa* harus huruf kecil, dan keduanya ditulis miring. Pilihan B salah karena genus huruf kecil, pilihan C salah karena spesies kapital, dan pilihan D salah karena semua huruf kapital serta tidak miring.\n\n**Kesimpulan:** Penulisan nama ilmiah padi yang benar adalah *Oryza sativa*.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Makhluk hidup bersel satu yang tidak memiliki membran inti sel (prokariotik), seperti bakteri, termasuk kingdom...',
      options: ['Protista', 'Fungi', 'Plantae', 'Monera'],
      answer: 'D',
      hint: 'Kingdom ini satu-satunya yang anggotanya prokariotik.',
      solution: '**Konsep:** Sistem klasifikasi lima kingdom membagi makhluk hidup menjadi Monera, Protista, Fungi, Plantae, dan Animalia. Kingdom Monera beranggotakan makhluk hidup bersel satu yang bersifat prokariotik, yaitu belum memiliki membran inti sel.\n\n**Analisis:** Bakteri adalah organisme bersel satu tanpa membran inti, sehingga termasuk prokariotik. Protista, Fungi, dan Plantae seluruhnya eukariotik karena sudah memiliki membran inti sel. Bakteri juga tidak berklorofil dan tidak melakukan fotosintesis, sehingga tidak cocok dengan kingdom tumbuhan atau protista fotosintetik.\n\n**Kesimpulan:** Bakteri yang prokariotik termasuk kingdom Monera.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Tokoh yang memperkenalkan sistem tata nama ganda (binomial nomenklatur) adalah...',
      options: ['Charles Darwin', 'Carolus Linnaeus', 'Gregor Mendel', 'Robert Hooke'],
      answer: 'B',
      hint: 'Ia dijuluki Bapak Taksonomi.',
      solution: '**Konsep:** Carolus Linnaeus, seorang ahli botani Swedia, dikenal sebagai Bapak Taksonomi. Ia mengembangkan sistem klasifikasi makhluk hidup dan memperkenalkan binomial nomenklatur.\n\n**Analisis:** Sistem tata nama ganda memberi setiap spesies nama ilmiah dua kata, yaitu genus dan penunjuk spesies. Charles Darwin dikenal dengan teori evolusi melalui seleksi alam, Gregor Mendel dikenal sebagai bapak genetika, sedangkan Robert Hooke adalah penemu sel pertama kali.\n\n**Kesimpulan:** Tokoh yang memperkenalkan binomial nomenklatur adalah Carolus Linnaeus.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Jamur tidak dimasukkan ke dalam kingdom Plantae karena...',
      options: [
        'jamur tidak memiliki klorofil dan dinding selnya tersusun atas kitin',
        'jamur hidup di tempat lembap',
        'jamur berkembang biak dengan spora',
        'jamur memiliki inti sel'
      ],
      answer: 'A',
      hint: 'Bandingkan ciri utama tumbuhan dengan jamur.',
      solution: '**Konsep:** Kingdom Plantae beranggotakan tumbuhan autotrof yang memiliki klorofil untuk berfotosintesis dan dinding selnya tersusun atas selulosa. Jamur dimasukkan ke kingdom Fungi karena cirinya berbeda.\n\n**Analisis:** Jamur tidak memiliki klorofil sehingga tidak dapat berfotosintesis dan bersifat heterotrof. Dinding sel jamur tersusun dari kitin, bukan selulosa. Kedua ciri ini menjadi alasan utama jamur tidak dimasukkan ke kingdom Plantae. Hidup di tempat lembap dan berkembang biak dengan spora bukan ciri pembeda karena tumbuhan paku juga hidup lembap dan berspora. Jamur memiliki inti sel sama seperti tumbuhan, jadi ciri ini tidak membedakan keduanya.\n\n**Kesimpulan:** Jamur masuk kingdom Fungi karena tidak berklorofil dan dinding selnya tersusun atas kitin.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Kucing (*Felis catus*), harimau (*Panthera tigris*), dan macan tutul (*Panthera pardus*) termasuk satu famili. Pasangan yang kekerabatannya paling dekat adalah...',
      options: ['kucing dan harimau', 'kucing dan macan tutul', 'harimau dan macan tutul', 'ketiganya sama dekat'],
      answer: 'C',
      hint: 'Lihat kata pertama nama ilmiahnya.',
      solution: '**Konsep:** Semakin rendah tingkat takson yang sama pada dua organisme, semakin dekat kekerabatannya. Nama ilmiah terdiri atas nama genus (kata pertama) dan penunjuk spesies (kata kedua).\n\n**Analisis:** Harimau (*Panthera tigris*) dan macan tutul (*Panthera pardus*) memiliki genus yang sama, yaitu *Panthera*. Kucing (*Felis catus*) berada pada genus berbeda, yaitu *Felis*. Karena harimau dan macan tutul sama-sama satu genus, kekerabatan keduanya lebih dekat dibandingkan dengan kucing.\n\n**Kesimpulan:** Pasangan yang paling dekat kekerabatannya adalah harimau dan macan tutul.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Semakin rendah tingkat takson, maka...',
      options: [
        'jumlah anggota makin banyak dan persamaan ciri makin sedikit',
        'jumlah anggota makin sedikit dan persamaan ciri makin banyak',
        'jumlah anggota dan persamaan ciri makin banyak',
        'jumlah anggota dan persamaan ciri makin sedikit'
      ],
      answer: 'B',
      hint: 'Spesies adalah takson terendah; anggotanya sangat mirip.',
      solution: '**Konsep:** Dalam taksonomi, semakin tinggi tingkat takson maka jumlah anggotanya semakin banyak tetapi persamaan cirinya semakin sedikit. Sebaliknya, semakin rendah tingkat takson maka jumlah anggotanya semakin sedikit tetapi persamaan cirinya semakin banyak.\n\n**Analisis:** Contohnya pada tingkat spesies: anggotanya hanya satu jenis makhluk hidup, tetapi memiliki ciri yang sangat mirip bahkan dapat saling mengawini dan menghasilkan keturunan fertile. Pada tingkat kingdom, anggotanya sangat banyak namun ciri yang sama hanya sedikit. Jadi takson rendah tidak membuat jumlah anggota maupun persamaan ciri sama-sama banyak atau sama-sama sedikit.\n\n**Kesimpulan:** Semakin rendah tingkat takson, jumlah anggotanya makin sedikit dan persamaan cirinya makin banyak.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Kelelawar dapat terbang, tetapi tidak dikelompokkan ke dalam kelas burung (Aves). Alasan yang tepat adalah...',
      options: ['kelelawar aktif di malam hari', 'kelelawar memakan buah', 'kelelawar berukuran kecil', 'kelelawar menyusui anaknya dan tubuhnya berambut'],
      answer: 'D',
      hint: 'Klasifikasi tidak didasarkan pada kemampuan terbang saja.',
      solution: '**Konsep:** Klasifikasi makhluk hidup didasarkan pada ciri-ciri struktural dan fisiologis yang khas, bukan berdasarkan kemampuan bergerak atau tempat hidup. Kelas Mamalia mencakup hewan bertulang belakang yang menyusui anaknya, bertubuh berambut, berdarah panas, dan umumnya melahirkan.\n\n**Analisis:** Kelelawar dapat terbang karena memiliki selaput sayap, tetapi tubuhnya berambut dan betinanya menyusui anaknya. Ciri tersebut merupakan ciri khas Mamalia. Burung (Aves) memiliki bulu dan paruh, serta berkembang biak dengan bertelur. Kegiatan malam, jenis makanan, dan ukuran tubuh tidak menentukan kelas dalam klasifikasi.\n\n**Kesimpulan:** Kelelawar tidak termasuk Aves karena menyusui anaknya dan tubuhnya berambut, ciri khas Mamalia.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Tumbuhan yang tidak memiliki akar, batang, dan daun sejati serta berkembang biak dengan spora adalah...',
      options: ['tumbuhan lumut', 'tumbuhan paku', 'tumbuhan biji terbuka', 'tumbuhan biji tertutup'],
      answer: 'A',
      hint: 'Tumbuhan paku sudah memiliki akar, batang, dan daun sejati.',
      solution: '**Konsep:** Kingdom Plantae dikelompokkan menjadi tumbuhan lumut (Bryophyta), tumbuhan paku (Pteridophyta), dan tumbuhan berbiji (Spermatophyta) yang terbagi menjadi biji terbuka dan biji tertutup.\n\n**Analisis:** Tumbuhan lumut belum memiliki akar, batang, dan daun sejati. Tubuhnya masih berupa talus, akarnya berupa rizoid, dan berkembang biak dengan spora. Tumbuhan paku sudah memiliki akar, batang, dan daun sejati walaupun juga berkembang biak dengan spora. Tumbuhan biji terbuka dan biji tertutup memiliki akar, batang, dan daun sejati serta berkembang biak dengan biji.\n\n**Kesimpulan:** Tumbuhan yang tidak memiliki akar, batang, dan daun sejati serta berspora adalah tumbuhan lumut.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Kunci dikotom: 1a. Bertulang belakang → 2; 1b. Tidak bertulang belakang → Avertebrata. 2a. Bernapas dengan insang seumur hidup → Ikan; 2b. Bernapas dengan paru-paru → 3. 3a. Tubuh berbulu → Burung; 3b. Tubuh bersisik kering → Reptil. Seekor kadal bertulang belakang, bernapas dengan paru-paru, dan bersisik kering. Urutan kunci yang dilalui adalah...',
      options: ['1b → Avertebrata', '1a → 2a → Ikan', '1a → 2b → 3a → Burung', '1a → 2b → 3b → Reptil'],
      answer: 'D',
      hint: 'Ikuti ciri kadal satu per satu dari nomor 1.',
      solution: '**Konsep:** Kunci dikotom adalah kunci determinasi yang memuat pasangan pernyataan berlawanan. Setiap makhluk hidup ditelusuri dengan memilih pernyataan yang sesuai dengan cirinya, lalu mengikuti nomor atau nama kelompok yang ditunjuk.\n\n**Analisis:** Kadal bertulang belakang, sehingga masuk pernyataan 1a yang mengarah ke nomor 2. Kadal bernapas dengan paru-paru, sehingga masuk pernyataan 2b yang mengarah ke nomor 3. Kadal bersisik kering, sehingga masuk pernyataan 3b yang menghasilkan Reptil. Jalur 1b untuk avertebrata, 2a untuk ikan (bernapas dengan insang), dan 3a untuk burung (tubuh berbulu) tidak sesuai dengan ciri kadal.\n\n**Kesimpulan:** Urutan kunci yang dilalui kadal adalah 1a → 2b → 3b → Reptil.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Seorang siswa menemukan organisme dengan ciri: bersel banyak, eukariotik, tidak berklorofil, dinding sel dari kitin, dan berkembang biak dengan spora. Organisme tersebut termasuk kingdom...',
      options: ['Monera', 'Plantae', 'Fungi', 'Animalia'],
      answer: 'C',
      hint: 'Dinding sel kitin adalah ciri khas satu kingdom.',
      solution: '**Konsep:** Setiap kingdom memiliki ciri pembeda. Fungi (jamur) adalah organisme eukariotik, bersel banyak (sebagian ada yang bersel satu), tidak berklorofil, dinding selnya tersusun atas kitin, dan berkembang biak dengan spora.\n\n**Analisis:** Ciri eukariotik menunjukkan inti sel bermembran, sehingga bukan Monera yang prokariotik. Tidak berklorofil menunjukkan bukan Plantae atau alga fotosintetik. Adanya dinding sel dari kitin menunjukkan bukan Animalia, karena sel hewan tidak memiliki dinding sel. Kombinasi ciri tersebut tepat dimiliki jamur.\n\n**Kesimpulan:** Organisme dengan ciri tersebut termasuk kingdom Fungi.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Paus hidup di laut dan bentuk tubuhnya mirip ikan, tetapi dikelompokkan sebagai mamalia. Ciri paus yang menjadi dasar pengelompokan tersebut adalah...',
      options: [
        'bernapas dengan paru-paru dan menyusui anaknya',
        'memiliki sirip dan ekor',
        'hidup di air asin',
        'berukuran sangat besar'
      ],
      answer: 'A',
      hint: 'Pengelompokan didasarkan pada struktur tubuh dan cara hidup yang khas, bukan tempat hidup.',
      solution: '**Konsep:** Pengelompokan hewan ke dalam kelas didasarkan pada ciri-ciri khas struktur tubuh dan cara hidupnya. Mamalia adalah hewan bertulang belakang yang bernapas dengan paru-paru, melahirkan anak, menyusui, dan berdarah panas.\n\n**Analisis:** Paus hidup di laut dan memiliki bentuk tubuh seperti ikan, tetapi paus bernapas dengan paru-paru dengan naik ke permukaan air, melahirkan anak, dan menyusui anaknya. Ciri ini khas Mamalia. Sirip, ekor, tempat hidup di air asin, dan ukuran tubuh yang besar hanyalah adaptasi terhadap lingkungan, bukan dasar pengelompokan kelas.\n\n**Kesimpulan:** Paus dikelompokkan sebagai mamalia karena bernapas dengan paru-paru dan menyusui anaknya.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Mangga (*Mangifera indica*) dan kelapa (*Cocos nucifera*) sama-sama tumbuhan berbiji tertutup. Pernyataan yang benar tentang keduanya adalah...',
      options: [
        'keduanya satu genus karena sama-sama berbiji tertutup',
        'keduanya satu spesies karena sama-sama tumbuhan',
        'keduanya berbeda genus, tetapi berada dalam divisi yang sama',
        'keduanya berbeda kingdom'
      ],
      answer: 'C',
      hint: 'Bandingkan kata pertama nama ilmiahnya, lalu ingat bahwa berbiji tertutup adalah ciri satu divisi.',
      solution: '**Konsep:** Nama ilmiah terdiri atas genus dan penunjuk spesies. Tumbuhan berbiji tertutup (Angiospermae) merupakan satu kelompok dalam divisi tumbuhan berbiji (Spermatophyta) pada kingdom Plantae.\n\n**Analisis:** Mangga memiliki nama ilmiah *Mangifera indica*, sedangkan kelapa *Cocos nucifera*. Kata pertama keduanya berbeda, yaitu *Mangifera* dan *Cocos*, sehingga keduanya berbeda genus dan berbeda spesies. Namun keduanya sama-sama menghasilkan biji yang terbungkus buah, sehingga termasuk tumbuhan berbiji tertutup dalam divisi yang sama dan kingdom Plantae yang sama.\n\n**Kesimpulan:** Mangga dan kelapa berbeda genus, tetapi berada dalam divisi yang sama.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Buah kelapa yang jatuh ke tanah dan biji kacang hijau yang direndam sama-sama tidak bergerak dan tidak bernapas secara nyata. Namun, biji kacang hijau dapat berkecambah ketika diberi air. Cara paling tepat membuktikan bahwa biji kacang hijau adalah makhluk hidup adalah...',
      options: [
        'menimbang biji setiap hari tanpa diberi air',
        'mengamati apakah biji dapat tumbuh menjadi kecambah ketika diberi air dan udara',
        'memotong biji menjadi dua bagian',
        'mengamati warna biji'
      ],
      answer: 'B',
      hint: 'Pilih ciri makhluk hidup yang dapat diamati dengan percobaan.',
      solution: '**Konsep:** Ciri makhluk hidup antara lain tumbuh dan berkembang, bernapas, memerlukan nutrisi, peka terhadap rangsang, dan berkembang biak. Biji merupakan struktur yang mengandung embrio sehingga berpotensi tumbuh menjadi tumbuhan baru.\n\n**Analisis:** Biji kacang hijau yang hidup akan berkecambah dan tumbuh menjadi kecambah jika diberi air, udara, dan suhu yang sesuai. Kemampuan tumbuh dan berkembang ini dapat diamati secara langsung melalui percobaan. Menimbang biji tanpa air tidak menunjukkan pertumbuhan, memotong biji justru merusak embrio, dan mengamati warna biji bukan indikator ciri makhluk hidup.\n\n**Kesimpulan:** Cara paling tepat membuktikan biji kacang hijau adalah makhluk hidup ialah mengamati apakah biji dapat tumbuh menjadi kecambah ketika diberi air dan udara.\n\nJawaban: **B**.'
    })
  ]
});
