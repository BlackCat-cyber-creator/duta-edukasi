import { bab, soal } from '../author.js';

export default bab({
  grade: 4,
  number: 2,
  slug: 'gaya-di-sekitar-kita',
  title: 'Gaya di Sekitar Kita',
  element: 'Pemahaman IPAS (Energi dan Perubahannya): jenis gaya serta pengaruhnya terhadap arah, gerak, dan bentuk benda',
  summary: {
    overview: 'Setiap kali kita mendorong meja, menarik tali timba, mengerem sepeda, atau menjatuhkan bola, kita sedang berhubungan dengan gaya. Bab ini membahas berbagai jenis gaya di sekitar kita—gaya otot, gaya gesek, gaya pegas, gaya magnet, dan gaya gravitasi—serta pengaruh gaya terhadap arah, gerak, dan bentuk benda.',
    coreConcepts: [
      'Pengertian Gaya dan Gaya Otot: Gaya adalah tarikan atau dorongan yang bekerja pada suatu benda. Gaya yang berasal dari tenaga otot manusia atau hewan disebut gaya otot. Contohnya menendang bola, mengangkat tas sekolah, menarik gerobak, dan mengayuh sepeda.',
      'Gaya Gesek dan Cara Mengaturnya: Gaya gesek terjadi ketika dua permukaan benda saling bersentuhan dan arahnya selalu melawan arah gerak benda. Gaya gesek dapat diperbesar agar tidak terpeleset (misalnya alur pada sol sepatu dan ban kendaraan, atau pul pada sepatu bola) dan diperkecil agar benda lebih mudah digerakkan (misalnya memberi oli pada rantai sepeda dan memasang roda pada koper).',
      'Gaya Pegas: Gaya pegas adalah gaya yang dihasilkan oleh benda elastis atau lentur yang ditarik maupun ditekan lalu berusaha kembali ke bentuk asalnya. Contohnya karet ketapel yang ditarik, per pada bolpoin dan kasur pegas, serta busur panah.',
      'Gaya Magnet: Gaya magnet adalah gaya tarik atau tolak dari magnet terhadap benda tertentu tanpa harus bersentuhan langsung. Benda yang ditarik kuat oleh magnet disebut benda magnetis (besi, baja, nikel), sedangkan kayu, plastik, kertas, dan kaca tidak ditarik magnet. Magnet mempunyai kutub utara dan selatan: kutub tidak senama tarik-menarik, sedangkan kutub senama tolak-menolak.',
      'Gaya Gravitasi: Gaya gravitasi bumi adalah gaya tarik bumi yang menyebabkan setiap benda selalu jatuh ke bawah menuju permukaan tanah. Karena gaya gravitasi, buah yang terlepas dari ranting jatuh ke tanah, air mengalir ke tempat yang lebih rendah, dan benda tidak melayang ke udara.',
      'Pengaruh Gaya terhadap Benda: Gaya dapat membuat benda diam menjadi bergerak (bola ditendang), benda bergerak menjadi melambat atau berhenti (sepeda direm), mengubah arah gerak benda (bola dipukul balik saat bermain kasti), dan mengubah bentuk benda (plastisin ditekan atau kaleng diremas). Gaya yang searah saling menambah, sedangkan gaya berlawanan arah saling mengurangi.'
    ],
    keyFormulas: [
      { label: 'Gabungan gaya searah', formula: '\\text{Gaya total} = \\text{Gaya } 1 + \\text{Gaya } 2' },
      { label: 'Selisih gaya berlawanan arah', formula: '\\text{Selisih gaya} = \\text{Gaya lebih besar} - \\text{Gaya lebih kecil}' },
      { label: 'Pengaruh gaya pada benda', formula: '\\text{Tarikan atau Dorongan} \\implies \\text{Ubah gerak, arah, atau bentuk}' }
    ],
    workedExamples: [
      {
        title: 'Menghitung selisih gaya berlawanan arah',
        problem: 'Beni mendorong lemari ke kanan dengan gaya 24 N, sementara permukaan lantai memberikan gaya gesek ke kiri sebesar 8 N. Berapa selisih gaya yang menggerakkan lemari ke kanan?',
        solution: 'Karena kedua gaya berlawanan arah, kita kurangkan gaya yang lebih besar dengan gaya yang lebih kecil:\n$24 - 8 = 16\\ \\text{N}$.\nJadi, selisih gaya yang menggerakkan lemari ke kanan adalah **16 N**.'
      },
      {
        title: 'Menggabungkan dua gaya searah melawan satu gaya lain',
        problem: 'Dalam permainan tarik tambang, tim kanan menarik dengan gaya 14 N dan 16 N, sedangkan tim kiri menarik dengan gaya 22 N. Tim mana yang menang dan berapa selisih gayanya?',
        solution: 'Total gaya tim kanan = $14 + 16 = 30\\ \\text{N}$.\nGaya tim kiri = $22\\ \\text{N}$.\nSelisih gaya = $30 - 22 = 8\\ \\text{N}$ ke kanan.\nJadi, **tim kanan** menang dengan selisih **8 N**.'
      },
      {
        title: 'Mengidentifikasi jenis dan pengaruh gaya',
        problem: 'Seorang kiper menangkap bola yang melaju kencang ke arah gawang menggunakan kedua tangannya. Gaya apa yang digunakan dan apa pengaruhnya terhadap bola?',
        solution: 'Kiper menggunakan **gaya otot** tangannya. Pengaruhnya adalah **menghentikan gerak bola** (dari bergerak menjadi diam).'
      }
    ],
    misconceptions: [
      'Mengira magnet dapat menarik semua benda berbahan logam. Kenyataannya, kaleng aluminium, kawat tembaga, atau perhiasan emas tidak ditarik magnet; magnet menarik kuat benda berbahan besi, baja, atau nikel.',
      'Menganggap gaya gesek selalu merugikan karena menghambat gerak. Tanpa gaya gesek, kita akan terpeleset saat berjalan dan sepeda atau mobil tidak bisa direm.',
      'Mengira gaya hanya bisa menggerakkan benda. Gaya juga dapat menghentikan gerak, membelokkan arah gerak, serta mengubah bentuk benda.'
    ],
    tutorTip: 'Cocokkan ciri kejadiannya: tenaga manusia/hewan = gaya otot; dua permukaan bergesekan = gaya gesek; benda lentur memantul = gaya pegas; kutub utara-selatan = gaya magnet; benda jatuh ke bawah = gaya gravitasi.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Kegiatan berikut yang merupakan contoh pemanfaatan gaya otot adalah...',
      options: [
        'jarum kompas selalu menunjuk arah utara',
        'ayah mendorong gerobak berisi pasir',
        'buah kelapa jatuh dari pohonnya',
        'paku besi menempel pada ujung magnet'
      ],
      answer: 'B',
      hint: 'Gaya otot berasal dari tenaga manusia atau hewan.',
      solution: '**Konsep:** Gaya otot adalah gaya yang berasal dari tenaga manusia atau hewan.\n\n**Analisis:** Ayah mendorong gerobak berisi pasir menggunakan tenaga tangan dan kaki, sehingga kegiatan ini memanfaatkan gaya otot. Jarum kompas yang menunjuk utara dan paku yang menempel pada magnet memanfaatkan gaya magnet, sedangkan kelapa yang jatuh dari pohon terjadi karena gaya gravitasi bumi.\n\n**Kesimpulan:** Contoh pemanfaatan gaya otot adalah mendorong gerobak berisi pasir.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Seorang anak menekan dan membentuk adonan plastisin menjadi patung kura-kura. Peristiwa ini membuktikan bahwa gaya dapat...',
      options: [
        'mengubah warna asli benda',
        'membuat benda melayang di udara',
        'menghilangkan massa benda',
        'mengubah bentuk benda'
      ],
      answer: 'D',
      hint: 'Bentuk plastisin sebelum dan sesudah ditekan berbeda.',
      solution: '**Konsep:** Gaya dapat mengubah bentuk benda apabila benda diberi dorongan atau tekanan.\n\n**Analisis:** Plastisin awalnya berupa adonan yang belum berbentuk. Ketika ditekan dan dibentuk dengan tangan, plastisin berubah menjadi patung kura-kura. Perubahan ini menunjukkan pengaruh gaya terhadap bentuk benda. Gaya yang diberikan tidak mengubah warna asli, tidak membuat benda melayang, dan tidak menghilangkan massa plastisin.\n\n**Kesimpulan:** Peristiwa tersebut membuktikan bahwa gaya dapat mengubah bentuk benda.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Ketapel dapat melontarkan batu kecil ketika karetnya ditarik lalu dilepaskan. Gaya yang bekerja pada karet ketapel disebut...',
      options: ['gaya pegas', 'gaya magnet', 'gaya gravitasi', 'gaya gesek'],
      answer: 'A',
      hint: 'Karet merupakan benda lentur (elastis) yang kembali ke bentuk semula.',
      solution: '**Konsep:** Gaya pegas dihasilkan oleh benda lentur atau elastis yang kembali ke bentuk semula setelah ditarik atau ditekan.\n\n**Analisis:** Karet ketapel bersifat elastis. Saat karet ditarik, karet meregang dan menyimpan energi. Ketika dilepaskan, karet kembali ke bentuk semula sambil mendorong batu kecil sehingga batu terlontar. Sifat inilah yang merupakan gaya pegas, bukan gaya magnet, gravitasi, atau gesek.\n\n**Kesimpulan:** Gaya yang bekerja pada karet ketapel disebut gaya pegas.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Daun kering yang terlepas dari rantingnya selalu jatuh ke permukaan tanah karena adanya...',
      options: [
        'gaya dorong dari dalam tanah',
        'gaya pegas pada batang pohon',
        'gaya gravitasi bumi',
        'gaya magnet pada daun'
      ],
      answer: 'C',
      hint: 'Bumi menarik semua benda di dekatnya ke arah bawah.',
      solution: '**Konsep:** Gaya gravitasi bumi adalah gaya tarik bumi yang mengarahkan benda-benda di dekatnya menuju pusat bumi atau ke bawah.\n\n**Analisis:** Daun kering yang terlepas dari ranting tidak lagi ditahan oleh pohon, sehingga ditarik oleh gravitasi bumi dan jatuh ke tanah. Peristiwa ini tidak disebabkan oleh dorongan dari dalam tanah, gaya pegas batang pohon, atau gaya magnet karena daun tidak bersifat magnetis.\n\n**Kesimpulan:** Daun jatuh ke tanah karena adanya gaya gravitasi bumi.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Kelompok benda berikut yang semuanya dapat ditarik oleh magnet adalah...',
      options: [
        'penggaris kayu, karet penghapus, dan gelas kaca',
        'paku besi, jarum jahit, dan penjepit kertas besi',
        'sedotan plastik, kertas lipat, dan saputangan kain',
        'pensil kayu, uang plastik, dan daun kering'
      ],
      answer: 'B',
      hint: 'Magnet menarik kuat benda yang terbuat dari besi atau baja.',
      solution: '**Konsep:** Magnet dapat menarik benda yang terbuat dari bahan magnetis, terutama besi dan baja.\n\n**Analisis:** Paku besi, jarum jahit, dan penjepit kertas besi semuanya terbuat dari besi atau baja sehingga tertarik kuat oleh magnet. Kelompok benda lain terdiri atas kayu, karet, kaca, plastik, kertas, dan kain yang termasuk bahan nonmagnetis sehingga tidak ditarik oleh magnet.\n\n**Kesimpulan:** Kelompok yang semuanya dapat ditarik magnet adalah paku besi, jarum jahit, dan penjepit kertas besi.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah kotak didorong dengan gaya otot ke kanan sebesar 18 N di atas lantai kayu, sementara lantai memberikan gaya gesek ke kiri sebesar 6 N seperti pada gambar. Berapa selisih gaya yang menggerakkan kotak ke kanan?',
      options: ['24 N', '6 N', '12 N', '3 N'],
      answer: 'C',
      hint: 'Gaya dorong dan gaya gesek arahnya berlawanan, sehingga dikurangkan.',
      solution: '**Diketahui:** Gaya dorong ke kanan $F_1 = 18\\ \\text{N}$ dan gaya gesek ke kiri $F_2 = 6\\ \\text{N}$.\n\n**Ditanya:** Selisih atau resultan gaya yang menggerakkan kotak ke kanan.\n\n**Langkah Penyelesaian:**\n1. Karena kedua gaya bekerja pada garis yang sama tetapi berlawanan arah, resultannya adalah selisih kedua gaya:\n$$F = F_1 - F_2$$\n2. Substitusikan besar masing-masing gaya:\n$$F = 18\\ \\text{N} - 6\\ \\text{N} = 12\\ \\text{N}$$\n3. Karena gaya ke kanan lebih besar, resultan berarah ke kanan.\n\n**Kesimpulan:** Selisih gaya yang menggerakkan kotak adalah $12\\ \\text{N}$ ke kanan.\n\nJawaban: **C**.',
      visual: {
        type: 'force',
        props: {
          title: 'Gaya Dorong dan Gaya Gesek',
          bodyLabel: 'kotak',
          forces: [
            { dir: 'right', label: 'dorong 18 N' },
            { dir: 'left', label: 'gesek 6 N' }
          ]
        }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Sol sepatu sepak bola dibuat memiliki pul atau tonjolan di bagian bawahnya. Tujuan utama bentuk sol seperti ini adalah...',
      options: [
        'memperkecil gaya gesek agar pemain mudah tergelincir',
        'mengurangi massa sepatu ketika dibawa berlari',
        'memperbesar gaya gesek agar pemain tidak terpeleset di rumput lapangan',
        'menghilangkan gaya gravitasi saat pemain melompat'
      ],
      answer: 'C',
      hint: 'Permukaan kasar atau bergerigi menambah cengkeraman terhadap tanah.',
      solution: '**Konsep:** Gaya gesek dapat diperbesar dengan membuat permukaan benda lebih kasar atau bergerigi.\n\n**Analisis:** Pul atau tonjolan pada sol sepatu bola membuat permukaan bawah sepatu tidak rata sehingga mencengkeram rumput lebih kuat. Dengan demikian gaya gesek antara sepatu dan lapangan menjadi lebih besar dan pemain tidak mudah terpeleset. Tonjolan tersebut tidak mengurangi massa sepatu dan tidak menghilangkan gaya gravitasi.\n\n**Kesimpulan:** Tujuan utama pul pada sol sepatu adalah memperbesar gaya gesek agar pemain tidak terpeleset.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Ayah memasang roda kecil di bagian bawah lemari kayu yang berat sebelum memindahkannya ke sudut kamar. Pemasangan roda memudahkan pemindahan karena...',
      options: [
        'roda menghilangkan gaya gravitasi pada lemari',
        'roda membuat permukaan lantai menjadi lebih kasar',
        'roda mengurangi jumlah barang di dalam lemari',
        'roda memperkecil gaya gesek antara lemari dan lantai'
      ],
      answer: 'D',
      hint: 'Benda yang menggelinding bergesekan jauh lebih kecil daripada benda yang digeser.',
      solution: '**Konsep:** Gaya gesek gelinding jauh lebih kecil daripada gaya gesek geser.\n\n**Analisis:** Tanpa roda, lemari harus digeser sehingga alas kayu bergesekan langsung dengan lantai dan gaya geseknya besar. Setelah dipasangi roda, lemari menggelinding dan kontak dengan lantai berubah menjadi gelinding, sehingga gaya gesek yang melawan dorongan menjadi jauh lebih kecil. Roda tidak menghilangkan gravitasi, tidak membuat lantai lebih kasar, dan tidak mengurangi isi lemari.\n\n**Kesimpulan:** Pemasangan roda memudahkan pemindahan karena memperkecil gaya gesek antara lemari dan lantai.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Saat bermain bola kasti, bola yang melambung datang ke arah pemukul lalu dipukul menggunakan tongkat kayu sehingga berbalik arah menuju lapangan. Peristiwa ini menunjukkan bahwa gaya dapat...',
      options: [
        'mengubah wujud bola menjadi gas',
        'mengubah arah gerak benda',
        'menghilangkan berat bola',
        'membuat bola tetap diam selamanya'
      ],
      answer: 'B',
      hint: 'Perhatikan perubahan jalur terbang bola sebelum dan sesudah dipukul.',
      solution: '**Konsep:** Gaya dapat mengubah arah gerak suatu benda.\n\n**Analisis:** Bola kasti semula melambung menuju ke arah pemukul. Ketika dipukul dengan tongkat kayu, bola mendapat gaya dari tongkat sehingga berbalik arah menuju lapangan. Perubahan jalur terbang bola ini menunjukkan gaya mengubah arah gerak benda, bukan mengubah wujud, menghilangkan berat, atau membuat bola diam selamanya.\n\n**Kesimpulan:** Peristiwa tersebut menunjukkan bahwa gaya dapat mengubah arah gerak benda.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Ketika kutub utara sebuah magnet batang didekatkan pada kutub utara magnet batang lainnya, yang akan terjadi adalah kedua magnet...',
      options: [
        'saling tolak-menolak',
        'saling tarik-menarik dengan kuat',
        'menyatu secara permanen',
        'kehilangan semua sifat kemagnetannya'
      ],
      answer: 'A',
      hint: 'Ingat aturan interaksi kutub senama pada magnet.',
      solution: '**Konsep:** Kutub-kutub magnet yang senama akan saling tolak-menolak, sedangkan kutub yang tidak senama akan saling tarik-menarik.\n\n**Analisis:** Kutub utara magnet pertama didekatkan dengan kutub utara magnet kedua. Karena kedua kutub tersebut senama, medan magnet di antara keduanya saling menolak sehingga kedua magnet terdorong saling menjauh. Magnet tidak menyatu permanen dan sifat kemagnetannya tidak hilang hanya karena didekatkan.\n\n**Kesimpulan:** Kedua magnet akan saling tolak-menolak.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Dalam permainan tarik tambang pada gambar, Ani menarik peti ke kanan dengan gaya 15 N dan Budi ikut menarik ke kanan dengan gaya 20 N. Sementara itu, Ciko menarik peti ke kiri dengan gaya 25 N. Ke arah mana peti bergerak dan berapa selisih gayanya?',
      options: [
        'ke kanan dengan selisih 10 N',
        'ke kiri dengan selisih 10 N',
        'ke kanan dengan selisih 60 N',
        'peti tetap diam karena gayanya sama besar'
      ],
      answer: 'A',
      hint: 'Jumlahkan dulu gaya Ani dan Budi yang searah ke kanan, lalu kurangkan dengan gaya Ciko ke kiri.',
      solution: '**Diketahui:** Gaya ke kanan: Ani $15\\ \\text{N}$ dan Budi $20\\ \\text{N}$. Gaya ke kiri: Ciko $25\\ \\text{N}$.\n\n**Ditanya:** Arah gerak peti dan selisih gayanya.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan gaya-gaya yang searah, yaitu gaya ke kanan:\n$$F_{\\text{kanan}} = 15\\ \\text{N} + 20\\ \\text{N} = 35\\ \\text{N}$$\n2. Bandingkan dengan total gaya ke kiri, lalu hitung selisihnya:\n$$F_{\\text{resultan}} = F_{\\text{kanan}} - F_{\\text{kiri}} = 35\\ \\text{N} - 25\\ \\text{N} = 10\\ \\text{N}$$\n3. Karena gaya ke kanan lebih besar daripada gaya ke kiri, resultan berarah ke kanan.\n\n**Kesimpulan:** Peti bergerak ke kanan dengan selisih gaya $10\\ \\text{N}$.\n\nJawaban: **A**.',
      visual: {
        type: 'force',
        props: {
          title: 'Gaya Tarik pada Peti',
          bodyLabel: 'peti',
          forces: [
            { dir: 'right', label: 'Ani 15 N' },
            { dir: 'right', label: 'Budi 20 N' },
            { dir: 'left', label: 'Ciko 25 N' }
          ]
        }
      }
    }),
    soal({
      level: 'Tantangan',
      q: 'Rani meluncurkan mobil mainan dari papan miring yang sama tinggi menuju tiga permukaan lintasan: lantai keramik licin, karpet berbulu, dan lintasan berpasir. Mobil mainan melaju paling jauh di lantai keramik karena...',
      options: [
        'lantai keramik menarik mobil dengan gaya magnet',
        'gaya gravitasi di atas karpet menjadi jauh lebih besar',
        'mobil mainan bertambah berat saat melewati pasir',
        'gaya gesek pada lantai keramik paling kecil'
      ],
      answer: 'D',
      hint: 'Permukaan yang paling halus menghambat gerak paling sedikit.',
      solution: '**Konsep:** Gaya gesek menghambat gerak benda, dan besarnya dipengaruhi oleh kekasaran permukaan.\n\n**Analisis:** Ketiga lintasan dilewati mobil mainan dengan keadaan awal yang sama dari papan miring. Lantai keramik licin memiliki permukaan paling halus, sehingga gaya gesek yang menghambat roda mobil paling kecil. Akibatnya mobil kehilangan kecepatan paling lambat dan meluncur paling jauh dibandingkan di karpet berbulu atau pasir. Lantai keramik tidak menarik mobil dengan magnet dan berat mobil tidak berubah.\n\n**Kesimpulan:** Mobil melaju paling jauh di lantai keramik karena gaya gesek di permukaannya paling kecil.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah karet gelang digantung lalu diberi beban 100 gram sehingga bertambah panjang 2 cm. Jika beban diganti dengan beban yang lebih berat yaitu 300 gram (selama karet tidak putus), perubahan panjang karet yang paling mungkin adalah...',
      options: [
        'berkurang menjadi kurang dari 2 cm',
        'bertambah lebih panjang daripada 2 cm',
        'tetap tepat 2 cm tidak berubah',
        'karet langsung memendek menjadi kaku'
      ],
      answer: 'B',
      hint: 'Semakin besar gaya tarikan pada benda elastis, semakin besar regangannya.',
      solution: '**Konsep:** Pada benda elastis seperti karet, semakin besar gaya tarik yang diberikan, semakin besar pertambahan panjang atau regangannya.\n\n**Analisis:** Beban $300\\ \\text{gram}$ lebih berat daripada beban $100\\ \\text{gram}$, sehingga gaya tarik yang bekerja pada karet gelang juga lebih besar. Karet yang masih elastis akan meregang lebih panjang daripada pertambahan $2\\ \\text{cm}$ sebelumnya. Panjang karet tidak berkurang, tidak tetap sama, dan tidak langsung menjadi kaku.\n\n**Kesimpulan:** Perubahan panjang karet paling mungkin bertambah lebih panjang daripada $2\\ \\text{cm}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Dua lembar kertas yang ukuran dan massanya sama dijatuhkan bersamaan dari ketinggian yang sama: lembar pertama dibiarkan terbuka lebar, sedangkan lembar kedua diremas menjadi gumpalan kecil. Kertas yang diremas menyentuh lantai lebih dahulu karena...',
      options: [
        'massa kertas yang diremas berubah menjadi lebih besar',
        'gaya gravitasi tidak bekerja pada kertas yang terbuka',
        'kertas yang diremas memperoleh gaya magnet dari lantai',
        'hambatan gesekan udara pada kertas terbuka lebih besar sehingga memperlambat jatuhnya'
      ],
      answer: 'D',
      hint: 'Permukaan yang lebar mengenai lebih banyak udara saat jatuh.',
      solution: '**Konsep:** Benda yang bergerak di udara mengalami hambatan atau gaya gesek udara yang bergantung pada luas permukaannya.\n\n**Analisis:** Kedua lembar kertas memiliki massa dan ketinggian awal yang sama, sehingga gaya gravitasi yang bekerja sama besar. Namun, kertas yang dibiarkan terbuka memiliki permukaan luas sehingga menabrak lebih banyak udara dan mengalami hambatan udara lebih besar. Hambatan ini memperlambat jatuhnya kertas terbuka, sedangkan kertas gumpalan memiliki hambatan lebih kecil sehingga lebih cepat mencapai lantai.\n\n**Kesimpulan:** Kertas yang diremas jatuh lebih dahulu karena hambatan gesekan udara pada kertas terbuka lebih besar.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah sepeda sedang melaju lurus ke depan di jalan datar. Sebelum berbelok di tikungan jalan, pengendara memutar setang ke kiri sambil menarik tuas rem perlahan. Peristiwa ini menunjukkan bahwa gaya dapat...',
      options: [
        'mengubah arah gerak sekaligus memperlambat gerak benda',
        'mengubah bentuk sepeda menjadi lebih ringan',
        'menghilangkan gaya gravitasi di tikungan jalan',
        'bekerja tanpa sentuhan pada rantai sepeda'
      ],
      answer: 'A',
      hint: 'Memutar setang mengubah arah; menarik rem mengubah kelajuan sepeda.',
      solution: '**Konsep:** Gaya dapat mengubah arah gerak benda dan dapat pula memperlambat atau mempercepat gerak benda.\n\n**Analisis:** Memutar setang sepeda ke kiri memberikan gaya yang membelokkan sepeda sehingga arah geraknya berubah ke kiri. Menarik tuas rem menimbulkan gaya gesek pada roda yang melawan arah gerak sehingga sepeda diperlambat. Peristiwa ini tidak mengubah bentuk sepeda, tidak menghilangkan gravitasi, dan gaya pada rem bekerja melalui gesekan.\n\n**Kesimpulan:** Gaya dapat mengubah arah gerak sekaligus memperlambat gerak benda.\n\nJawaban: **A**.'
    })
  ]
});
