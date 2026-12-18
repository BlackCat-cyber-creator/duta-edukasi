import { bab, dasar, sedang, tantangan } from '../author.js';

export default bab({
  grade: 10,
  number: 3,
  slug: 'fungi-plantae-dan-animalia',
  title: 'Fungi, Plantae, dan Animalia',
  element: 'Pemahaman Biologi: ciri morfologi dan daur hidup lumut-paku-tumbuhan berbiji, struktur hifa fungi, serta filum hewan invertebrata dan vertebrata',
  summary: {
    overview: 'Fungi, Plantae, dan Animalia adalah tiga kingdom eukariotik multiseluler yang paling sering dijumpai sehari-hari. Bab ini membahas ciri hifa dan klasifikasi fungi, perbedaan lumut, paku, dan tumbuhan berbiji termasuk pergiliran keturunan dan fertilisasi ganda, serta pengelompokan hewan invertebrata (Porifera sampai Echinodermata) dan vertebrata berdasarkan simetri tubuh, rongga tubuh, alat gerak, dan kerangka.',
    coreConcepts: [
      'Ciri dan Klasifikasi Fungi: Fungi bersifat eukariotik, heterotrof secara absorptif (mengeluarkan enzim ke lingkungan lalu menyerap nutrien), berdinding sel kitin, dan tersusun atas hifa yang membentuk miselium. Zygomycota berhifa tanpa sekat dan membentuk zigospora (Rhizopus), Ascomycota membentuk askus dengan askospora (Saccharomyces, Penicillium), Basidiomycota membentuk basidium dengan basidiospora (jamur tiram dan merang).',
      'Simbiosis Fungi: Lumut kerak (lichen) adalah simbiosis mutualisme antara fungi dan alga atau sianobakteri, sedangkan mikoriza adalah simbiosis antara fungi dan akar tumbuhan yang membantu penyerapan air serta mineral, terutama fosfat. Fungi juga berperan sebagai pengurai dan bahan fermentasi (tempe, tape, roti).',
      'Lumut dan Paku: Lumut (Bryophyta) tidak berpembuluh dan fase dominannya gametofit yang menempel pada sporofit. Paku (Pteridophyta) berpembuluh (xilem dan floem), berspora, dan fase dominannya sporofit yang berdaun, berbatang, dan berakar; gametofitnya berupa protalus kecil yang hidup bebas.',
      'Tumbuhan Berbiji dan Fertilisasi Ganda: Gymnospermae berbiji terbuka (Pinus, Cycas, Ginkgo, Gnetum) tanpa bunga sejati. Angiospermae berbiji tertutup dalam ovarium, terbagi menjadi monokotil dan dikotil, dan mengalami fertilisasi ganda: satu sperma membuahi ovum membentuk zigot (2n), sperma lain bergabung dengan dua inti kandung lembaga sekunder membentuk endosperma (3n).',
      'Invertebrata: Porifera (spons, berpori, koanosit), Cnidaria (knidosit, polip dan medusa), Platyhelminthes (cacing pipih, tanpa rongga tubuh), Nematoda (cacing gilig, pseudoselomata), Annelida (bersegmen, selomata), Mollusca (tubuh lunak, mantel, radula), Arthropoda (kaki beruas, eksoskeleton kitin), dan Echinodermata (kulit berduri, simetri radial pada dewasa, sistem ambulakral).',
      'Vertebrata dan Kelas Arthropoda: Vertebrata terbagi atas Pisces (insang, sirip), Amphibia (metamorfosis, kulit lembap), Reptilia (bersisik, telur bercangkang), Aves (berbulu, berdarah panas, sayap), dan Mammalia (berambut, kelenjar susu). Insecta bertubuh tiga bagian dengan tiga pasang kaki, Arachnida bertubuh dua bagian dengan empat pasang kaki dan tanpa antena.'
    ],
    keyFormulas: [
      { label: 'Pergiliran Keturunan (Metagenesis)', formula: '\\text{sporofit}\\,(2n) \\xrightarrow{\\text{meiosis}} \\text{spora}\\,(n) \\longrightarrow \\text{gametofit}\\,(n) \\xrightarrow{\\text{mitosis}} \\text{gamet}\\,(n) \\xrightarrow{\\text{fertilisasi}} \\text{zigot}\\,(2n)' },
      { label: 'Fertilisasi Ganda Angiospermae', formula: 'n_{\\text{sperma}} + n_{\\text{ovum}} \\to 2n_{\\text{zigot}} \\qquad n_{\\text{sperma}} + (n + n)_{\\text{inti polar}} \\to 3n_{\\text{endosperma}}' },
      { label: 'Tingkat Ploidi pada Daur Hidup Tumbuhan', formula: '\\text{spora} = n \\quad \\text{gamet} = n \\quad \\text{zigot} = 2n \\quad \\text{endosperma} = 3n' }
    ],
    workedExamples: [
      {
        title: 'Menentukan jumlah kromosom pada daur hidup jagung',
        problem: 'Sel tubuh jagung memiliki 20 kromosom (2n = 20). Berapa kromosom pada spora, sel telur, dan endosperma?',
        solution: 'Spora dan sel telur adalah sel haploid (n) sehingga masing-masing 10 kromosom. Endosperma terbentuk dari penggabungan satu sperma (n) dan dua inti kandung lembaga sekunder (n + n) sehingga bersifat triploid (3n) = 30 kromosom.'
      },
      {
        title: 'Mengidentifikasi kelas Arthropoda dari ciri morfologi',
        problem: 'Hewan A memiliki tiga bagian tubuh, tiga pasang kaki, dan satu pasang antena. Hewan B memiliki dua bagian tubuh, empat pasang kaki, dan tidak memiliki antena. Tentukan kelas masing-masing.',
        solution: 'Hewan A memiliki kepala, dada, dan abdomen dengan enam kaki dan antena sehingga termasuk Insecta (misalnya belalang). Hewan B memiliki sefalotoraks dan abdomen dengan delapan kaki tanpa antena sehingga termasuk Arachnida (misalnya laba-laba).'
      },
      {
        title: 'Menentukan filum fungi dari struktur reproduksinya',
        problem: 'Jamur P berhifa tanpa sekat dan membentuk zigospora. Jamur Q membentuk askus berisi askospora. Jamur R membentuk tubuh buah berbentuk payung dengan basidium. Tentukan filum masing-masing.',
        solution: 'Hifa tanpa sekat dengan zigospora menandakan Zygomycota (misalnya Rhizopus). Askus dengan askospora menandakan Ascomycota (misalnya Saccharomyces). Basidium pada tubuh buah berbentuk payung menandakan Basidiomycota (misalnya jamur tiram).'
      }
    ],
    misconceptions: [
      'Menganggap jamur termasuk tumbuhan karena tidak bergerak. Fungi heterotrof, tidak berklorofil, dan berdinding sel kitin sehingga berada pada kingdom tersendiri dan lebih dekat dengan hewan daripada tumbuhan.',
      'Mengira paku dan lumut sama-sama berbiji. Lumut dan paku berkembang biak dengan spora; hanya Gymnospermae dan Angiospermae yang menghasilkan biji.',
      'Mengira semua cacing berada dalam satu filum. Cacing pipih (Platyhelminthes), cacing gilig (Nematoda), dan cacing bersegmen (Annelida) adalah tiga filum yang berbeda.',
      'Menganggap semua mamalia melahirkan. Monotremata seperti platipus dan landak semut bertelur, tetapi tetap tergolong mamalia karena berambut dan menyusui anaknya.'
    ],
    tutorTip: 'Untuk soal daur hidup tumbuhan, tandai tingkat ploidi di setiap tahap: meiosis mengubah 2n menjadi n, fertilisasi mengubah n menjadi 2n. Untuk soal klasifikasi hewan, urutkan pertanyaan: simetri tubuh, ada tidaknya rongga tubuh, segmentasi, lalu alat gerak atau eksoskeleton.'
  },
  questions: [
    dasar(
      'Dinding sel fungi tersusun atas...',
      ['kitin', 'selulosa', 'peptidoglikan', 'lignin'],
      'A',
      'Zat ini juga menyusun kerangka luar serangga.',
      '**Konsep:** Dinding sel fungi tersusun atas kitin, yaitu polisakarida nitrogen yang juga menyusun eksoskeleton serangga dan arthropoda. Komponen lain penyusun dinding sel fungi dapat berupa glukan.\n\n**Analisis:** Selulosa adalah penyusun utama dinding sel tumbuhan, peptidoglikan menyusun dinding sel bakteri, dan lignin memperkuat dinding sel jaringan kayu pada tumbuhan. Ketiganya bukan komponen utama dinding sel fungi. Kitin memberi bentuk dan kekuatan pada hifa fungi.\n\n**Kesimpulan:** Dinding sel fungi tersusun atas kitin.'
    ),
    dasar(
      'Pada tumbuhan lumut, fase yang dominan dalam daur hidupnya adalah...',
      ['sporofit berpembuluh yang berdaun sejati', 'zigot yang hidup bebas', 'gametofit haploid yang berklorofil dan hidup bebas', 'spora yang berukuran paling besar'],
      'C',
      'Lumut tidak berpembuluh dan sporofitnya menempel pada tumbuhan induk.',
      '**Konsep:** Pada tumbuhan lumut (Bryophyta), daur hidup mengalami pergiliran keturunan antara gametofit haploid ($n$) dan sporofit diploid ($2n$). Fase gametofit dominan, hidup bebas, berklorofil, dan berukuran lebih besar.\n\n**Analisis:** Tumbuhan lumut hijau yang biasa diamati sehari-hari adalah gametofit haploid yang menyerap air dan melakukan fotosintesis. Gametofit menghasilkan gamet melalui mitosis; peleburan gamet membentuk zigot yang berkembang menjadi sporofit $2n$. Sporofit lumut berukuran kecil, tidak mandiri, dan tetap melekat pada gametofit untuk memperoleh nutrisi. Lumut juga tidak berpembuluh dan tidak memiliki daun sejati.\n\n**Kesimpulan:** Fase yang dominan pada daur hidup lumut adalah gametofit haploid yang berklorofil dan hidup bebas.'
    ),
    dasar(
      'Pinus dan Cycas yang bijinya tidak terlindung dalam ovarium termasuk kelompok...',
      ['Angiospermae', 'Gymnospermae', 'Pteridophyta', 'Bryophyta'],
      'B',
      'Gymnos berarti telanjang.',
      '**Konsep:** Spermatophyta (tumbuhan berbiji) dibagi menjadi Gymnospermae (berbiji terbuka) dan Angiospermae (berbiji tertutup). Gymnospermae memiliki biji yang tidak dilindungi oleh ovarium atau daun buah.\n\n**Analisis:** Pinus dan Cycas membentuk biji pada permukaan sisik strobilus tanpa ovarium yang membungkusnya, sehingga termasuk Gymnospermae. Angiospermae memiliki biji di dalam buah yang berasal dari ovarium, misalnya mangga dan padi. Pteridophyta adalah tumbuhan paku yang berkembang biak dengan spora, sedangkan Bryophyta adalah lumut yang tidak memiliki biji.\n\n**Kesimpulan:** Pinus dan Cycas yang bijinya tidak terlindung dalam ovarium termasuk kelompok Gymnospermae.'
    ),
    dasar(
      'Hewan yang tubuhnya terdiri atas kepala, dada, dan abdomen serta memiliki tiga pasang kaki termasuk kelas...',
      ['Arachnida', 'Crustacea', 'Myriapoda', 'Insecta'],
      'D',
      'Hitung jumlah kaki dan bagian tubuhnya.',
      '**Konsep:** Insecta (serangga) adalah kelas Arthropoda yang tubuh dewasanya terbagi menjadi kepala, dada (toraks), dan abdomen, memiliki tiga pasang kaki (enam kaki), satu pasang antena, dan umumnya bersayap.\n\n**Analisis:** Arachnida memiliki tubuh terdiri atas sefalotoraks dan abdomen dengan empat pasang kaki. Crustacea umumnya memiliki dua pasang antena dan tubuh yang dibedakan menjadi sefalotoraks serta abdomen, dengan jumlah kaki bervariasi. Myriapoda memiliki tubuh bersegmen banyak dengan banyak pasang kaki. Hanya Insecta yang memiliki tiga pasang kaki dan tubuh tiga bagian.\n\n**Kesimpulan:** Hewan bertubuh kepala, dada, dan abdomen dengan tiga pasang kaki termasuk kelas Insecta.'
    ),
    dasar(
      'Ciri khas Aves (burung) yang membedakannya dari kelas vertebrata lain adalah...',
      ['kulit berkelenjar lendir dan bermetamorfosis', 'tubuh tertutup sisik kering dan suhu tubuh bergantung lingkungan', 'tubuh tertutup bulu, berdarah panas, dan tungkai depan berupa sayap', 'memiliki kelenjar susu, berambut, dan sebagian besar melahirkan'],
      'C',
      'Pikirkan struktur penutup tubuh khas burung.',
      '**Konsep:** Aves (burung) adalah vertebrata berdarah panas (endoterm) yang tubuhnya tertutup bulu, tungkai depan bermodifikasi menjadi sayap, memiliki paruh tanpa gigi, dan berkembang biak dengan bertelur.\n\n**Analisis:** Kulit berkelenjar lendir dan metamorfosis adalah ciri Amphibia. Tubuh bersisik kering dan suhu tubuh bergantung lingkungan adalah ciri Reptilia. Kelenjar susu, rambut, dan umumnya melahirkan adalah ciri Mammalia. Ciri khas Aves adalah tubuh tertutup bulu, berdarah panas, dan tungkai depan berupa sayap.\n\n**Kesimpulan:** Ciri khas Aves yang membedakannya dari vertebrata lain adalah tubuh tertutup bulu, berdarah panas, dan tungkai depan berupa sayap.'
    ),
    sedang(
      'Rhizopus oryzae pembuat tempe digolongkan ke Zygomycota karena...',
      ['membentuk basidium berisi basidiospora pada tubuh buah', 'membentuk askus berisi delapan askospora dalam kantung', 'hifanya bersekat dan tidak membentuk spora', 'hifanya tidak bersekat dan reproduksi seksualnya membentuk zigospora'],
      'D',
      'Zygo berasal dari zigospora.',
      '**Konsep:** Zygomycota adalah kelompok fungi yang hifanya umumnya bersifat senositik (tidak bersekat melintang) dan reproduksi seksualnya menghasilkan zigospora dari peleburan gametangia. Rhizopus oryzae, pembuat tempe, termasuk Zygomycota.\n\n**Analisis:** Basidium yang berisi basidiospora adalah ciri Basidiomycota, sedangkan askus berisi delapan askospora adalah ciri Ascomycota. Hifa Zygomycota tidak bersekat dan reproduksi seksualnya membentuk zigospora yang berdinding tebal sebagai struktur tahan lama. Hifa yang bersekat dan tidak membentuk spora bukan ciri Zygomycota.\n\n**Kesimpulan:** Rhizopus oryzae digolongkan ke Zygomycota karena hifanya tidak bersekat dan reproduksi seksualnya membentuk zigospora.'
    ),
    sedang(
      'Lumut kerak (lichen) merupakan hasil simbiosis antara...',
      ['fungi dengan alga atau sianobakteri yang saling menguntungkan', 'fungi dengan akar tumbuhan tingkat tinggi yang membantu serapan hara', 'alga dengan bakteri patogen yang merugikan salah satu pihak', 'lumut hati dengan tumbuhan paku yang hidup berdampingan'],
      'A',
      'Simbiosis fungi dengan akar disebut mikoriza, bukan lichen.',
      '**Konsep:** Lumut kerak (lichen) adalah simbiosis mutualisme antara fungi (umumnya Ascomycota) dan organisme fotosintetik, yaitu alga hijau atau sianobakteri. Kedua pihak saling memperoleh keuntungan.\n\n**Analisis:** Fungi menyediakan perlindungan, air, dan zat mineral bagi alga atau sianobakteri. Sebaliknya, alga atau sianobakteri berfotosintesis dan menyediakan makanan berupa karbohidrat bagi fungi. Simbiosis fungi dengan akar tumbuhan tingkat tinggi yang membantu penyerapan hara disebut mikoriza, bukan lichen. Hubungan yang merugikan salah satu pihak adalah parasitisme, dan lumut hati bukan bagian dari lichen.\n\n**Kesimpulan:** Lumut kerak merupakan simbiosis mutualisme antara fungi dengan alga atau sianobakteri yang saling menguntungkan.'
    ),
    sedang(
      'Perbedaan utama tumbuhan paku dengan lumut adalah...',
      ['paku tidak berpembuluh sedangkan lumut sudah memiliki xilem dan floem', 'paku berpembuluh dengan sporofit dominan, lumut tak berpembuluh dengan gametofit dominan', 'paku berbiji sedangkan lumut berkembang biak dengan spora saja', 'fase dominan paku adalah gametofit yang berukuran lebih besar'],
      'B',
      'Bandingkan keberadaan xilem-floem dan fase dominan masing-masing.',
      '**Konsep:** Tumbuhan paku (Pteridophyta) sudah memiliki jaringan pembuluh xilem dan floem, serta fase sporofit yang dominan. Tumbuhan lumut (Bryophyta) belum memiliki jaringan pembuluh dan fase gametofitnya dominan. Keduanya berkembang biak dengan spora.\n\n**Analisis:** Karena memiliki xilem dan floem, sporofit paku dapat tumbuh lebih besar, mandiri, dan berdaun sejati. Pada lumut, sporofit berukuran kecil dan bergantung pada gametofit yang dominan. Baik paku maupun lumut tidak menghasilkan biji, sehingga pernyataan paku berbiji salah. Pernyataan bahwa paku tidak berpembuluh dan gametofit paku dominan juga terbalik.\n\n**Kesimpulan:** Perbedaan utamanya adalah paku berpembuluh dengan sporofit dominan, sedangkan lumut tidak berpembuluh dengan gametofit dominan.'
    ),
    sedang(
      'Sel tubuh jagung memiliki 20 kromosom (2n = 20). Jumlah kromosom pada sel endosperma bijinya adalah...',
      ['10', '20', '40', '30'],
      'D',
      'Endosperma angiospermae bersifat triploid (3n).',
      '**Diketahui:** Sel tubuh jagung diploid dengan $2n = 20$, sehingga jumlah kromosom haploid $n = \\frac{20}{2} = 10$. Endosperma pada angiospermae bersifat triploid ($3n$) karena terbentuk dari peleburan satu inti sperma ($n$) dengan dua inti kandung lembaga sekunder (masing-masing $n$).\n\n**Ditanya:** Jumlah kromosom pada sel endosperma biji jagung.\n\n**Langkah Penyelesaian:**\n1. Tentukan jumlah kromosom haploid:\n$$n = \\frac{2n}{2} = \\frac{20}{2} = 10$$\n2. Endosperma dibentuk dari satu sperma ($n$) dan dua inti kandung lembaga sekunder ($2 \\times n$), sehingga bersifat $3n$:\n$$3n = 3 \\times 10 = 30$$\n3. Jadi sel endosperma jagung memiliki 30 kromosom.\n\n**Kesimpulan:** Jumlah kromosom pada sel endosperma biji jagung adalah 30.'
    ),
    sedang(
      'Cacing tanah bertubuh bersegmen (metameri), memiliki rongga tubuh sejati, dan bergerak dengan bantuan seta. Cacing tanah termasuk filum...',
      ['Annelida', 'Nematoda', 'Platyhelminthes', 'Mollusca'],
      'A',
      'Annulus berarti cincin.',
      '**Konsep:** Annelida adalah cacing bersegmen (metameri) dengan tubuh tersusun atas segmen-segmen seperti cincin, memiliki rongga tubuh sejati (selomata), dan bergerak dengan bantuan seta serta otot. Cacing tanah adalah contoh Annelida.\n\n**Analisis:** Nematoda memiliki tubuh gilig tidak bersegmen dengan rongga tubuh semu (pseudoselomata). Platyhelminthes bertubuh pipih dan tidak memiliki rongga tubuh (aselomata), misalnya cacing pita. Mollusca bertubuh lunak, umumnya bermantel dan bercangkang, serta tidak bersegmen. Ciri bersegmen dengan selom sejati dan seta khas Annelida.\n\n**Kesimpulan:** Cacing tanah yang bertubuh bersegmen, memiliki rongga tubuh sejati, dan bergerak dengan seta termasuk filum Annelida.'
    ),
    tantangan(
      'Bintang laut dewasa bersimetri radial, berkulit berduri, dan bergerak dengan kaki tabung yang digerakkan sistem ambulakral. Filum bintang laut adalah...',
      ['Cnidaria', 'Echinodermata', 'Mollusca', 'Porifera'],
      'B',
      'Echinos berarti duri, derma berarti kulit.',
      '**Konsep:** Echinodermata (echinos = duri, derma = kulit) adalah hewan laut dengan kulit berduri, simetri radial pada saat dewasa, serta sistem ambulakral dengan kaki tabung untuk bergerak dan menangkap makanan.\n\n**Analisis:** Bintang laut dewasa memiliki lima lengan dengan simetri radial, permukaan tubuh berduri dari pelat kapur, dan kaki tabung yang digerakkan tekanan air sistem ambulakral. Cnidaria memiliki sel penyengat (knidosit), Mollusca bertubuh lunak bermantel, dan Porifera adalah spons berpori tanpa jaringan sejati. Ciri-ciri pada soal hanya cocok dengan Echinodermata.\n\n**Kesimpulan:** Bintang laut tersebut termasuk filum Echinodermata.'
    ),
    tantangan(
      'Hewan memiliki ciri: bilateral simetris, tidak bersegmen, rongga tubuh semu (pseudoselom), saluran pencernaan lengkap, dan tubuh gilig berkutikula. Hewan tersebut adalah...',
      ['cacing pita', 'cacing tanah', 'cacing gelang (Ascaris)', 'Hydra'],
      'C',
      'Tubuh gilig dan pseudoselomata adalah ciri khas satu filum cacing.',
      '**Konsep:** Nematoda adalah cacing gilig dengan ciri utama tubuh tidak bersegmen, dilapisi kutikula, memiliki rongga tubuh semu (pseudoselomata), saluran pencernaan lengkap dari mulut hingga anus, dan simetri bilateral. Ascaris (cacing gelang) adalah contohnya.\n\n**Analisis:** Cacing pita (Platyhelminthes) bertubuh pipih bersegmen proglotid dan tanpa saluran pencernaan lengkap. Cacing tanah (Annelida) bersegmen sejati dan memiliki rongga tubuh sejati. Hydra (Cnidaria) memiliki tentakel dengan knidosit dan tubuh berongga. Hanya cacing gelang Ascaris yang memiliki tubuh gilig berkutikula, pseudoselom, dan saluran pencernaan lengkap.\n\n**Kesimpulan:** Hewan dengan ciri tersebut adalah cacing gelang (Ascaris) dari filum Nematoda.'
    ),
    tantangan(
      'Tumbuhan berbiji lebih berhasil menguasai habitat darat dibandingkan paku terutama karena...',
      ['embrio terlindungi biji berbekal cadangan makanan dan penyerbukan tidak memerlukan air', 'sperma tumbuhan berbiji berflagel dan berenang bebas di permukaan tanah yang basah', 'fase gametofitnya dominan, berukuran besar, dan hidup bebas di tanah', 'tidak memiliki jaringan pembuluh sehingga tubuhnya lebih ringan dan mudah menyebar'],
      'A',
      'Bandingkan ketergantungan pembuahan pada air dan perlindungan embrio.',
      '**Konsep:** Tumbuhan berbiji (Spermatophyta) lebih berhasil mendominasi daratan karena memiliki biji yang melindungi embrio, menyediakan cadangan makanan, dan memungkinkan dormansi. Selain itu, pembuahan pada tumbuhan berbiji tidak bergantung pada air bebas karena serbuk sari disebarkan oleh angin, air, atau hewan.\n\n**Analisis:** Pada tumbuhan paku, pembuahan masih memerlukan setetes air agar sperma berflagel dapat berenang menuju sel telur, sehingga paku terbatas pada habitat lembap. Pada tumbuhan berbiji, embrio terlindungi dalam biji dan memperoleh cadangan makanan dari jaringan penyimpan, sehingga mampu bertahan pada kondisi kering. Gametofit tumbuhan berbiji juga sangat tereduksi dan tidak hidup bebas seperti pada paku. Pernyataan bahwa sperma tumbuhan berbiji berflagel bebas atau gametofitnya dominan tidak tepat.\n\n**Kesimpulan:** Tumbuhan berbiji lebih berhasil menguasai darat terutama karena embrio terlindungi dalam biji dan pembuahannya tidak memerlukan air bebas.'
    ),
    tantangan(
      'Sel daun sebuah tumbuhan paku memiliki 48 kromosom. Pernyataan yang benar mengenai daur hidupnya adalah...',
      ['spora memiliki 48 kromosom karena dibentuk melalui mitosis', 'protalus memiliki 48 kromosom karena tumbuh dari sel diploid', 'sel telur memiliki 48 kromosom karena berasal dari sel daun', 'spora dan protalus memiliki 24 kromosom, sedangkan zigot memiliki 48 kromosom'],
      'D',
      'Spora dibentuk melalui meiosis pada sporangium.',
      '**Diketahui:** Sel daun paku adalah sel tubuh sporofit yang diploid dengan $2n = 48$. Spora dibentuk melalui meiosis di dalam sporangium, sehingga jumlah kromosomnya haploid.\n\n**Ditanya:** Pernyataan yang benar tentang jumlah kromosom spora, protalus, zigot, dan sel telur.\n\n**Langkah Penyelesaian:**\n1. Meiosis pada sel sporofit ($2n = 48$) menghasilkan spora haploid:\n$$n = \\frac{48}{2} = 24$$\n2. Spora tumbuh melalui mitosis menjadi protalus (gametofit) yang juga haploid:\n$$\\text{protalus} = n = 24$$\n3. Gametofit menghasilkan sel telur haploid melalui mitosis, sehingga sel telur juga memiliki 24 kromosom.\n4. Peleburan sperma ($n = 24$) dan sel telur ($n = 24$) menghasilkan zigot diploid:\n$$2n = 24 + 24 = 48$$\n\n**Kesimpulan:** Spora dan protalus memiliki 24 kromosom, sedangkan zigot memiliki 48 kromosom.'
    ),
    tantangan(
      'Pernyataan yang benar mengenai kelas vertebrata adalah...',
      ['Amphibia berkulit kering bersisik dan bertelur bercangkang keras', 'Reptilia berdarah panas dan berkelenjar susu untuk anaknya', 'Mammalia berambut dan berkelenjar susu; sebagian besar melahirkan, kecuali monotremata', 'Pisces bernapas dengan paru-paru dan memiliki sirip tungkai'],
      'C',
      'Periksa penutup tubuh, suhu tubuh, dan cara bereproduksi masing-masing kelas.',
      '**Konsep:** Setiap kelas vertebrata memiliki ciri penutup tubuh, suhu tubuh, dan cara reproduksi yang khas. Mammalia berciri rambut dan kelenjar susu, umumnya melahirkan, tetapi ordo Monotremata (platipus dan landak semut) bertelur.\n\n**Analisis:** Amphibia berkulit lembap dan umumnya metamorfosis, bukan berkulit kering bersisik; kulit bersisik kering dan telur bercangkang keras adalah ciri Reptilia. Reptilia berdarah dingin dan tidak memiliki kelenjar susu. Pisces bernapas dengan insang, bukan paru-paru, dan siripnya bukan tungkai. Mammalia memiliki rambut dan kelenjar susu untuk menyusui anaknya, sebagian besar melahirkan, kecuali monotremata yang bertelur.\n\n**Kesimpulan:** Pernyataan yang benar adalah Mammalia berambut dan berkelenjar susu, sebagian besar melahirkan, kecuali monotremata.'
    )
  ]
});
