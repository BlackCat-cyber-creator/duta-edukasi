import { bab, dasar, sedang, tantangan } from '../author.js';

export default bab({
  grade: 10,
  number: 2,
  slug: 'virus-bakteri-dan-protista',
  title: 'Virus, Monera (Bakteri), dan Protista',
  element: 'Pemahaman Biologi: struktur dan siklus litik-lisogenik virus, klasifikasi Archaebacteria-Eubacteria, serta Protista mirip hewan/tumbuhan/jamur',
  summary: {
    overview: 'Virus, bakteri, dan protista mewakili kehidupan paling sederhana yang berperan besar sebagai penyebab penyakit sekaligus penopang daur materi dan bioteknologi. Bab ini membahas struktur virus dan dua siklus replikasinya (litik dan lisogenik), ciri bakteri meliputi bentuk, pewarnaan Gram, reproduksi, dan peranannya, klasifikasi Archaebacteria dan Eubacteria, serta tiga kelompok Protista (mirip hewan, tumbuhan, dan jamur) beserta contoh peranannya bagi manusia.',
    coreConcepts: [
      'Struktur Virus dan Sifat Aselular: Virus berukuran 20-300 nm, tersusun atas materi genetik (DNA atau RNA, tidak keduanya) yang dibungkus kapsid protein, dan sebagian memiliki selubung (amplop). Virus tidak memiliki sitoplasma, ribosom, dan metabolisme sendiri sehingga menjadi parasit obligat intrasel. Bakteriofag memiliki kepala, selubung ekor, dan serabut ekor.',
      'Siklus Litik dan Lisogenik: Siklus litik terdiri atas adsorpsi, penetrasi, sintesis (replikasi dan translasi), perakitan, dan lisis sel inang. Pada siklus lisogenik, DNA virus menyatu dengan DNA inang sebagai profag, diwariskan saat sel membelah, dan dapat beralih ke siklus litik jika terinduksi (misalnya sinar UV). Retrovirus seperti HIV memakai enzim reverse transkriptase untuk menyalin RNA menjadi DNA.',
      'Ciri dan Klasifikasi Bakteri: Bakteri adalah prokariota uniseluler. Archaebacteria (halofil, termofil, metanogen) hidup di lingkungan ekstrem dan tidak berdinding sel peptidoglikan, sedangkan Eubacteria memiliki peptidoglikan. Bentuk sel: kokus (bulat), basil (batang), spirilum (spiral), dan vibrio (koma). Pewarnaan Gram membedakan Gram positif (peptidoglikan tebal, ungu) dan Gram negatif (peptidoglikan tipis dengan membran luar, merah muda).',
      'Reproduksi dan Variasi Genetik Bakteri: Bakteri berkembang biak aseksual dengan pembelahan biner. Variasi genetik diperoleh melalui rekombinasi genetik: konjugasi (kontak langsung lewat pili), transformasi (mengambil DNA bebas dari lingkungan), dan transduksi (pemindahan DNA oleh bakteriofag). Mekanisme ini mempercepat penyebaran gen resistensi antibiotik.',
      'Peran Bakteri bagi Lingkungan dan Manusia: Rhizobium dan Azotobacter memfiksasi nitrogen; Nitrosomonas dan Nitrobacter melakukan nitrifikasi; Lactobacillus mengolah yoghurt; Escherichia coli dipakai untuk memproduksi insulin rekombinan. Bakteri patogen contohnya Salmonella typhi (tifus), Mycobacterium tuberculosis (TBC), dan Vibrio cholerae (kolera).',
      'Tiga Kelompok Protista: Protista mirip hewan (protozoa) dikelompokkan berdasarkan alat gerak: Rhizopoda (kaki semu, Amoeba), Ciliata (silia, Paramecium), Flagellata (flagel, Trypanosoma), dan Apicomplexa (tanpa alat gerak, Plasmodium). Protista mirip tumbuhan (alga) berfotosintesis, misalnya Euglena, diatom, dan ganggang merah/cokelat/hijau. Protista mirip jamur meliputi jamur lendir dan Oomycota.'
    ],
    keyFormulas: [
      { label: 'Pertumbuhan Eksponensial Bakteri', formula: 'N_t = N_0 \\cdot 2^{n} \\qquad n = \\dfrac{t}{g}' },
      { label: 'Titer Virus (Uji Plak)', formula: '\\text{PFU/mL} = \\dfrac{\\text{jumlah plak}}{\\text{faktor pengenceran} \\times \\text{volume (mL)}}' },
      { label: 'Perbesaran Mikroskop Cahaya', formula: 'M_{\\text{total}} = M_{\\text{okuler}} \\times M_{\\text{objektif}} \\qquad \\text{ukuran asli} = \\dfrac{\\text{ukuran bayangan}}{M_{\\text{total}}}' },
      { label: 'Tahapan Siklus Litik', formula: '\\text{adsorpsi} \\to \\text{penetrasi} \\to \\text{sintesis} \\to \\text{perakitan} \\to \\text{lisis}' }
    ],
    workedExamples: [
      {
        title: 'Menghitung jumlah bakteri setelah waktu tertentu',
        problem: 'Satu sel bakteri memiliki waktu generasi 20 menit. Berapa jumlah sel setelah 3 jam jika kondisi pertumbuhan ideal?',
        solution: 'Waktu 3 jam = 180 menit sehingga jumlah generasi n = 180 / 20 = 9. Jumlah sel N = N₀ × 2ⁿ = 1 × 2⁹ = 512 sel.'
      },
      {
        title: 'Menghitung titer virus dari uji plak',
        problem: 'Dari 0,1 mL suspensi bakteriofag pada pengenceran 10⁻⁶ terbentuk 45 plak. Berapa titer fag pada suspensi awal?',
        solution: 'Titer = jumlah plak / (faktor pengenceran × volume) = 45 / (10⁻⁶ × 0,1) = 45 / 10⁻⁷ = 4,5 × 10⁸ PFU/mL.'
      },
      {
        title: 'Menentukan ukuran asli dari perbesaran mikroskop',
        problem: 'Paramecium diamati dengan lensa okuler 10× dan objektif 40×. Panjang bayangannya yang diukur adalah 40 mm. Berapa ukuran sebenarnya?',
        solution: 'Perbesaran total = 10 × 40 = 400×. Ukuran asli = 40 mm / 400 = 0,1 mm = 100 µm, sesuai kisaran ukuran Paramecium.'
      }
    ],
    misconceptions: [
      'Menganggap virus adalah sel prokariotik sederhana. Virus bukan sel: tidak punya sitoplasma, membran sel, maupun ribosom dan hanya aktif replikasi di dalam sel inang.',
      'Mengira antibiotik dapat mengobati flu atau infeksi virus. Antibiotik menarget struktur bakteri (dinding peptidoglikan, ribosom bakteri) yang tidak dimiliki virus.',
      'Menganggap semua bakteri merugikan. Banyak bakteri menguntungkan: pengurai, pemfiksasi nitrogen, penghasil yoghurt, dan flora normal usus.',
      'Menyamakan semua protista dengan hewan sederhana. Protista terdiri atas tiga kelompok berbeda (mirip hewan, tumbuhan, dan jamur); alga misalnya berfotosintesis dan bukan protozoa.'
    ],
    tutorTip: 'Untuk soal pertumbuhan bakteri, ubah semua waktu ke satuan yang sama lebih dahulu, hitung n = t/g, lalu pangkatkan 2. Untuk soal protista, kelompokkan dengan kata kunci alat gerak (kaki semu, silia, flagel, tanpa alat gerak) atau kemampuan fotosintesis.'
  },
  questions: [
    dasar(
      'Bagian virus yang tersusun atas protein dan membungkus materi genetik disebut...',
      ['nukleoid', 'ribosom', 'kapsid', 'plasmid'],
      'C',
      'Ingat bahwa virus tidak memiliki ribosom maupun nukleoid.',
      '**Konsep:** Virus adalah partikel aselular yang tersusun atas materi genetik (DNA atau RNA) yang dibungkus oleh selubung protein. Selubung protein ini disebut kapsid, dan kapsid bersama materi genetiknya disebut nukleokapsid.\n\n**Analisis:** Kapsid melindungi materi genetik virus dari lingkungan serta membantu virus menempel pada sel inang. Nukleoid dan plasmid adalah struktur khas sel bakteri, sedangkan ribosom adalah organel sintesis protein yang tidak dimiliki virus. Dengan demikian bagian yang tersusun atas protein dan membungkus materi genetik virus adalah kapsid.\n\n**Kesimpulan:** Bagian virus yang tersusun atas protein dan membungkus materi genetik disebut kapsid.'
    ),
    dasar(
      'Virus disebut parasit obligat intraselular karena...',
      ['dapat tumbuh pada media agar nutrien', 'berkembang biak dengan pembelahan biner', 'memiliki ribosom sendiri untuk sintesis protein', 'hanya dapat bereplikasi di dalam sel inang hidup karena tidak memiliki perangkat metabolisme sendiri'],
      'D',
      'Kaitkan dengan sifat virus yang aselular.',
      '**Konsep:** Virus disebut parasit obligat intraselular karena tidak memiliki perangkat metabolisme sendiri, seperti ribosom, enzim penghasil ATP, dan organel, sehingga hanya dapat bereplikasi di dalam sel inang yang hidup.\n\n**Analisis:** Di luar sel inang virus hanya berupa partikel inert yang tidak tumbuh atau membelah. Untuk memperbanyak diri, virus menyuntikkan materi genetiknya ke sel hidup lalu memanfaatkan ribosom, enzim, dan energi sel inang untuk sintesis protein serta replikasi genom. Karena itu virus tidak dapat dibiakkan pada media agar nutrien, tidak membelah dengan pembelahan biner, dan tidak memiliki ribosom sendiri.\n\n**Kesimpulan:** Virus disebut parasit obligat intraselular karena hanya dapat bereplikasi di dalam sel inang hidup dan tidak memiliki perangkat metabolisme sendiri.'
    ),
    dasar(
      'Bakteri yang selnya berbentuk batang disebut...',
      ['basil', 'kokus', 'spirilum', 'vibrio'],
      'A',
      'Bentuk bulat disebut kokus, spiral disebut spirilum.',
      '**Konsep:** Bakteri dikelompokkan berdasarkan bentuk selnya menjadi kokus (bulat), basil (batang), spirilum (spiral), dan vibrio (koma).\n\n**Analisis:** Basil adalah bakteri berbentuk batang, misalnya Escherichia coli dan Bacillus subtilis. Kokus berbentuk bulat seperti bola, spirilum berbentuk spiral, dan vibrio berbentuk koma atau batang bengkok. Jadi bakteri berbentuk batang disebut basil.\n\n**Kesimpulan:** Bakteri yang selnya berbentuk batang disebut basil.'
    ),
    dasar(
      'Rhizobium yang hidup di bintil akar tanaman kacang-kacangan berperan dalam...',
      ['mengubah amonia menjadi nitrat', 'memfiksasi nitrogen bebas (N₂) menjadi senyawa amonia', 'mengubah nitrat menjadi gas nitrogen', 'melakukan fotosintesis anoksigenik'],
      'B',
      'Bintil akar adalah tempat fiksasi nitrogen.',
      '**Konsep:** Daur nitrogen melibatkan beberapa proses, yaitu fiksasi nitrogen, amonifikasi, nitrifikasi, asimilasi, dan denitrifikasi. Bakteri Rhizobium bersimbiosis pada bintil akar tanaman kacang-kacangan dan berperan dalam fiksasi nitrogen.\n\n**Analisis:** Rhizobium mengikat nitrogen bebas dari udara ($\\text{N}_2$) dan mengubahnya menjadi amonia ($\\text{NH}_3$) atau senyawa amonium yang dapat digunakan tumbuhan untuk membentuk protein dan asam nukleat. Pengubahan amonia menjadi nitrat adalah nitrifikasi oleh Nitrosomonas dan Nitrobacter, sedangkan pengubahan nitrat menjadi gas nitrogen adalah denitrifikasi. Fotosintesis anoksigenik dilakukan bakteri fotosintetik seperti bakteri sulfur hijau, bukan Rhizobium.\n\n**Kesimpulan:** Rhizobium berperan memfiksasi nitrogen bebas ($\\text{N}_2$) menjadi senyawa amonia.'
    ),
    dasar(
      'Plasmodium penyebab malaria tergolong protista mirip hewan dari kelompok...',
      ['Rhizopoda', 'Ciliata', 'Flagellata', 'Apicomplexa (Sporozoa)'],
      'D',
      'Plasmodium tidak memiliki alat gerak khusus pada fase dewasa.',
      '**Konsep:** Protista mirip hewan (protozoa) dikelompokkan berdasarkan alat geraknya menjadi Rhizopoda (kaki semu), Ciliata (silia), Flagellata (flagel), dan Apicomplexa atau Sporozoa (tidak memiliki alat gerak khusus pada fase tertentu). Plasmodium adalah penyebab malaria.\n\n**Analisis:** Plasmodium tidak bergerak dengan kaki semu, silia, atau flagel. Pada fase tertentu Plasmodium memiliki kompleks apikal yang digunakan untuk menembus sel inang. Plasmodium ditularkan melalui gigitan nyamuk Anopheles betina dan menginfeksi sel hati serta sel darah merah. Oleh karena itu Plasmodium digolongkan ke Apicomplexa (Sporozoa).\n\n**Kesimpulan:** Plasmodium penyebab malaria tergolong protista mirip hewan dari kelompok Apicomplexa (Sporozoa).'
    ),
    sedang(
      'Urutan tahap siklus litik bakteriofag yang benar adalah...',
      ['penetrasi - adsorpsi - sintesis - perakitan - lisis', 'adsorpsi - penetrasi - sintesis - perakitan - lisis', 'adsorpsi - sintesis - penetrasi - lisis - perakitan', 'lisis - adsorpsi - penetrasi - sintesis - perakitan'],
      'B',
      'Virus harus menempel dahulu sebelum memasukkan materi genetiknya.',
      '**Konsep:** Siklus litik bakteriofag terdiri atas lima tahap utama: adsorpsi, penetrasi, sintesis, perakitan, dan lisis.\n\n**Analisis:** Tahap pertama adalah adsorpsi, yaitu fag menempel pada reseptor spesifik di permukaan sel bakteri. Setelah itu penetrasi, yaitu materi genetik fag disuntikkan ke dalam sel. Pada tahap sintesis, materi genetik fag mengendalikan sel inang untuk membuat komponen virus baru. Komponen tersebut kemudian dirakit menjadi virion baru pada tahap perakitan. Terakhir, lisis, yaitu sel inang pecah dan melepaskan virion baru. Urutan yang benar adalah adsorpsi - penetrasi - sintesis - perakitan - lisis.\n\n**Kesimpulan:** Urutan tahap siklus litik yang benar adalah adsorpsi - penetrasi - sintesis - perakitan - lisis.'
    ),
    sedang(
      'Perbedaan utama siklus lisogenik dengan siklus litik adalah...',
      ['pada lisogenik DNA virus menyatu dengan DNA inang sebagai profag dan diwariskan ke sel anak tanpa lisis segera', 'pada lisogenik sel inang segera pecah setelah virus masuk', 'pada litik DNA virus selalu menjadi profag', 'siklus lisogenik menghasilkan ratusan virus baru seketika'],
      'A',
      'Profag adalah DNA virus yang tersisip dalam kromosom inang.',
      '**Konsep:** Siklus litik dan lisogenik adalah dua jalur replikasi virus. Pada siklus litik, sel inang segera dihancurkan setelah virion baru terbentuk. Pada siklus lisogenik, materi genetik virus tidak langsung menghasilkan virion baru.\n\n**Analisis:** Pada siklus lisogenik, DNA virus menyisip ke dalam kromosom inang menjadi profag. Profag bereplikasi bersama DNA inang dan diwariskan ke sel anak tanpa menyebabkan lisis. Siklus litik baru terjadi jika profag terinduksi dan keluar dari kromosom. Pernyataan bahwa sel inang segera pecah, DNA selalu menjadi profag pada siklus litik, atau lisogenik langsung menghasilkan banyak virus baru bertentangan dengan mekanisme tersebut.\n\n**Kesimpulan:** Perbedaan utama siklus lisogenik adalah DNA virus menyatu dengan DNA inang sebagai profag dan diwariskan ke sel anak tanpa lisis segera.'
    ),
    sedang(
      'Bakteri Gram positif tampak berwarna ungu setelah pewarnaan Gram karena...',
      ['dinding selnya tipis sehingga kristal violet mudah terlepas oleh alkohol', 'tidak memiliki dinding sel sama sekali', 'lapisan peptidoglikannya tebal sehingga menahan kristal violet setelah dicuci alkohol', 'memiliki membran luar berisi lipopolisakarida'],
      'C',
      'Bandingkan ketebalan peptidoglikan Gram positif dan Gram negatif.',
      '**Konsep:** Pewarnaan Gram membedakan bakteri berdasarkan struktur dinding selnya. Bakteri Gram positif memiliki peptidoglikan tebal, sedangkan bakteri Gram negatif memiliki peptidoglikan tipis dan membran luar berisi lipopolisakarida.\n\n**Analisis:** Pada pewarnaan Gram, kristal violet masuk ke sel dan membentuk kompleks dengan iodium. Pada bakteri Gram positif, lapisan peptidoglikan yang tebal menyusut oleh alkohol sehingga kompleks kristal violet-iodium terperangkap dan sel tetap berwarna ungu. Pada Gram negatif, peptidoglikan tipis dan membran luar larut oleh alkohol, warna ungu luntur, lalu sel menyerap safranin sehingga tampak merah muda.\n\n**Kesimpulan:** Bakteri Gram positif tampak ungu karena lapisan peptidoglikannya tebal sehingga menahan kristal violet setelah dicuci alkohol.'
    ),
    sedang(
      'Satu sel bakteri membelah setiap 30 menit pada kondisi optimum. Jumlah sel setelah 4 jam adalah...',
      ['128 sel', '256 sel', '512 sel', '1.024 sel'],
      'B',
      'Hitung dahulu jumlah generasi n = t / g.',
      '**Diketahui:** Jumlah sel awal $N_0 = 1$. Waktu pembelahan $g = 30\\text{ menit}$. Waktu total $t = 4\\text{ jam} = 4 \\times 60 = 240\\text{ menit}$. Setiap generasi jumlah sel berlipat dua, sehingga $N = N_0 \\cdot 2^n$.\n\n**Ditanya:** Jumlah sel bakteri setelah 4 jam.\n\n**Langkah Penyelesaian:**\n1. Hitung jumlah generasi (pembelahan) selama 4 jam:\n$$n = \\frac{t}{g} = \\frac{240\\text{ menit}}{30\\text{ menit}} = 8$$\n2. Hitung jumlah sel akhir:\n$$N = N_0 \\cdot 2^n = 1 \\cdot 2^8 = 256\\text{ sel}$$\n\n**Kesimpulan:** Setelah 4 jam jumlah sel bakterinya adalah 256 sel.'
    ),
    sedang(
      'Pasangan bakteri dan perannya dalam daur nitrogen yang benar adalah...',
      ['Nitrosomonas: mengubah nitrat menjadi nitrit', 'Nitrobacter: mengubah amonia menjadi nitrit', 'Rhizobium: mengubah nitrat menjadi gas nitrogen', 'Nitrobacter: mengubah nitrit menjadi nitrat'],
      'D',
      'Nitrifikasi berlangsung dua tahap: amonia, nitrit, lalu nitrat.',
      '**Konsep:** Nitrifikasi adalah oksidasi amonia menjadi nitrat yang berlangsung dua tahap: amonia dioksidasi menjadi nitrit oleh Nitrosomonas, lalu nitrit dioksidasi menjadi nitrat oleh Nitrobacter. Rhizobium berperan dalam fiksasi nitrogen.\n\n**Analisis:** Nitrosomonas mengubah amonia menjadi nitrit, bukan nitrat menjadi nitrit. Nitrobacter mengubah nitrit menjadi nitrat, bukan amonia menjadi nitrit. Rhizobium memfiksasi $\\text{N}_2$ menjadi amonia, bukan mengubah nitrat menjadi gas nitrogen; pengubahan nitrat menjadi gas nitrogen dilakukan bakteri denitrifikasi. Dengan demikian pasangan yang benar adalah Nitrobacter mengubah nitrit menjadi nitrat.\n\n**Kesimpulan:** Pasangan bakteri dan peran yang benar dalam daur nitrogen adalah Nitrobacter mengubah nitrit menjadi nitrat.'
    ),
    tantangan(
      'Antibiotik penisilin menghambat pembentukan dinding peptidoglikan bakteri, tetapi tidak efektif mengobati influenza. Alasan yang paling tepat adalah...',
      ['virus influenza terlalu kecil untuk dijangkau antibiotik', 'virus influenza tidak memiliki materi genetik', 'virus tidak memiliki dinding peptidoglikan maupun metabolisme sendiri sehingga sasaran antibiotik tidak ada', 'virus influenza termasuk bakteri Gram negatif'],
      'C',
      'Tentukan apa sasaran kerja penisilin dan apakah virus memilikinya.',
      '**Konsep:** Antibiotik penisilin bekerja dengan menghambat sintesis peptidoglikan, yaitu komponen utama dinding sel bakteri. Virus bukan sel dan tidak memiliki dinding sel peptidoglikan maupun metabolisme sendiri.\n\n**Analisis:** Virus influenza tersusun atas materi genetik (RNA) dan kapsid protein, tanpa dinding sel peptidoglikan, ribosom, atau enzim metabolisme sendiri. Replikasinya sepenuhnya memakai mesin sel inang. Karena penisilin menargetkan proses pembentukan peptidoglikan yang tidak dimiliki virus, tidak ada sasaran kerja antibiotik pada virus influenza. Alasan ukuran virus, tidak adanya materi genetik, atau penggolongan virus sebagai bakteri Gram negatif semuanya tidak tepat.\n\n**Kesimpulan:** Penisilin tidak efektif mengobati influenza karena virus tidak memiliki dinding peptidoglikan maupun metabolisme sendiri sehingga sasaran antibiotik tidak ada.'
    ),
    tantangan(
      'Dari 0,1 mL suspensi bakteriofag pengenceran 10⁻⁶ diperoleh 45 plak pada lapisan bakteri. Titer fag pada suspensi awal adalah...',
      ['4,5 × 10⁸ PFU/mL', '4,5 × 10⁷ PFU/mL', '4,5 × 10⁶ PFU/mL', '4,5 × 10⁹ PFU/mL'],
      'A',
      'Titer = plak / (pengenceran × volume).',
      '**Diketahui:** Jumlah plak $= 45\\text{ PFU}$. Pengenceran $= 10^{-6}$. Volume suspensi yang ditanam $V = 0{,}1\\text{ mL} = 10^{-1}\\text{ mL}$. Titer fag dihitung dengan rumus $T = \\frac{\\text{jumlah plak}}{V \\times \\text{pengenceran}}$.\n\n**Ditanya:** Titer fag pada suspensi awal.\n\n**Langkah Penyelesaian:**\n1. Tuliskan rumus titer:\n$$T = \\frac{\\text{jumlah plak}}{V \\times \\text{faktor pengenceran}}$$\n2. Substitusikan nilai yang diketahui:\n$$T = \\frac{45}{0{,}1\\text{ mL} \\times 10^{-6}} = \\frac{45}{10^{-7}\\text{ mL}}$$\n3. Hitung hasilnya:\n$$T = 45 \\times 10^{7} = 4{,}5 \\times 10^{8}\\text{ PFU/mL}$$\n\n**Kesimpulan:** Titer bakteriofag pada suspensi awal adalah $4{,}5 \\times 10^{8}\\text{ PFU/mL}$.'
    ),
    tantangan(
      'Bakteri resisten antibiotik memindahkan plasmid berisi gen resistensi ke bakteri peka melalui kontak langsung memakai pili. Proses tersebut disebut...',
      ['transformasi', 'transduksi', 'pembelahan biner', 'konjugasi'],
      'D',
      'Perhatikan kata kunci pili dan kontak langsung antarsel.',
      '**Konsep:** Transfer gen antarbakteri dapat terjadi melalui transformasi (pengambilan DNA bebas dari lingkungan), transduksi (pemindahan DNA melalui bakteriofag), dan konjugasi (pemindahan DNA melalui kontak langsung antarsel, biasanya melalui pili).\n\n**Analisis:** Pada soal, bakteri resisten memindahkan plasmid berisi gen resistensi ke bakteri peka melalui kontak langsung dengan bantuan pili. Mekanisme ini adalah konjugasi. Transformasi tidak memerlukan kontak sel, transduksi memakai virus sebagai perantara, dan pembelahan biner hanya memperbanyak sel, bukan memindahkan plasmid antarbakteri yang berbeda.\n\n**Kesimpulan:** Perpindahan plasmid resistensi antibiotik melalui kontak langsung dengan pili disebut konjugasi.'
    ),
    tantangan(
      'Suatu virus bergenom RNA membawa enzim reverse transkriptase. Alur informasi genetik pada awal infeksi virus tersebut adalah...',
      ['RNA diterjemahkan menjadi protein, lalu protein disalin menjadi DNA', 'RNA virus disalin menjadi DNA, DNA menyatu ke genom inang, lalu ditranskripsi dan ditranslasi menjadi komponen virus', 'DNA virus ditranskripsi menjadi RNA kemudian kembali menjadi DNA', 'protein virus disalin langsung menjadi RNA inang'],
      'B',
      'Reverse transkriptase menyalin RNA menjadi DNA.',
      '**Konsep:** Retrovirus memiliki genom RNA dan membawa enzim reverse transkriptase. Enzim ini menyalin RNA menjadi DNA (transkripsi balik) sebelum DNA virus menyisip ke dalam kromosom inang.\n\n**Analisis:** Pertama, RNA virus disalin menjadi DNA oleh reverse transkriptase. DNA virus kemudian menyisip ke genom sel inang membentuk provirus. Gen virus lalu ditranskripsi menjadi mRNA dan ditranslasi menggunakan ribosom inang menjadi komponen virus, termasuk protein kapsid dan enzim reverse transkriptase. RNA genom baru juga dibuat untuk dirakit menjadi virion. Alur "RNA menjadi protein lalu disalin menjadi DNA" tidak sesuai mekanisme tersebut.\n\n**Kesimpulan:** Alur information genetik virus tersebut adalah RNA virus disalin menjadi DNA, DNA menyatu ke genom inang, lalu ditranskripsi dan ditranslasi menjadi komponen virus.'
    ),
    tantangan(
      'Preparat Paramecium diamati dengan lensa okuler 10× dan objektif 40×. Jika panjang bayangan yang terukur pada gambar 40 mm, ukuran sebenarnya Paramecium adalah...',
      ['1 µm', '10 µm', '100 µm', '400 µm'],
      'C',
      'Ukuran asli = ukuran bayangan dibagi perbesaran total.',
      '**Diketahui:** Perbesaran lensa okuler $= 10\\times$, perbesaran lensa objektif $= 40\\times$. Panjang bayangan Paramecium pada gambar $= 40\\text{ mm}$. Ukuran sebenarnya dihitung dengan rumus ukuran gambar dibagi perbesaran total.\n\n**Ditanya:** Ukuran sebenarnya Paramecium.\n\n**Langkah Penyelesaian:**\n1. Hitung perbesaran total mikroskop:\n$$M_{\\text{total}} = M_{\\text{okuler}} \\times M_{\\text{objektif}} = 10 \\times 40 = 400\\times$$\n2. Hitung ukuran nyata Paramecium dalam satuan mm:\n$$d = \\frac{40\\text{ mm}}{400} = 0{,}1\\text{ mm}$$\n3. Konversi ke mikrometer, dengan $1\\text{ mm} = 1000\\ \\mu\\text{m}$:\n$$d = 0{,}1 \\times 1000\\ \\mu\\text{m} = 100\\ \\mu\\text{m}$$\n\n**Kesimpulan:** Ukuran sebenarnya Paramecium adalah $100\\ \\mu\\text{m}$.'
    )
  ]
});
