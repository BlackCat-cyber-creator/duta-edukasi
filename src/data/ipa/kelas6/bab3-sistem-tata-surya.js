import { bab, soal } from '../author.js';

export default bab({
  grade: 6,
  number: 3,
  slug: 'sistem-tata-surya',
  title: 'Sistem Tata Surya dan Karakteristik Planet',
  element: 'Pemahaman IPAS: sistem tata surya dan karakteristik benda langit',
  summary: {
    overview: 'Ketika menatap langit malam, kita melihat Bulan, bintang-bintang, dan terkadang kilatan cahaya meteor. Bumi tempat kita tinggal hanyalah satu dari delapan planet yang mengelilingi Matahari dalam sistem tata surya. Bab ini membahas Matahari sebagai pusat tata surya, urutan dan ciri delapan planet (planet dalam berbatu vs planet luar gas dan es), satelit alami, asteroid, komet, meteoroid-meteor-meteorit, serta peran gravitasi menjaga orbit planet.',
    coreConcepts: [
      'Matahari sebagai Pusat Tata Surya: Tata surya adalah susunan benda langit yang terikat gravitasi dan bergerak mengelilingi Matahari. Matahari tergolong bintang karena memancarkan cahaya dan panas sendiri dari reaksi fusi nuklir di intinya. Karena massanya jauh lebih besar daripada gabungan seluruh planet, gaya gravitasi Matahari sangat kuat sehingga mengikat semua anggota tata surya tetap pada orbitnya.',
      'Urutan Planet dan Pengelompokannya: Delapan planet berurutan dari terdekat ke Matahari adalah Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, dan Neptunus. Sabuk asteroid memisahkan dua kelompok besar: planet dalam (Merkurius, Venus, Bumi, Mars) berukuran relatif kecil dengan permukaan batuan padat; planet luar (Jupiter, Saturnus, Uranus, Neptunus) berukuran raksasa, dengan Jupiter dan Saturnus sebagai raksasa gas serta Uranus dan Neptunus sebagai raksasa es.',
      'Karakteristik Utama Delapan Planet: Merkurius planet terkecil dan terdekat dengan Matahari serta hampir tanpa atmosfer. Venus adalah planet terpanas karena atmosfer karbon dioksida yang sangat tebal memerangkap panas, dan berotasi searah jarum jam (berlawanan dengan kebanyakan planet). Bumi memiliki air cair dan atmosfer kaya oksigen sehingga mendukung kehidupan. Mars dijuluki planet merah karena permukaannya kaya oksida besi. Jupiter planet terbesar; Saturnus bercincin es dan batuan yang paling jelas; Uranus berwarna biru kehijauan dengan sumbu rotasi sangat miring; Neptunus planet terjauh berwarna biru gelap dengan angin sangat kencang.',
      'Satelit Alami dan Sabuk Asteroid: Satelit alami adalah benda langit yang mengelilingi sebuah planet dan tidak memancarkan cahaya sendiri, melainkan memantulkan cahaya Matahari. Contohnya Bulan milik Bumi, Phobos dan Deimos milik Mars, Ganymede milik Jupiter, dan Titan milik Saturnus. Asteroid adalah benda langit berbatu berukuran lebih kecil daripada planet yang sebagian besar mengorbit di sabuk asteroid antara orbit Mars dan Jupiter.',
      'Komet, Meteoroid, Meteor, dan Meteorit: Komet tersusun atas es, debu, dan gas beku; saat mendekati Matahari, esnya menguap membentuk koma dan ekor bercahaya yang selalu mengarah menjauhi Matahari karena dorongan angin surya. Meteoroid adalah pecahan batu atau logam kecil yang melayang di ruang angkasa. Ketika memasuki atmosfer bumi dan terbakar akibat gesekan udara hingga berpijar, benda itu disebut meteor (sering dijuluki bintang jatuh). Sisa batuan yang tidak habis terbakar dan jatuh mencapai permukaan bumi disebut meteorit.',
      'Gravitasi Menjaga Orbit Planet: Setiap planet memiliki gerak maju yang cenderung lurus sekaligus menerima gaya tarik gravitasi dari Matahari ke arah pusat. Perpaduan gerak maju dan tarikan gravitasi Matahari membuat planet terus bergerak mengelilingi Matahari dalam lintasan elips tanpa jatuh ke Matahari maupun terlempar ke ruang angkasa. Planet yang lebih dekat dengan Matahari menerima tarikan gravitasi lebih kuat sehingga bergerak lebih cepat dan periode orbitnya lebih singkat.'
    ],
    keyFormulas: [
      { label: 'Urutan delapan planet', formula: '\\text{Me} \\to \\text{V} \\to \\text{B} \\to \\text{Ma} \\mid \\text{Sabuk Asteroid} \\mid \\text{J} \\to \\text{S} \\to \\text{U} \\to \\text{N}' },
      { label: 'Perubahan istilah meteoroid', formula: '\\text{Meteoroid (antariksa)} \\to \\text{Meteor (atmosfer)} \\to \\text{Meteorit (permukaan bumi)}' },
      { label: 'Hubungan jarak dan periode orbit', formula: '\\text{Makin dekat Matahari} \\implies \\text{orbit makin singkat}' }
    ],
    workedExamples: [
      {
        title: 'Mengelompokkan planet dalam dan planet luar',
        problem: 'Kelompokkan Mars, Saturnus, Venus, dan Neptunus menjadi planet dalam dan planet luar, lalu jelaskan perbedaan penyusunnya.',
        solution: '**Planet dalam** adalah **Venus dan Mars** karena berada di antara Matahari dan sabuk asteroid; permukaannya tersusun atas **batuan padat**. **Planet luar** adalah **Saturnus dan Neptunus**; ukurannya raksasa dan sebagian besar tersusun atas **gas atau es**.'
      },
      {
        title: 'Membedakan meteoroid, meteor, dan meteorit',
        problem: 'Sebuah pecahan batuan angkasa melayang di luar angkasa, lalu masuk ke atmosfer bumi dan tampak menyala terang sebelum akhirnya tersisa bongkahan batu yang jatuh di padang rumput. Sebutkan nama benda itu pada ketiga tahap tersebut.',
        solution: 'Saat masih melayang di luar angkasa disebut **meteoroid**, saat terbakar berpijar di atmosfer disebut **meteor**, dan sisa batuan yang berhasil jatuh sampai permukaan bumi disebut **meteorit**.'
      },
      {
        title: 'Membandingkan lama revolusi planet',
        problem: 'Merkurius membutuhkan sekitar 88 hari untuk satu kali mengelilingi Matahari, sedangkan Bumi membutuhkan sekitar 365 hari dan Jupiter sekitar 12 tahun. Mengapa periode orbit planet luar jauh lebih lama?',
        solution: 'Karena jarak planet luar ke Matahari jauh lebih besar, **panjang lintasan orbitnya jauh lebih panjang** dan **tarikan gravitasi Matahari lebih lemah** sehingga kelajuan planet di orbitnya lebih lambat.'
      }
    ],
    misconceptions: [
      'Menganggap Merkurius adalah planet terpanas karena paling dekat dengan Matahari. Planet terpanas justru Venus karena atmosfer karbon dioksida yang tebal memerangkap panas melalui efek rumah kaca.',
      'Menganggap "bintang jatuh" adalah bintang sesungguhnya yang jatuh ke bumi. Kilatan cahaya itu adalah meteor, yaitu batuan kecil yang terbakar akibat gesekan udara di atmosfer bumi.',
      'Menganggap ekor komet selalu berada di belakang arah gerak komet. Ekor komet selalu terdorong menjauhi Matahari oleh angin surya dan radiasi Matahari, sehingga saat menjauhi Matahari ekornya justru mengarah ke depan.'
    ],
    tutorTip: 'Hafalkan urutan planet dengan "Me-Ve-Bu-Ma Ju-Sa-U-Ne", dan ingat Sabuk Asteroid tepat di antara Mars dan Jupiter yang memisahkan planet berbatu (dalam) dari raksasa gas dan es (luar).'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Benda langit yang menjadi pusat tata surya dan mampu memancarkan cahaya sendiri adalah...',
      options: ['Matahari', 'Bumi', 'Jupiter', 'Bulan'],
      answer: 'A',
      hint: 'Benda langit yang memancarkan cahaya sendiri disebut bintang.',
      solution: '**Konsep:** Tata surya tersusun dari Matahari sebagai pusat dan benda-benda langit lain seperti planet, satelit, asteroid, meteoroid, dan komet yang mengelilinginya.\n\n**Analisis:** Benda langit yang mampu memancarkan cahaya sendiri disebut bintang. Matahari adalah bintang yang menjadi pusat tata surya dan memancarkan cahaya serta panas melalui reaksi fusi nuklir di dalamnya. Bumi, Jupiter, dan planet lain tidak memancarkan cahaya sendiri, melainkan hanya memantulkan cahaya Matahari. Bulan juga hanya memantulkan cahaya Matahari dan mengelilingi Bumi sebagai satelit alami.\n\n**Kesimpulan:** Benda langit yang menjadi pusat tata surya dan memancarkan cahaya sendiri adalah Matahari.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Kelompok planet dalam yang tersusun atas batuan padat secara berurutan dari yang terdekat dengan Matahari adalah...',
      options: [
        'Jupiter, Saturnus, Uranus, Neptunus',
        'Venus, Merkurius, Mars, Bumi',
        'Bumi, Mars, Jupiter, Saturnus',
        'Merkurius, Venus, Bumi, Mars'
      ],
      answer: 'D',
      hint: 'Keempat planet ini berada di sebelah dalam sabuk asteroid.',
      solution: '**Konsep:** Planet dalam adalah empat planet yang berada di bagian dalam sabuk asteroid. Keempatnya berukuran relatif kecil dan tersusun atas batuan padat.\n\n**Analisis:** Urutan planet dari yang terdekat dengan Matahari adalah Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, dan Neptunus. Empat planet pertama yang berada di dalam sabuk asteroid adalah planet dalam, yaitu Merkurius, Venus, Bumi, dan Mars. Kelompok Jupiter, Saturnus, Uranus, dan Neptunus adalah planet luar yang berukuran raksasa dan tersusun atas gas atau es, sedangkan urutan Venus, Merkurius, Mars, Bumi tidak sesuai dengan jaraknya dari Matahari.\n\n**Kesimpulan:** Kelompok planet dalam dari yang terdekat dengan Matahari adalah Merkurius, Venus, Bumi, Mars.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Kumpulan benda langit berbatu yang membentuk sabuk asteroid berada di antara orbit planet...',
      options: [
        'Bumi dan Mars',
        'Mars dan Jupiter',
        'Venus dan Bumi',
        'Jupiter dan Saturnus'
      ],
      answer: 'B',
      hint: 'Sabuk ini menjadi pembatas antara kelompok planet dalam dan planet luar.',
      solution: '**Konsep:** Sabuk asteroid adalah kumpulan benda langit berbatu yang mengorbit Matahari dan menjadi pembatas antara kelompok planet dalam dan planet luar.\n\n**Analisis:** Sabuk asteroid terletak di antara orbit Mars dan Jupiter. Mars adalah planet keempat dan planet terakhir dari kelompok planet dalam, sedangkan Jupiter adalah planet kelima dan planet pertama dari kelompok planet luar. Oleh karena itu, sabuk asteroid tidak berada di antara Bumi dan Mars, Venus dan Bumi, atau Jupiter dan Saturnus, karena planet-planet tersebut berada pada posisi yang berbeda dalam urutan tata surya.\n\n**Kesimpulan:** Sabuk asteroid berada di antara orbit planet Mars dan Jupiter.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Planet terbesar dalam sistem tata surya yang tersusun sebagian besar dari gas dan memiliki Bintik Merah Raksasa adalah...',
      options: ['Saturnus', 'Uranus', 'Jupiter', 'Neptunus'],
      answer: 'C',
      hint: 'Planet ini berada tepat setelah sabuk asteroid.',
      solution: '**Konsep:** Planet luar terdiri atas Jupiter, Saturnus, Uranus, dan Neptunus yang berukuran raksasa dan tersusun sebagian besar dari gas atau es.\n\n**Analisis:** Jupiter adalah planet kelima dari Matahari dan planet terbesar dalam tata surya. Sebagian besar massanya tersusun atas gas hidrogen dan helium, serta memiliki badai raksasa berwarna kemerahan yang disebut Bintik Merah Raksasa. Saturnus terkenal karena cincinnya yang lebar, Uranus berwarna biru kehijauan dengan kemiringan sumbu ekstrem, dan Neptunus berwarna biru dengan angin yang sangat kencang, sehingga ketiganya tidak sesuai dengan ciri planet terbesar dan pemilik Bintik Merah Raksasa.\n\n**Kesimpulan:** Planet terbesar yang tersusun sebagian besar dari gas dan memiliki Bintik Merah Raksasa adalah Jupiter.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Garis cahaya terang di langit malam yang sering disebut "bintang jatuh" sebenarnya terjadi akibat pecahan batu angkasa yang terbakar saat memasuki atmosfer bumi, yang disebut...',
      options: ['meteor', 'komet', 'asteroid', 'satelit'],
      answer: 'A',
      hint: 'Gesekan dengan udara di atmosfer membuat batuan kecil ini berpijar terang.',
      solution: '**Konsep:** Benda langit kecil yang masuk ke atmosfer Bumi akan terbakar akibat gesekan dengan udara dan tampak berpijar seperti bintang jatuh.\n\n**Analisis:** Pecahan batu angkasa yang terbakar dan berpijar terang saat memasuki atmosfer Bumi disebut meteor. Komet adalah benda langit yang tersusun atas es, debu, dan gas beku yang memiliki ekor ketika mendekati Matahari. Asteroid adalah benda langit berbatu yang mengorbit Matahari dalam sabuk asteroid, sedangkan satelit adalah benda langit yang mengelilingi planet. Ketiganya bukan penyebab garis cahaya yang disebut bintang jatuh.\n\n**Kesimpulan:** Pecahan batu angkasa yang terbakar saat memasuki atmosfer Bumi disebut meteor.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Planet-planet terus bergerak mengelilingi Matahari pada lintasan orbitnya dan tidak terlempar lurus ke ruang angkasa karena adanya...',
      options: [
        'tiupan angin dari atmosfer bumi',
        'gaya magnet cincin Saturnus',
        'rotasi bulan yang mengelilingi bumi',
        'gaya tarik gravitasi Matahari yang mengikat gerak planet'
      ],
      answer: 'D',
      hint: 'Matahari memiliki massa jauh paling besar dibandingkan benda lain di tata surya.',
      solution: '**Konsep:** Planet tetap mengorbit Matahari karena perpaduan antara kecenderungan bergerak lurus (inersia) dan gaya gravitasi Matahari yang selalu mengarah ke pusat orbit.\n\n**Analisis:** Matahari memiliki massa yang jauh paling besar di tata surya sehingga gaya gravitasinya sangat kuat. Gaya tarik gravitasi Matahari membelokkan arah gerak planet sehingga lintasannya melengkung membentuk orbit dan planet tidak terlempar lurus ke ruang angkasa. Tiupan angin atmosfer Bumi, gaya magnet cincin Saturnus, dan rotasi Bulan tidak bekerja pada planet-planet sehingga tidak dapat menjelaskan mengapa planet tetap terikat pada orbitnya.\n\n**Kesimpulan:** Planet-planet tetap bergerak pada orbitnya karena adanya gaya tarik gravitasi Matahari yang mengikat gerak mereka.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Perbedaan utama antara kelompok planet dalam dan kelompok planet luar dalam tata surya adalah...',
      options: [
        'planet dalam tidak memiliki gravitasi, sedangkan planet luar memiliki gravitasi',
        'planet dalam memancarkan cahaya sendiri, sedangkan planet luar tidak',
        'planet dalam berukuran kecil dan berbatu padat, sedangkan planet luar berukuran raksasa dan tersusun atas gas atau es',
        'planet dalam semuanya memiliki cincin tebal, sedangkan planet luar tidak'
      ],
      answer: 'C',
      hint: 'Bandingkan ukuran dan bahan penyusun Bumi/Mars dengan Jupiter/Uranus.',
      solution: '**Konsep:** Planet dalam dan planet luar dipisahkan oleh sabuk asteroid dan memiliki ciri fisik yang berbeda.\n\n**Analisis:** Planet dalam (Merkurius, Venus, Bumi, dan Mars) berukuran relatif kecil, memiliki permukaan berbatu padat, dan kepadatan yang tinggi. Planet luar (Jupiter, Saturnus, Uranus, dan Neptunus) berukuran raksasa, tersusun atas gas (Jupiter dan Saturnus) atau es (Uranus dan Neptunus), serta kepadatannya lebih rendah. Semua planet memiliki gravitasi dan hanya memantulkan cahaya Matahari, sehingga pernyataan tentang gravitasi atau cahaya sendiri tidak tepat. Tidak semua planet dalam memiliki cincin tebal.\n\n**Kesimpulan:** Perbedaan utamanya adalah planet dalam berukuran kecil dan berbatu padat, sedangkan planet luar berukuran raksasa dan tersusun atas gas atau es.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Meskipun Merkurius lebih dekat dengan Matahari, suhu permukaan Venus jauh lebih panas daripada Merkurius karena...',
      options: [
        'Venus memancarkan panas dari reaksi nuklir seperti bintang',
        'Venus memiliki atmosfer karbon dioksida yang sangat tebal sehingga memerangkap panas',
        'Merkurius diselimuti es tebal sepanjang tahun',
        'orbit Venus berada lebih dekat ke Matahari daripada orbit Merkurius'
      ],
      answer: 'B',
      hint: 'Ingat fungsi selimut gas yang menahan panas agar tidak keluar kembali ke angkasa.',
      solution: '**Konsep:** Suhu permukaan planet dipengaruhi oleh jarak dari Matahari dan komposisi atmosfernya.\n\n**Analisis:** Meskipun Venus berada lebih jauh dari Matahari daripada Merkurius, Venus memiliki atmosfer yang sangat tebal dan didominasi karbon dioksida. Gas karbon dioksida ini memerangkap panas Matahari melalui efek rumah kaca ekstrem sehingga panas sulit lepas kembali ke angkasa dan suhu permukaan Venus dapat mencapai sekitar $470^\\circ\\text{C}$. Merkurius yang lebih dekat ke Matahari hampir tidak memiliki atmosfer sehingga panasnya cepat lepas kembali ke angkasa. Venus bukan bintang yang memancarkan panas dari reaksi nuklir, dan orbitnya justru lebih jauh daripada orbit Merkurius.\n\n**Kesimpulan:** Venus lebih panas daripada Merkurius karena atmosfer karbon dioksidanya yang sangat tebal memerangkap panas melalui efek rumah kaca.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah komet tersusun atas es, debu, dan gas beku. Ketika komet melintas mendekati Matahari, ciri khas yang tampak adalah...',
      options: [
        'esnya menguap membentuk koma dan ekor bercahaya yang selalu menjauhi Matahari',
        'komet berubah menjadi planet berbatu yang diam di tempat',
        'ekornya selalu menunjuk ke arah Matahari karena tarikan gravitasi',
        'komet membeku lebih keras dan tidak terlihat dari Bumi'
      ],
      answer: 'A',
      hint: 'Panas matahari menguapkan es komet dan angin surya mendorong gasnya.',
      solution: '**Konsep:** Komet tersusun atas es, debu, dan gas beku. Ketika mendekati Matahari, panas Matahari menguapkan es tersebut dan angin surya mendorong gas serta debunya.\n\n**Analisis:** Saat komet melintas mendekati Matahari, es pada inti komet menyublim menjadi gas dan membentuk selubung kabut di sekitar inti yang disebut koma. Gas dan debu yang terdorong oleh radiasi dan angin surya membentuk ekor bercahaya yang selalu menjauhi Matahari, bukan menunjuk ke arah Matahari. Komet tidak berubah menjadi planet berbatu, tidak membeku lebih keras saat mendekati Matahari, dan arah ekornya ditentukan oleh dorongan angin surya, bukan oleh arah gerak komet.\n\n**Kesimpulan:** Ciri khas komet ketika mendekati Matahari adalah esnya menguap membentuk koma dan ekor bercahaya yang selalu menjauhi Matahari.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Urutan penamaan yang benar bagi sebuah batu angkasa sejak masih melayang di luar angkasa, terbakar di atmosfer bumi, hingga sisa batuannya ditemukan jatuh di permukaan bumi adalah...',
      options: [
        'meteorit → meteor → meteoroid',
        'meteor → meteoroid → meteorit',
        'asteroid → komet → meteorit',
        'meteoroid → meteor → meteorit'
      ],
      answer: 'D',
      hint: 'Akhiran "-it" menandakan benda padat yang sudah sampai di tanah (seperti batu/mineral).',
      solution: '**Konsep:** Batu angkasa memiliki nama berbeda sesuai dengan posisinya: di luar angkasa, saat terbakar di atmosfer, dan setelah jatuh ke permukaan Bumi.\n\n**Analisis:** Batu angkasa yang masih melayang di luar angkasa disebut meteoroid. Ketika memasuki atmosfer Bumi dan terbakar akibat gesekan dengan udara sehingga tampak berpijar, benda tersebut disebut meteor. Sisa batu angkasa yang tidak habis terbakar dan jatuh hingga mencapai permukaan Bumi disebut meteorit. Dengan demikian, urutan yang benar adalah meteoroid, lalu meteor, lalu meteorit. Urutan lain seperti meteorit lebih dahulu atau asteroid dan komet tidak sesuai dengan pengertian masing-masing istilah.\n\n**Kesimpulan:** Urutan penamaan yang benar adalah meteoroid, meteor, lalu meteorit.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Perhatikan data perkiraan waktu satu kali mengorbit Matahari bagi empat planet: planet P memerlukan 88 hari, planet Q memerlukan 225 hari, planet R memerlukan 365 hari, dan planet S memerlukan 12 tahun. Berdasarkan keteraturan tata surya, kesimpulan yang paling tepat mengenai jarak planet dari Matahari adalah...',
      options: [
        'planet S adalah yang paling dekat dengan Matahari',
        'planet R berada lebih dekat ke Matahari daripada planet P',
        'urutan dari yang terdekat ke Matahari adalah P, Q, R, lalu S',
        'jarak planet ke Matahari tidak memengaruhi lama waktu orbitnya'
      ],
      answer: 'C',
      hint: 'Makin dekat suatu planet ke Matahari, makin pendek lintasannya dan makin cepat geraknya.',
      solution: '**Diketahui:**\n- Planet P: periode orbit 88 hari\n- Planet Q: periode orbit 225 hari\n- Planet R: periode orbit 365 hari\n- Planet S: periode orbit 12 tahun\n\n**Ditanya:** Kesimpulan tentang urutan jarak planet dari Matahari.\n\n**Langkah Penyelesaian:**\n1. Ingat hukum Kepler: semakin dekat planet ke Matahari, lintasan orbitnya semakin pendek dan geraknya semakin cepat sehingga periode orbitnya semakin singkat.\n2. Bandingkan periode keempat planet. Planet S perlu diubah satuannya agar setara, yaitu $12\\ \\text{tahun} \\approx 12 \\times 365 = 4380\\ \\text{hari}$. Urutan periode dari yang tersingkat adalah P (88 hari), Q (225 hari), R (365 hari), lalu S (sekitar 4380 hari).\n3. Karena periode makin panjang seiring jarak yang makin jauh, urutan jarak dari yang terdekat ke Matahari adalah P, Q, R, lalu S. Planet P setara Merkurius, Q setara Venus, R setara Bumi, dan S setara Jupiter.\n\n**Kesimpulan:** Urutan planet dari yang terdekat ke Matahari adalah P, Q, R, lalu S.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Bulan milik Bumi dan Titan milik Saturnus tampak bercahaya terang ketika diamati di langit malam, namun keduanya tetap digolongkan sebagai satelit alami dan bukan bintang. Alasan ilmiahnya adalah...',
      options: [
        'satelit alami memancarkan cahaya dingin yang berbeda dari cahaya panas bintang',
        'keduanya tidak memancarkan cahaya sendiri melainkan memantulkan cahaya Matahari dan mengorbit planet',
        'keduanya tersusun atas gas pijar berukuran jauh lebih besar daripada Matahari',
        'keduanya diam di tempat dan tidak mengelilingi planet induknya'
      ],
      answer: 'B',
      hint: 'Bandingkan sumber cahaya bintang dengan cara kita melihat bulan dan satelit planet lain.',
      solution: '**Konsep:** Bintang dan satelit alami dibedakan berdasarkan sumber cahayanya dan objek yang dikelilinginya.\n\n**Analisis:** Bintang memancarkan cahaya sendiri karena adanya reaksi fusi nuklir di intinya. Bulan dan Titan bukan bintang, melainkan satelit alami karena tidak memancarkan cahaya sendiri dan bergerak mengelilingi planet induknya. Cahaya terang yang terlihat dari Bumi merupakan pantulan cahaya Matahari oleh permukaan keduanya. Keduanya tidak tersusun atas gas pijar seperti Matahari, tidak diam di tempat, dan tidak memancarkan cahaya dingin sebagai sumber cahaya sendiri.\n\n**Kesimpulan:** Bulan dan Titan digolongkan satelit alami karena tidak memancarkan cahaya sendiri, melainkan memantulkan cahaya Matahari dan mengorbit planet induknya.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah planet raksasa berada di kelompok planet luar, berwarna biru kehijauan pucat karena gas metana di atmosfernya, tergolong raksasa es, serta memiliki sumbu rotasi yang sangat miring hingga tampak menggelinding di orbitnya. Planet yang dimaksud adalah...',
      options: ['Jupiter', 'Saturnus', 'Neptunus', 'Uranus'],
      answer: 'D',
      hint: 'Planet ketujuh dari Matahari ini terkenal dengan kemiringan sumbu rotasinya yang ekstrem.',
      solution: '**Konsep:** Uranus dan Neptunus termasuk raksasa es yang tersusun atas air, amonia, dan metana, sedangkan Jupiter dan Saturnus termasuk raksasa gas.\n\n**Analisis:** Uranus adalah planet ketujuh dari Matahari dan tergolong raksasa es. Warna biru kehijauan pucatnya berasal dari gas metana di atmosfernya yang menyerap cahaya merah. Uranus juga memiliki kemiringan sumbu rotasi yang sangat ekstrem, sekitar $98^\\circ$, sehingga tampak seperti menggelinding pada orbitnya. Jupiter adalah planet terbesar dengan Bintik Merah Raksasa, Saturnus terkenal karena cincin tebalnya, dan Neptunus berwarna biru tua dengan kemiringan sumbu yang tidak seekstrem Uranus.\n\n**Kesimpulan:** Planet yang dimaksud adalah Uranus.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Jika secara khayalan gaya gravitasi Matahari tiba-tiba hilang sama sekali, kejadian yang paling mungkin dialami planet-planet yang sedang bergerak di tata surya adalah...',
      options: [
        'planet-planet akan bergerak lurus terlepas meninggalkan orbitnya ke ruang angkasa',
        'planet-planet langsung berhenti bergerak di tempatnya masing-masing',
        'semua planet segera bergerak mundur membalik arah mengelilingi Bumi',
        'planet luar akan jatuh menabrak Matahari secara bersamaan'
      ],
      answer: 'A',
      hint: 'Ingat dua unsur yang membentuk orbit melengkung: gerak maju planet dan tarikan ke pusat.',
      solution: '**Konsep:** Orbit planet terbentuk karena perpaduan gerak maju planet dan gaya tarik gravitasi Matahari yang berfungsi sebagai gaya sentripetal pembelok arah gerak.\n\n**Analisis:** Jika gaya gravitasi Matahari tiba-tiba hilang, tidak ada lagi gaya yang membelokkan arah gerak planet. Menurut sifat kelembaman benda, planet akan mempertahankan arah gerak lurus yang sedang ditempuhnya sehingga terlepas dari orbitnya dan melesat lurus ke ruang angkasa. Planet tidak akan langsung berhenti karena masih memiliki kecepatan, tidak akan berbalik mengelilingi Bumi, dan tidak akan jatuh menabrak Matahari karena tanpa gravitasi tidak ada tarikan yang menariknya ke Matahari.\n\n**Kesimpulan:** Tanpa gravitasi Matahari, planet-planet akan bergerak lurus terlepas meninggalkan orbitnya ke ruang angkasa.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Setelah melintas sangat dekat dengan Matahari, sebuah komet bergerak menjauhi Matahari menuju bagian luar tata surya. Arah ekor komet pada saat komet bergerak menjauh tersebut adalah...',
      options: [
        'ekor menghilang tepat sebelum komet berbalik arah',
        'ekor tertinggal di belakang kepala komet mengarah langsung ke Matahari',
        'ekor tetap mengarah menjauhi Matahari sehingga berada di depan arah gerak komet',
        'ekor selalu melingkari kepala komet seperti cincin planet Saturnus'
      ],
      answer: 'C',
      hint: 'Penentu arah ekor komet bukanlah arah gerak komet, melainkan dorongan angin surya dari Matahari.',
      solution: '**Konsep:** Arah ekor komet tidak ditentukan oleh arah gerak komet, melainkan oleh dorongan angin surya dan radiasi Matahari yang selalu mengarah keluar dari Matahari.\n\n**Analisis:** Baik ketika komet mendekati maupun menjauhi Matahari, gas dan debu pada koma komet selalu terdorong menjauhi Matahari. Ketika komet sudah melintas dekat Matahari dan bergerak menjauhi Matahari, dorongan angin surya tetap mengarah keluar dari Matahari. Karena komet bergerak menjauhi Matahari, arah ekor yang juga menjauhi Matahari berarti berada di depan kepala komet. Ekor komet tidak tertinggal mengarah ke Matahari, tidak menghilang sebelum berbalik, dan tidak melingkari kepala seperti cincin.\n\n**Kesimpulan:** Saat komet bergerak menjauhi Matahari, ekornya tetap mengarah menjauhi Matahari sehingga berada di depan arah gerak komet.\n\nJawaban: **C**.'
    })
  ]
});
