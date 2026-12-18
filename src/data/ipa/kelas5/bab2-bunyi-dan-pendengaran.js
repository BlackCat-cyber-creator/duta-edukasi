import { bab, soal } from '../author.js';

export default bab({
  grade: 5,
  number: 2,
  slug: 'bunyi-dan-pendengaran',
  title: 'Bunyi dan Indra Pendengaran',
  element: 'Gelombang bunyi: sumber, perambatan, sifat bunyi, dan indra pendengaran',
  summary: {
    overview: 'Setiap hari kita mendengar beragam bunyi, mulai dari suara guru, kicauan burung, hingga alunan musik. Semua bunyi berasal dari benda yang bergetar. Bab ini membahas sumber bunyi, cara perambatan bunyi melalui benda padat, cair, dan gas, tinggi-rendah nada dan kuat-lemah bunyi, peristiwa pemantulan serta penyerapan bunyi, hingga bagian-bagian telinga dan cara menjaga kesehatan pendengaran.',
    coreConcepts: [
      'Sumber dan Perambatan Bunyi: Bunyi dihasilkan oleh benda yang bergetar (sumber bunyi), misalnya senar gitar yang dipetik, pita suara di tenggorokan saat berbicara, dan membran drum yang dipukul. Bunyi merambat sebagai gelombang getaran melalui medium berupa benda padat (telepon kaleng berbenang), benda cair (ketukan batu di dalam air), dan gas (udara di sekitar kita), tetapi tidak dapat merambat di ruang hampa seperti luar angkasa. Bunyi merambat paling cepat di benda padat karena partikelnya paling rapat, lalu cair, dan paling lambat di gas.',
      'Tinggi-Rendah Nada dan Kuat-Lemah Bunyi: Tinggi-rendah nada bergantung pada cepat-lambatnya getaran benda (frekuensi). Benda yang bergetar lebih cepat menghasilkan nada tinggi, sedangkan getaran lebih lambat menghasilkan nada rendah; misalnya senar pendek, tipis, dan tegang menghasilkan nada lebih tinggi daripada senar panjang dan kendur. Sementara itu, kuat-lemah (keras-pelan) bunyi dipengaruhi besarnya simpangan getaran (amplitudo) dan jarak pendengar. Memetik senar lebih kuat memperbesar simpangan sehingga bunyi terdengar lebih keras.',
      'Pemantulan dan Penyerapan Bunyi: Bunyi dapat dipantulkan jika mengenai permukaan keras dan rata seperti tembok beton, kaca, atau tebing batu. Gaung (kerdam) adalah bunyi pantul yang terdengar hampir bersamaan dengan bunyi asli sehingga suara menjadi tumpang tindih dan kurang jelas, sering muncul di aula tertutup. Gema adalah bunyi pantul yang terdengar jelas setelah bunyi asli selesai, misalnya saat berteriak di depan tebing jauh. Untuk meredam gaung, gedung bioskop dan studio musik dilapisi bahan lunak berpori penyerap bunyi seperti busa, karpet, kain tebal, wol, atau gabus.',
      'Bagian-Bagian Telinga dan Fungsinya: Telinga terdiri atas tiga bagian. Telinga luar: daun telinga menangkap gelombang bunyi dan saluran telinga meneruskannya. Telinga tengah: gendang telinga (bergetar saat terkena bunyi), tiga tulang pendengaran yaitu martil, landasan, dan sanggurdi (meneruskan serta memperkuat getaran), serta saluran Eustachius yang menyeimbangkan tekanan udara dengan tenggorokan. Telinga dalam: rumah siput atau koklea (berisi cairan dan reseptor bunyi), saraf pendengaran (mengirim sinyal ke otak), serta tiga saluran setengah lingkaran sebagai alat keseimbangan tubuh.',
      'Menjaga Kesehatan Indra Pendengaran: Telinga adalah organ yang peka terhadap suara bising dan luka fisik. Hindari mendengarkan musik melalui earphone dengan volume terlalu keras dalam waktu lama karena dapat merusak sel pendengaran di koklea. Jangan memasukkan benda tajam atau mengorek liang telinga terlalu dalam karena berisiko melukai gendang telinga; bersihkan daun telinga dan bagian luarnya saja dengan kain bersih yang lembut, dan periksakan ke dokter bila telinga nyeri atau berdenging terus-menerus.'
    ],
    keyFormulas: [
      { label: 'Kecepatan rambat bunyi pada medium', formula: '\\text{Padat} > \\text{Cair} > \\text{Gas} \\qquad (\\text{Ruang hampa} = \\text{tidak merambat})' },
      { label: 'Pengaruh getaran terhadap bunyi', formula: '\\text{Getaran cepat (frekuensi tinggi)} \\Rightarrow \\text{Nada tinggi} \\qquad \\text{Simpangan besar (amplitudo)} \\Rightarrow \\text{Bunyi keras}' },
      { label: 'Alur mendengar bunyi', formula: '\\text{Daun telinga} \\to \\text{Gendang telinga} \\to \\text{Tulang pendengaran} \\to \\text{Koklea} \\to \\text{Otak}' }
    ],
    workedExamples: [
      {
        title: 'Komunikasi astronot di luar angkasa',
        problem: 'Dua astronot sedang memperbaiki bagian luar stasiun antariksa di ruang hampa. Meskipun berjarak dekat, mereka tetap harus memakai radio di helmnya untuk bercakap-cakap. Mengapa demikian?',
        solution: 'Luar angkasa merupakan **ruang hampa** yang hampir tidak memiliki partikel udara. Karena bunyi memerlukan medium untuk merambat, suara tidak dapat merambat langsung di ruang hampa sehingga diperlukan komunikasi radio.'
      },
      {
        title: 'Membedakan gaung dan gema',
        problem: 'Saat Andi berbicara di aula sekolah yang kosong dan berdinding beton, suaranya terdengar berdesing dan membingungkan. Saat berteriak di lembah pegunungan, suaranya terdengar terulang jelas beberapa saat sesudah ia selesai berteriak. Peristiwa apa yang terjadi di aula dan di lembah?',
        solution: 'Di aula tertutup jarak dinding pemantul dekat sehingga bunyi pantul datang hampir bersamaan dan mengganggu bunyi asli; peristiwa ini disebut **gaung**. Di lembah dengan tebing jauh, bunyi pantul datang setelah bunyi asli selesai sehingga terdengar jelas terpisah; peristiwa ini disebut **gema**.'
      },
      {
        title: 'Tinggi nada pada gelas kaca berisi air',
        problem: 'Tiga gelas kaca identik diisi air berbeda: gelas P hampir penuh, gelas Q setengah penuh, dan gelas R hanya sedikit airnya. Saat dinding luar masing-masing gelas diketuk pelan dengan sendok logam, gelas mana yang menghasilkan nada paling tinggi?',
        solution: 'Saat dinding gelas diketuk, gelas dan air di dalamnya bergetar. Gelas **R** memiliki paling sedikit air sehingga lebih ringan untuk bergetar cepat dan menghasilkan **nada paling tinggi**, sedangkan gelas P bergetar paling lambat sehingga bernada paling rendah.'
      }
    ],
    misconceptions: [
      'Menganggap bunyi merambat paling cepat melalui udara karena sehari-hari kita mendengar suara lewat udara. Bunyi sebenarnya merambat paling cepat pada benda padat karena partikelnya paling rapat.',
      'Menyamakan suara keras dengan nada tinggi. Pukulan drum besar yang keras memiliki amplitudo besar tetapi nadanya rendah, sedangkan tiupan peluit pelan memiliki nada tinggi.',
      'Mengira kotoran telinga harus dibersihkan sampai jauh ke dalam dengan korek kuping. Kotoran telinga bagian luar sebenarnya keluar secara alami, sedangkan mengorek terlalu dalam dapat mendorong kotoran menyumbat atau merobek gendang telinga.'
    ],
    tutorTip: 'Ingat dua kata pasangan ini: FREKUENSI mengatur tinggi-rendah NADA (makin cepat getaran, nada makin tinggi), sedangkan AMPLITUDO mengatur kuat-lemah BUNYI (makin besar simpangan, bunyi makin keras).'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Semua sumber bunyi seperti senar gitar yang dipetik, peluit yang ditiup, dan pita suara saat berbicara memiliki kesamaan, yaitu semuanya menghasilkan bunyi karena...',
      options: ['bergetar', 'memanas', 'memantulkan cahaya', 'mengubah warna'],
      answer: 'A',
      hint: 'Sentuhlah tenggorokanmu saat sedang berbicara atau bersenandung.',
      solution: '**Konsep:** Bunyi dihasilkan oleh benda yang bergetar, dan getaran tersebut merambat ke pendengaran melalui medium.\n\n**Analisis:** Senar gitar yang dipetik bergetar, peluit yang ditiup membuat udara di dalamnya bergetar, dan pita suara bergetar ketika kita berbicara atau bernyanyi. Semua sumber bunyi tersebut memiliki kesamaan berupa adanya getaran. Memanas, memantulkan cahaya, atau mengubah warna bukan syarat terbentuknya bunyi. Jika tenggorokan disentuh saat berbicara, getaran pita suara dapat dirasakan.\n\n**Kesimpulan:** Semua sumber bunyi menghasilkan bunyi karena bergetar.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Berikut ini adalah tempat atau medium yang TIDAK dapat dilalui oleh bunyi untuk merambat, yaitu...',
      options: ['batang besi', 'air di kolam renang', 'ruang hampa', 'udara terbuka'],
      answer: 'C',
      hint: 'Bunyi membutuhkan partikel zat perantara agar getarannya dapat diteruskan.',
      solution: '**Konsep:** Bunyi merupakan gelombang mekanik yang memerlukan medium atau zat perantara untuk merambat.\n\n**Analisis:** Bunyi dapat merambat melalui zat padat seperti batang besi, zat cair seperti air kolam renang, dan gas seperti udara terbuka. Pada ruang hampa tidak terdapat partikel zat yang dapat bergetar dan meneruskan getaran bunyi, sehingga bunyi tidak dapat merambat di ruang hampa. Oleh sebab itu, suara tidak dapat terdengar di luar angkasa.\n\n**Kesimpulan:** Medium yang tidak dapat dilalui bunyi untuk merambat adalah ruang hampa.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Bagian telinga tengah berupa selaput tipis yang pertama kali bergetar ketika menerima gelombang bunyi dari saluran telinga adalah...',
      options: ['daun telinga', 'rumah siput', 'saluran setengah lingkaran', 'gendang telinga'],
      answer: 'D',
      hint: 'Namanya mirip dengan alat musik pukul yang memiliki selaput tipis.',
      solution: '**Konsep:** Telinga terdiri atas telinga luar, telinga tengah, dan telinga dalam yang masing-masing memiliki bagian dengan fungsi khusus.\n\n**Analisis:** Gelombang bunyi yang masuk melalui saluran telinga pertama kali menggetarkan gendang telinga. Gendang telinga adalah selaput tipis di perbatasan telinga luar dan telinga tengah yang berfungsi mengubah getaran udara menjadi getaran mekanis. Daun telinga berfungsi menangkap dan mengarahkan bunyi, rumah siput mengubah getaran menjadi impuls saraf, sedangkan saluran setengah lingkaran berperan menjaga keseimbangan tubuh.\n\n**Kesimpulan:** Selaput tipis di telinga tengah yang pertama kali bergetar saat menerima gelombang bunyi adalah gendang telinga.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Agar suara di dalam ruangan studio musik tidak terganggu pantulan bunyi, dinding ruangan sebaiknya dilapisi bahan lunak penyerap bunyi seperti...',
      options: ['lempeng kaca tebal', 'busa dan karpet tebal', 'pelat besi mengilap', 'keramik lantai licin'],
      answer: 'B',
      hint: 'Pilih bahan yang empuk dan berpori sehingga dapat meredam getaran suara.',
      solution: '**Konsep:** Bunyi dapat diserap oleh bahan tertentu, terutama bahan yang lunak dan berpori.\n\n**Analisis:** Untuk mengurangi pantulan bunyi di dalam studio musik, dinding perlu dilapisi bahan yang mampu menyerap energi bunyi. Busa dan karpet tebal bersifat lunak dan berpori sehingga getaran udara dapat masuk ke pori-porinya dan berubah menjadi energi panas yang lemah. Sebaliknya, lempeng kaca tebal, pelat besi mengilap, dan keramik lantai licin memiliki permukaan keras dan rata sehingga justru memantulkan bunyi dengan baik.\n\n**Kesimpulan:** Bahan lunak penyerap bunyi yang tepat untuk dinding studio adalah busa dan karpet tebal.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Reno menempelkan telinganya pada salah satu ujung pagar besi panjang, lalu temannya mengetuk ujung pagar lainnya secara pelan. Reno dapat mendengar ketukan dengan jelas melalui pagar. Hal ini menunjukkan bahwa...',
      options: [
        'bunyi hanya bisa terdengar jika pagar dipanaskan',
        'besi mengubah bunyi menjadi gelombang cahaya',
        'bunyi dapat merambat melalui benda padat',
        'bunyi tidak dapat merambat di udara sama sekali'
      ],
      answer: 'C',
      hint: 'Pagar besi termasuk benda berwujud padat.',
      solution: '**Konsep:** Bunyi dapat merambat melalui tiga wujud zat, yaitu zat padat, zat cair, dan gas.\n\n**Analisis:** Reno mendengar ketukan yang jelas ketika menempelkan telinganya pada pagar besi, padahal temannya mengetuk ujung pagar yang lain dengan pelan. Pagar besi adalah zat padat yang partikel-partikelnya tersusun rapat dan mudah meneruskan getaran. Bahkan, bunyi merambat lebih cepat melalui zat padat dibandingkan melalui udara. Peristiwa ini membuktikan bahwa bunyi dapat merambat melalui benda padat.\n\n**Kesimpulan:** Terdengarnya ketukan melalui pagar besi menunjukkan bahwa bunyi dapat merambat melalui benda padat.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Perhatikan gambar pola perambatan bunyi di udara berikut. Ketika garpu tala bergetar, partikel udara di sekitarnya membentuk rapatan dan renggangan secara bergantian. Dari gambar tersebut dapat disimpulkan bahwa agar bunyi sampai ke telinga kita, bunyi memerlukan...',
      options: [
        'cahaya matahari untuk menerangi partikel',
        'ruang hampa agar tidak terhalang udara',
        'medium atau zat perantara yang partikelnya dapat bergetar',
        'suhu udara yang sangat dingin'
      ],
      answer: 'C',
      hint: 'Rapatan dan renggangan hanya dapat terbentuk jika ada partikel zat di sepanjang lintasan bunyi.',
      solution: '**Konsep:** Bunyi memerlukan medium atau zat perantara berupa partikel-partikel yang dapat bergetar untuk merambat.\n\n**Analisis:** Ketika garpu tala bergetar, partikel udara di sekitarnya membentuk rapatan dan renggangan secara bergantian. Rapat dan renggangnya partikel tersebut kemudian merambat sampai ke telinga. Pola ini hanya dapat terjadi jika ada partikel zat di sepanjang lintasan bunyi. Tanpa partikel zat, seperti di ruang hampa, getaran tidak dapat diteruskan. Cahaya dan suhu dingin bukan syarat perambatan bunyi.\n\n**Kesimpulan:** Pola rapatan dan renggangan menunjukkan bahwa bunyi memerlukan medium atau zat perantara yang partikelnya dapat bergetar.\n\nJawaban: **C**.',
      visual: {
        type: 'wave',
        props: {
          title: 'Perambatan Gelombang di Udara',
          caption: 'Pola rapatan dan renggangan saat suara merambat',
          kind: 'longitudinal',
          cycles: 2
        }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Di sebuah gedung pertemuan yang dindingnya polos tanpa tirai atau karpet, suara pembicara terdengar tumpang tindih dengan pantulannya sehingga sulit dimengerti. Peristiwa pemantulan bunyi tersebut disebut...',
      options: ['gema', 'gaung', 'pembiasan', 'resonansi'],
      answer: 'B',
      hint: 'Pantulan ini datang terlalu cepat sehingga menumpuk bunyi aslinya.',
      solution: '**Konsep:** Pemantulan bunyi dapat berupa gema atau gaung tergantung jeda waktu datangnya bunyi pantul.\n\n**Analisis:** Di gedung pertemuan yang dindingnya polos tanpa tirai atau karpet, bunyi pantul datang sangat cepat sehingga tumpang tindih dengan bunyi asli. Akibatnya suara pembicara terdengar tidak jelas dan sulit dimengerti. Peristiwa ini disebut gaung atau kerdam. Gema terjadi ketika bunyi pantul datang setelah bunyi asli selesai, misalnya di lereng bukit yang jauh. Pembiasan dan resonansi adalah peristiwa bunyi yang berbeda.\n\n**Kesimpulan:** Pantulan bunyi yang datang tumpang tindih dan membuat suara tidak jelas disebut gaung.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Di dalam telinga tengah terdapat tiga tulang pendengaran kecil, yaitu tulang martil, landasan, dan sanggurdi. Fungsi utama ketiga tulang tersebut adalah...',
      options: [
        'menghasilkan cairan kotoran untuk menyaring debu',
        'mengubah energi bunyi langsung menjadi warna',
        'menjaga keseimbangan tubuh saat berlari',
        'meneruskan dan memperkuat getaran dari gendang telinga menuju rumah siput'
      ],
      answer: 'D',
      hint: 'Ketiga tulang ini tersambung tepat di belakang gendang telinga hingga ke telinga dalam.',
      solution: '**Konsep:** Telinga tengah memiliki tiga tulang pendengaran kecil, yaitu tulang martil, landasan, dan sanggurdi.\n\n**Analisis:** Ketiga tulang tersebut tersusun berurutan dan tersambung di belakang gendang telinga. Ketika gendang telinga bergetar, getaran diteruskan ke tulang martil, landasan, lalu sanggurdi. Rangkaian tulang ini memperkuat getaran dan meneruskannya ke jendela oval pada rumah siput di telinga dalam. Dengan demikian fungsi utamanya adalah meneruskan dan memperkuat getaran menuju rumah siput, bukan menghasilkan kotoran, mengubah bunyi menjadi warna, atau menjaga keseimbangan.\n\n**Kesimpulan:** Fungsi utama ketiga tulang pendengaran adalah meneruskan dan memperkuat getaran dari gendang telinga menuju rumah siput.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Ketika pemain gitar menekan salah satu senar agar bagian senar yang bergetar menjadi lebih pendek, lalu memetiknya dengan kekuatan yang sama, bunyi yang dihasilkan memiliki nada yang lebih tinggi. Penyebabnya adalah...',
      options: [
        'senar yang lebih pendek bergetar lebih cepat',
        'senar yang pendek menghasilkan simpangan getar paling besar',
        'udara di sekitar gitar menjadi lebih berat',
        'senar yang pendek berhenti bergetar lebih awal sebelum berbunyi'
      ],
      answer: 'A',
      hint: 'Ingat hubungan antara cepat-lambatnya getaran dengan tinggi-rendahnya nada.',
      solution: '**Konsep:** Tinggi rendahnya nada bunyi bergantung pada frekuensi getaran; semakin cepat getaran, semakin tinggi nadanya.\n\n**Analisis:** Saat pemain gitar menekan senar pada titik tertentu, bagian senar yang bergetar menjadi lebih pendek. Bagian senar yang lebih pendek bergetar lebih cepat sehingga frekuensinya lebih tinggi. Dengan kekuatan petikan yang sama, bunyi yang dihasilkan memiliki nada yang lebih tinggi. Sebaliknya, simpangan getar yang besar berkaitan dengan kuat lemahnya bunyi, bukan tinggi rendahnya nada, dan udara di sekitar gitar tidak berubah menjadi lebih berat.\n\n**Kesimpulan:** Nada menjadi lebih tinggi karena bagian senar yang lebih pendek bergetar lebih cepat.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah kapal nelayan modern memancarkan bunyi ke arah perairan di bawahnya dan menerima kembali pantulan bunyi dari kumpulan ikan di laut. Peristiwa alam yang dimanfaatkan oleh alat tersebut adalah...',
      options: [
        'bunyi dapat dibelokkan oleh angin laut',
        'bunyi dapat dipantulkan ketika mengenai benda atau dasar laut',
        'bunyi tidak dapat merambat di dalam air laut',
        'bunyi hanya merambat lurus di ruang hampa'
      ],
      answer: 'B',
      hint: 'Alat tersebut menunggu bunyi kembali setelah mengenai gerombolan ikan.',
      solution: '**Konsep:** Salah satu sifat bunyi adalah dapat dipantulkan ketika mengenai permukaan benda, termasuk di dalam air.\n\n**Analisis:** Kapal nelayan modern menggunakan alat pemantul bunyi untuk mendeteksi kumpulan ikan di bawah air. Bunyi dipancarkan ke dalam air laut, merambat melalui air, lalu dipantulkan kembali ketika mengenai ikan atau dasar laut. Pantulan tersebut diterima kembali oleh alat dan diukur waktu tempuhnya untuk memperkirakan posisi kumpulan ikan. Peristiwa ini memanfaatkan sifat bunyi dapat dipantulkan di dalam air, bukan dibelokkan angin atau merambat di ruang hampa.\n\n**Kesimpulan:** Alat pada kapal memanfaatkan sifat bunyi dapat dipantulkan ketika mengenai benda atau dasar laut.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Perhatikan gambar ilustrasi simpangan bunyi dari suatu senar gitar berikut. Jarak X menunjukkan simpangan terjauh dari posisi diam ke puncak gelombang. Ketika senar gitar dipetik jauh lebih kuat sehingga Jarak X menjadi makin besar, bunyi yang terdengar menjadi...',
      options: [
        'lebih lemah karena simpangannya membesar',
        'lebih keras karena amplitudo getarannya makin besar',
        'lebih rendah nadanya karena jumlah gelombang bertambah',
        'hilang karena senar berhenti memantulkan udara'
      ],
      answer: 'B',
      hint: 'Simpangan terjauh disebut amplitudo; hubungkan amplitudo dengan kuat-lemah bunyi.',
      solution: '**Konsep:** Amplitudo adalah simpangan terjauh getaran dari posisi diam. Amplitudo menentukan kuat lemahnya bunyi, sedangkan frekuensi menentukan tinggi rendahnya nada.\n\n**Analisis:** Jarak X pada ilustrasi menunjukkan simpangan terjauh dari posisi diam ke puncak gelombang, sehingga Jarak X adalah amplitudo. Ketika senar gitar dipetik lebih kuat, energi getaran bertambah sehingga simpangan terjauhnya makin besar. Amplitudo yang makin besar membuat bunyi yang terdengar makin keras. Jumlah gelombang dan tinggi nada tidak berubah hanya karena kekuatan petikan bertambah.\n\n**Kesimpulan:** Karena amplitudo getarannya makin besar, bunyi yang dihasilkan terdengar lebih keras.\n\nJawaban: **B**.',
      visual: {
        type: 'wave',
        props: {
          title: 'Ilustrasi Simpangan Bunyi',
          caption: 'Garis mendatar menunjukkan posisi diam',
          kind: 'transversal',
          cycles: 2,
          amplitudeLabel: 'Jarak X'
        }
      }
    }),
    soal({
      level: 'Tantangan',
      q: 'Di telinga dalam terdapat rumah siput (koklea) dan tiga saluran setengah lingkaran. Jika seseorang mengalami peradangan atau gangguan pada bagian tiga saluran setengah lingkaran, keluhan yang paling mungkin dialami adalah...',
      options: [
        'tidak bisa membedakan warna cahaya',
        'suara di ruangan selalu terdengar bergema',
        'tulang pendengaran berubah menjadi lunak',
        'sering merasa pusing berputar dan kehilangan keseimbangan tubuh'
      ],
      answer: 'D',
      hint: 'Selain mendengar, telinga dalam memiliki bagian khusus yang mengatur posisi tubuh.',
      solution: '**Konsep:** Telinga dalam memiliki rumah siput untuk pendengaran dan tiga saluran setengah lingkaran untuk keseimbangan tubuh.\n\n**Analisis:** Tiga saluran setengah lingkaran berisi cairan dan ujung saraf yang peka terhadap perubahan posisi dan gerakan kepala. Bagian ini berfungsi sebagai alat keseimbangan tubuh. Jika terjadi peradangan atau gangguan pada ketiga saluran tersebut, seseorang akan sering merasa pusing berputar, sempoyongan, dan kehilangan keseimbangan. Gangguan pendengaran berkaitan dengan rumah siput atau saraf pendengaran, sedangkan kemampuan membedakan warna tidak berhubungan dengan telinga dalam.\n\n**Kesimpulan:** Gangguan pada tiga saluran setengah lingkaran menyebabkan pusing berputar dan hilangnya keseimbangan tubuh.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Saat naik pesawat terbang atau berkendara cepat menuju puncak gunung, telinga sering terasa pengang atau sedikit nyeri, lalu kembali nyaman setelah kita menelan ludah atau menguap. Bagian telinga yang membantu menyeimbangkan tekanan udara di telinga tengah saat menelan adalah...',
      options: [
        'saluran Eustachius yang menghubungkan telinga tengah dan tenggorokan',
        'daun telinga yang membesar saat rahang bergerak',
        'saraf pendengaran yang memutus bunyi mesin pesawat',
        'gendang telinga yang membuka lubang kecil sementara'
      ],
      answer: 'A',
      hint: 'Saluran ini terbuka singkat ketika kita menguap atau menelan sehingga udara dapat masuk atau keluar.',
      solution: '**Konsep:** Tekanan udara di telinga tengah harus seimbang dengan tekanan udara luar agar gendang telinga dapat bergetar dengan nyaman.\n\n**Analisis:** Saluran Eustachius menghubungkan rongga telinga tengah dengan tenggorokan. Ketika kita menelan atau menguap, saluran ini terbuka sebentar sehingga udara dapat masuk atau keluar dari telinga tengah. Dengan demikian tekanan udara di kedua sisi gendang telinga menjadi seimbang dan rasa tertekan atau nyeri saat naik pesawat atau mendaki gunung berkurang. Daun telinga, saraf pendengaran, dan gendang telinga tidak mengatur penyeimbangan tekanan dengan cara tersebut.\n\n**Kesimpulan:** Bagian telinga yang membantu menyeimbangkan tekanan udara di telinga tengah saat menelan adalah saluran Eustachius.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Rina memukul sebuah drum dengan pelan, lalu memukul drum yang sama lebih keras tanpa mengubah ketegangan kulit drum. Pernyataan yang benar mengenai perbedaan bunyi kedua pukulan tersebut adalah...',
      options: [
        'pukulan kedua bernada jauh lebih tinggi dan bunyinya lebih pelan',
        'pukulan kedua terdengar lebih pelan karena kulit drum bergetar lambat',
        'tinggi nadanya sama, tetapi pukulan kedua terdengar lebih keras karena simpangan getarannya lebih besar',
        'pukulan pertama merambat di benda padat, sedangkan pukulan kedua tidak'
      ],
      answer: 'C',
      hint: 'Memukul lebih keras mengubah kekuatan getaran (amplitudo), bukan jenis nada dasar drum.',
      solution: '**Konsep:** Kuat lemahnya bunyi ditentukan oleh amplitudo getaran, sedangkan tinggi rendahnya nada ditentukan oleh frekuensi getaran.\n\n**Analisis:** Drum yang sama dipukul dengan kekuatan berbeda tanpa mengubah ketegangan kulit drum. Karena ukuran dan ketegangan kulit drum tetap, frekuensi getarannya juga tetap sehingga tinggi nadanya sama. Pukulan yang lebih keras memberikan energi lebih besar sehingga kulit drum bergetar dengan simpangan (amplitudo) yang lebih besar. Amplitudo yang lebih besar membuat bunyi terdengar lebih keras, bukan lebih pelan atau lebih tinggi nadanya.\n\n**Kesimpulan:** Tinggi nadanya sama, tetapi pukulan kedua terdengar lebih keras karena amplitudo getarannya lebih besar.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Ruang perpustakaan sekolah baru memiliki dinding beton rata dan lantai keramik sehingga suara langkah kaki dan obrolan pelan bergema cukup mengganggu. Usulan paling tepat untuk mengurangi pantulan bunyi sekaligus menjaga suasana nyaman adalah...',
      options: [
        'melapisi seluruh dinding dengan lembaran aluminium mengilap',
        'membuka seluruh kaca jendela agar bunyi berubah menjadi cahaya',
        'mengganti kursi kayu dengan kursi logam berongga',
        'memasang tirai kain tebal, papan gabus pengumuman di dinding, dan karpet pada area baca'
      ],
      answer: 'D',
      hint: 'Pilih bahan bertekstur lunak atau berpori yang banyak menyerap energi bunyi.',
      solution: '**Konsep:** Pantulan bunyi di dalam ruangan dapat dikurangi dengan bahan-bahan lunak dan berpori yang mampu menyerap energi bunyi.\n\n**Analisis:** Dinding beton rata dan lantai keramik memantulkan bunyi dengan kuat sehingga langkah kaki dan obrolan terdengar bergema. Untuk meredam pantulan tersebut, perlu dipasang bahan yang menyerap bunyi seperti tirai kain tebal, papan gabus, dan karpet. Bahan-bahan ini lunak dan berpori sehingga getaran bunyi diserap dan suasana ruangan menjadi lebih nyaman. Lembaran aluminium dan kursi logam justru memantulkan bunyi, sedangkan membuka jendela tidak mengubah bunyi menjadi cahaya.\n\n**Kesimpulan:** Usulan yang tepat adalah memasang tirai kain tebal, papan gabus di dinding, dan karpet pada area baca untuk menyerap bunyi.\n\nJawaban: **D**.'
    })
  ]
});
