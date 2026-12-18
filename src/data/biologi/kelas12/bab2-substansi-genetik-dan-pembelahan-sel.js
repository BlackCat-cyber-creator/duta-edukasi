import { bab, dasar, sedang, tantangan } from '../author.js';

export default bab({
  grade: 12,
  number: 2,
  slug: 'substansi-genetik-dan-pembelahan-sel',
  title: 'Materi Genetik, Sintesis Protein, dan Pembelahan Sel',
  element: 'Pemahaman Biologi: struktur DNA-RNA, replikasi, transkripsi, translasi kode genetik, serta siklus sel mitosis dan meiosis',
  summary: {
    overview: 'DNA menyimpan informasi genetik yang diwariskan dan diekspresikan menjadi protein melalui transkripsi dan translasi. Bab ini membahas struktur DNA dan RNA, aturan Chargaff, replikasi semikonservatif, tahapan sintesis protein dan kode genetik, jenis mutasi gen, serta pembelahan sel melalui mitosis dan meiosis, termasuk perhitungan jumlah basa, ikatan hidrogen, jumlah DNA hasil replikasi, dan variasi genetik pada gamet.',
    coreConcepts: [
      'Struktur DNA dan RNA: Nukleotida tersusun atas gula pentosa, gugus fosfat, dan basa nitrogen. DNA berupa heliks ganda antiparalel dengan gula deoksiribosa dan basa A-T (dua ikatan hidrogen) serta G-C (tiga ikatan hidrogen). RNA berupa untai tunggal dengan gula ribosa dan basa urasil sebagai pengganti timin; jenisnya mRNA, tRNA, dan rRNA. Aturan Chargaff menyatakan A = T dan G = C.',
      'Replikasi DNA: Replikasi bersifat semikonservatif: tiap DNA anak mengandung satu untai lama dan satu untai baru (Meselson-Stahl). Helikase membuka heliks, primase membentuk primer, DNA polimerase menambah nukleotida arah 5′ ke 3′, sehingga untai pemandu dibuat kontinu dan untai tertinggal dibuat sebagai fragmen Okazaki yang disambung ligase.',
      'Transkripsi dan Translasi: Pada transkripsi di inti, RNA polimerase menyalin untai templat DNA menjadi mRNA; pada eukariota mRNA diproses (tudung, ekor poli-A, pembuangan intron). Pada translasi di ribosom, kodon mRNA (tiga basa) dibaca oleh antikodon tRNA yang membawa asam amino. Translasi dimulai pada kodon AUG (metionin) dan berhenti pada UAA, UAG, atau UGA.',
      'Kode Genetik dan Mutasi: Kode genetik bersifat triplet, degeneratif (beberapa kodon untuk satu asam amino), dan hampir universal. Mutasi substitusi dapat bersifat diam (silent), missense, atau nonsense, sedangkan insersi dan delesi dapat menggeser kerangka baca (frameshift). Contoh missense adalah anemia sel sabit akibat penggantian asam glutamat dengan valin.',
      'Siklus Sel dan Mitosis: Siklus sel terdiri atas interfase (G1, S, G2) dan fase M. Mitosis berlangsung dalam profase, metafase (kromosom berjajar di ekuator), anafase (kromatid saudara berpisah), dan telofase, diikuti sitokinesis, menghasilkan dua sel anak diploid identik untuk pertumbuhan dan perbaikan jaringan. Gangguan kendali siklus sel dapat memicu kanker.',
      'Meiosis dan Variasi Genetik: Meiosis terdiri atas meiosis I (pemisahan kromosom homolog, pindah silang pada profase I) dan meiosis II (pemisahan kromatid), menghasilkan empat sel haploid berbeda secara genetik. Variasi berasal dari pindah silang dan pemilahan bebas kromosom homolog; pada manusia kombinasi tanpa pindah silang adalah 2 pangkat 23.'
    ],
    keyFormulas: [
      { label: 'Aturan Chargaff', formula: 'A = T,\\quad G = C \\qquad A + G = T + C = 50\\%' },
      { label: 'Ikatan Hidrogen dan Panjang DNA', formula: 'H = 2A + 3G \\qquad L = \\dfrac{N}{2} \\times 0{,}34\\ \\text{nm}' },
      { label: 'Jumlah DNA Hasil Replikasi', formula: '\\text{jumlah DNA} = 2^{n} \\qquad \\text{DNA bertanda untai lama} = 2' },
      { label: 'Kombinasi Gamet', formula: '\\text{kombinasi kromosom gamet} = 2^{n}\\quad (n = 23 \\text{ pada manusia})' }
    ],
    workedExamples: [
      {
        title: 'Menghitung komposisi basa, ikatan hidrogen, dan panjang DNA',
        problem: 'DNA untai ganda memiliki 2.000 nukleotida dengan 30 persen adenin. Hitung jumlah tiap basa, ikatan hidrogen, dan panjang DNA.',
        solution: 'A = T = 30% × 2.000 = 600 dan G = C = (100 - 60)/2 = 20% × 2.000 = 400. Ikatan hidrogen = 2 × 600 + 3 × 400 = 1.200 + 1.200 = 2.400. Jumlah pasangan basa 1.000 sehingga panjang = 1.000 × 0,34 nm = 340 nm.'
      },
      {
        title: 'Menerjemahkan DNA menjadi polipeptida',
        problem: 'Untai templat DNA 3′-TAC GGT CAA ATT-5′. Tentukan mRNA dan polipeptidanya (AUG = Met, CCA = Pro, GUU = Val, UAA = stop).',
        solution: 'mRNA komplementer: 5′-AUG CCA GUU UAA-3′. Kodon dibaca: AUG = Met, CCA = Pro, GUU = Val, UAA = kodon stop. Polipeptida: Met - Pro - Val.'
      },
      {
        title: 'Memprediksi hasil replikasi semikonservatif',
        problem: 'DNA berlabel ¹⁵N pada kedua untai direplikasi dalam medium ¹⁴N selama dua generasi. Tentukan komposisi DNA pada generasi kedua.',
        solution: 'Setelah dua replikasi terdapat 2² = 4 DNA. Dua DNA bersifat hibrid (satu untai ¹⁵N dan satu untai ¹⁴N), dan dua DNA bersifat ringan (kedua untai ¹⁴N). Tidak ada DNA yang kedua untainya ¹⁵N.'
      }
    ],
    misconceptions: [
      'Mengira RNA mengandung timin. Pada RNA, urasil menggantikan timin dan gulanya ribosa, bukan deoksiribosa.',
      'Mengira mutasi selalu merugikan. Mutasi silent tidak mengubah asam amino, dan sebagian mutasi menjadi sumber variasi yang menguntungkan.',
      'Menganggap mitosis menghasilkan sel haploid. Mitosis menghasilkan dua sel anak diploid identik, sedangkan meiosis menghasilkan sel haploid.',
      'Menukar kodon dan antikodon. Kodon berada pada mRNA, sedangkan antikodon berada pada tRNA dan berpasangan komplementer dengan kodon.'
    ],
    tutorTip: 'Untuk soal transkripsi, buat pasangan komplementer dengan aturan A-U, T-A, G-C, C-G dari untai templat. Untuk soal replikasi, ingat jumlah DNA = 2 pangkat n dan selalu hanya dua DNA yang menyimpan untai lama.'
  },
  questions: [
    dasar(
      'Basa nitrogen yang hanya terdapat pada RNA adalah...',
      ['adenin', 'timin', 'guanin', 'urasil'],
      'D',
      'Basa ini menggantikan timin pada RNA.',
      '**Konsep:** RNA dan DNA sama-sama tersusun atas nukleotida dengan basa nitrogen adenin (A), guanin (G), dan sitosin (C), tetapi memiliki satu basa khas yang berbeda.\n\n**Analisis:** Pada RNA, basa timin (T) digantikan oleh urasil (U) yang berpasangan dengan adenin. Timin hanya terdapat pada DNA, sedangkan adenin dan guanin terdapat baik pada DNA maupun RNA. Dengan demikian, basa nitrogen yang hanya terdapat pada RNA adalah urasil.\n\n**Kesimpulan:** Basa nitrogen yang hanya terdapat pada RNA adalah urasil.'
    ),
    dasar(
      'Pasangan basa pada DNA yang dihubungkan tiga ikatan hidrogen adalah...',
      ['adenin dan timin', 'adenin dan urasil', 'guanin dan sitosin', 'timin dan sitosin'],
      'C',
      'Pasangan purin-pirimidin yang paling kuat.',
      '**Konsep:** Pada molekul DNA, basa nitrogen berpasangan secara komplementer antara purin dan pirimidin, yaitu adenin (A) dengan timin (T) dan guanin (G) dengan sitosin (C).\n\n**Analisis:** Pasangan A–T dihubungkan oleh dua ikatan hidrogen, sedangkan pasangan G–C dihubungkan oleh tiga ikatan hidrogen sehingga ikatan G–C lebih kuat. Pasangan adenin–urasil tidak ditemukan pada DNA (urasil ada pada RNA), dan timin–sitosin bukan pasangan basa komplementer. Jadi pasangan basa dengan tiga ikatan hidrogen adalah guanin dan sitosin.\n\n**Kesimpulan:** Pasangan basa pada DNA yang dihubungkan tiga ikatan hidrogen adalah guanin dan sitosin.'
    ),
    dasar(
      'Enzim yang menambahkan nukleotida baru ke untai DNA yang sedang disintesis pada replikasi adalah...',
      ['helikase', 'DNA polimerase', 'ligase', 'primase'],
      'B',
      'Helikase hanya membuka heliks.',
      '**Konsep:** Replikasi DNA berlangsung melalui beberapa enzim dengan fungsi berbeda: helikase membuka heliks DNA, primase membuat primer RNA, DNA polimerase menyintesis untai DNA baru, dan ligase menyambung fragmen.\n\n**Analisis:** DNA polimerase adalah enzim yang menambahkan nukleotida baru ke ujung 3′ untai DNA yang sedang disintesis dengan membaca untai cetakan, sehingga untai baru tumbuh pada arah 5′ ke 3′. Helikase hanya memutus ikatan hidrogen untuk membuka heliks, primase membentuk primer sebagai titik awal sintesis, dan ligase menyambung fragmen Okazaki setelah sintesis selesai.\n\n**Kesimpulan:** Enzim yang menambahkan nukleotida baru ke untai DNA yang sedang disintesis adalah DNA polimerase.'
    ),
    dasar(
      'Tahap pembentukan mRNA menggunakan DNA sebagai cetakan disebut...',
      ['transkripsi', 'translasi', 'replikasi', 'sitokinesis'],
      'A',
      'Tahap ini terjadi di inti sel eukariota.',
      '**Konsep:** Dogma sentral biologi molekuler menjelaskan alur informasi genetik, yaitu DNA ditranskripsi menjadi RNA lalu RNA ditranslasi menjadi protein.\n\n**Analisis:** Transkripsi adalah proses penyalinan informasi genetik dari DNA menjadi mRNA dengan bantuan RNA polimerase, yang pada eukariota terjadi di dalam inti sel. Translasi adalah penerjemahan kodon mRNA menjadi urutan asam amino pada ribosom di sitoplasma. Replikasi adalah penggandaan DNA untuk pewarisan sifat, sedangkan sitokinesis adalah pembagian sitoplasma saat pembelahan sel.\n\n**Kesimpulan:** Tahap pembentukan mRNA dengan DNA sebagai cetakan disebut transkripsi.'
    ),
    dasar(
      'Pada fase mitosis berikut, kromosom berjajar pada bidang ekuator sel pada fase...',
      ['profase', 'anafase', 'metafase', 'telofase'],
      'C',
      'Setelah fase ini kromatid saudara akan berpisah.',
      '**Konsep:** Mitosis terdiri atas fase profase, metafase, anafase, dan telofase yang masing-masing memiliki ciri khas pada kromosom.\n\n**Analisis:** Pada metafase, kromosom yang telah menggandakan diri menjadi dua kromatid saudara berjajar rapi pada bidang ekuator sel dan terikat pada serabut spindel, sehingga sebagian besar kromosom tampak di tengah sel. Pada profase kromosom mulai memendek dan selubung inti memudar, pada anafase kromatid saudara ditarik ke kutub yang berlawanan, dan pada telofase dua inti baru terbentuk. Jadi kromosom berjajar di bidang ekuator terjadi pada metafase.\n\n**Kesimpulan:** Fase saat kromosom berjajar pada bidang ekuator sel adalah metafase.'
    ),
    sedang(
      'Replikasi DNA bersifat semikonservatif, artinya...',
      ['setiap DNA anak terdiri atas satu untai lama dan satu untai baru', 'kedua untai DNA anak semuanya baru', 'DNA lama tetap utuh dan DNA baru terbentuk terpisah', 'fragmen DNA lama dan baru bercampur acak'],
      'A',
      'Semi berarti separuh.',
      '**Konsep:** Replikasi DNA bersifat semikonservatif, yaitu setiap molekul DNA baru tersusun atas satu untai DNA lama sebagai cetakan dan satu untai DNA baru hasil sintesis.\n\n**Analisis:** Saat DNA bereplikasi, kedua untai DNA lama memisah dan masing-masing berfungsi sebagai cetakan untuk membentuk untai pasangannya yang baru. Akibatnya, setiap DNA anak mengandung satu untai lama dan satu untai baru. Percobaan Meselson-Stahl dengan isotop nitrogen mendukung model semikonservatif ini. Pendapat bahwa kedua untai DNA anak seluruhnya baru (konservatif) atau bercampur acak tidak sesuai dengan hasil pengamatan tersebut.\n\n**Kesimpulan:** Replikasi semikonservatif berarti setiap DNA anak terdiri atas satu untai lama dan satu untai baru.'
    ),
    sedang(
      'Suatu molekul DNA mengandung 30 persen adenin. Persentase guanin dalam DNA tersebut adalah...',
      ['30%', '20%', '40%', '70%'],
      'B',
      'A = T dan A + G = 50 persen.',
      '**Diketahui:**\n- Persentase adenin (A) dalam DNA = 30%\n- Aturan pasangan basa: A = T dan G = C\n\n**Ditanya:** Persentase guanin (G) dalam DNA tersebut.\n\n**Langkah Penyelesaian:**\n1. Karena A berpasangan dengan T, maka persentase timin sama dengan adenin:\n$$A = T = 30\\%$$\n2. Jumlah A dan T adalah $30\\% + 30\\% = 60\\%$. Sisa basa adalah G dan C:\n$$G + C = 100\\% - 60\\% = 40\\%$$\n3. Karena G = C, maka masing-masing bernilai setengah dari 40%:\n$$G = C = \\frac{40\\%}{2} = 20\\%$$\n\n**Kesimpulan:** Persentase guanin dalam DNA tersebut adalah 20%.'
    ),
    sedang(
      'Sebuah mRNA 5′-AUG GCU UAA-3′ diterjemahkan (AUG = Met, GCU = Ala, UAA = stop). Jumlah asam amino pada polipeptida yang terbentuk adalah...',
      ['1', '3', '0', '2'],
      'D',
      'Kodon stop tidak menyandi asam amino.',
      '**Konsep:** Translasi membaca kodon pada mRNA satu per satu, dan setiap kodon stop (UAA, UAG, UGA) menandakan berakhirnya sintesis polipeptida tanpa menyandi asam amino.\n\n**Analisis:** Urutan mRNA $5\'\\text{-AUG GCU UAA-}3\'$ dibaca sebagai tiga kodon. Kodon AUG menyandi metionin (Met) sebagai kodon start, kodon GCU menyandi alanin (Ala), lalu kodon UAA adalah kodon stop yang mengakhiri translasi sehingga tidak menambah asam amino. Jadi polipeptida yang terbentuk adalah Met–Ala yang tersusun atas 2 asam amino.\n\n**Kesimpulan:** Jumlah asam amino pada polipeptida yang terbentuk adalah 2.'
    ),
    sedang(
      'Peristiwa pindah silang (crossing over) terjadi pada...',
      ['metafase II', 'anafase I', 'profase I', 'telofase II'],
      'C',
      'Kromosom homolog berpasangan membentuk tetrad.',
      '**Konsep:** Meiosis terdiri atas meiosis I dan meiosis II. Peristiwa penting yang menghasilkan variasi genetik adalah pindah silang dan pemilahan kromosom secara bebas.\n\n**Analisis:** Pindah silang (crossing over) adalah pertukaran segmen antara kromatid bukan saudara dari kromosom homolog. Peristiwa ini terjadi pada profase I ketika kromosom homolog berpasangan membentuk tetrad (bivalen) sehingga gen-gen yang tertaut dapat bertukar dan menghasilkan kombinasi gen baru. Pada metafase II, anafase I, dan telofase II kromosom tidak lagi berpasangan sebagai homolog atau sedang memisah, sehingga pindah silang tidak terjadi pada fase-fase tersebut.\n\n**Kesimpulan:** Peristiwa pindah silang terjadi pada profase I.'
    ),
    sedang(
      'Hasil akhir meiosis pada manusia dari satu sel diploid adalah...',
      ['dua sel diploid identik', 'empat sel diploid', 'dua sel haploid identik', 'empat sel haploid yang berbeda secara genetik'],
      'D',
      'Meiosis mengurangi jumlah kromosom dan menambah variasi.',
      '**Konsep:** Meiosis adalah pembelahan sel yang mengurangi jumlah kromosom menjadi setengah (haploid) dan menghasilkan sel kelamin atau spora.\n\n**Analisis:** Satu sel diploid mengalami meiosis I yang memisahkan kromosom homolog, lalu meiosis II yang memisahkan kromatid saudara, sehingga menghasilkan empat sel anak dengan jumlah kromosom haploid (n). Karena adanya pindah silang pada profase I dan pemilahan kromosom secara bebas saat anafase I, keempat sel anak tersebut tidak identik secara genetik. Ini berbeda dari mitosis yang menghasilkan dua sel diploid identik.\n\n**Kesimpulan:** Hasil akhir meiosis pada manusia dari satu sel diploid adalah empat sel haploid yang berbeda secara genetik.'
    ),
    tantangan(
      'DNA untai ganda berisi total 2.000 nukleotida dengan 30 persen adenin. Jumlah ikatan hidrogen antarbasa pada DNA tersebut adalah...',
      ['2.400', '2.600', '3.000', '1.800'],
      'A',
      'Hitung A, T, G, C lebih dahulu, lalu gunakan H = 2A + 3G.',
      '**Diketahui:**\n- Total nukleotida DNA = 2.000\n- Persentase adenin = 30%\n- A = T dan G = C\n\n**Ditanya:** Jumlah ikatan hidrogen antarbasa pada DNA tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung jumlah nukleotida adenin dan timin:\n$$A = T = 30\\% \\times 2000 = 600\\ \\text{nukleotida}$$\n2. Hitung sisa nukleotida untuk guanin dan sitosin:\n$$G + C = 2000 - (600 + 600) = 800$$\nKarena G = C, maka:\n$$G = C = \\frac{800}{2} = 400\\ \\text{nukleotida}$$\n3. Setiap pasangan A–T memiliki 2 ikatan hidrogen dan setiap pasangan G–C memiliki 3 ikatan hidrogen. Jumlah pasangan A–T sama dengan jumlah A (600 pasang), dan pasangan G–C sama dengan jumlah G (400 pasang), sehingga:\n$$H = 2A + 3G = 2(600) + 3(400) = 1200 + 1200 = 2400$$\n\n**Kesimpulan:** Total ikatan hidrogen antarbasa pada DNA tersebut adalah 2.400.'
    ),
    tantangan(
      'Untai templat DNA 3′-TAC GGT CAA ATT-5′ ditranskripsi dan ditranslasi (AUG = Met, CCA = Pro, GUU = Val, UAA = stop; GGU = Gly, CAA = Gln). Urutan polipeptida yang terbentuk adalah...',
      ['Met - Gly - Val', 'Met - Pro - Val', 'Met - Pro - Gln', 'Tyr - Gly - Gln'],
      'B',
      'Cari mRNA komplementer dari templat, lalu baca kodon.',
      '**Diketahui:**\n- Untai templat DNA: $3\'\\text{-TAC GGT CAA ATT-}5\'$\n- Kodon: AUG = Met, CCA = Pro, GUU = Val, UAA = stop; GGU = Gly, CAA = Gln\n\n**Ditanya:** Urutan polipeptida yang terbentuk setelah transkripsi dan translasi.\n\n**Langkah Penyelesaian:**\n1. Tentukan mRNA komplementer dari untai templat DNA dengan pasangan basa A–U, T–A, G–C, dan C–G, lalu tuliskan arahnya $5\'$ ke $3\'$:\n$$\\text{DNA templat: } 3\'\\text{-TAC GGT CAA ATT-}5\'$$\n$$\\text{mRNA: } 5\'\\text{-AUG CCA GUU UAA-}3\'$$\n2. Baca kodon mRNA satu per satu sesuai tabel kodon:\n- AUG = Met (metionin)\n- CCA = Pro (prolin)\n- GUU = Val (valin)\n- UAA = stop, sehingga translasi berhenti dan tidak menambah asam amino\n3. Urutan polipeptida yang terbentuk adalah Met–Pro–Val. Pilihan yang memuat Gln atau Gly keliru karena kodon CAA dan GGT tidak terdapat pada mRNA hasil transkripsi tersebut.\n\n**Kesimpulan:** Polipeptida yang terbentuk memiliki urutan Met–Pro–Val.'
    ),
    tantangan(
      'DNA berlabel ¹⁵N pada kedua untainya direplikasi dalam medium ¹⁴N selama dua generasi. Persentase DNA yang kedua untainya ringan (¹⁴N/¹⁴N) pada generasi kedua adalah...',
      ['0 persen', '25 persen', '75 persen', '50 persen'],
      'D',
      'Ada 2 pangkat 2 DNA, dan hanya dua yang menyimpan untai lama.',
      '**Diketahui:**\n- DNA awal berlabel $^{15}\\text{N}$ pada kedua untainya ($^{15}\\text{N}/^{15}\\text{N}$)\n- Replikasi berlangsung dalam medium $^{14}\\text{N}$ selama dua generasi\n- Replikasi bersifat semikonservatif\n\n**Ditanya:** Persentase DNA yang kedua untainya ringan ($^{14}\\text{N}/^{14}\\text{N}$) pada generasi kedua.\n\n**Langkah Penyelesaian:**\n1. Setelah satu generasi, dua DNA anak masing-masing memiliki satu untai lama $^{15}\\text{N}$ dan satu untai baru $^{14}\\text{N}$ (hibrid).\n2. Setelah dua generasi, jumlah DNA menjadi $2^2 = 4$ molekul. Dua DNA berasal dari hibrid yang mempertahankan untai $^{15}\\text{N}$ sehingga tetap hibrid ($^{15}\\text{N}/^{14}\\text{N}$), sedangkan dua DNA lainnya terbentuk dari cetakan untai $^{14}\\text{N}$ yang baru disintesis sehingga keduanya ringan ($^{14}\\text{N}/^{14}\\text{N}$).\n3. Persentase DNA ringan:\n$$\\frac{2}{4} \\times 100\\% = 50\\%$$\n\n**Kesimpulan:** DNA yang kedua untainya ringan pada generasi kedua adalah 50 persen.'
    ),
    tantangan(
      'Perubahan kodon GAG (asam glutamat) menjadi GUG (valin) pada gen globin menyebabkan anemia sel sabit. Jenis mutasi yang terjadi adalah...',
      ['delesi satu basa yang menggeser kerangka baca', 'substitusi satu basa yang mengganti satu asam amino (missense)', 'insersi tiga basa tanpa pergeseran kerangka', 'nonsense yang membentuk kodon stop'],
      'B',
      'Hanya satu basa yang berubah dan asam aminonya berganti.',
      '**Konsep:** Mutasi gen pada tingkat basa dapat berupa substitusi (penggantian satu basa), insersi (penambahan basa), atau delesi (pengurangan basa). Substitusi yang mengganti satu asam amino disebut mutasi missense.\n\n**Analisis:** Perubahan kodon GAG menjadi GUG hanya melibatkan penggantian satu basa, yaitu adenin menjadi urasil pada posisi tengah. Perubahan satu basa ini tidak menggeser kerangka baca karena jumlah basa tetap, tetapi mengubah asam amino yang disandi dari asam glutamat menjadi valin. Inilah mutasi substitusi bertipe missense. Mutasi nonsense akan mengubah kodon menjadi kodon stop, sedangkan delesi atau insersi akan menggeser kerangka baca (frameshift).\n\n**Kesimpulan:** Jenis mutasi yang terjadi adalah substitusi satu basa yang mengganti satu asam amino (missense).'
    ),
    tantangan(
      'Manusia memiliki 23 pasang kromosom. Tanpa pindah silang, jumlah kemungkinan kombinasi kromosom pada gamet adalah...',
      ['2 pangkat 23, sekitar 8,4 juta', '23 pangkat 2, yaitu 529', '46 pangkat 2, yaitu 2.116', '2 pangkat 46, sekitar 70 triliun'],
      'A',
      'Tiap pasang homolog menyumbang dua kemungkinan secara bebas.',
      '**Diketahui:**\n- Jumlah pasangan kromosom homolog manusia = 23 pasang\n- Tanpa pindah silang, setiap pasang kromosom homolog dapat memisah ke dua kutub secara bebas\n\n**Ditanya:** Jumlah kemungkinan kombinasi kromosom pada gamet.\n\n**Langkah Penyelesaian:**\n1. Setiap pasang kromosom homolog memberikan dua kemungkinan, yaitu kromosom dari ayah atau dari ibu. Untuk $n$ pasang, kombinasi bebas dihitung dengan:\n$$\\text{jumlah kombinasi} = 2^n$$\n2. Substitusikan $n = 23$:\n$$2^{23} = 8.388.608 \\approx 8{,}4\\ \\text{juta}$$\n3. Nilai ini belum memperhitungkan variasi tambahan akibat pindah silang. Jadi kemungkinan kombinasi kromosom pada gamet adalah sekitar 8,4 juta.\n\n**Kesimpulan:** Tanpa pindah silang, kombinasi kromosom pada gamet berjumlah $2^{23}$, sekitar 8,4 juta.'
    )
  ]
});
