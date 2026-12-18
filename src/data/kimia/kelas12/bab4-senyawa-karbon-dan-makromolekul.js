import { bab, soal } from '../author.js';

export default bab({
  grade: 12,
  number: 4,
  slug: 'senyawa-karbon-dan-makromolekul',
  title: 'Senyawa Turunan Alkana, Benzena, dan Makromolekul',
  element: 'Pemahaman Kimia: gugus fungsi alkohol, eter, aldehida, keton, asam karboksilat, ester, benzena, polimer, karbohidrat, dan protein',
  summary: {
    overview: 'Sifat kimia dan kegunaan senyawa organik ditentukan oleh gugus fungsinya. Bab ini membahas tata nama, keisomeran (struktur, fungsi, dan optis), serta reaksi khas dan identifikasi senyawa turunan alkana—alkohol, eter, aldehida, keton, asam karboksilat, ester, dan haloalkana—struktur aromatik benzena beserta reaksi substitusi elektrofilik dan aturan pengarah substituen, serta makromolekul meliputi polimer sintetik, karbohidrat, dan protein.',
    coreConcepts: [
      'Gugus Fungsi dan Keisomeran Turunan Alkana: Gugus fungsi menentukan sifat fisis dan reaksi kimia suatu senyawa. Tiga pasangan isomer fungsi utama meliputi alkohol ($\\text{R}-\\text{OH}$) dan eter ($\\text{R}-\\text{O}-\\text{R}\'$) berumus umum $\\text{C}_n\\text{H}_{2n+2}\\text{O}$; aldehida ($\\text{R}-\\text{CHO}$) dan keton ($\\text{R}-\\text{CO}-\\text{R}\'$) berumus umum $\\text{C}_n\\text{H}_{2n}\\text{O}$; serta asam karboksilat ($\\text{R}-\\text{COOH}$) dan ester ($\\text{R}-\\text{COOR}\'$) berumus umum $\\text{C}_n\\text{H}_{2n}\\text{O}_2$.',
      'Reaksi Khas dan Identifikasi Gugus Fungsi: Alkohol bereaksi dengan logam $\\text{Na}$ membebaskan gas $\\text{H}_2$ (sedangkan eter tidak). Oksidasi alkohol primer menghasilkan aldehida lalu asam karboksilat, alkohol sekunder menghasilkan keton, dan alkohol tersier tidak teroksidasi oleh oksidator sedang. Aldehida mereduksi pereaksi Tollens (cermin perak) dan Fehling (endapan merah bata $\\text{Cu}_2\\text{O}$), sedangkan keton tidak bereaksi.',
      'Benzena dan Substitusi Elektrofilik: Benzena ($\\text{C}_6\\text{H}_6$) memiliki enam elektron $\\pi$ yang terdelokalisasi membentuk resonansi stabil sehingga lebih mudah mengalami substitusi elektrofilik (halogenasi, nitrasi, sulfonasi, alkilasi Friedel-Crafts) daripada adisi. Pada disubstitusi, gugus pendorong elektron ($-\\text{OH}, -\\text{NH}_2, -\\text{CH}_3, -\\text{Cl}$) mengarahkan substituen baru ke posisi orto/para, sedangkan gugus penarik elektron ($-\\text{NO}_2, -\\text{COOH}, -\\text{SO}_3\\text{H}$) mengarahkan ke posisi meta.',
      'Polimer Adisi dan Polimer Kondensasi: Polimer adalah makromolekul yang tersusun atas pengulangan monomer. Polimerisasi adisi terjadi pada monomer berikatan rangkap tanpa melepaskan molekul kecil (contoh: polietilena, PVC, teflon). Polimerisasi kondensasi menggabungkan monomer bergugus fungsi ganda disertai pelepasan molekul kecil seperti $\\text{H}_2\\text{O}$ (contoh: nilon-$6,6$, dakron, protein, dan selulosa).',
      'Karbohidrat dan Protein dalam Biokimia: Karbohidrat terbagi atas monosakarida (glukosa, fruktosa, galaktosa), disakarida (maltosa, laktosa, sukrosa), dan polisakarida (amilum, glikogen, selulosa); amilum diuji dengan iodin (biru-ungu) dan gula pereduksi dengan Benedict/Fehling. Protein adalah polimer asam amino yang dihubungkan ikatan peptida ($-\\text{CO}-\\text{NH}-$); asam amino bersifat amfoter membentuk ion zwitter dan dideteksi melalui uji Biuret (ungu), Xantoproteat (kuning-jingga), dan timbal(II) asetat (endapan hitam).'
    ],
    keyFormulas: [
      { label: 'Oksidasi Alkohol Primer', formula: '\\text{R}-\\text{CH}_2\\text{OH} \\xrightarrow{[\\text{O}]} \\text{R}-\\text{CHO} \\xrightarrow{[\\text{O}]} \\text{R}-\\text{COOH}' },
      { label: 'Reaksi Esterifikasi Fischer', formula: '\\text{R}-\\text{COOH} + \\text{R}\'-\\text{OH} \\xrightleftharpoons{\\text{H}^+} \\text{R}-\\text{COOR}\' + \\text{H}_2\\text{O}' },
      { label: 'Uji Tollens pada Aldehida', formula: '\\text{R}-\\text{CHO} + 2[\\text{Ag(NH}_3)_2]^+ + 3\\text{OH}^- \\longrightarrow \\text{R}-\\text{COO}^- + 2\\text{Ag}(s) + 4\\text{NH}_3 + 2\\text{H}_2\\text{O}' },
      { label: 'Massa Polimer Kondensasi Linear', formula: 'M_r(\\text{polimer}) = N \\cdot M_r(\\text{monomer}) - (N - 1) \\cdot M_r(\\text{H}_2\\text{O})' }
    ],
    workedExamples: [
      {
        title: 'Membedakan isomer alkohol, eter, aldehida, dan keton dengan uji laboratorium',
        problem: 'Dua senyawa berisomer $\\text{C}_3\\text{H}_6\\text{O}$ dinamai senyawa A dan B. Senyawa A menghasilkan cermin perak saat dipanaskan dengan pereaksi Tollens, sedangkan senyawa B tidak bereaksi. Tentukan struktur dan nama IUPAC A dan B.',
        solution: 'Rumus $\\text{C}_3\\text{H}_6\\text{O}$ sesuai untuk aldehida dan keton. Karena A positif terhadap uji Tollens, A adalah aldehida yaitu **propanal** ($\\text{CH}_3\\text{CH}_2\\text{CHO}$). Senyawa B yang tidak bereaksi dengan Tollens adalah isomernya berupa keton, yaitu **propanon** atau aseton ($\\text{CH}_3\\text{COCH}_3$).'
      },
      {
        title: 'Menentukan produk substitusi kedua pada turunan benzena',
        problem: 'Toluena direaksikan dengan campuran $\\text{HNO}_3$ dan $\\text{H}_2\\text{SO}_4$ pekat berlebih pada suhu rendah menghasilkan produk mononitro. Posisi manakah yang dominan terbentuk dan bagaimana namanya?',
        solution: 'Pada toluena ($\\text{C}_6\\text{H}_5\\text{CH}_3$), gugus metil ($-\\text{CH}_3$) merupakan pengarah *orto* dan *para*. Oleh karena itu, reaksi nitrasi menghasilkan campuran dominan ***orto*-nitrotoluena** ($2$-nitrotoluena) dan ***para*-nitrotoluena** ($4$-nitrotoluena).'
      },
      {
        title: 'Menghitung massa NaOH pada penyabunan (saponifikasi) lemak',
        problem: 'Sebanyak $89\\text{ g}$ lemak gliseril tristearat ($M_r = 890$) disabunkan sempurna menggunakan larutan $\\text{NaOH}$ ($M_r = 40$). Hitung massa $\\text{NaOH}$ yang diperlukan.',
        solution: 'Satu mol trigliserida mengandung $3$ gugus ester sehingga memerlukan $3\\text{ mol}$ $\\text{NaOH}$. Jumlah mol lemak $= \\dfrac{89}{890} = 0{,}1\\text{ mol}$, sehingga dibutuhkan $n_{\\text{NaOH}} = 3 \\times 0{,}1 = 0{,}3\\text{ mol}$. Massa $\\text{NaOH} = 0{,}3 \\times 40 = \\mathbf{12\\text{ g}}$.'
      }
    ],
    misconceptions: [
      'Menyangka ikatan rangkap pada cincin benzena dapat dengan mudah mengalami reaksi adisi seperti alkena biasa. Karena adanya stabilitas resonansi aromatik, benzena jauh lebih menyukai substitusi elektrofilik daripada adisi.',
      'Menganggap sukrosa (gula tebu) dapat mereduksi pereaksi Benedict atau Fehling karena rasanya manis dan terdiri atas glukosa dan fruktosa. Faktanya, gugus karbonil anomerik keduanya saling terkunci dalam ikatan glikosidik sehingga sukrosa merupakan gula non-pereduksi.',
      'Salah menentukan bagian alkil dan alkanoat saat menamai ester ($\\text{R}-\\text{COO}-\\text{R}\'$): nama **alkil** selalu berasal dari gugus $-\\text{R}\'$ yang terikat pada atom oksigen tunggal (asal alkohol), bukan dari rantai karbon di sebelah gugus karbonil $\\text{C}=\\text{O}$.',
      'Mengira plastik polietena atau PVC termasuk polimer kondensasi; keduanya terbentuk dari adisi ikatan rangkap $\\text{C}=\\text{C}$ tanpa melepaskan molekul kecil seperti air.'
    ],
    tutorTip: 'Untuk penamaan ester $\\text{R}-\\text{COO}-\\text{R}\'$ secara cepat, tarik garis pemisah di antara $\\text{C}=\\text{O}$ dan $-\\text{O}-\\text{R}\'$: gugus yang membawa $\\text{C}=\\text{O}$ menjadi nama belakang **-anoat** (asal asam karboksilat), sedangkan gugus yang menempel di $-\\text{O}-$ menjadi nama depan **alkil** (asal alkohol).'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Pasangan golongan senyawa turunan alkana yang saling berisomer fungsi dengan rumus molekul umum $\\text{C}_n\\text{H}_{2n}\\text{O}_2$ adalah...',
      options: [
        'alkohol dan eter',
        'aldehida dan keton',
        'alkanol dan alkanon',
        'asam karboksilat dan ester'
      ],
      answer: 'D',
      hint: 'Hitung jumlah atom $\\text{O}$ dan ikatan rangkap $\\text{C}=\\text{O}$ pada tiap golongan.',
      solution: '**Konsep:** Isomer fungsi adalah senyawa-senyawa dengan rumus molekul sama tetapi memiliki gugus fungsi berbeda. Golongan asam karboksilat ($\\text{R}-\\text{COOH}$) dan ester ($\\text{R}-\\text{COOR}\'$) sama-sama memiliki dua atom oksigen dan satu ikatan rangkap $\\text{C}=\\text{O}$, sehingga keduanya berisomer fungsi dengan rumus umum $\\text{C}_n\\text{H}_{2n}\\text{O}_2$.\n\n**Analisis:** Alkohol dan eter berisomer fungsi dengan rumus $\\text{C}_n\\text{H}_{2n+2}\\text{O}$; aldehida dan keton berisomer fungsi dengan rumus $\\text{C}_n\\text{H}_{2n}\\text{O}$. Alkanol ($\\text{C}_n\\text{H}_{2n+2}\\text{O}$) dan alkanon ($\\text{C}_n\\text{H}_{2n}\\text{O}$) tidak memiliki rumus molekul yang sama sehingga bukan isomer fungsi.\n\n**Kesimpulan:** Pasangan yang berisomer fungsi dengan rumus umum $\\text{C}_n\\text{H}_{2n}\\text{O}_2$ adalah asam karboksilat dan ester.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Nama IUPAC yang tepat untuk senyawa alkohol dengan rumus struktur $\\text{CH}_3-\\text{CH}(\\text{OH})-\\text{CH}(\\text{CH}_3)-\\text{CH}_3$ adalah...',
      options: [
        '$2$-metil-$3$-butanol',
        '$3$-metil-$2$-butanol',
        '$2$-metil-$2$-butanol',
        '$3$-metil-$1$-butanol'
      ],
      answer: 'B',
      hint: 'Penomoran rantai karbon utama terpanjang dimulai dari ujung yang paling dekat dengan gugus fungsi $-\\text{OH}$.',
      solution: '**Diketahui:** Rumus struktur alkohol:\n$$\\text{CH}_3-\\text{CH}(\\text{OH})-\\text{CH}(\\text{CH}_3)-\\text{CH}_3$$\n\n**Ditanya:** Nama IUPAC alkohol tersebut.\n\n**Langkah Penyelesaian:**\n1. Tentukan rantai karbon terpanjang yang memuat gugus $-\\text{OH}$: rantai berjumlah $4$ atom karbon, sehingga nama dasarnya butana (alkohol: butanol).\n2. Beri nomor dari ujung yang paling dekat dengan gugus fungsi $-\\text{OH}$ agar nomor gugus fungsi terkecil. Dari kiri, $-\\text{OH}$ berada pada C-2; dari kanan, $-\\text{OH}$ berada pada C-3. Maka penomoran dimulai dari kiri.\n3. Gugus metil ($-\\text{CH}_3$) sebagai cabang berada pada C-3.\n4. Gabungkan: $3$-metil-$2$-butanol.\n\n**Kesimpulan:** Nama IUPAC senyawa tersebut adalah $3$-metil-$2$-butanol.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Di antara senyawa berikut, senyawa yang bereaksi positif membentuk cermin perak dengan pereaksi Tollens maupun endapan merah bata dengan pereaksi Fehling adalah...',
      options: [
        'propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$)',
        'propanon ($\\text{CH}_3\\text{COCH}_3$)',
        'etoksietana ($\\text{CH}_3\\text{CH}_2\\text{OCH}_2\\text{CH}_3$)',
        'asam propanoat ($\\text{CH}_3\\text{CH}_2\\text{COOH}$)'
      ],
      answer: 'A',
      hint: 'Uji Tollens dan Fehling membedakan gugus aldehida ($-\\text{CHO}$) yang mudah teroksidasi dari keton ($-\\text{CO}-$).',
      solution: '**Konsep:** Pereaksi Tollens ($[\\text{Ag(NH}_3)_2]^+$) dan Fehling ($\\text{Cu}^{2+}$ dalam basa) adalah oksidator lemah yang khas untuk gugus aldehida ($-\\text{CHO}$). Aldehida teroksidasi menjadi asam karboksilat: Tollens menghasilkan cermin perak ($\\text{Ag}$), sedangkan Fehling menghasilkan endapan merah bata $\\text{Cu}_2\\text{O}$.\n\n**Analisis:**\n- Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$) memiliki gugus aldehida sehingga positif terhadap Tollens dan Fehling.\n- Propanon adalah keton ($-\\text{CO}-$) sehingga tidak bereaksi dengan kedua pereaksi tersebut.\n- Etoksietana adalah eter yang tidak memiliki gugus aldehida.\n- Asam propanoat sudah berupa asam karboksilat sehingga tidak teroksidasi lebih lanjut oleh Tollens/Fehling.\n\n**Kesimpulan:** Senyawa yang positif terhadap Tollens dan Fehling adalah propanal.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Suatu senyawa turunan benzena memiliki gugus karboksil ($-\\text{COOH}$) pada atom $\\text{C}-1$ dan gugus nitro ($-\\text{NO}_2$) pada atom $\\text{C}-3$ cincin benzena. Nama yang tepat untuk senyawa tersebut adalah...',
      options: [
        '*orto*-nitrobenzoat',
        'asam *para*-nitrobenzoat',
        'asam $3$-nitrobenzoat',
        '$3$-karboksinitrobenzena'
      ],
      answer: 'C',
      hint: 'Gugus $-\\text{COOH}$ memiliki prioritas tertinggi sehingga induknya adalah asam benzoat pada posisi $\\text{C}-1$.',
      solution: '**Konsep:** Penamaan turunan benzena mengikuti prioritas gugus fungsi. Gugus $-\\text{COOH}$ memiliki prioritas tertinggi sehingga menjadi induk "asam benzoat" dan menduduki posisi C-1. Posisi relatif pada cincin benzena: 1,2 = orto, 1,3 = meta, 1,4 = para.\n\n**Analisis:** Gugus karboksil ($-\\text{COOH}$) berada di C-1 sebagai asam benzoat. Gugus nitro ($-\\text{NO}_2$) berada di C-3, sehingga posisinya meta terhadap $-\\text{COOH}$. Nama yang tepat adalah asam $3$-nitrobenzoat atau asam meta-nitrobenzoat. Penamaan orto/para tidak sesuai karena posisi 3 adalah meta, dan "karboksi" tidak dipakai sebagai cabang karena $-\\text{COOH}$ adalah gugus utama.\n\n**Kesimpulan:** Nama senyawa tersebut adalah asam $3$-nitrobenzoat.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Seorang siswa menguji ekstrak bahan pangan dan memperoleh hasil uji Biuret berwarna ungu serta uji Xantoproteat berwarna kuning-jingga setelah dipanaskan dengan $\\text{HNO}_3$ pekat. Simpulan yang paling tepat adalah sampel mengandung...',
      options: [
        'amilum dan gula pereduksi',
        'lemak jenuh dan gliserol',
        'polisakarida berikatan glikosidik',
        'protein dengan ikatan peptida dan asam amino bercincin benzena'
      ],
      answer: 'D',
      hint: 'Uji Biuret mendeteksi ikatan peptida, sedangkan uji Xantoproteat mendeteksi cincin aromatik pada protein.',
      solution: '**Konsep:** Uji Biuret mendeteksi adanya ikatan peptida ($-\\text{CO}-\\text{NH}-$) pada protein/peptida dan memberikan warna ungu. Uji Xantoproteat menggunakan $\\text{HNO}_3$ pekat untuk mendeteksi asam amino yang mengandung cincin benzena (aromatik) seperti fenilalanin, tirosin, dan triptofan, menghasilkan warna kuning-jingga.\n\n**Analisis:** Hasil uji Biuret positif (ungu) menunjukkan sampel mengandung protein dengan ikatan peptida. Hasil uji Xantoproteat positif (kuning-jingga) menunjukkan adanya residu asam amino bercincin benzena. Uji-uji tersebut bukan uji untuk amilum, gula pereduksi, lemak, atau gliserol, sehingga simpulan lain tidak didukung data.\n\n**Kesimpulan:** Sampel mengandung protein dengan ikatan peptida dan asam amino bercincin benzena.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Suatu senyawa dengan rumus molekul $\\text{C}_4\\text{H}_{10}\\text{O}$ bereaksi dengan logam natrium membebaskan gas hidrogen, tetapi tidak mengalami perubahan warna ketika dipanaskan bersama oksidator $\\text{K}_2\\text{Cr}_2\\text{O}_7$ dalam suasana asam. Senyawa tersebut adalah...',
      options: [
        '$2$-metil-$2$-propanol',
        '$1$-butanol',
        '$2$-butanol',
        'etoksietana'
      ],
      answer: 'A',
      hint: 'Bereaksi dengan $\\text{Na}$ menandakan adanya gugus $-\\text{OH}$ (alkohol), sedangkan tidak teroksidasi $\\text{K}_2\\text{Cr}_2\\text{O}_7$ menunjukkan jenis alkohol tersier.',
      solution: '**Diketahui:** Senyawa $\\text{C}_4\\text{H}_{10}\\text{O}$ bereaksi dengan logam $\\text{Na}$ membebaskan gas $\\text{H}_2$, tetapi tidak mengubah warna $\\text{K}_2\\text{Cr}_2\\text{O}_7$ dalam suasana asam.\n\n**Ditanya:** Senyawa yang dimaksud.\n\n**Langkah Penyelesaian:**\n1. Reaksi dengan $\\text{Na}$ yang membebaskan $\\text{H}_2$ menandakan adanya gugus $-\\text{OH}$, sehingga senyawa adalah alkohol (bukan eter seperti etoksietana).\n2. Oksidator $\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+$ mengoksidasi alkohol primer menjadi aldehida/asam dan alkohol sekunder menjadi keton, tetapi tidak dapat mengoksidasi alkohol tersier karena atom karbon yang mengikat $-\\text{OH}$ tidak memiliki atom H.\n3. Di antara pilihan, $2$-metil-$2$-propanol $(\\text{CH}_3)_3\\text{C}-\\text{OH}$ adalah alkohol tersier. $1$-butanol adalah alkohol primer dan $2$-butanol adalah alkohol sekunder, keduanya dapat teroksidasi.\n\n**Kesimpulan:** Senyawa tersebut adalah $2$-metil-$2$-propanol.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Jika asam etanoat ($\\text{CH}_3\\text{COOH}$) dipanaskan bersama $1$-propanol ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}$) dengan sedikit katalis $\\text{H}_2\\text{SO}_4$ pekat, ester utama yang dihasilkan adalah...',
      options: [
        'etil propanoat',
        'propil propanoat',
        'propil etanoat',
        'etil metanoat'
      ],
      answer: 'C',
      hint: 'Gugus alkil ester berasal dari alkoholnya ($1$-propanol), sedangkan gugus alkanoat berasal dari asam karboksilatnya (asam etanoat).',
      solution: '**Diketahui:** Asam etanoat ($\\text{CH}_3\\text{COOH}$) dipanaskan bersama $1$-propanol ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}$) dengan katalis $\\text{H}_2\\text{SO}_4$ pekat.\n\n**Ditanya:** Ester utama yang dihasilkan.\n\n**Langkah Penyelesaian:**\n1. Reaksi esterifikasi berlangsung reversibel:\n$$\\text{CH}_3\\text{COOH} + \\text{HOCH}_2\\text{CH}_2\\text{CH}_3 \\rightleftharpoons \\text{CH}_3\\text{COOCH}_2\\text{CH}_2\\text{CH}_3 + \\text{H}_2\\text{O}$$\n2. Bagian alkil ester ($-\\text{CH}_2\\text{CH}_2\\text{CH}_3$, propil) berasal dari alkohol $1$-propanol, sedangkan bagian alkanoat ($\\text{CH}_3\\text{COO}-$, etanoat) berasal dari asam etanoat.\n3. Nama ester: propil etanoat.\n\n**Kesimpulan:** Ester utama yang dihasilkan adalah propil etanoat.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Pada reaksi nitrasi benzena menggunakan campuran $\\text{HNO}_3$ pekat dan $\\text{H}_2\\text{SO}_4$ pekat untuk menghasilkan nitrobenzena, peran utama $\\text{H}_2\\text{SO}_4$ pekat dan spesi elektrofil yang menyerang cincin benzena berturut-turut adalah...',
      options: [
        'sebagai pereaksi adisi dan menghasilkan radikal $\\text{NO}_2$',
        'sebagai katalis pembentuk ion nitronium ($\\text{NO}_2^+$) sebagai elektrofil',
        'sebagai oksidator yang membentuk anion nitrat ($\\text{NO}_3^-$) sebagai nukleofil',
        'sebagai pelarut netral yang memutus ikatan rangkap $\\text{C}=\\text{C}$ benzena'
      ],
      answer: 'B',
      hint: 'Asam sulfat pekat lebih kuat daripada asam nitrat sehingga memprotonasi $\\text{HNO}_3$ hingga melepaskan $\\text{H}_2\\text{O}$.',
      solution: '**Konsep:** Nitrasi benzena adalah reaksi substitusi elektrofilik aromatik dengan campuran $\\text{HNO}_3$ pekat dan $\\text{H}_2\\text{SO}_4$ pekat.\n\n**Analisis:**\n1. Asam sulfat pekat lebih kuat daripada asam nitrat sehingga memprotonasi gugus $-\\text{OH}$ pada $\\text{HNO}_3$:\n$$\\text{HNO}_3 + \\text{H}_2\\text{SO}_4 \\rightleftharpoons \\text{H}_2\\text{NO}_3^+ + \\text{HSO}_4^-$$\n2. Ion $\\text{H}_2\\text{NO}_3^+$ kehilangan air membentuk ion nitronium:\n$$\\text{H}_2\\text{NO}_3^+ \\rightleftharpoons \\text{NO}_2^+ + \\text{H}_2\\text{O}$$\n3. Ion nitronium ($\\text{NO}_2^+$) adalah elektrofil kuat yang menyerang awan elektron $\\pi$ cincin benzena, menggantikan satu atom H dan menghasilkan nitrobenzena.\n\n**Kesimpulan:** $\\text{H}_2\\text{SO}_4$ pekat berperan sebagai katalis pembentuk ion nitronium ($\\text{NO}_2^+$), dan $\\text{NO}_2^+$ adalah elektrofil yang menyerang cincin benzena.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Di antara polimer sintetik berikut, polimer yang terbentuk melalui reaksi **polimerisasi kondensasi** beserta pasangan monomer penyusunnya yang benar adalah...',
      options: [
        'polivinil klorida (PVC) dari monomer kloroetena',
        'teflon (PTFE) dari monomer tetrafluoroetena',
        'polietilena dari monomer etena',
        'nilon-$6,6$ dari monomer asam adipat dan $1,6$-diaminoheksana'
      ],
      answer: 'D',
      hint: 'Polimerisasi kondensasi terjadi antara monomer bergugus fungsi ganda dengan melepas molekul kecil seperti $\\text{H}_2\\text{O}$, bukan pembukaan ikatan rangkap $\\text{C}=\\text{C}$.',
      solution: '**Konsep:** Polimerisasi adisi terjadi pada monomer berikatan rangkap (alkena) tanpa melepaskan molekul kecil, sedangkan polimerisasi kondensasi terjadi antara monomer bergugus fungsi ganda (misalnya diamin dan dikarboksilat) dengan melepaskan molekul kecil seperti $\\text{H}_2\\text{O}$.\n\n**Analisis:**\n- PVC dari kloroetena, teflon dari tetrafluoroetena, dan polietilena dari etena terbentuk melalui polimerisasi adisi karena monomernya memiliki ikatan rangkap $\\text{C}=\\text{C}$.\n- Nilon-$6,6$ adalah poliamida yang terbentuk dari asam adipat (asam dikarboksilat) dan $1,6$-diaminoheksana (diamina) melalui polimerisasi kondensasi dengan melepaskan $\\text{H}_2\\text{O}$:\n$$n\\,\\text{HOOC}-(\\text{CH}_2)_4-\\text{COOH} + n\\,\\text{H}_2\\text{N}-(\\text{CH}_2)_6-\\text{NH}_2 \\rightarrow \\text{poliamida} + 2n\\,\\text{H}_2\\text{O}$$\n\n**Kesimpulan:** Polimer yang terbentuk melalui polimerisasi kondensasi adalah nilon-$6,6$ dari asam adipat dan $1,6$-diaminoheksana.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Suatu disakarida tidak menghasilkan endapan merah bata ketika dipanaskan bersama pereaksi Fehling maupun Benedict, tetapi setelah dihidrolisis dengan asam encer menghasilkan campuran glukosa dan fruktosa. Disakarida yang dimaksud adalah...',
      options: [
        'maltosa',
        'sukrosa',
        'laktosa',
        'selobiosa'
      ],
      answer: 'B',
      hint: 'Cari disakarida yang termasuk gula non-pereduksi karena gugus hemiasetal dan hemiketalnya saling berikatan.',
      solution: '**Konsep:** Disakarida yang bersifat non-pereduksi tidak memiliki gugus hemiasetal/hemiketal bebas karena karbon anomeriknya terlibat dalam ikatan glikosidik, sehingga tidak dapat membuka rantai menjadi aldehida/keton dan tidak bereaksi dengan Fehling/Benedict. Sukrosa (gula tebu) adalah disakarida non-pereduksi yang tersusun dari glukosa dan fruktosa; hidrolisisnya menghasilkan glukosa dan fruktosa.\n\n**Analisis:** Maltosa (glukosa + glukosa), laktosa (galaktosa + glukosa), dan selobiosa (glukosa + glukosa) masih memiliki gugus hemiasetal bebas sehingga bersifat reduksi dan memberikan endapan merah bata dengan Fehling/Benedict. Hanya sukrosa yang non-pereduksi namun terhidrolisis menjadi glukosa dan fruktosa.\n\n**Kesimpulan:** Disakarida yang dimaksud adalah sukrosa.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Senyawa karbon $\\text{X}$ berumus molekul $\\text{C}_3\\text{H}_6\\text{O}_2$ tidak memerahkan lakmus biru dan tidak bereaksi dengan logam $\\text{Na}$. Hidrolisis $\\text{X}$ dalam suasana asam menghasilkan asam karboksilat $\\text{Y}$ dan alkohol $\\text{Z}$. Diketahui $\\text{Y}$ **tidak** bereaksi dengan pereaksi Tollens, sedangkan $\\text{Z}$ jika dioksidasi menghasilkan aldehida yang membentuk cermin perak dengan Tollens. Senyawa $\\text{X}$ adalah...',
      options: [
        'metil etanoat',
        'etil metanoat',
        'asam propanoat',
        'propil metanoat'
      ],
      answer: 'A',
      hint: 'Bandingkan hasil hidrolisis metil etanoat ($\\text{CH}_3\\text{COOCH}_3$) dengan etil metanoat ($\\text{HCOOCH}_2\\text{CH}_3$); ingat keunikan asam metanoat terhadap Tollens.',
      solution: '**Diketahui:** Senyawa $\\text{X}$ berumus molekul $\\text{C}_3\\text{H}_6\\text{O}_2$; tidak memerahkan lakmus, tidak bereaksi dengan logam $\\text{Na}$, dan hidrolisisnya dalam suasana asam menghasilkan asam karboksilat $\\text{Y}$ dan alkohol $\\text{Z}$. $\\text{Y}$ tidak bereaksi dengan Tollens, sedangkan $\\text{Z}$ bila dioksidasi menghasilkan aldehida yang positif terhadap Tollens.\n\n**Ditanya:** Senyawa $\\text{X}$.\n\n**Langkah Penyelesaian:**\n1. Tidak memerahkan lakmus dan tidak bereaksi dengan $\\text{Na}$ menunjukkan $\\text{X}$ adalah ester, bukan asam karboksilat. Isomer $\\text{C}_3\\text{H}_6\\text{O}_2$ yang mungkin: metil etanoat ($\\text{CH}_3\\text{COOCH}_3$) atau etil metanoat ($\\text{HCOOCH}_2\\text{CH}_3$).\n2. Hasil hidrolisis:\n- Metil etanoat $\\rightarrow$ asam etanoat ($\\text{CH}_3\\text{COOH}$) + metanol ($\\text{CH}_3\\text{OH}$).\n- Etil metanoat $\\rightarrow$ asam metanoat ($\\text{HCOOH}$) + etanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$).\n3. $\\text{Y}$ tidak positif terhadap Tollens, jadi $\\text{Y}$ bukan asam metanoat (asam metanoat memiliki gugus aldehida dan bereaksi dengan Tollens). Maka $\\text{Y}$ adalah asam etanoat dan $\\text{Z}$ adalah metanol.\n4. Metanol bila dioksidasi menghasilkan metanal (formaldehida), suatu aldehida yang membentuk cermin perak dengan Tollens. Data ini konsisten.\n5. Dengan demikian $\\text{X}$ adalah metil etanoat.\n\n**Kesimpulan:** Senyawa $\\text{X}$ adalah metil etanoat.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Di antara isomer alkohol berikut, senyawa yang memiliki atom karbon kiral (asimetris) sehingga bersifat optis aktif dan dapat memutar bidang cahaya terpolarisasi adalah...',
      options: [
        '$1$-butanol',
        '$2$-metil-$2$-butanol',
        '$2$-butanol',
        '$3$-pentanol'
      ],
      answer: 'C',
      hint: 'Periksa apakah terdapat atom karbon yang mengikat tepat empat gugus berbeda.',
      solution: '**Konsep:** Atom karbon kiral (asimetris) adalah atom karbon yang mengikat empat gugus berbeda. Senyawa yang memiliki tepat satu atom karbon kiral bersifat optis aktif dan dapat memutar bidang cahaya terpolarisasi.\n\n**Analisis:** Periksa setiap kandidat:\n- $1$-butanol ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{OH}$): tidak ada karbon dengan empat gugus berbeda.\n- $2$-metil-$2$-butanol ($\\text{CH}_3\\text{C(OH)(CH}_3)\\text{CH}_2\\text{CH}_3$): atom C-2 mengikat dua gugus $-\\text{CH}_3$ yang sama sehingga tidak kiral.\n- $2$-butanol ($\\text{CH}_3-\\text{CH(OH)}-\\text{CH}_2\\text{CH}_3$): atom C-2 mengikat $-\\text{H}$, $-\\text{OH}$, $-\\text{CH}_3$, dan $-\\text{CH}_2\\text{CH}_3$ yang semuanya berbeda, sehingga kiral dan optis aktif.\n- $3$-pentanol ($\\text{CH}_3\\text{CH}_2-\\text{CH(OH)}-\\text{CH}_2\\text{CH}_3$): atom C-3 mengikat dua gugus etil yang sama sehingga tidak kiral.\n\n**Kesimpulan:** Senyawa yang memiliki atom karbon kiral dan optis aktif adalah $2$-butanol.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Untuk mensintesis senyawa ***meta*-kloronitrobenzena** dari bahan baku benzena melalui dua tahap reaksi substitusi elektrofilik, urutan reaksi dan pereaksi yang paling tepat adalah...',
      options: [
        'klorinasi ($\\text{Cl}_2/\\text{FeCl}_3$) dilanjutkan nitrasi ($\\text{HNO}_3/\\text{H}_2\\text{SO}_4$)',
        'alkilasi ($\\text{CH}_3\\text{Cl}/\\text{AlCl}_3$) dilanjutkan klorinasi ($\\text{Cl}_2/\\text{FeCl}_3$)',
        'sulfonasi ($\\text{H}_2\\text{SO}_4$ berasap) dilanjutkan klorinasi tanpa pemisahan gugus sulfonat',
        'nitrasi ($\\text{HNO}_3/\\text{H}_2\\text{SO}_4$) dilanjutkan klorinasi ($\\text{Cl}_2/\\text{FeCl}_3$)'
      ],
      answer: 'D',
      hint: 'Tentukan gugus mana ($-\\text{NO}_2$ atau $-\\text{Cl}$) yang berperan sebagai pengarah *meta* agar harus dimasukkan pada tahap pertama.',
      solution: '**Konsep:** Dalam substituksi elektrofilik aromatik, gugus yang sudah ada menentukan posisi masuknya gugus berikutnya. Gugus nitro ($-\\text{NO}_2$) adalah penarik elektron dan pengarah meta, sedangkan gugus kloro ($-\\text{Cl}$) adalah pengarah orto/para (meskipun sedikit penarik elektron).\n\n**Analisis:** Untuk memperoleh meta-kloronitrobenzena, gugus pengarah meta harus dipasang lebih dahulu:\n1. Tahap 1: nitrasi benzena dengan $\\text{HNO}_3$ pekat dan $\\text{H}_2\\text{SO}_4$ pekat:\n$$\\text{C}_6\\text{H}_6 + \\text{HNO}_3 \\rightarrow \\text{C}_6\\text{H}_5\\text{NO}_2 + \\text{H}_2\\text{O}$$\n2. Tahap 2: klorinasi nitrobenzena dengan $\\text{Cl}_2$ dan katalis $\\text{FeCl}_3$. Karena $-\\text{NO}_2$ mengarahkan ke posisi meta, atom Cl masuk di posisi 3:\n$$\\text{C}_6\\text{H}_5\\text{NO}_2 + \\text{Cl}_2 \\rightarrow \\text{C}_6\\text{H}_4\\text{ClNO}_2 + \\text{HCl}$$\nBila klorinasi dilakukan lebih dahulu, gugus $-\\text{Cl}$ akan mengarahkan $-\\text{NO}_2$ ke posisi orto/para sehingga produk utamanya bukan meta.\n\n**Kesimpulan:** Urutan yang tepat adalah nitrasi ($\\text{HNO}_3/\\text{H}_2\\text{SO}_4$) dilanjutkan klorinasi ($\\text{Cl}_2/\\text{FeCl}_3$).\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebanyak $44{,}5\\text{ g}$ lemak gliseril tristearat ($M_r = 890$) disabunkan secara sempurna dengan larutan natrium hidroksida ($M_r\\text{ NaOH} = 40$) menghasilkan gliserol dan sabun natrium stearat. Massa $\\text{NaOH}$ murni yang bereaksi adalah...',
      options: [
        '$2{,}0\\text{ g}$',
        '$6{,}0\\text{ g}$',
        '$4{,}0\\text{ g}$',
        '$12{,}0\\text{ g}$'
      ],
      answer: 'B',
      hint: 'Setiap $1\\text{ mol}$ trigliserida memiliki $3$ ikatan ester sehingga bereaksi dengan $3\\text{ mol}$ $\\text{NaOH}$.',
      solution: '**Diketahui:**\n- Massa gliseril tristearat $= 44{,}5\\text{ g}$, $M_r = 890\\text{ g/mol}$\n- $M_r\\text{ NaOH} = 40\\text{ g/mol}$\n- Reaksi saponifikasi: $1\\text{ mol}$ trigliserida bereaksi dengan $3\\text{ mol}$ $\\text{NaOH}$\n\n**Ditanya:** Massa $\\text{NaOH}$ murni yang bereaksi.\n\n**Langkah Penyelesaian:**\n1. Hitung mol trigliserida:\n$$n_{\\text{lemak}} = \\frac{44{,}5}{890} = 0{,}05\\text{ mol}$$\n2. Karena setiap molekul trigliserida memiliki $3$ ikatan ester, mol $\\text{NaOH}$ yang dibutuhkan:\n$$n_{\\text{NaOH}} = 3 \\times 0{,}05 = 0{,}15\\text{ mol}$$\n3. Hitung massa $\\text{NaOH}$:\n$$m_{\\text{NaOH}} = n \\times M_r = 0{,}15 \\times 40 = 6{,}0\\text{ g}$$\nReaksinya: $\\text{C}_3\\text{H}_5(\\text{OCOC}_{17}\\text{H}_{35})_3 + 3\\text{NaOH} \\rightarrow \\text{C}_3\\text{H}_5(\\text{OH})_3 + 3\\text{C}_{17}\\text{H}_{35}\\text{COONa}$.\n\n**Kesimpulan:** Massa $\\text{NaOH}$ murni yang bereaksi adalah $6{,}0\\text{ g}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebanyak $100$ molekul asam amino glisin ($\\text{NH}_2-\\text{CH}_2-\\text{COOH}$, $M_r = 75$) berpolimerisasi kondensasi membentuk satu rantai polipeptida linear dengan melepaskan molekul air ($M_r = 18$). Jumlah ikatan peptida yang terbentuk dan nilai $M_r$ polipeptida tersebut berturut-turut adalah...',
      options: [
        '$100$ ikatan peptida dan $M_r = 7500$',
        '$99$ ikatan peptida dan $M_r = 5700$',
        '$99$ ikatan peptida dan $M_r = 5718$',
        '$100$ ikatan peptida dan $M_r = 5718$'
      ],
      answer: 'C',
      hint: 'Penggabungan $N$ monomer secara linear membentuk $(N - 1)$ ikatan peptida dan melepaskan $(N - 1)$ molekul $\\text{H}_2\\text{O}$.',
      solution: '**Diketahui:**\n- Jumlah monomer glisin $= 100$ molekul, $M_r$ glisin $= 75$\n- Polipeptida linear terbentuk melalui polimerisasi kondensasi dengan melepas $\\text{H}_2\\text{O}$ ($M_r = 18$)\n\n**Ditanya:** Jumlah ikatan peptida dan $M_r$ polipeptida.\n\n**Langkah Penyelesaian:**\n1. Penggabungan $N$ monomer secara linear membentuk $(N - 1)$ ikatan peptida dan melepaskan $(N - 1)$ molekul air:\n$$N - 1 = 100 - 1 = 99\\text{ ikatan peptida}$$\n2. Massa molekul relatif polipeptida adalah jumlah massa monomer dikurangi massa air yang dilepaskan:\n$$M_r = (100 \\times 75) - (99 \\times 18) = 7\\,500 - 1\\,782 = 5\\,718$$\n\n**Kesimpulan:** Terbentuk $99$ ikatan peptida dengan $M_r$ polipeptida $= 5\\,718$.\n\nJawaban: **C**.'
    })
  ]
});
