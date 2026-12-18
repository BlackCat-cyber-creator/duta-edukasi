import { bab, dasar, sedang, tantangan } from '../author.js';

export default bab({
  grade: 12,
  number: 4,
  slug: 'evolusi-dan-bioteknologi',
  title: 'Mekanisme Evolusi, Hukum Hardy–Weinberg, dan Bioteknologi',
  element: 'Pemahaman Biologi: teori evolusi Darwin-Lamarck, spesiasi, perhitungan frekuensi alel Hardy-Weinberg, rekayasa genetika, PCR, dan kultur jaringan',
  summary: {
    overview: 'Evolusi adalah perubahan frekuensi alel dalam populasi dari generasi ke generasi, sedangkan bioteknologi memanfaatkan makhluk hidup atau komponennya untuk menghasilkan produk dan jasa. Bab ini membahas bukti evolusi, teori Lamarck dan Darwin, mekanisme evolusi (mutasi, aliran gen, hanyutan genetik, seleksi alam), spesiasi, Hukum Hardy-Weinberg, bioteknologi konvensional dan modern termasuk rekayasa genetika, PCR, kultur jaringan, serta isu etika dan keamanan hayati.',
    coreConcepts: [
      'Bukti Evolusi dan Teori Evolusi: Bukti evolusi meliputi fosil, homologi anatomi (sirip paus dan lengan manusia), homologi embriologi dan molekuler, serta organ vestigial; struktur analog (sayap burung dan serangga) hanya menunjukkan konvergensi. Lamarck mengusulkan penggunaan-tak penggunaan organ dan pewarisan sifat perolehan, sedangkan Darwin mengusulkan seleksi alam: variasi yang diwariskan, produksi keturunan berlebih, dan keberhasilan reproduksi yang berbeda.',
      'Mekanisme Perubahan Frekuensi Alel: Mutasi menghasilkan alel baru, aliran gen memindahkan alel antarpopulasi, dan hanyutan genetik (efek pendiri dan efek leher botol) mengubah frekuensi alel secara acak pada populasi kecil. Seleksi alam dapat bersifat stabilisasi, direksional, atau disruptif. Populasi, bukan individu, yang berevolusi.',
      'Spesiasi: Menurut konsep spesies biologis, spesies adalah kelompok populasi yang dapat kawin silang dan menghasilkan keturunan subur. Isolasi reproduktif prazigotik (geografis, habitat, temporal, perilaku, mekanik, gamet) dan pascazigotik (hibrida mati atau mandul) memisahkan spesies. Spesiasi alopatrik terjadi karena pemisahan geografis, sedangkan simpatrik tanpa pemisahan geografis.',
      'Hukum Hardy-Weinberg: Populasi besar, kawin acak, tanpa mutasi, tanpa migrasi, dan tanpa seleksi berada dalam kesetimbangan: frekuensi alel dan genotipe tidak berubah. Dua alel memiliki frekuensi p dan q dengan p + q = 1, dan frekuensi genotipe p² + 2pq + q² = 1; frekuensi heterozigot adalah 2pq.',
      'Bioteknologi Konvensional dan Rekayasa Genetika: Bioteknologi konvensional memakai fermentasi (tempe, tape, yoghurt, keju). Rekayasa genetika memotong gen target dengan enzim restriksi, menyisipkannya ke vektor (plasmid) dengan DNA ligase, lalu memasukkannya ke sel inang (transformasi), contohnya insulin rekombinan dari Escherichia coli dan tanaman transgenik Bt.',
      'PCR, Kultur Jaringan, dan Etika: PCR memperbanyak DNA melalui siklus denaturasi (sekitar 95 derajat Celsius), annealing primer, dan ekstensi (sekitar 72 derajat Celsius) oleh Taq polimerase. Kultur jaringan memanfaatkan totipotensi sel tumbuhan dengan media berisi auksin dan sitokinin. Penerapan bioteknologi menuntut pertimbangan etika dan keamanan hayati, misalnya produk transgenik dan biopirasi.'
    ],
    keyFormulas: [
      { label: 'Kesetimbangan Hardy-Weinberg', formula: 'p + q = 1 \\qquad p^2 + 2pq + q^2 = 1' },
      { label: 'Frekuensi Alel dan Heterozigot', formula: 'q = \\sqrt{q^2} \\qquad f(\\text{heterozigot}) = 2pq' },
      { label: 'Frekuensi Alel dari Jumlah Genotipe', formula: 'p = \\dfrac{2N_{AA} + N_{Aa}}{2N}' },
      { label: 'Amplifikasi PCR', formula: 'N = N_0 \\times 2^{n}' }
    ],
    workedExamples: [
      {
        title: 'Menghitung frekuensi pembawa dari frekuensi penderita',
        problem: 'Albinisme (aa) terjadi pada 1 dari 10.000 kelahiran. Hitung frekuensi alel a, alel A, dan pembawa (Aa) bila populasi setimbang.',
        solution: 'q² = 1/10.000 = 0,0001 sehingga q = 0,01 dan p = 1 - 0,01 = 0,99. Frekuensi pembawa = 2pq = 2 × 0,99 × 0,01 = 0,0198, atau sekitar 2 persen (kira-kira 1 dari 50 orang).'
      },
      {
        title: 'Menghitung frekuensi alel dan menguji kesetimbangan',
        problem: 'Populasi 500 orang terdiri atas 245 AA, 210 Aa, dan 45 aa. Hitung frekuensi A dan a, lalu periksa apakah populasi setimbang Hardy-Weinberg.',
        solution: 'p = (2 × 245 + 210) / (2 × 500) = 700 / 1.000 = 0,7 dan q = 0,3. Harapan genotipe: AA = 0,49 × 500 = 245, Aa = 0,42 × 500 = 210, aa = 0,09 × 500 = 45, sama dengan data sehingga populasi setimbang.'
      },
      {
        title: 'Menghitung hasil amplifikasi PCR',
        problem: 'Satu molekul DNA target diamplifikasi dengan PCR. Hitung jumlah salinan setelah 10 dan 30 siklus (efisiensi 100 persen).',
        solution: 'Setelah 10 siklus: 2¹⁰ = 1.024 salinan. Setelah 30 siklus: 2³⁰ ≈ 1,07 × 10⁹ salinan.'
      }
    ],
    misconceptions: [
      'Mengira individu dapat berevolusi dalam masa hidupnya. Seleksi bekerja pada individu, tetapi yang berevolusi adalah populasi karena frekuensi alelnya berubah.',
      'Menganggap evolusi bertujuan menuju kesempurnaan. Evolusi tidak memiliki tujuan; sifat yang bertahan hanyalah yang menguntungkan pada lingkungan tertentu.',
      'Mengira manusia berevolusi dari kera modern. Manusia dan kera modern memiliki nenek moyang bersama yang telah punah.',
      'Menganggap PCR memperbanyak protein. PCR memperbanyak fragmen DNA, bukan protein.'
    ],
    tutorTip: 'Pada soal Hardy-Weinberg, mulailah dari genotipe resesif karena q² = frekuensi penderita, kemudian cari q dengan akar, p = 1 - q, dan 2pq untuk pembawa. Untuk soal PCR, ingat bahwa jumlah salinan menggandakan diri setiap siklus.'
  },
  questions: [
    dasar(
      'Pasangan organ yang termasuk homolog adalah...',
      ['mata gurita dan mata manusia', 'duri kaktus dan duri mawar', 'sirip dada paus dan lengan manusia', 'sayap burung dan sayap kupu-kupu'],
      'C',
      'Organ homolog berasal dari asal yang sama tetapi fungsinya dapat berbeda.',
      '**Konsep:** Organ homolog adalah organ-organ dari spesies berbeda yang memiliki asal embriologis dan struktur dasar (susunan tulang) yang sama karena berasal dari nenek moyang bersama, meskipun fungsinya dapat berbeda. Organ analog adalah organ yang fungsinya sama tetapi asal dan strukturnya berbeda.\n\n**Analisis:** Sirip dada paus dan lengan manusia memiliki susunan tulang yang sama, yaitu tulang humerus, radius-ulna, dan tulang-tulang karpal serta jari, sehingga keduanya homolog meskipun paus menggunakan sirip untuk berenang dan manusia menggunakan lengan untuk memegang. Sebaliknya, mata gurita dan mata manusia, duri kaktus dan duri mawar, serta sayap burung dan sayap kupu-kupu memiliki fungsi serupa tetapi berasal dari struktur yang berbeda, sehingga termasuk organ analog.\n\n**Kesimpulan:** Pasangan organ yang termasuk homolog adalah sirip dada paus dan lengan manusia.'
    ),
    dasar(
      'Teori evolusi Lamarck menyatakan bahwa...',
      ['organ yang sering digunakan akan berkembang dan sifat yang diperoleh dapat diwariskan', 'individu dengan variasi yang sesuai lingkungan bertahan lebih baik', 'mutasi acak menjadi satu-satunya sumber variasi', 'semua spesies muncul bersamaan'],
      'A',
      'Ingat contoh leher jerapah yang memanjang karena sering digunakan.',
      '**Konsep:** Teori evolusi Lamarck menjelaskan perubahan spesies melalui prinsip penggunaan dan tak penggunaan organ (use and disuse) serta pewarisan sifat yang diperoleh selama hidup (inheritance of acquired characters).\n\n**Analisis:** Menurut Lamarck, organ yang sering digunakan akan berkembang menjadi lebih besar dan kuat, sedangkan organ yang tidak digunakan akan menyusut. Sifat-sifat yang diperoleh selama hidup tersebut dianggap dapat diwariskan kepada keturunannya, misalnya leher jerapah yang memanjang karena terus digunakan untuk menjangkau daun tinggi. Gagasan individu dengan variasi yang sesuai lingkungan bertahan lebih baik dan bereproduksi adalah inti seleksi alam Darwin, bukan Lamarck.\n\n**Kesimpulan:** Teori evolusi Lamarck menyatakan bahwa organ yang sering digunakan akan berkembang dan sifat yang diperoleh dapat diwariskan.'
    ),
    dasar(
      'Inti dari teori seleksi alam Darwin adalah...',
      ['sifat yang diperoleh selama hidup diwariskan ke keturunan', 'individu dengan variasi yang sesuai lingkungan lebih berhasil bertahan dan bereproduksi', 'organisme berubah karena kebutuhan', 'semua individu dalam populasi memiliki sifat yang sama'],
      'B',
      'Seleksi alam bekerja pada variasi yang sudah ada.',
      '**Konsep:** Teori seleksi alam Darwin menyatakan bahwa dalam suatu populasi terdapat variasi sifat yang dapat diwariskan, dan lingkungan secara alami "memilih" individu dengan sifat yang paling sesuai untuk bertahan hidup dan bereproduksi.\n\n**Analisis:** Individu yang memiliki variasi menguntungkan, misalnya tubuh lebih cepat atau warna lebih tersamar, memiliki peluang lebih besar untuk bertahan hidup dan menghasilkan keturunan. Keturunannya mewarisi sifat tersebut sehingga sifat menguntungkan makin banyak ditemukan pada generasi berikutnya. Ini berbeda dari pandangan Lamarck yang menyatakan sifat perolehan dapat diwariskan atau organisme berubah karena kebutuhan. Variasi dalam populasi memang tidak seragam, dan justru variasi itulah bahan baku seleksi alam.\n\n**Kesimpulan:** Inti teori seleksi alam Darwin adalah individu dengan variasi yang sesuai lingkungan lebih berhasil bertahan dan bereproduksi.'
    ),
    dasar(
      'Pada populasi yang setimbang Hardy-Weinberg, jika frekuensi alel dominan p = 0,7, maka frekuensi alel resesif q adalah...',
      ['0,7', '0,49', '0,21', '0,3'],
      'D',
      'Gunakan p + q = 1.',
      '**Diketahui:**\n- Frekuensi alel dominan $p = 0{,}7$\n- Populasi berada dalam kesetimbangan Hardy-Weinberg\n\n**Ditanya:** Frekuensi alel resesif $q$.\n\n**Langkah Penyelesaian:**\n1. Pada populasi yang setimbang, jumlah frekuensi alel dominan dan resesif harus sama dengan 1:\n$$p + q = 1$$\n2. Substitusikan nilai $p$ untuk menghitung $q$:\n$$q = 1 - p = 1 - 0{,}7 = 0{,}3$$\n3. Perlu dicatat bahwa $0{,}49$ adalah frekuensi genotipe homozigot dominan ($p^2$) dan $0{,}21$ adalah frekuensi heterozigot ($2pq$), bukan frekuensi alel.\n\n**Kesimpulan:** Frekuensi alel resesif $q$ adalah 0,3.'
    ),
    dasar(
      'Enzim yang memotong DNA pada urutan basa tertentu dalam rekayasa genetika adalah...',
      ['enzim restriksi', 'DNA polimerase', 'ligase', 'helikase'],
      'A',
      'Enzim ini disebut juga gunting molekuler.',
      '**Konsep:** Enzim restriksi (endonuklease restriksi) adalah enzim yang mengenali urutan basa nitrogen tertentu pada DNA dan memotong DNA di urutan tersebut, sehingga sering disebut gunting molekuler.\n\n**Analisis:** Dalam rekayasa genetika, enzim restriksi digunakan untuk memotong gen target dari DNA sumber dan memotong plasmid vektor pada situs pengenalan yang sama sehingga ujung-ujungnya komplementer (sticky ends). Setelah itu DNA ligase menyambungkan gen target ke plasmid. DNA polimerase berperan menyintesis DNA, sedangkan helikase membuka heliks DNA pada replikasi. Jadi enzim pemotong DNA pada urutan basa tertentu adalah enzim restriksi.\n\n**Kesimpulan:** Enzim yang memotong DNA pada urutan basa tertentu dalam rekayasa genetika adalah enzim restriksi.'
    ),
    sedang(
      'Insulin manusia diproduksi oleh bakteri Escherichia coli melalui rekayasa genetika dengan cara...',
      ['menumbuhkan bakteri pada media yang diberi hormon insulin', 'menyuntikkan insulin ke dalam bakteri agar membelah', 'mengawinkan bakteri dengan sel pankreas manusia', 'menyisipkan gen insulin manusia ke plasmid bakteri lalu memasukkannya ke sel bakteri'],
      'D',
      'Bakteri harus membawa gen insulin agar dapat membuat protein tersebut.',
      '**Konsep:** Rekayasa genetika adalah teknik memindahkan gen dari satu organisme ke organisme lain menggunakan vektor (biasanya plasmid) sehingga organisme penerima dapat menghasilkan protein yang diinginkan.\n\n**Analisis:** Untuk memproduksi insulin manusia dengan bakteri Escherichia coli, gen insulin manusia diisolasi dan dipotong dengan enzim restriksi, lalu disisipkan ke plasmid bakteri menggunakan DNA ligase sehingga terbentuk plasmid rekombinan. Plasmid rekombinan kemudian dimasukkan ke sel E. coli melalui transformasi. Bakteri yang membawa gen insulin tersebut akan mentranskripsi dan mentranslasi gen tersebut menjadi insulin manusia. Bakteri tidak dapat "diberi" hormon insulin untuk membuatnya, tidak dikawinkan dengan sel pankreas, dan tidak menghasilkan insulin tanpa membawa gen insulin.\n\n**Kesimpulan:** Insulin manusia diproduksi dengan menyisipkan gen insulin manusia ke plasmid bakteri lalu memasukkannya ke sel bakteri E. coli.'
    ),
    sedang(
      'Dasar terjadinya kultur jaringan pada tumbuhan adalah sifat...',
      ['meiosis pada sel somatik', 'mutasi terarah', 'totipotensi sel tumbuhan', 'fertilisasi ganda'],
      'C',
      'Satu sel dapat tumbuh menjadi individu utuh.',
      '**Konsep:** Kultur jaringan adalah teknik memperbanyak tanaman dengan menumbuhkan sebagian kecil jaringan atau sel tumbuhan dalam media steril bergizi dan hormon. Dasar biologisnya adalah sifat totipotensi sel tumbuhan.\n\n**Analisis:** Totipotensi adalah kemampuan setiap sel tumbuhan yang memiliki inti lengkap untuk tumbuh dan berkembang menjadi individu utuh bila ditempatkan pada media dengan kombinasi hormon yang sesuai, misalnya auksin dan sitokinin. Dengan sifat ini, satu sel atau eksplan dapat diregenerasikan menjadi tanaman baru yang identik dengan induknya. Kultur jaringan tidak melibatkan meiosis pada sel somatik, mutasi terarah, ataupun fertilisasi ganda; pembentukan individu baru terjadi melalui pembelahan mitosis terkendali.\n\n**Kesimpulan:** Dasar terjadinya kultur jaringan pada tumbuhan adalah sifat totipotensi sel tumbuhan.'
    ),
    sedang(
      'Urutan tahap dalam satu siklus PCR yang benar adalah...',
      ['ekstensi - annealing - denaturasi', 'denaturasi - annealing - ekstensi', 'annealing - denaturasi - ekstensi', 'denaturasi - ekstensi - annealing'],
      'B',
      'Untai DNA harus dipisah dahulu sebelum primer menempel.',
      '**Konsep:** Polymerase Chain Reaction (PCR) adalah teknik penggandaan DNA secara in vitro melalui siklus berulang yang terdiri atas denaturasi, annealing, dan ekstensi.\n\n**Analisis:** Pertama, denaturasi pada suhu sekitar 95 derajat Celsius memisahkan untai ganda DNA menjadi untai tunggal. Kedua, annealing pada suhu sekitar 50–60 derajat Celsius memungkinkan primer menempel pada untai templat yang komplementer. Ketiga, ekstensi pada suhu sekitar 72 derajat Celsius membuat enzim Taq DNA polimerase memperpanjang primer dengan menambahkan nukleotida sehingga terbentuk untai DNA baru. Urutan ini harus benar karena primer tidak dapat menempel sebelum untai DNA dipisahkan, dan polimerase bekerja setelah primer terikat.\n\n**Kesimpulan:** Urutan tahap PCR yang benar adalah denaturasi, annealing, lalu ekstensi.'
    ),
    sedang(
      'Dua spesies katak hidup di kolam yang sama tetapi musim kawinnya berbeda sehingga tidak terjadi perkawinan. Hal ini merupakan isolasi...',
      ['geografis', 'mekanik', 'hibrida mandul', 'temporal (prazigotik)'],
      'D',
      'Perbedaan waktu perkawinan mencegah pembuahan.',
      '**Konsep:** Isolasi reproduktif adalah mekanisme yang mencegah pertukaran gen antar populasi. Isolasi prazigotik mencegah pembuahan, sedangkan isolasi postzigotik terjadi setelah pembuahan, misalnya hibrida mandul.\n\n**Analisis:** Dua spesies katak yang hidup di kolam yang sama tetapi memiliki musim kawin berbeda tidak dapat kawin karena saat gamet siap, pasangan dari spesies lain tidak berada dalam fase reproduksi yang sama. Perbedaan waktu perkawinan ini disebut isolasi temporal, yang termasuk isolasi prazigotik karena mencegah terjadinya pembuahan. Isolasi geografis disebabkan pemisahan tempat hidup, isolasi mekanik disebabkan ketidakcocokan alat kelamin, dan hibrida mandul adalah isolasi postzigotik.\n\n**Kesimpulan:** Peristiwa tersebut merupakan isolasi temporal (prazigotik).'
    ),
    sedang(
      'Populasi kupu-kupu menurun drastis akibat kebakaran hutan dan frekuensi alel pada populasi yang tersisa berubah secara acak. Peristiwa ini disebut...',
      ['efek pendiri', 'efek leher botol', 'aliran gen', 'seleksi direksional'],
      'B',
      'Populasi menyusut tajam oleh bencana sehingga keragaman alel hilang secara acak.',
      '**Konsep:** Hanyutan genetik (genetic drift) adalah perubahan frekuensi alel secara acak dari generasi ke generasi pada populasi kecil. Dua bentuk ekstremnya adalah efek leher botol dan efek pendiri.\n\n**Analisis:** Efek leher botol (bottleneck effect) terjadi ketika ukuran populasi menyusut drastis akibat bencana atau perubahan lingkungan, sehingga hanya sebagian kecil individu yang bertahan. Pada populasi yang sedikit tersebut, frekuensi alel generasi berikutnya berubah secara acak dan variasi genetik dapat hilang meskipun alel yang hilang belum tentu merugikan. Efek pendiri terjadi ketika sekelompok kecil individu mendirikan populasi baru di tempat baru, aliran gen adalah perpindahan alel antarpopulasi, dan seleksi direksional adalah perubahan frekuensi alel karena seleksi yang mengarah pada fenotipe tertentu.\n\n**Kesimpulan:** Peristiwa tersebut disebut efek leher botol.'
    ),
    tantangan(
      'Albinisme (aa) terjadi pada 1 dari 10.000 kelahiran dalam populasi yang setimbang Hardy-Weinberg. Frekuensi pembawa (heterozigot) adalah sekitar...',
      ['0,0198', '0,01', '0,0001', '0,98'],
      'A',
      'Cari q dari akar q², lalu hitung 2pq.',
      '**Diketahui:**\n- Frekuensi individu albinisme ($aa$) = 1 dari 10.000 kelahiran\n- Populasi berada dalam kesetimbangan Hardy-Weinberg\n- Albinisme bersifat resesif (aa)\n\n**Ditanya:** Frekuensi pembawa (heterozigot, Aa).\n\n**Langkah Penyelesaian:**\n1. Frekuensi genotipe aa adalah $q^2$, sehingga:\n$$q^2 = \\frac{1}{10.000} = 0{,}0001$$\n2. Hitung akar kuadrat untuk memperoleh frekuensi alel resesif $q$:\n$$q = \\sqrt{0{,}0001} = 0{,}01$$\n3. Hitung frekuensi alel dominan $p$:\n$$p = 1 - q = 1 - 0{,}01 = 0{,}99$$\n4. Frekuensi pembawa heterozigot dihitung dengan $2pq$:\n$$2pq = 2 \\times 0{,}99 \\times 0{,}01 = 0{,}0198$$\n\n**Kesimpulan:** Frekuensi pembawa (heterozigot) adalah sekitar 0,0198.'
    ),
    tantangan(
      'Populasi 500 orang terdiri atas 245 AA, 210 Aa, dan 45 aa. Frekuensi alel A dan status kesetimbangan populasi tersebut adalah...',
      ['0,7 dan tidak setimbang', '0,5 dan setimbang', '0,7 dan setimbang', '0,3 dan setimbang'],
      'C',
      'Hitung p, lalu bandingkan genotipe yang diharapkan dengan data.',
      '**Diketahui:**\n- Jumlah populasi = 500 orang\n- Genotipe: AA = 245 orang, Aa = 210 orang, aa = 45 orang\n- Total alel pada 500 individu diploid = $2 \\times 500 = 1000$ alel\n\n**Ditanya:** Frekuensi alel A dan status kesetimbangan populasi.\n\n**Langkah Penyelesaian:**\n1. Hitung frekuensi alel A ($p$) berdasarkan jumlah alel A dalam populasi:\n$$p = \\frac{2 \\times (\\text{jumlah AA}) + (\\text{jumlah Aa})}{1000} = \\frac{2(245) + 210}{1000} = \\frac{700}{1000} = 0{,}7$$\n2. Hitung frekuensi alel a ($q$):\n$$q = 1 - 0{,}7 = 0{,}3$$\n3. Bandingkan genotipe harapan pada kesetimbangan Hardy-Weinberg dengan data:\n- AA harapan = $p^2 \\times 500 = 0{,}49 \\times 500 = 245$ orang\n- Aa harapan = $2pq \\times 500 = 2(0{,}7)(0{,}3) \\times 500 = 210$ orang\n- aa harapan = $q^2 \\times 500 = 0{,}09 \\times 500 = 45$ orang\n4. Jumlah genotipe harapan sama persis dengan data pengamatan, sehingga populasi berada dalam kesetimbangan.\n\n**Kesimpulan:** Frekuensi alel A adalah 0,7 dan populasi tersebut dalam keadaan setimbang.'
    ),
    tantangan(
      'Satu molekul DNA diamplifikasi dengan PCR dan efisiensi 100 persen. Jumlah salinan DNA setelah 10 siklus adalah...',
      ['100', '1.024', '2.048', '512'],
      'B',
      'Jumlah salinan menggandakan diri tiap siklus.',
      '**Diketahui:**\n- Jumlah molekul DNA awal = 1\n- Jumlah siklus PCR = 10\n- Efisiensi penggandaan = 100% (setiap siklus DNA menggandakan diri menjadi 2 kali)\n\n**Ditanya:** Jumlah salinan DNA setelah 10 siklus.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus penggandaan eksponensial PCR:\n$$N = N_0 \\times 2^n$$\ndengan $N_0$ = jumlah DNA awal, $n$ = jumlah siklus, dan $N$ = jumlah salinan akhir.\n2. Substitusikan $N_0 = 1$ dan $n = 10$:\n$$N = 1 \\times 2^{10} = 1.024\\ \\text{salinan}$$\n3. Jadi setiap siklus menggandakan jumlah salinan (1, 2, 4, 8, dan seterusnya), dan setelah 10 siklus diperoleh 1.024 salinan DNA.\n\n**Kesimpulan:** Jumlah salinan DNA setelah 10 siklus PCR adalah 1.024.'
    ),
    tantangan(
      'Populasi tupai terpisah oleh sungai baru. Setelah ribuan generasi kedua populasi tidak dapat kawin silang. Proses ini disebut...',
      ['spesiasi simpatrik', 'spesiasi parapatrik', 'spesiasi alopatrik', 'mutasi tunggal pada satu individu'],
      'C',
      'Pemisahan geografis menjadi pemicu utama.',
      '**Konsep:** Spesiasi adalah proses terbentuknya spesies baru. Berdasarkan faktor pemisahan geografisnya, spesiasi dapat berupa alopatrik (pemisahan geografis), parapatrik (lingkungan berdampingan dengan aliran gen terbatas), dan simpatrik (tanpa pemisahan geografis).\n\n**Analisis:** Sungai baru yang memisahkan populasi tupai menjadi dua merupakan hambatan geografis yang menghentikan aliran gen (migrasi dan perkawinan) antara kedua populasi. Selama ribuan generasi, kedua populasi mengalami mutasi, seleksi alam, dan hanyutan genetik yang berbeda di lingkungan masing-masing. Perbedaan genetik yang menumpuk akhirnya menimbulkan isolasi reproduktif sehingga kedua populasi tidak dapat lagi kawin silang. Proses dengan pemisahan geografis inilah yang disebut spesiasi alopatrik. Spesiasi simpatrik terjadi tanpa pemisahan geografis, dan mutasi tunggal pada satu individu bukan penjelasan yang tepat untuk terbentuknya spesies baru.\n\n**Kesimpulan:** Proses tersebut disebut spesiasi alopatrik.'
    ),
    tantangan(
      'Setelah polusi jelaga di Inggris, ngengat Biston betularia yang berwarna gelap menjadi lebih banyak daripada yang berwarna terang. Penjelasan yang paling tepat adalah...',
      ['ngengat gelap lebih tersamar dari predator sehingga lebih banyak bertahan dan bereproduksi, dan frekuensi alel gelap meningkat', 'ngengat berubah menjadi gelap karena jelaga lalu mewariskan warna itu', 'jelaga secara terarah memicu mutasi warna gelap', 'perubahan terjadi murni karena hanyutan genetik'],
      'A',
      'Bandingkan penjelasan Darwin dan Lamarck.',
      '**Konsep:** Seleksi alam bekerja pada variasi sifat yang sudah ada dalam populasi. Individu dengan sifat yang lebih menguntungkan di lingkungannya memiliki peluang bertahan hidup dan bereproduksi lebih tinggi sehingga frekuensi alel yang menyandi sifat tersebut meningkat.\n\n**Analisis:** Sebelum polusi, populasi ngengat Biston betularia memiliki variasi warna terang dan gelap. Setelah polusi jelaga menghitamkan batang pohon, ngengat gelap menjadi lebih tersamar dari predator burung sehingga lebih banyak yang bertahan hidup dan bereproduksi dibandingkan ngengat terang yang mudah terlihat. Keturunan ngengat gelap makin banyak, sehingga frekuensi alel warna gelap meningkat dari generasi ke generasi. Ini adalah seleksi alam, bukan perubahan warna yang diwariskan seperti pandangan Lamarck, bukan mutasi terarah oleh jelaga, dan bukan sekadar hanyutan genetik.\n\n**Kesimpulan:** Ngengat gelap lebih tersamar dari predator sehingga lebih banyak bertahan dan bereproduksi, dan frekuensi alel gelap meningkat.'
    )
  ]
});
