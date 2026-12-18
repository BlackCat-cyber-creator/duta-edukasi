import { bab, soal } from '../author.js';

export default bab({
  grade: 12,
  number: 2,
  slug: 'redoks-dan-elektrokimia',
  title: 'Reaksi Redoks, Sel Volta, dan Elektrolisis',
  element: 'Pemahaman Kimia: penyetaraan redoks, potensial elektroda standar, deret Volta, sel elektrokimia, korosi, dan Hukum Faraday',
  summary: {
    overview: 'Reaksi reduksi-oksidasi (redoks) melibatkan transfer elektron antara reduktor yang mengalami oksidasi dan oksidator yang mengalami reduksi. Bab ini mengupas penyetaraan reaksi redoks dengan metode setengah reaksi maupun perubahan bilangan oksidasi, prinsip kerja sel Volta sebagai penghasil arus listrik dari reaksi spontan beserta deret Volta, mekanisme korosi logam dan pencegahannya, reaksi pada sel elektrolisis yang digerakkan arus listrik luar, serta perhitungan stoikiometri elektrolisis menggunakan Hukum Faraday I dan II.',
    coreConcepts: [
      'Penyetaraan Reaksi Redoks: Reaksi redoks disetarakan agar jumlah atom dan muatan di ruas kiri sama dengan ruas kanan. Pada metode setengah reaksi dalam suasana asam, kekurangan atom $\\text{O}$ ditambah $\\text{H}_2\\text{O}$ dan kekurangan $\\text{H}$ ditambah $\\text{H}^+$; dalam suasana basa, ruas kelebihan $\\text{O}$ ditambah $\\text{H}_2\\text{O}$ dan ruas seberangnya ditambah $2\\text{OH}^-$ per atom $\\text{O}$.',
      'Sel Volta dan Potensial Sel Standar: Sel Volta mengubah energi kimia menjadi energi listrik melalui reaksi redoks spontan ($E^\\circ_{\\text{sel}} > 0$). Anoda adalah kutub negatif tempat terjadinya oksidasi, sedangkan katoda adalah kutub positif tempat terjadinya reduksi. Elektron mengalir melalui rangkaian luar dari anoda menuju katoda, sementara jembatan garam menyeimbangkan muatan ion.',
      'Deret Volta dan Kereaktifan Logam: Deret Volta mengurutkan logam berdasarkan potensial reduksi standar ($E^\\circ$) dari paling negatif (reduktor kuat, mudah teroksidasi) ke paling positif (oksidator ion kuat, mudah tereduksi): $\\text{Li}-\\text{K}-\\text{Ba}-\\text{Ca}-\\text{Na}-\\text{Mg}-\\text{Al}-\\text{Mn}-\\text{Zn}-\\text{Cr}-\\text{Fe}-\\text{Ni}-\\text{Sn}-\\text{Pb}-(\\text{H})-\\text{Cu}-\\text{Hg}-\\text{Ag}-\\text{Pt}-\\text{Au}$. Logam di sebelah kiri mampu mendesak ion logam di sebelah kanannya.',
      'Korosi Besi dan Cara Pencegahannya: Korosi adalah oksidasi logam oleh oksigen dan air membentuk oksida terhidrasi seperti $\\text{Fe}_2\\text{O}_3 \\cdot x\\text{H}_2\\text{O}$. Korosi dipercepat oleh elektrolit, asam, dan kontak dengan logam lebih mulia ($E^\\circ$ lebih besar), serta dapat dicegah melalui pelapisan cat/minyak, elektroplating, paduan logam, atau proteksi katodik memakai anoda korban seperti $\\text{Mg}$ atau $\\text{Zn}$.',
      'Sel Elektrolisis dan Hukum Faraday: Sel elektrolisis menggunakan energi listrik untuk memaksa reaksi redoks tak spontan terjadi (katoda kutub negatif reduksi; anoda kutub positif oksidasi). Massa zat yang dihasilkan sebanding dengan muatan listrik yang mengalir ($Q = I \\cdot t$), dengan $1\\text{ Faraday} = 96.500\\text{ C/mol } e^-$.'
    ],
    keyFormulas: [
      { label: 'Potensial Sel Standar Volta', formula: 'E^\\circ_{\\text{sel}} = E^\\circ_{\\text{katoda}} - E^\\circ_{\\text{anoda}} = E^\\circ_{\\text{reduksi}} - E^\\circ_{\\text{oksidasi}}' },
      { label: 'Hukum Faraday I', formula: 'w = \\dfrac{e \\cdot I \\cdot t}{96500} \\qquad e = \\dfrac{A_r}{\\text{valensi } (n_{e^-})}' },
      { label: 'Jumlah Mol Elektron', formula: 'n_{e^-} = \\dfrac{Q}{96500} = \\dfrac{I \\cdot t}{96500}' },
      { label: 'Hukum Faraday II (Seri)', formula: '\\dfrac{w_1}{w_2} = \\dfrac{e_1}{e_2}' }
    ],
    workedExamples: [
      {
        title: 'Menghitung potensial sel standar dan menentukan notasi sel Volta',
        problem: 'Diketahui $E^\\circ(\\text{Al}^{3+}/\\text{Al}) = -1{,}66\\text{ V}$ dan $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0{,}34\\text{ V}$. Tentukan anoda, katoda, notasi sel, serta nilai $E^\\circ_{\\text{sel}}$.',
        solution: '$E^\\circ(\\text{Cu}^{2+}/\\text{Cu})$ lebih besar sehingga $\\text{Cu}$ bertindak sebagai **katoda** (reduksi), sedangkan $\\text{Al}$ sebagai **anoda** (oksidasi). Notasi selnya adalah $\\text{Al}(s) \\mid \\text{Al}^{3+}(aq) \\parallel \\text{Cu}^{2+}(aq) \\mid \\text{Cu}(s)$. Nilai $E^\\circ_{\\text{sel}} = +0{,}34 - (-1{,}66) = \\mathbf{+2{,}00\\text{ V}}$ (reaksi berlangsung spontan).'
      },
      {
        title: 'Menentukan produk elektrolisis larutan garam dengan elektroda inert',
        problem: 'Tuliskan reaksi di katoda dan anoda pada elektrolisis larutan $\\text{KI}$ dengan elektroda platina ($\\text{Pt}$).',
        solution: 'Pada katoda, ion $\\text{K}^+$ (golongan IA) tidak tereduksi dalam larutan berair, sehingga air yang tereduksi: $2\\text{H}_2\\text{O}(l) + 2e^- \\longrightarrow \\text{H}_2(g) + 2\\text{OH}^-(aq)$. Pada anoda inert, ion halida $\\text{I}^-$ teroksidasi menjadi iodin: $2\\text{I}^-(aq) \\longrightarrow \\text{I}_2(s) + 2e^-$.'
      },
      {
        title: 'Menghitung massa endapan menggunakan Hukum Faraday I',
        problem: 'Larutan $\\text{AgNO}_3$ ($A_r\\text{ Ag} = 108$) dielektrolisis menggunakan arus listrik $5\\text{ A}$ selama $1930\\text{ detik}$. Berapa gram perak yang mengendap di katoda?',
        solution: 'Pada katoda terjadi $\\text{Ag}^+ + e^- \\longrightarrow \\text{Ag}$ sehingga valensi $= 1$ dan $e = \\dfrac{108}{1} = 108$. Dengan Hukum Faraday I, $w = \\dfrac{108 \\times 5 \\times 1930}{96500} = 108 \\times \\dfrac{9650}{96500} = 108 \\times 0{,}1 = \\mathbf{10{,}8\\text{ g}}$.'
      }
    ],
    misconceptions: [
      'Menganggap tanda kutub anoda dan katoda sama antara sel Volta dan sel elektrolisis. Pada kedua sel, anoda selalu tempat oksidasi dan katoda selalu tempat reduksi, tetapi muatan kutubnya terbalik (Volta: Anoda $-$, Katoda $+$; Elektrolisis: Anoda $+$, Katoda $-$).',
      'Mengalikan nilai $E^\\circ$ dengan koefisien reaksi ketika menyetarakan persamaan setengah reaksi. Potensial elektroda standar adalah sifat intensif sehingga nilainya tidak dikalikan koefisien stoikiometri.',
      'Mengira kation golongan IA, IIA, $\\text{Al}^{3+}$, atau $\\text{Mn}^{2+}$ tereduksi pada elektrolisis larutan berair; dalam larutan berair yang tereduksi di katoda adalah air ($\\text{H}_2\\text{O}$), kecuali pada leburan/lelehan garamnya.',
      'Menganggap tembaga atau timah yang melapisi besi melindungi besi seperti anoda korban, padahal jika lapisan tergores, besi ($E^\\circ$ lebih negatif) justru menjadi anoda dan berkarat lebih cepat.'
    ],
    tutorTip: 'Hafalkan akronim **KRAO** (**K**atoda **R**eduksi, **A**noda **O**ksidasi) untuk semua jenis sel, serta **KPAN** (**K**atoda **P**ositif, **A**noda **N**egatif) khusus untuk sel Volta, dan **KNAP** untuk sel Elektrolisis.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Bilangan oksidasi atom kromium ($\\text{Cr}$) dalam ion dikromat $\\text{Cr}_2\\text{O}_7^{2-}$ adalah...',
      options: [
        '$+3$',
        '$+4$',
        '$+6$',
        '$+7$'
      ],
      answer: 'C',
      hint: 'Jumlah bilangan oksidasi seluruh atom dalam ion poliatomik sama dengan muatan ion tersebut, dengan biloks $\\text{O} = -2$.',
      solution: '**Diketahui:** Ion dikromat $\\text{Cr}_2\\text{O}_7^{2-}$ dengan bilangan oksidasi oksigen $= -2$ dan muatan ion $= -2$.\n\n**Ditanya:** Bilangan oksidasi atom $\\text{Cr}$.\n\n**Langkah Penyelesaian:**\n1. Misalkan biloks $\\text{Cr} = x$. Jumlah biloks seluruh atom dalam ion poliatomik sama dengan muatan ion:\n$$2x + 7(-2) = -2$$\n2. Sederhanakan dan selesaikan:\n$$2x - 14 = -2 \\Rightarrow 2x = +12 \\Rightarrow x = +6$$\n\n**Kesimpulan:** Bilangan oksidasi atom kromium dalam ion $\\text{Cr}_2\\text{O}_7^{2-}$ adalah $+6$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pernyataan yang benar mengenai cara kerja sel Volta adalah...',
      options: [
        'anoda bermuatan negatif dan menjadi tempat terjadinya reaksi oksidasi',
        'katoda bermuatan negatif dan menjadi tempat terjadinya reaksi reduksi',
        'elektron mengalir dari katoda menuju anoda melalui jembatan garam',
        'reaksi di dalam sel berlangsung tidak spontan dengan $E^\\circ_{\\text{sel}} < 0$'
      ],
      answer: 'A',
      hint: 'Ingat sel Volta menghasilkan listrik secara spontan (KPAN dan KRAO).',
      solution: '**Konsep:** Sel Volta adalah sel elektrokimia yang mengubah energi kimia menjadi energi listrik melalui reaksi redoks yang berlangsung spontan, sehingga $E^\\circ_{\\text{sel}} > 0$. Pada sel Volta berlaku KPAN (katoda positif, anoda negatif) dan KRAO (katoda reduksi, anoda oksidasi).\n\n**Analisis:**\n- Anoda bermuatan negatif dan menjadi tempat terjadinya oksidasi, sedangkan katoda bermuatan positif dan menjadi tempat terjadinya reduksi.\n- Elektron mengalir dari anoda menuju katoda melalui kawat penghantar luar, bukan melalui jembatan garam (jembatan garam menyeimbangkan muatan dengan aliran ion).\n- Reaksi sel berlangsung spontan dengan $E^\\circ_{\\text{sel}} > 0$.\n\n**Kesimpulan:** Pernyataan yang benar adalah anoda bermuatan negatif dan menjadi tempat terjadinya reaksi oksidasi.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Perhatikan persamaan reaksi redoks setara berikut:\n$$2\\text{Fe}^{3+}(aq) + \\text{Sn}^{2+}(aq) \\longrightarrow 2\\text{Fe}^{2+}(aq) + \\text{Sn}^{4+}(aq)$$\nSpesi yang berperan sebagai reduktor adalah...',
      options: [
        '$\\text{Fe}^{3+}$',
        '$\\text{Fe}^{2+}$',
        '$\\text{Sn}^{4+}$',
        '$\\text{Sn}^{2+}$'
      ],
      answer: 'D',
      hint: 'Reduktor adalah pereaksi yang mengalami kenaikan bilangan oksidasi (oksidasi).',
      solution: '**Konsep:** Reduktor (zat pereduksi) adalah pereaksi yang mengalami oksidasi, yaitu bilangan oksidasinya naik. Oksidator adalah pereaksi yang mengalami reduksi, yaitu bilangan oksidasinya turun.\n\n**Analisis:** Pada reaksi\n$$2\\text{Fe}^{3+}(aq) + \\text{Sn}^{2+}(aq) \\rightarrow 2\\text{Fe}^{2+}(aq) + \\text{Sn}^{4+}(aq)$$\nbiloks $\\text{Fe}$ turun dari $+3$ menjadi $+2$ (reduksi, $\\text{Fe}^{3+}$ bertindak sebagai oksidator), sedangkan biloks $\\text{Sn}$ naik dari $+2$ pada $\\text{Sn}^{2+}$ menjadi $+4$ pada $\\text{Sn}^{4+}$ (oksidasi). Zat yang teroksidasi inilah yang berperan sebagai reduktor.\n\n**Kesimpulan:** Spesi yang berperan sebagai reduktor adalah $\\text{Sn}^{2+}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Untuk melindungi pipa besi ($E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0{,}44\\text{ V}$) di bawah tanah dari korosi dengan metode proteksi katodik (anoda korban), logam yang paling efektif dihubungkan dengan pipa besi adalah...',
      options: [
        'tembaga ($E^\\circ = +0{,}34\\text{ V}$)',
        'magnesium ($E^\\circ = -2{,}37\\text{ V}$)',
        'timah ($E^\\circ = -0{,}14\\text{ V}$)',
        'perak ($E^\\circ = +0{,}80\\text{ V}$)'
      ],
      answer: 'B',
      hint: 'Pilih logam dengan $E^\\circ$ lebih negatif daripada besi agar lebih mudah teroksidasi sebagai anoda.',
      solution: '**Konsep:** Proteksi katodik dengan anoda korban melindungi logam besi dengan cara menghubungkannya ke logam lain yang potensial reduksi standarnya lebih negatif. Logam korban tersebut lebih mudah teroksidasi (menjadi anoda), sehingga besi tetap utuh sebagai katoda.\n\n**Analisis:** Potensial reduksi standar besi adalah $E^\\circ(\\text{Fe}^{2+}/\\text{Fe}) = -0{,}44\\text{ V}$. Logam yang dapat menjadi anoda korban harus memiliki $E^\\circ$ lebih negatif (lebih kecil) daripada $-0{,}44\\text{ V}$.\n- Tembaga $+0{,}34\\text{ V}$ dan perak $+0{,}80\\text{ V}$: lebih positif, justru mempercepat korosi besi.\n- Timah $-0{,}14\\text{ V}$: lebih positif daripada besi, sehingga besi yang teroksidasi.\n- Magnesium $-2{,}37\\text{ V}$: jauh lebih negatif daripada besi, sehingga magnesium teroksidasi lebih dahulu dan melindungi besi.\n\n**Kesimpulan:** Logam yang paling efektif digunakan sebagai anoda korban adalah magnesium.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pada elektrolisis larutan $\\text{CuSO}_4$ menggunakan elektroda platina ($\\text{Pt}$), reaksi yang berlangsung di katoda adalah...',
      options: [
        '$2\\text{H}_2\\text{O}(l) + 2e^- \\longrightarrow \\text{H}_2(g) + 2\\text{OH}^-(aq)$',
        '$2\\text{H}_2\\text{O}(l) \\longrightarrow \\text{O}_2(g) + 4\\text{H}^+(aq) + 4e^-$',
        '$\\text{Cu}^{2+}(aq) + 2e^- \\longrightarrow \\text{Cu}(s)$',
        '$\\text{Cu}(s) \\longrightarrow \\text{Cu}^{2+}(aq) + 2e^-$'
      ],
      answer: 'C',
      hint: 'Ion $\\text{Cu}^{2+}$ bukan kation golongan IA, IIA, $\\text{Al}^{3+}$, atau $\\text{Mn}^{2+}$, sehingga ion logamnya langsung tereduksi di katoda.',
      solution: '**Konsep:** Pada elektrolisis, katoda adalah elektroda negatif tempat terjadinya reaksi reduksi (penangkapan elektron), sedangkan anoda adalah elektroda positif tempat terjadinya oksidasi.\n\n**Analisis:** Dalam larutan $\\text{CuSO}_4$, kation yang ada adalah $\\text{Cu}^{2+}$ dan $\\text{H}_2\\text{O}$. Karena $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0{,}34\\text{ V}$ jauh lebih besar daripada $E^\\circ(\\text{H}_2\\text{O}/\\text{H}_2)$, ion $\\text{Cu}^{2+}$ lebih mudah tereduksi di katoda:\n$$\\text{Cu}^{2+}(aq) + 2e^- \\rightarrow \\text{Cu}(s)$$\nReaksi air yang tereduksi menjadi gas $\\text{H}_2$ dan pembentukan $\\text{OH}^-$ tidak terjadi selama $\\text{Cu}^{2+}$ masih tersedia. Reaksi oksidasi air atau pelarutan $\\text{Cu}$ berlangsung di anoda, bukan di katoda.\n\n**Kesimpulan:** Reaksi di katoda adalah $\\text{Cu}^{2+}(aq) + 2e^- \\rightarrow \\text{Cu}(s)$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Diberikan persamaan reaksi redoks dalam suasana asam berikut:\n$$a\\,\\text{MnO}_4^-(aq) + b\\,\\text{Fe}^{2+}(aq) + c\\,\\text{H}^+(aq) \\longrightarrow d\\,\\text{Mn}^{2+}(aq) + e\\,\\text{Fe}^{3+}(aq) + f\\,\\text{H}_2\\text{O}(l)$$\nNilai koefisien reaksi $a$, $b$, dan $c$ berturut-turut setelah disetarakan adalah...',
      options: [
        '$1$, $5$, dan $8$',
        '$2$, $5$, dan $16$',
        '$1$, $5$, dan $4$',
        '$1$, $3$, dan $8$'
      ],
      answer: 'A',
      hint: 'Biloks $\\text{Mn}$ turun $5$ satuan ($+7 \\to +2$), sedangkan biloks $\\text{Fe}$ naik $1$ satuan ($+2 \\to +3$).',
      solution: '**Diketahui:** Reaksi redoks dalam suasana asam:\n$$a\\,\\text{MnO}_4^-(aq) + b\\,\\text{Fe}^{2+}(aq) + c\\,\\text{H}^+(aq) \\rightarrow d\\,\\text{Mn}^{2+}(aq) + e\\,\\text{Fe}^{3+}(aq) + f\\,\\text{H}_2\\text{O}(l)$$\n\n**Ditanya:** Nilai koefisien $a$, $b$, dan $c$ setelah disetarakan.\n\n**Langkah Penyelesaian:**\n1. Tentukan perubahan bilangan oksidasi:\n- $\\text{Mn}$ pada $\\text{MnO}_4^-$: $+7 \\rightarrow +2$ pada $\\text{Mn}^{2+}$ (turun $5$, reduksi).\n- $\\text{Fe}$ pada $\\text{Fe}^{2+}$: $+2 \\rightarrow +3$ pada $\\text{Fe}^{3+}$ (naik $1$, oksidasi).\n2. Samakan serah-terima elektron: satu $\\text{MnO}_4^-$ ($5e^-$) memasangkan lima $\\text{Fe}^{2+}$ ($5 \\times 1e^-$), sehingga $a = 1$, $b = 5$, $d = 1$, $e = 5$.\n3. Setarakan atom O dan H dalam suasana asam: $4$ atom O pada $\\text{MnO}_4^-$ menghasilkan $4\\text{H}_2\\text{O}$ ($f = 4$), sehingga diperlukan $8\\text{H}^+$ ($c = 8$).\n4. Periksa muatan: kiri $= -1 + 5(+2) + 8(+1) = +17$; kanan $= +2 + 5(+3) = +17$ (setara).\n$$\\text{MnO}_4^- + 5\\text{Fe}^{2+} + 8\\text{H}^+ \\rightarrow \\text{Mn}^{2+} + 5\\text{Fe}^{3+} + 4\\text{H}_2\\text{O}$$\n\n**Kesimpulan:** Koefisien $a = 1$, $b = 5$, dan $c = 8$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Diketahui data potensial reduksi standar:\n$$\\text{Zn}^{2+}(aq) + 2e^- \\longrightarrow \\text{Zn}(s) \\quad E^\\circ = -0{,}76\\text{ V}$$\n$$\\text{Ag}^+(aq) + e^- \\longrightarrow \\text{Ag}(s) \\quad E^\\circ = +0{,}80\\text{ V}$$\nNotasi sel Volta dan nilai $E^\\circ_{\\text{sel}}$ yang dihasilkan dari kedua elektroda tersebut adalah...',
      options: [
        '$\\text{Ag}(s) \\mid \\text{Ag}^+(aq) \\parallel \\text{Zn}^{2+}(aq) \\mid \\text{Zn}(s)$ dengan $E^\\circ_{\\text{sel}} = +1{,}56\\text{ V}$',
        '$\\text{Zn}(s) \\mid \\text{Zn}^{2+}(aq) \\parallel \\text{Ag}^+(aq) \\mid \\text{Ag}(s)$ dengan $E^\\circ_{\\text{sel}} = +0{,}04\\text{ V}$',
        '$\\text{Zn}(s) \\mid \\text{Zn}^{2+}(aq) \\parallel \\text{Ag}^+(aq) \\mid \\text{Ag}(s)$ dengan $E^\\circ_{\\text{sel}} = +2{,}36\\text{ V}$',
        '$\\text{Zn}(s) \\mid \\text{Zn}^{2+}(aq) \\parallel \\text{Ag}^+(aq) \\mid \\text{Ag}(s)$ dengan $E^\\circ_{\\text{sel}} = +1{,}56\\text{ V}$'
      ],
      answer: 'D',
      hint: 'Notasi sel ditulis: Anoda $|$ Ion anoda $||$ Ion katoda $|$ Katoda, dan $E^\\circ$ tidak dikalikan koefisien reaksi.',
      solution: '**Diketahui:**\n- $\\text{Zn}^{2+}(aq) + 2e^- \\rightarrow \\text{Zn}(s)$, $E^\\circ = -0{,}76\\text{ V}$\n- $\\text{Ag}^+(aq) + e^- \\rightarrow \\text{Ag}(s)$, $E^\\circ = +0{,}80\\text{ V}$\n\n**Ditanya:** Notasi sel Volta dan $E^\\circ_{\\text{sel}}$.\n\n**Langkah Penyelesaian:**\n1. Tentukan anoda dan katoda: potensial reduksi $\\text{Ag}$ lebih besar ($+0{,}80\\text{ V}$) daripada $\\text{Zn}$ ($-0{,}76\\text{ V}$), sehingga $\\text{Ag}$ menghasilkan reaksi reduksi (katoda) dan $\\text{Zn}$ mengalami oksidasi (anoda).\n2. Susun notasi sel dengan pola anoda $\\mid$ ion anoda $\\parallel$ ion katoda $\\mid$ katoda:\n$$\\text{Zn}(s) \\mid \\text{Zn}^{2+}(aq) \\parallel \\text{Ag}^+(aq) \\mid \\text{Ag}(s)$$\n3. Hitung potensial sel standar:\n$$E^\\circ_{\\text{sel}} = E^\\circ_{\\text{katoda}} - E^\\circ_{\\text{anoda}} = (+0{,}80) - (-0{,}76) = +1{,}56\\text{ V}$$\n\n**Kesimpulan:** Notasi sel yang benar adalah $\\text{Zn}(s) \\mid \\text{Zn}^{2+}(aq) \\parallel \\text{Ag}^+(aq) \\mid \\text{Ag}(s)$ dengan $E^\\circ_{\\text{sel}} = +1{,}56\\text{ V}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Pada elektrolisis larutan $\\text{Na}_2\\text{SO}_4$ menggunakan elektroda grafit ($\\text{C}$), hasil reaksi yang terbentuk di ruang katoda dan ruang anoda berturut-turut adalah...',
      options: [
        'logam $\\text{Na}$ di katoda dan gas $\\text{O}_2$ (suasana asam) di anoda',
        'gas $\\text{H}_2$ (suasana basa) di katoda dan gas $\\text{O}_2$ (suasana asam) di anoda',
        'gas $\\text{O}_2$ (suasana asam) di katoda dan gas $\\text{H}_2$ (suasana basa) di anoda',
        'gas $\\text{H}_2$ di katoda dan gas $\\text{SO}_2$ di anoda'
      ],
      answer: 'B',
      hint: 'Baik $\\text{Na}^+$ maupun sisa asam oksi $\\text{SO}_4^{2-}$ tidak bereaksi dalam larutan berair, sehingga air yang tereduksi di katoda dan teroksidasi di anoda.',
      solution: '**Diketahui:** Elektrolisis larutan $\\text{Na}_2\\text{SO}_4$ dengan elektroda grafit (inert). Ion yang terdapat dalam larutan: $\\text{Na}^+$, $\\text{SO}_4^{2-}$, dan $\\text{H}_2\\text{O}$.\n\n**Ditanya:** Hasil reaksi di katoda dan anoda.\n\n**Langkah Penyelesaian:**\n1. Di katoda, kation $\\text{Na}^+$ berasal dari logam golongan IA yang tidak tereduksi dalam air; karena itu air yang tereduksi:\n$$2\\text{H}_2\\text{O}(l) + 2e^- \\rightarrow \\text{H}_2(g) + 2\\text{OH}^-(aq)$$\nPembentukan $\\text{OH}^-$ membuat suasana di sekitar katoda bersifat basa.\n2. Di anoda inert, sisa asam oksi $\\text{SO}_4^{2-}$ tidak teroksidasi dalam larutan berair; karena itu air yang teroksidasi:\n$$2\\text{H}_2\\text{O}(l) \\rightarrow \\text{O}_2(g) + 4\\text{H}^+(aq) + 4e^-$$\nPembentukan $\\text{H}^+$ membuat suasana di sekitar anoda bersifat asam.\n\n**Kesimpulan:** Di katoda terbentuk gas $\\text{H}_2$ dalam suasana basa dan di anoda terbentuk gas $\\text{O}_2$ dalam suasana asam.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Larutan $\\text{CuSO}_4$ ($A_r\\text{ Cu} = 63{,}5$) dielektrolisis menggunakan arus listrik $10\\text{ A}$ selama $965\\text{ detik}$. Massa tembaga yang mengendap di katoda adalah...',
      options: [
        '$6{,}35\\text{ g}$',
        '$1{,}588\\text{ g}$',
        '$3{,}175\\text{ g}$',
        '$12{,}70\\text{ g}$'
      ],
      answer: 'C',
      hint: 'Pada reduksi $\\text{Cu}^{2+} + 2e^- \\longrightarrow \\text{Cu}$, massa ekuivalen $e = \\dfrac{A_r}{2}$.',
      solution: '**Diketahui:**\n- Elektrolisis $\\text{CuSO}_4$ dengan reaksi katoda $\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}$\n- $A_r\\text{ Cu} = 63{,}5\\text{ g/mol}$, sehingga massa ekuivalen $e = \\dfrac{63{,}5}{2} = 31{,}75$\n- Arus $I = 10\\text{ A}$, waktu $t = 965\\text{ detik}$\n\n**Ditanya:** Massa tembaga yang mengendap di katoda ($w$).\n\n**Langkah Penyelesaian:**\n1. Gunakan Hukum Faraday I:\n$$w = \\frac{e \\cdot I \\cdot t}{96\\,500}$$\n2. Substitusi angka:\n$$w = \\frac{31{,}75 \\times 10 \\times 965}{96\\,500} = \\frac{31{,}75 \\times 9\\,650}{96\\,500} = 31{,}75 \\times 0{,}1 = 3{,}175\\text{ g}$$\n\n**Kesimpulan:** Massa tembaga yang mengendap di katoda adalah $3{,}175\\text{ g}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Empat batang paku besi identik ditempatkan dalam kondisi berbeda selama satu minggu. Kondisi yang menyebabkan paku besi paling lambat mengalami korosi adalah...',
      options: [
        'paku direndam seluruhnya dalam minyak pelumas kering pada tabung tertutup',
        'paku direndam setengah bagian dalam larutan garam dapur $\\text{NaCl}$ $1\\text{ M}$',
        'paku dililit kawat tembaga lalu direndam dalam air keran',
        'paku diletakkan di udara terbuka yang lembap dan mengandung uap asam'
      ],
      answer: 'A',
      hint: 'Korosi besi memerlukan kontak langsung dengan oksigen ($\\text{O}_2$) dan air ($\\text{H}_2\\text{O}$).',
      solution: '**Konsep:** Korosi besi (perkaratan) merupakan reaksi oksidasi besi yang memerlukan kontak dengan oksigen ($\\text{O}_2$) dan air ($\\text{H}_2\\text{O}$). Faktor yang mempercepat korosi antara lain elektrolit (seperti garam), suasana asam, dan kontak dengan logam yang potensial reduksinya lebih positif (sel galvanik).\n\n**Analisis:**\n- Paku dalam minyak pelumas kering pada tabung tertutup terisolasi dari udara dan air, sehingga korosi sangat lambat.\n- Rendaman larutan $\\text{NaCl}$ menyediakan elektrolit yang mempercepat korosi.\n- Lilitan kawat tembaga ($E^\\circ$ lebih positif daripada besi) membentuk sel galvanik yang menjadikan besi anoda sehingga cepat terkorosi.\n- Udara lembap dan uap asam mempercepat oksidasi besi.\n\n**Kesimpulan:** Paku paling lambat mengalami korosi bila direndam seluruhnya dalam minyak pelumas kering pada tabung tertutup.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Perhatikan reaksi redoks disproporsionasi dalam suasana basa (belum setara) berikut:\n$$\\text{Cl}_2(g) + \\text{OH}^-(aq) \\longrightarrow \\text{Cl}^-(aq) + \\text{ClO}_3^-(aq) + \\text{H}_2\\text{O}(l)$$\nUntuk mereaksikan tepat $3\\text{ mol}$ gas $\\text{Cl}_2$ secara sempurna, jumlah mol ion $\\text{OH}^-$ yang diperlukan adalah...',
      options: [
        '$3\\text{ mol}$',
        '$4\\text{ mol}$',
        '$5\\text{ mol}$',
        '$6\\text{ mol}$'
      ],
      answer: 'D',
      hint: 'Setarakan setengah reaksi $\\text{Cl}_2 \\to 2\\text{Cl}^-$ ($2e^-$) dan $\\text{Cl}_2 \\to 2\\text{ClO}_3^-$ ($10e^-$) dalam suasana basa.',
      solution: '**Diketahui:** Reaksi disproporsionasi belum setara dalam suasana basa:\n$$\\text{Cl}_2(g) + \\text{OH}^-(aq) \\rightarrow \\text{Cl}^-(aq) + \\text{ClO}_3^-(aq) + \\text{H}_2\\text{O}(l)$$\n\n**Ditanya:** Mol $\\text{OH}^-$ untuk tepat $3\\text{ mol}$ $\\text{Cl}_2$.\n\n**Langkah Penyelesaian:**\n1. Setengah reaksi reduksi: $\\text{Cl}_2 + 2e^- \\rightarrow 2\\text{Cl}^-$. Dikali $5$ agar menyamai $10e^-$:\n$$5\\text{Cl}_2 + 10e^- \\rightarrow 10\\text{Cl}^-$$\n2. Setengah reaksi oksidasi dalam suasana basa: $\\text{Cl}_2$ dioksidasi menjadi $\\text{ClO}_3^-$ (biloks $\\text{Cl}$ naik dari $0$ ke $+5$, sehingga $2$ atom Cl melepas $10e^-$):\n$$\\text{Cl}_2 + 12\\text{OH}^- \\rightarrow 2\\text{ClO}_3^- + 6\\text{H}_2\\text{O} + 10e^-$$\n3. Jumlahkan kedua setengah reaksi:\n$$6\\text{Cl}_2 + 12\\text{OH}^- \\rightarrow 10\\text{Cl}^- + 2\\text{ClO}_3^- + 6\\text{H}_2\\text{O}$$\n4. Bagi seluruh koefisien dengan $2$:\n$$3\\text{Cl}_2 + 6\\text{OH}^- \\rightarrow 5\\text{Cl}^- + \\text{ClO}_3^- + 3\\text{H}_2\\text{O}$$\n\n**Kesimpulan:** Untuk mereaksikan $3\\text{ mol}$ $\\text{Cl}_2$ diperlukan $6\\text{ mol}$ ion $\\text{OH}^-$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Diketahui data potensial reduksi standar sebagai berikut:\n$$\\text{Mg}^{2+} + 2e^- \\longrightarrow \\text{Mg} \\quad E^\\circ = -2{,}37\\text{ V}$$\n$$\\text{Fe}^{2+} + 2e^- \\longrightarrow \\text{Fe} \\quad E^\\circ = -0{,}44\\text{ V}$$\n$$\\text{Cu}^{2+} + 2e^- \\longrightarrow \\text{Cu} \\quad E^\\circ = +0{,}34\\text{ V}$$\nReaksi sel yang berlangsung spontan sekaligus menghasilkan potensial sel standar $E^\\circ_{\\text{sel}} = +2{,}71\\text{ V}$ adalah...',
      options: [
        '$\\text{Mg}(s) + \\text{Fe}^{2+}(aq) \\longrightarrow \\text{Mg}^{2+}(aq) + \\text{Fe}(s)$',
        '$\\text{Mg}(s) + \\text{Cu}^{2+}(aq) \\longrightarrow \\text{Mg}^{2+}(aq) + \\text{Cu}(s)$',
        '$\\text{Fe}(s) + \\text{Mg}^{2+}(aq) \\longrightarrow \\text{Fe}^{2+}(aq) + \\text{Mg}(s)$',
        '$\\text{Cu}(s) + \\text{Fe}^{2+}(aq) \\longrightarrow \\text{Cu}^{2+}(aq) + \\text{Fe}(s)$'
      ],
      answer: 'B',
      hint: 'Hitung $E^\\circ_{\\text{sel}} = E^\\circ_{\\text{reduksi}} - E^\\circ_{\\text{oksidasi}}$ pada tiap opsi.',
      solution: '**Diketahui:**\n- $E^\\circ(\\text{Mg}^{2+}/\\text{Mg}) = -2{,}37\\text{ V}$\n- $E^\\circ(\\text{Fe}^{2+}/\\text{Fe}) = -0{,}44\\text{ V}$\n- $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0{,}34\\text{ V}$\n\n**Ditanya:** Reaksi spontan dengan $E^\\circ_{\\text{sel}} = +2{,}71\\text{ V}$.\n\n**Langkah Penyelesaian:**\n1. Gunakan $E^\\circ_{\\text{sel}} = E^\\circ_{\\text{reduksi}} - E^\\circ_{\\text{oksidasi}}$; reaksi spontan bila $E^\\circ_{\\text{sel}} > 0$.\n2. Uji kandidat yang melibatkan $\\text{Mg}$ teroksidasi dan $\\text{Cu}^{2+}$ tereduksi:\n$$\\text{Mg}(s) + \\text{Cu}^{2+}(aq) \\rightarrow \\text{Mg}^{2+}(aq) + \\text{Cu}(s)$$\n$$E^\\circ_{\\text{sel}} = (+0{,}34) - (-2{,}37) = +2{,}71\\text{ V}$$\nKarena $E^\\circ_{\\text{sel}} > 0$, reaksi ini spontan.\n3. Pembanding: $\\text{Mg} + \\text{Fe}^{2+}$ menghasilkan $(-0{,}44) - (-2{,}37) = +1{,}93\\text{ V}$ (bukan $+2{,}71\\text{ V}$); reaksi $\\text{Fe} + \\text{Mg}^{2+}$ menghasilkan $-1{,}93\\text{ V}$ dan $\\text{Cu} + \\text{Fe}^{2+}$ menghasilkan $-0{,}78\\text{ V}$, keduanya tidak spontan.\n\n**Kesimpulan:** Reaksi yang spontan dengan $E^\\circ_{\\text{sel}} = +2{,}71\\text{ V}$ adalah $\\text{Mg}(s) + \\text{Cu}^{2+}(aq) \\rightarrow \\text{Mg}^{2+}(aq) + \\text{Cu}(s)$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Dua sel elektrolisis yang disusun seri masing-masing berisi larutan $\\text{AgNO}_3$ ($A_r\\text{ Ag} = 108$) dan larutan $\\text{CrCl}_3$ ($A_r\\text{ Cr} = 52$) dengan elektroda inert. Jika pada sel pertama mengendap $16{,}2\\text{ g}$ perak, massa kromium yang mengendap di katoda sel kedua adalah...',
      options: [
        '$1{,}3\\text{ g}$',
        '$5{,}2\\text{ g}$',
        '$2{,}6\\text{ g}$',
        '$7{,}8\\text{ g}$'
      ],
      answer: 'C',
      hint: 'Gunakan Hukum Faraday II ($\\dfrac{w_1}{e_1} = \\dfrac{w_2}{e_2}$) dengan $e_{\\text{Ag}} = \\dfrac{108}{1}$ dan $e_{\\text{Cr}} = \\dfrac{52}{3}$.',
      solution: '**Diketahui:**\n- Sel I berisi $\\text{AgNO}_3$, sel II berisi $\\text{CrCl}_3$, disusun seri sehingga jumlah mol elektron yang mengalir sama\n- Massa perak yang mengendap $= 16{,}2\\text{ g}$, $A_r\\text{ Ag} = 108$\n- $A_r\\text{ Cr} = 52$, reaksi katoda sel II: $\\text{Cr}^{3+} + 3e^- \\rightarrow \\text{Cr}$\n\n**Ditanya:** Massa kromium yang mengendap.\n\n**Langkah Penyelesaian:**\n1. Pada sel I: $\\text{Ag}^+ + e^- \\rightarrow \\text{Ag}$, sehingga mol elektron sama dengan mol Ag:\n$$n_{e^-} = n_{\\text{Ag}} = \\frac{16{,}2}{108} = 0{,}15\\text{ mol}$$\n2. Pada sel II, setiap $1\\text{ mol}$ Cr memerlukan $3\\text{ mol}$ elektron:\n$$n_{\\text{Cr}} = \\frac{n_{e^-}}{3} = \\frac{0{,}15}{3} = 0{,}05\\text{ mol}$$\n3. Hitung massa kromium:\n$$m_{\\text{Cr}} = n_{\\text{Cr}} \\times A_r = 0{,}05 \\times 52 = 2{,}6\\text{ g}$$\n\n**Kesimpulan:** Massa kromium yang mengendap di katoda sel kedua adalah $2{,}6\\text{ g}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebanyak $500\\text{ mL}$ larutan $\\text{NaCl}$ $0{,}2\\text{ M}$ dielektrolisis dengan elektroda $\\text{Pt}$ menggunakan muatan listrik $0{,}05\\text{ Faraday}$. Jika volume larutan dianggap tetap, $\\text{pH}$ larutan setelah elektrolisis adalah...',
      options: [
        '$12$',
        '$13$',
        '$11$',
        '$1$'
      ],
      answer: 'B',
      hint: 'Hitung mol $\\text{OH}^-$ yang terbentuk di katoda dari reaksi $2\\text{H}_2\\text{O} + 2e^- \\longrightarrow \\text{H}_2 + 2\\text{OH}^-$ dan pastikan $\\text{Cl}^-$ di anoda belum habis.',
      solution: '**Diketahui:**\n- Volume larutan $\\text{NaCl} = 500\\text{ mL} = 0{,}5\\text{ L}$, konsentrasi $0{,}2\\text{ M}$\n- Elektroda $\\text{Pt}$ (inert), muatan listrik $= 0{,}05\\text{ Faraday} = 0{,}05\\text{ mol } e^-$\n- Volume larutan dianggap tetap\n\n**Ditanya:** pH larutan setelah elektrolisis.\n\n**Langkah Penyelesaian:**\n1. Hitung mol $\\text{Cl}^-$ awal:\n$$n_{\\text{Cl}^-} = 0{,}5\\text{ L} \\times 0{,}2\\text{ mol/L} = 0{,}10\\text{ mol}$$\n2. Di anoda, $\\text{Cl}^-$ teroksidasi lebih dahulu daripada air:\n$$2\\text{Cl}^- \\rightarrow \\text{Cl}_2 + 2e^-$$\nMuatan $0{,}05\\text{ mol } e^-$ hanya mengoksidasi $0{,}05\\text{ mol } \\text{Cl}^-$, sehingga $\\text{Cl}^-$ belum habis dan air tidak teroksidasi menjadi $\\text{H}^+$ (tidak ada tambahan asam).\n3. Di katoda, air tereduksi:\n$$2\\text{H}_2\\text{O} + 2e^- \\rightarrow \\text{H}_2 + 2\\text{OH}^-$$\nJumlah $\\text{OH}^-$ yang terbentuk sama dengan mol elektron, yaitu $0{,}05\\text{ mol}$.\n4. Hitung konsentrasi dan pH:\n$$[\\text{OH}^-] = \\frac{0{,}05}{0{,}5} = 0{,}1\\text{ M} \\Rightarrow \\text{pOH} = 1 \\Rightarrow \\text{pH} = 14 - 1 = 13$$\n\n**Kesimpulan:** pH larutan setelah elektrolisis adalah $13$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Arus listrik sebesar $19{,}3\\text{ A}$ dialirkan selama $500\\text{ detik}$ untuk mengelektrolisis larutan $\\text{CuSO}_4$ menggunakan elektroda grafit. Volume total gas yang terbentuk pada keadaan STP ($V_m = 22{,}4\\text{ L/mol}$) adalah...',
      options: [
        '$2{,}24\\text{ L}$',
        '$1{,}12\\text{ L}$',
        '$0{,}28\\text{ L}$',
        '$0{,}56\\text{ L}$'
      ],
      answer: 'D',
      hint: 'Di katoda terbentuk endapan logam $\\text{Cu}$ (bukan gas), sedangkan di anoda inert air teroksidasi menghasilkan gas $\\text{O}_2$ ($4e^-$ per $1\\text{ mol O}_2$).',
      solution: '**Diketahui:**\n- Elektrolisis larutan $\\text{CuSO}_4$ dengan elektroda grafit (inert)\n- Arus $I = 19{,}3\\text{ A}$, waktu $t = 500\\text{ detik}$\n- Volume molar gas STP $V_m = 22{,}4\\text{ L/mol}$\n\n**Ditanya:** Volume total gas yang terbentuk pada STP.\n\n**Langkah Penyelesaian:**\n1. Hitung mol elektron yang mengalir:\n$$n_{e^-} = \\frac{I \\cdot t}{96\\,500} = \\frac{19{,}3 \\times 500}{96\\,500} = \\frac{9\\,650}{96\\,500} = 0{,}1\\text{ mol}$$\n2. Di katoda, $\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}(s)$ menghasilkan endapan logam, bukan gas.\n3. Di anoda inert, air teroksidasi:\n$$2\\text{H}_2\\text{O}(l) \\rightarrow \\text{O}_2(g) + 4\\text{H}^+(aq) + 4e^-$$\nSetiap $1\\text{ mol}$ $\\text{O}_2$ memerlukan $4\\text{ mol}$ elektron:\n$$n_{\\text{O}_2} = \\frac{0{,}1}{4} = 0{,}025\\text{ mol}$$\n4. Volume gas $\\text{O}_2$ pada STP:\n$$V = n \\times 22{,}4 = 0{,}025 \\times 22{,}4 = 0{,}56\\text{ L}$$\n\n**Kesimpulan:** Volume total gas yang terbentuk pada STP adalah $0{,}56\\text{ L}$ (gas $\\text{O}_2$ di anoda).\n\nJawaban: **D**.'
    })
  ]
});
