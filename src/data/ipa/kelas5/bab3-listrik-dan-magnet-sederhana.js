import { bab, soal } from '../author.js';

export default bab({
  grade: 5,
  number: 3,
  slug: 'listrik-dan-magnet-sederhana',
  title: 'Listrik dan Magnet dalam Kehidupan',
  element: 'Energi dan perubahannya: rangkaian listrik sederhana, magnet, dan pemanfaatannya',
  summary: {
    overview: 'Lampu belajar menyala ketika sakelar ditekan, pintu kulkas menutup rapat, dan jarum kompas selalu menunjuk arah utara–selatan. Semua peristiwa itu memanfaatkan sifat listrik dan magnet. Bab ini membahas rangkaian listrik sederhana (terbuka, tertutup, seri, dan paralel secara kualitatif), konduktor dan isolator, sifat-sifat magnet, cara membuat magnet sederhana, serta peran listrik dan magnet pada peralatan rumah tangga.',
    coreConcepts: [
      'Rangkaian Listrik Terbuka dan Tertutup: Rangkaian listrik sederhana terdiri atas sumber listrik (misalnya baterai), kabel penghantar, sakelar, dan lampu. Pada rangkaian tertutup, seluruh komponen terhubung tanpa celah dari satu kutub baterai ke kutub lainnya sehingga arus listrik mengalir dan lampu menyala. Pada rangkaian terbuka, ada kabel yang terputus atau sakelar dalam posisi mati sehingga arus tidak dapat mengalir dan lampu padam.',
      'Rangkaian Seri dan Paralel Secara Kualitatif: Pada rangkaian seri, lampu dipasang berurutan dalam satu jalur kabel tanpa cabang; jika satu lampu dilepas atau putus, jalur terputus sehingga semua lampu ikut padam, namun rangkaian ini hemat kabel (contoh: senter). Pada rangkaian paralel, setiap lampu berada pada cabang tersendiri; jika satu lampu dilepas atau padam, lampu di cabang lain tetap menyala dan nyala tiap lampu sama terang (contoh: instalasi lampu rumah dan lampu lalu lintas).',
      'Konduktor, Isolator, dan Keselamatan Listrik: Konduktor adalah bahan yang mudah menghantarkan arus listrik, seperti tembaga, besi, dan aluminium. Isolator adalah bahan yang sangat sulit menghantarkan arus listrik, seperti plastik, karet, kayu kering, dan kaca. Bagian dalam kabel terbuat dari tembaga agar arus mengalir lancar, sedangkan pembungkus kabel dan gagang obeng memakai plastik atau karet untuk melindungi tangan dari sengatan listrik. Jaga keselamatan dengan tidak menyentuh colokan saat tangan basah dan hematlah listrik dengan mematikan lampu bila tidak diperlukan.',
      'Sifat-Sifat Magnet: Magnet memiliki dua kutub, yaitu kutub utara (U atau N) dan kutub selatan (S), dengan gaya tarik terkuat berada di kedua kutubnya. Kutub sejenis (U–U atau S–S) tolak-menolak, sedangkan kutub berlawanan (U–S) tarik-menarik. Gaya magnet dapat menembus benda tipis nonmagnetik seperti kertas atau kaca. Benda yang ditarik kuat oleh magnet disebut benda magnetik (besi, baja, nikel, kobalt), sedangkan benda seperti kayu, plastik, kaca, aluminium, dan tembaga bersifat nonmagnetik.',
      'Cara Membuat Magnet dan Pemanfaatannya: Magnet sederhana dapat dibuat dari besi atau baja melalui tiga cara: menggosok satu arah berulang kali dengan magnet tetap, induksi (mendekatkan besi ke magnet tetap), dan elektromagnet (melilitkan kawat berisolasi pada paku besi lalu menghubungkannya ke baterai). Dalam kehidupan sehari-hari, sifat listrik dan magnet dimanfaatkan pada karet pintu kulkas, kompas, bel listrik (elektromagnet), serta motor listrik pada kipas angin dan blender yang mengubah energi listrik menjadi gerak.'
    ],
    keyFormulas: [
      { label: 'Syarat lampu menyala', formula: '\\text{Rangkaian tertutup} \\implies \\text{Arus listrik mengalir} \\implies \\text{Lampu menyala}' },
      { label: 'Interaksi kutub magnet', formula: '\\text{Kutub sejenis (U–U / S–S)} \\Rightarrow \\text{Tolak-menolak} \\qquad \\text{Berlawanan (U–S)} \\Rightarrow \\text{Tarik-menarik}' },
      { label: 'Perubahan energi alat rumah tangga', formula: '\\text{Lampu: Listrik} \\to \\text{Cahaya} \\qquad \\text{Kipas: Listrik} \\to \\text{Gerak} \\qquad \\text{Setrika: Listrik} \\to \\text{Panas}' }
    ],
    workedExamples: [
      {
        title: 'Memilih susunan lampu untuk rumah',
        problem: 'Keluarga Rani ingin memasang lampu di ruang tamu dan lampu di kamar tidur agar masing-masing dapat dinyalakan atau dimatikan secara terpisah. Rangkaian apa yang paling sesuai?',
        solution: 'Rumah harus menggunakan **rangkaian paralel**, karena setiap lampu berada pada jalur cabang sendiri dengan sakelar masing-masing sehingga mematikan lampu kamar tidak memadamkan lampu ruang tamu.'
      },
      {
        title: 'Memisahkan paku besi dari serbuk kayu',
        problem: 'Sekotak paku besi terjatuh dan bercampur dengan serbuk gergaji kayu kering di bengkel. Alat apa yang paling cepat untuk memisahkannya?',
        solution: 'Gunakan **magnet**! Paku besi adalah benda **magnetik** sehingga tertarik menempel pada magnet, sedangkan serbuk kayu bersifat **nonmagnetik** sehingga tetap tertinggal.'
      },
      {
        title: 'Memperkuat elektromagnet sederhana',
        problem: 'Beni melilitkan 10 lilitan kawat tembaga pada paku besi dan menghubungkannya ke 1 baterai sehingga mampu menarik 2 klip kertas. Bagaimana cara agar paku tersebut dapat menarik lebih banyak klip kertas?',
        solution: 'Kekuatan elektromagnet bertambah apabila **jumlah lilitan kawat diperbanyak** (misalnya menjadi 25 lilitan) atau **jumlah baterai ditambah secara berderet** sehingga arus listriknya lebih kuat.'
      }
    ],
    misconceptions: [
      'Menganggap semua logam ditarik oleh magnet. Logam seperti aluminium, tembaga, perak, dan emas tidak ditarik magnet; yang ditarik kuat terutama besi, baja, nikel, dan kobalt.',
      'Mengira sebuah magnet batang yang dipatahkan menjadi dua akan menghasilkan satu bagian berkutub utara saja dan bagian lain berkutub selatan saja. Setiap potongan magnet tetap memiliki dua kutub: utara dan selatan.',
      'Menganggap sakelar yang dimatikan membuat listrik di baterai langsung habis. Sakelar terbuka hanya memutus lintasan arus sehingga baterai justru lebih awet.'
    ],
    tutorTip: 'Bedakan rangkaian seri dan paralel dengan jalan: SERI seperti jalan satu jalur tanpa belokan (satu terputus, semua berhenti); PARALEL seperti jalan bercabang (satu cabang ditutup, cabang lain tetap berjalan lancar).'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Komponen pada rangkaian senter sederhana yang berfungsi memutus dan menyambungkan arus listrik dari baterai ke lampu adalah...',
      options: ['kabel tembaga', 'sakelar', 'dudukan lampu', 'kaca penutup'],
      answer: 'B',
      hint: 'Bagian ini digeser atau ditekan saat kita ingin menyalakan dan mematikan senter.',
      solution: '**Konsep:** Rangkaian listrik sederhana terdiri atas sumber energi listrik, penghantar, dan komponen pengendali arus.\n\n**Analisis:** Pada senter sederhana, baterai berfungsi sebagai sumber energi listrik dan kabel tembaga menghantarkan arus menuju lampu. Sakelar adalah komponen yang dapat digeser atau ditekan untuk menyambungkan rangkaian sehingga arus mengalir dan lampu menyala, atau memutus rangkaian sehingga lampu padam. Dudukan lampu berfungsi menopang dan menghubungkan lampu dengan kabel, sedangkan kaca penutup melindungi lampu dari benturan.\n\n**Kesimpulan:** Komponen yang berfungsi memutus dan menyambungkan arus listrik dari baterai ke lampu adalah sakelar.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pasangan bahan berikut ini yang keduanya tergolong konduktor listrik yang baik adalah...',
      options: [
        'karet gelang dan plastik',
        'kayu kering dan kaca',
        'kertas karton dan kain wol',
        'tembaga dan besi'
      ],
      answer: 'D',
      hint: 'Konduktor umumnya berupa bahan logam yang digunakan untuk kabel atau penghantar.',
      solution: '**Konsep:** Konduktor listrik adalah bahan yang mudah menghantarkan arus listrik, umumnya berupa logam, sedangkan isolator adalah bahan yang sulit menghantarkan listrik.\n\n**Analisis:** Tembaga dan besi merupakan bahan logam yang memiliki elektron bebas sehingga mudah menghantarkan arus listrik. Oleh karena itu, keduanya tergolong konduktor yang baik dan sering digunakan sebagai kabel atau penghantar. Karet, plastik, kayu kering, kaca, kertas karton, dan kain wol tidak mudah menghantarkan listrik sehingga termasuk isolator dan dimanfaatkan sebagai pembungkus atau pegangan alat listrik.\n\n**Kesimpulan:** Pasangan bahan yang keduanya merupakan konduktor listrik yang baik adalah tembaga dan besi.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Di antara benda-benda di dalam kotak pensil berikut, benda yang dapat ditarik kuat oleh magnet adalah...',
      options: ['penjepit kertas dari besi', 'penggaris plastik', 'penghapus karet', 'pensil kayu'],
      answer: 'A',
      hint: 'Pilih benda yang terbuat dari bahan feromagnetik seperti besi atau baja.',
      solution: '**Konsep:** Benda magnetik adalah benda yang dapat ditarik oleh magnet, biasanya terbuat dari bahan feromagnetik seperti besi, baja, nikel, atau kobalt.\n\n**Analisis:** Penjepit kertas dari besi terbuat dari logam feromagnetik sehingga dapat ditarik kuat oleh magnet. Penggaris plastik, penghapus karet, dan pensil kayu terbuat dari bahan nonmagnetik yang tidak dapat ditarik oleh magnet. Karena itu, hanya penjepit kertas dari besi yang memenuhi syarat sebagai benda yang dapat ditarik kuat oleh magnet.\n\n**Kesimpulan:** Benda di dalam kotak pensil yang dapat ditarik kuat oleh magnet adalah penjepit kertas dari besi.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Apabila kutub utara sebuah magnet batang didekatkan dengan kutub selatan magnet batang lainnya, yang akan terjadi adalah...',
      options: [
        'kedua magnet tolak-menolak',
        'kedua magnet diam dan kehilangan sifat magnetnya',
        'kedua magnet saling tarik-menarik',
        'kedua kutub berubah menjadi kutub yang sama'
      ],
      answer: 'C',
      hint: 'Ingat sifat kutub magnet yang berlawanan jenis.',
      solution: '**Konsep:** Kutub magnet yang sejenis apabila didekatkan akan tolak-menolak, sedangkan kutub yang berlawanan jenis akan tarik-menarik.\n\n**Analisis:** Kutub utara dan kutub selatan adalah dua kutub yang berlawanan jenis. Ketika kutub utara sebuah magnet batang didekatkan dengan kutub selatan magnet batang lainnya, kedua kutub tersebut akan saling tarik-menarik. Peristiwa ini sesuai dengan sifat kutub magnet yang berlawanan jenis saling menarik. Magnet tidak kehilangan sifat kemagnetannya dan kutubnya tidak berubah menjadi sama hanya karena didekatkan.\n\n**Kesimpulan:** Kutub utara yang didekatkan dengan kutub selatan akan saling tarik-menarik.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pembungkus bagian luar kabel listrik di rumah terbuat dari plastik atau karet karena bahan tersebut berfungsi sebagai...',
      options: [
        'penghantar arus agar lampu menyala lebih terang',
        'isolator sehingga aman disentuh dan mencegah sengatan listrik',
        'sumber listrik cadangan saat baterai habis',
        'penguat gaya tarik magnet pada kabel'
      ],
      answer: 'B',
      hint: 'Plastik dan karet tidak menghantarkan arus listrik.',
      solution: '**Konsep:** Isolator listrik adalah bahan yang tidak mudah menghantarkan arus listrik sehingga digunakan untuk melindungi pengguna dari sengatan listrik.\n\n**Analisis:** Kabel listrik di rumah umumnya terbuat dari kawat tembaga di bagian dalam sebagai penghantar arus. Bagian luar kabel dilapisi plastik atau karet yang bersifat isolator. Lapisan ini menahan arus listrik tetap berada di dalam kawat sehingga kabel aman disentuh dan tidak menimbulkan sengatan listrik. Plastik dan karet bukan penghantar arus, bukan sumber listrik cadangan, dan tidak memperkuat gaya tarik magnet.\n\n**Kesimpulan:** Plastik atau karet pada pembungkus luar kabel berfungsi sebagai isolator agar aman disentuh dan mencegah sengatan listrik.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Perhatikan gambar rangkaian dua lampu yang dihubungkan ke baterai V berikut. Lampu L₁ dan L₂ terpasang berurutan dalam satu jalur kabel. Jika lampu L₁ dilepas dari dudukannya sehingga jalurnya terputus, yang terjadi pada lampu L₂ adalah...',
      options: [
        'menyala jauh lebih terang dari semula',
        'ikut padam karena aliran listrik tidak membentuk lintasan tertutup',
        'tetap menyala dengan terang yang sama',
        'berkedip beberapa kali lalu tetap menyala'
      ],
      answer: 'B',
      hint: 'Rangkaian seri hanya memiliki satu jalur; jika satu bagian terbuka, arus tidak dapat mengalir.',
      solution: '**Konsep:** Pada rangkaian seri, komponen-komponen listrik disusun berurutan dalam satu jalur sehingga arus listrik hanya memiliki satu lintasan.\n\n**Analisis:** Lampu L₁ dan L₂ terpasang seri dalam satu jalur kabel menuju baterai. Arus listrik mengalir melalui L₁ kemudian L₂ sebelum kembali ke baterai. Jika L₁ dilepas dari dudukannya, jalur rangkaian menjadi terputus atau terbuka. Arus listrik tidak dapat mengalir melewati lintasan yang terbuka tersebut, sehingga lampu L₂ juga ikut padam. Lampu L₂ tidak mungkin tetap menyala atau menyala lebih terang karena tidak ada arus yang sampai kepadanya.\n\n**Kesimpulan:** Karena rangkaian tersusun seri, melepas L₁ membuat lintasan terbuka sehingga lampu L₂ ikut padam.\n\nJawaban: **B**.',
      visual: {
        type: 'circuit',
        props: {
          title: 'Rangkaian Dua Lampu',
          caption: 'Baterai V dihubungkan dengan lampu L₁ dan L₂',
          mode: 'series',
          batteryLabel: 'V',
          resistors: ['L₁', 'L₂']
        }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Tina merangkai baterai, kabel, dan sebuah bola lampu, tetapi lampu belum menyala karena salah satu ujung kabel tidak menempel pada kutub negatif baterai. Kondisi rangkaian Tina disebut...',
      options: [
        'rangkaian tertutup sehingga arus listrik tertahan di lampu',
        'rangkaian paralel yang kelebihan tegangan',
        'rangkaian terbuka sehingga arus listrik belum dapat mengalir',
        'rangkaian seri yang kekurangan isolator'
      ],
      answer: 'C',
      hint: 'Arus listrik membutuhkan jalur utuh yang tersambung dari satu kutub baterai ke kutub lainnya.',
      solution: '**Konsep:** Arus listrik dapat mengalir dalam rangkaian tertutup, yaitu rangkaian yang jalurnya tersambung utuh dari satu kutub sumber listrik ke kutub lainnya.\n\n**Analisis:** Tina telah merangkai baterai, kabel, dan lampu, tetapi salah satu ujung kabel tidak menempel pada kutub negatif baterai. Akibatnya lintasan listrik tidak tersambung secara utuh. Kondisi rangkaian yang terputus seperti ini disebut rangkaian terbuka. Karena rangkaian terbuka, arus listrik belum dapat mengalir sehingga lampu tidak menyala. Kondisi ini bukan rangkaian tertutup, bukan kelebihan tegangan, dan bukan kekurangan isolator.\n\n**Kesimpulan:** Rangkaian Tina disebut rangkaian terbuka karena ujung kabel yang terlepas membuat jalur listrik terputus dan arus tidak dapat mengalir.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Saat sebatang magnet dicelupkan ke dalam wadah berisi serbuk besi lalu diangkat, serbuk besi paling banyak menempel pada bagian...',
      options: [
        'kedua ujung kutub magnet',
        'tepat di bagian tengah batang magnet',
        'hanya di sisi sebelah kiri magnet saja',
        'merata sama tebal di seluruh permukaan magnet'
      ],
      answer: 'A',
      hint: 'Di mana letak gaya tarik terbesar sebuah magnet batang?',
      solution: '**Konsep:** Gaya tarik magnet paling kuat berada pada kedua ujung kutubnya, yaitu kutub utara dan kutub selatan.\n\n**Analisis:** Ketika batang magnet dicelupkan ke dalam serbuk besi lalu diangkat, serbuk besi paling banyak menempel pada kedua ujung magnet karena di bagian itulah garis-garis gaya magnet paling rapat dan gaya tariknya paling besar. Di bagian tengah batang magnet, gaya magnetnya paling lemah sehingga serbuk besi yang menempel paling sedikit. Serbuk besi tidak menempel hanya pada satu sisi maupun merata di seluruh permukaan.\n\n**Kesimpulan:** Serbuk besi paling banyak menempel pada kedua ujung kutub magnet.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Bayu melilitkan kawat tembaga berisolasi pada sebatang paku besi lalu menempelkan kedua ujung kawat ke kutub baterai. Paku tersebut dapat menarik beberapa jarum pentul, namun saat kawat dilepas dari baterai jarum langsung berjatuhan. Cara pembuatan magnet yang dilakukan Bayu disebut...',
      options: ['menggosok searah', 'induksi magnet tetap', 'pendinginan logam', 'elektromagnet'],
      answer: 'D',
      hint: 'Cara ini memanfaatkan aliran arus listrik untuk menimbulkan sifat magnet sementara.',
      solution: '**Konsep:** Elektromagnet adalah magnet yang dibuat dengan mengalirkan arus listrik melalui kumparan kawat yang dililitkan pada inti besi atau baja.\n\n**Analisis:** Bayu melilitkan kawat tembaga berisolasi pada paku besi lalu menghubungkan kedua ujung kawat ke baterai. Ketika arus listrik mengalir melalui lilitan, paku berubah menjadi magnet dan dapat menarik jarum pentul. Saat kawat dilepas dari baterai, arus berhenti mengalir sehingga sifat kemagnetannya hilang dan jarum berjatuhan. Sifat magnet sementara yang ditimbulkan oleh arus listrik ini merupakan ciri elektromagnet, bukan menggosok, induksi magnet tetap, atau pendinginan logam.\n\n**Kesimpulan:** Cara pembuatan magnet yang dilakukan Bayu disebut elektromagnet.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Peralatan rumah tangga berikut ini yang bekerja dengan mengubah energi listrik menjadi energi gerak dengan bantuan magnet dan kumparan di dalam motornya adalah...',
      options: ['kipas angin', 'setrika listrik', 'penanak nasi', 'lampu pijar'],
      answer: 'A',
      hint: 'Alat manakah yang memiliki bagian berputar untuk menghasilkan hembusan angin?',
      solution: '**Konsep:** Motor listrik mengubah energi listrik menjadi energi gerak dengan memanfaatkan interaksi antara arus listrik pada kumparan dan medan magnet.\n\n**Analisis:** Kipas angin memiliki motor listrik berisi magnet dan kumparan. Ketika dialiri arus listrik, kumparan berputar karena gaya magnet sehingga baling-baling kipas ikut berputar dan menghasilkan hembusan angin. Perubahan energinya adalah dari energi listrik menjadi energi gerak. Setrika listrik dan penanak nasi mengubah energi listrik menjadi energi panas, sedangkan lampu pijar mengubah energi listrik menjadi energi cahaya dan panas.\n\n**Kesimpulan:** Peralatan rumah tangga yang bekerja dengan mengubah energi listrik menjadi energi gerak menggunakan magnet dan kumparan adalah kipas angin.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Perhatikan skema tiga lampu L₁, L₂, dan L₃ yang dihubungkan ke baterai 3 V seperti pada gambar. Jika lampu L₂ tiba-tiba putus sehingga tidak dapat mengalirkan arus, keadaan lampu lainnya adalah...',
      options: [
        'hanya L₁ saja yang tetap menyala',
        'hanya L₃ saja yang tetap menyala',
        'semua lampu ikut padam bersamaan',
        'L₁ dan L₃ tetap menyala karena memiliki cabang tersendiri'
      ],
      answer: 'D',
      hint: 'Perhatikan bahwa setiap lampu tersambung pada jalurnya masing-masing ke baterai.',
      solution: '**Konsep:** Pada rangkaian paralel, setiap komponen listrik terhubung pada cabang tersendiri sehingga memiliki jalur arus yang terpisah dari komponen lain.\n\n**Analisis:** Skema menunjukkan lampu L₁, L₂, dan L₃ disusun paralel dan masing-masing terhubung ke baterai 3 V melalui cabangnya sendiri. Arus listrik terbagi ke setiap cabang. Jika lampu L₂ putus dan tidak dapat mengalirkan arus, hanya cabang L₂ yang terputus, sedangkan cabang L₁ dan L₃ tetap tersambung membentuk rangkaian tertutup. Oleh karena itu, L₁ dan L₃ tetap menyala, berbeda dengan rangkaian seri yang semua lampunya akan padam bila satu lampu putus.\n\n**Kesimpulan:** Karena tersusun paralel dengan cabang masing-masing, L₁ dan L₃ tetap menyala ketika L₂ putus.\n\nJawaban: **D**.',
      visual: {
        type: 'circuit',
        props: {
          title: 'Skema Tiga Lampu',
          caption: 'Baterai 3 V dengan lampu L₁, L₂, dan L₃',
          mode: 'parallel',
          batteryLabel: '3 V',
          resistors: ['L₁', 'L₂', 'L₃']
        }
      }
    }),
    soal({
      level: 'Tantangan',
      q: 'Edo ingin membuat sebuah paku baja menjadi magnet sederhana tanpa menggunakan baterai. Ia menyiapkan sebuah magnet batang tetap. Langkah yang tepat agar paku baja menjadi magnet adalah...',
      options: [
        'menggosok paku dengan magnet secara bolak-balik secepat mungkin',
        'membungkus paku dengan plastik lalu mengetuknya ke lantai',
        'menggosokkan satu kutub magnet pada paku secara searah dan berulang-ulang',
        'merendam paku dan magnet bersama-sama di dalam air garam'
      ],
      answer: 'C',
      hint: 'Jika digosok bolak-balik, arah magnet elementer di dalam paku tetap berantakan.',
      solution: '**Konsep:** Membuat magnet dengan cara menggosok dilakukan dengan menggosokkan satu kutub magnet pada batang logam secara searah dan berulang-ulang.\n\n**Analisis:** Paku baja dapat dijadikan magnet dengan menggosokkan salah satu kutub magnet tetap pada paku secara searah dari satu ujung ke ujung lain, kemudian diulang beberapa kali. Gosokan searah membuat susunan magnet elementer di dalam baja menjadi teratur dan sejajar, sehingga paku memiliki sifat kemagnetan. Menggosok bolak-balik justru membuat arah magnet elementer kembali berantakan, sedangkan membungkus dengan plastik atau merendam dalam air garam tidak menghasilkan magnet.\n\n**Kesimpulan:** Langkah yang tepat adalah menggosokkan satu kutub magnet pada paku secara searah dan berulang-ulang.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah magnet batang yang kutub utara dan selatannya sudah ditandai tidak sengaja terjatuh lalu patah menjadi dua bagian sama panjang. Pernyataan yang benar tentang kutub kedua potongan magnet tersebut adalah...',
      options: [
        'masing-masing potongan tetap memiliki kutub utara dan kutub selatan',
        'potongan kiri hanya memiliki kutub utara, potongan kanan hanya kutub selatan',
        'kedua potongan langsung kehilangan seluruh sifat kemagnetannya',
        'kedua potongan berubah menjadi kutub selatan semua'
      ],
      answer: 'A',
      hint: 'Tidak ada magnet yang hanya memiliki satu kutub saja.',
      solution: '**Konsep:** Setiap magnet selalu memiliki dua kutub, yaitu kutub utara dan kutub selatan. Tidak ada magnet yang hanya memiliki satu kutub.\n\n**Analisis:** Magnet tersusun atas magnet-magnet elementer yang memiliki kutub utara dan selatan. Ketika magnet batang patah menjadi dua bagian yang sama panjang, masing-masing potongan tetap tersusun dari magnet elementer yang teratur sehingga menjadi magnet baru yang lengkap. Potongan kiri maupun potongan kanan sama-sama memiliki kutub utara dan kutub selatan. Kedua potongan tidak kehilangan sifat kemagnetannya dan tidak berubah menjadi kutub selatan semua.\n\n**Kesimpulan:** Masing-masing potongan magnet yang patah tetap memiliki kutub utara dan kutub selatan.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Dina meletakkan klip kertas besi di atas selembar kertas karton tipis, lalu menggerakkan magnet di bawah karton tersebut. Ternyata klip kertas ikut bergerak mengikuti gerakan magnet di bawahnya. Percobaan Dina membuktikan bahwa...',
      options: [
        'karton tipis berubah menjadi logam besi saat disentuh magnet',
        'gaya magnet dapat menembus benda tipis yang bersifat nonmagnetik',
        'klip kertas bergerak karena tiupan angin di bawah karton',
        'magnet hanya bekerja apabila menempel langsung pada besi tanpa perantara'
      ],
      answer: 'B',
      hint: 'Karton berada di antara magnet dan klip, namun tarikannya tetap bekerja.',
      solution: '**Konsep:** Gaya magnet dapat menembus benda tipis yang bersifat nonmagnetik, seperti kertas, plastik, atau kain, tanpa kehilangan kemampuannya menarik benda magnetik.\n\n**Analisis:** Klip kertas besi diletakkan di atas kertas karton tipis, sedangkan magnet digerakkan di bawah karton. Karton adalah benda nonmagnetik yang tipis sehingga tidak menghalangi gaya magnet. Magnet masih dapat menarik klip kertas besi dan membuatnya bergerak mengikuti gerakan magnet di bawahnya. Percobaan ini membuktikan bahwa gaya magnet dapat menembus benda tipis nonmagnetik, bukan karena angin atau perubahan karton menjadi logam.\n\n**Kesimpulan:** Percobaan Dina membuktikan bahwa gaya magnet dapat menembus benda tipis yang bersifat nonmagnetik.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Andi merangkai dua lampu secara seri dengan satu baterai, sedangkan Budi merangkai dua lampu identik secara paralel dengan satu baterai serupa. Berdasarkan sifat rangkaian dan penerapannya di rumah, kesimpulan yang paling tepat adalah...',
      options: [
        'lampu Andi lebih terang karena memakai lebih sedikit kabel',
        'rangkaian seri lebih cocok untuk seluruh rumah agar satu sakelar mematikan semua ruangan',
        'lampu pada rangkaian paralel menyala lebih terang dan pemasangan paralel di rumah memungkinkan tiap lampu dimatikan terpisah untuk menghemat listrik',
        'rangkaian paralel membuat semua lampu padam bila salah satu bohlam rusak'
      ],
      answer: 'C',
      hint: 'Bandingkan terangnya nyala dan kemudahan mematikan ruangan secara mandiri.',
      solution: '**Konsep:** Rangkaian seri menghubungkan lampu dalam satu jalur, sedangkan rangkaian paralel menghubungkan setiap lampu pada cabang tersendiri dengan tegangan sumber yang sama.\n\n**Analisis:** Pada rangkaian seri yang dibuat Andi, kedua lampu berbagi tegangan baterai dan arus yang mengalir melalui keduanya sama, sehingga nyala lampu cenderung lebih redup. Jika satu lampu putus, lampu lain ikut padam. Pada rangkaian paralel yang dibuat Budi, setiap lampu mendapat tegangan penuh dari baterai sehingga menyala lebih terang, dan masing-masing lampu memiliki jalur terpisah. Di rumah, pemasangan paralel memungkinkan setiap lampu dimatikan dengan sakelarnya sendiri tanpa memengaruhi ruangan lain sehingga penggunaan listrik lebih hemat.\n\n**Kesimpulan:** Lampu pada rangkaian paralel menyala lebih terang dan pemasangan paralel di rumah memungkinkan tiap lampu dimatikan terpisah untuk menghemat listrik.\n\nJawaban: **C**.'
    })
  ]
});
